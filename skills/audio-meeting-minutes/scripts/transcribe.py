#!/usr/bin/env python3
"""audio-meeting-minutes / transcribe.py

Turn a meeting recording into a timestamped transcript "raw material" file.

It is deliberately a thin, inspectable wrapper:
  1. ffprobe  -> duration
  2. ffmpeg   -> 16 kHz mono WAV
  3. split    -> optional 20-min chunks with 2-s overlap (for long meetings)
  4. whisper-cli (whisper.cpp) -> per-chunk JSON -> merged segments

No cloud service is required. If whisper-cli or a model is missing, the script
still prepares the audio and tells you what is missing (it never pretends the
transcript exists). The LLM reads transcript.txt / transcript.segments.json and
does the minutes (correction, evidence, scenario, actions).

Examples
--------
  python transcribe.py meeting.m4a --outdir work/meeting --model /tmp/ggml-small.bin
  python transcribe.py meeting.m4a --prepare-only
  python transcribe.py meeting.wav --outdir work --language zh --chunk-seconds 1200

Outputs in OUTDIR
-----------------
  audio_meta.json
  audio.16k.wav
  chunks/manifest.json               (present when whisper-cli ran or was prepared)
  transcript.segments.json          (only after whisper-cli succeeded)
  transcript.txt                    (only after whisper-cli succeeded)
  transcribe.log                    (optional run log)

By default a long recording > 1200 s is cut at 1200 s with 2 s overlap. Segment
midpoints in the overlap are dropped when merging so text is not duplicated.
The transcript is raw ASR: expect homophones, names and numbers to be wrong.
"""
from __future__ import annotations

import argparse
import json
import math
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Tuple


DEFAULT_CHUNK_SECONDS = 1200
DEFAULT_OVERLAP_SECONDS = 2
PROG = "audio-meeting-minutes/transcribe.py"


def eprint(*args: Any) -> None:
    print(*args, file=sys.stderr)


def run(cmd: List[str], timeout: Optional[float] = None) -> subprocess.CompletedProcess:
    """Run a command and return completed process with captured text."""
    return subprocess.run(
        cmd,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        encoding="utf-8",
        errors="replace",
        timeout=timeout,
        check=False,
    )


def find_exe(name: str, extra: Iterable[str] = ()) -> Optional[str]:
    hit = shutil.which(name)
    if hit:
        return hit
    for c in extra:
        if Path(c).is_file() and os.access(c, os.X_OK):
            return c
    return None


def ffprobe_duration(path: Path) -> Tuple[Optional[float], str]:
    exe = find_exe("ffprobe", ["/opt/homebrew/bin/ffprobe", "/usr/local/bin/ffprobe", "/usr/bin/ffprobe"])
    if not exe:
        raise RuntimeError("找不到 ffprobe。请先安装 ffmpeg（macOS: brew install ffmpeg）。")
    p = run([exe, "-v", "error", "-show_entries", "format=duration,format_name,size", "-of", "json", str(path)])
    if p.returncode != 0:
        raise RuntimeError("ffprobe 失败（%s）：%s" % (p.returncode, p.stderr.strip()[:800]))
    try:
        fmt = (json.loads(p.stdout) or {}).get("format", {})
        return float(fmt.get("duration", "0")), str(fmt.get("format_name", ""))
    except Exception as exc:
        raise RuntimeError("无法读取 ffprobe 输出：%s" % exc) from exc


def probe_size(path: Path) -> int:
    try:
        return path.stat().st_size
    except OSError:
        return 0


