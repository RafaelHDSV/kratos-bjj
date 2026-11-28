<p align="center">
  <img src="public/brand/logo.jpg" alt="Kratos BJJ" width="150">
</p>

<p align="center">
  <strong>Site da academia de jiu-jitsu Kratos BJJ, em Votorantim: horários, preços e a comunidade do WhatsApp num só lugar.</strong><br>
  O professor edita links, horários e preços por um painel, sem depender de deploy.
</p>

<p align="center">
  <img alt="Privado" src="https://img.shields.io/badge/status-privado-1a1a1a">
  <img alt="React" src="https://img.shields.io/badge/React-18-C9A227?logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7-C9A227?logo=vite&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-C9A227?logo=typescript&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres-C9A227?logo=supabase&logoColor=white">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/inicio-escuro.png">
    <img src="assets/screenshots/inicio.png" alt="Hero da landing Kratos BJJ" width="560">
  </picture>
</p>

<p align="center">
  🇧🇷 Português · <a href="README.en.md">🇺🇸 English</a>
</p>

## 🤔 O problema

A inauguração em janeiro de 2027 e a comunidade WhatsApp estavam presas ao Instagram: quem não abre o app não vê horário, preço nem como falar com a academia. Pais e iniciantes pedem um endereço estável; o professor precisa mudar a grade sem pedir deploy.

**Kratos BJJ** entrega a landing em preto e ouro com CTA para a comunidade e um `/admin` que edita o que muda de verdade.

## ✨ O que só ele garante

| | |
|---|---|
| 🥋 **Marca no primeiro viewport** | Hero cinematográfico, abertura 2027 e CTAs WhatsApp + Instagram — sem funil só do feed. |
| 📅 **Grade Dom–Sáb no ar** | 7 aulas no fallback (Adulto, Infantil, Feminino, Nogi); editáveis no CMS sem rebuild. |
| 💰 **4 planos com preço vivo** | Fundador + Mensal + Trimestral + Semestral; valores em `kratos_site_copy`, não hardcode no admin. |
| 🔐 **Admin sem signup público** | `/login` com e-mail/senha (Supabase Auth); links, horários e foto do professor. |
| ❓ **7 respostas prontas** | FAQ na LP cobre iniciante, kimono, infantil, abertura, preço, feminino e aula experimental. |

## 🧭 Como usar

1. **Abra** a landing e entre na comunidade pelo WhatsApp (ou siga no Instagram).
2. **Confira** fundadores, grade Dom–Sáb, professor, preços e local — tudo na mesma página.
3. **No admin**, autentique em `/login` e atualize links, preços, horários e a foto do professor.
4. **Publique** na Vercel; a SPA já tem rewrite — o resto está em `docs/ambiente-e-operacao.md`.

<details>
<summary><strong>📸 Ver as telas</strong></summary>
<br>

<table>
  <tr>
    <td width="50%"><a href="assets/screenshots/fundadores.png"><img src="assets/screenshots/fundadores.png" alt="Turma fundadora"></a><br><sub><b>Fundadores</b>: condição pré-inauguração e CTA WhatsApp</sub></td>
    <td width="50%"><a href="assets/screenshots/horarios.png"><img src="assets/screenshots/horarios.png" alt="Grade de horários"></a><br><sub><b>Horários</b>: grade Dom–Sáb com turmas por cor</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="assets/screenshots/precos.png"><img src="assets/screenshots/precos.png" alt="Planos e preços"></a><br><sub><b>Preços</b>: quatro planos, Fundador em destaque</sub></td>
    <td width="50%"><a href="assets/screenshots/login.png"><img src="assets/screenshots/login.png" alt="Login do painel admin"></a><br><sub><b>Login</b>: acesso ao painel (links, horários, foto)</sub></td>
  </tr>
</table>

</details>

## 🚀 Rodar

**Precisa de:** Node 22+, Yarn 1, projeto Supabase (`projects-v1`).

```bash
cp .env.example .env   # VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY
yarn
yarn dev               # http://localhost:3333
```

Variáveis, admin Auth e deploy: [`docs/ambiente-e-operacao.md`](docs/ambiente-e-operacao.md).

## 🧰 Comandos do dia a dia

| Comando | Para quê |
|---|---|
| `yarn dev` | Vite na porta 3333 |
| `yarn build` | Gate WhatsApp + `tsc` + bundle de produção |
| `yarn preview` | Serve o build local |
| `yarn lint` | ESLint no front |
| `yarn format` | Prettier em `src/` |

## 📚 Documentação

| Para | Leia |
|---|---|
| Entender o projeto e achar o documento certo | [`docs/context.md`](docs/context.md) |
| Escopo do produto | [`docs/especificacao.md`](docs/especificacao.md) |
| Rotas, LP e admin | [`docs/frontend.md`](docs/frontend.md) |
| Tabelas `kratos_*` e CMS | [`docs/banco-de-dados.md`](docs/banco-de-dados.md) |
| Tokens e visual | [`docs/DESIGN.md`](docs/DESIGN.md) |
| Auth e RLS | [`docs/seguranca.md`](docs/seguranca.md) |
| Rodar, testar e publicar | [`docs/ambiente-e-operacao.md`](docs/ambiente-e-operacao.md) |

## 🔐 Governança

- Repositório **privado**; conteúdo da academia para uso da Kratos BJJ.
- Código sob [MIT](./LICENSE) (c) 2026 Rafael Vieira.
- Sem lockup em `assets/logos/` ainda — quando existir, use o skill `logo` e troque o título acima pela `<picture>`.
