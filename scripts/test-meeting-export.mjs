import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { createRecordingApi } from '../host/recording-api.js'

const id = '20261229-080000'
const image = 'note-images/123456789012345678901234.png'
const unused = 'note-images/111111111111111111111111.png'
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64')
const summary = '<!doctype html><html lang="zh-CN"><body><h1>总结示例</h1>' +
  '<div class="audio-dock" id="audio-dock"><audio id="meeting-audio" src="audio.wav"></audio></div>' +
  '<div class="chapter-list"><button type="button" class="chapter-time" data-start="0">00:00</button></div></body></html>'
const notes = `![图](${image})\n![复用][a]\n\n[a]: ${image}\n\n\`![非引用](${unused})\`\n`
const minutes = '# 已编辑的录音纪要\n\n- 第一项\n- 第二项\n'
const audio = Buffer.alloc(64044, 33)
audio.write('RIFF')

async function fixture(t) {
  const tmp = resolve(tmpdir())
  const root = mkdtempSync(join(tmp, 'meeting-export-test-'))
  const dir = join(root, id)
  mkdirSync(dir)
  const write = (name, value) => writeFileSync(join(dir, name), value)
  const state = { status: 'idle' }
  const generator = { getJob: () => null }
  const routes = []
  const ctx = { effect(fn) { fn() }, webServer: { register(route) { routes.push(route) } } }
  createRecordingApi({ ctx, paths: { meetings: root }, client: { status: async () => state }, generator })
  assert.equal(routes[0].auth, 'required')
  const server = createServer((req, res) => routes[Number(req.url.startsWith('/recording-minutes-public/'))].handler(req, res))
  t.after(async () => {
    if (server.listening) {
      const done = once(server, 'close')
      server.close()
      server.closeAllConnections()
      await done
    }
    assert.equal(dirname(root), tmp)
    assert.match(basename(root), /^meeting-export-test-\w+$/)
    rmSync(root, { recursive: true, force: true })
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const origin = `http://127.0.0.1:${server.address().port}`
  const call = (path, init) => fetch(`${origin}${path}`, { signal: AbortSignal.timeout(5000), ...init })
  const request = (format, init) => call(`/recording-minutes/api/meetings/${id}/export?format=${format}`, init)
  const populate = () => {
    write('meeting.json', JSON.stringify({ meta: { title: '例会/<测试>', audio: 'audio.wav' },
      chapters: [{ start_sec: 0, start: '00:00', end: '00:02', title: '议题测试', points: ['内容'] }] }))
    write('minutes.md', minutes)
    write('summary.html', summary)
    write('notes.md', notes)
    write('transcript.jsonl', JSON.stringify({ id: 1, text: '原始内容', t0: 1.25, t1: 2 }))
    write('transcript.final.jsonl', JSON.stringify({ id: 1, text: '人工校订', t0: 1.25, t1: 2, speaker: 1, manualEdited: true }))
    write('speaker-names.json', JSON.stringify({ 1: '同事甲' }))
    write('audio.wav', audio)
    write('remote.wav', 'do not export')
    mkdirSync(join(dir, 'note-images'))
    write(image, png)
    write(unused, png)
  }
  return { dir, request, call, populate, write, state, generator }
}

// Read the standard central directory, not the writer's in-memory file list.
function unpack(bytes) {
  const files = new Map()
  const end = bytes.length - 22
  let cursor = bytes.readUInt32LE(end + 16)
  for (let i = 0; i < bytes.readUInt16LE(end + 10); i++) {
    const size = bytes.readUInt32LE(cursor + 24)
    const length = bytes.readUInt16LE(cursor + 28)
    const local = bytes.readUInt32LE(cursor + 42)
    const name = bytes.toString('utf8', cursor + 46, cursor + 46 + length)
    const offset = local + 30 + bytes.readUInt16LE(local + 26) + bytes.readUInt16LE(local + 28)
    files.set(name, bytes.subarray(offset, offset + size))
    cursor += 46 + length + bytes.readUInt16LE(cursor + 30) + bytes.readUInt16LE(cursor + 32)
  }
  assert.equal(cursor, end)
  return files
}

test('authenticated standalone exports return the selected document only, distinct from old transcript formats', async t => {
  const { request, populate, call } = await fixture(t)
  populate()
  const html = await request('summary')
  assert.equal(html.status, 200)
  assert.match(html.headers.get('content-type'), /text\/html/)
  assert.match(decodeURIComponent(html.headers.get('content-disposition')), /例会_测试_?-AI总结.html|例会_+测试_+-AI总结.html/)
  const content = await html.text()
  assert.match(content, /总结示例/)
  assert.match(content, /<span class="chapter-time"/)
  assert.doesNotMatch(content, /<audio|audio-dock|note-images|人工校订|已编辑|sig=/)
  const md = await request('minutes')
  assert.match(md.headers.get('content-type'), /text\/markdown/)
  assert.equal(await md.text(), minutes)
  assert.match(await (await request('md')).text(), /人工校订/)
  assert.equal(Buffer.from(await (await request('docx')).arrayBuffer()).toString('ascii', 0, 2), 'PK')
  assert.equal((await request('other')).status, 400)
  assert.equal((await call(`/recording-minutes-public/meeting/${id}/export?format=zip`)).status, 404)
})

test('ZIP downloads over HTTP with exact length, local links, referenced PNG only and corrected transcript', async t => {
  const { request, populate, call } = await fixture(t)
  populate()
  const info = await (await request('zip&check=1')).json()
  assert.deepEqual(info.missing, [])
  const head = await request('zip', { method: 'HEAD' })
  assert.equal(Number(head.headers.get('content-length')), info.length)
  assert.equal(await head.text(), '')
  const response = await request('zip')
  assert.equal(response.headers.get('content-type'), 'application/zip')
  const bytes = Buffer.from(await response.arrayBuffer())
  assert.equal(bytes.length, info.length)
  const files = unpack(bytes)
  assert.deepEqual([...files.keys()].sort(), [image, 'audio.wav', 'index.html', 'minutes.md', 'notes.md', 'summary.html', 'transcript.md'].sort())
  const index = files.get('index.html').toString()
  assert.match(index, /例会\/&lt;测试&gt;/)
  assert.match(index, /href="summary.html"/)
  for (const [, name] of index.matchAll(/href="(.*?)"/g)) assert.ok(files.has(name))
  assert.equal(files.get('notes.md').toString(), notes)
  assert.equal(files.get('minutes.md').toString(), minutes)
  assert.deepEqual(files.get(image), png)
  assert.deepEqual(files.get('audio.wav'), audio)
  assert.match(files.get('summary.html').toString(), /src="audio.wav"/)
  assert.match(files.get('transcript.md').toString(), /同事甲[\s\S]*人工校订/)
  assert.doesNotMatch(files.get('transcript.md').toString(), /原始内容/)
  const range = await call(`/recording-minutes/api/meetings/${id}/audio`, { headers: { Range: 'bytes=40044-40299' } })
  assert.equal(range.status, 206)
  assert.equal(range.headers.get('content-range'), 'bytes 40044-40299/64044')
  assert.deepEqual(Buffer.from(await range.arrayBuffer()), audio.subarray(40044, 40300))
})

test('actual bundled renderer produces a standalone offline summary and archive with a relative audio player', async t => {
  const { request, populate, dir } = await fixture(t)
  populate()
  const renderer = fileURLToPath(new URL('../skills/audio-meeting-minutes/scripts/render.py', import.meta.url))
  const run = spawnSync('python3', ['-I', renderer, 'meeting.json', '-o', '.', '--stem', 'summary', '--formats', 'html'],
    { cwd: dir, encoding: 'utf8', timeout: 8000 })
  if (run.error?.code === 'ENOENT') return t.skip('python3 unavailable')
  assert.equal(run.status, 0, run.stderr)
  const html = await (await request('summary')).text()
  assert.match(html, /议题测试/)
  assert.doesNotMatch(html, /<audio\b|<button[^>]*class="chapter-time"|<script[^>]+src=|<link[^>]+stylesheet/)
  const zip = unpack(Buffer.from(await (await request('zip')).arrayBuffer()))
  assert.match(zip.get('summary.html').toString(), /<audio[^>]*src="audio.wav"/)
})

test('notes-only meeting, missing references, incomplete or busy meetings and linked files are handled explicitly', async t => {
  const { dir, request, write, state, generator } = await fixture(t)
  for (const format of ['summary', 'minutes', 'zip']) assert.equal((await request(format)).status, 404)
  write('notes.md', notes)
  const check = await (await request('zip&check=1')).json()
  assert.ok(check.missing.includes('1 张笔记图片'))
  const files = unpack(Buffer.from(await (await request('zip')).arrayBuffer()))
  assert.deepEqual([...files.keys()], ['index.html', 'notes.md'])
  assert.doesNotMatch(files.get('index.html').toString(), /href="summary.html"/)
  state.status = 'recording'
  state.dir = dir
  assert.equal((await request('zip')).status, 409)
  state.status = 'idle'
  state.importJob = { active: true, meetingId: id }
  assert.equal((await request('zip')).status, 409)
  state.importJob = null
  generator.getJob = () => ({ status: 'running' })
  assert.equal((await request('zip')).status, 409)
  generator.getJob = () => null
  symlinkSync(dir, join(dir, 'note-images'), process.platform === 'win32' ? 'junction' : 'dir')
  assert.equal((await request('zip')).status, 409)
})
