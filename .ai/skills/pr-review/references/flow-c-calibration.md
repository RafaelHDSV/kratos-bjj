# Flow C — self-review and calibration

> Reference for skill [`pr-review`](../SKILL.md). Load it **only** when the request is `self-review` / `calibrar`. Flows A and B do not need this file.

## Flow C — self-review / calibration

Compare, **read-only**, your published GitHub reviews against the local artifacts in `.reviews/`. It persists versioned learnings in `.ai/skills/pr-review/` to improve future reviews (Flows A/B).

**Deliverables (Flow C only):**

| Path | Papel |
|------|-------|
| `.ai/skills/pr-review/calibration/<YYYY-MM-DD-HH-MM-SS>-self-review.md` | Relatório da run |
| `.ai/skills/pr-review/references/calibration-profile.md` | Perfil cumulativo (merge) |
| `.ai/skills/pr-review/references/<topic>.md` | Thematic reference (optional, strong pattern) |
| `.ai/skills/pr-review/.raw/<run-id>.json` | Cache API (opcional, descartável) |

**`.reviews/`:** read-only — **never** write calibration there.

Contrato de merge do profile: [`calibration/README.md`](calibration/README.md).

### C.1 Identidade e janela

1. Resolver reviewer: `@me` via `gh auth status` / MCP `github__get_me` → `reviewerLogin`.
2. Ler [`references/calibration-profile.md`](references/calibration-profile.md):
   - **`lastRunAt`** (ISO-8601) → filtrar reviews com `submitted_at >= lastRunAt`.
   - **Arquivo ausente (1ª run):** bootstrap **últimos 30 dias** (`bootstrapDays: 30`).
3. Input opcional no prompt:
   - `--bootstrap 30d` — força janela fixa
   - `--since YYYY-MM-DD` — data explícita
   - PR URL(s) / `owner/repo#N` — subconjunto manual (ignora busca global)

### C.2 Coleta GitHub (read-only)

Mesma cadeia MCP → `gh` da skill; **proibido** qualquer write.

| Dado | Ferramenta |
|------|------------|
| PRs revisados por mim | `gh search prs --reviewed-by=@me --updated=><since> --json number,title,repository,updatedAt,url --limit 100` (paginar) |
| Fallback | MCP `github__search_pull_requests` — `query: "reviewed-by:<login> updated:>=YYYY-MM-DD"` |
| Review body + state | `github__pull_request_read` `method: get_reviews` (paginar) |
| Comentários inline | `method: get_review_comments` (paginar) |

Filter for **your own** reviews in state `APPROVED`, `CHANGES_REQUESTED` or `COMMENTED`. Ignore reviews from `Copilot` / bots only.

**Proibido:** `pull_request_review_write`, `gh pr review`, `gh pr comment`, MCP comment/issue writes.

Persistir raw opcional em `.ai/skills/pr-review/.raw/<run-id>.json` para reprocessamento.

Scripts opcionais (determinísticos):

```bash
node .ai/skills/pr-review/scripts/collect-reviews.mjs [since-YYYY-MM-DD]
node .ai/skills/pr-review/scripts/build-calibration.mjs <run-id>.json
```

The agent still writes the final markdown and does the semantic RC ↔ comment merge.

### C.3 Match com artefato local

Para cada PR com review minha posterior ao artefato local (ou dentro da janela):

1. Chave `<repo-slug>-pr-<N>`.
2. Glob `.reviews/*-<repo-slug>-pr-<N>.md` → the **newest** by the timestamp in the filename (same rule as Flow A/B).
3. Parsear do artefato: **Veredito preliminar**, RC-NN, MEL-NN, Q-NN, **Texto para colar**, Resumo executivo, Data.
4. Parsear do GitHub: review state, body, inline comments (path + body + line quando houver).
5. Use the artifact whose **Data** precedes the GitHub review's `submitted_at` (the review reflects what the reviewer decided after reading the artifact).

PRs explícitos no prompt limitam C.2/C.3 ao subconjunto informado.

### C.4 Classificação (por PR)

| Categoria | Critério |
|-----------|----------|
| `veredito_alinhado` | Local `aprovar` / `aprovar_com_ressalvas` ↔ GitHub `APPROVED`; local `request_changes` ↔ `CHANGES_REQUESTED` |
| `veredito_diverge` | Mismatch (ex.: local RC, GitHub approve) |
| `rc_acatada` | A local RC published on GitHub (semantic match by path/topic — an identical string is not required) |
| `rc_ignorada` | RC local ausente na review publicada |
| `mel_acatada` / `mel_ignorada` | Idem para melhorias |
| `achado_novo` | A GitHub comment with no local counterpart |
| `sem_artefato_local` | Review no GitHub sem `.reviews/` correspondente |
| `sem_acao_github` | A local artifact with no review of yours after the artifact's Data |

