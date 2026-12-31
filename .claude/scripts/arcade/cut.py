"""Pictures of the reward games: cuts the objects out of the originals (white background) and makes the small files of shared/arcade/.

    python3 -I .claude/scripts/arcade/cut.py ~/Pictures/arcade shared/arcade [only these originals: bugs run-bg …]
"""

import sys
from multiprocessing import Pool
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2])

# sheet: (rows of names, longest side of each saved object in pixels; below 1: one scale for the whole sheet, so the poses fit together)
SHEETS = {
    "bricks-set": ([["brick-1"], ["brick-2"], ["brick-3"], ["brick-4"], ["brick-5"]], 220),
    "bricks-items": ([["paddle", "ball", "fire"], ["gift-wide", "gift-balls", "gift-fire"]], None),
    "snake-parts": ([["snake-head", "snake-eat", "snake-body", "snake-tail"]], 112),
    "snake-food": ([["food-1", "food-2", "food-3"], ["food-4", "food-5", "food-star"]], 104),
    "bubbles-set": ([["bubble-1", "bubble-2", "bubble-3", "bubble-4", "bubble-5"]], 120),
    "bubbles-cannon": ([["cannon", "cannon-base"]], 240),
    "blocks-set": ([["block-1", "block-2", "block-3", "block-4"], ["block-5", "block-6", "block-7"]], 96),
    "cheer": ([["alex", "lucas"]], 420),
    "jump-alex": ([[None, None, "run-alex-jump"]], 0.27),
    "jump-lucas": ([[None, None, "run-lucas-jump"]], 0.27),
    "run-things": ([["run-rock", "run-log", "run-box"]], None),
    "bugs": ([["bug-ladybird", "bug-ant", "bug-snail"]], 100),
}
HOLES = {"jump-lucas": 0.66, "cheer": 0.5}  # sheets with closed-in white pieces: from this part of the width on (only Lucas: Alex has white clothes)
BACKS = ("bricks-bg", "snake-bg", "bubbles-bg", "blocks-bg", "run-bg")
# places of the Runner with the ground line at y = 1318 of 1728: cropped, so the line lies under the game's own ground (the beach is drawn by places.py)
PLACES = ("run-cave", "run-forest", "run-desert", "run-snow", "run-city")
STEPS = {"run-mole": 120, "run-bat": 140, "run-beetle": 120}  # animals in 3 steps of a run: how high the strip is
SIZE = {"run-rock": 116, "run-log": 136, "run-box": 104, "paddle": 380, "ball": 72, "fire": 100, "gift-wide": 104, "gift-balls": 104, "gift-fire": 104}


# the 8 steps of a run in one row, with the words "FRAME n" under them: (scale, is this pixel the shirt?)
RUNS = {
    "run-alex": (0.42, lambda r, g, b: r > 150 and g < 70 and b < 70),
    "run-lucas": (0.46, lambda r, g, b: g > r + 15 and g > b + 40),
}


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


def holes(im, x0):
    """White pieces of the background that the figure closes in (between the legs, under the cap), from column x0 on, as a mask."""
    r, g, b = im.split()
    white = ImageChops.darker(ImageChops.darker(r, g), b).point(lambda v: 255 * (v >= 250))
    ImageDraw.floodfill(white, (0, 0), 0)
    found = Image.new("L", im.size, 0)
    for y in range(0, im.height, 6):
        for x in range(x0, im.width, 6):
            if white.getpixel((x, y)) == 255:
                ImageDraw.floodfill(white, (x, y), 128)
                one = white.point(lambda v: 255 * (v == 128))
                white = white.point(lambda v: 0 if v == 128 else v)
                if one.histogram()[255] > 700:
                    found = ImageChops.lighter(found, one)
    return found.filter(ImageFilter.MaxFilter(7))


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


def place(name):
    im = Image.open(SRC / f"{name}.jpeg").convert("RGB")
    h = round(1318 / 0.84)
    w = round(h * 4 / 3)
    x = (im.width - w) // 2
    im.crop((x, 0, x + w, h)).resize((1280, 960), Image.LANCZOS).save(OUT / f"{name}.webp", quality=78, method=6)


def steps(name):
    """One strip of 3 cells: the animal in the middle of its cell, the lowest foot of all three is the lower edge."""
    im = cutout(Image.open(SRC / f"{name}.jpeg").convert("RGB"))
    solid = im.getchannel("A").point(lambda v: 255 * (v > 60))
    (y0, y1), *_ = runs(lines(solid, "y"), 12)
    xs = runs(lines(solid, "x"), 12)
    assert len(xs) == 3, (name, xs)
    cell, k = max(b - a for a, b in xs) + 8, STEPS[name] / (y1 - y0)
    w = round(cell * k)
    strip = Image.new("RGBA", (w * 3, STEPS[name]))
    for i, (a, b) in enumerate(xs):
        x = (a + b - cell) // 2
        strip.paste(im.crop((x, y0, x + cell, y1)).resize((w, STEPS[name]), Image.LANCZOS), (i * w, 0))
    strip.save(OUT / f"{name}.webp", quality=88, method=6)
    print(name, strip.size, "cell", w)


