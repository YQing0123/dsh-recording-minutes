/**
 * Live, source-local speaker clustering for captions that are still being
 * recorded. WeSpeaker embeddings are already shipped for voiceprints; this
 * service reuses the same low-priority worker and online-joins each caption's
 * embedding to the nearest running centroid.
 *
 * It is deliberately conservative: a label is only written once an embedding
 * is available (short/noisy clips stay unlabelled), labels are local to their
 * capture source, and an explicit per-source expected count is honoured as a
 * cap. Stopping lets already queued captions finish, so tail speech is not
 * lost; a new meeting increments the epoch and invalidates stale work.
 */
import { appendFileSync } from 'node:fs'
import { join } from 'node:path'
import { MEETING_FILES } from '../lib/contracts.js'
import { normalizeSource, speakerKey } from './lib/tracks.js'
import { diarizationAvailable } from './lib/diarize-model.js'

const ATTACH_THRESHOLD = 0.52
// A long segment that scores well below every known speaker starts a new
// cluster. Between this and ATTACH_THRESHOLD we keep the existing speaker:
// WeSpeaker scores for noisy/short Chinese TTS snippets scatter downwards,
// and letting every dip spawn "发言人 N" was much worse than conservatively
// staying with the best match.
const NEW_CLUSTER_BELOW = 0.38
// Short clips ("好的", "收到") have unstable embeddings. They may join a
// strong existing cluster, but they are not enough evidence for a new speaker.
const MIN_NEW_CLUSTER_SECONDS = 2.4
const MAX_EMBED_SECONDS = 6
const MAX_SPEAKERS = 8
const MIN_SAMPLES = 8000
const MAX_QUEUE = 24
const WARMUP_SAMPLES = 16000

function unitVector(vector) {
  const out = new Float64Array(256)
  let norm = 0
  for (let i = 0; i < 256; i++) {
    const value = Number(vector[i]) || 0
    out[i] = value
    norm += value * value
  }
  norm = Math.sqrt(norm) || 1
  for (let i = 0; i < 256; i++) out[i] /= norm
  return out
}

function dot(left, right) {
  let sum = 0
  for (let i = 0; i < 256; i++) sum += left[i] * right[i]
  return sum
}

