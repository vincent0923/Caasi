# Changelog

## v34 (2026-12-05)
- **iPad Portrait & iOS Translucent Status Bar Fix**: Added opaque top safe-area shield (`body::before`) and standalone safe-area top padding so the iOS/iPadOS status bar never overlaps content; added dedicated iPad portrait (`700–1023px`) 2-column quest grid and centered layout.
- **App Icon Version Badge (PWA + Firebase Refresh)**: Moved version badge (`v34`) to the bottom-right corner of the App Icon (visible on both sidebar and mobile/iPad portrait top bar); tapping force-syncs Firebase DB and refreshes PWA cache/SW.
- **Kid Default Landing Page**: Kid Edition now always opens directly onto the Quests (`📋`) tab.
- **Bilingual Ledger Localization**: Dynamically localizes ledger titles & notes (including parent approvals/rejections and preset task names) to match the active app language (`EN` / `中文`).
- **GitHub Docs & QR Codes**: Added scannable SVG QR codes (`docs/qr-kid.svg`, `docs/qr-parent.svg`) and visual architecture/economy diagrams (`docs/dual-edition-overview.svg`, `docs/ccoin-economy-flow.svg`) to `README.md`.

## v33 (2026-12-05)
- **Dual-Edition Split (Same Repo, Two PWAs)**:
  - **Parent Edition (`parent.html`, Blue Icon)**: Full version, boots directly to Parent Mode with zero-PIN 1-tap switching to/from Kid Mode.
  - **Kid Edition (`index.html`, Red Icon)**: Managed version locked to Kid Mode with all parent tools removed and only Firebase Cloud Sync accessible.
- **Auto Version Refresh**: Automatically checks `sw.js` on every app open and foreground resume to refresh to new versions seamlessly.

## v31 (2026-12-05)
- Replaced Home (`🏠`) tab icon with Quests (`📋`) icon.
- Restricted Pocket Money redemption to fixed `$1 / $2 / $5 / $10` buttons only (removed custom amount input).

## v30 (2026-12-05)
- Simplified to single-currency **C Coin** economy: removed 3-asset in-app swap and 2-merchant canvas plaza.
- Direct C Coin requests for Screen Time (`15m = 150`, `1h = 400`, `All Day = 2,500`) and Pocket Money (`100 = $1 AUD`) with instant deduction, kid cancel/refund, and parent approve/reject refund.
- Hardened Firebase multi-device sync (`updatedAt: 0` default, pull-before-push on connect, `cache: 'no-store'`).

## v29 (2026-12-04)
- Slim icon-only left rail (`lg:w-20`), icon-only mobile kid bottom nav, icon-first filter chips, concise quest cards with full instructions inside submit modal.
