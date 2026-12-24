/**
 * AI 会议纪要生成器。
 *
 * 生成链路完全沿用 audio-meeting-minutes 技能：先产出 meeting.json，
 * 用技能自带的 validate_meeting.py --strict 校验，再由 render.py 渲染为
 * 自包含的单文件 HTML 与 Markdown 纪要。模型输出仅作为候选内容，写入前会
 * 补齐可确定的结构字段并校验；不覆盖旧的合格产出，除非新产出已成功渲染。
 */
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  atomicWrite,
  existsMeeting,
  meetingDirectory,
  meetingMeta,
  readCaptions,
  readTextFile,
} from './recording-store.js'

const TONES = new Set(['confirmed', 'direction', 'open', 'mixed', 'muted'])
const DIAGRAM_KINDS = new Set(['mindmap', 'structure', 'flow', 'paths'])
const SKILL_TITLE = 'audio-meeting-minutes'
// markdown is pure Python. Shipping it beside the plugin lets a freshly
// downloaded embedded Python render the report without pip or a network call.
const VENDOR_PYDEPS = join(dirname(fileURLToPath(import.meta.url)), '..', 'vendor', 'pydeps')

function pythonEnvironment(env = process.env) {
  return {
    ...env,
    PYTHONIOENCODING: 'utf-8',
    PYTHONUTF8: '1',
    PYTHONPATH: [env.PYTHONPATH, VENDOR_PYDEPS].filter(Boolean).join(delimiter),
  }
}

const pad2 = value => String(value).padStart(2, '0')

/** mm:ss，分钟数允许超过 59（技能校验器接受的时间码格式）。 */
function clock(seconds) {
  const value = Math.max(0, Math.floor(Number(seconds) || 0))
  return `${pad2(Math.floor(value / 60))}:${pad2(value % 60)}`
}

function localDateParts(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  const weekday = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][date.getDay()]
  return {
    date: `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`,
    weekday,
    time: `${pad2(date.getHours())}:${pad2(date.getMinutes())}`,
    timestamp: date.getTime(),
  }
}

function cleanText(value, fallback = '') {
  if (typeof value === 'string') return value.trim() || fallback
  if (value === null || value === undefined) return fallback
  return String(value).trim() || fallback
}

function cleanArray(value) {
  return Array.isArray(value) ? value : []
}

function uniqueStrings(value) {
  return [...new Set(cleanArray(value).map(item => cleanText(item)).filter(Boolean))]
}

function isObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

/** 从可能带代码围栏/前后解释的模型回复中提取 JSON 对象。 */
export function extractJsonObject(reply) {
  const text = typeof reply === 'string' ? reply.trim() : ''
  if (!text) return null
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)
  const candidates = []
  if (fenced) candidates.push(fenced[1].trim())
  candidates.push(text)
  for (const candidate of candidates) {
    try {
      const direct = JSON.parse(candidate)
      if (isObject(direct)) return direct
    } catch {
      /* try the first balanced object below */
    }
    const start = candidate.indexOf('{')
    if (start < 0) continue
    let depth = 0
    let inString = false
    let escaped = false
    for (let i = start; i < candidate.length; i += 1) {
      const char = candidate[i]
      if (inString) {
        if (escaped) escaped = false
        else if (char === '\\') escaped = true
        else if (char === '"') inString = false
        continue
      }
      if (char === '"') inString = true
      else if (char === '{') depth += 1
      else if (char === '}') {
        depth -= 1
        if (depth === 0) {
          try {
            const parsed = JSON.parse(candidate.slice(start, i + 1))
            if (isObject(parsed)) return parsed
          } catch {
            break
          }
        }
      }
    }
  }
  return null
}

/**
 * 把模型生成的 diagram.data 收敛到 render.py 真正会消费的形状。
 * Schema 只把 data 约束为 object，因此嵌套字段可能来自模型的自由发挥
 * （比如把 steps 写成字符串、把 branches 写成字符串数组）。渲染器是
 * 严格按对象下标取值的；在这里先做类型归一，避免类型偏差让整次生成失败。
 */
