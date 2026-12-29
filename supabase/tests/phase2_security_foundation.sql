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
