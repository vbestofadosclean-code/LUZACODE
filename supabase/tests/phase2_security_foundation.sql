-- Verificações estruturais da Fase 2.
-- Executar apenas numa base de testes depois de aplicar a migração correspondente.
-- Não cria nem altera dados.

do $$
declare
  item text;
  required_tables text[] := array[
    'user_settings',
    'ai_permission_settings',
    'ai_permission_requests',
    'ai_conversations',
    'ai_messages',
    'ai_tasks',
    'ai_activity_log'
  ];
begin
  foreach item in array required_tables loop
    if to_regclass('public.' || item) is null then
      raise exception 'Tabela em falta: public.%', item;
    end if;

    if not exists (
      select 1
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public'
        and c.relname = item
        and c.relrowsecurity = true
    ) then
      raise exception 'RLS não está activo em public.%', item;
    end if;

    if has_table_privilege('anon', 'public.' || item, 'SELECT') then
      raise exception 'O papel anon não deve ter SELECT em public.%', item;
    end if;
  end loop;

  if not has_table_privilege('authenticated', 'public.ai_permission_settings', 'SELECT')
     or not has_table_privilege('authenticated', 'public.ai_permission_settings', 'UPDATE') then
    raise exception 'As permissões do proprietário não estão disponíveis em ai_permission_settings.';
  end if;

  if has_table_privilege('authenticated', 'public.ai_activity_log', 'UPDATE')
     or has_table_privilege('authenticated', 'public.ai_activity_log', 'DELETE') then
    raise exception 'O histórico deve ser append-only para authenticated.';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'ai_permission_settings'
      and policyname = 'ai_permission_settings_select_own'
      and qual like '%auth.uid%'
  ) then
    raise exception 'Política de leitura própria em ai_permission_settings não encontrada.';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'ai_activity_log'
      and policyname = 'ai_activity_log_insert_own'
      and with_check like '%auth.uid%'
  ) then
    raise exception 'Política de inserção própria em ai_activity_log não encontrada.';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles'
      and column_name = 'preferred_language'
  ) then
    raise exception 'Campo preferred_language não encontrado em profiles.';
  end if;

  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles'
      and column_name = 'privacy_settings'
  ) then
    raise exception 'Campo privacy_settings não encontrado em profiles.';
  end if;
end
$$;

-- Teste real de isolamento RLS com dois utilizadores fictícios.
begin;

insert into auth.users (id) values
  ('11111111-1111-4111-8111-111111111111'),
  ('22222222-2222-4222-8222-222222222222');

insert into public.projects (id, owner_id) values
  ('project-owner-a', '11111111-1111-4111-8111-111111111111'),
  ('project-owner-b', '22222222-2222-4222-8222-222222222222');

insert into public.ai_permission_settings (owner_id, scope, project_id, permissions) values
  ('11111111-1111-4111-8111-111111111111', 'global', null, '{"files.read": true}'::jsonb),
  ('22222222-2222-4222-8222-222222222222', 'global', null, '{"files.update": true}'::jsonb);

insert into public.ai_activity_log (owner_id, scope, project_id, actor, action_key, summary) values
  ('11111111-1111-4111-8111-111111111111', 'project', 'project-owner-a', 'project_ai', 'test.rls', 'Registo de teste do proprietário A'),
  ('22222222-2222-4222-8222-222222222222', 'project', 'project-owner-b', 'project_ai', 'test.rls', 'Registo de teste do proprietário B');

set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);

do $$
declare
  own_permissions integer;
  other_permissions integer;
  own_activity integer;
  other_activity integer;
begin
  select count(*) into own_permissions
  from public.ai_permission_settings
  where owner_id = '11111111-1111-4111-8111-111111111111';

  select count(*) into other_permissions
  from public.ai_permission_settings
  where owner_id = '22222222-2222-4222-8222-222222222222';

  select count(*) into own_activity
  from public.ai_activity_log
  where owner_id = '11111111-1111-4111-8111-111111111111';

  select count(*) into other_activity
  from public.ai_activity_log
  where owner_id = '22222222-2222-4222-8222-222222222222';

  if own_permissions <> 1 or other_permissions <> 0 then
    raise exception 'RLS das permissões não isolou correctamente os dois utilizadores.';
  end if;

  if own_activity <> 1 or other_activity <> 0 then
    raise exception 'RLS do histórico não isolou correctamente os dois utilizadores.';
  end if;

  begin
    insert into public.user_settings(owner_id, settings)
    values ('22222222-2222-4222-8222-222222222222', '{}'::jsonb);
    raise exception 'RLS permitiu inserir preferências para outra conta.';
  exception
    when insufficient_privilege then
      null;
  end;
end
$$;

reset role;
rollback;
