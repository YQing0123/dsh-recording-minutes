/**
 * Recording: the speech models, the per-meeting lifecycle, and the caption pipeline.
 *
 * `start`/`stop` are called from both HTTP and the `/ingest` control frames, so
 * they are written to be no-ops when they do not apply rather than to throw.
 */
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Worker } from 'node:worker_threads'
import { availableParallelism } from 'node:os'
import { createRecordingWatch } from './recording-watch.js'
import { hostModulesDir } from './lib/deps.js'
import { resolveLiveAsr } from './lib/asr-models.js'
import { createSegmenter } from './lib/asr.js'
import { captionId, normalizeLang } from './lib/caption.js'
import { modelStatus } from './lib/models.js'
import { isMeaningfulText, segmentRms } from './lib/text-filter.js'
import { assignRefined, whisperAvailable } from './lib/whisper.js'
import { transcribeByLanguage } from './lib/whisper-refine.js'
import { readWav, readWavRange, WavWriter } from './lib/wav.js'
import { normalizeSource, pcm16Channels, speakerKey, TRACK_FILES, TRACK_IDS } from './lib/tracks.js'
import {
  MEETING_FILES,
  meetingAudioFile,
  meetingTrackIds,
  meetingTracks,
  readJsonl,
  readMeetingCaptions,
  writeFinalTranscript,
} from './meeting-files.js'
import { lockedMeetingLanguage } from './settings-store.js'

/** Caption times are seconds with two decimals; the page and the minutes use them as such. */
function roundToHundredths(n) {
  return Math.round(n * 100) / 100
}

