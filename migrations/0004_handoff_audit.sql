-- Handoff audit: her imzalı tenant claim üretimi CFEL'e yazılır.
-- Kanıt yoksa işlem yok. Bu tablo handoff olaylarının kaydıdır.

create table if not exists handoff_events (
  id            text primary key,
  tenant_id     text not null references tenants(id) on delete cascade,
  user_id       text not null,
  sector_key    text not null,
  token_jti     text,
  issued_at     timestamptz not null default now(),
  expires_at    timestamptz not null,
  consumed_at   timestamptz,
  status        text not null default 'issued'
                check (status in ('issued','consumed','expired','rejected'))
);

create index if not exists handoff_events_tenant_idx
  on handoff_events (tenant_id, issued_at desc);

create index if not exists handoff_events_user_idx
  on handoff_events (user_id, issued_at desc);
