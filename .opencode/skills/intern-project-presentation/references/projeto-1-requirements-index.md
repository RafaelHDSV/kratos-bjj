# Projeto 1 — checklist rows for Flow 1

Map each row in **Checklist enunciado × entrega** to evidence in the repo. Source of truth: [projeto-1-deno-crud-enunciado.md](projeto-1-deno-crud-enunciado.md).

| ID | Requisito (resumo) | O que verificar no repo |
|----|--------------------|-------------------------|
| RF1 | MongoDB + `.env` | connection string via env; no hardcoded secrets |
| RF2 | CRUD completo + validação | routes/handlers for C/R/U/D; request-check or equivalent |
| RF3 | JWT + Bearer; Postman reutilizável | auth route; collection or docs showing bearer + reusable token |
| RF4 | Transação/sessão atômica | `startSession` / transaction block in at least one flow |
| RF5 | `Deno.test` todos controllers | test files; positive + negative cases per endpoint |
| RNF1 | responser | import/usage |
| RNF1 | request-check | import/usage on payloads |
| RNF1 | morgan | HTTP logging middleware |
| RNF1 | isness | import/usage |
| RNF1 | throwlhos | errors thrown to responser pattern |
| RNF2 | README setup/endpoints/testes | README sections |
| RNF2 | Doc API publicada | link in README or Postman published doc |
| RNF3 | Logs morgan + erros responser/throwlhos | code paths, not only README claims |
| CA | Critérios de aceitação (lista do enunciado) | one row each in checklist or grouped with RF/RNF |

Situation column: **Atende** / **Parcial** / **Não atende** / **Validar ao vivo** (demo, Postman, published doc URL).
