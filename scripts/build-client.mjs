/**
 * Concatenate the hand-written client module and its scoped stylesheet into
 * the single browser file DSH loads (`client.js`). No transpiler or network
 * dependency is required: browsers already run the source directly.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createNoteTools } from '../src/notes.js'
import { createMeetingTools } from '../src/meeting-tools.js'
import {
  ASR_BENCHMARKS,
  ASR_MODELS,
  DEFAULT_FINAL_ASR_MODEL,
  DEFAULT_LIVE_ASR_MODEL,
  LEGACY_LIVE_ASR_MODEL,
} from '../lib/asr-catalog.js'

import { createAudioPump } from '../src/audio-pump.js'
const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = `${createAudioPump.toString()}\n${createNoteTools.toString()}\n${createMeetingTools.toString()}\n${readFileSync(join(root, 'src', 'client.js'), 'utf8')}`
const css = readFileSync(join(root, 'src', 'client.css'), 'utf8')
const banner = '/* dsh-recording-minutes client — generated from src/client.js + src/client.css */\n'
const asrCatalog = {
  models: ASR_MODELS,
  benchmarks: ASR_BENCHMARKS,
  defaults: {
    live: DEFAULT_LIVE_ASR_MODEL,
    final: DEFAULT_FINAL_ASR_MODEL,
    legacy: LEGACY_LIVE_ASR_MODEL,
  },
}
const loader = `
window.__ModuleLoader__.load({
  id: 'dsh-recording-minutes',
  factory(require) {
    const React = require('react')
    return createRecordingClient(React, React.createElement)
  },
})
`
const bundle = `${banner}(function () {\n  var __RM_CSS__ = ${JSON.stringify(css)};\n  var __RM_ASR_CATALOG__ = ${JSON.stringify(asrCatalog)};\n${source}\n${loader}\n})();\n`
writeFileSync(join(root, 'client.js'), bundle, 'utf8')
process.stdout.write(`built client.js (${Buffer.byteLength(bundle)} bytes)\n`)
