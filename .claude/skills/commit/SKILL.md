---
name: commit
description: >-
  Use when the user asks to commit, save changes with git commit, or write a
  commit message. Follow git-github rule; analyze diff and git log before committing.
---

# Git commit (workspace)

Follow [CLAUDE.md § 1.3 Git and GitHub](../../CLAUDE.md) first. **Only commit when the user explicitly asks.**

## Two locks, in order

| Lock | Question | Answered by |
|---|---|---|
| **Permission** | May I commit at all? | **Only the user**, explicitly, in this message — § 1.3 |
| **Quality** | Is this diff fit to commit? | [`ship-gate`](../ship-gate/SKILL.md) |

Permission first. With no explicit request there is nothing to gate — do not run the gate "just to
check" and do not commit.

Once the user has asked: run [`ship-gate`](../ship-gate/SKILL.md) **before** `git commit`.

- **`passed`** / **`fixed`** → commit.
- **`blocked`** → **do not commit.** Report what failed and let the user decide. Only an explicit
  override in this turn ("ignora o gate", "pode commitar assim mesmo") lifts it — and it never lifts a
  secret in the diff or a force-push onto a protected base.

A `passed` verdict is **not** permission. It never substitutes for the user asking.

## Before committing

Run in parallel:

```bash
git status
git diff
git log -5 --oneline
```

- Do not commit `.env`, credentials, or secrets.
- Match commit message style to recent `git log` of the repo.
- Message: 1-2 sentences focused on **why**, not a file list.

## Branch safety

```bash
git branch --show-current
```

- Do not commit on `main`/`master` unless the user explicitly asked.
- Do not `git push --force` on `main`/`master`.
- Do not use `git commit --amend` unless user asked and commit was not pushed.
- Do not skip hooks (`--no-verify`) unless user asked.

## Commit command

Pass message via HEREDOC (PowerShell: equivalent safe quoting):

```bash
git add <relevant-files>
git commit -m "$(cat <<'EOF'
Why this change matters.

EOF
)"
git status
```

## Optional conventions

If the repo already uses conventional commits (`feat:`, `fix:`), follow that pattern. Do not impose Sentry-specific types or footers unless the repo already uses them.

## Issue references

If the user or branch names an issue (e.g. board `#7394`), mention it in the message when it helps traceability.

## After failed hook

If pre-commit hook fails: fix the issue and create a **new** commit — do not amend unless rules above allow it.

## Related skills

| For | Use |
|---|---|
| The quality checks this skill runs first | [`ship-gate`](../ship-gate/SKILL.md) |
| Porting the commit into environment branches | [`cherry-pick-env-prs`](../cherry-pick-env-prs/SKILL.md) |
