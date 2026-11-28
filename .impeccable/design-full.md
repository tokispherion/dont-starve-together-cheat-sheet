---
name: DST First-Year Almanac
description: A season-by-season almanac for a first year in Don't Starve Together, read at a glance on a second monitor.
colors:
  input-base: "#331D2C"
  input-alert: "#3F2E3E"
  input-highlight: "#A78295"
  input-text: "#EFE1D1"
  night-ground: "oklch(0.17 0.030 339.5)"
  night-surface: "oklch(0.205 0.030 339.5)"
  night-surface-raised: "oklch(0.24 0.030 339.5)"
  hairline: "oklch(0.29 0.025 339.5)"
  hairline-strong: "oklch(0.40 0.025 339.5)"
  winter-frost: "oklch(0.70 0.042 339.5)"
  ember-alert: "oklch(0.70 0.09 328.3)"
  moonlit-tan: "oklch(0.82 0.07 346.4)"
  peach-ink: "oklch(0.91 0.026 71.1)"
  peach-ink-soft: "oklch(0.82 0.021 71.1)"
  faded-ink: "oklch(0.60 0.028 32.6)"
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
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  section: "36px"
  column-gap: "56px"
  wrap: "1280px"
  margin-column: "300px"
components:
  day-step:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.peach-ink-soft}"
    rounded: "{rounded.md}"
    size: "34px"
  day-step-hover:
    backgroundColor: "{colors.night-surface-raised}"
  day-field:
    textColor: "{colors.peach-ink}"
    typography: "{typography.figure}"
    width: "3ch"
  chapter-nav-link:
    textColor: "{colors.faded-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 9px"
  chapter-nav-link-hover:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.peach-ink}"
  progress-count:
    textColor: "{colors.faded-ink}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  progress-count-done:
    backgroundColor: "{colors.moonlit-tan}"
    textColor: "{colors.night-ground}"
  checklist-row:
    rounded: "{rounded.sm}"
    padding: "8px 10px"
  checklist-row-hover:
    backgroundColor: "{colors.night-surface}"
  warning-note:
    textColor: "{colors.peach-ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  boss-block:
    rounded: "{rounded.lg}"
    padding: "0 18px 8px"
  day-cell:
    textColor: "{colors.faded-ink}"
    typography: "{typography.title}"
    height: "104px"
  day-cell-today:
    backgroundColor: "{colors.night-surface-raised}"
    textColor: "{colors.peach-ink}"
---

# Design System: DST First-Year Almanac

## Overview

**Creative North Star: "The Constant's Almanac"**

The page is a farmer's almanac kept by a survivor: a ruled ledger of days with the moon drawn above each one, and the year bound into seasonal chapters of provisions beneath. It is set in small caps and ink on a night-navy ground, printed rather than built: hairline rules and double rules divide the page where another guide would stack cards. It is read in two-second glances on a second monitor beside a dark game, so it stays low-glare, calm and dense with useful marks.

Hierarchy comes from typography and ruling, not containers. Small caps carry every name a player navigates by (chapters, days, table heads); a warm humanist sans carries the reading. Colour is quiet and almost monochrome, warm peach ink on cold navy, with one moonlit tan for "now" and one ember for danger. Danger also gets a material of its own: a diagonal hatch, like a ledger entry struck through for attention.

The world rejects the docs-sidebar-and-card-grid look most game guides use, and it rejects emoji in favour of one drawn line-icon set.

**Key Characteristics:**
- Four input colours generate the entire palette; nothing else is hand-picked except the game's food colours.
- Ruled hairlines and double rules instead of boxed cards.
- Alegreya SC small caps for anything named or counted; Alegreya Sans for reading.
- Old-style figures in prose, lining tabular figures where numbers are scanned in a column.
- Diagonal hatch is the sign of danger, and only of danger.
- One authored motion: the day strip sliding to settle today under its marker.
- Dark only.

## Colors

A cold night-navy ground with warm peach ink, lit by a single moonlit tan and a single ember, all generated from four inputs.

