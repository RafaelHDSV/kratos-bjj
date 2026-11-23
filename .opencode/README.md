# opencode hub — workspace `repos/`

Central **rules**, **skills**, and **references** for the multi-repo workspace.

> **Generated folder — do not edit `.opencode/` by hand.**
>
> The single source is the **`.ai/`** hub: skills in `.ai/skills/`, rules in `.ai/rules/`, this file in `.ai/targets/opencode/README.md`. Run `vieira ai build` to regenerate `.claude/`, `.cursor/`, and `.opencode/`; `vieira ai build --check` flags manual edits. How to add a skill or rule: [`.ai/README.md`](../.ai/README.md).
>
> This folder currently mirrors the Cursor format (`.mdc` rules with `alwaysApply`/`globs`, `skills/wikis/`, `web_fetch`) because that is what it always carried. Emitting opencode-native conventions (`AGENTS.md`, `command/`, `agent/`) is separate work — see the note in `.ai/README.md`.

## Language policy

| Layer | Language |
|-------|----------|
| Hub instructions (rules, skills, README) | **English** (lower token cost) |
| Generated artifacts (daily, LinkedIn, `.issues/`, `.reviews/`, Vieira epics) | **pt-BR** unless specified |
| Board issue titles and daily few-shots in references | **pt-BR** (canonical board text) |

## Rules vs skills

| | **Rules** (`.mdc`) | **Skills** (`SKILL.md`) |
|---|-------------------|-------------------------|
| **When they apply** | Always (`alwaysApply`) or when working on scoped files (`globs`) | On demand — user request or `description` discovery |
| **Role** | Policies, constraints, stack patterns | Playbooks with defined deliverable (artifact or formatted text) |
| **Examples** | git, secrets, style, workflow in `.issues/` | daily, LinkedIn, PR review, Vieira epic |

## Structure

```
.opencode/
├── README.md                 # this file
├── rules/*.mdc               # fixed-scope rules (always-on or globs)
├── skills/*/SKILL.md         # discoverable hub skills
├── references/               # long docs referenced by skills
└── rafael-vieira-profile.md   # full profile (skill rafael-profile points here)
```

## Rules (`rules/*.mdc`) — fixed scope

| Rule | alwaysApply | Globs | Role |
|------|-------------|-------|------|
| `ai-context.mdc` | yes | — | Read `docs/context.md` + owner docs; update them when code changes |
| `security-secrets.mdc` | yes | — | Never commit `.env`/tokens |
| `git-github.mdc` | yes | — | Commits/PR only on request; use `gh`; no AI attribution in commits/PRs |
| `pr-review-readonly.mdc` | yes | — | PR review → `.reviews/` only; no GitHub approve/comment |
| `new-task-readonly.mdc` | yes | — | `new-task` is analysis-only; never assignee, comment, or board status on GitHub |
| `vieira-ai-hub.mdc` | yes | — | Edit `.ai/` only; `.cursor`/`.claude`/`.opencode` are overwritten by `vieira ai build` |
| `writing-style-rafael.mdc` | no | — | pt-BR/EN voice (README, docs, LinkedIn, daily, `.issues/`) |
| `ai-development-workflow.mdc` | no | `current-task.md`, `.issues/**` | Gate: proposal before coding |
| `stack-vieira-front.mdc` | no | `templates/front/**`, `frontend/**` | Vieira front patterns |
| `stack-vieira-fullstack.mdc` | no | `templates/full-*/**`, `backend/**`, `frontend/**` | Vieira monorepo patterns |
| `daily-standup.mdc` | no | — | Full-team daily output when user asks daily/standup |

### GitHub overrides (not interchangeable)

| Intent | Example phrases | Effect |
|--------|-----------------|--------|
| Allow local git / remote write | `commit this`, `push`, `you may push`, `ignore git-github` | Lifts `git-github` primary lock for that action |
| Publish PR review on GitHub | `approve this PR`, `comment on the PR`, `ignore security locks` | Lifts `pr-review-readonly` (still needs explicit action) |
| Vague approval | `LGTM`, `go ahead`, `implement the plan` | Does **not** unlock commit, push, or GitHub review publish |

**User Rules tip:** prefer a short pointer to `.opencode/rules/git-github.mdc` instead of duplicating the full git/PR text in Cursor Settings.

## Discoverable skills (`skills/`)

