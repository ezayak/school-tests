---
name: english-lesson
description: Build Grade 4 English lessons and stories for the school-tests study games from the term booklets (Classwork / Homework Booklet PDFs in ~/Documents/2026-2027/Alex/!booklets/) and other English sources. Use this whenever the user sends or mentions new English booklet pages, scans, a Wonders week ("Unit N Week M"), a reading text, poem or comprehension sheet for Alex, asks to add, update or check English lessons or stories, or asks what English pages are already built or still missing, even if they don't say "lesson".
---

# English lessons and stories (Grade 4)

The subject rules are in "Rules" below (moved from `CLAUDE.md`); the shared ones in `CLAUDE.md` ("Workflow", "Formatting" and "Offline cache") and the formats in `README.md` ("English lessons (Grade 4)", "English stories"). Read those sections first. This skill is the working procedure on top of them, plus the scripts and the lessons learned from building Term 2.

Alex is learning to read again: everything is read aloud, and every item needs a picture. The user (the parent) reads the code and reviews every stage, so work in small stages, show what was built, and wait for approval before committing.

## Rules

Folders: `grade-4/term-1/english/`, `grade-4/term-2/english/`, … One English page for all terms: `grade-4/term-1/english/index.html` (list in its `dictations.js`).
Engines: lessons `shared/computer-lesson.js` (`<body data-subject="English">`), stories `shared/story.js`, dictations `shared/spelling.js` (don't copy them; a lesson, a story or a dictation is only a data file).
Format in README: "English stories", "English lessons (Grade 4)", "English revision"; `term-1/english/unit1-week5.js` is the fullest example.
Step-by-step procedure, lessons learned and the check scripts (data check, play-through, screenshots, offline list): this skill in `.claude/skills/english-lesson/`.
Sources: the term booklets in `~/Documents/2026-2027/Alex/!booklets/` (Classwork and Homework Booklet), and `~/Documents/2026-2027/Alex/English/Term N/`
(shared reads, leveled readers, model answers, memos, dictations).
The Wonders book of Units 3–4: `~/Documents/2026-2027/Alex/English/books/Reading Writing Companion Grade 4 Units 3-4/`, one picture per page, the printed page number
in the name (`0020_page-14.png` = p. 14); not in the inbox. Look a page up when the parent names the book, or a sheet or a `TODO.md` task needs its text. Alex is learning to read again: everything is read aloud, a picture on every item.

Sources log (Term 2 on; Term 1 sources are in the `// Sources:` line at the top of each file):

- Each term folder has `SOURCES.md` (every source file page by page: what it was built into, `file · key`, or why it was skipped),
  `TODO.md` (tasks waiting for a text that is not scanned yet), `UNVERIFIED.md` (answers written without a school key).
- Before building: read `SOURCES.md` and compare it with the source folders; build only the pages that are not in it, and say which ones are already built.
- With every lesson or story: update its rows in the three files, in the same commit.

Sorting:

- Wonders pages say the week at the foot ("Grade 4 · Unit 2 · Week 5"), school sheets at the top ("Unit 2 week 5"). The booklets go week by week after a divider page
  (with "Talk About It" = the week's cover picture and Essential Question).
- A text (Genre Passages O1–O3, a homework comprehension text, a poem) = a story; its questions go in the story. Grammar, phonics, spelling, vocabulary pages = exercises of the week's lesson.
- Skipped: cover, dividers, fluency charts ("Words Read / Number of Errors"), a page printed in both booklets (build it once).
  A task about a text that is not in the booklet (writing frames, "Read this excerpt from …"): into `TODO.md` until the user sends the scan.
- Words missing or unreadable: never guess. List them and ask.
- Answers: from the school's model answers or memo when there are some. Without a key: give the likely answer, add a `// unverified` comment and a row in `UNVERIFIED.md`.

What to build:

- **Lesson** `unitN-weekM.js` + `.html` (`new.js --like` the newest week, see "4. Write the files"), pictures in `img/unitN-weekM/`.
  `key: "en4-uNwM"`, `unit: "Unit N · Week M"`, `hub`: the English page (`"../../term-1/english/index.html"` from a later term), `question` = the Essential Question.
  Learn: the week's story tiles, then decks (vocabulary words, the grammar rule boxes, the spelling list by pattern, figurative language), each card with `vis`, `src` or `emoji`.
  Play: games for the week's points (sort, match, mc). Exercises: every booklet task, one exercise each, `from: "Classwork p. 3"` (the PDF page number, printed at the bottom centre),
  `g` = the section ("🧩 Grammar · …", "🔊 Phonics · …", "🔤 Vocabulary", "🧱 Vocabulary strategy · …", "📖 Reading · …"); items in the booklet's order.
- **Story** `story-<name>.js` + `.html` (`new.js --like` the newest story, with `--set key=en4-<name>`: the key doesn't follow the file name), pictures in `img/<name>/` (`pdftoppm -r 200`, then PIL; ~700px, small pictures ~400px).
  Text exactly as printed, short pages, one `easy` sentence each, `gloss` for the hard words, the booklet's questions in order; `lesson: {path, label}`, and `hub` (as above) from a later term.
- **Dictation** (a school dictation sheet) `english-dictation-unitN-weekM.js` + `.html` (`new.js --like` the last one); format in README "English dictations", procedure and checks in the `english-dictation` skill.
  The sheet's words and sentences exactly as printed (a sheet with only sentences: the week's spelling words in them are the words); `mark` the sound or suffix on each word, `key` in each sentence; a picture (`pics` drawing) on every item; `date` in `dictations.js`.
- Item types: circle / choose / which sentence is right → `mc` (right one first; `keep` for a fixed list like the tense names); underline or circle words in a sentence → `tapw`;
  word sort, "write the words that contain …" → `sort`; match a word to its meaning → `match` or `mc`; complete a verb, fill a gap → `mc` with likely wrong forms;
  rewrite / combine / correct a sentence → `mc` (which is right) or `order` (build it from cards); question about a text, writing task → `open` with a model answer.

**Revision** (an exam memo, a mid-term / final revision): the `revision` skill (a memo is kind C). Model: `term-2/english/revision-2.js`, a Topic Quest
(`shared/topic-quest.js`): new tasks by topic, never the lessons' exercises again. Its card is a "Mid-term exam" / "Final exam" card in `games.js`, not an entry in `dictations.js`.

Then:

- Entry in `term-1/english/dictations.js` (`kind: "Lesson"` / `"Story"`, `term: N` for a later term, which shows a "Term N" tag; path from the term-1 folder: `"../../term-2/english/…"`).
- The new files and pictures in `also` of the Grade 4 English entry in `games.js`, plus its `countLabel` / `topics`; `VERSION` bump in `sw.js` last.
- Check with a script: every item has a picture, every `img` / `src` exists, every picture file is used and in `also`, every `path` and `hub` link opens.
- Check in the browser: the English page (the tag), each tab and section of the lesson, every story page, one exercise of each type, the back links.

## 1. Find what is new

- Read the term's `SOURCES.md`, `TODO.md` and `UNVERIFIED.md` (`grade-4/term-N/english/`). Term 1 sources are in the `// Sources:` line at the top of each file.
- List the source folders and compare. Build only pages that are not in `SOURCES.md`; tell the user which ones are already built.
- A scan for a `TODO.md` row: build that task, mark it built, remove the row.

## 2. Read the pages

Page numbers: the user's book pages ("the story on p. 174") are the numbers printed in the book, not PDF pages; find the offset by rendering a few pages and reading the printed number (it changes through the book), and log book pages by the printed number. Booklet pages are the PDF page (= the bottom-centre number). Huge scanned pages: render with `-scale-to 1100` instead of `-r`.

The booklet scans have no text layer (`pdftotext` returns only page numbers). Render and look at them:

```bash
pdftoppm -r 110 -f 15 -l 31 -png "<booklet>.pdf" <scratchpad>/cw/p   # then Read each PNG
```

110 dpi is readable and cheap; use `-r 300` only for cropping pictures. Page numbers are the PDF page = the number printed at the bottom centre. Read every page before planning: the week's pages run from its divider (or "Talk About It" page) to the next one.

Sort each page (the "Rules" above): texts → stories; grammar / phonics / spelling / vocabulary / strategy pages → exercises of the week's lesson; tense or word charts → lesson decks; skip covers, dividers, fluency charts, pages printed in both booklets. Note while reading:

- **The Essential Question** comes from the "Talk About It" page. The engine needs `question.q`. If there is no such page, write a stand-in, say so in the file header, and add rows in `TODO.md` and `UNVERIFIED.md`. Don't present it as the book's.
- **Excerpts printed on the page** ("Read this excerpt from …"): if the task only needs the printed lines, build it from them. A task that needs the whole text (writing frames, summaries) goes to `TODO.md`.
- **Sheets that quote a story differently** from the story itself: build the sheet as printed, and tell the user.
- **Teacher typos**: fix plain ones, list them in the file header and in the report. Header mistakes (a sheet saying the wrong week) go in `SOURCES.md`.
- **Two right answers** (smelt / smelled; two words with a silent letter): accept both. Use an mc option "Both are right." with an `x` that explains, or put both words in a `tapw` `ans`. Note it in `UNVERIFIED.md`.
- **Never guess** words that are missing or unreadable: list them and ask.

## 3. Pictures

Crop from a 300-dpi render with PIL (scale the 110-dpi coordinates by 300/110). Check a contact sheet for cut-off edges before saving. Save as JPEG: covers and text pictures ~700 px wide, small clip-art ~350–500 px. One folder per story (`img/<name>/`) and per lesson (`img/unitN-weekM/cover.jpg`). Pictures without a scan: `vis: SC(bg, items, cap)` scenes or `emoji` (1–2 emoji).

Scene notes: backgrounds are `sky night room grass stage school rain plain`. Bubble colours are `good bad plain light`, and `light` (white text) is only for dark backgrounds (`night`). Use `Kit.blocks` with `legend: false` when the clause legend would label the wrong things.

## 4. Write the files

Start from the scaffold with the newest finished week as the sibling (`grade-4/term-2/english/unit3-week5.html` and `story-food-thought.html` at the time of writing):
`node .claude/scripts/scaffold/new.js grade-4/term-2/english/unit3-week6.html --like grade-4/term-2/english/unit3-week5.html --title "…"` writes the page and a frame
(`key`, `n`, `imgDir`, the `EN_DATA` register line, `grade` / `book` / `hub` / `cover` kept); then `node .claude/scripts/scaffold/format.js grade-4/term-2/english/unit3-week6.html` (every item kind, its fields and a real example).
Add the sibling's helper functions you need at the top (`SC`, `cj`, small builders for repeated item pairs); open the sibling only for what the sheet doesn't show.

Header fields: `key: "en4-uNwM"`, `n` = previous lesson's `n` + 1, `unit`, `hub: "../../term-1/english/index.html"` (from a later term), `imgDir`, `cover: "cover"`, `question`. Stories: `lesson: {path, label}` and `hub`.

Things the engines do that are easy to trip over:

- **Exercise items are shuffled** unless the exercise has `keep: true`. Set it whenever items come in pairs (tap, then choose) or the booklet order matters.
- **mc options are shuffled**; the right one is first. `keep: [...]` on an item fixes a list like tense names.
- **Story questions are always shuffled** and don't support `keep`. Story `gloss` keys must be **single words** (the word under the finger is looked up).
- **`tapw`**: each `ans` key is one word, normalised (punctuation stripped, lower case). A word that appears twice in the text counts once and lights up everywhere. Pick keys that occur once, or reword the task (e.g. "tap the second part" for split compound words). In a sentence with other verbs (got, rang…), "underline the verb" works better as "name the tense" with the verb in `x`.
- **Open questions** (writing tasks, text-evidence questions) get a model answer, a picture, and a `// unverified` comment.
- Use **they/them** or names for people in texts and models; don't guess pronouns.

## 5. Check

Run these from the repo root (`S=.claude/skills/english-lesson/scripts`):

```bash
node $S/check.js grade-4/term-2/english unit3-week5.js   # pictures, files, tapw answers, story rules, unused pictures
$S/play.sh grade-4/term-2/english unit3-week5.html       # plays every game and exercise to its score screen
$S/shot.sh grade-4/term-2/english <out.png> unit3-week5.html ex 1 x-cspell   # screenshot; then Read the png
npx --no-install prettier --write <changed files>; node --check <each .js>
```

`play.sh` must print `N steps` for every tile and no `STUCK` or `ERRORS`. Open items count 0 steps; that's fine. If something is stuck, take a screenshot of that tile to see why: it may be the harness, which drives taps, mc, sort, match, order tiles and the Help button. Look at a few screenshots (the lesson home, a deck card, a long tap text, each story's first page) for cut text and unreadable bubbles. Headless Chromium has no voices, so the read-aloud is not tested; say so.

## 6. Logs, list, report

- `SOURCES.md`: every page row → `file · key` and **built** / skipped (why) / waiting. `TODO.md`: one row per missing thing, starting with "Booklet · page". `UNVERIFIED.md`: a row for every answer without a school key (and stand-ins).
- `grade-4/term-1/english/dictations.js`: a `kind: "Lesson"` entry and `kind: "Story"` entries, with `term: N` and paths `"../../term-N/english/…"`.
- A dictation sheet ("Dictation-UnitN-WeekM.pdf") is not a lesson: build it with the `english-dictation` skill.
- Report to the user: what was built (by booklet page), what was checked, and the decisions they should know about (stand-ins, excerpts, two-answer items, sheet quotes, typos), then wait for approval.
- Commit the stage when approved: content in one commit (no Co-Authored-By line; `git -c user.name=Olena -c user.email=ezayak@gmail.com commit` if no identity is set). Formatting-only changes go in their own commit.

## 7. Offline, at the end of a batch

Add every new file and picture to `also` (`python3 .claude/scripts/inbox/register.py add <hub> <files / picture folders>`) of the Grade 4 English entry in `games.js`, update `countLabel` and `topics`, then check:

```bash
python3 .claude/scripts/inbox/register.py check grade-4/term-2/english   # 0 missing, 0 not listed
```

Bump `VERSION` in `sw.js` and commit it together with that. Don't push unless the user asks.
