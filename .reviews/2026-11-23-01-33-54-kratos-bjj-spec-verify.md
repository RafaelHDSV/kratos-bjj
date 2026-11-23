# Verificação de spec — kratos-bjj

| Campo | Valor |
|---|---|
| Repositório | RafaelHDSV/kratos-bjj (`main` @ `fe4dfbe`) |
| Spec usada | issue GitHub [#1](https://github.com/RafaelHDSV/kratos-bjj/issues/1) — `[EPIC] Kratos BJJ — landing + CMS leve para a academia em Votorantim` |
| Data | 23/11/2026 01:41:35 |
| Rotas/fluxos | `/` , `/login` , `/admin/login` → `/login` , `/admin` (redirect sem sessão) |
| Checks rodados | `yarn check:whatsapp` OK · `yarn build` OK · `yarn lint` OK · `test` n/a (sem script) · `yarn dev` já ativo em :3333 (PID 29412; não iniciado por esta verificação) |
| Browser | usado em `/`, `/login`, `/admin`, `/admin/login` (desktop 1280 e mobile 390) |
| Veredito | passou com ressalvas |

## Resumo

- A epic pedia LP pública com marca/CTA, conteúdo (horários + textos) via Supabase, CMS admin para editar texto e horário sem redeploy, gate de WhatsApp, repo privado com `.env.example` + `docs/context.md`, e exclusão de matrícula/blog/área do aluno.
- Verificado no browser: LP carrega (mobile e desktop) com marca, headline, WhatsApp e Instagram; login existe; `/admin` protege e redireciona sem sessão; build/lint/check-whatsapp passam; horários existem no Supabase e a LP os exibe.
- Ressalvas: textos das seções principais ficam hardcoded em `src/content/site.ts` (CMS admin não edita texto de seção); fluxo autenticado de editar e ver na LP **não** foi exercido ao vivo — sem credenciais admin nesta execução.

| Status | Critérios |
|---|---|
| atendido | 4 |
| parcial | 2 |
| não verificado | 0 |
| não atendido | 0 |

## Critérios de aceite × realidade

| # | Critério (da spec) | Status | Evidência |
|---|--------------------|--------|-----------|
| 1 | LP pública carrega no mobile e desktop com marca, headline, CTA WhatsApp e link Instagram. | atendido | Browser `http://localhost:3333/`: H1 `Kratos BJJ`, lead do hero, CTA `Garanta sua vaga` → `https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ`, Instagram → `https://www.instagram.com/kratosbjjvotorantim/`; nav desktop com links Fundadores…Local; viewport mobile 390 com menu hamburger. Capturas: `C:\Users\rafae\AppData\Local\Temp\cursor\screenshots\spec-verify-landing-desktop.png`, `spec-verify-landing-desktop-1280.png`. |
| 2 | Grade de horários e textos das seções principais vêm do Supabase (não só hardcoded). | parcial | Horários: `useCms` lê `kratos_schedules` (`src/lib/cms/useCms.ts:43-46`); API anon retornou `schedules_count=6` (Segunda Infantil 18:00–19:00 etc.); LP mostrou a mesma grade. Textos: `LandingPage` importa `SITE` de `src/content/site.ts` (ex.: `heroTitle`/`heroLead` em `LandingPage.tsx:184-187`); admin e `useCms` **não** leem `kratos_site_copy` (docs/banco-de-dados.md: tabela legada; migration linha 77). |
| 3 | Admin autenticado consegue alterar um texto e um horário e ver o resultado na LP sem novo deploy de código. | parcial | Código: `AdminDashboardPage` edita links/horários/galeria (`saveSchedule` ~L65–81; título UI “Links · Horários · Fotos da equipe” L184); **não** há formulário de textos de seção. Auth: `/admin` sem sessão → redirect `/login` (browser); `/login` exibe e-mail/senha (`AdminLoginPage.tsx`). Bloqueio: sem credenciais admin — edição autenticada e reflexão na LP **não** exercidas ao vivo. |
| 4 | Produção não sobe com URL de WhatsApp placeholder. | atendido | `yarn build` inclui `scripts/check-whatsapp.mjs`; saída: `check-whatsapp: ok (https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ)`; `yarn build` exit 0. Fallback em `src/lib/cms/fallback.ts:5-6` é URL real de comunidade, não placeholder bloqueado pelo script. |
| 5 | Repo `kratos-bjj` privado com `.env.example` (sem segredos) e docs mínimos (`docs/context.md`). | atendido | `gh repo view` → `isPrivate=true` / `PRIVATE`; `.env.example` com placeholders (`YOUR_PROJECT`, `your_anon_key`); grep sem `eyJ`/`service_role`/link Zap; `docs/context.md` presente. |
| 6 | Sem matrícula paga, área do aluno ou blog na v1. | atendido | `src/App.tsx:9-16` só `/`, `/login`, `/admin`, legal; grep em `src/` sem rotas `blog`/`aluno`/`matricula`/`pagamento`. Menção a preço fundador é copy de marketing em `site.ts`, não fluxo de pagamento. |

## Achados

### Alta

_(nenhum)_

### Média

#### M1. Textos das seções principais não vêm do CMS / não são editáveis no admin

- **Critério:** #2, #3
- **Tipo:** RC
- **O que se observou:** A epic exige textos das seções principais no Supabase e que o admin altere “um texto” sem deploy. O produto entrega horários/links/galeria via Supabase, mas copy da LP está fixa em `src/content/site.ts`; `kratos_site_copy` existe no banco (`site_copy_count=5`) e não é consumida pelo front.
- **Evidência:** `src/content/site.ts:1` (“não editáveis no admin”); `src/lib/cms/useCms.ts:43-47` (só links/schedules/gallery); `AdminDashboardPage.tsx` sem seção de textos; `docs/banco-de-dados.md` e migration L77.
- **Causa provável no código:** decisão de content layer só para schedules/links/gallery; `SITE` hardcoded na LP.
- **Sugestão:** ligar `kratos_site_copy` (ou equivalente) no `useCms` + CRUD no admin, ou atualizar a epic/critérios se textos fixos forem decisão consciente de v1.

#### M2. Fluxo autenticado CMS → LP não exercido ao vivo

- **Critério:** #3
- **Tipo:** dúvida
- **O que se observou:** Proteção de rota e tela de login funcionam; CRUD de horário existe no código. Não há credenciais nesta verificação para login, salvar horário e confirmar mudança na LP sem rebuild.
- **Evidência:** browser `/admin` → `/login`; captura `spec-verify-login.png`; ausência de usuário/senha de teste no brief.
- **Causa provável no código:** N/A (bloqueio de verificação).
- **Sugestão:** reexecutar com conta admin de staging e checar round-trip horário (e texto, se/quando existir).

### Baixa

#### B1. Docs de produto (`especificacao.md`) ainda stub vs `context.md` atualizado

- **Critério:** #5 (docs mínimos — `context.md` atende; qualidade do restante)
- **Tipo:** melhoria
- **O que se observou:** `docs/context.md` está útil; `docs/especificacao.md` ainda com placeholders (“Descreva o problema…”).
- **Evidência:** `docs/especificacao.md:11-25`
- **Causa provável no código:** living docs incompletos fora do hub.
- **Sugestão:** preencher `especificacao.md` para bater com o estado real (textos fixos vs CMS parcial).

## Bloqueios de verificação

1. **Credenciais admin ausentes** — não foi possível autenticar em `/login`, abrir `/admin` autenticado, alterar horário/texto e validar na LP sem deploy. Afeta a parte “ao vivo” do critério #3 (código da UI de horário foi inspecionado; edição real ficou parcialmente coberta).
2. **Script `test` inexistente** — `package.json` sem `test`; marcado n/a (não falha).
3. **Dev server pré-existente** — `http://localhost:3333` já respondia 200 (terminal PID 29412). Esta verificação **não** matou o processo (não o iniciou). Para parar: `Stop-Process -Id 29412` (ou Ctrl+C no terminal do Vite).

## Veredito

**passou com ressalvas** — a LP pública, o gate de WhatsApp, o repo/docs mínimos e a exclusão de matrícula/blog/aluno batem com a epic; o CMS leve entrega horários/links, mas não os textos de seção via Supabase/admin, e o round-trip autenticado na LP não foi comprovado sem credenciais. Análise para a pessoa — não libera commit e não é gate de qualidade.
