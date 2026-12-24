#!/usr/bin/env python3
"""Draws the app icons: Chad's head. Needs Pillow and numpy; not used by the app itself.

The pictures of the pixel theme come from pixel/draw.py. Edit the numbers and run:
    python3 tools/theme-art/icon.py
"""
import os
import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
ICONS = os.path.join(ROOT, 'chad')
W, H, SCALE = 60, 64, 6
INK = (43, 30, 24)
WHITE, CREAM = (255, 253, 244), (232, 219, 194)
RED, RED2 = (232, 72, 60), (178, 42, 44)
BEAK, BEAK2 = (255, 190, 48), (232, 138, 32)
YELLOW, YELLOW2 = (255, 222, 104), (238, 184, 60)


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
PAL = {'k': INK, 'r': RED, 'd': RED2, 'y': BEAK, 'o': BEAK2, 'w': WHITE, 'c': CREAM}

COMB = ['....kk....', '.kkrrkkk..', 'krrkrrkrrk', 'krrrrrrrrk', 'krrrrrrddk', '.krrrrddk.']
# Open beak with the wattle hanging below, as in the drawings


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


def main():
    for name, bg, stripe in (('icon', YELLOW, YELLOW2), ('icon-parent', (92, 160, 236), (58, 118, 206))):
        for scale in (6, 16):
            to_image(icon(bg, stripe), scale).convert('RGB').save(os.path.join(ICONS, f'{name}-{32 * scale}.png'), optimize=True)


if __name__ == '__main__':
    main()
