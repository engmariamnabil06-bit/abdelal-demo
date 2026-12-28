# Design system — teacher platforms (Edukova demos)

One system, five subjects. Tokens below are taken from the reference platform she keeps
pointing at (`ragab-seddik.lrnflix.com`), not chosen by taste. Every page must be auditable
against this file.

## 1. Type

- Headings: `Outfit`, `Alexandria`, `Cairo`, `system-ui`
- Body: `Outfit`, `IBM Plex Sans Arabic`, `Cairo`, `system-ui`
- Two weights only: **600** and **400**. Nothing else is loaded or used.
- Display sizes: 72 / 60 / 48 / 36 px. Body 16–17 px. Micro label 14 px.
- Arabic line-height 1.75; letter-spacing 0 on Arabic headings, always.
- Latin display tracking −0.03em; line-height 1.02 for 72, 1.08 for 48–60.

| token | px | use |
|---|---|---|
| `--fs-display` | 72 | hero headline |
| `--fs-h2` | 48 | section head |
| `--fs-h3` | 36 | block head, detail title |
| `--fs-h4` | 24 | card title |
| `--fs-body` | 17 | body |
| `--fs-small` | 16 | secondary body |
| `--fs-micro` | 14 | label, meta, legend |

## 2. Layout

- Container **1400px**, gutter 40px desktop / 20px mobile.
- Prose columns capped at **900–1000px**. A display line may run to 1100px.
- Section spacing **96–120px** desktop, **64px** mobile. Use 112px as the default.
- One alignment axis per section. Never mix centred and right-aligned text in one section.
- 12-column grid for composition; spans, never margins.

## 3. Colour

One primary, one secondary, one accent, a neutral ramp. Semantic names only.
**Only the three accent hues change per teacher** — five pages then read as one product
instead of five recolours.

| token | value | role |
|---|---|---|
| `--color-canvas` | `#FFFFFF` | page |
| `--color-surface` | `#F7F8F7` | raised surface |
| `--color-ink` | `#0B0F0E` | text |
| `--color-ink-2` | `#4A5250` | body copy |
| `--color-ink-3` | `#7C8481` | meta |
| `--color-line` | `rgba(11,15,14,.09)` | the single border |
| `--color-primary` | `#0F5C4A` | buttons, selection, links |
| `--color-primary-ink` | `#0B4638` | primary hover |
| `--color-secondary` | `#1B3A57` | dark band, secondary fills |
| `--color-accent` | `#C4761A` | one highlight, never a large fill |
| `--color-on-dark` | `#F4F6F5` | text on secondary |

Chemistry = primary green, secondary navy, accent amber. Per teacher, only these three move.

## 4. Surface

- Radius **12–16px** (14 default, 12 on small controls, 999 on pills).
- **One border**: `1px solid rgba(11,15,14,.09)`. Never a second border colour.
- **One shadow family**, used only on hover or on a raised panel:
  `0 1px 2px rgba(11,15,14,.04), 0 12px 32px -12px rgba(11,15,14,.12)`
- No gradients. No second shadow. Dark bands are `--color-secondary` with no shadow.

## 5. Motion

- Hover lift: `translateY(-2px)` + the shadow family, **180ms**.
- Entrance fade-up: opacity 0→1, `translateY(16px)`, **280ms**, once, stagger 60ms.
- Easing `cubic-bezier(.16,1,.3,1)` everywhere. Nothing loops.
- `prefers-reduced-motion` — all of it off.

## 6. Structure (what colour cannot fix)

Same header, lesson card and footer on every demo. The skeleton is per subject:

- **Chemistry — periodic grid.** Topics as elements in three periods, one cell selected.
- Biology — branched track · History — timeline rail · Maths — difficulty ladder ·
  Languages — level columns.

