/**
 * Dependency-free checks for download mirrors. Run with: npm run test:download
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { candidateUrls, downloadFile } from '../engine/lib/download.js'

const HF_FILE =
  'https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/tokens.txt'
const GH_FILE =
  'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-x-asr-480ms-streaming-zipformer-transducer-zh-en-punct-int8-2026-06-05.tar.bz2'
const NPM_FILE = 'https://registry.npmjs.org/onnxruntime-node/-/onnxruntime-node-1.31.1.tgz'

test('Hugging Face 默认先试 hf-mirror，再回退官方地址', () => {
  assert.deepEqual(candidateUrls(HF_FILE, {}), [
    `https://hf-mirror.com/${HF_FILE.slice('https://huggingface.co/'.length)}`,
    HF_FILE,
  ])
})

test('自定义 Hugging Face 镜像支持逗号分隔、HF_ENDPOINT 和关闭镜像', () => {
  const path = HF_FILE.slice('https://huggingface.co/'.length)
  assert.deepEqual(
    candidateUrls(HF_FILE, { DSH_RECORDING_MINUTES_HF_MIRROR: 'https://a.example/hf/, https://b.example/hf/' }),
    [`https://a.example/hf/${path}`, `https://b.example/hf/${path}`, HF_FILE],
  )
  assert.deepEqual(candidateUrls(HF_FILE, { HF_ENDPOINT: 'https://hub.example/' }), [
    `https://hub.example/${path}`,
    HF_FILE,
  ])
  assert.deepEqual(candidateUrls(HF_FILE, { DSH_RECORDING_MINUTES_HF_MIRROR: 'off' }), [HF_FILE])
})

test('GitHub 默认按镜像列表尝试并保留官方地址作为最后回退', () => {
  assert.deepEqual(candidateUrls(GH_FILE, {}), [
    `https://gh-proxy.org/${GH_FILE}`,
    `https://ghproxy.net/${GH_FILE}`,
    `https://gh-proxy.com/${GH_FILE}`,
    GH_FILE,
  ])
  assert.deepEqual(
    candidateUrls(GH_FILE, { DSH_RECORDING_MINUTES_GITHUB_MIRROR: 'https://proxy.example/,https://two.example' }),
    [`https://proxy.example/${GH_FILE}`, `https://two.example/${GH_FILE}`, GH_FILE],
  )
  assert.deepEqual(candidateUrls(GH_FILE, { DSH_RECORDING_MINUTES_GITHUB_MIRROR: 'off' }), [GH_FILE])
})

test('npm 包默认先走 npmmirror，再回退 registry.npmjs.org', () => {
  const path = NPM_FILE.slice('https://registry.npmjs.org/'.length)
  assert.deepEqual(candidateUrls(NPM_FILE, {}), [`https://registry.npmmirror.com/${path}`, NPM_FILE])
  assert.deepEqual(candidateUrls(NPM_FILE, { DSH_RECORDING_MINUTES_NPM_MIRROR: 'https://npm.example' }), [
    `https://npm.example/${path}`,
    NPM_FILE,
  ])
  assert.deepEqual(candidateUrls(NPM_FILE, { DSH_RECORDING_MINUTES_NPM_MIRROR: 'off' }), [NPM_FILE])
})

test('其它地址不加镜像', () => {
  const url = 'https://example.com/model.bin'
  assert.deepEqual(candidateUrls(url, {}), [url])
})

test(
  '镜像返回网页时自动回退到官方地址并写入有效文件',
  { skip: process.platform === 'win32' },
  async () => {
    const dir = mkdtempSync(join(tmpdir(), 'dsh-download-'))
    const target = join(dir, 'tokens.txt')
    const originalFetch = globalThis.fetch
    const previousHf = process.env.DSH_RECORDING_MINUTES_HF_MIRROR
    const previousEndpoint = process.env.HF_ENDPOINT
    delete process.env.DSH_RECORDING_MINUTES_HF_MIRROR
    delete process.env.HF_ENDPOINT
    const seen = []
    globalThis.fetch = async url => {
      seen.push(String(url))
      if (String(url).startsWith('https://hf-mirror.com/')) {
        return new Response('<!doctype html><title>blocked</title>', { status: 200 })
      }
      return new Response(Buffer.from('real-model-bytes'), { status: 200 })
    }
    try {
      await downloadFile(HF_FILE, target, () => {})
      assert.equal(readFileSync(target, 'utf8'), 'real-model-bytes')
      assert.deepEqual(seen, [
        `https://hf-mirror.com/${HF_FILE.slice('https://huggingface.co/'.length)}`,
        HF_FILE,
      ])
    } finally {
      globalThis.fetch = originalFetch
      if (previousHf === undefined) delete process.env.DSH_RECORDING_MINUTES_HF_MIRROR
      else process.env.DSH_RECORDING_MINUTES_HF_MIRROR = previousHf
      if (previousEndpoint === undefined) delete process.env.HF_ENDPOINT
      else process.env.HF_ENDPOINT = previousEndpoint
      rmSync(dir, { recursive: true, force: true })
    }
  },
)
