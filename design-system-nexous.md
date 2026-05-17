# Design System — Extraído do Nexous (adaptado)

Fonte: https://nexous.framer.website/
Nota: cor laranja original (#F43C00) eliminada conforme orientação.

---

## 1. Paleta de Cores

### Backgrounds
| Token | Valor | Uso |
|---|---|---|
| `--bg-primary` | `#0E0E0E` | Fundo principal (body) |
| `--bg-secondary` | `#141414` | Seções alternadas, cards |
| `--bg-tertiary` | `#1A1A1A` | Cards hover, áreas elevadas |
| `--bg-navbar` | `rgba(14, 14, 14, 0.85)` | Navbar com blur |

### Textos
| Token | Valor | Uso |
|---|---|---|
| `--text-primary` | `#FFFFFF` | Headlines, títulos |
| `--text-secondary` | `#A0A0A0` | Body text, descrições |
| `--text-muted` | `#5A5A5A` | Labels, tags, textos terciários |

### Bordas & Divisores
| Token | Valor | Uso |
|---|---|---|
| `--border-default` | `rgba(255, 255, 255, 0.08)` | Linhas de separação, cards |
| `--border-hover` | `rgba(255, 255, 255, 0.15)` | Hover em cards e accordion |

### Accent (substituta da laranja original)
A cor de destaque deve ser definida pelo projeto. O Nexous usava `#F43C00` — essa cor foi removida. O slot fica reservado:

| Token | Valor | Uso |
|---|---|---|
| `--accent` | `(definir)` | CTAs, tags, números de destaque, ícones ativos |
| `--accent-dim` | `(definir com ~12% opacidade)` | Fundos sutis de badges, tags |
| `--accent-hover` | `(definir tom mais claro)` | Hover em botões |

---

## 2. Tipografia

### Font Stack
| Papel | Família | Fonte do Nexous |
|---|---|---|
| Display / Headlines | Grotesca geométrica bold | Usado em maiúsculas nos títulos de seção |
| Body / UI | Sans-serif neutra | Texto corrido, labels, descrições |

### Escala Tipográfica
| Elemento | Tamanho (desktop) | Peso | Caixa | Line-height |
|---|---|---|---|---|
| H1 Hero | ~72–96px | 700–800 | UPPERCASE | 0.95–1.0 |
| H2 Seção | ~48–64px | 700 | UPPERCASE | 1.05 |
| H3 Subtítulo | ~24–28px | 600 | Sentence case | 1.3 |
| H4 Card | ~18–20px | 600 | UPPERCASE | 1.3 |
| Body | 16px | 400 | Sentence case | 1.6–1.7 |
| Body small | 14px | 400 | Sentence case | 1.6 |
| Label / Tag | 11–12px | 500 | UPPERCASE | 1.2 |
| Caption / Kicker | 12–13px | 500 | UPPERCASE | 1.4 |

### Padrão Tipográfico Chave
- Headlines de seção em **UPPERCASE** sempre, quebradas em 2 linhas curtas
- Tags/kickers acima dos títulos também em UPPERCASE, tamanho menor
- Body text nunca ultrapassa ~580px de largura
- Numeração de steps/serviços usa a fonte display em tamanho grande com cor accent

---

## 3. Spacing & Layout

### Container
| Propriedade | Valor |
|---|---|
| Max-width | 1280px |
| Padding lateral | 24px (mobile) / 48px (tablet) / 64px (desktop) |
| Centralização | margin: 0 auto |

### Seções
| Propriedade | Valor |
|---|---|
| Padding vertical entre seções | 120–160px (desktop) / 80–100px (mobile) |
| Gap entre header e conteúdo da seção | 48–64px |

### Grid
| Contexto | Colunas | Gap |
|---|---|---|
| Cards de serviço / problema | 3 colunas | 20–24px |
| Cards 2 colunas (about, processo) | 2 colunas (conteúdo + imagem) | 48–80px |
| Steps / Processo | 3 colunas iguais | 24px |
| Pricing | 2 colunas (standard + premium destacado) | 24px |
| Mobile | 1 coluna | 16–20px |

### Padrão de Seção
Toda seção segue:
```
[Tag / Kicker em UPPERCASE + accent]
[H2 em UPPERCASE, 2 linhas]
[Subtexto em --text-secondary, max 580px]
[Conteúdo: grid / cards / accordion]
```

---

## 4. Componentes

### 4.1 Navbar
- Fixo no topo, fundo transparente → `backdrop-filter: blur(20px)` no scroll
- Logo à esquerda, links centralizados, CTA à direita
- CTA da navbar: botão com borda, sem fill (outline style)
- Links: 13px, `--text-secondary`, hover → `--text-primary`

### 4.2 Botão Primário (CTA)
- Background: `--accent`
- Cor do texto: `#0E0E0E` (escuro sobre accent)
- Padding: 16px 32px
- Border-radius: 8px (não totalmente pill — levemente arredondado)
- Font-size: 14–15px, font-weight: 600
- Hover: tom mais claro de accent + leve translateY(-2px)
- Ícone de seta à direita é comum

### 4.3 Botão Outline (secundário)
- Background: transparente
- Border: 1px solid `--border-default`
- Cor do texto: `--text-primary`
- Hover: border muda para `--border-hover` + fundo sutil

### 4.4 Cards
- Background: `--bg-secondary`
- Border: 1px solid `--border-default`
- Border-radius: 12–16px
- Padding: 32–40px
- Hover: border → `--border-hover`, leve translateY(-3px)
- Sem sombra (design flat/dark)

### 4.5 Accordion (Services / FAQ)
- Container full-width, itens empilhados
- Separador: 1px solid `--border-default` entre itens
- Toggle: flex entre título e ícone (+/−)
- Título: H4, `--text-primary`
- Ícone: `--text-muted`, rotação 45deg quando aberto
- Corpo expandido: padding-bottom 24px, texto `--text-secondary`
- Quando aberto no Services: mostra imagens em grid lateral

### 4.6 Tags / Kickers
- Font-size: 11–12px
- UPPERCASE
- Letter-spacing: 1.5–2px
- Cor: `--text-muted` ou `--accent`
- Sem background (diferente de badge/pill)
- Posicionado acima do título da seção

### 4.7 Números de Step / Serviço
- Font-size display: 48–64px para numeração ("01", "02")
- Cor: `--accent` ou `--text-muted`
- Posicionado acima ou ao lado do título do item

### 4.8 Stats / Métricas
- Número grande: 48–72px, font-weight 700, `--text-primary`
- Sufixo (K+, %, +): mesmo tamanho ou levemente menor
- Label abaixo: 14px, `--text-secondary`
- Animação de contagem no scroll (counter animation)

### 4.9 Testimonial Cards
- Layout variado: cards com imagem + texto + nome + cargo
- Background: `--bg-secondary` com border
- Aspas estilizadas como ícone SVG decorativo
- Texto do depoimento: 15–16px, `--text-secondary`
- Nome: 14px, font-weight 600, `--text-primary`
- Cargo: 12–13px, `--text-muted`

### 4.10 Logo Marquee
- Scroll horizontal infinito (CSS animation)
- Logos em tom monocromático (branco com opacidade 60–80%)
- Sem pausa default, pausa no hover
- Duplicação do track para loop contínuo

### 4.11 Footer
- Background: mesmo `--bg-primary`
- Separado por `--border-default` no topo
- Grid de 3–4 colunas: logo+descrição, menu, contato, newsletter
- Logo grande em SVG com cor accent na base
- Links: 13–14px, `--text-secondary`, hover → `--text-primary`

---

## 5. Efeitos & Animações

| Efeito | Detalhe |
|---|---|
| Scroll reveal | Fade-up (translateY 30px → 0, opacity 0 → 1) ao entrar no viewport |
| Navbar blur | `backdrop-filter: blur(20px)` + fundo semi-transparente |
| Counter animation | Números sobem do zero ao valor final quando a seção entra em view |
| Hover cards | translateY(-3px) + transição de border |
| Accordion | max-height transition, ícone + rotação 45deg |
| Marquee logos | `animation: scroll Xs linear infinite`, pausa no hover |
| Hover botão | Leve lift + mudança de cor |
| Cursor | Default (sem cursor custom) |

---

## 6. Responsividade (Breakpoints)

| Breakpoint | Comportamento |
|---|---|
| > 1280px | Container max, layout completo |
| 769–1280px | Grids reduzem para 2 colunas, espaçamentos menores |
| ≤ 768px | 1 coluna, navbar vira hamburger, hero empilhado, padding reduzido |

---

## 7. Padrões Visuais Distintivos do Nexous

- **Headlines quebradas em 2 linhas UPPERCASE** com palavras-chave separadas visualmente
- **Imagens grandes com border-radius 12–16px** integradas ao grid
- **Numeração "01, 02, 03" como elemento visual**, não decorativo — posicionada com destaque
- **Dark-mode only** — toda a linguagem visual parte do preto
- **Flat design sem sombras** — profundidade via bordas sutis e espaçamento
- **Linhas horizontais finas** como separadores entre blocos/itens (accordion, stack)
- **Mix de grid rígido + momentos full-width** (hero, marquee, CTA final)
- **Vídeo embutido em cards** com border-radius, sem autoplay visível

---

## 8. Notas de Adaptação para o Ponto Zero

Este design system deve ser aplicado com as seguintes definições pendentes:
1. **Cor accent** — substituir o slot `--accent` pela cor de marca do Marcus Ribeiro
2. **Font families** — escolher famílias tipográficas específicas (display + body)
3. **Imagens** — definir o tratamento fotográfico (B&W, tom quente, etc.)
4. **Border-radius** — manter os 12–16px do Nexous ou ajustar