Layout logic taken from the education references (uidiscovery.com/websites/education):
Brilliant for the practice-first lesson card row, MasterClass for the single-instructor
editorial hero, Khan Academy for grade-grouped curriculum labels. The page is built on that
logic, not copied from it: the chemistry skeleton, the type and the colour are ours.

## 7. Accessibility

Focus ring 2px `--color-primary`, offset 2px. Targets ≥ 44px. Body ≥ 4.5:1. Selection is
fill **and** colour, never colour alone.

## 8. Pre-send checklist — hard gate

Nothing goes to Mariam until all seven pass. She should never have to catch the same class
of defect twice. Each one is checked by looking at the rendered page, not by reading code.

| # | Rule | How it is verified |
|---|---|---|
| 1 | Copy is Arabic, RTL. Element symbols stay Latin. | `lang="ar" dir="rtl"` on `<html>`; every Latin symbol sits in its own `direction:ltr` box; the Arabic reads right to left with no broken phrase order. |
| 2 | Teacher photo cut out cleanly, no frame or box, nothing sliced off. | Cut on transparency, displayed on white with no border, card or circle behind it. Head fully inside with margin above the hair and both ears whole. If the source is a bust, it is framed as a deliberate chest-up portrait with a faded lower edge — never a body that ends mid-air. |
| 3 | Real motion: entrance, hover, transitions. | Staggered entrance on scroll and on load (60ms steps, 280ms fade-up, `cubic-bezier(.16,1,.3,1)`), selected-element swap transitions instead of snapping, hover lift plus shadow on every card and tile. Nothing loops. `prefers-reduced-motion` turns it all off. Verified by measuring computed opacity before and after a scroll. |
| 4 | Each subject has its own structure, never one template recoloured. | Chemistry = periodic grid with period rows. Biology = branched track. History = timeline rail. Maths = difficulty ladder. Languages = level columns. A new subject means a new skeleton, not a new accent. |
| 5 | Whitespace and large type; one accent colour, neutral everything else. | 112px desktop section spacing, 64px mobile. Display 36–72px. One primary accent, one neutral ramp, no second brand colour anywhere on the page. |
| 6 | No tiny text, no low-contrast text, nothing pale-on-pale. | No text under 14px; every label ≥ 4.5:1 against its own background (ink-3 is `#5d6563`, not `#7c8481`). Nothing relies on a tint of the accent on white. |
| 7 | Verified at 1280 and 390, and the screenshots are looked at. | Full-page render at both widths, then the hero, the grid, each section and the footer opened at native size and inspected. No clipped text, no overflow, no element that only works at one width. |

The report to Mariam names which of the seven were checked.

## 9. Structure — the platform ordering (current, since 21:22:38)

Superseded: the earlier "table is the page" build (commit cada299) was rejected as ordinary
and not reading as a platform. The page now follows the lrnflix product ordering, with the
subject's own idea living inside it rather than replacing it:

1. hero — his name and the promise in one line, portrait cut out on the deep green, ghost element symbol behind
2. stats strip directly under the hero — four numbers from the real curriculum
3. six feature tiles — what the platform does, numbered 01–06, hairline grid
4. teacher block — portrait, three facts, the branches and the city
5. one line of his own words, with an honest caption saying where the line comes from
6. support block — his real number and WhatsApp, in a tinted band
7. "choose your grade" — four large cards, each with its own period-row artwork
8. free lessons — thumbnail, title, a Free badge and a button per row

The periodic table survives as the chemistry idea inside that structure: the period rows are
the grade and lesson artwork, and element symbols carry the subject without a decorative table.

Craft references (not arrangement): uidiscovery.com/websites/education, land-book.com,
a1.gallery. Arrangement is the product ordering; the subject supplies the visual language.

Rules that bit on this build: Arabic-Indic numerals followed by "+" flip in RTL (write
"أكثر من ١٠" instead); an Arabic hashtag renders with "#" on the right only when the line
keeps RTL; a nested `<span>` inside `.facts` picks up the block-level span rule and breaks the row.
