# Interaction, loading and errors — the house pattern

Source: `consorcio-explica` (17/11/2026), carried into `@vieira/institucional` (`LoadingState`, `ErrorAlert`) and into
the front template's `_global.scss`. Use this file when a screen needs a wait, a failure, or anything clickable.

## 1. Anything clickable or expandable says so

Every clickable and every `<summary>` has a **visible difference on hover** (a color, a border, a background, an icon
that changes, a small `transform`) and **goes down 1 px on press**, animated in **150 ms** with `ease-out`.

| Kind | On hover (and keyboard focus) | On press |
|---|---|---|
| Primary action (filled) | darkens (`filter: brightness(0.92)`) | down 1 px |
| Secondary action (outlined) | accent border and text, soft accent background | down 1 px |
| Choice (chip, tab, option card) | accent border; the selected one keeps its own highlight | down 1 px |
| Clickable card / door | accent border and title; the arrow moves 3 px | down 1 px |
| Expandable (`<summary>`) | the arrow turns accent and, when closed, moves 2 px | — |
| Clickable table row | soft accent background | — |
| Text link | underline and a darker shade | — |
| Text field | border darkens; on focus the border takes the focus color | — |
| Slider | darkens; cursor `grab` / `grabbing` | — |

Rules that keep it honest:

- **Only visual properties** (color, border, shadow, filter, `transform`), never size or margin: nothing shifts layout.
- **Reduced motion** (`prefers-reduced-motion: reduce`): no transition and no 1 px press. The color change stays, because
  that is what says "clickable".
- **Touch:** put the hover highlight inside `@media (hover: hover)`, so it does not get "stuck" after a tap. `:active` works
  everywhere.
- **Disabled:** `cursor: not-allowed`, no hover, no press.
- **Selected items** (current tab, pressed toggle) are already highlighted all the time: they do not need to change on hover.
- **One base layer, then per-component hover.** A base layer gives every `a`, `button`, `summary`, `label`, `[role=tab]` and
  `[role=switch]` the transition, the cursor and the press; each component only says what changes on hover.

```css
/* base layer (put it in a CSS layer or at the top of the global stylesheet) */
a, button, summary, label, [role='tab'], [role='switch'] {
  transition: color 150ms ease-out, background-color 150ms ease-out, border-color 150ms ease-out,
    box-shadow 150ms ease-out, opacity 150ms ease-out, filter 150ms ease-out, transform 150ms ease-out;
}
button:not(:disabled), [role='tab'], [role='switch'],
label:has(input[type='checkbox']), label:has(input[type='radio']) { cursor: pointer; }
button:disabled { cursor: not-allowed; }
button:not(:disabled):active, [role='tab']:active { transform: translateY(1px); }

@media (prefers-reduced-motion: reduce) {
  a, button, summary, label, [role='tab'], [role='switch'] { transition: none; }
  button:not(:disabled):active, [role='tab']:active { transform: none; }
}

/* per component: only what changes */
@media (hover: hover) {
  .card:hover { border-color: var(--accent); }
}
```

Anything that is not an `a` or a `button` (a `div`, a `td`, an `input`) needs its own `transition` for the property that
changes.

## 2. Waiting: one component, always centered, always with text

- A small CSS ring (no spinner library) **plus a text that says what is awaited** ("Carregando as perguntas…"). The text is
  required: a ring alone does not tell the person what is happening.
- Three sizes, all centered: **screen** (the whole window: session being checked), **page** (the area of a page that has no
  data yet, `flex: 1` in a column parent) and **section** (the middle of its own region, smaller).
- The ring is **a signal, not decoration**: it spins only with motion allowed, and the text stays either way.
- A wait that is usually fast (a session check) starts invisible and shows after **~200 ms**, in pure CSS
  (`opacity: 0` + `animation: appear 0s linear 200ms forwards`), so it does not flash text on every load.
- **Where the button already says it, do not add a ring.** A form whose submit button reads "Simulando…" needs no loading
  block on top.
- Not for waits inside a button; there, disable the button and change its label.

## 3. Failing: inline, in the region, with a human message

- `role="alert"`, in the region where it failed (above a form, in place of the content). **No toast** (it disappears before it
  is read) and **no modal**.
- Two forms: **block** (an API or operation failure, with an optional bold title: "A simulação parou:") and **field**
  (one line with an icon under an invalid field, tied to the field by `id` and `aria-describedby`).
- Color is not the only cue: the icon travels with the text.
- **No clear message, one generic text** ("Algo deu errado e não foi possível mostrar o motivo. Tente de novo em instantes;
  se continuar, fale com o suporte."). It covers a network failure, an error response with no body, and an empty message.
  The browser's `Failed to fetch` and a bare `Erro 500` never reach the screen.
- Screens write `setError(messageOf(failure))`, never `failure.message`: anything that is not a clear API message
  (including a code bug) becomes the generic text.

## 4. Check it

- Hover everything; tab through it; press the buttons; turn on `prefers-reduced-motion`; try a light and a dark theme.
- Block or delay a request (browser dev tools → Network) and read the wait and the failure on every screen.
- When the project has a browser test setup, an automated pass is worth it: for each clickable, check the cursor, the
  transition, that something changes on hover, the 1 px press and the `<summary>` arrow; for each text field, the border on
  focus. `consorcio-explica` keeps one in `scripts/navegador/` (`yarn auditar:interacao`) that starts its own server on free
  ports and treats an unreachable state as a failure; it is a good model.
