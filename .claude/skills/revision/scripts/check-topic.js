// Data check for a Topic Quest revision (engine: shared/topic-quest.js) in English, Arabic, Religion or French.
// Usage (from the repo root): node .claude/skills/revision/scripts/check-topic.js grade-3/term-2/religion/revision-5.html
// Checks: every item type is known, mc / fix answers are unique, every img file exists, games and the arcade files are there;
// Arabic and French: every word has a gloss, every item, answer and text line its [en, uk] (never the two the wrong way round).
// Exits 1 if anything is wrong.
const fs = require("fs");
const path = require("path");
const page = process.argv[2];
if (!page || !fs.existsSync(page)) {
  console.error("usage: node check-topic.js <revision .html>");
  process.exit(2);
}
const dir = path.dirname(page);
const html = fs.readFileSync(page, "utf8");
const src = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
global.window = {};
for (const s of src.filter((s) => !/common\.js|shared\//.test(s)))
  eval(fs.readFileSync(path.join(dir, s), "utf8"));
const D = window.TOPIC_QUEST;
const FR = D.lang === "fr",
  TR = FR || D.lang === "ar";
const bad = [];
const TYPES =
  "mc fix build match find sort order write" +
  (TR ? " letters typing word" : "");

for (const f of ["topic-quest.js", "arcade.js"])
  if (!src.some((s) => s.endsWith(f))) bad.push("the page does not load " + f);
if (TR && !html.includes("arabic.css"))
  bad.push("the page does not load arabic.css (the word pop-up)");
if (!D.games) bad.push("no games (the reward games)");

// the words, as the engine looks them up
const bare = (t) =>
  FR ? t.toLowerCase().replace(/['‘]/g, "’") : t.replace(/[ً-ٰٟـ]/g, "");
const gloss = new Set(Object.keys(D.gloss || {}).map(bare));
const noGloss = new Set();
function words(t) {
  if (!TR || !t) return;
  for (const raw of t.split(/\s+/)) {
    const w = raw.replace(/^[«"“([_]+|[\]»"”)،,.؛;:؟?!…_]+$/g, "");
    if ((FR ? /\p{L}/u : /[ء-ي]/).test(w) && !gloss.has(bare(w)))
      noGloss.add(w);
  }
}
const CYR = /[а-яіїєґ]/i;
function pair(p, where) {
  if (!TR) return;
  if (!Array.isArray(p) || !p[0] || !p[1])
    return bad.push("no translation: " + where);
  if (CYR.test(p[0])) bad.push("Ukrainian in the place of English: " + where);
  if (/[a-z]{4}/i.test(p[1]) && !CYR.test(p[1]))
    bad.push("no Ukrainian: " + where);
}
function img(o, where) {
  if (o && o.img && /[/.]/.test(o.img) && !fs.existsSync(path.join(dir, o.img)))
    bad.push(`no picture file ${o.img}: ${where}`);
}
const seen = new Set();
function text(X, where) {
  if (!X || seen.has(X)) return;
  seen.add(X);
  if (TR) words(X.t);
  X.parts.forEach((b, i) => {
    img(b, `${where} part ${i + 1}`);
    if (TR)
      b.lines.forEach((l) => {
        words(l[0]);
        pair(l.slice(1), `${where} «${l[0]}»`);
      });
  });
}

let n = 0;
for (const T of D.topics)
  for (const K of T.tasks || []) {
    text(K.text, `${T.k}/${K.k} text`);
    if (K.g) (words(K.g.t), pair(K.g.tr, `${T.k}/${K.k} title`));
    K.items.forEach((q, i) => {
      n++;
      const at = `${T.k}/${K.k} item ${i + 1}`;
      if (!TYPES.split(" ").includes(q.type))
        return bad.push(`${at}: unknown type ${q.type}`);
      img(q, at);
      text(q.text, at + " text");
      if (q.o && new Set(q.o).size < q.o.length)
        bad.push(at + ": the same answer twice");
      if (!TR) return;
      if (["letters", "typing"].includes(q.type)) {
        words(q.a);
        return pair(q.tra, at + " tra");
      }
      pair(q.tr, at + " tr");
      [q.q, q.word, q.s && q.s.replace(/[[\]]/g, "")].forEach(words);
      // without ot the wrong answers may be spelling mistakes on purpose: only the right one
      []
        .concat(
          q.ot ? q.o : (q.o || []).slice(0, 1),
          q.more || [],
          q.a || [],
          q.yes || [],
        )
        .forEach(words);
      if (q.ot) q.ot.forEach((x, k) => pair(x, `${at} answer ${k + 1}`));
      if (q.type === "build") pair(q.tra, at + " tra");
      if (["mc", "word", "fix", "find", "sort", "order"].includes(q.type))
        pair(q.x, at + " x");
      if (q.type === "match")
        q.p.forEach((p) => {
          words(p[1]);
          p.length > 3 ? pair(p.slice(2), `${at} «${p[1]}»`) : words(p[2]);
        });
      if (q.w) q.w.forEach((x) => words(x[0]));
    });
  }
if (noGloss.size) bad.push("no gloss: " + [...noGloss].join(" · "));
console.log(`${page}: ${n} items · ${gloss.size} words in the gloss`);
console.log(bad.length ? bad.join("\n") : "OK");
process.exit(bad.length ? 1 : 0);
