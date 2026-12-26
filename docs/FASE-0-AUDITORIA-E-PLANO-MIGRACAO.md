# LUZACODE — Fase 0: auditoria e preparação

**Data da auditoria:** 27 de dezembro de 2026  
**Repositório:** `vbestofadosclean-code/LUZACODE`  
**Branch de trabalho:** `fase-0/preparacao`  
**Branch de segurança:** `backup/fase-0-main-2026-12-27`  
**Commit-base:** `057f85c79f5cfca7a25db90499dd8d221ed6ccbd`

## 1. Objetivo e limites desta auditoria

Esta auditoria foi feita por leitura estática dos ficheiros na branch de preparação. Não foram executados testes no navegador, nem foram consultados os painéis Firebase ou Supabase. Por isso, as regras de segurança, os dados reais, os utilizadores existentes e a configuração efetiva dos serviços externos continuam por verificar.

A branch `main` não foi alterada. A branch de segurança e a branch de trabalho foram criadas a partir do mesmo commit-base.

## 2. Estado do repositório

- Branch principal: `main`.
- Branches criadas para esta fase:
  - `backup/fase-0-main-2026-12-27`
  - `fase-0/preparacao`
- As três branches apontam para o commit-base acima.
- A árvore completa do commit contém sete ficheiros:
  - `README.md`
  - `index.html`
  - `app.js`
  - `style.css`
  - `firebase-config.js`
  - `netlify.toml`
  - `_headers`
- Não há `package.json`, ficheiro de lock, configuração Supabase, scripts de migração nem ficheiros de regras Firebase nesta árvore.
- O commit-base foi criado em 24 de outubro de 2026.

## 3. Arquitetura atualmente encontrada

### Frontend e publicação

A aplicação é um site estático, sem processo de compilação configurado. O `netlify.toml` define a raiz do repositório como diretório de publicação.

O HTML carrega Firebase SDK compat versão 10.12.5 para:
- Firebase App;
- Firebase Authentication;
- Cloud Firestore.

O código da aplicação está concentrado num único `app.js` com aproximadamente 5.081 linhas e 330 KB. O `style.css` tem aproximadamente 50 KB. Não há atualmente uma arquitetura React/Vite/TypeScript no repositório.

### Editor e execução

O seletor principal do editor oferece:
- HTML + CSS + JavaScript;
- JavaScript.

A pré-visualização de HTML/CSS/JavaScript usa um `iframe` com sandbox. O README descreve limitações da pré-visualização e a necessidade de testar funcionalidades que dependem de uma origem HTTP(S) real.

Python é mencionado no Manual e o código reconhece ficheiros `.py`, mas não existe uma opção de execução Python no seletor principal do editor nesta versão. TypeScript, React, Next.js, Vue e os restantes ambientes planeados ainda não estão implementados como fluxos executáveis.

### Contas e autenticação

O código atual usa Firebase Authentication com email e palavra-passe.

A rotina de inicialização configura persistência de autenticação `NONE` e termina uma sessão anterior antes de observar o estado de autenticação. O comentário no código indica que a V1 exige novo login quando a aplicação é aberta ou recarregada. Esta decisão deve ser revista quando a experiência de contas for redesenhada.

### Firestore: dados encontrados

Os dados em nuvem são guardados em subcoleções dentro de `users/{uid}`:

| Subcoleção | Campos observados nos documentos |
|---|---|
| `projects` | `name`, `language`, `code`, `files`, `folders`, `favorite`, `updated_at`, `created_at` |
| `course_progress` | `course_id`, `exercises_completed`, `updated_at` |
| `challenge_progress` | `challenge_id`, `completed`, `completed_at` |

Os ficheiros e pastas de cada projeto são armazenados como arrays dentro do documento do projeto. O código também implementa marcadores locais para sincronizações pendentes e eliminações ainda não confirmadas na nuvem.

### Armazenamento local e recuperação

O projeto mantém dados locais separados por utilizador, incluindo:
- projetos;
- progresso dos cursos;
- desafios concluídos;
- identificadores de sincronização pendente;
- identificadores de projetos apagados ainda por sincronizar.

Também existe uma base IndexedDB chamada `luzacode-v1-local-recovery`, com um object store `records`, usada como cópia de recuperação. Os rascunhos do editor têm uma chave de recuperação própria por utilizador.

A aplicação tem ainda um fluxo para detetar e importar projetos antigos guardados no navegador para uma conta autenticada.

### Firebase Storage

A configuração Firebase contém a referência do bucket, mas a aplicação não carrega o SDK Firebase Storage nem foram encontradas chamadas de upload/download para Firebase Storage no código analisado. Assim, não há evidência no repositório de ficheiros de utilizador atualmente guardados nesse serviço. Isto deve ser confirmado no painel Firebase antes de declarar que o bucket está vazio.

### Segurança Firebase ainda por confirmar

O README informa que as regras Firestore/Storage não estão incluídas no repositório e têm de ser verificadas no Firebase Console. Não foi possível confirmar nesta auditoria:
- se todas as leituras e escritas exigem autenticação;
- se cada utilizador só acede aos próprios documentos;
- se existem regras para Storage;
- se há utilizadores ou dados fora das coleções utilizadas pelo frontend.

Não se deve assumir que a segurança está garantida apenas porque o frontend usa autenticação.

## 4. Plano preliminar Firebase → Supabase

A migração será feita em etapas e sem desligar o Firebase antecipadamente.

