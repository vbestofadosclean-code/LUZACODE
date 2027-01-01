# LUZACODE — Fase 3: migração das áreas principais para React

**Branch de implementação:** `migration/react-typescript-phase3`  
**Branch-base:** `migration/react-typescript-phase2`  
**Objectivo:** migrar a experiência de Projectos, Manual, Perfil e Definições para React/TypeScript e uniformizar a apresentação, preservando os controladores e os dados já utilizados pela aplicação.

## 1. Projectos

- A lista visual passa a ser renderizada por `ProjectsPage`.
- Cartões com hierarquia clara, estado de favorito, linguagem/framework, tipo, quantidade de ficheiros e data da última actualização.
- Acções de abrir, baixar, destacar como favorito, apagar e criar projecto reutilizam os controladores existentes.
- Pesquisa e filtro continuam a utilizar os mesmos controlos e critérios.
- A ponte React fornece apenas metadados do projecto; não expõe conteúdo de ficheiros, pastas, tokens ou credenciais.

## 2. Manual

- A navegação entre linguagens e o guia de atalhos é React.
- O conteúdo pedagógico detalhado, exemplos, secções por nível e acção «Usar no editor» continuam a ser gerados pelo motor do Manual já existente.
- A área estática `#manualContent` permanece antes de `app.js`, pois o motor legado necessita dela durante a inicialização.
- O filtro de linguagem mantém o mesmo identificador e o comportamento actual.

## 3. Perfil profissional

- O cabeçalho, a capa, o avatar, os cartões de biografia, tecnologias, especialidades, objectivos, links e portefólio foram reestruturados como componentes React.
- Mantêm-se os identificadores esperados por `profile.js`.
- Edição de dados, upload/remoção de fotografias, URLs assinados, privacidade por campo, selecção de projectos destacados e perfil público continuam a ser tratados pelos controladores existentes.
- O modal de edição permanece fora da ilha React e mantém a implementação original.

## 4. Definições

- Cabeçalho e resumo da conta migrados para React.
- A navegação dos dez separadores é React, com ícones SVG coerentes, estado activo, foco e disposição responsiva.
- Os dez painéis existentes e todos os elementos `data-setting-path` são preservados.
- A gravação local/nuvem, preferências do editor, exportação de dados, integração com notificações e acções de conta não foram reimplementadas em duplicado.

## 5. Arquitectura e integração

- `src/shared/ui/icon.tsx` fornece um conjunto SVG comum para as novas áreas.
- Cada área tem pasta própria dentro de `src/features/`.
- `window.LuzaCodeReactBridge` é tipada em TypeScript e limita a leitura de Projectos aos metadados necessários à lista.
- Eventos de actualização permitem que os controladores clássicos notifiquem os componentes React sem duplicar estado nem chamadas aos serviços.
- A montagem das ilhas usa `flushSync` para que o DOM React necessário esteja disponível antes de controladores legados dependentes de IDs o actualizarem.

## 6. Compatibilidade e segurança

Permanecem no sistema actual:
- Supabase Auth, Postgres, RLS e Storage.
- Workers e integrações de IA.
- CodeMirror 6, árvore de ficheiros, execução/preview dos projectos e repositórios.
- As operações de gravação, exclusão, privacidade e upload de imagens.

Não foram feitas migrações SQL, alterações de regras RLS, mudança de contas, modificação de secrets ou alteração de Workers nesta fase. A interface React não recebe conteúdo privado de ficheiros nem credenciais através da ponte de Projectos.

## 7. Build e testes

O workflow executa:
1. instalação determinística com `npm ci`;
2. verificação TypeScript;
3. build Vite;
4. testes da Fase 2 e da Fase 3;
5. cópia dos recursos legados necessários;
6. criação do artefacto de Preview e publicação numa branch exclusiva.

Os testes cobrem os pontos de montagem, a ordem de inicialização dos elementos estáticos, a existência dos dez painéis, os controladores de Perfil, a ponte React e os recursos incluídos no artefacto.

## 8. Limites desta fase

Esta fase migra as quatro áreas visuais e a navegação de cada uma, mas não reescreve as operações de dados, o editor, a IA, o sistema de autenticação nem os conectores. Estes continuam a funcionar pelos módulos existentes enquanto a migração é gradual.

A aprovação do build não substitui a validação funcional no navegador com uma conta Preview. A confirmação final deve incluir abertura/filtragem de projectos, Manual e exemplos, edição/visibilidade do Perfil, dez categorias das Definições, mudança de tema e persistência das preferências.
