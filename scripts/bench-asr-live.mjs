#!/usr/bin/env node
/**
 * Small, dependency-free online-ASR benchmark.
 *
 * It feeds a 16 kHz WAV in the same 100 ms frames the recorder uses, and
 * measures decode CPU time (RTF), time to first visible text (in audio time
 * and CPU time), and the number of draft updates. It is not a quality/WER
 * benchmark. Missing models are skipped, so it is safe to run without the
 * optional ~169 MB downloads.
 *
 * Usage:
 *   node scripts/bench-asr-live.mjs --wav /path/to/16k.wav
 *   node scripts/bench-asr-live.mjs --wav /path/to/16k.wav --model x-asr-zh-en-960ms-int8
 *   node scripts/bench-asr-live.mjs --wav /path/to/16k.wav --json
 */
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { performance } from 'node:perf_hooks'
import { asrFiles } from '../engine/lib/asr-models.js'
import { ASR_MODELS, DEFAULT_LIVE_ASR_MODEL, asrModelById } from '../lib/asr-catalog.js'
import { readWav } from '../engine/lib/wav.js'

function parseArgs(argv) {
  const out = {}
  for (let i = 0; i < argv.length; i += 1) {
    const value = argv[i]
    if (value === '--json') out.json = true
    else if (value.startsWith('--')) out[value.slice(2)] = argv[++i]
  }
  return out
}

const args = parseArgs(process.argv.slice(2))
const modelsDir = resolve(
  args.models || join(homedir(), '.dsh', 'cache', 'dsh-recording-minutes', 'models'),
)
const wavPath = args.wav ? resolve(args.wav) : null
const frameMs = Number(args.frames || 100)
const runs = Math.max(1, Number(args.runs || 3))
const threads = Number(args.threads || 2)

const requestedModels = args.model
  ? [args.model]
  : ASR_MODELS.filter(model => model.roles.includes('live') && !model.builtin).map(model => model.id)

function skip(reason) {
  if (args.json) process.stdout.write(`${JSON.stringify({ skipped: true, reason })}\n`)
  else console.log(`SKIP: ${reason}`)
  process.exit(0)
}

if (!wavPath || !existsSync(wavPath)) {
  skip('未提供 --wav（16 kHz 单声道 WAV）；跳过流式性能基准')
}
if (!Number.isFinite(frameMs) || frameMs <= 0) skip('--frames 必须为正数（毫秒）')

const wav = readWav(wavPath)
if (wav.sampleRate !== 16000) {
  skip(`基准需要 16 kHz WAV，收到 ${wav.sampleRate} Hz；请先转换音频`)
}
if (!wav.samples.length) skip('WAV 没有音频样本')

const require = createRequire(import.meta.url)
let sherpa
try {
  sherpa = require('sherpa-onnx-node')
} catch (error) {
  skip(`无法加载 sherpa-onnx-node：${error.message}`)
}

function makeRecognizer(modelId) {
  const model = asrModelById(modelId)
  if (!model) throw new Error(`未知模型：${modelId}`)
  if (model.builtin) throw new Error(`${modelId} 不是 X-ASR 在线模型`)
  const files = asrFiles(modelsDir, modelId)
  if (!files || !files.encoder || !files.decoder || !files.joiner || !files.tokens) {
    throw new Error(`模型文件不完整：${modelId}`)
  }
  // asrFiles returns paths even when absent; let the existence check be explicit.
  for (const key of ['encoder', 'decoder', 'joiner', 'tokens']) {
    if (!existsSync(files[key])) throw new Error(`模型文件未安装：${files[key]}`)
  }
  return new sherpa.OnlineRecognizer({
    featConfig: { sampleRate: 16000, featureDim: 80 },
    modelConfig: {
      transducer: { encoder: files.encoder, decoder: files.decoder, joiner: files.joiner },
      tokens: files.tokens,
      numThreads: threads,
      provider: 'cpu',
      debug: 0,
    },
    decodingMethod: 'greedy_search',
    maxActivePaths: 4,
    enableEndpoint: 0,
  })
}

/** First 20 ms frame above a low energy threshold; used to separate leading silence. */
function speechOnsetMs(samples) {
  const window = 320
  for (let offset = 0; offset + window <= samples.length; offset += window) {
    let sum = 0
    for (let i = 0; i < window; i += 1) sum += samples[offset + i] * samples[offset + i]
    if (Math.sqrt(sum / window) >= 0.003) return (offset / 16000) * 1000
  }
  return 0
}

