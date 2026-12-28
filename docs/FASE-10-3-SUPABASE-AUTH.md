# LUZACODE — Fase 10.3: Supabase Auth nativo

**Data:** 28 de dezembro de 2026  
**Branch:** `fase-10/3-supabase-auth-nativo`  
**Projecto Supabase:** `LUZACODE` (`axamxkavspcyxdjfqgsb`)  
**Âmbito:** substituir o sistema de identidade Firebase por Supabase Auth no frontend estático, mantendo o armazenamento local e preparando as dependências dos Workers para a fase posterior.

## 1. O que foi alterado

- O HTML deixou de carregar os SDKs Firebase App, Authentication e Firestore, e deixou de carregar `firebase-config.js`.
- O HTML passou a carregar a versão fixada `@supabase/supabase-js@2.121.0` via CDN UMD e o novo `supabase-client.js`.
- O novo cliente utiliza o URL do projecto LUZACODE e uma chave publishable, concebida para estar no frontend. Não contém chave `service_role` ou chave secreta.
- A configuração de sessão usa `persistSession: true`, `autoRefreshToken: true`, `detectSessionInUrl: true` e fluxo PKCE.
- O cliente fica disponível como `window.luzaSupabase`; se a biblioteca ou configuração falhar, a aplicação informa o erro e mantém o modo local disponível.

## 2. Funcionalidades de autenticação implementadas

| Função | Implementação |
|---|---|
| Criar conta | `supabase.auth.signUp({ email, password })`, com metadado inicial de nome de apresentação |
| Entrar | `supabase.auth.signInWithPassword({ email, password })` |
| Sessão persistente | sessão gerida pelo SDK, armazenamento local seguro do cliente e renovação automática |
| Estado da sessão | `onAuthStateChange` e tratamento de sessão inicial, início/fim de sessão e renovação |
| Sair | `supabase.auth.signOut()` |
| Recuperar palavra-passe | `resetPasswordForEmail` com retorno à origem da aplicação |
| Definir nova palavra-passe | evento `PASSWORD_RECOVERY` e `updateUser({ password })` |
| Perfil inicial | trigger PostgreSQL da Fase 2 cria `profiles` quando nasce uma linha em `auth.users` |

O código adapta o utilizador Supabase ao formato interno temporário `uid` / `displayName` e fornece `getIdToken()` como compatibilidade para módulos ainda não migrados. O token devolvido é o access token Supabase — não é um token Firebase.

## 3. Recuperação local preservada

Não foram removidos:
- modo local/visitante;
- IndexedDB de recuperação;
- cache de projectos e progresso no navegador;
- rascunhos do editor;
- mecanismos de recuperação de alterações.

A identidade das novas sessões é o UUID Supabase. A associação e sincronização dos projectos com PostgreSQL não está concluída nesta fase; pertence à Fase 4.

## 4. Limite funcional deliberado desta fase

A Fase 3 substitui **a autenticação**, não a camada de dados.

- `firestoreDb` fica intencionalmente `null`; nenhum SDK Firebase é inicializado no frontend.
- As funções antigas de leitura/escrita de projectos, cursos, desafios e repositórios permanecem desligadas da nuvem até serem substituídas na Fase 4.
- Os projectos poderão continuar na cópia local do navegador durante esta etapa; ainda não devem ser considerados sincronizados com Supabase.
- `fase8.js` e os Workers ainda contêm validação de token Firebase. O adaptador agora entrega token Supabase, portanto chamadas de IA, plugins, ligação de bases de dados e Deploy que dependam desses Workers precisam da migração de identidade no servidor (fase posterior). Não considerar estes fluxos integrados até essa etapa.
- `firebase-config.js` e os ficheiros/Workers antigos permanecem no repositório por enquanto, mas deixam de ser carregados no fluxo activo do frontend. A limpeza final será feita depois de todas as dependências serem substituídas.

## 5. Configuração necessária no painel Supabase

A configuração de URL e envio de email tem de ser confirmada no Dashboard do projecto:

1. Em **Authentication → URL Configuration**, definir o Site URL para o endereço estável usado pelo LUZACODE (actualmente `https://luzacode-preview.pages.dev/`).
2. Incluir nas Redirect URLs o endereço estável e os previews da branch, por exemplo `https://*.luzacode-preview.pages.dev/**`. Adicionar também o endereço de desenvolvimento local que for efectivamente usado.
3. Em **Authentication → Providers → Email**, manter a confirmação de email activa.
4. Para enviar confirmações e recuperações a endereços que não fazem parte da equipa do projecto, configurar um servidor SMTP próprio em **Authentication → SMTP Settings**. O SMTP predefinido da Supabase é limitado a endereços autorizados da equipa e não é adequado para produção.

Sem os passos 1–2, links de confirmação/recuperação podem não regressar à aplicação. Sem SMTP próprio, os emails de teste têm limitações de destinatários. A configuração do Dashboard não foi alterada nesta fase, porque as ferramentas disponíveis nesta sessão não expõem a gestão destes parâmetros de Auth.

## 6. Testes e estado de validação

- [x] Cliente Supabase criado e carregado no frontend.
- [x] SDK Firebase removido do HTML activo.
- [x] Registo e login ligados a Supabase Auth.
- [x] Sessão persistente e renovação automática configuradas.
- [x] Logout ligado ao Supabase Auth.
- [x] Interface de recuperação e actualização de palavra-passe criada.
- [x] Schema da Fase 2 já tem trigger de perfil ligado a `auth.users`.
- [ ] Teste real de signup e confirmação de email.
- [ ] Teste real de login e persistência após recarregar.
- [ ] Teste real de email de recuperação e alteração de palavra-passe.
- [ ] Teste de integração dos Workers com access token Supabase.
- [ ] Teste de isolamento da sessão entre duas contas.

Não foi criada uma conta de teste, não foi enviada qualquer mensagem de confirmação, não foi alterada qualquer palavra-passe e não foram criados registos em `auth.users` durante esta fase. Os fluxos estão implementados no código, mas a verificação ponta-a-ponta depende da configuração de URL/SMTP e de um teste no browser.

## 7. Ficheiros alterados

- `index.html` — SDK e UI de Auth/recuperação.
- `supabase-client.js` — inicialização do cliente público.
- `app.js` — signup, login, logout, sessão, recuperação e adaptação temporária da identidade.
- `style.css` — apresentação do painel de recuperação.
- `docs/FASE-10-3-SUPABASE-AUTH.md` — este relatório.

## 8. Resultado

**Fase 3 — integração frontend do Supabase Auth: implementada no código, aguardando configuração externa de URLs/SMTP e validação real no navegador.**

A aplicação já não inicializa nem carrega Firebase para autenticação. Isto ainda não significa que o Firebase foi removido do sistema inteiro: os Workers e a camada de dados antiga são fases de substituição separadas. A branch `main` não foi alterada.
