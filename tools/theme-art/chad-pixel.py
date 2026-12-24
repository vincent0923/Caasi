#!/usr/bin/env python3
"""Draws the "Chad the Chicken" theme art into themes/chad/. Needs Pillow and numpy; not used by the app itself.

Every shape is original pixel art based on a child's pen drawings. Edit the numbers and run:
    python3 tools/theme-art/chad-pixel.py
"""
import os
import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
OUT = os.path.join(ROOT, 'themes', 'chad')
ICONS = os.path.join(ROOT, 'chad')
W, H, SCALE = 60, 64, 6
FLOOR = 61
INK = (43, 30, 24)
WHITE, CREAM = (255, 253, 244), (232, 219, 194)
RED, RED2 = (232, 72, 60), (178, 42, 44)
BEAK, BEAK2 = (255, 190, 48), (232, 138, 32)
LEG = (240, 140, 40)
BLACK, BLACK2 = (58, 48, 62), (36, 28, 38)
YELLOW, YELLOW2 = (255, 222, 104), (238, 184, 60)
HAIR, HAIR2 = (98, 70, 58), (62, 42, 36)
SHELL, SHELL2 = (250, 232, 200), (222, 190, 146)


class Sprite:
    def __init__(self, w=W, h=H):
        self.w, self.h = w, h
        self.px = np.zeros((h, w, 4), np.uint8)

    def mask(self, fn):
        im = Image.new('1', (self.w, self.h))
        fn(ImageDraw.Draw(im))
        return np.array(im)

    def ell(self, x0, y0, x1, y1):
        return self.mask(lambda d: d.ellipse((x0, y0, x1, y1), fill=1))

    def poly(self, *pts):
        return self.mask(lambda d: d.polygon(pts, fill=1, outline=1))

    def rect(self, x0, y0, x1, y1):
        return self.mask(lambda d: d.rectangle((x0, y0, x1, y1), fill=1))

    def put(self, m, color):
        self.px[m] = (*color, 255)

    def shape(self, m, color, shade=None, depth=2, outline=True):
        """Fill a mask, darken its lower right edge, and draw a one pixel ink outline around it."""
        if outline:
            g = np.pad(m, 1)
            grown = g | np.roll(g, 1, 0) | np.roll(g, -1, 0) | np.roll(g, 1, 1) | np.roll(g, -1, 1)
            self.put(grown[1:-1, 1:-1] & ~m, INK)
        self.put(m, color)
        if shade:
            moved = np.zeros_like(m)
            moved[:-depth, :-1] = m[depth:, 1:]
            self.put(m & ~moved, shade)

    def dots(self, color, *pts):
        for x, y in pts:
            self.px[y, x] = (*color, 255)

    def line(self, color, *pts, width=1):
        self.put(self.mask(lambda d: d.line(pts, fill=1, width=width)), color)

    def bitmap(self, x, y, rows, colors):
        for j, row in enumerate(rows):
            for i, ch in enumerate(row):
                if ch in colors:
                    self.px[y + j, x + i] = (*colors[ch], 255)


# --- Parts shared by all chickens ---
PAL = {'k': INK, 'r': RED, 'd': RED2, 'y': BEAK, 'o': BEAK2, 'w': WHITE, 'c': CREAM, 'b': BLACK, 'n': BLACK2}

COMB = ['....kk....', '.kkrrkkk..', 'krrkrrkrrk', 'krrrrrrrrk', 'krrrrrrddk', '.krrrrddk.']
COMB_S = ['..kk...', 'kkrrkk.', 'krrkrrk', 'krrrrdk', '.krrdk.']
# Open beak with the wattle hanging below, as in the drawings
MOUTH = ['.kkk.', 'kyyyk', 'kyyok', 'kkdkk', '.krk.', 'krrrk', '.kdk.']
MOUTH_S = ['.kk.', 'kyyk', 'kdok', '.rr.']


def leg(s, x, top, foot=None):
    foot = x if foot is None else foot
    s.line(INK, (x, top), (foot, FLOOR - 2), width=3)
    s.line(LEG, (x, top), (foot, FLOOR - 1))
    s.bitmap(foot - 3, FLOOR - 3, ['..k.k..', '.kokok.', 'kokokok'], {'k': INK, 'o': LEG})
    s.dots(LEG, (foot, FLOOR - 3), (foot, FLOOR - 2))


