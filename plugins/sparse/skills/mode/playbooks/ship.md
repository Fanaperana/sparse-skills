# Playbook: ship

1. Gate: format, lint with warnings as errors, typecheck, every test. In Rust use its own target dir
   (`CARGO_TARGET_DIR=target/gate`) so it does not fight rust-analyzer or the dev server.
2. README is true (the `readme` skill): commands tested in a fresh clone, real screenshots, measured numbers.
3. Scan for secrets, personal data and private paths in the diff, the screenshots and the fixtures.
4. Commit in batches by feature with a clear subject and a body that says why (the `ship` skill).
5. Create the repo if needed, private by default (`gh repo create <owner>/<name> --private --source . --push`).
6. Push. Retry network errors up to 4 times with backoff.
7. For a release, also add a changelog entry and a tag (`vX.Y.Z`), and make sure CI is green.
8. Report: the repo URL, the commits, what was verified, and what is left.
