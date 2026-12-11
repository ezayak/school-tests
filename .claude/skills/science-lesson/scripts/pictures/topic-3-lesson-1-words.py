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
