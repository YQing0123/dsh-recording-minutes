import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { Readable } from 'node:stream'
import markdownit from 'markdown-it'
import tasks from 'markdown-it-task-lists'
import { createRecordingApi } from '../host/recording-api.js'
import { createNoteTools } from '../src/notes.js'

const tools = createNoteTools()
const enter = (s, pos = s.length) => tools.edit(s, pos, pos, 'enter')
const preview = tools.noteRenderer(markdownit, tasks, '/recording-minutes/api/meetings')
const id = '20261228-100000'
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64')

test('Enter continues list styles, increments and resets completed tasks', () => {
  for (const [source, next] of [
    ['9. 要点', '10. '], ['3) 事项', '4) '], ['1、文本', '2、'], ['2） 项', '3） '],
    ['1.讨论', '2. '], ['-议题', '- '],
    ['- a', '- '], ['  * a', '  * '], ['+ a', '+ '], ['> 引用', '> '],
    ['    - [x] 已完成', '    - [ ] '], ['+ [ ] 下一项', '+ [ ] '],
  ]) {
    const value = `${source}\n${next}`
    assert.deepEqual(enter(source), { value, start: value.length, end: value.length })
  }
  assert.equal(enter('1. 甲乙\n2. 丙\n    - 子项\n3. 丁\n\n9. 另起', 4).value, '1. 甲\n2. 乙\n3. 丙\n    - 子项\n4. 丁\n\n9. 另起')
  assert.equal(enter('1. 甲\n2. ').value, '1. 甲\n')
  assert.equal(enter('    - [ ] ').value, '- [ ] ')
  assert.equal(enter('- [ ] ').value, '')
  assert.equal(enter('- [ ]').value, '')
  assert.equal(enter('> ').value, '')
})

test('ordinary paragraphs, fenced code, selections, Shift+Enter and IME are untouched', () => {
  for (const s of ['数字 1. ', '1.25', '----', '```js\n- test', '~~~\n1. a']) assert.equal(enter(s), null)
  assert.equal(enter('```\n- code\n```\n- a').value, '```\n- code\n```\n- a\n- ')
  assert.equal(tools.edit('- a', 2, 3, 'enter'), null)
  for (const props of [{ nativeEvent: { isComposing: true } }, { isComposing: true }, { keyCode: 229 }, { shiftKey: true }]) {
    assert.equal(tools.shortcut({ key: 'Enter', ...props }), null)
  }
  assert.equal(tools.shortcut({ metaKey: true, key: 'z' }), null)
  assert.equal(tools.shortcut({ ctrlKey: true, key: 'v' }), null)
  assert.equal(tools.shortcut({ metaKey: true, key: 'S' }), 'save')
  assert.equal(tools.shortcut({ ctrlKey: true, shiftKey: true, key: '&', code: 'Digit7' }), 'ordered')
  assert.equal(tools.shortcut({ metaKey: true, shiftKey: true, key: '*', code: 'Digit8' }), 'bullet')
  assert.equal(tools.shortcut({ metaKey: true, key: 'Enter' }), 'check')
})

test('toolbar works on empty lines, multiline selections, indentation and Backspace', () => {
  assert.deepEqual(tools.list('', 0, 0, 'ordered'), { value: '1. ', start: 3, end: 3 })
  assert.equal(tools.list('\n下行', 0, 0, 'task').value, '- [ ] \n下行')
  assert.equal(tools.list('a\nb\nc', 0, 4, 'ordered').value, '1. a\n2. b\nc')
  assert.equal(tools.list('  - a', 5, 5, 'bullet').value, '  a')
  assert.equal(tools.edit('a', 1, 1, 'indent', true), null)
  const indent = tools.edit('- a\n- b', 0, 7, 'indent', true)
  assert.equal(indent.value, '    - a\n    - b')
  assert.equal(tools.edit(indent.value, indent.start, indent.end, 'outdent', true).value, '- a\n- b')
  assert.equal(tools.edit('3. 内容', 3, 3, 'backspace').value, '内容')
  assert.equal(tools.edit('- [ ] 任务', 6, 6, 'check').value, '- [x] 任务')
  assert.equal(tools.edit('- [X] 任务', 6, 6, 'check').value, '- [ ] 任务')
})

