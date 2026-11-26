# Auditoria de UI — kratos-bjj

| Campo | Valor |
|---|---|
| Repositório | RafaelHDSV/kratos-bjj (`main` @ `2ad72e1`) |
| Data | 26/11/2026 04:58 |
| Base | servidor descartável em `http://localhost:3702` (`yarn dev --port 3702 --strictPort`) |
| Rotas | `/` (inicio), `/login` (login), `/privacidade` (privacidade) |
| Temas × larguras | só escuro (produto só-escuro) × 1440 e 390 px · 3 dobras na LP |
| Evidência | [ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/](ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/) — PNGs e `medidas.json` |
| Documentos lidos | `docs/DESIGN.md`, `docs/frontend.md`, `docs/context.md` |

## Resumo

- A LP carrega identidade espartana (preto + ouro + Cinzel) sem cair no “SaaS roxo”; hero e fundadores leem bem no desktop.
- No mobile, a barra sticky de WhatsApp come o rodapé visual do card Fundadores — preço e CTA ficam por baixo do ouro.
- Na grade, o card Infantil falha contraste AA no horário (4,44:1); alvos do rodapé no telefone ficam em 32 px.

| Severidade | Achados |
|---|---|
| alta | 1 |
| média | 3 |
| baixa | 3 |

## Achados

### Alta

#### A1. Horário no card Infantil abaixo do contraste AA

- **Rotas:** `/` (escuro 1440 e 390)
- **Dimensão:** 2. Cor e contraste
- **O que se vê:** texto do intervalo `06:00 – 07:00` em `#d4f0e5` sobre `#007a55` (emerald-700 / emerald-50), razão **4,44:1** (mínimo 4,5:1 para texto &lt; 18 px).
- **Evidência:** [inicio-escuro-1440-3.png](ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/inicio-escuro-1440-3.png) · `medidas.json` › `contrasteBaixo` (`div.absolute > span.mt-0.5`)
- **Causa no código:** `src/lib/schedule/cohort.ts` `cohortTone` — `bg-emerald-700 text-emerald-50`; rótulo em `ScheduleGrid.tsx` com `text-[0.65rem] opacity-90`
- **Sugestão:** escurecer o fundo (`bg-emerald-900` / `bg-emerald-800`) e texto `text-white` ou `text-emerald-50` sem opacity; subir o horário para `text-xs`
- **Referência:** checklist dimensão 2 · WCAG AA 4,5:1

### Média

#### M1. Sticky WhatsApp cobre preço/CTA de Fundadores no mobile

- **Rotas:** `/` (escuro 390)
- **Dimensão:** 6. Layout responsivo
- **O que se vê:** barra fixa inferior “WhatsApp” sobrepõe o bloco “A partir de / 99” do card Fundadores na dobra 2.
- **Evidência:** [inicio-escuro-390-2.png](ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/inicio-escuro-390-2.png)
- **Causa no código:** `LandingPage.tsx` — `fixed … bottom-0 … md:hidden` sem padding inferior suficiente na seção `#fundadores`
- **Sugestão:** `pb-24` (ou maior) na seção Fundadores / no `main` em mobile; manter `footer` com `pb-28`
- **Referência:** DESIGN.md sticky mobile

#### M2. Links do rodapé com alvo &lt; 44 px no telefone

- **Rotas:** `/` (escuro 390)
- **Dimensão:** 5. Componentes e estados
- **O que se vê:** links “Fundadores”, “Por que treinar”, etc. com altura **32 px** (menor amostrado 31×32).
- **Evidência:** `medidas.json` › `alvosPequenos` (`li > a.inline-flex`) · dobra 12
- **Causa no código:** `LandingPage.tsx` footer — `className="inline-flex min-h-8 …"`
- **Sugestão:** `min-h-11` nos links de Navegação e Contato
- **Referência:** checklist dimensão 5 · alvo toque ≥ 44 px

#### M3. Tipografia dos horários na grade densa demais

