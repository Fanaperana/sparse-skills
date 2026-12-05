---
name: formal
description: Formal specification and verification for an app's critical core - write docs/SPEC.md (state, operations, numbered invariants), move the security and data rules into a dependency-free pure crate and prove them with Kani, model-check concurrency and crash safety with an explicit-state checker (and TLA+), and add property tests on the real code. Use for critical-tier apps (keys, money, personal data), when the user asks for formal verification, a formal spec, proofs, or "prove it is correct".
---

# Formal specification and verification

The goal is to find real bugs and to say exactly what is proven, under what bounds. A proof that
cannot fail proves nothing. Every check gets a non-vacuity check, and every model has a broken
version that the checker must catch.

## 1. Spec first (`docs/SPEC.md`)

- **State**: the few variables that matter (session, keys, files on disk, background workers).
- **Operations**: each user or system action as pre-condition → effect.
- **Invariants**, numbered and grouped: P (pure rules, such as path safety on restore, date parsing,
  tag canonical form, scope checks, loopback-only AI, key encoding), S (session and lock lifecycle, such as
  "nothing new starts after lock" and "no stale auto-lock"), B (crash safety, such as "restore is all or
  nothing" and "never restore from damaged data"), A (audit), D (data at rest).
- **Trusted base and limits**: what is assumed (crypto libraries, the OS, the compiler) and every bound used.
- **Bugs found**: a table of invariant, trace, fix and commit.

## 2. Pure rules → Kani

- Move each rule into a crate with no dependencies (`crates/pure`), make it allocation-free where you can, and have
  the core call it, so the proof covers the shipped code.
- Write harnesses `#[cfg(kani)] mod proofs` over byte buffers: a symbolic prefix from a list of interesting
  starts (`"blobs/"`, `"../"`, `"/"`) plus symbolic bytes from a small alphabet that holds every trick character.
  Add `kani::cover!` for the interesting outcomes, so the proof is not vacuous.
- `Cargo.toml`: `[lints.rust] unexpected_cfgs = { level = "warn", check-cfg = ['cfg(kani)'] }`.
- Run on Linux or WSL (`cargo install --locked kani-verifier && cargo kani setup`). Use a script that runs
  each harness with `timeout` and a memory cap (`ulimit -v`), and writes a results table. On Windows, cap the WSL VM
  too (`.wslconfig` memory=…): a hard proof can take more than 30 GB and starve the host.
- Use fully qualified harness names with `--exact` (`module::proofs::name`). Never kill a running CBMC run:
  its result is then a false "FAILED (status 15)".

## 3. Concurrency and crashes → model checking

- Write a small explicit-state BFS checker in Rust (`formal/models`): a state struct, `next(state) -> Vec<(label, state)>`,
  invariants as functions, the shortest counter-example trace printed step by step.
- Model each thread (unlock, lock, auto-lock timer, worker, MCP server) as program counters over the real code's
  steps, including where each mutex is taken. Model crashes as a step that is possible anywhere.
- For each model, write tests: **the pre-fix model fails** with the expected invariant (a separate test
  for each race), and **the fixed model holds in every state** (print the state count and depth).
- Mirror the models in TLA+ (`formal/tla/*.tla` + `.cfg`) for readers who know TLC. Only run TLC if the
  user allows downloading the jar.

## 4. Real code → property tests

`proptest` on the real implementation: seal then open is the identity and any tampered byte fails; blobs
on disk never contain the plaintext; dates format and parse back; tags are canonical; a backup round trip
gives the same data; the MCP server never leaks an out-of-scope object through any tool.

## 5. Results (`formal/RESULTS.md`)

A table per method: each harness or model, its bound, the result, the time, and its cover checks. The models'
state counts. The property-test case counts. The bugs found, with their fixes. What is **not** verified (UI,
crypto internals, OS behaviour, anything beyond the bounds). Re-run commands. Never claim "proven correct"
without stating the bounds.
