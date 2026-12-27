---
name: remotion-motion-graphics
description: >-
  Use this skill to create, customize, preview, or render programmatic React/Remotion
  motion graphics following the official Comparadois V04 Dark Tech standard:
  100% full-screen kinetic Motion Graphics Shorts (9:16) with animated counters, showroom
  product cards, bar charts, circular SVG gauges, and Whisper-synced captions, plus the
  reusable CTA outro and V04 Dark Tech Showroom 4:5 Instagram feed compositions.
---

# Estúdio de Motion Graphics (Remotion) — Padrão Oficial Comparadois

O estúdio fica em `d:\Projetos\edicao\studio` e importa automaticamente os tokens de `brand/theme.json`.

## Layout Padrão Oficial de Shorts 9:16 (`1080x1920`, 30fps) — 100% Motion Graphics V04 Dark Tech
**Referência Oficial:** Use **[ShortsDolphinVsTeraMotion.tsx](../../../studio/src/ShortsDolphinVsTeraMotion.tsx)** como modelo-base para todos os novos Shorts — mesma identidade visual **V04 Dark Tech Showroom** das capas de feed (`#090f1a`, cards `#111b2e`/`#16233a`, destaques `#1d9b4a`/`#4ade80` vencedor, `#ff7a1a` alerta/rival, `#0071e3`/`#4da3ff` marca, grid animado de telemetria no fundo e pílula fixa no topo `[Logo] comparadois.com.br` em `top: 290px`).

1. **Estrutura Cinética em 5 a 6 Cenas Sincronizadas aos Timestamps do Whisper:**
   - **Cena 1 — Gancho Cinético:** contadores numéricos animados (`0 → valor`), cards deslizando de lados opostos com física `spring`, logo oficial do ComparaDois pulsando no centro e faixa laranja de impacto.
   - **Cena 2 — Showroom dos Produtos:** cards largos com bordas coloridas e leve zoom Ken Burns (foto full-bleed `objectFit: 'cover'` para carros/cenários ou palco estúdio branco limpo para celulares/notebooks).
   - **Cena 3 — Gráfico / Choque de Preço ou Custo:** barras verticais ou horizontais crescendo suavemente com contadores `R$` rolando em sincronia exata com a narração.
   - **Cena 4 — Métricas & Economia:** selo gigante de destaque (`-72%`, nota `9,6/10`, etc.) + medidores circulares SVG animados (`strokeDasharray`).
   - **Cena 5 — Contraponto / Destaques Técnicos:** cards escalonados entrando no tempo exato de cada benefício falado.
   - **Cena 6 — Veredito + Enquete CTA:** spotlight do vencedor + botões de enquete (`Opção A vs Opção B`) chamando comentários antes da vinheta final.
   - **Áudio:** Voz clonada oficial (`voice_jpe9hji9h37c`) via Gemini TTS (`-14 LUFS`).
   - **Legendas Cinéticas:** Sempre na zona segura (`top: 1475px`), pílula escura translúcida `rgba(17,27,46,0.92)` com palavra ativa em `#4ade80` / `#4da3ff`, lidas de `voice_full.words.json`.
   - *(Modo legado `ShortsCompareVector.tsx` 65/35 fica mantido apenas para referência dos vídeos antigos — não usar como padrão nos novos.)*
2. **Encerramento Reutilizável (NÃO renderizar de novo a cada vídeo):**
   - A composição da vinheta final já existe em [OutroComparadois9x16.tsx](../../../studio/src/OutroComparadois9x16.tsx) e está pré-renderizada em `assets/outros/outro_comparadois_9x16.mp4`.
   - Renderize cada novo Short até o final do veredito/pergunta CTA e anexe a vinheta com `pipeline/concat_outro.py`.
