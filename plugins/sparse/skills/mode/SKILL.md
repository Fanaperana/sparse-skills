---
name: mode
description: Entry point of sparse-skills, the SparseCore stack for building software with agents. Tell it the goal ("build an app that…", "add…", "fix…", "polish…", "audit…", "ship…") and it picks a playbook, runs it to the end in verified steps, and calls whichever skills of the stack fit each step (today ui, stack, ui-test, formal, readme, ship; more are added over time). Use at the start of any new app, feature wave, bug fix, polish pass, audit or release, or when the user says "sparse mode", "use sparse-skills", or "the way we built Dossier".
---

# sparse mode

One goal line, a playbook, verified steps, a commit per step, and an honest report. The stack grows:
before each step, check the skills in this plugin (`skills/*/SKILL.md`) and use the one that fits.
The workflow was first proven on Dossier (Tauri + Rust core + React, encrypted, local AI, MCP).

## 1. Read the request, pick one playbook

| The user wants | Playbook |
| --- | --- |
| A new app or product from an idea | `playbooks/new-app.md` |
| A wave of features ("1. … 2. … 3. …") | `playbooks/feature-wave.md` |
| Something broken | `playbooks/bug-fix.md` |
| It to look or feel better | `playbooks/polish.md` |
| "Did you test everything?", an audit, proof it is correct | `playbooks/audit.md` |
| Commit, push, release, a repo, a README | `playbooks/ship.md` |

When none fits, write a five-line procedure first (goal, steps, check, stop rule, report), then follow it.

## 2. Before work starts (one message, no waiting unless it is irreversible)

- **Goal line**: one sentence. Repeat it at the top of every report.
- **Done when**: a check that can be run or seen, such as "a fresh clone runs with `pnpm dev:app`, and
  importing 10 sample files produces 10 tagged documents in under a minute".
- **Weak point**: name the one risk in the request and the better option, in one line, then go.
- **Risk tier**: experiment (build + run, commit to main), product (tests, gate, README, CI), or
  critical (keys, money, personal data: all of product, plus failure-path tests, a fresh-context review, and
  formal checks of the core rules with the `formal` skill).
- **Taste first**: for anything visual, build one real screen in the `ui` style and show it (light +
  dark screenshot) before widening.

## 3. Work loop

For each step: contract (types, schema, errors) → smallest slice → run it and look at it (tests, the real
window through MCP, a screenshot) → gate → commit. Do not ask before each step. Ask only for
irreversible or outward-facing actions that were not already requested (deleting user data, force-push,
publishing). Parallel tracks that do not touch the same files can go to sub-agents with a full brief.

## 4. Principles (name the one you used when it changed a decision)

1. **Rust holds the logic, the UI is thin.** Every state change goes through one entry point (`change::apply`
   or similar), which gives the audit log, undo, the MCP surface and tests from one set of types.
2. **Measure before you claim.** Numbers in reports and READMEs come from a run, labelled measured, inferred
   or guess.
3. **Test as the user.** Drive the real window (the `ui-test` skill). Unit tests alone are not "done".
4. **Fix the cause, then the class.** A mistake that can recur becomes a test, a lint or a rule-file line.
5. **Small units.** Split a file before it passes about 800 lines. No `any`. `thiserror` in libs, `anyhow` in bins.
6. **Stable, dense UI.** Use the `ui` skill. No layout jumps, overlaps or cut-off text.
7. **Private by default.** Local first, loopback AI, no secrets or personal data in code, logs, fixtures,
   screenshots or commits. Fixtures are fake people.
8. **Finish the line.** Report what is left. Do not start the next thing with the last one half done.

## 5. Report (every time)

Goal line, what changed (files and why, in one line each), how it was verified (commands with results,
screenshots), what is left or not tested and why, the run command and the URL or window, and the commit
hashes. Plain words, short sentences, no hype. If something failed or was skipped, say so first.
