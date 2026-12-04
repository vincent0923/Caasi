# Caasi — Family Quest PWA

> Gamified family chores, habits, and reward-economy Progressive Web App built for kids and parents — zero build step, flat-root static deployment, bilingual (English / 简体中文), and offline-ready.

**Live App:** [https://vincent0923.github.io/Caasi/](https://vincent0923.github.io/Caasi/)  
- Kid Adventure shortcut: `https://vincent0923.github.io/Caasi/?role=kid`  
- Parents' HQ shortcut: `https://vincent0923.github.io/Caasi/?role=parent`

---

## Highlights

- **Bilingual Independent Role UI**: Kid Adventure defaults to **English**; Parents' HQ defaults to **Simplified Chinese (简体中文)** with playful game-localized copy. Both roles can switch languages independently at any time.
- **7 Unlockable Worlds & Themes**:
  - **Super Nintendo Bros.** (default, Super Smash Bros. Ultimate angular arcade menu style with diagonal speed stripes, `skewX` skewed buttons, and crimson/gold/cobalt high-contrast palette)
  - **Minecraft**, **Roblox Rivals**, **Pacific Rim**, **Godzilla**, **Metroid**, **Gundam** (500 ★ each, with dedicated world backdrops, Web Audio sound effects, particle confetti, and 3-stage evolving hero sprites)
- **Decoupled Leveling (`LV.0–LV.99`) & 3-Stage Hero Evolution**:
  - **Star Points (`★`)** are spendable currency for Screen Time, Pocket Money, and Themes.
  - **Hero Level (`LV.0–LV.99`)** never drops when spending points — it grows strictly from completed quest count and habit quality (`Common +10`, `Rare +25`, `Epic +60`, `Legendary +100` Mastery XP; 100 Mastery XP per level).
  - Hero sprites evolve visually at **LV.5 (Stage II)** and **LV.15 (Stage III)** with an Armory selector and unlock celebration.
- **Excel-Style 3-Attribute Task Filter**:
  - Every quest carries **3 attributes**: **Stars (1–4★)**, **Type** (`Study / 学习`, `Chores / 家务`, `Health / 健康`, `Activities / 课外活动`), and **Zone** (`Car`, `TV Room`, `Dining & Kitchen`, `My Room`, `Hallway`, `Office`, `Garden`, `School`).
  - Tap **⭐ Stars ▾ / 🏷️ Type ▾ / 📍 Zone ▾** to open live-counted dropdown filters with `AND` combination logic and one-tap reset.
- **Interactive Merchant Camp & Weekly Chests**:
  - Walkable HTML5 Canvas camp plaza with Time Wizard (Screen Time) and Gold Coin Merchant (`$AUD` Pocket Money), plus weekly Silver (1,500 ★) and Gold (2,400 ★) progress chests.
- **Parents' HQ**:
  - Protected by a 6-digit PIN gate (with lockout protection and custom security-question reset).
  - **Stamp Desk**: Review kid submissions with optional Before/After photos, adjust points in `±100 ★` steps, and pass pending approvals between Dad and Mum ("踢皮球").
  - **Surprise Drop**: Instant ad-hoc rewards and upkeep awards.
  - **Quest Board**: Add, edit, pause, or customize quests (bilingual titles, stars, type, zone, deadline, photo policy, points).
  - **Gear Room**: Hero Calibration Panel (`LV.0–99`, Star Points, Completed Quests, Reset to LV.0), optional Firebase Realtime Database sync, and `ntfy.sh` / Webhook push notifications.

---

## Repository Structure (Flat-Root, Zero Subfolders)

Caasi intentionally keeps all files flat in the repository root so static hosts (GitHub Pages) and mobile editors avoid nested path or case-sensitivity 404 issues:

| File | Role |
| --- | --- |
| `index.html` | App shell, HUD, navigation, and all native `<dialog>` modals |
| `styles.css` | CSS variables and styling for all 7 themes, animations, and mobile safe-area rules |
| `caasi-assets.js` | Bundled dictionary (`window.__CAASI_ASSETS__`) of all 32 WebP sprites, merchants, chest, and world scenes |
| `caasi-data.js` | Bilingual `I18N` dictionary, `THEMES`, `QUEST_ZONES`, `QUEST_DOMAINS`, `DEFAULT_TASKS`, Web Audio `AudioEngine`, and `Juice` FX |
| `caasi-core.js` | State management, `loadState()` migration, Firebase sync adapter, decoupled level/evolution logic, and child views |
| `caasi-ui.js` | Parent views (Stamp Desk, Surprise Drop, Quest Board, Loot Claims, Gear Room), modal controllers, event delegation, and boot |
| `sw.js` | Service Worker (`caasi-v19`) with network-first caching and offline fallback |
| `manifest.webmanifest` | PWA manifest for standalone Home Screen installation |
| `icon-192.png`, `icon-512.png` | PWA app icons |

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for detailed technical design and data schemas.

---

## Install as a Mobile / iPad PWA

1. Open [https://vincent0923.github.io/Caasi/](https://vincent0923.github.io/Caasi/) (or append `?role=kid` / `?role=parent` for a role-specific shortcut).
2. **iOS / iPadOS (Safari)**: Tap **Share → Add to Home Screen**.
3. **Android (Chrome)**: Tap **Menu (⋮) → Install app / Add to Home screen**.

---

## Optional: Cross-Device Sync & Instant Push Notifications

By default, Caasi runs 100% locally in `localStorage` with zero external backend required.

- **Firebase Realtime Database Sync**: In **Parents' HQ → Gear Room**, enter your Firebase Realtime Database URL (`https://<project>-default-rtdb.firebaseio.com`) and a shared Family Sync Code on both parent and kid devices to sync quests, photos, and balances automatically.
- **Instant Push Alerts (`ntfy.sh` / Webhook)**: Configure a shared family `ntfy.sh` topic (plus optional Dad/Mum private topics for handoff alerts) or an HTTPS webhook URL in **Gear Room**.

---

## Local Development

No build step or bundler is required. Serve the repository root over any local static HTTP server:

```bash
python3 -m http.server 8080
# Open http://localhost:8080/
```

Before committing changes:
1. Run `node --check caasi-data.js caasi-core.js caasi-ui.js sw.js` to verify zero JS syntax errors.
2. Keep all `<dialog>` elements placed **before** `<script>` tags in `index.html`.
3. Bump `CACHE_NAME` in `sw.js` whenever updating cached assets.

---

## Security & Privacy

- All family data stays in your browser's `localStorage` unless you explicitly configure your own Firebase Realtime Database URL.
- Never display or hardcode parent PIN hints or recovery answers in visible UI or public documentation. Change the initial 6-digit PIN inside **Parents' HQ → Gear Room** on first setup.

---

## License

Released under the [MIT License](./LICENSE).
