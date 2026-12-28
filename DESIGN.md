# Design system — teacher platforms (Edukova demos)

One system, three subjects. The system is shared; the structure is not.
Every page of every demo must be auditable against this file.

## 1. Principle

Whitespace leads. Type carries the hierarchy. One accent colour, neutrals for everything
else. Borders only where they separate content (hairlines), never to decorate. No shadows,
no gradients, no rounded panels. If a rule in this file can be removed and the page still
reads, remove it.

## 2. Grid

12 columns, one container. `.wrap` = max 1320px, gutter `--s-5` (48px) desktop, `--s-2`
(16px) at 390. `.grid` = `repeat(12, minmax(0,1fr))`, gap `--s-3` (24px). Children take a
span (`.c-3` … `.c-12`); nothing is placed by margin.

- Desktop: hero copy 7 / portrait 5 · section head 6 / aside 6 · curriculum label 2 / table 10
- ≤900px: the grid collapses to one column and every span resets. Layout is then decided by
  section order, not by squeezing columns.
- Content never sits wider than 8 of 12 columns. Full-bleed is reserved for a dark band and
  for hairline rules.

## 3. Type

One family: **Inter** (400 / 500 / 600), `font-feature-settings:'tnum' 1,'cv11' 1`.
No second face, no italics for emphasis, no letter-spaced lowercase. Hierarchy is size and
space only. Base 16px.

| token | rem | px | use |
|---|---|---|---|
| `--t-12` | .75 | 12 | micro label, legend, meta |
| `--t-14` | .875 | 14 | caption, table cell, small body |
| `--t-16` | 1 | 16 | body |
| `--t-18` | 1.125 | 18 | lead, list title |
| `--t-22` | 1.375 | 22 | h3, panel title |
| `--t-28` | 1.75 | 28 | h2 mobile, stat number |
| `--t-36` | 2.25 | 36 | h2 |
| `--t-48` | 3 | 48 | display small screens |
| `--t-72` | 4.5 | 72 | display desktop |

Hero display: `clamp(--t-48, 6.4vw, --t-72)`, weight 600, tracking −0.045em, line-height .98.
h2: `--t-36`, weight 600, tracking −0.03em, line-height 1.06.
h3: `--t-22`, weight 600, tracking −0.02em, line-height 1.2.
Body: `--t-16`, line-height 1.65, colour `--ink-2`. Lead: `--t-18`, line-height 1.55.
Micro label: `--t-12`, weight 500, tracking .08em, uppercase, `--ink-3`.
Measure: 58ch body, 40ch lead. Never centre body copy.

## 4. Space

Base unit **8px**. Every gap, padding and margin is a token:

`--s-1` 8 · `--s-2` 16 · `--s-3` 24 · `--s-4` 32 · `--s-5` 48 · `--s-6` 64 · `--s-7` 96 · `--s-8` 128 · `--s-9` 160

Section padding-block: `--s-9` desktop, `--s-7` ≤900px, `--s-6` ≤560px. A dark band gets
`--s-9` too. Head → content `--s-6`. Row padding `--s-3` block. Paragraph gap `--s-2`.
No element sets a pixel value that is not a multiple of 8.

## 5. Colour

One accent, one neutral ramp, two darks. Nothing else.

| role | token | value | notes |
|---|---|---|---|
| page | `--canvas` | `#FFFFFF` | the page is white; whitespace is the surface |
| ink | `--ink` | `#101413` | headings, body on white |
| ink-2 | `--ink-2` | `#4B5451` | body copy (AA 7.9:1) |
| ink-3 | `--ink-3` | `#78807D` | meta, micro labels (AA 4.6:1) |
| line | `--line` | `#E6E8E6` | hairline, 1px, the only border in the system |
| line-2 | `--line-2` | `#D3D7D4` | hover hairline |
| accent | `--accent` | `#0F5C4A` | the one accent (AA 7.2:1 on white) |
| accent-ink | `--accent-ink` | `#0B4638` | accent hover |
| band | `--band` | `#0D1211` | dark band (hero strip, footer) |
| on-band | `--on-band` | `#F2F4F2` | text on band |
| on-band-2 | `--on-band-2` | `#9BA5A1` | secondary on band (AA 5.1:1) |

Accent is allowed on: one filled button per view, the selected table cell, a 2px rule that
marks a measured value, the focus ring, and one emphasised word in the display line. It is
not allowed as a background for a large area, as a border colour, or as text on a band.

## 6. Components

Defined once in `assets/ds.css`. A page may not invent a card, a heading style or a button.

- **`.hdr`** — 64px, hairline bottom, wordmark (name + one line of meta), inline nav, one
  filled accent button.
- **`.sec`** — block padding `--s-9`, `.wrap`, `.grid`. Optional `.sec-head` (micro + h2 +
  one-line sub, `--s-6` below).
- **`.ptable` / `.prow` / `.tile`** — the curriculum matrix. Cells are open space divided by
  1px hairlines: each row has a hairline top, each cell a hairline left. No fill, no radius,
  no shadow. A cell holds a symbol (`--t-36`, weight 600, tracking −0.03em) and a name
  (`--t-14`, `--ink-2`) at the bottom. Selected cell = accent fill, white type. Empty cells
  stay empty: the gaps are the periodic table.
- **`.detail`** — hairline top, no box. Symbol `--t-36`, title `--t-22`, meta `--t-12`,
  actions right. Chain = 4 columns split by hairlines.
- **`.rail`** — numbered list of 5: index `--t-12` `--ink-3`, title `--t-18`, body `--t-14`,
  separated by hairline top only.
- **`.btn`** — 44px, radius 6px, `--t-14`/500, `padding-inline --s-3`. `.btn-accent` (fill,
  white text), `.btn-line` (1px `--line`, ink text). One accent button per view.
- **`.band`** — `--band` background, `--on-band` text, `--s-9` block padding.
- **`.stat`** — number `--t-28`, label `--t-12` `--ink-3`, hairline top, no border elsewhere.

Radius exists only on controls (6px). Surfaces, panels and cells are square.

## 7. Motion

Restrained: motion confirms a change, it never performs.

- `--m-fast` 160ms (hover, colour), `--m-base` 320ms (content swap), `--ease`
  `cubic-bezier(.2,.7,.2,1)`.
- Hover = colour change only. No lift, no scale, no shadow.
- Selecting a cell cross-fades the detail block, 320ms. Nothing else animates.
- No scroll reveals, no entrance animations, no parallax, no looping anything.
- `@media (prefers-reduced-motion: reduce)` — every transition off.

## 8. Accessibility

Focus ring 2px `--accent`, offset 2px, on every interactive element. Targets ≥ 44px.
Selected cell exposes `aria-selected`. Contrast: body ≥ 4.5:1, large type ≥ 3:1, hairlines
are decoration and never carry meaning alone. Selected state is colour **and** fill, never
colour alone.
