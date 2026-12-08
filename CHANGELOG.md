# Changelog

## 0.3.0 (2026-12-07)

- New skill `rust-cuda-builds`: one CUDA arch, the shared `llm-runtime` crate, and a prebuilt llama.cpp cache
  (patch for `llama-cpp-sys-2` 0.1.161 in `references/`), with measured timings and the approaches that did not help.

## 0.2.0 (2026-12-05)

- The repository is a whole personal stack, not a UI kit: README, manifests and `mode` are reframed around
  skills, playbooks and room for agents, hooks, commands and more plugins. A "Next" list of candidate skills.

## 0.1.0 (2026-12-05)

- First release: `mode` (entry point and six playbooks), `ui` (SparseCore look with real tokens, components,
  example screen and demo screenshots), `stack`, `ui-test`, `formal`, `readme`, `ship`.
