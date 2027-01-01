-- Testes da Fase 3: criação do perfil a partir do registo Supabase Auth.
-- Executar numa base PostgreSQL de teste após a Fase 2 e a migração da Fase 3.

do $$
declare
  required_column text;
begin
  foreach required_column in array array[
    'username',
    'preferred_language',
    'programming_level',
    'development_interests',
    'known_technologies',
    'learning_technologies',
    'learning_goals'
  ] loop
    if not exists (
      select 1 from information_schema.columns
      where table_schema = 'public'
        and table_name = 'profiles'
        and column_name = required_column
    ) then
      raise exception 'Campo de registo em falta em profiles: %', required_column;
    end if;
  end loop;

  if not exists (
    select 1 from pg_trigger
    where tgname = 'on_luzacode_auth_user_created'
      and tgrelid = 'auth.users'::regclass
      and not tgisinternal
  ) then
    raise exception 'O trigger de criação de perfil não está instalado.';
  end if;
end
$$;

begin;

insert into auth.users (id, email, raw_user_meta_data)
values (
  '33333333-3333-4333-8333-333333333333',
  'fase3-teste@luzacode.invalid',
  '{
    "display_name": "Utilizador de Teste",
    "username": "teste_fase3",
    "preferred_language": "pt-AO",
    "programming_level": "beginner",
    "development_interests": ["websites", "games"],
    "known_technologies": ["HTML", "CSS"],
    "learning_technologies": ["JavaScript", "Python"],
    "learning_goals": ["first-project", "programming-basics"]
  }'::jsonb
);

do $$
declare
  created_profile public.profiles%rowtype;
begin
  select * into created_profile
  from public.profiles
  where id = '33333333-3333-4333-8333-333333333333';

  if not found then
    raise exception 'O perfil não foi criado automaticamente.';
  end if;

  if created_profile.display_name <> 'Utilizador de Teste'
     or created_profile.username <> 'teste_fase3'
     or created_profile.preferred_language <> 'pt-AO'
     or created_profile.programming_level <> 'beginner' then
    raise exception 'Os dados básicos do perfil não foram guardados correctamente.';
  end if;

  if not (created_profile.development_interests @> array['websites','games']::text[])
     or not (created_profile.known_technologies @> array['HTML','CSS']::text[])
     or not (created_profile.learning_technologies @> array['JavaScript','Python']::text[])
     or not (created_profile.learning_goals @> array['first-project','programming-basics']::text[]) then
    raise exception 'As escolhas múltiplas do registo não foram guardadas correctamente.';
  end if;

  if created_profile.preferences -> 'onboarding' ->> 'preferred_language' <> 'pt-AO' then
    raise exception 'As preferências iniciais não foram preservadas em preferences.';
  end if;
end
$$;

-- O índice de username já existente deve impedir nomes repetidos sem distinção
-- entre maiúsculas e minúsculas.
do $$
begin
  begin
    insert into auth.users (id, email, raw_user_meta_data)
    values (
      '44444444-4444-4444-8444-444444444444',
      'fase3-duplicado@luzacode.invalid',
      '{"display_name":"Duplicado","username":"TESTE_FASE3"}'::jsonb
    );
    raise exception 'Foi aceite um username já utilizado.';
  exception
    when unique_violation then
      null;
  end;
end
$$;

rollback;
