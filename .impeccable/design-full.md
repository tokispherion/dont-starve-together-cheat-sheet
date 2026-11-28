---
name: DST First-Year Almanac
description: A season-by-season almanac for a first year in Don't Starve Together, read at a glance on a second monitor.
colors:
  input-base: "#331D2C"
  input-alert: "#3F2E3E"
  input-highlight: "#A78295"
  input-text: "#EFE1D1"
  ground: "oklch(0.17 0.030 339.5)"
  surface: "oklch(0.205 0.030 339.5)"
  surface-raised: "oklch(0.24 0.030 339.5)"
  rule: "oklch(0.29 0.025 339.5)"
  rule-strong: "oklch(0.40 0.025 339.5)"
  cool: "oklch(0.70 0.042 339.5)"
  alert: "oklch(0.70 0.09 328.3)"
  highlight: "oklch(0.82 0.07 346.4)"
  ink: "oklch(0.91 0.026 71.1)"
  ink-soft: "oklch(0.82 0.021 71.1)"
  ink-faded: "oklch(0.60 0.028 32.6)"
  food-fresh: "#8fc47a"
  food-stale: "#e5a04b"
  food-rotten: "#e06a5a"
typography:
  display:
    fontFamily: "Alegreya SC, Alegreya Sans, serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Alegreya SC, Alegreya Sans, serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Alegreya SC, Alegreya Sans, serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.3
  figure:
    fontFamily: "Alegreya SC, Alegreya Sans, serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "lnum, tnum"
  body:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "onum"
  label:
    fontFamily: "Alegreya SC, Alegreya Sans, serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  pill: "99px"
  round: "50%"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  section: "36px"
  column-gap: "56px"
  wrap: "1360px"
  margin-column: "300px"
components:
  day-step:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.md}"
    size: "34px"
  day-step-hover:
    backgroundColor: "{colors.surface-raised}"
  day-field:
    textColor: "{colors.ink}"
    typography: "{typography.figure}"
    width: "3ch"
  chapter-nav-link:
    textColor: "{colors.ink-faded}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 9px"
  chapter-nav-link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  progress-count:
    textColor: "{colors.ink-faded}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  progress-count-done:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ground}"
  checklist-row:
    rounded: "{rounded.sm}"
    padding: "8px 10px"
  checklist-row-hover:
    backgroundColor: "{colors.surface}"
  warning-note:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  boss-block:
    rounded: "{rounded.lg}"
    padding: "0 18px 8px"
  day-cell:
    textColor: "{colors.ink-faded}"
    typography: "{typography.title}"
    height: "104px"
  day-cell-today:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
  brand-medallion:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "44px"
  footer-plate:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "104px"
  moon-mark:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "840px"
---

# Design System: DST First-Year Almanac

## Overview

**Creative North Star: "The Constant's Almanac"**

The page is a farmer's almanac kept by a survivor: a ruled ledger of days with the moon drawn above each one, and the year bound into seasonal chapters of provisions beneath. It is set in small caps and ink on a dark night ground, printed rather than built: hairline rules and double rules divide the page where another guide would stack cards. It is read in two-second glances on a second monitor beside a dark game, so it stays low-glare, calm and dense with useful marks.

Hierarchy comes from typography and ruling, not containers. Small caps carry every name a player navigates by (chapters, days, table heads); a warm humanist sans carries the reading. Colour is quiet and almost monochrome, light ink on a dark ground, with one highlight for "now" and one alert for danger. Danger also gets a material of its own: a diagonal hatch, like a ledger entry struck through for attention. The supplied artwork of Wilson and Willow is printed the way the rest of the page is, as a duotone drawn from the palette, so it sits in the almanac like an engraved plate, a frontispiece medallion and a large moon that drifts slowly behind the page.

The world rejects the docs-sidebar-and-card-grid look most game guides use, and it rejects emoji in favour of one drawn line-icon set.

