# Changelog

All notable changes to **Caasi** are documented here.

## v19 — Modular Flat-Root Architecture (`caasi-v19`)
- **Modularized Flat-Root Layout**: Split the monolithic `index.html` into lightweight flat-root files (`index.html`, `styles.css`, `caasi-data.js`, `caasi-core.js`, `caasi-ui.js`) plus a standalone static image bundle (`caasi-assets.js`) with zero subfolders.
- **Service Worker (`caasi-v19`)**: Pre-caches all modular root files and `./caasi-assets.js` for reliable offline PWA support.
- **Accessibility Polish**: Added `aria-expanded` state to the 3 Excel-style filter toggle buttons.
- **Repository Documentation**: Added `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, and `LICENSE`.

## v18 — Super Smash Bros. Ultimate Theme & Excel 3-Attribute Filter (`caasi-v18`)
- **Nintendo Theme Overhaul**: Redesigned `[data-theme="nintendo"]` into a Super Smash Bros. Ultimate angular arcade menu style (`#151821` diagonal speed-stripe backdrop, `skewX(-7deg)` buttons, thick black comic borders & hard shadows, Smash crimson `#E60012` / gold `#FFD100` / cobalt palette).
- **Excel-Style 3-Attribute Task Filter**: Added 1–4 Stars × 4 Types (`Study`, `Chores`, `Health`, `Activities`) × 8 Zones (`Car`, `TV Room`, `Dining & Kitchen`, `My Room`, `Hallway`, `Office`, `Garden`, `School`) with live-counted dropdown headers, `AND` combination filtering, and one-tap Reset.
- **Expanded Preset Quest Catalog**: Added Health quests (`Finish Daily Bottle of Milk`, `In Bed by 9:30 PM`), Activities quests (`WuKong Online Class`, `WuKong After-Class Homework`, `Piano Lesson & Practice`, `Focused Tennis Practice`), and Garden chores (`Help Sweep the Garden`), with automatic `loadState()` migration and Parent Task Editor support.

## v17 — Embedded WebP Single-File Bundle (`caasi-v17`)
- Eliminated the `assets/` subfolder by converting all 32 sprites and world scenes to WebP and bundling them into `caasi-asset-bundle` JSON, eliminating path/case-sensitivity 404s.

## v16 — Decoupled Leveling (`LV.0–LV.99`) & Hero Calibration (`caasi-v16`)
- Decoupled Hero Level from spendable Star Points (`baseLevel + floor(masteryXP / 100)`), with Stage II evolution at `LV.5` and Stage III at `LV.15`.
- Added Parent **Hero Calibration Panel** in Gear Room (`LV.0–99`, Star Points, Completed Quests, and one-tap Reset to LV.0 Starter Village).
- Fixed dialog placement order so all `<dialog>` elements precede `<script>` tags.
