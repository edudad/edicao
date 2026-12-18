"""Create a persistent Gemini 3.8 Flash TTS replicated voice from reference + consent audio."""

import argparse
import base64
import json
import os
import subprocess
from pathlib import Path
from dotenv import load_dotenv
from google import genai

load_dotenv()


def to_24k_mono_wav(src: Path, dst: Path) -> Path:
    dst.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-i", str(src),
        "-ac", "1", "-ar", "24000", "-sample_fmt", "s16",
        str(dst),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg conversion failed for {src}:\n{res.stderr}")
    return dst


def main():
    parser = argparse.ArgumentParser(description="Replicate a speaker voice in Gemini 3.8 Flash TTS.")
    parser.add_argument("--source", type=Path, required=True, help="10-30s clean speech recording (any audio format).")
    parser.add_argument("--consent", type=Path, required=True, help="Consent phrase recording (any audio format).")
    parser.add_argument("--name", type=str, default="Comparadois Apresentador", help="Display name for the voice.")
    parser.add_argument("--out-json", type=Path, default=Path("assets/voice/my_voice.json"))
    args = parser.parse_args()

    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY não encontrada no .env.")

    work_dir = args.out_json.parent / "converted"
    src_wav = to_24k_mono_wav(args.source, work_dir / "source_24k.wav")
    con_wav = to_24k_mono_wav(args.consent, work_dir / "consent_24k.wav")

    source_b64 = base64.b64encode(src_wav.read_bytes()).decode("utf-8")
    consent_b64 = base64.b64encode(con_wav.read_bytes()).decode("utf-8")

    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})
    replicated = client.voices.create(
        store=True,
        voice={
            "model": "gemini-3.8-flash-tts",
            "type": "replicated",
            "display_name": args.name,
            "replicated": {
                "source_audio": {"mime_type": "audio/wav", "data": source_b64},
                "consent_audio": {"mime_type": "audio/wav", "data": consent_b64},
            },
        },
    )

    info = {
        "voice_id": replicated.id,
        "display_name": getattr(replicated, "display_name", args.name),
        "model": "gemini-3.8-flash-tts",
    }
    args.out_json.parent.mkdir(parents=True, exist_ok=True)
    args.out_json.write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(info, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
