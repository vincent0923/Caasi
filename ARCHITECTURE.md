# Architecture & Data Model

Caasi is a zero-build, flat-root static Progressive Web App designed for GitHub Pages and offline-capable mobile/tablet use.

## 1. Flat-Root Module Load Order

Scripts are loaded in strict sequential order at the bottom of `index.html` (after all `<dialog>` elements so DOM bindings never encounter null references):

```html
<script src="./caasi-assets.js"></script> <!-- 1. window.__CAASI_ASSETS__ (32 WebP data URIs) -->
<script src="./caasi-data.js"></script>   <!-- 2. Static catalogs, I18N, THEMES, AudioEngine, Juice -->
<script src="./caasi-core.js"></script>   <!-- 3. State, migration, cloud sync, leveling, child views -->
<script src="./caasi-ui.js"></script>     <!-- 4. Parent views, modals, delegated events, boot -->
```

All CSS lives in `./styles.css` and is linked in `<head>`. External runtime dependencies are limited to Tailwind CSS Play CDN, Lucide Icons, and `canvas-confetti`.

## 2. Asset Hydration (`caasi-assets.js`)

To eliminate nested `assets/` folder 404 errors while keeping code files lightweight (< 76 KB each):
- All 32 WebP images (7 themes × 3 evolution stages + 2 merchants + 1 treasure chest + 8 16:9 world scenes) are stored in `caasi-assets.js` as `window.__CAASI_ASSETS__`.
- On boot, `hydrateStaticAssets()` in `caasi-data.js` populates `[data-asset]` (`img.src`) and `[data-bg-asset]` (`backgroundImage`) elements from `__ASSETS__`.
- Dynamic renders (Camp Canvas, Theme Shop, Evolution Armory) read URIs via `ASSET_URI(key)`.

## 3. State & Persistence Schema

State is stored under `localStorage` key `starquest_pwa_state_v11` and optionally mirrored to Firebase Realtime Database at `<dbUrl>/starquest_families/<familyCode>.json`.

```json
{
  "mode": "child | parent",
  "lang": { "child": "en", "parent": "zh" },
  "starFilter": "all | 1 | 2 | 3 | 4",
  "domainFilter": "all | study | housekeeping | health | extra",
  "zoneFilter": "all | car | tv_room | dining_kitchen | kid_room | hallway | office | garden | school",
  "profile": {
    "currentPoints": 0,
    "totalXP": 0,
    "masteryXP": 0,
    "baseLevel": 0,
    "completedQuests": 0,
    "bedtimeStreak": 0,
    "weeklyPoints": 0,
    "activeTheme": "nintendo",
    "unlockedThemes": ["nintendo"],
    "selectedFormTier": null
  },
  "tasks": [],
  "submissions": [],
  "redemptions": [],
  "ledger": []
}
```

### Backward-Compatible Migration (`loadState()`)
- Merges saved `profile`, `lang`, and `cloudSync` objects with `getDefaultState()` defaults.
- Refreshes preset task metadata (`stars`, `domain`, `zone`, `zones`, bilingual titles, `subItems`) without overwriting custom tasks or progress.
- Automatically infers `stars` (via `RARITY_TO_STARS`) and defaults `zone` to `'kid_room'` for legacy custom tasks.
- Appends newly added preset quests if missing from existing saves.

## 4. Decoupled Leveling & Evolution Math

- **Level**: `clamp(0, 99, baseLevel + Math.floor(masteryXP / 100))`
- **Mastery XP per approved quest**: `common: +10`, `rare: +25`, `epic: +60`, `legendary: +100`
- **Evolution Tiers**:
  - Stage I: `LV.0–4`
  - Stage II: `LV.5–14`
  - Stage III: `LV.15+`
- Parents can directly calibrate `baseLevel`, `currentPoints`, and `completedQuests` in **Gear Room**.

## 5. Service Worker Strategy (`sw.js`)

- Pre-caches all flat-root files (`./`, `./index.html`, `./styles.css`, `./caasi-assets.js`, `./caasi-data.js`, `./caasi-core.js`, `./caasi-ui.js`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`) under `CACHE_NAME` (currently `caasi-v19`).
- Uses **network-first with cache fallback** for same-origin `GET` requests, pruning older cache buckets on `activate`.

## 6. UI & Accessibility Conventions

- Native `<dialog>` elements are opened with `showModal()` and placed strictly before script tags; background scroll under modal dialogs is prevented via `html:has(dialog:modal) { overscroll-behavior: contain; }`.
- Filter dropdown toggles use native `<button>` elements with `aria-expanded` state and live item counts.
- Animations respect `@media (prefers-reduced-motion: reduce)`.
