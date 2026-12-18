"""Generate expressive Brazilian Portuguese voiceovers using Google Gemini 3.8 Flash TTS."""

import argparse
import base64
import json
import os
import subprocess
from pathlib import Path
from dotenv import load_dotenv
from google import genai

load_dotenv()

DEFAULT_STYLE = (
    "Young Brazilian female tech content creator recording a YouTube Short / Reels, "
    "energetic, casual, natural, engaging, upbeat pace, authentic Brazilian Portuguese accent"
)


def generate_gemini_tts(
    text: str,
    out_mp3: Path,
    voice: str = "Leda",
    style: str = DEFAULT_STYLE,
    model: str = "gemini-3.8-flash-tts",
) -> dict:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY não configurada no .env.")

    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})
    interaction = client.interactions.create(
        model=model,
        input=[{
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": text,
                "annotations": [{
                    "type": "speech_metadata",
                    "style": style,
                }],
            }],
        }],
        response_format={"type": "audio"},
        generation_config={
            "speech_config": [
                {"voice": voice, "language": "pt-BR"},
            ]
        },
    )

    audio_b64 = interaction.output_audio.data
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    raw_wav = out_mp3.with_suffix(".raw.wav")
    raw_wav.write_bytes(base64.b64decode(audio_b64))

    # Convert to polished broadcast-loudness MP3 (-14 LUFS, natural crisp v2 voice)
    cmd = [
        "ffmpeg", "-y", "-i", str(raw_wav),
        "-af", "highpass=f=85,acompressor=threshold=-18dB:ratio=2.8:attack=5:release=60,loudnorm=I=-14:TP=-1.5:LRA=7",
        "-c:a", "libmp3lame", "-b:a", "192k",
        str(out_mp3),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg convert failed:\n{res.stderr}")

    dur = float(
        subprocess.check_output(
            [
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1", str(out_mp3),
            ],
            text=True,
        ).strip()
    )
    return {
        "model": model,
        "voice": voice,
        "audio": str(out_mp3),
        "raw_wav": str(raw_wav),
        "duration": round(dur, 3),
    }


def main():
    parser = argparse.ArgumentParser(description="Generate expressive voiceover with Gemini 3.8 Flash TTS.")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--text", type=str)
    group.add_argument("--file", type=Path)
    parser.add_argument("--out", type=Path, required=True, help="Output .mp3 path.")
    parser.add_argument("--voice", type=str, default="Leda", help="Gemini TTS voice (e.g., Leda, Zephyr, Aoede, Kore, Puck).")
    parser.add_argument("--style", type=str, default=DEFAULT_STYLE, help="Acting/style direction prompt.")
    parser.add_argument("--model", type=str, default="gemini-3.8-flash-tts")
    args = parser.parse_args()

    text = args.text if args.text else args.file.read_text(encoding="utf-8").strip()
    result = generate_gemini_tts(text, args.out, args.voice, args.style, args.model)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
