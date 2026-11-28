# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and vanilla JavaScript, no build step. Deployed to GitHub Pages from `main` (root) at https://tokispherion.github.io/dont-starve-together-cheat-sheet/.

## Users

The owner and the friends they play Don't Starve Together with, some of them new to the game. They are mid-game: the sheet sits on a **second monitor** beside the game and gets glanced at between actions, not read start to finish.

## Product Purpose

A season-by-season plan for surviving the first in-game year of Don't Starve Together. It tells a player what to gather, build and prepare next, and how to handle each season's threats and bosses. Success: a player can find what matters right now in a couple of seconds and get back to the game.

## Positioning

A personal, opinionated first-year route rather than a wiki. It knows what day it is (day tracker), what is coming next (full moon, Deerclops, season change), and what the player has already done (saved checklists).

## Operating Context

- Viewed on a second monitor next to the running game, usually at desktop width. Phone width must still work.
- Glanced at in short bursts, often mid-fight or at dusk, so the current season and the next danger must be findable instantly.
- The player updates the day number and ticks items as they go. Progress lives in that browser's localStorage.

## Capabilities and Constraints

- Content source: `first-year-cheat-sheet.md`. The page in `index.html` is the published copy, and edits go there.
- Features that must stay: the day tracker (season, day of season, upcoming events), checklists saved per browser with per-section progress, section navigation that stays visible, and a reset control.
- Two themes with a switch in the masthead: Tokyo Night Storm (dark) and Tokyo Night Light (light). A first visit follows the system setting; a choice is saved per browser. Theme changes cross-fade over 3 seconds (instant under reduced motion).
- Each theme's colours live in one block of named Tokyo Night colours (`--tn-*`) in `styles.css`. Every colour role maps onto them, so a theme changes in one place.
- In-game food freshness colours stay green, orange and red to match the game, taken from each theme's own green, orange and red.
- Day numbers depend on world settings and are guidance, not guarantees.

## Brand Commitments

- Themes (user-chosen, binding): Tokyo Night Storm (dark) and Tokyo Night Light (light), with colours from the official enkia/tokyo-night-vscode-theme files.
- Voice: plain, direct, second person ("Mine the gold…", "Don't fight anything yet").
- Unofficial fan guide. The owner supplied `logo.png` (Klei's Don't Starve Together artwork of Wilson and Willow) and chose to use it for the tab icon, masthead, page art and share image. No other Klei logos or game assets.

## Evidence on Hand

- Real content: `first-year-cheat-sheet.md`. Art: only the owner-supplied `logo.png` (derived crops and a WebP are generated from it). No other art should be invented.

## Product Principles

1. Glanceable first. What matters now must be readable in about two seconds from a second monitor.
2. Know where the player is. The day, the season and the next threat lead everything else.
3. Danger is never subtle. Warnings and boss info must stand apart from routine tasks.
4. One source of colour per theme. A theme changes only in its `--tn-*` block.
5. Calm by default. Long sessions next to a dark game call for low glare and restrained motion.
