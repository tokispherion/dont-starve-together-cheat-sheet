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
    size: "640px"
---

# Design System: DST First-Year Almanac

<!-- impeccable:design-map -->
Name: DST First-Year Almanac
Colors: primary: highlight oklch(0.82 0.07 346.4); secondary: alert oklch(0.70 0.09 328.3); tertiary: cool oklch(0.70 0.042 339.5); neutral: ground oklch(0.17 0.030 339.5); input: input-base #331D2C (+13 more in the sidecar)
Fonts: Alegreya SC (display, headline, title, figure, label); Alegreya Sans (body)
Spacing: gutter-sm 16px, gutter-md 24px, gutter-lg 32px, section 36px, column-gap 56px, wrap 1360px, margin-column 300px
Radius: xs 4px, sm 6px, md 8px, lg 10px, pill 99px, round 50%
North Star: "The Constant's Almanac"
Rules:
- The Four Inputs Rule. Every colour on the page is derived from `--color-1`..`--color-4` with a fixed lightness per role.
- The Fixed Lightness Rule. A derived role keeps its input's hue and chroma but never its lightness.
- The Role Names Rule. Colours are named for the job they do (Ground, Alert, Highlight, Ink), never for the hue they currently show, so a palette swap never makes a name false.
- The Season Accent Rule. Each season borrows one role through a local `--accent`: autumn takes Alert, winter Cool, spring Ink, summer Highlight.
- The Small Caps Names Rule. Anything a player navigates or counts by (chapter, day, timing, table head, progress) is set in Alegreya SC.
- The Two Figures Rule. Running text uses old-style figures.
- The One Bold Rule. One bold phrase per item.
- The Ruled, Not Boxed Rule. Sections are separated by horizontal rules, not by cards or raised panels.
- The Hatch Is Danger Rule. The diagonal hatch (135deg in srgb, 2px Alert stripes at 22% every 8px) marks boss days in the strip, boss rows in "Coming up" when a boss is within 5 days or active this season, boss block headers and warning callouts.
- (+1 more)
Don't:
- Don't add a hand-picked colour, a light theme, or a colour that inherits its input's lightness.
- Don't use the hatch for decoration, emphasis or anything that is not danger.
- Don't show danger by tint alone.
- Don't add drop shadows or raised cards.
- Don't use emoji or a second icon style.
- Don't add a second authored motion.
- Don't show the supplied art in its original colours inside the page, or at an opacity that lets text over it fall below 4.5:1.
- Don't add Klei logos or game art beyond the owner-supplied logo.png.
Map: .impeccable/design.json
Full: .impeccable/design-full.md (read a section when you need its detail)
