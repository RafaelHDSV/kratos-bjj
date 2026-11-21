# AGX process facts

Facts about how AGX works that were confirmed by the user and have no other readable source. Each
carries its date. Before citing one, check whether the wiki or the board now covers it: a newer written
source wins.

Field names and values stay in pt-BR — they are the board's canonical text.

## Tickets

| Fact | Date |
|---|---|
| A ticket is an issue on `AGX-Software/board` with issue type **Ticket** | formalized 16/03/2026 |
| A ticket is a **solicitação do cliente**. A case without one is not a Ticket | current definition since 10/04/2026 |
| Three fields qualify a ticket: `issueType = Ticket`, `🌐 Ambiente = Produção`, `📝 Solicitação do Cliente` filled. Homologação or Local means a support finding during testing, not a client request | — |
| **SLA: 4 business hours to resolve** the problem — the deadline agreed with the client. It is **not** the internal hand-off time | confirmed by Rafael Vieira, 07/08/2026 |
| Flow: support opens it in the Discord channel `🎟️｜ticket` with the board issue link → coordination replicates it in `ticket-interno`, tagging the responsible team | — |
| GXT is an **external client**, not an internal area. The only internal requester is support | — |
| The "Abordagem Absoluta" — 10 mandatory steps for handling a ticket, published 17/03/2026 — has no known versioned copy | `UNCERTAIN: conteúdo — confirmar com a coordenação` |

To measure SLA, the board is the source, not the chat: `createdAt` / `closedAt` via
`gh api graphql`, read-only.

## Boards and cards

| Fact | Where it is written |
|---|---|
| Card templates — list them from the remote; the local clone may lack the newest | `gh api repos/AGX-Software/board/contents/.github/ISSUE_TEMPLATE` |
| Type, labels and projects a card actually gets | the live board — [`fontes.md`](fontes.md) § 1 |
| Projects: Equipe 3 – Órion #18 and Board Principal #26. An available card is `Tarefa Pendente` with no assignee; `Não será feito` excludes it | [`new-task`](../../new-task/SKILL.md) |
| Labels, issue types and the Discord channels for issues — older than the board's current practice, compare before citing | wiki `Board-de-Equipes` |
| Deploy from `main` to `production`, and the dev's part once the card is in `Deploy Liberado` | wiki `Gerenciamento-de-Projetos` |
| Deploy, environments, branches | wiki `Deploy-e-branches` |
| Porting a merged PR to environment branches | [`cherry-pick-env-prs`](../../cherry-pick-env-prs/SKILL.md) |
| Code review, conventions, hotfix | feat-map `standards/` and `workflows/hotfix.md` |
| Ticket intake fields for agents | feat-map `standards/ticket-intake.md` |
