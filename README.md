# sparse-skills

SparseCore's skill stack for Claude Code. It covers the way we build apps with agents: one entry point,
playbooks that run to the end in verified steps, and an exact UI style, so every new app looks and is
built like the last good one.

![The SparseCore look, produced only from the files in this skill stack](plugins/sparse/skills/ui/assets/demo-light.png)

The screenshot above is not a mock-up. It is `skills/ui/references/example/App.tsx` running on the copied
`references/code/` files alone (light, 1280×640). The dark version is `demo-dark.png`.

## Skills

| Skill | Use it for |
| --- | --- |
| `/sparse:mode` | **Start here.** Give it the goal. It picks a playbook (new app, feature wave, bug fix, polish, audit, ship), sets the goal line, the "done when" check and the risk tier, then runs it and reports. |
| `/sparse:ui` | The SparseCore look: dense, Notion-like, warm neutrals, strong status colours, Inter + Space Mono, Lucide, light and dark. Ships the real tokens (`index.css`), components, data table, side preview, command palette, toasts and a type-checked example screen. |
| `/sparse:stack` | Tauri v2 + Rust workspace core (one `change::apply` entry point with an audit log) + optional MCP crate + React 19/TS/Tailwind 4, pnpm. Layout, conventions, `CLAUDE.md` template. |
| `/sparse:ui-test` | Tests from the user's side: drive the real window through the Tauri MCP server with a numbered test plan, fix bugs as they are found, and record pass/fixed/fail/n-t for each ID. |
| `/sparse:formal` | A formal spec (`docs/SPEC.md`), Kani proofs of the pure rules, explicit-state model checking of locks and crash safety (plus TLA+), and property tests of the real code. |
| `/sparse:readme` | A true README with real screenshots, tested commands and measured numbers, without personal data. |
| `/sparse:ship` | The gate, a secret and personal-data scan, commits by feature, a private GitHub repo, push with retries, tags. |

Playbooks live in `plugins/sparse/skills/mode/playbooks/`.

## Install

From a local clone (Claude Code):

```
/plugin marketplace add E:/CODE/Agent/SKILLS/sparse-skills
/plugin install sparse@sparse-skills
```

From GitHub, once pushed: `/plugin marketplace add <owner>/sparse-skills`, then the same install line.
After installing, run `/sparse:mode build …`, or just say "use sparse mode".

## Layout

```
.claude-plugin/marketplace.json        marketplace "sparse-skills" → plugin "sparse"
plugins/sparse/.claude-plugin/plugin.json
plugins/sparse/skills/
  mode/      SKILL.md + playbooks/{new-app,feature-wave,bug-fix,polish,audit,ship}.md
  ui/        SKILL.md + references/{style,setup,checklist}.md, references/code/*, references/example/*, assets/*.png
  stack/     SKILL.md
  ui-test/   SKILL.md + references/{test-plan-template,tester-brief-template}.md
  formal/    SKILL.md
  readme/    SKILL.md
  ship/      SKILL.md
```

## How the UI skill was checked

The code in `ui/references/code/` was copied from Dossier, a shipped Tauri app, and then made app-neutral.
A clean Vite + React 19 app built only from these files and `references/setup.md` passed
`tsc --noEmit` (strict, `noUncheckedIndexedAccess`). It rendered with no console errors other than a
missing favicon. `demo-light.png` and `demo-dark.png` are its screenshots.

## Limits

- The `ui` skill targets React + Tailwind 4. Other frameworks must port the tokens and classes by hand.
- `ui-test` depends on the Tauri MCP server and `tauri-plugin-mcp-bridge`. Native file dialogs cannot be driven.
- `formal` needs Linux or WSL for Kani. TLA+ models are included, but running TLC needs the TLA+ tools jar.

## License

MIT
