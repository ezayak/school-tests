"""Places and animals of the Runner (shared/arcade.js), drawn here: no originals.

    python3 .claude/scripts/arcade/places.py shared/arcade

The ground starts at y = 808 of 960 in the game, the game draws its own strip of ground over the rest.
The animals are Noto Color Emoji (they look to the left, to the runner).
"""

import random
import sys
from multiprocessing import Pool
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(sys.argv[1])
W, H, K = 1280, 960, 2  # drawn K times bigger, then made smaller: smooth edges
FONT = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
ANIMALS = {
    "hedgehog": "🦔", "rooster": "🐓", "goat": "🐐", "crab": "🦀", "turtle": "🐢", "squirrel": "🐿", "deer": "🦌",
    "camel": "🐪", "lizard": "🦎", "penguin": "🐧", "rabbit": "🐇", "cat": "🐈", "rat": "🐀",
}


def rgb(c):
    return tuple(int(c[i : i + 2], 16) for i in (1, 3, 5))


class Scene:
    def __init__(self, *sky):
        self.im = Image.new("RGB", (W * K, H * K))
        self.d = ImageDraw.Draw(self.im)
        stops = [rgb(c) for c in sky]
        end = 808 * K
        for y in range(H * K):
            t = min(y / end, 0.9999) * (len(stops) - 1)
            a, b, f = stops[int(t)], stops[int(t) + 1], t % 1
            self.d.line([(0, y), (W * K, y)], fill=tuple(round(p + (q - p) * f) for p, q in zip(a, b)))

    def oval(self, x, y, rx, ry, c):
        self.d.ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=c)

    def box(self, x, y, w, h, c, r=0):
        self.d.rounded_rectangle([x * K, y * K, (x + w) * K, (y + h) * K], r * K, fill=c)

    def poly(self, pts, c):
        self.d.polygon([(x * K, y * K) for x, y in pts], fill=c)

    def line(self, pts, w, c):
        self.d.line([(x * K, y * K) for x, y in pts], fill=c, width=w * K, joint="curve")
        for x, y in pts:
            self.oval(x, y, w / 2, w / 2, c)

    def cloud(self, x, y, s, c="#fffaf0"):
        for dx, dy, r in ((-62, 10, 34), (-22, -14, 48), (30, -4, 42), (70, 14, 28)):
            self.oval(x + dx * s, y + dy * s, r * s, r * s, c)
        self.box(x - 96 * s, y + 8 * s, 194 * s, 36 * s, c, 18 * s)

    def save(self, name):
        self.im.resize((W, H), Image.LANCZOS).save(OUT / f"{name}.webp", quality=80, method=6)


def beach():
    s = Scene("#7fd0f0", "#b9e6f2", "#fdf3d6")
    s.oval(980, 190, 78, 78, "#fff0b8")
    s.oval(980, 190, 58, 58, "#ffe07a")
    s.cloud(260, 180, 1.2)
    s.cloud(660, 290, 0.8)
    s.box(0, 560, W, 400, "#4fb7d3")
    s.box(0, 610, W, 350, "#3fa5c6")
    for x, y in ((90, 590), (330, 640), (560, 585), (800, 650), (1040, 600), (1190, 655)):
        s.box(x, y, 90, 6, "#a7e3ee", 3)
    s.oval(210, 566, 170, 46, "#7cbf8c")  # an island
    s.box(0, 566, W, 48, "#4fb7d3")
    s.poly([(700, 420), (700, 556), (800, 556)], "#ffffff")  # a boat
    s.poly([(688, 450), (688, 556), (620, 556)], "#f7a072")
    s.poly([(600, 566), (830, 566), (795, 606), (635, 606)], "#c96f4a")
    s.oval(300, 890, 620, 190, "#f3dca2")
    s.oval(1060, 900, 560, 190, "#f0d493")
    s.box(0, 780, W, 180, "#f3dca2")
    for x, y, k in ((120, 760, 1), (1130, 770, -1)):  # palms
        s.line([(x, y), (x + 14 * k, y - 110), (x + 48 * k, y - 220)], 24, "#a9764a")
        tx, ty = x + 48 * k, y - 226
        for dx, dy in ((-130, 30), (-100, -48), (104, -44), (134, 34)):
            s.poly([(tx, ty - 14), (tx + dx * 0.55, ty + dy - 26), (tx + dx, ty + dy + 24), (tx + dx * 0.5, ty + dy * 0.5 + 14), (tx, ty + 12)], "#4f9f63" if dx % 4 else "#63b574")
        s.oval(tx - 10, ty + 12, 14, 14, "#7d5232")
        s.oval(tx + 14, ty + 14, 14, 14, "#8f6040")
    s.line([(520, 800), (520, 640)], 9, "#fffaf0")  # an umbrella
    s.d.pieslice([410 * K, 570 * K, 630 * K, 770 * K], 180, 360, fill="#ef6f5e")
    s.d.pieslice([465 * K, 570 * K, 575 * K, 770 * K], 180, 360, fill="#fff3dc")
    s.save("run-beach")


