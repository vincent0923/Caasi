#!/usr/bin/env python3
"""Draws all sprites of the pixel theme into one picture. Maintainer tool, needs Pillow, numpy and scipy.

birds.png holds Chad and his forms, traced from the kid's own drawings; everything else is drawn here.
Writes atlas.png and atlas.json, which scene3d.mjs bundles into themes/chad/scene3d.js,
and the still pictures of his forms and of the nest (themes/chad/chad-*.png, nest.png):
    python3 tools/theme-art/pixel/draw.py
"""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

HERE = os.path.dirname(os.path.abspath(__file__))
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (0, 2, 4)], float)
R = lambda s: np.array([hx(c) for c in s.split()])
YEL = R('A04C20 CC7418 F09C1C FCC42C FCE058 FCF49C'); RED = R('4C0C2C 7C1030 AC1C30 D43830 F0604C FC9C80')
BRN = R('341C24 543028 7C4C34 A47048 CC9C64'); STR = R('805424 AC7C2C D4A43C F0CC5C FCEC98'); BLU = R('182050 20347C 3050AC 4874D0 74A4F0')
GRN = R('184C38 1C6840 309050 50B858 88D868 C8F488'); PIN = R('184858 1C6458 2C8460 48A870 80CC88'); WHT = R('7078A8 A0A8D0 D0D8F0 F4F8FC FFFFFF')
GRY = R('3C3C54 5C5C74 848CA4 B4BCCC E8F0F8'); ORG = R('8C2C18 C04C14 E87818 FCA038 FCCC70'); GLD = R('985010 C88018 F0B424 FCDC50 FCF8B0'); INK = R('301828')
out = {}


class Sp:
    """A small picture made of shaded balls and polygons."""
    def __init__(s, w, h): s.w, s.h = w, h; s.c = np.zeros((h, w, 3)); s.a = np.zeros((h, w), bool); s.Y, s.X = np.mgrid[0:h, 0:w]
    def ell(s, cx, cy, rx, ry, ramp, rot=0, L=(-.45, -.62, .62), lo=-.35, clip=None):
        r = math.radians(rot); dx, dy = s.X - cx, s.Y - cy; u = (dx * math.cos(r) + dy * math.sin(r)) / rx; v = (-dx * math.sin(r) + dy * math.cos(r)) / ry; q = u * u + v * v; m = q <= 1
        if clip is not None: m &= clip
        nz = np.sqrt(np.clip(1 - q, 0, 1)); nx = u * math.cos(r) - v * math.sin(r); ny = u * math.sin(r) + v * math.cos(r); l = nx * L[0] + ny * L[1] + nz * L[2]
        i = np.clip(((l - lo) / (1 - lo) * len(ramp)).astype(int), 0, len(ramp) - 1); s.c[m] = ramp[i[m]]; s.a |= m; return m
    def poly(s, pts, ramp, f=2, clip=None):
        im = Image.new('1', (s.w, s.h)); ImageDraw.Draw(im).polygon([tuple(p) for p in pts], fill=1); m = np.array(im)
        if clip is not None: m &= clip
        i = np.full(m.shape, f) if not callable(f) else f(s.X, s.Y); i = np.clip(i.astype(int), 0, len(ramp) - 1); s.c[m] = ramp[i[m]]; s.a |= m; return m
    def box(s, x0, y0, x1, y1, ramp, f=2): return s.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], ramp, f)
    def px(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h: s.c[y, x] = hx(c) if isinstance(c, str) else c; s.a[y, x] = True
    def line(s, x0, y0, x1, y1, c, w=1):
        im = Image.new('1', (s.w, s.h)); ImageDraw.Draw(im).line([x0, y0, x1, y1], fill=1, width=w); m = np.array(im); s.c[m] = hx(c) if isinstance(c, str) else c; s.a |= m; return m
    def outline(s, k=(.32, .24, .36)):
        a = np.pad(s.a, 1); c = np.pad(s.c, ((1, 1), (1, 1), (0, 0))); o = np.zeros_like(a); n = np.zeros_like(c); cnt = np.zeros(a.shape)
        for d in ((0, 1), (0, -1), (1, 0), (-1, 0)): b = np.roll(a, d, (0, 1)); o |= b; n += np.roll(c, d, (0, 1)) * b[..., None]; cnt += b
        o &= ~a; c[o] = n[o] / cnt[o][:, None] * np.array(k); t = Sp(s.w + 2, s.h + 2); t.c, t.a = c, a | o; return t


def put(name, s, ax=.5, ay=None, **k):
    """Cuts the empty border off. ax, ay: the point that is placed (a share of the width, a row of the picture)."""
    c, a = (s.c, s.a) if isinstance(s, Sp) else s; w0 = a.shape[1]; X = ax * w0 if ax <= 1 else ax
    ys, xs = np.nonzero(a); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    out[name] = (c[y0:y1, x0:x1], a[y0:y1, x0:x1], dict(ax=int(round(X - x0)), ay=int(round((y1 if ay is None else ay) - y0)), **k))


# ---------- Soft shapes with clean lines: drawn large, then reduced to three tones and an outline ----------
T3 = dict(olive='46582E 6F8A4A 9CB86C', red='A81C34 EC4038 FC8C70', skin='E09468 FCC898 FCE4C8', hair='382018 6C4028 98643C', blue='2C4498 4878E0 80ACFC', brn='683818 A86430 D89850', gold='C88C2C F4CC58 FCECA0', white='B0BCDC F4F4FC FFFFFF', apron='B8B4C8 F4F0F0 FFFFFF', shirt='A89060 DCCCA4 F8F0D8', navy='242A40 444C64 6C7690', yel='E0901C FCD038 FCF090', org='C05010 F88C20 FCC060', grey='606880 A8B0C8 E8ECFC', sky='2878B8 50B0E8 A0E0FC', iron='282838 4C4C60 7C7C94', green='287040 50B048 98DC68', lila='4840A0 7868D0 A89CF0', pink='D05870 F48C98 FCC0C0')
T3 = {k: R(v) for k, v in T3.items()}


class Vec:
    def __init__(s, w, h): s.w, s.h = w, h; s.im = Image.new('L', (w * 8, h * 8), 0); s.d = ImageDraw.Draw(s.im); s.ln = Image.new('L', (w * 8, h * 8), 0); s.dl = ImageDraw.Draw(s.ln); s.n = ['']
    def q(s, p): return [(x * 8, y * 8) for x, y in p]
    def poly(s, c, p, w=1.3):
        s.n.append(c); s.d.polygon(s.q(p), fill=len(s.n) - 1); s.dl.polygon(s.q(p), fill=0)
        if w: s.dl.line(s.q(p) + s.q(p)[:2], fill=255, width=int(w * 8), joint='curve')
    def ell(s, c, x, y, a, b, w=1.3): s.n.append(c); B = [(x - a) * 8, (y - b) * 8, (x + a) * 8, (y + b) * 8]; s.d.ellipse(B, fill=len(s.n) - 1); s.dl.ellipse(B, fill=0, outline=255 if w else 0, width=max(1, int(w * 8)))
    def line(s, p, w=1.2): s.dl.line(s.q(p), fill=255, width=int(w * 8), joint='curve')
    def done(s, z, ink=.36, flat=.4):
        """z: how many units of the drawing make one pixel."""
        m = np.array(s.ln) > 127; cat = np.array(s.n + [''] * (256 - len(s.n)), dtype='<U6')[np.array(s.im)]; H, W = int(round(s.h / z)), int(round(s.w / z)); k = z * 8
        full = (cat != '') | m; has = (cat != '') & ~m; idx = nd.distance_transform_edt(~has, return_distances=False, return_indices=True); cc = cat[idx[0], idx[1]]
        ys = np.minimum(((np.arange(H) + .5) * k).astype(int), m.shape[0] - 1); xs = np.minimum(((np.arange(W) + .5) * k).astype(int), m.shape[1] - 1); area = lambda q: nd.uniform_filter(q.astype(float), int(k))[np.ix_(ys, xs)]
        A = area(full) > .42; I = area(m) > flat; cs = cc[np.ix_(ys, xs)]; A |= I; o = np.zeros((H, W, 3)); cz = np.where(I, '', cs)
        for c in np.unique(cs):
            if c not in T3: continue
            lb, nn = nd.label(A & (cz == c))
            for j in range(1, nn + 1):
                r = lb == j; yx = np.nonzero(r); sz = min(np.ptp(yx[0]), np.ptp(yx[1])) + 1; d = max(1, int(round(sz * .17))); g = nd.binary_closing(np.pad(r, 4), iterations=2)[4:-4, 4:-4] | r
                def sh(dx, dy): p = np.pad(g, 30); return np.roll(p, (-dy, -dx), (0, 1))[30:-30, 30:-30]
                dk = r & ~sh(d, int(d * 1.2)); hi = r & ~sh(-d, -int(d * 1.3)) & (sz > 6); o[r] = T3[c][1]; o[hi] = T3[c][2]; o[dk & ~hi] = T3[c][0]
        for y, x in zip(*np.nonzero(I)): c = cs[y, x]; o[y, x] = (T3[c][0] if c in T3 else hx('604030')) * ink + np.array((6, 0, 14))
        return o, A


def blob(pts, n=8):
    p = np.array(pts, float); k = len(p); r = []
    for i in range(k):
        a, b, c, d = p[i - 1], p[i], p[(i + 1) % k], p[(i + 2) % k]
        for t in np.linspace(0, 1, n, False): r.append(tuple(.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3)))
    return r


