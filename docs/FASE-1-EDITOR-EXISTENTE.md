# Fase 1 — Modernização do editor existente

## Decisão de arquitectura

A Fase 1 moderniza o painel de código existente (`#write` / `#codePanel`). Não cria uma segunda página nem um segundo editor. O `textarea#codeEditor` permanece no DOM como API de compatibilidade para o código legado de `app.js`, mas a edição visual passa a ser feita pelo CodeMirror 6 no mesmo painel.

O módulo `editor-codemirror.mjs` carrega dependências CodeMirror 6 com versões fixas por ES modules. Se a CDN não estiver disponível, a classe do editor avançado não é activada e o `textarea` original continua visível e utilizável.

## Funcionalidades entregues

- CodeMirror 6 no painel de código actual, com suporte de realce para HTML, CSS, JavaScript, JSX, TypeScript, JSON e Python.
- Indentação automática, correspondência e fecho de parênteses, dobragem de código e numeração de linhas configurável.
- Sugestões e preenchimento automático contextual, com catálogo local por linguagem e ponto de extensão para sugestões recebidas de um servidor LSP.
- Diagnósticos de sintaxe apresentados no painel e com navegação para a posição do problema.
- Pesquisa no ficheiro através do novo controlo da barra existente e de Ctrl+F.
- Barra táctil de caracteres de programação para utilização em telemóveis.
- Compatibilidade para o código existente que lê/escreve `#codeEditor`, obtém a selecção, define o foco e altera `readOnly`. As alterações no CodeMirror disparam o evento `input` da textarea para reutilizar o histórico, a gravação, a recuperação e a sincronização já implementados.
- Movimento de pastas completas por arrastar e largar, com prevenção de ciclos e tratamento de nomes repetidos.

## LSP

Esta fase prepara a interface de integração, mas não instala nem inicia ainda servidores de linguagem. `window.LuzaCodeEditor` expõe:

- `applyLspDiagnostics(items)` para receber diagnósticos no formato LSP;
- `setLspCompletionProvider(provider)` para fornecer uma fonte de completions;
- `setLspStatus(status)` para apresentar o estado da ligação.

O transporte WebSocket, os processos de servidores de linguagem, a gestão de sessões e o encaminhamento por projecto ficam para a Fase 3, quando a infraestrutura segura de execução estiver disponível.

## Dependências

As dependências são importadas de `esm.sh` com versões explícitas, sem converter nesta fase o site estático para Vite nem alterar o processo de deploy do Netlify. Se o carregamento falhar, o editor anterior é mantido como fallback.

## Compatibilidade e testes

O modelo de projecto, IDs, pastas, ficheiros, gravação, sincronização de dados, histórico, atalhos, importação, exportação ZIP, pré-visualização por iframe e área de projecto não são substituídos.

Executar:

- `node --check app.js`
- `node --check editor-codemirror.mjs`
- `node tests/phase1-editor-integration.test.cjs`
- os testes existentes da Fase 3 e Fase 4.

A verificação estática não substitui o teste manual em navegador/telemóvel. Antes de publicar, confirmar edição, gravação/reabertura, undo/redo, leitura/escrita de ficheiros, modo read-only de ficheiros binários, fullscreen, consola e fallback sem CDN.
