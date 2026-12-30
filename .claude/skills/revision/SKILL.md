---
name: revision
description: Build or update a revision (a page that goes over several lessons before an exam or at the end of a month, chapter or unit) for the school-tests study games, together with the subject's skill: a Quest (shared/quest.js) for Social Studies, Science, Math and Computer, a Topic Quest (shared/topic-quest.js) for English, French, Arabic and Religion, the SS Arabic revision engine (shared/ss-arabic-revision.js, the look of the Grade 4 Mid-term 1 SS Arabic revision) for SS Arabic. Sources are the school's revision sheets (مراجعة, «Revision MidT 1»), exam practice sheets (Exercices d'application de mi-terme / final, with the Modèle de réponse), exam memos («Memo for MidTerm / Final Term Exam»: the list of what the exam covers) and the book's chapter or unit review (Visual Review, Chapter Assessment, Unit Review). Use this whenever an inbox file's kind is `revision`, the parent marks a file «Revision / exam memo», or the user sends or mentions a revision sheet, an exam memo, a mid-term or final exam, a monthly revision, a chapter or unit review, or asks to add, update or check a revision, in any subject, even if they don't say "revision".
---

# Revisions (every subject)

A revision is built on the subject's own engine, with the subject's skill: this skill says **what kind of revision it is, where it goes and what it reuses**;
the subject's skill says how items are written for that engine (pictures, sound, translations, the checks). Load both. CLAUDE.md "Workflow" applies as for a lesson.

## 0. Which look

| Subjects                                                                        | A revision (kinds A, B, C) is                                                                                             | It looks like                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Social Studies** (English), **Science**, **Math**, **Computer** (both grades) | a **Quest**: `revision-N.js` with `window.QUEST` for `shared/quest.js` (format at the top of that file)                   | the Term 1 Quest pages (Climate Quest, Social Studies Quest): a start screen (lessons, Quick · Normal · All), mixed questions with a picture and A B C answers, matching rounds, score and review                                                                       |
| **English**, **French**, **Arabic**, **Religion** (both grades)                 | a **Topic Quest**: `revision-N.js` with `window.TOPIC_QUEST` for `shared/topic-quest.js` (format at the top of that file) | English `grade-4/term-2/english/revision-2.html` (Word Trail); Arabic `grade-3/term-2/arabic/revision-december-2.html` (Arabic Trail); Religion `grade-3/term-2/religion/revision-5.html`: a trail of topics, short tasks with stars, the game ticket, videos per topic |
| **SS Arabic** (الدراسات الاجتماعية)                                             | `revision-N.js` with `window.SSA_REV` for `shared/ss-arabic-revision.js` (the `ss-arabic-revision` skill)                 | `grade-4/term-1/social-studies-arabic/revision-1.html`: Arabic questions with the English line, word tools, the Arabic voice, Revision sheet sections + Mixed, Key terms (learn, which term, build), `arabic.css` + `arabic-revision.css`                               |

- Never build a Quest-subject revision on `computer-lesson.js` (Learn cards and exercise sections are the look of the lessons, not of the revisions), never a French / Arabic one as a Quest,
  and never a new English, French, Arabic or Religion revision on the lesson engines (`computer-lesson.js`, `french-lesson.js`, `arabic-lesson.js`): the older ones there stay as they are.
- **English: every task is new** (the parent's rule: a revision must not repeat the lesson pages). No `ref`, no Learn cards, no lesson stories. One topic per memo topic with about 4 tasks of 4–8 items,
  easy to exam level (find the clue, use it in a new situation, fix a mistake, build a sentence, own sentence), new example words where the topic allows, new texts with headings and a map for reading,
  and a mini exam (15 mixed items, no Help, `stamps: 2`). First list what the lessons already ask, then write something else. `games: { price: 2, secs: 120, bonus: 30 }`; the topic's existing videos in `videos`.
  The older `revision-1` pages (made with `ref`) stay as they are.
- The old pages in `grade-N/term-1/mid-term-1/` and `final-term-1/` are single HTML files, each with its own copy of the code on `quiz-common.js`: never copy one.
  The Quest look comes from `shared/quest.js` (the same markup as `final-term-1/social-studies-revision.html`); their questions and pictures may be reused (section 3).
- **Arabic, Religion, French** (every sheet, also a monthly one): `lang: "ar"` / `lang: "fr"`, `back: "All games"`, `games: { price: 2, secs: 120, bonus: 30 }`. Every exercise of the sheet in its order,
  a translation `[en, uk]` on every line, question and answer, every word in `gloss`. A text or poem = one card with Story and Words (`g`), one star for both; no 🔊 on single lines, one for the whole text.
  Dictation = two tasks with the same sentences: `letters` (words from letters) and `typing`; only the letters are checked (French: accents and ’ too).
  Models: Arabic `revision-december-2.js`; Religion `revision-5.js` (a topic per question of the sheet, the story part next to each question).
- **French**: no older Topic Quest to copy: take the Religion page and the format at the top of the engine ("A French revision").
  « Mets en ordre » → `build`; choose / entoure / oui-non / complete a verb → `mc`; « Relie » → `match` (French–French: `["", left, right]`; word–meaning: `["", fr, en, uk]`);
  find and correct → `fix`; by spelling → `letters` and `typing`; « C’est une phrase ? », un / une → `sort` or `mc`; a text → `text` lines. The engine's translations are EN and UA (no AR).
- SS Arabic: a data file for `shared/ss-arabic-revision.js` (moved out of the old Mid-term 1 page, checked in node to draw the same screens); format, sections and card in the `ss-arabic-revision` skill.
  CLAUDE.md "Arabic voice" applies (online voice, no referrer, full tashkeel).
- Kind D (a book review in the lessons list) stays a lesson-style page in every subject.

## 1. Which kind it is

Look at the file's `text.txt` / contact sheet first (CLAUDE.md "Workflow"), then pick one:

| Kind                  | How to tell                                                                                                                    | What the page is                                                                                                                                                                                            | Example                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **A. Revision sheet** | The teacher's exercises over several lessons: مراجعة, «Revision MidT 1», «مراجعة شهر أكتوبر». Often a separate key (حل, نموذج) | Every exercise of the sheet, **in its order**, as the engine's items. Nothing added except what the sheet needs to make sense (a story reminder)                                                            | `grade-3/term-2/religion/revision-5.js`, `grade-3/term-2/arabic/revision-december-2.js` |
| **B. Exam practice**  | « Exercices d'application de mi-terme / final », with a « Modèle de réponse »                                                  | Kind A for the sheet's tasks, **then** the main points of the lessons it covers (section 3)                                                                                                                 | `grade-3/term-1/french/revision-1.js` (old look: only for what goes in)                 |
| **C. Exam memo**      | A list of topics, pages and skills, few or no exercises: «Memo for MidTerm Exam», «Final exam memo»                            | One section per memo topic, in the memo's order; each section takes the lessons' exercises on that topic (reused), new exercises only for what no lesson covers. **English: all exercises new** (section 0) | `grade-4/term-2/english/revision-2.js`                                                  |
| **D. Book review**    | The book's own end pages: Visual Review, Chapter N Assessment, Unit Review, Math Probe                                         | A lesson-style page: a short Learn part (the review's key words and pictures), then the assessment's questions                                                                                              | `grade-4/social-studies/chapter-1/review.js`                                            |

A file can be two kinds (a memo with a few exercises: C, with those exercises first in their topic's section). A memo of a dictation («dictationmemo»)
is a word list, not a revision: the `english-dictation` skill.

## 2. Where it goes

- **The file**:
  - An exam revision (A, B, C): `revision-N.js` + `.html` in the folder of the exam's term, `grade-N/term-T/<subject>/`
    (T = the term of the job or of the sheet, «Term (2)» → `term-2`; `<subject>` = the last part of `subjects.json` `app`:
    `grade-4/social-studies` → `grade-4/term-2/social-studies/`). Its pictures in `img/revision-N/` there. A build job may change this folder and the app folder.
    When the subject's lessons are elsewhere, the page's lesson scripts are loaded by their relative path, and `hub` in the data points to the subject's hub
    (or to the home page `../../../index.html` when the subject has none).
  - A monthly sheet: `revision-<month>.js` in the subject's app folder, next to its lessons; D: `review.js` in the chapter / unit folder.
  - Never a new file in `mid-term-1/` or `final-term-1/`.
- **The page**: `node .claude/scripts/scaffold/new.js <new>.html --like <sibling>` with the sibling of the same engine:

  | Engine                                               | Sibling                                           |
  | ---------------------------------------------------- | ------------------------------------------------- |
  | `quest.js` (SS, Science, Math, Computer: A, B, C)    | `grade-3/term-2/social-studies/revision-1.html`   |
  | `topic-quest.js` (English: A, B, C)                  | `grade-4/term-2/english/revision-2.html`          |
  | `topic-quest.js` (Arabic, Religion, French: A, B, C) | `grade-3/term-2/religion/revision-5.html`         |
  | `computer-lesson.js` (any subject's D review)        | D: `grade-4/social-studies/chapter-1/review.html` |
  | `arabic-lesson.js` / `french-lesson.js` (D only)     | a lesson of the subject                           |

  Then fix the page's list of scripts: every lesson file it reuses, before the revision's own file, before the engine.
  A Topic Quest page loads no lesson files (its pictures come from the lessons by path).
  A Quest page loads `theme.css` + `quiz.css` + `arcade.css`, then `common.js`, `quiz-common.js`, its own `revision-N.js`, `arcade.js`, `quest.js`: no lesson files.
  **Every new Quest has the reward games** (the parent's rule): always `games: { every: 10, secs: 120, bonus: 30 },` in the data, before `mc`, with these numbers
  (a game after 10 correct answers, only with « All » questions). Leave them out only when the parent says so for that revision.

- **The card**:
  - Tied to an exam (mid-term or final: A, B, C): a card in `games.js` with `period: "Mid-term exam"` or `"Final exam"`, `grade`, `term`, `subject`
    (one card per subject and period): it shows under the "Revision T" button of the home page's side bar. The page's files go in the subject entry's `also`
    (`register.py add`), and the card says so in a comment, as the French and English revision cards do; a subject with no entry: in the card's own `also`.
  - Not tied to an exam (a monthly sheet, D): in the subject's own list (`lessons.js` / `dictations.js`) after the lessons it covers, `n: "Revision"` or `"Review"`
    (Religion: `nAr: "مُرَاجَعَةٌ"`), its `note` with the counts.
  - Then the subject entry's `countLabel` / `topics` (e.g. "18 lessons · 1 revision"), `register.py check`, the `SOURCES.md` row, `inbox.py done` (sheet **and** key), and the bump, all in the revision's commit.

## 3. Reuse, don't copy

A revision takes what the lessons already have (pictures, translations, sounds, whole exercises) instead of writing it again. **Not English**: its tasks are new (section 0), only videos and pictures are reused.

- **Quest** (`quest.js`): no `ref`. Each exercise of the sheet / topic becomes `mc` questions (one per item: choose, true or false, fill the gap with 3–4 answers)
  and `mt` matching rounds (4–5 pairs: words and meanings, person and what they did), each with `l` (the lesson number, for the lesson filter and `lessons`)
  and `x` (why, one sentence from the sheet, the key or the slides). Every question has a picture: `p` (a crop, or a lesson picture by path,
  `../../social-studies/chapter-1/img/lesson-3/explore.jpg`: a name with `/` or an extension is used as it is), `ps` (one picture per answer), `e` (emoji) or `svg` (a drawing).
  An item the Quest can't ask (type the word, put in order, label a map) becomes a choose question when that keeps its point (pick the right word / the right
  place), or is left out and named (section 4). Math: a word problem's schema is drawn into `svg`; ask the user before adding typed answers to the engine.
  Old Term 1 Quest pages of the same lessons: their questions and pictures may be taken over (copy the data, not the code).
- **Topic Quest in Arabic, Religion, French**: no `ref` and no `use`. The sheet's exercises are typed as items; translations are copied from the lessons' `gloss` / `dict` into `gloss`, story parts from the lesson files,
  pictures by path (`img: "../../term-1/french/img/lesson-2/parle-9.jpg"`), never new copies. Kind B or C: after the sheet's tasks, a few short tasks on the lessons it covers.
- **`computer-lesson.js`**: a lesson file that ends with `(window.EN_DATA = window.EN_DATA || {})[N] = window.LESSON;` can be reused:
  `ref("5:vfill", "exercises", g)` in the revision (helper at the top of `english/revision-1.js`) copies exercise `vfill` of lesson 5 into section `g`, with a new `k`.
  English lessons have that line. A Science / SS / Math / Computer lesson does not yet: add it to each lesson the revision reuses (one data line, no engine change),
  with the same global so `ref` stays the same. The lesson's helpers must be inside its `(function () { … })()`: two files with a top-level `const mc` break the page
  ("Identifier 'mc' has already been declared"). Pictures from other folders: `../lesson-1/r-west` (the `review.js` way).
- Never change an engine for a revision unless the user asks (CLAUDE.md: the engines are shared by many subjects).

## 4. Answers

- Kinds A and B: the key is usually a second file (حل المراجعة, نموذج إجابة, Modèle de réponse, «answer key»). Look for it in the subject's new files and in `done.txt` before writing answers.
  The key wins over what you think; a key that looks wrong: keep it and list it for the user.
- No key (C, D, a sheet without one): answers from the lessons; open answers marked unverified in the subject's `UNVERIFIED.md` where it has one
  (`grade-4/{math,science,social-studies,computer}`, `grade-4/term-2/english`), as `review.js` does.
- Questions the app can't ask (draw, a paragraph on a separate sheet, a project, a verse to write from memory that a lesson already teaches): left out,
  named in the file's header comment and in the message to the user.

## 5. Header comment and checks

- The header comment says: subject, grade, which revision (mid-term / final / month / chapter), the source files by name and date, the key, which lessons it reuses, and what was left out.
- Count the sheet's exercises and the page's: every one is there (or named as left out). Memo (C): every topic has a section.
  Quest: `games` is in the data and the page loads `arcade.css` and `arcade.js`; every lesson in `lessons` has questions, the card's `questions` is the "All · N" number of the start screen (mc + mt rounds).
- Topic Quest: `node .claude/skills/revision/scripts/check-topic.js <page.html>` says OK (gloss, translations, pictures, games).
- Open the page on the local server: no console errors (a reused lesson that doesn't load shows as an empty section), every section plays, the scores add up.
- Then the subject skill's own checks (pictures, sound, translations, the older lessons still play).
