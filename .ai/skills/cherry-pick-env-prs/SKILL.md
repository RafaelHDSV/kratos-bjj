---
name: cherry-pick-env-prs
description: >-
  Ports merged main PRs into environment branches via git cherry-pick -m 1,
  opens draft PRs, resolves conflicts without unrelated pollution — proven by a
  blocking purity gate (port diff ⊆ source PR diff) and the repo's CI compile
  before push — and optionally compares productive PRs vs main for line/file divergence. Use when the user
  asks to cherry-pick a PR to production/production-server/production-selfcontract/jobs,
  port a merge commit to ambientes, open environment draft PRs from main, or
  analyze divergência between main and productive cherry-pick PRs.
---

Follow [CLAUDE.md § 1.3 Git and GitHub](../../CLAUDE.md) for all git/GitHub writes.

# Cherry-pick PRs → environment branches

Two phases. Run **Fase A** when opening/porting PRs. Run **Fase B** only when the user asks for comparative divergence analysis (not a bug-hunt review).

| Phase | When | GitHub writes |
|-------|------|---------------|
| **A — Port** | Cherry-pick / open PRs to ambientes | Push new branches + `gh pr create` **only if** the user explicitly asked to open/create those PRs |
| **B — Analysis** | Compare productive PRs vs main; explain +/− | **None** — markdown only at hub root |

Do **not** confuse Fase B with skill `pr-review` (RCs in `.reviews/`).

## Authorization (non-negotiable)

| User said | Allowed | Forbidden |
|-----------|---------|-----------|
| Open / create / cherry-pick and open PRs | `git push -u`, `gh pr create` (draft unless told otherwise) | Merge, ready-for-review, approve, comment, add reviewers/projects unless explicitly requested |
| Analyze / compare / divergência only | Read via `gh` / git / MCP | Any push, commit, PR create/update, comment |
| Corrija divergências / fix pollution | Local fix + commit/push on **existing** PR branches when fixing those drafts | New scope beyond the named pollution |

Vague “go ahead” on a plan that only describes Phase A does **not** replace an explicit open-PR request if the current message is analysis-only.

## Defaults AGX (override from prompt)

Use when the user does not specify otherwise:

| Item | Default |
|------|---------|
| Branch | `{issue}-{slug-kebab}---{ambiente}` (accents OK if the repo already uses them) |
| Title | `[{issue}] - [{produto/contexto}] {resumo} - {ambiente}` |
| PR state | `--draft` |
| Assignee | `RafaelHDSV` (or `gh api user -q .login`) |
| Label | Exactly what the user named (e.g. `Consórcio`) |
| Reviewers / projects | **None** |
| Body | Fill the repo PR template the user cites (else that repo’s `.github/pull_request_template.md`) |
| Cherry-pick | `git cherry-pick <mergeSha> -m 1` |

Ambientes are **per repo** — never assume the same list for every repository.

---

# Fase A — Port

## Preflight

1. Confirm source PR(s) are **MERGED** into the expected base (usually `main`).
2. Get merge SHA:

```bash
gh pr view <N> --repo <org>/<repo> --json number,state,mergedAt,mergeCommit,baseRefName,headRefName,title,body,url
```

Use `mergeCommit.oid` for cherry-pick. If missing, stop and ask.

