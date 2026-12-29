/**
 * Long-lived streaming ASR worker for X-ASR (sherpa-onnx OnlineRecognizer).
 *
 * The main thread posts speech at its natural pace:
 *   start { key, id, samples }  — first active-speech window, including pre-roll
 *   audio { key, id, samples }  — continuation of that speech
 *   end   { key, id }           — the VAD segment closed; drop this stream
 * Results are deliberately not final captions. The caller ignores any result
 * whose id is no longer its active stream, and the offline SenseVoice final
 * replaces the same draft caption when the utterance closes.
 */
import { parentPort, workerData } from 'node:worker_threads'
import { setHostModules } from './deps.js'
import { createStreamingRecognizer, decodeStreamChunk } from './asr.js'

setHostModules(workerData.hostModules)

let recognizer = null
/** @type {Map<string, {id:string, stream:object, text:string}>} */
const streams = new Map()

function post(message) {
  try {
    parentPort.postMessage(message)
  } catch {}
}

function ensureRecognizer() {
  if (recognizer) return recognizer
  recognizer = createStreamingRecognizer(workerData)
  return recognizer
}

function accept(entry, samples) {
  if (!samples || samples.length === 0) return
  const text = decodeStreamChunk(ensureRecognizer(), entry.stream, samples)
  if (text === null || text === entry.text) return
  entry.text = text
  // Empty text is not a caption update; keep the last shown draft until the
  // decoder has produced a real token.
  if (text) post({ type: 'result', key: entry.key, id: entry.id, text })
}

function drop(key, id) {
  const current = streams.get(key)
  if (!current || (id && current.id !== id)) return
  streams.delete(key)
}

parentPort.on('message', message => {
  if (!message || typeof message !== 'object') return
  try {
    if (message.type === 'warm') {
      ensureRecognizer()
    } else if (message.type === 'start') {
      const rec = ensureRecognizer()
      const current = streams.get(message.key)
      if (current) streams.delete(message.key)
      const stream = rec.createStream()
      const entry = { key: message.key, id: message.id, stream, text: '' }
      streams.set(message.key, entry)
      accept(entry, message.samples)
    } else if (message.type === 'audio') {
      const entry = streams.get(message.key)
      if (!entry || entry.id !== message.id) return
      accept(entry, message.samples)
    } else if (message.type === 'end') {
      drop(message.key, message.id)
    } else if (message.type === 'reset') {
      streams.clear()
    }
  } catch (error) {
    console.error('[stream-asr]', error && error.stack ? error.stack : error)
    post({ type: 'fatal', message: String(error && error.message ? error.message : error) })
  }
})
