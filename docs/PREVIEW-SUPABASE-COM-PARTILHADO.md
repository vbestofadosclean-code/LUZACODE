# LUZACODE — Supabase partilhado com isolamento de Preview

## Objectivo
O Preview de branches utiliza a mesma instância Supabase do projecto principal, sem reutilizar as sessões nem as contas da produção. Não foi criada uma branch Supabase paga.

## Como funciona
- O Preview usa um `storageKey` de Auth diferente do da versão principal.
- Novas contas criadas no Preview recebem um nonce aleatório de 256 bits em `user_metadata`; esse valor não é usado como autorização.
- A Edge Function `luzacode-preview-claim`, acessível apenas a origens HTTPS de previews por branch, confirma a conta recente e o nonce, e grava `app_metadata.luza_environment = preview` com o Admin API.
- `app_metadata` é controlada pelo servidor. Contas antigas sem essa marca são consideradas produção.
- No Preview, o cliente recusa contas sem a marca `preview`; na produção, recusa contas marcadas como Preview.
- As tabelas actuais já têm RLS por proprietário/UID. Cada conta de teste tem um UUID próprio, pelo que projectos, ficheiros, progresso, repositórios e Storage ficam separados de outras contas.
- As ligações externas guardadas nos Workers usam igualmente o UID da conta, logo uma conta Preview inicia com o seu próprio espaço de ligações.

## Limites importantes
- É isolamento lógico, não separação física: Auth, Postgres, Storage e quotas continuam dentro do mesmo projecto Supabase.
- O pool Auth é único e os emails são globalmente únicos. Um endereço usado numa conta Preview não pode ser registado de novo como outra conta de produção enquanto a primeira existir. Usa endereços de teste próprios; não uses credenciais pessoais.
- Os utilizadores e dados existentes foram preservados. No levantamento antes da alteração havia 2 utilizadores Auth, 2 perfis, 1 projecto e 1 repositório. Não foram apagados nem reclassificados.
- As migrações das Fases 2–4 continuam por aplicar. Esta implementação não precisa delas para separar as contas já existentes por UID.
- RLS continua a ser a barreira real sobre tabelas e Storage. CORS e a interface são protecções adicionais, não substituem RLS.
- Uma eventual publicação futura deve decidir o que fazer com as contas de teste antes de abrir registos públicos. Não apagar dados de teste sem rever primeiro as dependências.

## Activação
A Edge Function é publicada no projecto Supabase existente com `verify_jwt=false`, porque o registo pode exigir confirmação por email e não ter uma sessão. O corpo da função exige uma origem Preview, nonce forte, email exacto, utilizador recente e grava a marca final somente com Admin API. Nenhuma chave administrativa é enviada para o navegador.
