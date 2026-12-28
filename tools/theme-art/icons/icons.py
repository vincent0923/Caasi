#!/usr/bin/env python3
"""Icon fonts of the two themes: every emoji of the app, drawn once in pixels and once in folded paper.

An icon font needs no change in the app: the theme names it first in --font-main, so an emoji anywhere (also one
a parent picks for a new task) is drawn by it. An emoji it does not have falls back to the one of the phone.
Colour glyphs are COLR version 0, which every browser of the last years draws.

  npm i @lobehub/fluent-emoji-3d @lobehub/fluent-emoji-flat   (MIT, Microsoft Fluent Emoji)
  pip install fonttools brotli scipy shapely numpy pillow
  EMOJI=<node_modules>/@lobehub python3 tools/theme-art/icons/icons.py
"""
import glob, os, random, re, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from shapely.geometry import Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from fontTools.colorLib.builder import buildCOLR, buildCPAL
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.misc.transform import Transform
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from fontTools.svgLib.path.shapes import PathBuilder
from xml.etree import ElementTree

ROOT = os.path.dirname(os.path.abspath(__file__)) + '/../../../'
SRC = os.environ.get('EMOJI', '')
EM, SIZE, LOW = 1000, 1120, -170  # an icon is a little larger than the letters and hangs a little below the line
INK = (43, 30, 24)
EMOJI = re.compile('[\U0001F004\U0001F300-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\u23E9-\u23FF\u231A\u231B\u2139]\uFE0F?(?:\u200D[\U0001F300-\U0001FAFF\u2600-\u27BF]\uFE0F?)*')
FLAT = set('🐵 👑 🔒 🐔 🥈 🧼 🐶 🐱 👟 🏫 ⏳ 🗑 📝 🐟 🎻'.split())  # clearer when small
ALIKE = {'🌟': '⭐'}  # the sparks around it turn to crumbs
WORDS = set('✕➔★✓▶')  # signs that take the colour of the text around them
# What a family may type for a task of its own
MORE = '🎮 🪣 🧴 🧻 🪒 🛠 🔨 🪛 🧯 🧤 👗 👖 🩳 👚 🥿 👞 🧣 🎽 🩴 👓 🕶 💍 👜 🛍 🧃 🍵 🍞 🧀 🥞 🍳 🍔 🍟 🌭 🥟 🍣 🍙 🍝 🍲 🍇 🍉 🍊 🍋 🍍 🥭 🍑 🍒 🥝 🥑 🌽 🍆 🥔 🧅 🍄 🥜 🍪 🍰 🧁 🍫 🍬 🍭 🍩 🍯 🐣 🐤 🐦 🦆 🦉 🐢 🐍 🦋 🐝 🐞 🐌 🐳 🐬 🦈 🐙 🐴 🐮 🐷 🐑 🐘 🦒 🐨 🌸 🌻 🌹 🌲 🌵 🍀 🍁 🌎 🌕 🌞 🌊 ☔ ⛄ 🎄 🎃 🎈 🎉 🎊 🎀 🏅 🥇 🥉 🎖 🏓 🥎 🏐 🏈 ⛸ 🎿 🛼 🥊 🎣 🧗 🚴 🏕 ⛺ 🚌 🚕 🚆 🚢 🚁 🛴 🏥 🏪 🏦 🎤 🎧 🎸 🎺 🎷 📻 📱 🖥 ⌨ 🖨 🔋 🔌 🕯 🧲 🔭 🧪 🧬 📐 📏 ✂ 📌 📎 🖍 🖌 📅 📆 📰 📕 📗 📘 📙 📓 📒 🔖 💰 💳 💡 🔦 🪑 🛏 🚿 🪞 🧷 🧵 🧶 🪡 🤖 🦸 🥷 🧙 👻 😀 😃 😄 😁 😆 😅 😂 🙂 😉 😍 😘 😋 😎 🤩 🥳 😏 😢 😭 😡 😱 🤔 🤗 😮 👍 👎 👏 🙌 💪 👋 👌 ✌ 👀 🧠 👂 👃 👄 💯 💥 💫 💦 💨 💭 ❗ ❓ ❌ ⭕ 💖 💙 💚 💛 🧡 💜'.split()


