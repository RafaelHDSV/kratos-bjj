---
name: intern-project-presentation
description: >-
  Prepares or debriefs an intern/stagiário project presentation at AGX against the
  official Projeto 1 (Deno CRUD) requirements. Flow 1 — GitHub URL only: read enunciado,
  compare repo to spec, meeting aid in .docs/. Flow 2 — anotações pós-apresentação:
  compile manager report in the Lucas-session format. Use for apresentação de projeto,
  reunião com estagiário, projeto de estágio, Projeto 1 Deno CRUD.
---

# Intern project presentation

Replicates the **Lucas / Claude Code** workflows: prep doc driven by the **official requirements document**, and post-meeting **gestor** text in the same shape as the first compiled response.

## Official requirements (Flow 1)

| Document | Role |
|----------|------|
| [references/projeto-1-deno-crud-enunciado.md](references/projeto-1-deno-crud-enunciado.md) | **Source of truth** for functional/non-functional requirements and acceptance criteria |
| [references/projeto-1-requirements-index.md](references/projeto-1-requirements-index.md) | Row IDs for the checklist table |

Flow 1 input is **only the GitHub URL**; the agent still loads the enunciado from this skill **before** touching the repo.

## Route first (mandatory)

| Input | Flow | Deliverable |
|-------|------|-------------|
| Skill + **GitHub URL** | **1 — Prep** | `.docs/<YYYY-MM-DD>-apresentacao-projeto-<slug>-roteiro.md` |
| Skill + **anotações** (URL optional) | **2 — Gestor** | Chat report + `.docs/<YYYY-MM-DD>-apresentacao-projeto-<slug>-gestor.md` |

If URL and long anotações appear together, **Flow 2** only when the user asks for texto para o gestor / pós-apresentação; else **Flow 1**.

**Read-only lock:** no GitHub writes. Hub § 1.3.

## Flow 1 — Meeting aid (URL) — prompt contract

Behave as if the user said:

> Estou com um estagiário que entregou o projeto no GitHub (URL). Preciso de um documento com perguntas, coisas a validar, problemas, coisas boas, aderência aos padrões AGX — para uma reunião em que ele apresenta e eu pergunto e sugiero. **Baseie a análise no documento de requisitos do Projeto 1 (Deno CRUD).**

### Workflow

1. Read **projeto-1-deno-crud-enunciado.md** and **projeto-1-requirements-index.md**.
2. Read [references/repo-analysis.md](references/repo-analysis.md) and investigate the repo.
3. Fill [references/meeting-aid-format.md](references/meeting-aid-format.md) — every checklist line tied to the enunciado.
4. Write `.docs/<YYYY-MM-DD>-apresentacao-projeto-<repo-slug>-roteiro.md`.
5. Chat: path to file + 3–5 priority bullets for the meeting (do not paste the full doc if long).

Prefer **`gh`** / GitHub read MCP; shallow clone to scratchpad if needed.

## Flow 2 — Manager report (anotações) — prompt contract

Behave as if the user said:

> Tenho um estagiário; ele apresentou o projeto hoje. Seguem meus pontos — compile um texto para eu mandar pro gestor como foi a apresentação.

### Workflow

1. Read [references/gestor-report-format.md](references/gestor-report-format.md) — **exact** section headings and tone.
2. User bullets are source of truth; polish, do not invent.
3. Chat: line `Escrito para: o gestor, em tom objetivo e equilibrado.`, then `---`, then the report (see reference format).
4. Save report body (without preamble/footer) to `.docs/...-gestor.md`.

## Locale

Instructions: English. Human-facing output: **pt-BR** with accents (`writing-style-rafael`).

## Related skills

| Instead of… | Use |
|-------------|-----|
| PR review on AGX product repos | `pr-review` |
| Postman/route export | `postman:api-documentation` (Postman plugin) |
| Órion engagement meeting | `engagement-meeting` |
