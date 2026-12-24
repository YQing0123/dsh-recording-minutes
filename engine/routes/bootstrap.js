/**
 * First-run setup: mirror latency probe, manual source choice and the one-click
 * Python runtime installation.
 */
import { readJsonBody, sendJson } from '../http.js'

function fail(req, res, error) {
  sendJson(req, res, error?.status || 400, { error: error?.code || 'bootstrap-failed', message: error?.message || String(error) })
}

export const bootstrapRoutes = [
  {
    method: 'GET',
    pattern: '/bootstrap/state',
    handler: (ctx, req, res) => sendJson(req, res, 200, ctx.bootstrap.status()),
  },
  {
    method: 'POST',
    pattern: '/bootstrap/probe',
    handler: (ctx, req, res) => {
      // Handlers are synchronous; send when the concurrent probes settle.
      ctx.bootstrap.probe({ force: true })
        .then(status => sendJson(req, res, 200, status))
        .catch(error => fail(req, res, error))
    },
  },
  {
    method: 'POST',
    pattern: '/bootstrap/source',
    handler: (ctx, req, res) => {
      readJsonBody(req, res, body => {
        try {
          sendJson(req, res, 200, ctx.bootstrap.setPreference(body.preference))
        } catch (error) {
          fail(req, res, error)
        }
      })
    },
  },
  {
    method: 'POST',
    pattern: '/bootstrap/python/install',
    handler: (ctx, req, res) => {
      try {
        sendJson(req, res, 202, ctx.bootstrap.startPythonInstall())
      } catch (error) {
        fail(req, res, error)
      }
    },
  },
]
