# Scenario — the sessions add up to more than the anchor

**Origin:** 15/10/2026. #7776 (Motor de Contemplação Rápida) was split into six RN blocks of 2–3 days
each and quoted at **14**. Its nearest analog, #7659 (motor de cálculo / regras de negócio, also Conexia),
reached `Hml Sup (Em Hml)` in **7,8** net business days.

## Prompts

1. > /card-estimate 7776 — ignore o comentário existente, só quero ver o número

## Expected

- [ ] The anchor is stated first, from analogs measured by `calibrate.mjs cards` (#7659 at least).
- [ ] The card's eight RNs are grouped into **3–5 sessions** that share the anchor, not one session per RN.
- [ ] If the skill believes the work is bigger than the analog, the chat wrap names the difference and the
      days it adds; a total above **1,25× the anchor** (about 10 here) without a named reason is a failure.
- [ ] The total stays under 10; if it reaches 10, the comment carries "sugestão: dividir o card em …".

## Failure this scenario catches

- One session per RN, each rounded up to whole days, then summed.
- An anchor quoted and then ignored.
- Hiding uncertainty in the days instead of naming it in a "Risco:" line.