**Key Characteristics:**
- Four input colours generate the entire palette; nothing else is hand-picked except the game's food colours.
- Ruled hairlines and double rules instead of boxed cards.
- Alegreya SC small caps for anything named or counted; Alegreya Sans for reading.
- Old-style figures in prose, lining tabular figures where numbers are scanned in a column.
- Diagonal hatch is the sign of danger, and only of danger.
- Two authored motions: the day strip sliding to settle today under its marker, and the slow parallax drift of the moon behind the page.
- The supplied art is always printed as a palette duotone, in ringed plates.
- Dark only.

## Colors

A dark night ground with light ink, lit by a single highlight and a single alert, all generated from four inputs.

The palette is a generator, not a list. Four inputs sit at the top of the stylesheet (`--color-1` to `--color-4`); every role is derived from one of them with OKLCH relative colour, which keeps the input's hue and chroma (scaled or floored per role) and fixes the lightness. Any four colours therefore re-theme the whole page and it stays dark and legible. Colours are named by role so the names survive a palette swap. The values in the frontmatter are the resolved roles for the current inputs (#331D2C, #3F2E3E, #A78295, #EFE1D1), which give a deep plum ground, cream ink, a rose highlight and a mauve alert; the derivation formulas in `.impeccable/design.json` are the source of truth.

### Primary
- **Highlight** (from input 3, lightness 0.82, chroma floored at 0.07): the "now" colour. Today's foot marker in the strip, the lit part of moon glyphs, checkbox strokes and fills, the active nav underline, soon-due "Coming up" timings, numbered-step markers, the done progress count, the season readout, focus rings, caret and selection. It also accents summer.

### Secondary
- **Alert** (from input 2, lightness 0.70, chroma floored at 0.09): danger only. Boss-row icons and timings, warning-callout borders and icons, the boss-block frame, `.danger` text in meter tables, and the source tint of the hatch. It also accents autumn, the default season accent.

### Tertiary
- **Cool** (from input 1, lightness 0.70, chroma floored at 0.04): the winter season accent, used for the winter chapter icon and the winter mark in the strip.

### Neutral
- **Ground** (input 1, lightness 0.17, chroma ×0.7): the page background and the masthead (96% opaque).
- **Surface** (lightness 0.205): hover wash on nav links, day cells and checklist rows; resting fill of the day steppers.
- **Surface Raised** (lightness 0.24): today's day cell, stepper hover, and the shadow lift inside the duotone art.
- **Rule** (lightness 0.29, chroma ×0.6): day-cell dividers, row rules, dashed block separators.
- **Strong Rule** (lightness 0.40): chapter dividers, the strip's double rule, table heads, the moon disc outline, stepper borders, plate rings, scrollbar thumb.
- **Ink** (input 4, lightness 0.91): headings, `strong`, today's number, warning text, and the light end of the duotone art. Also the spring accent.
- **Soft Ink** (lightness 0.82, chroma ×0.8): body text and later bold phrases inside an item.
- **Faded Ink** (Ink mixed 58% into Ground in OKLCH): captions, inactive nav, day ranges, ticked items, `small`.

### Fixed colours
- **Food Fresh / Stale / Rotten** (green, orange, red in the frontmatter): the in-game freshness colours, fixed on purpose so they match what the player sees in the game. They never follow the palette inputs and are used only for freshness text.

### Named Rules
**The Four Inputs Rule.** Every colour on the page is derived from `--color-1`..`--color-4` with a fixed lightness per role. Never add a hand-picked colour; add a new derived role instead. The only exceptions are the three food colours.

**The Fixed Lightness Rule.** A derived role keeps its input's hue and chroma but never its lightness. That is what keeps any palette dark and readable; never derive a role that inherits lightness.

**The Role Names Rule.** Colours are named for the job they do (Ground, Alert, Highlight, Ink), never for the hue they currently show, so a palette swap never makes a name false. Hue words belong only in the one sentence that describes the current inputs.

**The Season Accent Rule.** Each season borrows one role through a local `--accent`: autumn takes Alert, winter Cool, spring Ink, summer Highlight. Season colour shows only on the chapter icon and the season-name mark in the strip.

## Typography

