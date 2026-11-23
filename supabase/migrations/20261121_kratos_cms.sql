-- Kratos BJJ CMS — referência / reprodutibilidade (aplicado em projects-v1).
-- Prefixo kratos_ no schema public.

create table if not exists public.kratos_site_copy (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.kratos_schedules (
  id uuid primary key default gen_random_uuid(),
  day text not null,
  cohort text not null,
  starts_at time not null,
  ends_at time not null,
  notes text not null default '',
  sort integer not null default 0
);

create table if not exists public.kratos_links (
  key text primary key,
  url text not null
);

create table if not exists public.kratos_gallery (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  alt text not null default '',
  sort integer not null default 0
);

alter table public.kratos_site_copy enable row level security;
alter table public.kratos_schedules enable row level security;
alter table public.kratos_links enable row level security;
alter table public.kratos_gallery enable row level security;

-- Leitura pública
drop policy if exists kratos_site_copy_select on public.kratos_site_copy;
create policy kratos_site_copy_select on public.kratos_site_copy
  for select to anon, authenticated using (true);

drop policy if exists kratos_schedules_select on public.kratos_schedules;
create policy kratos_schedules_select on public.kratos_schedules
  for select to anon, authenticated using (true);

drop policy if exists kratos_links_select on public.kratos_links;
create policy kratos_links_select on public.kratos_links
  for select to anon, authenticated using (true);

drop policy if exists kratos_gallery_select on public.kratos_gallery;
create policy kratos_gallery_select on public.kratos_gallery
  for select to anon, authenticated using (true);

-- Escrita autenticada
drop policy if exists kratos_site_copy_write on public.kratos_site_copy;
create policy kratos_site_copy_write on public.kratos_site_copy
  for all to authenticated using (true) with check (true);

drop policy if exists kratos_schedules_write on public.kratos_schedules;
create policy kratos_schedules_write on public.kratos_schedules
  for all to authenticated using (true) with check (true);

drop policy if exists kratos_links_write on public.kratos_links;
create policy kratos_links_write on public.kratos_links
  for all to authenticated using (true) with check (true);

drop policy if exists kratos_gallery_write on public.kratos_gallery;
create policy kratos_gallery_write on public.kratos_gallery
  for all to authenticated using (true) with check (true);

insert into public.kratos_links (key, url) values
  ('whatsapp_url', 'https://chat.whatsapp.com/IvhWz9IdJRlBH5CMuAFqTQ'),
  ('instagram_url', 'https://www.instagram.com/kratosbjjvotorantim/'),
  ('maps_url', '')
on conflict (key) do nothing;

-- kratos_site_copy: tabela legada (não lida pelo front). Textos vivem em src/content/site.ts.

insert into public.kratos_gallery (url, alt, sort) values
  ('/gallery/professor-rodrigo.jpg', 'Professor Rodrigo — Kratos BJJ', 10),
  ('/gallery/equipe.jpg', 'Equipe Kratos BJJ', 20)
on conflict do nothing;