def sheet(name):
    rows, side = SHEETS[name]
    whole = Image.open(SRC / f"{name}.jpeg").convert("RGB")
    im = cutout(whole)
    if name in HOLES:
        closed = holes(whole, round(whole.width * HOLES[name]))
        im.putalpha(ImageChops.subtract(im.getchannel("A"), closed.filter(ImageFilter.GaussianBlur(1.2))))
    ys = runs(lines(im.getchannel("A"), "y"), 12)
    assert len(ys) == len(rows), (name, ys)
    for (y0, y1), names in zip(ys, rows):
        row = im.crop((0, y0, im.width, y1))
        xs = runs(lines(row.getchannel("A"), "x"), 12)
        assert len(xs) == len(names), (name, names, xs)
        for (x0, x1), n in zip(xs, names):
            if not n:
                continue
            o = row.crop((x0, 0, x1, row.height))
            o = o.crop(o.getchannel("A").point(lambda v: 255 * (v > 60)).getbbox())
            k = side if side and side < 1 else (side or SIZE[n]) / max(o.size)
            o = o.resize((round(o.width * k), round(o.height * k)), Image.LANCZOS)
            o.save(OUT / f"{n}.webp", quality=88, method=6)
            print(n, o.size)


def run(name):
    """One strip of 8 cells: the shirt is always in the middle of its cell, the ground is its lower edge."""
    k, shirt = RUNS[name]
    im = Image.open(SRC / f"{name}.jpeg").convert("RGB")
    dark = im.convert("L").point(lambda v: 255 * (v < 110))
    # the first rows with something dark are the boys, the next ones are the words
    y0, y1 = runs(lines(dark, "y"), 12)[0]
    im = im.crop((0, y0 - 20, im.width, y1 + 6))
    px = im.load()
    for y in range(im.height - 90, im.height):  # the grey shadow on the ground
        for x in range(im.width):
            c = px[x, y]
            if min(c) > 150 and max(c) - min(c) < 16 and name == "run-lucas":
                px[x, y] = (255, 255, 255)
    im = cutout(im)
    # every boy is one connected shape: the hand of one can be over the foot of the next one
    small = im.resize((im.width // 4, im.height // 4))
    shape = small.getchannel("A").point(lambda v: 255 * (v > 100))
    boys = []
    for x in range(0, small.width, 4):
        for y in range(0, small.height, 4):
            if shape.getpixel((x, y)) != 255:
                continue
            ImageDraw.floodfill(shape, (x, y), 128)
            one = shape.point(lambda v: 255 * (v == 128))
            shape = shape.point(lambda v: 0 if v == 128 else v)
            if one.histogram()[255] < 2000:
                continue
            q, m = small.load(), one.load()
            at = [i for i in range(small.width) for j in range(small.height) if m[i, j] and shirt(*q[i, j][:3])]
            o = im.copy()
            o.putalpha(ImageChops.multiply(im.getchannel("A"), one.filter(ImageFilter.MaxFilter(3)).resize(im.size)))
            box = one.getbbox()
            x0, x1 = max(0, box[0] * 4 - 8), min(im.width, box[2] * 4 + 8)
            boys.append((o.crop((x0, 0, x1, im.height)), 4 * sum(at) / len(at) - x0, x0))
    boys = [(o, m) for o, m, _ in sorted(boys, key=lambda b: b[2])]
    assert len(boys) == 8, (name, len(boys))
    half = max(max(m, o.width - m) for o, m in boys) + 4
    w, h = round(2 * half * k), round(im.height * k)
    strip = Image.new("RGBA", (w * 8, h))
    for i, (o, m) in enumerate(boys):
        cell = Image.new("RGBA", (round(2 * half), im.height))
        cell.paste(o, (round(half - m), 0))
        strip.paste(cell.resize((w, h), Image.LANCZOS), (i * w, 0))
    strip.save(OUT / f"{name}.webp", quality=86, method=6)
    print(name, strip.size, "cell", w)


if __name__ == "__main__":
    only = sys.argv[3:] or [*SHEETS, *RUNS, *BACKS, *PLACES, *STEPS]
    OUT.mkdir(parents=True, exist_ok=True)
    with Pool(3) as pool:
        jobs = [pool.apply_async(sheet, (n,)) for n in SHEETS if n in only]
        jobs += [pool.apply_async(background, (n,)) for n in BACKS if n in only]
        jobs += [pool.apply_async(run, (n,)) for n in RUNS if n in only]
        jobs += [pool.apply_async(place, (n,)) for n in PLACES if n in only]
        jobs += [pool.apply_async(steps, (n,)) for n in STEPS if n in only]
        for j in jobs:
            j.get()
