# sparse-skills

SparseCore's skill stack for [Claude Code](https://claude.com/claude-code). It covers the way we build
apps with agents: one entry point, playbooks that run to the end in verified steps, and an exact UI style,
so every new app looks like the last good one and is built the same way.

It is a living stack: it grows each time a project teaches us something worth keeping.

![The SparseCore look, built only from the files in this repository](plugins/sparse/skills/ui/assets/demo-light.png)

This screenshot is not a mock-up. It is `skills/ui/references/example/App.tsx` running on the files in
`skills/ui/references/code/` and nothing else. The dark version is
[`demo-dark.png`](plugins/sparse/skills/ui/assets/demo-dark.png).

## Install

In Claude Code:

```
/plugin marketplace add Fanaperana/sparse-skills
/plugin install sparse@sparse-skills
```

Then start with `/sparse:mode` and a goal, for example `/sparse:mode build a local-first recipe manager`,
or just say "use sparse mode".

To work on the skills themselves, clone the repository and add your local copy instead:
`/plugin marketplace add ./sparse-skills`.

## Skills

| Skill | Use it for |
| --- | --- |
| `/sparse:mode` | **Start here.** Give it the goal. It picks a playbook (new app, feature wave, bug fix, polish, audit, ship), writes the goal line, the "done when" check and the risk tier, then runs to the end with a commit for each verified step and an honest report. |
| `/sparse:ui` | The SparseCore look: dense and Notion-like, with warm neutrals, strong status colours, Inter + Space Mono, Lucide icons, light and dark. Ships the real tokens (`index.css`) and components: buttons, pills, data table, side preview, command palette, toasts, hover card, sidebar. Also a type-checked example screen, a style guide and a checklist. |
| `/sparse:stack` | Tauri v2 + a Rust workspace core (one `change::apply` entry point with an audit log) + an optional MCP crate + React 19 / TypeScript / Tailwind 4, with pnpm. Layout, conventions and a `CLAUDE.md` template. |
| `/sparse:ui-test` | Tests from the user's side: drives the real window through the [Tauri MCP server](https://github.com/hypothesi/mcp-server-tauri) with a numbered test plan, fixes bugs as they turn up, and records pass/fixed/fail/n-t for each check. Includes the plan and brief templates. |
| `/sparse:formal` | A formal spec (`docs/SPEC.md`), Kani proofs of the pure rules, explicit-state model checking of locking and crash safety (plus TLA+), and property tests on the real code. |
| `/sparse:readme` | A README that stays true: real screenshots, commands tested in a fresh clone, measured numbers, no personal data. |
| `/sparse:ship` | The gate, a scan for secrets and personal data, commits by feature, a private-by-default GitHub repo, pushes with retries, release tags. |

## Principles

1. Rust holds the logic and the UI stays thin. All state changes go through one entry point.
2. Measure before you claim. Every number comes from a run.
3. Test as the user, in the real window. Unit tests alone are not "done".
4. Fix the cause, then the whole class of bug. A mistake that can come back becomes a test, a lint or a rule.
5. Small units, typed boundaries, no `any`.
6. Dense, stable UI: nothing jumps, wraps or overlaps.
7. Private by default: local first, loopback AI, no personal data in code, logs, fixtures or screenshots.
8. Finish the line: say what is left before starting the next thing.

## Layout

```
.claude-plugin/marketplace.json        marketplace "sparse-skills" → plugin "sparse"
plugins/sparse/.claude-plugin/         plugin.json and icon
plugins/sparse/skills/
  mode/      SKILL.md + playbooks/{new-app,feature-wave,bug-fix,polish,audit,ship}.md
  ui/        SKILL.md + references/{style,setup,checklist}.md, references/code/*, references/example/*, assets/*.png
  stack/     SKILL.md
  ui-test/   SKILL.md + references/{test-plan-template,tester-brief-template}.md
  formal/    SKILL.md
  readme/    SKILL.md
  ship/      SKILL.md
```

## How the UI skill is checked

The code in `ui/references/code/` comes from a shipped Tauri app and was made app-neutral. A clean
Vite + React 19 app built only from these files and `references/setup.md` passes `tsc --noEmit` (strict,
`noUncheckedIndexedAccess`). It renders with no console errors other than a missing favicon.
`demo-light.png` and `demo-dark.png` are its screenshots at 1280×640. Both manifests pass
`claude plugin validate`.

## Growing it

This stack is meant to grow. When a project teaches us something worth keeping:

- **A new skill**: add `plugins/sparse/skills/<name>/SKILL.md` with `name` and a `description` that says
  *when* to use it. Put long material in `references/` and link to it from `SKILL.md`. Add the skill to
  the table above and to the routing table in `mode/SKILL.md`.
- **A new playbook**: add `mode/playbooks/<name>.md` and a row in the `mode` table.
- **A UI change**: change `ui/references/code/` first, then the example. Rebuild the demo, take the two
  screenshots again, and update `style.md` when a rule changes.
- **A correction that can recur**: put it in the skill where the mistake happened, as a rule with its reason.
- Run `claude plugin validate .` and `claude plugin validate plugins/sparse` before each commit. Bump the
  `version` in `plugin.json` and add a line to `CHANGELOG.md`.

Ideas being considered: a `brief` skill (the one-page product definition), a `review` skill (a
fresh-context review of a diff), `bench` (measured comparisons with a rival), a web (non-Tauri) variant of
`stack`, and `ui` ports for other frameworks.

## Limits

- The `ui` skill targets React + Tailwind 4. Other frameworks need the tokens and classes ported by hand.
- `ui-test` needs the Tauri MCP server and `tauri-plugin-mcp-bridge` for desktop apps (Playwright for web
  apps). Native file dialogs cannot be driven.
- `formal` needs Linux or WSL for Kani. Running the TLA+ models needs the TLA+ tools.

## License

MIT
