# Histórico de mudanças

> **Para que serve:** registro datado de mudanças notáveis de produto — **não** é estado atual.
> **Fonte da verdade:** o que entrou/saiu do produto em cada data.
> **Relacionados:** [context](context.md) · [especificacao](especificacao.md) · [CHANGELOG](../CHANGELOG.md)

Use `CHANGELOG.md` na raiz para releases Keep a Changelog. Este arquivo guarda o detalhe de produto por data.

## 2026-11-28

### Admin restrito a allowlist

- Antes: qualquer usuário `authenticated` do Auth compartilhado (`projects-v1`) podia escrever nas tabelas `kratos_*`.
- Agora: escrita só para quem está em `kratos_admins` (RLS + `kratos_is_admin()`); o front recusa o login e mostra "Sem acesso" para as demais contas.
