/**
 * The single catalogue behind ASR model status, downloads, settings and UI.
 *
 * This module is deliberately dependency-free: the browser bundle imports the
 * same metadata at build time, while the engine imports it at runtime. Do not
 * copy model sizes or benchmark numbers into another file.
 *
 * X-ASR sizes and file hashes below were measured from the official
 * sherpa-onnx ONNX archives published for tag `asr-models` (2026-06-05).
 */

export const ASR_SOURCE_URL = 'https://github.com/Gilgamesh-J/X-ASR'
export const ASR_RELEASE_URL = 'https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models'

export const DEFAULT_LIVE_ASR_MODEL = 'x-asr-zh-en-480ms-int8'
export const DEFAULT_FINAL_ASR_MODEL = 'sensevoice'
/** The built-in model can still produce the old, non-incremental preview. */
export const LEGACY_LIVE_ASR_MODEL = 'sensevoice'

const RELEASE = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/'

const X_ASR_480_FILES = Object.freeze([
  Object.freeze({ path: 'encoder.int8.onnx', bytes: 155278641, sha256: '908596dcc137a73b95be908ca55e88caa1b3dbbe8027c171615f4b0609c5eb1e' }),
  Object.freeze({ path: 'decoder.onnx', bytes: 11309084, sha256: 'a1cbc9eac2d5e3fb6617a218c67ad6daaa7f4e0fd225f08b2c22ab0413c8c257' }),
  Object.freeze({ path: 'joiner.int8.onnx', bytes: 2581422, sha256: 'aedb7fa697b2ab43f20499826fff7c997eea7d67db77be97769aeeeb726e63b3' }),
  Object.freeze({ path: 'tokens.txt', bytes: 58806, sha256: 'b818a60878b9aae978cbb8ad594acbd403d76d1af2e31ef4197c84e2dbdba27c' }),
  Object.freeze({ path: 'bpe.model', bytes: 119265, sha256: 'f87a38025a5fdd1e4e9591f6a44bb81295097ce0b80df6f4ab9f44e52c64ca5f' }),
])

const X_ASR_960_FILES = Object.freeze([
  Object.freeze({ path: 'encoder.int8.onnx', bytes: 155276576, sha256: '017e3cf23097302dbc57ebd72cf4a209cf55c367920669e2d9ce9c0381a96ddd' }),
  Object.freeze({ path: 'decoder.onnx', bytes: 11309084, sha256: 'a1cbc9eac2d5e3fb6617a218c67ad6daaa7f4e0fd225f08b2c22ab0413c8c257' }),
  Object.freeze({ path: 'joiner.int8.onnx', bytes: 2581422, sha256: 'aedb7fa697b2ab43f20499826fff7c997eea7d67db77be97769aeeeb726e63b3' }),
  Object.freeze({ path: 'tokens.txt', bytes: 58806, sha256: 'b818a60878b9aae978cbb8ad594acbd403d76d1af2e31ef4197c84e2dbdba27c' }),
  Object.freeze({ path: 'bpe.model', bytes: 119265, sha256: 'f87a38025a5fdd1e4e9591f6a44bb81295097ce0b80df6f4ab9f44e52c64ca5f' }),
])

const xAsr = (id, name, chunkMs, bytes, archiveBytes, archiveSha, files, text) => ({
  id,
  name,
  shortName: `X-ASR ${chunkMs}ms`,
  roles: Object.freeze(['live']),
  engine: 'x-asr',
  engineVersion: '2026-06-05',
  builtin: false,
  recommended: chunkMs === 480,
  chunkMs,
  languages: '中文、英语',
  license: 'Apache-2.0（模型与上游 X-ASR 项目）',
  source: ASR_SOURCE_URL,
  downloadBytes: archiveBytes,
  installedBytes: bytes,
  archive: Object.freeze({
    url: `${RELEASE}sherpa-onnx-x-asr-${chunkMs}ms-streaming-zipformer-transducer-zh-en-punct-int8-2026-06-05.tar.bz2`,
    bytes: archiveBytes,
    sha256: archiveSha,
  }),
  files,
  ...text,
})

