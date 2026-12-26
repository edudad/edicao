---
name: remotion-motion-graphics
description: >-
  Use this skill to create, customize, preview, or render programmatic React/Remotion
  motion graphics following the official Comparadois Shorts 9:16 Clean Vector standard:
  100% full-screen animated SVG vector hook (or optional 35/65 if creator supplies a real
  recorded hook video), transitioning to 65/35 (Comparadois site top 65% / clean flat
  solid-color SVG vector B-rolls bottom 35%) with Whisper-synced captions, plus the
  reusable CTA outro and 4:5 Instagram post compositions.
---

# Estúdio de Motion Graphics (Remotion) — Padrão Oficial Comparadois

O estúdio fica em `d:\Projetos\edicao\studio` e importa automaticamente os tokens de `brand/theme.json`.

## Layout Padrão Oficial de Shorts 9:16 (`1080x1920`, 30fps) — Estética Vetorial Clean (Reutilizável)
**Regra de Reaproveitamento:** Para comparativos lado a lado, **reutilize diretamente o componente paramétrico [ShortsCompareVector.tsx](../../../studio/src/ShortsCompareVector.tsx)** passando apenas os dados reais via `defaultProps` em `Root.tsx` — reaproveitando todos os B-rolls vetoriais prontos (gancho 100% vetorial, barras de preço, chip/CPU, câmera+bateria, tela/destaques e medalha de custo-benefício). Só crie novos B-rolls vetoriais quando um tema/categoria inédita (ex.: TV, notebook, fone) exigir ilustrações novas. (Use [ShortsIphone17RealFinal.tsx](../../../studio/src/ShortsIphone17RealFinal.tsx) somente quando o usuário enviar vídeo gravado para o gancho.)

1. **Abertura / Gancho (`0s` até o fim do gancho):**
   - **Padrão Principal (100% Tela Cheia Vetorial Clean):** ilustração SVG animada minimalista em cores sólidas da paleta Comparadois (`#0b4a94`, `#0071e3`, `#edf3fc`, `#ffffff`, `#1d9b4a`, `#ff7a1a`, `#181b22` — **sem fotos de fundo / imagens rasterizadas**), apresentando a chamada de interesse com legendas na zona segura (`top: 1480px`).
   - **Modo Opcional (se o usuário enviar vídeo real para o gancho):** Split-Screen `35%` topo (`634px`, B-roll vetorial clean) + `65%` base (`1190px`, `OffthreadVideo` do vídeo gravado tratado), legendas na divisória (`top: 684px`).
2. **Desenvolvimento (após o gancho até o veredito — Proporção 65% / 35%):**
   - Transição suave (`0,45s`, `Easing.inOut(Easing.cubic)`) para:
     - **Topo (`65%`, `height: 1190px`):** Navegação interativa completa no site `comparadois.com.br` (`🔒 comparadois.com.br/...`, header `vs Comparadois`, cards de preço `MENOR PREÇO`, placar azul `#0071e3` vs laranja `#ff7a1a`, tabela técnica com `✓` verde `#eaf8ef`/`#0f5a2a`, nota de custo-benefício e veredito `Qual escolher?`).
     - **Base (`35%`, `height: 634px`):** **B-rolls 100% vetoriais clean em SVG animado** com cores sólidas da paleta do site (ex.: barras de preço + carteira vetorial, chip/CPU vetorial, módulo de lentes + bateria preenchendo, tela vetorial, troféu/medalha de nota) — **zero imagens/fotos de fundo**.
   - **Áudio:** Voz clonada oficial (`voice_jpe9hji9h37c`) via Gemini TTS.
   - **Legendas:** Na divisória (`top: 1240px`), pílula `#181b22` com palavra ativa em `#4da3ff`, lidas de `voice_full.words.json`.
3. **Encerramento Reutilizável (NÃO renderizar de novo a cada vídeo):**
   - A composição da vinheta final já existe em [OutroComparadois9x16.tsx](../../../studio/src/OutroComparadois9x16.tsx) e está pré-renderizada em `assets/outros/outro_comparadois_9x16.mp4`.
   - Renderize cada novo Short até o final do veredito e anexe a vinheta com `pipeline/concat_outro.py`.
