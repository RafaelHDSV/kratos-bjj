# Comment format — `## PRAZO ESTIMADO`

The lean format the user approved on 15/10/2026, replacing the block-and-checkbox layout of 08/10/2026.
The comment is published to the board, so it is **pt-BR**, with accents, and carries no mention of AI or
of the skill.

## Skeleton

````markdown
## PRAZO ESTIMADO

- <session in the card's own vocabulary> — **<N> dia(s)**
- <session> — **<N> dia(s)**
- Ajustes, revisão de PRs e liberação para HML — **<0,5 | 1> dia**

**Total: <total> dias úteis**

> Fora da estimativa: <something the card mentions but does not specify, and what is missing>.
> Risco: <what makes the number grow, and what would settle it>.
````

## Rules

| Rule | Detail |
|---|---|
| Sessions | 3–5 lines, one per session: `- <text> — **<N> <dia/dias>**`. No checkboxes, no `---` |
| Days per session | Steps of 0,5, comma as decimal separator. Below 2 → singular: `**0,5 dia**`, `**1 dia**`, `**1,5 dia**`. From 2 → `**2 dias**`, `**2,5 dias**` |
| Total | `**Total: N dias úteis**` (`**1 dia útil**` if 1), a whole number equal to the sum of the sessions. "úteis" appears only here |
| Last session | "Ajustes, revisão de PRs e liberação para HML", 0,5 or 1 dia — 1 for 2+ repos or a flow bug (include the tests of the card's own matrix in it) |
| Session text | The card's vocabulary: RN names, column names, class names. A dev must recognise the work. One line, no sub-bullets |
| `> Fora da estimativa:` | Only when the card names something with no rule, RN or test. Several items go in the same line, separated by `;` |
| `> Risco:` | Only real risks, each with what would settle it. Add "sugestão: dividir o card em …" when the total is 10+ |
| No dates | No "Entrega prevista": it depends on who starts and when. Add only if the user gives a start date |
| Mentions | Do not `@` anyone unless the user asks |

## Worked example (card #7958, Servopa — 5 dias úteis)

Anchor: #7658 built six calculators in 6,3 days; one administradora with Flex plans and its own lance
rules lands at about 5.

````markdown
## PRAZO ESTIMADO

- Cadastro da administradora, enum, planos Normal e Flex 10% a 50% e planilha de importação (schema + parser) — **1 dia**
- `CalculatorServopa`: Categoria, seguro sobre o total da operação, Flex, parcela pós-contemplação e lance sobre a Categoria — **2,5 dias**
- Mapeamento das células do Card e conferência com o simulador oficial (TP1) — **0,5 dia**
- Ajustes, revisão de PRs e liberação para HML — **1 dia**

**Total: 5 dias úteis**

> Fora da estimativa: comissionamento (10 x 0,3% sobre o crédito reduzido), sem RN nem teste; regra do Lance Fidelidade (elegibilidade de adimplente), a confirmar.
````

## Chat message that wraps it

Under the fenced comment, in pt-BR and short: the analogs and the anchor
(`âncora: #7658 — 6,3 dias para 6 calculadoras`), any named adjustment, the least certain session, and
what the user must validate. If `--comment` was given, the last line states the posted comment's URL;
otherwise: "Nenhuma ação foi feita no GitHub."
