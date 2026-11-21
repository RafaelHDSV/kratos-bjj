# Project context and living docs

> **Sempre ativa** — vale em toda requisição.
> **Escopo:** sempre ativa — sem `globs`, carrega em toda sessão.
>
> **Quando:** docs/context.md — read before acting, write after changing code

The `docs/` set exists so the agent does not invent product state. **Read before acting. Write after changing code.** Skipping either is how the next prompt hallucinates.

## Read — every prompt

1. Identify the **project root** of the files you are about to touch (the cloned repository directory, not a multi-repo workspace root). Then open `<project-root>/docs/context.md` (unless the user explicitly says to ignore project context).
2. **No `docs/context.md` in that project?** Then the repo has no living-docs contract: skip the rest of this Read phase **and** the Write table below, and say nothing about it. Do **not** create one on your own; propose it only if the user is starting a documentation effort.
3. Use it as a **router**, not as the whole truth. Follow the index column "quando ler" and open the **owner document(s)** for the domain you are about to touch **before** editing code.
4. If a doc and the code disagree, **code wins**. Do not "fix" code to match a stale doc. Update the doc instead (or omit the disputed claim).
5. Do not treat `historico-de-mudancas.md` as current state.

Ignore this file only when the user says so in the current message.

## Write — same turn as the code change

When the task **changes product behavior, API, schema, business rules, frontend map, security, design tokens, architecture/deploy boundary, or how the app is run**, update the owner markdown **in the same turn**, before calling the work done.

Do **not** update docs for: questions, exploration, PR review, typo/format-only edits, or when the user said to ignore project context.

Map by **type of change** (not by a fixed product). If the project index lists a more specific owner for that domain, prefer the index.

| If you changed | Update |
|---|---|
| HTTP routes, error codes, response contracts | `<project-root>/docs/api.md` |
| Migrations, tables, RLS, seeds | `<project-root>/docs/banco-de-dados.md` |
| Domain algorithms / business rules | `<project-root>/docs/regras-de-negocio.md` |
| Routes, pages, shell, API client, theme, client storage | `<project-root>/docs/frontend.md` |
| Deploy topology, request cycle, packaging boundaries | `<project-root>/docs/arquitetura.md` |
| Env vars, scripts, CI, build / deploy | `<project-root>/docs/ambiente-e-operacao.md` |
| Auth, tokens, per-user isolation | `<project-root>/docs/seguranca.md` |
| Design tokens, typography, UI patterns | `<project-root>/docs/DESIGN.md` |
| What the product does for a human | `<project-root>/docs/especificacao.md` |
| `.ai/` / editor rules, skills, process folders | `<project-root>/docs/fluxo-de-trabalho-ia.md` |
| Domain-specific integration (native bridge, health sync, etc.) | The owner listed in `docs/context.md` for that domain |

**`docs/context.md`** — only if a hub fact moved: stack, ports, fixed decisions, current status, or the index itself. Keep it one-and-a-half screens. Do not dump changelogs here.

**`docs/historico-de-mudancas.md`** — one dated `###` entry only for a notable product change (new/removed module, auth model, destructive migration). Skip chore and refactors. Prefer root `CHANGELOG.md` for versioned Keep a Changelog entries.

**New file** — only when a new domain has **no** owner in the index. kebab-case, no accent in the filename; pt-BR in the body. Add a row to the `context.md` index in the same turn. Header:

```markdown
# <Title>

> **Para que serve:** one sentence.
> **Fonte da verdade:** code paths this file describes.
> **Relacionados:** sibling docs.
```

Facts have a single owner. Link; do not copy schema into `api.md` or routes into `especificacao.md`.

## Constraints (docs writes)

- pt-BR, UTF-8, straight quotes. No secrets, tokens, or connection strings.
- If unsure, **omit** — a hole is cheaper than a wrong sentence that every future prompt will trust.
- **`UNCERTAIN` when you are answering a person, `omit` when you are writing a doc.**
- Updating `docs/` does **not** authorize `git commit` or GitHub writes.

## Done check

A code change that should have moved a doc is unfinished until that doc matches the code you just wrote. State in the chat which docs you updated (or why none applied).
