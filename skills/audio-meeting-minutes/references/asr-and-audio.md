# 语音转写、音频切片与音频内嵌

本文件是“从录音到可回查纪要”的取证链。`intelligent-minutes` 已有通用转写
优先级与兜底原则；这里补齐本技能的可执行方法、输出文件、时间码和 HTML 音频
控件约定。**原则：先有可回查的时间证据，再有摘要；不能确认的就说待核。**

## 1. 输入盘点（先看再转）

| 输入 | 先做什么 | 注意 |
|---|---|---|
| 原始录音 m4a/mp3/wav/mp4 | `ffprobe` 看时长、采样率、声道 | 不要假设扩展名=真实编码 |
| 平台转写逐字稿 `.md/.txt` | 看有没有说话人、时间码、是否自动识别 | 自动转写有同音字/错名/漏句 |
| 平台“智能纪要” `.md` | 只当线索与索引 | 不是逐字稿，不能当“已核实”来源 |
| 用户给的背景/旧版纪要 | 作为上下文/对照 | 旧报告是分析，不是本次会议结论 |
| 只有文字、没有音频 | 走文字证据规则 | 在 `sources.limitations` 写清未回听 |

常见输入时间码格式：`[00:06]`、`0:06`、`HH:MM:SS` 或裸行；先统一为
`MM:SS`，保留原文件的原始标注；平台章节按 **30 秒取整** 的要注明“约”。
逐字转写中的 `@说话人 1 00:06` 一类，只当“自动聚类标签”，没有姓名就不
硬配到具体人。

## 2. 转写优先级（与 intelligent-minutes 一致）

1. 用户/平台已提供的**逐字转写**（仍是自动 ASR，需抽查专名与数字）。
2. 平台**智能纪要**（只用于章节线索、议程/人名缩写提示，不用于升格结论）。
3. 本地录音 + 可用转写器（见下）。
4. 无工具/无模型：只交“准备材料”，明确告诉用户需要转写文本，**不编造**。

“多份材料不一致”时：原音/逐字稿优先于智能纪要；仍不能确定的地方，在
`sources.asr_corrections` 与 `corrections` 表中注明“待核”。智能纪要里
把“口头原则/计划”写成“明确决策”的，在 `corrections` 表逐条列出证据。

## 3. 本机可用的转写器

本机已装的常用工具（找不到也没关系，脚本会提示）：

- `ffmpeg` / `ffprobe`（`/opt/homebrew/bin/`）
- `whisper-cli`（whisper.cpp，`/opt/homebrew/bin/whisper-cli`）
- ggml 模型：如 `/tmp/ggml-small.bin`（约 465 MB）；也可设 `$WHISPER_MODEL`
- macOS Apple Silicon 可用 Metal（whisper-cli 默认）
- 不要求联网；不要把会议录音上传到未知云端服务

也可以使用 `intelligent-minutes` 的转写/兜底工具；本脚本是**可复现的本地
兜底**，不替代该技能，也不替你决定模型质量。模型小不代表准确：实测
`ggml-small.bin` 对 12 秒中文测试只能给出碎片化识别，不能当正式逐字稿，
建议用能力更强的模型或既有逐字稿。

### 3.1 `transcribe.py` 用法

```bash
cd skills/audio-meeting-minutes
python3 scripts/transcribe.py /path/to/meeting.m4a \
  --outdir /tmp/meeting_asr --model /tmp/ggml-small.bin --language zh

# 只探测/转 wav/切片并打印可执行命令（不跑模型）
python3 scripts/transcribe.py meeting.m4a --outdir /tmp/meeting_asr --prepare-only

# 长会：20 分钟一段、重叠 2 秒（默认）；可改
python3 scripts/transcribe.py meeting.m4a --chunk-seconds 1200 --overlap-seconds 2

# 测试切片/合并（只取 5 秒一段 + 1 秒重叠）
python3 scripts/transcribe.py meeting.m4a --outdir /tmp/test --chunk-seconds 5 --overlap-seconds 1
```

参数要点：

