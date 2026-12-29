/**
 * File-backed meeting store for the recording-minutes plugin.
 *
 * The engine owns capture and writes transcript/WAV files; this module is the
 * read model used by the panel, and the only writer for user-edited text
 * (title, notes, markdown minutes). Everything is rooted in this add-on's own
 * data directory, so the reference plugin's store is never touched.
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { applyAiCorrections } from '../engine/lib/ai-correction.js'

const MEETING_ID = /^\d{8}-\d{6}$/
const EDITABLE_TEXT = new Set(['notes.md', 'minutes.md'])
const MAX_TEXT_BYTES = 5 * 1024 * 1024

export function isMeetingId(id) {
  return typeof id === 'string' && MEETING_ID.test(id)
}

export function requireMeetingId(id) {
  if (!isMeetingId(id)) {
    const error = new Error('无效的录音纪要编号')
    error.statusCode = 400
    throw error
  }
  return id
}

export function meetingDirectory(root, id) {
  return join(root, requireMeetingId(id))
}

export function existsMeeting(root, id) {
  try {
    return isMeetingId(id) && statSync(meetingDirectory(root, id)).isDirectory()
  } catch {
    return false
  }
}

export function readJsonFile(file, fallback = null) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return fallback
  }
}

export function readTextFile(file, fallback = '') {
  try {
    return readFileSync(file, 'utf8')
  } catch {
    return fallback
  }
}

export function atomicWrite(file, data) {
  mkdirSync(baseDir(file), { recursive: true })
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`
  writeFileSync(temporary, data, 'utf8')
  renameSync(temporary, file)
}

function baseDir(file) {
  const at = Math.max(file.lastIndexOf('/'), file.lastIndexOf('\\'))
  return at > 0 ? file.slice(0, at) : '.'
}

function readJsonl(file) {
  const rows = []
  for (const line of readTextFile(file).split('\n')) {
    if (!line.trim()) continue
    try {
      const value = JSON.parse(line)
      if (value && typeof value === 'object') rows.push(value)
    } catch {
      /* A torn final line while writing is expected; the next poll picks it up. */
    }
  }
  return rows
}

function countLines(file) {
  return readTextFile(file).split('\n').filter(line => line.trim()).length
}

function mtimeOf(file) {
  try {
    return statSync(file).mtime.toISOString()
  } catch {
    return null
  }
}

function finiteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function normaliseSource(source) {
  return source === 'mic' || source === 'remote' ? source : null
}

function speakerKeyFor(caption) {
  if (caption.speaker === null || caption.speaker === undefined || caption.speaker === '') return null
  const source = normaliseSource(caption.source)
  return `${source ? `${source}:` : ''}${caption.speaker}`
}

function initialFromId(id) {
  const match = /^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})$/.exec(id)
  if (!match) return new Date().toISOString()
  const [, y, mo, d, h, mi, s] = match
  return new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), Number(s))).toISOString()
}

