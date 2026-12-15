# SparseCore style, in full

`code/index.css` holds the values. This file says what each one is for, so new screens use them the same way.

The philosophy, tokens, typography and primitives apply to every app. The parts marked **Pattern** are
optional: use them only when the app needs that structure (see "Patterns" in `SKILL.md`). The app keeps its
own layout.

## Design philosophy

1. **Density with calm.** A lot of information fits on one screen, with no noise. Small type, tight rows,
   hairlines instead of boxes, and whitespace only where it groups things.
2. **Colour carries meaning.** Neutrals do the layout. A hue appears only to signal status, a type or
   group, AI, or the single primary action. When everything is coloured, nothing stands out.
3. **Show it, do not tell it.** Previews, thumbnails, hover cards and status pills come before paragraphs.
   An empty state shows an icon and the next step.
4. **Keyboard first, mouse friendly.** Ctrl/⌘K for everything, Esc to close, and in lists J/K to move and `/`
   to filter. Hints are shown as `Kbd` where the keys work.
5. **Stable and exact.** Nothing jumps, wraps or overlaps. Numbers are tabular. Dates are unambiguous.
6. **Local, quiet, trustworthy.** No marketing tone inside the app. Errors say what happened and what to do.

## Colour tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | oklch(0.992 0.003 85) | oklch(0.175 0.006 60) | page |
| `card` / `popover` | white | 0.2 / 0.215 | cards, menus, dialogs, inputs |
| `sidebar` | 0.974 0.005 85 | 0.195 | side panels, tool panels, sidebars |
| `muted` / `code` | 0.965 0.006 85 | 0.225 / 0.215 | wells, code, previews |
| `accent` | 0.95 | 0.25 | pressed `subtle` buttons |
| `hover` | foreground at 5.5% | white at 6% | every hover and active nav row |
| `foreground` / `primary` | 0.2 0.008 60 | 0.93 0.006 85 | text, tooltips (inverted) |
| `muted-foreground` | 0.47 | 0.72 | secondary text, nav |
| `faint` | 0.56 | 0.62 | labels, counts, placeholders, hints |
| `border` / `input` | 0.915 / 0.89 | white 9% / 14% | hairlines / field borders |
| `signal` | 0.53 0.2 37 | 0.72 0.19 42 | brand orange: primary, selection, focus |
| `ring` | 0.63 0.2 37 | 0.72 0.17 42 | focus outline 2px, offset 1px |

Status colours: text colour, then `-soft` background.

| Hue | Means | Light text / soft | Dark text / soft |
| --- | --- | --- | --- |
| green 150 | ok, valid, done, added | 0.46 0.15 / 0.68 0.19 @20% | 0.8 0.18 / @20% |
| amber 65-80 | soon, warning, paused, starred, search highlight | 0.47 0.12 / 0.78 0.17 @28% | 0.84 0.16 / @20% |
| red 25-27 | error, expired, delete | 0.5 0.21 / 0.62 0.23 @16% | 0.74 0.19 / @22% |
| blue 250-258 | info, identity, links | 0.47 0.2 / @17% | 0.77 0.15 / @23% |
| purple 300 | AI, smart features | 0.46 0.22 / @17% | 0.78 0.17 / @23% |
| teal 190-195 | finance, secondary group | 0.44 0.09 / @22% | 0.82 0.12 / @21% |
| pink 350 | property, tertiary group | 0.5 0.2 / @17% | 0.8 0.15 / @22% |
| gray | neutral pill | muted-foreground on 0.5 0.01 @11% | on white @9% |

Light text colours are dark (L ≈ 0.44-0.5) for contrast on the soft tint. Dark mode flips to light text
(L ≈ 0.74-0.84). Groups of things (types, projects, tags) get a stable hue: a fixed map for known groups,
and `tagTone(name)` (a hash) for user-made tags.

## Typography

| Role | Font | Size / weight | Class |
| --- | --- | --- | --- |
| Hero title (home, lock screen) | Space Mono | 22px bold | `font-heading text-[22px] font-bold` |
| Stat value | Space Mono | 20px bold tabular | `font-heading text-[20px] font-bold tabular-nums leading-none` |
| Panel / detail title | Space Mono | 15-16px bold | `font-heading text-[16px] font-bold` |
| Page title / dialog title / panel title / workspace | Space Mono | 14px (13px in a narrow panel) bold | `font-heading text-[14px] font-bold` |
| Body, rows, nav, buttons, inputs | Inter | 13px | `text-[13px]` |
| Cards, descriptions | Inter | 12.5px | `text-[12.5px]` |
| Table headers, pills, tooltips, field labels | Inter | 12px (medium for labels/pills) | `text-[12px]` |
| Section labels, counts, hints | Inter | 11.5px medium, `text-faint` | `text-[11.5px]` |
| IDs, numbers, codes, country codes | Space Mono | 10-11.5px | `font-mono text-[11.5px]` |
| Kbd | Inter | 10.5px medium | `Kbd` |

