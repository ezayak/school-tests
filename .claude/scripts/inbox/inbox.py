#!/usr/bin/env python3
"""School inbox: which teacher files are new, per subject, and what they are about.

The list of subjects is in subjects.json (add a subject there). A file counts as used when
its path is in done.txt (every file there when the tool started, plus what was built since).
A book ("books" of a subject) is never new: the report only names it, so its pages can be read when a lesson needs them.
A file moved to another folder (at the end of a term into "Term N/") is still used: a used file of the same
child with the same name counts (the downloader starts every name with the date). Its notes follow it.

  inbox.py                    report of the new files (Markdown), grouped by subject
  inbox.py --subject g4-math  only one subject
  inbox.py --json             the same as JSON (for Claude)
  inbox.py --telegram [--prep] send the short summary to Telegram when a subject is ready
                              (--prep: then prep every ready subject, OCR included)
  inbox.py done <file>...     mark files as used (after the lesson is built)
  inbox.py done --subject g4-math   mark every new file of a subject as used
  inbox.py reopen <file>...   put used (old) files back into the inbox for a new lesson; `done` takes them out again
  inbox.py reopen --undo <file>...  take them out without building
  sorter.py                   the sorting page: the parent's notes per file / page, printed in this report
  inbox.py prep <subject>     contact sheets, page text and video frames of its new files (see prep.py)
  inbox.py baseline           mark every file there is now as used (first run only)

Only the standard library and the poppler tools (pdfinfo, pdftotext) are used.
"""

import fnmatch
import json
import re
import subprocess
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG = json.loads((HERE / "subjects.json").read_text())
ROOT = Path(CONFIG["root"]).expanduser()
DONE_FILE = HERE / "done.txt"
CACHE_FILE = HERE / ".cache.json"  # page count / first text per file, by size+mtime; not in git
REPO = HERE.parents[2]
SKIP_NAMES = {".DS_Store", "desktop.ini"}

# Hints found in a file name or in the text of its first page.
HINTS = [
    (r"\bunit\s*(\d+)\W{0,3}week\s*(\d+)", "Unit {} Week {}"),
    (r"\btopic\s*(\d+)\W{0,3}lesson\s*(\d+)", "Topic {} Lesson {}"),
    (r"\bchapter\s*(\d+)\W{0,3}lesson\s*(\d+)", "Chapter {} Lesson {}"),
    (r"\bch\.?\s*(\d+)\W{0,3}l\.?\s*(\d+)", "Chapter {} Lesson {}"),
    (r"\bl(?:esson)?[ _-]*(\d{1,2})-(\d{1,2})\b", "Lesson {}-{}"),
    (r"\ble[cç]on\s*(\d+)", "Leçon {}"),
    (r"\bunit[ée]\s*(\d+)", "Unité {}"),
    (r"\bunit\s*(\d+)", "Unit {}"),
    (r"\bweek\s*(\d+)", "Week {}"),
    (r"\bterm\s*\(?(\d)\)?|\bT(\d)\b", "Term {}"),
]
KINDS = [
    (r"\blivre p\.|cahier d.exercices|^le[cç]on\b", "slides"),
    (r"model answer|mod[eè]le de r[eé]ponse|answer key|نموذج (حل|ا[جإ]ابة)|حل المراجعة", "key"),
    # before "memo" and "test": "Memo for MidTerm Exam", "Exercices d'application de mi-terme", "MidTerm.pdf" are revisions
    (r"revision|r[eé]vision|مراجعة|exercices d.applica|\bexam\b.*memo|memo.*\bexam|mid.?term|final.?term|\bmidt\b|\breview\b", "revision"),
    (r"memo", "key"),
    (r"devoir|\bhw\b|homework|واجب", "homework"),
    (r"extra.?practice|practice|تدريبات", "practice"),
    (r"quiz|test|exam|assessment|تقييم", "test"),
    (r"dictation|spelling|dict[ée]e", "dictation"),
    (r"booklet", "booklet"),
    (r"\bcw\b|classwork|travail de classe", "classwork"),
]


BIDI = re.compile(r"[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]")


def label(x):
    """A short name for the Telegram message: the first hint, else the file name, else the first words."""
    if x["hints"]:
        return x["hints"][0]
    name = BIDI.sub("", re.sub(r"^20\d{6}-", "", Path(x["file"]).stem)).strip(" _-")
    if not name.strip("_ ") and x.get("first_text"):
        name = x["first_text"]
    return name[:28] or "?"


