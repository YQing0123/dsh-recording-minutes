#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""audio-meeting-minutes / export_word.py

Optional Word export of the meeting model. Imported by render.py when
`--formats ...word` / `--word` is requested:

    export_docx(model, out_path, html_path=None, input_json=None)

The DOCX is a native, editable document:
  - dark-navy / teal / warm-cream editorial system (closest to the HTML dossier)
  - cover, metrics strip, six finding cards, chapters, topics, diagrams as
    structured text tables, scenario tables, status board, action /
    question / correction tables and analysis
  - repeated table headers, page numbers, header rule, core properties
The interactive audio player and clickable timecodes exist only in the HTML
version; the Word version keeps the same section names, text and evidence.
"""
from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Sequence, Tuple

from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


BODY_EA = "宋体"
HEAD_EA = "微软雅黑"
LATIN = "Calibri"
PAGE_W = 17.0

NAVY = RGBColor(0x12, 0x2E, 0x3D)
TEAL = RGBColor(0x00, 0x69, 0x66)
GOLD = RGBColor(0xA8, 0x7C, 0x26)
INK = RGBColor(0x22, 0x2B, 0x30)
MUTED = RGBColor(0x60, 0x6C, 0x6E)
CORAL = RGBColor(0xA5, 0x4C, 0x3E)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
PAPER = "F7F4EC"
PAPER_2 = "F2EEE1"
PALE_TEAL = "E8F0EC"
PALE_GOLD = "F6EFDC"
LINE = "B9C8C0"

TONE_LABEL = {
    "confirmed": "会上明确",
    "direction": "方向 / 意向 / 待核",
    "open": "未定 / 缺口 / 风险",
    "mixed": "强项与缺口",
    "muted": "背景 / 说明",
}
TONE_COLOR = {
    "confirmed": TEAL,
    "direction": GOLD,
    "open": CORAL,
    "mixed": TEAL,
    "muted": MUTED,
}


# ---------------------------------------------------------------------------
# small OOXML helpers
# ---------------------------------------------------------------------------
def set_run_font(run, east=BODY_EA, latin=LATIN, size=None, bold=None, color=None, italic=None):
    run.font.name = latin
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:ascii"), latin)
    rfonts.set(qn("w:hAnsi"), latin)
    rfonts.set(qn("w:eastAsia"), east)
    rfonts.set(qn("w:cs"), latin)
    for attr in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
        rfonts.attrib.pop(qn("w:" + attr), None)
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic
    if color is not None:
        run.font.color.rgb = color


def set_style(style, east, latin, size, bold=False, color=INK, italic=False):
    style.font.name = latin
    style.font.size = Pt(size)
    style.font.bold = bold
    style.font.italic = italic
    style.font.color.rgb = color
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:ascii"), latin)
    rfonts.set(qn("w:hAnsi"), latin)
    rfonts.set(qn("w:eastAsia"), east)
    rfonts.set(qn("w:cs"), latin)
    for attr in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
        rfonts.attrib.pop(qn("w:" + attr), None)


def add_paragraph_border(paragraph, edge="bottom", color=LINE, sz="6", space="4"):
    ppr = paragraph._p.get_or_add_pPr()
    pbdr = ppr.find(qn("w:pBdr"))
    if pbdr is None:
        pbdr = OxmlElement("w:pBdr")
        ppr.append(pbdr)
    el = OxmlElement("w:" + edge)
    el.set(qn("w:val"), "single")
    el.set(qn("w:sz"), sz)
    el.set(qn("w:space"), space)
    el.set(qn("w:color"), color)
    pbdr.append(el)


def shade_paragraph(paragraph, fill=PAPER_2):
    ppr = paragraph._p.get_or_add_pPr()
    shd = ppr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        ppr.append(shd)
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)


def set_cell_shading(cell, fill):
    tcpr = cell._tc.get_or_add_tcPr()
    old = tcpr.find(qn("w:shd"))
    if old is not None:
        tcpr.remove(old)
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tcpr.append(shd)


def set_cell_margins(cell, top=55, bottom=55, left=85, right=85):
    tcpr = cell._tc.get_or_add_tcPr()
    tcmar = tcpr.find(qn("w:tcMar"))
    if tcmar is None:
        tcmar = OxmlElement("w:tcMar")
        tcpr.append(tcmar)
    for edge, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        el = tcmar.find(qn("w:" + edge))
        if el is None:
            el = OxmlElement("w:" + edge)
            tcmar.append(el)
        el.set(qn("w:w"), str(val))
        el.set(qn("w:type"), "dxa")


def set_table_borders(table, color="CBD8D2"):
    tblpr = table._tbl.tblPr
    old = tblpr.find(qn("w:tblBorders"))
    if old is not None:
        tblpr.remove(old)
    borders = OxmlElement("w:tblBorders")
    spec = {
        "top": ("single", "10", "12313F"),
        "left": ("nil", "0", "auto"),
        "bottom": ("single", "10", "12313F"),
        "right": ("nil", "0", "auto"),
        "insideH": ("single", "4", color),
        "insideV": ("nil", "0", "auto"),
    }
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        val, sz, col = spec[edge]
        el = OxmlElement("w:" + edge)
        el.set(qn("w:val"), val)
        if val != "nil":
            el.set(qn("w:sz"), sz)
            el.set(qn("w:space"), "0")
            el.set(qn("w:color"), col)
        borders.append(el)
    tblpr.append(borders)


def set_cell_borders(cell, color="DDD8CA", sz="4"):
    tcpr = cell._tc.get_or_add_tcPr()
    old = tcpr.find(qn("w:tcBorders"))
    if old is not None:
        tcpr.remove(old)
    borders = OxmlElement("w:tcBorders")
    for edge in ("top", "left", "bottom", "right"):
        el = OxmlElement("w:" + edge)
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), sz)
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color)
        borders.append(el)
    tcpr.append(borders)


def set_table_fixed(table, widths: Sequence[float]):
    tblpr = table._tbl.tblPr
    old = tblpr.find(qn("w:tblLayout"))
    if old is not None:
        tblpr.remove(old)
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblpr.append(layout)
    tblw = tblpr.find(qn("w:tblW"))
    if tblw is None:
        tblw = OxmlElement("w:tblW")
        tblpr.append(tblw)
    tblw.set(qn("w:type"), "dxa")
    tblw.set(qn("w:w"), str(int(sum(widths) / 2.54 * 1440)))
    grid = table._tbl.tblGrid
    for i, gc in enumerate(grid.findall(qn("w:gridCol"))):
        if i < len(widths):
            gc.set(qn("w:w"), str(int(widths[i] / 2.54 * 1440)))
    for col, w in zip(table.columns, widths):
        col.width = Cm(w)
    for row in table.rows:
        for cell, w in zip(row.cells, widths):
            cell.width = Cm(w)


def mark_header_row(row):
    trpr = row._tr.get_or_add_trPr()
    th = OxmlElement("w:tblHeader")
    th.set(qn("w:val"), "true")
    trpr.append(th)
    cant = OxmlElement("w:cantSplit")
    trpr.append(cant)


def row_no_split(row):
    trpr = row._tr.get_or_add_trPr()
    if trpr.find(qn("w:cantSplit")) is None:
        trpr.append(OxmlElement("w:cantSplit"))


def add_field(paragraph, instr, cached="1", size=8, color=MUTED):
    runs = []
    r = paragraph.add_run()
    fld = OxmlElement("w:fldChar")
    fld.set(qn("w:fldCharType"), "begin")
    r._r.append(fld)
    runs.append(r)
    r = paragraph.add_run()
    it = OxmlElement("w:instrText")
    it.set(qn("xml:space"), "preserve")
    it.text = " %s " % instr
    r._r.append(it)
    runs.append(r)
    r = paragraph.add_run()
    fld = OxmlElement("w:fldChar")
    fld.set(qn("w:fldCharType"), "separate")
    r._r.append(fld)
    runs.append(r)
    r = paragraph.add_run(cached)
    runs.append(r)
    r = paragraph.add_run()
    fld = OxmlElement("w:fldChar")
    fld.set(qn("w:fldCharType"), "end")
    r._r.append(fld)
    runs.append(r)
    for rr in runs:
        set_run_font(rr, size=size, color=color)
    return runs[3]


# ---------------------------------------------------------------------------
# document scaffolding
# ---------------------------------------------------------------------------
def setup_document() -> Document:
    doc = Document()
    sec = doc.sections[0]
    sec.page_height = Cm(29.7)
    sec.page_width = Cm(21.0)
    sec.top_margin = Cm(2.0)
    sec.bottom_margin = Cm(1.9)
    sec.left_margin = Cm(2.0)
    sec.right_margin = Cm(2.0)
    sec.header_distance = Cm(0.95)
    sec.footer_distance = Cm(0.85)
    sec.different_first_page_header_footer = True

    normal = doc.styles["Normal"]
    set_style(normal, BODY_EA, LATIN, 10.5, color=INK)
    normal.paragraph_format.line_spacing = 1.42
    normal.paragraph_format.space_after = Pt(4)

    for name, size, color, before, after in (
        ("Heading 1", 21.0, NAVY, 4, 8),
        ("Heading 2", 14.5, TEAL, 12, 5),
        ("Heading 3", 12.0, NAVY, 12, 4),
    ):
        st = doc.styles[name]
        set_style(st, HEAD_EA, LATIN, size, bold=True, color=color)
        st.paragraph_format.space_before = Pt(before)
        st.paragraph_format.space_after = Pt(after)
        st.paragraph_format.keep_with_next = True
        try:
            st.font.underline = False
        except Exception:
            pass

    for name in ("List Bullet", "List Bullet 2", "List Number"):
        try:
            st = doc.styles[name]
            set_style(st, BODY_EA, LATIN, 10.2, color=INK)
            st.paragraph_format.line_spacing = 1.36
            st.paragraph_format.space_after = Pt(2.5)
        except KeyError:
            pass

    # Make Word update PAGE / NUMPAGES when the file is opened.
    settings = doc.settings.element
    if settings.find(qn("w:updateFields")) is None:
        el = OxmlElement("w:updateFields")
        el.set(qn("w:val"), "true")
        settings.append(el)
    return doc


def setup_header_footer(doc: Document, meta: Dict[str, Any]):
    sec = doc.sections[0]
    hp = sec.header.paragraphs[0]
    hp.text = ""
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r = hp.add_run("%s ｜ 会议纪要" % (meta.get("title") or "会议纪要"))
    set_run_font(r, east=HEAD_EA, size=8.2, color=MUTED)
    add_paragraph_border(hp, "bottom", "C9D4CE", "4", "3")
    fp = sec.footer.paragraphs[0]
    fp.text = ""
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = fp.add_run("第 ")
    set_run_font(r, size=8, color=MUTED)
    add_field(fp, "PAGE", "1", size=8, color=MUTED)
    r = fp.add_run(" 页 ／ 共 ")
    set_run_font(r, size=8, color=MUTED)
    add_field(fp, "NUMPAGES", "1", size=8, color=MUTED)
    r = fp.add_run(" 页")
    set_run_font(r, size=8, color=MUTED)


def add_inline(paragraph, text: str, size: float = 10.2, color: RGBColor = INK, bold: bool = False,
               east: str = BODY_EA, italic: bool = False):
    """Add text to a paragraph, honouring **bold**, `code` and [label](url)."""
    text = "" if text is None else str(text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = text.replace("`", "")
    parts = re.split(r"(\*\*[^*]+\*\*)", text)
    for part in parts:
        if not part:
            continue
        is_bold = bold
        if part.startswith("**") and part.endswith("**") and len(part) > 4:
            part = part[2:-2]
            is_bold = True
        if not part:
            continue
        r = paragraph.add_run(part)
        set_run_font(r, east=east, size=size, bold=is_bold, color=color, italic=italic)


def add_p(doc: Document, text: str = "", style: Optional[str] = None, size: float = 10.2,
          color: RGBColor = INK, bold: bool = False, italic: bool = False,
          space_before: Optional[float] = None, space_after: Optional[float] = None,
          keep_with_next: bool = False, east: str = BODY_EA):
    p = doc.add_paragraph(style=style)
    add_inline(p, text, size=size, color=color, bold=bold, italic=italic, east=east)
    if space_before is not None:
        p.paragraph_format.space_before = Pt(space_before)
    if space_after is not None:
        p.paragraph_format.space_after = Pt(space_after)
    if keep_with_next:
        p.paragraph_format.keep_with_next = True
    return p


# ---------------------------------------------------------------------------
# cover
# ---------------------------------------------------------------------------
def add_cover(doc: Document, m: Dict[str, Any]):
    meta = m.get("meta", {})
    summary = m.get("summary", {})
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(60)
    p.paragraph_format.space_after = Pt(8)
    add_inline(p, meta.get("kicker") or "会议纪要  /  AUDIO → MINUTES", size=9.2, color=TEAL, bold=True, east=HEAD_EA)
    add_paragraph_border(p, "bottom", "A87C26", "12", "8")
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(42)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 0.95
    lines = meta.get("title_lines") or [meta.get("title") or "会议纪要"]
    for i, line in enumerate(lines):
        r = p.add_run(line)
        set_run_font(r, east=HEAD_EA, size=31 if i == 0 else 30, bold=True, color=(NAVY if i % 2 == 0 else TEAL))
        if i < len(lines) - 1:
            r.add_break()
    p = add_p(doc, meta.get("deck") or "会议纪要", size=13.0, color=TEAL, bold=True, space_before=15, space_after=16)
    lead = add_p(doc, summary.get("lead", ""), size=10.8, color=INK, space_before=3, space_after=12)
    add_paragraph_border(lead, "left", "A87C26", "18", "10")
    if summary.get("pullquote"):
        pq = add_p(doc, summary["pullquote"], size=10.0, color=NAVY, bold=True, space_before=0, space_after=12)
        shade_paragraph(pq, PAPER_2)
        add_paragraph_border(pq, "left", "006966", "16", "8")

    rows = [
        ("会议时间", " ｜ ".join(x for x in [meta.get("date", ""), meta.get("weekday", ""), meta.get("time", "")] if x)),
        ("时长", meta.get("duration", "")),
        ("被调研方", meta.get("respondent", "")),
    ]
    qs = meta.get("questioners")
    if isinstance(qs, list):
        qs = " · ".join(qs)
    if qs:
        # keep the label user-friendly across meeting types
        rows.append(("提问方", qs))
    if meta.get("meeting_name"):
        rows.append(("会议名称", meta.get("meeting_name")))
    if meta.get("basis"):
        rows.append(("依据", meta.get("basis")))
    tbl = doc.add_table(rows=0, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.LEFT
    tbl.autofit = False
    for k, v in rows:
        if not v:
            continue
        rc = tbl.add_row().cells
        rc[0].width = Cm(2.7)
        rc[1].width = Cm(14.3)
        pp = rc[0].paragraphs[0]
        rr = pp.add_run(k)
        set_run_font(rr, east=HEAD_EA, size=8.6, bold=True, color=TEAL)
        pp = rc[1].paragraphs[0]
        rr = pp.add_run(v)
        set_run_font(rr, size=9.4, color=INK)
    set_table_fixed(tbl, [2.7, 14.3])
    for row in tbl.rows:
        for cell in row.cells:
            set_cell_margins(cell, 25, 25, 0, 40)
            tcpr = cell._tc.get_or_add_tcPr()
            # remove cell borders: use table borders nil via tblBorders
        row_no_split(row)
    # no visible borders
    tblpr = tbl._tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement("w:" + edge)
        e.set(qn("w:val"), "nil")
        borders.append(e)
    tblpr.append(borders)

    foot = doc.add_paragraph()
    foot.paragraph_format.space_before = Pt(54)
    add_paragraph_border(foot, "top", "B9C8C0", "4", "8")
    items = "　·　".join(x for x in [meta.get("date", ""), "会议纪要", meta.get("edition", "")] if x)
    add_inline(foot, items, size=8.2, color=MUTED)
    add_p(doc, summary.get("footer") or meta.get("tool") or "", size=8.2, color=MUTED, space_before=4, space_after=0)
    doc.add_page_break()


# ---------------------------------------------------------------------------
# generic table
# ---------------------------------------------------------------------------
def add_simple_table(doc: Document, columns: Sequence[str], rows: Sequence[Sequence[Any]],
                     widths: Optional[Sequence[float]] = None, header: bool = True,
                     size: float = 8.6, header_size: float = 8.2, first_col_bold: bool = False,
                     zebra: bool = True, header_color: RGBColor = WHITE, header_fill: str = "12313F",
                     cell_margins: Tuple[int, int, int, int] = (45, 45, 70, 70)):
    cols = list(columns or [])
    if not cols:
        return None
    if widths is None or len(widths) != len(cols):
        widths = [PAGE_W / len(cols)] * len(cols)
    table = doc.add_table(rows=0, cols=len(cols))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    if header:
        hc = table.add_row().cells
        for i, name in enumerate(cols):
            cell = hc[i]
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            p = cell.paragraphs[0]
            r = p.add_run(str(name))
            set_run_font(r, east=HEAD_EA, size=header_size, bold=True, color=header_color)
            p.paragraph_format.space_after = Pt(0)
        mark_header_row(table.rows[0])
    for idx, row in enumerate(rows or []):
        rc = table.add_row().cells
        row_no_split(table.rows[-1])
        for i in range(len(cols)):
            val = row[i] if i < len(row) else ""
            cell = rc[i]
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.24
            bold = (first_col_bold and i == 0) or (i == 0 and header and str(cols[i]) in ("编号", "#", "序号"))
            add_inline(p, str(val), size=size, color=INK, bold=bold)
    set_table_fixed(table, widths)
    set_table_borders(table)
    for ri, row in enumerate(table.rows):
        is_head = header and ri == 0
        for cell in row.cells:
            set_cell_margins(cell, *cell_margins)
            if is_head:
                set_cell_shading(cell, header_fill)
            elif zebra and (ri - (1 if header else 0)) % 2 == 1:
                set_cell_shading(cell, "F4F1E7")
    return table


# ---------------------------------------------------------------------------
# content blocks
# ---------------------------------------------------------------------------
def section_header(doc: Document, number: str, kicker: str, title: str, lead: str = "", new_page: bool = False):
    if new_page:
        doc.add_page_break()
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    r = p.add_run(number + "  ／  " + kicker)
    set_run_font(r, east=HEAD_EA, size=8.8, bold=True, color=TEAL)
    h = doc.add_paragraph(style="Heading 1")
    add_inline(h, title, size=21, color=NAVY, bold=True, east=HEAD_EA)
    add_paragraph_border(h, "bottom", "C6D2CC", "5", "4")
    if lead:
        add_p(doc, lead, size=9.8, color=MUTED, space_before=1, space_after=8)


def add_summary(doc: Document, m: Dict[str, Any]):
    summary = m.get("summary", {})
    meta = m.get("meta", {})
    section_header(doc, "01", "速览", "先把结论放在前面",
                   "这不是一篇把口头都写成承诺的纪要。先校准预期，再看细节。", new_page=False)
    h = doc.add_paragraph()
    h.paragraph_format.space_before = Pt(8)
    h.paragraph_format.space_after = Pt(4)
    add_inline(h, summary.get("headline", ""), size=22, color=TEAL, bold=True, east=HEAD_EA)
    add_p(doc, summary.get("lead", ""), size=10.2, color=INK, space_before=2, space_after=8)
    if summary.get("pullquote"):
        pq = add_p(doc, "“" + summary["pullquote"].strip("“”") + "”", size=10.8, color=NAVY, bold=True, space_before=4, space_after=10)
        add_paragraph_border(pq, "left", "A87C26", "16", "9")
        shade_paragraph(pq, PAPER_2)
    if summary.get("reading_tip"):
        tip = add_p(doc, "阅读提示　" + summary["reading_tip"], size=8.6, color=MUTED, space_before=0, space_after=8)
        shade_paragraph(tip, PALE_TEAL)
        add_paragraph_border(tip, "left", "006966", "10", "6")

    # metrics strip
    metrics = m.get("metrics") or []
    if metrics:
        n = min(len(metrics), 6)
        cols = 3
        nrows = (n + cols - 1) // cols
        mt = doc.add_table(rows=nrows, cols=cols)
        mt.alignment = WD_TABLE_ALIGNMENT.CENTER
        mt.autofit = False
        for i, cell in enumerate([c for row in mt.rows for c in row.cells]):
            set_cell_margins(cell, 80, 75, 100, 100)
            set_cell_shading(cell, PAPER)
            set_cell_borders(cell, "E4DDCA", "4")
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(1)
            p.paragraph_format.line_spacing = 1.0
            if i < len(metrics):
                mm = metrics[i]
                r = p.add_run(str(mm.get("value", "")))
                set_run_font(r, east=HEAD_EA, size=21, bold=True, color=NAVY)
                if mm.get("unit"):
                    r = p.add_run(" " + str(mm["unit"]))
                    set_run_font(r, size=9, color=TEAL, bold=True)
                p2 = cell.add_paragraph()
                p2.paragraph_format.space_after = Pt(1)
                r = p2.add_run(str(mm.get("label", "")))
                set_run_font(r, size=9.4, bold=True, color=NAVY)
                p3 = cell.add_paragraph()
                p3.paragraph_format.space_after = Pt(0)
                r = p3.add_run(str(mm.get("note", "")))
                set_run_font(r, size=8.0, color=MUTED)
        set_table_fixed(mt, [PAGE_W / 3.0] * 3)

    # six findings as 2-column cards
    findings = m.get("key_findings") or []
    if findings:
        p = add_p(doc, "先看六个判断", size=14.5, color=NAVY, bold=True, east=HEAD_EA, space_before=12, space_after=2)
        p.paragraph_format.keep_with_next = True
        add_p(doc, "每条都标了“会上明确 / 方向 / 未定”，后面给证据时间。", size=8.4, color=MUTED, space_after=5)
        nrows = (len(findings) + 1) // 2
        ft = doc.add_table(rows=nrows, cols=2)
        ft.alignment = WD_TABLE_ALIGNMENT.CENTER
        ft.autofit = False
        for i, cell in enumerate([c for row in ft.rows for c in row.cells]):
            set_cell_margins(cell, 100, 105, 125, 125)
            set_cell_shading(cell, "FBF9F3")
            set_cell_borders(cell, "D8D1BD", "4")
            if i >= len(findings):
                continue
            f = findings[i]
            tone = f.get("tone", "confirmed")
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(2)
            r = p.add_run(f"{i+1:02d}  ")
            set_run_font(r, east=HEAD_EA, size=15, bold=True, color=(TEAL if tone == "confirmed" else GOLD if tone == "direction" else CORAL if tone == "open" else TEAL))
            r = p.add_run(TONE_LABEL.get(tone, "说明"))
            set_run_font(r, east=HEAD_EA, size=7.5, bold=True, color=TONE_COLOR.get(tone, MUTED))
            p2 = cell.add_paragraph()
            p2.paragraph_format.space_after = Pt(3)
            r = p2.add_run(str(f.get("title", "")))
            set_run_font(r, east=HEAD_EA, size=10.8, bold=True, color=NAVY)
            p3 = cell.add_paragraph()
            p3.paragraph_format.space_after = Pt(3)
            r = p3.add_run(str(f.get("body", "")))
            set_run_font(r, size=8.9, color=INK)
            if f.get("impact"):
                p4 = cell.add_paragraph()
                p4.paragraph_format.space_after = Pt(2)
                r = p4.add_run("对项目　")
                set_run_font(r, size=7.6, bold=True, color=GOLD)
                r = p4.add_run(str(f["impact"]))
                set_run_font(r, size=8.2, color=MUTED)
            if f.get("evidence"):
                p5 = cell.add_paragraph()
                p5.paragraph_format.space_after = Pt(0)
                r = p5.add_run("证据　" + str(f["evidence"]))
                set_run_font(r, size=7.3, color=MUTED)
        set_table_fixed(ft, [PAGE_W / 2.0] * 2)
        for row in ft.rows:
            row_no_split(row)

    # priority questions
    pqs = m.get("priority_questions") or []
    if pqs:
        p = add_p(doc, "还要先拍板的问题", size=14.5, color=NAVY, bold=True, east=HEAD_EA, space_before=14, space_after=3)
        p.paragraph_format.keep_with_next = True
        for i, q in enumerate(pqs, 1):
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.7)
            p.paragraph_format.first_line_indent = Cm(-0.7)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.keep_with_next = True
            r = p.add_run(f"{i:02d}   ")
            set_run_font(r, east=HEAD_EA, size=13, bold=True, color=GOLD)
            r = p.add_run(str(q.get("title", "")))
            set_run_font(r, east=HEAD_EA, size=10.4, bold=True, color=NAVY)
            if q.get("detail"):
                p2 = doc.add_paragraph()
                p2.paragraph_format.left_indent = Cm(0.7)
                p2.paragraph_format.space_after = Pt(1)
                r = p2.add_run(str(q["detail"]))
                set_run_font(r, size=9.2, color=INK)
            if q.get("evidence"):
                p3 = doc.add_paragraph()
                p3.paragraph_format.left_indent = Cm(0.7)
                p3.paragraph_format.space_after = Pt(5)
                r = p3.add_run("证据　" + str(q["evidence"]))
                set_run_font(r, size=7.6, color=MUTED)


def add_chapters(doc: Document, m: Dict[str, Any]):
    chs = m.get("chapters") or []
    if not chs:
        return
    section_header(doc, "02", "音频智能章节", "按时间读懂这场会",
                   f"{len(chs)} 个智能章节：先看摘要，再按时间码回查原音；时间码为发言起点。")
    for i, ch in enumerate(chs):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(1)
        p.paragraph_format.keep_with_next = True
        r = p.add_run(f"{i+1:02d}   {ch.get('start','')}–{ch.get('end','')}   {ch.get('tag','')}")
        set_run_font(r, east=HEAD_EA, size=8.4, bold=True, color=GOLD)
        h = doc.add_paragraph(style="Heading 3")
        add_inline(h, str(ch.get("title", "")), size=12, color=NAVY, bold=True, east=HEAD_EA)
        add_p(doc, ch.get("summary", ""), size=9.8, color=INK, space_after=2)
        for pt in ch.get("points", []) or []:
            pp = doc.add_paragraph(style="List Bullet")
            add_inline(pp, str(pt), size=9.3, color=INK)
        if ch.get("evidence"):
            p = add_p(doc, "证据　" + str(ch["evidence"]), size=7.5, color=MUTED, space_before=0, space_after=2)
        # remove extra space after each chapter title
        h.paragraph_format.space_before = Pt(0)


def add_topics(doc: Document, m: Dict[str, Any]):
    topics = m.get("topics") or []
    if not topics:
        return
    section_header(doc, "03", "讨论要点", "把共识、条件和空白分开",
                   "同一句“可以接”，可能是已有接口、愿意协调，也可能只是方向判断。以下按主题归并，并保留时间码。")
    for t in topics:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.keep_with_next = True
        r = p.add_run(f"{t.get('id','')}　{t.get('tag','')}")
        set_run_font(r, east=HEAD_EA, size=8.2, bold=True, color=TONE_COLOR.get(t.get("tone", "confirmed"), TEAL))
        h = doc.add_paragraph(style="Heading 3")
        add_inline(h, str(t.get("title", "")), size=12, color=NAVY, bold=True, east=HEAD_EA)
        h.paragraph_format.space_before = Pt(0)
        if t.get("lead"):
            add_p(doc, t["lead"], size=9.7, color=INK, space_after=2)
        for pt in t.get("points", []) or []:
            pp = doc.add_paragraph(style="List Bullet")
            add_inline(pp, str(pt), size=9.3, color=INK)
        if t.get("evidence"):
            add_p(doc, "证据　" + str(t["evidence"]), size=7.6, color=MUTED, space_before=0, space_after=1)


def add_diagrams(doc: Document, m: Dict[str, Any]):
    diags = m.get("diagrams") or []
    if not diags:
        return
    section_header(doc, "04", "图解", f"{len(diags)} 张图，读懂会议结构",
                   "HTML 版是可交互矢量图；下面以可编辑文字表保留同一结构。")
    for i, d in enumerate(diags, 1):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(1)
        p.paragraph_format.keep_with_next = True
        r = p.add_run(d.get("eyebrow") or f"图 {i:02d} · {d.get('kind', '')}")
        set_run_font(r, east=HEAD_EA, size=8.1, bold=True, color=GOLD)
        h = doc.add_paragraph(style="Heading 3")
        add_inline(h, str(d.get("title", "")), size=12, color=NAVY, bold=True, east=HEAD_EA)
        h.paragraph_format.space_before = Pt(0)
        if d.get("description"):
            add_p(doc, d["description"], size=9.0, color=MUTED, space_after=4)
        kind = d.get("kind", "")
        data = d.get("data") or {}
        if kind == "mindmap":
            c = data.get("center", {})
            add_p(doc, f"中心：{c.get('title','').replace(chr(10),' ')}　{c.get('subtitle','').replace(chr(10),' · ')}",
                  size=9.4, color=NAVY, bold=True, space_after=3)
            rows = []
            for b in data.get("branches") or []:
                rows.append([b.get("title", ""), b.get("tag", ""), " · ".join(b.get("items") or [])])
            add_simple_table(doc, ["分支", "标签", "要点"], rows, [4.3, 3.2, 9.5], size=8.5)
        elif kind == "structure":
            top = data.get("top", {})
            link = data.get("link", {})
            core = data.get("core", {})
            opt = data.get("optional", {})
            reuse = data.get("reuse", {})
            rows = [
                ["上层", f"{top.get('tag','')}　{top.get('title','')}｜{top.get('body','')}"],
                ["调用 / 回流", f"↓ {link.get('down','')}（{link.get('down_note','')}）　↑ {link.get('up','')}（{link.get('up_note','')}）"],
                ["必接底座", f"{core.get('tag','')}　{core.get('title','')}：" + " / ".join(core.get("items") or [])],
                ["按需选用", f"{opt.get('label','')}：" + " / ".join(opt.get("items") or []) + (f"（{opt.get('note','')}）" if opt.get("note") else "")],
                ["可复用能力", str(reuse.get("text", ""))],
            ]
            add_simple_table(doc, ["层级", "内容"], rows, [3.1, 13.9], size=8.7)
        elif kind == "flow":
            rows = []
            for s in data.get("steps") or []:
                rows.append([s.get("no", ""), s.get("title", "") + "　[" + str(s.get("tag", "")) + "]",
                             s.get("detail", ""), s.get("meta", "")])
            add_simple_table(doc, ["步骤", "动作", "要做什么", "牵头 / 时限（建议）"], rows, [1.2, 3.2, 8.6, 4.0], size=8.4)
            if data.get("parallel"):
                add_p(doc, "并行线　" + str(data["parallel"]), size=8.8, color=INK, space_before=4, space_after=2)
        elif kind == "paths":
            for pi, path in enumerate(data.get("paths") or [], 1):
                pp = add_p(doc, f"路径 {pi}　{path.get('label','')}　（{path.get('evidence','')}）",
                           size=10.1, color=TEAL, bold=True, east=HEAD_EA, space_before=5, space_after=2)
                pp.paragraph_format.keep_with_next = True
                add_p(doc, "  →  ".join(path.get("steps") or []), size=9.3, color=NAVY, bold=True, space_after=1)
                if path.get("condition"):
                    add_p(doc, path["condition"], size=8.7, color=INK, space_after=1)
                if path.get("footnote"):
                    add_p(doc, path["footnote"], size=8.0, color=MUTED, italic=True, space_after=2)
            if data.get("caveat"):
                add_p(doc, "注意　" + str(data["caveat"]), size=8.6, color=INK, space_before=3, space_after=2)
        else:
            add_p(doc, json.dumps(data, ensure_ascii=False)[:1200], size=8.4, color=INK)
        if d.get("note"):
            add_p(doc, "读图　" + str(d["note"]), size=8.0, color=MUTED, italic=True, space_before=3, space_after=2)


def add_scenario(doc: Document, m: Dict[str, Any]):
    secs = m.get("scenario_sections") or []
    if not secs:
        return
    label = (m.get("meta", {}).get("scenario_label") or "场景深化")
    section_header(doc, "05", "场景深化", label,
                   "依据会议场景加载的专属模块；不是通用骨架的重复，而是结论之外必须看的“条件与边界”。")
    widths_map = {
        "supply": [0.95, 1.9, 2.0, 8.6, 3.55],
        "gaps": [0.95, 2.1, 4.7, 6.1, 3.15],
        "roles": [0.95, 3.0, 7.4, 5.65],
        "alignment": [2.4, 6.0, 8.6],
        "rtc": [1.2, 2.2, 8.4, 5.2],
    }
    for sec in secs:
        if sec.get("eyebrow"):
            p = add_p(doc, sec["eyebrow"], size=8.2, color=GOLD, bold=True, east=HEAD_EA, space_before=10, space_after=1)
            p.paragraph_format.keep_with_next = True
        h = doc.add_paragraph(style="Heading 3")
        add_inline(h, str(sec.get("title", "")), size=12.5, color=NAVY, bold=True, east=HEAD_EA)
        h.paragraph_format.space_before = Pt(1)
        if sec.get("intro"):
            add_p(doc, sec["intro"], size=9.2, color=MUTED, space_after=3)
        cols = sec.get("columns") or []
        rows = sec.get("rows") or []
        widths = widths_map.get(sec.get("id", "")) or widths_map.get(sec.get("type", "")) or [PAGE_W / max(1, len(cols))] * len(cols)
        if len(widths) != len(cols):
            widths = [PAGE_W / max(1, len(cols))] * len(cols)
        add_simple_table(doc, cols, rows, widths, size=8.2, header_size=8.0)
        if sec.get("note"):
            add_p(doc, "注　" + str(sec["note"]), size=7.8, color=MUTED, space_before=3, space_after=2)


def add_status(doc: Document, m: Dict[str, Any]):
    decisions = m.get("decisions") or []
    board = m.get("status_board") or {}
    if not decisions and not board:
        return
    section_header(doc, "06", "确认与待定", "哪些能写进设计依据，哪些还不能",
                   "先区分会上明确、方向意向和未定缺口；正式生效、对外承诺仍以文件或原音为准。")
    if decisions:
        p = add_p(doc, "关键决策与安排", size=14, color=NAVY, bold=True, east=HEAD_EA, space_before=4, space_after=3)
        p.paragraph_format.keep_with_next = True
        for d in decisions:
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(1)
            p.paragraph_format.keep_with_next = True
            r = p.add_run(f"{d.get('id','')}　{d.get('label','')}　")
            set_run_font(r, east=HEAD_EA, size=8.4, bold=True, color=GOLD)
            r = p.add_run(d.get("status", TONE_LABEL.get(d.get("tone", ""), "")))
            set_run_font(r, size=8.0, bold=True, color=TONE_COLOR.get(d.get("tone", "confirmed"), TEAL))
            p2 = doc.add_paragraph()
            p2.paragraph_format.space_after = Pt(1)
            r = p2.add_run(str(d.get("title", "")))
            set_run_font(r, east=HEAD_EA, size=10.3, bold=True, color=NAVY)
            add_p(doc, str(d.get("detail", "")), size=9.3, color=INK, space_after=1)
            if d.get("caveat"):
                add_p(doc, "边界　" + str(d["caveat"]), size=8.5, color=MUTED, space_after=1)
            if d.get("evidence"):
                add_p(doc, "证据　" + str(d["evidence"]), size=7.6, color=MUTED, space_after=1)
    labels = {"confirmed": "会上已明确", "tentative": "方向／意向／待核", "open": "未定／缺口／风险"}
    for key in ("confirmed", "tentative", "open"):
        items = board.get(key) or []
        if not items:
            continue
        p = add_p(doc, f"{labels[key]}　·　{len(items)} 条", size=13, color=NAVY, bold=True, east=HEAD_EA, space_before=12, space_after=2)
        p.paragraph_format.keep_with_next = True
        for it in items:
            pp = doc.add_paragraph(style="List Bullet")
            add_inline(pp, str(it.get("text", "")), size=9.4, color=INK)
            if it.get("evidence"):
                r = pp.add_run("　" + str(it["evidence"]))
                set_run_font(r, size=7.6, color=MUTED)


def table_widths(tid: str, ncols: int) -> List[float]:
    fixed = {
        "actions": [1.25, 1.25, 4.6, 3.25, 2.3, 4.35],
        "questions": [1.15, 1.2, 5.3, 6.05, 3.3],
        "corrections": [0.9, 5.0, 5.0, 6.1],
    }
    if tid in fixed and len(fixed[tid]) == ncols:
        return fixed[tid]
    return [PAGE_W / max(1, ncols)] * ncols


def add_model_tables(doc: Document, m: Dict[str, Any]):
    by_id = {t.get("id"): t for t in (m.get("tables") or [])}
    specs = [
        ("actions", "07", "后续安排", "建议行动清单", "建议时限从会议当日起算，属分析建议、非承诺；A 类清单可以直接作为专项群台账的起点。"),
        ("questions", "08", "待确认", "还有哪些必须问清", "按 P0／P1／P2 分级；建议在专项群内以“问题编号 + 责任人 + 回复时限”跟踪。"),
        ("corrections", "09", "证据校验", "智能纪要，需要纠偏的地方", "智能纪要对脉络把握较好，但可能把口头、意向、计划写成“明确、确认”。对外引用以逐字稿和原音为准。"),
    ]
    for tid, no, kicker, fallback_title, fallback_lead in specs:
        t = by_id.get(tid)
        if not t:
            continue
        title = t.get("title") or fallback_title
        section_header(doc, no, kicker, title, t.get("intro") or fallback_lead)
        cols = t.get("columns") or []
        add_simple_table(doc, cols, t.get("rows") or [], table_widths(tid, len(cols)), size=8.3, header_size=8.0)
        if t.get("note"):
            add_p(doc, "注　" + str(t["note"]), size=7.8, color=MUTED, space_before=4, space_after=0)
    # Any additional tables that are not the three standard ones will be appended to this section.
    # They are intentionally handled last so the fixed dossier order stays stable.


# ---------------------------------------------------------------------------
# markdown block for the analysis body
# ---------------------------------------------------------------------------
def _split_md_table_row(line: str) -> List[str]:
    s = line.strip().strip("|")
    # our model does not escape pipes inside cells; split on |
    return [c.strip() for c in s.split("|")]


def add_markdown_block(doc: Document, md: str):
    lines = (md or "").splitlines()
    i = 0
    para_buf: List[str] = []

    def flush():
        nonlocal para_buf
        if para_buf:
            p = doc.add_paragraph()
            add_inline(p, " ".join(x.strip() for x in para_buf), size=9.8, color=INK)
            p.paragraph_format.space_after = Pt(4)
            para_buf = []

    while i < len(lines):
        raw = lines[i].rstrip()
        s = raw.strip()
        if not s:
            flush()
            i += 1
            continue
        if s.startswith("### "):
            flush()
            h = doc.add_paragraph(style="Heading 2")
            add_inline(h, s[4:].strip(), size=13.2, color=TEAL, bold=True, east=HEAD_EA)
            h.paragraph_format.space_before = Pt(10)
            i += 1
            continue
        if s.startswith("#### "):
            flush()
            p = add_p(doc, s[5:].strip(), size=10.1, color=NAVY, bold=True, east=HEAD_EA, space_before=5, space_after=2)
            p.paragraph_format.keep_with_next = True
            i += 1
            continue
        if s.startswith("|") and i + 1 < len(lines) and re.match(r"^\s*\|?\s*:?-{2,}", lines[i + 1]):
            flush()
            header = _split_md_table_row(s)
            i += 2
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(_split_md_table_row(lines[i]))
                i += 1
            widths = [PAGE_W / max(1, len(header))] * len(header)
            if len(header) == 3:
                widths = [3.2, 5.6, 8.2]
            add_simple_table(doc, header, rows, widths, size=8.4, header_size=8.0)
            continue
        m = re.match(r"^[-*]\s+(.*)$", s)
        if m:
            flush()
            pp = doc.add_paragraph(style="List Bullet")
            add_inline(pp, m.group(1), size=9.4, color=INK)
            i += 1
            continue
        m = re.match(r"^(\d+)\.\s+(.*)$", s)
        if m:
            flush()
            pp = doc.add_paragraph(style="List Number")
            add_inline(pp, m.group(2), size=9.4, color=INK)
            i += 1
            continue
        if s.startswith(">"):
            flush()
            q = add_p(doc, s.lstrip("> ").strip(), size=9.1, color=MUTED, italic=True, space_before=2, space_after=3)
            add_paragraph_border(q, "left", "A87C26", "10", "6")
            i += 1
            continue
        para_buf.append(s)
        i += 1
    flush()


def add_analysis(doc: Document, m: Dict[str, Any]):
    ana = m.get("analysis") or {}
    if not (ana.get("markdown") or "").strip():
        return
    section_header(doc, "10", "深入分析 · 非会议结论", ana.get("title") or "这对项目意味着什么",
                   ana.get("intro") or "以下为分析建议，不是会议结论。")
    add_markdown_block(doc, ana.get("markdown", ""))


def add_sources(doc: Document, m: Dict[str, Any]):
    s = m.get("sources") or {}
    section_header(doc, "11", "依据与边界", "依据、方法与阅读边界",
                   "本纪要如何形成，以及哪些地方不能把话说满。")
    for key, label in (("primary", "主依据 · 逐字转写"), ("secondary", "对照 · 智能纪要"), ("audio", "原始录音"), ("old_report", "旧版报告")):
        if s.get(key):
            p = doc.add_paragraph()
            p.paragraph_format.space_after = Pt(2)
            r = p.add_run(label + "　")
            set_run_font(r, east=HEAD_EA, size=8.8, bold=True, color=TEAL)
            add_inline(p, str(s[key]), size=9.2, color=INK)
    if s.get("timecode_note"):
        p = doc.add_paragraph()
        r = p.add_run("转写时码　")
        set_run_font(r, east=HEAD_EA, size=8.8, bold=True, color=TEAL)
        add_inline(p, str(s["timecode_note"]), size=9.2, color=INK)
    if s.get("speaker_note"):
        p = doc.add_paragraph()
        r = p.add_run("说话人　")
        set_run_font(r, east=HEAD_EA, size=8.8, bold=True, color=TEAL)
        add_inline(p, str(s["speaker_note"]), size=9.2, color=INK)
    if s.get("limitations"):
        p = add_p(doc, "边界与限制", size=12.5, color=NAVY, bold=True, east=HEAD_EA, space_before=10, space_after=2)
        p.paragraph_format.keep_with_next = True
        for x in s["limitations"]:
            pp = doc.add_paragraph(style="List Bullet")
            add_inline(pp, str(x), size=9.3, color=INK)
    if s.get("asr_corrections"):
        p = add_p(doc, "常见转写错词", size=12.5, color=NAVY, bold=True, east=HEAD_EA, space_before=8, space_after=2)
        p.paragraph_format.keep_with_next = True
        add_p(doc, str(s["asr_corrections"]), size=8.7, color=MUTED)
    summary = m.get("summary", {})
    if summary.get("footer"):
        f = add_p(doc, summary["footer"], size=8.1, color=MUTED, italic=True, space_before=14, space_after=2)
        add_paragraph_border(f, "top", "C6D2CC", "4", "6")
    meta = m.get("meta", {})
    p = add_p(doc, " · ".join(x for x in [meta.get("tool", ""), meta.get("edition", "")] if x),
              size=7.8, color=MUTED, space_before=0, space_after=0)


# ---------------------------------------------------------------------------
# public API
# ---------------------------------------------------------------------------
def export_docx(m: Dict[str, Any], out_path, html_path=None, input_json=None) -> Path:
    """Export a meeting model to a polished native Word document."""
    out_path = Path(out_path)
    doc = setup_document()
    meta = m.get("meta", {})
    setup_header_footer(doc, meta)
    doc.core_properties.title = (meta.get("title") or "会议纪要") + " · 会议纪要"
    doc.core_properties.subject = meta.get("meeting_name") or meta.get("deck") or ""
    doc.core_properties.author = "audio-meeting-minutes"
    doc.core_properties.comments = "Generated from meeting.json at %s; HTML source: %s" % (input_json or "meeting.json", html_path or "")
    doc.core_properties.keywords = "会议纪要, 音频, " + str(meta.get("scenario_label", ""))

    add_cover(doc, m)
    add_summary(doc, m)
    add_chapters(doc, m)
    add_topics(doc, m)
    add_diagrams(doc, m)
    add_scenario(doc, m)
    add_status(doc, m)
    add_model_tables(doc, m)
    add_analysis(doc, m)
    add_sources(doc, m)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_path))
    return out_path


if __name__ == "__main__":
    import argparse
    ap = argparse.ArgumentParser(description="Export a meeting.json to a styled Word document")
    ap.add_argument("input", help="meeting.json")
    ap.add_argument("-o", "--output", required=True, help="output .docx")
    ap.add_argument("--html", help="optional HTML path for metadata")
    args = ap.parse_args()
    mm = json.loads(Path(args.input).read_text(encoding="utf-8"))
    p = export_docx(mm, args.output, html_path=args.html, input_json=args.input)
    print("Word exported:", p)
