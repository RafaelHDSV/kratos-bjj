---
name: new-task
description: >-
  Recommends the best available board card for a developer (profile × Órion #18
  and Board Principal #26: Tarefa Pendente, no assignee). Use when the user runs
  /new-task, asks for próxima tarefa, card disponível, card para um DEV, or
  refresh-profile / atualizar perfil. Writes only local .perfils/ and
  .new-tasks/ — never assignee, comment, or status on GitHub.
allowed-tools: Read, Write, Edit, Grep, Glob, Bash
---

# new-task — DEV → card disponível (read-only)

The inverse of [`ticket-triage`](../ticket-triage/SKILL.md) (ticket→person): here the input is the **dev** and the output is the **best card** open and unassigned on the boards.

Seguir [`new-task-readonly`](../../rules/new-task-readonly.mdc) e [git-github.mdc](../../rules/git-github.mdc). **Nunca** escrever no GitHub neste fluxo.

## Locale

| Superfície | Idioma |
|------------|--------|
| Esta skill | **pt-BR** com acentos |
| Resposta no chat | **pt-BR** com acentos |
| Logins / paths GitHub | como no remoto |

## Quando usar

- `/new-task <dev>`, "próxima tarefa do X", "card para o X", "o que o X pode pegar"
- `/new-task refresh-profile <dev>`, “atualizar perfil do X”, “regenerar perfil”
- Cita skill `new-task`

## When not to use it

- Ticket → responsável → `ticket-triage`
- Review de PR → `pr-review`
- Implementar o card → ai-development-workflow / `.issues/` de produto
- Atribuir no board → **fora de escopo**; humano faz manualmente

---

## Golden rule (non-negotiable)

| Allowed | Forbidden |
|---------|-----------|
| Read issues/PRs/projects via MCP / `gh` (read-only) | Assignee, comment, labels, milestone |
| Criar/atualizar `.perfils/<login>.md` | Mudar Status no Project (`item-edit`, `projects_write`) |
| Criar `.new-tasks/<timestamp>-<login>.md` (Modo A) | Criar/editar/fechar issue no remoto |
| Chat summary + read-only reminder | Any GitHub write "because the recommendation is obvious" |

**Erro comum:** concluir o card ideal e atribuir/comentar — **proibido**. Só análise local.

---

## Roteamento de modos

Before any analysis, pick the mode:

| Entrada | Modo |
|---------|------|
| `/new-task <dev>`, "próxima tarefa", "card para o X" | **A — recommend** |
| `/new-task refresh-profile <dev>`, `/new-task --refresh-profile <dev>`, “atualizar/regenerar perfil do X” | **B — refresh-profile** |
| `/new-task <dev> --refresh-profile` | **A**, forcing a profile rebuild **before** the boards |

With no `<dev>` → **one** direct question. Do not invent a login.

```
## Pedido new-task
- **Modo:** recommend | refresh-profile
- **Dev:** <nome, apelido ou login>
- **Flag:** --refresh-profile (opcional, só Modo A)
```

---

## Resolver identidade

1. If it already looks like a GitHub login (`cardosoGu`, `meirelleshugo`) → use it.
2. Otherwise, map nickname → login through the **roster**: [`.opencode/references/roster-agx.md`](../../references/roster-agx.md). It is the single source; a daily nickname is **not** a login (`adriano` is `abertanha`, `romulo` is `RomuuloGoncalves`).
3. Fallback: the `aliases` field in the `.perfils/*.md` files themselves.
4. A login absent from the roster → **stop and ask**. Do not invent one, and do not treat an org member as a team dev: the roster lists 15 devs among 32 members.

Arquivo de perfil: `.perfils/<login>.md` (raiz do workspace `repos`).

---

## Modo B — refresh-profile

**Profile only.** It does not query the boards. It does not write `.new-tasks/`.

Two sub-modes. The default is **incremental**; bootstrap is for a new profile or when the whole window is being rebuilt.

| Invocação | Sub-modo | Janela buscada |
|-----------|----------|----------------|
| `refresh-profile <dev>` | incremental | `created:>=<updatedAt>` — só o delta |
| `refresh-profile <dev> --bootstrap` | bootstrap | 365 dias; **reseta** `historySince` |
| profile missing or without `historySince` | bootstrap | same, automatic |
| `refresh-profile --all [--bootstrap]` | lote | itera os 15 logins do roster |

```
new-task (refresh-profile):
- [ ] 1. Resolver login pelo roster
- [ ] 2. Ler .perfils/<login>.md: guardar ## Estilo de trabalho e ## Notas manuais
- [ ] 3. Decidir sub-modo (historySince presente? flag --bootstrap?)
- [ ] 4. Coletar PRs read-only na janela do sub-modo
- [ ] 5. Agregar e MESCLAR nos contadores existentes (nunca substituir no incremental)
- [ ] 6. Gravar; restaurar as duas seções escritas à mão
- [ ] 7. Chat: path + what changed; boards not queried; nothing on GitHub
```

### Fontes (read-only)

Dois scripts versionados no hub, rodados **da raiz do workspace**:

```bash
# 1. coletar (read-only) -> .perfils/.raw/<login>.json
node .opencode/skills/new-task/scripts/collect-prs.mjs <login> <since> [until]

# 2. montar o markdown, preservando as seções escritas à mão
node .opencode/skills/new-task/scripts/build-profile.mjs [login...]
```

`collect-prs.mjs` uses `gh api graphql` with `search(type: ISSUE)` and `is:pr author:<login> org:AGX-Software`. A deliberate choice: GraphQL costs ~1 point per 100 PRs (5000/hour), while the REST search allows **30 requests/minute** and blows up on a batch — the 15-dev bootstrap comes in at ~65 points. Above 1000 results the script slices the window by semester, because the search API caps at 1000.

`build-profile.mjs` reads the JSON, merges it with the existing profile and writes. It accepts `TODAY`, `HISTORY_SINCE`, `PERFILS_DIR` and `RAW_DIR` as environment variables; without them it uses today and `<cwd>/.perfils`.

Saída da coleta: `repos`, `cards`, `ccScopes`, `termos`, `portPRs`, `mudancasLogicas`.

**Como o script mede** (importa para ler as tabelas):

- **The card** comes from the title, which has 6 conventions in the org: `[7639] - [TICKET] …`, `[PRODUCTION] 7384 …`, `3470 …`, `fix(bhs): …`, `7614-fix(auth): …`, `… - #8522`.
- **A logical change** = a distinct title. The same work ported to 4 branches is 1 change, not 4.
- **A port PR** (`Main to Production`, `Merges X to Y`) is counted separately: it is volume, not feature work.
- **A feature** must span 2+ cards or 4+ repos. A term from a single title is not a feature — the table may stay empty.

**Local supplements:** `.opencode/references/daily-standup-examples.md` and `analise-orion` if metrics exist. They feed `## Estilo de trabalho`, not the numbers.

### Merge incremental

```
delta        = PRs com created >= updatedAt
por repo:      PRs += delta;  Último PR = max(atual, delta)
por feature:   Mudanças += delta;  Evidência += cards novos
tarefas:       prepend(delta);  manter 25 mais recentes + "… e N anteriores"
prsNaJanela   += |delta|
updatedAt      = hoje
historySince   = INALTERADO
status         = |delta| > 0 ? ativo : inativo
```

Deduplicate by `<repo>#<PR number>` and by card number — running the refresh twice in a row must be a **no-op** the second time.

### Chat (Modo B)

- Path: `.perfils/<login>.md` e sub-modo usado
- Summary diff: PRs added, repos that changed position, new cards, `status` change
- Notice: the next `/new-task <dev>` will use this cache (30-day TTL)
- No lote: quantos perfis foram feitos, quantos saltados, e `gh api rate_limit` ao fim

---

## Modo A — recommend

```
new-task (recommend):
- [ ] 1. Resolver login
- [ ] 2. Carregar ou montar perfil (.perfils/)
- [ ] 3. Listar boards 18 e 26 (read-only)
- [ ] 4. Filter Tarefa Pendente with no assignee + the mandatory exclusions
- [ ] 4b. Validar finalistas com gh issue view (state, labels, projectItems 18/26)
- [ ] 5. Ranquear → #1 + alternativas
- [ ] 6. Gravar .new-tasks/ + chat
- [ ] 7. Confirmar: nenhuma ação no GitHub
```

### 2. Perfil

| Condição | Ação |
|----------|------|
| `.perfils/<login>.md` exists, `updatedAt` &lt; 30 days, **without** `--refresh-profile` | Read the cache; do **not** rebuild |
| `updatedAt` &gt;= 30 dias, ou flag `--refresh-profile` | Refresh **incremental** (Modo B), depois seguir |
| Ausente, ou sem `historySince` | **Bootstrap** de 365 dias (Modo B), depois seguir |

Read from the profile: `## Repositórios por atuação` and `## Features / áreas por atuação` (fit), `## Tarefas desenvolvidas` (continuity), `## Notas manuais` (hand-written fit and anti-fit), and the `status` field.

### 3–4. Boards (somente leitura)

Projects:

- [Equipe 3 - Órion #18](https://github.com/orgs/AGX-Software/projects/18)
- [Board Principal #26](https://github.com/orgs/AGX-Software/projects/26)

Preferência de dados:

1. MCP GitHub Toolbox — `projects_list` / get (**read**)
2. Fallback: `gh project item-list <N> --owner AGX-Software --limit 1000 --format json --query "…"`

If the MCP tool is absent from the session, go straight to `gh` **without commenting on the absence**: the artifact is the deliverable, not a tool diagnostic.

Filtro alvo:

- Status do project (**Órion #18** ou **Principal #26**): **`Tarefa Pendente`**
- Sem assignee (`no:assignee` / `assignees` vazio)
- Issue **`OPEN`** (`gh issue view --json state`)
- **No** **`especificação`** / **`especificacao`** label (case insensitive) — a spec card, not implementable
- Project status **≠ `Não será feito`** on #18 or #26 (`projectItems` in `gh issue view`)

Deduplicar entre 18 e 26 por `content.number` (preferir URL do board).

### Mandatory exclusions — always validate

`item-list` **alone is not enough**: a closed issue can remain Tarefa Pendente in the project; a card can be `Não será feito` on the target board yet show up in a stale cache.

Antes de ranquear, confirmar cada finalista:

```bash
gh issue view <N> --repo AGX-Software/board --json state,labels,projectItems
```

| Descartar se | Motivo |
|--------------|--------|
| `state` ≠ `OPEN` | Card fechado no GitHub |
| `projectItems` for Órion/Principal = `Não será feito` | Won't do on the board |
| Label `especificação` / `especificacao` | Spec — a dev does not implement it |

Do **not** use `gh project item-edit`, `gh issue edit`, `gh issue comment`, or MCP `issue_write` / `projects_write` / `add_issue_comment`.

### 5. Ranqueamento

Ordenar candidatos por:

1. **Fit** — match the card's title/labels/body against `## Features / áreas por atuação` and `## Repositórios por atuação`. Cite the number: "`core` 34 PRs", "NIO 75 mudanças". Fit from the table beats fit from impression.
   - **Resolve the card to a `FEAT-*` first** with [`feat-map-consult`](../feat-map-consult/SKILL.md) when it looks like AGX product work. The pack's `repos:` list is a fact; a keyword match against the profile is an inference, and the fact wins. It also catches the case a keyword misses: a card whose title names one product but whose feature touches three repos.
   - Read-only, and it does not loosen the `new-task-readonly` lock — nothing is written to the brain, to GitHub, or outside `.perfils/` and `.new-tasks/`.
   - Unreachable or no matching feature → `UNCERTAIN: sem FEAT correspondente`, then rank on the profile tables alone. Never block the recommendation on the consult.
2. **Continuidade** — card ligado a um card de `## Tarefas desenvolvidas` (mesmo número, ou escopo vizinho).
3. **Escopo** — preferir fechado (minor-fix) vs epic sem spec; cruzar com `## Estilo de trabalho`.
4. **Urgency** — labels/severity when explicit.
5. **Blockers** — descartar ou rebaixar se depende de outro DEV/ambiente externo sem progresso.
6. **Notas manuais** — `Bom fit` / `Evitar como primeira opção` are explicit human instruction: honor them above the numbers.

Ajustes obrigatórios:

- `status: inativo` in the profile → do **not** recommend. Say the dev has no PR in the last window and ask whether they are back.
- `prsDePort` high relative to `prsNaJanela` (e.g. 68%) → the volume is release work, not feature work. Do not infer domain from the raw PR count in that case; use `Mudanças`.
- A profile whose `updatedAt` is over 30 days old and could not be refreshed → state the date and treat the fit as an indication, not a fact.

Entregar:

- **#1 recomendado** com justificativa
- **1–2 alternativas**
- **Discarded** ones, briefly (why not now)

### 6. Artefato `.new-tasks/`

```text
.new-tasks/<YYYY-MM-DD-HH-MM-SS>-<login>.md
```

**Archiving.** Before writing, if `.new-tasks/` holds a loose file from a previous month, move it
into `MM-AAAA/` (create the folder) and only then write. Only the current month stays loose at the root.
It is a local `mv` — not a GitHub write, and it needs no override.

Template mínimo:

```markdown
# new-task — <Nome> (`<login>`)

| Campo | Valor |
|-------|--------|
| Data | … |
| Modo | recommend |
| Perfil | `.perfils/<login>.md` |
| Boards | 18, 26 |
| Filtro | Tarefa Pendente + sem assignee + open + sem especificação + ≠ Não será feito |

## Perfil (resumo)

…

## Candidatos fortes

| # | Card | Fit | Escopo | Notas |
|---|------|-----|--------|-------|

## Recomendação #1

…

## Alternativas

…

## O que não pegar agora

…

## Confirmação read-only

Nenhuma ação foi tomada no GitHub (sem assignee, comentário ou mudança de status).
```

### Chat (Modo A)

- Path do `.new-tasks/…`
- Recomendação #1 em 3–6 linhas
- Fixed sentence: **nenhuma ação foi tomada no GitHub**

---

## What this skill does not do

- It does not implement the card
- It does not assign / comment / move status
- It does not query the boards in Mode B
- It does not regenerate the profile on every Mode A run when the cache is fresh (unless flagged)
- It does not use other project numbers unless the user asks explicitly

## Related skills

| For | Use |
|---|---|
| Which person takes a given ticket | [`ticket-triage`](../ticket-triage/SKILL.md) — the inverse direction |
| Where in the code the recommended card lives | [`agx-oracle`](../agx-oracle/SKILL.md) |
| The feature knowledge behind the fit | [`feat-map-consult`](../feat-map-consult/SKILL.md) |
| Writing the proposal once the card is picked | rule `ai-development-workflow` (§ 2.2) → `.issues/` |