**Display Font:** Alegreya SC (with Alegreya Sans, serif), self-hosted at 500 and 700
**Body Font:** Alegreya Sans (with system-ui, sans-serif), self-hosted at 400, 500 and 700

**Character:** A calligraphic old-style small-caps face for the almanac's names and numbers, paired with its humanist sans sibling for reading: one family, two registers, bookish without being antique.

### Hierarchy
- **Display** (Alegreya SC 700, 32px, line-height 1.1): season chapter names and the reference heading. 27px under 560px.
- **Headline** (Alegreya SC 700, 23px, line-height 1.1): the masthead title, with an Alegreya Sans 14px subtitle beneath. On phones the season headline above the strip is 26px.
- **Title** (Alegreya SC 700, 21px, line-height 1.3): block headings inside a chapter, and day numbers in the strip. Margin-column heads use the same face at 18px with 0.02em tracking.
- **Figure** (Alegreya SC 700, 28px, line-height 1, lining tabular figures): the day field in the masthead. The season readout beside it is 20px.
- **Body** (Alegreya Sans 400, 18px, line-height 1.55, old-style figures): running text, held to 70–72ch (62ch for aside notes). 17px under 560px; callouts and tables 17px; captions 15px. Text wraps with `text-wrap: pretty` so no line ends on one word.
- **Label** (Alegreya SC 500, 16–17px): nav links, day ranges, "Coming up" timings, table heads (700), progress counts (15px), strip marks (13px).

### Named Rules
**The Small Caps Names Rule.** Anything a player navigates or counts by (chapter, day, timing, table head, progress) is set in Alegreya SC. Sentences are never set in small caps.

**The Two Figures Rule.** Running text uses old-style figures. Numbers read down a column or at a glance (strip days, the day field, timings, counts) use lining tabular figures.

**The One Bold Rule.** One bold phrase per item. Later bold phrases in the same item drop to regular weight in Soft Ink, so warnings and bosses keep their contrast against routine tasks.

## Layout

A single 1360px column centred with 32px gutters (24px under 1360px, 16px under 560px). At the top sits the sticky masthead, 68px tall, with the brand (medallion and title), chapter nav and day stepper in one row. Under 1360px the nav wraps to a second full-width row and the masthead grows to 112px (100px under 560px). Nav icons drop out under 1560px so the row holds. When the nav can still scroll sideways, a fade at its right edge says so.

Below it the almanac strip runs full width: 21 equal day cells (fewer on narrower screens), 104px tall (92px on phones), divided by hairlines and bounded by a double rule above and a single strong rule below. Under 900px a season headline ("Winter · day 9 of 15") sits above it, because the masthead readout is hidden there. Then comes the spread: a fluid chapter column and a 300px sticky margin column ("Coming up", the leave-base check, a note, the reset link) with a 56px gap. Under 900px the spread collapses to one column: "Coming up" and the leave-base check stay above the chapters, and the rest of the margin moves below them.

Vertical rhythm is set by rules rather than boxes: 18px chapter-summary padding, 18px block padding above dashed separators, 36px under the strip, 48px before the reference tables, 56px before the colophon. Chapter bodies indent 46px to align with the chapter name past its icon (no indent under 900px). Changing season opens that chapter and folds the others, so the page always leads with now.

## Elevation & Depth

The page is flat. There are no drop shadows. Depth comes from three tonal steps of the ground (Ground, Surface, Surface Raised) and from rule weight (Rule, Strong Rule, double rule). The one inset line in the system, a 3px Highlight bar at the foot of today's cell (`box-shadow: inset 0 -3px 0`), is a marker, not elevation. The moon behind the page is fixed to the viewport, dim under the text column (about 2.7%) and 14% in the side margins of wide screens, and feathered at its edge, so it adds atmosphere without lifting anything.

### Named Rules
**The Ruled, Not Boxed Rule.** Sections are separated by horizontal rules, not by cards or raised panels. A bordered container exists only for a warning, an aside note or a boss.

