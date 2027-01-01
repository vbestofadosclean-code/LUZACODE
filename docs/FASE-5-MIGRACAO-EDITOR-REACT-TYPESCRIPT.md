# Fase 5 — Migração do Editor existente para React e TypeScript

## Objectivo

Migrar a interface do Editor já existente para React e TypeScript, sem criar um segundo editor e sem substituir o motor CodeMirror 6. O Editor continua a utilizar os mesmos projectos, ficheiros, pastas, repositórios, mecanismos de gravação e recuperação, histórico, execução e pré-visualização.

## O que passou para React

- Cabeçalho do Editor: nome do projecto, linguagem, Guardar, Build, Parar, Commit e Executar.
- Barra de ferramentas: números de linha, ecrã inteiro, tamanho do texto, formatação, Localizar e Limpar.
- Árvore de ficheiros e pastas, incluindo estados de selecção, expansão, corte e ficheiros abertos.
- Separadores dos ficheiros actualmente abertos.

Os três pontos de montagem React são `editorReactIsland`, `editorFileTreeReactIsland` e `editorFileTabsReactIsland`.

## Compatibilidade preservada

Os controlos antigos ficam num bloco oculto de compatibilidade, mantendo os IDs usados pelo controlador da aplicação e pelo CodeMirror. A interface React encaminha acções para esses controlos. A árvore React mantém os atributos `data-node-*` e `data-drop-target`, e os separadores mantêm `data-tab-id`; por isso os listeners delegados existentes continuam a processar cliques, menu de contexto, toque e arrastar/largar.

A ponte `LuzaCodeEditorBridge` fornece apenas metadados necessários à apresentação: identificadores, nomes, caminhos, hierarquia, separadores abertos, estado de gravação e preferências de interface. Não fornece texto nem conteúdo de ficheiros.

O ficheiro `editor-codemirror.mjs` não foi alterado. O `textarea#codeEditor` e o `codePanel` permanecem no DOM e continuam a ser a API de compatibilidade usada pelo CodeMirror 6, LSP e execução.

## Ajustes adicionais solicitados

- A navegação das Definições chama agora explicitamente o controlador de categoria para mostrar o painel correspondente, e desloca a página até ao painel em ecrãs pequenos.
- O botão de criar projecto no topo e a acção secundária do Dashboard foram reduzidos.
- Foram removidos os dois cartões finais do Dashboard sobre criação de projectos e exploração da LUZACODE AI.

## Limites desta fase

A lógica de domínio do Editor continua centralizada em `app.js` e nos módulos existentes. Esta fase migra a camada de interface e estabelece uma ponte tipada, evitando uma reescrita arriscada dos fluxos de ficheiros, repositórios e execução. Não altera tabelas, políticas RLS, autenticação, Storage nem Workers do Supabase/Cloudflare.

## Verificação

O workflow da Fase 5 executa TypeScript, build e testes das fases 1 a 5. Os testes verificam a preservação do CodeMirror, da árvore de ficheiros, abas, atributos usados pelos eventos existentes, ponte sem conteúdo de ficheiros, navegação de Definições e ajustes do Dashboard. A publicação é feita apenas no projecto Cloudflare Pages Preview.
