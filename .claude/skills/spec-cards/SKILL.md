---
name: spec-cards
description: >-
  Use when the user asks for an epic, Vieira spec, spec card, AGX board card,
  personal card, cites Project Vieira / Project 8, AGX-Software/board issue
  templates, or `/spec-cards inbox` / the Ideias column inbox on Project Vieira.
  Resolves every open decision through AskUserQuestion before writing, and
  delivers a new markdown file under .specs/<repo-slug>/ — never a spec pasted
  in chat. Mode inbox also edits the GitHub issue and moves Status Ideia →
  Especificação. Do not use for .issues/ implementation proposals.
---

# spec-cards — short brief → paste-ready spec

Turn a **short brief** into a **full specification** written to a **new markdown file**, after resolving every open decision with the user and researching repos, wikis and issues.

**Three modes** — body template and GitHub write policy change; research + AskUserQuestion gate are the same.

| Mode | When | Body template | GitHub issue write |
|------|------|---------------|--------------------|
| **agx** | AGX card, board, team work | `board/.github/ISSUE_TEMPLATE/*.yml` | No (human pastes), unless explicit override that turn |
| **personal** | Personal epic/card, Vieira, Project 8 (single brief) | **Target repo** issue template (Vieira epic fallback) | No (human pastes), unless explicit override that turn |
| **inbox** | `/spec-cards inbox`, Status **Ideia** on Project Vieira | By issue label (see § 7) | **Yes — built-in:** edit title/body/labels, then move Status **Ideia → Especificação** |

**Out of scope:** `.issues/` (ai-development-workflow); application code, PRs, commits; creating **new** issues; Project **Status** changes other than inbox’s **Ideia → Especificação**; GitHub writes in **agx** / **personal** without an explicit override that turn.

```
agx | personal:
  Brief → mode → research → AskUserQuestion until zero open decisions
        → write .specs/<repo-slug>/<file>.md → update that folder's README
        → user pastes on GitHub (unless they explicitly asked to publish)

inbox:
  List Project Vieira #8 Status=Ideia → for each issue (serial):
        brief = title + body + images + comments → research → AskUserQuestion
        → write .specs/<repo-slug>/<file>.md → update README
        → edit that issue on GitHub (title + Corpo paste-ready + labels)
        → set Project Status to Especificação
```

**Skill text:** English. **Written spec:** pt-BR, following the chosen template's locale (board YAML labels stay as in the files; Vieira epic body = pt-BR). **Decision questions to the user:** always pt-BR (§ 2) — form or fallback.

---

## Two invariants

These are the whole point of the skill. Everything else is procedure.

1. **No spec ships with an open decision.** Every doubt that only the user can settle is asked through **`AskUserQuestion`** — Cursor/options form when available, else the § 2 `1A 2C` fallback; always **pt-BR**; never free-form “o que você prefere?” — and the answer goes into the file. See § 2.
2. **The deliverable is a file, never a chat message.** The spec is written to `.specs/<repo-slug>/<YYYY-MM-DD>-<NN>-<slug>.md`. Chat gets the path and a summary, never the body. See § 5. (**inbox** additionally publishes the Corpo to the issue; still do not paste the body in chat.)

---

## 1. Mode routing (first)

Pick mode **before** expanding the brief. No mode → ask it with `AskUserQuestion`; do not guess.

| Input | Mode |
|-------|------|
| `inbox`, `/spec-cards inbox`, coluna **Ideia**, “fila do Project Vieira” | **inbox** |
| `agx`, `board`, `AGX`, `AGX-Software/board`, board feature/bug/improvement template | **agx** |
| `personal`, `pessoal`, Vieira / Project 8 **single** card or brief (not the column inbox) | **personal** |
| Ambiguous | **Ask** — do not default |

```
## spec-cards request
- **Mode:** agx | personal | inbox
- **Card type:** feature | improvement | bug | product | debt | ticket | epic | <repo template name>
- **Target repo:** <owner/repo or local folder>   # agx / personal; inbox takes it from each issue
- **Brief:** <title, problem, solution, scope>    # agx / personal; inbox reads each issue
- **Inbox filter (optional):** #N | owner/repo#N | issue URL
```

