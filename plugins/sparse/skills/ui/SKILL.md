---
name: ui
description: Build or restyle a UI in the SparseCore look (dense, compact, Notion-like, warm neutrals, strong status colours, Inter + Space Mono, Lucide icons, light and dark). Use for any new app screen, desktop (Tauri) or web UI, dashboard, table, settings page, editor shell, or when the user asks for "our style", "the SparseCore/Runbook look", "the Dossier look", "dense Notion-like UI", or to make a UI match it. Ships the exact tokens and components as copy-in files.
---

# SparseCore UI

The look is the product's voice: **dense, calm, exact**. It looks like a well-kept Notion workspace
with Linear's precision: small type, hairline borders, warm paper neutrals, and colour used only
to say something (status, type, the one primary action). It must never look generic, glossy or
"AI made", and never too big, too bright or too rounded.

Reference screenshots (open them before building; your output should be hard to tell apart):
`assets/ref.png` (table + side preview with properties), `assets/ref-page.png` (Notion-like page editor
with a `[[` link combobox), `assets/ref-dark.png` (the same page, dark), `assets/ref-hover.png` (hover card),
`assets/ref-ask.png` (AI chat). `assets/demo-light.png` and `assets/demo-dark.png` (and `assets/demo-datepicker.png`, the DatePicker open) show what the files in
`references/code/` give with no other styling: your first screen should look like them.

## Do this, in order

1. **Copy the code, do not re-create it.** Copy every file in `references/code/` into the app
   (`src/index.css`, `src/components/ui.tsx`, `src/components/data-table.tsx`, `src/components/calendar.tsx`,
   `src/components/shell.tsx`, `src/components/error-boundary.tsx`, `src/lib/{utils,theme,toast}.tsx?`).
   Fix import paths only. These files are the source of truth for every class below.
   `references/example/App.tsx` + `index.html` is a complete, type-checked screen (sidebar, table,
   side preview, stat tiles, properties, palette) built only from them: start from it.
2. **Install the stack** (pnpm only): see `references/setup.md`. React 19, Tailwind 4 with
   `@tailwindcss/vite`, `radix-ui`, `cmdk`, `lucide-react`, `class-variance-authority`, `clsx`,
   `tailwind-merge`, `tw-animate-css`, `@fontsource-variable/inter`, `@fontsource/space-mono`.
3. **Build the shell first**: 248 px sidebar + `PageFrame` (h-12 header) + Ctrl/⌘K palette + toasts
   + theme toggle. Show one real screen with real-looking data in light AND dark before widening.
4. **Build screens from the primitives** (`Button`, `Input`, `Select`, `Checkbox`, `DatePicker`/`DateField`/`Calendar`, `Pill`, `TagPill`, `Prop`,
   `SectionLabel`, `Empty`, `Dialog`, `Field`, `Kbd`, `Switch`, `Tip`, `DataTable`, `PeekPanel`,
   `HoverPreview`, `Stat`). Never hand-roll a second button or input style.
5. **Check against `references/checklist.md`** with a screenshot at 1280×800 in both themes
   before you call a screen done.

## The rules that make the look

Full detail and rationale: `references/style.md`. The short version:

**Type.** Root 14px. Inter Variable for UI with `font-feature-settings: "cv11","ss01"`. Space Mono
(400/700) for headings (`font-heading`), IDs, numbers in tiles, and code. Sizes are fixed steps, written
as arbitrary values: 22px hero title, 18-20px section hero / stat value, 15-16px dialog/panel title,
14px page title (Space Mono bold), 13px body/rows/buttons/inputs, 12.5px secondary text and cards,
12px table headers, tooltips and pills, 11.5px section labels, counts and hints, 11px sub-labels,
10.5px kbd. Use `tabular-nums` on every number that can change.

