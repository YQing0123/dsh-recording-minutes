// Opt-in: node scripts/smoke-live-macos.mjs. Needs macOS Tingting, local
// X-ASR 480ms, SenseVoice and Silero. Never opens a device or a user meeting.
import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join, dirname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'
import { setTimeout as wait } from 'node:timers/promises'
import assert from 'node:assert/strict'
import { WebSocket } from 'ws'
import { readWav } from '../engine/lib/wav.js'
import { createAudioPump } from '../src/audio-pump.js'
import { resolveMeetingPaths } from '../lib/paths.js'

const tmp = resolve(tmpdir())
const dir = mkdtempSync(join(tmp, 'rm-engine-e2e-'))
const token = randomUUID()
const { cacheRoot, models } = resolveMeetingPaths()
let child, socket
try {
  const wav = join(dir, 'demo.wav')
  const text = '我们今天讨论三个问题。请大家确认下周三的会议时间和工作计划。'
  execFileSync('say', ['-v', 'Tingting', '-o', join(dir, 'demo.aiff'), text])
  execFileSync('afconvert', ['-f', 'WAVE', '-d', 'LEI16@16000', '-c', '1', join(dir, 'demo.aiff'), wav])
  const audio = readWav(wav)
  assert.ok(audio.samples.length > 48000 && audio.sampleRate === 16000)
  const samples = new Int16Array(audio.samples.length + 16087)
  samples.set(Int16Array.from(audio.samples, x => Math.round(x * 32767)))
  const probe = createServer().listen(0, '127.0.0.1')
  await once(probe, 'listening')
  const { port } = probe.address()
  await new Promise(r => probe.close(r))
  child = spawn(process.execPath, [fileURLToPath(new URL('../engine/server.js', import.meta.url)), '--port', String(port),
    '--data', dir, '--cache', cacheRoot, '--models', models, '--root', join(dir, 'meetings')],
  { env: { ...process.env, DSH_MEETING_TOKEN: token } })
  child.stderr.pipe(process.stderr)
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('engine timeout')), 8000).unref()
    child.stdout.on('data', buf => {
      if (String(buf).includes('listening on')) { clearTimeout(timeout); resolve() }
    })
    child.on('exit', () => reject(new Error('engine exited')))
  })
  async function call(path, data) {
    const r = await fetch(`http://127.0.0.1:${port}${path}`, {
      method: data ? 'POST' : 'GET', signal: AbortSignal.timeout(5000),
      headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(data),
    })
    const reply = await r.json()
    assert.ok(r.ok, reply.error)
    return reply
  }
  await call('/settings', { streamPreview: true, remoteMeeting: false, aiCorrect: false,
    autoMinutes: false, floatingControlEnabled: false, meetingLanguage: 'zh' })
  await call('/start', {})
  const st = await call('/state')
  assert.equal(st.recordingDeadline - st.startedAt, 21600000)
  assert.equal(st.asrLive.active, true)
  const pump = createAudioPump()
  socket = new WebSocket(`ws://127.0.0.1:${port}/ingest?tracks=mic,remote&startedAt=${st.startedAt}&token=${token}`)
  await once(socket, 'open', { signal: AbortSignal.timeout(5000) })
  let drafts = 0, firstDraftMs, firstFinalMs, drained
  const start = Date.now()
  const labels = new Map()
  const finished = new Promise(resolve => {
    socket.on('message', b => {
      const m = JSON.parse(String(b))
      if (m.type === 'caption') {
        if (m.caption.partial) { drafts++; firstDraftMs ??= Date.now() - start }
        else { firstFinalMs ??= Date.now() - start; labels.set(m.caption.id, m.caption.text) }
      }
      if (m.type === 'drained') drained = m.samples
      if (drained && labels.size) resolve()
    })
  })
  for (let i = 0; i < samples.length; i += 1600) {
    const slice = samples.subarray(i, i + 1600)
    await wait(Math.max(1, start + (i + slice.length) / 16 - Date.now()))
    pump.mic.push(slice)
    pump.remote.push(new Int16Array(slice.length))
    pump.drain(socket, true, true, true)
  }
  pump.drain(socket, true, true, true, true)
  socket.send(JSON.stringify({ type: 'drain', id: 123 }))
  await Promise.race([finished, wait(8000, undefined, { ref: false })])
  console.log({ drafts, firstDraftMs, firstFinalMs, drained, expected: samples.length, syntheticText: [...labels.values()].join('') })
  assert.equal(drained, samples.length)
  socket.close()
  await once(socket, 'close', { signal: AbortSignal.timeout(3000) })
  // The engine deliberately waits five seconds for a possible reconnect.
  await wait(5500)
  const end = await call('/state')
  console.log({ status: end.status, reason: end.recordingEvent?.reason, receivedMs: end.receivedMs })
  assert.equal(end.recordingEvent?.reason, 'disconnected')
  for (const file of ['mic.wav', 'remote.wav', 'audio.wav']) assert.equal(readWav(join(st.dir, file)).samples.length, samples.length)
  const transcript = readFileSync(join(st.dir, 'transcript.final.jsonl'), 'utf8').trim().split('\n').map(line => JSON.parse(line))
  assert.ok(drafts > 0 && labels.size > 0)
  assert.ok(transcript.some(line => !line.partial && line.text && labels.get(line.id) === line.text))
} finally {
  socket?.terminate()
  if (child && child.exitCode === null && !child.signalCode) {
    const exit = once(child, 'exit')
    child.kill('SIGTERM')
    await exit
  }
  assert.equal(dirname(dir), tmp)
  assert.match(basename(dir), /^rm-engine-e2e-\w+$/)
  rmSync(dir, { recursive: true, force: true })
}
