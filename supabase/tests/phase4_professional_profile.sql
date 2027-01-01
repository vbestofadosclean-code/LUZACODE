-- Testes de segurança do perfil profissional e da projecção pública.
begin;

insert into auth.users(id,email,raw_user_meta_data) values
('55555555-5555-4555-8555-555555555555','profile-owner@luzacode.invalid','{"display_name":"Perfil Público","username":"perfil_publico"}'::jsonb),
('66666666-6666-4666-8666-666666666666','profile-private@luzacode.invalid','{"display_name":"Perfil Privado","username":"perfil_privado"}'::jsonb);

insert into public.projects(id,owner_id,name,description,primary_language,source_code)
values
('profile-visible-project','55555555-5555-4555-8555-555555555555','Projecto de Portefólio','Projecto seleccionado pelo autor.','html','SEGREDO_CODIGO_NAO_DEVOLVE'),
('profile-hidden-project','55555555-5555-4555-8555-555555555555','Projecto não seleccionado','Não deve aparecer no perfil.','javascript','CODIGO_PRIVADO'),
('other-owner-project','66666666-6666-4666-8666-666666666666','Projecto de outra conta','Nunca deve ser anexado ao perfil.','python','CODIGO_DE_OUTRA_CONTA');

update public.profiles
set privacy_settings = '{
  "profile":"public",
  "display_name":"public",
  "avatar":"private",
  "cover":"private",
  "bio":"public",
  "programming_level":"public",
  "technologies":"public",
  "specialties":"public",
  "goals":"public",
  "links":"public",
  "projects":"public"
}'::jsonb,
bio='Desenvolvo pequenos projectos.',
programming_level='beginner',
known_technologies=array['HTML','CSS'],
specialties=array['Frontend'],
learning_goals=array['Criar um portefólio'],
external_links='{"github":"https://github.com/example"}'::jsonb,
featured_project_ids=array['profile-visible-project','other-owner-project']
where id='55555555-5555-4555-8555-555555555555';

update public.profiles
set privacy_settings='{"profile":"private"}'::jsonb
where id='66666666-6666-4666-8666-666666666666';

set role anon;
do $$
declare
  profile_data jsonb;
begin
  profile_data := public.get_public_profile('perfil_publico');
  if profile_data is null then raise exception 'O perfil público não foi devolvido.'; end if;
  if profile_data ->> 'display_name' <> 'Perfil Público' then raise exception 'O nome público não foi devolvido.'; end if;
  if profile_data ->> 'bio' <> 'Desenvolvo pequenos projectos.' then raise exception 'A biografia pública não foi devolvida.'; end if;
  if profile_data ->> 'avatar_path' is not null then raise exception 'Uma fotografia privada foi exposta.'; end if;
  if jsonb_array_length(profile_data -> 'projects') <> 1 then raise exception 'A lista pública de projectos não foi filtrada correctamente.'; end if;
  if profile_data -> 'projects' -> 0 ->> 'id' <> 'profile-visible-project' then raise exception 'Foi exposto um projecto que não pertence ao autor.'; end if;
  if profile_data::text like '%SEGREDO_CODIGO_NAO_DEVOLVE%' then raise exception 'O código-fonte foi exposto.'; end if;
  if profile_data ? 'email' then raise exception 'O email nunca deve ser devolvido.'; end if;
  if public.get_public_profile('perfil_privado') is not null then raise exception 'Um perfil privado foi exposto.'; end if;
end
$$;
reset role;

set role authenticated;
select set_config('request.jwt.claim.sub','66666666-6666-4666-8666-666666666666',true);
do $$
declare
  visible_rows integer;
begin
  select count(*) into visible_rows from public.profiles where id='55555555-5555-4555-8555-555555555555';
  if visible_rows <> 0 then raise exception 'Uma conta conseguiu consultar o perfil privado de outra conta directamente.'; end if;
end
$$;
reset role;

rollback;
