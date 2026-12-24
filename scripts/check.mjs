/**
 * Dependency-free static checks for the recording-minutes plugin.
 * Verifies JavaScript syntax, essential JSON files, vendored browser assets,
 * and the files the Markdown / AI-summary features load at runtime.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const errors = []
let checked = 0

function walkJs(target) {
  const full = join(root, target)
  if (!existsSync(full)) return []
  const st = statSync(full)
  if (st.isFile()) return full.endsWith('.js') || full.endsWith('.mjs') ? [full] : []
  const files = []
  for (const entry of readdirSync(full, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'examples') continue
    const child = join(full, entry.name)
    if (entry.isDirectory()) files.push(...walkJs(relative(root, child)))
    else if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) files.push(child)
  }
  return files
}

const jsFiles = [
  join(root, 'index.js'),
  join(root, 'client.js'),
  ...['host', 'lib', 'engine', 'scripts', 'src'].flatMap(walkJs),
]
for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { cwd: root, stdio: 'pipe' })
    checked += 1
  } catch (error) {
    errors.push(`syntax: ${relative(root, file)}\n${String(error.stderr || error.message).trim().split('\n').slice(0, 4).join('\n')}`)
  }
}

const jsonFiles = [
  'package.json',
  'locale/zh.json',
  'locale/en.json',
  'skills/audio-meeting-minutes/templates/meeting.schema.json',
]
for (const file of jsonFiles) {
  try {
    JSON.parse(readFileSync(join(root, file), 'utf8'))
    checked += 1
  } catch (error) {
    errors.push(`json: ${file}: ${error.message}`)
  }
}

const required = [
  'src/client.js',
  'src/client.css',
  'client.js',
  'vendor/markdown-it.min.js',
  'vendor/markdown-it-task-lists.min.js',
  'vendor/markdown-it-footnote.min.js',
  'vendor/purify.min.js',
  'vendor/mermaid.min.js',
  'skills/audio-meeting-minutes/SKILL.md',
  'skills/audio-meeting-minutes/scripts/render.py',
  'skills/audio-meeting-minutes/scripts/validate_meeting.py',
  'skills/audio-meeting-minutes/assets/dsh-theme.css',
  'skills/audio-meeting-minutes/assets/dossier.css',
  'skills/audio-meeting-minutes/assets/dossier.js',
  'sidecar/macos/macos-manifest.json',
  'engine/live-speakers.js',
  'engine/lib/asr-worker.js',
  'engine/lib/voiceprint-worker.js',
  'lib/asr-catalog.js',
  'engine/lib/asr-models.js',
  'engine/lib/stream-asr-worker.js',
  'engine/import-audio.js',
  'engine/routes/import.js',
  'engine/lib/import-audio-worker.js',
  'scripts/test-asr-models.mjs',
  'scripts/bench-asr-live.mjs',
]
for (const file of required) {
  if (!existsSync(join(root, file))) errors.push(`missing: ${file}`)
  else checked += 1
}

const clientSource = readFileSync(join(root, 'src/client.js'), 'utf8')
if (!clientSource.includes('function MarkdownReader(')) errors.push('markdown: MarkdownReader is missing from src/client.js')
if (!clientSource.includes('收起目录')) errors.push('markdown: collapsible table-of-contents control is missing')
if (!clientSource.includes('mermaid.run(')) errors.push('mermaid: renderer hook is missing')
const styleSource = readFileSync(join(root, 'src/client.css'), 'utf8')
if (!styleSource.includes('.rm-md-mermaid')) errors.push('markdown: Mermaid styles are missing')
if (!clientSource.includes('function SettingsView(') || !clientSource.includes('rm-settings-page')) {
  errors.push('settings: global settings page is missing from src/client.js')
}
if (!clientSource.includes('rm-live-speaker-btn') || !clientSource.includes('rm-overlay-toggle')) {
  errors.push('live: live speaker editing / overlay switch UI is missing')
}
if (!clientSource.includes('function AsrSetupSection(') || !clientSource.includes('__RM_ASR_CATALOG__')) {
  errors.push('asr: optional model chooser is missing from src/client.js')
}
if (!styleSource.includes('.rm-settings-layout') || !styleSource.includes('.rm-live-roster')) {
  errors.push('settings: settings / live speaker styles are missing')
}
if (!styleSource.includes('.rm-asr-card')) errors.push('asr: model chooser styles are missing')
if (!readFileSync(join(root, 'lib/contracts.js'), 'utf8').includes('overlayEnabled: false')) {
  errors.push('settings: subtitle overlay must be disabled by default')
}
if (!readFileSync(join(root, 'host/recording-api.js'), 'utf8').includes("'/api/settings'")) {
  errors.push('settings: host settings API route is missing')
}
if (!readFileSync(join(root, 'host/recording-api.js'), 'utf8').includes("'/api/models/asr/download'")) {
  errors.push('asr: host optional-model download API route is missing')
}
if (!readFileSync(join(root, 'engine/runtime.js'), 'utf8').includes('createLiveSpeakers')) {
  errors.push('live: live speaker service is not wired into the engine runtime')
}
if (!readFileSync(join(root, 'skills/audio-meeting-minutes/scripts/render.py'), 'utf8').includes('dsh-theme.css')) {
  errors.push('summary: render.py does not include dsh-theme.css')
}
if (!readFileSync(join(root, 'engine/capture.js'), 'utf8').includes('stream-asr-worker.js')) {
  errors.push('asr: streaming worker is not wired into capture')
}
if (
  !clientSource.includes('导入音频解析') ||
  !clientSource.includes('支持 WAV、FLAC、MP3、AAC 等格式') ||
  !clientSource.includes('rm-history-import-btn') ||
  !clientSource.includes('function uploadAudioFile(')
) {
  errors.push('import: history-header audio import action is missing from src/client.js')
}
if (!styleSource.includes('.rm-history-tools') || !styleSource.includes('.rm-history-import-btn') || !styleSource.includes('.rm-import-detail-box')) {
  errors.push('import: history-header action or shared detail styles are missing')
}
if (clientSource.includes('rm-import-section') || styleSource.includes('.rm-import-section')) {
  errors.push('import: oversized home import panel must stay removed')
}
const hostSource = readFileSync(join(root, 'host/recording-api.js'), 'utf8')
if (!hostSource.includes("'/api/import/audio'") || !hostSource.includes('async function importAudioUpload(')) {
  errors.push('import: host audio upload route is missing')
}
if (!hostSource.includes('handlePublicSummary') || !hostSource.includes("'/recording-minutes-public'")) {
  errors.push('summary: signed public HTML route is missing')
}
if (!readFileSync(join(root, 'engine/runtime.js'), 'utf8').includes('createImportAudio')) {
  errors.push('import: import service is not wired into the engine runtime')
}

if (errors.length) {
  console.error(`check failed (${errors.length} issue${errors.length === 1 ? '' : 's'}, ${checked} checks passed)`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log(`check passed: ${checked} checks across ${jsFiles.length} JavaScript files`)
