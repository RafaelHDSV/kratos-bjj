---
name: open-pr
description: >-
  Opens a GitHub pull request from a compare URL or branch, fills the PR body
  from the target repository pull_request_template, assigns the requester, and
  adds the best-matching label. Use when the user asks to open/create a PR or
  sends a github.com/compare link.
---

Follow [CLAUDE.md § 1.3 Git and GitHub](../../CLAUDE.md). **Creating the PR is a GitHub write** — run only when the user explicitly asks (e.g. “open a PR”, “create the PR”, compare link plus clear intent to open).

# Open pull request

## PR title

The title is **`[<card>] <card title>`**: the board card's number in brackets, a space, then the card's title copied verbatim.

1. Card number: numeric prefix of the head branch (`7965-conexia-…` → `7965`); otherwise the `[NNNN]` / `NNNN-` prefix in the commits on `base..head`.
2. Card title: `gh issue view <N> --repo AGX-Software/board --json title -q .title`.
3. Title = `[<N>] ` + card title, trimming only trailing whitespace and a trailing `.`.

| Card #7965 title | PR title |
|---|---|
| `[CONEXIA] Ativar a Lógica de Critérios do simulador em "Outras Ofertas da V1 para V2" .` | `[7965] [CONEXIA] Ativar a Lógica de Critérios do simulador em "Outras Ofertas da V1 para V2"` |

No card number in the branch or commits → ask the user which card it is before creating the PR.

## PR body (template)

The body **is** the template of **the repository where the PR will be opened**, filled in: its sections, in its order, ending at the template's last section. Load it from:

1. Local clone under `repos/<repo>`: `.github/pull_request_template.md` (or `.github/PULL_REQUEST_TEMPLATE.md`).
2. No clone: `gh api repos/<owner>/<repo>/contents/.github/pull_request_template.md --jq .content | base64 -d` (adjust the filename if the repo uses another file under `.github/`).

**Fill in** each section from the diff and commits (`n/a` only where there is nothing to say).

**Section 🔗 Pull Requests (Links)** — when the repo template has FE/BE link slots:

| Belongs in §2 Links | Belongs in §3 Descrição (or Adaptações) |
|---|---|
| **Only** draft/production PRs **deste deploy** that must ship together (URLs completas `https://github.com/…/pull/N`) | PRs/commits **cherry-pickados** da `main`, SHAs de merge, o que **já estava** na base do ambiente |
| Irmão FE↔BE do mesmo card (ex.: core `production` ↔ uxvision `production`) | Histórico “Main: #6803, #7103…” |
| `n/a` no slot que não existe neste repo (só BE, só FE) | Texto genérico (“PRs irmãos para production”) — **proibido** |

Do **not** list branch gaps (“repo não possui production-selfcontract”) unless the user asked for deploy notes about that gap.

Repo with **no** template → Summary + Test plan (checklist) + diff context, matching recent PRs (`gh pr list --limit 5`). That is the only case for the "bullet summary, test plan checklist" shape in [CLAUDE.md § 1.3](../../CLAUDE.md).

URL parsing, board issues, and labels: [references/compare-url-and-labels.md](references/compare-url-and-labels.md).

## Typical input

GitHub compare URL, for example:

`https://github.com/AGX-Software/core/compare/my-branch--main?expand=1`

Also valid: explicit `owner/repo`, `base`, `head`, or a local branch already pushed.

## Checklist

```
- [ ] Parse owner, repo, base, head
- [ ] Open PR for head→base already exists? → report URL, stop
- [ ] Load target repo pull_request_template
- [ ] fetch + log/diff base..head (clone under repos/<repo> when available)
- [ ] Title: `[<card>] <card title>` from the board card
- [ ] Body: the template's sections, filled, ending at its last section (or fallback when the repo has none)
- [ ] gh pr create
- [ ] gh pr edit --add-assignee (requester)
- [ ] gh pr edit --add-label (one label that exists on the repo)
- [ ] Reply with PR URL, assignee, and chosen label
```

## Commands

Resolve requester login (default):

```bash
gh api user -q .login
```

Create (large body: temp file **inside the clone**, delete afterward):

```bash
gh pr create --repo <owner>/<repo> --base <base> --head <head> \
  --title "<title>" --body-file "<path-temp.md>"
```

After create (required):

```bash
gh pr edit <N> --repo <owner>/<repo> --add-assignee <login>
gh pr edit <N> --repo <owner>/<repo> --add-label "<label>"
```

PowerShell: same as `--body-file`; avoid huge inline bodies.

Draft: only if the user asks (`--draft`). Otherwise a normal PR.

Push: only when `head` is missing on the remote and the user explicitly authorizes push.

## Related

- Commits before the PR: skill [commit](../commit/SKILL.md)
- Environment ports / drafts: skill [cherry-pick-env-prs](../cherry-pick-env-prs/SKILL.md)
- Review after open: skill [pr-review](../pr-review/SKILL.md) (read-only on GitHub)

Alternate assignee: resolve nickname via [roster-agx.md](../../references/roster-agx.md) (e.g. “assignee for davi” → `DaviSanttos`).
