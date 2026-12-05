---
name: ship
description: Gate, commit in batches and push a SparseCore project - run format/lint/typecheck/tests, scan the diff for secrets and personal data, commit by feature with a why-body and the co-author line, create a private GitHub repo with gh if needed, push with retries, tag releases. Use when the user says commit, push, ship, release, "make a repo", or at the end of a verified step.
---

# Ship

## Gate (all must pass, and say so in the report with the counts)

```bash
cargo fmt --all --check
CARGO_TARGET_DIR=target/gate cargo clippy --workspace --all-targets -- -D warnings
CARGO_TARGET_DIR=target/gate cargo test --workspace
pnpm typecheck
pnpm build            # when the UI changed
```

## Before committing

- `git status` and `git diff --stat`: no stray files (`tmp/`, test vaults, `target/`, `.env`, `*.log`,
  `package-lock.json`, `yarn.lock`). Fix `.gitignore` if they show up.
- Scan the diff for secrets and personal data: keys, tokens, passwords, e-mail addresses, private paths,
  real names, and real documents in fixtures or screenshots.
- Make sure the README matches what is being committed (the `readme` skill).

## Commits

- Batch by feature or concern, each batch builds and passes the gate on its own. Avoid one 5,000-line dump.
- Subject: imperative, ≤ 72 chars, says what changed for the user. Body: why, the main parts, and the bugs fixed
  with their cause. End with the co-author line the harness gives (for example `Co-Authored-By: …`). Never put a
  model name or ID in commits, code or docs.
- Commit each verified step without being asked. Push when the user asked for it or when it is the agreed flow.

## Repo and push

```bash
gh repo view <owner>/<name> >/dev/null 2>&1 || gh repo create <owner>/<name> --private --source . --remote origin
git push -u origin <branch>    # retry network errors up to 4 times: 2s, 4s, 8s, 16s
```

New repos are **private** unless the user says otherwise. Critical-tier work goes on a branch with a fresh-context
review before main. Releases also need a `CHANGELOG.md` entry, a `vX.Y.Z` tag pushed, and CI green.

## Report

Repo URL, the commits (hash and subject), the gate results with counts, and what is left.
