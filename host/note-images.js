import { randomBytes } from 'node:crypto'
import { lstat, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import * as zlib from 'node:zlib'
import { meetingDirectory } from './recording-store.js'

const MAX_BYTES = 12 * 1024 * 1024
const PNG = Buffer.from('89504e470d0a1a0a', 'hex')

function fail(statusCode, message) {
  throw Object.assign(new Error(message), { statusCode })
}

async function checkDirectory(path) {
  const entry = await lstat(path).catch(() => null)
  if (!entry?.isDirectory()) fail(404, '未找到会议或图片目录')
}

// The client re-encodes screenshots as PNG. Don't trust the declared MIME,
// user filenames, oversized dimensions or a signature alone (e.g. PNG + HTML).
function validatePng(data) {
  const invalid = () => fail(415, '图片格式无效，请重新截图或选择其他图片')
  if (data.length < 57 || !PNG.equals(data.subarray(0, 8))) invalid()
  const width = data.readUInt32BE(16)
  const height = data.readUInt32BE(20)
  if (!width || !height || width * height > 24000000 || Math.max(width, height) > 16384) invalid()
  let pixels = false
  for (let offset = 8; offset <= data.length - 12;) {
    const size = data.readUInt32BE(offset)
    const type = data.toString('latin1', offset + 4, offset + 8)
    const checksum = offset + size + 8
    if (checksum > data.length - 4) invalid()
    if (zlib.crc32 && zlib.crc32(data.subarray(offset + 4, checksum)) !== data.readUInt32BE(checksum)) invalid()
    if (offset === 8 ? type !== 'IHDR' || size !== 13 : type === 'IHDR') invalid()
    if (type === 'IDAT' && size) pixels = true
    offset += size + 12
    if (type === 'IEND') {
      if (!pixels || size || offset !== data.length) invalid()
      return
    }
  }
  invalid()
}

export async function saveNoteImage(root, id, req) {
  const dir = meetingDirectory(root, id)
  await checkDirectory(dir)
  if (req.headers['content-type'] !== 'image/png') fail(415, '请上传 PNG 格式的截图')
  const tooLarge = () => fail(413, '图片过大，请选择不超过 12 MB 的图片')
  if (Number(req.headers['content-length']) > MAX_BYTES) tooLarge()
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > MAX_BYTES) tooLarge()
    chunks.push(chunk)
  }
  const data = Buffer.concat(chunks)
  validatePng(data)
  const folder = join(dir, 'note-images')
  await checkDirectory(dir)
  try {
    await mkdir(folder, { mode: 0o700 })
  } catch (err) {
    if (err.code !== 'EEXIST') throw err
  }
  await checkDirectory(folder)
  const file = `${randomBytes(12).toString('hex')}.png`
  await writeFile(join(folder, file), data, { flag: 'wx', mode: 0o600 })
  return { path: `note-images/${file}` }
}

export async function readNoteImage(root, id, file) {
  const dir = meetingDirectory(root, id)
  if (!/^[a-f0-9]{24}\.png$/.test(file)) fail(404, '图片不存在')
  await checkDirectory(dir)
  await checkDirectory(join(dir, 'note-images'))
  const path = join(dir, 'note-images', file)
  const stat = await lstat(path).catch(() => null)
  if (!stat?.isFile() || stat.size > MAX_BYTES) fail(404, '图片不存在')
  const data = await readFile(path)
  validatePng(data)
  return data
}
