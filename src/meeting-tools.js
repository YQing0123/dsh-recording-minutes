// Pure helpers shared by the generated panel and its tests.
export function createMeetingTools() {
  // Edits may still be saving after switching tabs or blurring a caption.
  // Do not download an old snapshot if a relevant write failed.
  function pendingEdits() {
    const writes = new Map()
    const errors = new Map()
    function track(key, request) {
      errors.delete(key)
      const done = request.then(() => {}, error => {
        if (writes.get(key) === done) errors.set(key, error)
      }).finally(() => {
        if (writes.get(key) === done) writes.delete(key)
      })
      writes.set(key, done)
      return request
    }
    async function wait(format) {
      const needed = key => format === 'zip' || (format === 'minutes' ? key === 'minutes.md' :
        format !== 'summary' && key.startsWith('caption:'))
      while (true) {
        const pending = [...writes].filter(([key]) => needed(key))
        if (!pending.length) break
        await Promise.all(pending.map(([, task]) => task))
      }
      for (const [key, error] of errors) {
        if (needed(key)) throw new Error(`更改未保存，请保存后再导出。${error?.message || ''}`)
      }
    }
    return { track, wait, markInvalid: (key, error) => errors.set(key, error), clearError: key => errors.delete(key) }
  }

  function startTime(caption) {
    const raw = caption.t0 ?? caption.start
    if (typeof raw !== 'number' && (typeof raw !== 'string' || !raw.trim())) return null
    const time = Number(raw)
    return Number.isFinite(time) && time >= 0 ? time : null
  }

  // Every selection pauses first, including when playback is already running.
  // Only an explicit second user action can start playback.
  function locate(seconds, player) {
    if (!Number.isFinite(seconds) || seconds < 0 || !player || player.error) return 'unavailable'
    player.pause()
    if (player.readyState < 1) return 'pending'
    if (Number.isFinite(player.duration) && seconds >= player.duration) return 'outside'
    try {
      player.currentTime = seconds
      return 'ready'
    } catch {
      return 'unavailable'
    }
  }

  async function toggleLocated(target, player) {
    if (!player || target.status === 'pending') return
    if (!player.paused) return player.pause()
    if (target.status !== 'paused' || player.ended) player.currentTime = target.seconds
    await player.play()
  }

  return { pendingEdits, startTime, locate, toggleLocated }
}
