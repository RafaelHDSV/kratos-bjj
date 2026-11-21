# Calibration — how long AGX cards really take

> **Measured:** 28/10/2026, Board Principal (#26), dev cards (Feature, Improvement, Task, Integration,
> Optimization, Specification, Legendary Task, Code Architecture). Type × size table: last 6 months
> (174 cards that reached `Hml Sup (Em Hml)` since 28/04/2026, out of 611 dev cards updated in the
> window). Analogs and the dev-estimate check: since 01/01/2026 (263 cards, measured 15/10/2026).
> **Older than ~90 days → say so in the answer ("calibração de DD/MM/AAAA") and offer a refresh.**

## The window

The estimate promises **the card leaves `Tarefa Pendente` → its first arrival in `Hml Sup (Em Hml)`**.
`calibrate.mjs` measures exactly that:

- **Start**: the first development status on Board #26 (`Em Andamento`, `Revisão de PR`, `Teste Dev`,
  `Hml Sup (Em Dev)`, `Liberado Hml`).
- **End**: the first `Hml Sup (Em Hml)` after it. Returns after a later `Testes Reprovados` do not count.
- **Net cycle**: business days, fractional, BRT, national holidays excluded, **minus** time in `Pausada`,
  `Pendente Suporte`, `Para Aprovação` or back in `Tarefa Pendente`. This is the number to compare with.
- **Size**: lines changed (additions + deletions) in the merged PRs that close the card, base
  `main`/`development` only. Lockfiles and generated files inflate it. It only exists **after** the card,
  so it checks the anchor; it never makes it.

Cards that went to production without ever passing `Hml Sup (Em Hml)` (124 of 387 in 2026) are left out.

## Net cycle by type and PR size (last 6 months)

| Tipo · linhas | n | p25 | mediana | p75 |
|---|---|---|---|---|
| Todos | 174 | 1,0 | **2,3** | 6,8 |
| Improvement · menos de 400 | 48 | 0,8 | **1,1** | 2,0 |
| Improvement · 400–1.199 | 13 | 1,2 | **4,3** | 5,8 |
| Improvement · 1.200–2.999 | 21 | 2,0 | **3,9** | 10,2 |
| Improvement · 3.000 ou mais | 10 | 2,4 | **6,6** | 9,7 |
| Feature · menos de 400 | 12 | 0,9 | **1,1** | 4,9 |
| Feature · 400–1.199 | 12 | 1,0 | **1,6** | 3,4 |
| Feature · 1.200–2.999 | 13 | 2,2 | **4,2** | 6,3 |
| Feature · 3.000 ou mais | 17 | 5,0 | **8,2** | 9,9 |
| Task (todos os portes) | 13 | 0,2 | **1,0** | 3,0 |
| Optimization (todos os portes) | 3 (amostra pequena) | 2,0 | **2,0** | 4,9 |
| Integration (todos os portes) | 3 (amostra pequena) | 5,2 | **8,7** | 11,3 |
| Specification (todos os portes) | 1 (amostra pequena) | 29,2 | **29,2** | 29,2 |
| Legendary Task (todos os portes) | 3 (amostra pequena) | 29,5 | **46,0** | 47,1 |

| Recorte | n | p25 | mediana | p75 |
|---|---|---|---|---|
| 1 repositório | 70 | 1,0 | **2,0** | 4,2 |
| 2 repositórios | 58 | 1,0 | **2,9** | 8,7 |
| 3 ou mais repositórios | 39 | 1,2 | **3,2** | 6,6 |

**Stable since 15/10/2026:** no median moved more than 0,4 day. The biggest shift is a tail, not a
center — Feature with fewer than 400 lines went from p75 1,9 to 4,9 (n 10 → 12).

**Where the time goes:** `Em Andamento` has a median of 1,1 (p75 4,0). Post-dev — PR review, `Teste Dev`,
`Hml Sup (Em Dev)`, `Liberado Hml` — has a median of **0,8** (p75 1,9). That is why the closing session
is 0,5–1 dia and never more (1 dia for 2+ repos or a flow bug — see the self-review below).

**Pace changed in 2026:** Q1 median 5,1, Q2 and Q3 median 2,2. Do not anchor on pre-April cards without
saying so.

## Why the old method over-estimated (15/10/2026)

