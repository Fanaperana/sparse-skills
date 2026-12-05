# Playbook: bug fix

1. **Reproduce** the way the user saw it (the real window through MCP, the same data). Record the steps.
   If it does not reproduce, say so and say what you tried.
2. **Write a failing test** at the lowest layer that shows the bug (a core unit test, a property test,
   or a model-checker trace for concurrency).
3. **Find the cause.** Read the code path, and do not guess. State it in one sentence.
4. **Fix the cause** with the smallest correct change. Then search for the same pattern elsewhere
   (the "class" of the bug) and fix those too.
5. **Verify**: the test passes, the gate is green, and the original steps in the real window now work.
6. **Prevent**: if it can recur, add a lint, a test or a `CLAUDE.md` line.
7. Commit with the cause in the message body. In the report give the cause, the fix, the proof and anything related that is still open.
