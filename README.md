# 录音纪要 · dsh-recording-minutes

面向 DeepSeek Harness 的本地实时录音纪要插件。左侧栏入口名为 **录音纪要**：首页开始录音、导入本地音频文件、管理历史，右上角「设置」管理全局偏好。录音进行中只显示「左侧录音控制台 + 实时转写」「右侧 Markdown 会议笔记」两栏，音量波形、暂停 / 继续 / 结束并保存、系统录音 / 麦克风开关都在左栏；讲话人在录音中就会显示，并且可以直接点标签改名。结束并保存后才进入录音详情，左侧是原始录音回放、音频下载和带说话人标记的逐字稿，右侧是 AI 图文总结、可渲染 Markdown 的录音纪要和笔记。语音识别与说话人分离在本机完成，AI 总结调用 DSH 已经配置好的模型。

**豆包工作录音纪要的平替**：把会议录音变成一份详细的会议纪要总结。dsh-recording-minutes 将录音、实时转写、讲话人区分、会中 Markdown 笔记和会后 AI 总结放在同一个工作流里；结束后可生成详细的中文图文纪要，包含核心结论、讨论要点、待办事项、待确认问题与可追溯的依据索引，并按内置 `audio-meeting-minutes` skill 输出可离线打开的单文件 HTML。

