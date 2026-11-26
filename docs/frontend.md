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
- Textos: fixos em `src/content/site.ts` (tom espartano; SEO + LP + vazios da grade; sem edição no admin)
- CMS (`/admin`): links com rótulos humanos (WhatsApp, Instagram, Maps); horários por dia/turma/`type=time` sem observações; só a foto do professor (sem galeria de equipe)
- LP: Hero → Fundadores → Benefícios → Grade → Professor → Preços → Local → FAQ
- CTAs de plano: `whatsappHref` (`src/lib/whatsapp.ts`) com mensagem pronta; se o CMS for grupo (`chat.whatsapp.com`), usa `wa.me/?text=`
- Sem seções Abertura/Modalidades (redundantes)
- Grade: `ScheduleGrid` — Dom–Sáb; só horas com aula; card com `início – fim`; linhas de hora sobre os cards; linha “agora”
- Assets: `public/brand/`, `public/gallery/professor-rodrigo.jpg`
- Build: `scripts/check-whatsapp.mjs` bloqueia WhatsApp placeholder
- Analytics: `VieiraAnalytics` em `main.tsx` (sem contador de visitas na LP)
