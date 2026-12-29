# LUZACODE — Supabase partilhado com isolamento de Preview

## Estado actual

O Preview por branch e a versão principal usam agora a mesma instância Supabase `axamxkavspcyxdjfqgsb`, com isolamento lógico de contas. As migrações de segurança (Fase 2), registo/personalização (Fase 3) e perfil profissional (Fase 4) foram aplicadas com sucesso em 29 de Dezembro de 2026.

Não foi criada uma branch Supabase paga nem foi criada uma segunda instância.

## Separação de contas

- O cliente usa chaves de armazenamento de sessão diferentes: `luzacode.supabase.auth.preview.v1` e `luzacode.supabase.auth.production.v1`.
- O hostname de Preview é detectado no cliente, mas essa detecção não é tratada como autorização.
- Ao criar uma conta num Preview por branch, o cliente gera um nonce aleatório de 256 bits. Esse nonce temporário é enviado nos metadados do registo.
- A Edge Function `luzacode-preview-claim` só aceita origens HTTPS do domínio de previews por branch. Confirma UUID, email, nonce e data de criação e grava `app_metadata.luza_environment = preview` usando a API Admin.
- `app_metadata` é controlada pelo servidor; não é possível ao utilizador definir essa autorização através de `user_metadata`.
- Contas antigas sem a marca de ambiente são tratadas como produção. O cliente recusa sessões de produção nos previews por branch e sessões Preview no domínio raiz de produção.
- O redireccionamento de confirmação de email conserva o domínio Preview que iniciou o registo.

## Separação dos dados

As tabelas de utilizador usam RLS e identificadores próprios (`auth.uid()`). Cada conta Preview tem um UUID Auth diferente; por isso os respectivos perfis, projectos, ficheiros, repositórios, conversas de IA, permissões e definições ficam separados dos dados das outras contas.

As ligações externas do Worker são associadas ao UID autenticado. As regras de propriedade dos projectos continuam a verificar esse UID.

As migrações aplicadas foram:
- `20261229153000_phase2_security_foundation`
- `20261229170000_phase3_signup_profiles`
- `20261229190000_phase4_professional_profile`

As migrações são aditivas. A verificação depois da aplicação confirmou que os registos anteriores permaneceram: 2 utilizadores Auth, 2 perfis, 1 projecto e 1 repositório.

## Fotografias do perfil e Storage

- As imagens originais continuam no bucket privado `user-avatars`.
- O bucket `profile-media` guarda cópias que o utilizador escolhe tornar públicas; tem limite de 5 MB e tipos MIME de imagem permitidos.
- O navegador não faz upload nem remoção directa no bucket público.
- A Edge Function `luzacode-profile-media` exige JWT válido, obtém o UID no Supabase Auth, valida que o caminho começa pelo UID dessa conta, confirma extensão/MIME e limite de 5 MB e só então executa upload/remoção com a credencial administrativa no servidor.
- A RLS já existente em `storage.objects` foi preservada. Não foi alterada a propriedade da tabela gerida pelo Supabase.

## Limites que continuam a existir

- O isolamento é lógico, não físico. Auth, PostgreSQL, Storage, limites de utilização e quotas continuam dentro do mesmo projecto Supabase.
- O conjunto de contas Auth e os endereços de email são partilhados. O mesmo email não pode criar duas contas separadas, uma para Preview e outra para produção. Usa endereços dedicados para testes.
- Um utilizador Preview não deve usar a mesma conta que usa na versão principal.
- Uma conta Preview não deve ser considerada ambiente de demonstração pública nem receber dados reais.
- Antes de abrir a plataforma ao público, deve ser revista a política de contas de teste, confirmação de email, limites de utilização, backup e eventual migração para uma instância de produção separada.
- A lista de Redirect URLs do Supabase Auth tem de permitir o domínio de Preview por branch (por exemplo, `https://*.luzacode-preview.pages.dev/**`). Esta permissão deve ser confirmada na configuração Auth antes de depender da confirmação de email no Preview.

## Serviços Edge activos

- `luzacode-preview-claim`: `verify_jwt=false` intencionalmente, porque o registo pode exigir confirmação de email e ainda não existir sessão. A validação forte usa origem, nonce aleatório, email e conta recente; só o Admin API grava a marca de ambiente.
- `luzacode-profile-media`: `verify_jwt=true`; valida também o utilizador e caminho internamente antes de usar a Storage Admin API.

Nenhuma chave administrativa é enviada para o navegador. A chave publishable continua a ser a única chave Supabase no cliente.

## Validação

O GitHub Actions `LUZACODE — segurança, registo e perfil profissional` passou no run 53, incluindo:
- sintaxe dos Workers, perfil, cliente Supabase e frontend;
- testes de separação entre contas Preview e produção;
- migrações e testes de isolamento/RLS da Fase 2;
- registo/perfil da Fase 3;
- privacidade e perfil público da Fase 4;
- confirmação de que o navegador não escreve directamente no bucket público.

Os testes de CI usam PostgreSQL temporário. A publicação das Edge Functions e das migrações foi confirmada na instância partilhada. Ainda falta um teste manual de ponta a ponta com um endereço de email dedicado de teste no domínio Preview e a confirmação do email/redirect.

