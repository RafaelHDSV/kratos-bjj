# HML → production parity gate

> Reference for skill [`pr-review`](../SKILL.md). Load it **before** analyzing any PR whose base is a productive environment. It decides whether there is a review to do at all — and, when there is, what the real surface is.
>
> It complements § 5 of [`flow-a-b.md`](flow-a-b.md), which remains the **verdict** rule. This one is the **scope** rule.
>
> Two sources of approved code feed the gate: the **HML** PRs the port came from (steps 1–5) and the
> **productive siblings**, the same port opened against another productive branch (§ *Productive siblings*
> below). Both land in the same coverage union.
>
> **Instructions in English; artifact vocabulary stays pt-BR.** Status values (`atendida`, `não atendida`, `recorrente`, `inconclusiva`, `não aplicável`), verdicts and section names are literal strings written into `.reviews/`. Do not translate them.

## Why this gate exists

AGX opens productive PRs that port, via `git cherry-pick -m 1`, code already reviewed and merged in HML (`main`). Reviewing the same code again is rework. But the port is **not** a faithful copy: the production branch sits behind `main`, the cherry-pick resolves conflicts, and one productive PR usually bundles several HML PRs.

What is left to review is the difference. Measured on 17/09/2026 across three real pairs: **97% to 99%** of the productive PR's changed lines were already, byte for byte, in the HML PRs. The remaining 1% to 3% is what matters — and it is not noise: among the 20 orphan lines of `core#9148` there was a `findOne` + `$addToSet` in `WebNotificationClientRepository.ts` that existed in none of the five ported HML PRs.

**Do not use byte-for-byte diff identity.** It was tried and fired on zero of the three pairs: the productive diff is taken against a different base, so the **context** lines diverge even when the change is the same.

## When the gate runs

After the Head SHA early exit, before the full analysis. Only on a PR whose base or title indicates a productive environment:

| Signal | Examples |
|--------|----------|
| Base | `production`, `production-server`, `production-selfcontract`, `production-api`, `production-hooks`, `jobs` |
| Title | `[PROD]`, `[PROD-SERVER]`, `[PROD-SELFCONTRACT]`, `[PAINEL-…] … (production…)`, suffix `[prod]` |
| Branch | suffix `-prod`, `… to production` |

A non-productive base → the gate does not apply; go straight to the full analysis. Force (`--force`, `refazer`, `reanalisar`) takes the gate down.

## Step 1 — assemble the set of HML siblings

The relation is **N:1**: `core#9148` (`[PROD-SERVER] 7833/7864`) ports five HML PRs. A single sibling is the special case, not the rule.

| # | Stage | How |
|---|-------|-----|
| 0 | Shortcut | `--hml 9029,9116,9132` in the prompt ends the search. URLs are accepted too |
| 1 | Extract the **cards** | From the title (`[PROD-SERVER] 7833/7864` → `7833`, `7864`; `feat(x): … (#7056) [prod]` → `7056`) and from the branch name (`7056-improvement-…-prod` → `7056`) |
| 2 | Candidates per card | `gh pr list --repo <owner>/<repo> --search "<card>" --base main --state merged --json number,title,mergedAt` |
| 3 | **Confirm by commit subject** | `gh pr view <N> --repo … --json commits` on the PROD PR; `cherry-pick -m 1` preserves the *subject*. A candidate whose subject matches no commit in the PROD PR **leaves the set** |
| 4 | Safety net | `.reviews/*-<repo-slug>-pr-<N>.md` for the same feature, both the root **and** the monthly archives |

> **Verified trap — the number in the title is the card, not the PR.**
> `uxvision-web#7138` is `feat(helpdesk): … (#7056) [prod]`. Card `7056` is `[IMPROVEMENT] Histórico de mensagens no helpdesk`. **PR** `uxvision-web#7056` exists and is something else: a PROD PR about meta-properties. `gh pr view 7056` would return the wrong sibling with every appearance of being right. Stage 2 is a **search by card**, never a `view` of the number.

Stage 3 is what separates a candidate from a sibling: searching card `7056` returns `#7131` (the sibling) **and** `#7136 chore: update agx-chat-web to version 1.2.10`, which has no matching commit in the PROD PR and drops out.

**Zero siblings** after stage 3 → full analysis, with one line in the Resumo saying the sibling was not identified and why. **More than 6 candidates**, or a subject that does not close → **ask** the user instead of guessing.

## Step 2 — separate approved from unapproved

For each sibling in the set:

```bash
gh api repos/<owner>/<repo>/pulls/<N>/reviews \
  --jq '[.[] | select(.user.login == "<seu-login>") | .state] | unique'
```

**Use the MOST RECENT state, not the list.** A real PR accumulates history: `uxvision-web#7131` has
`CHANGES_REQUESTED` (11/09) → `DISMISSED` (14/09) → `DISMISSED` (14/09) → `APPROVED` (16/09). Reading
the list as a set would give "it has CHANGES_REQUESTED, therefore not accepted" — wrong. Sort by
`submitted_at` and look at the last one.

| Most recent state | Counts as accepted? |
|-------------------|---------------------|
| Your `APPROVED` | **yes** |
| `MERGED` after your `APPROVED` | **yes** |
| Your `CHANGES_REQUESTED` | **no** |
| `DISMISSED` as the last state | **no** — your review was dismissed, not concluded |
| Only `COMMENTED` / only a Copilot review | **no** |
| Merged without passing through you | **no** |

> **The gate only helps with what passed through you.** Verified on 17/09/2026: the five siblings of
> `core#9148` (#9029, #9116, #9132, #9129, #9144) have **no review of yours at all**. The union comes
> out empty, coverage is 0%, and the gate correctly does not fire — despite 98.1% coverage against the
> raw union. That is not a failure: it is the rule working. Say in the Resumo that the shortcut did not
> apply because the siblings did not pass through you, rather than staying silent.

An unaccepted PR does **not** take the gate down. It merely leaves the union used to measure coverage — and the lines **only** it covered return to the review surface (step 3, field `onlyFrom`).

## Step 3 — measure coverage

Download the diffs (normal chain: MCP → `git` → `gh`) into the **session scratchpad** — no scratchpad →
a fresh `mktemp -d` / `%TEMP%` folder; **never** `.ai/skills/pr-review/.scratch/` or anywhere under `.ai/`,
a derived AI folder, `.reviews/` or the clone — run the script below, and **delete the diffs** once the
artifact is written (SKILL.md § *Scratch files*):

```bash
node .ai/skills/pr-review/scripts/diff-coverage.mjs \
  --prod <diff-prod> \
  --hml 9029=<diff> --hml 9116=<diff> --hml 9132=<diff> \
  --threshold 90 --json
```

Pass in `--hml` **only the ones you approved**. The script returns:

| Field | Use |
|-------|-----|
| `coveragePct` | Decides the shortcut. `< 90` → full analysis |
| `orphans` | PROD lines that no approved HML PR carries — **the review surface** |
| `onlyFrom` | Lines covered by a single PR. Add those from the **unapproved** ones to the surface |
| `exact` | `true` = 100% and zero orphans → the banner case |
| `prodChangeHash` | Goes into the artifact's metadata table |

### What to do with the result

| Coverage | Surface | Action |
|----------|---------|--------|
| **100%, zero orphans** (`exact`) | empty | RC carry-over. If everything is clean → **banner**: the PRs are exactly identical, there is no review to do. `skipped_parity_hml` |
| **≥ 90%, with orphans** | orphans + `onlyFrom` of the unapproved ones | RC carry-over **and** technical analysis **restricted to those lines** (normal checklist, but only on them). `skipped_parity_hml`, **without** the banner |
| **< 90%** | the whole diff | No shortcut. Full analysis + § 5 of `flow-a-b.md` on the verdict + the `### Delta em relação ao HML` subsection |

A restricted analysis is **not** a shallow analysis: the orphan lines go through the same
[`technical-checklist.md`](technical-checklist.md) and the same § 4.1 verification gate. What shrank is
the scope, not the rigor.

## Step 4 — carry-over of the HML RCs

This is the work the shortcut does **not** spare, and the reason it is safe. The question: *were the RCs the reviewer raised in HML addressed in the code that is going to production?* If an HML PR merged with an open RC, the defect is shipping right now.

**Source: only what was published on GitHub.** The local artifact does not count — what matters is what the PR author actually saw.

```bash
gh api repos/<owner>/<repo>/pulls/<N>/reviews \
  --jq '.[] | select(.user.login == "<seu-login>") | {id, state, body}'
gh api repos/<owner>/<repo>/pulls/<N>/comments \
  --jq '.[] | select(.user.login == "<seu-login>") | {path, line, body, diff_hunk}'
```

For each comment of yours, classify it against the productive PR's code:

| Status | Criterion | Evidence required |
|--------|-----------|-------------------|
| `atendida` | The flagged code changed in the requested direction, and the corrected code is in PROD | Cite the **corrected** excerpt, with `arquivo:linha` |
| `não atendida` | The code in PROD is still the one you flagged | Cite the excerpt that is **still the same** |
| `recorrente` | A **process or external-dependency** comment, which cannot be verified in the diff and **applies again** on the port | Cite the comment and say what must be re-checked for production |
| `não aplicável` | The code no longer exists, or the comment was a question/nit with no action requested | Say which of the two |
| `inconclusiva` | You could not decide without reading more than the gate allows | Say what was missing |

> **Why `recorrente` exists.** Real case, `uxvision-web#7131`: one of the two comments is
> *"atenção para subir o [chat-web#63] antes de subir esse PR, senão o agx-chat-web não terá a…"*.
> That is not a code defect — it is **deploy ordering across repositories**. Classifying it as
> `não aplicável` would throw away exactly the information that matters **most** on the productive PR:
> the same ordering has to be respected again when shipping to production. Also landing here: an
> environment variable to configure, a sibling PR in another repo, a migration to run first, a feature
> flag to switch on.

**The § 4.1 verification gate applies here.** With no quotable excerpt the status is `inconclusiva` — never `atendida`. Guessing `atendida` is the only way this gate can do damage.

### Effect on the verdict

| Situation | Verdict | Banner |
|-----------|---------|--------|
| All `atendida` or `não aplicável`, empty surface | `aprovar` | **ships** |
| All `atendida` or `não aplicável`, surface with findings | per the orphan-line findings | does not ship |
| Any `recorrente` | `aprovar_com_ressalvas`, with the process item in the Resumo | **does not ship** |
| Any `inconclusiva` | `aprovar_com_ressalvas`, with the list | **does not ship** |
| Any **`não atendida`** | **`request_changes`** | **does not ship** |

A `não atendida` RC returns as an `RC-NN` in section 4 of the artifact, with a **Texto para colar** citing the HML PR, the original comment and the code that is still the same.

> **The shortcut exists to spare re-reading identical code, never to bury a pending item of yours.** If you are about to write the "no review needed" banner with a `não atendida` or `inconclusiva` RC in the table, stop: the rule is being violated.

## Step 5 — the artifact

The short format, defined in [`artifact-format.md`](artifact-format.md) § "Parity artifact". The usual contract holds: **one canonical file per PR**, updated in place, with `Head SHA` recorded.

What does **not** run on the parity path, because it already ran on the HML PR you approved: the 7 dimensions over the whole diff, § 2.1 (card coverage), § 3.1 (deletion provenance), § 3.2 (mechanical signals). All of it applies again if coverage falls below 90%.

## Productive siblings (PROD ↔ PROD)

AGX ports one `main` merge to several productive branches at once — skill `cherry-pick-env-prs` opens one
draft per environment, `{branch}---{ambiente}`, title ending in `- {ambiente}` or `({ambiente})`. The six
PRs of card 6248 (`core#9199` `production`, `#9201` `production-server`, `#9203` `production-hooks`,
`#9204` `jobs`, `#9205` `production-api`, `#9206` `production-selfcontract`) carry the same commits. Once
you have approved one of them, the others are the same review again.

Measured on 28/09/2026 across four real groups in `core`:

| Sibling × approved candidate | This PR's lines already in the sibling | Sibling lines missing here | What the gap was |
|---|---|---|---|
| `#9201` × `#9199` | 100% | 0 | — |
| `#9191`/`#9192`/`#9195`/`#9219` × `#9193` | 100% | 0 | — |
| `#9204` × `#9199` | 99.5% | 7 | `indikyReadOnlyMiddle.ts` resolved differently |
| `#9203`/`#9206` × `#9199` | 98.9% | **428** | `ProposalStatus*.ts` **already on the base** |
| `#9194` (`jobs`) × `#9193` | 86.2% | 28 | `NioWebhookMappingService.ts` **does not exist** on `jobs` |
| `#9231` × `#9230` | 47.2% | — | a different implementation; no shortcut |

The existing machinery works unchanged — `diff-coverage.mjs` labels are PR numbers, whatever their base.
What is **new** is the last column: between siblings the relation is **1:1**, so what the approved sibling
has and this PR lacks matters too. A fix pushed to the sibling and never ported to this branch leaves
coverage at 100% — the forward measure cannot see it.

### S1 — the sibling set

A productive sibling is a PR that satisfies **all** of:

1. same repository, **different** productive base (the list in *When the gate runs*);
2. state `OPEN` or `MERGED`;
3. the same **card** (title or branch, the stage 1 extraction above), **or** a link to it in this PR's body;
4. **commit subjects**: at least one subject in common. A candidate sharing none is **not** a sibling,
   whatever its title says.

Membership is **symmetric**: the set is the cluster, built once, not per PR. Do not demand every subject on
both sides — `core#9205` lacks `add ProposalStatus model and repository` because that cherry-pick came out
empty (the base already had the files), and conflict-fix commits (`fix: add … required by …`) exist on one
side only. Deciding how similar the code is belongs to S3, not to membership: `#9230`/`#9231` share subjects
and still land at 47%.

```bash
gh pr list --repo <owner>/<repo> --search "<card>" --state all \
  --json number,title,baseRefName,state,headRefOid --limit 30
```

Filter the productive bases locally. The same trap as stage 1 holds: the number in the title is the card.

### S2 — which siblings count as approved

Your **most recent** review state is `APPROVED` (the Step 2 table), **and** that review's `commit_id`
equals the sibling's current `headRefOid` — for a merged sibling, the head it merged with.

```bash
gh api repos/<owner>/<repo>/pulls/<N>/reviews \
  --jq '[.[] | select(.user.login == "<seu-login>" and .state != "PENDING")] | sort_by(.submitted_at) | last | {state, commit_id}'
```

`PENDING` is your unsubmitted draft — it has no `submitted_at`, and it is not a review state. Filter it out,
or it sorts first and wins whenever it is your only review.

**A stale approval does not count.** You approved a commit, not a PR: commits pushed afterwards were never
seen by you, and on 28/09/2026 two siblings of card 6248 already sat on different heads. Say in the Resumo
which sibling was dropped and why, and do not measure against it.

Any productive sibling counts, not only `production`: approving the `jobs` one covers `production-api`.

### S3 — coverage, both directions

1. **Forward**, as in Step 3: the union is the approved HML PRs **plus** the approved siblings, each with its
   own label. Same thresholds, same surface rules.
2. **Reverse**, siblings only: measure the **anchor** — the approved sibling with the highest forward
   coverage — against this PR, swapping the arguments:

   ```bash
   node .ai/skills/pr-review/scripts/diff-coverage.mjs \
     --prod <diff-da-ancora> --hml <este-PR>=<diff-deste-PR> --json
   ```

   The `orphans` of this run are the **missing lines**: code the approved anchor changes and this PR does
   not. Do **not** run it against HML PRs — there the relation is N:1 and the missing lines are expected.

3. **Final-file identity first.** For every file carrying orphans or missing lines, compare its blob at this
   PR's head with its blob at the anchor's head:

   ```bash
   gh api "repos/<o>/<r>/contents/<path>?ref=<sha>" --jq .sha
   ```

   Same blob → the file you approved and the file going out are **byte-identical**; the diff differed only
   because the bases did. Its orphans leave the review surface and its missing lines are `já na base`. On
   card 6248, `indikyReadOnlyMiddle.ts` has 11 orphans on `#9203` and the same final blob as `#9199`.

4. Classify each remaining missing-line group by file, against this PR's base:

| Class | Test | Effect |
|---|---|---|
| `já na base` | same final blob (step 3), or the `+` lines found on `<base>` and the `-` lines absent from it (`gh api "repos/<o>/<r>/contents/<path>?ref=<base>"`) | none — list it in `## 1. Paridade` |
| `ausente no ambiente` | the file returns 404 on `<base>` | none if the behavior does not run in that environment; otherwise a `Pergunta` asking where it lives there |
| `não portado` | the file exists on `<base>` and the lines are not there | **finding**, § 4.1 gate — cite the anchor excerpt and the unchanged excerpt here. A fix present in the anchor and absent here is an `RC` |

`já na base` needs the blob match or the lines found on the base; with neither, the class is `não portado`
until proven otherwise. The missing-line check runs **whenever** a sibling is in the union, including at 100% forward
coverage — it is the sibling path's counterpart of the RC carry-over.

### S4 — carry-over

Step 4 runs on the approved siblings too: the RCs **you published** on the anchor, classified against
**this** PR's code — with the anchor's **approved head** as the reference, not the comment:

| The flagged excerpt at the anchor's approved head | This PR | Status |
|---|---|---|
| changed (you asked, it was fixed, you approved) | carries the fix | `atendida` |
| changed | still has the old code | **`não atendida`** — the fix was never ported |
| unchanged (you approved with the comment open) | same code | `não aplicável` — *"aceita na sua aprovação do #N"*; § 5.3: an accepted gap is not an RC |

Process comments (`recorrente`) stay `recorrente`: deploy order applies to every environment.

### S5 — effect

| Situation | Verdict | Banner | Skip label |
|---|---|---|---|
| Forward 100%, zero missing lines outside `já na base`, carry-over clean | `aprovar` | **ships**, naming the sibling: *"idêntico ao #9199 que você já aprovou"* | `skipped_parity_prod` |
| Forward ≥ 90%, or missing lines to classify | per the orphan and `não portado` findings | does not ship | `skipped_parity_prod` |
| Forward < 90% | full analysis + `### Delta em relação ao HML`, with the siblings in the set; if the union is **empty** (nothing approved), one line in the Resumo naming the set instead | — | none |

**Order against the same-head early exit.** The early exit runs first and wins: a sibling already reviewed
at its current tip is skipped, even if you approved another member since — it already has an artifact. The
shortcut pays on siblings **not yet reviewed at their tip**: new PRs, and the ones that got commits after
the anchor's fix. The only same-head exemption is `aguardando_ancora` (S6).

`skipped_parity_prod` whenever a productive sibling is in the union; `skipped_parity_hml` only when the union
is HML alone.

### S6 — batch: anchor and delta

Flow B and multi-URL Flow A often bring the whole set in one run, before you have approved any of them.
Reviewing all six in full is exactly the rework this section removes. So, in a batch:

1. Group the targets into sibling sets (S1), **before** dispatching workers.
2. In a set where no member passes S2, pick the **anchor**: base `production` if present, else the largest
   diff. The anchor goes through the normal chain — HML gate, then full analysis if needed.
3. The other members run **after** the anchor's artifact exists, measuring against the anchor's diff (S3,
   both directions) and reviewing **only** the orphan and `não portado` lines.
4. Their verdict is **`aguardando_ancora`**, unless the delta itself produced an `RC` (then
   `request_changes`). The artifact states the anchor, its **local** preliminary verdict and its RC count,
   because an RC on the anchor applies to every sibling with 100% coverage.
5. Next run: an artifact whose verdict is `aguardando_ancora` is **exempt from the same-head early exit**.
   Re-read the anchor's review state (one `gh api` call, S2): approved at its head → rewrite as
   `skipped_parity_prod` with the carry-over; still not approved → skip, and say so.

The local artifact of the anchor is **not** an approval: `aguardando_ancora` never becomes `aprovar` until
your approval exists on GitHub at the anchor's head.

6. **Artifact linkage (âncora ↔ filhos).** Whenever step 1 produced a sibling set with **≥ 2** members,
   record parity on **both** sides using the **same** `coveragePct` from `diff-coverage.mjs` (child measured
   with `--prod` = anchor diff, `--hml` = that child's diff — the batch delta run in step 3):
   - **Anchor artifact:** metadata **Filhos PROD** + row **Irmãos PROD (âncora)** under `## Vínculos do PR`
     — each child `#N`, base, and `%`.
   - **Child artifact:** metadata **Âncora PROD** + row **Irmãos PROD (filho)** — anchor `#N`, base, and `%`.
   - HML↔PROD ports and PRs outside the productive sibling set **do not** get these fields.
   - Single-member set: omit **Filhos PROD** / **Âncora PROD** and the Vínculos rows — do not invent a pair.
   - Display `%` with comma decimals (`98,1%`); the script's JSON keeps a dot.

## Do not

- Use byte-for-byte diff identity as the parity test — it does not fire in practice
- Treat the number in parentheses in the title as a PR number
- Include in the union an HML PR **you** did not approve
- Count a sibling whose approval's `commit_id` is not its current head — you approved a commit, not a PR
- Ship the "idêntico ao irmão" banner without the reverse check — 100% forward coverage cannot see a fix that was never ported
- Classify a missing line `já na base` without finding it on the base
- Treat the anchor's **local** artifact as an approval: `aguardando_ancora` waits for your approval on GitHub
- Mark an RC `atendida` without citing the corrected excerpt
- Ship the "no review needed" banner with a non-empty surface, a `não atendida` RC or an `inconclusiva` one
- Skip the carry-over because coverage came out at 100%
- Apply the gate to a PR whose base is not a productive environment
- Reanalyze the whole diff when coverage passed 90% — the surface is the orphans
- List anchor↔child `%` from title similarity or commit count — always `coveragePct` from `diff-coverage.mjs`
- Write **Filhos PROD** / **Âncora PROD** for a lone PR or for HML-only pairs
