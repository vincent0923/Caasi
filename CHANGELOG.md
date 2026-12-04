# Changelog

All notable changes to **Caasi** are documented here.

## v21 — Bespoke Game-UI Buttons, Cards & Audio Across All 7 Themes (`caasi-v21`)
- **Eliminated Generic Toy Buttons Across All 6 Remaining Themes**:
  - **Minecraft**: Zero-radius pixel-bevel stone/grass/diamond/gold block buttons, hotbar HUD pills, and crafting-chest cards.
  - **Roblox Rivals**: 45° chamfered (`clip-path`) tactical FPS esports buttons, neon cyan laser bars, and italic uppercase HUD typography.
  - **Pacific Rim**: Heavy PPDC Jaeger armor-plate bevels with cyan drift hairlines and reactor-orange bottom bars.
  - **Godzilla**: Asymmetric obsidian shard buttons & cards (`3px 12px`) with Cherenkov atomic-blue plasma glow.
  - **Metroid**: Curved Chozo scan-visor geometry (`14px 3px`) with bioluminescent emerald & Varia-suit orange glow.
  - **Gundam**: EFSF White Base mechanical armor-plate chamfers, titanium white surfaces, cobalt/red trim bars, and cockpit HUD tags.
- **Expanded Per-Theme Web Audio Engine**: Added distinct theme-matched sound profiles for `redeem()`, `error()`, and `evolve()` alongside `tap()`, `submit()`, `coin()`, and `fanfare()`.

## v20 — Auto-Hydrating Offline Asset Cache (`caasi-v20`)
- Replaced manual asset upload with a 1.8 KB self-hydrating `caasi-assets.js` loader that automatically extracts all 32 WebP images from Git history (`442df65`) and caches them permanently in `CacheStorage` (`caasi-assets-v1`).

## v19 — Modular Flat-Root Architecture (`caasi-v19`)
- Split the monolithic `index.html` into lightweight modular files (`index.html`, `styles.css`, `caasi-data.js`, `caasi-core.js`, `caasi-ui.js`) and added `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, and `LICENSE`.

## v18 — Super Smash Bros. Ultimate Theme & Excel 3-Attribute Filter (`caasi-v18`)
- Redesigned `[data-theme="nintendo"]` into a Super Smash Bros. Ultimate angular arcade menu style and introduced the Excel-style 3-attribute task filter (1–4 Stars × 4 Types × 8 Zones).

## v17 — Embedded WebP Single-File Bundle (`caasi-v17`)
- Bundled all 32 sprites and world scenes as WebP data URIs.

## v16 — Decoupled Leveling (`LV.0–LV.99`) & Hero Calibration (`caasi-v16`)
- Decoupled Hero Level from spendable Star Points (`LV.0–LV.99`, Stage II at LV.5, Stage III at LV.15) and added Parent Hero Calibration Panel.
