---
name: ui-test
description: Test a Tauri (or web) app from the user's point of view - drive the real window through the Tauri MCP server (hypothesi/mcp-server-tauri) or Playwright, following a numbered test plan of every screen, button, field and edge case, fixing bugs as found and recording pass/fixed/fail/n-t per ID. Use when the user asks "did you test it as a user", "test every button", for an end-to-end or acceptance pass, or before a release.
---

# User-POV testing

Unit tests prove functions work. This proves the product works: the agent uses the real window like a
person, looks at the screen, and writes down what happened for every item.

## Setup (once per Tauri project)

1. Rust: `tauri-plugin-mcp-bridge` in `src-tauri/Cargo.toml`, registered **debug only**:
   ```rust
   #[cfg(debug_assertions)]
   let builder = builder.plugin(tauri_plugin_mcp_bridge::init_with_config(tauri_plugin_mcp_bridge::Config::localhost_only()));
   ```
2. `src-tauri/tauri.dev.conf.json`: `{"app":{"withGlobalTauri":true}}`, and in package.json
   `"dev:app": "tauri dev --config src-tauri/tauri.dev.conf.json"`.
3. The MCP server for the agent (once per machine, user scope):
   `claude mcp add -s user tauri -- pnpm dlx @hypothesi/tauri-mcp-server` (on Windows prefix `cmd /c`).
   Keep the bridge crate and the server on the same minor version (0.13.x together). Its tools appear as `mcp__tauri__*`.
4. Start the app in the background: `pnpm dev:app > tmp/dev.log 2>&1`, then `driver_session` start (bridge port 9223).

For a web app, use Playwright (preinstalled Chromium) with the same plan and result format.

## The plan

Write `docs/TEST-PLAN.md` from `references/test-plan-template.md`: areas A, B, C… (one per screen or
feature) with IDs, actions and expected results. Every button, field, key, empty, error, and locked or offline
state. An "N. edge cases" area covers unicode, long names, huge files, bad dates, duplicates, fast double clicks,
crash or restart in the middle of an operation, a wrong password, and permission denied.

## Running it

- One sub-agent per 3-4 areas, **one after another** on the same running app (parallel agents fight over
  focus and state). Give each the same brief file (`references/tester-brief-template.md`) and say what state the last one left.
- Look with screenshots (maxWidth 900). After each area, check the console for errors (`read_logs` source console level error).
- Results go in `docs/test-runs/<area>.md` as `ID | Result | Note`, with Result one of **pass**, **fixed**
  (failed, fixed, passed again), **fail** (still fails, with the reason), or **n/t** (cannot be driven, such as native
  file dialogs, print or OS drag-drop; call the command the dialog would trigger with `ipc_execute_command` and say so).
- Fix bugs as they are found, in the style of the code around them. Then typecheck and run the Rust tests in `target/gate`.
  Rust changes restart `tauri dev`, so batch them, reconnect, and unlock again.

## Tricks that work

- CodeMirror ignores synthetic typing: focus `.cm-content` and run
  `document.execCommand('insertText', false, '…')` with `webview_execute_js`. Keys work with `webview_keyboard`.
- Hover cards open after their delay. Hover something else afterwards so the card does not cover the next target.
- Long AI steps: loop `webview_wait_for` (timeout up to 25 s), or poll a progress command over IPC.
- The automation cannot press OS shortcuts like Ctrl+C everywhere: click the button, or dispatch the event in the page.
- Use test data under `tmp/` only, with fake people only. Never touch the user's real files or folders.

## Report

A pass/fixed/fail/n-t count table per area, the fixes (file and one line each), the open failures first, anything
not tested and why, and the state left behind (accounts, vaults, settings).
