# Fase 7 — Ícones, permissões da IA e Plugins

## Objectivo

Esta fase melhora a consistência visual dos ícones, corrige a gravação das permissões da IA e separa o alcance da IA principal do alcance da IA aberta dentro de um projecto. Também apresenta um gestor de Plugins que encaminha o utilizador para as ligações já existentes em cada projecto.

## Âmbito da IA

### IA principal

- A permissão **Aceder a todos os meus projectos** é independente e começa desligada.
- Quando concedida, a IA principal recebe os projectos disponíveis na conta (até 100 nesta versão) e contexto de ficheiros lido a partir do repositório de cada projecto (até 80 ficheiros por projecto, sujeito ao limite global de contexto).
- Os Plugins de Bases de Dados e Deploy só podem ser activados com a permissão global ligada.
- A lista de projectos e a leitura de código continuam sujeitas à sessão autenticada do utilizador.

### IA dentro de um projecto

- O payload inclui apenas o projecto aberto.
- A permissão global, a lista de todos os projectos e os Plugins ficam bloqueados neste âmbito.
- A IA pode propor alterações ao projecto actual. O utilizador continua a confirmar a aplicação dos blocos de código.
- A IA do projecto não pode aplicar alterações a outro projecto.

## Plugins

O botão **Plugins** aparece no menu da IA principal. O gestor lista os projectos e encaminha cada acção para a área de Bases de Dados ou Deploy do projecto seleccionado, reutilizando as ligações existentes.

### Bases de Dados

- A IA pode consultar os fornecedores ligados e o estado da ligação quando o utilizador autoriza os Plugins.
- O contexto da IA recebe apenas metadados como fornecedor, nome visível e estado.
- Credenciais, tokens e chaves privadas não são enviados para o modelo.
- Esta versão não executa SQL, não cria tabelas nem altera dados. A execução de operações de base de dados exige uma etapa futura com permissões próprias e confirmação por operação.

### Deploy

- A IA pode verificar se existe uma ligação de Deploy activa.
- A IA pode preparar um pedido de pré-visualização.
- A publicação só é enviada ao fornecedor após confirmação explícita do utilizador no cartão de acção.
- O endpoint da IA fixa o ambiente como `preview`; não há opção de produção nesta fase.
- Pré-visualizações pela IA estão disponíveis nesta versão para Cloudflare Pages, Netlify e Vercel, com máximo de 400 ficheiros e 8 MB por pedido. O Render continua disponível na área normal de Deploy do projecto, mas não é accionado por este Plugin, porque o seu fluxo actual publica a origem Git configurada.

## Permissões e execução

- As opções de Bases de Dados e Deploy deixam de estar desactivadas na interface.
- Ambas dependem da permissão global para todos os projectos; ao desligá-la, ficam automaticamente indisponíveis.
- A execução de código em sandbox continua desactivada, porque a sandbox de execução ainda não faz parte desta fase.
- A autenticação Firebase continua obrigatória no Worker.
- O Worker de IA utiliza Function Calling do modelo Gemma 4 para solicitar as ferramentas autorizadas.
- As operações sensíveis continuam a passar pelo serviço de integrações existente, que valida a sessão e a propriedade do projecto.

## Ícones

Foi acrescentada uma biblioteca SVG partilhada com traço e dimensões consistentes. A revisão abrange navegação principal e de projecto, cartões de projecto, editor, árvore de ficheiros, pesquisa, repositórios, histórico, downloads, manual e controlos da IA. Os símbolos Unicode usados como conteúdo didáctico (por exemplo, desenhos de árvores de pastas em exemplos de código) foram preservados intencionalmente.

## Dados e compatibilidade

- O Firebase Authentication e o Firestore continuam a ser a base de dados principal actual.
- O Supabase está definido como destino futuro, mas não houve migração, alteração de esquema nem mudança de autenticação nesta fase.
- O Worker `luzacode-database-api`, o D1 de ligações e o histórico de Deploy não foram alterados. O novo Worker isolado `luzacode-ai-fase7-preview` foi publicado com binding `AI`.
- A branch `main` e a versão de produção não fazem parte desta fase.

## Correcção adicional — autenticação na pré-visualização

Durante o teste da pré-visualização foi encontrado um erro de sintaxe no `app.js`, no helper de validação de caminhos de ficheiros e na declaração assíncrona do contexto da IA. Esse erro impedia o navegador de executar o ficheiro inteiro, pelo que a inicialização do Firebase e os eventos de Entrar/Criar conta também não eram registados. Os dois pontos foram corrigidos e o ficheiro completo voltou a passar na verificação de sintaxe. A configuração Firebase e as funções `signInWithEmailAndPassword` / `createUserWithEmailAndPassword` não foram alteradas.

## Limites e validação

- O acesso global depende dos projectos carregados pela sessão actual e está limitado a 100 projectos por pedido nesta versão.
- O contexto de código tem limites de ficheiros e caracteres para não enviar conteúdo ilimitado ao modelo.
- A leitura de estado de Bases de Dados não equivale a executar consultas nem a gerir o esquema.
- A validação final de conversa autenticada e de pré-visualização real requer teste na conta do utilizador, com ligações de fornecedor configuradas.