export function createLiveSpeakers(runtime) {
  const service = {}
  let epoch = 0
  let queue = []
  let running = false
  let broken = false
  let idleWaiters = []
  const groups = new Map()

  const canEmbed = () => typeof runtime.voiceprints?.embedLive === 'function' && diarizationAvailable(runtime.models)

  function expectedFor(source) {
    const settings = runtime.settings
    const raw =
      source === 'mic'
        ? settings.micExpectedSpeakers
        : source === 'remote'
          ? settings.remoteExpectedSpeakers
          : settings.expectedSpeakers
    return Math.max(0, Math.min(20, Math.trunc(Number(raw) || 0)))
  }

  function groupFor(source) {
    if (!groups.has(source)) groups.set(source, [])
    return groups.get(source)
  }

  function refreshState(dir) {
    const state = runtime.state
    if (state.dir !== dir) return
    const keys = new Set()
    for (const caption of state.captions ?? []) {
      if (caption.speaker != null) keys.add(speakerKey(normalizeSource(caption.source), caption.speaker))
    }
    if (keys.size > 0) {
      state.speakerCount = keys.size
      if (!state.speakerQuality) state.speakerQuality = { live: true, speakers: keys.size }
    }
  }

  function applyVoiceprintName(dir, source, number, match) {
    if (!match || !match.name) return false
    const names = runtime.diarization?.loadNames?.(dir) || {}
    const key = speakerKey(source || null, number)
    if (names[key]) return false
    names[key] = match.name
    runtime.diarization.saveNames(dir, names)
    runtime.diarization.applyNames(dir, runtime.state.captions)
    runtime.broadcast({ type: 'speakers', names, dir })
    return true
  }

  function writeCaption(dir, caption) {
    try {
      appendFileSync(join(dir, MEETING_FILES.transcript), JSON.stringify(caption) + '\n')
    } catch (error) {
      console.error('[live-speakers] could not persist a speaker label:', error.message)
    }
  }

  function label(caption, source, number, confidence) {
    const state = runtime.state
    const dir = caption?._liveSpeakerDir
    if (!caption || !dir) return
    delete caption._liveSpeakerDir
    if (state.dir !== dir) return
    caption.speaker = number
    if (confidence != null) caption.speakerConfidence = confidence
    const key = speakerKey(source || null, number)
    const names = runtime.diarization?.loadNames?.(dir) || {}
    if (names[key]) caption.speakerName = names[key]
    else delete caption.speakerName
    // `readCaptions` overlays later JSON lines with the same id. Persist the
    // label immediately so polling clients see it without waiting for stop.
    writeCaption(dir, caption)
    refreshState(dir)
  }

  function offerSingle(caption, source, dir, myEpoch) {
    if (!caption || caption.speaker != null || myEpoch !== epoch || runtime.state.dir !== dir) return
    caption._liveSpeakerDir = dir
    label(caption, source, 1, 1)
  }

  service.start = dir => {
    epoch += 1
    queue = []
    groups.clear()
    broken = false
    runtime.state.liveSpeakersActive = canEmbed()
    if (runtime.state.liveSpeakersActive) {
      // Warm the embedding worker while the first utterance is still being
      // spoken. Its result is intentionally discarded.
      Promise.resolve(runtime.voiceprints.embedLive(new Float32Array(WARMUP_SAMPLES))).catch(() => {})
    }
  }

  function whenIdle() {
    if (!running && queue.length === 0) return Promise.resolve()
    return new Promise(resolve => idleWaiters.push(resolve))
  }

  function releaseIdleWaiters() {
    if (running || queue.length > 0) return
    for (const resolve of idleWaiters.splice(0)) resolve()
  }

  /**
   * Stop accepting new work, let queued embeddings label the last VAD tail,
   * and resolve once all labels have been written. The finalizer awaits this
   * before snapshotting transcript.final.jsonl so late labels are not lost.
   */
  service.stop = () => {
    runtime.state.liveSpeakersActive = false
    return whenIdle()
  }

  service.whenIdle = whenIdle

  service.cancel = () => {
    epoch += 1
    queue = []
    runtime.state.liveSpeakersActive = false
  }

  service.isActive = () => runtime.state.liveSpeakersActive === true

  service.offer = (caption, samples) => {
    const state = runtime.state
    if (!caption || caption.speaker != null || !state.dir || broken) return
    const source = normalizeSource(caption.source)
    const expected = expectedFor(source)
    if (expected === 1) {
      const hasSavedVoice =
        runtime.settings.voiceprintMatching === true && runtime.voiceprints?.hasProfiles?.() === true
      if (!hasSavedVoice) {
        offerSingle(caption, source, state.dir, epoch)
        return
      }
    }
    if (!canEmbed() || state.liveSpeakersActive !== true) return
    if (!samples || samples.length < MIN_SAMPLES) return
    if (queue.length >= MAX_QUEUE) return
    const maxSamples = MAX_EMBED_SECONDS * 16000
    const use = samples.length > maxSamples ? samples.subarray(0, maxSamples) : samples
    queue.push({
      epoch,
      dir: state.dir,
      source,
      caption,
      samples: new Float32Array(use),
    })
    if (!running) void drain()
  }

  async function drain() {
    if (running) return
    running = true
    try {
      while (queue.length > 0) {
        const job = queue.shift()
        if (job.epoch !== epoch || runtime.state.dir !== job.dir || broken) continue
        let vector
        try {
          vector = await runtime.voiceprints.embedLive(job.samples)
        } catch (error) {
          broken = true
          queue = []
          runtime.state.liveSpeakersActive = false
          console.error('[live-speakers] embedding unavailable, live labels disabled for this meeting:', error.message)
          break
        }
        if (job.epoch !== epoch || runtime.state.dir !== job.dir || broken) continue
        if (!vector || vector.length !== 256) continue
        const probe = unitVector(vector)
        const list = groupFor(job.source)
        const expected = expectedFor(job.source)
        const cap = expected > 1 ? Math.min(expected, 20) : MAX_SPEAKERS
        const seconds = Math.max(0.5, Math.min(MAX_EMBED_SECONDS, job.samples.length / 16000))
        let best = list[0] ?? null
        let bestScore = best ? dot(probe, best.centroid) : -1
        for (const cluster of list.slice(1)) {
          const score = dot(probe, cluster.centroid)
          if (score > bestScore) {
            best = cluster
            bestScore = score
          }
        }
        let chosen = null
        let score = 1
        if (!best) {
          if (seconds < MIN_NEW_CLUSTER_SECONDS && expected !== 1) continue
          chosen = { number: 1, centroid: probe, weight: 0 }
          list.push(chosen)
        } else if (bestScore >= ATTACH_THRESHOLD || bestScore >= NEW_CLUSTER_BELOW || list.length >= cap) {
          chosen = best
          score = Math.max(0, bestScore)
        } else if (seconds >= MIN_NEW_CLUSTER_SECONDS && list.length < cap) {
          const number = list.reduce((max, cluster) => Math.max(max, cluster.number), 0) + 1
          chosen = { number, centroid: probe, weight: 0 }
          list.push(chosen)
        } else {
          continue
        }
        // Running duration-weighted centroid, renormalised after each update.
        const weight = Math.max(0.01, chosen.weight || 0.01)
        const next = new Float64Array(256)
        const total = weight + seconds
        for (let i = 0; i < 256; i++) next[i] = (chosen.centroid[i] * weight + probe[i] * seconds) / total
        chosen.centroid = unitVector(next)
        chosen.weight = total
        let voiceMatch = null
        try {
          const existingNames = runtime.diarization?.loadNames?.(job.dir) || {}
          const key = speakerKey(job.source || null, chosen.number)
          if (!existingNames[key] && runtime.voiceprints?.matchLiveVector) {
            voiceMatch = runtime.voiceprints.matchLiveVector(probe, job.source)
            applyVoiceprintName(job.dir, job.source, chosen.number, voiceMatch)
          }
        } catch (error) {
          console.error('[live-speakers] voiceprint lookup failed:', error.message)
        }
        job.caption._liveSpeakerDir = job.dir
        label(job.caption, job.source, chosen.number, Number(Math.max(0, Math.min(1, score)).toFixed(3)))
        if (voiceMatch && job.caption.speakerName === voiceMatch.name) {
          job.caption.voiceMatch = voiceMatch
          runtime.broadcast({
            type: 'voiceprints',
            kind: 'match',
            dir: job.dir,
            captionId: job.caption.id,
            match: voiceMatch,
          })
        }
      }
    } finally {
      running = false
      if (queue.length > 0 && !broken && queue[0].epoch === epoch) void drain()
      else releaseIdleWaiters()
    }
  }

  /** Test seam: snapshot of the current source-local clusters. */
  service.snapshot = () => {
    const out = {}
    for (const [source, list] of groups) {
      out[source || 'legacy'] = list.map(cluster => ({ number: cluster.number, weight: cluster.weight }))
    }
    return out
  }

  return service
}
