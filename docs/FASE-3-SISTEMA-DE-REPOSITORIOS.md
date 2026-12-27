# LUZACODE — Fase 3: ambiente individual de projecto e repositório próprio

**Data:** 27 de dezembro de 2026  
**Branch:** `fase-3/estrutura-projecto`  
**Base funcional:** `fase-3/repositorios`  
**Objectivo:** cada projecto passa a ter um ambiente próprio, com navegação contextual, editor principal e repositório privado individual.

## 1. Nova arquitectura

A área global de Projectos contém apenas a lista de projectos. Os repositórios deixaram de aparecer nessa lista como uma área separada.

Ao abrir um projecto, o LUZACODE entra num ambiente dedicado a esse projecto. A barra de navegação normal é substituída por seis áreas:

1. **Deploy** — serviços Cloudflare, Netlify, Vercel e Render.
2. **Base de dados** — Supabase, Firebase, Neon e MongoDB.
3. **Editor** — editor principal do projecto; é a área aberta por omissão.
4. **Repositório** — o repositório privado daquele projecto, com branches, ficheiros, commits e histórico.
5. **LUZA CODE AI** — espaço de assistência contextual, preparado para a Fase 6.
6. **Definições** — nome, descrição e tecnologia principal do projecto.

O botão **Voltar**, no canto superior esquerdo, sai do ambiente do projecto e devolve à página normal de onde o projecto foi aberto. A navegação habitual do LUZACODE continua preservada fora deste ambiente.

## 2. Um repositório por projecto

O repositório é associado ao identificador do projecto. Quando um projecto é aberto pela primeira vez, o LUZACODE cria o respectivo repositório privado, copia a árvore actual de ficheiros e pastas para a branch `main` e cria o commit inicial.

Quando o projecto já tem repositório, o LUZACODE recupera o estado local/remoto desse mesmo repositório. Não cria um repositório global nem mistura o conteúdo de projectos diferentes.

O repositório mantém:
- branch principal `main`;
- branches adicionais com árvores próprias;
- criação, abertura, renomeação e remoção segura de ficheiros;
- criação e renomeação de pastas e remoção de pastas vazias;
- commits com mensagem, autor, data, branch, pai e snapshot;
- histórico de versões;
- restauro de uma versão como um novo commit;
- favorito, arquivo e definições privadas;
- exportação ZIP.

O editor é a área principal de edição. Guardar na branch `main` actualiza também o documento do projecto; guardar numa branch alternativa actualiza apenas essa branch, sem substituir os ficheiros da branch principal. Ao mudar de branch, o editor passa a mostrar a árvore dessa branch.

## 3. Estrutura de dados por projecto

A estrutura remota passa a ficar dentro do documento do projecto:

```text
users/{uid}/projects/{projectId}
  repository/{repositoryId}
    branches/{branchId}
      files/{fileId}
      folders/{folderId}
    commits/{commitId}
      files/{fileId}
      folders/{folderId}
```

O documento do projecto continua a guardar os dados necessários à lista e à abertura inicial. O documento do repositório guarda metadados e a associação ao projecto. Cada branch tem uma árvore de trabalho própria e cada commit guarda um snapshot imutável dos ficheiros e pastas.

A cache local mantém a mesma separação por conta, repositório e branch. Os identificadores pendentes de branches e commits continuam a ser mantidos para tentar sincronizar posteriormente.

**Atenção às regras Firestore:** a aplicação usa agora subcolecções `repository` dentro de cada documento de projecto. As regras existentes no Firebase Console não foram consultadas nem alteradas nesta fase. Se não autorizarem explicitamente essas subcolecções para o UID proprietário, as operações remotas serão recusadas e a aplicação manterá a cópia local pendente. Antes da aprovação final, as regras têm de ser revistas e testadas.

## 4. Deploy e bases de dados

A área Deploy apresenta quatro opções:
- Cloudflare;
- Netlify;
- Vercel;
- Render.

A área Base de dados apresenta:
- Supabase;
- Firebase;
- Neon;
- MongoDB.

Cada fornecedor tem uma acção **Conectar**. Nesta fase, os botões apresentam o estado de preparação e indicam a fase técnica necessária. Não recolhem, guardam nem enviam tokens, palavras-passe, connection strings ou chaves privadas.

A ligação real fica para as fases próprias:
- **Fase 4:** integração e ligação segura de bases de dados.
- **Fase 5:** integração e ligação de serviços de Deploy.

Assim, a interface não apresenta fornecedores como conectados quando ainda não existe uma ligação real configurada.

## 5. LUZA CODE AI e definições

A área LUZA CODE AI é contextual ao projecto e encontra-se preparada para a integração prevista na Fase 6. Ainda não executa operações de IA.

As definições permitem alterar nome, descrição e tecnologia principal do projecto. As alterações são guardadas na cache local e sincronizadas para o documento do projecto quando a conta e o Firestore estão disponíveis.

## 6. Compatibilidade e protecção de dados

- Os projectos existentes não são eliminados nem convertidos.
- Os dados antigos continuam na colecção `users/{uid}/projects`.
- O repositório é criado numa subcolecção própria de cada projecto.
- O conteúdo do projecto original e a sua branch `main` são mantidos sincronizados quando se guarda o editor.
- Branches alternativas não substituem o projecto principal.
- Commits anteriores não são apagados quando uma versão é restaurada.
- A cópia local e os marcadores de sincronização pendente continuam activos.
- Cursos, desafios, autenticação, favoritos, recuperação do editor e preferências da aplicação foram preservados.
- A branch `main` do GitHub não é alterada nesta fase.

## 7. Limites desta fase

- Os botões Conectar de Deploy e Bases de dados são pontos de entrada visuais; não fazem OAuth nem guardam credenciais. A ligação funcional fica nas Fases 4 e 5.
- LUZA CODE AI continua em preparação; a implementação funcional é prevista para a Fase 6.
- O gestor de repositórios é interno ao LUZACODE; ainda não implementa o protocolo Git para push/pull, GitHub/GitLab, pull requests ou colaboração.
- Repositórios são privados nesta fase. Não existe partilha pública.
- O suporte de ficheiros grandes e armazenamento durável será tratado na fase de armazenamento.
- As regras Firestore para as subcolecções novas ainda precisam de validação no Firebase Console.

## 8. Verificações e testes pendentes

Verificações estáticas previstas:
- [x] Área Projectos sem lista global de repositórios.
- [x] Navegação individual com os seis módulos definidos.
- [x] Editor principal integrado no ambiente do projecto.
- [x] Botão Voltar para a navegação normal.
- [x] Lista de fornecedores de Deploy e bases de dados com acção Conectar.
- [x] Repositório associado ao identificador do projecto.
- [x] Dados do repositório endereçados em subcolecções dentro do projecto.
- [x] Branches e commits independentes e sincronização pendente preservada.
- [ ] Testar criação e abertura de projectos numa conta Firebase real.
- [ ] Confirmar regras de acesso às subcolecções `repository`.
- [ ] Confirmar isolamento de dados entre duas contas.
- [ ] Testar criação/troca de branches, commits e restauro em diferentes projectos.
- [ ] Testar a navegação completa e a edição em Android, na vertical e na horizontal.
- [ ] Validar o estado real das opções de conexão nas Fases 4 e 5.

**Critério de aprovação:** um projecto deve abrir no seu próprio ambiente; cada projecto deve ter um único repositório privado; o editor deve trabalhar sobre a branch seleccionada; o botão Voltar deve devolver à navegação habitual; e os dados de dois projectos/contas não podem ser misturados.

As verificações estáticas não substituem os testes funcionais com contas de teste e regras reais do Firestore.
