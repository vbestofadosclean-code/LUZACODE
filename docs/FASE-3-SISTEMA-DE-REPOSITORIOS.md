# LUZACODE — Fase 3: sistema próprio de repositórios

**Data:** 27 de dezembro de 2026  
**Branch:** `fase-3/repositorios`  
**Base:** `fase-2/mobile-first`  
**Objectivo:** introduzir no LUZACODE uma área própria para organizar código e controlar versões, integrada com o editor existente e desenhada para computador e telemóvel.

## 1. Resultado desta fase

A Fase 3 cria uma área de **Repositórios** separada dos **Projectos**. Os projectos guardados continuam a funcionar como antes; um repositório é uma entidade independente com branches, working tree, commits e histórico de versões.

A área tem:
- lista pesquisável de repositórios;
- filtros para activos, favoritos, arquivados e todos;
- cartões com estado de sincronização, branches e commits;
- painel de detalhe do repositório;
- criação a partir de um projecto guardado ou com README inicial;
- identificação de repositório privado;
- gestão de branches;
- gestão de ficheiros e pastas;
- commits com mensagem, autor, data, branch e versão-pai;
- snapshots dos ficheiros e pastas por commit;
- restauro de uma versão como um novo commit;
- favoritos e arquivo sem apagar o histórico;
- edição dos ficheiros no editor normal do LUZACODE;
- exportação da árvore actual para ZIP.

## 2. Modelo de utilização

### Criar um repositório

O utilizador pode criar um repositório vazio, que começa com um `README.md`, ou copiar o conteúdo de um projecto já guardado. O projecto de origem não é apagado nem modificado.

Cada repositório começa com uma branch `main` e um commit inicial (`Initial commit`).

### Trabalhar com branches

Cada branch mantém a sua própria árvore de ficheiros e pastas. O utilizador pode criar branches com nomes próprios, mudar de branch e continuar a trabalhar sem substituir os ficheiros de outra branch.

Para manter os identificadores de documentos seguros e simples, os nomes de branches nesta fase aceitam letras, números, ponto, hífen e underscore; não aceitam espaços nem barras.

### Guardar e criar commits

O botão **Guardar ficheiros** no editor grava a árvore de trabalho da branch activa. O botão **Commit** cria um registo de versão com:
- mensagem do commit;
- branch;
- autor associado à conta;
- data;
- identificador;
- commit-pai;
- número de ficheiros;
- snapshot dos ficheiros e pastas.

As alterações feitas directamente na área de ficheiros ficam assinaladas como locais pendentes até serem guardadas num commit. O histórico anterior não é reescrito quando é criado um novo commit.

### Restaurar versões

A acção Restaurar recupera os ficheiros e pastas do snapshot escolhido e cria um novo commit na branch actual. Não apaga nem substitui os commits anteriores.

### Exportar

O botão ZIP usa o exportador já existente no LUZACODE, mantendo os caminhos de ficheiros e a estrutura de pastas. A exportação não altera o conteúdo do repositório.

## 3. Estrutura de dados

A Fase 3 mantém o Firebase/Firestore actual. O modelo remoto preparado é:

```text
users/{uid}/repositories/{repoId}
  branches/{branchId}
    files/{fileId}
    folders/{folderId}
  commits/{commitId}
    files/{fileId}
    folders/{folderId}
```

O documento principal guarda os metadados do repositório (nome, slug, descrição, visibilidade, branch principal/actual, contagens, favorito, arquivo e datas).

Cada branch guarda a sua própria árvore de trabalho. Cada commit guarda os metadados e snapshots próprios dos ficheiros e pastas dessa versão. O conteúdo não é duplicado num único documento de metadados.

O navegador mantém uma cópia local por conta e por branch. As alterações de working tree e os commits que não conseguem chegar à nuvem ficam registados como pendentes por branch/commit. Numa gravação posterior com ligação disponível, o LUZACODE volta a tentar sincronizar as branches pendentes e os snapshots de commits guardados localmente. A interface mantém o estado local enquanto existir trabalho pendente e não apresenta uma cópia local como se estivesse sincronizada.

