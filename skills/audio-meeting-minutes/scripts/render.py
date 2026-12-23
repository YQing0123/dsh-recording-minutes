#!/usr/bin/env python3
"""Render a meeting.json into a self-contained HTML dossier and/or Markdown.

Default outputs: HTML + Markdown. Word is intentionally opt-in (--word).

Usage:
    python render.py meeting.json -o output_dir --stem "20261222-会议纪要"
    python render.py meeting.json -o output_dir --formats md,html
    python render.py meeting.json -o output_dir --formats html,word
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
from datetime import date
from pathlib import Path

try:
    import markdown as mdlib
except ImportError:  # pragma: no cover - helpful message at render time
    mdlib = None

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"

TONE = {
    "confirmed": {"dot": "●", "label": "会上明确", "css": "confirm"},
    "direction": {"dot": "◐", "label": "方向 / 意向 / 待核", "css": "direction"},
    "open": {"dot": "○", "label": "未定 / 缺口 / 风险", "css": "open"},
    "mixed": {"dot": "◐", "label": "强项与缺口并存", "css": "mixed"},
    "muted": {"dot": "·", "label": "背景", "css": "muted"},
}


def esc(v) -> str:
    return html.escape("" if v is None else str(v), quote=True)


def inline(v) -> str:
    """Escape HTML, then keep simple **bold** and line breaks."""
    s = esc(v)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    return s.replace("\n", "<br>")


def cls_tone(tone: str | None, prefix: str = "tone") -> str:
    if tone in TONE:
        return f"{prefix}-{TONE[tone]['css']}"
    return f"{prefix}-muted"


def svg_text_lines(lines, x, y, line_h, cls, anchor="start", size=None):
    spans = []
    for i, line in enumerate(lines):
        spans.append(
            f'<tspan x="{x}" dy="{0 if i == 0 else line_h}">{esc(line)}</tspan>'
        )
    extra = f' font-size="{size}"' if size else ""
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" class="{cls}"{extra}>{"".join(spans)}</text>'


# ---------------------------------------------------------------------------
# Hero & snapshot
# ---------------------------------------------------------------------------
def render_hero(m: dict) -> str:
    meta = m.get("meta", {})
    summary = m.get("summary", {})
    lines = meta.get("title_lines") or [meta.get("title", "会议纪要")]
    title_html = "".join(f'<span class="hero-line">{esc(line)}</span>' for line in lines)
    duration = esc(meta.get("duration", "—"))
    # A small, deterministic audio waveform. Purely decorative.
    bars = []
    seed = sum(ord(c) for c in meta.get("title", "meeting"))
    for i in range(46):
        h = 18 + ((seed + i * 13) * 7 + (i * i) * 3) % 72
        bars.append(f'<i style="height:{h}%"></i>')
    wave = "".join(bars)

    questioners = meta.get("questioners", [])
    if isinstance(questioners, str):
        questioners = [questioners]
    qtext = "　·　".join(esc(x) for x in questioners)
    people_rows = ""
    if meta.get("respondent"):
        people_rows += f'<div><dt>被调研方</dt><dd>{esc(meta.get("respondent"))}</dd></div>'
    if qtext:
        people_rows += f'<div><dt>提问方</dt><dd>{qtext}</dd></div>'
    if not people_rows:
        people_rows = '<div><dt>参会人员</dt><dd>未识别</dd></div>'
    lead = summary.get("lead", "")
    pull = summary.get("pullquote", "")
    meta_items = ""
    for k, v in (
        ("会议名称", meta.get("meeting_name", "")),
        ("会议时间", f'{meta.get("date", "")} {meta.get("weekday", "")} · {meta.get("time", "")}'.strip(" ·")),
        ("场景", meta.get("scenario_label", "")),
        ("依据", meta.get("basis", "")),
    ):
        if v:
            meta_items += f'<div><dt>{esc(k)}</dt><dd>{esc(v)}</dd></div>'

    return f"""
<header class="hero" id="top">
  <div class="hero-rule"><span>{esc(meta.get('kicker', 'MEETING MINUTES'))}</span><span>{esc(meta.get('series', ''))}</span></div>
  <div class="hero-grid">
    <div class="hero-copy">
      <p class="hero-overline">{esc(meta.get('date', ''))} · {esc(meta.get('weekday', ''))}　<span>{esc(meta.get('edition', ''))}</span></p>
      <h1 class="hero-title">{title_html}</h1>
      <p class="hero-deck">{esc(meta.get('deck', ''))}</p>
      <p class="hero-lead">{esc(lead)}</p>
      <blockquote class="hero-pullquote">{esc(pull)}</blockquote>
    </div>
    <aside class="dossier" aria-label="会议音频与元数据">
      <div class="dossier-top"><span>录音信息</span><span class="rec">已录制</span></div>
      <div class="dossier-duration">{duration}</div>
      <div class="dossier-sub">原始音频时长 · {esc(meta.get('time', ''))}</div>
      <div class="dossier-wave" aria-hidden="true">{wave}</div>
      <dl class="dossier-list">
        {people_rows}
        <div><dt>记录方式</dt><dd>逐字转写 + 音频智能章节</dd></div>
      </dl>
      <div class="dossier-bottom">{esc(meta.get('scenario_label', ''))}　/　{esc(meta.get('edition', ''))}</div>
    </aside>
  </div>
  <dl class="hero-meta">{meta_items}</dl>
</header>
"""


def render_metrics(metrics: list) -> str:
    if not metrics:
        return ""
    cells = []
    for x in metrics:
        cells.append(
            f"""<div class="metric">
  <div class="metric-val">{esc(x.get('value',''))}<span>{esc(x.get('unit',''))}</span></div>
  <div class="metric-label">{esc(x.get('label',''))}</div>
  <div class="metric-note">{esc(x.get('note',''))}</div>
