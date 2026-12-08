# Changelog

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