# ---------- The farmer: parts, the app puts them together for every pose ----------
Z = 124 / 82  # units of the drawing per pixel
def plaid(r, y0=0):
    o, a = r; yy, xx = np.mgrid[0:o.shape[0], 0:o.shape[1]]; m = np.zeros(a.shape, bool)
    for c in T3['red']: m |= np.abs(o - c).sum(2) < 9
    o[m & ((xx % 5 == 1) | (yy % 5 == 1))] *= (.74, .62, .7); return o, a


def farmer():
    # torso, 46 is the middle; row 84 are the hips. yaw: 0 front, 1 half, 2 side, 3 back
    # t: the uncle, u: the aunt, in the same clothes with narrower shoulders, a waist and round hips
    for stage, yaw, who in [(a, b, c) for a in (1, 2, 3) for b in range(4) for c in 'tu']:
            name = 'fqsb'[yaw]; slim = (lambda x, y: x) if who == 't' else (lambda x, y: 46 + (x - 46) * float(np.interp(y, [56, 62, 71, 80, 86, 101], [.88, .84, .8, 1.02, 1.08, .98])))
            v = Vec(92, 124); s = (0, 6, 11, 0)[yaw]; n = (1, .94, .74, 1)[yaw]; back = yaw == 3; X = lambda x: 46 + (x - 46) * n; P = lambda p: [(X(slim(x, y)), y) for x, y in p]; F = lambda p: [(X(slim(x, y)) + s * (1 - abs(x - 46) / 40), y) for x, y in p]
            v.poly('red' if stage == 1 else 'shirt', P([(31, 56), (61, 56), (61, 64), (61.5, 72), (63, 84), (29, 84), (30.5, 72), (31, 64)]))
            if stage == 1:
                v.poly('blue', P([(29.5, 74), (62.5, 74), (62, 88), (30, 88)]), 1.1)
                if back: v.poly('blue', P([(38, 66), (54, 66), (58, 76), (34, 76)]), 0); v.poly('blue', P([(35, 56), (39.5, 56), (50, 68), (45, 68)]), 1); v.poly('blue', P([(57, 56), (52.5, 56), (42, 68), (47, 68)]), 1); v.line(P([(34, 81), (43, 81), (42, 87), (35, 87), (34, 81)]), 1); v.line(P([(49, 81), (58, 81), (57, 87), (50, 87), (49, 81)]), 1)
                else:
                    v.poly('blue', F([(35, 67), (57, 67), (58, 77), (34, 77)]), 1); v.poly('blue', F([(34, 56), (38.5, 56), (39, 69), (35, 69)]), 1); v.poly('blue', F([(53.5, 56), (58, 56), (57, 69), (53, 69)]), 1); v.line(F([(40, 73), (52, 73), (51, 79), (41, 79), (40, 73)]), 1)
                    for x in (37, 55): v.ell('gold', F([(x, 69)])[0][0], 69, 1.8, 1.8, .6)
            else:
                v.poly('navy', P([(29.5, 80), (62.5, 80), (62, 88), (30, 88)]), 1)
                if back: v.line(P([(38, 56), (46, 62), (54, 56)]), 1.4); v.line(P([(30, 75), (62, 75)]), 1.6); v.poly('apron', blob(P([(46, 75), (39, 72), (36, 77), (41, 79)]))); v.poly('apron', blob(P([(46, 75), (53, 72), (56, 77), (51, 79)])))
                else:
                    v.line(F([(37, 56), (38, 62)]), 1.4); v.line(F([(55, 56), (54, 62)]), 1.4); v.poly('apron', F([(36, 61), (56, 61), (59, 76), (62, 101), (30, 101), (33, 76)])); v.line(F([(33, 76), (59, 76)]), .9); v.line(F([(40, 82), (52, 82), (51, 90), (41, 90), (40, 82)]), 1)
                    if stage == 3: c = F([(46, 69)])[0]; v.poly('red', [(c[0] + math.sin(i * math.pi / 5) * (5 if i % 2 == 0 else 2.2), c[1] - math.cos(i * math.pi / 5) * (5 if i % 2 == 0 else 2.2)) for i in range(10)], .5)
            put(f'{who}{stage}{name}', plaid(v.done(Z)) if stage == 1 else v.done(Z), 46 / Z, 84 / Z)
    # head: the middle of the glasses (46, 38.5) is the anchor
    v = Vec(92, 124); v.poly('skin', [(28, 24), (64, 24), (64.5, 42), (62, 50), (55, 57), (47, 59.5), (38, 57), (31, 50), (27.5, 42)]); v.poly('hair', [(27, 20), (65, 20), (65, 30), (61, 27), (58, 32), (54, 27.5), (50, 32), (46, 27.5), (42, 32), (38, 27.5), (34, 32), (31, 27), (27, 30)], 1); put('head', v.done(Z), 46 / Z, 38.5 / Z)
    v = Vec(92, 124); v.poly('skin', [(37, 48), (55, 48), (54, 59), (38, 59)]); v.poly('hair', blob([(27, 22), (27, 40), (30, 50), (35, 52), (38, 56), (42, 52), (46, 57), (50, 52), (54, 56), (57, 52), (62, 50), (65, 40), (65, 22), (46, 17)], 6), 1.1); put('headb', v.done(Z), 46 / Z, 38.5 / Z)
    v = Vec(92, 124); v.ell('skin', 46, 38, 5.4, 6.4); v.line([(44.6, 36), (47, 37.5), (45.4, 40.5)], .9); put('ear', v.done(Z), 46 / Z, 38.5 / Z)
    # her hair: tidy, messy, wild. f: behind the body, s: seen from the side (she looks to the right), b: on her back
    for stage, r in ((1, 0), (2, 3), (3, 6)):
        e = lambda x, y, i: (x + (r if i % 2 else -r * .4) * (1 if x > 46 else -1), y + (i % 3 - 1) * r * .8)
        tips = lambda x0, x1, y, n: [e(x0 + (x1 - x0) * i / (n - 1), y + (0 if i % 2 else 5 + r * .7), i) for i in range(n)]
        v = Vec(92, 124); v.poly('hair', [(29, 22), (63, 22), (68, 40), (71 + r * .6, 56), (72 + r, 68)] + tips(71 + r, 21 - r, 76, 11) + [(20 - r, 68), (21 - r * .6, 56), (24, 40)], 1.2); put(f'mane{stage}f', v.done(Z), 46 / Z, 38.5 / Z)
        v = Vec(92, 124); v.poly('hair', [(30, 20), (48, 20), (45, 44), (39, 54), (37, 68)] + tips(36, 18 - r, 80, 6) + [(18 - r, 62), (22, 42)], 1.2); [v.line([(x, 46), (x - 4, 74)], .8) for x in (29, 34)]; put(f'mane{stage}s', v.done(Z), 46 / Z, 38.5 / Z)
        v = Vec(92, 124); v.poly('hair', [(28, 24), (64, 24), (66, 42), (65 + r * .5, 60)] + tips(64 + r, 28 - r, 82, 9) + [(27 - r * .5, 60), (26, 42)], 1.2); [v.line([(x, 40), (46 + (x - 46) * .85, 78)], .8) for x in (37, 46, 55)]; put(f'mane{stage}b', v.done(Z), 46 / Z, 38.5 / Z)
    v = Vec(92, 124); v.poly('hair', blob([(43, 24), (49, 26), (50, 42), (48, 56), (45, 68), (42, 60), (42, 44)]), 1); put('strand', v.done(Z), 46 / Z, 38.5 / Z)
    v = Vec(92, 124); v.ell('gold', 46, 19.5, 30, 6.2); v.poly('gold', [(30, 18), (33, 6), (39, 2.5), (53, 2.5), (59, 6), (62, 18), (54, 20.5), (38, 20.5)]); v.poly('red', [(30.4, 14), (61.6, 14), (62.2, 18.6), (54, 21), (38, 21), (29.8, 18.6)], 1); put('hat', v.done(Z), 46 / Z, 38.5 / Z)
    v = Vec(92, 124); v.poly('hair', [(26, 31), (22, 25), (26, 24), (22, 16), (29, 16), (28, 9), (36, 12), (39, 5), (45, 10), (51, 4), (54, 10), (61, 7), (61, 14), (69, 13), (65, 20), (70, 25), (65, 26), (66, 32), (61, 28), (58, 33), (54, 28), (49, 33), (45, 28), (40, 33), (36, 28), (32, 33), (30, 28)], 1.2); put('mess', v.done(Z), 46 / Z, 38.5 / Z)
    v = Vec(92, 134); D = 10; v.poly('hair', [(x, y + D) for x, y in [(26, 31), (15, 26), (24, 22), (12, 13), (25, 14), (20, 1), (32, 9), (33, -7), (41, 5), (47, -9), (52, 5), (61, -6), (61, 9), (73, 2), (68, 14), (80, 14), (69, 22), (77, 27), (66, 31), (61, 27), (58, 32), (53, 27), (48, 31), (44, 27), (39, 32), (35, 27), (31, 31)]], 1.2); put('spike', v.done(Z), 46 / Z, (38.5 + D) / Z)
    v = Vec(30, 20); v.poly('brn', [(8, 3), (18, 3), (18, 8), (26, 10), (26, 16), (8, 16)]); v.line([(8, 13.4), (26, 13.4)], .8); put('boots', v.done(Z), 13 / Z, 9 / Z)
    v = Vec(26, 20); v.poly('brn', blob([(8, 3), (18, 3), (20, 10), (20, 16), (13, 17), (6, 16), (6, 10)])); put('bootf', v.done(Z), 13 / Z, 9 / Z)


