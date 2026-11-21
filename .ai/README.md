# `.ai/` — centralized hub of skills and rules

Single source of truth for the workspace's AI configuration. `.claude/`, `.cursor/` and `.opencode/` are **derived artifacts**: `vieira ai build` generates them from here.

> **Do not hand-edit `.claude/`, `.cursor/` or `.opencode/`.** The next build overwrites them. `vieira ai build --check` reports whoever did.

## Language policy

| Layer | Language |
|-------|----------|
| Everything the AI reads as instruction — rules, skills, references, tests, this README, script comments, file and folder names | **English** |
| What the AI writes for a human — the daily, PR comments, `.reviews/` artifacts, `.issues/`, LinkedIn posts, Vieira epics, `.docs/` reports | **pt-BR** |
| Data and few-shots that reproduce board text — `references/daily-standup-*.md`, `references/roster-agx.md`, `rafael-vieira-profile.md`, generated calibration reports | **pt-BR**, they are the literal output |

Inside an English file, keep in pt-BR the strings that **are** output: artifact section names (`## Achados não verificados`), field names (`Verificado`, `Onde`, `Texto para colar`), enum values (`aprovar`, `não atendida`, `limpo`) and quoted sample text. Translating those breaks the artifact.

## Flow

```
.ai/  (here)
  |  vieira ai build
  v
.claude/   .cursor/   .opencode/
  |  vieira ai push
  v
PERSONAL-Vieira/templates/ai/   ->  git  ->  vieira update --ai  ->  vieira ai  (another machine)
```

## Layout

| Path | Role |
|------|------|
| `ai-hub.json` | Manifest: targets and transformations. Never copied to a target |
| `README.md` | This file. Never copied to a target |
| `ATTRIBUTION.md` | External provenance of skills adapted from someone else's work. Copied to the targets like any other root file |
| `SKILLS.md` | Human-facing catalog of every skill (pt-BR): what it is for, when to ask, what it delivers, its locks. Copied to the targets and to `PERSONAL-Vieira/templates/ai/` like any other root file |
| `rules/*.md` | Rules with full frontmatter (`description`, `globs`, `alwaysApply`, `emit`) |
| `skills/<name>/SKILL.md` | Skills, under the canonical name (`md-to-wiki`, not `wikis`) |
| `agents/*.md` | cavecrew subagents. They go to `.claude/` only — Cursor scans `.claude/agents/` natively |
| `references/*.md` | Daily standup inputs |
| `rafael-vieira-profile.md` | Profile used by skill `rafael-profile` |
| `targets/<ai>/` | **Verbatim** overlay per AI: `claude/CLAUDE.md`, `cursor/README.md`, `opencode/README.md` |

## Canonical vocabulary

The hub writes in the **Claude form**, because transformations run hub → Cursor/opencode:

| In the hub | Becomes in `.cursor`/`.opencode` |
|------------|----------------------------------|
| `WebFetch` | `web_fetch` |
| `AskUserQuestion` | `Question` |
| `` `Toolbox` (tools `mcp__Toolbox__*`) `` | `` `user-Toolbox` `` |
| `` `CLAUDE.md` § 1.3 `` | `` `git-github.mdc` `` |
| `.claude/` (self-reference) | `.cursor/` / `.opencode/` |
| `skills/md-to-wiki/` | `skills/wikis/` |
| `rules/x.md` + frontmatter | `rules/x.mdc` + frontmatter |

`.claude/` is the **self-reference token**: always write `.claude/skills/...` when pointing at the AI folder itself, and the build rewrites it per target. The exception is `.claude/agents/`, which is a real cross-tool path — it sits in `selfPathKeep` and survives intact.

## Reading is relative, writing goes to the hub

The build is **one-way**: `.ai/` → the three folders. Any skill that **updates a hub input** must write to the source, not to the copy it just read.

| Operation | Path to use | Why |
|-----------|-------------|-----|
| **Read** a reference, profile or sub-skill | relative (`../../references/x.md`) | `selfPath` rewrites per target; each AI reads its own copy |
| **Write** back into the hub | literal `.ai/...` | Not a self-reference token: it survives the build and is the source |

Writing to a relative path lands in `.claude/references/` (or `.cursor/`, `.opencode/`), and the next `vieira ai build` **overwrites the file with the hub's old version** — the data is lost with no warning. That is how 34 lines of daily examples nearly evaporated on 08/09/2026.

Flows that write back today:

| Flow | Destination | Status |
|------|-------------|--------|
| `daily-standup` (published board) | `.ai/references/daily-standup-*.md` | literal, correct |
| `pr-review` Flow C (calibration) | `.ai/skills/pr-review/` | literal, correct |
| `new-task` (profile) | `.perfils/` at the workspace root | outside the hub, unaffected |

**Before running `vieira ai build`, run `vieira ai build --check`.** If it reports `references/` as divergent, the derived copy is ahead of the source: promote first (`cp .claude/references/*.md .ai/references/`) and only then build.

## MCPs cited × MCPs configured

