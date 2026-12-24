/**
 * First-run readiness: speech models, a Markdown-capable Python runtime, and the
 * download mirrors that fetch them.
 *
 * The plugin used to depend on whatever Python happened to be installed on the
 * machine. This service provisions a small official embeddable Python on Windows
 * (the bundled markdown library comes from vendor/pydeps) and probes every
 * download route so the bootstrap dialog can pick the fastest reachable one.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  candidateUrls,
  configureDownloadSources,
  downloadFile,
  downloadSourceCatalog,
  probeDownloadSources,
} from './lib/download.js'
import { findPython } from '../host/recording-generator.js'

export const PYTHON_VERSION = '3.12.10'
const PYTHON_PREFIX = `https://www.python.org/ftp/python/${PYTHON_VERSION}`
const VENDOR_PYDEPS = join(dirname(fileURLToPath(import.meta.url)), '..', 'vendor', 'pydeps')
const URLS = JSON.parse(readFileSync(new URL('./lib/model-urls.json', import.meta.url), 'utf8'))
const NPM_PROBE = 'https://registry.npmjs.org/jszip/-/jszip-3.10.1.tgz'
// Slow home Wi-Fi can take several seconds just to answer a range request.
// Keep a probe brief enough for setup, but not so short that working mirrors
// are reported as dead.
const PROBE_TIMEOUT_MS = 12000
const PROBE_CACHE_MS = 30000

function pythonSpecFor(platform, arch) {
  const arm = arch === 'arm64'
  const suffix = arm ? 'arm64' : 'amd64'
  return {
    supported: platform === 'win32',
    platform,
    arch: arm ? 'arm64' : 'x64',
    version: PYTHON_VERSION,
    file: `python-${PYTHON_VERSION}-embed-${suffix}.zip`,
    url: `${PYTHON_PREFIX}/python-${PYTHON_VERSION}-embed-${suffix}.zip`,
  }
}

function errorWith(code, message, status = 400) {
  const error = new Error(message)
  error.code = code
  error.status = status
  return error
}

export function pythonRuntimeExecutable(cacheRoot, platform = process.platform) {
  return platform === 'win32' ? join(cacheRoot, 'runtime', 'python', PYTHON_VERSION, 'python.exe') : null
}

export function createBootstrap(runtime, { platform = process.platform, arch = process.arch, env = process.env } = {}) {
  const spec = pythonSpecFor(platform, arch)
  const runtimeDir = join(runtime.cacheRoot, 'runtime', 'python', PYTHON_VERSION)
  const executable = pythonRuntimeExecutable(runtime.cacheRoot, platform) || join(runtimeDir, 'python.exe')
  // Keep the download outside runtimeDir: extraction replaces runtimeDir, and
  // the archive must still exist after that cleanup (especially on Windows).
  const archive = join(runtime.cacheRoot, 'runtime', 'python', `${spec.file}.download`)
  const preferenceFile = join(runtime.dataRoot, 'download-sources.json')
  let lastProbe = null
  let probePromise = null
  let lastProbeAt = 0
  let pythonPath = null
  let pythonCheckedAt = 0
  const pythonInstall = {
    active: false,
    phase: 'idle',
    progress: 0,
    message: '',
    error: null,
    done: false,
    installedAt: null,
  }

  try {
    const saved = JSON.parse(readFileSync(preferenceFile, 'utf8'))
    configureDownloadSources({ preference: saved.preference, best: saved.best })
  } catch {
    configureDownloadSources()
  }

  const persist = () => {
    try {
      const state = { preference: currentPreference, best: lastProbe?.best || {} }
      mkdirSync(runtime.dataRoot, { recursive: true })
      writeFileSync(preferenceFile, JSON.stringify(state, null, 2), 'utf8')
    } catch {
      /* A read-only data directory must not break a download. */
    }
  }
  let currentPreference = 'auto'
  try {
    const saved = JSON.parse(readFileSync(preferenceFile, 'utf8'))
    if (typeof saved.preference === 'string') currentPreference = saved.preference
  } catch {}

  /**
   * Embedded Python enables its isolated mode through pythonXY._pth, which makes
   * it ignore PYTHONPATH. Add our vendored markdown directory to that file once.
   */
  function ensureRuntimePth(exe) {
    if (!existsSync(exe)) return
    try {
      const dir = dirname(exe)
      const pthName = readdirSync(dir).find(name => /^python\d+\._pth$/i.test(name))
      if (!pthName) return
      const file = join(dir, pthName)
      const text = readFileSync(file, 'utf8')
      if (!text.split(/\r?\n/).includes(VENDOR_PYDEPS)) {
        writeFileSync(file, `${text.trimEnd()}\n${VENDOR_PYDEPS}\n`, 'utf8')
      }
    } catch {
      /* Probing will tell us whether this runtime is usable. */
    }
  }

  function detectPython(force = false) {
    const now = Date.now()
    if (!force && pythonCheckedAt && now - pythonCheckedAt < 5000) return pythonPath
    pythonCheckedAt = now
    try {
      const extra = []
      if (spec.supported && existsSync(executable)) {
        ensureRuntimePth(executable)
        extra.push({ command: executable, args: [] })
      }
      pythonPath = findPython({ env, osPlatform: platform, extra }) || null
    } catch {
      pythonPath = null
    }
    return pythonPath
  }

  function probeTargets() {
    return {
      hf: `${URLS.senseVoice}/model.int8.onnx`,
      github: URLS.whisperBin,
      npm: URLS.onnxRuntime?.node || NPM_PROBE,
      python: spec.url,
    }
  }

  const catalog = () => downloadSourceCatalog(env).map(source => ({
    ...source,
    url: '',
    status: 0,
    ok: null,
    latencyMs: null,
    error: '',
  }))

  function pythonState() {
    const preparing = pythonInstall.active || pythonInstall.phase === 'error' || pythonInstall.phase === 'done'
    return {
      ready: Boolean(pythonPath),
      path: pythonPath || null,
      version: PYTHON_VERSION,
      supported: spec.supported,
      platform: spec.platform,
      arch: spec.arch,
      exe: spec.supported ? executable : null,
      downloadUrl: spec.url,
      file: spec.file,
      install: { ...pythonInstall, active: preparing ? pythonInstall.active : false },
    }
  }

  function status() {
    detectPython()
    const caps = runtime.capabilities?.read?.() || {}
    const modelState = caps.models || {}
    const core = modelState.core === true
    const speaker = caps.diarization === true || modelState.diarization === true
    const pythonReady = Boolean(pythonPath)
    const sourceList = lastProbe?.sources ?? catalog()
    const best = lastProbe?.best || {}
    const effective = {}
    for (const source of downloadSourceCatalog(env)) {
      if (!effective[source.category]) {
        effective[source.category] = currentPreference !== 'auto' && currentPreference.startsWith(`${source.category}:`)
          ? currentPreference
          : (best[source.category] || 'auto')
      }
    }
    return {
      ready: core && speaker && pythonReady,
      models: { core, speaker, asrLive: Array.isArray(caps.asrModels) ? caps.asrModels.filter(model => model.installed).map(model => model.id) : [] },
      python: pythonState(),
      sources: sourceList,
      preference: currentPreference,
      best,
      effective,
      probedAt: lastProbe?.probedAt || null,
      probed: Boolean(lastProbe),
    }
  }

  async function probe({ force = true } = {}) {
    if (!force && lastProbe && Date.now() - lastProbeAt < PROBE_CACHE_MS) return status()
    if (probePromise) return probePromise
    probePromise = (async () => {
      try {
        const result = await probeDownloadSources({ targets: probeTargets(), env, timeoutMs: PROBE_TIMEOUT_MS })
        lastProbe = result
        lastProbeAt = Date.now()
        configureDownloadSources({ preference: currentPreference, best: result.best })
        persist()
        return status()
      } finally {
        probePromise = null
      }
    })()
    return probePromise
  }

  function setPreference(preference) {
    const value = String(preference || 'auto')
    const known = new Set(['auto', ...downloadSourceCatalog(env).map(source => source.id)])
    if (!known.has(value)) throw errorWith('invalid-source', '所选下载源不存在或已变化，请重新测速后选择')
    currentPreference = value
    configureDownloadSources({ preference: currentPreference, best: lastProbe?.best || {} })
    persist()
    return status()
  }

  function extractZip(file, destination) {
    mkdirSync(destination, { recursive: true })
    const quotePowerShell = value => `'${String(value).replace(/'/g, "''")}'`
    const result = process.platform === 'win32'
      ? spawnSync('powershell.exe', [
          '-NoProfile', '-NonInteractive', '-Command',
          `$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath ${quotePowerShell(file)} -DestinationPath ${quotePowerShell(destination)} -Force`,
        ], { encoding: 'utf8', timeout: 180000, windowsHide: true })
      : spawnSync('unzip', ['-oq', file, '-d', destination], { encoding: 'utf8', timeout: 180000 })
    if (result.error) throw new Error(`解压 Python 运行时失败：${result.error.message}`)
    if (result.status !== 0) throw new Error(`解压 Python 运行时失败：${String(result.stderr || '').trim().slice(0, 300)}`)
  }

  function startPythonInstall() {
    if (pythonInstall.active) return status()
    if (!spec.supported) {
      throw errorWith('python-unsupported', '当前平台暂不支持自动安装 Python 运行时，请先安装 Python 3，或在全局设置中指定已有 Python。')
    }
    pythonInstall.active = true
    pythonInstall.phase = 'downloading'
    pythonInstall.progress = 0
    pythonInstall.message = `准备下载 Python ${PYTHON_VERSION}`
    pythonInstall.error = null
    pythonInstall.done = false
    ;(async () => {
      try {
        mkdirSync(runtimeDir, { recursive: true })
        rmSync(archive, { force: true })
        await downloadFile(spec.url, archive, progress => {
          pythonInstall.message = '正在下载 Python 运行时'
          if (progress.total > 0) pythonInstall.progress = Math.min(0.96, (progress.received / progress.total) * 0.96)
        })
        pythonInstall.phase = 'extracting'
        pythonInstall.progress = 0.97
        pythonInstall.message = '正在解压并配置 Python 运行时'
        rmSync(runtimeDir, { recursive: true, force: true })
        extractZip(archive, runtimeDir)
        if (!existsSync(executable)) throw new Error('Python 运行时下载完成，但未找到 python.exe')
        ensureRuntimePth(executable)
        if (platform === process.platform) {
          detectPython(true)
          if (!pythonPath) throw new Error('Python 运行时已下载，但无法导入内置 markdown 库')
          if (pythonPath.toLowerCase() !== executable.toLowerCase()) {
            // A different system Python satisfied the probe. The new runtime is
            // still available; the next check will move to it under Windows.
          }
        }
        try { rmSync(archive, { force: true }) } catch {}
        pythonInstall.active = false
        pythonInstall.phase = 'done'
        pythonInstall.progress = 1
        pythonInstall.done = true
        pythonInstall.message = 'Python 3 运行环境已就绪'
        pythonInstall.installedAt = new Date().toISOString()
      } catch (error) {
        pythonInstall.active = false
        pythonInstall.phase = 'error'
        pythonInstall.message = 'Python 运行时安装失败'
        pythonInstall.error = error?.message || String(error)
        pythonInstall.progress = 0
      }
    })()
    return status()
  }

  return {
    status,
    probe,
    setPreference,
    startPythonInstall,
    pythonExecutable: () => detectPython(),
    ensureRuntimePth,
    spec,
  }
}
