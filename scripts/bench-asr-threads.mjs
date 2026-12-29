#!/usr/bin/env node
/**
 * Local, read-only warm decoder benchmark. No transcripts, recordings or
 * paths are printed. Separate short windows model independent utterances.
 * node scripts/bench-asr-threads.mjs --wav /path/to/16k.wav --start 0 --start 60 --seconds 8
 * Reports milliseconds and real-time factor (elapsed / audio). Does not
 * measure capture loss, UI delay, simultaneous worker contention or WER.
 */
import { parseArgs } from 'node:util'
import { resolveMeetingPaths } from '../lib/paths.js'
import { DEFAULT_LIVE_ASR_MODEL } from '../lib/asr-catalog.js'
import { asrModelInstalled } from '../engine/lib/asr-models.js'
import { createRecognizer, createStreamingRecognizer, decodeStreamChunk, SAMPLE_RATE } from '../engine/lib/asr.js'
import { readWavClip, readWavRange } from '../engine/lib/wav.js'

const { values } = parseArgs({
  options: {
    wav: { type: 'string' },
    models: { type: 'string', default: resolveMeetingPaths().models },
    model: { type: 'string', default: DEFAULT_LIVE_ASR_MODEL },
    start: { type: 'string', multiple: true, default: ['0'] },
    seconds: { type: 'string', default: '8' },
    language: { type: 'string', default: 'zh' },
    runs: { type: 'string', default: '3' },
  },
})
const { wav, models, model, language } = values
const seconds = Number(values.seconds)
const runs = Number(values.runs)
const starts = values.start.map(Number)
if (
  !wav || !(seconds > 0 && seconds <= 30) || !Number.isInteger(runs) || runs < 1 || runs > 20 ||
  starts.length > 12 || starts.some(n => !Number.isFinite(n) || n < 0)
) {
  throw new Error('需要 --wav 16k.wav；--start 起点（最多 12 个），--seconds 片长（0–30 秒），--runs 次数（1–20）')
}
if (readWavClip(wav, 0, 0).buffer.readUInt32LE(24) !== SAMPLE_RATE) throw new Error('请使用 16 kHz PCM16 WAV')
const clips = starts.map(t => readWavRange(wav, t, t + seconds))
if (clips.some(samples => !samples.length)) throw new Error('音频片段为空，请检查 --start 和 --seconds')
const duration = clips.reduce((n, samples) => n + samples.length / SAMPLE_RATE, 0)

function benchmark(label, threads, run) {
  run(clips[0]) // Exclude cold allocations; compare identical inputs.
  const elapsed = []
  for (let i = 0; i < runs; i++) {
    const t = performance.now()
    for (const clip of clips) run(clip)
    elapsed.push(performance.now() - t)
  }
  elapsed.sort((a, b) => a - b)
  const ms = (elapsed[Math.floor((runs - 1) / 2)] + elapsed[Math.floor(runs / 2)]) / 2
  console.log(JSON.stringify({
    model: label, threads, windows: clips.length, audioSeconds: duration, runs,
    medianMs: +ms.toFixed(2), rtf: +(ms / duration / 1000).toFixed(4),
  }))
}

if (model !== 'sensevoice' && asrModelInstalled(models, model)) {
  for (const threads of [1, 2, 4]) {
    const rec = createStreamingRecognizer({ models, modelId: model, threads })
    benchmark(model, threads, samples => {
      const stream = rec.createStream()
      const size = SAMPLE_RATE / 10
      for (let i = 0; i < samples.length; i += size) {
        decodeStreamChunk(rec, stream, samples.subarray(i, i + size))
      }
      // As in production, the streaming draft ends here; the offline worker
      // handles the final, so no synthetic silence or inputFinished() pass.
    })
  }
} else console.log('跳过未安装的流式模型')
if (asrModelInstalled(models, 'sensevoice')) {
  for (const threads of [1, 2, 4]) {
    const rec = createRecognizer({ models, language, threads })
    benchmark('sensevoice', threads, samples => rec.transcribe(samples))
  }
} else console.log('跳过未安装的定稿模型')
