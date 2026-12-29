import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { Readable } from 'node:stream'
import { buffer } from 'node:stream/consumers'
import { setImmediate } from 'node:timers/promises'
import { createZip } from '../host/zip-stream.js'

const empty = name => ({ name, size: 0, open: () => [] })

test('ZIP32 is lazy and counts UTF-8 names, STORE data, signed descriptors and directory bytes', async () => {
  const name = '纪要/校验.txt'
  const opened = []
  const { length, stream } = createZip([
    { name, size: 9, open: () => {
      opened.push(name)
      return [Buffer.from('123'), Buffer.alloc(0), Buffer.from('456789')]
    } },
    { name: 'a', size: 0, open: async function* () { opened.push('a') } },
  ])
  assert.ok(stream instanceof Readable)
  assert.equal(stream.readableObjectMode, false)
  await setImmediate()
  assert.deepEqual(opened, [])
  const zip = await buffer(stream)
  assert.deepEqual(opened, [name, 'a'])
  assert.equal(zip.length, length)
  assert.equal(zip.readUInt32LE(0), 0x04034b50)
  assert.equal(zip.readUInt16LE(6), 0x0808)
  assert.equal(zip.readUInt16LE(8), 0)
  const data = 30 + Buffer.byteLength(name)
  assert.equal(zip.toString('utf8', 30, data), name)
  assert.equal(zip.toString('ascii', data, data + 9), '123456789')
  const descriptor = data + 9
  assert.equal(zip.readUInt32LE(descriptor), 0x08074b50)
  assert.equal(zip.readUInt32LE(descriptor + 4), 0xcbf43926)
  assert.equal(zip.readUInt32LE(descriptor + 8), 9)
  assert.equal(zip.readUInt32LE(descriptor + 12), 9)
  const end = length - 22
  assert.equal(zip.readUInt32LE(end), 0x06054b50)
  assert.equal(zip.readUInt16LE(end + 10), 2)
  const central = zip.readUInt32LE(end + 16)
  assert.equal(central + zip.readUInt32LE(end + 12), end)
  assert.equal(zip.readUInt32LE(central), 0x02014b50)
  assert.equal(zip[central + 5], 3) // macOS unzip must not apply DOS filename conversion
  assert.equal(zip.readUInt16LE(central + 40), 0o100644)
  assert.equal(zip.readUInt32LE(central + 16), 0xcbf43926)
  assert.equal(zip.readUInt32LE(central + 46 + Buffer.byteLength(name) + 42), descriptor + 16)
  const blank = createZip([])
  assert.equal(blank.length, 22)
  assert.equal((await buffer(blank.stream)).readUInt32LE(0), 0x06054b50)
})

test('Python zipfile extracts Chinese names, binary data with embedded signatures and empty files', async t => {
  const md = Buffer.from('# 会议 📎\n')
  const { stream, length } = createZip([
    { name: '纪要.md', size: md.length, open: () => [md] },
    { name: '附件/录音.wav', size: 260, open: async function* () {
      yield Buffer.from([0x50, 0x4b, 0x07, 0x08])
      yield Buffer.from(Array.from({ length: 256 }, (_, i) => i))
    } },
    empty('空.txt'),
  ])
  const input = await buffer(stream)
  assert.equal(input.length, length)
  const result = spawnSync('python3', ['-I', '-c', `
import io, sys, zipfile
with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())) as z:
    assert z.testzip() is None
    assert z.namelist() == ['纪要.md', '附件/录音.wav', '空.txt']
    assert all(f.compress_type == zipfile.ZIP_STORED for f in z.infolist())
    assert z.read('纪要.md') == '# 会议 📎\\n'.encode()
    assert z.read('附件/录音.wav') == b'PK\\x07\\x08' + bytes(range(256))
    assert z.read('空.txt') == b''
`], { input, encoding: 'utf8' })
  if (result.error?.code === 'ENOENT') return t.skip('python3 not available')
  assert.ifError(result.error)
  assert.equal(result.status, 0, result.stderr)
})

