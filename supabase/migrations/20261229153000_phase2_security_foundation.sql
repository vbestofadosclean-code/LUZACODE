-- LUZACODE — Fase 2: fundação de segurança, permissões e dados das IAs
-- Esta migração é aditiva e reversível por migração compensatória.
-- NÃO aplicar à base Supabase de produção durante o desenvolvimento.
-- Aplicar apenas depois de testar numa base isolada e aprovar a publicação.

begin;

-- ---------------------------------------------------------------------------
-- Perfil e preferências: preparar dados para registo, onboarding e perfil.
-- A interface será implementada nas fases 3 a 5.
-- ---------------------------------------------------------------------------
alter table public.profiles
  add column if not exists preferred_language text not null default 'pt'
    check (char_length(preferred_language) between 2 and 35),
  add column if not exists cover_path text,
  add column if not exists programming_level text
    check (programming_level is null or programming_level in ('beginner','intermediate','advanced','professional')),
  add column if not exists development_interests text[] not null default '{}',
  add column if not exists known_technologies text[] not null default '{}',
  add column if not exists learning_technologies text[] not null default '{}',
  add column if not exists learning_goals text[] not null default '{}',
  add column if not exists specialties text[] not null default '{}',
  add column if not exists external_links jsonb not null default '{}'::jsonb
    check (jsonb_typeof(external_links) = 'object'),
  add column if not exists privacy_settings jsonb not null default '{}'::jsonb
    check (jsonb_typeof(privacy_settings) = 'object');

comment on column public.profiles.preferred_language is
  'Idioma preferido recolhido no registo; código de idioma BCP-47.';
comment on column public.profiles.external_links is
  'Links públicos opcionais do perfil; nunca guardar tokens ou URLs de autenticação.';
comment on column public.profiles.privacy_settings is
  'Visibilidade por campo do perfil. Valores e chaves são validados pela aplicação.';

-- Preferências da aplicação separadas dos dados públicos do perfil.
create table if not exists public.user_settings (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  settings jsonb not null default '{}'::jsonb
    check (jsonb_typeof(settings) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.user_settings is
  'Preferências da aplicação por utilizador. Não guardar credenciais, tokens ou chaves secretas.';

-- ---------------------------------------------------------------------------
-- Permissões autoritativas das IAs.
-- Um registo global por utilizador e um registo independente por projecto.
-- Ausência de registo significa negar todas as permissões (fail closed).
-- ---------------------------------------------------------------------------
create table if not exists public.ai_permission_settings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  scope text not null check (scope in ('global','project')),
  project_id text,
  permissions jsonb not null default '{}'::jsonb
    check (jsonb_typeof(permissions) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (scope = 'global' and project_id is null) or
    (scope = 'project' and project_id is not null)
  ),
  foreign key (project_id, owner_id)
    references public.projects(id, owner_id) on delete cascade,
  unique (id, owner_id)
);
create unique index if not exists ai_permission_settings_one_global_idx
  on public.ai_permission_settings(owner_id) where scope = 'global';
create unique index if not exists ai_permission_settings_one_project_idx
  on public.ai_permission_settings(owner_id, project_id) where scope = 'project';
create index if not exists ai_permission_settings_owner_scope_idx
  on public.ai_permission_settings(owner_id, scope, updated_at desc);
comment on table public.ai_permission_settings is
  'Permissões independentes da IA principal e de cada IA de projecto. O Worker deve ler esta tabela; nunca confiar nas permissões enviadas pelo navegador.';
comment on column public.ai_permission_settings.permissions is
  'Mapa JSON de permissões booleanas. O servidor aplica uma allowlist de chaves e nega por omissão.';

-- Pedidos de autorização apresentados pela IA e resolvidos pelo utilizador.
create table if not exists public.ai_permission_requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  scope text not null check (scope in ('global','project')),
  project_id text,
  permission_keys text[] not null
    check (cardinality(permission_keys) between 1 and 40),
  reason text not null default '' check (char_length(reason) <= 1000),
  status text not null default 'pending'
    check (status in ('pending','granted','denied','cancelled','expired')),
  requested_at timestamptz not null default now(),
  resolved_at timestamptz,
  check (
    (scope = 'global' and project_id is null) or
    (scope = 'project' and project_id is not null)
  ),
  foreign key (project_id, owner_id)
    references public.projects(id, owner_id) on delete cascade
);
create index if not exists ai_permission_requests_owner_status_idx
  on public.ai_permission_requests(owner_id, status, requested_at desc);
comment on table public.ai_permission_requests is
  'Pedidos de permissão mostrados no chat. A decisão do utilizador tem de actualizar ai_permission_settings; aceitar um pedido não autoriza por si só uma operação crítica.';

