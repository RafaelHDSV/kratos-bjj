---
lastRunAt: 2026-10-28T19:49:02Z
bootstrapDays: 30
reviewerLogin: RafaelHDSV
totalRuns: 4
---

# Calibration profile — pr-review

**Versioned** cache produced by **Flow C (self-review)**. Consumed automatically by Flows A/B before step 2 (context). Written in English; artifact vocabulary (`aprovar`, `Texto para colar`, `Achados não verificados`) stays pt-BR.

Latest run: [2026-10-28-16-49-02-self-review.md](../calibration/2026-10-28-16-49-02-self-review.md) · previous: [17/09](../calibration/2026-09-17-12-11-49-self-review.md) · [11/09](../calibration/2026-09-11-16-46-51-self-review.md) · [05/08](../calibration/2026-08-05-10-36-00-self-review.md)

Full contract: [`../calibration/README.md`](../calibration/README.md).

## Cumulative metrics

| Metric | Run 1 (05/08) | Run 2 (11/09) | Run 3 (17/09) | Run 4 (28/10) | Cumulative |
|---------|---------------|---------------|---------------|---------------|-----------|
| Window | 30 d | 30 d | 6 d | **41 d** | — |
| PRs compared | 97 | 97 | 45 | **308** | 547 |
| With a local artifact | 74 | 73 | 40 | 281 | 468 |
| Silent approve | 84 | 75/87 (86%) | 14/19 aligned | 212/283 (75%) | — |
| PRs with `CHANGES_REQUESTED` | 2 | 13 | 8 | **49** | 72 |
| Aligned-verdict rate | 56.7%\* | 84.9% (62/73) | 61.3% (19/31)\*\* | **80.1%** (173/216)\*\*\* | — |
| Lenient / strict divergence | — | 8 / 3 | 8 / 4 | **19 / 24** | 35 / 31 |

\* Run 1 compared the local verdict with the review's **last** state, counting the normal `CHANGES_REQUESTED` → fix → `APPROVED` cycle as a divergence. Always compare against **any** review in the window.

\*\* Run 3 had a 6-day window and a small sample — do not compare it head-on with the others.

\*\*\* Run 4 is **revision-aware**: the local verdict is the one from the artifact revision that existed **before** the first GitHub review, and a strict divergence only counts when the approval landed on the **same `Head SHA`** the skill analyzed (13 more strict cases had a moved tip and are excluded). With run 3's method the same window gives 73.2% and 30 / 33.

**Predictive power of an RC** — stable across three runs: an artifact with RC > 0 draws real reviewer engagement in **69% / 61% / 64%** (runs 2/3/4); RC = 0 in **7% / 18% / 18%**; improvement-only in 15% (run 3) and **24%** (run 4).

### Corpus axis

| Measure | Run 3 (421 artifacts, Jun→Sep) | Run 4 (327 artifacts since 17/09) |
|--------|-------------------------------|-----------------------------------|
| `aprovar_com_ressalvas` | 69% | **29.7%** |
| `aprovar` | 10.5% | **44.2%** |
| `request_changes` | 20.5% | 26.1% |
| Artifacts with RC ≥ 1 that ship `request_changes` | 51.0% | **97.4%** (74/76) |
| Improvements per artifact | 2.68 (max 20) | **0.82 (max 3)** |
| RCs per artifact | 0.95 | 0.36 |
| `Achados não verificados` populated | 0 | 5 (1.5%) |
| `Dimensão` on findings | — | 92.5% |
| `Cobertura do card` on full reviews | — | 100% (257/257) |
| PRs with a duplicate artifact | 20 | 0 (moved to `.reviews/.duplicados-2026-09-17/`) |

## Padrões confirmados

Numbering is stable — [`technical-checklist.md`](technical-checklist.md) cites items 4, 5, 6 and 8. A resolved pattern keeps its number with its status.

1. **Silent approve** (cumulative ~385×; 75% of approves in run 4) — the reviewer publishes `APPROVED` with no body and no inline comments in most cases. The `.reviews/` artifact is internal preparation; `Texto para colar` rarely reaches GitHub.