def eye(s, x, y, blink, size=1):
    if blink:
        s.line(INK, (x - 1, y + size), (x + size, y + size))
    else:
        s.put(s.rect(x, y, x + size - 1, y + size), INK)


def black_tail(s, x, y, flip=False):
    pts = [(0, 9), (2, 4), (6, 0), (6, 4), (12, 1), (9, 5), (13, 6), (7, 9), (3, 12)]
    pts = [(x - a if flip else x + a, y + b) for a, b in pts]
    s.shape(s.poly(*pts), BLACK, BLACK2, 1)


# --- Chad from smallest to biggest: the drawings, plus chick, cool and flyer in between. d = 1 lowers the body for the breathing frame ---
def round_eyes(s, x0, x1, y, blink):
    for x in (x0, x1):
        if blink:
            s.line(INK, (x, y + 3), (x + 5, y + 3))
        else:
            s.shape(s.ell(x, y, x + 5, y + 5), WHITE)
            s.put(s.rect(x + 2, y + 2, x + 3, y + 3), INK)


def egg(s, d, blink):
    s.shape(s.ell(20, 27 + d, 40, 56), YELLOW, YELLOW2)
    round_eyes(s, 22, 33, 34 + d, blink)
    s.bitmap(28, 39 + d, ['.kk.', 'kyyk', 'kook', '.kk.'], PAL)
    # The top of the shell is still on his head
    lid = s.ell(17, 15 + d, 43, 47 + d) & s.poly((15, 30 + d), (20, 34 + d), (24, 29 + d), (28, 33 + d), (32, 29 + d), (36, 33 + d), (40, 29 + d), (45, 32 + d), (45, 10 + d), (15, 10 + d))
    s.shape(lid, SHELL, SHELL2, 3)
    s.dots(WHITE, (22, 22 + d), (22, 23 + d), (23, 21 + d))
    shell = s.ell(16, 32, 44, FLOOR) & s.poly((14, 47), (18, 43), (22, 48), (26, 44), (30, 48), (35, 44), (38, 48), (42, 43), (46, 47), (46, 63), (14, 63))
    s.shape(shell, SHELL, SHELL2, 3)
    s.line(SHELL2, (24, 48), (27, 51), (25, 54), (28, 57))
    s.line(SHELL2, (37, 47), (35, 51), (38, 54))
    s.dots(WHITE, (19, 49), (19, 50), (20, 52))


def chick(s, d, blink):
    leg(s, 26, 51, 25)
    leg(s, 34, 51, 35)
    s.shape(s.ell(15, 43 + d, 21, 51 + d) | s.ell(39, 43 + d, 45, 51 + d), YELLOW, YELLOW2, 1)
    s.shape(s.ell(18, 39 + d, 42, 56 + d), YELLOW, YELLOW2)
    s.shape(s.ell(18, 23 + d, 42, 44 + d), YELLOW, YELLOW2)
    for pts in ((30, 22, 30, 17), (28, 22, 26, 18, 24, 17), (32, 22, 34, 18, 36, 18)):
        s.line(HAIR2, *[(pts[k], pts[k + 1] + d) for k in range(0, len(pts), 2)])
    s.put(s.rect(18, 30 + d, 42, 31 + d), INK)
    s.put(s.rect(20, 31 + d, 28, 36 + d) | s.rect(32, 31 + d, 40, 36 + d), INK)
    glint = WHITE if blink else (120, 190, 232)
    s.dots(glint, (22, 32 + d), (23, 32 + d), (34, 32 + d), (35, 32 + d))
    if blink:
        s.dots(WHITE, (21, 33 + d), (22, 33 + d), (33, 33 + d), (34, 33 + d))
    s.bitmap(28, 36 + d, ['.kk.', 'kyyk', 'kook', '.kk.'], PAL)


