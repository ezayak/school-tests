"""Pictures of the reward games: cuts the objects out of the originals (white background) and makes the small files of shared/arcade/.

    python3 -I .claude/scripts/arcade/cut.py ~/Pictures/arcade shared/arcade
"""

import sys
from multiprocessing import Pool
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2])

# sheet: (rows of names, longest side of each saved object in pixels)
SHEETS = {
    "bricks-set": ([["brick-1"], ["brick-2"], ["brick-3"], ["brick-4"], ["brick-5"]], 220),
    "bricks-items": ([["paddle", "ball", "fire"], ["gift-wide", "gift-balls", "gift-fire"]], None),
    "snake-parts": ([["snake-head", "snake-eat", "snake-body", "snake-tail"]], 112),
    "snake-food": ([["food-1", "food-2", "food-3"], ["food-4", "food-5", "food-star"]], 104),
    "bubbles-set": ([["bubble-1", "bubble-2", "bubble-3", "bubble-4", "bubble-5"]], 120),
    "bubbles-cannon": ([["cannon", "cannon-base"]], 240),
    "blocks-set": ([["block-1", "block-2", "block-3", "block-4"], ["block-5", "block-6", "block-7"]], 96),
    "cheer": ([["alex", "lucas"]], 420),
}
SIZE = {"paddle": 380, "ball": 72, "fire": 100, "gift-wide": 104, "gift-balls": 104, "gift-fire": 104}


def runs(flags, gap):
    """(start, end) of every run of True; runs closer than gap are one."""
    out = []
    for i, f in enumerate(flags):
        if f and out and i - out[-1][1] <= gap:
            out[-1][1] = i + 1
        elif f:
            out.append([i, i + 1])
    return [r for r in out if r[1] - r[0] > 40]


def cutout(im):
    """The picture with everything white that touches its edge made transparent."""
    work = framed(im)
    ImageDraw.floodfill(work, (0, 0), (255, 0, 255), thresh=70)
    r, g, b = work.split()
    back = ImageChops.multiply(ImageChops.multiply(r.point(lambda v: 255 * (v == 255)), g.point(lambda v: 255 * (v == 0))), b.point(lambda v: 255 * (v == 255)))
    mask = ImageChops.invert(back).crop((8, 8, 8 + im.width, 8 + im.height))
    mask = mask.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.copy()
    out.putalpha(mask)
    return out


def framed(im):
    big = Image.new("RGB", (im.width + 16, im.height + 16), "white")
    big.paste(im, (8, 8))
    return big


def lines(mask, axis):
    small = mask.resize((mask.width, 1) if axis == "x" else (1, mask.height), Image.BOX)
    full = mask.point(lambda v: 255 * (v > 128))
    if axis == "x":
        return [full.crop((x, 0, x + 1, full.height)).getbbox() is not None for x in range(small.width)]
    return [full.crop((0, y, full.width, y + 1)).getbbox() is not None for y in range(small.height)]


def background(name):
    Image.open(SRC / f"{name}.jpeg").convert("RGB").resize((1280, 960), Image.LANCZOS).save(OUT / f"{name}.webp", quality=78, method=6)


def sheet(name):
    rows, side = SHEETS[name]
    im = cutout(Image.open(SRC / f"{name}.jpeg").convert("RGB"))
    ys = runs(lines(im.getchannel("A"), "y"), 12)
    assert len(ys) == len(rows), (name, ys)
    for (y0, y1), names in zip(ys, rows):
        row = im.crop((0, y0, im.width, y1))
        xs = runs(lines(row.getchannel("A"), "x"), 12)
        assert len(xs) == len(names), (name, names, xs)
        for (x0, x1), n in zip(xs, names):
            o = row.crop((x0, 0, x1, row.height))
            o = o.crop(o.getchannel("A").point(lambda v: 255 * (v > 60)).getbbox())
            k = (side or SIZE[n]) / max(o.size)
            o = o.resize((round(o.width * k), round(o.height * k)), Image.LANCZOS)
            o.save(OUT / f"{n}.webp", quality=88, method=6)
            print(n, o.size)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    with Pool(3) as pool:
        jobs = [pool.apply_async(sheet, (n,)) for n in SHEETS]
        jobs += [pool.apply_async(background, (n,)) for n in ("bricks-bg", "snake-bg", "bubbles-bg", "blocks-bg")]
        for j in jobs:
            j.get()
