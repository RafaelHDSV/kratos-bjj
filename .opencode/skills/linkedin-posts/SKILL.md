---
name: linkedin-posts
description: >-
  Use when the user asks for a LinkedIn post, copy-paste LinkedIn text,
  course/certificate announcement, professional milestone post, or
  `/linkedin-posts inbox` / "fila Publicação" to draft posts from Project Vieira
  Status Publicação into .linkedin-posts/. pt-BR output. Inbox is read-only on
  GitHub (no issue edit, no Status move).
---

# LinkedIn posts — Rafael Vieira

Complements rule [writing-style-rafael.mdc](../../rules/writing-style-rafael.mdc) and, if needed, skill [rafael-profile](../rafael-profile/SKILL.md).

Public profile: [linkedin.com/in/rafael-vieira1720](https://www.linkedin.com/in/rafael-vieira1720/)

## Modes

| Mode | When | Deliverable |
|------|------|-------------|
| **brief** (default) | Course, certificate, launch, milestone — user gives the brief | One or more files in `.linkedin-posts/` + **Texto para copiar** in chat |
| **inbox** | `/linkedin-posts inbox`, `linkedin-posts inbox`, "fila Publicação" | Drafts from Project #8 Status **Publicação** → `.linkedin-posts/`; chat = **map only** |

Procedure for inbox: [references/inbox.md](references/inbox.md). Artifact shape: [references/artifact-format.md](references/artifact-format.md).

## Locks

| Rule | Why |
|---|---|
| **Artifacts live in `.linkedin-posts/`**, never `linkedin-post-*.md` at the workspace root | Keeps the root clean; mirrors `.specs/` / `.reviews/` |
| **Inbox = read-only on GitHub.** No issue edit, comment, Status move, assignee, or close | Draft ≠ published on LinkedIn; Status stays **Publicação** until the human moves it |
| **Inbox chat never pastes the full post body** — only the path ↔ card(s) map | Bodies stay in the files |
| Never invent facts absent from the card, brief, or docs | LinkedIn is public; wrong claims stick |

## Output locale

**Post body and "Texto para copiar" section: pt-BR** (natural São Paulo / general BR).

## Brief mode — minimum input

Collect (ask if missing):

- **Type:** Udemy course | certificate | launch (product/repo/extension) | other
- **Title** of course or project
- **Personal context** (why, prior experience, highlight)
- **Duration**, **instructor/author**, **completion date** (courses)
- **Links:** certificate (ude.my/...), Udemy course, repo, marketplace
- If a **similar prior post** exists — vary opening and structure

Optional: fetch Udemy course page for faithful content bullets.

## Required output (both modes)

Create under **workspace** `.linkedin-posts/`:

`.linkedin-posts/<YYYY-MM-DD>-<NN>-<slug>.md`

Follow [references/artifact-format.md](references/artifact-format.md). Update `.linkedin-posts/README.md` when adding files.

- **brief:** also paste the **Texto para copiar** block in chat.
- **inbox:** chat = map table only (see inbox.md).

## LinkedIn format rules

- **No bold** (`**text**`) in final text — LinkedIn does not render it; use **emoji and line breaks** for hierarchy.
- Natural pt-BR; confident, polite tone, no clickbait.
- Short paragraphs; lists with `→` and emoji per item when fitting.
- Hashtags **only at the end**, 8–12, relevant, avoid repeating across consecutive posts.
- CTA with `👉` + link on its own line with `🔗`.
- Emoji in moderation — per block, not every word.

### Emoji map (blocks)

| Block | Suggested emoji |
|-------|-----------------|
| Opening / context | 💻 🚀 📍 |
| Completion / certificate | ✅ 🎓 |
| Duration | ⏱️ |
| Learned content | 📚 |
| List items | → + thematic emoji (🔐 🛒 📝 💰 🎯) |
| Insight / closing | 💡 🎯 |
| CTA | 👉 🔗 |
| Instructor thanks | 🙏 |

## Post types

### 1. Udemy course / certificate

**Personal** opening (why the course; what you already did). Avoid copying the last course post word for word.

Skeleton (output pt-BR):

```
{emoji} {contexto pessoal — 1–2 frases}

{emoji} Conclui {nome do curso} ({instrutor}, Udemy). {emoji duração} {X h}: {escopo em uma linha}.

{emoji} Na prática, saí com / O que o curso passa:

→ {tópico 1}
→ {tópico 2}
→ {3–6 tópicos, baseados no curso real}

{emoji} {insight — o que mudou para você; complementa ou difere do que já usa}

{emoji} {CTA pergunta ou convite}

🔗 {link Udemy ou lnkd.in}

{emoji opcional} Obrigado, {instrutor}...

#hashtags
```

- Thank **Jamilton Damasceno** when he is the instructor.
- Bullets aligned with Udemy "What you'll learn" when available.
- If user posted a similar course (e.g. Cursor and Lovable), show **complementarity** without repeating the same hook.

### 2. Launch (extension, repo, product)

Skeleton (reference: Dev Shortcuts; output pt-BR):

```
{emoji} Problema no dia a dia (1 parágrafo)

{emoji} Inspiração ou decisão

{emoji} O que lançou + proposta de valor (parágrafo)

- bullets de funcionalidades (hífen ou →)
- links de instalação / repo

#hashtags
```

### 3. Long achievement (e.g. full frontend track)

More narrative; real duration and numbers (hours, projects, modules); thanks to instructors; course link.

## Avoid

- Always opening with "Recentemente finalizei..."
- Generic lists that fit any AI course
- English mixed in the same paragraph (tech names ok)
- Promising what the certificate or course does not cover
- Brochure tone or "apaixonado por código"
- Identical hashtags and closing lines to the immediate prior post

## Frequent hashtags (combine by theme)

`#DesenvolvimentoWeb` `#Frontend` `#VibeCoding` `#InteligênciaArtificial` `#Cursor` `#Lovable` `#NoCode` `#Udemy` `#AprendizadoContínuo` `#CarreiraEmTI` `#IA` `#SaaS` `#Produtividade` `#EngenhariaDeSoftware` `#OpenSource` `#TypeScript` `#React`

Pick a coherent subset; include `#Udemy` for Udemy courses.

## Tone references (do not copy literally)

- Course with prior context + bullets + insight: Cursor AI and Lovable posts (workspace)
- Technical launch: `dev-shortcuts/docs/linkedin-post-dev-shortcuts-1.0.md`
- Long track + numbers: Web Frontend Completo post on LinkedIn profile

## Pre-delivery checklist

- [ ] Text without `**bold**`
- [ ] Emoji per block, list with `→`
- [ ] Valid links (certificate, course, repo) when claimed
- [ ] Different from last same-type post if user noted repetition
- [ ] File under `.linkedin-posts/` (not workspace root)
- [ ] "Texto para copiar" section ready to paste
- [ ] **inbox:** README updated; chat is map-only; no GitHub write

## Related skills

| For | Use |
|---|---|
| Spec cards from Project Vieira **Ideia** (writes issue + moves Status) | [`spec-cards`](../spec-cards/SKILL.md) inbox — different column and different locks |
| Voice / prioritization calibration | [`rafael-profile`](../rafael-profile/SKILL.md) |
| Writing style accents and tone | rule `writing-style-rafael` |
