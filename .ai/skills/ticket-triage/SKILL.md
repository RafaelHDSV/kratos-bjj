---
name: ticket-triage
description: >-
  Use when the user pastes a GitHub issue/ticket URL, asks for triagem, assignee,
  "quem passa esse ticket", "para quem atribuo", or cites skill ticket-triage.
allowed-tools: Read, Grep, Glob, Bash, WebFetch
---

# Triagem de tickets → recomendação de responsável

**Triage** skill: the user sends the **ticket URL** (a GitHub issue) and the agent returns **who is the right person** to take it — with evidence and a confidence level.

Follow [CLAUDE.md § 1.3 Git and GitHub](../../CLAUDE.md): **read-only** on the remote. Do **not** assign (`assignee`), comment, edit labels or move the card on the board, unless the user asks explicitly.

## Locale

| Superfície | Idioma |
|------------|--------|
| This skill (instructions) | **English** |
| Resposta no chat | **pt-BR** com acentos |
| Identificadores GitHub (login, paths) | como no remoto |

## Quando usar

- The user pastes an issue / ticket URL (`github.com/.../issues/N`, the AGX board, etc.)
- They ask for triagem, an assignee, "para quem passo", "quem é o ideal", "quem mexeu nisso"
- Cita `ticket-triage`

## When not to use it

- Review de PR → skill `pr-review`
- Daily / standup → skill `daily-standup`
- Implementing the ticket → the implementation flow (not this skill)

## Input

Required field: **Ticket**.

```markdown
## Pedido de triagem
- **Ticket:** <URL ou owner/repo#N>
- **Repo local:** <opcional — pasta no workspace se o clone existir>
- **Contexto extra:** <opcional — produto, ambiente, suspeita de causa>
```

With no ticket → **one** direct question. Do not invent an owner with no target.

---

## Required flow

Copy it and tick off progress:

```
Triagem:
- [ ] 1. Ler o ticket
- [ ] 2. Extrair área / arquivos / palavras-chave
- [ ] 3. Mapear PRs e commits ligados
- [ ] 4. Coletar sinais de autoria (causa / recente / volume)
- [ ] 5. Ler .perfils/ dos candidatos e checar o roster (do time? ativo?)
- [ ] 6. Aplicar regra de decisão
- [ ] 7. Responder no formato padrão
```

### 1. Ler o ticket

Preferência de dados (somente leitura):

1. MCP GitHub (`Toolbox` (tools `mcp__Toolbox__*`)) — issue, comentários, timeline, PRs ligados
2. Fallback: `gh issue view <url> --comments --json ...`

If the MCP tool is absent from the session, go straight to `gh` **without commenting on the absence**: the artifact is the deliverable, not a tool diagnostic.
3. Se houver clone local do repo de produto citado → `git log` / `git blame` no caminho relevante

Extrair:

- Título, corpo, labels, milestone
- Mentions, assignees atuais, autores de comentários técnicos
- Links to PRs, commits, other issues, file paths, stack traces, screen/module names
- Produto / repo alvo (ex.: `uxvision-web`, `core`, `indiky-server`, board → card que aponta para outro repo)

### 2. Extrair área / feature

Derivar **escopo de código** a partir do ticket:

- Paths explícitos (`src/...`)
- Nomes de componente, rota, endpoint, tabela, feature flag
- Termos do título/corpo (ex.: “composição contemplada”, “NF”, “Seller”)

**Resolve the ticket to a `FEAT-*` before matching keywords.** Run [`feat-map-consult`](../feat-map-consult/SKILL.md): it turns the ticket into a feature ID with its real repo list, which is stronger evidence than a term matched against a profile. `FEAT-CREFAZ-QUARANTINE toca core e indiky-server` beats "o título fala em quarentena".

The consult is **read-only** and does not touch the `new-task-readonly` lock: it reads the brain, writes nothing there, and changes nothing about this skill being forbidden from writing to GitHub or to `.perfils/`.

Feat-map unreachable, or the ticket resolves to no known feature → say `UNCERTAIN: sem FEAT correspondente` and fall back to the term matching below. Do not block the triage on it.

If the scope stays ambiguous → say what is missing and, when possible, list **2–3 area hypotheses** with an owner for each. Do not guess a single name without evidence.

### 3. Mapear histórico

No repo relevante (local ou via `gh` / API):

| Sinal | Como obter | O que responde |
|-------|------------|----------------|
| **Probable cause** | The commit/PR that introduced the behavior; `git blame` on the line/file; a reverted PR; "regression since …" | Who **caused** the problem |
| **Most recent** | `git log -n … -- <paths>` / the latest PRs merged in the area | Who **touched it last** |
| **Most volume** | Commit/PR count in the area (a reasonable window, e.g. 6–12 months) | Who **worked on the feature most** |
| **Contexto de card** | Assignees/histórico do board, autores de PRs linkados ao card | Quem já **carregou** o assunto |
| **Profile** | [`.perfils/<login>.md`](../../../.perfils/README.md) — `## Features / áreas por atuação`, `## Repositórios por atuação`, `## Notas manuais` | What the person **owns today**, with numbers |

Ignorar bots (`dependabot[bot]`, `github-actions[bot]`, etc.) na recomendação, salvo se forem o único sinal (aí reportar e pedir humano).

### Quem é do time

The roster is [`.claude/references/roster-agx.md`](../../references/roster-agx.md) — 15 devs among the org's 32 members. Do not infer it from the author's name.

