/**
 * Concatenate the hand-written client module and its scoped stylesheet into
 * the single browser file DSH loads (`client.js`). No transpiler or network
 * dependency is required: browsers already run the source directly.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = readFileSync(join(root, 'src', 'client.js'), 'utf8')
const css = readFileSync(join(root, 'src', 'client.css'), 'utf8')
const banner = '/* dsh-recording-minutes client — generated from src/client.js + src/client.css */\n'
const loader = `
window.__ModuleLoader__.load({
  id: 'dsh-recording-minutes',
  factory(require) {
    const React = require('react')
    return createRecordingClient(React, React.createElement)
  },
})
`
const bundle = `${banner}(function () {\n  var __RM_CSS__ = ${JSON.stringify(css)};\n${source}\n${loader}\n})();\n`
writeFileSync(join(root, 'client.js'), bundle, 'utf8')
process.stdout.write(`built client.js (${Buffer.byteLength(bundle)} bytes)\n`)
