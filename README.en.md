<p align="center">
  <img src="public/brand/logo.jpg" alt="Kratos BJJ" width="150">
</p>

<p align="center">
  <strong>Website for Kratos BJJ, a jiu-jitsu academy in Votorantim, Brazil: schedule, prices and the WhatsApp community in one place.</strong><br>
  The coach edits links, schedule and prices from an admin panel, with no deploy needed.
</p>

<p align="center">
  <img alt="Private" src="https://img.shields.io/badge/status-private-1a1a1a">
  <img alt="React" src="https://img.shields.io/badge/React-18-C9A227?logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7-C9A227?logo=vite&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-C9A227?logo=typescript&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres-C9A227?logo=supabase&logoColor=white">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/inicio-escuro.png">
    <img src="assets/screenshots/inicio.png" alt="Kratos BJJ landing hero" width="560">
  </picture>
</p>

<p align="center">
  <a href="README.md">🇧🇷 Português</a> · 🇺🇸 English
</p>

## 🤔 The problem

The January 2027 opening and the WhatsApp community lived only on Instagram: anyone who does not open the app never sees schedule, price or how to reach the academy. Parents and beginners want a stable URL; the coach needs to change the grid without asking for a deploy.

**Kratos BJJ** ships the black-and-gold landing with a community CTA and an `/admin` that edits what actually changes.

## ✨ What only it guarantees

| | |
|---|---|
| 🥋 **Brand in the first viewport** | Cinematic hero, 2027 opening and WhatsApp + Instagram CTAs — not a feed-only funnel. |
| 📅 **Sun–Sat grid live** | 7 fallback classes (Adult, Kids, Women, Nogi); editable in the CMS without a rebuild. |
| 💰 **4 plans with live prices** | Founder + Monthly + Quarterly + Semiannual; values in `kratos_site_copy`, not hard-coded in admin. |
| 🔐 **Admin without public signup** | `/login` with email/password (Supabase Auth); links, schedule and coach photo. |
| ❓ **7 answers ready** | FAQ covers beginners, gi, kids, opening, price, women's class and a trial session. |

## 🧭 How it's used

1. **Open** the landing and join the community on WhatsApp (or follow on Instagram).
2. **Check** founders, Sun–Sat grid, coach, prices and location — all on one page.
3. **In admin**, sign in at `/login` and update links, prices, schedule and the coach photo.
4. **Publish** on Vercel; the SPA rewrite is already in place — the rest lives in `docs/ambiente-e-operacao.md`.

<details>
<summary><strong>📸 See the screens</strong></summary>
<br>

<table>
  <tr>
    <td width="50%"><a href="assets/screenshots/fundadores.png"><img src="assets/screenshots/fundadores.png" alt="Founding cohort"></a><br><sub><b>Founders</b>: pre-opening offer and WhatsApp CTA</sub></td>
    <td width="50%"><a href="assets/screenshots/horarios.png"><img src="assets/screenshots/horarios.png" alt="Class schedule"></a><br><sub><b>Schedule</b>: Sun–Sat grid with color-coded cohorts</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="assets/screenshots/precos.png"><img src="assets/screenshots/precos.png" alt="Plans and prices"></a><br><sub><b>Prices</b>: four plans, Founder featured</sub></td>
    <td width="50%"><a href="assets/screenshots/login.png"><img src="assets/screenshots/login.png" alt="Admin login"></a><br><sub><b>Login</b>: panel access (links, schedule, photo)</sub></td>
  </tr>
</table>

</details>

## 🚀 Run it

**You need:** Node 22+, Yarn 1, a Supabase project (`projects-v1`).

```bash
cp .env.example .env   # VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
yarn
yarn dev               # http://localhost:3333
```

Variables, Auth admin and deploy: [`docs/ambiente-e-operacao.md`](docs/ambiente-e-operacao.md) (in Portuguese).

## 🧰 Everyday commands

| Command | What for |
|---|---|
| `yarn dev` | Vite on port 3333 |
| `yarn build` | WhatsApp gate + `tsc` + production bundle |
| `yarn preview` | Serve the local build |
| `yarn lint` | ESLint on the front |
| `yarn format` | Prettier on `src/` |

## 📚 Documentation

The docs are in Portuguese.

| To | Read |
|---|---|
| Understand the project and find the right document | [`docs/context.md`](docs/context.md) |
| Product scope | [`docs/especificacao.md`](docs/especificacao.md) |
| Routes, LP and admin | [`docs/frontend.md`](docs/frontend.md) |
| `kratos_*` tables and CMS | [`docs/banco-de-dados.md`](docs/banco-de-dados.md) |
| Tokens and visual language | [`docs/DESIGN.md`](docs/DESIGN.md) |
| Auth and RLS | [`docs/seguranca.md`](docs/seguranca.md) |
| Run, test and publish | [`docs/ambiente-e-operacao.md`](docs/ambiente-e-operacao.md) |

## 🔐 Governance

- **Private** repository; academy content for Kratos BJJ use.
- Code under [MIT](./LICENSE) (c) 2026 Rafael Vieira.
- No lockup in `assets/logos/` yet — when it exists, use the `logo` skill and replace the title above with a `<picture>`.
