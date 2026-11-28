# Changelog

Todas as mudanças notáveis deste projeto serão documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Unreleased]

### Adicionado

- Allowlist `kratos_admins` e função `kratos_is_admin()` (`supabase/migrations/20261128_kratos_admin_allowlist.sql`).
- Tela "Sem acesso ao painel" para contas fora da allowlist.

### Alterado

- Login do `/admin` recusa contas que não são admin do CMS.
- `robots.txt` / `sitemap.xml` passam a usar a URL canônica (`VITE_PUBLIC_URL`, hoje `kratos-bjj.vercel.app`); `/login` e `/admin` ficam fora do crawl.
- Open Graph usa `/og.png` (1200×630) em vez do logo 150×150.

### Corrigido

- Escrita nas tabelas `kratos_*` não é mais liberada a todo usuário do Auth compartilhado.
