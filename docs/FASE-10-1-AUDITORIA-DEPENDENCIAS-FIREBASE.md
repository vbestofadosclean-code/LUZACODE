# LUZACODE — Fase 10, Fase 1: Auditoria de dependências Firebase

**Data:** 28 de dezembro de 2026  
**Repositório:** `vbestofadosclean-code/LUZACODE`  
**Branch de trabalho:** `fase-10/1-auditoria-dependencias-firebase`  
**Branch-base:** `fase-9/migracao-firebase-supabase`  
**Âmbito:** auditoria estática do código e leitura do estado do projecto Supabase. Não foram alterados os serviços de produção, não foram apagados dados e não foi iniciada qualquer migração de dados.

## 1. Decisão confirmada

O Firebase será retirado por completo do núcleo do LUZACODE. O Supabase passará a ser o fornecedor nativo de autenticação, base de dados, armazenamento de ficheiros e sincronização em tempo real.

A pedido do proprietário do projecto, esta transição será feita como uma instalação limpa: **não será feita migração de utilizadores, documentos Firestore ou projectos Firebase**. O utilizador declarou que ainda não existem projectos ou dados reais a preservar.

Esta decisão também abrange a remoção do Firebase como fornecedor opcional apresentado nos conectores de bases de dados do LUZACODE. Não ficará uma opção Firebase na interface de produto.

## 2. Estado observado

- O projecto Supabase dedicado `LUZACODE` existe e está `ACTIVE_HEALTHY`.
- Project ref: `axamxkavspcyxdjfqgsb`.
- Região: `eu-central-1`.
- A tabela temporária `public.luzacode_records` tinha 0 registos na verificação.
- A tabela temporária `public.luzacode_migration_state` tinha 0 registos na verificação.
- A Edge Function `luzacode-data` estava activa, mas ainda validava tokens do Firebase.
- O esquema actual é o esquema genérico criado para a tentativa de compatibilidade Firestore → Supabase; não é o modelo relacional definitivo do LUZACODE.

A contagem zero nas duas tabelas Supabase confirma que não foi concluída uma transferência de documentos por esse mecanismo. **Não é uma auditoria ao conteúdo total do projecto Firebase** e não prova que o Firestore antigo esteja vazio. A decisão de não importar dados decorre da instrução do proprietário, não de uma presunção sobre o conteúdo do Firebase.

## 3. Inventário de dependências encontradas

