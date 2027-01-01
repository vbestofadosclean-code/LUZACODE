# LUZACODE — Fase 2: primeira interface React e melhoria visual

**Branch:** `migration/react-typescript-phase2`  
**Base:** branch `migration/react-typescript-phase1`  
**Objectivo:** migrar uma área real e isolável para React + TypeScript e melhorar a experiência visual sem reescrever a navegação nem os módulos críticos.

## 1. Área migrada

O Dashboard inicial (`#home`) passou a ser renderizado pelo React através de `src/main.tsx` e do ponto de montagem `#dashboardReactIsland`.

A migração utiliza a ponte `mountReactIsland` criada na Fase 1. Apenas o conteúdo interno do Dashboard é gerido pelo React; o cabeçalho, a navegação principal e as restantes páginas continuam a usar os seus mecanismos existentes.

## 2. Experiência e organização visual

A nova página inicial inclui:
- Uma área de boas-vindas com hierarquia visual mais clara.
- Acções principais para abrir o Editor e criar um projecto.
- Atalhos para Editor, Projectos, Manual e LUZACODE AI.
- Cartões auxiliares que orientam o início de um projecto e o acesso à IA.
- Ícones SVG consistentes, estados de foco, botões com áreas de toque adequadas e cartões responsivos.

No telemóvel, os atalhos passam para uma lista vertical e as acções mantêm texto explícito. Não se introduziu uma nova navegação nem se ocultaram funcionalidades existentes.

## 3. Compatibilidade com o legado

Os controlos React reutilizam os botões de navegação e criação de projecto já existentes (`.nav-item[data-page]` e `#newBtn`). Assim, a função legada `showPage()` continua a ser a única fonte de verdade para a navegação e para os efeitos associados a cada ecrã.

A secção de Dashboard antiga foi substituída; as páginas de autenticação, projectos, Editor, Manual, perfil, definições, LUZACODE AI, permissões e integrações mantêm os seus IDs e scripts.

## 4. Build de produção estática

O Vite passa a compilar a entrada TypeScript/React para `dist/`. O script `scripts/copy-legacy-assets.mjs` copia os scripts clássicos e os ficheiros de headers sem os transformar, preservando o carregamento existente.

O HTML final deixa de referenciar directamente o ficheiro TSX e passa a carregar o bundle JavaScript compilado. O processo de build ainda não altera qualquer deployment de produção.

## 5. Segurança e dados

Não foram alterados:
- Autenticação, tabelas, RLS, Storage, dados ou migrações do Supabase.
- Workers, secrets, bindings ou permissões Cloudflare.
- Contratos de autorização da LUZACODE AI.
- Estrutura do CodeMirror 6 e runtime de execução dos projectos criados pelos utilizadores.

A nova interface não lê nem altera dados privados; os seus botões delegam nos controlos já existentes.

## 6. Validação

O workflow da Fase 2 instala dependências, gera o lockfile npm se ainda não existir, executa `npm ci`, `npm run typecheck`, `npm run build` e os testes de integração estática do Dashboard.

Os testes verificam:
- Ponto único de montagem React e carregamento compilado.
- Persistência dos pontos de entrada de autenticação, Editor e permissões da IA.
- Presença dos scripts legados essenciais no artefacto final.

## 7. Limites desta fase

A migração React ainda abrange apenas o Dashboard inicial. As restantes páginas continuam no legado e serão migradas por etapas. O CodeMirror 6, a IA e as integrações não foram reescritos nesta fase.
