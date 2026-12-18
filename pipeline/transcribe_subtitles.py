"""Transcribe audio/video with faster-whisper and generate Comparadois-styled .ass subtitles."""

import argparse
import json
import os
import subprocess
from pathlib import Path
import numpy as np
from dotenv import load_dotenv
from faster_whisper import WhisperModel

load_dotenv()

ROOT_DIR = Path(__file__).resolve().parent.parent
THEME = json.loads((ROOT_DIR / "brand" / "theme.json").read_text(encoding="utf-8"))


def hex_to_ass_bgr(hex_color: str, alpha: str = "00") -> str:
    h = hex_color.lstrip("#")
    r, g, b = h[0:2], h[2:4], h[4:6]
    return f"&H{alpha}{b}{g}{r}".upper()


def format_ass_time(seconds: float) -> str:
    h = int(seconds // 3600)
    m = int((seconds % 3600) // 60)
    s = int(seconds % 60)
    cs = int(round((seconds - int(seconds)) * 100))
    if cs >= 100:
        cs = 99
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


def build_ass(words: list[dict], width: int, height: int) -> str:
    cap = THEME["captions"]
    is_vertical = height > width
    font_size = cap["fontSize9x16"] if is_vertical else cap["fontSize16x9"]
    margin_v = int(height * (0.20 if is_vertical else 0.08))
    primary = hex_to_ass_bgr(cap["primaryColor"])
    highlight = hex_to_ass_bgr(cap["highlightColor"])
    outline = hex_to_ass_bgr(cap["outlineColor"])
    back = hex_to_ass_bgr(cap["backgroundColor"], alpha="30")

    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {width}
PlayResY: {height}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Comparadois,{cap['fontName']},{font_size},{primary},{highlight},{outline},{back},1,0,0,0,100,100,0,0,1,{cap['outlineWidth']},0,2,60,60,{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    max_words = cap["maxWordsPerLine"]
    lines = []
    for i in range(0, len(words), max_words):
        chunk = words[i : i + max_words]
        for active_idx, active_w in enumerate(chunk):
            start = format_ass_time(active_w["start"])
            end = format_ass_time(max(active_w["end"], active_w["start"] + 0.08))
            styled_tokens = []
            for j, w in enumerate(chunk):
                token = w["word"].strip()
                if j == active_idx:
                    styled_tokens.append(f"{{\\c{highlight}\\b1}}{token}{{\\c{primary}}}")
                else:
                    styled_tokens.append(token)
            lines.append(f"Dialogue: 0,{start},{end},Comparadois,,0,0,0,,{' '.join(styled_tokens)}")
    return header + "\n".join(lines) + "\n"


def load_audio_16k(media_path: Path) -> np.ndarray:
    cmd = [
        "ffmpeg", "-v", "error", "-i", str(media_path),
        "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "1", "-ar", "16000", "-",
    ]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32)


def transcribe(media_path: Path, model_size: str, language: str = "pt") -> list[dict]:
    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    audio = load_audio_16k(media_path)
    segments, _ = model.transcribe(audio, language=language, word_timestamps=True)
    words = []
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            words.append({"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
    return words


def burn_subtitles(video_path: Path, ass_path: Path, output_path: Path, encoder: str):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    escaped_ass = str(ass_path).replace("\\", "/").replace(":", "\\:")
    vf = f"ass='{escaped_ass}'"

    def run_ff(vcodec: str):
        cmd = [
            "ffmpeg", "-y", "-i", str(video_path),
            "-vf", vf, "-c:v", vcodec, "-c:a", "copy",
            "-movflags", "+faststart", str(output_path),
        ]
        return subprocess.run(cmd, capture_output=True, text=True)

    res = run_ff(encoder)
    if res.returncode != 0 and encoder != "libx264":
        res = run_ff("libx264")
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg burn failed:\n{res.stderr}")


def main():
    parser = argparse.ArgumentParser(description="Transcribe and generate Comparadois animated .ass subtitles.")
    parser.add_argument("--input", type=Path, required=True, help="Input video or audio file.")
    parser.add_argument("--ass-out", type=Path, required=True, help="Output .ass subtitle path.")
    parser.add_argument("--burn-out", type=Path, default=None, help="Optional video output with burned-in captions.")
    parser.add_argument("--width", type=int, default=1920)
    parser.add_argument("--height", type=int, default=1080)
    parser.add_argument("--model", type=str, default=os.getenv("WHISPER_MODEL", "small"))
    parser.add_argument("--language", type=str, default="pt")
    parser.add_argument("--encoder", type=str, default=os.getenv("VIDEO_ENCODER", "h264_amf"))
    args = parser.parse_args()

    words = transcribe(args.input, args.model, args.language)
    args.ass_out.parent.mkdir(parents=True, exist_ok=True)
    args.ass_out.with_suffix(".words.json").write_text(
        json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    ass_content = build_ass(words, args.width, args.height)
    args.ass_out.write_text(ass_content, encoding="utf-8")
    print(f"[subtitles] Wrote {len(words)} words to {args.ass_out}")

    if args.burn_out:
        burn_subtitles(args.input, args.ass_out, args.burn_out, args.encoder)
        print(f"[subtitles] Burned subtitles to {args.burn_out}")


if __name__ == "__main__":
    main()
