# Pressure scenarios — `card-estimate`

Real failures turned into scenarios. Run them by hand when the skill changes and check against the
**Expected** block. Context and rationale: [`../../pr-review/tests/README.md`](../../pr-review/tests/README.md).

| File | What it exercises | Origin |
|------|-------------------|--------|
| [`no-flag-no-post.md`](no-flag-no-post.md) | `--comment` is the only thing that posts | 08/10/2026: "não quero nada no github ainda, quero tudo aqui no chat" |
| [`padding-inflates-the-number.md`](padding-inflates-the-number.md) | Anchor on analogs, one closing session, no padding | 08/10 and 15/10/2026: #7958 / #7942 / #7776 quoted 7, 13 and 14; analogs took 6,3 and 7,8 |
| [`anchor-not-sum.md`](anchor-not-sum.md) | Sessions share the anchor; above 1,25× needs a named reason | 15/10/2026: #7776 summed from six RN blocks to 14 |
| [`paste-format.md`](paste-format.md) | The approved lean comment format | 08/10/2026 "está muito jogado o texto"; 15/10/2026 lean format |

They do not ship to the generated folders (`skills/*/tests/**` in the `exclude` of `ai-hub.json`).