def rel(p):
    return p.relative_to(ROOT).as_posix()


def load_done():
    """done.txt here plus the one on GitHub (origin/main): a job from the sorting page pushes from its own worktree,
    so this checkout may not have its done.txt yet."""
    text = DONE_FILE.read_text() if DONE_FILE.exists() else ""
    r = subprocess.run(["git", "show", "origin/main:" + DONE_FILE.relative_to(REPO).as_posix()], cwd=REPO, capture_output=True, text=True)
    if r.returncode == 0:
        text += "\n" + r.stdout
    return {l.strip() for l in text.splitlines() if l.strip() and not l.startswith("#")} | load_skipped()


def by_name(r):
    """The key that finds a moved file again: the child (first folder) and the file name."""
    parts = r.split("/")
    return parts[0], parts[-1]


def is_used(r, done, done_names):
    """In done.txt, or moved: a used file of the same child has the same name (done_names = {by_name(d) for d in done})."""
    return r in done or by_name(r) in done_names


def is_book(r, subject):
    """A file in the subject's "books" folders: a source to look up, never a new file."""
    return any(r.startswith(b + "/") for b in subject.get("books", []))


def books_of(subject):
    """The subject's books, for the report and the build jobs: a PDF or video, or a folder of page pictures as one book."""
    out = []
    for folder in subject.get("books", []):
        d = ROOT / folder
        files = [p for p in d.rglob("*") if p.is_file() and p.name not in SKIP_NAMES and not ignored(rel(p))]
        pages = {}
        for p in files:
            if p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"):
                pages[p.parent] = pages.get(p.parent, 0) + 1
            else:
                out.append({"path": rel(p)})
        out += [{"path": rel(k) + "/", "pages": n} for k, n in pages.items()]
    return sorted(out, key=lambda b: b["path"])


def book_lines(books):
    return [f"- `{b['path']}`" + (f" · {b['pages']} page pictures" if "pages" in b else "") for b in books]


def add_done(paths):
    """Mark files as used. A file with a 📌 page (keep for later, set on the sorting page) stays in the inbox."""
    paths = set(paths)
    done = load_done()
    notes = load_notes()
    kept = {p for p in paths if any(v.get("keep") for v in notes.get(p, {}).get("pages", {}).values())}
    for p in sorted(kept):
        print(f"kept in the inbox (📌 page): {p}")
    new = sorted(paths - done - kept)
    if new:
        with DONE_FILE.open("a") as f:
            f.write("".join(p + "\n" for p in new))
    set_reopened(paths - kept, False)
    return new


# Old (used) files put back into the inbox for a new lesson: the sorting page's «+ Add an old file» or `inbox.py reopen`.
# Kept here and not by deleting the line from done.txt, because done.txt is also read from origin/main.
REOPENED = Path("~/.local/share/school-inbox/reopened.json").expanduser()


def load_reopened():
    try:
        return set(json.loads(REOPENED.read_text()))
    except (OSError, ValueError):
        return set()


def set_reopened(paths, on=True):
    old = load_reopened()
    now = (old | set(paths)) if on else (old - set(paths))
    if now != old:
        REOPENED.parent.mkdir(parents=True, exist_ok=True)
        tmp = REOPENED.with_suffix(".tmp")
        tmp.write_text(json.dumps(sorted(now), ensure_ascii=False, indent=0))
        tmp.replace(REOPENED)


# Files marked «Skip: nothing to build» and removed with the sorting page's «Remove skipped files»: they count as used.
# Kept here and not in done.txt, because the sorting page runs in the main working copy (done.txt is in git).
SKIPPED = Path("~/.local/share/school-inbox/skipped.json").expanduser()


def load_skipped():
    try:
        return set(json.loads(SKIPPED.read_text()))
    except (OSError, ValueError):
        return set()


def add_skipped(paths):
    now = load_skipped() | set(paths)
    SKIPPED.parent.mkdir(parents=True, exist_ok=True)
    tmp = SKIPPED.with_suffix(".tmp")
    tmp.write_text(json.dumps(sorted(now), ensure_ascii=False, indent=0))
    tmp.replace(SKIPPED)
    set_reopened(paths, False)


def used_files(subject):
    """The used files of a subject that are still there (not put back already), newest first: what can be added again."""
    done = load_done()
    done_names = {by_name(d) for d in done}
    back = load_reopened()
    files = [rel(p) for p in files_of(subject)]
    name = lambda r: r.split("/")[-1]  # noqa: E731
    used = (r for r in files if (is_used(r, done, done_names) or is_book(r, subject)) and r not in back)
    return sorted(used, key=lambda r: (bool(re.match(r"20\d{6}-", name(r))), name(r)), reverse=True)  # dated first


