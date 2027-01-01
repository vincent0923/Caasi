# Caasi: how it is built

Static PWA: plain HTML/CSS/JS, no build step, no npm dependencies. GitHub Pages serves `main`.
Styles, icons and confetti ship with the app. From other sites it loads only Google Fonts, the pictures of the archived themes (section 6) and the weather (section 9).

## 1. Two editions, one codebase

| | Kid | Parent |
| --- | --- | --- |
| Entry | `index.html` | `parent.html` |
| `window.CAASI_APP_EDITION` | `kid` | `parent` |
| Start screen | child mode, Quests tab | parent mode |
| Mode switch | none | one tap, no PIN |

`index.html` holds all the markup. `parent.html` fetches it, strips its scripts, injects the body, then loads the modules in order.
Both editions share one origin, so in the same browser profile they also share `localStorage`.

The two manifests have scopes that do not overlap (`./index.html` and `./parent.html`), so phones install two apps; `index.html` therefore renames the address `/Caasi/` to `/Caasi/index.html`. Do not change their `id`: installed apps are recognised by it.

## 2. Modules and load order

| Folder | Files |
| --- | --- |
| `src/core/` | boot, vendor, assets, data, themes, core, ui, edition, redeem, adaptive; `styles.css`, `vendor.css` |
| `src/farm/` | sound, music, keeper, weather |
| `src/kid/` | kid, talk (the Parent Edition loads them too) |
| `src/parent/` | parent-oura, parent-tools (Parent Edition only) |

This document names files without their folder.

Order matters: later files wrap or replace globals defined earlier. `caasi-boot.js` runs in the head (section 11), `caasi-vendor.js` before everything else.

1. `caasi-assets.js`: loads the 32 images of the archived themes (section 6).
2. `caasi-data.js`: `I18N`, an empty `THEMES`, `BASE_THEME` (offline fallback), `QUEST_ZONES`, `DEFAULT_TASKS`, `STORAGE_KEY`, `AudioEngine`, `Juice`.
   Then `caasi-sound.js` and `caasi-music.js` (section 10) and `caasi-themes.js`: fills `THEMES` from the last download, then from `themes/` on the site (section 7).
3. `caasi-core.js`: `state`, persistence, cloud sync and merge, levels, `renderShell()`, the themes view.
4. `caasi-ui.js`: original parent views, dialogs, global click handler, boot, pairing link.
5. `caasi-edition.js`: edition rules, `APP_VER`, caps, extra preset tasks, auto-update, ledger translation.
6. `caasi-redeem.js`: parent direct redeem, kid equivalent-value view, reward settings.
7. `caasi-parent-oura.js`: current parent UI. Parent Edition only; `index.html` does not load it.
8. `caasi-adaptive.js`: Adaptive Engine and its sync.
   Then `caasi-keeper.js`: the keeper's mood, the moving stage scene, UFO, prizes, the daily coins and the parent cards (sections 4 and 8), and `caasi-weather.js` (section 9).
   Then `caasi-kid.js`: quests, check-in and wins pages, celebrations and the evening reminder (section 13), and `caasi-talk.js`: Talking Chad (section 14).
9. `caasi-parent-tools.js` (parent only): AI task import/export and file backup/restore. Imported text is validated in `planImport()`; a new task field must be added there and in `toSimple()`/`applyFields()`. A new family-config field must be added to `BACKUP_FIELDS`.

Where the live version of a function comes from:

| Function | Defined in | Replaced or wrapped by |
| --- | --- | --- |
| `renderShell` | core | wrapped by edition, redeem, parent-oura, keeper, kid |
| `renderChildQuests`, `renderChildTodayReview`, `renderChildHistory` | kid | – |
| `renderParentApprovals`, `renderParentAdhocAndAward` | parent-oura | – |
| `renderParentSettings` | parent-oura | wrapped by parent-tools (themes, backup) |
| `renderChildThemes` | core | wrapped by keeper (wardrobe) |
| `renderParentTasks` | parent-oura | the list (zones, `openSortDialog()`), wrapped by adaptive, keeper and weather, which fill the economy and farm pages. Zones, AI import and long presses are in parent-tools |
| `renderParentRedemptions` | redeem | – |
| `pushToCloud`, `getLiveTaskPoints` | core | wrapped by adaptive |
| `pullFromCloud` | core | wrapped by adaptive and keeper |

