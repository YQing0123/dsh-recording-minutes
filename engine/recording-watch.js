import { DEFAULT_SETTINGS } from '../lib/contracts.js'

// The clock belongs to the engine, not the throttled renderer. A pause stops
// the audio clock but not the safety deadline (forgotten sessions included).
export function createRecordingWatch({ state, broadcast, stop, now = Date.now }) {
  let interval, timeout, lastSamples, lastProgress, baseline, issue, maxLagMs, started

  function publish(reason, ended = false) {
    state.recordingEvent = { at: now(), dir: state.dir, reason, ended }
    broadcast({ type: 'recording-event', event: state.recordingEvent })
    console.log(`[engine] capture ${reason}, received=${state.receivedSamples}, maxLagMs=${maxLagMs}`)
  }

  function resetProgress() {
    lastSamples = state.receivedSamples || 0
    lastProgress = now()
    baseline = null
    issue = null
    state.captureIssue = null
  }

  function expire() {
    if (state.status !== 'recording' || state.startedAt !== started) return false
    if (now() < state.recordingDeadline) return false
    stop('time-limit')
    return true
  }

  function check() {
    if (state.status !== 'recording' || expire() || state.paused) return
    const time = now()
    const samples = state.receivedSamples || 0
    if (samples !== lastSamples) {
      lastProgress = time
      lastSamples = samples
      // Exclude device setup on start/resume. Keep the best observed offset
      // so a slowly throttled sender is detected even if frames still arrive.
      baseline = Math.min(baseline ?? Infinity, time - samples / 16)
    }
    const lag = baseline === null ? 0 : Math.round(time - samples / 16 - baseline)
    maxLagMs = Math.max(maxLagMs, lag)
    const next = time - lastProgress >= (samples ? 6000 : 25000) ? 'no-frames'
      : lag >= 5000 ? 'audio-lag' : null
    if (next && issue !== next) publish(next)
    issue = next
    state.captureIssue = issue
  }

  function clear() {
    clearInterval(interval)
    clearTimeout(timeout)
    state.recordingDeadline = null
    state.captureIssue = null
  }

  function start(hours) {
    clear()
    started = state.startedAt
    state.recordingEvent = null
    const limit = Number.isInteger(hours) && hours >= 1 && hours <= 12 ? hours : DEFAULT_SETTINGS.maxRecordingHours
    state.recordingDeadline = started + limit * 3600000
    maxLagMs = 0
    resetProgress()
    interval = setInterval(check, 1000)
    timeout = setTimeout(expire, Math.max(0, state.recordingDeadline - now()))
    interval.unref?.()
    timeout.unref?.()
  }

  function finish(reason) {
    const deadline = state.recordingDeadline
    clear()
    if (reason !== 'manual') publish(reason, true)
    return { reason, deadline, maxLagMs, event: state.recordingEvent }
  }

  return { start, resetProgress, expire, check, finish, publish }
}
