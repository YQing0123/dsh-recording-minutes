/**
 * Local audio-file import: transcribe the converted WAV, then hand the new
 * meeting to the same speaker-separation service recordings use.
 *
 * The host owns the upload and format conversion. By the time this service is
 * called, `<meeting>/audio.wav` is a mono 16 kHz PCM16 file with no transcript
 * yet. Everything after transcription is the normal saved-meeting shape, so
 * transcript editing, speaker editing, re-cut and AI minutes need no special
 * "imported" branch.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Worker } from 'node:worker_threads'
import { hostModulesDir } from './lib/deps.js'
import { lockedMeetingLanguage } from './settings-store.js'
import {
  MEETING_FILES,
  validatedMeetingDir,
  writeFinalTranscript,
} from './meeting-files.js'

function codedError(code, message = code) {
  const error = new Error(message)
  error.code = code
  return error
}

function transcribeInWorker({ models, audioPath, language, pinLanguage, onProgress }) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./lib/import-audio-worker.js', import.meta.url), {
      workerData: { models, audioPath, language, pinLanguage, hostModules: hostModulesDir() },
    })
    let settled = false
    const finish = async (settle, value) => {
      if (settled) return
      settled = true
      try {
        await worker.terminate()
      } catch {}
      settle(value)
    }
    worker.on('message', message => {
      if (!message || typeof message !== 'object') return
      if (message.type === 'progress') {
        onProgress(message.phase, message.fraction)
      } else if (message.type === 'done') {
        void finish(resolve, message.result)
      } else if (message.type === 'error') {
        const error = codedError(message.code || 'import-failed', message.message || '音频转写失败')
        error.stack = message.stack || error.stack
        void finish(reject, error)
      }
    })
    worker.on('error', error => void finish(reject, error))
    worker.on('exit', code => {
      if (!settled) void finish(reject, codedError('import-failed', `音频转写进程意外退出（${code}）`))
    })
  })
}

export function createImportAudio(runtime) {
  const service = {}
  let state = null
  let lastBroadcast = 0
  let nextJob = 0

  service.view = () => state
  service.isActive = () => state?.active === true

  /**
   * Transcribe one already-converted imported meeting. The returned promise
   * resolves after the transcript and duration are committed (and speaker
   * separation has been *started* in the background); failures carry a stable
   * error code for the host to translate.
   */
  service.run = async id => {
    if (state?.active) throw codedError('import-busy', '正在导入其他音频，请稍候')
    const dir = validatedMeetingDir(runtime.root, id)
    if (!dir) throw codedError('no-such-meeting', '未找到该会议记录')
    const audioPath = join(dir, MEETING_FILES.audio)
    if (!existsSync(audioPath)) throw codedError('no-audio', '没有可用的音频文件')
    const lease = runtime.meetingWork.acquire(dir, 'import')
    if (!lease) throw codedError('meeting-busy', '该会议正在处理其他任务，请稍候')

    const jobId = `import-${Date.now().toString(36)}-${++nextJob}`
    const startedAt = Date.now()
    const setProgress = (phase, fraction) => {
      // A new import must not inherit `done`/`failed`/caption counts from the
      // previous job: detail polling and the home button treat those as the
      // current job's state. Only the same job's progress may carry forward.
      const current = state && state.id === jobId ? state : {}
      state = {
        ...current,
        active: true,
        id: jobId,
        meetingId: id,
        phase,
        progress: Math.max(0, Math.min(1, Number(fraction) || 0)),
        startedAt,
      }
      const now = Date.now()
      if (now - lastBroadcast > 200) {
        lastBroadcast = now
        runtime.broadcast({ type: 'import', import: state })
      }
    }
    setProgress('loading', 0.01)

    let result = null
    try {
      const locked = lockedMeetingLanguage(runtime.settings)
      const language = locked ?? runtime.language ?? 'auto'
      result = await transcribeInWorker({
        models: runtime.models,
        audioPath,
        language,
        pinLanguage: locked != null,
        onProgress: (phase, fraction) => setProgress(phase ?? 'transcribe', fraction),
      })
      const captions = result.captions
      if (!captions || captions.length === 0) throw codedError('no-speech', '没有识别到清晰的语音内容')

      // Build the normal saved-meeting transcript pair. The first write starts
      // from an empty transcript file so a partially failed previous import can
      // never leave stale captions behind.
      writeFileSync(join(dir, MEETING_FILES.transcript), '')
      writeFinalTranscript(dir, captions)
      const finalLines = readFileSync(join(dir, MEETING_FILES.finalTranscript), 'utf8')
      writeFileSync(join(dir, MEETING_FILES.transcript), finalLines)

      const metaPath = join(dir, MEETING_FILES.meta)
      let meta = {}
      try {
        meta = JSON.parse(readFileSync(metaPath, 'utf8'))
      } catch {}
      const nextMeta = {
        ...meta,
        durationSeconds: result.durationSeconds,
        captions: captions.length,
        importedAt: meta.importedAt || new Date().toISOString(),
      }
      writeFileSync(metaPath, JSON.stringify(nextMeta, null, 2))
      state = {
        active: false,
        done: true,
        id: jobId,
        meetingId: id,
        phase: 'done',
        progress: 1,
        startedAt: state?.startedAt || Date.now(),
        captions: captions.length,
        durationSeconds: result.durationSeconds,
      }
    } catch (error) {
      const code = error && error.code ? String(error.code) : 'import-failed'
      state = {
        active: false,
        failed: true,
        id: jobId,
        meetingId: id,
        phase: 'error',
        progress: 1,
        error: code,
        message: String(error && error.message ? error.message : error),
      }
      error.code = code
      throw error
    } finally {
      runtime.meetingWork.release(lease)
      runtime.broadcast({ type: 'import', import: state })
    }

    // The transcription lease is released, and a done state is visible. Speaker
    // separation runs exactly as it does after a recording; the host notices
    // completion through its usual detail polling.
    let diarization = 'unavailable'
    try {
      const available = runtime.capabilities?.read?.().models?.diarization === true
      if (available) {
        diarization = 'scheduled'
        void runtime.diarization.start(dir).then(outcome => {
          if (outcome && outcome.error) console.warn(`[engine] imported meeting speaker separation skipped: ${outcome.error}`)
        }).catch(error => {
          console.warn('[engine] imported meeting speaker separation failed:', error?.message || error)
        })
      }
    } catch (error) {
      console.warn('[engine] could not schedule speaker separation for import:', error?.message || error)
    }
    return {
      ok: true,
      id,
      captions: result.captions.length,
      durationSeconds: result.durationSeconds,
      diarization,
    }
  }

  return service
}
