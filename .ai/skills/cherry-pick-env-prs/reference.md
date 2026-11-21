# cherry-pick-env-prs — reference

## Why `-m 1` on the merge commit

Merged PRs on GitHub are usually **merge commits** with two parents:

1. Parent 1 = tip of the base (`main`) at merge time  
2. Parent 2 = tip of the feature branch  

`git cherry-pick <mergeSha> -m 1` applies the diff of the feature relative to that main parent — i.e. **only the PR changes**, not an entire side history.

Do not cherry-pick random commits from the feature branch unless the user asks; prefer the merge OID from `gh pr view --json mergeCommit`.

## Example (board 7547 — condensed)

| Repo | Main PR | Merge SHA (illustrative) | Ambientes |
|------|---------|--------------------------|-----------|
| core | #8454 | `74b8698…` | production, production-server, production-selfcontract, jobs |
| indiky-server | #5650 | `0d90ba8…` | production, production-server, jobs |

Branch pattern used:

```text
7547-conexia-novo-objetivo-carta-contemplada-na-simulação---{ambiente}
```

Title pattern:

```text
[7547] - [Conexia] Novo objetivo Carta Contemplada na simulação - {ambiente}
```

Drafts: assignee `RafaelHDSV`, label `Consórcio`, no reviewers/projects, body from `core/.github/pull_request_template.md` (also used for indiky drafts in that run).

## Common causes of +/− differences (not always bugs)

| Cause | Example | Pollution? |
|-------|---------|------------|
| File only bumped on main; whole file added on prod | `ConsortiumSimulationObjectives.ts` (+2 on main vs +100 add on prod) | No — necessário |
| Helper already on main, missing on base | `getChosenLetter` on `ProposalModel` | No — port if callers need it |
| Templates/deps missing on `jobs` | `consortiumBeviData.ts` / `consortiumBeviStyles.ts` | No — necessário for compile |
| Base architecture older | jobs keeps classic `ConsortiumSimulationService`; FE production lacks SDC UX that main already had | No — adaptação (smoke) |
| Formatting-only conflict resolution | Prettier wrapping of `throwlhos.err_*` | No — cosmético |
| Cleanup only applicable on main | incidental `BottomNavigation` −1 | Usually ignore |
| Unrelated hunk from conflict / main context | `averbationHub*` persistence on selfcontract/jobs when not in main PR delta | **Yes — poluição** |
| Conflict resolved with `main`'s whole file | core#9255: Crefaz V2 deleted, `githubBoardCallback` imported, `beviConsorcio` rename | **Yes — poluição** (case below) |

## Case: core#9255 — what the gate exists to stop

