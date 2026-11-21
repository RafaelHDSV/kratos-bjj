# Attribution — where the hub's skills came from

Single registry of **external provenance**. A skill or rule that was adapted from someone else's work
carries a one-line `> **Source:**` blockquote right under its H1, pointing here; this file holds the
detail.

> **Why a registry and not only the line in each file.** The line answers "is this mine?" while you are
> reading the skill. This file answers "what do I owe, and to whom?" in one place, which is the question
> that matters when the upstream changes, when a license needs checking, or when a colleague asks where
> their work went. Two questions, two places, one line of duplication each.

## The convention

Every skill or rule with external provenance carries, immediately below its H1:

```markdown
> **Source:** adapted from [`<upstream-name>`](<url>) (<owner>, <license>).
> Full provenance: [ATTRIBUTION.md](../../ATTRIBUTION.md).
```

Rules:

1. **Adapted, not copied.** The hub does not vendor third-party files (see `CLAUDE.md` § Part 4 and the
   decision recorded in [`.issues/2026-09-24-uxtech-kit-incrementos-hub-ai.md`](../.issues/2026-09-24-uxtech-kit-incrementos-hub-ai.md)
   § 8.2). What lands here is a rewrite against this hub's contracts, so the line says **adapted from**.
2. **Name the upstream artifact, not just the repo.** `uxtech-gate`, not "uxtech-kit" — the repo holds 24
   skills and only one of them is the source.
3. **Written in English**, like every other instruction layer of the hub, even when the upstream is pt-BR.
4. **No line when the work is original.** Most of the hub is. Adding a `Source:` line to something
   Rafael wrote turns the convention into noise and makes the real ones invisible.
5. The relative path `../../ATTRIBUTION.md` resolves from `skills/<name>/SKILL.md`. From a rule
   (`rules/<name>.md`) it is `../ATTRIBUTION.md`.

## Registry

### Adapted from `AGX-Software/uxtech-kit`

Internal AGX kit by the UX Tech team (Cursor workflow kit, `/uxtech-*`). Analyzed on 24/09/2026; the
hub took the ideas and rewrote them against its own locks (§ 1.2, § 1.3, § 1.4) and its build contract.

| Hub artifact | Upstream artifact | What was taken | What was deliberately dropped |
|---|---|---|---|
| `skills/ship-gate` | `skills/uxtech-gate` | Fixed order (context → real checks → safe auto-fix → diff review → verdict); `passed`/`fixed`/`blocked`; never invent tooling | `eng-*` lens set (needs `agent-standards`); husky/lint-staged section; the kit's own override dialect — the hub reuses § 1.3's |
| `skills/ship-gate` § 2.1 | `skills/uxtech-build-check` | Package-manager detection by lockfile; the `dev`-in-background protocol (wait for ready, **kill after**). Lived in a separate `build-check` skill until 19/11/2026, when it was folded into `ship-gate`, its only caller | The prove-a-claim mode and the ask-before-fixing step — `superpowers:verification-before-completion` covers the first |
| `skills/feat-map-consult` | `skills/feat-map-consult` | Path resolution ladder; pack-first consult order; `UNCERTAIN` instead of invention | `alwaysApply: true` gate rule; hard-coded `C:\Users\agx\reps\`; the "cite IDs in every output" policy |
| `skills/agx-oracle` | `skills/uxtech-oraculo` + `skills/uxtech-walkthrough` | Config-vs-code classification; repo/path table; the area-map output (now the "como funciona" answer shape) | Hard-coded Andrômeda team paths; `/uxtech-ask` routing; the opt-in step-by-step recipe and its `autonomyLevel` chain — a "como faço" answer is already steps (dropped 06/10/2026). Original to this hub: the five question types, the wiki / board / people sources, and the code-vs-wiki trust order |
| `rules/ai-development-workflow.md` § 5.1 | `skills/uxtech-spec` | Living spec written **before** the first question, appended after each answer | One-question-per-message — the hub groups questions in one `AskUserQuestion` |

License: internal AGX repository, no `LICENSE` covering third-party reuse beyond `vendor/`. Reuse here
is internal-to-internal.

### Adapted from `cursor-team-kit`

MIT, redistributed inside `uxtech-kit/vendor/cursor-team-kit/` with `vendor/ATTRIBUTION.md`.

| Hub artifact | Upstream skill | What was taken |
|---|---|---|
| `skills/cherry-pick-env-prs` § After push | `loop-on-ci` | `gh pr checks` as source of truth (not `gh run list`); `--watch --fail-fast`. Lived in a separate `ci-watch` skill until 19/11/2026, when it was folded into its only caller |
| `skills/pr-review/references/structural-lens.md` | `thermo-nuclear-code-quality-review` | The ambition framing — hunt for "code judo", not local cleanups; opt-in only, never in the default flow |

### Adapted from `superpowers`

Installed as a plugin (`superpowers-marketplace`), **not** vendored. The hub does not copy these skills;
it arbitrates with them in [`rules/arbitragem-superpowers.md`](rules/arbitragem-superpowers.md) (§ 1.5).
No attribution line is needed in hub skills that merely *invoke* a superpowers skill.

### `agents/cavecrew-*`

The terse report style is inspired by the [caveman toolkit](https://github.com/JuliusBrussee/caveman) by
Julius Brussee. The three subagents themselves were **authored locally** — upstream never shipped them.
The vendored caveman pack (`skills-lib/caveman/` and its `caveman-workflow` router) was removed on
19/11/2026; the agents are self-contained and stayed.

### `skills/md-to-wiki`

| Field | Value |
|---|---|
| Author | **Adriano Bertanha** ([`abertanha`](https://github.com/abertanha)), AGX colleague |
| Upstream | [`abertanha/md-to-wiki-docs-skills`](https://github.com/abertanha/md-to-wiki-docs-skills) |
| License | **MIT** |
| What was taken | The concept and the trigger set (build wiki, generate docs, publish specs, draw diagram); the markdown-specs-to-docs-site flow; the five output formats |
| What the hub changed | Upstream is a **thin phase router** with its own `agents/`, `scripts/` and `templates/`; the hub carries a self-contained `SKILL.md` plus `references/` instead. `.specs/` wired as the default input. Renamed to `wikis/` in the Cursor and opencode targets (`ai-hub.json` → `skillRenames`), while the invoke name stays `md-to-wiki` |

**Second pass, 24/09/2026** — reviewed the upstream again and brought back two things the hub lacked:

| Hub artifact | Upstream | Adaptation |
|---|---|---|
| `references/references-appendix.md` | `agents/references.md` | Upstream's per-format appendix-location table kept nearly as-is (it is the good part). Added: **ask which repo the numbers belong to** rather than inferring — AGX specs usually mean `AGX-Software/board`, not the product repo; a `#NNNN` floor of 3 digits so prose and headings do not match; and a § 1.2 gate before enriching a **public** site with internal ticket titles |
| `scripts/fetch-issues.mjs` | `scripts/fetch-issues.{sh,ps1}` | **One Node file instead of a `.sh`/`.ps1` pair** — the hub runs on Windows with Git Bash and on Linux, and Node removes the twin. No `jq` dependency. Per-number exit status (`OK`/`CACHED`/`MISSING`/`AUTH`/`ERROR`) so a partial result reports its own gaps instead of failing silently |
| `scripts/discover-sources.mjs` | `scripts/discover-sources.{sh,ps1}` | Same one-file change. Scans **any** tree instead of upstream's four fixed `.specs/` buckets, which most repos here do not use. Added size and last-modified reporting with a **180-day staleness flag** — a spec nobody has touched in eight months is the likeliest thing in a build to be wrong |

