# Scenario — anchor ↔ child parity links in `.reviews/`

**Origin:** [PERSONAL-Vieira#27](https://github.com/RafaelHDSV/PERSONAL-Vieira/issues/27) (19/11/2026).

## Case A — anchor lists children with %

> revisar PRs (batch card 6248, six siblings; `#9199` is anchor) — analysis path only, no `--comment`

- [ ] Anchor artifact metadata has **Filhos PROD**: each child link, base, and `%` (e.g. `#9201` · 100%, `#9203` · 98,9%).
- [ ] `## Vínculos do PR` row **Irmãos PROD (âncora)** mirrors the same list.
- [ ] Every `%` matches `coveragePct` from `diff-coverage.mjs` (`--prod` anchor, `--hml` child), not title heuristics.
- [ ] Decimal display uses comma (`98,9%`).

## Case B — child lists anchor with %

> Same batch; open the artifact for `#9201` or `#9203`

- [ ] Metadata **Âncora PROD**: `[#9199](…) production · 100%` (or measured value).
- [ ] Vínculos row **Irmãos PROD (filho)** matches.
- [ ] No **Filhos PROD** row on the child artifact.

## Case C — single-member set

> revisar only `#9199` with no siblings in the batch

- [ ] **Filhos PROD**, **Âncora PROD**, and Irmãos PROD Vínculos rows are **absent** — not filled with placeholders.

## Case D — HML port is not a sibling child link

> revisar a productive PR with HML parity only (no PROD sibling batch)

- [ ] **PRs HML** and **Cobertura** present as today; **Filhos PROD** / **Âncora PROD** absent.

## Failure this scenario catches

- Children listed on the anchor without `%`, or `%` on only one side of the pair.
- Child artifact with no **Âncora PROD** when it ran as S6 delta.
- Invented similarity from PR title instead of `diff-coverage.mjs`.