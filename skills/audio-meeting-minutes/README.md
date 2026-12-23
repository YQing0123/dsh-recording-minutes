# audio-meeting-minutes

从录音 / 逐字稿 / 智能纪要生成**场景化图文会议纪要**：一份证据模型
`meeting.json`，同时渲染为可离线阅读的单文件 HTML 长卷与 Markdown，需要时
再导出 Word。

它在 [intelligent-minutes](../intelligent-minutes) 的通用规则之上做三件事：

1. **场景化**：先判会议类型，再增加该场景的专属模块（需求调研的“能供/缺口/
   待定角色”、沟通对接的对齐事项、项目讨论的进展/风险、问题解决的根因/方案
   取舍、资源协调的需求/承诺等），而不是所有会议都套同一套目录。
2. **图解化**：脑图、结构图、流程图、路径图四类 SVG，由 JSON 驱动，
   不引入外部图表库。
3. **可听可查**：音频智能章节可点击跳播；每个要点尽量带时间码；
   “已明确 / 方向意向 / 未定风险”三态贯穿全篇。

`intelligent-minutes` 本身**不被修改**。没有安装它时，本技能仍可独立运行，
取证规则与转写兜底脚本在本目录内。

## 快速开始

```bash
cd skills/audio-meeting-minutes

# 1) 校验模型（只用标准库）
python3 scripts/validate_meeting.py examples/minimal/meeting.json --strict

# 2) 默认导出 HTML + Markdown
python3 scripts/render.py examples/minimal/meeting.json \
  -o /tmp/minimal-demo --stem "20261222-最小示例-会议纪要"

# 3) 需要 Word 时
python3 scripts/render.py examples/minimal/meeting.json \
  -o /tmp/minimal-demo --stem "20261222-最小示例-会议纪要" \
  --formats md,html,word      # 或直接加 --word
```

真实样例（本地会议，50 分钟；含音频）：

```bash
python3 scripts/validate_meeting.py \
  examples/jiaotou-20261222/meeting.json --strict

python3 scripts/render.py examples/jiaotou-20261222/meeting.json \
  -o /tmp/jiaotou-demo \
  --stem "20261222-数据底座及数据中台调研-会议纪要"
```

样例的产物：

- `20261222-数据底座及数据中台调研-会议纪要.html`
- `20261222-数据底座及数据中台调研-会议纪要.md`
- 加 `--word` 时多一份同名 `.docx`
- 与 HTML 同级的 `media/7721941270407056335_record_audio.m4a`（播放器依赖它；
  HTML 里的 CSS/JS 已内联，**除了这份本地音频没有外链**）

> 分享 HTML 时把同目录 `media/` 一起带上，或整目录压缩；只发一个 `.html` 会
> 丢音频。Markdown 不依赖音频即可阅读。

## 用在一个新会议上

1. **转写或读逐字稿**。能调用 `intelligent-minutes` 的转写流程就先用它。
   需要本地兜底时：

   ```bash
   python3 scripts/transcribe.py 会议录音.m4a -o /tmp/meeting_asr
   # 可选：--model /path/ggml-model.bin；--chunk-seconds 1200 --overlap-seconds 2
   # --prepare-only 只准备 wav/切片并打印 whisper-cli 命令
   ```

   产出 `transcript.txt`、`transcript.segments.json`、`audio_meta.json` 和
   `transcribe.log`。找不到 `whisper-cli` 或模型时只准备切片（exit 0），
   **不会伪造转写**；日志会说明缺什么。

2. **读完逐字稿，按 `SKILL.md` 的工作流建 `meeting.json`**。模型字段见
   `templates/meeting.schema.json` 和样例；先确定场景（`references/scenarios.md`），
   再把“会上明确 / 方向意向 / 未定风险”如实标注（`references/evidence-rules.md`）。
   音频章节与图解字段见 `references/asr-and-audio.md`、`references/diagram-schema.md`。

3. **校验、渲染、检查**：

   ```bash
   python3 scripts/validate_meeting.py meeting.json --strict
   python3 scripts/render.py meeting.json -o ~/会议纪要/20261222-某会 \
     --stem "20261222-某会-会议纪要"
   ```

   浏览器打开 HTML：点章节看能否 seek、播放键、手机宽度无整页横向滚动。
   改内容只改 `meeting.json`，重跑渲染。

4. **交付**：默认给 HTML（主阅读）+ MD（可编辑主稿）的链接。用户要 Word 再
   `--word`；Word 保留封面、标题层级、表格、页眉页脚，交互图以等价文本表出现。

## 交付物（默认与可选）

| 格式 | 命令 | 角色 | 依赖 |
|---|---|---|---|
| Markdown | 默认 `--formats md,html` | 主稿、可 git diff、可二次编辑 | 标准库 + `markdown`（render.py） |
| 单文件 HTML | 默认 `--formats md,html` | 主阅读长卷；离线；带音频/导航/图解 | 同上；浏览器用于验收 |
| Word `.docx` | `--word` 或 `--formats md,html,word` | 正式流转/盖章前 | `python-docx`（`export_word.py`） |
| 转写文本/时间戳 | `scripts/transcribe.py` | 取证与切章原料 | `ffmpeg`/`ffprobe`；可选 `whisper-cli` + ggml 模型 |

