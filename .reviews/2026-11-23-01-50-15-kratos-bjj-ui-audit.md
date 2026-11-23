# Auditoria de UI — kratos-bjj

| Campo | Valor |
|---|---|
| Repositório | RafaelHDSV/kratos-bjj (`main` @ `fe4dfbe`) |
| Data | 23/11/2026 01:50 |
| Base | servidor próprio `http://localhost:3703` (Vite; não usou :3333) |
| Rotas | `/` (inicio), `/login` (login), `/admin` (redirect login sem sessão), `/privacidade` (privacidade) |
| Temas × larguras | **só escuro** (produto dark-only) × 1440 e 390 px; 3 dobras na LP e legal |
| Evidência | [ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/](ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/) — PNGs e `medidas.json` |
| Documentos lidos | `docs/DESIGN.md`, `docs/frontend.md`, `docs/context.md`, `src/index.css` |

## Resumo

- A LP espartana (ouro no preto, Cinzel, hero full-bleed) entrega a marca; o sticky WhatsApp no mobile e o FAB no desktop batem o `DESIGN.md`.
- O que atrapalha de verdade é detalhe operacional: visitas do footer ilegíveis, alvos de toque no rodapé mobile e o bloco do mapa quase fundido com o card.
- Admin autenticado e tema claro ficaram de fora — o primeiro por sessão, o segundo porque o produto é só escuro (e isso está certo).

| Severidade | Achados |
|---|---|
| alta | 0 |
| média | 4 |
| baixa | 3 |

## Achados

### Alta

_(nenhum)_

### Média

#### M1. Contador de visitas abaixo de 14 px e contraste 4,3:1

- **Rotas:** `/` (escuro 1440 e 390)
- **Dimensão:** 1. Tipografia · 2. Cor e contraste
- **O que se vê:** “0 visitas nos últimos 30 dias” em **12 px**, texto `#757575` sobre `#0a0a0a` (**4,3:1** &lt; 4,5). O `index.css` já tenta forçar 0.875rem / muted, mas o componente ganha na prática.
- **Evidência:** [inicio-escuro-1440-3.png](ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/inicio-escuro-1440-3.png) · `medidas.json` › `textoPequeno` / `contrasteBaixo` (inicio 1440)
- **Causa no código:** `@vieira/analytics` `VisitCountFooter` + seletor fraco em `src/index.css` (`.vi-footer__visits` / `.va-visit-count`)
- **Sugestão:** reforçar override no `index.css` (seletores do pacote + `!important` se preciso) para ≥ 14 px e `color: var(--muted-foreground)` (`#a3a3a3`)
- **Referência:** checklist ≥ 14 px e 4,5:1; `DESIGN.md` § Tipografia

#### M2. Links do rodapé com alvo &lt; 44 × 44 no telefone

- **Rotas:** `/` (escuro 390)
- **Dimensão:** 6. Layout responsivo
- **O que se vê:** 11 links (`Fundadores`, `Benefícios`, …) medidos com altura **20 px** (menor ~31 × 20).
- **Evidência:** [inicio-escuro-390-3.png](ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/inicio-escuro-390-3.png) · `medidas.json` › `alvosPequenos`
- **Causa no código:** `LandingPage.tsx` footer — `<a className="hover:text-gold">` sem `min-h-11` / padding
- **Sugestão:** `inline-flex min-h-11 items-center` nos links de navegação e contato do footer
- **Referência:** checklist touch ≥ 44 × 44

#### M3. Área do mapa quase sem separação do card

- **Rotas:** `/` (escuro 1440 e 390)
- **Dimensão:** 9. Tema (superfícies)
- **O que se vê:** iframe em `bg-muted` `#141414` dentro de card `#1a1a1a` — razão de fundo **1,06** (sem borda própria no wrapper).
- **Evidência:** dobra local nas capturas longas · `medidas.json` › `superficiesFracas` (`div.mt-8 > div.relative`)
- **Causa no código:** `LandingPage.tsx` ~L485 — `div.relative … bg-muted`
- **Sugestão:** `border-t border-border` + fundo `bg-background` (ou ring) no wrapper do iframe
- **Referência:** checklist superfícies ≥ 1,25 ou borda ≥ 1,2

#### M4. Sticky WhatsApp encosta nos CTAs do hero no mobile

