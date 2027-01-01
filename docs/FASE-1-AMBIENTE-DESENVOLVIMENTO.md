# LUZACODE — Fase 1: ambiente de desenvolvimento gratuito e isolado

**Branch de trabalho:** `atualizacao/ambiente-seguro`  
**Branch de cópia de segurança:** `backup/pre-atualizacao-2026-12-29`  
**Branch de origem:** `fase-10/5-supabase-auth-workers`  
**Commit de origem:** `60999504b4af113a791c74d717178a2af0778b48`

## Objetivo

Preparar um fluxo de desenvolvimento sem criar recursos Supabase pagos e sem permitir que os previews normais da aplicação utilizem a base de dados Supabase de produção.

## GitHub

- A branch de desenvolvimento foi criada a partir do commit de origem indicado acima.
- A branch de backup foi criada a partir do mesmo commit.
- A branch `main` não foi modificada.
- A branch de origem não foi modificada.
- As alterações desta fase ficam isoladas em `atualizacao/ambiente-seguro`.

## Supabase

- Projeto principal: `LUZACODE` (`axamxkavspcyxdjfqgsb`).
- O projeto foi confirmado como activo.
- Não existem branches Supabase de desenvolvimento.
- Não foi criada uma branch Supabase paga.
- Foi consultado o custo de uma branch: USD 0,01344 por hora. O utilizador optou por não criar recursos com esse custo.
- Nenhuma tabela, política RLS, migração, registo de utilizador ou ficheiro Storage foi alterado nesta fase.

## Cloudflare Pages

- Projecto Pages existente: `luzacode-preview`.
- A branch de produção configurada no Pages é `main`.
- Os previews de branches estão configurados para todas as branches.
- O site é estático e não tem comando de build configurado.
- Os previews de branch usam hosts subordinados de `luzacode-preview.pages.dev`.

## Isolamento do cliente Supabase no Preview

O ficheiro `supabase-client.js` foi actualizado para identificar hosts de preview subordinados a `.luzacode-preview.pages.dev`, excluindo o domínio raiz `luzacode-preview.pages.dev`.

Quando está num host de preview de branch:

- `window.luzaPreviewMode` fica activo.
- `window.luzaEnvironment` recebe `preview-local`.
- O cliente Supabase não é inicializado.
- Login, registo, recuperação de palavra-passe e sincronização com a nuvem ficam indisponíveis neste preview.
- A interface disponibiliza o modo local já existente, que guarda os dados apenas no navegador do utilizador.

No domínio raiz do projecto Pages e nos domínios de produção, mantém-se o comportamento Supabase existente.

## Limites e medidas de segurança

- Esta alteração isola o fluxo normal do frontend: o preview não consegue obter uma sessão Supabase através do cliente da aplicação.
- As APIs Workers de preview continuam a exigir um token Supabase válido. Sem cliente Supabase no preview, a aplicação não consegue obter esse token para executar operações autenticadas.
- Não foi adicionada qualquer chave secreta ao frontend nem ao GitHub.
- Esta protecção do frontend não substitui uma separação futura de credenciais e bases de dados para testes ponta-a-ponta com autenticação. Antes de testar operações autenticadas ou dados de backend, deve ser disponibilizado um backend de teste isolado ou um modo de simulação que não use credenciais de produção.
- Não usar o Preview para testar contas reais, alterações de dados na nuvem, Plugins conectados ou operações de Deploy que dependam de autenticação.
- Não mudar variáveis ou bindings de produção nesta fase.

## Ficheiros alterados

- `supabase-client.js`: deteção de Preview e bloqueio da inicialização do cliente remoto nesses hosts.
- `docs/FASE-1-AMBIENTE-DESENVOLVIMENTO.md`: relatório desta preparação e limitações conhecidas.

## Critérios de validação

- [x] Backup GitHub criado.
- [x] Branch de desenvolvimento criada.
- [x] Ambas apontam ao mesmo commit de origem.
- [x] `main` permanece inalterada.
- [x] Projecto Supabase principal consultado sem alterações.
- [x] Confirmado que não existe branch Supabase de desenvolvimento.
- [x] Confirmado que não foi criada branch paga.
- [x] Cliente frontend configurado para não inicializar Supabase nos previews de branch.
- [x] Deployment do Preview da branch de desenvolvimento executado pela API Cloudflare; os estados de build e publicação foram confirmados como sucesso.
- [ ] Testar no browser que o preview mostra o modo local e não inicia pedidos de autenticação ao Supabase.
- [ ] Verificar a versão de produção no domínio raiz e confirmar que continua a inicializar o cliente Supabase.

**Preview publicado:** a branch de desenvolvimento tem um deployment Cloudflare Pages em ambiente Preview, com build e deploy confirmados com sucesso. O link específico é apresentado no relatório de conclusão da fase.\n\n**Estado:** preparação GitHub concluída, isolamento do cliente Supabase implementado e Preview publicado. A validação visual no browser e a confirmação de que a versão de produção continua a funcionar precisam ainda de teste manual; a ferramenta de navegação não conseguiu abrir este domínio durante a auditoria.
