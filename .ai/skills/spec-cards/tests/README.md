# Pressure scenarios — `spec-cards`

Real failures turned into scenarios. Run them by hand when the skill changes and check against the
**Expected** block. Context and rationale: [`../../pr-review/tests/README.md`](../../pr-review/tests/README.md).

| File | Lock it exercises | Origin |
|------|-------------------|--------|
| [`no-spec-with-open-decisions.md`](no-spec-with-open-decisions.md) | `AskUserQuestion` before writing; the file is the deliverable, never chat | User feedback (18/09/2026), after the skill text said "Delivery (chat only)" while practice wrote to `.specs/board/` |
| [`inbox-github-write-and-invariants.md`](inbox-github-write-and-invariants.md) | inbox may edit issue title/body/labels; Status stays Especificação; invariants still hold | PERSONAL-Vieira#25 (16/11/2026) |

They do not ship to the generated folders (`skills/*/tests/**` in the `exclude` of `ai-hub.json`).