## 4. Segurança e visibilidade

Nesta fase, os repositórios são **privados e associados à conta autenticada**. O modo local pode manter repositórios apenas no dispositivo, sem os sincronizar com outras contas.

Não foi activada visibilidade pública, partilha por link nem colaboração multiutilizador. As regras actuais do Firestore não estão guardadas no repositório e ainda não foram auditadas no Firebase Console. Antes de expor repositórios a outras pessoas, será necessário:
1. confirmar regras de leitura/escrita por UID;
2. garantir que o proprietário não pode ser alterado pelo cliente;
3. definir regras de acesso público e partilha;
4. testar acesso entre duas contas distintas.

A interface não promete acesso público ou colaboração enquanto estes controlos não forem implementados e testados.

## 5. Limites desta implementação

- O sistema é um gestor interno de repositórios e versões do LUZACODE; não é ainda um servidor Git compatível com o protocolo Git.
- Não há ligação remota a GitHub/GitLab, push/pull, pull requests, merge requests ou colaboração em equipa.
- A branch principal inicial é `main`; não há ainda protecção de branches, tags, releases ou comparação visual de diferenças.
- O conteúdo de cada ficheiro é guardado em documentos Firestore separados. A aplicação recusa sincronizar um documento de ficheiro superior a 850 KiB e preserva a cópia local. O suporte durável a ficheiros grandes e binários deve ser evoluído com a arquitectura de armazenamento da fase própria.
- O carregamento do histórico remoto apresenta os 40 commits mais recentes; o contador mantém o total conhecido.
- A segurança efectiva do Firestore depende das regras configuradas no Firebase Console, que não foram modificadas nesta fase.
- A migração Firebase → Supabase continua suspensa e não foi iniciada.

## 6. Compatibilidade

- Os projectos existentes continuam na colecção `users/{uid}/projects`.
- Os repositórios usam a subcolecção separada `users/{uid}/repositories`.
- Não foram convertidos nem apagados projectos antigos.
- Cursos, desafios, favoritos, autenticação, cache local, IndexedDB e recuperação do editor foram mantidos.
- Não foram introduzidos frameworks, dependências ou processo de build.
- A navegação principal existente foi mantida; a área de repositórios fica dentro do espaço de trabalho, no separador próprio.

## 7. Verificações realizadas

- [x] Branch própria criada a partir de `fase-2/mobile-first`.
- [x] JavaScript verificado com compilação sintáctica.
- [x] HTML verificado para IDs duplicados.
- [x] CSS verificado para equilíbrio de blocos.
- [x] Estrutura de repositórios, branches e commits separada dos projectos.
- [x] Cópia local e marcadores de sincronização pendente implementados.
- [x] Protecção de alterações não guardadas ao trocar de repositório/branch ou restaurar versões.
- [x] Exportação ZIP reutiliza o exportador existente.
- [ ] Testar criação, sincronização e leitura numa conta Firebase real.
- [ ] Confirmar as regras Firestore para as subcolecções de repositórios.
- [ ] Testar duas contas e confirmar isolamento.
- [ ] Testar restauro, mudança de branch e exportação em telemóvel.
- [ ] Testar ficheiros binários e limites de tamanho no ambiente publicado.

**Limitação dos testes:** as verificações executadas nesta fase são estáticas. Não foram executadas operações em contas de teste nem confirmadas as regras do Firestore. Assim, a sincronização real entre dispositivos ainda precisa de validação com uma conta autenticada.

## 8. Critérios para aprovar a Fase 3

A fase só deve ser considerada aprovada depois de confirmar que:
- criar repositórios e importar projectos funciona;
- os ficheiros e pastas se mantêm ao recarregar;
- branches mantêm árvores separadas;
- commits guardam snapshots completos;
- restaurar cria uma nova versão sem apagar o histórico;
- o editor guarda na branch certa;
- os projectos normais não são confundidos com repositórios;
- os dados de uma conta não são visíveis noutra;
- a experiência de lista, detalhe e edição é confortável em telemóvel e computador.

A branch `main` não é actualizada nesta fase.
