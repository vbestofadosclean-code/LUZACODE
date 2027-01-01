# Estrutura React + TypeScript

Esta pasta é a área de migração gradual da interface LUZACODE.

## Regras desta etapa

- Os novos componentes React/TypeScript devem ficar dentro de `src/`.
- O HTML existente e os scripts globais continuam a ser a entrada da versão funcional.
- Nenhum componente desta pasta é montado na aplicação ainda.
- Cada área só deve migrar depois de existir uma ponte explícita e testes de regressão.
- O editor continua a usar o CodeMirror 6 actual.
- Chamadas a Supabase, Workers e serviços externos devem continuar através das integrações existentes; nunca colocar segredos no frontend.

## Estrutura inicial

- `react/mount-island.tsx`: utilitário para montar/desmontar componentes React em elementos DOM existentes.
- `types/window.d.ts`: tipos mínimos para variáveis globais existentes.

A utilização real deste ponto de montagem começa numa fase posterior, depois de escolher e testar o primeiro ecrã a migrar.