The skill summed 5–7 blocks of at least 1 day each. #7942 came out at 13 and #7776 at 14, both above the
p75 of Feature with 3.000+ lines (12,3). Their analogs took 6,3 (#7658) and 7,8 (#7659). #7958 came out
at 7 and was published as 5 (real: 2,0; #7942 took 13,3 at the 13 published).

Manual estimates written by devs (63 cards, since 01/2026) run the other way: the real net cycle is a
median 1,4× the estimate (≤1 day: 63% on time; 2–3 days: 41%). Devs do not pad; the skill should land
near what a dev would say, not above it.

## Published estimates × real cycle (self-review, 12/11/2026)

Every `## PRAZO ESTIMADO` the skill posted, measured with `calibrate.mjs cards`. Re-run this check on
each refresh; an estimate only counts once its card reaches `Hml Sup (Em Hml)`.

| Card | Method | Estimate | Real net cycle | Em Andamento / pós-dev | Status on 12/11 |
|---|---|---|---|---|---|
| #7933 | anchored | 1 | **0,3** | 0,2 / 0,0 | Measured — inside the 1-day floor of a whole-number total |
| #7932 | anchored | 2 | **3,6** | 2,5 / 1,1 | Measured (2 repos) |
| #7923 | anchored | 2 | **2,3** | 0,3 / 2,0 | Measured (`Problem`; almost all post-dev) |
| #8035 | anchored | 2 | **2,1** | 1,1 / 1,1 | Measured |
| #8024 | anchored | 3 | — | — | Tarefa Pendente |
| #8075 | anchored | 3 | — | — | Tarefa Pendente |
| #7926 | anchored | 4 | — | — | Tarefa Pendente |
| #8060 | anchored | 2 | — | — | Started, not yet in `Hml Sup (Em Hml)` |
| #7771 | anchored | 2 | — | — | Started, not yet in `Hml Sup (Em Hml)` |
| #7942 | old (summed blocks) | 13 | **13,3** | 13,1 / 0,1 | Measured |
| #7958 | old (summed blocks) | 5 | **2,0** | 2,0 / 0,0 | Measured (published at 5, 2,5× the real) |
| #7776 | old (summed blocks) | 14 | — | — | Tarefa Pendente |

**Verdict: 6 of 12 measured, sample still small.** Anchored (4 cards): real/estimate between 0,15× and
1,8×, median ~1,1×, mean absolute error 0,7 dia; three of four within 0,3 dia of the estimate, #7932
the only big miss. Old method (2 cards): #7942 on target, #7958 2,5× over — the inflation on small
cards is confirmed. Not enough to move any number. Next check: when #8060, #7771 and #7926 reach
`Hml Sup (Em Hml)`.

**Post-dev overran the closing session:** in the 4 measured anchored cards post-dev was 0,0, 1,1, 2,0
and 1,1 (median ~1,1, against 0,8 overall). #7923 and #7932 overshot almost only on post-dev. Hence the
closing session is **1 dia** for cards in 2+ repos or with a flow bug; 0,5 only for a single-repo,
low-risk card.

**Gap found:** #7923 is a `Problem` (bug) card, and the table above measures dev types only — a bug has
no row to anchor on. Anchor bugs on named analogs (`calibrate.mjs cards`), never on a Feature or
Improvement row.

## Analogs worth knowing (net cycle to the first `Hml Sup (Em Hml)`)

| Card | What it was | Net cycle | Em Andamento / pós-dev | Lines / repos |
|---|---|---|---|---|
| #7658 | New calculator for **6 administradoras** (Âncora, Itaú, Tradição, Rodobens, Canopus, BB) | **6,3** | 6,2 / 0,1 | 2.359 / 2 |
| #7659 | Motor de cálculo / regras de negócio (junção de cotas, limites, lance) | **7,8** | 7,1 / 0,7 | 92 / 1 |
| #7660 | Ajustes de front / camada de apresentação (Conexia) | **2,2** | 2,0 / 0,2 | 4.913 / 2 |
| #7466 | EGI Rodobens — fluxo de direcionamento para crédito | **3,0** | 1,3 / 1,7 | 23 / 1 |

#6964 (importação de cotas), #7230 (Simulador v2) and #2467 (EGI Refin) never reached `Hml Sup (Em Hml)`:
do not use them as anchors.

Rules of thumb that come out of the data:

- **One calculator per administradora ≈ 1–2,5 days** (`core/source/features/ConsorcioV2/Calculators/`,
  120–170 lines + spec, wired in `resolveCalculator` / `runCalculator`): #7658 built six in 6,3.
- A rules engine or motor (many RNs on one flow) anchors on #7659: about 8, not one session per RN.
- A new **import** column set on an existing schema is about 1 day; a new screen on top of it is a session
  of its own.
- Front work whose repo you cannot locate is the least certain session — say so in "Risco:".
- A card with **no written rule** for part of its scope gets that part named in "Fora da estimativa:",
  not inflated.

## Using it

1. Anchor = median net cycle of 2–3 analogs (`calibrate.mjs cards <n>...`). No analog → the table's
   median for the card's type and expected size.
2. Adjust only by a named difference. Split into 3–5 sessions of 0,5 steps.
3. Bottom-up guess above 1,25× the anchor → name why or cut. **10+ business days → suggest splitting.**

## Refresh

```bash
node .opencode/skills/card-estimate/scripts/calibrate.mjs table                       # last 6 months; 10–15 min, read-only
node .opencode/skills/card-estimate/scripts/calibrate.mjs table --since 2026-01-01    # a fixed window
```

Run it in the background (`gh api graphql` returns 502 on heavy pages; the script retries and batches).
Paste the new tables above and update the **Measured** date. Do not edit the numbers by hand. Extend
`HOLIDAYS` in the script every January.