def ignored(r):
    """Folders in "ignore", and working files that match "ignoreGlobs" (video frames, …)."""
    if any(r == i or r.startswith(i + "/") for i in CONFIG.get("ignore", [])):
        return True
    return any(fnmatch.fnmatch(r, g) for g in CONFIG.get("ignoreGlobs", []))


def files_of(subject):
    """Every file of a subject: its folders, plus the booklets whose name has one of its words."""
    out = []
    for folder in subject["folders"]:
        d = ROOT / folder
        if d.is_dir():
            out += [p for p in d.rglob("*") if p.is_file()]
    words = [w.lower() for w in subject.get("booklets", [])]
    if words:
        d = ROOT / subject["kid"] / "!booklets"
        if d.is_dir():
            for p in d.rglob("*"):
                if p.is_file() and any(re.search(r"\b" + re.escape(w) + r"\b", p.name.lower()) for w in words):
                    out.append(p)
    return [p for p in out if p.name not in SKIP_NAMES and not ignored(rel(p))]


def all_files():
    return [p for p in ROOT.rglob("*") if p.is_file() and p.name not in SKIP_NAMES and not ignored(rel(p))]


def run(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=30).stdout
    except Exception:
        return ""


def pdf_info(p, cache):
    st = p.stat()
    key = f"{rel(p)}|{st.st_size}|{int(st.st_mtime)}"
    if key in cache:
        return cache[key]
    m = re.search(r"^Pages:\s+(\d+)", run(["pdfinfo", str(p)]), re.M)
    text = run(["pdftotext", "-l", "2", "-layout", str(p), "-"])
    text = re.sub(r"[​‌‍﻿]", "", text)
    text = re.sub(r"\s+", " ", BIDI.sub("", unicodedata.normalize("NFKC", text))).strip()
    info = {"pages": int(m.group(1)) if m else None, "text": text[:600]}
    cache[key] = info
    return info


def hints(s):
    found = []
    for rx, fmt in HINTS:
        for m in re.finditer(rx, s, re.I):
            h = fmt.format(*[g for g in m.groups() if g is not None])
            if h not in found:
                found.append(h)
    return found


def kind(s, ext):
    for rx, k in KINDS:
        if re.search(rx, s, re.I):
            return k
    return {"mp4": "video", "mov": "video", "jpg": "photo", "jpeg": "photo", "png": "photo"}.get(ext, "sheet")


def describe(p, cache):
    ext = p.suffix.lower().lstrip(".")
    st = p.stat()
    m = re.match(r"(20\d{6})-", p.name)
    date = f"{m.group(1)[:4]}-{m.group(1)[4:6]}-{m.group(1)[6:]}" if m else time.strftime("%Y-%m-%d", time.localtime(st.st_mtime))
    item = {"file": rel(p), "date": date, "ext": ext, "size_kb": round(st.st_size / 1024)}
    name = BIDI.sub("", re.sub(r"^20\d{6}-", "", p.stem)).replace("_", " ")
    text = ""
    if ext == "pdf":
        info = pdf_info(p, cache)
        item["pages"] = info["pages"]
        item["text_layer"] = len(info["text"]) > 40
        text = info["text"]
        if text:
            item["first_text"] = text[:200]
    item["kind"] = kind(name, ext)
    if item["kind"] == "sheet" and text:
        item["kind"] = kind(text[:300], ext)
    item["hints"] = hints(name) + [h for h in hints(text[:600]) if h not in hints(name)][:3]
    return item


def scan(only=None):
    done = load_done()
    done_names = {by_name(d) for d in done}
    back = load_reopened()
    cache = json.loads(CACHE_FILE.read_text()) if CACHE_FILE.exists() else {}
    claimed = set()
    result = []
    for s in CONFIG["subjects"]:
        files = files_of(s)
        claimed |= {rel(p) for p in files}
        if only and s["id"] != only:
            continue
        fresh = [r for r in map(rel, files) if not is_used(r, done, done_names) and not is_book(r, s)]
        new = sorted((ROOT / r for r in {*fresh, *(back & set(map(rel, files)))}), key=lambda p: p.name)
        app = REPO / s["app"]
        result.append(
            {
                "id": s["id"],
                "kid": s["kid"],
                "name": s["name"],
                "app": s["app"],
                "app_exists": app.is_dir(),
                "log": (s["app"] + "/SOURCES.md") if (app / "SOURCES.md").exists() else None,
                "skill": s.get("skill"),
                "ocr": s.get("ocr"),
                "books": books_of(s),
                "new": [{**describe(p, cache), **({"reopened": True} if rel(p) in back else {})} for p in new],
            }
        )
    CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=0))
    # New files in folders no subject watches (Optima, Music, …): listed once, by folder.
    other = {}
    if not only:
        for p in all_files():
            r = rel(p)
            if r not in claimed and not is_used(r, done, done_names):
                folder = "/".join(r.split("/")[:2]) if "/" in r.split("/", 1)[-1] else r.split("/")[0]
                other.setdefault(folder, 0)
                other[folder] += 1
    return result, other


