# Segurança — Kratos BJJ

> **Para que serve:** auth e RLS do CMS.
> **Fonte da verdade:** policies Supabase (`supabase/migrations/20261128_kratos_admin_allowlist.sql`) + `src/pages/admin/**`.
> **Relacionados:** [banco-de-dados](banco-de-dados.md) · [ambiente-e-operacao](ambiente-e-operacao.md)

- Sem signup público no app.
- O Auth do `projects-v1` é **compartilhado** com outros apps: estar autenticado **não** dá acesso ao CMS.
- Escrita nas tabelas `kratos_*` só para quem está na allowlist `kratos_admins` (por `user_id`), via `kratos_is_admin()` nas policies. Isso vale no banco, independente do front.
- `kratos_admins` tem RLS ligada e nenhuma policy: não é legível pela API. Só a função `security definer` a consulta.
- O front chama `rpc('kratos_is_admin')` para decidir entre painel e "Sem acesso" (`useAdminSession`); é só UX — a barreira real é a RLS.
- Anon key no front (esperado); nunca service role no cliente.
- `.env` fora do git; só `.env.example` com placeholders.

## Cadastrar um admin (ex.: professor)

1. Supabase Dashboard → Authentication → Users → **Add user** (e-mail + senha, marcar auto-confirm).
2. No SQL Editor do `projects-v1`:

```sql
insert into public.kratos_admins (user_id)
select id from auth.users
where lower(email) = lower('email-do-admin@exemplo.com')
  and email_confirmed_at is not null;
```

Remover: `delete from public.kratos_admins where user_id = (select id from auth.users where lower(email) = lower('...'));`

Os e-mails dos admins ficam só no banco, não neste repositório.
