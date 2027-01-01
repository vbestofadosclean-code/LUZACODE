-- LUZACODE — Fase 10.2: schema nativo Supabase/PostgreSQL.
-- Executado no projecto Supabase axamxkavspcyxdjfqgsb.
-- Instalação limpa: não importa dados Firebase e não elimina as tabelas temporárias da Fase 9.
-- Histórico remoto: fase_10_2_luzacode_core_schema,
-- fase_10_2_luzacode_foreign_key_indexes e fase_10_2_profiles_username_unique.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 80),
  username text check (username is null or char_length(username) between 3 and 30),
  bio text not null default '' check (char_length(bio) <= 500),
  avatar_path text,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username)) where username is not null;

create table if not exists public.projects (
  id text primary key default gen_random_uuid()::text,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  description text not null default '' check (char_length(description) <= 2000),
  primary_language text not null default 'html',
  entrypoint_path text not null default 'index.html',
  source_code text not null default '',
  favorite boolean not null default false,
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, owner_id)
);
create index if not exists projects_owner_updated_idx on public.projects (owner_id, updated_at desc);
create index if not exists projects_owner_active_idx on public.projects (owner_id, archived, favorite);

create table if not exists public.project_folders (
  id text primary key default gen_random_uuid()::text,
  project_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 255),
  parent_folder_id text,
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (project_id, owner_id) references public.projects(id, owner_id) on delete cascade,
  unique (id, project_id, owner_id),
  foreign key (parent_folder_id, project_id, owner_id)
    references public.project_folders(id, project_id, owner_id) on delete cascade
);
create unique index if not exists project_folders_sibling_name_idx
  on public.project_folders (project_id, owner_id, coalesce(parent_folder_id, ''), lower(name));
create index if not exists project_folders_project_order_idx
  on public.project_folders (project_id, owner_id, sort_order);
create index if not exists project_folders_owner_fk_idx on public.project_folders (owner_id);
create index if not exists project_folders_parent_fk_idx
  on public.project_folders (parent_folder_id, project_id, owner_id);

create table if not exists public.project_files (
  id text primary key default gen_random_uuid()::text,
  project_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 255),
  parent_folder_id text,
  content text not null default '',
  storage_path text,
  is_binary boolean not null default false,
  mime_type text not null default 'text/plain',
  size_bytes bigint not null default 0 check (size_bytes >= 0),
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (project_id, owner_id) references public.projects(id, owner_id) on delete cascade,
  foreign key (parent_folder_id, project_id, owner_id)
    references public.project_folders(id, project_id, owner_id) on delete cascade
);
create unique index if not exists project_files_sibling_name_idx
  on public.project_files (project_id, owner_id, coalesce(parent_folder_id, ''), lower(name));
create index if not exists project_files_project_updated_idx
  on public.project_files (project_id, owner_id, updated_at desc);
create index if not exists project_files_owner_fk_idx on public.project_files (owner_id);
create index if not exists project_files_parent_fk_idx
  on public.project_files (parent_folder_id, project_id, owner_id);

create table if not exists public.course_progress (
  owner_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  exercises_completed integer not null default 0 check (exercises_completed >= 0),
  progress jsonb not null default '{}'::jsonb,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (owner_id, course_id)
);

create table if not exists public.challenge_progress (
  owner_id uuid not null references auth.users(id) on delete cascade,
  challenge_id text not null,
  completed boolean not null default false,
  completed_at timestamptz,
  result jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (owner_id, challenge_id)
);

create table if not exists public.repositories (
  id text primary key default gen_random_uuid()::text,
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id text not null,
  name text not null check (char_length(name) between 1 and 120),
  slug text not null check (char_length(slug) between 1 and 80),
  description text not null default '' check (char_length(description) <= 2000),
  visibility text not null default 'private' check (visibility in ('private', 'public')),
  default_branch text not null default 'main',
  current_branch text not null default 'main',
  favorite boolean not null default false,
  archived boolean not null default false,
  file_count integer not null default 0 check (file_count >= 0),
  commit_count integer not null default 0 check (commit_count >= 0),
  last_commit_message text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (project_id, owner_id) references public.projects(id, owner_id) on delete cascade,
  unique (project_id, owner_id),
  unique (id, owner_id),
  unique (id, project_id, owner_id),
  unique (owner_id, slug)
);
create index if not exists repositories_owner_updated_idx
  on public.repositories (owner_id, updated_at desc);

