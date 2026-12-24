/**
 * Host half of 录音纪要 (dsh-recording-minutes).
 *
 * Wires the local speech engine, the shared DSH LLM capability and the
 * same-origin panel API together. There is no database: recordings live in
 * `~/.dsh/data/dsh-recording-minutes/meetings`, models in the matching cache
 * directory and logs in the matching state directory.
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEFAULT_ENGINE_PORT } from './lib/contracts.js'
import { macOSAtLeast, sidecarPaths, systemAudioProtocolSafe } from './lib/platform.js'
import { createEngineClient } from './host/engine-client.js'
import { createEngineProcess } from './host/engine-process.js'
import { createLlm } from './host/llm.js'
import { createLogging } from './host/logger.js'
import { createRecordingApi } from './host/recording-api.js'
import { createRecordingGenerator } from './host/recording-generator.js'
import { pythonRuntimeExecutable } from './engine/bootstrap.js'
import { createTranslateLoop } from './host/translate-loop.js'
import { resolveMeetingPaths } from './lib/paths.js'
import { migrateLegacyData } from './host/data-migration.js'

export const name = 'dsh-recording-minutes'
export const inject = ['llm', 'webServer']

// Allow an isolated DSH instance (for example, a browser-based test profile)
// to run beside the desktop app without colliding on the speech engine port.
const PORT = Number(process.env.DSH_RECORDING_MINUTES_ENGINE_PORT) || DEFAULT_ENGINE_PORT
const ROOT = dirname(fileURLToPath(import.meta.url))

/**
 * Start and supervise the engine, publish the model catalogue into it and
 * register the recording-minutes API consumed by the panel.
 *
 * @param {*} ctx plugin context; `llm` and `webServer` are the capabilities used
 */
export function apply(ctx) {
  const sidecars = sidecarPaths(ROOT)
  // The macOS system-audio helper depends on Core Audio tap APIs available
  // from 14.2 and on the token-safe sidecar handshake manifest.
  let systemAudio = sidecars.systemAudio
  if (process.platform === 'darwin') {
    let version = ''
    try {
      version = execFileSync('/usr/bin/sw_vers', ['-productVersion'], { encoding: 'utf8', timeout: 3000 }).trim()
    } catch {
      /* no usable macOS toolchain: leave optional helper off */
    }
    if (!macOSAtLeast(version)) systemAudio = ''
    if (systemAudio) {
      try {
        const manifest = JSON.parse(readFileSync(join(ROOT, 'sidecar', 'macos', 'macos-manifest.json'), 'utf8'))
        if (!systemAudioProtocolSafe(manifest)) systemAudio = ''
      } catch {
        systemAudio = ''
      }
    }
  }
  const resolved = resolveMeetingPaths()
  const paths = {
    root: ROOT,
    enginePath: join(ROOT, 'engine', 'server.js'),
    models: resolved.models,
    meetings: resolved.meetings,
    dataRoot: resolved.dataRoot,
    cacheRoot: resolved.cacheRoot,
    stateRoot: resolved.stateRoot,
    overlay: sidecars.overlay,
    recordingControl: sidecars.recordingControl,
    systemAudio,
  }
  const logging = createLogging({ logDir: resolved.logs })
  mkdirSync(paths.dataRoot, { recursive: true })
  mkdirSync(paths.cacheRoot, { recursive: true })
  migrateLegacyData({ root: ROOT, paths, legacyDataRoot: resolved.dataRoot, log: logging.log })
  mkdirSync(paths.meetings, { recursive: true })

  /** Set by every disposer; background work checks it before publishing files. */
  const lifecycle = { disposed: false }
  const token = randomBytes(32).toString('base64url')
  const context = {
    ctx,
    lifecycle,
    port: PORT,
    token,
    paths,
    log: logging.makeLogger('recording-minutes'),
    logThrottled: logging.logThrottled,
  }
  context.client = createEngineClient({ port: PORT, token, log: logging.log })
  context.llm = createLlm(context)
  const runtimePython = pythonRuntimeExecutable(paths.cacheRoot)

  const generator = createRecordingGenerator({
    llm: context.llm,
    paths: { root: ROOT, meetings: paths.meetings },
    log: logging.makeLogger('recording-minutes'),
    lifecycle,
    // The engine downloads the embedded Python into the plugin cache. Prefer it
    // over an arbitrary system Python that may be missing markdown.
    getPreferredPython: () => (runtimePython && existsSync(runtimePython) ? runtimePython : null),
  })
  const engine = createEngineProcess({
    ...paths,
    port: PORT,
    token,
    writeLog: logging.makeLogger('engine'),
    // A restarted engine has forgotten the model catalogue; reset the publish
    // latch so the next 5s tick sends it again.
    onRestart: () => context.llm.resetRoutes(),
  })

  engine.start()
  ctx.effect(
    () => () => {
      lifecycle.disposed = true
      engine.stop()
    },
    'recording-minutes: engine lifecycle',
  )

  context.llm.start()
  ctx.effect(
    () => () => {
      lifecycle.disposed = true
      context.llm.stop()
    },
    'recording-minutes: model catalogue',
  )

  // Live AI correction already has an engine-side queue, signatures and
  // revision validation. Start its host half; translation targets stay empty
  // unless the user enabled them, so this only spends model calls when
  // aiCorrect is on for a recording.
  const translateLoop = createTranslateLoop({
    port: PORT,
    token,
    client: context.client,
    llm: context.llm,
    lifecycle,
    log: logging.makeLogger('translate'),
    logThrottled: logging.logThrottled,
  })
  translateLoop.start()
  ctx.effect(
    () => () => {
      translateLoop.stopEvents()
      translateLoop.stop()
    },
    'recording-minutes: AI correction lifecycle',
  )

  createRecordingApi({
    ctx,
    client: context.client,
    paths,
    token,
    port: PORT,
    log: logging.makeLogger('recording-minutes'),
    generator,
    lifecycle,
  })

  context.log(`recording-minutes ready: data=${paths.dataRoot} models=${paths.models}`)
}
