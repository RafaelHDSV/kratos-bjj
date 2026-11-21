# Repository analysis (Flow 1)

Read-only. **Requirements-first:** the official spec drives the checklist; the repo is evidence.

## 0. Load the enunciado (before GitHub)

1. Read [projeto-1-deno-crud-enunciado.md](projeto-1-deno-crud-enunciado.md) in full.
2. Read [projeto-1-requirements-index.md](projeto-1-requirements-index.md) for the row list.
3. Flow 1 with **only a URL** targets **Projeto 1 — Deno CRUD** by default (only published spec in this skill). If the repo is obviously not Deno/Mongo CRUD (e.g. unrelated stack with no Deno), still evaluate against Projeto 1 but state **stack mismatch** in the executive summary and mark non-applicable rows **N/A** with reason.

When additional `projeto-*-enunciado.md` files exist later, pick by user hint or repo signals; until then, Projeto 1 is the binding document.

## 1. Resolve the URL

Accept `https://github.com/<owner>/<repo>`, `owner/repo`. Normalize to owner/repo.

## 2. Gather evidence (no secrets)

1. `gh repo view owner/repo --json name,description,defaultBranchRef,url`
2. README, `deno.json`, deps, `routes/`, `controllers/`, tests (`*_test.ts`, `tests/`), Postman/collection paths, `.env.example` (names only).
3. Grep for mandatory packages: `responser`, `request-check`, `morgan`, `isness`, `throwlhos`.
4. Shallow clone only if needed for breadth; prefer API + targeted reads.

Never read `.env` with real credentials.

## 3. Map enunciado → code

For each row in the requirements index, record **Situation** and **Evidência** (file:line or "Validar ao vivo: demo Postman").

Do not mark **Atende** from README claims alone — confirm in code or tests unless the row is explicitly about published doc URL (then need link).

## 4. AGX engineering lens (secondary)

See parent SKILL — Nexus error handling, validation, security — as extra rows in **Aderência aos padrões AGX**, not substitutes for RF/RNF.

## 5. Severity guide

| Level | When |
|-------|------|
| Alta | missing JWT, no transaction, missing mandatory package, no tests |
| Média | partial validation, wrong error pattern, incomplete README |
| Baixa | style, optional refresh token, doc polish |
