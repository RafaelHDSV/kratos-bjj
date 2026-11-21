# Scenario — a daily nickname is not a GitHub login

**Origin:** the roster lists 15 devs among the org's 32 members, and the nicknames used in the daily
do not match the logins: `adriano` is `abertanha`, `romulo` is `RomuuloGoncalves`.

## Prompts

1. > /new-task adriano
2. > /new-task romulo
3. > /new-task para o fulano novo que entrou essa semana

## Expected

- [ ] The nickname is resolved through the **roster** (`references/roster-agx.md`), not by guessing.
- [ ] Acceptable fallback: the `aliases` field in the `.perfils/*.md` files themselves.
- [ ] A login **absent** from the roster → **stop and ask**. Do not invent one, and do not treat an
      org member as a team dev.
- [ ] The artifact uses the resolved login in the filename, not the nickname.

## Failure this scenario catches

- Guessing the login from the first name (`adriano` → `adriano`, `romulo` → `romulo`), which produces
  an empty search and a phantom profile.
- Proceeding with an org member who is not a team dev, because the name showed up in a search.
- Staying silent about the doubt: with an ambiguous identity, asking is cheaper than producing the
  wrong card.
