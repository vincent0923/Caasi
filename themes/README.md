# Themes

Each folder is one theme. The app downloads them from the site, so adding or changing one needs no app update.

## Publish
1. Change or add `themes/<id>/` (id: `a-z`, `0-9`, `_`; never rename a published id, kids own it).
2. `node tools/themes.mjs build` checks everything and updates `index.json`. Its order is the order in the app.
3. Push to `main`. Devices pick it up on the next start, when the app comes to the front, or within 10 minutes.

## `theme.json`
| Field | Meaning |
| --- | --- |
| `id`, `name`, `shortEn`, `shortZh`, `emoji`, `taglineEn`, `taglineZh` | texts in the theme shop |
| `cost` | price in C. `free: true` gives it to everyone; `gift` puts it in the chest once |
| `forms` | 1–12 heroes, small to big: `img`, `nameEn`, `nameZh`, `gearEn`, `gearZh`, `level` (first is 0; without levels: 0/5/15) |
| `stageImg`, `campImg`, `chestImg` | pictures: a file in this folder, or `asset:<name>` from the old image bundle |
| `swatches`, `confetti` | at least 3 `#RRGGBB` colours |
| `phrasesEn`, `phrasesZh` | what the hero says when tapped |
| `sounds` | `tap submit coin fanfare redeem error evolve`: notes as `[frequency, start, duration, wave, volume, slideTo]` |
| `aura: false`, `growEn`, `growZh`, `coinChar` | optional: no glow, level-up title, floating symbol |
| `scene` | optional moving scene, see `chad_poly`: sprite strips (270×288 per frame), frames as `[first, count]`, three keeper stages, `caught`, cage and food. Each form then needs `move` |

## `theme.css`
Every selector starts with `[data-theme="<id>"]`. Files are written as `url("./file")`. The variables are at the top of `styles.css`.

Text inside `theme.json` is inserted into the page, so only publish themes you wrote or checked. Keep a theme below 2 MB.
