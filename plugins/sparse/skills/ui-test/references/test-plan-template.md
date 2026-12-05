# <App>: user test plan

Every button, field and edge case, tested in the real window from the user's side through the
Tauri MCP server (`pnpm dev:app`). Results go in `docs/test-runs/<area>.md` as `ID | result | note`:

- **pass**: works as the expected column says.
- **fixed**: failed, was fixed in this pass, and passed when tested again.
- **fail**: still fails (with the reason).
- **n/t**: cannot be driven by the automation (native dialogs). The command behind the dialog is called instead and the note says so.

Test data: fake people only. Never a real document or account.

## A. <First screen, e.g. sign-in / lock>

| ID | Action | Expected |
| --- | --- | --- |
| A1 | First launch with no data | Welcome or create screen, with a clear first step |
| A2 | Submit with an empty required field | Button disabled or a clear inline error |
| A3 | Wrong password | Error, field cleared, still locked |
| A4 | … | … |

## B. <Main list>

| ID | Action | Expected |
| --- | --- | --- |
| B1 | Empty state | Icon, title, one sentence saying what to do |
| B2 | Sort by each column; group; collapse a group | Order correct, counts correct |
| B3 | J/K, `/`, Esc, X | Move, filter, close, select |
| B4 | Click a row → side preview; resize it; hover → card | Preview, width kept, card closes on click |
| B5 | Bulk select → action | Applies to exactly the selected rows |

## … one area per screen or feature …

## M. Global

| ID | Action | Expected |
| --- | --- | --- |
| M1 | Ctrl/⌘K: every command | Each runs |
| M2 | Light / dark / system | Every screen readable, nothing glows |
| M3 | Window at 1024×768 | Nothing cut off or overlapping |
| M4 | Console after a full pass | No errors |

## N. Edge cases

| ID | Action | Expected |
| --- | --- | --- |
| N1 | Unicode (Thai, emoji, RTL) in names, search and tags | Stored and found |
| N2 | 300-character name | Truncates with a tooltip, no layout break |
| N3 | Huge file / many files | Progress, no freeze |
| N4 | Corrupt or zero-byte file | Clear error, nothing else breaks |
| N5 | Fast double clicks on every action button | One action only |
| N6 | Restart in the middle of a long operation | Resumes or rolls back, no half state |
| N7 | Disk full or permission denied on save | Clear error, data kept |
| N8 | Offline / AI service down | A notice, and the app still works without AI |
