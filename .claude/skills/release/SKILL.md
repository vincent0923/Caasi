---
name: release
description: Prepare and publish a new version of the Caasi app. Use when code, markup, styles or sw.js changed and the change should reach the family's devices. For changes in themes/ only, use the skill theme.
---
# Release a new app version

1. `node tools/release.mjs bump <N>`, one higher than the version on `main`. It reports a missing changelog entry until step 2 is done.
2. Add `## v<N> (YYYY-MM-DD)` to `CHANGELOG.md`: what the family notices, in plain words.
3. If a Tailwind class or an icon is new: `node tools/vendor.mjs`. Then `node tools/release.mjs check`.
4. Run the browser tests (`docs/runbooks/testing.md`). Add a case for each sync or points bug you fixed. After sync changes also follow the skill `sync-change`.
5. Update the documents that describe what changed (`README.md`, `docs/architecture.md`).
6. If a test fails, do not publish: find out why first.
7. No need to ask before publishing. Put everything on `main` in one push. Partial pushes serve mixed versions to live devices.
8. Wait until the live `sw.js` names the new version, then compare a few live files with the repository. Tell the user what changed and what was not tested.