| Área | Ficheiros / pontos encontrados | O que depende do Firebase | Acção prevista |
|---|---|---|---|
| SDK no navegador | `index.html` (linhas 9–12) | Firebase App, Auth e Firestore compat 10.12.5; carrega `firebase-config.js` | Retirar os três SDKs e a configuração depois de o cliente Supabase estar funcional |
| Configuração pública | `firebase-config.js` | Project ID, authDomain, API key Web, appId e referência do bucket | Deixar de carregar e remover o ficheiro após substituição |
| Inicialização da aplicação | `app.js` (aprox. linhas 1647–1662) | Cria `firebaseApp`, `firebaseAuth`, `firestoreDb` e `cloudReady` | Substituir por um módulo central de inicialização Supabase |
| Contas | `app.js` (`authenticate`, `initFirebase`, `handleAccountAction`) | Registo, login, observação de sessão, logout, mensagens de erro e persistência `NONE` | Implementar Supabase Auth: registo, login, logout, sessão persistente, confirmação de email e recuperação de palavra-passe |
| Dados principais | `app.js` (`userCollection`, `loadCloudData`, `syncProjectSnapshotToCloud`, `deleteProjectFromCloud`) | Leitura/escrita de projectos, progresso de cursos, desafios, favoritos, eliminações e sincronização pendente | Substituir por consultas PostgreSQL tipadas/organizadas, sempre com RLS |
| Repositórios | `app.js` (`repoFirestoreRef`, `repoLoadIndexFromCloud`, `repoLoadDetail`, `repoSaveBranchCloud`, commits e snapshots) | Repositórios, branches, ficheiros, pastas, commits, carregamento e sincronização | Criar modelo relacional próprio e operações Supabase |
| API de bases de dados e Deploy | `app.js` (`projectDatabaseRequest`, `projectDeployRequest`) | Obtém Firebase ID token via `getIdToken()` para autorizar chamadas ao Worker | Enviar token da sessão Supabase e validar identidade no servidor |
| Plugins e IA | `fase8.js` | Usa `firebaseAuth.currentUser` e `getIdToken()` para gerir ligações de conta e executar plugins/pré-visualizações | Passar para Supabase Auth sem alterar o modelo de permissões dos plugins |
| Worker de IA | `workers/ai-api.js` | Verifica JWT Firebase com JWKS Google e project ID codificado | Validar token Supabase e obter UID autenticado |
| Worker de bases de dados/Deploy | `workers/database-api.js` | Verifica JWT Firebase; consulta directamente o Firestore REST para confirmar propriedade do projecto; tem validação e rótulos do fornecedor Firebase | Validar sessão Supabase e confirmar propriedade através das tabelas/RLS; remover o fornecedor Firebase |
| Worker de Plugins globais | `workers/account-plugins-api.js` | Verifica JWT Firebase; contém fornecedor Firebase, valida JSON de service account e chama APIs Google | Validar sessão Supabase e remover o fornecedor Firebase do catálogo e da lógica do Worker |
| Migração temporária | `supabase-migration.js` | Exporta dados Firestore, usa Firebase Auth e troca `firestoreDb` por um adaptador de compatibilidade | Eliminar da aplicação quando a integração Supabase nativa estiver pronta; não executar importação de dados |
| Função Supabase temporária | `supabase/functions/luzacode-data/index.ts` | Valida JWT Firebase, guarda documentos num repositório genérico e gere estados da migração | Substituir por operações nativas Supabase/RLS; manter Edge Functions apenas para operações que precisem de lógica de servidor |
| Schema temporário | `supabase/schema.sql` | Tabelas genéricas `luzacode_records` e `luzacode_migration_state` para compatibilidade Firestore | Desenhar schema relacional definitivo; retirar as tabelas temporárias depois de confirmar que já não são utilizadas |

### 3.1. Worker de IA

O Worker usa a identidade Firebase para autorizar pedidos de chat e execução de plugins. A substituição precisa preservar as verificações de âmbito, projecto autorizado, permissões de leitura e confirmação explícita de acções.

### 3.2. Worker de bases de dados e Deploy

Este é um ponto crítico: além da verificação do token Firebase, o Worker consulta a API REST do Firestore para confirmar que o projecto pertence ao UID autenticado. Essa confirmação deve passar a usar o utilizador Supabase autenticado e uma verificação de propriedade no PostgreSQL, não apenas confiar num `projectId` enviado pelo navegador.

### 3.3. Worker de Plugins globais

O Worker autentica o utilizador antes de ler, guardar e remover credenciais cifradas de serviços ligados. A mudança de identidade não pode quebrar o isolamento dos segredos por utilizador. O fornecedor Firebase deve ser retirado de `PROVIDERS`, validação de credenciais e chamadas de API Google.

## 4. Dependências que não são Firebase e devem ser preservadas

O código contém uma camada de recuperação local que não depende do Firebase e deve continuar a funcionar:

- cache local por conta;
- IndexedDB de recuperação;
- rascunhos do editor;
- marcadores de sincronização pendente;
- modo local/visitante;
- recuperação de alterações quando a rede falha.

A migração para Supabase Auth muda o identificador de utilizador. A nova implementação deve tratar as chaves locais de forma segura para não misturar dados de contas diferentes. Não se deve apagar IndexedDB ou localStorage como parte da limpeza Firebase.

Os serviços de Deploy (Cloudflare Pages, Netlify, Vercel e Render), os conectores Supabase, Neon e MongoDB, e as permissões da IA não são dependências Firebase e devem ser preservados.

## 5. Armazenamento de ficheiros

No frontend auditado são carregados Firebase App, Auth e Firestore, mas não é carregado o SDK Firebase Storage nem foram encontradas chamadas de upload/download para Firebase Storage na aplicação principal.

O `storageBucket` aparece apenas na configuração Firebase e nas informações do conector Firebase. A arquitectura nativa deverá usar Supabase Storage com buckets separados por finalidade e políticas de acesso por utilizador/projecto. Os ficheiros de código que pertencem a repositórios podem continuar no modelo próprio de ficheiros do LUZACODE ou ser movidos para Storage conforme o desenho da fase de arquitectura.

