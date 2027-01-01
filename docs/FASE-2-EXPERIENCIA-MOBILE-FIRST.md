# LUZACODE — Fase 2: experiência mobile-first

**Data:** 27 de dezembro de 2026  
**Branch:** `fase-2/mobile-first`  
**Base:** `fase-1/interface`  
**Objectivo:** adaptar as áreas de utilização frequente a telemóveis, com atenção especial ao editor, manuais e organização de projectos.

## 1. Princípios da implementação

- Priorizar a utilização por toque e ecrãs estreitos.
- Reaproveitar a aplicação estática HTML/CSS/JavaScript existente.
- Manter o motor de edição, árvore de ficheiros, separadores, histórico, recuperação automática e pré-visualização.
- Não apagar projectos, ficheiros, cursos, desafios, progresso nem dados locais/remotos.
- Não alterar Firebase, Firestore, autenticação, configuração de serviços nem iniciar a migração para Supabase.

## 2. Editor mobile-first

No telemóvel, a área de edição passou a utilizar três vistas seleccionáveis:

1. **Ficheiros** — mostra a árvore do projecto e as acções de criar ficheiro, criar pasta e importar.
2. **Código** — concentra o editor e os separadores dos ficheiros abertos.
3. **Prévia** — mostra o resultado executado e o console.

A vista inicial é Código. Seleccionar um ficheiro leva de volta ao Código; executar ou actualizar o resultado abre a Prévia. A navegação entre vistas não cria um novo projecto nem altera o formato dos dados.

Outras melhorias:
- acções de ficheiros com áreas de toque maiores;
- acções contextuais sempre visíveis em ecrãs tácteis;
- barra de ferramentas compacta, com rótulos acessíveis;
- separadores de ficheiros deslocáveis horizontalmente;
- editor com rolagem própria e altura adaptada ao ecrã;
- pré-visualização e console dimensionados para telemóvel;
- no modo horizontal, ficheiros, código e pré-visualização ficam lado a lado.

## 3. Manuais

- A selecção de linguagem passa a funcionar como uma faixa horizontal de separadores em ecrãs pequenos.
- Cada tema pode ser expandido ou recolhido, reduzindo a rolagem inicial.
- Foi adicionada pesquisa dentro dos temas da linguagem seleccionada.
- Os exemplos continuam a poder ser enviados para o editor através da acção existente.
- O manual de atalhos continua acessível e preservado.

## 4. Projectos

- Campo de pesquisa por nome.
- Filtros para todos, recentes (até cinco) e favoritos.
- Cartões compactos que mostram linguagem, número de ficheiros e data.
- Acções de abrir, baixar, marcar favorito e apagar com rótulos acessíveis; em ecrãs muito estreitos são apresentados apenas ícones.
- As listas antigas de edição e favoritos continuam a ser alimentadas pelos mesmos projectos.

## 5. Definições e orientação horizontal

Foi adicionada a preferência **Preferir modo horizontal**. O navegador tenta bloquear a orientação em horizontal quando disponibiliza essa capacidade; caso não seja permitido, a preferência fica guardada e o layout optimizado é activado quando o dispositivo estiver fisicamente na horizontal.

O modo horizontal distribui o explorador de ficheiros, editor e pré-visualização em colunas. A interface em retrato continua a usar vistas separadas.

## 6. Compatibilidade e dados

Não foram introduzidas dependências, frameworks ou processos de build. Não foram alterados os modelos de projecto, os identificadores de ficheiros/pastas, as colecções Firestore, o Firebase Auth, o armazenamento local, o IndexedDB ou as cópias de recuperação.

A Fase 2 não implementa novos runtimes ou novas linguagens. A lista de linguagens e execução continua a respeitar as capacidades existentes na V1.

## 7. Verificações realizadas

- [x] Branch própria criada a partir de `fase-1/interface`.
- [x] Sintaxe de `app.js` validada após as alterações.
- [x] Novos controlos e destinos verificados no HTML.
- [x] Não foram adicionadas dependências ou etapas de build.
- [x] Ficheiros de Firebase e configuração não foram alterados nesta fase.
- [ ] Teste visual num Android real em retrato.
- [ ] Teste visual num Android real em horizontal.
- [ ] Teste em computador, incluindo redimensionamento do explorador.
- [ ] Testar autenticação, guardar/abrir projectos, importar e exportar ficheiros.
- [ ] Testar histórico, recuperação automática, execução e navegação do manual.

**Limite dos testes:** os testes feitos nesta fase são estáticos e de consistência do código. Não foi possível confirmar visualmente a experiência num navegador Android real nem testar uma sessão Firebase autenticada. A pré-visualização deverá ser avaliada antes de aprovar a Fase 2.

## 8. Critério para fechar a Fase 2

A fase só deve ser aprovada depois de confirmar num telemóvel que:
- as três vistas do editor são fáceis de alternar;
- o teclado virtual não tapa os controlos essenciais;
- a árvore de ficheiros e os botões são confortáveis de utilizar;
- os manuais são fáceis de navegar e pesquisar;
- os projectos podem ser encontrados e abertos sem perda de estado;
- a orientação horizontal aproveita o espaço sem cortar conteúdo;
- os fluxos antigos de guardar, abrir, importar, exportar e recuperar continuam funcionais.

A branch `main` não é actualizada nesta fase.
