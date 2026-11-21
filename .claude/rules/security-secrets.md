# Security and secrets

> **Sempre ativa** — vale em toda requisição.
> **Escopo:** sempre ativa — sem `globs`, carrega em toda sessão.
>
> **Quando:** Secrets, .env, and sensitive data — never commit credentials

## Never commit

- `.env`, `.env.local`, `.env.*.local` with real values
- API keys, production JWT tokens, passwords, connection strings with credentials
- Credential manager files, `*.pem`, `id_rsa`, service account JSON
- Contents of `~/.vieira/` or user-local paths

## Key material on disk (not only in git)

"Never commit" does not reach a workspace that is **not** a git repository — the condition is never evaluated. This second invariant is about **reading**, not committing.

Never read, quote, move, or embed in any artifact the **contents** of key material: `*.pem`, `*.key`, `*.p12`, `*.pfx`, `id_rsa` / `id_ed25519`, service account JSON, `.env` with real values. Naming the file to report it is allowed; opening it "to check what it is" is not.

When key material is found **outside `~/.vieira/`** — above all in a folder skills read or write (`.docs/`, `docs/`, `.issues/`, repo root) — stop, name the file in chat, and ask the user to move or rotate it. Do **not** move or delete it yourself: it may be wired into a running tool.

Reason: `.docs/` is swept by skills that publish — `engagement-meeting` writes there, `md-to-wiki` turns markdown into a site. The real leak path is a key reaching an artifact, a summary, or a wiki page; the commit is only one of the ways out.

## Vieira template standard

- Only **`.env.example`** with placeholders and documented variable names.
- Secrets configured manually after scaffold (`cp .env.example .env`).

## In code and logs

- Do not hardcode tokens; use `process.env` / `import.meta.env` with validation at startup when appropriate.
- Do not print `MONGO_URL`, `DATABASE_URL`, `JWT_SECRET` values in success logs.

## Private repository

- Vieira templates may include personal Cursor rules; keep the repo **private** if not reviewed for public release.

## If the user asks to commit a sensitive file

- Refuse and suggest `.gitignore` + `.env.example`; warn about leak risk.
