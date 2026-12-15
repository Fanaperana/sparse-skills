# UI checklist (run before "done")

Take screenshots at 1280×800 in light and dark (deviceScaleFactor 1 for your own checks, 2 for the
user). Then look at each one and check every line. Fix any failure, then take the screenshots again.

## Layout kept
- [ ] The app's layout is the same as before the restyle (or as the product needs, for a new app). No
      sidebar, table, side preview or dashboard was added only because the references have one.

## Look
- [ ] Body text is 13px Inter and titles are Space Mono bold. No 16px body text, no default shadcn greys.
- [ ] Rows and inputs are h-8, list items and small buttons h-7, pills h-5, headers h-12.
- [ ] Only one `primary` (signal) button is visible. Other colour only marks status, a group or AI.
- [ ] Every status shows a soft pill with an icon. No bare coloured text where a pill belongs.
- [ ] Icons are Lucide only, sized 3/3.5/4 (8 for empty states), and aligned with the text.
- [ ] Hairline borders only. No heavy shadows except on floating layers.
- [ ] No native OS date pickers, select lists or checkboxes (use themed ones).
- [ ] Dark mode is readable: text contrast is at least 4.5:1 and no tint glows.

## Layout
- [ ] Nothing overlaps or is cut off, and no row wraps to two lines at 1280 and at 1024 wide.
- [ ] Long text truncates with a `title`. Numbers use `tabular-nums`.
- [ ] Panels, popups and tabs keep their size while data loads or changes.
- [ ] With a side panel open, the main surface keeps 440px or more.
- [ ] Empty, loading and error states exist: an empty state, "Loading…" in the same box, or a toast.

## Behaviour
- [ ] Ctrl/⌘K opens the palette. Esc closes the top layer. Focus rings are visible.
- [ ] If the app uses the list patterns: J/K and `/` work, clicking a row previews it, hovering a name
      shows a card.
- [ ] Error toasts stay until dismissed and say what to do next. Success toasts disappear.
- [ ] One broken screen shows an error view with a way back, not a blank window.
- [ ] The browser console shows no errors or framework warnings.

## Words
- [ ] Sentence case, plain words, buttons named by their action, "…" on labels that open a dialog.
- [ ] Dates read like "14 Mar 2031", and relative times like "3 min ago".
