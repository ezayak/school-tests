// The text reader: a text shown whole, syllable by syllable, word by word or sentence by sentence
// (the syllable / word / sentence in colour; ← → or a tap by hand; 🔊 reads each one aloud; a tap on a word starts there).
// ▶ Старт / ⏸ Пауза / ⏹ Стоп run a stopwatch (every mode) while the child moves the colour; with ⏩ Само on, ▶ also moves it
// by itself at the 🐢 … 🐇 speed. A long text is shown a page at a time.
// Used by shared/ukr-lesson.js (📖 Текст). A page loads shared/common.js, this file, then its engine; styles: text-reader.css
// (after lesson.css and math-uk.css: .card, .hud, .fb, .mu-pic).
// TextReader.open(o) draws the reader; TextReader.syllables / tokens / paginate are the pure parts (for checks in node).
(function () {
  "use strict";
  const { esc } = Kit;
  const top0 = () => window.scrollTo({ top: 0 });

  // A text: {t, author, kind, ic, task, img, poem, paras}; a text without a picture shows its emoji (ic) big instead. A poem's paras are stanzas (arrays of lines), prose paras are strings.
  // Tokens: every piece between spaces; a token with a letter or a digit is a word (a stop of «По словах»).
  // A sentence ends after a token ending in . ! ? … (quotes and brackets after it count too).
  const MODES = [
    { k: "all", t: "📄 Увесь текст" },
    { k: "syl", t: "🧩 По складах" },
    { k: "word", t: "👆 По словах" },
    { k: "sent", t: "📏 По реченнях" },
  ];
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
  function paginate(x) {
    if (x.pages) return x.pages;
    const size = (q) => (x.poem ? q.length : (q.t || q).length);
    let paras = x.paras;
    if (!x.poem)
      paras = paras.flatMap((q) => {
        if (q.length <= PAGE.chars) return [q];
        const out = [""];
        q.split(/(?<=[.!?…][»")]*)\s+(?=[—«\p{Lu}])/u).forEach((sn) => {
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
  function syllables(w) {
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
  // each token knows its sentence (s) and page (p); a paragraph is {lines: [[token indexes]], cont}
  function tokens(x) {
    const out = [];
    let s = 0;
    let line = 0; // lines of a poem so far: an acrostic (x.acro) marks the first letter of the first x.acro lines (true: all)
    const pages = paginate(x).map((paras, p) =>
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
                sy: syllables(w),
                s,
                p,
                acro: acro && !j,
              });
              if (/[.!?…][»")]*$/.test(w)) s++;
              return i;
            });
        }),
      })),
    );
    return { toks: out, pages };
  }
  // o: {host, text, voice, hud (html above the card), task (html), img (picture url), set (saved settings),
  //     save(settings), end(time, fb) (read to the end: fills the box under the text)}
  // → {stop() (stops the timers), key(e) (← → space; true when used)}
  function open(o) {
    const app = o.host;
    const X = o.text;
    const V = o.voice;
    const { toks, pages } = tokens(X);
    const words = toks.map((t, i) => (t.word ? i : -1)).filter((i) => i >= 0);
    const sents = [...new Set(toks.filter((t) => t.word).map((t) => t.s))];
    // the syllables of the words: {t (token), k (its place in the word), n (the word's syllables)}
    const syls = words.flatMap((t) =>
      toks[t].sy.map((_, k) => ({ t, k, n: toks[t].sy.length })),
    );
    const set = o.set || {};
    let mode = set.mode || "word";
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
          return `<span class="ur-sy${k && /-$/.test(toks[i].sy[k - 1]) ? " h" : ""}" data-t="${i}" data-y="${y0++}">${h}</span>`;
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
    app.innerHTML = `${o.hud || ""}<section class="card pop ur-card">
    ${o.task ? `<p class="ur-task">${o.task}</p>` : ""}
    <div class="ur-modes" role="group" aria-label="Як читати">${MODES.map((m) => `<button type="button" data-m="${m.k}" aria-pressed="${mode === m.k}">${m.t}</button>`).join("")}</div>
    <div class="ur-body">
      <div class="ur-col">
        <div class="ur-text" id="txt">
          <h2 class="ur-title">${esc(X.t)}</h2>${X.author ? `<p class="ur-author">${esc(X.author)}</p>` : ""}
          ${textHTML}
        </div>
      </div>
      ${o.img ? `<img class="mu-pic ur-pic" src="${esc(o.img)}" alt="">` : `<span class="ur-pic ur-emo" aria-hidden="true">${esc(X.ic || "📖")}</span>`}
    </div>
    <div class="ur-bar">
      ${many ? `<div class="ur-pnav"><button type="button" class="abtn" id="pgPrev" aria-label="Попередня сторінка">◀</button><span id="pgN"></span><button type="button" class="abtn" id="pgNext" aria-label="Наступна сторінка">▶</button></div>` : ""}
      <div class="ur-run">
        <button type="button" class="abtn" id="stopBtn" aria-label="Стоп">⏹</button>
        <button type="button" class="btn" id="playBtn"></button>
        <span class="ur-clk" id="clk" role="timer"></span>
      </div>
      <div class="ur-ctl" id="ctl">
        <button type="button" class="abtn ur-loud" id="selfBtn" aria-pressed="${bySelf}">⏩ Само</button>
        <span class="ur-speed" role="group" aria-label="Швидкість"><button type="button" class="abtn" id="slowBtn" aria-label="Повільніше">🐢</button><span class="ur-lv" id="lv"></span><button type="button" class="abtn" id="fastBtn" aria-label="Швидше">🐇</button></span>
        ${V.ok ? `<button type="button" class="abtn ur-loud" id="loudBtn" aria-pressed="${loud}">🔊 Вголос</button>` : ""}
        <button type="button" class="btn ghost" id="backBtn" aria-label="Назад">←</button>
        <button type="button" class="btn ghost" id="fwdBtn" aria-label="Далі">→</button>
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
          .replace(/[^\p{L}'’ʼ]/gu, "")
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
      playBtn.textContent = playing ? "⏸ Пауза" : "▶ Старт";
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
      pageEls.forEach((el) => (el.hidden = +el.dataset.p !== page));
      if (many) {
        document.getElementById("pgN").textContent =
          `Сторінка ${page + 1} з ${pages.length}`;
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
      return t >= 1000 ? `⏱ Час читання: ${mmss(t)}` : "";
    }
    function end() {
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
      if (on && !since) since = Date.now();
      if (!on && since) {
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
      const t = stopClock();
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
      else if (e.key === "ArrowRight")
        document.getElementById("fwdBtn").click();
      else if (e.key === "ArrowLeft")
        document.getElementById("backBtn").click();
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
