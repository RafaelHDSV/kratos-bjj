# Sources — how to reach, search and date each one

Read before the first lookup. It is loaded on demand so the skill body stays small.

## 1. Resolve the path

Never hard-code an absolute path — the hub runs on more than one machine. Stop at the first that reads.

| Source | Resolution order |
|---|---|
| `agx-docs.wiki` | `$AGX_DOCS_WIKI_PATH` → `<workspace-root>/agx-docs.wiki` → remote <https://github.com/AGX-Software/agx-docs/wiki>: ask the user to clone it, never clone it yourself |
| `agx-feat-map-guides` | [`feat-map-consult`](../../feat-map-consult/SKILL.md) § 1 |
| Board templates | `<workspace-root>/board/.github/ISSUE_TEMPLATE/` → `gh api repos/AGX-Software/board/contents/.github/ISSUE_TEMPLATE` (read-only) |
| Board live practice — the types, labels and projects cards actually get | `gh issue list` / `gh api graphql` on `AGX-Software/board`, read-only, one query of at most 30 issues |
| Product clones | `<workspace-root>/<repo>/` — `core`, `auto-x-web`, `uxvision-web`… |
| Which clone holds a product | Grep the function, model or route the wiki page names across the workspace clones; or feat-map `repositories/_index.md` |
| Roster (nickname → login) | [`.opencode/references/roster-agx.md`](../../../references/roster-agx.md) |
| Profiles | `<workspace-root>/.perfils/<login>.md` — schema in `.perfils/README.md` |
| Team survival | `<feat-map>/docs/team-survival/teams/<team>/` |
| Process facts with no other source | [`processo-agx.md`](processo-agx.md) |

A source that does not resolve is `UNCERTAIN: <fonte> indisponível` — answer with the rest, never
block.

## 2. Date every source before trusting it

Two dates, two meanings:

| Date | Command | Tells you |
|---|---|---|
| Content | `git -C <clone> log -1 --format=%ci -- <file>` | How old the page or file is — the date **Fontes** cites for a wiki page |
| Copy | `git -C <clone> log -1 --format=%ci` | How current the local clone is |

| Source | Copy older than 30 days |
|---|---|
| Wiki, board | Say the date in **Fontes**. For the board, prefer the remote via `gh api` |
| Product clone | Say the date, and confirm each cited file on the remote: `gh api repos/AGX-Software/<repo>/contents/<path>?ref=<branch>` (read-only) |
| Feat-map pack | Compute freshness — `feat-map-consult` § 2 |
| Profile | Say so and suggest `/new-task refresh-profile <dev>` — never generate one |

Do not `git pull` or `git fetch` a clone to freshen it: that changes the user's working copy.

## 3. Search the wiki — three steps, at most three pages

1. **Index.** `Home.md` links pages by section; a few entries carry a `>` line of keywords. Grep it for
   the term first. It does not count toward the three pages.
2. **File names.** Pages carry product prefixes — `ECP-FUNÇÃO`, `EGI`, `EGC`, `Afinz`, `Crefaz`,
   `SelfContract`. The separator in many names is `‐` (U+2010), **not** an ASCII hyphen: match the
   term, never the separator.
3. **Content.** `grep -ril` across the wiki, subfolders included. Rank by the question's concept terms
   (`status`, `valor sistêmico`, `prazo`), not by the product name alone — product-name hits favor
   generic pages. Open the top three at most.

Two traps:

- **Accents.** `grep -i` does not fold them. Search `simula[cç][aã]o`, not `simulação`.
- **Draft pages.** A page titled `(A-REVISAR)` is a draft — cite it as such, never as the rule.

AGX vocabulary (corban, averbação, convênio, origem…) is defined in `Dicionário-de-Termos.md`.

## 4. Confirm in a product clone

- The clone has `docs/context.md` → use it as the router (§ 1.1). A `docs/` without it → grep it for
  the term; no hit, move on.
- Confirm a rule by its constant, field or message: `grep -rn` and cite `path:linha`.
- **A question about production** — a symptom, or what runs today: production runs on environment
  branches (`production`, `production-server`, `jobs`…; `git -C <clone> branch -r` lists them), not on `main`. Read the cited file there — `git -C <clone> show origin/<branch>:<path>` or
  `gh api …/contents/<path>?ref=<branch>` — and name the branch in **Fontes**.
- Read only. Do not install, build or run anything to answer a question.

## 5. People

- **Roster** — resolves a nickname to a login. A nickname is never a login.
- **Profile** — `## Features / áreas por atuação` and `## Repositórios por atuação` are the evidence.
  Cite the cards behind a line, not its aggregate count: one feature line can merge unrelated cards.
  A stale profile goes in an `UNCERTAIN` line with the `/new-task refresh-profile <dev>` suggestion.
- **Git history** — `git -C <clone> log --format='%an %ad' --date=short -- <area path>`. Only commits
  about the domain are evidence; lint, prettier, i18n or logger sweeps across many modules are not. A git
  author with no roster match is `UNCERTAIN`, never guessed.
- **Team survival** — `README.md`, `repos-map.md`, `handoff.md` per team. Files with a date in the name
  (`vacation-coverage-<date>.md`) are valid only for that period.
