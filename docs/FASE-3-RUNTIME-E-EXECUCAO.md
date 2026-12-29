# Fase 3 — Runtime, execução e compilação isolados

## O que esta fase implementa

- Um Worker Cloudflare separado da aplicação Pages, com uma classe Durable Object por projecto.
- Um contentor Linux por projecto, baseado no Sandbox/Containers 1.0.1, com Node.js 24.
- Sincronização do projecto para `/workspace`, preservando pastas e ficheiros binários.
- Instalação de dependências via npm com scripts de instalação desactivados.
- Servidor de desenvolvimento e pré-visualização através de um URL temporário com token de curta duração.
- Builds por `npm run build`, com saída e código de retorno no Console.
- Bridge WebSocket para LSP (JavaScript, TypeScript, HTML, CSS, JSON e Python), com completion e diagnósticos no CodeMirror.
- Expo SDK 58 exportado para Web e servido como preview estático. Não gera APK/IPA.
- Encerramento explícito do contentor e timeout de inactividade de cinco minutos.

## Limites e isolamento

O Worker valida a sessão chamando Supabase Auth `/auth/v1/user`. O modo local do Preview não tem sessão e, por isso, não consegue criar contentores.

Cada execução aceita no máximo 300 ficheiros, 4 MB por ficheiro, 12 MB de conteúdo total e 16 MB de corpo HTTP. Caminhos absolutos, `..`, pastas de dependências/build e nomes comuns de segredos (`.env`, `.npmrc`, chaves privadas e certificados) são rejeitados.

O contentor inicia com `enableInternet: false`. Durante a instalação, somente pedidos HTTPS GET/HEAD para `registry.npmjs.org` são encaminhados; credenciais, cookies e pedidos de escrita são bloqueados. Depois da instalação, o registo npm também é bloqueado. Os scripts de instalação npm ficam desactivados. O servidor do projecto continua isolado e não recebe chaves Supabase, segredos Cloudflare ou credenciais do utilizador.

O URL de preview e o ticket LSP são capacidades aleatórias, guardadas apenas como hashes no Durable Object e com validade limitada. A pré-visualização não recebe o token Supabase.

## Configuração exigida para activação

A implementação do Worker está em `runtime/worker`. O ficheiro `runtime-config.js` da aplicação deixa `window.LUZA_RUNTIME_API_URL` vazio de propósito até existir um Worker publicado.

Antes de publicar o Worker, o responsável pela conta Cloudflare deve confirmar o plano e os encargos de Containers. Depois, configurar no Worker:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `ALLOWED_APP_ORIGINS` com as origens HTTPS da aplicação

Após a publicação, definir `window.LUZA_RUNTIME_API_URL` no `runtime-config.js` para a origem HTTPS do Worker. Não colocar chaves privadas em JavaScript do navegador nem partilhar segredos em conversas.

O runtime usa Workers Paid e Containers, com facturação associada à conta e ao consumo. Esta implementação não activa planos, não adiciona métodos de pagamento e não publica o Worker.

## Modelos e capacidades

| Modelo | Execução | Build |
|---|---|---|
| Astro | servidor dev | `npm run build` |
| SvelteKit | servidor dev, base path preparado | `npm run build` |
| React + Vite | servidor dev | `npm run build` |
| Vue + Vite | servidor dev | `npm run build` |
| Next.js | servidor dev, base path preparado | `npm run build` |
| Expo SDK 58 | exportação Web + preview estático | `expo export --platform web` |
| Phaser | servidor Vite | `npm run build` |
| PlayCanvas | servidor Vite | `npm run build` |

O projecto Expo continua a ser React Native. Esta fase permite visualizar e compilar a saída Web; compilações Android/iOS e APK/IPA necessitam de um serviço de build nativo separado.

## Como validar depois da activação

1. Entrar numa conta real na aplicação publicada; o Preview local isolado não activa o runtime.
2. Criar/abrir um projecto React ou Phaser e guardar.
3. Clicar em Executar; confirmar instalação, preview no painel e mensagens no Console.
4. Alterar o código e confirmar sincronização LSP/completion/diagnósticos.
5. Clicar em Build e verificar o código de saída e os registos.
6. Clicar em Parar e confirmar que o preview deixa de responder.
7. Repetir com Expo para validar a exportação Web.

## Estado da fase

Código, integração de interface, políticas e testes automatizados preparados na branch de desenvolvimento. A validação real de instalação/build dentro de Containers e a activação do Worker ficam pendentes até a conta ter o serviço Containers disponível e os valores de configuração acima serem definidos pelo responsável da conta.
