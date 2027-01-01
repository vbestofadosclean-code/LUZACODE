# Fase 8.1 — Plugins globais e arrastar ficheiros no editor

## Âmbito e protecção da produção

- Trabalho isolado na branch `fase-8.1/plugins-conta-global-arrastar-raiz`.
- A branch `main`, a base de dados interna do LUZACODE e o Worker `luzacode-database-api` não foram alterados.
- A migração da base interna Firebase/Firestore para Supabase continua adiada.

## Editor: mover ficheiros

- A árvore do editor mantém o arrastar nativo para computador.
- Foi adicionada uma zona visível «Raiz do projecto». Largar nela retira um ficheiro da pasta e devolve-o à raiz.
- Foi adicionado suporte de arrastar por pressão prolongada para ecrãs tácteis.
- A movimentação reutiliza `moveFileToFolder`, preservando a gestão de nomes repetidos, o estado de alterações por guardar e o histórico de desfazer/refazer.
- Também é possível mover um ficheiro de uma pasta para outra.

## Plugins principais: ligação por conta

A área Plugins já não apresenta um selector de projecto. Os oito fornecedores têm acção «Conectar», estado de ligação e opção de desligar. A ligação é global à conta LUZACODE e não dá, por si só, acesso ao código dos projectos.

### Dados separados

Foi criada uma base D1 independente:

- Nome: `luzacode-account-plugins-preview`
- ID: `65442b97-a8b6-4750-a919-96be6c94474f`
- Localização primária: WEUR

Tabelas:
- `account_plugin_connections`: credenciais cifradas por `(user_id, provider)`, categoria, estado e metadados seguros.
- `account_plugin_audit_log`: registo de tentativas de ligação, consultas e desligamentos.

O código do Worker usa AES-GCM com chave de 256 bits obtida de um secret `PLUGIN_ENCRYPTION_KEY`. Os tokens e chaves privadas nunca são devolvidos à interface ou ao modelo. A interface não grava esses valores em localStorage.

### Validação de contas implementada no código

- Supabase: Personal Access Token da Management API.
- Firebase: JSON de conta de serviço Google e troca OAuth.
- Neon: API key, com ID de organização opcional.
- MongoDB Atlas: Service Account OAuth.
- Cloudflare Pages: API Token e Account ID.
- Netlify: Personal Access Token.
- Vercel: Access Token e Team ID opcional.
- Render: API Key.

O servidor valida as credenciais no serviço de origem antes de guardar uma ligação como conectada. O código de API também inclui consultas de recursos existentes em modo apenas de leitura.

## Permissões da IA principal

- «Plugin de bases de dados» e «Plugin de Deploy» são permissões independentes de «Aceder a todos os meus projectos».
- A ferramenta global da IA pode consultar o estado das contas ligadas.
- A ferramenta global também pode listar recursos existentes nos fornecedores autorizados, em modo apenas de leitura.
- A IA dentro de um projecto continua limitada ao projecto aberto.
- As credenciais não são adicionadas ao contexto do modelo.

## O que ainda não está activo

**O Worker de ligações globais ainda não foi publicado.** A chamada de publicação/configuração do secret foi bloqueada pela verificação de segurança da ferramenta de gestão. Não contornei essa protecção. Por isso, o preview verifica a disponibilidade do serviço e mantém os botões de credenciais bloqueados enquanto a API e a cifragem não estiverem activas.

A publicação exigirá:
1. Criar/publicar o Worker `luzacode-account-plugins-preview` com binding D1 `DB` ligado à base acima.
2. Configurar o secret `PLUGIN_ENCRYPTION_KEY` no Worker, sem o colocar no repositório.
3. Activar o endpoint `workers.dev` e verificar `/health`.
4. Testar cada fornecedor com uma ligação de teste antes de a disponibilizar.

Mesmo depois de a ligação de conta estar activa, esta fase disponibiliza apenas consultas/listagens de recursos. Ainda não implementa criação de bases de dados ou clusters, execução SQL, alteração de tabelas, criação de projectos ou deploys reais através das contas globais. Essas operações devem ser acrescentadas por fornecedor, com permissões específicas, validações, confirmação do utilizador e registo de auditoria.

## Próximas etapas

1. Publicar e testar o Worker global, sem tocar em produção.
2. Validar ligação e listagem de recursos para os oito fornecedores.
3. Implementar operações reais por serviço, começando por capacidades seguras e só depois acções de escrita com confirmação.
4. Só após concluir os Plugins, planear a migração da base de dados interna do LUZACODE para Supabase. A migração não começou nesta fase.
