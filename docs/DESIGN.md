# DESIGN — Kratos BJJ

> **Para que serve:** tokens e direção visual.
> **Fonte da verdade:** logo Insta + `src/index.css` + `public/brand/`.
> **Relacionados:** [frontend](frontend.md)

## Direção

Academia de BJJ com identidade **espartana**: preto profundo, ouro metálico da logo (capacete + KRATOS BJJ), tipografia de display clássica. **Estrutura** inspirada em sites de academia (ex. Renzo Gracie Sorocaba) — hero full-bleed, seções numeradas, foto do professor, localização, FAB WhatsApp — **sem** clonar paleta/marca Renzo.

**Tema:** só escuro. `color-scheme: dark` + `--vi-*` fixos (ouro), independente do SO.

## Anti-defaults

- Sem roxo/indigo “AI”, sem creme+terracota, sem cards genéricos demais no hero.
- Sem stock aleatório de academia sem vínculo à marca.
- Sem azul institucional em links — accent = ouro.
- Sem feed Instagram na galeria; LP mostra só a foto do professor (sem grade de equipe).
- Visuais extras: só marca (logo/foto), ícones Lucide e ornamentos ouro (`.kb-mat`, `.kb-frame`, `.kb-rail`) — sem ilustrações genéricas nem gráficos decorativos vazios.
- Fundos de seção **alternados**: preto ↔ `.kb-mat` (Fundadores → Benefícios mat → Horários → Professor mat → Preços → Local mat → FAQ).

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
2. Hero full-bleed + CTA WhatsApp + Instagram (abertura/inauguração só no eyebrow)
3. Fundadores (painel ouro: perks + preço grande R$ 99 + CTA WhatsApp)
4. Benefícios (**3** cards com ícone + número + gloss EN) → Grade → Professor (4 pilares) → Local → FAQ
5. Footer; sticky WhatsApp no mobile (ouro) + FAB desktop (**verde `#25D366`**)

**Fora de propósito (removido):** faixa “Abertura” e “Modalidades” — repetiam hero e a grade.

**CTA WhatsApp:** só hero, seção Fundadores, link “dúvidas” na grade, sticky mobile e FAB. Sem banda mid com o mesmo link duplicado. Glyph: marca Simple Icons (balão + fone), não ícone genérico de chat.

### Grade de horários

- Colunas **Dom–Sáb**; só **horas com treino**; **faixa vazia** entre manhã e noite quando há buraco no eixo.
- Cada treino = **um card** com altura proporcional à duração; início quebrado (ex. 20:30) no meio da faixa; rótulo `20:30 – 21:30`.
- Linhas de hora **por cima** dos cards; **linha dourada “agora”** na hora real (ex. 03:40); se a hora não tiver aula, a grade **cria a faixa vazia** dela.
- Cores: Nogi (azul escuro + texto branco), Adulto (ouro), Infantil (verde escuro + texto branco), Feminino (fúcsia escuro + texto branco) — contraste AA nos rótulos da grade; sem legenda separada.
- Sticky WhatsApp (mobile): seções longas (ex. Fundadores) pedem `pb` extra para o preço/CTA não ficarem sob a barra.
- Dados: `kratos_schedules` via `ScheduleGrid`; dias/presets em `src/lib/schedule/week.ts`.
- Mobile: scroll horizontal da matriz.

### Mobile / sticky

- Hero: altura `100dvh − nav (~4.5rem)`; padding inferior ≥ sticky no mobile; conteúdo cabe sem scroll no primeiro viewport.
- Footer: `pb-28` no mobile; links do rodapé mais compactos (`min-h-8`).
- Mapa: wrapper do iframe com `border-t` + `bg-background` (não `bg-muted` colado no card).

### Analytics

- Tracking: `<VieiraAnalytics />` em `main.tsx` (sem rótulo de visitas na LP).
- Páginas legais: TOC (`.vi-legal__toc .vi-link`) sem underline permanente; underline só no hover.

## Assets

- `public/brand/logo.jpg` — capacete em perfil (única marca; nav, hero, footer, favicon, OG, PWA)
- `public/brand/hero-atmosphere.jpg` — 1920×1080 (full-bleed desktop)
- `public/gallery/professor-rodrigo.jpg` — asset ≥ 1200 px de largura; layout ≤ 480 px (retina-ready)

## Admin (`/admin`)

- Links: rótulos **WhatsApp / Instagram / Google Maps** (nunca exibir keys internas).
- Horários: agrupados por dia; campos Dia (select), Turma (com sugestões), Início/Fim (`type=time`); **sem** campo de observações.
- Foto: só o professor — um cartão, sem lista de equipe.

## Code map

- Tokens: `src/index.css`
- Copy: `src/content/site.ts`
- LP: `src/pages/LandingPage.tsx`
- Grade: `src/components/ScheduleGrid.tsx`
- Admin: `src/pages/admin/AdminDashboardPage.tsx`
