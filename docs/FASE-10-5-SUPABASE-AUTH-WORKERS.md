# LUZACODE — Fase 10.5: migração dos Workers para Supabase Auth

**Data:** 28 de dezembro de 2026  
**Branch:** `fase-10/5-supabase-auth-workers`  
**Base:** `fase-10/4-supabase-postgres-data`  
**Ambiente:** Preview; `main` e Pages Production não foram alterados.

## 1. Código migrado

- `workers/ai-api.js`: valida a sessão recebida através de Supabase Auth `/auth/v1/user`.
- `workers/database-api.js`: valida Supabase Auth e confirma a propriedade do projecto na tabela `public.projects`, usando o token do utilizador e as políticas RLS.
- `workers/account-plugins-api.js`: valida Supabase Auth para as ligações globais da conta.
- `app.js` e `fase8.js`: usam o endpoint de Bases de Dados/Deploy isolado da Fase 5.
- O Worker de IA encaminha agora as consultas de Bases de Dados e Deploy para o endpoint isolado de Preview.
- A ligação externa Firebase continua disponível como fornecedor que o utilizador pode conectar aos seus próprios projectos; deixou de ser usada como autenticação interna do LUZACODE.

A validação dos tokens é feita pelo endpoint oficial de utilizador autenticado do Supabase. Os Workers não tentam adivinhar nem decodificar manualmente os algoritmos de assinatura dos tokens.

## 2. Workers publicados

| Worker | URL | Estado |
|---|---|---|
| IA | `https://luzacode-ai-fase8-preview.vbestofadosclean.workers.dev` | Código Fase 5 publicado; binding AI e variáveis Supabase confirmados |
| Bases de Dados/Deploy | `https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev` | Novo Worker isolado publicado; D1 e variáveis Supabase confirmados |
| Plugins globais | `https://luzacode-account-plugins-preview.vbestofadosclean.workers.dev` | Worker publicado; D1 e variáveis Supabase confirmados |

Todos os três deployments de Preview foram confirmados a 100% do tráfego do respectivo Worker.

Variáveis de ambiente já configuradas em cada Worker:
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`

Não foi colocada nenhuma chave `service_role` ou chave secreta Supabase nos Workers.

## 3. Bases D1 de Preview

Foi criada a base `luzacode-connections-fase5-preview` (`884b48d4-a1f4-4371-9145-4a3f8cd9baae`) na região europeia, com as três tabelas e os quatro índices usados pelo Worker de Bases de Dados/Deploy.

O Worker de Plugins usa a base existente `luzacode-account-plugins-preview` (`65442b97-a8b6-4750-a919-96be6c94474f`). As tabelas foram verificadas e estavam vazias.

A base antiga `luzacode-connections-preview` não foi apagada nem alterada por esta fase. Antes de isolar o Preview, foram confirmados zero registos nas três tabelas de ligações/histórico. Não foram copiados dados nem credenciais entre ambientes.

## 4. Segredos ainda necessários

A publicação e o binding dos segredos são separados. Por segurança, os valores das chaves de cifragem não foram enviados em variáveis públicas nem incluídos no repositório.

É necessário criar estes dois bindings do tipo **Secret** no painel Cloudflare:

| Worker | Nome exacto do Secret |
|---|---|
| `luzacode-database-api-fase5-preview` | `DATABASE_ENCRYPTION_KEY` |
| `luzacode-account-plugins-preview` | `PLUGIN_ENCRYPTION_KEY` |

Cada segredo deve ser gerado de forma independente, com 32 bytes aleatórios codificados em Base64. No SQL Editor do projecto Supabase, gerar uma chave com:

```sql
SELECT encode(
  decode(
    replace(gen_random_uuid()::text, '-', '') ||
    replace(gen_random_uuid()::text, '-', ''),
    'hex'
  ),
  'base64'
) AS secret;
```

Executar a consulta duas vezes, uma para cada Worker. Copiar cada valor directamente do SQL Editor para o respectivo Secret no Cloudflare. Não enviar os valores por mensagem nem guardá-los no GitHub.

No Cloudflare:
1. Abrir **Workers & Pages**.
2. Seleccionar o Worker indicado.
3. Abrir **Settings → Variables and Secrets**.
4. Escolher **Add** e seleccionar o tipo **Secret** (não Plain Text).
5. Introduzir o nome indicado e o valor Base64 gerado.
6. Guardar e publicar a nova versão.

Depois de adicionar os segredos, confirmar:
- `GET /health` no Worker de Plugins deve devolver `connectionsEnabled: true`.
- Os endpoints protegidos dos Workers devem aceitar apenas uma sessão Supabase válida.
- A ligação a um projecto deve ser recusada quando o utilizador não for o proprietário segundo RLS.

## 5. Isolamento do ambiente antigo

O upload inicial da migração chegou a criar uma versão nova no Worker existente `luzacode-database-api`. Para não interromper a versão antiga da aplicação, foi restaurado o deployment anterior (`18bfe373-d176-4ee0-82db-3f058ce7e67f`) a 100% e criado um Worker separado para a Fase 5.

A configuração antiga e a base D1 antiga permanecem preservadas. O Worker AI utilizado em Preview tem nome próprio e não substitui o endpoint de produção.

## 6. Verificações e pendências

- [x] Criar branch de Fase 5.
- [x] Migrar o código de autenticação dos três Workers.
- [x] Validar sintaxe JavaScript dos três Workers.
- [x] Publicar os três Workers de Preview.
- [x] Confirmar os bindings D1/AI e as variáveis públicas Supabase.
- [x] Criar D1 isolada para Bases de Dados/Deploy.
- [x] Restaurar o endpoint antigo de Bases de Dados.
- [ ] Adicionar os dois segredos de cifragem no painel Cloudflare.
- [ ] Confirmar o estado `connectionsEnabled` do Worker Plugins.
- [ ] Publicar a branch da aplicação no Cloudflare Pages Preview.
- [ ] Testar login, IA, Plugins, ligações de bases de dados e Deploy com uma conta autenticada.
- [ ] Testar isolamento dos dados entre duas contas.
- [ ] Testar no navegador Android.

**Estado:** código e três Workers de Preview publicados. A configuração operacional dos dois Workers que cifram credenciais depende da adição manual dos dois bindings Secret acima. A Fase 5 não deve ser marcada como concluída antes desses segredos e dos testes ponta-a-ponta.

## 7. Segurança

- Nenhum segredo foi colocado no repositório.
- Nenhuma chave `service_role` foi exposta ao navegador.
- Nenhuma credencial externa foi copiada para a nova base D1 de Preview.
- `main`, Pages Production e a base D1 antiga permanecem preservados.
