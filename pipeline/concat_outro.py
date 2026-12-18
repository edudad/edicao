"""Append the official reusable Comparadois CTA outro to any rendered Short.

Usage:
    python pipeline/concat_outro.py <main_video.mp4> <output.mp4> [--outro assets/outros/outro_comparadois_9x16.mp4] [--xfade 0.25]

By default, applies a smooth 0.25s visual/audio crossfade (xfade + acrossfade)
so the transition from the comparison body to the Comparadois CTA card feels
native. Pass --xfade 0 for an instant stream-copy concatenation (no re-encode).
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_OUTRO = ROOT_DIR / "assets" / "outros" / "outro_comparadois_9x16.mp4"


def get_duration(path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def concat_with_outro(
    main_video: Path,
    output_video: Path,
    outro_video: Path = DEFAULT_OUTRO,
    xfade: float = 0.25,
) -> Path:
    main_video = main_video.resolve()
    outro_video = outro_video.resolve()
    output_video = output_video.resolve()
    output_video.parent.mkdir(parents=True, exist_ok=True)

    if not main_video.exists():
        raise FileNotFoundError(f"Main video not found: {main_video}")
    if not outro_video.exists():
        raise FileNotFoundError(f"Outro video not found: {outro_video}")

    if xfade <= 0:
        list_file = output_video.with_suffix(".concat.txt")
        list_file.write_text(
            f"file '{main_video.as_posix()}'\nfile '{outro_video.as_posix()}'\n",
            encoding="utf-8",
        )
        try:
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-f",
                    "concat",
                    "-safe",
                    "0",
                    "-i",
                    str(list_file),
                    "-c",
                    "copy",
                    "-movflags",
                    "+faststart",
                    str(output_video),
                ],
                check=True,
            )
        finally:
            if list_file.exists():
                list_file.unlink()
        return output_video

    main_dur = get_duration(main_video)
    offset = max(0.0, main_dur - xfade)

    filter_complex = (
        f"[0:v]fps=30,format=yuv420p,settb=AVTB[v0];"
        f"[1:v]fps=30,format=yuv420p,settb=AVTB[v1];"
        f"[v0][v1]xfade=transition=fade:duration={xfade:.3f}:offset={offset:.3f}[vout];"
        f"[0:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a0];"
        f"[1:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a1];"
        f"[a0][a1]acrossfade=d={xfade:.3f}:c1=tri:c2=tri[aout]"
    )

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(main_video),
            "-i",
            str(outro_video),
            "-filter_complex",
            filter_complex,
            "-map",
            "[vout]",
            "-map",
            "[aout]",
            "-c:v",
            "libx264",
            "-crf",
            "18",
            "-preset",
            "veryfast",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            str(output_video),
        ],
        check=True,
    )
    return output_video


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Concatenate a Comparadois Short with the official reusable CTA outro."
    )
    parser.add_argument("main_video", type=Path, help="Rendered main Short (without outro)")
    parser.add_argument("output_video", type=Path, help="Final output MP4 path")
    parser.add_argument(
        "--outro",
        type=Path,
        default=DEFAULT_OUTRO,
        help="Path to reusable outro MP4 (default: assets/outros/outro_comparadois_9x16.mp4)",
    )
    parser.add_argument(
        "--xfade",
        type=float,
        default=0.25,
        help="Crossfade duration in seconds (0 for lossless stream copy)",
    )
    args = parser.parse_args()

    out = concat_with_outro(args.main_video, args.output_video, args.outro, args.xfade)
    print(f"OK: {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
