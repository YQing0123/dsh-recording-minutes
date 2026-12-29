import test from 'node:test'
import assert from 'node:assert/strict'
import { createSegmenterFromVad, decodeStreamChunk, SAMPLE_RATE } from '../engine/lib/asr.js'

const frame = 512
const sequence = (length, start = 0) => Float32Array.from({ length }, (_, i) => i + start)

/** Deterministic VAD boundary schedule; no downloaded models or audio required. */
function detector({ from = 1, close = new Map() } = {}) {
  let frames = 0
  let segment
  return {
    acceptWaveform(input) {
      assert.equal(input.length, frame)
      segment = close.get(++frames)
    },
    isDetected: () => frames >= from,
    isEmpty: () => !segment,
    front: () => segment,
    pop() { segment = null },
    flush() {},
  }
}

test('a 100 ms capture chunk starts X-ASR with all pending samples exactly once', () => {
  const seg = createSegmenterFromVad(detector())
  const audio = sequence(6400)
  seg.feed(audio.subarray(0, 1600))
  seg.feed(audio.subarray(1600, 3200))
  assert.equal(seg.preview(), null, 'enforce minimum preview length')
  seg.feed(audio.subarray(3200, 4800))
  const preview = seg.preview()
  assert.equal(preview.t0, 0)
  assert.equal(preview.t1, 4608 / SAMPLE_RATE)
  assert.deepEqual(preview.samples, audio.subarray(0, 4608))
  assert.deepEqual(preview.streamingSamples, audio.subarray(0, 4800))
  const next = audio.subarray(4800)
  seg.feed(next)
  const live = new Float32Array(audio.length)
  live.set(preview.streamingSamples)
  live.set(next, preview.streamingSamples.length)
  assert.deepEqual(live, audio)
  assert.deepEqual(seg.preview().streamingSamples, audio)
})

test('rolling history keeps exactly 450 ms pre-roll across irregular chunks and owns its memory', () => {
  const seg = createSegmenterFromVad(detector({ from: 35 }))
  let offset = 0
  for (const n of [7, 10953, 255, 7218, 1231]) {
    const chunk = sequence(n, offset)
    seg.feed(chunk)
    chunk.fill(-1)
    offset += n
  }
  const start = 34 * frame - 7200
  const end = offset - offset % frame
  const snapshot = seg.preview()
  assert.equal(snapshot.t0, start / SAMPLE_RATE)
  assert.deepEqual(snapshot.samples, sequence(end - start, start))
  snapshot.streamingSamples.fill(-1)
  assert.deepEqual(seg.preview().streamingSamples, sequence(offset - start, start))
})

test('a duration cut never feeds the end of the old segment to a new draft', () => {
  const end = 16 * frame - 83
  const close = new Map([[16, { start: 0, samples: sequence(end) }]])
  const seg = createSegmenterFromVad(detector({ close }))
  const [first] = seg.feed(sequence(12890))
  assert.equal(first.t1, end / SAMPLE_RATE)
  const preview = seg.preview()
  assert.equal(preview.t0, first.t1)
  assert.deepEqual(preview.streamingSamples, sequence(12890 - end, end))
})

test('flush excludes VAD zero padding and clears pending and history for reuse', () => {
  const length = 4801
  const close = new Map([[10, { start: 0, samples: sequence(frame * 10) }]])
  const seg = createSegmenterFromVad(detector({ close }))
  seg.feed(sequence(length))
  const [tail] = seg.flush()
  assert.equal(tail.samples.length, length)
  assert.equal(tail.t1, length / SAMPLE_RATE)
  assert.equal(seg.preview(), null)
  assert.equal(seg.hasActiveSpeech(), false)
  seg.feed(sequence(4700, length))
  assert.deepEqual(seg.preview().streamingSamples, sequence(4700, length))
})

test('streaming reads a result only after one or more decoder steps', () => {
  let pending = 0
  let reads = 0
  const stream = { acceptWaveform: ({ samples, sampleRate }) => {
    assert.equal(sampleRate, SAMPLE_RATE)
    pending += samples.length
  } }
  const rec = {
    isReady: s => s === stream && pending >= 7680,
    decode() { pending -= 7680 },
    getResult() { reads++; return { text: ' 词 ' } },
  }
  for (let i = 0; i < 4; i++) assert.equal(decodeStreamChunk(rec, stream, sequence(1600)), null)
  assert.equal(reads, 0)
  assert.equal(decodeStreamChunk(rec, stream, sequence(10000)), '词')
  assert.equal(pending, 1040)
  assert.equal(reads, 1)
})