The palette is a generator, not a list. Four inputs sit at the top of the stylesheet (`--color-1` to `--color-4`); every role is derived from one of them with OKLCH relative colour, which keeps the input's hue and chroma (scaled or floored per role) and fixes the lightness. Any four colours therefore re-theme the whole page and it stays dark and legible. The values in the frontmatter are the resolved roles for the binding default inputs; the derivation formulas in `.impeccable/design.json` are the source of truth.

### Primary
- **Moonlit Tan** (from input 3, lightness 0.82, chroma floored at 0.07): the "now" colour. Today's underline marker in the strip, the lit part of moon glyphs, checkbox strokes and fills, the active nav underline, soon-due "Coming up" rows, numbered-step markers, the done progress count, focus rings, caret and selection. It also accents summer.

### Secondary
- **Ember Alert** (from input 2, lightness 0.70, chroma floored at 0.09): danger only. Boss-row icons and timings, warning-callout borders and icons, the boss-block frame, `.danger` text in meter tables, and the source tint of the hatch. It also accents autumn, the default season accent.

### Tertiary
- **Winter Frost** (from input 1, lightness 0.70, chroma floored at 0.04): the winter season accent, used for the winter chapter icon and the season-start tint in the strip.

### Neutral
- **Night Ground** (input 1, lightness 0.17, chroma ×0.7): the page background and the masthead (96% opaque).
- **Night Surface** (lightness 0.205): hover wash on nav links, day cells and checklist rows; resting fill of the day steppers.
- **Night Surface Raised** (lightness 0.24): today's day cell and stepper hover.
- **Hairline** (lightness 0.29, chroma ×0.6): day-cell dividers, row rules, dashed block separators.
- **Hairline Strong** (lightness 0.40): chapter dividers, the strip's double rule, table heads, the moon disc outline, stepper borders, scrollbar thumb.
- **Peach Ink** (input 4, lightness 0.91): headings, `strong`, today's number, warning text. Also the spring accent.
- **Peach Ink Soft** (lightness 0.82, chroma ×0.8): body text.
- **Faded Ink** (Peach Ink mixed 58% into Night Ground in OKLCH): captions, inactive nav, day ranges, ticked items, `small`.

### Fixed colours
- **Food Fresh / Stale / Rotten** (green, orange, red in the frontmatter): the in-game freshness colours, fixed on purpose so they match what the player sees in the game. They never follow the palette inputs and are used only for freshness text.

### Named Rules
**The Four Inputs Rule.** Every colour on the page is derived from `--color-1`..`--color-4` with a fixed lightness per role. Never add a hand-picked colour; add a new derived role instead. The only exceptions are the three food colours.

**The Fixed Lightness Rule.** A derived role keeps its input's hue and chroma but never its lightness. That is what keeps any palette dark and readable; never derive a role that inherits lightness.

**The Season Accent Rule.** Each season borrows one role through a local `--accent`: autumn takes Ember Alert, winter Winter Frost, spring Peach Ink, summer Moonlit Tan. Season colour shows only on the chapter icon and the season-start mark in the strip.

## Typography

**Display Font:** Alegreya SC (with Alegreya Sans, serif), self-hosted at 500 and 700
**Body Font:** Alegreya Sans (with system-ui, sans-serif), self-hosted at 400, 500 and 700

**Character:** A calligraphic old-style small-caps face for the almanac's names and numbers, paired with its humanist sans sibling for reading: one family, two registers, bookish without being antique.

### Hierarchy
- **Display** (Alegreya SC 700, 32px, line-height 1.1): season chapter names and the reference heading. 27px under 560px.
- **Headline** (Alegreya SC 700, 23px, line-height 1.1): the masthead title, with an Alegreya Sans 14px subtitle beneath.
- **Title** (Alegreya SC 700, 21px, line-height 1.3): block headings inside a chapter, and day numbers in the strip. Margin-column heads use the same face at 18px with 0.02em tracking.
- **Figure** (Alegreya SC 700, 28px, line-height 1, lining tabular figures): the day field in the masthead.
- **Body** (Alegreya Sans 400, 18px, line-height 1.55, old-style figures): running text, held to 70–72ch. 17px under 560px; callouts and tables 17px; captions 15px.
- **Label** (Alegreya SC 500, 16–17px): nav links, day ranges, "Coming up" timings, table heads (700), progress counts (15px), strip marks (13px).

