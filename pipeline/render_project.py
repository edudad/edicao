"""Master autonomous renderer: turns a Comparadois project.json into final YouTube (16:9) and/or Shorts (9:16) MP4."""

import argparse
import asyncio
import json
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
STUDIO_DIR = ROOT_DIR / "studio"
EXPORTS_DIR = ROOT_DIR / "exports"

sys.path.insert(0, str(ROOT_DIR / "pipeline"))
from voice_tts import synthesize, DEFAULT_VOICE  # noqa: E402


def mix_audio(video_in: Path, voice_mp3: Path, output_mp4: Path, bg_music: Path | None = None):
    output_mp4.parent.mkdir(parents=True, exist_ok=True)
    if bg_music and bg_music.exists():
        cmd = [
            "ffmpeg", "-y",
            "-i", str(video_in),
            "-i", str(voice_mp3),
            "-stream_loop", "-1", "-i", str(bg_music),
            "-filter_complex",
            "[2:a]volume=0.14[bg];[1:a]volume=1.0[vo];[vo][bg]amix=inputs=2:duration=first:dropout_transition=2[aout]",
            "-map", "0:v", "-map", "[aout]",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
            "-shortest", "-movflags", "+faststart",
            str(output_mp4),
        ]
    else:
        cmd = [
            "ffmpeg", "-y",
            "-i", str(video_in),
            "-i", str(voice_mp3),
            "-map", "0:v", "-map", "1:a",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
            "-shortest", "-movflags", "+faststart",
            str(output_mp4),
        ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg audio mix failed:\n{res.stderr}")


def render_remotion(composition_id: str, props_path: Path, out_mp4: Path):
    out_mp4 = out_mp4.resolve()
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    npx_cmd = "npx.cmd" if sys.platform == "win32" else "npx"
    cmd = [
        npx_cmd, "remotion", "render",
        "src/index.ts", composition_id, str(out_mp4),
        f"--props={props_path.resolve()}",
    ]
    print(f"[render] Running Remotion ({composition_id}) -> {out_mp4.name}")
    res = subprocess.run(cmd, cwd=str(STUDIO_DIR))
    if res.returncode != 0:
        raise RuntimeError(f"Remotion render failed for {composition_id}")


def main():
    parser = argparse.ArgumentParser(description="Autonomous Comparadois video renderer.")
    parser.add_argument("--project", type=Path, required=True, help="Path to project.json")
    parser.add_argument("--format", choices=["youtube", "shorts", "both"], default="youtube")
    parser.add_argument("--voice", type=str, default=DEFAULT_VOICE)
    parser.add_argument("--music", type=Path, default=None, help="Optional background music file.")
    parser.add_argument("--no-tts", action="store_true", help="Skip TTS voiceover generation.")
    args = parser.parse_args()

    project_path = args.project.resolve()
    project_data = json.loads(project_path.read_text(encoding="utf-8"))
    slug = project_path.parent.name if project_path.parent.name != "_template" else "comparadois_demo"
    work_dir = (project_path.parent / "work").resolve()
    work_dir.mkdir(parents=True, exist_ok=True)

    voice_mp3 = None
    narration = project_data.get("narration", "").strip()
    if narration and not args.no_tts:
        voice_mp3 = work_dir / f"{slug}_voice.mp3"
        print(f"[render] Generating pt-BR voiceover ({args.voice})...")
        asyncio.run(synthesize(narration, voice_mp3, args.voice, "+4%", "+0Hz"))

    formats = ["youtube", "shorts"] if args.format == "both" else [args.format]
    for fmt in formats:
        comp_id = "ComparisonYoutube" if fmt == "youtube" else "ComparisonShorts"
        raw_out = work_dir / f"{slug}_{fmt}_silent.mp4"
        final_out = EXPORTS_DIR / f"{slug}_{fmt}.mp4"
        render_remotion(comp_id, args.project, raw_out if voice_mp3 else final_out)
        if voice_mp3:
            mix_audio(raw_out, voice_mp3, final_out, args.music)
        print(f"[render] DONE: {final_out}")


if __name__ == "__main__":
    main()
