# Caasi Technical Architecture (`v34`)

## 1. Zero-Build Dual-PWA Single-Repo Design
Caasi deploys **two independent installable PWAs** from one GitHub Pages repository (`vincent0923/Caasi`, branch `main`) with zero build pipeline:
- **Kid Edition (`index.html` + `manifest.webmanifest`)**: Red C Coin icon, `window.CAASI_APP_EDITION = 'kid'`. Strictly locked to `state.mode = 'child'`, lands on `state.childTab = 'quests'` on every launch, hides all parent management controls, and exposes only a Firebase Cloud Sync modal (`#kid-sync-dialog`).
- **Parent Edition (`parent.html` + `manifest-parent.webmanifest`)**: Blue C Coin icon, `window.CAASI_APP_EDITION = 'parent'`. Dynamically bootstraps the full DOM from `./index.html` (keeping a single source of truth for all screens and modals), defaults to `state.mode = 'parent'`, and provides zero-PIN 1-tap switching between Parent Mode and Kid Mode.

## 2. Script Load Order
1. `caasi-assets.js`: Hydrates the 32 WebP visual assets from `CacheStorage` (`caasi-assets-v1`) or remote bundle; on Kid Edition, schedules `caasi-edition.js` on `DOMContentLoaded`.
2. `caasi-data.js`: Bilingual `I18N`, 7 themes, zones/domains, `DEFAULT_TASKS`, `AudioEngine`, `Juice` FX.
3. `caasi-core.js`: `loadState()`, `saveState()`, Firebase Realtime Database sync (`pullFromCloud`, `pushToCloud`, `connectAndSyncCloud`), decoupled XP/Leveling, and `renderShell()`.
4. `caasi-ui.js`: Parent views, modal handlers, single-currency C Coin redemption & escrow/refund actions.
5. `caasi-edition.js`: Edition enforcement, zero-PIN Parent toggle, Kid Firebase-only modal, iOS/iPadOS safe-area & portrait CSS, App-Icon version badge refresh (PWA + Firebase), bilingual ledger localization, and automatic version checking on open/resume.

## 3. Caching & Auto-Update Strategy (`sw.js`)
- **Two Cache Buckets**:
  - `caasi-v<N>`: App shell HTML/CSS/JS (network-first with cache fallback; purged automatically when `<N>` increments).
  - `caasi-assets-v1`: Long-lived image asset cache (never deleted during routine version refreshes).
- **Auto Version Refresh**: On every app open and foreground resume (`visibilitychange`, 20s throttle), `caasi-edition.js` fetches `./sw.js?vcheck=<ts>` with `{ cache: 'no-store' }`, parses `CACHE_NAME`, and if newer than `APP_VER`, pulls Firebase, clears non-asset caches, updates SW, and reloads cleanly (guarded by `sessionStorage` to prevent reload loops).
- **Manual Force Refresh**: Tapping the `vXX` badge on the bottom-right corner of the App Icon runs `forceRefreshPwaAndFirebase()` (Firebase pull + cache purge + SW update + reload).

## 4. Firebase Realtime Database Sync
- **Endpoint**: `${dbUrl}/starquest_families/${familyCode}.json` (family code is never hardcoded in the public repository).
- **Frequency**:
  - **Push**: Immediate on every mutating action (`saveState(true)`).
  - **Pull**: Every **5 seconds** (`setInterval(..., 5000)`), immediately on boot, immediately on foreground resume (`visibilitychange`), and on manual tap of the cloud icon or App Icon version badge.
- **Conflict Safety**: Blank devices default to `updatedAt: 0`; `connectAndSyncCloud()` checks Firebase first and pulls existing family data before pushing so a fresh device never wipes cloud state.