create table if not exists public.repository_branches (
  id text primary key default gen_random_uuid()::text,
  repository_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  head_commit_id text,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (repository_id, owner_id) references public.repositories(id, owner_id) on delete cascade,
  unique (id, repository_id, owner_id),
  unique (repository_id, owner_id, name)
);
create index if not exists repository_branches_owner_repo_idx
  on public.repository_branches (owner_id, repository_id);
create index if not exists repository_branches_head_commit_fk_idx
  on public.repository_branches (head_commit_id, repository_id, owner_id);

create table if not exists public.repository_folders (
  id text primary key default gen_random_uuid()::text,
  repository_id text not null,
  branch_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 255),
  parent_folder_id text,
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (branch_id, repository_id, owner_id)
    references public.repository_branches(id, repository_id, owner_id) on delete cascade,
  unique (id, branch_id, repository_id, owner_id),
  foreign key (parent_folder_id, branch_id, repository_id, owner_id)
    references public.repository_folders(id, branch_id, repository_id, owner_id) on delete cascade
);
create unique index if not exists repository_folders_sibling_name_idx
  on public.repository_folders (branch_id, owner_id, coalesce(parent_folder_id, ''), lower(name));
create index if not exists repository_folders_branch_order_idx
  on public.repository_folders (branch_id, owner_id, sort_order);
create index if not exists repository_folders_owner_fk_idx on public.repository_folders (owner_id);
create index if not exists repository_folders_branch_fk_idx
  on public.repository_folders (branch_id, repository_id, owner_id);
create index if not exists repository_folders_parent_fk_idx
  on public.repository_folders (parent_folder_id, branch_id, repository_id, owner_id);

create table if not exists public.repository_files (
  id text primary key default gen_random_uuid()::text,
  repository_id text not null,
  branch_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 255),
  parent_folder_id text,
  content text not null default '',
  storage_path text,
  is_binary boolean not null default false,
  mime_type text not null default 'text/plain',
  size_bytes bigint not null default 0 check (size_bytes >= 0),
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (branch_id, repository_id, owner_id)
    references public.repository_branches(id, repository_id, owner_id) on delete cascade,
  foreign key (parent_folder_id, branch_id, repository_id, owner_id)
    references public.repository_folders(id, branch_id, repository_id, owner_id) on delete cascade
);
create unique index if not exists repository_files_sibling_name_idx
  on public.repository_files (branch_id, owner_id, coalesce(parent_folder_id, ''), lower(name));
create index if not exists repository_files_branch_updated_idx
  on public.repository_files (branch_id, owner_id, updated_at desc);
create index if not exists repository_files_owner_fk_idx on public.repository_files (owner_id);
create index if not exists repository_files_branch_fk_idx
  on public.repository_files (branch_id, repository_id, owner_id);
create index if not exists repository_files_parent_fk_idx
  on public.repository_files (parent_folder_id, branch_id, repository_id, owner_id);

create table if not exists public.repository_commits (
  id text primary key default gen_random_uuid()::text,
  repository_id text not null,
  branch_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  parent_commit_id text,
  message text not null check (char_length(message) between 1 and 500),
  author text not null default '',
  file_count integer not null default 0 check (file_count >= 0),
  created_at timestamptz not null default now(),
  foreign key (branch_id, repository_id, owner_id)
    references public.repository_branches(id, repository_id, owner_id) on delete cascade,
  foreign key (parent_commit_id, repository_id, owner_id)
    references public.repository_commits(id, repository_id, owner_id) on delete restrict,
  unique (id, repository_id, owner_id)
);
create index if not exists repository_commits_repo_created_idx
  on public.repository_commits (repository_id, owner_id, created_at desc);
create index if not exists repository_commits_branch_created_idx
  on public.repository_commits (branch_id, owner_id, created_at desc);
create index if not exists repository_commits_owner_fk_idx on public.repository_commits (owner_id);
create index if not exists repository_commits_branch_fk_idx
  on public.repository_commits (branch_id, repository_id, owner_id);
create index if not exists repository_commits_parent_fk_idx
  on public.repository_commits (parent_commit_id, repository_id, owner_id);

