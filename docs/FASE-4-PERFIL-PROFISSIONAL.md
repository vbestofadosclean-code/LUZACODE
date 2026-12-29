# LUZACODE — Fase 4: Perfil profissional

## Interface implementada
- Página própria de perfil, acessível pelo menu da conta.
- Fotografia e imagem de capa com pré-visualização.
- Biografia, nome de apresentação, nome de utilizador e nível de programação.
- Tecnologias conhecidas, especialidades e objectivos.
- Links externos para Website, GitHub, LinkedIn e Portefólio.
- Lista de projectos próprios, com selecção de projectos destacados.
- Estatísticas de projectos, favoritos, ficheiros e tecnologias.
- Controlos independentes de visibilidade para o perfil, nome, fotografia, capa, biografia, nível, tecnologias, especialidades, objectivos, links e projectos.
- Link de perfil público por nome de utilizador.

## Segurança
- Os dados privados são lidos e escritos com a sessão Supabase do próprio utilizador e RLS.
- As imagens originais ficam no bucket privado `user-avatars`.
- As imagens só são copiadas para o bucket público `profile-media` quando o dono torna o perfil e o respectivo campo públicos.
- Desactivar a visibilidade remove a cópia pública correspondente.
- A função `public.get_public_profile(text)` devolve apenas os campos autorizados. Não devolve email, preferências internas, ficheiros ou código-fonte.
- Os projectos apresentados são apenas os seleccionados pelo dono e só expõem ID, nome, descrição e linguagem.
- As imagens são redimensionadas/comprimidas no navegador antes do envio. O ficheiro final está limitado a 5 MB.

## Persistência e activação
A migração `20261229190000_phase4_professional_profile.sql` prepara a lista de projectos destacados, o bucket público de media, as políticas de Storage e a função de leitura do perfil público. Depende das migrações das Fases 2 e 3.

A migração e os testes estão versionados no GitHub, mas **não foram aplicados à base Supabase de produção**. O Preview da aplicação continua isolado da autenticação real. No modo local, os campos de texto podem ser experimentados e guardados apenas no dispositivo; o upload de imagens e a sincronização em nuvem exigem sessão Supabase e as migrações activas.

## Testes
O pipeline valida:
- RLS do perfil e isolamento entre contas.
- Campos públicos permitidos e omissão de email e código.
- Projectos seleccionados apenas do proprietário.
- Contrato HTML/CSS/JavaScript e responsividade.
