---
name: audio-meeting-minutes
description: >-
  从录音、音频、视频或逐字稿生成“场景化图文会议纪要”。以 intelligent-minutes 的
  事实与证据规则为底座，增加音频智能章节、脑图/结构图/流程图/路径图、场景专属模块，
  默认产出可离线打开的单文件 HTML + Markdown；Word 为可选导出。当用户要把会议纪要
  “按场景补充完整”、加结构图/流程图/脑图、生成音频智能章节，或希望把一次录音直接
  做成图文纪要长卷时使用。
metadata:
  version: "1.0.0"
  base_skill: "intelligent-minutes"
  default_outputs: "html,md"
  optional_outputs: "docx"
---

# 场景化图文会议纪要（audio-meeting-minutes）

先把**事实边界**立住，再谈呈现。本技能不是“模板美化器”，而是把一份可回查的
证据模型（`meeting.json`）同时渲染成 HTML 长卷和 Markdown。HTML 是主阅读界面，
Markdown 是可持续编辑的主稿；Word 由同一模型临时导出，不作为默认第三种格式。

## 与 intelligent-minutes 的关系（先看）

`intelligent-minutes` 是通用会议纪要与转写规则底座；本技能是它的**场景增强 +
图解增强层**。如果当前环境有 `intelligent-minutes`（通常位于
`~/.dsh/skills/intelligent-minutes` 或 `~/.agents/skills/intelligent-minutes`）：

1. 先读它的 `SKILL.md`，按它的输入判断、转写优先级和事实规则做基础纪要。
2. 再读本技能，做场景识别、专属模块、图解、音频章节和 HTML 呈现。
3. **不要修改或覆盖 intelligent-minutes**；也不要把本技能的两个默认输出改成
   “只交 HTML”。本技能默认同时交 **HTML + MD**，Word 仅在需要时导出。

如果环境里没有安装它，本技能的 `references/evidence-rules.md` 和
`references/asr-and-audio.md` 已内化其关键约束，仍可独立运行。已有文字纪要
（如豆包“智能纪要”）只能当**线索**，不能直接当“已核实的事实来源”；逐字稿
和原音才是证据。若只有智能纪要，必须在 `sources.limitations` 和交付说明里讲清
“未做逐字稿/原音核验”，并降低表述强度。

## 何时使用

- 用户给了一段会议录音、电话录音、访谈音频、视频或逐字稿，要“纪要 + 结构图 /
  流程图 / 脑图 / 音频章节 / 音频时间点 / 场景化补充”。
- 已有基础纪要，希望按**需求调研、沟通对接、项目讨论、问题解决、资源协调**等
  场景“补完整”（不是重写一份泛泛的纪要）。
- 用户要把会议纪要沉淀为可分享的图文长卷，或后续可能临时要 Word。
- 用户要复用本套方法生产其他会议的纪要；先读本文件，再读对应 reference。

只需要一份简短纯文字纪要、不需要图解/场景专属模块时，直接使用
`intelligent-minutes` 即可；本技能仍可用，但不要为“用技能”硬塞图表。

## 必读参考（按任务加载，不必一次全读）

| 任务 | 读什么 |
|---|---|
| 场景判别、写 `scenario_sections` | `references/scenarios.md` |
| 取证、三态标注、防“把意向写成决议” | `references/evidence-rules.md` |
| 四类图解的 JSON 结构、画布约束 | `references/diagram-schema.md` |
| 转写、音频切片、时间码与音频内嵌 | `references/asr-and-audio.md` |
| 完整字段与样例 | `templates/meeting.schema.json`；`examples/minimal/meeting.json`；`examples/jiaotou-20261222/meeting.json` |

## 默认工作流

### 0. 先盘点输入，不急着写

读原音（能读时）→ 读逐字稿（全部）→ 读智能纪要（只当线索）→ 读用户补充的
背景/旧版纪要。确认：会议名、日期与时间、时长、被调研/提问方或参会角色、
主要议题、已知的正式/非正式边界。缺时间就写“待核”，不要编。

