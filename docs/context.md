# Kratos BJJ — contexto

> **Para que serve:** hub obrigatório da regra `ai-context` — o que o projeto é e para qual documento ir antes de editar código.
> **Fonte da verdade:** os documentos do índice; cada um declara os arquivos de código que descreve.
> **Relacionados:** [especificacao](especificacao.md) · [ambiente-e-operacao](ambiente-e-operacao.md) · [DESIGN](DESIGN.md) · [banco-de-dados](banco-de-dados.md)

Leia este arquivo no início de qualquer prompt. Detalhe técnico vive no documento dono, não aqui.

**Pacote:** `kratos-bjj` | **Ano:** 2026 | **Issue:** [kratos-bjj#1](https://github.com/RafaelHDSV/kratos-bjj/issues/1)

## Objetivo

Landing da academia **Kratos BJJ** (Votorantim) com CTA WhatsApp/Instagram e CMS leve (textos, horários, links) no Supabase para o professor editar sem deploy. Público: visitantes e pais; admin: Rafael (e depois o professor).

## Stack

| Camada | Tecnologia |
|---|---|
| Front | React 18, Vite 7, TypeScript, Tailwind 4, shadcn (Radix), React Router |
| Back | N/A (SPA + Supabase) |
| Banco | Supabase Postgres (`projects-v1`), tabelas `kratos_*` |
| Tooling | Yarn, Node ≥ 22, Vercel |

## Portas e URLs

| Serviço | Desenvolvimento | Produção |
|---|---|---|
| Front | http://localhost:3333 | `*.vercel.app` (domínio custom depois) |
| Admin | http://localhost:3333/login → `/admin` | `/login`, `/admin` |
| Supabase | projects-v1 | mesmo |

## Decisões fixas

1. Visual escuro + ouro (referência Instagram @kratosbjjvotorantim).
2. CTA primário WhatsApp (default: comunidade da bio); Instagram secundário.
3. CMS em `kratos_schedules`, `kratos_links`, `kratos_gallery` (foto do professor) e `kratos_site_copy` (preços) com RLS; demais textos da LP no código.
4. Auth admin: e-mail + senha (Supabase Auth); sem signup público; escrita só para a allowlist `kratos_admins`.
5. Scaffold Vieira (`vieira front`) + Tailwind/shadcn no lugar do SASS de UI.

## Estado atual

- LP + admin CMS (links, preços, horários, foto do professor) — demais textos fixos em `site.ts`.
- Galeria = só professor na LP (sem grade de equipe / feed Instagram).
- Admin: só contas na allowlist `kratos_admins` (Auth do projects-v1 é compartilhado; RLS bloqueia escrita dos demais). Hoje: Rafael; professor depois.
- Tema só-escuro com `--vi-*` ouro; gate WhatsApp no `yarn build`.

## Índice

| Documento | Conteúdo | Quando ler |
|---|---|---|
| [context.md](context.md) | Este hub | Sempre |
| [especificacao.md](especificacao.md) | Produto | Escopo |
| [banco-de-dados.md](banco-de-dados.md) | Tabelas `kratos_*` | Schema/CMS |
| [frontend.md](frontend.md) | Rotas e UI | LP/admin |
| [ambiente-e-operacao.md](ambiente-e-operacao.md) | Env, deploy | Rodar/publicar |
| [DESIGN.md](DESIGN.md) | Tokens | Visual |
| [seguranca.md](seguranca.md) | Auth/RLS | Admin |
| [README.md](../README.md) | Pitch | Onboarding |

## Manutenção

Código vence documentação. Atualize o dono no mesmo turno em que o produto mudar.
