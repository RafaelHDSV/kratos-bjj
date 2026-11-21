# Manager report — structure (Flow 2)

> **Locale:** pt-BR, tom objetivo e equilibrado, para o gestor (não para o estagiário).
> Mirror the first Claude response in the Lucas (mini e-commerce) session — same sections and tone.

## User intent (Flow 2)

The user typically sends bullet points after the meeting, in the spirit of:

> Tenho um estagiário … ele apresentou seu projeto hoje; vou te mandar alguns pontos e quero que você compile um texto para eu mandar pro gestor como foi a apresentação.

Your job: **compile and polish**, not invent facts.

## Output rules

- Start chat output with one short line: `Escrito para: o gestor, em tom objetivo e equilibrado.` then a blank line and `---`.
- **Do not** mention skills, AI, or tools in the manager text.
- Saved file (`.docs/...-gestor.md`) contains **only** the report below `---` — no preamble, no "Se quiser, ajusto o tom…" footer.
- Optional offer to shorten or adjust tone: **chat only**, after the saved body.

## Required structure (literal headings)

```markdown
**Apresentação do projeto do <Nome> (estágio)**

<1–2 parágrafos: domínio, escopo, se atendeu requisitos com ressalvas ou não.>

**Pontos positivos**

- …

**Ponto de atenção**

- …
(use **Pontos de atenção** only if more than one distinct issue; otherwise singular **Ponto de atenção** as in the reference session)

**Desenvolvimento e dificuldades**

- …

**Avaliação geral**

<Parágrafo fechando: desempenho no estágio, aptidão para tarefas reais, acompanhamento recomendado.>
```

## Reference example (shape only — replace facts from user notes)

**Apresentação do projeto do Lucas (estágio)**

Hoje o Lucas apresentou o projeto dele, um mini e-commerce com três perfis de usuário: admin, seller e customer. O projeto atendeu aos requisitos pedidos, com pequenos ajustes em um ponto ou outro.

**Pontos positivos**

- Transações bem aplicadas e corretas no código.
- Snapshot dos dados do produto no pedido…
- (etc.)

**Ponto de atenção**

- O maior problema é que o admin pode ser cadastrado sem nenhuma proteção…

**Desenvolvimento e dificuldades**

- Dificuldade com queries e modelagem; nervosismo na apresentação; ferramentas de apoio usadas; conceitos explicados na hora.

**Avaliação geral**

O resultado foi bom para um estagiário… apto a começar as tarefas, com acompanhamento em …
