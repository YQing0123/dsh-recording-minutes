/**
 * Imported-file transcription on a worker thread.
 *
 * The host already converted the upload to 16 kHz mono PCM16 WAV. This worker
 * does exactly what the live recorder does after that point: Silero VAD finds
 * speech, short pauses are joined, and the production SenseVoice recogniser
 * turns each region into a caption. Speaker separation runs afterwards through
 * the same diarization service as a recording.
 */
import { parentPort, workerData } from 'node:worker_threads'
import { setHostModules } from './deps.js'
import { readWav } from './wav.js'

setHostModules(workerData.hostModules)

let lastKey = ''
function progress(phase, fraction) {
  const value = Math.max(0, Math.min(1, Number(fraction) || 0))
  const rounded = Math.round(value * 100)
  const key = `${phase}:${rounded}`
  if (key === lastKey) return
  lastKey = key
  parentPort.postMessage({ type: 'progress', phase, fraction: value })
}

try {
  progress('loading', 0.01)
  const { samples, sampleRate } = readWav(workerData.audioPath)
  if (sampleRate !== 16000) {
    const error = new Error('导入音频必须转换为 16 kHz 采样率')
    error.code = 'bad-audio-format'
    throw error
  }
  if (samples.length === 0) {
    const error = new Error('导入的音频没有有效声音')
    error.code = 'no-audio'
    throw error
  }
  progress('loading', 0.08)
  const { speechRegions, buildSegments, transcribeSegments } = await import('./recut.js')
  const regions = speechRegions(workerData.models, samples, fraction => progress('vad', 0.08 + fraction * 0.22))
  if (regions.length === 0) {
    const error = new Error('没有识别到清晰的语音内容')
    error.code = 'no-speech'
    throw error
  }
  const segments = buildSegments(regions, [])
  if (segments.length === 0) {
    const error = new Error('没有识别到清晰的语音内容')
    error.code = 'no-speech'
    throw error
  }
  progress('transcribe', 0.3)
  const captions = await transcribeSegments({
    models: workerData.models,
    samples,
    segments,
    language: workerData.language,
    pinLanguage: workerData.pinLanguage,
    onProgress: fraction => progress('transcribe', 0.3 + fraction * 0.68),
  })
  if (captions.length === 0) {
    const error = new Error('没有识别到清晰的语音内容')
    error.code = 'no-speech'
    throw error
  }
  progress('transcribe', 0.99)
  parentPort.postMessage({
    type: 'done',
    result: {
      captions,
      durationSeconds: Number((samples.length / sampleRate).toFixed(2)),
    },
  })
} catch (error) {
  parentPort.postMessage({
    type: 'error',
    code: error && error.code ? String(error.code) : 'import-failed',
    message: String(error && error.message ? error.message : error),
    stack: error && error.stack ? String(error.stack) : undefined,
  })
}
