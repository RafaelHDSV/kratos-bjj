# DESIGN — Kratos BJJ

> **Para que serve:** tokens e direção visual.
> **Fonte da verdade:** logo Insta + `src/index.css` + `public/brand/`.
> **Relacionados:** [frontend](frontend.md)

## Direção

Academia de BJJ com identidade **espartana**: preto profundo, ouro metálico da logo (capacete + KRATOS BJJ), tipografia de display clássica. **Estrutura** inspirada em sites de academia (ex. Renzo Gracie Sorocaba) — hero full-bleed, faixa de abertura, seções numeradas, banda CTA, equipe com papéis, localização, FAB WhatsApp — **sem** clonar paleta/marca Renzo.

**Tema:** só escuro. `color-scheme: dark` + `--vi-*` fixos (ouro), independente do SO.

## Anti-defaults

- Sem roxo/indigo “AI”, sem creme+terracota, sem cards genéricos demais no hero.
- Sem stock aleatório de academia sem vínculo à marca.
- Sem azul institucional em links — accent = ouro.
- Sem feed Instagram na galeria (só fotos de equipe no CMS).

## Cor

| Token | Hex | Uso |
|-------|-----|-----|
| Background | `#0A0A0A` | Fundo |
| Surface | `#1A1A1A` | Cards / `--vi-surface` |
| Gold | `#C9A227` … `#E8C547` | CTA, títulos, FAB, `--vi-accent` |
| Text | `#F5F5F5` | Corpo |
| Muted | `#A3A3A3` | Secundário / visitas footer |

## Tipografia

- Display: **Cinzel** (títulos / marca)
- Body: **Source Sans 3**
- Interface ≥ 14 px; gloss EN nos benefícios (`Confidence`, etc.) em tracking largo

## Layout (ritmo Renzo-like)

1. Nav sticky + menu mobile (sem CTA WhatsApp na barra)
2. Hero full-bleed + CTA WhatsApp + Instagram
3. Faixa “Abertura” (info + âncora para `#fundadores`, sem Zap)
4. Fundadores (preço + **único** CTA WhatsApp no meio da página)
5. Benefícios → Modalidades → **Grade matriz** (dias × faixas, pills por turma) → Equipe → FAQ → Local
6. Footer; sticky WhatsApp no mobile (ouro) + FAB desktop (**verde `#25D366`** + glyph oficial, legível)

**CTA WhatsApp:** só hero, seção Fundadores, link “dúvidas” na grade, sticky mobile e FAB. Sem banda mid com o mesmo link duplicado. Glyph: marca Simple Icons (balão + fone), não ícone genérico de chat.

### Grade de horários

- Layout tipo Renzo (colunas Seg–Sáb, linhas de faixa horária, “· Hoje” no dia atual).
- Tema escuro Kratos: Adulto = ouro; Infantil = verde; Open mat = violeta; demais por palavra-chave.
- Dados: `kratos_schedules` via `ScheduleGrid` (`src/components/ScheduleGrid.tsx`).
- Mobile: scroll horizontal da matriz.

### Mobile / sticky

- Hero: padding inferior ≥ sticky (~5.5 rem + safe-area) para CTAs não colarem na barra.
- Footer: `pb-28` no mobile; links com `min-h-11` (alvo ≥ 44 px).
- Mapa: wrapper do iframe com `border-t` + `bg-background` (não `bg-muted` colado no card).

### Analytics

- Tracking: `<VieiraAnalytics />` em `main.tsx` (sem rótulo de visitas na LP).
- Páginas legais: TOC (`.vi-legal__toc .vi-link`) sem underline permanente; underline só no hover.

## Assets

- `public/brand/logo.jpg` — capacete em perfil (única marca; nav, hero, footer, favicon, OG, PWA)
- `public/brand/hero-atmosphere.jpg` — 1920×1080 (full-bleed desktop)
- `public/gallery/professor-rodrigo.jpg` (≤ 480 px de largura no layout), `equipe.jpg` (≤ 360 px) — trocar por ≥ 1200 px quando o professor enviar mídia oficial

## Code map

- Tokens: `src/index.css`
- Copy: `src/content/site.ts`
- LP: `src/pages/LandingPage.tsx`
- Grade: `src/components/ScheduleGrid.tsx`