有音频时优先按 `intelligent-minutes` 的转写链；没有可用转写工具时用本技能的
`scripts/transcribe.py`（见 asr-and-audio.md）。只读到了智能纪要而没读到
逐字稿时，必须在 `meta.basis` 和 `sources` 写明“以智能纪要为主、未回原文核验”，
并禁止把“智能纪要称”包装成“会上确认”。

### 1. 判定场景，不要只填一个标签

从会议要达成的“决定/产物”来判，不按会议名称。例如“需求调研对接会”同时
包含需求调研与沟通对接：主场景选 `requirements_research`，`scenario_label`
可写“需求调研 × 沟通对接”，并在 `scenario_sections` 里同时使用两类的模块。
用户没有指定场景时主动判断；置信度低就选 `general`，只保留通用骨架。
**场景只改变“额外要问什么、说什么”，不改变事实规则。** 详见
`references/scenarios.md`。

### 2. 建证据台账：先有事实，再有标题

把材料分成四种状态，并贯穿 findings / decisions / topics / status_board：

- `confirmed`（● 会上明确）：有明确表述的事实、共识、已执行动作、明确要求；
- `direction`（◐ 方向 / 意向 / 待核）：原则性同意、“应该可以”、正在协调、
  口头初判、有条件的方向；
- `open`（○ 未定 / 缺口 / 风险）：没人回答、互相矛盾、数据没有、待审批、
  需由业主拍板；
- `mixed`（◐ 强项与缺口并存）仅用于确属两面并存的对象；`muted`（· 背景）
  只用于无结论的时间段。

“可以接”“原则上同意”“下一步会推进”通常是 `direction`，不是 `confirmed`。
写进 `decisions` 的每一句必须有时间码或可查原话；“建议时限/建议牵头”是
分析建议，必须与“会上要求/已执行”分开。详见 `references/evidence-rules.md`。

### 3. 写 `meeting.json`（唯一事实模型）

不要先写 HTML 再手工改。先写模型，再让同源渲染器出全部格式。最小结构：

```json
{
  "meta": {
    "title": "会议短题",
    "title_lines": ["第一行", "第二行"],
    "date": "YYYY-MM-DD",
    "duration": "50:09",
    "duration_sec": 3009,
    "scenario": "requirements_research",
    "scenario_label": "需求调研 × 沟通对接",
    "audio": "media/original.m4a"
  },
  "summary": {
    "headline": "一句话判断，不是套话",
    "lead": "本次会议回答了/没回答什么",
    "reading_tip": "三态图例与“建议≠决议”的说明"
  }
}
```

`meta` 的五个基础字段（title/date/duration/scenario/scenario_label）与
`summary.headline/lead/reading_tip` 是校验器硬要求。其余顶层字段全部可选：
`metrics`、`key_findings`、`priority_questions`、`decisions`、`chapters`、
`topics`、`diagrams`、`status_board`、`scenario_sections`、`tables`、
`analysis`、`sources`。**没内容的章节不写**，不要用“暂无”空表凑版面。

建模要点：

- `metrics`：2–6 个，从证据中直接摘录或数出来；每项 `value`、`unit`、`label`、
  `note`（`note` 必须解释口径/限制，不能把“约 800 个 API”写成“800 个可用 API”）。
- `key_findings`：3–6 条判断；每条 `title/body/tone`，尽量带 `impact` 和 `evidence`。
- `priority_questions`：最多 3 条真正需要最先拍板的问题，不要和 Q 表重复堆砌。
- `decisions`：只记会上形成的决定/要求；“方向/初判”必须 `tone=direction`，并在
  `detail` 里写清条件。可另写 `caveat`。
- `chapters`：按时间顺序覆盖整场会。每章必须有 `start_sec`、`end_sec`、`title`、
  `summary`、`evidence`，可用 `points`；`start/end`（mm:ss）要和秒数对应。
  10 个左右适合 50 分钟会；时间相邻且不重叠，最后 `end_sec <= duration_sec`。
  只写有内容的时段；私人寒暄只做时间对齐，不展开内容。
- `topics`：按议题归并，不按时间流水账；2–8 条，每条含 `title/lead/tone/points`
  和 `evidence`。
- `status_board`：`confirmed` / `tentative` / `open` 三列状态清单，每项
  `{text, evidence}`；用它们承载“确认了什么、只有方向/待核什么、还缺什么”。
