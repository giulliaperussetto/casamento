-- =====================================================================
-- 0009 — Crianças: idade opcional por convidado (vazio = adulto) e
--        faixas do contrato (até X anos não paga, até Y anos paga meia).
-- =====================================================================

alter table wedding.guests
  add column if not exists child_age smallint check (child_age is null or child_age between 0 and 17);

insert into wedding.settings (key, value) values
  ('child_free_max_age', '5'::jsonb),
  ('child_half_max_age', '10'::jsonb)
on conflict (key) do nothing;
