# Playbook: new app

1. **Problem → product.** In one reply: who it is for, the problem in their words, what we build (one
   paragraph), the 5-8 core features, the stack, and what we do not build. Name the rival to beat.
   If the user is still exploring, stop here for one "yes".
2. **Brief.** Write `docs/BRIEF.md`: user, problem, done check, limits, rival, the one metric to win,
   and the risk tier. Use `work-profile:brief` if installed.
3. **Stack and rules.** Use the `stack` skill: scaffold the workspace, write `CLAUDE.md` (layout,
   rules, gate, how to run, how to test as the user), `.gitignore`, pnpm scripts.
4. **Core first.** Domain types, storage, the single change entry point with audit, errors. Unit tests
   for each behaviour and a failure-path test for each risky one.
5. **One screen.** The main surface in the `ui` look, with fake but realistic data. Choose the layout
   from what the product does (canvas, editor, list, single window); use the sidebar and table patterns
   only when their "Use when" fits.
   Screenshot it in light and dark, then check it against `ui/references/checklist.md`.
6. **Widen in slices.** One feature at a time: core → command → UI → user test → gate → commit.
7. **AI (if any).** Local only (Ollama on loopback). Pick models by measurement with a fixture set and a
   bench script, and record the numbers in the README.
8. **Surfaces.** MCP server with scoped tokens if other agents should reach it. Out-of-scope data must
   look like it does not exist.
9. **User test pass.** Use the `ui-test` skill over every screen, button and edge case.
10. **README + ship.** Use the `readme` skill (real screenshots and measured numbers), then the `ship` skill.
11. **Critical tier only.** Use the `formal` skill for the core rules, the lock or session lifecycle, and crash safety.
