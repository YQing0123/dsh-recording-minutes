/**
 * Same-origin API used by the 录音纪要 panel.
 *
 * One authenticated prefix route is registered with DSH's web server. All
 * persistent state is kept by the engine and the meeting store; this module
 * only validates input, exposes narrow read/write operations and proxies
 * recording controls to the loopback-only engine.
 */
import {
  closeSync,
  createReadStream,
  createWriteStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  readSync,
  renameSync,
  rmSync,
  statSync,
} from 'node:fs'
import { once } from 'node:events'
import { pipeline } from 'node:stream/promises'
import { spawn } from 'node:child_process'
import { basename, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import {
  atomicWrite,
  getMeetingDetail,
  isMeetingId,
  listMeetings,
  meetingDirectory,
  meetingMeta,
  setMeetingTitle,
  writeMeetingText,
} from './recording-store.js'
import { buildTranscriptExport, normalizeExportFormat } from './transcript-export.js'
import { buildMeetingExport } from './meeting-export.js'
import { readNoteImage, saveNoteImage } from './note-images.js'

// DSH 0.3 WebRoute paths are absolute pathnames without a trailing slash;
// a trailing slash only matches `/recording-minutes//...` under its matcher.
const API_PREFIX = '/recording-minutes'
// Summary pages opened from the desktop app cannot use dsh-app:// URLs: the
// Electron main process only sends absolute http(s) URLs to the system browser.
// A short-lived signed link lets that browser fetch just the rendered summary
// without a DSH session cookie, and expires on restart, timeout or replacement.
const PUBLIC_SUMMARY_PREFIX = '/recording-minutes-public'
const SUMMARY_LINK_TTL_MS = 12 * 60 * 60 * 1000
const JSON_BODY_LIMIT = 2 * 1024 * 1024
const TEXT_BODY_LIMIT = 6 * 1024 * 1024
const IMPORT_BODY_LIMIT = 1024 * 1024 * 1024
const IMPORT_EXTENSIONS = new Set([
  'wav',
  'flac',
  'mp3',
  'aac',
  'm4a',
  'mp4',
  'mov',
  'ogg',
  'oga',
  'opus',
  'wma',
  'aif',
  'aiff',
  'webm',
  'mkv',
])
const VENDOR_DIR = fileURLToPath(new URL('../vendor/', import.meta.url))
const VENDOR_ASSETS = new Set([
  'markdown-it.min.js',
  'markdown-it-footnote.min.js',
  'markdown-it-task-lists.min.js',
  'purify.min.js',
  'mermaid.min.js',
])

function sendJson(res, status, value) {
  const body = JSON.stringify(value)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(body)
}

function sendError(res, status, message, extra = {}) {
  sendJson(res, status, { error: message, ...extra })
}

function httpError(status, message) {
  const error = new Error(message)
  error.statusCode = status
  return error
}

async function readText(req, limit) {
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) {
      const error = httpError(413, '请求内容过大')
      error.code = 'E_TOO_LARGE'
      throw error
    }
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

async function readJsonBody(req, limit = JSON_BODY_LIMIT) {
  let text
  try {
    text = await readText(req, limit)
  } catch (error) {
    if (error.code === 'E_TOO_LARGE') throw error
    throw httpError(400, '请求内容无法读取')
  }
  if (!text.trim()) return {}
  try {
    const value = JSON.parse(text)
    if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('not an object')
    return value
  } catch {
    throw httpError(400, '请求内容不是合法的 JSON 对象')
  }
}

/** Resolve a Homebrew/system ffmpeg even when the desktop app has a minimal PATH. */
function ffmpegBinary() {
  for (const candidate of [
    process.env.FFMPEG_PATH,
    '/opt/homebrew/bin/ffmpeg',
    '/usr/local/bin/ffmpeg',
    '/usr/bin/ffmpeg',
  ]) {
    if (candidate && existsSync(candidate)) return candidate
  }
  return 'ffmpeg'
}

function runFFmpeg(input, output, timeoutMs = 30 * 60 * 1000) {
  return new Promise((resolve, reject) => {
    let child
    try {
      child = spawn(
        ffmpegBinary(),
        [
          '-hide_banner',
          '-loglevel',
          'error',
          '-nostdin',
          '-y',
          '-i',
          input,
          '-vn',
          '-ac',
          '1',
          '-ar',
          '16000',
          '-c:a',
          'pcm_s16le',
          '-f',
          'wav',
          output,
        ],
        { stdio: ['ignore', 'ignore', 'pipe'] },
      )
    } catch (error) {
      reject(error)
      return
    }
    let stderr = ''
    let settled = false
    const finish = (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (error) reject(error)
      else resolve()
    }
    const timer = setTimeout(() => {
      child.kill('SIGKILL')
      finish(Object.assign(new Error('音频转换超时'), { code: 'ETIMEDOUT' }))
    }, timeoutMs)
    if (typeof timer.unref === 'function') timer.unref()
    child.stderr.on('data', (chunk) => {
      stderr = `${stderr}${chunk}`.slice(-4000)
    })
    child.on('error', (error) => finish(error))
    child.on('close', (code) => {
      if (code === 0) return finish()
      finish(
        Object.assign(new Error(stderr.trim() || `ffmpeg 退出码 ${code}`), {
          code: 'E_FFMPEG',
          stderr,
        }),
      )
    })
  })
}

/** Stream one uploaded media file to disk with a hard byte ceiling. */
async function saveUpload(req, dest, limit) {
  const out = createWriteStream(dest, { flags: 'wx' })
  let size = 0
  const done = new Promise((resolve, reject) => {
    out.once('finish', resolve)
    out.once('error', reject)
  })
  try {
    for await (const chunk of req) {
      size += chunk.length
      if (size > limit) {
        const error = httpError(413, '音频文件过大，最大支持 1 GB')
        error.code = 'E_TOO_LARGE'
        throw error
      }
      if (!out.write(chunk)) await once(out, 'drain')
    }
    out.end()
    await done
    return size
  } catch (error) {
    out.destroy()
    try {
      await done
    } catch {}
    throw error
  }
}

/** Allocate a fresh YYYYMMDD-HHMMSS meeting directory for an imported file. */
function freshImportDir(root) {
  mkdirSync(root, { recursive: true })
  const pad = (value) => String(value).padStart(2, '0')
  const now = new Date()
  const day = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  for (let offset = 0; offset < 120; offset += 1) {
    const at = new Date(now.getTime() + offset * 1000)
    const id = `${day}-${pad(at.getHours())}${pad(at.getMinutes())}${pad(at.getSeconds())}`
    const dir = join(root, id)
    if (existsSync(dir)) continue
    try {
      mkdirSync(dir)
      return { dir, at }
    } catch (error) {
      if (error && error.code === 'EEXIST') continue
      throw error
    }
  }
  throw httpError(500, '无法创建导入记录，请稍后重试')
}

/** Read the duration of ffmpeg's mono 16-bit WAV without loading its audio data. */
function wavDurationSeconds(filePath) {
  let fd
  try {
    const fullSize = statSync(filePath).size
    const header = Buffer.alloc(Math.min(fullSize, 65536))
    fd = openSync(filePath, 'r')
    const read = readSync(fd, header, 0, header.length, 0)
    if (read < 44 || header.toString('ascii', 0, 4) !== 'RIFF' || header.toString('ascii', 8, 12) !== 'WAVE') return 0
    let offset = 12
    let byteRate = 0
    let dataSize = 0
    while (offset + 8 <= read) {
      const id = header.toString('ascii', offset, offset + 4)
      const size = header.readUInt32LE(offset + 4)
      if (id === 'fmt ' && offset + 16 <= read) byteRate = header.readUInt32LE(offset + 16)
      if (id === 'data') {
        dataSize = size > 0 && size <= fullSize - offset - 8 ? size : fullSize - offset - 8
        break
      }
      offset += 8 + size + (size % 2)
    }
    if (!byteRate || !dataSize) return 0
    return Math.round((dataSize / byteRate) * 1000) / 1000
  } catch {
    return 0
  } finally {
    if (fd !== undefined) {
      try {
        closeSync(fd)
      } catch {}
    }
  }
}

function importedTitle(originalName, extension) {
  const stem = originalName.slice(0, Math.max(0, originalName.length - extension.length - 1))
  const clean = stem.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
  const chars = Array.from(clean || '导入音频')
  return chars.length > 120 ? `${chars.slice(0, 119).join('')}…` : chars.join('')
}

/** Engine error codes → concise Chinese messages for the panel. */
function engineErrorMessage(code, status) {
  const map = {
    busy: '模型正在下载，请等待当前下载完成',
    'models-missing': '请先下载语音识别模型',
    'nothing-to-download': '所需模型已经安装完成',
    'unknown-asr-model': '未知的识别模型',
    'builtin-model': '内置模型不可移除',
    'model-in-use': '请先切换到其他模型，再移除这个模型',
    'diarization-model-missing': '请先下载说话人识别模型',
    'meeting-recording': '录音进行中，暂时不能执行该操作',
    'no-audio': '该录音没有可用的音频文件',
    'no-such-meeting': '未找到该录音',
    'no-meeting': '未找到录音',
    'already-diarizing': '正在识别讲话人，请稍候',
    'already-refining': '后台正在优化转写，请稍候',
    'already-recutting': '后台正在重新切分录音，请稍候',
    'asr-finalizing': '正在写入最后一句转写，请稍候再试',
    'meeting-busy': '该录音正在进行其他后台任务，请稍候',
    'nothing-to-delete': '请选择要删除的录音纪要',
    'stop the meeting first': '录音进行中，请先结束并保存录音，再删除纪要',
    'stop the re-cut first': '正在处理录音，请稍候再删除',
    'stop the speaker separation first': '正在识别讲话人，请稍候再删除',
    'stop the refinement first': '正在优化转写，请稍候再删除',
    'voiceprints-unavailable': '本机说话人声纹模型尚未就绪，暂时无法记住声音',
    'not-enough-speech': '这位讲话人的清晰语音还不够，暂时无法记住声纹',
    'name-missing': '请先填写讲话人姓名',
    'bad-source': '无效的录音来源',
    'bad-speaker': '无效的讲话人',
    'no-such-caption': '这段逐字稿已不存在，请刷新后再试',
    'caption-not-final': '这段文字还在识别中，请等这句结束后再编辑',
    'empty-caption-text': '逐字稿内容不能为空',
    'caption-text-too-long': '这段文字太长了，请拆分后保存',
    'voiceprints-busy': '正在处理其他声音任务，请稍候再试',
    'template-limit': '这位讲话人的声纹模板已达上限',
    'ambiguous-profile': '已有同名的声纹档案，暂不能自动记住',
    'no-such-profile': '声纹档案不存在',
    'import-busy': '正在导入其他音频，请稍候',
    'no-speech': '没有识别到清晰的语音内容',
    'bad-audio-format': '音频格式不受支持，请转换成 WAV、FLAC、MP3 或 AAC 后重试',
    'import-failed': '音频导入识别失败，请稍后重试',
    'failed': '声音处理失败，请稍后再试',
  }
  if (typeof code === 'string' && map[code]) return map[code]
  if (typeof code === 'string' && code.length > 0 && code.length < 120) return code
  return `语音引擎请求失败（${status}）`
}

export function createRecordingApi({ ctx, client, paths, token, port, log = () => {}, generator, lifecycle = { disposed: false } }) {
  const autoDiarizeTokens = new Map()
  const summaryLinkSecret = randomBytes(32)

  function summarySignature(id, mtimeMs, expires) {
    return createHmac('sha256', summaryLinkSecret)
      .update(`${id}\n${mtimeMs}\n${expires}`)
      .digest('base64url')
  }

  /** Absolute http(s) link for the system browser, or null when no origin exists. */
  function summaryOpenUrl(id) {
    try {
      const file = join(meetingDirectory(paths.meetings, id), 'summary.html')
      const mtimeMs = statSync(file).mtimeMs
      const expires = Date.now() + SUMMARY_LINK_TTL_MS
      const sig = summarySignature(id, mtimeMs, expires)
      const origin = ctx.webServer.getOrigin()
      return `${origin}${PUBLIC_SUMMARY_PREFIX}/meeting/${encodeURIComponent(id)}/summary.html?expires=${expires}&sig=${encodeURIComponent(sig)}`
    } catch {
      return null
    }
  }

  async function engineRequest(path, { method = 'GET', body, timeoutMs = 30000 } = {}) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    try {
      const response = await fetch(`http://127.0.0.1:${port}${path}`, {
        method,
        headers: {
          authorization: `Bearer ${token}`,
          ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
      })
      let payload = null
      try {
        payload = await response.json()
      } catch {}
      if (!response.ok) {
        const code = payload && (payload.error || payload.message)
        throw httpError(response.status, engineErrorMessage(code, response.status))
      }
      return payload
    } catch (error) {
      if (error.statusCode) throw error
      if (error.name === 'AbortError') throw httpError(504, '语音引擎响应超时，请稍后重试')
      throw httpError(503, '语音引擎尚未就绪，请稍后重试')
    } finally {
      clearTimeout(timer)
    }
  }

  async function overview() {
    const state = await client.status()
    const meetings = listMeetings(paths.meetings)
    const activeId =
      state && state.status === 'recording' && typeof state.dir === 'string' ? basename(state.dir) : null
    return {
      state,
      activeId,
      meetings,
      llmRoutes: Array.isArray(state.llmRoutes) ? state.llmRoutes : [],
      jobs: {},
      serverTime: new Date().toISOString(),
    }
  }

  async function detail(id) {
    const value = getMeetingDetail(paths.meetings, id)
    const state = await client.status()
    const activeId = state && state.status === 'recording' && typeof state.dir === 'string' ? basename(state.dir) : null
    const diarizeId = state && typeof state.diarizeDir === 'string' ? basename(state.diarizeDir) : null
    const importJob = state && state.importJob && typeof state.importJob === 'object' ? state.importJob : null
    return {
      ...value,
      summaryOpenUrl: summaryOpenUrl(id),
      isRecording: activeId === id,
      isImporting: Boolean(importJob && importJob.active && importJob.meetingId === id),
      importJob: importJob && importJob.meetingId === id ? importJob : null,
      job: generator.getJob(id),
      engine: {
        status: state.status,
        models: state.models || null,
        diarizing: state.diarizing === true && diarizeId === id,
        diarizingAny: state.diarizing === true,
        diarizeProgress: state.diarizeProgress || null,
        diarization: state.diarization || null,
      },
    }
  }

  /**
   * Receive one local audio upload, convert it to the same mono 16 kHz WAV a
   * recording produces, create its meeting record and start transcription in
   * the engine. All later features see an ordinary saved meeting.
   */
  async function importAudioUpload(req, rawName) {
    const state = await client.status()
    if (state.status === 'recording') throw httpError(409, '录音进行中，请先结束录音再导入音频')
    if (state.importJob && state.importJob.active) throw httpError(409, '正在导入其他音频，请稍候')
    if (!state.models || state.models.core !== true) throw httpError(400, '请先下载语音识别模型')

    const cleanName = basename(String(rawName || '').replace(/\\/g, '/'))
      .replace(/[\u0000-\u001f]/g, '')
      .trim()
    const extension = extname(cleanName).slice(1).toLowerCase()
    if (!cleanName || !IMPORT_EXTENSIONS.has(extension)) {
      throw httpError(415, '仅支持导入 WAV、FLAC、MP3、AAC、M4A 等常见音频格式')
    }
    const declared = Number(req.headers['content-length'] || 0)
    if (Number.isFinite(declared) && declared > IMPORT_BODY_LIMIT) {
      throw httpError(413, '音频文件过大，最大支持 1 GB')
    }

    const tmpRoot = join(paths.dataRoot, 'imports')
    mkdirSync(tmpRoot, { recursive: true })
    const stage = mkdtempSync(join(tmpRoot, 'upload-'))
    let createdDir = null
    try {
      const inputPath = join(stage, `source.${extension}`)
      const wavPath = join(stage, 'audio.wav')
      const received = await saveUpload(req, inputPath, IMPORT_BODY_LIMIT)
      if (received === 0) throw httpError(400, '没有收到音频文件内容')
      try {
        await runFFmpeg(inputPath, wavPath)
      } catch (error) {
        if (error && error.code === 'ENOENT') {
          throw httpError(500, '未找到 ffmpeg，无法转换音频，请先安装 ffmpeg 后重试')
        }
        if (error && error.code === 'ETIMEDOUT') throw httpError(504, '音频转换超时，请分割文件后重试')
        log(`[import] ffmpeg failed: ${String(error && (error.stderr || error.message)).trim().slice(-600)}`)
        throw httpError(400, '音频文件无法解码，请确认格式正确且文件完整')
      }
      if (!existsSync(wavPath) || statSync(wavPath).size <= 44) {
        throw httpError(400, '音频文件没有可用的音轨')
      }
      const created = freshImportDir(paths.meetings)
      createdDir = created.dir
      renameSync(wavPath, join(createdDir, 'audio.wav'))
      const durationSeconds = wavDurationSeconds(join(createdDir, 'audio.wav'))
      const now = new Date().toISOString()
      const originalName = cleanName.slice(0, 200)
      atomicWrite(
        join(createdDir, 'meta.json'),
        JSON.stringify(
          {
            startedAt: created.at.toISOString(),
            durationSeconds,
            captions: 0,
            language: 'auto',
            source: 'import',
            originalName,
            importedAt: now,
          },
          null,
          2,
        ),
      )
      atomicWrite(
        join(createdDir, 'recording-meta.json'),
        JSON.stringify({ title: importedTitle(originalName, extension), updatedAt: now }, null, 2),
      )
      const meetingId = basename(createdDir)
      void engineRequest('/import/transcribe', {
        method: 'POST',
        body: { id: meetingId },
        timeoutMs: 4 * 60 * 60 * 1000,
      }).catch((error) => {
        log(`[import] transcription failed for ${meetingId}: ${error.message}`)
      })
      return { meetingId, started: true }
    } catch (error) {
      if (createdDir) {
        try {
          rmSync(createdDir, { recursive: true, force: true })
        } catch {}
      }
      throw error
    } finally {
      rmSync(stage, { recursive: true, force: true })
    }
  }

  /** After a stop, try speaker separation when the local model is ready. */
  function scheduleAutoDiarize(id, attempt = 0) {
    if (!id || lifecycle.disposed) return
    if (autoDiarizeTokens.has(id)) clearTimeout(autoDiarizeTokens.get(id))
    if (attempt > 20) {
      autoDiarizeTokens.delete(id)
      return
    }
    const tokenId = setTimeout(async () => {
      autoDiarizeTokens.delete(id)
      if (lifecycle.disposed) return
      try {
        const state = await client.status()
        if (state.status === 'recording') return
        if (state.diarizing || state.recutting || state.refining) {
          scheduleAutoDiarize(id, attempt + 1)
          return
        }
        if (!state.models || !state.models.diarization) return
        await engineRequest('/diarize', { method: 'POST', body: { id } })
        log(`auto diarize started for ${id}`)
      } catch (error) {
        if (error.statusCode === 409) scheduleAutoDiarize(id, attempt + 1)
        else if (error.statusCode >= 500) log(`auto diarize unavailable for ${id}: ${error.message}`)
      }
    }, attempt === 0 ? 650 : 1500)
    if (typeof tokenId.unref === 'function') tokenId.unref()
    autoDiarizeTokens.set(id, tokenId)
  }

  async function startRecording(body) {
    const mic = body.mic !== false
    const systemAudio = body.systemAudio === true
    if (!mic && !systemAudio) throw httpError(400, '请至少打开“系统声音”或“麦克风”中的一项')
    const state = await client.status()
    if (state.status === 'recording') throw httpError(409, '当前已有录音正在进行')
    if (!state.models || !state.models.core) throw httpError(400, '首次使用前，请先下载本地语音识别模型')
    if (systemAudio && (!state.support || state.support.systemAudio !== true)) {
      throw httpError(400, '当前设备暂不支持系统声音录制，请关闭“系统声音”后使用麦克风')
    }
    // The engine starts/stops its system-audio helper from this setting.
    await engineRequest('/settings', { method: 'POST', body: { remoteMeeting: systemAudio } })
    const started = await engineRequest('/start', { method: 'POST', body: {} })
    return { ...started, state: await client.status() }
  }

  async function stopRecording(body) {
    const before = await client.status()
    if (before.status === 'offline') throw httpError(503, '无法连接录音服务，未能确认录音已保存')
    if (body.startedAt && body.startedAt !== before.startedAt) throw httpError(409, '录音已切换，请刷新后再试')
    const id = before && typeof before.dir === 'string' ? basename(before.dir) : null
    // Live labels replace the offline pass only when at least one caption was
    // actually labelled. A very short or silent recording leaves the live
    // clusterer active but empty — let the post-stop diarizer try in that case.
    const hasLiveSpeakers =
      before &&
      before.status === 'recording' &&
      before.liveSpeakersActive === true &&
      Number(before.speakers || 0) > 0
    const query = new URLSearchParams({ startedAt: String(before.startedAt || ''), reason: String(body.reason || 'manual') })
    const result = await engineRequest(`/stop?${query}`, { method: 'POST', body: {} })
    // Live labels are already the meeting's speaker track. Re-clustering
    // right after stop would change numbers and can drop names assigned live,
    // so the accuracy-first offline pass stays a manual "重新识别" action here.
    if (id && before.status === 'recording' && !hasLiveSpeakers) scheduleAutoDiarize(id)
    return result
  }

  function serveAudio(req, res, id, asDownload = false) {
    const file = join(meetingDirectory(paths.meetings, id), 'audio.wav')
    let stat
    try {
      stat = statSync(file)
    } catch {
      return sendError(res, 404, '该录音没有可播放的音频文件')
    }
    const total = stat.size
    const range = req.headers.range
    let start = 0
    let end = total - 1
    let status = 200
    const headers = {
      'content-type': 'audio/wav',
      'accept-ranges': 'bytes',
      'cache-control': 'no-store',
      'content-disposition': `${asDownload ? 'attachment' : 'inline'}; filename="${id}.wav"`,
    }
    if (typeof range === 'string' && range.startsWith('bytes=')) {
      const [from, to] = range.slice(6).split('-')
      if (from === '' && to !== '') {
        const suffix = Number(to)
        if (Number.isFinite(suffix) && suffix > 0) start = Math.max(0, total - suffix)
      } else if (from !== '') {
        start = Number(from)
        if (to !== '') end = Math.min(total - 1, Number(to))
      }
      if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= total) {
        res.writeHead(416, { 'content-range': `bytes */${total}`, 'content-type': 'application/json; charset=utf-8' })
        return res.end(JSON.stringify({ error: '无效的音频范围' }))
      }
      status = 206
      headers['content-range'] = `bytes ${start}-${end}/${total}`
    }
    headers['content-length'] = String(end - start + 1)
    res.writeHead(status, headers)
    if (req.method === 'HEAD') return res.end()
    const stream = createReadStream(file, { start, end })
    stream.on('error', () => res.destroy())
    stream.pipe(res)
  }

  function serveSummary(req, res, id, audioQuery = '') {
    const dir = meetingDirectory(paths.meetings, id)
    const file = join(dir, 'summary.html')
    let html
    try {
      html = readFileSync(file, 'utf8')
    } catch {
      return sendError(res, 404, '尚未生成 AI 纪要 HTML')
    }
    // The independent HTML keeps its audio player next to the page. An
    // authenticated iframe resolves `audio.wav` to the same-origin API; a
    // system-browser tab resolves it under the public prefix, so give that
    // one URL the same short-lived signature as the HTML instead of exposing
    // the recording without a token.
    if (audioQuery) {
      const escaped = audioQuery.replace(/&/g, '&amp;')
      html = html.replace(/(\bsrc\s*=\s*)["']audio\.wav["']/g, `$1"audio.wav${escaped}"`)
    }
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'SAMEORIGIN',
    })
    res.end(req.method === 'HEAD' ? undefined : html)
  }

  function serveVendor(req, res, file, root = VENDOR_DIR) {
    let body
    try {
      body = readFileSync(join(root, file))
    } catch {
      return sendError(res, 404, '资源不存在')
    }
    res.writeHead(200, {
      'content-type': 'application/javascript; charset=utf-8',
      'content-length': String(body.length),
      'cache-control': root === VENDOR_DIR ? 'public, max-age=86400' : 'no-cache',
      'x-content-type-options': 'nosniff',
    })
    res.end(req.method === 'HEAD' ? undefined : body)
  }

  async function handle(req, res) {
    const url = new URL(String(req.url || '/'), 'http://localhost')
    const path = url.pathname.startsWith(`${API_PREFIX}/`)
      ? url.pathname.slice(API_PREFIX.length)
      : url.pathname === API_PREFIX
        ? '/'
        : url.pathname
    const method = req.method || 'GET'

    if (path === '/capture-worklet.js' && (method === 'GET' || method === 'HEAD')) {
      return serveVendor(req, res, 'capture-worklet.js', fileURLToPath(new URL('../src/', import.meta.url)))
    }
    const vendorRoute = /^\/vendor\/([a-z0-9.-]+)$/.exec(path)
    if (vendorRoute && (method === 'GET' || method === 'HEAD')) {
      if (!VENDOR_ASSETS.has(vendorRoute[1])) return sendError(res, 404, '资源不存在')
      return serveVendor(req, res, vendorRoute[1])
    }
    if (path === '/token' && (method === 'GET' || method === 'HEAD')) {
      return sendJson(res, 200, { token, port })
    }
    if (path === '/api/overview' && (method === 'GET' || method === 'HEAD')) {
      return sendJson(res, 200, await overview())
    }
    if (path === '/api/import/audio' && method === 'POST') {
      return sendJson(res, 202, await importAudioUpload(req, url.searchParams.get('name')))
    }
    if (path === '/api/start' && method === 'POST') {
      const body = await readJsonBody(req)
      return sendJson(res, 200, await startRecording(body))
    }
    if (path === '/api/system-audio' && method === 'POST') {
      const body = await readJsonBody(req)
      const status = await client.status()
      if (status.status !== 'recording') throw httpError(409, '当前没有正在进行的录音')
      const enabled = body.enabled === true
      if (enabled && (!status.support || status.support.systemAudio !== true)) {
        throw httpError(400, '当前设备暂不支持系统声音录制，请继续使用麦克风')
      }
      // The engine owns the macOS helper process. Turning the setting on starts
      // the helper; turning it off stops it. The page waits for remoteAudio to
      // become ready and then attaches its WebSocket.
      await engineRequest('/settings', { method: 'POST', body: { remoteMeeting: enabled } })
      return sendJson(res, 200, { state: await client.status() })
    }
    if (path === '/api/pause' && method === 'POST') {
      const result = await engineRequest('/pause', { method: 'POST', body: {} })
      return sendJson(res, 200, { ...result, state: await client.status() })
    }
    if (path === '/api/resume' && method === 'POST') {
      const result = await engineRequest('/resume', { method: 'POST', body: {} })
      return sendJson(res, 200, { ...result, state: await client.status() })
    }
    if (path === '/api/control-visibility' && method === 'POST') {
      const body = await readJsonBody(req)
      if (typeof body.visible !== 'boolean') throw httpError(400, '缺少悬浮控制条可见状态')
      const result = await engineRequest('/control-visibility', { method: 'POST', body: { visible: body.visible } })
      return sendJson(res, 200, result)
    }
    if (path === '/api/control-hide' && method === 'POST') {
      const body = await readJsonBody(req)
      if (body.scope !== 'meeting' && body.scope !== 'always') throw httpError(400, '无效的悬浮控制条隐藏范围')
      const result = await engineRequest('/control-hide', { method: 'POST', body: { scope: body.scope } })
      return sendJson(res, 200, result)
    }
    if (path === '/api/stop' && method === 'POST') {
      const result = await stopRecording(await readJsonBody(req))
      return sendJson(res, 200, { ...result, state: await client.status() })
    }
    if (path === '/api/models/download' && method === 'POST') {
      const body = await readJsonBody(req)
      const result = await engineRequest('/models/download', {
        method: 'POST',
        body: {
          core: body.core !== false,
          diarization: body.diarization === true,
        },
      })
      return sendJson(res, 202, result)
    }
    if (path === '/api/models/asr/download' && method === 'POST') {
      const body = await readJsonBody(req)
      const result = await engineRequest('/models/asr/download', {
        method: 'POST',
        body: { id: String(body.id || '') },
      })
      return sendJson(res, 202, result)
    }
    if (path === '/api/models/asr/remove' && method === 'POST') {
      const body = await readJsonBody(req)
      const result = await engineRequest('/models/asr/remove', {
        method: 'POST',
        body: { id: String(body.id || '') },
      })
      return sendJson(res, 200, result)
    }
    if (path === '/api/bootstrap/state' && (method === 'GET' || method === 'HEAD')) {
      return sendJson(res, 200, await engineRequest('/bootstrap/state'))
    }
    if (path === '/api/bootstrap/probe' && method === 'POST') {
      return sendJson(res, 200, await engineRequest('/bootstrap/probe', { method: 'POST', body: {}, timeoutMs: 30000 }))
    }
    if (path === '/api/bootstrap/source' && method === 'POST') {
      const body = await readJsonBody(req)
      return sendJson(res, 200, await engineRequest('/bootstrap/source', {
        method: 'POST',
        body: { preference: String(body.preference || 'auto') },
      }))
    }
    if (path === '/api/bootstrap/python/install' && method === 'POST') {
      return sendJson(res, 202, await engineRequest('/bootstrap/python/install', { method: 'POST', body: {} }))
    }
    if (path === '/api/settings' && (method === 'GET' || method === 'HEAD')) {
      return sendJson(res, 200, { settings: await engineRequest('/settings') })
    }
    if (path === '/api/settings' && (method === 'POST' || method === 'PATCH')) {
      const patch = await readJsonBody(req)
      // The engine owns validation, persistence and the side-effects of live
      // overlay / capture settings, so the host only adds session auth here.
      const settings = await engineRequest('/settings', { method: 'POST', body: patch })
      return sendJson(res, 200, { settings })
    }
    if (path === '/api/generate' && method === 'POST') {
      const body = await readJsonBody(req)
      const id = String(body.id || '')
      const has = key => Object.prototype.hasOwnProperty.call(body, key)
      const defaults =
        !has('model') || !has('effort') || !has('instructions') || !has('language')
          ? await engineRequest('/settings')
          : null
      const job = generator.start(id, {
        model: has('model') ? String(body.model || 'auto') : defaults?.minutesModel || 'auto',
        effort: has('effort') ? String(body.effort || 'auto') : defaults?.minutesEffort || 'auto',
        language: has('language') ? String(body.language || 'auto') : defaults?.minutesLanguage || 'auto',
        instructions: has('instructions')
          ? typeof body.instructions === 'string'
            ? body.instructions
            : ''
          : defaults?.minutesPrompt || '',
      })
      return sendJson(res, 202, { job })
    }
    if (path === '/api/generate/status' && method === 'GET') {
      const id = String(url.searchParams.get('id') || '')
      const job = generator.getJob(id)
      if (!job) return sendJson(res, 200, { job: null })
      return sendJson(res, 200, { job })
    }
    if (path === '/api/meetings/delete' && method === 'POST') {
      const body = await readJsonBody(req)
      const raw = Array.isArray(body.ids) ? body.ids : []
      const ids = [...new Set(raw.map(value => (typeof value === 'string' ? value.trim() : '')).filter(Boolean))]
      if (ids.length === 0) throw httpError(400, '请选择要删除的录音纪要')
      if (ids.length > 100) throw httpError(400, '一次最多删除 100 条录音纪要')
      if (ids.some(id => !isMeetingId(id))) throw httpError(400, '无效的录音纪要编号')
      const state = await client.status()
      if (state.status === 'recording') {
        throw httpError(409, '录音进行中，请先结束并保存录音，再删除纪要')
      }
      for (const id of ids) {
        if (generator.getJob(id)?.status === 'running') {
          throw httpError(409, '这篇录音的 AI 纪要正在生成，请稍候再删除')
        }
      }
      const result = await engineRequest('/meetings/delete', { method: 'POST', body: { ids } })
      const deleted = Array.isArray(result.deleted) ? result.deleted : []
      for (const id of deleted) {
        const timer = autoDiarizeTokens.get(id)
        if (timer) clearTimeout(timer)
        autoDiarizeTokens.delete(id)
      }
      if (deleted.length === 0) throw httpError(500, '删除失败，请刷新列表后重试')
      return sendJson(res, 200, result)
    }

    const assignRoute = /^\/api\/meetings\/([^/]+)\/speaker\/assign$/.exec(path)
    if (assignRoute && method === 'POST') {
      const id = decodeURIComponent(assignRoute[1])
      meetingDirectory(paths.meetings, id)
      const body = await readJsonBody(req)
      if (body.captionId == null || body.captionId === '') throw httpError(400, '缺少要标记的逐字稿片段')
      if (body.speaker !== 'new') {
        const number = Number(body.speaker)
        if (!Number.isInteger(number) || number < 1 || number > 99) throw httpError(400, '请选择要指定的讲话人')
      }
      const name = typeof body.name === 'string' ? body.name.trim() : ''
      await engineRequest('/speakers/assign', {
        method: 'POST',
        body: { id, captionId: body.captionId, speaker: body.speaker },
      })
      let updated = await detail(id)
      const assigned = (updated.captions || []).find(item => item && String(item.id) === String(body.captionId))
      if (!assigned || assigned.speaker == null) {
        throw httpError(409, '这段发言还没有成功指定讲话人，请刷新后再试')
      }
      if (name) {
        const renamed = await engineRequest('/speakers/rename', {
          method: 'POST',
          body: { id, source: assigned.source ?? null, speaker: assigned.speaker, name },
        })
        if (renamed && typeof renamed === 'object') updated = await detail(id)
      }
      return sendJson(res, 200, {
        ok: true,
        captionId: body.captionId,
        speaker: assigned.speaker,
        source: assigned.source ?? null,
        name: name || assigned.speakerName || '',
      })
    }

    if (path === '/api/voiceprints' && (method === 'GET' || method === 'HEAD')) {
      return sendJson(res, 200, await engineRequest('/voiceprints'))
    }

    // These attachments deliberately never appear on the public summary route.
    const imageRoute = /^\/api\/meetings\/(\d{8}-\d{6})\/note-images(?:\/([a-f0-9]{24}\.png))?$/.exec(path)
    if (imageRoute && !imageRoute[2] && method === 'POST') {
      return sendJson(res, 201, await saveNoteImage(paths.meetings, imageRoute[1], req))
    }
    if (imageRoute && imageRoute[2] && (method === 'GET' || method === 'HEAD')) {
      const data = await readNoteImage(paths.meetings, imageRoute[1], imageRoute[2])
      res.writeHead(200, {
        'content-type': 'image/png',
        'content-length': data.length,
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'cross-origin-resource-policy': 'same-origin',
      })
      return res.end(method === 'HEAD' ? undefined : data)
    }

    const exportRoute = /^\/api\/meetings\/([^/]+)\/export$/.exec(path)
    if (exportRoute && (method === 'GET' || method === 'HEAD')) {
      const id = decodeURIComponent(exportRoute[1])
      meetingDirectory(paths.meetings, id)
      const requested = url.searchParams.get('format')
      const meetingExport = ['summary', 'minutes', 'zip'].includes(requested)
      const format = meetingExport ? requested : normalizeExportFormat(requested)
      if (!format) throw httpError(400, '不支持此导出格式')
      const data = await detail(id)
      if (data.isRecording || data.isImporting) throw httpError(409, '请等录音或导入结束后再导出')
      if (meetingExport && data.job?.status === 'running') throw httpError(409, 'AI 总结正在生成，请完成后再导出')
      const result = meetingExport ? buildMeetingExport(paths.meetings, data, format) : buildTranscriptExport(data, format)
      const length = result.length ?? result.body.length
      // The browser downloads the real ZIP directly. A small preflight can
      // surface errors without constructing a multi-hour Blob in the panel.
      if (format === 'zip' && method === 'GET' && url.searchParams.get('check') === '1') {
        result.stream.destroy()
        return sendJson(res, 200, { filename: result.filename, length, missing: result.missing })
      }
      const ext = extname(result.filename)
      res.writeHead(200, {
        'content-type': result.contentType,
        'content-length': length,
        'content-disposition': `attachment; filename="${meetingExport ? 'meeting' : 'transcript'}-${id}${ext}"; filename*=UTF-8''${encodeURIComponent(result.filename)}`,
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      })
      if (method === 'HEAD') {
        result.stream?.destroy()
        return res.end()
      }
      if (result.stream) return pipeline(result.stream, res)
      return res.end(result.body)
    }

    const learnRoute = /^\/api\/meetings\/([^/]+)\/voiceprint\/learn$/.exec(path)
    if (learnRoute && method === 'POST') {
      const id = decodeURIComponent(learnRoute[1])
      meetingDirectory(paths.meetings, id)
      const body = await readJsonBody(req)
      const name = typeof body.name === 'string' ? body.name.trim() : ''
      if (!name) throw httpError(400, '请先填写讲话人姓名')
      const result = await engineRequest('/voiceprints/learn', {
        method: 'POST',
        timeoutMs: 120000,
        body: {
          id,
          source: body.source ?? null,
          speaker: body.speaker,
          name,
          ...(body.profileId ? { profileId: String(body.profileId) } : {}),
          ...(body.replaceTemplateId ? { replaceTemplateId: String(body.replaceTemplateId) } : {}),
        },
      })
      return sendJson(res, 200, result)
    }

    const route = /^\/api\/meetings\/([^/]+)(?:\/([^/]+))?$/.exec(path)
    if (route) {
      const id = decodeURIComponent(route[1])
      const sub = route[2] || ''
      const dir = meetingDirectory(paths.meetings, id)
      if (!sub && (method === 'GET' || method === 'HEAD')) return sendJson(res, 200, await detail(id))
      if ((sub === 'audio' || sub === 'audio.wav') && (method === 'GET' || method === 'HEAD')) {
        return serveAudio(req, res, id, url.searchParams.get('download') === '1')
      }
      if (sub === 'summary.html' && (method === 'GET' || method === 'HEAD')) return serveSummary(req, res, id)
      if (sub === 'file' && method === 'PUT') {
        const body = await readJsonBody(req, TEXT_BODY_LIMIT)
        const saved = writeMeetingText(paths.meetings, id, String(body.name || ''), body.content)
        return sendJson(res, 200, { saved })
      }
      if (sub === 'meta' && method === 'PATCH') {
        const body = await readJsonBody(req)
        const title = setMeetingTitle(paths.meetings, id, body.title)
        return sendJson(res, 200, { title, meta: meetingMeta(dir, id) })
      }
      if (sub === 'caption' && method === 'POST') {
        const body = await readJsonBody(req)
        const result = await engineRequest('/captions/update', {
          method: 'POST',
          body: { id, captionId: body.captionId, text: typeof body.text === 'string' ? body.text : '' },
        })
        return sendJson(res, 200, result)
      }
      if (sub === 'speaker' && method === 'POST') {
        const body = await readJsonBody(req)
        const result = await engineRequest('/speakers/rename', {
          method: 'POST',
          body: {
            id,
            source: body.source ?? null,
            speaker: body.speaker,
            name: typeof body.name === 'string' ? body.name : '',
          },
        })
        return sendJson(res, 200, { ...result, detail: await detail(id) })
      }
      if (sub === 'diarize' && method === 'POST') {
        const result = await engineRequest('/diarize', { method: 'POST', body: { id } })
        return sendJson(res, 202, { ...result, ok: true })
      }
      if (sub === 'generate' && method === 'GET') {
        const job = generator.getJob(id)
        return sendJson(res, 200, { job })
      }
    }

    return sendError(res, 404, '接口不存在')
  }

  /** Serve one summary HTML and its audio through a short-lived signed URL. */
  function handlePublicSummary(req, res) {
    const method = req.method || 'GET'
    if (method !== 'GET' && method !== 'HEAD') return sendError(res, 405, '仅支持读取摘要')
    const url = new URL(String(req.url || '/'), 'http://localhost')
    const route = /^\/recording-minutes-public\/meeting\/([^/]+)\/(summary\.html|audio\.wav)$/.exec(url.pathname)
    let id = ''
    let resource = ''
    try {
      id = decodeURIComponent(route ? route[1] : '')
      resource = route ? route[2] : ''
    } catch {}
    if (!route || !isMeetingId(id)) return sendError(res, 404, '摘要不存在')
    const expires = Number(url.searchParams.get('expires'))
    const supplied = String(url.searchParams.get('sig') || '')
    let mtimeMs = 0
    try {
      mtimeMs = statSync(join(meetingDirectory(paths.meetings, id), 'summary.html')).mtimeMs
    } catch {
      return sendError(res, 404, '摘要不存在')
    }
    const expected = summarySignature(id, mtimeMs, expires)
    const a = Buffer.from(supplied)
    const b = Buffer.from(expected)
    if (
      !Number.isFinite(expires) ||
      expires < Date.now() ||
      a.length !== b.length ||
      !timingSafeEqual(a, b)
    ) {
      return sendError(res, 403, '摘要链接已失效，请回到录音纪要重新打开')
    }
    if (resource === 'audio.wav') return serveAudio(req, res, id, false)
    const audioQuery = `?expires=${encodeURIComponent(String(expires))}&sig=${encodeURIComponent(supplied)}`
    return serveSummary(req, res, id, audioQuery)
  }

  ctx.effect(() => {
    return ctx.webServer.register({
      kind: 'prefix',
      path: API_PREFIX,
      auth: 'required',
      handler: async (req, res) => {
        if (methodAllowed(req.method)) {
          res.setHeader('cache-control', 'no-store')
        }
        try {
          await handle(req, res)
        } catch (error) {
          if (res.headersSent) {
            res.destroy?.()
            return
          }
          const status = Number.isInteger(error?.statusCode) && error.statusCode >= 400 && error.statusCode < 600 ? error.statusCode : 500
          if (status >= 500) log(`api ${req.method} ${req.url} failed: ${error?.stack || error}`)
          sendError(res, status, error?.message || '服务器内部错误', error?.job ? { job: error.job } : {})
        }
      },
    })
  }, 'recording-minutes: panel API')

  ctx.effect(() => {
    return ctx.webServer.register({
      kind: 'prefix',
      path: PUBLIC_SUMMARY_PREFIX,
      auth: 'anonymous',
      handler: async (req, res) => {
        try {
          await handlePublicSummary(req, res)
        } catch (error) {
          if (res.headersSent) {
            res.destroy?.()
            return
          }
          log(`public summary ${req.method} ${req.url} failed: ${error?.stack || error}`)
          sendError(res, 500, '摘要暂时无法打开')
        }
      },
    })
  }, 'recording-minutes: signed summary links')

  ctx.effect(
    () => () => {
      for (const timer of autoDiarizeTokens.values()) clearTimeout(timer)
      autoDiarizeTokens.clear()
    },
    'recording-minutes: background timers',
  )

  return { overview, detail, scheduleAutoDiarize }
}

function methodAllowed(method) {
  return ['GET', 'HEAD', 'POST', 'PUT', 'PATCH'].includes(String(method || '').toUpperCase())
}
