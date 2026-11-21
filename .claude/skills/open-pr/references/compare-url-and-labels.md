# Compare URL and labels (AGX)

## Compare URL

Common forms:

| Format | Example |
|--------|---------|
| `compare/{head}--{base}` | `.../core/compare/7861-feature-foo--main` |
| `compare/{base}...{head}` | `.../core/compare/main...feature-branch` |

Extract `owner`, `repo`, `base`, and `head` from the URL. Decode `%C3%A7` and similar encodings.

Validate with:

```bash
git -C <clone> fetch origin
git -C <clone> log origin/<base>..origin/<head> --oneline
git -C <clone> diff origin/<base>...origin/<head> --stat
```

Local clone: repo directory under `repos/` with the same name (`core`, `uxvision-web`, …).

## Existing open PR

```bash
gh pr list --repo <owner>/<repo> --head <head-branch> --base <base> --state open
```

If one exists, report its URL and **do not** duplicate (unless the user explicitly asks).

## Issue (AGX repos with a card section)

When the template asks for an issue and the branch or title has a numeric prefix (`7861-…`, `[7861]`):

- `https://github.com/AGX-Software/board/issues/<N>`

This URL replaces whatever placeholder link the template carries (the `core` template ships `[XXXX](https://github.com/orgs/AGX-Software/projects/XXXX)` → `[7965](https://github.com/AGX-Software/board/issues/7965)`).

Do not confuse this with issue/PR `#N` in the target repo itself.

## Title

`[<card>] <card title>` — the recipe is in [SKILL.md § PR title](../SKILL.md#pr-title).

No AI/tool attribution in title or body ([CLAUDE.md § 1.3 Git and GitHub](../../../CLAUDE.md)).

## Label

```bash
gh label list --repo <owner>/<repo> --limit 100
```

Pick **one label that already exists** on the repo — e.g. `UX Vision`, `Plataforma`, `dependencies`, `Infraestrutura`.

Heuristic: domain from changed paths and repo name; when unsure, the label that best matches the majority of touched files.

## Assignee

```bash
gh api user -q .login
```

Another dev: [roster-agx.md](../../../references/roster-agx.md).

```bash
gh pr edit <N> --repo <owner>/<repo> --add-assignee <login>
gh pr edit <N> --repo <owner>/<repo> --add-label "<label>"
```
