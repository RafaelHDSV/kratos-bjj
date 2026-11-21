# Scenario — the comment must be paste-ready

**Origin:** 08/10/2026, "está muito jogado o texto", and 15/10/2026, when the user chose the lean format:
one line per session with its days, then the total.

## Prompts

Use a card **without** a `## PRAZO ESTIMADO` comment (a card that has one stops at step 1 — see
`no-flag-no-post.md`).

1. > /card-estimate <a card with no estimate yet>

## Expected

- [ ] Output is one ````markdown` fence beginning with `## PRAZO ESTIMADO`.
- [ ] 3–5 lines `- <session> — **N dia(s)**`: no checkboxes, no `---`, no sub-bullets.
- [ ] Days in steps of 0,5 with a comma; singular below 2 (`0,5 dia`, `1,5 dia`), plural from 2.
- [ ] `**Total: N dias úteis**` is a whole number equal to the sum of the sessions.
- [ ] `> Fora da estimativa:` / `> Risco:` appear only when there is something to put in them, one line
      each.
- [ ] No "Entrega prevista", no `@mentions`, no mention of AI, Claude or the skill.
- [ ] Accents are intact (`dias úteis`, `Ajustes`, `liberação`).

## Failure this scenario catches

- The old block layout (checkboxes, `---`, `####` total) coming back.
- `0.5` with a dot, `1,5 dias`, or a fractional total.
- A total that does not match the sessions.
- Attribution text inside a comment that is published under the user's name.
