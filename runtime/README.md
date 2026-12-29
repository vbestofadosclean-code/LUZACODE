# LUZACODE Runtime Worker

Este é o serviço separado de execução dos projectos. A aplicação web chama o Worker através de `runtime-client.js`; o Worker autentica a sessão com Supabase e encaminha cada projecto para o seu contentor isolado.

- Configuração: `wrangler.jsonc`
- Imagem de execução: `Dockerfile`
- Worker e Durable Object: `src/index.js`
- Regras de ficheiros e comandos: `src/policy.mjs`
- Bridge LSP: `container/lsp-bridge.cjs`
- Preview estático do Expo Web: `container/static-preview.cjs`

Usar a documentação `docs/FASE-3-RUNTIME-E-EXECUCAO.md` antes da activação. Não publicar nem activar Containers sem confirmar primeiro o plano, a facturação e as variáveis Supabase necessárias.
