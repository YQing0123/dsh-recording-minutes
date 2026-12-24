# 中英实时识别与可选 X-ASR 模型

本版本把实时字幕拆成两层，避免为了“边说边出字”牺牲终稿准确度：

| 角色 | 模型 | 说明 |
|---|---|---|
| **终稿（固定）** | 内置 SenseVoice int8 | VAD 在停顿处收句后重新识别整段，写入唯一正式字幕；不因选择 X-ASR 而替换终稿模型 |
| **实时草稿（可选）** | X-ASR 中英流式 **480 ms（默认推荐）** | 边说边更新同一条草稿；句末由 SenseVoice 终稿替换，延迟更低 |
| **实时草稿（可选）** | X-ASR 中英流式 **960 ms** | 同一模型的更大分块，草稿更稳一点，但通常晚一点出字 |
| **兼容回退** | SenseVoice 旧预览 | 未安装或未选择 X-ASR、或流式 Worker 出错时回退到整句重解式的预览；它不是增量流式 |

`streamPreview` 仍然默认关闭。关闭时不启动 X-ASR 流式推理，也不产生预览草稿。开启后，X-ASR 草稿是否需要下载取决于用户在「设置 → 本地模型」选择的卡片：

- 新安装的设置默认 `asrLiveModel = x-asr-zh-en-480ms-int8`（默认推荐）。
- 若 480 ms 模型尚未安装，录音时标注 `fallback=model-missing`，并沿用旧的 SenseVoice 整句预览。
- 用户可切到 `x-asr-zh-en-960ms-int8`，或选择「旧 SenseVoice 预览」。
- X-ASR 只用于**中文、英语**实时草稿；其它语种的终稿识别能力仍来自 SenseVoice。当前版本不提供 X-ASR 离线终稿切换。

## 模型与下载

模型元数据只有一份：`lib/asr-catalog.js`。设置页的卡片、尺寸、公开基准和引擎校验都从这里读取；前端构建时由 `scripts/build-client.mjs` 内联同一份数据。

| 模型 ID | 分块 | 下载归档 | 安装后 | 文件 |
|---|---:|---:|---:|---|
| `x-asr-zh-en-480ms-int8` | 480 ms | 133,895,136 B | 169,347,218 B | `encoder.int8.onnx`、`decoder.onnx`、`joiner.int8.onnx`、`tokens.txt`、`bpe.model` |
| `x-asr-zh-en-960ms-int8` | 960 ms | 133,895,831 B | 169,345,153 B | 同上 |

