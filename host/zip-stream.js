import { Readable } from 'node:stream'
import { setImmediate } from 'node:timers/promises'
import zlib from 'node:zlib'

const LOCAL = 30
const DESCRIPTOR = 16
const CENTRAL = 46
const END = 22
const MAX_ZIP = 0xffffffff
const FLAGS = 0x0808 // UTF-8 names; CRC and sizes follow the data.
const BLOCK = 64 * 1024

// Older Node runtimes do not expose zlib.crc32. Both versions accept a
// previous (finalized) checksum, so even large recordings need only one pass.
let table
const crc32 = zlib.crc32 || ((chunk, previous) => {
  if (!table) {
    table = new Uint32Array(256)
    for (let i = 0; i < 256; i++) {
      let c = i
      for (let bit = 0; bit < 8; bit++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0)
      table[i] = c
    }
  }
  let crc = previous ^ 0xffffffff
  for (const byte of chunk) crc = (crc >>> 8) ^ table[(crc ^ byte) & 255]
  return (crc ^ 0xffffffff) >>> 0
})

function fail(message, statusCode = 400) {
  throw Object.assign(new Error(message), { statusCode })
}

function prepare(entries) {
  if (!Array.isArray(entries)) fail('ZIP 文件列表无效')
  if (entries.length > 0xffff) fail('ZIP 文件数量超过 65535 个', 413)
  const files = []
  const paths = []
  let offset = 0
  let directorySize = 0
  for (const entry of entries) {
    const { name, size, open } = entry || {}
    if (typeof name !== 'string') fail('ZIP 文件路径无效')
    if (Buffer.byteLength(name) > 0xffff) fail('ZIP 文件路径过长', 413)
    if (/[\\:\x00-\x1f]/.test(name) || name.split('/').some(part => !part || /[. ]$/.test(part))) {
      fail('ZIP 文件路径无效')
    }
    const bytes = Buffer.from(name)
    if (bytes.toString() !== name) fail('ZIP 文件路径不是有效的 UTF-8 文本')
    if (typeof size === 'number' && size > MAX_ZIP) fail('ZIP 文件过大，请分批导出', 413)
    if (!Number.isSafeInteger(size) || size < 0 || typeof open !== 'function') fail('ZIP 文件参数无效')
    files.push({ bytes, open, size, offset, crc: 0 })
    offset += LOCAL + bytes.length + size + DESCRIPTOR
    directorySize += CENTRAL + bytes.length
    if (offset + directorySize + END > MAX_ZIP) fail('ZIP 总大小须小于 4 GiB，请分批导出', 413)
    paths.push(name.normalize('NFC').toLowerCase() + '/')
  }

  // Also reject a file used as a directory, e.g. "notes" and "notes/a.md".
  paths.sort()
  for (let i = 1; i < paths.length; i++) {
    if (paths[i].startsWith(paths[i - 1])) fail('ZIP 文件路径重复或冲突')
  }
  const end = Buffer.alloc(END)
  end.writeUInt32LE(0x06054b50, 0)
  end.writeUInt16LE(files.length, 8)
  end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(directorySize, 12)
  end.writeUInt32LE(offset, 16)
  return { files, end, length: offset + directorySize + END }
}

function header(file, stamp, central) {
  const fixed = central ? CENTRAL : LOCAL
  const buf = Buffer.alloc(fixed + file.bytes.length)
  buf.writeUInt32LE(central ? 0x02014b50 : 0x04034b50, 0)
  // The common fields start two bytes later in the central directory.
  const base = central ? 6 : 4
  buf.writeUInt16LE(20, base)
  buf.writeUInt16LE(FLAGS, base + 2)
  // Method 0 (STORE); local CRC/sizes remain zero for the data descriptor.
  buf.writeUInt32LE(stamp, base + 6)
  buf.writeUInt16LE(file.bytes.length, base + 22)
  if (central) {
    // Legacy macOS unzip treats DOS-origin names as OEM even with bit 11.
    buf.writeUInt16LE((3 << 8) | 20, 4) // Unix, ZIP 2.0
    buf.writeUInt32LE(file.crc, 16)
    buf.writeUInt32LE(file.size, 20)
    buf.writeUInt32LE(file.size, 24)
    buf.writeUInt16LE(0o100644, 40) // Unix regular file, rw-r--r--
    buf.writeUInt32LE(file.offset, 42)
  }
  file.bytes.copy(buf, fixed)
  return buf
}

function descriptor(file) {
  const buf = Buffer.alloc(DESCRIPTOR)
  buf.writeUInt32LE(0x08074b50, 0)
  buf.writeUInt32LE(file.crc, 4)
  buf.writeUInt32LE(file.size, 8)
  buf.writeUInt32LE(file.size, 12)
  return buf
}

/** Plan an exact ZIP32 Content-Length without opening any input files. */
export function createZip(entries) {
  const { files, end, length } = prepare(entries)
  const now = new Date()
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)
  const stamp = ((date << 16) | time) >>> 0
  let source

  async function* write() {
    let burst = 0
    for (const file of files) {
      yield header(file, stamp, false)
      if (stream.destroyed) return
      source = file.open()
      let remaining = file.size
      for await (const chunk of source) {
        if (!Buffer.isBuffer(chunk)) throw new TypeError('ZIP 数据块必须是 Buffer')
        remaining -= chunk.length
        if (remaining < 0) throw new Error('ZIP 文件大小与声明不符')
        // Cap CRC work per pull. Even synchronous producers and fast sinks
        // must occasionally let the event loop service other requests.
        for (let i = 0; i < chunk.length; i += BLOCK) {
          const part = chunk.length <= BLOCK ? chunk : chunk.subarray(i, i + BLOCK)
          file.crc = crc32(part, file.crc)
          yield part
          burst += part.length
          if (burst >= 4 * 1024 * 1024) {
            burst = 0
            await setImmediate()
            if (stream.destroyed) return
          }
        }
      }
      source = null
      if (remaining !== 0) throw new Error('ZIP 文件大小与声明不符')
      yield descriptor(file)
    }
    for (const file of files) yield header(file, stamp, true)
    yield end
  }

  const iterator = write()
  const stream = new Readable({
    highWaterMark: BLOCK,
    read() {
      iterator.next().then(({ done, value }) => this.push(done ? null : value), error => this.destroy(error))
    },
    destroy(error, callback) {
      // Interrupt a pending file read immediately. Calling return() alone
      // would wait for that read to settle before closing the generator.
      source?.destroy?.()
      iterator.return().then(() => callback(error), callback)
    },
  })
  return { length, stream }
}
