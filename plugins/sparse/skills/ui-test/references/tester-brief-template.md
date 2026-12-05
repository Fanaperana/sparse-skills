# Brief for <App> UI test agents

You test <App> (<path>, <stack>) from the user's side, following `docs/TEST-PLAN.md`. Read it,
`CLAUDE.md` and `README.md` first.

## The running app
- The app is already running in dev mode (`pnpm dev:app`), with its log in `tmp/dev.log`. Do not start a second copy.
- Drive it only as a user would, with the Tauri MCP tools (`mcp__tauri__*`; load them with ToolSearch
  "select:mcp__tauri__driver_session,mcp__tauri__webview_screenshot,mcp__tauri__webview_interact,mcp__tauri__webview_keyboard,mcp__tauri__webview_find_element,mcp__tauri__webview_wait_for,mcp__tauri__webview_dom_snapshot,mcp__tauri__ipc_execute_command,mcp__tauri__read_logs,mcp__tauri__webview_execute_js").
  Start with `driver_session` action start, port 9223. Look with screenshots (maxWidth 900). After each area, check console errors with `read_logs`.
- Native dialogs cannot be clicked. Mark them n/t and call the command the dialog would trigger with `ipc_execute_command` (the names are in `src/lib/api.ts`).
- CodeMirror: focus `.cm-content`, then `document.execCommand('insertText', false, '…')`.
- Rust changes restart the app. Reconnect and get back to the same state, and batch your Rust fixes.

## Test data (fake people only)
- <fixture folders and how they were made>
- Create accounts and vaults under `tmp/` only. Passwords: <test passwords>. Write any keys you see to `tmp/<…>/keys.txt`.

## State from the last tester
- <what is unlocked or locked, settings changed, data present>

## Results and fixes
- Write `docs/test-runs/<letter>.md` with a table `ID | Result | Note`. Every ID of your areas must appear.
- Fix real bugs in the style of the surrounding code, then test the item again. Run `pnpm typecheck` and
  `CARGO_TARGET_DIR=target/gate cargo test --workspace`.
- Do NOT commit or push. Do not touch files outside the project's `tmp/`.
- At the end, reply with the counts per area, the fixes (file and one line each), the open failures, and the state you leave for the next tester.