def cool(s, d, blink):
    leg(s, 25, 52, 24)
    leg(s, 35, 52, 36)
    for spikes in ([(18, 24), (15, 17), (21, 19), (20, 10), (26, 15), (28, 6), (32, 13), (37, 6), (37, 14), (44, 11), (41, 18), (46, 19), (42, 25)],):
        s.shape(s.poly(*[(x, y + d) for x, y in spikes]), HAIR, HAIR2, 2)
    s.shape(s.ell(17, 33 + d, 43, 56 + d) | s.ell(19, 17 + d, 41, 44 + d), YELLOW, YELLOW2, 3)
    s.shape(s.poly((18, 24 + d), (19, 19 + d), (24, 16 + d), (36, 16 + d), (41, 19 + d), (42, 24 + d), (37, 21 + d), (34, 24 + d), (30, 21 + d), (26, 24 + d), (23, 21 + d)), HAIR, HAIR2, 1, outline=False)
    # Wings on his hips
    for side in (-1, 1):
        at = lambda x, y: (30 + side * x, y + d)
        s.shape(s.poly(at(12, 34), at(20, 40), at(20, 43), at(11, 49), at(9, 46), at(15, 42), at(11, 39)), YELLOW, YELLOW2, 1)
    s.put(s.rect(18, 26 + d, 42, 27 + d), INK)
    s.put(s.rect(20, 27 + d, 28, 32 + d) | s.rect(32, 27 + d, 40, 32 + d), INK)
    glint = WHITE if blink else (120, 190, 232)
    s.dots(glint, (22, 28 + d), (23, 28 + d), (34, 28 + d), (35, 28 + d))
    if blink:
        s.dots(WHITE, (21, 29 + d), (22, 29 + d), (33, 29 + d), (34, 29 + d))
    s.bitmap(28, 32 + d, ['.kk.', 'kyyk', 'kook', '.kk.'], PAL)


