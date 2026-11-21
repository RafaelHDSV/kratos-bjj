# Arbitragem: `superpowers` × gates do hub

> **Sempre ativa** — vale em toda requisição.
> **Escopo:** sempre ativa — sem `globs`, carrega em toda sessão.
>
> **Quando:** Arbitration between the superpowers plugin and this hub's gates. The plugin is a technique library, not a process owner: its brainstorming/writing-plans artifacts and its "and commit" step are overridden by § 2.2 (.issues/) and § 1.3.

The `superpowers` plugin injects `using-superpowers` on every session start, and that skill tells
you to invoke its skills before responding. Most of them are welcome. Two of them own a **process**
that collides with this hub, and this rule settles the collision.

The plugin's own `using-superpowers` says user instructions take precedence over skills. This file
**is** that instruction — it does not fight the plugin, it resolves it.

## The plugin is a technique library, not a process owner

Feature work, broad-scope fixes, and anything citing `current-task.md` follow **§ 2.2**: a proposal
in `.issues/<YYYY-MM-DD>-<slug>.md` with the 15 pt-BR sections, and explicit approval before code.

| `superpowers` says | Do instead |
|---|---|
| `brainstorming` → save design to `docs/superpowers/specs/` | Write the § 2.2 proposal in `.issues/` |
| `writing-plans` → save plan to `docs/superpowers/plans/` | Same file — § 2.2 section 10 **is** the plan |
| `brainstorming` step 6: "**and commit**" | **Never.** § 1.3 *Primary lock* stands, no exception |
| Terminal state is `writing-plans` | Terminal state is the user writing **"aprovado"** / **"pode implementar"** |
| `executing-plans` reads `docs/superpowers/plans/` | Read the approved `.issues/` document |

The brainstorming *dialogue* is fine and often useful — one question at a time, approaches with
trade-offs, design before code. It is the **artifact location** and the **commit step** that are
overridden.

## Welcome unchanged

These carry no artifact of their own and no commit step, so they compose cleanly with § 2.2:

`systematic-debugging` · `test-driven-development` · `verification-before-completion` ·
`requesting-code-review` · `receiving-code-review` · `using-git-worktrees` ·
`dispatching-parallel-agents` · `subagent-driven-development` · `writing-skills`

`verification-before-completion` is a good fit for the § 2.2 done check: evidence before assertions.

## Historical artifacts

`docs/superpowers/`, `.docs/superpowers/` and `.superpowers/sdd/` exist in this workspace from
before this rule. Read them when relevant; do **not** write new ones there.

## When the plugin is updated

Re-read `brainstorming/SKILL.md` and `writing-plans/SKILL.md` after any version bump: this rule
overrides specific steps, and a new version can move them.
