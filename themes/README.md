# Themes

Each folder is one theme. The app downloads them from the site, so adding or changing one needs no app update.

Themes that were taken out are in `archive/themes/`, see `archive/README.md`.

## Publish
1. Change or add `themes/<id>/` (id: `a-z`, `0-9`, `_`; never rename a published id, kids own it).
2. `node tools/themes.mjs build` checks everything and updates `index.json`. Its order is the order in the app.
3. Push to `main`. Devices pick it up on the next start, when the app comes to the front, or within 10 minutes.

## `theme.json`
| Field | Meaning |
| --- | --- |
| `id`, `name`, `shortEn`, `shortZh`, `emoji`, `taglineEn`, `taglineZh` | texts in the theme shop |
| `cost` | price in C. `free: true` gives it to everyone; `gift` puts it in the chest once; every other theme is locked until the kid buys it |
| `forms` | 1–12 heroes, small to big: `img`, `nameEn`, `nameZh`, `gearEn`, `gearZh`, `level` (first is 0; without levels: 0/5/15); optional `hats`: `party`, `santa`, `wealth` pictures shown on holidays (`caasiSky.hat()`) |
| `stageImg`, `campImg`, `chestImg` | pictures: a file in this folder, or `asset:<name>` from the old image bundle |
| `swatches`, `confetti` | at least 3 `#RRGGBB` colours |
| `phrasesEn`, `phrasesZh` | optional, not shown since v65: nobody talks when tapped |
| `sounds` | `tap submit coin fanfare redeem error evolve`: optional, otherwise the app's own sounds. Notes as `[frequency, start, duration, wave, volume, slideTo]`; the wave picks the instrument: `triangle` string, `sine` bell, `square` kazoo, `sawtooth` growl |
| `aura: false`, `growEn`, `growZh`, `coinChar` | optional: no glow, level-up title, floating symbol |
| `outfits` | optional pictures of Chad's outfits, `id: file`; ids as in `OUTFITS` in `caasi-keeper.js`. Without them the theme has no wardrobe |
| `beaks` | in both Chad themes, for Talking Chad on devices without WebGL: `picture file: [x, y, width]`, the middle of the lower edge of the beak and the width of the open mouth, as parts of the picture. Without it he only bounces while he talks |
| `scene` | optional live scene, see below |

## Live scene
`"scene": { "live": "scene3d.js", "style": "pixel", "keeper": { "stages": [3 moods], "caught": {…} } }`. `chad_poly` and `chad` share one source, so both have the same movements, taps and skies. `chad_poly` draws it with WebGL. `chad` (`style: "pixel"`) places flat sprites with its own small painter and needs no WebGL.

- `live` is a module in the theme folder with `mount(host, { style, sound, layout, paused, visit, won, took, shown, woke })`. It returns `set({ form, outfit, stage, caught, chase, loot, still, hour, awake, sky, ufo, gone, show })`, `start()`, `heroTap()`, `poke()`, `tap(x, y)`, `asleep()`, `ufoTap()`, `destroy()` and the promise `lost`. `caasi-keeper.js` calls these and keeps the buttons on top of the figures.
- `tap(x, y)` (css pixels) lets the thing at that place answer and returns its name. `poke()` counts every touch of the hero: three in a row and the keeper picks him up. Nobody on the farm talks: show it with moves and faces.
- `hour` is the family's time (22 to 6 asleep, 6 to 8 can be woken, 8 awake). `awake` lists who was woken this morning, `woke(id)` reports a new one.
- `ufo: true` lets the saucer come once; the scene calls `visit()` when it is there and `won()` when its prize has landed in the chest, or `took(id)` when it got away with something. `gone` lists the ids that are missing; one that leaves the list sinks back to its place. `back` lists the ids the saucer now brings home by itself; it cannot be hit then, and `returned(id)` is called for each. `scene.things` in `theme.json` holds a picture for each kind (`hen`, `roo`, `chick`, `tree`, `pine`, `pumpkin`, `can`, `trough`) for the jail. `show: 1 | 2` asks for one fireworks show; `shown()` is called when it starts.
- `sky` is `caasiSky.current()` (see `docs/architecture.md` section 9): `alt` and `az` place the sun (the picture looks west), `cover` is lying snow, `flag` is `cn`, `au` or empty.
- `aunt: true` in `set()` shows the woman farmer; `manTap()` makes the farmer hum and returns the mood. An optional `aunt` in a stage is her portrait.
- Each stage has `portrait`, `nameEn/Zh`, `sayEn/Zh` and `linesEn/Zh` (nobody talks any more, but the app still refuses a scene without them).
- Without WebGL the theme shows its still pictures and the portrait.

Outfits: `tools/theme-art/outfits.js` (3D) and `tools/theme-art/pixel/outfits.py` (pixel sprites, called by `draw.py`).

The scripts are generated, do not edit them in the theme folder. The source is `tools/theme-art/scene3d.js`; the constant `FLAT` in it is true for the pixel theme, which adds `pixel/paint.js` (sprites, light, shadows, snow) and the sprite sheet `pixel/atlas.png`:
```
mkdir art && cd art && npm i esbuild three && cd ..
python3 tools/theme-art/pixel/draw.py                                                            # pixel sprites, stills of Chad and the nest; needs Pillow and numpy
NODE_MODULES=$PWD/art/node_modules node tools/theme-art/scene3d.mjs                            # both Chad themes
THREE_MODULE=$PWD/art/node_modules/three/build/three.module.js node tools/theme-art/chad-poly.mjs   # still pictures, needs Playwright on NODE_PATH; build the scripts first
```
Chad's own forms in the pixel theme (`pixel/birds.png`) were traced from the kid's drawings. The drawings are private and not in the repository, so change those sprites by hand.
The king: the black feathers are his tail, standing up behind him (three thin ones on the left, three thicker ones on the right). They are not hair.
Keep `art/` out of the repository.

## `theme.css`
Every selector starts with `[data-theme="<id>"]`. Files are written as `url("./file")`. The variables are at the top of `src/core/styles.css`.

Text inside `theme.json` is inserted into the page, so only publish themes you wrote or checked. Keep a theme below 2 MB.

## Look of the pages
`theme.css` also dresses the pages of the Kid Edition. The last block of the file (frames, ground, coin) is written by `tools/theme-art/icons/frames.py`; do not edit it by hand.
`icons.woff2` holds the emoji of the app in the style of the theme and stands first in `--font-main`, limited by `unicode-range` so that letters and digits never come from it. After using a new emoji in the app or in a theme run `tools/theme-art/icons/icons.py`, after new Chinese texts with rare characters `words.py` (both name their sources at the top). Without that the phone draws the missing sign itself.
