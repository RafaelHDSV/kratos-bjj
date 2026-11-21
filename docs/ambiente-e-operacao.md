# Ambiente e operação — Kratos BJJ

> **Para que serve:** como rodar e publicar.
> **Fonte da verdade:** `package.json`, `.env.example`, `vercel.json`.
> **Relacionados:** [context](context.md)

## Local

```bash
cp .env.example .env
# preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (projects-v1)
yarn
yarn dev   # http://localhost:3333
```

## Admin

1. No Supabase Auth (projects-v1), crie usuário e-mail/senha (Rafael).
2. Acesse `/admin/login`.

## Deploy

- Vercel: ligar o repo; env `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PUBLIC_URL`.
- SPA rewrite já em `vercel.json`.
