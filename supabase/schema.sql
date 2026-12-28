-- Dedicated schema for LUZACODE's Firestore-compatible data store.
-- The Edge Function validates Firebase ID tokens and uses service_role server-side.
-- No anon/authenticated table access is granted.

create table if not exists public.luzacode_records (
  owner_uid text not null,
  collection_name text not null,
  parent_path text not null default '',
  document_id text not null,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint luzacode_records_pkey
    primary key (owner_uid, collection_name, parent_path, document_id)
);

create index if not exists luzacode_records_owner_collection_idx
  on public.luzacode_records (owner_uid, collection_name, parent_path);

alter table public.luzacode_records enable row level security;
revoke all on table public.luzacode_records from anon, authenticated;
grant all on table public.luzacode_records to service_role;

create table if not exists public.luzacode_migration_state (
  owner_uid text primary key,
  status text not null default 'pending'
    check (status in ('pending','in_progress','completed','failed')),
  total_items integer not null default 0,
  migrated_items integer not null default 0,
  completed_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.luzacode_migration_state enable row level security;
revoke all on table public.luzacode_migration_state from anon, authenticated;
grant all on table public.luzacode_migration_state to service_role;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname='public' and tablename='luzacode_records'
      and policyname='deny_client_access'
  ) then
    create policy deny_client_access on public.luzacode_records
      as restrictive for all to anon, authenticated
      using (false) with check (false);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname='public' and tablename='luzacode_migration_state'
      and policyname='deny_client_access'
  ) then
    create policy deny_client_access on public.luzacode_migration_state
      as restrictive for all to anon, authenticated
      using (false) with check (false);
  end if;
end $$;
