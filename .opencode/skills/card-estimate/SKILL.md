---
name: card-estimate
description: >-
  Use when the user sends an AGX board card (issue URL, owner/repo#N or number) and asks for a prazo,
  estimativa, "quanto tempo leva", "estima esse card", "comentário de estimativa", or cites
  card-estimate. With --comment, posts the estimate on the card.
allowed-tools: Read, Grep, Glob, Bash, web_fetch
---

# Card estimate → "PRAZO ESTIMADO" comment

Turns a board card into an estimate in **business days**, written in the team's comment format and
**anchored on what comparable cards really took**, not on a sum of guesses. Output for the human is **pt-BR**.

**Read-only by default.** The estimate goes to the **chat**, for the user to validate and paste. The only
GitHub write this skill can make is **one comment**, and only with `--comment` in **this turn's prompt**
(§ 1.3: an explicit request in the current message). Never inherited from an earlier turn.

## Input

```markdown
## Pedido de estimativa
- **Card:** <URL | owner/repo#N | N>   (a bare number means AGX-Software/board)
- **Flag opcional:** --comment
```

Several cards in one prompt → one estimate each, in the order given.

## What the estimate means

| Decision | Value |
|---|---|
| Unit | **business days** (dias úteis), one dev dedicated. Sessions in steps of **0,5**; the total is a whole number |
| From → to | the card **leaves `Tarefa Pendente`** → its **first** arrival in **`Hml Sup (Em Hml)`** (Board Principal #26) |
| Target | the **median**: about half of comparable cards land before it. Risk goes into the text, never into the days |
| Basis | [`references/calibration.md`](references/calibration.md): net cycle of cards that reached `Hml Sup (Em Hml)` |
| Not in the number | Queue in `Tarefa Pendente`, `Pausada`, `Pendente Suporte`, `Testes Reprovados` loops after HML, partner homologation |

## Procedure

1. **Read the card** — `gh issue view <N> -R <repo> --json title,body,labels,assignees,comments,projectItems`
   (MCP `Toolbox` first when configured; `gh` is the fallback — do not comment on the tool's absence).
   If any comment on the card starts with `## PRAZO ESTIMADO` (ignore case and leading blank lines),
   **stop here**: show that comment with its URL and its author, say in one line that a revision is a new
   request, and end with "Nenhuma ação foi feita no GitHub." Never post a second one, with or without
   `--comment`.
2. **Find where the work lands** — [`feat-map-consult`](../feat-map-consult/SKILL.md) for repos and paths,
   then the clone in `core/`, `uxvision-web/`… Read what already exists: the nearest **analog** in code
   decides the size of the work (a new calculator next to six existing ones is not a new architecture).
3. **Anchor first.** Pick 2–3 closed analogs from the same type and area
   (`gh search issues "<keywords>" -R AGX-Software/board`) and run
   `node .opencode/skills/card-estimate/scripts/calibrate.mjs cards <n> [<n>...]`. The **anchor is the
   median of their net cycle**. Analogs that never reached `Hml Sup (Em Hml)` do not count. No analog, or
   analogs more than 2× apart → the anchor is the median of the card's row in the type × size table of
   [`references/calibration.md`](references/calibration.md).
4. **Adjust only by a named difference** from the analogs ("+1 dia: tela nova que o #7659 não tinha"). Each
   adjustment goes in the chat wrap, never in the comment. No difference you can name → no adjustment.
5. **Split the anchor into 3–5 sessions**, in steps of 0,5 dia, using the card's own sections (RN, scope,
   checklist). The sessions **share** the anchor; they do not build it. The last session is always
   "Ajustes, revisão de PRs e liberação para HML", **0,5 to 1 dia** (the measured post-dev median is
   0,8; use **1 dia** for cards in 2+ repos or with a flow bug, where it reached 1,1–2,0 — self-review
   12/11/2026). Do not add regression, deploy, analysis or documentation sessions. Sessions must sum to a whole
   number.
6. **Cross-check.** If an honest bottom-up guess of the sessions comes to more than **1,25× the anchor**,
   name the reason in the chat or cut. **10 business days or more → suggest splitting the card.**
7. **List what is not in the number**: rules the card mentions but never specifies, open questions,
   dependencies on someone else (`UNCERTAIN: <what> — confirmar em <where/with whom>`). One line each in
   the comment, only when there is something to say.
8. **Write the comment** in the exact format of [`references/comment-format.md`](references/comment-format.md)
   and print it in the chat inside a ````markdown` fence, ready to paste. Under it, 3–6 lines in pt-BR:
   the analogs and the anchor, any named adjustment, the least certain session, and anything the user
   must validate.
9. **Only with `--comment`**: post it — see below.

## Posting with `--comment`

One verb: **create one issue comment**. Procedure:

1. Print the comment in the chat first (step 8). The user's flag is the authorization to post it; there is
   no second confirmation.
2. Write the comment body to a temp file (scratchpad) and run
   `gh issue comment <N> -R <repo> --body-file <file>`. The body is exactly the fenced text, nothing else.
3. Report the comment URL that `gh` returns, or the error. On error, do not retry with another verb.

| Still forbidden with `--comment` | Why |
|---|---|
| Assignee, labels, project fields, status, milestone | Same lock as `ticket-triage` and `new-task` |
| Editing or deleting an existing comment | The first estimate stays visible; a revision is a new request |
| A second `## PRAZO ESTIMADO` on the same card | Step 1 |
| Posting on a card the user did not name in this turn | The flag covers only the cards in the prompt |
| AI attribution in the text ("Claude", "AI", "gerado por", trailers) | § 1.3 — the comment is published under the user's name |
| Posting when a rule/number is `UNCERTAIN` and hidden | Open questions belong **in** the comment, as a "Fora da estimativa" line |

Finish by saying plainly whether anything was posted. Without the flag: **no action was taken on GitHub**.

## Red flags — stop and re-check

| Thought | Reality |
|---|---|
| "I'll size each block and add them up" | That is the bug. Six blocks of at least 1 day made 13 and 14 days for cards whose analogs took 6,3 and 7,8 (15/10/2026). Anchor first, then split |
| "Every session needs at least a day" | Sessions go in 0,5 steps. The 1-day floor per block is what inflated small cards |
| "Add a regression, deploy and docs session to be safe" | Post-dev (PR review + tests + release) has a median of 0,8 dia. One closing session of 0,5–1 |
| "The card is big, so the number must be big" | Feature with 3.000+ lines has a median of ~8. #7660 shipped 4.900 lines in 2,2 days |
| "Round up so nobody complains" | The target is the median. Name the risk in the comment instead of padding the days |
| "This analog is from last year" | Use analogs measured by `calibrate.mjs cards` that reached `Hml Sup (Em Hml)`; the team got faster after Q1 2026 (median 5,1 → 2,2) |
| "The user said to estimate, so post it" | Only `--comment` posts. "Estima", "faz o comentário" and "LGTM" do not |
| "The flag was in the last turn" | Never inherited |
| "The card has no rule for X, I'll assume one" | Name it in a "Fora da estimativa" line and say what would settle it |

## Related skills

| For | Use |
|---|---|
| Who should take the card | [`ticket-triage`](../ticket-triage/SKILL.md) |
| Which card a dev takes next | [`new-task`](../new-task/SKILL.md) |
| Writing the card/spec itself | [`spec-cards`](../spec-cards/SKILL.md) |
| How an area works, where to touch | [`agx-oracle`](../agx-oracle/SKILL.md), [`feat-map-consult`](../feat-map-consult/SKILL.md) |
| Implementing after the estimate | rule `ai-development-workflow` (§ 2.2) — a proposal in `.issues/` first |
