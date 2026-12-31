"""The beach and most animals of the Runner (shared/arcade.js), drawn here: no originals (the other places and the cave animals: cut.py).

    python3 .claude/scripts/arcade/places.py shared/arcade

The ground starts at y = 808 of 960 in the game, the game draws its own strip of ground over the rest.
The animals are Noto Color Emoji (they look to the left, to the runner).
"""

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


def animals():
    f = ImageFont.truetype(FONT, 109)
    for name, e in ANIMALS.items():
        im = Image.new("RGBA", (180, 180))
        ImageDraw.Draw(im).text((20, 20), e, font=f, embedded_color=True)
        im = im.crop(im.getchannel("A").getbbox())
        im.save(OUT / f"run-{name}.webp", quality=88, method=6)
        print(name, im.size)


if __name__ == "__main__":
    with Pool(2) as pool:
        for job in [pool.apply_async(make) for make in (beach, animals)]:
            job.get()