Juvo integration (#9180 + stacked fix #9224) ported to `production-server`. The source PRs are **+7390 −3**; the port shipped **+8012 −271**. The reviewer's three RCs, and what each one was:

| RC | What happened | Gate line that catches it |
|---|---|---|
| `WebhookCallbackRouter.ts` imports a file that does not exist on the branch | `main`'s router carried `githubBoardCallback` from another PR; the conflict was resolved by taking `main`'s side of the import block | `EXTRA_ADD import githubBoardCallback …` + compile: module not found |
| Crefaz removals in `Config.ts` | `production-server` has Crefaz V2 (`productIds.crefazContaLuzV2`…) that `main` does not. Taking `main`'s `productIds` object deleted them — and the same happened in `AllSteps.ts`, `ISpecialStep.ts`, `ProposalSchema.ts`, `MetaProductBankModel.ts`, `_UpdateStepBusiness.ts` | `EXTRA_DEL` in six files + compile: every Crefaz caller left on the branch |
| `beviConsortium` → `beviConsorcio` | A rename done on `main` by another PR rode along with the `MetaProductBankIds` block; `_2ProductSelfContractNewProposalService` on the branch still uses the old name | `EXTRA_DEL beviConsortium` / `EXTRA_ADD beviConsorcio` + compile |

The reviewer did not flag everything. The gate also lists ~270 unrelated lines in `ProposalModel.ts` (WhatsApp statuses), ~80 per locale JSON, `pine-cvc` / `marketplaceB2CINSS` routes, `Owners.andre`, `PINE_B2C`. The CircleCI check (`yarn tsc` → `yarn test`) had already failed an hour before the review. Nothing in the old flow looked at it.

The rule is simple, and it is the whole lesson: **a conflict hunk from `main` is not the source PR's hunk.** The source PR's delta is `git diff <mergeSha>^1 <mergeSha>`, and the port may not differ from it without a named reason.

## Anti-pollution checklist (after every conflicted cherry-pick)

The purity gate ([SKILL.md § Gate before push](SKILL.md#gate-before-push-blocking)) is the checklist, executed. Reading `git diff origin/<ambiente>...HEAD` by eye does not scale: on core#9255 it was 63 files and 8k lines, and the pollution sat among them unnoticed.

For each `EXTRA_*` line the script prints:

1. Is it required by a **direct caller** of the source PR's code, on this base? Name the caller, or remove the line.
2. Does the base already have this behavior? If yes, the port should not re-add it (the file may disappear from the PR file list — OK).
3. `EXTRA_DEL`: restore it from `origin/<ambiente>` — `git checkout origin/<ambiente> -- <file>` and then re-apply **only** the source PR's hunks is usually faster than patching.
4. Rerun the script until `EXTRA_DEL=0` and every `EXTRA_ADD` is removed or listed under **Adaptações do port**.

When fixing pollution on an open draft: commit on the PR branch, push, optionally re-run Fase B as a new timestamped report.

## Subagent prompt skeleton (conflicts)

```text
Repo: <abs path>
Branch: <feature---ambiente>
Cherry-pick in progress: <mergeSha> -m 1   (all source SHAs: <mergeSha>[,<fixMergeSha>])
Base: origin/<ambiente>
Conflicts: <paths + UU/DU>
Feature goal: <from main PR>
Source delta per file: git diff <mergeSha>^1 <mergeSha> -- <file>
Reference siblings (optional): <other ---ambiente branches already done>
Rules:
  - The base side of every conflict is the default. Add only the lines the source delta adds.
  - Forbidden: git checkout --theirs, -X theirs, git checkout <sha> -- <file> on a file the base
    already has, pasting main's version of a file / enum / object / switch, applying a rename
    main made in another PR.
  - Adapt the ported code to the base's names; never rename the base.
  - Locale JSON: only the keys the source PR added. No re-sort, no reformat.
  - Port a helper from main only when a staged caller needs it to compile; list it with the caller.
  - After continue, run port-purity.mjs with every source SHA. Return its totals and every
    EXTRA_* line you kept, with its caller. EXTRA_DEL must be 0.
  - Run the repo's CI compile command (core: yarn tsc). Return new errors vs the base.
  - Do not push; do not create PR.
```

## PowerShell notes (Windows hub)

Bash HEREDOC often fails in PowerShell:

```powershell
# BAD in PowerShell
git commit -m "$(cat <<'EOF'
msg
EOF
)"
```

Prefer:

```powershell
$msg = @"
Why this change matters.

"@
git commit -m $msg
```

Same idea for `gh pr create --body $body`.

When writing JSON from `gh api` to disk, force UTF-8 **without BOM** (BOM breaks `JSON.parse` in Node):

```powershell
[System.IO.File]::WriteAllText($path, $json, [System.Text.UTF8Encoding]::new($false))
```

## Fase B report skeleton

```markdown
# Análise de divergência — <slug>

## Resumo executivo
| Repo | Prod PR | vs main | Risco |

## Baselines (main)
## Pré-condições nas bases
## Per-repo sections (ONLY_IN_MAIN / ONLY_IN_PROD / STAT_DIFF + class)
## Por que as linhas diferem?
## Checklist residual
```

## Related rules / skills

- Writes / push / PR create: [CLAUDE.md § 1.3 Git and GitHub](../../CLAUDE.md)
- Structured RC reviews (different deliverable): skill `pr-review` → `.reviews/`
- Commits when fixing pollution: skill `commit`
