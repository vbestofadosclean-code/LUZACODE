# LUZACODE — Fase 4: ligações de bases de dados

**Data:** 27 de dezembro de 2026  
**Branch:** `fase-4/bases-dados`  
**Base:** `fase-3/estrutura-projecto`  
**Objectivo:** permitir que cada projecto registe, teste e desligue uma ligação própria a Supabase, Firebase, Neon ou MongoDB, sem expor credenciais no navegador.

## 1. Arquitectura

A Fase 4 mantém o Firebase actual do LUZACODE para autenticação e dados dos projectos. As bases externas escolhidas pelos utilizadores são ligações independentes; não ocorre qualquer migração dos dados internos do LUZACODE.

A aplicação continua estática em HTML/CSS/JavaScript. A API segura é implementada num Cloudflare Worker independente, chamado `luzacode-database-api`, para separar as operações com sockets e as credenciais da camada estática da aplicação. O código-fonte principal do Worker fica em `workers/database-api.js`. O cliente comunica com o Worker através de HTTPS; não existe uma rota Pages Function a duplicar a API.

Endpoint da pré-visualização:

```text
https://luzacode-database-api.vbestofadosclean.workers.dev/api/database
```

O Worker tem uma base D1 exclusiva chamada `luzacode-connections-preview`, ligada ao Worker através do binding `CONNECTIONS`. A chave de cifragem `DATABASE_ENCRYPTION_KEY` está configurada como segredo no Worker, não é exposta ao cliente nem está guardada no repositório.

**Produção:** a branch `main` não recebeu alterações. O ambiente de produção do Pages e o Worker de produção não receberam binding D1 nem segredo nesta fase.

## 2. Autenticação e propriedade do projecto

Cada pedido da API exige um Firebase ID token no cabeçalho Authorization.

O Worker:
1. valida a assinatura RS256 do token com as chaves públicas oficiais do Firebase;
2. confirma emissor, audiência, UID e validade temporal;
3. consulta o documento `users/{uid}/projects/{projectId}` através da API Firestore, usando o token da própria conta;
4. só depois permite consultar ou alterar as ligações desse projecto.

Se o documento do projecto não existir no Firestore ou as regras não permitirem a leitura, a API recusa a operação. Projectos apenas locais, ainda não sincronizados, não podem guardar ligações remotas nesta fase.

## 3. Protecção das credenciais

As credenciais nunca são guardadas em localStorage, no HTML, no JavaScript público ou no repositório.

Antes de guardar, a API testa a configuração. Quando o teste é aceite, cifra o documento de credenciais com AES-256-GCM, usando:
- uma chave de 256 bits guardada como segredo Cloudflare;
- um IV aleatório novo para cada gravação;
- dados associados (UID, ID do projecto e fornecedor) para impedir que um registo cifrado seja reutilizado noutro projecto/conta.

A D1 guarda apenas o texto cifrado, IV, fornecedor, estado, host de referência e datas. A API nunca devolve o conteúdo secreto ao cliente. Desligar remove a configuração cifrada desse projecto.

## 4. Fornecedores suportados

### Supabase

- Recebe URL do projecto e chave publishable ou a antiga chave anon.
- Recusa chaves `sb_secret_` e tokens legados cuja role seja `service_role`.
- Limita o endereço a HTTPS em domínios `.supabase.co`.
- Consulta a raiz REST com a chave pública e confirma que o endpoint responde.

Este teste confirma a API e a chave pública; o acesso às tabelas continua dependente das grants e das políticas Row Level Security configuradas no próprio Supabase. O Worker não usa uma chave administrativa.

### Firebase

- Recebe a configuração Web: Project ID e API Key, com os restantes campos opcionais.
- Recusa a configuração do próprio Firebase interno do LUZACODE para evitar misturar os dados dos utilizadores.
- Faz uma validação não destrutiva da configuração através do serviço Identity Toolkit.
- Não pede nem aceita service-account JSON, chave privada ou credenciais de administrador.

O estado é apresentado como **Configuração aceite**. O teste não confirma que o Project ID e a chave Web pertencem ao mesmo projecto nem que as regras Firestore permitem operações. A aplicação produzida deve autenticar os seus utilizadores no Firebase de destino e respeitar as respectivas Security Rules.

### Neon

- Recebe uma connection string PostgreSQL.
- Limita a ligação a hosts `.neon.tech` e às portas 5432/6432.
- Exige TLS e confirma a autenticação SCRAM-SHA-256 no servidor.
- Não lê nem altera tabelas; a verificação termina após a autenticação PostgreSQL.