- **Rotas:** `/` (escuro 1440 e 390)
- **Dimensão:** 1. Tipografia
- **O que se vê:** intervalos da aula em **10,4–12 px** dentro dos cards coloridos; cabeçalhos de dia também em 12 px. Legível no desktop com esforço; no mobile + scroll horizontal fica apertado.
- **Evidência:** [inicio-escuro-1440-3.png](ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/inicio-escuro-1440-3.png) · `textoPequeno` (`span.mt-0.5`, `div.grid > div.px-2`)
- **Causa no código:** `ScheduleGrid.tsx` — `text-[0.65rem]` no range; cabeçalhos de coluna compactos
- **Sugestão:** range sempre `text-xs tabular-nums`; manter compactação só no eixo de horas
- **Referência:** DESIGN.md grade · tipografia interface ≥ 14 px quando possível; 12 px aceitável em metadado se contraste OK

### Baixa

#### B1. Badges de plano a 10,4 px

- **Rotas:** `/` (escuro)
- **Dimensão:** 1. Tipografia
- **O que se vê:** “Exclusivo” / “Regular” em `text-[0.65rem]` (~10,4 px).
- **Evidência:** `medidas.json` › `textoPequeno` (`span.rounded-full`)
- **Causa no código:** `LandingPage.tsx` pricing badges
- **Sugestão:** `text-xs` (12 px) com o mesmo tracking

#### B2. Nota de preços e períodos em 12 px

- **Rotas:** `/` (escuro)
- **Dimensão:** 1. Tipografia
- **O que se vê:** “Pagamento mês a mês”, nota “Valores em reais…” em 12 px — aceitável como metadado se contraste muted OK.
- **Evidência:** `textoPequeno` (`p.mt-2`, `p.mt-8`)
- **Causa no código:** `LandingPage.tsx` pricing
- **Sugestão:** opcional `text-xs` → `text-sm` na nota final

#### B3. Login: campos quase invisíveis no card

- **Rotas:** `/login` (escuro 1440 e 390)
- **Dimensão:** 5. Componentes e estados
- **O que se vê:** inputs escuros com borda fraca sobre card escuro; formulário ok, mas o campo some no fundo.
- **Evidência:** [login-escuro-1440.png](ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/login-escuro-1440.png) · [login-escuro-390.png](ui-audit/2026-11-26-04-56-38-kratos-bjj-ui-audit/login-escuro-390.png)
- **Causa no código:** `AdminLoginPage` + `Input` shadcn (`border-input` baixo contraste)
- **Sugestão:** borda `border-gold/25` ou `border-border` mais explícita no form de login

## Checklist por dimensão

| Dimensão | Estado | Achados |
|---|---|---|
| 1. Tipografia | parcial | M3, B1, B2 |
| 2. Cor e contraste | falhou | A1 |
| 3. Espaçamento | parcial | M1 |
| 4. Alinhamento | OK | — |
| 5. Componentes e estados | parcial | M2, B3 |
| 6. Layout responsivo | parcial | M1 (scroll horizontal da grade = intencional DESIGN.md) |
| 7. Imagens e mídia | OK | hero / logo |
| 8. Conteúdo e microcópia | OK | — |
| 9. Tema | OK | só-escuro renderizado (`#0a0a0a`) |
| 10. Consistência com o DESIGN.md | parcial | sticky e cores de turma precisam ajuste fino |

## Backlog sugerido

- Card “polir grade + sticky mobile + contraste turmas”
- Opcional: reduzir logo duplicado no hero (nav já carrega marca) — fora deste teto; brief pede marca forte

## O que não foi visto

- `/admin` — requer Auth; sem credenciais de teste no ambiente do script (não lidas de `.env`).
- Tema claro — produto é só-escuro (`docs/DESIGN.md`).
- Estados loading/erro de CMS, menu mobile aberto, FAQ expandida além da 01.

---

Nenhuma mudança foi feita no projeto e nada foi escrito no GitHub.
