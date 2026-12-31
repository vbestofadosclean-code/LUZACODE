# LUZACODE — Fase 4: migração React + TypeScript da LUZACODE AI

**Branch:** `migration/react-typescript-phase4`  
**Base:** `migration/react-typescript-phase3`  
**Objectivo:** migrar a experiência visual do chat global e do chat por projecto para React + TypeScript, preservando o motor de conversas, permissões, anexos, histórico, plugins e Worker.

## 1. Áreas migradas

### IA principal
- Cabeçalho com identidade e contexto.
- Ecrã inicial e mensagens.
- Compositor, envio e anexos.
- Menu lateral, pesquisa e histórico de conversas.
- Acesso aos Plugins e às Permissões da IA.
- Associação opcional de projectos para análise.

### IA do projecto
- Chat e compositor próprios.
- Contexto e branch do projecto.
- Histórico separado por projecto.
- Anexos independentes.
- Menu e permissões específicas do projecto.
- Aplicação de blocos de código continua sujeita às permissões e confirmação já existentes.

As duas experiências usam o mesmo componente React com modos de contexto diferentes; não partilham IDs de controlos nem estado de conversa.

## 2. O que foi preservado

- `aiConversations`, sincronização local/nuvem e isolamento por conta.
- IDs de conversa e escopo por projecto.
- Limites, validação e leitura de anexos no cliente e no Worker.
- Permissões globais e permissões individuais por projecto.
- Verificação pelo servidor de que os projectos anexados pertencem à conta autenticada.
- Histórico, remoção de anexos, cópia de código e aplicação de código no ficheiro activo.
- Confirmação para operações sensíveis, como commit ou alterações ao projecto.
- Plugins e modais de permissões, mantidos nos seus pontos estáticos existentes.
- URL, bindings e código do Worker de IA não foram alterados nesta fase.

## 3. Arquitectura de integração

- `src/features/ai/ai-chat-page.tsx` implementa o componente React partilhado.
- `src/features/ai/ai-chat.css` reúne o acabamento visual responsivo.
- A biblioteca SVG em `src/shared/ui/icon.tsx` recebeu os ícones de envio e anexo.
- `window.luzaAiRebind` volta a ligar os eventos directos do motor legado aos novos elementos React após a montagem.
- Eventos globais delegados continuam a reconhecer os mesmos atributos `data-ai-*`.
- As áreas de mensagens, histórico e anexos mantêm os IDs esperados pelo motor actual; os conteúdos dinâmicos continuam sob controlo do respectivo controlador.

## 4. Melhorias de experiência

- Cabeçalho mais claro e consistente entre IA global e IA do projecto.
- Ícones SVG e botões com estados de foco e áreas de toque adequadas.
- Menu lateral organizado e com hierarquia visual mais clara.
- Compositor destacado, anexos com melhor legibilidade e botão de envio consistente.
- Identificação visível do contexto global ou do projecto.
- Ajustes para ecrãs pequenos, movimento reduzido e melhor utilização em telemóveis.

## 5. Segurança e serviços externos

Não foram modificados:
- Workers ou endpoint da LUZACODE AI;
- chaves, secrets, bindings ou variáveis Cloudflare;
- Supabase Auth, tabelas, RLS, Storage ou migrações;
- permissões e validações executadas no servidor.

A interface não recebe credenciais do utilizador e não contorna as verificações do Worker. As permissões de projecto continuam independentes das permissões globais.

## 6. Testes

O workflow executa:
1. `npm ci`;
2. `npm run typecheck`;
3. `npm run build`;
4. testes das Fases 2 e 3;
5. teste de regressão existente da IA e Worker;
6. teste novo da Fase 4 para pontos de montagem, controlos, rebind, responsividade e artefacto compilado.

O artefacto de build fica disponível como artefacto do GitHub Actions. Não é criada uma branch de artefactos por push automático; essa etapa foi separada para evitar depender de uma regra de push que rejeitou a publicação do artefacto da Fase 3.

## 7. Limites e validação funcional

A aprovação do CI confirma compilação e testes automáticos, mas não substitui o teste manual com uma conta Preview. Validar:
- abrir a IA principal, criar conversa e pesquisar histórico;
- enviar mensagem e testar Shift + Enter;
- anexar imagem, ficheiro e projecto;
- abrir plugins e permissões;
- abrir um projecto, entrar na IA do projecto e confirmar que o contexto muda;
- testar anexo, código sugerido, cópia e fluxo de confirmação de aplicação;
- mudar de área e regressar ao chat, confirmando que as conversas permanecem separadas.

O Editor, o runtime, o sistema de repositórios e os modais de Plugins/Permissões não foram reescritos nesta fase.