def wanted():
    files = [f for f in glob.glob(ROOT + 'src/*/caasi-*.js') if 'vendor' not in f] + [ROOT + 'index.html', ROOT + 'parent.html'] + glob.glob(ROOT + 'themes/*/theme.json')
    found = set(MORE)
    for f in files: found |= set(EMOJI.findall(open(f, encoding='utf-8').read()))
    return sorted({e.replace('\uFE0F', '') for e in found} - WORDS)


def art(kind, e):
    code = '-'.join(f'{ord(c):04x}' for c in e)
    for name in (code, code + '-fe0f', code.replace('-200d', '-fe0f-200d')):
        p = f'{SRC}/{kind}/assets/{name}.{"webp" if "3d" in kind else "svg"}'
        if os.path.exists(p): return p
    own = f'{os.path.dirname(os.path.abspath(__file__))}/{code}.svg'  # drawn here, for one the set does not have
    return own if 'flat' in kind and os.path.exists(own) else None


# ---- pixels: the rounded picture shrunk to a 24 x 24 grid, few colours, an ink line around it like the farm sprites
# Pictures that need every pixel in its place: 22 x 22, a letter is a colour
HAND = {
    '📚': ('R#D2453A r#96241F W#FFFDF4 w#D9C79C G#4FA045 g#2C6B25 B#2F8FCB b#1B5C88 Y#FFC23C', '''
......................
......................
...BBBBBBBBBBBBBBB....
..BBBBBBBBBBBBBBBBB...
..BBYYBBBBBBBBBBBBB...
..bbbbbbbbbbbbbbbbb...
...bWWWWWWWWWWWWWW....
...bWwwwwwwwwwwwwW....
..bbbbbbbbbbbbbbbbb...
....GGGGGGGGGGGGGGGG..
...GGGGGGGGGGGGGGGGGG.
...GGYYGGGGGGGGGGGGGG.
...gggggggggggggggggg.
....gWWWWWWWWWWWWWWW..
....gWwwwwwwwwwwwwwW..
...gggggggggggggggggg.
.RRRRRRRRRRRRRRRRRR...
RRRRRRRRRRRRRRRRRRRR..
RRYYRRRRRRRRRRRRRRRR..
rrrrrrrrrrrrrrrrrrrr..
.rWWWWWWWWWWWWWWWWW...
rrrrrrrrrrrrrrrrrrrr..'''),
    '🙋': ('H#6B3F22 h#8A5630 S#FFD2A0 s#EBAA74 K#2B1E18 M#C8433A T#2F8FCB t#1B5C88 L#6FC0EA P#FF9C8A', '''
..................SS..
................S.SSS.
....HHHHHHH.....SSSSS.
...HHhhhhhHH....SSSSS.
..HHhhhhhhhHH....SSSs.
..HhhhhhhhhhH....SSs..
..HHSShhSSSHH....LTt..
..HSSSSSSSSSH....LTt..
..HSSKSSSKSSH...LTTt..
..sSSKSSSKSSs...LTTt..
..sSSKSSSKSSs..LTTTt..
...PPSSSSSPP...LTTt...
...SSMMMMMSS..LTTTt...
....SSMMMSS..LTTTt....
.....SSSSS..LTTTTt....
......sss.LTTTTTt.....
....LLTTTTTTTTTTt.....
...LTTTTTTTTTTTt......
..LTTTTTTTTTTTTt......
..LTTTTTTTTTTTTt......
..SSTTTTTTTTTTTt......
..SSTTTTTTTTTTTt......'''),
    '🎒': ('R#D2453A r#A32C24 L#F0877B Y#FFC23C y#D08A12 K#4A2F1E B#2F8FCB', '''
........KKKKK.........
.......KK...KK........
.......K.....K........
.....LRRRRRRRRRR......
....LRRRRRRRRRRRr.....
...LRRRRRRRRRRRRRr....
...LRRRRRRRRRRRRRr....
...LRRRRRRRRRRRRRr....
...LRRRRRRRRRRRRRr....
.B.KKKKKKKKKKKKKKK.B..
.BBrrrYyrrrrrYyrrrBB..
.BBLRRYyRRRRRYyRRrBB..
.BBLRRYyRRRRRYyRRrBB..
.BBLRRRRRRRRRRRRRrBB..
.BBLRrrrrrrrrrrrRrBB..
.BBLRrLLLLLLLLrRRrBB..
.BBLRrRRRRRRRRrRRrBB..
.BBLRrRRYYYRRRrRRrBB..
.B.LRrRRRRRRRRrRRr.B..
...LRrrrrrrrrrrRRr....
...LRRRRRRRRRRRRRr....
....rrrrrrrrrrrrr.....'''),
}


