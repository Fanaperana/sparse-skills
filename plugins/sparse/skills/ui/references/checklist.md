# UI checklist (run before "done")

Take screenshots at 1280×800 in light and dark (deviceScaleFactor 1 for your own checks, 2 for the
user). Then look at each one and check every line. Fix any failure, then take the screenshots again.

## Look
- [ ] Body text is 13px Inter and titles are Space Mono bold. No 16px body text, no default shadcn greys.
- [ ] Rows and inputs are h-8, nav items h-7, pills h-5, headers h-12.
- [ ] Only one `primary` (signal) button is visible. Other colour only marks status, a group or AI.
- [ ] Every status shows a soft pill with an icon. No bare coloured text where a pill belongs.
- [ ] Icons are Lucide only, sized 3/3.5/4 (8 for empty states), and aligned with the text.
- [ ] Hairline borders only. No heavy shadows except on floating layers.
- [ ] No native OS date pickers, select lists or checkboxes (use `DatePicker`, `Select`, `Checkbox`).
- [ ] Dark mode is readable: text contrast is at least 4.5:1 and no tint glows.

## Layout
- [ ] Nothing overlaps or is cut off, and no row wraps to two lines at 1280 and at 1024 wide.
- [ ] Long text truncates with a `title`. Numbers use `tabular-nums`.
- [ ] Panels, popups and tabs keep their size while data loads or changes.
- [ ] With the side preview open, the list keeps 440px or more.
- [ ] Empty, loading and error states exist and use `Empty`, "Loading…" or a toast.

## Behaviour
- [ ] Ctrl/⌘K opens the palette. J/K, `/` and Esc work in lists. Focus rings are visible.
- [ ] Clicking a row previews it. Hovering a name shows a card. A click closes the card.
- [ ] Error toasts stay until dismissed and say what to do next. Success toasts disappear.
- [ ] One broken screen shows the ErrorBoundary, not a blank window.
- [ ] The browser console shows no errors or React key warnings.

## Words
- [ ] Sentence case, plain words, buttons named by their action, "…" on labels that open a dialog.
- [ ] Dates read like "14 Mar 2031", and relative times like "3 min ago".