The hub documents how to **write** an MCP name (table above), but a name existing in the text does not
mean the server exists on the machine. Inventory checked on 19/11/2026, after the Stitch pack and its
MCP server were removed:

| Namespace | Cited in | Configured | If missing |
|-----------|----------|------------|------------|
| `Toolbox` (GitHub) | `pr-review`, `ticket-triage`, `new-task`, `spec-cards` | yes | `gh` fallback documented in all of them |

**Rule for every skill that cites an MCP:** declare the fallback and instruct it **not to comment on the
absence** of the tool. Without that, the skill burns an attempt and then pollutes the output with a tool
diagnostic instead of delivering the artifact.

MCP configuration lives outside the hub (`~/.claude.json`, `~/.cursor/mcp.json`) and is **not** generated
by `vieira ai build`. An API key never goes literal into those files: use `${VAR}` and define the
variable in the user's environment.

## Consumers outside the build

Tools that depend on the hub but are not generated by it. When changing a skill's contract, check these — the build does not validate them and they break silently:

| Consumer | Depends on | Contract |
|----------|-----------|----------|
| `.tools/pr-review-inbox/` | `skills/pr-review` (Flow B) | Headless runner on the Cursor Agent SDK (`CURSOR_API_KEY`). Writes artifacts to `.reviews/`, **never** publishes to GitHub. Store in `.reviews/logs/sdk-store/` with 7-day pruning |

## Adding a skill

1. Create `.ai/skills/<name>/SKILL.md` with `name` + `description` frontmatter.
2. **Name it after what it does, not where it came from.** A generic capability gets a generic name:
   `ship-gate`, `commit`, `readme` — not the upstream's name, and not a vendor
   prefix. A name only carries a qualifier when the skill genuinely is specific to that context:
   `agx-oracle` and `feat-map-consult` are AGX-bound by their subject, so they say so. A skill that runs
   a repo's tests is not.
3. **If it was adapted from someone else's work**, add the `> **Source:**` line under the H1 and a row in
   [`ATTRIBUTION.md`](ATTRIBUTION.md) — including what you deliberately **dropped**. Original work gets
   no line; adding one everywhere makes the real ones invisible.
4. If it uses an MCP, write the names in the Claude form (`mcp__server__*`) and check that the mapping exists in `ai-hub.json`; if not, add it under `targets['.cursor'].replace`.
5. Close with a **Related skills** table: what to use instead, for the neighbouring intents. With 20+
   skills, the boundary between two of them is only visible from inside the wrong one — and Part 4 of
   `CLAUDE.md` is not what someone already inside a skill is reading.
6. `vieira ai build`.
7. Register it in the index: `targets/claude/CLAUDE.md` (Part 4) and `targets/cursor/README.md` — and give
   it a section in [`SKILLS.md`](SKILLS.md), the human catalog. Same when a skill's contract changes (a
   flag, a deliverable, a lock).

### Pressure scenarios — `skills/<name>/tests/`

A skill with a security lock or a history of a published error carries `tests/*.md`: prompts to run by
hand whenever it changes, with an **Expected** checkbox block and the failure's **origin**. They are not
automated tests — they are the RED written down, so the next edit does not reintroduce what already
failed.

The entry rule is the origin: **a scenario is born from a real failure**, with a date and a number (PR,
issue, Flow C run). An invented scenario tests what you imagine the agent gets wrong; the gotcha tests
what it did. Today they exist in `pr-review` (8), `new-task` (3) and `spec-cards` (2).

`skills/*/tests/**` sits in the `exclude` of all three targets: it is authoring input, not execution
context, and should not weigh on the generated folders.

### `SKILL.md` size ceiling — 450 lines

`SKILL.md` loads **in full** on every invocation of the skill; `references/` loads on demand. That is why
the skill body has a **450-line** ceiling, above which content must migrate to `references/<topic>.md`,
with one row in the routing table saying when to read it.

What stays in `SKILL.md`: routing, invariants, locks, red flags. What goes to `references/`: step-by-step
procedure, checklists, artifact format, worked examples.

Precedent: splitting the `pr-review` skill on 08/09/2026 came from a `SKILL.md` that had turned into the
whole procedure. Check with `wc -l .ai/skills/*/SKILL.md` before closing a large edit.

## Adding a rule

1. Create `.ai/rules/<name>.md` with frontmatter:

```yaml
---
description: >-
  When to use this rule.
globs: '**/some/**/*.ts'      # optional
alwaysApply: false
emit: [cursor, opencode]      # optional; absent = all targets
---

# Title

Body.
```

