-- MIOS tenant isolation.
-- Tenant = işletme. Kullanıcı tek başına tenant değildir.
-- Kanıt yok / üyelik yok = işlem yok.

create table if not exists tenants (
  id          text primary key,
  name        text not null,
  sector_id   text not null,
  created_at  timestamptz not null default now()
);

create table if not exists tenant_members (
  tenant_id   text not null references tenants(id) on delete cascade,
  user_id     text not null,
  role        text not null default 'owner',
  created_at  timestamptz not null default now(),
  primary key (tenant_id, user_id),
  constraint tenant_members_role_chk check (role in ('owner', 'admin', 'operator'))
);

create index if not exists tenant_members_user_id_idx on tenant_members (user_id);

alter table businesses add column if not exists tenant_id text;

insert into tenants (id, name, sector_id, created_at)
select id, name, sector_id, created_at from businesses
where id not in (select id from tenants);

insert into tenant_members (tenant_id, user_id, role, created_at)
select id, user_id, 'owner', created_at from businesses
where not exists (
  select 1 from tenant_members m
  where m.tenant_id = businesses.id and m.user_id = businesses.user_id
);

update businesses set tenant_id = id where tenant_id is null;

alter table businesses alter column tenant_id set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'businesses_tenant_id_fkey'
  ) then
    alter table businesses
      add constraint businesses_tenant_id_fkey
      foreign key (tenant_id) references tenants(id);
  end if;
end $$;

create index if not exists businesses_tenant_id_idx on businesses (tenant_id);

-- Plan: en fazla 2 işletme / kullanıcı. Unique user_id kalkar; üyelik sınırı uygulamada.
do $$
begin
  if exists (
    select 1 from pg_constraint where conname = 'businesses_user_id_key'
  ) then
    alter table businesses drop constraint businesses_user_id_key;
  end if;
end $$;
