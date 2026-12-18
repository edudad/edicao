# Guia de Identidade Visual e Edição de Vídeo — Comparadois

Baseado na identidade oficial de [comparadois.com.br](https://www.comparadois.com.br).

## 1. Essência da Marca e Tom de Voz
- **Marca:** Comparadois — *"Compare dois produtos. Escolha com clareza."*
- **Linguagem:** Português do Brasil (pt-BR), direto, objetivo, confiável e didático.
- **Estilo Visual:** Minimalismo Apple-inspired com superfícies limpas, alto contraste, cantos bem arredondados (`22px` a `30px`), badges em formato pílula (`999px`) e separação visual imediata entre **Produto A vs Produto B**.

## 2. Paleta Oficial de Cores

### Modo Claro (Padrão para cards, comparativos e gráficos explicativos)
| Função | Token | Hex | Uso em Vídeo |
| :--- | :--- | :--- | :--- |
| Fundo Principal | `bg` | `#f3f5f9` | Canvas clean de slides, telas de comparação e vinhetas |
| Superfície / Card | `surface` | `#ffffff` | Cards de produto, tabelas de specs, caixas de veredito |
| Azul Primário | `primary` | `#0071e3` | Destaques, ícones, barra de progresso, tags e CTAs |
| Azul Hero | `heroBg` | `#0b4a94` | Aberturas (Intros), capítulos, títulos de alto impacto |
| Faixa Comparativa | `sectionCompareBg` | `#edf3fc` | Fundo suave para cards lado a lado (`vs`) |
| Texto Principal | `ink` | `#1d1d1f` | Títulos e especificações principais |
| Texto Secundário | `muted` | `#6e6e73` | Subtítulos, rótulos `vs` e notas |
| Vencedor (Win) | `win` / `winSoft` | `#1d9b4a` / `#eaf8ef` | Destaque de quem venceu o critério (`✓`) |
| Desvantagem | `danger` / `dangerSoft` | `#d70015` / `#fff0f1` | Pontos negativos ou alertas |
| Dock Escuro | `dockBg` | `#181b22` | Legendas com fundo pill, lower-thirds e placar fixo |

### Modo Escuro (Ideal para Reels/Shorts, B-roll tecnológico e overlays)
| Função | Token | Hex |
| :--- | :--- | :--- |
| Fundo Escuro | `bg` | `#0b0b0f` |
| Card Escuro | `surface` | `#17171c` |
| Azul Brilhante | `primary` | `#4da3ff` |
| Verde Vencedor | `win` | `#34c759` |
| Texto Claro | `ink` | `#f5f5f7` |

## 3. Tipografia
- **Fonte Principal:** `Inter` (fallback: `SF Pro Display`, `Segoe UI`, `Roboto`, `sans-serif`).
- **Títulos (Hooks / Intros):** Bold `700`/`800`, tracking apertado (`-0.035em`), line-height `1.08`.
- **Nomes de Produtos:** SemiBold `600`, tracking `-0.01em`.
- **Eyebrows / Badges:** Bold `700`, CAIXA ALTA, tracking `0.05em`, dentro de pílula azul suave (`#eaf3ff` com texto `#0071e3`).

## 4. Linguagem de Edição e Ritmo
1. **Gancho (0s–3s):** Título direto no estilo *"Produto A vs Produto B: Qual escolher?"* sobre fundo `#0b4a94` ou split-screen rápido com badge `VS`.
2. **Cortes Dinâmicos:** Remover silêncios maiores que `0.35s` automaticamente. Manter ritmo ágil sem pausas mortas.
3. **Cards Comparativos (Assinatura da Marca):**
   - Sempre usar 2 cards brancos (`#ffffff`, `border-radius: 30px`) com borda `#e8e8ed` e um indicador `vs` centralizado.
   - A cada critério (Câmera, Bateria, Tela, Preço), destacar o vencedor com pílula verde (`#eaf8ef` + texto `#0f5a2a` + `✓`).
4. **Animações (Motion):**
   - Suaves e precisas com curva `cubic-bezier(0.22, 1, 0.36, 1)` (~`0.35s`), nunca exageradas ou "poluídas".
   - Evitar efeitos amadores (estrelas girando, gradientes neon aleatórios).
5. **Legendas:**
   - Fonte `Inter` Bold, máx. 3–4 palavras por bloco, destaque da palavra falada em `#0a84ff` (ou `#34c759` para palavras de vitória/conclusão), sobre pílula escura `#181b22` ou contorno limpo de alto contraste.
6. **Fechamento (CTA):**
   - Placar final + Veredito claro (*"Qual escolher?"*) + chamada para comparar completo em `comparadois.com.br`.
