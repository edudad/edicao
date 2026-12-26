---
name: video-production-pipeline
description: >-
  Use this skill to autonomously produce a complete Comparadois Shorts (9:16) or YouTube
  (16:9) video following the official Clean Vector standard: 100% full-screen animated
  vector hook (or optional 35/65 split-screen if the creator provides a real recorded
  hook video), transitioning to 65/35 (Comparadois site top / solid-color clean SVG
  vector B-rolls bottom) narrated ONLY via cloned voice (voice_jpe9hji9h37c, zero AI
  video generation), and automatically concatenated with the reusable Comparadois CTA outro.
---

# Pipeline Autônomo de Produção de Vídeo — Padrão Oficial Comparadois

Siga rigorosamente este fluxo padrão para todo novo Short (9:16):

## Passo 1: Escolher Pauta (Google Drive) / Extrair Dados Reais e Fotos do Site
- Se o usuário não enviar uma URL específica, consulte o arquivo `pautas_AAAA-MM-DD.md` mais recente na pasta **`pautas` do Google Drive** (`1Qtbp0tSntMYV6r4sVfbkvfNay-yX98wP`, fallback local `D:\Projetos\marketing\data\pautas\`) via `gdrive` CLI, priorizando maior Score, e verifique antes se o `<slug>` já não existe em `prontos_para_publicar/` ou no Drive.
Quando houver uma URL de `comparadois.com.br`:
1. Inspecione a página com o subagente `browser` para extrair nomes exatos, preços, diferença em reais/porcentagem, placar de atributos, nota de custo-benefício, tabela técnica (com vencedores `✓`), veredito (`Qual escolher?`) e URLs absolutas das fotos dos produtos.
2. Baixe as fotos reais em `studio/public/<slug>/`.

## Passo 2: Roteiro (100% Voz Clonada por Padrão — ou Gancho Gravado se o Usuário Enviar Vídeo)
Estruture o roteiro (~130–160 palavras, `40s–50s` para fechar em `< 59,5s` com a vinheta fixa, **sem escrever o CTA final do site**):
- **Bloco 1 — Gancho (`6s–10s`):** pergunta polêmica ou diferença real de preço/spec terminando com chamada rápida para o Comparadois. Por padrão é narrado pela voz clonada sobre B-roll vetorial 100% tela cheia (só pedir gravação em câmera se o usuário informar que quer gravar o gancho).
- **Bloco 2 — Desenvolvimento até o Veredito + Pergunta CTA (`28s–38s`):** linguagem jovem, despojada e conversacional em pt-BR, encerrando na nota de custo-benefício / veredito + pergunta aberta para comentários (*"Qual dos dois você levava?"*), pois a vinheta final reutilizável entra logo em seguida.
- **Proibido usar clichês de IA:** *brutal, insano, revolucionário, game-changer, mergulhe, descubra o segredo*.

## Passo 3: Gerar Áudio Clonado (ZERO Vídeo IA) + Tratar Vídeo Real (somente se enviado)
- **Regra absoluta:** **Nunca gerar vídeo no Google AI Studio** — usar a API do AI Studio **somente para áudio TTS**.
1. **Padrão Principal (100% Voz Clonada `voice_jpe9hji9h37c`):**
   ```powershell
   & 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/gemini_tts.py `
     --file projects/<slug>/narration_full.txt `
     --out studio/public/<slug>/voice_raw.mp3 `
     --voice voice_jpe9hji9h37c `
     --style "Young Brazilian male tech content creator recording a YouTube Short, energetic, casual, natural, upbeat pace"
   ```
   Ajustar pausas/ritmo com FFmpeg (`silenceremove` + leve `atempo` se necessário + `loudnorm=-14 LUFS`) para que `áudio + 6,67s outro` fique entre `40s` e `58s` (`< 59,5s`).
2. **Opcional — Somente se o usuário informar um vídeo gravado para o gancho (`footage/raw/<gancho>.mp4`):**
   - **Trava anti-corte obrigatória:** rodar `faster-whisper` + `silencedetect` no clipe bruto antes de cortar, removendo sobras/repetições mas preservando **no mínimo `0,35s–0,45s` de respiro após a última sílaba falada** + `afade=t=out` de `0,15s` na ponta para que a última palavra nunca corte na transição para o áudio clonado.
   - Ajustar leve aceleração (`~1.05x–1.08x`), tratar áudio (`highpass=f=85, afftdn=nf=-26, acompressor, loudnorm=-14 LUFS`) e cor (`eq`), salvando em `studio/public/<slug>/real_hook.mp4` (`30fps`).

## Passo 4: Concatenar Áudio do Corpo + Extrair Timestamps (Whisper Local)
Concatene o áudio tratado do gancho real + `voice_body.mp3` em `studio/public/<slug>/voice_full.mp3` e extraia os timestamps exatos palavra por palavra (corrigindo eventuais quebras de nome como `Comparadois`):
```powershell
& 'd:\Projetos\edicao\.venv\Scripts\python.exe' pipeline/transcribe_subtitles.py `
  --input studio/public/<slug>/voice_full.mp3 `
  --ass-out studio/public/<slug>/voice_full.ass `
  --model small --language pt
```

## Passo 5: Montar e Renderizar no Remotion (100% Vetorial Clean → 65/35 Site + B-Rolls Vetoriais)
1. **Abertura (`0s` até o fim do gancho):**
   - **Padrão (sem vídeo gravado):** **100% tela cheia** com **B-roll vetorial clean** em SVG animado nas cores sólidas do site (`#0b4a94`, `#0071e3`, `#edf3fc`, `#ffffff`, `#1d9b4a`, `#ff7a1a`) e legendas na zona segura (`y = 1480`).
   - **Opcional (se houver vídeo gravado):** Split-Screen `35%` topo (B-roll vetorial clean) / `65%` base (vídeo real tratado), legendas em `y = 684`.
2. **Desenvolvimento (após o gancho até o veredito) — Split-Screen 65% / 35%:**
   - Transição suave para **Site `comparadois.com.br` em cima (`65%`)** + **B-rolls 100% vetoriais clean em SVG animado embaixo (`35%`)**, cores sólidas sem imagens rasterizadas de fundo, narrado pela voz clonada, com legendas na divisória (`y = 1240`).
   - **Reaproveitar B-rolls prontos:** priorize reutilizar o componente paramétrico `ShortsCompareVector.tsx` (e os B-rolls vetoriais já criados) em vez de criar B-rolls do zero a cada vídeo; crie novos desenhos apenas quando o tema precisar.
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
Confira duração (`< 59,5s`, ideal `35s–58s`), resolução (`1080x1920`), Safe Zones (`15%` topo / `22%` base / `12%` direita) e streams (`h264` + `aac` 48 kHz) com `ffprobe`, e valide frames críticos.
- Entregue o vídeo em `exports/` para revisão do usuário.
- **Após aprovação do usuário (Entrega Atômica Local + Google Drive — Agência 24/7):**
  - **NUNCA** grave ou envie arquivos parciais/incompletos.
  - Monte e valide o pacote completo primeiro em `em_producao/<slug>/` (`<slug>` minúsculo com hífens, sem acentos):
    1. `video_shorts_<slug>.mp4` (movido de `exports/`, `< 59,5s`);
    2. `instagram_post.png` (`1080×1350`, 4:5 via **`FeedV04System.tsx`** — **Padrão Oficial V04 Dark Tech Showroom**, fundo `#090f1a`, rodapé unificado `[Logo] comparadois.com.br` sem texto "ComparaDois ·", área central `1080×1080` legível, `< 5 MB`), escolhendo automaticamente o melhor estilo V04 para o contexto do post:
       - `vs-showroom` (2 banners showroom empilhados + divisória central com logo; `photoMode: 'cover'` para carros/cenário ou `'studio'` para celulares/notebooks) para comparativos diretos;
       - `alert-compare` / `alert-single` (Alerta Showroom com pílula laranja `#ff7a1a`) para ganchos de atenção/preço alto/diferença forte de valor ou dicas/tutoriais;
       - `pros-cons` (Infográfico Prós e Contras Showroom) para review sincero de produto único;
    3. `publicacao_redes.md` no formato exato do parser da agência (blocos ```` ```text ````, link limpo do `comparadois.com.br` sem UTM/encurtador, título YouTube Shorts `<= 70` chars com `#shorts`, copys para TikTok, YouTube Shorts, Instagram e opcionalmente Facebook).
  - Só quando os 3 arquivos estiverem 100% prontos e validados:
    1. Mova a pasta inteira atomicamente para `prontos_para_publicar/<slug>/`.
    2. Faça o upload da subpasta `<slug>/` completa para **`produtos_para_publicar` no Google Drive** (`1yc2SXiNKkXACMr_5xr5LQ98XTISEonVz`) via `gdrive` CLI para que a agência 24/7 publique automaticamente nas 4 redes.
