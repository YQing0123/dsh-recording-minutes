/**
 * Transcription of a locally imported audio file.
 *
 * The host creates the meeting directory and a 16 kHz WAV first, then waits on
 * this request (long timeout). After the transcript is on disk, this service
 * schedules the same speaker separation a finished recording receives.
 */
import { readJsonBody, sendJson } from '../http.js'

export const importRoutes = [
  {
    method: 'POST',
    pattern: '/import/transcribe',
    handler: (ctx, req, res) => {
      readJsonBody(req, res, async payload => {
        try {
          const { state } = ctx
          if (state.status === 'recording' || ctx.capture.isFinalizing?.())
            return sendJson(req, res, 409, { error: 'stop the meeting first' })
          if (ctx.importAudio.isActive()) return sendJson(req, res, 409, { error: 'import-busy' })
          const id = String(payload.id || '')
          const dir = ctx.store.meetingDir(id)
          if (!dir) return sendJson(req, res, 404, { error: 'no-such-meeting' })
          if (ctx.meetingWork.isBusy(dir)) return sendJson(req, res, 409, { error: 'meeting-busy' })
          const result = await ctx.importAudio.run(id)
          return sendJson(req, res, 200, result)
        } catch (error) {
          const code = String(error?.code || 'import-failed')
          const status =
            code === 'import-busy' || code === 'meeting-busy' ? 409 : code === 'no-such-meeting' ? 404 : 400
          if (status >= 500) console.error('[engine] import transcription failed:', error?.stack || error)
          return sendJson(req, res, status, { error: code, message: String(error?.message || '') })
        }
      })
    },
  },
]