# ---------- Things he holds: the anchor is the hand ----------
def items():
    def it(name, w, h, ax, ay, f, z=Z): v = Vec(w, h); f(v); put(name, v.done(z), ax / z, ay / z)
    def bowl(v):
        v.ell('gold', 20, 9, 14, 6.5); v.poly('brn', [(3, 10), (37, 10), (32, 21), (25, 25), (15, 25), (8, 21)])
    it('bowl', 40, 28, 20, 20, bowl)
    def wcan(v): v.poly('sky', [(24, 16), (36, 5), (39, 8), (28, 23)]); v.ell('sky', 37.5, 6, 4, 3); v.line([(10, 12), (16, 3), (22, 12)], 2.4); v.poly('sky', [(6, 12), (26, 12), (28, 32), (4, 32)])
    it('wcan', 44, 34, 16, 4, wcan)
    def spoon(v): v.poly('brn', [(8, 2), (11, 2), (11, 24), (8, 24)], 1); v.poly('brn', blob([(9.5, 22), (15, 28), (9.5, 36), (4, 28)]))
    it('spoon', 20, 38, 9.5, 6, spoon)
    def cup(v): v.line([(16, 8), (21, 9), (20, 15), (16, 16)], 1.8); v.poly('red', [(4, 5), (17, 5), (16, 20), (5, 20)]); v.ell('sky', 10.5, 5.5, 6, 2, .8)
    it('cup', 24, 22, 10, 14, cup)
    def book(v): v.poly('red', [(3, 5), (21, 8), (39, 5), (39, 28), (21, 31), (3, 28)]); v.ell('white', 30, 18, 5, 4.4, .9); v.ell('white', 33.5, 13, 3, 3, .9); v.line([(21, 8), (21, 31)], 1.4); v.poly('org', [(36.5, 12), (39, 13.5), (36.5, 14.6)], .6)
    it('book', 42, 34, 21, 24, book)
    def pan(v): v.poly('iron', [(17, 24), (21, 24), (21, 42), (17, 42)], 1); v.ell('iron', 19, 14, 13, 13); v.ell('grey', 19, 14, 9.5, 9.5, .8)
    it('pan', 38, 44, 19, 38, pan)
    def knife(v): v.poly('brn', [(6, 28), (11, 28), (11, 40), (6, 40)]); v.poly('white', [(5, 28), (13, 28), (13, 14), (6, 2)])
    it('knife', 18, 42, 8.5, 35, knife)
    def key(v): v.ell('gold', 9, 7, 5.5, 5.5); v.n.append(''); v.ell('white', 9, 7, 2, 2, .8); v.poly('gold', [(7.6, 12), (10.4, 12), (10.4, 27), (15, 27), (15, 23), (10.4, 23), (7.6, 27)], 1)
    it('key', 20, 30, 9, 4, key)
    def worm(v): v.poly('pink', blob([(8, 2), (13, 8), (9, 14), (14, 22), (10, 24), (5, 15), (8, 9), (4, 3)]))
    it('worm', 18, 26, 8, 3, worm)
    def tube(v): v.poly('navy', [(26, 14), (31, 14), (30, 23), (25, 23)]); v.poly('olive', [(6, 6), (66, 6), (66, 14), (6, 14)]); v.poly('olive', [(64, 4), (71, 4), (71, 16), (64, 16)]); v.poly('olive', [(0, 3), (8, 6), (8, 14), (0, 17)]); v.poly('gold', [(44, 6), (48, 6), (48, 14), (44, 14)]); v.poly('navy', [(32, 0), (43, 0), (43, 7), (32, 7)])
    it('tube', 74, 26, 30, 10, tube)
    def stick(v): v.poly('brn', [(2, 3), (60, 2.4), (60, 4.6), (2, 5.4)], .9)
    it('stick', 62, 8, 4, 4, stick)
    def guitar(v):
        v.poly('brn', [(32, 11), (66, 11), (66, 16), (32, 16)], 1); v.poly('brn', [(65, 8), (76, 9), (76, 17), (65, 18)], 1); v.poly('org', blob([(4, 13.5), (9, 3), (19, 3), (25, 7), (32, 5), (38, 13.5), (32, 22), (25, 20), (19, 24), (9, 24)])); v.ell('hair', 26, 13.5, 4.6, 4.6, .8); v.line([(11, 10), (11, 17)], 1.6)
    it('guitar', 78, 27, 26, 13.5, guitar)
    def marsh(v): v.poly('white', [(2, 3), (10, 3), (10, 11), (2, 11)])
    it('marsh', 12, 14, 6, 7, marsh)


