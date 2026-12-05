# Playbook: audit ("did you test everything?", "prove it")

1. **Test plan.** Write `docs/TEST-PLAN.md`: areas (A, B, C, …) and numbered IDs covering every screen, button,
   field, key, and edge case (empty input, huge input, unicode, bad dates, duplicates, a locked state,
   offline AI, a crash mid-operation, permissions). See `ui-test/references/test-plan-template.md`.
2. **Run it as the user** with the `ui-test` skill. Split the areas between sequential sub-agents that share
   one running app (each gets the same brief file). Results go in `docs/test-runs/<area>.md` as
   `ID | pass/fixed/fail/n-t | note`.
3. **Fix** each failure (bug-fix playbook, smaller) and mark it `fixed`. Mark anything that could not be
   driven (native dialogs, print) `n/t`, with the command that was called instead.
4. **Formal checks** for critical rules (the `formal` skill): a written spec, proofs of the pure rules,
   model checking of the concurrency and crash safety, and property tests of the real code.
5. **Fresh-context review** of the diff by an agent that did not write it.
6. **Report**: a table of pass/fixed/fail/n-t per area, the bugs found with their fixes, what is not
   covered and why. Never round "mostly passes" up to "passes".