2. If `alwaysApply: true`, do **not** declare `emit` and do **not** write the body into `CLAUDE.md`: the
   rule ships as a file in all three folders, and in `.claude/rules/` it lands with no `paths:`, which in
   Claude Code already means "loads in every session". Only add the rule's row to the **§ table** in
   Part 1, which is what resolves the `§ 1.x` nickname the skills use.

   > **Why this changed (17/09/2026).** Until then the contract said to inline the body into Part 1 **and**
   > keep the rule at `emit: [cursor, opencode]`. That was **real duplication**, not generation: the same
   > text in two files, with nothing validating that they match. That is how § 1.1 spent months telling
   > agents to open a nonexistent `docs/context.md` — the fix landed in the rule and not in Part 1.
   > `ai-context`, `security-secrets` and `arbitragem-superpowers` moved to the rule file.
   >
   > **Two live exceptions:** `git-github` (§ 1.3) and `pr-review-readonly` (§ 1.4) remain inlined in
   > `CLAUDE.md` **and** carry `emit: [cursor, opencode]`. They are the GitHub write locks, and it has not
   > been tested whether a rule with no `paths:` loads with the same weight as `CLAUDE.md`. While they stay
   > this way, **editing those two means touching both files in the same step.**
   >
   > **The byte count does not come out in favor, and that is fine.** Moving the three raised Claude Code's
   > fixed session cost from ~29.7 KB to ~31 KB: each emitted rule carries a generated scope preamble that
   > the inlined text did not have. The gain is eliminating silent divergence between two copies, not token
   > savings — and that needs saying, so the change is not sold as something it is not.
3. `vieira ai build`.

`.claude` **does** read rule frontmatter: it reads the `paths:` field, which the build writes from `globs` (`emitPaths: true`). Beyond `paths:`, the build turns the frontmatter into a scope blockquote below the H1, for human reading. Do not write that blockquote by hand: it is generated.

> **Trap — a rule with no `globs` becomes always-on in Claude Code.** With no `globs` the build writes no `paths:`, and a rule with no `paths:` **loads in every session**. There is no activation-by-`description` for rules in Claude Code — that is Cursor `.mdc` behavior. The same source therefore ships on-demand in Cursor and always-on in Claude, with no warning.
>
> Decide which of the two cases is yours:
>
> - **The trigger is the file** → give it `globs`. That is what makes a rule genuinely conditional.
> - **The trigger is the request** (daily, triage, review) → `emit: [cursor, opencode]`, and the body lives in the **skill**, whose `description` is what Claude Code uses to route. A rule with no `globs` emitted to `.claude/` is a fixed cost in every session.
>
> Precedent: `daily-standup` sat always-on in Claude Code for months exactly like this (17/09/2026).

## `.opencode` today

The `.opencode` target inherits the `.cursor` spec (`extends`) and only swaps `selfPath` and the overlay: it ships `.mdc` rules, `skills/wikis/` and Cursor vocabulary. It is the format that folder always carried, now generated — which already eliminates the drift that existed (`pr-review` was a feature behind, `new-task-readonly` was missing, the references had lost a batch).

Emitting opencode-native conventions (`AGENTS.md` or `opencode.json` with `instructions`, `command/*.md`, `agent/*.md`) is separate work: it requires researching opencode's current format and writing a new emitter, not porting the existing one.

## Transformation order

`ai-hub.json` → `replace[]` runs **in declared order**, so the specific rule comes before the generic one (`` `WebFetch` to download the HTML code `` before `WebFetch`). Then comes `selfPath`, then the rule frontmatter, and last the overlay — which is always verbatim.

A `\n` in a `replace`'s `to` field becomes the file's EOL, which lets one substitution turn into two lines without breaking CRLF.

> **Trap — a link to a rule fails silently, and `--check` will not catch it.** `replace[]` matches an
> **exact string**, and the build validates no link at all. Three ways this bites:
>
> 1. **Wrong wording.** `[CLAUDE.md § 1.3](…)` is not translated; the canonical
>    `[CLAUDE.md § 1.3 Git and GitHub](…)` is. Copy the form that already exists in `ai-hub.json`.
> 2. **Wrong depth.** A file in `skills/<name>/references/` needs `../../../CLAUDE.md`, not `../../`.
>    Both depths are mapped — add the mapping if you introduce a third.
> 3. **`git-github` and `pr-review-readonly` have no file in `.claude/rules/`.** They are the two rules
>    with `emit: [cursor, opencode]` and live inlined in `CLAUDE.md`. Link them **through `CLAUDE.md`**;
>    for every other rule, write `rules/<name>.md` and let the build swap the extension.
>
> After a build, sweep the generated folders — nothing else does:
>
> ```bash
> for base in .claude .cursor .opencode; do
>   for f in $base/skills/*/SKILL.md $base/skills/*/references/*.md $base/rules/*; do
>     d=$(dirname "$f")
>     grep -o '](\.\.[^)]*\.\(md\|mdc\))' "$f" 2>/dev/null | sed 's/](\(.*\))/\1/' | while read l; do
>       [ -e "$d/$l" ] || echo "BROKEN: $f -> $l"
>     done
>   done
> done
> ```

## Commands

```bash
vieira ai build            # generates the three folders
vieira ai build --cursor   # a single target
vieira ai build --check    # compares without writing; exit 1 on divergence
vieira ai                  # pull: brings hub + folders from the template
vieira ai push             # publishes hub + folders to templates/ai/ in PERSONAL-Vieira
```