function normaliseDiagramData(kind, input) {
  const data = isObject(input) ? input : {}
  if (kind === 'mindmap') {
    const center = isObject(data.center) ? data.center : {}
    const branches = cleanArray(data.branches)
      .map((branch, index) => {
        const raw = isObject(branch) ? branch : { title: cleanText(branch) }
        return {
          ...raw,
          title: cleanText(raw.title, `分支 ${index + 1}`),
          tag: cleanText(raw.tag),
          side: raw.side === 'right' ? 'right' : raw.side === 'left' ? 'left' : index % 2 === 0 ? 'left' : 'right',
          tone: ['confirm', 'direction', 'open', 'mixed'].includes(raw.tone) ? raw.tone : 'confirm',
          items: uniqueStrings(raw.items),
        }
      })
      .filter(branch => branch.title && branch.items.length > 0)
    return {
      ...data,
      center: { ...center, title: cleanText(center.title), subtitle: cleanText(center.subtitle) },
      branches,
    }
  }
  if (kind === 'structure') {
    const section = value => (isObject(value) ? value : {})
    const textBlock = (value, keys) => {
      const raw = section(value)
      const result = { ...raw }
      for (const key of keys) result[key] = cleanText(raw[key])
      return result
    }
    const top = textBlock(data.top, ['tag', 'title', 'body'])
    const link = textBlock(data.link, ['down', 'down_note', 'up', 'up_note'])
    const coreRaw = section(data.core)
    const optionalRaw = section(data.optional)
    const reuse = textBlock(data.reuse, ['label', 'text'])
    return {
      ...data,
      top: { ...top, title: top.title || '会议主题' },
      link,
      core: {
        ...coreRaw,
        tag: cleanText(coreRaw.tag),
        title: cleanText(coreRaw.title, top.title || '核心内容'),
        items: uniqueStrings(coreRaw.items),
      },
      optional: {
        ...optionalRaw,
        label: cleanText(optionalRaw.label),
        items: uniqueStrings(optionalRaw.items),
        note: cleanText(optionalRaw.note),
      },
      reuse: { ...reuse, label: reuse.label, text: reuse.text },
    }
  }
  if (kind === 'flow') {
    return {
      ...data,
      steps: cleanArray(data.steps)
        .map((step, index) => {
          const raw = isObject(step) ? step : { title: cleanText(step) }
          return {
            ...raw,
            no: cleanText(raw.no, pad2(index + 1)),
            tag: cleanText(raw.tag),
            title: cleanText(raw.title, `步骤 ${index + 1}`),
            detail: cleanText(raw.detail),
            meta: cleanText(raw.meta),
          }
        }),
      parallel: cleanText(data.parallel),
    }
  }
  if (kind === 'paths') {
    return {
      ...data,
      paths: cleanArray(data.paths).map((path, index) => {
        const raw = isObject(path) ? path : { label: cleanText(path) }
        return {
          ...raw,
          label: cleanText(raw.label, `路径 ${index + 1}`),
          tone: raw.tone === 'gold' ? 'gold' : 'teal',
          evidence: cleanText(raw.evidence),
          steps: cleanArray(raw.steps)
            .map(step =>
              isObject(step)
                ? { label: cleanText(step.label, cleanText(step.title)), note: cleanText(step.note) }
                : cleanText(step),
            )
            .filter(step => (typeof step === 'string' ? step : step && step.label)),
          optional_index: Number.isInteger(raw.optional_index) ? raw.optional_index : undefined,
          condition: cleanText(raw.condition),
          footnote: cleanText(raw.footnote),
        }
      }),
      caveat: cleanText(data.caveat),
    }
  }
  return data
}

/**
 * 补齐校验器会拒绝的结构字段，并修正时间码/表格等确定性格式。
 * 不改写模型给出的实质内容（除明确是结构性的字段外）。
 */
