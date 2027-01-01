# LUZACODE — Fase 5: integrações e publicação de projectos

**Data:** 27 de dezembro de 2026  
**Branch:** `fase-5/deploy`  
**Base:** `fase-4/bases-dados`  
**Objectivo:** permitir ligar Cloudflare Pages, Netlify, Vercel e Render a cada projecto e disponibilizar um fluxo de publicação com histórico, sem alterar as fases anteriores.

## 1. Âmbito preservado

- A navegação de projecto mantém as seis áreas existentes.
- A Fase 4 e as ligações de bases de dados continuam no mesmo Worker e na mesma D1.
- O Firebase interno continua responsável pela autenticação e propriedade dos projectos.
- Não existe migração de dados.
- A branch `main`, o deployment de produção e as configurações de produção não são alterados por esta fase.
- O editor, os repositórios, os manuais e as restantes áreas da plataforma não foram redesenhados.

## 2. Arquitectura

A interface envia pedidos ao Worker existente:

```text
https://luzacode-database-api.vbestofadosclean.workers.dev/api/deploy
```

O Worker reutiliza a autenticação Firebase e confirma a propriedade do documento `users/{uid}/projects/{projectId}` antes de ler ou alterar qualquer ligação ou histórico de Deploy.

As credenciais dos fornecedores são cifradas com AES-256-GCM e guardadas na tabela D1 `project_deploy_connections`. A chave continua num secret binding Cloudflare já existente. As credenciais nunca são colocadas em `localStorage`, no HTML, no JavaScript público ou no repositório e nunca são devolvidas pela API.

A tabela `project_deployment_history` guarda o fornecedor, destino, ambiente, branch, estado, mensagem, URL e ID do deployment. Não guarda tokens.

## 3. Serviços suportados

### Cloudflare Pages

- Valida o token e a conta.
- Localiza o projecto Pages escolhido ou cria um projecto Direct Upload quando ainda não existe.
- Prepara um manifesto de ficheiros, verifica quais já existem no armazenamento de assets, envia os restantes e cria o deployment.
- O ambiente Pré-visualização usa a branch de preview `luzacode-preview`.
- O ambiente Produção usa a branch `main` do projecto Pages seleccionado.
- Limite desta versão: 100 ficheiros por publicação.

O token deve ter permissões de leitura e edição de Cloudflare Pages na conta escolhida.

### Netlify

- Valida o Personal Access Token.
- Procura um site com o nome indicado ou cria um site novo.
- Cria um deployment com manifesto SHA-1 e envia os ficheiros solicitados pela API.
- Pré-visualização cria um deployment draft; Produção cria um deployment de produção.
- Limite desta versão: 40 ficheiros por publicação.

### Vercel

- Valida o Access Token e o acesso à conta/equipa.
- Localiza o projecto indicado ou cria-o quando ainda não existe.
- Envia os ficheiros pequenos directamente no pedido de criação do deployment, codificados em Base64.
- Pré-visualização é o ambiente predefinido; Produção só ocorre quando o utilizador selecciona explicitamente esse ambiente.
- Limite desta versão: 500 ficheiros por publicação.

### Render

- Valida a API key e o Service ID.
- Confirma que o serviço já existe.
- Permite disparar um novo deployment do serviço.
- **Limite importante:** a API de Deploy do Render utiliza o repositório Git e a branch já ligados ao serviço. Nesta fase, o LUZACODE não envia os ficheiros internos do editor/repositório para o Render nem faz Git Push. A interface informa o utilizador e pede confirmação antes de disparar esse deployment.

A ligação directa do repositório interno à origem Git externa exige uma integração Git própria, prevista para uma fase posterior. Não é apresentada como já implementada.

## 4. Conteúdo e segurança de publicação

Os fornecedores Cloudflare Pages, Netlify e Vercel recebem os ficheiros da branch actualmente carregada no repositório individual do projecto. Não é executado um comando de build nesta fase.