### Named Rules
**The Small Caps Names Rule.** Anything a player navigates or counts by (chapter, day, timing, table head, progress) is set in Alegreya SC. Sentences are never set in small caps.

**The Two Figures Rule.** Running text uses old-style figures. Numbers read down a column or at a glance (strip days, the day field, timings, counts) use lining tabular figures.

## Layout

A single 1280px column centred with 32px gutters (24px under 1300px, 16px under 560px). At the top sits the sticky masthead, 68px tall, with title, chapter nav and day stepper in one row. Under 1300px the nav wraps to a second full-width row and the masthead grows to 112px (100px under 560px). Nav icons drop out under 1560px so the row holds.

Below it the almanac strip runs full width: 21 equal day cells, 104px tall (92px on phones), divided by hairlines and bounded by a double rule above and a single strong rule below. Then comes the spread: a fluid chapter column and a 300px sticky margin column ("Coming up", the leave-base check, a note, the reset link) with a 56px gap. Under 900px the spread collapses to one column. "Coming up" stays above the chapters and the rest of the margin moves below them.

Vertical rhythm is set by rules rather than boxes: 18px chapter-summary padding, 18px block padding above dashed separators, 36px under the strip, 48px before the reference tables, 56px before the colophon. Chapter bodies indent 46px to align with the chapter name past its icon (no indent under 900px).

## Elevation & Depth

The page is flat. There are no drop shadows. Depth comes from three tonal steps of the night ground (ground, surface, raised surface) and from rule weight (hairline, strong hairline, double rule). The one inset line in the system, a 3px Moonlit Tan bar at the foot of today's cell (`box-shadow: inset 0 -3px 0`), is a marker, not elevation.

### Named Rules
**The Ruled, Not Boxed Rule.** Sections are separated by horizontal rules, not by cards or raised panels. A bordered container exists only for a warning, an aside note or a boss.

**The Hatch Is Danger Rule.** The diagonal hatch (135°, 2px Ember Alert stripes at 22% every 8px) marks boss days in the strip, boss rows in "Coming up", boss block headers and warning callouts. Nothing else is hatched, and danger is never shown by tint alone.

## Shapes

Mostly square, ruled geometry with gently softened controls. Rules run edge to edge with no rounding. Interactive and callout shapes are lightly rounded: 4px for checkboxes and focus rings, 6px for checklist hover rows, 8px for steppers, nav links, warnings and aside notes, 10px for the boss block. The progress count is the only pill. Dashed borders mark asides and block separators. Solid borders mark danger. Moon glyphs are drawn in SVG, a hairline disc with a tan lit portion. Icons come from one drawn set on a 24px grid with a 1.6 stroke and round caps and joins.

## Components

### Day Stepper and Field
Precise and tactile: the masthead's day control.
- **Stepper:** 34px square, 8px radius, Night Surface fill, Hairline Strong border, a plus or minus line icon. Hover turns the border Moonlit Tan and the fill Night Surface Raised. Active fills with Hairline.
- **Field:** borderless 3ch number input in the Figure style, Peach Ink, centred, spin buttons removed. Focus draws a 2px Moonlit Tan underline instead of an outline.
- **Season readout:** Alegreya SC 500 16px in Moonlit Tan beside the stepper (hidden on phones).

### Chapter Navigation
- Alegreya SC 500 17px links in Faded Ink, with 8px 9px padding and an 8px radius, scrolling horizontally without a scrollbar.
- Hover: Peach Ink on Night Surface. Active: Peach Ink with a 2px Moonlit Tan underline offset 7px. Current season: Moonlit Tan icon, or Moonlit Tan text once icons drop out.
- A 1px Hairline Strong divider separates the seasons from the reference links.

