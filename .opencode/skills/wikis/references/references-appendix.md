# References appendix — resolving `#NNNN` into a real page

> **Source:** adapted from `agents/references.md` and `scripts/fetch-issues.{sh,ps1}` of
> [`abertanha/md-to-wiki-docs-skills`](https://github.com/abertanha/md-to-wiki-docs-skills) (MIT).
> Full provenance: [ATTRIBUTION.md](../../../ATTRIBUTION.md).

## When to run this

The user asks for issue/PR references in the docs, **or** the sources are full of bare `#NNNN`
numbers and the reader will not know what they mean.

Offer it when the scan in § 1 finds more than a handful. A generated wiki where every spec says
"conforme #7620" and nothing says what #7620 *is* forces the reader back to GitHub — which is the
thing the wiki was built to avoid.

Skip it entirely when: the docs have no issue references, the repo is private to someone who will not
read the wiki, or the user says no. Do not enrich a public site with internal ticket titles without
asking — see § 5.

## 1. Find the references

```bash
grep -rhon '#[0-9]\{3,\}' <SOURCES>/*.md | sed 's/.*#//' | sort -un
```

Three digits or more, deliberately: `#1` and `#42` in prose are usually not tickets, and a markdown
heading `# 3. Setup` would match a looser pattern.

**Which repo do they belong to?** This is the question that gets guessed wrong. Ask, do not infer:

- AGX specs usually mean `AGX-Software/board` — the card, not the code repo.
- A spec living inside a product repo may mean that repo's own issues.
- A spec may mix both, and then each number needs its owner.

If the sources are mixed, resolve against the board first and report the misses; a number that is not
a board card is usually a PR in the product repo.

## 2. Fetch them

```bash
node .opencode/skills/wikis/scripts/fetch-issues.mjs AGX-Software/board 7620 7417 6248
```

Caches to `.specs/issues/cache/<number>.json`, so re-running a build costs nothing. `--refresh` to
re-fetch, `--cache <dir>` to move the cache.

One line per number:

| Status | Means | Do |
|---|---|---|
| `OK` | Fetched | Use it |
| `CACHED` | Already on disk | Use it. Re-run with `--refresh` if the build is about state |
| `MISSING` | Not in that repo | Wrong repo, or a number that was never a ticket. Say so; do not invent a title |
| `AUTH` | `gh` missing or not authenticated | Report once, build without the appendix, do not retry per number |
| `ERROR` | Anything else | Report with the reason |

**Read-only.** This resolves references; it never comments, labels or edits anything
([git-github.mdc](../../../rules/git-github.mdc)).

## 3. What to include per reference

| Element | From | Note |
|---|---|---|
| Number + title | `number`, `title` | The official title, never a paraphrase |
| State | `state`, `closedAt` | `aberto` / `fechado em DD/MM/YYYY` |
| Link | `url` | Always — the appendix is a jumping-off point, not a replacement |
| Labels | `labels[].name` | Only when they carry meaning for the reader |
| Key comments | top of `comments` | At most 3, as blockquotes with `— @author`. Skip entirely for a public site |

**Do not paste the whole body.** An appendix that reproduces every ticket is a worse version of
GitHub. One or two sentences of context, then the link.

## 4. Where the appendix goes, per format

| Format | Location |
|---|---|
| **MkDocs** | `docs/referencias.md`, added to `nav` as the last entry |
| **Swagger / OpenAPI** | A standalone `referencias.html` beside the spec, plus `externalDocs` on the endpoints that cite a ticket |
| **GitHub Wiki** | `Referencias.md` as its own page, linked from the sidebar |
| **DokuWiki** | `referencias:start.txt` — its own namespace |
| **PDF** | Last chapter, before the back matter |

Inside the body text, turn the bare `#7620` into a link to the appendix entry on **first mention per
page**, and leave later mentions as plain text. Same rule the daily uses: link once, then stop.

## 5. Before enriching a site that leaves the company

An issue title can carry a client name, a vulnerability, a deadline or an internal decision. The bare
number leaked none of that; the appendix does.

Ask before generating the appendix when the output is a **public** site, and apply
[security-secrets.mdc](../../../rules/security-secrets.mdc): no tokens, no credentials, no personal data from a ticket body
or comment. When in doubt, ship the number and the link without the title — the reader with access
still gets there, and the reader without it was never meant to.

## 6. Output shape

```markdown
# Referências

Cards e PRs citados nesta documentação. Resolvidos em DD/MM/YYYY.

## [#7620 — TORQ white-label no Auto-X](https://github.com/AGX-Software/board/issues/7620)

**Estado:** aberto · **Labels:** `Consórcio`

Uma a duas frases de contexto — por que este card aparece na documentação.

> Comentário mais relevante, se houver e se o destino for interno.
> — @login

---

## [#7417 — …](…)
…
```

Close the build report with: how many references were found, how many resolved, and the ones that did
not — by number and status. A silently missing reference is worse than a listed failure, because the
reader cannot tell the appendix is incomplete.