def pine(s, x, y, h, c):
    s.box(x - h * 0.04, y - h * 0.16, h * 0.08, h * 0.18, "#7a5638")
    for i in range(3):
        w, top = h * (0.3 - i * 0.065), y - h * (0.5 + i * 0.25)
        s.poly([(x - w, y - h * (0.12 + i * 0.24)), (x, top), (x + w, y - h * (0.12 + i * 0.24))], c)


def forest():
    s = Scene("#a9dcd2", "#d5ecd0", "#f5f2cf")
    r = random.Random(4)
    for x in range(-20, 1320, 74):
        pine(s, x, 720, 380 + r.randrange(120), "#a4cfb6")
    s.box(0, 700, W, 260, "#a4cfb6")
    for x in range(20, 1320, 128):
        pine(s, x, 770, 420 + r.randrange(130), "#6fae8a")
    s.box(0, 745, W, 215, "#6fae8a")
    for x, h in ((90, 610), (400, 520), (850, 560), (1180, 640)):
        pine(s, x, 810, h, "#3f8562")
    for x, rx in ((0, 130), (250, 100), (620, 150), (1010, 120), (1280, 110)):
        s.oval(x, 806, rx, 58, "#2f6f50")
    for x in (505, 720, 960):  # mushrooms
        s.box(x - 9, 756, 18, 50, "#fff3dc", 8)
        s.d.pieslice([(x - 34) * K, 722 * K, (x + 34) * K, 794 * K], 180, 360, fill="#e2604f")
        s.oval(x - 12, 742, 6, 6, "#fff3dc")
        s.oval(x + 12, 744, 6, 6, "#fff3dc")
    s.box(0, 796, W, 164, "#6aa84f")
    s.save("run-forest")


def desert():
    s = Scene("#f9c98a", "#fbdca6", "#fff0cf")
    s.oval(300, 210, 96, 96, "#ffe9b0")
    s.oval(300, 210, 72, 72, "#fff6dc")
    for x, w, h in ((560, 230, 270), (850, 330, 400), (1130, 200, 230)):  # pyramids
        s.poly([(x - w, 700), (x, 700 - h), (x + w, 700)], "#e6b36a")
        s.poly([(x, 700 - h), (x + w, 700), (x + w * 0.28, 700)], "#cf9850")
    s.box(0, 690, W, 270, "#ebb96c")
    s.oval(180, 850, 560, 210, "#f0c47c")
    s.oval(1050, 880, 640, 220, "#ebb96c")
    s.oval(600, 960, 620, 230, "#f5cf8c")
    s.box(0, 795, W, 165, "#f0c47c")
    for x, y, k in ((130, 806, 1.1), (760, 806, 0.8), (1150, 806, 1.25)):  # cactuses
        c = "#5c9e68"
        s.line([(x, y - 14), (x, y - 170 * k)], round(42 * k), c)
        s.line([(x, y - 70 * k), (x - 58 * k, y - 70 * k), (x - 58 * k, y - 118 * k)], round(26 * k), c)
        s.line([(x, y - 92 * k), (x + 56 * k, y - 92 * k), (x + 56 * k, y - 146 * k)], round(26 * k), c)
        s.oval(x, y - 192 * k, 13 * k, 10 * k, "#ef7f8e")
    s.box(0, 804, W, 156, "#f0c47c")
    s.save("run-desert")


