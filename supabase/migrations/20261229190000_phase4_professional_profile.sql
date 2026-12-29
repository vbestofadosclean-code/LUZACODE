-- LUZACODE — Fase 4: perfil profissional, privacidade e portefólio público.
-- Requer as migrações das Fases 2 e 3.
-- Migração aditiva aprovada para a instância partilhada de desenvolvimento/Preview; preserva os dados existentes.

begin;

alter table public.profiles
  add column if not exists avatar_path text,
  add column if not exists cover_path text,
  add column if not exists programming_level text
    check (programming_level is null or programming_level in ('beginner','intermediate','advanced','professional')),
  add column if not exists known_technologies text[] not null default '{}',
  add column if not exists specialties text[] not null default '{}',
  add column if not exists learning_goals text[] not null default '{}',
  add column if not exists external_links jsonb not null default '{}'::jsonb
    check (jsonb_typeof(external_links) = 'object'),
  add column if not exists privacy_settings jsonb not null default
    '{"profile":"private","display_name":"private","avatar":"private","cover":"private","bio":"private","programming_level":"private","technologies":"private","specialties":"private","goals":"private","links":"private","projects":"private"}'::jsonb
    check (jsonb_typeof(privacy_settings) = 'object'),
  add column if not exists featured_project_ids text[] not null default '{}';

alter table public.profiles enable row level security;

alter table public.profiles alter column privacy_settings set default
  '{"profile":"private","display_name":"private","avatar":"private","cover":"private","bio":"private","programming_level":"private","technologies":"private","specialties":"private","goals":"private","links":"private","projects":"private"}'::jsonb;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='profiles' and policyname='profiles_select_own') then
    create policy profiles_select_own on public.profiles
      for select to authenticated using ((select auth.uid()) = id);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='profiles' and policyname='profiles_update_own') then
    create policy profiles_update_own on public.profiles
      for update to authenticated
      using ((select auth.uid()) = id)
      with check ((select auth.uid()) = id);
  end if;
end
$$;

grant select, update on public.profiles to authenticated;
revoke all on public.profiles from anon;

-- As fotografias originais permanecem no bucket privado user-avatars.
-- Este bucket guarda somente cópias que o utilizador escolhe tornar públicas.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profile-media','profile-media',true,5242880,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set
  public=true,
  file_size_limit=excluded.file_size_limit,
  allowed_mime_types=excluded.allowed_mime_types;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='profile_media_owner_insert') then
    create policy profile_media_owner_insert on storage.objects
      for insert to authenticated
      with check (bucket_id='profile-media' and (storage.foldername(name))[1]=(select auth.uid())::text);
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='profile_media_owner_select') then
    create policy profile_media_owner_select on storage.objects
      for select to authenticated
      using (bucket_id='profile-media' and (storage.foldername(name))[1]=(select auth.uid())::text);
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='profile_media_owner_update') then
    create policy profile_media_owner_update on storage.objects
      for update to authenticated
      using (bucket_id='profile-media' and (storage.foldername(name))[1]=(select auth.uid())::text)
      with check (bucket_id='profile-media' and (storage.foldername(name))[1]=(select auth.uid())::text);
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='profile_media_owner_delete') then
    create policy profile_media_owner_delete on storage.objects
      for delete to authenticated
      using (bucket_id='profile-media' and (storage.foldername(name))[1]=(select auth.uid())::text);
  end if;
end
$$;

-- Devolve apenas campos públicos explicitamente autorizados.
-- Nunca devolve email, preferências internas, ficheiros ou código-fonte.
create or replace function public.get_public_profile(p_username text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$
  select jsonb_build_object(
    'display_name', case when p.privacy_settings ->> 'display_name' = 'public' then p.display_name else null end,
    'username', p.username,
    'bio', case when p.privacy_settings ->> 'bio' = 'public' then p.bio else null end,
    'avatar_path', case when p.privacy_settings ->> 'avatar' = 'public' then p.avatar_path else null end,
    'cover_path', case when p.privacy_settings ->> 'cover' = 'public' then p.cover_path else null end,
    'programming_level', case when p.privacy_settings ->> 'programming_level' = 'public' then p.programming_level else null end,
    'known_technologies', case when p.privacy_settings ->> 'technologies' = 'public' then to_jsonb(p.known_technologies) else '[]'::jsonb end,
    'specialties', case when p.privacy_settings ->> 'specialties' = 'public' then to_jsonb(p.specialties) else '[]'::jsonb end,
    'learning_goals', case when p.privacy_settings ->> 'goals' = 'public' then to_jsonb(p.learning_goals) else '[]'::jsonb end,
    'external_links', case when p.privacy_settings ->> 'links' = 'public' then p.external_links else '{}'::jsonb end,
    'projects', case when p.privacy_settings ->> 'projects' = 'public' then
      coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', listed.id,
          'name', listed.name,
          'description', listed.description,
          'primary_language', listed.primary_language
        ))
        from (
          select pr.id,pr.name,pr.description,pr.primary_language
          from public.projects as pr
          where pr.owner_id = p.id
            and pr.id = any(coalesce(p.featured_project_ids, array[]::text[]))
          order by pr.updated_at desc
          limit 12
        ) as listed
      ), '[]'::jsonb)
    else '[]'::jsonb end
  )
  from public.profiles as p
  where lower(p.username) = lower(btrim(p_username))
    and p_username is not null
    and length(btrim(p_username)) between 3 and 24
    and lower(btrim(p_username)) ~ '^[a-z0-9._-]{3,24}$'
    and p.privacy_settings ->> 'profile' = 'public'
  limit 1;
$function$;

revoke all on function public.get_public_profile(text) from public;
grant execute on function public.get_public_profile(text) to anon, authenticated;

comment on function public.get_public_profile(text) is
  'Devolve apenas campos públicos escolhidos pelo dono do perfil; nunca expõe email, ficheiros ou código de projectos.';

commit;