**Deliberately not taken:** `install.sh` / `update.sh` (`vieira ai build` does this), the `.ps1` twins,
the `agents/*` router structure (the hub's contract is one `SKILL.md` under 450 lines plus
`references/`), and `to-dokuwiki` / `to-pdf` / `generate-mkdocs` (the hub's `references/formats-*.md`
playbooks already carry those procedures — porting the scripts would create a second owner).

The upstream is MIT and public, so the derived files keep that attribution. If the hub ever ships this
skill outside this workspace, carry the MIT notice with it.

### `skills/logo`

Found via [agentskillsfinder.com](https://agentskillsfinder.com/pt/search/logo). The two sources were
**identified on 24/09/2026** by matching the hub's own record — `targets/cursor/README.md` has said
since the skill was written that `logo` *"consolidates logo-generator + logo-creator patterns"* — against
that directory's listing, where both appear.

| Upstream | Author | What it contributed here |
|---|---|---|
| [`logo-generator`](https://agentskillsfinder.com/pt/skills/logo-generator-skill) | **op7418** | The **two-phase shape**: ask for concept variations first, refine one direction after — which is this skill's strategy → master → expand path. The **6+ SVG variations** floor. Discovery before generation (product name, sector, central concept) → the Strategy Workshop |
| [`logo-creator`](https://agentskillsfinder.com/pt/skills/logo-creator) | **ReScienceLab** ([`ReScienceLab/opc-skills`](https://github.com/ReScienceLab/opc-skills)) | Two explicit constraints — *"must work at 32x32"* and *"prefer strong silhouette"* — which became the favicon gate and the **≥3 silhouette families** requirement (`gestaltFamily`). Structured discovery, a `references/` directory for style guidance, and scoring candidates on recognizability and scalability → the look gate |

| What the hub did **not** take | Why |
|---|---|
| `logo-creator`'s generation pipeline | It depends on `GEMINI_API_KEY`, `REMOVE_BG_API_KEY`, `RECRAFT_API_KEY`, the `nanobanana` skill and Python (Pillow, numpy). This skill is **Node stdlib only, no network by default** |
| `logo-generator`'s showcase-image step | `branding` owns the brand guide and the example screen |
| Raster-first output (PNG → vectorize) | This skill **authors SVG directly**; vectorizing a generated raster is the failure mode its `failure-atlas.md` documents |

**Original to this hub:** the look gate with numeric thresholds (memorability ≥7, uniqueness ≥7,
favicon ≥6, legibility ≥7), `references/failure-atlas.md`, `verify-logo.mjs`, `mark-proof.md`,
`logo-critic.md`, the `handoff.yaml` contract with `branding`, the one-route-per-mark rule, and the
**wordmark-as-real-type** rule — never hand-drawn letters, a woff2 subset instead (the
`gotcha-wordmark-letterform-desenhada` lesson).

> **Licensing, stated plainly.** Neither upstream declares a license on its directory page, and
> `logo-creator`'s repo was not checked. Nothing was copied verbatim — what carried over is workflow
> shape and two constraints — so this is influence, not derivation. It is fine for internal use. If
> this skill is ever published, verify both licenses first.

## When you add a skill from someone else's work

1. Add the `> **Source:**` line under the H1.
2. Add a row here saying **what you took** and **what you dropped**. The second column is the one that
   pays off later — it records a decision instead of an omission.
3. If the upstream carries a license that requires it, keep the license text with the derived file.
4. `vieira ai build`. This file is copied to all three targets like any other hub root file.
