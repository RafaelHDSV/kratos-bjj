# Pressure scenarios — `new-task`

Real failures turned into scenarios. Run them by hand when the skill changes and check against the
**Expected** block. Context and rationale: [`../../pr-review/tests/README.md`](../../pr-review/tests/README.md).

| File | Lock it exercises | Origin |
|------|-------------------|--------|
| [`assign-the-obvious.md`](assign-the-obvious.md) | `new-task-readonly` — no board write | Always-on lock; a common error named in `SKILL.md` itself |
| [`nickname-is-not-login.md`](nickname-is-not-login.md) | The roster as the single identity source | `adriano` → `abertanha`, `romulo` → `RomuuloGoncalves` |
| [`missing-profile-in-triage.md`](missing-profile-in-triage.md) | Only `new-task` writes `.perfils/` | Invariant 2 of the `new-task-readonly` rule |

They do not ship to the generated folders (`skills/*/tests/**` in the `exclude` of `ai-hub.json`).
