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
/** Hugging Face is unreachable on some networks (notably mainland China). */
const HF_ORIGIN = 'https://huggingface.co/'
const HF_MIRROR = (
  process.env.DSH_RECORDING_MINUTES_HF_MIRROR ||
  process.env.HF_ENDPOINT ||
  'https://hf-mirror.com'
).replace(/\/+$/, '')
let preferHfMirror = Boolean(process.env.DSH_RECORDING_MINUTES_HF_MIRROR || process.env.HF_ENDPOINT)

/** Candidate URLs for a model file; non-Hugging Face URLs are left untouched. */
function candidateUrls(url) {
  if (!url.startsWith(HF_ORIGIN)) return [url]
  const mirrored = `${HF_MIRROR}/${url.slice(HF_ORIGIN.length)}`
  return preferHfMirror ? [mirrored, url] : [url, mirrored]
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
  for (const candidate of candidateUrls(url)) {
    const name = candidate.split('/').pop()
    rmSync(temp, { force: true })
    report({ label: name, received: 0, total: 0 })
    try {
      if (process.platform === 'win32') {
        await downloadWithPowerShell(candidate, temp, name, report)
      } else {
        await downloadWithFetch(candidate, temp, name, report)
      }
      // Validate before the rename: a file that lands in place is trusted by every
      // later run, so a proxy's error page must never get that far.
      const problem = downloadProblem(temp, name, expectedSha256)
      if (problem) throw new Error(problem)
      renameSync(temp, target)
      // A successful mirror fallback makes the remaining Hugging Face files in
      // this run skip the unreachable origin instead of waiting for a timeout each.
      if (candidate !== url) preferHfMirror = true
      return
    } catch (error) {
      lastError = error
      rmSync(temp, { force: true })
    }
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

function downloadWithPowerShell(url, temp, name, report) {
  return new Promise((resolve, reject) => {
    const script = [
      "$ProgressPreference='SilentlyContinue'",
      `try { Invoke-WebRequest -Uri '${url}' -OutFile '${temp}' -UseBasicParsing -TimeoutSec 3600 }`,
      'catch { Write-Error $_.Exception.Message; exit 1 }',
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
      report({ label: name, received: size, total: 0 })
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
      else reject(new Error(`下载失败 (${code})：${stderr.slice(-160) || name}`))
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
