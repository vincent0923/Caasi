"""Chad's outfits for the pixel theme, drawn over his forms by draw.py. The 3D versions are in ../outfits.js.

All gear is drawn in the coordinates of the big form (between the eyes: 29, 13) and moved and resized to the others
before it touches a pixel, so outlines stay one pixel wide. FORMS says where head, body and hand are on each sprite.
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

hexc = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
INK = (43, 24, 20, 255)
PAD = (34, 40, 40, 34)  # free space around a sprite while drawing: left, top, right, bottom
NAMES = ['robot', 'titan', 'diamond', 'hunter', 'kaiju', 'street', 'rock', 'star']
GROWN = ['diamond']  # only for the grown-up forms
BLIND = ['titan', 'hunter', 'street', 'rock']  # the eyes are covered, so they need not blink

# eye: between the eyes and size of the head. top: everything above is comb or hair. body: columns, chest from, belt from, to.
# hand: grip and size of what he holds. neck: where a cape or chain hangs, half the width there and at the bottom.
FORMS = {
    'egg': dict(eye=(13.5, 11, 1.05), top=6), 'tub': dict(eye=(21.5, 10, 1.0), top=5),
    'chick': dict(eye=(17, 11, 1.27), top=4, body=(6, 29, 22, 28, 30), hand=(36, 26, .62), neck=(17, 21, 9, 19)),
    'noodle': dict(eye=(11.5, 9, .72), top=5, body=(2, 17, 27, 31, 32), hand=(20, 28, .55), neck=(10, 26, 4, 14)),
    'cool': dict(eye=(22.5, 18.5, 1.22), top=13, body=(12, 34, 29, 39, 42), hand=(47, 27, .85), neck=(22, 27, 11, 25)),
    'puff': dict(eye=(21, 14.5, 1.6), top=6, body=(7, 39, 99, 26, 28), hand=(47, 24, .8), neck=(22, 16, 12, 25)),
    'tall': dict(eye=(14, 11, .74), top=7, body=(5, 20, 29, 38, 41), hand=(28, 32, .8), neck=(13, 27, 7, 19)),
    'runner': dict(eye=(42.5, 9.5, .74), top=6, body=(11, 36, 15, 25, 27), hand=(38, 24, .75)),
    'flyer': dict(eye=(35, 8.5, .6), top=5, body=(25, 40, 25, 37, 40), hand=(67, 27, .8), neck=(33, 24, 7, 17)),
    'big': dict(eye=(29, 13, 1), top=8, body=(9, 52, 22, 33, 37), hand=(55, 31, 1), neck=(29, 20, 9, 31), wing=[(17, 29), (20, 27), (24, 26), (35, 26), (31, 28), (31, 30), (29, 33), (24, 35), (19, 34), (17, 31)]),
    'king': dict(eye=(26, 27, 1), top=0, body=(10, 42, 36, 43, 47), hand=(55, 40, 1), neck=(26, 35, 12, 33)),
}
HELD = {'egg': (10, 8.2), 'chick': (12.6, 8.3), 'noodle': (7.5, 5.8), 'cool': (15.2, 12.6), 'puff': (16, 11), 'tall': (9, 7), 'runner': (31, 7), 'flyer': (22, 5.2), 'big': (20.5, 10), 'king': (12.5, 14)}


class Pen:
    """Draws in the coordinates of the big form: (cx, cy) there lands on (x, y) here, k times as big."""
    def __init__(s, im, cx, cy, x, y, k): s.im = im; s.d = ImageDraw.Draw(im); s.f = lambda X, Y: ((X - cx) * k + x + PAD[0], (Y - cy) * k + y + PAD[1]); s.k = k
    def poly(s, pts, f, o=INK): s.d.polygon([tuple(round(v) for v in s.f(*p)) for p in pts], fill=hexc(f), outline=o)
    def box(s, x0, y0, x1, y1, f):
        a, b = s.f(x0, y0); c, d = s.f(x1 + 1, y1 + 1); a, b = round(a), round(b)
        s.d.rectangle((a, b, max(a, round(c) - 1), max(b, round(d) - 1)), fill=f if isinstance(f, tuple) else hexc(f))
    def oval(s, x0, y0, x1, y1, f, ink=True):
        a, b = s.f(x0, y0); c, d = s.f(x1 + 1, y1 + 1); B = [round(a), round(b), round(c) - 1, round(d) - 1]; B[2] = max(B[0], B[2]); B[3] = max(B[1], B[3]); s.d.ellipse(B, fill=hexc(f), outline=INK if ink else None)


# ---------- Head gear ----------
def robot(p):
    w, s, g = '#f4f3fa', '#c5c8dd', '#ffc53a'
    p.poly([(17, 20), (16, 12), (16, 3), (19, -3), (25, -7), (34, -7), (40, -3), (43, 3), (43, 12), (42, 20), (38, 22), (38, 8), (22, 8), (22, 22)], w)
    p.box(39, 5, 41, 18, s); p.box(18, 12, 20, 19, s); p.box(36, -2, 40, 2, s)
    p.box(26, -10, 33, -3, INK); p.box(27, -9, 32, -3, w); p.box(31, -9, 32, -3, s); p.box(28, -8, 30, -6, '#37c4b0')
    for x in (13, 42): p.box(x, 6, x + 5, 17, INK); p.box(x + 1, 7, x + 4, 16, s); p.box(x + 2, 9, x + 3, 14, '#3d6fd6')
    p.poly([(30, 4), (33, 0), (48, -13), (39, 2), (33, 6)], g); p.poly([(30, 4), (27, 0), (12, -13), (21, 2), (27, 6)], g)
    p.box(27, 1, 33, 7, INK); p.box(28, 2, 32, 6, '#e0453a'); p.box(28, 2, 30, 2, '#ff8a7a')
    for x in (21, 34): p.box(x, 20, x + 5, 24, INK); p.box(x + 1, 21, x + 4, 23, w)
def titan(p):
    n, l, k, g = '#2f4768', '#5478a6', '#1d2b45', '#d6a23a'
    for x in (13, 42): p.box(x + 1, -17, x + 3, -10, INK); p.box(x + 2, -16, x + 2, -10, g); p.box(x, -11, x + 5, 4, INK); p.box(x + 1, -10, x + 4, 3, k); p.box(x + 1, -10, x + 1, 3, l)
    p.poly([(17, 22), (16, 12), (16, 2), (20, -4), (26, -7), (34, -7), (40, -4), (43, 2), (43, 12), (42, 22), (37, 24), (37, 16), (23, 16), (23, 24)], n)
    p.box(19, -2, 24, 3, l); p.box(26, -6, 31, -5, l); p.box(39, 0, 41, 20, k); p.box(18, 8, 19, 19, l)
    p.box(25, -10, 34, -3, INK); p.box(26, -9, 33, -4, k); p.box(26, -9, 33, -9, l)
    p.box(18, 5, 41, 12, INK); p.box(19, 7, 40, 10, '#ffae2e'); p.box(20, 7, 33, 8, '#ffe79a'); p.box(36, 9, 40, 10, '#f07a16'); p.box(20, 13, 39, 15, k)
    for x in (12, 41): p.box(x, 6, x + 6, 14, INK); p.box(x + 1, 7, x + 5, 13, g); p.box(x + 1, 7, x + 5, 8, '#ffd98a')
def diamond(p):
    cs = ['#4fe0d6', '#33c4be', '#8df3ea', '#4fe0d6', '#b4fbf4', '#2aa9a8']
    p.box(16, -4, 41, 9, INK); p.box(16, 9, 21, 21, INK); p.box(38, 9, 41, 21, INK)
    for j in range(6):
        for i in range(6):
            if j > 2 and 0 < i < 5: continue
            x, y = 17 + i * 4, -3 + j * 4; c = cs[(i * 5 + j * 3 + (i * j) % 4) % 6] if i < 5 else ('#2aa9a8' if (i + j) % 2 else '#1d8f92')
            p.box(max(x, 39 if j > 2 and i == 5 else x), y, x + 3, y + 3, c)
    p.box(17, -3, 40, -3, '#d2fffb'); p.box(22, 9, 37, 9, INK); p.box(22, 10, 37, 10, '#c98a1c')
def hunter(p):
    o, l, k, r = '#ef7f2a', '#ffb868', '#b9521a', '#c83a2e'
    for x, d in ((15, -1), (44, 1)): p.poly([(x, 8), (x + 2 * d, -7), (x - 2 * d, 4)], '#ffd158')
    p.poly([(17, 21), (16, 11), (16, 3), (19, -4), (25, -8), (34, -8), (40, -4), (43, 3), (43, 11), (42, 21), (38, 23), (38, 17), (22, 17), (22, 23)], o)
    p.box(20, -3, 26, -1, l); p.box(18, 0, 21, 4, l); p.box(23, -6, 29, -5, l); p.box(40, 2, 41, 20, k); p.box(37, -3, 39, 0, k); p.box(27, -9, 32, -7, INK); p.box(28, -9, 31, -8, r)
    p.box(19, 5, 40, 16, INK); p.box(20, 6, 39, 15, '#3fc46c'); p.box(20, 6, 39, 8, '#7df0a0'); p.box(22, 7, 26, 8, '#eafff0'); p.box(22, 9, 23, 10, '#eafff0'); p.box(20, 14, 39, 15, '#2a9a52')
    for x in (26, 32): p.box(x - 1, 10, x, 13, '#1c5a34')
    for x in (12, 42): p.oval(x, 5, x + 5, 16, r); p.box(x + 2, 7, x + 2, 11, '#f0776a')
def kaiju(p):
    k, l, m = '#4c6b5e', '#6f9482', '#35503f'
    for q in ([(21, -6), (18, -14), (24, -10), (27, -17), (30, -9), (33, -12), (32, -5)], [(17, 4), (9, 0), (14, 5), (8, 9), (16, 11)], [(17, 14), (11, 13), (14, 17), (12, 21), (19, 20)]): p.poly(q, '#4cc3f5')
    p.box(26, -13, 27, -7, '#b9f1ff'); p.box(20, -11, 21, -8, '#b9f1ff'); p.box(12, 3, 15, 4, '#b9f1ff')
    p.poly([(18, 20), (16, 12), (16, 3), (19, -3), (25, -6), (34, -6), (40, -3), (43, 3), (43, 12), (41, 20), (37, 20), (38, 8), (22, 8), (22, 20)], k)
    p.box(20, -3, 30, -2, l); p.box(18, 1, 20, 8, l); p.box(39, 4, 41, 16, m); p.box(18, 16, 20, 19, m)
    p.poly([(20, 3), (24, 0), (38, 0), (44, 3), (44, 7), (41, 9), (20, 9)], l); p.box(22, 7, 42, 8, k); p.box(40, 3, 41, 4, m); p.box(36, 3, 37, 4, m)
    for x in (20, 38): p.poly([(x, 9), (x + 4, 9), (x + 2, 13)], '#ffffff')
    for x in (21, 34): p.oval(x, -8, x + 7, -1, '#ffe27a'); p.box(x + 4, -6, x + 5, -3, INK)
def street(p):
    a, l, k = '#6b4432', '#8a5c44', '#4a2c22'; B = [(29, -6, 11), (19, -3, 8), (40, -3, 8), (15, 5, 7), (44, 5, 7), (17, 12, 6), (42, 12, 6), (24, -10, 7), (35, -10, 7)]
    for x, y, r in B: p.oval(x - r - 1, y - r - 1, x + r + 1, y + r + 1, '#2b1814', False)
    for x, y, r in B: p.oval(x - r, y - r, x + r, y + r, a, False)
    for x, y, r in B: p.oval(x - r * .7, y - r * .75, x, y - r * .1, l, False)
    for x, y in ((33, -4), (41, 1), (22, 1), (44, 9), (18, 9), (27, -9), (37, -9)): p.box(x, y, x + 2, y + 1, k)
    p.eraser = (21, 6, 38, 22)
    p.box(20, 3, 39, 6, INK); p.box(20, 4, 39, 5, '#e0453a'); p.box(21, 4, 28, 4, '#ff8a7a')
def shades(p, gold):
    if gold:
        for x in (20, 30): p.oval(x, 7, x + 9, 17, '#ffc53a'); p.oval(x + 2, 9, x + 7, 15, '#7a3596', False); p.box(x + 3, 10, x + 4, 11, '#d9a8ee')
        p.box(29, 10, 30, 11, '#ffc53a')
    else:
        p.box(21, 9, 39, 10, INK)
        for x in (22, 31): p.box(x - 1, 9, x + 7, 14, INK); p.box(x, 10, x + 6, 13, '#232a45'); p.box(x + 1, 15, x + 5, 15, INK); p.box(x + 1, 10, x + 2, 10, '#cfe9ff'); p.box(x + 1, 11, x + 1, 11, '#cfe9ff')
def rock(p):
    h, l, g = '#2f2540', '#54456e', '#8571a8'
    p.poly([(20, 17), (19, 7), (19, 1), (22, -4), (27, -7), (34, -9), (42, -9), (47, -6), (48, -2), (45, 2), (41, 4), (39, 6), (39, 9), (23, 9), (22, 17)], h)
    p.poly([(24, -2), (29, -5), (36, -7), (43, -6), (45, -3), (41, -1), (34, -1), (27, 2)], l, None); p.box(33, -6, 41, -6, g); p.box(28, -4, 33, -4, g); p.box(23, 4, 33, 4, l); p.box(41, -3, 43, -3, h)
def star(p):
    r, l, k = '#dd3830', '#ff7a68', '#96241f'
    p.poly([(20, 6), (19, 0), (22, -5), (28, -7), (35, -7), (41, -3), (42, 3), (41, 7), (45, 8), (46, 10), (26, 10), (21, 9)], r)
    p.box(23, -4, 28, -3, l); p.box(21, 0, 22, 3, l); p.box(38, -1, 40, 5, k); p.box(27, 7, 44, 8, l); p.box(27, 9, 45, 9, k)
    p.oval(27, -5, 37, 5, '#ffffff')
    for y, a, b in ((-3, 32, 32), (-2, 31, 33), (-1, 29, 35), (0, 30, 34), (1, 30, 34), (2, 30, 31), (2, 33, 34)): p.box(a, y, b, y, '#f2a51e')
HEAD = dict(robot=robot, titan=titan, diamond=diamond, hunter=hunter, kaiju=kaiju, street=street, rock=rock, star=star)


# ---------- What he holds; the grip is at 55, 31 ----------
def hand(p, x, y): p.oval(x - 4, y - 3, x + 3, y + 3, '#fcc52f'); p.box(x - 2, y - 2, x, y - 1, '#ffee8e')
def saber(p, _):
    x = 55; p.box(x - 3, -11, x + 4, 24, '#ff5fb4'); p.box(x - 2, -12, x + 3, 24, '#ff5fb4'); p.box(x - 2, -10, x + 3, 24, '#ff9ad2'); p.box(x - 1, -9, x + 2, 24, '#ffffff')
    p.box(x - 3, 24, x + 4, 27, INK); p.box(x - 2, 25, x + 3, 26, '#3d6fd6'); p.box(x - 2, 28, x + 3, 37, INK); p.box(x - 1, 28, x + 2, 36, '#c5c8dd'); p.box(x - 1, 28, x, 36, '#ffffff'); hand(p, x, 31)
def chainsword(p, _):
    x = 55
    for i in range(6):
        y = 18 - i * 6; w = 5 - i // 3; p.box(x - w - 2, y + 1, x + w + 3, y + 3, INK); p.box(x - w - 1, y + 2, x + w + 2, y + 2, '#8fa0ba')
        p.box(x - w, y, x + w + 1, y + 5, INK); p.box(x - w + 1, y + 1, x + w, y + 5, '#b9c4d6'); p.box(x - w + 1, y + 1, x - 1, y + 5, '#edf2fa'); p.box(x, y + 5, x + 1, y + 6, '#ff9a2e')
    p.poly([(x - 4, -12), (x, -19), (x + 1, -19), (x + 5, -12)], '#edf2fa'); p.box(x + 2, -14, x + 3, -13, '#b9c4d6')
    p.box(x - 8, 23, x + 9, 27, INK); p.box(x - 7, 24, x + 8, 26, '#d6a23a'); p.box(x - 7, 24, x + 8, 24, '#ffd98a'); p.box(x - 2, 28, x + 3, 38, INK); p.box(x - 1, 28, x + 2, 37, '#2f4768'); hand(p, x, 32)
def dsword(p, _):
    c = {(i, i): '#7a4d26' if i else '#5a3516' for i in range(3)}; c.update({q: '#1d8f92' for q in ((3, 3), (4, 2), (2, 4), (5, 2), (2, 5), (5, 1), (1, 5))})
    for i in range(4, 13): c[(i, i)] = '#d8fffb'; c[(i + 1, i)] = '#33c4be'; c[(i, i + 1)] = '#6ff0e5'
    c[(13, 13)] = '#d8fffb'; at = lambda i, j: (50 + i * 2, 35 - j * 2)
    for q in c: x, y = at(*q); p.box(x - 1, y - 1, x + 2, y + 2, INK)
    for q, v in c.items(): x, y = at(*q); p.box(x, y, x + 1, y + 1, v)
    hand(p, 53, 33)
def cannon(p, _):
    k, l, m = '#4f8f55', '#8fd092', '#326038'
    p.poly([(45, 27), (51, 26), (51, 37), (45, 35)], '#fcc52f'); p.box(46, 28, 50, 29, '#ffee8e')
    p.box(50, 24, 64, 38, INK); p.box(51, 25, 63, 37, k); p.box(51, 25, 63, 28, l); p.box(51, 34, 63, 37, m)
    p.box(54, 23, 58, 39, INK); p.box(55, 24, 57, 38, '#ffd158'); p.box(55, 24, 57, 27, '#fff0b0'); p.box(55, 34, 57, 38, '#b8801c')
    p.poly([(64, 25), (70, 27), (70, 35), (64, 37)], k); p.box(65, 27, 69, 28, l); p.box(65, 33, 69, 34, m); p.box(70, 28, 72, 34, INK); p.box(70, 29, 71, 33, '#ffe27a'); p.box(70, 30, 71, 31, '#ffffff')
def mic(p, x, y, c, hi, top, dot):
    p.box(x - 2, y - 5, x + 3, y + 5, INK); p.box(x - 1, y - 4, x + 2, y + 4, c); p.box(x - 1, y - 4, x - 1, y + 4, hi); p.oval(x - 4, y - 13, x + 5, y - 4, top)
    for i in range(-2, 4):
        for j in range(-11, -5):
            if (i + j) % 2 and p.k > .75: p.box(x + i, y + j, x + i, y + j, dot)
    p.box(x - 2, y - 11, x - 1, y - 10, '#ffffff')
def goldmic(p, _): p.poly([(46, 35), (53, 29), (56, 32), (50, 40)], '#fcc52f'); mic(p, 55, 30, '#d6a23a', '#ffe79a', '#ffd75e', '#c98a1c'); hand(p, 55, 31)
def standmic(p, ground):
    x = 55; g = 31 + ground / p.k  # the stand reaches the ground
    p.box(x - 1, 32, x + 2, g, INK); p.box(x, 32, x + 1, g, '#c4c8d8'); p.box(x - 6, g - 1, x + 7, g + 1.5, INK); p.box(x - 5, g, x + 6, g + .5, '#54456e')
    p.poly([(47, 34), (53, 28), (56, 31), (51, 39)], '#fcc52f'); mic(p, x, 29, '#444c64', '#8b93b0', '#dfe2f0', '#8b8fa8'); hand(p, x, 31)
HOLD = dict(robot=saber, titan=chainsword, diamond=dsword, hunter=cannon, street=goldmic, rock=standmic)

# ---------- Clothes: his own shading in other colours ----------
CHEST = {'robot': ('#8f94b8', '#c9cce0', '#f1f1f8', '#ffffff'), 'titan': ('#1d2b45', '#2f4768', '#456391', '#6a8cba'), 'diamond': ('#1d8f92', '#33c4be', '#5fe6dc', '#b4fbf4'), 'hunter': ('#a83a1c', '#dd6420', '#f58a35', '#ffb868')}
BELT = {'robot': ('#28489a', '#3d6fd6', '#6f9bf0'), 'titan': ('#111b30', '#1d2b45', '#2f4768'), 'diamond': ('#157276', '#1d8f92', '#33c4be'), 'hunter': ('#7d1f1c', '#b8302a', '#e0574a'), 'rock': ('#1d1626', '#33283c', '#54455f'), 'star': ('#96241f', '#d2342c', '#f0675a')}
CAPE = {'rock': ('#1d1626', '#3b2f49', '#5a4a6a'), 'star': ('#28489a', '#3d6fd6', '#6f9bf0')}
BOOT = {'robot': ('#d9dbe8', '#e0453a', '#ffffff'), 'titan': ('#2f4768', '#1d2b45', '#456391'), 'diamond': ('#33c4be', '#1d8f92', '#9cf5ee'), 'hunter': ('#dd6420', '#b8302a', '#ffb868'), 'kaiju': ('#4c6b5e', '#35503f', '#7a9c8a'), 'street': ('#e0453a', '#ffffff', '#ff8a7a'), 'rock': ('#33283c', '#7a688c', '#54455f'), 'star': ('#d2342c', '#ffffff', '#f0675a')}

def recolour(a, mask, cs):
    cs = [hexc(c) for c in cs]; l = a[..., :3].mean(-1)
    for y, x in np.argwhere(mask & (a[..., 3] > 0) & (l >= 70)): v = l[y, x]; a[y, x] = cs[min(len(cs) - 1, int(np.searchsorted((135, 172, 205), v, side='right')))]


def dress(form, name, c, a, d, held=False):
    """Returns (picture with him in it, picture of the cape behind him or None), both as (colours, solid, data for the atlas)."""
    F = FORMS[form]; h, w = a.shape; base = HELD.get(form) if held else None
    q = 0.68 if held else 1; ex, ey, ek = F['eye']; ratio = w / BASE_W[form] if held else 1
    if held: ex, ey = base; ek *= q
    L, T, R, Bo = PAD; W, H = w + L + R, h + T + Bo
    src = np.zeros((h, w, 4), np.uint8); src[..., :3] = np.clip(c, 0, 255); src[..., 3] = a * 255
    Y, X = np.mgrid[:h, :w]; X = X / ratio; Yb = Y / ratio
    if form == 'runner': src[(Yb < F['top']) & (X > 39)] = 0; src[(Yb < 9) & (X > 45) & (src[..., 0].astype(int) - src[..., 1] > 90)] = 0
    elif form == 'cool': src[(Yb < F['top']) | ((Yb < 18) & ((X < 12) | (X > 33)))] = 0
    elif form != 'king': src[Yb < F['top']] = 0
    body = F.get('body')
    if body:
        x0, x1, y0, y1, y2 = body; m = (X >= x0) & (X < x1)
        if F.get('wing'): im = Image.new('L', (w, h)); ImageDraw.Draw(im).polygon([(x * ratio, y * ratio) for x, y in F['wing']], fill=1); m &= np.asarray(im) == 0; m &= ~((X < 15) & (Yb < 26))
        if name in CHEST:
            recolour(src, m & (Yb >= y0) & (Yb < y1), CHEST[name])
            if name == 'diamond': k = m & (Yb >= y0) & (Yb < y1) & ((X // 4 + Yb // 4) % 2 == 0) & (src[..., 3] > 0) & (src[..., :3].mean(-1) > 90); src[k, :3] = src[k, :3] * .84
        if name in BELT: recolour(src, m & (Yb >= y1) & (Yb < y2), BELT[name])
    im = Image.new('RGBA', (W, H)); im.alpha_composite(Image.fromarray(src), (L, T)); D = ImageDraw.Draw(im); back = None
    ground = (d.get('hipY', h) + d.get('leg', 0)) if form not in ('egg', 'tub') else h
    if body and F.get('neck'):
        nx, ny, n0, n1 = [v * ratio for v in F['neck']]; bk = n0 / 9
        if name in CAPE:
            by = ground - 4 * ratio if not held else h; pts = [(-n0, 0), (-n0 - (n1 - n0) * .45, (by - ny) * .3), (-n1 + 2, (by - ny) * .72), (-n1, by - ny - 1), (-n1 * .6, by - ny + 1), (-n1 * .3, by - ny - 1), (0, by - ny + 1), (n1 * .3, by - ny - 1), (n1 * .6, by - ny + 1), (n1, by - ny - 1), (n1 - 2, (by - ny) * .72), (n0 + (n1 - n0) * .45, (by - ny) * .3), (n0, 0)]
            m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon([(x + nx + L, y + ny + T) for x, y in pts], fill=1); m = np.asarray(m) > 0; b = np.zeros((H, W, 4), np.uint8); yy, xx = np.mgrid[:H, :W]; cs = [hexc(v) for v in CAPE[name]]
            fold = np.abs((xx - nx - L) / n1) / (.35 + .65 * np.clip((yy - ny - T) / max(1, by - ny), 0, 1)); b[m] = cs[1]; b[m & (np.abs(fold - .74) < .08)] = cs[2]; b[m & (fold < .45)] = cs[0]; b[m & (np.abs(fold - .95) < .05)] = cs[0]; b[nd.binary_dilation(m) & ~m] = INK; back = b
        if name in ('rock', 'star') and not held: p = Pen(im, 34, 33, nx + 3 * bk, (body[3] + body[4]) / 2, max(.75, min(1, bk))); p.box(32, 31, 36, 35, INK); p.box(33, 32, 35, 34, '#ffc53a'); p.box(34, 33, 34, 33, '#d2342c')
        if name in ('titan', 'hunter') and body[2] < 90: p = Pen(im, 29, 27, nx + 8 * bk * (form == 'big'), (body[2] + body[3]) / 2 * ratio, max(.5, bk) * (.9 if form == 'big' else .75)); p.oval(26, 24, 32, 30, '#ff9a2e' if name == 'titan' else '#5cf08a'); p.box(28, 25, 29, 26, '#ffffff')
        if name == 'robot' and body[2] < 90 and not held: p = Pen(im, 29, 25, nx, body[2] + 4 * bk, max(.6, bk)); [(p.box(29 + s * 5 - 2, 24, 29 + s * 5 + 2, 27, INK), p.box(29 + s * 5 - 2, 24, 29 + s * 5 + 2, 26, '#ffc53a')) for s in (-1, 1)]
        if name == 'street':
            p = Pen(im, 29, 20, nx, ny, max(.5, bk)); ch = [(20, 20), (21, 22), (23, 24), (25, 26), (27, 27), (29, 28), (31, 28), (33, 27), (35, 26), (37, 24), (38, 22), (39, 20)]
            for x, y in ch: p.box(x - 1, y - 1, x + 2, y + 2, '#6b3a08')
            for i, (x, y) in enumerate(ch): p.box(x, y, x + 1, y + 1, '#ffd75e' if i % 2 else '#ffb52b')
            p.oval(26, 28, 34, 36, '#ffc53a'); p.box(29, 31, 31, 31, '#8f5a00'); p.box(29, 32, 29, 33, '#8f5a00'); p.box(29, 34, 31, 34, '#8f5a00')
    # the head gear; what the opening of the hair shows is put back
    p = Pen(im, 29, 13, ex, ey, ek); face = im.copy(); HEAD[name](p)
    if form == 'runner' or name == 'street':
        if form == 'runner': x0, y0, x1, y1 = [round(v * ratio) for v in (37, 8, 54, 15)]; box = (x0 + L, y0 + T, x1 + L, y1 + T)
        else: (x0, y0), (x1, y1) = p.f(20.5, 6), p.f(38, 26); box = (round(x0), round(y0), round(x1), round(y1))
        if name in ('street', 'star', 'rock', 'robot', 'kaiju'): im.alpha_composite(face.crop(box), box[:2])
        elif form == 'runner': box = (round(46 * ratio) + L, box[1], box[2], box[3]); im.alpha_composite(face.crop(box), box[:2])
    if name in ('street', 'rock'): shades(p, name == 'street')
    if name in HOLD and F.get('hand') and not held: x, y, k = F['hand']; HOLD[name](Pen(im, 55, 31, x, y, k), ground - y)
    def cut(arr):
        ys, xs = np.nonzero(arr[..., 3] > 0); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; e = dict(d); e['ax'] = int(d['ax'] + L - x0); e['ay'] = int(d['ay'] + T - y0); e['ox'] = int(L - x0); e['oy'] = int(T - y0)
        if d.get('hips'): e['hips'] = [round(float(v + L - x0), 1) for v in d['hips']]
        if d.get('eyes') and name not in BLIND: e['eyes'] = [[int(x + L - x0), int(y + T - y0)] for x, y in d['eyes']]
        else: e.pop('eyes', None)
        return arr[y0:y1, x0:x1, :3].astype(float), arr[y0:y1, x0:x1, 3] > 0, e
    front = np.asarray(im)
    return cut(front), cut(back) if back is not None else None
BASE_W = {}

def boot(name, k=1.0):
    """One foot; the leg comes from above, the toes point right."""
    im = Image.new('RGBA', (13, 10)); d = ImageDraw.Draw(im); c, sole, l = [hexc(v) for v in BOOT[name]]; high = 7 if name in ('robot', 'titan', 'diamond', 'hunter', 'kaiju', 'rock') else 5
    d.rectangle((1, 9 - high, 7, 9), fill=INK); d.rectangle((1, 5, 10, 9), fill=INK); d.rectangle((2, 10 - high, 6, 8), fill=c); d.rectangle((2, 6, 9, 7), fill=c); d.rectangle((2, 8, 9, 8), fill=sole); d.line((2, 10 - high, 5, 10 - high), fill=l)
    a = np.asarray(im)[:, :12]; return a[..., :3].astype(float), a[..., 3] > 0, dict(ax=4, ay=10)


def all_outfits(out):
    """Adds every form in every outfit to the pictures of draw.py."""
    for f in FORMS: BASE_W[f] = out['c_' + f][1].shape[1]
    for n in NAMES:
        out['boot_' + n] = boot(n)
        for f in FORMS:
            if n in GROWN and f not in ('big', 'king'): continue
            for held in (False, True):
                k = f'c_h_{f}' if held else f'c_{f}'
                if k not in out or (held and f not in HELD): continue
                pic, back = dress(f, n, *out[k], held); out[f'{k}+{n}'] = pic
                if back and not held: out[f'{k}+{n}_b'] = back
