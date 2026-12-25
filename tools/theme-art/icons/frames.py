#!/usr/bin/env python3
"""Frames, grounds and coins of the two themes, written as small pictures into the marked block of theme.css.
  python3 tools/theme-art/icons/frames.py"""
import math, os, random, re
from urllib.parse import quote

ROOT = os.path.dirname(os.path.abspath(__file__)) + '/../../../themes/'
INK = '#2B1E18'


def uri(svg): return 'url("data:image/svg+xml,' + quote(svg, safe=" '=/:,;()+-") + '")'
def rect(x, y, w, h, c): return f"<path fill='{c}' d='M{x} {y}h{w}v{h}h-{w}z'/>"


def frame(fill, light, dark):
    """12 x 12 pixels: stepped corners, an ink line, a bright upper edge and a thick lower one"""
    p = rect(2, 0, 8, 12, INK) + rect(1, 1, 10, 10, INK) + rect(0, 2, 12, 8, INK)
    p += rect(2, 1, 8, 10, fill) + rect(1, 2, 10, 8, fill)
    p += rect(2, 1, 8, 1, light) + rect(1, 2, 1, 1, light)
    p += rect(2, 10, 8, 1, dark) + rect(1, 9, 10, 1, dark)
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 12 12' shape-rendering='crispEdges'>{p}</svg>")


def grass():
    """Two mown greens with tufts and flowers, 32 x 32 pixels"""
    p = rect(0, 0, 32, 32, '#C6E594') + rect(0, 0, 16, 16, '#BCDE88') + rect(16, 16, 16, 16, '#BCDE88')
    for x, y in ((4, 5), (21, 9), (9, 24), (26, 27)):
        p += rect(x, y, 1, 2, '#9CC866') + rect(x + 2, y, 1, 2, '#9CC866') + rect(x + 1, y + 1, 1, 2, '#9CC866')
    for x, y, c in ((24, 3, '#FFFDF4'), (6, 18, '#FFD75E')):
        p += rect(x, y - 1, 1, 3, c) + rect(x - 1, y, 3, 1, c) + rect(x, y, 1, 1, '#E9A93A')
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 32 32' shape-rendering='crispEdges'>{p}</svg>")


def pixel_coin():
    n, p = 16, ''
    letter = {(x, y) for x, y in [(6, 4), (7, 4), (8, 4), (9, 4), (5, 5), (6, 5), (9, 5), (10, 5), (5, 6), (6, 6), (5, 7), (6, 7), (5, 8), (6, 8), (5, 9), (6, 9), (5, 10), (6, 10), (9, 10), (10, 10), (6, 11), (7, 11), (8, 11), (9, 11)]}
    for y in range(n):
        for x in range(n):
            d = math.hypot(x - 7.5, y - 7.5)
            if d > 8: continue
            col = INK if d > 6.9 else '#8F5A00' if (x, y) in letter else '#FFF3B0' if d > 5.7 and x + y < 13 else '#D98A14' if d > 5.7 and x + y > 17 else '#FFC23C'
            p += rect(x, y, 1, 1, col)
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 16 16' shape-rendering='crispEdges'>{p}</svg>")


def paper_coin():
    n, p = 10, ''
    pt = lambda r, i: (32 + r * math.cos(i * math.tau / n - 1.6), 32 + r * math.sin(i * math.tau / n - 1.6))
    f = lambda *q: 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in q) + 'Z'
    ring, face = ['#FFE27A', '#FFC53A', '#E9A021', '#C97F0F'], ['#FFD75E', '#FFCB45', '#FFBF33', '#F5B02A']
    p += f"<path fill='#E09A14' d='{f(*[pt(31, i) for i in range(n)])}'/>"
    for i in range(n):
        k = min(3, int((1 - math.cos((i + .5) * math.tau / n + .7)) * 2))  # lit from the upper left
        p += f"<path fill='{ring[k]}' d='{f(pt(31, i), pt(31, i + 1), pt(23, i + 1), pt(23, i))}'/><path fill='{face[k]}' d='{f(pt(23.4, i), pt(23.4, i + 1), (32, 32))}'/>"
    p += "<path fill='none' stroke='#935C00' stroke-width='6.500' d='M40 24L34 20.500L27 22L23.500 29V35L27 42L34 43.500L40 40'/>"
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>{p}</svg>")