- `-o/--outdir`：输出目录（默认 `<音频目录>/<文件名>_asr`）。
- `--model`：ggml 模型；没给则 `$WHISPER_MODEL` → `/tmp/ggml-small.bin` 等候选。
- `--language`：默认 `zh`；其他语言按 whisper 代码（en、ja…）。
- `--chunk-seconds`：默认 1200；`0` 表示不切。**30 分钟以上建议切**。
- `--overlap-seconds`：默认 2；必须 `>=0` 且 `< chunk-seconds/2`。
- `--threads` / `--processors`：可调，默认交给 whisper.cpp。
- `--prepare-only`：只生成 wav/切片/manifest/信息，打印可用命令。
- `--force`：重建 wav/切片。
- `--timeout`：单块 whisper 的超时秒数（默认不限）。

处理流程：`ffprobe` 时长/大小 → `ffmpeg -ar 16000 -ac 1`（pcm_s16le）→
`chunk_000.wav`（若有切片，`chunk_000.wav`… 和 `chunks/manifest.json`）→
逐块 `whisper-cli -m 模型 -f 块.wav -l zh -t N -p N -ojf -np -of <前缀>` →
解析 `*.json` → 合并、去重叠重复、按 1 起编号 → 写 `transcript.*`。

### 3.2 输出文件与字段

| 文件 | 内容 |
|---|---|
| `audio_meta.json` | `source`、`duration_sec`、大小、sound rate，说明来自 ffprobe |
| `audio.16k.wav` | 16 kHz 单声道 PCM WAV（给 whisper 和可回听） |
| `chunks/manifest.json` | 源/时长/切片参数/每块 `start_sec/end_sec/file`；`--prepare-only` 也有 |
| `transcript.segments.json` | `backend`=whisper-cli、`model`、`language`、`duration_sec`、`source`、`generated_at`（+0800）、`count`、`segments[]` |
| `transcript.txt` | 每段 `[MM:SS–MM:SS] text`，可直接给人读/给 LLM 建模 |
| `chunks/chunk_XXX.whisper.json` | 原始识别输出（whisper-cli 生成） |
| `chunks/chunk_XXX.stderr.log` | 单块失败/诊断日志（如有） |
| `transcribe.log` | 本次运行日志（如有） |

`segments[]` 每条：

```json
{
  "index": 1,
  "start_sec": 0.0,
  "end_sec": 2.0,
  "start": "00:00",
  "end": "00:02",
  "text": "识别出的字（保留原样，不改名）",
  "chunk": 0
}
```

时间用 `[start,end)`，`index` 从 1 开始；`chunk` 为 0 起的块序号。合并切片
时按片段中点落在上一块重叠区则丢弃，避免同一句重复。**ASR 文本是原始
材料，不要手工把不确定的字改掉**；可在给用户看的 `corrections` 表里
写“转写作 X，据上下文应为 Y”。

### 3.3 实测记录（2026-12-22）

- 12 秒中文测试 wav：`whisper-cli ggml-small.bin` 得到 9 段、`transcript.txt`
  + `transcript.segments.json`+`transcribe.log` 均生成；内置返回字段包含
  `systeminfo/model/params/result/transcription`，其中 `offsets.from/to`
  是毫秒、`timestamps` 是 `HH:MM:SS,mmm` 字符串；我们的脚本解析后统一成
  `start_sec/end_sec`。
- 5 秒一段 + 1 秒重叠测试：三块合并后为 4 段，`chunk` 依次 0/1/2，重复已去除。
- `--prepare-only`：生成 `audio.16k.wav`、`chunks/manifest.json`、在
  `transcribe.log` 打印 `whisper-cli ...` 示例；不会写 `transcript.txt`。
- 未安装模型或 whisper-cli：脚本仍保留预处理和可执行示例，退出前说明缺什么；
  **不产生假 transcript**。不要把 not found 当成功。
- 完整 50 分钟本会议**没有**重新全程语音转写；本报告使用的是豆包逐字稿
  （971 行、322 轮），并做了小段原音回听核验（关键结论为主）。在纪要
  `sources.limitations` 要如实说明。测试音频在 `/tmp/gw_qa/test.wav`，不能
  用它冒充会议转写文本。

## 4. 从转写到 `meeting.json`

1. **保留原文**：`transcript.txt` 只读不改。把 LLM 修正/术语解释放
   `sources.asr_corrections` 和 tables.corrections；`text` 保留原来的错字线索。
