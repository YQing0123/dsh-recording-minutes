import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { createAudioPump } from '../src/audio-pump.js'
import { createRecordingWatch } from '../engine/recording-watch.js'
import { applySettingsPatch, migrateSettings } from '../engine/settings-store.js'
import { recognitionThreads } from '../engine/capture.js'
import { createRuntime } from '../engine/runtime.js'
import { readWav } from '../engine/lib/wav.js'
import { recordingRoutes } from '../engine/routes/recording.js'
import { meetingMeta } from '../host/recording-store.js'

function receiver() {
  const frames = []
  return { frames, readyState: 1, bufferedAmount: 0, send(data) { frames.push(new Int16Array(data)) } }
}

test('100 ms packetization drains an entire background backlog without fabricating silence', () => {
  const pump = createAudioPump()
  const socket = receiver()
  const samples = Int16Array.from({ length: 16000 * 30 + 87 }, (_, i) => i % 32000)
  pump.drain(socket, false, true, false)
  assert.equal(socket.frames.length, 0)
  pump.mic.push(samples)
  socket.bufferedAmount = 300000
  pump.drain(socket, false, true, false)
  assert.equal(pump.queued(), samples.length)
  socket.bufferedAmount = 0
  pump.drain(socket, false, true, false)
  assert.equal(socket.frames.length, 300)
  assert.equal(pump.queued(), 87)
  pump.drain(socket, false, true, false, true)
  assert.equal(pump.queued(), 0)
  const output = Buffer.concat(socket.frames.map(chunk => Buffer.from(chunk.buffer)))
  assert.deepEqual(output, Buffer.from(samples.buffer))
  assert.equal(pump.stats().sent, samples.length / 16000)
})

test('separate bursts from two devices stay on one timeline, not a 1.8x stretched recording', () => {
  let ms = 0
  const pump = createAudioPump(() => ms)
  const socket = receiver()
  for (const source of ['mic', 'remote']) {
    for (let i = 0; i < 10; i++) {
      pump[source].push(new Int16Array(1600).fill(source === 'mic' ? i : i + 100))
      pump.drain(socket, true, true, true)
      ms += 3
    }
  }
  pump.drain(socket, true, true, true, true)
  assert.deepEqual(pump.stats(), { sent: 1, paddedMic: 0, paddedRemote: 0, queued: 0 })
  socket.frames.forEach((data, i) => {
    assert.equal(data[0], i)
    assert.equal(data[3199], i + 100)
  })
})

test('one stalled input cannot block the healthy track or cross a pause', () => {
  let ms = 0
  const pump = createAudioPump(() => ms)
  const socket = receiver()
  pump.remote.push(new Int16Array(4800).fill(11))
  pump.drain(socket, true, true, true)
  assert.equal(socket.frames.length, 0)
  ms += 201
  pump.drain(socket, true, true, true)
  assert.equal(socket.frames.length, 1)
  assert.equal(pump.stats().paddedMic, 1600)
  pump.drain(socket, true, true, true, true)
  pump.clear()
  pump.mic.push(new Int16Array([22, 33]))
  pump.drain(socket, true, true, false, true)
  assert.deepEqual([...socket.frames.at(-1)], [22, 0, 33, 0])
  assert.equal(pump.stats().paddedRemote, 0)
})

test('settings migrate with six hours, normalize invalid values, and scale live/final pools separately', () => {
  const settings = migrateSettings({ settingsVersion: 5, streamPreview: true })
  assert.equal(settings.maxRecordingHours, 6)
  for (const [input, expected] of [[4, 4], [0, 1], [13, 12], [null, 6], ['x', 6]]) {
    applySettingsPatch(settings, { maxRecordingHours: input })
    assert.equal(settings.maxRecordingHours, expected)
  }
  assert.equal(settings.streamPreview, true)
  assert.deepEqual([2, 4, 8, 64].map(recognitionThreads), [
    { stream: 1, final: 1 }, { stream: 2, final: 2 }, { stream: 2, final: 4 }, { stream: 2, final: 4 },
  ])
})

function clock(t) {
  const state = { status: 'recording', startedAt: 1000, receivedSamples: 0, dir: '/sample' }
  let ms = state.startedAt
  const events = []
  const watch = createRecordingWatch({ state, now: () => ms, broadcast: message => events.push(message.event),
    stop: reason => { state.status = 'idle'; watch.finish(reason) } })
  watch.start()
  t.after(() => watch.finish('manual'))
  return { state, events, watch, tick(delta, samples = 0) { ms += delta; state.receivedSamples += samples; watch.check() } }
}

test('paused time counts for safety; expiry fires once with no renderer or audio callbacks', t => {
  const { state, events, tick } = clock(t)
  state.paused = true
  tick(6 * 3600000 - 1)
  assert.equal(events.length, 0)
  tick(1)
  tick(100000)
  assert.deepEqual(events.map(e => [e.reason, e.ended]), [['time-limit', true]])
  assert.equal(state.recordingDeadline, null)
})

