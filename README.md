# sparse-skills

The SparseCore stack for building software with [Claude Code](https://claude.com/claude-code): skills,
playbooks and, over time, agents, hooks and commands. Together they encode how SparseCore works, from
the first idea through design, engineering, testing and proof to shipping. It is in the spirit of Lauren
Tan's pstack, but this stack is SparseCore's own.

It is never finished. Each project adds what it taught: a new skill, a sharper playbook, a rule that
stops a mistake from happening twice.

## Install

In Claude Code:

```
/plugin marketplace add Fanaperana/sparse-skills
/plugin install sparse@sparse-skills
```

Then give `/sparse:mode` a goal, for example `/sparse:mode build a local-first recipe manager` or
`/sparse:mode the import is slow, fix it`, or just say "use sparse mode". It picks the playbook and pulls
in the other skills when they fit.

## What is in the stack

**Entry point**

| Skill | What it does |
| --- | --- |
| `/sparse:mode` | Takes any goal and picks a playbook. Writes the goal line, the "done when" check and the risk tier, then runs to the end in verified steps, with a commit for each, and finishes with an honest report. |

**Playbooks** (in `skills/mode/playbooks/`): new app · feature wave · bug fix · polish · audit · ship.

**Skills**

| Area | Skill | What it does |
| --- | --- | --- |
| Engineering | `/sparse:stack` | The default app architecture: Tauri v2 + a Rust workspace core (one `change::apply` entry point with an audit log) + optional MCP + React/TypeScript, pnpm. Layout, conventions, `CLAUDE.md` template. |
| Design | `/sparse:ui` | The SparseCore look and feel: dense and Notion-like, with warm neutrals, colour only for meaning, Inter + Space Mono, Lucide, light and dark. The app keeps its own layout; the sidebar, table and side preview are optional patterns. Ships real tokens, components, an example screen and a checklist. |
| Quality | `/sparse:ui-test` | Tests from the user's side in the real window (Tauri MCP server or Playwright), with a numbered plan where each check is recorded as pass, fixed, fail or not testable (n-t). |
| Quality | `/sparse:formal` | A formal spec, Kani proofs, model checking of concurrency and crash safety, TLA+, and property tests. |
| Engineering | `/sparse:rust-cuda-builds` | Fast llama.cpp CUDA builds for Rust: one CUDA arch, a pinned shared `llm-runtime` crate and a content-addressed prebuilt llama.cpp that every project links (83 s to 22 s, measured). What did not help: sccache with nvcc, a shared target dir. |
| Docs | `/sparse:readme` | A README that stays true: real screenshots, tested commands, measured numbers. |
| Shipping | `/sparse:ship` | The gate, a scan for secrets and personal data, commits by feature, the repo, pushes, tags. |

## Principles

These apply to every skill in the stack.

1. **One goal, one finish line.** Write "done when" first. Say what is left before starting the next thing.
2. **Verify, then commit.** Every step is tested, looked at and gated, then committed.
3. **Measure before you claim.** Every number comes from a run.
4. **Test as the user.** The real window, the real data shape, every button and edge case.
5. **Fix the cause, then the whole class of bug.** A mistake that can recur becomes a test, a lint or a rule in a skill.
6. **Logic in the core, the surface stays thin.** One entry point for every change of state.
7. **Taste up front.** Agree on one reference and one sample before building wide.
8. **Private by default.** Local first, no personal data in code, logs, fixtures or screenshots.

## Layout

```
.claude-plugin/marketplace.json     the marketplace: one entry per plugin
plugins/
  sparse/                           the core stack (plugin "sparse")
    .claude-plugin/plugin.json
    skills/<name>/SKILL.md          one folder per skill, long material in references/, assets/
    (agents/, hooks/, commands/     added when the stack needs them)
CHANGELOG.md
```

More plugins can sit next to `sparse/` when a group of skills is better installed on its own, for example
one for a specific engine or field. Each is one more entry in `marketplace.json`.

## Growing it

- **A skill**: `plugins/sparse/skills/<name>/SKILL.md` with a `name` and a `description` that says *when*
  to use it. Keep `SKILL.md` short and put depth in `references/`. Add it to the tables above and, if
  `mode` should route to it, to `mode/SKILL.md`.
- **A playbook**: `mode/playbooks/<name>.md` and a row in the `mode` routing table.
- **An agent, hook or command**: add the folder to the plugin (`agents/`, `hooks/`, `commands/`) and
  describe it here.
- **A lesson**: when a mistake can happen again, write it into the skill where it happened, as a rule with its reason.
- **Before each commit**: run `claude plugin validate .` and `claude plugin validate plugins/sparse`, bump the
  `version` in `plugin.json`, and add a line to `CHANGELOG.md`.

### Next

Candidates that come from real work: `brief` (a one-page product definition with a done check), `review`
(a fresh-context review of a diff), `bench` (measured comparisons with a rival), `climb` (a measured
improvement loop), `web-stack` (the stack without Tauri), `local-ai` (model choice and evaluation for
Ollama), `deploy`, and agents for parallel test passes and audits.

## Notes

- `/sparse:ui` was checked by building a clean app from its files alone. It type-checks, and the screenshot
  is [`demo-light.png`](plugins/sparse/skills/ui/assets/demo-light.png).
- `ui-test` needs the Tauri MCP server for desktop apps. `formal` needs Linux or WSL for Kani.

## License

MIT
