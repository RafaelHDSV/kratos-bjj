# Verificação de spec — kratos-bjj

| Campo | Valor |
|---|---|
| Repositório | RafaelHDSV/kratos-bjj (`main` @ `94fffd6`) — working tree: só untracked `.reviews/_spec-cache-kratos-bjj-issue-1.{md,json}` (não afeta critérios) |
| Spec usada | issue GitHub [#1](https://github.com/RafaelHDSV/kratos-bjj/issues/1) — fonte da cadeia (snapshot local `.reviews/_spec-cache-kratos-bjj-issue-1.md`) |
| Data | 26/11/2026 04:40:00 |
| Rotas/fluxos | `/` , `/login` , `/admin` |
| Checks rodados | `yarn check:whatsapp` OK · `yarn lint` OK · `yarn build` FALHOU (`tsc -b`) · test n/a (sem script `test` no `package.json`) · `yarn dev` OK em `http://localhost:3335` (3333/3334 ocupados por outros processos) |
| Browser | usado em `/`, `/login`, `/admin` (dev em `:3335`) |
| Veredito | falhou |

## Resumo

- A spec (#1 §9) pede LP pública com CTAs, conteúdo vivo no Supabase, CMS autenticado, gate de WhatsApp, repo privado com docs, e sem matrícula/aluno/blog.
- LP, login, proteção de `/admin`, gate de WhatsApp, privacidade do repo e ausência de matrícula/blog foram confirmados com evidência.
- Gaps restantes: textos das seções principais hardcoded (`site.ts`) — A2 aceito pelo dono; **`yarn build` quebrava em TypeScript** (A1; corrigido depois no workspace). Round-trip admin→LP (M1/#3) **re-verificado e atendido** com sessão autenticada.

| Status | Critérios |
|---|---|
| atendido | 5 |
| parcial | 1 |
| não verificado | 0 |
| não atendido | 0 |

## Critérios de aceite × realidade

| # | Critério (da spec) | Status | Evidência |
|---|--------------------|--------|-----------|
| 1 | LP pública carrega no mobile e desktop com marca, headline, CTA WhatsApp e link Instagram. | atendido | Browser em `http://localhost:3335/`: H1 "Kratos BJJ", eyebrow abertura/Votorantim, CTAs "Entrar na comunidade" → `https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ` e "Instagram" → `https://www.instagram.com/kratosbjjvotorantim/` (`target=_blank`). Mobile (viewport estreito + FAB WhatsApp) e desktop 1280×800 (nav completa). Captura: `c:\Users\rafae\AppData\Local\Temp\cursor\screenshots\spec-verify-landing-mobile.png`. Código: `src/pages/LandingPage.tsx` (~261–279). |
| 2 | Grade de horários e textos das seções principais vêm do Supabase (não só hardcoded). | parcial | Grade: `useCms` lê `kratos_schedules` (`src/lib/cms/useCms.ts:58-62`); no browser, `supabase.from('kratos_schedules')` retornou `count=8` (ex.: Segunda Adulto 20:30–21:30). Preços: `kratos_site_copy` (`price_*`) via `resolvePricing`. **Mas** hero/VIP/benefícios/professor/FAQ ficam em `src/content/site.ts` (comentário L1: "não editáveis no admin"); `docs/context.md` e `docs/especificacao.md` confirmam. No Supabase há chaves `hero_headline`, `vip_title`, `benefits_title`, etc. (17 rows) **não consumidas** pela LP — só `price_*` entram no front. |
| 3 | Admin autenticado consegue alterar um texto e um horário e ver o resultado na LP sem novo deploy de código. | atendido | Round-trip em 26/11/2026 (sessão autenticada do dono, `localhost:3334`): Mensal `100→177` + status “Preços salvos.”; Quarta Nogi fim `21:30→21:45` + “Horário atualizado.”; reload `/` sem rebuild → LP mostrou **R$ 177 /mês** (plano Mensal) e célula Quarta **Nogi 20:30 – 21:45**. Revertido em seguida (Mensal 100, fim 21:30). Nota: “texto” na prática = preço CMS (`kratos_site_copy`); copy de seções permanece em `site.ts` (A2 aceito). |
| 4 | Produção não sobe com URL de WhatsApp placeholder. | atendido | `yarn check:whatsapp` → `check-whatsapp: ok (https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ)`. Script no pipeline: `package.json` `"build": "node scripts/check-whatsapp.mjs && tsc -b && vite build"`. Fallback real em `src/lib/cms/fallback.ts:4-7`; bloqueios de placeholder em `scripts/check-whatsapp.mjs:16-23`. (Nota: o `yarn build` atual falha depois do gate, por TS — ver Achados A1.) |
| 5 | Repo `kratos-bjj` privado com `.env.example` (sem segredos) e docs mínimos (`docs/context.md`). | atendido | `gh repo view` / API: `private: true`. `.env.example` com placeholders (`YOUR_PROJECT`, `your_anon_key`). `docs/context.md` presente. |
| 6 | Sem matrícula paga, área do aluno ou blog na v1. | atendido | Rotas em `src/App.tsx`: só `/`, `/login`, `/admin`, legais e 404. Grep em `src/` sem rotas `/blog`, área do aluno, signup público ou checkout. Login admin sem self-signup (`AdminLoginPage.tsx`). |

## Achados

### Alta

#### A1. `yarn build` falha no TypeScript — produção não empacota

- **Critério:** #4 (caminho de produção / go-live implícito da fase 3)
- **Tipo:** RC
- **O que se observou:** `yarn build` passou o gate WhatsApp e parou em `tsc -b` com erros de tipo em preços (`pricing.ts:109` — `string` vs literal `"99"`) e `LandingPage.tsx:568` (`priceLabel` em tipo `never`). Exit code 1.
- **Evidência:** saída de `yarn build` (PID sessão 513901): erros TS2322 em `src/lib/cms/pricing.ts(109,5)` e TS2339 em `src/pages/LandingPage.tsx(568,33)`.
- **Causa provável no código:** `resolvePricing` alarga `price` para `string` e incompatível com o tipo readonly de `SITE.pricingPlans`; ramo `plan.priceLabel` sem propriedade no tipo.
- **Sugestão:** corrigir tipagem em `src/lib/cms/pricing.ts` (`ResolvedPricing.pricingPlans`) e remover ou tipar o ramo `priceLabel` em `LandingPage.tsx`; reexecutar `yarn build`.

#### A2. Textos das seções principais não vêm do Supabase na LP

- **Critério:** #2
- **Tipo:** RC
- **O que se observou:** DB tem copy de seções (`hero_headline`, `vip_title`, …) mas a LP renderiza `SITE` de `site.ts`. Admin edita só preços/links/grade/foto — não a copy das seções.
- **Evidência:** `src/content/site.ts:1`; `docs/especificacao.md` (“Textos de marketing fixos”); query browser a `kratos_site_copy` listou keys de seção + `price_*`; `PRICE_FIELDS` em `src/lib/cms/pricing.ts:3-28`.
- **Causa provável no código:** escopo do CMS foi estreitado em relação ao épico §5.1/§5.2 sem atualizar o critério #1 da issue (ou sem ligar as keys legadas ao front).
- **Sugestão:** ou ligar `kratos_site_copy` às seções na LP/admin, ou formalizar na issue que só grade/preços/links são CMS (e marcar o critério como mudado).

### Média

#### M1. Round-trip admin → LP — fechado

- **Critério:** #3
- **Tipo:** dúvida (resolvida)
- **O que se observou:** Com login do dono, preço Mensal e fim do Nogi de Quarta persistiram no Supabase e apareceram na LP após reload, sem rebuild. Valores de teste revertidos.
- **Evidência:** status admin “Preços salvos.” / “Horário atualizado.”; LP `/?m1=1` com Mensal **177** e Quarta **20:30 – 21:45**.
- **Causa provável no código:** N/A — bloqueio era só ausência de credenciais no 1º run.
- **Sugestão:** nenhuma; critério #3 marcado `atendido`.

### Baixa

#### B1. Porta documentada 3333 estava ocupada

- **Critério:** n/a (operação local)
- **Tipo:** melhoria
- **O que se observou:** `yarn dev` subiu em `:3335` porque `:3333` e `:3334` já respondiam (3333 sem “Kratos” no HTML).
- **Evidência:** log Vite “Port 3333 is in use…”; probe HTTP 3333 vs 3335.
- **Causa provável no código:** outro processo na máquina.
- **Sugestão:** liberar 3333 ou documentar a porta efetiva no runbook da verificação.

## Bloqueios de verificação

- ~~Credenciais de admin~~ — levantado no follow-up M1 (sessão do dono em `localhost:3334/admin`).
- Script `test` ausente no `package.json` → checks de teste `n/a` (não é falha).
- Dev server: 1º run em `:3335`; follow-up M1 em `:3334` (3333 = outro projeto).

## Veredito

**falhou** — o pipeline de produção (`yarn build`) não passa por erros TypeScript, e o critério de conteúdo vivo no Supabase para textos das seções principais permanece só parcial; os demais critérios de §9 estão atendidos ou parcialmente cobertos. Análise para a pessoa — não libera commit (git-github § 1.3) e não é o gate de qualidade (ship-gate).
