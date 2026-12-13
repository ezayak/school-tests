// Spelling and dictation games (English, Grades 3 and 4): Learn · Match · Listen & spell · Build · Missing letters.
// A game is only a data file that sets window.SPELLING and is loaded before this engine (see README "English dictations"):
//   title, heading ("Dictation:", default "Spelling:"), subtitle, lang (voice, "en-US"), pattern, langs ({uk: "Українська", …}),
//   hub (the "English" link, default "index.html"), hubName (its text, default "English"),
//   home (the "← All games" link, default "../../../index.html"), autoMark (false: no long-vowel guess), items, pics.
// item fields:
//   w     : the word or sentence (exactly as it should be spelled)
//   type  : "word" (default) or "sentence"
//   mark  : [start, length] of the letters to highlight in a word, or a list of them ([[0, 2], [4, 1]])
//           (default: the long-vowel pattern, unless autoMark is false)
//   key   : the word to highlight in a sentence
//   pic   : a drawing name from pics, OR
//   img   : a picture file, e.g. "images/toad.png"
//   emoji : a single emoji used as the picture
//   tr    : translations shown under the picture, e.g. {uk: "…", ar: "…"}
// pics: ({em, tx, wv, ml, SKY, G, bubble}) => ({name: () => "<svg content, 320×180>", …}), drawn with these helpers.
(function () {
  const LIST = window.SPELLING;
  // arrow heads for the pictures: marker-end="url(#ah-ke)"
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<svg class="defs" aria-hidden="true"><defs>${["ink", "ke", "pe", "heat", "cool", "hl"].map((c) => `<marker id="ah-${c}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="f-${c}"/></marker>`).join("")}</defs></svg>`,
  );
  /* ---------- drawing helpers ---------- */
  const em = (x, y, s, c, ex = "") =>
    `<text class="emo" x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central" ${ex}>${c}</text>`;
  const tx = (x, y, t, c = "lbl", a = "middle") =>
    `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
  const wv = (x, y, len, amp, per, c = "wave", w = 3) => {
    let d = `M${x},${y}`;
    for (let t = 1; t <= len; t += 2) {
      d += ` L${x + t},${(y + amp * Math.sin((t / per) * 2 * Math.PI)).toFixed(1)}`;
    }
    return `<path class="st-${c}" d="${d}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  const ml = (x, y, d = 1, c = "ink") =>
    [0, 1, 2]
      .map(
        (i) =>
          `<line class="st-${c}" x1="${x}" y1="${y - 10 + i * 10}" x2="${x + d * (14 + (i % 2) * 10)}" y2="${y - 10 + i * 10}" stroke-width="3" stroke-linecap="round"/>`,
      )
      .join("");
  const SKY = '<rect class="f-sky" width="320" height="180"/>';
  const G = (y = 150, c = "ground") =>
    `<rect class="f-${c}" y="${y}" width="320" height="${180 - y}"/>`;
  const bubble = (x, y, t, w = 90) =>
    `<rect class="f-card" x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="16"/><rect class="st-ink" x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="16" stroke-width="2"/><path class="st-ink" d="M${x - 10},${y + 18} L${x - 16},${y + 30} L${x + 4},${y + 18}" stroke-width="2"/>${tx(x, y, t, "lbl-big")}`;

  const PICS = LIST.pics ? LIST.pics({ em, tx, wv, ml, SKY, G, bubble }) : {};
  const drawPic = (it, cls = "scene") => {
    if (it.img)
      return `<div class="${cls}" role="img" aria-label="Picture"><img src="${esc(it.img)}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div>`;
    const inner =
      it.pic && PICS[it.pic]
        ? PICS[it.pic]()
        : SKY + em(160, 92, 96, it.emoji || "❓");
    return `<div class="${cls}" role="img" aria-label="Picture"><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet">${inner}</svg></div>`;
  };

  /* ---------- utilities ---------- */
  const app = document.getElementById("app");
  const { esc, shuf, pick, star } = Kit;
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        return v === null ? d : v;
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
  };
  const WORDS = LIST.items.filter((i) => i.type !== "sentence");
  const SENTS = LIST.items.filter((i) => i.type === "sentence");
  const bolt =
    '<svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M9 1L3 9h4l-1 6 6-8H8z" fill="#1B2440"/></svg>';
  let trLang = store.get("sp-tr", "off");
  if (trLang !== "off" && !(LIST.langs || {})[trLang]) trLang = "off";
  let slow = store.get("sp-voice", "normal") === "slow";

  const trHTML = (it) => {
    if (trLang === "off" || !it.tr || !it.tr[trLang]) return "";
    const rtl = ["ar", "he", "fa", "ur"].includes(trLang);
    return `<div class="tr" dir="${rtl ? "rtl" : "ltr"}" lang="${trLang}">${esc(it.tr[trLang])}</div>`;
  };

  /* ---------- voice ---------- */
  const TTS = "speechSynthesis" in window;
  let voice = null;
  function pickVoice() {
    if (!TTS) return;
    const vs = speechSynthesis.getVoices();
    const L = LIST.lang.toLowerCase(),
      P = L.split("-")[0];
    voice =
      vs.find((v) => v.lang.toLowerCase() === L && v.localService) ||
      vs.find((v) => v.lang.toLowerCase() === L) ||
      vs.find((v) => v.lang.toLowerCase().startsWith(P)) ||
      null;
  }
  if (TTS) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  function say(text, forceSlow) {
    if (!TTS) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = LIST.lang;
      if (voice) u.voice = voice;
      u.rate = (forceSlow ?? slow) ? 0.55 : 0.9;
      u.pitch = 1;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  const spoken = (it) => (it.type === "sentence" ? it.w : it.w); // could add pauses later

  /* ---------- long-vowel pattern highlight ---------- */
  function marked(w, it) {
    if (it && it.mark) {
      const parts = Array.isArray(it.mark[0]) ? it.mark : [it.mark];
      let out = "",
        at = 0;
      for (const [i, n] of parts) {
        out +=
          esc(w.slice(at, i)) +
          `<span class="m">${esc(w.slice(i, i + n))}</span>`;
        at = i + n;
      }
      return out + esc(w.slice(at));
    }
    const e = esc(w);
    if (/\s/.test(w) || LIST.autoMark === false) return e;
    let m;
    if ((m = w.match(/eigh|oa|ow|ou|ai|ay|ey|ee|ea|ie|ei|igh|oe|ue|ew/)))
      return (
        esc(w.slice(0, m.index)) +
        `<span class="m">${esc(m[0])}</span>` +
        esc(w.slice(m.index + m[0].length))
      );
    if (/^[a-z]*[aeiou][^aeiou]e$/i.test(w)) {
      const i = w.length - 3;
      return (
        esc(w.slice(0, i)) +
        `<span class="m">${esc(w[i])}</span>` +
        esc(w.slice(i + 1, -1)) +
        `<span class="m">e</span>`
      );
    }
    if ((m = w.match(/old|olt|ost|oll/)))
      return (
        esc(w.slice(0, m.index)) +
        `<span class="m">o</span>` +
        esc(w.slice(m.index + 1))
      );
    return e;
  }

  // underline the key word inside a sentence (item.key)
  function keyed(it) {
    if (!it.key) return esc(it.w);
    const i = it.w.toLowerCase().indexOf(it.key.toLowerCase());
    if (i < 0) return esc(it.w);
    return (
      esc(it.w.slice(0, i)) +
      `<span class="m">${esc(it.w.slice(i, i + it.key.length))}</span>` +
      esc(it.w.slice(i + it.key.length))
    );
  }

  /* ---------- home ---------- */
  const MODES = [
    {
      k: "learn",
      ic: "📇",
      t: "Learn",
      d: "Flash cards: picture with word, or picture only",
    },
    {
      k: "match",
      ic: "🧩",
      t: "Match",
      d: "Match each picture to its word",
    },
    {
      k: "listen",
      ic: "🎧",
      t: "Listen & spell",
      d: "Hear words and/or sentences, then type them",
    },
    {
      k: "build",
      ic: "🔤",
      t: "Build the word",
      d: "Put the letters in order: words or whole sentences",
    },
    {
      k: "gaps",
      ic: "🕳️",
      t: "Missing letters",
      d: "Put the missing letter back in the word",
    },
  ];
  function home() {
    try {
      speechSynthesis && speechSynthesis.cancel();
    } catch (e) {}
    const langs = Object.entries(LIST.langs || {});
    app.innerHTML = `<section class="card pop">
  <div class="topbar"><div class="toplinks"><a class="back" href="${esc(LIST.home || "../../../index.html")}">← All games</a><a class="back" href="${esc(LIST.hub || "index.html")}">${esc(LIST.hubName || "English")}</a></div><span class="eyebrow">${esc(LIST.subtitle)}</span></div>
  <h1 class="hero-title"><span class="p">${esc(LIST.heading || "Spelling:")}</span> <span class="k">${esc(LIST.title)}</span></h1>
  <div class="thumbs">${WORDS.slice(0, 10)
    .map((it) => drawPic(it))
    .join("")}</div>
  <p class="howto">Ready? Pick a mode. ${LIST.pattern ? `<span class="pat">${esc(LIST.pattern)}</span>` : ""}</p>
  <div class="modes">${MODES.map((m) => `<button type="button" class="mode" id="mode-${m.k}" data-m="${m.k}"><span class="mi-ic">${m.ic}</span><b>${m.t}</b><small>${m.d}</small></button>`).join("")}</div>
  <div class="opts-row">
    ${langs.length ? `<div class="og"><span class="lab">Translation</span><div class="seg" role="group" aria-label="Translation">${[["off", "Off"], ...langs].map(([k, n]) => `<button type="button" id="tr-${k}" data-tr="${k}" aria-pressed="${trLang === k}" title="${esc(n)}" aria-label="${esc(n)}">${k === "off" ? "Off" : esc({ uk: "UA" }[k] || k.toUpperCase())}</button>`).join("")}</div></div>` : ""}
    <div class="og og-right"><span class="lab">Voice</span><div class="seg" role="group" aria-label="Voice speed"><button type="button" id="sp-norm" data-sp="0" aria-pressed="${!slow}">Normal</button><button type="button" id="sp-slow" data-sp="1" aria-pressed="${slow}">🐢 Slow</button></div></div>
  </div>
  ${TTS ? "" : '<p class="note">This browser cannot speak words aloud, so “Listen & spell” shows the picture instead.</p>'}
</section>`;
    app
      .querySelectorAll("[data-m]")
      .forEach((b) => (b.onclick = () => startMode(b.dataset.m)));
    app.querySelectorAll("[data-tr]").forEach(
      (b) =>
        (b.onclick = () => {
          trLang = b.dataset.tr;
          store.set("sp-tr", trLang);
          home();
        }),
    );
    app.querySelectorAll("[data-sp]").forEach(
      (b) =>
        (b.onclick = () => {
          slow = b.dataset.sp === "1";
          store.set("sp-voice", slow ? "slow" : "normal");
          home();
        }),
    );
  }

  /* ---------- shared game state ---------- */
  const S = { mode: null, list: [], i: 0, score: 0, max: 0, miss: [] };
  const MODE_NAME = {
    learn: "Learn",
    match: "Match",
    listen: "Listen & spell",
    build: "Build the word",
    gaps: "Missing letters",
  };
  function hud(label) {
    const pct = Math.round((S.i / Math.max(1, S.list.length)) * 100);
    return `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="Back to modes">←</button><span class="qnum">${label}</span><div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i style="width:${pct}%"></i></div>${S.mode === "learn" ? "" : `<span class="score" aria-label="Points">${bolt}<b id="pts">${S.score}</b></span>`}</div>`;
  }
  function bindHome() {
    const h = document.getElementById("homeBtn");
    if (h) h.onclick = home;
  }
  function startMode(m, opt) {
    S.mode = m;
    S.i = 0;
    S.score = 0;
    S.miss = [];
    if (m === "learn") {
      S.list = LIST.items.slice();
      S.learnSet = "all";
      S.showWord = store.get("sp-show", "1") === "1";
      return learn();
    }
    if (m === "match") {
      const w = shuf(WORDS);
      S.list = [];
      for (let i = 0; i < w.length; i += 5) S.list.push(w.slice(i, i + 5));
      if (S.list.length > 1 && S.list[S.list.length - 1].length < 3) {
        const last = S.list.pop();
        S.list[S.list.length - 1].push(...last);
      }
      S.max = WORDS.length;
      return match();
    }
    if (m === "listen") {
      if (SENTS.length && !opt) return chooseKind("listen");
      const k = opt || "words";
      S.kind = k;
      S.list =
        k === "words"
          ? shuf(WORDS)
          : k === "sentences"
            ? shuf(SENTS)
            : shuf(WORDS).concat(shuf(SENTS));
      S.max = S.list.length;
      return listen();
    }
    if (m === "build") {
      if (SENTS.length && !opt) return chooseKind("build");
      const k = opt || "words";
      S.kind = k;
      S.list =
        k === "words"
          ? shuf(WORDS)
          : k === "sentences"
            ? shuf(SENTS)
            : shuf(WORDS).concat(shuf(SENTS));
      S.max = S.list.length;
      return build();
    }
    if (m === "gaps") {
      if (!opt) return chooseKind("gaps");
      S.kind = opt;
      S.list = shuf(WORDS);
      S.max = S.list.length;
      return gaps();
    }
  }
  function chooseKind(m) {
    try {
      speechSynthesis && speechSynthesis.cancel();
    } catch (e) {}
    const opts =
      m === "gaps"
        ? [
            ["1", "1️⃣", "1 missing letter", "Easier"],
            ["2", "2️⃣", "2 missing letters", "Harder"],
          ]
        : [
            ["words", "🔤", "Words", `${WORDS.length} words`],
            ["sentences", "📝", "Sentences", `${SENTS.length} sentences`],
            ["both", "⭐", "Both", `${WORDS.length + SENTS.length} in total`],
          ];
    app.innerHTML = `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="Back to modes">←</button><span class="qnum">${esc(MODE_NAME[m])}</span></div>
<section class="card pop">
  <p class="qtext">What do you want to practise?</p>
  <div class="modes">${opts.map(([k, ic, t, d]) => `<button type="button" class="mode" id="lsk-${k}" data-k="${k}"><span class="mi-ic">${ic}</span><b>${t}</b><small>${d}</small></button>`).join("")}</div>
</section>`;
    bindHome();
    app
      .querySelectorAll("[data-k]")
      .forEach((b) => (b.onclick = () => startMode(m, b.dataset.k)));
  }
  function next() {
    S.i++;
    if (S.i >= S.list.length) return end();
    ({ match, listen, build, gaps })[S.mode]();
  }
  function fb(ok, html) {
    return `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? pick(["Correct!", "Great job!", "You got it!", "Super!"]) : "Not quite."}</b><span>${html}</span></div><div class="row" style="justify-content:flex-end;margin-top:4px"><button class="btn next" id="nextBtn" type="button">${S.i + 1 < S.list.length ? "Next" : "See my score"}</button></div>`;
  }
  function bindNext() {
    const n = document.getElementById("nextBtn");
    n.onclick = next;
    n.focus({ preventScroll: true });
  }

  /* ---------- LEARN ---------- */
  function learn() {
    const set =
      S.learnSet === "words"
        ? WORDS
        : S.learnSet === "sentences"
          ? SENTS
          : LIST.items;
    if (S.i >= set.length) S.i = 0;
    if (S.i < 0) S.i = set.length - 1;
    const it = set[S.i];
    S.list = set;
    S.revealed = false;
    const sent = it.type === "sentence";
    app.innerHTML = `${hud(`Card ${S.i + 1} of ${set.length}`)}<section class="card pop fc">
  <div class="opts-row" style="justify-content:center">
    <div class="seg" role="group" aria-label="Cards">${[
      ["all", "All"],
      ["words", "Words"],
      ["sentences", "Sentences"],
    ]
      .filter(([k]) => k !== "sentences" || SENTS.length)
      .map(
        ([k, n]) =>
          `<button type="button" id="ls-${k}" data-ls="${k}" aria-pressed="${S.learnSet === k}">${n}</button>`,
      )
      .join("")}</div>
    <div class="seg" role="group" aria-label="Show word"><button type="button" id="sw-1" data-sw="1" aria-pressed="${S.showWord}">Picture + word</button><button type="button" id="sw-0" data-sw="0" aria-pressed="${!S.showWord}">Picture only</button></div>
  </div>
  ${drawPic(it)}
  ${trHTML(it)}
  <div id="wordBox">${S.showWord ? `<div class="fc-word ${sent ? "sent" : ""}">${sent ? keyed(it) : marked(it.w, it)}</div>` : `<button type="button" class="fc-hidden" id="reveal">Tap to see the ${sent ? "sentence" : "word"}</button>`}</div>
  <div class="audio"><button type="button" class="abtn" id="say1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="say2"><span class="e">🐢</span> Slowly</button></div>
  <div class="nav"><button type="button" class="btn ghost" id="prevBtn">← Back</button><button type="button" class="btn" id="nextCard">Next →</button></div>
</section>`;
    bindHome();
    app.querySelectorAll("[data-ls]").forEach(
      (b) =>
        (b.onclick = () => {
          S.learnSet = b.dataset.ls;
          S.i = 0;
          learn();
        }),
    );
    app.querySelectorAll("[data-sw]").forEach(
      (b) =>
        (b.onclick = () => {
          S.showWord = b.dataset.sw === "1";
          store.set("sp-show", S.showWord ? "1" : "0");
          learn();
        }),
    );
    const rv = document.getElementById("reveal");
    if (rv)
      rv.onclick = () => {
        document.getElementById("wordBox").innerHTML =
          `<div class="fc-word ${sent ? "sent" : ""}">${sent ? keyed(it) : marked(it.w, it)}</div>`;
        say(spoken(it), false);
      };
    document.getElementById("say1").onclick = () => say(spoken(it), false);
    document.getElementById("say2").onclick = () => say(spoken(it), true);
    document.getElementById("prevBtn").onclick = () => {
      S.i--;
      learn();
    };
    document.getElementById("nextCard").onclick = () => {
      S.i++;
      learn();
    };
  }

  /* ---------- MATCH (words only) ---------- */
  const PAIRC = [
    "var(--ke)",
    "var(--pe)",
    "var(--cool)",
    "var(--heat)",
    "var(--green)",
    "var(--ink)",
  ];
  function match() {
    const round = S.list[S.i];
    const left = shuf(round.map((it, i) => ({ i, it })));
    const right = shuf(round.map((it, i) => ({ i, w: it.w })));
    const pair = {};
    let sel = null,
      checked = false;
    app.innerHTML = `${hud(`Round ${S.i + 1} of ${S.list.length}`)}<section class="card pop">
  <span class="qtype mt">Match · ${round.length} points</span>
  <p class="qtext">Match each picture to its word.</p>
  <p class="hint">Tap a picture, then tap its word. Tap again to undo.</p>
  <div class="match"><div class="mcol" id="colL"></div><div class="mcol" id="colR"></div></div>
  <div id="fbx"><div class="row" style="justify-content:flex-end"><button class="btn" id="checkBtn" type="button" disabled>Check my matches</button></div></div>
</section>`;
    bindHome();
    const colL = document.getElementById("colL"),
      colR = document.getElementById("colR");
    function draw() {
      colL.innerHTML = left
        .map((l, k) => {
          const p = pair[l.i] !== undefined;
          const ok = checked && pair[l.i] === l.i;
          const cls = checked ? (ok ? "ok" : "no") : sel === l.i ? "sel" : "";
          return `<button type="button" class="mi ${cls}" id="ml-${k}" data-l="${l.i}" ${checked ? "disabled" : ""} aria-label="Picture ${k + 1}"><span class="pic">${drawPic(l.it)}${trHTML(l.it)}${checked && !ok ? `<span class="fix">→ ${esc(l.it.w)}</span>` : ""}</span>${p ? `<span class="tag" style="background:${PAIRC[k % PAIRC.length]}">${k + 1}</span>` : ""}</button>`;
        })
        .join("");
      colR.innerHTML = right
        .map((r, k) => {
          const li = Object.keys(pair).find((x) => pair[x] === r.i);
          const lk = li !== undefined ? left.findIndex((x) => x.i === +li) : -1;
          const cls =
            checked && li !== undefined ? (+li === r.i ? "ok" : "no") : "";
          return `<button type="button" class="mi word ${cls}" id="mr-${k}" data-r="${r.i}" ${checked ? "disabled" : ""}><span class="tx">${esc(r.w)}</span>${lk >= 0 ? `<span class="tag" style="background:${PAIRC[lk % PAIRC.length]}">${lk + 1}</span>` : ""}</button>`;
        })
        .join("");
      colL.querySelectorAll("[data-l]").forEach(
        (b) =>
          (b.onclick = () => {
            const li = +b.dataset.l;
            if (pair[li] !== undefined) {
              delete pair[li];
              sel = li;
            } else sel = sel === li ? null : li;
            draw();
          }),
      );
      colR.querySelectorAll("[data-r]").forEach(
        (b) =>
          (b.onclick = () => {
            const ri = +b.dataset.r;
            const owner = Object.keys(pair).find((x) => pair[x] === ri);
            if (sel === null) {
              if (owner !== undefined) {
                delete pair[owner];
                draw();
              } else say(round[ri].w, false);
              return;
            }
            if (owner !== undefined) delete pair[owner];
            pair[sel] = ri;
            sel = null;
            draw();
          }),
      );
      const cb = document.getElementById("checkBtn");
      if (cb) cb.disabled = Object.keys(pair).length < round.length;
    }
    draw();
    document.getElementById("checkBtn").onclick = () => {
      checked = true;
      let got = 0;
      round.forEach((it, i) => {
        if (pair[i] === i) got++;
        else
          S.miss.push({
            q: "Picture of “" + it.w + "”",
            your: round[pair[i]].w,
            right: it.w,
          });
      });
      S.score += got;
      document.getElementById("pts").textContent = S.score;
      draw();
      document.getElementById("fbx").innerHTML = fb(
        got === round.length,
        got === round.length
          ? "Every pair is right!"
          : `${got} of ${round.length} correct. The red ones show the right word.`,
      );
      bindNext();
    };
  }

  /* ---------- LISTEN & SPELL ---------- */
  const norm = (s) => s.trim().replace(/\s+/g, " ").replace(/[’‘]/g, "'");
  const normLoose = (s) =>
    norm(s)
      .toLowerCase()
      .replace(/[.,!?;:"]/g, "")
      .trim();
  function diffHTML(typed, right) {
    const a = typed,
      b = right;
    let out = "";
    for (let i = 0; i < b.length; i++) {
      const ok =
        a[i] !== undefined && a[i].toLowerCase() === b[i].toLowerCase();
      out += `<span class="${ok ? "ok" : "bad"}">${esc(b[i]) === " " ? "&nbsp;" : esc(b[i])}</span>`;
    }
    return out;
  }
  function listen() {
    const it = S.list[S.i];
    const sent = it.type === "sentence";
    let hint = !TTS;
    app.innerHTML = `${hud(`${sent ? "Sentence" : "Word"} ${S.i + 1} of ${S.list.length}`)}<section class="card pop fc">
  <span class="qtype dr">Listen & spell</span>
  <p class="qtext">${sent ? "Listen and write the sentence." : "Listen and spell the word."}</p>
  <div class="audio"><button type="button" class="abtn big" id="say1"><span class="e">🔊</span> Play</button><button type="button" class="abtn" id="say2"><span class="e">🐢</span> Slowly</button></div>
  <div id="hintBox" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px">${hint ? drawPic(it, "scene ls") + trHTML(it) : ""}</div>
  ${sent ? "" : `<div class="dots" aria-label="${it.w.length} letters">${"_ ".repeat(it.w.length).trim()}</div>`}
  <input class="spell-in" id="spell" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type here…" aria-label="Your spelling">
  <div class="row" style="justify-content:center;gap:10px">${hint ? "" : '<button type="button" class="btn ghost" id="hintBtn">🖼️ Show picture</button>'}<button type="button" class="btn" id="checkBtn">Check</button></div>
  <div id="fbx" style="width:100%;display:flex;flex-direction:column;gap:10px"></div>
</section>`;
    bindHome();
    document.getElementById("say1").onclick = () => say(spoken(it));
    document.getElementById("say2").onclick = () => say(spoken(it), true);
    const hb = document.getElementById("hintBtn");
    if (hb)
      hb.onclick = () => {
        document.getElementById("hintBox").innerHTML =
          drawPic(it, "scene ls") + trHTML(it);
        hb.remove();
      };
    const inp = document.getElementById("spell");
    inp.focus({ preventScroll: true });
    setTimeout(() => say(spoken(it)), 350);
    let done = false;
    const check = () => {
      if (done) return;
      const v = inp.value;
      if (!v.trim()) {
        inp.focus();
        return;
      }
      done = true;
      inp.disabled = true;
      {
        const cb = document.getElementById("checkBtn");
        if (cb && cb.parentElement) cb.parentElement.remove();
        const d = document.querySelector(".fc .dots");
        if (d) d.remove();
      }
      const strict = norm(v) === norm(it.w),
        loose = normLoose(v) === normLoose(it.w);
      const ok = sent ? loose : strict || normLoose(v) === normLoose(it.w);
      if (ok) S.score++;
      else
        S.miss.push({
          q: (sent ? "Sentence" : "Word") + " (listen)",
          your: v,
          right: it.w,
        });
      document.getElementById("pts").textContent = S.score;
      let tip = "";
      if (ok && sent && !strict)
        tip =
          " Remember the capital letter at the start and the full stop at the end.";
      document.getElementById("fbx").innerHTML =
        (ok ? "" : `<div class="diff">${diffHTML(norm(v), it.w)}</div>`) +
        fb(
          ok,
          ok
            ? `${esc(it.w)}${tip}`
            : `The correct spelling is <strong>${esc(it.w)}</strong>. Letters in red are the ones to fix.`,
        );
      if (!ok || !hint)
        document.getElementById("hintBox").innerHTML =
          drawPic(it, "scene ls") + trHTML(it);
      const hb2 = document.getElementById("hintBtn");
      if (hb2) hb2.remove();
      bindNext();
    };
    document.getElementById("checkBtn").onclick = check;
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        check();
      }
    });
  }

  /* ---------- BUILD THE WORD (drag letters: Kit.dragTiles) ---------- */
  function build() {
    const it = S.list[S.i];
    const sent = it.type === "sentence";
    const mix = (w) => {
      let b = shuf(w.split("").map((t, i) => ({ t, i })));
      for (
        let n = 0;
        n < 6 && w.length > 1 && b.map((x) => x.t).join("") === w;
        n++
      )
        b = shuf(b);
      return b;
    };
    // each word gets its own line and bank; trailing punctuation is fixed, not built
    const W = (sent ? it.w.split(" ") : [it.w]).map((c) => {
      const [, w, p] = sent ? c.match(/^(.*?)([.,!?;:]*)$/) : [0, c, ""];
      return { w, p, line: [], bank: mix(w), help: 0 };
    });
    let act = -1;
    let done = false;
    app.innerHTML = `${hud(`${sent ? "Sentence" : "Word"} ${S.i + 1} of ${S.list.length}`)}<section class="card pop fc">
  <span class="qtype dr">Build the ${sent ? "sentence" : "word"}</span>
  ${drawPic(it, "scene small")}${trHTML(it)}
  <div class="audio"><button type="button" class="abtn" id="say1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="say2"><span class="e">🐢</span> Slowly</button><button type="button" class="abtn" id="helpBtn"><span class="e">💡</span> Help</button></div>
  ${sent ? '<div class="sent-row" id="sent" aria-label="Sentence"></div>' : ""}
  <div class="slots" id="line" aria-label="Your word"></div>
  <div class="letters" id="bank" aria-label="Letters"></div>
  <p class="hint">${sent ? "Tap a word in the sentence, then drag its letters onto the line, or tap them." : "Drag the letters onto the line, or tap them."}</p>
  <div id="fbx" style="width:100%;display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:center"><button class="btn" id="checkBtn" type="button" disabled>Check my ${sent ? "sentence" : "word"}</button></div></div>
</section>`;
    bindHome();
    document.getElementById("say1").onclick = () => say(it.w, false);
    document.getElementById("say2").onclick = () => say(it.w, true);
    const L = document.getElementById("line"),
      B = document.getElementById("bank"),
      SR = document.getElementById("sent");
    const built = (x) => x.line.map((l) => l.t).join("");
    // the sentence row: one box per word, filled with the letters placed so far
    function drawSent() {
      if (!sent) return;
      SR.innerHTML = W.map(
        (x, k) =>
          `<span class="wgrp"><button type="button" class="wbox${k === act ? " sel" : ""}${done ? (built(x) === x.w ? " ok" : " no") : ""}" id="wb-${k}" data-w="${k}" aria-label="Word ${k + 1}, ${x.w.length} letters" aria-pressed="${k === act}" ${done ? "disabled" : ""}>${x.w
            .split("")
            .map((_, j) => `<span>${x.line[j] ? esc(x.line[j].t) : ""}</span>`)
            .join(
              "",
            )}</button>${x.p ? `<span class="punct">${esc(x.p)}</span>` : ""}</span>`,
      ).join("");
      SR.querySelectorAll("[data-w]").forEach(
        (b) =>
          (b.onclick = () => {
            sel(+b.dataset.w);
            say(W[act].w, false);
          }),
      );
      L.style.display = B.style.display = done ? "none" : "";
    }
    const T = Kit.dragTiles(L, B, [], {
      cls: "let",
      ph: () =>
        act < 0 ? "Tap a word in the sentence" : "Drop the letters here",
      onChange: () => {
        drawSent();
        const cb = document.getElementById("checkBtn");
        if (cb) cb.disabled = W.some((x) => x.bank.length);
      },
    });
    const sel = (a) => {
      act = a;
      T.use(W[a].line, W[a].bank);
    };
    if (!sent) sel(0);
    // Help: keep the right letters at the start of the line, send the rest back, put the next right letter in
    document.getElementById("helpBtn").onclick = () => {
      if (done) return;
      if (act < 0 || built(W[act]) === W[act].w)
        act = W.findIndex((x) => built(x) !== x.w);
      if (act < 0) return;
      const x = W[act];
      x.help++;
      let j = 0;
      while (j < x.line.length && x.line[j].t === x.w[j]) j++;
      x.bank.push(...x.line.splice(j));
      const k = x.bank.findIndex((l) => l.t === x.w[j]);
      x.line.push(...x.bank.splice(k, 1));
      sel(act);
    };
    document.getElementById("checkBtn").onclick = () => {
      done = true;
      const mine = W.map((x) => built(x) + x.p).join(" ");
      const ok = mine === it.w;
      if (ok) S.score++;
      // a wrong answer, or a right one built with Help, goes in the review list:
      // how many times Help was tapped and, in a sentence, only the words it was tapped on
      const helps = W.filter((x) => x.help);
      if (!ok || helps.length)
        S.miss.push({
          q: sent ? "Build the sentence" : "Build the word",
          your: ok ? "" : mine,
          right: ok && sent ? "" : it.w,
          help: helps.reduce((n, x) => n + x.help, 0),
          helpWords: sent ? helps.map((x) => [x.w, x.help]) : null,
        });
      document.getElementById("pts").textContent = S.score;
      L.classList.add(ok ? "ok" : "no");
      document.getElementById("helpBtn").disabled = true;
      T.lock();
      drawSent();
      document.getElementById("fbx").innerHTML = fb(
        ok,
        ok
          ? `<strong>${esc(it.w)}</strong>`
          : `The correct spelling is <strong>${esc(it.w)}</strong>${sent ? "" : "."}`,
      );
      if (ok) say(it.w, false);
      bindNext();
    };
  }

  /* ---------- MISSING LETTERS (words only) ---------- */
  const VOW = "aeiou",
    CON = "bcdfghklmnprstwy";
  // the letters to hide: inside the word's mark (the sound being learnt) first, then any letter
  function gapsOf(it, n) {
    const all = [...it.w]
      .map((c, i) => i)
      .filter((i) => /[a-z]/i.test(it.w[i]));
    const parts = !it.mark
      ? []
      : Array.isArray(it.mark[0])
        ? it.mark
        : [it.mark];
    const inM = (i) => parts.some(([s, l]) => i >= s && i < s + l);
    const pool = shuf(all.filter(inM)).concat(shuf(all.filter((i) => !inM(i))));
    return pool.slice(0, all.length <= 3 ? 1 : n).sort((a, b) => a - b);
  }
  function gaps() {
    const it = S.list[S.i];
    const G = gapsOf(it, +S.kind);
    const miss = G.map((i) => it.w[i]);
    // wrong letters of the same kind (a vowel for a vowel): 3 for one gap, 2 each for two
    const extra = [];
    miss.forEach((c) => {
      const kind = VOW.includes(c.toLowerCase()) ? VOW : CON;
      const no = (d) =>
        !miss.some((m) => m.toLowerCase() === d) && !extra.includes(d);
      extra.push(
        ...shuf([...kind].filter(no)).slice(0, G.length === 1 ? 3 : 2),
      );
    });
    const bank = shuf([...miss, ...extra]).map((t) => ({ t, used: false }));
    const fill = G.map(() => null); // the bank letter in each gap
    let done = false;
    app.innerHTML = `${hud(`Word ${S.i + 1} of ${S.list.length}`)}<section class="card pop fc">
  <span class="qtype dr">Missing letters</span>
  ${drawPic(it, "scene small")}${trHTML(it)}
  <div class="audio"><button type="button" class="abtn" id="say1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="say2"><span class="e">🐢</span> Slowly</button></div>
  <div class="fc-word gapw" id="gw" aria-label="The word"></div>
  <div class="letters" id="bank" aria-label="Letters"></div>
  <p class="hint">Tap a letter to put it in the gap. Tap the gap to take it out.</p>
  <div id="fbx" style="width:100%;display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:center"><button class="btn" id="checkBtn" type="button" disabled>Check my word</button></div></div>
</section>`;
    bindHome();
    document.getElementById("say1").onclick = () => say(it.w, false);
    document.getElementById("say2").onclick = () => say(it.w, true);
    const GW = document.getElementById("gw"),
      B = document.getElementById("bank");
    const right = (g) =>
      fill[g] !== null &&
      bank[fill[g]].t.toLowerCase() === it.w[G[g]].toLowerCase();
    function draw() {
      GW.innerHTML = [...it.w]
        .map((c, i) => {
          const g = G.indexOf(i);
          if (g < 0) return esc(c);
          // after Check every gap shows the right letter, green or red
          const cls = done ? (right(g) ? " ok" : " no") : "";
          const t = done ? c : fill[g] === null ? "" : bank[fill[g]].t;
          return `<button type="button" class="gap${cls}" id="gap-${g}" data-g="${g}" aria-label="Missing letter ${g + 1}" ${done ? "disabled" : ""}>${t ? esc(t) : "&nbsp;"}</button>`;
        })
        .join("");
      B.innerHTML = bank
        .map(
          (b, k) =>
            `<button type="button" class="tile let${b.used ? " used" : ""}" id="gl-${k}" data-b="${k}" ${b.used ? "disabled" : ""}>${esc(b.t)}</button>`,
        )
        .join("");
      B.style.display = done ? "none" : "";
      GW.querySelectorAll("[data-g]").forEach(
        (b) =>
          (b.onclick = () => {
            const g = +b.dataset.g;
            if (fill[g] === null) return;
            bank[fill[g]].used = false;
            fill[g] = null;
            draw();
          }),
      );
      B.querySelectorAll("[data-b]").forEach(
        (b) =>
          (b.onclick = () => {
            const g = fill.indexOf(null);
            if (g < 0) return;
            fill[g] = +b.dataset.b;
            bank[fill[g]].used = true;
            draw();
          }),
      );
      const cb = document.getElementById("checkBtn");
      if (cb) cb.disabled = fill.includes(null);
    }
    draw();
    document.getElementById("checkBtn").onclick = () => {
      const mine = [...it.w]
        .map((c, i) => (G.includes(i) ? bank[fill[G.indexOf(i)]].t : c))
        .join("");
      const ok = G.every((_, g) => right(g));
      done = true;
      if (ok) S.score++;
      else S.miss.push({ q: "Missing letters", your: mine, right: it.w });
      document.getElementById("pts").textContent = S.score;
      draw();
      document.getElementById("fbx").innerHTML = fb(
        ok,
        ok
          ? `<strong>${esc(it.w)}</strong>`
          : `The correct spelling is <strong>${esc(it.w)}</strong>.`,
      );
      say(it.w, false);
      bindNext();
    };
  }

  /* ---------- END ---------- */
  // one review entry: Help taps (in a sentence, the words they were on), what was written, the right spelling
  function reviewLines(m) {
    const out = [];
    if (m.help)
      out.push(
        `💡 Help tapped ${m.help} ${m.help === 1 ? "time" : "times"}` +
          (m.helpWords
            ? ": " +
              m.helpWords.map(([w, n]) => `<em>${esc(w)}</em> ×${n}`).join(", ")
            : ""),
      );
    if (m.your) out.push(`You wrote: <s>${esc(m.your)}</s>`);
    if (m.right) out.push(`Right spelling: <em>${esc(m.right)}</em>`);
    return out;
  }
  function end() {
    const pct = Math.round((S.score / Math.max(1, S.max)) * 100);
    const st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const msg =
      pct === 100
        ? "Perfect spelling!"
        : pct >= 90
          ? "Excellent!"
          : pct >= 70
            ? "Good work! Practise the words below."
            : "Keep practising. Try the Learn cards, then play again.";
    app.innerHTML = `<section class="card pop">
  <span class="eyebrow">${MODE_NAME[S.mode]} · your score</span>
  <div class="big-score">${S.score}<small> / ${S.max} points</small></div>
  <div class="stars">${[0, 1, 2].map((i) => star(i < st)).join("")}</div>
  <h2>${pct}% · ${msg}</h2>
  <div class="row"><button class="btn big" id="againBtn" type="button">Play again</button><button class="btn ghost" id="modesBtn" type="button">Other modes</button></div>
</section>
${S.miss.length ? `<section class="card"><h3>Let's review (${S.miss.length})</h3><ul class="review">${S.miss.map((m) => `<li><div class="q">${esc(m.q)}</div><div class="a">${reviewLines(m).join("<br>")}</div></li>`).join("")}</ul></section>` : ""}`;
    document.getElementById("againBtn").onclick = () =>
      startMode(S.mode, S.kind);
    document.getElementById("modesBtn").onclick = home;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  home();
})();
