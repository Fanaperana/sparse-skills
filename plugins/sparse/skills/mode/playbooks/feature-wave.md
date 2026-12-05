# Playbook: feature wave

The user sends a numbered list ("1. dark mode 2. preview in side panel 3. …"). Treat it as a contract.

1. Copy the list into a task list with one line per item, plus "user test", "README", "commit/push".
2. For each item, say in one line how it will work and the weak point. Flag a request only if it
   conflicts with another item or a rule (privacy, local-only). Otherwise go.
3. Order: core and data changes first (they unblock the UI), then UI, then the AI features.
4. For each item: core + tests → UI in the `ui` style → see it work in the real window → gate.
5. Commit in batches that each build and pass the gate. Batch by feature, not by file type.
6. Run the user test pass (`ui-test`) over the new features and the old ones they touch.
7. Update the README in the same commit as the feature: screenshots, commands, limits.
8. Report item by item: done / partial (why) / not done (why). No item may silently disappear.
