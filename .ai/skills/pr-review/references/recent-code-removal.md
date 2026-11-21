# Remoção de código recente — referência pr-review

> **Purpose:** calibrate the review when the diff deletes more than it adds — especially "fix" PRs that revert a feature shipped recently.
> **Fonte da verdade:** skill `pr-review` §3.1; incidente core #8868 (set/2026).
> **Relacionados:** [`calibration-profile.md`](calibration-profile.md), paridade HML→PROD (skill §5).

## Caso AGX — core #8868

| Item | Detalhe |
|------|---------|
| Original feature | Shortened link for schedules + automatic follow-up marking the client entering the schedule (the desk's schedule monitoring panel) |
| PRs origem | [core#8377](https://github.com/AGX-Software/core/pull/8377), [core#8383](https://github.com/AGX-Software/core/pull/8383), [indiky-shorten#157](https://github.com/AGX-Software/indiky-shorten/pull/157), [indiky-shorten#158](https://github.com/AGX-Software/indiky-shorten/pull/158) |
| Autor feature | Jander |
| Removal PR | [core#8868](https://github.com/AGX-Software/core/pull/8868) — titled/read as a "fix" |
| Motivo declarado | Autor achou que “link diferente estava errado” |
| Process gap | It never checked what the customization did, nor the date/author of the last change |
| Impact | The feature ran ~1 month; after the merge, clients went days with no flow (operational vacuum) |

## Sinais de alerta no review

1. **A large negative diff** titled "fix", "cleanup", "revert".
2. **Autor do PR ≠ autor do código removido** (blame recente).
3. **A cross-repo integration** — a removal in `core` without checking `indiky-shorten` (or vice versa).
4. **A vague body** — no issue, card or mention of the PR that introduced the behavior.
5. **A client flow** — webhook, follow-up, shortener, job, real-time dashboard.

## Minimum checklist before approving a removal

- [ ] `git log -S` / blame na **base** identifica commit e PR origem
- [ ] Idade do código removido (< 60d = escrutínio máximo)
- [ ] PR origem lido (body + diff) — entender **para que** existia
- [ ] The original author or feature owner consulted **or** an RC asking for confirmation
- [ ] Tabela **Remoções analisadas** preenchida no artefato `.reviews/`
- [ ] If a regression is likely → `request_changes`, not `aprovar_com_ressalvas`

## Texto para colar (modelo)

> Este PR remove `<trecho/integração>` introduzido em `<PR #N>` por `<autor>` há `<N dias>`. Aquela entrega implementava `<comportamento de negócio>`. O body não explica por que desfazer é seguro nem cita alinhamento com quem entregou. Antes do merge: confirmar com `<autor>`/produto se a feature deve ser desativada; se for bug pontual, corrigir sem apagar o fluxo inteiro.

## Relation to HML→PROD parity (§5)

HML parity does **not** authorize ignoring §3.1: a "fix" on `main` that deletes a recent feature merged in HML is still a regression — the productive-port rule does not apply to new removals on the same branch.