/** Local, human-friendly fallback title, derived from the meeting's start time. */
function fallbackTitle(startedAt) {
  const date = new Date(startedAt)
  if (Number.isNaN(date.getTime())) return '录音纪要'
  const pad = value => String(value).padStart(2, '0')
  return `录音纪要 · ${pad(date.getMonth() + 1)}月${pad(date.getDate())}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/**
 * Merge the live transcript with the final/diarized one. The final file wins
 * per caption id, and saved speaker names are overlaid on both.
 */
export function readCaptions(dir) {
  const raw = readJsonl(join(dir, 'transcript.jsonl'))
  const final = readJsonl(join(dir, 'transcript.final.jsonl'))
  const merged = new Map()
  for (const caption of raw) {
    if (caption && caption.id !== undefined) merged.set(String(caption.id), caption)
  }
  for (const caption of final) {
    if (caption && caption.id !== undefined) merged.set(String(caption.id), caption)
  }
  const names = readJsonFile(join(dir, 'speaker-names.json'), {})
  const captions = [...merged.values()].map(caption => {
    const key = speakerKeyFor(caption)
    const saved = key && names && typeof names[key] === 'string' ? names[key].trim() : ''
    const source = normaliseSource(caption.source)
    const speakerName = saved || caption.speakerName || ''
    const speakerLabel = speakerName || (key ? `发言人 ${caption.speaker}` : source === 'mic' ? '麦克风' : source === 'remote' ? '系统声音' : '讲话人')
    return {
      ...caption,
      ...(source ? { source } : {}),
      speakerName,
      speakerKey: key,
      speakerLabel,
    }
  })
  captions.sort((a, b) => (Number(a.t0) || 0) - (Number(b.t0) || 0) || (Number(a.seq) || 0) - (Number(b.seq) || 0))
  // Saved details (and the minutes generator, which reads this same projection)
  // show the accepted revision in place of the raw recognition. The raw text is
  // still present on `caption.text` for audit and for diffing.
  applyAiCorrections(dir, captions)
  return captions
}

function collectSpeakers(captions) {
  const map = new Map()
  for (const caption of captions) {
    if (!caption.speakerKey) continue
    let entry = map.get(caption.speakerKey)
    if (!entry) {
      entry = {
        key: caption.speakerKey,
        source: caption.source ?? null,
        speaker: caption.speaker ?? null,
        name: caption.speakerName || '',
        label: caption.speakerLabel,
        count: 0,
        firstT0: caption.t0 ?? null,
      }
      map.set(caption.speakerKey, entry)
    }
    entry.count += 1
    if (caption.speakerName) {
      entry.name = caption.speakerName
      entry.label = caption.speakerName
    }
  }
  return [...map.values()]
}

/**
 * Lightweight metadata for the history list. It deliberately avoids loading
 * every transcript while the home page is polling.
 */
export function meetingMeta(dir, id) {
  const meta = readJsonFile(join(dir, 'meta.json'), {}) || {}
  const custom = readJsonFile(join(dir, 'recording-meta.json'), {}) || {}
  const meeting = readJsonFile(join(dir, 'meeting.json'), null)
  const startedAt = typeof meta.startedAt === 'string' && meta.startedAt ? meta.startedAt : initialFromId(id)
  const title =
    (typeof custom.title === 'string' && custom.title.trim()) ||
    (meeting && meeting.meta && typeof meeting.meta.title === 'string' && meeting.meta.title.trim()) ||
    (typeof meta.title === 'string' && meta.title.trim()) ||
    fallbackTitle(startedAt)
  const recorded = finiteNumber(meta.durationSeconds)
  const declared = recorded ?? (meeting && meeting.meta ? finiteNumber(meeting.meta.duration_sec) : null)
  let durationSeconds = declared
  let activeSeconds = finiteNumber(meta.activeDurationSeconds)
  // Before 1.3 tracked meetings used active wall time as audio length. Only
  // correct those whose track manifest agrees with the mix, not imported WAVs
  // or unrelated legacy formats. This is a read-only projection.
  if (declared === null || (meta.source !== 'import' && recorded !== null && activeSeconds === null)) {
    try {
      const bytes = statSync(join(dir, 'audio.wav')).size - 44
      if (declared === null) durationSeconds = Math.max(0, bytes) / 32000
      else {
        const manifest = readJsonFile(join(dir, 'tracks.json'))
        if (manifest?.timeline === 'capture-worklet' && manifest.sampleRate === 16000 &&
          Array.isArray(manifest.tracks) && manifest.tracks.length && bytes >= 0 &&
          manifest.tracks.every(track => track && track.samples === bytes / 2)) {
          activeSeconds = recorded
          durationSeconds = bytes / 32000
        }
      }
    } catch { /* Keep declared metadata if audio is unavailable. */ }
  }
  const finalTranscript = join(dir, 'transcript.final.jsonl')
  const transcript = join(dir, 'transcript.jsonl')
  const captionCount =
    finiteNumber(meta.captions) ??
    (existsSync(finalTranscript) ? countLines(finalTranscript) : countLines(transcript))
  const notes = readTextFile(join(dir, 'notes.md'))
  const summaryPath = join(dir, 'summary.html')
  const minutesPath = join(dir, 'minutes.md')
  return {
    id,
    title,
    startedAt,
    durationSeconds,
    audioGapSeconds: activeSeconds !== null && durationSeconds !== null && activeSeconds - durationSeconds >= 5
      ? activeSeconds - durationSeconds : 0,
    stopReason: typeof meta.recording?.reason === 'string' ? meta.recording.reason : '',
    captionCount,
    excerpt: notes.replace(/\s+/g, ' ').trim().slice(0, 140),
    hasNotes: notes.trim().length > 0,
    hasMinutes: existsSync(minutesPath) && statSync(minutesPath).size > 0,
    hasSummary: existsSync(summaryPath) && statSync(summaryPath).size > 0,
    hasMeeting: Boolean(meeting),
    notesUpdatedAt: mtimeOf(join(dir, 'notes.md')),
    minutesUpdatedAt: mtimeOf(minutesPath),
    summaryUpdatedAt: mtimeOf(summaryPath),
    customTitle: typeof custom.title === 'string' ? custom.title : '',
    pausedTotalMs: finiteNumber(meta.pausedTotalMs) ?? 0,
    source: meta.source === 'import' ? 'import' : 'recording',
    originalName: typeof meta.originalName === 'string' ? meta.originalName : '',
  }
}

export function listMeetings(root) {
  let entries = []
  try {
    entries = readdirSync(root, { withFileTypes: true })
  } catch {
    return []
  }
  const meetings = []
  for (const entry of entries) {
    if (!entry.isDirectory() || !isMeetingId(entry.name)) continue
    try {
      meetings.push(meetingMeta(join(root, entry.name), entry.name))
    } catch {
      /* A directory removed during the scan is simply omitted. */
    }
  }
  meetings.sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)) || b.id.localeCompare(a.id))
  return meetings
}

export function getMeetingDetail(root, id) {
  const dir = meetingDirectory(root, id)
  if (!existsMeeting(root, id)) {
    const error = new Error('未找到该录音纪要')
    error.statusCode = 404
    throw error
  }
  const base = meetingMeta(dir, id)
  const captions = readCaptions(dir)
  const speakers = collectSpeakers(captions)
  const meeting = readJsonFile(join(dir, 'meeting.json'), null)
  const notes = readTextFile(join(dir, 'notes.md'))
  const minutes = readTextFile(join(dir, 'minutes.md'))
  const validation = readJsonFile(join(dir, 'meeting.validation.json'), null)
  return {
    ...base,
    captionCount: captions.length,
    captions,
    speakers,
    speakerCount: speakers.length,
    diarized: captions.some(caption => caption.speaker !== null && caption.speaker !== undefined),
    notes,
    minutes,
    meeting,
    hasSummary: base.hasSummary && Boolean(meeting),
    summaryHeadline: meeting && meeting.summary && typeof meeting.summary.headline === 'string' ? meeting.summary.headline : '',
    summaryLead: meeting && meeting.summary && typeof meeting.summary.lead === 'string' ? meeting.summary.lead : '',
    validation,
    audioAvailable: existsSync(join(dir, 'audio.wav')),
  }
}

export function setMeetingTitle(root, id, title) {
  if (typeof title !== 'string') {
    const error = new Error('标题必须是文本')
    error.statusCode = 400
    throw error
  }
  const cleaned = title.replace(/\s+/g, ' ').trim()
  if (!cleaned) {
    const error = new Error('标题不能为空')
    error.statusCode = 400
    throw error
  }
  if (cleaned.length > 120) {
    const error = new Error('标题不能超过 120 个字符')
    error.statusCode = 400
    throw error
  }
  const dir = meetingDirectory(root, id)
  if (!existsMeeting(root, id)) {
    const error = new Error('未找到该录音纪要')
    error.statusCode = 404
    throw error
  }
  atomicWrite(join(dir, 'recording-meta.json'), JSON.stringify({ title: cleaned, updatedAt: new Date().toISOString() }, null, 2))
  return cleaned
}

export function writeMeetingText(root, id, name, content) {
  if (!EDITABLE_TEXT.has(name)) {
    const error = new Error('该文件不可编辑')
    error.statusCode = 400
    throw error
  }
  if (typeof content !== 'string') {
    const error = new Error('内容必须是文本')
    error.statusCode = 400
    throw error
  }
  if (Buffer.byteLength(content, 'utf8') > MAX_TEXT_BYTES) {
    const error = new Error('内容过大（上限 5 MB）')
    error.statusCode = 413
    throw error
  }
  const dir = meetingDirectory(root, id)
  if (!existsMeeting(root, id)) {
    const error = new Error('未找到该录音纪要')
    error.statusCode = 404
    throw error
  }
  const file = join(dir, name)
  atomicWrite(file, content)
  return { name, updatedAt: mtimeOf(file), bytes: Buffer.byteLength(content, 'utf8') }
}

export function meetingJsonPath(root, id) {
  return join(meetingDirectory(root, id), 'meeting.json')
}

export function meetingDirFor(root, id) {
  return meetingDirectory(root, id)
}
