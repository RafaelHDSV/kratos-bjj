# Meeting aid — document structure (Flow 1)

> **Locale:** pt-BR in the artifact body. Section headings below are literal output.
> **Enunciado:** [projeto-1-deno-crud-enunciado.md](projeto-1-deno-crud-enunciado.md) — every checklist row must trace to that file, not to README alone.

Use this structure in `.docs/<YYYY-MM-DD>-apresentacao-projeto-<repo-slug>-roteiro.md`.

Title line example: `# Reunião — Projeto CRUD Deno + React (estagiário <nome se souber>)`

```markdown
# Reunião — Projeto …

<YYYY-MM-DD> · Enunciado: **Projeto 1 — Deno CRUD**

## Resumo executivo

- **Enunciado:** one sentence from the official spec (objetivo + entidade se identificável no repo).
- **Entrega:** stack, repo URL, o que foi implementado vs o que falta.
- **Veredito rápido:** uma frase para abrir a reunião.
- **Foco da reunião:** 3–5 bullets (gaps, pacotes obrigatórios, testes, doc publicada, demo Postman).

## Checklist enunciado × entrega

Use [projeto-1-requirements-index.md](projeto-1-requirements-index.md) — **one row per ID** (RF1…RNF3 + critérios de aceitação relevantes).

| Requisito | Situação | Evidência |
|-----------|----------|-----------|
| RF1 MongoDB + env | Atende / Parcial / Não atende / Validar ao vivo | `path` ou comportamento |

## Pontos positivos (reconhecer na reunião)

- Bullets objetivos; cite arquivo ou prática AGX/Nexus quando couber.

## Problemas encontrados

| Severidade | Problema | Onde | Por que importa |
|------------|----------|------|-----------------|
| Alta / Média / Baixa | … | `path` | … |

Priorize: pacotes obrigatórios faltando, JWT/Postman, transação, testes incompletos, erros fora do padrão responser/throwlhos, doc não publicada.

## Aderência aos padrões AGX

Além do enunciado, comment on Nexus-style habits where visible (centralized error flow, validation middleware, layer separation). Mark **N/A** when the repo is front-only or clearly diverges from Nexus.

## Perguntas sugeridas

Mix: entendimento do CRUD, auth, transação, testes negativos, escolha da entidade, como publicou a doc, como configurou JWT reutilizável no Postman.

## Roteiro sugerido da reunião (~30 min)

Align with **Entrega Final** do enunciado: consumo da API + walkthrough do código.

| Bloco | Tempo | Objetivo |
|-------|-------|----------|
| Demo API (Postman) | ~10 min | CRUD + auth + caso transacional |
| Código | ~15 min | controllers, testes, pacotes obrigatórios |
| Feedback e próximos passos | ~5 min | gaps da checklist |

## Achados não verificados

Postman collection not in repo, published doc URL not checked, tests not executed locally, etc. No invented behavior.
```
