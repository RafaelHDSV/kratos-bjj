# `.reviews/` artifact format

> Reference for skill [`pr-review`](../SKILL.md). Load together with `flow-a-b.md`: this file is the document shape, the worked example, and the chat response.
>
> **Instructions in English; artifact content stays pt-BR.** Every fenced block below is literal output — headings, field names and sample text are the pt-BR the skill actually writes. Do not translate what is inside a fence, and do not translate a field name quoted in prose (`Verificado`, `Onde`, `Texto para colar`).

## Output: `.reviews/` artifact

### Locale

**pt-BR** UTF-8 with accents. Section headings below in pt-BR.

### Required document structure

Omit empty optional rows/sections rather than filling with "Não se aplica" everywhere. For required analysis sections that truly have nothing (e.g. zero RCs): write a one-line note under the heading (`Nenhuma RC.`).

**Do not** include these removed sections: Escopo analisado; Testes e validação manual; Pontos positivos; Riscos residuais e rollback; Dúvidas do revisor; Sugestão de comentário no GitHub (global); Status. Useful bits may go into Resumo executivo or Histórico **Delta**.

#### Top matter (no numbered section)

1. **H1** — `# Review — <repo> · PR #<N>`
2. **Subtitle** — one line: PR title from MCP/`gh` (no Flow A/B, no "nenhuma ação no GitHub")
3. **Metadata table** — only these fields:

| Campo | Notes |
|-------|--------|
| Data | `DD/MM/YYYY às HH:MM:SS` |
| PR | Markdown link to the PR |
| Repositório | `owner/repo` |
| Autor | display name + login when known |
| Base ← Head | branches |
| **Head SHA** | **Required on every write.** Full 40-char commit OID of the PR tip that was analyzed (`head.sha` / `headRefOid`). Used by the same-head early exit. |
| Diff | `+X / −Y · Z arquivos` |
| Veredito preliminar | e.g. `` `request_changes` `` |
| **Achados** | **Required.** Counts, e.g. `3 RCs · 4 melhorias · 3 perguntas`. Optionally note severity highlight (`1 blocker`). When a finding was barred by the verification gate or suppressed, append `· N não verificados` — the number makes it visible when the gate is too tight. Update on every rewrite. |
| **PRs HML** | **Productive-base PR only.** Sibling links with per-PR state: `[#9029](…) APPROVED por @me · [#9144](…) MERGED sem sua aprovação`. See [`hml-prod-parity.md`](hml-prod-parity.md) |
| **PRs irmãos (PROD)** | **Productive-base PR with siblings only.** Links with base and state: `[#9199](…) production · APPROVED por @me em cd0f007` · `[#9201](…) production-server · aprovação antiga (a74deed ≠ head)`. Mark the anchor with `âncora`. See [`hml-prod-parity.md`](hml-prod-parity.md) § *Productive siblings* |
| **Filhos PROD** | **Anchor only** (batch § S6, ≥2 siblings in the set). Each child with link, base and **parity %** vs this PR: `[#9201](…) production-server · 100%` · `[#9203](…) production-hooks · 98,9%`. `%` = `coveragePct` from `diff-coverage.mjs` (`--prod` = anchor diff, `--hml` = child). Omit when the sibling set has one member |
| **Âncora PROD** | **Child only** (same batch). Link + base + **parity %** with the anchor: `[#9199](…) production · 100%`. Omit when not a child of a batch set |
| **Cobertura** | **Productive-base PR only.** The surface in one line: `98,1% · 20 linhas órfãs · 2 de PR não aprovado`. When `exact`: `100% · nenhuma linha órfã` |
| **Pending review** | **Only with `--comment`.** After publish: `PENDING · reviewId … · N inline · M no corpo`. When the anchor-child omit gate fired ([`comment-on-github.md`](comment-on-github.md)): `omitido — igual à âncora #N; comentar na âncora` (no `reviewId`) |
| **Hash das mudanças** | **Productive-base PR only.** `prodChangeHash` from `diff-coverage.mjs` — lets a revisit re-check parity without downgrading the diffs again |

**Forbidden in header table:** Tip, Fonte, Foco. **Forbidden:** opening blockquote about Fluxo / GitHub unreadiness.

4. **`## Vínculos do PR`** — structured table; omit rows with no data:

