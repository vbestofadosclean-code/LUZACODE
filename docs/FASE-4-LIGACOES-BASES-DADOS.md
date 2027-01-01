# LUZACODE — Fase 4: ligações de bases de dados

**Branch:** `atualizacao/ambiente-seguro`  
**Objectivo:** permitir que cada projecto ligue, teste, consulte o estado e desligue uma base de dados externa, sem expor credenciais no navegador.

## Serviços suportados

- **Supabase:** URL do projecto e chave publishable/anon. Chaves `sb_secret_` e `service_role` são recusadas.
- **Firebase:** configuração Web (Project ID, API Key e campos opcionais). Não aceita service-account JSON nem chaves privadas.
- **Neon:** connection string PostgreSQL, TLS e autenticação SCRAM-SHA-256.
- **MongoDB Atlas:** connection string, validação de destino, TLS, autenticação SCRAM e comandos limitados de verificação.

A interface encontra-se na área **Base de dados** de cada projecto. A janela permite introduzir a ligação, testar e guardar, voltar a testar e desligar.

## Autenticação e propriedade

A autenticação principal do LUZACODE é Supabase Auth. O Worker:
1. recebe o access token Supabase no cabeçalho `Authorization: Bearer`;
2. valida a sessão através de `/auth/v1/user`, usando a chave publishable do projecto LUZACODE;
3. consulta `public.projects` pelo `id` e `owner_id` com o próprio token do utilizador;
4. depende da política RLS `projects_select_own` para confirmar que o projecto pertence à conta autenticada;
5. só então lê ou altera os registos D1 dessa conta e projecto.

Não usa Firebase como autenticação do LUZACODE, nem usa a chave `service_role` para validar a propriedade. O Firebase continua disponível como fornecedor externo de base de dados.

## Protecção de credenciais

As credenciais externas são transmitidas por HTTPS ao Worker e cifradas em repouso com AES-256-GCM. A chave `DATABASE_ENCRYPTION_KEY` existe como segredo Cloudflare e não é colocada no repositório. Cada cifra utiliza IV aleatório e dados associados com UID, ID do projecto e fornecedor.

O Worker devolve apenas fornecedor, host de referência, estado, nível de verificação e datas. Não devolve connection strings, API keys ou outros segredos. O cliente não escreve credenciais em localStorage; ao fechar a janela, também remove os campos do DOM.

A política CORS permite apenas o domínio raiz e subdomínios HTTPS do projecto Cloudflare Pages de Preview do LUZACODE, não uma origem global.

## Worker e D1 do ambiente de Preview

O cliente desta branch utiliza:

```text
https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev/api/database
```

O Worker `luzacode-database-api-fase5-preview` usa:
- binding D1 `CONNECTIONS`;
- D1 `luzacode-connections-fase5-preview`;
- segredo `DATABASE_ENCRYPTION_KEY`;
- variáveis `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY`.

O mesmo Worker também contém os endpoints do módulo de Deploy da fase anterior; a correcção da Fase 4 preserva essa lógica. O Worker principal `luzacode-database-api` não deve ser substituído por esta implementação de Preview.

A estrutura D1 reproduzível está em `workers/database-migrations/0001_project_connections.sql`. As tabelas já existem no D1 remoto do Preview; a migração foi acrescentada ao repositório para controlo de versões e não foi executada sobre a base remota.

## API

- `GET /api/database?projectId=...`: lista ligações do projecto, sem segredos.
- `POST action=connect`: testa e guarda a configuração cifrada se a validação for aceite.
- `POST action=retest`: volta a testar a configuração já guardada e actualiza o estado.
- `POST action=disconnect`: remove a configuração cifrada do projecto.

As queries D1 são parametrizadas. Os destinos externos e os dados recebidos são validados por fornecedor; esta API não disponibiliza um executor SQL arbitrário nem leitura/escrita genérica de tabelas externas.

## Estado de verificação

- O esquema D1 e os respectivos índices foram consultados sem escrita.
- O Worker de Preview tem o binding D1, as variáveis Supabase e o secret binding configurados.
- O código da branch declara as funções auxiliares de CORS/JSON/Base64/JWT usadas pela API.
- O cliente usa a sessão Supabase e limpa credenciais do formulário ao fechar.
- O teste automático verifica o contrato de segurança, os fornecedores suportados, a estrutura D1 e o layout compacto da personalização.
- As opções de personalização passam a usar linhas verticais compactas, controlos circulares e uma coluna no telemóvel.

**Limite:** não foram introduzidas credenciais reais de Supabase, Firebase, Neon ou MongoDB de um utilizador. Por isso, o teste de conectividade externa de cada fornecedor permanece por executar. O Preview da aplicação mantém o isolamento de Auth Supabase configurado na Fase 1; pode testar a interface e o comportamento visual, mas não criar uma sessão real nesse Preview.

## Produção

Esta implementação é preparada no ramo de desenvolvimento e no Worker de Preview dedicado. Não aplicar as migrações Supabase das Fases 2/3 nesta etapa; não substituir o Worker principal nem publicar a branch em `main` sem autorização.