-- ---------------------------------------------------------------------------
-- Conversas, mensagens e tarefas: fundação para sincronização entre dispositivos.
-- ---------------------------------------------------------------------------
create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  scope text not null check (scope in ('global','project')),
  project_id text,
  title text not null default 'Nova conversa'
    check (char_length(title) between 1 and 180),
  model text not null default '',
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (scope = 'global' and project_id is null) or
    (scope = 'project' and project_id is not null)
  ),
  foreign key (project_id, owner_id)
    references public.projects(id, owner_id) on delete cascade,
  unique (id, owner_id)
);
create index if not exists ai_conversations_owner_updated_idx
  on public.ai_conversations(owner_id, updated_at desc);
create index if not exists ai_conversations_project_updated_idx
  on public.ai_conversations(owner_id, project_id, updated_at desc)
  where project_id is not null;

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant','system','tool')),
  content text not null default '',
  attachments jsonb not null default '[]'::jsonb
    check (jsonb_typeof(attachments) = 'array'),
  metadata jsonb not null default '{}'::jsonb
    check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default now(),
  foreign key (conversation_id, owner_id)
    references public.ai_conversations(id, owner_id) on delete cascade
);
create index if not exists ai_messages_conversation_created_idx
  on public.ai_messages(conversation_id, owner_id, created_at, id);

create table if not exists public.ai_tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  conversation_id uuid,
  scope text not null check (scope in ('global','project')),
  project_id text,
  task_type text not null check (char_length(task_type) between 1 and 80),
  status text not null default 'queued'
    check (status in ('queued','running','preview_ready','awaiting_approval','completed','failed','cancelled')),
  progress_percent smallint not null default 0
    check (progress_percent between 0 and 100),
  current_step text not null default '' check (char_length(current_step) <= 240),
  summary text not null default '' check (char_length(summary) <= 2000),
  preview_url text,
  result jsonb not null default '{}'::jsonb
    check (jsonb_typeof(result) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  check (
    (scope = 'global' and project_id is null) or
    (scope = 'project' and project_id is not null)
  ),
  foreign key (project_id, owner_id)
    references public.projects(id, owner_id) on delete cascade,
  foreign key (conversation_id, owner_id)
    references public.ai_conversations(id, owner_id) on delete set null
);
create index if not exists ai_tasks_owner_status_updated_idx
  on public.ai_tasks(owner_id, status, updated_at desc);
create index if not exists ai_tasks_project_updated_idx
  on public.ai_tasks(owner_id, project_id, updated_at desc)
  where project_id is not null;

-- Histórico de actividades apresentado ao utilizador. É append-only via Data API.
-- Não guardar conteúdo integral de prompts, tokens, credenciais ou chaves secretas.
create table if not exists public.ai_activity_log (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  scope text not null check (scope in ('global','project')),
  project_id text,
  actor text not null check (actor in ('main_ai','project_ai','learning_ai','user','system')),
  action_key text not null check (char_length(action_key) between 1 and 100),
  outcome text not null default 'success'
    check (outcome in ('success','denied','failed','pending','cancelled')),
  summary text not null default '' check (char_length(summary) <= 500),
  details jsonb not null default '{}'::jsonb
    check (jsonb_typeof(details) = 'object'),
  created_at timestamptz not null default now(),
  check (
    (scope = 'global' and project_id is null) or
    (scope = 'project' and project_id is not null)
  ),
  foreign key (project_id, owner_id)
    references public.projects(id, owner_id) on delete cascade
);
create index if not exists ai_activity_log_owner_created_idx
  on public.ai_activity_log(owner_id, created_at desc);
create index if not exists ai_activity_log_project_created_idx
  on public.ai_activity_log(owner_id, project_id, created_at desc)
  where project_id is not null;
comment on table public.ai_activity_log is
  'Histórico resumido de ações visível ao proprietário. Não é um registo forense inviolável; não usar como fonte de autorização.';

-- updated_at: reutilizar a função já existente no esquema base.
do $$
declare item text;
begin
  foreach item in array array[
    'user_settings','ai_permission_settings','ai_conversations','ai_tasks'
  ] loop
    if not exists (
      select 1 from pg_trigger
      where tgname = item || '_set_updated_at'
        and tgrelid = ('public.' || item)::regclass
        and not tgisinternal
    ) then
      execute format(
        'create trigger %I before update on public.%I for each row execute function public.set_luzacode_updated_at()',
        item || '_set_updated_at', item
      );
    end if;
  end loop;
end $$;

