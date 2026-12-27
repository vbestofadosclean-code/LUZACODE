# Fase 7 — Permissões reais da IA e iconografia profissional

**Branch:** `fase-7/permissoes-icones-profissionais`  
**Base:** `fase-6.1/ai-chat-simplificado`  
**Estado:** implementação em revisão, antes do teste autenticado.

## 1. Objectivos

- Corrigir as permissões de Bases de Dados e Deploy que não podiam ser concedidas à IA.
- Fazer com que as permissões sejam guardadas correctamente nos modos geral e de projecto.
- Permitir que a IA leia apenas metadados não sensíveis das ligações de Bases de Dados e Deploy.
- Permitir que a IA direccione o utilizador para a área Deploy, sem publicar por si.
- Melhorar a consistência dos ícones na navegação, editor, árvore de ficheiros, repositórios, projectos, conquistas, manual e IA.
- Preservar o Firebase actual e preparar a decisão futura de utilização dos recursos Supabase, sem migração nesta fase.

## 2. Causa identificada das permissões

Na versão anterior, as opções `database` e `deploy` estavam:
- marcadas como indisponíveis no formulário;
- desactivadas no código de abertura do painel;
- gravadas à força como `false` quando o utilizador guardava as permissões;
- ausentes da lista de permissões reconhecidas pelo Worker da IA.

Por isso, mesmo que o utilizador tentasse concedê-las, não existia uma autorização efectiva.

## 3. Comportamento após a correcção

### Bases de Dados
Quando autorizada, a IA recebe apenas os metadados devolvidos pela API de ligações:
- fornecedor;
- nome de apresentação;
- host/endereço do serviço;
- nome da base de dados;
- estado da ligação;
- nível de verificação.

Não recebe tokens, palavras-passe, connection strings, chaves privadas, credenciais cifradas ou outros segredos. A autorização é apenas de leitura. A IA não executa SQL, não cria nem modifica tabelas e não altera dados.

### Deploy
Quando autorizada, a IA pode consultar:
- serviços ligados e respectivos estados;
- nomes de destino;
- histórico recente, ambiente e estado de publicação;
- endereço de uma publicação já existente.

Ao detectar um pedido de publicação numa conversa de projecto, a interface pode apresentar a acção **Abrir Deploy**. A acção apenas abre o painel de Deploy. A escolha do serviço, ambiente e a confirmação final continuam a pertencer ao utilizador. A IA não inicia publicação, não escolhe produção e não dispara deployments.

### Âmbito e persistência
- As permissões gerais e por projecto continuam separadas.
- A aplicação continua a guardar as permissões no armazenamento local por conta.
- No modo geral, só são consultados projectos que já fazem parte do contexto autorizado da conversa.
- No modo de projecto, o contexto é limitado ao projecto aberto.
- A API existente de Bases de Dados/Deploy continua a validar o token Firebase e a propriedade do projecto antes de devolver os metadados.
- O Worker da IA volta a filtrar os projectos e os campos permitidos antes de montar o contexto enviado ao modelo.

### Permissão de execução
A opção de execução automática de código permanece indisponível. Não foi criada execução de código no servidor nem foi concedido acesso a comandos, terminal, SQL ou credenciais. A execução automática só poderá ser avaliada quando houver um ambiente de execução isolado, com limites e protecções próprios.

## 4. Iconografia

Foi introduzida uma pequena biblioteca de ícones SVG locais, sem dependência adicional de bibliotecas externas ou fontes de ícones. Os ícones passam a ter traço, dimensão e alinhamento coerentes.

Áreas revistas:
- pesquisa, perfil e definições;
- acções do editor e pré-visualização;
- pastas e tipos de ficheiros na árvore;
- acções de importar, duplicar, renomear e apagar;
- cartões e acções dos projectos;
- repositórios, branches, commits, favoritos e privacidade;
- conquistas e manual;
- histórico, anexos, permissões e acções da IA.

As marcas dos fornecedores de integração e os símbolos que já eram SVG foram preservados para não inventar logótipos de marcas.

## 5. Base de dados principal e Supabase

A decisão de arquitectura foi registada:
- Supabase é o destino escolhido para os recursos da futura base de dados principal do LUZACODE.
- **Não foi executada migração nesta fase.**
- Firebase Authentication e Firestore continuam activos e são a implementação actual.
- Não foram criadas tabelas Supabase, não foram transferidos utilizadores ou dados, e não foram alteradas as bases de dados de produção.

## 6. Ficheiros alterados

- `index.html` — controlos e descrições das permissões; iconografia SVG em áreas estáticas.
- `app.js` — persistência das permissões, leitura autenticada e limitada dos metadados, encaminhamento para Deploy, ícones locais SVG.
- `workers/ai-api.js` — whitelist de permissões, validação/sanitização dos metadados e instruções de segurança para o modelo.
- `style.css` — estilos dos ícones e da acção de encaminhamento para Deploy.
- `docs/FASE-7-PERMISSOES-E-ICONES.md` — este registo.

O Worker `luzacode-database-api`, a D1 e as respectivas chaves de encriptação não foram alterados.

## 7. Testes ainda necessários

- [ ] Validar sintaxe JavaScript do frontend e Worker.
- [ ] Verificar IDs HTML duplicados e estrutura dos SVG.
- [ ] Testar permissões globais e por projecto, ligadas e desligadas.
- [ ] Testar APIs de metadados com sessão válida e sessão expirada.
- [ ] Confirmar que nenhuma credencial ou connection string chega ao pedido da IA.
- [ ] Confirmar que o pedido Deploy abre o painel mas não publica.
- [ ] Testar iconografia em ecrãs móveis e desktop, nos temas claro e escuro.
- [ ] Fazer um teste real de conversa com conta Firebase autenticada e ligações de teste.

**Critério de aprovação:** a IA consulta apenas os metadados expressamente autorizados, não consegue alterar bases de dados nem publicar, e a navegação/ícones mantêm-se legíveis e coerentes em telemóvel e computador.
