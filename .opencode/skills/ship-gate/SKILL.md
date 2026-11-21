---
name: ship-gate
description: >-
  Quality gate that runs before any commit or push the user has already asked for.
  Runs the repo's real lint/typecheck/test commands, applies only mechanical auto-fixes,
  reviews the diff for secrets and for the production lens, and returns passed / fixed /
  blocked. Blocked forbids the commit until fixed or explicitly overridden. Use when the
  user asks to commit or push, or cites ship-gate. It never grants permission to write to
  GitHub — that stays with CLAUDE.md § 1.3.
---

# Ship gate — the quality lock

> **Source:** adapted from [`uxtech-gate`](https://github.com/AGX-Software/uxtech-kit)
> (AGX-Software/uxtech-kit). Full provenance: [ATTRIBUTION.md](../../ATTRIBUTION.md).

<!-- The two-lock section is the whole reason this skill can exist. Do not compress it. -->

## The two locks are different locks — read this first

This workspace has **two independent locks** on a commit. They are not redundant and neither implies
the other.

| Lock | Question | Who answers | Where |
|---|---|---|---|
| **Permission** | *May I write?* | **Only the user**, explicitly, in the current message | [git-github.mdc](../../rules/git-github.mdc) |
| **Quality** | *Is it fit to be written?* | This skill | here |

**A `passed` verdict is not permission.** It means the code is fit to commit *if* the user has asked
for a commit. If they have not asked, there is nothing to gate and nothing to commit — run the gate
only inside a commit or push the user already requested.

**A `blocked` verdict is not a refusal of permission either.** It means the quality lock is closed: do
not run `git commit` / `git push`, report what failed, and let the user decide.

Stated as a table, because this is the sentence the skill exists to keep straight:

| § 1.3 says | Gate says | Do |
|---|---|---|
| user did not ask | anything | **Nothing.** Do not commit, do not run the gate |
| user asked | `passed` / `fixed` | Commit |
| user asked | `blocked` | **Do not commit.** Report; the user decides |
| user asked | `blocked` + user overrides (§ 5) | Commit, with the override recorded — except § 5's two exceptions |

If you ever find yourself reasoning "the gate passed, so I can commit" without the user having asked
in this turn, you have collapsed two locks into one. Stop.

---

## 1. Context

1. The repo is the **cloned repository directory** you are committing in — not the `repos/` workspace
   root, which is not a git repo at all.
2. `git status`, `git diff`, `git diff --cached`, `git branch --show-current`.
3. Read that repo's `AGENTS.md` / `README` for its real tooling. **Never invent tooling.**
4. Note the base branch. `production*`, `jobs`, `main`, `master` change what § 4 and § 5 allow.

## 2. Run the repo's real checks

### 2.1. Detect the tooling — never invent it

1. Read `package.json` (`scripts`) and the lockfile: `yarn.lock` → yarn, `pnpm-lock.yaml` → pnpm,
   `package-lock.json` → npm. Vieira templates use **Yarn**.
2. Prefer the script the repo's `README`, `AGENTS.md` or CI already documents over a command you guessed.
3. No Node? Follow the repo's `Makefile`, `pyproject.toml`, `Cargo.toml` or CI config.
4. Do not substitute `npx tsc` for a missing `typecheck` script — a repo without the script usually has
   a reason.

If a check needs the `dev` server: start it in the background, wait for a **ready signal** (`listening`,
`ready in`, the port line) or a clear error — never a fixed timer — and **kill it** once you have the
evidence. If you cannot, print the PID and the stop command.

### 2.2. The checks

| Check | Verdict source |
|---|---|
| Lint | the repo's `lint` script |
| Typecheck | the repo's `typecheck` / `tsc` / `check-types` script |
| Tests | the repo's `test` script — prefer the fast/unit suite when the repo distinguishes them |
| Format | only if the repo already enforces it in CI or a hook |

A missing script is **`n/a`**, not a failure. A failing script is **`blocked`** until fixed or
overridden.

## 3. Auto-fix — mechanical only

Fix automatically only what a tool decides, never what an opinion decides:

1. `lint --fix` / `lint:fix` — if the script exists.
2. The repo's formatter (`prettier --write`, `biome check --write`) — only if the repo already uses it,
   and only over files already in the diff.
3. Unused imports and debug `console.log` **that the repo's own lint rules flag**.

Then **re-run the check that was fixed**, with the same command. An auto-fix that was not re-verified
is a claim, not a result.

Never: architectural changes, renames, reorganizing files, "while I'm here" cleanups. The diff you
hand back must be the user's diff plus mechanical corrections, and nothing else.

## 4. Review the diff

### 4.1. Secrets — a hard block, never overridable

Per [security-secrets.mdc](../../rules/security-secrets.mdc): `.env` with real values, API keys, tokens, connection strings
with credentials, `*.pem`, `*.key`, `id_rsa`, service-account JSON.

Found one → **`blocked`**, and § 5's override does **not** lift it. Name the file, do not print the
value, and tell the user to remove it from the diff (and rotate the secret if it ever reached a remote).

### 4.2. Production lens

Apply to the code in the diff, not to the repo at large:

- **Clarity over cleverness** — the obvious path, readable names and flow.
- **No over-engineering** — no new layer or abstraction without a need visible in this diff.
- **Mirror the repo's patterns** — its architecture, not a generic scaffold.
- **Minimal diff** — no side refactors. Boy Scout only inside hunks you already touched.
- **Style is the repo's** — semicolons, quotes and import order follow its ESLint/Prettier, not a
  preference. Do not start a style war inside a gate.

A production-lens finding is **not** `blocked` on its own — it is a note in the checklist. Only checks
failing, secrets, and § 4.3 block. The lens exists to be said out loud before the commit, not to hold
it hostage.

### 4.3. Git safety

| Condition | Verdict |
|---|---|
| Committing directly onto `production*`, `jobs`, `main` or `master` without the user naming that branch | **blocked** |
| `--no-verify` / `--no-gpg-sign` not requested by the user | **blocked** |
| Force-push onto `main` / `master` / `production*` | **blocked — never overridable** |
| Diff crosses repos, or includes files the user did not mention | **blocked** until confirmed |

### 4.4. Repo rules win on style

Where the repo's `AGENTS.md`, ESLint or CI contradicts a hub preference on **local convention**, the
repo wins. The hub's **security and git locks** (§ 1.2, § 1.3) are not local conventions and are never
dispensed by a repo setting.

## 5. Verdict

| Verdict | Meaning | Commit allowed (given the user asked)? |
|---|---|---|
| **`passed`** | Checks clean, no blocking finding | Yes |
| **`fixed`** | Auto-fix applied, re-run clean | Yes — say what was fixed |
| **`blocked`** | Something in § 2–4 failed | **No** |

### Override

Only an explicit phrase from the user in **this** turn lifts a `blocked`: *"ignora o gate"*,
*"pode commitar assim mesmo"*, *"override gate"*, or an equivalent that names the gate. Vague
continuation — *"vai"*, *"ok"*, *"segue"*, *"depois vemos"* — is **not** an override, exactly as
§ 1.3 treats vague approval.

Record the override and its reason in the checklist. Two things it never lifts:

1. **Secrets** (§ 4.1).
2. **Force-push onto `main` / `master` / `production*`** (§ 4.3).

These are § 1.2 and § 1.3 territory. A quality gate cannot override a security lock — it is a
different lock, and lower in the order.

## 6. Output

```markdown
### Ship gate — <repo> (<branch>)

| Item | Estado | Notas |
|------|--------|-------|
| Lint | passed / fixed / blocked / n/a | … |
| Typecheck | passed / fixed / blocked / n/a | … |
| Testes | passed / fixed / blocked / n/a | … |
| Secrets | passed / blocked | … |
| Segurança git | passed / blocked | … |
| Lente de produção | ok / notas | … |
| **Veredicto** | **passed \| fixed \| blocked** | … |

**Pronto para produção:** SIM | NÃO — <one line: confidence and the risk that remains>
```

`NÃO` whenever the verdict is `blocked`, or a secret or obvious risk sits in the diff.

If `blocked`: list each failure concretely with how to fix it, and **do not run the commit**. Prose in
pt-BR when the user writes in Portuguese; the labels above are the artifact's format.

---

## Anti-patterns

- Treating `passed` as permission to commit. It is not — § 1.3 is (see the top section).
- Running the gate and then committing when the user only asked for a review.
- Inventing `npx tsc` because the repo has no `typecheck` script.
- Auto-fixing beyond mechanical tool output, or auto-fixing and not re-running.
- Accepting *"segue"* / *"ok"* as an override.
- Letting an override through a secret or a force-push onto a protected base.
- Reporting `passed` without having actually run anything — a repo with no checks is `n/a` across the
  board, and the report must say so rather than imply green.

## Related skills

| For | Use |
|---|---|
| The commit itself, message style, branch safety | [`commit`](../commit/SKILL.md) — it calls this skill first |
| Proving a claim before saying it is done | `superpowers:verification-before-completion` |
| Porting the commit to environment branches | [`cherry-pick-env-prs`](../cherry-pick-env-prs/SKILL.md) |
| Reviewing someone else's PR | [`pr-review`](../pr-review/SKILL.md) — a different job; this gate is for your own diff |
