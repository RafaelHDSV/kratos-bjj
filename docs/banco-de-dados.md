# Banco de dados — Kratos BJJ

> **Para que serve:** schema CMS no Supabase compartilhado.
> **Fonte da verdade:** migrations aplicadas em `projects-v1` + `src/lib/supabase/types.ts`.
> **Relacionados:** [context](context.md) · [seguranca](seguranca.md)

## Projeto

- Supabase: **projects-v1** (`vexgvejsimlfenyboszy`)
- Prefixo: `kratos_`

## Tabelas

| Tabela | Uso |
|--------|-----|
| `kratos_schedules` | Grade de horários |
| `kratos_links` | `whatsapp_url`, `instagram_url`, `maps_url` |
| `kratos_gallery` | Fotos da **equipe/professor** (`url`, `alt`, `sort`) — não posts do Instagram |
| `kratos_site_copy` | Legado no banco; **não** usado pelo front (textos em `site.ts`) |

## RLS

- `SELECT`: `anon` + `authenticated`
- Escrita: apenas `authenticated`

SQL de referência: `supabase/migrations/20261121_kratos_cms.sql`
