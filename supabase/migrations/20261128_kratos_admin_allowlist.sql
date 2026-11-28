-- Kratos BJJ — escrita do CMS restrita a uma allowlist de admins.
--
-- Contexto: projects-v1 é um Supabase compartilhado. Antes desta migration, a
-- escrita nas tabelas kratos_* valia para QUALQUER usuário `authenticated` do
-- Auth global (policy `using (true)`). Agora só quem está em kratos_admins.
--
-- A allowlist é por user_id (não por e-mail): não depende de claim de e-mail do
-- JWT. Os admins NÃO são inseridos aqui (este repo é público); veja
-- docs/seguranca.md para o comando de cadastro.

create table if not exists public.kratos_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- RLS ligada e SEM policies: a tabela não é legível/gravável via API
-- (anon/authenticated). Quem a lê é a função security definer abaixo.
alter table public.kratos_admins enable row level security;
revoke all on public.kratos_admins from anon, authenticated;

create or replace function public.kratos_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.kratos_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.kratos_is_admin() from public, anon;
grant execute on function public.kratos_is_admin() to authenticated;

-- Leitura pública continua como estava (kratos_*_select*). Troca só a escrita.
do $$
declare
  t text;
begin
  foreach t in array array[
    'kratos_site_copy',
    'kratos_schedules',
    'kratos_links',
    'kratos_gallery'
  ]
  loop
    -- nomes usados pela migration original e pelo banco em produção
    execute format('drop policy if exists %I on public.%I', t || '_write', t);
    execute format('drop policy if exists %I on public.%I', t || '_write_auth', t);
    execute format('drop policy if exists %I on public.%I', t || '_write_admin', t);

    execute format(
      'create policy %I on public.%I for all to authenticated '
      'using ((select public.kratos_is_admin())) '
      'with check ((select public.kratos_is_admin()))',
      t || '_write_admin', t
    );
  end loop;
end
$$;
