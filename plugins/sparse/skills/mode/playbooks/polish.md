# Playbook: polish

1. Screenshot every screen in light and dark at 1280×800 and 1024×768 (the real app, through MCP).
2. Check each against `ui/references/checklist.md`. Write a numbered defect list before fixing:
   overlaps, wraps, cut-offs, jumps, wrong sizes, colour misuse, missing empty or error states, and console errors.
3. Fix the top problems first: anything broken or unreadable, then layout jumps, then consistency, then nits.
4. Fix the shared primitive and not the one screen, so the fix spreads to every screen that uses it.
5. Take the screenshots again and compare them with the first set. Send the user before and after images of the main screens.
6. Put anything you deliberately left for later in the report under "left".
