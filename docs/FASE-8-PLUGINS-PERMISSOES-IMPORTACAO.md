# Fase 8 — Centro de Plugins, permissões por projecto e importação

## Objectivo

Organizar as ligações externas num único Centro de Plugins e separar as permissões da IA principal das permissões da IA de cada projecto, mantendo as alterações isoladas numa branch de pré-visualização.

## Repositório do projecto

Na barra de ficheiros do repositório passam a existir as acções **Pasta**, **Ficheiro**, **Importar** e **Commit**. Os três primeiros controlos têm dimensões iguais; o botão Commit é mais largo. A importação aceita vários ficheiros e valida o tamanho por ficheiro de acordo com o limite actual do documento Firestore. Os ficheiros importados ficam na branch actual como alterações por guardar; não é criado um commit automaticamente.

## Centro de Plugins

A área Plugins da IA principal apresenta oito serviços, agrupados por tipo:

- Bases de dados: Supabase, Firebase, Neon e MongoDB Atlas.
- Deploy: Cloudflare Pages, Netlify, Vercel e Render.

O utilizador escolhe primeiro um projecto. O Centro consulta o estado das ligações desse projecto e encaminha para os formulários existentes de ligação/gestão. As credenciais continuam a ser processadas pela API segura e guardadas cifradas; não são enviadas ao modelo de IA.

As ligações permanecem **por projecto**, não são ligações OAuth globais reutilizadas automaticamente por todos os projectos.

## Permissões da IA principal

As permissões disponíveis são: aceder a todos os projectos, consultar a lista, ler ficheiros/código, usar anexos, consultar os plugins de bases de dados e preparar Deploys. O acesso a todos os projectos começa desligado. Os plugins de bases de dados e Deploy só podem ser activados depois de concedido o acesso global.

## Permissões da IA de cada projecto

Cada projecto tem as suas próprias opções: ler ficheiros/código, usar anexos, alterar ficheiros, consultar a ligação da base de dados, preparar Deploys, criar commits e criar branches. A API de IA recebe apenas o projecto activo. As acções de commit, branch, alteração de ficheiros e Deploy exigem confirmação do utilizador.

## Limites funcionais desta fase

1. **Bases de dados:** a integração actual testa/consulta o estado e os metadados da ligação. Não cria novas instâncias de Supabase, Firebase, Neon ou MongoDB Atlas, não executa SQL, não cria tabelas e não altera dados. A IA pode ajudar a desenhar a estrutura ou gerar SQL para revisão, mas não o executa.
2. **Deploy:** a IA pode preparar pré-visualizações em Cloudflare Pages, Netlify e Vercel, sempre com confirmação. O Render aparece no Centro de Plugins e pode ser ligado, mas a publicação Render continua manual porque o conector existente dispara o serviço Git ligado e não garante um ambiente de pré-visualização.
3. **Repositórios:** os repositórios internos do LUZACODE continuam associados aos projectos e armazenados no sistema actual; esta fase não os converte em repositórios GitHub externos nem implementa push/pull.
4. **Execução de código:** continua desactivada; não foi criada uma sandbox de execução nesta fase.

A criação automática de projectos de bases de dados nos fornecedores e as operações controladas de esquema/dados exigem APIs de gestão específicas, credenciais com permissões próprias, limites e confirmações adicionais. Não foram simuladas nem activadas nesta fase.

## Segurança e isolamento

- Firebase Authentication permanece obrigatório no Worker de IA.
- O contexto da IA de projecto é filtrado para o ID do projecto aberto.
- As respostas dos plugins contêm apenas fornecedor, nome/identificador apresentado e estado; nunca contêm tokens ou credenciais.
- Os Deploys da IA ficam limitados ao ambiente de pré-visualização nos três fornecedores suportados.
- Nenhuma migração da base de dados central, alteração do Worker de integrações ou modificação da branch `main` faz parte desta fase.

## Verificações estáticas realizadas

- Sintaxe JavaScript de `app.js`, `fase8.js` e `workers/ai-api.js`.
- Equilíbrio das tags HTML e ausência de IDs duplicados em `index.html`.
- Equilíbrio das chavetas CSS.
- Presença dos oito fornecedores, dos controlos de importação, e dos IDs de permissões por âmbito.

Os testes de sintaxe não substituem os testes funcionais com uma conta Firebase e credenciais reais de cada fornecedor.


## Correcção adicional — Worker da IA e qualidade das respostas

O endpoint de pré-visualização da Fase 8 estava publicado, mas a subdomínio `workers.dev` encontrava-se desactivada. Foi activada a subdomínio pública do Worker `luzacode-ai-fase8-preview`; a configuração foi novamente consultada e confirmou `enabled: true`. A aplicação já aponta para este Worker. Esta configuração era compatível com o erro de rede `Failed to fetch` apresentado pelo navegador.

As instruções do modelo foram melhoradas para:
- responder directamente à pergunta;
- adequar o detalhe à complexidade do pedido;
- evitar explicações laterais, repetições e suposições;
- distinguir dados confirmados, propostas e pontos por testar;
- declarar incerteza e pedir apenas informação indispensável;
- não inventar resultados, integrações ou funcionalidades.

A validação sintáctica do Worker foi repetida depois da alteração. A confirmação final da resposta real depende de um teste autenticado na pré-visualização.

## Próxima implementação necessária — Plugins ao nível da conta

O Centro de Plugins apresentado nesta fase ainda escolhe um projecto porque os endpoints actuais e as tabelas `project_database_connections` e `project_deploy_connections` associam cada credencial a `user_id + project_id + provider`. Portanto, a ligação actual não é uma ligação global de conta.

Para passar ao comportamento pretendido, a próxima fase deve introduzir armazenamento e APIs de plugins por conta, separados das ligações por projecto. A interface deixa de pedir um projecto e cada cartão passa a apresentar **Conectar**, **Gerir ligação** ou **Desligar**. A ligação global deverá poder ser reutilizada para criar/associar recursos em novos projectos da conta sem expor credenciais ao modelo.

Essa implementação precisa ainda de:
1. credenciais de gestão adequadas para cada fornecedor (as credenciais de ligação actuais, como URL/chave pública Supabase ou connection string Neon, não dão por si só poder para criar projectos);
2. testes reais de autenticação e permissões para os oito fornecedores;
3. operações de criação de projectos/recursos, com selecção de organização, região, plano e configurações próprias de cada fornecedor;
4. associação do recurso criado ao projecto LUZACODE, guardando apenas metadados visíveis para a IA e mantendo segredos cifrados no servidor;
5. operações de base de dados com limites, controlo de permissões, confirmação para alterações e histórico/auditoria;
6. Deploy a partir dos ficheiros do repositório interno, com ambientes preview/production separados e confirmação explícita;
7. tratamento específico do Render, que requer um repositório Git externo ou uma origem que o Render consiga alcançar; o repositório interno actual do LUZACODE não é, por si só, uma origem Git hospedada;
8. testes de ponta a ponta por fornecedor, incluindo criação, falhas, revogação de tokens, desconexão e reutilização em outro projecto.

Não basta retirar o selector do HTML: fazê-lo sem estes endpoints criaria botões de conexão sem uma ligação global real. A alteração visual account-wide só deve ser publicada juntamente com o backend correspondente.