/** `mm:ss.t`, for the engine log only. */
function formatTimestamp(s) {
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${(s - m * 60).toFixed(1).padStart(4, '0')}`
}

/**
 * Convert one binary ingest frame from PCM16 little-endian to float samples.
 *
 * @param {Buffer} buf
 * @returns {Float32Array}
 */
export function pcm16ToFloat(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  const samples = new Float32Array(Math.floor(buf.byteLength / 2))
  for (let i = 0; i < samples.length; i++) samples[i] = view.getInt16(i * 2, true) / 32768
  return samples
}

/** Mic audio is 16 kHz mono; the byte-to-second conversion lives here. */
const SAMPLE_RATE = 16000
// Reserve headroom for the renderer, capture, VAD and speaker recognition.
export function recognitionThreads(cores = availableParallelism()) {
  return { stream: cores >= 4 ? 2 : 1, final: cores >= 8 ? 4 : cores >= 4 ? 2 : 1 }
}
/**
 * How often an open utterance is decoded for an interim caption. Decoding in
 * the middle of a sentence repeats work that the final pass will do again, so
 * keep it deliberately light: about one preview per second is enough for the
 * page's typewriter effect to feel live without keeping four CPU cores busy.
 */
const PARTIAL_INTERVAL_MS = 1200
const PARTIAL_MIN_SECONDS = 0.4
/**
 * The standard Silero threshold misses quiet, distant speech and drops short
 * syllables around it. Far-field mode trades some selectivity for recall;
 * the RMS gate and semantic filter still reject captions without words.
 */
const FAR_FIELD_VAD = Object.freeze({ threshold: 0.32, minSilenceSeconds: 0.55, minSpeechSeconds: 0.18 })

function segmenterFor(runtime, source) {
  const farField = runtime.settings.farField !== false && (!source || source === 'mic')
  return createSegmenter({
    models: runtime.models,
    maxSegmentSeconds: runtime.segmentSeconds,
    ...(farField ? FAR_FIELD_VAD : {}),
  })
}

/** The old worklet's limiter, kept for the compatibility mix written beside source tracks. */
function softLimit(value) {
  const magnitude = value < 0 ? -value : value
  if (magnitude <= 0.9) return value
  const limited = 0.9 + 0.1 * Math.tanh((magnitude - 0.9) / 0.1)
  return value < 0 ? -limited : limited
}

/**
 * Build the capture service for one runtime.
 *
 * @param {object} runtime
 */
export function createCapture(runtime) {
  const service = {}
  const threads = recognitionThreads()
  const watch = createRecordingWatch({
    state: runtime.state, broadcast: message => runtime.broadcast(message), stop: reason => service.stop(reason),
  })
  service.expireIfDue = watch.expire
  service.reportIssue = reason => {
    if (runtime.state.status === 'recording') watch.publish(reason)
  }
  /** Set by the first tracked frame: independent writers, segmenters and counts. */
  let tracked = null
  let warnedTrackMismatch = false
  /** Interim captions currently held by VAD, keyed by source. */
  const partials = new Map()
  /** The last preview finished anywhere; shared by mic and system audio. */
  let lastPreviewCompletedAt = 0
  let lastPreviewSource = null
  /** The one shared preview slot; finals always go ahead of it. */
  let previewTicket = null

  /**
   * The live ASR runs in one reusable worker. Main-thread work stays limited to
   * audio ingest, VAD, writing WAVs and short state updates. Job payloads carry
   * only a saved-audio window, never a copy of the samples.
   */
  let speechWorker = null
  let speechJobSeq = 0
  const speechJobs = new Map()
  /**
   * X-ASR is deliberately a second, independent worker. The optional streaming
   * model must never block, delay or break the SenseVoice worker that still
   * produces every final caption. If this worker fails, the old preview path
   * takes over on the next frame.
   */
  let liveWorker = null
  let liveWorkerModelId = null
  let liveModelId = null
  let liveFallback = false
  let liveSeq = 0
  const liveStreams = new Map()
  /** Final jobs that have been queued but not answered yet. */
  let pendingFinals = 0
  /** Set while a stopped meeting drains its last finals and writes its final files. */
  let closing = null

  function partialKey(source) {
    return source ? String(source) : ''
  }

  function writeCaptionLine(caption, dir = runtime.state.dir) {
    if (!dir) return
    try {
      appendFileSync(join(dir, MEETING_FILES.transcript), JSON.stringify(caption) + '\n')
    } catch (error) {
      console.error('[engine] transcript write failed:', error.message)
      if (runtime.state.dir === dir && runtime.state.recordingEvent?.reason !== 'write-error') {
        watch.publish('write-error', runtime.state.status !== 'recording')
      }
    }
  }

  function failSpeechJobs(error) {
    const jobs = [...speechJobs.values()]
    speechJobs.clear()
    for (const job of jobs) job.reject(error)
  }

  function ensureSpeechWorker() {
    if (speechWorker) return speechWorker
    const worker = new Worker(new URL('./lib/asr-worker.js', import.meta.url), {
      workerData: {
        models: runtime.models,
        language: runtime.language,
        threads: threads.final,
        hostModules: hostModulesDir(),
      },
    })
    // The HTTP server already keeps the process alive; a worker must not hold it
    // open after a test or a direct CLI invocation has finished.
    worker.unref?.()
    worker.on('message', message => {
      const job = speechJobs.get(message.id)
      if (!job) return
      speechJobs.delete(message.id)
      if (message.type === 'cancelled') job.resolve({ cancelled: true })
      else if (message.type === 'error') job.reject(new Error(message.message || '语音识别失败'))
      else job.resolve(message)
    })
    worker.on('error', error => {
      console.error('[engine] 语音识别 worker 异常:', error.message)
      if (speechWorker === worker) speechWorker = null
      failSpeechJobs(error instanceof Error ? error : new Error(String(error)))
    })
    worker.on('exit', code => {
      if (speechWorker !== worker) return
      speechWorker = null
      if (code !== 0) failSpeechJobs(new Error(`语音识别 worker 退出（${code}）`))
    })
    speechWorker = worker
    return worker
  }

  function speechRequest(message) {
    let worker
    try {
      worker = ensureSpeechWorker()
    } catch (error) {
      return Promise.reject(error)
    }
    const id = ++speechJobSeq
    return new Promise((resolve, reject) => {
      speechJobs.set(id, { resolve, reject })
      try {
        worker.postMessage({ ...message, id })
      } catch (error) {
        speechJobs.delete(id)
        reject(error)
      }
    })
  }

  function liveFailure(error, worker = liveWorker) {
    liveFallback = true
    liveStreams.clear()
    if (worker && liveWorker === worker) {
      liveWorker = null
      liveWorkerModelId = null
      try {
        worker.terminate()
      } catch {}
    }
    const message = String(error?.message || error || '流式识别失败')
    if (runtime.state.status === 'recording') {
      runtime.state.asrLive = {
        modelId: liveModelId,
        active: false,
        reason: 'worker-error',
        message,
      }
    }
    console.warn(`[engine] 流式识别失败，已回退到 SenseVoice 预览: ${message}`)
  }

  function liveDraftLanguage(text, settings) {
    return lockedMeetingLanguage(settings) ?? (/[\u3400-\u9fff]/.test(text) ? 'zh' : 'en')
  }

  function applyLiveDraft(active, text) {
    const { state, settings } = runtime
    if (!text || !isMeaningfulText(text)) return
    const key = active.key
    let entry = partials.get(key)
    if (!entry) {
      entry = { caption: null, lastAt: 0, pending: false }
      partials.set(key, entry)
    }
    const now = Date.now()
    const lang = liveDraftLanguage(text, settings)
    let caption = entry.caption
    if (!caption) {
      state.seq += 1
      caption = {
        seq: state.seq,
        id: captionId(state.seq),
        t0: roundToHundredths(active.t0),
        t1: roundToHundredths(active.t1),
        text,
        lang,
        at: now,
        partial: true,
        ...(active.source ? { source: active.source } : {}),
      }
      entry.caption = caption
      state.captions.push(caption)
      if (state.captions.length > runtime.caps.maxCaptions) state.captions.shift()
    } else {
      if (caption.text === text) {
        caption.t0 = roundToHundredths(active.t0)
        caption.t1 = roundToHundredths(active.t1)
        return
      }
      caption.text = text
      caption.t0 = roundToHundredths(active.t0)
      caption.t1 = roundToHundredths(active.t1)
      caption.lang = lang
      caption.at = now
    }
    entry.lastAt = now
    writeCaptionLine(caption, active.dir)
    runtime.broadcast({ type: 'caption', caption })
  }

  function handleLiveMessage(message) {
    if (!message || typeof message !== 'object') return
    if (message.type === 'fatal') {
      liveFailure(new Error(message.message || '流式识别失败'))
      return
    }
    if (message.type !== 'result') return
    const active = liveStreams.get(message.key)
    if (!active || active.id !== message.id) return
    const { state, settings } = runtime
    if (state.status !== 'recording' || state.paused || state.dir !== active.dir) return
    if (settings.streamPreview === false) return
    applyLiveDraft(active, String(message.text || '').trim())
  }

  function ensureLiveWorker() {
    if (liveWorker) return liveWorker
    if (!liveModelId) throw new Error('未启用流式识别模型')
    const worker = new Worker(new URL('./lib/stream-asr-worker.js', import.meta.url), {
      workerData: {
        models: runtime.models,
        modelId: liveModelId,
        threads: threads.stream,
        hostModules: hostModulesDir(),
      },
    })
    worker.unref?.()
    worker.on('message', message => {
      if (liveWorker === worker) handleLiveMessage(message)
    })
    worker.on('error', error => {
      console.error('[engine] 流式识别 worker 异常:', error?.message || error)
      if (liveWorker === worker) liveFailure(error, worker)
    })
    worker.on('exit', code => {
      if (liveWorker !== worker) return
      if (code !== 0) liveFailure(new Error(`流式识别 worker 退出（${code}）`), worker)
      else {
        liveWorker = null
        liveWorkerModelId = null
      }
    })
    liveWorker = worker
    liveWorkerModelId = liveModelId
    return worker
  }

  function startLiveStream(source, preview) {
    const worker = ensureLiveWorker()
    const samples = preview.streamingSamples ?? preview.samples
    const key = partialKey(source)
    const id = `live-${++liveSeq}`
    const active = {
      key,
      id,
      source,
      dir: runtime.state.dir,
      t0: preview.t0,
      t1: preview.t0 + samples.length / SAMPLE_RATE,
    }
    liveStreams.set(key, active)
    try {
      worker.postMessage({ type: 'start', key, id, samples }, [samples.buffer])
    } catch (error) {
      liveStreams.delete(key)
      throw error
    }
    return active
  }

  function feedLiveStream(active, samples) {
    const worker = ensureLiveWorker()
    active.t1 += samples.length / SAMPLE_RATE
    // The writers and VAD have consumed this channel and retain their own copies.
    worker.postMessage({ type: 'audio', key: active.key, id: active.id, samples }, [samples.buffer])
  }

  function endLiveStream(source) {
    const key = partialKey(source)
    const active = liveStreams.get(key)
    if (!active) return
    liveStreams.delete(key)
    try {
      liveWorker?.postMessage({ type: 'end', key, id: active.id })
    } catch {}
  }

  function endAllLiveStreams() {
    for (const source of [...liveStreams.keys()]) endLiveStream(source)
  }

  function markLiveStarted() {
    const previous = runtime.state.asrLive
    if (previous && previous.active && !previous.reason) return
    runtime.state.asrLive = { modelId: liveModelId, active: true, reason: null }
  }

  function maybeCompleteClosing() {
    if (!closing) return
    if (!closing.settled) {
      closing.settled = new Promise(resolve => { closing.resolveSettled = resolve })
    }
    if (closing.completing || pendingFinals > 0) return
    closing.completing = true
    void completeClosing(closing)
  }

  /**
   * After a stop: wait for the tail transcript and speaker labels, refresh the
   * metadata count, then write the final transcript (starting the optional
   * Whisper pass only if it is enabled in settings).
   */
  async function completeClosing(done) {
    let reserved = false
    try {
      await runtime.liveSpeakers?.stop(done.dir)
      try {
        const metaPath = join(done.dir, MEETING_FILES.meta)
        const meta = JSON.parse(readFileSync(metaPath, 'utf8'))
        meta.captions = runtime.state.captions.length
        writeFileSync(metaPath, JSON.stringify(meta, null, 2))
      } catch {}
      if (runtime.state.dir !== done.dir) return
      if (runtime.state.captions.length > 0) {
        // Tail finals may arrive after the first stop broadcast, so make sure
        // the bounded correction window is open for them as well.
        runtime.translate.markStopped(true)
        runtime.refinement.reserve()
        reserved = true
        await service.finalize(done.dir, runtime.state.captions.slice())
        reserved = false
      }
    } catch (error) {
      console.error('[engine] stop finalize failed:', error.message)
      if (reserved) {
        try {
          runtime.refinement.release()
        } catch {}
      }
    } finally {
      if (closing === done) closing = null
      done.resolveSettled?.()
      // A chime after an empty stop has no captions to finalize; reporting the
      // idle view again is harmless and keeps a trailing status listener settled.
      runtime.broadcast({ type: 'status', status: runtime.state.status, dir: runtime.state.dir })
    }
  }

  service.isFinalizing = () => closing !== null
  service.whenFinalized = () => {
    if (!closing) return Promise.resolve()
    if (!closing.settled) {
      closing.settled = new Promise(resolve => { closing.resolveSettled = resolve })
    }
    return closing.settled
  }

  /** Speech models are loaded on first use so the engine can start before they exist. */
  service.ensureSpeech = () => {
    if (!modelStatus(runtime.models).core) throw new Error('缺少语音识别模型')
    if (!runtime.segmenter) {
      runtime.segmenter = segmenterFor(runtime, 'mic')
    }
    // The worker is created lazily here, on the first audio frame. It owns the
    // one SenseVoice recognizer shared by previews and finals for every meeting.
    ensureSpeechWorker()
    return { segmenter: runtime.segmenter }
  }

  /**
   * Begin a meeting: fresh directory, fresh segmenter and WAV writer, a reset of
   * every per-meeting field, and the two sidecars.
   *
   * A no-op while already recording; a missing speech model records the reason in
   * `state.modelError` instead of throwing, because both /start and the WS control
   * frame call this.
   */
  service.start = () => {
    const { state, settings } = runtime
    if (state.status === 'recording') return
    // A post-meeting pass owns refinement/speaker separation; starting a recording now
    // would clear those flags while the job is still writing, so the HTTP route
    // refuses it first and this guard covers the WebSocket control frame too.
    if (runtime.refinement.isActive() || runtime.diarization.isActive() || runtime.recut.isActive()) return
    if (closing) return
    if (!modelStatus(runtime.models).core) {
      state.modelError = '缺少语音识别模型'
      return
    }
    state.modelError = null
    // Never truncate an earlier WAV when a failed start is retried in the same second.
    const startTime = Date.now()
    let dir
    mkdirSync(runtime.root, { recursive: true })
    for (let offset = 0; offset < 120; offset++) {
      const stamp = new Date(startTime + offset * 1000).toISOString().replace(/[-:]/g, '').replace(/\..+/, '').replace('T', '-')
      const candidate = join(runtime.root, stamp)
      try { mkdirSync(candidate); dir = candidate; break }
      catch (error) { if (error.code !== 'EEXIST') throw error }
    }
    if (!dir) throw new Error('无法创建新录音目录')
    appendFileSync(join(dir, MEETING_FILES.transcript), '')
    runtime.wavWriter = new WavWriter(join(dir, MEETING_FILES.audio))
    state.status = 'recording'
    state.paused = false
    state.pausedAt = null
    state.pausedTotalMs = 0
    state.controlVisible = false
    state.controlHiddenForMeeting = false
    state.focusRequest = 0
    state.dir = dir
    state.startedAt = startTime
    state.receivedSamples = 0
    watch.start(settings.maxRecordingHours)
    state.captions = []
    state.seq = 0
    partials.clear()
    liveStreams.clear()
    liveFallback = false
    const live = resolveLiveAsr(runtime.models, settings)
    liveModelId = live.installed ? live.id : null
    if (liveWorker && liveWorkerModelId !== liveModelId) {
      const oldWorker = liveWorker
      liveWorker = null
      liveWorkerModelId = null
      try {
        oldWorker.terminate()
      } catch {}
    }
    const previewEnabled = settings.streamPreview !== false
    state.asrLive = {
      modelId: live.id || settings.asrLiveModel || null,
      active: Boolean(liveModelId && previewEnabled),
      reason: !previewEnabled
        ? 'preview-disabled'
        : liveModelId
          ? null
          : settings.asrLiveModel === 'sensevoice'
            ? 'legacy'
            : 'model-missing',
      ...(live.id && !live.installed ? { message: '所选流式模型尚未下载' } : {}),
    }
    runtime.diarization.resetJob()
    state.speakerCount = 0
    state.speakerQuality = null
    state.speakerTracks = null
    state.clientStats = null
    state.diarizationRev = 0
    state.speakerNamesRev = 0
    runtime.liveSpeakers?.start(dir)
    runtime.voiceprints?.resetLive()
    runtime.refinement.resetForNewMeeting()
    // A new recording closes the previous meeting's automatic backfill window and
    // cancels any manual retranslation still writing for that meeting.
    runtime.translate.resetForNewMeeting()
    state.firstChunkLogged = false
    state.tracks = []
    tracked = null
    warnedTrackMismatch = false
    // Fresh segmenter per meeting: its sample counter and audio history are per-meeting,
    // otherwise caption timestamps inherit the previous meeting's audio offset.
    runtime.segmenter = null
    // Spawn before the status broadcast so the first /state for this meeting
    // already carries remoteAudioPort for the page to connect to.
    if (process.platform === 'darwin' && runtime.sidecars.remoteAudioStatus() === 'failed') {
      // A previous helper may still be exiting after a reported failure. Start a
      // fresh one for this meeting rather than reusing the failed process.
      runtime.sidecars.ensureSystemAudio(false)
    }
    runtime.sidecars.ensureSystemAudio(settings.remoteMeeting === true)
    runtime.broadcast({ type: 'status', status: 'recording', dir })
    runtime.sidecars.ensureOverlay(true)
    runtime.sidecars.ensureRecordingControl(true)
    console.log(`[engine] meeting started → ${dir}`)
  }

  /**
   * Pause audio ingestion without ending the meeting. Frames that arrive while
   * paused are discarded, so timestamps continue from the last active sample
   * instead of leaving a silent wall-clock gap.
   */
  service.pause = () => {
    const { state } = runtime
    if (state.status !== 'recording' || state.paused) return false
    state.paused = true
    state.pausedAt = Date.now()
    // Drop the open draft streams on pause. No audio is accepted while paused;
    // the next unpaused frame starts a fresh stream from the VAD snapshot.
    endAllLiveStreams()
    if (state.asrLive?.active === true && !state.asrLive.reason) {
      state.asrLive = { ...state.asrLive, active: false, reason: 'paused' }
    }
    runtime.broadcast({ type: 'status', status: 'recording', paused: true, dir: state.dir })
    return true
  }

  service.resume = () => {
    const { state } = runtime
    if (state.status !== 'recording' || watch.expire() || !state.paused) return false
    if (state.pausedAt) state.pausedTotalMs = (state.pausedTotalMs ?? 0) + (Date.now() - state.pausedAt)
    state.pausedAt = null
    state.paused = false
    watch.resetProgress()
    if (state.asrLive?.reason === 'paused') {
      state.asrLive = { ...state.asrLive, active: true, reason: null }
    }
    runtime.broadcast({ type: 'status', status: 'recording', paused: false, dir: state.dir })
    return true
  }

  /**
   * Close the recording: flush the last segment, seal the WAV, write meta.json and
   * open the bounded backfill window.
   */
  service.stop = (reason = 'manual') => {
    const { state, settings } = runtime
    if (state.status !== 'recording') return
    // A failed flush or full disk must not keep a recording alive, abandon
    // the other WAV handles, or prevent the client from releasing its mic.
    function attempt(fn, failure = 'write-error') {
      try { fn() } catch (error) {
        console.error('[engine] stop:', error.message)
        if (reason !== 'write-error') reason = failure
      }
    }
    if (state.recordingEvent?.reason === 'write-error') reason = 'write-error'
    if (state.paused && state.pausedAt) {
      state.pausedTotalMs = (state.pausedTotalMs ?? 0) + (Date.now() - state.pausedAt)
      state.pausedAt = null
    }
    state.paused = false
    const activeDurationSeconds = Math.max(0, (Date.now() - state.startedAt - (state.pausedTotalMs ?? 0)) / 1000)
    const stopDir = state.dir
    // From here until the last queued segment has been transcribed and the
    // final file written, a new meeting must not reuse this state. /start is
    // refused (asr-finalizing) by the HTTP route and this guard covers WS too.
    closing = { dir: stopDir, completing: false }
    const tail = []
    if (runtime.segmenter) attempt(() => tail.push(...runtime.segmenter.flush()), 'asr-error')
    if (tracked) {
      for (const source of tracked.sources) {
        const segmenter = tracked.segmenters[source]
        if (!segmenter) continue
        attempt(() => {
          for (const segment of segmenter.flush()) {
            segment.source = source
            tail.push(segment)
          }
        }, 'asr-error')
      }
    }
    tail.sort((a, b) => a.t0 - b.t0)
    // Flush has closed every VAD stream. Drop the draft streams before the tail
    // finals take over their caption ids, so no late partial can reopen one.
    endAllLiveStreams()
    for (const segment of tail) attempt(() => service.emit(segment), 'asr-error')
    // A preview that never produced a VAD-closable segment still must not leave
    // a caret spinning after the recording ends.
    for (const [key, entry] of [...partials]) {
      if (entry.caption) finalizeDraft(key, entry)
      else partials.delete(key)
    }
    attempt(() => runtime.wavWriter?.close())
    runtime.wavWriter = null
    if (tracked) {
      for (const source of tracked.sources) attempt(() => tracked.writers[source]?.close())
      attempt(() => writeTrackManifest(true))
    }
    tracked = null
    attempt(() => runtime.sidecars.ensureOverlay(false), 'cleanup-error')
    attempt(() => runtime.sidecars.ensureRecordingControl(false), 'cleanup-error')
    attempt(() => runtime.sidecars.ensureSystemAudio(false), 'cleanup-error')
    state.status = 'idle'
    const recording = watch.finish(reason)
    attempt(() => writeFileSync(
      join(state.dir, MEETING_FILES.meta),
      JSON.stringify(
        {
          startedAt: new Date(state.startedAt).toISOString(),
          durationSeconds: (state.receivedSamples ?? 0) / SAMPLE_RATE,
          activeDurationSeconds,
          recording,
          pausedTotalMs: state.pausedTotalMs ?? 0,
          captions: state.captions.length,
          language: runtime.language,
          models: runtime.models,
          // Snapshot the recognition path this recording actually took. These
          // ids stay with the saved meeting even after the next model switch.
          asr: {
            threads,
            requestedLiveModel: state.asrLive?.modelId ?? settings.asrLiveModel ?? null,
            liveStreaming: state.asrLive?.active === true,
            liveFallbackReason: state.asrLive?.reason ?? null,
            finalModel: settings.asrFinalModel || 'sensevoice',
          },
        },
        null,
        2,
      ),
    ))
    if (recording.reason !== reason) watch.publish(reason, true)
    if (state.startedAt) {
      const wall = (Date.now() - state.startedAt) / 1000
      const audio = (state.receivedSamples ?? 0) / SAMPLE_RATE
      const stats = state.clientStats
      const sent = stats ? Number(stats.sent).toFixed(1) : '?'
      const dropped = stats ? Number(stats.dropped).toFixed(1) : '?'
      const reconnects = stats ? stats.reconnects : '?'
      console.log(
        `[engine] received ${audio.toFixed(1)}s of audio over ${wall.toFixed(1)}s wall (client sent ${sent}s, dropped ${dropped}s, reconnects ${reconnects})`,
      )
    }
    state.controlHiddenForMeeting = false
    if (state.asrLive) state.asrLive = { ...state.asrLive, active: false }
    runtime.voiceprints?.resetLive()
    // The only window in which the host may still fill gaps on its own. It is
    // bounded, and it is not re-opened by a restart: a restored meeting has no
    // window, so opening an old one never starts spending tokens.
    runtime.translate.markStopped(state.captions.length > 0)
    runtime.broadcast({ type: 'status', status: 'idle', dir: state.dir, reason })
    console.log(`[engine] meeting stopped (${state.captions.length} captions)`)
    // The HTTP /stop response has already returned by the time the worker
    // answers the last queued segment. Wait for those answers (and the speaker
    // embeddings for them), then write the final transcript and optional
    // Whisper refinement from completeClosing.
    maybeCompleteClosing()
  }

  /**
   * Transcribe one VAD segment and, if it survives the noise and level gates,
   * append it to the meeting: memory, transcript.jsonl, and the page.
   *
   * Memory keeps the newest `caps.maxCaptions` captions; every line still goes to
   * transcript.jsonl, so a long meeting stays complete on disk while the live
   * arrays stay bounded. `state.seq` is the true number of captions recorded and
   * is what `/state` reports as `countTotal`; `captions.length` is only what is
   * still in memory. Nothing re-reads the dropped tail, so a truncated caption is
   * never re-queued for translation — it is already on disk and only a manual
   * retranslation of the saved meeting will see it.
   *
   * @param {{samples: Float32Array, t0: number, t1: number}} segment
   */
  service.emit = segment => {
    const { state, settings } = runtime
    if (!state.dir) return
    // Destructure before queueing: the async callbacks must not keep the VAD
    // segment's Float32Array alive after the job has been posted.
    const dir = state.dir
    const source = segment.source || undefined
    const key = partialKey(source)
    const t0 = segment.t0
    const t1 = segment.t1
    const draft = partials.get(key)
    const draftCaption = draft?.caption || null
    // The worker reads this exact window from the WAV after the job reaches
    // the head of the queue; for a backlog this re-reads the saved original.
    const audioPath = source ? join(dir, TRACK_FILES[source]) : join(dir, MEETING_FILES.audio)
    const rms = segmentRms(segment.samples)
    // Gate before decode: a segment that is certain to be discarded should not
    // cost a SenseVoice pass. A visible draft survives if the final is dropped.
    if (rms < Number(settings.minRms ?? 0.002)) {
      console.log(`[engine] dropped quiet caption before decode (rms=${rms.toFixed(5)})`)
      if (draft) finalizeDraft(key, draft)
      return
    }
    if (draft) partials.delete(key)
    const lockedLanguage = lockedMeetingLanguage(settings)
    const job = {
      type: 'final',
      scope: dir,
      source: key,
      path: audioPath,
      t0,
      t1,
      lang: lockedLanguage ?? runtime.language,
    }
    pendingFinals += 1
    void speechRequest(job)
      .then(result => {
        if (result.cancelled) {
          if (draftCaption) finalizeDraftCaption(draftCaption, dir)
          return
        }
        const text = String(result.text ?? '').trim()
        if (!text) {
          if (draftCaption) finalizeDraftCaption(draftCaption, dir)
          return
        }
        if (!isMeaningfulText(text)) {
          console.log(`[engine] dropped noise caption: ${JSON.stringify(text)}`)
          if (draftCaption) finalizeDraftCaption(draftCaption, dir)
          return
        }
        if (runtime.state !== state || state.dir !== dir) return
        let caption
        if (draftCaption) {
          caption = draftCaption
          caption.t0 = roundToHundredths(t0)
          caption.t1 = roundToHundredths(t1)
          caption.text = text
          caption.lang = lockedLanguage ?? normalizeLang(result.lang) ?? runtime.language
          caption.at = Date.now()
          delete caption.partial
          if (!state.captions.includes(caption)) state.captions.push(caption)
        } else {
          state.seq += 1
          caption = {
            seq: state.seq,
            id: captionId(state.seq),
            t0: roundToHundredths(t0),
            t1: roundToHundredths(t1),
            text,
            lang: lockedLanguage ?? normalizeLang(result.lang) ?? runtime.language,
            at: Date.now(),
            ...(source ? { source } : {}),
          }
          state.captions.push(caption)
        }
        if (state.captions.length > runtime.caps.maxCaptions) state.captions.shift()
        writeCaptionLine(caption, dir)
        runtime.broadcast({ type: 'caption', caption })
        // Speaker and voiceprint models still need the same audio window, but
        // they receive it as a short read from disk at the moment the final
        // text is ready instead of a retained copy in the main heap.
        if (runtime.liveSpeakers || (state.status === 'recording' && runtime.voiceprints)) {
          try {
            const samples = readWavRange(audioPath, t0, t1)
            runtime.liveSpeakers?.offer(caption, samples)
            // The online clustering pass already has this caption's embedding;
            // only fall back to the standalone live matcher when it is disabled.
            if (state.status === 'recording' && state.liveSpeakersActive !== true) {
              runtime.voiceprints?.offerLive(caption, samples)
            }
          } catch (error) {
            console.warn('[engine] speaker clip read failed:', error.message)
          }
        }
        console.log(`[caption ${caption.id}] ${formatTimestamp(caption.t0)} ${caption.text}`)
      })
      .catch(error => {
        console.error('[engine] speech recognition failed:', error.message)
        if (state.dir === dir && state.recordingEvent?.reason !== 'asr-error') service.reportIssue('asr-error')
        if (draftCaption && runtime.state === state && state.dir === dir) finalizeDraftCaption(draftCaption, dir)
      })
      .finally(() => {
        pendingFinals -= 1
        maybeCompleteClosing()
      })
  }

  /** Turn an already detached interim caption into a permanent line without a final. */
  function finalizeDraftCaption(caption, dir = runtime.state.dir) {
    if (!caption) return
    delete caption.partial
    caption.at = Date.now()
    const state = runtime.state
    if (!state.captions.includes(caption)) state.captions.push(caption)
    writeCaptionLine(caption, dir)
    runtime.broadcast({ type: 'caption', caption })
  }

  /**
   * Close an interim caption that had no surviving final segment. Keeping the
   * last preview is better than leaving a caret stuck: the text already passed
   * the same noise/level gates before it was shown.
   */
  function finalizeDraft(key, draft) {
    partials.delete(key)
    const caption = draft?.caption
    if (caption) finalizeDraftCaption(caption)
  }

  /**
   * Queue the utterance VAD is still holding for a preview decode. The final
   * segment later takes over the same caption id, so the page sees the text
   * grow and then settle instead of a paragraph appearing all at once.
   *
   * At most one preview is in flight across both sources. When a final job is
   * being processed no new preview is submitted, and an answer that no longer
   * owns the current draft is ignored. The cooldown starts only after an
   * answered decode and backs off to twice its measured cost, so a busy
   * machine never builds a preview backlog.
   */
  service.emitPartial = (source, segmenter) => {
    const { state, settings } = runtime
    if (state.status !== 'recording' || state.paused || !state.dir || !segmenter?.preview) return
    // Speech-first mode: previews are opt-in now. Finals still arrive as each
    // utterance closes, with substantially less CPU in a meeting room.
    if (settings.streamPreview === false) return
    if (pendingFinals > 0 || previewTicket) return
    const now = Date.now()
    const key = partialKey(source)
    let entry = partials.get(key)
    if (entry?.pending) return
    if (entry && now - entry.lastAt < (entry.interval || PARTIAL_INTERVAL_MS)) return
    // One shared budget for mic and system audio. Without it, both sources
    // would decode in the same frame and double the CPU cost of previews.
    if (now - lastPreviewCompletedAt < PARTIAL_INTERVAL_MS) return
    // Alternate fairly when both sources are speaking. Otherwise the first
    // channel in the ingest order would win every slot while it is active.
    if (lastPreviewSource === source && tracked && tracked.sources.length > 1) {
      for (const other of tracked.sources) {
        if (other !== source && tracked.segmenters[other]?.hasActiveSpeech?.()) return
      }
    }
    const preview = segmenter.preview()
    if (!preview || preview.samples.length < PARTIAL_MIN_SECONDS * SAMPLE_RATE) return
    if (segmentRms(preview.samples) < Number(settings.minRms ?? 0.002)) return
    if (!entry) {
      entry = { caption: null, lastAt: 0, pending: false }
      partials.set(key, entry)
    }
    const dir = state.dir
    const lockedLanguage = lockedMeetingLanguage(settings)
    const audioPath = source ? join(dir, TRACK_FILES[source]) : join(dir, MEETING_FILES.audio)
    const t0 = preview.t0
    const t1 = preview.t1
    const ticket = {}
    previewTicket = ticket
    entry.pending = true
    entry.lastAt = now
    void speechRequest({
      type: 'preview',
      scope: dir,
      source: key,
      path: audioPath,
      t0,
      t1,
      lang: lockedLanguage ?? runtime.language,
    })
      .then(result => {
        if (!result || result.cancelled) return
        if (partials.get(key) !== entry || runtime.state !== state || state.dir !== dir) return
        if (state.status !== 'recording' || state.paused) return
        const completedAt = Date.now()
        lastPreviewCompletedAt = completedAt
        lastPreviewSource = source
        entry.interval = Math.max(PARTIAL_INTERVAL_MS, Math.min(5000, (Number(result.ms) || 0) * 2))
        const text = String(result.text ?? '').trim()
        if (!text || !isMeaningfulText(text)) return
        let caption = entry.caption
        if (!caption) {
          state.seq += 1
          caption = {
            seq: state.seq,
            id: captionId(state.seq),
            t0: roundToHundredths(t0),
            t1: roundToHundredths(t1),
            text,
            lang: lockedLanguage ?? normalizeLang(result.lang) ?? runtime.language,
            at: completedAt,
            partial: true,
            ...(source ? { source } : {}),
          }
          entry.caption = caption
          state.captions.push(caption)
          if (state.captions.length > runtime.caps.maxCaptions) state.captions.shift()
        } else {
          if (caption.text === text) {
            caption.t1 = roundToHundredths(t1)
            return
          }
          caption.text = text
          caption.t0 = roundToHundredths(t0)
          caption.t1 = roundToHundredths(t1)
          caption.lang = lockedLanguage ?? normalizeLang(result.lang) ?? runtime.language
          caption.at = completedAt
        }
        writeCaptionLine(caption, dir)
        runtime.broadcast({ type: 'caption', caption })
      })
      .catch(error => {
        console.warn('[engine] preview failed:', error.message)
      })
      .finally(() => {
        if (previewTicket === ticket) previewTicket = null
        const current = partials.get(key)
        if (current === entry) entry.pending = false
      })
  }

  /**
   * One interleaved frame from a source-aware recorder.
   *
   * Each channel has the same number of frames and shares the capture worklet's
   * timeline. We store each source independently and feed a separate VAD stream;
   * the compatibility mix is derived here and never used for tracked captions.
   *
   * @param {string[]} sources channel order advertised by the WebSocket URL
   * @param {Buffer} data interleaved Pcm16LE
   */
  service.ingestTracks = (sources, data) => {
    const { state } = runtime
    if (state.status !== 'recording' || state.paused || !state.dir) return
    const channels = pcm16Channels(data, sources.length)
    if (!channels) {
      console.warn(`[engine] dropped a ragged tracked frame (${data.byteLength} bytes, ${sources.length} channels)`)
      return
    }
    if (!tracked) {
      tracked = { sources: sources.slice(), writers: {}, segmenters: {}, samples: {} }
      for (const source of tracked.sources) {
        tracked.writers[source] = new WavWriter(join(state.dir, TRACK_FILES[source]))
        tracked.segmenters[source] = null
        tracked.samples[source] = 0
      }
      state.tracks = tracked.sources.slice()
      // Write an initial manifest immediately: a hard crash still leaves enough
      // information to find the source recordings beside the compatibility mix.
      writeTrackManifest(false)
      console.log(`[engine] tracked capture: ${tracked.sources.join(' + ')}`)
    } else if (tracked.sources.join(',') !== sources.join(',')) {
      if (!warnedTrackMismatch) {
        warnedTrackMismatch = true
        console.warn(`[engine] ignored a tracked frame with changed channels: ${sources.join(',')}`)
      }
      return
    }

    const frames = channels[0].length
    for (let channel = 0; channel < tracked.sources.length; channel++) {
      const source = tracked.sources[channel]
      tracked.writers[source].write(channels[channel])
      tracked.samples[source] += frames
    }

    // Compatibility output for old actions (refine, re-cut fallback, downloads).
    // `0.7` and the limiter match what the browser mixer used to send.
    if (runtime.wavWriter) {
      const micIndex = tracked.sources.indexOf('mic')
      const remoteIndex = tracked.sources.indexOf('remote')
      const mixed = new Float32Array(frames)
      for (let i = 0; i < frames; i++) {
        const remote = remoteIndex >= 0 ? channels[remoteIndex][i] * 0.7 : 0
        mixed[i] = softLimit((micIndex >= 0 ? channels[micIndex][i] : 0) + remote)
      }
      runtime.wavWriter.write(mixed)
    }
    state.receivedSamples = (state.receivedSamples ?? 0) + frames
    if (state.modelError) return

    // Audio is on disk before any detector/worker work. A missing or failed
    // model must not turn a transcription problem into lost meeting audio.
    try {
      recognizeChannels(channels)
    } catch (error) {
      state.modelError = String(error.message || error)
      console.error('[engine] tracked recognition failed:', state.modelError)
      service.reportIssue('asr-error')
    }
  }

  function recognizeChannels(channels) {
    const { settings } = runtime
    const previewEnabled = settings.streamPreview !== false
    if (!previewEnabled) endAllLiveStreams()
    const liveMinRms = Number(settings.minRms ?? 0.002)

    // Overlap cold model loading with the first utterance. No microphone is
    // opened and no ASR memory is allocated just by viewing the meeting list.
    if (!tracked.segmenters[tracked.sources[0]]) {
      if (previewEnabled && liveModelId && !liveFallback && !liveWorker) {
        try { ensureLiveWorker().postMessage({ type: 'warm' }) } catch (error) { liveFailure(error) }
      }
      if (!speechWorker && (!liveModelId || !previewEnabled || threads.final >= 4)) {
        try { ensureSpeechWorker().postMessage({ type: 'warm' }) }
        catch (error) { console.warn('[engine] ASR warmup:', error.message) }
      }
    }

    // Each source has its own VAD clock: both start at worklet frame zero and
    // every frame carries both channels, so their timestamps share one timeline.
    for (let channel = 0; channel < tracked.sources.length; channel++) {
      const source = tracked.sources[channel]
      if (!tracked.segmenters[source]) {
        tracked.segmenters[source] = segmenterFor(runtime, source)
      }
      const segmenter = tracked.segmenters[source]
      const key = partialKey(source)
      const liveCapable = previewEnabled && liveModelId && !liveFallback
      const hadLive = liveStreams.has(key)
      const segments = segmenter.feed(channels[channel])
      for (const segment of segments) {
        segment.source = source
        // Close the draft stream before its final job is queued. service.emit
        // reads partials synchronously, so this is what lets the final reuse
        // the same caption id and replace text typewriter-style.
        if (hadLive || liveStreams.has(key)) endLiveStream(source)
        service.emit(segment)
      }
      if (!previewEnabled) continue
      if (!liveCapable) {
        service.emitPartial(source, segmenter)
        continue
      }
      try {
        if (segments.length > 0) {
          // A closed utterance may share this frame with the start of the next
          // one. Start its draft only after the previous final was queued.
          if (segmenter.hasActiveSpeech()) {
            const next = segmenter.preview()
            if (next && segmentRms(next.samples) >= liveMinRms) {
              startLiveStream(source, next)
              markLiveStarted()
            }
          }
        } else {
          const active = liveStreams.get(key)
          if (active) {
            if (segmenter.hasActiveSpeech()) feedLiveStream(active, channels[channel])
            else endLiveStream(source)
          } else if (segmenter.hasActiveSpeech()) {
            const preview = segmenter.preview()
            if (preview && segmentRms(preview.samples) >= liveMinRms) {
              startLiveStream(source, preview)
              markLiveStarted()
            }
          }
        }
      } catch (error) {
        if (!liveFallback) liveFailure(error)
        service.emitPartial(source, segmenter)
      }
    }
  }

  /** Write/refresh tracks.json with the counts the engine actually received. */
  function writeTrackManifest(final) {
    const { state } = runtime
    if (!tracked || !state.dir) return
    const stats = state.clientStats ?? {}
    const remoteDropped = Math.max(0, Math.round(Number(stats.remoteDropped ?? 0) || 0))
    // An outgoing queue overflow loses whole interleaved frames, so both source
    // tracks are short by that many frames. Worklet overflow loses only remote.
    const outgoingDropped = Math.max(0, Math.round((Number(stats.dropped ?? 0) || 0) * SAMPLE_RATE))
    const manifest = {
      version: 1,
      sampleRate: SAMPLE_RATE,
      timeline: 'capture-worklet',
      tracks: TRACK_IDS.filter(source => tracked.sources.includes(source)).map(source => ({
        source,
        file: TRACK_FILES[source],
        samples: tracked.samples[source] ?? 0,
        droppedSamples: outgoingDropped + (source === 'remote' ? remoteDropped : 0),
        paddedSamples: Math.max(0, Number(source === 'remote' ? stats.paddedRemote : stats.paddedMic) || 0),
      })),
    }
    try {
      writeFileSync(join(state.dir, MEETING_FILES.tracks), JSON.stringify(manifest, null, 2) + '\n')
    } catch (error) {
      if (final) throw error
    }
  }

  /** Whisper rewrite of the current meeting, shared by the automatic pass and /refine. */
  service.runWhisperRefine = async (dir, captions) => {
    const { state, settings } = runtime
    const lease = runtime.meetingWork.acquire(dir, 'refine')
    if (!lease) throw new Error('meeting-busy')
    runtime.refinement.begin(dir)
    runtime.broadcast({
      type: 'status',
      status: 'idle',
      dir,
      refining: true,
      progress: runtime.refinement.view().progress,
    })
    try {
      const reportProgress = fraction => {
        const percent = Math.min(99, Math.round(fraction * 100))
        if (!runtime.refinement.setProgress(percent)) return
        runtime.broadcast({
          type: 'status',
          status: 'idle',
          dir,
          refining: true,
          progress: runtime.refinement.view().progress,
        })
      }
      const run = (samples, own, onProgress) =>
        transcribeByLanguage({
          models: runtime.models,
          samples,
          captions: own,
          dir,
          threads: Number(settings.threads ?? 4),
          onProgress,
        })
      const sourceTracks = meetingTracks(dir)
      const segments = []
      if (sourceTracks.length > 0) {
        // Refine each source from its own recording. Whisper segments stay
        // tagged with their source so overlapping tracks can never cross-attach.
        const share = 1 / sourceTracks.length
        for (const [index, track] of sourceTracks.entries()) {
          const own = captions.filter(caption => normalizeSource(caption.source) === track.source)
          if (own.length === 0) continue
          const { samples } = readWav(track.path)
          const ownSegments = await run(samples, own, fraction => reportProgress(index * share + fraction * share))
          for (const segment of ownSegments) segment.source = track.source
          segments.push(...ownSegments)
        }
        segments.sort((a, b) => a.t0 - b.t0)
      } else {
        // A re-cut has no audio.wav of its own; it reuses its original's recording.
        const { samples } = readWav(meetingAudioFile(dir))
        segments.push(...(await run(samples, captions, reportProgress)))
      }
      writeFileSync(
        join(dir, MEETING_FILES.whisperTranscript),
        segments.map(item => JSON.stringify(item)).join('\n') + '\n',
      )
      const merged = assignRefined(captions, segments)
      writeFinalTranscript(dir, captions)
      // The live meeting keeps its captions in memory; carry the refined text
      // over by id so the page shows it on the next poll, while the disk read
      // above keeps a long meeting's final transcript complete.
      if (dir === state.dir) {
        const refinedById = new Map(captions.filter(item => item.refined).map(item => [item.id, item.refined]))
        for (const caption of state.captions) {
          const refined = refinedById.get(caption.id)
          if (refined) caption.refined = refined
        }
      }
      console.log(`[engine] whisper ${segments.length} segments, refined ${merged.changed} captions`)
    } catch (error) {
      console.error('[engine] whisper refine failed:', error.message)
      runtime.refinement.fail(dir)
    } finally {
      runtime.refinement.finish()
      runtime.meetingWork.release(lease)
      runtime.broadcast({
        type: 'status',
        status: 'idle',
        dir,
        refining: false,
        skipped: runtime.refinement.view().skipped,
        speakers: state.speakerCount,
        progress: null,
      })
    }
  }

  /** Optional Whisper final pass, run after the meeting stops. */
  service.finalize = async (dir, captions) => {
    const { state, settings } = runtime
    const started = Date.now()
    runtime.refinement.clearSkipped()
    try {
      // Memory is capped for a long meeting; the transcript on disk is complete,
      // so the final file must be written from it rather than from the window.
      const saved = readMeetingCaptions(dir)
      const source = saved.length > 0 ? saved : captions
      const duration = source.length ? source[source.length - 1].t1 : 0
      const maxSeconds = Number(settings.refineMaxMinutes ?? 30) * 60
      if (settings.refine === false) runtime.refinement.skip({ code: 'off', dir })
      else if (!whisperAvailable(runtime.models)) runtime.refinement.skip({ code: 'no-model', dir })
      else if (duration > maxSeconds) {
        runtime.refinement.skip({
          code: 'too-long',
          dir,
          minutes: Math.round(duration / 60),
          max: Number(settings.refineMaxMinutes),
        })
      }
      if (!runtime.refinement.view().skipped) {
        // runWhisperRefine writes transcript.final.jsonl itself, from the refined
        // captions, so the skip path below is the only other writer.
        await service.runWhisperRefine(dir, source)
      } else {
        writeFinalTranscript(dir, source)
        console.log(`[engine] refine skipped: ${JSON.stringify(runtime.refinement.view().skipped)}`)
      }
    } catch (error) {
      console.error('[engine] finalize failed:', error.message)
    } finally {
      runtime.refinement.release()
      runtime.broadcast({
        type: 'status',
        status: 'idle',
        dir,
        refining: false,
        skipped: runtime.refinement.view().skipped,
        speakers: state.speakerCount,
      })
      console.log(`[engine] finalized in ${((Date.now() - started) / 1000).toFixed(1)}s`)
    }
  }

  /**
   * Restore the newest meeting so the panel still shows it after a restart.
   *
   * The transcript is the source; speaker and refinement state comes from the
   * final transcript when one was written, and translations from their own file.
   */
  service.loadLatestMeeting = () => {
    const { state } = runtime
    try {
      const names = runtime.store.listDirNames()
      // A re-cut is a child of its original; an old top-level one must never be
      // restored as the current meeting.
      let index = names.length - 1
      while (index >= 0 && runtime.store.recutOf(names[index])) index--
      if (index < 0) return
      const name = names[index]
      const dir = join(runtime.root, name)
      try {
        const meta = JSON.parse(readFileSync(join(dir, MEETING_FILES.meta), 'utf8'))
        const event = meta.recording?.event
        if (event && event.dir === dir) state.recordingEvent = event
      } catch { /* Early versions and unfinished recordings have no event. */ }
      const captions = readJsonl(join(dir, MEETING_FILES.transcript))
      if (!captions.length) return
      state.captions = captions
      state.seq = captions[captions.length - 1].seq
      state.dir = dir
      const report = runtime.store.readSpeakerReport(dir)
      state.speakerQuality = report?.quality ?? null
      state.speakerTracks = report?.tracks ?? null
      state.tracks = meetingTrackIds(dir)
      const finals = new Map(readJsonl(join(dir, MEETING_FILES.finalTranscript)).map(item => [item.id, item]))
      const speakers = new Set()
      for (const caption of captions) {
        const final = finals.get(caption.id)
        if (!final) continue
        // A manual edit is written to the final transcript (and invalidates old
        // machine revisions), so it must win over the append-only recognition log.
        if (typeof final.text === 'string') caption.text = final.text
        if (final.source) caption.source = final.source
        if (final.speaker) {
          caption.speaker = final.speaker
          speakers.add(speakerKey(caption.source, final.speaker))
        }
        if (final.refined) caption.refined = final.refined
        if (final.speakerConfidence != null) caption.speakerConfidence = final.speakerConfidence
      }
      // The raw transcript has no speaker fields; they come from the final
      // transcript merged above. Apply names only now, or every lookup sees a
      // null key and the restored meeting loses its saved labels on restart.
      runtime.diarization.applyNames(dir, captions)
      state.speakerCount = speakers.size
      runtime.translate.applyTo(dir, captions)
      console.log(`[engine] restored ${name} (${captions.length} captions)`)
    } catch {
      /* no previous meeting */
    }
  }

  return service
}
