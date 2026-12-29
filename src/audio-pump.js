// Standalone for Node tests and inlined by build-client. No wall timer is
// allowed to create audio or impose a one-frame-per-tick throughput ceiling.
export function createAudioPump(now = () => performance.now()) {
  const rate = 16000
  const frame = 1600
  function channel() {
    const chunks = []
    let size = 0
    return {
      get length() { return size },
      clear() { chunks.length = size = 0 },
      push(samples) {
        if (!samples.length) return
        chunks.push(samples)
        size += samples.length
      },
      take(count) {
        const output = new Int16Array(count)
        for (let offset = 0; offset < count && size;) {
          const chunk = chunks[0]
          const n = Math.min(count - offset, chunk.length)
          output.set(chunk.subarray(0, n), offset)
          if (chunk.length === n) chunks.shift()
          else chunks[0] = chunk.subarray(n)
          offset += n
          size -= n
        }
        return output
      },
    }
  }
  const mic = channel(), remote = channel()
  let sent = 0, paddedMic = 0, paddedRemote = 0, waitingSince = null
  const queued = () => Math.max(mic.length, remote.length)
  function drain(socket, stereo, useMic, useRemote, flush = false) {
    if (!socket || socket.readyState !== 1) return
    if (flush || !useMic || !useRemote) waitingSince = null
    while (queued() >= frame || (flush && queued())) {
      if (!flush && socket.bufferedAmount > 256 * 1024) return
      // Worklet and WS callbacks can be dispatched in separate bursts after
      // background throttling. A large queue alone is not a missing channel.
      if (!flush && useMic && useRemote && Math.min(mic.length, remote.length) < frame) {
        waitingSince ??= now()
        if (now() - waitingSince < 200 || queued() < 3 * frame) return
      } else waitingSince = null
      const count = Math.min(frame, queued())
      if (useMic) paddedMic += Math.max(0, count - mic.length)
      if (useRemote) paddedRemote += Math.max(0, count - remote.length)
      const left = mic.take(count)
      if (stereo) {
        const right = remote.take(count)
        const data = new Int16Array(count * 2)
        for (let i = 0; i < count; i++) {
          data[2 * i] = left[i]
          data[2 * i + 1] = right[i]
        }
        socket.send(data.buffer)
      } else socket.send(left.buffer)
      sent += count
    }
  }
  function stats() {
    return { sent: sent / rate, queued: queued() / rate, paddedMic, paddedRemote }
  }
  function clear() {
    mic.clear()
    remote.clear()
    waitingSince = null
  }
  return { mic, remote, drain, stats, queued, clear }
}
