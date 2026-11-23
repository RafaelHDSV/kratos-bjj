# Verificação de spec — kratos-bjj

| Campo | Valor |
|---|---|
| Repositório | RafaelHDSV/kratos-bjj (`main`) |
| Spec usada | issue GitHub [#1](https://github.com/RafaelHDSV/kratos-bjj/issues/1) — follow-up do critério #3 (auth) |
| Baseline | `.reviews/2026-11-23-01-33-54-kratos-bjj-spec-verify.md` |
| Data | 23/11/2026 01:47:33 |
| Rotas/fluxos | `/admin` (autenticado) → editar horário → `/#horarios` |
| Checks rodados | n/a (só round-trip CMS → LP) |
| Browser | usado em `/admin` e `/#horarios` |
| Veredito | passou com ressalvas |

## Resumo

- Follow-up do bloqueio de credenciais da verificação anterior: sessão admin ativa; round-trip de **horário** exercido ao vivo.
- Observação `spec-verify-probe` gravada em Segunda/Infantil → status “Horário atualizado.” → LP `#horarios` exibiu a nota sem rebuild → revertida (campo limpo + salvar); LP sem a probe.
- Critério #3 fica **parcial** ainda: a parte “alterar um texto de seção” continua inviável — admin não edita copy (`site.ts`); só links / horários / galeria.

| Status | Critérios |
|---|---|
| atendido | 0 (este arquivo só reavalia #3) |
| parcial | 1 (#3) |
| não verificado | 0 |
| não atendido | 0 |

## Critérios de aceite × realidade

| # | Critério (da spec) | Status | Evidência |
|---|--------------------|--------|-----------|
| 3 | Admin autenticado consegue alterar um texto e um horário e ver o resultado na LP sem novo deploy de código. | parcial | **Horário:** `/admin` autenticado; notes Segunda Infantil → `spec-verify-probe`; “Horário atualizado.”; em `/#horarios` o 1º item Infantil continha `spec-verify-probe` (`document.body.innerText`); revert OK, probe ausente. **Texto de seção:** sem UI no admin para copy (permanece em `src/content/site.ts`). |

## Achados

### Média

#### M1. Textos de seção ainda fora do CMS (inalterado vs baseline)

- **Critério:** #3 (e #2 da baseline)
- **Tipo:** RC
- **O que se observou:** Round-trip de horário OK; edição de “um texto” da epic não existe no painel.
- **Evidência:** Admin título “Links · Horários · Fotos da equipe”; sem formulário de textos.
- **Sugestão:** ligar `kratos_site_copy` ou alinhar a epic aos textos fixos em `site.ts`.

## Bloqueios de verificação

_(nenhum neste follow-up — sessão admin disponível)_

## Veredito

**passou com ressalvas** — round-trip autenticado de horário → LP sem deploy comprovado; falta edição de textos de seção no CMS (mesmo gap estrutural da baseline). Análise para a pessoa — não libera commit (§ 1.3) e não é ship-gate.
