---
name: readme
description: Write or update a great, true README for a SparseCore project - what it is and who it is for, real screenshots taken from the running app, highlights, requirements, install and run commands tested in a fresh clone, how it works, layout, tests, measured numbers, known limits, license; no personal data. Use before the first push, when a feature, command or limit changes, or when the user asks for a README.
---

# A great README

Every pushed project has one before the first push. It stays true: update it in the same commit that
changes a command, a feature or a limit.

## Sections, in order

1. **Title and one line**: what it is, and for whom. Then a hero screenshot (light), with dark or detail shots
   further down.
2. **Highlights**: 6-10 bullets, each a user benefit with the feature behind it (bold lead words).
3. **Screenshots**: 4-10 real captures of the running app with fake data, at deviceScaleFactor 2, saved to
   `docs/screenshot-*.png` or `.jpg` (keep each under ~200 KB). Each gets a short caption.
4. **Requirements**: OS, toolchains with versions, optional pieces (for example a local AI model with its size).
5. **Install and run**: copy-paste commands, pnpm only, tested in a fresh clone (`git clone` into a temp folder, then
   run them exactly as written). The dev command, the build command, where the output goes.
6. **How it works**: a short architecture section (diagram in a code block), the data flow, and the security model.
7. **Project layout**: a folder tree with one line each.
8. **Tests and verification**: the gate commands, the user test plan, formal results if any, and counts.
9. **Numbers**: only measured ones, with how they were measured (machine, data set, command).
10. **Known limits**: the honest list.
11. **License**.

## Rules

- No user names, e-mails, secrets, tokens, private paths (`C:\Users\…`) or real documents, in the text or in
  the images. Check every screenshot before committing it.
- Screenshots come from the real app (Tauri MCP `webview_screenshot`, or Playwright for web), not mock-ups.
- Every claim has a measurement or a test behind it. Use "about" when a number varies.
- Plain words, short sentences, no hype ("blazing", "revolutionary"), no emoji headings.
