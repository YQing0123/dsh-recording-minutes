/**
 * Transcript exports for the detail page.
 *
 * The Word export is a small, dependency-free OOXML package.  Keeping the
 * writer here means exporting never needs a separate Office installation or a
 * new runtime dependency just to produce a .docx.
 */
import { deflateRawSync } from 'node:zlib'

const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
const MD_MIME = 'text/markdown; charset=utf-8'

function oneLine(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim()
}

function numberOr(value, fallback) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function clock(seconds) {
  const total = Math.max(0, Math.floor(numberOr(seconds, 0)))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const two = n => String(n).padStart(2, '0')
  return h > 0 ? `${two(h)}:${two(m)}:${two(s)}` : `${two(m)}:${two(s)}`
}

function durationText(seconds) {
  const n = Math.max(0, numberOr(seconds, 0))
  if (n > 0 && n < 1) return `${n.toFixed(1)} 秒`
  return clock(n)
}

function localTime(iso) {
  const date = iso instanceof Date ? iso : new Date(String(iso || ''))
  if (!Number.isFinite(date.getTime())) return ''
  const two = n => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())} ${two(date.getHours())}:${two(date.getMinutes())}`
}

function safeTitle(value) {
  const text = oneLine(value).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim()
  return text.slice(0, 90) || '录音纪要'
}

/** Must stay in lockstep with captionEffectiveText in src/client.js. */
function effectiveCaptionText(caption) {
  if (!caption) return ''
  if (caption.manualEdited === true) return String(caption.text || '')
  const ai = caption.ai && typeof caption.ai.text === 'string' ? caption.ai.text.trim() : ''
  if (ai) return ai
  const refined = typeof caption.refined === 'string' ? caption.refined.trim() : ''
  if (refined) return refined
  return String(caption.text || '')
}

function speakerOf(caption) {
  const label = oneLine(caption.speakerLabel || caption.speakerName || '')
  if (label) return label
  if (caption.speaker != null && caption.speaker !== '') return `发言人 ${caption.speaker}`
  if (caption.source === 'mic') return '麦克风'
  if (caption.source === 'remote') return '系统声音'
  return '未标记讲话人'
}

function transcriptEntries(detail) {
  const captions = Array.isArray(detail && detail.captions) ? detail.captions : []
  const entries = []
  for (const caption of captions) {
    if (!caption || typeof caption !== 'object') continue
    const text = effectiveCaptionText(caption).replace(/\r\n?/g, '\n').trim()
    if (!text) continue
    const start = Math.max(0, numberOr(caption.t0 ?? caption.start, 0))
    const endRaw = numberOr(caption.t1 ?? caption.end, start)
    const end = Math.max(start, endRaw)
    entries.push({
      text,
      speaker: speakerOf(caption),
      start,
      end,
      duration: end - start,
      startText: clock(start),
      endText: clock(end),
      durationText: durationText(end - start),
    })
  }
  return entries
}

function exportModel(detail) {
  const entries = transcriptEntries(detail)
  if (entries.length === 0) {
    const error = new Error('还没有可导出的逐字稿')
    error.statusCode = 400
    throw error
  }
  const title = oneLine(detail && detail.title) || '录音纪要'
  const speakers = [...new Set(entries.map(entry => entry.speaker))]
  const lastEnd = entries.reduce((max, entry) => Math.max(max, entry.end), 0)
  const rawDuration = numberOr(detail && detail.durationSeconds, lastEnd)
  const totalSeconds = rawDuration > 0 ? rawDuration : lastEnd
  return {
    title,
    meetingTime: localTime(detail && detail.startedAt),
    totalText: clock(totalSeconds),
    speakerText: speakers.join('、'),
    entries,
  }
}

/** Accept the names used by the picker as well as short conventional values. */
export function normalizeExportFormat(value) {
  const format = String(value || '').trim().toLowerCase()
  if (format === 'docx' || format === 'word') return 'docx'
  if (format === 'md' || format === 'markdown') return 'markdown'
  return null
}

export function exportFileName(detail, format) {
  const ext = format === 'docx' ? 'docx' : 'md'
  return `${safeTitle(detail && detail.title)}-逐字稿.${ext}`
}

export function buildTranscriptMarkdown(detail) {
  const model = exportModel(detail)
  const lines = [
    `# ${model.title} · 逐字稿`,
    '',
    `- 会议时间：${model.meetingTime || '未记录'}`,
    `- 录音时长：${model.totalText}`,
    `- 说话人：${model.speakerText}`,
    `- 逐字稿段数：${model.entries.length} 段`,
    '',
    '---',
    '',
    '## 逐字稿',
    '',
  ]
  for (const entry of model.entries) {
    lines.push(`### ${entry.startText}–${entry.endText} · 时长 ${entry.durationText} · ${entry.speaker}`)
    lines.push('')
    lines.push(...entry.text.split('\n'))
    lines.push('')
  }
  return lines.join('\n').replace(/\n+$/, '\n')
}

