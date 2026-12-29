/** Offline meeting downloads. Never zip a meeting directory wholesale: it can
 * also contain raw channels, intermediate transcripts and removed screenshots. */
import { constants, createReadStream, lstatSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import MarkdownIt from 'markdown-it'
import { createNoteTools } from '../src/notes.js'
import { meetingDirectory } from './recording-store.js'
import { readNoteImage } from './note-images.js'
import { buildTranscriptMarkdown } from './transcript-export.js'
import { createZip } from './zip-stream.js'

const markdown = new MarkdownIt({ html: false })
const { imagePath } = createNoteTools()

function fail(statusCode, message) {
  throw Object.assign(new Error(message), { statusCode })
}

function fileInfo(path) {
  const info = lstatSync(path, { throwIfNoEntry: false })
  if (info && !info.isFile()) fail(409, '会议资料包含无效文件或符号链接，无法导出')
  return info
}

function readDocument(dir, name) {
  const path = join(dir, name)
  if (!fileInfo(path)?.size) return ''
  return readFileSync(path, 'utf8')
}

// The renderer already embeds its CSS, SVGs and scripts. A summary-only copy
// must not try to open an unrelated audio.wav in the recipient's Downloads.
function offlineSummary(html, audio) {
  if (audio) {
    return html.replace(/<audio\b[^>]*>/gi, '<audio id="meeting-audio" preload="metadata" src="audio.wav">')
      .replace(/(<div class="audio-title">原始录音 <span>)[^<]*(<\/span>)/, '$1本地文件$2')
  }
  return html
    .replace(/<div class="audio-dock" id="audio-dock">[\s\S]*?(?=<div class="chapter-list">)/g, '')
    .replace(/<audio\b[^>]*>[\s\S]*?<\/audio>/gi, '')
    .replace(/<button\b[^>]*class="chapter-time"[^>]*>([^<]*)<\/button>/g,
      '<span class="chapter-time" style="cursor:default">$1</span>')
}

function noteImages(text) {
  const names = new Set()
  if (!text.includes('note-images/')) return names
  for (const block of markdown.parse(text, {})) {
    for (const token of block.children || []) {
      if (token.type !== 'image') continue
      const src = token.attrGet('src')
      if (imagePath.test(src)) names.add(src)
    }
  }
  return names
}

function textEntry(name, text) {
  const bytes = Buffer.from(text, 'utf8')
  return { name, size: bytes.length, open: () => [bytes] }
}

function indexPage(title, entries, missing) {
  const escape = markdown.utils.escapeHtml
  const links = [
    ['summary.html', 'AI 总结'], ['minutes.md', '录音纪要'], ['notes.md', '会议笔记'],
    ['transcript.md', '逐字稿'], ['audio.wav', '原声录音'],
  ].filter(([name]) => entries.some(entry => entry.name === name))
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><style>
:root{color-scheme:light dark}body{font:16px/1.65 system-ui,sans-serif;max-width:42rem;margin:8vh auto;padding:0 1.25rem;overflow-wrap:anywhere}h1{font-size:1.5rem}ul{list-style:none;padding:0}a{display:flex;justify-content:space-between;gap:1rem;padding:.8rem 0;border-bottom:1px solid GrayText}small{color:CanvasText}
</style><main><h1>${escape(title)}</h1><p>请先完整解压，保留文件夹结构。用 Markdown 编辑器打开笔记可查看配图。</p>
<ul>${links.map(([name, label]) => `<li><a href="${name}">${label}<small>${name}</small></a></li>`).join('')}</ul>
${missing.length ? `<p>未包含：${missing.join('、')}。</p>` : ''}</main></html>`
}

export function meetingDownloadName(title, format) {
  const suffix = { summary: 'AI总结.html', minutes: '录音纪要.md', zip: '全部资料.zip' }[format]
  const cleaned = String(title || '').replace(/[\\/:*?"<>|\x00-\x1f]+/g, '_').trim()
  return `${Array.from(cleaned).slice(0, 52).join('') || '会议'}-${suffix}`
}

export function buildMeetingExport(root, detail, format) {
  const dir = meetingDirectory(root, detail.id)
  if (!lstatSync(dir, { throwIfNoEntry: false })?.isDirectory()) fail(404, '未找到该录音纪要')
  const filename = meetingDownloadName(detail.title, format)
  if (format === 'summary') {
    const html = readDocument(dir, 'summary.html')
    if (!html.trim()) fail(404, '请先生成 AI 总结，再导出 HTML')
    return { filename, contentType: 'text/html; charset=utf-8', body: Buffer.from(offlineSummary(html, false)) }
  }
  if (format === 'minutes') {
    const minutes = readDocument(dir, 'minutes.md')
    if (!minutes.trim()) fail(404, '请先撰写或生成录音纪要，再导出 Markdown')
    return { filename, contentType: 'text/markdown; charset=utf-8', body: Buffer.from(minutes) }
  }
  if (format !== 'zip') fail(400, '不支持此导出格式')

  const entries = []
  const missing = []
  const audioPath = join(dir, 'audio.wav')
  const audio = fileInfo(audioPath)
  const hasAudio = audio && audio.size > 44
  const html = readDocument(dir, 'summary.html')
  if (html.trim()) entries.push(textEntry('summary.html', offlineSummary(html, hasAudio)))
  else missing.push('AI 总结')
  const minutes = readDocument(dir, 'minutes.md')
  if (minutes.trim()) entries.push(textEntry('minutes.md', minutes))
  else missing.push('录音纪要')
  const notes = readDocument(dir, 'notes.md')
  if (notes.trim()) entries.push(textEntry('notes.md', notes))
  else missing.push('会议笔记')
  try {
    entries.push(textEntry('transcript.md', buildTranscriptMarkdown(detail)))
  } catch (error) {
    if (error.statusCode !== 400) throw error
    missing.push('逐字稿')
  }
  // Resolve references independently: a fence or reference definition in
  // one document must not suppress or redirect images from the other.
  const images = new Set([...noteImages(notes), ...noteImages(minutes)])
  if (images.size) {
    const folder = lstatSync(join(dir, 'note-images'), { throwIfNoEntry: false })
    if (folder && !folder.isDirectory()) fail(409, '笔记图片目录无效，无法导出')
    let lost = 0
    for (const name of images) {
      const info = fileInfo(join(dir, name))
      if (!info?.size) { lost++; continue }
      entries.push({ name, size: info.size, async *open() {
        yield await readNoteImage(root, detail.id, name.slice('note-images/'.length))
      } })
    }
    if (lost) missing.push(`${lost} 张笔记图片`)
  }
  if (hasAudio) {
    entries.push({ name: 'audio.wav', size: audio.size,
      open: () => createReadStream(audioPath, { flags: constants.O_RDONLY | (constants.O_NOFOLLOW || 0) }) })
  } else missing.push('原声录音')
  if (!entries.length) fail(404, '暂无可导出的会议资料')
  entries.unshift(textEntry('index.html', indexPage(detail.title || '会议资料', entries, missing)))
  return { filename, contentType: 'application/zip', missing, ...createZip(entries) }
}