O utilizador deve criar uma role de base de dados com permissões mínimas para a aplicação.

### MongoDB Atlas

- Recebe uma connection string `mongodb+srv://` ou `mongodb://`.
- Limita os destinos a domínios `.mongodb.net`, porta 27017 e destinos SRV dentro do mesmo domínio.
- Resolve registos SRV através de DNS-over-HTTPS, exige TLS e verifica SCRAM-SHA-256.
- Executa apenas o comando `hello` e `ping`; não lê nem altera documentos.

As regras de Network Access do Atlas têm de permitir a origem de saída utilizada pelo Cloudflare. Um bloqueio de rede é apresentado como falha de ligação, não como sucesso.

## 5. API interna

Endpoint: `https://luzacode-database-api.vbestofadosclean.workers.dev/api/database` no ambiente de pré-visualização.

- `GET ?projectId=...` — lista os fornecedores ligados e respectivos estados, sem credenciais.
- `POST action=connect` — testa e, apenas se aceite, cifra e guarda a configuração.
- `POST action=retest` — volta a testar uma ligação guardada e actualiza o estado.
- `POST action=disconnect` — remove a configuração cifrada do projecto.

Todos os pedidos, excepto preflight CORS, exigem token Firebase válido e verificação de propriedade do documento de projecto.

A API limita o tamanho dos pedidos, usa consultas D1 parametrizadas, restringe destinos externos por fornecedor e não executa SQL ou comandos arbitrários fornecidos pelo utilizador.

## 6. Interface

Na área **Base de dados** de cada projecto:
- o botão Conectar abre o formulário do fornecedor;
- o botão Testar e conectar só guarda depois da validação;
- a lista mostra o estado da ligação, o host e a data do último teste;
- Testar repete a validação sem mostrar as credenciais;
- Desligar remove os dados cifrados daquele projecto;
- o tema claro/escuro e o layout mobile mantêm-se.

O formulário não guarda os campos de credenciais no armazenamento local.

## 7. Limites desta fase

Esta fase implementa gestão e validação de ligações, não um explorador de tabelas/colecções nem um editor SQL/NoSQL. Também não faz leitura ou escrita de dados arbitrários das bases externas.

O Firebase recebe uma validação limitada da chave Web e da resposta do Identity Toolkit; não confirma a correspondência exacta entre Project ID e chave, nem o acesso real ao Firestore. Isso depende da autenticação e das regras no projecto de destino. O teste Supabase confirma a chave pública e a API REST, não substitui o teste de RLS para tabelas específicas.

As credenciais reais dos utilizadores ainda não foram introduzidas nem testadas nesta implementação. O teste operacional de cada fornecedor deve ser feito com uma conta de teste, uma role de baixo privilégio e regras de segurança adequadas.

## 8. Verificações feitas

- [x] Base D1 criada para o ambiente preview.
- [x] Tabela e índices D1 criados.
- [x] Worker `luzacode-database-api` publicado no ambiente preview.
- [x] Binding D1 `CONNECTIONS` adicionado ao Worker preview.
- [x] Segredo de cifragem configurado no Worker como secret binding.
- [x] API valida token Firebase e propriedade do projecto.
- [x] Credenciais guardadas com AES-256-GCM.
- [x] Quatro cartões ligados à interface de formulários e estados.
- [x] JavaScript principal: verificação de sintaxe aprovada.
- [x] Worker: verificação de sintaxe aprovada.
- [x] HTML: sem IDs duplicados; formulários e fornecedores presentes.
- [x] CSS: chavetas balanceadas.
- [ ] Confirmar execução do Worker através de um teste HTTP externo autenticado e não autenticado.
- [ ] Testar com uma conta Firebase real do LUZACODE.
- [ ] Confirmar regras Firestore com essa conta.
- [ ] Fazer teste de ligação com credenciais temporárias de Supabase, Firebase, Neon e MongoDB.
- [ ] Testar isolamento entre duas contas e dois projectos.
- [ ] Testar a interface no Android, vertical e horizontal.

**Critério de aprovação:** uma conta só pode gerir ligações dos seus próprios projectos; credenciais nunca são devolvidas ao navegador; cada fornecedor apresenta o nível real de verificação; desligar remove a configuração; e a produção permanece inalterada até aprovação explícita.