function xmlEscape(value) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function docxRuns(text, { size, bold = false, color = '111827' }) {
  const props = [
    '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="PingFang SC" w:cs="Calibri"/>',
    bold ? '<w:b/><w:bCs/>' : '',
    `<w:color w:val="${color}"/>`,
    `<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>`,
  ].join('')
  return String(text)
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line, index) =>
      `${index > 0 ? `<w:r>${props}<w:br/></w:r>` : ''}<w:r>${props}<w:t xml:space="preserve">${xmlEscape(line)}</w:t></w:r>`,
    )
    .join('')
}

function docxParagraph(text, options = {}) {
  const {
    size = 21,
    bold = false,
    color = '111827',
    before = 0,
    after = 120,
    keepNext = false,
  } = options
  const pPr = [
    keepNext ? '<w:keepNext/>' : '',
    `<w:spacing w:before="${before}" w:after="${after}" w:line="320" w:lineRule="auto"/>`,
    '<w:ind w:left="0" w:right="0" w:firstLine="0"/>',
  ].join('')
  return `<w:p><w:pPr>${pPr}</w:pPr>${docxRuns(text, { size, bold, color })}</w:p>`
}

function buildWordDocument(detail) {
  const model = exportModel(detail)
  const body = [
    docxParagraph(`${model.title} · 逐字稿`, { size: 36, bold: true, color: '0F172A', after: 180 }),
    docxParagraph(`会议时间：${model.meetingTime || '未记录'}    录音时长：${model.totalText}`, {
      size: 19,
      color: '475569',
      after: 60,
    }),
    docxParagraph(`说话人：${model.speakerText}    共 ${model.entries.length} 段`, {
      size: 19,
      color: '475569',
      after: 200,
    }),
    docxParagraph('逐字稿', { size: 28, bold: true, color: '0F172A', before: 160, after: 140, keepNext: true }),
  ]
  for (const entry of model.entries) {
    body.push(
      docxParagraph(`${entry.startText}–${entry.endText} · 时长 ${entry.durationText} · ${entry.speaker}`, {
        size: 21,
        bold: true,
        color: '1D4ED8',
        before: 240,
        after: 60,
        keepNext: true,
      }),
    )
    body.push(docxParagraph(entry.text, { size: 21, color: '111827', after: 140 }))
  }
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`
}

function buildContentTypes() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`
}

function buildRootRelationships() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`
}

function buildDocumentRelationships() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
}

function buildStyles() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="PingFang SC" w:cs="Calibri"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="en-US" w:eastAsia="zh-CN"/></w:rPr></w:rPrDefault>
    <w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="320" w:lineRule="auto"/></w:pPr></w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
</w:styles>`
}