export function normaliseMeeting(input, context) {
  const meeting = isObject(input) ? structuredClone(input) : {}
  const duration = Math.max(1, Math.round(Number(context.durationSeconds) || 1))
  const captionTimes = context.captions
    .map(item => Number(item.t0))
    .filter(value => Number.isFinite(value))
  const firstT0 = captionTimes.length ? Math.min(...captionTimes) : 0
  const lastT1 = context.captions.reduce((max, item) => Math.max(max, Number(item.t1) || 0), 0)
  const wholeRange = `${clock(firstT0)}–${clock(Math.min(duration, lastT1 || duration))}`
  const dateParts = localDateParts(context.startedAt) || {
    date: new Date().toISOString().slice(0, 10),
    weekday: '',
    time: '',
    timestamp: Date.now(),
  }
  const localTimeLabel = `${dateParts.time} 开始（约 ${clock(duration)}）`

  // ---- meta / summary -------------------------------------------------------
  const rawMeta = isObject(meeting.meta) ? meeting.meta : {}
  const title = cleanText(rawMeta.title, context.title || '录音纪要')
  const meta = {
    ...rawMeta,
    title,
    date: cleanText(rawMeta.date, dateParts.date),
    weekday: cleanText(rawMeta.weekday, dateParts.weekday),
    time: localTimeLabel,
    duration: cleanText(rawMeta.duration, clock(duration)),
    duration_sec: duration,
    scenario: cleanText(rawMeta.scenario, 'general'),
    scenario_label: cleanText(rawMeta.scenario_label, '通用会议'),
    tool: cleanText(rawMeta.tool, 'audio-meeting-minutes · 0.1.0'),
    basis: cleanText(rawMeta.basis, '本地转写逐字稿为主 · 原始录音可回听'),
    audio: cleanText(rawMeta.audio, 'audio.wav'),
    prepared: cleanText(rawMeta.prepared, dateParts.date),
    edition: cleanText(rawMeta.edition, `图文版 · ${dateParts.date}`),
    kicker: cleanText(rawMeta.kicker, '会议纪要  /  AUDIO → MINUTES'),
    deck: cleanText(rawMeta.deck, '会议纪要 · 录音转写整理'),
    title_lines: uniqueStrings(rawMeta.title_lines),
  }
  if (meta.title_lines.length === 0) {
    const chars = [...title]
    const middle = Math.max(1, Math.ceil(chars.length / 2))
    meta.title_lines = chars.length > 6 ? [chars.slice(0, middle).join(''), chars.slice(middle).join('')] : [title]
  }
  meeting.meta = meta

  const rawSummary = isObject(meeting.summary) ? meeting.summary : {}
  const summary = {
    ...rawSummary,
    label: cleanText(rawSummary.label, '结论先看'),
    headline: cleanText(rawSummary.headline, meta.title),
    lead: cleanText(rawSummary.lead, summaryLeadFrom(rawSummary)),
    reading_tip: cleanText(
      rawSummary.reading_tip,
      '● 会上明确　◐ 方向 / 待确认　○ 风险 / 缺口。时间码为发言在录音中的位置，可用于回听核对。',
    ),
    scope: cleanText(rawSummary.scope, `适用范围：本次录音的逐字稿与现场笔记，时长 ${clock(duration)}。`),
    footer: cleanText(rawSummary.footer, '本纪要由 AI 依据逐字稿与笔记辅助整理，关键结论请以原始录音为准。'),
  }
  meeting.summary = summary

  // ---- metrics --------------------------------------------------------------
  let metrics = cleanArray(meeting.metrics)
    .filter(isObject)
    .map(item => ({
      ...item,
      value: cleanText(item.value),
      label: cleanText(item.label),
      note: cleanText(item.note),
    }))
    .filter(item => item.value && item.label && item.note)
  if (metrics.length < 2) {
    const derived = [
      {
        value: String(context.captions.length),
        label: '转写片段',
        note: '本地转写逐字稿的实际发言片段数量',
      },
      {
        value: clock(duration),
        label: '有效录音时长',
        note: '已扣除暂停时长，按录音有效时长计算',
      },
    ]
    for (const item of derived) {
      if (!metrics.some(existing => existing.label === item.label)) metrics.push(item)
      if (metrics.length >= 2) break
    }
  }
  meeting.metrics = metrics.slice(0, 6)

  // ---- key findings / priority questions / decisions --------------------------
  let keyFindings = cleanArray(meeting.key_findings)
    .filter(isObject)
    .map((item, index) => ({
      ...item,
      no: item.no ?? index + 1,
      title: cleanText(item.title),
      body: cleanText(item.body),
      tone: TONES.has(item.tone) ? item.tone : 'mixed',
      evidence: cleanText(item.evidence, wholeRange),
    }))
    .filter(item => item.title && item.body)
  if (keyFindings.length === 0) {
    keyFindings = [
      {
        no: 1,
        title: '会议要点概览',
        body: summary.lead,
        tone: 'mixed',
        evidence: wholeRange,
      },
    ]
  }
  meeting.key_findings = keyFindings

  meeting.priority_questions = cleanArray(meeting.priority_questions)
    .filter(isObject)
    .map((item, index) => ({
      ...item,
      no: item.no ?? index + 1,
      title: cleanText(item.title),
      detail: cleanText(item.detail),
      evidence: cleanText(item.evidence, wholeRange),
    }))
    .filter(item => item.title && item.detail)

  meeting.decisions = cleanArray(meeting.decisions)
    .filter(isObject)
    .map((item, index) => ({
      ...item,
      no: item.no ?? item.id ?? index + 1,
      title: cleanText(item.title),
      detail: cleanText(item.detail),
      tone: TONES.has(item.tone) ? item.tone : 'open',
      evidence: cleanText(item.evidence, wholeRange),
    }))
    .filter(item => item.title && item.detail)

  // ---- chapters --------------------------------------------------------------
  let chapters = cleanArray(meeting.chapters)
    .filter(isObject)
    .map(item => ({ ...item }))
  chapters = chapters
    .map(item => {
      const start = Math.max(0, Number(item.start_sec))
      const end = Number(item.end_sec)
      return {
        ...item,
        title: cleanText(item.title),
        summary: cleanText(item.summary),
        tone: TONES.has(item.tone) ? item.tone : 'mixed',
        _start: Number.isFinite(start) ? start : 0,
        _end: Number.isFinite(end) ? end : 0,
      }
    })
    .filter(item => item.title && item.summary)
    .sort((a, b) => a._start - b._start)
  const cleanedChapters = []
  let previousEnd = 0
  for (const item of chapters) {
    let start = Math.min(duration - 1, Math.max(previousEnd, item._start))
    let end = Math.min(duration, Math.max(start + 1, item._end))
    if (start < 0) start = 0
    if (end <= start) end = Math.min(duration, start + 1)
    if (end <= start) continue
    previousEnd = end
    cleanedChapters.push({
      ...item,
      no: cleanText(item.no, pad2(cleanedChapters.length + 1)),
      start: clock(start),
      end: clock(end),
      start_sec: start,
      end_sec: end,
      evidence: cleanText(item.evidence, `${clock(start)}–${clock(end)}`),
      _start: undefined,
      _end: undefined,
    })
  }
  if (cleanedChapters.length === 0) {
    cleanedChapters.push({
      no: '01',
      start: '00:00',
      end: clock(duration),
      start_sec: 0,
      end_sec: duration,
      title: '会议内容',
      tag: '纪要',
      summary: summary.headline,
      points: [summary.lead],
      evidence: `00:00–${clock(duration)}`,
      tone: 'mixed',
    })
  }
  meeting.chapters = cleanedChapters.map(item => {
    const copy = { ...item }
    delete copy._start
    delete copy._end
    if (!Array.isArray(copy.points)) copy.points = []
    return copy
  })

  // ---- topics ----------------------------------------------------------------
  meeting.topics = cleanArray(meeting.topics)
    .filter(isObject)
    .map((item, index) => ({
      ...item,
      id: cleanText(item.id, `T${index + 1}`),
      title: cleanText(item.title),
      lead: cleanText(item.lead),
      tone: TONES.has(item.tone) ? item.tone : 'mixed',
      points: uniqueStrings(item.points),
      evidence: cleanText(item.evidence, wholeRange),
    }))
    .filter(item => {
      if (!item.title || !item.lead) return false
      if (item.points.length === 0) item.points = [item.lead]
      return true
    })

  // ---- diagrams --------------------------------------------------------------
  const seenDiagramIds = new Set()
  meeting.diagrams = cleanArray(meeting.diagrams)
    .filter(isObject)
    .filter(item => {
      const kind = item.kind
      const data = item.data
      if (!DIAGRAM_KINDS.has(kind) || !cleanText(item.title) || !isObject(data)) return false
      const normalised = normaliseDiagramData(kind, data)
      if (kind === 'mindmap' && !(Array.isArray(normalised.branches) && normalised.branches.length > 0)) return false
      if (kind === 'structure' && !(normalised.core.items?.length > 0)) return false
      if (kind === 'flow' && !(Array.isArray(normalised.steps) && normalised.steps.length > 0)) return false
      if (kind === 'paths' && !(Array.isArray(normalised.paths) && normalised.paths.length > 0)) return false
      item.data = normalised
      const id = cleanText(item.id, kind)
      if (seenDiagramIds.has(id)) return false
      seenDiagramIds.add(id)
      return true
    })
    .map(item => ({ ...item, id: cleanText(item.id, item.kind), title: cleanText(item.title) }))

  // ---- status board ----------------------------------------------------------
  const rawBoard = isObject(meeting.status_board) ? meeting.status_board : {}
  const board = {}
  for (const key of ['confirmed', 'tentative', 'open']) {
    board[key] = cleanArray(rawBoard[key])
      .filter(isObject)
      .map(item => ({ ...item, text: cleanText(item.text), evidence: cleanText(item.evidence, wholeRange) }))
      .filter(item => item.text)
  }
  if (isObject(rawBoard.labels)) board.labels = rawBoard.labels
  meeting.status_board = board

  // ---- scenario sections / tables --------------------------------------------
  meeting.scenario_sections = cleanArray(meeting.scenario_sections)
    .filter(isObject)
    .map(section => {
      const columns = uniqueStrings(section.columns)
      const rows = cleanArray(section.rows)
        .filter(row => Array.isArray(row) && row.length === columns.length)
        .map(row => row.map(cell => cleanText(cell)))
      return { ...section, title: cleanText(section.title), columns, rows }
    })
    .filter(section => section.title && section.columns.length > 0 && section.rows.length > 0)

  const seenTableIds = new Set()
  meeting.tables = cleanArray(meeting.tables)
    .filter(isObject)
    .map((table, index) => {
      const columns = uniqueStrings(table.columns)
      let rows = cleanArray(table.rows)
        .filter(row => Array.isArray(row) && row.length === columns.length)
        .map(row => row.map(cell => cleanText(cell)))
      const seenKeys = new Set()
      rows = rows.filter(row => {
        const key = row[0] || ''
        if (seenKeys.has(key)) return false
        seenKeys.add(key)
        return true
      })
      let id = cleanText(table.id, `table${index + 1}`)
      if (seenTableIds.has(id)) id = `${id}-${index + 1}`
      seenTableIds.add(id)
      if (columns.includes('优先级')) {
        const priorityIndex = columns.indexOf('优先级')
        const map = { 高: 'P0', 最高: 'P0', 中: 'P1', 低: 'P2', P0: 'P0', P1: 'P1', P2: 'P2' }
        for (const row of rows) row[priorityIndex] = map[row[priorityIndex]] || 'P1'
      }
      return { ...table, id, title: cleanText(table.title), columns, rows }
    })
    .filter(table => table.title && table.columns.length > 0 && table.rows.length > 0)

  // ---- analysis / sources ----------------------------------------------------
  if (isObject(meeting.analysis)) {
    meeting.analysis = { ...meeting.analysis, markdown: typeof meeting.analysis.markdown === 'string' ? meeting.analysis.markdown : '' }
  }
  const rawSources = isObject(meeting.sources) ? meeting.sources : {}
  const limitations = uniqueStrings(rawSources.limitations)
  if (context.truncated) limitations.push('逐字稿篇幅较长，本次生成仅选取了开头与结尾的转写片段，中间内容未纳入模型输入。')
  limitations.push('AI 生成内容可能存在误读或遗漏；会议决议、数字、人名与时限请用原始录音和时间码复核。')
  meeting.sources = {
    ...rawSources,
    primary: cleanText(rawSources.primary, '本次录音的本地逐字转写逐字稿（含时间码与讲话人区分）。'),
    timecode_note: cleanText(rawSources.timecode_note, '时间码为发言在录音中的起始/结束位置（mm:ss），可用于回听定位。'),
    audio: cleanText(rawSources.audio, 'audio.wav'),
    speaker_note: cleanText(
      rawSources.speaker_note,
      '说话人由本地声纹聚类区分并支持人工命名；未命名者显示为发言人编号，跨音轨的相同编号不一定代表同一人。',
    ),
    secondary: cleanText(rawSources.secondary, '人工会议笔记（如有）。'),
    limitations: uniqueStrings(limitations),
  }
  return meeting
}

