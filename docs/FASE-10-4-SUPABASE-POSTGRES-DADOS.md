# LUZACODE — Fase 10.4: camada de dados Supabase/PostgreSQL

**Data:** 28 de dezembro de 2026  
**Branch:** `fase-10/4-supabase-postgres-data`  
**Base:** `fase-10/3-supabase-auth-nativo`  
**Projecto Supabase:** `LUZACODE` (`axamxkavspcyxdjfqgsb`)  
**Objectivo:** substituir as operações de dados Firestore do núcleo LUZACODE por PostgreSQL/Supabase, sem importar dados antigos e sem alterar produção.

## 1. Resultado implementado

- O frontend passa a carregar `supabase-data.js` depois do cliente Supabase e antes de `app.js`.
- A aplicação inicializa uma camada de dados baseada no cliente Supabase autenticado.
- A camada aplica os filtros de proprietário em todas as consultas e depende das políticas Row Level Security (RLS) no servidor.
- O código de sincronização dos projectos, progresso e repositórios deixou de depender de uma instância Firestore.
- A recuperação local por `localStorage` e IndexedDB, as filas de sincronização pendente e o modo local/visitante foram preservados.
- A interface continua a usar os mesmos modelos de projecto e repositório; o adaptador traduz esses modelos para tabelas relacionais.

**Não é uma migração de dados.** Não foram importados documentos Firestore, não foram criadas contas de teste e não foram apagados dados locais ou remotos.

## 2. Mapeamento de dados

| Área na aplicação | Tabelas PostgreSQL |
|---|---|
| Projectos e metadados | `projects` |
| Ficheiros e pastas do projecto | `project_files`, `project_folders` |
| Progresso dos cursos | `course_progress` |
| Progresso dos desafios | `challenge_progress` |
| Metadados do repositório | `repositories` |
| Branches | `repository_branches` |
| Árvore de trabalho por branch | `repository_files`, `repository_folders` |
| Histórico de commits | `repository_commits` |
| Snapshots imutáveis dos commits | `repository_commit_files`, `repository_commit_folders` |
| Perfil associado à conta | `profiles`, criado pelo trigger de Auth já instalado |

Os IDs gerados pela aplicação continuam a ser guardados como texto; não é necessário converter os identificadores internos do editor para UUID.

## 3. Protecção e isolamento

- O navegador usa apenas o cliente Supabase público já configurado em Fase 3.
- Não é usada nem exposta qualquer chave `service_role` ou `sb_secret`.
- As operações são executadas com a sessão Auth actual; as políticas RLS validam o utilizador no PostgreSQL.
- Os filtros `owner_id` são incluídos nas consultas e operações de escrita, mas não substituem as políticas RLS.
- As relações entre projecto, ficheiros, pastas, repositório, branches e commits são impostas pelas chaves estrangeiras do esquema existente.
- A sincronização de snapshots escreve as pastas antes dos ficheiros dependentes, para respeitar as relações de parent folder.

## 4. Sincronização e recuperação

- Ao iniciar sessão, a aplicação carrega projectos, ficheiros, pastas e progresso da conta.
- Criação, actualização e eliminação de projectos usam PostgreSQL.
- Progresso de cursos e desafios usa operações `upsert` por chave composta de proprietário e item.
- Repositórios mantêm branches, ficheiros, pastas, commits e snapshots no modelo relacional.
- As alterações locais continuam guardadas e espelhadas em IndexedDB.
- Quando uma operação de nuvem falha, os marcadores de sincronização pendente permanecem no dispositivo e a interface mantém a cópia local.
- Não foi activada uma importação automática de todos os dados antigos do navegador; eventuais dados antigos continuam sujeitos ao fluxo de importação local já existente.

## 5. Limites mantidos para as fases seguintes

- Ficheiros binários continuam temporariamente representados pelo conteúdo/base64 do modelo actual na coluna `content`. Os buckets privados Supabase já existentes ainda não estão ligados ao fluxo de upload/download do editor. A integração de Storage fica para a fase específica de armazenamento.
- Mantém-se um limite provisório de tamanho de snapshot enquanto o Storage não estiver integrado.
- Os Workers de IA, Plugins, Deploy e ligações externas continuam a ter validação de identidade antiga. Precisam da migração de tokens para Supabase na fase dedicada aos Workers; não se considera esses serviços integrados nesta fase.
- A catálogo antigo de fornecedores externos ainda contém Firebase. Esta fase migra o armazenamento interno do LUZACODE; a limpeza do fornecedor externo e dos artefactos antigos fica para a fase de remoção final.

## 6. Verificações executadas

- [x] A branch foi criada a partir da Fase 3; `main` não foi alterada.
- [x] O cliente de dados Supabase está incluído na ordem correcta de scripts.
- [x] Sintaxe JavaScript de `app.js` validada.
- [x] Sintaxe JavaScript de `supabase-data.js` validada.
- [x] Colunas reais das 13 tabelas consultadas e comparadas com o mapeamento do adaptador.
- [x] As 13 tabelas têm RLS activo e quatro políticas por tabela (SELECT, INSERT, UPDATE e DELETE).
- [x] As 13 tabelas têm permissões CRUD para o papel `authenticated`; não foi concedido acesso `anon` nesta verificação.
- [x] As gravações de pastas e ficheiros são sequenciadas para respeitar as chaves estrangeiras.
- [ ] Teste ponta-a-ponta de registo/login e sincronização com uma conta autenticada.
- [ ] Teste de isolamento entre duas contas.
- [ ] Teste funcional no navegador Android, em orientação vertical e horizontal.
- [ ] Teste de carregamento e gravação de ficheiros binários através de Supabase Storage.
- [ ] Migração dos Workers e execução dos testes integrados das funcionalidades que dependem deles.

Os testes assinalados como pendentes exigem uma sessão de teste real e validação no browser. Não foram simulados como concluídos.

## 7. Segurança e produção

- Não foi executado SQL de migração de dados nesta fase; o esquema Fase 2 existente foi reutilizado.
- Não foram lidas nem transferidas linhas de utilizadores.
- A branch `main`, o ambiente Pages de produção e os Workers de produção permanecem inalterados.
- A publicação desta branch é apenas Preview e não é uma autorização para merge em `main`.

## 8. Ficheiros desta fase

- `supabase-data.js` — adaptador Supabase/PostgreSQL para a camada de dados.
- `app.js` — inicialização e operações do núcleo ligadas ao adaptador.
- `index.html` — inclusão do novo módulo no carregamento da aplicação.
- `docs/FASE-10-4-SUPABASE-POSTGRES-DADOS.md` — relatório e limites da fase.

**Estado:** camada de dados PostgreSQL implementada no código. A aprovação operacional completa depende dos testes autenticados no browser e da migração dos Workers nas fases seguintes.
