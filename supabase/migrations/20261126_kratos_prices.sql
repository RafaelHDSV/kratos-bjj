-- Preços editáveis no admin (kratos_site_copy).
-- Valores padrão alinhados a src/content/site.ts / DEFAULT_PRICES.

insert into public.kratos_site_copy (key, value) values
  ('price_fundador', '99'),
  ('price_mensal', '100'),
  ('price_trimestral', '129'),
  ('price_semestral', '149')
on conflict (key) do nothing;
