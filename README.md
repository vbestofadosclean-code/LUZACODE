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


## Preparação para publicação no Netlify
- Este é um site estático: no Netlify, usar o directório de publicação `.` e deixar o comando de build vazio. A configuração está em `netlify.toml`.
- A configuração web do Firebase está em `firebase-config.js`. A chave Firebase Web é pública por desenho; a protecção depende das Firebase Security Rules, dos domínios autorizados e das restrições apropriadas de API key. Não adicionar senhas privadas ou chaves de servidor neste ficheiro.
- Antes de abrir ao público, confirmar no Firebase Authentication que o domínio Netlify e o domínio personalizado estão em Authorized domains.
- Confirmar que as regras de Cloud Firestore e, caso usado, Cloud Storage exigem autenticação e isolam os dados por UID. As regras não fazem parte deste ZIP e precisam de ser verificadas no Firebase Console.
- Fazer deploy de teste primeiro e validar: criar conta, entrar/sair, guardar/reabrir projecto, executar HTML/CSS/JS, abrir ecrã cheio e sair com Escape, testar formulários/downloads na pré-visualização e confirmar comportamento quando a rede falha.
- As variáveis de ambiente do Netlify não são necessárias para servir os ficheiros estáticos desta versão, porque a configuração Firebase está no `firebase-config.js`. Se forem acrescentadas Functions ou um backend, os segredos devem ficar nas variáveis de ambiente do Netlify e nunca no código entregue ao navegador.
- Não foi adicionado um CSP restritivo nesta versão porque a pré-visualização executa código de utilizador num iframe sandboxado e gera scripts dinamicamente. Qualquer CSP futuro deve ser testado contra Firebase e a pré-visualização, sem remover o sandbox de segurança.

## Revisão final para lançamento da V1
- O modo de ecrã cheio do editor esconde os painéis laterais e de resultado, ocupa a área visível inteira, conserva o foco no editor e pode ser fechado com `Esc` ou o botão **Voltar**. Testar em computador e telemóvel antes de publicar.
- A pré-visualização continua isolada com `iframe sandbox`; foram habilitadas apenas permissões necessárias para formulários, downloads e pop-ups. Não foi concedido `allow-same-origin`, para não expor o DOM do editor ao código executado.
- `localStorage` e `sessionStorage` usados dentro da pré-visualização são implementados como armazenamento em ponte e isolados por conta/projecto. Isto não emula IndexedDB nem todas as APIs de armazenamento do navegador. O limite actual é 240 KiB por conjunto; quando o armazenamento durável falhar ou o limite for ultrapassado, o editor mostra um aviso e os dados só ficam na memória até fechar/recarregar.
- Publicação estática: fazer upload da raiz extraída do ZIP, ou ligar o repositório Git, garantindo que `index.html`, `app.js`, `style.css`, `firebase-config.js`, `netlify.toml` e `_headers` estão no directório publicado. `netlify.toml` usa `publish = "."` e não precisa de comando de build.
- Antes do lançamento público, verificar no Firebase Authentication os domínios autorizados, testar criação de conta/entrada/saída e confirmar as regras do Firestore/Storage que isolam os dados por UID. Essas regras são configuradas no Firebase Console e não podem ser validadas apenas por este ZIP.


## Fase 7 — Permissões da IA e iconografia

A branch `fase-7/ai-permissoes-icones` acrescenta permissões de projecto para a IA, consulta limitada de metadados de integrações e cartões de acção para pré-visualização/Deploy com confirmação explícita. Também unifica a iconografia da interface com SVG Lucide, incluindo elementos dinâmicos.

A decisão de adoptar Supabase como futura base principal fica registada, mas a migração **não** faz parte desta fase: Firebase Auth e Firestore continuam activos. A Fase 7 permanece em revisão na branch própria, sem merge para `main` nem alterações à produção. Consulte [docs/FASE-7-PERMISSOES-IA-E-ICONOGRAFIA.md](docs/FASE-7-PERMISSOES-IA-E-ICONOGRAFIA.md) para os limites, protecções e testes pendentes.
