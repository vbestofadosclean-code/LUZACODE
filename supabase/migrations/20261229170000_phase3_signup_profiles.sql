-- LUZACODE — Fase 3: registo e criação segura do perfil inicial
-- Depende da migração 20261229153000_phase2_security_foundation.sql.
-- Não aplicar na base de produção até a aprovação explícita da publicação.

begin;

-- O Auth cria o perfil no mesmo processo de criação da conta.
-- Os dados de user_metadata são conteúdo fornecido pelo utilizador e nunca
-- são usados para decisões de autorização ou permissões de segurança.
create or replace function public.handle_new_luzacode_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  metadata jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  username_value text;
  level_value text;
  language_value text;
  development_values text[] := '{}'::text[];
  known_values text[] := '{}'::text[];
  learning_values text[] := '{}'::text[];
  goal_values text[] := '{}'::text[];
begin
  username_value := lower(nullif(btrim(metadata ->> 'username'), ''));
  if username_value !~ '^[a-z0-9._-]{3,24}$' then
    username_value := null;
  end if;

  level_value := metadata ->> 'programming_level';
  if level_value not in ('beginner', 'intermediate', 'advanced', 'professional') then
    level_value := null;
  end if;

  language_value := nullif(btrim(metadata ->> 'preferred_language'), '');
  if language_value is null or char_length(language_value) < 2 or char_length(language_value) > 35 then
    language_value := 'pt-AO';
  end if;

  if jsonb_typeof(metadata -> 'development_interests') = 'array' then
    select coalesce(array_agg(value), '{}'::text[]) into development_values
    from (
      select left(btrim(item), 80) as value
      from jsonb_array_elements_text(metadata -> 'development_interests') as entries(item)
      where btrim(item) <> ''
      limit 25
    ) as selected_values;
  end if;

  if jsonb_typeof(metadata -> 'known_technologies') = 'array' then
    select coalesce(array_agg(value), '{}'::text[]) into known_values
    from (
      select left(btrim(item), 80) as value
      from jsonb_array_elements_text(metadata -> 'known_technologies') as entries(item)
      where btrim(item) <> ''
      limit 40
    ) as selected_values;
  end if;

  if jsonb_typeof(metadata -> 'learning_technologies') = 'array' then
    select coalesce(array_agg(value), '{}'::text[]) into learning_values
    from (
      select left(btrim(item), 80) as value
      from jsonb_array_elements_text(metadata -> 'learning_technologies') as entries(item)
      where btrim(item) <> ''
      limit 40
    ) as selected_values;
  end if;

  if jsonb_typeof(metadata -> 'learning_goals') = 'array' then
    select coalesce(array_agg(value), '{}'::text[]) into goal_values
    from (
      select left(btrim(item), 80) as value
      from jsonb_array_elements_text(metadata -> 'learning_goals') as entries(item)
      where btrim(item) <> ''
      limit 25
    ) as selected_values;
  end if;

  insert into public.profiles (
    id,
    display_name,
    username,
    preferred_language,
    programming_level,
    development_interests,
    known_technologies,
    learning_technologies,
    learning_goals,
    preferences
  )
  values (
    new.id,
    coalesce(
      nullif(left(btrim(metadata ->> 'display_name'), 80), ''),
      nullif(left(split_part(coalesce(new.email, ''), '@', 1), 80), ''),
      'Utilizador'
    ),
    username_value,
    language_value,
    level_value,
    development_values,
    known_values,
    learning_values,
    goal_values,
    jsonb_build_object(
      'onboarding',
      jsonb_build_object(
        'preferred_language', language_value,
        'programming_level', level_value,
        'development_interests', to_jsonb(development_values),
        'known_technologies', to_jsonb(known_values),
        'learning_technologies', to_jsonb(learning_values),
        'learning_goals', to_jsonb(goal_values)
      )
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$function$;

-- Manter o trigger existente e criá-lo apenas em ambientes de teste que ainda
-- não tenham o mecanismo de criação automática de perfil.
do $$
begin
  if not exists (
    select 1
    from pg_trigger
    where tgname = 'on_luzacode_auth_user_created'
      and tgrelid = 'auth.users'::regclass
      and not tgisinternal
  ) then
    create trigger on_luzacode_auth_user_created
      after insert on auth.users
      for each row execute function public.handle_new_luzacode_user();
  end if;
end
$$;

comment on function public.handle_new_luzacode_user() is
  'Cria o perfil LUZACODE e guarda os dados iniciais de registo; os metadados do utilizador não são fonte de autorização.';

commit;
