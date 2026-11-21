# Calibration — Flow C (self-review)

Run reports for **Flow C** of skill `pr-review`. Versioned under `.ai/` (via the hub); do **not** write to `.reviews/`.

## Files

| Path | Use |
|------|-----|
| `<YYYY-MM-DD-HH-MM-SS>-self-review.md` | Report for a single run |
| `../references/calibration-profile.md` | Cumulative profile consumed by Flows A/B |
| `../references/<topic>.md` | Thematic reference (optional) |
| `../.raw/<run-id>.json` | Read-only cache of the GitHub API (disposable) |

## Profile merge contract

Modeled on [`.perfils/README.md`](../../../../.perfils/README.md).

### Frontmatter

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `lastRunAt` | ISO-8601 or `null` | End of the processed window; the next run uses `submitted_at >= lastRunAt` |
| `bootstrapDays` | number | Initial window when `lastRunAt` is `null` (default 30) |
| `reviewerLogin` | string | Login GitHub do revisor (`@me`) |
| `totalRuns` | number | Flow C run counter |

### Preservadas (nunca sobrescrever)

- **`## Notas manuais`** — conteúdo manual do revisor

### Regeneradas a cada merge

- `## Métricas cumulativas`
- `## Padrões confirmados` (≥2 ocorrências)
- `## Anti-padrões da skill (evitar)`
- `## Calibrações de severidade`

### Taxonomia por PR (run report)

| Categoria | Significado |
|-----------|-------------|
| `veredito_alinhado` | Veredito local coerente com state GitHub |
| `veredito_diverge` | Mismatch veredito |
| `rc_acatada` / `rc_ignorada` | A local RC published or not published on GitHub |
| `mel_acatada` / `mel_ignorada` | Idem melhorias |
| `achado_novo` | A GitHub comment with no local counterpart |
| `sem_artefato_local` | Review GitHub sem `.reviews/` |
| `sem_acao_github` | Artefato local sem review posterior |

Semantic RC ↔ comment match: record confidence `alta` / `média` / `baixa`.

## Como executar

```
skill pr-review self-review
```

Opcional: `--bootstrap 30d`, `--since YYYY-MM-DD`, ou PR(s) explícitos no prompt.
