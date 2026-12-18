"""Automatically detect and remove dead-air silences from video using FFmpeg."""

import argparse
import os
import re
import subprocess
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()


def get_duration(video_path: Path) -> float:
    cmd = [
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(video_path),
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)


def detect_speech_segments(
    video_path: Path,
    noise_db: float = -35.0,
    min_silence: float = 0.45,
    pad: float = 0.08,
) -> list[tuple[float, float]]:
    duration = get_duration(video_path)
    cmd = [
        "ffmpeg", "-i", str(video_path),
        "-af", f"silencedetect=noise={noise_db}dB:d={min_silence}",
        "-f", "null", "-",
    ]
    proc = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    log = proc.stderr

    silences = []
    start = None
    for line in log.splitlines():
        m_start = re.search(r"silence_start:\s*([0-9.]+)", line)
        m_end = re.search(r"silence_end:\s*([0-9.]+)", line)
        if m_start:
            start = float(m_start.group(1))
        elif m_end and start is not None:
            silences.append((start, float(m_end.group(1))))
            start = None
    if start is not None:
        silences.append((start, duration))

    segments = []
    cursor = 0.0
    for s_start, s_end in silences:
        seg_end = min(duration, s_start + pad)
        if seg_end - cursor > 0.15:
            segments.append((max(0.0, cursor), seg_end))
        cursor = max(0.0, s_end - pad)
    if duration - cursor > 0.15:
        segments.append((cursor, duration))

    return segments or [(0.0, duration)]


def cut_video(video_path: Path, output_path: Path, segments: list[tuple[float, float]], encoder: str):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    filter_parts = []
    concat_inputs = []
    for idx, (start, end) in enumerate(segments):
        filter_parts.append(
            f"[0:v]trim=start={start:.3f}:end={end:.3f},setpts=PTS-STARTPTS[v{idx}];"
            f"[0:a]atrim=start={start:.3f}:end={end:.3f},asetpts=PTS-STARTPTS[a{idx}];"
        )
        concat_inputs.append(f"[v{idx}][a{idx}]")

    filter_complex = "".join(filter_parts) + f"{''.join(concat_inputs)}concat=n={len(segments)}:v=1:a=1[outv][outa]"

    def run_ffmpeg(vcodec: str):
        cmd = [
            "ffmpeg", "-y", "-i", str(video_path),
            "-filter_complex", filter_complex,
            "-map", "[outv]", "-map", "[outa]",
            "-c:v", vcodec, "-c:a", "aac", "-b:a", "192k",
            "-movflags", "+faststart",
            str(output_path),
        ]
        return subprocess.run(cmd, capture_output=True, text=True)

    res = run_ffmpeg(encoder)
    if res.returncode != 0 and encoder != "libx264":
        print(f"[auto_cut] {encoder} failed, falling back to libx264...")
        res = run_ffmpeg("libx264")
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg failed:\n{res.stderr}")


def main():
    parser = argparse.ArgumentParser(description="Remove dead-air silences from raw video.")
    parser.add_argument("--input", type=Path, required=True, help="Input video file.")
    parser.add_argument("--output", type=Path, required=True, help="Output jump-cut video file.")
    parser.add_argument("--noise", type=float, default=-35.0, help="Silence threshold in dB (default -35).")
    parser.add_argument("--min-silence", type=float, default=0.45, help="Minimum silence duration in seconds.")
    parser.add_argument("--pad", type=float, default=0.08, help="Padding around speech in seconds.")
    parser.add_argument("--encoder", type=str, default=os.getenv("VIDEO_ENCODER", "h264_amf"))
    args = parser.parse_args()

    segments = detect_speech_segments(args.input, args.noise, args.min_silence, args.pad)
    print(f"[auto_cut] Keeping {len(segments)} speech segments.")
    cut_video(args.input, args.output, segments, args.encoder)
    print(f"[auto_cut] Saved jump-cut video to {args.output}")


if __name__ == "__main__":
    main()
