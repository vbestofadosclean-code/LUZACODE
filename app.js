const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

const defaultCode=`<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; }
    h1 { color: #4f46e5; }
    button { padding: 10px 15px; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Olá, LUZACODE!</h1>
  <p>Edite este código e clique em Executar.</p>
  <button onclick="saudar()">Clique aqui</button>
  <script>
    function saudar() {
      alert("Você executou JavaScript!");
      console.log("Botão clicado.");
    }
  </script>
</body>
</html>`;

const manual=[
  {
    "id": "html",
    "name": "HTML",
    "intro": "Manual completo de HTML: da estrutura básica até acessibilidade, organização profissional e um projeto completo.",
    "items": [
      {
        "level": 1,
        "title": "O que é HTML?",
        "what": "HTML significa HyperText Markup Language. É a linguagem de marcação usada para estruturar o conteúdo de páginas e documentos para a Web.",
        "serve": "Dizer ao navegador o que cada parte do conteúdo representa: título, parágrafo, imagem, link, formulário, tabela, seção e outros elementos.",
        "how": "Comece escolhendo o elemento adequado e escreva a abertura, o conteúdo e, quando necessário, o fechamento. HTML descreve estrutura; CSS cuida da aparência e JavaScript do comportamento.",
        "example": "<h1>Olá, LUZACODE!</h1>",
        "why": "É a base de praticamente toda interface web construída com HTML.",
        "result": "O navegador mostra um título principal com o texto indicado."
      },
      {
        "level": 1,
        "title": "Estrutura básica de uma página",
        "what": "Uma página HTML completa costuma ter DOCTYPE, html, head e body. O head guarda informações da página e o body contém o conteúdo apresentado ao utilizador.",
        "serve": "Criar uma base correta para qualquer página.",
        "how": "Use <!DOCTYPE html>, coloque lang na tag html e mantenha metadados no head e conteúdo no body.",
        "example": "<!DOCTYPE html>\n<html lang=\"pt\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Minha página</title>\n</head>\n<body>\n  <h1>Olá!</h1>\n</body>\n</html>",
        "why": "Uma estrutura consistente facilita manutenção, acessibilidade e indexação.",
        "result": "O navegador carrega uma página HTML com título e conteúdo visível."
      },
      {
        "level": 1,
        "title": "Títulos: h1 até h6",
        "what": "As tags h1, h2, h3, h4, h5 e h6 representam níveis de título. Elas devem formar uma hierarquia lógica do conteúdo.",
        "serve": "Organizar textos como capítulos e subtítulos.",
        "how": "Comece pelo título principal e use níveis inferiores para partes internas. Não escolha a tag apenas pelo tamanho visual; tamanho é tarefa do CSS.",
        "example": "<h1>Meu site</h1>\n<h2>Sobre mim</h2>\n<h3>Experiência</h3>",
        "why": "Uma boa hierarquia torna o conteúdo mais compreensível para pessoas, leitores de ecrã e mecanismos de pesquisa.",
        "result": "O conteúdo aparece com três níveis de títulos."
      },
      {
        "level": 1,
        "title": "Parágrafos",
        "what": "A tag p representa um parágrafo de texto.",
        "serve": "Apresentar textos normais, descrições, explicações e conteúdos corridos.",
        "how": "Coloque cada ideia ou bloco textual em uma tag p em vez de usar várias quebras de linha para estruturar texto.",
        "example": "<p>Estou a aprender HTML.</p>\n<p>Depois vou estudar CSS e JavaScript.</p>",
        "why": "Mantém o HTML semântico e facilita o controlo do espaçamento com CSS.",
        "result": "Os dois textos aparecem como parágrafos separados."
      },
      {
        "level": 1,
        "title": "Quebra de linha e linha horizontal",
        "what": "br força uma quebra de linha. hr representa uma mudança temática no conteúdo.",
        "serve": "Criar uma quebra específica ou separar temas dentro de um documento.",
        "how": "Use br apenas quando a quebra fizer parte do conteúdo, como um endereço. Use hr para uma mudança de assunto, e não apenas para desenhar uma linha.",
        "example": "<p>Luanda<br>Angola</p>\n<hr>\n<h2>Contacto</h2>",
        "why": "Evita usar elementos de apresentação para substituir estrutura semântica.",
        "result": "O endereço quebra de linha e uma separação temática aparece antes do contacto."
      },
      {
        "level": 1,
        "title": "Formatação de texto",
        "what": "HTML possui elementos semânticos como strong para importância e em para ênfase. b e i existem, mas representam mudanças de apresentação sem a mesma intenção semântica.",
        "serve": "Destacar partes do texto de forma compreensível.",
        "how": "Prefira strong para importância e em para ênfase quando o significado for relevante. Use CSS quando a alteração for apenas visual.",
        "example": "<p><strong>Atenção:</strong> prazo termina hoje.</p>\n<p><em>Leia com cuidado.</em></p>",
        "why": "A informação de importância não depende apenas da aparência.",
        "result": "O navegador apresenta partes destacadas e semanticamente marcadas."
      },
      {
        "level": 1,
        "title": "Listas não ordenadas",
        "what": "ul cria uma lista sem ordem e li representa cada item.",
        "serve": "Menus, tópicos, características e conjuntos em que a posição não é o mais importante.",
        "how": "Coloque todos os li dentro de ul e use CSS para controlar marcadores e layout.",
        "example": "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>",
        "why": "É a forma semântica e fácil de manter listas simples.",
        "result": "Os três itens aparecem como uma lista com marcadores."
      },
      {
        "level": 1,
        "title": "Listas ordenadas",
        "what": "ol cria uma lista em que a ordem dos itens é importante.",
        "serve": "Passos, classificações, instruções e sequências.",
        "how": "Escreva os itens dentro de li. O navegador numera automaticamente por padrão.",
        "example": "<ol>\n  <li>Abrir o editor</li>\n  <li>Escrever o código</li>\n  <li>Executar</li>\n</ol>",
        "why": "A ordem fica explícita no próprio HTML.",
        "result": "Os passos aparecem numerados."
      },
      {
        "level": 1,
        "title": "Listas de definição",
        "what": "dl, dt e dd representam termos e as suas descrições.",
        "serve": "Glossários, perguntas com respostas e listas de conceitos.",
        "how": "Use dt para o termo e dd para a respetiva definição.",
        "example": "<dl>\n  <dt>HTML</dt>\n  <dd>Estrutura do conteúdo web.</dd>\n</dl>",
        "why": "Representa melhor relações termo-descrição do que uma sequência de divs.",
        "result": "O termo HTML aparece acompanhado da sua descrição."
      },
      {
        "level": 1,
        "title": "Links",
        "what": "a cria hiperlinks. O atributo href indica o destino.",
        "serve": "Navegar entre páginas, secções, ficheiros, email e outros recursos.",
        "how": "Use <a href=\"destino\">texto</a>. Para abrir em outra aba, pode usar target=\"_blank\" e rel=\"noopener\".",
        "example": "<a href=\"https://example.com\">Visitar o site</a>\n<a href=\"#contacto\">Ir para contacto</a>",
        "why": "Links são a principal forma de navegação na Web.",
        "result": "Clicar no texto leva ao destino indicado."
      },
      {
        "level": 1,
        "title": "Imagens",
        "what": "img apresenta uma imagem e usa src para o caminho do ficheiro e alt para uma descrição textual.",
        "serve": "Mostrar fotos, ilustrações, ícones e outros conteúdos visuais.",
        "how": "Use um caminho correto em src e escreva alt descritivo. Para uma imagem puramente decorativa, alt pode ser vazio.",
        "example": "<img src=\"img/foto.jpg\" alt=\"Pessoa a programar no computador\">",
        "why": "alt melhora acessibilidade e também ajuda quando a imagem não é carregada.",
        "result": "A imagem é apresentada com uma descrição alternativa disponível para tecnologias assistivas."
      },
      {
        "level": 1,
        "title": "Comentários",
        "what": "Comentários são trechos de código ignorados pelo navegador e escritos entre <!-- e -->.",
        "serve": "Documentar o código, explicar uma decisão ou marcar uma parte do projeto.",
        "how": "Escreva um comentário curto e útil, sem colocar informações secretas.",
        "example": "<!-- Cabeçalho principal -->\n<header>...</header>",
        "why": "Ajuda quem lê o projeto sem alterar o resultado visual.",
        "result": "O comentário não aparece na página."
      },
      {
        "level": 1,
        "title": "Entidades HTML",
        "what": "Entidades representam caracteres especiais quando escrever o próprio símbolo pode ser interpretado pelo HTML.",
        "serve": "Mostrar caracteres como <, >, &, aspas especiais, espaços não quebráveis e símbolos específicos.",
        "how": "Use formas como &lt;, &gt;, &amp; e &quot; quando necessário.",
        "example": "<p>Use &lt;h1&gt; para criar um título.</p>",
        "why": "Evita que o navegador confunda texto com marcação HTML.",
        "result": "O texto mostra literalmente <h1> na página."
      },
      {
        "level": 1,
        "title": "Atributos",
        "what": "Atributos fornecem informações adicionais sobre um elemento, por exemplo id, class, href, src, alt, title e data-*.",
        "serve": "Configurar comportamento, identificação, relações e dados extras de elementos.",
        "how": "Coloque os atributos dentro da tag de abertura no formato nome=\"valor\".",
        "example": "<p class=\"destaque\" id=\"intro\">Olá!</p>",
        "why": "Atributos permitem ligar HTML a CSS, JavaScript e outras ferramentas.",
        "result": "O parágrafo passa a ter uma classe e um identificador."
      },
      {
        "level": 1,
        "title": "id e class",
        "what": "id identifica um elemento de forma única dentro do documento. class agrupa elementos que partilham uma característica ou estilo.",
        "serve": "Selecionar e organizar elementos.",
        "how": "Use id para algo que deve ser único e class para grupos reutilizáveis.",
        "example": "<h1 id=\"titulo\">LUZACODE</h1>\n<p class=\"destaque\">Aprender é praticar.</p>",
        "why": "A distinção entre id e class ajuda a escrever CSS e JavaScript previsíveis.",
        "result": "O título e o parágrafo podem ser selecionados individualmente ou por classe."
      },
      {
        "level": 1,
        "title": "div e span",
        "what": "div é um recipiente genérico de bloco e span é um recipiente genérico em linha. Nenhum deles fornece significado semântico por si só.",
        "serve": "Agrupar conteúdo quando não existe um elemento semântico melhor.",
        "how": "Use div para blocos e span para pequenos trechos dentro de uma linha. Prefira elementos semânticos quando existirem.",
        "example": "<div class=\"cartao\">\n  <h2>Perfil</h2>\n  <span class=\"status\">Online</span>\n</div>",
        "why": "Servem como peças neutras para layout e pequenas marcações.",
        "result": "O conteúdo fica agrupado sem adicionar um significado específico ao documento."
      },
      {
        "level": 2,
        "title": "Elementos semânticos",
        "what": "Elementos como header, nav, main, section, article, aside e footer descrevem a função das partes da página.",
        "serve": "Construir uma estrutura clara e significativa.",
        "how": "Use cada elemento quando corresponder ao papel do conteúdo. Evite criar uma página inteira apenas com divs.",
        "example": "<header>...</header>\n<nav>...</nav>\n<main>...</main>\n<section>...</section>\n<footer>...</footer>",
        "why": "Melhora leitura, acessibilidade e manutenção.",
        "result": "A página fica dividida em regiões com significado."
      },
      {
        "level": 2,
        "title": "figure e figcaption",
        "what": "figure agrupa uma imagem, gráfico, ilustração ou outro conteúdo independente, e figcaption fornece a legenda.",
        "serve": "Associar uma legenda ao conteúdo visual.",
        "how": "Coloque o conteúdo dentro de figure e a legenda em figcaption.",
        "example": "<figure>\n  <img src=\"grafico.png\" alt=\"Gráfico de vendas\">\n  <figcaption>Vendas no primeiro trimestre.</figcaption>\n</figure>",
        "why": "Mantém conteúdo e legenda relacionados semanticamente.",
        "result": "A imagem aparece acompanhada da sua legenda."
      },
      {
        "level": 2,
        "title": "Áudio",
        "what": "audio incorpora som e pode apresentar controles para o utilizador.",
        "serve": "Podcasts, música, aulas e outros conteúdos sonoros.",
        "how": "Use controls para mostrar os controlos e, quando necessário, source para formatos alternativos.",
        "example": "<audio controls>\n  <source src=\"audio/aula.mp3\" type=\"audio/mpeg\">\n  O navegador não suporta áudio.\n</audio>",
        "why": "Permite conteúdo multimédia sem depender obrigatoriamente de um player externo.",
        "result": "O navegador mostra os controlos do áudio quando o formato é suportado."
      },
      {
        "level": 2,
        "title": "Vídeo",
        "what": "video incorpora conteúdo de vídeo e pode ter controles, poster, largura, altura e múltiplas fontes.",
        "serve": "Aulas, demonstrações, anúncios e outros conteúdos de vídeo.",
        "how": "Use controls para o utilizador controlar a reprodução e forneça poster quando quiser uma imagem inicial.",
        "example": "<video controls width=\"640\" poster=\"capa.jpg\">\n  <source src=\"video/aula.mp4\" type=\"video/mp4\">\n</video>",
        "why": "Facilita a inclusão de vídeo diretamente na página.",
        "result": "O vídeo aparece com controlos e uma imagem de capa quando configurada."
      },
      {
        "level": 2,
        "title": "iframe",
        "what": "iframe incorpora outro documento dentro da página, como uma página externa ou um conteúdo de um serviço.",
        "serve": "Mapas, vídeos, ferramentas e conteúdos incorporáveis.",
        "how": "Defina src e dimensões adequadas. Use apenas fontes confiáveis e considere restrições de segurança e privacidade.",
        "example": "<iframe src=\"https://example.com\" title=\"Exemplo incorporado\"></iframe>",
        "why": "Permite incorporar recursos sem copiar todo o conteúdo para a sua página.",
        "result": "O documento permitido é apresentado dentro da área do iframe."
      },
      {
        "level": 2,
        "title": "Botões",
        "what": "button representa uma ação que o utilizador pode realizar.",
        "serve": "Enviar formulários, abrir menus, alterar conteúdo ou executar ações com JavaScript.",
        "how": "Use texto claro. Se o botão não for de formulário, normalmente type=\"button\" evita envio acidental.",
        "example": "<button type=\"button\">Abrir menu</button>",
        "why": "É semanticamente correto para ações.",
        "result": "O utilizador vê um botão pronto para receber uma ação."
      },
      {
        "level": 2,
        "title": "Formulários",
        "what": "form agrupa campos e define como os dados podem ser enviados.",
        "serve": "Inscrições, login, pesquisa, contacto, compras e recolha de dados.",
        "how": "Associe labels aos campos, escolha tipos adequados e use action/method quando houver envio tradicional.",
        "example": "<form action=\"/enviar\" method=\"post\">\n  <label for=\"nome\">Nome</label>\n  <input id=\"nome\" name=\"nome\" required>\n  <button type=\"submit\">Enviar</button>\n</form>",
        "why": "Formulários acessíveis e claros reduzem erros do utilizador.",
        "result": "O formulário mostra um campo de nome e um botão de envio."
      },
      {
        "level": 2,
        "title": "Tipos de input",
        "what": "input pode ter tipos como text, email, password, number, date, time, checkbox, radio, file, color, range, search, url, tel e hidden.",
        "serve": "Criar campos adequados a diferentes dados.",
        "how": "Escolha o type de acordo com o conteúdo e use name, id e label. Acrescente atributos como required, min, max, maxlength e placeholder quando fizer sentido.",
        "example": "<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\" required>",
        "why": "O tipo correto melhora validação e experiência em teclado e telemóvel.",
        "result": "O navegador apresenta um campo adequado para email e valida o formato básico."
      },
      {
        "level": 2,
        "title": "textarea",
        "what": "textarea cria uma área para texto com várias linhas.",
        "serve": "Mensagens, comentários, descrições e textos maiores.",
        "how": "Use label associado, rows/cols ou CSS para dimensionar e name para identificar o valor enviado.",
        "example": "<label for=\"mensagem\">Mensagem</label>\n<textarea id=\"mensagem\" name=\"mensagem\" rows=\"5\"></textarea>",
        "why": "É mais apropriado do que input para textos longos.",
        "result": "O utilizador recebe uma caixa de texto com várias linhas."
      },
      {
        "level": 2,
        "title": "select, option e optgroup",
        "what": "select cria uma lista de opções; option representa cada escolha e optgroup pode agrupar opções.",
        "serve": "Escolher uma opção entre várias alternativas.",
        "how": "Use label, name e valores claros. Para muitas opções, agrupe por categorias quando isso ajudar.",
        "example": "<label for=\"linguagem\">Linguagem</label>\n<select id=\"linguagem\" name=\"linguagem\">\n  <option value=\"html\">HTML</option>\n  <option value=\"css\">CSS</option>\n</select>",
        "why": "Mantém escolhas estruturadas e acessíveis.",
        "result": "O navegador apresenta um seletor com duas linguagens."
      },
      {
        "level": 2,
        "title": "Tabelas",
        "what": "table estrutura dados tabulares em linhas e colunas, usando thead, tbody, tr, th e td.",
        "serve": "Horários, preços, resultados e outros dados realmente tabulares.",
        "how": "Use th para cabeçalhos e scope quando ajudar a explicar a relação entre cabeçalho e células.",
        "example": "<table>\n  <thead><tr><th scope=\"col\">Nome</th><th scope=\"col\">Nota</th></tr></thead>\n  <tbody><tr><td>Ana</td><td>18</td></tr></tbody>\n</table>",
        "why": "Melhora compreensão dos dados por pessoas e tecnologias assistivas.",
        "result": "Os dados são organizados em linhas e colunas com cabeçalho."
      },
      {
        "level": 2,
        "title": "Ligar CSS ao HTML",
        "what": "Um arquivo CSS externo pode ser ligado com link rel=\"stylesheet\" dentro do head.",
        "serve": "Separar estrutura e aparência e reutilizar estilos.",
        "how": "Crie style.css e ligue-o no head com href correto.",
        "example": "<link rel=\"stylesheet\" href=\"style.css\">",
        "why": "Facilita manutenção e reutilização de estilos.",
        "result": "O navegador aplica as regras do arquivo CSS à página."
      },
      {
        "level": 2,
        "title": "Ligar JavaScript ao HTML",
        "what": "JavaScript pode ser incluído com script src ou escrito em um bloco script.",
        "serve": "Adicionar comportamento e interatividade.",
        "how": "Prefira arquivo externo para projetos organizados e considere defer para carregar o script depois de analisar o HTML.",
        "example": "<script src=\"app.js\" defer></script>",
        "why": "Mantém o código separado e evita atrasar a análise do documento de forma desnecessária.",
        "result": "O navegador carrega app.js e executa-o quando o documento estiver pronto para isso."
      },
      {
        "level": 2,
        "title": "Caminhos de ficheiros",
        "what": "Caminhos indicam onde estão imagens, CSS, JavaScript e outros recursos. Podem ser relativos ou absolutos.",
        "serve": "Ligar corretamente os ficheiros do projeto.",
        "how": "Entenda ./ para a pasta atual, ../ para a pasta anterior e caminhos como assets/img/foto.jpg para pastas internas.",
        "example": "<img src=\"assets/img/foto.jpg\" alt=\"Foto\">\n<link rel=\"stylesheet\" href=\"css/style.css\">",
        "why": "Grande parte dos erros de recursos em projetos simples vem de caminhos incorretos.",
        "result": "Os ficheiros são encontrados no local correto."
      },
      {
        "level": 2,
        "title": "title e meta",
        "what": "title define o título da aba. Meta tags fornecem informações como codificação, viewport, descrição e outras configurações.",
        "serve": "Definir informações essenciais da página.",
        "how": "Use charset UTF-8, viewport para dispositivos móveis e uma description coerente quando necessário.",
        "example": "<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Manual de HTML do LUZACODE.\">\n<title>Manual de HTML</title>",
        "why": "Melhora compatibilidade e apresentação da página.",
        "result": "A página usa a codificação correta, adapta-se ao ecrã e tem um título definido."
      },
      {
        "level": 2,
        "title": "Favicon",
        "what": "Um favicon é o pequeno ícone associado à página ou aba do navegador.",
        "serve": "Dar identidade visual à página.",
        "how": "Crie um ficheiro de ícone e ligue-o no head.",
        "example": "<link rel=\"icon\" href=\"favicon.ico\">",
        "why": "Ajuda o utilizador a reconhecer a página rapidamente.",
        "result": "O navegador pode mostrar o ícone junto ao título da aba."
      },
      {
        "level": 3,
        "title": "Atributos globais",
        "what": "Atributos globais podem ser usados em muitos elementos, como class, id, title, hidden, tabindex, lang, dir e contenteditable.",
        "serve": "Configurar características gerais dos elementos.",
        "how": "Use cada atributo apenas quando a intenção estiver clara e não abuse de title como substituto de conteúdo visível.",
        "example": "<p lang=\"pt\" title=\"Informação adicional\">Texto</p>",
        "why": "Permitem configurações consistentes sem criar elementos especiais.",
        "result": "O elemento recebe os atributos globais definidos."
      },
      {
        "level": 3,
        "title": "data-*",
        "what": "Atributos data-* guardam pequenas informações personalizadas no próprio HTML.",
        "serve": "Ligar dados simples do HTML a JavaScript sem inventar atributos inválidos.",
        "how": "Use nomes como data-id ou data-status e leia-os em JavaScript por dataset.",
        "example": "<button data-id=\"42\" data-status=\"ativo\">Abrir</button>",
        "why": "É uma ponte simples entre marcação e lógica.",
        "result": "O botão passa a carregar dados personalizados que podem ser lidos por JavaScript."
      },
      {
        "level": 3,
        "title": "Acessibilidade básica",
        "what": "HTML acessível usa semântica correta, labels associados, alt adequado, títulos coerentes, foco pelo teclado e botões/links com funções corretas.",
        "serve": "Permitir que mais pessoas utilizem a página, inclusive com teclado e tecnologias assistivas.",
        "how": "Escolha o elemento certo, não esconda informações importantes apenas em CSS, associe label a input e mantenha ordem lógica de títulos.",
        "example": "<label for=\"nome\">Nome</label>\n<input id=\"nome\" name=\"nome\">",
        "why": "A acessibilidade deve começar na estrutura HTML, não apenas depois com CSS e JavaScript.",
        "result": "O formulário e o conteúdo ficam mais compreensíveis para diferentes utilizadores."
      },
      {
        "level": 3,
        "title": "ARIA: quando usar",
        "what": "ARIA fornece informações adicionais para tecnologias assistivas quando a semântica HTML nativa não é suficiente.",
        "serve": "Descrever estados, relações e papéis específicos em interfaces mais complexas.",
        "how": "Prefira primeiro elementos HTML nativos como button, nav e dialog. Use ARIA de forma complementar e correta.",
        "example": "<button aria-expanded=\"false\">Menu</button>",
        "why": "ARIA usada de forma incorreta pode piorar a acessibilidade.",
        "result": "A interface informa um estado que pode ser atualizado por JavaScript."
      },
      {
        "level": 3,
        "title": "details e summary",
        "what": "details cria um bloco expansível e summary funciona como o título clicável.",
        "serve": "FAQ, informações opcionais, explicações e áreas que o utilizador pode abrir ou fechar.",
        "how": "Coloque summary como primeiro filho e o conteúdo que deve expandir depois.",
        "example": "<details>\n  <summary>Ver explicação</summary>\n  <p>HTML organiza o conteúdo da página.</p>\n</details>",
        "why": "É uma solução HTML nativa para conteúdo revelável.",
        "result": "O utilizador pode abrir e fechar a explicação sem JavaScript."
      },
      {
        "level": 3,
        "title": "dialog",
        "what": "dialog representa uma caixa de diálogo que pode ser aberta e fechada.",
        "serve": "Janelas modais e diálogos com semântica própria.",
        "how": "Use JavaScript com showModal(), show() e close() conforme a necessidade e forneça um modo claro de fechar.",
        "example": "<dialog id=\"caixa\">\n  <p>Olá!</p>\n  <button onclick=\"caixa.close()\">Fechar</button>\n</dialog>",
        "why": "É mais adequado do que criar modais complexos apenas com div quando a semântica de diálogo é necessária.",
        "result": "O navegador possui uma caixa de diálogo que pode ser aberta e fechada."
      },
      {
        "level": 3,
        "title": "picture, source e imagens responsivas",
        "what": "picture permite escolher fontes de imagem diferentes e source pode definir condições como largura ou tipo de ficheiro.",
        "serve": "Entregar imagens apropriadas a diferentes ecrãs e formatos.",
        "how": "Defina fontes alternativas e mantenha img como fallback com alt.",
        "example": "<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"foto-pequena.jpg\">\n  <img src=\"foto-grande.jpg\" alt=\"Paisagem\">\n</picture>",
        "why": "Pode melhorar desempenho e adaptação visual.",
        "result": "Em ecrãs pequenos, o navegador pode escolher a imagem apropriada."
      },
      {
        "level": 3,
        "title": "Validação HTML",
        "what": "Atributos como required, min, max, minlength, maxlength, pattern, type, step e accept permitem validações básicas no navegador.",
        "serve": "Reduzir entradas inválidas antes do envio.",
        "how": "Use as regras adequadas ao tipo de campo, mas lembre-se de que validação no navegador não substitui validação no servidor.",
        "example": "<input type=\"email\" required>\n<input type=\"number\" min=\"1\" max=\"100\">",
        "why": "Melhora a experiência e evita erros simples.",
        "result": "O navegador impede o envio quando as regras locais não são cumpridas."
      },
      {
        "level": 3,
        "title": "Atributos target, download e rel",
        "what": "target controla onde um link abre, download sugere descarregar um ficheiro e rel descreve a relação do link.",
        "serve": "Controlar navegação e downloads.",
        "how": "Ao usar target=\"_blank\", combine rel=\"noopener\". Use download quando fizer sentido para um ficheiro.",
        "example": "<a href=\"manual.pdf\" download>Baixar manual</a>\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Abrir</a>",
        "why": "Evita comportamentos ambíguos e torna a intenção do link mais clara.",
        "result": "O primeiro link sugere descarregar e o segundo abre em nova aba de forma mais segura."
      },
      {
        "level": 4,
        "title": "Relação entre HTML, CSS e JavaScript",
        "what": "HTML estrutura, CSS apresenta e JavaScript dá comportamento. Os três trabalham juntos, mas têm responsabilidades diferentes.",
        "serve": "Organizar um projeto web de forma lógica.",
        "how": "Primeiro construa a estrutura HTML, depois estilize com CSS e por fim adicione comportamento com JavaScript.",
        "example": "<button id=\"btn\">Contar</button>\n<style>#btn{padding:10px}</style>\n<script>document.querySelector('#btn').onclick=()=>alert('Clicou!');</script>",
        "why": "Separar responsabilidades torna o projeto mais fácil de entender e manter.",
        "result": "O botão tem estrutura, aparência e uma ação definida pelas três tecnologias."
      },
      {
        "level": 4,
        "title": "Organização profissional de ficheiros",
        "what": "Um projeto HTML pode separar index.html, css/style.css, js/app.js, imagens e outros recursos em pastas claras.",
        "serve": "Manter projetos maiores organizados.",
        "how": "Use nomes previsíveis e caminhos consistentes. Um exemplo simples é index.html + css + js + assets.",
        "example": "meu-projeto/\n├─ index.html\n├─ css/\n│  └─ style.css\n├─ js/\n│  └─ app.js\n└─ assets/\n   └─ img/",
        "why": "A organização reduz erros e facilita evolução do projeto.",
        "result": "Os ficheiros ficam separados por responsabilidade e podem crescer sem virar um bloco desorganizado."
      },
      {
        "level": 4,
        "title": "SEO básico no HTML",
        "what": "SEO envolve várias práticas. No HTML, títulos, headings coerentes, links claros, texto útil e meta description podem ajudar a comunicar o conteúdo.",
        "serve": "Dar aos motores de pesquisa uma estrutura mais clara.",
        "how": "Crie title específico, description útil, headings coerentes e conteúdo realmente relevante. Não use palavras-chave de forma artificial.",
        "example": "<title>Curso de HTML para iniciantes | LUZACODE</title>\n<meta name=\"description\" content=\"Aprenda HTML passo a passo no manual do LUZACODE.\">",
        "why": "SEO é mais do que metas; o conteúdo e a experiência também são importantes.",
        "result": "A página apresenta metadados básicos e uma estrutura de conteúdo compreensível."
      },
      {
        "level": 4,
        "title": "Desempenho e carregamento",
        "what": "HTML pode contribuir para desempenho quando evita recursos desnecessários, usa imagens adequadas, carrega scripts de forma correta e não cria estruturas excessivas.",
        "serve": "Fazer a página carregar de forma eficiente.",
        "how": "Use imagens otimizadas, lazy loading quando apropriado, scripts com defer quando possível e uma estrutura HTML simples.",
        "example": "<img src=\"foto.jpg\" alt=\"Paisagem\" loading=\"lazy\">\n<script src=\"app.js\" defer></script>",
        "why": "Uma estrutura simples e recursos bem carregados melhoram a experiência.",
        "result": "Os recursos podem ser carregados de forma mais eficiente sem mudar o conteúdo."
      },
      {
        "level": 4,
        "title": "Projeto HTML completo",
        "what": "Um projeto inicial pode combinar semântica, navegação, conteúdo, imagem, formulário, CSS e JavaScript.",
        "serve": "Ver como as peças aprendidas se juntam num projeto real.",
        "how": "Crie a estrutura do documento, áreas semânticas, estilos externos e um script para a interação.",
        "example": "<!DOCTYPE html>\n<html lang=\"pt\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Meu projeto</title>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n</head>\n<body>\n  <header><h1>Meu projeto</h1></header>\n  <main>\n    <section><h2>Sobre</h2><p>Conteúdo.</p></section>\n    <section><h2>Contacto</h2>\n      <form><label for=\"email\">Email</label><input id=\"email\" type=\"email\"><button>Enviar</button></form>\n    </section>\n  </main>\n  <script src=\"js/app.js\" defer></script>\n</body>\n</html>",
        "why": "É um modelo útil para passar do estudo para projetos próprios.",
        "result": "A página possui estrutura, conteúdo, formulário, CSS e JavaScript preparados para evolução."
      }
    ]
  },
  {
    "id": "css",
    "name": "CSS",
    "intro": "Manual completo de CSS: sintaxe, seletores, layout, responsividade, acessibilidade, organização e técnicas modernas.",
    "items": [
      {
        "level": 1,
        "title": "O que é CSS?",
        "what": "CSS significa Cascading Style Sheets. É a linguagem usada para definir a aparência e a apresentação de documentos HTML.",
        "serve": "Controlar cores, fontes, tamanhos, espaços, bordas, alinhamentos, posicionamento, animações e responsividade.",
        "how": "Uma regra normalmente tem seletor + bloco de declarações. Dentro das chaves, escreva propriedade: valor;.",
        "example": "p { color: blue; font-size: 18px; }",
        "why": "Separa estrutura e apresentação.",
        "result": "Todos os parágrafos ficam azuis e com 18px."
      },
      {
        "level": 1,
        "title": "As três formas de aplicar CSS",
        "what": "CSS pode ser externo, interno ou inline.",
        "serve": "Escolher como organizar os estilos.",
        "how": "Prefira arquivo externo para projetos maiores; use style interno para casos locais e inline apenas quando for realmente necessário.",
        "example": "<link rel=\"stylesheet\" href=\"style.css\">\n<style>p{color:blue}</style>\n<p style=\"color:red\">Texto</p>",
        "why": "A forma externa facilita reutilização e manutenção.",
        "result": "Os três exemplos conseguem aplicar estilos, mas são adequados a situações diferentes."
      },
      {
        "level": 1,
        "title": "Seletores",
        "what": "Seletores dizem ao CSS quais elementos devem receber regras.",
        "serve": "Selecionar tags, classes, IDs, atributos e relações entre elementos.",
        "how": "Use seletor de tag para regras gerais, .classe para grupos e #id apenas quando for necessário identificar algo único.",
        "example": "p { color: #333; }\n.caixa { padding: 20px; }\n#titulo { font-size: 32px; }",
        "why": "É a base para controlar exatamente o que será estilizado.",
        "result": "Cada elemento recebe o estilo correspondente ao seletor que o encontra."
      },
      {
        "level": 1,
        "title": "Classes e IDs",
        "what": "Classe é reutilizável. ID deve ser único no documento.",
        "serve": "Criar estilos e identificações específicas.",
        "how": "No HTML use class=\"nome\" e id=\"nome\". No CSS, classe começa com . e ID com #.",
        "example": ".botao { padding: 10px 16px; }\n#principal { max-width: 900px; }",
        "why": "Ajuda a manter seletores previsíveis.",
        "result": "Vários elementos podem compartilhar .botao e apenas um elemento usar #principal."
      },
      {
        "level": 1,
        "title": "Cascata, especificidade e herança",
        "what": "Quando várias regras combinam com um elemento, o navegador resolve conflitos considerando origem, importância, especificidade e ordem das regras. Muitas propriedades também são herdadas.",
        "serve": "Entender por que uma regra parece não funcionar.",
        "how": "Evite excesso de seletores e !important. Escreva regras simples e verifique no DevTools qual regra venceu.",
        "example": "p { color: blue; }\n.article p { color: green; }",
        "why": "Sem compreender a cascata, fica fácil criar CSS confuso.",
        "result": "O parágrafo recebe a regra com maior prioridade segundo a cascata."
      },
      {
        "level": 1,
        "title": "Cores",
        "what": "color define a cor do texto e propriedades como background-color definem fundos.",
        "serve": "Criar contraste e identidade visual.",
        "how": "Use nomes, hexadecimal, rgb/rgba, hsl/hsla ou outras formas suportadas. Garanta contraste suficiente.",
        "example": "body { color: #222; background-color: #f5f7fb; }",
        "why": "Cor influencia leitura e aparência.",
        "result": "O texto e o fundo assumem as cores definidas."
      },
      {
        "level": 1,
        "title": "Unidades",
        "what": "CSS usa unidades absolutas como px e unidades relativas como %, em, rem, vw, vh e outras.",
        "serve": "Definir tamanhos e espaços com precisão e flexibilidade.",
        "how": "Use rem para tamanhos de texto e espaçamentos relacionados ao documento quando apropriado; use % e unidades de viewport para relações com o contêiner ou ecrã.",
        "example": "h1 { font-size: 2rem; }\n.container { width: 90%; }",
        "why": "Escolher a unidade certa melhora responsividade.",
        "result": "O título cresce com a escala da fonte e o contêiner usa uma largura relativa."
      },
      {
        "level": 1,
        "title": "Tipografia",
        "what": "font-family escolhe fontes; font-size define tamanho; font-weight define peso; line-height controla a altura da linha; letter-spacing ajusta o espaço entre caracteres.",
        "serve": "Tornar texto legível e criar hierarquia visual.",
        "how": "Escolha fontes simples, contraste adequado e line-height confortável.",
        "example": "body {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  line-height: 1.6;\n}",
        "why": "Boa tipografia melhora a leitura mais do que efeitos decorativos.",
        "result": "O texto aparece com fonte e espaçamento definidos."
      },
      {
        "level": 1,
        "title": "Box model: width, height, padding, border e margin",
        "what": "Todo elemento de caixa possui conteúdo, padding, border e margin.",
        "serve": "Controlar dimensões e espaços.",
        "how": "Lembre-se: padding fica dentro da borda; margin fica fora. box-sizing:border-box faz width/height incluírem padding e border.",
        "example": "*, *::before, *::after { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; border: 1px solid #ccc; margin: 20px; }",
        "why": "O box model explica muitos problemas de tamanho e espaçamento.",
        "result": "A largura da caixa fica mais previsível com border-box."
      },
      {
        "level": 1,
        "title": "Margin e padding",
        "what": "margin cria espaço externo e padding cria espaço interno.",
        "serve": "Separar elementos e afastar conteúdo da borda.",
        "how": "Use valores de um a quatro números conforme a necessidade e prefira gap em layouts Flex/Grid para espaçamento entre itens.",
        "example": ".card { margin: 20px; padding: 16px; }",
        "why": "É uma diferença fundamental do CSS.",
        "result": "A caixa fica afastada das outras e o conteúdo fica afastado da borda."
      },
      {
        "level": 1,
        "title": "Bordas e border-radius",
        "what": "border define uma borda; border-radius arredonda cantos.",
        "serve": "Cartões, inputs, botões e caixas.",
        "how": "Defina largura, estilo e cor da borda. Use radius com moderação.",
        "example": ".card { border: 1px solid #ddd; border-radius: 12px; }",
        "why": "Ajuda a criar componentes visuais claros.",
        "result": "A caixa fica com uma borda fina e cantos arredondados."
      },
      {
        "level": 1,
        "title": "Backgrounds",
        "what": "background-color, background-image, background-size, background-position e outras propriedades controlam o fundo.",
        "serve": "Criar fundos simples ou visuais mais elaborados.",
        "how": "Comece com cor e depois acrescente imagem, gradiente ou posição conforme a necessidade.",
        "example": ".hero { background: linear-gradient(135deg, #eef0ff, #fff); }",
        "why": "Fundos podem organizar áreas e destacar conteúdo.",
        "result": "A secção ganha um fundo em gradiente."
      },
      {
        "level": 1,
        "title": "display",
        "what": "display define o comportamento de layout do elemento, com valores como block, inline, inline-block, flex, grid, none e outros.",
        "serve": "Decidir como elementos participam do layout.",
        "how": "Use flex ou grid para layouts modernos; evite usar muitas combinações de posicionamento absoluto para layout geral.",
        "example": ".menu { display: flex; }",
        "why": "É uma das propriedades centrais de layout.",
        "result": "Os elementos passam a usar o modelo de layout escolhido."
      },
      {
        "level": 2,
        "title": "Flexbox",
        "what": "Flexbox organiza itens em uma dimensão, linha ou coluna.",
        "serve": "Menus, botões, cabeçalhos, alinhamentos e grupos de cartões.",
        "how": "Ative display:flex e use flex-direction, gap, justify-content, align-items, flex-wrap e propriedades dos itens quando necessário.",
        "example": ".menu { display:flex; gap:16px; justify-content:center; align-items:center; flex-wrap:wrap; }",
        "why": "Resolve alinhamentos comuns com pouco código.",
        "result": "Os itens ficam alinhados, espaçados e podem quebrar linha."
      },
      {
        "level": 2,
        "title": "Grid",
        "what": "CSS Grid organiza elementos em linhas e colunas.",
        "serve": "Galerias, painéis, dashboards e estruturas bidimensionais.",
        "how": "Use display:grid e defina colunas com grid-template-columns; gap cria espaçamento.",
        "example": ".cards { display:grid; grid-template-columns:repeat(3, 1fr); gap:20px; }",
        "why": "É ideal para layouts em duas dimensões.",
        "result": "Os cartões aparecem distribuídos em três colunas."
      },
      {
        "level": 2,
        "title": "position",
        "what": "position pode ser static, relative, absolute, fixed ou sticky.",
        "serve": "Posicionar elementos de forma específica.",
        "how": "relative cria uma referência; absolute posiciona dentro dessa referência; fixed prende à viewport; sticky acompanha o scroll dentro das condições do contêiner.",
        "example": ".card { position:relative; }\n.badge { position:absolute; top:10px; right:10px; }",
        "why": "Permite posicionamento especial sem usar hacks.",
        "result": "O badge fica preso ao canto do cartão."
      },
      {
        "level": 2,
        "title": "overflow",
        "what": "overflow controla o que acontece quando o conteúdo ultrapassa os limites da caixa.",
        "serve": "Evitar cortes indesejados e criar rolagem quando necessário.",
        "how": "Use visible, hidden, clip, auto ou scroll conforme o comportamento esperado.",
        "example": ".code { overflow:auto; }",
        "why": "É importante para tabelas, código, painéis e conteúdos grandes.",
        "result": "Quando o conteúdo excede a caixa, pode surgir uma área de rolagem."
      },
      {
        "level": 2,
        "title": "box-shadow e text-shadow",
        "what": "Sombras criam profundidade visual em caixas e textos.",
        "serve": "Destacar cartões, botões e elementos importantes.",
        "how": "Use sombras discretas e evite muitas sombras pesadas na mesma página.",
        "example": ".card { box-shadow: 0 12px 35px rgba(0,0,0,.08); }",
        "why": "Profundidade pode ajudar a separar superfícies.",
        "result": "O cartão ganha uma sombra suave ao redor."
      },
      {
        "level": 2,
        "title": "Gradientes",
        "what": "linear-gradient e radial-gradient criam transições entre cores.",
        "serve": "Criar fundos visuais sem imagens externas.",
        "how": "Defina direção ou posição e pelo menos duas cores.",
        "example": ".banner { background: linear-gradient(135deg, #4f46e5, #7c3aed); }",
        "why": "São úteis em hero sections e destaques.",
        "result": "O fundo apresenta uma transição suave entre cores."
      },
      {
        "level": 2,
        "title": "Pseudo-classes",
        "what": "Pseudo-classes como :hover, :focus, :active, :disabled, :checked e :nth-child() descrevem estados ou posições.",
        "serve": "Estilizar elementos conforme interação ou contexto.",
        "how": "Use estados de foco para teclado e não dependa apenas de hover.",
        "example": "button:hover { transform: translateY(-2px); }\nbutton:focus-visible { outline: 3px solid #a5b4fc; }",
        "why": "Melhora interação e acessibilidade.",
        "result": "O botão muda quando o rato passa e recebe destaque ao foco pelo teclado."
      },
      {
        "level": 2,
        "title": "Pseudo-elementos",
        "what": "::before e ::after criam partes decorativas ou auxiliares do conteúdo visual.",
        "serve": "Ícones, marcas, linhas e pequenos detalhes.",
        "how": "Use content em ::before/::after e prefira conteúdo real no HTML quando ele tiver significado.",
        "example": ".titulo::after { content:\"\"; display:block; width:40px; height:3px; background:currentColor; }",
        "why": "Mantém decoração separada do conteúdo real.",
        "result": "Uma pequena linha decorativa aparece abaixo do título."
      },
      {
        "level": 2,
        "title": "Formulários e inputs",
        "what": "Inputs, select, textarea e button podem ser estilizados como qualquer outro elemento.",
        "serve": "Criar formulários consistentes.",
        "how": "Defina padding, border, radius e estados focus. Não remova o foco sem fornecer outro indicador visível.",
        "example": "input, select, textarea { width:100%; padding:10px 12px; border:1px solid #ccc; border-radius:8px; }",
        "why": "Formulários precisam ser claros e utilizáveis.",
        "result": "Os campos ficam uniformes e legíveis."
      },
      {
        "level": 2,
        "title": "Transitions",
        "what": "transition cria mudanças suaves entre estados.",
        "serve": "Suavizar hover, focus e pequenas mudanças.",
        "how": "Defina propriedades, duration e timing-function. Evite transições excessivas.",
        "example": "button { transition: transform .2s ease, background-color .2s ease; }",
        "why": "Interações discretas ficam mais naturais.",
        "result": "Mudanças visuais acontecem de forma suave."
      },
      {
        "level": 2,
        "title": "Transform",
        "what": "transform permite translate, scale, rotate e outras transformações.",
        "serve": "Movimentar ou ampliar elementos sem alterar o fluxo normal.",
        "how": "Use transform em efeitos pequenos e combine com transition quando necessário.",
        "example": ".card:hover { transform: translateY(-4px); }",
        "why": "É mais eficiente para muitas animações visuais do que alterar várias propriedades de layout.",
        "result": "O cartão desloca-se ligeiramente para cima no hover."
      },
      {
        "level": 2,
        "title": "Animações com @keyframes",
        "what": "@keyframes define etapas de uma animação e animation configura a execução.",
        "serve": "Criar movimentos repetitivos ou sequências visuais.",
        "how": "Defina from/to ou percentagens e associe a animation-name, duration, timing e iteration-count.",
        "example": "@keyframes aparecer { from { opacity:0; } to { opacity:1; } }\n.box { animation: aparecer .5s ease; }",
        "why": "Permite movimentos mais complexos que uma simples transition.",
        "result": "A caixa aparece gradualmente."
      },
      {
        "level": 2,
        "title": "Media queries",
        "what": "@media muda estilos de acordo com condições como largura do ecrã.",
        "serve": "Criar páginas responsivas.",
        "how": "Comece pelo layout base e acrescente ajustes para ecrãs menores ou maiores. Evite excesso de breakpoints.",
        "example": ".cards { grid-template-columns:repeat(3,1fr); }\n@media (max-width:700px) { .cards { grid-template-columns:1fr; } }",
        "why": "Permite que o mesmo site se adapte a vários dispositivos.",
        "result": "Em ecrãs pequenos, os cartões passam para uma coluna."
      },
      {
        "level": 3,
        "title": "Variáveis CSS",
        "what": "Custom properties começam com -- e podem ser lidas com var().",
        "serve": "Guardar cores, espaçamentos, tamanhos e valores reutilizáveis.",
        "how": "Defina variáveis em :root ou num contêiner e use var(--nome).",
        "example": ":root { --primary:#4f46e5; --space:16px; }\n.button { background:var(--primary); padding:var(--space); }",
        "why": "Reduz repetição e facilita mudanças globais.",
        "result": "Mudar --primary altera todos os componentes que dependem dela."
      },
      {
        "level": 3,
        "title": "calc(), min(), max() e clamp()",
        "what": "Funções CSS calculam ou limitam valores.",
        "serve": "Criar tamanhos flexíveis e responsivos.",
        "how": "Use calc para combinações, min/max para limites e clamp para valores com mínimo, ideal e máximo.",
        "example": "h1 { font-size:clamp(2rem,5vw,4rem); }",
        "why": "A interface pode crescer e diminuir sem quebrar.",
        "result": "O título adapta-se ao espaço mantendo limites."
      },
      {
        "level": 3,
        "title": "Aspect ratio e object-fit",
        "what": "aspect-ratio define uma proporção de caixa; object-fit controla como imagens e vídeos ocupam essa caixa.",
        "serve": "Criar miniaturas e media com proporções consistentes.",
        "how": "Combine aspect-ratio com object-fit:cover ou contain conforme o resultado desejado.",
        "example": ".card img { width:100%; aspect-ratio:16/9; object-fit:cover; }",
        "why": "Evita dimensões imprevisíveis em galerias.",
        "result": "Todas as miniaturas mantêm a mesma proporção."
      },
      {
        "level": 3,
        "title": "z-index e empilhamento",
        "what": "z-index controla a ordem de sobreposição em contextos de empilhamento apropriados.",
        "serve": "Gerir menus, modais, badges e elementos sobrepostos.",
        "how": "Use position ou outros contextos que estabeleçam stacking context quando necessário e evite números gigantes sem organização.",
        "example": ".modal { position:fixed; z-index:1000; }",
        "why": "Ajuda a controlar sobreposições complexas.",
        "result": "O modal aparece acima dos restantes elementos."
      },
      {
        "level": 3,
        "title": "Seletores :is(), :where() e :has()",
        "what": ":is() agrupa seletores; :where() agrupa sem adicionar especificidade; :has() seleciona um elemento com base nos seus descendentes ou relação.",
        "serve": "Escrever seletores mais expressivos quando o suporte do navegador for adequado ao projeto.",
        "how": "Use para reduzir repetição e manter CSS mais legível. Verifique compatibilidade do público do projeto.",
        "example": "nav :is(a, button) { font-weight:700; }\n.card:has(img) { padding-top:0; }",
        "why": "Podem reduzir seletores repetidos.",
        "result": "As regras aplicam-se às relações definidas sem duplicar código."
      },
      {
        "level": 3,
        "title": "Container queries",
        "what": "@container permite alterar estilos com base no tamanho do próprio contêiner, e não apenas na viewport.",
        "serve": "Criar componentes que se adaptam ao espaço em que são colocados.",
        "how": "Defina container-type no contêiner e depois escreva @container com as condições.",
        "example": ".card-grid { container-type:inline-size; }\n@container (max-width:500px) { .card { grid-template-columns:1fr; } }",
        "why": "É útil para componentes reutilizáveis em diferentes áreas.",
        "result": "O cartão pode mudar de layout conforme a largura do seu contêiner."
      },
      {
        "level": 3,
        "title": "Subgrid",
        "what": "subgrid permite que uma grelha filha use as linhas ou colunas do grid do pai.",
        "serve": "Alinhar conteúdos de vários cartões ou secções com uma mesma grelha.",
        "how": "Defina display:grid no pai e use grid-template-columns:subgrid ou grid-template-rows:subgrid no filho quando apropriado.",
        "example": ".cards { display:grid; grid-template-columns:repeat(3,1fr); }\n.card { display:grid; grid-template-rows:subgrid; grid-row:span 3; }",
        "why": "Facilita alinhamento consistente em componentes repetidos.",
        "result": "Elementos internos de cartões podem alinhar-se pelas mesmas linhas do grid."
      },
      {
        "level": 3,
        "title": "Dark mode e prefers-color-scheme",
        "what": "CSS pode reagir à preferência de tema do sistema com prefers-color-scheme.",
        "serve": "Criar tema claro/escuro adaptável.",
        "how": "Defina variáveis para cores e altere-as numa media query. Também pode combinar isso com um seletor de classe para controlo manual.",
        "example": ":root { --bg:#fff; --text:#111; }\n@media (prefers-color-scheme:dark) { :root { --bg:#111; --text:#eee; } }",
        "why": "Melhora conforto e consistência com o sistema do utilizador.",
        "result": "A página pode assumir automaticamente as cores do tema preferido."
      },
      {
        "level": 3,
        "title": "Acessibilidade no CSS",
        "what": "CSS deve manter contraste, foco visível, tamanho de texto adequado e suporte a diferentes preferências.",
        "serve": "Garantir que o visual não cria barreiras desnecessárias.",
        "how": "Não remova outlines sem substituição, use focus-visible, respeite prefers-reduced-motion e mantenha contraste suficiente.",
        "example": "@media (prefers-reduced-motion:reduce) { * { animation-duration:.01ms !important; transition-duration:.01ms !important; } }",
        "why": "Uma interface bonita também precisa ser utilizável.",
        "result": "Utilizadores que preferem menos movimento recebem uma experiência mais confortável."
      },
      {
        "level": 4,
        "title": "Arquitetura e nomes",
        "what": "Projetos maiores beneficiam de nomes de classes previsíveis, componentes reutilizáveis e separação por áreas.",
        "serve": "Evitar CSS difícil de manter.",
        "how": "Escolha uma convenção de nomes e mantenha componentes isolados, evitando seletores profundos demais.",
        "example": ".card {}\n.card__title {}\n.card--featured {}",
        "why": "Consistência reduz conflitos e tempo de manutenção.",
        "result": "Os componentes podem ser encontrados e alterados com facilidade."
      },
      {
        "level": 4,
        "title": "Reset e box-sizing",
        "what": "Browsers têm estilos padrão diferentes para alguns elementos. Um pequeno reset pode normalizar comportamentos comuns.",
        "serve": "Criar uma base previsível.",
        "how": "Use apenas resets necessários e configure box-sizing logo no início.",
        "example": "*, *::before, *::after { box-sizing:border-box; }\nbody { margin:0; }",
        "why": "Reduz surpresas causadas por margens e dimensões padrão.",
        "result": "As caixas passam a usar um modelo de dimensionamento consistente."
      },
      {
        "level": 4,
        "title": "CSS responsivo profissional",
        "what": "Responsividade é mais do que trocar três colunas por uma; envolve tipografia, espaços, navegação, imagens e componentes.",
        "serve": "Fazer um projeto funcionar em diferentes tamanhos de ecrã.",
        "how": "Pense em conteúdo primeiro, use unidades flexíveis, grid/flex, imagens responsivas e breakpoints apenas quando o layout realmente precisar.",
        "example": ".layout { display:grid; grid-template-columns:minmax(0,2fr) minmax(220px,1fr); gap:24px; }\n@media (max-width:800px) { .layout { grid-template-columns:1fr; } }",
        "why": "Evita sites que funcionam apenas num único tamanho de ecrã.",
        "result": "O layout adapta-se sem exigir uma versão separada do site."
      },
      {
        "level": 4,
        "title": "Organização de ficheiros CSS",
        "what": "Um projeto pode separar base, componentes, layout e utilidades, dependendo do tamanho.",
        "serve": "Manter arquivos legíveis e fáceis de localizar.",
        "how": "Para projetos simples, um style.css bem organizado basta. Em projetos maiores, separe módulos de forma lógica e mantenha uma ordem consistente.",
        "example": "css/\n├─ base.css\n├─ layout.css\n├─ components.css\n└─ utilities.css",
        "why": "A organização deve acompanhar a complexidade real do projeto.",
        "result": "Cada parte do estilo pode ser encontrada sem procurar num arquivo gigante."
      },
      {
        "level": 4,
        "title": "Debug com DevTools",
        "what": "As ferramentas do navegador permitem inspecionar elementos, ver regras aplicadas, medir caixas e testar valores.",
        "serve": "Encontrar erros e entender por que um estilo não funciona.",
        "how": "Abra Inspecionar, veja Styles, Computed, Box Model e dimensões. Desative propriedades uma por uma para descobrir conflitos.",
        "example": "/\\* use o DevTools para descobrir por que isto não aparece \\*/\n.caixa { display:none; }",
        "why": "Saber depurar é mais importante do que decorar centenas de propriedades.",
        "result": "Você consegue identificar a regra responsável pelo comportamento observado."
      },
      {
        "level": 4,
        "title": "Performance e manutenção",
        "what": "CSS em excesso pode aumentar complexidade e dificultar manutenção.",
        "serve": "Manter páginas rápidas e organizadas.",
        "how": "Remova regras não usadas, evite duplicação, reutilize variáveis e componentes e carregue apenas o CSS necessário.",
        "example": ":root { --primary:#4f46e5; }\n.button { background:var(--primary); }",
        "why": "Código menor e organizado é mais fácil de manter.",
        "result": "O mesmo valor visual pode ser reutilizado sem repetir muitas declarações."
      },
      {
        "level": 4,
        "title": "Projeto CSS completo",
        "what": "Um bom projeto usa variáveis, layout, componentes, responsividade, estados e acessibilidade.",
        "serve": "Juntar os conceitos num exemplo real.",
        "how": "Comece pelo layout base, use variáveis, crie componentes, trate hover/focus e depois adapte com media queries.",
        "example": ":root { --primary:#4f46e5; --bg:#f5f7fb; --text:#172033; }\nbody { margin:0; background:var(--bg); color:var(--text); }\n.cards { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }\n@media (max-width:700px) { .cards { grid-template-columns:1fr; } }",
        "why": "Mostra como propriedades isoladas se transformam numa interface coerente.",
        "result": "A página usa cores consistentes, cartões organizados e adaptação para ecrãs pequenos."
      }
    ]
  },
  {
    "id": "javascript",
    "name": "JavaScript",
    "intro": "Manual completo de JavaScript: fundamentos, DOM, eventos, dados, assíncrono, APIs, módulos e conceitos avançados.",
    "items": [
      {
        "level": 1,
        "title": "O que é JavaScript?",
        "what": "JavaScript é uma linguagem de programação usada no navegador e também fora dele em ambientes como Node.js.",
        "serve": "Criar lógica, interatividade, cálculos, validações, manipulação da página e comunicação com serviços.",
        "how": "No navegador, pode ser incluído com script src ou um bloco script. No LUZACODE, os exemplos de navegador podem ser executados no editor.",
        "example": "console.log(\"Olá, LUZACODE!\");",
        "why": "Dá comportamento ao conteúdo estruturado por HTML.",
        "result": "A mensagem aparece no console."
      },
      {
        "level": 1,
        "title": "Como incluir JavaScript",
        "what": "JavaScript pode ser escrito num bloco script ou em arquivo externo.",
        "serve": "Ligar a lógica à página.",
        "how": "Para projetos maiores, use arquivo externo e considere defer.",
        "example": "<script src=\"app.js\" defer></script>",
        "why": "Separar JavaScript do HTML facilita manutenção.",
        "result": "O navegador carrega app.js e executa o código no momento apropriado."
      },
      {
        "level": 1,
        "title": "Comentários",
        "what": "Comentários podem ser escritos com // para uma linha e /* */ para múltiplas linhas.",
        "serve": "Documentar o raciocínio sem executar aquele texto.",
        "how": "Use comentários para explicar decisões e partes importantes, não para repetir o que o código já diz claramente.",
        "example": "// mostra o nome\nconsole.log(nome);",
        "why": "Código bem comentado ajuda sem ficar poluído.",
        "result": "O comentário é ignorado e apenas o console.log é executado."
      },
      {
        "level": 1,
        "title": "Variáveis: let e const",
        "what": "Variáveis guardam valores. const não deve ser reatribuída; let pode receber outro valor.",
        "serve": "Guardar dados usados pelo programa.",
        "how": "Prefira const por padrão e use let quando a variável realmente precisar mudar. var é antigo e tem regras de escopo diferentes.",
        "example": "const nome = \"Maria\";\nlet idade = 20;\nidade = 21;",
        "why": "Reduz alterações acidentais e deixa a intenção do código mais clara.",
        "result": "nome permanece igual e idade recebe um novo valor."
      },
      {
        "level": 1,
        "title": "Tipos de dados",
        "what": "JavaScript possui tipos primitivos como string, number, bigint, boolean, undefined, null e symbol, além de objetos.",
        "serve": "Representar diferentes tipos de informação.",
        "how": "Use typeof para observar o tipo em muitos casos e lembre-se de que arrays e funções são objetos sob typeof.",
        "example": "const nome = \"Ana\";\nconst idade = 25;\nconst ativo = true;\nconsole.log(typeof nome);",
        "why": "Conhecer os tipos ajuda a prever como operações vão funcionar.",
        "result": "O console mostra o tipo da variável nome."
      },
      {
        "level": 1,
        "title": "Conversão de tipos",
        "what": "Valores podem ser convertidos para string, number ou boolean conforme a necessidade.",
        "serve": "Trabalhar com dados vindos de inputs, APIs e outras fontes.",
        "how": "Use Number(), String(), Boolean() e métodos apropriados. Evite depender de conversões implícitas difíceis de ler.",
        "example": "const texto = \"42\";\nconst numero = Number(texto);\nconsole.log(numero + 8);",
        "why": "Evita resultados inesperados.",
        "result": "O texto \"42\" é convertido para o número 42 e o resultado da soma é 50."
      },
      {
        "level": 1,
        "title": "Operadores matemáticos",
        "what": "+, -, *, /, %, ** e outros operadores realizam cálculos.",
        "serve": "Somar, subtrair, multiplicar, dividir e calcular restos ou potências.",
        "how": "Use parênteses quando quiser deixar a ordem de avaliação explícita.",
        "example": "const total = (10 + 5) * 2;\nconst resto = 17 % 3;",
        "why": "São a base de muitos cálculos.",
        "result": "total vale 30 e resto vale 2."
      },
      {
        "level": 1,
        "title": "Comparação",
        "what": "== e != fazem comparação com conversão; === e !== comparam sem conversão de tipo.",
        "serve": "Verificar se valores correspondem.",
        "how": "Prefira === e !== na maioria dos códigos para reduzir surpresas de conversão.",
        "example": "console.log(5 === 5);\nconsole.log(\"5\" === 5);",
        "why": "Comparações precisas ajudam a evitar bugs.",
        "result": "O primeiro resultado é true e o segundo false."
      },
      {
        "level": 1,
        "title": "Operadores lógicos",
        "what": "&& representa E, || representa OU e ! inverte um valor booleano.",
        "serve": "Combinar condições.",
        "how": "Agrupe condições com parênteses quando a lógica ficar difícil de ler.",
        "example": "const podeEntrar = idade >= 18 && ativo;",
        "why": "Permitem expressar regras mais complexas.",
        "result": "podeEntrar será true apenas quando as duas condições forem verdadeiras."
      },
      {
        "level": 1,
        "title": "if, else e else if",
        "what": "Estruturas condicionais executam blocos diferentes conforme o resultado de expressões.",
        "serve": "Tomar decisões no programa.",
        "how": "Escreva condições simples e cubra explicitamente os casos importantes.",
        "example": "if (idade >= 18) {\n  console.log(\"Maior\");\n} else {\n  console.log(\"Menor\");\n}",
        "why": "Grande parte da lógica de aplicações depende de decisões.",
        "result": "A mensagem muda conforme a idade."
      },
      {
        "level": 1,
        "title": "switch",
        "what": "switch compara uma expressão com vários case e pode ter default.",
        "serve": "Lidar com várias opções de forma clara quando existe um mesmo valor comparado.",
        "how": "Use break para não continuar automaticamente nos próximos casos, salvo quando o comportamento de fall-through for intencional.",
        "example": "switch (linguagem) {\n  case \"html\": console.log(\"Estrutura\"); break;\n  case \"css\": console.log(\"Estilo\"); break;\n  default: console.log(\"Outra\");\n}",
        "why": "Pode deixar determinadas decisões mais legíveis.",
        "result": "A mensagem depende do valor de linguagem."
      },
      {
        "level": 1,
        "title": "for, while e do...while",
        "what": "Loops repetem código enquanto uma condição ou sequência determinar.",
        "serve": "Processar vários valores ou repetir tarefas.",
        "how": "Use for quando controla claramente contador; while quando a condição é central; do...while quando precisa executar pelo menos uma vez.",
        "example": "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}",
        "why": "Automatiza tarefas repetitivas.",
        "result": "O console mostra 0, 1, 2, 3 e 4."
      },
      {
        "level": 1,
        "title": "break e continue",
        "what": "break termina o loop atual; continue pula para a próxima iteração.",
        "serve": "Controlar repetições.",
        "how": "Use com moderação para não esconder a lógica do loop.",
        "example": "for (let i = 0; i < 10; i++) {\n  if (i === 5) break;\n  console.log(i);\n}",
        "why": "Permite interromper ou ignorar casos específicos.",
        "result": "O loop termina quando i chega a 5."
      },
      {
        "level": 1,
        "title": "Funções",
        "what": "Funções agrupam instruções e podem receber parâmetros e devolver valores.",
        "serve": "Reutilizar lógica e organizar programas.",
        "how": "Dê nomes claros e faça cada função ter uma responsabilidade compreensível.",
        "example": "function somar(a, b) {\n  return a + b;\n}\nconsole.log(somar(2, 3));",
        "why": "Evita repetição e melhora organização.",
        "result": "A função retorna 5."
      },
      {
        "level": 1,
        "title": "Arrow functions",
        "what": "Arrow functions oferecem uma sintaxe curta para funções e possuem regras de this diferentes das funções tradicionais.",
        "serve": "Criar funções pequenas e callbacks.",
        "how": "Use const nome = (args) => expressão; quando isso tornar o código mais claro.",
        "example": "const dobro = numero => numero * 2;\nconsole.log(dobro(5));",
        "why": "São muito comuns em JavaScript moderno.",
        "result": "dobro(5) retorna 10."
      },
      {
        "level": 1,
        "title": "Escopo",
        "what": "Escopo define onde uma variável pode ser acessada. let e const respeitam escopo de bloco; var tem comportamento de função.",
        "serve": "Controlar o alcance de dados.",
        "how": "Mantenha variáveis o mais perto possível de onde são usadas.",
        "example": "if (true) {\n  const mensagem = \"Olá\";\n}\n// mensagem não existe aqui fora",
        "why": "Escopos claros reduzem colisões de nomes e bugs.",
        "result": "A variável fica disponível apenas no bloco onde foi declarada."
      },
      {
        "level": 2,
        "title": "Arrays",
        "what": "Arrays armazenam uma coleção ordenada de valores.",
        "serve": "Trabalhar com listas de dados.",
        "how": "Crie com [] e acesse por índice. O primeiro índice é 0.",
        "example": "const frutas = [\"maçã\", \"banana\", \"laranja\"];\nconsole.log(frutas[0]);",
        "why": "São essenciais para dados repetidos.",
        "result": "O primeiro item é mostrado: maçã."
      },
      {
        "level": 2,
        "title": "Métodos de arrays",
        "what": "Métodos como push, pop, shift, unshift, slice, splice, map, filter, find, some, every, reduce e sort ajudam a manipular listas.",
        "serve": "Transformar, filtrar, pesquisar e agregar dados.",
        "how": "Escolha o método pela intenção. map transforma; filter seleciona; find encontra; reduce acumula.",
        "example": "const numeros = [1,2,3,4];\nconst dobrados = numeros.map(n => n * 2);\nconst pares = numeros.filter(n => n % 2 === 0);",
        "why": "Métodos expressivos tornam a lógica mais clara.",
        "result": "dobrados vale [2,4,6,8] e pares vale [2,4]."
      },
      {
        "level": 2,
        "title": "Strings",
        "what": "Strings representam texto e possuem métodos como includes, startsWith, endsWith, slice, trim, replace e split.",
        "serve": "Pesquisar, limpar e transformar texto.",
        "how": "Use template literals com crases quando precisar inserir variáveis no texto.",
        "example": "const nome = \"Ana\";\nconst mensagem = `Olá, ${nome}!`;\nconsole.log(mensagem);",
        "why": "Manipulação de texto aparece em quase todas as aplicações.",
        "result": "O console mostra Olá, Ana!."
      },
      {
        "level": 2,
        "title": "Objetos",
        "what": "Objetos agrupam propriedades e métodos relacionados.",
        "serve": "Representar entidades e estruturas com campos nomeados.",
        "how": "Use chaves {} e acesse com ponto ou colchetes.",
        "example": "const pessoa = { nome: \"Ana\", idade: 25 };\nconsole.log(pessoa.nome);",
        "why": "Permitem modelar dados de forma legível.",
        "result": "O nome Ana é lido da propriedade nome."
      },
      {
        "level": 2,
        "title": "Destructuring",
        "what": "Destructuring extrai valores de arrays ou propriedades de objetos para variáveis.",
        "serve": "Evitar código repetitivo ao trabalhar com estruturas.",
        "how": "Use const {nome} = pessoa ou const [primeiro] = lista.",
        "example": "const pessoa = { nome: \"Ana\", idade: 25 };\nconst { nome, idade } = pessoa;",
        "why": "Deixa funções e manipulação de dados mais claros.",
        "result": "nome e idade passam a ser variáveis disponíveis separadamente."
      },
      {
        "level": 2,
        "title": "Spread e rest",
        "what": "... pode expandir valores (spread) ou reunir valores (rest), dependendo do contexto.",
        "serve": "Copiar e combinar arrays/objetos e receber vários argumentos.",
        "how": "Use [...lista] para cópia superficial e {...obj} para combinar objetos. Em parâmetros, ...args reúne argumentos.",
        "example": "const a = [1,2];\nconst b = [...a,3];\nconst pessoa2 = {...pessoa, ativo:true};",
        "why": "É muito usado em código moderno sem mutar estruturas originais diretamente.",
        "result": "b vale [1,2,3] e pessoa2 contém uma nova propriedade ativo."
      },
      {
        "level": 2,
        "title": "DOM",
        "what": "DOM é a representação em objetos do documento HTML que JavaScript pode consultar e modificar.",
        "serve": "Alterar textos, atributos, classes, elementos e estrutura da página.",
        "how": "Use APIs como querySelector, textContent, classList e createElement.",
        "example": "const titulo = document.querySelector('h1');\ntitulo.textContent = 'Novo título';",
        "why": "Transforma páginas estáticas em interfaces interativas.",
        "result": "O título da página muda para Novo título."
      },
      {
        "level": 2,
        "title": "Selecionar elementos",
        "what": "querySelector retorna o primeiro elemento que combina; querySelectorAll retorna todos os que combinam.",
        "serve": "Encontrar elementos no DOM.",
        "how": "Use seletores CSS válidos e verifique se o elemento existe antes de usar propriedades quando necessário.",
        "example": "const botao = document.querySelector('#salvar');\nconst itens = document.querySelectorAll('.item');",
        "why": "É a porta de entrada para muitas manipulações.",
        "result": "botao referencia um elemento e itens representa todos os elementos com class item."
      },
      {
        "level": 2,
        "title": "textContent e innerHTML",
        "what": "textContent trabalha com texto. innerHTML interpreta e insere marcação HTML.",
        "serve": "Atualizar conteúdo.",
        "how": "Prefira textContent para texto vindo do utilizador. Use innerHTML apenas quando precisar inserir HTML confiável e controlado.",
        "example": "titulo.textContent = 'Olá';",
        "why": "Ajuda a evitar injeção de HTML quando o conteúdo é externo.",
        "result": "O texto é alterado sem interpretar tags inseridas como conteúdo."
      },
      {
        "level": 2,
        "title": "Atributos e classes",
        "what": "setAttribute, getAttribute e classList permitem controlar atributos e classes.",
        "serve": "Alterar estado visual e propriedades dos elementos.",
        "how": "Use classList.add, remove, toggle e contains para classes.",
        "example": "const menu = document.querySelector('.menu');\nmenu.classList.toggle('aberto');",
        "why": "Mantém o CSS responsável pela aparência enquanto JS altera o estado.",
        "result": "A classe aberto é adicionada ou removida conforme o estado."
      },
      {
        "level": 2,
        "title": "Criar elementos",
        "what": "createElement cria um novo elemento e append, appendChild e métodos relacionados inserem-no no DOM.",
        "serve": "Construir listas e interfaces dinamicamente.",
        "how": "Crie, preencha propriedades e depois anexe ao contêiner correto.",
        "example": "const li = document.createElement('li');\nli.textContent = 'Novo item';\ndocument.querySelector('ul').append(li);",
        "why": "É a base para componentes criados dinamicamente.",
        "result": "Um novo item aparece na lista."
      },
      {
        "level": 2,
        "title": "Eventos",
        "what": "addEventListener liga uma função a eventos como click, input, submit, change, keydown e muitos outros.",
        "serve": "Responder às ações do utilizador.",
        "how": "Escolha o evento adequado e remova listeners quando uma arquitetura exigir esse controlo.",
        "example": "document.querySelector('button').addEventListener('click', () => {\n  alert('Clicou!');\n});",
        "why": "Sem eventos, muitas interfaces não reagem ao utilizador.",
        "result": "Ao clicar, o alerta é mostrado."
      },
      {
        "level": 2,
        "title": "Formulários e validação",
        "what": "JavaScript pode ler valores de campos, impedir envio inválido e mostrar mensagens ao utilizador.",
        "serve": "Criar formulários interativos.",
        "how": "Use submit no form, preventDefault quando necessário e valide os valores antes de continuar.",
        "example": "form.addEventListener('submit', event => {\n  event.preventDefault();\n  if (!email.value.trim()) alert('Preencha o email.');\n});",
        "why": "A validação melhora a experiência, mas no servidor também deve existir validação adequada.",
        "result": "O formulário não continua quando a regra definida falha."
      },
      {
        "level": 3,
        "title": "Date",
        "what": "Date representa datas e horas e oferece métodos para leitura e manipulação.",
        "serve": "Calendários, prazos, tempos e registos.",
        "how": "Use métodos Date e formatação apropriada ao fuso e à finalidade. Para projetos complexos de datas, avalie APIs e bibliotecas adequadas ao caso.",
        "example": "const agora = new Date();\nconsole.log(agora.getFullYear());",
        "why": "Datas têm detalhes de fuso e formatação que merecem atenção.",
        "result": "O ano atual é obtido a partir do objeto Date."
      },
      {
        "level": 3,
        "title": "Math",
        "what": "Math fornece funções e constantes matemáticas.",
        "serve": "Arredondar, gerar aleatórios e calcular valores.",
        "how": "Use métodos como Math.round, floor, ceil, max, min, abs e random.",
        "example": "const numero = Math.floor(Math.random() * 10) + 1;\nconsole.log(numero);",
        "why": "É útil em jogos, sorteios e cálculos.",
        "result": "numero recebe um inteiro entre 1 e 10."
      },
      {
        "level": 3,
        "title": "JSON",
        "what": "JSON é um formato de texto muito usado para trocar dados estruturados.",
        "serve": "Guardar ou comunicar dados entre aplicações.",
        "how": "Use JSON.stringify para converter para texto e JSON.parse para voltar a objeto.",
        "example": "const obj = { nome: 'Ana' };\nconst texto = JSON.stringify(obj);\nconst novoObj = JSON.parse(texto);",
        "why": "É comum em APIs e armazenamento.",
        "result": "novoObj volta a ser um objeto com a propriedade nome."
      },
      {
        "level": 3,
        "title": "localStorage e sessionStorage",
        "what": "Storage permite guardar pequenas quantidades de dados no navegador. localStorage persiste; sessionStorage dura a sessão da aba.",
        "serve": "Guardar preferências e dados simples do lado do cliente.",
        "how": "Use setItem, getItem e removeItem. Converta objetos com JSON quando necessário.",
        "example": "localStorage.setItem('tema', 'escuro');\nconst tema = localStorage.getItem('tema');",
        "why": "Permite persistência simples sem servidor.",
        "result": "O tema continua disponível depois de recarregar a página quando localStorage é usado."
      },
      {
        "level": 3,
        "title": "Erros e try/catch",
        "what": "try executa código que pode falhar; catch recebe o erro; finally executa no final. throw permite criar um erro intencional.",
        "serve": "Lidar com situações inesperadas sem deixar a interface quebrar silenciosamente.",
        "how": "Capture erros que realmente consegue tratar e registe informação útil para depuração.",
        "example": "try {\n  throw new Error('Algo aconteceu');\n} catch (erro) {\n  console.log(erro.message);\n}",
        "why": "Tratamento de erros faz parte de aplicações confiáveis.",
        "result": "A mensagem do erro é mostrada no console em vez de interromper sem explicação."
      },
      {
        "level": 3,
        "title": "Promises",
        "what": "Promise representa uma operação que pode terminar no futuro com sucesso ou erro.",
        "serve": "Trabalhar com operações assíncronas.",
        "how": "Use then/catch/finally ou async/await.",
        "example": "fetch('/dados.json')\n  .then(res => res.json())\n  .then(dados => console.log(dados))\n  .catch(erro => console.error(erro));",
        "why": "É fundamental para APIs e tarefas assíncronas.",
        "result": "Quando a resposta chega, os dados podem ser processados; em erro, catch é chamado."
      },
      {
        "level": 3,
        "title": "async e await",
        "what": "async marca uma função que devolve Promise. await pausa a continuação daquela função assíncrona até a Promise resolver ou rejeitar.",
        "serve": "Escrever código assíncrono de forma mais legível.",
        "how": "Use try/catch em volta de await quando precisar tratar erros.",
        "example": "async function carregar() {\n  try {\n    const res = await fetch('/dados.json');\n    const dados = await res.json();\n    console.log(dados);\n  } catch (erro) {\n    console.error(erro);\n  }\n}",
        "why": "Facilita leitura de fluxos assíncronos.",
        "result": "A função espera a resposta e depois usa os dados."
      },
      {
        "level": 3,
        "title": "fetch e APIs HTTP",
        "what": "fetch envia ou recebe requisições HTTP. APIs permitem que o front-end converse com serviços externos ou um backend.",
        "serve": "Carregar dados, enviar formulários e integrar serviços.",
        "how": "Faça fetch, verifique response.ok quando apropriado, converta JSON e trate erros de rede e de aplicação.",
        "example": "const resposta = await fetch('/api/utilizadores');\nif (!resposta.ok) throw new Error('Falha na API');\nconst dados = await resposta.json();",
        "why": "Integração com APIs é uma parte central de aplicações modernas.",
        "result": "dados contém o JSON devolvido pela API quando a resposta é bem-sucedida."
      },
      {
        "level": 3,
        "title": "Módulos: import e export",
        "what": "Módulos permitem separar código em ficheiros e exportar/importar valores.",
        "serve": "Organizar aplicações maiores.",
        "how": "Use export para disponibilizar valores e import para consumi-los. No navegador, use type=\"module\".",
        "example": "// math.js\nexport function somar(a,b){ return a+b; }\n\n// app.js\nimport { somar } from './math.js';\nconsole.log(somar(2,3));",
        "why": "Evita um arquivo gigante e organiza responsabilidades.",
        "result": "app.js usa a função somar exportada por math.js."
      },
      {
        "level": 3,
        "title": "RegExp",
        "what": "Expressões regulares descrevem padrões de texto.",
        "serve": "Validar, encontrar, separar e substituir trechos de texto.",
        "how": "Crie padrões com /.../ e use métodos como test, match, replace e split conforme o caso.",
        "example": "const padrao = /^\\d{4}-\\d{2}-\\d{2}$/;\nconsole.log(padrao.test('2026-09-23'));",
        "why": "São poderosas, mas padrões demasiado complexos podem ficar difíceis de manter.",
        "result": "test retorna true para uma data no formato esperado."
      },
      {
        "level": 3,
        "title": "Map e Set",
        "what": "Map guarda pares chave-valor e Set guarda valores únicos.",
        "serve": "Modelar coleções quando Object e Array não são a melhor opção.",
        "how": "Use set/get/has em Map e add/has/delete em Set.",
        "example": "const ids = new Set([1,2,2,3]);\nconsole.log([...ids]);",
        "why": "Resolvem casos de unicidade e chaves variadas de forma clara.",
        "result": "O Set contém apenas 1, 2 e 3."
      },
      {
        "level": 3,
        "title": "Optional chaining e nullish coalescing",
        "what": "?. permite acesso seguro quando algo pode ser null ou undefined; ?? fornece um valor padrão apenas nesses casos.",
        "serve": "Evitar erros ao aceder a propriedades opcionais.",
        "how": "Use ?. quando a cadeia pode não existir e ?? quando quiser preservar valores como 0 ou string vazia.",
        "example": "const nome = usuario?.perfil?.nome ?? 'Sem nome';",
        "why": "Deixa acesso opcional mais simples.",
        "result": "nome recebe o valor real quando existir ou 'Sem nome' quando não existir."
      },
      {
        "level": 4,
        "title": "Classes e orientação a objetos",
        "what": "Classes são uma forma de criar objetos com propriedades e métodos e podem usar herança.",
        "serve": "Modelar entidades e comportamentos relacionados.",
        "how": "Use class, constructor e métodos quando esse modelo realmente deixar a aplicação mais clara.",
        "example": "class Pessoa {\n  constructor(nome) { this.nome = nome; }\n  apresentar() { return `Olá, ${this.nome}`; }\n}\nconst p = new Pessoa('Ana');\nconsole.log(p.apresentar());",
        "why": "É útil em modelos complexos, embora não seja obrigatório para todo projeto.",
        "result": "O método retorna uma saudação com o nome da pessoa."
      },
      {
        "level": 4,
        "title": "Campos privados",
        "what": "Campos privados usam # e só podem ser acedidos dentro da classe.",
        "serve": "Encapsular estado interno.",
        "how": "Declare #campo e aceda a ele apenas dentro dos métodos da classe.",
        "example": "class Conta {\n  #saldo = 0;\n  depositar(valor) { this.#saldo += valor; }\n  consultar() { return this.#saldo; }\n}",
        "why": "Ajuda a proteger detalhes internos de uma classe.",
        "result": "O saldo não pode ser lido diretamente fora da classe; deve passar pelos métodos definidos."
      },
      {
        "level": 4,
        "title": "Herança",
        "what": "Uma classe pode estender outra com extends e chamar o construtor do pai com super.",
        "serve": "Reaproveitar comportamento quando existe uma relação clara entre tipos.",
        "how": "Use herança com moderação; composição muitas vezes é mais simples.",
        "example": "class Admin extends Pessoa {\n  constructor(nome) { super(nome); this.role = 'admin'; }\n}",
        "why": "Permite especialização de classes.",
        "result": "Admin herda o comportamento de Pessoa e acrescenta a propriedade role."
      },
      {
        "level": 4,
        "title": "Callbacks e closures",
        "what": "Callback é uma função passada para outra função. Closure acontece quando uma função mantém acesso ao escopo em que foi criada.",
        "serve": "Criar funções configuráveis e guardar estado privado simples.",
        "how": "Entenda o momento de execução do callback e o ambiente capturado por closures.",
        "example": "function criarContador() {\n  let n = 0;\n  return () => ++n;\n}\nconst contar = criarContador();\nconsole.log(contar(), contar());",
        "why": "São conceitos importantes para compreender código assíncrono e padrões funcionais.",
        "result": "Os resultados são 1 e 2 porque a função fechou sobre n."
      },
      {
        "level": 4,
        "title": "Programação funcional e funções de ordem superior",
        "what": "Funções de ordem superior recebem ou devolvem funções. map, filter e reduce são exemplos.",
        "serve": "Escrever transformações de dados de forma declarativa.",
        "how": "Combine operações pequenas e previsíveis, sem criar cadeias impossíveis de ler.",
        "example": "const numeros = [1,2,3,4];\nconst somaPares = numeros.filter(n => n % 2 === 0).reduce((a,n) => a+n, 0);",
        "why": "Ajuda a tratar dados de forma expressiva.",
        "result": "somaPares vale 6."
      },
      {
        "level": 4,
        "title": "Hoisting e ordem de declaração",
        "what": "Declarações de algumas construções são processadas antes da execução do código, mas let e const têm uma zona temporal que impede acesso antes da inicialização.",
        "serve": "Entender erros e comportamentos relacionados à declaração de variáveis e funções.",
        "how": "Declare variáveis antes de usar e não dependa de hoisting para tornar o código difícil de seguir.",
        "example": "console.log(somar(2,3));\nfunction somar(a,b){ return a+b; }",
        "why": "Conhecer hoisting ajuda a interpretar código existente.",
        "result": "A função declarada com function pode ser chamada antes da sua posição textual, embora uma ordem explícita seja geralmente mais clara."
      },
      {
        "level": 4,
        "title": "this",
        "what": "this representa um contexto cujo valor depende de como uma função é chamada; em arrow functions, this é lexical.",
        "serve": "Aceder ao objeto ou contexto correto em métodos e callbacks.",
        "how": "Analise a forma como a função é chamada. Evite usar this sem entender o contexto.",
        "example": "const pessoa = {\n  nome:'Ana',\n  falar() { console.log(this.nome); }\n};\npessoa.falar();",
        "why": "É uma fonte comum de confusão para iniciantes.",
        "result": "O método mostra Ana porque foi chamado como pessoa.falar()."
      },
      {
        "level": 4,
        "title": "Segurança no JavaScript",
        "what": "Código no navegador deve tratar entradas externas como não confiáveis. Riscos comuns incluem XSS, uso indevido de innerHTML, exposição de segredos e manipulação insegura de dados.",
        "serve": "Reduzir vulnerabilidades em aplicações web.",
        "how": "Prefira textContent para texto externo, valide no servidor quando houver backend, não coloque chaves secretas no front-end e trate dados externos com cuidado.",
        "example": "const mensagem = userInput;\nelement.textContent = mensagem;",
        "why": "Segurança deve fazer parte da construção do projeto.",
        "result": "O texto do utilizador é mostrado como texto, não executado como HTML."
      },
      {
        "level": 4,
        "title": "Desempenho",
        "what": "Performance envolve reduzir trabalho desnecessário, evitar listeners e renders excessivos e carregar scripts de forma adequada.",
        "serve": "Criar interfaces rápidas e responsivas.",
        "how": "Use defer quando fizer sentido, delegação de eventos em listas grandes, debounce/throttle para eventos frequentes e manipulação eficiente do DOM.",
        "example": "document.querySelector('#pesquisa').addEventListener('input', debounce(buscar, 300));",
        "why": "Pequenas escolhas podem fazer diferença em interfaces dinâmicas.",
        "result": "A busca não é executada centenas de vezes por segundo quando o utilizador escreve rapidamente."
      },
      {
        "level": 4,
        "title": "defer e async",
        "what": "defer faz scripts externos executarem depois da análise do documento e na ordem em que aparecem; async carrega e executa assim que estiver pronto, sem garantir a mesma ordem.",
        "serve": "Controlar carregamento de scripts.",
        "how": "Use defer para scripts que dependem do DOM e precisam manter ordem. Use async para scripts independentes quando essa ordem não importa.",
        "example": "<script src=\"app.js\" defer></script>\n<script src=\"analytics.js\" async></script>",
        "why": "Evita bloquear desnecessariamente a construção da página.",
        "result": "Os scripts são carregados com o comportamento apropriado para cada caso."
      },
      {
        "level": 4,
        "title": "Debugging com console e DevTools",
        "what": "console.log, console.table, console.error e as ferramentas do navegador ajudam a observar valores e execução.",
        "serve": "Encontrar e corrigir problemas.",
        "how": "Use breakpoints, inspeção de variáveis, Network, Elements e Console. Remova logs de depuração desnecessários antes de publicar.",
        "example": "console.table([{nome:'Ana',nota:18},{nome:'João',nota:16}]);",
        "why": "Depurar é uma habilidade essencial.",
        "result": "O console mostra os dados numa tabela fácil de ler."
      },
      {
        "level": 4,
        "title": "Arquitetura e módulos",
        "what": "Aplicações maiores precisam separar responsabilidades, dados, interface e serviços.",
        "serve": "Evitar arquivos gigantes e lógica difícil de testar.",
        "how": "Divida o projeto em módulos e funções pequenas. Defina nomes claros e evite dependências circulares desnecessárias.",
        "example": "src/\n├─ app.js\n├─ ui.js\n├─ api.js\n└─ utils.js",
        "why": "A organização acompanha o crescimento do projeto.",
        "result": "Cada arquivo possui uma responsabilidade mais fácil de localizar."
      },
      {
        "level": 4,
        "title": "Projeto JavaScript completo",
        "what": "Um projeto real combina HTML, CSS e JavaScript: seleciona elementos, reage a eventos, atualiza o DOM, valida dados e pode guardar estado.",
        "serve": "Ver como os conceitos se juntam numa aplicação.",
        "how": "Crie a estrutura HTML, estilos, referências aos elementos, estado, funções e listeners. Só depois acrescente armazenamento ou API quando necessário.",
        "example": "const input = document.querySelector('#nome');\nconst botao = document.querySelector('#mostrar');\nconst saida = document.querySelector('#saida');\n\nbotao.addEventListener('click', () => {\n  const nome = input.value.trim();\n  saida.textContent = nome ? `Olá, ${nome}!` : 'Digite o seu nome.';\n});",
        "why": "Mostra a passagem do conceito isolado para uma pequena aplicação.",
        "result": "Ao clicar no botão, a aplicação valida o campo e mostra uma mensagem na página."
      }
    ]
  },
  {
    "id": "python",
    "name": "Python",
    "intro": "Python é uma linguagem de programação conhecida pela sintaxe simples. Nesta versão, o manual ensina Python, mas o editor do navegador executa HTML/CSS/JavaScript.",
    "items": [
      [
        "Olá mundo",
        "O primeiro exemplo tradicional de Python usa print.",
        "print(\"Olá, mundo!\")",
        "print mostra informação no ecrã."
      ],
      [
        "Variáveis",
        "Variáveis guardam valores.",
        "nome = \"Maria\"\nidade = 25\nprint(nome, idade)",
        "Python não exige declarar o tipo da variável antes de usá-la."
      ],
      [
        "Condições",
        "if permite tomar decisões.",
        "idade = 18\nif idade >= 18:\n    print(\"Maior de idade\")",
        "A indentação é muito importante em Python."
      ],
      [
        "Listas",
        "Listas guardam vários valores.",
        "frutas = [\"maçã\", \"banana\", \"laranja\"]\nprint(frutas[0])",
        "Tal como em JavaScript, a primeira posição é 0."
      ],
      [
        "Ciclos",
        "for pode repetir uma ação para cada item.",
        "for fruta in [\"maçã\", \"banana\"]:\n    print(fruta)",
        "Ciclos ajudam a trabalhar com listas e tarefas repetitivas."
      ],
      [
        "Funções",
        "def cria uma função reutilizável.",
        "def somar(a, b):\n    return a + b\n\nprint(somar(2, 3))",
        "Funções deixam programas maiores mais organizados."
      ]
    ]
  }
];

const courseLevels={
  html:{title:"HTML do zero",desc:"Aprenda HTML desde a base até criar uma pequena página completa.",topics:[
    ["O que é HTML?","HTML é a linguagem de marcação que organiza o conteúdo de uma página. Ele diz ao navegador o que é título, texto, imagem, link, lista ou formulário.","<h1>Olá!</h1>"],
    ["Estrutura básica","Uma página HTML normalmente começa com DOCTYPE, html, head e body. O conteúdo visível fica no body.","<!DOCTYPE html>\n<html>\n<head><title>Site</title></head>\n<body><h1>Olá</h1></body>\n</html>"],
    ["Títulos e parágrafos","h1 até h6 organizam títulos e p cria parágrafos. Use os títulos numa ordem lógica.","<h1>Meu site</h1>\n<h2>Sobre mim</h2>\n<p>Eu estou a aprender HTML.</p>"],
    ["Links e imagens","a cria links e img mostra imagens. href indica o destino do link e src indica o caminho da imagem.","<a href=\"https://exemplo.com\">Visitar</a>\n<img src=\"foto.jpg\" alt=\"Minha foto\">"],
    ["Listas e botões","ul cria listas, ol cria listas numeradas, li representa cada item e button cria botões.","<ul><li>HTML</li><li>CSS</li></ul>\n<button>Começar</button>"],
    ["Formulários","form agrupa campos para receber dados. input cria campos e button pode enviar o formulário.","<form>\n  <input type=\"text\" placeholder=\"Nome\">\n  <button>Enviar</button>\n</form>"]
  ]},
  css:{title:"CSS do zero",desc:"Aprenda a dar estilo, organização e responsividade às suas páginas.",topics:[
    ["O que é CSS?","CSS é a linguagem usada para controlar a aparência de uma página: cores, fontes, espaços, bordas e layout.","h1 { color: blue; }"],
    ["Como escrever CSS","Um seletor escolhe o elemento e as propriedades definem o estilo. Cada declaração termina normalmente com ponto e vírgula.","p { color: #333; font-size: 18px; }"],
    ["Cores e fundos","color altera o texto e background-color altera o fundo. Hexadecimal é uma forma comum de definir cores.","body { background-color: #f5f7fb; }\nh1 { color: #4f46e5; }"],
    ["Margem, padding e borda","margin cria espaço fora; padding cria espaço dentro; border desenha uma borda.",".card { margin: 20px; padding: 20px; border: 1px solid #ddd; }"],
    ["Flexbox","Flexbox facilita alinhar elementos em linha ou coluna e distribuir espaço entre eles.",".menu { display: flex; gap: 15px; align-items: center; }"],
    ["Grid e responsividade","Grid organiza elementos em linhas e colunas. Media queries permitem adaptar o layout ao telemóvel.",".cards { display:grid; grid-template-columns:repeat(3,1fr); }\n@media (max-width:700px){.cards{grid-template-columns:1fr;}}"]
  ]},
  javascript:{title:"JavaScript do zero",desc:"Aprenda a dar comportamento às páginas com lógica, eventos e manipulação do conteúdo.",topics:[
    ["O que é JavaScript?","JavaScript é uma linguagem de programação que permite criar comportamentos e interações numa página.","const nome = \"LUZACODE\";\nconsole.log(nome);"],
    ["Variáveis e tipos","const e let guardam valores. Os dados podem ser textos, números, booleanos, arrays e objetos.","const nome = \"Ana\";\nlet idade = 20;\nconst ativo = true;"],
    ["Operadores e condições","Operadores fazem cálculos e comparações. if permite tomar decisões conforme uma condição.","const idade=18;\nif(idade>=18){ console.log(\"Maior\"); }"],
    ["Funções","Uma função agrupa instruções que podem ser chamadas várias vezes.","function somar(a,b){ return a+b; }\nconsole.log(somar(2,3));"],
    ["Eventos e DOM","Eventos permitem reagir a cliques. O DOM permite encontrar e alterar elementos da página.","document.querySelector('button').addEventListener('click',()=>{\n  document.querySelector('h1').textContent='Olá!';\n});"],
    ["Arrays, loops e projeto","Arrays guardam vários valores e loops repetem tarefas. Juntos, permitem criar pequenas aplicações interativas.","const frutas=['maçã','banana'];\nfor(const fruta of frutas){ console.log(fruta); }"]
  ]}
};
const courseExercises={
  html:[
    ["Iniciante 1","Crie um h1 com o texto 'A minha primeira página'."],["Iniciante 2","Crie um h1, um h2 e dois parágrafos sobre um tema que goste."],["Iniciante 3","Crie uma página com um título, um link e uma imagem com alt."],["Iniciante 4","Crie uma lista não ordenada com 5 tecnologias."],["Iniciante 5","Crie um botão e um formulário com nome e email."],["Iniciante 6","Mini projeto: crie uma página pessoal com título, descrição, lista e contacto."],
    ["Intermédio 1","Crie uma estrutura com header, main e footer."],["Intermédio 2","Crie uma secção com três cartões usando div e headings."],["Intermédio 3","Crie um menu com quatro links."],["Intermédio 4","Crie um formulário com nome, email, idade e botão."],["Intermédio 5","Crie uma página de produto com imagem, descrição, preço e botão."],["Intermédio 6","Mini projeto: crie uma página de apresentação com várias secções."],
    ["Avançado 1","Crie uma página semântica usando header, nav, main, section e footer."],["Avançado 2","Crie um formulário de inscrição com vários tipos de input."],["Avançado 3","Crie uma página de artigos usando article e section."],["Avançado 4","Crie uma tabela com cabeçalho e pelo menos 5 linhas."],["Avançado 5","Crie uma página com navegação interna usando id e links #."],["Avançado 6","Projeto final: combine semântica, formulário, tabela, links, imagens e listas numa página completa."]
  ],
  css:[
    ["Iniciante 1","Mude a cor de um título e o fundo da página."],["Iniciante 2","Altere font-size, font-family e line-height de um parágrafo."],["Iniciante 3","Crie um cartão com padding, margin e border."],["Iniciante 4","Arredonde os cantos de um cartão e adicione uma sombra."],["Iniciante 5","Crie um botão colorido com padding e border-radius."],["Iniciante 6","Mini projeto: estilize um cartão de perfil completo."],
    ["Intermédio 1","Use Flexbox para colocar três cartões numa linha."],["Intermédio 2","Centralize um conteúdo horizontal e verticalmente com Flexbox."],["Intermédio 3","Crie um menu horizontal com gap."],["Intermédio 4","Crie um layout de duas colunas usando Grid."],["Intermédio 5","Adicione um efeito :hover a botões e cartões."],["Intermédio 6","Mini projeto: crie uma página de cartões responsiva."],
    ["Avançado 1","Use Grid para criar uma galeria de 6 itens."],["Avançado 2","Crie variáveis CSS para cores principais."],["Avançado 3","Crie uma media query para telemóvel e tablet."],["Avançado 4","Combine Grid e Flexbox num layout completo."],["Avançado 5","Crie um cabeçalho que se adapte a ecrãs pequenos."],["Avançado 6","Projeto final: crie uma landing page moderna, responsiva e organizada."]
  ],
  javascript:[
    ["Iniciante 1","Crie uma variável com o seu nome e mostre-a com console.log."],["Iniciante 2","Crie duas variáveis numéricas e mostre a soma."],["Iniciante 3","Use if para verificar se uma idade é maior ou igual a 18."],["Iniciante 4","Crie uma função que multiplica dois números."],["Iniciante 5","Crie um botão que mostre um alert ao clicar."],["Iniciante 6","Mini projeto: crie um botão que altere o texto de um título."],
    ["Intermédio 1","Crie um contador que aumenta ao clicar num botão."],["Intermédio 2","Crie um botão que diminua o contador."],["Intermédio 3","Use um array e um loop para mostrar vários nomes."],["Intermédio 4","Crie um campo e mostre o texto digitado na página."],["Intermédio 5","Crie uma condição que mostre uma mensagem conforme a idade."],["Intermédio 6","Mini projeto: contador com aumentar, diminuir e zerar."],
    ["Avançado 1","Crie uma lista dinâmica usando createElement e appendChild."],["Avançado 2","Valide se um campo está vazio antes de aceitar o formulário."],["Avançado 3","Crie uma lista onde cada item possa ser removido."],["Avançado 4","Crie um filtro que mostre apenas itens que combinam com a pesquisa."],["Avançado 5","Guarde uma pequena configuração usando localStorage."],["Avançado 6","Projeto final: crie uma mini aplicação interativa com DOM, eventos, arrays e localStorage."]
  ]
};
const courses=Object.entries(courseLevels).map(([id,c])=>({id,title:c.title,desc:c.desc,steps:Array.from({length:18},(_,i)=>courseExercises[id][i][0]),duration:"18 exercícios"}));

const challenges=[
{id:1,title:"Minha apresentação",lang:"HTML",level:"Fácil",className:"easy",goal:"Crie uma página com um título, um parágrafo sobre você e um botão.",steps:["Crie um h1 com o texto 'Sobre mim'.","Adicione um parágrafo.","Adicione um botão com o texto 'Saber mais'."],tip:"Comece por <h1>, <p> e <button>."},
{id:2,title:"Cartão de perfil",lang:"HTML + CSS",level:"Fácil",className:"easy",goal:"Crie um cartão com nome, profissão e uma pequena descrição.",steps:["Crie uma div com uma classe.","Adicione um título e dois textos.","Use CSS para colocar padding, borda e cantos arredondados."],tip:"Experimente border-radius e padding."},
{id:3,title:"Botão bonito",lang:"CSS",level:"Médio",className:"medium",goal:"Crie um botão com fundo colorido, texto branco, cantos arredondados e um efeito ao passar o rato.",steps:["Defina background-color.","Defina color e padding.","Use border-radius.","Use :hover para mudar a aparência."],tip:"Exemplo: button:hover { transform: scale(1.03); }"},
{id:4,title:"Layout com Flexbox",lang:"CSS",level:"Médio",className:"medium",goal:"Crie três cartões lado a lado usando Flexbox e faça-os adaptar-se ao ecrã pequeno.",steps:["Crie três elementos.","Use display:flex.","Use gap para o espaço.","Adicione uma media query para o telemóvel."],tip:"Use flex-wrap: wrap para facilitar a adaptação."},
{id:5,title:"Contador de cliques",lang:"JavaScript",level:"Difícil",className:"hard",goal:"Crie um botão que aumente um número sempre que for clicado.",steps:["Crie um número inicial.","Mostre o número na página.","Adicione um evento de clique.","Aumente o número e atualize o texto."],tip:"Você vai precisar de uma variável e addEventListener."},
{id:6,title:"Lista interativa",lang:"JavaScript",level:"Difícil",className:"hard",goal:"Crie um campo de texto e um botão que adicionem novos itens a uma lista.",steps:["Crie input, button e ul.","Leia o valor do input.","Crie um li.","Adicione o li à lista.","Limpe o input."],tip:"Use document.createElement e appendChild."}];

function parseStoredJson(key,fallback){
  try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch(error){console.warn("Dados locais inválidos em "+key,error);return fallback;}
}
function readLegacyArray(keys){
  const out=[];const ids=new Set();
  for(const key of keys){const value=parseStoredJson(key,[]);if(!Array.isArray(value))continue;for(const item of value){if(!item||typeof item!=="object")continue;const id=String(item.id||"");const signature=id||JSON.stringify(item);if(ids.has(signature))continue;ids.add(signature);out.push(item);}}
  return out;
}
// Os dados globais da versão anterior ficam preservados, mas nunca são atribuídos automaticamente à primeira conta que entrar.
const legacyLocalProjects=readLegacyArray(["luzacode_projects_v1","luzacode_projects_v3"]);
const legacyLocalCourseProgress=parseStoredJson("luzacode_course_progress",{});
const legacyLocalCompletedChallenges=parseStoredJson("luzacode_completed_challenges",[]);
let projects=[];
let starterProjectAlreadyCreated=false;
let starterTemplateDraftUsed=false;
let currentUser=null;
let localOnlyMode=false;
let currentProjectId=null;
let editorProject=null;
let activeFileId=null;
let selectedFolderId=null;
const expandedFolderIds=new Set();
let pendingImportFolderId;
let editorDirty=false;
let editorRevision=0;
let fileClipboard=null;
let lastInteractionZone="app";
let fileShortcutTargetId=null;
const editorHistory={undo:[],redo:[],pendingTextBefore:null,textTimer:null,lastState:null,restoring:false};
const EDITOR_HISTORY_LIMIT=80;
let manualLanguage="html";
let manualShortcutsActive=false;
let manualTopic=0;
let courseProgress={};
let learningProgress={};
let learningAIContext=null;
let completedChallenges=[];
let activeChallengeId=null;
let previewHistoryProjectKey="";
let previewPageHistory=[];
let previewPageHistoryIndex=-1;
let previewPageRouteState={search:"",hash:""};
function normalizePreviewRouteState(value={}){
  return {search:String(value?.search||""),hash:String(value?.hash||"")};
}
function normalizePreviewHistoryEntry(value){
  if(value&&typeof value==="object")return {fileId:String(value.fileId||value.id||""),...normalizePreviewRouteState(value)};
  return {fileId:String(value||""),search:"",hash:""};
}
function currentPreviewProjectKey(){
  if(currentProjectId!==null&&currentProjectId!==undefined&&String(currentProjectId)!=="") return "saved:"+String(currentProjectId);
  return "draft:"+String(editorProject?.created||editorProject?.id||editorProject?.name||"empty");
}
function updatePreviewHistoryControls(){
  const back=$("#previewBackBtn"),forward=$("#previewForwardBtn");
  if(back) back.disabled=previewPageHistoryIndex<=0;
  if(forward) forward.disabled=previewPageHistoryIndex<0||previewPageHistoryIndex>=previewPageHistory.length-1;
}
function resetPreviewHistory(){
  previewHistoryProjectKey=currentPreviewProjectKey();previewPageHistory=[];previewPageHistoryIndex=-1;previewPageRouteState={search:"",hash:""};updatePreviewHistoryControls();
}
function trackPreviewPage(file,isRouteNavigation=false,historyAction=null,routeState=previewPageRouteState){
  if(!file||!["html","htm"].includes(getFileExtension(file.name))){if(!isRouteNavigation&&historyAction!=="history")resetPreviewHistory();return;}
  const key=currentPreviewProjectKey();
  if(previewHistoryProjectKey!==key){previewHistoryProjectKey=key;previewPageHistory=[];previewPageHistoryIndex=-1;}
  if(historyAction==="history"){updatePreviewHistoryControls();return;}
  const entry={fileId:String(file.id),...normalizePreviewRouteState(routeState)};
  if(!isRouteNavigation){previewPageHistory=[entry];previewPageHistoryIndex=0;}
  else{
    const current=previewPageHistoryIndex>=0?normalizePreviewHistoryEntry(previewPageHistory[previewPageHistoryIndex]):null;
    if(!current||current.fileId!==entry.fileId||current.search!==entry.search||current.hash!==entry.hash){
      previewPageHistory=previewPageHistory.slice(0,previewPageHistoryIndex+1);previewPageHistory.push(entry);previewPageHistoryIndex=previewPageHistory.length-1;
    }
  }
  updatePreviewHistoryControls();
}
function navigatePreviewHistory(direction){
  const next=previewPageHistoryIndex+direction;if(next<0||next>=previewPageHistory.length)return;
  previewPageHistoryIndex=next;updatePreviewHistoryControls();
  const entry=normalizePreviewHistoryEntry(previewPageHistory[next]);
  const file=getFileById(entry.fileId);
  if(file){previewPageRouteState=normalizePreviewRouteState(entry);runCode(String(file.id),true,"history",entry);}
}

// Supabase Auth é o único fornecedor de identidade do LUZACODE.
let firebaseApp=null;       // Compatibilidade temporária com módulos ainda não migrados.
let firebaseAuth=null;      // Mantido null: não inicializar nem chamar Firebase Auth.
let cloudDataDb=null;       // Adaptador relacional Supabase/PostgreSQL, sujeito a RLS.
const supabaseClient=window.luzaSupabase||null;
let cloudReady=!!supabaseClient;

function activeAccountId(){
  return currentUser?.uid || (localOnlyMode ? "guest" : null);
}
function accountStorageKey(base,uid=activeAccountId()){
  return uid ? `${base}_user_${String(uid)}` : null;
}
const volatileAccountJSON=new Map();
const volatileAccountJSONSavedAt=new Map();
const idbMirrorQueues=new Map();
let recoveryDatabasePromise=null;
let recoveryDraftTimer=null;
let recoveryBackupWarningShown=false;
let recoveryDraftPromptShownFor="";
function openRecoveryDatabase(){
  if(!window.indexedDB)return Promise.reject(new Error("IndexedDB não está disponível neste navegador."));
  if(recoveryDatabasePromise)return recoveryDatabasePromise;
  recoveryDatabasePromise=new Promise((resolve,reject)=>{
    const request=indexedDB.open("luzacode-v1-local-recovery",1);
    request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("records"))db.createObjectStore("records",{keyPath:"key"});};
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error||new Error("Não foi possível abrir o armazenamento de recuperação."));
    request.onblocked=()=>reject(new Error("O armazenamento de recuperação está bloqueado por outra aba."));
  }).catch(error=>{recoveryDatabasePromise=null;throw error;});
  return recoveryDatabasePromise;
}
function idbGetRecord(key){
  return openRecoveryDatabase().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction("records","readonly"),req=tx.objectStore("records").get(String(key));req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error||new Error("Não foi possível ler a cópia de recuperação."));}));
}
function idbPutRecord(key,serialized,savedAt){
  return openRecoveryDatabase().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction("records","readwrite");tx.objectStore("records").put({key:String(key),serialized:String(serialized),savedAt:Number(savedAt)||Date.now()});tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error||new Error("Não foi possível escrever a cópia de recuperação."));tx.onabort=()=>reject(tx.error||new Error("A gravação da cópia de recuperação foi cancelada."));}));
}
function idbDeleteRecord(key){
  return openRecoveryDatabase().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction("records","readwrite");tx.objectStore("records").delete(String(key));tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error||new Error("Não foi possível remover a cópia de recuperação."));tx.onabort=()=>reject(tx.error||new Error("A remoção da cópia de recuperação foi cancelada."));}));
}
function mirrorAccountJSONToIndexedDB(key,serialized,savedAt){
  const prior=idbMirrorQueues.get(key)||Promise.resolve();
  let queued;
  queued=prior.catch(()=>{}).then(()=>idbPutRecord(key,serialized,savedAt)).finally(()=>{if(idbMirrorQueues.get(key)===queued)idbMirrorQueues.delete(key);});
  idbMirrorQueues.set(key,queued);
  queued.catch(error=>console.warn("Cópia de recuperação local indisponível:",error));
  return queued;
}
async function restoreAccountBackupFromIndexedDB(uid){
  if(!uid)return 0;
  const bases=["luzacode_projects_v1","luzacode_course_progress","luzacode_completed_challenges","luzacode_pending_projects","luzacode_deleted_project_ids","luzacode_pending_course_progress","luzacode_pending_challenges"];
  let restored=0;
  for(const base of bases){
    const key=`${base}_user_${String(uid)}`;
    try{
      const record=await idbGetRecord(key);if(!record||typeof record.serialized!=="string")continue;
      let localRaw=null,localSavedAt=0;
      try{localRaw=localStorage.getItem(key);localSavedAt=Number(localStorage.getItem(key+"__saved_at"))||0;}catch{}
      if(localRaw!==null){
        let localIsValid=false;try{JSON.parse(localRaw);localIsValid=true;}catch{}
        // If the local payload is valid but its timestamp marker could not be stored, prefer that
        // payload over an older IndexedDB backup; a missing marker must not cause silent rollback.
        if(localIsValid&&(localSavedAt===0||localSavedAt>=Number(record.savedAt||0)))continue;
      }
      const parsed=JSON.parse(record.serialized);
      volatileAccountJSON.set(key,parsed);
      volatileAccountJSONSavedAt.set(key,Number(record.savedAt)||Date.now());
      try{localStorage.setItem(key,record.serialized);localStorage.setItem(key+"__saved_at",String(record.savedAt||Date.now()));}catch(error){console.warn("Dados recuperados apenas em memória para esta sessão:",error);}
      restored++;
    }catch(error){console.warn("Falha ao recuperar dados locais de "+base,error);}
  }
  return restored;
}
function readAccountJSON(base,uid,fallback){
  const key=accountStorageKey(base,uid);if(!key)return fallback;
  let localRaw=null,localValue,localValid=false,localSavedAt=0;
  try{
    localRaw=localStorage.getItem(key);
    localSavedAt=Number(localStorage.getItem(key+"__saved_at"))||0;
    if(localRaw!==null){try{localValue=JSON.parse(localRaw);localValid=true;}catch(error){console.warn("Dados locais inválidos em "+key,error);}}
  }catch(error){console.warn("Não foi possível ler localStorage:",error);}
  const volatileAvailable=volatileAccountJSON.has(key);
  const volatileSavedAt=Number(volatileAccountJSONSavedAt.get(key))||0;
  // When localStorage writes hit quota, the in-memory/IndexedDB copy can be newer than the
  // last local payload. Compare the saved-at marker before deciding which record to trust.
  if(volatileAvailable&&(!localValid||volatileSavedAt>localSavedAt))return volatileAccountJSON.get(key);
  if(localValid)return localValue;
  return volatileAvailable?volatileAccountJSON.get(key):fallback;
}
function writeAccountJSON(base,value,uid=activeAccountId()){
  const key=accountStorageKey(base,uid);if(!key)return false;
  let serialized;
  try{serialized=JSON.stringify(value);}catch(error){console.error("Os dados não puderam ser serializados:",error);return false;}
  volatileAccountJSON.set(key,value);
  let oldSavedAt=0;try{oldSavedAt=Number(localStorage.getItem(key+"__saved_at"))||0;}catch{}
  const savedAt=Math.max(Date.now(),oldSavedAt+1);
  volatileAccountJSONSavedAt.set(key,savedAt);
  let localSaved=false;
  try{
    localStorage.setItem(key,serialized);localSaved=true;
    try{localStorage.setItem(key+"__saved_at",String(savedAt));}catch(error){console.warn("O marcador de data local não pôde ser guardado:",error);}
  }catch(error){console.error("Não foi possível guardar dados locais; será tentada uma cópia IndexedDB:",error);}
  void mirrorAccountJSONToIndexedDB(key,serialized,savedAt);
  return localSaved;
}
function storeProjects(silent=false){
  const ok=writeAccountJSON("luzacode_projects_v1",projects);
  if(!ok&&!silent&&activeAccountId())toast("O navegador não conseguiu guardar os projetos no armazenamento principal. O rascunho de recuperação será tentado; exporte uma cópia ZIP assim que possível.");
  return ok;
}
async function storeProjectsDurably(uid=activeAccountId(),projectSnapshot=projects){
  // A lista é congelada para esta tentativa: uma alteração de sessão ou de projecto enquanto
  // IndexedDB termina a operação não pode fazer a verificação comparar dados de outra conta.
  let serialized;
  try{serialized=JSON.stringify(projectSnapshot);}catch(error){console.error("Não foi possível serializar os projectos para guardar:",error);return {ok:false,method:null};}
  const key=accountStorageKey("luzacode_projects_v1",uid);
  const sessionMatches=String(activeAccountId()||"")===String(uid||"");
  const localSaved=sessionMatches?storeProjects(true):false;
  if(localSaved)return {ok:true,method:"localStorage"};
  try{
    const queued=key?idbMirrorQueues.get(key):null;if(queued)await queued;
    if(!key)return {ok:false,method:null};
    const record=await idbGetRecord(key);
    if(record&&record.serialized===serialized)return {ok:true,method:"IndexedDB"};
  }catch(error){console.warn("Não foi possível confirmar a gravação IndexedDB:",error);}
  return {ok:false,method:null};
}
function storeCourseProgress(){writeAccountJSON("luzacode_course_progress",courseProgress);}
function normalizeLearningProgressMap(value){
  if(!value||typeof value!=="object"||Array.isArray(value))return {};
  const result={};
  for(const [trackId,raw] of Object.entries(value)){
    if(!trackId||trackId.length>100||!raw||typeof raw!=="object"||Array.isArray(raw))continue;
    const item=raw,strings=value=>Array.isArray(value)?[...new Set(value.filter(id=>typeof id==="string"&&id.length>0&&id.length<=160))]:[];
    const milestones={};
    if(item.projectMilestones&&typeof item.projectMilestones==="object"&&!Array.isArray(item.projectMilestones)){
      for(const [id,done] of Object.entries(item.projectMilestones))if(id.length<=160&&typeof done==="boolean")milestones[id]=done;
    }
    result[trackId]={
      completedLessons:strings(item.completedLessons),
      completedExercises:strings(item.completedExercises),
      projectMilestones:milestones,
      lastLessonId:typeof item.lastLessonId==="string"?item.lastLessonId.slice(0,160):null,
      updatedAt:typeof item.updatedAt==="string"?item.updatedAt.slice(0,40):""
    };
  }
  return result;
}
function storeLearningProgress(uid=activeAccountId()){
  learningProgress=normalizeLearningProgressMap(learningProgress);
  writeAccountJSON("luzacode_learning_progress_v1",learningProgress,uid);
}
async function syncLearningProgressToCloud(trackId,uid=currentUser?.uid){
  const id=String(trackId||"");
  if(!id||id.length>100||!uid||!cloudDataDb)return false;
  const item=learningProgress[id];if(!item)return false;
  const docId="learning-v1:"+id;
  updateProjectIdList("luzacode_pending_learning_progress",docId,true,uid);
  const completedMilestones=Object.values(item.projectMilestones||{}).filter(Boolean).length;
  const count=(item.completedLessons||[]).length+(item.completedExercises||[]).length+completedMilestones;
  try{
    await userCollection("course_progress",uid).doc(docId).set({
      course_id:docId,exercises_completed:count,progress:item,
      updated_at:item.updatedAt||new Date().toISOString()
    },{merge:true});
    if(currentUser?.uid===uid)updateProjectIdList("luzacode_pending_learning_progress",docId,false,uid);
    return true;
  }catch(error){console.error("Erro ao sincronizar o progresso de aprendizagem:",error);return false;}
}
function storeCompletedChallenges(){writeAccountJSON("luzacode_completed_challenges",completedChallenges);}
function starterMarkerKey(uid=activeAccountId()){return uid?`luzacode_starter_project_created_v1_user_${uid}`:null;}
function markStarterProjectCreated(uid=activeAccountId()){
  const key=starterMarkerKey(uid);if(key){try{localStorage.setItem(key,"1");}catch(error){console.warn(error);}}
  starterProjectAlreadyCreated=true;starterTemplateDraftUsed=true;
}
function loadAccountCache(uid){
  projects=readAccountJSON("luzacode_projects_v1",uid,[]);
  if(!Array.isArray(projects))projects=[];
  projects=projects.filter(p=>p&&typeof p==="object").map(normalizeProject);
  courseProgress=readAccountJSON("luzacode_course_progress",uid,{});
  if(!courseProgress||typeof courseProgress!=="object"||Array.isArray(courseProgress))courseProgress={};
  learningProgress=normalizeLearningProgressMap(readAccountJSON("luzacode_learning_progress_v1",uid,{}));
  completedChallenges=readAccountJSON("luzacode_completed_challenges",uid,[]);
  if(!Array.isArray(completedChallenges))completedChallenges=[];
  const marker=starterMarkerKey(uid);
  starterProjectAlreadyCreated=!!(marker&&localStorage.getItem(marker)==="1")||projects.length>0;
  starterTemplateDraftUsed=starterProjectAlreadyCreated;
}
let signupConfirmationPendingEmail="";
let signupConfirmationCooldownUntil=0;
let signupConfirmationCooldownTimer=null;

function updateSignupConfirmationButton(){
  const button=$("#signupAuth");
  if(!button)return;
  const remaining=Math.max(0,Math.ceil((signupConfirmationCooldownUntil-Date.now())/1000));
  if(remaining>0){
    button.disabled=true;
    button.textContent="Aguarde "+remaining+"s";
    return;
  }
  if(signupConfirmationCooldownTimer){
    clearInterval(signupConfirmationCooldownTimer);
    signupConfirmationCooldownTimer=null;
  }
  button.disabled=false;
  button.textContent=signupConfirmationPendingEmail?"Reenviar confirmação":"Criar conta";
}
function startSignupConfirmationCooldown(seconds){
  const delay=Math.max(1,Math.min(3600,Number(seconds)||60));
  signupConfirmationCooldownUntil=Date.now()+delay*1000;
  if(signupConfirmationCooldownTimer)clearInterval(signupConfirmationCooldownTimer);
  updateSignupConfirmationButton();
  signupConfirmationCooldownTimer=setInterval(updateSignupConfirmationButton,1000);
}
function resetSignupConfirmationState(){
  if(signupConfirmationCooldownTimer){
    clearInterval(signupConfirmationCooldownTimer);
    signupConfirmationCooldownTimer=null;
  }
  signupConfirmationPendingEmail="";
  signupConfirmationCooldownUntil=0;
  updateSignupConfirmationButton();
}
function setAuthFeedback(message,isError=false){
  const errorEl=$("#authError"),statusEl=$("#authStatus");
  if(errorEl)errorEl.textContent=isError?String(message||""):"";
  if(statusEl)statusEl.textContent=isError?"":String(message||"");
}
function setAuthBusy(busy){
  const login=$("#loginAuth"),signup=$("#signupAuth"),forgot=$("#forgotPasswordBtn"),reset=$("#saveNewPasswordBtn");
  if(login){login.disabled=!!busy;login.textContent=busy?"A aguardar…":"Entrar";}
  if(signup){
    if(busy){signup.disabled=true;signup.textContent="A aguardar…";}
    else updateSignupConfirmationButton();
  }
  if(forgot)forgot.disabled=!!busy;
  if(reset)reset.disabled=!!busy;
}
function updateAccountUI(){
  const status=$("#accountStatus");
  const signedIn=!!currentUser;
  const accountLabel=(signedIn||localOnlyMode)?"Terminar sessão":"Entrar";
  const email=currentUser?.email||"";
  const displayName=currentUser?.displayName||"A sua conta";
  const avatarLetter=(displayName!=="A sua conta"?displayName:email||"L").trim().charAt(0).toLocaleUpperCase("pt-PT")||"L";
  if(status){
    if(signedIn)status.textContent=email||"Conta ligada";
    else if(localOnlyMode)status.textContent="Modo local";
    else status.textContent=cloudReady?"Sessão não iniciada":"Serviço de contas indisponível";
  }
  document.querySelectorAll(".account-action").forEach(button=>{
    const label=button.querySelector("[data-account-label]");
    if(label)label.textContent=accountLabel;
    else button.textContent=accountLabel;
    button.setAttribute("aria-label",accountLabel);
  });
  const setText=(selector,value)=>{const element=$(selector);if(element)element.textContent=value;};
  setText("#profileTriggerName",displayName);
  setText("#profileMenuName",displayName);
  setText("#profileMenuEmail",email||(localOnlyMode?"Modo local — dados neste navegador":"Entre para sincronizar os seus projetos"));
  setText("#profileDisplayName",displayName);
  setText("#profileEmail",email||(localOnlyMode?"Modo local — dados neste navegador":"Sem sessão iniciada"));
  setText("#profileAccountState",signedIn?"Conta ligada":localOnlyMode?"Modo local":"Sessão não iniciada");
  ["#profileAvatarSmall","#profileAvatarMenu","#profileAvatar"].forEach(selector=>setText(selector,avatarLetter));
}
function showAuthModal(){
  document.body.classList.add("auth-required");
  showAuthLoginView();
  const email=$("#authEmail");if(email)email.focus();
}
function translateAuthError(error){
  const code=String(error?.code||error?.error_code||"");
  const message=String(error?.message||"");
  if(code==="over_email_send_rate_limit"||/for security purposes, you can only request this after/i.test(message)){
    const match=message.match(/after\s+(\d+)\s+seconds?/i);
    if(match)return "Foi solicitado recentemente um email de confirmação para este endereço. Aguarde "+match[1]+" segundos antes de reenviar e verifique também a pasta de Spam.";
    return "O serviço de email atingiu o limite de envios. A conta pode já estar criada; verifique o seu email e tente reenviar a confirmação mais tarde.";
  }
  const messages={
    "invalid_credentials":"Email ou palavra-passe incorrectos.",
    "email_not_confirmed":"A conta existe, mas o email ainda não foi confirmado. Abra o email de confirmação antes de iniciar sessão.",
    "user_already_exists":"Já existe uma conta com este email. Tente iniciar sessão ou recuperar a palavra-passe.",
    "weak_password":"A palavra-passe deve ter pelo menos 8 caracteres.",
    "validation_failed":"Os dados introduzidos não são válidos.",
    "over_request_rate_limit":"Foram feitas demasiadas tentativas a partir desta ligação. Aguarde um pouco antes de tentar novamente.",
    "signup_disabled":"A criação de contas está temporariamente desactivada.",
    "email_address_invalid":"O endereço de email não é válido.",
    "request_timeout":"A ligação demorou demasiado tempo. Verifique a internet e tente novamente."
  };
  if(messages[code])return messages[code];
  if(/invalid login credentials/i.test(message))return "Email ou palavra-passe incorrectos.";
  if(/email not confirmed/i.test(message))return "A conta existe, mas o email ainda não foi confirmado. Abra o email de confirmação antes de iniciar sessão.";
  if(/password should be at least/i.test(message))return "A palavra-passe deve ter pelo menos 8 caracteres.";
  if(/fetch|network/i.test(message))return "Falha de ligação. Verifique a internet e tente novamente.";
  return message||"Não foi possível concluir a operação.";
}
function adaptSupabaseUser(user){
  if(!user)return null;
  const displayName=String(user.user_metadata?.display_name||user.user_metadata?.full_name||user.email?.split("@")[0]||"A sua conta");
  return {
    ...user,
    uid:String(user.id),
    displayName,
    getIdToken:async forceRefresh=>{
      if(!supabaseClient)throw new Error("O serviço de contas não está disponível.");
      if(forceRefresh){
        const refreshed=await supabaseClient.auth.refreshSession();
        if(refreshed.error)throw refreshed.error;
      }
      const result=await supabaseClient.auth.getSession();
      if(result.error)throw result.error;
      const token=result.data.session?.access_token;
      if(!token)throw new Error("A sessão terminou. Entre novamente no LUZACODE.");
      return token;
    }
  };
}
let authTransitionId=0;
let passwordRecoveryMode=false;

async function syncSupabaseSession(session,eventName){
  const user=session?.user||null;
  if(!user){
    if(currentUser){currentUser=null;localOnlyMode=false;clearActiveAccountMemory();}
    if(passwordRecoveryMode)return;
    const sharedProfile=new URLSearchParams(window.location.search).get("profile");
    if(sharedProfile&&supabaseClient){
      document.body.classList.remove("auth-required");
      document.body.classList.add("public-profile-route");
      $("#localModeBtn").hidden=true;
      try{await loadPublicProfessionalProfile(sharedProfile);showPage("profile");}
      catch(error){showPage("profile");profileShowStatus(error.message||"Não foi possível abrir este perfil.",true);}
      return;
    }
    document.body.classList.remove("public-profile-route");
    $("#localModeBtn").hidden=true;
    showAuthGate("Entre na sua conta para continuar.");
    $("#authStatus").textContent="A sessão não está iniciada.";
    return;
  }
  if(passwordRecoveryMode)return;
  document.body.classList.remove("public-profile-route");
  const uid=String(user.id||"");
  if(!uid)return;
  if(currentUser?.uid===uid&&eventName!=="INITIAL_SESSION"){
    currentUser=adaptSupabaseUser(user);
    updateAccountUI();
    return;
  }
  const transition=++authTransitionId;
  currentUser=adaptSupabaseUser(user);
  localOnlyMode=false;
  updateAccountUI();
  setAuthFeedback("");
  $("#authStatus").textContent="A recuperar os dados locais desta conta…";
  await restoreAccountBackupFromIndexedDB(uid);
  if(transition!==authTransitionId||currentUser?.uid!==uid)return;
  loadAccountCache(uid);
  updateAccountUI();
  $("#authStatus").textContent="A preparar a sua área de trabalho…";
  // A ligação de dados será substituída pelo PostgreSQL na Fase 4.
  // Nesta fase, os dados locais e a recuperação continuam activos.
  try{await loadCloudData(uid);}catch(error){console.error(error);}
  if(transition!==authTransitionId||currentUser?.uid!==uid)return;
  // Recupera e sincroniza o histórico da IA depois de carregar a conta e os projectos.
  try{await aiSyncCloudState({silent:true});}catch(error){console.warn("A sincronização do LUZACODE AI ficará pendente:",error);}
  resetEditor(!starterProjectAlreadyCreated&&projects.length===0);
  renderProjects();renderManual();renderCourses();renderChallenges();
  document.body.classList.remove("auth-required");
  updateAccountUI();
  showPage("home");
  const sharedProfile=new URLSearchParams(window.location.search).get("profile");
  if(sharedProfile){
    try{await loadPublicProfessionalProfile(sharedProfile);showPage("profile");}
    catch(error){
      profilePublicMode=false;activePublicProfile=null;
      showPage("profile");
      profileShowStatus(error.message||"Não foi possível abrir este perfil.",true);
    }
  }
  $("#authPassword").value="";
  setAuthFeedback("");
  await restoreRecoveryDraft(uid);
  if(transition!==authTransitionId||currentUser?.uid!==uid)return;
  showLegacyImportPrompt(uid);
}

function setSignupFeedback(message,isError=false){
  const errorEl=$("#signupError"),statusEl=$("#signupStatus");
  if(errorEl)errorEl.textContent=isError?String(message||""):"";
  if(statusEl)statusEl.textContent=isError?"":String(message||"");
}
function authCheckedValues(name){
  return Array.from(document.querySelectorAll('input[name="'+name+'"]:checked'))
    .map(input=>String(input.value||"").trim()).filter(Boolean);
}
async function authenticate(mode){
  if(!supabaseClient){
    const message="O serviço de contas Supabase não está disponível nesta instalação.";
    if(mode==="login")setAuthFeedback(message,true);else setSignupFeedback(message,true);
    return;
  }
  const isSignup=mode!=="login";
  const email=String($(isSignup?"#signupEmail":"#authEmail")?.value||"").trim().toLowerCase();
  const password=String($(isSignup?"#signupPassword":"#authPassword")?.value||"");
  const confirmPassword=String($("#signupConfirmPassword")?.value||"");
  const displayName=String($("#signupDisplayName")?.value||"").trim();
  const username=String($("#signupUsername")?.value||"").trim().toLowerCase();
  const preferredLanguage=String($("#signupPreferredLanguage")?.value||"pt-AO");
  const feedback=isSignup?setSignupFeedback:setAuthFeedback;
  feedback("");
  if(!email||!password){feedback("Preencha o email e a palavra-passe.",true);return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){feedback("Introduza um endereço de email válido.",true);return;}
  if(isSignup){
    if(displayName.length<2||displayName.length>80){feedback("O nome de apresentação deve ter entre 2 e 80 caracteres.",true);return;}
    if(!/^[a-z0-9._-]{3,24}$/.test(username)){feedback("O nome de utilizador deve ter 3 a 24 caracteres e utilizar apenas letras, números, ponto, hífen ou underscore.",true);return;}
    if(password.length<8){feedback("A palavra-passe deve ter pelo menos 8 caracteres.",true);return;}
    if(password!==confirmPassword){feedback("As palavras-passe não coincidem.",true);return;}
  }else if(!password){
    feedback("Introduza a sua palavra-passe.",true);return;
  }

  if(isSignup&&signupConfirmationPendingEmail&&signupConfirmationPendingEmail.toLowerCase()!==email){
    resetSignupConfirmationState();
  }
  setAuthBusy(true);
  feedback(isSignup?(signupConfirmationPendingEmail?"A reenviar a confirmação…":"A criar a sua conta…"):"A iniciar sessão…");
  let signupCooldownSeconds=0;
  try{
    if(!isSignup){
      const {error}=await supabaseClient.auth.signInWithPassword({email,password});
      if(error)throw error;
      setAuthFeedback("Sessão iniciada. A preparar a sua área de trabalho…");
    }else if(signupConfirmationPendingEmail&&signupConfirmationPendingEmail.toLowerCase()===email){
      const {error}=await supabaseClient.auth.resend({
        type:"signup",
        email,
        options:{emailRedirectTo:window.location.origin+window.location.pathname}
      });
      if(error)throw error;
      signupCooldownSeconds=60;
      setSignupFeedback("Novo email de confirmação solicitado. Verifique a caixa de entrada e a pasta de Spam.");
    }else{
      const profileMetadata={
        display_name:displayName,
        username,
        preferred_language:preferredLanguage,
        programming_level:document.querySelector('input[name="programmingLevel"]:checked')?.value||null,
        development_interests:authCheckedValues("developmentInterests"),
        known_technologies:authCheckedValues("knownTechnologies"),
        learning_technologies:authCheckedValues("learningTechnologies"),
        learning_goals:authCheckedValues("learningGoals")
      };
      let previewClaimNonce="";
      if(window.luzaPreviewMode){
        const nonceBytes=crypto.getRandomValues(new Uint8Array(32));
        previewClaimNonce=Array.from(nonceBytes,byte=>byte.toString(16).padStart(2,"0")).join("");
        // Este nonce apenas prova a criação recente desta conta; a autorização final
        // é gravada exclusivamente pelo Edge Function em app_metadata.
        profileMetadata.luza_preview_claim_nonce=previewClaimNonce;
      }
      const {data,error}=await supabaseClient.auth.signUp({
        email,
        password,
        options:{
          data:profileMetadata,
          emailRedirectTo:window.location.origin+window.location.pathname
        }
      });
      if(error)throw error;
      if(window.luzaPreviewMode&&data.user?.id&&previewClaimNonce&&
          (!Array.isArray(data.user.identities)||data.user.identities.length>0)){
        if(typeof window.luzaCompletePreviewClaim!=="function"){
          throw new Error("A marcação segura de contas de Preview não está disponível. A conta foi criada; tenta novamente depois de actualizar a página.");
        }
        await window.luzaCompletePreviewClaim(data.user);
      }
      if(!data.session){
        if(Array.isArray(data.user?.identities)&&data.user.identities.length===0){
          setSignupFeedback("Já existe uma conta com este email. Tente iniciar sessão ou recuperar a palavra-passe.",true);
        }else{
          signupConfirmationPendingEmail=email;
          signupCooldownSeconds=60;
          setSignupFeedback("Conta criada. Enviámos um email de confirmação. Abra a mensagem para validar o endereço e depois inicie sessão. O reenvio ficará disponível após a contagem.");
        }
      }else{
        resetSignupConfirmationState();
        setSignupFeedback("Conta criada. A preparar a sua área de trabalho…");
      }
    }
  }catch(error){
    console.error("Supabase Auth:",error);
    const code=String(error?.code||error?.error_code||"");
    const message=String(error?.message||"");
    if(isSignup&&(code==="over_email_send_rate_limit"||/for security purposes, you can only request this after/i.test(message))){
      signupConfirmationPendingEmail=email;
      const match=message.match(/after\s+(\d+)\s+seconds?/i);
      signupCooldownSeconds=match?Number(match[1]):60;
    }
    if(isSignup&&(/profiles_username_lower_unique|duplicate key value.*username/i.test(message)||code==="23505")){
      setSignupFeedback("Este nome de utilizador já está a ser utilizado. Escolhe outro e tenta novamente.",true);
    }else{
      feedback(translateAuthError(error),true);
    }
  }finally{
    setAuthBusy(false);
    if(isSignup&&signupCooldownSeconds>0)startSignupConfirmationCooldown(signupCooldownSeconds);
  }
}
async function requestPasswordRecovery(){
  if(!supabaseClient){setAuthFeedback("O serviço de contas não está disponível.",true);return;}
  const email=$("#authEmail")?.value.trim()||"";
  if(!email){setAuthFeedback("Introduza primeiro o email da sua conta.",true);$("#authEmail")?.focus();return;}
  setAuthBusy(true);setAuthFeedback("A preparar o pedido de recuperação…");
  try{
    const {error}=await supabaseClient.auth.resetPasswordForEmail(email,{
      redirectTo:window.location.origin+window.location.pathname
    });
    if(error)throw error;
    setAuthFeedback("Se este endereço estiver associado a uma conta, receberá um email com as instruções para redefinir a palavra-passe.");
  }catch(error){console.error("Supabase password recovery:",error);setAuthFeedback(translateAuthError(error),true);}
  finally{setAuthBusy(false);}
}
function showPasswordRecovery(){
  passwordRecoveryMode=true;
  document.body.classList.remove("auth-signup-mode");
  document.body.classList.add("auth-required");
  $("#authLoginView").hidden=true;
  $("#authSignupView").hidden=true;
  $("#passwordRecoveryPanel").hidden=false;
  $("#localModeBtn").hidden=true;
  $("#passwordRecoveryStatus").textContent="O link foi validado. Defina uma nova palavra-passe.";
  $("#authNewPassword")?.focus();
}
async function completePasswordRecovery(event){
  event.preventDefault();
  const password=$("#authNewPassword")?.value||"";
  const confirmPassword=$("#authConfirmPassword")?.value||"";
  const status=$("#passwordRecoveryStatus");
  if(password.length<8){status.textContent="A palavra-passe deve ter pelo menos 8 caracteres.";return;}
  if(password!==confirmPassword){status.textContent="As palavras-passe não coincidem.";return;}
  setAuthBusy(true);status.textContent="A actualizar a palavra-passe…";
  try{
    const {error}=await supabaseClient.auth.updateUser({password});
    if(error)throw error;
    const {data,error:sessionError}=await supabaseClient.auth.getSession();
    if(sessionError)throw sessionError;
    passwordRecoveryMode=false;
    showAuthLoginView();
    $("#authNewPassword").value="";
    $("#authConfirmPassword").value="";
    status.textContent="";
    await syncSupabaseSession(data.session,"USER_UPDATED");
    toast("Palavra-passe actualizada com sucesso.");
  }catch(error){console.error("Supabase password update:",error);status.textContent=translateAuthError(error);}
  finally{setAuthBusy(false);}
}
function showAuthLoginView(){
  document.body.classList.remove("auth-signup-mode");
  $("#authLoginView").hidden=false;
  $("#authSignupView").hidden=true;
  $("#passwordRecoveryPanel").hidden=true;
  $("#forgotPasswordBtn").hidden=false;
}
function showAuthSignupView(){
  document.body.classList.add("auth-signup-mode");
  $("#authLoginView").hidden=true;
  $("#authSignupView").hidden=false;
  $("#passwordRecoveryPanel").hidden=true;
  $("#signupDisplayName")?.focus();
}
$("#authForm")?.addEventListener("submit",event=>{event.preventDefault();authenticate("login");});
$("#signupForm")?.addEventListener("submit",event=>{event.preventDefault();authenticate("signup");});
$("#showSignupView")?.addEventListener("click",showAuthSignupView);
$("#backToLogin")?.addEventListener("click",showAuthLoginView);
$("#goToLogin")?.addEventListener("click",showAuthLoginView);
$("#authEmail")?.addEventListener("input",event=>{
  const value=String(event.target?.value||"").trim();
  if(signupConfirmationPendingEmail&&value.toLowerCase()!==signupConfirmationPendingEmail.toLowerCase())resetSignupConfirmationState();
});
$("#signupEmail")?.addEventListener("input",event=>{
  const value=String(event.target?.value||"").trim();
  if(signupConfirmationPendingEmail&&value.toLowerCase()!==signupConfirmationPendingEmail.toLowerCase())resetSignupConfirmationState();
});
$("#forgotPasswordBtn")?.addEventListener("click",requestPasswordRecovery);
$("#passwordRecoveryForm")?.addEventListener("submit",completePasswordRecovery);
$("#cancelPasswordRecoveryBtn")?.addEventListener("click",async()=>{
  if(supabaseClient)await supabaseClient.auth.signOut();
  passwordRecoveryMode=false;
  showAuthLoginView();
  showAuthGate("Entre na sua conta para continuar.");
});
$("#authPassword")?.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();authenticate("login");}});

function userCollection(name,uid=currentUser?.uid){
  if(!uid||!cloudDataDb)throw new Error("Não há uma conta activa ligada à base de dados.");
  return cloudDataDb.collection("users").doc(String(uid)).collection(name);
}
function readProjectIdList(base,uid=currentUser?.uid){
  const value=readAccountJSON(base,uid,[]);return Array.isArray(value)?value.map(String):[];
}
function updateProjectIdList(base,id,add,uid=currentUser?.uid){
  if(!uid||!id)return;
  const values=new Set(readProjectIdList(base,uid));
  if(add)values.add(String(id));else values.delete(String(id));
  writeAccountJSON(base,[...values],uid);
}
function timestampOf(value){const n=Date.parse(value||"");return Number.isFinite(n)?n:0;}

async function loadCloudData(uid=currentUser?.uid){
  if(!uid||!cloudDataDb)return;
  // Cache privada desta conta é a cópia de recuperação se a nuvem estiver temporariamente indisponível.
  const cachedProjects=projects.map(normalizeProject);
  const cachedProgress={...courseProgress};
  const cachedLearningProgress={...learningProgress};
  const cachedChallenges=[...completedChallenges];
  const pendingIds=new Set(readProjectIdList("luzacode_pending_projects",uid));
  const pendingCourseIds=new Set(readProjectIdList("luzacode_pending_course_progress",uid));
  const pendingLearningIds=new Set(readProjectIdList("luzacode_pending_learning_progress",uid));
  const pendingChallengeIds=new Set(readProjectIdList("luzacode_pending_challenges",uid));
  const deletedIds=new Set(readProjectIdList("luzacode_deleted_project_ids",uid));
  try{
    const [cpSnap,chSnap,psSnap]=await Promise.all([
      userCollection("course_progress",uid).get(),
      userCollection("challenge_progress",uid).get(),
      userCollection("projects",uid).get()
    ]);
    if(!currentUser||currentUser.uid!==uid)return;
    const cloudMap=new Map();
    const rawCloudProjectIds=new Set();
    psSnap.forEach(doc=>{
      rawCloudProjectIds.add(String(doc.id));
      if(deletedIds.has(String(doc.id)))return;
      const x=doc.data();
      cloudMap.set(String(doc.id),normalizeProject({id:doc.id,name:x.name,description:x.description||"",lang:x.language||"html",code:x.code||"",files:Array.isArray(x.files)?x.files:undefined,folders:Array.isArray(x.folders)?x.folders:[],favorite:!!x.favorite,updated:x.updated_at||x.created_at||new Date().toISOString(),created:x.created_at||x.updated_at||new Date().toISOString(),projectType:x.projectType||x.project_type||"",templateId:x.templateId||x.template_id||"",framework:x.framework||"",runtimeTarget:x.runtimeTarget||x.runtime_target||"",runtimeReady:x.runtimeReady}));
    });
    const merged=new Map(cloudMap);
    for(const cached of cachedProjects){
      const id=String(cached.id||"");if(!id||deletedIds.has(id))continue;
      const remote=merged.get(id);
      // Só ressuscitar um projecto ausente da nuvem se existir uma gravação local pendente.
      if(!remote&&pendingIds.has(id)){merged.set(id,cached);continue;}
      if(remote&&timestampOf(cached.updated)>timestampOf(remote.updated)&&pendingIds.has(id))merged.set(id,cached);
    }
    projects=[...merged.values()].sort((a,b)=>timestampOf(b.updated)-timestampOf(a.updated));

    const cloudProgress={},cloudLearningProgress={};
    cpSnap.forEach(doc=>{
      const x=doc.data(),courseId=String(x.course_id??doc.id??"");
      if(courseId.startsWith("learning-v1:")){
        const trackId=courseId.slice("learning-v1:".length);
        if(trackId)cloudLearningProgress[trackId]=normalizeLearningProgressMap({[trackId]:x.progress||{}})[trackId]||{
          completedLessons:[],completedExercises:[],projectMilestones:{},lastLessonId:null,updatedAt:String(x.updated_at||"")
        };
      }else if(x.course_id!==undefined)cloudProgress[courseId]=Number(x.exercises_completed)||0;
    });
    // Os cursos antigos mantêm o formato numérico. O Manual novo usa registos isolados learning-v1.
    courseProgress={...cloudProgress};
    for(const [id,value] of Object.entries(cachedProgress)){
      if(pendingCourseIds.has(String(id)))courseProgress[id]=Number(value)||0;
      else if(!(id in courseProgress))courseProgress[id]=Number(value)||0;
    }
    for(const id of pendingCourseIds){if(!(id in courseProgress))courseProgress[id]=0;}
    learningProgress={...cloudLearningProgress};
    for(const [id,value] of Object.entries(cachedLearningProgress)){
      const remote=learningProgress[id];
      const pending=pendingLearningIds.has("learning-v1:"+id);
      if(!remote||pending||Date.parse(value.updatedAt||"")>Date.parse(remote.updatedAt||""))learningProgress[id]=value;
    }
    const cloudChallenges=[];
    chSnap.forEach(doc=>{const x=doc.data();if(x.completed)cloudChallenges.push(Number(x.challenge_id));});
    completedChallenges=[...new Set([...cloudChallenges,...cachedChallenges].map(Number).filter(Number.isFinite))];

    storeProjects();storeCourseProgress();storeLearningProgress(uid);storeCompletedChallenges();
    if(projects.length)markStarterProjectCreated(uid);

    // Tentar recuperar automaticamente gravações que ficaram pendentes nesta conta.
    for(const id of pendingIds){
      if(deletedIds.has(id))continue;
      const project=projects.find(p=>String(p.id)===id);
      if(project){void syncProjectToCloud(project);}
      else if(!cloudMap.has(id))updateProjectIdList("luzacode_pending_projects",id,false,uid);
    }
    for(const id of pendingCourseIds)void syncCourseToCloud(id);
    for(const docId of pendingLearningIds){
      if(!docId.startsWith("learning-v1:"))continue;
      const trackId=docId.slice("learning-v1:".length);
      if(learningProgress[trackId])void syncLearningProgressToCloud(trackId,uid);
      else updateProjectIdList("luzacode_pending_learning_progress",docId,false,uid);
    }
    for(const id of pendingChallengeIds){const numeric=Number(id);if(Number.isFinite(numeric))void syncChallengeToCloud(numeric,completedChallenges.includes(numeric));}
    // Reaplicar eliminações pendentes sem mostrar os projectos eliminados ao utilizador.
    for(const id of deletedIds){
      if(rawCloudProjectIds.has(id))void deleteProjectFromCloud(id,uid);
      else updateProjectIdList("luzacode_deleted_project_ids",id,false,uid);
    }
    // Se o cache da conta tinha projectos removidos noutro dispositivo, actualizar o cache para reflectir a nuvem.
    renderProjects();renderCourses();renderChallenges();
  }catch(error){
    console.error("Erro ao carregar dados do Supabase:",error);
    if(currentUser?.uid===uid){
      // Não substituir listas locais válidas por arrays vazios quando a rede falha.
      projects=cachedProjects;courseProgress=cachedProgress;completedChallenges=cachedChallenges;
      renderProjects();renderCourses();renderChallenges();
      toast("A nuvem não respondeu. Foram mantidos os dados locais desta conta.");
    }
  }
}

let lastProjectSyncPromise=Promise.resolve(true);
const projectSyncQueues=new Map();
function syncProjectToCloud(project){
  const uid=currentUser?.uid;
  if(!uid||!cloudDataDb||!project)return Promise.resolve(false);
  let snapshot;
  try{snapshot=normalizeProject(JSON.parse(JSON.stringify(project)));}catch(error){console.error("Não foi possível preparar o projecto para sincronização:",error);return Promise.resolve(false);}
  const id=String(snapshot.id||createNodeId("project"));snapshot.id=id;
  const key=String(uid)+":"+id;
  const previous=projectSyncQueues.get(key)||Promise.resolve(true);
  let queued;
  const attempt=previous.catch(()=>false).then(()=>syncProjectSnapshotToCloud(snapshot,uid,()=>projectSyncQueues.get(key)===queued));
  queued=attempt.finally(()=>{if(projectSyncQueues.get(key)===queued)projectSyncQueues.delete(key);});
  projectSyncQueues.set(key,queued);
  return queued;
}
async function syncProjectSnapshotToCloud(project,uid,isLatest){
  if(!uid||!cloudDataDb||!project)return false;
  const id=String(project.id);
  updateProjectIdList("luzacode_pending_projects",id,true,uid);
  const payload={name:project.name||"Meu projeto",description:String(project.description||""),language:project.lang||"html",code:project.code||getPrimaryFile(project)?.content||"",files:project.files||[],folders:project.folders||[],favorite:!!project.favorite,projectType:project.projectType||"website",templateId:project.templateId||"legacy-html",framework:project.framework||"",runtimeTarget:project.runtimeTarget||"browser",runtimeReady:project.runtimeReady!==false,templateVersion:project.templateVersion||"",setupCommand:project.setupCommand||"",packageName:project.packageName||"",updated_at:project.updated||new Date().toISOString(),created_at:project.created||project.updated||new Date().toISOString()};
  // Os ficheiros binários e de texto grande são transferidos pelo adaptador
  // Supabase Storage. Mantemos aqui apenas o limite por ficheiro, não um limite
  // artificial para o tamanho total do projecto.
  const maxCloudFileBytes=25*1024*1024;
  for(const file of payload.files){
    const content=String(file.content??"");
    const measured=Number(file.size)|| (file.binary?Math.floor(content.length*0.75):new TextEncoder().encode(content).byteLength);
    if(measured>maxCloudFileBytes){
      if(currentUser?.uid===uid&&isLatest())toast("O ficheiro “"+(file.name||file.id)+"” ultrapassa o limite de 25 MB por ficheiro. A cópia local foi preservada.");
      return false;
    }
  }
  try{
    const ref=cloudDataDb.collection("users").doc(String(uid)).collection("projects").doc(id);
    await ref.set(payload,{merge:true});
    if(currentUser?.uid===uid){
      const deletedIds=new Set(readProjectIdList("luzacode_deleted_project_ids",uid));
      if(deletedIds.has(id)){
        // A deletion may race with an earlier save. Honor the tombstone and delete again.
        await ref.delete();
        updateProjectIdList("luzacode_pending_projects",id,false,uid);
        return true;
      }
      if(isLatest()){
        updateProjectIdList("luzacode_pending_projects",id,false,uid);
        writeAccountJSON("luzacode_projects_v1",projects,uid);
      }
    }
    return true;
  }catch(error){
    console.error("Erro ao guardar projecto no Supabase:",error);
    if(currentUser?.uid===uid&&isLatest())toast("O projecto ficou guardado localmente, mas a sincronização falhou. A tentativa permanece pendente e será repetida quando voltar a entrar.");
    return false;
  }
}
async function deleteProjectFromCloud(id,uid=currentUser?.uid){
  if(!uid||!cloudDataDb||!id)return false;
  const projectId=String(id),key=String(uid)+":"+projectId;
  try{
    const ref=cloudDataDb.collection("users").doc(String(uid)).collection("projects").doc(projectId);
    await ref.delete();
    const queued=projectSyncQueues.get(key);
    if(queued){try{await queued;}catch{};await ref.delete();}
    updateProjectIdList("luzacode_pending_projects",projectId,false,uid);
    updateProjectIdList("luzacode_deleted_project_ids",projectId,false,uid);
    return true;
  }catch(error){console.error("Erro ao apagar projecto no Supabase:",error);return false;}
}
async function syncCourseToCloud(id){
  const uid=currentUser?.uid;if(!uid||!cloudDataDb)return false;
  updateProjectIdList("luzacode_pending_course_progress",id,true,uid);
  try{
    await userCollection("course_progress",uid).doc(String(id)).set({course_id:id,exercises_completed:Number(courseProgress[id])||0,updated_at:new Date().toISOString()},{merge:true});
    if(currentUser?.uid===uid)updateProjectIdList("luzacode_pending_course_progress",id,false,uid);
    return true;
  }catch(error){console.error("Erro ao guardar progresso do curso:",error);return false;}
}
async function syncChallengeToCloud(id,completed){
  const uid=currentUser?.uid;if(!uid||!cloudDataDb)return false;
  updateProjectIdList("luzacode_pending_challenges",id,true,uid);
  try{
    await userCollection("challenge_progress",uid).doc(String(id)).set({challenge_id:Number(id),completed:!!completed,completed_at:completed?new Date().toISOString():null},{merge:true});
    if(currentUser?.uid===uid)updateProjectIdList("luzacode_pending_challenges",id,false,uid);
    return true;
  }catch(error){console.error("Erro ao guardar progresso do desafio:",error);return false;}
}

function clearActiveAccountMemory(){
  if(typeof aiCloudSyncTimer!=="undefined"&&aiCloudSyncTimer){clearTimeout(aiCloudSyncTimer);aiCloudSyncTimer=null;}
  if(typeof aiLoadedAccount!=="undefined")aiLoadedAccount="";
  if(typeof aiConversations!=="undefined")aiConversations=[];
  if(typeof aiPermissionStore!=="undefined")aiPermissionStore={global:null,projects:{}};
  if(typeof aiActiveByScope!=="undefined")aiActiveByScope={};
  if(typeof aiPending!=="undefined")aiPending={global:[],project:[],learning:[]};
  if(typeof learningAIContext!=="undefined")learningAIContext=null;
  aiCloudPermissionRows=[];
  projects=[];courseProgress={};learningProgress={};completedChallenges=[];starterProjectAlreadyCreated=false;starterTemplateDraftUsed=false;
  recoveryDraftPromptShownFor="";
  lastProjectSyncPromise=Promise.resolve(true);
  resetEditor(false);renderProjects();renderCourses();renderChallenges();updateAccountUI();
}
function showAuthGate(message="Entre na sua conta para continuar.",isError=false){
  document.body.classList.add("auth-required");
  if(!passwordRecoveryMode)showAuthLoginView();
  setAuthFeedback(message,isError);
  updateAccountUI();
}
function handleSupabaseSessionPreparationError(error,session){
  console.error("Não foi possível preparar a sessão Supabase:",error);
  const sessionUid=String(session?.user?.id||"");
  // Uma falha secundária da interface não pode transformar uma sessão válida
  // numa falsa falha de autenticação nem obrigar o utilizador a entrar de novo.
  if(sessionUid&&currentUser?.uid===sessionUid){
    document.body.classList.remove("auth-required","public-profile-route");
    setAuthFeedback("");
    updateAccountUI();
    try{showPage("home");}
    catch(pageError){console.error("A sessão foi iniciada, mas a página inicial não abriu:",pageError);}
    toast("A sessão foi iniciada, mas parte da área de trabalho não terminou de carregar. Actualize a página para tentar novamente.");
    return;
  }
  showAuthGate("Não foi possível carregar a sua conta. Tente novamente.",true);
}
function showLegacyImportPrompt(uid){
  const hasLegacyProgress=legacyLocalCourseProgress&&typeof legacyLocalCourseProgress==="object"&&Object.keys(legacyLocalCourseProgress).length>0;
  const hasLegacyChallenges=Array.isArray(legacyLocalCompletedChallenges)&&legacyLocalCompletedChallenges.length>0;
  if(!uid||(!legacyLocalProjects.length&&!hasLegacyProgress&&!hasLegacyChallenges))return;
  const decisionKey=`luzacode_legacy_import_decision_user_${uid}`;
  if(localStorage.getItem(decisionKey))return;
  const backdrop=$("#legacyImportPrompt");if(!backdrop)return;
  const parts=[];
  if(legacyLocalProjects.length)parts.push(`${legacyLocalProjects.length} projecto(s)`);
  if(hasLegacyProgress)parts.push("progresso de cursos");
  if(hasLegacyChallenges)parts.push("desafios concluídos");
  $("#legacyImportDescription").textContent=`Foram encontrados ${parts.join(", ")} guardados por uma versão anterior do LUZACODE neste navegador. Como esses dados não indicam com segurança a que conta pertencem, não serão associados automaticamente. Só os importe se reconhecer que são seus.`;
  $("#legacyImportConsent").checked=false;$("#legacyImportConfirm").disabled=true;backdrop.hidden=false;
  const consent=$("#legacyImportConsent"),confirmBtn=$("#legacyImportConfirm"),skipBtn=$("#legacyImportSkip");
  consent.onchange=()=>{confirmBtn.disabled=!consent.checked;};
  skipBtn.onclick=()=>{localStorage.setItem(decisionKey,"kept-separate");backdrop.hidden=true;};
  confirmBtn.onclick=async()=>{
    if(!consent.checked||currentUser?.uid!==uid)return;
    confirmBtn.disabled=true;confirmBtn.textContent="A importar…";
    try{
      const imported=legacyLocalProjects.map(old=>{
        const n=normalizeProject(old);const now=new Date().toISOString();
        return normalizeProject({...n,id:createNodeId("project"),created:n.created||now,updated:n.updated||now});
      });
      const byId=new Map(projects.map(project=>[String(project.id),project]));
      for(const project of imported)byId.set(String(project.id),project);
      projects=[...byId.values()];
      const oldProgress=legacyLocalCourseProgress&&typeof legacyLocalCourseProgress==="object"?legacyLocalCourseProgress:{};
      for(const [key,value] of Object.entries(oldProgress))courseProgress[key]=Math.max(Number(courseProgress[key])||0,Number(value)||0);
      if(Array.isArray(legacyLocalCompletedChallenges))completedChallenges=[...new Set([...completedChallenges,...legacyLocalCompletedChallenges].map(Number).filter(Number.isFinite))];
      storeProjects();storeCourseProgress();storeCompletedChallenges();
      if(projects.length)markStarterProjectCreated(uid);
      for(const project of imported){updateProjectIdList("luzacode_pending_projects",project.id,true,uid);await syncProjectToCloud(project);}
      for(const id of Object.keys(courseProgress))await syncCourseToCloud(id);
      for(const id of completedChallenges)await syncChallengeToCloud(Number(id),true);
      localStorage.setItem(decisionKey,"imported");backdrop.hidden=true;renderProjects();toast("Projectos antigos importados para esta conta.");
    }catch(error){console.error(error);confirmBtn.disabled=false;confirmBtn.textContent="Tentar importar novamente";toast("Não foi possível concluir a importação. Os dados antigos continuam preservados.");}
  };
}
async function enterLocalMode(){
  localOnlyMode=true;currentUser=null;
  await restoreAccountBackupFromIndexedDB("guest");
  loadAccountCache("guest");
  const hasLegacyGuestData=legacyLocalProjects.length>0||Object.keys(legacyLocalCourseProgress||{}).length>0||(Array.isArray(legacyLocalCompletedChallenges)&&legacyLocalCompletedChallenges.length>0);
  if(!projects.length&&hasLegacyGuestData&&localStorage.getItem("luzacode_guest_legacy_migrated_v1")!=="1"){
    projects=legacyLocalProjects.map(old=>normalizeProject({...old,id:String(old.id||createNodeId("project"))}));
    courseProgress=legacyLocalCourseProgress&&typeof legacyLocalCourseProgress==="object"?{...legacyLocalCourseProgress}:{};
    completedChallenges=Array.isArray(legacyLocalCompletedChallenges)?[...legacyLocalCompletedChallenges]:[];
    storeProjects();storeCourseProgress();storeCompletedChallenges();
    if(projects.length)markStarterProjectCreated("guest");
    try{localStorage.setItem("luzacode_guest_legacy_migrated_v1","1");}catch(error){console.warn(error);}
  }
  document.body.classList.remove("auth-required");setAuthFeedback("");
  resetEditor(!starterProjectAlreadyCreated&&projects.length===0);renderProjects();renderManual();renderCourses();renderChallenges();updateAccountUI();showPage("home");
  await restoreRecoveryDraft("guest");
}
$("#localModeBtn")?.addEventListener("click",enterLocalMode);

function initSupabaseAuth(){
  document.body.classList.add("auth-required");
  updateAccountUI();
  const previewNotice=$("#previewEnvironmentNotice");
  if(previewNotice)previewNotice.hidden=!window.luzaPreviewMode;
  if(!supabaseClient){
    cloudReady=false;
    $("#localModeBtn").hidden=false;
    setAuthFeedback(window.luzaSupabaseError||"O serviço Supabase não está disponível. Pode continuar em modo local.",true);
    $("#authStatus").textContent="O modo local guarda os dados apenas neste navegador.";
    return;
  }
  firebaseApp=null;firebaseAuth=null;
  cloudDataDb=window.luzaSupabaseData?.createDataAdapter(supabaseClient)||null;
  if(!cloudDataDb){
    cloudReady=false;
    $("#localModeBtn").hidden=false;
    setAuthBusy(false);
    setAuthFeedback("A camada de dados Supabase não foi carregada. Pode continuar em modo local.",true);
    $("#authStatus").textContent="Os dados na nuvem estão indisponíveis nesta instalação.";
    return;
  }
  cloudReady=true;
  $("#localModeBtn").hidden=true;
  setAuthBusy(true);
  setAuthFeedback("");
  $("#authStatus").textContent="A verificar a sua sessão Supabase…";

  const {data,error}=supabaseClient.auth.onAuthStateChange((event,session)=>{
    if(event==="PASSWORD_RECOVERY"){
      showPasswordRecovery();
      return;
    }
    // O callback do Auth deve ser síncrono; a recuperação de dados corre fora dele.
    Promise.resolve().then(()=>syncSupabaseSession(session,event)).catch(error=>{
      handleSupabaseSessionPreparationError(error,session);
    });
  });
  if(error){
    console.error("Não foi possível observar a sessão Supabase:",error);
    setAuthBusy(false);
    $("#localModeBtn").hidden=false;
    setAuthFeedback("Não foi possível iniciar o serviço de contas. Pode continuar em modo local.",true);
    return;
  }
  window.luzacodeAuthSubscription=data.subscription;
  setAuthBusy(false);
  $("#authStatus").textContent="Entre ou crie uma conta para começar.";
}

async function handleAccountAction(){
  if(localOnlyMode){
    if(editorDirty){
      const saveFirst=confirm("Existem alterações por guardar. Clique em OK para guardar e terminar sessão, ou Cancelar para continuar a editar.");
      if(!saveFirst)return;
      const saved=await saveProject();if(!saved)return;
    }
    await lastProjectSyncPromise;
    localOnlyMode=false;await clearRecoveryDraft("guest");clearActiveAccountMemory();showAuthGate("Entre na sua conta para continuar.");return;
  }
  if(currentUser){
    if(editorDirty){
      const saveFirst=confirm("Existem alterações por guardar. Clique em OK para guardar e terminar sessão, ou Cancelar para continuar a editar.");
      if(!saveFirst)return;
      const saved=await saveProject();if(!saved)return;
    }
    await lastProjectSyncPromise;
    try{const {error}=await supabaseClient.auth.signOut();if(error)throw error;}catch(error){console.error(error);toast("Não foi possível terminar a sessão. Tente novamente.");}
  }else showAuthModal();
}
document.querySelectorAll(".account-action").forEach(button=>button.addEventListener("click",handleAccountAction));
initSupabaseAuth();

function showPage(id){
  $$(".page").forEach(p=>p.classList.remove("active"));
  const page=$("#"+id); if(!page)return;
  page.classList.add("active");
  $$(".nav-item[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
  if(["edit","projects","favorites"].includes(id)) renderProjects();
  if(id==="manual") renderManual();
  if(id==="courses") renderCourses();
  if(id==="challenges") renderChallenges();
  if(id==="settings") updateAccountUI();
  if(id==="profile"){
    if(profilePublicMode&&activePublicProfile)renderProfessionalProfile();
    else void loadProfessionalProfile();
  }
  closeProfileMenu();
  window.scrollTo({top:0,behavior:"smooth"});
  if(id==="ai"&&aiProjectTestTarget)void aiHandleProjectTestReturn();
}
$$( ".nav-item[data-page]" ).forEach(b=>b.onclick=()=>showPage(b.dataset.page));
$( "[data-go]" ).forEach(b=>b.onclick=()=>showPage(b.dataset.go));
window.addEventListener("luzacode:ai-project-test-return",()=>showPage("ai"));

function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200);
}

function createNodeId(prefix="node"){
  if(window.crypto&&typeof window.crypto.randomUUID==="function") return `${prefix}_${window.crypto.randomUUID()}`;
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2,9)}`;
}

function getFileExtension(name){
  const value=String(name||"").trim().toLowerCase().split(/[\\/]/).pop();
  const dot=value.lastIndexOf(".");
  if(dot<0) return "";
  if(dot===0&&value.indexOf(".",1)<0) return value.slice(1);
  return value.slice(dot+1);
}
function isMarkdownFileName(name){
  const base=String(name||"").split(/[\\/]/).pop().toLowerCase();
  const ext=getFileExtension(base);
  return ["md","markdown","mdown","mkd"].includes(ext)||base==="readme"||base==="changelog"||base==="changes";
}
function isPlainTextFilename(name){
  const base=String(name||"").split(/[\\/]/).pop().trim().toLowerCase();
  if(!base)return false;
  const ext=getFileExtension(base);
  // Ficheiros web executáveis/visuais devem chegar ao respectivo ramo de pré-visualização,
  // mesmo que sejam texto no disco. Ser texto não significa que devam ser mostrados como texto.
  const previewableExtensions=new Set([
    "html","htm","css","js","mjs","cjs","jsx","ts","tsx","svg",
    "png","jpg","jpeg","gif","webp","avif","ico","bmp","tif","tiff",
    "mp3","wav","ogg","m4a","aac","mp4","webm","mov","ogv","avi",
    "woff","woff2","ttf","otf","pdf","zip","7z","rar","gz","bz2","xz","wasm"
  ]);
  if(previewableExtensions.has(ext)) return false;
  if(isMarkdownFileName(base)) return true;
  return !ext||isKnownTextFilename(base)||["gitignore","gitattributes","gitmodules","dockerignore","editorconfig","npmrc","nvmrc","prettierrc","eslintrc","env","example"].includes(ext);
}

function getFileLanguage(file){
  const ext=getFileExtension(file?.name);
  if(["js","mjs","cjs","jsx","ts","tsx"].includes(ext)) return "javascript";
  if(ext==="css") return "css";
  if(["html","htm"].includes(ext)) return "html";
  if(ext==="json") return "json";
  if(ext==="py") return "python";
  return "text";
}

function normalizeProjectLegacy(project){
  const p={...(project||{})};
  p.id=String(p.id||createNodeId("project"));
  p.name=p.name||"Meu projeto";
  p.description=String(p.description||"");
  p.lang=p.lang||p.language||"html";
  const allowedProjectTypes=new Set(["website","webapp","mobile","game2d","game3d","legacy"]);
  const allowedRuntimeTargets=new Set(["browser","node-build","expo-native"]);
  p.projectType=allowedProjectTypes.has(String(p.projectType||""))?String(p.projectType):"legacy";
  p.templateId=String(p.templateId||"legacy-html").slice(0,80);
  p.framework=String(p.framework||"HTML + CSS + JavaScript").slice(0,80);
  p.runtimeTarget=allowedRuntimeTargets.has(String(p.runtimeTarget||""))?String(p.runtimeTarget):(p.projectType==="legacy"?"browser":"node-build");
  p.runtimeReady=p.runtimeReady===undefined?p.runtimeTarget==="browser":p.runtimeReady===true;
  p.templateVersion=String(p.templateVersion||"").slice(0,80);
  p.setupCommand=String(p.setupCommand||"").slice(0,120);
  p.packageName=String(p.packageName||"").slice(0,80);
  p.favorite=!!p.favorite;
  p.updated=p.updated||new Date().toISOString();
  p.created=p.created||p.updated;

  const rawFolders=Array.isArray(project?.folders)?project.folders:[];
  const rawFiles=Array.isArray(project?.files)?project.files:[];
  p.folders=rawFolders.map((folder,i)=>({
    id:String(folder.id||createNodeId("folder")),
    name:cleanNodeName(folder.name||`pasta-${i+1}`),
    parentId:folder.parentId?String(folder.parentId):null,
    order:Number.isFinite(folder.order)?folder.order:i
  })).filter(folder=>folder.name);
  const folderIds=new Set(p.folders.map(folder=>folder.id));
  p.folders.forEach(folder=>{if(folder.parentId&&!folderIds.has(folder.parentId)) folder.parentId=null;});

  if(rawFiles.length){
    p.files=rawFiles.map((file,i)=>({
      id:String(file.id||createNodeId("file")),
      name:cleanNodeName(file.name||`arquivo-${i+1}.txt`),
      parentId:file.parentId?String(file.parentId):null,
      content:String(file.content??file.code??""),
      binary:!!file.binary,
      mimeType:String(file.mimeType||"application/octet-stream"),
      order:Number.isFinite(file.order)?file.order:i
    })).filter(file=>file.name);
  }else if(Array.isArray(project?.files)){
    p.files=[];
  }else if(String(p.code||"")){
    const filename=p.lang==="javascript"?"script.js":"index.html";
    p.files=[{id:createNodeId("file"),name:filename,parentId:null,content:String(p.code||defaultCode),order:0}];
  }else{
    p.files=[];
  }
  p.files.forEach(file=>{if(file.parentId&&!folderIds.has(file.parentId)) file.parentId=null;});
  const primary=getPrimaryFile(p);
  p.code=primary?.content||p.code||"";
  return p;
}
function normalizeProject(project){
  const typed=window.LuzaCodeEditorProjectLifecycle?.normalizeProject?.(project,{
    createId:createNodeId,
    now:new Date().toISOString(),
    defaultCode
  });
  return typed||normalizeProjectLegacy(project);
}

function cleanNodeName(name){
  const typed=window.LuzaCodeEditorProjectLifecycle?.cleanNodeName?.(name);
  return typeof typed==="string"?typed:cleanNodeNameLegacy(name);
}
function cleanNodeNameLegacy(name){
  let value=String(name??"")
    .normalize("NFC")
    .replace(/[\u0000-\u001f\u007f]/g,"")
    .replace(/[\\/:*?"<>|]/g,"-")
    .replace(/\s+/g," ")
    .trim();
  if(value==="."||value==="..") return "_";
  value=value.replace(/[. ]+$/g,"");
  if(!value) return "";
  // Evita nomes especiais do Windows que não podem ser extraídos de forma segura.
  if(/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i.test(value)) value=`_${value}`;
  return value;
}

function getPrimaryFile(project){
  const typed=window.LuzaCodeEditorProjectLifecycle?.getPrimaryFile?.(project);
  return typed||getPrimaryFileLegacy(project);
}
function getPrimaryFileLegacy(project){
  if(!project||!Array.isArray(project.files)) return null;
  const htmlFiles=project.files.filter(f=>["html","htm"].includes(getFileExtension(f.name))&&!f.binary);
  // Quando existem várias páginas, index.html na raiz é sempre a entrada principal preferida.
  return htmlFiles.find(f=>f.parentId===null&&String(f.name).toLowerCase()==="index.html")
    || htmlFiles.find(f=>f.parentId===null)
    || htmlFiles.find(f=>String(f.name).toLowerCase()==="index.html")
    || htmlFiles[0]
    || project.files[0]
    || null;
}

function getFolderById(id){
  return editorProject?.folders?.find(folder=>String(folder.id)===String(id))||null;
}

function expandFolderPath(folderId){
  let folder=getFolderById(folderId),guard=0;
  while(folder&&guard++<100){
    expandedFolderIds.add(String(folder.id));
    folder=folder.parentId?getFolderById(folder.parentId):null;
  }
}

function getFileById(id){
  return editorProject?.files?.find(file=>String(file.id)===String(id))||null;
}

function captureEditorState(){
  const editor=$("#codeEditor");
  const value=editor?.value||"";
  let projectCopy=null;
  if(editorProject){
    /* Copie superficielle des metadados: as strings dos ficheiros (incluindo binários grandes)
       são imutáveis e podem ser partilhadas entre snapshots do histórico. */
    projectCopy={...editorProject,
      folders:(editorProject.folders||[]).map(folder=>({...folder})),
      files:(editorProject.files||[]).map(file=>({...file}))
    };
    if(activeFileId){
      const active=projectCopy.files?.find(file=>String(file.id)===String(activeFileId));
      if(active&&!active.binary) active.content=value;
      const primary=getPrimaryFile(projectCopy);
      if(primary) projectCopy.code=primary.content||"";
    }
  }
  return {
    project:projectCopy,
    currentProjectId,
    activeFileId:activeFileId==null?null:String(activeFileId),
    selectedFolderId:selectedFolderId==null?null:String(selectedFolderId),
    openFileIds:normalizeEditorOpenTabs(window.openFileIds||[],activeFileId),
    expandedFolderIds:Array.from(expandedFolderIds),
    editorValue:value,
    editorReadOnly:!!editor?.readOnly,
    editorDirty:!!editorDirty,
    projectName:$("#projectName")?.value||"Meu projeto",
    language:$("#language")?.value||"html",
    selectionStart:editor?.selectionStart??0,
    selectionEnd:editor?.selectionEnd??0
  };
}

function sameRecordList(a,b,keys){
  if((a||[]).length!==(b||[]).length) return false;
  for(let i=0;i<(a||[]).length;i++){
    for(const key of keys) if(a[i]?.[key]!==b[i]?.[key]) return false;
  }
  return true;
}
function sameProjectState(a,b){
  const typed=window.LuzaCodeEditorHistory?.sameProjectState?.(a,b);
  if(typeof typed==="boolean")return typed;
  if(a===b) return true;
  if(!a||!b) return false;
  for(const key of ["id","name","lang","favorite","updated","created","code"]) if(a[key]!==b[key]) return false;
  return sameRecordList(a.folders,b.folders,["id","name","parentId","order"])
    &&sameRecordList(a.files,b.files,["id","name","parentId","content","binary","mimeType","order"]);
}
function snapshotProjectForRecovery(){
  if(!editorProject||!activeAccountId())return null;
  syncTextareaToActiveFile();
  editorProject.name=$("#projectName")?.value.trim()||editorProject.name||"Meu projeto";
  editorProject.lang=$("#language")?.value||editorProject.lang||"html";
  const primary=getPrimaryFile(editorProject);editorProject.code=primary?.content||"";
  const persistenceApi=window.LuzaCodeEditorPersistence;
  if(persistenceApi?.createRecoveryDraft){
    return persistenceApi.createRecoveryDraft({
      uid:String(activeAccountId()),savedAt:Date.now(),project:editorProject,
      currentProjectId,activeFileId,selectedFolderId,
      openFileIds:normalizeEditorOpenTabs(window.openFileIds||[],activeFileId),
      expandedFolderIds:Array.from(expandedFolderIds),
      projectName:$("#projectName")?.value||editorProject.name,
      language:$("#language")?.value||editorProject.lang
    });
  }
  try{return {uid:String(activeAccountId()),savedAt:Date.now(),project:JSON.parse(JSON.stringify(editorProject)),currentProjectId:currentProjectId==null?null:String(currentProjectId),activeFileId:activeFileId==null?null:String(activeFileId),selectedFolderId:selectedFolderId==null?null:String(selectedFolderId),openFileIds:normalizeEditorOpenTabs(window.openFileIds||[],activeFileId),expandedFolderIds:Array.from(expandedFolderIds),projectName:$("#projectName")?.value||editorProject.name,language:$("#language")?.value||editorProject.lang,dirty:true};}catch(error){console.warn("Não foi possível criar um rascunho de recuperação:",error);return null;}
}
function recoveryDraftLocalKey(uid){return `luzacode_recovery_draft_v1_user_${encodeURIComponent(String(uid))}`;}
function saveRecoveryDraftSync(draft=null){
  const uid=activeAccountId();if(!uid||!editorDirty||!editorProject)return false;
  const snapshot=draft||snapshotProjectForRecovery();if(!snapshot)return false;
  const serialized=window.LuzaCodeEditorPersistence?.serializeRecoveryDraft?.(snapshot)||JSON.stringify(snapshot);
  try{localStorage.setItem(recoveryDraftLocalKey(uid),serialized);return true;}
  catch(error){console.warn("A cópia síncrona de recuperação não pôde ser guardada:",error);return false;}
}
async function saveRecoveryDraftNow(){
  const uid=activeAccountId();if(!uid||!editorDirty||!editorProject)return false;
  const draft=snapshotProjectForRecovery();if(!draft)return false;
  const persistenceApi=window.LuzaCodeEditorPersistence;
  if(persistenceApi?.persistRecoveryDraft){
    const result=await persistenceApi.persistRecoveryDraft(draft,{
      writeIndexedDb:(serialized,savedAt)=>idbPutRecord("draft:"+String(uid),serialized,savedAt),
      writeLocalStorage:serialized=>localStorage.setItem(recoveryDraftLocalKey(uid),serialized)
    });
    if(result==="indexedDB"){recoveryBackupWarningShown=false;return true;}
    if(result==="localStorage"){
      if(!recoveryBackupWarningShown){recoveryBackupWarningShown=true;toast("O rascunho foi guardado no armazenamento alternativo do navegador. Recomenda-se exportar também um ZIP de segurança.");}
      return true;
    }
    if(!recoveryBackupWarningShown){recoveryBackupWarningShown=true;toast("Não foi possível guardar uma cópia automática de recuperação. Guarde o projecto manualmente e exporte um ZIP de segurança.");}
    return false;
  }
  try{await idbPutRecord("draft:"+String(uid),JSON.stringify(draft),draft.savedAt);recoveryBackupWarningShown=false;return true;}
  catch(error){
    console.warn("Não foi possível guardar o rascunho IndexedDB:",error);
    if(saveRecoveryDraftSync(draft)){if(!recoveryBackupWarningShown){recoveryBackupWarningShown=true;toast("O rascunho foi guardado no armazenamento alternativo do navegador. Recomenda-se exportar também um ZIP de segurança.");}return true;}
    if(!recoveryBackupWarningShown){recoveryBackupWarningShown=true;toast("Não foi possível guardar uma cópia automática de recuperação. Guarde o projecto manualmente e exporte um ZIP de segurança.");}
    return false;
  }
}
function scheduleRecoveryDraft(delay=700){
  if(!editorDirty||!editorProject||!activeAccountId())return;
  if(recoveryDraftTimer)clearTimeout(recoveryDraftTimer);
  recoveryDraftTimer=setTimeout(()=>{recoveryDraftTimer=null;void saveRecoveryDraftNow();},Math.max(0,delay));
}
async function clearRecoveryDraft(uid=activeAccountId()){
  if(!uid)return;
  if(recoveryDraftTimer){clearTimeout(recoveryDraftTimer);recoveryDraftTimer=null;}
  try{await idbDeleteRecord("draft:"+String(uid));}catch(error){console.warn("Não foi possível limpar o rascunho recuperável:",error);}
  try{localStorage.removeItem(recoveryDraftLocalKey(uid));}catch(error){console.warn("Não foi possível limpar a cópia alternativa do rascunho:",error);}
}
async function restoreRecoveryDraft(uid){
  if(!uid||recoveryDraftPromptShownFor===String(uid))return false;
  let record=null,indexedDbDraft=null,localDraft=null,draft=null;
  try{record=await idbGetRecord("draft:"+String(uid));indexedDbDraft=record?.serialized?JSON.parse(record.serialized):null;}catch(error){console.warn("Não foi possível procurar rascunhos em IndexedDB:",error);}
  try{
    const raw=localStorage.getItem(recoveryDraftLocalKey(uid));
    if(raw)localDraft=JSON.parse(raw);
  }catch(error){console.warn("Não foi possível ler a cópia alternativa do rascunho:",error);}
  const persistenceApi=window.LuzaCodeEditorPersistence;
  if(persistenceApi?.selectNewestRecoveryDraft){
    const selected=persistenceApi.selectNewestRecoveryDraft(indexedDbDraft,localDraft,String(uid));
    draft=selected?.draft||null;
  }else{
    draft=indexedDbDraft;
    if(localDraft&&(!draft||Number(localDraft.savedAt||0)>Number(draft.savedAt||record?.savedAt||0)))draft=localDraft;
    if(!draft||draft.uid!==String(uid)||!draft.dirty||!draft.project||!Array.isArray(draft.project.files))return false;
  }
  if(!draft)return false;
  const saved=draft.currentProjectId?projects.find(project=>String(project.id)===String(draft.currentProjectId)):null;
  const outdated=persistenceApi?.isRecoveryDraftOutdated
    ? persistenceApi.isRecoveryDraftOutdated(draft,saved)
    : !!(saved&&timestampOf(saved.updated)>=Number(draft.savedAt||record?.savedAt||0));
  if(outdated){await clearRecoveryDraft(uid);return false;}
  if(!editorDirty&&String(activeAccountId()||"")===String(uid)){
    recoveryDraftPromptShownFor=String(uid);
    const accepted=confirm("Foi encontrado um rascunho não guardado deste utilizador. Deseja recuperar o trabalho anterior?");
    if(!accepted){return false;}
    editorProject=normalizeProject(draft.project);
    currentProjectId=saved?String(saved.id):null;
    if(currentProjectId)editorProject.id=currentProjectId;
    activeFileId=draft.activeFileId&&getFileById(draft.activeFileId)?String(draft.activeFileId):String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"")||null;
    selectedFolderId=draft.selectedFolderId&&getFolderById(draft.selectedFolderId)?String(draft.selectedFolderId):null;
    window.openFileIds=(draft.openFileIds||[]).filter(id=>getFileById(id)).map(String);
    if(activeFileId&&!window.openFileIds.includes(String(activeFileId)))window.openFileIds.push(activeFileId);
    expandedFolderIds.clear();(draft.expandedFolderIds||[]).forEach(id=>{if(getFolderById(id))expandedFolderIds.add(String(id));});
    $("#projectName").value=draft.projectName||editorProject.name||"Meu projeto";$("#language").value=draft.language||editorProject.lang||"html";
    showFileInEditor(getFileById(activeFileId));editorDirty=true;updateLines();renderFileSystem();resetEditorHistory();showPage("write");
    toast("Rascunho recuperado. Guarde o projecto para confirmar as alterações.");
    return true;
  }
  return false;
}
function isEditorProjectDifferentFromSaved(){
  if(!editorProject)return false;
  if(!currentProjectId)return !!editorDirty||!!(editorProject.files?.length||editorProject.folders?.length);
  const saved=projects.find(project=>String(project.id)===String(currentProjectId));if(!saved)return true;
  const current=normalizeProject({...editorProject,name:$("#projectName")?.value.trim()||editorProject.name,lang:$("#language")?.value||editorProject.lang});
  return !sameProjectState(normalizeProject(saved),current);
}
function historyStateChanged(before,after){
  const typed=window.LuzaCodeEditorHistory?.historyStateChanged?.(before,after);
  if(typeof typed==="boolean")return typed;
  if(!before||!after) return true;
  return !sameProjectState(before.project,after.project)
    || before.currentProjectId!==after.currentProjectId
    || before.activeFileId!==after.activeFileId
    || before.selectedFolderId!==after.selectedFolderId
    || before.editorValue!==after.editorValue
    || before.editorReadOnly!==after.editorReadOnly
    || before.editorDirty!==after.editorDirty
    || before.projectName!==after.projectName
    || before.language!==after.language
    || before.openFileIds.join("\0")!==after.openFileIds.join("\0")
    || before.expandedFolderIds.join("\0")!==after.expandedFolderIds.join("\0");
}
function pushUndoState(snapshot){
  const typed=window.LuzaCodeEditorHistory?.pushUndoState?.(editorHistory,snapshot,EDITOR_HISTORY_LIMIT);
  if(typed===true)return;
  if(!snapshot) return;
  editorHistory.undo.push(snapshot);
  if(editorHistory.undo.length>EDITOR_HISTORY_LIMIT) editorHistory.undo.shift();
  editorHistory.redo.length=0;
}
function flushPendingTextHistory(){
  if(editorHistory.textTimer){clearTimeout(editorHistory.textTimer);editorHistory.textTimer=null;}
  const typed=window.LuzaCodeEditorHistory?.flushPendingTextHistory?.(editorHistory,captureEditorState(),EDITOR_HISTORY_LIMIT);
  if(typed===true)return;
  if(editorHistory.pendingTextBefore){
    const before=editorHistory.pendingTextBefore;
    const after=captureEditorState();
    if(historyStateChanged(before,after)) pushUndoState(before);
    editorHistory.pendingTextBefore=null;
  }
  if(!editorHistory.restoring) editorHistory.lastState=captureEditorState();
}
function resetEditorHistory(){
  if(editorHistory.textTimer) clearTimeout(editorHistory.textTimer);
  const typed=window.LuzaCodeEditorHistory?.reset?.(editorHistory,captureEditorState());
  if(typed===true)return;
  editorHistory.undo.length=0;
  editorHistory.redo.length=0;
  editorHistory.pendingTextBefore=null;
  editorHistory.textTimer=null;
  editorHistory.restoring=false;
  editorHistory.lastState=captureEditorState();
}
function beginTrackedEdit(){
  flushPendingTextHistory();
  return captureEditorState();
}
function finishTrackedEdit(before){
  const after=captureEditorState();
  const typed=window.LuzaCodeEditorHistory?.finishTrackedEdit?.(editorHistory,before,after,EDITOR_HISTORY_LIMIT);
  if(typed){
    if(typed.projectChanged||typed.metadataChanged){editorDirty=true;editorRevision++;}
    if(editorDirty)scheduleRecoveryDraft();
    return;
  }
  if(historyStateChanged(before,after)) pushUndoState(before);
  const projectChanged=!!(before&&after&&before.project&&after.project&&!sameProjectState(before.project,after.project));
  const metadataChanged=!!(before&&after&&(before.projectName!==after.projectName||before.language!==after.language));
  if(projectChanged||metadataChanged){editorDirty=true;editorRevision++;}
  editorHistory.lastState=captureEditorState();
  if(editorDirty)scheduleRecoveryDraft();
}
function syncHistoryBaseline(){
  flushPendingTextHistory();
  editorHistory.lastState=captureEditorState();
}
function restoreEditorState(snapshot){
  if(!snapshot) return;
  editorRevision++;
  if(editorHistory.textTimer) clearTimeout(editorHistory.textTimer);
  editorHistory.textTimer=null;
  editorHistory.pendingTextBefore=null;
  editorHistory.restoring=true;
  const persistedProjectId=currentProjectId;
  editorProject=snapshot.project?normalizeProject(snapshot.project):null;
  currentProjectId=persistedProjectId||snapshot.currentProjectId||null;
  if(editorProject&&currentProjectId) editorProject.id=currentProjectId;
  activeFileId=snapshot.activeFileId&&getFileById(snapshot.activeFileId)?String(snapshot.activeFileId):String(editorProject?.files?.[0]?.id||"")||null;
  selectedFolderId=snapshot.selectedFolderId&&getFolderById(snapshot.selectedFolderId)?String(snapshot.selectedFolderId):null;
  window.openFileIds=(snapshot.openFileIds||[]).filter(id=>getFileById(id)).map(String);
  if(activeFileId&&!window.openFileIds.includes(String(activeFileId))) window.openFileIds.push(String(activeFileId));
  expandedFolderIds.clear();
  (snapshot.expandedFolderIds||[]).forEach(id=>{if(getFolderById(id)) expandedFolderIds.add(String(id));});
  editorDirty=!!snapshot.editorDirty;
  const nameInput=$("#projectName"),languageInput=$("#language"),editor=$("#codeEditor");
  if(nameInput) nameInput.value=snapshot.projectName||editorProject?.name||"Meu projeto";
  if(languageInput) languageInput.value=snapshot.language||editorProject?.lang||"html";
  if(editor){
    editor.readOnly=!!snapshot.editorReadOnly;
    const file=getFileById(activeFileId);
    editor.value=file?.binary?(snapshot.editorValue||`[Ficheiro binário importado: ${file.name}]`):(snapshot.editorValue??file?.content??"");
    editor.setAttribute("aria-label",file?.binary?`Ficheiro binário ${file.name}, apenas para leitura`:"Editor de código");
  window.LuzaCodeEditor?.setLanguageForFile(file?.name,$("#language")?.value||"html");
    const selection=window.LuzaCodeEditorDocument?.clampSelection?.(
      editor.value,snapshot.selectionStart??0,snapshot.selectionEnd??snapshot.selectionStart??0
    )||{
      start:Math.max(0,Math.min(snapshot.selectionStart??0,editor.value.length)),
      end:Math.max(0,Math.min(snapshot.selectionEnd??snapshot.selectionStart??0,editor.value.length))
    };
    try{editor.setSelectionRange(selection.start,selection.end);}catch{}
  }
  updateLines();
  renderFileSystem();
  editorHistory.restoring=false;
  editorDirty=editorDirty||isEditorProjectDifferentFromSaved();
  editorHistory.lastState=captureEditorState();
  if(editorDirty)scheduleRecoveryDraft();
}
function undoEditorAction(){
  flushPendingTextHistory();
  const typed=window.LuzaCodeEditorHistory?.takeUndo?.(editorHistory,captureEditorState());
  const previous=typed?.handled?typed.snapshot:(()=>{if(!editorHistory.undo.length)return null;const current=captureEditorState();const value=editorHistory.undo.pop();editorHistory.redo.push(current);return value;})();
  if(!previous){toast("Não há acções para desfazer.");return;}
  restoreEditorState(previous);
  fileClipboard=null;
  renderFileTree();
  toast("Acção desfeita.");
}
function redoEditorAction(){
  flushPendingTextHistory();
  const typed=window.LuzaCodeEditorHistory?.takeRedo?.(editorHistory,captureEditorState(),EDITOR_HISTORY_LIMIT);
  const next=typed?.handled?typed.snapshot:(()=>{if(!editorHistory.redo.length)return null;const current=captureEditorState();const value=editorHistory.redo.pop();editorHistory.undo.push(current);if(editorHistory.undo.length>EDITOR_HISTORY_LIMIT)editorHistory.undo.shift();return value;})();
  if(!next){toast("Não há acções para refazer.");return;}
  restoreEditorState(next);
  fileClipboard=null;
  renderFileTree();
  toast("Acção refeita.");
}
function noteCodeEditorInput(){
  if(editorHistory.restoring){updateLines();return;}
  lastInteractionZone="editor";
  const typed=window.LuzaCodeEditorHistory?.beginTextEdit?.(editorHistory,editorHistory.lastState||captureEditorState());
  if(typed!==true&&!editorHistory.pendingTextBefore) editorHistory.pendingTextBefore=editorHistory.lastState||captureEditorState();
  if(editorHistory.textTimer) clearTimeout(editorHistory.textTimer);
  fileClipboard=null;
  syncTextareaToActiveFile();
  editorRevision++;
  updateLines();
  renderFileTree();
  renderFileTabs();
  editorHistory.lastState=captureEditorState();
  editorHistory.textTimer=setTimeout(flushPendingTextHistory,450);
  if(editorDirty)scheduleRecoveryDraft(650);
}
function replaceEditorText(value,selectionStart,selectionEnd,label="Código alterado"){
  const editor=$("#codeEditor");
  if(!editor||editor.readOnly) return;
  const before=beginTrackedEdit();
  editor.value=value;
  const start=Math.max(0,Math.min(Number(selectionStart)||0,value.length));
  const end=Math.max(start,Math.min(Number(selectionEnd??start)||0,value.length));
  try{editor.setSelectionRange(start,end);}catch{}
  fileClipboard=null;
  syncTextareaToActiveFile();
  updateLines();renderFileTree();renderFileTabs();
  finishTrackedEdit(before);
  toast(label);
}

function getNodePath(node){
  if(!node) return "";
  const names=[node.name];
  let parentId=node.parentId||null;
  const seen=new Set();
  while(parentId&&!seen.has(parentId)){
    seen.add(parentId);
    const folder=getFolderById(parentId);
    if(!folder) break;
    names.unshift(folder.name);
    parentId=folder.parentId||null;
  }
  return names.join("/");
}

function getFolderPath(folderId){
  if(!folderId) return "Raiz do projeto";
  const folder=getFolderById(folderId);
  return folder?getNodePath(folder):"Raiz do projeto";
}

function getChildrenFolders(parentId){
  return (editorProject?.folders||[]).filter(folder=>(folder.parentId||null)===(parentId||null)).sort((a,b)=>a.name.localeCompare(b.name,"pt"));
}

function getChildrenFiles(parentId){
  return (editorProject?.files||[]).filter(file=>(file.parentId||null)===(parentId||null)).sort((a,b)=>a.name.localeCompare(b.name,"pt"));
}

function isNameTaken(name,parentId,type,ignoreId=null){
  const typedResult=window.LuzaCodeEditorDomain?.isNameTaken?.(
    editorProject?.files||[],editorProject?.folders||[],name,parentId,type,ignoreId
  );
  if(typeof typedResult==="boolean")return typedResult;
  const wanted=String(name??"").normalize("NFC").toLocaleLowerCase("pt");
  const siblings=[
    ...(editorProject?.folders||[]).map(item=>({...item,__nodeType:"folder"})),
    ...(editorProject?.files||[]).map(item=>({...item,__nodeType:"file"}))
  ];
  return siblings.some(item=>{
    const sameNode=item.__nodeType===type&&String(item.id)===String(ignoreId);
    return !sameNode
      &&String(item.name??"").normalize("NFC").toLocaleLowerCase("pt")===wanted
      &&(item.parentId||null)===(parentId||null);
  });
}

function getFileIcon(file){
  const ext=getFileExtension(file.name);
  if(["png","jpg","jpeg","webp","gif","avif"].includes(ext))return luzaIcon("image",16);
  if(ext==="json")return luzaIcon("file-json",16);
  if(["html","htm","css","js","mjs","cjs","jsx","ts","tsx","py","md","svg","sql"].includes(ext))return luzaIcon("file-code",16);
  return luzaIcon("file-text",16);
}

function renderFileTree(){
  const tree=$("#fileTreeLegacy")||$("#fileTree"), location=$("#fileLocation");
  if(!tree||!editorProject) return;
  if(location) location.textContent=getFolderPath(selectedFolderId);
  const renderLevel=(parentId,depth)=>{
    const folders=getChildrenFolders(parentId);
    const files=getChildrenFiles(parentId);
    let html="";
    folders.forEach(folder=>{
      const expanded=expandedFolderIds.has(String(folder.id));
      const folderId=escapeHtml(folder.id);
      html+=`<button class="file-node folder-node ${String(selectedFolderId)===String(folder.id)?"active":""}" style="padding-left:${9+depth*17}px" data-node-type="folder" data-node-id="${folderId}" type="button" draggable="true" title="Arraste para mover esta pasta e todo o seu conteúdo" aria-expanded="${expanded}" data-drop-target="folder"><span class="file-icon">${expanded?luzaIcon("chevron-down",15):luzaIcon("chevron-right",15)}</span><span class="file-name">${escapeHtml(folder.name)}</span><span class="folder-import" role="button" tabindex="0" title="Importar ficheiros para esta pasta" aria-label="Importar ficheiros para ${escapeHtml(folder.name)}" data-node-action="import" data-node-type="folder" data-node-id="${folderId}">${luzaIcon("upload",14)}</span><span class="node-actions"><span role="button" tabindex="0" title="Renomear" data-node-action="rename" data-node-type="folder" data-node-id="${folderId}">${luzaIcon("pencil",14)}</span><span role="button" tabindex="0" title="Apagar" data-node-action="delete" data-node-type="folder" data-node-id="${folderId}">${luzaIcon("trash-2",14)}</span></span></button>`;
      if(expanded) html+=renderLevel(folder.id,depth+1);
    });
    files.forEach(file=>{
      html+=`<button class="file-node ${String(activeFileId)===String(file.id)?"active":""} ${fileClipboard?.mode==="cut"&&String(fileClipboard.id)===String(file.id)?"cut-pending":""}" style="padding-left:${9+depth*17}px" data-node-type="file" data-node-id="${escapeHtml(file.id)}" type="button" draggable="true" title="Arraste para uma pasta ou use Ctrl+X e Ctrl+V"><span class="file-icon">${getFileIcon(file)}</span><span class="file-name">${escapeHtml(file.name)}${editorDirty&&String(activeFileId)===String(file.id)?" •":""}</span><span class="node-actions"><span role="button" tabindex="0" title="Duplicar" data-node-action="duplicate" data-node-type="file" data-node-id="${escapeHtml(file.id)}">${luzaIcon("copy",14)}</span><span role="button" tabindex="0" title="Renomear" data-node-action="rename" data-node-type="file" data-node-id="${escapeHtml(file.id)}">${luzaIcon("pencil",14)}</span><span role="button" tabindex="0" title="Apagar" data-node-action="delete" data-node-type="file" data-node-id="${escapeHtml(file.id)}">${luzaIcon("trash-2",14)}</span></span></button>`;
    });
    return html;
  };
  const html=renderLevel(null,0);
  tree.innerHTML=html||`<div class="file-empty">Este projeto ainda não tem arquivos.<br>Use “＋ Arquivo” para começar.</div>`;
  window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
}

function normalizeEditorOpenTabs(openIds,activeId=activeFileId){
  const files=editorProject?.files||[];
  const typed=window.LuzaCodeEditorTabs?.normalizeOpenFileIds?.(openIds,files,activeId);
  if(Array.isArray(typed))return typed;
  const available=new Set(files.map(file=>String(file.id))),seen=new Set(),result=[];
  (Array.isArray(openIds)?openIds:[]).forEach(value=>{const id=String(value??"");if(id&&available.has(id)&&!seen.has(id)){seen.add(id);result.push(id);}});
  const active=activeId==null?"":String(activeId);
  if(active&&available.has(active)&&!seen.has(active))result.push(active);
  return result;
}
function getOpenEditorFiles(files,openIds){
  const typed=window.LuzaCodeEditorTabs?.getOpenEditorFiles?.(files,openIds);
  return Array.isArray(typed)?typed:files.filter(file=>(openIds||[]).map(String).includes(String(file.id)));
}

function renderFileTabs(){
  const tabs=$("#fileTabsLegacy")||$("#fileTabs");
  if(!tabs||!editorProject) return;
  window.openFileIds=normalizeEditorOpenTabs(window.openFileIds||[],activeFileId);
  const open=getOpenEditorFiles(editorProject.files||[],window.openFileIds||[]);
  tabs.innerHTML=open.map(file=>`<button class="file-tab ${String(activeFileId)===String(file.id)?"active":""}" data-tab-id="${escapeHtml(file.id)}" role="tab" type="button"><span class="tab-icon">${getFileIcon(file)}</span><span class="tab-name">${escapeHtml(file.name)}</span>${editorDirty&&String(activeFileId)===String(file.id)?'<span class="dirty">●</span>':""}</button>`).join("");
  window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
}

function renderFileSystem(){
  renderFileTree();
  renderFileTabs();
  const file=getFileById(activeFileId);
  const title=$("#activeFilePath");
  if(title) title.textContent=file?getNodePath(file):"Nenhum arquivo";
  if(file&&$("#fileLocation")) $("#fileLocation").textContent=getFolderPath(file.parentId);
}

function syncTextareaToActiveFile(){
  const file=getFileById(activeFileId);
  const editor=$("#codeEditor");
  if(!file||!editor||file.binary)return;
  const typedSync=window.LuzaCodeEditorDocument?.syncActiveDocument?.(editorProject,activeFileId,editor.value);
  if(typedSync&&typeof typedSync.updated==="boolean"){
    if(typedSync.updated)editorDirty=true;
    return;
  }
  const value=editor.value;
  if(file.content!==value)editorDirty=true;
  file.content=value;
  const primary=getPrimaryFile(editorProject);
  if(primary)editorProject.code=primary.content;
}


function updateRuntimeControls(){
  const supported=!!editorProject&&["node-build","expo-native"].includes(String(editorProject.runtimeTarget||""))&&editorProject.runtimeReady===false&&!!window.LuzaRuntimeClient?.isConfigured?.();
  const build=$("#buildBtn"),stop=$("#stopRuntimeBtn");
  if(build)build.hidden=!supported;
  if(stop)stop.hidden=!supported;
  window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
}

function showFileInEditor(file){
  const editor=$("#codeEditor");
  if(!editor)return;
  const presentation=window.LuzaCodeEditorDocument?.presentDocument?.(file);
  if(presentation){
    editor.readOnly=presentation.readOnly;
    editor.value=presentation.value;
    editor.setAttribute("aria-label",presentation.ariaLabel);
  }else{
    editor.readOnly=!!file?.binary;
    editor.value=file?.binary
      ? `[Ficheiro binário importado: ${file.name}]\nTipo: ${file.mimeType||"desconhecido"}\nEste ficheiro será mantido intacto. Use “Baixar” para o exportar.`
      : (file?.content||"");
    editor.setAttribute("aria-label",file?.binary?`Ficheiro binário ${file.name}, apenas para leitura`:"Editor de código");
  }
  if(file&&!file.binary)window.LuzaRuntimeLsp?.openFile(getNodePath(file),getFileExtension(file.name),file.content||"");
}

function loadActiveFile(fileId,focus=false){
  if(!editorProject) return;
  flushPendingTextHistory();
  syncTextareaToActiveFile();
  const typedSelection=window.LuzaCodeEditorDocument?.selectDocument?.(
    editorProject,fileId,window.openFileIds||[]
  );
  const file=typedSelection?getFileById(typedSelection.activeFileId):getFileById(fileId);
  if(!file)return;
  if(typedSelection){
    activeFileId=typedSelection.activeFileId;
    selectedFolderId=typedSelection.selectedFolderId;
    window.openFileIds=typedSelection.openFileIds;
  }else{
    activeFileId=String(file.id);
    selectedFolderId=file.parentId||null;
    window.openFileIds=Array.isArray(window.openFileIds)?window.openFileIds.map(String):[];
    if(!window.openFileIds.includes(String(file.id)))window.openFileIds.push(String(file.id));
  }
  showFileInEditor(file);
  updateLines();
  renderFileSystem();
  if(focus) $("#codeEditor").focus();
  syncHistoryBaseline();
}

function makeDefaultProjectLegacy(){
  const indexId=createNodeId("file");
  const cssId=createNodeId("file");
  const jsId=createNodeId("file");
  const files=[
    {id:indexId,name:"index.html",parentId:null,order:0,content:`<!DOCTYPE html>\n<html lang="pt">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Meu projeto</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Olá, LUZACODE!</h1>\n  <p>Edite os arquivos do projeto e execute para ver o resultado.</p>\n  <button id="btnSaudar">Clique aqui</button>\n  <script src="scripts.js"></script>\n</body>\n</html>`},
    {id:cssId,name:"style.css",parentId:null,order:1,content:`body {\n  font-family: Arial, sans-serif;\n  padding: 40px;\n}\n\nh1 {\n  color: #4f46e5;\n}\n\nbutton {\n  padding: 10px 15px;\n  cursor: pointer;\n}`},
    {id:jsId,name:"scripts.js",parentId:null,order:2,content:`const botao = document.getElementById("btnSaudar");\n\nbotao?.addEventListener("click", () => {\n  console.log("Botão clicado.");\n  alert("Você executou JavaScript!");\n});`}
  ];
  return {id:null,name:"Meu projeto",lang:"html",code:files[0].content,files,folders:[],favorite:false,updated:new Date().toISOString(),created:new Date().toISOString()};
}
function makeDefaultProject(){
  const typed=window.LuzaCodeEditorProjectLifecycle?.makeDefaultProject?.({
    createId:createNodeId,now:new Date().toISOString()
  });
  return typed||makeDefaultProjectLegacy();
}

function makeEmptyProjectLegacy(){
  const now=new Date().toISOString();
  return {id:null,name:"Meu projeto",lang:"html",code:"",files:[],folders:[],favorite:false,updated:now,created:now};
}
function makeEmptyProject(){
  const typed=window.LuzaCodeEditorProjectLifecycle?.makeEmptyProject?.(new Date().toISOString());
  return typed||makeEmptyProjectLegacy();
}
function createEditorProjectSession(project,options={}){
  const typed=window.LuzaCodeEditorProjectLifecycle?.createProjectSession?.(project,{
    createId:createNodeId,
    now:new Date().toISOString(),
    defaultCode,
    ...options
  });
  if(typed)return typed;
  const normalized=normalizeProject(project);
  const requested=options.activeFileId==null?"":String(options.activeFileId);
  const requestedFile=requested?normalized.files.find(file=>String(file.id)===requested):null;
  const primary=options.activeFileStrategy==="first"?normalized.files[0]:getPrimaryFile(normalized)||normalized.files[0];
  const active=requestedFile||primary||null;
  const open=(Array.isArray(options.openFileIds)?options.openFileIds.map(String):[]).filter((id,index,all)=>id&&normalized.files.some(file=>String(file.id)===id)&&all.indexOf(id)===index);
  if(active&&!open.includes(String(active.id)))open.push(String(active.id));
  return {
    project:normalized,
    currentProjectId:options.currentProjectId!==undefined?options.currentProjectId:normalized.id,
    activeFileId:active?String(active.id):null,
    selectedFolderId:options.selectedFolderId??null,
    openFileIds:open,
    dirty:options.dirty===true
  };
}
function resetEditor(withStarter=false){
  resetPreviewHistory();
  const session=createEditorProjectSession(withStarter?makeDefaultProject():makeEmptyProject(),{
    currentProjectId:null,
    activeFileStrategy:"first",
    dirty:false
  });
  editorProject=session.project;
  editorProject.id=null;
  currentProjectId=session.currentProjectId;
  activeFileId=session.activeFileId;
  selectedFolderId=session.selectedFolderId;
  window.openFileIds=session.openFileIds;
  editorDirty=session.dirty;
  $("#projectName").value="Meu projeto";
  $("#language").value="html";
  $("#codeEditor").readOnly=false;
  $("#codeEditor").value=editorProject.files[0]?.content||"";
  $("#codeEditor").setAttribute("aria-label","Editor de código");
  window.LuzaCodeEditor?.setLanguageForFile(editorProject.files[0]?.name||"index.html","html");
  updateLines();
  renderFileSystem();
  $("#console").textContent="Novo projeto pronto. Crie arquivos e pastas e clique em “Executar”.";
  fileClipboard=null;
  fileShortcutTargetId=null;
  lastInteractionZone="app";
  resetEditorHistory();
}

function ensureEditorProject(){
  if(!editorProject){resetEditor();}
  const typed=window.LuzaCodeEditorProjectLifecycle?.ensureEditorProjectState?.(
    editorProject,
    activeFileId,
    window.openFileIds,
    {createId:createNodeId,now:new Date().toISOString(),defaultCode}
  );
  if(typed){
    editorProject=typed.project;
    activeFileId=typed.activeFileId;
    window.openFileIds=typed.openFileIds;
    return;
  }
  editorProject=normalizeProject(editorProject);
  if(!activeFileId||!getFileById(activeFileId)) activeFileId=String(editorProject.files[0]?.id||"");
  window.openFileIds=Array.isArray(window.openFileIds)&&window.openFileIds.length?window.openFileIds.map(String):(activeFileId?[String(activeFileId)]:[]);
}


// -----------------------------------------------------------------------------
// FASE 2 — Assistente de criação de projectos e modelos iniciais.
// -----------------------------------------------------------------------------
const PROJECT_WIZARD_TYPES = {
  website: { label: "Website", icon: "🌐", description: "Sites institucionais, páginas pessoais, portefólios e blogs.", templates: ["static-site","astro-site","sveltekit-site"] },
  webapp: { label: "Aplicação web", icon: "🧩", description: "Aplicações interactivas, painéis, ferramentas e plataformas.", templates: ["react-vite","vue-vite","nextjs-app"] },
  mobile: { label: "Aplicação móvel", icon: "📱", description: "Aplicações Android e iOS com uma base de código partilhada.", templates: ["expo-mobile"] },
  game2d: { label: "Jogo 2D", icon: "🕹️", description: "Jogos 2D para navegador, com cenas, movimento e interacções.", templates: ["phaser-game"] },
  game3d: { label: "Jogo 3D", icon: "🌌", description: "Experiências 3D para navegador com uma engine gráfica.", templates: ["playcanvas-game"] }
};

const PROJECT_WIZARD_TEMPLATES = {
  "static-site": {
    name: "HTML, CSS e JavaScript", framework: "HTML + CSS + JavaScript",
    summary: "Comece já a editar e a pré-visualizar no LUZACODE.",
    runtimeReady: true, runtimeTarget: "browser", language: "html",
    entryFile: "index.html", version: "nativo",
    files: () => [
      ["index.html", ["<!doctype html>",'<html lang="pt-AO">',"<head>",'  <meta charset="UTF-8">','  <meta name="viewport" content="width=device-width, initial-scale=1.0">',"  <title>O meu website</title>",'  <link rel="stylesheet" href="style.css">',"</head>","<body>",'  <main class="container">','    <span class="eyebrow">O MEU PRIMEIRO PROJECTO</span>',"    <h1>Bem-vindo ao meu website!</h1>","    <p>Personalize o texto, as cores e as secções.</p>",'    <button id="welcomeButton" type="button">Experimentar</button>',"  </main>",'  <script src="script.js"></script>',"</body>","</html>"].join("\n")],
      ["style.css", [":root { font-family: system-ui, sans-serif; color: #172033; background: #f5f7fb; }","* { box-sizing: border-box; }","body { margin: 0; min-height: 100vh; }",".container { width: min(760px, 100% - 32px); margin: 12vh auto; padding: 32px; border-radius: 20px; background: white; box-shadow: 0 16px 48px #17203318; }",".eyebrow { color: #4f46e5; font-size: 12px; font-weight: 800; letter-spacing: .12em; }","h1 { margin: 12px 0; font-size: clamp(30px, 6vw, 54px); line-height: 1.05; }","p { color: #566176; line-height: 1.7; }","button { border: 0; border-radius: 12px; padding: 12px 18px; background: #4f46e5; color: white; font: inherit; cursor: pointer; }","button:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 3px; }"].join("\n")],
      ["script.js", "const button = document.querySelector('#welcomeButton');\nbutton?.addEventListener('click', () => {\n  button.textContent = 'Está a funcionar!';\n});"],
      ["README.md", "# Website HTML/CSS/JavaScript\n\nAbra index.html no editor do LUZACODE e use Executar para ver a pré-visualização. Este modelo não precisa de instalar dependências.\n"]
    ]
  },
  "astro-site": {
    name: "Astro", framework: "Astro", summary: "Base moderna para websites rápidos, conteúdo e páginas.",
    runtimeReady: false, runtimeTarget: "node-build", language: "html", entryFile: "src/pages/index.astro", version: "7.5.4",
    files: () => [
      ["package.json", JSON.stringify({name:"meu-website-astro",private:true,type:"module",scripts:{dev:"astro dev",build:"astro build",preview:"astro preview"},dependencies:{astro:"7.5.4"}},null,2)],
      ["astro.config.mjs", "import { defineConfig } from 'astro/config';\n\nexport default defineConfig({ server: { host: true } });\n"],
      ["src/pages/index.astro", ["---","const title = 'O meu website Astro';","---","<!doctype html>",'<html lang="pt-AO">',"<head>",'  <meta charset="UTF-8" />','  <meta name="viewport" content="width=device-width" />',"  <title>{title}</title>",'  <link rel="stylesheet" href="/src/styles/global.css" />',"</head>","<body>","  <main>","    <p class=\"eyebrow\">LUZACODE · ASTRO</p>","    <h1>{title}</h1>","    <p>Edite este componente e transforme-o no seu website.</p>","    <a href=\"https://astro.build\">Conhecer Astro</a>","  </main>","</body>","</html>"].join("\n")],
      ["src/styles/global.css", "body { margin: 0; padding: 48px 20px; font-family: system-ui, sans-serif; background: #f5f7fb; color: #172033; }\nmain { max-width: 760px; margin: auto; padding: 32px; background: white; border-radius: 20px; }\nh1 { font-size: clamp(2rem, 7vw, 4rem); }\n.eyebrow { color: #4f46e5; font-weight: 800; letter-spacing: .12em; }\na { color: #4f46e5; }\n"],
      ["README.md", "# Projecto Astro\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEstado no LUZACODE: o código e a estrutura estão preparados. A execução de projectos Node/Astro será activada na Fase 3.\n"]
    ]
  },
  "sveltekit-site": {
    name: "SvelteKit", framework: "SvelteKit", summary: "Website com rotas e componentes Svelte.",
    runtimeReady: false, runtimeTarget: "node-build", language: "javascript", entryFile: "src/routes/+page.svelte", version: "3.7.0",
    files: () => [
      ["package.json", JSON.stringify({name:"meu-website-sveltekit",private:true,type:"module",scripts:{dev:"vite dev --host 0.0.0.0",build:"vite build",preview:"vite preview --host 0.0.0.0"},devDependencies:{"@sveltejs/adapter-auto":"10.0.0","@sveltejs/kit":"3.7.0","@sveltejs/vite-plugin-svelte":"7.4.0","svelte":"5.63.0","vite":"8.4.6","svelte-check":"4.4.2"},engines:{node:">=22.13.0"}},null,2)],
      ["vite.config.js", "import { sveltekit } from '@sveltejs/kit/vite';\nimport { defineConfig } from 'vite';\n\nexport default defineConfig({ plugins: [sveltekit()] });\n"],
      ["svelte.config.js", "import adapter from '@sveltejs/adapter-auto';\nimport { vitePreprocess } from '@sveltejs/vite-plugin-svelte';\n\nconst config = {\n  preprocess: vitePreprocess(),\n  kit: { adapter: adapter(), paths: { base: process.env.LUZA_PREVIEW_BASE_PATH || '' } }\n};\n\nexport default config;\n"],
      ["src/routes/+page.svelte", ["<script>","  let count = $state(0);","</script>","","<svelte:head><title>O meu projecto SvelteKit</title></svelte:head>",'<main class="card">','  <p class="eyebrow">LUZACODE · SVELTEKIT</p>',"  <h1>Olá, SvelteKit!</h1>","  <p>Comece por editar este componente.</p>",'  <button onclick={() => count++}>Cliques: {count}</button>',"</main>","","<style>","  :global(body) { margin: 0; padding: 40px 18px; font-family: system-ui, sans-serif; background: #f5f7fb; color: #172033; }","  .card { max-width: 680px; margin: auto; padding: 32px; background: white; border-radius: 20px; }","  .eyebrow { color: #4f46e5; font-size: 12px; font-weight: 800; letter-spacing: .12em; }","  button { border: 0; border-radius: 10px; padding: 11px 16px; color: white; background: #4f46e5; }","</style>"].join("\n")],
      ["src/app.html", "<!doctype html>\n<html lang=\"pt-AO\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    %sveltekit.head%\n  </head>\n  <body data-sveltekit-preload-data=\"hover\">\n    <div style=\"display: contents\">%sveltekit.body%</div>\n  </body>\n</html>\n"],
      ["README.md", "# Projecto SvelteKit\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEstado no LUZACODE: o editor guarda os ficheiros. A execução do servidor Vite/SvelteKit será activada na Fase 3.\n"]
    ]
  },
  "react-vite": {
    name: "React + Vite", framework: "React", summary: "Interface React com Vite e componentes JSX.",
    runtimeReady: false, runtimeTarget: "node-build", language: "javascript", entryFile: "src/App.jsx", version: "React 19.3.0 · Vite 8.4.6",
    files: () => [
      ["package.json", JSON.stringify({name:"minha-app-react",private:true,version:"1.0.0",type:"module",scripts:{dev:"vite --host 0.0.0.0",build:"vite build",preview:"vite preview --host 0.0.0.0"},dependencies:{react:"19.3.0","react-dom":"19.3.0"},devDependencies:{"@vitejs/plugin-react":"6.4.0",vite:"8.4.6"}},null,2)],
      ["index.html", "<!doctype html>\n<html lang=\"pt-AO\">\n  <head><meta charset=\"UTF-8\" /><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /><title>Minha aplicação React</title></head>\n  <body><div id=\"root\"></div><script type=\"module\" src=\"/src/main.jsx\"></script></body>\n</html>\n"],
      ["vite.config.js", "import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nexport default defineConfig({ plugins: [react()] });\n"],
      ["src/main.jsx", "import { StrictMode } from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\nimport './style.css';\ncreateRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);\n"],
      ["src/App.jsx", "export default function App() {\n  return <main className=\"card\"><p className=\"eyebrow\">LUZACODE · REACT</p><h1>Olá, React!</h1><p>Este é o ponto de partida da sua aplicação.</p><button onClick={() => alert('A sua aplicação React está preparada!')}>Testar botão</button></main>;\n}\n"],
      ["src/style.css", "body { margin: 0; min-height: 100vh; padding: 40px 18px; font-family: system-ui, sans-serif; background: #f5f7fb; color: #172033; }\n.card { max-width: 680px; margin: auto; padding: 32px; background: white; border-radius: 20px; box-shadow: 0 16px 48px #17203318; }\nh1 { font-size: clamp(2rem, 7vw, 4rem); }\n.eyebrow { color: #4f46e5; font-size: 12px; font-weight: 800; letter-spacing: .12em; }\nbutton { border: 0; border-radius: 10px; padding: 11px 16px; background: #4f46e5; color: white; font: inherit; }\n"],
      ["README.md", "# Aplicação React + Vite\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEstado no LUZACODE: a página React pode ser pré-visualizada no runtime gratuito do navegador. Este modo compila JSX localmente, mas não inicia Vite, npm ou Node.js.\n"]
    ]
  },
  "vue-vite": {
    name: "Vue + Vite", framework: "Vue", summary: "Aplicação Vue com componentes Single-File (.vue).",
    runtimeReady: false, runtimeTarget: "node-build", language: "javascript", entryFile: "src/App.vue", version: "Vue 3.5.48 · Vite 8.4.6",
    files: () => [
      ["package.json", JSON.stringify({name:"minha-app-vue",private:true,version:"1.0.0",type:"module",scripts:{dev:"vite --host 0.0.0.0",build:"vite build",preview:"vite preview --host 0.0.0.0"},dependencies:{vue:"3.5.48"},devDependencies:{"@vitejs/plugin-vue":"6.1.2",vite:"8.4.6"}},null,2)],
      ["index.html", "<!doctype html>\n<html lang=\"pt-AO\">\n  <head><meta charset=\"UTF-8\" /><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /><title>Minha aplicação Vue</title></head>\n  <body><div id=\"app\"></div><script type=\"module\" src=\"/src/main.js\"></script></body>\n</html>\n"],
      ["vite.config.js", "import { defineConfig } from 'vite';\nimport vue from '@vitejs/plugin-vue';\nexport default defineConfig({ plugins: [vue()] });\n"],
      ["src/main.js", "import { createApp } from 'vue';\nimport App from './App.vue';\nimport './style.css';\ncreateApp(App).mount('#app');\n"],
      ["src/App.vue", "<script setup>\nimport { ref } from 'vue';\nconst count = ref(0);\n</script>\n\n<template>\n  <main class=\"card\"><p class=\"eyebrow\">LUZACODE · VUE</p><h1>Olá, Vue!</h1><p>Comece por editar este componente.</p><button @click=\"count++\">Cliques: {{ count }}</button></main>\n</template>\n"],
      ["src/style.css", "body { margin: 0; min-height: 100vh; padding: 40px 18px; font-family: system-ui, sans-serif; background: #f5f7fb; color: #172033; }\n.card { max-width: 680px; margin: auto; padding: 32px; background: white; border-radius: 20px; }\n.eyebrow { color: #4f46e5; font-size: 12px; font-weight: 800; letter-spacing: .12em; }\nbutton { border: 0; border-radius: 10px; padding: 11px 16px; color: white; background: #4f46e5; }\n"],
      ["README.md", "# Aplicação Vue + Vite\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEstado no LUZACODE: os componentes Vue podem ser pré-visualizados no runtime gratuito do navegador. O modo suporta templates e CSS normal/scoped, mas não plugins Vite ou Sass/Less.\n"]
    ]
  },
  "nextjs-app": {
    name: "Next.js", framework: "Next.js", summary: "Aplicação React com App Router e estrutura full-stack.",
    runtimeReady: false, runtimeTarget: "node-build", language: "javascript", entryFile: "app/page.jsx", version: "16.5.3",
    files: () => [
      ["package.json", JSON.stringify({name:"minha-app-next",private:true,scripts:{dev:"next dev --hostname 0.0.0.0",build:"next build",start:"next start --hostname 0.0.0.0"},dependencies:{next:"16.5.3",react:"19.3.0","react-dom":"19.3.0"}},null,2)],
      ["next.config.mjs", "const nextConfig = { reactStrictMode: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || '' };\nexport default nextConfig;\n"],
      ["app/layout.jsx", "import './globals.css';\nexport const metadata = { title: 'Minha aplicação Next.js', description: 'Projecto criado no LUZACODE' };\nexport default function RootLayout({ children }) { return <html lang=\"pt-AO\"><body>{children}</body></html>; }\n"],
      ["app/page.jsx", "export default function HomePage() {\n  return <main className=\"card\"><p className=\"eyebrow\">LUZACODE · NEXT.JS</p><h1>Olá, Next.js!</h1><p>Comece a construir a sua aplicação com o App Router.</p><a href=\"https://nextjs.org/docs\">Consultar documentação</a></main>;\n}\n"],
      ["app/globals.css", "body { margin: 0; min-height: 100vh; padding: 40px 18px; font-family: system-ui, sans-serif; background: #f5f7fb; color: #172033; }\n.card { max-width: 680px; margin: auto; padding: 32px; background: white; border-radius: 20px; }\nh1 { font-size: clamp(2rem, 7vw, 4rem); }\n.eyebrow { color: #4f46e5; font-size: 12px; font-weight: 800; letter-spacing: .12em; }\na { color: #4f46e5; }\n"],
      ["README.md", "# Aplicação Next.js\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEstado no LUZACODE: a página app/page.jsx pode ser pré-visualizada como componente React client-side. SSR, Server Components, Server Actions e API Routes não são executados neste modo.\n"]
    ]
  },
  "expo-mobile": {
    name: "React Native + Expo", framework: "React Native + Expo", summary: "Aplicação móvel com componentes nativos para Android e iOS.",
    runtimeReady: false, runtimeTarget: "expo-native", language: "javascript", entryFile: "App.js", version: "Expo SDK 58 · React Native 0.88",
    files: () => [
      ["package.json", JSON.stringify({name:"minha-app-movel",version:"1.0.0",private:true,main:"node_modules/expo/AppEntry.js",scripts:{start:"expo start",android:"expo start --android",ios:"expo start --ios",web:"expo start --web",build:"expo export --platform web"},dependencies:{expo:"58.0.0",react:"19.3.0","react-native":"0.88.0","react-dom":"19.3.0","react-native-web":"0.21.0","@expo/metro-runtime":"58.0.19"}},null,2)],
      ["app.json", JSON.stringify({expo:{name:"Minha aplicação",slug:"minha-app-movel",version:"1.0.0",orientation:"default",userInterfaceStyle:"automatic",newArchEnabled:true,android:{edgeToEdgeEnabled:true},ios:{supportsTablet:true}}},null,2)],
      ["App.js", "import { useState } from 'react';\nimport { SafeAreaView, StatusBar, StyleSheet, Text, Pressable, View } from 'react-native';\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return <SafeAreaView style={styles.safe}><StatusBar barStyle=\"dark-content\" /><View style={styles.card}><Text style={styles.eyebrow}>LUZACODE · EXPO</Text><Text style={styles.title}>Olá, aplicação móvel!</Text><Text style={styles.body}>Este é o ponto de partida para Android e iOS.</Text><Pressable style={styles.button} onPress={() => setCount(value => value + 1)}><Text style={styles.buttonText}>Cliques: {count}</Text></Pressable></View></SafeAreaView>;\n}\nconst styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#f5f7fb', justifyContent: 'center', padding: 20 }, card: { padding: 24, borderRadius: 20, backgroundColor: '#fff' }, eyebrow: { color: '#4f46e5', fontWeight: '800', letterSpacing: 2 }, title: { marginTop: 14, fontSize: 28, fontWeight: '800', color: '#172033' }, body: { marginVertical: 14, color: '#566176', lineHeight: 22 }, button: { padding: 13, borderRadius: 10, backgroundColor: '#4f46e5', alignItems: 'center' }, buttonText: { color: '#fff', fontWeight: '700' } });\n"],
      ["README.md", "# Aplicação móvel Expo\n\nInstalação: npm install\nIniciar: npm start\nAndroid: npm run android\niOS: npm run ios\n\nUsa Expo SDK 58, React Native 0.88 e React 19.3. O LUZACODE disponibiliza Preview Web através de React Native Web; não gera APK/IPA nem executa módulos nativos.\n"]
    ]
  },
  "phaser-game": {
    name: "Phaser", framework: "Phaser", summary: "Jogo 2D com cenas, teclado, canvas e suporte móvel.",
    runtimeReady: false, runtimeTarget: "node-build", language: "javascript", entryFile: "src/main.js", version: "4.3.0",
    files: () => [
      ["package.json", JSON.stringify({name:"meu-jogo-2d",version:"1.0.0",private:true,type:"module",scripts:{dev:"vite --host 0.0.0.0",build:"vite build",preview:"vite preview --host 0.0.0.0"},dependencies:{phaser:"4.3.0"},devDependencies:{vite:"8.4.6"}},null,2)],
      ["index.html", "<!doctype html>\n<html lang=\"pt-AO\"><head><meta charset=\"UTF-8\" /><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /><title>Meu jogo 2D</title></head><body><div id=\"game\"></div><script type=\"module\" src=\"/src/main.js\"></script></body></html>\n"],
      ["src/main.js", "import Phaser from 'phaser';\nimport './style.css';\nclass MainScene extends Phaser.Scene {\n  constructor() { super('main'); }\n  create() {\n    const { width, height } = this.scale;\n    this.add.text(width / 2, height / 2 - 24, 'O meu primeiro jogo!', { fontFamily: 'Arial', fontSize: '28px', color: '#ffffff' }).setOrigin(0.5);\n    this.add.text(width / 2, height / 2 + 22, 'Altere este texto e crie a sua cena.', { fontFamily: 'Arial', fontSize: '15px', color: '#dbeafe' }).setOrigin(0.5);\n    this.input.on('pointerdown', () => this.cameras.main.shake(120, 0.003));\n  }\n}\nnew Phaser.Game({ type: Phaser.AUTO, parent: 'game', backgroundColor: '#172554', scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' }, scene: [MainScene] });\n"],
      ["src/style.css", "* { box-sizing: border-box; }\nhtml, body, #game { width: 100%; height: 100%; margin: 0; overflow: hidden; }\nbody { background: #172554; font-family: system-ui, sans-serif; }\n"],
      ["README.md", "# Jogo 2D com Phaser\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEste projecto usa Phaser 4.3.0. O Preview Web gratuito compila o código no navegador; não inicia Vite, npm ou Node.js.\n"]
    ]
  },
  "playcanvas-game": {
    name: "PlayCanvas", framework: "PlayCanvas", summary: "Jogo 3D com engine WebGL/WebGPU para navegador.",
    runtimeReady: false, runtimeTarget: "node-build", language: "javascript", entryFile: "src/main.js", version: "2.25.0",
    files: () => [
      ["package.json", JSON.stringify({name:"meu-jogo-3d",version:"1.0.0",private:true,type:"module",scripts:{dev:"vite --host 0.0.0.0",build:"vite build",preview:"vite preview --host 0.0.0.0"},dependencies:{playcanvas:"2.25.0"},devDependencies:{vite:"8.4.6"}},null,2)],
      ["index.html", "<!doctype html>\n<html lang=\"pt-AO\"><head><meta charset=\"UTF-8\" /><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /><title>Meu jogo 3D</title></head><body><canvas id=\"application-canvas\"></canvas><script type=\"module\" src=\"/src/main.js\"></script></body></html>\n"],
      ["src/main.js", "import * as pc from 'playcanvas';\nimport './style.css';\nconst canvas = document.getElementById('application-canvas');\nconst app = new pc.Application(canvas, { graphicsDeviceOptions: { antialias: true, powerPreference: 'high-performance' } });\napp.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);\napp.setCanvasResolution(pc.RESOLUTION_AUTO);\nconst camera = new pc.Entity('camera');\ncamera.addComponent('camera', { clearColor: new pc.Color(0.04, 0.07, 0.14) });\ncamera.setPosition(0, 1, 7); camera.lookAt(0, 0, 0); app.root.addChild(camera);\nconst light = new pc.Entity('light');\nlight.addComponent('light', { type: 'directional', intensity: 1.2 });\nlight.setEulerAngles(45, 30, 0); app.root.addChild(light);\nconst cube = new pc.Entity('cube'); cube.addComponent('render', { type: 'box' }); app.root.addChild(cube);\napp.on('update', (dt) => cube.rotate(20 * dt, 35 * dt, 0));\napp.start();\n"],
      ["src/style.css", "* { box-sizing: border-box; }\nhtml, body { width: 100%; height: 100%; margin: 0; overflow: hidden; }\n#application-canvas { display: block; width: 100%; height: 100%; touch-action: none; }\n"],
      ["README.md", "# Jogo 3D com PlayCanvas\n\nInstalação: npm install\nDesenvolvimento: npm run dev\nBuild: npm run build\n\nEste projecto usa PlayCanvas Engine 2.25.0. O Preview Web gratuito compila o código no navegador; não inicia Vite, npm ou Node.js.\n"]
    ]
  }
};

let projectWizardState = { step: 1, type: "", template: "", name: "Meu projecto", description: "" };
let projectWizardReturnFocus = null;
function projectWizardElement() { return $("#projectWizardModal"); }
function getProjectWizardTemplate(id) { return PROJECT_WIZARD_TEMPLATES[String(id || "")] || null; }
function getProjectWizardType(id) { return PROJECT_WIZARD_TYPES[String(id || "")] || null; }
function openProjectWizard() {
  const modal = projectWizardElement();
  if (!modal) { toast("O assistente de criação não está disponível nesta versão."); return false; }
  projectWizardReturnFocus = document.activeElement;
  projectWizardState = { step: 1, type: "", template: "", name: "Meu projecto", description: "" };
  renderProjectWizardStep();
  modal.hidden = false;
  document.body.classList.add("project-wizard-open");
  $("#projectWizardTypeChoices")?.querySelector("button")?.focus();
  return true;
}
function closeProjectWizard() {
  const modal = projectWizardElement();
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("project-wizard-open");
  if (projectWizardReturnFocus && typeof projectWizardReturnFocus.focus === "function") projectWizardReturnFocus.focus();
}
function projectWizardStepStatus() {
  const labels = ["Tipo de projecto", "Modelo inicial", "Detalhes"];
  return '<div class="pw-steps" aria-label="Etapas do assistente">' +
    labels.map((label,index) => '<span class="pw-step ' + (projectWizardState.step === index + 1 ? "is-active" : projectWizardState.step > index + 1 ? "is-done" : "") + '"><b>' + (index + 1) + '</b><span>' + label + '</span></span>').join("") + '</div>';
}
function renderProjectWizardStep() {
  const modal = projectWizardElement(), content = $("#projectWizardContent");
  if (!modal || !content) return;
  const state = projectWizardState;
  let html = "";
  if (state.step === 1) {
    html = '<div class="pw-intro"><span class="eyebrow">PASSO 1 DE 3</span><h3>O que pretende criar?</h3><p>Escolha o tipo de projecto. O LUZACODE vai sugerir modelos adequados.</p></div><div class="pw-type-grid" id="projectWizardTypeChoices">' +
      Object.entries(PROJECT_WIZARD_TYPES).map(([id,item]) => '<button type="button" class="pw-type-card ' + (state.type === id ? "is-selected" : "") + '" data-wizard-type="' + id + '" aria-pressed="' + (state.type === id ? "true" : "false") + '"><span class="pw-type-icon" aria-hidden="true">' + item.icon + '</span><strong>' + escapeHtml(item.label) + '</strong><small>' + escapeHtml(item.description) + '</small></button>').join("") + '</div>';
  } else if (state.step === 2) {
    const type = getProjectWizardType(state.type);
    if (!type) { state.step = 1; renderProjectWizardStep(); return; }
    html = '<div class="pw-intro"><span class="eyebrow">PASSO 2 DE 3</span><h3>Escolha um modelo</h3><p>Comece com uma estrutura pronta e adequada ao tipo de projecto.</p></div><div class="pw-template-grid">' +
      type.templates.map(id => {
        const template = getProjectWizardTemplate(id);
        if (!template) return "";
        const canRun = template.runtimeReady;
        return '<button type="button" class="pw-template-card ' + (state.template === id ? "is-selected" : "") + '" data-wizard-template="' + id + '" aria-pressed="' + (state.template === id ? "true" : "false") + '">' +
          '<span class="pw-template-top"><strong>' + escapeHtml(template.name) + '</strong><span class="pw-template-mark">' + (state.template === id ? "✓" : "+") + '</span></span>' +
          '<small>' + escapeHtml(template.summary) + '</small><span class="pw-template-framework">' + escapeHtml(template.framework) + '</span>' +
          '<span class="pw-runtime-state ' + (canRun ? "is-ready" : "is-pending") + '">' + (canRun ? "Pré-visualização disponível agora" : "Estrutura pronta · execução na Fase 3") + '</span></button>';
      }).join("") + '</div>';
  } else {
    const template = getProjectWizardTemplate(state.template);
    if (!template) { state.step = 2; renderProjectWizardStep(); return; }
    html = '<div class="pw-intro"><span class="eyebrow">PASSO 3 DE 3</span><h3>Dê uma identidade ao projecto</h3><p>O nome e a descrição podem ser alterados mais tarde.</p></div>' +
      '<div class="pw-selected-template"><span>MODELO ESCOLHIDO</span><strong>' + escapeHtml(template.name) + '</strong><small>' + escapeHtml(template.summary) + '</small></div>' +
      '<div class="pw-form"><label for="projectWizardName">Nome do projecto</label><input id="projectWizardName" maxlength="80" value="' + escapeHtml(state.name) + '" placeholder="Ex.: O meu website" autocomplete="off">' +
      '<label for="projectWizardDescription">Descrição <small>(opcional)</small></label><textarea id="projectWizardDescription" maxlength="500" rows="3" placeholder="O que pretende construir?">' + escapeHtml(state.description) + '</textarea>' +
      '<p class="pw-form-note">' + (template.runtimeReady ? "Este modelo pode ser executado e pré-visualizado no editor actual." : "O LUZACODE vai criar a estrutura e os ficheiros. A instalação de dependências e a execução deste framework serão activadas na Fase 3.") + '</p></div>';
  }
  content.innerHTML = projectWizardStepStatus() + html;
  const back = $("#projectWizardBack"), next = $("#projectWizardNext"), create = $("#projectWizardCreate");
  if (back) { back.hidden = state.step === 1; back.disabled = state.step === 1; }
  if (next) { next.hidden = state.step === 3; next.disabled = state.step === 1 ? !state.type : !state.template; }
  if (create) create.hidden = state.step !== 3;
  const status = $("#projectWizardStatus");
  if (status) status.textContent = "";
}
function createWizardFiles(template) {
  const folders = [], files = [], folderByPath = new Map();
  let entryFileId = "";
  for (const entry of template.files()) {
    const rawPath = String(entry[0] || "").replace(/\\\\/g, "/");
    const parts = rawPath.split("/").filter(Boolean);
    if (!parts.length) continue;
    let parentId = null;
    for (let index = 0; index < parts.length - 1; index++) {
      const key = parts.slice(0, index + 1).join("/");
      let folderId = folderByPath.get(key);
      if (!folderId) {
        folderId = createNodeId("folder");
        folders.push({
          id: folderId,
          name: cleanNodeName(parts[index]),
          parentId,
          order: folders.length
        });
        folderByPath.set(key, folderId);
      }
      parentId = folderId;
    }
    const file = {
      id: createNodeId("file"),
      name: cleanNodeName(parts[parts.length - 1]),
      parentId,
      content: String(entry[1] ?? ""),
      binary: false,
      mimeType: "text/plain",
      order: files.length
    };
    files.push(file);
    if (rawPath === String(template.entryFile || "")) entryFileId = file.id;
  }
  return { files, folders, entryFileId };
}
function projectWizardSlug(value) {
  const slug = String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50);
  return slug || "meu-projecto";
}
function createProjectFromWizard() {
  const status = $("#projectWizardStatus");
  const name = String($("#projectWizardName")?.value || projectWizardState.name || "").trim();
  const description = String($("#projectWizardDescription")?.value || "").trim();
  const template = getProjectWizardTemplate(projectWizardState.template);
  if (!getProjectWizardType(projectWizardState.type) || !template) {
    if (status) status.textContent = "Escolha um tipo de projecto e um modelo antes de continuar.";
    return false;
  }
  if (name.length < 2 || name.length > 80) {
    if (status) status.textContent = "O nome deve ter entre 2 e 80 caracteres.";
    $("#projectWizardName")?.focus(); return false;
  }
  if (description.length > 500) {
    if (status) status.textContent = "A descrição não pode ultrapassar 500 caracteres.";
    return false;
  }
  projectWizardState.name = name; projectWizardState.description = description;
  const projectTree = createWizardFiles(template);
  const files = projectTree.files;
  const folders = projectTree.folders;
  const preferred = files.find(file => String(file.id) === projectTree.entryFileId) || files[0] || null;
  const now = new Date().toISOString();
  const project = normalizeProject({
    id: createNodeId("project"), name, description, lang: template.language || "html",
    code: preferred?.content || "", files, folders, favorite: false,
    updated: now, created: now,
    projectType: projectWizardState.type, templateId: projectWizardState.template,
    framework: template.framework, runtimeTarget: template.runtimeTarget,
    runtimeReady: template.runtimeReady === true, templateVersion: template.version || "",
    setupCommand: template.runtimeReady ? "" : "npm install", packageName: projectWizardSlug(name)
  });
  const session=createEditorProjectSession(project,{
    currentProjectId:null,
    activeFileId:preferred?String(preferred.id):null,
    activeFileStrategy:"primary",
    dirty:true
  });
  resetPreviewHistory();
  currentProjectId=session.currentProjectId;
  editorProject=session.project;
  activeFileId=session.activeFileId||"";
  selectedFolderId=session.selectedFolderId;
  expandedFolderIds.clear();
  if (preferred?.parentId) expandFolderPath(preferred.parentId);
  window.openFileIds=session.openFileIds;
  editorDirty=session.dirty; editorRevision++;
  $("#projectName").value = project.name;
  $("#language").value = project.lang === "javascript" ? "javascript" : "html";
  showFileInEditor(preferred);
  window.LuzaCodeEditor?.setLanguageForFile(preferred?.name || "", project.lang);
  updateLines(); renderFileSystem();
  const browserRuntimeSupported=window.LuzaBrowserRuntime?.supports(project)===true;
  $("#console").textContent = template.runtimeReady||browserRuntimeSupported
    ? "Modelo criado. Edite os ficheiros e clique em Executar para pré-visualizar no navegador. O runtime gratuito não instala npm nem inicia um servidor Node."
    : "Estrutura criada. Os ficheiros estão prontos para edição. A pré-visualização deste modelo ainda não está disponível no runtime gratuito do navegador.";
  resetEditorHistory(); starterTemplateDraftUsed = true;
  closeProjectWizard(); showPage("write"); $("#codeEditor").focus();
  toast("Projecto \"" + name + "\" criado com o modelo " + template.name + ".");
  scheduleRecoveryDraft(100);
  window.dispatchEvent(new CustomEvent("luzacode:project-created",{detail:{
    projectId:String(project.id),name:String(project.name||""),aiActionId:String(projectWizardState.aiActionId||"")
  }}));
  return true;
}
function collectProjectWizardFields() {
  if (projectWizardState.step === 3) {
    projectWizardState.name = String($("#projectWizardName")?.value || "");
    projectWizardState.description = String($("#projectWizardDescription")?.value || "");
  }
}
$("#projectWizardBack")?.addEventListener("click", () => {
  collectProjectWizardFields(); projectWizardState.step = Math.max(1,projectWizardState.step - 1); renderProjectWizardStep();
});
$("#projectWizardNext")?.addEventListener("click", () => {
  collectProjectWizardFields();
  if (projectWizardState.step === 1 && !getProjectWizardType(projectWizardState.type)) return;
  if (projectWizardState.step === 2 && !getProjectWizardTemplate(projectWizardState.template)) return;
  projectWizardState.step = Math.min(3,projectWizardState.step + 1); renderProjectWizardStep();
  if (projectWizardState.step === 3) $("#projectWizardName")?.focus();
});
$("#projectWizardCreate")?.addEventListener("click", createProjectFromWizard);
$("#projectWizardCancel")?.addEventListener("click", closeProjectWizard);
$("#projectWizardModal")?.addEventListener("click", event => {
  if (event.target?.matches?.("[data-wizard-close]")) { closeProjectWizard(); return; }
  const typeCard = event.target?.closest?.("[data-wizard-type]");
  if (typeCard) {
    projectWizardState.type = typeCard.getAttribute("data-wizard-type") || "";
    projectWizardState.template = ""; renderProjectWizardStep();
    $("#projectWizardNext")?.focus(); return;
  }
  const templateCard = event.target?.closest?.("[data-wizard-template]");
  if (templateCard) {
    projectWizardState.template = templateCard.getAttribute("data-wizard-template") || "";
    renderProjectWizardStep(); $("#projectWizardNext")?.focus();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projectWizardElement() && !projectWizardElement().hidden) closeProjectWizard();
});
async function newProject() {
  if (!activeAccountId()) { showAuthModal(); return false; }
  if (editorDirty) {
    if (!confirm("Existem alterações por guardar. Clique em OK para guardar antes de criar outro projecto; Cancelar mantém o trabalho actual.")) return false;
    if (!await saveProject()) return false;
  }
  return openProjectWizard();
}
$("#newBtn").onclick = newProject;
$("#newProjectFromPage").onclick = newProject;


function updateLines(){
  const count=$("#codeEditor").value.split("\n").length;
  $("#lineNums").textContent=Array.from({length:count},(_,i)=>i+1).join("\n");
}
$("#codeEditor").oninput=noteCodeEditorInput;
$("#codeEditor").addEventListener("focus",()=>{lastInteractionZone="editor";});
$("#codeEditor").addEventListener("pointerdown",()=>{lastInteractionZone="editor";});
$("#codeEditor").onscroll=()=>$("#lineNums").scrollTop=$("#codeEditor").scrollTop;
$("#projectName")?.addEventListener("input",()=>{if(editorProject){editorDirty=true;editorRevision++;scheduleRecoveryDraft(500);}});
$("#language")?.addEventListener("change",()=>{if(editorProject){editorDirty=true;editorRevision++;scheduleRecoveryDraft(500);}});

function createFile(){
  const historyBefore=beginTrackedEdit();
  ensureEditorProject();
  const folderId=selectedFolderId||null;
  let name=prompt(`Nome do novo arquivo${folderId?` dentro de “${getFolderById(folderId)?.name||"pasta"}”`:" na raiz do projeto"}:`,"index.html");
  if(name===null) return;
  name=cleanNodeName(name);
  if(!name) return toast("Indique um nome para o arquivo.");
  if(isNameTaken(name,folderId,"file")) return toast("Já existe um arquivo com esse nome nessa pasta.");
  const ext=getFileExtension(name);
  let content="";
  if(ext==="html") content='<!DOCTYPE html>\n<html lang="pt">\n<head>\n  <meta charset="UTF-8">\n  <title>Novo arquivo</title>\n</head>\n<body>\n\n</body>\n</html>';
  else if(ext==="css") content='body {\n  margin: 0;\n}\n';
  else if(["js","mjs","cjs","jsx","ts","tsx"].includes(ext)) content='// Novo arquivo JavaScript\n';
  else if(ext==="json"||ext==="webmanifest") content=ext==="webmanifest"?JSON.stringify({name:"Meu site",short_name:"Site",start_url:"./",display:"standalone",icons:[]},null,2):'{}';
  else if(["md","markdown"].includes(ext)) content="# Novo documento\n\nEscreva aqui a documentação do projeto.\n";
  else if(ext==="xml") content='<?xml version="1.0" encoding="UTF-8"?>\n<root>\n</root>\n';
  else if(ext==="svg") content='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" role="img" aria-label="Imagem de exemplo"><rect width="320" height="120" rx="16" fill="#4f46e5"/><text x="160" y="68" text-anchor="middle" font-family="Arial" font-size="24" fill="white">LUZACODE</text></svg>';
  const binaryAssetExtensions=new Set(["png","jpg","jpeg","gif","webp","avif","ico","bmp","woff","woff2","ttf","otf","mp3","wav","ogg","m4a","aac","mp4","webm","mov","ogv"]);
  if(binaryAssetExtensions.has(ext)) return toast(`Para criar um ficheiro ${ext.toUpperCase()} válido, utilize Importar e selecione um ficheiro real do computador.`);
  const fileId=createNodeId("file");
  const createdFile=window.LuzaCodeEditorFiles?.createFile?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    id:fileId,name,parentId:folderId,content,order:Date.now()
  });
  if(createdFile&&!createdFile.ok)return toast("Não foi possível criar o ficheiro neste local.");
  const file=createdFile?.ok?createdFile.item:{id:fileId,name,parentId:folderId,content,order:Date.now()};
  editorProject.files=createdFile?.ok?createdFile.files:[...(editorProject.files||[]),file];
  if(folderId) expandFolderPath(folderId);
  activeFileId=String(file.id);
  window.openFileIds=Array.isArray(window.openFileIds)?window.openFileIds.map(String):[];
  window.openFileIds.push(String(file.id));
  $("#codeEditor").readOnly=false;
  $("#codeEditor").setAttribute("aria-label","Editor de código");
  $("#codeEditor").value=content;
  window.LuzaCodeEditor?.setLanguageForFile(name,$("#language")?.value||"html");
  editorDirty=true;
  updateLines();
  renderFileSystem();
  $("#codeEditor").focus();
  finishTrackedEdit(historyBefore);
  toast(`Arquivo “${name}” criado.`);
}

function createFolder(){
  const historyBefore=beginTrackedEdit();
  ensureEditorProject();
  const parentId=selectedFolderId||null;
  let name=prompt(`Nome da nova pasta${parentId?` dentro de “${getFolderById(parentId)?.name||"pasta"}”`:" na raiz do projeto"}:`,"nova-pasta");
  if(name===null) return;
  name=cleanNodeName(name);
  if(!name) return toast("Indique um nome para a pasta.");
  if(isNameTaken(name,parentId,"folder")) return toast("Já existe uma pasta com esse nome nesse local.");
  const folderId=createNodeId("folder");
  const createdFolder=window.LuzaCodeEditorFiles?.createFolder?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    id:folderId,name,parentId,order:Date.now()
  });
  if(createdFolder&&!createdFolder.ok)return toast("Não foi possível criar a pasta neste local.");
  const folder=createdFolder?.ok?createdFolder.item:{id:folderId,name,parentId,order:Date.now()};
  editorProject.folders=createdFolder?.ok?createdFolder.folders:[...(editorProject.folders||[]),folder];
  if(parentId) expandFolderPath(parentId);
  selectedFolderId=String(folder.id);
  renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast(`Pasta “${name}” criada.`);
}

function renameNode(type,id){
  const historyBefore=beginTrackedEdit();
  ensureEditorProject();
  const collection=type==="folder"?editorProject.folders:editorProject.files;
  const node=collection.find(item=>String(item.id)===String(id));
  if(!node) return;
  let name=prompt("Novo nome:",node.name);
  if(name===null) return;
  name=cleanNodeName(name);
  if(!name) return toast("O nome não pode ficar vazio.");
  if(isNameTaken(name,node.parentId||null,type,node.id)) return toast("Já existe um item com esse nome nesse local.");
  const renamed=window.LuzaCodeEditorFiles?.renameNode?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    id:String(id),kind:type,name
  });
  if(renamed&&!renamed.ok)return toast("Não foi possível actualizar o nome deste item.");
  if(renamed?.ok){editorProject.files=renamed.files;editorProject.folders=renamed.folders;}
  else node.name=name;
  editorDirty=true;
  renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast("Nome atualizado.");
}

function duplicateFile(id){
  const historyBefore=beginTrackedEdit();
  ensureEditorProject();
  const source=getFileById(id); if(!source) return;
  const dot=source.name.lastIndexOf(".");
  const base=dot>0?source.name.slice(0,dot):source.name;
  const ext=dot>0?source.name.slice(dot):"";
  let name=`${base} copy${ext}`;
  let n=2;
  while(isNameTaken(name,source.parentId||null,"file")) name=`${base} copy ${n++}${ext}`;
  const duplicate=window.LuzaCodeEditorFiles?.duplicateFile?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    sourceId:String(id),newId:createNodeId("file"),order:Date.now()
  });
  if(duplicate&&!duplicate.ok)return toast("Não foi possível duplicar este ficheiro.");
  const file=duplicate?.ok?duplicate.item:{id:createNodeId("file"),name,parentId:source.parentId||null,content:source.content,binary:!!source.binary,mimeType:source.mimeType||"application/octet-stream",order:Date.now()};
  editorProject.files=duplicate?.ok?duplicate.files:[...(editorProject.files||[]),file];
  activeFileId=String(file.id);
  window.openFileIds=Array.isArray(window.openFileIds)?window.openFileIds.map(String):[];
  window.openFileIds.push(String(file.id));
  showFileInEditor(file);
  editorDirty=true;
  updateLines();
  renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast(`Cópia “${name}” criada.`);
}

function removeFolderRecursive(folderId){
  const typedRemoval=window.LuzaCodeEditorFiles?.removeFolderTree?.({
    files:editorProject.files||[],folders:editorProject.folders||[],folderId:String(folderId)
  });
  if(typedRemoval?.ok){
    editorProject.files=typedRemoval.files;
    editorProject.folders=typedRemoval.folders;
  }else{
    const ids=new Set([String(folderId)]);
    let changed=true;
    while(changed){
      changed=false;
      (editorProject.folders||[]).forEach(folder=>{
        if(folder.parentId&&ids.has(String(folder.parentId))&&!ids.has(String(folder.id))){ids.add(String(folder.id));changed=true;}
      });
    }
    editorProject.folders=editorProject.folders.filter(folder=>!ids.has(String(folder.id)));
    editorProject.files=editorProject.files.filter(file=>!file.parentId||!ids.has(String(file.parentId)));
  }
  if(activeFileId&&!getFileById(activeFileId)){
    const next=editorProject.files[0];
    activeFileId=next?String(next.id):null;
    window.openFileIds=next?[String(next.id)]:[];
    showFileInEditor(next);
  }
}

function deleteNode(type,id){
  const historyBefore=beginTrackedEdit();
  ensureEditorProject();
  if(type==="file"){
    if(editorProject.files.length<=1) return toast("O projeto precisa ter pelo menos um arquivo.");
    const file=getFileById(id); if(!file) return;
    if(!confirm(`Apagar “${file.name}”?`)) return;
    syncTextareaToActiveFile();
    const removed=window.LuzaCodeEditorFiles?.removeFile?.({
      files:editorProject.files||[],folders:editorProject.folders||[],fileId:String(id)
    });
    editorProject.files=removed?.ok?removed.files:editorProject.files.filter(item=>String(item.id)!==String(id));
    window.openFileIds=(window.openFileIds||[]).filter(openId=>String(openId)!==String(id));
    if(String(activeFileId)===String(id)){
      const next=editorProject.files[0];
      activeFileId=next?String(next.id):null;
      showFileInEditor(next);
    }
  }else{
    const folder=getFolderById(id); if(!folder) return;
    if(!confirm(`Apagar a pasta “${folder.name}” e todo o seu conteúdo?`)) return;
    syncTextareaToActiveFile();
    removeFolderRecursive(id);
    if(String(selectedFolderId)===String(id)) selectedFolderId=folder.parentId||null;
  }
  editorDirty=true;
  updateLines();
  renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast("Item apagado.");
}

$("#newFileBtn").onclick=createFile;
$("#newFolderBtn").onclick=createFolder;
$("#importFilesBtn").onclick=()=>{pendingImportFolderId=undefined;$("#importFilesInput").click();};

const textFileExtensions=new Set(["txt","html","htm","css","js","mjs","cjs","jsx","ts","tsx","json","py","md","markdown","xml","csv","svg","sql","yml","yaml","ini","conf","log","sh","bash","bat","cmd","ps1","php","java","c","h","cpp","hpp","cs","go","rs","rb","pl","swift","kt","dart","vue","svelte","tex","tsv","properties","toml","env","gitignore","gitattributes","dockerignore","editorconfig","npmrc","nvmrc","lock","webmanifest","r","ipynb","gradle","graphql","gql","astro","less","scss","sass"]);
const textFileBasenames=new Set(["dockerfile","makefile","license","licence","readme","changelog","changes","authors","contributors","notice","procfile","gemfile","rakefile","brewfile","justfile","taskfile","cmakelists.txt","requirements","pifile","pipfile","cargo.lock","go.sum","go.mod","package-lock","copying","funding","todo","hosts","fstab","passwd","group"]);
const knownBinaryExtensions=new Set(["png","jpg","jpeg","gif","webp","avif","ico","bmp","tif","tiff","pdf","zip","7z","rar","gz","bz2","xz","exe","dll","so","dylib","bin","woff","woff2","ttf","otf","mp3","wav","ogg","m4a","aac","mp4","webm","mov","ogv","avi","class","jar","pyc","wasm"]);
function isKnownTextFilename(name){
  const base=String(name||"").split(/[\/]/).pop().trim().toLowerCase();
  if(textFileBasenames.has(base)) return true;
  if(/^\.env(?:\..+)?$/.test(base)||/^\.(?:gitignore|gitattributes|gitmodules|dockerignore|editorconfig|npmrc|nvmrc|prettierrc|eslintrc|browserslistrc|babelrc)(?:\..*)?$/.test(base)) return true;
  const ext=getFileExtension(base);
  return textFileExtensions.has(ext);
}
function isTextPayload(name,type,bytes){
  const base=String(name||"").split(/[\/]/).pop().trim().toLowerCase();
  const mime=String(type||"").split(";")[0].trim().toLowerCase();
  if(isKnownTextFilename(base)||mime.startsWith("text/")||["application/json","application/javascript","application/xml","application/x-sh","application/sql","application/manifest+json","application/yaml","application/toml"].includes(mime)) return true;
  if(mime.startsWith("image/")||mime.startsWith("audio/")||mime.startsWith("video/")||mime.startsWith("font/")||knownBinaryExtensions.has(getFileExtension(base))) return false;
  // Para nomes sem extensão ou formatos desconhecidos, só classificar como texto se o conteúdo
  // for UTF-8 válido e não contiver bytes de controlo típicos de ficheiros binários.
  try{
    const decoded=new TextDecoder("utf-8",{fatal:true}).decode(bytes);
    if(decoded.includes("\u0000")) return false;
    for(let i=0;i<decoded.length;i++){
      const code=decoded.charCodeAt(i);
      if(code<32&&code!==9&&code!==10&&code!==12&&code!==13) return false;
    }
    return true;
  }catch{return false;}
}
function bytesToBase64(bytes){
  let binary="";
  const chunkSize=0x8000;
  for(let i=0;i<bytes.length;i+=chunkSize) binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+chunkSize,bytes.length)));
  return btoa(binary);
}
function base64ToBytes(value){
  const binary=atob(String(value||""));
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
  return bytes;
}
function uniqueImportedName(original,parentId){
  let name=cleanNodeName(original)||"ficheiro-importado.txt";
  if(!isNameTaken(name,parentId,"file")) return name;
  const dot=name.lastIndexOf("."),base=dot>0?name.slice(0,dot):name,ext=dot>0?name.slice(dot):"";
  let n=2,candidate=`${base} (${n})${ext}`;
  while(isNameTaken(candidate,parentId,"file")) candidate=`${base} (${++n})${ext}`;
  return candidate;
}
async function importSelectedFiles(fileList){
  ensureEditorProject();
  const requestedParentId=pendingImportFolderId;
  pendingImportFolderId=undefined;
  const selected=Array.from(fileList||[]);
  if(!selected.length) return;
  const maxFileBytes=25*1024*1024,maxBatchBytes=50*1024*1024;
  let totalImportedBytes=0;
  const failures=[];
  const historyBefore=beginTrackedEdit();
  const parentId=requestedParentId!==undefined?requestedParentId:(selectedFolderId||null);
  const collisions=selected.filter(picked=>{
    const name=cleanNodeName(picked.name).toLowerCase();
    return editorProject.files.some(file=>file.name.toLowerCase()===name&&(file.parentId||null)===(parentId||null));
  });
  const replaceConflicts=collisions.length?confirm(`Já existem ${collisions.length} ficheiro(s) com o mesmo nome.\n\nOK — substituir os ficheiros existentes.\nCancelar — importar cópias com nomes alternativos.`):false;
  let imported=0,failed=0,firstId=null;
  const replacedIds=new Set();
  for(const picked of selected){
    try{
      const fileBytes=Number(picked.size)||0;
      if(fileBytes>maxFileBytes)throw new Error("O limite por ficheiro é 25 MB.");
      if(totalImportedBytes+fileBytes>maxBatchBytes)throw new Error("Esta selecção ultrapassa 50 MB no total. Importe os restantes ficheiros numa segunda selecção.");
      const bytes=new Uint8Array(await picked.arrayBuffer());
      const ext=getFileExtension(picked.name);
      const isText=isTextPayload(picked.name,picked.type,bytes);
      const content=isText?new TextDecoder("utf-8").decode(bytes):bytesToBase64(bytes);
      const guessedMime=previewMimeType({name:picked.name,mimeType:"application/octet-stream"});
      const binary=!isText,mimeType=(picked.type&&picked.type!=="application/octet-stream")?picked.type:(isText?(guessedMime!=="application/octet-stream"?guessedMime:"text/plain"):guessedMime);
      const cleanName=cleanNodeName(picked.name)||"ficheiro-importado.txt";
      const existing=replaceConflicts?editorProject.files.find(file=>!replacedIds.has(String(file.id))&&file.name.toLowerCase()===cleanName.toLowerCase()&&(file.parentId||null)===(parentId||null)):null;
      if(existing){
        replacedIds.add(String(existing.id));
        existing.content=content;existing.binary=binary;existing.mimeType=mimeType;existing.size=fileBytes;
        if(!firstId)firstId=String(existing.id);
      }else{
        const file={id:createNodeId("file"),name:uniqueImportedName(cleanName,parentId),parentId,content,binary,mimeType,size:fileBytes,order:Date.now()+imported};
        editorProject.files.push(file);
        if(!firstId)firstId=String(file.id);
      }
      imported++;
      totalImportedBytes+=fileBytes;
    }catch(err){console.error("Falha ao importar ficheiro:",picked?.name,err);failed++;failures.push(String(picked?.name||"Ficheiro")+": "+String(err?.message||"falha na leitura"));}
  }
  if(imported){
    editorDirty=true;
    if(parentId){
      selectedFolderId=String(parentId);
      expandFolderPath(parentId);
    }
    if(firstId){
      const first=getFileById(firstId);
      activeFileId=firstId;
      window.openFileIds=Array.isArray(window.openFileIds)?window.openFileIds.map(String):[];
      if(!window.openFileIds.includes(firstId)) window.openFileIds.push(firstId);
      showFileInEditor(first);
    }
    updateLines();renderFileSystem();
    finishTrackedEdit(historyBefore);
    toast(`${imported} ficheiro(s) importado(s)${failed?"; "+failed+" falharam: "+failures.slice(0,2).join(" · "):""}.`);
  }else{
    finishTrackedEdit(historyBefore);
    toast("Não foi possível importar os ficheiros selecionados."+ (failures.length?" "+failures.slice(0,2).join(" · "):""));
  }
  $("#importFilesInput").value="";
}
$("#importFilesInput").addEventListener("change",e=>importSelectedFiles(e.target.files));
$("#importFilesInput").addEventListener("cancel",()=>{pendingImportFolderId=undefined;});

$("#fileTree").onclick=e=>{
  const action=e.target.closest("[data-node-action]");
  if(action){
    e.preventDefault();e.stopPropagation();
    fileShortcutTargetId=null;
    const type=action.dataset.nodeType,id=action.dataset.nodeId,op=action.dataset.nodeAction;
    if(op==="import"&&type==="folder"){
      syncTextareaToActiveFile();
      selectedFolderId=String(id);
      expandFolderPath(id);
      pendingImportFolderId=String(id);
      renderFileSystem();
      $("#importFilesInput").click();
    }
    if(op==="rename") renameNode(type,id);
    if(op==="duplicate"&&type==="file") duplicateFile(id);
    if(op==="delete") deleteNode(type,id);
    return;
  }
  const node=e.target.closest("[data-node-id]");
  if(!node) return;
  const type=node.dataset.nodeType,id=node.dataset.nodeId;
  if(type==="folder"){
    flushPendingTextHistory();
    syncTextareaToActiveFile();
    lastInteractionZone="fileTree";
    fileShortcutTargetId=null;
    selectedFolderId=String(id);
    if(expandedFolderIds.has(String(id))) expandedFolderIds.delete(String(id));
    else expandFolderPath(id);
    renderFileSystem();
    syncHistoryBaseline();
  }else{
    loadActiveFile(id,true);
    lastInteractionZone="fileTree";
    fileShortcutTargetId=String(id);
  }
};
$("#fileTabs").onclick=e=>{
  const tab=e.target.closest("[data-tab-id]");
  if(tab){
    loadActiveFile(tab.dataset.tabId,true);
    lastInteractionZone="fileTree";
    fileShortcutTargetId=String(tab.dataset.tabId);
  }
};

function uniqueCopiedFileName(fileName,parentId){
  const dot=fileName.lastIndexOf(".");
  const base=dot>0?fileName.slice(0,dot):fileName;
  const ext=dot>0?fileName.slice(dot):"";
  let candidate=`${base} copy${ext}`,n=2;
  while(isNameTaken(candidate,parentId,"file")) candidate=`${base} copy ${n++}${ext}`;
  return candidate;
}
function moveFileToFolder(fileId,destinationFolderId){
  ensureEditorProject();
  const file=getFileById(fileId);
  if(!file)return false;
  syncTextareaToActiveFile();
  const parentId=destinationFolderId?String(destinationFolderId):null;
  const legacyValidation=window.LuzaCodeEditorDomain?.validateFileMove?.(
    editorProject?.files||[],editorProject?.folders||[],String(fileId),parentId
  );
  if(legacyValidation&&!legacyValidation.ok){
    const messages={"missing-source":"O ficheiro já não existe.","missing-destination":"A pasta de destino já não existe.","same-parent":"O ficheiro já está nesta pasta."};
    toast(messages[legacyValidation.reason]||"Não foi possível mover o ficheiro.");
    return false;
  }
  const typedMove=window.LuzaCodeEditorFiles?.moveFile?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    fileId:String(fileId),destinationFolderId:parentId
  });
  if(typedMove&&!typedMove.ok){
    const messages={
      "missing-source":"O ficheiro já não existe.",
      "missing-destination":"A pasta de destino já não existe.",
      "same-parent":"O ficheiro já está nesta pasta."
    };
    toast(messages[typedMove.reason]||"Não foi possível mover o ficheiro.");
    return false;
  }
  if(!typedMove&&parentId&&!getFolderById(parentId)){toast("A pasta de destino já não existe.");return false;}
  if(!typedMove&&(file.parentId||null)===(parentId||null)){toast("O ficheiro já está nesta pasta.");return false;}
  const historyBefore=beginTrackedEdit();
  let renamed=false;
  if(typedMove?.ok){
    editorProject.files=typedMove.files;
    editorProject.folders=typedMove.folders;
    renamed=typedMove.renamed;
  }else{
    if(isNameTaken(file.name,parentId,"file",file.id)){
      file.name=uniqueImportedName(file.name,parentId);
      renamed=true;
    }
    file.parentId=parentId;
  }
  const movedFile=getFileById(fileId)||file;
  if(parentId){selectedFolderId=parentId;expandFolderPath(parentId);}else selectedFolderId=null;
  editorDirty=true;
  renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast(renamed?"Ficheiro movido e renomeado para “"+movedFile.name+"” por existir um nome igual.":"Ficheiro “"+movedFile.name+"” movido para "+(parentId?"“"+(getFolderById(parentId)?.name||"pasta")+"”":"a raiz do projecto")+".");
  return true;
}

function uniqueMovedFolderName(folderName,parentId,ignoreId){
  const dot=folderName.lastIndexOf(".");
  const base=dot>0?folderName.slice(0,dot):folderName;
  const ext=dot>0?folderName.slice(dot):"";
  let candidate=base+" copy"+ext,n=2;
  while(isNameTaken(candidate,parentId,"folder",ignoreId))candidate=base+" copy "+(n++)+ext;
  return candidate;
}
function getDescendantFolderIds(folderId){
  const typedResult=window.LuzaCodeEditorDomain?.getDescendantFolderIds?.(
    editorProject?.folders||[],String(folderId)
  );
  if(Array.isArray(typedResult))return new Set(typedResult.map(String));
  const descendants=new Set([String(folderId)]);
  let changed=true;
  while(changed){
    changed=false;
    for(const folder of editorProject?.folders||[]){
      if(folder.parentId&&descendants.has(String(folder.parentId))&&!descendants.has(String(folder.id))){descendants.add(String(folder.id));changed=true;}
    }
  }
  return descendants;
}
function moveFolderToFolder(folderId,destinationFolderId){
  ensureEditorProject();
  const folder=getFolderById(folderId);
  if(!folder)return false;
  syncTextareaToActiveFile();
  const parentId=destinationFolderId?String(destinationFolderId):null;
  const legacyValidation=window.LuzaCodeEditorDomain?.validateFolderMove?.(
    editorProject?.folders||[],String(folderId),parentId
  );
  if(legacyValidation&&!legacyValidation.ok){
    const messages={"missing-source":"A pasta já não existe.","missing-destination":"A pasta de destino já não existe.","self":"Uma pasta não pode ser movida para dentro de si própria.","descendant":"Não é possível mover uma pasta para dentro dela própria ou de uma das suas subpastas.","same-parent":"A pasta já está neste local."};
    toast(messages[legacyValidation.reason]||"Não foi possível mover a pasta.");
    return false;
  }
  const typedMove=window.LuzaCodeEditorFiles?.moveFolder?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    folderId:String(folderId),destinationFolderId:parentId
  });
  if(typedMove&&!typedMove.ok){
    const messages={
      "missing-source":"A pasta já não existe.",
      "missing-destination":"A pasta de destino já não existe.",
      "self":"Uma pasta não pode ser movida para dentro de si própria.",
      "descendant":"Não é possível mover uma pasta para dentro dela própria ou de uma das suas subpastas.",
      "same-parent":"A pasta já está neste local."
    };
    toast(messages[typedMove.reason]||"Não foi possível mover a pasta.");
    return false;
  }
  if(!typedMove&&parentId&&!getFolderById(parentId)){toast("A pasta de destino já não existe.");return false;}
  if(!typedMove&&parentId===String(folder.id)){toast("Uma pasta não pode ser movida para dentro de si própria.");return false;}
  const descendants=getDescendantFolderIds(folder.id);
  if(!typedMove&&parentId&&descendants.has(parentId)){
    toast("Não é possível mover uma pasta para dentro dela própria ou de uma das suas subpastas.");return false;
  }
  if(!typedMove&&(folder.parentId||null)===(parentId||null)){toast("A pasta já está neste local.");return false;}
  const historyBefore=beginTrackedEdit();
  let renamed=false;
  if(typedMove?.ok){
    editorProject.files=typedMove.files;
    editorProject.folders=typedMove.folders;
    renamed=typedMove.renamed;
  }else{
    if(isNameTaken(folder.name,parentId,"folder",folder.id)){
      folder.name=uniqueMovedFolderName(folder.name,parentId,folder.id);
      renamed=true;
    }
    folder.parentId=parentId;
  }
  const movedFolder=getFolderById(folderId)||folder;
  selectedFolderId=String(folder.id);
  expandFolderPath(folder.id);
  editorDirty=true;
  renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast(renamed?"Pasta movida e renomeada para “"+movedFolder.name+"” por já existir uma pasta com esse nome.":"Pasta “"+movedFolder.name+"” e todo o seu conteúdo movidos para "+(parentId?"“"+(getFolderById(parentId)?.name||"pasta")+"”":"a raiz do projecto")+".");
  return true;
}

function copyFileToFolder(fileId,destinationFolderId){
  ensureEditorProject();
  syncTextareaToActiveFile();
  const source=getFileById(fileId);
  if(!source)return false;
  const parentId=destinationFolderId?String(destinationFolderId):null;
  if(parentId&&!getFolderById(parentId)){toast("A pasta de destino já não existe.");return false;}
  const historyBefore=beginTrackedEdit();
  const typedCopy=window.LuzaCodeEditorFiles?.copyFile?.({
    files:editorProject.files||[],folders:editorProject.folders||[],
    fileId:String(fileId),newId:createNodeId("file"),destinationFolderId:parentId,order:Date.now()
  });
  if(typedCopy&&!typedCopy.ok){toast("Não foi possível copiar o ficheiro para este local.");return false;}
  const file=typedCopy?.ok?typedCopy.item:{
    id:createNodeId("file"),name:uniqueCopiedFileName(source.name,parentId),parentId,
    content:source.content,binary:!!source.binary,mimeType:source.mimeType||"application/octet-stream",order:Date.now()
  };
  editorProject.files=typedCopy?.ok?typedCopy.files:[...(editorProject.files||[]),file];
  selectedFolderId=parentId;
  if(parentId)expandFolderPath(parentId);
  activeFileId=String(file.id);
  window.openFileIds=Array.isArray(window.openFileIds)?window.openFileIds.map(String):[];
  window.openFileIds.push(String(file.id));
  showFileInEditor(file);
  editorDirty=true;
  updateLines();renderFileSystem();
  finishTrackedEdit(historyBefore);
  toast("Ficheiro copiado para “"+(getFolderById(parentId)?.name||"raiz do projecto")+"”.");
  return true;
}

function pasteFileClipboard(){
  if(!fileClipboard) return false;
  const clipboard={...fileClipboard};
  if(!getFileById(clipboard.id)){fileClipboard=null;renderFileTree();toast("O ficheiro copiado já não existe.");return true;}
  const destination=selectedFolderId||null;
  if(clipboard.mode==="cut"){
    const moved=moveFileToFolder(clipboard.id,destination);
    fileClipboard=null;
    renderFileTree();
    if(!moved) syncHistoryBaseline();
    return true;
  }
  copyFileToFolder(clipboard.id,destination);
  renderFileTree();
  return true;
}

let draggingProjectItem=null;
let touchFileDrag=null;
let suppressFileTreeClickUntil=0;

function showFileRootDropZone(){
  const tree=$("#fileTree");
  if(!tree)return null;
  let zone=tree.querySelector('.file-root-drop[data-drop-target="root"]');
  if(zone)return zone;
  zone=document.createElement("div");
  zone.className="file-root-drop";
  zone.dataset.dropTarget="root";
  zone.setAttribute("role","status");
  zone.setAttribute("aria-label","Mover para a raiz do projecto");
  const icon=document.createElement("span");
  icon.innerHTML=luzaIcon("folder-open",15);
  const label=document.createElement("span");
  label.textContent="Mover para a raiz";
  const hint=document.createElement("small");
  hint.textContent="Solte aqui";
  zone.append(icon,label,hint);
  tree.insertBefore(zone,tree.firstChild);
  return zone;
}
function clearFileDropHighlights(){
  const tree=$("#fileTree");
  if(tree){
    tree.querySelectorAll(".drop-target,.dragging,.drop-active").forEach(node=>node.classList.remove("drop-target","dragging","drop-active"));
    tree.querySelector(".file-root-drop")?.remove();
    tree.classList.remove("external-file-drop","touch-dragging");
  }
  document.querySelector('.file-drag-ghost[data-luza-file-ghost="1"]')?.remove();
}
function resolveFileDropDestination(target){
  const tree=$("#fileTree");
  const element=target&&target.nodeType===1?target:target?.parentElement;
  if(!tree||!element||!tree.contains(element))return {inside:false,parentId:null,kind:"outside",element:null};
  const root=element.closest('.file-root-drop[data-drop-target="root"]');
  if(root&&tree.contains(root))return {inside:true,parentId:null,kind:"root",element:root};
  const folder=element.closest('.folder-node[data-drop-target="folder"]');
  if(folder&&tree.contains(folder))return {inside:true,parentId:String(folder.dataset.nodeId||""),kind:"folder",element:folder};
  const file=element.closest('.file-node[data-node-type="file"]');
  if(file&&tree.contains(file)){
    const item=getFileById(file.dataset.nodeId);
    return {inside:true,parentId:item?.parentId?String(item.parentId):null,kind:"sibling",element:file};
  }
  return {inside:true,parentId:null,kind:"root",element:tree};
}
function updateFileDropFeedback(destination){
  const tree=$("#fileTree");
  if(!tree)return;
  tree.querySelectorAll(".drop-target,.drop-active").forEach(node=>node.classList.remove("drop-target","drop-active"));
  if(!destination?.inside)return;
  if(destination.kind==="root")showFileRootDropZone()?.classList.add("drop-active");
  else if(destination.kind==="folder")destination.element?.classList.add("drop-target");
}
function finishInternalFileMove(item,destination){
  if(!item||!destination?.inside){
    toast("Solte o ficheiro ou a pasta numa pasta ou na zona “Mover para a raiz”.");
    return false;
  }
  if(item.type==="file")return moveFileToFolder(item.id,destination.parentId);
  if(item.type==="folder")return moveFolderToFolder(item.id,destination.parentId);
  return false;
}
function startTouchFileDrag(state){
  if(!state||touchFileDrag!==state)return;
  const item=state.type==="file"?getFileById(state.id):getFolderById(state.id);
  if(!item)return;
  state.dragging=true;
  draggingProjectItem={type:state.type,id:state.id,source:"touch"};
  state.node.classList.add("dragging");
  fileClipboard=null;
  const tree=$("#fileTree");
  tree.classList.add("touch-dragging");
  showFileRootDropZone();
  const ghost=document.createElement("div");
  ghost.className="file-drag-ghost";
  ghost.dataset.luzaFileGhost="1";
  ghost.setAttribute("aria-hidden","true");
  ghost.textContent=(state.type==="folder"?"Pasta: ":"Ficheiro: ")+String(item.name||"");
  document.body.appendChild(ghost);
  state.ghost=ghost;
  ghost.style.left=state.x+"px";
  ghost.style.top=state.y+"px";
}
function updateTouchFileDrag(state,x,y){
  if(!state||!state.dragging)return;
  state.x=x;state.y=y;
  if(state.ghost){
    state.ghost.style.left=x+"px";
    state.ghost.style.top=y+"px";
  }
  const target=document.elementFromPoint(x,y);
  updateFileDropFeedback(resolveFileDropDestination(target));
  const tree=$("#fileTree");
  const bounds=tree.getBoundingClientRect();
  const edge=Math.max(28,Math.min(48,bounds.height*.16));
  if(y<bounds.top+edge)tree.scrollTop-=Math.max(5,Math.ceil((bounds.top+edge-y)/3));
  else if(y>bounds.bottom-edge)tree.scrollTop+=Math.max(5,Math.ceil((y-(bounds.bottom-edge))/3));
}
function cleanupTouchFileDrag(state){
  if(!state)return;
  if(state.timer)clearTimeout(state.timer);
  state.node?.classList.remove("dragging");
  state.ghost?.remove();
  if(touchFileDrag===state)touchFileDrag=null;
  if(draggingProjectItem?.source==="touch")draggingProjectItem=null;
  clearFileDropHighlights();
}
function touchByIdentifier(list,identifier){
  return Array.from(list||[]).find(item=>item.identifier===identifier)||null;
}

const fileTreeElement=$("#fileTree");
fileTreeElement.addEventListener("click",event=>{
  if(Date.now()<suppressFileTreeClickUntil){
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
  }
},true);
fileTreeElement.addEventListener("contextmenu",event=>{
  if(touchFileDrag?.dragging)event.preventDefault();
},true);
fileTreeElement.addEventListener("touchstart",event=>{
  if(event.touches.length!==1)return;
  if(event.target.closest?.("[data-node-action],.folder-import"))return;
  const node=event.target.closest?.('.file-node[data-node-type][data-node-id]');
  if(!node)return;
  const type=String(node.dataset.nodeType||"");
  const id=String(node.dataset.nodeId||"");
  const valid=type==="file"?!!getFileById(id):type==="folder"?!!getFolderById(id):false;
  if(!valid)return;
  if(touchFileDrag?.timer)clearTimeout(touchFileDrag.timer);
  const touch=event.changedTouches[0]||event.touches[0];
  const state={type,id,node,touchId:touch.identifier,startX:touch.clientX,startY:touch.clientY,x:touch.clientX,y:touch.clientY,dragging:false,moved:false,ghost:null,timer:null};
  touchFileDrag=state;
  state.timer=window.setTimeout(()=>startTouchFileDrag(state),420);
},{passive:true});
fileTreeElement.addEventListener("touchmove",event=>{
  const state=touchFileDrag;
  if(!state)return;
  const touch=touchByIdentifier(event.touches,state.touchId);
  if(!touch)return;
  const distance=Math.hypot(touch.clientX-state.startX,touch.clientY-state.startY);
  if(!state.dragging&&distance>12){
    cleanupTouchFileDrag(state);
    return;
  }
  if(!state.dragging)return;
  if(distance>8)state.moved=true;
  if(event.cancelable)event.preventDefault();
  updateTouchFileDrag(state,touch.clientX,touch.clientY);
},{passive:false});
fileTreeElement.addEventListener("touchend",event=>{
  const state=touchFileDrag;
  if(!state)return;
  const touch=touchByIdentifier(event.changedTouches,state.touchId);
  if(touch){state.x=touch.clientX;state.y=touch.clientY;}
  const shouldMove=state.dragging&&state.moved;
  const item={type:state.type,id:state.id};
  const destination=shouldMove?resolveFileDropDestination(document.elementFromPoint(state.x,state.y)):null;
  if(shouldMove){
    if(event.cancelable)event.preventDefault();
    suppressFileTreeClickUntil=Date.now()+600;
  }
  cleanupTouchFileDrag(state);
  if(shouldMove)finishInternalFileMove(item,destination);
},{passive:false});
fileTreeElement.addEventListener("touchcancel",()=>{
  if(touchFileDrag)cleanupTouchFileDrag(touchFileDrag);
},{passive:true});

function folderTargetFromDrop(target){return target?.closest?.('.folder-node[data-drop-target="folder"]')||null;}
fileTreeElement.addEventListener("dragstart",event=>{
  const node=event.target.closest('.file-node[data-node-type][data-node-id]');
  if(!node)return;
  const type=node.dataset.nodeType,id=String(node.dataset.nodeId||"");
  const valid=type==="file"?!!getFileById(id):type==="folder"?!!getFolderById(id):false;
  if(!valid)return;
  draggingProjectItem={type,id,source:"desktop"};
  showFileRootDropZone();
  event.dataTransfer?.setData("text/plain","luzacode-"+type+":"+id);
  if(event.dataTransfer)event.dataTransfer.effectAllowed="move";
  node.classList.add("dragging");
  fileClipboard=null;
});
fileTreeElement.addEventListener("dragover",event=>{
  const internal=!!draggingProjectItem&&(draggingProjectItem.type==="file"?!!getFileById(draggingProjectItem.id):!!getFolderById(draggingProjectItem.id));
  const externalFiles=Array.from(event.dataTransfer?.types||[]).includes("Files");
  if(!internal&&!externalFiles)return;
  event.preventDefault();
  if(event.dataTransfer)event.dataTransfer.dropEffect=internal?"move":"copy";
  updateFileDropFeedback(resolveFileDropDestination(event.target));
  fileTreeElement.classList.toggle("external-file-drop",!internal&&externalFiles);
});
fileTreeElement.addEventListener("dragleave",event=>{
  if(event.relatedTarget&&fileTreeElement.contains(event.relatedTarget))return;
  clearFileDropHighlights();
});
fileTreeElement.addEventListener("drop",event=>{
  const internal=!!draggingProjectItem&&(draggingProjectItem.type==="file"?!!getFileById(draggingProjectItem.id):!!getFolderById(draggingProjectItem.id));
  const destination=resolveFileDropDestination(event.target);
  if(internal){
    event.preventDefault();
    const item={type:draggingProjectItem.type,id:draggingProjectItem.id};
    draggingProjectItem=null;
    clearFileDropHighlights();
    finishInternalFileMove(item,destination);
    return;
  }
  const pickedFiles=Array.from(event.dataTransfer?.files||[]);
  if(pickedFiles.length){
    event.preventDefault();
    if(!destination.inside){clearFileDropHighlights();return;}
    pendingImportFolderId=destination.parentId;
    if(destination.parentId)expandFolderPath(destination.parentId);
    clearFileDropHighlights();
    importSelectedFiles(pickedFiles);
  }
});
fileTreeElement.addEventListener("dragend",()=>{
  draggingProjectItem=null;
  clearFileDropHighlights();
});
$("#lineNumbers").onchange=e=>{
  $("#codePanel").classList.toggle("show-lines",e.target.checked); updateLines();
};

$("#fontPlus").onclick=()=>changeFont(1);
$("#fontMinus").onclick=()=>changeFont(-1);
function changeFont(amount){
  let size=parseInt(getComputedStyle($("#codeEditor")).fontSize);
  size=Math.max(10,Math.min(24,size+amount));
  $("#codeEditor").style.fontSize=size+"px"; $("#lineNums").style.fontSize=size+"px";
  window.LuzaCodeEditor?.setFontSize(size);
}

let editorFullscreenScrollY=0;
let editorFullscreenReturnFocus=null;
function enterFullscreen(){
  const panel=$("#codePanel"),button=$("#fullscreenBtn"),exitButton=$("#exitFullscreenBtn"),editor=$("#codeEditor");
  if(!panel||panel.classList.contains("fullscreen"))return;
  editorFullscreenScrollY=window.scrollY||window.pageYOffset||0;
  editorFullscreenReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  panel.classList.add("fullscreen");
  document.body.classList.add("editor-fullscreen");
  if(button){button.style.display="none";button.setAttribute("aria-pressed","true");}
  if(exitButton)exitButton.style.display="inline-flex";
  document.documentElement.classList.add("editor-fullscreen-root");
  requestAnimationFrame(()=>{
    updateLines();
    try{editor?.focus({preventScroll:true});}catch{editor?.focus();}
  });
}
function exitFullscreen(){
  const panel=$("#codePanel"),button=$("#fullscreenBtn"),exitButton=$("#exitFullscreenBtn");
  if(!panel||!panel.classList.contains("fullscreen"))return;
  panel.classList.remove("fullscreen");
  document.body.classList.remove("editor-fullscreen");
  document.documentElement.classList.remove("editor-fullscreen-root");
  if(button){button.style.display="inline-flex";button.setAttribute("aria-pressed","false");}
  if(exitButton)exitButton.style.display="none";
  requestAnimationFrame(()=>{
    updateLines();
    window.scrollTo({top:editorFullscreenScrollY,left:0,behavior:"auto"});
    if(editorFullscreenReturnFocus&&document.contains(editorFullscreenReturnFocus)){
      try{editorFullscreenReturnFocus.focus({preventScroll:true});}catch{editorFullscreenReturnFocus.focus();}
    }
    editorFullscreenReturnFocus=null;
  });
}
function enterResultFullscreen(){
  $("#resultPanel").classList.add("result-fullscreen");
  $("#resultFullscreenBtn").style.display="none";
  $("#resultExitFullscreenBtn").style.display="inline-flex";
}
function exitResultFullscreen(){
  $("#resultPanel").classList.remove("result-fullscreen");
  $("#resultFullscreenBtn").style.display="inline-flex";
  $("#resultExitFullscreenBtn").style.display="none";
}
$("#resultFullscreenBtn").onclick=enterResultFullscreen;
$("#resultExitFullscreenBtn").onclick=exitResultFullscreen;
$("#fullscreenBtn").onclick=enterFullscreen;
$("#exitFullscreenBtn").onclick=exitFullscreen;
function isEditableTarget(target){
  if(!target)return false;
  if(target.closest?.("#codePanel .luzacode-cm-editor")||target.id==="codeEditor")return false;
  return !!(target.isContentEditable||target.matches?.("input,textarea,select"));
}
function duplicateEditorSelectionOrLine(){
  const editor=$("#codeEditor");
  if(!editor||editor.readOnly) return false;
  const value=editor.value;
  let start=editor.selectionStart,end=editor.selectionEnd,chunk="",insertAt=0;
  if(end>start){
    chunk=value.slice(start,end);
    insertAt=end;
  }else{
    const lineStart=value.lastIndexOf("\n",Math.max(0,start-1))+1;
    const nextBreak=value.indexOf("\n",start);
    const lineEnd=nextBreak===-1?value.length:nextBreak+1;
    chunk=value.slice(lineStart,lineEnd);
    insertAt=lineEnd;
    if(lineEnd===value.length&&chunk&&!chunk.endsWith("\n")) chunk="\n"+chunk;
  }
  if(!chunk) return false;
  replaceEditorText(value.slice(0,insertAt)+chunk+value.slice(insertAt),insertAt,insertAt+chunk.length,"Código duplicado.");
  editor.focus();
  return true;
}
function handleFileCopyCut(e,mode){
  const target=e.target;
  if(isEditableTarget(target)) return;
  const fileNode=target.closest?.('.file-node[data-node-type="file"]');
  const fileTab=target.closest?.('#fileTabs [data-tab-id]');
  // Depois de abrir um ficheiro, o foco passa para o editor. Usa-se o último ficheiro seleccionado na árvore apenas enquanto essa área continuar activa.
  const fileId=String(fileNode?.dataset.nodeId||fileTab?.dataset.tabId||(lastInteractionZone==="fileTree"?fileShortcutTargetId:"")||"");
  if(!fileId||!getFileById(fileId)) return;
  if(String(activeFileId)!==fileId) loadActiveFile(fileId,true);
  syncTextareaToActiveFile();
  fileClipboard={id:fileId,mode};
  e.preventDefault();
  renderFileTree();
  toast(mode==="cut"?"Ficheiro cortado. Seleccione a pasta de destino e prima Ctrl+V.":"Ficheiro copiado. Seleccione uma pasta e prima Ctrl+V para colar uma cópia.");
}
document.addEventListener("pointerdown",e=>{
  if(e.target.closest?.("#fileTree")||e.target.closest?.("#fileTabs")){lastInteractionZone="fileTree";return;}
  if(e.target.closest?.("#codeEditor")||e.target.closest?.("#codePanel .luzacode-cm-editor")){lastInteractionZone="editor";return;}
  lastInteractionZone="app";
},true);
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && $("#codePanel").classList.contains("fullscreen")) { e.preventDefault(); exitFullscreen(); return; }
  if(e.key==="Escape" && $("#resultPanel").classList.contains("result-fullscreen")) { e.preventDefault(); exitResultFullscreen(); return; }

  const ctrl=e.ctrlKey||e.metaKey;
  const key=String(e.key||"").toLowerCase();
  const editor=$("#codeEditor");
  const editorFocused=e.target===editor||!!e.target.closest?.("#codePanel .luzacode-cm-editor");
  const editableElsewhere=isEditableTarget(e.target);

  if(ctrl&&key==="c"&&!e.shiftKey&&!e.altKey){
    if(editorFocused&&editor.selectionEnd>editor.selectionStart){fileClipboard=null;renderFileTree();return;}
    if(editorFocused&&lastInteractionZone!=="fileTree") return;
    handleFileCopyCut(e,"copy");
    return;
  }
  if(ctrl&&key==="x"&&!e.shiftKey&&!e.altKey){
    if(editorFocused&&editor.selectionEnd>editor.selectionStart){fileClipboard=null;renderFileTree();return;}
    if(editorFocused&&lastInteractionZone!=="fileTree") return;
    handleFileCopyCut(e,"cut");
    return;
  }
  if(ctrl&&key==="v"&&!e.shiftKey&&!e.altKey){
    const fileContext=lastInteractionZone==="fileTree"||!!e.target.closest?.("#fileTree")||!!e.target.closest?.("#fileTabs");
    if(fileClipboard&&fileContext&&!editableElsewhere){e.preventDefault();pasteFileClipboard();return;}
    return;
  }
  if(ctrl&&key==="z"&&!e.shiftKey&&!e.altKey){
    if(editableElsewhere)return;
    e.preventDefault();undoEditorAction();return;
  }
  if(ctrl&&key==="y"&&!e.shiftKey&&!e.altKey){
    if(editableElsewhere)return;
    e.preventDefault();redoEditorAction();return;
  }
  if(ctrl&&e.shiftKey&&key==="s"&&!e.altKey){e.preventDefault();flushPendingTextHistory();saveProject();return;}
  if(ctrl&&e.shiftKey&&key==="k"&&!e.altKey){
    e.preventDefault();
    if(editorFocused&&lastInteractionZone==="editor"&&!editor.readOnly){duplicateEditorSelectionOrLine();}
    else if(activeFileId) duplicateFile(activeFileId);
    return;
  }
  if(ctrl&&e.shiftKey&&key==="g"&&!e.altKey){e.preventDefault();createFolder();return;}
  if(ctrl&&e.shiftKey&&key==="e"&&!e.altKey){e.preventDefault();createFile();return;}
  if(ctrl&&e.shiftKey&&key==="l"&&!e.altKey){e.preventDefault();clearEditorCode();return;}
  if(e.altKey&&e.shiftKey&&key==="f"&&!ctrl){e.preventDefault();formatCode();return;}
  if(ctrl&&key==="m"&&!e.shiftKey&&!e.altKey){
    e.preventDefault();
    const checkbox=$("#lineNumbers");checkbox.checked=!checkbox.checked;
    $("#codePanel").classList.toggle("show-lines",checkbox.checked);updateLines();
    toast(checkbox.checked?"Números de linhas activados.":"Números de linhas ocultos.");return;
  }
  if(ctrl&&e.key==="Enter"&&!e.shiftKey&&!e.altKey){e.preventDefault();runCode();return;}
  if(ctrl&&key==="b"&&!e.shiftKey&&!e.altKey){
    e.preventDefault();
    if(document.body.classList.contains("sidebar-collapsed")) $("#showSidebarBtn").click();
    else $("#hideSidebarBtn").click();
    return;
  }
});

const JS_REGEX_PREFIX_WORDS=new Set(["await","case","delete","do","else","in","instanceof","new","of","return","throw","typeof","void","yield","yield*","extends"]);
const JS_CONTROL_PAREN_WORDS=new Set(["if","while","for","with","switch","catch"]);
function skipJsQuoted(source,start,quote){
  for(let i=start+1;i<source.length;i++){
    const ch=source[i];
    if(ch==="\\"){i++;continue;}
    if(ch===quote)return i+1;
    if(quote!=="`"&&(ch==="\n"||ch==="\r"))return -1;
  }
  return -1;
}
function skipJsRegex(source,start){
  let inClass=false;
  for(let i=start+1;i<source.length;i++){
    const ch=source[i];
    if(ch==="\\"){i++;continue;}
    if(ch==="\n"||ch==="\r")return -1;
    if(ch==="["){inClass=true;continue;}
    if(ch==="]"){inClass=false;continue;}
    if(ch==="/"&&!inClass){i++;while(i<source.length&&/[a-z]/i.test(source[i]))i++;return i;}
  }
  return -1;
}
function skipJsTemplateExpression(source,start){
  let i=start,depth=1,canStartRegex=true,lastWord="";
  const parens=[];
  while(i<source.length){
    const ch=source[i];
    if(/\s/.test(ch)){i++;continue;}
    if(ch==="'"||ch==='"'){
      const end=skipJsQuoted(source,i,ch);if(end<0)return -1;i=end;canStartRegex=false;lastWord="";continue;
    }
    if(ch==="`"){
      const end=skipJsTemplate(source,i);if(end<0)return -1;i=end;canStartRegex=false;lastWord="";continue;
    }
    if(ch==="/"&&source[i+1]==="/"){i+=2;while(i<source.length&&source[i]!=="\n"&&source[i]!=="\r")i++;continue;}
    if(ch==="/"&&source[i+1]==="*"){const end=source.indexOf("*/",i+2);if(end<0)return -1;i=end+2;continue;}
    if(ch==="/"&&canStartRegex){const end=skipJsRegex(source,i);if(end>i){i=end;canStartRegex=false;lastWord="";continue;}}
    if(/[A-Za-z_$]/.test(ch)){
      const begin=i++;while(i<source.length&&/[\w$]/.test(source[i]))i++;
      lastWord=source.slice(begin,i);canStartRegex=JS_REGEX_PREFIX_WORDS.has(lastWord);continue;
    }
    if(/[0-9]/.test(ch)){i++;while(i<source.length&&/[\w.]/.test(source[i]))i++;lastWord="";canStartRegex=false;continue;}
    if(ch==="{"){depth++;canStartRegex=true;lastWord="";i++;continue;}
    if(ch==="}"){depth--;if(depth===0)return i+1;canStartRegex=false;lastWord="";i++;continue;}
    if(ch==="("){parens.push(JS_CONTROL_PAREN_WORDS.has(lastWord));canStartRegex=true;lastWord="";i++;continue;}
    if(ch===")"){canStartRegex=!!parens.pop();lastWord="";i++;continue;}
    if(ch==="]"){canStartRegex=false;lastWord="";i++;continue;}
    if(ch==="."){canStartRegex=false;lastWord="";i++;continue;}
    if((ch==="+"||ch==="-")&&source[i+1]===ch){canStartRegex=false;i+=2;lastWord="";continue;}
    canStartRegex="=,:;!?~+-*%&|^<>/".includes(ch)||ch==="[";
    lastWord="";i++;
  }
  return -1;
}
function skipJsTemplate(source,start){
  for(let i=start+1;i<source.length;){
    const ch=source[i];
    if(ch==="\\"){i+=2;continue;}
    if(ch==="`")return i+1;
    if(ch==="$"&&source[i+1]==="{"){const end=skipJsTemplateExpression(source,i+2);if(end<0)return -1;i=end;continue;}
    i++;
  }
  return -1;
}
function classifyJsBrace(source,index){
  const prefix=source.slice(0,index).trimEnd();
  if(!prefix||/[;}]$/.test(prefix)||/=>$/.test(prefix))return "block";
  if(/\b(?:else|try|finally|do)\s*$/.test(prefix))return "block";
  if(/\b(?:if|while|for|with|switch|catch)\s*\([^)]*\)\s*$/.test(prefix))return "block";
  if(/\bfunction(?:\s+[$\w]+)?\s*\([^)]*\)(?:\s*:[^{]+)?\s*$/.test(prefix))return "block";
  if(/\bclass(?:\s+[$\w]+)?(?:\s+extends\s+[^{}]+)?\s*$/.test(prefix))return "block";
  // Em classes/objectos, métodos têm a forma nome(args) { ... }.
  if(/(?:^|[,{;]\s*)[$\w]+\s*\([^)]*\)\s*$/.test(prefix))return "block";
  return "object";
}
function formatJavaScriptSafely(source){
  // Function valida a sintaxe sem executar o código do utilizador.
  try{new Function(source);}catch(err){return {ok:false,reason:"O JavaScript contém sintaxe que o formatador não consegue validar com segurança. O conteúdo foi mantido."};}
  let out="",indent=0,lineStart=true,parenDepth=0,lastWord="",canStartRegex=true;
  const parens=[],braceContexts=[];
  const emit=(text)=>{
    if(!text)return;
    if(lineStart&&!/^[\r\n]/.test(text)){out+="  ".repeat(Math.max(0,indent));lineStart=false;}
    out+=text;
    lineStart=/[\r\n]$/.test(text);
  };
  const newline=()=>{
    out=out.replace(/[ \t]+$/g,"");
    if(!out.endsWith("\n"))out+="\n";
    lineStart=true;
  };
  for(let i=0;i<source.length;){
    const ch=source[i];
    if(/[ \t\r\n]/.test(ch)){
      let j=i+1;while(j<source.length&&/[ \t\r\n]/.test(source[j]))j++;
      const ws=source.slice(i,j),lineBreaks=(ws.match(/\r\n|\r|\n/g)||[]).length;
      if(lineBreaks){
        out=out.replace(/[ \t]+$/g,"");
        if(!out.endsWith("\n"))out+="\n";
        if(lineBreaks>1&&!out.endsWith("\n\n"))out+="\n";
        lineStart=true;
      }else if(!lineStart)out+=ws;
      i=j;continue;
    }
    if(ch==="'"||ch==='"'){
      const end=skipJsQuoted(source,i,ch);if(end<0)return {ok:false,reason:"Foi encontrada uma string incompleta. O código original foi mantido."};
      emit(source.slice(i,end));i=end;canStartRegex=false;lastWord="";continue;
    }
    if(ch==="`"){
      const end=skipJsTemplate(source,i);if(end<0)return {ok:false,reason:"Foi encontrado um template literal incompleto. O código original foi mantido."};
      emit(source.slice(i,end));i=end;canStartRegex=false;lastWord="";continue;
    }
    if(ch==="/"&&source[i+1]==="/"){
      let j=i+2;while(j<source.length&&source[j]!=="\n"&&source[j]!=="\r")j++;
      emit(source.slice(i,j));i=j;continue;
    }
    if(ch==="/"&&source[i+1]==="*"){
      const end=source.indexOf("*/",i+2);if(end<0)return {ok:false,reason:"Foi encontrado um comentário incompleto. O código original foi mantido."};
      const j=end+2;emit(source.slice(i,j));i=j;continue;
    }
    if(ch==="/"&&canStartRegex){
      const end=skipJsRegex(source,i);
      if(end>i){emit(source.slice(i,end));i=end;canStartRegex=false;lastWord="";continue;}
    }
    if(/[A-Za-z_$]/.test(ch)){
      let j=i+1;while(j<source.length&&/[\w$]/.test(source[j]))j++;
      const word=source.slice(i,j);emit(word);i=j;lastWord=word;canStartRegex=JS_REGEX_PREFIX_WORDS.has(word);continue;
    }
    if(/[0-9]/.test(ch)){
      let j=i+1;while(j<source.length&&/[\w.]/.test(source[j]))j++;
      emit(source.slice(i,j));i=j;lastWord="";canStartRegex=false;continue;
    }
    if(ch==="{"){braceContexts.push(classifyJsBrace(source,i));emit(ch);indent++;newline();i++;canStartRegex=true;lastWord="";continue;}
    if(ch==="}"){newline();indent=Math.max(0,indent-1);emit(ch);newline();const braceType=braceContexts.pop()||"block";i++;canStartRegex=braceType==="block";lastWord="";continue;}
    if(ch==="("){parens.push(JS_CONTROL_PAREN_WORDS.has(lastWord));parenDepth++;emit(ch);i++;canStartRegex=true;lastWord="";continue;}
    if(ch===")"){parenDepth=Math.max(0,parenDepth-1);const control=!!parens.pop();emit(ch);i++;canStartRegex=control;lastWord="";continue;}
    if(ch==="["){emit(ch);i++;canStartRegex=true;lastWord="";continue;}
    if(ch==="]"){emit(ch);i++;canStartRegex=false;lastWord="";continue;}
    if(ch===";"){emit(ch);i++;if(parenDepth===0)newline();canStartRegex=true;lastWord="";continue;}
    if(ch==="."){emit(ch);i++;canStartRegex=false;lastWord="";continue;}
    if((ch==="+"||ch==="-")&&source[i+1]===ch){emit(ch+ch);i+=2;canStartRegex=false;lastWord="";continue;}
    emit(ch);i++;canStartRegex="=,:;!?~+-*%&|^<>/".includes(ch)||ch==="[";lastWord="";
  }
  out=out.trim();
  try{new Function(out);}catch(err){return {ok:false,reason:"A formatação não passou na validação de sintaxe. O código original foi mantido."};}
  return {ok:true,code:out};
}
function formatCssSafely(source){
  let out="",indent=0,lineStart=true,parenDepth=0;
  const emit=(text)=>{if(!text)return;if(lineStart&&!/^[\r\n]/.test(text)){out+="  ".repeat(Math.max(0,indent));lineStart=false;}out+=text;lineStart=/[\r\n]$/.test(text);};
  const newline=()=>{out=out.replace(/[ \t]+$/g,"");if(!out.endsWith("\n"))out+="\n";lineStart=true;};
  for(let i=0;i<source.length;){
    const ch=source[i];
    if(ch==="'"||ch==='"'){
      const end=skipJsQuoted(source,i,ch);if(end<0)return {ok:false,reason:"Foi encontrada uma string CSS incompleta. O conteúdo foi mantido."};
      emit(source.slice(i,end));i=end;continue;
    }
    if(ch==="/"&&source[i+1]==="*"){
      const end=source.indexOf("*/",i+2);if(end<0)return {ok:false,reason:"Foi encontrado um comentário CSS incompleto. O conteúdo foi mantido."};
      emit(source.slice(i,end+2));i=end+2;continue;
    }
    if(ch==="\\"){emit(source.slice(i,Math.min(i+2,source.length)));i+=2;continue;}
    if(/[ \t\r\n]/.test(ch)){
      let j=i+1;while(j<source.length&&/[ \t\r\n]/.test(source[j]))j++;
      const ws=source.slice(i,j),breaks=(ws.match(/\r\n|\r|\n/g)||[]).length;
      if(breaks){out=out.replace(/[ \t]+$/g,"");if(!out.endsWith("\n"))out+="\n";if(breaks>1&&!out.endsWith("\n\n"))out+="\n";lineStart=true;}
      else if(!lineStart)out+=ws;
      i=j;continue;
    }
    if(ch==="(")parenDepth++;else if(ch===")")parenDepth=Math.max(0,parenDepth-1);
    if(ch==="{"&&parenDepth===0){emit(ch);indent++;newline();i++;continue;}
    if(ch==="}"&&parenDepth===0){newline();indent=Math.max(0,indent-1);emit(ch);newline();i++;continue;}
    if(ch===";"&&parenDepth===0){emit(ch);newline();i++;continue;}
    emit(ch);i++;
  }
  return {ok:true,code:out.trim()};
}
function parseHtmlTagSafe(source,start){
  if(source[start]!=="<")return null;
  let quote=null;
  for(let i=start+1;i<source.length;i++){
    const ch=source[i];
    if(quote){if(ch===quote)quote=null;else if(ch==="\\")i++;continue;}
    if(ch==="'"||ch==='"'){quote=ch;continue;}
    if(ch===">"){
      const raw=source.slice(start,i+1),match=raw.match(/^<\s*(\/?)\s*([A-Za-z][\w:-]*)/);
      if(!match)return {end:i+1,text:raw,name:"",closing:false,void:true,type:"tag",block:false};
      const name=match[2].toLowerCase(),closing=!!match[1],voidTag=/\/\s*>$/.test(raw)||/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(name);
      const block=/^(address|article|aside|blockquote|body|caption|dd|details|dialog|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|head|header|hr|html|legend|li|main|nav|ol|optgroup|option|p|section|summary|table|tbody|td|tfoot|th|thead|tr|ul)$/.test(name);
      return {end:i+1,text:raw,name,closing,void:closing||voidTag,type:"tag",block};
    }
  }
  return null;
}
function formatHtmlSafely(source){
  const tokens=[];let i=0;
  while(i<source.length){
    if(source.startsWith("<!--",i)){
      const end=source.indexOf("-->",i+4),stop=end<0?source.length:end+3;
      tokens.push({type:"opaque",text:source.slice(i,stop),block:false});i=stop;continue;
    }
    if(source[i]==="<"){
      const tag=parseHtmlTagSafe(source,i);
      if(tag){
        if(!tag.closing&&!tag.void&&["script","style","pre","textarea"].includes(tag.name)){
          const closeRe=new RegExp("</\\s*"+tag.name+"\\s*>","ig");closeRe.lastIndex=tag.end;
          const close=closeRe.exec(source),stop=close?close.index+close[0].length:source.length;
          tokens.push({type:"opaque",text:source.slice(i,stop),block:true});i=stop;continue;
        }
        tokens.push(tag);i=tag.end;continue;
      }
    }
    let j=i+1;while(j<source.length&&source[j]!=="<")j++;
    tokens.push({type:"text",text:source.slice(i,j),block:false});i=j;
  }
  let out="";
  const tagLike=token=>token&&(token.type==="tag"||token.type==="opaque");
  for(let n=0;n<tokens.length;n++){
    const token=tokens[n],prev=tokens[n-1],next=tokens[n+1];
    if(token.type==="text"&&!token.text.trim()&&tagLike(prev)&&tagLike(next)&&(prev.block||next.block)){
      out+=token.text.includes("\n")?token.text:"\n";continue;
    }
    if(tagLike(token)&&tagLike(prev)&&(prev.block||token.block)&&!out.endsWith("\n"))out+="\n";
    out+=token.text;
  }
  return {ok:true,code:out.trim()};
}
function formatCode(){
  const ta=$("#codeEditor"),code=ta.value,file=getFileById(activeFileId),ext=getFileExtension(file?.name||"");
  if(file?.binary){toast("Este é um ficheiro binário e não pode ser formatado como texto.");return;}
  let result;
  if(["js","mjs","cjs"].includes(ext)||(ext==="txt"&&$("#language").value==="javascript"))result=formatJavaScriptSafely(code);
  else if(ext==="css")result=formatCssSafely(code);
  else if(["html","htm"].includes(ext))result=formatHtmlSafely(code);
  else if(["json","webmanifest"].includes(ext)){
    try{result={ok:true,code:JSON.stringify(JSON.parse(code),null,2)};}
    catch(err){result={ok:false,reason:"O JSON contém um erro de sintaxe. O conteúdo original foi mantido."};}
  }else if(["jsx","tsx","ts","scss","sass","less"].includes(ext)){
    toast("A formatação automática deste formato ainda não está integrada; o ficheiro foi mantido sem alterações.");return;
  }else{
    toast("Este tipo de ficheiro não tem formatação automática disponível. O conteúdo foi mantido.");return;
  }
  if(!result.ok){toast(result.reason||"Não foi possível formatar o ficheiro. O conteúdo original foi mantido.");return;}
  if(result.code===code){toast("O código já está organizado.");return;}
  const historyBefore=beginTrackedEdit();
  ta.value=result.code;
  syncTextareaToActiveFile();
  updateLines();renderFileTree();renderFileTabs();
  finishTrackedEdit(historyBefore);
  toast("Código organizado e validado.");
}
$("#formatBtn").onclick=formatCode;
function clearEditorCode(){
  const file=getFileById(activeFileId);
  if(file?.binary){toast("Este ficheiro binário não pode ser limpo no editor de texto.");return;}
  if(confirm("Tem a certeza de que pretende limpar todo o código deste ficheiro? Esta acção pode ser desfeita com Ctrl+Z.")){
    const historyBefore=beginTrackedEdit();
    $("#codeEditor").value="";syncTextareaToActiveFile();updateLines();renderFileTree();renderFileTabs();$("#console").textContent="Editor limpo.";
    finishTrackedEdit(historyBefore);
    toast("Código limpo.");
  }
}
$("#clearBtn").onclick=clearEditorCode;

function validateChallenge(code, lang, challengeId){
  const c=challenges.find(x=>x.id===challengeId);
  if(!c) return false;
  const source=String(code||"");
  const lower=source.toLowerCase();
  const has=(...terms)=>terms.every(t=>lower.includes(t));
  switch(challengeId){
    case 1: return has("<h1", "<p", "<button");
    case 2: return has("<div", "class=", "<h", "padding", "border", "border-radius");
    case 3: return lang==="html" && has("button", "background", "color", "padding", "border-radius", ":hover");
    case 4: return lang==="html" && has("display", "flex", "gap", "@media", "flex-wrap");
    case 5: return lang==="javascript" && has("addEventListener", "click", "++");
    case 6: return lang==="javascript" && has("createElement", "appendChild", "input", "button");
    default: return false;
  }
}

function normalizeAssetReference(value,baseFilePath=""){
  let raw=String(value||"").trim();
  if(!raw||raw.startsWith("#")||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) return null;
  raw=raw.split("#")[0].split("?")[0].replace(/\\/g,"/");
  try{raw=decodeURIComponent(raw);}catch{}
  const absolute=raw.startsWith("/");
  const parts=absolute?[]:(baseFilePath?String(baseFilePath).split("/").slice(0,-1):[]);
  raw.split("/").forEach(part=>{
    if(!part||part===".") return;
    if(part===".."){if(parts.length)parts.pop();return;}
    parts.push(part);
  });
  return parts.join("/");
}
function previewMimeType(file){
  if(file?.mimeType&&file.mimeType!=="application/octet-stream") return file.mimeType;
  const ext=getFileExtension(file?.name);
  const types={
    html:"text/html",htm:"text/html",css:"text/css",js:"text/javascript",mjs:"text/javascript",cjs:"text/javascript",
    json:"application/json",webmanifest:"application/manifest+json",xml:"application/xml",csv:"text/csv",txt:"text/plain",md:"text/markdown",markdown:"text/markdown",
    svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",bmp:"image/bmp",
    mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",m4a:"audio/mp4",aac:"audio/aac",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",ogv:"video/ogg",
    woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",pdf:"application/pdf"
  };
  return types[ext]||"application/octet-stream";
}
function resolveProjectFile(project,reference,fromFile){
  const fromPath=fromFile?projectNodePath(project,fromFile):"";
  const target=normalizeAssetReference(reference,fromPath);
  if(target===null) return null;
  const files=project?.files||[];
  return files.find(file=>projectNodePath(project,file)===target)||null;
}
function fileToDataUrl(file){
  if(!file) return "";
  const mime=previewMimeType(file);
  const encoded=file.binary?String(file.content||""):bytesToBase64(new TextEncoder().encode(String(file.content||"")));
  return `data:${mime};base64,${encoded}`;
}
function rewriteCssAssetPaths(project,css,sourceFile,stack=new Set()){
  const input=String(css||"");
  const currentKey=sourceFile?String(sourceFile.id):"inline";
  const nextStack=new Set(stack);nextStack.add(currentKey);
  const readQuoted=(text,start)=>{
    const quote=text[start];let i=start+1;
    while(i<text.length){
      if(text[i]==="\\"){i+=2;continue;}
      if(text[i]===quote)return {value:text.slice(start+1,i),end:i+1,quote};
      i++;
    }
    return {value:text.slice(start+1),end:text.length,quote};
  };
  const skipSpaceAndComments=(text,start)=>{
    let i=start;
    while(i<text.length){
      if(/\s/.test(text[i])){i++;continue;}
      if(text[i]==="/"&&text[i+1]==="*"){const close=text.indexOf("*/",i+2);i=close<0?text.length:close+2;continue;}
      break;
    }
    return i;
  };
  const findStatementEnd=(text,start)=>{
    let i=start,quote="",paren=0;
    while(i<text.length){
      const ch=text[i];
      if(quote){if(ch==="\\"){i+=2;continue;}if(ch===quote)quote="";i++;continue;}
      if(ch==="/"&&text[i+1]==="*"){const close=text.indexOf("*/",i+2);i=close<0?text.length:close+2;continue;}
      if(ch==="'"||ch==='"'){quote=ch;i++;continue;}
      if(ch==="(")paren++;else if(ch===")")paren=Math.max(0,paren-1);
      if(ch===";"&&paren===0)return i+1;
      if(ch==="}"&&paren===0)return i;
      i++;
    }
    return text.length;
  };
  const parseImport=(statement)=>{
    let i=7; // length of @import
    i=skipSpaceAndComments(statement,i);
    let reference="";
    if(/^url\s*\(/i.test(statement.slice(i))){
      i+=statement.slice(i).match(/^url\s*\(/i)[0].length;
      i=skipSpaceAndComments(statement,i);
      if(statement[i]==="'"||statement[i]==='"'){
        const parsed=readQuoted(statement,i);reference=parsed.value;i=parsed.end;
        i=skipSpaceAndComments(statement,i);if(statement[i]===")")i++;
      }else{
        const close=statement.indexOf(")",i);if(close<0)return null;
        reference=statement.slice(i,close).trim();i=close+1;
      }
    }else if(statement[i]==="'"||statement[i]==='"'){
      const parsed=readQuoted(statement,i);reference=parsed.value;i=parsed.end;
    }else{
      const start=i;while(i<statement.length&&!/[\s;]/.test(statement[i]))i++;
      reference=statement.slice(start,i).trim();
    }
    const semicolon=statement.lastIndexOf(";");
    const tail=statement.slice(i,semicolon>=i?semicolon:statement.length).trim();
    return reference?{reference,tail}:null;
  };
  const parseUrl=(text,openParen)=>{
    let i=openParen+1;
    while(i<text.length&&/\s/.test(text[i]))i++;
    let value="";
    if(text[i]==="'"||text[i]==='"'){
      const parsed=readQuoted(text,i);value=parsed.value;i=parsed.end;
      while(i<text.length&&/\s/.test(text[i]))i++;
      if(text[i]!==")")return null;
      return {value,end:i+1};
    }
    const start=i;let quote="";
    while(i<text.length){
      const ch=text[i];
      if(ch==="\\"){i+=2;continue;}
      if(ch===")")break;
      i++;
    }
    if(i>=text.length)return null;
    value=text.slice(start,i).trim();
    return {value,end:i+1};
  };
  let output="",i=0;
  while(i<input.length){
    // Preserve comments and quoted strings byte-for-byte: url() and @import inside them are not CSS instructions.
    if(input[i]==="/"&&input[i+1]==="*"){
      const close=input.indexOf("*/",i+2);const end=close<0?input.length:close+2;
      output+=input.slice(i,end);i=end;continue;
    }
    if(input[i]==="'"||input[i]==='"'){
      const parsed=readQuoted(input,i);output+=input.slice(i,parsed.end);i=parsed.end;continue;
    }
    const before=i===0?"":input[i-1];
    if(input.slice(i,i+7).toLowerCase()==="@import"&&!/[\w-]/.test(before)){
      const end=findStatementEnd(input,i),statement=input.slice(i,end),parsed=parseImport(statement);
      if(parsed){
        const imported=resolveProjectFile(project,parsed.reference,sourceFile);
        if(imported&&getFileExtension(imported.name)==="css"&&!imported.binary){
          if(nextStack.has(String(imported.id))){
            // Break a local import cycle at the repeated edge. The stylesheet has already been
            // included higher in the chain; retaining a relative @import would fail inside srcdoc.
            output+="/* importação CSS circular omitida na pré-visualização */";
          }else{
            const nested=rewriteCssAssetPaths(project,imported.content,imported,nextStack);
            const tail=parsed.tail||"";
            if(!tail)output+=nested;
            else if(!/\b(?:layer|supports)\b/i.test(tail))output+=`@media ${tail}{\n${nested}\n}`;
            else{
              // Preserve modern @import modifiers (layer/supports) while making the stylesheet
              // self-contained for the isolated preview.
              const dataUrl=fileToDataUrl({...imported,content:nested,binary:false,mimeType:"text/css"});
              output+=`@import url("${dataUrl}") ${tail};`;
            }
          }
        }else output+=statement;
      }else output+=statement;
      i=end;continue;
    }
    if(input.slice(i,i+3).toLowerCase()==="url"&&!/[\w-]/.test(before)&&!/[\w-]/.test(input[i+3]||"")){
      let open=i+3;while(open<input.length&&/\s/.test(input[open]))open++;
      if(input[open]==="("){
        const parsed=parseUrl(input,open);
        if(parsed){
          const raw=parsed.value.trim();
          if(raw&&!/^(?:data:|blob:|https?:|\/\/|#|var\()/i.test(raw)){
            const asset=resolveProjectFile(project,raw,sourceFile);
            if(asset){output+=`url("${fileToDataUrl(asset)}")`;i=parsed.end;continue;}
          }
          output+=input.slice(i,parsed.end);i=parsed.end;continue;
        }
      }
    }
    output+=input[i];i++;
  }
  return output;
}
function rewriteSrcset(project,value,sourceFile){
  const raw=String(value||"");
  if(/(?:^|,)\s*data:/i.test(raw)) return raw;
  return raw.split(",").map(candidate=>{
    const parts=candidate.trim().split(/\s+/);
    if(!parts[0]) return candidate;
    const asset=resolveProjectFile(project,parts[0],sourceFile);
    if(asset) parts[0]=fileToDataUrl(asset);
    return parts.join(" ");
  }).join(", ");
}
function previewAssetPayload(project){
  const payload={};
  (project?.files||[]).forEach(file=>{
    const path=projectNodePath(project,file);
    payload[path]={content:String(file.content||""),binary:!!file.binary,mimeType:previewMimeType(file),name:file.name};
  });
  return payload;
}
const previewStorageFallback=new Map();
let activePreviewStorageKey=null;
let activePreviewSessionStorageKey=null;
let previewStorageWarningShown=false;
function warnPreviewStorageNotDurable(message){
  if(previewStorageWarningShown)return;
  previewStorageWarningShown=true;
  toast(message||"O navegador não conseguiu guardar permanentemente os dados usados na pré-visualização. Eles permanecem apenas nesta sessão; exporte uma cópia do projecto e evite fechar a página até resolver o armazenamento.");
}
function getPreviewStorageKey(project,kind="local"){
  const account=activeAccountId()||"anonymous";
  const projectId=String(project?.id??currentProjectId??project?.name??"unsaved-project");
  return "luzacode_preview_"+kind+"_storage_v1:"+encodeURIComponent(String(account))+":"+encodeURIComponent(projectId);
}
function readPreviewStorageSnapshot(key,kind="local"){
  const fallback=previewStorageFallback.get(key);
  if(fallback&&typeof fallback==="object")return {...fallback};
  try{
    const store=kind==="session"?sessionStorage:localStorage;
    const raw=store.getItem(key);
    if(raw){const parsed=JSON.parse(raw);if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))return Object.fromEntries(Object.entries(parsed).filter(([k,v])=>typeof k==="string"&&typeof v==="string").slice(0,1000));}
  }catch{}
  return {};
}
function persistPreviewStorageSnapshot(key,snapshot,kind="local"){
  try{
    const clean={};
    for(const [name,value] of Object.entries(snapshot||{}).slice(0,1000)){
      if(typeof name!=="string")continue;
      clean[name.slice(0,2048)]=String(value).slice(0,65536);
    }
    const serialised=JSON.stringify(clean);
    if(new TextEncoder().encode(serialised).byteLength>240*1024){
      previewStorageFallback.set(key,clean);
      warnPreviewStorageNotDurable("O armazenamento da pré-visualização excedeu 240 KiB. Os dados ficam apenas nesta sessão; exporte um ZIP de segurança antes de fechar o LUZACODE.");
      return false;
    }
    (kind==="session"?sessionStorage:localStorage).setItem(key,serialised);
    previewStorageFallback.set(key,clean);
    return true;
  }catch(error){
    try{previewStorageFallback.set(key,{...snapshot});}catch{}
    console.warn("Não foi possível persistir o armazenamento da pré-visualização:",error);
    warnPreviewStorageNotDurable("O navegador não conseguiu guardar permanentemente os dados da pré-visualização. Os dados ficam apenas nesta sessão; exporte um ZIP de segurança antes de fechar o LUZACODE.");
    return false;
  }
}
function makePreviewRuntime(project,pageFile,routeState=previewPageRouteState){
  const payload=JSON.stringify(previewAssetPayload(project)).replace(/</g,"\\u003c");
  const pagePath=JSON.stringify(pageFile?projectNodePath(project,pageFile):"").replace(/</g,"\\u003c");
  const safeRouteState=JSON.stringify(normalizePreviewRouteState(routeState)).replace(/</g,"\\u003c");
  const previewStorageKey=getPreviewStorageKey(project,"local");
  const previewSessionStorageKey=getPreviewStorageKey(project,"session");
  activePreviewStorageKey=previewStorageKey;
  activePreviewSessionStorageKey=previewSessionStorageKey;
  const safeStorageKey=JSON.stringify(previewStorageKey).replace(/</g,"\\u003c");
  const safeSessionStorageKey=JSON.stringify(previewSessionStorageKey).replace(/</g,"\\u003c");
  const storageSeed=JSON.stringify(readPreviewStorageSnapshot(previewStorageKey,"local")).replace(/</g,"\\u003c");
  const sessionStorageSeed=JSON.stringify(readPreviewStorageSnapshot(previewSessionStorageKey,"session")).replace(/</g,"\\u003c");
  return `<script data-luzacode-console="1">\n(function(){\n  console.log=(...a)=>parent.postMessage({type:"log",data:a.map(v=>typeof v==="string"?v:JSON.stringify(v)).join(" ")},"*");\n  console.warn=(...a)=>parent.postMessage({type:"log",data:"AVISO: "+a.map(v=>typeof v==="string"?v:JSON.stringify(v)).join(" ")},"*");\n  console.error=(...a)=>parent.postMessage({type:"error",data:a.map(v=>typeof v==="string"?v:JSON.stringify(v)).join(" ")},"*");\n  window.addEventListener("error",e=>parent.postMessage({type:"error",data:e.message||"Erro de execução"},"*"));\n  window.addEventListener("unhandledrejection",e=>parent.postMessage({type:"error",data:String(e.reason?.message||e.reason||"Erro assíncrono")},"*"));\n  const files=${payload}; const pagePath=${pagePath}; const routeState=${safeRouteState}; const previewStorageKey=${safeStorageKey}; const previewSessionStorageKey=${safeSessionStorageKey}; const initialStorage=${storageSeed}; const initialSessionStorage=${sessionStorageSeed}; window.__LUZACODE_ROUTE__={path:pagePath,search:routeState.search,hash:routeState.hash}; const moduleUrls=Object.create(null); const modulesBuilding=new Set(); let inlineModuleNumber=0;
  // The preview iframe intentionally has an opaque origin. Project-scoped storage facades keep
  // localStorage/sessionStorage usable without granting scripts access to the editor's DOM.
  function createStorageFacade(seed,storageType,storageKey){
    const storageData=Object.create(null);Object.entries(seed||{}).forEach(([k,v])=>storageData[String(k)]=String(v));
    function publishStorage(){try{parent.postMessage({type:"luzacode-preview-storage",storageType,key:storageKey,data:{...storageData}},"*")}catch{}}
    function assertStorageQuota(){if(Object.keys(storageData).length>1000||new TextEncoder().encode(JSON.stringify(storageData)).byteLength>240*1024){const error=new Error("O armazenamento de pré-visualização atingiu o limite de 240 KiB.");error.name="QuotaExceededError";throw error;}}
    function setValue(key,value){key=String(key);value=String(value);const had=Object.prototype.hasOwnProperty.call(storageData,key),previous=storageData[key];storageData[key]=value;try{assertStorageQuota()}catch(error){if(had)storageData[key]=previous;else delete storageData[key];throw error}publishStorage();}
    const target={get length(){return Object.keys(storageData).length},key(index){return Object.keys(storageData)[Number(index)]??null},getItem(key){key=String(key);return Object.prototype.hasOwnProperty.call(storageData,key)?storageData[key]:null},setItem(key,value){setValue(key,value)},removeItem(key){key=String(key);if(Object.prototype.hasOwnProperty.call(storageData,key)){delete storageData[key];publishStorage()}},clear(){Object.keys(storageData).forEach(key=>delete storageData[key]);publishStorage()}};
    return new Proxy(target,{get(obj,prop,receiver){if(typeof prop==="string"&&!(prop in obj))return Object.prototype.hasOwnProperty.call(storageData,prop)?storageData[prop]:undefined;return Reflect.get(obj,prop,receiver)},set(obj,prop,value,receiver){if(typeof prop==="string"&&!(prop in obj)){setValue(prop,value);return true}return Reflect.set(obj,prop,value,receiver)},deleteProperty(obj,prop){if(typeof prop==="string"&&Object.prototype.hasOwnProperty.call(storageData,prop)){delete storageData[prop];publishStorage();return true}return Reflect.deleteProperty(obj,prop)},ownKeys(obj){return [...new Set([...Reflect.ownKeys(obj),...Object.keys(storageData)])]},getOwnPropertyDescriptor(obj,prop){return Reflect.getOwnPropertyDescriptor(obj,prop)||(Object.prototype.hasOwnProperty.call(storageData,prop)?{configurable:true,enumerable:true,writable:true,value:storageData[prop]}:undefined)}});
  }
  try{Object.defineProperty(window,"localStorage",{configurable:true,enumerable:true,value:createStorageFacade(initialStorage,"localStorage",previewStorageKey)})}catch(error){parent.postMessage({type:"error",data:"Não foi possível disponibilizar localStorage na pré-visualização: "+error.message},"*")}
  try{Object.defineProperty(window,"sessionStorage",{configurable:true,enumerable:true,value:createStorageFacade(initialSessionStorage,"sessionStorage",previewSessionStorageKey)})}catch(error){parent.postMessage({type:"error",data:"Não foi possível disponibilizar sessionStorage na pré-visualização: "+error.message},"*")}
  function normalize(ref,base){let raw=String(ref||"").trim().split("#")[0].split("?")[0].replace(/\\\\/g,"/");try{raw=decodeURIComponent(raw)}catch{};const absolute=raw.startsWith("/");const parts=absolute?[]:(base?String(base).split("/").slice(0,-1):[]);raw.split("/").forEach(part=>{if(!part||part===".")return;if(part===".."){if(parts.length)parts.pop();return}parts.push(part)});return parts.join("/")}\n  function localRef(raw){const value=String(raw||"");if(!value||/^(?:[a-z][a-z\\d+.-]*:|\\/\\/|#)/i.test(value))return null;return normalize(value,pagePath)}\n  function resolveModulePath(ref,basePath){const value=String(ref||"");if(!/^(?:\\.\\.?\\/|\\/)/.test(value))return null;const key=normalize(value,basePath);const candidates=[key];if(!/\\.[^/]+$/.test(key))candidates.push(key+".js",key+".mjs",key+"/index.js",key+"/index.mjs");for(const candidate of candidates){if(files[candidate]&&!files[candidate].binary)return candidate;const insensitive=Object.keys(files).find(path=>path.toLowerCase()===candidate.toLowerCase());if(insensitive&&files[insensitive]&&!files[insensitive].binary)return insensitive;}throw new Error("Módulo local não encontrado: "+value+" (referência a partir de "+basePath+"). Verifique o caminho e a extensão do ficheiro.")}function tokenizeModule(source){const out=[];let i=0,line=1;while(i<source.length){const ch=source[i];if(ch==="\\n"){line++;i++;continue}if(/\\s/.test(ch)){i++;continue}if(ch==="/"&&source[i+1]==="/"){while(i<source.length&&source[i]!=="\\n")i++;continue}if(ch==="/"&&source[i+1]==="*"){i+=2;while(i<source.length&&!(source[i]==="*"&&source[i+1]==="/")){if(source[i]==="\\n")line++;i++}i=Math.min(source.length,i+2);continue}if(ch==="'"||ch==='"'){const start=i,quote=ch,startLine=line;i++;let value="";while(i<source.length){const c=source[i++];if(c==="\\\\"){if(i<source.length){const next=source[i++];if(next==="\\n"){line++;continue}value+=next==="n"?"\\n":next==="r"?"\\r":next==="t"?"\\t":next;}}else if(c===quote)break;else{if(c==="\\n")line++;value+=c}}out.push({type:"string",value,start,end:i,line:startLine});continue}if(ch==="\`"){i++;while(i<source.length){if(source[i]==="\\\\"){if(source[i+1]==="\\n")line++;i+=2;continue}if(source[i]==="\`"){i++;break}if(source[i]==="\\n")line++;i++}continue}if(/[A-Za-z_$]/.test(ch)){const start=i,startLine=line;i++;while(i<source.length&&/[A-Za-z0-9_$]/.test(source[i]))i++;out.push({type:"id",value:source.slice(start,i),start,end:i,line:startLine});continue}out.push({type:"punct",value:ch,start:i,end:i+1,line});i++}return out}\n  function moduleSpecifierHasImportMap(specifier){const maps=Array.from(document.querySelectorAll('script[type="importmap"]'));for(const map of maps){try{const data=JSON.parse(map.textContent||"{}");const all=[data.imports||{},...Object.values(data.scopes||{})];for(const table of all){for(const key of Object.keys(table||{})){if(key===specifier||(key.endsWith("/")&&specifier.startsWith(key)))return true;}}}catch{}}return false}
  function rewriteModuleImports(source,fromPath,stack){const tokens=tokenizeModule(source),replacements=[];for(let i=0;i<tokens.length;i++){const token=tokens[i];if(token.type!=="id"||(token.value!=="import"&&token.value!=="export"))continue;let spec=null;if(token.value==="import"&&tokens[i+1]?.value==="("&&tokens[i+2]?.type==="string")spec=tokens[i+2];else if(token.value==="import"&&tokens[i+1]?.type==="string")spec=tokens[i+1];else{let brace=0,paren=0,bracket=0;for(let j=i+1;j<tokens.length&&j<i+180;j++){const t=tokens[j];if(t.value===";")break;if(t.value==="{")brace++;else if(t.value==="}")brace=Math.max(0,brace-1);else if(t.value==="(")paren++;else if(t.value===")")paren=Math.max(0,paren-1);else if(t.value==="[")bracket++;else if(t.value==="]")bracket=Math.max(0,bracket-1);if(t.value==="from"&&tokens[j+1]?.type==="string"){spec=tokens[j+1];break}if(j>i+1&&t.line>tokens[j-1].line&&brace===0&&paren===0&&bracket===0&&(t.value==="import"||t.value==="export"))break}}if(!spec)continue;const raw=spec.value;const relative=raw.startsWith("./")||raw.startsWith("../")||raw.startsWith("/");if(!relative){if(raw.startsWith("http:")||raw.startsWith("https:")||raw.startsWith("data:")||raw.startsWith("blob:"))continue;if(raw.startsWith("node:"))throw new Error("O módulo "+raw+" é próprio do Node.js e não pode ser executado no navegador da pré-visualização V1.");if(!moduleSpecifierHasImportMap(raw))throw new Error("A dependência "+raw+" não é um módulo local nem está resolvida por um import map. A V1 não instala pacotes npm automaticamente; use um import map/URL compatível ou prepare os ficheiros antes de executar.");continue;}const target=resolveModulePath(raw,fromPath);const url=createProjectModuleUrl(target,new Set(stack));replacements.push({start:spec.start,end:spec.end,value:JSON.stringify(url)});i=tokens.indexOf(spec)}replacements.sort((a,b)=>b.start-a.start);let output=source;for(const item of replacements)output=output.slice(0,item.start)+item.value+output.slice(item.end);return output}
  function createProjectModuleUrl(path,stack){if(moduleUrls[path])return moduleUrls[path];if(modulesBuilding.has(path)||stack.has(path))throw new Error("Foi detectada uma dependência circular entre módulos. A pré-visualização V1 não consegue preparar este ciclo com segurança: "+path);const file=files[path];if(!file||file.binary)throw new Error("O módulo não existe ou é binário: "+path);modulesBuilding.add(path);try{const nextStack=new Set(stack);nextStack.add(path);const code=rewriteModuleImports(String(file.content||""),path,nextStack);const url=URL.createObjectURL(new Blob([code],{type:"text/javascript"}));moduleUrls[path]=url;return url;}catch(error){delete moduleUrls[path];throw error;}finally{modulesBuilding.delete(path);}}\n  function createInlineModuleUrl(source,basePath){const virtual=basePath||"index.html";const code=rewriteModuleImports(String(source||""),virtual,new Set());return URL.createObjectURL(new Blob([code],{type:"text/javascript"}))}\n  function processModulePlaceholder(node){if(!node||node.dataset.luzacodeModuleReady==="1")return;node.dataset.luzacodeModuleReady="1";try{const isInline=node.dataset.luzacodeModuleInline==="1";const path=node.dataset.luzacodeModulePath||pagePath;const url=isInline?createInlineModuleUrl(node.textContent||"",path):createProjectModuleUrl(path,new Set());const attrs=JSON.parse(node.dataset.luzacodeModuleAttrs||"{}");const script=document.createElement("script");script.type="module";script.src=url;script.async=Object.prototype.hasOwnProperty.call(attrs,"async");Object.entries(attrs).forEach(([name,value])=>{if(name==="async"){if(value)script.async=true;return}if(value===true)script.setAttribute(name,"");else if(value!==false&&value!=null)script.setAttribute(name,String(value))});if(!Object.prototype.hasOwnProperty.call(attrs,"async"))script.async=false;script.addEventListener("error",()=>parent.postMessage({type:"error",data:"Não foi possível carregar o módulo "+(path||"inline")},"*"));node.replaceWith(script)}catch(error){parent.postMessage({type:"error",data:error.message||String(error)},"*")}}\n  function processUnsupportedScript(node){if(!node||node.dataset.luzacodeUnsupportedReported==="1")return;node.dataset.luzacodeUnsupportedReported="1";const path=node.dataset.luzacodeUnsupportedFile||"ficheiro";const ext=node.dataset.luzacodeUnsupportedExtension||"";parent.postMessage({type:"error",data:"O ficheiro "+path+" (."+ext+") requer compilação/transpilação, que ainda não está disponível na pré-visualização V1. Use JavaScript de navegador (.js/.mjs) ou converta o ficheiro antes de executar."},"*");node.remove();}
  function scanModulePlaceholders(root){if(!root)return;const selectors='script[type="application/x-luzacode-module"],script[type="application/x-luzacode-unsupported-script"]';if(root.nodeType===1&&root.matches&&root.matches(selectors)){if(root.type==="application/x-luzacode-module")processModulePlaceholder(root);else processUnsupportedScript(root)}if(root.querySelectorAll)root.querySelectorAll(selectors).forEach(node=>{if(node.type==="application/x-luzacode-module")processModulePlaceholder(node);else processUnsupportedScript(node)})}\n  const moduleObserver=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(scanModulePlaceholders)));moduleObserver.observe(document.documentElement||document,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",()=>scanModulePlaceholders(document));\n  const nativeFetch=window.fetch?window.fetch.bind(window):null;if(nativeFetch){window.fetch=function(input,init){const raw=typeof input==="string"?input:(input&&input.url)||"";const key=localRef(raw);if(key!==null){const file=files[key];if(!file){if(/^\\/?api\\//i.test(String(raw).replace(/^\\//,"")))return nativeFetch(input,init);return Promise.resolve(new Response("Ficheiro do projeto não encontrado: "+key,{status:404,headers:{"Content-Type":"text/plain;charset=utf-8"}}))}const method=String(init?.method||(input&&input.method)||"GET").toUpperCase();if(method!=="GET"&&method!=="HEAD")return Promise.resolve(new Response("A pré-visualização não fornece um servidor de API para este ficheiro.",{status:405,headers:{"Content-Type":"text/plain;charset=utf-8"}}));let body;if(file.binary){const bin=atob(file.content||"");const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);body=method==="HEAD"?null:bytes}else body=method==="HEAD"?null:file.content;return Promise.resolve(new Response(body,{status:200,headers:{"Content-Type":file.mimeType||"text/plain"}}))}return nativeFetch(input,init)}}\n  function resolvePreviewPage(raw){const value=String(raw||"").trim();if(!value||value.startsWith("#")||/^(?:[a-z][a-z\\d+.-]*:|\\/\\/)/i.test(value))return null;const match=value.match(/^([^?#]*)(\\?[^#]*)?(#.*)?$/s);if(!match)return null;const base=match[1]?normalize(match[1],pagePath):pagePath;const candidates=[base];if(!/\\.[^/]+$/.test(base))candidates.push(base+".html",base+".htm",base+"/index.html",base+"/index.htm");for(const path of candidates){const found=files[path]?path:Object.keys(files).find(candidate=>candidate.toLowerCase()===path.toLowerCase());if(found&&files[found]&&!files[found].binary&&/\\.html?$/i.test(found))return {path:found,search:match[2]||"",hash:match[3]||""}}return null}
  document.addEventListener("click",function(event){const anchor=event.target&&event.target.closest?event.target.closest("a[href]"):null;if(!anchor||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||anchor.target&&anchor.target!=="_self")return;const href=anchor.getAttribute("href")||"";const target=resolvePreviewPage(href);if(target){event.preventDefault();parent.postMessage({type:"luzacode-navigate",path:target.path,search:target.search,hash:target.hash},"*")}});
  document.addEventListener("submit",function(event){const form=event.target;if(!form||String(form.tagName||"").toLowerCase()!=="form")return;const method=String(form.getAttribute("method")||"get").toLowerCase();const rawAction=form.getAttribute("action")||"";const isLocal=!rawAction||!/^(?:[a-z][a-z\\d+.-]*:|\\/\\/)/i.test(rawAction);if(!isLocal)return;const target=rawAction?resolvePreviewPage(rawAction):{path:pagePath,search:"",hash:""};if(!target)return;if(method!=="get"){event.preventDefault();parent.postMessage({type:"error",data:"A pré-visualização é estática e não executa backends nem processa formulários POST locais. Ligue o formulário a uma API/serviço ou teste-o no ambiente publicado."},"*");return;}try{event.preventDefault();const submitted=new URLSearchParams(new FormData(form)).toString();const prior=String(target.search||"").replace(/^\\?/ ,"");const merged=[prior,submitted].filter(Boolean).join("&");parent.postMessage({type:"luzacode-navigate",path:target.path,search:merged?"?"+merged:"",hash:target.hash||""},"*")}catch(error){parent.postMessage({type:"error",data:"Não foi possível processar o formulário GET na pré-visualização: "+error.message},"*")}});
  if(routeState.hash){const scrollToRouteHash=()=>{try{const wanted=decodeURIComponent(routeState.hash.slice(1));const target=document.getElementById(wanted)||document.getElementsByName(wanted)[0];if(target)target.scrollIntoView()}catch{}};document.addEventListener("DOMContentLoaded",scrollToRouteHash,{once:true});setTimeout(scrollToRouteHash,50);}\n  try{Object.defineProperty(navigator,"serviceWorker",{configurable:true,value:{register:()=>Promise.reject(new Error("Service Workers precisam de uma origem HTTP(S) segura; utilize a pré-visualização publicada para testar esta função."))}})}catch{}\n})();\n</script>`;
}
function ensureHtmlDocument(html){
  const source=String(html||"");
  if(/<html\b/i.test(source)) return source;
  return `<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${source}</body></html>`;
}
function injectPreviewRuntime(html,project,pageFile,routeState=previewPageRouteState){
  const runtime=makePreviewRuntime(project,pageFile,routeState);
  if(/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i,match=>match+runtime);
  if(/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i,match=>match+`<head>${runtime}</head>`);
  return runtime+html;
}
function parseModuleScriptAttributes(attrs){
  const allowed=new Set(["async","defer","crossorigin","referrerpolicy","nonce","fetchpriority"]);
  const result={};
  String(attrs||"").replace(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,(whole,name,doubleValue,singleValue,bareValue)=>{
    const key=String(name||"").toLowerCase();
    if(!allowed.has(key))return whole;
    const value=doubleValue!==undefined?doubleValue:singleValue!==undefined?singleValue:bareValue;
    result[key]=value===undefined?true:value;
    return whole;
  });
  return result;
}
function composeProjectHtml(project,requestedHtmlFile=null,routeState=previewPageRouteState){
  const htmlFile=requestedHtmlFile||getPrimaryFile(project);
  if(!htmlFile||htmlFile.binary||!( ["html","htm"].includes(getFileExtension(htmlFile.name)))) return null;
  let html=ensureHtmlDocument(htmlFile.content||"");

  // Preserve native browser loading semantics for stylesheets. Relative CSS assets and imports
  // are rewritten before the stylesheet is served from a data URL.
  html=html.replace(/<link\b([^>]*)>/gi,(tag,attrs)=>{
    const hrefMatch=attrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i);
    if(!hrefMatch)return tag;
    const rel=(attrs.match(/\brel\s*=\s*(["'])(.*?)\1/i)?.[2]||"").toLowerCase();
    const local=resolveProjectFile(project,hrefMatch[2],htmlFile);
    if(local&&getFileExtension(local.name)==="css"&&!local.binary&&(rel.includes("stylesheet")||!rel)){
      const css=rewriteCssAssetPaths(project,local.content,local).replace(/<\/style/gi,"<\\/style");
      const data=fileToDataUrl({...local,content:css,binary:false,mimeType:"text/css"});
      // Subresources Integrity hashes the original stylesheet bytes. Once local URLs/imports are
      // rewritten, the bytes change, so the old integrity attribute would make the preview fail.
      return tag.replace(hrefMatch[0],`href="${data}"`).replace(/\s+integrity\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i,"").replace(/\s+crossorigin(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/i,"");
    }
    if(local&&getFileExtension(local.name)!=="html"&&getFileExtension(local.name)!=="htm"){
      return tag.replace(hrefMatch[0],`href="${fileToDataUrl(local)}"`);
    }
    return tag;
  });

  // External classic scripts remain external script elements (served from data URLs), so defer,
  // async, ordering, and attributes such as type are not silently discarded.
  html=html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(tag,attrs,body)=>{
    const srcMatch=attrs.match(/\bsrc\s*=\s*(["'])(.*?)\1/i);
    const type=(attrs.match(/\btype\s*=\s*(["'])(.*?)\1/i)?.[2]||"").trim().toLowerCase();
    if(!srcMatch){
      if(type==="module"){
        const moduleAttrs=parseModuleScriptAttributes(attrs);
        return `<script type="application/x-luzacode-module" data-luzacode-module-inline="1" data-luzacode-module-attrs="${escapeHtml(JSON.stringify(moduleAttrs))}">${body}</script>`;
      }
      return tag;
    }
    const file=resolveProjectFile(project,srcMatch[2],htmlFile);
    if(!file||file.binary)return tag;
    const ext=getFileExtension(file.name);
    const scriptTypeSupported=!type||type==="module"||["text/javascript","application/javascript","text/ecmascript","application/ecmascript"].includes(type);
    if(!scriptTypeSupported)return tag;
    const unsupportedExt=["jsx","ts","tsx","cjs"].includes(ext);
    if(unsupportedExt){
      const path=projectNodePath(project,file);
      return `<script type="application/x-luzacode-unsupported-script" data-luzacode-unsupported-file="${escapeHtml(path)}" data-luzacode-unsupported-extension="${escapeHtml(ext)}"></script>`;
    }
    if(!["js","mjs"].includes(ext))return tag;
    if(type==="module"){
      const moduleAttrs=parseModuleScriptAttributes(attrs);
      const path=projectNodePath(project,file);
      return `<script type="application/x-luzacode-module" data-luzacode-module-path="${escapeHtml(path)}" data-luzacode-module-attrs="${escapeHtml(JSON.stringify(moduleAttrs))}"></script>`;
    }
    const data=fileToDataUrl({...file,mimeType:"text/javascript",binary:false});
    return tag.replace(srcMatch[0],`src="${data}"`);
  });

  // Rewrite project assets in HTML attributes, leaving external URLs untouched.
  html=html.replace(/\b(src|poster|xlink:href)\s*=\s*(["'])(.*?)\2/gi,(whole,attribute,quote,value)=>{
    const local=resolveProjectFile(project,value,htmlFile);
    if(!local||["html","htm","css","js","mjs","cjs","jsx","ts","tsx"].includes(getFileExtension(local.name)))return whole;
    return `${attribute}=${quote}${fileToDataUrl(local)}${quote}`;
  });
  html=html.replace(/\bsrcset\s*=\s*(["'])(.*?)\1/gi,(whole,quote,value)=>`srcset=${quote}${rewriteSrcset(project,value,htmlFile)}${quote}`);
  html=html.replace(/\bstyle\s*=\s*(["'])([\s\S]*?)\1/gi,(whole,quote,value)=>`style=${quote}${rewriteCssAssetPaths(project,value,htmlFile)}${quote}`);
  html=html.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi,(whole,attrs,css)=>`<style${attrs}>${rewriteCssAssetPaths(project,css,htmlFile).replace(/<\/style/gi,"<\\/style")}</style>`);

  // Do not inject unreferenced CSS or JavaScript files. Published sites only run resources that
  // their HTML imports; auto-injecting every file made unrelated scripts run on every page.
  html=injectPreviewRuntime(html,project,htmlFile,routeState);
  return html;
}
function runJavaScriptInPreview(code,project,activeFile){
  const source=String(code||"");
  const safe=source.replace(/<\/script/gi,"<\\/script");
  const pageFile=activeFile||getPrimaryFile(project);
  const runtime=makePreviewRuntime(project,pageFile,previewPageRouteState);
  const ext=getFileExtension(pageFile?.name||"");
  // A standalone ES module must be loaded as a module so relative imports can be resolved.
  // A conservative line-start check avoids treating ordinary strings/comments as module syntax.
  const moduleSyntax=ext==="mjs"||/^\s*(?:import\s+(?!\()|export\s+)/m.test(source);
  const body=moduleSyntax
    ? `<script type="application/x-luzacode-module" data-luzacode-module-path="${escapeHtml(projectNodePath(project,pageFile))}" data-luzacode-module-attrs="{}"></script>`
    : `<script data-luzacode-console="1">try{${safe}}catch(e){parent.postMessage({type:"error",data:e.message},"*")}</script>`;
  const html=`<!doctype html><html><head><meta charset="utf-8">${runtime}</head><body style="font-family:Arial;padding:20px">${body}</body></html>`;
  $("#preview").srcdoc=html;
}
function resolveMarkdownTarget(project,reference,sourceFile){
  const direct=resolveProjectFile(project,reference,sourceFile);
  if(direct) return direct;
  const base=normalizeAssetReference(reference,sourceFile?projectNodePath(project,sourceFile):"");
  if(base===null) return null;
  const lower=base.toLowerCase();
  const candidates=[];
  if(!/\.[^/]+$/.test(base)) candidates.push(base+".html",base+".htm",base+"/index.html",base+"/index.htm");
  for(const candidate of candidates){
    const file=(project?.files||[]).find(item=>projectNodePath(project,item)===candidate);
    if(file) return file;
    const insensitive=(project?.files||[]).find(item=>projectNodePath(project,item).toLowerCase()===candidate.toLowerCase());
    if(insensitive) return insensitive;
  }
  return (project?.files||[]).find(item=>projectNodePath(project,item).toLowerCase()===lower)||null;
}
function renderTextPreview(file,title=file?.name||"Ficheiro",project=editorProject){
  const ext=getFileExtension(file?.name);
  let body="";
  if(["json","webmanifest"].includes(ext)){
    let display=String(file.content||"");
    try{display=JSON.stringify(JSON.parse(display),null,2)}catch{}
    body=`<pre class="source-preview">${escapeHtml(display)}</pre>`;
    if(ext==="webmanifest") body+=`<p class="preview-note">O manifesto foi apresentado. A instalação PWA deve ser testada num site publicado através de HTTP(S); a pré-visualização isolada não pode instalar a aplicação.</p>`;
  }else if(isMarkdownFileName(file?.name)){
    body=`<article class="markdown-preview">${renderMarkdownPreview(file.content||"",file,project)}</article>`;
  }else if(ext==="csv"||ext==="tsv"){
    body=renderCsvPreview(file.content||"",ext==="tsv"?"\t":",");
  }else{
    body=`<pre class="source-preview">${escapeHtml(String(file.content||""))}</pre>`;
  }
  const projectLinkHandler=`<script>(function(){document.addEventListener("click",function(event){var anchor=event.target&&event.target.closest?event.target.closest("a[data-luzacode-project-path]"):null;if(!anchor)return;event.preventDefault();parent.postMessage({type:"luzacode-navigate",path:anchor.getAttribute("data-luzacode-project-path")||""},"*")})})();<\/script>`;
  const html=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
    :root{color-scheme:light}body{font:14px/1.65 system-ui,Arial,sans-serif;padding:24px;color:#1f2937;background:#fff;overflow-wrap:anywhere}h1,h2,h3,h4,h5,h6{line-height:1.25;margin:1.25em 0 .55em}h1{font-size:2em}h2{font-size:1.6em}h3{font-size:1.3em}p{margin:.75em 0}a{color:#4338ca;text-underline-offset:3px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f4f6;padding:16px;border-radius:8px;overflow:auto}pre code{background:none;padding:0;white-space:pre}code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;background:#f3f4f6;padding:.12em .28em;border-radius:4px}blockquote{margin:1em 0;padding:.2em 1em;border-left:4px solid #c7d2fe;color:#4b5563;background:#f8fafc}hr{border:0;border-top:1px solid #d1d5db;margin:1.5em 0}table{border-collapse:collapse;width:100%;display:block;overflow:auto;margin:1em 0}th,td{border:1px solid #d1d5db;padding:8px 10px;text-align:left;vertical-align:top}th{background:#f3f4f6}tr:nth-child(even) td{background:#fafafa}.markdown-preview img{max-width:100%;height:auto}.markdown-preview figure{margin:1em 0}.markdown-preview input[type=checkbox]{margin-right:.45em}.task-list{list-style:none;padding-left:1.2em}.markdown-preview ul,.markdown-preview ol{padding-left:2em}.markdown-preview li{margin:.25em 0}.broken-image{color:#6b7280;font-style:italic}.preview-note{border-left:3px solid #d97706;background:#fffbeb;padding:10px 12px}
    </style><title>${escapeHtml(title)}</title></head><body>${body}${isMarkdownFileName(file?.name)?projectLinkHandler:""}</body></html>`;
  $("#preview").srcdoc=html;
}
function markdownTableCells(line){
  let source=String(line||"").trim();
  if(source.startsWith("|")) source=source.slice(1);
  if(source.endsWith("|")) source=source.slice(0,-1);
  const cells=[];let value="",escaped=false;
  for(let i=0;i<source.length;i++){
    const ch=source[i];
    if(escaped){value+=ch;escaped=false;continue;}
    if(ch==="\\"){escaped=true;value+=ch;continue;}
    if(ch==="|"){cells.push(value.trim().replace(/\\\|/g,"|").replace(/\\\\/g,"\\"));value="";}
    else value+=ch;
  }
  cells.push(value.trim().replace(/\\\|/g,"|").replace(/\\\\/g,"\\"));
  return cells;
}
function renderMarkdownInline(value,sourceFile=null,project=editorProject){
  const slots=[];
  const protect=html=>{const token="\u0001"+slots.length+"\u0002";slots.push(html);return token;};
  let source=String(value||"");
  source=source.replace(/(`+)(.+?)\1/g,(_,ticks,code)=>protect(`<code>${escapeHtml(code)}</code>`));
  source=source.replace(/!\[([^\]]*)\]\((<[^>]+>|[^\s)]+)(?:\s+["']([^"']*)["'])?\)/g,(_,alt,rawUrl,title)=>{
    const url=String(rawUrl||"").replace(/^<|>$/g,"");
    const local=project&&sourceFile&&!/^(?:https?:|data:|\/\/)/i.test(url)?resolveMarkdownTarget(project,url,sourceFile):null;
    let src="";
    if(local&&previewMimeType(local).startsWith("image/")) src=fileToDataUrl(local);
    else if(/^https?:\/\//i.test(url)) src=url;
    else if(/^data:image\/(?:png|jpeg|gif|webp|avif|svg\+xml);base64,/i.test(url)) src=url;
    const titleAttr=title?` title="${escapeHtml(title)}"`:"";
    return protect(src?`<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${titleAttr} loading="lazy">`:`<span class="broken-image">[Imagem: ${escapeHtml(alt||url)}]</span>`);
  });
  source=source.replace(/\[([^\]]+)\]\((<[^>]+>|[^\s)]+)(?:\s+["']([^"']*)["'])?\)/g,(_,label,rawUrl,title)=>{
    const url=String(rawUrl||"").replace(/^<|>$/g,"");
    const titleAttr=title?` title="${escapeHtml(title)}"`:"";
    if(url.startsWith("#")) return protect(`<a href="${escapeHtml(url)}"${titleAttr}>${escapeHtml(label)}</a>`);
    if(/^(?:https?:\/\/|mailto:|tel:)/i.test(url)) return protect(`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${titleAttr}>${escapeHtml(label)}</a>`);
    if(project&&sourceFile&&!/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)){
      const local=resolveMarkdownTarget(project,url,sourceFile);
      if(local){const path=projectNodePath(project,local);return protect(`<a href="#" data-luzacode-project-path="${escapeHtml(path)}"${titleAttr}>${escapeHtml(label)}</a>`);}
    }
    return protect(`<span title="Destino local não encontrado: ${escapeHtml(url)}">${escapeHtml(label)}</span>`);
  });
  let html=escapeHtml(source);
  html=html.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/__(.+?)__/g,"<strong>$1</strong>");
  html=html.replace(/~~(.+?)~~/g,"<del>$1</del>");
  html=html.replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s).,!?;:])/g,"$1<em>$2</em>");
  html=html.replace(/(^|[\s(])_([^_\n]+)_(?=$|[\s).,!?;:])/g,"$1<em>$2</em>");
  html=html.replace(/\u0001(\d+)\u0002/g,(_,i)=>slots[Number(i)]||"");
  return html;
}
function renderMarkdownPreview(markdown,sourceFile=null,project=editorProject,depth=0){
  const lines=String(markdown||"").replace(/\r\n?/g,"\n").split("\n");
  if(depth>5)return `<pre>${escapeHtml(lines.join("\n"))}</pre>`;
  let html="",paragraph=[],i=0,listType=null;
  const flushParagraph=()=>{if(paragraph.length){const content=paragraph.map(line=>renderMarkdownInline(line.replace(/ {2,}$/,""),sourceFile,project)).join("<br>");html+=`<p>${content}</p>`;paragraph=[];}};
  const closeList=()=>{if(listType){html+=`</${listType}>`;listType=null;}};
  const startsBlock=line=>/^ {0,3}(?:#{1,6}\s|```|~~~|>\s?|[-*_](?:\s*[-*_]){2,}\s*$)|^\s*(?:[-+*]|\d+[.)])\s+/.test(line);
  const parseFence=line=>line.match(/^ {0,3}(`{3,}|~{3,})\s*([^\s]*)?.*$/);
  while(i<lines.length){
    const line=lines[i];
    if(!line.trim()){flushParagraph();closeList();i++;continue;}
    const fence=parseFence(line);
    if(fence){
      flushParagraph();closeList();const marker=fence[1],language=String(fence[2]||"").replace(/[^\w+#.-]/g,"");i++;const code=[];
      while(i<lines.length&&!new RegExp("^ {0,3}"+marker[0]+"{"+marker.length+",}\\s*$").test(lines[i]))code.push(lines[i++]);
      if(i<lines.length)i++;
      html+=`<pre><code${language?` class="language-${escapeHtml(language)}"`:""}>${escapeHtml(code.join("\n"))}</code></pre>`;continue;
    }
    const heading=line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if(heading){flushParagraph();closeList();const level=heading[1].length;html+=`<h${level}>${renderMarkdownInline(heading[2],sourceFile,project)}</h${level}>`;i++;continue;}
    if(/^ {0,3}(?:---+|___+|\*\*\*+)\s*$/.test(line)){flushParagraph();closeList();html+="<hr>";i++;continue;}
    if(/^\s*>/.test(line)){
      flushParagraph();closeList();const quote=[];
      while(i<lines.length&&/^\s*>/.test(lines[i]))quote.push(lines[i++].replace(/^\s*> ?/,""));
      html+=`<blockquote>${renderMarkdownPreview(quote.join("\n"),sourceFile,project,depth+1)}</blockquote>`;continue;
    }
    // GitHub-style tables: a header row followed by an alignment/separator row.
    if(i+1<lines.length&&line.includes("|")&&/^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i+1])){
      flushParagraph();closeList();const headers=markdownTableCells(line),aligns=markdownTableCells(lines[i+1]).map(cell=>cell.startsWith(":")&&cell.endsWith(":")?"center":cell.endsWith(":")?"right":cell.startsWith(":")?"left":"left");
      html+="<table><thead><tr>"+headers.map((cell,index)=>`<th style="text-align:${aligns[index]||"left"}">${renderMarkdownInline(cell,sourceFile,project)}</th>`).join("")+"</tr></thead><tbody>";i+=2;
      while(i<lines.length&&lines[i].includes("|")&&lines[i].trim()){
        const cells=markdownTableCells(lines[i]);html+="<tr>"+headers.map((_,index)=>`<td style="text-align:${aligns[index]||"left"}">${renderMarkdownInline(cells[index]||"",sourceFile,project)}</td>`).join("")+"</tr>";i++;
      }
      html+="</tbody></table>";continue;
    }
    const listMatch=line.match(/^\s*([-+*]|\d+[.)])\s+(.*)$/);
    if(listMatch){
      flushParagraph();const type=/^\d/.test(listMatch[1])?"ol":"ul";if(listType!==type){closeList();listType=type;html+=`<${type}${type==="ul"&&/^\s*[-+*]\s+\[[ xX]\]/.test(line)?' class="task-list"':""}>`;}
      let item=listMatch[2];const task=item.match(/^\[([ xX])\]\s+(.*)$/);if(task)item=`<input type="checkbox" disabled ${task[1].toLowerCase()==="x"?"checked":""}> ${renderMarkdownInline(task[2],sourceFile,project)}`;else item=renderMarkdownInline(item,sourceFile,project);
      html+=`<li>${item}</li>`;i++;continue;
    }
    if(startsBlock(line)){flushParagraph();closeList();}
    else closeList();
    paragraph.push(line);i++;
  }
  flushParagraph();closeList();
  return html;
}
function parseCsvRows(text,delimiter=","){
  const rows=[];let row=[],field="",quoted=false;const source=String(text||"");
  for(let i=0;i<source.length;i++){
    const ch=source[i];
    if(ch==='"'&&quoted&&source[i+1]==='"'){field+='"';i++;}
    else if(ch==='"'){quoted=!quoted;}
    else if(ch===delimiter&&!quoted){row.push(field);field="";}
    else if((ch==="\n"||ch==="\r")&&!quoted){if(ch==="\r"&&source[i+1]==="\n")i++;row.push(field);if(row.some(v=>v!=="")||field!=="")rows.push(row);row=[];field="";}
    else field+=ch;
  }
  row.push(field);if(row.some(v=>v!==""))rows.push(row);
  return rows;
}
function renderCsvPreview(text,delimiter){
  const rows=parseCsvRows(text,delimiter).slice(0,501);
  if(!rows.length)return '<p>Este ficheiro CSV ainda não contém dados.</p>';
  const [head,...data]=rows;return `<p>Pré-visualização de dados (${rows.length}${rows.length===501?" ou mais":""} linhas)</p><div style="overflow:auto"><table><thead><tr>${head.map(value=>`<th>${escapeHtml(value)}</th>`).join("")}</tr></thead><tbody>${data.map(row=>`<tr>${head.map((_,i)=>`<td>${escapeHtml(row[i]||"")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function showMediaPreview(file){
  const url=fileToDataUrl(file),ext=getFileExtension(file.name),mime=previewMimeType(file);
  let content="";
  if(mime.startsWith("image/")||ext==="svg") content=`<img alt="${escapeHtml(file.name)}" src="${url}" style="display:block;max-width:100%;max-height:85vh;margin:auto;object-fit:contain">`;
  else if(mime.startsWith("audio/")) content=`<h2>${escapeHtml(file.name)}</h2><audio controls src="${url}" style="width:100%">O navegador não suporta este áudio.</audio>`;
  else if(mime.startsWith("video/")) content=`<h2>${escapeHtml(file.name)}</h2><video controls src="${url}" style="display:block;max-width:100%;max-height:80vh;margin:auto">O navegador não suporta este vídeo.</video>`;
  else if(mime.startsWith("font/")) content=`<style>@font-face{font-family:UploadedPreview;src:url("${url}")}</style><h2>${escapeHtml(file.name)}</h2><p style="font:32px UploadedPreview,sans-serif">O rápido castanho salta sobre o cão preguiçoso.</p><p style="font-family:UploadedPreview,sans-serif">1234567890 — ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>`;
  else content=`<h2>${escapeHtml(file.name)}</h2><p>O ficheiro foi importado e está guardado no projecto. Para o utilizar, referencie-o a partir de uma página HTML ou de uma folha CSS.</p>`;
  $("#preview").srcdoc=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:14px system-ui,Arial;padding:24px;background:#fff;color:#1f2937}</style></head><body>${content}</body></html>`;
}

async function executeRuntimeProject(action="start"){
  const framework=String(editorProject?.framework||"este projecto");
  const runtimeGate=window.LuzaCodeEditorRuntime?.resolveServiceGate?.({
    action,
    localOnly:!!localOnlyMode,
    authenticated:!!currentUser,
    configured:!!window.LuzaRuntimeClient?.isConfigured?.(),
    hasSavedProject:!!currentProjectId
  })||null;
  if(runtimeGate?.status==="authentication-required"||(!runtimeGate&&(localOnlyMode||!currentUser))){
    $("#console").textContent="O runtime só funciona com uma conta LUZACODE autenticada. O modo local do Preview continua isolado e não inicia contentores.";
    toast("Entre na sua conta LUZACODE para executar frameworks.");
    return false;
  }
  if(runtimeGate?.status==="not-configured"||(!runtimeGate&&!window.LuzaRuntimeClient?.isConfigured?.())){
    $("#console").textContent="O serviço de runtime ainda não está ligado a esta instalação do LUZACODE. Os ficheiros continuam guardados e o modo HTML/CSS/JavaScript mantém-se disponível.";
    toast("O serviço de execução ainda não está configurado.");
    return false;
  }
  if(runtimeGate?.status==="save-required"||(!runtimeGate&&!currentProjectId)){
    const saved=await saveProject();
    if(!saved||!currentProjectId){
      toast("Guarde primeiro o projecto antes de iniciar o runtime.");
      return false;
    }
  }
  const projectId=String(currentProjectId);
  const button=action==="build"?$("#buildBtn"):action==="stop"?$("#stopRuntimeBtn"):$("#runBtn");
  if(button){button.disabled=true;button.dataset.previousText=button.textContent;button.textContent=action==="start"?"A iniciar…":action==="build"?"A compilar…":"A parar…";}
  $("#console").textContent=action==="start"?"A preparar o contentor isolado e a instalar dependências…":action==="build"?"A compilar o projecto…":"A terminar o ambiente de execução…";
  try{
    const accessToken=await currentUser.getIdToken(true);
    let result;
    if(action==="build"){
      result=await window.LuzaRuntimeClient.build(projectId,accessToken,editorRevision);
      $("#console").textContent=(result.ok?"Build concluída.":"A build terminou com erros.")+
        "\nCódigo de saída: "+result.exitCode+
        "\n\n"+(result.stdout||"")+(result.stderr?"\n"+result.stderr:"");
      toast(result.ok?"Build concluída.":"A build encontrou erros.");
      return !!result.ok;
    }
    if(action==="stop"){
      result=await window.LuzaRuntimeClient.stop(projectId,accessToken);
      window.LuzaRuntimeLsp?.disconnect();
      $("#preview").srcdoc='<!doctype html><html lang="pt"><meta charset="utf-8"><body style="font:15px system-ui;padding:24px;color:#334155;background:#f8fafc"><h2>Ambiente parado</h2><p>O contentor deste projecto foi encerrado.</p></body></html>';
      $("#console").textContent="Ambiente de execução encerrado.";
      toast("Runtime parado.");
      return true;
    }
    result=await window.LuzaRuntimeClient.start(editorProject,projectId,accessToken);
    $("#preview").src=result.previewUrl;
    $("#console").textContent="Servidor de desenvolvimento iniciado para "+framework+".\nPré-visualização isolada activa.\n\n"+(result.logs||"")+
      "\n\nO servidor de linguagem está a ligar…";
    window.LuzaRuntimeLsp?.connect(result.lspUrl);
    window.LuzaRuntimeLsp?.openCurrentFile();
    toast("Projecto iniciado no ambiente isolado.");
    return true;
  }catch(error){
    const message=String(error?.message||"Erro desconhecido");
    $("#console").textContent="Não foi possível "+(action==="start"?"iniciar":action==="build"?"compilar":"parar")+" "+framework+".\n"+message;
    toast(message.slice(0,180));
    return false;
  }finally{
    if(button){
      button.disabled=false;
      button.textContent=button.dataset.previousText|| (action==="build"?"Build":action==="stop"?"Parar":"Executar");
      delete button.dataset.previousText;
    }
  }
}
$("#buildBtn")?.addEventListener("click",()=>void executeRuntimeProject("build"));
$("#stopRuntimeBtn")?.addEventListener("click",()=>void executeRuntimeProject("stop"));

function executeBrowserRuntimeProject(){
  ensureEditorProject();
  syncTextareaToActiveFile();
  if(!window.LuzaBrowserRuntime?.supports(editorProject))return false;
  try{
    const files=(editorProject.files||[]).map(file=>({path:getNodePath(file),content:String(file.content||""),binary:!!file.binary,mimeType:file.mimeType||"application/octet-stream"}));
    $("#preview").srcdoc=window.LuzaBrowserRuntime.createDocument(editorProject,files);
    $("#console").textContent="Runtime gratuito no navegador.\nA compilar o projecto no dispositivo…\n\nEste modo não inicia Node.js, npm ou um servidor Vite. As mensagens de compilação e execução aparecem aqui.";
    return true;
  }catch(error){
    const message=String(error?.message||"Erro desconhecido");
    $("#console").textContent="Não foi possível preparar a pré-visualização no navegador.\n"+message;
    toast(message.slice(0,180));
    return false;
  }
}

function browserRuntimeUnavailable(project){
  const framework=String(project?.framework||"este modelo");
  $("#console").textContent="O modelo "+framework+" continua disponível para edição e gravação, mas ainda não é suportado pelo runtime gratuito do navegador.\n\nAstro e SvelteKit necessitam de uma etapa de execução/compilação que ainda não foi implementada nesta fase. Nenhum serviço pago foi iniciado.";
  $("#preview").srcdoc='<!doctype html><html lang="pt"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:15px system-ui;padding:24px;color:#334155;background:#f8fafc"><h2>Pré-visualização ainda não disponível</h2><p>O projecto está guardado e pode continuar a ser editado. O runtime gratuito desta fase ainda não suporta este modelo.</p></body></html>';
}

function runCode(previewFileId=null,isRouteNavigation=false,historyAction=null,routeState=null){
  activePreviewStorageKey=null;
  activePreviewSessionStorageKey=null;
  ensureEditorProject();
  syncTextareaToActiveFile();
  const activeFile=previewFileId?getFileById(previewFileId):getFileById(activeFileId);
  const primaryHtml=getPrimaryFile(editorProject);
  const activeExt=getFileExtension(activeFile?.name);
  const plainPreviewExtensions=["json","webmanifest","csv","tsv","txt","xml","gitignore","gitattributes","gitmodules","dockerignore","editorconfig","npmrc","nvmrc","prettierrc","eslintrc","env","example"];
  const previewPlan=window.LuzaCodeEditorRuntime?.resolvePreviewPlan?.({
    project:editorProject,
    activeFile,
    primaryHtmlFile:primaryHtml,
    browserRuntimeSupported:!!window.LuzaBrowserRuntime?.supports(editorProject),
    activeLanguage:getFileLanguage(activeFile),
    projectLanguage:$("#language")?.value||"html",
    markdownFile:isMarkdownFileName(activeFile?.name),
    plainTextFile:plainPreviewExtensions.includes(activeExt)||isPlainTextFilename(activeFile?.name)
  })||null;
  if(previewPlan?.kind==="browser-runtime"){
    executeBrowserRuntimeProject();
    return;
  }
  if(previewPlan?.kind==="browser-runtime-unavailable"){
    browserRuntimeUnavailable(editorProject);
    return;
  }
  if(!previewPlan&&(editorProject?.runtimeTarget==="node-build"||editorProject?.runtimeTarget==="expo-native")){
    if(window.LuzaBrowserRuntime?.supports(editorProject))executeBrowserRuntimeProject();
    else browserRuntimeUnavailable(editorProject);
    return;
  }
  if(previewPlan?.kind==="runtime-unconfigured"||(!previewPlan&&editorProject?.runtimeReady===false)){
    const framework=String(editorProject.framework||"este modelo");
    $("#console").textContent="Este projecto usa "+framework+". O runtime ainda não está configurado para este modelo.";
    $("#preview").srcdoc='<!doctype html><html lang="pt"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:15px system-ui;padding:24px;color:#334155;background:#f8fafc"><h2>Runtime não configurado</h2><p>Configure o serviço de execução para iniciar este modelo.</p></body></html>';
    return;
  }
  if(routeState) previewPageRouteState=normalizePreviewRouteState(routeState);
  else if(!isRouteNavigation) previewPageRouteState={search:"",hash:""};
  if(historyAction!=="history"&&!isRouteNavigation) resetPreviewHistory();
  if(previewPlan?.kind==="empty-project"||(!previewPlan&&!editorProject.files.length)){
    $("#console").textContent="Este projeto está vazio. Crie ou importe um ficheiro HTML, CSS ou JavaScript para começar a executar.";
    $("#preview").srcdoc='<!doctype html><html lang="pt"><body style="font:16px Arial;padding:24px;color:#64748b;background:#fff"><h2>Projeto vazio</h2><p>Crie ou importe ficheiros e clique em Executar.</p></body></html>';
    return;
  }
  if(previewPlan?.kind==="binary-file"||(!previewPlan&&activeFile?.binary)){
    const mime=previewMimeType(activeFile);
    if(mime.startsWith("image/")||mime.startsWith("audio/")||mime.startsWith("video/")||mime.startsWith("font/")){
      $("#console").textContent=`Pré-visualização de ${activeFile.name}.`;
      showMediaPreview(activeFile);return;
    }
    $("#console").textContent="Este ficheiro é binário. Pode ser preservado e utilizado como recurso, mas não é código executável.";
    showMediaPreview(activeFile);return;
  }
  const serviceWorkerFile=/^(?:service-worker|serviceworker|sw)\.js$/i.test(activeFile?.name||"");
  if(previewPlan?.kind==="service-worker"||(!previewPlan&&serviceWorkerFile)){
    $("#console").textContent="Service Worker detectado. O código é mostrado sem ser executado na página. Para testar registo, cache e funcionamento offline, publique/serva o projeto por HTTP(S) numa origem segura.";
    renderTextPreview(activeFile,activeFile.name);return;
  }
  if(previewPlan?.kind==="unsupported-source"||(!previewPlan&&["cjs","jsx","ts","tsx"].includes(activeExt))){
    $("#console").textContent=`O ficheiro ${activeFile.name} foi aberto como texto. A pré-visualização V1 não compila CommonJS, JSX ou TypeScript; converta-o para JavaScript de navegador ou adicione uma etapa de compilação compatível.`;
    renderTextPreview(activeFile,activeFile.name);return;
  }
  if(previewPlan?.kind==="text-file"||(!previewPlan&&(isMarkdownFileName(activeFile?.name)||plainPreviewExtensions.includes(activeExt)||isPlainTextFilename(activeFile?.name)))){
    $("#console").textContent=`Pré-visualização de ${activeFile.name}.`;
    renderTextPreview(activeFile,activeFile.name);return;
  }
  if(previewPlan?.kind==="svg-file"||(!previewPlan&&activeExt==="svg")){
    $("#console").textContent=`Pré-visualização de ${activeFile.name}.`;
    showMediaPreview(activeFile);return;
  }
  const htmlFile=previewPlan
    ? (previewPlan.kind==="html-project"?previewPlan.file:null)
    : ((activeFile&&["html","htm"].includes(activeExt))?activeFile:(primaryHtml&&["html","htm"].includes(getFileExtension(primaryHtml.name))&&!primaryHtml.binary?primaryHtml:null));
  const activeLang=getFileLanguage(activeFile);
  if(htmlFile) trackPreviewPage(htmlFile,isRouteNavigation,historyAction,previewPageRouteState);
  else if(isRouteNavigation&&historyAction!=="history") resetPreviewHistory();
  $("#console").textContent="Executado. As mensagens do console aparecem aqui.";

  if(htmlFile){
    const composed=composeProjectHtml(editorProject,htmlFile,previewPageRouteState)||"";
    $("#preview").srcdoc=composed;
  }else if(previewPlan?.kind==="javascript-file"||(!previewPlan&&(activeLang==="javascript"||$("#language").value==="javascript"))){
    runJavaScriptInPreview(activeFile?.content||"",editorProject,activeFile);
  }else if(previewPlan?.kind==="css-file"||(!previewPlan&&activeLang==="css")){
    const safeCss=rewriteCssAssetPaths(editorProject,String(activeFile?.content||""),activeFile).replace(/<\/style/gi,"<\\/style");
    $("#preview").srcdoc=`<!doctype html><html><head><meta charset="utf-8"><style>${safeCss}</style></head><body><div style="font-family:Arial;padding:20px">Pré-visualização do CSS. Crie um <strong>index.html</strong> para aplicar este estilo ao projeto.</div></body></html>`;
  }else{
    renderTextPreview(activeFile,activeFile?.name||"Ficheiro");
  }

  if(!isRouteNavigation&&activeChallengeId!==null && !completedChallenges.includes(activeChallengeId)){
    if(validateChallenge(activeFile?.content||"",$("#language").value,activeChallengeId)){
      completedChallenges.push(activeChallengeId);
      storeCompletedChallenges();
      if(currentUser) syncChallengeToCloud(activeChallengeId,true);
      activeChallengeId=null;
      toast("Desafio concluído!");
      renderChallenges();
    }else{
      toast("Código executado. Ainda faltam requisitos do desafio.");
    }
  }
}
$("#runBtn").onclick=()=>runCode();
// Actualizar conserva la página HTML visitada en la pré-visualização, mesmo que o editor continue noutro ficheiro.
$("#refreshPreview").onclick=()=>{
  const currentEntry=previewPageHistoryIndex>=0?normalizePreviewHistoryEntry(previewPageHistory[previewPageHistoryIndex]):null;
  if(currentEntry){previewPageRouteState=normalizePreviewRouteState(currentEntry);runCode(currentEntry.fileId||null,true,"history",currentEntry);}
  else runCode(null);
};
$("#previewBackBtn")?.addEventListener("click",()=>navigatePreviewHistory(-1));
$("#previewForwardBtn")?.addEventListener("click",()=>navigatePreviewHistory(1));
updatePreviewHistoryControls();
window.addEventListener("message",e=>{
  if(!e.data || !e.data.type || e.source!==$("#preview").contentWindow || e.origin!=="null") return;
  if(e.data.type==="luzacode-preview-storage"){
    const kind=e.data.storageType==="sessionStorage"?"session":"local";
    const expectedKey=kind==="session"?activePreviewSessionStorageKey:activePreviewStorageKey;
    if(!expectedKey||String(e.data.key||"")!==expectedKey)return;
    const snapshot=e.data.data;
    if(!snapshot||typeof snapshot!=="object"||Array.isArray(snapshot))return;
    const safe={};
    for(const [key,value] of Object.entries(snapshot).slice(0,1000)){
      if(typeof key!=="string"||key.length>2048)continue;
      safe[key]=String(value).slice(0,65536);
    }
    persistPreviewStorageSnapshot(expectedKey,safe,kind);
    return;
  }
  if(e.data.type==="luzacode-navigate"){
    const wanted=String(e.data.path||"");
    const target=(editorProject?.files||[]).find(file=>projectNodePath(editorProject,file)===wanted)
      ||(editorProject?.files||[]).find(file=>projectNodePath(editorProject,file).toLowerCase()===wanted.toLowerCase());
    if(target){
      const routeState={search:String(e.data.search||""),hash:String(e.data.hash||"")};
      previewPageRouteState=normalizePreviewRouteState(routeState);
      runCode(String(target.id),true,null,routeState);
    }
    return;
  }
  if(e.data.type==="log"||e.data.type==="error") $("#console").textContent += `\n${e.data.type==="error"?"ERRO: ":""}${e.data.data}`;
});

async function saveProject(){
  if(!activeAccountId()){showAuthModal();toast("Entre na sua conta antes de guardar o projecto.");return false;}
  const revisionAtSave=editorRevision;
  ensureEditorProject();
  flushPendingTextHistory();
  syncTextareaToActiveFile();
  const name=$("#projectName").value.trim()||"Meu projeto";
  const lang=$("#language").value;
  editorProject.name=name;editorProject.lang=lang;
  editorProject.code=getPrimaryFile(editorProject)?.content||"";
  editorProject.updated=new Date().toISOString();

  if(currentProjectId){
    const index=projects.findIndex(x=>String(x.id)===String(currentProjectId));
    if(index>=0){
      const existing=projects[index];editorProject.favorite=!!existing.favorite;editorProject.created=existing.created||editorProject.created;projects[index]=normalizeProject(editorProject);
    }else currentProjectId=null;
  }
  if(!currentProjectId){
    const saved=normalizeProject({...editorProject,id:createNodeId("project")});
    projects.unshift(saved);currentProjectId=saved.id;editorProject=saved;
  }
  const stored=projects.find(x=>String(x.id)===String(currentProjectId));
  if(stored){editorProject=stored;$("#projectName").value=stored.name;}
  const uid=currentUser?.uid||null;
  // Mark the cloud write pending before the project cache so a refresh between writes cannot
  // make loadCloudData discard a locally saved project.
  if(uid)updateProjectIdList("luzacode_pending_projects",editorProject.id,true,uid);
  // Capture exactly the version written locally. If editing continues while an IndexedDB fallback
  // is running, that newer edit must remain dirty and must not be cleared by this save operation.
  const savedProjectSnapshot=JSON.parse(JSON.stringify(stored||editorProject));
  const savedProjectsSnapshot=JSON.parse(JSON.stringify(projects));
  const persistence=await storeProjectsDurably(uid,savedProjectsSnapshot);
  const changedDuringSave=editorRevision!==revisionAtSave;
  if(projects.length)markStarterProjectCreated();
  renderProjects();renderFileSystem();syncHistoryBaseline();

  if(uid)lastProjectSyncPromise=syncProjectToCloud(savedProjectSnapshot);
  else lastProjectSyncPromise=Promise.resolve(true);

  const persistenceApi=window.LuzaCodeEditorPersistence;
  if(persistenceApi?.settleSave){
    const settlement=await persistenceApi.settleSave({
      local:persistence,
      changedDuringSave,
      cloudSync:lastProjectSyncPromise,
      clearRecoveryDraft:()=>clearRecoveryDraft(uid),
      scheduleRecoveryDraft:delay=>scheduleRecoveryDraft(delay)
    });
    if(settlement.outcome==="not-saved"){
      editorDirty=true;
      toast("Não foi possível confirmar a gravação local. O rascunho será mantido se o navegador permitir; tente exportar um ZIP.");
      return false;
    }
    if(settlement.outcome==="cloud-only-saved"){
      editorDirty=false;
      toast("Projecto guardado na nuvem. A gravação local continua indisponível neste navegador.");
      return true;
    }
    if(settlement.outcome==="cloud-saved-with-newer-edits"){
      editorDirty=true;
      toast("A versão anterior foi guardada na nuvem, mas existem novas alterações por guardar.");
    }else if(settlement.outcome==="saved-with-newer-edits"){
      editorDirty=true;
      toast("A versão actual foi guardada; entretanto, surgiram novas alterações que continuam por guardar.");
    }else{
      editorDirty=false;
      toast(persistence.method==="IndexedDB"?"Projecto guardado na cópia local de recuperação.":uid?"Projecto guardado localmente; sincronização iniciada.":"Projecto guardado.");
    }
  }else{
    if(!persistence.ok){
      editorDirty=true;scheduleRecoveryDraft(100);
      toast("Não foi possível confirmar a gravação local. O rascunho será mantido se o navegador permitir; tente exportar um ZIP.");
      if(uid){
        const cloudSaved=await lastProjectSyncPromise;
        if(cloudSaved&&!changedDuringSave){editorDirty=false;await clearRecoveryDraft(uid);toast("Projecto guardado na nuvem. A gravação local continua indisponível neste navegador.");return true;}
        if(cloudSaved&&changedDuringSave){editorDirty=true;scheduleRecoveryDraft(100);toast("A versão anterior foi guardada na nuvem, mas existem novas alterações por guardar.");}
      }
      return false;
    }
    if(changedDuringSave){
      editorDirty=true;scheduleRecoveryDraft(100);
      toast("A versão actual foi guardada; entretanto, surgiram novas alterações que continuam por guardar.");
    }else{
      editorDirty=false;
      await clearRecoveryDraft(activeAccountId());
      toast(persistence.method==="IndexedDB"?"Projecto guardado na cópia local de recuperação.":uid?"Projecto guardado localmente; sincronização iniciada.":"Projecto guardado.");
    }
  }
  if(uid){
    const syncTask=lastProjectSyncPromise;
    void syncTask.then(ok=>{if(currentUser?.uid!==uid)return;if(!ok)toast("A cópia local está guardada, mas a sincronização na nuvem ficou pendente. Será tentada novamente.");});
  }
  return !changedDuringSave;
}
$("#saveBtn").onclick=()=>{void saveProject();};
window.addEventListener("beforeunload",event=>{
  if(!editorDirty)return;
  // beforeunload cannot await IndexedDB. Try a synchronous localStorage snapshot as well as IDB.
  saveRecoveryDraftSync();
  void saveRecoveryDraftNow();
  event.preventDefault();event.returnValue="";
});
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="hidden"&&editorDirty){saveRecoveryDraftSync();void saveRecoveryDraftNow();}
});
window.addEventListener("pagehide",()=>{
  if(editorDirty){saveRecoveryDraftSync();void saveRecoveryDraftNow();}
});

async function openProject(id){
  const source=projects.find(x=>String(x.id)===String(id)); if(!source) return false;
  resetPreviewHistory();
  if(editorDirty&&String(currentProjectId)!==String(id)){
    if(!confirm("Existem alterações por guardar. Clique em OK para guardar antes de abrir outro projecto; Cancelar mantém o trabalho actual."))return false;
    if(!await saveProject())return false;
  }
  const session=createEditorProjectSession(source,{
    currentProjectId:source.id?String(source.id):undefined,
    activeFileStrategy:"primary",
    dirty:false
  });
  editorProject=session.project;
  currentProjectId=session.currentProjectId;
  activeFileId=session.activeFileId||"";
  selectedFolderId=session.selectedFolderId;
  window.openFileIds=session.openFileIds;
  editorDirty=session.dirty;
  $("#projectName").value=editorProject.name;
  $("#language").value=editorProject.lang||"html";
  showFileInEditor(getFileById(activeFileId));
  updateLines(); renderFileSystem();
  $("#console").textContent=`Projeto “${editorProject.name}” aberto.`;
  fileClipboard=null;
  resetEditorHistory();
  showPage("write");
  return true;
}
async function deleteProject(id){
  const isOpenDirty=String(currentProjectId)===String(id)&&editorDirty;
  const promptText=isOpenDirty?"Este projecto tem alterações por guardar. Apagar irá descartar essas alterações e remover o projecto. Continuar?":"Tem certeza que deseja apagar este projeto?";
  if(!confirm(promptText)) return;
  const uid=currentUser?.uid;
  projects=projects.filter(p=>String(p.id)!==String(id));
  if(uid)updateProjectIdList("luzacode_deleted_project_ids",id,true,uid);
  updateProjectIdList("luzacode_pending_projects",id,false,uid);
  storeProjects();
  if(uid)await deleteProjectFromCloud(id,uid);
  if(String(currentProjectId)===String(id)){
    await clearRecoveryDraft(uid||activeAccountId());
    resetEditor(false);
  }
  renderProjects(); toast("Projeto apagado.");
}
function toggleFavorite(id){
  const p=projects.find(x=>String(x.id)===String(id)); if(!p) return;
  p.favorite=!p.favorite; p.updated=new Date().toISOString();storeProjects();
  if(currentUser){updateProjectIdList("luzacode_pending_projects",id,true,currentUser.uid);void syncProjectToCloud(p);}
  renderProjects();
}
function downloadProject(id){
  openDownloadDialog(id);
}

function projectNodePath(project,node){
  const names=[node.name];
  let parentId=node.parentId||null;
  const seen=new Set();
  while(parentId&&!seen.has(String(parentId))){
    seen.add(String(parentId));
    const folder=(project.folders||[]).find(item=>String(item.id)===String(parentId));
    if(!folder) break;
    names.unshift(folder.name);
    parentId=folder.parentId||null;
  }
  return names.join("/");
}
function openDownloadDialog(id){
  const source=projects.find(x=>String(x.id)===String(id));
  if(!source) return;
  const project=normalizeProject(source);
  const files=project.files.slice().sort((a,b)=>projectNodePath(project,a).localeCompare(projectNodePath(project,b),"pt"));
  const modal=document.createElement("div");
  modal.className="modal download-modal";
  modal.innerHTML=`<div class="modal-box download-box" role="dialog" aria-modal="true" aria-labelledby="downloadTitle">\
    <button class="modal-close" type="button" aria-label="Fechar">×</button>\
    <span class="eyebrow">EXPORTAR PROJETO</span><h2 id="downloadTitle">Escolher ficheiros para baixar</h2>\
    <p class="download-description">Projeto: <strong>${escapeHtml(project.name)}</strong>. Seleccione os ficheiros que pretende exportar.</p>\
    <div class="download-select-all"><label><input type="checkbox" id="downloadSelectAll" checked> Seleccionar todos</label><span>${files.length} ficheiro(s)</span></div>\
    <div class="download-file-list">${files.map(file=>{const path=projectNodePath(project,file);const kb=file.binary?Math.max(1,Math.round(file.content.length*.75/1024)):Math.max(1,Math.round(new Blob([file.content]).size/1024));return `<label class="download-file-option"><input type="checkbox" class="download-file-check" value="${escapeHtml(file.id)}" checked><span class="download-file-icon">${getFileIcon(file)}</span><span class="download-file-meta"><strong>${escapeHtml(path)}</strong><small>${file.binary?"Ficheiro binário":"Ficheiro de texto"} · ${kb} KB</small></span></label>`;}).join("")}</div>\
    <div class="download-actions"><button type="button" class="secondary" id="downloadSelectedBtn">${luzaIcon("download",15)} Baixar</button><button type="button" class="primary" id="downloadZipBtn">${luzaIcon("file-zip",15)} Baixar ZIP</button></div>\
    <p class="download-note">O ZIP mantém a estrutura das pastas. Ao baixar ficheiros separados, o navegador pode pedir permissão para vários downloads.</p>\
  </div>`;
  document.body.appendChild(modal);
  const close=()=>modal.remove();
  modal.querySelector(".modal-close").onclick=close;
  modal.addEventListener("click",e=>{if(e.target===modal)close();});
  const selectAll=modal.querySelector("#downloadSelectAll"),checks=()=>Array.from(modal.querySelectorAll(".download-file-check"));
  selectAll.onchange=()=>checks().forEach(check=>check.checked=selectAll.checked);
  modal.querySelector(".download-file-list").addEventListener("change",()=>{const list=checks();selectAll.checked=list.every(c=>c.checked);selectAll.indeterminate=list.some(c=>c.checked)&&!selectAll.checked;});
  function selectedFiles(){const ids=new Set(checks().filter(c=>c.checked).map(c=>String(c.value)));return files.filter(file=>ids.has(String(file.id)));}
  modal.querySelector("#downloadSelectedBtn").onclick=()=>{
    const chosen=selectedFiles();
    if(!chosen.length){toast("Seleccione pelo menos um ficheiro.");return;}
    chosen.forEach((file,index)=>{
      const path=projectNodePath(project,file);
      const basename=path.replace(/\//g,"__").replace(/[^\p{L}\p{N}._() -]+/gu,"_");
      downloadBlob(fileBytes(file),basename,file.binary?(file.mimeType||"application/octet-stream"):mimeForFile(file.name));
    });
    toast(`${chosen.length} ficheiro(s) enviado(s) para download.`);
    close();
  };
  modal.querySelector("#downloadZipBtn").onclick=async()=>{
    const chosen=selectedFiles();
    if(!chosen.length){toast("Seleccione pelo menos um ficheiro.");return;}
    const btn=modal.querySelector("#downloadZipBtn");btn.disabled=true;btn.textContent="A preparar ZIP…";
    try{
      const zip=buildZip(project,chosen);
      const safe=(project.name||"projeto").replace(/[^\p{L}\p{N}_ -]+/gu,"").trim().replace(/\s+/g,"-")||"projeto";
      downloadBlob(zip,`${safe}.zip`,"application/zip");
      toast(`ZIP com ${chosen.length} ficheiro(s) preparado.`);close();
    }catch(err){console.error("Falha ao criar ZIP:",err);toast(err?.message?`ZIP não criado: ${err.message}`:"Não foi possível criar o ZIP. Tente baixar os ficheiros separados.");btn.disabled=false;btn.innerHTML=luzaIcon("file-zip",15)+" Baixar ZIP";}
  };
}
function mimeForFile(name){
  const ext=getFileExtension(name);const types={html:"text/html",htm:"text/html",css:"text/css",js:"text/javascript",mjs:"text/javascript",json:"application/json",txt:"text/plain",md:"text/markdown",svg:"image/svg+xml",xml:"application/xml",csv:"text/csv",py:"text/x-python",pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",ico:"image/x-icon"};
  return types[ext]||"application/octet-stream";
}
function fileBytes(file){
  if(file.binary) return base64ToBytes(file.content);
  return new TextEncoder().encode(String(file.content??""));
}
function concatBytes(parts){
  const total=parts.reduce((sum,part)=>sum+part.length,0);const result=new Uint8Array(total);let offset=0;
  for(const part of parts){result.set(part,offset);offset+=part.length;}return result;
}
function crc32(bytes){
  let crc=0xffffffff;
  for(let i=0;i<bytes.length;i++){crc^=bytes[i];for(let j=0;j<8;j++)crc=(crc&1)?(crc>>>1)^0xedb88320:crc>>>1;}
  return (crc^0xffffffff)>>>0;
}
function zipDosDate(date=new Date()){
  const year=Math.min(2107,Math.max(1980,date.getFullYear()));
  const time=((date.getHours()&31)<<11)|((date.getMinutes()&63)<<5)|((Math.floor(date.getSeconds()/2))&31);
  const day=((year-1980)<<9)|((date.getMonth()+1)<<5)|date.getDate();
  return {time,date:day};
}
function validateZipSegment(value){
  const name=String(value??"");
  if(!name||name==="."||name==="..")throw new Error("Um ficheiro ou pasta tem um nome de caminho inseguro.");
  if(/[\\\/\u0000-\u001f\u007f:*?"<>|]/.test(name))throw new Error(`O nome “${name}” contém caracteres inválidos para exportação segura.`);
  if(/[. ]$/.test(name)||name.trim()!==name)throw new Error(`O nome “${name}” termina com espaços/pontos ou contém espaços nas extremidades.`);
  if(/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i.test(name))throw new Error(`O nome “${name}” é reservado e não pode ser exportado com segurança.`);
  return name.normalize("NFC");
}
function safeZipPathForFile(project,file){
  const parts=[validateZipSegment(file?.name)];
  const folders=new Map((project.folders||[]).map(folder=>[String(folder.id),folder]));
  const seen=new Set();let parentId=file?.parentId?String(file.parentId):null,guard=0;
  while(parentId){
    if(++guard>256)throw new Error("A estrutura de pastas é demasiado profunda para exportar com segurança.");
    if(seen.has(parentId))throw new Error("Foi detectado um ciclo na estrutura de pastas. Corrija a pasta antes de exportar o ZIP.");
    seen.add(parentId);
    const folder=folders.get(parentId);
    if(!folder)throw new Error("Um ficheiro aponta para uma pasta inexistente; o ZIP não foi criado.");
    parts.unshift(validateZipSegment(folder.name));
    parentId=folder.parentId?String(folder.parentId):null;
  }
  const path=parts.join("/");
  if(path.startsWith("/")||path.startsWith("\\\\")||/^[a-z]:/i.test(path)||path.split("/").some(part=>!part||part==="."||part===".."))throw new Error("Foi detectado um caminho absoluto ou de travessia de pastas. O ZIP não foi criado.");
  return path;
}
function buildZip(project,files){
  if(!Array.isArray(files)||!files.length)throw new Error("Seleccione pelo menos um ficheiro para exportar.");
  if(files.length>0xffff)throw new Error("O ZIP simples suporta no máximo 65 535 ficheiros por arquivo.");
  const encoder=new TextEncoder(),dos=zipDosDate();
  const entries=files.map(file=>{
    const path=safeZipPathForFile(project,file),nameBytes=encoder.encode(path);
    if(nameBytes.length>0xffff)throw new Error("Um caminho de ficheiro é demasiado longo para o formato ZIP.");
    const data=fileBytes(file);
    if(data.length>0xfffffffe)throw new Error(`O ficheiro “${path}” é demasiado grande para o formato ZIP utilizado.`);
    return {path,nameBytes,data,crc:crc32(data)};
  });
  // Impede nomes repetidos (incluindo diferenças apenas de maiúsculas) e conflitos entre um ficheiro e um caminho descendente.
  const pathSet=new Set();
  for(const entry of entries){
    const key=entry.path.normalize("NFC").toLocaleLowerCase("en-US");
    if(pathSet.has(key))throw new Error(`Existem caminhos duplicados no projecto: “${entry.path}”. Renomeie os ficheiros antes de exportar.`);
    pathSet.add(key);
  }
  for(const entry of entries){
    const segments=entry.path.split("/");
    for(let i=1;i<segments.length;i++){
      const prefix=segments.slice(0,i).join("/").normalize("NFC").toLocaleLowerCase("en-US");
      if(pathSet.has(prefix))throw new Error(`O caminho “${segments.slice(0,i).join("/")}” já é um ficheiro e não pode conter subpastas.`);
    }
  }
  let localTotal=0,centralTotal=0;
  for(const entry of entries){
    localTotal+=30+entry.nameBytes.length+entry.data.length;
    centralTotal+=46+entry.nameBytes.length;
    if(localTotal>0xffffffff||centralTotal>0xffffffff)throw new Error("O projecto excede os limites do formato ZIP utilizado. Exporte menos ficheiros ou reduza o tamanho dos recursos.");
  }
  if(localTotal+centralTotal+22>0xffffffff)throw new Error("O ZIP resultante excederia o limite suportado. Exporte menos ficheiros ou reduza o tamanho dos recursos.");
  const localParts=[],centralParts=[];let offset=0;
  for(const entry of entries){
    const {nameBytes,data,crc}=entry;
    const local=new Uint8Array(30+nameBytes.length),lv=new DataView(local.buffer);
    lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0x0800,true);lv.setUint16(8,0,true);lv.setUint16(10,dos.time,true);lv.setUint16(12,dos.date,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,nameBytes.length,true);lv.setUint16(28,0,true);local.set(nameBytes,30);
    localParts.push(local,data);
    const central=new Uint8Array(46+nameBytes.length),cv=new DataView(central.buffer);
    cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(10,0,true);cv.setUint16(12,dos.time,true);cv.setUint16(14,dos.date,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,nameBytes.length,true);cv.setUint16(30,0,true);cv.setUint16(32,0,true);cv.setUint16(34,0,true);cv.setUint16(36,0,true);cv.setUint32(38,0,true);cv.setUint32(42,offset,true);central.set(nameBytes,46);centralParts.push(central);
    offset+=local.length+data.length;
  }
  const centralBytes=concatBytes(centralParts),localBytes=concatBytes(localParts),end=new Uint8Array(22),ev=new DataView(end.buffer);
  ev.setUint32(0,0x06054b50,true);ev.setUint16(4,0,true);ev.setUint16(6,0,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);ev.setUint32(12,centralBytes.length,true);ev.setUint32(16,localBytes.length,true);ev.setUint16(20,0,true);
  return new Blob([localBytes,centralBytes,end],{type:"application/zip"});
}
function downloadBlob(content,name,type){
  const blob=content instanceof Blob?content:new Blob([content],{type:type||"application/octet-stream"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.style.display="none";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}

function projectCard(p){
  return `<article class="project-card">
    <div class="project-icon">${luzaIcon("code",24)}</div>
    <div class="project-info"><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.framework||"HTML + CSS + JavaScript")} · ${escapeHtml(({website:"Website",webapp:"Aplicação web",mobile:"Aplicação móvel",game2d:"Jogo 2D",game3d:"Jogo 3D"})[p.projectType]||"Projecto")} · ${formatDate(p.updated)}</p></div>
    <div class="project-actions">
      <button type="button" onclick="openProject('${p.id}')" aria-label="Abrir projecto">${luzaIcon("external-link",15)} Abrir</button>
      <button type="button" onclick="downloadProject('${p.id}')" aria-label="Baixar projecto">${luzaIcon("download",15)} Baixar</button>
      <button type="button" onclick="toggleFavorite('${p.id}')" aria-label="${p.favorite?"Remover dos favoritos":"Adicionar aos favoritos"}">${luzaIcon("star",15,p.favorite?"is-favorite":"")}</button>
      <button type="button" class="danger" onclick="deleteProject('${p.id}')" aria-label="Apagar projecto">${luzaIcon("trash-2",15)} Apagar</button>
    </div>
  </article>`;
}
function renderProjects(){
  const html=projects.length?projects.map(projectCard).join(""):`<div class="empty"><strong>Ainda não tem projetos.</strong><span>Clique em “+ Criar projeto” para começar.</span></div>`;
  // A lista principal foi migrada para React na Fase 3. O #projectsGrid antigo
  // já não existe; durante o arranque inicial o renderizador legado ainda pode
  // ser chamado antes de a versão com eventos React ser instalada mais abaixo.
  const projectsGrid=$("#projectsGrid");
  if(projectsGrid)projectsGrid.innerHTML=html;
  const editGrid=$("#editProjects");
  if(editGrid)editGrid.innerHTML=html;
  const fav=projects.filter(p=>p.favorite);
  const favoritesGrid=$("#favoritesGrid");
  if(favoritesGrid)favoritesGrid.innerHTML=fav.length?fav.map(projectCard).join(""):`<div class="empty"><strong>Nenhum favorito.</strong><span>Marque um projecto como favorito para o encontrar aqui.</span></div>`;
  // React lê o snapshot inicial ao montar e actualiza-se através deste evento.
  window.dispatchEvent(new CustomEvent("luzacode:projects-updated"));
}
function formatDate(d){return new Date(d).toLocaleDateString("pt-PT",{day:"2-digit",month:"2-digit",year:"numeric"});}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;",'\'':"&#039;"}[c]));}

function renderManual(){
  const filter=$("#manualFilter").value;
  const groups=manual.filter(m=>filter==="all"||m.id===filter);
  if(!groups.some(g=>g.id===manualLanguage)) manualLanguage=groups[0]?.id||"html";
  const shortcutsNav=`<button type="button" class="${manualShortcutsActive?"active":""}" onclick="selectShortcutManual()"><strong>Manual de atalhos do LUZACODE</strong><small>15 atalhos • V1</small></button>`;
  const languageNav=groups.map(g=>`<button type="button" class="${!manualShortcutsActive&&g.id===manualLanguage?"active":""}" onclick="selectManualLanguage('${g.id}')"><strong>${g.name}</strong><small>${g.items.length} temas</small></button>`).join("");
  $("#manualNav").innerHTML=shortcutsNav+languageNav;
  if(manualShortcutsActive){renderShortcutManual();return;}
  const g=manual.find(x=>x.id===manualLanguage)||groups[0];
  if(!g){$("#manualContent").innerHTML="";return;}
  if(g.id==="python") {
    const intro=`<div class="manual-intro"><div class="manual-intro-top"><button class="manual-expand-btn" id="manualExpandBtn" onclick="toggleManualExpanded()" title="Expandir manual">${luzaIcon("maximize",15)} <span>Expandir</span></button></div><span class="language-badge">${g.name}</span><h2>${g.name}</h2><p>${g.intro}</p></div>`;
    const legacy=intro+g.items.map((it,i)=>`<article class="topic-card" data-manual-search-id="${g.id}-${i}"><div><span class="topic-number">${i+1}</span><div><h3>${it[0]}</h3><p><strong>O que é?</strong> ${it[1]}</p></div></div><pre>${escapeHtml(it[2])}</pre><div class="why"><strong>Para que serve?</strong> ${it[3]}</div><button onclick="useExample(${JSON.stringify(it[2]).replace(/</g,"&lt;")},'${g.id}')">Usar no editor ${luzaIcon("arrow-right",14)}</button></article>`).join("");
    $("#manualContent").innerHTML=legacy;
    return;
  }
  const sections=[];
  g.items.forEach((it,i)=>{
    const levelName=it.level===1?"Nível 1 — Fundamentos":it.level===2?"Nível 2 — Construindo páginas":it.level===3?"Nível 3 — Avançado":"Nível 4 — Profissional";
    if(!sections.length || sections[sections.length-1].level!==it.level) sections.push({level:it.level,name:levelName,items:[]});
    sections[sections.length-1].items.push({it,index:i});
  });
  const intro=`<div class="manual-intro"><div class="manual-intro-top"><button class="manual-expand-btn" id="manualExpandBtn" onclick="toggleManualExpanded()" title="Expandir manual">${luzaIcon("maximize",15)} <span>Expandir</span></button></div><span class="language-badge">${g.name}</span><h2>${g.name}</h2><p>${g.intro}</p><div class="manual-summary"><span>${g.items.length} temas</span><span>4 níveis</span><span>Explicação + exemplo + resultado</span></div></div>`;
  const cards=sections.map(section=>`<section class="manual-section"><div class="manual-section-head"><span>NÍVEL ${section.level}</span><h3>${section.name.replace(/^Nível [1-4] — /,'')}</h3><small>${section.items.length} temas</small></div>${section.items.map(({it,index})=>`<article class="topic-card" data-manual-search-id="${g.id}-${index}"><div class="topic-head"><span class="topic-number">${index+1}</span><div><h3>${escapeHtml(it.title)}</h3><div class="topic-level">${section.name}</div></div></div><div class="manual-block"><strong>O que é?</strong><p>${escapeHtml(it.what)}</p></div><div class="manual-block"><strong>Para que serve?</strong><p>${escapeHtml(it.serve)}</p></div><div class="manual-block"><strong>Como escrever?</strong><p>${escapeHtml(it.how)}</p></div><div class="manual-example-label">Exemplo</div><pre>${escapeHtml(it.example)}</pre><div class="why"><strong>Por que usar?</strong> ${escapeHtml(it.why)}</div><div class="manual-result"><strong>Resultado:</strong> ${escapeHtml(it.result)}</div><button class="manual-use-example" onclick="useExample(${JSON.stringify(it.example).replace(/</g,"&lt;")},'${g.id}')">Usar no editor ${luzaIcon("arrow-right",14)}</button></article>`).join("")}</section>`).join("");
  $("#manualContent").innerHTML=intro+cards;
  const sectionNav=$("#manualContent .manual-intro");
  if(sectionNav) sectionNav.scrollIntoView({block:"start",behavior:"smooth"});
}
function renderShortcutManual(){
  const shortcuts=[
    ["Ctrl + C","Copiar texto ou ficheiro","No editor, copia o texto seleccionado. Na árvore de ficheiros, copia o ficheiro seleccionado para poderes colá-lo como cópia noutra pasta."],
    ["Ctrl + V","Colar ou colocar ficheiro","No editor, cola texto da área de transferência. Depois de copiares um ficheiro, cria uma cópia na pasta seleccionada; depois de cortares um ficheiro, move-o para a pasta seleccionada. Se nenhuma pasta estiver seleccionada, usa a raiz do projecto."],
    ["Ctrl + X","Cortar texto ou ficheiro","No editor, corta o texto seleccionado. Na árvore de ficheiros, marca o ficheiro seleccionado para ser movido; depois escolhe a pasta de destino e prime Ctrl + V."],
    ["Ctrl + Z","Desfazer","Reverte a última alteração de código ou operação suportada no projecto, como mover um ficheiro."],
    ["Ctrl + Y","Refazer","Repõe uma alteração que acabou de ser desfeita, quando ela estiver disponível no histórico."],
    ["Ctrl + Shift + S","Guardar projecto","Guarda o projecto actual no LUZACODE."],
    ["Ctrl + Shift + K","Duplicar","No editor, duplica o texto seleccionado ou a linha actual. Na árvore de ficheiros, cria uma cópia do ficheiro seleccionado."],
    ["Ctrl + A","Seleccionar todo o código","Com o editor de código activo, selecciona todo o código do ficheiro actual."],
    ["Ctrl + Shift + G","Nova pasta","Cria uma pasta na localização seleccionada no explorador de ficheiros; se não houver pasta seleccionada, cria-a na raiz."],
    ["Ctrl + Shift + E","Novo ficheiro","Cria um novo ficheiro na pasta seleccionada; se não houver pasta seleccionada, cria-o na raiz."],
    ["Ctrl + Shift + L","Limpar código","Pede confirmação antes de apagar o código do ficheiro actualmente aberto. Se confirmares, podes tentar recuperar a alteração com Ctrl + Z."],
    ["Alt + Shift + F","Formatar código","Organiza a formatação básica do código do ficheiro actual. O resultado depende do tipo de ficheiro."],
    ["Ctrl + M","Números de linhas","Mostra ou oculta os números das linhas no editor."],
    ["Ctrl + Enter","Executar resultado","Executa ou actualiza a pré-visualização do projecto."],
    ["Ctrl + B","Barra lateral","Oculta a barra lateral se estiver visível e volta a mostrá-la se estiver oculta."]
  ];
  const rows=shortcuts.map(([key,action,description])=>`<tr><td><kbd class="shortcut-key">${escapeHtml(key)}</kbd></td><td><strong>${escapeHtml(action)}</strong></td><td>${escapeHtml(description)}</td></tr>`).join("");
  $("#manualContent").innerHTML=`
    <div class="manual-intro">
      <div class="manual-intro-top"><button class="manual-expand-btn" id="manualExpandBtn" onclick="toggleManualExpanded()" title="Expandir manual">${luzaIcon("maximize",15)} <span>Expandir</span></button></div>
      <span class="language-badge">GUIA DA V1</span>
      <h2>Manual de atalhos do LUZACODE</h2>
      <p>Este manual explica os atalhos de teclado disponíveis na Versão 1 e mostra quando cada um deve ser utilizado.</p>
      <div class="manual-summary"><span>15 atalhos</span><span>Editor + ficheiros</span><span>LUZACODE V1</span></div>
    </div>
    <article class="topic-card shortcut-manual-help">
      <h3>Como usar os atalhos</h3>
      <p>Prima as teclas indicadas ao mesmo tempo. Por exemplo, em <kbd class="shortcut-key">Ctrl + Shift + S</kbd>, mantenha Ctrl e Shift premidas e depois prima S.</p>
      <p>Alguns atalhos dependem do local activo: no editor, copiar e cortar trabalham com texto seleccionado; na árvore de ficheiros, trabalham com o ficheiro seleccionado. Para mover um ficheiro, seleccione-o, prima <kbd class="shortcut-key">Ctrl + X</kbd>, clique na pasta de destino e prima <kbd class="shortcut-key">Ctrl + V</kbd>. Também pode arrastar o ficheiro para cima da pasta.</p>
      <p>Quando criar uma pasta ou um ficheiro, o LUZACODE usa a pasta seleccionada como destino. Se nenhuma pasta estiver seleccionada, cria o item na raiz do projecto.</p>
    </article>
    <div class="shortcut-manual-table-wrap"><table class="shortcut-manual-table"><thead><tr><th>Atalho</th><th>Função</th><th>Como funciona</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function selectShortcutManual(){manualShortcutsActive=true;renderManual();}
function toggleManualExpanded(){
  const page=$("#manual");
  if(!page) return;
  const expanded=page.classList.toggle("manual-expanded");
  document.body.classList.toggle("manual-open",expanded);
  const btn=$("#manualExpandBtn");
  if(btn){btn.title=expanded?"Sair da expansão":"Expandir manual";btn.innerHTML=expanded?luzaIcon("arrow-left",15)+" <span>Voltar</span>":luzaIcon("maximize",15)+" <span>Expandir</span>";}
  if(expanded) window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#manual")?.classList.contains("manual-expanded")) toggleManualExpanded();});
function selectManualLanguage(id){manualShortcutsActive=false;manualLanguage=id;renderManual();}
$("#manualFilter").onchange=()=>{manualShortcutsActive=false;renderManual();};
function learningExampleConfig(lang){
  const key=String(lang||"html").toLowerCase();
  const map={
    html:{name:"index.html",language:"html"},
    css:{name:"style.css",language:"html"},
    javascript:{name:"script.js",language:"javascript"},
    js:{name:"script.js",language:"javascript"},
    typescript:{name:"index.ts",language:"javascript"},
    ts:{name:"index.ts",language:"javascript"},
    react:{name:"App.tsx",language:"javascript"},
    nextjs:{name:"page.tsx",language:"javascript"},
    tsx:{name:"App.tsx",language:"javascript"},
    jsx:{name:"App.jsx",language:"javascript"},
    python:{name:"main.py",language:"python"},
    sql:{name:"schema.sql",language:"html"},
    json:{name:"data.json",language:"html"},
    vue:{name:"App.vue",language:"javascript"},
    svelte:{name:"App.svelte",language:"javascript"},
    tailwind:{name:"index.html",language:"html"},
    vite:{name:"main.js",language:"javascript"},
    node:{name:"server.js",language:"javascript"},
    threejs:{name:"main.js",language:"javascript"},
    phaser:{name:"game.js",language:"javascript"},
    chartjs:{name:"charts.js",language:"javascript"},
    gsap:{name:"animations.js",language:"javascript"},
    supabase:{name:"supabase.ts",language:"javascript"},
    firebase:{name:"firebase.js",language:"javascript"},
    neon:{name:"schema.sql",language:"html"},
    mongodb:{name:"queries.js",language:"javascript"}
  };
  return map[key]||map.html;
}
function useExample(code,lang){
  const config=learningExampleConfig(lang);
  editorProject=makeDefaultProject();
  currentProjectId=null;
  const labels={
    html:"HTML",css:"CSS",javascript:"JavaScript",js:"JavaScript",
    typescript:"TypeScript",ts:"TypeScript",react:"React",nextjs:"Next.js",
    tsx:"TypeScript + React",jsx:"React",python:"Python",sql:"SQL",json:"JSON",
    vue:"Vue.js",svelte:"Svelte",tailwind:"Tailwind CSS",vite:"Vite",
    node:"Node.js",threejs:"Three.js",phaser:"Phaser",chartjs:"Chart.js",
    gsap:"GSAP",supabase:"Supabase",firebase:"Firebase",neon:"Neon",mongodb:"MongoDB"
  };
  editorProject.name="Aprendizagem - "+(labels[String(lang||"html").toLowerCase()]||"Exemplo");
  editorProject.lang=config.language;
  const target=editorProject.files[0];
  target.name=config.name;
  target.parentId=null;
  target.content=String(code||"");
  target.binary=false;
  delete target.mimeType;
  editorProject.files=editorProject.files.filter(file=>String(file.id)===String(target.id));
  activeFileId=String(target.id);
  selectedFolderId=null;
  expandedFolderIds.clear();
  window.openFileIds=[activeFileId];
  editorDirty=true;
  editorRevision++;
  $("#projectName").value=editorProject.name;
  $("#language").value=editorProject.lang;
  $("#codeEditor").readOnly=false;
  $("#codeEditor").setAttribute("aria-label","Editor de código — "+config.name);
  $("#codeEditor").value=target.content;
  window.LuzaCodeEditor?.setLanguageForFile(config.name,editorProject.lang);
  updateLines();
  renderFileSystem();
  resetEditorHistory();
  showPage("write");
  scheduleRecoveryDraft(150);
  toast("Exemplo colocado no Editor como "+config.name+". Guarda uma cópia para continuares o projecto.");
}
function courseLevel(done){
  if(done>=18) return {name:"Concluído",className:"completed",start:18,end:18};
  if(done>=12) return {name:"Avançado",className:"hard",start:12,end:18};
  if(done>=6) return {name:"Intermédio",className:"medium",start:6,end:12};
  return {name:"Iniciante",className:"easy",start:0,end:6};
}
function renderCourses(){
  $("#coursesGrid").innerHTML=courses.map(c=>{
    const done=Math.min(18,courseProgress[c.id]||0), level=courseLevel(done);
    const inLevel=Math.max(0,done-level.start), pct=done>=18?100:Math.round(inLevel/6*100);
    return `<article class="learning-card course-card" data-course-id="${escapeHtml(c.id)}"><div class="learning-top"><span class="level ${level.className}">${level.name}</span><span>18 exercícios</span></div><h3>${c.title}</h3><p>${c.desc}</p><div class="course-level-note">${done>=18?"Curso concluído":"Nível atual: "+level.name}</div><div class="progress"><i style="width:${pct}%"></i></div><small>${done>=18?"18/18 exercícios concluídos":`${inLevel}/6 neste nível • ${done}/18 no total`}</small><button class="primary" onclick="openCourse('${c.id}')">${done?"Continuar curso":"Começar curso"} →</button></article>`;
  }).join("");
  renderAchievements();
}
function openCourse(id){
  const c=courses.find(x=>x.id===id), info=courseLevels[id]; if(!c||!info) return;
  const done=Math.min(18,courseProgress[id]||0), level=courseLevel(done);
  const next=done<18?done:0;
  const exercise=done<18?courseExercises[id][done]:null;
  const modal=document.createElement("div"); modal.className="modal course-modal";
  modal.innerHTML=`<div class="modal-box course-box"><button class="modal-close" onclick="this.closest('.modal').remove()">×</button><span class="eyebrow">${level.name.toUpperCase()}</span><h2>${info.title}</h2><p>${info.desc}</p><div class="lesson-guide"><h3>Aprenda antes de praticar</h3><p><strong>O que é?</strong> ${info.topics[done%6][1]}</p><p><strong>Para que serve?</strong> ${id==='html'?"Para estruturar o conteúdo.":id==='css'?"Para definir a aparência e o layout.":"Para criar lógica e interatividade."}</p><p><strong>Como escrever?</strong> Veja o exemplo e observe a relação entre os elementos e os comandos.</p><pre>${escapeHtml(info.topics[done%6][2])}</pre><p><strong>Resultado:</strong> o código deve produzir exatamente a estrutura ou comportamento que o exercício pede.</p></div>${exercise?`<div class="exercise-box"><span class="level ${level.className}">${exercise[0]}</span><h3>Exercício ${done+1} de 18</h3><p>${exercise[1]}</p><ol><li>Leia o objetivo com atenção.</li><li>Abra o editor e escreva o código sozinho.</li><li>Execute e corrija os erros.</li><li>Quando terminar, volte aqui e marque como concluído.</li></ol><button class="primary" onclick="completeCourseStep('${id}',${next+1});this.closest('.modal').remove()">${luzaIcon("check",15)} Marcar exercício como concluído</button></div>`:`<div class="completed-course"><strong>${luzaIcon("award",22)} Parabéns!</strong><p>Você concluiu os 18 exercícios de ${info.title}.</p></div>`}</div>`;
  document.body.appendChild(modal);
}
function completeCourseStep(id,next){
  const total=18; next=Math.max(0,Math.min(total,next));
  courseProgress[id]=next; storeCourseProgress(); renderCourses(); toast(next>=total?"Curso concluído!":next%6===0?"Nível concluído! Avançou para o próximo nível.":"Exercício concluído!");
}
function resetCourses(){
  if(!confirm("Reiniciar todos os cursos? O progresso dos 3 cursos será apagado.")) return;
  courseProgress={}; storeCourseProgress(); if(currentUser) courses.forEach(c=>syncCourseToCloud(c.id)); renderCourses(); toast("Cursos reiniciados.");
}
$("#resetCoursesBtn").onclick=resetCourses;
function renderAchievements(){
  const total=Object.values(courseProgress).reduce((a,b)=>a+Math.min(18,b||0),0), finished=courses.filter(c=>(courseProgress[c.id]||0)>=18).length;
  const items=[
    ["Primeiro passo",total>=1,"Conclua o primeiro exercício."],["6 exercícios",total>=6,"Conclua 6 exercícios."],["Primeiro nível",Object.values(courseProgress).some(v=>v>=6),"Chegue ao nível Intermédio em qualquer curso."],["Avançado",Object.values(courseProgress).some(v=>v>=12),"Chegue ao nível Avançado em qualquer curso."],["Curso concluído",finished>=1,"Conclua um curso inteiro."],["Mestre LUZACODE",finished===3,"Conclua os 3 cursos da V1."]
  ];
  $("#achievementsGrid").innerHTML=items.map(a=>`<article class="achievement ${a[1]?"unlocked":"locked"}"><div class="achievement-icon">${a[1]?luzaIcon("trophy",24):luzaIcon("lock",24)}</div><div><h3>${a[0]}</h3><p>${a[2]}</p></div></article>`).join("");
}

function renderChallenges(){
  const order=["Fácil","Médio","Difícil"];
  const grouped=order.map(level=>({level,items:challenges.filter(c=>c.level===level)}));
  $("#challengesGrid").innerHTML=grouped.map(g=>`<div class="challenge-group"><div class="challenge-group-title"><h2>${g.level}</h2><span>${g.items.length} desafios</span></div><div class="learning-grid">${g.items.map(c=>`<article class="learning-card challenge-card" data-challenge-id="${c.id}"><div class="learning-top"><span class="level ${c.className}">${c.level}</span><span>${c.lang}</span></div><h3>${c.title}</h3><p>${c.goal}</p><details class="challenge-details"><summary>Ver instruções</summary><ol>${c.steps.map(x=>`<li>${x}</li>`).join("")}</ol><div class="tip"><strong>Dica:</strong> ${c.tip}</div></details><button class="primary" onclick="startChallenge(${c.id})">${completedChallenges.includes(c.id)?"Refazer desafio":"Começar desafio"} →</button></article>`).join("")}</div></div>`).join("");
  renderDailyChallenge();
}
function renderDailyChallenge(){
  const day=Math.floor(Date.now()/86400000), c=challenges[day%challenges.length], done=completedChallenges.includes(c.id);
  $("#dailyChallenge").innerHTML=`<div><span class="eyebrow">DESAFIO DO DIA</span><h2>${c.title}</h2><p>${c.goal}</p></div><button class="primary" onclick="startChallenge(${c.id})">${done?"Refazer":"Começar"} →</button>`;
}

function startChallenge(id){
  const c=challenges.find(x=>x.id===id);
  if(!c) return;
  editorProject=makeDefaultProject();
  currentProjectId=null;
  editorProject.name="Desafio - "+c.title;
  editorProject.lang=c.lang.includes("JavaScript")?"javascript":"html";
  const target=editorProject.files.find(file=>getFileExtension(file.name)===(editorProject.lang==="javascript"?"js":"html"))||editorProject.files[0];
  target.content=`<!-- ${c.title} -->\n<!-- ${c.goal} -->\n\n`;
  activeFileId=String(target.id);
  selectedFolderId=null;
  window.openFileIds=[activeFileId];
  editorDirty=true;
  $("#projectName").value=editorProject.name;
  $("#language").value=editorProject.lang;
  $("#codeEditor").readOnly=false;$("#codeEditor").setAttribute("aria-label","Editor de código");
  $("#codeEditor").value=target.content;
  updateLines(); renderFileSystem(); $("#console").textContent="Desafio iniciado. Tente resolver sem copiar a solução.";
  activeChallengeId=id;
  showPage("write");
  scheduleRecoveryDraft(150);
  toast("Desafio iniciado.");
}

function setupResize(){
  const handle=$("#resizeHandle"),workspace=$("#workspace"),codePanel=$("#codePanel"),resultPanel=$("#resultPanel");
  if(!handle||!workspace||!codePanel||!resultPanel)return;
  let dragging=false,resizeMode="horizontal",startX=0,startY=0,startCodeWidth=0,startCodeHeight=0;
  const mobile=()=>window.matchMedia("(max-width: 760px)").matches;
  handle.addEventListener("pointerdown",e=>{
    if(codePanel.classList.contains("fullscreen")||resultPanel.classList.contains("result-fullscreen"))return;
    resizeMode=mobile()?"vertical":"horizontal";
    e.preventDefault();dragging=true;startX=e.clientX;startY=e.clientY;
    startCodeWidth=codePanel.getBoundingClientRect().width;startCodeHeight=codePanel.getBoundingClientRect().height;
    handle.setPointerCapture?.(e.pointerId);document.body.classList.add("is-resizing-panels");
  });
  handle.addEventListener("pointermove",e=>{
    if(!dragging)return;
    if(resizeMode==="vertical"){
      const maxHeight=Math.max(300,Math.min(window.innerHeight*1.35,1400));
      const height=Math.max(260,Math.min(maxHeight,startCodeHeight+(e.clientY-startY)));
      codePanel.style.height=height+"px";codePanel.style.flex="0 0 auto";return;
    }
    const filesPanel=$("#projectFilesPanel");
    const available=workspace.clientWidth-(filesPanel?.getBoundingClientRect().width||0)-handle.getBoundingClientRect().width;
    const min=Math.min(230,Math.max(150,available/3));if(available<=min*2)return;
    const width=Math.max(min,Math.min(available-min,startCodeWidth+(e.clientX-startX)));
    codePanel.style.flex=`0 0 ${width}px`;codePanel.style.width=`${width}px`;resultPanel.style.flex="1 1 0";resultPanel.style.width="auto";
  });
  const stop=()=>{dragging=false;document.body.classList.remove("is-resizing-panels");};
  handle.addEventListener("pointerup",stop);handle.addEventListener("pointercancel",stop);window.addEventListener("blur",stop);
  window.addEventListener("resize",()=>{
    if(mobile()){
      codePanel.style.flex="";codePanel.style.width="";resultPanel.style.flex="";resultPanel.style.width="";
      if(codePanel.style.height){const maxHeight=Math.max(300,Math.min(window.innerHeight*1.35,1400));const current=parseFloat(codePanel.style.height)||startCodeHeight;codePanel.style.height=Math.max(260,Math.min(maxHeight,current))+"px";}
    }else{
      codePanel.style.flex="";codePanel.style.width="";resultPanel.style.flex="";resultPanel.style.width="";codePanel.style.height="";resultPanel.style.height="";
    }
  });
}
setupResize();

function setupSidebarControls(){
  const sidebar=$("#sidebar"),main=$(".main"),handle=$("#sidebarResizeHandle"),hide=$("#hideSidebarBtn"),show=$("#showSidebarBtn"),menu=$("#menuBtn");
  if(!sidebar||!main||!handle||!hide||!show||!menu)return;
  const savedWidth=parseInt(localStorage.getItem("luzacode_sidebar_width")||"255",10);
  const applyWidth=value=>{
    const width=Math.max(190,Math.min(420,Math.round(value)));
    document.documentElement.style.setProperty("--sidebar-width",`${width}px`);
    localStorage.setItem("luzacode_sidebar_width",String(width));
  };
  applyWidth(Number.isFinite(savedWidth)?savedWidth:255);
  if(localStorage.getItem("luzacode_sidebar_hidden")==="1")document.body.classList.add("sidebar-collapsed");
  const applyHidden=hidden=>{
    document.body.classList.toggle("sidebar-collapsed",hidden);
    localStorage.setItem("luzacode_sidebar_hidden",hidden?"1":"0");
    menu.setAttribute("aria-label",hidden?"Mostrar barra lateral":"Abrir menu");
    menu.title=hidden?"Mostrar barra lateral":"Menu";
    hide.setAttribute("aria-hidden",hidden?"true":"false");
    show.setAttribute("aria-expanded",hidden?"false":"true");
  };
  applyHidden(document.body.classList.contains("sidebar-collapsed"));
  hide.onclick=()=>{applyHidden(true);sidebar.classList.remove("open");};
  show.onclick=()=>{applyHidden(false);if(window.innerWidth<=760)sidebar.classList.add("open");};
  menu.onclick=()=>{
    if(window.innerWidth<=760){
      if(document.body.classList.contains("sidebar-collapsed"))applyHidden(false);
      sidebar.classList.toggle("open");
    }else if(document.body.classList.contains("sidebar-collapsed")){applyHidden(false);}
  };
  let resizing=false,startX=0,startWidth=255;
  handle.addEventListener("pointerdown",e=>{
    if(window.innerWidth<=760||document.body.classList.contains("sidebar-collapsed"))return;
    resizing=true;startX=e.clientX;startWidth=sidebar.getBoundingClientRect().width;e.preventDefault();handle.setPointerCapture?.(e.pointerId);document.body.classList.add("is-resizing-sidebar");
  });
  handle.addEventListener("pointermove",e=>{if(resizing)applyWidth(startWidth+(e.clientX-startX));});
  const stop=()=>{resizing=false;document.body.classList.remove("is-resizing-sidebar");};
  handle.addEventListener("pointerup",stop);handle.addEventListener("pointercancel",stop);window.addEventListener("blur",stop);
}
setupSidebarControls();
function closeProfileMenu(){
  const menu=$("#profileMenu"),trigger=$("#profileMenuBtn");
  if(menu)menu.hidden=true;
  if(trigger)trigger.setAttribute("aria-expanded","false");
}
function setTheme(isDark,persist=true){
  document.body.classList.toggle("dark",!!isDark);
  if(persist)localStorage.setItem("luzacode_dark",isDark?"1":"0");
  const nextLabel=isDark?"Ativar tema claro":"Ativar tema escuro";
  document.querySelectorAll("[data-theme-toggle]").forEach(button=>{
    const textTarget=button.querySelector(".theme-setting-action")||button.lastElementChild;
    if(textTarget)textTarget.textContent=nextLabel;
  });
  const themeAction=$("#themeSettingAction");
  if(themeAction)themeAction.textContent=nextLabel;
}
document.querySelectorAll("[data-theme-toggle]").forEach(button=>{
  button.addEventListener("click",()=>setTheme(!document.body.classList.contains("dark")));
});
setTheme(localStorage.getItem("luzacode_dark")==="1",false);

const profileMenuBtn=$("#profileMenuBtn");
const profileMenu=$("#profileMenu");
profileMenuBtn?.addEventListener("click",event=>{
  event.stopPropagation();
  const opening=profileMenu.hidden;
  profileMenu.hidden=!opening;
  profileMenuBtn.setAttribute("aria-expanded",opening?"true":"false");
});
profileMenu?.addEventListener("click",event=>event.stopPropagation());
document.addEventListener("click",event=>{
  if(!event.target.closest(".profile-menu-wrap"))closeProfileMenu();
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")closeProfileMenu();
});

// Pesquisa global: normaliza acentos, pesquisa títulos e descrições e permite abrir o resultado exacto.
const globalSearchInput=$("#globalSearch");
const globalSearchResults=$("#globalSearchResults");
let globalSearchItems=[];
let globalSearchActiveIndex=-1;
function normalizeSearchText(value){
  return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-PT").replace(/\s+/g," ").trim();
}
function searchValues(value){
  if(value===null||value===undefined)return [];
  if(typeof value==="string"||typeof value==="number")return [String(value)];
  if(Array.isArray(value))return value.flatMap(searchValues);
  if(typeof value==="object")return Object.entries(value).filter(([key])=>key!=="id").flatMap(([,item])=>searchValues(item));
  return [];
}
function buildGlobalSearchIndex(){
  const entries=[];
  [
    {kind:"page",id:"home",title:"Dashboard",subtitle:"Painel principal do LUZACODE",keywords:"dashboard painel principal inicio pagina inicial começar"},
    {kind:"page",id:"write",title:"Editor",subtitle:"Código e pré-visualização",keywords:"programar editor escrever executar resultado"},
    {kind:"page",id:"edit",title:"Editar código",subtitle:"Projectos e ficheiros",keywords:"editar código ficheiros projectos"},
    {kind:"shortcuts",id:"manual-shortcuts",title:"Manual de atalhos do LUZACODE",subtitle:"Manual · Atalhos de teclado",keywords:"atalhos teclado ctrl shift teclas"},
    {kind:"page",id:"manual",title:"Manual",subtitle:"HTML, CSS, JavaScript e Python",keywords:"manual linguagens aprender explicações exemplos"},
    {kind:"page",id:"ai",title:"LUZA CODE AI",subtitle:"Assistente de desenvolvimento em preparação",keywords:"inteligência artificial assistente IA ajuda código"},
    {kind:"page",id:"settings",title:"Perfil e definições",subtitle:"Conta e preferências",keywords:"perfil conta definições configurações tema aparência"},
    {kind:"page",id:"courses",title:"Cursos",subtitle:"Cursos e exercícios",keywords:"curso aprender exercícios progresso"},
    {kind:"page",id:"challenges",title:"Desafios",subtitle:"Prática de programação",keywords:"desafio praticar exercícios código"},
    {kind:"page",id:"projects",title:"Meus projectos",subtitle:"Projectos guardados",keywords:"projetos projectos guardar abrir ficheiros"},
    {kind:"page",id:"favorites",title:"Favoritos",subtitle:"Projectos favoritos",keywords:"favoritos favoritos marcados"}
  ].forEach(page=>entries.push({...page,description:"",searchText:normalizeSearchText([page.title,page.subtitle,page.keywords].join(" "))}));
  manual.forEach(group=>{
    (group.items||[]).forEach((item,index)=>{
      const title=String(item?.title||(Array.isArray(item)?item[0]:`Tema ${index+1}`)||`Tema ${index+1}`);
      const values=searchValues(item).concat(group.name||"",group.intro||"");
      entries.push({kind:"manual",id:`${group.id}-${index}`,groupId:String(group.id),itemIndex:index,title,subtitle:`Manual · ${group.name}`,description:String(item?.what||(Array.isArray(item)?item[1]:"")||""),searchText:normalizeSearchText([title,...values].join(" "))});
    });
  });
  courses.forEach(course=>{
    const details=courseLevels[course.id]||{};
    entries.push({kind:"course",id:String(course.id),title:course.title,subtitle:"Curso de programação",description:course.desc||"",searchText:normalizeSearchText([course.title,course.desc,...(details.topics||[]),...(course.steps||[])].join(" "))});
  });
  challenges.forEach(challenge=>{
    entries.push({kind:"challenge",id:String(challenge.id),title:challenge.title,subtitle:`Desafio · ${challenge.lang} · ${challenge.level}`,description:challenge.goal||"",searchText:normalizeSearchText(searchValues(challenge).join(" "))});
  });
  (projects||[]).forEach(project=>{
    const projectId=String(project.id);
    const projectName=String(project.name||"Projecto sem nome");
    entries.push({kind:"project",id:projectId,projectId,title:projectName,subtitle:"Projecto guardado",description:project.lang||"",searchText:normalizeSearchText([projectName,project.lang,...(project.files||[]).map(file=>file.name),...(project.folders||[]).map(folder=>folder.name)].join(" "))});
    (project.files||[]).forEach(file=>{
      const path=typeof projectNodePath==="function"?projectNodePath(project,file):file.name;
      entries.push({kind:"file",id:String(file.id),fileId:String(file.id),projectId,title:String(file.name||"Ficheiro sem nome"),subtitle:`Ficheiro · ${projectName} · ${path}`,description:"",searchText:normalizeSearchText([file.name,path,projectName].join(" "))});
    });
    (project.folders||[]).forEach(folder=>{
      const path=typeof projectNodePath==="function"?projectNodePath(project,folder):folder.name;
      entries.push({kind:"folder",id:String(folder.id),folderId:String(folder.id),projectId,title:String(folder.name||"Pasta sem nome"),subtitle:`Pasta · ${projectName} · ${path}`,description:"",searchText:normalizeSearchText([folder.name,path,projectName].join(" "))});
    });
  });
  return entries;
}
function scoreGlobalSearchEntry(entry,query){
  const title=normalizeSearchText(entry.title);
  if(title===query)return 0;
  if(title.startsWith(query))return 1;
  if(title.split(/[^a-z0-9]+/).some(word=>word.startsWith(query)))return 2;
  if(title.includes(query))return 3;
  if(normalizeSearchText(entry.subtitle).includes(query))return 4;
  if(entry.searchText.includes(query))return 5;
  return Infinity;
}
function closeGlobalSearch(){
  globalSearchResults.hidden=true;
  globalSearchInput.setAttribute("aria-expanded","false");
  globalSearchInput.removeAttribute("aria-activedescendant");
  globalSearchActiveIndex=-1;
}
function setGlobalSearchActive(index){
  const buttons=[...globalSearchResults.querySelectorAll("[data-search-result-index]")];
  if(!buttons.length){globalSearchActiveIndex=-1;return;}
  globalSearchActiveIndex=Math.max(0,Math.min(buttons.length-1,index));
  buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",i===globalSearchActiveIndex?"true":"false");
    button.classList.toggle("active",i===globalSearchActiveIndex);
  });
  const active=buttons[globalSearchActiveIndex];
  if(active){globalSearchInput.setAttribute("aria-activedescendant",active.id);active.scrollIntoView({block:"nearest"});}
}
function renderGlobalSearchResults(rawQuery){
  const query=normalizeSearchText(rawQuery);
  globalSearchActiveIndex=-1;
  globalSearchInput.removeAttribute("aria-activedescendant");
  if(!query){globalSearchItems=[];globalSearchResults.innerHTML="";closeGlobalSearch();return;}
  const entries=buildGlobalSearchIndex().map(entry=>({...entry,score:scoreGlobalSearchEntry(entry,query)})).filter(entry=>Number.isFinite(entry.score));
  entries.sort((a,b)=>a.score-b.score||a.title.localeCompare(b.title,"pt-PT")||a.subtitle.localeCompare(b.subtitle,"pt-PT"));
  globalSearchItems=entries.slice(0,10);
  if(!globalSearchItems.length){
    globalSearchResults.innerHTML=`<div class="search-empty" role="status">Não foram encontrados resultados para “${escapeHtml(String(rawQuery).trim())}”. Tente outro termo.</div>`;
  }else{
    globalSearchResults.innerHTML=globalSearchItems.map((item,index)=>{
      const kindLabels={manual:"Manual",course:"Curso",challenge:"Desafio",project:"Projecto",file:"Ficheiro",folder:"Pasta",page:"Secção",shortcuts:"Manual"};
      const description=item.description?`<span class="search-result-subtitle">${escapeHtml(item.description)}</span>`:"";
      return `<button class="search-result" id="globalSearchResult-${index}" type="button" role="option" aria-selected="false" data-search-result-index="${index}"><span class="search-result-copy"><span class="search-result-title">${escapeHtml(item.title)}</span><span class="search-result-subtitle">${escapeHtml(item.subtitle)}</span>${description}</span><span class="search-result-kind">${kindLabels[item.kind]||"Resultado"}</span></button>`;
    }).join("")+(entries.length>globalSearchItems.length?`<div class="search-footer">A mostrar ${globalSearchItems.length} de ${entries.length} resultados. Refine a pesquisa para encontrar mais rapidamente.</div>`:"");
  }
  globalSearchResults.hidden=false;
  globalSearchInput.setAttribute("aria-expanded","true");
}
async function revealSearchResult(item){
  closeGlobalSearch();
  globalSearchInput.value="";
  globalSearchResults.innerHTML="";
  if(!item)return;
  if(item.kind==="manual"){
    manualShortcutsActive=false;manualLanguage=item.groupId;showPage("manual");
    requestAnimationFrame(()=>document.querySelector(`[data-manual-search-id="${item.groupId}-${item.itemIndex}"]`)?.scrollIntoView({behavior:"smooth",block:"start"}));
    return;
  }
  if(item.kind==="course"){
    showPage("courses");openCourse(item.id);return;
  }
  if(item.kind==="shortcuts"){
    manualShortcutsActive=true;showPage("manual");return;
  }
  if(item.kind==="page"){
    showPage(item.id);return;
  }
  if(item.kind==="challenge"){
    showPage("challenges");
    requestAnimationFrame(()=>{const card=document.querySelector(`[data-challenge-id="${Number(item.id)}"]`);card?.scrollIntoView({behavior:"smooth",block:"center"});card?.querySelector("button")?.focus({preventScroll:true});});
    return;
  }
  if(["project","file","folder"].includes(item.kind)){
    const project=projects.find(project=>String(project.id)===String(item.projectId||item.id));
    if(!project)return;
    const sameOpenProject=editorProject&&String(currentProjectId)===String(project.id);
    if(!sameOpenProject&&editorDirty){
      const shouldSave=confirm("Existem alterações por guardar. Clique em OK para guardar antes de abrir este projecto, ou Cancelar para continuar a editar.");
      if(!shouldSave)return;
      if(!await saveProject())return;
    }
    if(!sameOpenProject&&!await openProject(project.id))return;
    if(item.kind==="file")loadActiveFile(item.fileId,true);
    if(item.kind==="folder"){
      let folder=(editorProject?.folders||[]).find(folder=>String(folder.id)===String(item.folderId));
      const seen=new Set();
      while(folder&&!seen.has(String(folder.id))){
        seen.add(String(folder.id));expandedFolderIds.add(String(folder.id));
        folder=(editorProject?.folders||[]).find(parent=>String(parent.id)===String(folder.parentId));
      }
      selectedFolderId=item.folderId;renderFileSystem();
      [...document.querySelectorAll('[data-node-type="folder"][data-node-id]')].find(node=>node.dataset.nodeId===String(item.folderId))?.scrollIntoView({behavior:"smooth",block:"center"});
    }
    showPage("write");
    return;
  }
}
globalSearchInput.addEventListener("input",event=>renderGlobalSearchResults(event.target.value));
globalSearchInput.addEventListener("keydown",event=>{
  if(event.key==="ArrowDown"&&!globalSearchResults.hidden){event.preventDefault();setGlobalSearchActive(globalSearchActiveIndex+1);}
  else if(event.key==="ArrowUp"&&!globalSearchResults.hidden){event.preventDefault();setGlobalSearchActive(globalSearchActiveIndex<0?globalSearchItems.length-1:globalSearchActiveIndex-1);}
  else if(event.key==="Enter"&&!globalSearchResults.hidden){event.preventDefault();const index=globalSearchActiveIndex>=0?globalSearchActiveIndex:0;const item=globalSearchItems[index];if(item)revealSearchResult(item);}
  else if(event.key==="Escape"&&!globalSearchResults.hidden){event.preventDefault();closeGlobalSearch();}
});
globalSearchResults.addEventListener("click",event=>{
  const button=event.target.closest("[data-search-result-index]");
  if(!button)return;
  const item=globalSearchItems[Number(button.dataset.searchResultIndex)];
  revealSearchResult(item);
});
globalSearchResults.addEventListener("mouseover",event=>{
  const button=event.target.closest("[data-search-result-index]");
  if(button)setGlobalSearchActive(Number(button.dataset.searchResultIndex));
});
document.addEventListener("click",event=>{
  if(!event.target.closest(".search"))closeGlobalSearch();
});

resetEditor(!starterProjectAlreadyCreated&&projects.length===0); renderProjects(); renderManual(); renderCourses(); renderChallenges();

// Ajustes de interação para toque no telemóvel — não alteram as funções do V1.
(function mobileTouchFix(){
  const editor = document.querySelector('#codePanel .luzacode-cm-editor .cm-content') || document.getElementById('codeEditor');
  if(editor){ editor.addEventListener('touchstart',()=>{ editor.focus({preventScroll:true}); },{passive:true}); }
  const sidebar=document.getElementById('sidebar');
  const menu=document.getElementById('menuBtn');
  if(sidebar && menu){
    document.addEventListener('click',e=>{
      if(window.innerWidth<=760 && sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target!==menu){
        sidebar.classList.remove('open');
      }
    });
  }
})();


/* =========================================================
   FASE 2 — controlos mobile-first
   Preserva as funções e os dados da V1; altera apenas o fluxo
   de navegação, a apresentação das listas e a experiência táctil.
   ========================================================= */
let mobileEditorView = "code";
function setMobileEditorView(view){
  const allowed=["files","code","preview"];
  if(!allowed.includes(view))return;
  mobileEditorView=view;
  const workspace=$("#workspace");
  if(workspace)workspace.dataset.mobileView=view;
  document.querySelectorAll("[data-editor-view]").forEach(button=>{
    const active=button.dataset.editorView===view;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",active?"true":"false");
  });
}
document.querySelectorAll("[data-editor-view]").forEach(button=>{
  button.addEventListener("click",()=>setMobileEditorView(button.dataset.editorView));
});
const originalShowPageForMobile=showPage;
showPage=function(id){
  originalShowPageForMobile(id);
  if(id==="write")setMobileEditorView("code");
};
$("#fileTree")?.addEventListener("click",event=>{
  const fileNode=event.target.closest('[data-node-type="file"][data-node-id]');
  if(fileNode&&!event.target.closest("[data-node-action]"))setTimeout(()=>setMobileEditorView("code"),0);
});
$("#fileTabs")?.addEventListener("click",()=>setMobileEditorView("code"));
$("#newFileBtn")?.addEventListener("click",()=>setTimeout(()=>setMobileEditorView("code"),0));
$("#runBtn")?.addEventListener("click",()=>setTimeout(()=>setMobileEditorView("preview"),0));
$("#refreshPreview")?.addEventListener("click",()=>setTimeout(()=>setMobileEditorView("preview"),0));
$("#previewBackBtn")?.addEventListener("click",()=>setMobileEditorView("preview"));
$("#previewForwardBtn")?.addEventListener("click",()=>setMobileEditorView("preview"));
setMobileEditorView("code");

/* Lista de projectos: pesquisa, filtros e acções dimensionadas para toque. */
projectCard=function(project){
  const id=escapeHtml(project.id);
  const fileCount=Array.isArray(project.files)?project.files.length:0;
  return `<article class="project-card">
    <div class="project-icon" aria-hidden="true">${luzaIcon("code",24)}</div>
    <div class="project-info">
      <h3>${escapeHtml(project.name||"Projecto sem nome")}</h3>
      <p>${project.lang==="javascript"?"JavaScript":"HTML + CSS + JavaScript"} · ${fileCount} ficheiros · ${formatDate(project.updated)}</p>
    </div>
    <div class="project-actions">
      <button type="button" onclick="openProject('${id}')" aria-label="Abrir projecto ${escapeHtml(project.name||"")}" title="Abrir"><span class="project-action-icon">${luzaIcon("external-link",16)}</span><span class="project-action-label">Abrir</span></button>
      <button type="button" onclick="downloadProject('${id}')" aria-label="Baixar projecto ${escapeHtml(project.name||"")}" title="Baixar"><span class="project-action-icon">${luzaIcon("download",16)}</span><span class="project-action-label">Baixar</span></button>
      <button type="button" onclick="toggleFavorite('${id}')" aria-label="${project.favorite?"Remover dos favoritos":"Adicionar aos favoritos"}" title="Favoritos"><span class="project-action-icon">${luzaIcon("star",16,project.favorite?"is-favorite":"")}</span><span class="project-action-label">${project.favorite?"Guardado":"Favorito"}</span></button>
      <button class="danger" type="button" onclick="deleteProject('${id}')" aria-label="Apagar projecto ${escapeHtml(project.name||"")}" title="Apagar"><span class="project-action-icon">${luzaIcon("trash-2",16)}</span><span class="project-action-label">Apagar</span></button>
    </div>
  </article>`;
};
renderProjects=function(){
  const query=String($("#projectsSearch")?.value||"").trim().toLocaleLowerCase("pt");
  const mode=$("#projectsFilter")?.value||"all";
  const newest=[...projects].sort((a,b)=>new Date(b.updated||b.created||0)-new Date(a.updated||a.created||0));
  let visible=newest.filter(project=>String(project.name||"").toLocaleLowerCase("pt").includes(query));
  if(mode==="favorites")visible=visible.filter(project=>project.favorite);
  if(mode==="recent")visible=visible.slice(0,5);
  const grid=$("#projectsLegacyGrid");
  if(grid)grid.innerHTML=visible.length?visible.map(projectCard).join(""):`<div class="empty"><strong>${query?"Nenhum projecto encontrado.":mode==="favorites"?"Ainda não tem favoritos.":"Ainda não tem projectos."}</strong><span>${query?"Experimente pesquisar por outro nome.":"Crie um projecto para começar a trabalhar."}</span></div>`;
  if($("#projectsLegacyCount"))$("#projectsLegacyCount").textContent=`${visible.length} de ${projects.length} projecto${projects.length===1?"":"s"}`;
  if($("#projectsCount"))$("#projectsCount").textContent=`${visible.length} de ${projects.length} projecto${projects.length===1?"":"s"}`;
  const allHtml=projects.length?newest.map(projectCard).join(""):`<div class="empty"><strong>Ainda não tem projectos.</strong><span>Crie um projecto para começar.</span></div>`;
  if($("#editProjects"))$("#editProjects").innerHTML=allHtml;
  const favorites=newest.filter(project=>project.favorite);
  if($("#favoritesGrid"))$("#favoritesGrid").innerHTML=favorites.length?favorites.map(projectCard).join(""):`<div class="empty"><strong>Nenhum favorito.</strong><span>Marque um projecto como favorito para o encontrar rapidamente.</span></div>`;
  window.dispatchEvent(new CustomEvent("luzacode:projects-updated"));
};
$("#projectsSearch")?.addEventListener("input",()=>renderProjects());
$("#projectsFilter")?.addEventListener("change",()=>renderProjects());

/* Manual: linguagens em separadores horizontais e temas recolhíveis. */
const renderManualOriginal=renderManual;
renderManual=function(){
  renderManualOriginal();
  window.dispatchEvent(new CustomEvent("luzacode:manual-updated"));
  const nav=$("#manualNav");
  if(nav){
    nav.setAttribute("role","tablist");
    nav.setAttribute("aria-label","Escolher linguagem ou guia");
    nav.querySelectorAll("button").forEach(button=>{
      button.classList.add("manual-language-tab");
      button.setAttribute("role","tab");
      button.setAttribute("aria-selected",button.classList.contains("active")?"true":"false");
    });
  }
  if(manualShortcutsActive)return;
  const articles=[...document.querySelectorAll("#manualContent article.topic-card[data-manual-search-id]")];
  articles.forEach((article,index)=>{
    if(article.classList.contains("manual-topic-accordion"))return;
    const heading=article.querySelector(":scope > .topic-head")||article.firstElementChild;
    if(!heading)return;
    const details=document.createElement("details");
    details.className=article.className+" manual-topic-accordion";
    details.dataset.manualSearchId=article.dataset.manualSearchId||"";
    details.open=index===0;
    const summary=document.createElement("summary");
    summary.className="manual-topic-summary";
    while(heading.firstChild)summary.appendChild(heading.firstChild);
    const body=document.createElement("div");
    body.className="manual-topic-body";
    let node=heading.nextSibling;
    while(node){const next=node.nextSibling;body.appendChild(node);node=next;}
    details.append(summary,body);
    article.replaceWith(details);
  });
  const intro=$("#manualContent .manual-intro");
  if(intro&&!$("#manualTopicSearch")){
    const search=document.createElement("label");
    search.className="manual-search-wrap";
    search.innerHTML='<span aria-hidden="true">'+luzaIcon("search",16)+'</span><input id="manualTopicSearch" type="search" placeholder="Pesquisar temas deste manual..." aria-label="Pesquisar temas deste manual">';
    intro.appendChild(search);
    search.querySelector("input").addEventListener("input",event=>{
      const value=event.target.value.trim().toLocaleLowerCase("pt");
      document.querySelectorAll("#manualContent [data-manual-search-id]").forEach(topic=>{
        const match=!value||topic.textContent.toLocaleLowerCase("pt").includes(value);
        topic.hidden=!match;
      });
      document.querySelectorAll("#manualContent .manual-section").forEach(section=>{
        section.hidden=!section.querySelector("[data-manual-search-id]:not([hidden])");
      });
    });
  }
};
renderManual();

/* Preferência de orientação: tenta bloquear quando o navegador permite.
   Caso contrário guarda a preferência e adapta o layout ao rodar o dispositivo. */
const LANDSCAPE_PREFERENCE_KEY="luzacode_prefer_landscape";
function updateLandscapeHint(enabled){
  const hint=$("#landscapePreferenceHint");
  if(!hint)return;
  const landscape=window.matchMedia?.("(orientation: landscape)").matches;
  hint.textContent=enabled
    ?(landscape?"Modo horizontal activo.":"Preferência guardada. Rode o telemóvel para horizontal.")
    :"Ajustar a interface quando o ecrã estiver na horizontal.";
}
function applyLandscapePreference(enabled){
  document.body.classList.toggle("prefer-landscape",!!enabled);
  const control=$("#landscapePreference");
  if(control)control.checked=!!enabled;
  updateLandscapeHint(!!enabled);
}
let landscapePreferenceEnabled=localStorage.getItem(LANDSCAPE_PREFERENCE_KEY)==="1";
applyLandscapePreference(landscapePreferenceEnabled);
$("#landscapePreference")?.addEventListener("change",async event=>{
  landscapePreferenceEnabled=!!event.target.checked;
  try{localStorage.setItem(LANDSCAPE_PREFERENCE_KEY,landscapePreferenceEnabled?"1":"0");}catch(error){console.warn("Não foi possível guardar a preferência de orientação.",error);}
  applyLandscapePreference(landscapePreferenceEnabled);
  if(landscapePreferenceEnabled){
    try{
      if(screen.orientation?.lock)await screen.orientation.lock("landscape");
      else toast("Preferência guardada. Rode o telemóvel para horizontal.");
    }catch(error){
      toast("Preferência guardada. Rode o telemóvel para horizontal.");
    }
  }else{
    try{screen.orientation?.unlock?.();}catch{}
    toast("Preferência horizontal desactivada.");
  }
});
window.addEventListener("orientationchange",()=>updateLandscapeHint(landscapePreferenceEnabled));
window.matchMedia?.("(orientation: landscape)").addEventListener?.("change",()=>updateLandscapeHint(landscapePreferenceEnabled));


/* =========================================================
   FASE 3 — Repositórios próprios do LUZACODE
   Repositórios privados por conta, working tree por branch,
   commits imutáveis, histórico restaurável e cache local.
   ========================================================= */
let luzacodeRepositories=[];
let activeRepositoryId=null;
let repositoryEditorLoaded=false;
let activeRepositoryBranch="main";
let activeRepositoryDetail=null;
let repositoryActiveTab="files";
let repositoryWorkspaceView="projects";
let repositoryLoadToken=0;

function repoAccountId(){return activeAccountId();}
function repoSlug(value){
  return String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .toLowerCase().trim().replace(/[^a-z0-9._-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60);
}
function repoBranchId(value){return repoSlug(value)||"main";}
function repoCacheBase(repoId,branchName){
  return "luzacode_repository_data_"+String(repoId)+"_"+repoBranchId(branchName||"main");
}
function repoCopy(value){return JSON.parse(JSON.stringify(value));}
function repoNormalizeMeta(value){
  const now=new Date().toISOString();
  return {
    id:String(value?.id||createNodeId("repo")),
    name:String(value?.name||"Novo repositório"),
    slug:repoSlug(value?.slug||value?.name||"novo-repositorio"),
    description:String(value?.description||""),
    visibility:"private",
    defaultBranch:String(value?.defaultBranch||"main"),
    currentBranch:String(value?.currentBranch||value?.defaultBranch||"main"),
    branches:Array.isArray(value?.branches)?value.branches.map(b=>({
      id:String(b.id||repoBranchId(b.name)),name:String(b.name||"main"),
      headCommitId:String(b.headCommitId||""),createdAt:String(b.createdAt||now),updatedAt:String(b.updatedAt||now)
    })):[{id:"main",name:"main",headCommitId:"",createdAt:now,updatedAt:now}],
    favorite:!!value?.favorite,
    archived:!!value?.archived,
    fileCount:Math.max(0,Number(value?.fileCount)||0),
    commitCount:Math.max(0,Number(value?.commitCount)||0),
    updatedAt:String(value?.updatedAt||now),
    createdAt:String(value?.createdAt||now),
    lastCommitMessage:String(value?.lastCommitMessage||""),
    syncState:String(value?.syncState||"local"),
    commitList:Array.isArray(value?.commitList)?value.commitList:[]
  };
}
function repoIndexLocal(){
  writeAccountJSON("luzacode_repositories_v1",luzacodeRepositories);
}
function repoMarkDetailDirty(){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo)return;
  repo.updatedAt=new Date().toISOString();repo.syncState="local";
  repoPending(repo.id,true,currentUser?.uid);
  if(currentUser?.uid&&cloudDataDb&&activeRepositoryDetail?.branchName){
    updateProjectIdList(repoPendingBranchesBase(repo.id),activeRepositoryDetail.branchName,true,currentUser.uid);
  }
  if(repositoryEditorLoaded&&activeRepositoryId===repo.id&&!editorDirty&&editorProject){
    editorProject.files=repoCopy(activeRepositoryDetail.files);
    editorProject.folders=repoCopy(activeRepositoryDetail.folders);
    if(!getFileById(activeFileId))activeFileId=String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"");
    showFileInEditor(getFileById(activeFileId));updateLines();renderFileSystem();syncHistoryBaseline();
  }
  repoIndexLocal();
  repoSetSyncStatus("Alterações locais por guardar","local");
}
function repoSaveDetailLocal(repoId,branchName,detail){
  if(!repoId||!detail)return;
  const safe={
    files:(detail.files||[]).map(file=>({...file,content:String(file.content??"")})),
    folders:(detail.folders||[]).map(folder=>({...folder})),
    branchName:String(branchName||"main"),
    savedAt:new Date().toISOString()
  };
  writeAccountJSON(repoCacheBase(repoId,branchName),safe);
}
function repoReadDetailLocal(repoId,branchName,uid=repoAccountId()){
  const data=readAccountJSON(repoCacheBase(repoId,branchName),uid,null);
  if(!data||typeof data!=="object")return null;
  return {
    files:Array.isArray(data.files)?data.files.map(file=>({...file,content:String(file.content??"")})):[],
    folders:Array.isArray(data.folders)?data.folders.map(folder=>({...folder})):[],
    branchName:String(branchName||"main")
  };
}
function repoPending(repoId,pending=true,uid=currentUser?.uid){
  if(uid)updateProjectIdList("luzacode_pending_repositories",repoId,pending,uid);
}
function repoRefreshRemoteState(repo,uid=currentUser?.uid){
  if(!repo)return false;
  if(!uid||!cloudDataDb){repo.syncState="local";repoIndexLocal();return false;}
  repoPending(repo.id,false,uid);
  const pending=readProjectIdList(repoPendingBranchesBase(repo.id),uid).length>0
    ||readProjectIdList(repoPendingCommitsBase(repo.id),uid).length>0;
  repoPending(repo.id,pending,uid);
  repo.syncState=pending?"local":"synced";
  repoIndexLocal();
  return !pending;
}
function repoIsPending(repoId,uid=currentUser?.uid){
  if(!uid)return false;
  return readProjectIdList("luzacode_pending_repositories",uid).includes(String(repoId))
    ||readProjectIdList(repoPendingBranchesBase(repoId),uid).length>0
    ||readProjectIdList(repoPendingCommitsBase(repoId),uid).length>0;
}
function repoDataRef(uid,repoId){
  if(!uid||!cloudDataDb)throw new Error("A conta não está ligada ao Supabase.");
  return userCollection("repositories",uid).doc(String(repoId));
}
function repoMetaPayload(repo){
  return {
    name:repo.name,slug:repo.slug,description:repo.description,visibility:"private",
    default_branch:repo.defaultBranch,current_branch:repo.currentBranch,
    branches:repo.branches||[],favorite:!!repo.favorite,archived:!!repo.archived,
    file_count:Number(repo.fileCount)||0,commit_count:Number(repo.commitCount)||0,
    last_commit_message:repo.lastCommitMessage||"",
    created_at:repo.createdAt,updated_at:repo.updatedAt
  };
}
function repoFromCloud(doc){
  const data=doc.data()||{};
  return repoNormalizeMeta({
    id:doc.id,name:data.name,slug:data.slug,description:data.description,
    visibility:"private",defaultBranch:data.default_branch,currentBranch:data.current_branch,
    branches:Array.isArray(data.branches)?data.branches:[],
    favorite:data.favorite,archived:data.archived,fileCount:data.file_count,
    commitCount:data.commit_count,updatedAt:data.updated_at,createdAt:data.created_at,
    lastCommitMessage:data.last_commit_message,syncState:"synced"
  });
}
async function repoWriteSnapshotCollection(collectionRef,items){
  // O adaptador Supabase optimiza a substituição do snapshot com upserts em lote
  // e remoção apenas dos IDs obsoletos, mantendo a estrutura relacional.
  if(typeof collectionRef.syncSnapshot==="function")return collectionRef.syncSnapshot(items||[]);
  const existing=await collectionRef.get();
  const desired=new Map((items||[]).map(item=>[String(item.id),item]));
  const operations=[];
  existing.forEach(doc=>{if(!desired.has(String(doc.id)))operations.push({type:"delete",ref:collectionRef.doc(doc.id)});});
  for(const [id,item] of desired)operations.push({type:"set",ref:collectionRef.doc(id),data:item});
  for(let i=0;i<operations.length;i+=400){
    const batch=cloudDataDb.batch();
    operations.slice(i,i+400).forEach(op=>{
      if(op.type==="delete")batch.delete(op.ref);
      else batch.set(op.ref,op.data,{merge:true});
    });
    await batch.commit();
  }
}
function repoValidateCloudSize(items,label){
  const maxFileBytes=25*1024*1024;
  for(const item of items||[]){
    const content=String(item.content??"");
    const measured=Number(item.size)|| (item.binary?Math.floor(content.length*0.75):new TextEncoder().encode(content).byteLength);
    if(measured>maxFileBytes)throw new Error("O ficheiro “"+(item.name||item.id)+"” ultrapassa o limite de 25 MB por ficheiro.");
  }
}
async function repoSaveBranchCloud(repo,branchName,detail,uid=currentUser?.uid){
  if(!uid||!cloudDataDb)return false;
  const repoRef=repoDataRef(uid,repo.id);
  const branchId=repoBranchId(branchName);
  const branchRef=repoRef.collection("branches").doc(branchId);
  const branch=repo.branches.find(item=>item.id===branchId)||{
    id:branchId,name:branchName,headCommitId:"",createdAt:repo.createdAt,updatedAt:repo.updatedAt
  };
  const files=(detail.files||[]).map(file=>({
    id:String(file.id),name:String(file.name),parentId:file.parentId||null,
    content:String(file.content??""),binary:!!file.binary,mimeType:file.mimeType||"",
    storagePath:file.storagePath||null,size:Number(file.size)||0,order:Number(file.order)||0,updatedAt:new Date().toISOString()
  }));
  const folders=(detail.folders||[]).map(folder=>({
    id:String(folder.id),name:String(folder.name),parentId:folder.parentId||null,
    order:Number(folder.order)||0
  }));
  repoValidateCloudSize(files,"ficheiros");
  repoValidateCloudSize(folders,"pastas");
  repoPending(repo.id,true,uid);
  await repoRef.set(repoMetaPayload(repo),{merge:true});
  await branchRef.set({
    id:branchId,name:branchName,head_commit_id:branch.headCommitId||"",
    created_at:branch.createdAt||repo.createdAt,updated_at:new Date().toISOString()
  },{merge:true});
  await repoWriteSnapshotCollection(branchRef.collection("folders"),folders);
  await repoWriteSnapshotCollection(branchRef.collection("files"),files);
  repo.fileCount=files.length;
  repo.updatedAt=new Date().toISOString();
  await repoRef.set(repoMetaPayload(repo),{merge:true});
  repoPending(repo.id,false,uid);
  repo.syncState="synced";
  return true;
}
function repoPendingCommitsBase(repoId){return "luzacode_pending_repository_commits_"+String(repoId);}
function repoPendingBranchesBase(repoId){return "luzacode_pending_repository_branches_"+String(repoId);}
async function repoSyncPendingCommits(repo,uid){
  if(!uid||!cloudDataDb||!repo)return false;
  const base=repoPendingCommitsBase(repo.id);
  const pending=readProjectIdList(base,uid);
  let allSynced=true;
  for(const commitId of pending){
    const snapshot=readAccountJSON("luzacode_repository_commit_"+repo.id+"_"+commitId,uid,null);
    if(!snapshot?.commit){allSynced=false;continue;}
    const commit=snapshot.commit;
    const files=(snapshot.files||[]).map(file=>({
      id:String(file.id),name:String(file.name),parentId:file.parentId||null,
      content:String(file.content??""),binary:!!file.binary,mimeType:file.mimeType||"",
      size:Number(file.size)||0,order:Number(file.order)||0
    }));
    const folders=(snapshot.folders||[]).map(folder=>({
      id:String(folder.id),name:String(folder.name),parentId:folder.parentId||null,order:Number(folder.order)||0
    }));
    try{
      repoValidateCloudSize(files,"ficheiros do commit pendente");
      repoValidateCloudSize(folders,"pastas do commit pendente");
      const repoRef=repoDataRef(uid,repo.id);
      const commitRef=repoRef.collection("commits").doc(String(commit.id));
      await commitRef.set({
        message:commit.message,branch:commit.branch,parent_commit_id:commit.parentCommitId||"",
        created_at:commit.createdAt,file_count:commit.fileCount,author:commit.author||"Conta LUZACODE"
      },{merge:true});
      await repoWriteSnapshotCollection(commitRef.collection("folders"),folders);
      await repoWriteSnapshotCollection(commitRef.collection("files"),files);
      const branchMeta=(repo.branches||[]).find(item=>item.name===commit.branch);
      if(branchMeta){
        await repoRef.collection("branches").doc(branchMeta.id).set({
          id:branchMeta.id,name:branchMeta.name,head_commit_id:branchMeta.headCommitId||"",
          created_at:branchMeta.createdAt||repo.createdAt,updated_at:branchMeta.updatedAt||repo.updatedAt
        },{merge:true});
      }
      updateProjectIdList(base,commitId,false,uid);
    }catch(error){
      allSynced=false;
      console.warn("Commit pendente ainda não sincronizado:",commitId,error);
    }
  }
  const remaining=readProjectIdList(base,uid);
  if(remaining.length){
    repoPending(repo.id,true,uid);repo.syncState="local";
    return false;
  }
  await repoRefSetMeta(repo,uid);
  repo.syncState="synced";
  repoPending(repo.id,false,uid);
  return allSynced;
}
async function repoRefSetMeta(repo,uid){
  await repoDataRef(uid,repo.id).set(repoMetaPayload(repo),{merge:true});
}
const repoOriginalSaveBranchCloud=repoSaveBranchCloud;
repoSaveBranchCloud=async function(repo,branchName,detail,uid=currentUser?.uid){
  const saved=await repoOriginalSaveBranchCloud(repo,branchName,detail,uid);
  if(!saved||!uid)return saved;
  const pendingBranchesBase=repoPendingBranchesBase(repo.id);
  updateProjectIdList(pendingBranchesBase,branchName,false,uid);
  for(const pendingBranchName of readProjectIdList(pendingBranchesBase,uid)){
    const pendingDetail=repoReadDetailLocal(repo.id,pendingBranchName,uid);
    if(!pendingDetail)continue;
    await repoOriginalSaveBranchCloud(repo,pendingBranchName,pendingDetail,uid);
    updateProjectIdList(pendingBranchesBase,pendingBranchName,false,uid);
  }
  await repoSyncPendingCommits(repo,uid);
  const remainingBranches=readProjectIdList(pendingBranchesBase,uid);
  const remainingCommits=readProjectIdList(repoPendingCommitsBase(repo.id),uid);
  if(remainingBranches.length||remainingCommits.length){
    repoPending(repo.id,true,uid);repo.syncState="local";
  }else{
    repoPending(repo.id,false,uid);repo.syncState="synced";
  }
  repoIndexLocal();
  return true;
};
async function repoLoadIndexFromCloud(uid=currentUser?.uid){
  if(!uid||!cloudDataDb)return false;
  const cached=luzacodeRepositories.map(repoNormalizeMeta);
  try{
    const snap=await userCollection("repositories",uid).get();
    if(currentUser?.uid!==uid)return false;
    const cloud=new Map();
    snap.forEach(doc=>cloud.set(String(doc.id),repoFromCloud(doc)));
    for(const local of cached){
      const id=String(local.id),remote=cloud.get(id);
      if(repoIsPending(id,uid)||!remote){cloud.set(id,local);continue;}
      if(Date.parse(local.updatedAt||"")>Date.parse(remote.updatedAt||""))cloud.set(id,local);
    }
    luzacodeRepositories=[...cloud.values()].sort((a,b)=>Date.parse(b.updatedAt)-Date.parse(a.updatedAt));
    repoIndexLocal();
    renderRepositoryList();
    return true;
  }catch(error){
    console.warn("A lista de repositórios não pôde ser sincronizada:",error);
    const status=$("#repositorySyncStatus");
    if(status)status.textContent="Cópia local disponível";
    return false;
  }
}
async function repoLoadDetail(repoId,branchName){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(repoId));
  if(!repo)return null;
  const branch=branchName||repo.currentBranch||repo.defaultBranch||"main";
  let detail=repoReadDetailLocal(repoId,branch)||{files:[],folders:[],branchName:branch};
  const uid=currentUser?.uid;
  if(uid&&cloudDataDb&&!repoIsPending(repoId,uid)){
    try{
      const repoRef=repoDataRef(uid,repoId);
      const [branchSnap,branchesSnap,commitsSnap]=await Promise.all([
        repoRef.collection("branches").doc(repoBranchId(branch)).get(),
        repoRef.collection("branches").get(),
        repoRef.collection("commits").orderBy("created_at","desc").limit(40).get()
      ]);
      if(branchSnap.exists){
        const branchRef=repoRef.collection("branches").doc(repoBranchId(branch));
        const [filesSnap,foldersSnap]=await Promise.all([
          branchRef.collection("files").get(),branchRef.collection("folders").get()
        ]);
        const files=[],folders=[];
        filesSnap.forEach(doc=>files.push({...doc.data(),id:doc.id}));
        foldersSnap.forEach(doc=>folders.push({...doc.data(),id:doc.id}));
        detail={files,folders,branchName:branch};
      }
      const branches=[];
      branchesSnap.forEach(doc=>{
        const value=doc.data()||{};
        branches.push({id:doc.id,name:value.name||doc.id,headCommitId:value.head_commit_id||"",createdAt:value.created_at||repo.createdAt,updatedAt:value.updated_at||repo.updatedAt});
      });
      if(branches.length)repo.branches=branches;
      const commits=[];
      commitsSnap.forEach(doc=>{
        const value=doc.data()||{};
        commits.push({id:doc.id,message:value.message||"Commit",branch:value.branch||"main",parentCommitId:value.parent_commit_id||"",createdAt:value.created_at||repo.updatedAt,fileCount:Number(value.file_count)||0,author:value.author||"Conta LUZACODE"});
      });
      repo.commitCount=Math.max(repo.commitCount,commits.length);
      repo.updatedAt=repo.updatedAt||new Date().toISOString();
      if(!branchSnap.exists&&detail.files.length===0&&detail.folders.length===0){
        const known=repo.branches.find(item=>item.name===branch);
        if(known)throw new Error("A branch ainda não foi sincronizada na nuvem.");
      }
      repo.syncState="synced";
      repoSaveDetailLocal(repoId,branch,detail);
      repo.commitList=commits;
      repoIndexLocal();
      activeRepositoryDetail={...detail,branches:repo.branches,commits};
      return activeRepositoryDetail;
    }catch(error){
      console.warn("A versão do repositório no Supabase não pôde ser carregada; será usada a cópia local.",error);
    }
  }
  const cachedBranches=repo.branches||[{id:"main",name:"main",headCommitId:""}];
  const cachedCommits=repo.commitList||[];
  activeRepositoryDetail={...detail,branches:cachedBranches,commits:cachedCommits};
  return activeRepositoryDetail;
}
function repoPath(detail,node){
  const names=[node.name];let parent=node.parentId||null;const seen=new Set();
  while(parent&&!seen.has(String(parent))){
    seen.add(String(parent));
    const folder=(detail.folders||[]).find(item=>String(item.id)===String(parent));
    if(!folder)break;
    names.unshift(folder.name);parent=folder.parentId||null;
  }
  return names.join("/");
}
function repoFileIcon(name){
  const ext=getFileExtension(name);
  if(["png","jpg","jpeg","webp","gif","avif"].includes(ext))return luzaIcon("image",16);
  if(ext==="json")return luzaIcon("file-json",16);
  if(["html","htm","css","js","mjs","ts","tsx","jsx","py","svg","sql"].includes(ext))return luzaIcon("file-code",16);
  return luzaIcon("file-text",16);
}
function repoFormatDate(value){
  const date=new Date(value||"");
  if(!Number.isFinite(date.getTime()))return "Agora";
  return date.toLocaleString("pt-PT",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
}
function repoSetSyncStatus(text,state){
  const element=$("#repositorySyncStatus");
  if(!element)return;
  element.textContent=text;
  element.dataset.state=state||"";
}
function repoFilteredList(){
  const query=String($("#repositorySearch")?.value||"").trim().toLocaleLowerCase("pt");
  const filter=$("#repositoryFilter")?.value||"active";
  return luzacodeRepositories.filter(repo=>{
    const text=(repo.name+" "+repo.slug+" "+repo.description).toLocaleLowerCase("pt");
    if(query&&!text.includes(query))return false;
    if(filter==="active"&&repo.archived)return false;
    if(filter==="archived"&&!repo.archived)return false;
    if(filter==="starred"&&!repo.favorite)return false;
    return true;
  }).sort((a,b)=>Date.parse(b.updatedAt)-Date.parse(a.updatedAt));
}
function renderRepositoryList(){
  const list=$("#repositoryList");
  const visible=repoFilteredList();
  if($("#repositoryCount"))$("#repositoryCount").textContent=String(visible.length);
  if($("#repositoriesTabCount"))$("#repositoriesTabCount").textContent=String(luzacodeRepositories.filter(r=>!r.archived).length);
  if(!list)return;
  if(!visible.length){
    const hasAny=luzacodeRepositories.length>0;
    list.innerHTML='<div class="repository-list-empty"><strong>'+(hasAny?"Nenhum resultado.":"Ainda não há repositórios.")+'</strong><span>'+(hasAny?"Altere a pesquisa ou o filtro.":"Crie um repositório privado para começar.")+'</span></div>';
    return;
  }
  list.innerHTML=visible.map(repo=>{
    const active=String(repo.id)===String(activeRepositoryId);
    const status=repo.syncState==="synced"?"Sincronizado":"Cópia local";
    return '<button class="repository-list-item '+(active?"active":"")+'" type="button" data-repository-id="'+escapeHtml(repo.id)+'" aria-current="'+(active?"true":"false")+'">'+
      '<span class="repository-avatar">'+luzaIcon("git-branch",18)+'</span><span class="repository-list-copy"><strong>'+escapeHtml(repo.name)+'</strong><small>'+escapeHtml(repo.slug)+'</small><span class="repository-list-meta"><span>'+luzaIcon("git-branch",12)+' '+(repo.branches?.length||1)+'</span><span>'+luzaIcon("git-commit",12)+' '+(repo.commitCount||0)+'</span><span>'+status+'</span></span></span>'+
      '<span class="repository-list-star" aria-hidden="true">'+luzaIcon("star",16,repo.favorite?"is-favorite":"")+'</span></button>';
  }).join("");
}

function repoRenderFiles(detail){
  const folders=(detail.folders||[]).slice().sort((a,b)=>repoPath(detail,a).localeCompare(repoPath(detail,b),"pt"));
  const files=(detail.files||[]).slice().sort((a,b)=>repoPath(detail,a).localeCompare(repoPath(detail,b),"pt"));
  const folderRows=folders.map(folder=>'<div class="repository-file-row folder"><span class="repository-file-icon">'+luzaIcon("folder",16)+'</span><span class="repository-file-path">'+escapeHtml(repoPath(detail,folder))+'</span><span class="repository-file-kind">Pasta</span><span class="repository-file-actions"><button type="button" data-repo-file-action="rename-folder" data-folder-id="'+escapeHtml(folder.id)+'" aria-label="Renomear pasta">'+luzaIcon("pencil",14)+'</button><button type="button" data-repo-file-action="delete-folder" data-folder-id="'+escapeHtml(folder.id)+'" aria-label="Apagar pasta">'+luzaIcon("trash-2",14)+'</button></span></div>').join("");
  const fileRows=files.map(file=>{
    const size=file.binary?Math.max(1,Math.round(String(file.content||"").length*.75/1024)):Math.max(1,Math.round(new Blob([String(file.content||"")]).size/1024));
    return '<div class="repository-file-row"><span class="repository-file-icon">'+repoFileIcon(file.name)+'</span><span class="repository-file-path">'+escapeHtml(repoPath(detail,file))+'</span><span class="repository-file-size">'+size+' KB</span><span class="repository-file-actions"><button type="button" data-repo-file-action="open" data-file-id="'+escapeHtml(file.id)+'" aria-label="Abrir ficheiro">'+luzaIcon("external-link",14)+'</button><button type="button" data-repo-file-action="rename" data-file-id="'+escapeHtml(file.id)+'" aria-label="Renomear ficheiro">'+luzaIcon("pencil",14)+'</button><button type="button" data-repo-file-action="delete" data-file-id="'+escapeHtml(file.id)+'" aria-label="Apagar ficheiro">'+luzaIcon("trash-2",14)+'</button></span></div>';
  }).join("");
  return '<div class="repository-files-toolbar"><div><strong>Ficheiros</strong><small>'+files.length+' ficheiro(s) · '+folders.length+' pasta(s)</small></div><div><button class="secondary" type="button" data-repo-action="new-folder">'+luzaIcon("folder-plus",14)+' Pasta</button><button class="secondary" type="button" data-repo-action="new-file">'+luzaIcon("file-plus",14)+' Ficheiro</button></div></div>'+
    '<div class="repository-file-table"><div class="repository-file-table-head"><span>Nome</span><span>Tamanho / Tipo</span><span>Acções</span></div>'+
    (folderRows+fileRows||'<div class="repository-list-empty"><strong>Este branch ainda não tem ficheiros.</strong><span>Adicione um ficheiro ou abra o editor para começar.</span></div>')+'</div>';
}

function renderRepositoryHistory(repo,detail){
  const commits=(detail.commits||[]).slice().sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt));
  return '<div class="repository-history-head"><div><strong>Histórico de commits</strong><small>As versões guardadas não são alteradas quando cria um novo commit.</small></div></div>'+
    (commits.length?'<div class="repository-commit-list">'+commits.map(commit=>
      '<article class="repository-commit"><span class="repository-commit-dot"></span><div class="repository-commit-main"><strong>'+escapeHtml(commit.message)+'</strong><p><span>'+escapeHtml(commit.branch||"main")+'</span> · '+repoFormatDate(commit.createdAt)+' · '+(commit.fileCount||0)+' ficheiros</p><code>'+escapeHtml(String(commit.id).slice(-9))+'</code></div><button class="secondary" type="button" data-repo-action="restore-commit" data-commit-id="'+escapeHtml(commit.id)+'">Restaurar</button></article>'
    ).join("")+'</div>':'<div class="repository-list-empty"><strong>Sem commits ainda.</strong><span>Guarde uma versão com uma mensagem para começar o histórico.</span></div>');
}
function renderRepositorySettings(repo){
  return '<form id="repositorySettingsForm" class="repository-settings-form"><div class="repository-settings-heading"><strong>Definições do repositório</strong><small>Altere o nome e a descrição. O identificador do repositório mantém-se.</small></div>'+
    '<label for="repositoryEditName">Nome</label><input id="repositoryEditName" maxlength="60" required value="'+escapeHtml(repo.name)+'">'+
    '<label for="repositoryEditDescription">Descrição</label><textarea id="repositoryEditDescription" rows="3" maxlength="240">'+escapeHtml(repo.description||"")+'</textarea>'+
    '<div class="repository-visibility-note"><span>'+luzaIcon("lock",16)+'</span><span><strong>Repositório privado</strong><small>O acesso público e a colaboração serão activados apenas depois de configurar e auditar as regras de segurança.</small></span></div>'+
    '<div class="repository-settings-actions"><button class="primary" type="submit">Guardar definições</button><button class="secondary" type="button" data-repo-action="archive">'+(repo.archived?"Desarquivar":"Arquivar repositório")+'</button></div></form>';
}
function renderRepositoryDetail(){
  const target=$("#repositoryDetail"),layout=$("#repositoryLayout");
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!target)return;
  if(!repo||!activeRepositoryDetail){
    if(layout)layout.classList.remove("has-active-repo");
    target.innerHTML='<div class="repository-empty-state"><div class="repository-empty-icon">'+luzaIcon("git-branch",26)+'</div><h3>O seu espaço de repositórios</h3><p>Seleccione um repositório ou crie um novo para organizar o código, as branches e o histórico de versões.</p><button class="primary" type="button" data-create-repository>'+luzaIcon("plus",14)+' Criar repositório</button></div>';
    return;
  }
  if(layout)layout.classList.add("has-active-repo");
  const detail=activeRepositoryDetail;
  const branchOptions=(detail.branches||repo.branches||[]).map(branch=>
    '<option value="'+escapeHtml(branch.name)+'" '+(branch.name===detail.branchName?"selected":"")+'>'+escapeHtml(branch.name)+'</option>'
  ).join("");
  const tabButton=(id,label,icon)=>'<button class="repository-detail-tab '+(repositoryActiveTab===id?"active":"")+'" data-repository-detail-tab="'+id+'" type="button" aria-pressed="'+(repositoryActiveTab===id?"true":"false")+'"><span>'+luzaIcon(icon,15)+'</span>'+label+'</button>';
  let content="";
  if(repositoryActiveTab==="files")content=repoRenderFiles(detail);
  else if(repositoryActiveTab==="history")content=renderRepositoryHistory(repo,detail);
  else content=renderRepositorySettings(repo);
  const currentBranch=(repo.branches||[]).find(item=>item.name===detail.branchName);
  const headId=currentBranch?.headCommitId||"";
  target.innerHTML=
    '<div class="repository-detail-header"><button class="repository-back-button" id="repositoryBackBtn" type="button">'+luzaIcon("arrow-left",15)+' Repositórios</button><div class="repository-detail-identity"><span class="repository-detail-avatar">'+luzaIcon("git-branch",19)+'</span><div><div class="repository-title-line"><h2>'+escapeHtml(repo.name)+'</h2><span class="repository-visibility-badge">'+luzaIcon("lock",13)+' Privado</span></div><p>'+escapeHtml(repo.slug)+' · criado em '+repoFormatDate(repo.createdAt)+'</p></div></div><button class="repository-star-button" data-repo-action="star" type="button" aria-label="Marcar favorito">'+luzaIcon("star",16,repo.favorite?"is-favorite":"")+'</button></div>'+
    '<p class="repository-description">'+escapeHtml(repo.description||"Sem descrição.")+'</p>'+
    '<div class="repository-detail-actions"><label class="repository-branch-picker"><span>'+luzaIcon("git-branch",15)+'</span><select id="repositoryBranchSelect" aria-label="Seleccionar branch">'+branchOptions+'</select></label><button class="secondary" type="button" data-repo-action="new-branch">'+luzaIcon("git-branch",14)+' Branch</button><button class="secondary" type="button" data-repo-action="open-editor">'+luzaIcon("code",14)+' Abrir no editor</button><button class="secondary" type="button" data-repo-action="download">'+luzaIcon("download",14)+' ZIP</button><button class="primary" type="button" data-repo-action="commit">'+luzaIcon("git-commit",14)+' Commit</button></div>'+
    '<div class="repository-stat-grid"><div><strong>'+(repo.branches?.length||1)+'</strong><span>Branches</span></div><div><strong>'+(repo.commitCount||0)+'</strong><span>Commits</span></div><div><strong>'+(detail.files?.length||0)+'</strong><span>Ficheiros</span></div><div><strong>'+escapeHtml(headId?headId.slice(-7):"—")+'</strong><span>Versão actual</span></div></div>'+
    '<div class="repository-detail-tabs">'+tabButton("files","Código","file-code")+tabButton("history","Histórico","history")+tabButton("settings","Definições","settings")+'</div>'+
    '<div class="repository-detail-content">'+content+'</div>';
}

function setRepositoryWorkspaceView(view){
  if(!["projects","repositories"].includes(view))return;
  repositoryWorkspaceView=view;
  const projectsPanel=$("#projectsWorkspace"),reposPanel=$("#repositoriesWorkspace");
  if(projectsPanel)projectsPanel.hidden=view!=="projects";
  if(reposPanel)reposPanel.hidden=view!=="repositories";
  document.querySelectorAll("[data-workspace-view]").forEach(button=>{
    const active=button.dataset.workspaceView===view;
    button.classList.toggle("active",active);
    button.setAttribute("aria-selected",active?"true":"false");
  });
  if(view==="repositories"){renderRepositoryList();renderRepositoryDetail();}
}
document.querySelectorAll("[data-workspace-view]").forEach(button=>button.addEventListener("click",()=>setRepositoryWorkspaceView(button.dataset.workspaceView)));
$("#repositorySearch")?.addEventListener("input",renderRepositoryList);
$("#repositoryFilter")?.addEventListener("change",renderRepositoryList);

function repoOpenCreateModal(){
  const modal=$("#repositoryCreateModal"),select=$("#repositorySourceProject");
  if(!modal)return;
  if(select)select.innerHTML='<option value="">Repositório vazio com README</option>'+projects.map(project=>'<option value="'+escapeHtml(project.id)+'">'+escapeHtml(project.name)+'</option>').join("");
  $("#repositoryName").value="";
  $("#repositoryDescription").value="";
  $("#repositoryCreateError").textContent="";
  $("#repositorySlugPreview").textContent="nome-do-repositorio";
  modal.hidden=false;
  setTimeout(()=>$("#repositoryName")?.focus(),30);
}
function repoCloseCreateModal(){const modal=$("#repositoryCreateModal");if(modal)modal.hidden=true;}
$("#createRepositoryBtn")?.addEventListener("click",repoOpenCreateModal);
document.querySelectorAll("[data-create-repository]").forEach(button=>button.addEventListener("click",repoOpenCreateModal));
$("#repositoryCreateClose")?.addEventListener("click",repoCloseCreateModal);
$("#repositoryCreateCancel")?.addEventListener("click",repoCloseCreateModal);
$("#repositoryCreateModal")?.addEventListener("click",event=>{if(event.target.id==="repositoryCreateModal")repoCloseCreateModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!$("#repositoryCreateModal")?.hidden)repoCloseCreateModal();});
$("#repositoryName")?.addEventListener("input",event=>{
  const value=repoSlug(event.target.value);
  $("#repositorySlugPreview").textContent=value||"nome-do-repositorio";
});
async function repoCreateNew(name,description,sourceProjectId){
  const userId=repoAccountId();
  if(!userId){showAuthModal();return null;}
  const slug=repoSlug(name);
  if(!slug)throw new Error("Escolha um nome válido para o repositório.");
  if(luzacodeRepositories.some(repo=>repo.slug.toLowerCase()===slug.toLowerCase()))throw new Error("Já existe um repositório com este nome.");
  const source=sourceProjectId?projects.find(project=>String(project.id)===String(sourceProjectId)):null;
  const now=new Date().toISOString(),id=createNodeId("repo");
  let files=[],folders=[];
  if(source){
    const sourceProject=normalizeProject(source);
    files=sourceProject.files.map(file=>({...file,id:String(file.id||createNodeId("rfile")),content:String(file.content??"")}));
    folders=sourceProject.folders.map(folder=>({...folder,id:String(folder.id||createNodeId("rfolder"))}));
  }else{
    files=[{id:createNodeId("rfile"),name:"README.md",parentId:null,content:"# "+name+"\n\n"+(description||"Repositório criado no LUZACODE.")+"\n\n## Começar\n\nAdicione aqui os ficheiros do seu projecto.\n",order:0}];
  }
  const repo=repoNormalizeMeta({
    id,name,slug,description,visibility:"private",defaultBranch:"main",currentBranch:"main",
    branches:[{id:"main",name:"main",headCommitId:"",createdAt:now,updatedAt:now}],
    favorite:false,archived:false,fileCount:files.length,commitCount:0,createdAt:now,updatedAt:now,syncState:"local"
  });
  const detail={files,folders,branchName:"main",branches:repo.branches,commits:[]};
  luzacodeRepositories.unshift(repo);
  repoSaveDetailLocal(repo.id,"main",detail);
  repoPending(repo.id,true);
  repoIndexLocal();
  activeRepositoryId=repo.id;
  activeRepositoryBranch="main";
  activeRepositoryDetail=detail;
  let cloudOk=false;
  if(currentUser?.uid&&cloudDataDb){
    try{
      cloudOk=await repoSaveBranchCloud(repo,"main",detail,currentUser.uid);
      if(cloudOk)repo.syncState="synced";
    }catch(error){
      console.warn("O repositório foi criado localmente, mas a cópia na nuvem ficou pendente.",error);
      repo.syncState="local";
    }
  }
  const firstCommit=await repoCreateCommit("Initial commit");
  if(firstCommit&&cloudOk)repo.syncState="synced";
  renderRepositoryList();renderRepositoryDetail();repoIndexLocal();
  return repo;
}
$("#repositoryCreateForm")?.addEventListener("submit",async event=>{
  event.preventDefault();
  const name=$("#repositoryName").value.trim(),description=$("#repositoryDescription").value.trim(),source=$("#repositorySourceProject").value;
  const submit=$("#repositoryCreateSubmit"),error=$("#repositoryCreateError");
  if(!name){error.textContent="Indique o nome do repositório.";return;}
  submit.disabled=true;submit.textContent="A criar…";error.textContent="";
  try{
    await repoCreateNew(name,description,source);
    repoCloseCreateModal();setRepositoryWorkspaceView("repositories");
    toast("Repositório criado com o commit inicial.");
  }catch(err){error.textContent=err.message||"Não foi possível criar o repositório.";}
  finally{submit.disabled=false;submit.textContent="Criar repositório";}
});

async function repoPrepareDetailMutation(){
  if(repositoryEditorLoaded&&activeRepositoryId&&editorDirty){
    if(!confirm("Existem alterações por guardar no editor. Guardar antes de alterar os ficheiros do repositório?"))return false;
    await saveActiveRepositoryWorktree();
  }
  return true;
}
async function repoSaveWorkingTree(repoId,branchName,files,folders){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(repoId));
  if(!repo)return false;
  const detail={files:repoCopy(files||[]),folders:repoCopy(folders||[]),branchName:branchName||"main"};
  repo.fileCount=detail.files.length;repo.updatedAt=new Date().toISOString();
  if(currentUser?.uid&&cloudDataDb)updateProjectIdList(repoPendingBranchesBase(repo.id),detail.branchName,true,currentUser.uid);
  repoSaveDetailLocal(repoId,branchName,detail);
  repoIndexLocal();
  activeRepositoryDetail={...detail,branches:repo.branches,commits:activeRepositoryDetail?.commits||repo.commitList||[]};
  if(currentUser?.uid&&cloudDataDb){
    try{
      await repoSaveBranchCloud(repo,branchName,detail,currentUser.uid);
      const synced=repo.syncState==="synced"&&!repoIsPending(repo.id,currentUser.uid);
      repoSetSyncStatus(synced?"Sincronizado com a conta":"Cópia local · sincronização pendente",synced?"synced":"local");
      return true;
    }catch(error){
      console.warn("A versão local foi guardada, mas a sincronização do repositório falhou.",error);
      repo.syncState="local";repoPending(repoId,true,currentUser.uid);
      repoIndexLocal();repoSetSyncStatus("Cópia local · sincronização pendente","local");
      return false;
    }
  }
  repo.syncState="local";repoIndexLocal();repoSetSyncStatus("Guardado neste dispositivo","local");
  return true;
}
async function saveActiveRepositoryWorktree(){
  if(!repositoryEditorLoaded||!activeRepositoryId||!editorProject)return false;
  flushPendingTextHistory();
  syncTextareaToActiveFile();
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo)return false;
  editorProject.name=repo.name;
  editorProject.updated=new Date().toISOString();
  const ok=await repoSaveWorkingTree(repo.id,activeRepositoryBranch,editorProject.files,editorProject.folders);
  editorDirty=false;
  syncHistoryBaseline();
  repoRenderEditorMode();
  renderRepositoryList();renderRepositoryDetail();
  toast(ok?"Ficheiros do repositório guardados.":"Cópia local guardada; sincronização pendente.");
  return true;
}
function repoRenderEditorMode(){
  const mode=!!activeRepositoryId&&repositoryEditorLoaded;
  const name=$("#projectName"),save=$("#saveBtn"),commit=$("#repoEditorCommitBtn");
  if(name){name.readOnly=mode;name.title=mode?"O nome é gerido nas definições do repositório.":"";}
  if(save)save.textContent=mode?"Guardar ficheiros":"Guardar";
  if(commit)commit.hidden=!mode;
  window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
}
async function repoOpenInEditor(repoId){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(repoId));
  if(!repo)return;
  if(editorDirty&&!confirm("Existem alterações por guardar no editor. Pretende guardar antes de abrir este repositório?"))return;
  if(editorDirty&&!await saveProject())return;
  if(!activeRepositoryDetail||String(activeRepositoryId)!==String(repoId)){
    activeRepositoryId=repo.id;activeRepositoryBranch=repo.currentBranch||repo.defaultBranch||"main";
    await repoLoadDetail(repo.id,activeRepositoryBranch);
  }
  activeRepositoryId=repo.id;repositoryEditorLoaded=true;
  activeRepositoryBranch=activeRepositoryDetail.branchName||activeRepositoryBranch;
  const detail=activeRepositoryDetail;
  editorProject=normalizeProject({
    id:null,name:repo.name,lang:"html",
    code:detail.files.find(file=>getFileExtension(file.name)==="html")?.content||detail.files[0]?.content||"",
    files:detail.files,folders:detail.folders,favorite:false,updated:repo.updatedAt,created:repo.createdAt
  });
  currentProjectId=null;
  activeFileId=String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"");
  selectedFolderId=null;
  window.openFileIds=activeFileId?[activeFileId]:[];
  editorDirty=false;
  $("#projectName").value=repo.name;
  $("#language").value=editorProject.lang||"html";
  showFileInEditor(getFileById(activeFileId));
  updateLines();renderFileSystem();resetEditorHistory();repoRenderEditorMode();
  $("#console").textContent="Repositório "+repo.slug+" · branch "+activeRepositoryBranch;
  showPage("write");
  toast("Repositório aberto no editor.");
}
$("#repoEditorCommitBtn")?.addEventListener("click",async()=>{
  if(!repositoryEditorLoaded||!activeRepositoryId)return;
  const message=prompt("Mensagem do commit:","Actualizar ficheiros");
  if(message===null)return;
  await repoCreateCommit(message.trim());
});
// O onclick original do V1 chama saveProject(), incluindo o dispatcher do repositório; não duplicar o evento.

async function repoCreateCommit(message){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo||!activeRepositoryDetail)return false;
  if(repositoryEditorLoaded&&activeRepositoryId===repo.id&&editorDirty)await saveActiveRepositoryWorktree();
  const cleanMessage=String(message||"").trim();
  if(!cleanMessage){toast("Escreva uma mensagem para identificar este commit.");return false;}
  const branchName=activeRepositoryDetail.branchName||activeRepositoryBranch||"main";
  const branch=repo.branches.find(item=>item.name===branchName);
  if(!branch)return false;
  await repoSaveWorkingTree(repo.id,branchName,activeRepositoryDetail.files,activeRepositoryDetail.folders);
  const previousHeadCommitId=branch.headCommitId||"";
  const id=createNodeId("commit"),now=new Date().toISOString();
  const files=repoCopy(activeRepositoryDetail.files||[]),folders=repoCopy(activeRepositoryDetail.folders||[]);
  const commit={
    id,message:cleanMessage,branch:branchName,parentCommitId:branch.headCommitId||"",
    createdAt:now,fileCount:files.length,author:currentUser?.displayName||currentUser?.email||"Conta LUZACODE"
  };
  writeAccountJSON("luzacode_repository_commit_"+repo.id+"_"+id,{files,folders,commit});
  if(currentUser?.uid)updateProjectIdList(repoPendingCommitsBase(repo.id),id,true,currentUser.uid);
  try{
    if(currentUser?.uid&&cloudDataDb){
      const repoRef=repoDataRef(currentUser.uid,repo.id);
      const commitRef=repoRef.collection("commits").doc(id);
      const commitFiles=files.map(file=>({
        id:String(file.id),name:String(file.name),parentId:file.parentId||null,content:String(file.content??""),
        binary:!!file.binary,mimeType:file.mimeType||"",storagePath:file.storagePath||null,size:Number(file.size)||0,order:Number(file.order)||0
      }));
      const commitFolders=folders.map(folder=>({id:String(folder.id),name:String(folder.name),parentId:folder.parentId||null,order:Number(folder.order)||0}));
      repoValidateCloudSize(commitFiles,"ficheiros do commit");
      repoValidateCloudSize(commitFolders,"pastas do commit");
      await commitRef.set({
        message:commit.message,branch:commit.branch,parent_commit_id:commit.parentCommitId,
        created_at:commit.createdAt,file_count:commit.fileCount,author:commit.author
      });
      await repoWriteSnapshotCollection(commitRef.collection("folders"),commitFolders);
      await repoWriteSnapshotCollection(commitRef.collection("files"),commitFiles);
      branch.headCommitId=id;branch.updatedAt=now;
      await repoRef.collection("branches").doc(branch.id).set({
        id:branch.id,name:branch.name,head_commit_id:id,created_at:branch.createdAt,updated_at:now
      },{merge:true});
      repoPending(repo.id,true,currentUser.uid);
      repo.commitCount=(repo.commitCount||0)+1;repo.lastCommitMessage=cleanMessage;repo.updatedAt=now;
      await repoRef.set(repoMetaPayload(repo),{merge:true});
      if(currentUser?.uid)updateProjectIdList(repoPendingCommitsBase(repo.id),id,false,currentUser.uid);
      repoRefreshRemoteState(repo,currentUser.uid);
    }else{
      branch.headCommitId=id;branch.updatedAt=now;
      repo.commitCount=(repo.commitCount||0)+1;repo.lastCommitMessage=cleanMessage;repo.updatedAt=now;repo.syncState="local";
    }
  }catch(error){
    console.warn("O commit foi mantido na cópia local; a sincronização ficou pendente.",error);
    branch.headCommitId=id;branch.updatedAt=now;
    repo.commitCount=(repo.commitCount||0)+1;repo.lastCommitMessage=cleanMessage;repo.updatedAt=now;
    repo.syncState="local";repoPending(repo.id,true,currentUser?.uid);
    toast("Commit local criado; não foi possível sincronizar com a nuvem. Verifique a ligação e as políticas de segurança do Supabase.");
  }
  const list=repo.commitList||activeRepositoryDetail.commits||[];
  repo.commitList=[commit,...list.filter(item=>item.id!==id)].slice(0,40);
  activeRepositoryDetail.commits=repo.commitList;
  activeRepositoryDetail.branches=repo.branches;
  repoSaveDetailLocal(repo.id,branchName,activeRepositoryDetail);
  repoIndexLocal();renderRepositoryList();renderRepositoryDetail();
  if(repo.syncState==="synced")toast("Commit guardado: "+cleanMessage);
  return true;
}
async function repoCreateBranch(nameOverride){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo||!activeRepositoryDetail)return false;
  const name=nameOverride!==undefined?nameOverride:prompt("Nome da nova branch (ex.: feature-login):","feature-nova");
  if(name===null)return false;
  const trimmed=String(name).trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,39}$/.test(trimmed)){toast("Use letras, números, ponto, hífen ou underscore; sem espaços ou barras.");return false;}
  if(repo.branches.some(item=>item.name.toLowerCase()===trimmed.toLowerCase())){toast("Já existe uma branch com esse nome.");return false;}
  if(repositoryEditorLoaded&&activeRepositoryId===repo.id&&editorDirty){const saved=await saveActiveRepositoryWorktree();if(!saved)return false;}
  const now=new Date().toISOString(),id=repoBranchId(trimmed);
  const branch={id,name:trimmed,headCommitId:(repo.branches.find(item=>item.name===activeRepositoryDetail.branchName)||{}).headCommitId||"",createdAt:now,updatedAt:now};
  repo.branches.push(branch);
  if(currentUser?.uid&&cloudDataDb)updateProjectIdList(repoPendingBranchesBase(repo.id),trimmed,true,currentUser.uid);
  const detail={files:repoCopy(activeRepositoryDetail.files||[]),folders:repoCopy(activeRepositoryDetail.folders||[]),branchName:trimmed,branches:repo.branches,commits:activeRepositoryDetail.commits||[]};
  repoSaveDetailLocal(repo.id,trimmed,detail);repo.currentBranch=trimmed;repo.updatedAt=now;repoPending(repo.id,true);
  try{
    if(currentUser?.uid&&cloudDataDb){
      const repoRef=repoDataRef(currentUser.uid,repo.id);
      await repoRef.collection("branches").doc(id).set({
        id,name:trimmed,head_commit_id:branch.headCommitId,created_at:now,updated_at:now
      });
      await repoSaveBranchCloud(repo,trimmed,detail,currentUser.uid);
      repoRefreshRemoteState(repo,currentUser.uid);
    }else repo.syncState="local";
  }catch(error){console.warn("A branch foi criada localmente; a sincronização ficou pendente.",error);repo.syncState="local";}
  activeRepositoryBranch=trimmed;activeRepositoryDetail=detail;
  repoIndexLocal();renderRepositoryList();renderRepositoryDetail();
  toast("Branch "+trimmed+" criada.");
  return true;
}
async function repoSwitchBranch(name){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo||!name||name===activeRepositoryDetail?.branchName)return;
  if(repositoryEditorLoaded&&activeRepositoryId===repo.id&&editorDirty){
    if(!confirm("Existem alterações por guardar nesta branch. Guardar antes de mudar?")){renderRepositoryDetail();return;}
    await saveActiveRepositoryWorktree();
  }
  activeRepositoryBranch=name;repo.currentBranch=name;
  activeRepositoryDetail=await repoLoadDetail(repo.id,name);
  repoSaveDetailLocal(repo.id,name,activeRepositoryDetail);
  repoPending(repo.id,true,currentUser?.uid);
  if(currentUser?.uid&&cloudDataDb){
    try{
      await repoDataRef(currentUser.uid,repo.id).set(repoMetaPayload(repo),{merge:true});
      repoRefreshRemoteState(repo,currentUser.uid);
    }catch(error){repo.syncState="local";}
  }
  if(repositoryEditorLoaded&&activeRepositoryId===repo.id){
    editorProject=normalizeProject({id:null,name:repo.name,lang:"html",code:activeRepositoryDetail.files.find(file=>getFileExtension(file.name)==="html")?.content||"",files:activeRepositoryDetail.files,folders:activeRepositoryDetail.folders});
    activeFileId=String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"");
    window.openFileIds=activeFileId?[activeFileId]:[];
    showFileInEditor(getFileById(activeFileId));updateLines();renderFileSystem();editorDirty=false;
  }
  repoIndexLocal();renderRepositoryDetail();
}
async function repoRestoreCommit(commitId){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo||!activeRepositoryDetail||!await repoPrepareDetailMutation())return;
  if(!confirm("Restaurar os ficheiros desta versão na branch actual? Será criado um novo commit; o histórico existente não será apagado."))return;
  let snapshot=readAccountJSON("luzacode_repository_commit_"+repo.id+"_"+commitId,currentUser?.uid||"guest",null);
  if(!snapshot&&currentUser?.uid&&cloudDataDb){
    try{
      const commitRef=repoDataRef(currentUser.uid,repo.id).collection("commits").doc(commitId);
      const [filesSnap,foldersSnap,commitSnap]=await Promise.all([
        commitRef.collection("files").get(),commitRef.collection("folders").get(),commitRef.get()
      ]);
      const files=[],folders=[];
      filesSnap.forEach(doc=>files.push({...doc.data(),id:doc.id}));
      foldersSnap.forEach(doc=>folders.push({...doc.data(),id:doc.id}));
      const meta=commitSnap.data()||{};
      snapshot={files,folders,commit:{id:commitId,message:meta.message,branch:meta.branch}};
    }catch(error){toast("Não foi possível carregar esta versão do histórico.");return;}
  }
  if(!snapshot){toast("A cópia desta versão não está disponível neste dispositivo nem na nuvem.");return;}
  activeRepositoryDetail.files=repoCopy(snapshot.files||[]);
  activeRepositoryDetail.folders=repoCopy(snapshot.folders||[]);
  await repoSaveWorkingTree(repo.id,activeRepositoryDetail.branchName,activeRepositoryDetail.files,activeRepositoryDetail.folders);
  const message="Restaurar versão "+String(commitId).slice(-8);
  await repoCreateCommit(message);
  if(repositoryEditorLoaded&&String(activeRepositoryId)===String(repo.id)&&editorProject){
    if(activeRepositoryId===repo.id){
      editorProject.files=repoCopy(activeRepositoryDetail.files);
      editorProject.folders=repoCopy(activeRepositoryDetail.folders);
      activeFileId=String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"");
      showFileInEditor(getFileById(activeFileId));updateLines();renderFileSystem();editorDirty=false;
    }
  }
  renderRepositoryDetail();toast("Versão restaurada como um novo commit.");
}
function repoDownloadZip(){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo||!activeRepositoryDetail)return;
  try{
    const project={id:repo.id,name:repo.name,files:activeRepositoryDetail.files||[],folders:activeRepositoryDetail.folders||[]};
    const zip=buildZip(project,project.files);
    downloadBlob(zip,(repo.slug||"repositorio")+".zip","application/zip");
    toast("ZIP do repositório preparado.");
  }catch(error){toast(error.message||"Não foi possível exportar o repositório.");}
}
async function repoCreateFile(){
  if(!activeRepositoryDetail||!await repoPrepareDetailMutation())return;
  let name=prompt("Nome do novo ficheiro:","index.html");
  if(name===null)return;
  name=cleanNodeName(name);
  if(!name)return toast("Indique um nome válido.");
  if(activeRepositoryDetail.files.some(file=>file.name.toLowerCase()===name.toLowerCase()&&!file.parentId)){
    toast("Já existe um ficheiro com esse nome na raiz.");return;
  }
  const file={id:createNodeId("rfile"),name,parentId:null,content:"",order:Date.now()};
  const ext=getFileExtension(name);
  if(ext==="html")file.content='<!DOCTYPE html>\n<html lang="pt">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Nova página</title>\n</head>\n<body>\n\n</body>\n</html>\n';
  else if(ext==="css")file.content="/* Estilos do projecto */\n";
  else if(["js","mjs","cjs"].includes(ext))file.content="// Código JavaScript\n";
  else if(ext==="json")file.content="{}\n";
  else if(ext==="md")file.content="# Novo documento\n";
  activeRepositoryDetail.files.push(file);
  repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
  repoMarkDetailDirty();
  renderRepositoryDetail();toast("Ficheiro criado. Faça commit para guardar esta versão.");
}
async function repoCreateFolder(){
  if(!activeRepositoryDetail||!await repoPrepareDetailMutation())return;
  let name=prompt("Nome da nova pasta:","src");
  if(name===null)return;
  name=cleanNodeName(name);
  if(!name)return toast("Indique um nome válido.");
  if(activeRepositoryDetail.folders.some(folder=>folder.name.toLowerCase()===name.toLowerCase()&&!folder.parentId)){toast("Já existe uma pasta com esse nome.");return;}
  activeRepositoryDetail.folders.push({id:createNodeId("rfolder"),name,parentId:null,order:Date.now()});
  repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
  repoMarkDetailDirty();
  renderRepositoryDetail();toast("Pasta criada. Faça commit para guardar esta versão.");
}
async function repoFileAction(action,id){
  if(!activeRepositoryDetail)return;
  if(action!=="open"&&!await repoPrepareDetailMutation())return;
  const file=activeRepositoryDetail.files.find(item=>String(item.id)===String(id));
  if(!file)return;
  if(action==="open"){
    if(activeRepositoryId)repoOpenInEditor(activeRepositoryId).then(()=>{
      if(String(activeFileId)!==String(file.id))loadActiveFile(file.id,true);
    });
  }else if(action==="rename"){
    const name=prompt("Novo nome do ficheiro:",file.name);
    if(name===null)return;
    const cleaned=cleanNodeName(name);
    if(!cleaned)return toast("Nome inválido.");
    if(activeRepositoryDetail.files.some(item=>String(item.id)!==String(file.id)
      &&String(item.parentId||"")===String(file.parentId||"")
      &&String(item.name).toLocaleLowerCase("pt")===cleaned.toLocaleLowerCase("pt"))){
      toast("Já existe um ficheiro com esse nome nesta pasta.");return;
    }
    file.name=cleaned;
    repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
    repoMarkDetailDirty();
    renderRepositoryDetail();
  }else if(action==="delete"){
    if(!confirm("Apagar "+file.name+" desta branch? O histórico dos commits anteriores será mantido."))return;
    activeRepositoryDetail.files=activeRepositoryDetail.files.filter(item=>String(item.id)!==String(id));
    repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
    repoMarkDetailDirty();
    renderRepositoryDetail();
  }
  toast("Alteração preparada. Crie um commit para guardar a nova versão.");
}
async function repoFolderAction(action,id){
  if(!["rename-folder","delete-folder"].includes(action)||!activeRepositoryDetail||!await repoPrepareDetailMutation())return;
  const folder=activeRepositoryDetail.folders.find(item=>String(item.id)===String(id));
  if(!folder)return;
  if(action==="delete-folder"){
    const hasChildren=activeRepositoryDetail.folders.some(item=>String(item.parentId||"")===String(id))
      ||activeRepositoryDetail.files.some(item=>String(item.parentId||"")===String(id));
    if(hasChildren){toast("Esta pasta ainda contém ficheiros ou subpastas. Esvazie-a antes de apagar.");return;}
    if(!confirm("Apagar a pasta “"+folder.name+"”? O histórico dos commits anteriores será mantido."))return;
    activeRepositoryDetail.folders=activeRepositoryDetail.folders.filter(item=>String(item.id)!==String(id));
    repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
    repoMarkDetailDirty();renderRepositoryDetail();
    toast("Pasta removida. Crie um commit para guardar a alteração.");
    return;
  }
  const name=prompt("Novo nome da pasta:",folder.name);
  if(name===null)return;
  const cleaned=cleanNodeName(name);if(!cleaned)return toast("Nome inválido.");
  if(activeRepositoryDetail.folders.some(item=>String(item.id)!==String(folder.id)
    &&String(item.parentId||"")===String(folder.parentId||"")
    &&String(item.name).toLocaleLowerCase("pt")===cleaned.toLocaleLowerCase("pt"))){
    toast("Já existe uma pasta com esse nome nesta localização.");return;
  }
  folder.name=cleaned;
  repoSaveDetailLocal(activeRepositoryId,activeRepositoryDetail.branchName,activeRepositoryDetail);
  repoMarkDetailDirty();
  renderRepositoryDetail();toast("Pasta renomeada. Crie um commit para guardar a alteração.");
}
async function repoSaveSettings(event){
  event.preventDefault();
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo)return;
  const name=$("#repositoryEditName").value.trim(),slug=repoSlug(name);
  if(!slug){toast("O nome do repositório não é válido.");return;}
  if(luzacodeRepositories.some(item=>item.id!==repo.id&&item.slug.toLowerCase()===slug.toLowerCase())){toast("Já existe outro repositório com esse nome.");return;}
  repo.name=name;repo.slug=slug;repo.description=$("#repositoryEditDescription").value.trim();repo.updatedAt=new Date().toISOString();
  repoPending(repo.id,true);
  try{if(currentUser?.uid&&cloudDataDb){await repoDataRef(currentUser.uid,repo.id).set(repoMetaPayload(repo),{merge:true});repoRefreshRemoteState(repo,currentUser.uid);}}
  catch(error){repo.syncState="local";toast("Definições guardadas localmente; sincronização pendente.");}
  repoIndexLocal();renderRepositoryList();renderRepositoryDetail();toast("Definições do repositório actualizadas.");
}
async function repoArchiveToggle(){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo)return;
  if(!await repoPrepareDetailMutation())return;
  repo.archived=!repo.archived;repo.updatedAt=new Date().toISOString();
  repoPending(repo.id,true);
  if(currentUser?.uid&&cloudDataDb)repoDataRef(currentUser.uid,repo.id).set(repoMetaPayload(repo),{merge:true})
    .then(()=>{repoRefreshRemoteState(repo,currentUser.uid);renderRepositoryList();})
    .catch(error=>{console.warn(error);repo.syncState="local";repoIndexLocal();});
  repoIndexLocal();
  activeRepositoryId=null;activeRepositoryDetail=null;renderRepositoryList();renderRepositoryDetail();
  toast(repo.archived?"Repositório arquivado.":"Repositório desarquivado.");
}
function repoStarToggle(){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo)return;
  repo.favorite=!repo.favorite;repo.updatedAt=new Date().toISOString();
  repoPending(repo.id,true);
  if(currentUser?.uid&&cloudDataDb)repoDataRef(currentUser.uid,repo.id).set(repoMetaPayload(repo),{merge:true})
    .then(()=>{repoRefreshRemoteState(repo,currentUser.uid);})
    .catch(()=>{repo.syncState="local";repoIndexLocal();});
  repoIndexLocal();renderRepositoryList();renderRepositoryDetail();
}
async function repoSelect(id){
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(id));
  if(!repo)return;
  const previousEditorRepoId=repositoryEditorLoaded?activeRepositoryId:null;
  if(editorDirty){
    if(!confirm("Existem alterações por guardar no editor. Guardar antes de abrir outro repositório?"))return;
    const saved=await saveProject();
    if(!saved&&editorDirty)return;
  }
  if(previousEditorRepoId&&String(previousEditorRepoId)!==String(id)){
    repositoryEditorLoaded=false;currentProjectId=null;resetEditor(false);repoRenderEditorMode();
  }
  activeRepositoryId=repo.id;activeRepositoryBranch=repo.currentBranch||repo.defaultBranch||"main";
  const token=++repositoryLoadToken;
  activeRepositoryDetail=null;
  renderRepositoryList();
  $("#repositoryDetail").innerHTML='<div class="repository-loading"><span class="repository-spinner"></span><strong>A abrir repositório…</strong><small>A carregar ficheiros, branches e histórico.</small></div>';
  const detail=await repoLoadDetail(repo.id,activeRepositoryBranch);
  if(token!==repositoryLoadToken||String(activeRepositoryId)!==String(id))return;
  activeRepositoryDetail=detail;repositoryActiveTab="files";
  renderRepositoryList();renderRepositoryDetail();repoSetSyncStatus(repo.syncState==="synced"?"Sincronizado com a conta":"Cópia local disponível",repo.syncState);
}
$("#repositoryList")?.addEventListener("click",event=>{
  const button=event.target.closest("[data-repository-id]");
  if(button)repoSelect(button.dataset.repositoryId);
});
$("#repositoryDetail")?.addEventListener("click",event=>{
  const createButton=event.target.closest("[data-create-repository]");
  if(createButton){repoOpenCreateModal();return;}
  const tab=event.target.closest("[data-repository-detail-tab]");
  if(tab){repositoryActiveTab=tab.dataset.repositoryDetailTab;renderRepositoryDetail();return;}
  const action=event.target.closest("[data-repo-action]");
  if(action){
    const kind=action.dataset.repoAction;
    if(kind==="new-branch")repoCreateBranch();
    else if(kind==="open-editor")setProjectArea("editor");
    else if(kind==="download")repoDownloadZip();
    else if(kind==="commit"){
      const message=prompt("Mensagem do commit:","Actualizar código");
      if(message!==null)repoCreateCommit(message);
    }else if(kind==="new-file")repoCreateFile();
    else if(kind==="new-folder")repoCreateFolder();
    else if(kind==="restore-commit")repoRestoreCommit(action.dataset.commitId);
    else if(kind==="archive")repoArchiveToggle();
    else if(kind==="star")repoStarToggle();
    return;
  }
  const fileAction=event.target.closest("[data-repo-file-action]");
  if(fileAction){
    const kind=fileAction.dataset.repoFileAction;
    if(kind==="rename-folder"||kind==="delete-folder")repoFolderAction(kind,fileAction.dataset.folderId);
    else repoFileAction(kind,fileAction.dataset.fileId);
  }
});
$("#repositoryDetail")?.addEventListener("change",event=>{
  if(event.target.id==="repositoryBranchSelect")repoSwitchBranch(event.target.value);
});
$("#repositoryDetail")?.addEventListener("submit",event=>{
  if(event.target.id==="repositorySettingsForm")repoSaveSettings(event);
});
$("#repositoryDetail")?.addEventListener("click",event=>{
  if(event.target.closest("#repositoryBackBtn")){
    $("#repositoryLayout")?.classList.remove("has-active-repo");
    activeRepositoryId=null;activeRepositoryDetail=null;renderRepositoryList();renderRepositoryDetail();
  }
});
function repoRenderProjectsTabCount(){
  if($("#repositoriesTabCount"))$("#repositoriesTabCount").textContent=String(luzacodeRepositories.filter(repo=>!repo.archived).length);
}
const repoPreviousRenderProjects=renderProjects;
renderProjects=function(){
  repoPreviousRenderProjects();
  repoRenderProjectsTabCount();
  renderRepositoryList();
};
const repoPreviousLoadAccountCache=loadAccountCache;
loadAccountCache=function(uid){
  repoPreviousLoadAccountCache(uid);
  luzacodeRepositories=readAccountJSON("luzacode_repositories_v1",uid,[]);
  if(!Array.isArray(luzacodeRepositories))luzacodeRepositories=[];
  luzacodeRepositories=luzacodeRepositories.filter(Boolean).map(repoNormalizeMeta);
  renderRepositoryList();
};
const repoPreviousLoadCloudData=loadCloudData;
loadCloudData=async function(uid){
  await repoPreviousLoadCloudData(uid);
  if(uid)await repoLoadIndexFromCloud(uid);
};
const repoPreviousClearAccountMemory=clearActiveAccountMemory;
clearActiveAccountMemory=function(){
  repoPreviousClearAccountMemory();
  luzacodeRepositories=[];activeRepositoryId=null;activeRepositoryDetail=null;activeRepositoryBranch="main";
  repoIndexLocal();renderRepositoryList();renderRepositoryDetail();
};
const repoPreviousResetEditor=resetEditor;
resetEditor=function(withStarter){
  const result=repoPreviousResetEditor(withStarter);
  activeRepositoryId=null;repositoryEditorLoaded=false;activeRepositoryBranch="main";
  repoRenderEditorMode();
  return result;
};
const repoPreviousOpenProject=openProject;
openProject=async function(id){
  const result=await repoPreviousOpenProject(id);
  if(result){activeRepositoryId=null;repositoryEditorLoaded=false;activeRepositoryBranch="main";repoRenderEditorMode();}
  return result;
};
const repoPreviousSaveProject=saveProject;
saveProject=async function(){
  if(repositoryEditorLoaded&&activeRepositoryId)return saveActiveRepositoryWorktree();
  return repoPreviousSaveProject();
};


/* =========================================================
   FASE 3 — Workspace por projecto
   Cada projecto tem o seu repositório privado, com branches
   e commits guardados dentro do documento do próprio projecto.
   ========================================================= */
let projectWorkspaceOpen=false;
let activeProjectWorkspaceId=null;
let projectWorkspaceReturnPage="projects";
let projectWorkspaceArea="editor";
let projectEditorHomeMarker=null;
let projectWorkspaceRepositoryReady=false;

const projectWorkspaceOriginalShowPage=showPage;
const projectWorkspaceOriginalOpenProject=repoPreviousOpenProject;
const projectWorkspaceOriginalSaveProject=saveProject;
const projectWorkspaceOriginalRepoNormalizeMeta=repoNormalizeMeta;
const projectWorkspaceOriginalRepoMetaPayload=repoMetaPayload;
const projectWorkspaceOriginalRepoFromCloud=repoFromCloud;

function projectRepositoryStableId(projectId){
  const safe=String(projectId||"project").replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,110);
  return "project_repo_"+safe;
}
function projectRepositoryByProject(projectId){
  return luzacodeRepositories.find(repo=>String(repo.projectId||"")===String(projectId)
    ||String(repo.id)===projectRepositoryStableId(projectId))||null;
}
repoNormalizeMeta=function(value){
  const normalized=projectWorkspaceOriginalRepoNormalizeMeta(value);
  normalized.projectId=String(value?.projectId||value?.project_id||"");
  return normalized;
};
repoMetaPayload=function(repo){
  return {...projectWorkspaceOriginalRepoMetaPayload(repo),project_id:String(repo.projectId||"")};
};
repoFromCloud=function(doc){
  const normalized=projectWorkspaceOriginalRepoFromCloud(doc);
  const data=doc.data()||{};
  normalized.projectId=String(data.project_id||normalized.projectId||"");
  return normalized;
};
repoDataRef=function(uid,repoId){
  if(!uid||!cloudDataDb)throw new Error("A conta não está ligada ao Supabase.");
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(repoId));
  const projectId=String(repo?.projectId||"");
  if(!projectId)throw new Error("Este repositório ainda não está associado a um projecto.");
  return userCollection("projects",uid).doc(projectId).collection("repository").doc(String(repoId));
};
// Não existe uma lista global de repositórios. Cada um é carregado apenas
// quando o respectivo projecto é aberto.
repoLoadIndexFromCloud=async function(){return true;};

async function ensureRepositoryForProject(projectValue){
  const project=normalizeProject(projectValue);
  const projectId=String(project.id);
  const stableId=projectRepositoryStableId(projectId);
  let repo=projectRepositoryByProject(projectId);
  let created=false;
  const now=new Date().toISOString();
  if(!repo){
    repo=repoNormalizeMeta({
      id:stableId,projectId,name:project.name,slug:repoSlug(project.name)||"projecto",
      description:project.description||"",visibility:"private",
      defaultBranch:"main",currentBranch:"main",
      branches:[{id:"main",name:"main",headCommitId:"",createdAt:now,updatedAt:now}],
      favorite:false,archived:false,fileCount:project.files.length,commitCount:0,
      createdAt:now,updatedAt:now,lastCommitMessage:"",syncState:"local"
    });
    luzacodeRepositories.unshift(repo);
    created=true;
  }else{
    repo.projectId=projectId;
    repo.name=project.name||repo.name;
    repo.description=project.description||repo.description||"";
    repo.archived=false;
  }
  if(!luzacodeRepositories.some(item=>String(item.id)===String(repo.id)))luzacodeRepositories.unshift(repo);
  repoIndexLocal();
  activeRepositoryId=repo.id;
  activeRepositoryBranch=repo.currentBranch||repo.defaultBranch||"main";
  activeRepositoryDetail=repoReadDetailLocal(repo.id,activeRepositoryBranch)||null;

  let cloudMetaExists=false;
  if(currentUser?.uid&&cloudDataDb){
    try{
      const metaSnap=await repoDataRef(currentUser.uid,repo.id).get();
      if(metaSnap.exists){
        cloudMetaExists=true;
        const remote=repoFromCloud(metaSnap);
        remote.projectId=projectId;
        const index=luzacodeRepositories.findIndex(item=>String(item.id)===String(repo.id));
        if(index>=0){
          const local=luzacodeRepositories[index];
          if(repoIsPending(repo.id,currentUser.uid)||Date.parse(local.updatedAt||"")>Date.parse(remote.updatedAt||"")){
            remote.commitList=local.commitList||[];
            luzacodeRepositories[index]=repoNormalizeMeta({...remote,...local,projectId});
          }else luzacodeRepositories[index]=remote;
        }
        repo=luzacodeRepositories.find(item=>String(item.id)===String(repo.id))||remote;
        activeRepositoryId=repo.id;
        activeRepositoryBranch=repo.currentBranch||repo.defaultBranch||"main";
      }
    }catch(error){
      console.warn("Não foi possível consultar o repositório na nuvem. Será usada a cópia local.",error);
    }
  }

  if(!cloudMetaExists&&!activeRepositoryDetail){
    activeRepositoryDetail={
      files:project.files.map(file=>({...file})),
      folders:project.folders.map(folder=>({...folder})),
      branchName:activeRepositoryBranch,
      branches:repo.branches,commits:repo.commitList||[]
    };
    repoSaveDetailLocal(repo.id,activeRepositoryBranch,activeRepositoryDetail);
  }
  if(cloudMetaExists||activeRepositoryDetail){
    const loaded=await repoLoadDetail(repo.id,activeRepositoryBranch);
    if(loaded)activeRepositoryDetail=loaded;
  }
  if(!activeRepositoryDetail){
    activeRepositoryDetail={
      files:project.files.map(file=>({...file})),
      folders:project.folders.map(folder=>({...folder})),
      branchName:activeRepositoryBranch,
      branches:repo.branches,commits:repo.commitList||[]
    };
  }
  activeRepositoryDetail.branches=repo.branches;
  activeRepositoryDetail.commits=activeRepositoryDetail.commits||repo.commitList||[];
  repo.fileCount=activeRepositoryDetail.files.length;

  // Um repositório novo recebe a versão inicial do projecto e o seu primeiro commit.
  if(!cloudMetaExists){
    repoSaveDetailLocal(repo.id,activeRepositoryBranch,activeRepositoryDetail);
    if(currentUser?.uid&&cloudDataDb){
      try{await repoSaveBranchCloud(repo,activeRepositoryBranch,activeRepositoryDetail,currentUser.uid);}
      catch(error){repo.syncState="local";repoPending(repo.id,true,currentUser.uid);}
    }
    if((Number(repo.commitCount)||0)===0){
      await repoCreateCommit("Initial commit");
    }
  }
  repo.projectId=projectId;
  repoIndexLocal();
  projectWorkspaceRepositoryReady=true;
  renderRepositoryList();
  return repo;
}

function projectWorkspaceMountEditor(){
  const editor=$("#write"),host=$("#projectEditorHost");
  if(!editor||!host)return;
  if(!projectEditorHomeMarker&&editor.parentNode){
    projectEditorHomeMarker=document.createComment("LUZACODE project editor home");
    editor.parentNode.insertBefore(projectEditorHomeMarker,editor);
  }
  host.hidden=false;
  if(editor.parentNode!==host)host.appendChild(editor);
  editor.classList.remove("page","active");
  editor.classList.add("project-workspace-editor");
}
function projectWorkspaceUnmountEditor(){
  const editor=$("#write");
  if(!editor)return;
  if(projectEditorHomeMarker?.parentNode){
    projectEditorHomeMarker.parentNode.insertBefore(editor,projectEditorHomeMarker.nextSibling);
  }
  editor.classList.remove("project-workspace-editor","active");
  editor.classList.add("page");
  const host=$("#projectEditorHost");
  if(host)host.hidden=true;
}
function projectWorkspacePopulateSettings(){
  const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId))
    ||(editorProject&&String(editorProject.id)===String(activeProjectWorkspaceId)?editorProject:null);
  if(!project)return;
  $("#projectSettingsName").value=project.name||"";
  $("#projectSettingsDescription").value=project.description||"";
  $("#projectSettingsLanguage").value=project.lang||"html";
}
function projectWorkspaceSyncEditorFromBranch(){
  if(!activeRepositoryDetail||!activeProjectWorkspaceId)return;
  const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
  if(!project)return;
  const branchFiles=repoCopy(activeRepositoryDetail.files||[]);
  const branchFolders=repoCopy(activeRepositoryDetail.folders||[]);
  editorProject=normalizeProject({
    ...project,id:project.id,name:project.name,description:project.description||"",
    files:branchFiles,folders:branchFolders,
    code:branchFiles.find(file=>getFileExtension(file.name)==="html")?.content||branchFiles[0]?.content||""
  });
  currentProjectId=String(project.id);
  activeFileId=String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"");
  selectedFolderId=null;
  window.openFileIds=activeFileId?[activeFileId]:[];
  $("#projectName").value=project.name;
  $("#language").value=editorProject.lang||project.lang||"html";
  showFileInEditor(getFileById(activeFileId));
  updateLines();renderFileSystem();
  editorDirty=false;
  resetEditorHistory();
}
function setProjectArea(area,options={}){
  const valid=["deploy","database","editor","repository","ai","settings"];
  if(!valid.includes(area))return;
  const previousArea=projectWorkspaceArea;
  if(projectWorkspaceOpen&&projectWorkspaceArea==="editor"&&area!=="editor"&&editorDirty&&!options.skipSave){
    if(!confirm("Existem alterações por guardar neste projecto. Guardar antes de mudar de área?"))return;
    Promise.resolve(saveProject()).then(saved=>{
      if(saved||!editorDirty)setProjectArea(area,{...options,skipSave:true});
    });
    return;
  }
  projectWorkspaceArea=area;
  $$(".project-nav-item[data-project-area]").forEach(button=>{
    const active=button.dataset.projectArea===area;
    button.classList.toggle("active",active);
    button.setAttribute("aria-current",active?"page":"false");
  });
  $$(".project-module[data-project-module]").forEach(module=>{
    module.hidden=module.dataset.projectModule!==area;
  });
  const editorHost=$("#projectEditorHost");
  if(editorHost){
    editorHost.hidden=area!=="editor";
    if(area==="editor"){
      if(previousArea!=="editor"&&projectWorkspaceRepositoryReady)projectWorkspaceSyncEditorFromBranch();
      projectWorkspaceMountEditor();
    }
  }
  if(area==="repository"&&projectWorkspaceRepositoryReady){
    renderRepositoryDetail();
    repoSetSyncStatus(activeRepositoryDetail?.branchName?"Branch "+activeRepositoryDetail.branchName:"Repositório pronto",activeRepositoryDetail?"synced":"local");
  }
  if(area==="settings")projectWorkspacePopulateSettings();
  if(area==="database")void projectDatabaseLoadConnections();
  if(area==="deploy")void projectDeployLoad();
  const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
  if($("#projectWorkspaceState"))$("#projectWorkspaceState").textContent=area==="editor"?"Editor principal":area==="repository"?"Repositório privado":area==="database"?"Bases de dados":area==="deploy"?"Serviços de deploy":area==="ai"?"Assistente do projecto":"Preferências do projecto";
  window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-project-area]").forEach(button=>button.addEventListener("click",()=>setProjectArea(button.dataset.projectArea)));
async function enterProjectWorkspace(projectId,returnPage){
  const project=projects.find(item=>String(item.id)===String(projectId));
  if(!project)return false;
  activeProjectWorkspaceId=String(project.id);
  projectWorkspaceReturnPage=["home","projects","favorites","edit"].includes(returnPage)?returnPage:"projects";
  projectWorkspaceOpen=true;
  document.body.classList.add("project-workspace-open");
  $$(".page").forEach(page=>page.classList.remove("active"));
  $("#project-workspace")?.classList.add("active");
  $("#projectWorkspaceName").textContent=project.name||"Meu projecto";
  projectWorkspaceMountEditor();
  setProjectArea("editor",{skipSave:true});
  projectWorkspaceRepositoryReady=false;
  if($("#projectWorkspaceState"))$("#projectWorkspaceState").textContent="A preparar repositório…";
  try{
    await ensureRepositoryForProject(project);
    if(projectWorkspaceOpen&&String(activeProjectWorkspaceId)===String(projectId)){
      projectWorkspaceRepositoryReady=true;
      projectWorkspaceSyncEditorFromBranch();
      if(projectWorkspaceArea==="repository")renderRepositoryDetail();
    }
  }catch(error){
    console.error("Não foi possível preparar o repositório do projecto:",error);
    if($("#projectWorkspaceState"))$("#projectWorkspaceState").textContent="Repositório local disponível";
    toast("O projecto abriu, mas o repositório não conseguiu sincronizar. A cópia local foi preservada.");
  }
  return true;
}
async function closeProjectWorkspace(destination){
  if(!projectWorkspaceOpen)return false;
  if(editorDirty){
    if(!confirm("Existem alterações por guardar neste projecto. Guardar antes de sair?"))return false;
    const saved=await saveProject();
    if(!saved&&editorDirty)return false;
  }
  const target=destination||projectWorkspaceReturnPage||"projects";
  projectWorkspaceOpen=false;
  projectWorkspaceRepositoryReady=false;
  document.body.classList.remove("project-workspace-open");
  $("#project-workspace")?.classList.remove("active");
  projectWorkspaceUnmountEditor();
  const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
  if(project)activeRepositoryId=null;
  activeProjectWorkspaceId=null;
  activeRepositoryDetail=null;
  activeRepositoryBranch="main";
  repositoryEditorLoaded=false;
  repoRenderEditorMode();
  projectWorkspaceOriginalShowPage(target);
  return true;
}
$("#projectWorkspaceBack")?.addEventListener("click",()=>{void closeProjectWorkspace();});
showPage=function(id){
  if(projectWorkspaceOpen){
    if(id==="write"){setProjectArea("editor");return;}
    if(id==="project-workspace"){setProjectArea(projectWorkspaceArea);return;}
    void closeProjectWorkspace(id);
    return;
  }
  projectWorkspaceOriginalShowPage(id);
};
openProject=async function(id){
  const returnPage=projectWorkspaceOpen?projectWorkspaceReturnPage:($(".page.active")?.id||"projects");
  const result=await projectWorkspaceOriginalOpenProject(id);
  if(!result)return false;
  const projectId=String(currentProjectId||id);
  return enterProjectWorkspace(projectId,returnPage);
};

// Guardar o editor principal actualiza também a working tree do repositório
// associado. Em branches que não sejam a branch por omissão, o projecto-base
// não é substituído: a gravação fica limitada à branch seleccionada.
saveProject=async function(){
  if(projectWorkspaceOpen&&activeProjectWorkspaceId&&activeRepositoryId){
    const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
    if(repo&&activeRepositoryBranch!==repo.defaultBranch){
      flushPendingTextHistory();
      syncTextareaToActiveFile();
      const ok=await repoSaveWorkingTree(repo.id,activeRepositoryBranch,editorProject.files,editorProject.folders);
      editorDirty=false;syncHistoryBaseline();
      toast(ok?"Alterações guardadas na branch "+activeRepositoryBranch+".":"Cópia local guardada; sincronização pendente.");
      return ok;
    }
    const saved=await projectWorkspaceOriginalSaveProject();
    const latest=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
    if(latest&&repo){
      const files=editorProject?.files||latest.files||[];
      const folders=editorProject?.folders||latest.folders||[];
      const synced=await repoSaveWorkingTree(repo.id,repo.defaultBranch||"main",files,folders);
      repo.fileCount=files.length;
      repo.projectId=String(latest.id);
      repoIndexLocal();
      if(!synced)repoSetSyncStatus("Projecto guardado · repositório pendente","local");
    }
    return saved;
  }
  return projectWorkspaceOriginalSaveProject();
};

// O editor muda para a árvore da branch escolhida e volta à branch do projecto
// sem misturar o conteúdo das diferentes versões.
const projectWorkspaceOriginalRepoSwitchBranch=repoSwitchBranch;
repoSwitchBranch=async function(name){
  if(projectWorkspaceOpen&&editorDirty){
    if(!confirm("Guardar as alterações do editor antes de mudar de branch?")){renderRepositoryDetail();return;}
    const saved=await saveProject();
    if(!saved&&editorDirty)return;
  }
  await projectWorkspaceOriginalRepoSwitchBranch(name);
  if(projectWorkspaceOpen)projectWorkspaceSyncEditorFromBranch();
};
const projectWorkspaceOriginalRepoCreateBranch=repoCreateBranch;
repoCreateBranch=async function(){
  if(projectWorkspaceOpen&&editorDirty){
    const saved=await saveProject();
    if(!saved&&editorDirty)return;
  }
  await projectWorkspaceOriginalRepoCreateBranch();
};
const projectWorkspaceOriginalRepoRestoreCommit=repoRestoreCommit;
repoRestoreCommit=async function(id){
  await projectWorkspaceOriginalRepoRestoreCommit(id);
  if(projectWorkspaceOpen)projectWorkspaceSyncEditorFromBranch();
};

// Abrir um ficheiro na área de repositório leva directamente ao editor principal.
const projectWorkspaceOriginalRepoOpenInEditor=repoOpenInEditor;
repoOpenInEditor=async function(){
  if(projectWorkspaceOpen){setProjectArea("editor");projectWorkspaceSyncEditorFromBranch();return;}
  return projectWorkspaceOriginalRepoOpenInEditor.apply(this,arguments);
};

$("#projectSettingsForm")?.addEventListener("submit",async event=>{
  event.preventDefault();
  const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
  if(!project)return;
  const name=$("#projectSettingsName").value.trim();
  if(!name){toast("Indique o nome do projecto.");return;}
  project.name=name;
  project.description=$("#projectSettingsDescription").value.trim();
  project.lang=$("#projectSettingsLanguage").value||"html";
  project.updated=new Date().toISOString();
  if(editorProject&&String(editorProject.id)===String(project.id)){
    editorProject.name=project.name;editorProject.description=project.description;editorProject.lang=project.lang;
  }
  $("#projectWorkspaceName").textContent=project.name;
  $("#projectName").value=project.name;$("#language").value=project.lang;
  const repo=projectRepositoryByProject(project.id);
  if(repo){
    repo.name=project.name;repo.slug=repoSlug(project.name)||repo.slug;
    repo.description=project.description;repo.updatedAt=project.updated;
    repoPending(repo.id,true,currentUser?.uid);
    try{
      if(currentUser?.uid&&cloudDataDb){
        await repoDataRef(currentUser.uid,repo.id).set(repoMetaPayload(repo),{merge:true});
        repoRefreshRemoteState(repo,currentUser.uid);
      }
    }catch(error){repo.syncState="local";}
    repoIndexLocal();
  }
  storeProjects();
  if(currentUser?.uid)void syncProjectToCloud(project);
  renderProjects();
  toast("Definições do projecto guardadas.");
});

const projectProviderLabels={
  cloudflare:"Cloudflare",netlify:"Netlify",vercel:"Vercel",render:"Render",
  supabase:"Supabase",firebase:"Firebase",neon:"Neon",mongodb:"MongoDB"
};
function showProjectProviderNotice(provider,type){
  const notice=$("#projectProviderNotice");
  if(!notice)return;
  const label=projectProviderLabels[provider]||provider;
  const phase=type==="database"?"Fase 4 — Sistema de bases de dados":"Fase 5 — Sistema de Deploy";
  notice.innerHTML='<strong>'+escapeHtml(label)+' — ligação ainda não configurada</strong><br>'+
    'A opção de conexão está preparada nesta área. A ligação real será activada na '+phase+', com autenticação e armazenamento seguro no servidor. Não introduza chaves privadas ou tokens nesta pré-visualização.'+
    '<button type="button" class="project-provider-notice-close" data-close-provider-notice aria-label="Fechar aviso">×</button>';
  notice.hidden=false;
}
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-provider-connect]");
  if(button){
    if(button.dataset.databaseProvider)return;
    showProjectProviderNotice(button.dataset.providerConnect,button.dataset.providerType||"");
    return;
  }
  if(event.target.closest("[data-close-provider-notice]")){
    const notice=$("#projectProviderNotice");if(notice)notice.hidden=true;
  }
});


// =========================================================
// FASE 4 — Gestor de ligações de bases de dados
// As credenciais são enviadas apenas à API segura do servidor.
// Não são guardadas em localStorage nem devolvidas pela API.
// =========================================================
const projectDatabaseProviderNames={
  supabase:"Supabase",firebase:"Firebase",neon:"Neon",mongodb:"MongoDB"
};
let projectDatabaseConnections=[];
let projectDatabaseCurrentProvider="";
let projectDatabaseModalReturnFocus=null;

function projectDatabaseShowFeedback(message,isError){
  const box=$("#databaseConnectionFeedback");
  if(!box)return;
  box.textContent=String(message||"");
  box.hidden=!message;
  box.classList.toggle("is-error",!!isError);
  box.classList.toggle("is-success",!isError&&!!message);
}

function projectDatabaseFormField(id,label,type,placeholder,help,required){
  return '<div class="provider-form-field">'+
    '<label for="'+escapeHtml(id)+'">'+escapeHtml(label)+(required?' <span aria-hidden="true">*</span>':'')+'</label>'+
    '<input id="'+escapeHtml(id)+'" name="'+escapeHtml(id)+'" type="'+escapeHtml(type)+'" placeholder="'+escapeHtml(placeholder||'')+'" autocomplete="off" spellcheck="false" '+(required?'required':'')+'>'+
    (help?'<small>'+escapeHtml(help)+'</small>':'')+
  '</div>';
}

function projectDatabaseBuildFields(provider){
  if(provider==="supabase"){
    return projectDatabaseFormField("supabaseUrl","URL do projecto","url","https://o-teu-projecto.supabase.co","Encontra este endereço nas definições do projecto Supabase.",true)+
      projectDatabaseFormField("supabaseKey","Chave publishable ou anon","password","sb_publishable_…","Não uses sb_secret_ nem service_role. A chave pública trabalha em conjunto com as políticas RLS.",true);
  }
  if(provider==="firebase"){
    return projectDatabaseFormField("firebaseProjectId","Project ID","text","meu-projecto-firebase","ID do projecto na configuração da aplicação Web.",true)+
      projectDatabaseFormField("firebaseApiKey","API Key Web","password","AIza…","A API key Web do Firebase é pública por desenho. A segurança depende das regras e da autenticação.",true)+
      projectDatabaseFormField("firebaseAuthDomain","Auth Domain","text","meu-projecto.firebaseapp.com","Campo authDomain da configuração Web.",false)+
      projectDatabaseFormField("firebaseAppId","App ID","text","1:123456789:web:…","Campo appId da configuração Web.",false)+
      projectDatabaseFormField("firebaseMessagingSenderId","Messaging Sender ID","text","123456789","Opcional — campo messagingSenderId.",false)+
      projectDatabaseFormField("firebaseStorageBucket","Storage Bucket","text","meu-projecto.firebasestorage.app","Opcional — campo storageBucket.",false);
  }
  if(provider==="neon"){
    return projectDatabaseFormField("neonConnectionString","Connection string PostgreSQL do Neon","password","postgresql://utilizador:palavra-passe@ep-…neon.tech/nome_db?sslmode=require","Usa uma role de base de dados com permissões limitadas. O valor será cifrado no servidor.",true);
  }
  if(provider==="mongodb"){
    return projectDatabaseFormField("mongoConnectionString","Connection string MongoDB Atlas","password","mongodb+srv://utilizador:palavra-passe@cluster…mongodb.net/nome_db","Usa um utilizador de base de dados com permissões limitadas e TLS activo. O valor será cifrado no servidor.",true);
  }
  return "";
}

function projectDatabaseOpenModal(provider){
  if(!projectDatabaseProviderNames[provider])return;
  const modal=$("#databaseConnectionModal");
  const title=$("#databaseConnectionTitle");
  const description=$("#databaseConnectionDescription");
  const fields=$("#databaseConnectionFields");
  const submit=$("#saveDatabaseConnection");
  if(!modal||!fields)return;
  projectDatabaseCurrentProvider=provider;
  projectDatabaseModalReturnFocus=document.activeElement;
  title.textContent="Conectar "+projectDatabaseProviderNames[provider];
  description.textContent=provider==="firebase"
    ?"Introduza a configuração Web pública do Firebase que pretende usar neste projecto."
    :"Introduza os dados de ligação do "+projectDatabaseProviderNames[provider]+".";
  fields.innerHTML=projectDatabaseBuildFields(provider);
  projectDatabaseShowFeedback("",false);
  submit.disabled=false;
  submit.textContent="Testar e conectar";
  modal.hidden=false;
  document.body.classList.add("provider-modal-open");
  const first=fields.querySelector("input");
  if(first)first.focus();
}

function projectDatabaseCloseModal(){
  const modal=$("#databaseConnectionModal");
  if(!modal)return;
  modal.hidden=true;
  document.body.classList.remove("provider-modal-open");
  projectDatabaseCurrentProvider="";
  const fields=$("#databaseConnectionFields");
  if(fields)fields.replaceChildren();
  projectDatabaseShowFeedback("",false);
  if(projectDatabaseModalReturnFocus&&typeof projectDatabaseModalReturnFocus.focus==="function")projectDatabaseModalReturnFocus.focus();
  projectDatabaseModalReturnFocus=null;
}

const PROJECT_DATABASE_API_ENDPOINT="https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev/api/database";

async function projectDatabaseRequest(method,body){
  const user=currentUser;
  if(!user||typeof user.getIdToken!=="function")throw new Error("Inicie sessão novamente no LUZACODE.");
  const projectId=String(activeProjectWorkspaceId||"");
  if(!projectId)throw new Error("Abra primeiro um projecto.");
  const send=async forceRefresh=>{
    const token=await user.getIdToken(!!forceRefresh);
    const endpoint=new URL(PROJECT_DATABASE_API_ENDPOINT);
    const options={method:method,credentials:"omit",cache:"no-store",headers:{"Authorization":"Bearer "+token,"Accept":"application/json"}};
    if(method==="GET")endpoint.searchParams.set("projectId",projectId);
    else if(method==="POST"){
      options.headers["Content-Type"]="application/json";
      options.body=JSON.stringify({...body,projectId:projectId});
    }else throw new Error("Método não permitido para a API de bases de dados.");
    return fetch(endpoint.toString(),options);
  };
  let response=await send(false);
  if(response.status===401)response=await send(true);
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.error||"Não foi possível contactar o serviço de bases de dados.");
  return data;
}

function projectDatabaseStateLabel(connection){
  if(connection.status==="needs_attention")return "Precisa de atenção";
  if(connection.verificationLevel==="configuration")return "Configuração aceite";
  return "Ligação verificada";
}

function projectDatabaseRenderConnections(){
  const list=$("#databaseConnectionsList");
  if(!list)return;
  const byProvider=new Map(projectDatabaseConnections.map(item=>[item.provider,item]));
  $$("[data-database-provider-state]").forEach(element=>{
    const connection=byProvider.get(element.dataset.databaseProviderState);
    element.textContent=connection?(connection.status==="connected"?"Ligado":"Verificar"):"Não ligado";
    element.classList.toggle("is-connected",!!connection&&connection.status==="connected");
    element.classList.toggle("is-warning",!!connection&&connection.status!=="connected");
  });
  $$("[data-database-provider]").forEach(button=>{
    const connection=byProvider.get(button.dataset.databaseProvider);
    button.textContent=connection?"Gerir ligação":"Conectar";
  });
  if(!projectDatabaseConnections.length){
    list.innerHTML='<div class="database-connections-empty"><strong>Ainda não há bases de dados ligadas.</strong><span>Escolha um dos quatro serviços acima e carregue em Conectar.</span></div>';
    return;
  }
  list.innerHTML=projectDatabaseConnections.map(connection=>{
    const name=projectDatabaseProviderNames[connection.provider]||connection.provider;
    const detail=connection.provider==="firebase"
      ?"Regras do Firestore verificadas durante a utilização da aplicação."
      :(connection.databaseName?connection.databaseName+" · ":"")+connection.endpointHost;
    const verification=connection.verificationLevel==="configuration"
      ?"Configuração aceite; confirmar a correspondência entre Project ID e chave, além das regras Firestore."
      :"Autenticação ao serviço confirmada.";
    const when=connection.lastTestedAt?new Date(connection.lastTestedAt).toLocaleString("pt-PT"):"Ainda não testada";
    return '<article class="database-connection-item">'+
      '<div class="database-connection-main"><div><strong>'+escapeHtml(name)+'</strong><small>'+escapeHtml(detail)+'</small></div>'+
      '<span class="database-connection-status '+(connection.status==="connected"?"is-connected":"is-warning")+'">'+escapeHtml(projectDatabaseStateLabel(connection))+'</span></div>'+
      '<p>'+escapeHtml(verification)+'</p>'+
      '<div class="database-connection-footer"><small>Último teste: '+escapeHtml(when)+'</small><div>'+
      '<button type="button" class="secondary" data-database-action="retest" data-database-provider-action="'+escapeHtml(connection.provider)+'">Testar</button>'+
      '<button type="button" class="danger" data-database-action="disconnect" data-database-provider-action="'+escapeHtml(connection.provider)+'">Desligar</button>'+
      '</div></div></article>';
  }).join("");
}

async function projectDatabaseLoadConnections(){
  const list=$("#databaseConnectionsList");
  if(!list||!activeProjectWorkspaceId)return;
  list.innerHTML='<div class="database-connections-empty">A carregar ligações deste projecto…</div>';
  const refresh=$("#refreshDatabaseConnections");
  if(refresh)refresh.disabled=true;
  try{
    const data=await projectDatabaseRequest("GET");
    projectDatabaseConnections=Array.isArray(data.connections)?data.connections:[];
    projectDatabaseRenderConnections();
  }catch(error){
    projectDatabaseConnections=[];
    list.innerHTML='<div class="database-connections-empty is-error">'+escapeHtml(error.message||"Não foi possível carregar as ligações.")+'</div>';
  }finally{
    if(refresh)refresh.disabled=false;
  }
}

function projectDatabaseCollectCredentials(provider){
  const value=id=>String($("#"+id)?.value||"").trim();
  if(provider==="supabase")return {url:value("supabaseUrl"),publishableKey:value("supabaseKey")};
  if(provider==="firebase")return {
    projectId:value("firebaseProjectId"),apiKey:value("firebaseApiKey"),
    authDomain:value("firebaseAuthDomain"),appId:value("firebaseAppId"),
    messagingSenderId:value("firebaseMessagingSenderId"),storageBucket:value("firebaseStorageBucket")
  };
  if(provider==="neon")return {connectionString:value("neonConnectionString")};
  if(provider==="mongodb")return {connectionString:value("mongoConnectionString")};
  throw new Error("Fornecedor desconhecido.");
}

async function projectDatabaseSaveConnection(event){
  event.preventDefault();
  const provider=projectDatabaseCurrentProvider;
  if(!provider)return;
  const button=$("#saveDatabaseConnection");
  button.disabled=true;
  button.textContent="A testar ligação…";
  projectDatabaseShowFeedback("A verificar a ligação com o fornecedor. As credenciais não ficam guardadas se o teste falhar.",false);
  try{
    const credentials=projectDatabaseCollectCredentials(provider);
    const result=await projectDatabaseRequest("POST",{action:"connect",provider:provider,credentials:credentials});
    projectDatabaseConnections=Array.isArray(result.connections)?result.connections:[];
    projectDatabaseRenderConnections();
    projectDatabaseShowFeedback(result.connection?.message||"Ligação configurada com sucesso.",false);
    toast(projectDatabaseProviderNames[provider]+" ligado ao projecto.");
    projectDatabaseCloseModal();
  }catch(error){
    projectDatabaseShowFeedback(error.message||"Não foi possível ligar a base de dados.",true);
  }finally{
    button.disabled=false;
    button.textContent="Testar e conectar";
  }
}

async function projectDatabaseRunAction(action,provider){
  if(!provider||!["retest","disconnect"].includes(action))return;
  if(action==="disconnect"&&!confirm("Desligar "+projectDatabaseProviderNames[provider]+" deste projecto? A configuração cifrada será removida do LUZACODE."))return;
  const buttons=$$('[data-database-provider-action="'+provider+'"]');
  buttons.forEach(button=>button.disabled=true);
  try{
    const result=await projectDatabaseRequest("POST",{action:action==="retest"?"retest":"disconnect",provider:provider});
    projectDatabaseConnections=Array.isArray(result.connections)?result.connections:[];
    projectDatabaseRenderConnections();
    if(action==="retest")toast(projectDatabaseProviderNames[provider]+" — teste concluído.");
    else toast(projectDatabaseProviderNames[provider]+" desligado deste projecto.");
  }catch(error){
    toast(error.message||"Não foi possível concluir a operação.");
    await projectDatabaseLoadConnections();
  }finally{
    buttons.forEach(button=>button.disabled=false);
  }
}

document.addEventListener("click",event=>{
  const connectButton=event.target.closest("[data-database-provider]");
  if(connectButton){
    projectDatabaseOpenModal(connectButton.dataset.databaseProvider);
    return;
  }
  const actionButton=event.target.closest("[data-database-action]");
  if(actionButton){
    void projectDatabaseRunAction(actionButton.dataset.databaseAction,actionButton.dataset.databaseProviderAction);
    return;
  }
  if(event.target.closest("#refreshDatabaseConnections")){
    void projectDatabaseLoadConnections();
    return;
  }
  if(event.target.closest("[data-close-database-modal]"))projectDatabaseCloseModal();
});

$("#databaseConnectionForm")?.addEventListener("submit",projectDatabaseSaveConnection);
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!$("#databaseConnectionModal")?.hidden)projectDatabaseCloseModal();
});



// =========================================================
// FASE 5 — Gestor de Deploy por projecto
// Tokens externos enviados apenas à API segura e cifrados no servidor.
// =========================================================
const projectDeployProviderNames={
  cloudflare:"Cloudflare Pages",netlify:"Netlify",vercel:"Vercel",render:"Render"
};
let projectDeployConnections=[];
let projectDeployHistory=[];
let projectDeployCurrentProvider="";
let projectDeployModalReturnFocus=null;
let projectDeployBusy=false;

function projectDeployShowFeedback(message,isError){
  const box=$("#deployConnectionFeedback");
  if(!box)return;
  box.textContent=String(message||"");
  box.hidden=!message;
  box.classList.toggle("is-error",!!isError);
  box.classList.toggle("is-success",!isError&&!!message);
}

function projectDeployField(id,label,type,placeholder,help,required){
  return '<div class="provider-form-field">'+
    '<label for="'+escapeHtml(id)+'">'+escapeHtml(label)+(required?' <span aria-hidden="true">*</span>':'')+'</label>'+
    '<input id="'+escapeHtml(id)+'" name="'+escapeHtml(id)+'" type="'+escapeHtml(type)+'" placeholder="'+escapeHtml(placeholder||'')+'" autocomplete="off" spellcheck="false" '+(required?'required':'')+'>'+
    (help?'<small>'+escapeHtml(help)+'</small>':'')+
  '</div>';
}

function projectDeployBuildFields(provider){
  if(provider==="cloudflare"){
    return projectDeployField("deployCloudflareToken","API Token do Cloudflare","password","Token com Pages Edit","Crie um token limitado à conta e ao acesso Cloudflare Pages. Não uses a Global API Key.",true)+
      projectDeployField("deployCloudflareAccount","Account ID","text","32 caracteres hexadecimais","Encontra o Account ID no painel da conta Cloudflare.",true)+
      projectDeployField("deployCloudflareProject","Nome do projecto Pages","text","meu-projecto-luza","Se o projecto Pages não existir, o LUZACODE tenta criá-lo com este nome.",true);
  }
  if(provider==="netlify"){
    return projectDeployField("deployNetlifyToken","Personal access token","password","Token de acesso Netlify","Usa um token de acesso com permissão para consultar sites e criar deployments.",true)+
      projectDeployField("deployNetlifySite","Nome do site","text","meu-projecto-luza","O LUZACODE procura um site com este nome e cria-o se ainda não existir.",true);
  }
  if(provider==="vercel"){
    return projectDeployField("deployVercelToken","Access Token","password","Token de acesso Vercel","O token precisa de permissão para criar projectos e deployments na conta/equipa.",true)+
      projectDeployField("deployVercelProject","Nome do projecto","text","meu-projecto-luza","O projecto será criado na Vercel se ainda não existir.",true)+
      projectDeployField("deployVercelTeam","Team ID (opcional)","text","team_…","Preenche apenas quando pretenderes publicar numa equipa específica.",false);
  }
  if(provider==="render"){
    return projectDeployField("deployRenderToken","API Key","password","API key Render","Usa uma chave com acesso ao serviço que pretendes publicar.",true)+
      projectDeployField("deployRenderService","Service ID","text","srv-…","ID de um serviço Render já existente e ligado a um repositório Git.",true)+
      '<div class="deploy-render-modal-note">O Render não recebe os ficheiros internos do editor através desta API. Esta ligação apenas dispara um novo deployment da origem Git que já está configurada no serviço Render.</div>';
  }
  return "";
}

function projectDeployOpenModal(provider){
  if(!projectDeployProviderNames[provider])return;
  const modal=$("#deployConnectionModal"),fields=$("#deployConnectionFields");
  if(!modal||!fields)return;
  projectDeployCurrentProvider=provider;
  projectDeployModalReturnFocus=document.activeElement;
  $("#deployConnectionTitle").textContent="Conectar "+projectDeployProviderNames[provider];
  $("#deployConnectionDescription").textContent=provider==="render"
    ?"Liga um serviço Render que já tenha uma origem Git configurada."
    :"Introduza os dados de acesso para ligar "+projectDeployProviderNames[provider]+" a este projecto.";
  fields.innerHTML=projectDeployBuildFields(provider);
  projectDeployShowFeedback("",false);
  $("#saveDeployConnection").disabled=false;
  $("#saveDeployConnection").textContent="Testar e conectar";
  modal.hidden=false;
  document.body.classList.add("provider-modal-open");
  const first=fields.querySelector("input");
  if(first)first.focus();
}

function projectDeployCloseModal(){
  const modal=$("#deployConnectionModal");
  if(!modal)return;
  modal.hidden=true;
  $("#deployConnectionFields").innerHTML="";
  projectDeployShowFeedback("",false);
  document.body.classList.remove("provider-modal-open");
  projectDeployCurrentProvider="";
  if(projectDeployModalReturnFocus&&typeof projectDeployModalReturnFocus.focus==="function")projectDeployModalReturnFocus.focus();
  projectDeployModalReturnFocus=null;
}

async function projectDeployRequest(method,body){
  const user=firebaseAuth?.currentUser||currentUser;
  if(!user||typeof user.getIdToken!=="function")throw new Error("Inicie sessão novamente no LUZACODE.");
  const projectId=String(activeProjectWorkspaceId||"");
  if(!projectId)throw new Error("Abra primeiro um projecto.");
  const endpoint="https://luzacode-database-api-fase5-preview.vbestofadosclean.workers.dev/api/deploy";
  const send=async forceRefresh=>{
    const token=await user.getIdToken(!!forceRefresh);
    const options={method:method,headers:{"Authorization":"Bearer "+token,"Accept":"application/json"}};
    let url=endpoint+"?projectId="+encodeURIComponent(projectId);
    if(method==="POST"){
      options.headers["Content-Type"]="application/json";
      options.body=JSON.stringify({...body,projectId:projectId});
      url=endpoint;
    }
    return fetch(url,options);
  };
  let response=await send(false);
  if(response.status===401)response=await send(true);
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.error||"Não foi possível contactar o serviço de Deploy.");
  return data;
}

function projectDeployCollectCredentials(provider){
  const value=id=>String($("#"+id)?.value||"").trim();
  if(provider==="cloudflare")return {apiToken:value("deployCloudflareToken"),accountId:value("deployCloudflareAccount"),projectName:value("deployCloudflareProject")};
  if(provider==="netlify")return {apiToken:value("deployNetlifyToken"),siteName:value("deployNetlifySite")};
  if(provider==="vercel")return {apiToken:value("deployVercelToken"),projectName:value("deployVercelProject"),teamId:value("deployVercelTeam")};
  if(provider==="render")return {apiToken:value("deployRenderToken"),serviceId:value("deployRenderService")};
  throw new Error("Fornecedor desconhecido.");
}

function projectDeployStatusText(status){
  const value=String(status||"").toLowerCase();
  if(["ready","success","deployed","active","live"].includes(value))return "Publicado";
  if(["error","failed","failure","canceled","cancelled"].includes(value))return "Falhou";
  if(["queued","building","processing","uploading","preparing","created","pending"].includes(value))return "Em processamento";
  if(value==="triggered")return "Disparado";
  return status||"Enviado";
}

function projectDeployRender(){
  const list=$("#deployConnectionsList"),history=$("#deployHistoryList"),select=$("#deployTargetProvider");
  const connected=new Map(projectDeployConnections.map(item=>[item.provider,item]));
  $$("[data-deploy-provider-state]").forEach(element=>{
    const item=connected.get(element.dataset.deployProviderState);
    element.textContent=item?(item.status==="connected"?"Ligado":"Verificar"):"Não ligado";
    element.classList.toggle("is-connected",!!item&&item.status==="connected");
    element.classList.toggle("is-warning",!!item&&item.status!=="connected");
  });
  $$("[data-deploy-provider]").forEach(button=>{
    button.textContent=connected.has(button.dataset.deployProvider)?"Gerir ligação":"Conectar";
  });
  if(select){
    const selected=select.value;
    select.innerHTML=projectDeployConnections.length
      ?projectDeployConnections.map(item=>'<option value="'+escapeHtml(item.provider)+'">'+escapeHtml(projectDeployProviderNames[item.provider]||item.provider)+' · '+escapeHtml(item.targetName||"ligado")+'</option>').join("")
      :'<option value="">Conecte um serviço primeiro</option>';
    if(projectDeployConnections.some(item=>item.provider===selected))select.value=selected;
  }
  const deployButton=$("#deployCurrentProject");
  if(deployButton)deployButton.disabled=projectDeployBusy||!projectDeployConnections.length;
  if(list){
    if(!projectDeployConnections.length){
      list.innerHTML='<div class="deploy-empty"><strong>Ainda não há serviços conectados.</strong><span>Escolhe um dos quatro fornecedores acima para começar.</span></div>';
    }else{
      list.innerHTML=projectDeployConnections.map(item=>{
        const status=item.status==="connected"?"Ligado":"Precisa de atenção";
        const detail=item.provider==="render"
          ?"Serviço existente · deployment através da origem Git ligada"
          :"Destino: "+(item.targetName||item.targetId||"configurado");
        return '<article class="deploy-connection-item">'+
          '<div class="deploy-connection-main"><div><strong>'+escapeHtml(item.displayName||projectDeployProviderNames[item.provider]||item.provider)+'</strong><small>'+escapeHtml(detail)+'</small></div>'+
          '<span class="deploy-connection-status '+(item.status==="connected"?"is-connected":"is-warning")+'">'+escapeHtml(status)+'</span></div>'+
          '<div class="deploy-connection-footer"><small>Último teste: '+escapeHtml(item.lastTestedAt?new Date(item.lastTestedAt).toLocaleString("pt-PT"):"Ainda não testado")+'</small><div>'+
          '<button type="button" class="secondary" data-deploy-action="retest" data-deploy-provider-action="'+escapeHtml(item.provider)+'">Testar</button>'+
          '<button type="button" class="danger" data-deploy-action="disconnect" data-deploy-provider-action="'+escapeHtml(item.provider)+'">Desligar</button>'+
          '</div></div></article>';
      }).join("");
    }
  }
  if(history){
    if(!projectDeployHistory.length){
      history.innerHTML='<div class="deploy-empty">Ainda não existem publicações neste projecto.</div>';
    }else{
      history.innerHTML=projectDeployHistory.map(item=>{
        const date=item.createdAt?new Date(item.createdAt).toLocaleString("pt-PT"):"";
        const name=projectDeployProviderNames[item.provider]||item.provider;
        const safeUrl=/^https?:\/\//i.test(String(item.url||""))?String(item.url):"";
        const link=safeUrl?'<a href="'+escapeHtml(safeUrl)+'" target="_blank" rel="noopener noreferrer">Abrir publicação</a>':"";
        return '<article class="deploy-history-item"><div class="deploy-history-main"><div><strong>'+escapeHtml(name)+' · '+escapeHtml(item.targetName||"projecto")+'</strong><small>'+escapeHtml(item.environment==="production"?"Produção":"Pré-visualização")+' · '+escapeHtml(item.branchName||"main")+' · '+escapeHtml(date)+'</small></div>'+
          '<span class="deploy-connection-status '+(["ready","success","deployed","active","live"].includes(String(item.status||"").toLowerCase())?"is-connected":"is-warning")+'">'+escapeHtml(projectDeployStatusText(item.status))+'</span></div>'+
          '<p>'+escapeHtml(item.message||"Deployment submetido ao fornecedor.")+'</p><div class="deploy-history-link">'+link+(item.deploymentId?'<small>ID: '+escapeHtml(item.deploymentId)+'</small>':"")+'</div></article>';
      }).join("");
    }
  }
  projectDeployUpdateModeNotice();
}

function projectDeployUpdateModeNotice(){
  const provider=$("#deployTargetProvider")?.value||"";
  const environment=$("#deployEnvironment");
  const notice=$("#deployProviderNotice");
  if(!environment||!notice)return;
  const render=provider==="render";
  environment.disabled=render;
  if(render){
    notice.textContent="Render irá publicar a origem Git já configurada no serviço selecionado. Não irá enviar os ficheiros da branch actual do LUZACODE. A integração Git do repositório interno fica para uma fase futura.";
    notice.hidden=false;
  }else{
    notice.textContent="";
    notice.hidden=true;
    notice.classList.remove("is-error");
  }
}

async function projectDeployLoad(){
  if(!activeProjectWorkspaceId)return;
  const list=$("#deployConnectionsList"),history=$("#deployHistoryList"),refresh=$("#refreshDeployConnections");
  if(list)list.innerHTML='<div class="deploy-empty">A carregar serviços conectados…</div>';
  if(history)history.innerHTML='<div class="deploy-empty">A carregar histórico…</div>';
  if(refresh)refresh.disabled=true;
  try{
    const data=await projectDeployRequest("GET");
    projectDeployConnections=Array.isArray(data.connections)?data.connections:[];
    projectDeployHistory=Array.isArray(data.history)?data.history:[];
    projectDeployRender();
  }catch(error){
    projectDeployConnections=[];projectDeployHistory=[];
    if(list)list.innerHTML='<div class="deploy-empty is-error">'+escapeHtml(error.message||"Não foi possível carregar serviços.")+'</div>';
    if(history)history.innerHTML='<div class="deploy-empty">Histórico indisponível.</div>';
    projectDeployRender();
  }finally{if(refresh)refresh.disabled=false;}
}

async function projectDeploySaveConnection(event){
  event.preventDefault();
  const provider=projectDeployCurrentProvider;
  if(!provider)return;
  const button=$("#saveDeployConnection");
  button.disabled=true;button.textContent="A testar serviço…";
  projectDeployShowFeedback("A validar o token e o destino seleccionado. A credencial só será guardada se a validação for aceite.",false);
  try{
    const result=await projectDeployRequest("POST",{action:"connect",provider:provider,credentials:projectDeployCollectCredentials(provider)});
    projectDeployConnections=Array.isArray(result.connections)?result.connections:[];
    projectDeployRender();
    toast(projectDeployProviderNames[provider]+" conectado a este projecto.");
    projectDeployCloseModal();
  }catch(error){
    projectDeployShowFeedback(error.message||"Não foi possível conectar o serviço.",true);
  }finally{button.disabled=false;button.textContent="Testar e conectar";}
}

async function projectDeployRunAction(action,provider){
  if(!provider||!["retest","disconnect"].includes(action))return;
  if(action==="disconnect"&&!confirm("Desligar "+projectDeployProviderNames[provider]+" deste projecto? O token cifrado será removido do LUZACODE."))return;
  const buttons=$$('[data-deploy-provider-action="'+provider+'"]');
  buttons.forEach(button=>button.disabled=true);
  try{
    const result=await projectDeployRequest("POST",{action:action,provider:provider});
    projectDeployConnections=Array.isArray(result.connections)?result.connections:[];
    projectDeployRender();
    toast(action==="retest"?"Ligação "+projectDeployProviderNames[provider]+" testada.":projectDeployProviderNames[provider]+" desligado.");
  }catch(error){
    toast(error.message||"Não foi possível concluir a operação.");
    await projectDeployLoad();
  }finally{buttons.forEach(button=>button.disabled=false);}
}

function projectDeployCurrentFiles(){
  if(!projectWorkspaceRepositoryReady||!activeRepositoryDetail)throw new Error("O repositório deste projecto ainda não está pronto. Abra novamente o projecto e tente outra vez.");
  const files=Array.isArray(activeRepositoryDetail.files)?activeRepositoryDetail.files:[];
  if(!files.length)throw new Error("Este projecto não tem ficheiros na branch actual para publicar.");
  const folders=Array.isArray(activeRepositoryDetail.folders)?activeRepositoryDetail.folders:[];
  return files.map(file=>({
    path:projectNodePath({folders:folders},file),
    content:String(file.content??""),
    binary:!!file.binary,
    mimeType:file.mimeType||mimeForFile(file.name)
  }));
}

async function projectDeployStart(){
  if(projectDeployBusy)return;
  const provider=$("#deployTargetProvider")?.value||"";
  if(!provider)return toast("Conecte e seleccione um serviço de Deploy.");
  const environment=provider==="render"?"production":($("#deployEnvironment")?.value||"preview");
  const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
  if(!project)return toast("Não foi possível identificar o projecto actual.");
  if(provider==="render"&&!confirm("O Render irá publicar a origem Git já configurada no serviço ligado. Não irá receber os ficheiros da branch actual do LUZACODE. Continuar?"))return;
  if(provider!=="render"&&environment==="production"&&!confirm("Vai publicar este projecto no ambiente de PRODUÇÃO do serviço seleccionado. O site público poderá ser actualizado. Confirmar publicação?"))return;
  let files=[];
  if(provider!=="render"){
    try{files=projectDeployCurrentFiles();}catch(error){return toast(error.message);}
    const totalChars=files.reduce((sum,file)=>sum+file.content.length,0);
    if(totalChars>10500000)return toast("O projecto é demasiado grande para esta publicação. Reduza o tamanho dos ficheiros e tente novamente.");
  }
  const button=$("#deployCurrentProject");
  projectDeployBusy=true;
  if(button){button.disabled=true;button.textContent="A publicar…";}
  projectDeployUpdateModeNotice();
  try{
    const result=await projectDeployRequest("POST",{
      action:"deploy",provider:provider,environment:environment,
      branchName:activeRepositoryDetail?.branchName||"main",
      projectName:project.name||"Projecto LUZACODE",
      files:provider==="render"?undefined:files
    });
    projectDeployHistory=Array.isArray(result.history)?result.history:[];
    projectDeployRender();
    const state=result.deployment?.status||"queued";
    toast(projectDeployStatusText(state)+": "+projectDeployProviderNames[provider]+".");
  }catch(error){
    const notice=$("#deployProviderNotice");
    if(notice){notice.textContent=error.message||"Não foi possível publicar o projecto.";notice.hidden=false;notice.classList.add("is-error");}
    toast(error.message||"Não foi possível publicar o projecto.");
  }finally{
    projectDeployBusy=false;
    if(button){button.disabled=!projectDeployConnections.length;button.textContent="Publicar projecto";}
    projectDeployRender();
  }
}

document.addEventListener("click",event=>{
  const connect=event.target.closest("[data-deploy-provider]");
  if(connect){projectDeployOpenModal(connect.dataset.deployProvider);return;}
  const action=event.target.closest("[data-deploy-action]");
  if(action){void projectDeployRunAction(action.dataset.deployAction,action.dataset.deployProviderAction);return;}
  if(event.target.closest("#refreshDeployConnections")){void projectDeployLoad();return;}
  if(event.target.closest("[data-close-deploy-modal]"))projectDeployCloseModal();
});
$("#deployConnectionForm")?.addEventListener("submit",projectDeploySaveConnection);
$("#deployCurrentProject")?.addEventListener("click",()=>{void projectDeployStart();});
$("#deployTargetProvider")?.addEventListener("change",projectDeployUpdateModeNotice);
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!$("#deployConnectionModal")?.hidden)projectDeployCloseModal();
});


/* =========================================================
   FASE 6 — LUZACODE AI: chat geral e chat por projecto.
   ========================================================= */
function luzaIcon(name,size=18,extraClass=""){
  const safe=/^[a-z0-9-]+$/i.test(String(name))?String(name):"circle-help";
  const px=Math.max(12,Math.min(32,Number(size)||18));
  return '<svg class="luza-icon '+escapeHtml(extraClass)+'" width="'+px+'" height="'+px+'" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><use href="#luza-icon-'+safe+'"></use></svg>';
}
const LUZACODE_AI_API="https://luzacode-ai-fase8-preview.vbestofadosclean.workers.dev";
const AI_CHAT_STORE="luzacode_ai_conversations_v1";
const AI_PERMISSION_STORE="luzacode_ai_permissions_v1";
let aiConversations=[],aiPermissionStore={global:null,projects:{}},aiLoadedAccount="",aiActiveByScope={},aiPending={global:[],project:[],learning:[]},aiSending=false,aiPermissionEditingScope="global";
let aiProjectTestTarget=null;
function aiDefaultPermissions(){return {projectList:true,allProjects:false,readFiles:false,attachments:true,createProjects:true,autoSaveProjects:false,editFiles:false,runCode:false,database:false,deploy:false};}
function aiScopeKey(scope){
  if(scope==="project")return "project:"+String(activeProjectWorkspaceId||"none");
  if(scope==="learning")return "learning";
  return "global";
}
function aiLoadAccountState(){
  const uid=String(activeAccountId()||"");
  if(!uid){aiConversations=[];aiPermissionStore={global:null,projects:{}};aiLoadedAccount="";return false;}
  if(aiLoadedAccount===uid)return true;
  aiConversations=readAccountJSON(AI_CHAT_STORE,uid,[]);if(!Array.isArray(aiConversations))aiConversations=[];
  aiPermissionStore=readAccountJSON(AI_PERMISSION_STORE,uid,{global:null,projects:{}});
  if(!aiPermissionStore||typeof aiPermissionStore!=="object")aiPermissionStore={global:null,projects:{}};
  if(!aiPermissionStore.projects||typeof aiPermissionStore.projects!=="object")aiPermissionStore.projects={};
  aiActiveByScope=readAccountJSON("luzacode_ai_active_v1",uid,{})||{};aiLoadedAccount=uid;return true;
}
function aiSaveState(){
  if(!activeAccountId())return false;
  writeAccountJSON(AI_CHAT_STORE,aiConversations);
  writeAccountJSON(AI_PERMISSION_STORE,aiPermissionStore);
  writeAccountJSON("luzacode_ai_active_v1",aiActiveByScope);
  if(!aiCloudHydrating)aiScheduleCloudSync();
  return true;
}


/* Persistência multi-dispositivo do LUZACODE AI.
   Usa apenas o JWT Supabase da sessão actual e as políticas RLS existentes.
   Nunca escreve anexos em Base64 nas tabelas de mensagens. */
let aiCloudHydrating=false;
let aiCloudSyncTimer=null;
let aiCloudSyncQueue=Promise.resolve();
let aiCloudPermissionRows=[];
let aiCloudWarningShown=false;
let aiCloudLastSyncAt="";

function aiCloudUuid(){
  if(window.crypto?.randomUUID)return window.crypto.randomUUID();
  const bytes=new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  bytes[6]=(bytes[6]&15)|64;
  bytes[8]=(bytes[8]&63)|128;
  const hex=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
  return hex.slice(0,8)+"-"+hex.slice(8,12)+"-"+hex.slice(12,16)+"-"+hex.slice(16,20)+"-"+hex.slice(20);
}
function aiCloudIsUuid(value){
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value||""));
}
function aiCloudIso(value,fallback){
  const time=Date.parse(value||"");
  return Number.isFinite(time)?new Date(time).toISOString():(fallback||new Date().toISOString());
}
function aiCloudJson(value,fallback){
  try{return JSON.parse(JSON.stringify(value??fallback));}
  catch{return fallback;}
}
function aiCloudSessionIsCurrent(uid){
  return !!uid&&!localOnlyMode&&!!cloudReady&&!!supabaseClient&&String(currentUser?.uid||"")===String(uid);
}
function aiCloudScheduleDelay(){
  if(aiCloudSyncTimer)clearTimeout(aiCloudSyncTimer);
  const uid=String(activeAccountId()||"");
  if(!aiCloudSessionIsCurrent(uid))return;
  aiCloudSyncTimer=setTimeout(()=>{
    aiCloudSyncTimer=null;
    void aiFlushCloudState(uid);
  },850);
}
function aiScheduleCloudSync(){
  if(aiCloudHydrating)return;
  aiCloudScheduleDelay();
}
function aiCloudMessageMetadata(message,conversation){
  const metadata=aiCloudJson(message?.metadata,{});
  const result=metadata&&typeof metadata==="object"&&!Array.isArray(metadata)?metadata:{};
  if(message?.model)result.model=String(message.model).slice(0,120);
  if(message?.usage&&typeof message.usage==="object")result.usage=aiCloudJson(message.usage,{});
  if(Array.isArray(message?.pluginActions))result.pluginActions=aiCloudJson(message.pluginActions,[]);
  if(Array.isArray(message?.activityEvents))result.activityEvents=aiCloudJson(message.activityEvents.slice(0,40),[]);
  if(message?.isError)result.isError=true;
  result.contextProjectIds=Array.isArray(conversation?.projectIds)
    ?[...new Set(conversation.projectIds.map(String))].slice(0,100):[];
  return result;
}
function aiCloudMessageRow(message,conversation,uid){
  if(!message||message.pending)return null;
  if(!aiCloudIsUuid(message.supabaseId))message.supabaseId=aiCloudUuid();
  const safeAttachments=(Array.isArray(message.attachments)?message.attachments:[])
    .slice(0,12).map(item=>({name:String(item?.name||"Anexo").slice(0,160),type:String(item?.type||"file").slice(0,40)}));
  return {
    id:message.supabaseId,
    conversation_id:conversation.supabaseId,
    owner_id:uid,
    role:["user","assistant","system","tool"].includes(message.role)?message.role:"assistant",
    content:String(message.content||""),
    attachments:safeAttachments,
    metadata:aiCloudMessageMetadata(message,conversation),
    created_at:aiCloudIso(message.createdAt)
  };
}
function aiCloudConversationRow(conversation,uid,validProjectIds){
  const isLearning=conversation.scope==="learning";
  const scope=conversation.scope==="project"?"project":"global";
  const projectId=scope==="project"?String(conversation.projectId||""):"";
  if(scope==="project"&&(!projectId||!validProjectIds.has(projectId)))return null;
  if(!aiCloudIsUuid(conversation.supabaseId))conversation.supabaseId=aiCloudUuid();
  return {
    id:conversation.supabaseId,
    owner_id:uid,
    scope:scope,
    project_id:scope==="project"?projectId:null,
    title:String(conversation.title||"Nova conversa").slice(0,180)||"Nova conversa",
    model:(isLearning?"learning-assistant-v1":"luzacode-ai-mode:"+aiNormalizeMode(conversation.aiMode)).slice(0,120),
    archived:!!conversation.archived,
    created_at:aiCloudIso(conversation.createdAt),
    updated_at:aiCloudIso(conversation.updatedAt,conversation.createdAt)
  };
}
function aiCloudPermissionPayload(scope,projectId){
  const permissions=aiGetPermissions(scope);
  if(scope==="project")return {
    readFiles:!!permissions.readFiles,attachments:!!permissions.attachments,
    editFiles:!!permissions.editFiles,database:!!permissions.database,deploy:!!permissions.deploy,
    commits:!!permissions.commits,branches:!!permissions.branches,
    otherProjectsRead:!!permissions.otherProjectsRead,
    otherProjectsReadFiles:!!permissions.otherProjectsRead&&!!permissions.otherProjectsReadFiles,
    projectList:false,allProjects:false,runCode:false,createProjects:false
  };
  return {
    projectList:!!permissions.projectList,allProjects:!!permissions.allProjects,
    readFiles:!!permissions.readFiles,attachments:!!permissions.attachments,
    createProjects:true,autoSaveProjects:permissions.autoSaveProjects===true,editFiles:false,
    database:!!permissions.database,deploy:!!permissions.deploy,
    runCode:false,otherProjectsRead:false,otherProjectsReadFiles:false
  };
}
function aiCloudReadTimestamp(scope,projectId){
  if(scope==="project")return String(aiPermissionStore.projectUpdatedAt?.[String(projectId)]||"");
  return String(aiPermissionStore.globalUpdatedAt||"");
}
function aiCloudSetPermission(scope,projectId,permissions,updatedAt){
  const stamp=aiCloudIso(updatedAt);
  if(scope==="project"){
    aiPermissionStore.projects[String(projectId)]={...(permissions||{}),createProjects:false};
    if(!aiPermissionStore.projectUpdatedAt||typeof aiPermissionStore.projectUpdatedAt!=="object")aiPermissionStore.projectUpdatedAt={};
    aiPermissionStore.projectUpdatedAt[String(projectId)]=stamp;
  }else{
    aiPermissionStore.global={...(permissions||{}),createProjects:true};
    aiPermissionStore.globalUpdatedAt=stamp;
  }
}
async function aiCloudReadMessages(conversationIds,uid){
  const rows=[];
  for(let start=0;start<conversationIds.length;start+=20){
    const ids=conversationIds.slice(start,start+20);
    let offset=0;
    while(true){
      if(!aiCloudSessionIsCurrent(uid))throw new Error("A sessão mudou durante a recuperação do histórico da IA.");
      const result=await supabaseClient.from("ai_messages")
        .select("id,conversation_id,role,content,attachments,metadata,created_at")
        .eq("owner_id",uid).in("conversation_id",ids)
        .order("created_at",{ascending:true}).range(offset,offset+999);
      if(result.error)throw result.error;
      const batch=Array.isArray(result.data)?result.data:[];
      rows.push(...batch);
      if(batch.length<1000)break;
      offset+=1000;
    }
  }
  return rows;
}
function aiCloudMergeRemoteState(conversationRows,messageRows){
  const localChats=Array.isArray(aiConversations)?aiConversations:[];
  const localByRemoteId=new Map(localChats.filter(chat=>aiCloudIsUuid(chat.supabaseId)).map(chat=>[String(chat.supabaseId),chat]));
  const messagesByConversation=new Map();
  for(const row of messageRows||[]){
    const key=String(row.conversation_id||"");
    if(!messagesByConversation.has(key))messagesByConversation.set(key,[]);
    messagesByConversation.get(key).push(row);
  }
  const remoteIds=new Set();
  const merged=[];
  for(const row of conversationRows||[]){
    const remoteId=String(row.id||"");
    if(!aiCloudIsUuid(remoteId))continue;
    remoteIds.add(remoteId);
    const isLearning=String(row.model||"")==="learning-assistant-v1";
    const remoteModeMatch=/^luzacode-ai-mode:(basic|normal|advanced)$/.exec(String(row.model||""));
    const scope=isLearning?"learning":row.scope==="project"?"project":"global";
    const scopeKey=scope==="project"?"project:"+String(row.project_id||""):scope==="learning"?"learning":"global";
    const local=localByRemoteId.get(remoteId)||null;
    const remoteStamp=aiCloudIso(row.updated_at,row.created_at);
    const localStamp=local?aiCloudIso(local.updatedAt,local.createdAt):"";
    const newerRemote=!local||Date.parse(remoteStamp)>Date.parse(localStamp);
    const chat=local||{
      id:createNodeId("ai_chat"),supabaseId:remoteId,scope:scope,scopeKey:scopeKey,
      projectId:scope==="project"?String(row.project_id||""):"",
      title:String(row.title||"Nova conversa"),createdAt:aiCloudIso(row.created_at),
      updatedAt:remoteStamp,messages:[],projectIds:[],model:isLearning?"learning-assistant-v1":""
    };
    chat.supabaseId=remoteId;
    chat.scope=scope;chat.scopeKey=scopeKey;
    chat.projectId=scope==="project"?String(row.project_id||""):"";
    if(isLearning)chat.model="learning-assistant-v1";
    else if(newerRemote)chat.aiMode=remoteModeMatch?.[1]||"normal";
    else if(!["basic","normal","advanced"].includes(chat.aiMode))chat.aiMode=remoteModeMatch?.[1]||"normal";
    if(newerRemote)chat.title=String(row.title||chat.title||"Nova conversa");
    chat.createdAt=Date.parse(chat.createdAt||"")<Date.parse(row.created_at||"")
      ?aiCloudIso(chat.createdAt):aiCloudIso(row.created_at);
    chat.updatedAt=Date.parse(localStamp||"")>Date.parse(remoteStamp)
      ?localStamp:remoteStamp;
    const byMessageId=new Map((chat.messages||[]).filter(item=>aiCloudIsUuid(item.supabaseId)).map(item=>[String(item.supabaseId),item]));
    const remoteMessages=messagesByConversation.get(remoteId)||[];
    for(const messageRow of remoteMessages){
      const messageId=String(messageRow.id||"");
      if(!aiCloudIsUuid(messageId))continue;
      let message=byMessageId.get(messageId);
      if(!message){
        const metadata=messageRow.metadata&&typeof messageRow.metadata==="object"?messageRow.metadata:{};
        message={
          id:createNodeId("ai_message"),supabaseId:messageId,
          role:messageRow.role==="user"?"user":messageRow.role==="system"?"system":messageRow.role==="tool"?"tool":"assistant",
          content:String(messageRow.content||""),
          attachments:Array.isArray(messageRow.attachments)?messageRow.attachments:[],
          createdAt:aiCloudIso(messageRow.created_at),
          model:String(metadata.model||""),
          usage:metadata.usage||null,
          pluginActions:Array.isArray(metadata.pluginActions)?metadata.pluginActions:[],
          activityEvents:Array.isArray(metadata.activityEvents)?metadata.activityEvents:[],
          isError:metadata.isError===true
        };
        chat.messages.push(message);
        byMessageId.set(messageId,message);
      }
    }
    const latestRemoteMessage=remoteMessages.slice().sort((x,y)=>Date.parse(y.created_at||"")-Date.parse(x.created_at||""))[0];
    const latestMetadata=latestRemoteMessage?.metadata&&typeof latestRemoteMessage.metadata==="object"?latestRemoteMessage.metadata:{};
    if(newerRemote&&Array.isArray(latestMetadata.contextProjectIds)){
      chat.projectIds=[...new Set(latestMetadata.contextProjectIds.map(String))].slice(0,100);
    }else if(!Array.isArray(chat.projectIds))chat.projectIds=[];
    chat.messages=(chat.messages||[]).filter(item=>!item.pending).sort((x,y)=>{
      const difference=Date.parse(x.createdAt||"")-Date.parse(y.createdAt||"");
      return difference||String(x.supabaseId||x.id).localeCompare(String(y.supabaseId||y.id));
    });
    merged.push(chat);
  }
  const localOnly=localChats.filter(chat=>!aiCloudIsUuid(chat.supabaseId)||!remoteIds.has(String(chat.supabaseId)));
  aiConversations=[...merged,...localOnly].sort((x,y)=>Date.parse(y.updatedAt||"")-Date.parse(x.updatedAt||""));
  for(const key of ["global","learning",...new Set(aiConversations.filter(chat=>chat.scope==="project").map(chat=>chat.scopeKey))]){
    const current=String(aiActiveByScope[key]||"");
    if(!aiConversations.some(chat=>chat.scopeKey===key&&String(chat.id)===current)){
      const latest=aiConversations.find(chat=>chat.scopeKey===key);
      if(latest)aiActiveByScope[key]=latest.id;
    }
  }
}
async function aiCloudSavePermission(uid,scope,projectId,permissions){
  if(!aiCloudSessionIsCurrent(uid))return false;
  let query=supabaseClient.from("ai_permission_settings")
    .select("id,updated_at").eq("owner_id",uid).eq("scope",scope);
  query=projectId?query.eq("project_id",String(projectId)):query.is("project_id",null);
  const found=await query.order("updated_at",{ascending:false}).limit(1).maybeSingle();
  if(found.error)throw found.error;
  const updatedAt=new Date().toISOString();
  let saved=null;
  if(found.data?.id){
    const update=await supabaseClient.from("ai_permission_settings")
      .update({permissions:permissions,updated_at:updatedAt})
      .eq("id",found.data.id).eq("owner_id",uid)
      .select("id,permissions,updated_at").maybeSingle();
    if(update.error)throw update.error;
    saved=update.data;
    // PostgREST pode devolver data=null sem erro quando RLS não permite actualizar a linha.
    // Não tratar uma resposta vazia como se a permissão tivesse sido gravada.
    if(!saved?.id)throw new Error("O Supabase não confirmou a actualização das permissões. Verifica as políticas RLS de ai_permission_settings.");
  }else{
    const insert=await supabaseClient.from("ai_permission_settings")
      .insert({owner_id:uid,scope:scope,project_id:projectId||null,permissions:permissions,updated_at:updatedAt})
      .select("id,permissions,updated_at").single();
    if(insert.error)throw insert.error;
    saved=insert.data;
    if(!saved?.id)throw new Error("O Supabase não confirmou a criação do registo de permissões.");
  }
  const stored=saved.permissions&&typeof saved.permissions==="object"&&!Array.isArray(saved.permissions)?saved.permissions:{};
  const mismatch=Object.entries(permissions||{}).some(([key,value])=>stored[key]!==value);
  if(mismatch)throw new Error("O servidor recebeu as permissões, mas a leitura de confirmação não corresponde aos valores seleccionados.");
  if(!aiCloudSessionIsCurrent(uid))return false;
  const savedAt=saved.updated_at||updatedAt;
  aiCloudSetPermission(scope,projectId,stored,savedAt);
  const row={id:saved.id,owner_id:uid,scope:scope,project_id:projectId||null,permissions:stored,updated_at:savedAt};
  const rowKey=scope==="project"?"project:"+String(projectId||""):"global";
  aiCloudPermissionRows=[row,...(Array.isArray(aiCloudPermissionRows)?aiCloudPermissionRows:[]).filter(item=>
    (item.scope==="project"?"project:"+String(item.project_id||""):"global")!==rowKey
  )];
  return true;
}
async function aiCloudPushPermissions(uid){
  const remoteRows=Array.isArray(aiCloudPermissionRows)?aiCloudPermissionRows:[];
  const remoteByKey=new Map();
  for(const row of remoteRows){
    const key=row.scope==="project"?"project:"+String(row.project_id||""):"global";
    if(!remoteByKey.has(key))remoteByKey.set(key,row);
  }
  const projectKeys=new Set([
    ...Object.keys(aiPermissionStore.projects||{}),
    ...Object.keys(aiPermissionStore.projectUpdatedAt||{}),
    ...remoteRows.filter(row=>row.scope==="project").map(row=>String(row.project_id||""))
  ]);
  let ownedProjectIds=new Set();
  if(projectKeys.size){
    const result=await supabaseClient.from("projects").select("id").eq("owner_id",uid)
      .in("id",[...projectKeys]).limit(2000);
    if(result.error)throw result.error;
    ownedProjectIds=new Set((result.data||[]).map(row=>String(row.id)));
  }
  const jobs=[];
  const localGlobalExists=aiPermissionStore.global!==null||!!aiPermissionStore.globalUpdatedAt;
  if(localGlobalExists){
    const remote=remoteByKey.get("global"),localTime=Date.parse(aiCloudReadTimestamp("global","")||"")||0,remoteTime=Date.parse(remote?.updated_at||"")||0;
    if(!remote||localTime>remoteTime)jobs.push(aiCloudSavePermission(uid,"global","",aiCloudPermissionPayload("global","")));
  }
  for(const projectId of projectKeys){
    if(!projectId||!ownedProjectIds.has(projectId))continue;
    const remote=remoteByKey.get("project:"+projectId),localTime=Date.parse(aiCloudReadTimestamp("project",projectId)||"")||0,remoteTime=Date.parse(remote?.updated_at||"")||0;
    const hasLocal=Object.prototype.hasOwnProperty.call(aiPermissionStore.projects||{},projectId)||!!aiPermissionStore.projectUpdatedAt?.[projectId];
    if(hasLocal&&(!remote||localTime>remoteTime)){
      jobs.push(aiCloudSavePermission(uid,"project",projectId,aiCloudPermissionPayload("project",projectId)));
    }
  }
  for(const job of jobs)await job;
}
async function aiCloudPushChats(uid){
  const allChats=Array.isArray(aiConversations)?aiConversations:[];
  const projectIds=[...new Set(allChats.filter(chat=>chat.scope==="project").map(chat=>String(chat.projectId||"")).filter(Boolean))];
  let validProjectIds=new Set();
  if(projectIds.length){
    const result=await supabaseClient.from("projects").select("id")
      .eq("owner_id",uid).in("id",projectIds);
    if(result.error)throw result.error;
    validProjectIds=new Set((result.data||[]).map(row=>String(row.id)));
  }
  const rows=[];
  const eligibleChats=[];
  for(const chat of allChats){
    const row=aiCloudConversationRow(chat,uid,validProjectIds);
    if(!row)continue;
    rows.push(row);eligibleChats.push(chat);
  }
  for(let start=0;start<rows.length;start+=50){
    if(!aiCloudSessionIsCurrent(uid))throw new Error("A sessão mudou durante a gravação do histórico da IA.");
    const result=await supabaseClient.from("ai_conversations").upsert(rows.slice(start,start+50),{onConflict:"id"});
    if(result.error)throw result.error;
  }
  const allowed=new Set(eligibleChats.map(chat=>String(chat.supabaseId)));
  const messageRows=[];
  for(const chat of eligibleChats){
    for(const message of chat.messages||[]){
      const row=aiCloudMessageRow(message,chat,uid);
      if(row&&allowed.has(String(row.conversation_id)))messageRows.push(row);
    }
  }
  for(let start=0;start<messageRows.length;start+=50){
    if(!aiCloudSessionIsCurrent(uid))throw new Error("A sessão mudou durante a gravação das mensagens da IA.");
    const result=await supabaseClient.from("ai_messages").upsert(messageRows.slice(start,start+50),{onConflict:"id"});
    if(result.error)throw result.error;
  }
}
async function aiPushCloudState(uid){
  if(!aiCloudSessionIsCurrent(uid))return false;
  const session=await supabaseClient.auth.getSession();
  if(session.error)throw session.error;
  if(String(session.data.session?.user?.id||"")!==String(uid))return false;
  await aiCloudPushChats(uid);
  await aiCloudPushPermissions(uid);
  if(!aiCloudSessionIsCurrent(uid))return false;
  aiCloudLastSyncAt=new Date().toISOString();
  writeAccountJSON(AI_CHAT_STORE,aiConversations,uid);
  writeAccountJSON(AI_PERMISSION_STORE,aiPermissionStore,uid);
  writeAccountJSON("luzacode_ai_active_v1",aiActiveByScope,uid);
  aiCloudWarningShown=false;
  return true;
}
function aiFlushCloudState(uid=String(activeAccountId()||"")){
  if(!aiCloudSessionIsCurrent(uid))return Promise.resolve(false);
  const task=aiCloudSyncQueue.catch(()=>false).then(()=>aiPushCloudState(uid));
  aiCloudSyncQueue=task.catch(error=>{
    console.warn("LUZACODE AI: sincronização cloud pendente.",error);
    if(!aiCloudWarningShown&&aiCloudSessionIsCurrent(uid)){
      aiCloudWarningShown=true;
      toast("O histórico da IA continua guardado neste dispositivo. A sincronização entre dispositivos será repetida quando a ligação estiver disponível.");
    }
    return false;
  });
  return aiCloudSyncQueue;
}
async function aiSyncCloudState(options={}){
  const uid=String(activeAccountId()||"");
  if(!aiCloudSessionIsCurrent(uid))return false;
  if(aiCloudSyncTimer){clearTimeout(aiCloudSyncTimer);aiCloudSyncTimer=null;}
  aiLoadAccountState();
  aiCloudHydrating=true;
  try{
    const [conversationsResult,permissionsResult]=await Promise.all([
      supabaseClient.from("ai_conversations")
        .select("id,scope,project_id,title,model,archived,created_at,updated_at")
        .eq("owner_id",uid).order("updated_at",{ascending:false}).limit(500),
      supabaseClient.from("ai_permission_settings")
        .select("id,scope,project_id,permissions,updated_at")
        .eq("owner_id",uid).order("updated_at",{ascending:false}).limit(500)
    ]);
    if(conversationsResult.error)throw conversationsResult.error;
    if(permissionsResult.error)throw permissionsResult.error;
    const conversationRows=Array.isArray(conversationsResult.data)?conversationsResult.data:[];
    const messageRows=await aiCloudReadMessages(conversationRows.map(row=>String(row.id)),uid);
    if(!aiCloudSessionIsCurrent(uid))return false;
    aiCloudMergeRemoteState(conversationRows,messageRows);
    aiCloudPermissionRows=Array.isArray(permissionsResult.data)?permissionsResult.data:[];
    const remoteByKey=new Map();
    for(const row of aiCloudPermissionRows){
      const key=row.scope==="project"?"project:"+String(row.project_id||""):"global";
      if(!remoteByKey.has(key))remoteByKey.set(key,row);
    }
    for(const [key,row] of remoteByKey){
      const scope=row.scope==="project"?"project":"global";
      const projectId=scope==="project"?String(row.project_id||""):"";
      const localTime=Date.parse(aiCloudReadTimestamp(scope,projectId)||"")||0;
      const remoteTime=Date.parse(row.updated_at||"")||0;
      if(localTime<=remoteTime)aiCloudSetPermission(scope,projectId,row.permissions||{},row.updated_at);
    }
    const remoteGlobal=remoteByKey.get("global");
    if(!remoteGlobal||remoteGlobal.permissions?.createProjects!==true){
      try{await aiCloudSavePermission(uid,"global","",aiCloudPermissionPayload("global",""));}
      catch(error){console.warn("LUZACODE AI: não foi possível actualizar a permissão permanente de criação no Supabase.",error);}
    }
    writeAccountJSON(AI_CHAT_STORE,aiConversations,uid);
    writeAccountJSON(AI_PERMISSION_STORE,aiPermissionStore,uid);
    writeAccountJSON("luzacode_ai_active_v1",aiActiveByScope,uid);
  }catch(error){
    aiCloudHydrating=false;
    console.warn("LUZACODE AI: não foi possível recuperar o estado remoto.",error);
    if(!options.silent&&!aiCloudWarningShown){
      aiCloudWarningShown=true;
      toast("Não foi possível carregar o histórico remoto da IA. O histórico local foi preservado.");
    }
    return false;
  }finally{
    aiCloudHydrating=false;
  }
  const synced=await aiFlushCloudState(uid);
  aiRenderScope("global");
  if(activeProjectWorkspaceId)aiRenderScope("project");
  return synced;
}
window.addEventListener("online",()=>{aiScheduleCloudSync();});

function aiGetPermissions(scope){
  aiLoadAccountState();const defaults=aiDefaultPermissions();
  if(scope==="learning")return {...defaults,projectList:false,allProjects:false,readFiles:false,attachments:false,createProjects:false,editFiles:false,runCode:false,database:false,deploy:false};
  if(scope==="project")return {...defaults,...(aiPermissionStore.projects[String(activeProjectWorkspaceId||"")]||{}),projectList:false,allProjects:false,createProjects:false,database:false,deploy:false,runCode:false};
  const permissions={...defaults,...(aiPermissionStore.global||{}),createProjects:true,autoSaveProjects:aiPermissionStore.global?.autoSaveProjects===true};
  if(permissions.allProjects){permissions.projectList=true;}
  return permissions;
}
function aiNormalizeMode(value){return ["basic","normal","advanced"].includes(String(value||"").toLowerCase())?String(value).toLowerCase():"normal";}
function aiModeLabel(value){return ({basic:"Modo - Básico",normal:"Modo - Normal",advanced:"Modo - Avançado"})[aiNormalizeMode(value)];}
function aiEnsureConversation(scope){
  const key=aiScopeKey(scope),id=String(aiActiveByScope[key]||"");
  let item=aiConversations.find(chat=>String(chat.id)===id&&chat.scopeKey===key);
  if(!item){item={id:createNodeId("ai_chat"),scope:scope,scopeKey:key,projectId:scope==="project"?String(activeProjectWorkspaceId||""):"",title:"Nova conversa",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),messages:[],projectIds:[],model:scope==="learning"?"learning-assistant-v1":"",aiMode:"normal"};aiConversations.unshift(item);aiActiveByScope[key]=item.id;aiSaveState();}
  if(scope!=="learning"&&!["basic","normal","advanced"].includes(item.aiMode))item.aiMode="normal";
  return item;
}
function aiCurrentConversation(scope){return aiEnsureConversation(scope);}
function aiPlainTitle(value){const text=String(value||"Nova conversa").replace(/\s+/g," ").trim();return text.length>44?text.slice(0,41)+"…":text||"Nova conversa";}
function aiSetMenuOpen(scope,open){
  const drawer=$("#"+(scope==="project"?"projectAiMenuDrawer":scope==="learning"?"learningAiMenuDrawer":"aiMenuDrawer"));
  const backdrop=document.querySelector('[data-ai-close-menu="'+scope+'"].ai-menu-backdrop');
  const toggle=document.querySelector('[data-ai-toggle-menu="'+scope+'"]');
  if(!drawer||!backdrop)return;
  const next=typeof open==="boolean"?open:drawer.hidden;
  drawer.hidden=!next;backdrop.hidden=!next;
  if(toggle)toggle.setAttribute("aria-expanded",String(next));
}
function aiNewConversation(scope){
  aiLoadAccountState();const key=aiScopeKey(scope);
  const item={id:createNodeId("ai_chat"),scope:scope,scopeKey:key,projectId:scope==="project"?String(activeProjectWorkspaceId||""):"",title:"Nova conversa",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),messages:[],projectIds:[],model:scope==="learning"?"learning-assistant-v1":"",aiMode:"normal"};
  aiConversations.unshift(item);aiActiveByScope[key]=item.id;aiSaveState();aiSetMenuOpen(scope,false);aiRenderScope(scope);aiRenderPending(scope);
}
function aiFormatText(value){let safe=escapeHtml(String(value||""));safe=safe.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");return safe.replace(/\n/g,"<br>");}
function aiRenderActivityHistory(message){
  const events=Array.isArray(message?.activityEvents)?message.activityEvents.slice(0,40):[];
  if(!events.length)return "";
  const expanded=message.activityExpanded===true;
  const id=escapeHtml(message.id||"");
  const rows=events.map(event=>{
    const state=["pending","failed"].includes(event?.status)?event.status:"completed";
    const stateLabel=state==="failed"?"Falhou":state==="pending"?"A aguardar confirmação":"Concluído";
    return '<li class="ai-operation-history-item" data-state="'+state+'"><span class="ai-operation-history-dot" aria-hidden="true"></span><strong>'+escapeHtml(String(event?.label||"Etapa concluída"))+'</strong><small>'+stateLabel+'</small></li>';
  }).join("");
  return '<section class="ai-operation-history" aria-label="Estados concluídos"><div class="ai-operation-history-controls">'+
    (expanded?'<button type="button" data-ai-hide-activity="'+id+'">Ocultar estados concluídos</button>':'<button type="button" data-ai-show-activity="'+id+'">Mostrar estados concluídos ('+events.length+')</button>')+
    '</div><ol class="ai-operation-history-list"'+(expanded?"": " hidden")+'>'+rows+'</ol></section>';
}
function aiRenderMessageContent(message,scope){
  if(message?.pending){
    const label=String(message.activeStatus||"A preparar pedido…");
    return '<div class="ai-operation-status" role="status" aria-live="polite"><span class="ai-operation-spinner" aria-hidden="true"></span><strong>'+escapeHtml(label)+'</strong></div>'+aiRenderActivityHistory(message);
  }
  const text=String(message?.content||""),blocks=[],re=/\x60{3}([^\n\x60]*)\n([\s\S]*?)\x60{3}/g;
  let html="",last=0,match;
  while((match=re.exec(text))){
    html+=aiFormatText(text.slice(last,match.index));
    const code=match[2].replace(/\s+$/,""),index=blocks.length;blocks.push(code);
    const label=String(match[1]||"Código").trim();
    const canApply=scope==="project"&&aiGetPermissions("project").editFiles&&!!activeRepositoryDetail&&projectWorkspaceRepositoryReady;
    html+='<div class="ai-code-card"><div class="ai-code-head"><span>'+escapeHtml(label||"Código")+'</span><button type="button" class="ai-copy-code" data-ai-copy-code="'+index+'" data-ai-message-id="'+escapeHtml(message.id||"")+'">Copiar</button></div><pre><code>'+escapeHtml(code)+'</code></pre>';
    if(canApply)html+='<button type="button" class="ai-apply-code" data-ai-apply-code="'+index+'" data-ai-message-id="'+escapeHtml(message.id||"")+'">Aplicar no ficheiro aberto</button>';
    html+='</div>';last=re.lastIndex;
  }
  html+=aiFormatText(text.slice(last));
  if(Array.isArray(message.attachments)&&message.attachments.length)html+='<div class="ai-message-attachments">'+message.attachments.map(item=>'<span>'+luzaIcon("paperclip",14)+' '+escapeHtml(item.name||"Anexo")+'</span>').join("")+'</div>';
  if(scope==="global"&&Array.isArray(message.pluginActions)&&message.pluginActions.length){
    html+='<div class="ai-plugin-actions">'+message.pluginActions.map(action=>{
      const project=projects.find(item=>String(item.id)===String(action.projectId));
      const projectName=project?.name||action.projectName||"Projecto";
      const done=action.status==="completed",failed=action.status==="failed";
      const state=done?"Pré-visualização solicitada":failed?"Não foi possível publicar":"A aguardar confirmação";
      const provider=({cloudflare:"Cloudflare Pages",netlify:"Netlify",vercel:"Vercel"})[action.provider]||action.provider;
      const safeUrl=/^https?:\/\//i.test(String(action.url||""))?String(action.url):"";const detail=done?(safeUrl?'<a href="'+escapeHtml(safeUrl)+'" target="_blank" rel="noopener noreferrer">Abrir pré-visualização</a>':"Pedido recebido pelo fornecedor."):failed?escapeHtml(action.error||"Verifique a ligação do fornecedor."):"A publicação será feita apenas em ambiente de pré-visualização.";
      return '<article class="ai-plugin-action '+(done?"is-complete":failed?"is-error":"")+'"><div class="ai-plugin-action-head">'+luzaIcon("cloud-upload",18)+'<div><strong>'+escapeHtml(provider)+' · '+escapeHtml(projectName)+'</strong><small>'+state+'</small></div></div><p>'+detail+'</p>'+(done||failed?'':'<button type="button" data-ai-execute-plugin="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||'')+'">Confirmar pré-visualização</button>')+'</article>';
    }).join("")+'</div>';
  }
  const projectActions=(Array.isArray(message.pluginActions)?message.pluginActions:[])
    .filter(action=>action&&["create_project","update_project_files"].includes(String(action.type||"")));
  if(projectActions.length){
    html+='<div class="ai-project-build-actions">'+projectActions.map(action=>{
      const creating=action.type==="create_project";
      const completed=action.status==="completed",failed=action.status==="failed",processing=action.status==="processing"||action.status==="testing",tested=action.status==="tested";
      const name=String(action.projectName||"Projecto");
      const count=creating?(Array.isArray(action.files)?action.files.length:0):(Array.isArray(action.operations)?action.operations.length:0);
      const state=completed?(creating?"Projecto guardado":"Alterações guardadas"):tested?"Pré-visualização aberta · por guardar":failed?"A operação não foi concluída":processing?"A preparar a pré-visualização":"A aguardar revisão e confirmação";
      const summary=completed&&action.syncPending?"Projecto guardado localmente; sincronização com a conta pendente.":creating?(count?count+" ficheiro(s) incluídos · "+String(action.framework||"HTML + CSS + JavaScript"):"Esta proposta ainda não inclui ficheiros gerados"):count+" alteração(ões) no projecto actual";
      const button=creating
        ?completed&&action.projectId?'<button type="button" data-ai-open-created-project="'+escapeHtml(action.projectId)+'">Abrir projecto no Editor</button>'
        :tested?'<button type="button" data-ai-continue-tested-project="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||'')+'">Continuar no Editor</button><button type="button" data-ai-save-tested-project="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||'')+'">Guardar projecto</button>'
        :processing?'':'<button type="button" data-ai-review-project-action="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||'')+'">Testar projecto</button>'
        :completed?'':failed||processing?'':'<button type="button" data-ai-review-project-action="'+escapeHtml(action.id)+'" data-ai-message-id="'+escapeHtml(message.id||'')+'">Rever e aplicar alterações</button>';
      return '<article class="ai-project-build-card '+(completed?"is-complete":failed?"is-error":processing?"is-processing":"")+'"><div class="ai-project-build-card-head">'+luzaIcon(creating?"folder-plus":"file-code",18)+'<div><strong>'+escapeHtml(creating?"Novo projecto · "+name:"Alterações · "+name)+'</strong><small>'+escapeHtml(state)+'</small></div></div><p>'+escapeHtml(summary)+'</p>'+(failed?'<p class="ai-project-build-error">'+escapeHtml(action.error||"Verifica a proposta e pede uma nova tentativa.")+'</p>':'')+button+'</article>';
    }).join("")+'</div>';
  }
  return html+aiRenderActivityHistory(message);
}
function aiHistoryDateLabel(value){
  const stamp=Date.parse(value||"");
  if(!Number.isFinite(stamp))return "Sem data";
  const now=new Date(),date=new Date(stamp);
  const today=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
  const day=new Date(date.getFullYear(),date.getMonth(),date.getDate()).getTime();
  const diff=Math.max(0,Math.round((today-day)/86400000));
  if(diff===0)return "Hoje";
  if(diff===1)return "Ontem";
  if(diff<7)return "Há "+diff+" dias";
  return date.toLocaleDateString("pt-PT",{day:"2-digit",month:"short",year:"numeric"});
}
function aiRenderHistory(scope){
  const target=$(scope==="project"?"#projectAiHistoryList":scope==="learning"?"#learningAiHistoryList":"#aiHistoryList");
  if(!target)return;
  const searchId=scope==="project"?"#projectAiHistorySearch":scope==="learning"?"#learningAiHistorySearch":"#aiHistorySearch";
  const search=String($(searchId)?.value||"").toLowerCase().trim();
  const key=aiScopeKey(scope),activeId=String(aiActiveByScope[key]||"");
  const items=aiConversations.filter(chat=>{
    if(chat.scopeKey!==key)return false;
    if(!search)return true;
    const title=String(chat.title||"").toLowerCase();
    const text=(Array.isArray(chat.messages)?chat.messages:[]).map(message=>String(message.content||"")).join(" ").toLowerCase();
    return title.includes(search)||text.includes(search);
  }).sort((a,b)=>(Date.parse(b.updatedAt||b.createdAt||"")||0)-(Date.parse(a.updatedAt||a.createdAt||"")||0));
  if(!items.length){
    target.innerHTML='<div class="ai-history-empty">'+(search?'Não foram encontradas conversas para esta pesquisa.':'As tuas conversas vão aparecer aqui.')+'</div>';
    return;
  }
  const now=Date.now(),recent=[],archive=[];
  for(const item of items){
    const stamp=Date.parse(item.updatedAt||item.createdAt||"")||0;
    (stamp&&now-stamp<=7*86400000?recent:archive).push(item);
  }
  const renderItem=item=>{
    const active=String(item.id)===activeId;
    const updated=item.updatedAt||item.createdAt||"";
    const lastUser=(item.messages||[]).filter(message=>message.role==="user").at(-1);
    const preview=String(lastUser?.content||"").replace(/\s+/g," ").trim();
    const summary=preview?preview.slice(0,62)+(preview.length>62?"…":""):"Conversa sem mensagens";
    const count=Array.isArray(item.messages)?item.messages.length:0;
    return '<button type="button" class="ai-history-item '+(active?"active":"")+'" data-ai-open-chat="'+escapeHtml(item.id)+'" data-ai-scope="'+scope+'" aria-current="'+(active?"true":"false")+'">'+
      '<span class="ai-history-symbol">'+luzaIcon("message-square",16)+'</span>'+
      '<span class="ai-history-copy"><strong>'+escapeHtml(aiPlainTitle(item.title))+'</strong><small>'+escapeHtml(summary)+'</small><span class="ai-history-date">'+escapeHtml(aiHistoryDateLabel(updated))+'</span></span>'+
      '<span class="ai-history-count" aria-label="'+count+' mensagens">'+count+'</span></button>';
  };
  const renderGroup=(label,group,icon)=>{
    if(!group.length)return "";
    return '<section class="ai-history-group" data-history-group="'+label.toLowerCase()+'"><div class="ai-history-group-heading"><span>'+luzaIcon(icon,13)+' '+label+'</span><small>'+group.length+'</small></div>'+group.map(renderItem).join("")+'</section>';
  };
  target.innerHTML=search
    ? '<div class="ai-history-results-label">'+items.length+' resultado(s)</div>'+renderGroup("Recentes",recent,"clock")+renderGroup("Histórico",archive,"history")
    : renderGroup("Recentes",recent,"clock")+renderGroup("Histórico",archive,"history");
}
function aiRenderProjectChips(){
  const target=$("#aiAttachedProjects");if(!target)return;const ids=aiCurrentConversation("global").projectIds||[];
  if(!ids.length){target.hidden=true;target.innerHTML="";return;}target.hidden=false;
  target.innerHTML=ids.map(id=>{const project=projects.find(item=>String(item.id)===String(id));if(!project)return "";return '<span class="ai-project-chip">'+luzaIcon("folder",14)+' '+escapeHtml(project.name)+'<button type="button" data-ai-remove-project="'+escapeHtml(id)+'" aria-label="Remover projecto">×</button></span>';}).join("");
}
function aiRenderScope(scope){
  aiLoadAccountState();
  const conversation=aiCurrentConversation(scope);
  const messages=$(scope==="project"?"#projectAiMessages":scope==="learning"?"#learningAiMessages":"#aiMessages");
  const welcome=$(scope==="project"?"#projectAiWelcomePanel":scope==="learning"?"#learningAiWelcomePanel":"#aiWelcomePanel");
  if(!messages||!welcome)return;
  const hasMessages=Array.isArray(conversation.messages)&&conversation.messages.length>0;messages.hidden=!hasMessages;welcome.hidden=hasMessages;
  messages.innerHTML=hasMessages?conversation.messages.map(message=>{
    const isUser=message.role==="user";
    return '<article class="ai-message-row '+(isUser?"is-user":"is-assistant")+'" data-ai-message-row="'+escapeHtml(message.id||"")+'"><div class="ai-message-content"><div class="ai-message-meta"><strong>'+(isUser?"Você":scope==="learning"?"Professor IA":"LUZACODE AI")+'</strong><small>'+escapeHtml(message.createdAt?new Date(message.createdAt).toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"}):"")+'</small></div><div class="ai-message-bubble">'+(isUser?aiFormatText(message.content):aiRenderMessageContent(message,scope))+'</div></div></article>';
  }).join(""):"";
  if(hasMessages)messages.scrollTop=messages.scrollHeight;
  aiRenderHistory(scope);
  if(scope!=="learning")aiRenderProjectChips();
  aiUpdateComposer(scope);
  if(scope!=="learning")aiRenderModeOptions(scope);
}
function aiFormatBytes(size){const n=Number(size)||0;if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";return (n/1048576).toFixed(1)+" MB";}
function aiRenderPending(scope){
  if(scope==="learning")return;
  const target=$(scope==="project"?"#projectAiAttachmentTray":"#aiAttachmentTray");if(!target)return;
  target.innerHTML=(aiPending[scope]||[]).map(item=>{
    const thumb=item.type==="image"&&item.preview?'<img src="'+item.preview+'" alt="">':'<span class="ai-attachment-file-icon">'+luzaIcon("file-text",18)+'</span>';
    return '<div class="ai-attachment-item">'+thumb+'<span><strong>'+escapeHtml(item.name)+'</strong><small>'+escapeHtml(aiFormatBytes(item.size))+'</small></span><button type="button" data-ai-remove-attachment="'+escapeHtml(item.id)+'" data-ai-scope="'+scope+'" aria-label="Remover anexo">×</button></div>';
  }).join("");
}
function aiUpdateComposer(scope){
  const textarea=$(scope==="project"?"#projectAiComposer":scope==="learning"?"#learningAiComposer":"#aiComposer");
  const button=$(scope==="project"?"#projectAiSendBtn":scope==="learning"?"#learningAiSendBtn":"#aiSendBtn");
  if(textarea&&button)button.disabled=aiSending||(!textarea.value.trim()&&!(aiPending[scope]||[]).length);
}
window.luzaRecordAIActivity=async function(scope,projectId,actionKey,summary,details={},outcome="success"){
  try{
    if(!["global","project"].includes(scope))return false;
    const uid=String(activeAccountId()||"");
    if(!uid||!supabaseClient)return false;
    if(scope==="project"&&!projects.some(item=>String(item.id)===String(projectId)))return false;
    const safeDetails={};
    for(const [key,value] of Object.entries(details&&typeof details==="object"?details:{}).slice(0,12)){
      if(/token|password|secret|credential|private.?key|service.?role/i.test(key))continue;
      if(["string","number","boolean"].includes(typeof value))
        safeDetails[String(key).slice(0,60)]=typeof value==="string"?String(value).slice(0,240):value;
    }
    const row={owner_id:uid,scope:scope,project_id:scope==="project"?String(projectId):null,
      actor:scope==="project"?"project_ai":"main_ai",
      action_key:String(actionKey||"ai.action").slice(0,100),
      outcome:["success","denied","failed","pending","cancelled"].includes(outcome)?outcome:"success",
      summary:String(summary||"Acção da IA").slice(0,500),details:safeDetails};
    const result=await supabaseClient.from("ai_activity_log").insert(row);
    if(result.error)throw result.error;
    return true;
  }catch(error){console.warn("LUZACODE AI: não foi possível guardar a actividade.",error);return false;}
};
function aiActivityOutcomeLabel(value){
  return ({success:"Concluída",denied:"Não autorizada",failed:"Falhou",pending:"Pendente",cancelled:"Cancelada"})[String(value||"")]||"Registada";
}
function aiActivityActionLabel(value){
  return ({"chat.response":"Resposta da IA","deploy.preview.requested":"Pré-visualização solicitada",
    "project.create":"Criação de projecto","repository.branch.create":"Criação de branch",
    "repository.commit.create":"Criação de commit"})[String(value||"")]||String(value||"Acção da IA");
}
async function aiOpenActivity(scope){
  if(!["global","project"].includes(scope))return;
  const modal=$("#aiActivityModal"),target=$("#aiActivityList"),title=$("#aiActivityTitle"),description=$("#aiActivityDescription");
  if(!modal||!target)return;
  const total=$("#aiActivityTotal"),success=$("#aiActivitySuccess"),attention=$("#aiActivityAttention");
  if(total)total.textContent="—";
  if(success)success.textContent="—";
  if(attention)attention.textContent="—";
  const uid=String(activeAccountId()||""),projectId=scope==="project"?String(activeProjectWorkspaceId||""):"";
  if(!uid||!supabaseClient){
    target.innerHTML='<div class="ai-activity-empty"><strong>Inicia sessão para consultar o histórico</strong><small>Os registos são privados da tua conta.</small></div>';
    if(total)total.textContent="0";
    if(success)success.textContent="0";
    if(attention)attention.textContent="0";
    modal.hidden=false;return;
  }
  if(scope==="project"&&!projectId){
    target.innerHTML='<div class="ai-activity-error"><strong>Projecto não identificado</strong><small>Abre um projecto antes de consultar este histórico.</small></div>';
    modal.hidden=false;return;
  }
  if(title)title.textContent=scope==="project"?"Actividades da IA neste projecto":"Actividades da IA principal";
  if(description)description.textContent=scope==="project"
    ?"Registos associados apenas ao projecto actualmente aberto."
    :"Registos da IA principal nesta conta, com os respectivos resultados.";
  modal.dataset.activityScope=scope;
  target.innerHTML='<div class="ai-activity-loading"><span class="ai-activity-loading-mark">'+luzaIcon("clock",18)+'</span><strong>A carregar actividades</strong><small>A consultar os registos desta conta.</small></div>';
  modal.hidden=false;
  try{
    let query=supabaseClient.from("ai_activity_log").select("id,scope,project_id,actor,action_key,outcome,summary,details,created_at")
      .eq("owner_id",uid).eq("scope",scope);
    query=scope==="project"?query.eq("project_id",projectId):query.is("project_id",null);
    const result=await query.order("created_at",{ascending:false}).limit(100);
    if(result.error)throw result.error;
    const rows=Array.isArray(result.data)?result.data:[];
    const successCount=rows.filter(item=>item.outcome==="success").length;
    const attentionCount=rows.filter(item=>["pending","denied","failed"].includes(item.outcome)).length;
    if(total)total.textContent=String(rows.length);
    if(success)success.textContent=String(successCount);
    if(attention)attention.textContent=String(attentionCount);
    if(!rows.length){
      target.innerHTML='<div class="ai-activity-empty"><span>'+luzaIcon("history",22)+'</span><strong>Sem actividades registadas</strong><small>Quando a IA realizar uma operação, o registo aparecerá aqui.</small></div>';
      return;
    }
    const groups=new Map();
    for(const item of rows){
      const date=item.created_at?new Date(item.created_at):null;
      const key=date&&!Number.isNaN(date.getTime())
        ?[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-")
        :"sem-data";
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(item);
    }
    const todayDate=new Date();
    const today=[todayDate.getFullYear(),String(todayDate.getMonth()+1).padStart(2,"0"),String(todayDate.getDate()).padStart(2,"0")].join("-");
    const yesterdayDate=new Date();yesterdayDate.setDate(yesterdayDate.getDate()-1);
    const yesterday=[yesterdayDate.getFullYear(),String(yesterdayDate.getMonth()+1).padStart(2,"0"),String(yesterdayDate.getDate()).padStart(2,"0")].join("-");
    const groupLabel=key=>key==="sem-data"?"Sem data":key===today?"Hoje":key===yesterday?"Ontem":
      new Date(key+"T12:00:00").toLocaleDateString("pt-PT",{day:"2-digit",month:"long",year:"numeric"});
    const iconFor=key=>({
      "chat.response":"message-square","deploy.preview.requested":"cloud-upload","project.create":"folder-plus",
      "repository.branch.create":"git-branch","repository.commit.create":"git-commit"
    })[String(key||"")]||"history";
    const renderItem=item=>{
      const state=aiActivityOutcomeLabel(item.outcome);
      const outcomeClass=item.outcome==="success"?"is-success":
        item.outcome==="failed"||item.outcome==="denied"?"is-error":
        item.outcome==="pending"?"is-pending":item.outcome==="cancelled"?"is-cancelled":"";
      const date=item.created_at?new Date(item.created_at):null;
      const when=date&&!Number.isNaN(date.getTime())?date.toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"}):"";
      const actor=item.actor==="project_ai"?"IA do projecto":"IA principal";
      const outcomeIcon=item.outcome==="success"?"check":item.outcome==="failed"?"info":
        item.outcome==="denied"?"lock":item.outcome==="pending"?"clock":"circle";
      return '<article class="ai-activity-item '+outcomeClass+'" data-activity-outcome="'+escapeHtml(item.outcome||"")+'">'+
        '<span class="ai-activity-item-icon">'+luzaIcon(iconFor(item.action_key),17)+'</span>'+
        '<div class="ai-activity-item-content"><div class="ai-activity-item-top"><strong>'+escapeHtml(aiActivityActionLabel(item.action_key))+'</strong>'+
        '<span class="ai-activity-state '+outcomeClass+'">'+luzaIcon(outcomeIcon,12)+' '+escapeHtml(state)+'</span></div>'+
        '<p>'+escapeHtml(item.summary||"Actividade registada.")+'</p>'+
        '<div class="ai-activity-item-meta"><span>'+escapeHtml(actor)+'</span><time>'+escapeHtml(when)+'</time></div></div></article>';
    };
    target.innerHTML=[...groups.entries()].map(([key,items])=>
      '<section class="ai-activity-day" data-activity-day="'+escapeHtml(key)+'"><div class="ai-activity-day-heading"><strong>'+escapeHtml(groupLabel(key))+'</strong><small>'+items.length+' registo(s)</small></div>'+items.map(renderItem).join("")+'</section>'
    ).join("");
  }catch(error){
    if(total)total.textContent="—";
    if(success)success.textContent="—";
    if(attention)attention.textContent="—";
    target.innerHTML='<div class="ai-activity-error"><span>'+luzaIcon("info",21)+'</span><strong>Não foi possível carregar o histórico</strong><small>Verifica a ligação à conta e tenta novamente.</small></div>';
    console.warn("LUZACODE AI: leitura do histórico falhou.",error);
  }
}


function aiOpenScope(scope){
  if(!aiLoadAccountState())return;
  aiSetMenuOpen(scope,false);
  if(scope==="learning"){
    aiEnsureConversation("learning");
    aiRenderScope("learning");
    aiRenderPending("learning");
    return;
  }
  if(scope==="project"){
    const project=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));if(!project)return;
    const name=$("#projectAiContextName");if(name)name.innerHTML='<i></i> '+escapeHtml(project.name||"Projecto");
    const repo=luzacodeRepositories.find(item=>String(item.projectId||"")===String(project.id)),branch=$("#projectAiBranchChip");
    if(branch)branch.textContent="Branch · "+String(activeRepositoryDetail?.branchName||repo?.currentBranch||"main");
  }
  aiEnsureConversation(scope);aiRenderScope(scope);aiRenderPending(scope);
}
function aiReadFile(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||""));reader.onerror=()=>reject(new Error("Não foi possível ler o ficheiro "+file.name+"."));reader.readAsDataURL(file);});}
async function aiAddFiles(scope,fileList){
  if(!aiGetPermissions(scope).attachments){toast("Active primeiro a permissão para usar anexos.");return;}
  const queue=aiPending[scope]||(aiPending[scope]=[]);
  const imageTypes=new Set(["image/png","image/jpeg","image/webp","image/gif"]);
  const textExtensions=/\.(txt|md|markdown|json|html?|css|m?js|tsx?|jsx|py|xml|ya?ml|csv|sql|log|svg|sh|toml|ini|config)$/i;
  let imageBytes=queue.filter(item=>item.type==="image").reduce((sum,item)=>sum+(Number(item.size)||0),0);
  let textChars=queue.filter(item=>item.type==="text").reduce((sum,item)=>sum+String(item.content||"").length,0);
  for(const file of Array.from(fileList||[])){
    if(queue.length>=6){toast("O LUZACODE AI aceita até 6 anexos por mensagem.");break;}
    if(file.size>3*1024*1024){toast(file.name+" ultrapassa o limite de 3 MB por anexo.");continue;}
    const mime=String(file.type||"").toLowerCase();
    const extensionIsSvg=/\.svg$/i.test(String(file.name||""));
    const isImage=imageTypes.has(mime)&&!extensionIsSvg;
    if(mime.startsWith("image/")&&!isImage&&!extensionIsSvg){
      toast("Formato de imagem não suportado: "+file.name+". Usa PNG, JPEG, WebP ou GIF.");continue;
    }
    if(!isImage&&!textExtensions.test(String(file.name||""))){
      toast("Formato não suportado: "+file.name+". Usa uma imagem compatível ou ficheiro de texto/código.");continue;
    }
    if(isImage){
      if(file.size>2.5*1024*1024){toast(file.name+" ultrapassa o limite de 2,5 MB para imagens.");continue;}
      if(imageBytes+file.size>4*1024*1024){toast("O conjunto das imagens não pode ultrapassar 4 MB por mensagem.");continue;}
    }
    try{
      const item={id:createNodeId("ai_file"),name:String(file.name||"Anexo"),mime:isImage?mime:(mime||"text/plain"),size:file.size,type:isImage?"image":"text",content:"",dataUrl:"",preview:""};
      if(isImage){
        item.dataUrl=await aiReadFile(file);
        item.preview=item.dataUrl;
        imageBytes+=file.size;
      }else{
        const raw=await file.text();
        const remaining=Math.max(0,50000-textChars);
        const content=raw.slice(0,Math.min(20000,remaining));
        if(!content){toast("O limite de texto dos anexos desta mensagem foi atingido.");continue;}
        item.content=content;
        textChars+=content.length;
        if(content.length<raw.length)toast(file.name+" foi limitado para respeitar o tamanho máximo de texto.");
      }
      queue.push(item);
    }catch(error){toast(error.message||"Não foi possível adicionar o anexo.");}
  }
  aiRenderPending(scope);aiUpdateComposer(scope);
}
function aiOpenProjectPicker(){
  if(!projects.length){toast("Ainda não existem projectos nesta conta.");return;}
  const modal=$("#aiProjectPickerModal"),list=$("#aiProjectPickerList"),selected=new Set(aiCurrentConversation("global").projectIds||[]);
  list.innerHTML=projects.map(project=>'<label class="ai-project-picker-item"><input type="checkbox" value="'+escapeHtml(project.id)+'" '+(selected.has(String(project.id))?"checked":"")+'><span><strong>'+escapeHtml(project.name||"Projecto sem nome")+'</strong><small>'+escapeHtml(project.description||"Sem descrição")+'</small></span></label>').join("");
  modal.hidden=false;
}
function aiSafeProjectFilePath(value){
  const path=String(value||"").replace(/\\/g,"/").trim();
  if(!path||path.startsWith("/")||path.split("/").includes(".."))return false;
  const forbidden=[".git","node_modules",".env","credentials","credential","secrets","secret"];
  return !path.toLowerCase().split("/").some(part=>forbidden.some(name=>part===name||(name===".env"&&part.startsWith(".env."))));
}
async function aiLoadProjectFiles(project,limit=80){
  const id=String(project?.id||"");if(!id)return {branch:"main",files:[],truncated:false};
  const repo=projectRepositoryByProject(id),uid=currentUser?.uid||activeAccountId(),branch=String(repo?.currentBranch||repo?.defaultBranch||"main");
  if(repo&&uid&&cloudDataDb&&!repoIsPending(repo.id,uid)){
    try{
      const branchRef=repoDataRef(uid,repo.id).collection("branches").doc(repoBranchId(branch));
      const [fileSnap,folderSnap]=await Promise.all([branchRef.collection("files").limit(limit).get(),branchRef.collection("folders").limit(250).get()]);
      const files=[],folders=[];fileSnap.forEach(doc=>files.push({...doc.data(),id:doc.id}));folderSnap.forEach(doc=>folders.push({...doc.data(),id:doc.id}));
      return {branch:branch,files:files.filter(file=>aiSafeProjectFilePath(projectNodePath({folders},file))).map(file=>({path:projectNodePath({folders},file),content:String(file.content??""),binary:!!file.binary,mimeType:file.mimeType||mimeForFile(file.name)})),truncated:fileSnap.size>=limit};
    }catch(error){console.warn("A IA não conseguiu ler a árvore remota do projecto; usará a cópia local.",error);}
  }
  const cached=repo?repoReadDetailLocal(repo.id,branch):null,files=cached?.files||project.files||[],folders=cached?.folders||project.folders||[];
  return {branch:branch,files:files.slice(0,limit).map(file=>({path:projectNodePath({folders},file),content:String(file.content??""),binary:!!file.binary,mimeType:file.mimeType||mimeForFile(file.name)})).filter(file=>aiSafeProjectFilePath(file.path)),truncated:files.length>limit};
}
async function aiBuildProjectContext(scope,permissions,conversation){
  if(scope==="learning")return [];
  const selected=[];
  if(scope==="project"){
    const current=projects.find(item=>String(item.id)===String(activeProjectWorkspaceId));
    if(current){
      let tree;
      const activeBranchReady=permissions.readFiles&&projectWorkspaceOpen&&projectWorkspaceRepositoryReady&&
        activeRepositoryDetail&&String(activeProjectWorkspaceId||"")===String(current.id)&&String(activeRepositoryId||"");
      if(activeBranchReady){
        const sourceFiles=Array.isArray(activeRepositoryDetail.files)?activeRepositoryDetail.files:[];
        const sourceFolders=Array.isArray(activeRepositoryDetail.folders)?activeRepositoryDetail.folders:[];
        const files=[];let truncated=sourceFiles.length>100;
        for(const file of sourceFiles.slice(0,100)){
          const path=projectNodePath({folders:sourceFolders},file);
          if(!aiSafeProjectFilePath(path))continue;
          const raw=String(file.content??"");
          if(raw.length>12000)truncated=true;
          files.push({path:path,content:raw.slice(0,12000),binary:!!file.binary,mimeType:file.mimeType||mimeForFile(file.name)});
        }
        tree={branch:String(activeRepositoryDetail.branchName||activeRepositoryBranch||"main"),files:files,truncated:truncated};
      }else{
        tree=permissions.readFiles?await aiLoadProjectFiles(current,100):{branch:"main",files:[],truncated:false};
      }
      selected.push({id:String(current.id),name:current.name||"",description:current.description||"",
        branch:String(tree.branch||activeRepositoryDetail?.branchName||"main"),
        files:tree.files,filesTruncated:tree.truncated,current:true});
    }
    if(permissions.otherProjectsRead){
      let remainingChars=240000;
      const others=projects.filter(item=>String(item.id)!==String(activeProjectWorkspaceId)).slice(0,30);
      for(const project of others){
        let files=[],branch="",truncated=false;
        if(permissions.otherProjectsReadFiles&&remainingChars>0){
          const tree=await aiLoadProjectFiles(project,40);branch=tree.branch;truncated=tree.truncated;
          files=tree.files.map(file=>{
            if(remainingChars<=0)return null;
            const content=String(file.content||"").slice(0,Math.min(6000,remainingChars));
            remainingChars-=content.length;
            return {...file,content:content};
          }).filter(Boolean);
          if(remainingChars<=0)truncated=true;
        }
        selected.push({id:String(project.id),name:project.name||"",description:project.description||"",
          branch:branch,files:files,filesTruncated:truncated,current:false});
      }
    }
  }else{
    let targets=[];
    if(permissions.allProjects)targets=projects.slice(0,100);
    else{
      const ids=Array.isArray(conversation.projectIds)?conversation.projectIds.map(String):[];
      const candidates=permissions.projectList?projects.slice(0,30):[];
      const idSet=new Set([...ids,...candidates.map(project=>String(project.id))]);
      targets=[...idSet].map(id=>projects.find(project=>String(project.id)===id)).filter(Boolean);
    }
    let remainingChars=1800000;
    for(const project of targets){
      let files=[],branch="";
      const shouldRead=permissions.readFiles&&(permissions.allProjects||(conversation.projectIds||[]).map(String).includes(String(project.id)));
      if(shouldRead&&remainingChars>0){
        const tree=await aiLoadProjectFiles(project,80);branch=tree.branch;
        files=tree.files.map(file=>{
          if(remainingChars<=0)return null;
          const content=String(file.content||"").slice(0,Math.min(12000,remainingChars));remainingChars-=content.length;
          return {...file,content:content};
        }).filter(Boolean);
      }
      selected.push({id:String(project.id),name:project.name||"",description:project.description||"",
        branch:branch,files:files,filesTruncated:remainingChars<=0});
    }
  }
  return selected;
}
async function aiMakePayload(scope,conversation,prompt,pendingAttachments){
  const recent=(conversation.messages||[]).filter(item=>!item.pending).slice(0,-1).slice(-12).map(item=>({role:item.role,content:String(item.content||"").slice(0,10000)}));
  if(scope==="learning"){
    const context=learningAIContext&&typeof learningAIContext==="object"?learningAIContext:{};
    // Payload de aprendizagem com lista positiva de campos. Nunca inclui projectos, anexos ou permissões.
    const clean=(value,max)=>String(value??"").replace(/\u0000/g,"").slice(0,max);
    const cleanList=(value,maxItems,maxChars)=>Array.isArray(value)?value.slice(0,maxItems).map(item=>clean(item,maxChars)):[];
    return {
      scope:"learning",
      prompt:String(prompt||"").slice(0,8000),
      history:recent,
      learningContext:{
        technology:clean(context.technology,80),
        level:clean(context.level,50),
        module:clean(context.module,180),
        lesson:clean(context.lesson,180),
        objective:clean(context.objective,1000),
        steps:cleanList(context.steps,8,500),
        exampleLanguage:clean(context.exampleLanguage,30),
        exampleCode:clean(context.exampleCode,3500),
        exercise:clean(context.exercise,1000),
        exerciseSteps:cleanList(context.exerciseSteps,8,400),
        hint:clean(context.hint,600),
        acceptance:cleanList(context.acceptance,6,300)
      }
    };
  }
  const permissions=aiGetPermissions(scope),contextProjects=await aiBuildProjectContext(scope,permissions,conversation);
  const attachments=(pendingAttachments||[]).map(item=>({name:item.name,mime:item.mime,type:item.type,content:item.content||"",dataUrl:item.dataUrl||""}));
  return {scope:scope,projectId:scope==="project"?String(activeProjectWorkspaceId||""):"",prompt:prompt,history:recent,aiMode:aiNormalizeMode(conversation.aiMode),permissions:permissions,projects:contextProjects,selectedProjectIds:scope==="global"?[...new Set((conversation.projectIds||[]).map(String))].slice(0,100):[],attachments:attachments,currentProjectName:scope==="project"?(projects.find(item=>String(item.id)===String(activeProjectWorkspaceId))?.name||""):""};
}
function aiSetPendingStatus(conversation,pendingId,label){
  const pending=(conversation.messages||[]).find(item=>String(item.id)===String(pendingId)&&item.pending);
  if(!pending)return;
  pending.activeStatus=String(label||"A aguardar resposta da IA…").slice(0,120);
  aiRenderScope(conversation.scope||"global");
}
function aiSetPendingActivity(conversation,pendingId,events){
  const pending=(conversation.messages||[]).find(item=>String(item.id)===String(pendingId)&&item.pending);
  if(!pending)return;
  pending.activityEvents=Array.isArray(events)?events.slice(0,40):[];
  aiRenderScope(conversation.scope||"global");
}
async function aiReadChatStream(response,conversation,pendingId,requestEvents,serverEvents){
  const contentType=String(response.headers?.get?.("content-type")||"").toLowerCase();
  if(!contentType.includes("application/x-ndjson")||!response.body?.getReader){
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||"O serviço de IA não conseguiu responder.");
    if(Array.isArray(data.activityEvents)&&!serverEvents.length)serverEvents.push(...data.activityEvents.slice(0,40));
    return data;
  }
  const reader=response.body.getReader(),decoder=new TextDecoder();
  let buffer="",result=null,streamError=null;
  const readLine=line=>{
    if(!line.trim())return;
    let event;
    try{event=JSON.parse(line);}catch(_){streamError=new Error("A resposta em fluxo do serviço de IA veio num formato inválido.");return;}
    if(event.type==="status")aiSetPendingStatus(conversation,pendingId,event.label);
    else if(event.type==="activity"&&event.event&&serverEvents.length<40){
      serverEvents.push(event.event);
      aiSetPendingActivity(conversation,pendingId,[...requestEvents,...serverEvents]);
    }else if(event.type==="result"){
      if(event.ok===false)streamError=new Error(event.data?.error||"O serviço de IA não conseguiu concluir o pedido.");
      else result=event.data||{};
    }else if(event.type==="error")streamError=new Error(event.message||"O serviço de IA não conseguiu concluir o pedido.");
  };
  while(true){
    const part=await reader.read();
    buffer+=decoder.decode(part.value||new Uint8Array(),{stream:!part.done});
    let lineEnd;
    while((lineEnd=buffer.indexOf("\n"))>=0){const line=buffer.slice(0,lineEnd);buffer=buffer.slice(lineEnd+1);readLine(line);}
    if(part.done)break;
  }
  if(buffer.trim())readLine(buffer);
  if(streamError)throw streamError;
  if(!result)throw new Error("O serviço terminou sem devolver uma resposta válida.");
  return result;
}
async function aiSendMessage(scope){
  if(aiSending)return;
  if(!currentUser?.uid){showAuthModal();toast("Entre na sua conta para conversar com o LUZACODE AI.");return;}
  const textarea=$(scope==="project"?"#projectAiComposer":scope==="learning"?"#learningAiComposer":"#aiComposer");
  const send=$(scope==="project"?"#projectAiSendBtn":scope==="learning"?"#learningAiSendBtn":"#aiSendBtn");
  const prompt=String(textarea?.value||"").trim();
  const pendingAttachments=scope==="learning"?[]:(aiPending[scope]||[]).slice();
  if(!prompt&&!pendingAttachments.length)return;if(prompt.length>8000){toast("A mensagem ultrapassa o limite permitido.");return;}
  const conversation=aiCurrentConversation(scope);
  if(scope!=="learning")conversation.aiMode=aiNormalizeMode(conversation.aiMode);
  if(!conversation.messages.length)conversation.title=aiPlainTitle(prompt||pendingAttachments[0]?.name||"Nova conversa");
  if(scope==="learning")conversation.model="learning-assistant-v1";
  const userMessage={id:createNodeId("ai_message"),role:"user",content:prompt||"Analisa os anexos que enviei.",attachments:pendingAttachments.map(item=>({name:item.name,type:item.type})),createdAt:new Date().toISOString()};
  conversation.messages.push(userMessage);conversation.updatedAt=userMessage.createdAt;textarea.value="";aiPending[scope]=[];aiSaveState();aiRenderScope(scope);aiRenderPending(scope);
  aiSending=true;aiUpdateComposer(scope);if(send)send.textContent="…";
  const pendingId=createNodeId("ai_message");
  const pendingMessage={id:pendingId,role:"assistant",content:"",createdAt:new Date().toISOString(),pending:true,activeStatus:"A preparar pedido…",activityEvents:[]};
  conversation.messages.push(pendingMessage);aiRenderScope(scope);
  const requestEvents=[],serverEvents=[];
  try{
    const token=await currentUser.getIdToken();
    aiSetPendingStatus(conversation,pendingId,"A preparar contexto autorizado…");
    const payload=await aiMakePayload(scope,conversation,prompt||"Analisa os anexos que enviei.",pendingAttachments);
    requestEvents.push({label:"Pedido preparado",status:"completed"});
    aiSetPendingActivity(conversation,pendingId,requestEvents);
    aiSetPendingStatus(conversation,pendingId,"A enviar pedido ao serviço de IA…");
    const response=await fetch(LUZACODE_AI_API+"/api/chat",{
      method:"POST",
      headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json","Accept":"application/x-ndjson"},
      body:JSON.stringify(payload)
    });
    aiSetPendingStatus(conversation,pendingId,"A receber resposta do serviço de IA…");
    const data=await aiReadChatStream(response,conversation,pendingId,requestEvents,serverEvents);
    const finalEvents=[...requestEvents,...serverEvents,{label:"Resposta recebida",status:"completed"}].slice(0,40);
    const index=conversation.messages.findIndex(item=>item.id===pendingId);
    const assistant={id:pendingId,role:"assistant",content:String(data.answer||"Não foi possível produzir uma resposta."),createdAt:new Date().toISOString(),usage:data.usage||null,model:data.model||"",pluginActions:Array.isArray(data.pendingActions)?data.pendingActions:[],activityEvents:finalEvents,activityExpanded:pendingMessage.activityExpanded===true};
    if(index>=0)conversation.messages[index]=assistant;else conversation.messages.push(assistant);conversation.updatedAt=assistant.createdAt;
  }catch(error){
    const index=conversation.messages.findIndex(item=>item.id===pendingId);
    const finalEvents=[...requestEvents,...serverEvents,{label:"Pedido não concluído",status:"failed"}].slice(0,40);
    if(index>=0)conversation.messages.splice(index,1);
    const failure={id:createNodeId("ai_message"),role:"assistant",content:"Não consegui concluir esta resposta. "+String(error.message||"Verifique a ligação e tente novamente."),createdAt:new Date().toISOString(),isError:true,activityEvents:finalEvents,activityExpanded:pendingMessage.activityExpanded===true};
    conversation.messages.push(failure);conversation.updatedAt=failure.createdAt;
  }finally{aiSending=false;aiSaveState();aiRenderScope(scope);aiUpdateComposer(scope);if(send)send.innerHTML=luzaIcon("send",16);}
}
function aiOpenConversation(scope,id){const item=aiConversations.find(chat=>String(chat.id)===String(id)&&chat.scopeKey===aiScopeKey(scope));if(!item)return;aiActiveByScope[aiScopeKey(scope)]=item.id;aiSaveState();aiSetMenuOpen(scope,false);aiRenderScope(scope);}
function aiDeletePending(scope,id){aiPending[scope]=(aiPending[scope]||[]).filter(item=>item.id!==id);aiRenderPending(scope);aiUpdateComposer(scope);}
function aiRenderModeOptions(scope){
  if(scope==="learning")return;
  const menu=$("#"+(scope==="project"?"projectAiAttachMenu":"aiAttachMenu"));
  if(!menu)return;
  const selected=aiNormalizeMode(aiCurrentConversation(scope).aiMode);
  menu.querySelectorAll("[data-ai-mode]").forEach(button=>{
    const active=button.dataset.aiMode===selected;
    button.classList.toggle("is-selected",active);
    button.setAttribute("aria-pressed",String(active));
  });
}
function aiSetConversationMode(scope,value){
  if(scope==="learning")return;
  const mode=aiNormalizeMode(value),conversation=aiCurrentConversation(scope);
  conversation.aiMode=mode;
  conversation.updatedAt=new Date().toISOString();
  aiSaveState();
  aiRenderModeOptions(scope);
  toast(aiModeLabel(mode)+" seleccionado nesta conversa.");
}
function aiOpenAttachMenu(scope){
  const menu=$("#"+(scope==="project"?"projectAiAttachMenu":"aiAttachMenu")),btn=$("#"+(scope==="project"?"projectAiPlusBtn":"aiPlusBtn"));
  if(!menu||!btn)return;menu.hidden=!menu.hidden;btn.setAttribute("aria-expanded",String(!menu.hidden));
  if(!menu.hidden)aiRenderModeOptions(scope);
}
function aiHandleAttach(scope,kind){
  const menu=$("#"+(scope==="project"?"projectAiAttachMenu":"aiAttachMenu")),plus=$("#"+(scope==="project"?"projectAiPlusBtn":"aiPlusBtn"));
  if(menu)menu.hidden=true;if(plus)plus.setAttribute("aria-expanded","false");
  if(kind==="project"&&scope==="global"){aiOpenProjectPicker();return;}
  const input=$("#"+(scope==="project"?(kind==="photo"?"projectAiPhotoInput":"projectAiFileInput"):(kind==="photo"?"globalAiPhotoInput":"globalAiFileInput")));input?.click();
}
function aiRunProjectTask(kind){
  if(aiSending){toast("A IA está a processar outro pedido. Tenta novamente quando terminar.");return;}
  const textarea=$("#projectAiComposer");
  if(!textarea)return;
  const prompts={
    diagnose:"Faz um diagnóstico detalhado do projecto actualmente aberto. Usa apenas os ficheiros e metadados que estão realmente disponíveis e autorizados nesta conversa. Avalia a estrutura, organização, dependências, riscos técnicos, acessibilidade, segurança e manutenção. Distingue problemas confirmados de hipóteses. Não alteres ficheiros, não executes código e não afirmes que fizeste testes que não foram executados. Se a leitura de ficheiros não estiver autorizada ou não houver contexto suficiente, explica exactamente o que falta.",
    errors:"Identifica erros e problemas no código do projecto actualmente aberto. Analisa os ficheiros reais que estiverem disponíveis e autorizados, indica o ficheiro e a localização quando conseguires confirmar, explica o impacto e propõe a correcção. Separa erros confirmados de possíveis problemas. Não afirmes que executaste testes ou código se isso não aconteceu e não alteres ficheiros sem pedido e confirmação.",
    convert:"Quero converter código deste projecto para outra linguagem, framework ou formato. Usa apenas o contexto e os ficheiros que estiverem autorizados. Primeiro identifica o que consegues realmente analisar; se eu ainda não tiver indicado o formato de destino, pergunta qual é. Não alteres ficheiros nem substituas código antes de eu confirmar a conversão."
  };
  const prompt=prompts[kind];
  if(!prompt)return;
  const menu=$("#projectAiAttachMenu"),plus=$("#projectAiPlusBtn");
  if(menu)menu.hidden=true;
  if(plus)plus.setAttribute("aria-expanded","false");
  textarea.value=prompt;
  aiUpdateComposer("project");
  textarea.focus();
  if(kind!=="convert")void aiSendMessage("project");
}
function aiCopyCode(scope,messageId,index){
  const message=aiCurrentConversation(scope).messages.find(item=>String(item.id)===String(messageId)),blocks=[...String(message?.content||"").matchAll(/\x60{3}([^\n\x60]*)\n([\s\S]*?)\x60{3}/g)];
  if(blocks[Number(index)]){const value=blocks[Number(index)][2].replace(/\s+$/,"");if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>toast("Código copiado."),()=>toast("Não foi possível copiar o código."));else toast("A cópia automática não está disponível.");}
}
async function aiApplyCodeBlock(messageId,index){
  const projectId=String(activeProjectWorkspaceId||"");
  const conversation=aiCurrentConversation("project");
  if(!projectId||String(conversation.projectId||"")!==projectId){
    toast("Abre o projecto associado a esta conversa antes de aplicar o código.");return;
  }
  if(!aiGetPermissions("project").editFiles){toast("A permissão para alterar ficheiros não está activa.");return;}
  if(!projectWorkspaceRepositoryReady||!activeRepositoryDetail){toast("O repositório do projecto ainda não está pronto.");return;}
  const message=conversation.messages.find(item=>String(item.id)===String(messageId));
  const blocks=[...String(message?.content||"").matchAll(/\x60{3}([^\n\x60]*)\n([\s\S]*?)\x60{3}/g)];
  const block=blocks[Number(index)];
  if(!block)return;
  const header=String(block[1]||"").trim();
  const code=String(block[2]||"").replace(/\s+$/,"");
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo)return;
  const target=(activeRepositoryDetail.files||[]).find(file=>String(file.id)===String(activeFileId));
  if(!target){toast("Abre primeiro no editor o ficheiro que pretendes actualizar.");return;}
  const hinted=header.split(/\s+/).slice(1).join(" ").trim();
  if(hinted){
    const currentPath=projectNodePath(editorProject||{},target);
    if(hinted!==currentPath&&hinted!==String(target.name)){
      toast("Esta sugestão indica o ficheiro "+hinted+". Abre esse ficheiro no editor antes de aplicar o código.");return;
    }
  }
  if(!confirm("Substituir todo o conteúdo do ficheiro aberto (“"+target.name+"”) pelo código sugerido? A alteração será guardada no repositório."))return;
  const originalContent=target.content;
  target.content=code;
  try{
    const synced=await repoSaveWorkingTree(repo.id,activeRepositoryDetail.branchName||activeRepositoryBranch,activeRepositoryDetail.files,activeRepositoryDetail.folders);
    if(synced===false){
      if(repositoryEditorLoaded&&String(activeFileId)===String(target.id)&&editorProject){
        editorProject.files=repoCopy(activeRepositoryDetail.files);
        const updated=editorProject.files.find(file=>String(file.id)===String(target.id));
        if(updated)showFileInEditor(updated);
        updateLines();renderFileSystem();editorDirty=false;resetEditorHistory();
      }
      toast("A alteração foi guardada neste dispositivo, mas a sincronização com a conta está pendente. O commit não foi criado.");
      return;
    }
  }catch(error){
    target.content=originalContent;
    if(repositoryEditorLoaded&&String(activeFileId)===String(target.id)&&editorProject){
      editorProject.files=repoCopy(activeRepositoryDetail.files);
      const restored=editorProject.files.find(file=>String(file.id)===String(target.id));
      if(restored)showFileInEditor(restored);
      updateLines();renderFileSystem();
    }
    toast(error.message||"Não foi possível guardar a alteração; o conteúdo anterior foi restaurado.");
    return;
  }
  if(repositoryEditorLoaded&&String(activeFileId)===String(target.id)&&editorProject){
    editorProject.files=repoCopy(activeRepositoryDetail.files);
    const updated=editorProject.files.find(file=>String(file.id)===String(target.id));
    if(updated)showFileInEditor(updated);
    updateLines();renderFileSystem();editorDirty=false;resetEditorHistory();
  }
  if(aiGetPermissions("project").commits&&confirm("O ficheiro foi guardado no repositório. Pretendes criar também um commit desta alteração?")){
    try{
      await repoCreateCommit("Actualização sugerida pela IA");
      toast("Ficheiro actualizado e commit criado.");
      return;
    }catch(error){
      toast("O ficheiro foi guardado, mas o commit não foi criado: "+String(error.message||"erro desconhecido"));
      return;
    }
  }
  toast("Alteração aplicada ao ficheiro "+target.name+" e guardada no repositório.");
}
function aiOpenPermissions(scope){
  aiSetMenuOpen(scope,false);aiLoadAccountState();aiPermissionEditingScope=scope;
  const project=scope==="project"?projects.find(item=>String(item.id)===String(activeProjectWorkspaceId)):null;
  $("#aiPermissionsScopeLabel").textContent=scope==="project"?"Projecto · "+(project?.name||"Projecto actual"):"Modo geral";
  $("#aiPermissionsScopeDescription").textContent=scope==="project"?"Estas permissões aplicam-se apenas à IA dentro deste projecto.":"Estas permissões aplicam-se à IA principal e aos projectos escolhidos.";
  const perms=aiGetPermissions(scope);
  $("#aiPermissionsModal .ai-global-only").forEach(row=>{row.hidden=scope==="project";});
  Object.entries({projectList:"aiPermissionProjectList",allProjects:"aiPermissionAllProjects",readFiles:"aiPermissionReadFiles",createProjects:"aiPermissionCreateProjects",autoSaveProjects:"aiPermissionAutoSaveProjects",attachments:"aiPermissionAttachments",editFiles:"aiPermissionEditFiles",runCode:"aiPermissionRunCode",database:"aiPermissionDatabase",deploy:"aiPermissionDeploy"}).forEach(([key,id])=>{
    const input=$("#"+id);if(input){input.checked=key==="createProjects"?scope==="global":!!perms[key];input.disabled=key==="createProjects"||key==="runCode"||(scope==="project"&&["projectList","allProjects","createProjects","database","deploy"].includes(key))||(scope==="global"&&key==="editFiles")||(scope==="global"&&["database","deploy"].includes(key)&&!perms.allProjects);}
  });
  $("#aiPermissionsModal").hidden=false;
}
$("#aiPermissionAllProjects")?.addEventListener("change",event=>{
  const allowed=!!event.target.checked;
  ["aiPermissionDatabase","aiPermissionDeploy"].forEach(id=>{const input=$("#"+id);if(input)input.disabled=!allowed;});
});
async function aiSavePermissions(reset){
  const scope=aiPermissionEditingScope,updatedAt=new Date().toISOString();
  const modal=$("#aiPermissionsModal"),saveButton=$("[data-ai-save-permissions]");
  if(saveButton){saveButton.disabled=true;saveButton.textContent="A confirmar no servidor…";}
  if(scope==="project"){
    const id=String(activeProjectWorkspaceId||"");
    if(reset)delete aiPermissionStore.projects[id];
    else aiPermissionStore.projects[id]={readFiles:!!$("#aiPermissionReadFiles")?.checked,attachments:!!$("#aiPermissionAttachments")?.checked,editFiles:!!$("#aiPermissionEditFiles")?.checked,projectList:false,allProjects:false,database:false,deploy:false,runCode:false,createProjects:false};
    if(!aiPermissionStore.projectUpdatedAt||typeof aiPermissionStore.projectUpdatedAt!=="object")aiPermissionStore.projectUpdatedAt={};
    aiPermissionStore.projectUpdatedAt[id]=updatedAt;
  }else{
    if(reset)aiPermissionStore.global=null;
    else aiPermissionStore.global={
      projectList:!!$("#aiPermissionProjectList")?.checked,
      allProjects:!!$("#aiPermissionAllProjects")?.checked,
      readFiles:!!$("#aiPermissionReadFiles")?.checked||!!$("#aiPermissionAllProjects")?.checked,
      attachments:!!$("#aiPermissionAttachments")?.checked,
      createProjects:true,
      autoSaveProjects:!!$("#aiPermissionAutoSaveProjects")?.checked,
      editFiles:false,
      database:!!$("#aiPermissionAllProjects")?.checked&&!!$("#aiPermissionDatabase")?.checked,
      deploy:!!$("#aiPermissionAllProjects")?.checked&&!!$("#aiPermissionDeploy")?.checked,
      runCode:false
    };
    aiPermissionStore.globalUpdatedAt=updatedAt;
  }
  aiSaveState();
  // A autorização tem de ser gravada directamente, sem depender da sincronização das conversas.
  // Uma falha em ai_messages/ai_conversations nunca pode impedir a gravação da permissão.
  if(aiCloudSyncTimer){clearTimeout(aiCloudSyncTimer);aiCloudSyncTimer=null;}
  const uid=String(activeAccountId()||"");
  const projectId=scope==="project"?String(activeProjectWorkspaceId||""):"";
  let synced=false,syncError="";
  try{
    if(!uid)throw new Error("Não existe uma sessão autenticada para guardar as permissões.");
    if(scope==="project"&&!projectId)throw new Error("Não existe um projecto activo para guardar estas permissões.");
    // Espera por uma sincronização já em curso para evitar que uma escrita antiga termine depois desta.
    await aiCloudSyncQueue.catch(()=>false);
    synced=await aiCloudSavePermission(uid,scope,projectId,aiCloudPermissionPayload(scope,projectId));
    if(!synced)throw new Error("A sessão mudou antes de a gravação das permissões ser confirmada.");
    writeAccountJSON(AI_PERMISSION_STORE,aiPermissionStore,uid);
  }catch(error){
    syncError=String(error?.message||"erro desconhecido");
    console.warn("LUZACODE AI: não foi possível confirmar a gravação das permissões.",error);
  }
  if(saveButton){saveButton.disabled=false;saveButton.textContent="Guardar permissões";}
  if(!synced){
    if(modal)modal.hidden=false;
    aiRenderScope(scope);
    toast("Não foi possível confirmar as permissões no servidor. A IA continuará a bloquear a criação até a gravação ser concluída. "+syncError.slice(0,150));
    return false;
  }
  if(modal)modal.hidden=true;
  aiRenderScope(scope);
  aiScheduleCloudSync();
  toast(reset?"Permissões padrão restauradas e confirmadas no servidor.":"Permissões da IA guardadas e confirmadas no servidor.");
  return true;
}

function aiRenderPlugins(){
  const target=$("#aiPluginsProjects");if(!target)return;
  if(!projects.length){target.innerHTML='<div class="ai-plugins-empty">Ainda não existem projectos nesta conta.</div>';return;}
  target.innerHTML=projects.map(project=>{
    const id=escapeHtml(project.id),name=escapeHtml(project.name||"Projecto sem nome");
    return '<article class="ai-plugins-project"><div class="ai-plugins-project-heading">'+luzaIcon("folder",19)+'<div><strong>'+name+'</strong><small>Ligações independentes deste projecto</small></div></div><div class="ai-plugins-project-actions"><button type="button" data-ai-plugin-open="database" data-project-id="'+id+'">'+luzaIcon("database",15)+' Bases de dados</button><button type="button" data-ai-plugin-open="deploy" data-project-id="'+id+'">'+luzaIcon("cloud-upload",15)+' Deploy</button></div></article>';
  }).join("");
}
function aiOpenPlugins(){
  if(!aiLoadAccountState())return;
  aiSetMenuOpen("global",false);aiRenderPlugins();
  const modal=$("#aiPluginsModal");if(modal)modal.hidden=false;
}
async function aiOpenProjectPlugin(projectId,area){
  const project=projects.find(item=>String(item.id)===String(projectId));
  if(!project||!["database","deploy"].includes(area))return;
  $("#aiPluginsModal").hidden=true;
  const opened=await enterProjectWorkspace(String(project.id),"projects");
  if(!opened)return;
  projectWorkspaceReturnPage="ai";
  setProjectArea(area,{skipSave:true});
}
async function aiExecutePluginAction(messageId,actionId){
  const permissions=aiGetPermissions("global");
  if(!permissions.allProjects||!permissions.deploy){toast("Autoriza o acesso a todos os projectos e o plugin Deploy primeiro.");return;}
  const conversation=aiCurrentConversation("global");
  const message=conversation.messages.find(item=>String(item.id)===String(messageId));
  const action=message?.pluginActions?.find(item=>String(item.id)===String(actionId));
  if(!action||action.status==="completed")return;
  const provider=String(action.provider||"");
  if(!["cloudflare","netlify","vercel"].includes(provider)){toast("Este fornecedor não está disponível para pré-visualização por plugin.");return;}
  const project=projects.find(item=>String(item.id)===String(action.projectId));
  if(!project){toast("O projecto seleccionado já não está disponível.");return;}
  if(!confirm("Confirmar publicação de pré-visualização para "+(project.name||"este projecto")+"?\\n\\nSerá usado o ambiente PREVIEW. A versão de produção não será alterada."))return;
  const button=document.querySelector('[data-ai-execute-plugin="'+CSS.escape(actionId)+'"]');
  if(button){button.disabled=true;button.textContent="A preparar ficheiros…";}
  try{
    const tree=await aiLoadProjectFiles(project,400);
    const files=(tree.files||[]).filter(file=>aiSafeProjectFilePath(file.path)).map(file=>({path:file.path,content:file.content,binary:!!file.binary,mimeType:file.mimeType||"application/octet-stream"}));
    if(!files.length)throw new Error("O projecto não tem ficheiros nesta branch.");
    const total=files.reduce((sum,file)=>sum+(file.binary?Math.floor(String(file.content).length*.75):new TextEncoder().encode(String(file.content)).length),0);
    if(total>8*1024*1024)throw new Error("O projecto excede 8 MB para este tipo de pré-visualização.");
    if(button)button.textContent="A enviar para o fornecedor…";
    const token=await currentUser.getIdToken();
    const response=await fetch(LUZACODE_AI_API+"/api/plugins/execute",{
      method:"POST",headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},
      body:JSON.stringify({scope:"global",confirmed:true,projectId:String(project.id),projectName:project.name||"Projecto LUZACODE",branchName:tree.branch||"main",provider:provider,permissions:{allProjects:true,deploy:true},authorizedProjectIds:projects.map(item=>String(item.id)),files:files})
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||"O serviço de Deploy não conseguiu criar a pré-visualização.");
    action.status="completed";action.url=data.deployment?.url||data.deployment?.deploymentUrl||"";action.deploymentId=data.deployment?.id||"";action.updatedAt=new Date().toISOString();
    toast("Pedido de pré-visualização enviado para "+({cloudflare:"Cloudflare Pages",netlify:"Netlify",vercel:"Vercel"})[provider]+".");
  }catch(error){
    action.status="failed";action.error=String(error.message||"Não foi possível concluir o Deploy.");
    toast(action.error);
  }finally{aiSaveState();aiRenderScope("global");}
}
function aiFindProjectAction(scope,conversationId,messageId,actionId){
  const conversation=aiConversations.find(item=>String(item.id)===String(conversationId)&&item.scopeKey===aiScopeKey(scope));
  const message=conversation?.messages?.find(item=>String(item.id)===String(messageId));
  const action=message?.pluginActions?.find(item=>String(item.id)===String(actionId));
  return {conversation,message,action};
}
function aiOpenProjectActionReview(scope,messageId,actionId){
  const conversation=aiCurrentConversation(scope);
  const found=aiFindProjectAction(scope,conversation.id,messageId,actionId);
  const action=found.action,modal=$("#aiProjectActionModal"),preview=$("#aiProjectActionPreview");
  if(!action||!modal||!preview||["completed","processing","testing"].includes(String(action.status||"")))return;
  if(action.type==="create_project"){
    if(scope!=="global"||!aiGetPermissions("global").createProjects){toast("A criação de projectos só está disponível na IA principal.");return;}
    if(!Array.isArray(action.files)||!action.files.length){toast("A proposta ainda não contém ficheiros. Pede à IA para gerar o projecto completo.");return;}
    void aiStartProjectTest(scope,messageId,actionId);
    return;
  }
  if(action.type==="update_project_files"){
    const permissions=aiGetPermissions("project");
    if(scope!=="project"||!projectWorkspaceOpen||!projectWorkspaceRepositoryReady||!activeRepositoryDetail||!permissions.readFiles||!permissions.editFiles||String(activeProjectWorkspaceId||"")!==String(action.projectId||"")){toast("O repositório actual e as permissões de leitura e edição têm de continuar activos.");return;}
  }
  const items=action.operations||[];
  const list=items.map(item=>{
    const path=String(item.path||"");
    const operation=item.operation==="create"?"Criar ficheiro":"Substituir ficheiro";
    const content=String(item.content||"");
    const previewText=content.length>900?content.slice(0,900)+"\n… (pré-visualização truncada)":content;
    return '<li class="ai-project-action-file"><div><strong>'+escapeHtml(path)+'</strong><small>'+operation+' · '+content.length.toLocaleString("pt-PT")+' caracteres</small></div><details><summary>Pré-visualizar código</summary><pre><code>'+escapeHtml(previewText)+'</code></pre></details></li>';
  }).join("");
  $("#aiProjectActionTitle").textContent="Rever alterações antes de aplicar";
  $("#aiProjectActionDescription").textContent="Confirma cada ficheiro. As alterações só serão aplicadas ao projecto actualmente aberto depois da tua confirmação.";
  preview.innerHTML='<div class="ai-project-action-summary"><strong>'+escapeHtml(String(action.projectName||"Projecto"))+'</strong><span>'+items.length+' alteração(ões)</span></div><ol class="ai-project-action-file-list">'+list+'</ol>';
  modal.dataset.actionScope=scope;
  modal.dataset.conversationId=String(conversation.id);
  modal.dataset.messageId=String(messageId);
  modal.dataset.actionId=String(actionId);
  const confirmButton=$("#aiProjectActionConfirm");
  if(confirmButton){confirmButton.disabled=false;confirmButton.textContent="Confirmar e guardar alterações";}
  const status=$("#aiProjectActionStatus");if(status)status.textContent="";
  modal.hidden=false;
}

function aiBuildProjectTreeFromAction(files){
  if(!Array.isArray(files)||!files.length||files.length>18)throw new Error("A proposta não contém uma árvore de ficheiros válida.");
  const folders=[],createdFiles=[],folderByPath=new Map(),seen=new Set();
  let total=0;
  for(const item of files){
    const path=String(item?.path||"").replace(/\\/g,"/").trim();
    const content=String(item?.content??"");
    if(!aiSafeProjectFilePath(path)||path.split("/").some(part=>!part||part==="."||part===".."))throw new Error("Caminho de ficheiro não permitido: "+path);
    if(seen.has(path.toLowerCase()))throw new Error("A proposta contém caminhos duplicados: "+path);
    if(content.length>10000)throw new Error("O ficheiro "+path+" ultrapassa o limite permitido.");
    total+=content.length;if(total>48000)throw new Error("O projecto ultrapassa o limite de conteúdo permitido.");
    seen.add(path.toLowerCase());
    const parts=path.split("/");let parentId=null;
    for(let index=0;index<parts.length-1;index++){
      const folderPath=parts.slice(0,index+1).join("/").toLowerCase();
      let folderId=folderByPath.get(folderPath);
      if(!folderId){
        const name=cleanNodeName(parts[index]);if(!name)throw new Error("Nome de pasta inválido em "+path);
        if(isNameTaken(createdFiles,folders,name,parentId,"folder"))throw new Error("Existem nomes de pasta duplicados na proposta.");
        folderId=createNodeId("folder");
        folders.push({id:folderId,name:name,parentId:parentId,order:folders.length});
        folderByPath.set(folderPath,folderId);
      }
      parentId=folderId;
    }
    const name=cleanNodeName(parts[parts.length-1]);if(!name)throw new Error("Nome de ficheiro inválido em "+path);
    if(isNameTaken(createdFiles,folders,name,parentId,"file"))throw new Error("Existem nomes de ficheiro duplicados na proposta.");
    createdFiles.push({id:createNodeId("file"),name:name,parentId:parentId,content:content,binary:false,mimeType:mimeForFile(name),order:createdFiles.length});
  }
  return {files:createdFiles,folders:folders};
}
async function aiLoadProjectDraftFromAction(action){
  if(!activeAccountId())throw new Error("Inicia sessão antes de testar um projecto.");
  if(editorDirty){
    if(!confirm("Existem alterações por guardar no Editor. Guardar o projecto actual antes de abrir o novo teste?"))throw new Error("Teste cancelado para preservar as alterações actuais.");
    if(!await saveProject())throw new Error("Não foi possível guardar o projecto actualmente aberto.");
  }
  const tree=aiBuildProjectTreeFromAction(action.files);
  const preferredPath=String(action.entryFile||"");
  const preferred=tree.files.find(file=>projectNodePath({folders:tree.folders},file)===preferredPath)||tree.files.find(file=>file.name.toLowerCase()==="index.html")||tree.files.find(file=>["html","htm"].includes(getFileExtension(file.name)));
  if(!preferred)throw new Error("O projecto precisa de um ficheiro HTML de entrada.");
  const name=String(action.projectName||"").trim(),description=String(action.description||"");
  if(name.length<2||name.length>80)throw new Error("O nome do projecto é inválido.");
  const now=new Date().toISOString();
  const project=normalizeProject({id:null,name:name,description:description,lang:"html",code:preferred.content,files:tree.files,folders:tree.folders,favorite:false,created:now,updated:now,projectType:["website","webapp","mobile","game2d","game3d"].includes(String(action.projectType))?String(action.projectType):"website",templateId:"ai-generated-browser",framework:String(action.framework||"HTML + CSS + JavaScript"),runtimeTarget:"browser",runtimeReady:true,templateVersion:"ai-v1",setupCommand:"",packageName:projectWizardSlug(name)});
  const session=createEditorProjectSession(project,{currentProjectId:null,activeFileId:String(preferred.id),activeFileStrategy:"primary",dirty:true});
  resetPreviewHistory();
  currentProjectId=null;
  editorProject=session.project;
  editorProject.id=null;
  activeFileId=session.activeFileId||String(preferred.id);
  selectedFolderId=session.selectedFolderId;
  expandedFolderIds.clear();
  if(preferred.parentId)expandFolderPath(preferred.parentId);
  window.openFileIds=session.openFileIds;
  editorDirty=true;editorRevision++;
  const editorPreferred=editorProject.files.find(file=>String(file.id)===String(activeFileId));
  $("#projectName").value=name;$("#language").value="html";
  showFileInEditor(editorPreferred);
  window.LuzaCodeEditor?.setLanguageForFile(editorPreferred?.name||"index.html","html");
  updateLines();renderFileSystem();resetEditorHistory();starterTemplateDraftUsed=true;
  action.testDraftCreated=String(editorProject.created||now);
  $("#console").textContent="Pré-visualização do projecto gerado pela IA. Revê o resultado; as alterações continuam num rascunho até decidires guardar.";
  showPage("write");
  window.dispatchEvent(new CustomEvent("luzacode:ai-project-test-started"));
  runCode(activeFileId);
  document.querySelector('[data-editor-view="preview"]')?.click();
  window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
  return action.testDraftCreated;
}

function aiEnsureActionFolder(project,folderPath,folderMap){
  const parts=folderPath.split("/").filter(Boolean);let parentId=null;
  for(const part of parts){
    const key=(parentId||"root")+"/"+part.toLocaleLowerCase("pt");
    let id=folderMap.get(key);
    if(!id){
      const found=(project.folders||[]).find(folder=>String(folder.parentId||"")===String(parentId||"")&&String(folder.name||"").toLocaleLowerCase("pt")===part.toLocaleLowerCase("pt"));
      if(found)id=String(found.id);
      else{
        const name=cleanNodeName(part);if(!name)throw new Error("Nome de pasta inválido.");
        id=createNodeId("folder");
        project.folders.push({id:id,name:name,parentId:parentId,order:project.folders.length});
      }
      folderMap.set(key,id);
    }
    parentId=id;
  }
  return parentId;
}
async function aiApplyProjectFileChanges(action){
  const permissions=aiGetPermissions("project");
  if(!permissions.readFiles||!permissions.editFiles)throw new Error("A leitura e a edição de ficheiros têm de estar autorizadas.");
  const projectId=String(action.projectId||"");
  if(!projectWorkspaceOpen||!projectWorkspaceRepositoryReady||!activeRepositoryDetail||!activeRepositoryId)
    throw new Error("O repositório do projecto ainda não está pronto para receber alterações.");
  if(!projectId||projectId!==String(activeProjectWorkspaceId||""))
    throw new Error("A IA só pode alterar o projecto actualmente aberto.");
  const repo=luzacodeRepositories.find(item=>String(item.id)===String(activeRepositoryId));
  if(!repo||String(repo.projectId||"")!==projectId)
    throw new Error("O repositório activo não pertence ao projecto desta conversa.");
  const branch=String(activeRepositoryDetail.branchName||activeRepositoryBranch||repo.currentBranch||"main");
  const files=repoCopy(activeRepositoryDetail.files||[]);
  const folders=repoCopy(activeRepositoryDetail.folders||[]);
  const operations=Array.isArray(action.operations)?action.operations:[];
  if(!operations.length||operations.length>12)throw new Error("A proposta de alterações não é válida.");
  const tree={files:files,folders:folders};
  const currentPaths=new Map(files.map(file=>[projectNodePath(tree,file).toLowerCase(),file]));
  const folderMap=new Map();
  for(const folder of folders)folderMap.set(projectNodePath(tree,folder).replace(/\\/g,"/").toLowerCase(),String(folder.id));
  const seen=new Set();let total=0;
  for(const operation of operations){
    const path=String(operation.path||"").replace(/\\/g,"/").trim();
    const content=String(operation.content??"");
    const kind=String(operation.operation||"");
    if(!aiSafeProjectFilePath(path)||path.split("/").some(part=>!part||part==="."||part===".."))
      throw new Error("Caminho não permitido: "+path);
    const key=path.toLowerCase();
    if(seen.has(key))throw new Error("A proposta contém caminhos duplicados: "+path);
    seen.add(key);
    total+=content.length;
    if(content.length>10000||total>40000)throw new Error("A proposta ultrapassa o limite de conteúdo permitido.");
    const existing=currentPaths.get(key);
    if(kind==="create"){
      if(existing)throw new Error("O ficheiro já existe e não será substituído automaticamente: "+path);
      const parts=path.split("/"),name=cleanNodeName(parts.pop());
      const parentId=aiEnsureActionFolder(tree,parts.join("/"),folderMap);
      if(!name||isNameTaken(files,folders,name,parentId,"file"))
        throw new Error("Já existe um ficheiro ou pasta com esse nome: "+name);
      const file={id:createNodeId("file"),name:name,parentId:parentId,content:content,binary:false,mimeType:mimeForFile(name),order:files.length};
      files.push(file);currentPaths.set(key,file);
    }else if(kind==="update"){
      if(!existing||existing.binary)
        throw new Error("O ficheiro a substituir já não existe ou não é um ficheiro de texto: "+path);
      existing.content=content;
    }else throw new Error("Operação não suportada: "+kind);
  }
  const saved=await repoSaveWorkingTree(repo.id,branch,files,folders);
  if(repositoryEditorLoaded&&String(activeRepositoryId)===String(repo.id)&&editorProject){
    editorProject.files=repoCopy(activeRepositoryDetail.files||[]);
    editorProject.folders=repoCopy(activeRepositoryDetail.folders||[]);
    if(projectWorkspaceArea==="editor"){
      if(!getFileById(activeFileId))activeFileId=String(getPrimaryFile(editorProject)?.id||editorProject.files[0]?.id||"");
      showFileInEditor(getFileById(activeFileId));
      updateLines();renderFileSystem();resetEditorHistory();
    }
  }
  const synced=saved===true&&!!currentUser?.uid&&!!cloudDataDb&&repo.syncState==="synced"&&!repoIsPending(repo.id,currentUser.uid);
  return {savedLocally:true,synced:synced,branch:branch};
}
function aiOpenCreatedProject(projectId){
  const id=String(projectId||"");if(!id)return;
  void openProject(id).then(opened=>{if(opened)showPage("write");});
}
async function aiStartProjectTest(scope,messageId,actionId){
  const conversation=aiCurrentConversation(scope);
  const found=aiFindProjectAction(scope,conversation.id,messageId,actionId);
  const action=found.action;
  if(!action||action.type!=="create_project"||["completed","processing","testing"].includes(String(action.status||"")))return;
  if(scope!=="global"||!aiGetPermissions("global").createProjects){toast("A criação de projectos não está autorizada nesta conversa.");return;}
  if(!Array.isArray(action.files)||!action.files.length){toast("A proposta não contém ficheiros para testar.");return;}
  aiProjectTestTarget={scope:scope,conversationId:String(conversation.id),messageId:String(messageId),actionId:String(actionId)};
  action.status="testing";action.error="";
  aiSaveState();aiRenderScope(scope);
  try{
    await aiLoadProjectDraftFromAction(action);
    action.status="tested";action.updatedAt=new Date().toISOString();
    aiSaveState();aiRenderScope(scope);
    toast("Pré-visualização aberta no Editor. Volta à IA quando terminares o teste.");
  }catch(error){
    action.status="failed";action.error=String(error?.message||"Não foi possível abrir a pré-visualização.");
    aiProjectTestTarget=null;
    window.dispatchEvent(new CustomEvent("luzacode:ai-project-test-ended"));
    aiSaveState();aiRenderScope(scope);toast(action.error);
  }
}
function aiContinueTestedProject(scope,messageId,actionId){
  const conversation=aiCurrentConversation(scope);
  const found=aiFindProjectAction(scope,conversation.id,messageId,actionId);
  const action=found.action;
  if(!action||action.type!=="create_project"||action.status!=="tested")return;
  if(editorProject&&String(editorProject.created||"")===String(action.testDraftCreated||"")&&!currentProjectId){
    aiProjectTestTarget={scope:scope,conversationId:String(conversation.id),messageId:String(messageId),actionId:String(actionId)};
    showPage("write");
    window.dispatchEvent(new CustomEvent("luzacode:ai-project-test-started"));
    runCode(activeFileId);
    document.querySelector('[data-editor-view="preview"]')?.click();
    return;
  }
  void aiStartProjectTest(scope,messageId,actionId);
}
async function aiSaveTestedProject(scope,messageId,actionId){
  const conversation=aiCurrentConversation(scope);
  const found=aiFindProjectAction(scope,conversation.id,messageId,actionId);
  const action=found.action;
  if(!action||action.type!=="create_project"||action.status!=="tested"||scope!=="global")return;
  if(!aiGetPermissions("global").createProjects){toast("A criação de projectos deixou de estar autorizada.");return;}
  if(!editorProject||String(editorProject.created||"")!==String(action.testDraftCreated||"")){
    toast("O rascunho testado já não está aberto. Volta a testar o projecto antes de o guardar.");
    return;
  }
  try{
    const saved=await saveProject();
    if(!saved||!currentProjectId)throw new Error("Não foi possível confirmar a gravação do projecto.");
    action.projectId=String(currentProjectId);
    let cloudSynced=true;
    try{cloudSynced=await lastProjectSyncPromise;}catch(_){cloudSynced=false;}
    action.syncPending=cloudSynced!==true;
    action.status="completed";action.error="";action.updatedAt=new Date().toISOString();
    aiSaveState();aiRenderScope(scope);
    toast(action.syncPending?"Projecto guardado localmente; sincronização com a conta pendente.":"Projecto guardado com sucesso.");
  }catch(error){
    action.error=String(error?.message||"Não foi possível guardar o projecto.");
    aiSaveState();aiRenderScope(scope);toast(action.error);
  }
}
async function aiHandleProjectTestReturn(){
  const target=aiProjectTestTarget;
  if(!target)return;
  aiProjectTestTarget=null;
  const found=aiFindProjectAction(target.scope,target.conversationId,target.messageId,target.actionId);
  const action=found.action;
  if(!action||action.type!=="create_project"){
    window.dispatchEvent(new CustomEvent("luzacode:ai-project-test-ended"));
    return;
  }
  if(editorProject&&String(editorProject.created||"")===String(action.testDraftCreated||"")){
    if(currentProjectId){
      action.projectId=String(currentProjectId);
      let cloudSynced=true;
      try{cloudSynced=await lastProjectSyncPromise;}catch(_){cloudSynced=false;}
      action.syncPending=cloudSynced!==true;
      action.status="completed";
      action.error="";
    }else if(aiGetPermissions("global").autoSaveProjects===true){
      try{
        const saved=await saveProject();
        if(!saved||!currentProjectId)throw new Error("A gravação automática não foi confirmada. Usa o botão Guardar projecto na conversa.");
        action.projectId=String(currentProjectId);
        let cloudSynced=true;
        try{cloudSynced=await lastProjectSyncPromise;}catch(_){cloudSynced=false;}
        action.syncPending=cloudSynced!==true;
        action.status="completed";
        action.error="";
        toast(action.syncPending?"Projecto guardado; sincronização com a conta pendente.":"Projecto guardado automaticamente.");
      }catch(error){
        action.status="tested";
        action.error=String(error?.message||"A gravação automática falhou.");
        toast(action.error);
      }
    }else{
      action.status="tested";
      toast("O projecto foi testado e continua por guardar. Confirma a gravação no cartão da conversa.");
    }
  }else{
    action.status="tested";
    action.error="O rascunho de teste já não está activo. Testa novamente antes de guardar.";
  }
  action.updatedAt=new Date().toISOString();
  aiSaveState();aiRenderScope(target.scope);
  window.dispatchEvent(new CustomEvent("luzacode:ai-project-test-ended"));
}

async function aiConfirmProjectAction(){
  const modal=$("#aiProjectActionModal");
  if(!modal||modal.hidden||modal.dataset.busy==="true")return;
  const scope=String(modal.dataset.actionScope||"");
  const found=aiFindProjectAction(scope,modal.dataset.conversationId,modal.dataset.messageId,modal.dataset.actionId);
  const action=found.action;
  if(!action||["completed","failed","processing","testing"].includes(String(action.status||"")))return;
  if(action.type==="create_project"){void aiStartProjectTest(scope,modal.dataset.messageId,modal.dataset.actionId);modal.hidden=true;return;}
  if(action.type==="create_project"&&!aiGetPermissions("global").createProjects){toast("A permissão para criar projectos foi desactivada.");return;}
  if(action.type==="update_project_files"){
    const permissions=aiGetPermissions("project");
    if(scope!=="project"||!projectWorkspaceOpen||!projectWorkspaceRepositoryReady||!activeRepositoryDetail||!permissions.readFiles||!permissions.editFiles||String(activeProjectWorkspaceId||"")!==String(action.projectId||"")){toast("A permissão ou o repositório do projecto actual mudou. Volta a rever a operação.");return;}
  }
  modal.dataset.busy="true";
  const confirmButton=$("#aiProjectActionConfirm"),status=$("#aiProjectActionStatus");
  if(confirmButton){confirmButton.disabled=true;confirmButton.textContent=action.type==="create_project"?"A criar e guardar…":"A aplicar e guardar…";}
  if(status)status.textContent="A executar a operação confirmada.";
  action.status="processing";aiSaveState();aiRenderScope(scope);
  try{
    if(action.type==="create_project")action.projectId=await aiCreateProjectFromAction(action);
    else{
      const saveResult=await aiApplyProjectFileChanges(action);
      action.syncPending=saveResult?.synced!==true;
      action.savedBranch=String(saveResult?.branch||"");
    }
    action.status="completed";action.updatedAt=new Date().toISOString();
    if(status)status.textContent=action.type==="create_project"?"Projecto criado e guardado.":action.syncPending?"Alterações guardadas localmente; sincronização com a conta pendente.":"Alterações guardadas na branch "+action.savedBranch+".";
    toast(action.type==="create_project"?"Projecto criado e guardado no Editor.":action.syncPending?"Alterações guardadas localmente; sincronização pendente.":"Alterações guardadas no repositório.");
  }catch(error){
    action.status="failed";action.error=String(error?.message||"Não foi possível concluir a operação.");
    if(status)status.textContent=action.error;
    toast(action.error);
  }finally{
    modal.dataset.busy="false";aiSaveState();aiRenderScope(scope);
    if(confirmButton){confirmButton.disabled=true;confirmButton.textContent=action.status==="completed"?"Concluído":"Operação terminada";}
  }
}
function aiWireScope(scope){
  const learning=scope==="learning";
  const textarea=$("#"+(scope==="project"?"projectAiComposer":learning?"learningAiComposer":"aiComposer"));
  const send=$("#"+(scope==="project"?"projectAiSendBtn":learning?"learningAiSendBtn":"aiSendBtn"));
  textarea?.addEventListener("input",()=>aiUpdateComposer(scope));
  textarea?.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();void aiSendMessage(scope);}});
  send?.addEventListener("click",()=>{void aiSendMessage(scope);});
  if(!learning){
    $("#"+(scope==="project"?"projectAiPlusBtn":"aiPlusBtn"))?.addEventListener("click",()=>aiOpenAttachMenu(scope));
    $("#"+(scope==="project"?"projectAiPhotoInput":"globalAiPhotoInput"))?.addEventListener("change",event=>{void aiAddFiles(scope,event.target.files);event.target.value="";});
    $("#"+(scope==="project"?"projectAiFileInput":"globalAiFileInput"))?.addEventListener("change",event=>{void aiAddFiles(scope,event.target.files);event.target.value="";});
    $("#"+(scope==="project"?"projectAiAttachMenu":"aiAttachMenu"))?.addEventListener("click",event=>{
      const button=event.target.closest("[data-ai-mode],[data-ai-task],[data-ai-attach],[data-project-ai-attach]");
      if(!button)return;
      if(button.dataset.aiMode){aiSetConversationMode(scope,button.dataset.aiMode);return;}
      if(button.dataset.aiTask){if(scope==="project")aiRunProjectTask(button.dataset.aiTask);return;}
      aiHandleAttach(scope,button.dataset.aiAttach||button.dataset.projectAiAttach);
    });
  }
  $("#"+(scope==="project"?"projectAiHistoryList":learning?"learningAiHistoryList":"aiHistoryList"))?.addEventListener("click",event=>{const item=event.target.closest("[data-ai-open-chat]");if(item)aiOpenConversation(scope,item.dataset.aiOpenChat);});
  const messages=$("#"+(scope==="project"?"projectAiMessages":learning?"learningAiMessages":"aiMessages"));
  messages?.addEventListener("click",event=>{
    const showActivity=event.target.closest("[data-ai-show-activity]");
    if(showActivity){const message=aiCurrentConversation(scope).messages.find(item=>String(item.id)===String(showActivity.dataset.aiShowActivity));if(message){message.activityExpanded=true;aiRenderScope(scope);}return;}
    const hideActivity=event.target.closest("[data-ai-hide-activity]");
    if(hideActivity){const message=aiCurrentConversation(scope).messages.find(item=>String(item.id)===String(hideActivity.dataset.aiHideActivity));if(message){message.activityExpanded=false;aiRenderScope(scope);}return;}
    const copy=event.target.closest("[data-ai-copy-code]");if(copy){aiCopyCode(scope,copy.dataset.aiMessageId,copy.dataset.aiCopyCode);return;}
    const apply=event.target.closest("[data-ai-apply-code]");if(apply&&scope==="project")void aiApplyCodeBlock(apply.dataset.aiMessageId,apply.dataset.aiApplyCode);
    const reviewAction=event.target.closest("[data-ai-review-project-action]");
    if(reviewAction){aiOpenProjectActionReview(scope,reviewAction.dataset.aiMessageId,reviewAction.dataset.aiReviewProjectAction);return;}
    const saveTested=event.target.closest("[data-ai-save-tested-project]");
    if(saveTested){void aiSaveTestedProject(scope,saveTested.dataset.aiMessageId,saveTested.dataset.aiSaveTestedProject);return;}
    const continueTested=event.target.closest("[data-ai-continue-tested-project]");
    if(continueTested){aiContinueTestedProject(scope,continueTested.dataset.aiMessageId,continueTested.dataset.aiContinueTestedProject);return;}
    const openCreated=event.target.closest("[data-ai-open-created-project]");
    if(openCreated){aiOpenCreatedProject(openCreated.dataset.aiOpenCreatedProject);return;}
    const plugin=event.target.closest("[data-ai-execute-plugin]");if(plugin&&scope==="global")void aiExecutePluginAction(plugin.dataset.aiMessageId,plugin.dataset.aiExecutePlugin);
  });
  $("#"+(scope==="project"?"projectAiWelcomePanel":learning?"learningAiWelcomePanel":"aiWelcomePanel"))?.addEventListener("click",event=>{
    const button=event.target.closest("[data-ai-prompt]");
    if(button&&textarea){textarea.value=button.dataset.aiPrompt||"";aiUpdateComposer(scope);textarea.focus();}
  });
  document.querySelector('[data-ai-new-chat="'+scope+'"]')?.addEventListener("click",()=>aiNewConversation(scope));
  const historySearch=scope==="project"?"#projectAiHistorySearch":scope==="learning"?"#learningAiHistorySearch":"#aiHistorySearch";
  $(historySearch)?.addEventListener("input",()=>aiRenderHistory(scope));
}
aiWireScope("global");aiWireScope("project");aiWireScope("learning");
window.addEventListener("luzacode:learning-ai-open",()=>{
  showPage("learning-ai");
  aiOpenScope("learning");
});
$("#learningAiBackToManual")?.addEventListener("click",()=>showPage("manual"));
// A montagem React substitui os elementos HTML estáticos. Reassociamos os eventos
// directos aos novos controlos React, sem duplicar os listeners globais delegados.
window.luzaAiRebind=function(){
  aiWireScope("global");
  aiWireScope("project");
  aiWireScope("learning");
};
$("#aiProjectPickerConfirm")?.addEventListener("click",()=>{
  const chosen=Array.from($("#aiProjectPickerList")?.querySelectorAll('input[type="checkbox"]:checked')||[]).map(input=>String(input.value));
  const chat=aiCurrentConversation("global");chat.projectIds=[...new Set(chosen)].filter(id=>projects.some(project=>String(project.id)===id));
  chat.updatedAt=new Date().toISOString();aiSaveState();aiRenderProjectChips();$("#aiProjectPickerModal").hidden=true;
});
document.addEventListener("click",event=>{
  if(event.target.closest("[data-ai-project-action-close]")){$("#aiProjectActionModal").hidden=true;return;}
  if(event.target.closest("#aiProjectActionConfirm")){void aiConfirmProjectAction();return;}
  const menuToggle=event.target.closest("[data-ai-toggle-menu]");
  if(menuToggle){aiSetMenuOpen(menuToggle.dataset.aiToggleMenu);return;}
  const menuClose=event.target.closest("[data-ai-close-menu]");
  if(menuClose){aiSetMenuOpen(menuClose.dataset.aiCloseMenu,false);return;}
  const activityOpen=event.target.closest("[data-ai-open-activity]");if(activityOpen){void aiOpenActivity(activityOpen.dataset.aiOpenActivity);return;}
  if(event.target.closest("[data-ai-close-activity]")){$("#aiActivityModal").hidden=true;return;}
  if(event.target.closest("[data-ai-refresh-activity]")){const modal=$("#aiActivityModal");if(modal)void aiOpenActivity(modal.dataset.activityScope||"global");return;}
  const open=event.target.closest("[data-ai-open-permissions]");if(open){aiOpenPermissions(open.dataset.aiOpenPermissions);return;}
  if(event.target.closest("[data-ai-open-plugins]")){aiOpenPlugins();return;}
  if(event.target.closest("[data-ai-close-plugins]")){$("#aiPluginsModal").hidden=true;return;}
  const pluginOpen=event.target.closest("[data-ai-plugin-open]");if(pluginOpen){void aiOpenProjectPlugin(pluginOpen.dataset.projectId,pluginOpen.dataset.aiPluginOpen);return;}
  if(event.target.closest("[data-ai-close-permissions]")){$("#aiPermissionsModal").hidden=true;return;}
  if(event.target.closest("[data-ai-save-permissions]")){aiSavePermissions(false);return;}
  if(event.target.closest("[data-ai-reset-permissions]")){aiSavePermissions(true);return;}
  if(event.target.closest("[data-ai-close-project-picker]")){$("#aiProjectPickerModal").hidden=true;return;}
  const remove=event.target.closest("[data-ai-remove-attachment]");if(remove){aiDeletePending(remove.dataset.aiScope,remove.dataset.aiRemoveAttachment);return;}
  const removeProject=event.target.closest("[data-ai-remove-project]");
  if(removeProject){const chat=aiCurrentConversation("global");chat.projectIds=(chat.projectIds||[]).filter(id=>String(id)!==String(removeProject.dataset.aiRemoveProject));aiSaveState();aiRenderProjectChips();return;}
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    aiSetMenuOpen("global",false);aiSetMenuOpen("project",false);
    if($("#aiPermissionsModal")&&!$("#aiPermissionsModal").hidden)$("#aiPermissionsModal").hidden=true;
    if($("#aiProjectPickerModal")&&!$("#aiProjectPickerModal").hidden)$("#aiProjectPickerModal").hidden=true;
    if($("#aiPluginsModal")&&!$("#aiPluginsModal").hidden)$("#aiPluginsModal").hidden=true;
    if($("#aiActivityModal")&&!$("#aiActivityModal").hidden)$("#aiActivityModal").hidden=true;
    if($("#aiAttachMenu"))$("#aiAttachMenu").hidden=true;if($("#projectAiAttachMenu"))$("#projectAiAttachMenu").hidden=true;
  }
});
const aiOriginalShowPage=showPage;
showPage=function(id){aiOriginalShowPage(id);if(id==="ai")aiOpenScope("global");};
const aiOriginalSetProjectArea=setProjectArea;
setProjectArea=function(area,options={}){aiOriginalSetProjectArea(area,options);if(area==="ai"&&projectWorkspaceOpen&&activeProjectWorkspaceId)aiOpenScope("project");};

/* FASE 6 — Detalhes de serviços apenas depois da primeira ligação. */
const aiOriginalDatabaseRender=projectDatabaseRenderConnections;
projectDatabaseRenderConnections=function(){aiOriginalDatabaseRender();const panel=$("[data-database-details-panel]");if(panel)panel.hidden=projectDatabaseConnections.length===0;};
const aiOriginalDeployRender=projectDeployRender;
projectDeployRender=function(){
  aiOriginalDeployRender();const connected=projectDeployConnections.length>0;
  $$("[data-deploy-managed-panel]").forEach(panel=>panel.hidden=!connected);
  const history=$("[data-deploy-history-panel]");if(history)history.hidden=!connected||projectDeployHistory.length===0;
};



/* =========================================================
   FASE 5 — Definições funcionais da conta e da aplicação
   Preferências allowlist, sincronizadas em user_settings
   com isolamento por auth.uid() e fallback local por conta.
   Nunca guardar tokens, palavras-passe ou credenciais aqui.
   ========================================================= */
(function initProfessionalSettings(){
  "use strict";
  const SETTINGS_STORAGE_KEY="luzacode_user_settings_v1";
  const SETTINGS_DEFAULTS={
    account:{language:"pt-AO"},
    appearance:{theme:"system",density:"comfortable",preferLandscape:false},
    editor:{autoSave:false,wordWrap:true,lineNumbers:true,fontSize:14,tabSize:2},
    ai:{responseStyle:"balanced",explainCode:true,practicalExamples:true},
    notifications:{inApp:true,ai:true,deploy:true,security:true,browser:false},
    accessibility:{reduceMotion:false,highContrast:false,largeTargets:false,fontScale:"normal"}
  };
  const SETTINGS_ALLOWED={
    account:{language:["pt-AO","pt-PT","en","fr","es"]},
    appearance:{theme:["system","light","dark"],density:["comfortable","compact"],preferLandscape:"boolean"},
    editor:{autoSave:"boolean",wordWrap:"boolean",lineNumbers:"boolean",fontSize:"number",tabSize:[2,4]},
    ai:{responseStyle:["concise","balanced","detailed"],explainCode:"boolean",practicalExamples:"boolean"},
    notifications:{inApp:"boolean",ai:"boolean",deploy:"boolean",security:"boolean",browser:"boolean"},
    accessibility:{reduceMotion:"boolean",highContrast:"boolean",largeTargets:"boolean",fontScale:["normal","large","extra-large"]}
  };
  let settingsState=JSON.parse(JSON.stringify(SETTINGS_DEFAULTS));
  let settingsLoadedFor="";
  let settingsLoadingPromise=null;
  let settingsSaveTimer=null;
  let settingsSaveSequence=0;
  let settingsCloudPending=false;
  let editorAutoSaveTimer=null;
  window.luzaSettings=settingsState;

  function settingsNormalize(input){
    const output=JSON.parse(JSON.stringify(SETTINGS_DEFAULTS));
    if(!input||typeof input!=="object"||Array.isArray(input))return output;
    Object.keys(SETTINGS_ALLOWED).forEach(section=>{
      const source=input[section];
      if(!source||typeof source!=="object"||Array.isArray(source))return;
      Object.entries(SETTINGS_ALLOWED[section]).forEach(([key,rule])=>{
        const value=source[key];
        if(rule==="boolean"){if(typeof value==="boolean")output[section][key]=value;return;}
        if(rule==="number"){if(Number.isFinite(Number(value)))output[section][key]=Math.max(12,Math.min(20,Math.round(Number(value))));return;}
        if(Array.isArray(rule)){if(rule.includes(value))output[section][key]=value;return;}
        if(key==="tabSize"&&(value===2||value===4||value==="2"||value==="4"))output[section][key]=Number(value);
      });
    });
    return output;
  }
  function settingsSetStatus(message,state){
    const target=document.getElementById("settingsSyncStatus");
    if(!target)return;
    target.textContent=message;
    target.dataset.state=state||"neutral";
  }
  function settingsAccountId(){return typeof activeAccountId==="function"?activeAccountId():null;}
  function settingsCacheRecord(uid){
    if(!uid)return null;
    try{return readAccountJSON(SETTINGS_STORAGE_KEY,uid,null);}catch(error){console.warn("Não foi possível ler as preferências locais:",error);return null;}
  }
  function settingsWriteLocal(uid,values,updatedAt){
    if(!uid)return false;
    return writeAccountJSON(SETTINGS_STORAGE_KEY,{version:1,values:settingsNormalize(values),updatedAt:updatedAt||new Date().toISOString()},uid);
  }
  function settingsApply(){
    const appearance=settingsState.appearance,editor=settingsState.editor,access=settingsState.accessibility;
    const isDark=appearance.theme==="dark"||(appearance.theme==="system"&&!!window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    if(typeof setTheme==="function")setTheme(isDark,false);
    document.body.classList.toggle("settings-density-compact",appearance.density==="compact");
    document.body.classList.toggle("settings-reduced-motion",!!access.reduceMotion);
    document.body.classList.toggle("settings-high-contrast",!!access.highContrast);
    document.body.classList.toggle("settings-large-targets",!!access.largeTargets);
    document.body.classList.toggle("settings-font-large",access.fontScale==="large");
    document.body.classList.toggle("settings-font-extra-large",access.fontScale==="extra-large");
    document.body.classList.toggle("editor-no-wrap",!editor.wordWrap);
    document.body.classList.toggle("editor-hide-line-numbers",!editor.lineNumbers);
    document.body.style.setProperty("--luza-editor-font-size",String(editor.fontSize)+"px");
    document.body.style.setProperty("--luza-editor-tab-size",String(editor.tabSize));
    if(typeof landscapePreferenceEnabled!=="undefined"){
      landscapePreferenceEnabled=!!appearance.preferLandscape;
      if(typeof applyLandscapePreference==="function")applyLandscapePreference(landscapePreferenceEnabled);
    }
    window.luzaSettings=settingsState;
    try{
      const codeEditorApi=window.LuzaCodeEditor;
      codeEditorApi?.setFontSize?.(editor.fontSize);
      codeEditorApi?.setTabSize?.(editor.tabSize);
      codeEditorApi?.setWordWrap?.(editor.wordWrap);
      codeEditorApi?.setLineNumbers?.(editor.lineNumbers);
    }catch(error){console.warn("Não foi possível aplicar uma preferência do editor:",error);}
    settingsRenderControls();
    window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
  }
  function settingsRenderControls(){
    document.querySelectorAll("#settings [data-setting-path]").forEach(control=>{
      const parts=control.dataset.settingPath.split(".");
      if(parts.length!==2||!settingsState[parts[0]])return;
      const value=settingsState[parts[0]][parts[1]];
      if(control.type==="checkbox")control.checked=!!value;
      else control.value=String(value);
    });
    const fontValue=document.getElementById("settingEditorFontSizeValue");
    if(fontValue)fontValue.textContent=String(settingsState.editor.fontSize)+" px";
    const accountDetail=document.getElementById("settingsAccountDetail");
    if(accountDetail){
      accountDetail.textContent=currentUser
        ?("Sessão iniciada com "+String(currentUser.email||"email associado")+". As preferências são sincronizadas com esta conta.")
        :(localOnlyMode?"Modo local activo. As preferências ficam guardadas neste navegador.":"Inicia sessão para sincronizar as tuas preferências entre dispositivos.");
    }
    const env=document.getElementById("settingsEnvironmentLabel");
    if(env)env.textContent=window.luzaPreviewMode?"Preview de desenvolvimento — conta e dados isolados":"Versão principal";
    const browserStatus=document.getElementById("settingsBrowserNotificationStatus");
    const browserButton=document.getElementById("settingsEnableBrowserNotifications");
    if(browserStatus&&browserButton){
      if(!("Notification" in window)){
        browserStatus.textContent="Este navegador não disponibiliza notificações do sistema.";
        browserButton.disabled=true;browserButton.textContent="Não suportado";
      }else if(Notification.permission==="granted"){
        browserStatus.textContent="O navegador autorizou notificações do LUZACODE.";
        browserButton.disabled=false;browserButton.textContent="Autorizadas";
      }else if(Notification.permission==="denied"){
        browserStatus.textContent="As notificações foram bloqueadas nas definições do navegador.";
        browserButton.disabled=true;browserButton.textContent="Bloqueadas pelo navegador";
      }else{
        browserStatus.textContent="Permite avisos do navegador quando o LUZACODE estiver em segundo plano. O navegador pedirá autorização.";
        browserButton.disabled=false;browserButton.textContent="Activar no dispositivo";
      }
    }
  }
  async function settingsCloudSave(uid,values,updatedAt,sequence){
    if(!supabaseClient||!currentUser||String(currentUser.uid)!==String(uid))return false;
    const result=await supabaseClient.from("user_settings").upsert({
      owner_id:String(uid),
      settings:settingsNormalize(values),
      updated_at:updatedAt||new Date().toISOString()
    },{onConflict:"owner_id"});
    if(result.error)throw result.error;
    if(sequence===settingsSaveSequence&&String(currentUser?.uid||"")===String(uid)){
      settingsCloudPending=false;
      settingsSetStatus("Preferências sincronizadas com a conta","success");
    }
    return true;
  }
  async function settingsLoad(force){
    const uid=settingsAccountId();
    if(!uid){
      settingsState=JSON.parse(JSON.stringify(SETTINGS_DEFAULTS));
      settingsLoadedFor="";
      settingsApply();
      settingsSetStatus("Inicia sessão para sincronizar as preferências","neutral");
      return settingsState;
    }
    if(!force&&settingsLoadedFor===String(uid))return settingsState;
    if(settingsLoadingPromise)return settingsLoadingPromise;
    const loadingUid=String(uid);
    settingsLoadingPromise=(async()=>{
      let local=settingsCacheRecord(loadingUid);
      let localValues=settingsNormalize(local?.values||null);
      let chosen=localValues,updatedAt=String(local?.updatedAt||"");
      let remote=null,remoteUpdatedAt="";
      if(currentUser?.uid&&supabaseClient){
        try{
          const result=await supabaseClient.from("user_settings").select("settings,updated_at")
            .eq("owner_id",loadingUid).maybeSingle();
          if(result.error)throw result.error;
          remote=result.data?.settings||null;
          remoteUpdatedAt=String(result.data?.updated_at||"");
        }catch(error){
          console.warn("As preferências remotas não puderam ser carregadas; será usada a cópia local:",error);
          settingsSetStatus("Cópia local activa — sincronização indisponível","warning");
        }
      }
      if(remote&&(!local||!updatedAt||Date.parse(remoteUpdatedAt)>=Date.parse(updatedAt))){
        chosen=settingsNormalize(remote);
        updatedAt=remoteUpdatedAt||new Date().toISOString();
      }else if(local&&remote&&Date.parse(updatedAt)>Date.parse(remoteUpdatedAt)){
        chosen=localValues;
      }else if(!local&&!remote){
        chosen=JSON.parse(JSON.stringify(SETTINGS_DEFAULTS));
        updatedAt=new Date().toISOString();
      }
      if(String(settingsAccountId()||"")!==loadingUid)return settingsState;
      settingsState=settingsNormalize(chosen);
      window.luzaSettings=settingsState;
      settingsLoadedFor=loadingUid;
      settingsWriteLocal(loadingUid,settingsState,updatedAt||new Date().toISOString());
      settingsApply();
      if(currentUser?.uid){
        if(local&&remote&&Date.parse(String(local.updatedAt||""))>Date.parse(remoteUpdatedAt)){
          settingsCloudPending=true;
          try{await settingsCloudSave(loadingUid,settingsState,String(local.updatedAt),++settingsSaveSequence);}
          catch(error){console.warn("A cópia local de preferências aguarda sincronização:",error);settingsSetStatus("Guardado neste dispositivo — sincronização pendente","warning");}
        }else if(remote)settingsSetStatus("Preferências sincronizadas com a conta","success");
        else settingsSetStatus("Preferências prontas — serão sincronizadas ao guardar","neutral");
      }else settingsSetStatus("Preferências guardadas neste dispositivo","success");
      return settingsState;
    })().finally(()=>{settingsLoadingPromise=null;});
    return settingsLoadingPromise;
  }
  function settingsScheduleCloudSave(uid,values,updatedAt){
    if(!uid||!currentUser?.uid||String(currentUser.uid)!==String(uid))return;
    clearTimeout(settingsSaveTimer);
    const sequence=++settingsSaveSequence;
    settingsSaveTimer=setTimeout(async()=>{
      try{await settingsCloudSave(uid,values,updatedAt,sequence);}
      catch(error){
        console.error("Não foi possível sincronizar as definições:",error);
        if(String(currentUser?.uid||"")===String(uid)){
          settingsCloudPending=true;
          settingsSetStatus("Guardado neste dispositivo — sincronização pendente","warning");
        }
      }
    },550);
  }
  function settingsCommit(){
    const uid=settingsAccountId();
    const updatedAt=new Date().toISOString();
    settingsState=settingsNormalize(settingsState);
    window.luzaSettings=settingsState;
    settingsWriteLocal(uid,settingsState,updatedAt);
    settingsApply();
    settingsSetStatus(currentUser?.uid?"A sincronizar preferências…":"Preferências guardadas neste dispositivo","neutral");
    settingsScheduleCloudSave(currentUser?.uid,settingsState,updatedAt);
  }
  function settingsSetPath(path,value){
    const parts=String(path||"").split(".");
    if(parts.length!==2||!Object.prototype.hasOwnProperty.call(SETTINGS_ALLOWED,parts[0])||
       !Object.prototype.hasOwnProperty.call(SETTINGS_ALLOWED[parts[0]],parts[1]))return;
    const section=parts[0],key=parts[1],rule=SETTINGS_ALLOWED[section][key];
    if(rule==="boolean"&&typeof value!=="boolean")return;
    if(rule==="number")value=Math.max(12,Math.min(20,Math.round(Number(value)||14)));
    if(key==="tabSize")value=Number(value);
    if(Array.isArray(rule)&&!rule.includes(value))return;
    if(rule==="boolean"&&value!==true&&value!==false)return;
    settingsState[section][key]=value;
    if(section==="account"&&key==="language")void settingsSaveAccountLanguage(value);
    if(section==="appearance"&&key==="preferLandscape"){
      try{localStorage.setItem("luzacode_prefer_landscape",value?"1":"0");}catch{}
    }
    settingsCommit();
  }
  async function settingsSaveAccountLanguage(language){
    if(!currentUser?.uid||!supabaseClient)return;
    try{
      const result=await supabaseClient.from("profiles").update({preferred_language:language}).eq("id",currentUser.uid);
      if(result.error)throw result.error;
      const langMap={"pt-AO":"pt","pt-PT":"pt","en":"en","fr":"fr","es":"es"};
      document.documentElement.lang=langMap[language]||"pt";
    }catch(error){
      console.warn("Não foi possível actualizar o idioma do perfil:",error);
      settingsSetStatus("Idioma guardado nas preferências; perfil por sincronizar","warning");
    }
  }
  function settingsOpenCategory(name){
    const valid=["account","appearance","editor","ai","notifications","privacy-security","integrations","storage","accessibility","about"];
    if(!valid.includes(name))return;
    document.querySelectorAll("[data-settings-tab]").forEach(button=>{
      const active=button.dataset.settingsTab===name;
      button.classList.toggle("active",active);
      button.setAttribute("aria-selected",active?"true":"false");
      button.tabIndex=active?0:-1;
    });
    document.querySelectorAll("[data-settings-panel]").forEach(panel=>{
      const active=panel.dataset.settingsPanel===name;
      panel.hidden=!active;
      panel.classList.toggle("active",active);
    });
    if(name==="storage")void settingsRefreshStorage();
    window.dispatchEvent(new CustomEvent("luzacode:settings-category-changed",{detail:{name}}));
  }
  window.luzaSettingsOpenCategory=settingsOpenCategory;
  function settingsFormatBytes(value){
    const bytes=Math.max(0,Number(value)||0);
    if(bytes<1024)return Math.round(bytes)+" B";
    if(bytes<1024*1024)return (bytes/1024).toFixed(1)+" KB";
    if(bytes<1024*1024*1024)return (bytes/1024/1024).toFixed(2)+" MB";
    return (bytes/1024/1024/1024).toFixed(2)+" GB";
  }
  async function settingsRefreshStorage(){
    const projectCount=document.getElementById("settingsStorageProjectCount");
    const localSize=document.getElementById("settingsStorageLocalSize");
    const quota=document.getElementById("settingsStorageQuota");
    const status=document.getElementById("settingsStorageStatus");
    if(projectCount)projectCount.textContent=String(Array.isArray(projects)?projects.length:0);
    let localBytes=0;
    const uid=settingsAccountId();
    try{
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);
        if(key&&key.startsWith("luzacode_")&&(!uid||key.includes("_user_"+String(uid)))){
          localBytes+=new Blob([key,localStorage.getItem(key)||""]).size;
        }
      }
    }catch(error){console.warn("Não foi possível estimar os dados locais:",error);}
    if(localSize)localSize.textContent=settingsFormatBytes(localBytes);
    if(quota)quota.textContent="Indisponível";
    if(navigator.storage?.estimate){
      try{
        const estimate=await navigator.storage.estimate();
        if(quota)quota.textContent=settingsFormatBytes(estimate.usage||0)+" / "+settingsFormatBytes(estimate.quota||0);
      }catch(error){if(quota)quota.textContent="Não disponível neste navegador";}
    }
    if(status)status.textContent="Estimativa actualizada. A quota indicada pelo navegador pode incluir outros dados deste site.";
  }
  function settingsRedactExport(value,key){
    const lower=String(key||"").toLowerCase();
    if(/password|passwd|token|secret|credential|api.?key|connection.?string|private.?key|service.?role/.test(lower))return "[removido por segurança]";
    if(Array.isArray(value))return value.map(item=>settingsRedactExport(item,""));
    if(value&&typeof value==="object"){
      const result={};
      Object.entries(value).forEach(([childKey,childValue])=>{
        if(/password|passwd|token|secret|credential|api.?key|connection.?string|private.?key|service.?role/i.test(childKey))return;
        result[childKey]=settingsRedactExport(childValue,childKey);
      });
      return result;
    }
    return value;
  }
  function settingsExportData(){
    const payload={
      format:"LUZACODE-account-export",
      version:1,
      exportedAt:new Date().toISOString(),
      account:{id:currentUser?.uid||"guest",email:currentUser?.email||null},
      preferences:settingsState,
      projects:settingsRedactExport(Array.isArray(projects)?projects:[],"projects"),
      repositories:settingsRedactExport(Array.isArray(luzacodeRepositories)?luzacodeRepositories:[],"repositories")
    };
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json;charset=utf-8"});
    const url=URL.createObjectURL(blob),anchor=document.createElement("a");
    anchor.href=url;anchor.download="luzacode-backup-"+new Date().toISOString().slice(0,10)+".json";
    document.body.append(anchor);anchor.click();anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
    const status=document.getElementById("settingsStorageStatus");
    if(status)status.textContent="Exportação criada. Guarda o ficheiro num local seguro.";
  }
  function settingsOpenPlugins(){
    if(typeof showPage==="function")showPage("ai");
    if(typeof aiSetMenuOpen==="function")aiSetMenuOpen("global",true);
    setTimeout(()=>{
      const button=document.querySelector('[data-ai-open-plugins]');
      if(button)button.click();
      else toast("Abre o menu da IA principal para gerir os plugins.");
    },80);
  }
  function settingsOpenAiPermissions(){
    if(typeof showPage==="function")showPage("ai");
    if(typeof aiSetMenuOpen==="function")aiSetMenuOpen("global",true);
    setTimeout(()=>{
      const button=document.querySelector('[data-ai-open-permissions="global"]');
      if(button)button.click();
      else toast("Abre o menu da IA principal para gerir as permissões.");
    },80);
  }
  function settingsHandleAction(action){
    if(action==="open-profile"){showPage("profile");return;}
    if(action==="profile-privacy"){
      showPage("profile");
      setTimeout(()=>document.getElementById("profilePrivacyPanel")?.scrollIntoView({behavior:settingsState.accessibility.reduceMotion?"auto":"smooth",block:"start"}),220);
      return;
    }
    if(action==="open-manual"){showPage("manual");return;}
    if(action==="open-plugins"){settingsOpenPlugins();return;}
    if(action==="open-ai-permissions"){settingsOpenAiPermissions();return;}
    if(action==="open-project-database"||action==="open-project-deploy"){
      const area=action==="open-project-database"?"database":"deploy";
      showPage("projects");
      if(activeProjectWorkspaceId&&typeof setProjectArea==="function")setProjectArea(area);
      else toast("Escolhe primeiro um projecto para gerir as respectivas ligações.");
    }
  }
  async function settingsChangePassword(event){
    event.preventDefault();
    const first=document.getElementById("settingsNewPassword");
    const second=document.getElementById("settingsConfirmPassword");
    const status=document.getElementById("settingsSecurityStatus");
    const password=String(first?.value||"");
    if(password.length<8){if(status)status.textContent="A palavra-passe deve ter pelo menos 8 caracteres.";return;}
    if(password!==String(second?.value||"")){if(status)status.textContent="As palavras-passe não coincidem.";return;}
    if(!currentUser||!supabaseClient){if(status)status.textContent="Inicia sessão para alterar a palavra-passe.";return;}
    const button=event.currentTarget.querySelector('button[type="submit"]');
    if(button){button.disabled=true;button.textContent="A actualizar…";}
    if(status)status.textContent="A actualizar a palavra-passe…";
    try{
      const result=await supabaseClient.auth.updateUser({password:password});
      if(result.error)throw result.error;
      if(first)first.value="";if(second)second.value="";
      if(status)status.textContent="Palavra-passe actualizada com sucesso.";
      if(typeof toast==="function")toast("Palavra-passe actualizada.");
    }catch(error){
      console.error("Alteração da palavra-passe:",error);
      if(status)status.textContent=translateAuthError(error);
    }finally{if(button){button.disabled=false;button.textContent="Actualizar palavra-passe";}}
  }
  async function settingsSignOutOtherSessions(){
    if(!currentUser||!supabaseClient){toast("Inicia sessão para gerir as outras sessões.");return;}
    if(!confirm("Terminar as outras sessões desta conta? A sessão actual continuará aberta."))return;
    const button=document.getElementById("settingsSignOutOthers");
    if(button){button.disabled=true;button.textContent="A terminar…";}
    try{
      const result=await supabaseClient.auth.signOut({scope:"others"});
      if(result.error)throw result.error;
      const status=document.getElementById("settingsSecurityStatus");
      if(status)status.textContent="As outras sessões foram terminadas.";
      toast("As outras sessões foram terminadas.");
    }catch(error){
      console.error("Terminar outras sessões:",error);
      const status=document.getElementById("settingsSecurityStatus");
      if(status)status.textContent=translateAuthError(error);
    }finally{if(button){button.disabled=false;button.textContent="Terminar outras sessões";}}
  }
  async function settingsEnableBrowserNotifications(){
    if(!("Notification" in window)){toast("Este navegador não suporta notificações do sistema.");return;}
    if(Notification.permission==="denied"){toast("As notificações estão bloqueadas nas definições do navegador.");return;}
    try{
      const permission=Notification.permission==="granted"?"granted":await Notification.requestPermission();
      if(permission==="granted"){
        settingsState.notifications.browser=true;settingsCommit();
        toast("Notificações do dispositivo autorizadas.");
      }else{
        settingsState.notifications.browser=false;settingsCommit();
        toast("A autorização para notificações não foi concedida.");
      }
    }catch(error){console.warn("Notificações do navegador:",error);toast("Não foi possível activar as notificações.");}
    settingsRenderControls();
  }

  document.getElementById("settingsNav")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-settings-tab]");
    if(button)settingsOpenCategory(button.dataset.settingsTab);
  });
  document.getElementById("settingsNav")?.addEventListener("keydown",event=>{
    if(!["ArrowDown","ArrowUp","Home","End"].includes(event.key))return;
    const buttons=Array.from(document.querySelectorAll("[data-settings-tab]"));
    const current=buttons.indexOf(document.activeElement);
    if(current<0)return;
    event.preventDefault();
    const next=event.key==="Home"?0:event.key==="End"?buttons.length-1:(current+(event.key==="ArrowDown"?1:-1)+buttons.length)%buttons.length;
    buttons[next].focus();settingsOpenCategory(buttons[next].dataset.settingsTab);
  });
  document.getElementById("settings")?.addEventListener("change",event=>{
    const control=event.target.closest("[data-setting-path]");
    if(!control)return;
    const value=control.type==="checkbox"?!!control.checked:control.type==="range"||control.dataset.settingPath==="editor.tabSize"?Number(control.value):control.value;
    settingsSetPath(control.dataset.settingPath,value);
  });
  document.getElementById("settings")?.addEventListener("click",event=>{
    const action=event.target.closest("[data-settings-action]");
    if(action)settingsHandleAction(action.dataset.settingsAction);
  });
  document.getElementById("settingsPasswordForm")?.addEventListener("submit",settingsChangePassword);
  document.getElementById("settingsSignOutOthers")?.addEventListener("click",settingsSignOutOtherSessions);
  document.getElementById("settingsEnableBrowserNotifications")?.addEventListener("click",settingsEnableBrowserNotifications);
  document.getElementById("settingsExportDataBtn")?.addEventListener("click",settingsExportData);
  document.getElementById("settingsRefreshStorageBtn")?.addEventListener("click",()=>void settingsRefreshStorage());
  document.getElementById("settingEditorFontSize")?.addEventListener("input",event=>{
    const output=document.getElementById("settingEditorFontSizeValue");
    if(output)output.textContent=String(event.target.value)+" px";
    document.body.style.setProperty("--luza-editor-font-size",String(event.target.value)+"px");
  });

  const previousShowPage=showPage;
  showPage=function(id){
    previousShowPage(id);
    if(id==="settings"){
      settingsOpenCategory("account");
      void settingsLoad();
    }
  };
  const previousUpdateAccountUI=updateAccountUI;
  updateAccountUI=function(){
    previousUpdateAccountUI();
    if(settingsAccountId())void settingsLoad();
  };
  document.querySelectorAll("[data-theme-toggle]").forEach(button=>button.addEventListener("click",()=>{
    settingsState.appearance.theme=document.body.classList.contains("dark")?"dark":"light";
    settingsCommit();
  }));
  document.getElementById("landscapePreference")?.addEventListener("change",event=>{
    settingsState.appearance.preferLandscape=!!event.target.checked;
    settingsCommit();
  });
  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{
    if(settingsState.appearance.theme==="system")settingsApply();
  });
  window.addEventListener("online",()=>{
    if(settingsCloudPending&&currentUser?.uid){
      const record=settingsCacheRecord(currentUser.uid);
      if(record?.values)settingsScheduleCloudSave(currentUser.uid,settingsNormalize(record.values),String(record.updatedAt||new Date().toISOString()));
    }
  });
  if(typeof aiMakePayload==="function"){
    const previousAiMakePayload=aiMakePayload;
    aiMakePayload=async function(){
      const payload=await previousAiMakePayload.apply(this,arguments);
      const prefs=settingsState.ai;
      const style=prefs.responseStyle==="concise"?"directas e breves":prefs.responseStyle==="detailed"?"detalhadas e passo a passo":"equilibradas e organizadas";
      const guidance="Preferências de apresentação do utilizador: respostas "+style+"; "+
        (prefs.explainCode?"acompanhar código com explicação quando for útil. ":"não acrescentar explicações de código desnecessárias. ")+
        (prefs.practicalExamples?"dar prioridade a exemplos práticos quando forem relevantes. ":"");
      payload.prompt=guidance+"\n\nPedido do utilizador:\n"+String(payload.prompt||"");
      payload.userPreferences={responseStyle:prefs.responseStyle,explainCode:prefs.explainCode,practicalExamples:prefs.practicalExamples};
      return payload;
    };
  }
  const codeEditor=document.getElementById("codeEditor");
  codeEditor?.addEventListener("input",()=>{
    clearTimeout(editorAutoSaveTimer);
    if(!settingsState.editor.autoSave||!activeAccountId()||!editorDirty)return;
    editorAutoSaveTimer=setTimeout(async()=>{
      if(!settingsState.editor.autoSave||!activeAccountId()||!editorDirty)return;
      const saved=await saveProject();
      if(saved&&typeof window.luzaNotify==="function")window.luzaNotify("ai","Projecto guardado","As alterações do editor foram guardadas automaticamente.");
    },1800);
  });
  window.luzaNotify=function(type,title,message){
    const category=type==="deploy"?"deploy":type==="security"?"security":"ai";
    if(!settingsState.notifications.inApp||!settingsState.notifications[category])return false;
    if(document.hidden&&settingsState.notifications.browser&&"Notification" in window&&Notification.permission==="granted"){
      try{new Notification(String(title||"LUZACODE"),{body:String(message||"Existe uma nova actualização.")});return true;}catch(error){console.warn("Notificação do sistema:",error);}
    }
    if(typeof toast==="function")toast(String(title||"LUZACODE")+": "+String(message||""));
    return true;
  };
  settingsApply();
  settingsRenderControls();
  if(settingsAccountId())void settingsLoad();
  console.info("LUZACODE: definições da Fase 5 inicializadas.");
})();


/* Ponte segura entre as ilhas React e os controladores legados da aplicação.
   Apenas metadados de apresentação são devolvidos; nunca inclui conteúdo de ficheiros. */
window.LuzaCodeReactBridge = {
  getProjects() {
    return Array.isArray(projects) ? projects.map(project => ({
      id: String(project.id || ""),
      name: String(project.name || "Projecto sem nome"),
      description: String(project.description || ""),
      framework: String(project.framework || ""),
      projectType: String(project.projectType || ""),
      language: String(project.lang || "html"),
      fileCount: Array.isArray(project.files) ? project.files.length : 0,
      folderCount: Array.isArray(project.folders) ? project.folders.length : 0,
      favorite: !!project.favorite,
      created: String(project.created || ""),
      updated: String(project.updated || project.created || "")
    })) : [];
  },
  getManualGroups() {
    return Array.isArray(manual) ? manual.map(group => ({
      id: String(group.id || ""),
      name: String(group.name || group.id || "Linguagem"),
      intro: String(group.intro || ""),
      count: Array.isArray(group.items) ? group.items.length : 0
    })) : [];
  },
  getManualState() {
    return {
      language: String(manualLanguage || "html"),
      shortcutsActive: !!manualShortcutsActive
    };
  },
  openProject(id) {
    return openProject(String(id || ""));
  },
  downloadProject(id) {
    return downloadProject(String(id || ""));
  },
  toggleFavorite(id) {
    return toggleFavorite(String(id || ""));
  },
  deleteProject(id) {
    return deleteProject(String(id || ""));
  },
  createProject() {
    const button = document.getElementById("newProjectFromPage") || document.getElementById("newBtn");
    button?.click();
  },
  selectManualLanguage(id) {
    selectManualLanguage(String(id || "html"));
  },
  selectShortcutManual() {
    selectShortcutManual();
  },
  getLearningProgress() {
    return normalizeLearningProgressMap(learningProgress);
  },
  saveLearningProgress(trackId, value) {
    const id=String(trackId||"");
    if(!id||id.length>100||!value||typeof value!=="object")return false;
    const single=normalizeLearningProgressMap({[id]:value})[id];
    if(!single)return false;
    if(!single.updatedAt)single.updatedAt=new Date().toISOString();
    learningProgress={...normalizeLearningProgressMap(learningProgress),[id]:single};
    storeLearningProgress(activeAccountId());
    if(currentUser?.uid)void syncLearningProgressToCloud(id,currentUser.uid);
    window.dispatchEvent(new CustomEvent("luzacode:learning-progress-updated"));
    return true;
  },
  useLearningExample(code, language) {
    useExample(String(code||""),String(language||"html"));
  },
  setLearningAIContext(value) {
    const source=value&&typeof value==="object"?value:{};
    const text=(input,max)=>String(input??"").replace(/\u0000/g,"").slice(0,max);
    const list=(input,maxItems,maxChars)=>Array.isArray(input)?input.slice(0,maxItems).map(item=>text(item,maxChars)):[];
    learningAIContext={
      technology:text(source.technology,80),
      level:text(source.level,50),
      module:text(source.module,180),
      lesson:text(source.lesson,180),
      objective:text(source.objective,1000),
      steps:list(source.steps,8,500),
      exampleLanguage:text(source.exampleLanguage,30),
      exampleCode:text(source.exampleCode,3500),
      exercise:text(source.exercise,1000),
      exerciseSteps:list(source.exerciseSteps,8,400),
      hint:text(source.hint,600),
      acceptance:list(source.acceptance,6,300)
    };
    window.dispatchEvent(new CustomEvent("luzacode:learning-ai-context-updated"));
    return true;
  }
};
 
/* Ponte tipada e sem conteúdo de código para a interface React do Editor.
   Os controladores legados continuam responsáveis por executar as operações. */
window.LuzaCodeEditorBridge = {
  getEditorState() {
    const currentFile=getFileById(activeFileId);
    const buildButton=$("#buildBtn"),stopButton=$("#stopRuntimeBtn"),commitButton=$("#repoEditorCommitBtn");
    return {
      projectName:String($("#projectName")?.value||"Meu projeto"),
      language:String($("#language")?.value||"html"),
      editorDirty:!!editorDirty,
      currentProjectId:currentProjectId===null||currentProjectId===undefined?null:String(currentProjectId),
      activeFileId:activeFileId===null||activeFileId===undefined?null:String(activeFileId),
      selectedFolderId:selectedFolderId===null||selectedFolderId===undefined?null:String(selectedFolderId),
      activeFilePath:currentFile?getNodePath(currentFile):"",
      files:(editorProject?.files||[]).map(file=>({
        id:String(file.id||""),name:String(file.name||"Ficheiro"),
        parentId:file.parentId===null||file.parentId===undefined?null:String(file.parentId),
        binary:!!file.binary
      })),
      folders:(editorProject?.folders||[]).map(folder=>({
        id:String(folder.id||""),name:String(folder.name||"Pasta"),
        parentId:folder.parentId===null||folder.parentId===undefined?null:String(folder.parentId)
      })),
      openFileIds:normalizeEditorOpenTabs(window.openFileIds||[],activeFileId),
      expandedFolderIds:Array.from(expandedFolderIds||[],String),
      cutFileId:fileClipboard?.mode==="cut"?String(fileClipboard.id||""):null,
      runtimeBuildVisible:!!buildButton&&!buildButton.hidden,
      runtimeStopVisible:!!stopButton&&!stopButton.hidden,
      repositoryCommitVisible:!!commitButton&&!commitButton.hidden,
      repositoryMode:!!activeRepositoryId&&!!repositoryEditorLoaded,
      saveLabel:String($("#saveBtn")?.textContent||"Guardar"),
      lineNumbers:!!$("#lineNumbers")?.checked
    };
  }
};