test('unsafe paths, collisions, and invalid metadata fail synchronously', () => {
  for (const name of ['', '.', '..', '/a', 'b/', 'a//b', 'a/../b', './x', 'a/. /b', 'C:/a', 'x\\y', 'a\0b', '\ud800']) {
    assert.throws(() => createZip([empty(name)]), { statusCode: 400 })
  }
  for (const paths of [['a', 'a'], ['dir/b', 'DIR'], ['a', 'a-b', 'a/b'], ['é', 'e\u0301']]) {
    assert.throws(() => createZip(paths.map(empty)), /重复|冲突/)
  }
  for (const size of [-1, 1.5, NaN, '1']) {
    assert.throws(() => createZip([{ ...empty('a'), size }]), { statusCode: 400 })
  }
  assert.throws(() => createZip([{ name: 'a', size: 0 }]), { statusCode: 400 })
})

test('ZIP32 total limit includes metadata; oversized plans reject before opening any input', () => {
  const limit = 0xffffffff
  const size = limit - (30 + 1 + 16 + 46 + 1 + 22)
  const file = { name: 'a', size, open: () => assert.fail('must not open') }
  const zip = createZip([file])
  assert.equal(zip.length, limit)
  zip.stream.destroy()
  for (const entries of [[{ ...file, size: size + 1 }], [{ ...file, size: 2 ** 32 }], [file, empty('b')],
    [empty('字'.repeat(21846))], new Array(65536)]) {
    assert.throws(() => createZip(entries), { statusCode: 413, message: /[\u4e00-\u9fff]/ })
  }
})

test('open, read and size failures propagate without opening the next file', async () => {
  const failure = new Error('source error')
  const cases = [
    [() => { throw failure }, failure],
    [async function* () { yield Buffer.from('a'); throw failure }, failure],
    [() => [], /大小/],
    [() => [Buffer.from('ab')], /大小/],
    [() => ['a'], /Buffer/],
  ]
  for (const [open, expected] of cases) {
    let opened = false
    const { stream } = createZip([{ name: 'a', size: 1, open }, { name: 'b', size: 0, open: () => { opened = true; return [] } }])
    await assert.rejects(buffer(stream), expected)
    assert.equal(opened, false)
  }
})

test('a large synchronous input yields to other I/O before the ZIP completes', async () => {
  const data = Buffer.alloc(8 * 1024 * 1024, 42)
  const { stream, length } = createZip([{ name: 'a', size: data.length, open: () => [data] }])
  let sent = 0
  const tick = setImmediate().then(() => sent)
  for await (const part of stream) sent += part.length
  assert.equal(sent, length)
  assert.ok(await tick < length)
})

test('paused readers stop pulling and cancellation closes the producer, not the next file', async () => {
  const chunk = Buffer.alloc(128 * 1024)
  let pulls = 0
  let closed = false
  let opened = false
  async function* open() {
    try {
      for (let i = 0; i < 1024; i++) {
        pulls++
        yield chunk
      }
    } finally {
      closed = true
    }
  }
  const { stream } = createZip([
    { name: 'recording.wav', size: chunk.length * 1024, open },
    { name: 'next', size: 0, open: () => { opened = true; return [] } },
  ])
  stream.read(0)
  await setImmediate()
  assert.equal(pulls, 1)
  const done = once(stream, 'close')
  stream.destroy()
  await done
  assert.equal(closed, true)
  assert.equal(opened, false)
})

test('aborting while blocked on a Node read destroys the source immediately', { timeout: 2000 }, async () => {
  const input = new Readable({ read() { this.emit('waiting') } })
  const waiting = once(input, 'waiting')
  const { stream } = createZip([{ name: 'input', size: 1, open: () => input }])
  stream.resume()
  await waiting
  const done = once(stream, 'close')
  stream.destroy()
  await done
  assert.equal(input.destroyed, true)
})
