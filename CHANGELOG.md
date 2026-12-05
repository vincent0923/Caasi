# Changelog

All notable changes to **Caasi** are documented here.

## v22 — 3-Asset Wealth & Exchange, Restrained Quest UI & Tap-to-Refresh Version Badge (`caasi-v22`)
- **Three Visible Kid Assets (`★ Points`, `🎮 Screen Time`, `💵 Pocket Money`)**:
  - Top HUD pill and **Wealth / 财富营地** view display all 3 live balances side by side (`100★ ⇄ 10 min ST ⇄ $1 AUD`).
  - Free lossless 3-way in-app exchange (`Points ⇄ Screen Time ⇄ Pocket Money`) with instant updates and ledger history.
  - **Parent-Approved Spend Flow**: Kid submits Screen Time / Pocket Money spend requests to Parents; balance is reserved against double-spending and **only deducted once Parents tap Approve** (and fulfilled offline); Reject leaves balance intact.
  - Parent **Hero Calibration Panel** now supports calibrating Screen Time (`min`) and Pocket Money (`$AUD`) alongside Points and Level.
- **Restrained Quest Card Design (Zero Dopamine Rainbow Clutter)**:
  - Replaced multi-colored competing badges and mixed checkmark colors with **one single subtle left color-code bar** per quest type, calm neutral metadata, and **one unified checkmark button color (`✓`)**.
- **Subtle Top-Right Version Badge (`v22`) + Auto-Update**:
  - Added a low-contrast `v22` pill in the top-right corner; tapping it clears code caches (preserving `caasi-assets-v1` images), updates the Service Worker, and forces a cache-busted reload inside standalone PWA mode.
  - Added `updateViaCache: 'none'`, `visibilitychange` update checks, and automatic `controllerchange` reload so opening the PWA never stays stuck on stale versions.

## v21 — Bespoke Game-UI Buttons, Cards & Audio Across All 7 Themes (`caasi-v21`)
- Replaced generic toy buttons across Minecraft, Roblox Rivals, Pacific Rim, Godzilla, Metroid, and Gundam with theme-authentic geometry, HUD styling, and expanded per-theme Web Audio sound profiles.

## v20 — Auto-Hydrating Offline Asset Cache (`caasi-v20`)
- Replaced manual asset upload with a 1.8 KB self-hydrating `caasi-assets.js` loader that automatically extracts all 32 WebP images from Git history (`442df65`) and caches them permanently in `CacheStorage` (`caasi-assets-v1`).

## v19 — Modular Flat-Root Architecture (`caasi-v19`)
- Split the monolithic `index.html` into lightweight modular files (`index.html`, `styles.css`, `caasi-data.js`, `caasi-core.js`, `caasi-ui.js`) and added `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, and `LICENSE`.

## v18 — Super Smash Bros. Ultimate Theme & Excel 3-Attribute Filter (`caasi-v18`)
- Redesigned `[data-theme="nintendo"]` into a Super Smash Bros. Ultimate angular arcade menu style and introduced the Excel-style 3-attribute task filter (1–4 Stars × 4 Types × 8 Zones).
