# Fase 7 — Permissões seguras da IA e iconografia

## Objectivo

Esta fase melhora a experiência visual do LUZACODE e torna utilizáveis, de forma controlada, as permissões da IA que estavam apresentadas como reservadas na Fase 6.

O trabalho é desenvolvido numa branch separada, a partir da Fase 6.1. Não altera a branch `main`, os dados de produção, as regras do Firebase nem as ligações guardadas no D1.

## 1. Decisão sobre a base de dados principal

Fica registada a decisão de arquitectura: o LUZACODE passará futuramente a utilizar os recursos do Supabase como base principal.

**Esta Fase 7 não executa a migração.** O Firebase Authentication e o Firestore continuam a ser os serviços activos do núcleo do LUZACODE. Os dados, contas, projectos e repositórios existentes permanecem onde estão.

Também não são criadas tabelas no Supabase nem alteradas as ligações externas que os utilizadores já configuraram nos seus projectos.

## 2. Permissões da IA

### Modo geral

A IA geral pode receber as permissões de contexto já existentes, como consultar a lista de projectos, ler ficheiros que o utilizador seleccionou e analisar anexos.

As permissões de alterar ficheiros, executar a pré-visualização, consultar metadados de bases de dados e pedir Deploy são exclusivas do contexto de um projecto aberto. Na área geral, essas opções ficam desactivadas para evitar que uma acção seja associada ao projecto errado.

### Dentro de um projecto

As opções seguintes passam a poder ser concedidas e guardadas nas permissões específicas do projecto:

| Permissão | Comportamento |
|---|---|
| Ler ficheiros | Envia à IA os ficheiros autorizados para análise. |
| Propor alterações | Apresenta o código sugerido; a aplicação continua a exigir confirmação antes de substituir o ficheiro. |
| Executar pré-visualização | A IA pode propor um pedido de execução no editor. O utilizador carrega no botão e confirma antes de executar. |
| Consultar bases de dados | A IA recebe apenas metadados seguros das ligações do projecto. |
| Solicitar Deploy | A IA pode preparar um pedido para um fornecedor já ligado. O utilizador tem de carregar no botão e confirmar a publicação. |

### Metadados das bases de dados

Quando a permissão é concedida, o Worker de IA pede ao Worker de ligações do LUZACODE apenas a resposta de leitura do endpoint de ligações do projecto.

A IA recebe uma lista filtrada com fornecedor, nome apresentado, nome da base (quando disponível), estado e nível de verificação. Não recebe tokens, palavras-passe, connection strings, chaves, credenciais cifradas ou outros segredos.

Esta permissão **não** concede acesso a tabelas, linhas, SQL, leitura de dados internos ou alterações às bases de dados externas. Também não cria uma ligação nova nem altera a configuração de qualquer fornecedor.

Se o serviço não responder ou não autorizar o pedido, a conversa continua sem esses metadados e a IA é informada de que a informação está indisponível.

### Deploy e execução

O Worker da IA não executa código nem publica directamente. A sua resposta pode conter um pedido estruturado, que a interface converte num cartão de acção.

Antes de executar, a interface volta a verificar a permissão e o projecto activo. Para Deploy, consulta novamente os serviços ligados e confirma que o fornecedor solicitado continua ligado.

- **Pré-visualização:** exige clique no cartão e confirmação. Usa o mecanismo de pré-visualização já existente, mantendo o iframe sandbox.
- **Deploy para preview:** exige clique e confirmação explícita.
- **Deploy para production:** exige uma confirmação adicional e apresenta um aviso de que o site público pode ser actualizado.
- **Render:** mantém o comportamento já documentado; publica a origem Git configurada no serviço, não os ficheiros enviados directamente pelo LUZACODE.

Nenhum token ou credencial é enviado ao modelo. As acções continuam a ser executadas pelos endpoints existentes do LUZACODE, que voltam a validar a sessão Firebase e a propriedade do projecto.

## 3. Iconografia

A interface passa a utilizar um sistema coerente de ícones SVG baseado em Lucide 0.468.0, com a biblioteca fixada numa versão específica através do CDN.

- Os ícones da pesquisa, perfil, definições, editor, cartões de projecto, aprendizagem, conquistas, repositórios, gestão de ficheiros, anexos e chat passam a utilizar o mesmo estilo de traço e alinhamento.
- Os ícones criados dinamicamente na árvore de ficheiros, no histórico da IA e nos cartões de acção são actualizados automaticamente.
- Os ícones SVG personalizados da navegação, que já eram adequados, são preservados.
- Uma rotina comum actualiza também os elementos dinâmicos sempre que o conteúdo da interface é redesenhado.
- Os símbolos próprios dos fornecedores (por exemplo, marcas de serviços de Deploy e bases de dados) são mantidos como identificadores de marca.
- O conteúdo alternativo textual permanece no HTML para que os controlos não fiquem sem símbolo caso a biblioteca externa não carregue.

## 4. Limites e protecções mantidos

1. A IA não recebe segredos ou credenciais de fornecedores.
2. A permissão de bases de dados não é uma permissão de execução de SQL.
3. A IA não publica sem uma acção explícita do utilizador.
4. A IA não executa código automaticamente; usa apenas a pré-visualização sandbox existente após confirmação.
5. A propriedade do projecto continua a ser validada pelo Worker das integrações.
6. O armazenamento local das conversas e permissões da IA mantém-se nesta fase; não é convertido em sincronização cloud.
7. O Worker `luzacode-database-api`, o D1 e as chaves de encriptação não são alterados por esta fase.

## 5. Verificações técnicas realizadas

- Sintaxe JavaScript do `app.js`: validada.
- Sintaxe do Worker de IA: validada após adaptar a declaração de exportação apenas para o verificador de sintaxe.
- IDs HTML duplicados: nenhum encontrado.
- Chavetas do CSS: equilibradas.
- Os três controlos antes bloqueados (execução, metadados de bases de dados e Deploy) estão agora habilitados apenas no âmbito de projecto.
- A gravação das permissões conserva os valores escolhidos para o projecto.
- As permissões são também verificadas novamente no momento da acção.
- A lógica de acção exige confirmação; a produção exige confirmação adicional.

## 6. Verificações pendentes antes de aprovação final

A validação estática não substitui um teste com uma conta autenticada real. Ainda será necessário, na pré-visualização:

1. Entrar com uma conta de teste e conceder individualmente as permissões de execução, bases de dados e Deploy.
2. Confirmar que as escolhas permanecem guardadas depois de fechar e voltar a abrir a janela.
3. Confirmar que a IA só recebe metadados de ligações pertencentes ao projecto activo.
4. Testar um pedido de pré-visualização num projecto de teste.
5. Testar Deploy apenas num destino de pré-visualização e verificar o pedido de confirmação.
6. Confirmar que a área geral não apresenta acções de projecto como autorizadas.

Não foi realizado um teste autenticado com uma sessão real do utilizador durante a verificação desta alteração. Não se deve considerar a Fase 7 aprovada para produção até estes testes serem concluídos na pré-visualização.

## Estado desta fase

**Implementada em branch de desenvolvimento para revisão.** O Worker `luzacode-ai-preview` recebeu a versão da Fase 7, preservando a binding `AI`. O Pages ainda não criou uma publicação desta branch, por isso a validação visual no navegador continua pendente. Não foi feito merge para `main`, não houve Deploy para produção e não houve migração para Supabase.
