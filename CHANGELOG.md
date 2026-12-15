# Changelog

## 0.5.0 (2026-12-14)

- `ui` gives a look and feel, not a layout. `SKILL.md` now has three layers: the philosophy and the tokens and
  primitives are always applied; the sidebar shell, `PageFrame`, `DataTable`, `PeekPanel`, hover card and
  stat tiles are optional patterns, each with a "Use when" line. The first step reads the app and writes
  "Layout kept: …"; a rule and a checklist line forbid adding a sidebar, table or side preview only because
  the references have one. Non-React apps port `index.css` and the specs instead of copying the React files.
  The `new-app` playbook picks the layout from the product. Before, every run added a 248px sidebar, even to
  a canvas app.

## 0.4.0 (2026-12-08)

- `ui`: shadcn-style `Calendar` (react-day-picker v9), `DatePicker` and `DateField` in `references/code/calendar.tsx`;
  `Select` is now Radix Select with the same props as a native select; new Radix `Checkbox` with a partial state;
  `DataTable` uses it for row selection. A rule, a checklist line and style notes ban native date, select and
  checkbox popups. The example screen edits a date, a choice and a flag in its side preview. Taken from Quire,
  where they were tested in the running app.

## 0.3.0 (2026-12-07)

- New skill `rust-cuda-builds`: one CUDA arch, the shared `llm-runtime` crate, and a prebuilt llama.cpp cache
  (patch for `llama-cpp-sys-2` 0.1.161 in `references/`), with measured timings and the approaches that did not help.

## 0.2.0 (2026-12-05)

- The repository is a whole personal stack, not a UI kit: README, manifests and `mode` are reframed around
  skills, playbooks and room for agents, hooks, commands and more plugins. A "Next" list of candidate skills.

## 0.1.0 (2026-12-05)

- First release: `mode` (entry point and six playbooks), `ui` (SparseCore look with real tokens, components,
  example screen and demo screenshots), `stack`, `ui-test`, `formal`, `readme`, `ship`.
