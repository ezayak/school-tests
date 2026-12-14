/* =====================================================================
   Arabic lessons engine (Grade 3 · Term 1).
   One engine for every lesson. A lesson page sets <body data-view="lesson">
   or data-view="exercises" and loads its data file (lesson-N.js) first.
   The lesson list page (index.html) uses data-view="list" with lessons.js.
   ===================================================================== */
(function () {
  const app = document.getElementById("app");
  const VIEW = document.body.dataset.view || "lesson";
  const L = window.LESSON || {};
  // a lesson can have several texts: L.stories=[{title,en,uk,kind,intro,parts}]; older lessons use L.story + L.intro
  const STORIES =
    L.stories ||
    (L.story
      ? [
          {
            title: L.title,
            en: L.en,
            uk: L.uk,
            intro: L.intro,
            parts: L.story.parts,
            video: L.story.video,
          },
        ]
      : []);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const shuf = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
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
  const KEY = "ar3-l" + (L.n || 0) + "-";
  let tr = store.get("ar3-tr", "en");
  let trOpen = false; // the translation choice under the 🌐 button is open
  if (!["off", "en", "uk"].includes(tr)) tr = "en";
  const HARAKAT = /[ً-ٰٟـ]/g; // tashkeel + tatweel
  const bare = (s) => String(s).replace(HARAKAT, "");
  // a typed answer is checked without tashkeel, alef forms or a leading ال
  const normAr = (w) =>
    bare(w)
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^ء-ي]/g, "")
      .replace(/^ال/, "");
  // "الْغَدْر – الْخِيَانَة": a dictionary entry with two accepted words
  const alts = (s) => String(s).split(/\s+[–-]\s+/);
  const PUNCT = /^([«»"“”(]*)(.*?)([«»"“”)،,.؛;:؟?!]*)$/;
  const bolt =
    '<svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M9 1L3 9h4l-1 6 6-8H8z" fill="#1B2440"/></svg>';

  /* ---------- voice: Google's online voice while online, the device's Arabic voice only offline
     (the Arabic voice installed on the parent's tablet does not speak) ---------- */
  const TTS = "speechSynthesis" in window;
  let voice = null;
  function pickVoice() {
    if (!TTS) return;
    voice =
      speechSynthesis
        .getVoices()
        .find((v) => v.lang.toLowerCase().startsWith("ar")) || null;
  }
  if (TTS) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  const canSpeak = () => !!voice || navigator.onLine;
  const TTS_URL =
    "https://translate.google.com/translate_tts?ie=UTF-8&tl=ar&client=tw-ob&q=";
  const player = new Audio();
  let parts = [],
    reading = false,
    paused = false,
    onWord = null;
  function chunks(t) {
    const out = [];
    let s = t.replace(/\n/g, ". ").trim();
    while (s.length > 180) {
      let k = Math.max(
        ...[".", "،", "؛", "؟", "!", ":"].map((c) => s.lastIndexOf(c, 180)),
      );
      if (k < 40) k = s.lastIndexOf(" ", 180);
      if (k < 1) k = 180;
      out.push(s.slice(0, k + 1).trim());
      s = s.slice(k + 1).trim();
    }
    if (s) out.push(s);
    return out;
  }
  function hush() {
    try {
      TTS && speechSynthesis.cancel();
    } catch (e) {}
    parts = [];
    reading = false;
    paused = false;
    player.pause();
    if (onWord) onWord(-1);
  }
  function pauseVoice() {
    paused = true;
    try {
      TTS && speechSynthesis.pause();
    } catch (e) {}
    player.pause();
  }
  function resumeVoice() {
    paused = false;
    try {
      TTS && speechSynthesis.resume();
    } catch (e) {}
    if (reading) player.play().catch(() => {});
  }
  function sayOnline(text, slow) {
    parts = chunks(text);
    reading = true;
    const rate = slow ? 0.7 : 1;
    const nextPart = () => {
      const t = parts.shift();
      if (!t) {
        reading = false;
        if (onWord) onWord(-1);
        return;
      }
      player.src = TTS_URL + encodeURIComponent(t);
      player.defaultPlaybackRate = player.playbackRate = rate;
      player.play().catch(() => {});
    };
    player.onended = nextPart;
    nextPart();
  }
  // say(text, slow, boundary): boundary(charIndex) is called while the device voice reads (for word highlighting)
  function say(text, slow, boundary) {
    hush();
    if (!text) return;
    if (navigator.onLine) sayOnline(text, slow);
    else if (voice) {
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = voice.lang;
        u.voice = voice;
        u.rate = slow ? 0.55 : 0.8;
        if (boundary) {
          u.onboundary = (e) => {
            if (e.name === "word" || e.name === undefined)
              boundary(e.charIndex);
          };
          u.onend = () => boundary(-1);
        }
        speechSynthesis.speak(u);
      } catch (e) {}
    }
  }
  const speakable = (s) =>
    String(s).replace(/_{2,}/g, "…").replace(/[«»]/g, "");
  const noVoiceNote = () =>
    canSpeak()
      ? ""
      : '<p class="note">No Arabic voice on this device and no internet, so listening is not available right now.</p>';

  /* ---------- shared bits ---------- */
  const trSeg = () =>
    `<div class="og"><span class="lab">Translation</span><div class="seg" role="group" aria-label="Translation">${[
      ["off", "Off"],
      ["en", "EN"],
      ["uk", "UA"],
    ]
      .map(
        ([k, n]) =>
          `<button type="button" id="tr-${k}" data-tr="${k}" aria-pressed="${tr === k}">${n}</button>`,
      )
      .join("")}</div></div>`;
  function bindTr(redraw) {
    app.querySelectorAll("[data-tr]").forEach(
      (b) =>
        (b.onclick = () => {
          tr = b.dataset.tr;
          store.set("ar3-tr", tr);
          redraw();
        }),
    );
  }
  const trText = (o) => (tr === "off" || !o ? "" : o[tr] || "");
  // it.at = {en, uk}: the translation of an exercise's answer (open: the model answer, tf: the explanation x, mc: the right answer)
  const atHTML = (it) =>
    trText(it.at) ? `<p class="qhelp">${esc(trText(it.at))}</p>` : "";
  const fbHTML = (ok, html, last) =>
    `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? pick(["أَحْسَنْتَ! Well done!", "مُمْتَاز! Excellent!", "صَحِيح! Correct!"]) : "Not quite."}</b><span>${html}</span></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn next" id="nextBtn" type="button">${last ? "See my score" : "Next"}</button></div>`;
  function star(on) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" width="44" height="44"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" fill="${on ? "var(--hl)" : "var(--card)"}" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }
  function scoreCard(score, max, miss, again, back, label) {
    const pct = Math.round((score / Math.max(1, max)) * 100),
      st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const msg =
      pct === 100
        ? "Perfect! مُمْتَاز"
        : pct >= 90
          ? "Excellent!"
          : pct >= 70
            ? "Good work!"
            : pct >= 50
              ? "Not bad, practise a bit more."
              : "Keep practising!";
    return `<section class="card pop"><span class="eyebrow">${esc(label || "Your score")}</span>
    <div class="big-score">${score}<small> / ${max}</small></div><div class="stars">${[0, 1, 2].map((i) => star(i < st)).join("")}</div><h2>${pct}% · ${msg}</h2>
    <div class="row"><button class="btn big" id="againBtn" type="button">Play again</button><button class="btn ghost" id="backBtn" type="button">${esc(back)}</button></div></section>
    ${miss.length ? `<section class="card"><h3>Let's review (${miss.length})</h3><ul class="review">${miss.map((m) => `<li><div class="q ar" dir="rtl">${esc(m.q)}</div><div class="a">${m.your ? `You chose: <s class="ar">${esc(m.your)}</s><br>` : ""}Right answer: <em class="ar">${esc(m.right)}</em></div></li>`).join("")}</ul></section>` : ""}`;
  }
  const PAIRC = [
    "var(--ke)",
    "var(--pe)",
    "var(--cool)",
    "var(--heat)",
    "var(--green)",
    "var(--ink)",
  ];
  // generic tap-to-match: left items {html, i}, right items {html, i}; done(gotCount, pairsMap)
  function matchUI(host, left, right, onDone, opts = {}) {
    const pair = {};
    let sel = null,
      checked = false;
    host.innerHTML = `<p class="hint">Tap one on the right side, then its partner. Tap again to undo.</p>
    <div class="match" dir="rtl"><div class="mcol" id="colL"></div><div class="mcol" id="colR"></div></div>
    <div id="fbx" style="margin-top:18px"><div class="row" style="justify-content:flex-end"><button class="btn" id="checkBtn" type="button" disabled>Check</button></div></div>`;
    const colL = host.querySelector("#colL"),
      colR = host.querySelector("#colR");
    function draw() {
      colL.innerHTML = left
        .map((l, k) => {
          const p = pair[l.i] !== undefined;
          const ok = checked && pair[l.i] === l.i;
          const cls = checked ? (ok ? "ok" : "no") : sel === l.i ? "sel" : "";
          return `<button type="button" class="mi ${opts.lcls || ""} ${cls}" id="ml-${k}" data-l="${l.i}" ${checked ? "disabled" : ""}><span class="tx">${l.html}${checked && !ok ? `<span class="fix ar">→ ${right.find((r) => r.i === l.i).plain}</span>` : ""}</span>${p ? `<span class="tag" style="background:${PAIRC[k % PAIRC.length]}">${k + 1}</span>` : ""}</button>`;
        })
        .join("");
      colR.innerHTML = right
        .map((r, k) => {
          const li = Object.keys(pair).find((x) => pair[x] === r.i);
          const lk = li !== undefined ? left.findIndex((x) => x.i === +li) : -1;
          const cls =
            checked && li !== undefined ? (+li === r.i ? "ok" : "no") : "";
          return `<button type="button" class="mi ${opts.rcls || ""} ${cls}" id="mr-${k}" data-r="${r.i}" ${checked ? "disabled" : ""}><span class="tx">${r.html}</span>${lk >= 0 ? `<span class="tag" style="background:${PAIRC[lk % PAIRC.length]}">${lk + 1}</span>` : ""}</button>`;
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
            if (opts.sayL) opts.sayL(li);
            draw();
          }),
      );
      colR.querySelectorAll("[data-r]").forEach(
        (b) =>
          (b.onclick = () => {
            const ri = +b.dataset.r;
            const owner = Object.keys(pair).find((x) => pair[x] === ri);
            if (opts.sayR) opts.sayR(ri);
            if (sel === null) {
              if (owner !== undefined) {
                delete pair[owner];
                draw();
              }
              return;
            }
            if (owner !== undefined) delete pair[owner];
            pair[sel] = ri;
            sel = null;
            draw();
          }),
      );
      const cb = host.querySelector("#checkBtn");
      if (cb) cb.disabled = Object.keys(pair).length < left.length;
    }
    draw();
    host.querySelector("#checkBtn").onclick = () => {
      checked = true;
      let got = 0;
      left.forEach((l) => {
        if (pair[l.i] === l.i) got++;
      });
      draw();
      onDone(got, pair);
    };
  }

  /* =====================================================================
   LESSON LIST (index.html)
   ===================================================================== */
  function listView() {
    const LS = window.LESSONS || [],
      TS = window.TESTS || [],
      HW = window.HOMEWORK || [],
      // Arabic reading (arabic-reading/lessons.js), shared by the Grade 3 and Grade 4 hubs
      RD = window.READING || [],
      RG = window.READING_GAMES || [];
    const card = (l, label, arLabel) =>
      `<a class="lesson" href="${esc(l.path)}"><img src="${esc(l.cover)}" alt=""><span class="in"><span class="n">${label} ${l.n} · ${arLabel} ${esc(l.nAr || "")}</span><span class="t ar" dir="rtl">${esc(l.title)}</span><span class="e">${esc(l.en)}</span><span class="parts">${esc(l.note || "")}</span></span></a>`;
    // another subject's list page sets window.LIST_HEAD (same keys)
    const LH = window.LIST_HEAD || {
      eyebrow: "Grade 3 · اللغة العربية",
      grade: 3,
      p: "Arabic",
      k: "Lessons",
      howto:
        "Pick a lesson. Each lesson has the story to read and listen to, the new words, opposites and plurals, and the exercises from the book.",
    };
    app.innerHTML = `<section class="hub-head">
    <div class="topbar"><a class="back" href="../../../index.html">← All games</a><span class="eyebrow">${esc(LH.eyebrow)}</span></div>
    <h1 class="hero-title"><span class="p">${esc(LH.p)}</span> <span class="k">${esc(LH.k)}</span></h1>
  </section>
  <div id="secs"></div>`;
    // a card of arabic-reading/: its path from this hub, with ?g=<grade> so its back link comes back here
    const readingCard = (l) => ({
      ...l,
      path: window.READING_BASE + l.path + "?g=" + (LH.grade || 3),
      cover: window.READING_BASE + l.cover,
    });
    // the side bar (Kit.sideNav) names the open section; a list that is empty has no button
    const sec = (k, ic, t, ar, list, html) =>
      list.length && {
        k,
        ic,
        t,
        ar,
        n: list.length,
        html: `<div class="lessons">${html}</div>`,
      };
    // LIST_HEAD.units (SS Arabic): one section per unit instead of "Lessons", [{u, ic, t, ar}];
    // a lesson goes in the section whose u is its unit; "More lessons…" under the last unit only;
    // an entry's optional label [en, ar] replaces "Lesson" / "الدرس" on its card (a unit review)
    const units = (LH.units || []).map((x, i, a) =>
      sec(
        "unit-" + x.u,
        x.ic,
        x.t,
        x.ar,
        LS.filter((l) => l.unit === x.u),
        LS.filter((l) => l.unit === x.u)
          .map((l) => card(l, ...(l.label || ["Lesson", "الدرس"])))
          .join(""),
      ),
    );
    Kit.sideNav(document.getElementById("secs"), [
      ...(LH.units
        ? units
        : [
            sec(
              "lessons",
              "📖",
              LH.k,
              LH.ar || "الدُّرُوسُ",
              LS,
              LS.map((l) => card(l, "Lesson", "الدرس")).join(""),
            ),
          ]),
      sec(
        "tests",
        "📝",
        "Tests",
        "الِاخْتِبَارَاتُ",
        TS,
        TS.map((l) => card(l, "Test", "الاختبار")).join(""),
      ),
      sec(
        "homework",
        "🏠",
        "Homework",
        "الْوَاجِبَاتُ",
        HW,
        // an entry that is not one lesson's homework (a unit review) names itself: label: [en, ar]
        HW.map((l) =>
          card(l, ...(l.label || ["Homework · Lesson", "وَاجِبُ الدَّرْسِ"])),
        ).join(""),
      ),
      // a reading card opens with ?g=<grade>, so its back link comes back to this hub
      sec(
        "reading",
        "🔤",
        "Reading",
        "الْقِرَاءَةُ",
        RD,
        RD.map((l) => card(readingCard(l), "Step", "الْخُطْوَةُ")).join(""),
      ),
      sec(
        "games",
        "🎮",
        "Reading games",
        "أَلْعَابُ الْقِرَاءَةِ",
        RG,
        RG.map((l) => card(readingCard(l), "Game", "اللُّعْبَةُ")).join(""),
      ),
    ]);
  }

  /* =====================================================================
   LESSON PAGE: tabs Story · Words · Opposites & plurals · Exercises
   ===================================================================== */
  // a test page sets L.tabs: one tab per group, {k, ic, t, ar, story} = that text + the exercises with tab: k
  const TABS = L.tabs || [
    { k: "story", ic: "📖", t: "Story", ar: "القصة" },
    { k: "words", ic: "🗂", t: "Words", ar: "الكلمات" },
    {
      k: "opp",
      ic: "🔄",
      t: "Opposites & plurals",
      short: "Pl / Op",
      ar: "مضاد وجمع",
    },
    { k: "ex", ic: "✏️", t: "Exercises", short: "Tasks", ar: "التدريبات" },
  ];
  let tab = store.get(KEY + "tab", TABS[0].k);
  if (!TABS.some((t) => t.k === tab)) tab = TABS[0].k;
  // L.groups (a page with many parts, e.g. a revision): [{k, ic, t, short, ar, tabs: [part keys]}]. The big switch shows the groups;
  // a group with more than one part lists its parts on the left, like the English sections. grp = the group of the open part.
  const GROUPS = L.groups || null;
  let grp = null;
  let part = 0,
    story = null; // story=null → show the list of texts
  function lessonView() {
    hush();
    closePop();
    grp = GROUPS && GROUPS.find((g) => g.tabs.includes(tab));
    if (grp) store.set(KEY + "grp-" + grp.k, tab);
    // the start of the lesson: no frame; back to the lesson list and the translation switch on top,
    // then the parts (Story · Words · … or a test's groups) as one big switch, the panel on the page below it
    const links = L.links || [
      ["../../../index.html", "← All games"],
      ["index.html", "Arabic lessons"],
    ];
    const [hubHref, hubName] = links[links.length - 1];
    app.innerHTML = `<section class="les-start">
    <div class="les-bar"><a class="back" href="${esc(hubHref)}">← ${esc(hubName.replace(/^← /, ""))}</a><div class="les-snd"><button type="button" class="back" id="trBtn" aria-expanded="${trOpen}" aria-label="Translation">🌐 ${{ off: "Off", en: "EN", uk: "UA" }[tr] || "EN"}</button>${trOpen ? `<div class="snd-pop">${trSeg()}</div>` : ""}</div></div>
    <div class="les-head">${L.cover ? `<img src="${esc(L.cover)}" alt="">` : `<span class="les-ic" aria-hidden="true">${esc(L.ic || "📖")}</span>`}<div><span class="eyebrow ar" dir="rtl">${esc(L.unit || "")}</span><h1 class="les-title ar" dir="rtl">${esc(L.title)}</h1><div class="les-sub">${esc(tr === "uk" ? L.uk : L.en)}</div></div></div>
    <div class="les-parts" role="group" aria-label="Lesson part">${(GROUPS || TABS).map((t) => `<button type="button" id="${GROUPS ? "grp" : "tab"}-${t.k}" ${GROUPS ? `data-grp="${t.k}" aria-pressed="${grp === t}"` : `data-tab="${t.k}" aria-pressed="${tab === t.k}"`}><span class="pi" aria-hidden="true">${t.ic}</span><span class="pt"><b><span class="tl">${esc(t.t)}</span><span class="ts">${esc(t.short || t.t)}</span></b><small class="ar">${t.ar}</small></span></button>`).join("")}</div>
    ${
      grp && grp.tabs.length > 1
        ? `<div class="sec-wrap"><div class="secs side" role="group" aria-label="${esc(grp.t)}">${grp.tabs
            .map((k) => TABS.find((t) => t.k === k))
            .map(
              (t) =>
                `<button type="button" class="sec" id="tab-${t.k}" data-tab="${t.k}" aria-pressed="${tab === t.k}"><span class="se" aria-hidden="true">${t.ic}</span><span class="tt">${esc(t.t)}<span class="tp ar" dir="rtl">${t.ar}</span></span></button>`,
            )
            .join("")}</div><div class="les-panel" id="panel"></div></div>`
        : `<div class="les-panel" id="panel"></div>`
    }
  </section>`;
    Kit.tabRow(app.querySelector(".secs.side"));
    bindTr(lessonView);
    document.getElementById("trBtn").onclick = () => {
      trOpen = !trOpen;
      lessonView();
    };
    app
      .querySelectorAll("[data-tab]")
      .forEach((b) => (b.onclick = () => goTab(b.dataset.tab)));
    // a group: back to the part last open in it (or its first part)
    app.querySelectorAll("[data-grp]").forEach(
      (b) =>
        (b.onclick = () => {
          const g = GROUPS.find((x) => x.k === b.dataset.grp);
          const last = store.get(KEY + "grp-" + g.k, g.tabs[0]);
          goTab(g.tabs.includes(last) ? last : g.tabs[0]);
        }),
    );
    const P = document.getElementById("panel");
    // while a text, a game or an exercise is open, the lesson's picture and title are hidden (only "← Lessons", 🌐 and the big
    // switch stay on top), so it fits a landscape tablet; back in a list, they show again. Watched on every change inside the panel
    // (a test's or revision's exercises are drawn in a box inside it).
    const top = app.querySelector(".les-start");
    // A tab of a test, homework or revision page (L.tabs) that shows a text counts as open from the start (Religion and
    // Arabic revisions, tests); a Story tab only once a text is chosen; any tab while a game or an exercise runs.
    const T0 = TABS.find((t) => t.k === tab);
    const textTab =
      L.tabs && !["story", "verse"].includes(tab) && T0.story != null;
    const sync = () => {
      const on = !!(
        textTab ||
        (tab === "story" && story !== null) ||
        (wstate && wstate.mode) ||
        ostate ||
        vstate ||
        xs
      );
      if (on !== top.classList.contains("les-open")) {
        top.classList.toggle("les-open", on);
        if (on) scrollTo(0, 0);
      }
      // the address names the open tab and its exercise or game (Kit.link, the 🔗 button copies it): "#ex/t3", "#words/match"
      const k = xs
        ? xs.sec.k
        : (wstate && wstate.mode) ||
          (ostate && ostate.k) ||
          (vstate && vstate.mode);
      if (window.Kit && Kit.link) Kit.link.set(k ? tab + "/" + k : tab);
    };
    new MutationObserver(sync).observe(P, { childList: true, subtree: true });
    exHost = null;
    const T = TABS.find((t) => t.k === tab);
    // custom tabs named story or verse (a Religion lesson) get those panels; other custom tabs: a text + tasks
    if (L.tabs && !["story", "verse"].includes(T.k)) {
      // homework tabs may have no text: then only the tasks
      P.innerHTML = `<div id="tText"></div><div id="tEx"></div>`;
      if (T.story != null) {
        story = T.story;
        part = +store.get(KEY + "part-" + story, 0) || 0;
        storyPanel(P.querySelector("#tText"));
      }
      exHost = P.querySelector("#tEx");
      exView();
    } else if (tab === "story") storyPanel(P);
    else if (tab === "verse") versePanel(P);
    else if (tab === "words") wordsPanel(P);
    else if (tab === "ex") {
      exHost = P;
      exView();
    } else oppPanel(P);
  }
  function goTab(k) {
    tab = k;
    store.set(KEY + "tab", tab);
    wstate = null;
    ostate = null;
    vstate = null;
    story = null;
    xs = null;
    lessonView();
  }

  /* ---------- story ---------- */
  function tokens(text) {
    // [{pre, core, post, start}] with char offsets for read-along
    const out = [];
    let pos = 0;
    text.split(" ").forEach((raw) => {
      const m = raw.match(PUNCT) || ["", "", raw, ""];
      out.push({
        pre: m[1],
        core: m[2],
        post: m[3],
        start: pos + m[1].length,
        end: pos + m[1].length + m[2].length,
      });
      pos += raw.length + 1;
    });
    return out;
  }
  function gloss(core) {
    const g = (L.gloss || {})[core] || (L.gloss || {})[bare(core)];
    if (g) return g;
    const b = bare(core);
    const k = Object.keys(L.gloss || {}).find((x) => bare(x) === b);
    return k ? L.gloss[k] : null;
  }
  // L.tapq (tests): every word of a question and of its answer can be tapped, like in the story
  const tapHTML = (text) =>
    tokens(text)
      .map((t) =>
        /_{3,}/.test(t.core)
          ? `${esc(t.pre)}${esc(t.core).replace(/_{3,}/, '<span class="gap"></span>')}${esc(t.post)}`
          : /[ء-ي]/.test(t.core)
            ? `${esc(t.pre)}<span class="w">${esc(t.core)}</span>${esc(t.post)}`
            : esc(t.pre + t.core + t.post),
      )
      .join(" ");
  function bindTap(root) {
    root.querySelectorAll(".tapw .w").forEach(
      (s) =>
        (s.onclick = (e) => {
          e.stopPropagation();
          root
            .querySelectorAll(".tapw .w.on")
            .forEach((x) => x.classList.remove("on"));
          s.classList.add("on");
          showPop(s.textContent, gloss(s.textContent), () =>
            s.classList.remove("on"),
          );
        }),
    );
  }
  function storyList(P) {
    P.innerHTML = `<p class="tab-sub">Choose a text to read · <span class="ar">اخْتَرْ نَصًّا</span></p>
    <div class="texts">${STORIES.map((t, i) => {
      const at = +store.get(KEY + "part-" + i, 0) || 0;
      return `<button type="button" class="text" id="txt-${i}" data-t="${i}">${t.cover || t.parts[0].img ? `<img src="${esc(t.cover || t.parts[0].img)}" alt="">` : `<span class="ticon" aria-hidden="true">${esc(t.ic || "📖")}</span>`}<span class="in">${t.kind ? `<span class="kind">${esc(t.kind)}</span>` : ""}<span class="t ar" dir="rtl">${esc(t.title)}</span><span class="e">${esc(tr === "uk" ? t.uk : t.en)}</span><span class="parts">${t.parts.length} parts${at > 0 ? ` · continue from part ${at + 1}` : ""}</span></span></button>`;
    }).join("")}</div>`;
    P.querySelectorAll("[data-t]").forEach(
      (b) =>
        (b.onclick = () => {
          story = +b.dataset.t;
          part = +store.get(KEY + "part-" + story, 0) || 0;
          storyPanel(P);
        }),
    );
  }
  // a part's short summary in simple words (SS Arabic): p.sum = {ar: [points], en: [points], uk: [points]} (or one string each),
  // shown under the text in an open box, words tappable like the text, 🔊 reads the points
  const sumPts = (x) => (Array.isArray(x) ? x : x ? [x] : []);
  function sumHTML(sum) {
    if (!sum) return "";
    const t = tr === "off" ? [] : sumPts(sum[tr]);
    return `<details class="readp" open><summary>📌 In short · بِاخْتِصَارٍ</summary>${sumPts(
      sum.ar,
    )
      .map(
        (s, j) =>
          `<p class="ar tapw" dir="rtl" style="margin:6px 0">• ${tokens(s)
            .map(
              (w, i) =>
                `${esc(w.pre)}<span class="w" data-sum="${j}:${i}">${esc(w.core)}</span>${esc(w.post)}`,
            )
            .join(" ")}</p>`,
      )
      .join(
        "",
      )}<div class="audio"><button type="button" class="abtn" id="sumSay"><span class="e">🔊</span> Listen</button></div>${t.length ? `<ul class="trans">${t.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}</details>`;
  }
  function bindSum(sum) {
    if (!sum) return;
    const pts = sumPts(sum.ar);
    document.getElementById("sumSay").onclick = () => say(pts.join(" "));
    document.querySelectorAll("[data-sum]").forEach(
      (s) =>
        (s.onclick = (e) => {
          e.stopPropagation();
          const [j, i] = s.dataset.sum.split(":").map(Number);
          const w = tokens(pts[j])[i];
          s.classList.add("on");
          showPop(w.core, gloss(w.core), () => s.classList.remove("on"));
        }),
    );
  }
  function storyPanel(P) {
    if (story === null || !STORIES[story]) return storyList(P);
    const ST = STORIES[story],
      PS = ST.parts;
    if (part >= PS.length || part < 0) part = 0;
    const p = PS[part],
      tk = tokens(p.ar);
    // a test / homework tab: one text, no list; a text in several parts gets the arrows; the text can be folded (remembered) to make room for the questions
    const fixed = !!L.tabs && tab !== "story";
    const many = !fixed || PS.length > 1;
    const folded = fixed && store.get(KEY + "fold", "") === "1";
    const nextTab = TABS[TABS.findIndex((t) => t.k === tab) + 1];
    P.innerHTML = `${fixed ? `<details class="readp sttext"${folded ? "" : " open"}><summary>📖 The text · النَّصُّ${PS.length > 1 ? ` · part ${part + 1} of ${PS.length}` : ""}</summary>` : `<div class="sthead"><button type="button" class="abtn" id="stBack" aria-label="Back to the list of texts">← Texts</button><span class="sttitle ar" dir="rtl">${esc(ST.title)}</span>${ST.video ? `<button type="button" class="abtn vidbtn" id="vidBtn"${navigator.onLine === false ? " hidden" : ""}><span class="e">🎬</span> ${esc(ST.videoT || "Story video")}</button>` : ""}</div>`}
    ${ST.intro && part === 0 ? `<details class="readp"><summary>About this text · تمهيد</summary><p class="ar" dir="rtl" style="font-size:1.25rem;line-height:1.9;margin:8px 0">${esc(ST.intro.ar)}</p>${trText(ST.intro) ? `<p class="trans">${esc(trText(ST.intro))}</p>` : ""}</details>` : ""}
    <div class="part${p.img ? "" : " noimg"}">
      ${p.img ? `<div class="pic"><img src="${esc(p.img)}" alt=""></div>` : ""}
      <div style="display:flex;flex-direction:column;gap:12px;min-width:0">
        <span class="pchip"><span class="ar" dir="rtl">${esc(p.para)}</span>${many ? `<span>· Part ${part + 1} of ${PS.length}</span>` : ""}</span>
        <p class="story ar" dir="rtl" id="storyText">${tk.map((t, i) => `${esc(t.pre)}<span class="w" data-i="${i}">${esc(t.core)}</span>${esc(t.post)}`).join(" ")}</p>
        <div class="audio"><button type="button" class="abtn big" id="say1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="say2"><span class="e">🐢</span> Slowly</button><button type="button" class="abtn" id="pauseBtn"><span class="e">⏸</span> Pause</button><button type="button" class="abtn" id="stopBtn"><span class="e">⏹</span> Stop</button></div>
        ${noVoiceNote()}
        ${trText(p) ? `<p class="trans">${esc(trText(p))}</p>` : ""}
        <p class="hintline">Tap any word to see what it means.</p>
        ${sumHTML(p.sum)}
      </div>
    </div>
    ${
      many
        ? `<div class="nav" dir="rtl"><button type="button" class="btn ghost" id="prevBtn" ${part === 0 ? "disabled" : ""}><span class="na">→ السابق</span> <small>Back</small></button>
      <div class="dots" dir="rtl">${PS.map((_, i) => `<button type="button" id="dot-${i}" data-dot="${i}" aria-label="Part ${i + 1}" aria-current="${i === part}"></button>`).join("")}</div>
      ${part < PS.length - 1 ? `<button type="button" class="btn" id="nextPart"><span class="na">التالي ←</span> <small>Next</small></button>` : fixed ? `<span></span>` : story < STORIES.length - 1 ? `<button type="button" class="btn" id="nextText"><span class="na">النص التالي ←</span> <small>Next text</small></button>` : nextTab ? `<button type="button" class="btn" id="toNextTab"><span class="na">${esc(nextTab.ar)} ←</span> <small>${esc(nextTab.t)}</small></button>` : ""}</div>`
        : ""
    }${fixed ? "</details>" : ""}`;
    bindSum(p.sum);
    const txt = document.getElementById("storyText");
    const spans = [...txt.querySelectorAll(".w")];
    onWord = (ci) => {
      spans.forEach((s) => s.classList.remove("say"));
      if (ci < 0) return;
      const i = tk.findIndex((t) => ci >= t.start - 1 && ci < t.end);
      if (i >= 0) spans[i].classList.add("say");
    };
    const read = (slow) => {
      say(p.ar, slow, (ci) => onWord && onWord(ci));
      setPause(false);
    };
    document.getElementById("say1").onclick = () => read(false);
    document.getElementById("say2").onclick = () => read(true);
    const pb = document.getElementById("pauseBtn");
    const setPause = (isP) => {
      pb.innerHTML = isP
        ? '<span class="e">▶</span> Resume'
        : '<span class="e">⏸</span> Pause';
    };
    pb.onclick = () => {
      if (paused) {
        resumeVoice();
        setPause(false);
      } else {
        pauseVoice();
        setPause(true);
      }
    };
    document.getElementById("stopBtn").onclick = () => {
      hush();
      setPause(false);
    };
    spans.forEach(
      (s) =>
        (s.onclick = (e) => {
          e.stopPropagation();
          const t = tk[+s.dataset.i];
          spans.forEach((x) => x.classList.remove("on"));
          s.classList.add("on");
          showPop(t.core, gloss(t.core), () => s.classList.remove("on"));
        }),
    );
    const go = (i) => {
      part = i;
      store.set(KEY + "part-" + story, part);
      hush();
      closePop();
      storyPanel(P);
      P.scrollIntoView({ block: "nearest" });
    };
    if (fixed) {
      const fd = P.querySelector("details.sttext");
      fd.ontoggle = () => {
        store.set(KEY + "fold", fd.open ? "" : "1");
        if (!fd.open) hush();
      };
    }
    if (many) {
      document.getElementById("prevBtn").onclick = () =>
        part > 0 && go(part - 1);
      const nx = document.getElementById("nextPart");
      if (nx) nx.onclick = () => go(part + 1);
      P.querySelectorAll("[data-dot]").forEach(
        (b) => (b.onclick = () => go(+b.dataset.dot)),
      );
    }
    if (fixed) return;
    const vb = document.getElementById("vidBtn");
    if (vb) vb.onclick = () => showVideo(ST.video, ST.title);
    const nt = document.getElementById("nextText");
    if (nt)
      nt.onclick = () => {
        hush();
        closePop();
        story++;
        part = 0;
        storyPanel(P);
        P.scrollIntoView({ block: "nearest" });
      };
    document.getElementById("stBack").onclick = () => {
      hush();
      closePop();
      story = null;
      storyPanel(P);
    };
    const tw = document.getElementById("toNextTab");
    if (tw) tw.onclick = () => goTab(nextTab.k);
  }

  /* ---------- word pop-up ---------- */
  let popEl = null,
    popClose = null;
  function closePop() {
    if (popEl) {
      popEl.remove();
      popEl = null;
    }
    if (popClose) {
      popClose();
      popClose = null;
    }
  }
  function showPop(word, g, onClose) {
    closePop();
    popClose = onClose;
    popEl = document.createElement("div");
    popEl.className = "wpop";
    popEl.setAttribute("role", "dialog");
    popEl.innerHTML = `<div class="wa ar" dir="rtl">${esc(word)}</div>
    <div class="wt"><b>EN</b>${esc(g ? g[0] : "—")}</div><div class="wbtns"><button type="button" class="abtn" id="popSay" aria-label="Listen"><span class="e">🔊</span></button><button type="button" class="x" id="popX" aria-label="Close">✕</button></div>
    <div class="wt"><b>UA</b>${esc(g ? g[1] : "—")}</div><div class="wsave" id="popSave"></div>`;
    document.body.appendChild(popEl);
    popEl.querySelector("#popSay").onclick = () => say(word, true);
    popEl.querySelector("#popX").onclick = closePop;
    savePart(word, g);
  }
  // the word clipboard (Kit.saved, for My dictations): Add, and Clear while it holds Arabic words
  function savePart(word, g) {
    const box = popEl && popEl.querySelector("#popSave");
    if (!box) return;
    // the buttons are drawn again on a tap: the page's click (outside the pop-up → close) must not see it
    box.onclick = (e) => e.stopPropagation();
    const S = Kit.saved;
    const n = S.list("ar").length;
    const inIt = S.has("ar", word);
    box.innerHTML = `<button type="button" class="abtn" id="popAdd"${inIt ? " disabled" : ""}>${inIt ? "✓ In clipboard" : "📋 Add to clipboard"}</button>${n ? `<button type="button" class="abtn" id="popClear">🧹 Clear clipboard (${n})</button>` : ""}`;
    box.querySelector("#popAdd").onclick = () => {
      const tr = {};
      if (g && g[0]) tr.en = g[0];
      if (g && g[1]) tr.uk = g[1];
      if (!S.add("ar", word, tr))
        return void (box.querySelector("#popAdd").textContent =
          "No room on this device");
      savePart(word, g);
    };
    const c = box.querySelector("#popClear");
    if (c)
      c.onclick = () => {
        S.clear("ar");
        savePart(word, g);
      };
  }
  /* ---------- the school's YouTube video of a text (L.story.video / stories[i].video: the video id),
     in a popup over the page; the button shows only while online ---------- */
  function showVideo(id, title) {
    hush();
    closePop();
    const v = document.createElement("div");
    v.className = "vpop";
    v.setAttribute("role", "dialog");
    // the page sends no referrer (Google voice), but YouTube's player needs one to play
    v.innerHTML = `<div class="vpop-in"><div class="vpop-bar"><b class="ar" dir="rtl">🎬 ${esc(title)}</b><button type="button" class="x" aria-label="Close">✕</button></div>
    <div class="vpop-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1" title="Story video" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></div>`;
    const close = () => {
      v.remove();
      document.body.classList.remove("vopen");
      removeEventListener("keydown", esc_);
    };
    const esc_ = (e) => e.key === "Escape" && close();
    v.querySelector(".x").onclick = close;
    v.onclick = (e) => e.target === v && close();
    addEventListener("keydown", esc_);
    document.body.appendChild(v);
    document.body.classList.add("vopen");
  }
  const vidNet = () =>
    document
      .querySelectorAll(".vidbtn")
      .forEach((b) => (b.hidden = navigator.onLine === false));
  addEventListener("online", vidNet);
  addEventListener("offline", vidNet);
  document.addEventListener("click", (e) => {
    if (
      popEl &&
      !popEl.contains(e.target) &&
      !(e.target.classList && e.target.classList.contains("w"))
    )
      closePop();
  });

  // build a word from its letters, right to left: the letters, line and Check button are added to P;
  // onCheck(ok, mine) once the line is checked (the caller fills #fbx)
  // letters to add to a word's tiles so the bank has n: first the ones that look like its letters, then any others
  const LOOK = {
    ا: "لأ",
    أ: "اإ",
    إ: "أا",
    ب: "تثني",
    ت: "بثني",
    ث: "بتني",
    ج: "حخ",
    ح: "جخ",
    خ: "جح",
    د: "ذر",
    ذ: "دز",
    ر: "زد",
    ز: "رذ",
    س: "شص",
    ش: "سص",
    ص: "ضس",
    ض: "صط",
    ط: "ظض",
    ظ: "طض",
    ع: "غ",
    غ: "عف",
    ف: "قغ",
    ق: "فك",
    ك: "قل",
    ل: "كا",
    م: "ن",
    ن: "بتي",
    ه: "ةم",
    ة: "هت",
    و: "رد",
    ي: "بنت",
    ى: "ي",
  };
  function fillers(word, n) {
    const has = new Set(word),
      out = [];
    const add = (c) => {
      if (out.length < n - word.length && !has.has(c) && !out.includes(c))
        out.push(c);
    };
    shuf(word.flatMap((c) => [...(LOOK[c] || "")])).forEach(add);
    shuf([..."ابتثجحخدذرزسشصضطظعغفقكلمنهوي"]).forEach(add);
    return out;
  }
  // build a word: its letters (without harakat) are tiles to drag or tap onto the line (Kit.dragTiles), and the letters
  // on the line are shown joined above it, so the child sees them connect. onCheck(ok, mine) after Check.
  function lettersUI(P, word, onCheck) {
    const target = bare(word);
    let bank = shuf([...target].map((t) => ({ t })));
    for (let k = 0; k < 6 && bank.map((b) => b.t).join("") === target; k++)
      bank = shuf(bank);
    P.insertAdjacentHTML(
      "beforeend",
      `
      <div class="joined" dir="rtl" id="prev" aria-hidden="true"></div>
      <div class="line" dir="rtl" id="line"></div><div class="bank" dir="rtl" id="bank" style="margin-top:12px"></div>
      <p class="hint">Drag the letters onto the line in order, or tap them. Tap a placed letter to take it back.</p>
      <div id="fbx"><div class="row" style="justify-content:center"><button class="btn" id="checkBtn" type="button" disabled>Check my word</button></div></div>`,
    );
    const Ln = P.querySelector("#line"),
      cb = P.querySelector("#checkBtn");
    const T = Kit.dragTiles(Ln, P.querySelector("#bank"), bank, {
      cls: "ar letter",
      ph: "Letters go here",
      joined: P.querySelector("#prev"),
      onChange: (_, b) => (cb.disabled = b.length > 0),
    });
    cb.onclick = () => {
      const mine = T.line.map((w) => w.t).join(""),
        ok = mine === target;
      T.lock();
      Ln.classList.add(ok ? "ok" : "no");
      onCheck(ok, mine);
    };
  }

  // a typed answer: input, Check (try again when wrong) and Show the answer, put in A;
  // done(ok, typed) once the word is right or the answer is shown (checked with normAr)
  function typeUI(A, answers, done) {
    A.innerHTML = `<div class="ansrow"><input type="text" class="ansin ar" id="ansIn" dir="rtl" lang="ar" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button type="button" class="btn" id="checkBtn">Check</button></div>
      <p class="note" id="tryNote"></p><div class="row"><button type="button" class="btn ghost" id="showA">Show the answer</button></div>`;
    const inp = A.querySelector("#ansIn"),
      fin = (ok) => {
        inp.disabled = true;
        inp.classList.add(ok ? "right" : "wrong");
        A.querySelector(".row").remove();
        A.querySelector("#checkBtn").remove();
        A.querySelector("#tryNote").remove();
        done(ok, inp.value);
      };
    const check = () => {
      const v = normAr(inp.value);
      if (!v) return inp.focus();
      if (answers.some((w) => normAr(w) === v)) return fin(true);
      inp.classList.remove("wrong");
      void inp.offsetWidth;
      inp.classList.add("wrong");
      A.querySelector("#tryNote").textContent =
        "Not quite. Try again, or show the answer.";
    };
    A.querySelector("#checkBtn").onclick = check;
    inp.onkeydown = (e) => {
      if (e.key === "Enter") check();
    };
    inp.oninput = () => inp.classList.remove("wrong");
    A.querySelector("#showA").onclick = () => fin(false);
  }

  /* ---------- words ---------- */
  // only the story words: words with set "opp" / "plural" give the pictures of the pair cards (Opposites & plurals tab)
  const W = () => (L.words || []).filter((w) => (w.set || "story") === "story");
  let wstate = null;
  const picHTML = (w) =>
    w.img ? `<img src="${esc(w.img)}" alt="">` : esc(w.ic || "❓");
  const meaningHTML = (w) =>
    tr === "off"
      ? ""
      : `<div class="meaning">${esc(tr === "uk" ? w.uk : w.en)}</div>`;
  function wordsPanel(P) {
    if (wstate && wstate.mode) return wordsGame(P);
    const MODES = [
      {
        k: "cards",
        ic: "📇",
        t: "Flash cards",
        d: "Picture, Arabic word and meaning",
      },
      {
        k: "match",
        ic: "🧩",
        t: "Match",
        d: "Match each picture to its Arabic word",
      },
      {
        k: "build",
        ic: "🔤",
        t: "Build the word",
        d: "Put the Arabic letters in order",
      },
      {
        k: "listen",
        ic: "🎧",
        t: "Listen & choose",
        d: "Hear the word, tap its picture",
      },
    ];
    P.innerHTML = `<p class="tab-sub">${W().length} words from the lesson · <span class="ar">كَلِمَاتُ الدَّرْسِ</span></p>
    <div class="modes">${MODES.map((m) => `<button type="button" class="mode" id="wm-${m.k}" data-m="${m.k}"><span class="mi-ic">${m.ic}</span><b>${m.t}</b><small>${m.d}</small></button>`).join("")}</div>${noVoiceNote()}`;
    P.querySelectorAll("[data-m]").forEach(
      (b) =>
        (b.onclick = () => {
          wstate = { mode: b.dataset.m, i: 0, score: 0, miss: [] };
          if (wstate.mode === "match") {
            const w = shuf(W());
            wstate.rounds = [];
            for (let i = 0; i < w.length; i += 5)
              wstate.rounds.push(w.slice(i, i + 5));
            if (wstate.rounds.length > 1 && wstate.rounds.at(-1).length < 3) {
              const l = wstate.rounds.pop();
              wstate.rounds.at(-1).push(...l);
            }
            wstate.max = W().length;
          } else {
            wstate.list = wstate.mode === "cards" ? W().slice() : shuf(W());
            wstate.max = wstate.list.length;
          }
          wordsGame(P);
        }),
    );
  }
  function wHud(label) {
    const n =
      wstate.mode === "match" ? wstate.rounds.length : wstate.list.length;
    const pct = Math.round((wstate.i / n) * 100);
    return `<div class="hud"><button type="button" class="abtn" id="wBack" aria-label="Back to word games">←</button><span class="qnum">${label}</span><div class="meter"><i style="width:${pct}%"></i></div>${wstate.mode === "cards" ? "" : `<span class="score">${bolt}<b id="pts">${wstate.score}</b></span>`}</div>`;
  }
  function wordsGame(P) {
    hush();
    const back = () => {
      wstate = null;
      wordsPanel(P);
    };
    const nextW = () => {
      wstate.i++;
      const n =
        wstate.mode === "match" ? wstate.rounds.length : wstate.list.length;
      if (wstate.i >= n) {
        P.innerHTML = scoreCard(
          wstate.score,
          wstate.max,
          wstate.miss,
          0,
          "Other word games",
          "Words · " + wstate.mode,
        );
        P.querySelector("#againBtn").onclick = () => {
          const m = wstate.mode;
          wstate = null;
          wordsPanel(P);
          P.querySelector(`[data-m="${m}"]`).click();
        };
        P.querySelector("#backBtn").onclick = back;
        return;
      }
      wordsGame(P);
    };
    const m = wstate.mode;
    if (m === "cards") {
      const n = wstate.list.length;
      if (wstate.i < 0) wstate.i = n - 1;
      if (wstate.i >= n) wstate.i = 0;
      const w = wstate.list[wstate.i];
      const show = store.get("ar3-showw", "1") === "1";
      P.innerHTML = `${wHud(`Card ${wstate.i + 1} of ${n}`)}
      <div class="seg" role="group" aria-label="Show word" style="align-self:center"><button type="button" id="sw-1" data-sw="1" aria-pressed="${show}">Picture + word</button><button type="button" id="sw-0" data-sw="0" aria-pressed="${!show}">Picture only</button></div>
      <div class="wcard"><div class="bigpic">${picHTML(w)}</div>
      <div id="wbox">${show ? `<div class="bigword ar" dir="rtl">${esc(w.ar)}</div>` : `<button type="button" class="hiddenw" id="reveal">Tap to see the word</button>`}</div>
      ${meaningHTML(w)}
      <div class="audio"><button type="button" class="abtn big" id="s1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="s2"><span class="e">🐢</span> Slowly</button></div></div>
      <div class="nav" dir="rtl"><button type="button" class="btn ghost" id="pv"><span class="na">→ السابق</span> <small>Back</small></button><button type="button" class="btn" id="nx"><span class="na">التالي ←</span> <small>Next</small></button></div>`;
      P.querySelectorAll("[data-sw]").forEach(
        (b) =>
          (b.onclick = () => {
            store.set("ar3-showw", b.dataset.sw);
            wordsGame(P);
          }),
      );
      const rv = P.querySelector("#reveal");
      if (rv)
        rv.onclick = () => {
          P.querySelector("#wbox").innerHTML =
            `<div class="bigword ar" dir="rtl">${esc(w.ar)}</div>`;
          say(w.ar);
        };
      P.querySelector("#s1").onclick = () => say(w.ar);
      P.querySelector("#s2").onclick = () => say(w.ar, true);
      P.querySelector("#pv").onclick = () => {
        wstate.i--;
        wordsGame(P);
      };
      P.querySelector("#nx").onclick = () => {
        wstate.i++;
        wordsGame(P);
      };
      P.querySelector("#wBack").onclick = back;
      return;
    }
    if (m === "match") {
      const round = wstate.rounds[wstate.i];
      P.innerHTML = `${wHud(`Round ${wstate.i + 1} of ${wstate.rounds.length}`)}<span class="qtype mt">Match · ${round.length} points</span><div id="mhost"></div>`;
      P.querySelector("#wBack").onclick = back;
      const left = shuf(
        round.map((w, i) => ({
          i,
          html: `<span class="pic">${picHTML(w)}</span>${tr === "off" ? "" : `<span class="gl">${esc(tr === "uk" ? w.uk : w.en)}</span>`}`,
        })),
      );
      const right = shuf(
        round.map((w, i) => ({
          i,
          html: `<span class="ar">${esc(w.ar)}</span>`,
          plain: esc(w.ar),
        })),
      );
      matchUI(
        P.querySelector("#mhost"),
        left,
        right,
        (got) => {
          wstate.score += got;
          round.forEach((w, i) => {});
          P.querySelector("#pts").textContent = wstate.score;
          P.querySelector("#fbx").innerHTML = fbHTML(
            got === round.length,
            got === round.length
              ? "Every pair is right!"
              : `${got} of ${round.length} correct.`,
            wstate.i + 1 >= wstate.rounds.length,
          );
          P.querySelector("#nextBtn").onclick = nextW;
        },
        { rcls: "arw", sayR: (ri) => say(round[ri].ar) },
      );
      return;
    }
    if (m === "build") {
      const w = wstate.list[wstate.i];
      P.innerHTML = `${wHud(`Word ${wstate.i + 1} of ${wstate.list.length}`)}<div class="wcard"><div class="bigpic">${picHTML(w)}</div>${meaningHTML(w)}
      <div class="audio"><button type="button" class="abtn" id="s1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="s2"><span class="e">🐢</span> Slowly</button></div></div>`;
      P.querySelector("#wBack").onclick = back;
      P.querySelector("#s1").onclick = () => say(w.ar);
      P.querySelector("#s2").onclick = () => say(w.ar, true);
      lettersUI(P, w.ar, (ok, mine) => {
        if (ok) wstate.score++;
        else
          wstate.miss.push({ q: w.en + " · " + w.uk, your: mine, right: w.ar });
        P.querySelector("#pts").textContent = wstate.score;
        if (ok) say(w.ar);
        P.querySelector("#fbx").innerHTML = fbHTML(
          ok,
          `<span class="ar" style="font-size:1.6rem">${esc(w.ar)}</span>`,
          wstate.i + 1 >= wstate.list.length,
        );
        P.querySelector("#nextBtn").onclick = nextW;
      });
      return;
    }
    if (m === "listen") {
      const w = wstate.list[wstate.i];
      const opts = shuf([w, ...shuf(W().filter((x) => x !== w)).slice(0, 3)]);
      P.innerHTML = `${wHud(`Word ${wstate.i + 1} of ${wstate.list.length}`)}<span class="qtype mc">Listen &amp; choose</span>
      <div class="audio" style="justify-content:center"><button type="button" class="abtn big" id="s1"><span class="e">🔊</span> Play</button><button type="button" class="abtn" id="s2"><span class="e">🐢</span> Slowly</button></div>
      ${canSpeak() ? "" : `<p class="note">No voice available, so here is the word: <b class="ar">${esc(w.ar)}</b></p>`}
      <div class="pics">${opts.map((o, k) => `<button type="button" id="pc-${k}" data-k="${k}" aria-label="Picture ${k + 1}"><span>${picHTML(o)}</span><span class="pl">${esc(tr === "uk" ? o.uk : o.en)}</span></button>`).join("")}</div><div id="fbx"></div>`;
      P.querySelector("#wBack").onclick = back;
      P.querySelector("#s1").onclick = () => say(w.ar);
      P.querySelector("#s2").onclick = () => say(w.ar, true);
      setTimeout(() => say(w.ar), 300);
      P.querySelectorAll("[data-k]").forEach(
        (b) =>
          (b.onclick = () => {
            const o = opts[+b.dataset.k],
              ok = o === w;
            P.querySelectorAll("[data-k]").forEach((x, k) => {
              x.disabled = true;
              if (opts[k] === w) x.classList.add("right");
            });
            if (!ok) b.classList.add("wrong");
            if (ok) wstate.score++;
            else wstate.miss.push({ q: "🎧 " + w.ar, your: o.ar, right: w.ar });
            P.querySelector("#pts").textContent = wstate.score;
            P.querySelector("#fbx").innerHTML = fbHTML(
              ok,
              `<span class="ar" style="font-size:1.5rem">${esc(w.ar)}</span> · ${esc(w.en)} · ${esc(w.uk)}`,
              wstate.i + 1 >= wstate.list.length,
            );
            P.querySelector("#nextBtn").onclick = nextW;
          }),
      );
    }
  }

  /* ---------- opposites, plurals, meanings ---------- */
  let ostate = null;
  // the lesson word (L.words) with the same letters as one word of a pair: its picture and meaning
  const keyAr = (s) => normAr(s).replace(/ا$/, "");
  function pairWord(s) {
    const ks = alts(s).map(keyAr);
    return (L.words || []).find((w) =>
      alts(w.ar).some((a) => ks.includes(keyAr(a))),
    );
  }
  function pairMeaning(p, j) {
    const w = pairWord(p[j]);
    if (w) return tr === "uk" ? w.uk : w.en;
    const s2 = ((tr === "uk" ? p[3] : p[2]) || "").split("↔");
    return (s2[j] ?? s2[0]).trim();
  }
  function oppPanel(P) {
    if (ostate) return oppGame(P);
    const SETS = [
      {
        k: "oppCards",
        src: "opposites",
        ic: "📇",
        t: "Opposite cards",
        ar: "بِطَاقَاتُ الْمُضَادِّ",
        d: "A word and its opposite, side by side",
      },
      {
        k: "plCards",
        src: "plurals",
        ic: "📇",
        t: "One & many cards",
        ar: "بِطَاقَاتُ الْجَمْعِ",
        d: "One and many, side by side",
      },
      {
        k: "opposites",
        src: "opposites",
        ic: "🔄",
        t: "Opposites",
        ar: "الْمُضَادُّ",
        d: "Match each word to its opposite",
      },
      {
        k: "plurals",
        src: "plurals",
        ic: "👥",
        t: "One & many",
        ar: "الْمُفْرَدُ وَالْجَمْعُ",
        d: "Match the singular to the plural",
      },
      {
        k: "meanings",
        src: "meanings",
        ic: "🟰",
        t: "Same meaning",
        ar: "الْمَعْنَى",
        d: "Match words that mean the same",
      },
      {
        k: "write",
        ic: "✍️",
        t: "Write it",
        ar: "اكْتُبِ الْمُضَادَّ أَوِ الْجَمْعَ",
        d: "Write the opposite or the plural: type it or build it from letters",
      },
      {
        k: "quiz",
        ic: "❓",
        t: "Quick quiz",
        ar: "اخْتَرِ الْإِجَابَةَ",
        d: "Mixed questions like in the book",
      },
    ];
    P.innerHTML = `<p class="tab-sub">From the lesson dictionary · <span class="ar">قَامُوسُ الْأَضْوَاءِ</span></p>
    <div class="modes">${SETS.filter((s) =>
      s.src
        ? (L[s.src] || []).length
        : s.k !== "write" ||
          (L.opposites || []).length + (L.plurals || []).length,
    )
      .map(
        (s) =>
          `<button type="button" class="mode" id="om-${s.k}" data-m="${s.k}"><span class="mi-ic">${s.ic}</span><b>${s.t}</b><small class="ar" style="font-size:1.05rem">${s.ar}</small><small>${s.d}</small></button>`,
      )
      .join("")}</div>`;
    P.querySelectorAll("[data-m]").forEach(
      (b) =>
        (b.onclick = () => {
          const k = b.dataset.m;
          ostate = { k, i: 0, score: 0, miss: [] };
          if (k === "oppCards" || k === "plCards") {
            ostate.list = (k === "oppCards" ? L.opposites : L.plurals).slice();
          } else if (k === "write") {
            const Q = [
              ...(L.opposites || []).map((p) => ({ opp: true, p })),
              ...(L.plurals || []).map((p) => ({ opp: false, p })),
            ];
            ostate.list = shuf(Q).slice(0, 12);
            ostate.max = ostate.list.length;
          } else if (k === "quiz") {
            const Q = [];
            (L.opposites || []).forEach((p) =>
              Q.push({
                q: `مَا مُضَادُّ «${p[0]}»؟`,
                a: p[1],
                pool: (L.opposites || []).map((x) => x[1]),
                h: p[2].split("↔")[0].trim(),
              }),
            );
            (L.plurals || []).forEach((p) =>
              Q.push({
                q: `مَا جَمْعُ «${p[0]}»؟`,
                a: p[1],
                pool: (L.plurals || []).map((x) => x[1]),
                h: p[2].split("↔")[0].trim(),
              }),
            );
            (L.meanings || []).forEach((p) =>
              Q.push({
                q: `مَا مَعْنَى «${p[0]}»؟`,
                a: p[1],
                pool: (L.meanings || []).map((x) => x[1]),
                h: p[2].split("=")[0].trim(),
              }),
            );
            ostate.list = shuf(Q).slice(0, 15);
            ostate.max = ostate.list.length;
          } else {
            const all = shuf(L[k]);
            ostate.rounds = [];
            for (let i = 0; i < all.length; i += 4)
              ostate.rounds.push(all.slice(i, i + 4));
            if (ostate.rounds.length > 1 && ostate.rounds.at(-1).length < 3) {
              const l = ostate.rounds.pop();
              ostate.rounds.at(-1).push(...l);
            }
            ostate.max = all.length;
          }
          oppGame(P);
        }),
    );
  }
  function oppGame(P) {
    hush();
    const k = ostate.k;
    const back = () => {
      ostate = null;
      oppPanel(P);
    };
    const cards = k === "oppCards" || k === "plCards";
    const n = ostate.rounds ? ostate.rounds.length : ostate.list.length;
    const hud = (label) =>
      `<div class="hud"><button type="button" class="abtn" id="oBack" aria-label="Back">←</button><span class="qnum">${label}</span><div class="meter"><i style="width:${Math.round((ostate.i / n) * 100)}%"></i></div>${cards ? "" : `<span class="score">${bolt}<b id="pts">${ostate.score}</b></span>`}</div>`;
    const nextO = () => {
      ostate.i++;
      if (ostate.i >= n) {
        P.innerHTML = scoreCard(
          ostate.score,
          ostate.max,
          ostate.miss,
          0,
          "Other games",
          "Opposites & plurals",
        );
        P.querySelector("#againBtn").onclick = () => {
          ostate = null;
          oppPanel(P);
          P.querySelector(`[data-m="${k}"]`).click();
        };
        P.querySelector("#backBtn").onclick = back;
        return;
      }
      oppGame(P);
    };
    if (cards) {
      // a pair on one card: the word (right) and its opposite / plural (left), each with its picture
      if (ostate.i < 0) ostate.i = n - 1;
      if (ostate.i >= n) ostate.i = 0;
      const p = ostate.list[ostate.i],
        opp = k === "oppCards";
      const show =
        store.get("ar3-pshow", "1") === "1" || ostate.open === ostate.i;
      const side = (j) => {
        const w = pairWord(p[j]),
          hide = j === 1 && !show;
        const lab = opp
          ? j
            ? "opposite · الْمُضَادُّ"
            : "word · الْكَلِمَةُ"
          : j
            ? "many · الْجَمْعُ"
            : "one · الْمُفْرَدُ";
        return `<div class="pside"><span class="plab">${lab}</span>${w ? `<div class="bigpic">${picHTML(w)}</div>` : ""}${
          hide
            ? `<button type="button" class="hiddenw" id="reveal">Tap to see</button>`
            : `<div class="pword ar" dir="rtl">${esc(p[j])}</div>${tr === "off" ? "" : `<div class="meaning">${esc(pairMeaning(p, j))}</div>`}<button type="button" class="abtn" id="ps${j}" aria-label="Listen"><span class="e">🔊</span></button>`
        }</div>`;
      };
      P.innerHTML = `${hud(`Card ${ostate.i + 1} of ${n}`)}
      <div class="seg" role="group" aria-label="Show the second word" style="align-self:center"><button type="button" id="pw-1" data-pw="1" aria-pressed="${store.get("ar3-pshow", "1") === "1"}">Both words</button><button type="button" id="pw-0" data-pw="0" aria-pressed="${store.get("ar3-pshow", "1") !== "1"}">Guess the second</button></div>
      <div class="pcard" dir="rtl">${side(0)}<div class="parrow" aria-hidden="true">${opp ? "↔" : "←"}</div>${side(1)}</div>
      <div class="audio"><button type="button" class="abtn big" id="s1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="s2"><span class="e">🐢</span> Slowly</button></div>
      <div class="nav" dir="rtl"><button type="button" class="btn ghost" id="pv"><span class="na">→ السابق</span> <small>Back</small></button><button type="button" class="btn" id="nx"><span class="na">التالي ←</span> <small>Next</small></button></div>`;
      const both = `${p[0]}، ${p[1]}`;
      P.querySelector("#oBack").onclick = back;
      P.querySelectorAll("[data-pw]").forEach(
        (b) =>
          (b.onclick = () => {
            store.set("ar3-pshow", b.dataset.pw);
            ostate.open = null;
            oppGame(P);
          }),
      );
      const rv = P.querySelector("#reveal");
      if (rv)
        rv.onclick = () => {
          ostate.open = ostate.i;
          oppGame(P);
          say(p[1]);
        };
      [0, 1].forEach((j) => {
        const b = P.querySelector("#ps" + j);
        if (b) b.onclick = () => say(p[j]);
      });
      P.querySelector("#s1").onclick = () => say(show ? both : p[0]);
      P.querySelector("#s2").onclick = () => say(show ? both : p[0], true);
      P.querySelector("#pv").onclick = () => {
        ostate.i--;
        ostate.open = null;
        oppGame(P);
      };
      P.querySelector("#nx").onclick = () => {
        ostate.i++;
        ostate.open = null;
        oppGame(P);
      };
      return;
    }
    if (k === "write") {
      // a word with its picture: write its opposite / plural, typed (any accepted word) or from letters (the first word)
      const { p, opp } = ostate.list[ostate.i];
      const w = pairWord(p[0]),
        ans = alts(p[1]);
      const typing = store.get("ar3-wtype", "type") === "type";
      const q = opp ? `مَا مُضَادُّ «${p[0]}»؟` : `مَا جَمْعُ «${p[0]}»؟`;
      P.innerHTML = `${hud(`Word ${ostate.i + 1} of ${n}`)}<span class="qtype mt">${opp ? "Write the opposite · اكْتُبِ الْمُضَادَّ" : "Write the plural · اكْتُبِ الْجَمْعَ"}</span>
      <div class="seg" role="group" aria-label="How to write" style="align-self:center"><button type="button" id="wt-type" data-wt="type" aria-pressed="${typing}">⌨️ Type</button><button type="button" id="wt-letters" data-wt="letters" aria-pressed="${!typing}">🔤 Letters</button></div>
      <div class="wcard">${w ? `<div class="bigpic">${picHTML(w)}</div>` : ""}<p class="sent ar" dir="rtl">${esc(q)}</p>${tr === "off" ? "" : `<div class="meaning">${esc(pairMeaning(p, 0))}</div>`}
      <div class="audio"><button type="button" class="abtn" id="s1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="s2"><span class="e">🐢</span> Slowly</button></div></div>${typing ? `<div id="tbox"></div><div id="fbx"></div>` : ""}`;
      P.querySelector("#oBack").onclick = back;
      P.querySelector("#s1").onclick = () => say(speakable(q));
      P.querySelector("#s2").onclick = () => say(speakable(q), true);
      P.querySelectorAll("[data-wt]").forEach(
        (b) =>
          (b.onclick = () => {
            store.set("ar3-wtype", b.dataset.wt);
            oppGame(P);
          }),
      );
      const fin = (ok, your) => {
        if (ok) ostate.score++;
        else ostate.miss.push({ q, your, right: p[1] });
        P.querySelector("#pts").textContent = ostate.score;
        P.querySelectorAll("[data-wt]").forEach((b) => (b.disabled = true));
        say(p[1]);
        P.querySelector("#fbx").innerHTML = fbHTML(
          ok,
          `<span class="ar" style="font-size:1.6rem">${esc(p[1])}</span>`,
          ostate.i + 1 >= n,
        );
        P.querySelector("#nextBtn").onclick = nextO;
      };
      if (typing) typeUI(P.querySelector("#tbox"), ans, fin);
      else lettersUI(P, ans[0], fin);
      return;
    }
    if (k === "quiz") {
      const it = ostate.list[ostate.i];
      const opts = shuf([
        it.a,
        ...shuf([...new Set(it.pool)].filter((x) => x !== it.a)).slice(0, 2),
      ]);
      P.innerHTML = `${hud(`Question ${ostate.i + 1} of ${n}`)}<p class="sent ar" dir="rtl">${esc(it.q)}</p>${tr === "off" ? "" : `<p class="qhelp" style="text-align:center">(${esc(it.h)})</p>`}
      <div class="audio" style="justify-content:center"><button type="button" class="abtn" id="s1"><span class="e">🔊</span> Listen</button></div>
      <div class="opts">${opts.map((o, j) => `<button type="button" class="opt aro" id="opt-${j}" data-j="${j}"><span class="L">${"ABCDEF"[j]}</span><span class="ar">${esc(o)}</span></button>`).join("")}</div><div id="fbx"></div>`;
      P.querySelector("#oBack").onclick = back;
      P.querySelector("#s1").onclick = () => say(it.q);
      P.querySelectorAll("[data-j]").forEach(
        (b) =>
          (b.onclick = () => {
            const o = opts[+b.dataset.j],
              ok = o === it.a;
            P.querySelectorAll("[data-j]").forEach((x, j) => {
              x.disabled = true;
              if (opts[j] === it.a) x.classList.add("right");
              else if (x !== b) x.classList.add("dim");
            });
            if (!ok) b.classList.add("wrong");
            if (ok) ostate.score++;
            else ostate.miss.push({ q: it.q, your: o, right: it.a });
            P.querySelector("#pts").textContent = ostate.score;
            P.querySelector("#fbx").innerHTML = fbHTML(
              ok,
              `<span class="ar" style="font-size:1.4rem">${esc(it.a)}</span>`,
              ostate.i + 1 >= n,
            );
            P.querySelector("#nextBtn").onclick = nextO;
          }),
      );
      return;
    }
    const round = ostate.rounds[ostate.i];
    const lbl = {
      opposites: "Match each word to its opposite · الْمُضَادُّ",
      plurals: "Match one to many · الْمُفْرَدُ وَالْجَمْعُ",
      meanings: "Match words with the same meaning · الْمَعْنَى",
    }[k];
    P.innerHTML = `${hud(`Round ${ostate.i + 1} of ${n}`)}<span class="qtype mt">${lbl}</span><div id="mhost"></div>`;
    P.querySelector("#oBack").onclick = back;
    const sep = k === "meanings" ? "=" : "↔";
    const gl = (p, side) => {
      if (tr === "off") return "";
      const t = (tr === "uk" ? p[3] : p[2]) || "";
      const s2 = t.split(sep);
      return `<span class="gl">${esc((s2[side] ?? s2[0]).trim())}</span>`;
    };
    const left = shuf(
      round.map((p, i) => ({
        i,
        html: `<span class="ar">${esc(p[0])}</span>${gl(p, 0)}`,
      })),
    );
    const right = shuf(
      round.map((p, i) => ({
        i,
        html: `<span class="ar">${esc(p[1])}</span>${gl(p, 1)}`,
        plain: esc(p[1]),
      })),
    );
    matchUI(
      P.querySelector("#mhost"),
      left,
      right,
      (got, pair) => {
        ostate.score += got;
        round.forEach((p, i) => {
          if (pair[i] !== i)
            ostate.miss.push({
              q: p[0],
              your: round[pair[i]] ? round[pair[i]][1] : "",
              right: p[1],
            });
        });
        P.querySelector("#pts").textContent = ostate.score;
        P.querySelector("#fbx").innerHTML = fbHTML(
          got === round.length,
          got === round.length
            ? "Every pair is right!"
            : `${got} of ${round.length} correct. The red ones show the right answer.`,
          ostate.i + 1 >= n,
        );
        P.querySelector("#nextBtn").onclick = nextO;
      },
      {
        lcls: "arw",
        rcls: "arw",
        sayL: (li) => say(round[li][0]),
        sayR: (ri) => say(round[ri][1]),
      },
    );
  }

  /* ---------- golden verse (Religion lessons): learn, complete, build ---------- */
  // L.verses = [{ar, ref, re, en, uk, img, gaps: [[right, wrong, wrong], …]}]; each right word appears once in ar
  let vstate = null;
  const VERSES = () => L.verses || [];
  function versePanel(P) {
    if (vstate) return verseGame(P);
    const MODES = [
      {
        k: "learn",
        ic: "📖",
        t: "Learn the verse",
        ar: "احْفَظِ الْآيَةَ",
        d: "Read, listen and tap the words",
      },
      {
        k: "fill",
        ic: "🧩",
        t: "Complete the verse",
        ar: "أَكْمِلِ الْآيَةَ",
        d: "Choose the missing word",
      },
      {
        k: "build",
        ic: "🔤",
        t: "Build the verse",
        ar: "رَتِّبِ الْكَلِمَاتِ",
        d: "Put the words in order",
      },
    ];
    P.innerHTML = `<p class="tab-sub">${VERSES().length > 1 ? VERSES().length + " verses" : "The golden verse"} · <span class="ar">الْآيَةُ الذَّهَبِيَّةُ</span></p>
    <div class="modes">${MODES.map((m) => `<button type="button" class="mode" id="vm-${m.k}" data-m="${m.k}"><span class="mi-ic">${m.ic}</span><b>${m.t}</b><small class="ar" style="font-size:1.05rem">${m.ar}</small><small>${m.d}</small></button>`).join("")}</div>${noVoiceNote()}`;
    P.querySelectorAll("[data-m]").forEach(
      (b) =>
        (b.onclick = () => {
          const m = b.dataset.m;
          const list =
            m === "learn"
              ? VERSES().slice()
              : m === "fill"
                ? shuf(VERSES().flatMap((v) => v.gaps.map((g) => ({ v, g }))))
                : shuf(VERSES());
          vstate = {
            mode: m,
            list,
            i: 0,
            score: 0,
            max: list.length,
            miss: [],
          };
          verseGame(P);
        }),
    );
  }
  function verseGame(P) {
    hush();
    closePop();
    const S = vstate,
      n = S.list.length,
      last = S.i + 1 >= n;
    const it = S.list[S.i],
      v = it.v || it,
      learn = S.mode === "learn";
    const back = () => {
      vstate = null;
      versePanel(P);
    };
    const nextV = () => {
      S.i++;
      if (S.i < n) return verseGame(P);
      P.innerHTML = scoreCard(
        S.score,
        S.max,
        S.miss,
        0,
        "Other verse games",
        "Golden verse",
      );
      P.querySelector("#againBtn").onclick = () => {
        const m = S.mode;
        vstate = null;
        versePanel(P);
        P.querySelector(`[data-m="${m}"]`).click();
      };
      P.querySelector("#backBtn").onclick = back;
    };
    const gap = S.mode === "fill" ? it.g[0] : null,
      at = gap ? v.ar.indexOf(gap) : -1;
    const pre = gap ? v.ar.slice(0, at) : v.ar,
      post = gap ? v.ar.slice(at + gap.length) : "";
    const textHTML = (w) =>
      gap
        ? `${tapHTML(pre)}<span class="gap">${w ? esc(w) : ""}</span>${tapHTML(post)}`
        : tapHTML(v.ar);
    const spoken = gap ? `${pre} … ${post}` : v.ar;
    P.innerHTML = `<div class="hud"><button type="button" class="abtn" id="vBack" aria-label="Back to verse games">←</button><span class="qnum">${learn ? `Verse ${S.i + 1} of ${n}` : `${S.i + 1} / ${n}`}</span><div class="meter"><i style="width:${Math.round((S.i / n) * 100)}%"></i></div>${learn ? "" : `<span class="score">${bolt}<b id="pts">${S.score}</b></span>`}</div>
  <section class="card pop exq">
    ${v.img ? `<div class="scene photo"><img src="${esc(v.img)}" alt=""></div>` : ""}
    ${S.mode === "build" ? "" : `<p class="verse ar tapw" dir="rtl" id="vText">${textHTML()}</p>`}
    <p class="ref"><span class="ar" dir="rtl">${esc(v.ref)}</span> · ${esc(v.re)}</p>
    ${trText(v) ? `<p class="trans">${esc(trText(v))}</p>` : ""}
    <div class="audio"><button type="button" class="abtn big" id="s1"><span class="e">🔊</span> Listen</button><button type="button" class="abtn" id="s2"><span class="e">🐢</span> Slowly</button></div>
    ${learn ? '<p class="hintline">Tap any word to see what it means.</p>' : ""}
    <div id="ans"></div><div id="fbx"></div>
    ${learn ? `<div class="nav" dir="rtl">${S.i ? `<button type="button" class="btn ghost" id="pv"><span class="na">→ السابق</span> <small>Back</small></button>` : ""}<button type="button" class="btn" id="nx" style="margin-inline-start:auto"><span class="na">${last ? "انْتَهَيْتُ" : "التالي ←"}</span> <small>${last ? "Done" : "Next"}</small></button></div>` : ""}
  </section>`;
    P.querySelector("#vBack").onclick = back;
    P.querySelector("#s1").onclick = () => say(spoken);
    P.querySelector("#s2").onclick = () => say(spoken, true);
    bindTap(P);
    if (learn) {
      const pv = P.querySelector("#pv");
      if (pv)
        pv.onclick = () => {
          S.i -= 2;
          nextV();
        };
      P.querySelector("#nx").onclick = () => (last ? back() : nextV());
      return;
    }
    const A = P.querySelector("#ans");
    const done = (ok, your) => {
      if (ok) S.score++;
      else S.miss.push({ q: v.re, your, right: v.ar });
      P.querySelector("#pts").textContent = S.score;
      P.querySelector("#fbx").innerHTML = fbHTML(
        ok,
        `<span class="ar" dir="rtl" style="font-size:1.35rem">${esc(v.ar)}</span>`,
        last,
      );
      P.querySelector("#nextBtn").onclick = nextV;
      say(v.ar);
    };
    if (gap) {
      const opts = shuf(it.g.map((t, j) => ({ t, ok: !j })));
      const gl = (t) => {
        const g = tr === "off" ? null : gloss(t);
        return g ? `<small>${esc(g[tr === "uk" ? 1 : 0])}</small>` : "";
      };
      A.innerHTML = `<div class="opts">${opts.map((o, j) => `<button type="button" class="opt aro" id="vo-${j}" data-j="${j}"><span class="L">${"ABCDEF"[j]}</span><span class="ow"><span class="ar">${esc(o.t)}</span>${gl(o.t)}</span></button>`).join("")}</div>`;
      A.querySelectorAll("[data-j]").forEach(
        (b) =>
          (b.onclick = () => {
            const o = opts[+b.dataset.j];
            A.querySelectorAll("[data-j]").forEach((x, j) => {
              x.disabled = true;
              if (opts[j].ok) x.classList.add("right");
              else if (x !== b) x.classList.add("dim");
            });
            if (!o.ok) b.classList.add("wrong");
            P.querySelector("#vText").innerHTML = textHTML(gap);
            bindTap(P);
            done(o.ok, o.t);
          }),
      );
      return;
    }
    // build: the verse's words are tiles (Kit.dragTiles); quotes and end punctuation are not tiles
    const body = v.ar.replace(/[«»]/g, "").replace(/[.،؟!]+$/, "");
    const words = body.split(" ");
    let bank = shuf(words.map((t) => ({ t })));
    for (let k = 0; k < 6 && bank.map((w) => w.t).join(" ") === body; k++)
      bank = shuf(bank);
    A.innerHTML = `<div class="line" id="vLine" dir="rtl"></div><div class="bank" id="vBank" dir="rtl" style="margin-top:12px"></div><p class="hint">Drag the words onto the line in the right order, or tap them. The verse starts on the right.</p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="checkBtn" type="button" disabled>Check my verse</button></div>`;
    const cb = A.querySelector("#checkBtn"),
      VL = A.querySelector("#vLine");
    const T = Kit.dragTiles(VL, A.querySelector("#vBank"), bank, {
      cls: "ar",
      ph: "Drop the words here",
      onChange: (_, b) => (cb.disabled = b.length > 0),
    });
    cb.onclick = () => {
      const mine = T.line.map((w) => w.t).join(" "),
        ok = mine === body;
      T.lock();
      cb.remove();
      VL.classList.add(ok ? "ok" : "no");
      done(ok, mine);
    };
  }

  /* =====================================================================
   EXERCISES PAGE
   ===================================================================== */
  let xs = null,
    exHost = null; // exHost = the Exercises tab panel
  const exH = () => exHost || app;
  function exView() {
    hush();
    if (xs) return xs.sec.cards ? qaCards() : exItem();
    const SEC = (L.exercises || []).filter((s) => !s.tab || s.tab === tab);
    const H = exH();
    const sub = (TABS.find((t) => t.k === tab) || {}).sub || L.exSub || [];
    H.innerHTML = `<p class="tab-sub">${esc(sub[0] || "Exercises from the book")} · <span class="ar">${esc(sub[1] || "تَدْرِيبَاتُ الْكِتَابِ")}</span></p>
    <div class="modes secs">${SEC.map((s, i) => `<button type="button" class="mode" id="sec-${s.k}" data-s="${i}"><span class="mi-ic">${s.ic}</span><span class="ar" dir="rtl">${esc(s.t)}</span><b style="font-size:1.05rem">${esc(tr === "uk" ? s.uk : s.en)}</b><small>${s.items.length} ${s.cards ? "cards" : "questions"}</small></button>`).join("")}</div>
    <p class="note">Questions marked “answer” have no single right wording: read the model answer, then tick whether you got it.</p>`;
    H.querySelectorAll("[data-s]").forEach(
      (b) =>
        (b.onclick = () => {
          const sec = SEC[+b.dataset.s];
          if (L.exPics && L.exPics[sec.k])
            sec.items.forEach((it) => {
              if (!it.img && !it.ic) it.img = L.exPics[sec.k];
            });
          xs = {
            sec,
            list: sec.cards ? sec.items : sec.items.slice(),
            i: 0,
            score: 0,
            max: 0,
            miss: [],
          };
          xs.max = xs.list.reduce(
            (t, it) =>
              t +
              (it.type === "match"
                ? it.pairs.length
                : it.type === "order"
                  ? it.s.length
                  : 1),
            0,
          );
          exView();
        }),
    );
  }
  const exTop = (H) => {
    const t = exHost && (L.tabs ? exHost : app.querySelector(".les-parts"));
    if (t && t.getBoundingClientRect().top < 0)
      t.scrollIntoView({ block: "start" });
  };
  const ruleOf = (sec) => {
    let r = sec.rule;
    if (typeof r === "string") {
      const o = (L.exercises || []).find((x) => x.k === r);
      r = o && o.rule;
    }
    return r || null;
  };
  const ruleHTML = (r) =>
    `<details class="readp rule"><summary>${esc(r.t || "📘 The rule · الْقَاعِدَةُ")}</summary>${r.img ? `<img src="${esc(r.img)}" alt="" class="ruleimg">` : ""}<p class="ar" dir="rtl">${esc(r.ar)}</p><button type="button" class="abtn" id="ruleSay"><span class="e">🔊</span> Listen</button>${tr !== "off" ? `<p class="trans">${esc(tr === "uk" ? r.uk : r.en)}</p>` : ""}</details>`;
  // it.help = {q, o, en, uk}: a folded practice question (first option right), not scored; an option is "ar" or [ar, en, uk]
  const helpOpt = (o) => (Array.isArray(o) ? o : [o]);
  const helpHTML = (h, opts) =>
    `<details class="readp help"><summary>💡 Help · مُسَاعَدَةٌ</summary><p class="ar tapw" dir="rtl">${tapHTML(h.q)}</p>${trText(h) ? `<p class="qhelp">${esc(trText(h))}</p>` : ""}<div class="opts long">${opts.map((o, j) => `<button type="button" class="opt aro" data-h="${j}"><span class="L">${"ABCDEF"[j]}</span><span class="ow"><span class="ar">${esc(o.t)}</span>${o.tr ? `<small>${esc(o.tr)}</small>` : ""}</span></button>`).join("")}</div></details>`;
  // it.help = {qs: [[ar, en, uk], …]} (homework, tests): guiding questions (tap-a-word, translation, no 🔊), each answered with one sentence; together they make the answer
  const helpQsHTML = (h) =>
    `<details class="readp help"><summary>💡 Help · مُسَاعَدَةٌ</summary><p class="qhelp">Answer each question with one sentence: together they make your answer.</p><ol class="helpqs">${h.qs
      .map((q, j) => {
        const [ar, en, uk] = helpOpt(q);
        const t = trText({ en, uk });
        return `<li><p class="ar tapw" dir="rtl">${tapHTML(ar)}</p>${t ? `<p class="qhelp">${esc(t)}</p>` : ""}</li>`;
      })
      .join("")}</ol></details>`;
  // it.words = [[ar, en, uk], …] (homework, tests): the main words the child can use in the written answer, folded like the help
  const wordsHTML = (ws) =>
    `<details class="readp help"><summary>🧩 Words you can use · كَلِمَاتٌ تُسَاعِدُكَ</summary><ul class="helpws">${ws
      .map((w) => {
        const [ar, en, uk] = helpOpt(w);
        const t = trText({ en, uk });
        return `<li><span class="ar tapw" dir="rtl">${tapHTML(ar)}</span>${t ? `<small>${esc(t)}</small>` : ""}</li>`;
      })
      .join("")}</ul></details>`;
  const qHTML = (q) => esc(q).replace(/_{3,}/g, '<span class="gap"></span>');
  function exItem() {
    hush();
    const it = xs.list[xs.i],
      n = xs.list.length,
      last = xs.i + 1 >= n;
    const pct = Math.round((xs.i / n) * 100);
    const P = xs.sec.items.indexOf(it);
    const para =
      it.read == null
        ? null
        : (Array.isArray(it.read)
            ? (STORIES[it.read[0]] || { parts: [] }).parts[it.read[1]]
            : (STORIES[0] || { parts: [] }).parts[it.read]) || null;
    const hOpts =
      it.help &&
      it.help.o &&
      shuf(
        it.help.o.map((o, j) => {
          const [t, en, uk] = helpOpt(o);
          return { t, tr: trText({ en, uk }), ok: j === 0 };
        }),
      );
    // it.mute: the word is only heard (it.say); with no voice on the device and no internet it is written after the question instead
    const heard = !!it.say && (!it.mute || canSpeak());
    const qText = it.mute && !heard ? it.q + ": " + it.mute : it.q;
    const H = exH();
    exTop(H);
    H.innerHTML = `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="Back to exercise list">←</button><span class="qnum">${esc(tr === "uk" ? xs.sec.uk : xs.sec.en)} · ${xs.i + 1} / ${n}</span><div class="meter"><i style="width:${pct}%"></i></div><span class="score">${bolt}<b id="pts">${xs.score}</b></span></div>
  <section class="card pop exq">
    ${it.img ? `<div class="scene photo"><img src="${esc(it.img)}" alt=""></div>` : ""}
    ${it.ic ? `<div class="emopic" aria-hidden="true">${esc(it.ic)}</div>` : ""}
    ${ruleOf(xs.sec) ? ruleHTML(ruleOf(xs.sec)) : ""}
    ${para ? `<details class="readp"><summary>📖 Read / listen to the paragraph</summary><p class="ar" dir="rtl">${esc(para.ar)}</p><button type="button" class="abtn" id="paraSay"><span class="e">🔊</span> Listen</button></details>` : ""}
    ${it.tag ? `<span class="tag ar" dir="rtl">${esc(it.tag)}</span>` : ""}
    ${heard ? `<div class="audio" style="justify-content:center"><button type="button" class="abtn big" id="sSay"><span class="e">🔊</span> Listen · اسْتَمِعْ</button><button type="button" class="abtn" id="sSlow"><span class="e">🐢</span> Slowly</button></div>` : ""}
    ${it.type === "match" ? "" : `<p class="qar ar${L.tapq ? " tapw" : ""}" dir="rtl">${L.tapq ? tapHTML(qText) : qHTML(qText)}</p>`}
    ${it.type === "match" ? `<p class="qar ar" dir="rtl">${esc(it.q)}</p>` : ""}
    ${trText(it) ? `<p class="qhelp">${esc(trText(it))}</p>` : ""}
    ${hOpts ? helpHTML(it.help, hOpts) : it.help && it.help.qs ? helpQsHTML(it.help) : ""}
    ${it.words && it.words.length ? wordsHTML(it.words) : ""}
    <div class="audio"><button type="button" class="abtn" id="qSay"><span class="e">🔊</span> Read the question</button></div>
    <div id="ans"></div>
    <div id="fbx"></div>
  </section>`;
    document.getElementById("homeBtn").onclick = () => {
      xs = null;
      exView();
    };
    closePop();
    bindTap(H);
    document.getElementById("qSay").onclick = () => say(speakable(qText));
    // it.say: what the child hears first (a sound, a word); it plays once when the question opens
    if (heard) {
      document.getElementById("sSay").onclick = () => say(it.say);
      document.getElementById("sSlow").onclick = () => say(it.say, true);
      say(it.say);
    }
    const ps = document.getElementById("paraSay");
    if (ps) ps.onclick = () => say(para.ar);
    const rs = document.getElementById("ruleSay");
    if (rs) rs.onclick = () => say(ruleOf(xs.sec).ar);
    H.querySelectorAll("[data-h]").forEach(
      (b) =>
        (b.onclick = () => {
          H.querySelectorAll("[data-h]").forEach((x, j) => {
            x.disabled = true;
            if (hOpts[j].ok) x.classList.add("right");
            else if (x !== b) x.classList.add("dim");
          });
          if (!hOpts[+b.dataset.h].ok) b.classList.add("wrong");
          say(helpOpt(it.help.o[0])[0]);
        }),
    );
    const rd = H.querySelector("details.rule");
    if (rd) {
      rd.open = xs.i === 0 && !xs.ruleSeen;
      rd.ontoggle = () => {
        if (!rd.open) xs.ruleSeen = true;
      };
    }
    const A = document.getElementById("ans"),
      F = document.getElementById("fbx");
    // spoken (L.checkq): the answer is read aloud, with Listen / Slowly buttons to hear it again
    const after = (ok, html, spoken) => {
      document.getElementById("pts").textContent = xs.score;
      const cd = H.querySelector(".exq");
      cd.classList.add("answered");
      if (innerWidth > innerHeight)
        cd.querySelectorAll("details").forEach((d) => (d.open = false));
      F.innerHTML = fbHTML(ok, html, last);
      if (spoken) {
        F.querySelector(".fb").insertAdjacentHTML(
          "beforeend",
          `<div class="audio"><button type="button" class="abtn" id="fbSay"><span class="e">🔊</span> Listen to the answer</button><button type="button" class="abtn" id="fbSlow"><span class="e">🐢</span> Slowly</button></div>`,
        );
        F.querySelector("#fbSay").onclick = () => say(spoken);
        F.querySelector("#fbSlow").onclick = () => say(spoken, true);
        say(spoken);
      }
      setTimeout(() => {
        const nb = document.getElementById("nextBtn");
        if (!nb) return;
        const over = nb.getBoundingClientRect().bottom - (innerHeight - 14);
        if (over > 0) scrollBy({ top: over, behavior: "instant" });
      }, 60);
      document.getElementById("nextBtn").onclick = () => {
        xs.i++;
        if (xs.i >= xs.list.length) return exEnd();
        exItem();
      };
    };
    // L.checkq (Religion): a tapped option is only picked (it can be changed) and read aloud, the Check button answers;
    // without it the first tap answers
    const pickThenCheck = (sel, judge) => {
      const bs = A.querySelectorAll(sel);
      if (!L.checkq) return bs.forEach((b) => (b.onclick = () => judge(b)));
      A.insertAdjacentHTML(
        "beforeend",
        `<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="checkBtn" type="button" disabled>Check</button></div>`,
      );
      const cb = A.querySelector("#checkBtn");
      let picked = null;
      bs.forEach(
        (b) =>
          (b.onclick = () => {
            bs.forEach((x) => x.classList.toggle("sel", x === b));
            picked = b;
            cb.disabled = false;
            const ar = b.querySelector(".ar");
            say(speakable((ar || b).textContent));
          }),
      );
      cb.onclick = () => {
        if (!picked) return;
        picked.classList.remove("sel");
        cb.parentNode.remove();
        judge(picked);
      };
    };
    if (it.type === "tf") {
      A.innerHTML = `<div class="tfrow"><button type="button" class="tfbtn" id="tf-1" data-v="1">✓ <span class="ar">صَحِيحٌ</span></button><button type="button" class="tfbtn" id="tf-0" data-v="0">✗ <span class="ar">خَطَأٌ</span></button></div>`;
      const judgeTf = (b) => {
        const v = b.dataset.v === "1",
          ok = v === it.a;
        A.querySelectorAll("[data-v]").forEach((x) => {
          x.disabled = true;
          if ((x.dataset.v === "1") === it.a) x.classList.add("right");
        });
        if (!ok) b.classList.add("wrong");
        if (ok) xs.score++;
        else
          xs.miss.push({
            q: it.q,
            your: v ? "✓ صَحِيحٌ" : "✗ خَطَأٌ",
            right: it.a ? "✓ صَحِيحٌ" : "✗ خَطَأٌ",
          });
        after(
          ok,
          `${it.a ? "✓ صَحِيحٌ (true)" : "✗ خَطَأٌ (false)"}${it.x ? `<br><span class="ar" dir="rtl" style="font-size:1.3rem">${esc(it.x)}</span>` : ""}${atHTML(it)}`,
          L.checkq &&
            speakable(
              (it.a ? "صَحِيحٌ" : "خَطَأٌ") + (it.x ? ". " + it.x : ""),
            ),
        );
      };
      pickThenCheck("[data-v]", judgeTf);
    } else if (it.type === "mc") {
      // keep: ["ت", "ة", "ه"] → the options always in this order (the same buttons every time), not shuffled
      // ot: [[en, uk], …] (optional, in the order of o): the translation of each option, under it
      const ot = (j) =>
        it.ot && it.ot[j] ? trText({ en: it.ot[j][0], uk: it.ot[j][1] }) : "";
      const opts = it.keep
        ? it.o
            .map((t, j) => ({ t, tr: ot(j), ok: j === 0 }))
            .sort((x, y) => it.keep.indexOf(x.t) - it.keep.indexOf(y.t))
        : shuf(it.o.map((t, j) => ({ t, tr: ot(j), ok: j === 0 })));
      A.innerHTML = `<div class="opts ${opts.some((o) => o.t.length > 18 || o.tr) ? "long" : ""}">${opts.map((o, j) => `<button type="button" class="opt aro" id="opt-${j}" data-j="${j}"><span class="L">${"ABCDEF"[j]}</span>${o.tr ? `<span class="ow"><span class="ar">${esc(o.t)}</span><small>${esc(o.tr)}</small></span>` : `<span class="ar">${esc(o.t)}</span>`}</button>`).join("")}</div>`;
      const judgeMc = (b) => {
        const o = opts[+b.dataset.j];
        A.querySelectorAll("[data-j]").forEach((x, j) => {
          x.disabled = true;
          if (opts[j].ok) x.classList.add("right");
          else if (x !== b) x.classList.add("dim");
        });
        if (!o.ok) b.classList.add("wrong");
        const right = it.o[0];
        if (o.ok) xs.score++;
        else xs.miss.push({ q: it.q, your: o.t, right });
        // a listen-first question with no gap ("which letter do you hear?") shows the right answer, not the question again
        const full =
          it.say && !/_{3,}/.test(it.q) ? right : it.q.replace(/_{3,}/, right);
        after(
          o.ok,
          `<span class="ar" dir="rtl" style="font-size:1.35rem">${esc(full)}</span>${atHTML(it)}`,
          // a question with no gap ("who said it?"): the answer alone is read
          L.checkq && (it.say || speakable(/_{3,}/.test(it.q) ? full : right)),
        );
        if (!L.checkq) say(it.say || speakable(full));
      };
      pickThenCheck("[data-j]", judgeMc);
    } else if (it.type === "open") {
      A.innerHTML = `<p class="note">Say or write your answer, then check it.</p><div class="row"><button type="button" class="btn" id="showA">Show the answer</button></div>`;
      document.getElementById("showA").onclick = () => {
        A.innerHTML = `<div class="model"><span class="lab">Model answer · الْإِجَابَةُ</span><p class="ar${L.tapq && !it.plain ? " tapw" : ""}" dir="rtl" style="margin:4px 0">${L.tapq && !it.plain ? tapHTML(it.a) : esc(it.a)}</p>${atHTML(it)}<button type="button" class="abtn" id="aSay"><span class="e">🔊</span> Listen</button></div>
      <div class="tfrow" style="margin-top:12px"><button type="button" class="tfbtn" id="got-1" data-g="1">✓ I got it</button><button type="button" class="tfbtn" id="got-0" data-g="0">✗ Not yet</button></div>`;
        document.getElementById("aSay").onclick = () => say(it.a);
        bindTap(A);
        A.querySelectorAll("[data-g]").forEach(
          (b) =>
            (b.onclick = () => {
              const ok = b.dataset.g === "1";
              A.querySelectorAll("[data-g]").forEach(
                (x) => (x.disabled = true),
              );
              b.classList.add(ok ? "right" : "wrong");
              if (ok) xs.score++;
              else xs.miss.push({ q: it.q, right: it.a });
              after(
                ok,
                ok
                  ? "Great!"
                  : "Read the answer again and try to say it in your own words.",
              );
            }),
        );
      };
    } else if (it.type === "word") {
      // a: the accepted words
      const model = it.a.join(" ، ");
      typeUI(A, it.a, (ok, your) => {
        A.insertAdjacentHTML(
          "beforeend",
          `<div class="model"><span class="lab">Model answer · الْإِجَابَةُ</span><p class="ar tapw" dir="rtl" style="margin:4px 0">${tapHTML(model)}</p><button type="button" class="abtn" id="aSay"><span class="e">🔊</span> Listen</button></div>`,
        );
        document.getElementById("aSay").onclick = () => say(model);
        bindTap(A);
        if (ok) xs.score++;
        else xs.miss.push({ q: it.q, your, right: model });
        after(
          ok,
          ok ? "That's the word!" : "Read the answer and try to remember it.",
        );
      });
    } else if (it.type === "read") {
      // a: what to read, in big letters (w: an example word under it); the child reads it aloud,
      // listens to check, then marks themselves
      const text = it.w ? it.a + " ، " + it.w : it.a;
      A.innerHTML = `<p class="readbig ar" dir="rtl">${esc(it.a)}</p>${it.w ? `<p class="readw ar" dir="rtl">${esc(it.w)}</p>` : ""}
      <div class="audio" style="justify-content:center"><button type="button" class="abtn big" id="rSay"><span class="e">🔊</span> Listen to check</button><button type="button" class="abtn" id="rSlow"><span class="e">🐢</span> Slowly</button></div>
      <div class="tfrow" style="margin-top:12px"><button type="button" class="tfbtn" id="got-1" data-g="1">✓ I read it</button><button type="button" class="tfbtn" id="got-0" data-g="0">✗ Not yet</button></div>`;
      document.getElementById("rSay").onclick = () => say(text);
      document.getElementById("rSlow").onclick = () => say(text, true);
      A.querySelectorAll("[data-g]").forEach(
        (b) =>
          (b.onclick = () => {
            const ok = b.dataset.g === "1";
            A.querySelectorAll("[data-g]").forEach((x) => (x.disabled = true));
            b.classList.add(ok ? "right" : "wrong");
            if (ok) xs.score++;
            else xs.miss.push({ q: it.q, right: text });
            after(
              ok,
              ok ? "Great reading!" : "Listen once more and read it again.",
            );
            if (!ok) say(text, true);
          }),
      );
    } else if (it.type === "where") {
      // where is the letter in the word: a = 0 start, 1 middle, 2 end; the buttons keep that order (right to left)
      const W = [
        ["فِي أَوَّلِ الْكَلِمَةِ", "at the start", "на початку"],
        ["فِي وَسَطِ الْكَلِمَةِ", "in the middle", "у середині"],
        ["فِي آخِرِ الْكَلِمَةِ", "at the end", "у кінці"],
      ];
      A.innerHTML = `<div class="opts where" dir="rtl">${W.map((w, j) => `<button type="button" class="opt aro" id="opt-${j}" data-j="${j}"><span class="ow"><span class="ar">${w[0]}</span>${tr !== "off" ? `<small>${tr === "uk" ? w[2] : w[1]}</small>` : ""}</span></button>`).join("")}</div>`;
      A.querySelectorAll("[data-j]").forEach(
        (b) =>
          (b.onclick = () => {
            const j = +b.dataset.j,
              ok = j === it.a;
            A.querySelectorAll("[data-j]").forEach((x, k) => {
              x.disabled = true;
              if (k === it.a) x.classList.add("right");
              else if (x !== b) x.classList.add("dim");
            });
            if (!ok) b.classList.add("wrong");
            if (ok) xs.score++;
            else xs.miss.push({ q: it.q, your: W[j][0], right: W[it.a][0] });
            after(
              ok,
              `<span class="ar" dir="rtl" style="font-size:1.35rem">${esc(W[it.a][0])}</span>`,
            );
            if (it.say) say(it.say);
          }),
      );
    } else if (it.type === "build") {
      // a: the sentence; its words are tiles to drag or tap into order (Kit.dragTiles), end punctuation stays.
      // tiles: "letters": a is one word, its letters (without harakat) are the tiles; also: other words those letters make;
      // extra: 12 → the bank has 12 letters, the word's own and others (look-alike letters first), and the child picks the right ones;
      // pool: "بعمثل" → the bank is the word's letters and the other letters of the pool (a "letter flower")
      // syl: ["شَمْ", "سٌ"] → a is a word, its syllables are the tiles (with harakat), more: wrong pieces in the bank
      const syl = !!it.syl;
      const letters = it.tiles === "letters";
      const [, body, end] = syl
        ? [, it.syl.join("|"), ""]
        : letters
          ? [, bare(it.a), ""]
          : it.a.match(/^(.*?)([.،؟!]*)$/);
      const words = syl ? it.syl : letters ? [...body] : body.split(" ");
      const sep = syl ? "|" : letters ? "" : " ";
      const okAll = [body, ...(it.also || []).map(bare)];
      const fill = syl
        ? it.more || []
        : !letters
          ? []
          : it.pool
            ? [...new Set(bare(it.pool))].filter((c) => !words.includes(c))
            : it.extra
              ? fillers(words, it.extra)
              : [];
      let bank = shuf([...words, ...fill].map((t) => ({ t })));
      for (
        let n = 0;
        n < 6 && okAll.includes(bank.map((w) => w.t).join(sep));
        n++
      )
        bank = shuf(bank);
      const what = syl ? "syllables" : letters ? "letters" : "words";
      A.innerHTML = `${letters ? '<div class="joined" dir="rtl" id="bJoin" aria-hidden="true"></div>' : ""}<div class="line" id="bLine" dir="rtl"></div><div class="bank" id="bBank" dir="rtl" style="margin-top:12px"></div><p class="hint">Drag the ${what} onto the line in the right order, or tap them.</p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="checkBtn" type="button" disabled>Check my ${syl || letters ? "word" : "sentence"}</button></div>`;
      const cb = A.querySelector("#checkBtn"),
        BL = A.querySelector("#bLine");
      const T = Kit.dragTiles(BL, A.querySelector("#bBank"), bank, {
        cls: letters || syl ? "ar letter" : "ar",
        ph: `Drop the ${what} here`,
        joined: A.querySelector("#bJoin"),
        // the word is complete when the line has as many tiles as it (extra letters can stay in the bank)
        onChange: (l) => (cb.disabled = l.length !== words.length),
      });
      cb.onclick = () => {
        const mine = T.line.map((w) => w.t).join(sep),
          ok = okAll.includes(mine);
        T.lock();
        cb.remove();
        BL.classList.add(ok ? "ok" : "no");
        if (ok) xs.score++;
        else xs.miss.push({ q: it.q, your: mine + end, right: it.a });
        after(
          ok,
          `<span class="ar" dir="rtl" style="font-size:1.35rem">${esc([it.a, ...(it.also || [])].join(" · "))}${letters ? " = " + esc(words.join(" + ")) : syl ? " = " + esc(words.join(" / ")) : ""}</span>`,
        );
        say(it.a);
      };
    } else if (it.type === "order") {
      const n = it.s.length,
        bank = shuf(it.s.map((_, i) => i));
      let line = [],
        checked = false;
      A.innerHTML = `<p class="hint">Tap the sentences in order, from the beginning to the end. Tap a numbered sentence to take it back.</p><div class="mcol" id="oLine"></div><div class="mcol" id="oBank" style="margin-top:10px"></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="checkBtn" type="button" disabled>Check my order</button></div>`;
      const tile = (i, k, cls) => {
        const s = it.s[i],
          t = trText({ en: s[1], uk: s[2] });
        return `<button type="button" class="mi ${cls}" id="os-${i}" data-o="${i}" ${checked ? "disabled" : ""}>${s[3] ? `<span class="ic">${esc(s[3])}</span>` : ""}<span class="tx"><span class="ar" dir="rtl" style="display:block;font-size:1.2rem;line-height:1.8">${esc(s[0])}</span>${checked && t ? `<span class="fix">${esc(t)}</span>` : ""}</span>${k >= 0 ? `<span class="tag" style="background:${PAIRC[k % PAIRC.length]}">${k + 1}</span>` : ""}</button>`;
      };
      const draw = () => {
        A.querySelector("#oLine").innerHTML = line.length
          ? line
              .map((i, k) => tile(i, k, checked ? (i === k ? "ok" : "no") : ""))
              .join("")
          : '<p class="hint">Your story starts here: tap the first sentence.</p>';
        A.querySelector("#oBank").innerHTML = bank
          .map((i) => tile(i, -1, ""))
          .join("");
        A.querySelectorAll("#oLine [data-o]").forEach(
          (b) =>
            (b.onclick = () => {
              const i = +b.dataset.o;
              line = line.filter((x) => x !== i);
              bank.push(i);
              draw();
            }),
        );
        A.querySelectorAll("#oBank [data-o]").forEach(
          (b) =>
            (b.onclick = () => {
              const i = +b.dataset.o;
              bank.splice(bank.indexOf(i), 1);
              line.push(i);
              say(it.s[i][0]);
              draw();
            }),
        );
        const cb = A.querySelector("#checkBtn");
        if (cb) cb.disabled = bank.length > 0;
      };
      draw();
      A.querySelector("#checkBtn").onclick = () => {
        checked = true;
        let got = 0;
        line.forEach((i, k) => {
          if (i === k) got++;
          else
            xs.miss.push({
              q: it.s[i][0],
              your: "رقم " + (k + 1),
              right: "رقم " + (i + 1),
            });
        });
        xs.score += got;
        draw();
        A.querySelector("#checkBtn").remove();
        after(
          got === n,
          `${got} of ${n} in the right place.<br><span class="ar" dir="rtl">الْبِدَايَةُ: ${esc(it.s[0][0])}<br>النِّهَايَةُ: ${esc(it.s[n - 1][0])}</span>`,
        );
      };
    } else if (it.type === "match") {
      // a pair is [left, right, gloss of right] or {l, r, en: [left, right], uk: [left, right]}
      const P = it.pairs.map((p) =>
        Array.isArray(p)
          ? { l: p[0], r: p[1], en: ["", p[2]], uk: ["", p[2]] }
          : p,
      );
      const gl = (p, k) => {
        const t = tr === "off" ? "" : (tr === "uk" ? p.uk : p.en)[k];
        return t ? `<span class="gl">${esc(t)}</span>` : "";
      };
      const left = shuf(
        P.map((p, i) => ({
          i,
          html: `<span class="ar" style="font-size:1.15rem;line-height:1.8">${esc(p.l)}</span>${gl(p, 0)}`,
        })),
      );
      const right = shuf(
        P.map((p, i) => ({
          i,
          html: `<span class="ar">${esc(p.r)}</span>${gl(p, 1)}`,
          plain: esc(p.r),
        })),
      );
      matchUI(
        A,
        left,
        right,
        (got, pair) => {
          xs.score += got;
          P.forEach((p, i) => {
            if (pair[i] !== i)
              xs.miss.push({
                q: p.l,
                your: P[pair[i]] ? P[pair[i]].r : "",
                right: p.r,
              });
          });
          A.querySelector("#fbx").remove();
          after(got === P.length, `${got} of ${P.length} correct.`);
        },
        {
          lcls: "long",
          rcls: "arw",
          sayL: (li) => say(P[li].l),
          sayR: (ri) => say(P[ri].r),
        },
      );
    }
  }
  function exEnd() {
    hush();
    const sec = xs.sec;
    const H = exH();
    exTop(H);
    H.innerHTML = scoreCard(
      xs.score,
      xs.max,
      xs.miss,
      0,
      "Other exercises",
      tr === "uk" ? sec.uk : sec.en,
    );
    document.getElementById("againBtn").onclick = () => {
      xs = {
        sec,
        list: sec.items.slice(),
        i: 0,
        score: 0,
        max: xs.max,
        miss: [],
      };
      exView();
    };
    document.getElementById("backBtn").onclick = () => {
      xs = null;
      exView();
    };
  }
  function qaCards() {
    const n = xs.list.length;
    if (xs.i < 0) xs.i = n - 1;
    if (xs.i >= n) xs.i = 0;
    const it = xs.list[xs.i];
    const H = exH();
    exTop(H);
    H.innerHTML = `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="Back to exercise list">←</button><span class="qnum">Card ${xs.i + 1} of ${n}</span><div class="meter"><i style="width:${Math.round(((xs.i + 1) / n) * 100)}%"></i></div></div>
  <section class="card pop exq qacard">
    <span class="qtype mc" style="align-self:center">سُؤَالٌ · Question</span>
    <p class="qar ar" dir="rtl" style="text-align:center">${esc(it.q)}</p>${trText(it) ? `<p class="qhelp" style="text-align:center">${esc(trText(it))}</p>` : ""}
    <div class="audio" style="justify-content:center"><button type="button" class="abtn" id="qSay"><span class="e">🔊</span> Question</button></div>
    <div id="aBox" style="display:flex;flex-direction:column;align-items:center;gap:10px"><button type="button" class="hiddenw" id="showA">Tap to see the answer</button></div>
    <div class="nav" dir="rtl"><button type="button" class="btn ghost" id="pv"><span class="na">→ السابق</span> <small>Back</small></button><button type="button" class="btn" id="nx"><span class="na">التالي ←</span> <small>Next</small></button></div>
  </section>`;
    document.getElementById("homeBtn").onclick = () => {
      xs = null;
      exView();
    };
    document.getElementById("qSay").onclick = () => say(it.q);
    document.getElementById("showA").onclick = () => {
      document.getElementById("aBox").innerHTML =
        `<div class="model" style="width:100%"><span class="lab">جَوَابٌ · Answer</span><p class="ar" dir="rtl" style="margin:4px 0;text-align:center">${esc(it.a)}</p></div><button type="button" class="abtn" id="aSay"><span class="e">🔊</span> Answer</button>`;
      document.getElementById("aSay").onclick = () => say(it.a);
      say(it.a);
    };
    document.getElementById("pv").onclick = () => {
      hush();
      xs.i--;
      qaCards();
    };
    document.getElementById("nx").onclick = () => {
      hush();
      xs.i++;
      qaCards();
    };
  }

  /* ---------- start ---------- */
  if (VIEW === "list") listView();
  else if (VIEW === "exercises") {
    store.set(KEY + "tab", "ex");
    location.replace(`lesson-${L.n}.html`);
  } else {
    // a direct link ("#ex/t3", "#words/match", "#opp/plCards", "#verse/fill") opens that tab and taps that tile,
    // so it starts as if the child had chosen it; a tile the page no longer has leaves the tab's list
    const [t0, k0] = ((window.Kit && Kit.link && Kit.link.get()) || "").split(
      "/",
    );
    if (TABS.some((t) => t.k === t0)) {
      tab = t0;
      store.set(KEY + "tab", tab);
    }
    lessonView();
    const tile =
      k0 &&
      ["sec", "wm", "om", "vm"]
        .map((p) => document.getElementById(p + "-" + k0))
        .find((b) => b && b.closest("#panel"));
    if (tile) tile.click();
    if (window.Quiz) Quiz.watch(app);
  }
  addEventListener("pagehide", hush);
})();
