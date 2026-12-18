"""Google Gemini AI Director: scriptwriting, comparison props generation, video analysis, and Imagen B-roll."""

import argparse
import json
import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()


def get_client() -> genai.Client:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError(
            "GEMINI_API_KEY não configurada no arquivo .env. "
            "Obtenha sua chave em https://aistudio.google.com/apikey"
        )
    return genai.Client(api_key=api_key)


def generate_comparison_script(product_a: str, product_b: str, category: str, out_json: Path):
    client = get_client()
    prompt = f"""
Você é o diretor editorial e roteirista oficial do canal Comparadois (comparadois.com.br).
Tom de voz: direto, objetivo, prático, analítico e claro em Português do Brasil (pt-BR).

Crie um roteiro curto de comparação (30 a 45 segundos) e os dados estruturados em JSON para:
- Produto A: {product_a}
- Produto B: {product_b}
- Categoria: {category}

Retorne APENAS um JSON válido seguindo exatamente esta estrutura:
{{
  "category": "{category}",
  "eyebrow": "COMPARAÇÕES EM ALTA",
  "productA": "{product_a}",
  "productB": "{product_b}",
  "subtitle": "Frase curta e direta de 1 linha resumindo o confronto.",
  "specs": [
    {{"label": "Critério 1", "valueA": "Dado curto A", "valueB": "Dado curto B", "winner": "A ou B ou tie"}},
    {{"label": "Critério 2", "valueA": "Dado curto A", "valueB": "Dado curto B", "winner": "A ou B ou tie"}},
    {{"label": "Critério 3", "valueA": "Dado curto A", "valueB": "Dado curto B", "winner": "A ou B ou tie"}},
    {{"label": "Critério 4", "valueA": "Dado curto A", "valueB": "Dado curto B", "winner": "A ou B ou tie"}}
  ],
  "verdictTitle": "Qual escolher?",
  "verdictText": "Veredito objetivo em até 2 frases curtas.",
  "ctaUrl": "comparadois.com.br",
  "narration": "Texto completo de locução em pt-BR, natural, dinâmico, sem marcações de palco, pronto para TTS."
}}
"""
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(response_mime_type="application/json"),
    )
    data = json.loads(response.text)
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[gemini_director] Comparison script saved to {out_json}")


def analyze_video(video_path: Path, out_md: Path):
    client = get_client()
    print(f"[gemini_director] Uploading {video_path.name} to Gemini Files API...")
    video_file = client.files.upload(file=str(video_path))
    prompt = (
        "Analise este vídeo como editor profissional do canal Comparadois. "
        "Liste em pt-BR com timestamps (MM:SS): "
        "1) Melhores trechos para gancho (hook) dos primeiros 3 segundos; "
        "2) Trechos repetitivos ou erros para cortar; "
        "3) Momentos ideais para inserir cards comparativos (Produto A vs B) e B-roll; "
        "4) Sugestão de título e thumbnail."
    )
    response = client.models.generate_content(model="gemini-2.5-flash", contents=[video_file, prompt])
    out_md.parent.mkdir(parents=True, exist_ok=True)
    out_md.write_text(response.text, encoding="utf-8")
    print(f"[gemini_director] Video edit sheet saved to {out_md}")


def generate_image(prompt: str, out_png: Path, aspect_ratio: str = "16:9"):
    client = get_client()
    result = client.models.generate_images(
        model="imagen-3.0-generate-002",
        prompt=f"{prompt}. Clean Apple-inspired product studio lighting, minimalist soft light gray/blue aesthetic, crisp sharp focus, no text.",
        config=types.GenerateImagesConfig(number_of_images=1, aspect_ratio=aspect_ratio),
    )
    out_png.parent.mkdir(parents=True, exist_ok=True)
    result.generated_images[0].image.save(str(out_png))
    print(f"[gemini_director] Generated B-roll image at {out_png}")


def main():
    parser = argparse.ArgumentParser(description="Google Gemini AI Director for Comparadois videos.")
    sub = parser.add_subparsers(dest="command", required=True)

    p_script = sub.add_parser("script", help="Generate comparison JSON + narration.")
    p_script.add_argument("--a", required=True, help="Product A")
    p_script.add_argument("--b", required=True, help="Product B")
    p_script.add_argument("--category", default="Tecnologia")
    p_script.add_argument("--out", type=Path, required=True)

    p_analyze = sub.add_parser("analyze", help="Analyze raw video and output an edit decision sheet.")
    p_analyze.add_argument("--video", type=Path, required=True)
    p_analyze.add_argument("--out", type=Path, required=True)

    p_img = sub.add_parser("image", help="Generate B-roll/thumbnail image with Google Imagen.")
    p_img.add_argument("--prompt", required=True)
    p_img.add_argument("--out", type=Path, required=True)
    p_img.add_argument("--aspect", default="16:9", choices=["16:9", "9:16", "1:1"])

    args = parser.parse_args()
    if args.command == "script":
        generate_comparison_script(args.a, args.b, args.category, args.out)
    elif args.command == "analyze":
        analyze_video(args.video, args.out)
    elif args.command == "image":
        generate_image(args.prompt, args.out, args.aspect)


if __name__ == "__main__":
    main()