def by_hand(e):
    key, rows = HAND[e]
    key = {k[0]: tuple(int(k[i:i + 2], 16) for i in (2, 4, 6)) for k in key.split()}
    out, m = np.zeros((24, 24, 3), int), np.zeros((24, 24), bool)
    for y, row in enumerate(rows.strip('\n').split('\n')):
        for x, c in enumerate(row):
            if c != '.': out[y + 1, x + 1], m[y + 1, x + 1] = key[c], True
    return out, m


def pixels(e, grid=22, colours=9, flat=None):
    if e in HAND: return stack(*by_hand(e))
    im = drawn(e) if (e in FLAT if flat is None else flat) else Image.open(art('fluent-emoji-3d', ALIKE.get(e, e))).convert('RGBA')
    im = im.crop(im.getbbox())
    w, h = [max(1, round(v * grid / max(im.size))) for v in im.size]
    a = np.asarray(im).astype(float)
    a[..., :3] *= a[..., 3:] / 255  # so that the edge does not turn dark
    small = np.asarray(Image.fromarray(a.clip(0, 255).astype('uint8')).resize((w, h), Image.BOX)).astype(float)
    alpha = small[..., 3]
    mask = alpha > 112
    rgb = small[..., :3] * 255 / np.maximum(alpha[..., None], 1)
    rgb = (rgb - 128) * 1.18 + 128
    grey = rgb.mean(-1, keepdims=True)
    rgb = (grey + (rgb - grey) * 1.2).clip(0, 255).astype('uint8')
    pal = Image.fromarray(rgb[mask][None]).quantize(colours, method=Image.MEDIANCUT, dither=0)
    rgb = np.asarray(Image.fromarray(rgb).quantize(palette=pal, dither=0).convert('RGB'))
    n = grid + 2
    out, m = np.zeros((n, n, 3), int), np.zeros((n, n), bool)
    y, x = (grid - h) // 2 + 1, (grid - w) // 2 + 1
    m[y:y + h, x:x + w] = mask
    out[y:y + h, x:x + w] = rgb
    return stack(out, m)


def stack(out, m):
    """One layer for every colour, with an ink line around the whole"""
    n = len(m)
    ring = nd.binary_dilation(m) & ~m
    out[ring] = INK
    full, cell = m | ring, SIZE / n
    cols = [INK] + sorted({tuple(c) for c in out[m]} - {INK}, key=sum)
    rank = np.full((n, n), -1)
    for i, c in enumerate(cols): rank[full & (out == c).all(-1)] = i
    rank[m & (rank < 0)] = 0
    # Every layer also lies under the brighter ones, so no gap shows between two colours
    return [(c + (255,), squares(rank >= i, cell)) for i, c in enumerate(cols)]


def squares(mask, cell):
    """The pixels of a mask as closed outlines"""
    p = lambda v: v * cell
    u = unary_union([box(p(x), LOW + SIZE - p(y + 1), p(x + 1), LOW + SIZE - p(y)) for y, x in np.argwhere(mask)]).simplify(.01)
    polys = [orient(g, -1) for g in getattr(u, 'geoms', [u])]
    return [[(round(a), round(b)) for a, b in r.coords[:-1]] for g in polys for r in (g.exterior, *g.interiors)]


def drawn(e):
    """The flat drawing as a picture"""
    im = Image.new('RGBA', (512, 512))
    for c, ops in paper(e, facets=False):
        over = Image.new('RGBA', im.size)
        d, shape = ImageDraw.Draw(over), outline(ops)
        for g in getattr(shape, 'geoms', [shape]):
            if g.geom_type != 'Polygon' or g.is_empty: continue
            hole = Image.new('L', im.size)
            m = ImageDraw.Draw(hole)
            m.polygon([(x * 16, y * 16) for x, y in g.exterior.coords], fill=255)
            for r in g.interiors: m.polygon([(x * 16, y * 16) for x, y in r.coords], fill=0)
            over.paste(c, mask=hole)
        im.alpha_composite(over)
    return im


