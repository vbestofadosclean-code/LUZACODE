# LUZACODE — Fase 2: infraestrutura e segurança

**Branch:** `atualizacao/ambiente-seguro`  
**Branch de backup:** `backup/pre-atualizacao-2026-12-29`  
**Projecto Supabase principal:** `LUZACODE` (`axamxkavspcyxdjfqgsb`)  
**Ambiente de execução dos testes:** PostgreSQL 17 temporário no GitHub Actions  
**Estado:** fundação de dados e validação automatizada concluídas na branch; ainda não aplicada nem publicada em produção.

## 1. Objectivo e limites

Esta fase prepara a estrutura técnica para as futuras áreas de conta, perfil, definições, permissões das IAs, conversas, tarefas e histórico de actividades.

Como não foi criado um ambiente Supabase de desenvolvimento pago, a migração foi guardada no GitHub e testada num PostgreSQL temporário criado pelo GitHub Actions. A base Supabase activa não foi modificada.

## 2. Migração PostgreSQL preparada

Ficheiro: `supabase/migrations/20261229153000_phase2_security_foundation.sql`

A migração é aditiva: prepara colunas e tabelas novas sem eliminar dados ou tabelas existentes.

### Campos adicionais em `public.profiles`

- `preferred_language`: idioma preferido.
- `cover_path`: imagem de capa.
- `programming_level`: nível de programação com valores controlados.
- `development_interests`: áreas de desenvolvimento.
- `known_technologies`: tecnologias conhecidas.
- `learning_technologies`: tecnologias a aprender.
- `learning_goals`: objectivos de aprendizagem.
- `specialties`: especialidades.
- `external_links`: links externos em JSON.
- `privacy_settings`: preferências de privacidade por campo.

### Novas tabelas

| Tabela | Finalidade |
|---|---|
| `user_settings` | Preferências gerais da aplicação por conta. |
| `ai_permission_settings` | Permissões independentes da IA principal e de cada IA de projecto. |
| `ai_permission_requests` | Pedidos de autorização apresentados no chat e respectivo estado. |
| `ai_conversations` | Metadados das conversas sincronizáveis. |
| `ai_messages` | Mensagens pertencentes a uma conversa e utilizador. |
| `ai_tasks` | Estado, progresso e preview de tarefas da IA. |
| `ai_activity_log` | Resumo das actividades da IA apresentado ao utilizador. |

As permissões são guardadas por âmbito: um registo global por utilizador e registos independentes por projecto. A ausência de registo equivale a nenhuma permissão concedida.

O histórico guarda resumos e metadados. Não deve armazenar tokens, palavras-passe, chaves secretas nem conteúdo integral de prompts. O histórico é append-only para operações da Data API autenticadas, mas não é um registo forense inviolável contra o próprio proprietário da conta.

## 3. RLS e privilégios

Todas as sete tabelas novas:
- Têm Row Level Security activado.
- Revogam privilégios genéricos antes de conceder os necessários.
- Não concedem privilégios de leitura ao papel `anon`.
- Utilizam políticas baseadas em `auth.uid()` e no proprietário.
- Validam a propriedade do projecto através de chaves estrangeiras compostas.
- Não usam `SECURITY DEFINER` para contornar RLS.

A tabela `ai_activity_log` concede ao papel `authenticated` apenas SELECT e INSERT; não concede UPDATE nem DELETE pela Data API.

As tabelas `ai_permission_settings`, `ai_conversations`, `ai_messages` e `ai_tasks` têm índices para consultas por proprietário, projecto, âmbito, estado ou data.

## 4. Worker da IA — autorização no servidor

Ficheiro alterado: `workers/ai-api.js`

A implementação anterior aceitava os valores de permissões enviados pelo navegador no corpo do pedido. Isso não é suficiente como controlo de segurança.

