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

| Worker | URL | Estado da configuração |
|---|---|---|
| IA | `https://luzacode-ai-fase8-preview.vbestofadosclean.workers.dev` | Deployment activo a 100%; binding AI e variáveis Supabase confirmados |
| Bases de Dados/Deploy | `https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev` | Deployment activo a 100%; D1, variáveis Supabase e Secret `DATABASE_ENCRYPTION_KEY` presentes |
| Plugins globais | `https://luzacode-account-plugins-preview.vbestofadosclean.workers.dev` | Deployment activo a 100%; D1, variáveis Supabase e Secret `PLUGIN_ENCRYPTION_KEY` presentes |

A API de gestão da Cloudflare confirma os nomes e o tipo Secret dos bindings. Os valores dos secrets são write-only e não foram lidos nem expostos.

Variáveis públicas presentes nos três Workers:
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`

Não foi colocada nenhuma chave `service_role` ou chave secreta Supabase nos Workers.

## 3. Segredos de cifragem — formatos específicos

Os dois Workers usam formatos diferentes. As chaves devem ser independentes e geradas separadamente:

| Worker | Nome exacto | Formato esperado pelo código |
|---|---|---|
| `luzacode-database-api-fase5-preview` | `DATABASE_ENCRYPTION_KEY` | 32 bytes aleatórios representados por 64 caracteres hexadecimais |
| `luzacode-account-plugins-preview` | `PLUGIN_ENCRYPTION_KEY` | 32 bytes aleatórios codificados em Base64 |

Para gerar a chave hexadecimal da Base de Dados no SQL Editor do Supabase:

```sql
SELECT encode(
  decode(
    replace(gen_random_uuid()::text, '-', '') ||
    replace(gen_random_uuid()::text, '-', ''),
    'hex'
  ),
  'hex'
) AS secret;
```

Para gerar a chave Base64 dos Plugins:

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

Cada resultado deve ser colocado directamente como Secret no Worker correspondente. Não enviar os valores por mensagem nem guardá-los no GitHub.

Na última verificação da Cloudflare:
- `DATABASE_ENCRYPTION_KEY` estava presente como `secret_text` no Worker de Base de Dados.
- `PLUGIN_ENCRYPTION_KEY` estava presente como `secret_text` no Worker de Plugins.
- Também foi encontrado um Secret extra `DATABASE_ENCRYPTION_KEY` no Worker de Plugins. O código desse Worker não o utiliza; pode ser removido para manter a separação de segredos.

A presença do binding confirma o nome e o tipo, mas não permite confirmar o conteúdo write-only. O formato do valor da Base de Dados depende de ter sido usado o SQL hexadecimal acima.

## 4. Bases D1 de Preview

Foi criada a base `luzacode-connections-fase5-preview` (`884b48d4-a1f4-4371-9145-4a3f8cd9baae`) na região europeia, com as três tabelas e os quatro índices usados pelo Worker de Bases de Dados/Deploy.

O Worker de Plugins usa a base existente `luzacode-account-plugins-preview` (`65442b97-a8b6-4750-a919-96be6c94474f`). As tabelas foram verificadas e estavam vazias.

A base antiga `luzacode-connections-preview` não foi apagada nem alterada por esta fase. Antes de isolar o Preview, foram confirmados zero registos nas três tabelas de ligações/histórico. Não foram copiados dados nem credenciais entre ambientes.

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
- [x] Confirmar os nomes e tipos Secret dos dois bindings necessários nos respectivos Workers.
- [x] Confirmar que a coluna `projects.owner_id`, a tabela e as políticas RLS correspondem à verificação de propriedade.
- [ ] Confirmar o valor hexadecimal de `DATABASE_ENCRYPTION_KEY` (o valor não é legível pela API de gestão).
- [ ] Confirmar `GET /health` no Worker de Plugins com `connectionsEnabled: true`.
- [ ] Publicar a branch da aplicação no Cloudflare Pages Preview.
- [ ] Testar login, IA, Plugins, ligações de bases de dados e Deploy com uma conta autenticada.
- [ ] Testar isolamento dos dados entre duas contas.
- [ ] Testar no navegador Android.

**Estado:** código e três Workers de Preview publicados; os nomes dos Secrets necessários estão agora nos respectivos Workers. A Fase 5 ainda não está concluída: falta confirmar o valor write-only da chave da Base de Dados, validar os endpoints em execução, publicar o Pages Preview da branch e concluir os testes ponta-a-ponta.

## 7. Segurança

- Nenhum segredo foi colocado no repositório.
- Nenhuma chave `service_role` foi exposta ao navegador.
- Nenhuma credencial externa foi copiada para a nova base D1 de Preview.
- `main`, Pages Production e a base D1 antiga permanecem preservados.
