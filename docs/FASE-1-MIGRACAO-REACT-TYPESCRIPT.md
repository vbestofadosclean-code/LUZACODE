# LUZACODE — Fase 1: fundação React + TypeScript

**Branch:** `migration/react-typescript-phase1`  
**Base:** `integracao/editor-supabase-2026-12-30`  
**Commit-base:** `2f75b65abe3fb6df7743767523741108f17f100a`  
**Objectivo:** instalar a base de desenvolvimento e criar a ponte técnica para uma migração gradual, sem substituir a aplicação funcional.

## 1. Diagnóstico da aplicação existente

A branch de origem não tinha `package.json`, `vite.config.*` nem `tsconfig.json`. A aplicação principal é entregue como ficheiros estáticos a partir da raiz do repositório.

Elementos relevantes encontrados na árvore:
- `index.html`: página principal com 977 linhas; carrega bibliotecas e scripts clássicos por ordem explícita.
- `app.js`: aproximadamente 622 KB, responsável por grande parte da aplicação e das integrações da interface.
- `style.css`: aproximadamente 196 KB de estilos existentes.
- `profile.js`, `fase8.js`, `supabase-client.js`, `supabase-data.js`, scripts do runtime e `editor-codemirror.mjs`.
- `editor-codemirror.mjs` mantém o CodeMirror 6 e a compatibilidade com o editor existente.

A aplicação já usa módulos ES para o CodeMirror, mas a maior parte da interface continua em scripts clássicos globais. A ordem de carregamento dos scripts e as referências globais são contratos de compatibilidade.

## 2. Ferramentas adicionadas

Dependências directas fixadas nesta etapa:
- React `19.3.1` e React DOM `19.3.1`.
- Vite `8.4.6` e `@vitejs/plugin-react` `6.4.0`.
- TypeScript `7.1.2`.
- Tipos React `19.3.4` e React DOM `19.3.0`.

O ambiente requer Node.js `22.12.0` ou superior, compatível com a versão actual do Vite.

## 3. O que foi preparado

- `package.json` disponibiliza `npm run dev`, `npm run typecheck` e modo de verificação contínua.
- `vite.config.ts` inicia um servidor local em `127.0.0.1:5173`, com o plugin React.
- `tsconfig.json` activa TypeScript estrito apenas em `src/**/*.ts`, `src/**/*.tsx` e na configuração Vite. Os ficheiros legados não são incluídos na verificação TypeScript nesta fase.
- `src/react/mount-island.tsx` prepara uma ponte para introduzir componentes React em elementos DOM existentes, sem criar uma segunda aplicação nem substituir o editor.
- `src/types/window.d.ts` começa a tipar as variáveis globais de ambiente que já existem.
- `.gitignore` exclui dependências, artefactos Vite e resultados locais.

## 4. O que permanece intencionalmente inalterado

- `index.html`, `app.js`, `profile.js`, `fase8.js` e `style.css`.
- A sequência actual de carregamento dos scripts.
- Supabase Auth, tabelas, RLS, Storage, migrações e utilizadores.
- Workers, variáveis, secrets e bindings Cloudflare.
- CodeMirror 6, estrutura de ficheiros, projectos e runtime de pré-visualização dos projectos dos utilizadores.
- Os deployments e as definições de produção do Cloudflare Pages e Netlify.

## 5. Por que ainda não existe um comando de build de produção

O HTML actual carrega vários scripts clássicos sem `type="module"`, além de um módulo separado do CodeMirror. Um build Vite aplicado directamente à raiz poderia alterar ou deixar de publicar estes recursos se não configurássemos explicitamente a cópia e a ordem dos ficheiros.

Por segurança, esta fase disponibiliza o servidor Vite para desenvolvimento local e o verificador TypeScript, mas não altera o processo de publicação estática. O build de produção será activado depois de existir uma entrada React real e de os recursos legados estarem integrados e testados.

## 6. Critérios de conclusão

- [x] Repositório e branch de origem analisados.
- [x] Nova branch de migração criada a partir do último commit da branch de integração.
- [x] React, TypeScript, Vite e plugin React adicionados com versões directas fixadas.
- [x] Configuração TypeScript estrita limitada à nova pasta `src/`.
- [x] Ponte React-island preparada sem alterar o DOM actual.
- [x] Fluxo de validação TypeScript adicionado ao GitHub Actions.
- [x] Produção, dados, autenticação e Workers mantidos sem alterações.
- [ ] Validar a instalação e a verificação TypeScript no GitHub Actions.
- [ ] Testar visualmente a aplicação existente num browser usando o servidor local Vite.

## 7. Próxima etapa

A Fase 2 deverá criar a primeira camada React real e migrar uma área pequena e isolável, mantendo os contratos de autenticação, navegação e dados. A selecção do primeiro ecrã deve ser feita após validar esta fundação. Não migrar o editor nem a LUZACODE AI em bloco.