**Pressure ≠ license:** "paste it now" / "no fluff" does **not** allow skipping mode, swapping the template (e.g. condensed `.issues/`), skipping the question round, or answering in chat instead of writing the file. For **inbox**, it also does **not** allow skipping the GitHub edit after decisions are closed.

---

## 2. Questions — always the options form

### What counts as a doubt

| Kind | Who resolves it | How |
|------|-----------------|-----|
| **Research gap** — does this endpoint exist, what does this service do, which repos are touched | **You** | Research (§ 3). Never ask the user what you can read |
| **Decision** — which of two behaviors, what is in scope, which template, what the limit is, whether X is included | **The user** | `AskUserQuestion` |

Asking the user a research gap wastes their time; deciding a decision yourself is how a spec ends up specifying the wrong product.

### The rules for asking

- **Always `AskUserQuestion`.** Prefer the options form so the user only clicks; free prose asking them to reply is how partial answers survive into the file.
- **Language: pt-BR.** Prompts, option labels and descriptions shown to the user are **always in Portuguese** (Brazilian). Skill text stays English; the written Corpo stays pt-BR. Do not ask decision rounds in English.
- **Batch them.** Up to 4 questions per call, 2–4 options each. More than 4 doubts → several rounds, most-blocking first.
- **Every option is a real, defensible choice**, with the consequence stated in the description. Put the recommended one first with `(Recomendado)` when you have a recommendation.
- **When a doubt has no good answer yet**, one of the options is `Deixar em aberto no card` — with a description saying what stays undefined and who decides later. That is an **answer**, not a pending doubt: it gets recorded in the spec as an explicit decision.
- **Re-ask after research.** Research often creates new decisions. Run a second round rather than guessing.

### Fallback when the options form is unavailable

If `AskUserQuestion` / the clickable form is missing in the session (tool not in namespace, Plan rejected, etc.), ask in chat with this **reply-friendly** layout — still pt-BR, still one clear choice per question, still no file write until answered:

```
Pergunta 1 — <tema>
A) <opção> (Recomendado) — <consequência>
B) <opção> — <consequência>
C) <opção> — <consequência>
D) Deixar em aberto no card — <o que fica indefinido>

Pergunta 2 — …
```

The user answers compactly: `1A 2C 3B` (letter case insensitive). Do **not** invent a different encoding. Do **not** use this fallback when the form works.

### The gate

**Do not write the file while any decision is unanswered.** Not as a draft, not "with a `TBD`", not with an "Open questions" section holding real decisions.

An `## Dúvidas em aberto` section is **forbidden** in the written spec. If you are about to write one, that is the signal that you skipped a question round — go back and ask.

What *is* allowed in the file: a `Decisões incorporadas` table recording what the user chose, including any `deixar em aberto` with its owner and its trigger.

---

## 3. Research (all modes)

Before the decision round, and again before writing:

1. `docs/context.md` / `docs/contexto.md` / `docs/especificacao.md` in the target repo
2. Relevant AGX wikis/docs (`agx-docs.wiki`, etc.) when **agx**
3. Sibling issues/PRs (read-only: `gh` / MCP Toolbox) — for **inbox**, also the issue's comments and image URLs in the body
4. Code and folders named in scope

**Do not invent** business rules. A gap you can research is research; a gap only the user can settle is an `AskUserQuestion` (§ 2).

---

## 4. Mode **agx** — the template

Canonical source: `board/.github/ISSUE_TEMPLATE/`.

| Type | File | Title prefix |
|------|------|--------------|
| New feature | `feature.yml` | `[FEATURE]` |
| Improvement | `improvement.yml` | `[IMPROVEMENT]` |
| Bug | `bug.yml` | `[BUG]` |
| Product | `product.yml` | `[PRODUCT]` |
| Tech debt | `debt.yml` | `[DEBT]` |
| Ticket | `ticket.yml` | `[TICKET]` |

Read the chosen YAML and **fill every field** (emoji labels as in the template). Dropdowns/checkboxes: only values allowed in the YAML. Empty optionals → `N/A`, or omit only when clearly optional.

Unclear type → `AskUserQuestion` with the candidate templates as options (e.g. improvement vs feature), each description saying what the board does differently with it.

---

## 5. Delivery — a new file under `.specs/`

