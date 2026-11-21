# Daily — card validation (assignee + status)

Use **after** keyword search and **before** writing the daily. Keyword-only lookup causes wrong links when several issues share a product area (Anti-Fraude, SaaS e-mail, Plataforma).

## Map person → GitHub login

Resolve the daily header (`**fernanda**`, `**cardoso**`, `**lucas**`, …) to login via [roster-agx.md](../../.cursor/references/roster-agx.md). If the person is not in the roster, run `gh issue list -R AGX-Software/board --assignee <login>` with the login the user confirms, or infer from open issues on that day — **never** guess `#NNNN` from keywords alone.

| Apelido (daily) | Login (exemplos) |
| --- | --- |
| cardoso | `cardosoGu` |
| fernanda | `mfernandanll` |
| vieira | `RafaelHDSV` |

## For each card mentioned in the draft

1. Collect **1–3 candidate** issues (`daily-standup-issues.md`, then `gh issue list -R AGX-Software/board --search "…" --limit 15`).
2. For **each candidate**, read metadata (read-only):

```bash
gh issue view <N> -R AGX-Software/board --json number,title,state,assignees
```

3. **Pick the candidate that passes all checks below.** If none pass, widen search with `--assignee <login>` and draft keywords. If still none: short descriptive text in the daily, **no** invented `#NNNN`.

### Assignee (hard)

- The issue **assignee** must match the person block you are writing (login from roster).
- Exception: draft explicitly says work on **someone else's** card (_ajudou o _Cardoso__ on **#7775** still links Cardoso's card in _Cardoso_'s block, not Vieira's).
- Reject a keyword hit assigned to another dev (e.g. **#7709** assignee `RafaelHDSV` is not Fernanda's active e-mail SaaS card when **#7932** is assigned to `mfernandanll`).

### State vs draft intent (hard)

| Draft says (feito / plano) | Issue must look like |
| --- | --- |
| desenvolvendo, em progresso, recebeu assignee, pretende terminar, reprova aberta | `state: OPEN` |
| testando em `HML`, subiu correção, revisão de reprova | usually `OPEN` — not a card already **closed** unless draft says _fechou_ / _liberado prod_ |
| terminou, mergeou, liberado em `produção`, card fechado | `CLOSED` OK |

**Red flag:** draft implies active work on a card, but the best keyword match is **`CLOSED`** or board status **Produção fechado** → discard that issue and search again with `--assignee` + `--state open`.

### Board status (when available)

Project **Board Principal #26** may show status beyond GitHub `state`. Prefer:

```bash
gh issue view <N> -R AGX-Software/board --json projectItems
```

(or MCP / project view). Treat **Produção fechado** like closed for “em progresso” drafts.

### Disambiguation examples (28/10/2026)

| Wrong (keyword trap) | Why reject | Use instead |
| --- | --- | --- |
| **#7949** PDF Anti-Fraude | `CLOSED`, same theme as painel | **#8038** Ampliação PDF — `OPEN`, assignee `cardosoGu` |
| **#7837** Monitoramento Anti-Fraude | not the “improvement” received that day | **#8038** when draft says ampliação PDF / improvement painel |
| **#7709** e-mail sem prova de posse | assignee `RafaelHDSV`, not Fernanda | **#7932** Tela de Pagamento e E-mail — `mfernandanll` |
| **#7987** JUVO plataforma | wrong bug vs “plataforma não altera” | **#8004** Editar Plataforma não altera — assignee Lucas |

## Pre-output gate

For every linked `#NNNN` in the daily:

- [ ] Assignee matches that person's login (or explicit exception in draft)
- [ ] `state` (and project status if checked) matches feito/plano intent
- [ ] Link text uses board short title from patterns or `gh issue view` title trimmed

After the board is published, add the issue row to `daily-standup-issues.md` and a one-line pattern to `daily-standup-patterns.md`.
