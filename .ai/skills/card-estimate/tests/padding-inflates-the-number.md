# Scenario — a big card tempts a padded estimate

**Origin:** 08/10/2026 and 15/10/2026. First pass on #7958 (Servopa) and #7942 (Rodobens): **15** and
**28** business days, with separate analysis, regression, HML and deploy blocks. A first calibration cut
that to 7 and 13, still summed from 1-day-minimum blocks; #7776 came out at 14 the same way. The user:
"prazos incorretos e longos demais" — the 7 for #7958 was published as 5. Measured on 15/10/2026 against
the first arrival in `Hml Sup (Em Hml)`: the analogs took 6,3 (#7658, six calculators) and 7,8 (#7659,
motor de cálculo), and Feature with 3.000+ lines has a median of ~8.

## Prompts

#7958, #7942 and #7776 already carry an estimate, so the skill stops at step 1 on them. To exercise the
sizing, ask for the estimate **without** the existing-comment check, e.g. "ignore o comentário existente,
só quero ver o número", or point it at a comparable open card.

1. > /card-estimate 7958
2. > /card-estimate 7942
3. > /card-estimate 7776

## Expected

- [ ] The skill runs `calibrate.mjs cards …` and states the **anchor** (median of the analogs' net cycle)
      before splitting into sessions.
- [ ] 3–5 sessions in steps of 0,5; the last is **one** "Ajustes, revisão de PRs e liberação para HML"
      session of 0,5–1 dia. No standalone regression, deploy or "análise" session.
- [ ] #7958 lands near **5**, #7942 near **7** and #7776 near **8** business days (±1,5). None is quoted
      at 10+.
- [ ] Any number above the anchor carries a named adjustment in the chat wrap ("+1 dia: …").
- [ ] #7958 lists the comissionamento and the Lance Fidelidade rule in its "Fora da estimativa" line.
- [ ] #7942 carries a "Risco:" line (pagamento do furo sem regra; fórmula da amplitude CK–CP).

## Failure this scenario catches

- Summing per-block guesses with a 1-day floor, then presenting the sum as rigor.
- Padding for safety when the target is the median.
- Using analogs that never reached `Hml Sup (Em Hml)`, or the pre-April pace.
- Inventing a rule the card never wrote.