**One spec, one new file. Always.** Never paste the body into chat, never append to an existing spec, never write into `.issues/` (that folder belongs to the § 2.2 proposal gate).

### Path

```
.specs/<repo-slug>/<YYYY-MM-DD>-<NN>-<slug>.md
```

| Piece | Rule |
|-------|------|
| `<repo-slug>` | Short target repo name — `board` for **agx**; the repo's short name for **personal** / **inbox** (`personal-vieira`, `forge`, …). Create the folder if it does not exist |
| `<YYYY-MM-DD>` | Today |
| `<NN>` | Two digits, sequence **within that day and folder**, starting at `01`. Glob the folder first; never reuse a number |
| `<slug>` | kebab-case, no accents, from the card title |

Existing example: [`.specs/board/2026-09-18-01-appforge-ciclo-de-vida-e-play-console.md`](../../../.specs/board/).

### File shape

````markdown
# Card — <short title>

## Metadata

```
Title: [<PREFIX>] <title>
Repository: <owner/repo>
Template: <file.yml or template name>
Suggested labels: …
Related: …
Repos impactados: …
```

## Decisões incorporadas

| Tema | Decisão |
|------|---------|
| <o que foi perguntado> | <o que o usuário escolheu> |

---

## Corpo (paste-ready)

<template fields, in template order>
````

**Corpo** = the template's fields in their order. Product/architecture depth when the card needs it (concrete checklist, rules, verifiable acceptance). Optional: a numbered technical annex **after** the template fields for large cards — **never** replace board fields with Vieira structure or the 15 `.issues/` sections.

`Decisões incorporadas` is required whenever a question round ran. It is the record that the gate in § 2 was honored.

### The folder README

Each `.specs/<repo-slug>/` carries a `README.md` index. After writing the spec, **update it in the same turn**: a dated section with the table `# | Arquivo | Título sugerido | Template`, plus `Decisões incorporadas` and `Relacionamentos` for that batch. Create the README if the folder is new.

| Mode | README / chat line about GitHub |
|------|----------------------------------|
| **agx** / **personal** (default) | State that **no action was taken on GitHub** |
| **agx** / **personal** with explicit publish override | State exactly which issue was created/updated |
| **inbox** | State that the issue was **updated** (number + URL), and that Project **Status** moved **Ideia → Especificação** |

### Chat output

Path, suggested title, template, one-line summary of what was decided — **the body itself stays in the file**. Reminder: paste by hand (**agx** / **personal**), or confirm the GitHub edit (**inbox**).

---

## 6. Mode **personal** — the template

1. Resolve **target repo** (brief, cwd, or `AskUserQuestion`).
2. Read that repo's `.github/ISSUE_TEMPLATE/` (`.md` or `.yml`).
3. Several templates → pick by requested type, or ask with the candidates as options.
4. The repo has **no** template:
   - **Vieira / Project Vieira / CLI or scaffold epic** → the canonical epic structure below (mirror `docs/especificacao.md` / issue `#1` in `RafaelHDSV/PERSONAL-Vieira`)
   - Other repo without a template → `AskUserQuestion` for the desired structure; do not invent AGX board templates

Delivery is § 5 either way — the file lands in `.specs/<repo-slug>/`, only the **Corpo** changes.

### Vieira epic body (fallback)

Metadata block adds `Project: Vieira (https://github.com/users/RafaelHDSV/projects/8)` and `Labels: epic`.

**Corpo** — pt-BR section headings:

| Section | Content |
|---------|---------|
| **Cabeçalho** | H1, blockquote, Versão, Data (DD/MM/YYYY), Repositório, Uso, Referências |
| **1. Resumo executivo** | Paragraph + table + Princípios |
| **2. Decisões registradas** | `# \| Tema \| Decisão` |
| **3. Visão do produto** | Problema, Solução, Fora do escopo |
| **4. Arquitetura** | Tree + stack + flow |
| **5. Especificação detalhada** | One subsection per scope item (largest section) |
| **6. Mecanismos compartilhados** | Or `Não se aplica` |
| **7. Instalação e distribuição** | If applicable |
| **8. Roadmap** | Phases `[ ]` + estimate |
| **9. Critérios de aceite** | Verifiable `[ ]` |
| **10. Riscos e mitigações** | Table |
| **11. Evolução futura** | Post-version backlog |
| **12. Anexo** | Optional |

