/**
 * Settings: one document, read whole and patched in place.
 *
 * A patch may change the overlay's visibility or geometry, which is the only
 * reason this route touches a process: the sidecar reads its flags once, at spawn.
 */
import { readJsonBody, sendJson } from '../http.js'

export const settingsRoutes = [
  {
    method: 'GET',
    pattern: '/settings',
    handler: (ctx, req, res) => sendJson(req, res, 200, ctx.settings),
  },
  {
    method: '*',
    pattern: '/settings',
    handler: (ctx, req, res) => {
      readJsonBody(req, res, patch => {
        const { state, settings } = ctx
        // Model choice belongs to the next recording. A save popup may still
        // contain an old field; compare against the live value so unchanged
        // drafts can keep saving their other preferences during a meeting.
        const modelChanged =
          (Object.prototype.hasOwnProperty.call(patch, 'asrLiveModel') &&
            patch.asrLiveModel !== settings.asrLiveModel) ||
          (Object.prototype.hasOwnProperty.call(patch, 'asrFinalModel') &&
            patch.asrFinalModel !== settings.asrFinalModel)
        if (modelChanged && (state.status === 'recording' || ctx.capture.isFinalizing?.())) {
          return sendJson(req, res, 409, { error: 'stop the meeting first' })
        }
        const previousTargets = Array.isArray(settings.translateTo) ? [...settings.translateTo] : []
        const previousAiCorrect = settings.aiCorrect === true
        ctx.settingsStore.patch(patch)
        // A language turned on from now on only covers lines spoken from now on.
        // That is what keeps a settings change from turning a finished meeting
        // (or its earlier lines) into automatic work.
        ctx.translate.retarget(previousTargets, previousAiCorrect)
        ctx.settingsStore.save()
        if ('remoteMeeting' in patch && process.platform === 'darwin') {
          // macOS keeps the system-audio helper warm while the feature is on;
          // turning it off stops capture immediately, not at the next meeting.
          if (ctx.settings.remoteMeeting === true) ctx.sidecars.ensureSystemAudio(true)
          else ctx.sidecars.ensureSystemAudio(false)
        }
        if ('overlayEnabled' in patch || 'overlayScale' in patch || 'overlayDrag' in patch || 'overlayLines' in patch) {
          // The sidecar reads its flags once, at spawn. Always stop the current
          // window, then let ensureOverlay decide from the new settings whether a
          // recording should have one: this also starts an overlay enabled live.
          const wasRecording = state.status === 'recording'
          ctx.overlayProcess?.kill()
          ctx.overlayProcess = null
          if (wasRecording) ctx.sidecars.ensureOverlay(true)
        }
        if ('floatingControlEnabled' in patch) {
          // Re-enabling the preference is also the way back after a previous
          // "hide for this meeting". An active recording may show it again.
          if (patch.floatingControlEnabled !== false) state.controlHiddenForMeeting = false
          ctx.sidecars.ensureRecordingControl?.(state.status === 'recording')
        }
        sendJson(req, res, 200, settings)
      })
    },
  },
]