</div>"""
        )
    return f'<div class="metrics" aria-label="关键数字">{"".join(cells)}</div>'


def render_findings(items: list) -> str:
    if not items:
        return ""
    cards = []
    for x in items:
        tone = TONE.get(x.get("tone"), TONE["confirmed"])
        cards.append(
            f"""<article class="finding {cls_tone(x.get('tone'))}">
  <div class="finding-top"><span class="finding-no">{esc(x.get('no',''))}</span><span class="pill {tone['css']}">{tone['dot']} {tone['label']}</span></div>
  <h3>{esc(x.get('title',''))}</h3>
  <p>{inline(x.get('body',''))}</p>
  <div class="finding-impact"><span>对项目</span>{inline(x.get('impact',''))}</div>
  <div class="finding-ev">证据 <span>{esc(x.get('evidence',''))}</span></div>
</article>"""
        )
    return f'<div class="findings">{"".join(cards)}</div>'


def render_priority_questions(items: list) -> str:
    if not items:
        return ""
    li = "".join(
        f"""<li><span class="pq-no">{esc(x.get('no',''))}</span><div><h4>{esc(x.get('title',''))}</h4><p>{esc(x.get('detail',''))}</p><span class="ev">证据 {esc(x.get('evidence',''))}</span></div></li>"""
        for x in items
    )
    return f"""<div class="urgent">
  <div class="urgent-head"><span class="eyebrow">MUST DECIDE FIRST</span><h3>三个必须先拍板的问题</h3></div>
  <ol class="urgent-list">{li}</ol>
</div>"""


# ---------------------------------------------------------------------------
# Chapters
# ---------------------------------------------------------------------------
def render_chapters_section(m: dict) -> str:
    chapters = m.get("chapters", [])
    if not chapters:
        return ""
    meta = m.get("meta", {})
    audio = meta.get("audio", "")
    # Accept absolute paths only for the source field when not copied, but the
    # rendered document prefers a relative audio path next to the HTML file.
    audio_attr = esc(audio)
    chapter_items = []
    for index, ch in enumerate(chapters):
        tone = ch.get("tone", "confirmed")
        points = "".join(f"<li>{inline(p)}</li>" for p in ch.get("points", []))
        end_sec = ch.get("end_sec")
        if end_sec is None and ch.get("end"):
            try:
                parts = str(ch["end"]).split(":")
                end_sec = int(parts[-2]) * 60 + int(parts[-1])
            except (IndexError, TypeError, ValueError):
                end_sec = None
        if end_sec is None and index + 1 < len(chapters):
            end_sec = chapters[index + 1].get("start_sec")
        chapter_items.append(
            f"""<article class="chapter {cls_tone(tone)}" data-start="{esc(ch.get('start_sec', 0))}" data-end="{esc(end_sec if end_sec is not None else '')}">
  <div class="chapter-rail"><span class="chapter-no">{esc(ch.get('no',''))}</span><span class="chapter-dot"></span></div>
  <div class="chapter-main">
    <div class="chapter-top">
      <button type="button" class="chapter-time" data-start="{esc(ch.get('start_sec', 0))}" title="点击定位到音频">{esc(ch.get('start',''))}–{esc(ch.get('end',''))}</button>
      <span class="chapter-tag">{esc(ch.get('tag',''))}</span>
    </div>
    <h3 class="chapter-title">{esc(ch.get('title',''))}</h3>
    <p class="chapter-summary">{esc(ch.get('summary',''))}</p>
    <ul class="chapter-points">{points}</ul>
    <div class="chapter-ev"><span>证据</span>{esc(ch.get('evidence',''))}</div>
  </div>
</article>"""
        )

    return f"""
<div class="audio-dock" id="audio-dock">
  <audio id="meeting-audio" preload="metadata" src="{audio_attr}"></audio>
  <button type="button" class="audio-btn" id="audio-toggle" aria-label="播放录音">▶</button>
  <div class="audio-info">
    <div class="audio-title">原始录音 <span>50:09 分钟 · 本地文件</span></div>
    <div class="audio-track-row">
      <span id="audio-now">00:00</span>
      <input type="range" id="audio-seek" min="0" max="{esc(meta.get('duration_sec', 3009))}" value="0" step="1" aria-label="录音进度">
      <span id="audio-total">{esc(meta.get('duration','50:09'))}</span>
    </div>
  </div>
  <div class="audio-hint" id="audio-hint">点章节时间即可跳转到对应讨论</div>
</div>
<div class="chapter-list">{''.join(chapter_items)}</div>
<div class="reading-note edge-note"><span>时间码怎么读</span>时间码来自逐字转写的发言起始时间，并非逐字精确到秒；章节边界按相近议题归并。会前 00:00–05:07 无实质调研结论。</div>
"""


# ---------------------------------------------------------------------------
# Topics
# ---------------------------------------------------------------------------
def render_topics(topics: list) -> str:
    if not topics:
        return ""
    cards = []
    for i, t in enumerate(topics, 1):
        tone = TONE.get(t.get("tone"), TONE["confirmed"])
        points = "".join(f"<li>{inline(p)}</li>" for p in t.get("points", []))
        cards.append(
            f"""<article class="topic {cls_tone(t.get('tone'))}">
  <div class="topic-head"><span class="topic-no">{esc(t.get('id') or f'T{i:02d}')}</span><span class="pill {tone['css']}">{tone['dot']} {esc(t.get('tag', tone['label']))}</span></div>
  <h3>{esc(t.get('title',''))}</h3>
  <p class="topic-lead">{inline(t.get('lead',''))}</p>
  <ul>{points}</ul>
  <div class="topic-ev"><span>证据</span>{esc(t.get('evidence',''))}</div>
