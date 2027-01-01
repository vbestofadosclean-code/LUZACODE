# Fase — Sistema das Duas IAs do LUZACODE

## Objectivo
Separar a IA principal, disponível em toda a plataforma, da IA especializada em cada projecto. O Professor IA continua como um terceiro âmbito isolado, exclusivamente para aprendizagem.

## IA principal
- Conversas e histórico próprios, independentes das conversas de projecto.
- Permissões separadas para consultar a lista de projectos, ler ficheiros, usar anexos, consultar Plugins da conta e criar projectos.
- Aceder a todos os projectos e ler o respectivo código são permissões independentes.
- A criação de projecto é um pedido assistido: a IA propõe nome e descrição, a pessoa abre o assistente, escolhe tipo e modelo e confirma a criação.
- Plugins globais continuam ligados à conta e não a um projecto. As credenciais permanecem cifradas no serviço próprio e não são passadas ao modelo.

## IA de projecto
- Conversas e permissões próprias para cada projecto.
- Pode ler e trabalhar no projecto actualmente aberto, conforme as permissões.
- A leitura de outros projectos é opcional, separada em metadados e conteúdo dos ficheiros.
- A leitura cruzada é sempre só de leitura. Não permite editar, criar commits, branches, consultar integrações específicas de outro projecto ou preparar Deploy fora do projecto aberto.
- Alterações ao projecto actual, commits, branches e Deploy exigem a permissão correspondente e confirmação explícita.

## Histórico de acções
- A área de Histórico de acções está disponível nos menus da IA principal e da IA de projecto.
- Lê os registos da tabela `ai_activity_log` através da sessão autenticada e das políticas RLS, filtrando a conta e, no âmbito de projecto, o projecto actualmente aberto.
- Os registos contêm resumos e metadados limitados; não guardam prompts completos, tokens ou credenciais.

## Professor IA
O âmbito `learning` não recebe permissões de projecto, ficheiros, anexos, Plugins, bases de dados, Deploy ou execução. Mantém apenas o contexto didáctico seleccionado e o histórico próprio.

## Limites mantidos
- Plugins de bases de dados: consulta de ligações e recursos existentes, em modo de leitura. Não cria instâncias, executa SQL ou altera tabelas/dados.
- Plugins globais de Deploy: não foram alargados a publicação em produção. A IA só solicita pré-visualizações nos fornecedores já suportados e com confirmação.
- A IA não recebe tokens, palavras-passe, chaves privadas ou credenciais.
- Esta fase não altera a branch `main`, não migra dados e não cria novas tabelas Supabase.
