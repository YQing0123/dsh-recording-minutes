/**
 * One downloaded file, through the system proxy, with progress and a content check.
 *
 * Windows' own HTTP stack honours the system proxy, which Node's fetch does not, so
 * the download itself runs in PowerShell there. Both the model files and the ONNX
 * Runtime the re-cut needs come through here.
 */
import {
  closeSync,
  createWriteStream,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  renameSync,
  rmSync,
  statSync,
} from 'node:fs'
import { createHash } from 'node:crypto'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { spawn } from 'node:child_process'
import { dirname } from 'node:path'

/** How much of a downloaded file is read to recognise an error page. */
const SNIFF_BYTES = 512

/**
 * Official hosts are often slow or unreachable on some networks (notably
 * mainland China). Every download tries the public mirrors first and keeps the
 * official URL as the final fallback; the content still goes through the same
 * checks, so a mirror can never substitute a different file.
 *
 * Set the matching DSH_RECORDING_MINUTES_* variable to a custom mirror, or to
 * `off` to use only the official host.
 */
const HF_ORIGIN = 'https://huggingface.co/'
const GITHUB_ORIGIN = 'https://github.com/'
const NPM_ORIGIN = 'https://registry.npmjs.org/'
const HF_DEFAULT_MIRRORS = ['https://hf-mirror.com']
const GITHUB_DEFAULT_MIRRORS = ['https://gh-proxy.org/', 'https://ghproxy.net/', 'https://gh-proxy.com/']
const NPM_DEFAULT_MIRRORS = ['https://registry.npmmirror.com']
const PYTHON_ORIGIN = 'https://www.python.org/ftp/python/'
const PYTHON_DEFAULT_MIRRORS = ['https://mirrors.huaweicloud.com/python']
const OFF_VALUES = new Set(['off', 'none', 'false', '0', 'disabled'])

const SOURCE_GROUPS = [
  { category: 'hf', label: 'Hugging Face', origin: HF_ORIGIN, defaults: HF_DEFAULT_MIRRORS, envKeys: ['DSH_RECORDING_MINUTES_HF_MIRROR', 'HF_ENDPOINT'] },
  { category: 'github', label: 'GitHub', origin: GITHUB_ORIGIN, defaults: GITHUB_DEFAULT_MIRRORS, envKeys: ['DSH_RECORDING_MINUTES_GITHUB_MIRROR'] },
  { category: 'npm', label: 'npm', origin: NPM_ORIGIN, defaults: NPM_DEFAULT_MIRRORS, envKeys: ['DSH_RECORDING_MINUTES_NPM_MIRROR'] },
  { category: 'python', label: 'Python 运行时', origin: PYTHON_ORIGIN, defaults: PYTHON_DEFAULT_MIRRORS, envKeys: ['DSH_RECORDING_MINUTES_PYTHON_MIRROR'] },
]

/** Written by the bootstrap service after a latency probe or a manual choice. */
let preferredSource = 'auto'
let bestSources = {}

function mirrorList(value, fallback) {
  const raw = String(value ?? '').trim()
  if (raw && OFF_VALUES.has(raw.toLowerCase())) return []
  return (raw || fallback.join(','))
    .split(',')
    .map(part => part.trim().replace(/\/+$/, ''))
    .filter(Boolean)
}

/**
 * Candidate URLs for a download: mirrors first, then the official address.
 * A comma-separated environment value replaces the built-in mirror list.
 */
function groupForUrl(url) {
  if (typeof url !== 'string') return null
  return SOURCE_GROUPS.find(group => url.startsWith(group.origin)) || null
}

function configuredMirrors(group, env = process.env) {
  const configured = group.envKeys.map(key => String(env[key] ?? '').trim()).find(Boolean)
  return configured ? mirrorList(configured, group.defaults) : group.defaults
}