# ---------- Farm ----------
def barn():
    s = Sp(132, 128); cx = 66; red = lambda X, Y: 3.1 - ((X - 12) % 8 == 0) * 1.5 - ((X - 12) % 8 == 7) * .7 + ((X - 12) % 8 == 2) * .7 - (Y < 60) * .6 - ((Y * 7 + X // 8 * 31) % 53 < 1); top = 63
    s.poly([(16, 125), (16, top), (30, 36), (cx, 20), (102, 36), (116, top), (116, 125)], RED, red); W4 = lambda *p: s.box(*p, WHT, lambda X, Y: 3 - (Y % 9 == 0))
    for y in range(119, 126):
        for x in range(16, 117): s.px(x, y, R('54506C 7C7C94 A4A8B8 C4CCD4')[0 if (y - 119) % 4 == 3 or (x + (y - 119) // 4 * 4) % 9 == 0 else 1 + (x // 9 * 5 + y // 4 * 3) % 3])
    W4(16, top, 19, 125); W4(113, top, 116, 125); s.line(19, top, 113, top, WHT[2], 2)
    W4(38, 69, 94, 125); s.box(42, 73, 90, 125, R('201020 30182C 48243C'), lambda X, Y: (Y > 112) + (Y > 120)); W4(54, 35, 78, 56); s.box(56, 37, 76, 54, R('5C7CA8 88A8CC'), lambda X, Y: (X + Y < 112))
    s.line(66, 37, 66, 54, WHT[2], 2); s.line(56, 46, 76, 46, WHT[2], 2); roof = R('301838 4C2448 703458 944C68 BC7480')
    for (a, b), (c, d) in (((5, 69), (25, 32)), ((25, 32), (cx, 13)), ((127, 69), (107, 32)), ((107, 32), (cx, 13))):
        for i in range(61):
            x = a + (c - a) * i / 60; y = b + (d - b) * i / 60
            for k in range(10):
                q = roof[max(0, min(4, (4 if k < 1 else 3 if k < 3 else 2 if k < 7 else 1) - (i % 7 == 0) - (a > 60)))]; s.px(int(round(x)), int(y - 4 + k), q); s.px(int(round(x)) + 1, int(y - 4 + k), q)
    put('barn', s.outline())
    s = Sp(24, 52); s.box(0, 0, 23, 51, RED, lambda X, Y: 2.2 - (X % 6 == 0)); [s.line(*a, WHT[2], 3) for a in ((1, 1, 22, 50), (22, 1, 1, 50))]; [s.box(*p, WHT, 3) for p in ((0, 0, 23, 2), (0, 49, 23, 51), (0, 0, 2, 51), (21, 0, 23, 51))]; put('door', s, 0)
    s = Sp(20, 17); s.box(0, 0, 19, 16, R('F8B848 FCE078 FFF4B8'), lambda X, Y: (X + Y < 22) * 1 + (X + Y < 9)); s.a[8:10] = False; s.a[:, 9:11] = False; put('pane', s, 0, 0)


def mill():
    s = Sp(44, 90); cx = 22
    for d in (-1, 1): s.line(cx + d * 3, 0, cx + d * 14, 88, GRY[2 if d < 0 else 1], 3)
    for y, w in ((22, 6), (42, 8), (64, 11)): s.line(cx - w, y, cx + w, y, GRY[1], 2)
    for (y, w), (y2, w2) in (((22, 6), (42, 8)), ((42, 8), (64, 11)), ((64, 11), (87, 14))): s.line(cx - w, y, cx + w2, y2, GRY[1]); s.line(cx + w, y, cx - w2, y2, GRY[2])
    put('mill', s.outline())
    for f in range(9):
        s = Sp(74, 74); c0 = 37
        for k in range(8):
            a = k * math.pi / 4 + f * math.pi / 18; c, q = math.cos(a), math.sin(a); p = lambda r, z: (c0 + c * r - q * z, c0 + q * r + c * z)
            s.poly([p(8, -2), p(32, -5.5), p(33, 4.5), p(8, 2)], RED if k % 2 else WHT, 3); s.line(*p(5, 0), *p(32, 0), RED[1] if k % 2 else BRN[2])
        s.ell(c0, c0, 4, 4, GRY); put(f'sail{f}', s.outline(), .5, 38)


def trees():
    def tree(r, seed, leaf, ramp):
        """A crown of round clusters, each lit like a ball and covered with small leaves; lower and further ones first."""
        s = Sp(int(r * 3.6), int(r * 4)); rs = np.random.RandomState(seed); cx, cy = s.w / 2, r * 1.42; b = s.h - 3; w = r * .15
        bark = lambda X, Y: 3.3 - (X - cx + w) / (w * .8) - ((X * 2 + Y // 4) % 5 == 0) * .9 - (Y < cy + r * .95) * .9
        s.poly([(cx - w * 2.3, b + 1), (cx - w * 1.3, b - r * .16), (cx - w, b - r * .5), (cx - w * .9, cy), (cx + w * .9, cy), (cx + w, b - r * .5), (cx + w * 1.4, b - r * .16), (cx + w * 2.6, b + 1), (cx + w * .8, b - 1), (cx, b + 1), (cx - w * .9, b - 1)], BRN, bark)
        for d, y in ((-1, .72), (1, .62)): s.poly([(cx, cy + r * 1.15), (cx + d * r * .62, cy + r * y), (cx + d * r * .66, cy + r * (y - .14)), (cx, cy + r * .9)], BRN, 1 if d > 0 else 2)
        lobes = [(-.02, .1, .72, 0)] + [(x + rs.uniform(-.04, .04), y + rs.uniform(-.04, .04), q, k) for x, y, q, k in ((.78, .42, .42, -.9), (-.74, .46, .42, -.4), (.1, .56, .44, -.8), (-.36, .62, .34, -.7), (.92, -.02, .42, -.35), (-.95, .04, .42, .1), (.6, -.44, .46, .05), (-.62, -.42, .48, .5), (0, -.68, .48, .5), (.3, .08, .5, 0), (-.3, .02, .52, .35))]
        for lx, ly, q, k in lobes:
            X, Y, q = cx + lx * r, cy + ly * r, q * r; s.ell(X, Y, q * 1.06, q, ramp[1:2] if k < 0 else ramp[2:3]); n = int((q / leaf) ** 2 * 5.5); P = []
            for _ in range(n): a = rs.uniform(0, 6.283); e = math.sqrt(rs.uniform(0, 1)) * 1.02; P.append((math.cos(a) * e, math.sin(a) * e))
            for u, v in sorted(P, key=lambda p: -p[1] + rs.uniform(-.25, .25)):
                nz = math.sqrt(max(0, 1 - u * u - v * v)); l = -.5 * u - .66 * v + .42 * nz; tone = 2.15 + l * 2.0 + k * .55 - (ly + v * q / r) * .4 + rs.uniform(-.35, .35); m = int(np.clip(tone, 0, 5)); z = leaf * rs.uniform(.8, 1.15)
                s.ell(X + u * q, Y + v * q, z * 1.2, z * .85, ramp[max(0, m - 1):m + 1], lo=-.1, rot=rs.uniform(-30, 30))
        return s.outline((.32, .34, .5))
    LEAF = R('184C3C 1C6C40 309048 50B44C 84D45C C0F080'); FARL = R('2C6C50 3C8858 58A864 78C470 A0DC84 C8F0A0')
    put('tree0', tree(31, 5, 2.7, LEAF)); put('tree1', tree(29, 12, 2.6, LEAF)); put('tree2', tree(19, 3, 1.9, FARL))
    NEED = R('10383C 18504C 286C54 3C8C60 60B074 98D894')
    for i, h in enumerate((46, 58, 72)):
        s = Sp(int(h * .66), h + 4); cx = s.w / 2; rs = np.random.RandomState(i + 3); s.box(cx - h * .035, h * .8, cx + h * .035, h + 2, BRN, lambda X, Y: 2.6 - (X - cx) * .5 - (Y < h * .88)); n = 7
        for k in range(n - 1, -1, -1):
            y = h * .02 + k * h * .118; w = (k + 1.25) * s.w / (2 * n + .6); b = y + h * .2; m = 2 * int(3 + w / 3)
            edge = [(cx + w - j * 2 * w / m, b - abs(j - m / 2) * .18 + (0 if j % 2 == 0 else -h * .045) + math.cos(j) * .8) for j in range(m + 1)]
            s.poly([(cx, y)] + edge, NEED, lambda X, Y, w=w, y=y, b=b: 2.9 - (X - cx) / w * 1.5 - np.clip(1.2 - (Y - y) / (b - y) * 3, 0, 2) * (k > 0) + ((X * 3 + Y * 5) % 11 < 2) * .9 - ((X * 5 + Y * 3) % 9 < 2) * .7)
            for j in range(0, m // 2 + 1): x, q = edge[m - j] if j < len(edge) else edge[-1]; s.px(int(x + 1), int(q - 2), NEED[5 if j < m // 4 + 1 else 4])
        put(f'pine{i}', s.outline((.4, .42, .55)))


def props():
    s = Sp(169, 34)
    for y in (10, 20): s.box(0, y, 169, y + 4, BRN, lambda X, Y, y=y: 4 - (Y - y) * .8 - ((X * 3 + Y * 11) % 29 < 3))
    for x in range(1, 169, 28): s.poly([(x, 4), (x + 3, 1), (x + 7, 4), (x + 7, 33), (x, 33)], BRN, lambda X, Y, x=x: 4 - (X - x) * .5 - ((Y * 5 + X) % 17 < 2)); s.px(x + 3, 12, BRN[0]); s.px(x + 3, 22, BRN[0])
    put('fence', s.outline(), 0)
    s = Sp(48, 18); s.box(6, 3, 43, 15, BRN, lambda X, Y: 3.8 - (Y - 3) / 3.6 - ((X * 2 + Y * 9) % 23 < 3)); s.ell(43, 9, 3, 6, BRN); s.ell(6, 9, 4.6, 6.4, STR); s.ell(6, 9, 2.4, 3.4, STR[:3]); put('log', s.outline())
    s = Sp(34, 14); [s.ell(x, 9 - (i % 2), 4, 3, GRY) for i, x in enumerate((5, 11, 17, 23, 29))]; s.line(7, 7, 26, 2, BRN[2], 4); s.line(27, 7, 8, 2, BRN[3], 4); [s.ell(x, 10, 3.6, 3, GRY) for x in (4, 12, 21, 30)]; put('hearth', s.outline())
    for f in range(4):
        s = Sp(30, 36); w = (0, 2, 0, -2)[f]; u = (0, 1, 3, 1)[f]
        for c, k in (('E03820', 1), ('F87820', .76), ('FCB830', .54), ('FCF4B0', .3)): s.poly([(15 - 10 * k, 35), (15 - 9 * k, 35 - (12 + u) * k), (15 - 5 * k, 35 - 9 * k), (15 - 4 * k + w, 35 - (22 + u) * k), (15 + w, 35 - 15 * k), (15 + 3 * k + w * 1.3, 35 - (28 - u) * k), (15 + 6 * k, 35 - 14 * k), (15 + 9 * k, 35 - (17 + u) * k), (15 + 10 * k, 35 - 4 * k), (15 + 7 * k, 35)], R(c), 0)
        put(f'flame{f}', s)
    s = Sp(48, 18); s.box(2, 3, 45, 6, BRN, 1); s.box(4, 4, 43, 7, R('3888C8 60B8E8 A8E4FC'), lambda X, Y: (X % 9 < 5) + (X % 13 < 3)); s.box(2, 7, 45, 15, BRN, lambda X, Y: 3.8 - (Y - 7) / 3 - ((X * 3 + Y * 7) % 19 < 2)); [s.box(x, 3, x + 3, 17, BRN, 2) for x in (0, 44)]; put('trough', s.outline())
    s = Sp(22, 32); f = lambda X, Y: 4.4 - np.abs(X - 8) / 2.4; s.poly([(4, 14), (18, 14), (19, 29), (3, 29)], GRY, f); s.poly([(4, 14), (8, 8), (14, 8), (18, 14)], GRY, f); s.box(7, 3, 15, 8, GRY, f); s.ell(11, 3.5, 5.4, 2, GRY); s.line(3, 18, 18, 18, GRY[1]); s.line(3, 26, 19, 26, GRY[1]); put('can', s.outline())
    s = Sp(26, 22); [s.ell(x, 13, r, 7.5, ORG) for x, r in ((6, 5), (20, 5), (9.5, 5.5), (16.5, 5.5), (13, 5))]; s.poly([(12, 2), (15, 2), (14, 7), (12, 7)], GRN, 2); put('pump0', s.outline())
    s = Sp(20, 17); [s.ell(x, 10, r, 5.6, ORG) for x, r in ((5, 4), (15, 4), (7.5, 4.4), (12.5, 4.4), (10, 4))]; s.box(9, 2, 11, 5, GRN, 2); put('pump1', s.outline())
    s = Sp(9, 9); s.ell(4, 4.6, 3.2, 3.2, RED[1:]); s.px(4, 1, BRN[1]); s.px(5, 0, GRN[3]); put('apple', s, .5, 5)
    s = Sp(28, 34); s.ell(13.5, 17, 11.5, 15.5, GLD); s.poly([(13, 10), (15, 15), (20, 15), (16, 18.5), (17.5, 24), (13, 20.5), (8.5, 24), (10, 18.5), (6, 15), (11, 15)], GLD, 4); put('gegg', s.outline())
    rs = np.random.RandomState(4)
    for name, hi in (('nestb', 4), ('nestf', 0)):
        s = Sp(46, 20); s.ell(23, 11, 20, 8 if hi else 7, BRN, clip=(s.Y < 11) if hi else (s.Y >= 9))
        for i in range(46): x = 23 + rs.uniform(-19, 18); y = 11 + rs.uniform(-6, 6) * math.sqrt(max(0, 1 - ((x - 23) / 20) ** 2)); d = rs.uniform(-3, 3); (y < 11 if hi else y > 9) and s.line(x - 4, y, x + 4, y + d, STR[rs.randint(0, 4)])
        put(name, s.outline())
    # the bucket: back rim, front
    s = Sp(42, 42); f = lambda i: RED if i % 2 == 0 else WHT; q = lambda x, y: 21 + (x - 21) * (1 - .26 * (y - 9) / 30)
    s.ell(21, 8, 18, 5, RED, lo=-1); s.ell(21, 8, 15.4, 3.4, R('582038')); put('tubb', s.outline(), .5, 41)
    s = Sp(42, 42)
    for i in range(7): a, b = 5 + i * 32 / 7, 5 + (i + 1) * 32 / 7; s.poly([(a, 9), (b, 9), (q(b, 39), 39), (q(a, 39), 39)], f(i), lambda X, Y: 3.6 - np.abs(X - 15) / 7)
    s.ell(21, 9, 18, 5, RED, lo=-1, clip=s.Y > 9); s.poly([(21, 17), (23, 22), (28, 22), (24, 25), (26, 30), (21, 27), (16, 30), (18, 25), (14, 22), (19, 22)], GLD, 3); put('tubf', s.outline(), .5, 41)
    s = Sp(58, 74)
    for x in range(4, 56, 7): s.line(x, 12, x, 66, GRY[2]); s.line(x + 1, 12, x + 1, 66, GRY[1])
    s.box(1, 66, 56, 71, BRN, lambda X, Y: 4 - (Y - 66)); s.box(1, 8, 56, 13, BRN, lambda X, Y: 4 - (Y - 8)); s.box(3, 38, 54, 39, GRY, 2); s.ell(28.5, 5, 4, 4, GLD); s.ell(28.5, 5, 1.6, 1.6, BRN[:1]); s.box(24, 40, 33, 48, GLD, lambda X, Y: 3 - (Y > 45)); s.box(28, 43, 29, 45, BRN, 0); put('cage', s.outline())
    s = Sp(16, 17); s.box(3, 4, 12, 13, R('5C4820 A07828 E0A838'), 1); s.poly([(1, 4), (7, 0), (14, 4)], GRY, 1); s.box(2, 13, 13, 15, GRY, 1); s.box(5, 5, 10, 12, R('706848 988C60'), lambda X, Y: X % 2); put('lamp', s.outline()); s = Sp(16, 17); s.box(5, 5, 10, 12, R('FCC048 FCE888 FFFCE0'), lambda X, Y: 2 - (abs(X - 7.5) > 1.5)); put('lampon', s, 9, 19)


def animals():
    def bird(name, ramp, wing, tail, neck):
        for pose in ('', 'p', 's'):
            s = Sp(46, 38); E = s.ell; hx_, hy = (13, 11) if pose == '' else (9, 27) if pose == 'p' else (20, 17); d = 0 if pose != 's' else 1
            if tail is GRN: [E(36 + i, 13 - i * 2.4, 3.2, 9, tail, rot=20 + i * 17) for i in range(4)]
            else: E(37, 16, 5, 8, tail, rot=30); E(40, 19, 3.6, 6, tail, rot=50)
            E(25, 23, 14, 10, ramp)
            if pose == '': E(14, 15, 6.4, 8.5, neck, rot=-14)
            elif pose == 'p': E(13, 22, 5.6, 8.5, neck, rot=38)
            else: E(18, 19, 6, 6, neck)
            E(hx_, hy, 5.6, 5.6, ramp); big = 1.35 if tail is GRN else 1; cx, cy = (hx_, hy - 6.5) if pose != 'p' else (hx_ - 3.4, hy - 5.6)
            for a, b, r in ((-3.2, 1, 2), (0, -.6, 2.5), (3.2, 1.4, 2)): E(cx + a, cy + b * big, r * big, (r + .7) * big, RED)
            if pose == 'p': s.poly([(hx_ - 3, hy + 3), (hx_ + 2, hy + 4), (hx_ - 3, hy + 9)], ORG, 3)
            else: s.poly([(hx_ - 10, hy + 1), (hx_ - 5, hy - 1), (hx_ - 5, hy + 3)], ORG, 3)
            E(hx_ - 4 + (pose == 'p') * 2, hy + 5 + (pose == 'p') * 1, 1.7, 2.6, RED)
            if pose == 's': s.line(hx_ - 3, hy, hx_ - 1, hy + 1, INK[0]); s.px(hx_, hy, INK[0])
            else: E(hx_ - 2, hy, 1.5, 1.9, INK); s.px(hx_ - 3, hy - 1, 'FFFFFF')
            E(28, 22, 8.5, 5.6, wing, rot=8); [s.line(26 + a, 25, 30 + a, 26, ramp[1]) for a in (0, 5)]; put(name + pose, s.outline(), .5, 34, eyes=[])
    bird('hen', WHT, WHT[:4], WHT, WHT); bird('roo', ORG, RED[1:5], GRN, STR)
    for pose in ('', 'p', 's'):
        s = Sp(20, 20); d = 3 if pose == 'p' else 0; s.ell(10, 10, 7, 6.6, YEL, lo=-.5); s.ell(7, 8 + d, 4.6, 4.6, YEL, lo=-.6); s.poly([(0, 9 + d), (4, 7 + d), (4, 10 + d)], ORG, 3)
        if pose == 's': s.line(4, 8, 6, 8, INK[0])
        else: s.box(5, 6 + d, 6, 8 + d, INK, 0); s.px(5, 6 + d, 'FFFFFF')
        s.ell(12.5, 11, 3, 2.2, YEL[1:5]); put('chk' + pose, s.outline(), .5, 18)
    def fur(c, w=26): s = Sp(w, 30); s.ell(15, 21, 8, 6.6, c); s.ell(8, 15, 5.6, 5.2, c); s.ell(6, 14, 1.2, 1.7, INK); s.px(5, 13, 'FFFFFF'); s.ell(2.6, 16, 1.2, 1, R('E08080')); s.ell(10, 27, 3, 1.6, c); s.ell(19, 27, 4, 1.8, c); return s
    CRM = R('8C6C54 C4A078 ECD4B0 FCF0DC'); s = fur(CRM); s.ell(8, 6, 1.9, 6.4, CRM, rot=-8); s.ell(12, 6.6, 1.9, 6.4, CRM, rot=14); s.line(8, 4, 8, 9, 'F0A8A0'); s.ell(23, 19, 2.6, 2.6, WHT); put('rabbit', s.outline())
    s = Sp(26, 20); s.ell(13, 13, 9, 5.6, GRN); s.ell(8, 12, 5, 3.6, GRN[2:]); s.ell(19, 15, 5, 3.4, GRN, rot=-20); s.ell(7, 6, 3, 3, GRN); s.ell(13, 6, 3, 3, GRN); s.ell(6.4, 6, 1.3, 1.6, INK); s.ell(12.4, 6, 1.3, 1.6, INK); s.line(3, 12, 11, 13, GRN[0]); s.line(4, 18, 9, 18, GRN[2]); s.line(17, 18, 24, 18, GRN[1]); put('frog', s.outline())
    s = Sp(28, 20); [s.line(15, 14, 15 + 11.5 * math.cos(a), 14 + 10.5 * math.sin(a), BRN[1 + i % 3], 2) for i, a in enumerate(np.linspace(-3.0, .1, 19))]; s.ell(16, 13, 9, 6, BRN[:4]); s.ell(7, 14, 5, 3.8, R('B08458 E0BC8C F8E0BC')); s.ell(2.4, 14, 1.3, 1.2, INK); s.ell(7, 12.4, 1, 1.3, INK); [s.box(x, 18, x + 2, 19, BRN, 3) for x in (8, 14, 19)]; put('hedgehog', s.outline())
    SKY = R('28487C 3868A8 5090D0 88BCF0')
    for f in (0, 1): s = Sp(26, 22); s.poly([(16, 12), (25, 9), (25, 14)], SKY, 1); s.ell(13, 12, 6.6, 4.6, SKY); s.ell(12, 14, 4.6, 2.6, R('E8C8A0 FCE8C8')); s.ell(7, 9, 3.6, 3.6, SKY); s.poly([(0, 9), (4, 8), (4, 11)], ORG, 3); s.ell(6, 8.4, .9, 1.2, INK); s.poly([(11, 11), (18, 11), (17, 1 if f else 20)], SKY, 0); put(f'spar{f}', s.outline(), .5, 13)


def saucer():
    # A big ship: drawn once at its largest, the app makes it smaller when it is far away
    v = Vec(260, 110); v.ell('lila', 130, 84, 30, 13); v.ell('grey', 130, 66, 120, 24); v.poly('grey', blob([(58, 56), (74, 40), (130, 34), (186, 40), (202, 56), (130, 64)])); v.line([(16, 72), (64, 83), (130, 88), (196, 83), (244, 72)], 1.4)
    for i in range(-3, 4): x = 130 + i * 21; v.ell('navy', x, 51 - abs(i) * .4, 6.5, 4.6, 1)
    v.line([(88, 80), (84, 88)], 1); v.line([(172, 80), (176, 88)], 1); put('ufo', v.done(Z), .5, 66 / Z)
    v = Vec(40, 40); v.poly('green', blob([(10, 14), (20, 4), (30, 14), (26, 25), (28, 38), (12, 38), (14, 25)])); v.line([(15, 7), (11, 1)], 1.2); v.line([(25, 7), (29, 1)], 1.2); v.ell('hair', 15.5, 15, 3.4, 5, .8); v.ell('hair', 24.5, 15, 3.4, 5, .8); v.line([(17, 23.5), (20, 24.6), (23, 23.5)], .9); put('pilot', v.done(Z), .5, 36 / Z)


ART = {
    'heart': ('.oo.oo.;orrorro;orhrrro;orrrrro;.orrro.;..oro..;...o...', dict(o='8C1838', r='F04868', h='FFC8D0')),
    'heart1': ('.o.o.;orhro;orrro;.oro.;..o..', dict(o='8C1838', r='F04868', h='FFC8D0')),
    'star': ('...w...;...y...;..wyw..;wyyyyyw;..yyy..;.yy.yy.;.y...y.', dict(w='FFFCE0', y='FCD040')), 'star1': ('..w..;.wyw.;wyyyw;.wyw.;..w..', dict(w='FFF4B0', y='FCD040')),
    'note': ('...oooo;...o..o;...o..o;...o..o;.ooo.oo;oyo.oyo;.oo..oo', dict(o='583068', y='F8D870')), 'note1': ('..oo.;..o.o;..o..;.oo..;ooo..;.o...', dict(o='583068')),
    'bang': ('.oooo.;owyyro;oyyrro;oyyrro;oyrrro;.oyro.;.oyro.;.oyro.;..oo..;.oyro.;.orro.;..oo..', dict(o='601018', w='FFFFFF', y='FF8050', r='F03028')),
    'zed': ('wwwwww;ooowwo;..owwo;.owwo.;owwooo;wwwwww;oooooo', dict(w='FFFFFF', o='5868B8')), 'zed1': ('wwww;.owo;owo.;wwww', dict(w='FFFFFF', o='5868B8')),
    'feather': ('...ww;..www;.wwd.;wwd..;.d...', dict(w='FFFFFF', d='A8B0D0')), 'leaf': ('.gg.;gggd;.dd.', dict(g='70C850', d='3C8C40')),
    'dust': ('..ww..;.wwwww;wwwwdd;.wwdd.', dict(w='FCF0D0', d='E0C898')), 'dust1': ('.ww.;wwwd;.wd.', dict(w='FCF0D0', d='E0C898')),
    'd_corn': ('....yy....;...yYyy...;...YyyY...;..gyYyyg..;..gYyyYg..;.ggyYyygg.;.gGYyyYGg.;..gGyyGg..;...gGGg...;....gg....', dict(y='FCD040', Y='E8A020', g='50B048', G='287040')),
    'd_star': ('....y.....;...yyy....;...yyy....;yyyyyyyyy.;.yyyyyyy..;..yyyyy...;..yyyyy...;.yyy.yyy..;.yy...yy..', dict(y='F8B820')),
    'd_ufo': ('...ccc....;..ccccc...;.ggggggg..;gggggggggg;.lyglyglg.;...ppp....', dict(c='88D8F0', g='8890A8', l='F06878', y='FCD040', p='6860B8')),
    'd_bow': ('...rrrr...;..roooor..;.royyyyor.;royyggyyor;roygggggyo;royg..gbyo;oyg....gyo', dict(r='E84848', o='F89030', y='F8D840', g='50B858', b='4880E0')),
    'd_apple': ('.....b....;....bgg...;..rrbrrr..;.rrrrrrrr.;.rhrrrrrr.;.rhrrrrrd.;.rrrrrrrd.;..rrrrrd..;...rr.r...', dict(r='E03838', h='FCA090', d='A81C34', b='683818', g='50B048')),
    'd_worm': ('..........;.pp...pp..;pPpp.pppp.;pp.pppp.pp;.........p;..........', dict(p='F08890', P='301828')),
    'd_sun': ('..y.yy.y..;.yyyyyyyy.;yyybbbbyyy;.ybbbbbby.;yyybbbbyyy;.yyyyyyyy.;..y.gy.y..;....g.gg..;...ggggg..;....g.....', dict(y='FCC828', b='7C4C28', g='50A048')),
}


def small():
    for n, (art, pal) in ART.items():
        rows = art.split(';'); s = Sp(max(map(len, rows)), len(rows)); [s.px(x, y, pal[c]) for y, r in enumerate(rows) for x, c in enumerate(r) if c != '.']; put(n, s, .5, len(rows) / 2)
    s = Sp(42, 38); [s.ell(x, y, r * 1.15, r, R('C8D4F0 F0F4FC FFFFFF'), lo=-1) for x, y, r in ((13, 13, 8), (22, 10, 9), (30, 15, 8), (21, 18, 9), (11, 29, 2.6), (6, 34, 1.7))]; put('bubble', s.outline((.5, .5, .7)), 8, 36)
    G = R('287040 40985C 68C060 A8E878')
    for k in range(3): # a tuft in three winds
        s = Sp(15, 11); l = (-1, 0, 2)[k]; [s.line(7 + a, 10, 7 + a * 1.7 + l, 10 - b, G[c]) for a, b, c in ((-3, 5, 1), (3, 5, 0), (-2, 8, 2), (2, 7, 1), (0, 9, 3))]; put(f'tuft{k}', s)
        s = Sp(23, 19); [s.line(11 + a, 18, 11 + a * 2 + l * b / 9, 18 - b, G[c]) for a, b, c in ((-4, 9, 0), (4, 10, 0), (-2, 13, 1), (3, 13, 1), (-3, 8, 2), (1, 16, 2), (-1, 11, 3), (2, 7, 3))]; put(f'reed{k}', s)
    for i, c in enumerate(('FFFFFF', 'F88CA8', 'FCD840', 'C0A0F8')): s = Sp(7, 10); s.line(3, 4, 3, 9, G[1]); s.px(2, 7, G[2]); [s.px(3 + a, 3 + b, c) for a, b in ((0, -2), (0, 2), (2, 0), (-2, 0), (1, 1), (-1, 1), (1, -1), (-1, -1), (0, -1), (0, 1), (1, 0), (-1, 0))]; s.px(3, 3, 'F8B020'); put(f'flower{i}', s)
    C = R('88B8E8 B8DCF8 E8F8FF FFFFFF')
    for i, z in enumerate((1.05, .85, .62)):
        s = Sp(76, 44); [s.ell(36 + a * z, 24 + b * z, r * z * 1.15, r * z, C, lo=-.25, clip=s.Y < 24 + 9 * z) for a, b, r in ((-20, 4, 8), (-10, -2, 11), (4, -7, 14), (17, -1, 11), (27, 5, 7), (0, 5, 12))]; put(f'cloud{i}', s, 36, 24)


K_, KZ, EYE = 38, 12.5, 122  # the same numbers as in paint.js
hill_at = lambda x, z: np.where(z > -3.2, 0, (-z - 3.2) * .035 + np.maximum(0, np.sin(x * .24 + 1.4) + .55) * np.minimum(1, (-z - 3.2) / 9) * .95)  # hillAt() in scene3d.js
def project(x, z):
    """Where a place on the ground is drawn, seen from the middle of the line z = 0 (at() in paint.js)."""
    f = np.clip((-4.2 - z) / 2.8, 0, 1); f = f * f * (3 - 2 * f); s = K_ * 17.1 / (17.1 - z); y = hill_at(x, z); return x * (K_ + (s - K_) * f), (z * KZ - y * K_) * (1 - f) + (-EYE - (y - 3.2) * s) * f


STAND = [(2.5, -8.8, 17), (-3.4, -9.5, 13), (-2.5, -11, 15), (3.6, -10.4, 12), (7.6, -10, 17), (9, -11.5, 19), (-7.6, -10, 15), (-9.4, -11, 18), (12.5, -9, 19), (-13.5, -8.5, 19), (5, -13, 12), (-4.6, -13, 15), (5.6, -12.4, 13), (4.1, -7, 19)]  # trees and the mill
def land():
    """The hills and the meadow. Row G is where z = 0; the hills are the ones of scene3d.js, so whatever stands there has ground under it."""
    W, H, G, CX = 1040, 194, 124, 520; Y, X = np.mgrid[0:H, 0:W]; s = Sp(W, H); rs = np.random.RandomState(7); x0 = X - CX + 220
    bayer = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])[Y % 4, X % 4] / 16 - .47
    wave = lambda a, b, c: np.sin(X * a + 1.7 * c) + .5 * np.sin(X * a * 2.3 + b + c) + .25 * np.sin(X * a * 5.1 + 2 * c)
    # blue mountains, misty woods, a last green ridge
    for base, amp, a, c, cs, wood in ((22, 7, .013, 1, '90B8D0 A0C8D8 B4D8E0', 0), (33, 5, .021, 4, '78B0B0 8CC4B8 A8D8C4', 1), (43, 4, .017, 2, '5CA078 74B884 94D094', 1)):
        top = base + amp * wave(a, 2, c) / 1.4
        if wood: top = top - np.abs(np.sin(X * .33 + c) + .6 * np.sin(X * .71)) * 2.6 - (np.abs(X % 9 - 4) < 3 - (X // 9 * 7 % 3)) * 1.5
        m = Y >= top; q = R(cs); d = Y - top; s.c[m] = q[np.clip(1.6 - d / 13 + bayer, 0, 2).astype(int)][m]; s.c[m & (d < 1.5)] = q[2]; s.a |= m
    # the green hills, from the back to the front
    Zs = np.linspace(-15, -2.6, 420); zmap = np.full((H, W), 99.)
    for z in Zs:
        gx = np.linspace(-34, 34, 2600); px, py = project(gx, np.full_like(gx, z)); col = np.interp(np.arange(W) - CX, px, py) + G; m = Y >= np.round(col); zmap[m] = z
    near = Y - G > -2.6 * KZ; zmap[near] = ((Y - G) / KZ)[near]; m = zmap < 90; s.a |= m; z = np.where(m, zmap, 0); f = np.clip((-4.2 - z) / 2.8, 0, 1); xw = (X - CX) / (K_ + (K_ * 17.1 / (17.1 - z) - K_) * f)
    noise = (np.sin(xw * 1.9 + z * 2.1) + np.sin(xw * .8 - z * 1.7 + 2) + np.sin(xw * 3.7 + z * .6) * .6 + np.sin(xw * .35 + z * .9 + 1) * .8) / 3.4
    slope = (hill_at(xw + .4, z) - hill_at(xw - .4, z)) / .8; back = np.clip((-z - 3) / 11, 0, 1)
    g = R('3C8848 509C4C 68B850 80D05C 9CE470 C0F490'); l = 2.75 + noise * 1.15 + slope * 3.2 + back * .35 + bayer * .75; crest = np.zeros_like(m); crest[2:] = np.abs(zmap[2:] - np.where(zmap[:-2] > 90, -40, zmap[:-2])) > 1.1; l += crest * m * 1.6
    for x, zz, w in STAND:  # they stand in their own shade
        cx, cy = project(np.array(float(x)), np.array(float(zz))); e = ((X - CX - cx - 5) / w) ** 2 + ((Y - G - cy - .5) / (w * .24)) ** 2; l = np.where((e < 1.15 + bayer * .5) & m, np.minimum(l, 1.2), l)
    col = g[np.clip(l, 0, 5).astype(int)]; haze = (back ** 1.6 * .3)[..., None]; col = col * (1 - haze) + hx('A8DCB8') * haze; s.c[m] = col[m]
    # blades of grass, smaller further away
    for k in range(3600):
        x, y = rs.randint(2, W - 5), rs.randint(40, H - 5)
        if not m[y, x] or z[y, x] > 90: continue
        q = z[y, x]; big = 3 if q > -2 else 2 if q > -5 else 1; c = g[0 if rs.rand() < .55 else 4] if q > -6 else g[1 if rs.rand() < .5 else 4]
        for a, b in (((0, 0), (0, 1), (1, 2), (2, 1), (2, 2), (3, 0)) if big == 3 else ((0, 0), (1, 1), (2, 0)) if big == 2 else ((0, 0), (1, 0))): s.c[y + b, x + a] = c
    # bushes and flowers of the far meadow
    BU = R('1C5C40 2C8048 48A450 74C860 A8E878')
    for k in range(34):
        x, q = rs.uniform(-15, 15), rs.uniform(-9.5, -3.6); cx, cy = project(np.array(x), np.array(q)); cx, cy = float(cx) + CX, float(cy) + G; r = rs.uniform(3.6, 6.4) * 17.1 / (17.1 - q)
        if abs(x + 4.7) < 2.4 or not 8 < cx < W - 8: continue
        s.c[int(cy) + 1:int(cy) + 3, int(cx - r):int(cx + r * 1.5)] = g[0]
        for a, b, e in ((.8, -.3, .8), (-.8, -.35, .85), (0, -.75, 1)): s.ell(cx + a * r, cy + b * r, r * e, r * e * .85, BU, lo=-.05)
    for k in range(260):
        x, y = rs.randint(4, W - 4), rs.randint(60, G - 34)
        if m[y, x] and np.abs(s.c[y, x] - s.c[y, x + 1]).sum() < 60: s.c[y, x] = hx(('FFFFFF', 'F8D848', 'F8A0C0', 'D0B0F8')[k % 4])
    # the yard and the path to the barn
    d = R('A87848 C89458 E0B87C F0D098 FCE8BC'); e = ((X - CX) / 176) ** 2 + ((Y - G - 4) / 24) ** 2 + .06 * np.sin(x0 * .5) + .05 * np.sin(x0 * .23 + Y * .4); px = CX - 147 + (Y - G + 37) * .9; path = (np.abs(X - px) < 17 + 2 * np.sin(Y * .8)) & (Y > G - 38) & (Y < G - 12)
    n = np.sin(x0 * .09 + Y * .23) + np.sin(x0 * .043 - Y * .17 + 2) + np.sin((x0 + Y) * .021); e = np.where(path, np.minimum(e, .8), e); y = e < 1; s.c[(e >= 1) & (e < 1.09)] = g[0]; s.c[y] = d[np.clip(2.55 + n * .42 + bayer * .7, 1, 4).astype(int)][y]; s.c[y & (e > .92) & (Y < G + 4)] = d[0]; s.c[y & (e > .94) & (Y >= G + 4)] = d[3]
    for k in range(150): a, q = rs.uniform(0, 6.28), rs.rand() ** .5 * .9; x, r = int(CX + 176 * q * math.cos(a)), int(G + 4 + 23 * q * math.sin(a)); s.c[r, x:x + 2] = d[4]; s.c[r + 1, x:x + 2 + k % 2] = d[1 if k % 5 else 0]
    # stones lie about
    ST = R('585C78 8088A0 A8B0C4 D4DCE8')
    for k in range(60):
        x, r = rs.randint(10, W - 10), rs.randint(G - 26, H - 6); w = rs.uniform(2.4, 5)
        if .8 < e[r, x] < 1.3 or e[r, x] < .8: continue
        s.ell(x + .5, r + 1.6, w + 1.2, w * .5 + .6, g[:1]); s.ell(x, r, w, w * .62, ST, lo=-.3)
    out['land'] = (s.c, s.a, dict(ax=CX, ay=G))


for f in (farmer, items, barn, mill, trees, props, animals, saucer, small, land): f()
B = Image.open(os.path.join(HERE, 'birds.png')); bj = json.load(open(os.path.join(HERE, 'birds.json')))
for n, d in bj.items():
    p = np.array(B.crop((d['x'], d['y'], d['x'] + d['w'], d['y'] + d['h']))); h = d.get('hips'); mid = sum(h) / len(h) if h else d['w'] / 2
    out['c_' + n] = (p[..., :3].astype(float), p[..., 3] > 0, dict(ax=int(round(mid)), ay=int(d.get('hipY', 0)) if h else d['h'], **{k: d[k] for k in ('eyes', 'hips', 'leg') if d.get(k)}))
import sys; sys.dont_write_bytecode = True; sys.path.insert(0, HERE); from outfits import all_outfits, NAMES as OUTFITS
all_outfits(out)
W = 1040; order = sorted(out, key=lambda n: (n != 'land', -out[n][1].shape[0])); X = np.zeros((2400, W, 4), np.uint8); x = y = rh = 0; J = {}
for n in order:
    c, a, d = out[n]; h, w = a.shape
    if x + w > W: x = 0; y += rh; rh = 0
    c = (np.clip(c, 0, 255).astype(int) >> 3 << 3); c = c | (c >> 5)  # the colours of the old consoles
    X[y:y + h, x:x + w, :3] = np.where(a[..., None], c, 0); X[y:y + h, x:x + w, 3] = a * 255; J[n] = dict(x=x, y=y, w=w, h=h, **d); x += w; rh = max(rh, h)
im = Image.fromarray(X[:y + rh])
im.save(os.path.join(HERE, 'atlas.png'), optimize=True); json.dump(J, open(os.path.join(HERE, 'atlas.json'), 'w'), separators=(',', ':'))
print(im.size, os.path.getsize(os.path.join(HERE, 'atlas.png')), len(J), len(np.unique(X[:y + rh].reshape(-1, 4), axis=0)), 'colours')


# ---------- Still pictures of the forms: he breathes and blinks ----------
FORMS = {'1': 'egg', 'chick': 'chick', '2': 'noodle', 'cool': 'cool', '3': 'puff', '5': 'tall', '6': 'runner', 'fly': 'flyer', 'big': 'big', '7': 'party', '8': 'santa', 'wealth': 'wealth', '9': 'king'}
THEME = os.path.join(HERE, '../../../themes/chad')
def still(name, low, blink):
    W, H, F = 90, 96, 92; C, A = np.zeros((H, W, 3)), np.zeros((H, W), bool); c, a, d = out['c_' + name]; c = c.copy(); h, w = a.shape; leg = int(round(d.get('leg', 0) * 1.15)) - low; x0 = (W - w) // 2; y0 = F - leg - (d['ay'] if leg > 0 else h)
    if blink:
        big = {'puff': 5, 'runner': 3}.get(name, 0); Y, X = np.mgrid[0:h, 0:w]
        for x, y in d.get('eyes', []):
            skin = hx('FCD038') if big else c[y + 2, max(0, x - 2)].copy(); c[(np.hypot(X - x - (0 if big else .5), Y - y) <= (big or 1.6) + .7) & a] = skin; r = big - 1 if big else 1; c[y, max(0, x - r):x + r + (1 if big else 2)] = hx('241828')
    if leg > 0:
        im = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(im)
        for w2, v in ((3, 1), (1, 2)):
            for q in d['hips']:
                x = int(round(x0 + q)); y = F - leg - 4; lines = [((x, y), (x, F - 3)), ((x, F - 3), (x - 3, F - 1)), ((x, F - 3), (x, F - 1)), ((x, F - 3), (x + 3, F - 1))]
                for p0, p1 in lines: dr.line([p0, p1], fill=v, width=w2)
        m = np.array(im); C[m == 1] = hx('4C2C14'); C[m == 2] = hx('F88C20'); A |= m > 0
    def lay(c, a, y0):
        ys, xs = np.nonzero(a); C[ys + y0, xs + x0] = c[ys, xs]; A[ys + y0, xs + x0] = True
    lay(c, a, y0 + (low if name == 'egg' else 0))
    if name == 'egg': c, a, _ = out['c_egg_shell']; lay(c, a, y0)
    return C, A
def save(name, frames, k):
    P = [Image.fromarray(np.dstack([np.clip(c, 0, 255), a * 255]).astype(np.uint8)).resize((a.shape[1] * k, a.shape[0] * k), 0) for c, a in frames]
    P[0].save(os.path.join(THEME, name), **(dict(save_all=True, append_images=P[1:], duration=[620, 620, 620, 140], loop=0) if len(P) > 1 else {}), optimize=True)
for f, n in FORMS.items(): save(f'chad-{f}.png', [still(n, 0, 0), still(n, 1, 0), still(n, 0, 0), still(n, 0, 1)], 4)
def fit(name):  # the grown-up form in an outfit
    W, H, F = 96, 100, 90; C, A = np.zeros((H, W, 3)), np.zeros((H, W), bool); pic = out['c_big+' + name]; d = pic[2]; leg = int(d['leg']); x0 = 42 - d['ax']; b = out['boot_' + name]
    def lay(c, a, x, y): ys, xs = np.nonzero(a); C[ys + y, xs + x] = c[ys, xs]; A[ys + y, xs + x] = True
    if 'c_big+' + name + '_b' in out: q = out['c_big+' + name + '_b']; lay(q[0], q[1], 42 - q[2]['ax'], F - leg - q[2]['ay'])
    for q in d['hips']: x = int(round(x0 + q)); C[F - leg - 3:F - 5, x - 1:x + 3] = hx('4C2C14'); C[F - leg - 3:F - 5, x:x + 2] = hx('F88C20'); A[F - leg - 3:F - 5, x - 1:x + 3] = True; lay(b[0], b[1], x - 4, F - 10)
    lay(pic[0], pic[1], x0, F - leg - d['ay']); return C, A
for n in OUTFITS: save(f'fit-{n}.png', [fit(n)], 3)
C, A = np.zeros((54, 60, 3)), np.zeros((54, 60), bool)
for n, x, y in (('nestb', 30, 45), ('gegg', 30, 44), ('nestf', 30, 50)):
    c, a, d = out[n]; ys, xs = np.nonzero(a); C[ys + y - d['ay'], xs + x - d['ax']] = c[ys, xs]; A[ys + y - d['ay'], xs + x - d['ax']] = True
save('nest.png', [(C, A)], 4)
