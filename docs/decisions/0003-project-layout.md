# 0003: Folders by topic, instructions next to the code (v89)

**Decided:** the scripts live in `src/core`, `src/farm`, `src/kid` and `src/parent`. The root `CLAUDE.md` holds only what is always true; each folder has its own, repeated steps are skills, reasons are here.
**Why:** one long list of rules is hard to follow, and most of them concern one folder.
**What stayed at the root:** `index.html`, `parent.html`, `sw.js`, the manifests and `icon-*.png`. Installed apps know these addresses, and `sw.js` can only serve files below its own folder. The scripts could move because a new version is stored on a device as a whole before it is used.
**File names** kept their `caasi-` prefix, so history and documents still find them.
