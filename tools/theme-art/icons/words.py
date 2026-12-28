#!/usr/bin/env python3
"""Text fonts with Chinese for the two themes, cut down to the characters a family uses (both under the OFL).

  npm i @fontsource/zcool-kuaile @fontsource/fusion-pixel-12px-proportional-sc
  FONTS=<node_modules>/@fontsource python3 tools/theme-art/icons/words.py
"""
import glob, os
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.abspath(__file__)) + '/../../../'
SRC = os.environ['FONTS']
# The 3755 most common characters (level 1 of GB 2312), the signs, and every character the app itself shows
common = {bytes([a, b]).decode('gb2312', 'ignore') for a in range(0xB0, 0xD8) for b in range(0xA1, 0xFF)}
signs = {bytes([a, b]).decode('gb2312', 'ignore') for a in (0xA1, 0xA3) for b in range(0xA1, 0xFF)}
own = set(''.join(open(f, encoding='utf-8').read() for f in glob.glob(ROOT + 'src/*/caasi-*.js') + glob.glob(ROOT + '*.html') + glob.glob(ROOT + 'themes/*/theme.json')))
text = ''.join(c for c in common | signs | own | {chr(i) for i in range(32, 127)} if c)
for src, out, licence in (('fusion-pixel-12px-proportional-sc/files/fusion-pixel-12px-proportional-sc-latin-400-normal', 'themes/chad/fusion-pixel', 'fusion-pixel-12px-proportional-sc'),
                          ('zcool-kuaile/files/zcool-kuaile-chinese-simplified-400-normal', 'themes/chad_poly/kuaile', 'zcool-kuaile')):
    font = TTFont(f'{SRC}/{src}.woff2')
    o = subset.Options(flavor='woff2', layout_features=['kern', 'palt'], hinting=False, notdef_outline=True)
    s = subset.Subsetter(o); s.populate(text=text); s.subset(font)
    font.flavor = 'woff2'; font.save(ROOT + out + '.woff2')
    lost = [c for c in own if '\u4e00' <= c <= '\u9fff' and ord(c) not in font.getBestCmap()]
    open(ROOT + out + '-LICENSE.txt', 'w').write(open(f'{SRC}/{licence}/LICENSE').read())
    print(out, len(font.getBestCmap()), 'characters,', os.path.getsize(ROOT + out + '.woff2') // 1000, 'KB; missing from the app:', ''.join(lost) or 'none')