function sourceHost(origin) {
  return origin.replace(/^https?:\/\//, '').replace(/\/+$/, '')
}

function sourcesForGroup(group, env) {
  const mirrors = configuredMirrors(group, env)
  const sources = mirrors.map((origin, index) => ({
    id: `${group.category}:${sourceHost(origin) || `mirror-${index + 1}`}`,
    category: group.category,
    label: `${group.label} 镜像${mirrors.length > 1 ? ` ${index + 1}` : ''}`,
    host: sourceHost(origin),
    origin: origin.replace(/\/+$/, ''),
    mirror: true,
  }))
  sources.push({
    id: `${group.category}:official`,
    category: group.category,
    label: `${group.label} 官方`,
    host: sourceHost(group.origin),
    origin: group.origin,
    mirror: false,
  })
  return sources
}

/** All download routes the bootstrap panel shows, including the official fallback. */
export function downloadSourceCatalog(env = process.env) {
  return SOURCE_GROUPS.flatMap(group => sourcesForGroup(group, env))
}

function candidateForSource(group, source, url) {
  if (!source.mirror) return url
  if (group.category === 'github') return `${source.origin}/${url}`
  return `${source.origin}/${url.slice(group.origin.length)}`
}

/**
 * Remember the user's chosen source and the fastest mirror from the last probe.
 * `best` maps a category ('hf' / 'github' / 'npm' / 'python') to a source id.
 */
export function configureDownloadSources({ preference = 'auto', best = {} } = {}) {
  preferredSource = typeof preference === 'string' && preference ? preference : 'auto'
  bestSources = best && typeof best === 'object' ? { ...best } : {}
}

export function currentDownloadSources() {
  return { preference: preferredSource, best: { ...bestSources } }
}

/**
 * Probe every source with a one-byte range request. HEAD is deliberately not
 * used: several of the proxies do not implement it, while a tiny GET works for
 * all of them. Only time to response headers is measured here.
 */
export async function probeDownloadSources({ targets = {}, env = process.env, timeoutMs = 12000 } = {}) {
  const catalog = downloadSourceCatalog(env)
  const sources = await Promise.all(catalog.map(async source => {
    const group = groupForUrl(targets[source.category] || '')
    if (!group) return { ...source, url: '', ok: false, status: 0, latencyMs: null, error: '无测试地址' }
    const url = candidateForSource(group, source, targets[source.category])
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    const started = performance.now()
    let status = 0
    let response
    try {
      response = await fetch(url, {
        method: 'GET',
        headers: { Range: 'bytes=0-0' },
        redirect: 'follow',
        signal: controller.signal,
      })
      status = response.status
      const ok = status >= 200 && status < 400
      return {
        ...source, url, status, ok,
        latencyMs: Math.max(1, Math.round(performance.now() - started)),
        error: ok ? '' : `HTTP ${status}`,
      }
    } catch (error) {
      return {
        ...source, url, status, ok: false, latencyMs: null,
        error: error?.name === 'AbortError' ? '连接超时' : (error?.message || String(error)),
      }
    } finally {
      clearTimeout(timer)
      try { await response?.body?.cancel() } catch {}
    }
  }))
  const best = {}
  for (const source of sources) {
    if (!source.ok) continue
    if (!best[source.category] || source.latencyMs < sources.find(item => item.id === best[source.category]).latencyMs) {
      best[source.category] = source.id
    }
  }
  return { sources, best, probedAt: new Date().toISOString(), timeoutMs }
}

/**
 * Candidate URLs for a download. A manual preference wins for its category;
 * otherwise the fastest source from the last probe is promoted to the front.
 * The remaining mirrors and the official URL stay as fallbacks.
 */
export function candidateUrls(url, env = process.env) {
  const group = groupForUrl(url)
  if (!group) return [url]
  const candidates = sourcesForGroup(group, env).map(source => ({
    id: source.id,
    url: candidateForSource(group, source, url),
  }))
  const wanted = preferredSource !== 'auto' && preferredSource.startsWith(`${group.category}:`)
    ? preferredSource
    : (bestSources[group.category] || '')
  if (wanted) {
    const index = candidates.findIndex(candidate => candidate.id === wanted)
    if (index > 0) candidates.unshift(...candidates.splice(index, 1))
  }
  return [...new Set(candidates.map(candidate => candidate.url))]
}

/**
 * Download `url` to `target`, reporting `{label, received, total}` as it grows.
 *
 * The file is written beside the target and renamed only after the content check, so
 * a proxy's error page can never be mistaken for an installed file.
 *
 * @param {string} url
 * @param {string} target
 * @param {(progress: {label: string, received: number, total: number}) => void} report
 * @param {string} [expectedSha256] when pinned, refuse a file whose content differs
 */
export async function downloadFile(url, target, report, expectedSha256 = '') {
  mkdirSync(dirname(target), { recursive: true })
  const temp = `${target}.part`
  let lastError
  const candidates = candidateUrls(url)
  for (const candidate of candidates) {
    const name = candidate.split('/').pop()
    rmSync(temp, { force: true })
    // Windows' PowerShell path has no response headers of its own. A tiny range
    // request gives us the total size before the real transfer starts, so the
    // progress bar can show a real percentage instead of an endless "准备中".
    let plannedTotal = 0
    if (process.platform === 'win32') {
      plannedTotal = await probeContentLength(candidate)
    }
    report({ label: name, received: 0, total: plannedTotal })
    try {
      if (process.platform === 'win32') {
        await downloadWithPowerShell(candidate, temp, name, report, plannedTotal)
      } else {
        await downloadWithFetch(candidate, temp, name, report)
      }
      // Validate before the rename: a file that lands in place is trusted by every
      // later run, so a proxy's error page must never get that far.
      const problem = downloadProblem(temp, name, expectedSha256)
      if (problem) throw new Error(problem)
      renameSync(temp, target)
      return
    } catch (error) {
      lastError = error
      rmSync(temp, { force: true })
    }
  }
  if (lastError && candidates.length > 1) {
    throw new Error(`${lastError.message}（已尝试 ${candidates.length} 个下载地址）`)
  }
  throw lastError || new Error(`下载失败：${url}`)
}

/**
 * Why this downloaded file is not what was asked for, or null when it looks usable.
 *
 * A proxy, a captive portal or a redirect can answer 200 with an HTML page.
 * Such a file must never be renamed into place and then treated as installed.
 * Unpinned downloads are checked by size and the first bytes; pinned model files
 * also pass an exact SHA-256 comparison.
 *
 * @param {string} path
 * @param {string} name
 * @param {string} [expectedSha256]
 * @returns {string|null}
 */
export function downloadProblem(path, name, expectedSha256 = '') {
  let size
  try {
    size = statSync(path).size
  } catch {
    return `下载失败：${name} 写入了空文件`
  }
  if (size === 0) return `下载失败：${name} 写入了空文件`
  const sniff = Buffer.alloc(Math.min(size, SNIFF_BYTES))
  const fd = openSync(path, 'r')
  try {
    readSync(fd, sniff, 0, sniff.length, 0)
  } finally {
    closeSync(fd)
  }
  const head = sniff.toString('utf8').trimStart().toLowerCase()
  if (head.startsWith('<!doctype') || head.startsWith('<html') || head.startsWith('<head')) {
    return `下载失败：${name} 返回的是网页，不是文件`
  }
  if (expectedSha256) {
    const actual = createHash('sha256').update(readFileSync(path)).digest('hex')
    if (actual !== String(expectedSha256).toLowerCase()) {
      return `下载失败：${name} 的 SHA-256 与固定版本不一致`
    }
  }
  return null
}

async function probeContentLength(url, timeoutMs = 15000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  let response
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: { Range: 'bytes=0-0' },
      redirect: 'follow',
      signal: controller.signal,
    })
    const range = response.headers.get('content-range') || ''
    const matched = /bytes (?:\d+-\d+|\*)\/(\d+)/.exec(range)
    if (matched) return Number(matched[1]) || 0
    if (response.status === 200) return Number(response.headers.get('content-length') || 0)
    return 0
  } catch {
    return 0
  } finally {
    clearTimeout(timer)
    try { await response?.body?.cancel() } catch {}
  }
}