</article>"""
        )
    return f'<div class="topics-grid">{"".join(cards)}</div>'


# ---------------------------------------------------------------------------
# Diagrams (mindmap, structure, flow, paths)
# ---------------------------------------------------------------------------
def render_mindmap(diagram: dict) -> str:
    d = diagram.get("data", {})
    W, H = 1160, 720
    cx, cb_w, cb_h = W // 2, 250, 112
    center_x = cx - cb_w // 2
    center_y = (H - cb_h) // 2
    branch_w = 272
    sides = {"left": [], "right": []}
    for i, br in enumerate(d.get("branches", [])):
        side = br.get("side") or ("left" if i % 2 == 0 else "right")
        if side not in sides:
            side = "left"
        sides[side].append(br)

    out = [
        f'<svg class="diagram-svg mindmap-svg" viewBox="0 0 {W} {H}" role="img" aria-label="{esc(diagram.get("title", "会议脑图"))}" xmlns="http://www.w3.org/2000/svg">',
        f'<title>{esc(diagram.get("title", "会议脑图"))}</title>',
        f'<defs><pattern id="mm-dots-{esc(diagram.get("id","mm"))}" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.1" fill="#cbbfae" opacity=".55"/></pattern></defs>',
        f'<rect x="0" y="0" width="{W}" height="{H}" rx="22" fill="#fbf8f0"/>',
        f'<rect x="0" y="0" width="{W}" height="{H}" rx="22" fill="url(#mm-dots-{esc(diagram.get("id","mm"))})"/>',
        f'<text x="30" y="34" class="mm-kicker">MEETING ATLAS</text>',
        f'<text x="{W-30}" y="34" text-anchor="end" class="mm-kicker">会议全景 · {len(d.get("branches", []))} 个分支</text>',
    ]
    # center
    out.append(f'<rect x="{center_x}" y="{center_y}" width="{cb_w}" height="{cb_h}" rx="22" fill="#102b3f"/>')
    out.append(f'<circle cx="{center_x+28}" cy="{center_y+26}" r="5" fill="#c6a04b"/>')
    out.append(f'<text x="{center_x+42}" y="{center_y+30}" class="mm-center-kicker">会议全景</text>')
    title_lines = [l for l in (d.get("center", {}).get("title", "") or "").split("\n") if l]
    ty = center_y + (48 if len(title_lines) > 1 else 58)
    out.append(svg_text_lines(title_lines, cx, ty, 27, "mm-center-title", "middle"))
    sub = d.get("center", {}).get("subtitle", "")
    out.append(svg_text_lines(sub.split("\n"), cx, center_y + 88, 16, "mm-center-sub", "middle"))

    # branches
    for side in ("left", "right"):
        brs = sides[side]
        n = len(brs)
        for j, br in enumerate(brs):
            if n == 1:
                by = H / 2
            else:
                by = 92 + j * ((H - 184) / (n - 1))
            items = br.get("items", [])
            bh = 43 + max(1, len(items)) * 21 + 13
            bx = 26 if side == "left" else W - 26 - branch_w
            tone = br.get("tone", "confirm")
            color = {"confirm": "#0b706b", "direction": "#9b772b", "open": "#b04a3a", "mixed": "#396c7c"}.get(tone, "#0b706b")
            fill = {"confirm": "#f7fbf9", "direction": "#fbf8ee", "open": "#fdf6f1", "mixed": "#f4f9fa"}.get(tone, "#f7fbf9")
            # connector: from center edge to card inner edge
            start_x = center_x if side == "left" else center_x + cb_w
            end_x = bx + branch_w if side == "left" else bx
            mid = (start_x + end_x) / 2
            path = f"M {start_x} {center_y + cb_h/2:.1f} C {mid} {center_y + cb_h/2:.1f}, {mid} {by:.1f}, {end_x} {by:.1f}"
            out.append(f'<path d="{path}" fill="none" stroke="{color}" stroke-width="3" stroke-linecap="round" opacity=".55"/>')
            out.append(f'<circle cx="{end_x}" cy="{by:.1f}" r="5" fill="{color}"/>')
            out.append(f'<rect x="{bx}" y="{by-bh/2:.1f}" width="{branch_w}" height="{bh:.1f}" rx="15" fill="{fill}" stroke="{color}" stroke-width="1.5"/>')
            out.append(f'<circle cx="{bx+20}" cy="{by-bh/2+24:.1f}" r="4.5" fill="{color}"/>')
            out.append(f'<text x="{bx+32}" y="{by-bh/2+29:.1f}" class="mm-branch-title" fill="#102b3f">{esc(br.get("title",""))}</text>')
            tag = br.get("tag", "")
            if tag:
                out.append(f'<text x="{bx+branch_w-16}" y="{by-bh/2+27:.1f}" text-anchor="end" class="mm-branch-tag" fill="{color}">{esc(tag)}</text>')
            for k, item in enumerate(items):
                vy = by - bh / 2 + 52 + k * 21
                out.append(f'<circle cx="{bx+22}" cy="{vy-4:.1f}" r="2.2" fill="{color}" opacity=".7"/>')
                out.append(f'<text x="{bx+33}" y="{vy:.1f}" class="mm-item">{esc(item)}</text>')
    out.append('</svg>')
    return "".join(out)


def render_structure(diagram: dict) -> str:
    d = diagram.get("data", {})
    top = d.get("top", {})
    link = d.get("link", {})
    core = d.get("core", {})
    optional = d.get("optional", {})
    reuse = d.get("reuse", {})
    items = "".join(
        f'<div class="arch-item"><span class="arch-i-no">{i:02d}</span><b>{esc(x)}</b></div>'
        for i, x in enumerate(core.get("items", []), 1)
    )
    opt_items = "".join(f"<span>{esc(x)}</span>" for x in optional.get("items", []))
    return f"""
<div class="arch">
  <div class="arch-layer arch-top">
    <div class="arch-headline"><span class="pill confirm">{esc(top.get('tag',''))}</span><h4>{esc(top.get('title',''))}</h4></div>
    <p>{esc(top.get('body',''))}</p>
  </div>
  <div class="arch-links">
    <div class="arch-link down"><span class="arch-arrow">↓</span><span class="arch-link-title">{esc(link.get('down',''))}</span><span class="arch-link-note">{esc(link.get('down_note',''))}</span></div>
    <div class="arch-link up"><span class="arch-arrow">↑</span><span class="arch-link-title">{esc(link.get('up',''))}</span><span class="arch-link-note">{esc(link.get('up_note',''))}</span></div>
  </div>
  <div class="arch-layer arch-core">
    <div class="arch-core-head"><span class="arch-core-tag">{esc(core.get('tag',''))}</span><h4>{esc(core.get('title',''))}</h4><span class="arch-core-note">统一接入 · 能力复用</span></div>
    <div class="arch-items">{items}</div>
  </div>
  <div class="arch-foot">
    <div class="arch-opt"><span class="arch-foot-label">{esc(optional.get('label',''))}</span><div class="arch-chips">{opt_items}</div><em>{esc(optional.get('note',''))}</em></div>
    <div class="arch-reuse"><span class="arch-foot-label">{esc(reuse.get('label',''))}</span><p>{esc(reuse.get('text',''))}</p></div>
  </div>