2. **章节时间码**：用 `transcript.segments.json` 的 `start_sec` 分段；章节
   `start` 可用 `MM:SS`，并同时写 `start_sec`/`end_sec` 以便 HTML seek。
   10 段左右最易读；不要切到句子中间；一段至少 30 秒；含无实质内容时
   在摘要中说明“寒暄/事务不入业务判断”。
3. **引文定位**：正文里的 `[MM:SS]`/`05:08–06:47` 是“发言开始时间区间”，
   不是逐字精确起止；不要精确到毫秒。`evidence` 数组或 `timecodes` 可多组。
4. **无法确认**：把听不清/说话人重叠/含糊的片段放 `status_board.open` 或
   `priority_questions`，不要补全为事实。
5. **说话人**：转写只提供 `speaker_1` 时，正文可用“说话人 1（应答方倾向）”，
   但不要断言真实姓名；若用户给了名单，写到 `meta.note`/`participants` 且
   标明“用户提供/待核”。

## 5. HTML 中的音频与时间码

`meeting.json` 的 `meta.audio` 是相对 HTML 的音频路径（如
`media/772…m4a`）；`meta.duration_sec` 是秒数（本样例 3009.14）。`render.py`
会把它变成 HTML `<audio controls preload="metadata">`、章节按钮与进度条：

- 顶部 **AUDIO DECK**：播放/暂停、当前时间、总时长、进度条；总时长显示
  `50:09`（用 `fmt_duration` 取整到秒）。
- 音频 `seekable` 时点击任意 `.chapter` 的标题或金色 `00:00–05:07` 徽标，
  `audio.currentTime = chapter.start_sec` 并尝试 `play()`；目前章节高亮按
  `currentTime` 同步（有 `data-start`/`data-end`），当无音频只有章节时只做
  滚动高亮。
- 音频不存在/路径错误：`<audio>` 的 `error` 显示“音频不可用”；HTML 其余
  部分仍可读。没有音频就不要写 `meta.audio`。
- 交付前 `ls` 确认 `media/…` 在 HTML 同目录的相对路径存在、文件名一致、
  路径有 URL 编码时浏览器能定位；页面 `readyState` 4 才算加载成功（本地
  headless 测试已知 `duration=3009.14`、play/pause 正常）。
- 不要把音频 base64 进 HTML（体积不可控）；发分享时 `media/` 子目录必须
  一起打包/上传，或在 `meta.audio` 填用户指定 URL。

## 6. 隐私与合规

- 只读必要的会议音频；不在纪要中记录与议题无关的私人通话/寒暄（本样例
  00:00–05:07 未纳入业务判断）。录音原文件仅作证据留档，不主动外传。
- 转写可能含姓名、手机号、账号等个人信息；交付前检查，必要时在展示文本
  脱敏，但原始证据链保留。需要对外分享时优先分享 HTML/纪要，不把原始
  音频公开上传。
- 引用对外时以“逐字转写/原音回听为准；涉及承诺、合同、合规判断请用正式
  纪要和有权主体的确认”。本技能不构成法律意见。

## 7. 常见问题

| 现象 | 处理 |
|---|---|
| `ffmpeg` 不可用 | 安装或换成现成 16k wav；`--prepare-only` 仍可做部分准备，但无转写 |
| whisper-cli 不在 PATH | 在系统 `/opt/homebrew/bin` 等查找，或设置 PATH；脚本会提示 |
| 找不到模型 | 用 `--model` 或在 `$WHISPER_MODEL` 指定；不跑模型不等于失败 |
| 识别全是繁体/同音字 | 常见；保留原文，用 `corrections` 表纠偏并待核；不要直接当人名 |
| 长会超时 | 调 `--chunk-seconds 600/900`、`--timeout`，输出到新目录 |
| 音频控件不出现 | 检查 `meta.audio` 相对路径与 media 文件是否同目录、文件名一致 |
| 章节时间和转写不符 | 以逐字稿实际时间为准；不要用智能纪要约 30 秒做章节起点 |
| 音频有歌词/静音 | 时段说明保留；不要把静音时间计为有效会议内容 |

更完整的场景模型见 `scenarios.md`；四类图解数据见 `diagram-schema.md`。
