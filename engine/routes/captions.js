/**
 * The caption poll the overlay uses.
 *
 * WebSocket events carry the live lines; this endpoint exists so a viewer that
 * missed a frame (or just started) can catch up, and so a late translation can be
 * picked up without re-reading the whole meeting.
 */
import { readJsonBody, sendJson } from '../http.js'
import { removeAiCorrection } from '../lib/ai-correction.js'

export const captionRoutes = [
  {
    method: 'GET',
    pattern: '/captions',
    handler: (ctx, req, res, params, url) => {
      const { state } = ctx
      // `since` is inclusive (seq >= N), so a poller can pass back the last seq it
      // saw and never miss a line. `rev` is exclusive and re-sends what changed.
      const since = Number(url.searchParams.get('since') ?? 0)
      const rev = Number(url.searchParams.get('rev') ?? -1)
      const updated = rev >= 0 ? state.captions.filter(c => (c.trRev ?? 0) > rev) : []
      return sendJson(req, res, 200, {
        status: state.status,
        captions: state.captions.filter(c => c.seq >= since).slice(0, 50),
        rev: ctx.translate.translationRevision(),
        updated: updated.map(c => ({
          id: c.id,
          translations: c.translations,
          ai: c.ai ?? null,
          aiRevision: c.aiRevision ?? 0,
        })),
      })
    },
  },

  {
    method: 'POST',
    pattern: '/captions/update',
    handler: (ctx, req, res) => {
      readJsonBody(req, res, payload => {
        const id = typeof payload.id === 'string' ? payload.id : ''
        const dir = ctx.store.meetingDir(id)
        if (!dir) return sendJson(req, res, 404, { error: 'no-such-meeting' })
        if (ctx.meetingWork.isBusy(dir)) return sendJson(req, res, 409, { error: 'meeting-busy' })
        const captions = ctx.diarization.captionsFor(dir)
        const caption = captions.find(item => String(item.id) === String(payload.captionId))
        if (!caption) return sendJson(req, res, 404, { error: 'no-such-caption' })
        if (caption.partial === true) return sendJson(req, res, 409, { error: 'caption-not-final' })
        const text = typeof payload.text === 'string' ? payload.text.replace(/\r\n?/g, '\n').trim() : ''
        if (!text) return sendJson(req, res, 400, { error: 'empty-caption-text' })
        if (text.length > 20000) return sendJson(req, res, 413, { error: 'caption-text-too-long' })
        const changed = text !== String(caption.text || '')
        if (changed) {
          caption.text = text
          // Keep later AI corrections and Whisper refinements from replacing
          // what the person explicitly typed.
          caption.manualEdited = true
          // A manual correction replaces both automatic revisions. Removing the
          // sidecar matters across reloads: the model output is not re-applied.
          delete caption.ai
          delete caption.aiRevision
          delete caption.refined
          delete caption.whisperRevision
          removeAiCorrection(dir, caption.id)
          ctx.store.writeFinalTranscript(dir, captions)
          // captionsFor(dir) already returns the live objects, but keep the
          // state lookup explicit for older in-memory rows outside that window.
          if (ctx.state.dir === dir) {
            const live = ctx.state.captions.find(item => String(item.id) === String(caption.id))
            if (live && live !== caption) {
              live.text = text
              live.manualEdited = true
              delete live.ai
              delete live.aiRevision
              delete live.refined
            }
          }
          ctx.diarization.applyNames(dir, captions)
          ctx.broadcast({ type: 'caption', caption })
        }
        return sendJson(req, res, 200, { ok: true, changed, caption })
      })
    },
  },
]
