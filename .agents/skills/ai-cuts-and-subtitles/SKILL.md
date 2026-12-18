---
name: ai-cuts-and-subtitles
description: >-
  Use this skill when editing raw recorded footage: automatically removing dead-air
  silences (jump-cuts), transcribing speech locally with faster-whisper, and burning
  Comparadois-styled animated captions into 16:9 or 9:16 videos.
---

# Cortes Automáticos e Legendas Inteligentes

## 1. Remoção Automática de Silêncios (Jump-Cut)
Remove pausas mortas com aceleração AMD (`h264_amf`, fallback automático para `libx264`):
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/auto_cut.py `
  --input footage/raw/video.mp4 `
  --output projects/<slug>/work/cut.mp4 `
  --noise -35 --min-silence 0.45 --pad 0.08
```

## 2. Análise Editorial com Gemini (Opcional)
Para receber um roteiro de corte (timestamps de ganchos, erros e momentos de B-roll):
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/gemini_director.py analyze `
  --video projects/<slug>/work/cut.mp4 `
  --out projects/<slug>/edit_sheet.md
```

## 3. Transcrição Local e Legendas Animadas Comparadois
Gera `.words.json`, `.ass` (fonte `Inter` Bold, destaque palavra-a-palavra em `#0a84ff`) e opcionalmente queima no vídeo:
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/transcribe_subtitles.py `
  --input projects/<slug>/work/cut.mp4 `
  --ass-out projects/<slug>/work/captions.ass `
  --burn-out exports/<slug>_final.mp4 `
  --width 1920 --height 1080
```
Para vídeos verticais (Reels/Shorts/TikTok), use `--width 1080 --height 1920`.
