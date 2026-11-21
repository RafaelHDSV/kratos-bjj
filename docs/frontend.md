# Frontend — Kratos BJJ

> **Para que serve:** mapa de rotas e UI.
> **Fonte da verdade:** `src/App.tsx`, `src/pages/**`.
> **Relacionados:** [context](context.md) · [DESIGN](DESIGN.md)

## Rotas

| Path | Página |
|------|--------|
| `/` | Landing |
| `/admin/login` | Login CMS |
| `/admin` | Dashboard CMS (auth) |
| `/privacidade`, `/termos` | Legal (@vieira/institucional) |

## Stack UI

- Tailwind 4 (`src/index.css`) + tokens ouro/preto
- Componentes shadcn leves em `src/components/ui/`
- Conteúdo via `useCms` → Supabase, com fallback local
