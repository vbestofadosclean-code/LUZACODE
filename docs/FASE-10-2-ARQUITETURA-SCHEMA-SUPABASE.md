# LUZACODE — Fase 10.2: Arquitectura e schema nativo Supabase

**Data:** 28 de dezembro de 2026  
**Branch:** `fase-10/1-auditoria-dependencias-firebase`  
**Projecto Supabase:** `LUZACODE` (`axamxkavspcyxdjfqgsb`, `eu-central-1`)  
**Objectivo:** preparar a base relacional definitiva antes de ligar o frontend e os Workers.

## 1. Decisão de arquitectura

O Supabase passa a ser a plataforma central do LUZACODE:
- **Supabase Auth:** identidade, registo, login, sessão, confirmação e recuperação da conta.
- **PostgreSQL:** dados relacionais dos utilizadores, projectos, progresso e repositórios.
- **Supabase Storage:** ficheiros binários, imagens e anexos em buckets privados.
- **RLS:** autorização aplicada pelo PostgreSQL por proprietário.
- **Realtime:** activação selectiva na fase de integração, apenas nas áreas que precisem realmente de actualizações imediatas.
- **Edge Functions / Cloudflare Workers:** operações privilegiadas, automações e ligações externas; service/secret keys permanecem apenas no servidor.

A Fase 2 é uma instalação limpa: não importa dados nem utilizadores Firebase. As tabelas temporárias `luzacode_records` e `luzacode_migration_state` da Fase 9 permanecem intactas enquanto a aplicação ainda tiver o adaptador temporário.

## 2. Modelo de dados criado

| Tabela | Finalidade |
|---|---|
| `profiles` | Perfil e preferências não sensíveis; ligada a `auth.users` |
| `projects` | Projectos principais, linguagem, entrypoint, favoritos e estado |
| `project_files` | Ficheiros de texto/código e referência a ficheiros no Storage |
| `project_folders` | Pastas e hierarquia de cada projecto |
| `course_progress` | Progresso individual de cada curso |
| `challenge_progress` | Progresso e conclusão de desafios |
| `repositories` | Um repositório associado a cada projecto |
| `repository_branches` | Branches e apontador para o commit actual |
| `repository_files` | Ficheiros da árvore de cada branch |
| `repository_folders` | Pastas da árvore de cada branch |
| `repository_commits` | Histórico de commits e relação com commits anteriores |
| `repository_commit_files` | Snapshot dos ficheiros por commit |
| `repository_commit_folders` | Snapshot das pastas por commit |

### Relações e integridade

- Cada linha de dados tem um `owner_id` associado a `auth.users.id`.
- Os filhos de projectos e repositórios têm chaves estrangeiras compostas que incluem o proprietário; assim, uma linha não pode referenciar um projecto/branch/commit de outra conta.
- Repositórios têm uma relação única por projecto (`project_id, owner_id`), de acordo com a arquitectura de repositório próprio por projecto.
- Ficheiros e pastas usam hierarquia por `parent_folder_id`; os índices únicos evitam nomes repetidos na mesma pasta, sem distinguir maiúsculas/minúsculas.
- O histórico de commits conserva snapshots separados da árvore de trabalho.
- IDs de projecto, ficheiro, pasta, repositório, branch e commit são texto para suportar os identificadores já usados pelo editor; Auth usa UUID.
- Conteúdo textual fica em PostgreSQL; binários podem ser colocados em Storage com `storage_path` e metadados na tabela.

## 3. Segurança aplicada
- **Credenciais dos conectores externos:** continuam guardadas cifradas no cofre D1/Workers existente nesta fase; não são gravadas em texto simples nas tabelas públicas do PostgreSQL.
- O campo `visibility` do repositório aceita `private` ou `public` como metadado, mas as políticas RLS actuais continuam a restringir o acesso ao proprietário. Repositórios públicos só poderão ser publicados depois de uma política de leitura pública deliberada e testada.


