---
name: feat-map-consult
description: >-
  Use before answering what an AGX feature does, which repos it touches, what its APIs
  or events are, or who talks to whom — and before triaging a ticket, recommending a card,
  reviewing a PR or writing an .issues/ proposal about AGX product code. Consults
  agx-feat-map-guides, the company knowledge source of truth (FEAT / REPO / CONV / ADR /
  LESSON), pack-first. Read-only; marks UNCERTAIN instead of inventing.
---

# Feat-map consult — the company's knowledge source

> **Source:** adapted from [`feat-map-consult`](https://github.com/AGX-Software/uxtech-kit)
> (AGX-Software/uxtech-kit). Full provenance: [ATTRIBUTION.md](../../ATTRIBUTION.md).

A **thin** skill: it does not copy the brain, it points at it and brings back the minimum. The source of
truth is [`agx-feat-map-guides`](https://github.com/AGX-Software/agx-feat-map-guides) — ~1765 feature
documents, 146 context packs, a conversation graph and an inventory of 89 org repos.

**Read-only, always.** This skill never writes to the feat-map. Capturing new knowledge there is that
repo's own workflow, run from inside it.

## When it earns its cost

| Situation | Consult? |
|---|---|
| "what does feature X do", "which repos does X touch", "what are X's APIs/events" | **Yes** |
| Triaging a ticket, recommending a card ([`ticket-triage`](../ticket-triage/SKILL.md), [`new-task`](../new-task/SKILL.md)) | **Yes** — resolve the card to a `FEAT-*` first |
| Writing an `.issues/` proposal about AGX product code (§ 2.2 sections 2, 3, 9) | **Yes** |
| Reviewing a PR that touches a known feature | Yes, for `known-issues.md` and `lessons/` |
| Branding, logo, daily, LinkedIn, wiki, spec card for a personal project | **No.** There is nothing there to consult |
| A typo, a rename, a syntax question with no system impact | **No** |

There is deliberately **no always-on rule** forcing this consult. Its trigger is the request, and a rule
with no `globs` would cost context in every session — including the ones where the feat-map has nothing
to say. This is the trap `.ai/README.md` records under "a rule with no `globs` becomes always-on in
Claude Code" — the hub README is not copied into the generated folders, so read it in the hub.

## 1. Resolve the path

In order; stop at the first that reads:

1. `$AGX_FEAT_MAP_PATH`, if set and readable.
2. A sibling in the workspace: `<workspace-root>/agx-feat-map-guides` — this is where the clone lives today.
3. Any multi-root workspace folder named `agx-feat-map-guides`.
4. Remote: <https://github.com/AGX-Software/agx-feat-map-guides>. Ask the user to clone it; do **not**
   clone it yourself — that is a repo-level action they did not request.
5. Unreachable → `UNCERTAIN: feat-map indisponível`, and **answer without inventing** `FEAT-*`, APIs or
   repo names. Say what you would have checked.

Never hard-code an absolute path. The hub runs on more than one machine through `vieira ai`.

## 2. Consult pack-first

The brain's own `AGENTS.md` mandates this order, and it is what keeps the consult from flooding context.

1. **Resolve the ID** — `packs/_index.yaml` (or `features/_index.md`). At most **2** index files.
2. **Read 1–3 packs** — `packs/FEAT-<SLUG>.yaml`. Each carries `tokenBudgetHint`; respect it.
3. **Deep-dive only if the pack is not enough** — at most **3** paths from the pack's `deepPointers`.
4. `packEligible: false` → the pack is not authoritative. Mark `UNCERTAIN` and go to the FEAT folder
   only if the question truly needs it.

**Forbidden by default:** opening a whole `features/FEAT-*/` folder, reading `generated-doc.md`, or
dumping the brain's `AGENTS.md`. Those are the three ways this consult turns into a context fire.

### Gotcha — `freshness.status` is stale by construction

Each pack carries a `freshness` block:

```yaml
freshness:
  sourceUpdated: 2026-07-30
  staleAfterDays: 45
  status: fresh          # <- computed when the pack was GENERATED, not when you read it
```

`status` was frozen at `packGeneratedAt`. **Compute it yourself**: `sourceUpdated + staleAfterDays`
against today's date. The pack above reads `fresh` but expired on 13/09/2026.

A stale pack is still useful — it is a lead, not a fact. Say so: *"pack de FEAT-X está vencido
(sourceUpdated 30/07, janela de 45 dias) — confirmar no código antes de decidir."*

## 3. Where each question lives

| Question | Artifact |
|---|---|
| Which repos exist in the org | `repositories/_index.md` + `docs/github-org.md` |
| What does this service do | `repositories/<slug>.md` (only 4 exist; the rest are stubs) |
| How does a feature work end to end | Pack first; then `features/FEAT-<slug>/` (`flow.md`, `apis.md`, `events.md`, `repos.md`) |
| Which features talk to which | Pack `convs`; then `graph/feature-conversations.md` + `graph/conversations/CONV-*` |
| Known bugs and edge cases of a feature | `features/FEAT-<slug>/known-issues.md`, `edge-cases.md` |
| Have we seen this bug before | `lessons/_index.md` |
| Why is the architecture like this | `adr/` |
| What is the company standard | `standards/` (`apis.md`, `architecture.md`, `code-review.md`, `conventions.md`) |

## 4. Report back — 3 to 8 bullets

Bring back the minimum the caller needs, with IDs, and stop:

```markdown
**Feat-map:** `FEAT-<ID>` — <one line>
- **Repos:** `REPO-A`, `REPO-B`
- **APIs/eventos relevantes:** <only the ones that bear on the question>
- **Conversas:** `CONV-*` — <only if cross-feature matters here>
- **Known issues / lessons:** <only if they bear on the question>
- **Frescor:** pack de DD/MM, janela de N dias — **vigente** | **vencido**
- `UNCERTAIN:` <what could not be confirmed, and where to confirm it>
```

Then continue the calling flow. Do not paste the pack.

## 5. `UNCERTAIN` over invention

When the brain does not answer, write `UNCERTAIN: <what is missing> — confirmar em <where/with whom>`.

This is different from the hub's § 1.1 rule, which says to **omit** when unsure. That rule is about
**writing product docs**, where a wrong sentence poisons every later prompt. Here you are **answering a
person**, and a named gap is more useful than a silent one: it tells them what to go confirm. Both rules
share the same root — never state what you have not checked.

Never invent: `FEAT-*` / `CONV-*` / `REPO-*` / `ADR-*` IDs, API paths, event names, repository names, or
which team owns something.

## Anti-patterns

- Consulting for branding, daily, LinkedIn or a personal project. Nothing there applies.
- Opening a whole FEAT folder, or `generated-doc.md`.
- Trusting the baked-in `freshness.status` (§ 2).
- Hard-coding a machine's absolute path.
- Writing to the feat-map, or cloning it unasked.
- Citing `FEAT-*` IDs in human-facing prose (daily, `.docs/`, LinkedIn) where they are noise.
- Blocking an answer because the brain is offline — say `UNCERTAIN` and answer with what you have.

## Related skills

| For | Use |
|---|---|
| Any AGX question — rule, area, where to touch, process, people | [`agx-oracle`](../agx-oracle/SKILL.md) — its main consumer; it also reads the wiki, which this skill does not |
| Ticket → which person | [`ticket-triage`](../ticket-triage/SKILL.md) |
| Person → which card | [`new-task`](../new-task/SKILL.md) |
| Reviewing a PR on a known feature | [`pr-review`](../pr-review/SKILL.md) |
| Writing the proposal that this consult feeds | rule `ai-development-workflow` (§ 2.2) |
