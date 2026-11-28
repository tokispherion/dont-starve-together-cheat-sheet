---
name: DST First-Year Almanac
description: A season-by-season almanac for a first year in Don't Starve Together, read at a glance on a second monitor.
colors:
  ground: "#24283b"
  surface: "#292e42"
  surface-raised: "#2c324a"
  rule: "#2d324a"
  rule-strong: "#3b4261"
  ink: "#c0caf5"
  ink-soft: "#a9b1d6"
  ink-faded: "#8a93bc"
  highlight: "#7aa2f7"
  alert: "#f7768e"
  cool: "#7dcfff"
  season-autumn: "#ff9e64"
  season-winter: "#7dcfff"
  season-spring: "#9ece6a"
  season-summer: "#e0af68"
  food-fresh: "#9ece6a"
  food-stale: "#ff9e64"
  food-rotten: "#f7768e"
  ground-light: "#e6e7ed"
  surface-light: "#dcdee3"
  surface-raised-light: "#d6d8df"
  rule-light: "#d0d4e3"
  rule-strong-light: "#9da0ab"
  ink-light: "#343b58"
  ink-soft-light: "#363c4d"
  ink-faded-light: "#5a607d"
  highlight-light: "#2959aa"
  alert-light: "#8c4351"
  cool-light: "#006c86"
  season-autumn-light: "#965027"
  season-winter-light: "#006c86"
  season-spring-light: "#385f0d"
  season-summer-light: "#8f5e15"
  food-fresh-light: "#385f0d"
  food-stale-light: "#965027"
  food-rotten-light: "#8c4351"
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

<!-- impeccable:design-map -->
Name: DST First-Year Almanac
Colors: primary: highlight #7aa2f7; secondary: alert #f7768e; tertiary: cool #7dcfff; neutral: ground #24283b; fixed: food-fresh #9ece6a; primary: highlight-light #2959aa (+30 more in the sidecar)
Fonts: Alegreya SC (display, headline, title, figure, label); Alegreya Sans (body)
Spacing: gutter-sm 16px, gutter-md 24px, gutter-lg 32px, section 36px, column-gap 56px, wrap 1360px, margin-column 300px
Radius: xs 4px, sm 6px, md 8px, lg 10px, pill 99px, round 50%
North Star: "The Constant's Almanac"
Rules:
- The Two Themes Rule. The page has exactly two themes, Tokyo Night Storm and Tokyo Night Light.
- The Readable Theme Rule. A theme colour used for text must reach 4.5:1 on that theme's ground.
- The Role Names Rule. Colours are named for the job they do (Ground, Alert, Highlight, Ink), never for the hue they show, so a name holds in either theme.
- The Season Accent Rule. Each season borrows its own hue through a local `--accent`: autumn orange, winter cyan, spring green, summer yellow.
- The Theme Fade Rule. Switching themes cross-fades every colour over 3 seconds, so the change feels like dusk or dawn rather than a flash.
- The Small Caps Names Rule. Anything a player navigates or counts by (chapter, day, timing, table head, progress) is set in Alegreya SC.
- The Two Figures Rule. Running text uses old-style figures.
- The One Bold Rule. One bold phrase per item.
- The Ruled, Not Boxed Rule. Sections are separated by horizontal rules, not by cards or raised panels.
- (+2 more)
Don't:
- Don't add a hand-picked colour, a third theme, or a text colour under 4.5:1 on its theme's ground.
- Don't use the hatch for decoration, emphasis or anything that is not danger.
- Don't show danger by tint alone.
- Don't add drop shadows or raised cards.
- Don't use emoji or a second icon style.
- Don't add a third authored motion.
- Don't show the supplied art in its original colours inside the page, or at an opacity that lets text over it fall below 4.5:1.
- Don't add Klei logos or game art beyond the owner-supplied logo.png.
Map: app.js
Full: .impeccable/design-full.md (read a section when you need its detail)
