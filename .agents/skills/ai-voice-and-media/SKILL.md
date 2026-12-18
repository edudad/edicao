---
name: ai-voice-and-media
description: >-
  Use this skill to generate the official Comparadois creator cloned voiceover via
  Google Gemini 3.8 Flash TTS (voice_jpe9hji9h37c — audio ONLY, never AI video),
  polish the creator's real recorded opening hook video, extract Whisper word timestamps,
  reuse the pre-rendered Comparadois CTA outro, or fetch royalty-free stock B-roll.
---

# Voz Oficial Clonada (Somente Áudio), Tratamento do Gancho Real e Mídia

## 1. Regra de Uso do Google AI Studio (SOMENTE ÁUDIO)
- **Proibido gerar vídeo IA no Google AI Studio** (não usar Gemini Omni / Veo).
- O Google AI Studio é usado **exclusivamente** para gerar a narração em áudio com a **voz clonada oficial do criador (`voice_jpe9hji9h37c`)**.

## 2. Locução Padrão Oficial — Voz Clonada (`voice_jpe9hji9h37c`)
Use `pipeline/gemini_tts.py` com a voz clonada oficial (`CUSTOM_VOICE_ID` no `.env`) já masterizada em `-14 LUFS` (**apenas para o desenvolvimento do comparativo** — o gancho vem do vídeo real gravado e o CTA vem da vinheta final reutilizável):

```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/gemini_tts.py `
  --file projects/<slug>/narration_body.txt `
  --out studio/public/<slug>/voice_body.mp3 `
  --voice voice_jpe9hji9h37c `
  --style "Young Brazilian male tech content creator recording a YouTube Short, energetic, casual, natural, engaging, upbeat pace"
```

- **Voz clonada oficial:** `voice_jpe9hji9h37c` (custo ~R\$ 0,10 por minuto de áudio).
- **Fallback 100% gratuito offline (`edge-tts`):**
  ```powershell
  & 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/voice_tts.py `
    --file projects/<slug>/narration_body.txt `
    --out studio/public/<slug>/voice_body.mp3 `
    --voice pt-BR-FranciscaNeural --rate "+14%" --pitch "+4Hz"
  ```

## 3. Tratamento do Vídeo Real do Gancho (FFmpeg Local — Custo Zero)
Para melhorar áudio e fluidez do vídeo gravado pelo criador (`footage/raw/<gancho>.mp4`):
- Cortar silêncio inicial/final e pausas longas.
- Aplicar leve aceleração (`~1.05x–1.08x`) para ritmo dinâmico de Shorts.
- Filtrar áudio: `highpass=f=85,afftdn=nf=-26,acompressor=threshold=-18dB:ratio=3:attack=5:release=60,loudnorm=I=-14:TP=-1.5:LRA=11`.
- Polir vídeo em 30fps: `eq=contrast=1.05:brightness=0.02:saturation=1.06`.

## 4. Vinheta Final Reutilizável (`assets/outros/outro_comparadois_9x16.mp4`)
- Já pré-renderizada com áudio clonado oficial genérico (*"Curtiu? Pra comparar qualquer produto rapidinho, entra lá no comparadois.com.br!"*) e legendas sincronizadas (`6,67s`, `1080x1920`, `30fps`), servindo para qualquer categoria do site.
- Para anexar ao final de qualquer novo Short sem gastar tokens extras:
  ```powershell
  & 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/concat_outro.py `
    projects/<slug>/work/main_body.mp4 `
    exports/<slug>_shorts_final.mp4
  ```

## 5. Extração Obrigatória de Timestamps (`faster-whisper` local)
Sempre rodar sobre o áudio concatenado (`voice_full.mp3`) para sincronizar legendas e animações no Remotion:
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/transcribe_subtitles.py `
  --input studio/public/<slug>/voice_full.mp3 `
  --ass-out studio/public/<slug>/voice_full.ass `
  --model small --language pt
```

## 6. Imagens e B-Roll Gratuito
- **Pexels gratuito:** `pipeline/fetch_broll.py --query "smartphone minimal" --orientation portrait --count 3`
- **yt-dlp:** `d:\Projetos\edicao\.venv\Scripts\yt-dlp.exe`
