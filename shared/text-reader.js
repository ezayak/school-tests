// The text reader: a text shown whole, syllable by syllable, word by word or sentence by sentence
// (the syllable / word / sentence in colour; ← → or a tap by hand; 🔊 reads each one aloud; a tap on a word starts there).
// ▶ Старт / ⏸ Пауза / ⏹ Стоп run a stopwatch (every mode) while the child moves the colour; with ⏩ Само on, ▶ also moves it
// by itself at the 🐢 … 🐇 speed. A long text is shown a page at a time.
// Languages (o.lang): Ukrainian "uk" (the default), English "en", Arabic "ar" (right to left, syllables only with tashkeel);
// the buttons in Ukrainian (o.ui "uk", the default) or English ("en").
// Used by shared/ukr-lesson.js (📖 Текст) and my-texts/ (My texts). A page loads shared/common.js, this file
// (an English text also shared/hyph-en.js before it), then its engine; styles: text-reader.css
// (after lesson.css and math-uk.css: .card, .hud, .fb, .mu-pic).
// TextReader.open(o) draws the reader; TextReader.syllables / tokens / paginate are the pure parts (for checks in node).
(function () {
  "use strict";
  const { esc } = Kit;
  const top0 = () => window.scrollTo({ top: 0 });

  // A text: {t, author, kind, ic, task, img, poem, paras}; a text without a picture shows its emoji (ic) big instead. A poem's paras are stanzas (arrays of lines), prose paras are strings.
  // Tokens: every piece between spaces; a token with a letter or a digit is a word (a stop of «По словах»).
  // A sentence ends after a token ending in . ! ? … (؟ in English and Arabic; quotes and brackets after it count too).
  const MODE_KEYS = ["all", "syl", "word", "sent"];
  // the words on the buttons
  const UI = {
    uk: {
      modes: [
        "📄 Увесь текст",
        "🧩 По складах",
        "👆 По словах",
        "📏 По реченнях",
      ],
      how: "Як читати",
      prevPg: "Попередня сторінка",
      nextPg: "Наступна сторінка",
      stop: "Стоп",
      self: "⏩ Само",
      speed: "Швидкість",
      slow: "Повільніше",
      fast: "Швидше",
      loud: "🔊 Вголос",
      back: "Назад",
      fwd: "Далі",
      start: "▶ Старт",
      pause: "⏸ Пауза",
      page: (a, b) => `Сторінка ${a} з ${b}`,
      time: "⏱ Час читання",
      spd: "⚡ Швидкість читання",
      spdPage: (n) => `Стор. ${n}`,
      spdText: "Текст",
      wpm: (n) => `${n} слів/хв`,
      wpmLong: "слів за хвилину",
    },
    en: {
      modes: [
        "📄 Whole text",
        "🧩 By syllables",
        "👆 By words",
        "📏 By sentences",
      ],
      how: "How to read",
      prevPg: "Previous page",
      nextPg: "Next page",
      stop: "Stop",
      self: "⏩ By itself",
      speed: "Speed",
      slow: "Slower",
      fast: "Faster",
      loud: "🔊 Aloud",
      back: "Back",
      fwd: "Next",
      start: "▶ Start",
      pause: "⏸ Pause",
      page: (a, b) => `Page ${a} of ${b}`,
      time: "⏱ Reading time",
      spd: "⚡ Reading speed",
      spdPage: (n) => `Page ${n}`,
      spdText: "Text",
      wpm: (n) => `${n} words/min`,
      wpmLong: "words a minute",
    },
  };
  // the end of a sentence (a token ending so), and where a long paragraph may be cut (before the next sentence's start)
  const LANG = {
    uk: { end: /[.!?…][»")]*$/, next: /(?<=[.!?…][»")]*)\s+(?=[—«\p{Lu}])/u },
    en: {
      end: /[.!?…][»")”’']*$/,
      next: /(?<=[.!?…][»")”’']*)\s+(?=[—«"“‘'(\p{Lu}\d])/u,
    },
    ar: { end: /[.!?…؟][»")”]*$/, next: /(?<=[.!?…؟][»")”]*)\s+(?=\S)/u },
  };
  // one word on the screen for so long at each speed (ms); a sentence: its words × this × 0.8; a syllable: × 0.6
  const SPEED = [2600, 1900, 1400, 1000, 700];
  // A long text is shown a page at a time, so that one page fits a landscape tablet with the buttons under it.
  // x.pages: [[paras of page 1], …] sets the pages by hand; otherwise they are made here: a poem gets whole stanzas,
  // up to PAGE.lines lines a page; prose gets whole paragraphs, up to PAGE.chars letters a page, and a paragraph longer
  // than that is cut at the end of a sentence (the piece after the cut has no indent: {t, cont: true}).
  // a poem with a line over 34 letters is shown in one column, so a page holds fewer lines
  const PAGE = { lines: 16, wideLines: 12, chars: 480 };
  const isWide = (x) =>
    x.poem && (x.pages || [x.paras]).flat(2).some((l) => l.length > 34);
  function paginate(x, lang = "uk") {
    if (x.pages) return x.pages;
    const size = (q) => (x.poem ? q.length : (q.t || q).length);
    let paras = x.paras;
    if (!x.poem)
      paras = paras.flatMap((q) => {
        if (q.length <= PAGE.chars) return [q];
        const out = [""];
        q.split(LANG[lang].next).forEach((sn) => {
          const last = out.length - 1;
          if (out[last] && out[last].length + sn.length > PAGE.chars)
            out.push(sn);
          else out[last] = out[last] ? out[last] + " " + sn : sn;
        });
        return out.map((t, i) => (i ? { t, cont: true } : t));
      });
    const max = x.poem ? (isWide(x) ? PAGE.wideLines : PAGE.lines) : PAGE.chars;
    // a block of lines longer than a page (a poem printed without gaps) is cut into pages of max lines
    if (x.poem)
      paras = paras.flatMap((q) =>
        q.length <= max
          ? [q]
          : Array.from({ length: Math.ceil(q.length / max) }, (_, i) =>
              q.slice(i * max, (i + 1) * max),
            ),
      );
    const pages = [[]];
    let n = 0;
    paras.forEach((q) => {
      if (n && n + size(q) > max) {
        pages.push([]);
        n = 0;
      }
      pages[pages.length - 1].push(q);
      n += size(q);
    });
    return pages;
  }
  // «По складах»: a word → its syllables (the texts don't mark them). One vowel in each; one consonant between vowels
  // starts the next syllable (ма-ма), of two or more only the last one does (Бог-дан, доб-ре, сон-це), but after й
  // all of them (знай-шла); ь and ' stay with the consonant before them (пі-р'я, день-ки), дж / дз are one sound (хо-джу);
  // a prefix before a consonant keeps its own syllable (без-при-туль-но-го, роз-по-ві-да-ла, під-зем-ний);
  // a hyphen cuts too (дзінь-дзі-лінь), but not next to a part with no vowel (з-під). A word with no vowel (з, в)
  // is one piece. Checked against the hand-marked «Складова ракета» texts: the same in 237 of 245 words
  // (the rest: the book itself is not consistent).
  const VOWELS = "аеєиіїоуюя";
  const PREFIX =
    /^(без|роз|від|під|над|об|перед|понад|через|між)(?=[бвгґджзклмнпрстфхцчшщ])/;
  function sylUk(w) {
    const chars = [...w];
    // where a prefix ends (the index of the letter after it), or -1
    const f = chars.findIndex((ch) => /\p{L}/u.test(ch));
    const m =
      f < 0 ? null : chars.slice(f).join("").toLowerCase().match(PREFIX);
    const pre = m ? f + m[1].length : -1;
    const segs = [[]]; // the letters between hyphens: {i (index in chars), c (the letters of one sound, small)}
    chars.forEach((ch, i) => {
      const c = ch.toLowerCase();
      const seg = segs[segs.length - 1];
      const last = seg[seg.length - 1];
      if (!/[\p{L}'’ʼ]/u.test(ch)) {
        if (seg.length) segs.push([]);
      } else if (
        last &&
        ((/[ь'’ʼ]/.test(c) && !VOWELS.includes(last.c[0])) ||
          (/[жз]/.test(c) && last.c === "д" && i !== pre))
      )
        last.c += c;
      else seg.push({ i, c });
    });
    const cuts = [];
    const has = (u) => u.some((x) => VOWELS.includes(x.c)); // «з-під», «Р-р-рип»: no cut at the hyphen
    segs.forEach((u, n) => {
      if (n && has(u) && has(segs[n - 1])) cuts.push(u[0].i);
      const pe = n ? -1 : u.findIndex((x) => x.i === pre);
      const v = u
        .map((x, k) => (VOWELS.includes(x.c) ? k : -1))
        .filter((k) => k >= 0);
      for (let k = 1; k < v.length; k++) {
        const a = v[k - 1];
        const b = v[k];
        const at =
          pe > a && pe < b
            ? pe
            : b - a < 3
              ? a + 1
              : u[a + 1].c === "й"
                ? a + 2
                : b - 1;
        cuts.push(u[Math.min(at, b)].i);
      }
    });
    if (!cuts.length || !segs[0].length) return [w];
    return [0, ...cuts].map((c, k) =>
      chars.slice(k ? c : 0, cuts[k] ?? chars.length).join(""),
    );
  }
  /* English: the breaks of the hyphenation patterns (shared/hyph-en.js, F. M. Liang), then within each piece the
     phonics rule: one consonant (or ch sh th ph wh) between two vowels starts the next syllable (a-bout, ba-na-na).
     A final e after a consonant is silent (make, bounce; not in "the"), and so is the e of -ed (not after t, d) and of -es
     (not after s, x, z, c, g, ch, sh); y is a vowel except at the start of a word; the u after q is not. */
  let HYPH = null; // pattern (letters) → its numbers by position
  function hyphPieces(w) {
    if (!HYPH) {
      HYPH = new Map();
      String(window.HYPH_EN || "")
        .split(" ")
        .filter(Boolean)
        .forEach((p) => {
          const v = [];
          let i = 0;
          for (const ch of p) {
            if (ch >= "0" && ch <= "9") v[i] = +ch;
            else i++;
          }
          HYPH.set(p.replace(/\d/g, ""), v);
        });
    }
    const s = "." + w + ".";
    const v = new Array(s.length + 1).fill(0);
    for (let i = 0; i < s.length; i++)
      for (let j = i + 1; j <= s.length; j++) {
        const p = HYPH.get(s.slice(i, j));
        if (p)
          p.forEach((x, k) => {
            if (x > v[i + k]) v[i + k] = x;
          });
      }
    // a break after letter i when its number is odd: not after the first letter's left, not before the last two letters
    const cuts = [];
    for (let i = 1; i < w.length - 1; i++) if (v[i + 1] % 2) cuts.push(i);
    return cuts;
  }
  function sylEnWord(w) {
    const n = w.length;
    const vow = [...w].map((c, i) =>
      /[aeiou]/.test(c) ? !(c === "u" && w[i - 1] === "q") : c === "y" && i > 0,
    );
    // silent endings
    const others = (to) => vow.slice(0, to).some(Boolean);
    if (/[^aeiouy]e$/.test(w) && !/[^aeiouy]le$/.test(w) && others(n - 2))
      vow[n - 1] = false;
    if (/[^aeiouytd]ed$/.test(w) && others(n - 2)) vow[n - 2] = false;
    if (/[^aeiouysxzcgh]es$/.test(w) && !/[cs]hes$/.test(w) && others(n - 2))
      vow[n - 2] = false;
    const cuts = new Set(hyphPieces(w));
    const bounds = [0, ...[...cuts].sort((a, b) => a - b), n];
    for (let k = 1; k < bounds.length; k++) {
      // a piece inside the word ending in consonant + e: that e is silent too (some·one, im·me·di·ate·ly, care·ful)
      const [p0, p1] = [bounds[k - 1], bounds[k]];
      if (
        p1 < n &&
        w[p1 - 1] === "e" &&
        !vow[p1 - 2] &&
        vow.slice(p0, p1 - 2).some(Boolean)
      )
        vow[p1 - 1] = false;
      // the vowel groups of the piece: [first, last]
      const g = [];
      for (let i = bounds[k - 1]; i < bounds[k]; i++)
        if (vow[i]) {
          if (g.length && g[g.length - 1][1] === i - 1) g[g.length - 1][1] = i;
          else g.push([i, i]);
        }
      for (let m = 1; m < g.length; m++) {
        const a = g[m - 1][1];
        const b = g[m][0];
        const mid = w.slice(a + 1, b);
        if (mid.length === 1 && mid !== "x") cuts.add(a + 1);
        else if (/^(ch|sh|th|ph|wh)$/.test(mid)) cuts.add(a + 1);
      }
    }
    // every syllable has a vowel (a letter of aeiouy): a piece without one joins the next (the last one: the one before)
    const at = [...cuts].sort((a, b) => a - b);
    const has = (a, b) => /[aeiouy]/.test(w.slice(a, b));
    const keep = at.filter(
      (c, k) => has(k ? at[k - 1] : 0, c) && has(c, at[k + 1] ?? n),
    );
    return [0, ...keep].map((c, k) => w.slice(c, keep[k] ?? n));
  }
  function sylEn(w) {
    // the letters of the word (the marks and quotes around it stay with its first and last syllable); a hyphen cuts too
    const m = w.match(/^([^a-z]*)([a-z]+(?:-[a-z]+)*)([^a-z]*)$/i);
    if (!m || !window.HYPH_EN) return [w];
    const parts = m[2].split("-").flatMap((p, k, all) => {
      const sy = p.length < 4 ? [p] : sylEnWord(p.toLowerCase());
      // back to the word's own capitals
      let i = 0;
      const out = sy.map((x) => p.slice(i, (i += x.length)));
      if (k < all.length - 1) out[out.length - 1] += "-";
      return out;
    });
    parts[0] = m[1] + parts[0];
    parts[parts.length - 1] += m[3];
    return parts;
  }
  /* Arabic, read from the tashkeel: a letter with a short vowel or tanween (ـَ ـُ ـِ ـً ـٌ ـٍ) starts a syllable; a letter with
     sukun, shadda or no mark (a long vowel ا و ي, ال) stays with the syllable before it (كِ-تَا-بٌ, مَدْ-رَ-سَةٌ, الْ-قَ-مَرُ,
     الشَّمْ-سُ), and so does the sun letter after ال (وَالصَّ-بَّا-رُ). A shadda letter with its vowel starts a syllable (مُ-عَ-لِّ-مٌ). A word with no tashkeel stays whole. */
  const AR_LETTER = /[\u0621-\u064A]/;
  const AR_VOWEL = /[\u064B-\u0650]/;
  const AR_MARK = /[\u064B-\u065F\u0670]/;
  function sylAr(w) {
    const units = []; // a letter (or any other sign) with the marks after it
    for (const ch of w)
      if (AR_MARK.test(ch) && units.length) units[units.length - 1] += ch;
      else units.push(ch);
    if (!units.some((u) => /[\u064B-\u0652]/.test(u))) return [w];
    const out = [];
    units.forEach((u, k) => {
      const last = out[out.length - 1];
      // the sun letter after ال (an ل with no mark) stays with it: وَالصَّ·بَّا·رُ, like الشَّمْ·سُ
      const sun = u.includes("\u0651") && units[k - 1] === "\u0644";
      if (
        last != null &&
        AR_LETTER.test(u[0]) &&
        AR_VOWEL.test(u) &&
        !sun &&
        /[\u064B-\u0652]/.test(last)
      )
        out.push(u);
      else if (last == null) out.push(u);
      else out[out.length - 1] += u;
    });
    return out;
  }
  // a text with tashkeel: most of its Arabic letters have a mark after them
  const arMarked = (text) => {
    const letters = (text.match(/[\u0621-\u064A]/g) || []).length;
    const marks = (text.match(/[\u064B-\u0652]/g) || []).length;
    return letters > 0 && marks / letters > 0.3;
  };
  const syllables = (w, lang = "uk") =>
    lang === "en" ? sylEn(w) : lang === "ar" ? sylAr(w) : sylUk(w);
  // each token knows its sentence (s) and page (p); a paragraph is {lines: [[token indexes]], cont}
  function tokens(x, lang = "uk") {
    const out = [];
    let s = 0;
    let line = 0; // lines of a poem so far: an acrostic (x.acro) marks the first letter of the first x.acro lines (true: all)
    const pages = paginate(x, lang).map((paras, p) =>
      paras.map((q) => ({
        cont: !!q.cont,
        lines: (x.poem ? q : [q.t || q]).map((l) => {
          const acro = x.poem && (x.acro === true || line++ < (x.acro || 0));
          return l
            .split(/\s+/)
            .filter(Boolean)
            .map((w, j) => {
              const i = out.length;
              out.push({
                w,
                word: /[\p{L}\d]/u.test(w),
                sy: syllables(w, lang),
                s,
                p,
                acro: acro && !j,
              });
              if (LANG[lang].end.test(w)) s++;
              return i;
            });
        }),
      })),
    );
    return { toks: out, pages };
  }
  // o: {host, text, voice, lang ("uk" | "en" | "ar"), ui ("uk" | "en": the buttons), hud (html above the card), task (html),
  //     img (picture url), set (saved settings), save(settings), end(time, fb) (read to the end: fills the box under the text)}
  // → {stop() (stops the timers), key(e) (← → space; true when used)}
  function open(o) {
    const app = o.host;
    const X = o.text;
    const V = o.voice;
    const lang = LANG[o.lang] ? o.lang : "uk";
    const T = UI[o.ui] || UI.uk;
    const rtl = lang === "ar";
    // 🧩 only where the syllables can be found: an Arabic text needs its tashkeel
    const MODES = MODE_KEYS.map((k, i) => ({ k, t: T.modes[i] })).filter(
      (m) =>
        m.k !== "syl" ||
        lang !== "ar" ||
        arMarked(
          (X.pages || X.paras)
            .flat(3)
            .map((q) => q.t || q)
            .join(" "),
        ),
    );
    const { toks, pages } = tokens(X, lang);
    const words = toks.map((t, i) => (t.word ? i : -1)).filter((i) => i >= 0);
    const sents = [...new Set(toks.filter((t) => t.word).map((t) => t.s))];
    // the syllables of the words: {t (token), k (its place in the word), n (the word's syllables)}
    const syls = words.flatMap((t) =>
      toks[t].sy.map((_, k) => ({ t, k, n: toks[t].sy.length })),
    );
    const set = o.set || {};
    let mode = set.mode || "word";
    if (!MODES.some((m) => m.k === mode)) mode = "word";
    let level = set.level ?? 1;
    let loud = !!set.loud;
    let bySelf = !!set.self; // ⏩ Само: while the stopwatch runs the colour goes on by itself (off: the child moves it, ← → or a tap)
    let pos = -1; // the unit on show (-1: not started)
    let page = 0; // the page on show
    // ▶ Старт … ⏸ Пауза: the stopwatch runs (with ⏩ Само on, the colour also goes on by itself)
    let playing = false;
    let run = 0; // the timer's generation: a new one stops the old one
    let took = 0; // the stopwatch: ms up to the last ▶
    let since = 0; // when ▶ was pressed (0: not running)
    let clock = 0; // the interval that shows the time
    const elapsed = () => took + (since ? Date.now() - since : 0);
    // The speed of each page: the stopwatch's time on the page on show is counted while it runs; a page read to its end
    // (the colour goes on to the next page, the end of the text; 📄 whole text: ▶ to the next page or ⏹) gets its words a
    // minute, under the picture (🏆 the fastest). A page read again gets its new speed.
    const pageWords = pages.map(
      (_, p) => words.filter((t) => toks[t].p === p).length,
    );
    let pageMs = pages.map(() => 0);
    let markAt = 0; // when the time of the page on show was last counted (0: the stopwatch is not running)
    let markPage = 0; // the page that time goes to
    const speeds = []; // page → {ms, wpm}
    let lastDone = -1;
    function count() {
      if (!markAt) return;
      const now = Date.now();
      pageMs[markPage] += now - markAt;
      markAt = now;
    }
    function finish(p) {
      count();
      const ms = pageMs[p];
      pageMs[p] = 0;
      if (ms < 3000 || !pageWords[p]) return; // a page only turned, not read
      speeds[p] = { ms, wpm: Math.round((pageWords[p] * 60000) / ms) };
      lastDone = p;
      showSpeeds();
    }
    function showSpeeds() {
      const el = document.getElementById("spd");
      const done = speeds.map((x, p) => x && { ...x, p }).filter(Boolean);
      el.hidden = !done.length;
      const best = Math.max(...done.map((x) => x.wpm));
      el.innerHTML = `<b class="ur-spd-t">${T.spd}</b><ol>${done
        .map(
          (x) =>
            `<li class="${x.p === lastDone ? "pop now" : ""}"><span>${many ? T.spdPage(x.p + 1) : T.spdText}</span><span class="ur-spd-tm">${mmss(x.ms)}</span><b title="${T.wpmLong}">${T.wpm(x.wpm)}${done.length > 1 && x.wpm === best ? " 🏆" : ""}</b></li>`,
        )
        .join("")}</ol>`;
      // the page just read in sight inside the list (it scrolls when there are many pages)
      const ol = el.querySelector("ol");
      const now = el.querySelector(".now");
      if (ol && now)
        ol.scrollTop = now.offsetTop - (ol.clientHeight - now.offsetHeight) / 2;
    }
    const mmss = (ms) => {
      const s = Math.floor(ms / 1000);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };
    const save = () => o.save({ mode, level, loud, self: bySelf });
    const ticking = () => playing && bySelf && mode !== "all";
    const units = () =>
      mode === "word" ? words : mode === "syl" ? syls : sents;
    // the unit holding token t (the first of its syllables)
    const unitOf = (t) =>
      mode === "word"
        ? words.indexOf(t)
        : mode === "syl"
          ? syls.findIndex((y) => y.t === t)
          : sents.indexOf(toks[t].s);
    // a word: one span a syllable (the dot between them shows only «По складах»; none after a hyphen)
    let y0 = 0;
    const sylHTML = (i) =>
      toks[i].sy
        .map((x, k) => {
          const h =
            toks[i].acro && !k
              ? `<b class="ur-acro">${esc(x[0])}</b>${esc(x.slice(1))}`
              : esc(x);
          // Arabic: after a letter that joins the next one, a ـ keeps the word joined across the cut
          const j =
            rtl &&
            k &&
            /[\u0626\u0628-\u062D\u0633-\u064A](?=[\u064B-\u0670]*$)/.test(
              toks[i].sy[k - 1],
            )
              ? " j"
              : "";
          return `<span class="ur-sy${k && /-$/.test(toks[i].sy[k - 1]) ? " h" : ""}${j}" data-t="${i}" data-y="${y0++}">${h}</span>`;
        })
        .join("");
    // a token's text: the space after it stays inside the span when the next one is in the same sentence and line,
    // so a sentence is coloured as one band
    const stanzas = (html) =>
      html
        .map(
          (st) =>
            `<div class="${X.poem ? `ur-stanza${st.lines.length > 8 ? " long" : ""}` : `ur-para${st.cont ? " cont" : ""}`}">${st.lines
              .map(
                (ws) =>
                  `<span class="ur-line">${ws
                    .map((i, j) => {
                      const t = toks[i];
                      const nx = j + 1 < ws.length ? toks[ws[j + 1]] : null;
                      // the space before a dash does not break: the dash stays at the end of its line
                      const sp = nx
                        ? nx.s === t.s
                          ? nx.w === "—"
                            ? "\u00A0"
                            : " "
                          : ""
                        : "";
                      return `<span class="ur-t${t.word ? " wd" : ""}" data-t="${i}" data-s="${t.s}"><span class="ur-nb">${t.word ? sylHTML(i) : esc(t.w)}</span>${sp}</span>${nx && nx.s !== t.s ? " " : ""}`;
                    })
                    .join("")}</span>`,
              )
              .join(X.poem ? "" : " ")}</div>`,
        )
        .join("");
    const wide = isWide(X);
    const textHTML = pages
      .map(
        (pg, p) =>
          `<div class="ur-page${X.poem ? ` poem${wide ? " wide" : ""}` : ""}" data-p="${p}">${stanzas(pg)}</div>`,
      )
      .join("");
    const many = pages.length > 1;
    // back · next buttons: right to left, «next» is on the left
    const pair = (a, mid, b) => (rtl ? b + mid + a : a + mid + b);
    app.innerHTML = `${o.hud || ""}<section class="card pop ur-card">
    ${o.task ? `<p class="ur-task">${o.task}</p>` : ""}
    <div class="ur-modes${MODES.length < 4 ? " three" : ""}" role="group" aria-label="${T.how}">${MODES.map((m) => `<button type="button" data-m="${m.k}" aria-pressed="${mode === m.k}">${m.t}</button>`).join("")}</div>
    <div class="ur-body">
      <div class="ur-col">
        <div class="ur-text" id="txt"${lang === "uk" ? "" : ` lang="${lang}"${rtl ? ' dir="rtl"' : ""}`}>
          <h2 class="ur-title">${esc(X.t)}</h2>${X.author ? `<p class="ur-author">${esc(X.author)}</p>` : ""}
          ${textHTML}
        </div>
      </div>
      <div class="ur-side">${o.img ? `<img class="mu-pic ur-pic" src="${esc(o.img)}" alt="">` : `<span class="ur-pic ur-emo" aria-hidden="true">${esc(X.ic || "📖")}</span>`}<div class="ur-spd" id="spd" aria-live="polite" hidden></div></div>
    </div>
    <div class="ur-bar">
      ${many ? `<div class="ur-pnav">${pair(`<button type="button" class="abtn" id="pgPrev" aria-label="${T.prevPg}">${rtl ? "▶" : "◀"}</button>`, '<span id="pgN"></span>', `<button type="button" class="abtn" id="pgNext" aria-label="${T.nextPg}">${rtl ? "◀" : "▶"}</button>`)}</div>` : ""}
      <div class="ur-run">
        <button type="button" class="abtn" id="stopBtn" aria-label="${T.stop}">⏹</button>
        <button type="button" class="btn" id="playBtn"></button>
        <span class="ur-clk" id="clk" role="timer"></span>
      </div>
      <div class="ur-ctl" id="ctl">
        <button type="button" class="abtn ur-loud" id="selfBtn" aria-pressed="${bySelf}">${T.self}</button>
        <span class="ur-speed" role="group" aria-label="${T.speed}"><button type="button" class="abtn" id="slowBtn" aria-label="${T.slow}">🐢</button><span class="ur-lv" id="lv"></span><button type="button" class="abtn" id="fastBtn" aria-label="${T.fast}">🐇</button></span>
        ${V.ok ? `<button type="button" class="abtn ur-loud" id="loudBtn" aria-pressed="${loud}">${T.loud}</button>` : ""}
        ${pair(`<button type="button" class="btn ghost" id="backBtn" aria-label="${T.back}">${rtl ? "→" : "←"}</button>`, "\n        ", `<button type="button" class="btn ghost" id="fwdBtn" aria-label="${T.fwd}">${rtl ? "←" : "→"}</button>`)}
      </div>
    </div>
    <div class="mu-fb" id="fb" aria-live="polite"></div>
    ${X.from ? `<span class="mu-from">📖 ${esc(X.from)}</span>` : ""}
  </section>`;
    const txt = document.getElementById("txt");
    const pageEls = [...txt.querySelectorAll(".ur-page")];
    const spans = [...txt.querySelectorAll(".ur-t")];
    const sylEls = [...txt.querySelectorAll(".ur-sy")];
    const fb = document.getElementById("fb");
    const playBtn = document.getElementById("playBtn");
    const ofUnit = (p) =>
      mode === "word"
        ? [spans[words[p]]]
        : mode === "syl"
          ? [sylEls[p]]
          : spans.filter((el) => +el.dataset.s === sents[p]);
    const unitText = (p) =>
      ofUnit(p)
        .map((el) => el.textContent)
        .join("")
        .trim();
    // 🔊: the word / sentence; a syllable (its letters only), then after the last one of a word the whole word
    let said = 0;
    async function speak(p) {
      const n = ++said;
      V.hush();
      if (mode !== "syl") return V.say(unitText(p));
      const y = syls[p];
      await V.say(
        unitText(p)
          .replace(/[^\p{L}\p{M}'’ʼ]/gu, "")
          .toLowerCase(),
      );
      if (y.n > 1 && y.k === y.n - 1 && n === said)
        await V.say(spans[y.t].textContent.trim());
    }
    function paint() {
      document.getElementById("ctl").hidden = mode === "all";
      txt.classList.toggle("follow", mode !== "all");
      txt.classList.toggle("syl", mode === "syl");
      app.querySelector(".ur-card").classList.toggle("follow", mode !== "all");
      document.getElementById("lv").textContent =
        "●".repeat(level + 1) + "○".repeat(SPEED.length - level - 1);
      playBtn.textContent = playing ? T.pause : T.start;
      document.getElementById("stopBtn").disabled = !playing && !took;
      document.getElementById("clk").textContent = `⏱ ${mmss(elapsed())}`;
      app
        .querySelectorAll("[data-m]")
        .forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === mode));
      spans.forEach((el) => el.classList.remove("on", "past", "cur"));
      sylEls.forEach((el) => el.classList.remove("on", "past"));
      // following the words: the page of the word / sentence on show
      const cur =
        mode === "all" || pos < 0
          ? null
          : ofUnit(Math.min(pos, units().length - 1));
      if (cur) page = toks[+cur[0].dataset.t].p;
      // a new page: the one before, read to its end, gets its speed
      if (page !== markPage) {
        if (page > markPage) finish(markPage);
        else count();
        markPage = page;
      }
      pageEls.forEach((el) => (el.hidden = +el.dataset.p !== page));
      if (many) {
        document.getElementById("pgN").textContent = T.page(
          page + 1,
          pages.length,
        );
        document.getElementById("pgPrev").disabled = page === 0;
        document.getElementById("pgNext").disabled = page === pages.length - 1;
      }
      if (!cur) return;
      const first = +cur[0].dataset.t;
      spans.forEach((el) => {
        if (+el.dataset.t < first) el.classList.add("past");
      });
      if (pos < units().length) {
        cur.forEach((el) => el.classList.add("on"));
        // a syllable: its word underlined, the syllables before it in the word grey
        if (mode === "syl") {
          spans[first].classList.add("cur");
          for (let k = pos - syls[pos].k; k < pos; k++)
            sylEls[k].classList.add("past");
        }
        cur[0].scrollIntoView({ block: "nearest", behavior: "smooth" });
      } else spans.forEach((el) => el.classList.add("past"));
    }
    // the stopwatch stops and starts again from 0:00; the time it showed
    function stopClock() {
      play(false);
      const t = took;
      took = 0;
      paint();
      return t >= 1000 ? `${T.time}: ${mmss(t)}` : "";
    }
    function end() {
      finish(page);
      o.end(stopClock(), fb);
      paint();
    }
    // go to unit p (shows it, reads it aloud when 🔊 is on); past the last one → the end
    function go(p) {
      fb.innerHTML = "";
      pos = Math.max(0, p);
      if (pos >= units().length) return end();
      paint();
      if (loud && !ticking()) speak(pos);
    }
    // ▶: one unit after another; with 🔊 the next one waits for the voice too
    async function tick(gen) {
      if (gen !== run || !playing) return;
      const t0 = Date.now();
      const ms =
        mode === "word"
          ? SPEED[level] * Math.max(1, unitText(pos).length / 6)
          : mode === "syl"
            ? SPEED[level] * 0.6
            : SPEED[level] *
              ofUnit(pos).filter((el) => el.classList.contains("wd")).length *
              0.8;
      if (loud) {
        await speak(pos);
        // the device voice may still be talking after say() gives up waiting
        for (
          let k = 0;
          k < 60 && window.speechSynthesis && speechSynthesis.speaking;
          k++
        )
          await new Promise((r) => setTimeout(r, 250));
        if (gen !== run) return;
      }
      setTimeout(
        () => {
          if (gen !== run || !playing) return;
          pos++;
          if (pos >= units().length) return end();
          paint();
          tick(gen);
        },
        Math.max(loud ? 350 : 0, ms - (Date.now() - t0)),
      );
    }
    // ▶ with ⏩ Само: the colour goes on by itself from the unit on show
    function auto() {
      run++;
      if (ticking()) {
        V.hush();
        tick(run);
      }
    }
    // a jump by hand (← →, a tap, a page): the stopwatch runs on; with ⏩ Само the colour goes on from there
    function jump(p) {
      go(p);
      if (pos < units().length) auto();
    }
    function play(on) {
      if (on && !since) since = markAt = Date.now();
      if (!on && since) {
        count();
        markAt = 0;
        took += Date.now() - since;
        since = 0;
      }
      playing = on;
      clearInterval(clock);
      V.hush();
      if (on) {
        clock = setInterval(
          () =>
            (document.getElementById("clk").textContent =
              `⏱ ${mmss(elapsed())}`),
          500,
        );
        fb.innerHTML = "";
        if (mode !== "all" && (pos < 0 || pos >= units().length)) pos = 0;
      }
      paint();
      auto();
    }
    app.querySelectorAll("[data-m]").forEach(
      (b) =>
        (b.onclick = () => {
          // keep the place: the unit holding the first word on show
          const at =
            pos >= 0 && pos < units().length ? +ofUnit(pos)[0].dataset.t : -1;
          play(false);
          mode = b.dataset.m;
          save();
          pos =
            at < 0
              ? -1
              : mode === "sent"
                ? sents.indexOf(toks[at].s)
                : units().findIndex((u) => (u.t ?? u) >= at);
          paint();
        }),
    );
    playBtn.onclick = () => play(!playing);
    // ⏹: the stopwatch stops (its time in the box under the text), the text goes back to its start
    document.getElementById("stopBtn").onclick = () => {
      if (mode === "all") finish(page); // the whole text: ⏹ ends the page on show
      const t = stopClock();
      pageMs = pages.map(() => 0); // reading again from the start
      pos = -1;
      page = 0;
      paint();
      fb.innerHTML = t ? `<div class="fb"><b>${t}</b></div>` : "";
      top0();
    };
    // ◀ ▶ pages: the whole text just turns the page; following the words starts at the top of that page
    const turn = (d) => {
      const p = Math.min(pages.length - 1, Math.max(0, page + d));
      if (mode === "all") {
        page = p;
        return paint();
      }
      const at = toks.findIndex((t) => t.p === p && t.word);
      jump(unitOf(at));
    };
    if (many) {
      document.getElementById("pgPrev").onclick = () => turn(-1);
      document.getElementById("pgNext").onclick = () => turn(1);
    }
    document.getElementById("fwdBtn").onclick = () => jump(pos + 1);
    document.getElementById("backBtn").onclick = () =>
      jump(Math.max(0, pos - 1));
    document.getElementById("slowBtn").onclick = () => {
      level = Math.max(0, level - 1);
      save();
      paint();
    };
    document.getElementById("fastBtn").onclick = () => {
      level = Math.min(SPEED.length - 1, level + 1);
      save();
      paint();
    };
    const sb = document.getElementById("selfBtn");
    sb.onclick = () => {
      bySelf = !bySelf;
      sb.setAttribute("aria-pressed", bySelf);
      save();
      auto();
    };
    const lb = document.getElementById("loudBtn");
    if (lb)
      lb.onclick = () => {
        loud = !loud;
        lb.setAttribute("aria-pressed", loud);
        save();
        if (!loud) V.hush();
      };
    // a tap on a word: start there (whole text: just hear it); a tap elsewhere on the text: the next one
    txt.onclick = (e) => {
      const el = e.target.closest(".ur-t.wd");
      if (mode === "all") {
        if (el && V.ok) {
          V.hush();
          V.say(el.textContent.trim());
        }
        return;
      }
      const sy = mode === "syl" && e.target.closest(".ur-sy");
      if (sy) jump(+sy.dataset.y);
      else if (el) jump(unitOf(+el.dataset.t));
      else jump(pos + 1);
    };
    const key = (e) => {
      if (e.key === " ") playBtn.click();
      else if (mode === "all") return false;
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft")
        document
          .getElementById(
            (e.key === "ArrowLeft") === rtl ? "fwdBtn" : "backBtn",
          )
          .click();
      else return false;
      return true;
    };
    paint();
    top0();
    return {
      stop() {
        playing = false;
        run++;
        clearInterval(clock);
      },
      key,
    };
  }
  window.TextReader = { open, syllables, tokens, paginate };
})();