export const ASR_MODELS = Object.freeze([
  {
    id: 'sensevoice',
    name: 'SenseVoice int8',
    shortName: 'SenseVoice',
    roles: Object.freeze(['final', 'legacy-live']),
    engine: 'sensevoice',
    engineVersion: '2024-07-17',
    builtin: true,
    recommended: true,
    chunkMs: null,
    languages: '中文、英语、粤语、日语、韩语',
    license: 'SenseVoice 上游许可（随内置模型包）',
    source: 'https://github.com/FunAudioLLM/SenseVoice',
    downloadBytes: 0,
    installedBytes: 239549735,
    archive: null,
    files: null,
    description: '已内置的 SenseVoiceSmall int8：VAD 句末重新识别整段作为终稿，也是没有 X-ASR 时的旧预览回退。',
    advantages: Object.freeze([
      '不额外占用下载空间，作为终稿和兜底始终可用',
      '支持中文、英语、粤语、日语、韩语，带标点',
      '非自回归离线识别，整句终稿通常很快',
    ]),
    limits: Object.freeze([
      '旧预览是“反复离线重解整句”，不是增量流式',
      '通过 VAD 停顿切句，句末才有可靠终稿',
    ]),
    bestFor: '终稿默认、无 X-ASR 时的兼容回退',
    speedLabel: '离线终稿 · 句末出字',
    speedDetail: '旧预览每个可见更新约 1.2 秒节流；SenseVoice 官方称 10 秒音频约 70ms（非本机实测）',
    benchmarkId: 'sensevoice',
  },
  xAsr(
    'x-asr-zh-en-480ms-int8',
    'X-ASR 中英流式 480ms（推荐）',
    480,
    169347218,
    133895136,
    'fa5f63d618e5a01526e275a358bb7772e403f84808a4769fba52cffd8160bf74',
    X_ASR_480_FILES,
    {
      description: '0.16B 中英双语的真正在线流式识别，480ms 分块；边说边出草稿，VAD 句末再由 SenseVoice 刷新终稿。',
      advantages: Object.freeze([
        '真流式：首字快，说话过程中持续更新，不用等 VAD 停顿',
        '中英混说、标点与英文大小写；下载安装约 169 MB',
        '相比 960ms 档延迟更低，适合实时字幕',
      ]),
      limits: Object.freeze([
        '只支持中文和英语，不支持日语、粤语等其它语种',
        '流式草稿准确率低于离线终稿；终稿仍会由 SenseVoice 覆盖',
      ]),
      bestFor: '默认推荐：会议/课堂里优先追求“跟手”的实时字幕',
      speedLabel: '真流式 · 480ms 分块',
      speedDetail: '每约 480ms 音频推进一次草稿；公开基准为厂商自报，不代表本机延迟',
      benchmarkId: 'x-asr-480',
    },
  ),
  xAsr(
    'x-asr-zh-en-960ms-int8',
    'X-ASR 中英流式 960ms',
    960,
    169345153,
    133895831,
    '0a92b798bd6801c333c7ce8aebf5ba769bfe7f3f3511699a67837b2288428603',
    X_ASR_960_FILES,
    {
      description: '同一 X-ASR 中英流式模型的 960ms 分块档：用略高的首字延迟换更稳的草稿。',
      advantages: Object.freeze([
        '真流式、中英混说、标点与英文大小写；与 480ms 共用同一接口',
        '模型卡自报五项公开基准平均低于 480ms 档，适合更看重草稿稳定的人',
      ]),
      limits: Object.freeze([
        '只支持中文和英语',
        '分块更长，首字延迟和更新间隔通常高于 480ms 档',
      ]),
      bestFor: '准确率优先的实时草稿；能接受比 480ms 档稍晚一点',
      speedLabel: '真流式 · 960ms 分块',
      speedDetail: '每约 960ms 音频推进一次草稿；公开基准为厂商自报，不代表本机延迟',
      benchmarkId: 'x-asr-960',
    },
  ),
])

export const ASR_MODEL_BY_ID = Object.freeze(
  Object.fromEntries(ASR_MODELS.map(model => [model.id, model])),
)

/**
 * Public benchmark reference data, not a local measurement. The columns are
 * kept in the order used by the X-ASR model card. Lower is better.
 */
export const ASR_BENCHMARKS = Object.freeze({
  source: 'X-ASR 官方模型卡（厂商自报，非本机实测）',
  sourceUrl: ASR_SOURCE_URL,
  note: '不同测试集、不同训练数据，不能直接当作同一排名；LibriSpeech 与 GigaSpeech 为英文 WER，WenetSpeech 为中文 CER，单位均为 %（越低越好）。',
  columns: Object.freeze([
    { key: 'lsClean', label: 'LS clean', title: 'LibriSpeech clean（英文 WER %）', unit: 'WER %' },
    { key: 'lsOther', label: 'LS other', title: 'LibriSpeech other（英文 WER %）', unit: 'WER %' },
    { key: 'gigaSpeech', label: 'GigaSpeech', title: 'GigaSpeech（英文 WER %）', unit: 'WER %' },
    { key: 'wenetNet', label: 'Wenet net', title: 'WenetSpeech net（中文 CER %）', unit: 'CER %' },
    { key: 'wenetMeeting', label: 'Wenet meeting', title: 'WenetSpeech meeting（中文 CER %）', unit: 'CER %' },
  ]),
  results: Object.freeze({
    'x-asr-480': Object.freeze({ lsClean: 3.14, lsOther: 7.57, gigaSpeech: 9.77, wenetNet: 7.38, wenetMeeting: 9.31 }),
    'x-asr-960': Object.freeze({ lsClean: 3.12, lsOther: 7.22, gigaSpeech: 9.62, wenetNet: 6.96, wenetMeeting: 8.84 }),
    'x-asr-offline': Object.freeze({ lsClean: 2.56, lsOther: 5.56, gigaSpeech: 9.17, wenetNet: 5.83, wenetMeeting: 7.06 }),
    sensevoice: Object.freeze({ lsClean: 3.16, lsOther: 7.21, gigaSpeech: 11.24, wenetNet: 5.73, wenetMeeting: 6.47 }),
  }),
})

export function asrModelById(id) {
  return Object.prototype.hasOwnProperty.call(ASR_MODEL_BY_ID, id) ? ASR_MODEL_BY_ID[id] : null
}

export function isLiveAsrModel(id) {
  const model = asrModelById(id)
  return Boolean(model && model.roles.includes('live'))
}

export function isLegacyLiveAsrModel(id) {
  const model = asrModelById(id)
  return Boolean(model && model.roles.includes('legacy-live'))
}

export function isFinalAsrModel(id) {
  const model = asrModelById(id)
  return Boolean(model && model.roles.includes('final'))
}

export function benchmarkForModel(model) {
  if (!model || !model.benchmarkId) return null
  return ASR_BENCHMARKS.results[model.benchmarkId] || null
}

export function formatBytes(bytes) {
  const value = Number(bytes) || 0
  if (value >= 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)} MB`
  if (value >= 1024) return `${Math.round(value / 1024)} KB`
  return `${value} B`
}