do $
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'repository_branches_head_commit_fk'
      and conrelid = 'public.repository_branches'::regclass
  ) then
    alter table public.repository_branches
      add constraint repository_branches_head_commit_fk
      foreign key (head_commit_id, repository_id, owner_id)
      references public.repository_commits(id, repository_id, owner_id)
      on delete set null (head_commit_id);
  end if;
end $;

create table if not exists public.repository_commit_folders (
  id text primary key default gen_random_uuid()::text,
  commit_id text not null,
  repository_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 255),
  parent_folder_id text,
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  foreign key (commit_id, repository_id, owner_id)
    references public.repository_commits(id, repository_id, owner_id) on delete cascade,
  unique (id, commit_id, repository_id, owner_id),
  foreign key (parent_folder_id, commit_id, repository_id, owner_id)
    references public.repository_commit_folders(id, commit_id, repository_id, owner_id) on delete cascade
);
create unique index if not exists repository_commit_folders_sibling_name_idx
  on public.repository_commit_folders (commit_id, owner_id, coalesce(parent_folder_id, ''), lower(name));
create index if not exists repository_commit_folders_owner_fk_idx
  on public.repository_commit_folders (owner_id);
create index if not exists repository_commit_folders_commit_fk_idx
  on public.repository_commit_folders (commit_id, repository_id, owner_id);
create index if not exists repository_commit_folders_parent_fk_idx
  on public.repository_commit_folders (parent_folder_id, commit_id, repository_id, owner_id);

create table if not exists public.repository_commit_files (
  id text primary key default gen_random_uuid()::text,
  commit_id text not null,
  repository_id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 255),
  parent_folder_id text,
  content text not null default '',
  storage_path text,
  is_binary boolean not null default false,
  mime_type text not null default 'text/plain',
  size_bytes bigint not null default 0 check (size_bytes >= 0),
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  foreign key (commit_id, repository_id, owner_id)
    references public.repository_commits(id, repository_id, owner_id) on delete cascade,
  foreign key (parent_folder_id, commit_id, repository_id, owner_id)
    references public.repository_commit_folders(id, commit_id, repository_id, owner_id) on delete cascade
);
create unique index if not exists repository_commit_files_sibling_name_idx
  on public.repository_commit_files (commit_id, owner_id, coalesce(parent_folder_id, ''), lower(name));
create index if not exists repository_commit_files_owner_fk_idx
  on public.repository_commit_files (owner_id);
create index if not exists repository_commit_files_commit_fk_idx
  on public.repository_commit_files (commit_id, repository_id, owner_id);
create index if not exists repository_commit_files_parent_fk_idx
  on public.repository_commit_files (parent_folder_id, commit_id, repository_id, owner_id);

create or replace function public.handle_new_luzacode_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(nullif(left(new.raw_user_meta_data ->> 'display_name', 80), ''), ''))
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function public.handle_new_luzacode_user() from public, anon, authenticated;
drop trigger if exists on_luzacode_auth_user_created on auth.users;
create trigger on_luzacode_auth_user_created after insert on auth.users
for each row execute function public.handle_new_luzacode_user();

insert into public.profiles (id, display_name)
select id, coalesce(nullif(left(raw_user_meta_data ->> 'display_name', 80), ''), '')
from auth.users on conflict (id) do nothing;

create or replace function public.set_luzacode_updated_at()
returns trigger language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;
revoke all on function public.set_luzacode_updated_at() from public, anon, authenticated;

do $$
declare table_name text;
begin
  foreach table_name in array array[
    'profiles','projects','project_folders','project_files','course_progress','challenge_progress',
    'repositories','repository_branches','repository_folders','repository_files'
  ] loop
    if not exists (
      select 1 from pg_trigger
      where tgname = table_name || '_set_updated_at'
        and tgrelid = ('public.' || table_name)::regclass and not tgisinternal
    ) then
      execute format('create trigger %I before update on public.%I for each row execute function public.set_luzacode_updated_at()',
        table_name || '_set_updated_at', table_name);
    end if;
  end loop;
end $$;

