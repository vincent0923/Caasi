---
name: theme
description: Change, add, archive or bring back a Caasi theme, including Chad's pictures, the farm scene, outfits and the emoji font. Use when only files in themes/, archive/themes/ or tools/theme-art/ change.
---
# Change a theme

1. Read `themes/README.md` (format, how the art is made). Archived themes: `archive/README.md`.
2. Change `themes/<id>/`. For generated files change the source in `tools/theme-art/` and build them again.
3. `node tools/themes.mjs build`, then `SUITES=theme node tools/smoke.cjs`; after changes of the scene also `SUITES=chad,keeper,scene` and `SUITES=visit`.
4. Look at the result in a browser, both Chad themes if the scene changed.
5. When the tests pass, push to `main` without asking. No version bump: devices fetch the theme by themselves within 10 minutes.

New models or outfits also belong to Talking Chad: build `chad/talk3d.js` again (`node tools/theme-art/talk3d.mjs`). That file is part of the app, so it does need a release.