</div>
"""


def render_flow(diagram: dict) -> str:
    d = diagram.get("data", {})
    steps = d.get("steps", [])
    lis = []
    for s in steps:
        tag = str(s.get("tag", ""))
        tagcls = "p0" if tag == "P0" else ("p1" if tag == "P1" else "ghost")
        lis.append(
            f'<li class="flow-step">'
            f'<div class="flow-top"><span class="flow-no">{esc(s.get("no",""))}</span><span class="pill {tagcls}">{esc(tag)}</span></div>'
            f'<h4>{esc(s.get("title",""))}</h4><p>{esc(s.get("detail",""))}</p><div class="flow-meta">{esc(s.get("meta",""))}</div></li>'
        )
    parallel = d.get("parallel", "")
    return f"""
<div class="flow-scroll"><ol class="flow-steps">{''.join(lis)}</ol></div>
{f'<div class="flow-parallel"><span>并行</span>{esc(parallel)}</div>' if parallel else ''}
"""


def render_paths(diagram: dict) -> str:
    d = diagram.get("data", {})
    rows = []
    for p in d.get("paths", []):
        tone = p.get("tone", "teal")
        steps_html = []
        for i, st in enumerate(p.get("steps", [])):
            if isinstance(st, dict):
                label, note = st.get("label", ""), st.get("note", "")
            else:
                label, note = str(st), ""
            opt = " optional" if p.get("optional_index") == i else ""
            small = '<span class="path-opt-tag">条件性</span>' if opt else ""
            steps_html.append(
                f'<div class="path-step{opt}">{small}<span>{esc(label)}</span>{f"<em>{esc(note)}</em>" if note else ""}</div>'
            )
            if i < len(p.get("steps", [])) - 1:
                steps_html.append('<span class="path-arrow" aria-hidden="true">→</span>')
        rows.append(
            f"""<article class="path-row tone-{esc(tone)}">
  <div class="path-head"><span class="path-label">{esc(p.get('label',''))}</span><span class="path-ev">证据 {esc(p.get('evidence',''))}</span></div>
  <div class="path-scroll"><div class="path-rail">{''.join(steps_html)}</div></div>
  <div class="path-condition">{esc(p.get('condition',''))}</div>
  {f'<div class="path-footnote">{esc(p.get("footnote",""))}</div>' if p.get('footnote') else ''}
</article>"""
        )
    caveat = d.get("caveat", "")
    return f"""<div class="paths">{''.join(rows)}</div>
{f'<div class="reading-note edge-note"><span>注意</span>{esc(caveat)}</div>' if caveat else ''}"""


DIAGRAM_RENDERERS = {
    "mindmap": render_mindmap,
    "structure": render_structure,
    "flow": render_flow,
    "paths": render_paths,
}


def render_diagram(diagram: dict) -> str:
    kind = diagram.get("kind", "mindmap")
    fn = DIAGRAM_RENDERERS.get(kind)
    if not fn:
        return ""
    inner = fn(diagram)
    scroll_cls = "diagram-scroll" if kind == "mindmap" else ""
    body = f'<div class="{scroll_cls}">{inner}</div>' if scroll_cls else inner
    return f"""
<figure class="diagram" id="diagram-{esc(diagram.get('id','diagram'))}">
  <div class="diagram-head">
    <div><span class="eyebrow">{esc(diagram.get('eyebrow',''))}</span><h3>{esc(diagram.get('title',''))}</h3></div>
    <p>{esc(diagram.get('description',''))}</p>
  </div>
  <div class="diagram-body">{body}</div>
  <figcaption><span>读图</span>{esc(diagram.get('note',''))}</figcaption>
</figure>"""


# ---------------------------------------------------------------------------
# Status / decisions / tables / notes
# ---------------------------------------------------------------------------
def render_decisions(items: list) -> str:
    if not items:
        return ""
    cards = []
    for x in items:
        tone = TONE.get(x.get("tone"), TONE["confirmed"])
        caveat = f'<p class="decision-caveat">{esc(x.get("caveat",""))}</p>' if x.get("caveat") else ""
        cards.append(
            f"""<article class="decision {cls_tone(x.get('tone'))}">
  <div class="decision-top"><span class="decision-id">{esc(x.get('id',''))}</span><span class="decision-label">{esc(x.get('label',''))}</span><span class="pill {tone['css']}">{esc(x.get('status',''))}</span></div>
  <h4>{esc(x.get('title',''))}</h4>
  <p>{inline(x.get('detail',''))}</p>
  {caveat}
  <div class="decision-ev"><span>证据</span>{esc(x.get('evidence',''))}</div>
