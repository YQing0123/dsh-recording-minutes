/**
 * Lightweight, dependency-free checks for the optional ASR model catalogue.
 * Run with: npm run test:asr
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync, truncateSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  ASR_BENCHMARKS,
  ASR_MODELS,
  DEFAULT_FINAL_ASR_MODEL,
  DEFAULT_LIVE_ASR_MODEL,
  asrModelById,
} from '../lib/asr-catalog.js'
import {
  asrFiles,
  asrModelDir,
  asrModelSizeOnDisk,
  asrModelStatus,
  resolveFinalAsr,
  resolveLiveAsr,
} from '../engine/lib/asr-models.js'
import { DEFAULT_SETTINGS } from '../lib/contracts.js'
import { applySettingsPatch, migrateSettings } from '../engine/settings-store.js'

function fakeModelFiles(root, id) {
  const model = asrModelById(id)
  const dir = asrModelDir(root, id)
  mkdirSync(dir, { recursive: true })
  for (const file of model.files) {
    const target = join(dir, file.path)
    writeFileSync(target, '')
    truncateSync(target, file.bytes)
  }
}

test('catalogue exposes only the two X-ASR live tiers and keeps SenseVoice built in', () => {
  assert.equal(DEFAULT_LIVE_ASR_MODEL, 'x-asr-zh-en-480ms-int8')
  assert.equal(DEFAULT_FINAL_ASR_MODEL, 'sensevoice')
  assert.deepEqual(
    ASR_MODELS.filter(model => model.roles.includes('live')).map(model => model.id),
    ['x-asr-zh-en-480ms-int8', 'x-asr-zh-en-960ms-int8'],
  )
  assert.equal(asrModelById('x-asr-zh-en-offline-int8'), null)
  assert.equal(asrModelById('sensevoice').builtin, true)
})

test('model sizes and file lists are internally consistent', () => {
  for (const model of ASR_MODELS) {
    if (model.builtin) continue
    assert.ok(model.files.length > 0, model.id)
    assert.equal(
      model.files.reduce((sum, file) => sum + file.bytes, 0),
      model.installedBytes,
      `${model.id} installed size`,
    )
    assert.match(model.archive.sha256, /^[a-f0-9]{64}$/)
    assert.doesNotThrow(() => new URL(model.archive.url))
    assert.equal(model.downloadBytes, model.archive.bytes)
    for (const file of model.files) assert.match(file.sha256, /^[a-f0-9]{64}$/)
  }
})

test('public benchmark numbers stay the vendor-reported figures', () => {
  assert.equal(ASR_BENCHMARKS.results['x-asr-480'].lsClean, 3.14)
  assert.equal(ASR_BENCHMARKS.results['x-asr-480'].wenetMeeting, 9.31)
  assert.equal(ASR_BENCHMARKS.results['x-asr-960'].lsClean, 3.12)
  assert.equal(ASR_BENCHMARKS.results['x-asr-960'].wenetMeeting, 8.84)
  assert.match(ASR_BENCHMARKS.source, /官方模型卡/)
})

test('status, resolution and fallback do not pretend a missing model is ready', () => {
  const root = mkdtempSync(join(tmpdir(), 'dsh-asr-status-'))
  try {
    const empty = asrModelStatus(root)
    assert.equal(empty[DEFAULT_LIVE_ASR_MODEL].installed, false)
    assert.equal(resolveLiveAsr(root, { asrLiveModel: DEFAULT_LIVE_ASR_MODEL }).installed, false)
    assert.equal(resolveFinalAsr(root, { asrFinalModel: 'sensevoice' }).id, 'sensevoice')

    fakeModelFiles(root, DEFAULT_LIVE_ASR_MODEL)
    const ready = asrModelStatus(root)
    assert.equal(ready[DEFAULT_LIVE_ASR_MODEL].installed, true)
    assert.equal(ready[DEFAULT_LIVE_ASR_MODEL].installedBytes, asrModelById(DEFAULT_LIVE_ASR_MODEL).installedBytes)
    assert.equal(asrModelSizeOnDisk(root, DEFAULT_LIVE_ASR_MODEL), asrModelById(DEFAULT_LIVE_ASR_MODEL).installedBytes)
    assert.equal(resolveLiveAsr(root, { asrLiveModel: DEFAULT_LIVE_ASR_MODEL }).installed, true)
    assert.match(asrFiles(root, DEFAULT_LIVE_ASR_MODEL).encoder, /encoder\.int8\.onnx$/)
    assert.equal(resolveFinalAsr(root, { asrFinalModel: 'not-a-model' }).id, 'sensevoice')
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('settings persist the choice and normalise invalid or legacy values', () => {
  const settings = { ...DEFAULT_SETTINGS }
  assert.equal(settings.asrLiveModel, DEFAULT_LIVE_ASR_MODEL)
  applySettingsPatch(settings, { asrLiveModel: 'x-asr-zh-en-960ms-int8' })
  assert.equal(settings.asrLiveModel, 'x-asr-zh-en-960ms-int8')
  applySettingsPatch(settings, { asrLiveModel: 'invalid' })
  assert.equal(settings.asrLiveModel, DEFAULT_LIVE_ASR_MODEL)

  const old = migrateSettings(
    { settingsVersion: 5, threads: 7, streamPreview: true, overlayEnabled: false },
    'darwin',
  )
  assert.equal(old.asrLiveModel, DEFAULT_LIVE_ASR_MODEL)
  assert.equal(old.asrFinalModel, 'sensevoice')
  assert.equal(old.threads, 7)
  assert.equal(old.streamPreview, true)
})
