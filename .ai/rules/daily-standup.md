---
description: >-
  When the user asks for daily, standup, or formatação da daily AGX, follow the
  skill daily-standup completely — read all three reference files, output every
  person from the draft, blank line between people, board-ready markdown only.
alwaysApply: false
emit: [cursor, opencode]
---

# Daily AGX

Triggers: _daily_, _standup_, _formata a daily_, published board result to update references.

**Skill:** `.claude/skills/daily-standup/SKILL.md` — follow it **completely**.

**Before output:** read `.claude/references/daily-standup-issues.md`, `daily-standup-patterns.md`, and `daily-standup-examples.md`.

## Hard rules live in the skill

The 8 hard rules and the pre-output checklist live **once**, in the skill's `SKILL.md`. They are
deliberately **not** duplicated here.

Reason, from the 08/09/2026 audit: the same list existed in three places with three different
contents — 6 steps in the skill, 8 rules here, and 5 in `CLAUDE.md` § 2.5. Rules 6 (Discord ≤2000),
7 (density balance) and 8 (card lookup) never reached the third copy, and those three came from a
real error in a published daily. A duplicated list is a list that goes stale.

If a new hard rule comes out of a published daily, it goes in the skill — not here.

## Write-back

Published board result updates `.ai/references/` — **never** the derived copy under `.claude/`,
`.cursor/` or `.opencode/`, which the next `vieira ai build` overwrites. Run the build after the
write. Never bloat the skill body with examples: those belong in the reference files.