**Size.** Rows, inputs and default buttons `h-8`; sidebar items and small buttons `h-7`; icon buttons
`size-7`/`size-6`; pills `h-5`; section labels `h-6`; page headers and the workspace header `h-12`;
the side preview's toolbar `h-9`. Page padding `px-6`. Gaps 1-3 (4-12px). Icons `size-4` in nav and
buttons, `size-3.5` in headers, rows and dense controls, `size-3` in pills, `size-8 strokeWidth={1.5}` for empty states.

**Shape.** Radius 4/6/8/12px (`rounded`, `rounded-md` for controls, `rounded-lg` cards/menus,
`rounded-xl` dialogs/palette). Hairline `border-border` everywhere. Shadows only `shadow-xs` on controls and
`shadow-lg/xl` on floating layers. Thin scrollbars.

**Colour.** All colour is oklch CSS variables in `index.css`; use the Tailwind names, never raw hex.
Surfaces are warm neutrals (hue 60-85): `background`, `card`, `sidebar`, `muted`, `hover`
(5.5% foreground overlay). Text: `foreground`, `muted-foreground`, `faint` (labels, counts, placeholders).
`signal` (orange, hue ~37-42) is the brand: the primary button, the selected row (`bg-signal-soft`), focus
ring, switches, selection, the logo square. Status hues, each with a `-soft` tint: `green` ok/valid,
`amber` warning/soon, `red` error/expired/destructive, `blue` info/identity, `purple` AI, `teal`,
`pink`, `gray`. Soft pill = `bg-<hue>-soft text-<hue>`. One primary button per view.

**Patterns.** Notion-like CSS-grid tables (sticky sortable headers with an icon per column, h-8 rows,
collapsible groups with counts, J/K/X/`/`/Esc keys and a key hint footer) → click opens a resizable
**side preview** (`PeekPanel`), hover opens a **320px hover card**. Notion page properties are `Prop`
rows (icon + label 128px, value). Tags are hash-coloured `TagPill`s with a faint `#`. Every list has an
`Empty` state with an icon, a title and one helpful sentence. Errors go in a toast that stays until
dismissed; success toasts vanish after 3.5s. Every screen has an `ErrorBoundary` with a way home.

**Motion.** `tw-animate-css` only: `animate-in fade-in` (+`zoom-in-95` for floating, `slide-in-from-right-4`
for the side panel). Fast, no bounce; `prefers-reduced-motion` turns it off.

**Words.** Plain, short, sentence case, no exclamation marks, no "Oops". Buttons say the action
("Add files", "Lock now"). Empty states say what to do next. Dates are "14 Mar 2031"; relative times
"3 min ago", "in 40 d". Use `…` for "opens a dialog" labels.

## Layout stability (the user notices)

- A popup, tab, card or panel must not change size or jump when its data loads or changes. Reserve the
  space (fixed widths, `min-h`, skeleton text "Loading…" in the same box).
- Nothing may overlap, wrap onto a second line in a row, or be cut off at 1280×800 and at 1024 wide.
  Truncate with `truncate` + `title`, never wrap a table cell.
- The side preview leaves at least 440px for the list; columns marked `wide` hide while it is open.

## Do not

- Use native OS popups for choices: no `<input type="date">`, no bare `<select>`, no `<input type="checkbox">`.
  Use `DatePicker` (shadcn Calendar on react-day-picker), `Select` (Radix, same props as a native select:
  `value`, `onChange(e)`, `<option>` children) and `Checkbox` (Radix, `checked` may be `'indeterminate'`).
  They follow the theme, can be driven by UI tests, and look the same on every OS.

- Use shadcn defaults (zinc greys, 10px radius, 14-16px body, big padding), gradients, glass, glow,
  emoji as icons, coloured backgrounds on whole sections, or more than one accent per element.
- Use a second icon set. Lucide only, stroke default, sized with `size-*`.
- Make it bigger "for readability". Density is the point; contrast is checked instead.
- Invent new tokens. If a new hue is truly needed, add it to both `:root` and `.dark` with a `-soft`
  pair, at chroma 0.09-0.22 and soft 15-28%, and check text contrast (≥ 4.5:1 for body text).