function downloadWithPowerShell(url, temp, name, report, total = 0) {
  return new Promise((resolve, reject) => {
    // PowerShell string literals are single-quoted; a quote inside a path has
    // to be doubled. Users' Windows profile names may contain an apostrophe.
    const ps = value => `'${String(value).replace(/'/g, "''")}'`
    const script = [
      "$ProgressPreference = 'SilentlyContinue'",
      '$ErrorActionPreference = "Stop"',
      '[Console]::OutputEncoding = [Text.Encoding]::UTF8',
      'try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}',
      `try { Invoke-WebRequest -Uri ${ps(url)} -OutFile ${ps(temp)} -UseBasicParsing -TimeoutSec 3600 -MaximumRedirection 20 }`,
      // Write-Error emits a multi-line PowerShell error record whose tail is
      // generic "CategoryInfo/FullyQualifiedErrorId" noise. Print only the
      // exception message so the UI can show the real reason.
      'catch { [Console]::Error.WriteLine($_.Exception.Message); exit 1 }',
    ].join(String.fromCharCode(10))
    const child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: true })
    let stderr = ''
    child.stderr.on('data', data => {
      stderr += data.toString()
    })

    let lastSize = -1
    let stalled = 0
    const timer = setInterval(() => {
      let size
      try {
        size = statSync(temp).size
      } catch {
        size = 0
      }
      report({ label: name, received: size, total })
      if (size === lastSize) stalled += 1
      else {
        stalled = 0
        lastSize = size
      }
      if (stalled > 120) {
        child.kill()
        reject(new Error(`下载停滞：${name}`))
      }
    }, 500)

    child.on('error', error => {
      clearInterval(timer)
      reject(error)
    })
    child.on('exit', code => {
      clearInterval(timer)
      if (code === 0 && existsSync(temp)) resolve()
      else {
        const reason = stderr.replace(/\s+/g, ' ').trim()
        reject(new Error(`下载失败 (${code})：${reason.slice(0, 300) || name}`))
      }
    })
  })
}

