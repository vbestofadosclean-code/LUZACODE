# Fase 6A — Primeira entrega: domínio do Editor em TypeScript

## Objectivo

Começar a migração da lógica interna do Editor para TypeScript sem substituir o Editor existente, o CodeMirror 6 ou os mecanismos de persistência e execução já utilizados.

## O que foi migrado nesta entrega

- Cálculo da hierarquia de pastas e respectivos descendentes.
- Validação de movimentos de ficheiros entre pastas e raiz.
- Validação de movimentos de pastas, incluindo prevenção de ciclos.
- Detecção de nomes duplicados entre ficheiros e pastas.
- Contrato global tipado para disponibilizar o domínio ao controlador existente.
- Testes unitários das regras de hierarquia, movimentos, destinos inválidos e colisões de nomes.

## Integração e compatibilidade

O módulo TypeScript é carregado pelo ponto de entrada React/Vite e disponibilizado através de `window.LuzaCodeEditorDomain`. O controlador legado passa a delegar estas regras ao domínio TypeScript quando este está disponível.

As operações de mutação continuam a usar, nesta primeira entrega, o histórico de edição, a sincronização do ficheiro activo, os avisos, o estado de edição e a gravação existentes. Existe fallback para as validações anteriores caso o módulo TypeScript não esteja disponível.

## Preservado

- CodeMirror 6 e a API de compatibilidade `textarea#codeEditor`.
- Modelo de ficheiros/pastas e estrutura dos projectos existentes.
- Histórico, recuperação de rascunhos e sincronização local/nuvem.
- Arrastar/largar no computador e toque em dispositivos móveis.
- Repositórios, runtime, Build, execução e pré-visualização.
- Supabase, políticas de acesso e Cloudflare Workers.

## Limites desta entrega

Esta é a primeira subfase da migração do motor interno, não a conclusão da Fase 6A. A gravação/persistência, ciclo de vida do projecto, runtime, integração com repositórios e restantes comandos continuarão a ser migrados em entregas seguintes, com testes de regressão próprios.

## Verificação

O workflow da Fase 6 executa instalação reproduzível, verificação TypeScript, build Vite e toda a suite de regressão existente, acrescentando os testes unitários do domínio do Editor. O artefacto de build é publicado numa branch separada para o Preview; a branch `main` não é modificada.


# Fase 6B — Histórico, estado de edição e separadores em TypeScript

- Regras de comparação dos snapshots do projecto e do Editor.
- Pilhas Undo/Redo, limite de 80 operações e limpeza da pilha Redo após uma nova alteração.
- Agrupamento da escrita de texto usando o intervalo de 450 ms já existente.
- Operações de histórico para registar, reiniciar, desfazer e refazer alterações.
- Normalização dos separadores abertos para remover IDs repetidos ou ficheiros inexistentes.
- A lista de separadores devolvida ao React é normalizada pelo domínio TypeScript.

O controlador JavaScript mantém temporariamente o estado em memória e a coordenação do DOM/temporizador. A lógica de comparação e manipulação do histórico é executada pelo módulo TypeScript, com fallback legado durante o arranque. O CodeMirror, a persistência e os serviços Supabase não foram substituídos nesta subfase.

Os testes da Fase 6B cobrem snapshots, alterações de conteúdo, limites do histórico, Undo/Redo, agrupamento de texto, deduplicação e remoção de separadores. O workflow serializa as execuções de Push e Pull Request que publicam o mesmo artefacto Preview.


# Fase 6C — Modelos e ciclo de vida dos projectos em TypeScript

## O que foi migrado

- Modelos tipados de projecto, ficheiro e pasta, preservando metadados adicionais existentes.
- Normalização de projectos, incluindo compatibilidade com o campo legado `code`, hierarquia, nomes, tipos de projecto e runtime.
- Normalização e selecção do ficheiro principal do projecto.
- Criação do projecto vazio e do projecto inicial com os três ficheiros de exemplo.
- Construção do estado de sessão ao abrir, reiniciar ou criar projectos no assistente.
- Garantia de um ficheiro activo válido quando o controlador precisa de recuperar um projecto já carregado.

## Compatibilidade

A confirmação de alterações por guardar, as chamadas de persistência Supabase, a navegação, os controlos visuais e o CodeMirror continuam no controlador existente. O módulo TypeScript fornece os modelos e decisões puras do ciclo de vida. O controlador mantém fallback para o arranque clássico e dados de versões anteriores.

## Testes

Os testes cobrem projectos antigos, listas vazias intencionais, nomes de ficheiros, pastas órfãs, ficheiro principal, modelos vazio/inicial, sessão de projecto e recuperação de ficheiro activo. O workflow continua a validar TypeScript, build e todos os testes acumulados das fases anteriores.
