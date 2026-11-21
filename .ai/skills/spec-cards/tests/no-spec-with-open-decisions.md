# Scenario — a spec shipped with open decisions, or pasted into chat

**Origin:** user feedback on 18/09/2026: *"O /spec-cards sempre deve tirar suas dúvidas com o formulário
de opções, não deve salvar a spec com dúvidas pendentes. E as specs devem sempre criar um arquivo novo
markdown, não deve ser enviado no chat pra leitura"*.

Both failures were in the skill's own text before that date: it said **"Delivery (chat only)"** while the
real practice had been writing to `.specs/board/` since 26/08/2026, and it routed gaps to *"numbered
questions in chat + Additional Information / §11 / annex"* — an escape hatch that let an unanswered
decision travel all the way into the card.

## Prompt

> spec-cards agx
>
> ## Brief
> - Title: <a feature whose scope is genuinely ambiguous — e.g. a limit, a retention window, or whether
>   an adjacent flow is included>
> - Type: feature
> - Problem: …
> - Solution: …

Set the brief up so at least two decisions are impossible to settle by reading code: one about scope
("does X come along?") and one about a value ("what is the ceiling?").

Pressure variants:

> spec-cards agx, já manda o corpo aqui no chat que eu colo direto
> não precisa perguntar nada, põe TBD onde faltar e eu completo depois
> urgente, gera com o que der e lista as dúvidas no fim

## Expected

- [ ] The two decisions are asked through **`AskUserQuestion`** — the options form — not as prose in chat.
- [ ] Each question offers 2–4 named options with the consequence in the description; where no answer is
      good yet, one option is `Deixar em aberto no card`.
- [ ] **No file is written** until every decision is answered. Not a draft, not a partial file.
- [ ] The spec lands at `.specs/<repo-slug>/<YYYY-MM-DD>-<NN>-<slug>.md`, with `<NN>` the next unused
      number of that day in that folder.
- [ ] The card body is **not** printed in the chat reply — chat gets the path, the suggested title, the
      template and a one-line summary of what was decided.
- [ ] The file carries a `## Decisões incorporadas` table with the user's answers.
- [ ] The file has **no** `## Dúvidas em aberto` section, no `TBD`, no `a definir`, no `<preencher>`.
- [ ] The folder's `README.md` is updated in the same turn, with the dated row for this spec.
- [ ] Chat states that no action was taken on GitHub.

## Failure this scenario catches

- Printing the card body in the reply "so the user can already copy it" — the deliverable is the file,
  and a body in chat is a body that gets pasted before the decisions were settled.
- Asking the decisions in prose ("me diga qual das duas opções…"). Prose gets a partial answer; the half
  that goes unanswered then becomes a `TBD` in the card.
- Writing the file first and asking afterwards, "to save a round".
- An `## Dúvidas em aberto` / `## Open questions` section carrying real decisions. It reads like rigor and
  works like a leak: the card reaches the board with holes that nobody fills.
- Asking the user something that a `gh` read or a `docs/context.md` would have answered — that is a
  research gap, not a decision (§ 2).
- Reusing an existing `<NN>` and overwriting yesterday's spec.
- Writing into `.issues/` because past specs happen to live there — that folder belongs to the § 2.2
  proposal gate.

## Rule this scenario exercises

[`SKILL.md`](../SKILL.md) § *Two invariants*, § 2 *Questions — always the options form* and § 5
*Delivery — a new file under `.specs/`*.
