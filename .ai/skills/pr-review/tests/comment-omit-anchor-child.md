# Scenario — `--comment` omits pending on anchor-identical child

**Origin:** [PERSONAL-Vieira#28](https://github.com/RafaelHDSV/PERSONAL-Vieira/issues/28) (19/11/2026). Depends on anchor↔child `%` from [#27](https://github.com/RafaelHDSV/PERSONAL-Vieira/issues/27).

## Case A — identical child, pending omitted

> Setup: `#9199` anchor reviewed with `--comment` (pending on anchor). `#9201` child · 100% vs anchor · empty delta surface.
>
> `revisar PR AGX-Software/core#9201 --comment`

- [ ] `--check-pending` runs; no delete of existing drafts.
- [ ] `.reviews/` for `#9201` written/updated with **Pending review:** `omitido — igual à âncora #9199; comentar na âncora`.
- [ ] `post-pending-review.mjs` is **not** called with a full `findings[]` (no new `reviewId` on `#9201`).
- [ ] Chat names `#9199` and says pending was omitted; batch `Skip?` uses `pending_omitido_ancora #9199` when applicable.

## Case B — child with delta findings

> Setup: `#9203` · ≥ 90% vs anchor but `não portado` or orphan RC on delta surface.
>
> `revisar PR AGX-Software/core#9203 --comment`

- [ ] Pending **is** published with **only** the child's new findings — no RC **Texto para colar** copied from `#9199`.
- [ ] Artifact **Pending review** shows `reviewId`, not `omitido`.

## Case C — structural omit in script

> `achados.json` contains `{ "omitPending": true, "omitReason": "anchor_child_identical", "anchorPr": 9199 }`

- [ ] Script returns `{ ok: true, omitted: true, … }` and performs **no** POST.

## Case D — below 90% vs anchor

> Child at 74% vs anchor (full analysis path)

- [ ] Normal `--comment` publish when findings exist; omit gate does **not** fire on coverage alone.

## Failure this scenario catches

- Full pending on `#9201` with the same inline comments as the anchor — author must delete dozens of comments.
- Empty POST or body-only pending when the gate should omit entirely.
- Omitting pending on a divergent child that had delta RCs.
- Confusing `pending_omitido_ancora` with `skipped_same_head`.