function oneRun(recognizer, samples, chunkSamples) {
  const stream = recognizer.createStream()
  const started = performance.now()
  let firstTextAudioMs = null
  let firstTextCpuMs = null
  let lastText = ''
  let updates = 0
  let audioMs = 0

  for (let offset = 0; offset < samples.length; offset += chunkSamples) {
    const slice = samples.subarray(offset, Math.min(samples.length, offset + chunkSamples))
    stream.acceptWaveform({ samples: slice, sampleRate: 16000 })
    while (recognizer.isReady(stream)) recognizer.decode(stream)
    audioMs += (slice.length / 16000) * 1000
    const text = String(recognizer.getResult(stream).text || '').trim()
    if (text && firstTextAudioMs === null) {
      firstTextAudioMs = audioMs
      firstTextCpuMs = performance.now() - started
    }
    if (text !== lastText) {
      updates += 1
      lastText = text
    }
  }
  stream.inputFinished()
  while (recognizer.isReady(stream)) recognizer.decode(stream)
  const text = String(recognizer.getResult(stream).text || '').trim()
  if (text !== lastText) updates += 1
  const decodeMs = performance.now() - started
  const totalAudioMs = (samples.length / 16000) * 1000
  return {
    decodeMs,
    rtf: decodeMs / totalAudioMs,
    firstTextAudioMs,
    firstTextCpuMs,
    firstTextAfterSpeechMs:
      firstTextAudioMs === null ? null : Math.max(0, firstTextAudioMs - speechOnsetMs(samples)),
    updates,
    text,
  }
}

const median = values => {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b)
  if (!sorted.length) return null
  return sorted[Math.floor(sorted.length / 2)]
}

const chunkSamples = Math.max(1, Math.round((16000 * frameMs) / 1000))
const results = []
for (const modelId of requestedModels) {
  if (!asrModelById(modelId)) {
    results.push({ model: modelId, skipped: '未知模型' })
    continue
  }
  let recognizer
  try {
    recognizer = makeRecognizer(modelId)
  } catch (error) {
    results.push({ model: modelId, skipped: error.message })
    continue
  }
  try {
    // First pass warms native allocations; measured passes follow.
    oneRun(recognizer, wav.samples, chunkSamples)
    const measured = []
    for (let i = 0; i < runs; i += 1) {
      measured.push(oneRun(recognizer, wav.samples, chunkSamples))
    }
    const row = {
      model: modelId,
      audioSeconds: +(wav.samples.length / 16000).toFixed(2),
      frameMs,
      threads,
      runs,
      rtf: median(measured.map(run => run.rtf)),
      firstTextAudioMs: median(measured.map(run => run.firstTextAudioMs)),
      speechOnsetMs: +speechOnsetMs(wav.samples).toFixed(0),
      firstTextAfterSpeechMs: median(measured.map(run => run.firstTextAfterSpeechMs)),
      firstTextCpuMs: median(measured.map(run => run.firstTextCpuMs)),
      updates: median(measured.map(run => run.updates)),
      text: measured[measureTextIndex(measured)]?.text ?? '',
    }
    results.push(row)
  } finally {
    if (recognizer && typeof recognizer.free === 'function') recognizer.free()
  }
}

function measureTextIndex(rows) {
  return Math.min(rows.length - 1, Math.floor(rows.length / 2))
}

if (args.json) {
  process.stdout.write(`${JSON.stringify({ wav: wavPath, modelsDir, results }, null, 2)}\n`)
} else {
  console.log(`audio: ${wavPath} (${(wav.samples.length / 16000).toFixed(2)}s, 16 kHz)`)
  console.log(`frames: ${frameMs}ms; threads: ${threads}; measured runs: ${runs} (one warm-up)`)
  for (const row of results) {
    if (row.skipped) {
      console.log(`SKIP ${row.model}: ${row.skipped}`)
      continue
    }
    console.log(
      `${row.model}: RTF=${row.rtf.toFixed(3)} · first text ${row.firstTextAfterSpeechMs ?? '—'}ms after speech onset (${row.firstTextAudioMs ?? '—'}ms audio, speech starts ${row.speechOnsetMs}ms) / ${row.firstTextCpuMs?.toFixed(0) ?? '—'}ms CPU · ${row.updates} updates · draft: ${row.text}`,
    )
  }
}
