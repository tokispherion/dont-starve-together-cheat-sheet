---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: index.html (first-year cheat sheet)

Mode: operate. Glanced at on a second monitor beside the running game; the player sets the day, reads what is coming, and ticks provisions.

Constraints: static HTML/CSS/vanilla JS; light and dark themes (Tokyo Night Light / Tokyo Night Storm) behind a switch with a 3s cross-fade; each theme's colours sit in one `--tn-*` block; food freshness colours fixed; all existing content and features stay (day tracker, saved checklists, progress, nav, reset).

## Direction contract

THESIS: The first year as a farmer's almanac for the Constant: a ruled day-strip with moon phases on top, each season a chapter of provisions beneath. It refuses the docs-sidebar-plus-cards page every game guide ships.

OWN-WORLD: A ground from the active Tokyo Night theme (Storm navy or Light paper), ruled hairlines instead of boxes, ink text, highlight-coloured moon glyphs drawn in SVG. Alegreya SC small caps for chapter heads and table labels, Alegreya Sans for reading with old-style figures in running text; day numbers (strip, day field) use lining tabular figures because they are read at a glance in a column, where old-style figures' uneven heights slow scanning. Danger is hatched (diagonal rule), never only tinted. No emoji: one authored line-icon set.

STORY: The player sees today on the strip, the next moon, boss and season with days hence, and the current season's chapter open below. They tick provisions, step or click a day, and open other chapters or the reference tables when needed.

FIRST VIEWPORT: Sticky masthead: title, chapter nav, day stepper. Below it, a full-width almanac strip of 21 days with moon glyphs, today marked, boss days hatched, season starts labelled; each day is clickable. Under the strip, two columns: the open current-season chapter (left, wide) and a "Coming up" margin column (right) with days-hence rows and the leave-base check. Primary action: ticking provisions and setting the day.

FORM: Farmer's almanac, position 1 of the ordered list (Impeccable's pick). seed:725fcd8ef1bf4aee

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature interaction: the strip is the day control; changing the day slides the strip so today settles under its marker (the first authored motion, ease-out; the moon's parallax drift behind the page is the second).