### Almanac Strip (signature)
The day control and the page's identity. Each cell is a button: a moon glyph, the day number, and a 13px small-caps mark. Past days fade further and their moons dim. A season start takes a 9% wash of the season accent and an accent-coloured mark. Boss days are hatched with an Ember mark. Today is Night Surface Raised, Peach Ink, with the 3px Moonlit Tan foot bar. Clicking a cell makes it today.
- **Motion:** the system's one authored motion. When the day changes by less than the strip's width, the strip is offset by the shift and released to slide home over 0.55s on `cubic-bezier(.16, 1, .3, 1)`, an ease-out. The slide is skipped entirely under `prefers-reduced-motion`.

### Chapters
- Native disclosure. The summary row holds the season icon in its accent, the Display name, the day range as a Label, a one-line danger summary, the progress count and a chevron that turns 180° on open.
- Hovering the summary turns the name Moonlit Tan. The current chapter's name gets a small Moonlit Tan "now" after it.
- Chapters are divided by Hairline Strong rules. Blocks inside them are divided by dashed Hairline rules.

### Progress Count (chip)
- **Style:** pill, 2px 10px padding, Hairline Strong border, Alegreya SC 500 15px tabular figures in Faded Ink.
- **Done:** Moonlit Tan fill, Night Ground text, Moonlit Tan border. It fades between states over 0.3s.

### Checklist
- Rows are full-width labels in a 22px and fluid grid with a 14px gap. Hover shows a Night Surface wash with a 6px radius.
- The checkbox is drawn: 20px, 4px radius, 1.6px Moonlit Tan stroke. When checked it fills Moonlit Tan and a Night Ground tick scales in.
- Ticked text fades to Faded Ink with a matching strike-through. Ticks persist per browser.

### Callouts
- **Tip:** unboxed, a Moonlit Tan bulb icon beside 17px text.
- **Warning:** 8px radius, Ember border at 55%, hatch over an 8% Ember wash on Night Ground, Peach Ink text, Ember alert icon.
- **Aside note:** 8px radius, dashed Hairline Strong border, Peach Ink Soft text.

### Boss Block
- A block framed in a 10px-radius Ember border at 55%. Its header bar is hatched and carries a 24px Ember boss icon, with an Ember rule beneath.

### Coming Up Rows
- A grid of icon, event and timing, ruled by Hairlines. The timing is a small-caps Label in Faded Ink, or Moonlit Tan 700 when soon. Boss rows are hatched with Ember icon and timing.

### Reference Tables
- Opened by a Display heading under a double rule. Heads are Alegreya SC 700 16px in Faded Ink over a Hairline Strong rule. Rows are ruled by Hairlines with the last rule removed. A starred row takes a 9% Moonlit Tan wash. Freshness words use the fixed food colours.

## Do's and Don'ts

### Do:
- **Do** change the look only through the four inputs `--color-1`..`--color-4`. Every role re-derives from them.
- **Do** derive any new colour role with `oklch(from var(--color-N) <fixed L> <scaled c> h)`, giving it a fixed lightness.
- **Do** keep the food freshness colours fixed (`--food-fresh`, `--food-stale`, `--food-rotten`) to match the game.
- **Do** separate sections with hairlines, dashed hairlines and the double rule (3px double Hairline Strong) rather than cards.
- **Do** hatch anything that is a boss or a danger, and pair the hatch with Ember Alert.
- **Do** set names, days, timings and table heads in Alegreya SC, and reading text in Alegreya Sans held to about 70ch.
- **Do** use lining tabular figures for numbers read at a glance and old-style figures in prose.
- **Do** draw new icons in the existing set: 24px grid, 1.6 stroke, round caps and joins, `currentColor`.
- **Do** keep state transitions short (0.2–0.3s) and cut all motion under `prefers-reduced-motion`.

### Don't:
- **Don't** add a hand-picked colour, a light theme, or a colour that inherits its input's lightness.
- **Don't** use the hatch for decoration, emphasis or anything that is not danger.
- **Don't** show danger by tint alone. Pair it with the hatch or an Ember-bordered frame.
- **Don't** add drop shadows or raised cards. Depth is tonal and ruled.
- **Don't** use emoji or a second icon style.
- **Don't** add a second authored motion. The strip slide is the only choreographed movement.
- **Don't** add Klei logos or game art beyond the owner-supplied logo.png. Moons and icons are drawn for this page.
