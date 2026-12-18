"""Generate free neural Brazilian Portuguese voiceovers with word-level timestamps using edge-tts."""

import argparse
import asyncio
import json
import os
from pathlib import Path
from dotenv import load_dotenv
import edge_tts

load_dotenv()

DEFAULT_VOICE = os.getenv("TTS_VOICE", "pt-BR-AntonioNeural")


async def synthesize(text: str, output_mp3: Path, voice: str, rate: str, pitch: str) -> dict:
    output_mp3.parent.mkdir(parents=True, exist_ok=True)
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch, boundary="WordBoundary")
    words = []
    audio_chunks = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_s = chunk["offset"] / 10_000_000
            dur_s = chunk["duration"] / 10_000_000
            words.append({
                "word": chunk["text"],
                "start": round(start_s, 3),
                "end": round(start_s + dur_s, 3),
            })

    output_mp3.write_bytes(bytes(audio_chunks))
    meta_path = output_mp3.with_suffix(".words.json")
    meta_path.write_text(json.dumps({"voice": voice, "words": words}, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"audio": str(output_mp3), "words_json": str(meta_path), "word_count": len(words)}


def main():
    parser = argparse.ArgumentParser(description="Generate pt-BR neural TTS narration with timestamps.")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--text", type=str, help="Narration text to synthesize.")
    group.add_argument("--file", type=Path, help="UTF-8 text file containing narration.")
    parser.add_argument("--out", type=Path, required=True, help="Output .mp3 path.")
    parser.add_argument("--voice", type=str, default=DEFAULT_VOICE, help="Edge TTS voice name.")
    parser.add_argument("--rate", type=str, default="+4%", help="Speech rate (e.g. +0%, +8%, -5%).")
    parser.add_argument("--pitch", type=str, default="+0Hz", help="Voice pitch adjustment.")
    args = parser.parse_args()

    text = args.text if args.text else args.file.read_text(encoding="utf-8").strip()
    result = asyncio.run(synthesize(text, args.out, args.voice, args.rate, args.pitch))
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