function summaryLeadFrom(summary) {
  return cleanText(summary.lead, cleanText(summary.headline, '会议内容已依据录音逐字稿与现场笔记整理，详见下文要点与章节。'))
}

function transcriptText(context) {
  const lines = context.captions.map(caption => {
    const source = caption.source === 'mic' ? '麦克风' : caption.source === 'remote' ? '系统声音' : '录音'
    const who = caption.speakerName || (caption.speaker !== null && caption.speaker !== undefined ? `发言人 ${caption.speaker}` : source)
    return `[${clock(caption.t0)}]（${who}）${cleanText(caption.ai?.text || caption.refined || caption.text)}`
  })
  return lines.join('\n')
}

function fitTranscript(lines, maxChars = 100000) {
  if (lines.length <= maxChars) return { text: lines, truncated: false }
  const marker = '\n……（中间部分因逐字稿过长省略，未提供给模型）……\n'
  const head = lines.slice(0, Math.floor(maxChars * 0.55))
  const tail = lines.slice(-Math.floor(maxChars * 0.35))
  return { text: `${head}${marker}${tail}`, truncated: true }
}

function buildDraftPrompt(skill, context) {
  const fitted = fitTranscript(transcriptText(context))
  context.truncated = fitted.truncated
  const notes = context.notes.trim() ? context.notes.trim().slice(0, 30000) : '（本次没有人工笔记）'
  const speakerCount = new Set(context.captions.filter(item => item.speaker != null).map(item => item.speakerKey)).size
  const languageRule =
    context.language === 'zh'
      ? '输出简体中文。'
      : context.language === 'en'
        ? 'Output in English.'
        : context.language === 'ja'
          ? '日本語で出力してください。'
          : '按会议的主导语言输出；如果难以判断或会议包含多种语言，使用简体中文。'
  return [
    '你是一名严谨的会议纪要编辑，必须严格按照随附的 audio-meeting-minutes 技能生成一份“场景化图文会议纪要”的结构化 meeting.json。',
    '你的回复必须是且只能是一个合法的 JSON 对象，不要 Markdown 代码围栏，不要解释文字。不要把 HTML 或 Markdown 当回复；渲染由技能脚本完成。',
    '',
    '## 不可违反的事实与证据规则',
    '1. 只使用下方逐字稿与人工笔记中的信息，禁止编造未出现的人名、公司、数字、决议、时间节点或承诺。信息不足就明确写成“待确认 / 未提及 / 缺口”。',
    '2. 严格区分：会上原话明确认可的事实/决定才可用 tone="confirmed"；建议、方向、待确认用 direction/open/mixed；不要把自己的推断写成会议决定。转写含混时保留不确定性并提示回听。',
    '3. 每一条关键结论、决策、议题、章节都应给出真实对应的 mm:ss 时间码证据（尽量是转写中实际出现的起止范围）。',
    '4. 逐字稿的发言人标签由本地转写与声纹区分提供，可能不完美；不要凭刻板印象推断身份、性别或职务。',
    `5. ${languageRule}语言正式、简洁、可读，避免套话与空泛总结；所有主要内容都必须能回溯到逐字稿。`,
    '6. 按技能约定生成：meta、summary、metrics(2-6)、key_findings(3-6)、priority_questions(2-5)、decisions(真实有才写)、chapters(3-6 个连续且不重叠的章节，覆盖整场)、topics(3-6)、diagrams(建议 1 个 mindmap，可选)、status_board(confirmed/tentative/open)、scenario_sections、tables(建议一张 actions 行动清单；没有明确负责人与日期时如实写待确认)、analysis、sources。',
    '7. 顶层结构必须符合 meeting.schema.json 与示例；chapters 每项必须有 start/end（mm:ss）、start_sec/end_sec（数字）、title、summary、evidence、tone；diagrams 若无可靠结构可给空数组 []。',
    '',
    '## 技能规范 · SKILL.md',
    skill.skill,
    '',
    '## 证据规则 · references/evidence-rules.md',
    skill.evidence,
    '',
    '## JSON Schema · templates/meeting.schema.json',
    skill.schema,
    '',
    '## 最小合法示例（只作结构参考，严禁复制其中虚构内容）',
    skill.example,
    '',
    '## 本次会议的客观元信息',
    JSON.stringify(
      {
        title: context.title,
        startedAt: context.startedAt,
        durationSeconds: context.durationSeconds,
        captionCount: context.captions.length,
        speakerCount,
      },
      null,
      2,
    ),
    '',
    '## 人工会议笔记（用户手动记录，可能需要与录音对应；可把其中要点纳入纪要，但不要当逐字证据）',
    notes,
    '',
    '## 逐字转写（时间码 | 讲话人 | 原文）',
    fitted.text || '（本次没有有效转写文本，只能基于人工笔记整理；请在纪要中明确标注这一限制。）',
    '',
    '## 用户对本次纪要的补充要求（可为空）',
    typeof context.instructions === 'string' && context.instructions.trim() ? context.instructions.trim() : '（无）',
    '',
    '现在只输出一个完整、严格合法的 JSON 对象（不要代码围栏，不要解释）：',
  ].join('\n')
}

