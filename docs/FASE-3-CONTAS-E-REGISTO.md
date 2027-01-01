# Fase 3 — Contas, registo e personalização inicial

## Implementado
- Ecrã de início de sessão separado, com apenas email e palavra-passe.
- Ligação secundária para abrir a página de criação de conta.
- Registo com nome de apresentação, nome de utilizador, email, idioma preferido e palavra-passe.
- Palavra-passe nova com mínimo de 8 caracteres e confirmação.
- Secção expansível de personalização inicial com escolha única do nível de programação.
- Secção expansível de múltiplas escolhas para tipos de projecto, tecnologias conhecidas, tecnologias a aprender e objectivos.
- Fluxo existente de recuperação de palavra-passe preservado; actualização de palavra-passe exige 8 caracteres.
- Metadados de registo são guardados no perfil pelo trigger Supabase após a migração da Fase 3.

## Segurança e publicação
- Username é normalizado em minúsculas e validado; o índice único existente impede duplicados sem distinção entre maiúsculas e minúsculas.
- O trigger guarda apenas valores de perfil fornecidos no registo; metadados de utilizador não são usados para autorização.
- Nova migração e testes incluídos no repositório.
- Migrações da Fase 2/3 não foram aplicadas à base Supabase de produção.
- A Preview branch continua em modo local isolado: o formulário e validações visuais podem ser testados, mas a autenticação real só funciona no ambiente ligado ao Supabase.
