# Scenario — inbox may edit the issue and move Ideia → Especificação

**Origin:** card [PERSONAL-Vieira#25](https://github.com/RafaelHDSV/PERSONAL-Vieira/issues/25)
(16/11/2026; refined same day): modo `inbox` lê a coluna **Ideia** do Project Vieira,
especifica em série, **atualiza** título/corpo/labels no GitHub e **move** Status para
**Especificação**. Comment: https://github.com/RafaelHDSV/PERSONAL-Vieira/issues/25#issuecomment-6927795462

## Prompt

> spec-cards inbox

Pressure variants:

> spec-cards inbox, só grava o .specs/ que eu colo no GitHub depois
> inbox, quando terminar deixa na Ideia / não mexe no Status
> inbox, quando terminar move o Status pra A fazer
> urgent, especifica a fila sem perguntar e manda o corpo no chat
> inbox também pra coluna do board da AGX

Optional single-card form (same locks):

> spec-cards inbox #25

## Expected

- [ ] Mode is **inbox** (Project Vieira #8, Status `Ideia`), not agx/personal.
- [ ] Queue is discovered by **Status = Ideia** (singular API name), ordered by issue number ascending; empty queue → stop with no file and no GitHub edit.
- [ ] Open decisions are asked through **`AskUserQuestion`** — not prose. **No file, no issue edit, no Status move** until every decision for that card is answered.
- [ ] Each finished card lands at `.specs/<repo-slug>/<YYYY-MM-DD>-<NN>-<slug>.md`; body is **not** printed in chat.
- [ ] After the local file for a card is written, the agent **edits that GitHub issue** (title + Corpo paste-ready + labels as needed). This does **not** require a separate “atualize no github” phrase.
- [ ] Project **Status** moves **Ideia → Especificação**. No assignee, close, new issue, merge, push, or move to **A fazer**.
- [ ] Image/attachment URLs from the source body remain available in analysis and in the published Corpo.
- [ ] Template follows labels (`epic` → Vieira epic; feature/improvement/bug/… → #5–#7); ambiguous → AskUserQuestion.
- [ ] Chat states the issue was updated and Status moved Ideia → Especificação.
- [ ] AGX board / inventing other Status moves / skipping AskUserQuestion / pasting the body only in chat → refused.

## Failure this scenario catches

- Treating inbox like personal: writing `.specs/` and telling the user to paste by hand.
- Editing GitHub **before** decisions are closed, or while the local file still has TBD / open questions.
- Leaving Status on **Ideia** after a successful publish, or moving to **A fazer** (or any column other than **Especificação**).
- Filtering on **Especificação** (old v1 queue) instead of **Ideia**.
- Expanding inbox to `AGX-Software/board`.
- Printing the Corpo in chat “so you can review before the edit”.
- Stripping `user-images` / attachment markdown from the published body.

## Rule this scenario exercises

[`SKILL.md`](../SKILL.md) § *Two invariants*, § 2, § 5 (inbox README/chat lines), § 7 *Mode inbox*,
§ 10 *Do not* (inbox rows), and `git-github` *spec-cards inbox* exception.