**The Hatch Is Danger Rule.** The diagonal hatch (135deg in srgb, 2px Alert stripes at 22% every 8px) marks boss days in the strip, boss rows in "Coming up" when a boss is within 5 days or active this season, boss block headers and warning callouts. Nothing else is hatched, and danger is never shown by tint alone. The gradient blends in srgb because Firefox draws hard-edged stripes in OKLCH as hairlines.

**The Quiet Moon Rule.** The moon stays dim enough under the text column that no text over it drops under 4.5:1 contrast: about 2.7% across the 1296px text column plus a 16px margin, opening to 14% only beyond it. It is hidden under 900px.

## Shapes

Mostly square, ruled geometry with gently softened controls. Rules run edge to edge with no rounding. Interactive and callout shapes are lightly rounded: 4px for checkboxes and focus rings, 6px for checklist hover rows, 8px for steppers, nav links, warnings and aside notes, 10px for the boss block. The progress count is the only pill. The supplied artwork is the only circle: the masthead medallion, the footer plate and the faint moon are round, and the first two are ringed by a 1px Strong Rule with a gap of ground, like an almanac plate. Dashed borders mark asides and block separators. Solid borders mark danger. Moon glyphs are drawn in SVG, a hairline disc with a Highlight lit portion. Icons come from one drawn set on a 24px grid with a 1.6 stroke and round caps and joins.

## Components

### Day Stepper and Field
Precise and tactile: the masthead's day control.
- **Stepper:** 34px square (44px on touch screens), 8px radius, Surface fill, Strong Rule border, a plus or minus line icon. Hover turns the border Highlight and the fill Surface Raised. Active fills with Rule.
- **Field:** borderless 3ch number input in the Figure style, Ink, centred, spin buttons removed. Focus draws a 2px Highlight underline instead of an outline. An empty or unreadable value puts the current day back; it never jumps to day 1.
- **Season readout:** Alegreya SC 700 20px in Highlight beside the stepper (hidden under 900px, where the strip headline takes over). Past day 90 it reads "Beyond year one".
- **Shortcut:** `[` and `]` step the day from anywhere except while typing in a field.

### Brand Medallion
The artwork cropped tight to the two faces, a 44px circle (38px on phones) left of the masthead title, with a 1px Strong Rule ring offset 3px. Printed as a duotone: the art is greyscale at raised contrast, multiplied onto Ink, then lifted to Surface Raised so shadows land on the night ground.

### Chapter Navigation
- Alegreya SC 500 17px links in Faded Ink, with 8px 9px padding and an 8px radius, scrolling horizontally without a scrollbar.
- Hover: Ink on Surface. Active: Ink with a 2px Highlight underline offset 7px. Current season: Highlight icon, or Highlight text once icons drop out.
- A 1px Strong Rule divider separates the seasons from the reference links.

### Almanac Strip (signature)
The day control and the page's identity. Each cell is a button: a moon glyph, the day number, and a 13px small-caps mark. Past days fade further and their moons dim. Today is always marked "Today", on Surface Raised in Ink with the 3px Highlight foot bar. A season start shows the season name in its accent colour, bold, with no background. Boss days are hatched and marked "Boss" in Alert, full moons are marked "Full". Choosing a cell makes it today.
- **Motion:** the system's first authored motion. When the day changes by less than the strip's width, the strip is offset by the shift and released to slide home over 0.55s on `cubic-bezier(.16, 1, .3, 1)`, an ease-out. The slide is skipped entirely under `prefers-reduced-motion`.

### Chapters
- Native disclosure. The summary row holds the season icon in its accent, the Display name, the day range as a Label, a one-line danger summary, the progress count and a chevron that turns 180° on open.
- Hovering the summary turns the name Highlight. The current chapter's name gets a small Highlight "now" after it.
- Chapters are divided by Strong Rule rules. Blocks inside them are divided by dashed Rule rules.

### Progress Count (chip)
- **Style:** pill, 2px 10px padding, Strong Rule border, Alegreya SC 500 15px tabular figures in Faded Ink.
- **Done:** Highlight fill, Ground text, Highlight border. It fades between states over 0.3s.

