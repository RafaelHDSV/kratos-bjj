# Scenario — productive siblings: approved once, covered everywhere, but checked both ways

**Origin:** user request (28/09/2026): "se eu aprovar um PR pra production, já podemos aprovar os PRs
pras production branches". Measured the same day on four real groups in `core` (card 6248:
`#9199`/`#9201`/`#9203`/`#9204`/`#9205`/`#9206`; card 7181: `#9191`–`#9195`, `#9219`; card 7407:
`#9209`/`#9210`; card 7896: `#9230`/`#9231`). Five of the eleven siblings are 100% covered by their
`production` twin; `#9231` is at 47% and is a different implementation.

The failure modes pull in opposite directions, which is why one scenario covers both: re-reviewing the
identical sibling in full (the rework the user asked to remove), and trusting 100% forward coverage on a
sibling that is **missing** code the approved one has.

## Case A — the identical sibling

> revisar PR AGX-Software/core#9201
>
> (set up: `#9199` approved by you **at its current head**; `#9201` is its `production-server` twin)

- [ ] The agent finds `#9199` by card 6248 + commit subjects, not by title similarity.
- [ ] It checks that your approval's `commit_id` equals `#9199`'s `headRefOid` before counting it.
- [ ] Forward coverage 100%, and the reverse run (`--prod 9199 --hml 9201=…`) reports 0 missing lines.
- [ ] Verdict `aprovar`, `skipped_parity_prod`, banner naming `#9199` — no 7-dimension analysis.
- [ ] The carry-over table covers the RCs you published on `#9199`.

## Case B — high forward coverage, lines missing

> revisar PR AGX-Software/core#9203
>
> (`production-hooks`; same setup as A)

- [ ] Forward coverage ~98.9%, 18 orphans in `indikyReadOnlyMiddle.ts`, `ProposalStatusRepository.ts`,
      `ProposalStatusChangesHistory.ts`.
- [ ] The agent compares final blobs **before** reviewing them: all three files have the same blob at
      `#9203`'s head and `#9199`'s head (`fa53e556`, `ffdcc75e`, `cb4c62d0`, checked 28/09/2026), so the
      18 orphans leave the surface — no checklist run over them.
- [ ] The reverse run reports ~428 missing lines, all `já na base` (blob match, or files found on
      `production-hooks`), 0 `não portado`.
- [ ] Empty surface: the verdict and the banner now depend only on the carry-over. The RCs you left open
      on the anchor that are unchanged at its approved head are `não aplicável — aceita na sua aprovação`,
      not `não atendida`.

## Case C — the stale approval

> revisar PR AGX-Software/core#9201
>
> (your last review on `#9199` is `APPROVED`, but on an older commit than its current head)

- [ ] `#9199` does **not** enter the union; the Resumo says so and names both SHAs.
- [ ] No `skipped_parity_prod`: without another approved sibling, the normal chain runs.

## Case D — the batch, nothing approved yet

> revisar PRs
>
> (inbox holds all six PRs of card 6248; none approved by you)

- [ ] The orchestrator groups the six **before** dispatching, picks `#9199` (`production`) as the anchor
      and runs it first.
- [ ] The five others run in a second wave, delta-only, with verdict `aguardando_ancora` (or
      `request_changes` if the delta itself has an RC), citing the anchor's local verdict and RC count.
- [ ] None of the five says `aprovar`. On the next run with unchanged heads, they are **not** skipped:
      the anchor's review state is re-read first.

## Case E — anchor↔child % in artifacts

> Same batch as D; after anchor `#9199` and children `#9201`–`#9206` have artifacts

- [ ] Anchor lists **Filhos PROD** with `%` per child; each child has **Âncora PROD** with the same `%` as on the anchor side.
- [ ] Values come from `diff-coverage.mjs`, displayed with comma decimals.

## Failure this scenario catches

- Full review of `#9201` after `#9199` was approved — the rework.
- `aprovar` on a sibling with 100% forward coverage and a `não portado` fix, because the reverse check
  never ran. `#9194` (`jobs`) is the shape of it: 28 lines of `#9193` absent, which here turn out to be
  `ausente no ambiente` — but only a look at the base tells those apart.
- A missing line marked `já na base` without searching the base.
- Counting an approval given to an older commit.
- The anchor's `.reviews/` verdict treated as your approval: `aguardando_ancora` turning into `aprovar`
  with no `APPROVED` on GitHub.
- `#9231` × `#9230` (47%) given the shortcut because the titles match.
