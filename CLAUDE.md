# Caasi

Family chores and rewards PWA, used by a real family. Static files, no build step. `main` deploys straight to their devices through GitHub Pages.

## Always
- Never commit the family code, a pairing link or an ntfy topic. The repo is public.
- Never test against the production Firebase database. Use a mock or a local-only state.
- Do not rewrite git history: the app loads images from commit `442df65`.
- Do not rename `starquest_pwa_state_v11`, `starquest_families` or `caasi-assets-v1`; that orphans live data.
- The addresses of `index.html`, `parent.html`, `sw.js`, both manifests and `icon-*.png` stay as they are: installed apps know them.
- Finished work goes to `main` without asking again (the user's standing wish), but only after the release check and the browser tests have passed. Then tell the user what changed.

## Where things are
Read the `CLAUDE.md` of a folder before changing anything in it.

| Folder | Content |
| --- | --- |
| `src/` | the app: `core` (state, sync, coins), `farm` (stage, weather, sound), `kid`, `parent` |
| `themes/` | themes, published without an app update; `archive/themes/` holds the old ones |
| `chad/` | pictures of the app, the 3D Chad and his voice |
| `tools/` | release, vendor and theme scripts, browser tests, art generators |
| `docs/` | `architecture.md`, `sync-guide.md`, `known-issues.md` (read before debugging), `runbooks/`, `decisions/` |

## Workflows
Skills in `.claude/skills/`: `release` (new app version), `theme` (themes only), `sync-change` (anything that saves, loads, merges or moves coins). `.claude/hooks/guard.mjs` stops edits of generated files and pushes to `main` that fail the release check.

Keep this file short: a rule for one folder goes into that folder's `CLAUDE.md`, steps into a skill, reasons into `docs/decisions/`.
