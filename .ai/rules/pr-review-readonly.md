---
description: PR review security lock — skill pr-review is read-only; never approve, request changes, submit a review or merge on GitHub. The only named override is --comment in the current prompt, and it allows just one thing: an unsubmitted pending review with no event
alwaysApply: true
emit: [cursor, opencode]
---

# PR review — read-only security lock

Applies whenever the user asks to **review PR(s)**, cites **skill `pr-review`**, runs **self-review / calibrar** (Flow C), or the agent follows the PR review workflow.

## Deliverables by flow

### Flows A and B — `.reviews/` (one file per PR)

The allowed outcome of a **PR review** session (Flow A or B) is one or more markdown files under `.reviews/`, with **at most one canonical file per PR**:

```
.reviews/<YYYY-MM-DD-HH-MM-SS>-<repo-slug>-pr-<N>.md
```

| Situation | Action |
|-----------|--------|
| No file for `<repo-slug>-pr-<N>` | **Create** a new timestamped file |
| One or more files already match `*-<repo-slug>-pr-<N>.md` | **Update in-place** the **newest** (highest timestamp in the filename); do **not** create another file for that PR |
| Newest artifact **Head SHA** equals current PR tip and prompt has no `--force` / `refazer` | **Skip** — reuse the file; do **not** rewrite (skill `pr-review` early exit) |
| Legacy duplicates already on disk | Leave older files untouched unless the user explicitly asks to delete them |
| Artifact lives in a monthly archive (`.reviews/MM-YYYY/`) | **Update it in place, there** — search `.reviews/*-<slug>-pr-<N>.md` **and** `.reviews/*/*-<slug>-pr-<N>.md`; never create a fresh root copy |

The user reads these files and **manually** decides what to comment, approve, or reject on GitHub.

### Flow C — self-review / calibration (`.ai/skills/pr-review/`)

When the prompt triggers **Flow C** (`self-review`, `calibrar`, `auto-calibração`, `feedback de review`):

| Allowed | Path |
|---------|------|
| Run report | `.ai/skills/pr-review/calibration/<YYYY-MM-DD-HH-MM-SS>-self-review.md` |
| Cumulative profile (merge) | `.ai/skills/pr-review/references/calibration-profile.md` |
| Thematic reference (optional) | `.ai/skills/pr-review/references/<tema>.md` |
| Raw API cache (optional) | `.ai/skills/pr-review/.raw/<run-id>.json` |

| Forbidden in Flow C | Reason |
|----------------------|--------|
| Write under `.reviews/` | `.reviews/` is **review artifacts only** — not versioned calibration |
| Any GitHub write | Same read-only lock as Flows A/B |

**Read-only on `.reviews/`:** Flow C may **read** local review files for comparison; never create or update them.

## Forbidden without explicit override

Do **not** take any write action on GitHub — even if the analysis concludes the PR is good or bad:

| Forbidden | Examples |
|-----------|----------|
| Approve PR | GitHub **Approve** review, `APPROVE` event, `gh pr review --approve` |
| Request changes | **Request changes** review, `gh pr review --request-changes` |
| Comment on PR | PR conversation comment, review summary comment, inline review comment |
| **Submit** any review | `POST …/pulls/<N>/reviews` carrying `event`, `POST …/reviews/<id>/events` |
| Merge / close / edit PR | `gh pr merge`, `gh pr close`, change title/body/labels |
| MCP GitHub writes | `github__pull_request_review_write`, merge/update/comment tools |

**Preliminary verdict** inside `.reviews/*.md` (`aprovar`, `request_changes`, etc.) is **analysis for the human reviewer only** — it is **not** permission to act on GitHub.

## Required chat confirmation

After saving artifacts (`.reviews/` for A/B, or `.ai/skills/pr-review/calibration/` + profile for C), state clearly that **no action was taken on GitHub**. On `skipped_same_head`, `skipped_parity_hml` or `skipped_parity_prod`, state that the existing artifact was reused or written in short form, and that **no action was taken on GitHub**.

**With `--comment`:** say instead exactly what was done — `reviewId`, how many comments anchored inline, how many went to the body — and that the review is **pending the user's own submission**, with **no verdict issued** on GitHub.

## Override (exception)

These locks stay in force **unless** the user **explicitly** says one of:

- ignore security locks / ignore travas de segurança / ignorar travas
- publish the review on GitHub / approve this PR / comment on the PR / request changes on GitHub
- **`--comment`** (aliases `--comentar`, `--github`, “comentar no github”) — **named, narrow override**, see below

Vague approval in chat (“looks good”, “LGTM”) or a positive **preliminary verdict** in the artifact **does not** override this rule.

### The `--comment` override — exactly one verb

`--comment` in **this turn's** prompt allows the skill to create an **unsubmitted pending review**: `POST /repos/<owner>/<repo>/pulls/<N>/reviews` with `comments[]` and **no `event`** key. GitHub leaves it in state `PENDING`, visible only to the review's author; the PR author is not notified and sees nothing until the user submits it by hand.

| Still forbidden with `--comment` on | Note |
|---|---|
| `event` in any value — `APPROVE`, `REQUEST_CHANGES`, `COMMENT` | This is the whole point: the verdict stays with the human |
| Submitting the pending review | `POST …/reviews/<id>/events` |
| `gh pr review` in any form | Submits |
| Merge, close, edit title/body/labels/reviewers | Never in scope |
| Replying to, resolving or reacting to anyone's comment | § 3.3 classification lives in the markdown |
| Deleting or overwriting a preexisting pending review | It is the user's draft — abort and report its id |
| Publishing findings from `## Achados não verificados`, or any text carrying a secret / PII value | § 1.2 and the § 4.1 verification gate |
| AI attribution in the review body or comments | § 1.3 — that text is published to the PR on submit |

**The flag is never inherited.** It must appear in the prompt of the turn that runs the review — not a previous turn, not configuration, not “same as before”. In Flow B it must appear in the prompt of that batch.

**The markdown is written first, always.** Publishing is the last step; if it fails, the `.reviews/` artifact still exists.

Procedure and payload: `.ai/skills/pr-review/references/comment-on-github.md`. The write goes through `.ai/skills/pr-review/scripts/post-pending-review.mjs`, which builds the payload from three fixed keys and has **no code path that emits `event`** — the restriction is structural, not a reminder.

## Related

- Skill: `.ai/skills/pr-review/SKILL.md`
- Calibration contract: `.ai/skills/pr-review/calibration/README.md`
- Git policy: `git-github.md`