</article>"""
        )
    return f'<div class="decisions">{ "".join(cards) }</div>'


def render_status(board: dict) -> str:
    if not board:
        return ""
    specs = [
        ("confirmed", "会上已明确", "可以写进设计依据口径；正式生效仍以文件为准。", "✓"),
        ("tentative", "方向 / 意向 / 待核", "方向不能写成承诺；先确认条件、边界和责任人。", "◐"),
        ("open", "未定 / 缺口 / 风险", "不能当作已有能力或已确认事项排期。", "○"),
    ]
    cols = []
    for key, title, sub, sym in specs:
        arr = board.get(key, [])
        if not arr:
            continue
        items = "".join(
            f'<li><p>{inline(x.get("text",""))}</p><span class="ev">{esc(x.get("evidence",""))}</span></li>'
            for x in arr
        )
        cols.append(
            f'<div class="status-col {key}"><div class="status-head"><span class="status-sym">{sym}</span><div><h3>{title}</h3><p>{sub}</p></div><span class="status-count">{len(arr):02d}</span></div><ol class="status-list">{items}</ol></div>'
        )
    return f'<div class="status-board">{"".join(cols)}</div>'


TABLE_WIDTHS = {
    "supply": [5, 12, 17, 53, 13],
    "gaps": [5, 12, 32, 38, 13],
    "roles": [5, 15, 24, 56],
    "actions": [6.5, 6.5, 28.5, 19.5, 11.5, 27.5],
    "questions": [6, 6.5, 31, 37.5, 19],
    "corrections": [3.5, 24, 35.5, 37],
}


def cell_html(value, col_index: int, col_name: str) -> str:
    text = "" if value is None else str(value)
    raw = text.strip()
    if col_index == 1 and raw in ("P0", "P1", "P2"):
        cls = {"P0": "p0", "P1": "p1", "P2": "p2"}.get(raw, "ghost")
        return f'<td><span class="pill {cls}">{esc(raw)}</span></td>'
    # Inline state markers get subtle styling, content stays untouched.
    if raw.startswith("○") or "○ " in raw:
        return f'<td class="cell-open">{inline(text)}</td>'
    if raw.startswith("◐") or "◐ " in raw:
        return f'<td class="cell-direction">{inline(text)}</td>'
    return f"<td>{inline(text)}</td>"


def render_table(t: dict, extra_class: str = "") -> str:
    cols = t.get("columns", [])
    rows = t.get("rows", [])
    tid = t.get("id", "table")
    widths = TABLE_WIDTHS.get(tid, [100 / max(1, len(cols))] * max(1, len(cols)))
    colgroup = "".join(f'<col style="width:{w}%">' for w in widths)
    head = "".join(f"<th>{esc(c)}</th>" for c in cols)
    body_rows = []
    for r in rows:
        cells = []
        for i, c in enumerate(r):
            cname = cols[i] if i < len(cols) else ""
            cells.append(cell_html(c, i, cname))
        body_rows.append("<tr>" + "".join(cells) + "</tr>")
    intro = f'<p class="table-intro">{esc(t.get("intro",""))}</p>' if t.get("intro") else ""
    note = f'<div class="table-note"><span>注</span>{inline(t.get("note",""))}</div>' if t.get("note") else ""
    eyebrow = f'<span class="eyebrow">{esc(t.get("eyebrow",""))}</span>' if t.get("eyebrow") else ""
    heading = f'<div class="table-head"><div>{eyebrow}<h3>{esc(t.get("title",""))}</h3></div></div>' if t.get("title") else ""
    return f"""
<div class="table-card {extra_class} tone-{esc(t.get('tone','mixed'))}" id="table-{esc(tid)}">
  {heading}{intro}
  <div class="table-scroll"><table class="data-table table-{esc(tid)}"><colgroup>{colgroup}</colgroup><thead><tr>{head}</tr></thead><tbody>{''.join(body_rows)}</tbody></table></div>
  {note}
</div>"""


def render_analysis(m: dict) -> str:
    ana = m.get("analysis") or {}
    mdtext = ana.get("markdown", "")
    if not mdtext:
        return ""
    if mdlib is None:
        inner = f"<pre>{esc(mdtext)}</pre>"
    else:
        inner = mdlib.markdown(mdtext, extensions=["tables", "sane_lists", "nl2br"])
    return f'<div class="prose">{inner}</div>'


def render_sources(s: dict) -> str:
    if not s:
        return ""
    blocks = []
    for key, label in (
        ("primary", "主依据 · 逐字转写"),
        ("secondary", "对照 · 智能纪要"),
        ("audio", "原始录音"),
        ("old_report", "旧版报告"),
    ):
        if s.get(key):
            blocks.append(f'<div class="source-row"><dt>{label}</dt><dd>{esc(s[key])}</dd></div>')
    limits = "".join(f"<li>{esc(x)}</li>" for x in s.get("limitations", []))
    asr = s.get("asr_corrections")
    speaker = s.get("speaker_note")
    timecode = s.get("timecode_note")
    return f"""
<div class="sources">
  <div class="source-card"><h3>来源与版本</h3><dl>{''.join(blocks)}</dl></div>
  <div class="source-card"><h3>时间码与说话人</h3><p>{esc(timecode)}</p><p>{esc(speaker)}</p></div>
  <div class="source-card"><h3>边界与限制</h3><ul class="limits">{limits}</ul>{f'<p class="small-print"><b>常见转写错词：</b>{esc(asr)}</p>' if asr else ''}</div>
</div>"""


# ---------------------------------------------------------------------------
# Sections and document assembly
# ---------------------------------------------------------------------------
NAV_LABELS = {
    "snapshot": "速览",
    "chapters": "章节",
    "topics": "要点",
    "diagrams": "图解",
    "scenario": "清单",
    "status": "状态",
    "actions": "行动",
    "questions": "追问",
    "corrections": "纠偏",
    "analysis": "分析",
    "sources": "依据",
}


def section_html(no: int, sid: str, kicker: str, title: str, lead: str, body: str) -> str:
    lead_html = f'<p class="section-lead">{inline(lead)}</p>' if lead else ""
    return f"""
<section class="section" id="{sid}">
  <div class="section-index"><span>{no:02d}</span><i></i></div>
  <div class="section-head">
    <div><div class="eyebrow">{esc(kicker)}</div><h2>{esc(title)}</h2></div>
    {lead_html}
  </div>
  <div class="section-body">{body}</div>
</section>"""


def build_sections(m: dict):
    sections = []

    def add(sid, kicker, title, lead, body):
        if body:
            sections.append((sid, kicker, title, lead, body))

    summary = m.get("summary", {})
    snapshot = f"""
<div class="verdict">
  <div class="verdict-copy">
    <span class="eyebrow">VERDICT</span>
    <h3>{esc(summary.get('headline',''))}</h3>
    <p>{inline(summary.get('lead',''))}</p>
  </div>
  <blockquote class="verdict-quote">{esc(summary.get('pullquote',''))}</blockquote>
