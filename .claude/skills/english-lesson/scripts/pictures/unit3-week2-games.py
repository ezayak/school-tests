# Pictures for the Play games «I → am, You → are», «I → was, You → were», «I play, He plays», «Time words» and «Which tense is it?» of English Unit 3 Week 2.
# Run from the repo root: python3 -I .claude/skills/english-lesson/scripts/pictures/unit3-week2-games.py
# Writes grade-4/term-2/english/img/unit3-week2/ (720×440, white background):
#   b-*.jpg  who we talk about: the boy on the left speaks, a red ring (and arrow) shows who the sentence is about
#   t-*.jpg  when: the line yesterday · now · tomorrow; a dot = simple, a long arrow = progressive
#   y-*.jpg  the same with «yesterday» (the calendar page before today) in the corner; y-all.jpg the pairs with was / were,
#            s-all.jpg with play / plays
#   b-all.jpg all the pairs: I → am, You → are, He She It → is, We → are, They → are
#   w-*.jpg  time words: calendar pages (yesterday, today, tomorrow, every day) and a clock (now); the red part = the word
#   t-*-hi.jpg, *-all-hi.jpg the same picture, pale but for the red part (shared/word-learn.js fades it in and out); t-line.jpg the empty line
import math
from PIL import Image, ImageDraw, ImageFont

OUT = "grade-4/term-2/english/img/unit3-week2/"
W, H = 720, 440
RED, INK, GREY = "#E53B34", "#1B2440", "#9AA0AD"
EMO = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf", 109)
TXT = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 30)


def emoji(im, e, x, y, size):
    """The emoji with its centre at (x, y)."""
    t = Image.new("RGBA", (180, 180), (0, 0, 0, 0))
    ImageDraw.Draw(t).text((20, 20), e, font=EMO, embedded_color=True)
    t = t.crop(t.getbbox())
    s = size / max(t.size)
    t = t.resize((round(t.width * s), round(t.height * s)), Image.LANCZOS)
    im.alpha_composite(t, (round(x - t.width / 2), round(y - t.height / 2)))


def arrow(d, x1, y1, x2, y2, w=12, L=34):
    a = math.atan2(y2 - y1, x2 - x1)
    d.line(
        [x1, y1, x2 - L * 0.7 * math.cos(a), y2 - L * 0.7 * math.sin(a)],
        fill=RED,
        width=w,
    )
    d.polygon(
        [(x2, y2)]
        + [(x2 - L * math.cos(a + s), y2 - L * math.sin(a + s)) for s in (0.5, -0.5)],
        fill=RED,
    )


def save(name, back, front, his=(False, True)):
    """back = the rest of the picture, front = what stays strong in the -hi copy."""
    for hi in his:
        im = Image.new("RGBA", (W, H), "white")
        back(im)
        if hi:
            im.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, 205)))
        front(im)
        im.convert("RGB").save(f"{OUT}{name}{'-hi' if hi else ''}.jpg", quality=88)


BOY, FRIEND, MAN, WOMAN, DOG = "👦", "🧒", "👨", "👩", "🐶"


def page(d, x, y, w, head):
    """A calendar page with its centre at (x, y)."""
    r, b = w / 11, max(3, round(w / 30))
    d.rounded_rectangle([x - w / 2, y - w / 2, x + w / 2, y + w / 2], r, "white", INK, b)
    d.rounded_rectangle([x - w / 2, y - w / 2, x + w / 2, y - w / 4], r, head, INK, b)


def yesterday(im, x=520):
    """At the bottom: today's page (the sun), an arrow back to the page before it (at x), ringed."""
    d = ImageDraw.Draw(im)
    page(d, x, 392, 56, "#D5D9E2")
    page(d, x + 140, 392, 56, INK)
    emoji(im, "☀️", x + 140, 399, 30)
    d.rounded_rectangle([x - 38, 354, x + 38, 430], 16, outline=RED, width=6)
    arrow(d, x + 106, 392, x + 46, 392, 8, 24)


def who(name, people, ring, arr=None):
    """people: [(emoji, x, y, size, in the ring?)]; ring: the box of the red ring."""

    def back(im):
        emoji(im, "💬", 225, 95, 90)
        for e, x, y, s, r in people:
            if not r:
                emoji(im, e, x, y, s)

    def front(im):
        d = ImageDraw.Draw(im)
        for e, x, y, s, r in people:
            if r:
                emoji(im, e, x, y, s)
        d.ellipse(ring, outline=RED, width=11)
        if arr:
            arrow(d, *arr)

    save("b-" + name, back, front, (False,))

    def past(im):
        front(im)
        yesterday(im, 280 if name == "you" else 520)  # not under the ring of "you"

    save("y-" + name, back, past, (False,))


me, friend = (BOY, 130, 255, 160), (FRIEND, 330, 265, 150)
who("i", [me + (True,)], (20, 145, 240, 365))
who("you", [me + (False,), (FRIEND, 540, 255, 170, True)], (425, 140, 655, 370), (235, 255, 410, 255))
for n, e in (("he", MAN), ("she", WOMAN), ("it", DOG)):
    who(
        n,
        [me + (False,), friend + (False,), (e, 590, 150, 150, True)],
        (485, 45, 695, 255),
        (230, 185, 470, 150),
    )