function buildRepairPrompt(errors, candidateJson) {
  return [
    '下面这份 meeting.json 未通过 audio-meeting-minutes 的严格校验。请在保留事实与证据的前提下修复下列错误，并回到完整 meeting.json；只输出一个合法 JSON 对象，不要代码围栏或解释。',
    '校验错误：',
    ...errors.map(error => `- ${error}`),
    '',
    '待修复的完整 JSON：',
    candidateJson,
  ].join('\n')
}

function windowsPythonInstallations(env = process.env) {
  const roots = [
    env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Programs', 'Python'),
    env.ProgramFiles && join(env.ProgramFiles, 'Python'),
    env['ProgramFiles(x86)'] && join(env['ProgramFiles(x86)'], 'Python'),
  ].filter(Boolean)
  const found = []
  for (const root of roots) {
    try {
      const folders = readdirSync(root, { withFileTypes: true })
        .filter(entry => entry.isDirectory() && /^Python3/i.test(entry.name))
        .map(entry => entry.name)
        .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
      for (const folder of folders) {
        const executable = join(root, folder, 'python.exe')
        if (existsSync(executable)) found.push(executable)
      }
    } catch {
      /* This is not where Python lives; try the next standard location. */
    }
  }
  return found
}

/**
 * Python interpreters to probe, most portable/common first.
 * Windows commonly ships `python` or the `py -3` launcher rather than `python3`;
 * on Unix the long-standing Homebrew/Anaconda paths stay as a fallback when
 * the plugin process did not inherit an interactive shell's PATH.
 */