4. **Imagem para Feed / Capa de Reels (`1080×1350`, 4:5 — Padrão Oficial V04 Dark Tech Showroom, Custo Zero):**
   - Use **[FeedV04System.tsx](../../../studio/src/FeedV04System.tsx)** (substitui `FeedPostTemplates.tsx` e `InstagramPostCard.tsx` como padrão oficial): fundo escuro obsidian `#090f1a`, cards showroom com bordas de destaque (`#1d9b4a` vencedor, `#ff7a1a` alerta/rival, `#0071e3` marca), logo oficial (`studio/public/brand/logo_comparadois.png`) e **rodapé unificado em todos os estilos** (`V04Footer` com CTA + `[Logo] comparadois.com.br`, **sem repetir o texto "ComparaDois ·"**).
   - **Escolha o estilo V04 de acordo com o contexto do post:**
     - `variant: 'vs-showroom'` (**VS Showroom**): 2 banners largos empilhados + divisória central com o logo oficial do ComparaDois — use `photoMode: 'cover'` para fotos com cenário (carros, ambientes) e `photoMode: 'studio'` para fotos recortadas/fundo branco (celulares, notebooks).
     - `variant: 'alert-compare'` (comparativo) ou `variant: 'alert-single'` (produto único/tutorial) (**Alerta Showroom**): cabeçalho de impacto + pílula laranja `#ff7a1a` + cards showroom de alto contraste — ideal para grande diferença de preço, lançamento caro ou dicas/tutoriais do site.
     - `variant: 'pros-cons'` (**Infográfico Prós e Contras Showroom**): palco hero no topo + colunas escuras `✓ PRÓS` (verde) / `✕ CONTRAS` (vermelho) + faixa de veredito com logo — ideal para review sincero de produto único.
   - Registre como `<Still>` em `studio/src/Root.tsx` e renderize com `npx remotion still` em `em_producao/<slug>/instagram_post.png` (área central `1080×1080` legível).

## Layout Padrão Oficial de Vídeos Longos YouTube 16:9 (`1920×1080`, 30fps) — Light Tech Hiperdinâmico + Barra Lateral Conceitual
**Referência Oficial:** Use **[YoutubeMelhoresCelulares2026.tsx](../../../studio/src/YoutubeMelhoresCelulares2026.tsx)** como modelo-base obrigatório para todos os novos vídeos longos (`7–10 min`, Modelo B `youtube_long`):
1. **Paleta Light Tech (Clara e Tecnológica — DNA `comparadois.com.br`):**
   - Fundo claro luminoso (`#F8FAFC → #EFF6FF`) com grid blueprint tecnológico sutil animado, orbes de brilho suave por capítulo e formas geométricas vetoriais flutuantes.
   - Cards brancos elevados (`#FFFFFF`, sombras suaves, bordas de destaque coloridas) com tipografia escura de altíssimo contraste (`#0F172A`), azul elétrico (`#2563EB`), verde esmeralda (`#16A34A`), âmbar (`#D97706`), vermelho alerta (`#DC2626`) e roxo (`#7C3AED`).
2. **Edição Hiperdinâmica (Cortes a cada 4–12s sincronizados ao Whisper):**
   - Nunca deixar telas estáticas longas; dividir cada capítulo em múltiplos *beats* rápidos com transições `zoom/slide/drop`, leve movimento de câmera contínuo, ilustrações vetoriais SVG customizadas, gráficos de barras animados, contadores, cards showroom flutuantes e janela ao vivo do comparador `comparadois.com.br`.
   - **Legenda Cinética Sincronizada** em pílula escura de alto contraste no rodapé (`voice_full.words.json`) destacando a palavra ativa em `#4ADE80`.
3. **Barra Lateral Direita Conceitual e Expansível (`ConceptualRightRail`):**
   - Trilho vertical limpo e minimalista (`width: 148px`, sem poluição textual nem contador numérico de segundos) conectando todos os capítulos em medalhões circulares com ícones vetoriais exclusivos.
   - O capítulo **ativo** se expande suavemente (*accordion spring*) revelando um **anel circular de tempo restante** envolvendo o **ícone vetorial** daquele tema + rótulo curto (`1–2` palavras); capítulos concluídos recolhem com o selo azul `✓`.
4. **Thumbnail YouTube 16:9 (`1280×720`, `< 2 MB`):**
   - Renderizada via `<Still>` no Remotion (ex.: `YoutubeThumbCelulares2026.tsx`) com título grande de alto contraste e fotos reais dos produtos.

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
4. **Pré-Validação Obrigatória de Cenas (Safe Zones 9:16):** sempre gerar stills (`npx remotion still`) de pelo menos 3–4 cenas-chave (gancho, gráfico/meio e veredito final) antes do render completo para garantir zero sobreposição, zero corte de texto e total respeito às zonas seguras (`15%` topo, `22%` base, `12%` direita).
5. **Revisão Obrigatória de Legendas:** sempre revisar `voice_full.words.json` antes de renderizar para fundir símbolos (`R$ 12.609`), nomes da marca (`Comparadois`) e corrigir termos técnicos (`GHz`, `mAh`, `fps`, `gigas`).