function buildCore(detail, model, now) {
  const created = now.toISOString().replace(/\.\d{3}Z$/, 'Z')
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${xmlEscape(`${model.title} · 逐字稿`)}</dc:title>
  <dc:creator>DSH 录音纪要</dc:creator>
  <dcterms:created xsi:type="dcterms:W3CDTF">${created}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${created}</dcterms:modified>
</cp:coreProperties>`
}

function buildApp() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>DSH Recording Minutes</Application></Properties>`
}

let crcTable = null
function crc32(buffer) {
  if (!crcTable) {
    crcTable = new Uint32Array(256)
    for (let i = 0; i < 256; i += 1) {
      let c = i
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
      crcTable[i] = c >>> 0
    }
  }
  let crc = 0xffffffff
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

function zipPackage(files) {
  const now = new Date()
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)
  const dosDate = (((now.getFullYear() - 1980) & 0x7f) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()
  const chunks = []
  const central = []
  let offset = 0
  for (const [name, content] of Object.entries(files)) {
    const raw = Buffer.isBuffer(content) ? content : Buffer.from(String(content), 'utf8')
    const compressed = deflateRawSync(raw, { level: 9 })
    const nameBytes = Buffer.from(name, 'utf8')
    const crc = crc32(raw)
    const local = Buffer.alloc(30)
    local.writeUInt32LE(0x04034b50, 0)
    local.writeUInt16LE(20, 4)
    local.writeUInt16LE(0x0800, 6) // UTF-8 names
    local.writeUInt16LE(8, 8) // deflate
    local.writeUInt16LE(dosTime, 10)
    local.writeUInt16LE(dosDate, 12)
    local.writeUInt32LE(crc, 14)
    local.writeUInt32LE(compressed.length, 18)
    local.writeUInt32LE(raw.length, 22)
    local.writeUInt16LE(nameBytes.length, 26)
    local.writeUInt16LE(0, 28)
    chunks.push(local, nameBytes, compressed)

    const header = Buffer.alloc(46)
    header.writeUInt32LE(0x02014b50, 0)
    header.writeUInt16LE(20, 4)
    header.writeUInt16LE(20, 6)
    header.writeUInt16LE(0x0800, 8)
    header.writeUInt16LE(8, 10)
    header.writeUInt16LE(dosTime, 12)
    header.writeUInt16LE(dosDate, 14)
    header.writeUInt32LE(crc, 16)
    header.writeUInt32LE(compressed.length, 20)
    header.writeUInt32LE(raw.length, 24)
    header.writeUInt16LE(nameBytes.length, 28)
    header.writeUInt32LE(offset, 42)
    central.push(header, nameBytes)
    offset += local.length + nameBytes.length + compressed.length
  }
  const directory = Buffer.concat(central)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0)
  end.writeUInt16LE(central.length / 2, 8)
  end.writeUInt16LE(central.length / 2, 10)
  end.writeUInt32LE(directory.length, 12)
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...chunks, directory, end])
}

export function buildTranscriptDocx(detail) {
  const model = exportModel(detail)
  const now = new Date()
  const files = {
    '[Content_Types].xml': buildContentTypes(),
    '_rels/.rels': buildRootRelationships(),
    'word/document.xml': buildWordDocument(detail),
    'word/_rels/document.xml.rels': buildDocumentRelationships(),
    'word/styles.xml': buildStyles(),
    'docProps/core.xml': buildCore(detail, model, now),
    'docProps/app.xml': buildApp(),
  }
  return zipPackage(files)
}

export function buildTranscriptExport(detail, format) {
  const normalized = normalizeExportFormat(format)
  if (!normalized) {
    const error = new Error('仅支持导出 Word（docx）或 Markdown（md）格式')
    error.statusCode = 400
    throw error
  }
  const filename = exportFileName(detail, normalized)
  if (normalized === 'markdown') {
    return { format: normalized, filename, contentType: MD_MIME, body: Buffer.from(buildTranscriptMarkdown(detail), 'utf8') }
  }
  return { format: normalized, filename, contentType: DOCX_MIME, body: buildTranscriptDocx(detail) }
}
