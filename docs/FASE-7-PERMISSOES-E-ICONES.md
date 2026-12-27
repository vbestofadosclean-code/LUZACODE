# Fase 7 — Permissões reais da IA e iconografia profissional

**Branch:** `fase-7/permissoes-icones-profissionais`  
**Base:** `fase-6.1/ai-chat-simplificado`  
**Estado:** implementação preparada para pré-visualização; falta teste real com conta autenticada.

## 1. Objectivos

- Corrigir as permissões de Bases de Dados e Deploy que não podiam ser concedidas.
- Activar, no âmbito de projecto, a permissão para pedir execução na pré-visualização isolada.
- Apresentar acções estruturadas da IA com botões que exigem confirmação explícita.
- Uniformizar os ícones da interface com SVGs locais, sem nova dependência externa.
- Registar a decisão de usar Supabase como destino futuro da base de dados principal, sem migrar agora.

## 2. Causa da falha das permissões

No código anterior, as opções de execução, Bases de Dados e Deploy eram desactivadas ao abrir as permissões. Além disso, as permissões de Bases de Dados e Deploy eram gravadas à força como `false`. Assim, a interface não permitia concedê-las de forma efectiva.

A implementação também estava desalinhada com o Worker de IA já instalado: o Worker activo já reconhecia as permissões de execução, Bases de Dados e Deploy apenas no modo de projecto, consultava metadados no servidor e reconhecia blocos de acção `luza-action`.

## 3. Comportamento das permissões

### Âmbito

- A IA geral pode consultar projectos seleccionados, ficheiros e anexos de acordo com as permissões existentes.
- Execução, Bases de Dados e Deploy são permissões próprias de cada projecto e ficam desactivadas na IA geral.
- As permissões continuam guardadas separadamente para o modo geral e para cada projecto.
- O modo de projecto limita o contexto ao projecto aberto.

### Bases de Dados

Quando concedida dentro de um projecto, a IA recebe apenas metadados da ligação, como fornecedor, nome de apresentação, nome da base e estado. O Worker consulta a API autenticada de ligações e limita os campos enviados ao modelo.

A permissão não concede SQL, leitura de tabelas, escrita de dados, alteração de esquema ou acesso a tokens, palavras-passe, connection strings e credenciais cifradas.

### Deploy

Quando concedida dentro de um projecto, a IA pode conhecer os serviços ligados e propor uma acção de Deploy estruturada. A interface valida fornecedor, ambiente e permissão, apresenta um botão **Rever no Deploy** e abre a área de publicação com o destino seleccionado.

A IA não dispara a publicação. O utilizador tem de rever o destino, o ambiente e os ficheiros e carregar manualmente em **Publicar projecto**. A confirmação adicional para produção já existente no fluxo de Deploy continua activa. Render continua limitado ao comportamento documentado para a origem Git ligada.

### Execução na pré-visualização

Quando concedida dentro de um projecto, a IA pode propor a acção `run_preview`. A interface apresenta **Confirmar execução**. Só depois da confirmação abre o editor e usa a pré-visualização já existente no iframe sandbox. Não foi criado terminal, execução no servidor nem acesso a comandos de sistema.

### Ficheiros

A aplicação de blocos de código continua a exigir a permissão de edição e uma confirmação explícita antes de substituir o conteúdo do ficheiro.

## 4. Segurança e integração

- A autenticação Firebase continua activa nesta fase.
- O Worker activo continua a validar o token Firebase.
- A consulta de metadados é feita no servidor através da API de ligações existente, que verifica a autorização e a propriedade do projecto.
- O Worker da IA filtra os campos dos metadados; credenciais nunca são incluídas no contexto do modelo.
- As acções estruturadas são apenas propostas até o utilizador carregar num botão. O Deploy exige ainda a confirmação final no painel de publicação.
- O Worker `luzacode-database-api`, a D1 e os segredos de encriptação não foram alterados.

## 5. Iconografia

Foi introduzida uma biblioteca local de SVGs com traço, proporções e alinhamento coerentes. Foram revistos ícones de:
- pesquisa, perfil, definições e tema;
- editor, execução, formatação, ecrã cheio, ficheiros e pastas;
- importar, duplicar, renomear, apagar e descarregar;
- cartões de projectos, favoritos e conquistas;
- repositórios, branches, commits, privacidade e histórico;
- IA, anexos, permissões e acções propostas.

Os símbolos de marcas dos fornecedores foram preservados para não substituir logótipos oficiais por desenhos aproximados.

## 6. Supabase

- Supabase fica definido como destino futuro dos recursos da base de dados principal do LUZACODE.
- **Não foi executada qualquer migração nesta fase.**
- Firebase Auth e Firestore continuam a ser os serviços activos.
- Não foram criadas tabelas, importados utilizadores ou alteradas bases de dados Supabase.

## 7. Ficheiros alterados

- `index.html` — permissões e iconografia estática.
- `app.js` — persistência das permissões, biblioteca SVG, renderização e controlo de acções da IA.
- `workers/ai-api.js` — sincronizado com o código-fonte do Worker de IA já instalado, para não substituir a implementação activa por uma versão antiga.
- `style.css` — alinhamento de ícones e cartões de acção.
- `docs/FASE-7-PERMISSOES-E-ICONES.md` — este registo.

## 8. Testes pendentes

- [ ] Testar permissões globais e por projecto, ligadas e desligadas.
- [ ] Testar leitura de metadados com sessão válida e expirada.
- [ ] Confirmar que nenhum segredo chega ao contexto da IA.
- [ ] Confirmar que `run_preview` só corre depois de confirmação.
- [ ] Confirmar que uma acção Deploy apenas preenche o destino e nunca publica automaticamente.
- [ ] Testar produção e Render com destinos de teste, confirmando os avisos existentes.
- [ ] Testar ícones em Android/desktop e temas claro/escuro.
- [ ] Testar chat real com conta Firebase autenticada.

**Critério de aprovação:** permissões claras e persistentes, metadados limitados, execução/publicação apenas após acções explícitas do utilizador, ícones consistentes e nenhuma alteração na produção.
