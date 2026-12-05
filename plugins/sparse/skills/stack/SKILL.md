---
name: stack
description: The SparseCore app stack and repository layout - Tauri v2 desktop shell, Rust workspace core (all logic, one change entry point with an audit log), optional MCP server crate, React 19 + TypeScript + Tailwind 4 UI, pnpm. Use when scaffolding a new desktop or local-first app, adding a crate, deciding where code goes, or writing the project's CLAUDE.md.
---

# SparseCore stack

## Shape

```
Cargo.toml                 workspace (resolver 3, edition 2024), [workspace.lints] clippy pedantic-lite
crates/core/               ALL logic: types, storage, crypto, jobs, AI client. No UI, no Tauri.
  src/change.rs            enum Change + apply(): the ONLY way state changes (audit log, undo, MCP contract)
  src/error.rs             thiserror Error + Result<T>
  src/<domain>.rs          one file per domain unit, < ~800 lines; reads are plain functions
crates/mcp/                (optional) axum MCP JSON-RPC on 127.0.0.1, scoped bearer tokens
crates/pure/               (critical tier) dependency-free rules for proofs (see `formal`)
src-tauri/                 thin shell: #[tauri::command]s that call core, protocol handler, timers
src/                       React UI in the `ui` style; src/lib/api.ts = typed wrappers of every command
scripts/                   fixtures (fake people), benches, UI tour scripts (.mjs, run with node)
docs/                      BRIEF.md, SPEC.md, TEST-PLAN.md, test-runs/, screenshots
CLAUDE.md                  rules for agents (template below)
```

Dependencies point one way: `src` → commands → `core`. The UI never holds business rules. Every
command is `async` and moves blocking core work to `spawn_blocking`. Errors cross the boundary as
user-readable strings.

## Rust conventions

- `thiserror` in libraries and `anyhow` in binaries. `serde`, `tokio` and `tracing`. No `unwrap` outside tests (use `expect` only where a panic means a bug).
- `cargo clippy --workspace --all-targets -- -D warnings` clean, `cargo fmt`.
- A `Change` variant per user action → audit name → test. Undo and MCP reuse the same types.
- Secrets and personal data: never in logs, errors, the audit log, or plaintext on disk (unless the user starts an export).
- Windows builds that vendor OpenSSL (SQLCipher) need Strawberry Perl first on PATH.
- Run the gate in `CARGO_TARGET_DIR=target/gate`: rust-analyzer and `tauri dev` lock or half-write `target/`,
  which shows up as "invalid metadata" or LNK1104.

## TypeScript conventions

- `strict`, `noUncheckedIndexedAccess`, no `any`. `@/` alias to `src/`. One typed `api` object in
  `src/lib/api.ts` with interfaces that mirror the Rust structs (snake_case fields as serde sends them).
- State: a small React context store (`useApp`) with `route`, `go()`, a `version` counter to refetch
  after changes, and events from Rust (`listen('locked')`, progress) for live updates. No Redux.
- Routing: a `Route` union type and a `switch` in `Main`. No router library is needed for a desktop app.

## Tauri

- `tauri.conf.json` `beforeDevCommand: "pnpm dev"`, `beforeBuildCommand: "pnpm build"`, CSP set, and
  a custom protocol for private bytes (served from memory, never from temp files).
- `src-tauri/tauri.dev.conf.json` with `{"app":{"withGlobalTauri":true}}` and a script
  `"dev:app": "tauri dev --config src-tauri/tauri.dev.conf.json"` for MCP-driven tests (see `ui-test`).
- Debug-only `tauri-plugin-mcp-bridge` (`#[cfg(debug_assertions)]`, `Config::localhost_only()`).

## Local AI

Ollama on loopback only (check the URL with `is_loopback` before every call). Use instruct, not
"thinking", variants for structured output (for example a vision model `qwen3-vl:8b-instruct`, text
`qwen3:8b`, embeddings `nomic-embed-text`). Ask for JSON with a schema, validate it, and fall back to
keyword rules when the AI is off. Measure model choices with a fixture set and a bench script.

## CLAUDE.md template

```markdown
# <App>: rules for agents

<One line: what it is.> Brief: `docs/BRIEF.md`. Risk tier: <experiment|product|critical>.

## Layout
- `crates/core`: all logic. Every change goes through `change::apply` (audit log). Reads are plain functions.
- `src-tauri`: thin shell. `src`: React 19 + Tailwind 4 in the SparseCore look (sparse `ui` skill).

## Rules
- pnpm only. <Build prerequisites.>
- <Privacy rules: what must never be written or logged.>
- New change kinds: add to `Change`, give them an audit name, and add a test.
- Gate before commit: `cargo test --workspace`, `cargo clippy --workspace --all-targets -- -D warnings`, `pnpm typecheck`.
- Run the gate with `CARGO_TARGET_DIR=target/gate`.
- UI tests from the user's side: `pnpm dev:app`, then the Tauri MCP server (sparse `ui-test` skill).
```
