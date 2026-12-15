---
name: ui
description: Give a UI the SparseCore look and feel (dense, calm, exact; warm neutrals, colour only for meaning, Inter + Space Mono, Lucide, light and dark) while the app keeps its own layout. Use for a new screen or to restyle an existing app of any kind (canvas, editor, list, dashboard, tool window), in any framework, or when the user asks for "our style", "the SparseCore/Runbook look", "the Dossier look", "dense Notion-like UI", or to make a UI match it. Ships the tokens, component specs and copy-in React files; layout patterns (sidebar, table, side preview) are optional and only for apps that need them.
---

# SparseCore UI

This skill gives a **look and feel**, not a layout. The look is the product's voice: **dense, calm,
exact**. It reads like a well-kept Notion workspace with Linear's precision: small type, hairline borders,
warm paper neutrals, and colour only where it says something. It must never look generic, glossy or
"AI made", and never too big, too bright or too rounded.

The skill has three layers. They do not have the same force:

| Layer | Force | What it is |
| --- | --- | --- |
| 1. Philosophy | Always | The six principles below. They decide every choice the rules do not cover. |
| 2. Tokens and primitives | Always | Colours, type scale, sizes, radius, motion, words, and how a button, input, pill, dialog, menu, tooltip and toast look. |
| 3. Patterns | Only when the app needs one | Sidebar shell, data table, side preview, hover card, stat tiles. Each says when it fits. |

**The app's layout belongs to the app.** A canvas stays a canvas, an editor stays an editor, a one-window
tool stays one window. Never add a sidebar, a table, a side preview or a dashboard because the reference
screenshots have one. Restyle what exists; add a pattern only when the product needs that structure anyway.

## Philosophy

1. **Density with calm.** A lot fits on one screen, with no noise. Small type, tight rows, hairlines
   instead of boxes, whitespace only where it groups things.
2. **Colour carries meaning.** Neutrals do the layout. A hue appears only for status, a type or group,
   AI, or the single primary action. When everything is coloured, nothing stands out.
3. **Show it, do not tell it.** Previews, thumbnails, hover cards and status pills come before paragraphs.
   An empty state shows an icon and the next step.
4. **Keyboard first, mouse friendly.** Ctrl/⌘K for commands, Esc to close, the app's own shortcuts shown
   as `Kbd` hints where they are used.
5. **Stable and exact.** Nothing jumps, wraps or overlaps. Numbers are tabular. Dates are unambiguous.
6. **Local, quiet, trustworthy.** No marketing tone inside the app. Errors say what happened and what to do.

## Do this, in order

1. **Read the app first.** Name its layout (canvas, editor, list, wizard, single window, …), its main
   surfaces and its existing component files. Write one line: "Layout kept: …". This line is the contract;
   the rest of the work restyles inside it. For a new app, choose the layout from what the product does,
   not from the reference screenshots.
2. **Port the tokens.** `references/code/index.css` is plain CSS variables plus Tailwind 4 `@theme` names,
   so it works in any framework. Copy it, or merge its `:root` and `.dark` blocks into the app's stylesheet
   and map the app's old variables onto the new ones (keep old names as aliases until no file uses them).
   Add the fonts (`@fontsource-variable/inter`, `@fontsource/space-mono`) and a light/dark/system theme
   switch where the app keeps its settings or toolbar.
3. **Restyle the primitives.** Make the app's own buttons, inputs, menus, dialogs, tooltips, toasts and
   popovers match the specs in `references/style.md`. One button style, one input style: replace hand-rolled
   copies with the shared one. In a React app, copy the files in `references/code/` and fix imports only
   (stack: `references/setup.md`). In Svelte, Vue or other frameworks, port the class strings from
   `references/code/ui.tsx`; do not re-invent values.
4. **Restyle the surfaces** in place: panels, toolbars, headers, lists, canvas chrome. Keep their position
   and purpose. Apply the type scale, sizes and colour rules below.
5. **Patterns only when they fit.** Check the "Use when" line of each pattern. If the app does not have
   that need, skip it.
6. **Check** with `references/checklist.md`: screenshots at 1280×800 in light and dark, before "done".

Reference screenshots show the **look** (type, colour, density, pills, hover card), not a layout to copy:
`assets/ref.png` (a list app), `assets/ref-page.png` (page editor with a `[[` link combobox),
`assets/ref-dark.png` (the same page, dark), `assets/ref-hover.png` (hover card), `assets/ref-ask.png`
(AI chat). `assets/demo-light.png`, `assets/demo-dark.png` and `assets/demo-datepicker.png` show what the
React files give with no other styling.

## The rules that make the look

Full detail and rationale: `references/style.md`. The short version:

**Type.** Root 14px. Inter Variable for UI with `font-feature-settings: "cv11","ss01"`. Space Mono
(400/700) for headings (`font-heading`), IDs, numbers in tiles, and code. Sizes are fixed steps:
22px hero title, 18-20px section hero / stat value, 15-16px dialog/panel title, 14px page title (Space
Mono bold), 13px body/rows/buttons/inputs, 12.5px secondary text and cards, 12px table headers, tooltips
and pills, 11.5px section labels, counts and hints, 11px sub-labels, 10.5px kbd. Use `tabular-nums` on
every number that can change.

