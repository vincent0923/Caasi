# Caasi: maintainer notes

Family chores and rewards PWA, used by a real family. `main` deploys straight to their devices through GitHub Pages.
Read `ARCHITECTURE.md` before changing code, and `docs/KNOWN_ISSUES.md` before debugging.
Read `docs/SYNC_GUIDE.md` before touching anything that saves, loads, merges or moves coins.

## Rules
- No build step, no npm dependencies, plain scripts sharing globals. After using a new Tailwind class or Lucide icon, run `node tools/vendor.mjs`.
- Never commit the family code, a pairing link or an ntfy topic. The repo is public.
- Never test against the production Firebase database. Use a mock or a local-only state.
- Do not rewrite git history: the app loads its images from commit `442df65`.
- Do not rename `starquest_pwa_state_v11`, `starquest_families` or `caasi-assets-v1`; that orphans live data.

## Before editing
- Many functions in `caasi-core.js` and `caasi-ui.js` are replaced by later files. Check the table in `ARCHITECTURE.md` section 2 to find the live version.
- `parent.html` reuses the DOM of `index.html`, so markup changes affect both editions.
- Kid Edition: no words where a picture, an animation or a sound already says it. Words stay for task names, parents' notes, praise and what no picture can explain; give wordless buttons an `aria-label`.
- UI text needs English and Chinese. Kids default to English, parents to Chinese.
- Praise says what the kid did ("you put everything back"), never what the kid is ("good boy", "clever").
- The family's tasks and points live in Firebase. `DEFAULT_TASKS` is only a seed, so changing it is not how to change their prices.
- Config changes (tasks, caps, zones, kids): `saveState(true, false, 'config')`. Kid data: `saveState(true)`.
- Every balance change needs a ledger entry with `id`, `type`, `points` and `time`.
- Never write weekly progress directly; it is derived from history.
- Never use `Date.now()` for data: `familyNow()`, `stamp()`, `nextVersion()`. Buttons that move coins need a long press (`HOLD` in `caasi-kid.js`).
- Every day or task is paid once. No bonus on top for doing it several days in a row.
- UFO days are shown to parents only, never in the Kid Edition.
- Show and record task prices with `getLiveTaskPoints(task)`, not `basePoints`.

## Release
1. `node tools/release.mjs bump <N>` (it reports a missing changelog entry until step 2 is done)
2. Add `## v<N> (YYYY-MM-DD)` to `CHANGELOG.md`.
3. `node tools/release.mjs check`
4. `node tools/smoke.cjs` (needs Playwright on `NODE_PATH`; uses a mock Firebase). Add a case for each sync or points bug you fix. After sync changes also run `SUITES=chaos` and `SUITES=chaosplain` with 20 seeds each.
5. Merge everything to `main` in one push. Partial pushes serve mixed versions to live devices.

Themes only: change `themes/<id>/`, run `node tools/themes.mjs build`, then push to `main`. No version bump. Format: `themes/README.md`.

A new `caasi-*.js` module must be added to `sw.js`, `parent.html`, and `index.html` if the Kid Edition needs it.