# ---- folded paper: the flat drawing, with large facets of light and shade over it
def colour(svg, v, op):
    g = re.match(r'url\(#(.+?)\)', v)
    if g:
        body = re.search(rf'id="{re.escape(g[1])}".*?</', svg, re.S)[0]
        stops = [tuple(int(s[i:i + 2], 16) for i in (0, 2, 4)) for s in re.findall(r'stop-color="#([0-9A-Fa-f]{6})', body)]
        if not stops: return None
        c = tuple(sum(s[i] for s in stops) // len(stops) for i in range(3))
    else:
        v = {'white': '#FFFFFF', 'black': '#000000', 'red': '#FF0000'}.get(v, v)
        if not re.match(r'#[0-9A-Fa-f]{3,6}$', v): return None
        h = v[1:] if len(v) == 7 else ''.join(x * 2 for x in v[1:])
        c = tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
    return c + (round(255 * op),)


def outline(ops):
    """The drawing's shapes as polygons, for cutting the facets"""
    polys, ring = [], []
    for name, pts in ops:
        if name == 'moveTo': ring = [pts[0]]
        elif name == 'lineTo': ring.append(pts[0])
        elif name == 'curveTo':
            a, (b, c, d) = ring[-1], pts
            for t in (.25, .5, .75, 1): ring.append(tuple((1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i] for i in (0, 1)))
        elif name == 'qCurveTo':
            for q in pts: ring.append(q)
        else:
            if len(ring) > 2: polys.append(Polygon(ring).buffer(0))
            ring = []
    return unary_union(polys) if polys else Polygon()


def moved(text):
    t = Transform()
    for name, nums in re.findall(r'(\w+)\(([^)]*)\)', text):
        v = [float(x) for x in re.split(r'[\s,]+', nums.strip())]
        if name == 'matrix': t = t.transform(v)
        elif name == 'translate': t = t.translate(*v)
        elif name == 'scale': t = t.scale(*v)
        elif name == 'rotate': c = v[1:] or [0, 0]; t = t.translate(*c).rotate(np.radians(v[0])).translate(-c[0], -c[1])
        else: raise ValueError(text)
    return t


def paper(e, facets=True):
    svg = open(art('fluent-emoji-flat', ALIKE.get(e, e)), encoding='utf-8').read()
    body = re.sub(r'<(defs|clipPath|filter)\b.*?</\1>', '', svg, flags=re.S)
    layers, whole = [], []
    for tag in re.findall(r'<(?:path|circle|ellipse|rect)\b[^>]*>', body):
        a = dict(re.findall(r'([a-z-]+)="([^"]*)"', tag))
        c = colour(svg, a.get('fill', 'black'), float(a.get('opacity', 1)) * float(a.get('fill-opacity', 1)))
        if not c: continue
        pen = RecordingPen()
        shape = PathBuilder()
        el = ElementTree.fromstring(tag.rstrip('/>') + '/>')
        turn = moved(el.attrib.pop('transform', ''))
        shape.add_path_from_element(el)
        if shape.paths: parse_path(shape.paths[0], TransformPen(pen, turn))
        layers.append((c, pen.value))
        if c[3] == 255: whole.append(outline(pen.value))
    if not facets: return layers
    shape = unary_union(whole).buffer(0)
    x0, y0, x1, y1 = shape.bounds
    # Facets: a grid of bent triangles, lit from the upper left. The same for every icon but turned a little.
    rnd, n = random.Random(e), 4
    pt = [[((i + (rnd.uniform(-.3, .3) if 0 < i < n else 0)) * (x1 - x0) / n + x0, (j + (rnd.uniform(-.3, .3) if 0 < j < n else 0)) * (y1 - y0) / n + y0) for i in range(n + 1)] for j in range(n + 1)]
    light, dark = [], []
    for j in range(n):
        for i in range(n):
            a, b, c, d = pt[j][i], pt[j][i + 1], pt[j + 1][i + 1], pt[j + 1][i]
            for t in ((a, b, d), (b, c, d)) if (i + j) % 2 else ((a, b, c), (a, c, d)):
                u = (sum(p[0] for p in t) / 3 - x0) / (x1 - x0) + (sum(p[1] for p in t) / 3 - y0) / (y1 - y0) - 1 + rnd.uniform(-.75, .75)
                if u < -.32: light.append(Polygon(t))
                elif u > .34: dark.append(Polygon(t))
    for c, tri in (((255, 255, 255, 74), light), ((44, 24, 92, 44), dark)):
        cut = unary_union(tri).intersection(shape).simplify(.05)
        rings = [r for g in getattr(cut, 'geoms', [cut]) if g.geom_type == 'Polygon' and g.area > .3 for r in [g.exterior, *g.interiors]]
        if rings: layers.append((c, sum(([('moveTo', (r.coords[0],))] + [('lineTo', (p,)) for p in r.coords[1:-1]] + [('closePath', ())] for r in rings), [])))
    return layers


# ---- the font
def glyph(shape):
    pen = TTGlyphPen(None)
    if shape and isinstance(shape[0], list):
        for r in shape:
            pen.moveTo(r[0])
            for p in r[1:]: pen.lineTo(p)
            pen.closePath()
    else:
        k = SIZE / 32
        rec = RecordingPen()
        rec.value = shape
        rec.replay(TransformPen(Cu2QuPen(pen, 1.2, reverse_direction=False), (k, 0, 0, -k, 0, LOW + SIZE)))
    return pen.glyph()


def build(draw, name, path):
    icons = wanted()
    order, cmap, glyphs, colr, ligs, palette, missing = ['.notdef', 'vs', 'zwj'], {0xFE0F: 'vs', 0x200D: 'zwj'}, {}, {}, [], [], []
    for g in order: glyphs[g] = TTGlyphPen(None).glyph()
    def ref(c):
        if c not in palette: palette.append(c)
        return palette.index(c)
    for e in icons:
        if not art('fluent-emoji-3d', e) or not art('fluent-emoji-flat', e): missing.append(e); continue
        g = 'u' + '_'.join(f'{ord(c):X}' for c in e)
        order.append(g)
        layers = [(f'{g}.{i}', ref(tuple(q // 8 * 8 + q // 32 for q in c[:3]) + (c[3],)), glyph(s)) for i, (c, s) in enumerate(draw(e))]
        colr[g] = [(n, c) for n, c, _ in layers]
        glyphs[g] = layers[0][2]
        for n, _, d in layers: order.append(n); glyphs[n] = d
        if len(e) == 1: cmap[ord(e)] = g
        else: ligs.append((e, g))
    # Browsers only join an emoji when the font has every part of it
    for c in {c for e, _ in ligs for c in e if ord(c) not in cmap}:
        cmap[ord(c)] = g = f'part{ord(c):X}'
        order.append(g); glyphs[g] = TTGlyphPen(None).glyph()
    fb = FontBuilder(EM, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap, uvs=[(u, 0xFE0F, None) for u in cmap if u not in (0xFE0F, 0x200D)])
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({g: (0 if g in ('vs', 'zwj') else SIZE + 60, 0) for g in order})
    for g in order:  # the left side bearing has to agree with the shape
        fb.font['hmtx'][g] = (fb.font['hmtx'][g][0], getattr(fb.font['glyf'][g], 'xMin', 0))
    fb.setupHorizontalHeader(ascent=900, descent=-200)
    fb.setupNameTable({'familyName': name, 'styleName': 'Regular', 'copyright': 'After Microsoft Fluent Emoji, MIT License'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=1000, usWinDescent=200)
    fb.setupPost(keepGlyphNames=False)
    fb.font['COLR'], fb.font['CPAL'] = buildCOLR(colr, version=0), buildCPAL([[tuple(v / 255 for v in c) for c in palette]])
    if ligs: addOpenTypeFeaturesFromString(fb.font, 'feature ccmp {\n' + '\n'.join('  sub ' + ' '.join(cmap[ord(c)] for c in e) + f' by {g};' for e, g in ligs) + '\n} ccmp;')
    fb.font.flavor = 'woff2'
    fb.save(ROOT + path)
    print(f'{path}: {len(colr)} icons, {len(palette)} colours, {os.path.getsize(ROOT + path) // 1000} KB; not found: {" ".join(missing) or "none"}')


if __name__ == '__main__':
    build(pixels, 'Chad Icons', 'themes/chad/icons.woff2')
    build(paper, 'Chad 3D Icons', 'themes/chad_poly/icons.woff2')