</div>
{render_metrics(m.get('metrics', []))}
<div class="reading-note"><span>阅读提示</span>{inline(summary.get('reading_tip',''))}</div>
<div class="subhead"><h3>六个判断</h3><span class="subhead-note">先校准期待，再看细节</span></div>
{render_findings(m.get('key_findings', []))}
{render_priority_questions(m.get('priority_questions', []))}
"""
    add("snapshot", "01 / 速览", "先把结论放在前面", "这不是一篇把口头都写成承诺的纪要。用六条判断校准预期，再看章节与证据。", snapshot)

    add("chapters", "02 / 音频智能章节", "按时间读懂这 50 分钟", "10 个智能章节：先看摘要再跳音频；点章节时间可以定位到原音对应位置。", render_chapters_section(m))

    add("topics", "03 / 讨论要点", "把共识、条件和空白分开", "同样一句“可以接”，可能说的是已有接口、愿意协调，或只是方向判断。下面按主题归并关键口径，并保留时间码。", render_topics(m.get("topics", [])))

    diag_html = "".join(render_diagram(d) for d in m.get("diagrams", []))
    add("diagrams", "04 / 图解", "四张图，读懂会议结构", "脑图看全貌，结构图看接入，流程图看建议路线，路径图看可信数据空间的企业侧与公共侧。", diag_html)

    scen_html = "".join(render_table(t, "scenario-card") for t in m.get("scenario_sections", []))
    add("scenario", "05 / 场景深化 · 需求调研", "能供什么、缺什么、卡在谁", "依据“需求调研 × 沟通对接”场景加载：数据能力核对、缺口决策、待定角色三张表。", scen_html)

    decisions = render_decisions(m.get("decisions", []))
    status = render_status(m.get("status_board", {}))
    if decisions or status:
        body = ""
        if decisions:
            body += f'<div class="subhead"><h3>关键决策与安排</h3><span class="subhead-note">会上口径 · 不等同于正式批复</span></div>{decisions}'
        if status:
            body += f'<div class="subhead"><h3>状态核对：把口头承诺放回正确位置</h3><span class="subhead-note">● 明确　◐ 待核　○ 风险</span></div>{status}'
        add("status", "06 / 确认与待定", "哪些能写进设计依据，哪些还不能", "先区分会上明确、方向意向和未定缺口；正式生效、对外承诺仍以文件或原音为准。", body)

    tables = m.get("tables", [])
    by_id = {t.get("id"): t for t in tables}
    if "actions" in by_id:
        add("actions", "07 / 后续安排", "13 项建议行动：先做的与后补的", "建议时限从会议当日起算，属分析建议、非承诺。A 类清单可以直接作为专项群台账的起点。", render_table(by_id["actions"], "table-card-wide"))
    if "questions" in by_id:
        add("questions", "08 / 待确认", "还有哪些必须问清", "按 P0／P1／P2 分级；建议在专项群内以“问题编号 + 责任人 + 回复时限”跟踪。", render_table(by_id["questions"], "table-card-wide"))
    if "corrections" in by_id:
        add("corrections", "09 / 证据校验", "智能纪要，有十处需要纠偏", "智能纪要对脉络把握较好，但把口头、意向、计划写成了“明确、确认”。对外引用请以逐字转写和原音为准。", render_table(by_id["corrections"], "table-card-wide"))

    ana = m.get("analysis") or {}
    if ana.get("markdown"):
        add("analysis", "10 / 深入分析 · 非会议结论", ana.get("title", "这对项目意味着什么"), ana.get("intro", ""), render_analysis(m))
    sources = render_sources(m.get("sources", {}))
    add("sources", "11 / 依据与边界", "依据、方法与阅读边界", "本纪要如何形成，以及哪些地方不能把话说满。", sources)
    return sections


def render_html(m: dict) -> str:
    meta = m.get("meta", {})
    sections = build_sections(m)
    nav_parts = []
    for i, (sid, *_rest) in enumerate(sections, 1):
        label = NAV_LABELS.get(sid, sid)
        nav_parts.append(f'<a href="#{sid}" data-nav="{sid}">{esc(label)}</a>')
    nav = "".join(nav_parts)
    sec_html = "".join(section_html(i, sid, kicker, title, lead, body) for i, (sid, kicker, title, lead, body) in enumerate(sections, 1))
    css = (ASSETS / "dossier.css").read_text(encoding="utf-8")
    theme_file = ASSETS / "dsh-theme.css"
    if theme_file.exists():
        css += "\n\n/* ---- DeepSeek Harness reading theme ---- */\n" + theme_file.read_text(encoding="utf-8")
    js = (ASSETS / "dossier.js").read_text(encoding="utf-8")
    page_title = f'{meta.get("title", "会议纪要")} · {meta.get("deck", "")}'
    footer_line = esc((m.get("summary") or {}).get("footer", ""))
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{esc(meta.get('title',''))} — {esc(meta.get('deck',''))}。{esc((m.get('summary') or {}).get('headline',''))}">
<title>{esc(page_title)}</title>
<style>
{css}
</style>
</head>
<body>
<div class="progress" id="progress" aria-hidden="true"></div>
<header class="topbar" id="topbar">
  <a class="brand" href="#top" aria-label="回到顶部"><span class="brand-mark">纪</span><span class="brand-text">录音纪要<span>AI 会议纪要</span></span></a>
  <nav class="toc" aria-label="目录">{nav}</nav>
  <a class="topbar-chip" href="#sources">依据与边界</a>
</header>
<main>
<div class="container">
{render_hero(m)}
{sec_html}
<footer class="footer">
  <div class="footer-mark">M</div>
  <p>{footer_line}</p>
  <p class="footer-tool">{esc(meta.get('tool',''))}　·　{esc(meta.get('edition',''))}　·　默认 HTML + MD，Word 按需导出</p>
</footer>
</div>
</main>
<script>
{js}
</script>
</body>
</html>
"""


# ---------------------------------------------------------------------------
# Markdown
# ---------------------------------------------------------------------------
def md_escape_cell(s) -> str:
    return str(s).replace("|", "\\|").replace("\n", "<br>")


