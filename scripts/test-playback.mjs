import test from 'node:test'
import assert from 'node:assert/strict'
import { createMeetingTools } from '../src/meeting-tools.js'

const { startTime, locate, pendingEdits, toggleLocated } = createMeetingTools()

test('timestamps preserve zero, sub-second precision and hours, rejecting unknown or invalid offsets', () => {
  assert.equal(startTime({ t0: 0, start: 99 }), 0)
  assert.equal(startTime({ start: '3601.345' }), 3601.345)
  for (const t0 of [undefined, null, '', '  ', false, -1, NaN, Infinity, 'x']) assert.equal(startTime({ t0 }), null)
})

test('location pauses playback before seeking, waits for metadata and never requests play', () => {
  const calls = []
  const player = {
    pause() { calls.push('pause') }, play() { assert.fail('must not autoplay') },
    set currentTime(t) { calls.push(t) }, readyState: 0, duration: NaN,
  }
  assert.equal(locate(2, player), 'pending')
  player.readyState = 1
  player.duration = 4000
  assert.equal(locate(3601.125, player), 'ready')
  assert.equal(locate(0, player), 'ready')
  assert.deepEqual(calls, ['pause', 'pause', 3601.125, 'pause', 0])
  assert.equal(locate(4000, player), 'outside')
  assert.equal(locate(12, null), 'unavailable')
  player.error = true
  assert.equal(locate(12, player), 'unavailable')
})

test('explicit play supports pause and continue without resetting playback position', async () => {
  const player = {
    currentTime: 0, paused: true,
    pause() { this.paused = true }, play() { this.paused = false },
  }
  await toggleLocated({ seconds: 31, status: 'pending' }, player)
  assert.equal(player.paused, true)
  await toggleLocated({ seconds: 31, status: 'ready' }, player)
  assert.equal(player.paused, false)
  assert.equal(player.currentTime, 31)
  player.currentTime = 34.5
  await toggleLocated({ seconds: 31, status: 'playing' }, player)
  assert.equal(player.paused, true)
  await toggleLocated({ seconds: 31, status: 'paused' }, player)
  assert.equal(player.paused, false)
  assert.equal(player.currentTime, 34.5)
})

test('ZIP waits for queued saves and reports failed writes; independent downloads do not block', async () => {
  const edits = pendingEdits()
  const first = Promise.withResolvers()
  const next = Promise.withResolvers()
  edits.track('notes.md', first.promise)
  first.promise.then(() => edits.track('notes.md', next.promise))
  let done = false
  const zip = edits.wait('zip').then(() => { done = true })
  await edits.wait('minutes')
  first.resolve()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(done, false)
  next.resolve()
  await zip
  assert.equal(done, true)
  const problem = new Error('无可用空间')
  await assert.rejects(edits.track('minutes.md', Promise.reject(problem)))
  await assert.rejects(edits.wait('zip'), /无可用空间/)
  await assert.rejects(edits.wait('minutes'), /无可用空间/)
  await edits.wait('summary')
  await edits.track('minutes.md', Promise.resolve())
  await edits.wait('zip')
  edits.markInvalid('caption:2', new Error('逐字稿内容不能为空'))
  await assert.rejects(edits.wait('markdown'), /不能为空/)
  await edits.wait('minutes')
  edits.clearError('caption:2')
  await edits.wait('zip')
})