def flyer(s, d, blink):
    up = 3 if blink else 0  # he flaps instead of blinking
    for side in (-1, 1):
        at = lambda x, y: (30 + side * x, y + d)
        s.shape(s.poly(at(7, 27), at(16, 19 - up), at(28, 14 - up * 2), at(26, 19 - up), at(28, 21 - up), at(24, 24 - up), at(25, 28 - up), at(20, 29), at(20, 33), at(15, 33), at(13, 37), at(7, 37)), YELLOW, YELLOW2, 2)
        s.line(YELLOW2, at(13, 27), at(21, 23 - up))
        s.line(YELLOW2, at(12, 31), at(18, 28 - up // 2))
        x = 30 + side * 5
        s.line(INK, (x, 46 + d), (x, 54 + d), width=3)
        s.line(LEG, (x, 46 + d), (x, 54 + d))
        s.bitmap(x - 3, 53 + d, ['.kokok.', 'kokokok', '.k.k.k.'], {'k': INK, 'o': LEG})
    s.shape(s.ell(18, 26 + d, 42, 50 + d) | s.ell(21, 11 + d, 39, 42 + d), YELLOW, YELLOW2, 3)
    s.bitmap(25, 5 + d, COMB, PAL)
    round_eyes(s, 22, 33, 16 + d, False)
    s.bitmap(27, 21 + d, ['.kkkk.', 'kyyyyk', 'kyddyk', 'kddddk', 'koooyk', '.kkkk.', '.krrk.', '.krdk.', '..kk..'], PAL)


def noodle(s, d, blink):
    leg(s, 27, 50, 26)
    leg(s, 33, 50, 34)
    s.shape(s.ell(18, 43 + d, 23, 49 + d) | s.ell(37, 43 + d, 42, 49 + d), YELLOW, YELLOW2, 1)
    s.shape(s.rect(29, 32 + d, 31, 44 + d), YELLOW, YELLOW2, 1)
    s.shape(s.ell(22, 41 + d, 38, 52 + d), YELLOW, YELLOW2)
    s.line(YELLOW2, (24, 47 + d), (27, 48 + d), (32, 48 + d), (36, 47 + d))
    s.shape(s.ell(22, 19 + d, 38, 33 + d), YELLOW, YELLOW2)
    s.bitmap(27, 14 + d, COMB_S, PAL)
    eye(s, 26, 24 + d, blink)
    eye(s, 33, 24 + d, blink)
    s.bitmap(28, 26 + d, MOUTH_S, PAL)


def puff(s, d, blink):
    leg(s, 24, 48)
    leg(s, 36, 48)
    s.shape(s.poly((43, 30 + d), (48, 24 + d), (49, 28 + d), (54, 25 + d), (53, 29 + d), (57, 30 + d), (50, 34 + d), (44, 35 + d)), YELLOW, YELLOW2, 1)
    s.shape(s.ell(7, 31 + d, 18, 43 + d) | s.ell(42, 33 + d, 53, 44 + d), YELLOW, YELLOW2, 2)
    s.shape(s.ell(12, 22 + d, 48, 51 + d), YELLOW, YELLOW2, 3)
    s.bitmap(25, 17 + d, COMB, PAL)
    for x in (18, 34):
        if blink:
            s.line(INK, (x, 35 + d), (x + 7, 35 + d), width=1)
        else:
            s.shape(s.ell(x, 31 + d, x + 7, 38 + d), WHITE)
            s.put(s.ell(x + 2, 32 + d, x + 6, 37 + d), INK)
            s.dots(WHITE, (x + 3, 33 + d), (x + 4, 33 + d), (x + 3, 34 + d))
    s.bitmap(28, 38 + d, MOUTH, PAL)


def tall(s, d, blink):
    leg(s, 25, 50)
    leg(s, 34, 50)
    black_tail(s, 39, 27 + d)
    body = s.ell(17, 34 + d, 41, 54 + d) | s.poly((22, 42 + d), (23, 18 + d), (26, 12 + d), (32, 12 + d), (35, 18 + d), (37, 42 + d))
    s.shape(s.ell(12, 38 + d, 19, 49 + d) | s.ell(40, 38 + d, 47, 49 + d), YELLOW, YELLOW2, 1)
    s.shape(body, YELLOW, YELLOW2, 3)
    s.bitmap(24, 6 + d, COMB, PAL)
    eye(s, 25, 18 + d, blink)
    eye(s, 33, 18 + d, blink)
    s.bitmap(27, 21 + d, MOUTH, PAL)


def runner(s, d, blink):
    # Back leg kicks out behind
    s.line(INK, (23, 49), (17, 55), (9, 53), width=3)
    s.line(LEG, (23, 49), (17, 55), (9, 53))
    s.line(INK, (3, 49), (10, 53), (4, 58), width=3)
    s.line(LEG, (4, 50), (9, 53), (5, 57))
    s.line(LEG, (3, 53), (9, 53))
    leg(s, 32, 50, 31)
    black_tail(s, 13, 32 + d, True)
    body = s.ell(10, 33 + d, 42, 53 + d) | s.poly((32, 37 + d), (42, 19 + d), (46, 15 + d), (52, 18 + d), (52, 24 + d), (41, 47 + d))
    s.shape(body, YELLOW, YELLOW2, 3)
    s.shape(s.poly((19, 43 + d), (25, 39 + d), (33, 40 + d), (32, 46 + d), (27, 48 + d), (26, 45 + d)), YELLOW, YELLOW2, 1)
    s.bitmap(42, 9 + d, COMB, PAL)
    if blink:
        s.line(INK, (44, 21 + d), (48, 21 + d))
    else:
        s.shape(s.ell(44, 18 + d, 48, 22 + d), WHITE)
        s.put(s.rect(46, 19 + d, 47, 21 + d), INK)
    s.shape(s.poly((52, 19 + d), (58, 20 + d), (52, 22 + d)), BEAK, BEAK2, 1)
    s.shape(s.poly((51, 24 + d), (57, 26 + d), (51, 26 + d)), BEAK, BEAK2, 1)
    s.shape(s.ell(48, 27 + d, 51, 31 + d), RED, RED2, 1)


def big(s, d, blink, hat=None):
    leg(s, 27, 52)
    leg(s, 37, 52)
    s.shape(s.poly((15, 40 + d), (7, 34 + d), (8, 38 + d), (3, 38 + d), (6, 42 + d), (3, 46 + d), (9, 46 + d), (16, 47 + d)), YELLOW, YELLOW2, 1)
    s.shape(s.ell(12, 36 + d, 50, 56 + d) | s.ell(21, 23 + d, 41, 45 + d), YELLOW, YELLOW2, 3)
    s.shape(s.poly((19, 46 + d), (24, 43 + d), (31, 44 + d), (30, 49 + d), (25, 51 + d), (24, 48 + d)), YELLOW, YELLOW2, 1)
    eye(s, 26, 29 + d, blink)
    eye(s, 35, 29 + d, blink)
    s.bitmap(29, 31 + d, MOUTH, PAL)
    if hat is None:
        s.bitmap(26, 18 + d, COMB, PAL)
    else:
        hat(s, d)


# Holiday hats for the grown-up Chad
def party_hat(s, d):
    hat = s.poly((22, 24 + d), (31, 4 + d), (40, 24 + d))
    s.shape(hat, (92, 188, 226), (58, 142, 190), 2)
    for k in range(-10, 40, 8):
        s.put(s.poly((k + 10, 4 + d), (k + 13, 4 + d), (k + 28, 24 + d), (k + 25, 24 + d)) & hat, YELLOW)
    s.shape(s.ell(29, 1 + d, 33, 5 + d), RED, RED2, 1)
    s.dots((92, 188, 226), (8, 12), (9, 12), (52, 20), (52, 21))
    s.dots(RED, (12, 24), (13, 24), (48, 9), (48, 10))
    s.dots(YELLOW2, (5, 22), (5, 23), (55, 32), (54, 32))


def santa_hat(s, d):
    s.shape(s.poly((21, 22 + d), (23, 14 + d), (30, 10 + d), (37, 12 + d), (41, 22 + d)) | s.poly((23, 14 + d), (30, 10 + d), (20, 11 + d), (13, 18 + d), (14, 21 + d), (20, 16 + d)), RED, RED2, 2)
    s.shape(s.rect(19, 21 + d, 43, 25 + d), WHITE, CREAM, 1)
    s.shape(s.ell(10, 19 + d, 16, 25 + d), WHITE, CREAM, 1)


def wealth_hat(s, d):
    for x0, x1 in ((4, 17), (45, 58)):
        s.shape(s.ell(x0, 16 + d, x1, 22 + d), BEAK, BEAK2, 1)
        s.put(s.ell(x0 + 3, 18 + d, x1 - 3, 20 + d), RED)
    s.put(s.rect(18, 19 + d, 21, 20 + d) | s.rect(41, 19 + d, 44, 20 + d), INK)
    s.shape(s.ell(24, 9 + d, 38, 20 + d) | s.rect(24, 14 + d, 38, 19 + d), RED2, (140, 30, 34), 2)
    s.shape(s.rect(21, 17 + d, 41, 25 + d), RED, RED2, 2)
    s.put(s.rect(21, 17 + d, 41, 17 + d) | s.rect(21, 24 + d, 41, 25 + d), BEAK)
    s.shape(s.ell(27, 19 + d, 35, 23 + d) | s.ell(29, 17 + d, 33, 22 + d), YELLOW, YELLOW2, 1)
    s.dots(RED, (31, 13 + d), (31, 12 + d), (30, 13 + d), (32, 13 + d))


def king(s, d, blink):
    leg(s, 22, 54)
    leg(s, 38, 54)
    black_tail(s, 47, 31 + d)
    # Cape
    s.shape(s.poly((15, 32 + d), (45, 32 + d), (57, 58), (3, 58)), RED, RED2, 3)
    s.put(s.rect(4, 56, 56, 58), WHITE)
    s.dots(INK, (6, 57), (10, 57), (50, 57), (54, 57))
    s.shape(s.ell(11, 38 + d, 19, 50 + d) | s.ell(41, 38 + d, 49, 50 + d), YELLOW, YELLOW2, 1)
    s.shape(s.ell(13, 34 + d, 47, 59 + d) | s.ell(18, 16 + d, 42, 44 + d), YELLOW, YELLOW2, 3)
    s.line(YELLOW2, (17, 50 + d), (21, 52 + d), (25, 50 + d), (30, 52 + d), (35, 50 + d), (39, 52 + d), (43, 50 + d))
    eye(s, 24, 25 + d, blink, 2)
    eye(s, 35, 25 + d, blink, 2)
    s.bitmap(28, 27 + d, MOUTH, PAL)
    # The crown sits on the head like a ring: spikes behind the gold band, no wider than the band
    for x in (21, 26, 31, 36):
        s.shape(s.poly((x - 2, 17 + d), (x, 6 + d), (x + 3, 17 + d)), BLACK2)
    for x in (19, 24, 29, 34, 39):
        s.shape(s.poly((x - 2, 18 + d), (x + (x - 29) // 8, 3 + d + abs(x - 29) // 5), (x + 3, 18 + d)), BLACK, BLACK2, 1)
    s.shape(s.rect(18, 17 + d, 42, 20 + d) | s.rect(20, 18 + d, 40, 21 + d), BEAK, BEAK2, 1)
    for x, gem in ((21, RED), (25, (92, 188, 226)), (30, (124, 198, 90)), (35, (92, 188, 226)), (39, RED)):
        s.put(s.rect(x, 18 + d, x + 1, 19 + d), gem)


def wear(hat):
    return lambda s, d, blink: big(s, d, blink, hat)


FORMS = {'1': egg, 'chick': chick, '2': noodle, 'cool': cool, '3': puff, '5': tall, '6': runner, 'fly': flyer, 'big': big, '7': wear(party_hat), '8': wear(santa_hat), 'wealth': wear(wealth_hat), '9': king}


def icon(bg, stripe):
    """App icon: Chad's head. It stays inside the round area that Android may crop to."""
    s = Sprite(32, 32)
    s.put(s.rect(0, 0, 31, 31), bg)
    s.put(s.rect(0, 26, 31, 31), stripe)
    head = s.ell(8, 9, 23, 24) | s.rect(8, 17, 23, 31)
    s.shape(head, WHITE, CREAM, 2)
    s.bitmap(11, 4, COMB, PAL)
    s.put(s.rect(11, 14, 12, 16) | s.rect(19, 14, 20, 16), INK)
    s.bitmap(13, 17, ['.kkkk.', 'kyyyyk', 'kyyyok', 'kkkkkk', '.krrk.', '.krdk.', '..kk..'], PAL)
    return s.px


def to_image(px, scale=SCALE):
    im = Image.fromarray(px, 'RGBA')
    return im.resize((im.width * scale, im.height * scale), Image.NEAREST)


def nest():
    """Reward chest: a golden egg in a nest."""
    s = Sprite(40, 36)
    s.shape(s.ell(11, 3, 29, 28), YELLOW, YELLOW2, 3)
    s.dots(WHITE, (16, 8), (15, 9), (15, 10), (16, 9), (14, 12))
    s.bitmap(16, 13, ['....r....', '...rrr...', 'rrrrrrrrr', '.rrrrrrr.', '..rrrrr..', '..rr.rr..'], PAL)
    straw, straw2 = (206, 150, 74), (158, 104, 48)
    m = s.ell(3, 17, 37, 33) & s.rect(0, 23, 39, 35)
    s.shape(m, straw, straw2, 3)
    for x in range(5, 36, 4):
        s.line(straw2, (x, 25 + x % 3), (x + 5, 28 - x % 3))
        s.line((236, 192, 110), (x + 1, 29 - x % 2), (x + 5, 27))
    s.line(straw, (1, 21), (6, 25))
    s.line(straw, (38, 20), (33, 25))
    s.line(straw2, (9, 20), (12, 24))
    return s.px


def farm():
    """Stage background. The middle of the lower edge is kept calm because Chad stands there."""
    w, h = 256, 128
    s = Sprite(w, h)
    bands = [(126, 200, 232), (146, 212, 236), (170, 224, 238), (200, 234, 232), (232, 240, 214), (252, 236, 190)]
    for i, c in enumerate(bands):
        s.put(s.rect(0, i * 14, w, i * 14 + 14), c)
        if i:
            for x in range(0, w, 2):
                s.dots(bands[i - 1], (x, i * 14), (x + 1 if x + 1 < w else x, i * 14 + 2))
    s.put(s.ell(176, 18, 204, 46), (255, 246, 196))
    s.put(s.ell(179, 21, 201, 43), (255, 226, 112))
    for x, y in ((20, 14), (112, 22), (222, 10)):
        cloud = s.rect(x, y + 6, x + 32, y + 11) | s.rect(x + 5, y + 3, x + 25, y + 8) | s.rect(x + 10, y, x + 19, y + 8)
        s.put(cloud, (255, 255, 250))
        s.put(s.rect(x, y + 10, x + 32, y + 11), (214, 234, 240))
    s.put(s.ell(-60, 62, 110, 150), (150, 200, 128))
    s.put(s.ell(70, 68, 290, 160), (132, 188, 112))
    # Barn
    s.shape(s.poly((26, 62), (32, 50), (44, 44), (56, 50), (62, 62)), (120, 62, 54), (92, 44, 42), 2)
    s.shape(s.rect(29, 62, 59, 88), (206, 74, 62), (168, 52, 50), 2)
    for x in range(33, 58, 5):
        s.line((182, 60, 54), (x, 63), (x, 86))
    s.shape(s.rect(37, 71, 51, 88), (250, 240, 214))
    s.put(s.rect(39, 73, 49, 88), (120, 62, 54))
    s.line((250, 240, 214), (39, 73), (49, 88))
    s.line((250, 240, 214), (49, 73), (39, 88))
    s.shape(s.rect(41, 52, 47, 58), (250, 240, 214))
    s.put(s.rect(43, 54, 45, 58), (92, 44, 42))
    # Tree
    s.shape(s.rect(219, 66, 223, 88), (130, 86, 54), (100, 64, 42), 1)
    s.shape(s.ell(205, 38, 238, 72) | s.ell(200, 50, 220, 70) | s.ell(224, 50, 244, 70), (92, 162, 84), (66, 130, 72), 4)
    for x, y in ((212, 52), (226, 46), (233, 60), (216, 63)):
        s.put(s.rect(x, y, x + 2, y + 2), RED)
    # Meadow, fence, foreground
    s.put(s.rect(0, 86, w, h), (120, 190, 92))
    for x in range(70, 200, 14):
        s.shape(s.poly((x, 78), (x + 2, 75), (x + 4, 78), (x + 4, 92), (x, 92)), (252, 246, 228), CREAM, 1)
    s.shape(s.rect(66, 81, 202, 83), (252, 246, 228), CREAM, 1)
    s.put(s.rect(0, 98, w, h), (104, 176, 82))
    for x in range(0, w, 6):
        s.put(s.rect(x, 96 + (x // 6) % 2, x + 3, 98), (104, 176, 82))
    s.put(s.ell(66, 104, 196, 140), (226, 196, 134))
    s.put(s.ell(72, 107, 190, 140), (238, 212, 154))
    rng = np.random.default_rng(7)
    for x, y in zip(rng.integers(0, w - 3, 90), rng.integers(100, h - 3, 90)):
        if tuple(s.px[y, x][:3]) == (104, 176, 82):
            s.dots((78, 148, 66), (x, y), (x + 1, y - 1), (x + 2, y))
    for x, y, c in ((14, 108, RED), (40, 118, YELLOW), (222, 112, RED), (244, 104, (255, 255, 250)), (206, 122, YELLOW), (24, 122, (255, 255, 250))):
        s.dots(c, (x, y - 1), (x - 1, y), (x + 1, y), (x, y + 1))
        s.dots(YELLOW2, (x, y))
    return s.px


def main():
    os.makedirs(OUT, exist_ok=True)
    for i, draw in FORMS.items():
        frames = []
        for d, blink in ((0, False), (1, False), (0, False), (0, True)):
            s = Sprite()
            draw(s, d, blink)
            frames.append(to_image(s.px))
        frames[0].save(os.path.join(OUT, f'chad-{i}.png'), save_all=True, append_images=frames[1:], duration=[620, 620, 620, 140], loop=0, optimize=True)
    for name, bg, stripe in (('icon', YELLOW, YELLOW2), ('icon-parent', (92, 160, 236), (58, 118, 206))):
        for scale in (6, 16):
            to_image(icon(bg, stripe), scale).convert('RGB').save(os.path.join(ICONS, f'{name}-{32 * scale}.png'), optimize=True)
    to_image(nest()).save(os.path.join(OUT, 'nest.png'), optimize=True)
    to_image(farm(), 5).convert('P', palette=Image.ADAPTIVE, colors=64).save(os.path.join(OUT, 'farm.png'), optimize=True)


if __name__ == '__main__':
    main()
