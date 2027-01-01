# Fase 6 — LUZACODE AI

## Estado
Implementação da Fase 6 na branch integracao/editor-supabase-2026-12-30. A interface mantém duas experiências de conversa independentes: IA principal e IA dentro do projecto. A autenticação e a autorização usam a sessão Supabase desta branch.

## Funcionalidades e comportamento

### IA principal
- Conversas próprias, criação de nova conversa, histórico, pesquisa, anexos e mensagens.
- Pode consultar a lista de projectos quando a permissão de lista está activa.
- Pode receber projectos escolhidos pelo utilizador na conversa.
- A leitura de código de um projecto escolhido depende da permissão de leitura de ficheiros, mas já não exige conceder acesso global a todos os projectos.
- Quando o acesso global está desligado, o Worker só aceita conteúdo de ficheiros dos IDs escolhidos explicitamente e cuja propriedade confirmou na sessão autenticada.
- A permissão de acesso global, quando ligada, continua separada e começa desligada.

### IA do projecto
- Conversa e histórico isolados por projecto.
- O payload identifica apenas o projecto aberto e o Worker confirma a propriedade do projecto.
- A IA não pode alterar outros projectos.
- A leitura do código depende da permissão de leitura de ficheiros do projecto actual.
- A aplicação de um bloco de código exige confirmação e altera apenas o ficheiro actualmente aberto. O ficheiro é guardado no repositório; a criação de commit é uma segunda acção, também dependente de permissão e confirmação. Se o Supabase não confirmar a sincronização, a IA informa que a alteração ficou apenas na cópia local e não propõe um commit cloud.

### Anexos
- Imagens PNG, JPEG, WebP e GIF.
- Texto/código: TXT, Markdown, JSON, HTML, CSS, JavaScript/TypeScript, Python, XML, YAML, CSV, SQL, LOG, SVG, Shell, TOML, INI e CONFIG.
- Máximo de 6 anexos por mensagem.
- Até 3 MB por ficheiro de texto, 2,5 MB por imagem e 4 MB agregados de imagens.
- O contexto textual do servidor é limitado para evitar pedidos ilimitados. PDF e Office continuam fora desta fase.
- O conteúdo binário e Base64 dos anexos não é guardado no histórico cloud; apenas nomes e tipos.

## Segurança e correcções
- O Worker usa verifySupabaseToken e consulta ai_permission_settings com o JWT autenticado. As permissões enviadas pelo navegador nunca são fonte de autorização.
- A verificação de propriedade dos projectos é repetida no servidor antes de aceitar metadados ou código.
- A leitura de ficheiros anexados no modo global respeita a allowlist de IDs escolhidos; os restantes projectos podem aparecer apenas como metadados se a permissão de lista permitir.
- As opções de base de dados, Deploy, commits e branches da IA de projecto são agora incluídas na sincronização de permissões entre dispositivos.
- Foram corrigidas as guardas de âmbito das ferramentas de pedido de branch e commit.
- Anexos enviados sem permissão guardada no servidor são recusados.
- A aplicação de código só avança para o commit quando a gravação e sincronização do working tree são confirmadas. Se o Supabase estiver indisponível, a cópia local fica guardada e a interface informa que a sincronização está pendente; se a gravação lançar um erro, o conteúdo anterior é restaurado.
- Nenhuma credencial é entregue ao modelo.

## Persistência
- Conversas, mensagens e permissões são sincronizadas nas tabelas existentes ai_conversations, ai_messages e ai_permission_settings.
- RLS e propriedade da conta continuam a ser aplicadas.
- O histórico local e a recuperação IndexedDB continuam como fallback quando o Supabase não responde.
- O projecto escolhido numa conversa vazia só fica sincronizado quando a conversa recebe a primeira mensagem; antes disso, a selecção mantém-se localmente. O conteúdo dos anexos não é replicado para a cloud.

## Motor e custos
- O Worker continua a usar o binding Workers AI já configurado.
- Não foi adicionada execução de código em sandbox nesta fase.
- A IA não executa comandos do sistema, não lê credenciais nem faz alterações directas à base de dados.
- Deploy por IA permanece restrito a pedidos de pré-visualização com confirmação explícita e às integrações suportadas pela fase anterior.

## Validação
O teste tests/phase6-ai.test.cjs verifica:
- separação dos chats principal e de projecto;
- leitura de ficheiros apenas dos projectos escolhidos ou de todos quando o utilizador concede a permissão global;
- validação de propriedade dos IDs seleccionados;
- recusa de anexos sem permissão;
- formatos e limites de anexos;
- aplicação apenas ao ficheiro aberto, com confirmação, salvaguarda e opção de commit;
- validação das ferramentas de branches e commits;
- sincronização cloud das permissões por projecto.

O workflow continua a executar os testes de segurança, Supabase Storage, runtime, autenticação, perfil profissional e definições das fases anteriores.

## Testes manuais ainda necessários no Preview
1. Abrir a IA principal, deixar o acesso global desligado, anexar apenas um projecto, activar leitura de ficheiros e pedir análise de um ficheiro desse projecto.
2. Confirmar que outro projecto não anexado não tem o seu código enviado.
3. Repetir com a permissão de leitura desligada e confirmar que a IA não recebe o código.
4. Abrir a IA dentro de um projecto e confirmar que o contexto fica limitado ao projecto actual.
5. Anexar imagem e ficheiro de texto/código; confirmar nomes no histórico após terminar e voltar a entrar.
6. Aplicar uma sugestão ao ficheiro aberto, confirmar a substituição e validar o working tree; testar commit separadamente.
7. Alterar permissões do projecto, iniciar sessão noutro dispositivo/navegador e confirmar a recuperação.
8. Verificar erros de quota do Workers AI e confirmar que o histórico local permanece acessível.

A conclusão dos testes automatizados não substitui estes testes reais de interface, conta e fornecedor.