4. **Imagem para Feed / Capa de Reels (`1080×1350`, 4:5 — Padrão Oficial V04 Dark Tech Showroom, Custo Zero):**
   - Use **[FeedV04System.tsx](../../../studio/src/FeedV04System.tsx)** (substitui `FeedPostTemplates.tsx` e `InstagramPostCard.tsx` como padrão oficial): fundo escuro obsidian `#090f1a`, cards showroom com bordas de destaque (`#1d9b4a` vencedor, `#ff7a1a` alerta/rival, `#0071e3` marca), logo oficial (`studio/public/brand/logo_comparadois.png`) e **rodapé unificado em todos os estilos** (`V04Footer` com CTA + `[Logo] comparadois.com.br`, **sem repetir o texto "ComparaDois ·"**).
   - **Escolha o estilo V04 de acordo com o contexto do post:**
     - `variant: 'vs-showroom'` (**VS Showroom**): 2 banners largos empilhados + divisória central com o logo oficial do ComparaDois — use `photoMode: 'cover'` para fotos com cenário (carros, ambientes) e `photoMode: 'studio'` para fotos recortadas/fundo branco (celulares, notebooks).
     - `variant: 'alert-compare'` (comparativo) ou `variant: 'alert-single'` (produto único/tutorial) (**Alerta Showroom**): cabeçalho de impacto + pílula laranja `#ff7a1a` + cards showroom de alto contraste — ideal para grande diferença de preço, lançamento caro ou dicas/tutoriais do site.
     - `variant: 'pros-cons'` (**Infográfico Prós e Contras Showroom**): palco hero no topo + colunas escuras `✓ PRÓS` (verde) / `✕ CONTRAS` (vermelho) + faixa de veredito com logo — ideal para review sincero de produto único.
   - Registre como `<Still>` em `studio/src/Root.tsx` e renderize com `npx remotion still` em `em_producao/<slug>/instagram_post.png` (área central `1080×1080` legível).

## Comandos Principais (executar dentro de `studio/`)
- **Preview interativo:** `npm run dev`
- **Renderizar vídeo principal (sem outro):**
  ```powershell
  npx remotion render src/index.ts <CompositionId> 'd:\Projetos\edicao\projects\<slug>\work\main_body.mp4' --timeout=60000 --concurrency=4
  ```
- **Anexar vinheta final oficial:**
  ```powershell
  & 'd:\Projetos\edicao\.venv\Scripts\python.exe' d:\Projetos\edicao\pipeline\concat_outro.py 'd:\Projetos\edicao\projects\<slug>\work\main_body.mp4' 'd:\Projetos\edicao\exports\<slug>_shorts_final.mp4'
  ```
- **Gerar frame PNG de validação:**
  ```powershell
  npx remotion still src/index.ts <CompositionId> 'd:\Projetos\edicao\exports\thumb.png' --frame=45
  ```

## Regras Obrigatórias
1. Importe cores e raios de `studio/src/theme.ts` (`LIGHT`, `DARK`, `RADIUS`).
2. Carregue `Inter` via `@remotion/google-fonts/Inter` e salve fotos/áudios/vídeos locais em `studio/public/<slug>/` referenciados com `staticFile()`.
3. Registre toda nova composição em `studio/src/Root.tsx`.
4. **Trava Anti-Overscroll (zero tela branca no final):** o `scrollY` máximo da página do site **nunca** pode ultrapassar `alturaTotalConteudo - alturaViewport` (~`1098px` no painel `65%`). Sempre pré-validar o frame do meio e os **últimos 3 segundos do corpo** com `npx remotion still` antes do render final.
5. **Revisão Obrigatória de Legendas:** sempre revisar `voice_full.words.json` antes de renderizar para fundir símbolos (`R$ 12.609`), nomes da marca (`Comparadois`) e corrigir termos técnicos (`GHz`, `mAh`, `fps`, `gigas`).