| Skill | Trigger |
|-------|---------|
| `daily-standup` | Daily, standup, published board result (rule `daily-standup.mdc` reinforces full-team output) |
| `linkedin-posts` | LinkedIn post (course/certificate/launch) or `/linkedin-posts inbox` → drafts from Project Vieira Status Publicação into `.linkedin-posts/` (GitHub read-only) |
| `readme` | README new or in the house pattern, README.en.md, README screens |
| `spec-cards` | Spec card AGX, personal (repo / Vieira epic), or inbox (Project Vieira Ideia → Especificação) |
| `pr-review` | Review PR → `.reviews/` (read-only) |
| `ticket-triage` | Triagem de ticket/issue → recomendação de responsável |
| `card-estimate` | Card → estimativa de prazo (dias úteis até Hml Sup (Em Hml), ancorada em cards análogos); `--comment` posta o comentário no card |
| `rafael-profile` | Prioritization, scope, tone calibration (see `rafael-vieira-profile.md`) |
| `branding` | Brand strategy, naming, voice, `docs/BRAND.html`; greenfield or evolve; **delegates logos to `logo`** |
| `logo` | Authored SVG marks, favicon, lockup; consolidates logo-generator + logo-creator patterns; callable alone or from branding |
| `frontend-design` | Local UI polish / Tailwind / shadcn / `docs/DESIGN.md` |
| `ui-audit` | Strict UI/UX audit before shipping: Chrome light/dark × 1440/390, measured + seen → `.reviews/…-ui-audit.md`. Read-only |
| `md-to-wiki` | Wiki, publish specs, MkDocs, Mermaid (format playbooks in `skills/wikis/references/`). Invoke name is `md-to-wiki` per `SKILL.md` frontmatter; the directory is still `skills/wikis/` |
| `commit` | User asks for commit / commit message |
| `cherry-pick-env-prs` | Port merged main PRs into environment branches (`git cherry-pick -m 1`), draft PRs, divergence analysis |
| `engagement-meeting` | AGX Órion engagement alignment meeting notes → Discord-ready pt-BR report in `.docs/` |
| `intern-project-presentation` | Intern final-project presentation: GitHub URL → meeting roteiro in `.docs/`; anotações pós-reunião → texto para o gestor |
| `agx-oracle` | Any AGX question: business rule, how an area works, **where do I touch** (config vs code, repos, paths), process (card, SLA, deploy), who works on an area. Reads wiki, feat-map, clones, board, profiles; read-only |
| `feat-map-consult` | Company knowledge (`FEAT` / `REPO` / `CONV` / `ADR` / `LESSON`) from `agx-feat-map-guides` — read-only, pack-first, `UNCERTAIN` over invention |
| `ship-gate` | Quality gate before a commit the user already asked for → `passed` / `fixed` / `blocked`. **Never** grants permission — `git-github.mdc` does |
| `spec-verify` | After code "looks done", verify the implementation against its spec in a fresh-context subagent (no implementation history): criterion × status × evidence → `.reviews/…-spec-verify.md`. Read-only; the verdict is not commit permission |

> **Provenance.** A skill adapted from someone else's work carries a `> **Source:**` line under its H1 and a row in `ATTRIBUTION.md`, recording what was taken **and what was dropped**. Original work carries no line. Names are generic when the capability is generic (`ship-gate`, `commit`) and qualified only when the skill really is context-bound (`agx-oracle`, `feat-map-consult`).

### Branding / UI ownership

| Skill | Owns | Does not own |
|-------|------|--------------|
| `branding` | Brand strategy, naming, voice, `docs/BRAND.html`; delegates SVG logos to `logo` | CSS/shadcn implementation (`frontend-design`); logo SVG pipeline (`logo`) |
| `logo` | SVG marks, favicon, lockup, verifier; logo-generator/logo-creator patterns | Full brand guide (`branding`); UI tokens (`frontend-design`) |
| `frontend-design` | Local aesthetic direction, anti-generic UI, shadcn customization, `docs/DESIGN.md` | Brand strategy (`branding`), marks (`logo`), the pre-ship audit (`ui-audit`) |
| `ui-audit` | The pre-ship audit: findings report in `.reviews/` with screenshots and measurements | Any code change — fixes go to `frontend-design` |

**`cavecrew` subagents.** `cavecrew-investigator`, `cavecrew-builder` and `cavecrew-reviewer` live in `.claude/agents/` — a single set serving both tools, since Cursor scans that folder natively (subagents since v2.4). Do **not** duplicate them into `.cursor/agents/`: it is not scanned. Each agent file is self-contained (it carries its own output contract); the caveman pack that used to route to them was removed on 19/11/2026. Cursor ignores the `tools:` field (subagents inherit the parent's tools) and only honors `readonly: true`, present on `investigator` and `reviewer`; `builder` must edit, so its git ban rests on the prompt alone.

## Quick flows

```
Daily AGX           -> daily-standup (+ references/daily-standup-*)
Review PR           -> pr-review
Ticket triagem      -> ticket-triage
Estimativa de card  -> card-estimate
Spec card AGX/personal/inbox -> spec-cards + mode (+ Brief, or inbox queue)
Code + proposal     -> ai-development-workflow (rule; globs .issues/)
Branding / BRAND.html -> branding
Logo / marca / favicon -> logo
Local UI / DESIGN   -> frontend-design
Auditar a UI        -> ui-audit (.reviews/, só leitura)
Validar a spec      -> spec-verify (subagent fresco; .reviews/, só leitura)
Spec wiki           -> md-to-wiki (dir: skills/wikis/)
Commit              -> ask commit (commit -> ship-gate -> git-github rule)
README no padrão    -> readme (README.md + README.en.md, telas pelo script)
LinkedIn post       -> linkedin-posts (.linkedin-posts/; inbox = Publicação, só leitura)
Calibrate profile   -> rafael-profile
Pergunta sobre AGX  -> agx-oracle (regra, como funciona, onde mexer, processo, pessoas)
Antes de commitar   -> ship-gate
```

## References (`references/`)

| File | Used by |
|------|---------|
| `daily-standup-issues.md` | AGX board issue table |
| `daily-standup-patterns.md` | Historical patterns post-board (English metadata) |
| `daily-standup-examples.md` | Full published examples (pt-BR fences) |

After publishing a daily on the board: update **references**, do not bloat the `daily-standup` skill.

**Daily pitfalls (26/06):** never output a single-person block — always date + every person from the draft, one blank line between people, paste-ready markdown only. Canonical shape: skill `daily-standup` § Canonical full example (26/06).

## Maintenance

- Hub instructions: English UTF-8; generated artifacts: pt-BR when applicable.
- New on-demand flow → **skill**; new policy or glob → **rule**.
- New Vieira project: fill `docs/context.md`.
- Do not duplicate hub in subprojects — this root workspace hub is enough.
- After template changes: sync to the active hub `.opencode/` at the Vieira repo root.

CLI docs: `docs/contexto.md` (Cursor IDE section).
