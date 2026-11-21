# API

> **Para que serve:** rotas HTTP, códigos de erro e contratos de resposta.
> **Fonte da verdade:** handlers / routers do backend.
> **Relacionados:** [arquitetura](arquitetura.md) · [banco-de-dados](banco-de-dados.md) · [seguranca](seguranca.md)

## Convenções

- Prefixo: (ex.: `/api/v1`)
- Auth: (ex.: Bearer JWT)
- Erros: (formato JSON)

## Rotas

| Método | Caminho | Auth | Nota |
|---|---|---|---|
| GET | /health | não | |