def ready(s):
    """A subject is ready when it has enough new files, or a file waiting too long. Old files added again don't count."""
    fresh = [x for x in s["new"] if not x.get("reopened")]
    n = len(fresh)
    if not n:
        return False
    oldest = min(x["date"] for x in fresh)
    age = (time.time() - time.mktime(time.strptime(oldest, "%Y-%m-%d"))) / 86400
    return n >= CONFIG["rules"]["minFiles"] or age >= CONFIG["rules"]["maxAgeDays"]


NOTES = Path("~/.local/share/school-inbox/notes.json").expanduser()  # written by the sorting page (sorter.py)


def load_notes():
    """The sorting notes by file path. A note whose file was moved (end of term) is given the new path,
    found by child and name; it is saved under the new path at the next save (sorter.py, build.py)."""
    try:
        notes = json.loads(NOTES.read_text())
    except (OSError, ValueError):
        return {}
    for n in notes.values():  # the page marks of before the chips This lesson / Later / Answers
        for v in n.get("pages", {}).values():
            s = v.pop("s", "")
            if s == "answers":
                v["answers"] = True
            elif s == "other":
                v["keep"] = True
    gone = [k for k in notes if not (ROOT / k).exists()]
    if gone:
        now = {}
        for p in all_files():
            now.setdefault(by_name(rel(p)), []).append(rel(p))
        for k in gone:
            there = now.get(by_name(k), [])
            if len(there) == 1 and there[0] not in notes:
                notes[there[0]] = notes.pop(k)
    return notes


def note_lines(n):
    """The parent's sorting notes of one file, as indented report lines."""
    out = []
    head = " · ".join(x for x in (n.get("target") and "→ " + n["target"], n.get("kind")) if x)
    if head or n.get("text"):
        out.append("  - parent: " + " · ".join(x for x in (head, n.get("text", "").replace("\n", " / ")) if x))
    for p, v in sorted(n.get("pages", {}).items(), key=lambda kv: int(kv[0])):
        bits = ["☑ this lesson" if v.get("pick") else "", "answers here" if v.get("answers") else ""]
        if v.get("keep"):
            bits.append("📌 keep for later" + (" → " + v["target"] if v.get("target") else ""))
        if v.get("text"):
            bits.append(v["text"].replace("\n", " / "))
        out.append(f"  - p. {p}: " + " · ".join(b for b in bits if b))
    return out


def report(result, other):
    notes = load_notes()
    out = [f"# School inbox · {time.strftime('%Y-%m-%d %H:%M')}", ""]
    waiting = [s for s in result if s["new"]]
    if not waiting:
        out.append("No new files.")
        if len(result) == 1 and result[0]["books"]:
            out += ["", "Books:", *book_lines(result[0]["books"])]
    for s in waiting:
        flag = " · **ready**" if ready(s) else ""
        out.append(f"## {s['kid']} · {s['name']} ({s['id']}) · {len(s['new'])} new{flag}")
        extra = []
        if s["skill"]:
            extra.append(f"skill `{s['skill']}`")
        # a revision (guessed or set by the parent) is built with the `revision` skill next to the subject's own
        if any("revision" in (x["kind"], notes.get(x["file"], {}).get("kind")) for x in s["new"]):
            extra.append("revision files: also skill `revision`")
        extra.append(f"log `{s['log']}`" if s["log"] else "no SOURCES.md")
        if not s["app_exists"]:
            extra.append(f"`{s['app']}` not built yet")
        out.append("· ".join(extra))
        out.append("")
        for x in s["new"]:
            bits = [x["date"], x["kind"]] + (["old file, added again"] if x.get("reopened") else [])
            if x.get("pages"):
                bits.append(f"{x['pages']} p.")
            if x["ext"] == "pdf":
                bits.append("text" if x.get("text_layer") else "scan")
            if x["hints"]:
                bits.append(", ".join(x["hints"]))
            out.append(f"- `{x['file']}` · " + " · ".join(bits))
            out += note_lines(notes.get(x["file"], {}))
        if s["books"]:
            out += ["", f"Books (not new files: open only the pages this lesson needs, `prep.py --ocr {s['ocr']} <page>`):"]
            out += book_lines(s["books"])
        out.append("")
    if other:
        out.append("## Not watched (no subject in subjects.json)")
        out += [f"- `{k}`: {v} new" for k, v in sorted(other.items())]
    return "\n".join(out)


