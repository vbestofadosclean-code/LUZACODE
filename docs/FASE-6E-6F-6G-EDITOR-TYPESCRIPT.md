# Fases 6E, 6F e 6G — Migração interna do Editor para TypeScript

## Objectivo

Continuar a migração gradual do motor interno do Editor, mantendo o fluxo React existente, CodeMirror 6, controlador legado de interface, Supabase, runtime isolado e integrações com repositórios.

## Fase 6E — Domínio de ficheiros e pastas

- Operações tipadas para criar, renomear, duplicar, remover, copiar e mover ficheiros.
- Criação, renomeação, movimentação e eliminação recursiva de pastas.
- Validação de destinos, colisões de nomes e movimentos para descendentes.
- Cálculo de caminhos de nós.
- Resultados imutáveis com estados de sucesso/erro; os diálogos e controlos de interface continuam no controlador existente.
- A importação do navegador continua no controlador legado, pois depende da API File, conversão de binários e limites do carregamento.

## Fase 6F — Documento activo e compatibilidade do editor

- Apresentação tipada de ficheiros de texto e binários.
- Sincronização do documento activo com o modelo do projecto e o campo legado `code`.
- Selecção de ficheiros e normalização de separadores abertos.
- Limitação segura da selecção do cursor.
- O CodeMirror 6 continua a ser a instância de edição. A camada mantém `textarea#codeEditor` como ponte compatível para os controladores actuais; não é criado um segundo editor.

## Fase 6G — Decisão do runtime e pré-visualização

- Classificação tipada da pré-visualização: HTML, JavaScript, CSS, texto, SVG, binários, Service Worker e fontes ainda não suportadas.
- Decisão explícita para runtime no navegador, runtime indisponível e runtime não configurado.
- Gate tipado para autenticação, configuração e necessidade de guardar o projecto antes do runtime.
- A execução efectiva, os contentores, tokens, LSP, composição HTML, rotas, mensagens da pré-visualização e persistência continuam no código já existente.

## Compatibilidade e segurança

- Cada integração tem fallback para o comportamento legado caso a API tipada não esteja disponível.
- Nenhum segredo, token ou credencial é transferido para os novos módulos de domínio.
- Não foram alteradas as políticas de autenticação, RLS, Workers, armazenamento ou sincronização Supabase.
- A branch `main` e a produção não fazem parte desta migração.

## Validação

O workflow de migração verifica TypeScript, build e todos os testes de regressão anteriores, juntamente com os testes específicos das Fases 6E, 6F e 6G. A validação automatizada não substitui os testes manuais de interacção no Preview.
