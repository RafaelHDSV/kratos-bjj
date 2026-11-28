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
| `kratos_gallery` | Foto do **professor** (`url`, `alt`, `sort`) — a LP usa só a primeira; não posts do Instagram |
| `kratos_site_copy` | Preços CMS: `price_fundador`, `price_mensal`, `price_trimestral`, `price_semestral` (textos longos da LP continuam em `site.ts`) |
| `kratos_admins` | Allowlist de admins do CMS (`user_id` → `auth.users`). Sem policies: inacessível pela API |

Função: `public.kratos_is_admin()` (`security definer`, `search_path = ''`) — executável só por `authenticated`.

## RLS

- `SELECT`: `anon` + `authenticated`
- Escrita (`*_write_admin`): `authenticated` **e** `kratos_is_admin()` — não basta estar logado no Auth compartilhado

SQL de referência: `supabase/migrations/20261121_kratos_cms.sql` (tabelas) e `supabase/migrations/20261128_kratos_admin_allowlist.sql` (allowlist + policies de escrita). Admins não são inseridos em migration; ver [seguranca](seguranca.md).
