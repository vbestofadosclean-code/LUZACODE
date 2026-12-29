# Fase 2 — Assistente de criação de projectos

## O que foi implementado

O fluxo antigo de criação directa foi substituído por um assistente de três etapas, mantendo os mesmos botões de entrada: **Novo projecto** no topo e na página **Os meus projectos**.

1. Tipo: Website, Aplicação web, Aplicação móvel, Jogo 2D ou Jogo 3D.
2. Modelo: escolhe um dos modelos compatíveis com o tipo seleccionado.
3. Detalhes: nome e descrição inicial do projecto.

## Modelos incluídos

| Tipo | Modelo | Estado |
|---|---|---|
| Website | HTML, CSS e JavaScript | Pré-visualização no editor actual |
| Website | Astro | Estrutura pronta; runtime na Fase 3 |
| Website | SvelteKit | Estrutura pronta; runtime na Fase 3 |
| Aplicação web | React + Vite | Estrutura pronta; runtime na Fase 3 |
| Aplicação web | Vue + Vite | Estrutura pronta; runtime na Fase 3 |
| Aplicação web | Next.js App Router | Estrutura pronta; runtime na Fase 3 |
| Aplicação móvel | React Native + Expo | Estrutura pronta; runtime móvel na Fase 3 |
| Jogo 2D | Phaser | Estrutura pronta; runtime na Fase 3 |
| Jogo 3D | PlayCanvas | Estrutura pronta; runtime na Fase 3 |

## Segurança e compatibilidade

- O fluxo exige uma conta activa, tal como a criação anterior.
- Se existirem alterações por guardar, o fluxo anterior de confirmação e gravação é preservado.
- Cancelar o assistente não altera o projecto que já estava aberto.
- Os campos projectType, templateId, framework, runtimeTarget, runtimeReady, templateVersion, setupCommand e packageName são metadados opcionais do projecto.
- Os metadados são guardados no mesmo documento de projecto já sincronizado. Não foi criada uma tabela nem executada uma migração Supabase.
- Os caminhos dos modelos (por exemplo `src/App.jsx` ou `app/page.jsx`) são convertidos em pastas e ficheiros reais na árvore do editor; o ficheiro de entrada é seleccionado pelo caminho completo.
- O modelo SvelteKit inclui `adapter-auto` e a configuração de `kit.adapter`, para preparar os destinos de build suportados.
- Projectos antigos sem metadados são normalizados como projectos web legados e continuam com a pré-visualização actual.
- Projectos de frameworks não suportados pelo runtime actual não são enviados para o executor HTML antigo. O painel apresenta uma mensagem clara até à Fase 3.
- O modal tem suporte a Escape, etiquetas de estado e layout adaptado a telemóveis.

## Limite desta fase

A Fase 2 cria os ficheiros de arranque e a configuração de cada framework. Não instala pacotes npm, não inicia servidores Vite/Next/Expo e não compila JSX, Svelte, Vue ou cenas PlayCanvas. Isso continua reservado à Fase 3 (ambiente de execução e isolamento).

## Testes

Executar: node tests/phase2-project-wizard.test.cjs

O workflow executa este teste juntamente com os testes de segurança, autenticação, base de dados e perfil existentes.