def md_table(columns, rows) -> str:
    lines = ["| " + " | ".join(md_escape_cell(c) for c in columns) + " |", "|" + "|".join(["---"] * len(columns)) + "|"]
    for r in rows:
        lines.append("| " + " | ".join(md_escape_cell(c) for c in r) + " |")
    return "\n".join(lines)


def mermaid_safe(s) -> str:
    s = str(s).replace("\n", " ").replace('"', "'")
    s = s.replace("[", "（").replace("]", "）").replace("(", "（").replace(")", "）")
    return s.strip()


def mermaid_for(diagram: dict) -> str:
    d = diagram.get("data", {})
    kind = diagram.get("kind")
    if kind == "mindmap":
        lines = ["mindmap", "  root((会议全景))"]
        for br in d.get("branches", []):
            lines.append("    " + mermaid_safe(br.get("title", "")))
            for it in br.get("items", []):
                lines.append("      " + mermaid_safe(it))
        return "```mermaid\n" + "\n".join(lines) + "\n```"
    if kind == "structure":
        top = d.get("top", {})
        link = d.get("link", {})
        core = d.get("core", {})
        opt = d.get("optional", {})
        reuse = d.get("reuse", {})
        lines = ["flowchart TB"]
        lines.append(f'  T["{mermaid_safe(top.get("title",""))} · {mermaid_safe(top.get("tag",""))}<br/>{mermaid_safe(top.get("body",""))}"]')
        lines.append(f'  C["{mermaid_safe(core.get("title",""))}<br/>{mermaid_safe(" / ".join(core.get("items", [])))}"]')
        lines.append(f'  T -->|"{mermaid_safe(link.get("down",""))}：{mermaid_safe(link.get("down_note",""))}"| C')
        lines.append(f'  C -->|"{mermaid_safe(link.get("up",""))}：{mermaid_safe(link.get("up_note",""))}"| T')
        if opt.get("items"):
            lines.append(f'  C -. "{mermaid_safe(opt.get("label","") + "：" + " · ".join(opt.get("items", [])))}" .-> O["开发管理类（可选）"]')
        if reuse.get("text"):
            lines.append(f'  C -.- R["{mermaid_safe(reuse.get("text",""))}"]')
        return "```mermaid\n" + "\n".join(lines) + "\n```"
    if kind == "flow":
        lines = ["flowchart LR"]
        steps = d.get("steps", [])
        for i, s in enumerate(steps):
            label = f'{s.get("no","")} {s.get("title","")}<br/>{s.get("detail","")}<br/>{s.get("meta","")}'
            lines.append(f'  S{i}["{mermaid_safe(label)}"]')
        for i in range(len(steps) - 1):
            lines.append(f"  S{i} --> S{i+1}")
        if d.get("parallel"):
            lines.append(f'  P["{mermaid_safe(d.get("parallel"))}"]')
        return "```mermaid\n" + "\n".join(lines) + "\n```"
    if kind == "paths":
        lines = ["flowchart LR"]
        for pi, p in enumerate(d.get("paths", [])):
            lines.append(f'  subgraph PATH{pi}["{mermaid_safe(p.get("label",""))}"]')
            lines.append("    direction LR")
            steps = p.get("steps", [])
            for i, st in enumerate(steps):
                label = st.get("label", "") if isinstance(st, dict) else str(st)
                opt = p.get("optional_index") == i
                lines.append(f'    N{pi}_{i}["{mermaid_safe(label)}{"（条件性）" if opt else ""}"]')
            for i in range(len(steps) - 1):
                arr = "-.->" if (p.get("optional_index") in (i, i + 1)) else "-->"
                lines.append(f"    N{pi}_{i} {arr} N{pi}_{i+1}")
            lines.append("  end")
        return "```mermaid\n" + "\n".join(lines) + "\n```"
    return ""


