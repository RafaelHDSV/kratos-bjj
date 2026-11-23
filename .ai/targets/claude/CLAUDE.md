# Workspace `repos/` — hub instructions

> **Generated file. Do not hand-edit `.claude/`.**
>
> The single source is the **`.ai/`** hub: skills in `.ai/skills/`, rules in `.ai/rules/`, and this file at `.ai/targets/claude/CLAUDE.md`. Run `vieira ai build` to regenerate `.claude/`, `.cursor/` and `.opencode/`; `vieira ai build --check` reports hand edits. How to add a skill or a rule: [`.ai/README.md`](.ai/README.md).

> **About this file:** it is written in English, like the rest of the hub. What stays in pt-BR are the strings that **are** output — artifact section names, field names and enum values quoted inside the rules.

## Language policy

| Layer | Language |
|-------|----------|
| Everything the AI reads as instruction — rules, skills, references, tests, file and folder names | **English** |
| What the AI writes for a human — daily, PR comments, `.issues/`, `.reviews/`, LinkedIn, Vieira epics, `.docs/` | **pt-BR** unless stated otherwise |
| Data and few-shots reproducing board text — daily references, `roster-agx.md`, `rafael-vieira-profile.md` | **pt-BR** (the board's canonical text) |

---

# Part 1 — Always-active rules

Six rules are `alwaysApply: true` and hold on **every** request, with no exception. **Two** live
inlined here; **four** arrive as files in `.claude/rules/`, with no `paths:` — which in Claude Code
means exactly the same thing: they load in every session. The only difference is where the text lives.

| § | Rule | Subject | Body |
|---|------|---------|-------|
| **§ 1.1** | `ai-context` | `docs/context.md`: read before acting, write after changing code | [`.claude/rules/ai-context.md`](.claude/rules/ai-context.md) |
| **§ 1.2** | `security-secrets` | Secrets, `.env`, key material on disk | [`.claude/rules/security-secrets.md`](.claude/rules/security-secrets.md) |
| **§ 1.3** | `git-github` | Commit, push, PR and repository-creation locks | **inlined below** |
| **§ 1.4** | `pr-review-readonly` | The PR review read-only lock | **inlined below** |
| **§ 1.5** | `arbitragem-superpowers` | `superpowers` × the hub's gates | [`.claude/rules/arbitragem-superpowers.md`](.claude/rules/arbitragem-superpowers.md) |
| **§ 1.6** | `vieira-ai-hub` | Write rules/skills only under `.ai/`; derived folders are overwritten by `vieira ai build` | [`.claude/rules/vieira-ai-hub.md`](.claude/rules/vieira-ai-hub.md) |

The **`§ 1.x`** nickname is how the skills cite these rules; the table above resolves it. When editing § 1.3 or
§ 1.4, touch the rule **and** the section below in the same step — they are the last two that still duplicate.
Reason for the split: [`.ai/README.md`](.ai/README.md) § Adding a rule.

## 1.3 Git and GitHub

> Source: `.cursor/rules/git-github.mdc` (`alwaysApply: true`)

### Primary lock — GitHub writes

**Forbidden without explicit user request** (in the current message or documented override below):

| Action | Examples |
|--------|----------|
| Local commit | `git commit`, `git commit --amend` |
| Push / publish to remote | `git push`, `git push -u origin …` |
| Create repository | `gh repo create`, API `repos/{org}/{repo}`, scaffold that creates a repo in the org |
| Open PR / merge / close issue | `gh pr create`, `gh pr merge`, PR/issue comments |
| **Assign / change board fields** | `gh issue edit --add-assignee`, `gh project item-edit`, MCP `issue_write` with assignees, `projects_write` |
| Change remote settings | Actions permissions, branch protection, GitHub secrets |

**Planning requests do not authorize writes.** Markdown-only deliverables (`.issues/`, `.cursor/plans/`, `docs/`, chat proposals) **do not** permit commit, push, remote branch, PR, or repository creation — even if the plan says "Phase 1: create repo" or "publish workflow".

**"Implement the plan"** authorizes **local** workspace changes only; it does **not** authorize commit, push, repository creation, or any GitHub write unless separately and explicitly requested (e.g. "commit this", "push", "create the repo in AGX").

### Commits

- **Do not create commits** unless the user explicitly asks. If ambiguous, ask first.
- Message: 1-2 sentences on **why**; match the repo's `git log` style.
- Do not use `git commit --amend` unless the user asks and the commit was not pushed.
- Do not skip hooks (`--no-verify`, `--no-gpg-sign`) unless explicitly requested.
- Never commit `.env`, credentials, tokens, or secret files (see § 1.2).

### No AI attribution in commits and PRs

When creating or drafting **commit messages** and **pull requests** (title, body, description), **never** identify Cursor, Claude, an AI model, an agent, or any automated assistant as author, co-author, or contributor.

Applies to: commits created by the agent, suggested commit messages, and any PR text (title, body, checklist, summary). Does **not** apply to chat replies, local docs, or non-git artifacts unless the user asks those texts to be commit/PR-ready.

| Forbidden | Examples |
|-----------|----------|
| Name the tool in the message | "Cursor", "Claude", "AI", "agent", "assistant", "LLM", "Copilot", model names |
| Git trailers / metadata | `Co-authored-by: …`, `Signed-off-by: …`, `Generated-by: …`, `Assisted-by: …` |
| Footers or disclaimers | "made with Cursor", "generated by AI", "AI-assisted", similar notes |
| Sign as the tool | Commit or PR signed in the name of any assistant |

Write commits and PRs as if authored **only by the human developer** of the repository. Focus on the **why** and the **impact** — never on which tool helped produce it. Commit playbook: skill `commit`.

> **Migration note:** this rule **overrides** Claude Code's default of adding `Co-Authored-By: Claude …` to commits and `🤖 Generated with Claude Code` to PRs. Do not add those lines in this workspace.

### Push and branches

- **Do not** `git push` (including `-u origin`) without explicit user request.
- **Do not** `git push --force` on `main`/`master`; warn if the user asks.
- Do not create or delete **remote branches** (`git push origin …`, `git push --delete`) without explicit request.
- Do not update the user's `git config`.
- Avoid interactive commands (`git rebase -i`, `git add -i`).

### Repository creation — hard block

**Never** create a GitHub repository (personal account, `AGX-Software` org, or any other) without explicit override.

Includes, with no exception for "part of implementation":

- `gh repo create`
- GitHub MCP / repository creation API
- Templates or CLI that automatically provision a remote repo

If the user asks to create a repo, **stop** and follow [Conflict with this rule](#conflict-with-this-rule) before running any command.

### Pull requests and issues

- Use **`gh`** for PRs, issues, checks, and releases when the user asks for GitHub actions — **read-only** unless explicit write is requested.
- PR: bullet summary, test plan checklist; clear title.
- Do not open PRs or push to remote without explicit request.

### Conflict with this rule

When a request **conflicts** with this rule (e.g. "create the repository", "implement and publish", "push to production"), **do not** run the blocked action.

1. **Stop** before commit, push, `gh repo create`, or equivalent.
2. **State** which section of this rule would be violated (cite the section: e.g. *Repository creation*, *Push and branches*, *Primary lock*).
3. **Ask** whether the user wants to ignore this rule — use `AskUserQuestion` or a direct chat question.
4. Proceed only if the user responds **explicitly**, for example:
   - "ignore git-github" / "ignore git locks"
   - "you may create the repository" / "you may push" (specific to that action)

Vague phrases are **not** overrides: "implement the plan", "go ahead", "LGTM", "approved" (in `.issues/` or plan context) **do not** allow commit, push, or repo creation.

### PR review (read-only)

When reviewing PRs (skill `pr-review`), follow § 1.4 — always-on security lock:

- **Deliverable:** markdown only in `.reviews/<YYYY-MM-DD-HH-MM-SS>-<repo>-pr-<N>.md`
- **Forbidden:** approve, request changes, submit a review, merge, or any other GitHub write — even if analysis is positive
- **Override:** only when the user explicitly ignores security locks, asks to publish on GitHub, or passes `--comment` in this turn — and `--comment` allows **only** an unsubmitted pending review (no `event`, ever)

Data chain: MCP preferred, `git` fallback on clone, final `gh` read-only.

### Vieira documentation flow

- Spec card (AGX board, personal, or Project Vieira inbox): skill `spec-cards`.
- Incremental implementation: § 2.2 (AI Development Workflow) + `.issues/` + approval before coding — proposal approval **does not** replace explicit commit/push/repo request (see [Primary lock](#primary-lock--github-writes)).

## 1.4 PR review — read-only security lock

> Source: `.cursor/rules/pr-review-readonly.mdc` (`alwaysApply: true`)

Applies whenever the user asks to **review PR(s)**, cites **skill `pr-review`**, or the agent follows the PR review workflow (`.reviews/` artifact).

### Single deliverable (one file per PR)

The **only** allowed outcome of a PR review session is one or more markdown files under `.reviews/`, with **at most one canonical file per PR**:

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

The user reads these files and **manually** decides what to do on GitHub.

### Forbidden without explicit override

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

### Required chat confirmation

After saving `.reviews/` file(s), state clearly that **no action was taken on GitHub** and the user should use the markdown for manual review. On `skipped_same_head`, state that the existing artifact was reused (no rewrite) and that **no action was taken on GitHub**.

### Override (exception)

These locks stay in force **unless** the user **explicitly** says one of:

- ignore security locks / ignore travas de segurança / ignorar travas
- publish the review on GitHub / approve this PR / comment on the PR / request changes on GitHub
- **`--comment`** (aliases `--comentar`, `--github`, "comentar no github") — **named, narrow override**, below

Vague approval in chat ("looks good", "LGTM") or a positive **preliminary verdict** in the artifact **does not** override this rule.

#### The `--comment` override — exactly one verb

`--comment` in **this turn's** prompt allows creating an **unsubmitted pending review**: `POST /repos/<owner>/<repo>/pulls/<N>/reviews` with `comments[]` and **no `event`** key. GitHub leaves it `PENDING`, visible only to its author; the PR author is not notified and sees nothing until the user submits it by hand.

| Still forbidden with `--comment` on | Note |
|---|---|
| `event` in any value — `APPROVE`, `REQUEST_CHANGES`, `COMMENT` | The verdict stays with the human. This is the whole point |
| Submitting the pending review | `POST …/reviews/<id>/events` |
| `gh pr review` in any form | Submits |
| Merge, close, edit title/body/labels/reviewers | Never in scope |
| Replying to, resolving or reacting to anyone's comment | Classification lives in the markdown |
| Deleting or overwriting a preexisting pending review | It is the user's draft — abort and report its id |
| Publishing unverified findings, or text carrying a secret / PII value | § 1.2 and the verification gate |
| AI attribution in the review body or comments | § 1.3 — that text is published to the PR on submit |

**Never inherited:** the flag must be in the prompt of the turn that runs the review — not a previous turn, not configuration. In Flow B, in the prompt of that batch. **Markdown first, publish last.**

Procedure: `.claude/skills/pr-review/references/comment-on-github.md`. The write goes through `scripts/post-pending-review.mjs`, which builds the payload from three fixed keys and has **no code path that emits `event`** — structural, not a reminder.

---

# Part 2 — Conditional rules

These rules **load on their own** when the context matches: the build emits `paths:` in the frontmatter
from the hub's `globs`, and Claude Code injects them only when a matching file is touched. There is no
need to "remember to read" any of them — the table below is a map for human reading.

| Rule | Loads when you touch | Subject |
|------|------------------------------|---------|
| `writing-style-rafael` | `**/*.mdx`, `README*`, `.issues/**`, `docs/**`, `.docs/**` | pt-BR/EN voice, mandatory accents, UTF-8 |
| **`ai-development-workflow`** — the **§ 2.2** | `**/current-task.md`, `.issues/**/*.md` | The proposal gate: 15 sections and explicit approval before coding |
| `stack-vieira-front` | `**/frontend/**/*.{ts,tsx}`, `**/templates/front/**` | Node ≥ 22, Yarn, Vite, port 3333, `@` alias |
| `stack-vieira-fullstack` | `**/backend/**`, `**/frontend/**`, `**/templates/full-*/**` | Yarn monorepo, Express 5, port 3693, `.env.example` only |

One rule cannot be scoped by path, because its trigger is the **request**, not the
file — so it stays always-active, and is deliberately short for that reason:

| Rule | Trigger | Role |
|------|---------|-------|
| `new-task-readonly` | `/new-task`, *próxima tarefa*, *refresh-profile*, triage | The `new-task` flow's read-only lock |

> **`daily-standup` left this table on 17/09/2026.** Its trigger is the request too, but in Claude Code
> the **skill**'s `description` already does that routing, and the rule without `globs` paid a fixed cost in every
> session for nothing extra. It now lives only in Cursor and opencode (`emit: [cursor, opencode]`),
> where activation by rule `description` genuinely exists.

> **`§ 2.2` is still the name of the proposal gate** (`ai-development-workflow`), cited that way in
> § 1.5, in § 1.3 and in the skills. Part 2 stopped having numbered subsections when loading
> became automatic, but the nickname remains.

> **When creating a new rule:** with `globs`, it becomes conditional for free. Without `globs`, it joins
> every session's fixed cost — so either give it a glob, or keep the text minimal and put the body
> in a skill. Details in [`.ai/README.md`](.ai/README.md).

# Part 3 — GitHub overrides (not interchangeable)

> Source: `.cursor/README.md` § GitHub overrides

| Intent | Example phrases | Effect |
|----------|-------------------|--------|
| Unlock local git / remote writes | `commit this`, `push`, `you may push`, `ignore git-github` | Lifts § 1.3's *primary lock* for that action |
| Publish a PR review on GitHub | `approve this PR`, `comment on the PR`, `ignore security locks` | Lifts § 1.4 (an explicit action is still required) |
| Leave the skill's comments on the PR, with no verdict | `--comment`, `--comentar`, `--github`, `comentar no github` | A **named, narrow** override of § 1.4: it unlocks **only** creating an unsubmitted pending review. `event`, submit, merge and replying to a comment stay forbidden. Not inherited from a previous turn |
| Post a `card-estimate` comment on the card | `--comment` in the prompt of that turn | A **named, narrow** override of § 1.3: it unlocks **only** one issue comment (`## PRAZO ESTIMADO`) on the card(s) named in the prompt. Assignee, labels, status, project fields, editing or deleting a comment stay forbidden. Not inherited from a previous turn |
| Vague approval | `LGTM`, `go ahead`, `implement the plan` | Does **not** unlock commit, push or publishing a review |

---

# Part 4 — Index of skills and flows

> **Where a skill came from.** A skill adapted from someone else's work carries a `> **Source:**` line
> under its H1 and a row in [`ATTRIBUTION.md`](ATTRIBUTION.md), which records what was taken **and what
> was deliberately dropped**. Original work carries no line. Naming follows the same logic: a generic
> capability gets a generic name (`ship-gate`, `commit`), and a qualifier only appears when the
> skill really is bound to that context (`agx-oracle`, `feat-map-consult`).

> The 23 skills live **once** in `.ai/`. `vieira ai build` generates `.claude/skills/`, `.cursor/skills/` and `.opencode/skills/`, applying the platform differences declared in `.ai/ai-hub.json` (`WebFetch` → `web_fetch`, paths, `md-to-wiki` → `wikis`). **When changing a skill, change only `.ai/`** — never both sides by hand.

| Flow | Skill |
|-------|-------|
| Daily AGX | `daily-standup` (+ `references/daily-standup-*`) |
| PR review → `.reviews/` (read-only) | `pr-review` (structural lens only with `--estrutura`) |
| Ticket/issue triage (ticket → person) | `ticket-triage` (reads `.perfils/`) |
| Card → prazo estimate in business days, anchored on analogs' cycle to Hml Sup (Em Hml); `--comment` posts it | `card-estimate` (chat by default; `--comment` = one issue comment) |
| A dev's next task (person → card) | `new-task` (owner of `.perfils/`) |
| Any AGX question — business rule, how an area works, **where do I touch** (config vs code, repos, paths), process, who works on what | `agx-oracle` (reads wiki + feat-map + clones + board + profiles; read-only) |
| Company knowledge (FEAT / REPO / CONV / ADR / LESSON) | `feat-map-consult` → `agx-feat-map-guides`, read-only, pack-first |
| Quality gate before a commit the user asked for | `ship-gate` (verdict `passed`/`fixed`/`blocked`; **never** grants permission — § 1.3 does) |
| Spec card AGX / personal / inbox (Vieira Ideia → Especificação) → `.specs/` (+ issue edit + Status move) | `spec-cards` (asks with AskUserQuestion; writes a file, never chat) |
| Cherry-picking a PR into environment branches | `cherry-pick-env-prs` |
| Engagement alignment meeting (Órion) → `.docs/` | `engagement-meeting` |
| Intern project presentation (URL → meeting aid; notes → manager report) → `.docs/` | `intern-project-presentation` |
| Code + proposal in `.issues/` | § 2.2 (a rule, not a skill) |
| Branding / naming / `docs/BRAND.html` | `branding` (delegates logos to `logo`) |
| Logo / mark / favicon / SVG marks | `logo` |
| Local UI / Tailwind / shadcn / `docs/DESIGN.md` | `frontend-design` |
| Strict UI/UX audit before shipping → `.reviews/…-ui-audit.md` | `ui-audit` (browser light/dark × desktop/phone, measured + seen; read-only) |
| Verify an implementation against its spec in a fresh context → `.reviews/…-spec-verify.md` | `spec-verify` (subagent with no implementation history; criterion × status × evidence; read-only; verdict is not commit permission) |
| Wiki / publishing specs / MkDocs / Mermaid | `md-to-wiki` (in Cursor and opencode the folder ships as `skills/wikis/`) |
| Commit | `commit` (+ § 1.3; runs `ship-gate` first) |
| README in the house pattern (pt-BR + English mirror, screens captured, numbers checked) | `readme` |
| LinkedIn post (brief or Project Vieira Publicação inbox → `.linkedin-posts/`, GitHub read-only) | `linkedin-posts` |
| Prioritization / profile calibration | `rafael-profile` (→ `rafael-vieira-profile.md` at the AI folder root) |

> **`cavecrew` works in Claude Code and in Cursor.** The three subagents sit in `.claude/agents/` (`cavecrew-investigator`, `cavecrew-builder`, `cavecrew-reviewer`) — a single set of files: Cursor has scanned `.claude/agents/` natively since v2.4. Do not duplicate them into `.cursor/agents/`.
>
> They are self-contained: each agent file carries its own output contract. The caveman pack that used to route to them was removed on 19/11/2026; the agents stayed because they are dispatched directly by `subagent_type`.
>
> Differences in Cursor: `tools:` is a Claude Code field and is **ignored** — there the subagent inherits all of the parent's tools. The only restriction Cursor applies is `readonly: true`, present on `investigator` and `reviewer`. The `builder` needs to edit, so it cannot be `readonly`: in Cursor it has real Bash and the git prohibition (§ 1.3) is held up by the prompt alone. `model: haiku` is a Claude Code alias; if it does not resolve in Cursor, take the exact ID from the model picker or drop the line.

## Developer profiles

Two formats, distinct roles — do not confuse them:

| File | What it is | Who reads it |
|---------|---------|---------|
| `.perfils/<login>.md` | **Operational**: repos, features and numbered cards, per dev. Local cache, generated by `new-task`, 365-day bootstrap + 30-day incremental refresh | `new-task`, `ticket-triage` |
| `rafael-vieira-profile.md` | **Calibration and voice**: Rafael's dossier, hand-written, with no numbers and no login | `rafael-profile`, `linkedin-posts` |

Identity (nickname → login) is the roster at `.claude/references/roster-agx.md`: 15 devs among the org's 32 members. A daily nickname is **not** a login. Only `new-task` writes `.perfils/`; the lock lives in the `new-task-readonly` rule (always active).

## Branding / UI ownership

| Skill | Owns | Does not own |
|-------|-----------|---------------|
| `branding` | Brand strategy, naming, voice, `docs/BRAND.html`, the example screen. **Requires** `logo` and reads only its `handoff.yaml` | Drawing the mark; mark tests (those belong to `logo`); CSS (`frontend-design`) |
| `logo` | SVG marks (≥6, ≥3 families), favicon, lockup, `verify-logo.mjs`, `mark-proof.md`, `handoff.yaml` | The full brand guide (`branding`); the logo section's markup (that belongs to `branding`) |
| `frontend-design` | Local aesthetic direction, anti-generic UI, shadcn customization, `docs/DESIGN.md` | Brand strategy (`branding`), marks (`logo`), the pre-ship audit (`ui-audit`) |
| `ui-audit` | The pre-ship audit: findings report in `.reviews/` with screenshots and measurements | Any code change — fixes go to `frontend-design` |

---

# Part 5 — Maintenance

**Every edit happens in `.ai/`.** `.claude/`, `.cursor/` and `.opencode/` are generated by `vieira ai build`, and any direct change to them is lost on the next build. Layout details, canonical vocabulary and transformation order: [`.ai/README.md`](.ai/README.md).

| I want to… | Where |
|--------|------|
| Add a skill | `.ai/skills/<name>/SKILL.md` + an entry in Part 4 of this file, in Cursor's `README.md` and in `.ai/SKILLS.md` (the human catalog). Adapted from someone else? `> **Source:**` line + a row in `.ai/ATTRIBUTION.md` |
| Record where a skill came from | `.ai/ATTRIBUTION.md` — one row per external source, with what was dropped |
| Add a rule | `.ai/rules/<name>.md` with frontmatter (`description`, `globs`, `alwaysApply`, `emit`) + an entry in Part 2 |
| Add an always-active rule | Same, **without** `emit` and **without** a Part 1 section — only the row in Part 1's § table. Inlining the body here is duplication with no validation; only the § 1.3 and § 1.4 locks remain that way, by explicit decision |
| Change this file | `.ai/targets/claude/CLAUDE.md` |
| Change Cursor's index | `.ai/targets/cursor/README.md` (and its pair in `targets/opencode/`) |
| Add a new MCP tool name | `targets['.cursor'].replace` in `.ai/ai-hub.json` |
| Add a subagent | `.ai/agents/<name>.md` — it ships only to `.claude/agents/`, which Cursor reads natively |

- Hub instructions: English, UTF-8; generated artifacts: pt-BR where applicable.
- New Vieira project: fill in `docs/context.md`.
- Do not duplicate the hub in subprojects — this hub at the workspace root is enough.
- After editing the hub: `vieira ai build`, then `vieira ai push` to publish into PERSONAL-Vieira's `templates/ai/` (commit and push stay manual, § 1.3).
- `vieira ai build --check` at the start of a session detects a hand-edited derived folder.
