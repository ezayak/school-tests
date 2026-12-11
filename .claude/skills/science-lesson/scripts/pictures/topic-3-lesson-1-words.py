# Word-free pictures for the «Wave words» game of Topic 3 Lesson 1 (Alex has aphasia: one picture per word, no text on it).
# Sources: the parent's Gemini pictures ~/Documents/2026-2027/Alex/Science/Term 2/wave-words/wave-properties-NN.png
# (2688×1512, transparent background).
# Run from the repo root: python3 -I .claude/skills/science-lesson/scripts/pictures/topic-3-lesson-1-words.py
# Writes grade-4/science/topic-3/img/lesson-1/v-*.jpg (720×440, white background).
import os
from PIL import Image

SRC = os.path.expanduser("~/Documents/2026-2027/Alex/Science/Term 2/wave-words")
OUT = "grade-4/science/topic-3/img/lesson-1"
W, H = 720, 440
NAMES = {
    "01": "crest",
    "02": "trough",
    "03": "amplitude",
    "04": "wavelength",
    "05": "frequency",
    "06": "longitudinal",
    "07": "transverse",
    "08": "compression",
    "09": "rarefaction",
    "10": "vibration",
    "11": "medium",
}


def src(n):
    return Image.open(os.path.join(SRC, f"wave-properties-{n}.png")).convert("RGBA")


def fit(im, name, pad=30):
    """Trim the transparent edge, put on white and fit into 720×440."""
    im = im.crop(im.getbbox())
    s = min((W - 2 * pad) / im.width, (H - 2 * pad) / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    out = Image.new("RGBA", (W, H), "white")
    out.alpha_composite(im, ((W - im.width) // 2, (H - im.height) // 2))
    out.convert("RGB").save(os.path.join(OUT, f"v-{name}.jpg"), quality=88)
    print("v-" + name)


for n, name in NAMES.items():
    fit(src(n), name)


# «Learn the words», Meet the word: v-*-hi.jpg is the same picture with everything but the red part made pale.
# The page fades it in and out over the picture, so the red part (the top, the arrow, the circles) seems to pulse.
def pale(name):
    im = Image.open(os.path.join(OUT, f"v-{name}.jpg")).convert("RGB")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b = px[x, y]
            if not (r > 150 and r - g > 70 and r - b > 70):
                px[x, y] = tuple(round(c + (255 - c) * 0.8) for c in (r, g, b))
    im.save(os.path.join(OUT, f"v-{name}-hi.jpg"), quality=85)
    print(f"v-{name}-hi")


for name in NAMES.values():
    pale(name)


# «Learn the words», Tap on the wave: one clean wave (04 without its red arrow). The page draws the crest, trough,
# amplitude and wavelength marks over it (their places in lesson-1.js WAVE_MARKS, measured on the 720×440 picture).
def clean_wave():
    im = src("04")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a and r > g + 60 and r > b + 60:
                px[x, y] = (0, 0, 0, 0)
    fit(im, "wave")


clean_wave()
