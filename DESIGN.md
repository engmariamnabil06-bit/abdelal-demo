# Design system — teacher platforms (Edukova demos)

One system, three subjects. The system is shared; the structure is not.
Every page of every demo must be auditable against this file.

## 1. Type

One family: **Inter** (400 / 500 / 600 / 700), `font-feature-settings:'tnum' 1,'cv11' 1`.
No second display face. Hierarchy comes from size, weight and tracking, never from a new font.
Base 16px. Scale is fixed — no ad-hoc sizes anywhere:

| token | rem | px | use |
|---|---|---|---|
| `--t-11` | .6875 | 11 | micro label, legend |
| `--t-13` | .8125 | 13 | caption, meta |
| `--t-15` | .9375 | 15 | body small, table cell |
| `--t-17` | 1.0625 | 17 | body |
| `--t-20` | 1.25 | 20 | lead, card title |
| `--t-25` | 1.5625 | 25 | h3 / section sub |
| `--t-32` | 2 | 32 | h2 / section head |
| `--t-44` | 2.75 | 44 | h1 small screens |
| `--t-60` | 3.75 | 60 | display |

Line height: display 1.04, h2 1.12, h3 1.25, body 1.6, caption 1.45.
Tracking: display −0.03em, h2 −0.02em, body 0, micro label +0.14em uppercase.
Measure: 62ch max for body copy, 46ch for lead paragraphs.

## 2. Space

One base unit: **4px**. Every gap, padding and margin is a multiple of it, through tokens only:

`--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 · `--s-10` 128

Rhythm: section padding-block `--s-9` desktop / `--s-8` tablet / `--s-7` mobile.
Gutter: `--s-5` desktop / `--s-4` mobile. Container max-width 1160px.
Inside a section: head → content `--s-6`. Card padding `--s-5`. Stack gap `--s-4` / `--s-3` tight.

## 3. Colour

One primary, one accent, a neutral ramp, and semantic roles. The accent is used on at most
one element per screen. Nothing else gets a colour of its own.

| role | token | value | on |
|---|---|---|---|
| ink | `--ink` | `#0B1512` | text on light |
| ink-2 | `--ink-2` | `#3D4B47` | secondary text on light (AA 8.1:1 on `--surface`) |
| ink-3 | `--ink-3` | `#5E6B67` | captions (AA 5.6:1 on `--surface`) |
| surface | `--surface` | `#FFFFFF` | cards |
| canvas | `--canvas` | `#F6F7F4` | page |
| line | `--line` | `#E2E6E1` | hairlines |
| primary | `--primary` | `#0E5A4A` | buttons, links (AA 7.4:1 on white) |
| primary-ink | `--primary-ink` | `#0A4034` | hover |
| accent | `--accent` | `#C4761A` | one highlight per screen (AA 4.6:1 on white) |
| on-dark | `--on-dark` | `#F3F6F3` | text on `--deep` |
| on-dark-2 | `--on-dark-2` | `#A9B6B1` | secondary text on `--deep` (AA 5.2:1) |
| deep | `--deep` | `#0B2B25` | dark panels |

Contrast rules: body text ≥ 4.5:1 on its own background; large text ≥ 3:1; never text on an
image; never a coloured background with body text unless the pair is listed above.
Grade/group coding uses one neutral outline plus a 3px bar in a single hue from
`--primary`, `--accent`, or `--ink` only — never three unrelated hues.

## 4. Components

Defined once in `assets/ds.css`, reused everywhere. A page may not invent a card, a heading
style or a button.

- **`.hdr`** — 64px, hairline bottom, wordmark + inline nav + one primary button.
- **`.sec`** — section wrapper: `--s-9` block padding, `.wrap` container, optional `.sec-head`.
- **`.sec-head`** — micro label + h2 + one-line sub, max 60ch, `--s-6` below.
- **`.card`** — surface, 1px `--line`, radius 14, `--s-5` padding, no shadow at rest.
- **`.tile`** — element tile: symbol (700, `--t-20`), name (`--t-13`), grade bar; selected state
  inverts to `--deep`.
- **`.btn`** — 44px tall, radius 10, `--t-15`/600; `.btn-primary` (primary fill), `.btn-ghost`
  (1px line, ink text). One primary button per view.
- **`.badge`** — `--t-11` uppercase, 1px line, radius 6.
- **`.row`** — list row: leading index, title + meta, trailing action; hairline separators.
- **`.stat`** — number `--t-32`, label `--t-13`, hairline left rule.

## 5. Motion

Purpose only: confirm an action, or reveal content in reading order. Nothing loops.

- Duration: `--m-fast` 160ms, `--m-base` 320ms, `--m-slow` 520ms.
- Easing: `--ease` `cubic-bezier(.2,.7,.2,1)`; no bounce, no elastic.
- Hover: transform `translateY(-2px)` or colour change, 160ms.
- Reveal on scroll: opacity 0→1 + `translateY(12px)`, 520ms, stagger 60ms, once.
- Hero: one 520ms rise on the headline block; the portrait is static.
- Selection change: 320ms cross-fade of the detail panel only.
- `@media (prefers-reduced-motion: reduce)` — all transforms and reveals off.

## 6. Accessibility

Focus ring: 2px `--primary` offset 2px on every interactive element.
Interactive targets ≥ 44px. Selected tile exposes `aria-selected`. Contrast per §3.
