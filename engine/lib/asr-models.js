/**
 * Optional X-ASR model management.
 *
 * The download is deliberately atomic: archive -> temp extraction -> per-file
 * size/SHA-256 verification -> rename. A failed or cancelled job never replaces
 * a usable model directory. The archive and final model are both verified with
 * the same pinned SHA-256 from lib/asr-catalog.js (the sha is for the downloaded
 * archive; the file sha values pin the files we install).
 */
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createReadStream, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve, sep } from 'node:path'
import { promisify } from 'node:util'
import { ASR_MODELS, asrModelById, isFinalAsrModel, isLiveAsrModel } from '../../lib/asr-catalog.js'
import { downloadFile, runCommand } from './download.js'

const execFileAsync = promisify(execFile)

/** Models live under cacheRoot/models/asr/<id>; never inside the npm package. */
export function asrModelDir(models, id) {
  return join(models, 'asr', id)
}

/** File list used by the recognizers, or null for a built-in model. */
export function asrFiles(models, id) {
  const model = asrModelById(id)
  if (!model) return null
  if (model.builtin) return null
  const dir = asrModelDir(models, id)
  return {
    dir,
    encoder: join(dir, 'encoder.int8.onnx'),
    decoder: join(dir, 'decoder.onnx'),
    joiner: join(dir, 'joiner.int8.onnx'),
    tokens: join(dir, 'tokens.txt'),
    bpe: join(dir, 'bpe.model'),
  }
}

function filesReady(dir, files) {
  if (!files || files.length === 0) return false
  for (const file of files) {
    try {
      if (statSync(join(dir, file.path)).size !== file.bytes) return false
    } catch {
      return false
    }
  }
  return true
}

/**
 * Availability of each model, keyed by id.
 * @param {string} models
 */
export function asrModelStatus(models) {
  const result = {}
  for (const model of ASR_MODELS) {
    let installed
    if (model.builtin) {
      installed =
        existsSync(join(models, 'sensevoice', 'model.int8.onnx')) &&
        existsSync(join(models, 'sensevoice', 'tokens.txt'))
    } else {
      installed = filesReady(asrModelDir(models, model.id), model.files)
    }
    result[model.id] = {
      id: model.id,
      installed,
      installedBytes: installed ? model.installedBytes : 0,
    }
  }
  return result
}

export function asrModelInstalled(models, id) {
  return asrModelStatus(models)[id]?.installed === true
}

export function asrModelSizeOnDisk(models, id) {
  const model = asrModelById(id)
  if (!model) return 0
  if (model.builtin) return model.installedBytes
  const status = asrModelStatus(models)[id]
  return status?.installedBytes ?? 0
}

/**
 * Pick the realtime model for this recording without throwing on a missing
 * optional model. The caller can then fall back to the old SenseVoice preview.
 */
export function resolveLiveAsr(models, settings) {
  const selected = String(settings?.asrLiveModel || '')
  const model = asrModelById(selected)
  if (!model || !isLiveAsrModel(model.id)) return { id: null, model: null, installed: false }
  return { id: model.id, model, installed: asrModelInstalled(models, model.id) }
}

export function resolveFinalAsr(models, settings) {
  const selected = String(settings?.asrFinalModel || 'sensevoice')
  const model = asrModelById(selected)
  if (!model || !isFinalAsrModel(model.id)) return { id: 'sensevoice', model: asrModelById('sensevoice'), installed: true }
  if (model.builtin) return { id: model.id, model, installed: true }
  return { id: model.id, model, installed: asrModelInstalled(models, model.id) }
}

async function fileSha256(path) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path)) hash.update(chunk)
  return hash.digest('hex')
}

async function listArchiveEntries(archive) {
  const { stdout } = await execFileAsync('tar', ['-tjf', archive], {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  })
  return stdout.split(/\r?\n/).filter(Boolean)
}

/**
 * Validate the official archive's layout before extracting. The pinned archive
 * SHA already prevents a tampered download; this rejects a malformed archive
 * that could write outside its temporary directory.
 */
async function assertSafeArchive(archive, extractionDir) {
  const root = resolve(extractionDir)
  for (const entry of await listArchiveEntries(archive)) {
    if (entry.startsWith('/') || entry.startsWith('\\') || /^[A-Za-z]:/.test(entry)) {
      throw new Error(`模型压缩包包含绝对路径：${basename(entry)}`)
    }
    if (entry.split(/[\\/]/).includes('..')) {
      throw new Error(`模型压缩包包含路径穿越：${basename(entry)}`)
    }
    const target = resolve(root, entry)
    if (target !== root && !target.startsWith(root + sep)) {
      throw new Error(`模型压缩包路径越界：${basename(entry)}`)
    }
  }
}