def render_markdown(m: dict) -> str:
    meta = m.get("meta", {})
    summary = m.get("summary", {})
    out = [f"# {meta.get('title', '会议纪要')}", "", f"**{meta.get('deck', '')}**", ""]
    out.append(md_table(["项目", "内容"], [
        ["会议名称", meta.get("meeting_name", "")],
        ["会议时间", f"{meta.get('date','')} {meta.get('weekday','')} {meta.get('time','')}".strip()],
        ["录音时长", meta.get("duration", "")],
        ["场景", meta.get("scenario_label", "")],
        ["被调研方", meta.get("respondent", "")],
        ["提问方", "、".join(meta.get("questioners", [])) if isinstance(meta.get("questioners"), list) else meta.get("questioners", "")],
        ["依据", meta.get("basis", "")],
    ]))
    out += ["", f"> **一句话结论：{summary.get('headline','')}**", ">", f"> {summary.get('lead','')}", ">", f"> **{summary.get('pullquote','')}**", ">", f"> 阅读提示：{summary.get('reading_tip','')}", ">", f"> {summary.get('scope','')}", ""]

    # 01 snapshot
    out += ["## 01 · 速览：先把结论放在前面", "", "### 关键数字", ""]
    for x in m.get("metrics", []):
        out.append(f"- **{x.get('value','')}{(' ' + x.get('unit','')) if x.get('unit') else ''}** — {x.get('label','')}；{x.get('note','')}")
    out += ["", "### 六个判断", ""]
    for f in m.get("key_findings", []):
        out.append(f"{int(f.get('no','0'))}. **{f.get('title','')}** {f.get('body','')}")
        out.append(f"   - 对项目：{f.get('impact','')}")
        out.append(f"   - 证据：{f.get('evidence','')}")
    out += ["", "### 三个必须先拍板的问题", ""]
    for q in m.get("priority_questions", []):
        out.append(f"{int(q.get('no','0'))}. **{q.get('title','')}** {q.get('detail','')}（证据：{q.get('evidence','')}）")
    out.append("")

    # 02 chapters
    out += ["## 02 · 音频智能章节", "", "> 点 HTML 版本中的章节时间，可定位原音对应位置；以下时间码为转写发言起始时间。", ""]
    for c in m.get("chapters", []):
        out.append(f"### {c.get('start','')}–{c.get('end','')}　{c.get('title','')}　`{c.get('tag','')}`")
        out.append("")
        out.append(c.get("summary", ""))
        out.append("")
        for p in c.get("points", []):
            out.append(f"- {p}")
        out.append("")
        out.append(f"*证据：{c.get('evidence','')}*")
        out.append("")

    # 03 topics
    out += ["## 03 · 讨论要点", ""]
    for t in m.get("topics", []):
        out.append(f"### {t.get('id','')}｜{t.get('title','')}　`{t.get('tag','')}`")
        out.append("")
        out.append(t.get("lead", ""))
        out.append("")
        for p in t.get("points", []):
            out.append(f"- {p}")
        out += ["", f"*证据：{t.get('evidence','')}*", ""]

    # 04 diagrams
    out += ["## 04 · 图解", "", "> MD 中以 Mermaid 源码保存图示；在支持 Mermaid 的 Markdown 阅读器里可直接查看。HTML 版本已渲染为四类图示。", ""]
    for d in m.get("diagrams", []):
        out.append(f"### {d.get('eyebrow','')}｜{d.get('title','')}")
        out.append("")
        out.append(d.get("description", ""))
        out.append("")
        out.append(mermaid_for(d))
        out.append("")
        out.append(f"*读图：{d.get('note','')}*")
        out.append("")

    # 05 scenario
    out += ["## 05 · 场景深化：需求调研", ""]
    for sec in m.get("scenario_sections", []):
        out.append(f"### {sec.get('eyebrow','')}｜{sec.get('title','')}")
        out.append("")
        out.append(sec.get("intro", ""))
        out.append("")
        out.append(md_table(sec.get("columns", []), sec.get("rows", [])))
        out.append("")
        if sec.get("note"):
            out.append(f"> {sec['note']}")
            out.append("")

    # 06 status
    out += ["## 06 · 确认与待定", "", "### 关键决策与安排", ""]
    for d in m.get("decisions", []):
        out.append(f"- **{d.get('id','')} · {d.get('title','')}**（{d.get('status','')}；证据：{d.get('evidence','')}）")
        out.append(f"  - {d.get('detail','')}")
        if d.get("caveat"):
            out.append(f"  - 边界：{d.get('caveat','')}")
    out += ["", "### 状态核对", ""]
    for key, label in [("confirmed", "会上已明确"), ("tentative", "方向／意向／待核"), ("open", "未定／缺口／风险")]:
        out.append(f"#### {label}")
        out.append("")
        for x in (m.get("status_board") or {}).get(key, []):
            out.append(f"- {x.get('text','')}（{x.get('evidence','')}）")
        out.append("")

    # tables
    table_labels = {"actions": "## 07 · 后续安排：建议行动清单", "questions": "## 08 · 待确认问题清单", "corrections": "## 09 · 证据校验：智能纪要需要纠偏的十处"}
    for t in m.get("tables", []):
        out.append(table_labels.get(t.get("id"), f"## {t.get('title','')}"))
        out.append("")
        if t.get("intro"):
            out.append(t.get("intro", ""))
            out.append("")
        out.append(md_table(t.get("columns", []), t.get("rows", [])))
        out.append("")
        if t.get("note"):
            out.append(f"> {t['note']}")
            out.append("")

    # analysis
    if (m.get("analysis") or {}).get("markdown"):
        out += ["## 10 · 深入分析：这对项目意味着什么", "", "> 以下保留旧报告的分析建议，不是会议结论。", ""]
        out.append(m["analysis"]["markdown"])
        out.append("")

    # sources
    s = m.get("sources", {})
    out += ["## 11 · 依据、方法与阅读边界", ""]
    for key, label in [("primary", "主依据 · 逐字转写"), ("secondary", "对照 · 智能纪要"), ("audio", "原始录音"), ("old_report", "旧版报告")]:
        if s.get(key):
            out.append(f"- **{label}**：{s[key]}")
    out.append(f"- **转写时码**：{s.get('timecode_note','')}")
    out.append(f"- **说话人**：{s.get('speaker_note','')}")
    out += ["", "### 边界与限制", ""]
    for x in s.get("limitations", []):
        out.append(f"- {x}")
    if s.get("asr_corrections"):
        out += ["", "**常见转写错词**：" + s["asr_corrections"]]
    out += ["", "---", "", f"*{summary.get('footer','')}*", "", f"`{meta.get('tool','')}` · {meta.get('edition','')}", ""]
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser(description="Render a meeting.json to a graphic meeting-minutes HTML + Markdown.")
    ap.add_argument("input", help="meeting.json path")
    ap.add_argument("-o", "--out-dir", required=True, help="output directory")
    ap.add_argument("--stem", default=None, help="output filename stem (default: YYYYMMDD-title-会议纪要)")
    ap.add_argument("--formats", default="md,html", help="comma-separated: md,html,word (default md,html)")
    ap.add_argument("--word", action="store_true", help="also export Word (same as --formats md,html,word)")
    args = ap.parse_args()

    inp = Path(args.input)
    m = json.loads(inp.read_text(encoding="utf-8"))
    outdir = Path(args.out_dir)
    outdir.mkdir(parents=True, exist_ok=True)
    meta = m.get("meta", {})
    stem = args.stem or f"{meta.get('date','')}-{meta.get('title','会议纪要')}-会议纪要".replace('/', '-')
    formats = [f.strip().lower() for f in args.formats.split(",") if f.strip()]
    if args.word and "word" not in formats:
        formats.append("word")

    if "md" in formats:
        (outdir / f"{stem}.md").write_text(render_markdown(m), encoding="utf-8")
    if "html" in formats:
        (outdir / f"{stem}.html").write_text(render_html(m), encoding="utf-8")
    if "word" in formats:
        try:
            from export_word import export_docx
            export_docx(m, outdir / f"{stem}.docx", html_path=outdir / f"{stem}.html", input_json=inp)
        except Exception as e:  # keep md/html deliverable even when optional Word export fails
            print(f"Word export failed: {e}", file=sys.stderr)
            return 2
    print(f"Rendered: {', '.join(formats)} -> {outdir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