Inter features `cv11` (single-storey a) and `ss01` (open digits) are on globally. Line height default,
`leading-relaxed` only for long text and textareas, `leading-none` in pills, `leading-tight` for two-line labels.

## Components (all in `code/`)

- **Button** `variant`: `primary` (signal, one per view), `default` (bordered card), `ghost` (toolbar,
  icons), `subtle`, `danger` (red text, red-soft hover). `size`: `sm` h-7 (default), `md` h-8, `icon` 28px,
  `icon-sm` 24px. Icons go inside as children, 16px (14px in icon-sm).
- **Input / Select / Textarea**: h-8, 13px, card background, `border-input`, focus = ring border plus 2px ring/25.
  `Select` opens a popover list (h-8 items, check icon in signal on the chosen one), never the OS list.
- **Checkbox**: 16px, radius 4px, `border-input`; checked or partial = signal fill with a white check or minus.
- **DatePicker**: a popover with the shadcn `Calendar` (32px days, Space Mono month title, today ringed in
  signal, picked day filled signal, Monday first) and a footer with Today, Tomorrow and Clear. Dates show as
  "14 Mar 2031" in the trigger.
- **Pill**: h-5, 12px medium, `rounded` (4px), soft tint, optional 12px icon (`spin` for loaders).
- **TagPill**: Pill with a faint `#`, hash colour, optional remove ×, click = filter by tag.
- **Prop**: Notion property row: 14px icon + label (128px, muted), then value chips. min-h-8.
- **SectionLabel**: h-6 11.5px faint label with optional right-side action.
- **Empty**: 32px faint icon (stroke 1.5), 14px medium title, 13px muted text, py-16.
- **Dialog**: top 12%, width 480 (set per use), `rounded-xl`, p-4, 14px Space Mono title, 12.5px description, ghost close button.
- **Field**: 12px label above, 11.5px faint hint below.
- **Switch**: 32×18 track, signal when on.
- **Tip**: 350ms delay, inverted (primary bg), 12px.
- **DataTable / PeekPanel** (Pattern): see SKILL.md patterns. Selected row = `bg-signal-soft`. Rows have `border-border/70`.
- **Toasts**: bottom-right, 420px, popover card, green check or red alert icon. Errors stay.
- **Command palette**: 600px at top 14%, 44px input at 14px, 32px items, group headings 11.5px faint.
- **Hover card** (Pattern): 320px, a 144px preview strip on `muted`, then title, pills and a 64px/1fr fact grid.
- **Sidebar** (Pattern, only for apps with several top-level views): 248px `bg-sidebar`, h-12 workspace header with a 24px signal square logo, Search row with Kbd,
  h-7 nav items (active = `bg-hover font-medium text-foreground`), collapsible sections with a hover chevron,
  counts at the right in faint tabular 11.5px, and a footer row with actions and the theme toggle.
- **Status widget** (background work): small bordered card in a corner of the app's own chrome (the
  sidebar bottom if there is one), spinner or pulse
  icon in the hue of the phase, 12px two-line text.

## Example anatomy: a list app (Pattern)

This is one app's layout, shown for the list-app patterns. It is not a template for other apps. A canvas,
editor or single-window tool keeps its own layout and applies the tokens and primitives to it: floating
toolbars and panels use `popover`/`card` with a hairline border and `shadow-lg`, tool panels use `sidebar`,
and the main surface uses `background`.

```
┌ sidebar 248 ┬ header h-12: Title (Space Mono 14)          [filter] [ghost…] [Primary] ┐
│ workspace   ├──────────────────────────────────────────────┬──────────────────────────┤
│ search ⌘K   │ toolbar row (pills, view switch) h-9-10       │ side preview (380-…)     │
│ nav (h-7)   │ table: sticky header h-8, rows h-8, px-6      │ h-9 toolbar, then a      │
│ sections    │ groups: chevron + label + count               │ preview + Prop rows      │
│ status card │ key hints: J K move · X select · / · Esc      │                          │
│ footer      │                                               │                          │
└─────────────┴──────────────────────────────────────────────┴──────────────────────────┘
```

In that list app, home is a dashboard: hero title (22px), then a row of `Stat` tiles, then short lists (expiring, recent,
needs review) as tables or cards. Editors (pages, PDF) take the full width when needed, with their own back button.

## Dark mode

`.dark` on `<html>`, chosen as System/Light/Dark in Settings and toggled from the app's own chrome (sidebar
footer, toolbar or menu, wherever settings live), and saved in localStorage. Every screen is checked in both modes. Paper previews (PDF pages, images) keep a white page on a
`muted` backdrop in both modes.
