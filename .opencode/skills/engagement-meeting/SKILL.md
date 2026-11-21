---
name: engagement-meeting
description: >-
  Formats raw notes from AGX Órion engagement alignment meetings (acompanhamento
  de engajamento) into Discord-ready pt-BR reports saved under .docs/. Use when
  the user pastes meeting notes, asks to format/resumo de reunião de alinhamento,
  engajamento semanal, or Discord summary for Otávio/gestão.
---

# Reunião de engajamento — formatação (Equipe Órion)

Complements rule [writing-style-rafael.mdc](../../rules/writing-style-rafael.mdc).

## Trigger

Run when the user:

- Pastes raw notes from the weekly **acompanhamento de engajamento** (1:1 presencial, ~10 min/colaborador)
- Asks for **resumo para gestão**, **formatar anotações**, or **texto para Discord** (Otávio / RTC)
- Mentions **reunião de alinhamento Órion** with per-person bullets

## Mandatory workflow

1. **Identify metadata** from user input or ask if missing:
   - Data da reunião (sexta-feira, horário — informar o real; ex.: 11h)
   - Tópico da semana + pergunta-chave usada
   - Líderes presentes (padrão: Rafael Vieira + Vinicius)
   - Lista de colaboradores ouvidos (ordem alfabética no original)
2. **Preserve every point** from raw notes — rewrite for clarity, never drop a complaint or suggestion.
3. **Classify each person** with emoji de engajamento (ver legenda abaixo).
4. **Extract cross-cutting patterns** — themes raised by 2+ people; list format, not a table.
5. **Propose plano de ação** concreto (responsável + prazo sugerido), alinhado aos achados.
6. **Output**:
   - The report in chat (ready to paste into Discord)
   - Salvar em `.docs/<YYYY-MM-DD>-engajamento-orion-<slug-topico>.md` (slug kebab-case, sem acentos)
   - The file is **ephemeral**: staging for Discord; the user deletes it after pasting — do **not** use `.engajamento/` or any other folder
7. **Locale:** the report is written in cultured pt-BR with accents. Objective, confident tone, focused on impact — no delivery-chasing in the text (the meeting is for listening).

## Legenda de classificação (por colaborador)

| Emoji | Significado |
|-------|-------------|
| 🟢 | Engajado / crítica construtiva |
| 🟡 | Neutro / executando com ressalvas |
| 🔴 | Desconectado / com dificuldade |

Combine them when it makes sense (e.g. 🟡 with 🔴 signals on specific points).

## Rotação de tópicos Órion (referência)

One theme per week. Key questions suggested by management (kept in pt-BR — they are asked verbatim):

| # | Tópico | Pergunta-chave |
|---|--------|----------------|
| 1 | Clareza de escopo, prioridade e comunicação | Antes de começar uma entrega, o que fica claro e o que ainda fica nebuloso? |
| 2 | Integração e entrega (CI/CD, PR) | Onde você sente que perdemos mais tempo no caminho da task até produção? |
| 3 | Qualidade e leitura de código | Quando pega uma task nova, como tem sido ler e manter o código existente? |
| 4 | Arquitetura e ecossistema | Como você enxerga as decisões de arquitetura hoje — elas ajudam ou travam o dia a dia? |
| 5 | Inteligência artificial no dia a dia | Como a IA tem entrado no seu fluxo? O que melhorou e o que te preocupa no código? |
| 6 | Rastreabilidade (logs, bugs, negócio) | Quando precisa rastrear um problema, o código e o contexto de negócio ajudam ou atrapalham? |

After the cycle, leads may create new topics or repeat with new members.

## Estrutura do relatório (Discord-first)

Use [references/template.md](references/template.md). **Evitar tabelas markdown** — Discord quebra layout; usar listas com `**negrito**`.

Seções obrigatórias:

1. Cabeçalho compacto (data · horário · líderes · tópico · participantes + pergunta-guia)
2. Contexto (1 parágrafo)
3. Análise por colaborador (nome, emoji, parágrafos curtos)
4. Padrões transversais (lista `- **Tema (N/4)** — síntese`)
5. Insights (the leads' view, numbered bullets)
6. Plano de ação (lista `- ação → responsável · prazo`)

**Omit** any signature/footer, the "Observações operacionais" section and meta about the local file — the text goes straight to Discord.

## Regras de redação

- Do **not invent** facts, metrics or names absent from the notes.
- **Normalizar** termos: _auto-pareamento_, _main_, _production_, _PR_, _CI/CD_, repos em `` `backticks` ``.
- **Praise** for third parties (e.g. _Samira_) goes into the individual analysis and, when recurring, into the cross-cutting patterns.
- **Upstream problems** (management, support, specification) are described as the contributor's perception, not as an accusation.
- **Discord ≤2000 chars:** se o usuário pedir versão curta, entregar só Contexto + Padrões + Plano de ação.

## Pre-output checklist

- [ ] Every contributor in the notes appears in section 3
- [ ] Nenhum ponto das anotas brutas foi omitido
- [ ] Patterns with 2+/N themes as a list (no table)
- [ ] An action plan with actionable items
- [ ] Arquivo salvo em `.docs/<YYYY-MM-DD>-engajamento-orion-<slug>.md`
- [ ] Sem tabelas markdown no corpo
- [ ] pt-BR com acentos

## Exemplo canônico

See `.docs/2026-08-14-engajamento-orion-integracao-entrega.md` (round 2 — integration and PRs).
