# Frontend — Kratos BJJ

> **Para que serve:** mapa de rotas e UI.
> **Fonte da verdade:** `src/App.tsx`, `src/pages/**`.
> **Relacionados:** [context](context.md) · [DESIGN](DESIGN.md)

## Rotas

| Path | Página |
|------|--------|
| `/` | Landing |
| `/login` | Login CMS |
| `/admin` | Dashboard CMS (auth) |
| `/admin/login` | Redirect → `/login` |
| `/privacidade`, `/termos` | Legal (@vieira/institucional) |

## Stack UI

- Tailwind 4 (`src/index.css`) + tokens ouro/preto (logo)
- Tipografia: Cinzel + Source Sans 3
- Textos: fixos em `src/content/site.ts` (sem edição no admin)
- CMS (`useCms` / admin): **links**, **horários**, **fotos da equipe** (não feed Instagram)
- LP: ritmo Renzo-like; WhatsApp só no hero, Fundadores, dúvidas da grade, sticky e FAB
- Grade: `ScheduleGrid` — matriz dia × horário a partir do CMS
- Assets: `public/brand/`, `public/gallery/` (professor, equipe…)
- Build: `scripts/check-whatsapp.mjs` bloqueia WhatsApp placeholder
- Analytics: `VieiraAnalytics` em `main.tsx` (sem contador de visitas na LP)