A branch passa agora a:
- Validar a sessão Supabase através do endpoint Auth.
- Consultar `ai_permission_settings` no servidor usando o token da sessão do utilizador.
- Ignorar `body.permissions` como fonte de autorização.
- Aplicar uma lista de permissões reconhecidas e negar por omissão.
- Verificar que os projectos fornecidos pertencem ao utilizador autenticado.
- Restringir a IA de projecto ao projecto aberto.
- Permitir leitura de outros projectos apenas quando a permissão específica de leitura está activa.
- Não permitir que a IA de projecto modifique outros projectos.
- Exigir a permissão de Deploy guardada no servidor e confirmação explícita para o endpoint de pré-visualização da IA.
- Registar resumos de resposta e de pedido de preview em `ai_activity_log`, sem guardar credenciais ou prompts completos.

A validação de permissões está preparada no código da branch. A interface que grava e gere estas permissões será ligada nas fases de implementação das IAs; ainda não foi desenvolvida nesta fase.

## 5. Testes automatizados

Ficheiros:
- `.github/workflows/phase2-security.yml`
- `supabase/tests/phase2_security_foundation.sql`

O workflow cria um PostgreSQL 17 temporário, prepara as estruturas mínimas de Auth, aplica a migração e executa testes.

Última execução confirmada:
- **Workflow:** Fase 2 — segurança e permissões
- **Run ID:** `52552096308`
- **Job:** `validate-phase2`
- **Resultado:** `success`

Verificações aprovadas:
- [x] Sintaxe JavaScript de `workers/ai-api.js`.
- [x] Preparação do PostgreSQL temporário.
- [x] Aplicação da migração completa no PostgreSQL temporário.
- [x] Existência das tabelas novas.
- [x] RLS activo em todas as tabelas novas.
- [x] Ausência de SELECT para `anon`.
- [x] Privilégios esperados para `authenticated`.
- [x] Histórico sem privilégios UPDATE/DELETE para `authenticated`.
- [x] Isolamento de permissões e histórico entre dois utilizadores de teste.
- [x] Rejeição de tentativa de inserir preferências em nome de outra conta.

Os testes não criaram nem usaram contas reais do LUZACODE.

## 6. O que não foi alterado

- A migração não foi aplicada ao projecto Supabase activo.
- Não foram modificadas tabelas, políticas RLS, contas, sessões ou ficheiros Storage reais.
- Não foram lidos nem alterados segredos.
- Não foram publicados Workers novos ou substituídos Workers existentes na Cloudflare.
- Não houve alterações à branch `main` nem à publicação de produção.
- Não foi criado qualquer recurso Supabase pago.

## 7. Limitações e trabalho seguinte

A fundação está preparada, mas ainda não equivale à integração funcional completa:

1. A interface das permissões ainda precisa de guardar os interruptores em `ai_permission_settings`.
2. A interface de pedidos de autorização no chat ainda precisa de criar e resolver registos em `ai_permission_requests`.
3. A sincronização das conversas e mensagens com as novas tabelas será ligada na fase das IAs.
4. O histórico visual será ligado a `ai_activity_log` na fase das IAs.
5. O estado das tarefas e previews será ligado a `ai_tasks` durante as ferramentas inteligentes.
6. O Worker alterado ainda não foi publicado na Cloudflare.
7. Não foi feito um teste ponta-a-ponta autenticado contra um backend isolado; o Preview actual desactiva deliberadamente o cliente Supabase para proteger dados de produção.
8. A migração para a base de produção só deve ser aplicada numa etapa de publicação aprovada, depois de backup e validação do plano de execução.

O projecto Supabase activo continua a apresentar uma recomendação de segurança preexistente: a protecção contra palavras-passe comprometidas está desactivada. Esta configuração não foi alterada nesta fase.

## 8. Referências

- [Migração da Fase 2](../supabase/migrations/20261229153000_phase2_security_foundation.sql)
- [Testes SQL da Fase 2](../supabase/tests/phase2_security_foundation.sql)
- [Workflow de validação](../.github/workflows/phase2-security.yml)
- [Worker de IA](../workers/ai-api.js)

**Conclusão:** a fundação de infraestrutura e segurança da Fase 2 está implementada e validada numa base PostgreSQL temporária. A base de produção permanece intacta; a integração das interfaces e a publicação dos Workers ficam para as fases seguintes.