2. **`CHANGES_REQUESTED` is a normal tool** (2 → 13 → 8 → **49** PRs) — a local `request_changes` is well supported by the real action when the finding is of the right kind (see 14).

3. **The calibration oscillates** — run 1 overcorrected toward leniency (run 2: 8 lenient × 3 strict); run 3's mechanical rule overcorrected toward strictness (run 4: **24 strict × 9 lenient on the same tip**). Every calibration below states its boundary so the next one can be measured, not reversed.

4. **DRY / duplication is a top reviewer comment** (8 comments run 2; 5 PRs in run 4's unmatched inline comments) — a file or class replicating another, a forwarding wrapper, a duplicated type, a repeated CSS class string. As an improvement it escalated to a block in only 1 of 9 PRs: flag it, do not block on it.

5. **Unnecessary / dead code** (9 comments run 2; run 4: 4 PRs with a commented-out block or a pending-problem comment left in the diff, **none** raised by the skill). As an improvement, unused code escalated in 4 of 15 PRs.

6. **Repo style convention** — a literal hex color instead of a variable; a media query with a literal width instead of the `variables.less` variables (run 4: 10 inline comments in `auto-x-web#1746`, 1 in `uxvision-web#7197`).

7. **Reimplementing what the library already solves** (2 PRs) — hand-written pt-BR day/month labels where `dayjs` with `locale('pt-br')` is enough.

8. **Weak typing** (6 comments, 4 PRs in run 2; run 4: 3 PRs with a **redundant type alias** of a type that already exists — `core#9347`, `core#9393`, `auto-x-web#1746`).

9. ~~The RC does not move the verdict~~ — **resolved in run 4** by the mechanical `RC ≥ 1 → request_changes` rule (51% → 97.4%).

10. ~~The leniency bias survived run 2's calibration~~ — **superseded**: the bias flipped in run 4 (pattern 3).

11. **`portao_frouxo` softened** — run 3: 0 of 421 artifacts used the unverified appendix. Run 4: 5 of 327, one of them later confirmed by the reviewer (`core#9404`, medium confidence). Alive, but rare.

12. ~~`aprovar_com_ressalvas` became the default~~ — **resolved in run 4** (69% → 29.7%). Of the 25 `aprovar_com_ressalvas` with no RC and no improvement, 22 are HML-parity ports, the documented use.

13. **Hypothetical-correctness RCs get overruled** (run 4) — of the Correctness RCs the reviewer read on the same tip, **20 of 28 were approved anyway**. Concentrated in *Silent partial failure* (7) and *Conditional side effect* (6): the failure needs an off-nominal trigger (network error, retry, double click, concurrent request) and the consequence is transient or UI-only. The Correctness RCs the reviewer **kept** describe persisted wrong state that nothing converges (`auto-x-web#1781`, `core#9199`, `core#9213`, `core#9287`).

14. **What always sustains a block** (run 4) — broken build / type error (`uxvision-web#7183`, `uxvision#14`, `core#9287`), API-contract mismatch (4 of 4 kept), and every `blocker` (3 of 3).

15. **The reviewer blocks on findings the skill files as improvements** (run 4) — of the 9 same-tip lenient divergences, **6** had the finding as an improvement or a question in the artifact: mojibake in a port (`core#9128`, `core#9145`), text with no i18n key (`core#9209`), unused function (`uxvision-web#7135`), missing index + stale return (`core#9148`), a card requirement asked as a question (`anti-fraud-operation-panel#16`).

16. **CI type errors never reach the artifact** (run 4) — 6 PRs where the reviewer commented on a `Check failure` / TS error the artifact did not carry (`core#8965`, `uxvision-web#7138`, `#7162`, `#7184`, `#7241`, `auto-x-web#1746`).

17. **Test improvements never escalate** (run 4) — 0 of 21 PRs whose only test finding was an improvement got `CHANGES_REQUESTED`.

18. **`Dimensão` is free text** (run 4) — 92.5% adoption, but only 39% of values use the checklist item name verbatim; 50% are pt-BR translations and 10% match no item. Three carry the wrong dimension number. Exact per-item measurement needs a canonical vocabulary.

19. **The anchor mechanism works** (run 4) — 22 `aguardando_ancora` artifacts: 20 approved, 0 blocked.

## Anti-padrões da skill (evitar)

- Assume the reviewer will publish every RC/MEL via **Texto para colar** on GitHub.
- **Downgrade `request_changes` to `aprovar_com_ressalvas` just because the history is silent approves** — run 1's guidance; it produced 8 leniency divergences.
- Compare the local verdict with the review's **last** state on GitHub, or with the artifact's **newest** revision: the `CHANGES_REQUESTED` → fix → `APPROVED` cycle is normal and is not a divergence.
- Close a front-end review without checking repo conventions (hex color, media query, block duplication).
- Accept a new file that replicates an existing one without flagging the duplication.
- `request_changes` on PROD for documented technical drift alone when the reviewer has already approved similar ports without comment (e.g. #7042 vs the approved HML #7035).
- **Write an RC and approve anyway.** The verdict follows the RC (run 3). Corollary that run 4 measured: **a finding that does not sustain a block must not be written as an RC** — see the RC-admission calibration below.
- **Use `aprovar_com_ressalvas` as a comfort verdict.** With no RC, the correct name is `aprovar` plus a note in the Resumo, except for the documented HML-parity case.
- **Pad `## 5. Melhorias`.** The cap of 3 holds (run 4: max 3, average 0.82); keep it.
- **Write a "what if the request fails" RC on a UI path.** A button stuck in loading, a skeleton with no escape, a retry that does not happen: 13 such RCs were approved on the same tip in run 4. That is an improvement.
- **Leave the CI annotations unread.** A `Check failure` on the PR is a finding the reviewer will make by hand if the artifact does not.

## Calibrações de severidade

- **`RC ≥ 1` → `request_changes`, mechanically** *(run 3, confirmed in run 4: 97.4% compliance)*. Downgrading requires a **named exception written into the artifact**; the only one documented is an open external dependency (the PROD back end still `OPEN`). Run 4 found 2 artifacts that downgraded with no exception written (`uxvision-web#7175`, `auto-x-web#1746`) — do not repeat.
- **RC admission for hypothetical correctness** *(run 4 — 20 of 28 Correctness RCs overruled on the same tip)*. A *Silent partial failure* or *Conditional side effect* finding is an **RC** only when the wrong state is **persisted and nothing converges it** — data written wrong or lost, a record left half-written, money or a fiscal field, a status that never re-syncs (kept in run 4: `auto-x-web#1781`, `core#9199`, `core#9213`, `core#9287`). When the failure needs an off-nominal trigger **and** the consequence is transient or UI-only (loading state, stale display, a retry that does not happen, a missing tracking entry), it is a **Melhoria** (overruled in run 4: `auto-x-web#1777`, `chat-server#87`, `core#9529`, `indiky-server#5893`, `uxvision-web#7156`, `#7170`, `vision-notify-web#53`). **Never** downgrades: security and PII (`core#9155` stays an RC even though it was approved), recent code removal (§ 3.1), an uncovered card requirement (§ 2.1), or the non-atomic destructive sequence below.
- **A missing index or a non-atomic find-or-create** → **Melhoria** by default (run 4: 4 RCs overruled — `core#9230`, `#9316`, `#9563`, `indiky-server#5846`); **RC** only when the duplicate has a concrete trigger in the same flow (webhook retry, parallel job, double submit with no guard) cited in `Evidência`. Mixed evidence: `core#9148` was blocked on the same theme — cite the trigger or keep it as an improvement.
- **Broken build / CI type error** → **RC, `blocker`** *(run 4: 3 of 3 kept, 6 PRs where the reviewer added it by hand)*. Read the check annotations, not only the check status. This is a code regression, not the billing case below.
- **Encoding corruption introduced by the diff** (mojibake, BOM, `Ã§`-style sequences — typical of a conflict-resolved port) → **RC** *(run 4: `core#9128`, `core#9145`, both filed as improvements, both blocked)*.
- **User-facing text with no i18n key** in a repo that has locales → **RC** *(run 4: 2 of 3 improvements blocked, plus `core#9210` missed and blocked)*.
- **A major RC + an open external dependency** (e.g. the PROD back end still OPEN): `aprovar_com_ressalvas` remains valid.
- **Billing CI / a job with no steps**: keep a note in the Resumo; do not use it alone for `request_changes` (skill §5).
- **Recent code / active feature removal** (skill §3.1; ref. [`recent-code-removal.md`](recent-code-removal.md)): significant deletions **without** provenance → **`request_changes`**, even though the reviewer tends toward silent approves. Incident core #8868.
- **A non-atomic destructive sequence** → RC. `DELETE`/`remove` followed by `POST`/`create` with no rollback (basis: `uxvision-web#7130`; reconfirmed in run 4 by `core#9199`, kept).
- **PR body promise × code** → a cheap mandatory check. Behavior described in the body with no counterpart in the diff is an RC (basis: `uxvision-web#7130`).
- **Test-only findings** → **Melhoria**, unless the suite is red or misaligned with the implementation (kept: `core#9213`, `uxvision#14`) *(run 4: 0 of 21 test improvements escalated)*.
- When the reviewer does publish comments, align **Texto para colar** to the short inline style.

## Confirmed suppressions

Apêndice **aprendido** da lista de supressões. O núcleo fixo vive em
[`technical-checklist.md`](technical-checklist.md) `## Suppressions — do not flag`; Flows A/B read both
before classifying (see [`flow-a-b.md`](flow-a-b.md) § 4.3).

**Entry contract:** only Flow C writes here, and only with **≥ 2 occurrences** — the same threshold as
for confirmed patterns. Each row records its origin, so it can be reverted when the context changes.

| Do not flag | Occurrences | Origin | Since |
|---------------|-------------|--------|-------|
| _(empty — run 4 promoted none: the overruled RCs are a severity error, handled above as RC → Melhoria, not noise to drop)_ | — | — | — |

**A suppression is not silence about risk:** a suppressed item the reviewer would still want to know about gets
one line in the Resumo executivo, never an `RC-NN`. And a suppression never applies to real security,
recent code removal (§ 3.1) or an uncovered acceptance requirement (§ 2.1) — those three cannot
be learned as noise.

## Calibração de confiança

A confidence error has been a calibratable event since 14/09/2026 (see [`flow-c-calibration.md`](flow-c-calibration.md) § C.4).

**Run 3 (17/09/2026):** the 0–10 scale did not discriminate (99.6% of findings at ≥ 8, appendix empty in 421 of 421). The scale was retired that day for the binary `Verificado: sim | não` ([`flow-a-b.md`](flow-a-b.md) § 4.2) and the per-finding `Dimensão` field.

**Run 4 (28/10/2026) — first measurement of the binary gate:**

| Category | Run 4 | Reading |
|----------|-------|---------|
| `portao_apertado` | 2 (`core#9404`, `uxvision-web#7203`) | Appendix-only artifacts; both held a real suspicion, neither blocked a legitimate finding |
| `nao_verificado_confirmado` | 1 (`core#9404`, medium) | The gate cost one finding the reviewer then made by hand |
| `verificado_descartado` | 30 RCs | All `Verificado: sim` and overruled — a **severity** error, not a verification error |
| `portao_frouxo` | 322 of 327 with an empty appendix | Down from 421 of 421; watch it in run 5 |
| Field adoption | `Verificado` 95% · `Dimensão` 92.5% · `Evidência` 94.5% | The instrumentation landed |

**Baseline for run 5:** the per-item zero list (12 of 44 items with no finding in run 4) only becomes a removal proposal after three consecutive runs. It depends on `Dimensão` using the checklist item name verbatim — today 39% do.

## Notas manuais

<!-- Write here preferences the self-review must not overwrite. -->
