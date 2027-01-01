# Fase 1 — Runtime gratuito no navegador

## Objectivo

Permitir que os modelos compatíveis sejam compilados e pré-visualizados dentro do navegador, sem Cloudflare Containers, servidor Node pago ou alterações à autenticação, à base de dados ou à produção.

## Arquitectura

- O editor continua a ser o editor actual do LUZACODE.
- A execução é preparada em browser-runtime.js e apresentada no iframe sandboxado já utilizado pelo editor.
- O iframe continua sem allow-same-origin. O código do projecto não recebe a sessão Supabase nem as credenciais da conta.
- esbuild-wasm compila módulos, JSX, TypeScript e CSS no navegador. As dependências aprovadas são carregadas por versões fixas através de esm.sh.
- Os componentes .vue são compilados no navegador com @vue/compiler-sfc.
- O Worker Cloudflare/Containers anterior permanece no repositório, inactivo e opcional. Não foi publicado, activado ou configurado.

## Modelos suportados nesta entrega

| Modelo | Capacidade nesta fase |
|---|---|
| React + Vite | Preview de React no browser; não inicia o servidor Vite nem executa npm install ou npm run build. |
| Vue + Vite | Preview de componentes .vue, template, script e CSS normal/scoped; sem plugins Vite ou pré-processadores Sass/Less. |
| Next.js | Preview client-side da página app/page.jsx; sem SSR, Server Components, Server Actions, API Routes, middleware ou funcionalidades Node. |
| Expo | Preview Web através de React Native Web; não gera APK/IPA nem executa módulos nativos. |
| Phaser | Preview de jogos 2D que usam a API Web do Phaser. |
| PlayCanvas | Preview de projectos 3D que usam a API Web do PlayCanvas. |
| Astro e SvelteKit | Estrutura e edição disponíveis; execução ainda não suportada no runtime gratuito desta fase. |
| HTML/CSS/JavaScript | Continua a usar o Preview nativo existente, sem alteração do fluxo anterior. |

## Dependências e limites

- O runtime necessita de ligação à Internet para obter o compilador WebAssembly e os pacotes autorizados. Não é um ambiente offline.
- O browser e o dispositivo do utilizador fazem o trabalho de compilação; projectos grandes podem consumir memória e tornar o telemóvel mais lento.
- Limites iniciais: 180 ficheiros, 1,5 MB por ficheiro e 4,5 MB de texto total.
- O conjunto inicial de dependências externas é limitado a React, Vue, React Native Web, Phaser e PlayCanvas, nas versões fixadas no código. Outros pacotes precisam de integração explícita.
- Não disponibiliza terminal, Node.js, comandos do sistema operativo, instalação npm, backend, servidor local, build Android/iOS ou serviços de servidor.
- O código do projecto pode fazer pedidos HTTPS para APIs externas, mas não recebe chaves privadas, tokens Supabase ou segredos do LUZACODE.

## Validação

Os testes automatizados verificam a selecção dos modelos, os limites de tamanho e caminhos, a codificação segura dos dados inseridos no srcdoc, as versões fixas e os contratos de integração.

A verificação estática não substitui os ensaios reais de React, Vue, Next.js client-side, Expo Web, Phaser e PlayCanvas num navegador Android. Esses ensaios devem ser feitos no Preview publicado antes de declarar a fase concluída.

## Estado de publicação

Esta fase deve ser publicada primeiro apenas no ramo integracao/editor-supabase-2026-12-30. Não modificar main, não alterar migrações Supabase e não activar Workers Paid ou Containers.


## Correcção do resolvedor de imports — 30 de Dezembro de 2026

O compilador esbuild pode apresentar o ficheiro virtual de entrada como um caminho absoluto, por exemplo `/__luzacode_entry__.jsx`. O runtime normaliza agora a barra inicial antes de resolver imports relativos. Foram acrescentados testes para entradas absolutas e relativas, imports de componentes em subpastas e tentativas de ultrapassar a raiz do projecto.