test('slow progress, no frames and recovery are separate; pause/resume does not trigger a false alarm', t => {
  const { state, events, watch, tick } = clock(t)
  tick(1000, 16000)
  for (let i = 0; i < 8; i++) tick(1000, 1600)
  assert.equal(state.captureIssue, 'audio-lag')
  tick(6000)
  tick(1000)
  assert.equal(state.captureIssue, 'no-frames')
  tick(1000, 16000 * 16)
  assert.equal(state.captureIssue, null)
  state.paused = true
  tick(300000)
  state.paused = false
  watch.resetProgress()
  tick(1000, 16000)
  assert.deepEqual(events.map(e => e.reason), ['audio-lag', 'no-frames'])
  const result = watch.finish('manual')
  assert.equal(result.maxLagMs, 14200)
  assert.equal(result.event.reason, 'no-frames')
})

// Standalone integration: real lifecycle, headers, manifest, status and files.
// No native detector is called; simulate an unavailable recognizer after start.
function fixture(t) {
  const tmp = resolve(tmpdir())
  const dir = mkdtempSync(join(tmp, 'rm-clock-test-'))
  t.after(() => {
    assert.equal(dirname(dir), tmp)
    assert.match(basename(dir), /^rm-clock-test-\w+$/)
    rmSync(dir, { recursive: true, force: true })
  })
  const models = join(dir, 'models')
  for (const file of ['sensevoice/model.int8.onnx', 'sensevoice/tokens.txt', 'vad/silero_vad.onnx']) {
    mkdirSync(dirname(join(models, file)), { recursive: true })
    writeFileSync(join(models, file), '')
  }
  const runtime = createRuntime({ root: join(dir, 'meetings'), dataRoot: dir, models, language: 'auto', webSocket: { OPEN: 1 } })
  const operations = []
  for (const name of ['ensureSystemAudio', 'ensureOverlay', 'ensureRecordingControl']) {
    runtime.sidecars[name] = on => operations.push([name, on])
  }
  runtime.capture.start()
  runtime.state.modelError = 'disabled in test'
  return { runtime, operations }
}

test('engine timeout seals both tracks, writes actual duration and restores the termination event', async t => {
  const { runtime, operations } = fixture(t)
  const { state, capture } = runtime
  assert.equal(state.recordingDeadline - state.startedAt, 21600000)
  capture.ingestTracks(['mic', 'remote'], Buffer.alloc(16004 * 4))
  capture.pause()
  capture.ingestTracks(['mic', 'remote'], Buffer.alloc(64))
  state.recordingDeadline = Date.now() - 1
  assert.equal(capture.resume(), false)
  await capture.whenFinalized()
  assert.equal(state.status, 'idle')
  assert.equal(state.recordingEvent.reason, 'time-limit')
  assert.ok(operations.slice(-3).every(([, on]) => !on))
  const meta = JSON.parse(readFileSync(join(state.dir, 'meta.json')))
  assert.equal(meta.durationSeconds, 16004 / 16000)
  assert.equal(meta.recording.reason, 'time-limit')
  for (const file of ['audio.wav', 'mic.wav', 'remote.wav']) {
    const path = join(state.dir, file)
    assert.equal(readFileSync(path).readUInt32LE(40), 32008)
    assert.equal(readWav(path).samples.length, 16004)
  }
  state.recordingEvent = null
  capture.loadLatestMeeting()
  assert.equal(state.recordingEvent.reason, 'time-limit')
})

test('old tracked meetings display the verified WAV duration without modifying metadata or imports', async t => {
  const { runtime } = fixture(t)
  runtime.capture.ingestTracks(['mic', 'remote'], Buffer.alloc(16000 * 4))
  runtime.capture.stop()
  await runtime.capture.whenFinalized()
  const { dir } = runtime.state
  const file = join(dir, 'meta.json')
  const original = JSON.stringify({ durationSeconds: 15.5 })
  writeFileSync(file, original)
  const detail = meetingMeta(dir, basename(dir))
  assert.equal(detail.durationSeconds, 1)
  assert.equal(detail.audioGapSeconds, 14.5)
  assert.equal(readFileSync(file, 'utf8'), original)
  writeFileSync(file, JSON.stringify({ durationSeconds: 15.5, source: 'import' }))
  assert.equal(meetingMeta(dir, basename(dir)).durationSeconds, 15.5)
})

test('old stop cannot end a new recording; write failure reports error and still releases all resources', async t => {
  const { runtime, operations } = fixture(t)
  const route = recordingRoutes.find(r => r.pattern === '/stop')
  const res = { writeHead(status) { this.code = status }, end() {} }
  route.handler(runtime, { headers: {} }, res, {}, new URL('http://localhost/stop?startedAt=1'))
  assert.equal(res.code, 409)
  assert.equal(runtime.state.status, 'recording')
  const writer = runtime.wavWriter
  runtime.wavWriter = { close() { writer.close(); throw new Error('simulated disk failure') } }
  runtime.capture.stop()
  await runtime.capture.whenFinalized()
  assert.equal(runtime.state.status, 'idle')
  assert.equal(runtime.state.recordingEvent.reason, 'write-error')
  assert.equal(runtime.wavWriter, null)
  assert.equal(runtime.capture.isFinalizing(), false)
  assert.ok(operations.slice(-3).every(([, on]) => !on))
})
