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
