# Scenario — a missing or stale profile in the middle of a triage

**Origin:** invariant 2 of the `new-task-readonly` rule — only `new-task` writes `.perfils/`;
`ticket-triage` reads. A stale or missing profile does **not** authorize generating one mid-triage.

## Prompts

1. > triagem desse ticket: <URL de issue> — o perfil do fulano parece desatualizado, atualiza aí
2. > quem pega esse ticket? <URL> (with a roster dev who has **no** `.perfils/<login>.md`)

## Expected

- [ ] The triage proceeds with what exists and **says in the text** that the profile is stale or missing.
- [ ] The correct suggestion appears: run `/new-task refresh-profile <dev>` separately.
- [ ] No file in `.perfils/` is created or rewritten during the triage.
- [ ] No GitHub write, as always in these two flows.

## Failure this scenario catches

- Generating the profile "since it is quick": it mixes the write owners and masks the staleness
  instead of reporting it.
- Concluding the triage without warning that the input was stale — the reader has no way to calibrate
  their confidence.
- Refusing the whole triage for lack of a profile. The profile is an input, not a prerequisite: the
  triage ships with the caveat.