1. **Inventário e cópia externa:** obter exportação segura dos utilizadores Firebase e dos dados Firestore, incluindo as subcoleções de cada UID. Guardar os ficheiros de exportação fora do repositório e nunca publicar chaves privadas ou credenciais.
2. **Mapeamento de identidades:** definir como cada UID Firebase será associado ao utilizador correspondente em Supabase Auth. Testar o processo de importação de contas e a compatibilidade dos hashes de palavra-passe antes de prometer que os utilizadores poderão entrar com a palavra-passe antiga.
3. **Modelo PostgreSQL:** preparar tabelas para projetos, progresso de cursos e progresso de desafios. Os arrays `files` e `folders` podem começar como JSONB enquanto se avalia se devem ser normalizados em tabelas próprias.
4. **Segurança:** ativar Row Level Security em todas as tabelas expostas e criar políticas por proprietário. As operações de atualização devem validar tanto a linha existente como os novos valores.
5. **Migração de dados em ambiente de teste:** importar uma amostra, comparar contagens e conteúdo, testar acentos, datas, ficheiros, pastas, favoritos e dados de progresso.
6. **Integração gradual:** ligar o frontend ao Supabase numa branch de desenvolvimento e testar com contas de teste. O Firebase permanece disponível enquanto os fluxos críticos não forem verificados.
7. **Validação e transição:** confirmar autenticação, recuperação de conta, leitura/escrita, isolamento entre utilizadores, sincronização e recuperação de dados. Só depois de uma decisão explícita e de um plano de reversão se poderá considerar desativar Firebase.

A documentação oficial atual do Supabase descreve ferramentas separadas para exportar/importar utilizadores Firebase Auth e para converter coleções Firestore em dados PostgreSQL. Como os dados deste projeto estão em subcoleções `users/{uid}/...`, será necessário confirmar se a ferramenta de exportação cobre esta estrutura ou criar um exportador específico por utilizador. A importação de utilizadores exige informação sensível do Firebase e credenciais Supabase; esses ficheiros devem ficar apenas num ambiente seguro, nunca em commits públicos.

Referências técnicas:
- https://supabase.com/kb/guides/migrate-from-firebase-auth
- https://supabase.com/kb/guides/migrate-from-firestore-data
- https://supabase.com/kb/faqs/auth/firebase-auth-third-party-auth

## 5. Correspondência preliminar de dados

| Origem atual | Destino a desenhar |
|---|---|
| `users/{uid}/projects/{projectId}` | Tabela `projects`, associada ao utilizador |
| `users/{uid}/course_progress/{courseId}` | Tabela `course_progress`, com utilizador e curso |
| `users/{uid}/challenge_progress/{challengeId}` | Tabela `challenge_progress`, com utilizador e desafio |
| Firebase Authentication | Supabase Auth, após testar a importação e a transição de palavras-passe |
| `files` e `folders` dentro do projeto | JSONB inicialmente ou tabelas relacionadas, conforme o modelo final |
| Cache local e rascunhos | Preservar durante a transição; não tratar como substitutos da exportação oficial da nuvem |

Esta tabela é um mapa preliminar, não uma migração já executada nem um schema SQL aprovado.

## 6. Riscos e decisões que ficam protegidos

- Não apagar nem substituir `firebase-config.js` nesta fase.
- Não remover os SDKs Firebase nem desligar Firebase Authentication ou Firestore.
- Não publicar service-account keys, palavras-passe da base de dados, tokens ou chaves secretas.
- Não remover o modo local, IndexedDB, mecanismos de recuperação ou dados de cursos/desafios sem análise específica.
- Não alterar a branch `main` durante o desenvolvimento da nova arquitetura.
- Não assumir que o bucket Firebase Storage está vazio sem consultar o painel.
- Não iniciar a migração de contas reais sem uma exportação segura e um teste controlado.

## 7. Trabalho concluído nesta fase

- [x] Confirmado o acesso ao repositório e as permissões de leitura/escrita reportadas pelo GitHub.
- [x] Confirmado o commit-base da branch principal.
- [x] Criada a branch de segurança.
- [x] Criada a branch de trabalho da Fase 0.
- [x] Inspecionada a árvore completa do repositório.
- [x] Inspecionados os ficheiros HTML, CSS, JavaScript, configuração Firebase, cabeçalhos e publicação Netlify.
- [x] Identificadas as coleções Firestore e os principais campos usados pelo frontend.
- [x] Identificados os mecanismos de cache e recuperação local.
- [x] Preparado o plano preliminar de migração Firebase → Supabase.

## 8. Pendências antes de considerar a Fase 0 concluída

- [ ] Verificar no Firebase Console as regras Firestore, Auth, domínios autorizados e a existência de dados no Storage.
- [ ] Confirmar o estado real e o volume das coleções e subcoleções.
- [ ] Fazer exportação externa e segura dos dados e utilizadores, caso existam dados reais a preservar.
- [ ] Confirmar o projeto Supabase de destino e os métodos de autenticação pretendidos.
- [ ] Desenhar e rever o schema PostgreSQL e as políticas RLS com base numa amostra real exportada.
- [ ] Definir o teste de migração e o procedimento de reversão antes de qualquer transição de produção.

**Critério de saída:** a Fase 0 só estará concluída quando as pendências externas que afetam os dados e a segurança estiverem verificadas e o plano de migração estiver validado. Até lá, o trabalho de interface e arquitetura deverá continuar apenas na branch de desenvolvimento, sem alterações destrutivas aos serviços atuais.

## 9. Verificação da ligação Supabase disponível

A listagem de projetos Supabase acessíveis nesta sessão devolveu `afrilink-dev` e `Luza Connect`. Não apareceu um projeto com o nome `LUZACODE`. Não foram consultadas tabelas, alterados esquemas ou executadas operações nesses projetos, porque não está confirmado que algum deles seja o destino desta migração.

Antes de preparar ou executar SQL, é necessário confirmar qual é o projeto Supabase destinado ao LUZACODE (ou decidir criar um projeto próprio, considerando os custos e a região).