| Author situation | What to do |
|---|---|
| No roster, perfil `status: ativo` | Candidato normal |
| In the roster, profile `status: inativo` | Do **not** recommend as the primary. Cite them as the historical owner (with the profile numbers) and name a successor by volume in the same repo/feature |
| Outside the roster (former member, service account, external) | Point out they are not on the current team and suggest a successor by volume/recency. There is no profile to cite |

### No `.perfils/` on the machine

`.perfils/` is a local cache and may not exist. In that case: proceed with pure git archaeology, **say in the output that the profile signal was unavailable**, and suggest `/new-task refresh-profile --all --bootstrap`. Do not block, and do not invent a profile.

### 4. Regra de decisão (prioridade)

Apply **in this order** — the first rule with enough evidence wins:

1. **Whoever caused the problem** — if there is clear evidence of who introduced the bug/regression (blame, a bisectable commit, the PR that broke the flow), **recommend that person**.
2. **Most recent on the feature** — with no clear cause, whoever last changed the relevant scope.
3. **Most volume on the feature** — if "most recent" is weak (e.g. a single trivial formatting commit) or tied, whoever historically worked the area most.
4. **Tie / conflict** — explain the conflict (e.g. the cause ≠ the feature's current owner) and **break the tie with the profile**, rather than handing the criterion back to the human:
   - Compare `## Features / áreas por atuação` for the tied people: whoever has more changes in the ticket's area wins.
   - Compare `## Repositórios por atuação`: whoever has more work in the ticket's repo.
   - `## Notas manuais` (`Bom fit` / `Evitar como primeira opção`) beats the numbers — it is explicit human instruction.
   - A genuine tie remains → **Recomendação principal** + **Alternativa** (1 person) + what is missing to decide.

**Precedence order, non-negotiable:** git archaeology (cause → recency → volume) is the **primary** signal. The profile breaks ties and filters for activity; it does **not** override clear evidence of cause. If the profile points at someone other than `git blame` does, state both and explain the divergence.

Do **not** assign automatically on GitHub. **Recommend** only.

### 5. Confiança

| Level | When |
|-------|--------|
| Alta | Causa clara **ou** overlap forte recente + volume na mesma pessoa — **e** o perfil confirma a área |
| Média | Converging signals, but no unambiguous commit/PR; or a missing/stale profile |
| Baixa | Vague scope, few commits, only board comments; or the profile points somewhere other than blame |

At **baixa** confidence, still suggest someone **and** the next investigation step (which path to look at, which PR to reopen).

A profile that **converges** with the archaeology raises confidence; one that **diverges** requires stating the conflict in the output instead of choosing in silence.

---

## Response format (required)

A short, actionable reply **in pt-BR** — it is what the user reads:

```markdown
## Triagem — <owner/repo#N ou título curto>

**Recomendação:** <Nome ou login>
**Confiança:** Alta | Média | Baixa
**Motivo principal:** <1–2 frases — regra que venceu: causa / recente / volume>

### Evidências
- **Causa:** <pessoa ou “não identificada”> — <evidência>
- **Mais recente:** <pessoa> — <PR/commit/data>
- **Mais volume:** <pessoa> — <resumo quantificado se possível>
- **Perfil:** <pessoa> — <área/repo com número, ex.: “NIO 75 mudanças, `core` 203 PRs”; `updatedAt`> | _perfil não disponível_
- **Área:** `<paths ou módulo>`

### Alternativa
- <pessoa> — <quando faria sentido>

### Próximo passo (triagem)
- <ex.: atribuir no board; pedir contexto de ambiente; abrir o PR #N>
```

Do not invent metrics ("87% dos commits"). Numbers only when they come from the profile or from a real count — citing the source and the date (`updatedAt`). With no real count, use qualitative language ("maioria dos PRs recentes na pasta X").

---

## Locks

| Allowed | Forbidden (without an explicit request) |
|-----------|----------------------------------|
| Read the issue, PRs, commits, blame | `gh issue edit` / assignee |
| Analyze a local clone | Comment on the ticket |
| **Read** `.perfils/` and the roster | **Write** `.perfils/` — only `new-task` writes it |
| Recommend in chat | Move a card on the Project / board |
| Ask for the URL/repo when missing | Invent an owner with no evidence |

This skill is a **reader** of `.perfils/`. A stale or missing profile does not authorize generating one: suggest `/new-task refresh-profile <dev>` to the user. See [`new-task-readonly`](../../rules/new-task-readonly.md).

A GitHub write override requires an explicit sentence from the user (e.g. "pode atribuir no GitHub", "ignore git-github para assignee").

## Final checklist

- [ ] The ticket was read (not just the title)
- [ ] The area/feature is identified, or the ambiguity is declared
- [ ] The cause → recency → volume order was applied, with the profile only breaking ties
- [ ] The author was checked against the roster (on the team? `status` active?)
- [ ] Evidence is cited (PR, commit, path or comment) + the Perfil line is filled in or marked unavailable
- [ ] The reply uses the standard format, pt-BR with accents
- [ ] No write to the remote or to `.perfils/`

## Related skills

| For | Use |
|---|---|
| **Where** to touch the ticket — config vs code, repos, paths | [`agx-oracle`](../agx-oracle/SKILL.md). Different question: this skill answers *who*, that one answers *where* |
| The feature knowledge behind the triage | [`feat-map-consult`](../feat-map-consult/SKILL.md) |
| Which card a given dev should take next | [`new-task`](../new-task/SKILL.md) — the inverse direction |
| Writing the card this ticket should become | [`spec-cards`](../spec-cards/SKILL.md) |