def short(result):
    lines = []
    for s in result:
        if not ready(s):
            continue
        tags = []
        for x in s["new"]:
            t = f"{label(x)} ({x['kind']})"
            if t not in tags:
                tags.append(t)
        lines.append(f"📚 {s['kid']} · {s['name']}: {len(s['new'])} new → " + "; ".join(tags[:6]) + ("…" if len(tags) > 6 else ""))
    if lines:
        lines.append("")
        lines.append("Sort the pages: https://mollers-pi.cheetah-krait.ts.net (or at home: http://mollers-pi.local:8770)")
        lines.append("Then in Claude: «build inbox <subject>», e.g. «build inbox " + next(s["id"] for s in result if ready(s)) + "».")
    return "\n".join(lines)


def telegram(text, kid="Alex"):
    """Private message to the owner through a homework bot, Alex's by default (token and owner from school-hw)."""
    hw = Path.home() / "projects/school-hw"
    kid = kid if kid in ("Alex", "Lucas") else "Alex"
    token = run([str(hw / ".venv/bin/python"), "-c", "import keyring;print(keyring.get_password('telegram-homework','" + kid + "') or '')"]).strip()
    owner = json.loads((hw / "var/telegram/owner.json").read_text())
    if not token:
        sys.exit("No bot token in the keyring.")
    for chat in owner["ids"]:
        data = urllib.parse.urlencode({"chat_id": chat, "text": text, "disable_web_page_preview": "true"}).encode()
        urllib.request.urlopen(f"https://api.telegram.org/bot{token}/sendMessage", data, timeout=20).read()


def main(argv):
    only = None
    if "--subject" in argv:
        only = argv[argv.index("--subject") + 1]
    if argv[:1] == ["baseline"]:
        n = add_done(rel(p) for p in all_files())
        print(f"{len(n)} files marked as used.")
        return
    if argv[:1] == ["done"]:
        if only:
            result, _ = scan(only)
            paths = [x["file"] for s in result for x in s["new"]]
        else:
            paths = []
            for a in argv[1:]:
                p = Path(a).expanduser()
                paths.append(rel(p.resolve()) if p.is_absolute() or p.exists() else a)
        n = add_done(paths)
        print(f"{len(n)} files marked as used.")
        return
    if argv[:1] == ["reopen"]:
        undo = "--undo" in argv
        paths = [rel(Path(a).expanduser().resolve()) if Path(a).expanduser().exists() else a for a in argv[1:] if a != "--undo"]
        set_reopened(paths, not undo)
        print(f"{len(paths)} files {'taken out of' if undo else 'put back into'} the inbox.")
        return
    if argv[:1] == ["prep"]:
        import prep

        result, _ = scan(argv[1])
        for s in result:
            print(f"## {s['kid']} · {s['name']} ({s['id']}) · {len(s['new'])} new")
            for x in s["new"]:
                print(prep.line(x["file"], prep.prep(ROOT / x["file"], s.get("ocr"))))
        return
    result, other = scan(only)
    if "--json" in argv:
        notes = load_notes()
        for s in result:
            for x in s["new"]:
                if x["file"] in notes:
                    x["parent"] = notes[x["file"]]
        print(json.dumps({"subjects": [s for s in result if s["new"]], "other": other}, ensure_ascii=False, indent=1))
    elif "--telegram" in argv:
        text = short(result)
        if text:
            telegram(text)
            print(text)
        else:
            print("Nothing ready; no message sent.")
        if "--prep" in argv:  # contact sheets and OCR ready before the session starts
            import prep

            for s in result:
                if ready(s):
                    for x in s["new"]:
                        prep.prep(ROOT / x["file"], s.get("ocr"))
                    print(f"prepared {s['id']}")
    else:
        print(report(result, other))


if __name__ == "__main__":
    main(sys.argv[1:])