def convert_wav(src: Path, dst: Path, force: bool = False) -> None:
    if dst.exists() and dst.stat().st_size > 1000 and not force:
        return
    exe = find_exe("ffmpeg", ["/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg", "/usr/bin/ffmpeg"])
    if not exe:
        raise RuntimeError("找不到 ffmpeg。请先安装 ffmpeg（macOS: brew install ffmpeg）。")
    cmd = [exe, "-y", "-v", "error", "-i", str(src), "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(dst)]
    p = run(cmd)
    if p.returncode != 0:
        raise RuntimeError("ffmpeg 转换失败：%s" % (p.stderr.strip()[:1200] or "未知错误"))


def make_chunks(wav: Path, chunks_dir: Path, duration: float, chunk_seconds: int, overlap: int, force: bool = False) -> List[Dict[str, Any]]:
    """Return manifest entries [{index,start_sec,end_sec,file}], with files created."""
    chunks_dir.mkdir(parents=True, exist_ok=True)
    chunks: List[Dict[str, Any]] = []
    if chunk_seconds <= 0 or not duration or duration <= chunk_seconds:
        return [{"index": 0, "start_sec": 0.0, "end_sec": duration, "file": str(wav.name)}]
    if overlap < 0 or overlap * 2 >= chunk_seconds:
        raise ValueError("overlap-seconds 必须 >=0 且小于 chunk-seconds 的一半")
    ffmpeg = find_exe("ffmpeg", ["/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg", "/usr/bin/ffmpeg"])
    assert ffmpeg, "ffmpeg missing"
    step = chunk_seconds - overlap
    i = 0
    start = 0.0
    while start < duration - 0.2:
        end = min(start + chunk_seconds, duration)
        target = chunks_dir / ("chunk_%03d.wav" % i)
        if force or not target.exists() or target.stat().st_size < 1000:
            # Re-encode from the 16k WAV; -ss before -i is sample accurate for PCM WAV.
            cmd = [ffmpeg, "-y", "-v", "error", "-ss", "{:.3f}".format(start), "-t", "{:.3f}".format(end - start), "-i", str(wav),
                   "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(target)]
            p = run(cmd)
            if p.returncode != 0:
                raise RuntimeError("切片失败 %s：%s" % (target.name, p.stderr.strip()[:800]))
        chunks.append({"index": i, "start_sec": round(start, 3), "end_sec": round(end, 3), "file": str(target.relative_to(wav.parent))})
        i += 1
        start += step
    return chunks


def find_model(explicit: Optional[str]) -> Optional[str]:
    candidates: List[str] = []
    if explicit:
        candidates.append(explicit)
    env = os.environ.get("WHISPER_MODEL")
    if env:
        candidates.append(env)
    here = Path(__file__).resolve().parent
    candidates += [
        "/tmp/ggml-small.bin",
        str(Path.home() / ".cache/whisper/ggml-small.bin"),
        str(Path.home() / ".cache/whisper/ggml-medium.bin"),
        str(Path.home() / "models/ggml-small.bin"),
        str(here.parent / "models/ggml-small.bin"),
    ]
    for c in candidates:
        p = Path(c).expanduser()
        if p.is_file() and p.stat().st_size > 1_000_000:
            return str(p)
    return None


def fmt_srt_time(sec: float) -> str:
    ms = int(round(max(0.0, sec) * 1000))
    h, rem = divmod(ms, 3600000)
    m, rem = divmod(rem, 60000)
    s, ms = divmod(rem, 1000)
    return "%02d:%02d:%02d,%03d" % (h, m, s, ms)


def fmt_clock(sec: float) -> str:
    sec_i = max(0, int(sec))
    h, rem = divmod(sec_i, 3600)
    m, s = divmod(rem, 60)
    return "%02d:%02d:%02d" % (h, m, s) if h else "%02d:%02d" % (m, s)


def _seg_ms(seg: Dict[str, Any]) -> Tuple[int, int, str]:
    """Read offsets (ms) from whisper.cpp JSON; fall back to timestamp strings."""
    off = seg.get("offsets") or {}
    a, b = off.get("from"), off.get("to")
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return int(a), int(b), str(seg.get("text", ""))
    ts = seg.get("timestamps") or {}
    def parse_t(v: str) -> int:
        m = re.match(r"(\d+):(\d+):(\d+)[,.](\d+)", str(v))
        if not m:
            return 0
        return ((int(m.group(1)) * 60 + int(m.group(2))) * 60 + int(m.group(3))) * 1000 + int(m.group(4).ljust(3, "0")[:3])
    return parse_t(ts.get("from", "")), parse_t(ts.get("to", "")), str(seg.get("text", ""))


def whisper_chunk(exe: str, model: str, wav: Path, out_prefix: Path, language: str, threads: int, processors: int) -> Tuple[List[Dict[str, Any]], str]:
    """Run whisper-cli on one chunk. Returns (segments, raw_stderr)."""
    cmd = [exe, "-m", model, "-f", str(wav), "-l", language, "-t", str(threads), "-p", str(processors), "-ojf", "-np", "-of", str(out_prefix)]
    p = run(cmd)
    if p.returncode != 0:
        raise RuntimeError("whisper-cli 失败（chunk %s, code %s）：%s" % (wav.name, p.returncode, (p.stderr or p.stdout).strip()[-1500:]))
    jf = Path(str(out_prefix) + ".json")
    if not jf.exists():
        raise RuntimeError("whisper-cli 没有生成 %s" % jf)
    obj = json.loads(jf.read_text(encoding="utf-8"))
    raw = obj.get("transcription") or []
    out: List[Dict[str, Any]] = []
    for seg in raw:
        a, b, text = _seg_ms(seg)
        text = re.sub(r"\s+", "", text).strip()
        if not text or text.startswith("[_") or text == "[BLANK_AUDIO]":
            continue
        out.append({"from_ms": a, "to_ms": b, "text": text})
    return out, p.stderr or ""


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(
        prog=PROG,
        description="Prepare a meeting recording and (when whisper-cli + a model exist) produce a timestamped ASR transcript.",
    )
    ap.add_argument("audio", help="音频/视频文件（m4a、mp3、wav、mp4…），需有 ffmpeg 可解码")
    ap.add_argument("-o", "--outdir", help="输出目录（默认：<音频所在目录>/<文件名>_asr）")
    ap.add_argument("--model", help="ggml 模型路径；默认取 $WHISPER_MODEL、/tmp/ggml-small.bin 等候选")
    ap.add_argument("--language", default="zh", help="whisper 语言代码，默认 zh")
    ap.add_argument("--chunk-seconds", type=int, default=DEFAULT_CHUNK_SECONDS,
                    help="长音频切片长度（秒）；0 表示不切；默认 1200 秒=20 分钟")
    ap.add_argument("--overlap-seconds", type=int, default=DEFAULT_OVERLAP_SECONDS,
                    help="切片重叠秒数，默认 2；合并时按片段中点去掉重叠区重复", )
    ap.add_argument("--threads", type=int, default=4)
    ap.add_argument("--processors", type=int, default=1)
    ap.add_argument("--prepare-only", action="store_true", help="只探测、转 wav、切片，并打印可复现的 whisper-cli 命令；不运行识别")
    ap.add_argument("--force", action="store_true", help="强制重建 wav / 切片")
    ap.add_argument("--timeout", type=float, default=None, help="单块 whisper-cli 超时秒数（默认不限制）")
    args = ap.parse_args(argv)

    src = Path(args.audio).expanduser().resolve()
    if not src.exists():
        eprint("找不到音频：%s" % src)
        return 2
    out = Path(args.outdir).expanduser().resolve() if args.outdir else (src.parent / (src.stem + "_asr"))
    out.mkdir(parents=True, exist_ok=True)

    loglines: List[str] = []
    def log(msg: str) -> None:
        print(msg)
        loglines.append(msg)

    try:
        duration, fmt_name = ffprobe_duration(src)
    except Exception as exc:
        eprint(str(exc))
        return 2
    if not duration or duration <= 0:
        eprint("ffprobe 得到无效时长（%r）；文件可能不是可解码的音频/视频。" % duration)
        return 2
    wav = out / "audio.16k.wav"
    log("[1/4] %s (%.1f s) -> %s" % (src.name, duration, wav))
    try:
        convert_wav(src, wav, force=args.force)
    except Exception as exc:
        eprint(str(exc))
        return 2

    chunks = make_chunks(wav, out / "chunks", duration, args.chunk_seconds, args.overlap_seconds, force=args.force)
    manifest = {
        "source": str(src),
        "wav": wav.name,
        "duration_sec": round(duration, 3),
        "format": fmt_name,
        "chunk_seconds": args.chunk_seconds,
        "overlap_seconds": args.overlap_seconds,
        "chunks": chunks,
    }
    (out / "chunks").mkdir(exist_ok=True)
    (out / "chunks" / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    meta = {
        "source": str(src),
        "source_name": src.name,
        "size_bytes": probe_size(src),
        "duration_sec": round(duration, 3),
        "timecode": fmt_clock(duration),
        "container": fmt_name,
        "wav": wav.name,
        "chunks": len(chunks),
        "created_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
    }
    (out / "audio_meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    exe = find_exe("whisper-cli", ["/opt/homebrew/bin/whisper-cli", "/usr/local/bin/whisper-cli"])
    model = find_model(args.model)
    log("[2/4] ffprobe: %.1f s; chunks=%d (chunk=%ss, overlap=%ss)" % (duration, len(chunks), args.chunk_seconds, args.overlap_seconds))

    runnable = (not args.prepare_only) and exe and model
    if not runnable:
        reasons: List[str] = []
        if args.prepare_only:
            reasons.append("--prepare-only")
        if not exe:
            reasons.append("未找到 whisper-cli")
        if not model:
            reasons.append("未找到模型（--model / WHISPER_MODEL / /tmp/ggml-small.bin）")
        manifest_status = {
            "status": "prepared",
            "backend": None,
            "reason": "；".join(reasons) or "prepare-only",
            "hint": "安装 whisper.cpp 并准备 ggml 模型后重跑，或对 wav 使用其他 ASR 后端后写 transcript.segments.json。",
            "whisper_cmd_example": "whisper-cli -m <model.bin> -f audio.16k.wav -l %s -ojf -np -of transcript" % args.language,
        }
        manifest.update(manifest_status)
        (out / "chunks" / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        log("[3/4] 未运行识别：%s" % manifest_status["reason"])
        log("[4/4] 音频已准备：%s" % out)
        log("下一步：准备 whisper-cli + ggml 模型后重跑，或使用智能纪要 skill 的转写工具/人工转写。")
        (out / "transcribe.log").write_text("\n".join(loglines) + "\n", encoding="utf-8")
        return 0

    out_prefixes: List[Path] = []
    all_segments: List[Dict[str, Any]] = []
    log("[3/4] whisper-cli: %s | model: %s | language: %s" % (exe, model, args.language))
    for c in chunks:
        cf = out / str(c["file"])
        prefix = out / "chunks" / ("chunk_%03d.whisper" % int(c["index"]))
        log("      chunk %d/%d: %.1f–%.1f s" % (int(c["index"]) + 1, len(chunks), c["start_sec"], c["end_sec"]))
        try:
            segs, err = whisper_chunk(exe, model, cf, prefix, args.language, args.threads, args.processors)
        except Exception as exc:
            eprint(str(exc))
            (out / "transcribe.log").write_text("\n".join(loglines) + "\n" + str(exc) + "\n", encoding="utf-8")
            return 1
        if err.strip():
            (out / "chunks" / ("chunk_%03d.stderr.log" % int(c["index"]))).write_text(err, encoding="utf-8")
        out_prefixes.append(prefix)
        start_c = float(c["start_sec"])
        # Drop segments whose midpoint is in the overlap with the previous chunk.
        cut = None
        if int(c["index"]) > 0 and args.overlap_seconds > 0:
            cut = start_c + args.overlap_seconds / 2.0
        for s in segs:
            gs = start_c + s["from_ms"] / 1000.0
            ge = start_c + s["to_ms"] / 1000.0
            if cut is not None and ((gs + ge) / 2.0) < cut:
                continue
            all_segments.append({"start_sec": round(gs, 3), "end_sec": round(ge, 3), "text": s["text"], "chunk": int(c["index"])})

    # Sort / number / write unified transcript.
    all_segments.sort(key=lambda x: (x["start_sec"], x["end_sec"]))
    numbered: List[Dict[str, Any]] = []
    for i, s in enumerate(all_segments, 1):
        numbered.append({
            "index": i,
            "start_sec": s["start_sec"],
            "end_sec": s["end_sec"],
            "start": fmt_clock(s["start_sec"]),
            "end": fmt_clock(s["end_sec"]),
            "text": s["text"],
            "chunk": s["chunk"],
        })
    seg_json = {
        "backend": "whisper-cli",
        "model": model,
        "language": args.language,
        "duration_sec": round(duration, 3),
        "source": str(src),
        "generated_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "count": len(numbered),
        "segments": numbered,
    }
    (out / "transcript.segments.json").write_text(json.dumps(seg_json, ensure_ascii=False, indent=2), encoding="utf-8")
    lines = [
        "# audio-meeting-minutes ASR 逐字稿（原始识别结果，未校对）",
        "# 来源：%s  | 时长：%s  | 模型：%s  | 语言：%s" % (src.name, fmt_clock(duration), Path(str(model)).name, args.language),
        "# 时间码是片段起点，不是引语精确起止；说话人未标注。",
        "",
    ]
    for s in numbered:
        lines.append("[%s–%s] %s" % (s["start"], s["end"], s["text"]))
    (out / "transcript.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    manifest.update({"status": "done", "backend": "whisper-cli", "model": model, "segments": len(numbered),
                     "transcript": "transcript.txt", "segments_json": "transcript.segments.json"})
    (out / "chunks" / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    log("[4/4] 完成：%d 段 → %s" % (len(numbered), out / "transcript.txt"))
    log("下一步：用智能纪要/大模型校对同音词、发言人、关键数字与专有名词后的逐字稿作为会议纪要的唯一事实底稿。")
    (out / "transcribe.log").write_text("\n".join(loglines) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
