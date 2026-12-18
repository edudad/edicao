---
name: video-production-pipeline
description: >-
  Use this skill to autonomously produce a complete Comparadois Shorts (9:16) or YouTube
  (16:9) video following the official standard: creator's real recorded hook in 35/65
  split-screen (B-roll top / real video bottom), flipping to 65/35 (Comparadois site top /
  contextual B-rolls bottom) narrated ONLY via cloned voice (voice_jpe9hji9h37c, zero AI
  video generation), and automatically concatenated with the reusable Comparadois CTA outro.
---

# Pipeline Autônomo de Produção de Vídeo — Padrão Oficial Comparadois

Siga rigorosamente este fluxo padrão para todo novo Short (9:16):

## Passo 1: Extrair Dados Reais e Fotos do Site
Quando o usuário enviar uma URL de `comparadois.com.br`:
1. Inspecione a página com o subagente `browser` para extrair nomes exatos, preços, diferença em reais/porcentagem, placar de atributos, nota de custo-benefício, tabela técnica (com vencedores `✓`), veredito (`Qual escolher?`) e URLs absolutas das fotos dos produtos.
2. Baixe as fotos reais em `studio/public/<slug>/`.

## Passo 2: Roteiro (Gancho para Gravação Real + Corpo para Voz Clonada)
Divida o roteiro em **2 blocos** (**sem escrever o CTA final**, pois a vinheta final fixa já cobre o convite ao site):
- **Bloco 1 — Gancho (`6s–10s`, enviado ao criador para gravar em vídeo real):** pergunta polêmica ou provocativa real (ex.: diferença de preço vs recurso igual) terminando com chamada rápida para o comparativo (*"Bora tirar a prova aqui no Comparadois!"*).
- **Bloco 2 — Desenvolvimento até o Veredito (`25s–32s`, narrado pela voz clonada `voice_jpe9hji9h37c`):** linguagem jovem, despojada e conversacional em pt-BR, encerrando na nota de custo-benefício / veredito (pois a vinheta final reutilizável entra logo em seguida).
- **Proibido usar clichês de IA:** *brutal, insano, revolucionário, game-changer, mergulhe, descubra o segredo*.

## Passo 3: Editar Vídeo Real do Gancho + Gerar Áudio Clonado (ZERO Vídeo IA)
- **Regra absoluta:** **Nunca gerar vídeo no Google AI Studio** — usar a API do AI Studio **somente para áudio TTS**.
1. **Tratamento do Gancho Gravado (`footage/raw/<gancho>.mp4`):**
   - **Trava anti-corte obrigatória:** rodar `faster-whisper` + `silencedetect` no clipe bruto antes de cortar, removendo sobras/repetições mas preservando **no mínimo `0,35s–0,45s` de respiro após a última sílaba falada** + `afade=t=out` de `0,15s` na ponta para que a última palavra nunca corte na transição para o áudio clonado.
   - Ajustar leve aceleração (`~1.05x–1.08x`) para ritmo de Shorts, tratar áudio (`highpass=f=85, afftdn=nf=-26, acompressor, loudnorm=I=-14:TP=-1.5:LRA=11`) e cor (`eq=contrast=1.05:brightness=0.02:saturation=1.06`), salvando em `studio/public/<slug>/real_hook.mp4` (`30fps`).
2. **Narração do Corpo (Voz Clonada Oficial `voice_jpe9hji9h37c` — somente Bloco 2):**
   ```powershell
   & 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/gemini_tts.py `
     --file projects/<slug>/narration_body.txt `
     --out studio/public/<slug>/voice_body.mp3 `
     --voice voice_jpe9hji9h37c `
     --style "Young Brazilian male tech content creator recording a YouTube Short, energetic, casual, natural, upbeat pace"
   ```

## Passo 4: Concatenar Áudio do Corpo + Extrair Timestamps (Whisper Local)
Concatene o áudio tratado do gancho real + `voice_body.mp3` em `studio/public/<slug>/voice_full.mp3` e extraia os timestamps exatos palavra por palavra (corrigindo eventuais quebras de nome como `Comparadois`):
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/transcribe_subtitles.py `
  --input studio/public/<slug>/voice_full.mp3 `
  --ass-out studio/public/<slug>/voice_full.ass `
  --model small --language pt
```

## Passo 5: Montar e Renderizar no Remotion (35/65 no Gancho → 65/35 Site + B-Rolls)
1. **Abertura (`0s` até o fim do gancho real) — Split-Screen 35% / 65%:**
   - **Topo (`35%`):** B-roll animado ilustrando a pergunta gancho.
   - **Base (`65%`):** vídeo real gravado e tratado do criador (tamanho fixo).
   - **Legendas:** na divisória (`y = 684`).
2. **Desenvolvimento (após o gancho até o veredito) — Split-Screen 65% / 35%:**
   - Transição suave invertendo para **Site `comparadois.com.br` em cima (`65%`)** + **B-rolls contextuais embaixo (`35%`)** ilustrando cada ponto falado, narrado pela voz clonada, com legendas na divisória (`y = 1240`).
3. Renderize o vídeo principal (sem CTA final) para `projects/<slug>/work/main_body.mp4`:
   ```powershell
   Set-Location 'd:\Projetos\edicao\studio'
   npx remotion render src/index.ts <CompositionId> 'd:\Projetos\edicao\projects\<slug>\work\main_body.mp4' --timeout=60000 --concurrency=4
   ```

## Passo 6: Juntar com a Vinheta Final Reutilizável + Validação
Junte o vídeo principal com a vinheta fixa oficial (`assets/outros/outro_comparadois_9x16.mp4`) sem gastar tokens nem re-renderizar o CTA:
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/concat_outro.py `
  projects/<slug>/work/main_body.mp4 `
  exports/<slug>_shorts_final.mp4
```
Confira duração, resolução (`1080x1920`) e streams (`h264` + `aac`) com `ffprobe` e valide frames críticos.
- Entregue o vídeo em `exports/` para revisão do usuário.
- **Após aprovação do usuário (Pacote Completo de Publicação):** crie `prontos_para_publicar/<slug>/` contendo:
  1. `video_shorts_<slug>.mp4` (movido de `exports/`);
  2. `instagram_post.png` (`1080×1350`, 4:5 no padrão Comparadois renderizado via `npx remotion still` usando `InstagramPostCard`);
  3. `publicacao_redes.md` com título, descrição/legenda pronta para copiar e hashtags otimizadas para **TikTok**, **YouTube Shorts** e **Instagram (Reels e Feed)**.