- RLS activado em todas as 13 tabelas novas.
- 52 políticas RLS criadas: SELECT, INSERT, UPDATE e DELETE, sempre limitadas ao `auth.uid()` do proprietário.
- Grants de acesso amplo revogados para `anon`; operações CRUD concedidas apenas a `authenticated` nas tabelas do núcleo.
- Políticas UPDATE incluem `USING` e `WITH CHECK`, impedindo que a propriedade da linha seja alterada para outro utilizador.
- Trigger `on_luzacode_auth_user_created` cria automaticamente o perfil aquando do registo no Supabase Auth. A função usa `search_path = ''` e nomes de tabela totalmente qualificados.
- Não existem roles administrativos no perfil editável pelo utilizador; futuras permissões administrativas devem usar `app_metadata` ou uma tabela interna, nunca `user_metadata` como fonte de autorização.
- Chaves privilegiadas não são colocadas no browser.

## 4. Storage

Foram criados três buckets, todos privados:

| Bucket | Limite por objecto | Uso |
|---|---:|---|
| `user-avatars` | 5 MiB | Fotografias de perfil |
| `project-files` | 100 MiB | Recursos binários de projectos |
| `repository-files` | 100 MiB | Recursos binários dos repositórios |

Os caminhos começam sempre pelo UUID do utilizador:
- `<user_id>/avatar/...`
- `<user_id>/<project_id>/...`
- `<user_id>/<project_id>/<repository_id>/...`

Quatro políticas em `storage.objects` controlam SELECT, INSERT, UPDATE e DELETE e validam a primeira pasta contra `auth.uid()`. Os buckets não são públicos. O acesso a imagens e outros ficheiros deverá usar sessão autenticada ou URLs assinados gerados após verificação.

## 5. Índices e manutenção

- Foram criados índices para listagens por proprietário, datas, branches, commits, ordem e nomes de ficheiros/pastas.
- O primeiro relatório de desempenho identificou 20 chaves estrangeiras sem índices de cobertura. A segunda migração adicionou os índices correspondentes.
- O relatório de segurança Supabase não devolveu lints.
- O relatório de desempenho deixou apenas avisos informativos de índices ainda não usados. Isto é esperado numa base acabada de criar, sem consultas reais nem volume de dados; os índices serão reavaliados depois da integração.

## 6. Migrações remotas aplicadas

| Versão remota | Nome |
|---|---|
| `20261228130001` | `fase_10_2_luzacode_core_schema` |
| `20261228130030` | `fase_10_2_luzacode_foreign_key_indexes` |
| `20261228130041` | `fase_10_2_profiles_username_unique` |

O SQL de referência está em `supabase/schema/fase10-core.sql`. O schema antigo `supabase/schema.sql` da Fase 9 é temporário e não deve ser considerado o modelo definitivo.

## 7. Validação no projecto

Verificação efectuada directamente no Supabase:
- 13 tabelas novas encontradas.
- 52 políticas RLS nas tabelas centrais.
- 3 buckets privados.
- 4 políticas de Storage.
- 30 chaves estrangeiras no schema público.
- 0 lints no relatório de segurança.
- 0 registos nas tabelas novas, conforme esperado para uma instalação limpa.

Não foi possível testar CRUD com um utilizador Supabase autenticado nesta fase porque ainda não foi feita a integração Auth no frontend. A autenticação, upload/download real e o isolamento entre duas contas serão testados nas fases de integração.

## 8. Limites desta fase

- A aplicação ainda não usa Supabase Auth; a substituição do Firebase no frontend fica para a fase seguinte.
- Os Workers ainda verificam tokens Firebase; serão migrados posteriormente.
- A migração genérica da Fase 9 não foi executada e não foi apagada.
- Realtime não foi activado na publicação porque a selecção dos canais depende dos fluxos reais da aplicação.
- A Fase 2 não altera a branch `main` nem publica uma nova versão funcional da aplicação.

**Estado:** Fase 2 — arquitectura, schema relacional, RLS e buckets — aplicada e verificada no projecto Supabase.