export function pythonCandidates(env = process.env, osPlatform = process.platform, home = homedir()) {
  const candidates = []
  const seen = new Set()
  const add = (command, args = []) => {
    if (!command) return
    const key = `${command}\u0000${args.join('\u0000')}`
    if (seen.has(key)) return
    seen.add(key)
    candidates.push({ command, args })
  }
  if (env.DSH_RECORDING_MINUTES_PYTHON) add(env.DSH_RECORDING_MINUTES_PYTHON)
  if (osPlatform === 'win32') {
    add('python')
    add('python3')
    add('py', ['-3'])
    for (const executable of windowsPythonInstallations(env)) add(executable)
  } else {
    add('python3')
    add(join(home, 'opt', 'anaconda3', 'bin', 'python3'))
    add('/opt/homebrew/bin/python3')
    add('/usr/local/bin/python3')
    add('/usr/bin/python3')
  }
  return candidates
}

function probePython(candidate, env = process.env) {
  try {
    const result = spawnSync(candidate.command, [...candidate.args, '-c', 'import markdown, sys; print(sys.executable)'], {
      encoding: 'utf8',
      timeout: 10000,
      windowsHide: true,
      env: pythonEnvironment(env),
    })
    if (result.status !== 0) return null
    // `py -3` is only a launcher. Keep the concrete interpreter path it
    // reports so validation and rendering both use the same Python.
    const lines = String(result.stdout || '')
      .replace(/^\uFEFF/, '')
      .trim()
      .split(/\r?\n/)
      .filter(Boolean)
    return lines.length ? lines[lines.length - 1].trim() : null
  } catch {
    return null
  }
}

/** 选中第一个既能运行、又带 markdown 库（用于分析章节）的 Python；没有则返回 null。 */
export function findPython({ env = process.env, osPlatform = process.platform, home = homedir(), probe = probePython, extra = [] } = {}) {
  const candidates = pythonCandidates(env, osPlatform, home)
  if (Array.isArray(extra)) candidates.push(...extra)
  for (const candidate of candidates) {
    try {
      const executable = probe(candidate, env)
      if (typeof executable === 'string' && executable.trim()) return executable.trim()
    } catch {
      /* try next */
    }
  }
  return null
}

function runProcess(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      env: pythonEnvironment(),
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    })
    let stdout = ''
    let stderr = ''
    const timer = setTimeout(() => {
      child.kill('SIGKILL')
      reject(new Error(`${command} 运行超时`))
    }, options.timeoutMs || 120000)
    child.stdout.on('data', chunk => {
      stdout += chunk.toString('utf8')
      if (stdout.length > 8 * 1024 * 1024) stdout = stdout.slice(-4 * 1024 * 1024)
    })
    child.stderr.on('data', chunk => {
      stderr += chunk.toString('utf8')
    })
    child.on('error', error => {
      clearTimeout(timer)
      reject(error)
    })
    child.on('close', code => {
      clearTimeout(timer)
      resolve({ code, stdout, stderr })
    })
  })
}

function loadSkill(skillDir) {
  return {
    skill: readTextFile(join(skillDir, 'SKILL.md')),
    evidence: readTextFile(join(skillDir, 'references', 'evidence-rules.md')),
    schema: readTextFile(join(skillDir, 'templates', 'meeting.schema.json')),
    example: readTextFile(join(skillDir, 'examples', 'minimal', 'meeting.json')),
  }
}

