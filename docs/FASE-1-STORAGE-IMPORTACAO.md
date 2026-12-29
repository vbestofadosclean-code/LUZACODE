# LUZACODE — Fase 1: importação e Supabase Storage

**Branch:** `fase-10/5-supabase-auth-workers`  
**Ambiente:** Preview; a branch `main` e a publicação Production não fazem parte desta fase.

## Objectivo

Concluir a importação de ficheiros no repositório e deixar de guardar conteúdo binário ou ficheiros grandes directamente dentro de registos PostgreSQL. O fluxo continua a usar a árvore local do projecto e o botão Commit para criar snapshots.

## Implementação

- A importação do editor e a importação do repositório aceitam vários ficheiros.
- Limites preventivos da interface: 25 MB por ficheiro e 50 MB por selecção.
- Os ficheiros pequenos de texto (até 512 KiB em UTF-8) continuam guardados na coluna `content`.
- Ficheiros binários e texto acima de 512 KiB são guardados em buckets privados Supabase Storage; a tabela guarda apenas metadados e `storage_path`.
- Os ficheiros do projecto usam o bucket `project-files`.
- Os ficheiros do repositório usam `repository-files`.
- Os objectos de branches e commits ficam em caminhos separados. Cada commit mantém a sua própria cópia dos binários, sem depender de futuras alterações da branch.
- Uploads até 6 MB usam o método standard do Supabase. Ficheiros maiores usam TUS/resumable uploads com blocos de 6 MB e tentativas automáticas.
- Na leitura, o adaptador descarrega o ficheiro privado e reconstrói o formato que o editor já utiliza (texto UTF-8 ou Base64 para binários).
- A sincronização remove objectos antigos quando os ficheiros são removidos ou substituídos; a eliminação de projectos, repositórios, branches e commits também limpa os respectivos objectos.

## Segurança

- Os três buckets existentes permanecem privados.
- As políticas Storage existentes limitam SELECT, INSERT, UPDATE e DELETE ao primeiro segmento do caminho, que tem de corresponder ao UUID do utilizador autenticado.
- O frontend usa apenas a chave publishable e a sessão Supabase do utilizador.
- Não é utilizada nem exposta qualquer chave `service_role` ou secret.
- Os caminhos são segregados por utilizador, projecto/repositório, branch/commit e identificador do ficheiro.

## Limites da implementação

- Os buckets existentes têm limite configurado de 100 MB por objecto, mas a interface LUZACODE aplica limites menores para reduzir consumo de memória no telemóvel: 25 MB por ficheiro e 50 MB por selecção.
- A integração do TUS depende do carregador `tus-js-client` fixado na versão 4.3.1.
- Os dados em Base64 ainda são reconstruídos em memória para manter compatibilidade com o editor actual; por isso, não se elevou o limite da interface até ao máximo do bucket.
- A limpeza de Storage é best-effort quando uma operação de remoção falha; os registos PostgreSQL continuam protegidos pela RLS e a falha é registada na consola.

## Testes pendentes para fechar a fase

- [ ] Importar ficheiro de texto pequeno e confirmar que fica na base de dados.
- [ ] Importar imagem/binário pequeno e confirmar que fica no Storage privado.
- [ ] Importar texto acima de 512 KiB e confirmar que fica no Storage.
- [ ] Importar ficheiro acima de 6 MB e confirmar upload TUS.
- [ ] Fazer Commit, recarregar a página e abrir novamente a branch.
- [ ] Abrir um commit antigo e confirmar que o seu ficheiro permanece inalterado.
- [ ] Confirmar remoção de ficheiros/objectos depois de apagar um ficheiro, branch ou projecto.
- [ ] Repetir com duas contas para confirmar isolamento.
- [ ] Testar Android em rede móvel e numa ligação interrompida/retomada.

**Estado:** código e configuração do cliente implementados na branch de Preview. O fecho operacional depende dos testes autenticados de upload, leitura, Commit, recuperação e isolamento no navegador. Não considerar estes testes concluídos apenas pela publicação do Preview.
