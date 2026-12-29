/**
 * One long-lived speech worker: the audio ingest loop only posts tiny jobs.
 *
 * The worker owns the sole SenseVoice recognizer and reads each audio window
 * from the meeting's WAV. Finals always take precedence; previews are kept at
 * most one per meeting+source and are dropped as soon as that source's final
 * caption arrives. A preview already being decoded cannot be interrupted, but
 * its result is ignored by the caller when it is no longer the current draft.
 */
import { parentPort, workerData } from 'node:worker_threads'
import { setHostModules } from './deps.js'
import { createRecognizer } from './asr.js'
import { readWavRange } from './wav.js'

setHostModules(workerData.hostModules)

let recognizer = null
let running = false
/** @type {Array<object>} */
const finals = []
/** @type {Map<string, object>} newest queued preview for a meeting/source */
const previews = new Map()

function previewKey(scope, source) {
  return `${scope}\u0000${source}`
}

function post(message) {
  try {
    parentPort.postMessage(message)
  } catch {}
}

function cancelPreview(key) {
  const job = previews.get(key)
  if (!job) return
  previews.delete(key)
  post({ type: 'cancelled', id: job.id, kind: 'preview', scope: job.scope, source: job.source })
}

function ensureRecognizer() {
  if (!recognizer) {
    recognizer = createRecognizer({
      models: workerData.models,
      language: workerData.language,
      threads: Number(workerData.threads) || 2,
    })
  }
  return recognizer
}

function execute(job) {
  const started = Date.now()
  try {
    const samples = readWavRange(job.path, job.t0, job.t1)
    if (samples.length === 0) {
      post({
        type: 'result',
        id: job.id,
        kind: job.kind,
        scope: job.scope,
        source: job.source,
        text: '',
        lang: null,
        empty: true,
        ms: Date.now() - started,
      })
      return
    }
    const result = ensureRecognizer().transcribe(samples, job.lang)
    post({
      type: 'result',
      id: job.id,
      kind: job.kind,
      scope: job.scope,
      source: job.source,
      text: String(result.text ?? ''),
      lang: result.lang ?? null,
      ms: Date.now() - started,
    })
  } catch (error) {
    post({
      type: 'error',
      id: job.id,
      kind: job.kind,
      scope: job.scope,
      source: job.source,
      message: String(error && error.message ? error.message : error),
    })
  }
}

function schedule() {
  if (running) return
  running = true
  setImmediate(run)
}

function run() {
  running = false
  // Finals win over any queued or newly arrived preview. All calls are
  // synchronous in this worker; messages that arrive during a decode are
  // handled by the event loop before the next scheduled run.
  const job = finals.shift()
  if (job) {
    execute(job)
    schedule()
    return
  }
  const next = previews.entries().next()
  if (!next.done) {
    const [key, preview] = next.value
    previews.delete(key)
    execute(preview)
    schedule()
  }
}

parentPort.on('message', message => {
  if (!message || typeof message !== 'object') return
  if (message.type === 'warm') {
    // Leave a failed initialization retryable by the first real request.
    try { ensureRecognizer() } catch (error) { console.warn('[asr] warmup:', error.message) }
  } else if (message.type === 'final') {
    const key = previewKey(message.scope, message.source)
    cancelPreview(key)
    finals.push(message)
    schedule()
  } else if (message.type === 'preview') {
    const key = previewKey(message.scope, message.source)
    cancelPreview(key)
    previews.set(key, message)
    schedule()
  } else if (message.type === 'cancelPreviews') {
    for (const key of [...previews.keys()]) cancelPreview(key)
  }
})
