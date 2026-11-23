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
2. Hero full-bleed + eyebrow de abertura + CTAs pill
3. Faixa “Abertura / inauguração”
4. Fundadores → Benefícios numerados → banda “Bora pro tatame?”
5. Modalidades → Grade por dia → Equipe (foto + tags) → FAQ → Local
6. Footer em colunas; sticky WhatsApp no mobile + FAB desktop (ícone oficial do WhatsApp)

## Assets

- `public/brand/logo.jpg` — capacete em perfil (única marca; nav, hero, footer, favicon, OG, PWA)
- `public/brand/hero-atmosphere.jpg`
- `public/gallery/professor-rodrigo.jpg`, `equipe.jpg` (CMS)

## Code map

- Tokens: `src/index.css`
- Copy: `src/content/site.ts`
- LP: `src/pages/LandingPage.tsx`