- `scenario_sections`：场景专属表格（如 supply/gaps/roles/alignment），各表
  `columns` 与 `rows[i]` 的长度必须一致。
- `tables`：跨会议通用主表，建议 `actions`（A01…）、`questions`（Q01…）、
  `corrections`（纠偏）。`tables[].id` 建议固定这三类，便于 HTML 生成导航与
  CSV 扩展。行动表可含“编号/优先级/建议动作/建议牵头／配合/建议时限/交付物”；
  问题表可含“编号/优先级/待确认问题/为什么要问清/主要提问对象”。
- `analysis`：明确标成“分析建议、非会议结论”，保留旧报告 §3 的深度分析
  或按场景重写；不要让分析语气爬进 `decisions`。
- `sources`：至少写 `primary`（逐字稿）、`secondary`（智能纪要）、`audio`、
  `timecode_note`、`speaker_note`、`limitations`。这一块会渲染到“依据与边界”。

完整字段看 schema 和 `examples/jiaotou-20261222/meeting.json`；短样例在
`examples/minimal/meeting.json`。可以借助 schema 校验 JSON，最后必须再跑
本技能自带校验器。

### 4. 图解：四张以内，先问“没有它会不会更难懂”

图解不是装饰，也不是新证据。只允许从模型里已经成立的事实压缩而来，不在图里
引入新数字、新判断或更强的承诺。支持四种：

| kind | 用来回答 | 数据入口 |
|---|---|---|
| `mindmap` | 一场会“全貌”是什么？ | `data.center` + `data.branches` |
| `structure` | 系统/组织之间怎么接、怎么回流？ | `data.top/link/core/optional/reuse` |
| `flow` | 下一步按什么顺序做？ | `data.steps` + `data.parallel` |
| `paths` | 同一目标有哪些上游路径、卡在哪？ | `data.paths`（可标条件性步骤） |

推荐先画 1 张脑图讲全貌；有真实结构/阶段/路径时再加。短会可只用脑图。
`diagrams` 为空完全合法。字段、长度、颜色枚举、`optional_index` 的用法在
`references/diagram-schema.md`，不要凭感觉编造键名。

### 5. 校验：先 `--strict`，再看断言

```bash
python3 scripts/validate_meeting.py examples/jiaotou-20261222/meeting.json --strict
python3 scripts/validate_meeting.py examples/minimal/meeting.json --strict
```

它会检查必填、tone 枚举、章节时间、表格列数、首列编号重复、图解类型等。
`--json` 给机读结果。有 warning 的常见来源：没有证据时间码、metrics 太多、
优先级不是 P0/P1/P2、缺少 sources。**警告要么修，要么在交付说明里说清楚为什么
可以接受**；不要把失败当通过。另外仍要人工检查：

- 每条“已明确/决议”是否能回到时间码或原话？有没有把“原则同意”与“已同意”
  混在一起？是否把转写误字当成了正式名称？
- 会议上的“建议牵头/建议时限”是否在正文、表格中被误读为“已承诺”？
- 数字是否与原文口径一致？有没有从数量推出来源、可交付性、实时性？
- 说话人推断是否标明？是否把一名发言人被追问两次写成“多人共识”？

### 6. 渲染：默认 HTML + MD，Word 可选

把原音频放到最终输出目录的 `media/` 下（建议保留原文件名），`meta.audio`
写相对 HTML 的路径，例如 `"media/772...m4a"`。然后：

```bash
# 默认：单文件 HTML + Markdown
python3 scripts/render.py meeting.json -o OUT_DIR \
  --stem "20261222-会议主题-会议纪要"

# 用户明确要 Word 时再加（同一模型，不另写一份内容）
python3 scripts/render.py meeting.json -o OUT_DIR \
  --stem "20261222-会议主题-会议纪要" --formats md,html,word
# 或加 --word
```

- HTML 是**自包含**的：CSS/JS 内联，除本地音频外无外链依赖，可离线双击打开；
  含：封面/速览、音频章节（点击可跳播、进度条）、四类图解、场景表、状态板、
  行动/问题/纠偏表、分析与来源边界；桌面和手机均可读。