async function verifyExtracted(dir, model) {
  for (const file of model.files) {
    const path = join(dir, file.path)
    let size
    try {
      size = statSync(path).size
    } catch {
      throw new Error(`模型缺少文件：${file.path}`)
    }
    if (size !== file.bytes) {
      throw new Error(`模型文件大小不符：${file.path}`)
    }
    const actual = await fileSha256(path)
    if (actual !== String(file.sha256).toLowerCase()) {
      throw new Error(`模型文件 SHA-256 不一致：${file.path}`)
    }
  }
}

/**
 * Download and install one optional model. Returns the final availability
 * record. Throws with a user-readable Chinese message on failure.
 *
 * @param {{models: string, id: string, onProgress?: (p: {label:string,received:number,total:number}) => void, signal?: AbortSignal}} options
 */
export async function downloadAsrModel({ models, id, onProgress = () => {}, signal }) {
  const model = asrModelById(id)
  if (!model) throw new Error('未知的识别模型')
  if (model.builtin || !model.archive) throw new Error('内置模型无需下载')
  const target = asrModelDir(models, id)
  if (filesReady(target, model.files)) {
    return asrModelStatus(models)[id]
  }

  const root = join(models, 'asr')
  mkdirSync(root, { recursive: true })
  const work = join(root, `.tmp-${id}-${process.pid}-${Date.now()}`)
  const archive = join(work, 'model.tar.bz2')
  const extract = join(work, 'extract')
  mkdirSync(extract, { recursive: true })
  let completed = false
  try {
    onProgress({ label: `下载 ${model.shortName}`, received: 0, total: model.archive.bytes })
    // downloadFile tries the GitHub mirrors (gh-proxy.org first by default) and
    // falls back to the official release URL; the pinned SHA-256 covers all of them.
    await downloadFile(model.archive.url, archive, onProgress, model.archive.sha256)
    if (signal?.aborted) throw new Error('模型下载已取消')

    await assertSafeArchive(archive, extract)
    onProgress({ label: `解压 ${model.shortName}`, received: 0, total: 0 })
    await runCommand('tar', ['-xjf', archive, '-C', extract], `解压 ${model.shortName}`)
    const dirs = readdirSync(extract, { withFileTypes: true }).filter(entry => entry.isDirectory())
    if (dirs.length !== 1) throw new Error('模型压缩包结构不符合预期')
    const unpacked = join(extract, dirs[0].name)
    await verifyExtracted(unpacked, model)

    // Keep only the model inputs we declare. Test wavs and the demonstration
    // script in the upstream archive are not part of the installed model.
    const keep = new Set(model.files.map(file => file.path))
    for (const entry of readdirSync(unpacked, { withFileTypes: true })) {
      if (!entry.isFile() || !keep.has(entry.name)) rmSync(join(unpacked, entry.name), { recursive: true, force: true })
    }
    if (!filesReady(unpacked, model.files)) throw new Error('模型安装清单校验失败')

    mkdirSync(dirname(target), { recursive: true })
    const backup = existsSync(target) ? `${target}.old-${process.pid}-${Date.now()}` : null
    if (backup) renameSync(target, backup)
    try {
      renameSync(unpacked, target)
    } catch (error) {
      if (backup && existsSync(backup) && !existsSync(target)) renameSync(backup, target)
      throw error
    }
    if (backup) rmSync(backup, { recursive: true, force: true })
    completed = true
    console.log(`[engine] installed ASR model ${id}: ${model.installedBytes} bytes`)
    return asrModelStatus(models)[id]
  } finally {
    if (!completed) {
      // The target was left untouched unless a rename already completed; in
      // that case completed is true because we got past the line above.
    }
    rmSync(work, { recursive: true, force: true })
  }
}

/** Remove a downloaded model. The caller checks recording/settings guards. */
export function removeAsrModel(models, id) {
  const model = asrModelById(id)
  if (!model) throw new Error('未知的识别模型')
  if (model.builtin) throw new Error('内置模型不能删除')
  rmSync(asrModelDir(models, id), { recursive: true, force: true })
}

export { ASR_MODELS }