Parent tabs have sub pages: `SUBS` in parent-oura, `parentSub(tab)` tells which one is open, `openParentSub(tab, page)` opens one. The daily page comes first; new settings belong on a later one. Settings is a list of pages (`SETTINGS`).

`renderMainView()` finds the view of a tab in the `VIEWS` table (core) by name, so a later file only has to define the global.

`vendor.css` (Tailwind classes in use) and `caasi-vendor.js` (Lucide icons in use, canvas-confetti) are generated. After using a new Tailwind class or icon run `node tools/vendor.mjs`; `release.mjs check` reports when that was forgotten. Class names must appear whole in the source: `grid-cols-${n}` is not found.

## 3. State

One global `state`, stored in `localStorage` under `starquest_pwa_state_v11`.

- **Family config**: `kids`, `deviceBindings`, `tasks`, `zones`, `redeemAssets`, `adaptiveEngine`, `keeper`, `categoriesVersion`, `ufoChanges`, `ufoRuns`, `pixelLock`, `farmer` (`aunt` or null), `music`, `releasedThemes` (archived themes a parent put into the kid's shop), `deletedTaskIds` (built-in tasks a parent deleted; without the list they would be added again).
- **Per kid**: `kidData[kidId]` = `{ profile, submissions, redemptions, ledger, updatedAt, forceResetAt }`.
- **Active kid**: `state.profile`, `submissions`, `redemptions` and `ledger` mirror the active kid's bucket. `commitActiveKidState()` writes them back; `loadActiveKidIntoState()` reads them.
- **Derived**: `weeklyPoints`, `weeklyClaimedIds` and `unlockedThemes` are recalculated from the ledger and submissions by `syncDerivedProgress()`. Do not write them directly. A manual reset sets `weekResetAt`.
- **Local only**: UI filters, language, notification settings, `cloudSync`. The device ID is stored separately in `caasi_device_id_v1`.

Lifecycles:

- Submission: `pending` → `approved_unclaimed` → `claimed`, or `pending` → `rejected`. Points are added when the kid **claims**, not on approval. Until then a parent can change or take back the reward (`changeAward()` in parent-tools); `editedAt` decides which copy wins a merge.
- Redemption: parent redeem writes `fulfilled` directly. The other statuses exist only for pre-v40 requests.

Levels use `baseLevel + floor(masteryXP / 100)`, capped at 99. Mastery per quest follows its coins (`getMasteryGain`: coins / 8, from 10 to 100). Submissions from before v74 carry `rarity` and keep the value of that time. Spending never lowers the level.

Eating tasks (`domain: 'health'`) use a diminishing price: `getRepeatInfo()` and `applyRepeat()` in core, applied last in `getLiveTaskPoints()`, on top of any adaptive price. It is derived from the kid's submissions and never applies while `state.mode === 'parent'`.

Task categories (`domain`): `study`, `housekeeping`, `health` (shown as Eating) and `active` (Sleep & Sport). `upgradeTaskDomain()` converts v57 tasks; `upgradeCategories()` saves that once per family from a parent device.

Gift themes are unlocked by `profile.giftsClaimed`, themes with `free` for everyone; `syncDerivedProgress()` adds both to `unlockedThemes`, plus bought ones (ledger entry `L-THM-…` or the theme's badge). Everything else is locked; a locked `activeTheme` falls back to `DEFAULT_THEME` (pixel Chad).

Hero forms: themes without their own `level` values share LV.0/5/15 and `profile.selectedFormTier`. The others store the pick in `profile.formTiers[themeId]`. `null` follows the level. Go through `getEvolutionInfo()`, `getDisplayTier()`, `getChosenTier()` and `setChosenTier()`.

## 4. Cloud sync (Firebase Realtime Database over REST)

| Path under `/starquest_families/` | Content | Written by |
| --- | --- | --- |
| `{code}` | family config, including every task with its points and cap | parent |
| `{code}/adaptiveEngine` | Adaptive Engine config | parent |
| `{code}_kids/{kidId}` | one kid's bucket | kid and parent |
| `{code}_devices/{deviceId}` | device label, last seen | kid |

There is no login; the family code is the only secret the app uses. Recommended rules: `docs/firebase-rules.json`. The deployed rules live in the Firebase console.

`saveState(syncCloud, pushAllKids, scope)`:

| `scope` | Pushes |
| --- | --- |
| `auto`, `kid` | the active kid's bucket, merged with the remote copy first |
| `config` | family config only (parent) |
| `all` | both |
| `kid_force` | the bucket, overwriting remote and setting `forceResetAt` |

A task, cap, zone or kid-list change **must** use `config`, or it never leaves the device.

- **Pull**: at boot, every 5s, and on return to the foreground. Paused while the user is typing, a dialog is open or the app is in the background. A poll reads only the `updatedAt` of the config and of each bucket, and downloads what is newer. Anything written to these paths must therefore raise `updatedAt`.
- Rules, reasons and how to test them: `docs/sync-guide.md`, `docs/runbooks/testing.md`.
- **Clock**: never use `Date.now()` for data. `familyNow()` / `familyDate()` follow the clock of the database (`syncClock()` writes a server timestamp to `{code}_clock` every 5 minutes at most). `stamp()` makes the time of a record, always after the last calibration or reset; `nextTime(prev)` a mark later than the previous one. Day and week borders still use the time zone of the device.
- **Versions**: `nextVersion(...seen)` is higher than every version seen, and its fraction differs per device. "News" means a *different* version, not a newer time.
- **Conditional writes** (`readTagged`, `writeTagged`): read with `X-Firebase-ETag`, write with `if-match`. Status 412 means the copy changed meanwhile: read, merge, write again. Without tag support the app writes plainly and repairs lost changes at the next poll.
- **A device that has never read a kid** (`cloudAt` undefined) never brings its own balance into the merge, only its new records.
- **Kid write** (`pushKidBucketToCloud`): read, merge, write, one at a time. The bucket keeps `cloudAt` (version last seen) and `dirty` (has something the cloud lacks); both stay on the device. A pull that finds something missing in the cloud, or `dirty` after being offline, sends again.
- **Same action on two devices** must give the same record: ledger ids are derived from what is paid (`L-<submission>`, `L-REJ-<redemption>`, `L-THM-<theme>`, `L-UFO-<day>`), everything else uses `uid()`.
- **Queue**: `inConfigQueue()` keeps reading and writing the config apart on one device. Filling in defaults on a cloud family must not touch `state.tasks`, it would count as a parent's change.
- **Test**: `SUITES=chaos,chaosplain node tools/smoke.cjs` lets four devices with wrong clocks act at random on a bad network. `CHAOS=<seed>` repeats a run.
- **Config merge** (`takeConfig`, `merge3`): `state.configBase` is the last cloud copy. What changed here since then is merged field by field into the new one; if both changed the same field, the later save wins. `writers` holds the last version of each parent device: if a device finds an older version of itself there, its last change was written over and is joined in and sent again. The version is `state.configUpdatedAt`, in the cloud `{code}/updatedAt`. `state.updatedAt` tracks kid activity only, so never compare it with the config. Nothing pushes config at boot, with one exception: `addZoneTasks()` upgrades a family once, after a parent device has pulled a config without `zoneTasksVersion`. Follow this pattern to add tasks to existing families; `DEFAULT_TASKS` alone does not reach them.
- **Kid merge** (`mergeKidBuckets`): submissions and redemptions by ID, furthest status wins; ledger is a union by ID. The balance starts from the newer side and adds ledger entries found only on the other, so every balance change needs a ledger entry with a unique `id`.
- `calibratedAt` makes the merge ignore ledger entries older than a manual calibration.
- **Buttons that move coins** (`HOLD` in `caasi-kid.js`) need a long press; a tap shows `data-hint`. Scripts and tests may still use `.click()`.
- **UFO**: `ufoDays(kidId, from, count)` computes the days from family and kid. Saved are only the days a parent switched (`ufoChanges`), `ufoRuns` (`<kid>/<day>/<n>`: a parent switched today on again, so it comes once more) and `profile.ufoSeen` (the day plus n/100). It comes from 19:00 (`UFO_FROM`) until the farmer goes to bed. Parents see and tap the days in `ufoCard()`; never show them in the Kid Edition.
- **Outfits**: chasing the UFO away pays no coins. The prize falls into the chest: every victory adds `L-UFO-<day>[-<n>]` with `gem: 1`, a third of an energy gem. `joinGems()` turns every three into `L-UFO-GEM<k>` with `box`, chosen by `dice()` from what is left (`prizesLeft()`); it also runs after a pull, for pieces won on two devices. Before v75 every victory had a `box`. Opening it (`claimPrize()`) adds `…-GOT` with `prize`; a parent taking it back adds `…-BACK`, or `…-GOT-OFF` when the kid had opened it already. A parent can also put a prize there: `L-BOX-<prize>-<n>`. `ownedPrizes()` reads from these entries what a kid has; `profile.outfits` is only a copy, never add or remove there alone. Parents do it in `looksCard()` (Settings > Themes and prizes). The entries are only ever added, so devices cannot disagree; opened beats taken back. `pendingPrizes()` lists what is in the chest, the kid never sees what it is before. `profile.outfits` is derived from `prize`, `profile.outfit` is the one he wears.
- **What the UFO takes**: `visit()` in `scene3d.js` looks around for 45 s, pulls one animal or farm thing (`LOOSE`, never a tree) up for 15 s and flees for 20 s. It never flies straight for long (`jink()`), and a tap beside it makes it dart away (`dodge()`). After a hit nothing hurts it for `SHIELD` seconds and it darts about. Three hits (`ufoTap()`) at any moment of these 80 s start `fight()`; from then on no clock counts and it stays until the rocket has hit. What it was pulling or carrying sinks back, no coins. If it gets away the scene calls `took(id)`: ledger entry `L-UFO-<visit>-TAKE` with `took` and up to 50 coins. Chasing it away returns nothing. The jail on the stage (`jailBtn`, `drawJail()` in `caasi-keeper.js`) lets the kid pick a thing and an important task: the submission carries `rescue`, the id of the `-TAKE` entry. Once it is approved, `comesHome()` lists it from the next opening on (`openedAt`), the scene plays `bringBack()`, and `returned(id)` adds `…-TAKE-HOME` with the same coins (not counted as earned). A refused request frees nothing and can be repeated. `missingThings()` lists what is gone and goes to the scene as `gone`. Hit test: `touches()` in the scene (ship, ring, last 0.1 s), called by `hitUfo()` on `pointerdown`; `impact()` is the feel of a hit. Ids: `hen0`–`hen4` and `farm.pieces` (`tree0`, `can0`, …), so do not reorder them. Never taken: the farmer, Chad, barn, campfire, the prize egg.
- **Pixel theme lock**: `state.pixelLock` (family config) is the time a parent locked `chad`. The prize `chad/<pixelLock>` opens it again, so an older win does not count for a new lock. `pixelLocked()` tells; meanwhile `chad_poly` is the default.
- A kid device not bound to a kid does not push when the family has several kids.

## 5. Adaptive Engine

`computeAdaptiveProposal()` looks at up to 50 recent kid requests, weighting recent ones more, and compares each task's share with what its cap would predict. Neglected tasks go up and popular ones down, in steps of 25 C.

| Strength | Range |
| --- | --- |
| gentle | 0.75–1.30× |
| balanced (default) | 0.60–1.50× |
| strong | 0.45–1.75× |

The analysis always runs; `adaptiveEngine.auto` says whether its suggestions are used without asking.

- **Manual** (default): the card counts the suggestions, the parent opens the review and picks.
- **Auto**: `autoReview()` runs after a pull on a parent device, once per kid and local day (`autoAt`). Each price moves one step (about a tenth, at least 25 C) towards the suggestion. Days on which no parent opened the app are made up for, up to 7. It needs 3 claims. A price turned down in a review (`skipped`) stays.
- A review by hand applies the whole change at once in both modes. Switching to Manual keeps the prices; "Back to the set prices" removes them.

The proposal is always worked out from `basePoints`, so applying repeatedly never compounds. The review shows only the difference from the prices in force (`compareWithLive()`).

Prices in force are stored per kid in `adaptiveEngine.appliedByKid`; `basePoints` stays untouched, and changing it voids that task's adjustment. The homework ladder (`DDL-HW`) is excluded. Read the effective price with `getLiveTaskPoints(task)`. Kid devices never write any of this.

## 6. Caching and updates

- `caasi-v<N>`: app shell, **cache first**, so the app opens without waiting for the server. All files of a version are stored together at install; the install fails (and is tried again) while the server still hands out pages of an older version. Old versions are deleted on activate.
- `caasi-fonts-v1`: Google Fonts, cache first. The page does not wait for them.
- `caasi-assets-v1`: image bundle, kept across versions. On first run it is extracted from an old `index.html` pinned to commit `442df65` on raw.githubusercontent.com. **Rewriting git history or renaming the repo can break images on new devices.**
- On open and on return to the foreground, `autoCheckAppVersion()` compares `APP_VER` with `CACHE_NAME` in the live `sw.js` and reloads if they differ, once per version per session. If a release leaves the two out of step, clients reload needlessly, so always bump with `tools/release.mjs`. It waits until the new service worker has stored its files; `controllerchange` calls it again.
- Tapping the `vXX` badge forces a cloud pull, clears the shell cache and reloads.

## 7. Themes

Every theme is data in `themes/<id>/`; the app holds no theme-specific code. Format and publishing: `themes/README.md`.
`caasi-themes.js` reads `themes/index.json` at boot, on foreground and every 10 minutes and downloads only themes whose `rev` changed. Definitions and CSS are kept in `localStorage` (`caasi_themes_v1`), images in the `caasi-themes-v1` cache; `sw.js` keeps that cache across app versions. Invalid themes are skipped and the last good copy stays. An unknown `activeTheme` shows the base theme without changing the profile. Parent screens always use the base theme.

## 8. The keeper

`getKeeperState()` derives everything from `state.keeper` (family config) and the submissions; the mood is never stored.

- Important = enabled and (`task.critical` or its category is in `keeper.cats`). Each counts 1, `critical` ones 2. Tasks have no stars since v74 (`upgradeCategories()` removes them).
- Daily target = pace share (20 / 33 / 50 %) of all important tasks possible per day.
- Per day with r = done / target: +20·r² (at most +40), and at the end of a day under target −100/21 · min(1, 2·(1−r)). Three weeks below half means caught; mood 20 frees.
- Mood 75+ kind, 50+ hungry, below evil. `keeper.since` restarts the count; changing categories or ending a pause sets it.
- `chargeKeeperDays()` runs only in the Kid Edition after a successful pull. Ledger id `L-KEEPER-<day number>` makes each day chargeable once across devices; at most 7 days back, never below zero.
- The stage is drawn by the theme's own script (`scene.live`, source `tools/theme-art/scene3d.js`, for the pixel theme also `tools/theme-art/pixel/`, interface in `themes/README.md`). `caasi-keeper.js` loads it, passes mood, form and chest state on every render, and moves the invisible hero, keeper and chest buttons along with the figures. It pauses while hidden or behind a dialog and restarts if the phone drops the graphics context.
- Growth lives in the theme: the order in `forms` of `theme.json` must match the order in `chad-poly-models.js`. The egg form is `seated`: `go()` and `jump()` do nothing but rock it, and scripts with a chase or lap have a seated variant. `sky.hat` (`caasiSky.hat()`) puts a holiday hat on any form.

## 9. Sky and weather

`caasi-weather.js` answers `caasiSky.current()`: height of the sun, progress of day or night, moon phase and weather, for the scene. Sun and moon are calculated on the device; only the weather is downloaded (Open-Meteo, no key).

- Shared at `starquest_families/<code>_sky` as `{ place: { lat, lon, at }, weather: { at, code, cloud, rain, wind, temp } }`, apart from the config, so it can never overwrite a parent's edit. Only parent devices write it. The newest `at` wins.
- A parent device asks for the location once by itself, later only when already allowed (at most daily) or by the button. Coordinates are rounded to 0.1° before they are stored or sent.
- Weather older than 40 minutes is renewed by whichever parent device is open. A kid device renews it for itself after 80 minutes. After 3 hours without news the scene shows fair weather.
- `caasiSky.holiday()` knows the public holidays with fireworks (2 = big, 1 = smaller), including the Chinese calendar through `Intl`. Anzac Day, Good Friday and Qingming are left out on purpose.

## 10. Sound

`AudioEngine` (`caasi-data.js`) plays, `caasi-sound.js` makes the samples with small physical models; there are no audio files. `play(name)` answers a tap. `ambient(name)` is for the farm itself: silent until the user has touched the app. A theme's own `sounds` notes are played on the same instruments.

Nobody on the farm talks (Talking Chad, section 14, is a page of its own). `manTap()` in the scene makes the farmer hum: `hum-<uncle|aunt>-<calm|fond|angry|sad>`. Animals left alone call at most once in 90 seconds (`CALLS` in `scene3d.js`).

`caasi-music.js` plays the background music live from six small samples through `AudioEngine.bus`, only in the Kid Edition. Tunes are text (`B4.2` = note and eighths). By day `DAY`, after dark `NIGHT`, and `eerie()` as long as `ufoHere()` (the scene's `visitor`) says a UFO is about or comes within 15 seconds (`soon`). The farm tunes play twice, then 25 to 50 seconds of quiet. `caasiMusic.render(offlineContext, night)` makes a file to listen to. All tunes must be our own.

## 11. Start and update

Both pages load `caasi-boot.js` in the head: it adds the class `booting` and a cover with Chad rocking in his egg. `caasiBooted()` (`caasi-ui.js`) removes it as soon as the page is drawn; only the very first start also waits for the theme list. After 9 seconds it goes in any case. The farm is built after that; until it is ready the stage shows the same egg (`is-loading`, `caasiEgg()`). The automatic update shows the cover too, with a line of text. Parent pages change without any animation.

## 12. Notifications

Optional: ntfy.sh topics, a generic HTTPS webhook, or browser notifications. Settings are per device; the pairing link carries the shared ntfy topic.

## 13. Kid pages and the evening reminder

`caasi-kid.js` shows tasks as picture tiles. `questStatus(q)` answers `open`, `wait`, `done` or `late`. Tasks that need a photo or a choice (`needsForm`) open the form; all others can be ticked in Check-in and sent together by `sendPicked()`.

`Juice.sendOff(icons)` and `Juice.celebrate(icon, title)` draw above everything without catching taps. The app ignores `prefers-reduced-motion` on purpose (the family wants the same app on every device); `release.mjs check` refuses it.

The reminder (`caasiEvening`) runs on kid devices from 20:30 local time: at most three times an evening, ten minutes apart, never over another dialog or while typing, and only if something can still be claimed or waits for approval. It stops for the day once an adult approved three or more of today's claims within ten minutes. The count is in `caasi_evening_v1` on the device and is not synced.

## 14. Talking Chad

`caasi-talk.js` is a full-screen dialog of the Kid Edition, opened by `#talk-btn`. As an open dialog it stops the farm, polling and updates; `caasiTalk.open` stops the music. It never touches `state` and pays nothing.

- **Two rules**: he repeats what he hears; while `calling` he answers at random from `ANSWERS` instead. There is no speech recognition. Keep it this simple: no modes, no more than three buttons.
- **Figure**: `chad/talk3d.js`, bundled from `tools/theme-art/talk3d.js` with `node tools/theme-art/talk3d.mjs` (needs `NODE_MODULES` with esbuild and three; do not edit the bundle). It uses the models of the farm, so new forms and outfits work by themselves. Every act names a goal for the joints and springs carry him there. It is built on opening and destroyed on closing, whatever theme is chosen. Stored with the app, so it works without a network.
- **Without WebGL** `still()` moves the still picture of the theme `LOOK`, with an open beak at the place given by `beaks` in `theme.json`. The pixel style is complete too (`LOOK = 'chad'`).
- **Microphone**: asked for when he is opened, given back on closing, on leaving the app and with the button (`caasi_talk_mic_v1` = `0` on this device). Without it everything works except repeating; on the phone a tap on him is then the question. The sound stays in memory until it is played: never store or send it.
- **Ear** (`makeEar`): measures the noise for 0.4 s, then follows it. Speech is what is clearly louder; it ends after 0.5 s of quiet or 8 s. He does not listen while he makes a sound (`deafUntil`, `busyUntil`).
- **Voices** (`VOICES`, `dress()`): giant, zombie, gollum, grandpa, chicken, mermaid and mouse. `nextVoice()` shuffles them for every reply, so all have their turn; there is no button for it. `stretch()` changes the length at the same pitch, then the speech is read faster or slower; growl, breath, filters and echo follow. Some have a noise of their own (`chad-gollum`, `chad-cough` ...), left out in 3 of 10 replies. His own words are `chad/voice/*.wav`, made with CMU Flite; other noises are `chad-*` in `caasi-sound.js`.

## 15. The jumping game

`caasi-jump.js` (Kid Edition, `#jump-btn`) has the coins, sounds and buttons; the tiles, the figure and the jump are `chad/jump3d.js`, bundled together with Talking Chad from `tools/theme-art/jump3d.js`. `chad/shared3d.js` holds what both use (three.js, the models of Chad). Without WebGL the game closes again and costs nothing.

- **Jump**: only the length of the hold matters (`SPEED` units per second, `LONGEST`); he always flies towards the middle of the next tile. The time comes from the pointer events, not from the frames. Tiles shrink and move apart during the first 35 jumps.
- **Edge**: up to `REACH` beside a tile he still gets hold of it (`grip()`, `struggle()`): that counts as landed. Further away he falls.
- **Tiles**: `KINDS` says how a tile looks and how often it comes; the last five (`dear`) come only with a coin of 40 or more. A new kind needs a model in `TILES` with a flat top at height `H`.
- **Arcade**: `begin()` shows the coin falling and pays when it is through. After a fall `over()` counts from 9 to 0 (it waits while the button is held or the app is hidden); another coin is a new `game` with its own ledger entries, while `total`, `jumps` and the way go on (`resume()`). `giveUp()` shows `hurt()`.
- **Presents**: `PRESENT` = 1% per tile, only while something is left in `prizesLeft()`. The entry `L-JMP-<game>-BOX<n>` has a `box`, so the chest and the parents' page treat it like the prizes of the UFO.
- **Ledger**: `L-JMP-2-…` (-10 C) at the start, `…-WIN` with all coins at the end. In between the sum is kept on the device (`caasi_jump_run_v1_<kid>`) and booked at the next start if the app was closed. `NOT_EARNED` keeps these coins out of the week total and the level.
- **Balance**: only tiles with a coin over them pay, 2 to 100 by chance. `budget()` reads the ledger: every game paid adds `PAYOUT`, all he won is taken off, and an eighth of the difference goes into the next game, so he is about even after some 30 games whatever his skill. `LUCK` makes single games poor or rich; `BIG` is the part for the rare coins of 40 and more; `COINS` is how many come per game. More coins must mean smaller ones, or the game prints money. `ODDS=1 SUITES=jump node tools/smoke.cjs` prints the simulation. Games of v90 (`L-JMP-` without `2-`) do not count.
- **Switch**: `jumpCap` in the family config; 0 hides the game. In v90 it was a limit per day.
- **Touch**: `navigator.vibrate` where it exists; on iPhones a hidden switch gives a tick; iPads have no motor.