来源是 [Gilgamesh-J/X-ASR](https://github.com/Gilgamesh-J/X-ASR)（Apache-2.0），服务器端 ONNX 包由官方 [sherpa-onnx asr-models](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models) 发布。归档与每个安装文件的 SHA-256 均固定在 `lib/asr-catalog.js`，下载后先校验归档 SHA，再校验解压后的文件大小和内容。下载中是原子安装：`models/asr/.tmp-*/` → 校验 → rename；失败不会破坏已有可用模型。临时归档在安装结束后清理，不保留额外归档。

所有下载（Hugging Face 模型、GitHub 归档、npm 的 ONNX Runtime）统一由 `engine/lib/download.js` 选路：默认先试国内镜像，再回退官方地址；镜像与官方下载最终都经过同一套大小、网页误判与 SHA-256 校验。默认镜像依次是 Hugging Face → `hf-mirror.com`，GitHub → `gh-proxy.org` / `ghproxy.net` / `gh-proxy.com`，npm → `registry.npmmirror.com`。`DSH_RECORDING_MINUTES_HF_MIRROR`（也识别 `HF_ENDPOINT`）、`DSH_RECORDING_MINUTES_GITHUB_MIRROR`、`DSH_RECORDING_MINUTES_NPM_MIRROR` 可替换为自定义镜像，后两项支持逗号分隔多个地址，设为 `off` 则只用官方地址。Windows 通过系统自带的 PowerShell 下载（可走系统代理），失败时把 PowerShell 的原始异常消息单行回传到界面。主机端代理只接受 `{ id }`，模型 URL 由固定目录给出，不接受任意 URL。下载、解压、校验均在引擎进程里异步执行；`/state.download` 持续给出进度，同一时间只允许一个下载任务。

### 接口

- `POST /api/models/asr/download` `{ "id": "x-asr-zh-en-480ms-int8" }` → `202 { started: true }`，已在下载时 `409`；遇到其他参数由引擎校验。
- `POST /api/models/asr/remove` `{ "id": ... }` → 移除已下载模型（内置或当前选中的模型会被拒绝：`builtin-model` / `model-in-use`）。
- `GET /state` 新增 `asrModels`（每个模型的 `installed` / `installedBytes`）与 `asrLive`（`modelId`、`active`、`reason`、`paused`）；`GET /api/settings` 返回 `asrLiveModel`。
- 录音进行中（包括收尾的最后一段识别）向 `POST /settings` 提交不同的 `asrLiveModel` 返回 `409 stop the meeting first`；保存其他设置仍允许。

### 设置与迁移

`asrLiveModel` 已加入 `DEFAULT_SETTINGS`，默认 `x-asr-zh-en-480ms-int8`。旧版 `settings.json` 在加载时会合并新默认值，不需要用户重新配置；`streamPreview` 的旧默认（关闭）保持不变。非法 ID 会被归一化回默认值；迁移测试见 `scripts/test-asr-models.mjs`。

## 性能基准（不是准确率排名）

用 `scripts/bench-asr-live.mjs` 在 16 kHz、10.05 秒的中英混说测试音频（X-ASR 官方包 `test_wavs/0.wav`）上按 **100 ms 帧**喂给模型，`numThreads=2`，每档先跑 1 次预热，再跑 3 次取中位数。RTF = 解码总 CPU 时间 ÷ 音频时长（<1 表示比实时快）。首字延迟按音频起点计，并额外扣除前 640 ms 静音后的“语音起点后”延迟。

| 模型 | RTF ↓ | 语音起点后首字 ↓ | 首字时累计 CPU | 草稿更新次数 | 结束时草稿 |
|---|---:|---:|---:|---:|---|
| `x-asr-zh-en-480ms-int8` | 0.049 | 960 ms | 74 ms | 14 | 昨天是 Monday， today is 礼拜二， the day after tomorrow 是 |
| `x-asr-zh-en-960ms-int8` | 0.034 | 1460 ms | 67 ms | 8 | 昨天是 Monday， today is 礼拜二， the day after tomorrow 是星 |

环境：Apple M1 Pro（arm64）、macOS 26.6.2、Node.js v23.11.0、`sherpa-onnx-node` 1.13.8、CPU provider。数字只代表这台机器和这段音频；没有做热噪声、重口音、真实麦克风回声或长音频的评测。

- 草稿文本末尾没有最后一个字，是因为基准在音频末尾直接停流，没有追加尾部静音；实际录音会由 VAD 收句并由 SenseVoice 终稿补齐。不要把 `draft` 当作准确率结果。
- X-ASR 的公开 WER/CER 来自模型卡（厂商自报），本插件界面展示这些数字并明确标注“非本机实测”；本插件自己的数字只测速度，不测识别准确率。
- 960 ms 档在相同硬件上 RTF 更低、更新更少、草稿略稳，但首字比 480 ms 档晚约 500 ms。用户可按“跟手”或“稳一点”自行选择；首次不下载也能先用 SenseVoice。
- 其余 3 条官方测试音频的短测同样能正常返回中英混说草稿；该结果未写入上表。

复现（没有安装模型或没有 16 kHz 文件时会打印 `SKIP` 并正常退出，不阻塞 CI）：

```bash
# 先在设置页下载两个模型，或用 --models 指向已安装的缓存目录
node scripts/bench-asr-live.mjs --wav /path/to/16k-mono.wav --runs 3 --threads 2
```

## 实现路径

1. `engine/lib/asr-catalog.js`：模型目录、默认/回退选择、基准数据。
2. `engine/lib/asr-models.js`：状态、校验、原子下载/安装/移除、选择策略。
3. `engine/lib/stream-asr-worker.js`：每个录音来源一条 `OnlineRecognizer` 流；只发送增量草稿；不做端点检测（由 VAD 统一收句）。
4. `engine/capture.js`：VAD 分段后的音频帧同时喂给流式 Worker；句末关闭草稿流，SenseVoice 终稿到达后用同一 caption id 替换草稿。`streamPreview` 关闭时不创建流；模型缺失、加载失败或处理异常时回退旧预览。暂停时关闭流，恢复时重新建立。
5. `src/client.js` / `src/client.css`：设置页「本地模型」展示固定终稿卡和 480 / 960 卡片，含大小、分块、延迟/基准表、优势、限制、适用场景；未安装可「下载并切换」，已安装可「确认切换」或「移除」；切换到非当前模型前显示确认面板，说明体积和分块差异；录音中禁用切换。
6. `host/recording-api.js`：安全代理上述接口，并映射 `builtin-model`、`model-in-use` 等错误。

## 验证记录

- `npm test`：静态检查 109 项（87 个 JS 文件）＋ 5 个模型目录/状态/设置迁移测试通过。
- 静态语法：`node --check` 覆盖 `src/client.js`、`host/recording-api.js` 与新引擎文件；重新执行 `npm run build:client` 生成 `client.js`。
- 下载实测：用本地 HTTP 作为 GitHub 镜像，通过真实引擎 `/models/asr/download` 下载 480 ms 归档；`/state.download` 从 0 到完整字节，随后 `asrModels[...].installed=true`，文件通过逐文件 SHA-256 校验。选中模型时移除返回 `409 model-in-use`。
- 流式端到端实测：从测试 WAV 生成 16 kHz PCM 帧，经 `/ingest` WebSocket 喂入真实引擎。480 ms 模型在正式句末前持续产生 `partial: true` 草稿，且多个草稿复用同一 caption id；SenseVoice 终稿到来后用同一 id 覆盖草稿，最终状态 `asrLive.active=false`，无旧预览残留。未安装 960 ms 模型时选择 960，录音标 `fallback=model-missing` 并正常用旧预览出字。`streamPreview=false` 时不运行草稿推理（由连接分支的启用条件与早前未开预览的 E2E 行为覆盖）。
- 设置锁定实测：空闲切换 960→200；开始录音后切回 480→`409 stop the meeting first`；录音中保存无关字段 `threads=6`→200；`/stop`→200；状态回到 `idle` 后再切 480→200。
- 桌面表面：设置页的「本地模型」下包含「可选调优模型 / 识别模型与实时字幕」区；选择 480 / 960 后保存，下一次录音读取 `asrLiveModel`。UI 的视觉回归需要 DSH 桌面重载后人工确认（本会话没有对 DSH 桌面做点击级 UI 自动化）。
