# Pictures for the Grade 3 Term 2 final revision « New Nation Quest » (grade-3/term-2/social-studies/revision-2.js).
# Run from the repo root: python3 -I .claude/skills/social-studies-lesson/scripts/pictures/g3-term-2-revision-2.py
# Writes grade-3/term-2/social-studies/img/revision-2/*.jpg: crops of the teacher's slides (Lesson 6, part 1) and the
# George Washington drawing of the Term 2 booklet (p. 15).
import os
import subprocess
import tempfile

from PIL import Image

DOCS = os.path.expanduser("~/Documents/2026-2027/Lucas/S.S.English")
SLIDES = os.path.join(DOCS, "20261212-chapter 3 lesson 6_part 1.pdf")
BOOKLET = os.path.join(DOCS, "20261107-Term (2) - Grade 3.pdf")
OUT = "grade-3/term-2/social-studies/img/revision-2"
os.makedirs(OUT, exist_ok=True)

# name: (slide, box); the boxes are measured on a slide 960×720
CROPS = {
    "settlers": (2, (38, 308, 914, 648)),
    "settlement": (3, (0, 174, 494, 490)),
    "map-13": (3, (510, 174, 914, 562)),
    "colony": (4, (56, 100, 630, 500)),
    "ship-map": (6, (30, 172, 480, 625)),
    "redcoats": (7, (118, 95, 605, 328)),
    "goods": (7, (333, 343, 870, 502)),
    "angry": (7, (296, 520, 738, 650)),
    "government": (8, (384, 378, 932, 652)),
    "colonist": (9, (22, 112, 246, 632)),
    "crates": (10, (28, 138, 222, 272)),
    "throw-tea": (10, (680, 40, 928, 350)),
    "harbor": (10, (368, 264, 622, 378)),
    "protest": (10, (364, 380, 580, 500)),
    "tea-party": (11, (22, 158, 522, 596)),
    "two-sides": (11, (538, 380, 796, 520)),
}


def save(im, name):
    im.thumbnail((720, 720), Image.LANCZOS)
    im.save(os.path.join(OUT, name + ".jpg"), quality=85, optimize=True)


def render(pdf, first, last, tmp, prefix):
    subprocess.run(
        ["pdftoppm", "-r", "145", "-f", str(first), "-l", str(last), "-png", pdf, os.path.join(tmp, prefix)],
        check=True,
    )
    return [os.path.join(tmp, f) for f in sorted(os.listdir(tmp)) if f.startswith(prefix)]


with tempfile.TemporaryDirectory() as tmp:
    pages = render(SLIDES, 1, 11, tmp, "s")
    for name, (n, box) in CROPS.items():
        im = Image.open(pages[n - 1]).convert("RGB")
        k = im.width / 960
        save(im.crop(tuple(round(v * k) for v in box)), name)
    page = Image.open(render(BOOKLET, 15, 15, tmp, "b")[0]).convert("RGB")
    k = page.width / 283  # measured on a page 283 wide
    save(page.crop(tuple(round(v * k) for v in (186, 94, 228, 190))), "washington")