> **从 npm 安装（推荐）**：[`dsh-recording-minutes`](https://www.npmjs.com/package/dsh-recording-minutes)。打开 DSH 的「插件 → 添加插件」，输入 `dsh-recording-minutes` 即可安装；也可以在终端运行 `dsh plugin --profile <你的 profile> add dsh-recording-minutes`。详见下方[安装与使用](#安装与使用)。

引擎与 macOS 系统声音侧车参考了 [dsh-meeting](https://github.com/ZjzMisaka/dsh-meeting)，本插件使用独立的包名、数据目录、模型缓存与端口，避免和参考插件相互覆盖。

![录音纪要首页](docs/screenshots/home.png)

*README 截图中的 DeepSeek 左侧工作区列表和账户头像已隐藏。*

## 功能

| 模块 | 能力 |
|---|---|
| 首页 | 左侧 DSH 菜单「录音纪要」；大按钮「开始录音纪要」；系统录音 / 麦克风开关；历史列表显示标题、时间、时长、逐字稿数、「查看详情」及确认删除入口；未完成录音可回到当前录音或结束保存 |
| 本地音频导入 | 「历史录音纪要」标题行右侧的「导入音频解析」按钮旁会显示支持的格式。点击后可选择 WAV、FLAC、MP3、AAC、M4A，以及 MP4、MOV、WebM、MKV、OGG/OPUS、WMA、AIFF（仅提取音轨）；转换后自动创建一条普通会议记录并生成逐字稿。说话人自动识别、逐字稿编辑/改名、重新识别说话人和手动生成 AI 图文总结都沿用录音记录的同一套能力 |
| 录音中（左栏） | 录音控制台内完成录音、暂停 / 继续、结束并保存；暂停期间不计时、不采集、不转写；音量条随输入实时变化；系统录音、麦克风开关可就地打开或关闭，并保证至少保留一项 |
| 录音中（右栏） | 只有 Markdown 会议笔记；提供快捷格式菜单：标题层级、字号、加粗、斜体、删除线、行内代码、代码块、有序 / 无序列表、待办、引用和链接；继续保留 1.1 秒自动保存与手动保存 |
| 实时转写 | 左栏显示带时间戳、来源轨（麦克风）和发言人的文字。默认关闭「实时浮现字幕」，届时只在停顿或换气后由 SenseVoice / Silero VAD 显示整句；开启后，已下载 X-ASR 流式模型（推荐 480ms；960ms 更稳但要更晚一点出字）会边说边出增量草稿，VAD 句末再由 SenseVoice 重识别同一句并替换为终稿。未安装 X-ASR 或流式失败时，自动回退到旧的 SenseVoice 整句预览。WeSpeaker 声纹在录音过程中实时聚类，先说第一句就会建立「发言人 1」，识别到不同声纹会自动增加「发言人 2…」 |
| 低耗引擎 | 正式识别与旧预览共用**一个常驻 SenseVoice Worker**（2 线程）；可选 X-ASR 草稿使用独立的常驻流式 Worker，音频接收、落盘、暂停/停止不等待模型。流式草稿每路只保留最新一条，正式字幕优先；旧预览最多同时一个且过期结果丢弃，解码前先做音量门；不为每段音频启动线程或同步占用主事件循环 |
| AI 实时纠错 | 「设置 → AI 纠错」开启后，用 DSH 已配置的模型校对已定稿字幕的错别字、专名和标点；校正成功后直接替换页面中的上一条显示，同时保留带 `AI 已校正` 标记与原始识别文本。录音中的预览片段不送纠错；可配置纠错模型、速度与术语提示词 |
| 远场拾音 | 「设置 → 音频与远场」默认开启：降低轻声片段进入识别的音量门槛，麦克风轨在降噪前增加低切、自适应音量均衡与软限幅，并放宽 VAD 的安静/结束判定；使用原生「原始」麦克风处理时不做增益，会议室收音更清楚时可在设置关闭 |
| 讲话人标记 | 名册中的每位讲话人和逐字稿中的每段发言都有编辑入口：已标记的可改名或换到已有讲话人，尚未标记的「麦克风」片段可指定给已有讲话人或新增讲话人。录音中和结束后都可修改，逐字稿、历史与 AI 总结共用该名称 |
| 声纹建档与自动识别 | 在讲话人弹窗填写姓名并勾选「记住这个声音，下次自动识别」，保存后会从该讲话人的清晰片段生成声纹档案。之后的录音在完成实时说话人聚类后自动比对声纹，匹配成功就在逐字稿、名册和历史摘要里直接显示姓名。声纹只保存在本机；弹窗中可恢复自动标记，全局设置中可填写预计人数或关闭会中声纹匹配 |
| 全局设置 | 首页右上角「设置」进入，六项目录：**本地模型**（核心模型状态与下载、X-ASR 480ms / 960ms 的下载 / 移除 / 切换与模型对比、识别语言、精修线程默认 4、实时浮现字幕）、**音频与远场**（麦克风设备与处理、远场拾音增强、系统声音单独成轨）、**AI 纠错**（开关、纠错模型、响应速度、纠错提示词）、**AI 纪要**、**说话人**、**字幕浮窗**。模型切换先展示确认面板，保存后从下一场录音生效；录音进行中锁定切换。保存后写入本机 `settings.json`，音频/语言配置在下一场录音生效 |
| 刷新界面 | 首页、录音中、录音详情和全局设置右上角都有「刷新界面」按钮；在插件页按 `⌘R` / `Ctrl+R` 也可重新加载整个 DSH 页面，用来载入刚刚重新构建的插件前端。录音进行中会阻止刷新并提示先结束并保存录音 |
| 删除录音纪要 | 历史列表每行「查看详情」右侧的「删除」按钮会先弹出确认框，列明将删除该会的录音、逐字稿、Markdown 纪要、笔记和 AI 总结；取消、点遮罩或按 Esc 不删除，确认后永久删除会议目录并刷新列表。录音中删除按钮不可用；录音生成或说话人处理仍占用该会议时，服务端会拒绝并提示稍后重试 |
| 字幕浮窗 | 屏幕中央的桌面字幕条**默认关闭**，不再遮挡或干扰录音页；需要时可在全局设置的「字幕浮窗」重新开启，或在录音页右上角的「字幕浮窗：关 / 开」一键切换。升级自旧版本时会自动关闭此前默认开启的浮窗 |
| 录音纪要（Markdown） | 右侧「录音纪要」标签默认进入 **渲染预览**；支持标题、段落、粗斜体、链接、列表、任务清单、表格、引用、行内代码、代码块、脚注；长表格横向滚动 |
| 标题导航 | 预览左侧自动生成文档目录；滚动时高亮当前章节；点标题滚动定位；「收起目录 / 展开目录」可展开或收起导航栏；支持 h1–h6 层级缩进 |
| Mermaid | 在 Markdown 中写 ` ```mermaid ` 代码块即可渲染流程图 / 时序图 / 状态图等；图下方可展开查看源码；语法错误只影响当前图表并显示可读的错误提示，不打断其他内容渲染 |
| 录音详情（结束后） | 左栏「录音转写」带原始录音 `<audio>` 回放、播放时间和「下载音频」按钮（原格式 WAV 附件）；逐字稿与讲话人姓名可继续编辑；右栏「AI 总结 / 录音纪要 / 笔记」沿用原有布局 |
| 编辑与笔记 | 「预览 / 编辑」分段切换；正文与笔记都在 1.1 秒防抖后自动保存，并保留手动「保存」；未保存状态、保存错误可见 |
| AI 图文总结 | 按内置 `audio-meeting-minutes` skill 生成 `meeting.json` → 校验 → 单文件 `summary.html`；插件内 iframe 渲染，「新标签页打开」通过带短期签名的公开只读链接在浏览器新标签页打开（不把 DSH 登录态或 API 凭据暴露到 URL）；保留 skill 的章节、脑图 / 结构图、证据与场景模块规范 |
| 风格 | 与 DSH 统一的浅色界面：白底、细灰边、系统无衬线字体、蓝色主操作和轻量标签；AI HTML 使用同一套色彩、字体与卡片语言，适配桌面与窄屏 |

| 录音中 | Markdown + Mermaid |
|---|---|
| ![录音详情](docs/screenshots/recording.png) | ![Markdown 预览](docs/screenshots/mermaid.png) |

![录音中的右侧 Markdown 笔记与格式工具条](docs/screenshots/live-notes.png)

| 录音中实时区分讲话人 | 录音中直接改名，立即同步 |
|---|---|
| ![实时说话人](docs/screenshots/live-recording.png) | ![实时改名](docs/screenshots/live-speaker-renamed.png) |

### 全局设置

| 本地模型 | 音频与远场 | AI 纠错 |
|---|---|---|
| ![设置 · 本地模型](docs/screenshots/settings-models.png) | ![设置 · 音频与远场](docs/screenshots/settings-audio.png) | ![设置 · AI 纠错](docs/screenshots/settings-correction.png) |

| AI 纪要 | 说话人 | 字幕浮窗 |
|---|---|---|
| ![设置 · AI 纪要](docs/screenshots/settings-ai.png) | ![设置 · 说话人](docs/screenshots/settings-speakers.png) | ![设置 · 字幕浮窗](docs/screenshots/settings-overlay.png) |

| AI 总结（插件内） | 独立 HTML |
|---|---|
| ![AI 总结](docs/screenshots/summary-in-plugin.png) | ![独立 HTML](docs/screenshots/summary-html.png) |

## 安装与使用

### 从 npm 安装（推荐）

环境要求：DeepSeek Harness `>=0.3.0-rc.4`（已在 0.3.0-rc.4 上验证）。

- **DSH 插件页**：打开左侧「插件」页 →「添加插件」→ 输入 `dsh-recording-minutes` → 安装完成后点击「立即启用」。
- **终端**：把 `<profile>` 换成你的 profile 名（例如 `web`）：

  ```bash
  dsh plugin --profile <profile> add dsh-recording-minutes
  ```

- 如果刚发布的新版本因 pnpm 的发布时间门槛暂时无法被默认解析，可以显式指定版本，例如 `dsh-recording-minutes@1.2.2`，或稍后再试。
- 之前用本地目录 / `link:` 安装过同名的开发版，请先在插件页移除，再安装 npm 版，避免两个同名来源冲突。
- 插件会随 DSH 启动；安装完成后如提示需要重载，重载插件即可。之后升级请见下方「检查更新」。

**从源码安装（开发调试）**：在 DSH 插件管理中安装本地目录 `dsh-recording-minutes`，或运行 `dsh plugin --profile <profile> add /path/to/dsh-recording-minutes`。本地源码安装不带 npm 版本信息，不参与「检查更新」。

**检查更新**：从现在起，每次发布新版本后，在 DSH 插件页点「刷新」或到该插件详情里点「重新检查」即可看到并安装新版本。只有从 npm 安装的第三方插件才支持更新检查；从本地目录或 Git 链接安装的版本不会显示更新。升级后如仍看到旧界面，点插件页顶部的「刷新界面」或在插件页按 `⌘R`。

### 使用

1. 首次录音前按首页提示下载本地模型（SenseVoice 语音识别、说话人分离）。随后可在「设置 → 本地模型」按需下载 X-ASR 中英流式模型（480ms 推荐，约 169 MB；960ms 约 169 MB），下载前可对比分块、磁盘占用、速度、基准与限制。模型缓存位于 `~/.dsh/cache/dsh-recording-minutes/models`（Windows 为 `%USERPROFILE%\.dsh\cache\dsh-recording-minutes\models`），下载带 SHA-256 校验、进度显示与失败提示，不阻塞页面。下载默认先走国内镜像（Hugging Face → hf-mirror.com，GitHub → gh-proxy.org / ghproxy.net / gh-proxy.com，npm → registry.npmmirror.com），失败自动回退官方地址并最终校验同一份 SHA-256；可用环境变量自定义镜像或设 `off` 关闭，详见下文。
2. 在首页勾选「麦克风」或「系统声音」，点击「开始录音纪要」。录音中左侧的录音控制台提供音量波形、「暂停 / 继续 / 结束并保存」以及「录音来源」开关；右侧只保留 Markdown 会议笔记，可用工具条设置标题、字号、加粗、列表等。识别出说话人后，逐字稿上方出现「发言人 1 / 发言人 2」胶囊，点胶囊或逐字稿里的蓝色名字即可在录音中直接改名；顶部「字幕浮窗」可一键开关。也可以在「历史录音纪要」标题行右侧点击「导入音频解析」，选择已有音频文件（不超过 1 GB）；按钮旁会提示支持的格式。导入过程显示转码与识别进度，完成后自动打开/可进入该条记录，随后与录音记录一样查看或修改逐字稿、运行说话人识别并手动生成 AI 总结。
3. 点击「结束并保存」后才进入录音详情：左侧可播放或下载原始音频、查看逐字稿，录音中的说话人标记和姓名会保留；仍可继续修改。右侧切到「录音纪要」可编辑 Markdown，切到「预览」查看渲染和文档目录，切到「AI 总结」生成图文总结。
4. 在「AI 总结」选择模型、整理强度和补充要求后点击「生成图文总结」。完成后在插件内渲染；「在新标签页打开」会把独立 HTML 放到浏览器的新标签页中，便于与 DSH 主窗口并排查看。
5. 首页右上角「设置」进入全局设置页；修改后点「保存设置」。AI 纪要的默认模型 / 强度 / 语言 / 提示词会带入下一场总结，音频设置、识别语言和 X-ASR 草稿模型从下一场录音开始生效；实时浮现字幕、AI 纠错、远场增强与字幕浮窗即时生效或作用于下一段音频。切换模型时先选卡片（已安装点「确认切换」，未安装点「下载并切换」），确认面板会说明当前模型、目标、体积、预计延迟变化与限制；录音中设置页不能切换到其他模型。
6. 要修改讲话人或补标发言：点逐字稿中的发言人姓名或发言前的蓝色名字，也可以在名册中点讲话人姓名。弹窗里可输入新姓名、选择已有讲话人，或把未标记的发言指定给某位讲话人；输入姓名后保持「记住这个声音，下次自动识别」勾选并保存，本次改名会同步到整篇纪要，同时保存一段本机声纹供以后自动匹配。即使自动聚类没有给某句话标人，也可以在这一步手动指定。
7. 要删除某条历史录音纪要：点击该行「查看详情」右侧的「删除」，核对名称后点「确认删除」。删除不可恢复，且不会保留到回收站。

macOS 系统声音采集依赖 `sidecar/macos/SystemAudio.app` 与系统「音频录制」授权。首次使用由 macOS 提示授权；系统声音助手未就绪或未授权时，页面会提示并只使用麦克风进行录音。请在录音前确认参会者知情。

## 本地模型、数据与隐私

- 数据目录：`$DSH_HOME/data/dsh-recording-minutes/`（默认 `~/.dsh/data/dsh-recording-minutes/`）
- 模型与运行时缓存：`$DSH_HOME/cache/dsh-recording-minutes/`；其中 X-ASR 位于 `models/asr/x-asr-zh-en-480ms-int8/` 或 `models/asr/x-asr-zh-en-960ms-int8/`；下载归档先落在临时工作目录，安装和校验完成后自动清理
- 下载镜像：`DSH_RECORDING_MINUTES_HF_MIRROR`（也识别 `HF_ENDPOINT`）、`DSH_RECORDING_MINUTES_GITHUB_MIRROR`、`DSH_RECORDING_MINUTES_NPM_MIRROR` 可替换为自定义镜像；后两项支持逗号分隔多个前缀/基地址。任一项设为 `off` 即只使用官方地址。镜像与官方地址下载的文件一样经过大小、网页误判与 SHA-256 校验。
- 离线安装：把离线包的 `models/`（以及可选的 `ort/1.31.1/node_modules/`）解压到 `%USERPROFILE%\.dsh\cache\dsh-recording-minutes\`（macOS/Linux 为 `~/.dsh/cache/dsh-recording-minutes/`），重启 DSH 后在「设置 → 本地模型」查看状态；无需联网重新下载已就绪的模型。
- 运行日志：`$DSH_HOME/state/dsh-recording-minutes/logs/`
- 测试和非默认安装可用 `DSH_RECORDING_MINUTES_DATA`、`DSH_RECORDING_MINUTES_CACHE`、`DSH_RECORDING_MINUTES_STATE` 覆盖目录，或用 `DSH_RECORDING_MINUTES_ENGINE_PORT` 指定引擎端口（默认 41872）。

每场会议在 `meetings/<会议 ID>/` 下保存：

| 文件 | 说明 |
|---|---|
| `audio.wav` / `mic.wav` | 原始音频与麦克风轨；导入文件经 ffmpeg 转为单声道 16 kHz PCM WAV 后保存为 `audio.wav`，用于回放、重算和 AI 总结证据 |
| `transcript.jsonl` / `transcript.final.jsonl` | 实时逐字稿与说话人分离后的定稿（JSONL） |
| `meta.json`、`tracks.json`、`speakers.json`、`speaker-names.json` | 会议元信息、轨、发言人与人工姓名标记 |
| `minutes.md` | 录音纪要 Markdown；用户可编辑 |
| `notes.md` | 会议笔记 Markdown；用户可编辑 |
| `settings.json`（数据目录根下） | 插件全局设置：ASR 模型选择、模型线程与语言、麦克风处理、AI 纪要默认选项与提示词、预计说话人数与声纹匹配、字幕浮窗开关 / 大小 / 行数 / 拖动；`asrLiveModel` 记录下次录音使用的流式草稿模型 |
| `voiceprints.json`、`voiceprints-samples/`（数据目录根下） | 勾选「记住这个声音」后本机保存的声纹档案与对应音频样本，用于后续录音自动识别姓名；不会上传 |
| `summary.html` | 完整独立 AI 图文总结（CSS / JS 内联，可离线打开） |
| `meeting.json`、`meeting.validation.json` | 按 skill schema 生成的总结模型与校验结果 |

**隐私**：录音、逐字稿、说话人声纹处理均在本机完成，不上传音频。开启「AI 纠错」时，已定稿字幕文本会按句发送给当前 DSH 中配置的大模型服务（建议在提示词中不要填入敏感信息）；点击「生成图文总结」时，所选的逐字稿、纪要和笔记会发送给当前 DSH 模型服务；任何情况下原始录音文件都不会发送。

## AI 图文总结 skill

`skills/audio-meeting-minutes/` 来自你提供的 `audio-meeting-minutes-v1.0.0.zip`：

- `SKILL.md`、`references/`、`templates/meeting.schema.json`、`scripts/validate_meeting.py` 是生成与校验规则的基础；
- `scripts/render.py` 生成单文件 HTML，保留 skill 原生的 dossier 模块、场景化章节、证据与图示；
- 本插件追加 `assets/dsh-theme.css` 并在渲染时内联，仅覆盖展示层（DSH 色彩、系统字体、更紧凑的版式与响应式），不改数据契约；
- host 侧 `host/recording-generator.js` 将会议素材、DSH 模型路由、skill prompt / schema 串起来，生成结果仍可在插件外独立打开。skill 原生自带的独立 `summary.html` 布局继续保留，由 `dsh-theme.css` 统一视觉。

## 开发与构建

```bash
# 客户端源码在 src/client.js + src/client.css，打包成根目录 client.js
node scripts/build-client.mjs
node --check src/client.js
npm run check          # 语法与资源完整性检查
npm run test:asr       # 模型目录、状态回退与设置迁移单元测试
npm test               # 静态检查 + 上述单元测试
```

关键目录：

- `src/client.js` / `src/client.css`：浏览器端组件、录音采集、Markdown / Mermaid 渲染、DSH 风格样式（CSS 内联进 `client.js`）
- `lib/asr-catalog.js`：X-ASR 模型目录、固定下载地址 / SHA-256、安装后大小与厂商公开基准（引擎与前端构建共用）
- `host/`：DSH host 插件 API（`recording-api.js`）、AI 生成（`recording-generator.js`）、模型路由（`llm.js`）、引擎进程生命周期
- `engine/`：本地 Node 引擎，常驻 ASR Worker、VAD、分段识别、X-ASR 流式草稿与模型管理、说话人分离、录音文件落盘
- `vendor/`：离线浏览器依赖（markdown-it、DOMPurify、Mermaid 等）
- `skills/audio-meeting-minutes/`：图文会议纪要 skill（含校验与渲染脚本）
- `scripts/check.mjs`：无模型的静态 / 资源检查；`scripts/test-asr-models.mjs`：模型目录 / 设置测试；`scripts/test-generator-python.mjs`：Windows 等平台的 Python 发现与校验输出解析回归；`scripts/bench-asr-live.mjs`：需要本机 16 kHz WAV 与已安装模型的可选流式速度基准；实现、数值与验收记录见 [docs/ASR_MODELS.md](docs/ASR_MODELS.md)
- `docs/THIRD_PARTY.md`：第三方许可说明

修改 `src/` 后必须重新执行构建；修改 `host/` 或 `index.js` 后需要重载 DSH 插件 / 桌面端。`client.js` 是生成产物。本地音频导入依赖 `ffmpeg`（macOS 可用 `brew install ffmpeg`；默认查找 `/opt/homebrew/bin/ffmpeg`、`/usr/local/bin/ffmpeg` 和 `PATH`）。

Windows 生成 AI 总结另需可用的 Python 3，并安装 `markdown` 库（`python -m pip install markdown`）。插件会依次探测 `DSH_RECORDING_MINUTES_PYTHON`、`python`、`python3`、`py -3` 以及常见 Windows 安装目录；`py -3` 启动器会解析为实际 `python.exe`。若校验器输出带 BOM 或前面混有提示文字，插件会从中提取 JSON 报告；校验器未启动、没有输出或返回非 JSON 时，会显示退出码和 stderr 中的具体原因，而不再把它误判成 AI 纪要内容未通过校验并请求重试。

## 已知边界

- 实时说话人标记在录音中逐段完成。很短的语气词（不足约 2.4 秒）只会归入已有相似声纹，不作为新说话人的依据；极短或音质差的片段可能暂时没有讲话人标签。结束后仍可在弹窗里改名或手动指定讲话人，姓名会保留在逐字稿、历史列表与 AI 总结中。声纹自动匹配同样需要足够清晰、时长足够的语音；匹配失败或未开启「记住声音」时仍可手动标记。
- 系统声音采集依赖 macOS 14.2+ 和系统授权，开发环境只回归了麦克风链路；若授权弹窗未处理，系统声音会停在准备状态，页面会显示提示，回到麦克风即可。
- 本地音频导入支持 WAV、FLAC、MP3、AAC、M4A、MP4、MOV、OGG/OPUS、WMA、AIFF、WebM、MKV；视频文件只取音轨。需要本机有 ffmpeg，单个文件上限 1 GB，同一时间只处理一个导入任务，导入转写在后台顺序执行。导入不产生实时字幕；上传、解码或格式校验失败不会留下记录，转写阶段失败（例如没有识别到人声）会保留记录并显示原因，可直接删除后重新导入。如未安装说话人分离模型，导入后仍会生成逐字稿，但不会自动识别说话人。新版 AI 总结外链使用只读短期签名（默认 12 小时），链接过期或文件更新后需要回插件重新打开；该链接可在同一台机器的浏览器中匿名访问，请勿转发给不受信任的人。
- AI 总结的准确度取决于所用 DSH 模型与输入素材。逐字稿中的同音词错误、发言人归属错误会进入总结，请把总结当作整理辅助并核对关键事实。
- 实时浮现字幕默认关闭。开启后若已安装 X-ASR，草稿按模型分块推进（480ms 或 960ms；这是音频分块大小，不等于总延迟）；未安装或流式 Worker 失败时会回退到旧的 SenseVoice 整句预览（约每 1.2–5 秒一次），低配设备可随时关闭该开关。设置页的基准数字是 X-ASR 官方模型卡自报结果，不是本机或本插件的实测排名；中文和英文以外的语种仍由 SenseVoice 终稿识别。当前离线终稿固定为 SenseVoice，本次没有把 X-ASR 离线版作为可选项。AI 纠错只改错别字、专名与标点，不替代人工核对；手动或后台 Whisper 精修属于可选能力，与录音中的实时识别分开。
- 本插件目前不包含翻译与会后“重译”。字幕浮窗为可选功能，macOS 上首次开启可能触发系统音频录制授权。

## 许可

MIT；原始 dsh-meeting 代码版权见 `LICENSE`。模型（含 X-ASR）、pyannote、diarization-js、ONNX Runtime 等分别遵循其上游许可，详见 [docs/THIRD_PARTY.md](docs/THIRD_PARTY.md)。