async function downloadWithFetch(url, temp, name, report) {
  // Bound only the connection/header wait. A large model body may legitimately
  // take minutes to stream, so the abort timer is cleared once headers arrive.
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15_000)
  let response
  try {
    response = await fetch(url, { redirect: 'follow', signal: controller.signal })
  } catch (error) {
    if (error && error.name === 'AbortError') throw new Error(`连接超时：${url}`)
    throw error
  } finally {
    clearTimeout(timer)
  }
  if (!response.ok || !response.body) throw new Error(`下载失败 ${response.status}: ${url}`)
  const total = Number(response.headers.get('content-length') ?? 0)
  let received = 0
  const counter = new TransformStream({
    transform(chunk, controller) {
      received += chunk.byteLength
      report({ label: name, received, total })
      controller.enqueue(chunk)
    },
  })
  await pipeline(Readable.fromWeb(response.body.pipeThrough(counter)), createWriteStream(temp))
}

/**
 * Run one external command and wait for it, keeping the tail of its output for the
 * error path.
 *
 * @param {string} command
 * @param {string[]} args
 * @param {string} label
 */
export function runCommand(command, args, label) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { windowsHide: true })
    let output = ''
    child.stdout.on('data', data => {
      output += data
    })
    child.stderr.on('data', data => {
      output += data
    })
    child.on('error', reject)
    child.on('exit', code => {
      if (code === 0) resolve()
      else reject(new Error(`${label} 失败 (${code}): ${output.slice(-200)}`))
    })
  })
}
