# LUZACODE — Fase 1: nova arquitetura visual e interface

**Data:** 27 de dezembro de 2026  
**Branch:** `fase-1/interface`  
**Base:** `fase-0/preparacao`  
**Escopo:** estrutura principal, navegação, Dashboard, perfil/definições e espaço LUZA CODE AI.

## 1. Objetivo

Esta fase cria uma nova camada de navegação e apresentação para o LUZACODE, adequada a telemóveis e computadores. A aplicação continua compatível com o código e os dados da V1 enquanto as funcionalidades internas são evoluídas nas fases seguintes.

A implementação não inicia a migração de Firebase para Supabase e não altera dados de contas, projetos ou progresso.

## 2. Navegação principal implementada

A barra de navegação principal passa a ter cinco áreas, nesta ordem:

1. **Manual** — mantém a página de documentação e aprendizagem das linguagens.
2. **Projetos** — abre a lista de projetos guardados.
3. **Dashboard** — área central e página inicial do utilizador.
4. **Editor** — abre o editor de código existente.
5. **LUZA CODE AI** — abre a área de apresentação do futuro assistente.

Os cinco itens usam ícones SVG alinhados, nomes visíveis e estados ativos. O Dashboard recebe um destaque visual central.

A barra fica fixa na zona inferior, com tratamento adaptado a ecrãs pequenos e consideração da área segura inferior dos telemóveis.

## 3. Cabeçalho e perfil

O cabeçalho superior contém:
- marca LUZACODE;
- pesquisa global já existente;
- ação de criação de novo projeto;
- botão de perfil no canto superior direito.

O menu de perfil permite abrir **Perfil e definições**, alternar o tema e entrar ou terminar sessão. Os estados de autenticação continuam dependentes do Firebase atual; não foi criado um novo sistema de contas.

A página Perfil e definições mostra o email/estado da sessão quando disponível e disponibiliza a preferência de tema claro/escuro.

## 4. Área LUZA CODE AI

Foi criada a página de apresentação do LUZA CODE AI, com uma explicação das capacidades previstas:
- criação e edição de ficheiros;
- explicação de código e erros;
- apoio a bases de dados e deploy.

**Limite desta fase:** esta página não executa pedidos de IA, não modifica ficheiros e não apresenta um chat funcional. A integração operacional continua reservada à Fase 6.

## 5. Funcionalidades antigas preservadas

As páginas internas de cursos e desafios continuam no HTML e no JavaScript. Foram retiradas da navegação principal, mas podem ser abertas pela página Perfil e definições e continuam disponíveis através da pesquisa global. A página Favoritos também continua acessível a partir das definições.

Não foram apagados nem reinicializados:
- progresso dos cursos;
- desafios concluídos;
- conquistas e conteúdos pedagógicos;
- projetos e favoritos;
- ficheiros e pastas dos projetos;
- armazenamento local e cópias de recuperação.

As páginas internas de edição e favoritos também permanecem no código para compatibilidade com fluxos e ligações existentes; não fazem parte das cinco áreas principais desta navegação.

## 6. Tema e adaptação a ecrãs

A preferência de tema continua guardada na chave local `luzacode_dark`. Os controlos de tema do menu de perfil e da página de definições usam o mesmo estado.

O novo CSS inclui:
- barra inferior centrada em computadores;
- barra inferior ocupando a largura do ecrã em telemóveis;
- adaptação ao espaço seguro inferior do Android/iOS;
- reorganização do cabeçalho em ecrãs pequenos;
- cartões responsivos para LUZA CODE AI e Perfil/Definições;
- estados de foco para navegação por teclado;
- respeito por `prefers-reduced-motion`.

## 7. Compatibilidade e limites técnicos

O repositório permanece uma aplicação estática em HTML, CSS e JavaScript. A Fase 1 não introduz React, Vite, TypeScript, um processo de build nem dependências novas. Esta decisão evita uma migração estrutural profunda antes de termos testes de regressão para a V1.

O ficheiro `app.js` continua monolítico por enquanto. A divisão em módulos e a preparação de uma arquitetura interna mais modular devem ser realizadas de forma controlada, sem quebrar os atuais fluxos de autenticação, editor, projetos e recuperação, antes de a plataforma crescer nas fases seguintes.

## 8. Não alterado nesta fase

- Firebase Authentication e configuração Firebase.
- Cloud Firestore e estrutura de coleções.
- Firebase Storage.
- Dados remotos ou locais dos utilizadores.
- Migração para Supabase.
- Repositórios Git funcionais.
- Execução de novas linguagens/frameworks.
- Deploy e conexões a serviços externos.
- Integração funcional do LUZA CODE AI.

## 9. Verificações estáticas realizadas

- [x] JavaScript compilado com sucesso através de verificação de sintaxe.
- [x] Confirmados os cinco destinos da navegação principal.
- [x] Confirmadas as páginas Dashboard, Manual, Projetos, Editor e LUZA CODE AI.
- [x] Confirmadas as páginas Perfil/Definições, Cursos e Desafios.
- [x] Confirmada a ausência de IDs HTML duplicados.
- [x] Confirmada a presença de estilos responsivos para a barra inferior.
- [x] Confirmada a preservação das referências de autenticação Firebase, Firestore e armazenamento local no código existente.

**Limitação da verificação:** não foi efetuado um teste visual em navegador nem um teste funcional com uma sessão Firebase real nesta fase. A validação em telemóvel e computador deve continuar antes de considerar a fase aprovada para integração na branch principal.

## 10. Critérios para fechar a Fase 1

- [ ] Rever a interface num telemóvel e num computador.
- [ ] Testar navegação entre as cinco áreas principais.
- [ ] Testar menu de perfil, tema e entrada/saída da conta.
- [ ] Confirmar acesso aos projetos e ao editor sem perda de estado.
- [ ] Confirmar que cursos, desafios e progresso continuam acessíveis e preservados.
- [ ] Corrigir problemas visuais ou de interação encontrados nos testes.

A branch `main` não deve ser atualizada até estes testes serem aprovados.
