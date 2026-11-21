# Logo Directions

> Copy to `<logo-dir>/logo-directions.md` after the Strategy Workshop.
> PT: Copie para `<logo-dir>/logo-directions.md` depois do Strategy Workshop.
>
> Each Direction is a **brand concept**, not a generic icon. A human approves a subset, which
> is then recorded in `strategy.yaml` → `approved_directions`.
> PT: Cada Direction é um **conceito de marca**, não um ícone genérico. O humano aprova um
> subconjunto, que vai para `strategy.yaml` → `approved_directions`.

## Direction A — "<short title>"

**Concept:** one sentence — what the brand *means* under this reading.
PT: **Conceito:** uma frase — o que a marca *significa* nesta leitura.

**Visual cues:** the objects and viewpoints this Direction allows.
PT: **Pistas visuais:** os objetos e pontos de vista que esta Direction permite.

**Anti-cues:** what this Direction is *not*.
PT: **Anti-pistas:** o que esta Direction *não* é.

## Direction B — "<short title>"

**Concept:**

**Visual cues:**

**Anti-cues:**

## Direction C — "<short title>"

**Concept:**

**Visual cues:**

**Anti-cues:**

## Direction D — "<short title>"

**Concept:**

**Visual cues:**

**Anti-cues:**

---

## Human gate

In chat: `approved directions A B C` — then the agent records:
PT: No chat: `aprovado directions A B C` — então o agente grava:

```yaml
approved_directions: [A, B, C]
```

With `--no-stop` the agent chooses instead, and records `auto_approved: true` plus
`human_review_owed: true`.
PT: Com `--no-stop` o agente escolhe e grava `auto_approved: true` e `human_review_owed: true`.
