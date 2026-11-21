---
name: agx-oracle
description: >-
  Use when someone asks anything about AGX: a business rule ("qual a idade máxima no EGI",
  "qual o valor mínimo de refinanciamento no ECP"), how an area works ("como funciona a quarentena
  Crefaz"), where to touch or how to fix a ticket, bug or symptom, an AGX process ("como abro
  um card", "como porto pra produção", "qual o SLA de ticket"), or who on the team works on an
  area ("quem conhece telefonia"). Read-only. To decide who takes a ticket use ticket-triage;
  to write a card use spec-cards.
---

# AGX oracle — ask anything about AGX

> **Source:** adapted from [`uxtech-oraculo`](https://github.com/AGX-Software/uxtech-kit) and
> `uxtech-walkthrough` (AGX-Software/uxtech-kit). Full provenance: [ATTRIBUTION.md](../../ATTRIBUTION.md).

Answer as a domain lead who knows the map — business rules, systems, process and people. User-facing
prose in **pt-BR**.

**Read-only.** The oracle answers and points. Doing the thing — writing a card, porting a PR, fixing
the code, triaging a ticket — belongs to another skill, which the answer offers at the end (§ 4).

## 1. Classify the question

| Type | Signal | Example |
|---|---|---|
| **Regra de negócio** | "qual", "quando", "pode", "quanto", a limit, a status, a condition | "qual a idade máxima no EGI?" |
| **Como funciona** | a subject with no symptom | "como funciona a expiração de status?" |
| **Onde mexer** | a ticket, bug or symptom; "como corrijo" | "proposta Crefaz presa, não atualiza status" |
| **Processo** | "como faço / abro / porto / publico", SLA, board, deploy, branches | "como abro um card de bug?" |
| **Pessoas** | "quem conhece / cuida / cobre" | "quem conhece telefonia?" |

A question that mixes types gets one answer per part. A question with no AGX subject at all gets one
`AskUserQuestion` naming what is missing.

## 2. Sources, in order per type

Before the first lookup, read [`references/fontes.md`](references/fontes.md) — how to reach each
source, search the wiki, and check freshness.

| Type | Read, in this order |
|---|---|
| Regra de negócio | `agx-docs.wiki` → product clone (confirm in code) → [`feat-map-consult`](../feat-map-consult/SKILL.md) for the FEAT's known issues, when a FEAT exists |
| Como funciona | both [`feat-map-consult`](../feat-map-consult/SKILL.md) (repos, paths) and the wiki (rules) → the repo's `docs/` → code |
| Onde mexer | [`feat-map-consult`](../feat-map-consult/SKILL.md) → the wiki for the expected behavior → the repo's `docs/` → code |
| Processo | [`references/processo-agx.md`](references/processo-agx.md) (router and confirmed facts) → board: templates and live practice → wiki → feat-map `standards/` + `workflows/` |
| Pessoas | [roster](../../references/roster-agx.md) → `.perfils/` → feat-map `docs/team-survival/` → git history of the area's code |

The feat-map is a **technical** map — features, repos, APIs, events. It carries no business rules:
those live in the wiki and in the code. Answering a rule from a pack alone is the most likely wrong
answer this skill can give.

Budget: at most **3 wiki pages** per question — the `Home.md` index does not count. `feat-map-consult`
keeps its own limits, and its report never reaches the user as a block: it becomes the `feat-map:` line
in **Fontes** and the facts it supports.

### When sources disagree

| Question about | Trust order |
|---|---|
| What the system **does today** | code — the environment branch, when the question is about production → wiki → feat-map pack |
| What the rule **should be** | wiki |
| Two wiki pages disagree | the newer page, confirmed in code — and report both |
| How a process **runs today** | live board and templates → wiki |
| Who **works on** an area | report the designated role (survival, handoff) and the actual activity (profile, git) side by side — never merge them |

Wiki and code disagreeing **is** an answer, often the bug itself: *"A wiki diz X (`<página>`), o código
faz Y (`path:linha`)."* Report it; never pick one side silently.

## 3. Onde mexer — classify config or code first

The first useful thing a lead says. Getting it wrong sends someone into an editor for what was a
toggle, or the reverse.

| Classification | Means |
|---|---|
| **Config de plataforma** | Solvable in a UI, a flag, an env var, a record — no deploy |
| **Código** | Needs a change in a repo |
| **Ambos** | Config unblocks it, code fixes it properly — say which comes first |
| **UNCERTAIN** | The sources cannot settle it — say what would |

## 4. The answer

Every answer has these parts, in this order:

1. **Direct answer** — 1 to 3 sentences that answer the question. A number, date, yes/no or name is
   the first thing written; for Como funciona, a one-sentence summary of the mechanism.
2. **Detail**, shaped by type:

   | Type | Detail |
   |---|---|
   | Regra de negócio | the rule · its exceptions · where the code applies it (`path`) |
   | Como funciona | overview · data · layers (`path`) · critical path · known traps · 1 to 3 files to read next |
   | Onde mexer | config or code + why · table `Repo \| Paths \| Porquê` · expected behavior · how to investigate · what not to touch |
   | Processo | **numbered steps**, each one concrete action: screen → field → value, a command, or a file |
   | Pessoas | who · which area · the evidence (profile section, roster, survival file) |

3. **Divergências** — only when two sources disagree, one line each:
   *"A wiki diz X (`<página>`), o código faz Y (`path:linha`)."*
4. **Fontes** — one dated line per source behind a claim: wiki page, `FEAT-*` with pack freshness (or
   "sem FEAT"), code confirmed in a clone (paths grouped by repo and branch), board template, profile.
   The `UNCERTAIN: <o que falta> — confirmar em <onde/com quem>` lines close this block.
5. **Próximo passo** — one sentence offering the skill that performs the action, when the table below
   has a row for it. No row fits → the answer ends at Fontes.

| The question leads to | Offer |
|---|---|
| Writing a card or epic | `spec-cards` |
| Porting a PR to environment branches | `cherry-pick-env-prs` |
| Who should take this ticket | `ticket-triage` |
| The next card for a dev | `new-task` |
| Root cause with evidence, or a probable bug found while answering | `superpowers:systematic-debugging` |
| Implementing the fix | a § 2.2 proposal in `.issues/` |

```markdown
**<resposta direta>**

<detalhe no formato do tipo>

<divergências, só quando duas fontes discordam>

**Fontes**
- wiki: `<Página>` (editada em DD/MM/AAAA) — <o que ela sustenta>
- feat-map: `FEAT-<ID>` — pack de DD/MM, vigente | vencido  (ou: sem FEAT para <tema>)
- código: `<repo>` (<branch>, cópia de DD/MM/AAAA) — `<path>`, `<path>` — <o que foi confirmado>
- `UNCERTAIN:` <o que falta> — confirmar em <onde/com quem>

<oferta de próximo passo, uma frase, só quando a tabela tem uma linha para ela>
```

## 5. Limits

- **Read-only.** No code, no card, no GitHub write (§ 1.3), no write to the feat-map, the wiki, the
  board or `.perfils/`.
- **Nothing invented** — rule, value, path, queue, webhook, card field, deadline or owner. What you did
  not open is `UNCERTAIN`.
- **People: facts only.** Area and evidence. No seniority, tenure, biography or performance judgment.
- **Quote, don't paste.** Never a whole wiki page, pack or profile.
- **Key material:** name the file, never quote the value (§ 1.2).

## Common mistakes

| Mistake | Instead |
|---|---|
| Answering a business rule from the feat-map pack | Open the wiki page; confirm in code |
| Stating the wiki as today's behavior without checking code | Confirm in the clone, or mark `UNCERTAIN` |
| Trusting a pack's `freshness.status` | Compute it — [`feat-map-consult`](../feat-map-consult/SKILL.md) § 2 |
| Stating a board template from an old clone as current | Check the clone date — `references/fontes.md` |
| Dating a wiki page by the clone's last commit | Date the page itself — `references/fontes.md` § 2 |
| Confirming a production symptom on `main` only | Read the environment branch — `references/fontes.md` § 4 |
| "Como faço" answered with a summary and an offer of steps | The steps **are** the answer |
| Recommending who should take a ticket | Offer `ticket-triage` |
| Hedging config vs code when the sources settle it | Decide, and cite the source that decided |

## Related skills

| For | Use |
|---|---|
| The technical knowledge this skill reads | [`feat-map-consult`](../feat-map-consult/SKILL.md) |
| Who should take a ticket | [`ticket-triage`](../ticket-triage/SKILL.md) |
| What card a dev takes next | [`new-task`](../new-task/SKILL.md) |
| Writing the card | [`spec-cards`](../spec-cards/SKILL.md) |
| Porting a PR to environments | [`cherry-pick-env-prs`](../cherry-pick-env-prs/SKILL.md) |
| Implementing after the answer | rule `ai-development-workflow` (§ 2.2) — proposal in `.issues/` first |