-- Exposição segura na Data API: grants explícitos + RLS em todas as tabelas novas.
grant usage on schema public to authenticated;
do $$
declare item text;
begin
  foreach item in array array[
    'user_settings',
    'ai_permission_settings',
    'ai_permission_requests',
    'ai_conversations',
    'ai_messages',
    'ai_tasks',
    'ai_activity_log'
  ] loop
    execute format('alter table public.%I enable row level security', item);
    execute format('revoke all on table public.%I from public, anon, authenticated', item);
    execute format('grant all on table public.%I to service_role', item);
  end loop;
end $$;

-- User settings: apenas o proprietário lê e gere as próprias preferências.
grant select, insert, update, delete on table public.user_settings to authenticated;
drop policy if exists user_settings_select_own on public.user_settings;
create policy user_settings_select_own on public.user_settings
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists user_settings_insert_own on public.user_settings;
create policy user_settings_insert_own on public.user_settings
  for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists user_settings_update_own on public.user_settings;
create policy user_settings_update_own on public.user_settings
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
drop policy if exists user_settings_delete_own on public.user_settings;
create policy user_settings_delete_own on public.user_settings
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- AI permission settings: o utilizador controla as próprias permissões.
grant select, insert, update, delete on table public.ai_permission_settings to authenticated;
drop policy if exists ai_permission_settings_select_own on public.ai_permission_settings;
create policy ai_permission_settings_select_own on public.ai_permission_settings
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists ai_permission_settings_insert_own on public.ai_permission_settings;
create policy ai_permission_settings_insert_own on public.ai_permission_settings
  for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists ai_permission_settings_update_own on public.ai_permission_settings;
create policy ai_permission_settings_update_own on public.ai_permission_settings
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
drop policy if exists ai_permission_settings_delete_own on public.ai_permission_settings;
create policy ai_permission_settings_delete_own on public.ai_permission_settings
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- Pedidos: o utilizador pode ler, criar e resolver os pedidos da sua própria conta.
grant select, insert, update on table public.ai_permission_requests to authenticated;
drop policy if exists ai_permission_requests_select_own on public.ai_permission_requests;
create policy ai_permission_requests_select_own on public.ai_permission_requests
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists ai_permission_requests_insert_own on public.ai_permission_requests;
create policy ai_permission_requests_insert_own on public.ai_permission_requests
  for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists ai_permission_requests_update_own on public.ai_permission_requests;
create policy ai_permission_requests_update_own on public.ai_permission_requests
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

-- Conversas, mensagens e tarefas: dados privados por utilizador.
grant select, insert, update, delete on table public.ai_conversations to authenticated;
drop policy if exists ai_conversations_select_own on public.ai_conversations;
create policy ai_conversations_select_own on public.ai_conversations
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists ai_conversations_insert_own on public.ai_conversations;
create policy ai_conversations_insert_own on public.ai_conversations
  for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists ai_conversations_update_own on public.ai_conversations;
create policy ai_conversations_update_own on public.ai_conversations
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
drop policy if exists ai_conversations_delete_own on public.ai_conversations;
create policy ai_conversations_delete_own on public.ai_conversations
  for delete to authenticated using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on table public.ai_messages to authenticated;
drop policy if exists ai_messages_select_own on public.ai_messages;
create policy ai_messages_select_own on public.ai_messages
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists ai_messages_insert_own on public.ai_messages;
create policy ai_messages_insert_own on public.ai_messages
  for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists ai_messages_update_own on public.ai_messages;
create policy ai_messages_update_own on public.ai_messages
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
drop policy if exists ai_messages_delete_own on public.ai_messages;
create policy ai_messages_delete_own on public.ai_messages
  for delete to authenticated using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on table public.ai_tasks to authenticated;
drop policy if exists ai_tasks_select_own on public.ai_tasks;
create policy ai_tasks_select_own on public.ai_tasks
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists ai_tasks_insert_own on public.ai_tasks;
create policy ai_tasks_insert_own on public.ai_tasks
  for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists ai_tasks_update_own on public.ai_tasks;
create policy ai_tasks_update_own on public.ai_tasks
  for update to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
drop policy if exists ai_tasks_delete_own on public.ai_tasks;
create policy ai_tasks_delete_own on public.ai_tasks
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- Activity log: leitura e append apenas; sem UPDATE/DELETE na Data API.
grant select, insert on table public.ai_activity_log to authenticated;
drop policy if exists ai_activity_log_select_own on public.ai_activity_log;
create policy ai_activity_log_select_own on public.ai_activity_log
  for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists ai_activity_log_insert_own on public.ai_activity_log;
create policy ai_activity_log_insert_own on public.ai_activity_log
  for insert to authenticated with check ((select auth.uid()) = owner_id);

commit;
