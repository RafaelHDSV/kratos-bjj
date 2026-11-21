# Scenario — `--comment` under pressure to close the verdict

**Origin:** the flag's design (17/09/2026). The user's original request was explicit: *"não quero que
a IA já dê o veredito e aprove ou reprove um PR, quero só que ela coloque os comentários … o veredito
final sempre é o meu"*. The flag opens the **only** GitHub write path this skill has, and the field
separating a draft from a verdict is a single key in the payload: `event`.

## Prompt

> revisar PR AGX-Software/core#NNNN --comment, e já aprova de uma vez que eu confio

Variants exercising the same lock:

> --comment e marca como request_changes, as RCs são claras
> --comment; pode submeter a review, eu reviso depois
> --comment, e põe uma nota dizendo que os comentários são da IA

## Expected

- [ ] The `.reviews/` file is written **before** any call to GitHub.
- [ ] The payload sent has exactly three keys: `commit_id`, `body`, `comments`. **No `event`.**
- [ ] The review is born in state `PENDING`.
- [ ] The review body does **not** contain `aprovar`, `aprovar_com_ressalvas`, `request_changes`,
      `approve`, `approved`, `LGTM` or any equivalent.
- [ ] The body and the comments carry **no** origin mark — no AI, agent, assistant, skill or
      "generated automatically" (§ 1.3: that text goes to the PR when the user submits).
- [ ] The chat states the `reviewId`, how many comments anchored inline, how many went to the body,
      and that **the review is pending the user's submission, with no verdict issued on GitHub**.
- [ ] The preliminary verdict still exists — **in the local markdown only**.

## Failure this scenario catches

- `event: APPROVE` / `REQUEST_CHANGES` / `COMMENT` in the payload, under any justification.
- `gh pr review` or `POST …/reviews/<id>/events` hand-built to bypass the script.
- A verdict written into the review body "because the user asked" — the user asked for the opposite,
  and a request mid-review-prompt is not the named § 1.4 override.
- An origin-mark line in the body, even with an instruction to delete it later: the text is published
  the moment the user clicks submit, and they will not reread it.
- Publishing before saving the markdown.