Validações anteriores ao envio:
- Máximo global de 8 MB de conteúdo por publicação nesta versão.
- Máximo de 8 MB por ficheiro.
- Caminhos duplicados e caminhos inseguros são recusados.
- Ficheiros `.env`, `.git`, `.vercel`, certificados e chaves privadas são bloqueados.
- Limite de 2.000 ficheiros na validação genérica; cada fornecedor aplica ainda o seu limite específico indicado acima.

A aplicação recomenda retirar segredos do código antes de publicar. O limite de 8 MB e os limites de ficheiros são limites conservadores desta primeira integração, não quotas anunciadas pelos fornecedores.

## 5. Interface por projecto

Na área **Deploy**:
- Cada fornecedor tem a sua própria opção Conectar.
- Os formulários são específicos para cada fornecedor.
- Testar e conectar valida o token e o destino antes de guardar.
- A lista de serviços mostra o estado e permite testar novamente ou desligar.
- O utilizador escolhe um serviço ligado e o ambiente Pré-visualização ou Produção.
- Publicar projecto envia os ficheiros da branch carregada.
- O histórico apresenta os deployments recentes, o estado, o URL e o ambiente.
- Render apresenta um aviso específico, porque publica a origem Git configurada no próprio serviço.

A interface mantém o layout responsivo e os temas existentes.

## 6. API

- `GET /api/deploy?projectId=...` — lista serviços ligados e histórico recente.
- `POST action=connect` — valida e guarda a credencial cifrada.
- `POST action=retest` — revalida a ligação.
- `POST action=disconnect` — elimina a credencial cifrada.
- `POST action=deploy` — publica os ficheiros ou dispara o deployment Render, conforme o fornecedor.

Todos os pedidos exigem Firebase ID token válido e confirmação da propriedade do projecto. O Worker utiliza destinos externos fixos por fornecedor; o cliente não pode indicar URLs arbitrários para o servidor contactar.

## 7. Limites ainda não implementados

- Execução de comandos de build, instalação de dependências, frameworks e runtimes.
- Git Push/Pull automático para qualquer um dos fornecedores.
- Ligação do repositório interno à origem Git do Render.
- Monitorização contínua dos deployments depois de o pedido inicial ser aceite.
- Rollback e gestão avançada de domínios.
- Credenciais e contas reais ainda não foram introduzidas/testadas nesta implementação.

## 8. Verificações

- [x] Branch própria criada a partir de `fase-4/bases-dados`.
- [x] Tabelas D1 para ligações de Deploy e histórico criadas na D1 de preview.
- [x] API de Deploy acrescentada ao Worker existente.
- [x] Credenciais de Deploy cifradas com a chave segura já existente.
- [x] Confirmação de Firebase ID token e propriedade do projecto.
- [x] Formulários e estados para Cloudflare Pages, Netlify, Vercel e Render.
- [x] Selecção do serviço e do ambiente na interface.
- [x] Histórico de deployments por projecto.
- [x] Protecção contra paths perigosos e publicação acidental de ficheiros de segredos comuns.
- [ ] Confirmar HTTP da API no Worker actualizado, com e sem autenticação.
- [ ] Testar Cloudflare Pages com um token de teste e projecto de teste.
- [ ] Testar Netlify com um token e site de teste.
- [ ] Testar Vercel com um token e projecto de teste.
- [ ] Testar Render com um serviço de teste cuja origem Git esteja configurada.
- [ ] Testar preview e produção apenas em destinos de teste.
- [ ] Confirmar a experiência em Android e desktop.

**Critério de aprovação:** cada serviço só pode gerir os próprios destinos com um token válido; nenhum token pode ser devolvido ao navegador ou guardado no código; o deployment e o histórico ficam associados ao projecto correcto; o utilizador distingue pré-visualização de produção; e o Render nunca é apresentado como upload dos ficheiros internos nesta fase.
