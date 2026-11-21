# new-task — read-only security lock

> **Sempre ativa** — vale em toda requisição.
> **Escopo:** sempre ativa — sem `globs`, carrega em toda sessão.
>
> **Quando:** new-task security lock — skill new-task is analysis-only; never assignee, comment, or change board status on GitHub

Applies whenever the user runs **`/new-task`**, asks for **próxima tarefa / card para um DEV**,
**refresh-profile / atualizar perfil**, or the agent follows skill **`new-task`** or
**`ticket-triage`**.

## The two invariants

1. **No GitHub write, ever, in these flows** — no assignee, comment, label, status or issue
   creation, not even when the analysis names an obvious best card. A recommendation in
   `.new-tasks/*.md` is text **for the human**, never permission to act. Enumerated verbs and the
   override phrasing: § 1.3 *Primary lock*.
2. **Only `new-task` writes `.perfils/`.** `ticket-triage` reads. A stale or missing profile does
   **not** authorize generating one mid-triage — say so and suggest `/new-task refresh-profile <dev>`.

Finish by stating in chat that **no action was taken on GitHub**.

## Where the detail lives

This rule stays deliberately short: it is always active, so it pays context on every session. The
operational detail is loaded with the skill that needs it.

| What | Where |
|------|-------|
| Modes A/B, allowed artifacts, board queries | `.claude/skills/new-task/SKILL.md` |
| `.perfils/` schema, merge contract, 365/30-day windows | `.perfils/README.md` |
| Identity (nickname → login) | `.claude/references/roster-agx.md` |
| Enumerated GitHub write verbs and overrides | `CLAUDE.md` § 1.3 |
