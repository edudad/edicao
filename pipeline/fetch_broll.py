"""Fetch free royalty-free B-roll videos from Pexels API."""

import argparse
import os
from pathlib import Path
import requests
from dotenv import load_dotenv

load_dotenv()


def search_pexels(query: str, orientation: str, count: int, out_dir: Path):
    api_key = os.getenv("PEXELS_API_KEY")
    if not api_key:
        raise RuntimeError(
            "PEXELS_API_KEY não configurada no .env. "
            "Crie uma chave gratuita em https://www.pexels.com/api/"
        )

    url = "https://api.pexels.com/videos/search"
    headers = {"Authorization": api_key}
    params = {"query": query, "orientation": orientation, "per_page": count}
    resp = requests.get(url, headers=headers, params=params, timeout=30)
    resp.raise_for_status()
    videos = resp.json().get("videos", [])

    out_dir.mkdir(parents=True, exist_ok=True)
    downloaded = []
    for idx, v in enumerate(videos, start=1):
        files = sorted(v.get("video_files", []), key=lambda f: f.get("width", 0), reverse=True)
        hd = next((f for f in files if f.get("width", 0) <= 1920), files[0] if files else None)
        if not hd:
            continue
        target = out_dir / f"{query.replace(' ', '_')}_{idx}.mp4"
        with requests.get(hd["link"], stream=True, timeout=60) as r:
            r.raise_for_status()
            with target.open("wb") as fp:
                for chunk in r.iter_content(chunk_size=1024 * 256):
                    fp.write(chunk)
        downloaded.append(str(target))
        print(f"[broll] Downloaded {target.name}")
    return downloaded


def main():
    parser = argparse.ArgumentParser(description="Download free stock B-roll from Pexels.")
    parser.add_argument("--query", required=True, help="Search query (English works best, e.g. 'smartphone minimal').")
    parser.add_argument("--orientation", default="landscape", choices=["landscape", "portrait", "square"])
    parser.add_argument("--count", type=int, default=3)
    parser.add_argument("--out-dir", type=Path, default=Path("footage/broll"))
    args = parser.parse_args()
    search_pexels(args.query, args.orientation, args.count, args.out_dir)


if __name__ == "__main__":
    main()