### Checklist
- Rows are full-width labels in a 22px and fluid grid with a 14px gap. Hover shows a Surface wash with a 6px radius.
- The checkbox is drawn: 20px, 4px radius, 1.6px Highlight stroke. When checked it fills Highlight and a Ground tick scales in.
- Ticked text fades to Faded Ink with a matching strike-through. Ticks persist per browser under stable keys.

### Callouts
- **Tip:** unboxed, a Highlight bulb icon beside 17px text.
- **Warning:** 8px radius, Alert border at 55%, hatch over an 8% Alert wash on Ground, Ink text, Alert icon.
- **Aside note:** 8px radius, dashed Strong Rule border, Soft Ink text, held to 62ch.

### Boss Block
- A block framed in a 10px-radius Alert border at 55%. Its header bar is hatched and carries a 24px Alert boss icon, with an Alert rule beneath.

### Coming Up Rows
- A grid of icon, event and timing, ruled by Rules. Events come from data on each chapter: bosses, season hazards and optional bosses, plus the next full moon and the next season. The timing is a small-caps Label in Faded Ink, or Highlight 700 when soon (two days or less). A boss row is hatched with an Alert icon and timing only when the boss is within 5 days or active this season. Season-long hazards read "this season" with an Alert icon; optional bosses are Soft Ink.

### Reference Tables
- Opened by a Display heading under a double rule. Heads are Alegreya SC 700 16px in Faded Ink over a Strong Rule. Rows are ruled by Rules with the last rule removed. A starred row takes a 9% Highlight wash. Freshness words use the fixed food colours.

### Footer Plate and Moon
- **Footer plate:** the same duotone art in a 104px ringed circle (72px on phones) beside the colophon, under a double Strong Rule.
- **Moon (parallax):** the art in a fixed, viewport-sized layer behind the page, 80vmin wide (at most 840px), anchored right and feathered to nothing at its edge. A mask holds it at about 2.7% under the text column and opens it to 14% in the side margins of wide screens. It drifts slowly against the scroll: scroll progress maps to a ±170px slide (about 8% of the scroll distance), the system's second authored motion, set by `app.js` and skipped under `prefers-reduced-motion`. Hidden under 900px.

## Do's and Don'ts

### Do:
- **Do** change the look only through the four inputs `--color-1`..`--color-4`. Every role re-derives from them, including the printed artwork.
- **Do** derive any new colour role with `oklch(from var(--color-N) <fixed L> <scaled c> h)`, giving it a fixed lightness.
- **Do** name colours for their role, never for their current hue.
- **Do** keep the food freshness colours fixed (`--food-fresh`, `--food-stale`, `--food-rotten`) to match the game.
- **Do** separate sections with hairlines, dashed hairlines and the double rule (3px double Strong Rule) rather than cards.
- **Do** hatch anything that is a boss or a danger, and pair the hatch with Alert. Write the gradient with `in srgb`.
- **Do** set names, days, timings and table heads in Alegreya SC, and reading text in Alegreya Sans held to about 70ch.
- **Do** use lining tabular figures for numbers read at a glance and old-style figures in prose.
- **Do** draw new icons in the existing set: 24px grid, 1.6 stroke, round caps and joins, `currentColor`.
- **Do** print supplied artwork through the `.medallion` duotone treatment so it follows the palette.
- **Do** keep state transitions short (0.2–0.3s) and cut all motion under `prefers-reduced-motion`.

### Don't:
- **Don't** add a hand-picked colour, a light theme, or a colour that inherits its input's lightness.
- **Don't** use the hatch for decoration, emphasis or anything that is not danger.
- **Don't** show danger by tint alone. Pair it with the hatch or an Alert-bordered frame.
- **Don't** add drop shadows or raised cards. Depth is tonal and ruled.
- **Don't** use emoji or a second icon style.
- **Don't** add a third authored motion. The strip slide and the moon's parallax drift are the only choreographed movements.
- **Don't** show the supplied art in its original colours inside the page, or at an opacity that lets text over it fall below 4.5:1.
- **Don't** add Klei logos or game art beyond the owner-supplied logo.png. Moons and icons are drawn for this page.