```markdown
## Vínculos do PR

| Item | Detalhe |
|------|---------|
| Issue | [board#7100](…) |
| Título | … |
| Estado | `OPEN` |
| Reviewers solicitados | `login1`, `login2` |
| Reviews publicadas | nenhuma |
| Irmãos PROD (âncora) | **Anchor:** `[#9201](…) production-server · 100%` · `[#9203](…) production-hooks · 98,9%` — same `%` as **Filhos PROD** in the metadata table |
| Irmãos PROD (filho) | **Âncora:** `[#9199](…) production · 100%` — same `%` as **Âncora PROD** in the metadata table |

When the batch sibling set has only one PR, omit the Irmãos PROD rows and the **Filhos PROD** / **Âncora PROD** metadata fields.

#### Numbered sections

| # | Section | Notes |
|---|---------|--------|
| 1 | **Resumo executivo** | 3–8 lines. Optional short praise / positive security note here (no dedicated positives section). If **§5 Porta HML → produção** was applied, state the HML PR, the parity result and the effect on the verdict. |
| 2 | **Contexto** | Issue/card, acceptance criteria, wiki, sibling PRs; include the HML PR and whether it was `APPROVED`/`MERGED` when this is a port. Subsection **`### Cobertura do card`** (required — see below). If §3.1.1 fired: subsection **`### Remoções analisadas`** (table required). If §3.3 ran: subsection **`### Reviews já publicadas`** |
| 3 | **CI e checks** | Status table only. Do **not** append a loose "Reviews GitHub: …" line (that belongs in Vínculos). |
| 4 | **RCs** | `RC-NN` + technical fields + **Texto para colar**. Under HML parity: only findings **new** to the port (or a real regression in CI — billing alone does not count). |
| 5 | **Melhorias** | `MEL-NN` + technical fields + **Texto para colar**. Gaps already accepted in HML belong here (or are omitted), not as an RC. **Cap of 3.** Anything beyond that becomes **one line** in Resumo executivo, not an item. Basis: an average of 2.68 improvements per artifact across 421 artifacts, and only **15%** reviewer engagement when an improvement is the only content (run 3). Improvement volume is not a measure of review quality. |
| 6 | **Perguntas para o autor** | `Q-NN` — no mandatory Texto para colar. The **Onde** field (`path:linha`) becomes required when the session may use `--comment`: without it the question cannot anchor in the diff and falls into the pending review body |
| 7 | **Segurança e dados sensíveis** | **Only if real security problems** (see below) |

Then (when applicable) **`## Achados não verificados`** (appendix), then **`## Arquivo de revisões`**
(archived prior bodies), then **`## Histórico de revisões`**, then footer.

#### `### Cobertura do card` (inside section 2, required)

Output of § 2.1 of [`flow-a-b.md`](flow-a-b.md) — declared intent × what shipped.

```markdown
### Cobertura do card

| Aspecto | Situação |
|---------|----------|
| Intenção declarada | Permitir reverter status de proposta aprovada (board#7100, 3 critérios) |
| Entregue | Rota de revert + serviço + auditoria em S3 |
| Veredito de escopo | `requisito faltando` |

- **Não coberto:** critério 3 do card (notificar o autor da proposta revertida) — sem contrapartida no diff.
- **Fora do escopo:** `src/utils/date.ts` — refactor não mencionado no card nem no corpo do PR.
```

Scope verdict: `limpo`, `escopo extra`, `requisito faltando`, or the last two together. With no card and
no PR body, declare the source used (`intenção inferida dos commits`) instead of dropping the subsection.

#### `### Delta em relação ao HML` (inside section 2, conditional — coverage < 90%)

Output of § 5.5 of [`flow-a-b.md`](flow-a-b.md). Only when HML siblings **were** identified but coverage
did not reach the threshold, and the analysis was therefore complete.

```markdown
### Delta em relação ao HML

| Aspecto | Situação |
|---------|----------|
| PRs HML no conjunto | [#9029](…) `APPROVED por @me`, [#9116](…) `MERGED sem sua aprovação` |
| Cobertura | 74,3% de 1068 linhas — abaixo do limiar de 90%, análise completa |

Arquivos com mais linhas fora do que já passou por você:

| Arquivo | Linhas órfãs |
|---------|--------------|
| `source/models/Indiky/WebNotificationClient/WebNotificationClientRepository.ts` | 61 |
| `source/features/WebNotification/WebNotificationController.ts` | 38 |
```

#### `## 2. Status das RCs do HML` (required in the parity artifact)

Output of step 4 of [`hml-prod-parity.md`](hml-prod-parity.md). One row per comment **you**
published on the HML PR.

```markdown
## 2. Status das RCs do HML

| RC no HML | Onde | Status | Evidência no PROD |
|-----------|------|--------|-------------------|
| [#9029 comentário](…) "falta await no unset" | `UpdateProposalService.ts:210` | `atendida` | `await this.unset(...)` em `UpdateProposalService.ts:214` |
| [#9116 comentário](…) "sem índice em fingerprint" | `WebNotificationClientSchema.ts:41` | `não atendida` | `fingerprint: { type: String }` — segue sem `index: true`, linha 41 |
| [#9132 comentário](…) "isso é nit de nome" | `SelfContractRules.ts:12` | `não aplicável` | Era nit, sem ação pedida |
```

`não atendida` becomes an `RC-NN` in section 4 and drives the verdict to `request_changes`.
`inconclusiva` drives it to `aprovar_com_ressalvas`. In both cases the parity banner does **not** appear.

#### `### Reviews já publicadas` (inside section 2, conditional on § 3.3)

```markdown
### Reviews já publicadas

| Autor | Onde | Classe | Resumo |
|-------|------|--------|--------|
| `Copilot` | `UpdateProposalService.ts:88` | válido | Falta await no unset — vira RC-02 |
| `Copilot` | `index.ts:12` | falso positivo | Import é usado no bloco de tipos; evidência na linha 40 |
| `mfernandanll` | `ForceStatusService.ts:31` | divergência | Ver Q-01 |
```

`falso positivo` is **reserved for bots**. Disagreement with a **human** comment becomes a `Pergunta` in
section 6 or a note in Resumo — never the false-positive label.

#### `## Achados não verificados` (appendix, conditional)

Findings barred by the verification gate (confidence 3-5 for lack of a quotable excerpt). They exist so
calibration can be audited: if the appendix is always full while sections 4/5 are always empty, the gate
is too tight, and that is Flow C material.

```markdown
## Achados não verificados

> Não entraram nas seções 4 e 5 por falta de evidência citável. Não são RCs.

| Dimensão | Onde | Suspeita | O que faltou verificar |
|----------|------|----------|------------------------|
| `3. Performance :: N+1` | `ProposalService.ts:120` | Possível N+1 no populate de itens | Não confirmei o volume real nem se há índice |
```

Footer: `*Gerado pela skill pr-review — análise local apenas; nenhuma ação foi tomada no GitHub.*`

### RC / Melhoria item format

```markdown
### RC-01 — título curto
- **Severidade:** major
- **Verificado:** sim
- **Dimensão:** `1. Correctness :: falha parcial silenciosa`
- **Tipo:** RC
- **Onde:** path:linha
- **Evidência:** `trecho verbatim que motiva o achado`
- **Problema:** …
- **Impacto:** …
- **Correção sugerida:** …
- **Reincidente:** RC-03 da revisão de 22/07/2026   <!-- só quando aplicável -->
- **Levantado antes por:** `Copilot` em `path:linha`  <!-- só quando veio da §3.3 -->


**Texto para colar:**
> Bloco 1 — o que quebra. Sem repetir o arquivo: ele já está em **Onde**, e no GitHub o comentário nasce ancorado na linha.
>
> Bloco 2 — quando quebra, com o cenário concreto.
>
> Bloco 3 — o que mudar. Autossuficiente: o dev corrige **sem ler o resto do artefato**.
```

Same pattern for `MEL-NN` (Tipo: Melhoria). One paste text per actionable RC/Melhoria.

| New field | Rule |
|-----------|------|
| **Verificado** | Required on RC and Melhoria, `sim` or `não`. Binary: [`flow-a-b.md`](flow-a-b.md) § 4.2. `não` does **not** appear here — it goes to `## Achados não verificados` |
| **Dimensão** | Required on RC and Melhoria. Which item of [`technical-checklist.md`](technical-checklist.md) produced the finding, as `<N. Dimensão> :: <item>`. A finding that fits no existing item: write `— fora do checklist`, which signals a missing item. **This is what lets calibration measure which items never pay off** — without this field, run 3 could only classify 31% of findings |
| **Evidência** | Required. Verbatim excerpt with `arquivo:linha` proving the claim (§ 4.1). Without it the finding does not ship. For a framework-generated symbol: cite the construct that creates it (schema, decorator, migration), not the literal name |
| **Reincidente** | Re-review only, when the finding was already in the archived revision (§ 4.4) |
| **Levantado antes por** | Only when the finding came from § 3.3 triage — it gives credit and stops the author reading it as a duplicate |

**`Verificado`, `Dimensão` and `Evidência` never enter the `Texto para colar`.** They are instruments of
the reviewer and of Flow C; the paste block is written for the PR author. A `Verificado: não` finding has
no paste text — it stayed in the appendix; if the reviewer still needs to know, it gets one line in
Resumo executivo, in plain language (`não consegui confirmar sem rodar; vale checar antes do merge`).

#### `Texto para colar` rules (developer-facing)

This text **is** the RC — it goes to GitHub anchored in the diff and the PR author fixes the code from it.
Write it the way a colleague writes a PR comment: direct, short, no report register.

**Shape before content.** Blocks of one to three sentences, **separated by a blank line**. Three blocks is
the usual ceiling — what breaks · when it breaks · what to do. A six-line paragraph gets skimmed, and the
fix is usually at the end of it.

| Must carry | Detail |
|------------|--------|
| **What breaks** | The real condition in the code, not a paraphrase of the diff |
| **Concrete scenario** | Input → wrong state, when it helps pin the bug down |
| **Actionable fix** | What to change. More than one path only when both are defensible |
| **Verification** | When applicable, the test/assertion that proves the fix |

**Do not restate the location.** The comment is born anchored to `arquivo:linha` and the author is looking
right at the excerpt — in the artifact, the **Onde** field sits one line above. Opening with
*"No `FormSimulation`, a função `onSubmit`…"* spends the first sentence saying what the screen already
says. Start with the problem: *"Quando o submit falha, o `loading` fica `true` para sempre."* Name another
file only when the finding **crosses** files — there the name is information, not echo.

**Tics that make the text read as generated.** Guard 4 of `--comment` catches none of these — they are on you:

| Tic | Instead |
|-----|---------|
| A bold label mirroring an artifact field (`**Problema:**`, `**Impacto:**`, `**Sugestão:**`) | Prose. The fields are the reviewer's instrument; the author wants the sentence |
| Ceremonial opening — *"Notei que…"*, *"Vale a pena considerar…"*, *"Seria interessante…"* | The direct claim |
| Courtesy closing — *"No geral, ótimo trabalho!"*, *"Deixo como sugestão!"* | Nothing. A PR comment needs no goodbye |
| An impact paragraph that only restates the previous one | Cut it. If the impact is not obvious, one sentence; if it is, none |
| Three fix options when one is right | The right one. List an alternative only when you would hesitate yourself |
| A hedge that decides nothing — *"pode ser que em alguns casos…"* | The exact condition. Without it the finding does not pass the § 4.1 gate |

- Light markdown is welcome: `inline code`, and a numbered list when the fix genuinely has steps. Headings, tables and nested quotes inside the comment, no.
- Anticipate misreadings: if the author might think "that's already handled", say what does **not** handle it (e.g. `o force já chama o UPS; o problema não é a delegação`).
- Do not depend on artifact-internal IDs (RC-NN, section numbers); the text must stand alone.
- A process blocker RC (e.g. red CI) may be short, but still says **what to do** to unblock.

### Segurança — conditional

Include `## 7. Segurança e dados sensíveis` **only** when there is a real security problem, e.g.:

- secret / credential in the diff
- auth bypass, IDOR, injection, XSS
- improper PII / sensitive data exposure
- weak permissions for a high-risk operation

**Do not** create the section for an all-positive security scan (AGX-only auth, private ACL, no secrets, etc.). Optionally one sentence in Resumo executivo instead.

### Minimal example (shape reference)

```markdown
# Review — core · PR #8465

Bypass autenticado de status de proposta (revert / force / backups)

| Campo | Valor |
|-------|--------|
| Data | 22/07/2026 às 12:33:02 |
| PR | [AGX-Software/core#8465](https://github.com/AGX-Software/core/pull/8465) |
| Repositório | `AGX-Software/core` |
| Autor | MathGueff (`Matheus Augusto Santos Gueff`) |
| Base ← Head | `main` ← `feature-branch` |
| Head SHA | `a1b2c3d4e5f6789012345678901234567890abcd` |
| Diff | +2665 / −32 · 25 arquivos |
| Veredito preliminar | `request_changes` |
| Achados | 1 RC · 0 melhorias · 0 perguntas (1 major) · 1 não verificado |

## Vínculos do PR

| Item | Detalhe |
|------|---------|
| Issue | [board#7100](https://github.com/AGX-Software/board/issues/7100) |
| Estado | `OPEN` |
| Reviewers solicitados | `mfernandanll`, `RafaelHDSV` |
| Reviews publicadas | nenhuma |

## 1. Resumo executivo

O PR entrega bypass de status (revert/force/backups) restrito a Level.agx, com audit e S3.
Há gap: force não limpa situationsDates ao sair de approved/reproved. Veredito: `request_changes`.

## 2. Contexto

| Item | Detalhe |
|------|---------|
| Issue | [board#7100](…) — feature Postman para reverter approve/reprove |

### Cobertura do card

| Aspecto | Situação |
|---------|----------|
| Intenção declarada | Reverter approve/reprove via Postman, restrito a Level.agx (board#7100) |
| Entregue | Rota + serviço de revert, force e backups, com auditoria em S3 |
| Veredito de escopo | `limpo` |

## 3. CI e checks

| Check | Status | Observação |
|-------|--------|------------|
| Run Tests | fail | Bloqueia merge até verde |

## 4. RCs

### RC-01 — `force` não limpa `situationsDates`
- **Severidade:** major
- **Verificado:** sim
- **Dimensão:** `1. Correctness :: side effect condicional`
- **Tipo:** RC
- **Onde:** `ForceProposalStatusService.ts:64`
- **Evidência:** `await this.updateProposal({ situation })` — sem o `$unset` que `updateMultiple` faz em `UpdateProposalService.ts:210`
- **Problema:** Revert e updateMultiple limpam approved/reproved; force não.
- **Impacto:** Datas stale com situation já alterada.
- **Correção sugerida:** No UPS, para force, aplicar o mesmo unset.

**Texto para colar:**
> Ao forçar status saindo de approved/reproved, `situationsDates.approved|reproved` não é limpo — `revert` e `updateMultiple` limpam.
>
> O registro fica com a situation nova e a data antiga, e quem lê `situationsDates` depois acredita na data.
>
> No UPS, para `forceProposalStatus`, aplicar o mesmo unset do `updateMultiple`.

## 5. Melhorias

Nenhuma melhoria.

## 6. Perguntas para o autor

Nenhuma pergunta.

## Histórico de revisões

| Quando | Veredito | Delta | Conteúdo |
|--------|----------|-------|----------|
| 22/07/2026 às 12:33:02 | `request_changes` | Revisão inicial | **atual** (acima) |

---

*Gerado pela skill pr-review — análise local apenas; nenhuma ação foi tomada no GitHub.*
```

---

## Parity artifact (productive PR, coverage ≥ 90%)

The **short** shape, used when the gate in [`hml-prod-parity.md`](hml-prod-parity.md) fires. It replaces
the 7 sections: they already ran on the HML PR you approved. The **one canonical file per PR** contract and
the recorded `Head SHA` still apply.

Structure: top matter (with `PRs HML`, `Cobertura`, `Hash das mudanças`) → `## 1. Paridade` →
`## 2. Status das RCs do HML` → `## 3. Achados nas linhas órfãs` (only if there is surface) →
`## Histórico de revisões` → footer. **No** Cobertura do card, Remoções analisadas, detailed CI or
Melhorias — none of that changed relative to what you already reviewed.

```markdown
# Review — core · PR #9148

[PROD-SERVER] 7833/7864 - Captura antecipada de Web Push + PushNews

> **Os PRs são exatamente iguais aos de HML que você já aprovou — não há review a fazer.**
> Cobertura 100%, nenhuma linha órfã, e todas as RCs que você levantou em HML estão atendidas.

| Campo | Valor |
|-------|--------|
| Data | 17/09/2026 às 14:22:10 |
| PR | [AGX-Software/core#9148](https://github.com/AGX-Software/core/pull/9148) |
| Repositório | `AGX-Software/core` |
| Autor | … |
| Base ← Head | `production-server` ← `7833-7864-prod-server` |
| Head SHA | `a1b2…` |
| PRs HML | [#9029](…) `APPROVED por @me` · [#9116](…) `APPROVED por @me` |
| Cobertura | 100% · nenhuma linha órfã |
| Hash das mudanças | `f3a9…` |
| Diff | +820 / −248 · 28 arquivos |
| Veredito preliminar | `aprovar` |
| Achados | paridade confirmada · 0 RCs |

## 1. Paridade

| Aspecto | Situação |
|---------|----------|
| Irmãos identificados por | cards `7833`/`7864` do título, confirmados por assunto de commit |
| Linhas alteradas no PROD | 1068 |
| Cobertas pela união dos HML aprovados | 1068 (100%) |
| Linhas órfãs | nenhuma |
| Cobertas só por PR não aprovado por você | nenhuma |

## 2. Status das RCs do HML

(tabela — ver acima)

## Histórico de revisões

| Quando | Veredito | Delta | Conteúdo |
|--------|----------|-------|----------|
| 17/09/2026 às 14:22:10 | `aprovar` | Paridade HML confirmada (100%) | **atual** (acima) |

---

*Gerado pela skill pr-review — análise local apenas; nenhuma ação foi tomada no GitHub.*
```

**With a non-empty surface:** the banner blockquote does **not** appear. In its place, one line in
`## 1. Paridade` stating how many lines fell outside, and section `## 3. Achados nas linhas órfãs` carrying
`RC-NN` / `MEL-NN` in the normal format — same checklist, same § 4.1 verification gate, only the scope is
those lines.

**With a productive sibling in the union** (`skipped_parity_prod`): the same shape, and `## 1. Paridade`
gains the missing-line table. The banner, when it ships, names the sibling instead of HML:
*"Este PR é idêntico ao #9199 (`production`) que você já aprovou — não há review a fazer."*

```markdown
### Linhas do irmão que faltam aqui

| Arquivo | Linhas | Classe | Evidência |
|---------|--------|--------|-----------|
| `source/models/Indiky/ProposalStatus/ProposalStatus.ts` | 179 | `já na base` | presente em `production-hooks` (arquivo de 6011 bytes, trecho `…`) |
| `source/services/NioWebhookMappingService.ts` | 10 | `ausente no ambiente` | 404 em `jobs` |
| `source/middlewares/indiky/indikyReadOnlyMiddle.ts` | 3 | `não portado` | → `RC-01` |
```

**`aguardando_ancora`** (productive sibling in a batch, anchor not yet approved by you): same shape, no
banner. The metadata table's `Veredito preliminar` is `` `aguardando_ancora` `` and a line right under the
title says which approval unlocks it:

```markdown
> **Aguardando a sua aprovação do #9199 (`production`) no GitHub.** O delta em relação a ele está abaixo;
> veredito local da âncora: `request_changes` · 2 RCs — elas valem para este PR também.
```

The anchor's RCs are **not** copied into section 4 here: they are cited by number, and they reach this PR
through the carry-over once the anchor is approved.

**Anchor with children (batch § S6, metadata example):**

```markdown
| PRs irmãos (PROD) | [#9199](…) `production` · **âncora** · APPROVED por @me · [#9201](…) `production-server` · [#9203](…) `production-hooks` |
| Filhos PROD | [#9201](…) `production-server` · 100% · [#9203](…) `production-hooks` · 98,9% |
```

**Child (same batch):**

```markdown
| PRs irmãos (PROD) | [#9199](…) `production` · âncora · … · [#9203](…) `production-hooks` · este PR |
| Âncora PROD | [#9199](…) `production` · 98,9% |
```

Format `%` with a comma as the decimal separator (`98,1%`), matching **Cobertura** elsewhere. The numeric source is always `coveragePct` from `diff-coverage.mjs`, never title or commit heuristics.

---

## Chat response (after saving)

### Single PR

1. Path to `.reviews/...`
2. Preliminary verdict (one line) — or `skipped_same_head` + prior veredito when early exit
3. Counts: RCs / melhorias / perguntas (same as **Achados**), plus `N não verificados` when any
4. **Cobertura do card** in one line — `limpo`, `escopo extra` or `requisito faltando` (§ 2.1)
5. Top 3 findings (blocker/major first) — omit on `skipped_same_head` (point to existing file)
6. On skip: Head SHA + note that `--force` / `refazer` reanalyzes
7. Reminder: *Nenhuma ação foi tomada no GitHub — use o markdown para sua review manual.*

### `skipped_parity_hml` (productive PR with parity)

1. **First line, when the surface is empty:** that the PRs are exactly the ones already approved in HML and
   that there is **no review to do**. That is the central point of this route — say it before anything else.
2. The HML PRs in the set, with each one's state
3. Coverage and surface: `98,1% · 20 linhas órfãs em 6 arquivos`
4. HML RC status as counts: `4 atendidas · 1 não atendida · 0 inconclusivas`
5. Findings from the orphan lines, if any
6. Artifact path + verdict
7. The usual GitHub reminder

Do **not** write item 1 when there is an orphan line, a `não atendida` RC or an `inconclusiva` one — in those
cases there is review to do, and saying otherwise is this route's failure mode.

`skipped_parity_prod` answers the same way, naming the approved sibling in item 1 and adding the missing-line
counts (`179 já na base · 10 ausente no ambiente · 0 não portado`) after item 3. `aguardando_ancora` opens
with the anchor to approve and the delta size, never with "não há review a fazer".

### With `--comment` (pending review published)

After the verdict and before the reminder, add: `reviewId`, how many comments anchored inline, how many fell
into the body, and that the review is **pending your submission** — no verdict was issued on GitHub. In a
batch, a `Pending review` column in the table.

When the **anchor-child omit gate** fired (child ≥ 90% vs anchor, empty orphan surface, no delta-only findings):
state that **no** pending was created on that PR, name the anchor `#N`, and point to the anchor's pending or
artifact — not the same as `skipped_same_head`.

### Batch (Flow B or multi-URL Flow A)

1. Table: `PR | Path | Veredito | Escopo | RCs | Melhorias | Perguntas | Skip?` — `Escopo` is the § 2.1 verdict. Add a `Pending review` column only when the batch ran with `--comment`. `Skip?` carries `skipped_same_head`, `skipped_parity_hml`, `skipped_parity_prod`, `aguardando_ancora #N`, `pending_omitido_ancora #N` (child omitted pending — not a review skip), or `reused_for_comment` (not a skip: analysis reused, pending review published)
2. Optional: one-line note per PR if `insuficiente` or `skipped_same_head`
3. Same mandatory GitHub reminder (once)

If `insuficiente`: explain chain failure (MCP → 0.1 → 0.2); still save a partial file with Resumo + what evidence exists when any is available.

---

### Update in-place shape (re-review)

```dot
digraph re_review {
  rankdir=TB;
  start [label="Re-review detected"];
  read [label="Read canonical file"];
  archive [label="Archive current body under Arquivo de revisões + anchor"];
  write [label="Write new review at top"];
  history [label="Update Histórico table with links"];
  footer [label="Footer read-only"];

  start -> read -> archive -> write -> history -> footer;
}
```

1. **Current revision body** = everything from H1 until (but not including) `## Arquivo de revisões` / `## Histórico de revisões` / footer.
2. **Before overwriting:** move that body into `## Arquivo de revisões` (placed **before** Histórico), wrapped as:

```markdown
<a id="revisao-2026-07-22-123302"></a>

### Revisão de 22/07/2026 às 12:33:02 — `request_changes`

(conteúdo completo da revisão anterior)
```

   - Anchor id from the **previous** revision's Data / filename instant (`revisao-YYYY-MM-DD-HHMMSS`).
   - Preserve existing archived blocks already under `## Arquivo de revisões` (newest archive on top or append consistently — keep chronological order clear).
3. Write the **new** review at the top of the file (H1 → sections per template).
4. Update `## Histórico de revisões` (**last** section before footer):

```markdown
## Histórico de revisões

| Quando | Veredito | Delta | Conteúdo |
|--------|----------|-------|----------|
| 22/07/2026 às 14:00:00 | `aprovar_com_ressalvas` | tip mudou; RC-02 resolvido | **atual** (acima) |
| 22/07/2026 às 12:33:02 | `request_changes` | Revisão inicial | [Revisão de 22/07/2026 às 12:33:02](#revisao-2026-07-22-123302) |
```

| Row | Conteúdo column |
|-----|-----------------|
| Newest (current) | `**atual** (acima)` — no link |
| Older | Markdown link to `#revisao-…` using the archived title |

- **Delta:** 1–3 lines (tip/head change, RCs new/resolved). Prefer mentioning short SHA when the tip moved (`head a1b2c3d → e4f5a6b`).
- **First create:** single Histórico row "Revisão inicial" with Conteúdo `**atual** (acima)`; omit `## Arquivo de revisões`.

**Always** save/update the file when a **new analysis** ran (including when the user asked for a chat summary only). **Exception:** early exit `skipped_same_head` — **do not** rewrite the artifact.

---