3. **List every source PR.** A feature often has stacked fixes merged to `main` after it (core#9255 = #9180 + #9224). Each merge SHA is cherry-picked **and** passed to the purity gate — a fix left out shows up as `EXTRA_ADD`, a fix ported by hand without its SHA hides its own pollution.
4. Confirm **ambiente list per repo** from the user prompt.
5. Ensure local clone is clean; `git fetch origin <ambientes…> main`.
6. Read the repo's **CI compile command** — `.circleci/config.yml`, `.github/workflows/*` (core: `yarn tsc`, then `yarn test`). The local `build` script is not a substitute: in core it is `sucrase`, which strips types and compiles a branch full of dangling symbols without a word.
7. Collect or extract: board/issue URL, title pattern, branch pattern, assignee, labels, draft flag, body links (sibling PRs).

## Loop per environment (one at a time per repo)

```text
git fetch origin <ambiente>
git checkout -B <ambiente> origin/<ambiente>
git checkout -b <branch-nova>
git cherry-pick -x <mergeSha> -m 1        # repeat for each stacked fix, in merge order
# on conflict → Conflict handling below
# → Gate before push below — blocked means no push
git push -u origin HEAD
gh pr create --draft --base <ambiente> --assignee <user> --label "<label>" \
  --title "..." --body "..."
# → After push below: CI green before the PR is reported as done
```

- `-x` records `(cherry picked from commit …)` in the message, so anyone can rerun the gate from the commit alone. A port commit written by hand — `feat(7858): port … from main PR #9180` — carries no SHA, and is the shape core#9255 had.
- Same repo: finish one ambiente before starting the next (clean working tree).
- Independent repos: sequential is fine (e.g. core then indiky-server).
- PowerShell: do not use bash HEREDOC for commit/PR body; use here-strings (see [reference.md](reference.md)).

## Conflict handling

1. Launch a subagent with the skeleton in [reference.md](reference.md#subagent-prompt-skeleton-conflicts): absolute repo path, branch, every merge SHA, `git status` conflict list (UU/DU), feature goal, sibling env branches already resolved as optional reference.
2. **The base side is the default.** Start from the `origin/<ambiente>` version of the conflicted region and add **only** the lines the source PR's hunk adds (`git diff <mergeSha>^1 <mergeSha> -- <file>` is the list). Everything else in the `main` side of the conflict is another PR's work.
3. **Forbidden resolutions** — each one copies `main`'s whole file, and with it every other PR merged to `main` since the environment branched:

   | Forbidden | Why |
   |---|---|
   | `git checkout --theirs <file>`, `-X theirs`, `git checkout <mergeSha> -- <file>` on a file that already exists on the base | Deletes env-only code, imports unported PRs |
   | Pasting `main`'s version of the file, or of a whole enum / object literal / `switch` | Same, one block at a time |
   | Applying a rename that `main` did in another PR (`beviConsortium` → `beviConsorcio`) | Every caller on the base still uses the old name |

   **Allowed without a hunk-by-hunk check:** checking out a file that does **not** exist on the base and that the source PR created.
4. **Adapt the PR to the base, never the base to the PR.** If the ported code calls a symbol the base names differently, change the ported call. If it needs a helper only `main` has, port that helper **only** when a staged caller requires it to compile or run — and list it (step 6).
5. **Locale JSON** (`locales/*/translation.json`): add only the keys the source PR added, at the base's position. Do not re-sort, reformat or re-indent the file.
6. Every line you keep that the source PR did not have goes into the PR body under **Adaptações do port**, with its class (`necessário` / `adaptação`) and the caller that needs it. A line you cannot name a caller for is pollution — remove it.
7. Do not abort unless irreconcilable. Do not force an empty merge.

## Gate before push (blocking)

Run after the last `cherry-pick --continue`, on the port branch, **before** `git push`. Any red line means **no push and no PR** — report and stop.

**1. Purity** — the port diff must be a subset of the source PRs' diff:

```bash
node .ai/skills/cherry-pick-env-prs/scripts/port-purity.mjs --repo <clone> \
  --base origin/<ambiente> --source <mergeSha>[,<fixMergeSha>...]
```

| Output | Rule |
|---|---|
| `EXTRA_DEL` > 0 | **Blocks, no exception the agent can grant.** The port deletes lines the source PR never deleted — env-only code (Crefaz V2 on core#9255). Restore them. Only the user may accept one, by name |
| `EXTRA_ADD` > 0 | Each line is either removed or listed under **Adaptações do port** (Conflict step 6). Unlisted = blocks |
| `ONLY_IN_PORT` | A file the source PR never touched. Needs a named caller, like any `EXTRA_ADD` |
| `MISSING_FROM_PORT` | The source PR touched it, the port did not. Fine only if the base already has that content — check with `git grep` |
| `REFLOWED` / `MOVED` | Cosmetic (prettier on another `printWidth`, reordering). Not blocking; the count goes in the delivery table |

**2. Compile** — the repo's CI compile command from Preflight step 6 (core: `yarn tsc`). If `origin/<ambiente>` already fails it, run it there too and block only on **new** errors; say so in the delivery. A missing module (`githubBoardCallback`), a deleted enum member still referenced (`SpecialSteps.crefazPreAnalysis`) or an unported rename all surface here.

**3. Tests of the ported area** — `yarn test --findRelatedTests <touched files>` (or the repo's equivalent). Ported specs that fail on the base are ports that do not work on the base.

## After push

Watch each draft's checks with **`gh pr checks <N> --json name,bucket,state,link`**, then `gh pr checks <N> --watch --fail-fast` while anything is pending. Never `gh run list`: it sees only GitHub Actions, and AGX repos run CircleCI too — a red CircleCI check is invisible there.

- Already red → diagnose now: `gh run view <run-id> --log-failed` for Actions, the check's `link` for other providers. Read the failing step, not the whole log.
- Re-read the **full** check set after every push — a new check can attach after it.
- Flaky → re-run once; if it passes, report it as a flake with the evidence.
- Pushing a CI fix follows § 1.3 like any other push.

A PR is **done** only when its checks are green. A red check goes in the delivery table as red, with its cause — never report a red draft as ready for review.

## PR body checklist

Fill the template sections the team expects, typically:

1. Issue / board link  
2. **Pull Requests (Links)** — **somente** os PRs **novos deste port** que entram no mesmo deploy, com **URL completa**:
   - FE: uxvision (ou outro front) quando existir PR irmão
   - BE: outro ambiente/core no par (ex.: `production` ↔ `production-server` = dois PRs core, ambos linkados um no outro)
   - **Não** colocar aqui: PRs merged na `main`, lista “Main: #6803…”, nem frases vagas (“core PRs irmãos”)
   - **Não** mencionar branches que o repo não usa (ex.: ausência de `production-selfcontract` no uxvision) — irrelevante para quem faz merge  
3. **Descrição** — resumo do card + tabela **Cherry-picks deste port** (`PR main` + `mergeCommit.oid`, ordem de merge) + o que **já estava** na base (`#7646` em `production`, etc.) + commits locais pós-conflito  
4. **Adaptações do port** — every `EXTRA_ADD` / `ONLY_IN_PORT` kept, with class and caller (Conflict step 6). `Nenhuma` when the gate came out pure  
5. Deploy order (often “ao mesmo tempo” when core+FE pair or core multi-ambiente)  
6. Notes / pré-deploy / screenshots: `n/a` unless real

## Fase A chat delivery

Table: `repo | ambiente | branch | draft URL | cherry-pick: limpo / conflito resolvido | pureza (EXTRA_DEL / EXTRA_ADD justificados / REFLOWED) | compile | CI`.

A row with `EXTRA_DEL` ≠ 0, compile red or CI red is **not delivered** — say which gate failed and stop there.

---

# Fase B — Divergence analysis (read-only)

Trigger examples: “compare com a main”, “divergência de linhas”, “analise os PRs produtivos vs main”.

**Deliverable:** one markdown file at the **hub root**:

```text
YYYY-MM-DD[-HH]-analise-divergencia-<slug>.md
```

**No** GitHub writes. **No** `.reviews/` (that is `pr-review`).

## Method

For each pair (main PR ↔ productive PR):

0. Start from the purity gate — same script, read-only: `port-purity.mjs --repo <clone> --base origin/<base> --head origin/<prod-branch> --source <mergeSha>[,…]`. Its `EXTRA_DEL` / `EXTRA_ADD` / `ONLY_IN_PORT` / `MISSING_FROM_PORT` are the line-level version of the file map below.
1. Totals: `additions`, `deletions`, `changedFiles`, `baseRefName`.
2. Per-file map → compute:
   - `ONLY_IN_MAIN`
   - `ONLY_IN_PROD`
   - `STAT_DIFF` (same path, different +/−)
3. Explain each delta using base prerequisites (`git cat-file` / `git grep` on `origin/<base>` vs `origin/main`).
4. Classify every material delta:

| Class | Meaning |
|-------|---------|
| necessário | Base lacked file/symbol that main already had; feature needs it |
| adaptação | Base architecture differs (e.g. jobs classic service); intentional port |
| cosmético | Formatting / +1−1 conflict noise |
| **poluição** | Hunk not in main PR intentional delta; brought by bad conflict resolution |

5. Executive table + human checklist. If poluição: describe the fix; **do not apply** unless the user asks to correct it.

Optional recheck after fixes: rewrite a new timestamped analysis file (do not silently edit history of the prior report unless the user asks to update the same file).

## Additional resources

- Pitfalls, anti-pollution checklist, 7547 example, PowerShell notes: [reference.md](reference.md)

## Related skills

| For | Use |
|---|---|
| Quality checks before the commit that gets ported | [`ship-gate`](../ship-gate/SKILL.md) |
| Reviewing one of these PRs (Fase B is not a review) | [`pr-review`](../pr-review/SKILL.md) → `.reviews/` |