def meadow(n=5, w=260):
    """A folded meadow whose left and right, top and bottom edges meet"""
    r = random.Random(8)
    j = {(a, b): (r.uniform(-.34, .34), r.uniform(-.34, .34)) for a in range(n) for b in range(n)}
    at = lambda a, b: ((a + j[a % n, b % n][0]) * w / n, (b + j[a % n, b % n][1]) * w / n)
    tint = {}
    p = rect(0, 0, w, w, '#D3EDAE')
    for a in range(-1, n + 1):
        for b in range(-1, n + 1):
            q = at(a, b), at(a + 1, b), at(a + 1, b + 1), at(a, b + 1)
            for k, t in enumerate(((q[0], q[1], q[2]), (q[0], q[2], q[3]))):
                c = tint.setdefault((a % n, b % n, k), r.choice(['#D9F1B6', '#D3EDAE', '#CDE9A6', '#C8E6A0', '#DFF4C0']))
                p += f"<path fill='{c}' stroke='{c}' stroke-width='.7' d='M" + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in t) + "Z'/>"
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{w}'>{p}</svg>")


def facets(k=1):
    """Light and shade over any colour, stretched to the size of the button"""
    p = ''.join(f"<path fill='{c}' fill-opacity='{o * k:.3f}' d='{d}'/>" for c, o, d in (
        ('#fff', .26, 'M0 0H34L20 48L0 62Z'), ('#fff', .13, 'M34 0H70L52 40L20 48Z'), ('#fff', .06, 'M0 62L20 48L30 100H0Z'),
        ('#1a0a40', .06, 'M52 40L78 58L62 100H30L20 48Z'), ('#1a0a40', .13, 'M100 34V100H62L78 58Z')))
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>{p}</svg>")


def write(theme, names):
    path = f'{ROOT}{theme}/theme.css'
    s = open(path, encoding='utf-8').read()
    block = '/* drawn by tools/theme-art/icons/frames.py */\n' + f'[data-theme="{theme}"] {{\n' + ''.join(f'  --{k}: {v};\n' for k, v in names.items()) + '}\n/* end of drawn */\n'
    s = re.sub(r'/\* drawn by .*?/\* end of drawn \*/\n', '', s, flags=re.S)
    open(path, 'w', encoding='utf-8').write(s.rstrip('\n') + '\n' + block)
    print(theme, len(block) // 1000, 'KB')


write('chad', {
    'f-card': frame('#FFFDF4', '#FFFFFF', '#E3CF9F'), 'f-gold': frame('#FFE9A8', '#FFF8DC', '#E8B546'), 'f-white': frame('#FFF6DF', '#FFFFFF', '#DDBF86'),
    'f-red': frame('#D2453A', '#F0877B', '#96241F'), 'f-blue': frame('#1F75A8', '#5FB3DE', '#134D70'), 'f-green': frame('#39802B', '#7DC25E', '#225317'),
    'f-yellow': frame('#FFC23C', '#FFE9A0', '#D08A12'), 'f-purple': frame('#7A4FA3', '#B48AD8', '#553474'),
    'f-on': frame('#DDF2C4', '#F4FFE4', '#8CC063'), 'f-pick': frame('#CDE8F7', '#EFFAFF', '#7FB8D8'), 'f-dark': frame('#4A2F1E', '#74502F', '#33200F'),
    'ground': grass(), 'coin': pixel_coin()})
write('chad_poly', {'ground': meadow(), 'facets': facets(), 'facets-soft': facets(.42), 'coin': paper_coin()})