do $$
declare item record; operation_name text;
begin
  for item in select * from (values
    ('profiles','id'),('projects','owner_id'),('project_folders','owner_id'),('project_files','owner_id'),
    ('course_progress','owner_id'),('challenge_progress','owner_id'),('repositories','owner_id'),
    ('repository_branches','owner_id'),('repository_folders','owner_id'),('repository_files','owner_id'),
    ('repository_commits','owner_id'),('repository_commit_folders','owner_id'),('repository_commit_files','owner_id')
  ) as policy_targets(table_name, owner_column)
  loop
    execute format('alter table public.%I enable row level security', item.table_name);
    execute format('revoke all on table public.%I from anon', item.table_name);
    execute format('revoke all on table public.%I from authenticated', item.table_name);
    execute format('grant select, insert, update, delete on table public.%I to authenticated', item.table_name);
    execute format('grant all on table public.%I to service_role', item.table_name);
    foreach operation_name in array array['select','insert','update','delete'] loop
      if not exists (
        select 1 from pg_policies where schemaname='public' and tablename=item.table_name
          and policyname=item.table_name || '_' || operation_name || '_own'
      ) then
        if operation_name='select' then
          execute format('create policy %I on public.%I for select to authenticated using ((select auth.uid()) = %I)',
            item.table_name || '_select_own', item.table_name, item.owner_column);
        elsif operation_name='insert' then
          execute format('create policy %I on public.%I for insert to authenticated with check ((select auth.uid()) = %I)',
            item.table_name || '_insert_own', item.table_name, item.owner_column);
        elsif operation_name='update' then
          execute format('create policy %I on public.%I for update to authenticated using ((select auth.uid()) = %I) with check ((select auth.uid()) = %I)',
            item.table_name || '_update_own', item.table_name, item.owner_column, item.owner_column);
        else
          execute format('create policy %I on public.%I for delete to authenticated using ((select auth.uid()) = %I)',
            item.table_name || '_delete_own', item.table_name, item.owner_column);
        end if;
      end if;
    end loop;
  end loop;
end $$;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values
  ('user-avatars','user-avatars',false,5242880,array['image/jpeg','image/png','image/webp','image/avif']),
  ('project-files','project-files',false,104857600,null),
  ('repository-files','repository-files',false,104857600,null)
on conflict (id) do update set name=excluded.name, public=false,
  file_size_limit=excluded.file_size_limit, allowed_mime_types=excluded.allowed_mime_types;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='luzacode_private_storage_select') then
    create policy luzacode_private_storage_select on storage.objects for select to authenticated
    using (bucket_id in ('user-avatars','project-files','repository-files')
      and (storage.foldername(name))[1]=(select auth.uid()::text));
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='luzacode_private_storage_insert') then
    create policy luzacode_private_storage_insert on storage.objects for insert to authenticated
    with check (bucket_id in ('user-avatars','project-files','repository-files')
      and (storage.foldername(name))[1]=(select auth.uid()::text));
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='luzacode_private_storage_update') then
    create policy luzacode_private_storage_update on storage.objects for update to authenticated
    using (bucket_id in ('user-avatars','project-files','repository-files')
      and (storage.foldername(name))[1]=(select auth.uid()::text))
    with check (bucket_id in ('user-avatars','project-files','repository-files')
      and (storage.foldername(name))[1]=(select auth.uid()::text));
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='luzacode_private_storage_delete') then
    create policy luzacode_private_storage_delete on storage.objects for delete to authenticated
    using (bucket_id in ('user-avatars','project-files','repository-files')
      and (storage.foldername(name))[1]=(select auth.uid()::text));
  end if;
end $$;

comment on table public.profiles is 'Perfil e preferências não sensíveis do utilizador LUZACODE; identidade em auth.users.';
comment on table public.projects is 'Projectos principais pertencentes a um utilizador LUZACODE.';
comment on table public.project_files is 'Ficheiros de código/texto; binários podem apontar para Supabase Storage.';
comment on table public.project_folders is 'Árvore de pastas de cada projecto.';
comment on table public.repositories is 'Um repositório associado a cada projecto LUZACODE.';
comment on table public.repository_branches is 'Branches pertencentes a um repositório e utilizador.';
comment on table public.repository_files is 'Ficheiros por branch; conteúdo textual na base e binários em Storage.';
comment on table public.repository_commits is 'Histórico de commits de um repositório.';
comment on table public.repository_commit_files is 'Snapshot dos ficheiros guardados em cada commit.';
comment on table public.repository_commit_folders is 'Snapshot das pastas guardadas em cada commit.';
comment on table public.course_progress is 'Progresso de cursos separado por utilizador e curso.';
comment on table public.challenge_progress is 'Progresso de desafios separado por utilizador e desafio.';