依赖安装（按需）：

```bash
python3 -m pip install markdown python-docx jsonschema
# macOS: brew install ffmpeg whisper-cpp（whisper-cli 来自 whisper-cpp）
# 模型示例：ggml-small.bin 可放到 /tmp/ggml-small.bin 或设置 $WHISPER_MODEL
```

只用 `validate_meeting.py` 时不需要任何第三方库。`render.py` 的 core 流程需要
`markdown`；`--word` 另需 `python-docx`。JSON Schema 校验（`jsonschema`）是
可选的编辑期校验，不替代自带 validator。

## 设计约束

- **证据优先**：逐字稿/原音 > 智能纪要；智能纪要只能当线索，不得凭它把
  “方向/口头初判”写成“已确认”。没有逐字稿时必须明示边界。
- **三态分开**：`confirmed` 会上明确 / `direction` 方向、意向、待核 /
  `open` 未定、缺口、风险；另有 `mixed` 强项缺口并存、`muted` 背景。
- **建议≠决议**：建议牵头、建议时限属于分析建议，不能写成对方承诺。
  会上要求/已执行动作 vs 本报告建议，要可追溯到来源。
- **同一模型**：HTML、MD、Word 内容来源一致；不要手改 HTML。
- **不硬画图**：没有真正帮助就不放图；`diagrams: []` 合法。
- **默认两种格式**：HTML + MD；Word 只在需要时导出，保留版式即可。

详细规则见：

- `SKILL.md`：完整工作流、图解与 QA 契约、常见失败。
- `references/scenarios.md`：场景 taxonomy、专属模块字段、判别信号。
- `references/evidence-rules.md`：证据等级、防过度解读、时间码、自检清单。
- `references/diagram-schema.md`：四种图解的 JSON 数据形状与画布限制。
- `references/asr-and-audio.md`：转写优先级、切片、时间码、音频内嵌与章节跳转。

## 目录

```
SKILL.md                  工作流与输出契约
README.md                 本文件
assets/
  dossier.css             HTML 版式（藏青/墨绿/暖米；桌面+手机）
  dossier.js              导航高亮、音频播放、章节跳播、进度条
scripts/
  transcribe.py           ffmpeg + whisper.cpp 本地转写/切片（兜底）
  validate_meeting.py     模型自检（stdlib）
  render.py               meeting.json -> MD + HTML (+ --word)
  export_word.py          python-docx 版式文档
templates/meeting.schema.json
references/*.md
examples/minimal/meeting.json
examples/jiaotou-20261222/{meeting.json,media/…m4a}
```

## 已验证的命令与结果（本机）

- `validate_meeting.py examples/jiaotou-20261222/meeting.json --strict`：通过；
  stats: metrics=6、findings=6、decisions=4、chapters=10、topics=8、diagrams=4、
  status_*=6/6/6、scenario_sections=3、actions=13、questions=19、corrections=10。
- 同一校验器 `examples/minimal/meeting.json --strict`：通过（最小稿）。
- 渲染样例 HTML/MD，Chrome headless 检查：无 console error；10 个章节按钮会
  seek 且高亮当前章；音频 `duration=3009.14`、play/pause 正常；桌面和 390px
  手机宽度都没有整页横向滚动。
- Word：同一模型可导出约 23 页 A4（含封面/图解文本表/大表/页眉页脚）；
  minimal 示例可导出（96 段、5 表、13 个标题）。Word 非默认输出。

## 安装 / 复用

把本目录（或解压后的 `audio-meeting-minutes/`）放到 skills 目录即可。本机
DSH 的 skills 根目录是 `~/.dsh/skills`（实际指向 `~/.codex/skills`）。本次已
在 `~/.agents/skills/audio-meeting-minutes` 建立指向工作区的软链，并在
`~/.codex/skills/audio-meeting-minutes` 建立指向该目录的软链；DSH 已识别本
技能（目录中出现了 `audio-meeting-minutes`）。换机器时可直接复制目录，或按
同样方式软链。**不要覆盖**同级的 `intelligent-minutes`。

如果希望本技能自动影响所有“录音转纪要”请求，确保 `intelligent-minutes`
与本技能的 description 都能匹配相应措辞；只想复用本 example/HTML 时直接把
这个目录拷走也足够。

## FAQ / 故障

- **没有 whisper-cli 或模型**：`transcribe.py` 会生成 `chunks/manifest.json`
  和可直接执行的命令；设置 `WHISPER_MODEL` 或 `--model` 后重跑，或把逐字稿
  交给后续模型。绝不拿占位文本冒充转写。
- **Word 导出失败**：`pip install python-docx`；若报错 `Word export failed:`，
  HTML/MD 仍已生成，可先交付它们；命令行返回 2。
- **音频不能播**：确认 `meta.audio` 是相对 HTML 的路径（如
  `media/xxx.m4a`）且该文件存在；浏览器自动播放限制下首次点击播放即可。
- **想改文字/表格**：只改 `meeting.json`，重新 render。不要用 Word 改完再反向
  同步（本 skill 不提供回写）。

