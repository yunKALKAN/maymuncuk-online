-- Tenant / business records for Maymuncuk onboarding.
-- One operating business per authenticated user (v1 isolation).
create table if not exists businesses (
  id             text primary key,
  user_id        text not null unique,
  name           text not null,
  sector_id      text not null,
  contact        text,
  panel_key      text not null,
  modules        jsonb not null default '[]'::jsonb,
  trial_ends_at  timestamptz not null,
  provisioned_at timestamptz,
  created_at     timestamptz not null default now()
);
create index if not exists businesses_user_id_idx on businesses (user_id);
create index if not exists businesses_sector_id_idx on businesses (sector_id);

create table if not exists leads (
  id         text primary key,
  name       text not null,
  contact    text not null,
  note       text not null,
  created_at timestamptz not null default now()
);