Record the **semantic match confidence**: `alta` / `média` / `baixa`. It is the only remaining use of
"confidence" in the skill's vocabulary — the per-finding `Confiança: N/10` field was **retired on 17/09/2026**
and replaced by the binary `Verificado: sim | não` ([`flow-a-b.md`](flow-a-b.md) § 4.2).

#### Erro de portão (desde 17/09/2026)

With the binary field, the measurable axis stops being "the skill knew it was right" and becomes
"o portão da § 4.1 está no lugar certo".

| Categoria | Critério | Leitura |
|-----------|----------|---------|
| `portao_apertado` | An artifact with `## Achados não verificados` populated and sections 4/5 empty | The gate is blocking legitimate findings; check whether the § 4.1 framework caveat is missing |
| `portao_frouxo` | Artifacts where the appendix is **always empty** | Everything is shipping `Verificado: sim`. That is what run 3 measured: 0 of 421 artifacts used the appendix |
| `verificado_descartado` | A `Verificado: sim` finding the reviewer discarded ≥ 2 times | A **suppression** candidate — the cited evidence did not sustain the claim |
| `nao_verificado_confirmado` | An appendix finding that the published review confirmed | The gate cost a real finding; worth naming the pattern as a checklist item |

#### Erro de dimensão (desde 17/09/2026)

With the per-finding `Dimensão` field, the question run 3 could not answer becomes exact:
**which items of `technical-checklist.md` never produced a finding?** Aggregate by dimension each run and
list the items with zero cumulative occurrences. An item with no occurrence across 3 consecutive runs is a
candidate for removal from the checklist — it is the only measured route for the skill to shrink.

Achado marcado `— fora do checklist` é o sinal inverso: item **faltando**. Dois achados assim no mesmo
tema, em runs diferentes, viram proposta de item novo.

An artifact from before 17/09/2026 has neither field and falls outside these categories — do not
contar como erro, apenas como fora da janela.

**Métricas agregadas:** taxa acatamento RC, taxa achados novos, divergências de veredito, falsos positivos recorrentes, erro de confiança nas quatro categorias acima.

**Promoting a pattern to the profile:** require **≥2 occurrences** in the run or cumulatively. The same holds for
promoting a **suppression** — and a suppression can never cover real security, recent code removal
(§ 3.1) or an uncovered acceptance requirement (§ 2.1).

### C.5 Outputs

#### Relatório de run

Gravar `.ai/skills/pr-review/calibration/<YYYY-MM-DD-HH-MM-SS>-self-review.md`:

- Metadados: janela, `reviewerLogin`, N PRs analisados, timestamp local.
- Tabela por PR: link, veredito local vs GitHub, RCs acatadas/ignoradas, achados novos, confiança.
- **Padrões detectados** (≥2 ocorrências).
- **Suggested skill changes** (bullets — do not apply them automatically).
- Footer: `*Fluxo C pr-review — análise local apenas; nenhuma ação foi tomada no GitHub.*`

#### Merge em `calibration-profile.md`

Atualizar [`references/calibration-profile.md`](references/calibration-profile.md):

- Frontmatter: `lastRunAt`, `bootstrapDays`, `reviewerLogin`, `totalRuns`.
- Seções regeneráveis: Métricas cumulativas, Padrões confirmados, Anti-padrões da skill, Calibrações de severidade, **Supressões confirmadas**, **Calibração de confiança**.
- **`## Confirmed suppressions`:** add a row only with ≥ 2 occurrences, always with the origin. Removing a suppression requires new evidence — record the reason in the run report.
- **`## Notas manuais`:** preservar integralmente — nunca sobrescrever.

#### Thematic references

On a strong pattern (e.g. 3× HML→PROD divergence): create/update `references/<topic>.md` and link it from the profile.

### C.6 Integration into Flows A/B

**Before** step **2. Product and business context** in every A/B review:

1. Ler [`references/calibration-profile.md`](references/calibration-profile.md) se existir.
2. Aplicar calibrações documentadas (severidade, HML→PROD, CI billing, etc.).
3. If a calibration influenced the verdict or a classification, mention it in the **Resumo executivo**: `Calibração: …`.

### C.7 Chat response (Flow C)

1. Path do run report em `calibration/`.
2. Delta resumido no profile (novos padrões / métricas).
3. Top 3 gaps (achados novos, divergências de veredito, RCs ignoradas recorrentes).
4. Ask for validation of the patterns before consolidating new thematic references.
5. Reminder: *Nenhuma ação foi tomada no GitHub.*

---