who("we", [me + (True,), friend + (True,)], (15, 130, 445, 390))
who(
    "they",
    [me + (False,), (MAN, 480, 225, 140, True), (WOMAN, 615, 225, 140, True)],
    (385, 105, 712, 345),
    (230, 225, 372, 225),
)

BIG = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 50)
PAIRS = (("I", "am"), ("You", "are"), ("He, She, It", "is"), ("We", "are"), ("They", "are"))


def table(name, pairs, left=0):
    """pairs: (who, the dark part, the red part); left: how far to move it all to the left."""

    def back(im):
        d = ImageDraw.Draw(im)
        for i, (w, dark, _) in enumerate(pairs):
            y = 48 + i * 86
            d.text((400 - left, y), w, font=BIG, fill=INK, anchor="rm")
            d.line([430 - left, y, 492 - left, y], fill=GREY, width=8)
            d.polygon([(512 - left, y), (486 - left, y - 15), (486 - left, y + 15)], fill=GREY)
            d.text((545 - left, y), dark, font=BIG, fill=INK, anchor="lm")
            if i:
                d.line([40, y - 43, 680, y - 43], fill="#E3E6EC", width=3)

    def front(im):
        d = ImageDraw.Draw(im)
        for i, (_, dark, v) in enumerate(pairs):
            x = 545 - left + d.textlength(dark, font=BIG)
            d.text((x, 48 + i * 86), v, font=BIG, fill=RED, anchor="lm")

    save(name, back, front)


table("b-all", [(w, "", v) for w, v in PAIRS])
table("y-all", [(w, "", "were" if v == "are" else "was") for w, v in PAIRS])
table("s-all", [(w, "play", "s" if v == "is" else "") for w, v in PAIRS], 45)

COL = {"past": 130, "present": 360, "future": 590}
ROW = {"simple": 190, "progressive": 320}


def line(im):
    d = ImageDraw.Draw(im)
    for x, t in ((130, "yesterday"), (360, "now"), (590, "tomorrow")):
        d.text((x, 45), t, font=TXT, fill=INK, anchor="mm")
    for x in (245, 475):
        for y in range(25, 380, 22):
            d.line([x, y, x, y + 11], fill=GREY, width=3)
    d.line([25, 400, 680, 400], fill=INK, width=6)
    d.polygon([(700, 400), (672, 385), (672, 415)], fill=INK)


base = Image.new("RGBA", (W, H), "white")
line(base)
base.convert("RGB").save(OUT + "t-line.jpg", quality=88)
for time, x in COL.items():
    for kind in ROW:

        def back(im):
            line(im)

        def front(im, x=x, kind=kind):
            d = ImageDraw.Draw(im)
            emoji(im, "🚶", x, 150, 130)
            if kind == "simple":
                d.ellipse([x - 24, 271, x + 24, 319], fill=RED)
            else:
                arrow(d, x - 90, 295, x + 95, 295, 16, 44)

        save(f"t-{time}-{kind}", back, front)


# the time words: calendar pages in a row; today has the sun and a dark head, the red ring and arrow show the word's day
def days(name, ring):
    def front(im):
        d = ImageDraw.Draw(im)
        for i, x in enumerate((130, 360, 590)):
            page(d, x, 270, 150, INK if i == 1 else "#D5D9E2")
        emoji(im, "☀️", 360, 288, 80)
        x = (130, 360, 590)[ring]
        d.ellipse([x - 122, 148, x + 122, 392], outline=RED, width=11)
        if ring != 1:
            s = ring - 1
            arrow(d, 360, 95, 360 + s * 190, 95, 14, 40)

    save("w-" + name, lambda im: None, front, (False,))


for i, n in enumerate(("yesterday", "today", "tomorrow")):
    days(n, i)


def every(im):
    d = ImageDraw.Draw(im)
    for i in range(7):
        x = 66 + i * 98
        page(d, x, 220, 84, "#D5D9E2")
        d.line([x - 20, 234, x - 5, 250, x + 22, 214], fill=RED, width=10, joint="curve")


def now(im):
    d = ImageDraw.Draw(im)
    emoji(im, "🚶", 190, 225, 230)
    d.ellipse([350, 75, 640, 365], fill="white", outline=INK, width=10)
    for k in range(12):
        a = k * math.pi / 6
        c, s = math.cos(a), math.sin(a)
        d.line([495 + 112 * c, 220 + 112 * s, 495 + 128 * c, 220 + 128 * s], fill=INK, width=6)
    arrow(d, 495, 220, 495, 112, 12, 34)
    arrow(d, 495, 220, 575, 220, 12, 34)
    d.ellipse([482, 207, 508, 233], fill=RED)


save("w-every-day", lambda im: None, every, (False,))
save("w-now", lambda im: None, now, (False,))
