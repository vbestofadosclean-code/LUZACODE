# Fase 5 — Definições completas

## Estado
Implementação concluída na branch integracao/editor-supabase-2026-12-30, sem alterar main, a publicação principal ou a configuração administrativa do Supabase.

## Dez categorias implementadas
1. **Conta:** dados da sessão, acesso ao perfil profissional e idioma preferido, com gravação do idioma em profiles.preferred_language.
2. **Aparência:** tema claro/escuro/sistema, densidade da interface e preferência de orientação horizontal.
3. **Editor:** gravação automática após pausa na escrita, quebra de linha, números de linha, tamanho da letra e indentação real do CodeMirror de 2 ou 4 espaços; quebra de linha e numeração são aplicadas directamente ao editor.
4. **Inteligência artificial:** estilo das respostas, explicação do código, exemplos práticos e acesso às permissões da IA. As preferências de resposta são incluídas no contexto enviado à IA; permissões continuam separadas e verificadas no servidor.
5. **Notificações:** preferências para avisos na aplicação, IA, Deploy e segurança; pedido explícito de autorização para notificações nativas do navegador. A função comum window.luzaNotify(type, title, message) permite que os módulos emissores publiquem avisos respeitando estas preferências.
6. **Privacidade e segurança:** ligação aos controlos de privacidade por campo do perfil, alteração da palavra-passe com mínimo de 8 caracteres e encerramento das outras sessões. A confirmação de operações críticas mantém-se obrigatória e não pode ser desactivada.
7. **Integrações:** atalhos para o gestor de plugins globais e para as áreas de Bases de Dados e Deploy dos projectos; não duplica nem armazena credenciais.
8. **Armazenamento e dados:** estimativa local/origem do navegador, contagem de projectos e exportação JSON de projectos, repositórios e preferências com filtragem de campos sensíveis.
9. **Acessibilidade:** redução de movimento, contraste reforçado, controlos maiores e escala do texto.
10. **Sobre o LUZACODE:** versão, ambiente actual, acesso ao Manual e repositório.

## Persistência e segurança
- As preferências são validadas contra uma allowlist e guardadas localmente por UID.
- Quando existe sessão Supabase, são sincronizadas em public.user_settings por upsert usando owner_id = auth.uid().
- A tabela user_settings já faz parte da migração de segurança da Fase 2, que activa RLS e políticas de leitura/escrita apenas do proprietário. Não foi criada uma tabela duplicada.
- Se o serviço remoto falhar, a cópia local continua disponível e o estado da interface informa que a sincronização está pendente.
- O documento de preferências não aceita tokens, palavras-passe, chaves API nem connection strings.
- Nenhuma migração adicional foi necessária nesta fase.

## Validação
O workflow executa os testes existentes das Fases 2 a 4 e o novo tests/phase5-settings.test.cjs. A validação automatizada cobre presença das dez categorias, controlos, persistência cloud/local, políticas RLS já existentes e apresentação mobile/acessível.

## Limites a validar manualmente no Preview
- Alterar tema, densidade, idioma e preferências do editor em telemóvel e computador.
- Confirmar sincronização depois de terminar sessão e entrar novamente com a mesma conta Preview.
- Testar alteração de palavra-passe com uma conta de teste.
- Autorizar notificações do navegador e confirmar o comportamento em segundo plano.
- Exportar um backup e confirmar que projectos e repositórios aparecem no JSON.
- Confirmar o acesso aos plugins e às áreas de integração dentro de um projecto.

As preferências e as definições ficam funcionais na interface e no armazenamento. Os avisos de IA/Deploy só são enviados quando o módulo correspondente chamar window.luzaNotify; a plataforma não simula eventos de serviços que ainda não ocorreram.
