#!/usr/bin/env python3
"""Validate a meeting.json before rendering.

Usage:
    python validate_meeting.py meeting.json
    python validate_meeting.py meeting.json --strict
    python validate_meeting.py meeting.json --json

Exit code 0: valid (warnings allowed unless --strict).
Exit code 1: schema / consistency errors.
Only the Python standard library is required.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

TONES = {"confirmed", "direction", "open", "mixed", "muted"}
DIAGRAM_KINDS = {"mindmap", "structure", "flow", "paths"}
PRIORITIES = {"P0", "P1", "P2"}
STATUS_KEYS = ("confirmed", "tentative", "open")


def _is_seq(v):
    return isinstance(v, list) and all(isinstance(x, str) for x in v)


def _time_to_seconds(s):
    if not isinstance(s, str):
        return None
    parts = s.strip().split(":")
    if len(parts) != 2 or not all(p.isdigit() for p in parts):
        return None
    return int(parts[0]) * 60 + int(parts[1])


class Validator:
    def __init__(self):
        self.errors: list[str] = []
        self.warnings: list[str] = []
        self.stats: dict[str, int] = {}

    def err(self, msg, path=""):
        self.errors.append(f"{path}: {msg}" if path else msg)

    def warn(self, msg, path=""):
        self.warnings.append(f"{path}: {msg}" if path else msg)

    def need(self, cond, msg, path=""):
        if not cond:
            self.err(msg, path)
        return bool(cond)

    def need_text(self, d, key, path):
        if not isinstance(d, dict):
            return ""
        v = d.get(key, "")
        if not isinstance(v, str) or not v.strip():
            self.err(f"缺少或为空: {key}", path)
            return ""
        return v

    def tone(self, d, path, required=False):
        if not isinstance(d, dict) or "tone" not in d:
            if required:
                self.err("缺少 tone", path)
            return
        t = d.get("tone")
        if t not in TONES:
            self.err(f"tone 非法: {t!r}，允许 {sorted(TONES)}", path)

    def array_if_present(self, m, key):
        v = m.get(key, [])
        if v is None:
            return []
        if not isinstance(v, list):
            self.err(f"{key} 应为数组")
            return []
        return v

    def nested_texts(self, obj, path, keys=("title", "body", "detail")):
        if not isinstance(obj, dict):
            self.err("应为对象", path)
            return
        for k in keys:
            if k in obj and (not isinstance(obj[k], str) or not obj[k].strip()):
                self.err(f"{k} 不能为空字符串", path)

    # ------------------------------------------------------------------ core
    def validate(self, m):
        if not isinstance(m, dict):
            self.err("顶层必须是 JSON 对象")
            return self
        meta = m.get("meta")
        if not isinstance(meta, dict):
            self.err("缺少 meta 对象")
            meta = {}
        for k in ("title", "date", "duration", "scenario", "scenario_label"):
            self.need_text(meta, k, "meta")
        if "duration_sec" in meta and not (
            isinstance(meta["duration_sec"], (int, float)) and meta["duration_sec"] > 0
        ):
            self.err("meta.duration_sec 应为正数")
        if "title_lines" in meta and not (
            isinstance(meta["title_lines"], list) and all(isinstance(x, str) for x in meta["title_lines"])
        ):
            self.err("meta.title_lines 应为字符串数组")
        if "questioners" in meta and not isinstance(meta["questioners"], (str, list)):
            self.err("meta.questioners 应为字符串或字符串数组")
        if meta.get("audio") and not isinstance(meta["audio"], str):
            self.err("meta.audio 应为相对或绝对路径字符串")

        summary = m.get("summary")
        if not isinstance(summary, dict):
            self.err("缺少 summary 对象")
            summary = {}
        for k in ("headline", "lead", "reading_tip"):
            self.need_text(summary, k, "summary")

        # ---- metrics
        metrics = self.array_if_present(m, "metrics")
        self.stats["metrics"] = len(metrics)
        if not metrics:
            self.warn("metrics 为空：速览区没有关键数字（短会可接受，但建议补 2–6 个可回查数字）")
        if len(metrics) > 8:
            self.warn(f"metrics 有 {len(metrics)} 个，可能淹没结论，建议 2–6 个")
        for i, x in enumerate(metrics):
            p = f"metrics[{i}]"
            if not isinstance(x, dict):
                self.err("应为对象", p)
                continue
            for k in ("value", "label", "note"):
                self.need_text(x, k, p)

        # ---- findings / priority questions
        findings = self.array_if_present(m, "key_findings")
        self.stats["key_findings"] = len(findings)
        for i, f in enumerate(findings):
            p = f"key_findings[{i}]"
            self.nested_texts(f, p, ("title", "body"))
            self.tone(f, p)
            if f.get("evidence") in (None, ""):
                self.warn("缺少证据时间码/出处", p)
        questions = self.array_if_present(m, "priority_questions")
        self.stats["priority_questions"] = len(questions)
        for i, q in enumerate(questions):
            p = f"priority_questions[{i}]"
            self.nested_texts(q, p, ("title", "detail"))

        # ---- decisions
        decisions = self.array_if_present(m, "decisions")
        self.stats["decisions"] = len(decisions)
        for i, d in enumerate(decisions):
            p = f"decisions[{i}]"
            self.nested_texts(d, p, ("title", "detail"))
            self.tone(d, p)
            if d.get("evidence") in (None, ""):
                self.warn("缺少证据时间码", p)

        # ---- chapters
        chapters = self.array_if_present(m, "chapters")
        self.stats["chapters"] = len(chapters)
        if not chapters:
            self.warn("chapters 为空：HTML 的音频章节区不会显示")
        prev_end = None
        for i, ch in enumerate(chapters):
            p = f"chapters[{i}]"
            if not isinstance(ch, dict):
                self.err("应为对象", p)
                continue
            for k in ("title", "summary", "evidence"):
                self.need_text(ch, k, p)
            self.tone(ch, p)
            ss, ee = ch.get("start_sec"), ch.get("end_sec")
            if not isinstance(ss, (int, float)):
                self.err("缺少数字 start_sec", p)
                continue
            if not isinstance(ee, (int, float)):
                self.err("缺少数字 end_sec", p)
                continue
            if ss < 0 or ee <= ss:
                self.err(f"时间区间非法: {ss} → {ee}", p)
            for label, sec in (("start", ss), ("end", ee)):
                tt = ch.get(label)
                if tt is not None:
                    sec2 = _time_to_seconds(tt)
                    if sec2 is None:
                        self.err(f"{label} 不是 mm:ss: {tt!r}", p)
                    elif abs(sec2 - sec) > 1:
                        self.warn(f"{label}={tt!r} 与 {label}_sec={sec} 不一致（请核对）", p)
            if prev_end is not None and ss < prev_end - 1:
                self.err(f"章节起始 {ss}s 早于上一章结束 {prev_end}s（时间码重叠）", p)
            prev_end = ee
            if not isinstance(ch.get("points", []), list):
                self.err("points 应为数组", p)
        if chapters:
            last = chapters[-1]
            dur = meta.get("duration_sec")
            if isinstance(dur, (int, float)) and isinstance(last.get("end_sec"), (int, float)):
                if last["end_sec"] > dur + 2:
                    self.warn("最后一章 end_sec 超过 meta.duration_sec，请核对")
            meta_no = [c.get("no") for c in chapters if isinstance(c, dict)]
            self.stats["chapters"] = len(meta_no)

        # ---- topics
        topics = self.array_if_present(m, "topics")
        self.stats["topics"] = len(topics)
        for i, t in enumerate(topics):
            p = f"topics[{i}]"
            self.nested_texts(t, p, ("title", "lead"))
            self.tone(t, p)
            if not t.get("points"):
                self.warn("话题没有 points 要点", p)
            if t.get("evidence") in (None, ""):
                self.warn("缺少证据时间码", p)

        # ---- diagrams
        diagrams = self.array_if_present(m, "diagrams")
        self.stats["diagrams"] = len(diagrams)
        seen_diag = set()
        for i, d in enumerate(diagrams):
            p = f"diagrams[{i}]"
            if not isinstance(d, dict):
                self.err("应为对象", p)
                continue
            for k in ("kind", "title"):
                self.need_text(d, k, p)
            kind = d.get("kind")
            if kind not in DIAGRAM_KINDS:
                self.err(f"不支持的图示 kind={kind!r}；支持 {sorted(DIAGRAM_KINDS)}", p)
            if d.get("id") in seen_diag:
                self.err(f"diagram id 重复: {d.get('id')}", p)
            seen_diag.add(d.get("id"))
            data = d.get("data")
            if not isinstance(data, dict) or not data:
                self.err("缺少 data 对象", p)
                continue
            if kind == "mindmap" and not data.get("branches"):
                self.err("mindmap 需要 data.branches", p)
            if kind == "structure" and not (data.get("top") and data.get("core")):
                self.err("structure 需要 data.top 与 data.core", p)
            if kind == "flow" and not data.get("steps"):
                self.err("flow 需要 data.steps", p)
            if kind == "paths" and not data.get("paths"):
                self.err("paths 需要 data.paths", p)

        # ---- status board
        sb = m.get("status_board")
        if sb is not None:
            if not isinstance(sb, dict):
                self.err("status_board 应为对象")
            else:
                for k in STATUS_KEYS:
                    v = sb.get(k, [])
                    if not isinstance(v, list):
                        self.err(f"status_board.{k} 应为数组")
                        continue
                    self.stats[f"status_{k}"] = len(v)
                    for i, x in enumerate(v):
                        p = f"status_board.{k}[{i}]"
                        if not isinstance(x, dict):
                            self.err("应为对象", p)
                        elif not str(x.get("text", "")).strip():
                            self.err("缺少 text", p)

        # ---- scenario sections
        scen = self.array_if_present(m, "scenario_sections")
        self.stats["scenario_sections"] = len(scen)
        for i, s in enumerate(scen):
            p = f"scenario_sections[{i}]"
            if not isinstance(s, dict):
                self.err("应为对象", p)
                continue
            self.need_text(s, "title", p)
            cols = s.get("columns")
            if not isinstance(cols, list) or not cols:
                self.err("columns 应为非空数组", p)
                continue
            rows = s.get("rows", [])
            if not isinstance(rows, list):
                self.err("rows 应为数组", p)
                continue
            for j, row in enumerate(rows):
                if not isinstance(row, list) or len(row) != len(cols):
                    self.err(f"第 {j+1} 行有 {len(row) if isinstance(row, list) else type(row).__name__} 列，应为 {len(cols)} 列", p)

        # ---- tables
        tables = self.array_if_present(m, "tables")
        self.stats["tables"] = len(tables)
        for i, t in enumerate(tables):
            p = f"tables[{i}]"
            if not isinstance(t, dict):
                self.err("应为对象", p)
                continue
            self.need_text(t, "title", p)
            tid = t.get("id", f"table{i+1}")
            cols = t.get("columns")
            if not isinstance(cols, list) or not cols:
                self.err("columns 应为非空数组", p)
                continue
            rows = t.get("rows", [])
            if not isinstance(rows, list):
                self.err("rows 应为数组", p)
                continue
            seen = set()
            for j, row in enumerate(rows):
                if not isinstance(row, list) or len(row) != len(cols):
                    self.err(f"第 {j+1} 行有 {len(row) if isinstance(row, list) else type(row).__name__} 列，应为 {len(cols)} 列", p)
                    continue
                if row:
                    key = row[0]
                    if key in seen:
                        self.err(f"首列编号重复: {key}", p)
                    seen.add(key)
            if tid in ("actions", "questions") and cols and "优先级" in cols:
                pi = cols.index("优先级")
                for j, row in enumerate(rows):
                    if isinstance(row, list) and len(row) > pi and row[pi] not in PRIORITIES:
                        self.warn(f"第 {j+1} 行优先级={row[pi]!r}，建议 P0/P1/P2", p)

        # ---- analysis
        analysis = m.get("analysis")
        if analysis is not None:
            if not isinstance(analysis, dict):
                self.err("analysis 应为对象")
            elif analysis.get("markdown") is not None and not isinstance(analysis["markdown"], str):
                self.err("analysis.markdown 应为字符串")

        # ---- sources
        sources = m.get("sources")
        if sources is None:
            self.warn("缺少 sources：建议记录逐字稿、智能纪要、原始音频与证据边界")
        elif not isinstance(sources, dict):
            self.err("sources 应为对象")
        else:
            for k in ("primary", "timecode_note"):
                if not str(sources.get(k, "")).strip():
                    self.warn(f"sources.{k} 为空：证据边界前移")

        return self


def main():
    ap = argparse.ArgumentParser(description="Validate a meeting.json model")
    ap.add_argument("input")
    ap.add_argument("--strict", action="store_true", help="treat warnings as errors")
    ap.add_argument("--json", action="store_true", help="print a JSON report")
    args = ap.parse_args()
    try:
        m = json.loads(Path(args.input).read_text(encoding="utf-8"))
    except Exception as e:
        print(f"FAIL: cannot read JSON: {e}", file=sys.stderr)
        return 1
    v = Validator().validate(m)
    if args.strict and v.warnings:
        v.errors.extend(f"[strict] {w}" for w in v.warnings)
    ok = not v.errors
    report = {
        "file": str(Path(args.input)),
        "valid": ok,
        "stats": v.stats,
        "errors": v.errors,
        "warnings": v.warnings,
    }
    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        print(("PASS: " if ok else "FAIL: ") + str(args.input))
        print("  stats: " + " · ".join(f"{k}={n}" for k, n in v.stats.items()))
        if v.warnings:
            print(f"  warnings ({len(v.warnings)}):")
            for w in v.warnings:
                print("   - " + w)
        if v.errors:
            print(f"  errors ({len(v.errors)}):")
            for e in v.errors:
                print("   - " + e)
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
