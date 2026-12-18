# Estúdio de Edição de Vídeo Autônoma — Comparadois

Projeto configurado para produção e edição autônoma de vídeos curtos (Shorts/Reels/TikTok 9:16) e YouTube (16:9) seguindo a identidade visual oficial de **[comparadois.com.br](https://www.comparadois.com.br)**.

## Padrão Oficial de Produção (Shorts 9:16)
1. **Abertura / Gancho (`35% / 65%`):** B-roll animado ilustrando a pergunta gancho no topo (`35%`) + **vídeo real gravado pelo criador** embaixo (`65%`), tratado automaticamente com FFmpeg (corte de silêncios, ritmo dinâmico, redução de ruído e `-14 LUFS`).
2. **Desenvolvimento (`65% / 35%`):** Transição suave invertendo para a navegação simulada no **Comparadois** no topo (`65%`) + **B-rolls contextuais** embaixo (`35%`), narrado exclusivamente pela **voz clonada no Google Gemini 3.8 Flash TTS** (sem geração de vídeo por IA).
3. **Encerramento Reutilizável (`6,67s`):** Junção automática com a vinheta final fixa pré-renderizada ([assets/outros/outro_comparadois_9x16.mp4](assets/outros/outro_comparadois_9x16.mp4)) via `pipeline/concat_outro.py`, economizando tokens e tempo em cada novo vídeo.

## Stack Instalada
- **Motor de Vídeo:** FFmpeg 9.1 (com aceleração AMD `h264_amf` / fallback `libx264`)
- **Motion Graphics Programático:** Remotion 4 (React + TypeScript + `@remotion/google-fonts/Inter`) em `studio/`
- **Áudio / Voz Clonada:** Google Gemini 3.8 Flash TTS (`google-genai`, usado apenas para áudio) + fallback gratuito offline `edge-tts`
- **Transcrição & Legendas Locais:** `faster-whisper` (timestamps palavra por palavra) + legendas dinâmicas no estilo Comparadois
- **Edição & Mídia Python:** `moviepy`, `pillow`, `pydub`, `yt-dlp`

## Estrutura de Pastas
- `.agents/` — Regras (`rules/`) e Skills (`skills/`) do Antigravity para produção autônoma
- `brand/` — Tokens de cor/tipografia (`theme.json`) e guia visual (`brand_guide.md`) de `comparadois.com.br`
- `pipeline/` — Scripts CLI de produção (`gemini_tts.py`, `concat_outro.py`, `transcribe_subtitles.py`, `auto_cut.py`, `clone_voice.py`, `denoise_voice.py`, `fetch_broll.py`, `render_project.py`)
- `studio/` — Estúdio Remotion (`OutroComparadois9x16`, `ShortsIphone17RealFinal`, etc.)
- `assets/outros/` — Vinheta final oficial reutilizável (`outro_comparadois_9x16.mp4`)
- `projects/` — Roteiros e metadados de cada comparativo
- `footage/` e `exports/` — Pastas locais para brutos e vídeos renderizados (ignorados no Git)

## Como Configurar em Outra Máquina
1. Clone o repositório e copie `.env.example` para `.env`, preenchendo `GEMINI_API_KEY` e `CUSTOM_VOICE_ID`.
2. Crie o ambiente Python e instale as dependências:
   ```powershell
   python -m venv .venv
   & '.\.venv\Scripts\python.exe' -m pip install -r requirements.txt
   ```
3. Instale as dependências do Remotion Studio:
   ```powershell
   Set-Location studio
   npm install
   ```
4. Junte qualquer novo Short renderizado com a vinheta final oficial:
   ```powershell
   & '.\.venv\Scripts\python.exe' pipeline/concat_outro.py projects/<slug>/work/main_body.mp4 exports/<slug>_shorts_final.mp4
   ```