**Size.** Rows, inputs and default buttons `h-8`; list items and small buttons `h-7`; icon buttons
`size-7`/`size-6`; pills `h-5`; section labels `h-6`; page and panel headers `h-12`; panel toolbars `h-9`.
Gaps 1-3 (4-12px). Icons `size-4` in nav and buttons, `size-3.5` in headers, rows and dense controls,
`size-3` in pills, `size-8 strokeWidth={1.5}` for empty states.

**Shape.** Radius 4/6/8/12px (`rounded`, `rounded-md` for controls, `rounded-lg` cards/menus,
`rounded-xl` dialogs/palette). Hairline `border-border` everywhere. Shadows only `shadow-xs` on controls and
`shadow-lg/xl` on floating layers. Thin scrollbars.

**Colour.** All colour is oklch CSS variables; use the token names, never raw hex. Surfaces are warm
neutrals (hue 60-85): `background`, `card`, `sidebar` (any side or tool panel), `muted`, `hover` (5.5%
foreground overlay). Text: `foreground`, `muted-foreground`, `faint`. `signal` (orange, hue ~37-42) is the
brand: the primary button, the selection (`bg-signal-soft`), focus ring, switches, the logo square. Status
hues, each with a `-soft` tint: `green` ok, `amber` warning, `red` error/destructive, `blue` info/links,
`purple` AI, `teal`, `pink`, `gray`. Soft pill = `bg-<hue>-soft text-<hue>`. One primary button per view.
User content (canvas cards, user-chosen colours) may use the status hues as its palette, at the same
chroma, never neon.

**Motion.** `tw-animate-css` only: `animate-in fade-in` (+`zoom-in-95` for floating layers,
`slide-in-from-right-4` for side panels). Fast, no bounce; `prefers-reduced-motion` turns it off.

**Words.** Plain, short, sentence case, no exclamation marks, no "Oops". Buttons say the action
("Add files", "Lock now"). Empty states say what to do next. Dates are "14 Mar 2031"; relative times
"3 min ago", "in 40 d". Use `…` for labels that open a dialog.

**States.** Every list or panel that can be empty has an `Empty` state (icon, title, one helpful
sentence). Loading keeps the box size and says "Loading…". Errors go in a toast that stays until dismissed;
success toasts vanish after 3.5s. A broken screen shows an error view with a way back, not a blank window.

## Patterns (optional)

Use a pattern only when its "Use when" is true for this app. Specs: `references/style.md`.

| Pattern | Use when | Not for |
| --- | --- | --- |
| Sidebar shell (248px, workspace header, nav, sections) | The app has several top-level views or collections to switch between | Single-surface apps (canvas, editor, tool window), or apps that already navigate another way |
| `PageFrame` header (h-12, title + actions) | A screen needs a title and page actions | Full-bleed surfaces such as a canvas; use a floating toolbar instead |
| `DataTable` (grid table, sticky header, groups, J/K/X keys) | The main content is many records with fields | Free-form or spatial content |
| `PeekPanel` side preview | Records must be inspected without leaving the list | Apps whose detail view is already inline or in place |
| Hover card (320px) | Names of records appear in text or lists and a glance helps | Everything else |
| `Stat` tiles / dashboard home | The user's first question is "how much / how many" | Tools that open straight into work |
| Command palette (Ctrl/⌘K) | Almost every app; it costs no layout space | — |

## Layout stability (the user notices)

- A popup, tab, card or panel must not change size or jump when its data loads or changes. Reserve the
  space (fixed widths, `min-h`, "Loading…" in the same box).
- Nothing may overlap, wrap onto a second line in a row, or be cut off at 1280×800 and at 1024 wide.
  Truncate with `truncate` + `title`, never wrap a row.
- A side panel leaves the main surface at least 440px.

## Do not

- Change the app's layout to match the references: no added sidebar, table, side preview or dashboard
  unless a pattern's "Use when" is true and the user agrees.
- Use native OS popups for choices: no `<input type="date">`, no bare `<select>`, no `<input type="checkbox">`.
  Use a themed date picker, select and checkbox (in React: `DatePicker`, `Select`, `Checkbox` from
  `references/code/`). They follow the theme, can be driven by UI tests, and look the same on every OS.
- Use shadcn defaults (zinc greys, 10px radius, 14-16px body, big padding), gradients, glass, glow,
  emoji as icons, coloured backgrounds on whole sections, or more than one accent per element.
- Use a second icon set. Lucide only, stroke default, sized with `size-*`.
- Make it bigger "for readability". Density is the point; contrast is checked instead.
- Invent new tokens. If a new hue is truly needed, add it to both `:root` and `.dark` with a `-soft`
  pair, at chroma 0.09-0.22 and soft 15-28%, and check text contrast (≥ 4.5:1 for body text).