## 6. Arquitectura de destino

1. **Supabase Auth:** registo, login, logout, sessões, confirmação de email, recuperação e alteração de palavra-passe.
2. **PostgreSQL:** tabelas relacionais para perfis, projectos, progresso, repositórios, branches, ficheiros, pastas, commits e integrações.
3. **Row Level Security:** isolamento por proprietário em todas as tabelas expostas; políticas específicas para leitura, criação, actualização e eliminação.
4. **Supabase Storage:** ficheiros binários e anexos, com buckets e políticas próprias; não guardar chaves de servidor no cliente.
5. **Supabase Realtime:** activado apenas nas áreas que realmente precisam de actualizações em tempo real.
6. **Edge Functions / Cloudflare Workers:** operações privilegiadas e integrações externas. Os Workers devem validar a sessão Supabase e nunca aceitar UID ou propriedade fornecidos sem validação.
7. **Cliente Supabase:** usar chave publishable no navegador; nunca expor service_role/secret key.

O schema genérico da Fase 9 não será tratado como modelo final.

## 7. Plano de execução após a auditoria

- **Fase 2 — Arquitectura e schema:** desenhar tabelas, relações, índices, RLS, buckets, políticas e contratos das APIs.
- **Fase 3 — Supabase Auth nativo:** substituir completamente os fluxos de autenticação Firebase.
- **Fase 4 — Camada de dados:** substituir todas as operações Firestore para projectos, progresso e repositórios.
- **Fase 5 — Workers e APIs:** migrar a validação de identidade nos Workers de IA, bases de dados, Deploy e Plugins.
- **Fase 6 — Storage e Realtime:** implementar armazenamento de ficheiros e sincronização onde necessário.
- **Fase 7 — Remoção Firebase:** retirar SDKs, configuração, adaptador temporário, função Firebase-token e opções Firebase da interface e dos Workers.
- **Fase 8 — Testes integrados:** testar duas contas diferentes, permissões, recuperação de palavra-passe, CRUD completo, repositórios, IA, plugins, Deploy e isolamento RLS.

A ordem pode ser ajustada se os testes mostrarem dependências adicionais. A remoção dos últimos ficheiros Firebase só ocorre depois de todos os fluxos equivalentes estarem funcionais.

## 8. Testes e critérios de aceitação

A transição será considerada concluída apenas quando:

- [ ] É possível criar uma conta nova em Supabase Auth.
- [ ] Login, logout, sessão persistente, confirmação e recuperação de palavra-passe funcionam.
- [ ] Uma conta não consegue ler nem alterar dados de outra conta.
- [ ] Criar, editar, abrir e apagar projectos funciona.
- [ ] Criar e editar ficheiros e pastas funciona, incluindo movimentos entre pastas e raiz.
- [ ] Repositórios, branches, commits e histórico funcionam.
- [ ] Plugins, IA, gestão de bases de dados e Deploy continuam a funcionar com identidade Supabase.
- [ ] Upload, leitura e remoção de ficheiros funcionam com políticas correctas.
- [ ] A recuperação local continua funcional.
- [ ] A busca no código da aplicação e nos Workers não encontra dependências Firebase activas.
- [ ] A aplicação funciona numa branch de preview e passa os testes antes de qualquer decisão sobre `main`.

## 9. Limites desta Fase 1

- Não foi transferido nenhum dado Firebase.
- Não foram apagados nem alterados utilizadores, colecções ou configurações Firebase.
- Não foram aplicadas novas alterações SQL no Supabase.
- Não foram removidos SDKs ou ficheiros de configuração nesta fase.
- Não foram alteradas as branches `main` ou a branch de produção.
- A verificação do estado das tabelas Supabase foi feita por contagem; as regras, utilizadores e dados existentes no Firebase não foram auditados no painel Google.

## 10. Resultado

**Fase 1 — Auditoria de dependências Firebase: concluída ao nível do código e da arquitectura.**

O inventário identificou dependências no frontend, nos três Workers Cloudflare, na função Supabase temporária, no adaptador de migração e nos conectores Firebase apresentados aos utilizadores. A estratégia fica definida como instalação limpa no Supabase, sem importar dados Firestore nem contas Firebase.

A implementação começa na Fase 2, mantendo esta branch isolada da `main`.