def snow():
    s = Scene("#8fbfe6", "#c3def2", "#f2f6fb")
    r = random.Random(7)
    for x, w, h in ((180, 330, 380), (560, 300, 300), (930, 380, 440), (1260, 280, 300)):
        s.poly([(x - w, 740), (x, 740 - h), (x + w, 740)], "#8fb0d0")
        k = 0.32
        s.poly([(x - w * k, 740 - h * (1 - k)), (x, 740 - h), (x + w * k, 740 - h * (1 - k)), (x + w * 0.12, 740 - h * 0.76), (x - w * 0.02, 740 - h * 0.62), (x - w * 0.15, 740 - h * 0.77)], "#ffffff")
    s.oval(250, 880, 620, 230, "#dcebf7")
    s.oval(1030, 890, 620, 230, "#e8f2fa")
    for x, h in ((90, 330), (270, 250), (1010, 270), (1190, 360)):
        pine(s, x, 806, h, "#4d8a86")
        for i in range(3):  # snow on the branches
            w, base = h * (0.3 - i * 0.065) * 0.45, h * (0.5 + i * 0.25)
            drop = (base - h * (0.12 + i * 0.24)) * 0.45
            s.poly([(x - w, 806 - base + drop), (x, 806 - base), (x + w, 806 - base + drop)], "#ffffff")
    s.oval(640, 750, 66, 62, "#ffffff")  # a snowman
    s.oval(640, 660, 48, 46, "#ffffff")
    s.oval(640, 590, 36, 35, "#ffffff")
    s.box(603, 552, 74, 9, "#3b4a66", 4)
    s.box(616, 508, 48, 48, "#3b4a66", 4)
    s.oval(628, 584, 5, 5, "#3b4a66")
    s.oval(652, 584, 5, 5, "#3b4a66")
    s.poly([(640, 592), (640, 604), (606, 600)], "#f08a3c")
    s.box(604, 616, 72, 15, "#e2604f", 7)
    s.box(0, 795, W, 165, "#f4f9fd")
    for _ in range(70):
        q = r.choice((4, 5, 7))
        s.oval(r.randrange(W), r.randrange(740), q, q, "#ffffff")
    s.save("run-snow")


def city():
    s = Scene("#86cdf0", "#c6e6f3", "#fdf2dc")
    r = random.Random(3)
    s.cloud(230, 150, 1.1)
    s.cloud(860, 210, 0.9)
    x = -20
    while x < W:  # far houses
        w, h = r.randrange(90, 150), r.randrange(280, 470)
        s.box(x, 800 - h, w, h, "#b3cfe0")
        x += w
    x, i = -10, 0
    walls = ("#f2a777", "#f6d17d", "#8fc7b5", "#e98d86", "#a9b7e0", "#f3c9a5")
    while x < W:
        w, h = r.choice((170, 200, 230)), r.randrange(220, 370)
        top = 800 - h
        s.box(x + 5, top, w - 10, h, walls[i % 6])
        if i % 2:
            s.poly([(x - 6, top), (x + w / 2, top - 74), (x + w + 6, top)], "#b5574a")
        else:
            s.box(x - 2, top - 14, w + 4, 18, "#8a6a5a", 4)
        n = w // 58
        for a in range(n):
            for b in range((h - 110) // 74 + 1):
                s.box(x + w * (a + 0.5) / n - 17, top + 26 + b * 74, 34, 44, "#eaf6fb" if (a + b) % 3 else "#fff0b0", 4)
        s.box(x + w / 2 - 20, 728, 40, 76, "#7d5a48", 6)
        x += w
        i += 1
    for x in (190, 610, 1040):  # trees and lamps
        s.box(x - 8, 700, 16, 106, "#8a6244")
        s.oval(x, 660, 56, 62, "#6db36b")
        s.oval(x - 16, 640, 30, 32, "#86c67c")
        s.box(x + 170, 610, 8, 196, "#46566e")
        s.oval(x + 174, 602, 17, 17, "#fff0b0")
    s.box(0, 796, W, 164, "#c9ccd2")
    s.save("run-city")


def animals():
    f = ImageFont.truetype(FONT, 109)
    for name, e in ANIMALS.items():
        im = Image.new("RGBA", (180, 180))
        ImageDraw.Draw(im).text((20, 20), e, font=f, embedded_color=True)
        im = im.crop(im.getchannel("A").getbbox())
        im.save(OUT / f"run-{name}.webp", quality=88, method=6)
        print(name, im.size)


if __name__ == "__main__":
    with Pool(3) as pool:
        for job in [pool.apply_async(make) for make in (beach, forest, desert, snow, city, animals)]:
            job.get()