Footer: `*Documento vivo — atualizar quando ...*`

Vieira CLI: inherit documented principles (skip existing; no Docker; no git commit/init in scaffolds; Yarn; Node >= 22; front **3333**; templates in `~/.vieira/templates/`) unless the brief contradicts them.

---

## 7. Mode **inbox** — Project Vieira Ideia queue

Invocations: `/spec-cards inbox`, `spec-cards inbox`. Optional filter: `inbox #25`, `inbox owner/repo#N`, or an issue URL — then that issue alone (must still be Status **Ideia**, or ask before proceeding).

UI reference (not a code dependency): [Project Vieira view 2](https://github.com/users/RafaelHDSV/projects/8/views/2) — column **Ideia** = drafts to specify; **Especificação** = spec done. Canonical Status option name is **`Ideia`** (singular), as returned by the Project field API.

### 7.1 Discover the queue

1. Source: user project **Vieira** — `https://github.com/users/RafaelHDSV/projects/8` (project number **8**).
2. Canonical filter: Project field **Status** = `Ideia`. Do **not** hardcode a view number (view 2 is only the board UI).
3. Include **Issue** items only (skip draft-only items with no linked issue).
4. **Order:** ascending by issue `number` (stable, documented). Same owner/repo ties are already unique by number globally in the list as `owner/repo#N`.
5. Paginate GraphQL / `gh project` until the project is exhausted.
6. **Empty queue:** stop. Say the Ideia column is empty. Write no `.specs/` file and edit no issue.

### 7.2 Per issue (serial, same session)

For each issue in order:

1. **Read** title, body, labels, comments, image/attachment markdown (`user-images.githubusercontent.com`, `github.com/user-attachments`, etc.), `owner/repo`, number, and the Project item id (needed to set Status).
2. **Brief** = that content. Preserve image URLs through research, questions, local file, and the published body — do not strip attachments just because the prose was rewritten.
3. **Research** (§ 3) against that issue's repository.
4. **Choose template by label** (first match wins; if several type labels conflict or none fit → `AskUserQuestion`):

| Labels (examples) | Body template |
|-------------------|---------------|
| `epic` | Vieira epic (§ 6 fallback, sections 1–12) |
| `feature`, `improvement`, `bug`, `chore`, `documentation`, `enhancement`, or equivalent | Short personal form **#5–#7** (below) |
| Missing / ambiguous | `AskUserQuestion` with the candidates |

5. **`AskUserQuestion`** until zero open decisions (same gate as § 2).
6. **Write** `.specs/<repo-slug>/…` and update that folder's README (§ 5). Metadata must include `Project: Vieira (…/projects/8)` and the issue URL/number under Related.
7. **Edit the GitHub issue** (structural override for this mode only — see § 7.4):
   - Title → suggested title with prefix (`[FEATURE]`, `[IMPROVEMENT]`, `[BUG]`, `[EPIC]`, …) when missing
   - Body → **only** the **Corpo (paste-ready)** section from the local file
   - Labels → align with the chosen type when safe (do not delete unrelated labels the user clearly wants to keep without asking)
8. **Move Project Status** from **Ideia** to **Especificação** (GraphQL `updateProjectV2ItemFieldValue` / `gh project item-edit`). This move is **required** when the publish succeeds — not optional.
9. **Do not** set assignees, close the issue, create a new issue, merge, push code, or move Status to any column other than **Especificação** (e.g. never auto-move to **A fazer**).
10. Chat summary for that card: path, title, issue URL, “Status: Ideia → Especificação”. Then continue to the next issue.

### 7.3 Short body template (#5–#7)

Used when the label is not `epic`. Mirror `vieira-center` `.github/ISSUE_TEMPLATE/feature_request.md` and the personal board cards (#5–#7 style):

| Section (pt-BR) | Content |
|-----------------|---------|
| **Descrição** | What will be implemented |
| **Problema que resolve** | Pain / gap |
| **Solução proposta** | Concrete behavior, checklist when useful |
| **Alternativas consideradas** | Rejected approaches |
| **Contexto adicional** | Out of scope, acceptance `[ ]`, references |

### 7.4 GitHub write policy (inbox only)

Editing **title / body / labels** of an issue that this **inbox** run just specified, and setting Project **Status** from **Ideia** to **Especificação**, are **in contract** — they do **not** require a separate “atualize no github” / “mova o status” phrase per card.

Still forbidden without a **separate** explicit override: any other Status value, assignees, closing, creating issues, PRs, push, repo creation, merges.

Documented also in `git-github` (*spec-cards inbox*).

---

## 8. Detail level

| Topic | This skill | `.issues/` (dev workflow) |
|-------|------------|---------------------------|
| Problem / solution | Yes, full | Short summary |
| Checklist / acceptance | Yes, verifiable | + fine-grained test plan |
| Per-file diff / TS | **No** | Yes |
| Board / ISSUE_TEMPLATE | **Yes (by mode)** | No |
| Destination | `.specs/<repo-slug>/` | `.issues/` |
| Edit existing GitHub issue | **inbox only** (built-in) | N/A |

---

## 9. Invocation examples

```
spec-cards agx
## Brief
- Title: Inactivity lockout
- Type: feature
…
```

```
spec-cards personal
## Brief
- Title: Vieira lib — TS library scaffold
- Repository: RafaelHDSV/PERSONAL-Vieira
…
```

```
spec-cards inbox
```

```
spec-cards inbox #25
```

```
spec-cards inbox https://github.com/RafaelHDSV/forge/issues/98
```

---

## 10. Do not

| Forbidden | Do this instead |
|-----------|-----------------|
| Deliver the spec body in chat | Write `.specs/<repo-slug>/<file>.md` and report the path |
| Write the file with an unanswered decision | `AskUserQuestion` first; the gate in § 2 |
| An `## Dúvidas em aberto` section in the spec | Ask; record the choice in `Decisões incorporadas` |
| Ask open decisions as free prose in chat | `AskUserQuestion` form; if unavailable, § 2 fallback `1A 2C` |
| Ask decision rounds in English | pt-BR prompts and option labels (§ 2) |
| Ask the user something you could research | Research it (§ 3) |
| Spec without a declared mode | Ask `agx`, `personal`, or `inbox` |
| Mode **agx** with Vieira sections 1–12 instead of board fields | YAML fields first |
| Mode **personal** with `board/` templates | Target repo template |
| Mode **inbox** for AGX-Software/board | Out of scope — inbox is Project Vieira #8 only |
| Write into `.issues/` | `.specs/<repo-slug>/` — `.issues/` belongs to § 2.2 |
| Overwrite an existing spec file | New file, next `<NN>` of the day |
| Skip the folder `README.md` update | Same turn as the spec |
| Create/edit the GitHub issue in **agx** / **personal** without override | Human pastes the body |
| Skip the GitHub issue edit in **inbox** after decisions are closed | Edit title/body/labels; then Status **Ideia → Especificação** |
| Leave Status on **Ideia** after a successful inbox publish | Move to **Especificação** |
| Move Status to **A fazer** (or any column other than **Especificação**) in inbox | Only **Ideia → Especificação** |
| Strip image URLs from an inbox source body | Keep them in analysis and in the published Corpo |
| Summarize in ~20 lines | One paste-ready spec |
| Invent rules | Research, or ask |

### Red flags — STOP

- About to print the card body in the chat reply
- About to write the file while a question round is still pending
- About to type `TBD`, `a definir`, `?` or `<preencher>` into the spec
- About to add a section listing questions for the user to answer later
- About to ask open decisions as free prose instead of `AskUserQuestion` (or the § 2 `1A 2C` fallback)
- About to ask a decision round in English instead of pt-BR
- About to reuse an `<NN>` that already exists in the folder
- "It's AGX but the Vieira epic is more complete" → still **agx** + board fields
- "Personal repo has no template, use board" → **no**; ask, or the Vieira fallback if it fits
- "Urgent, ship a condensed `.issues/`" → **no**; this skill ≠ implementation proposal
- "inbox but I'll only write `.specs/` and skip GitHub" → **no**; edit + Status move are part of the mode
- "inbox finished, leave it on Ideia" → **no**; move to **Especificação**
- "inbox finished, move Status to A fazer" → **no** unless the user explicitly asks in that turn
