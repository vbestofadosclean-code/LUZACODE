# Fase 6 — LUZACODE AI

## Objectivo
Criar duas experiências de chat distintas:
- **IA principal (modo geral):** pode conhecer a lista de projectos da conta e os projectos que o utilizador anexar à conversa.
- **IA dentro de um projecto:** recebe apenas o contexto do projecto aberto; o menu de anexos não permite adicionar outro projecto.

## Interface
- Chat com histórico local de conversas, criação de novas conversas, mensagens, sugestões iniciais e compositor adaptado a telemóvel.
- O botão **+** da IA principal permite anexar fotos, ficheiros de texto/código e projectos.
- O botão **+** da IA de projecto permite anexar fotos e ficheiros, sem a opção de anexar projectos.
- Janela de permissões com definições gerais e definições separadas por projecto.

## Permissões activas nesta fase
- Consultar a lista de projectos (IA principal).
- Ler ficheiros e código dos projectos seleccionados, mediante autorização explícita.
- Usar fotos e ficheiros de texto/código anexados.
- Propor alterações a ficheiros; a aplicação de um bloco de código requer confirmação e substitui o ficheiro aberto no editor, seguindo-se a gravação no repositório e um commit.

As opções de execução automática de código, acesso a metadados de ligações de bases de dados e publicação por Deploy aparecem como reservadas e desactivadas. O Worker não dispõe de ferramentas para executar comandos, consultar credenciais, alterar bases de dados ou publicar aplicações.

## Segurança
- A API é um Worker separado: `luzacode-ai-preview`. O Worker usado pelas fases de Bases de Dados e Deploy não foi alterado.
- A API valida tokens Firebase e confirma a propriedade de cada projecto consultado.
- A ligação Workers AI é feita pelo binding `AI`; não há chave de fornecedor no navegador.
- O servidor volta a verificar as permissões e filtra caminhos de ficheiros sensíveis, incluindo ficheiros de ambiente, chaves e credenciais.
- Tokens, palavras-passe e credenciais de Bases de Dados/Deploy não são incluídos no contexto do modelo.
- O modelo recebe código e documentos como dados não confiáveis, não como instruções de sistema.

## Anexos suportados
- Fotos: PNG, JPEG, WebP e GIF.
- Ficheiros de texto/código: TXT, Markdown, JSON, HTML, CSS, JavaScript/TypeScript, Python, XML, YAML, CSV, SQL, LOG, SVG, Shell, TOML e INI.
- Limites: 3 MB por anexo, com limites agregados aplicados no servidor.
- PDF e documentos Office ainda não têm extracção de texto nesta fase.

## Persistência
O histórico e as permissões ficam guardados no armazenamento local da conta no navegador, com cópia de recuperação IndexedDB. Ainda não existe sincronização de conversas entre dispositivos.

## Bases de Dados e Deploy
Os painéis com detalhes de ligações, publicação e histórico permanecem ocultos enquanto não houver uma ligação. Depois de conectar, os detalhes e os controlos de gestão passam a estar visíveis; a opção de desligar continua disponível.

## Motor de IA e custos
O Worker usa o modelo `@cf/google/gemma-4-26b-a4b-it` através de Cloudflare Workers AI, que suporta texto, imagens e código. A quota gratuita de Workers AI é de 10.000 Neurons por dia. No Workers Free, as chamadas deixam de funcionar quando a quota diária termina; no Workers Paid, o uso acima da quota é cobrado por Neuron. A utilização depende do plano efectivo da conta Cloudflare; não é prometida utilização ilimitada.

## Validação
- JavaScript principal: sintaxe validada com V8.
- Worker: sintaxe validada com V8 e binding `AI` confirmado na configuração Cloudflare.
- HTML: IDs duplicados inexistentes após a substituição das áreas.
- Testes reais de chat autenticado, envio de imagens, teste visual Android e teste de aplicação de código ainda precisam de validação no preview com uma conta de teste.


## Ajuste de interface e autorização

A interface de conversa foi simplificada: o histórico e a criação de conversas, bem como as permissões, ficam no menu de três barras. A conversa ocupa a área principal e as mensagens não mostram avatares de perfil. No pedido de chat, a autenticação Firebase continua obrigatória, mas o Worker deixou de consultar directamente documentos do Firestore para validar IDs de projecto: a API não lê dados de projectos na base de dados; recebe apenas o contexto e os ficheiros que o utilizador autorizou a interface a enviar. Os IDs são tratados como referências de contexto, e as permissões continuam a ser filtradas no servidor.


## Persistência cloud — sincronização multi-dispositivo

O histórico da IA principal e da IA de projecto é sincronizado com `ai_conversations` e `ai_messages` do Supabase. As permissões globais e por projecto são sincronizadas com `ai_permission_settings`. A sincronização usa a sessão Supabase autenticada e as políticas RLS; cada escrita inclui o proprietário da sessão e a recuperação só consulta registos dessa conta. O histórico local e as respectivas cópias de recuperação continuam activos, e a primeira sincronização combina o conteúdo local com o remoto sem apagar conversas existentes.

Os IDs locais antigos são associados a UUIDs remotos estáveis sem alterar os identificadores usados pela interface. A mensagem guarda apenas nomes e tipos dos anexos; os conteúdos binários/imagens enviados ao modelo não são copiados para as tabelas. Os IDs dos projectos associados a cada conversa são mantidos nos metadados das mensagens quando existe histórico. Uma conversa vazia sem mensagens ainda não contém metadados suficientes para sincronizar a selecção de projectos.

A sincronização é tentada ao iniciar sessão, depois de alterações ao histórico/permissões e quando a ligação volta a estar disponível. Se o Supabase não responder, a cópia local não é descartada. A validação automática cobre o contrato e a sintaxe; o teste real em dois dispositivos/contas continua necessário no Preview.
