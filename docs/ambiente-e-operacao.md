# Ambiente e operação — Kratos BJJ

> **Para que serve:** como rodar e publicar.
> **Fonte da verdade:** `package.json`, `.env.example`, `vercel.json`, `scripts/write-seo-files.mjs`.
> **Relacionados:** [context](context.md)

## Local

```bash
cp .env.example .env
# preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (projects-v1)
yarn
yarn dev   # http://localhost:3333
```

## Admin

1. No Supabase Auth (projects-v1), crie usuário e-mail/senha.
2. Cadastre o usuário na allowlist `kratos_admins` (SQL em [seguranca](seguranca.md)); sem isso o login é recusado.
3. Acesse `/login`.

## Deploy

- Vercel: ligar o repo; env `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PUBLIC_URL`.
- SPA rewrite já em `vercel.json`.
- `VITE_PUBLIC_URL` é a URL canônica (hoje `https://kratos-bjj.vercel.app`). O build gera `robots.txt` e `sitemap.xml` a partir dela (`scripts/write-seo-files.mjs`). Ao trocar de domínio, atualize a env e redeploy.

## Indexação no Google

O código só deixa o site **pronto** para o crawler. A indexação em si é no [Google Search Console](https://search.google.com/search-console).

1. Confirme no ar: `https://kratos-bjj.vercel.app/robots.txt` e `/sitemap.xml` apontam para o mesmo host do site (não um domínio morto).
2. Search Console → **Adicionar propriedade** → prefixo de URL `https://kratos-bjj.vercel.app`.
3. Verifique a propriedade (arquivo HTML, meta tag ou DNS — o fluxo do Google guia).
4. Em **Sitemaps**, envie a URL **completa** `https://kratos-bjj.vercel.app/sitemap.xml` (não só o caminho). Se aparecer "Não foi possível buscar", espere o deploy terminar, abra a URL no navegador (deve ser XML puro, não a LP) e **envie de novo** — o Search Console costuma falhar se o envio cai no meio do deploy ou no rewrite do SPA.
5. Em **Inspeção de URL**, peça indexação da home `https://kratos-bjj.vercel.app/`.
6. Quando houver domínio custom, mude `VITE_PUBLIC_URL`, redeploy, adicione a nova propriedade e repita o sitemap (ou use propriedade de domínio com DNS).

`robots.txt` bloqueia `/login` e `/admin`. Páginas públicas no sitemap: `/`, `/privacidade`, `/termos`. O `vercel.json` exclui `robots.txt`, `sitemap.xml` e o HTML de verificação do Google do rewrite do SPA.