- **Rotas:** `/` (escuro 390)
- **Dimensão:** 3. Espaçamento · 6. Layout responsivo
- **O que se vê:** na 1ª dobra, o botão outline Instagram e a barra sticky inferior ficam com pouco ar; o hero usa `pb-20` enquanto a barra fixa ocupa ~56–64 px + safe area.
- **Evidência:** [inicio-escuro-390.png](ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/inicio-escuro-390.png)
- **Causa no código:** `LandingPage.tsx` hero `pb-20` + sticky `fixed … md:hidden`
- **Sugestão:** no hero (e só em &lt; md) `pb-32` / `pb-36` ou `pb-[calc(5rem+env(safe-area-inset-bottom))]`
- **Referência:** `DESIGN.md` § Layout — sticky mobile sem cobrir CTA

### Baixa

#### B1. Hero atmosphere e foto da equipe ampliadas além do natural

- **Rotas:** `/` (1440)
- **Dimensão:** 7. Imagens e mídia
- **O que se vê:** `hero-atmosphere.jpg` 1280×720 → ~1440×828 (`ampliada`); `equipe.jpg` 361×640 → ~542×678.
- **Evidência:** `medidas.json` › `imagens` · PNGs do hero / equipe
- **Causa no código:** assets em `public/brand/` e `public/gallery/` menores que o slot
- **Sugestão:** exportar hero ≥ 1920 de largura e fotos de equipe ≥ 1200 no lado maior; manter `object-cover`
- **Referência:** checklist nitidez

#### B2. “0 visitas” no rodapé sem contexto útil

- **Rotas:** `/`
- **Dimensão:** 8. Conteúdo e microcópia
- **O que se vê:** contador zerado ocupa o rodapé com dado que não ajuda o visitante.
- **Evidência:** [inicio-escuro-1440-3.png](ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/inicio-escuro-1440-3.png)
- **Causa no código:** `VisitCountFooter` sempre montado
- **Sugestão:** aceitar (analytics Vieira) ou ocultar até haver tráfego, se o pacote permitir prop
- **Referência:** checklist números sem contexto

#### B3. Sumário legal: ouro + sublinhado em todos os itens

- **Rotas:** `/privacidade`
- **Dimensão:** 5. Componentes · 10. DESIGN.md
- **O que se vê:** TOC do `@vieira/institucional` com links ouro sublinhados — legível, mas barulhento frente ao accent só-em-CTA da LP.
- **Evidência:** [privacidade-escuro-1440.png](ui-audit/2026-11-23-01-50-15-kratos-bjj-ui-audit/privacidade-escuro-1440.png)
- **Causa no código:** estilos do pacote institucional + `--vi-accent`
- **Sugestão:** override leve (underline só no hover) se quiser alinhar à LP; não é bloqueio
- **Referência:** `DESIGN.md` anti-azul / accent = ouro
q
## Checklist por dimensão

| Dimensão | Estado | Achados |
|---|---|---|
| 1. Tipografia | parcial | M1 |
| 2. Cor e contraste | parcial | M1 |
| 3. Espaçamento | parcial | M4 |
| 4. Alinhamento | OK | — |
| 5. Componentes e estados | parcial | B3 |
| 6. Layout responsivo | parcial | M2, M4 |
| 7. Imagens e mídia | parcial | B1 |
| 8. Conteúdo e microcópia | parcial | B2 |
| 9. Tema | parcial | M3; claro n/a (só escuro) |
| 10. Consistência com o DESIGN.md | parcial | ritmo Renzo/hero ok; sticky/footer a ajustar |

## Backlog sugerido

- Card “LP polish pós-audit”: M1–M4 (+ B1 assets quando o professor mandar mídia).
- Admin CMS autenticado: reauditar `/admin` logado (links, grade, galeria) — fora desta corrida.

## O que não foi visto

- `/admin` autenticado (sem cookie/sessão no servidor :3703; captura = mesma tela de `/login`).
- Tema claro (produto `color-scheme: dark` fixo — esperado).
- `/termos` (irmão de `/privacidade`; não repetido).
- Estados de erro/loading do CMS e menu mobile aberto (só hamburger fechado nas PNGs).
- Hover/focus profundo (pass opcional).

---

Nenhuma mudança foi feita no projeto e nada foi escrito no GitHub.