test('note preview blocks off-site and inline images, raw HTML, traversal and arbitrary style', () => {
  const text = '![x](https://example.org/x.png)\n![x](../note-images/111111111111111111111111.png)\n' +
    '![x](data:image/png;base64,AAAA)\n<img src="file:///x">\n<video src="https://example.org">\n' +
    '<span style="background:url(https://example.org)">x</span>\n\n<span style="font-size: 16px">正常字号</span>\n- [x] 勾选'
  const html = preview.render(text, { meetingId: id })
  assert.doesNotMatch(html, /<img|<video|<span style="background/)
  assert.match(html, /<span style="font-size: 16px">正常字号<\/span>/)
  assert.match(html, /checked=""/)
})

function sandbox(t) {
  const tmp = resolve(tmpdir())
  const root = mkdtempSync(join(tmp, 'recording-notes-test-'))
  t.after(() => {
    assert.equal(dirname(root), tmp)
    assert.match(basename(root), /^recording-notes-test-\w+$/)
    rmSync(root, { recursive: true, force: true })
  })
  mkdirSync(join(root, id))
  const routes = []
  const ctx = { effect(fn) { fn() }, webServer: { register(route) { routes.push(route) } } }
  createRecordingApi({ ctx, paths: { meetings: root } })
  assert.equal(routes[0].auth, 'required')
  async function request(method, sub, data = png, headers = {}, route = 0) {
    const req = Readable.from([data])
    req.headers = { 'content-type': 'image/png', ...headers }
    req.method = method
    req.url = `/recording-minutes/api/meetings/${sub}`
    const res = {
      setHeader() {},
      writeHead(status, headers) { Object.assign(this, { status, headers }) },
      end(data) { this.data = data },
    }
    await routes[route].handler(req, res)
    return res
  }
  return { root, request }
}

test('authenticated image upload, Markdown save, re-open preview, no image payload in text or public route', async t => {
  const { root, request } = sandbox(t)
  const result = await request('POST', `${id}/note-images`)
  assert.equal(result.status, 201)
  const path = JSON.parse(result.data).path
  assert.match(path, tools.imagePath)
  const text = `![截图](${path})`
  const saved = await request('PUT', `${id}/file`, Buffer.from(JSON.stringify({ name: 'notes.md', content: text })))
  assert.equal(saved.status, 200)
  const notes = readFileSync(join(root, id, 'notes.md'), 'utf8')
  assert.equal(notes, text)
  const html = preview.render(notes, { meetingId: id })
  assert.ok(html.includes(`src="/recording-minutes/api/meetings/${id}/${path}"`))
  const get = await request('GET', `${id}/${path}`)
  assert.equal(get.status, 200)
  assert.equal(get.headers['content-type'], 'image/png')
  assert.equal(get.headers['x-content-type-options'], 'nosniff')
  assert.deepEqual(get.data, png)
  assert.equal((await request('HEAD', `${id}/${path}`)).data, undefined)
  assert.equal((await request('GET', `${id}/${path}`, png, {}, 1)).status, 404)
  assert.equal((await request('GET', `20261228-100001/${path}`)).status, 404)
})

test('upload rejects corrupt, spoofed, oversized and non-meeting inputs; refuses linked directories', async t => {
  const { root, request } = sandbox(t)
  const upload = `${id}/note-images`
  for (const bad of [Buffer.from('<svg/>'), png.subarray(0, 50), Buffer.concat([png, Buffer.from('<script>')])]) {
    assert.equal((await request('POST', upload, bad)).status, 415)
  }
  assert.equal((await request('POST', upload, png, { 'content-type': 'image/svg+xml' })).status, 415)
  assert.equal((await request('POST', upload, png, { 'content-length': '99999999' })).status, 413)
  assert.equal((await request('POST', upload, Buffer.alloc(12 * 1024 * 1024 + 1))).status, 413)
  assert.equal((await request('POST', '20261228-100001/note-images')).status, 404)
  assert.equal((await request('GET', `${id}/note-images/..%2Fsecret.png`)).status, 404)
  assert.deepEqual(readdirSync(join(root, id)), [])
  symlinkSync(root, join(root, id, 'note-images'), process.platform === 'win32' ? 'junction' : 'dir')
  assert.equal((await request('POST', upload)).status, 404)
})