export function parseValidation(stdout) {
  const text = String(stdout ?? '').replace(/^\uFEFF/, '')
  // Be tolerant of a startup note before the JSON and of trailing output.
  // Some Windows Python launchers emit a hint on stdout before the real report;
  // try each top-level object until one has the validator's shape.
  for (let start = text.indexOf('{'); start >= 0; start = text.indexOf('{', start + 1)) {
    for (let end = text.lastIndexOf('}'); end > start; end = text.lastIndexOf('}', end - 1)) {
      try {
        const report = JSON.parse(text.slice(start, end + 1))
        if (report && typeof report === 'object' && typeof report.valid === 'boolean') return report
      } catch {
        /* try a shorter end, then the next opening brace */
      }
    }
  }
  return null
}

export function createRecordingGenerator({ llm, paths, log = () => {}, lifecycle = { disposed: false }, getPreferredPython = null }) {
  const jobs = new Map()
  const skillDir = join(paths.root, 'skills', SKILL_TITLE)
  const skill = loadSkill(skillDir)
  const preferredPython = () => {
    try {
      const value = typeof getPreferredPython === 'function' ? getPreferredPython() : ''
      return typeof value === 'string' && value.trim() ? value.trim() : null
    } catch {
      return null
    }
  }
  let python = preferredPython() || findPython()
  if (!python) log('generate: 未找到可用的 Python 3（需要 markdown 库），首次生成前会再次探测')
  const validateScript = join(skillDir, 'scripts', 'validate_meeting.py')
  const renderScript = join(skillDir, 'scripts', 'render.py')

  const snapshot = job => ({
    id: job.id,
    status: job.status,
    stage: job.stage,
    message: job.message,
    error: job.error || null,
    startedAt: job.startedAt,
    updatedAt: job.updatedAt,
    finishedAt: job.finishedAt || null,
    model: job.model || 'auto',
    warnings: job.warnings || [],
    stats: job.stats || null,
  })

  const update = (job, stage, message) => {
    job.stage = stage
    job.message = message
    job.updatedAt = new Date().toISOString()
  }

  const askJson = async (prompt, model, effort) => {
    const reply = await llm.streamText(prompt, model || 'auto', {
      effort: effort || 'auto',
      timeoutMs: Number(process.env.DSH_RECORDING_MINUTES_LLM_TIMEOUT_MS) || 10 * 60 * 1000,
      label: 'recording-minutes',
      json: false,
    })
    if (!reply) {
      const error = new Error('没有可用的 AI 模型，或模型未返回内容。请先在 DeepSeek Harness 中配置模型后重试。')
      error.code = 'NO_LLM'
      throw error
    }
    const parsed = extractJsonObject(reply)
    if (!parsed) {
      const error = new Error('模型回复不是有效的 JSON 纪要结构，请重试。')
      error.code = 'BAD_JSON'
      error.raw = reply.slice(0, 1200)
      throw error
    }
    return parsed
  }

  const runJob = async (job, options) => {
    const root = paths.meetings
    const dir = meetingDirectory(root, job.id)
    const base = meetingMeta(dir, job.id)
    const captions = readCaptions(dir)
    const notes = readTextFile(join(dir, 'notes.md'))
    if (captions.length === 0 && !notes.trim()) {
      throw new Error('这场录音还没有转写文本或人工笔记，暂时无法生成纪要。请完成录音后重试。')
    }
    if (!python) python = preferredPython() || findPython()
    if (!python) {
      const error = new Error(
        '未找到可用的 Python 3 运行环境（需要 markdown 库），无法校验并生成 AI 纪要。请安装 Python 3 后执行“python -m pip install markdown”，或把环境变量 DSH_RECORDING_MINUTES_PYTHON 设为 python 可执行文件的完整路径后重试。',
      )
      error.code = 'NO_PYTHON'
      throw error
    }
    const durationSeconds = Math.max(
      1,
      Math.ceil(Number(base.durationSeconds) || 0),
      ...captions.map(item => Math.ceil(Number(item.t1) || 0)),
    )
    const context = {
      title: base.title,
      startedAt: base.startedAt,
      durationSeconds,
      captions,
      notes,
      language: options.language || 'auto',
      instructions: options.instructions || '',
      truncated: false,
    }
    update(job, 'draft', '正在通读逐字稿，提炼事实、观点与待确认事项…')
    const prompt = buildDraftPrompt(skill, context)
    log(`generate ${job.id}: prompt ${prompt.length} chars, ${captions.length} captions, model=${job.model || 'auto'}`)
    let raw = await askJson(prompt, options.model, options.effort)
    let meeting = normaliseMeeting(raw, context)
    const candidatePath = join(dir, `.meeting.candidate.${process.pid}.json`)
    const renderDir = join(dir, `.render-pending-${process.pid}-${Date.now()}`)
    let validation = null
    let candidateText = JSON.stringify(meeting, null, 2)
    const validate = async () => {
      writeFileSync(candidatePath, candidateText, 'utf8')
      let result
      try {
        result = await runProcess(python, [validateScript, candidatePath, '--strict', '--json'], { cwd: dir })
      } catch (cause) {
        const error = new Error(`无法启动 Python 纪要校验器：${cause?.message || cause}`)
        error.code = 'PYTHON_START_FAILED'
        throw error
      }
      const report = parseValidation(result.stdout)
      if (!report) {
        const stderr = String(result.stderr || '').replace(/\s+/g, ' ').trim()
        const stdout = String(result.stdout || '').replace(/\s+/g, ' ').trim()
        const detail = (stderr || stdout || '校验器没有任何输出').slice(-700)
        const error = new Error(`AI 纪要校验器未能运行（退出码 ${result.code ?? '未知'}）：${detail}`)
        error.code = 'VALIDATOR_FAILED'
        throw error
      }
      validation = report
      return validation
    }
    update(job, 'validate', '正在按 audio-meeting-minutes 技能校验结构、时间码与证据字段…')
    let report = await validate()
    if (!report.valid) {
      log(`generate ${job.id}: strict validation failed (${(report.errors || []).length} errors); requesting one repair`)
      update(job, 'repair', '正在修正纪要通过严格校验：' + (report.errors || []).slice(0, 2).join('；'))
      raw = await askJson(buildRepairPrompt(report.errors || [], candidateText), options.model, options.effort)
      meeting = normaliseMeeting(raw, context)
      candidateText = JSON.stringify(meeting, null, 2)
      report = await validate()
    }
    if (!report.valid) {
      const error = new Error('AI 纪要未通过技能严格校验：' + (report.errors || []).slice(0, 5).join('；'))
      error.validation = report
      throw error
    }
    if (lifecycle.disposed) throw new Error('插件已卸载，生成已取消。')

    update(job, 'render', '校验通过，正在渲染图文版 HTML 会议纪要…')
    mkdirSync(renderDir, { recursive: true })
    try {
      const rendered = await runProcess(
        python,
        [renderScript, candidatePath, '-o', renderDir, '--stem', 'summary', '--formats', 'md,html'],
        { cwd: dir, timeoutMs: 120000 },
      )
      const htmlPath = join(renderDir, 'summary.html')
      const mdPath = join(renderDir, 'summary.md')
      if (rendered.code !== 0 || !existsSync(htmlPath) || !existsSync(mdPath)) {
        throw new Error('纪要 HTML 渲染失败：' + (rendered.stderr || rendered.stdout || '渲染器未生成文件').slice(0, 1200))
      }
      const html = readFileSync(htmlPath, 'utf8')
      const md = readFileSync(mdPath, 'utf8')
      if (lifecycle.disposed) throw new Error('插件已卸载，生成已取消。')
      // Only publish after validation and rendering both succeeded.
      atomicWrite(join(dir, 'meeting.json'), candidateText)
      atomicWrite(join(dir, 'summary.html'), html)
      atomicWrite(join(dir, 'minutes.md'), md)
      atomicWrite(
        join(dir, 'meeting.validation.json'),
        JSON.stringify(
          {
            valid: true,
            errors: [],
            warnings: report.warnings || [],
            stats: report.stats || {},
            checkedAt: new Date().toISOString(),
            model: job.model || 'auto',
            python,
          },
          null,
          2,
        ),
      )
      job.warnings = report.warnings || []
      job.stats = report.stats || {}
    } finally {
      try {
        rmSync(renderDir, { recursive: true, force: true })
      } catch {}
      try {
        rmSync(candidatePath, { force: true })
      } catch {}
    }
  }

  const start = (id, options = {}) => {
    if (!existsMeeting(paths.meetings, id)) {
      const error = new Error('未找到该录音纪要')
      error.statusCode = 404
      throw error
    }
    const existing = jobs.get(id)
    if (existing && existing.status === 'running') {
      const error = new Error('这场录音的 AI 纪要正在生成，请稍候。')
      error.statusCode = 409
      error.job = snapshot(existing)
      throw error
    }
    const now = new Date().toISOString()
    const job = {
      id,
      status: 'running',
      stage: 'queued',
      message: '已加入生成队列…',
      error: null,
      startedAt: now,
      updatedAt: now,
      finishedAt: null,
      model: options.model || 'auto',
      warnings: [],
      stats: null,
      options: {
        model: typeof options.model === 'string' ? options.model : 'auto',
        effort: typeof options.effort === 'string' ? options.effort : 'auto',
        instructions: typeof options.instructions === 'string' ? options.instructions.slice(0, 4000) : '',
      },
    }
    jobs.set(id, job)
    void runJob(job, job.options)
      .then(() => {
        job.status = 'done'
        job.stage = 'done'
        job.message = 'AI 纪要已生成'
        job.finishedAt = new Date().toISOString()
        job.updatedAt = job.finishedAt
        log(`generate ${id}: done`)
      })
      .catch(error => {
        job.status = 'error'
        job.stage = 'error'
        job.error = String(error?.message || error)
        job.message = '生成失败'
        job.finishedAt = new Date().toISOString()
        job.updatedAt = job.finishedAt
        if (error?.raw) job.error += `（模型回复开头：${error.raw.slice(0, 200)}…）`
        log(`generate ${id}: failed — ${job.error}`)
      })
    return snapshot(job)
  }

  const getJob = id => {
    const job = jobs.get(id)
    return job ? snapshot(job) : null
  }

  return { start, getJob, _normaliseMeeting: normaliseMeeting, _extractJsonObject: extractJsonObject }
}
