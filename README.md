# LUZACODE V1

Versão V1 do LUZACODE para aprender, escrever, testar e guardar projetos.

## Alterações desta versão
- Tema escuro completo, com contraste de texto em todas as áreas.
- Removidos os blocos estatísticos do final da página inicial.
- Tela cheia no editor e também no painel de Resultado, com botão **← Voltar** e suporte a Esc.
- Manual com explicações mais detalhadas: o que é, para que serve, como escrever, exemplo e resultado.
- 3 cursos: HTML do zero, CSS do zero e JavaScript do zero.
- Cada curso tem 18 exercícios: 6 Iniciante, 6 Intermédio e 6 Avançado.
- O progresso reinicia a barra a cada mudança de nível.
- Estado final **Concluído** após os 18 exercícios.
- Botão para reiniciar os cursos.
- Sistema de conquistas.
- Desafios separados por Fácil, Médio e Difícil.
- Desafio do Dia.
- Mantida a estrutura simples e o menu principal da versão base.
- Árvore de ficheiros: mover ficheiros por arrastar e largar para uma pasta.
- Copiar, cortar e colar ficheiros na árvore; Ctrl+X e Ctrl+V movem ficheiros entre pastas, preservando o conteúdo.
- Atalhos de teclado acordados para guardar, duplicar, criar ficheiros/pastas, limpar com confirmação, formatar, executar, controlar os números de linhas e mostrar/ocultar a barra lateral.
- Novo separador no Manual: **Manual de atalhos do LUZACODE**, com explicações sobre os 15 atalhos e a diferença entre operar sobre código e sobre ficheiros.
- Esta continua a ser a **Versão 1 (V1)** do LUZACODE; não é a V2.


## Pré-visualização de recursos no LUZACODE V1
- Mantém a execução de HTML, CSS e JavaScript na pré-visualização.
- Resolve caminhos relativos para estilos, imagens, ícones, fontes, áudio e vídeo importados; CSS local e `@import` local são incorporados à pré-visualização.
- Disponibiliza ficheiros locais de texto/JSON a chamadas `fetch("ficheiro.json")` feitas a partir da página pré-visualizada.
- Permite pré-visualizar directamente imagens, fontes, áudio, vídeo, SVG, JSON, Markdown, CSV/TSV e outros textos.
- Permite navegar entre páginas HTML do mesmo projecto através de links relativos.
- Apenas o primeiro projecto criado recebe os ficheiros de demonstração `index.html`, `scripts.js` e `style.css`; projectos seguintes começam vazios.
- Limitação: um Service Worker e a instalação PWA precisam de uma origem HTTP(S) segura; essas funções devem ser verificadas no site servido/publicado, e não no iframe isolado de pré-visualização.