- Markdown 是同等内容的主稿，首段注明“HTML 为阅读版”，不要只交 HTML。
- Word 由同一模型直接生成（`scripts/export_word.py`），保留封面、标题层级、
  表格、页眉页脚和“建议≠决议”的视觉区分；HTML 里的交互矢量图在 Word 中以
  等价文本表呈现。`--word` 失败不应删除已生成的 HTML/MD，命令会返回非零并
  打印 `Word export failed: …`。
- 生成后跑浏览器 QA：不溢出、导航能跳、章节按钮能 seek、音频能 play/pause、
  手机宽度无整页横向滚动。没有实际打开过，就不要说“已验证渲染”。

### 7. 交付时怎么讲

先给结论和三个“必须拍板的问题”，再给文件链接（HTML 主阅读、MD 主稿、可选
Word）。用一两句说明：时间码是逐字转写起点；已明确/方向/未定分别是什么；
智能纪要与逐字稿冲突时以逐字稿为线索、以原音为准。不要把全部表格粘贴到聊天里。
若用户后续要改内容，改 `meeting.json` 后重跑渲染即可，不要手改 HTML。

## 硬性输出契约

1. **默认 HTML + MD**；Word 仅在用户要求时增加，不默认给三份文件。
2. 同一事实只写一次在模型里，所有格式都来自它；不要各自维护。
3. 不编造决议、责任人、日期、数据量、系统能力；无证据就写“未确认/待定”。
4. 不把转写中的明显误字直接当专名；宁可保留原词并标“待核”。
5. 不展示会前私人通话、未公开的敏感内容；只取与会议主题相关的部分。
6. 私人录音/数据按原级别对待：不擅自上传到第三方；生成 HTML 只引用本地文件。
7. 交付前必须实际运行 `validate_meeting.py --strict` 与渲染；没有跑过就说没跑。

## 文件地图

```
audio-meeting-minutes/
  SKILL.md                     # 本文件（工作流与契约）
  README.md                    # 安装、命令、目录、故障排查
  references/
    scenarios.md               # 场景判别 + 专属模块
    evidence-rules.md          # 证据等级、三态、防越权承诺、自检
    diagram-schema.md          # 四类图解 JSON 结构
    asr-and-audio.md           # 转写、切片、时间码、音频章节
  scripts/
    transcribe.py              # 无可用转写工具时的 ffmpeg + whisper.cpp 兜底
    validate_meeting.py        # 模型校验器
    render.py                  # meeting.json -> MD + 单文件 HTML (+ 可选 Word)
    export_word.py             # Word 导出器（由 render.py --word 调用）
  assets/
    dossier.css                # HTML 长卷的版式（藏青/墨绿/暖米色）
    dossier.js                 # 音频、章节跳播、导航高亮、进度条
  templates/
    meeting.schema.json        # JSON Schema（字段参考）
  examples/
    minimal/meeting.json       # 最小可用示例（短会）
    jiaotou-20261222/          # 真实样例：数据底座及数据中台调研
```

## 常见失败与修正

| 症状 | 修正 |
|---|---|
| “音视频能接/原则上同意”被写成已确认 | 改成 `direction`，在正文写“原话是方向判断/需以正式规约为准” |
| 给纪要补了原文没有的负责人/日期 | 改回“责任人待定/建议时限”，或删除；会上有明确承诺才写进 decisions |
| 智能纪要的“已明确”与逐字稿冲突 | 以逐字稿为线索、回原音；在 `tables[corrections]` 写清原话/建议口径，降低结论强度 |
| 图解文字溢出、手机不能读 | 缩短条目数，脑图每侧不超过 3 支，每支 2–4 条；不要为了“全”硬塞 |
| 音频章节点了不跳 | 检查 `meta.audio` 相对路径、`duration_sec`、每章 `start_sec/end_sec`；看 `validate_meeting.py --strict` 和时间码日志 |
| Word 导出失败但 HTML/MD 已在 | 看 `Word export failed:` 后的原因；安装/校验 python-docx；可先用默认 HTML/MD 交付 |
| 会议只有智能纪要 | 不装成有逐字稿：写清依据限制，少用/不用 confirmed，图表只做“纪要给出的线索” |

方法底座参考 `intelligent-minutes`；本技能的场景模块、图解与呈现层为其上的扩展。
