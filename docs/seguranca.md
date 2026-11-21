# Segurança — Kratos BJJ

> **Para que serve:** auth e RLS do CMS.
> **Fonte da verdade:** policies Supabase + `src/pages/admin/**`.
> **Relacionados:** [banco-de-dados](banco-de-dados.md)

- Sem signup público no app.
- Escrita nas tabelas `kratos_*` só com sessão autenticada.
- Anon key no front (esperado); nunca service role no cliente.
- `.env` fora do git; só `.env.example` com placeholders.
