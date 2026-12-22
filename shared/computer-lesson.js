// Computer lessons engine (Grade 3 and Grade 4). <body data-view="list"> → grade-N/computer/index.html, lessons by chapter (lessons.js),
// <body data-view="lesson"> → one lesson in grade-N/computer/chapter-N/ (window.LESSON from lesson-N.js). Mini Windows comes from winsim.js,
// Mini Word (chapter 2 of Grade 3 and 4) from shared/wordsim.js, Mini Outlook & Edge (Unit 3) from shared/netsim.js, Mini Media (Unit 4) from shared/mediasim.js:
// the page loads one of them and the lesson uses whichever is there.
// Made for a child who learns best from pictures and sound: short sentences, key words in colour,
// every question can be heard (🔊), wrong answers can be tried again, and the computer steps are shown
// on a pretend Windows screen (▶ Show me) before the child does them (✋ Your turn).
// English lessons (<body data-subject="English">) also light up each word as it is read, like the stories (shared/story.js);
// their pages load shared/common.js for the animated pictures (Kit.scene, Kit.idiom, Kit.blocks).
(function () {
  "use strict";
  const app = document.getElementById("app");
  const view = document.body.dataset.view || "lesson";
  const SUBJ = document.body.dataset.subject || "Computer"; // Science pages reuse this engine
  const RA = SUBJ === "English"; // read along: the word being read lights up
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
  // "[Search]" → a coloured key word; plain() is the same text for the voice
  // Math: "{3/4}" → a stacked fraction (Kit.frac), said "3 fourths" (pages without shared/common.js have no fractions)
  const frac = (h) => (window.Kit && Kit.frac ? Kit.frac(h) : h);
  const kw = (t) =>
    frac(esc(t)).replace(/\[([^\]]+)\]/g, '<b class="kw">$1</b>');
  const plain = (t) => {
    const p = String(t ?? "")
      .replace(/[[\]]/g, "")
      .replace(/___/g, "…");
    return window.Kit && Kit.fracSay ? Kit.fracSay(p) : p;
  };

  /* ================= list of lessons ================= */
  if (view === "list") {
    const LS = window.CS_LESSONS || { grade: 4, chapters: [] };
    // one block per chapter; a lesson's path and cover are relative to its chapter folder
    // label: the word on the cards ("Lesson"), or an item's own label; flat: all the cards together, no chapter headings (Math: one lesson per unit)
    // an item without a cover shows its emoji (ic)
    const cards = (ch) =>
      ch.items
        .map((it) =>
          Kit.lessonCard(
            {
              ...it,
              path: `${ch.dir}/${it.path}`,
              cover: it.cover && `${ch.dir}/${it.cover}`,
            },
            it.label || LS.label || "Lesson",
          ),
        )
        .join("");
    // a chapter's own part ("" = only its title, e.g. Math's "Multiplication games").
    // In the side bar (nav) the button already names the chapter: a heading only when the chapter has a title of its own.
    const chapter = (ch, nav) =>
      `${nav && !ch.title ? "" : `<h2 class="chapter">${ch.part === "" ? "" : `${esc(ch.part || LS.part || "Chapter")} ${esc(ch.n)}${ch.title ? " · " : ""}`}${esc(ch.title || "")}</h2>`}
  <div class="items">${cards(ch)}</div>`;
    app.innerHTML = `<section class="hub-head">
    <div class="topbar"><a class="back" href="../../index.html">← All games</a><span class="eyebrow">Grade ${esc(LS.grade)} · ${esc(SUBJ)}</span></div>
    <h1 class="hero-title"><span class="p">${esc(SUBJ)}</span> <span class="k">Lessons</span></h1>
  </section>
  ${LS.nav ? `<div id="secs"></div>` : LS.flat ? `<div class="items">${LS.chapters.map(cards).join("")}</div>` : LS.chapters.map((ch) => chapter(ch)).join("")}`;
    // nav: one section per chapter in the side bar (Kit.sideNav), named by its part and number ("Unit 2") or its own tab name
    if (LS.nav)
      Kit.sideNav(
        document.getElementById("secs"),
        LS.chapters.map((ch) => ({
          k: ch.dir,
          ic: ch.ic,
          t: ch.tab || `${ch.part ?? LS.part ?? "Chapter"} ${ch.n}`,
          n: ch.items.length,
          html: chapter(ch, true),
        })),
      );
    document.title = `${SUBJ} · Grade ${LS.grade}`;
    return;
  }

  /* ================= lesson ================= */
  const L = window.LESSON;
  const IMG = (n) => `${L.imgDir || "img/lesson-" + L.n}/${n}.jpg`; // English lessons name their picture folder
  const LK = L.key || L.n; // saved ticks and tab; Science lessons set a key so topics don't share lesson numbers
  const W = window.WinSim || window.WordSim || window.NetSim || window.MediaSim;
  // a subject can add its own question types and drawings (Math: shared/math.js, loaded before this engine)
  const EXT = window.CS_EXT;
  // the pretend program's name for the free-play tile: Mini Windows unless the program says otherwise
  const SIM = {
    name: (W && W.label) || "Mini Windows",
    ic: (W && W.ic) || "🪟",
    about: (W && W.about) || "Play on a pretend computer",
  };
  const HOW = L.howto || []; // the Mini Windows how-to's (Grade 3 has none)
  let slow = store.get("cs-slow", "0") === "1";
  let sndOpen = false; // the sound settings under the 🔊 button are open
  let tapSay = false; // « Read taps » of the tap-the-word game (like the Quest's): off every time the page opens
  let auto = store.get("cs-auto", "1") === "1";
  const TOUCH = matchMedia("(hover: none)").matches;

  /* ---------- voice (device voices, English) ---------- */
  const TTS = "speechSynthesis" in window;
  let voice = null;
  function pickVoice() {
    if (!TTS) return;
    const vs = speechSynthesis.getVoices();
    voice =
      vs.find((v) => /^en[-_]US/i.test(v.lang) && v.localService) ||
      vs.find((v) => /^en[-_]US/i.test(v.lang)) ||
      vs.find((v) => /^en[-_]GB/i.test(v.lang)) ||
      vs.find((v) => /^en/i.test(v.lang)) ||
      null;
  }
  if (TTS) {
    pickVoice();
    try {
      speechSynthesis.addEventListener("voiceschanged", pickVoice);
    } catch (e) {
      speechSynthesis.onvoiceschanged = pickVoice;
    }
  }
  const speakable = (t) =>
    plain(t)
      .replace(/[’‘]/g, "'")
      .replace(/\p{Extended_Pictographic}|\uFE0F/gu, "")
      .replace(/\s+/g, " ")
      .trim();
  let sayToken = 0,
    sayTimer = 0,
    readRun = 0; // a new read-along (or hush) makes the old one give up
  const keep = [];
  function hush() {
    sayToken++;
    readRun++;
    clearTimeout(sayTimer);
    unmark();
    if (TTS)
      try {
        speechSynthesis.cancel();
      } catch (e) {}
  }
  // returns a promise that ends when the sentence has been said (or could not be said)
  function say(text, forceSlow, onWord) {
    return new Promise((res) => {
      if (!TTS || !text) {
        res();
        return;
      }
      clearTimeout(sayTimer);
      let busy = false;
      try {
        busy = speechSynthesis.speaking || speechSynthesis.pending;
        speechSynthesis.cancel();
      } catch (e) {}
      const my = ++sayToken;
      sayTimer = setTimeout(
        () => {
          try {
            if (!voice) pickVoice();
            const u = new SpeechSynthesisUtterance(speakable(text));
            u.lang = "en-US";
            if (voice) u.voice = voice;
            u.rate = (forceSlow ?? slow) ? 0.72 : 0.92;
            let done = false;
            const f = () => {
              if (done) return;
              done = true;
              res();
            };
            u.onend = f;
            u.onerror = f;
            if (onWord)
              u.onboundary = (e) => {
                if (my === sayToken && (!e.name || e.name === "word"))
                  onWord(e.charIndex);
              };
            setTimeout(f, 1500 + speakable(text).length * 110); // some browsers never say "end"
            keep.push(u);
            if (keep.length > 6) keep.shift();
            try {
              speechSynthesis.resume();
            } catch (e) {}
            if (my === sayToken) speechSynthesis.speak(u);
            else f();
          } catch (e) {
            res();
          }
        },
        busy ? 160 : 40,
      ); // speaking right after cancel() is ignored by Chrome
    });
  }
  function autoSay(text) {
    if (auto && text) setTimeout(() => say(text), 350);
  }
  // the sim's steps and their feedback: spoken only when "Read aloud by itself" is On (🔊 still reads them);
  // Off: silent, but the promise lasts about as long as reading takes, so ▶ Show me keeps its pace
  function stepSay(text) {
    if (auto) return say(text);
    const n = text ? plain(text).length : 0;
    return new Promise((r) => setTimeout(r, Math.min(4500, 1200 + n * 50)));
  }

  /* ---------- read along (English): every word is a span, the one being said lights up ---------- */
  // "[key] words" → word spans (key words keep their colour); other subjects keep kw()
  const rwHTML = (t) =>
    String(t ?? "")
      .split(/(\[[^\]]+\])/)
      .map((seg) => {
        const k = /^\[.*\]$/.test(seg);
        return (k ? seg.slice(1, -1) : seg)
          .split(/(\s+)/)
          .map((w) =>
            !w
              ? ""
              : /^\s+$/.test(w)
                ? " "
                : `<span class="rw${k ? " kw" : ""}">${esc(w)}</span>`,
          )
          .join("");
      })
      .join("");
  const tx = (t) => (RA ? rwHTML(t) : kw(t));
  function unmark() {
    document
      .querySelectorAll(".rw.on, .reading")
      .forEach((e) => e.classList.remove("on", "reading"));
  }
  // reads the words of el (or of several elements, one after the other); falls back to the text
  async function readEl(el, text, slowNow) {
    const els = (Array.isArray(el) ? el : [el]).filter(Boolean);
    if (!RA || !els.length) return say(text, slowNow);
    hush();
    const my = readRun;
    for (const e of els) {
      if (my !== readRun) return;
      const ws = [...e.querySelectorAll(".rw")];
      if (!ws.length) {
        await say(e.textContent, slowNow);
        continue;
      }
      let all = "";
      const at = ws.map((w) => {
        const i = all.length;
        all += speakable(w.textContent) + " ";
        return i;
      });
      e.classList.add("reading");
      e.scrollIntoView({ block: "nearest", behavior: "smooth" });
      await say(all, slowNow, (ci) => {
        let k = 0;
        while (k + 1 < at.length && at[k + 1] <= ci) k++;
        ws.forEach((w, j) => w.classList.toggle("on", j === k));
      });
      if (my !== readRun) return;
      ws.forEach((w) => w.classList.remove("on"));
      e.classList.remove("reading");
    }
  }
  const qEl = () => document.getElementById("qt");
  // the question: read along in English, else just said
  const sayQ = (t) => (RA && qEl() ? readEl(qEl()) : say(t));
  function autoSayQ(t) {
    if (auto && t) setTimeout(() => sayQ(t), 350);
  }
  // English: tap a word of a question or a sentence to hear it slowly
  if (RA)
    document.addEventListener("click", (e) => {
      const w = e.target.closest && e.target.closest(".rw");
      if (!w || w.closest("button")) return;
      hush();
      w.classList.add("on");
      say(w.textContent, true).then(() => w.classList.remove("on"));
    });

  /* ---------- pictures: book images and drawings ---------- */
  const ic = (type, size) =>
    `<span class="fi" style="--fis:${size || 64}px">${W.icon(type)}</span>`;
  function visHTML(v) {
    if (!v) return "";
    switch (v.kind) {
      case "icons":
        return `<div class="vis-icons">${v.items.map((it) => `<div class="vi${it.mark ? " m-" + it.mark : ""}">${ic(it.type + (it.sc ? "*" : ""), v.size || 64)}${it.label ? `<span>${esc(it.label)}</span>` : ""}${it.mark === "link" ? "<em>↗ link</em>" : it.mark === "file" ? "<em>real file</em>" : ""}</div>`).join("")}</div>`;
      case "compare":
        return `<div class="vis-cmp"><div class="bad"><b>✗</b>${v.bad.map((it) => `<div class="vi">${ic(it.type, 44)}<span>${esc(it.label)}</span></div>`).join("")}</div><div class="good"><b>✓</b>${v.good.map((it) => `<div class="vi">${ic(it.type, 44)}<span>${esc(it.label)}</span></div>`).join("")}</div></div>`;
      case "nameext":
        return `<div class="vis-ne">${ic(v.type, 90)}<div class="ne"><span class="n"><b>${esc(v.name)}</b><small>name</small></span><span class="d"><b>${v.hideDot ? "?" : "."}</b><small>dot</small></span><span class="e"><b>${esc(v.ext)}</b><small>extension</small></span></div></div>`;
      case "lines":
        return `<div class="vis-lines">${v.rows.map((r) => `<div>${frac(esc(r))}</div>`).join("")}${v.note ? `<small>${frac(esc(v.note))}</small>` : ""}</div>`;
      case "sizes": {
        const mx = Math.max(...v.items.map((i) => i.kb));
        return `<div class="vis-sizes">${v.items.map((it) => `<div class="sz">${ic(it.type, 40)}<span class="nm">${esc(it.name)}</span><span class="bar"><i style="width:${Math.max(3, Math.round(Math.sqrt(it.kb / mx) * 100))}%"></i></span><b>${it.kb >= 1024 ? Math.round(it.kb / 1024) + " MB" : it.kb + " KB"}</b></div>`).join("")}</div>`;
      }
      case "wild":
        return `<div class="vis-wild"><div class="pat">🔍 ${esc(v.pattern)}</div><div class="arr">↓</div><div class="vis-icons">${v.items.map((it) => `<div class="vi">${ic(it.type, 52)}<span>${esc(it.label.replace(/ball$/i, ""))}<b class="kw">ball</b></span></div>`).join("")}</div></div>`;
      case "flow":
        return `<div class="vis-flow">${v.rows.map((r) => `<div class="fr${r.x ? " x" : ""}"><span class="from">${esc(r.from)}</span><span class="to">→</span>${ic(r.type + (r.sc ? "*" : ""), 56)}<span class="lb">${esc(r.label)}</span></div>`).join("")}</div>`;
      case "emoji":
        return `<div class="vis-emo">${esc(v.e)}</div>`;
      case "searchbox":
        return `<div class="vis-sbox">${W.ICONS.search}<span>Search</span></div>`;
      case "ribbon":
        return `<div class="vis-ribbon"><span>Home</span><span>Insert</span><span>Design</span></div>`;
      case "view": {
        const files = [
          ["folder", "Lessons"],
          ["docx", "Grammar.docx"],
          ["zip", "My courses.zip"],
          ["jpg", "Boat.jpg"],
        ];
        const sz =
          {
            xl: 84,
            large: 60,
            medium: 40,
            small: 18,
            list: 18,
            details: 16,
            tiles: 34,
            content: 24,
          }[v.v] || 40;
        if (v.v === "details")
          return `<div class="vis-view v-details"><div class="vh"><span>Name</span><span>Date modified</span><span>Type</span><span>Size</span></div>${files.map(([t, nm], k) => `<div class="vr">${ic(t, sz)}<span>${nm}</span><span>10/3/2026</span><span>${{ folder: "File folder", docx: "Word Document", zip: "Compressed", jpg: "JPG File" }[t]}</span><span>${t === "folder" ? "" : [13, 11, 2100][k - 1] + " KB"}</span></div>`).join("")}</div>`;
        return `<div class="vis-view v-${v.v}">${files.map(([t, nm]) => `<div class="vf">${ic(t, sz)}<span>${nm}</span>${v.v === "tiles" ? "<small>File · 13 KB</small>" : ""}</div>`).join("")}</div>`;
      }
      case "bars": {
        // "which holds more": a bar for each thing
        const mx = Math.max(...v.items.map((i) => i.v));
        return `<div class="vis-bars">${v.items.map((it) => `<div class="bb">${it.img ? `<img src="${IMG(it.img)}" alt="">` : `<span class="be">${esc(it.e || "")}</span>`}<span class="nm">${esc(it.label)}</span><span class="bar"><i style="width:${Math.max(4, Math.round((it.v / mx) * 100))}%"></i></span>${it.note ? `<small>${esc(it.note)}</small>` : ""}</div>`).join("")}</div>`;
      }
      case "ink":
        // the 4 inks of an inkjet printer
        return `<div class="vis-ink">${[
          ["c", "Cyan", "blue"],
          ["m", "Magenta", "pink"],
          ["y", "Yellow", ""],
          ["k", "Black", ""],
        ]
          .map(
            ([k, n, s]) =>
              `<div class="drop d-${k}"><i></i><b>${n}</b>${s ? `<small>(${s})</small>` : ""}</div>`,
          )
          .join("")}</div>`;
      case "strip":
        // a row of book pictures with their names
        return `<div class="vis-strip">${v.items.map((it) => `<div class="vs">${it.img ? `<img src="${IMG(it.img)}" alt="">` : `<span class="be">${esc(it.e || "")}</span>`}<span>${esc(it.label)}</span></div>`).join("")}</div>`;
      case "filerow":
        return `<div class="vis-frow">${ic(v.type, 34)}<span>${esc(v.name)}</span><b>${esc(v.size)}</b></div>`;
      // English: animated emoji pictures and sentence blocks (shared/common.js)
      case "scene":
        return window.Kit ? Kit.scene(v) : "";
      case "idiom":
        return window.Kit ? Kit.idiom(v) : "";
      case "blocks":
        return window.Kit ? Kit.blocks(v) : "";
    }
    // drawings of another subject (Math: shared/math.js)
    if (EXT && EXT.vis && EXT.vis[v.kind]) return EXT.vis[v.kind](v);
    return "";
  }
  // a picture box: book image, drawing, or emoji
  function pic(it, cls = "pic card") {
    if (it && it.src)
      return `<div class="${cls}"><img src="${esc(it.src)}" alt="" draggable="false"></div>`;
    if (it && it.img)
      return `<div class="${cls}"><img src="${IMG(it.img)}" alt="" draggable="false"></div>`;
    if (it && it.vis) return `<div class="${cls} vis">${visHTML(it.vis)}</div>`;
    if (it && it.icon)
      return `<div class="${cls} vis">${ic(it.icon, 96)}</div>`;
    return `<div class="${cls} emo"><span>${esc((it && it.emoji) || "💻")}</span></div>`;
  }
  const hasPic = (it) =>
    it && (it.src || it.img || it.vis || it.icon || it.emoji);

  /* ---------- shared bits ---------- */
  const bolt =
    '<svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M9 1L3 9h4l-1 6 6-8H8z" fill="#1B2440"/></svg>';
  const titleBar = (t, sub) =>
    `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="Back to the lesson">←</button><span class="qnum">${esc(t)}</span>${sub || ""}</div>`;
  // ← goes back to the page this one was opened from (a tab of the lesson, Mini Windows, a big-idea card …)
  let backTo = null;
  function bindHome() {
    const h = document.getElementById("homeBtn");
    if (h)
      h.onclick = () => {
        const b = backTo || home;
        backTo = null;
        leave();
        b();
      };
  }
  const openTab = (t) => () => {
    tab = t;
    store.set("cs-tab-" + LK, t);
    home();
  };
  const top0 = () => window.scrollTo({ top: 0 });
  const split = (side, main, cls = "") =>
    `<div class="split ${cls}"><div class="side">${side}</div><div class="main">${main}</div></div>`;
  const sayBtns = (id) =>
    `<div class="audio"><button type="button" class="abtn big" data-sayall="${id || ""}">🔊 <span>Listen</span></button><button type="button" class="abtn" data-sayslow="${id || ""}">🐢 <span>Slow</span></button></div>`;
  function bindSay(root, text) {
    root.querySelectorAll("[data-sayall]").forEach(
      (b) =>
        (b.onclick = () => {
          hush();
          say(text, false);
        }),
    );
    root.querySelectorAll("[data-sayslow]").forEach(
      (b) =>
        (b.onclick = () => {
          hush();
          say(text, true);
        }),
    );
  }
  // what kind of mouse action a step is
  const ACT = {
    click: { i: "👆", t: "Click" },
    dbl: { i: "👆👆", t: "Double-click" },
    right: {
      i: "🖱️",
      t: TOUCH ? "Right-click · hold your finger" : "Right-click",
    },
    drag: { i: "✋", t: "Drag" },
    type: { i: "⌨️", t: "Type" },
    hover: { i: "🖱️", t: TOUCH ? "Point · tap" : "Point" },
    look: { i: "👀", t: "Look" },
    key: { i: "⌨️", t: "Press a key" },
    slide: { i: "↔️", t: "Drag the slider" },
    select: {
      i: "🖍️",
      t: TOUCH ? "Select · slide your finger over it" : "Select · drag over it",
    },
  };
  const KEYNAME = {
    Enter: "Enter ↩️",
    CtrlEnter: "Ctrl + Enter ↩️",
    Up: "↑ Up",
    Down: "↓ Down",
    Left: "← Left",
    Right: "→ Right",
  };
  const keyName = (k) => KEYNAME[k] || k;
  const actPill = (a) =>
    `<span class="act a-${a}"><span class="ai">${ACT[a].i}</span>${esc(ACT[a].t)}</span>`;
  let sim = null;
  function leave() {
    hush();
    closePop();
    if (sim) {
      sim.destroy();
      sim = null;
    }
    document.querySelectorAll("video").forEach((v) => {
      try {
        v.pause();
      } catch (e) {}
    });
  }
  // popup for the school video and the book picture: fills the screen, the picture or video fits inside
  function closePop() {
    const p = document.getElementById("pop");
    if (p) {
      p.querySelectorAll("video").forEach((v) => {
        try {
          v.pause();
        } catch (e) {}
      });
      p.remove();
      document.body.classList.remove("popopen");
      // a video tile's pop-up had its own address (#learn/<video>): back to the tab's
      if (p.dataset.link) linkTo(tab);
    }
  }
  function openPop(title, inner) {
    closePop();
    hush();
    const p = document.createElement("div");
    p.id = "pop";
    p.className = "popup";
    p.setAttribute("role", "dialog");
    p.setAttribute("aria-modal", "true");
    p.setAttribute("aria-label", title);
    p.innerHTML = `<div class="pop-in"><div class="pop-bar"><b>${esc(title)}</b><button type="button" class="abtn" id="popX" aria-label="Close">✕</button></div><div class="pop-body">${inner}</div></div>`;
    document.body.appendChild(p);
    document.body.classList.add("popopen");
    p.addEventListener("click", (e) => {
      if (e.target === p) closePop();
    });
    document.getElementById("popX").onclick = closePop;
    document.getElementById("popX").focus();
    return p;
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePop();
  });
  // school videos are not saved for offline use
  function videoHTML(name) {
    return `<div class="vbox" data-v="${esc(name)}"></div>`;
  }
  function bindVideos(root) {
    root.querySelectorAll(".vbox").forEach((b) => {
      const name = b.dataset.v;
      const off = () => {
        b.innerHTML = `<div class="voff">📶<b>You need the internet to watch the video.</b><span>Connect to Wi-Fi and open this page again.</span></div>`;
      };
      if (navigator.onLine === false) {
        off();
        return;
      }
      b.innerHTML = `<video controls playsinline preload="none" poster="video/${esc(name)}.jpg"><source src="video/${esc(name)}.mp4" type="video/mp4"></video>`;
      const v = b.querySelector("video");
      v.addEventListener("error", off, true);
      v.querySelector("source").addEventListener("error", off);
    });
  }

  // a video tile (v.k) has a direct link "#learn/<k>" ("#stories/<k>" on the Stories tab), copied by a 🔗 in the pop-up's bar.
  // tap = false: opened by a link, not by a tap
  function playVideo(v, tap = true) {
    const p = openPop("🎬 " + v.t, videoHTML(v.video));
    if (v.k && window.Kit && Kit.link) {
      linkTo(vidTab(v) + "/" + v.k);
      p.dataset.link = "1";
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kit-link-btn";
      b.title = "Copy the link to this video";
      b.setAttribute("aria-label", "Copy the link to this video");
      b.textContent = "🔗";
      b.onclick = Kit.link.copy;
      p.querySelector("#popX").before(b);
    }
    bindVideos(p);
    const el = p.querySelector("video");
    if (!el) return;
    // a phone does not start a video with sound without a tap, and some then show only the picture, without ▶:
    // a big ▶ of our own, when the video was opened by a link or the phone refused to start it
    const big = () => {
      if (el.parentNode.querySelector(".vplay")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "vplay";
      b.setAttribute("aria-label", "Play the video");
      b.textContent = "▶";
      b.onclick = () => {
        b.remove();
        el.play().catch(() => {});
      };
      el.addEventListener("play", () => b.remove());
      el.after(b);
    };
    if (tap) el.play().catch(big);
    else big();
  }

  /* ================= HOME ================= */
  const done = (k) => store.get(`cs-done-${LK}-${k}`, "") === "1";
  const setDone = (k) => store.set(`cs-done-${LK}-${k}`, "1");
  let tab = store.get("cs-tab-" + LK, "learn");
  // a lesson with stories that is not English (Social Studies): the stories have a tab of their own, after Learn
  const STORY_TAB = !!(L.stories && L.stories.length && !L.decks);
  if (!["learn", "play", "ex", ...(STORY_TAB ? ["stories"] : [])].includes(tab))
    tab = "learn";
  const TABS = [
    {
      k: "learn",
      ic: "📖",
      t: "Learn",
      en: HOW.length ? "Pictures & how to" : "Pictures & videos",
    },
    ...(STORY_TAB
      ? [{ k: "stories", ic: "📚", t: "Stories", en: "Read along" }]
      : []),
    {
      k: "play",
      ic: "🎲",
      t: "Play",
      en: W && HOW.length ? "Games & " + SIM.name : "Games",
    },
    { k: "ex", ic: "✏️", t: "Exercises", en: "School exercises" },
  ];
  // m.start = {lab, go}: one wide tile across the row ("Start here" Big ideas, "Free play" Mini Windows), its label above the name and a button word
  const tileHTML = (m, data) =>
    `<button type="button" class="mode${m.done ? " done" : ""}${m.start ? " start" : ""}" ${data}>${m.pic ? pic(m.pic, "thumb" + (m.pic.vis ? " vis" : "")) : m.img ? pic({ img: m.img }, "thumb") : `<span class="mi-ic">${m.ic || "💻"}</span>`}${m.start ? `<span class="st-in"><span class="st-lab">${esc(m.start.lab)}</span>` : ""}<b>${esc(m.t)}</b><small>${esc(m.en || "")}</small>${m.start ? `<span class="st-go">${esc(m.start.go)}</span></span>` : ""}${m.done ? '<span class="tick" aria-label="done">✓</span>' : ""}</button>`;
  // the school videos' tiles of a tab (v.tab, "learn" if none; "stories" only with a Stories tab):
  // on Learn those with first: true, or the others; v.en replaces the line under the name
  const vidTab = (v) =>
    STORY_TAB && v.tab === "stories" ? "stories" : "learn";
  const vidTiles = (first, where = "learn") =>
    (L.videos || [])
      .map((v, i) =>
        vidTab(v) === where && (where !== "learn" || !v.first === !first)
          ? tileHTML(
              { t: v.t, en: v.en || "🎬 Video from school", img: v.img },
              `data-v="${i}" id="v-${v.k}"`,
            )
          : "",
      )
      .join("");
  // tiles with a group name (g): {g, done, html}; a tile without g is shown in every section
  const grouped = (list, one, isDone) =>
    list.map((x, i) => ({
      g: x.g,
      done: isDone ? isDone(x) : undefined,
      html: one(x, i),
    }));
  // English: the lesson's sections (Stories, Vocabulary, Grammar …) as a side list on the left, and only the tiles of the chosen section.
  // The chosen section is remembered for each tab; a section gets a ✓ when all its tiles are done.
  // A section name "🧩 Grammar · Compound sentences": its emoji, then the name, the topic on a second line.
  // A row with only 1 or 2 tiles: the tiles grow to fill it (.modes.n1 / .n2).
  const modes = (list) =>
    `<div class="modes${list.length < 3 ? " n" + list.length : ""}">${list.map((x) => x.html).join("")}</div>`;
  function sections(items) {
    const gs = [...new Set(items.map((x) => x.g).filter(Boolean))];
    if (!gs.length) return modes(items);
    let cur = store.get(`cs-sec-${LK}-${tab}`, gs[0]);
    if (!gs.includes(cur)) cur = gs[0];
    const chip = (g, k) => {
      const of = items.filter((x) => x.g === g);
      const tracked = of.filter((x) => x.done !== undefined);
      const all = tracked.length && tracked.every((x) => x.done);
      const m = String(g).match(/^(\S+)\s+([^·]+?)(?:\s+·\s+(.+))?$/u);
      const [e, t, sub] = m ? [m[1], m[2], m[3]] : ["", g, ""];
      return `<button type="button" class="sec${all ? " done" : ""}" data-sec="${k}" aria-pressed="${g === cur}"><span class="se" aria-hidden="true">${esc(e)}</span><span class="tt">${esc(t)}${sub ? `<span class="tp">${esc(sub)}</span>` : ""}</span><span class="n">${all ? "✓" : of.length}</span></button>`;
    };
    return `<div class="sec-wrap"><div class="secs side" role="group" aria-label="Lesson section">${gs.map(chip).join("")}</div>
      ${modes(items.filter((x) => !x.g || x.g === cur))}</div>`;
  }
  // "3 of 8 how-to's done": a bar above the Learn tiles of a lesson with how-to's
  function progress() {
    const d = HOW.filter((h) => done("h-" + h.k)).length;
    return `<div class="les-prog"><span class="bar"><span style="width:${Math.round((100 * d) / HOW.length)}%"></span></span>${d} of ${HOW.length} how-to's done</div>`;
  }
  function home() {
    leave();
    let tiles = "",
      items = null; // grouped tiles (English)
    if (tab === "learn" && L.decks) {
      // English: the stories (their own pages), then card decks (words, grammar, phonics, idioms …);
      // a school video (L.videos) is a tile of its section (v.g) that plays at once: just before the deck v.before, or after the decks
      const vid = (v) => ({
        g: v.g,
        html: tileHTML(
          { t: v.t, en: v.en || "🎬 Video from school", img: v.img },
          `data-v="${L.videos.indexOf(v)}" id="v-${v.k}"`,
        ),
      });
      const vidsAt = (k) =>
        (L.videos || [])
          .filter((v) =>
            k ? v.before === k : !L.decks.some((d) => d.k === v.before),
          )
          .map(vid);
      items = [
        ...grouped(L.stories || [], (st, i) =>
          tileHTML(
            {
              t: st.t,
              en: st.en || "Story · read along",
              pic: st.cover,
              ic: "📖",
            },
            `data-st="${i}" id="st-${i}"`,
          ),
        ),
        ...grouped(
          L.decks,
          (d, i) =>
            tileHTML(
              {
                t: d.t,
                en: d.en || `${d.cards.length} cards`,
                pic: d.cover,
                ic: d.ic,
                done: done("d-" + d.k),
              },
              `data-d="${i}" id="d-${d.k}"`,
            ),
          (d) => done("d-" + d.k),
        ).flatMap((x, i) => [...vidsAt(L.decks[i].k), x]),
        ...vidsAt(null),
      ];
    } else if (tab === "learn") {
      tiles =
        // with a key-word list (Science) the first tile is the list, not a copy of the first card;
        // a lesson with how-to's keeps "Big ideas" too, its cards have no tiles of their own
        (L.words
          ? tileHTML(
              {
                t: "Key words",
                en: `${L.words.length} words`,
                ic: "🔤",
                start: { lab: "Start here", go: "Start" },
              },
              'data-m="words" id="m-words"',
            )
          : "") +
        (!L.words || HOW.length
          ? tileHTML(
              {
                t: "Big ideas",
                en: `${L.ideas.length} picture cards`,
                ic: "💡",
                start: L.words ? null : { lab: "Start here", go: "Start" },
              },
              'data-m="ideas" id="m-ideas"',
            )
          : "") +
        HOW.map((h, i) =>
          tileHTML(
            {
              t: h.t,
              en: h.video ? "How to · with a video" : "How to",
              ic: h.ic,
              img: h.img,
              done: done("h-" + h.k),
            },
            `data-h="${i}" id="h-${h.k}"`,
          ),
        ).join("") +
        // a school video with first: true comes before the picture cards, the others after the stories
        vidTiles(true) +
        // no how-to's (Grade 3): one tile per picture card, so a card can be found by its picture
        (HOW.length
          ? ""
          : L.ideas
              .map((c, i) =>
                tileHTML(
                  {
                    t: c.t,
                    en: "Picture card",
                    // a picture strip shows its first picture on the tile
                    img:
                      c.img ||
                      (c.vis &&
                        c.vis.kind === "strip" &&
                        (c.vis.items.find((x) => x.img) || {}).img),
                    ic:
                      c.ic ||
                      (c.vis && c.vis.kind === "emoji" ? c.vis.e : "💡"),
                  },
                  `data-i="${i}" id="i-${i}"`,
                ),
              )
              .join("")) +
        vidTiles(false);
    } else if (tab === "stories") {
      // the stories to know (Social Studies): each opens its own page (shared/story.js); the tab's videos come first
      tiles =
        vidTiles(true, "stories") +
        L.stories
          .map((st, i) =>
            tileHTML(
              {
                t: st.t,
                en: st.en || "Story · read along",
                pic: st.cover,
                ic: "📖",
              },
              `data-st="${i}" id="st-${i}"`,
            ),
          )
          .join("");
    } else if (tab === "play") {
      items = [
        ...(W && HOW.length
          ? [
              {
                html: tileHTML(
                  {
                    t: SIM.name,
                    en: SIM.about,
                    ic: SIM.ic,
                    start: { lab: "Free play", go: "Open" },
                  },
                  'data-m="mini" id="m-mini"',
                ),
              },
            ]
          : []),
        ...grouped(L.games, (g, i) =>
          tileHTML(
            { t: g.t, en: g.en, ic: g.ic, pic: g.cover },
            `data-g="${i}" id="g-${g.k}"`,
          ),
        ),
      ];
    } else {
      items = grouped(
        L.exercises,
        (x, i) =>
          tileHTML(
            {
              t: x.t,
              en: x.en,
              ic: x.ic,
              pic: x.cover,
              done: done("x-" + x.k),
            },
            `data-x="${i}" id="x-${x.k}"`,
          ),
        (x) => done("x-" + x.k),
      );
    }
    // the start of the lesson: no frame; back to the subject, the lesson's place, and the sound settings behind one 🔊 button
    app.innerHTML = `<section class="les-start">
    <div class="les-bar"><a class="back" href="${esc(L.hub || "../index.html")}">← ${esc(SUBJ)}</a><span class="les-where">Grade ${esc(L.grade)} · ${esc(L.unit)} · ${esc(L.book)}</span>
      <div class="les-snd"><button type="button" class="back" id="sndBtn" aria-expanded="${sndOpen}" aria-label="Sound settings">🔊</button>${
        sndOpen
          ? `<div class="snd-pop">
        <div class="og"><span class="lab">Voice</span><div class="seg" role="group" aria-label="Voice speed"><button type="button" id="sp-0" data-sp="0" aria-pressed="${!slow}">Normal</button><button type="button" id="sp-1" data-sp="1" aria-pressed="${slow}">🐢 Slow</button></div></div>
        <div class="og"><span class="lab">Read aloud by itself</span><div class="seg" role="group" aria-label="Play sound automatically"><button type="button" id="au-1" data-au="1" aria-pressed="${auto}">On</button><button type="button" id="au-0" data-au="0" aria-pressed="${!auto}">Off</button></div></div>
      </div>`
          : ""
      }</div></div>
    <div class="les-head"><button type="button" class="les-cov" id="coverBtn" aria-label="The lesson question"><img src="${IMG(L.cover)}" alt=""></button>
      <div><h1 class="les-title">${esc(L.title)}</h1><p class="les-q">${kw(L.question.q)} <button type="button" class="back" id="answerBtn">🔊 Answer</button></p></div></div>
    ${TTS ? "" : '<p class="note">This browser cannot speak. Open the lesson in Chrome or Safari to hear the words.</p>'}
    <div class="les-parts" role="group" aria-label="Lesson part">${TABS.map((t) => `<button type="button" id="tab-${t.k}" data-tab="${t.k}" aria-pressed="${tab === t.k}"><span class="pi" aria-hidden="true">${t.ic}</span><span class="pt"><b>${esc(t.t)}</b><small>${esc(t.en)}</small></span></button>`).join("")}</div>
    <div class="les-panel" id="panel">${tab === "learn" && HOW.length ? progress() : ""}${items ? sections(items) : `<div class="modes">${tiles}</div>`}</div>
  </section>`;
    Kit.tabRow(app.querySelector(".secs.side"));
    document.getElementById("coverBtn").onclick = () => questionView();
    document.getElementById("answerBtn").onclick = () => questionView();
    document.getElementById("sndBtn").onclick = () => {
      sndOpen = !sndOpen;
      home();
    };
    app.querySelectorAll("[data-sec]").forEach(
      (b) =>
        (b.onclick = () => {
          const gs = [...new Set(items.map((x) => x.g).filter(Boolean))];
          store.set(`cs-sec-${LK}-${tab}`, gs[+b.dataset.sec]);
          home();
        }),
    );
    app.querySelectorAll("[data-tab]").forEach(
      (b) =>
        (b.onclick = () => {
          tab = b.dataset.tab;
          store.set("cs-tab-" + LK, tab);
          home();
        }),
    );
    app.querySelectorAll("[data-sp]").forEach(
      (b) =>
        (b.onclick = () => {
          slow = b.dataset.sp === "1";
          store.set("cs-slow", slow ? "1" : "0");
          home();
        }),
    );
    app.querySelectorAll("[data-au]").forEach(
      (b) =>
        (b.onclick = () => {
          auto = b.dataset.au === "1";
          store.set("cs-auto", auto ? "1" : "0");
          home();
        }),
    );
    app
      .querySelectorAll("[data-m]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            ({ ideas: () => ideas(0), words: keyWords, mini: miniWindows })[
              b.dataset.m
            ]()),
      );
    app
      .querySelectorAll("[data-h]")
      .forEach(
        (b) => (b.onclick = () => howto(+b.dataset.h, null, openTab("learn"))),
      );
    app
      .querySelectorAll("[data-i]")
      .forEach((b) => (b.onclick = () => ideas(+b.dataset.i)));
    app
      .querySelectorAll("[data-d]")
      .forEach((b) => (b.onclick = () => ideas(0, +b.dataset.d)));
    app.querySelectorAll("[data-st]").forEach(
      (b) =>
        (b.onclick = () => {
          leave();
          location.href = L.stories[+b.dataset.st].path;
        }),
    );
    app
      .querySelectorAll("[data-v]")
      .forEach((b) => (b.onclick = () => playVideo(L.videos[+b.dataset.v])));
    app
      .querySelectorAll("[data-g]")
      .forEach((b) => (b.onclick = () => startGame(+b.dataset.g)));
    app
      .querySelectorAll("[data-x]")
      .forEach((b) => (b.onclick = () => startExercise(+b.dataset.x)));
    linkTo(tab);
    document.title = RA
      ? `${L.title} · ${L.unit}`
      : `${L.title} · ${SUBJ} ${L.label || "Lesson"} ${L.n}`; // label: a revision ("Chapter 1" + n "Review")
  }

  /* ================= LEARN: the lesson question ================= */
  function questionView() {
    leave();
    backTo = openTab("learn");
    const Q = L.question;
    app.innerHTML = `${titleBar("The big question")}<section class="card pop fc">
    ${split(
      pic(Q),
      `<div class="bigq">❓ ${kw(Q.q)}</div>
    <div id="ans"><button type="button" class="btn" id="showA">💡 Answer</button></div>
    ${sayBtns()}
    <div class="row center"><button type="button" class="btn ghost" id="goIdeas">📖 Big ideas →</button></div>`,
    )}
  </section>`;
    bindHome();
    bindSay(app, Q.q);
    document.getElementById("showA").onclick = () => {
      document.getElementById("ans").innerHTML =
        `<div class="fb ok"><b>${kw(Q.a)}</b></div>`;
      say(Q.a);
    };
    document.getElementById("goIdeas").onclick = () =>
      ideas(0, L.decks ? 0 : undefined);
    autoSay(Q.q);
  }

  /* ================= LEARN: key words (word = short meaning, each can be heard) ================= */
  function keyWords() {
    leave();
    backTo = openTab("learn");
    const text = L.words.map((w) => w.w + ". " + plain(w.m)).join(" ");
    app.innerHTML = `${titleBar("Key words", `<span class="count">${L.words.length}</span>`)}<section class="card pop fc">
    <div class="idea-lines">${L.words.map((w, k) => `<button type="button" class="iline" data-l="${k}"><span class="num">${k + 1}</span><span>${kw("[" + w.w + "] = " + w.m)}</span><span class="spk">🔊</span></button>`).join("")}</div>
    ${sayBtns()}
    <div class="row center"><button type="button" class="btn ghost" id="goIdeas">📖 Picture cards →</button></div>
  </section>`;
    bindHome();
    bindSay(app, text);
    app.querySelectorAll("[data-l]").forEach(
      (b) =>
        (b.onclick = () => {
          hush();
          app
            .querySelectorAll(".iline")
            .forEach((x) => x.classList.remove("on"));
          b.classList.add("on");
          const w = L.words[+b.dataset.l];
          say(w.w + ". " + w.m).then(() => b.classList.remove("on"));
        }),
    );
    document.getElementById("goIdeas").onclick = () => ideas(0);
    top0();
  }

  /* ================= LEARN: big ideas (picture cards); English: a deck of cards (dk) ================= */
  function ideas(i, dk) {
    leave();
    backTo = openTab("learn");
    const D = dk != null ? L.decks[dk] : null;
    const cards = D ? D.cards : L.ideas;
    const n = cards.length;
    i = (i + n) % n;
    const c = cards[i];
    if (D && i === n - 1) setDone("d-" + D.k); // the whole deck has been seen
    const text = c.t + ". " + c.lines.map(plain).join(" ");
    const hi = c.howto ? HOW.findIndex((h) => h.k === c.howto) : -1;
    app.innerHTML = `${titleBar(D ? D.t : "Big ideas", `<span class="count">${i + 1} / ${n}</span>`)}<section class="card pop fc">
    ${split(
      `${pic(c)}
    <div class="dotsnav">${cards.map((_, k) => `<button type="button" class="dot${k === i ? " on" : ""}" data-go="${k}" aria-label="Card ${k + 1}"></button>`).join("")}</div>`,
      `<h2 class="idea-t" id="it">${RA ? rwHTML(c.t) : esc(c.t)}</h2>
    <div class="idea-lines">${c.lines.map((l, k) => `<button type="button" class="iline" data-l="${k}"><span class="num">${k + 1}</span><span class="lt">${tx(l)}</span><span class="spk">🔊</span></button>`).join("")}</div>
    ${c.tip ? `<div class="tipb">${pic({ img: c.tip.img }, "pic face")}<span>${kw(c.tip.say)}</span></div>` : ""}
    ${sayBtns()}
    ${hi >= 0 ? `<div class="row center"><button type="button" class="btn ghost" id="tryIt">${SIM.ic} Try it: ${esc(HOW[hi].t)}</button></div>` : ""}
    ${c.video ? `<div class="row center"><button type="button" class="btn ghost" id="vidIt">🎬 Video from school</button></div>` : ""}
    <div class="nav"><button type="button" class="btn ghost" id="prevBtn" aria-label="Back">←</button><button type="button" class="btn" id="nextBtn" aria-label="Next">${i + 1 < n ? "→" : "↺"}</button></div>`,
      "wide",
    )}
  </section>`;
    bindHome();
    // English: the title and the lines are read one after the other, word by word
    const parts = () => [
      document.getElementById("it"),
      ...app.querySelectorAll(".iline .lt"),
    ];
    if (RA)
      app
        .querySelectorAll("[data-sayall], [data-sayslow]")
        .forEach(
          (b) =>
            (b.onclick = () =>
              readEl(parts(), text, b.hasAttribute("data-sayslow"))),
        );
    else bindSay(app, text);
    app.querySelectorAll("[data-l]").forEach(
      (b) =>
        (b.onclick = () => {
          hush();
          app
            .querySelectorAll(".iline")
            .forEach((x) => x.classList.remove("on"));
          b.classList.add("on");
          (RA
            ? readEl(b.querySelector(".lt"))
            : say(c.lines[+b.dataset.l])
          ).then(() => b.classList.remove("on"));
        }),
    );
    app
      .querySelectorAll("[data-go]")
      .forEach((b) => (b.onclick = () => ideas(+b.dataset.go, dk)));
    document.getElementById("prevBtn").onclick = () => ideas(i - 1, dk);
    document.getElementById("nextBtn").onclick = () => ideas(i + 1, dk);
    const tb = document.getElementById("tryIt");
    if (tb) tb.onclick = () => howto(hi, null, () => ideas(i, dk));
    const vb = document.getElementById("vidIt");
    if (vb) vb.onclick = () => playVideo({ t: c.t, video: c.video });
    if (RA) {
      if (auto) setTimeout(() => readEl(parts(), text), 350);
    } else autoSay(text);
    top0();
  }

  /* ================= LEARN: how to … (Mini Windows: Show me / Your turn) ================= */
  function stepsHTML(steps, cur) {
    return `<ol class="steps">${steps.map((s, k) => `<li class="${k < cur ? "ok" : k === cur ? "now" : ""}" data-s="${k}"><span class="sn">${k < cur ? "✓" : k + 1}</span>${actPill(s.act)}<span class="st">${kw(s.say)}</span></li>`).join("")}</ol>`;
  }
  function howto(hIdx, startMode, back) {
    leave();
    backTo = back || openTab("learn");
    const H = HOW[hIdx];
    let cur = 0;
    let mode = "idle";
    app.innerHTML = `${titleBar(H.t, `<span class="count">${esc(H.code)}</span>`)}<section class="card pop">
    <div class="cap" id="cap"></div>
    <div class="simwrap"><div id="simbox"></div></div>
    <p class="turn">📱↻ Turn your phone sideways for a bigger screen.</p>
    <div class="row center simbtns">
      <button type="button" class="btn" id="showBtn">▶ Show me</button>
      <button type="button" class="btn ghost" id="tryBtn">✋ Your turn</button>
      <button type="button" class="abtn" id="againBtn" aria-label="Start again">↺</button>
    </div>
    <div id="stepsBox">${stepsHTML(H.steps, -1)}</div>
    ${
      H.video || H.img
        ? `<div class="row center extras">
      ${H.video ? `<button type="button" class="btn ghost" id="vidBtn">🎬 Video from school</button>` : ""}
      ${H.img ? `<button type="button" class="btn ghost" id="bookBtn">📕 The picture in the book</button>` : ""}
    </div>`
        : ""
    }
  </section>`;
    bindHome();
    const vb = document.getElementById("vidBtn");
    if (vb)
      vb.onclick = () => {
        if (sim) sim.stop();
        const p = openPop("🎬 " + H.t, videoHTML(H.video));
        bindVideos(p);
        const v = p.querySelector("video");
        if (v) v.play().catch(() => {});
      };
    const bb = document.getElementById("bookBtn");
    if (bb)
      bb.onclick = () =>
        openPop(
          "📕 " + H.t + " · " + H.code,
          `<img class="pop-img" src="${IMG(H.img)}" alt="The picture in the book">`,
        );
    sim = W.create(document.getElementById("simbox"), { start: H.start });
    const cap = document.getElementById("cap");
    function caption(k, extra) {
      const s = H.steps[k];
      if (!s) {
        cap.innerHTML = `<div class="capt"><span class="sbig">${esc(H.t)}</span><span class="hint">Press ▶ Show me to watch, or ✋ Your turn to do it.</span></div>`;
        return;
      }
      cap.innerHTML = `<div class="capt"><span class="sno">${k + 1}/${H.steps.length}</span>${actPill(s.act)}<span class="sbig">${kw(s.say)}</span><button type="button" class="abtn" id="capSay" aria-label="Listen">🔊</button></div>${extra || ""}${s.act === "type" && mode === "try" ? `<div class="row center"><button type="button" class="btn ghost typebtn" id="typeBtn">⌨️ ${esc(s.text)}</button><span class="hint">Type it, or tap the button.</span></div>` : ""}${s.act === "key" && mode === "try" ? `<div class="row center"><button type="button" class="btn ghost keybtn" id="keyBtn">${esc(keyName(s.key))}</button><span class="hint">Press it on the keyboard, or tap the button.</span></div>` : ""}`;
      document.getElementById("capSay").onclick = () => say(s.say);
      const tb = document.getElementById("typeBtn");
      if (tb) tb.onclick = () => sim.typeFor();
      const kb = document.getElementById("keyBtn");
      if (kb) kb.onclick = () => sim.pressKey(s.key);
      document.getElementById("stepsBox").innerHTML = stepsHTML(H.steps, k);
    }
    caption(-1);
    function go(m) {
      mode = m;
      sim.setup(H.start);
      document
        .getElementById("showBtn")
        .classList.toggle("ghost", m !== "demo");
      document.getElementById("tryBtn").classList.toggle("ghost", m !== "try");
      sim.run(H.steps, {
        mode: m,
        onStep: (k, s) => {
          cur = k;
          caption(k);
          return stepSay(s.say);
        },
        onWrong: (s, why) => {
          const msg =
            why === "kind"
              ? s.act === "right"
                ? TOUCH
                  ? "Hold your finger on it."
                  : "Use the right mouse button."
                : s.act === "dbl"
                  ? "Click two times, fast."
                  : "Try again."
              : why === "text"
                ? `Check what you typed. Type ${s.text}.`
                : "Not there. Look for the yellow light.";
          caption(cur, `<div class="fb no"><b>💡 ${esc(msg)}</b></div>`);
          stepSay(msg + " " + plain(s.say));
        },
        onDone: (m2) => {
          document.getElementById("stepsBox").innerHTML = stepsHTML(
            H.steps,
            H.steps.length,
          );
          if (m === "demo") {
            cap.innerHTML = `<div class="capt"><span class="sbig">👏 Now <b class="kw">you</b> try!</span></div>`;
            stepSay("Now you try!");
            document.getElementById("tryBtn").classList.remove("ghost");
            document.getElementById("showBtn").classList.add("ghost");
          } else {
            setDone("h-" + H.k);
            const perfect = !m2.wrongs;
            cap.innerHTML = `<div class="fb ok"><b>🎉 ${perfect ? "Perfect!" : "Well done!"}</b><span>${esc(H.t)} ✓</span></div><div class="row center">${hIdx + 1 < HOW.length ? `<button type="button" class="btn" id="nextH">Next: ${esc(HOW[hIdx + 1].t)} →</button>` : ""}</div>`;
            stepSay(perfect ? "Perfect!" : "Well done!");
            const nb = document.getElementById("nextH");
            if (nb) nb.onclick = () => howto(hIdx + 1, null, backTo);
          }
        },
      });
    }
    document.getElementById("showBtn").onclick = () => {
      hush();
      go("demo");
    };
    document.getElementById("tryBtn").onclick = () => {
      hush();
      go("try");
    };
    document.getElementById("againBtn").onclick = () => {
      hush();
      sim.stop();
      sim.setup(H.start);
      mode = "idle";
      caption(-1);
      document.getElementById("stepsBox").innerHTML = stepsHTML(H.steps, -1);
    };
    if (startMode) go(startMode);
    else autoSay(H.t + ". Press Show me.");
    top0();
  }

  /* ================= PLAY: Mini Windows (free play + missions) ================= */
  function miniWindows() {
    leave();
    backTo = openTab("play");
    app.innerHTML = `${titleBar(SIM.name)}<section class="card pop">
    <p class="hint">${W.hint ? esc(W.hint) : `A pretend computer. Click, double-click, right-click${TOUCH ? " (hold your finger)" : ""} and drag. Nothing can break!`}</p>
    <div class="simwrap"><div id="simbox"></div></div>
    <p class="turn">📱↻ Turn your phone sideways for a bigger screen.</p>
    <div class="row center"><button type="button" class="abtn" id="resetBtn">↺ Start again</button></div>
    <h3>🏅 Missions <small class="muted">Do the book's steps by yourself</small></h3>
    <div class="missions">${HOW.map((h, i) => `<button type="button" class="mission${done("h-" + h.k) ? " done" : ""}" data-h="${i}"><span class="mi-ic">${h.ic}</span><span>${esc(h.t)}</span>${done("h-" + h.k) ? "<b>✓</b>" : ""}</button>`).join("")}</div>
  </section>`;
    bindHome();
    sim = W.create(document.getElementById("simbox"), { start: {} });
    document.getElementById("resetBtn").onclick = () => sim.setup({});
    app
      .querySelectorAll("[data-h]")
      .forEach(
        (b) => (b.onclick = () => howto(+b.dataset.h, "try", miniWindows)),
      );
    autoSay(
      W.hint
        ? SIM.name + ". " + SIM.about + "."
        : "Mini Windows. Play on the pretend computer.",
    );
  }

  /* ================= runner (games and exercises) ================= */
  const S = {
    title: "",
    items: [],
    i: 0,
    score: 0,
    max: 0,
    miss: [],
    from: "",
    key: "",
  };
  // the address names what is open (Kit.link, the 🔗 button copies it): "#play", "#ex/handson" …
  const linkTo = (h) => window.Kit && Kit.link && Kit.link.set(h);
  function startGame(i) {
    const G = L.games[i];
    linkTo("play/" + G.k);
    S.back = openTab("play");
    // keep: true → the items stay in order (steps of one problem)
    run(G.t, prep(G.items, !G.keep), "", "g-" + G.k);
  }
  function startExercise(i) {
    const X = L.exercises[i];
    linkTo("ex/" + X.k);
    S.back = openTab("ex");
    // keep: true → the items stay in the book's order (a summary frame)
    run(X.t, prep(X.items, X.k !== "handson" && !X.keep), X.from, "x-" + X.k);
  }
  function prep(items, mix) {
    return (mix ? shuf(items) : items.slice()).map((it) =>
      it.type === "tf"
        ? {
            ...it,
            type: "mc",
            opts: it.a
              ? it.yes || ["True", "False"]
              : it.yes
                ? [it.yes[1], it.yes[0]]
                : ["False", "True"],
            icons: it.a ? ["✅", "❌"] : ["❌", "✅"],
            two: true,
            tf: true,
          }
        : it,
    );
  }
  function run(title, items, from, key) {
    S.title = title;
    S.items = items;
    S.i = 0;
    S.score = 0;
    S.miss = [];
    S.from = from || "";
    S.key = key || "";
    S.max = items.reduce(
      (a, it) =>
        a +
        (EXT && EXT.pts && EXT.pts[it.type]
          ? EXT.pts[it.type](it)
          : it.type === "match"
            ? it.pairs.length
            : it.type === "wsearch" || it.type === "sort"
              ? it.words.length
              : it.type === "tapw"
                ? Object.keys(it.ans).length
                : 1),
      0,
    );
    show();
  }
  function hud() {
    const pct = Math.round((S.i / Math.max(1, S.items.length)) * 100);
    return `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="Back to the lesson">←</button><span class="qnum">${esc(S.title)} · ${S.i + 1}/${S.items.length}</span><div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i style="width:${pct}%"></i></div><span class="score" aria-label="Points">${bolt}<b id="pts">${S.score}</b></span></div>`;
  }
  function show() {
    leave();
    backTo = S.back;
    top0();
    const it = S.items[S.i];

    (
      ({
        mc: itMC,
        match: itMatch,
        order: itOrder,
        open: itOpen,
        parts: itParts,
        sim: itSim,
        place: itPlace,
        multi: itMulti,
        touch: itTouch,
        wsearch: itWsearch,
        tapw: itTap,
        sort: itSort,
      })[it.type] || ((x) => EXT.items[x.type](x, api()))
    )(it);
  }
  // what a question type from CS_EXT can use
  const api = () => ({
    app,
    S,
    esc,
    kw,
    tx,
    plain,
    shuf,
    pick,
    say,
    sayQ,
    autoSayQ,
    hush,
    hud,
    qHTML,
    fromTag,
    split,
    pic,
    IMG,
    hasPic,
    visHTML,
    feedback,
    addPts,
    next,
    bindHome,
  });
  function next() {
    S.i++;
    if (S.i >= S.items.length) return end();
    show();
  }
  function addPts(n) {
    S.score += n;
    const p = document.getElementById("pts");
    if (p) p.textContent = S.score;
  }
  const PRAISE = [
    "Great!",
    "Super!",
    "Very good!",
    "Excellent!",
    "Well done!",
    "Yes!",
  ];
  function feedback(ok, html) {
    const box = document.getElementById("fbx");
    box.innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "🎉 " + pick(PRAISE) : "💡 The right answer"}</b>${html ? `<span>${html}</span>` : ""}</div><div class="row end"><button class="btn big" id="nextBtn" type="button">${S.i + 1 < S.items.length ? "→" : "⭐ Score"}</button></div>`;
    const nb = document.getElementById("nextBtn");
    nb.onclick = next;
    requestAnimationFrame(() => {
      nb.focus({ preventScroll: true });
      const r = nb.getBoundingClientRect();
      if (r.bottom > innerHeight)
        nb.scrollIntoView({ block: "end", behavior: "smooth" });
    });
  }
  const qHTML = (q) =>
    `<div class="q"><span class="say big" id="qt">${tx(q)}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>`;
  const fromTag = () =>
    S.from ? `<span class="qtype">${esc(S.from)}</span>` : "";

  /* --- multiple choice (also True / False); wrong answers can be tried again --- */
  function itMC(it) {
    let tries = 0;
    const right = it.opts[0];
    const order = shuf(
      it.opts.map((t, k) => ({
        t,
        k,
        ic: it.icons && it.icons[k],
        oi: it.oi && it.oi[k],
        oh: it.oh && it.oh[k],
        sy: it.say && it.say[k],
        pi: it.pics && it.pics[k],
      })),
    );
    // keep: the answers always in this order (two-way choices like simple / compound)
    if (it.keep)
      order.sort((a, b) => it.keep.indexOf(a.t) - it.keep.indexOf(b.t));
    else if (it.tf)
      order.sort(
        (a, b) =>
          (it.yes ? it.yes : ["True", "False"]).indexOf(a.t) -
          (it.yes ? it.yes : ["True", "False"]).indexOf(b.t),
      );
    const big = it.oi || it.oh || it.pics;
    const side = `${fromTag()}${hasPic(it) ? pic(it) : ""}`;
    // help: {t, lines, vis} – a 💡 Help button that shows the rule (not the answer) until the right answer is tapped
    const main = `${qHTML(it.q)}
    <div class="opts ${it.two ? "two" : ""} ${big ? "pics" : ""}${it.opts.some((o) => o.length > 70) ? " long" : ""}">${order.map((o, j) => `<div class="optrow"><button type="button" class="opt${big ? " popt" : ""}" data-j="${j}">${o.ic ? `<span class="oic">${o.ic}</span>` : ""}${o.oi ? ic(o.oi, big ? 72 : 40) : ""}${o.oh ? visHTML(o.oh) : ""}${o.pi ? `<img class="oimg" src="${IMG(o.pi)}" alt="">` : ""}<span class="ot">${tx(o.t)}</span></button><button type="button" class="abtn sm" data-h="${j}" aria-label="Listen">🔊</button></div>`).join("")}</div>
    <div id="fbx" class="fbx">${it.help ? `<div class="row center"><button class="btn ghost" id="helpBtn" type="button">💡 Help</button></div>` : ""}</div>`;
    app.innerHTML = `${hud()}<section class="card pop fc">${hasPic(it) ? split(side, main) : `<div class="row center">${fromTag()}</div>${main}`}</section>`;
    bindHome();
    const qs = plain(it.q);
    document.getElementById("sq").onclick = () => sayQ(qs);
    if (it.help)
      document.getElementById("helpBtn").onclick = () => {
        const H = it.help;
        document.getElementById("fbx").innerHTML =
          `<div class="fb rule"><b>💡 ${esc(H.t)}</b>${H.lines.map((l) => `<span class="fx">${tx(l)}</span>`).join("")}${H.vis ? visHTML(H.vis) : ""}</div>`;
        const fx = [...app.querySelectorAll("#fbx .fx")];
        if (RA) readEl(fx);
        else say(H.t + ". " + H.lines.map(plain).join(" "));
      };
    app.querySelectorAll("[data-h]").forEach(
      (b) =>
        (b.onclick = () => {
          const o = order[+b.dataset.h];
          if (RA && !o.sy)
            readEl(app.querySelector(`.opt[data-j="${b.dataset.h}"] .ot`));
          else say(o.sy || o.t);
        }),
    );
    app.querySelectorAll(".opt").forEach(
      (b) =>
        (b.onclick = () => {
          const o = order[+b.dataset.j];
          if (o.k !== 0) {
            tries++;
            b.classList.add("wrong");
            b.disabled = true;
            (RA && !o.sy
              ? readEl(b.querySelector(".ot"))
              : say(o.sy || o.t)
            ).then(() => say("Try again!"));
            return;
          }
          b.classList.add("right");
          app.querySelectorAll(".opt").forEach((x) => {
            x.disabled = true;
            if (x !== b) x.classList.add("dim");
          });
          // English: a whole sentence as the answer is said alone, not after the question again
          const full = it.q.includes("___")
            ? it.q.replace("___", "[" + right.trim() + "]")
            : it.tf
              ? it.q
              : RA && right.length > 40
                ? right
                : it.q + " → [" + right.trim() + "]";
          const x = it.x ? `<br>${kw(it.x)}` : "";
          if (!tries) addPts(1);
          else
            S.miss.push({
              img: it.img,
              vis: it.vis,
              right: it.tf ? `${right}: ${it.q}` : full,
            });
          if (RA) {
            // the whole sentence with the answer, then the explanation, read along
            feedback(
              true,
              it.tf
                ? `<b>${esc(right)}</b>${it.x ? `<br><span class="fx">${tx(it.x)}</span>` : ""}`
                : `<span class="fx">${tx(full)}</span>${it.x ? `<br><span class="fx">${tx(it.x)}</span>` : ""}`,
            );
            const fx = [...app.querySelectorAll("#fbx .fx")];
            if (it.tf) say(right).then(() => fx.length && readEl(fx));
            else readEl(fx);
          } else {
            say(
              it.tf
                ? right + ". " + (it.x || "")
                : plain(full) + ". " + (it.x || ""),
            );
            feedback(true, it.tf ? `<b>${esc(right)}</b>${x}` : kw(full) + x);
          }
        }),
    );
    autoSayQ(qs);
  }

  /* --- match icons and words --- */
  const PAIRC = [
    "#E8661A",
    "#14899A",
    "#3474CF",
    "#DD3B34",
    "#2C9B4F",
    "#8A4FC8",
  ];
  function itMatch(it) {
    if (it.vanish) return itVanish(it);
    const round = it.pairs;
    const left = shuf(round.map((p, i) => ({ i, p })));
    const right = shuf(round.map((p, i) => ({ i, label: p.label })));
    const pair = {};
    let sel = null,
      checked = false;
    app.innerHTML = `${hud()}<section class="card pop">
    <div class="row center"><span class="qtype">🔗 Match</span><span class="hint">Tap a picture, then tap its words.</span></div>
    <div class="match n${round.length}"><div class="mcol pics" id="colL"></div><div class="mcol" id="colR"></div></div>
    <div id="fbx" class="fbx"><div class="row center"><button class="btn" id="checkBtn" type="button" disabled>✔ Check</button></div></div></section>`;
    bindHome();
    const colL = document.getElementById("colL"),
      colR = document.getElementById("colR");
    function draw() {
      colL.innerHTML = left
        .map((l, k) => {
          const has = pair[l.i] !== undefined;
          const ok = checked && pair[l.i] === l.i;
          const cls = checked ? (ok ? "ok" : "no") : sel === l.i ? "sel" : "";
          return `<button type="button" class="mi ${cls}" data-l="${l.i}" ${checked ? "disabled" : ""} aria-label="Picture ${k + 1}">${l.p.icon ? `<span class="mpic vis">${ic(l.p.icon, 70)}</span>` : pic(l.p, "pic mpic")}${has ? `<span class="tag" style="background:${PAIRC[k % 6]}">${k + 1}</span>` : ""}${checked && !ok ? `<span class="fix">${esc(l.p.label)}</span>` : ""}</button>`;
        })
        .join("");
      colR.innerHTML = right
        .map((r) => {
          const li = Object.keys(pair).find((x) => pair[x] === r.i);
          const lk = li !== undefined ? left.findIndex((x) => x.i === +li) : -1;
          const cls =
            checked && li !== undefined ? (+li === r.i ? "ok" : "no") : "";
          return `<button type="button" class="mi word ${cls}" data-r="${r.i}" ${checked ? "disabled" : ""}><span class="tx">${esc(r.label)}</span>${lk >= 0 ? `<span class="tag" style="background:${PAIRC[lk % 6]}">${lk + 1}</span>` : ""}</button>`;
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
            say(round[ri].label);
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
      const cb = document.getElementById("checkBtn");
      if (cb) cb.disabled = Object.keys(pair).length < round.length;
    }
    draw();
    autoSay("Match the pictures and the words.");
    document.getElementById("checkBtn").onclick = () => {
      checked = true;
      let got = 0;
      round.forEach((p, i) => {
        if (pair[i] === i) got++;
        else S.miss.push({ icon: p.icon, right: p.label });
      });
      addPts(got);
      draw();
      feedback(
        got === round.length,
        got === round.length
          ? "All right!"
          : `${got} / ${round.length}. The right words are under the red pictures.`,
      );
    };
  }

  /* --- match, each pair checked at once: {type: "match", vanish: true, pairs: [{img, w, label}]} ---
     left: the picture with its word (w), right: the meaning (label, "[key] words" coloured).
     Tap one of each side: a right pair fades away, a wrong one shakes. 1 point a pair matched without a mistake. */
  function itVanish(it) {
    const round = it.pairs;
    const left = shuf(round.map((p, i) => ({ i, p })));
    const right = shuf(round.map((p, i) => ({ i, p })));
    const gone = new Set(),
      slip = new Set();
    let sel = null; // {side: "l" | "r", i}
    app.innerHTML = `${hud()}<section class="card pop">
    <div class="row center"><span class="qtype">🔗 Match</span><span class="hint">Tap a picture, then tap what it means.</span></div>
    <div class="match vanish n${round.length}"><div class="mcol pics">${left.map((l) => `<button type="button" class="mi" data-l="${l.i}">${pic(l.p, "pic mpic")}<span class="mw">${esc(l.p.w)}</span></button>`).join("")}</div><div class="mcol">${right.map((r) => `<button type="button" class="mi word" data-r="${r.i}"><span class="tx">${tx(r.p.label)}</span></button>`).join("")}</div></div>
    <div id="fbx" class="fbx"></div></section>`;
    bindHome();
    const btn = (side, i) => app.querySelector(`[data-${side}="${i}"]`);
    function mark() {
      app
        .querySelectorAll(".match .mi")
        .forEach((b) => b.classList.remove("sel"));
      if (sel) btn(sel.side, sel.i).classList.add("sel");
    }
    function tap(side, i) {
      if (gone.has(i)) return;
      say(side === "l" ? round[i].w : plain(round[i].label));
      if (!sel || sel.side === side) {
        sel = sel && sel.i === i ? null : { side, i };
        return mark();
      }
      const a = sel.i,
        b = btn(side, i);
      sel = null;
      mark();
      if (a !== i) {
        // the picture's word is the one that was mixed up
        slip.add(side === "l" ? i : a);
        b.classList.remove("no");
        void b.offsetWidth; // restart the shake
        b.classList.add("no");
        setTimeout(() => b.classList.remove("no"), 600);
        return;
      }
      gone.add(i);
      if (!slip.has(i)) addPts(1);
      else
        S.miss.push({
          img: round[i].img,
          right: `${round[i].w}: ${plain(round[i].label)}`,
        });
      ["l", "r"].forEach((s) => {
        const g = btn(s, i);
        g.classList.add("gone");
        g.disabled = true;
      });
      if (gone.size === round.length)
        feedback(
          !slip.size,
          slip.size
            ? `${round.length - slip.size} / ${round.length} the first time.`
            : "",
        );
    }
    app
      .querySelectorAll("[data-l]")
      .forEach((b) => (b.onclick = () => tap("l", +b.dataset.l)));
    app
      .querySelectorAll("[data-r]")
      .forEach((b) => (b.onclick = () => tap("r", +b.dataset.r)));
    autoSay("Match the pictures and what they mean.");
  }

  /* --- put step cards in order (tap or drag) --- */
  function tiles(Lel, Bel, st, onChange) {
    function move(from, k, to, idx) {
      const src = st[from];
      const [w] = src.splice(k, 1);
      const dst = st[to];
      if (idx != null && from === to && idx > k) idx--;
      if (idx == null || idx > dst.length) idx = dst.length;
      dst.splice(idx, 0, w);
      draw();
    }
    function insertIndex(x, y) {
      let idx = 0;
      for (const t of Lel.querySelectorAll(".tile")) {
        const r = t.getBoundingClientRect();
        if (y < r.top - 4) break;
        if (y <= r.bottom + 4 && y < r.top + r.height / 2 + 4) break;
        idx++;
      }
      return idx;
    }
    function bindTile(el) {
      el.onpointerdown = (e) => {
        if (st.done) return;
        e.preventDefault();
        const from = el.dataset.from,
          k = +el.dataset.k,
          sx = e.clientX,
          sy = e.clientY;
        let ghost = null;
        const r = el.getBoundingClientRect();
        const ox = sx - r.left,
          oy = sy - r.top;
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_) {}
        const inLine = (ev) => {
          const lr = Lel.getBoundingClientRect();
          return (
            ev.clientX >= lr.left &&
            ev.clientX <= lr.right &&
            ev.clientY >= lr.top - 14 &&
            ev.clientY <= lr.bottom + 14
          );
        };
        const mv = (ev) => {
          if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
            ghost = el.cloneNode(true);
            ghost.classList.add("drag");
            ghost.removeAttribute("id");
            ghost.style.width = r.width + "px";
            document.body.appendChild(ghost);
            el.classList.add("ghost");
          }
          if (ghost) {
            ghost.style.left = ev.clientX - ox + "px";
            ghost.style.top = ev.clientY - oy + "px";
            Lel.classList.toggle("over", inLine(ev));
          }
        };
        const up = (ev) => {
          el.removeEventListener("pointermove", mv);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
          Lel.classList.remove("over");
          if (!ghost) {
            const t = st[from][k];
            if (from === "bank") {
              move("bank", k, "line", null);
              say(t.say);
            } else move("line", k, "bank", null);
            return;
          }
          ghost.remove();
          el.classList.remove("ghost");
          if (inLine(ev))
            move(from, k, "line", insertIndex(ev.clientX, ev.clientY));
          else if (from === "line") move("line", k, "bank", null);
          else draw();
        };
        el.addEventListener("pointermove", mv);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
      };
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const from = el.dataset.from,
            k = +el.dataset.k;
          from === "bank"
            ? move("bank", k, "line", null)
            : move("line", k, "bank", null);
        }
      };
    }
    function draw() {
      Lel.innerHTML = st.line.length
        ? st.line
            .map(
              (w, k) =>
                `<button type="button" class="tile stp${st.done ? (st.same(w.k, k) ? " ok" : " no") : ""}" data-from="line" data-k="${k}" ${st.done ? "disabled" : ""}><span class="sn">${k + 1}</span>${w.html}</button>`,
            )
            .join("")
        : `<span class="ph">Put the steps here: 1, 2, 3 …</span>`;
      Bel.innerHTML = st.bank
        .map(
          (w, k) =>
            `<button type="button" class="tile stp" data-from="bank" data-k="${k}">${w.html}</button>`,
        )
        .join("");
      if (!st.done)
        [
          ...Lel.querySelectorAll(".tile"),
          ...Bel.querySelectorAll(".tile"),
        ].forEach(bindTile);
      onChange && onChange();
    }
    st.hint = () => {
      let k = 0;
      while (k < st.line.length && st.same(st.line[k].k, k)) k++;
      while (st.line.length > k) st.bank.push(st.line.pop());
      const j = st.bank.findIndex((w) => st.same(w.k, k));
      if (j >= 0) {
        const [w] = st.bank.splice(j, 1);
        st.line.push(w);
        say(w.say);
      }
      draw();
    };
    st.draw = draw;
    draw();
    return st;
  }
  // one step card: the mouse action (Mini Windows steps) or a book picture, then the words
  const stepHTML = (s) =>
    `${s.act ? actPill(s.act) : ""}${s.img ? `<img class="simg" src="${IMG(s.img)}" alt="">` : ""}${s.e ? `<span class="se">${esc(s.e)}</span>` : ""}<span>${kw(s.say)}</span>`;
  function itOrder(it) {
    const H = it.howto ? HOW.find((h) => h.k === it.howto) : it;
    const steps = H.steps.filter((s) => s.act !== "look");
    let tries = 0;
    const cards = steps.map((s, k) => ({
      k,
      say: s.say,
      html: stepHTML(s),
    }));
    let bank = shuf(cards);
    for (let n = 0; n < 8 && bank.every((c, k) => c.k === k); n++)
      bank = shuf(cards);
    const body = `<div class="q"><span class="say big">🔢 ${kw(H.t)}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>
    <p class="hint">${esc(H.hint || "Tap the steps in order, or drag them.")}</p>
    <div class="slots steps-line" id="line"></div>
    <div class="bank steps-bank" id="bank"></div>`;
    // a picture next to the cards when the item has one (English sentence building)
    app.innerHTML = `${hud()}<section class="card pop">
    ${hasPic(it) ? split(`${fromTag()}${pic(it)}`, body) : body}
    <div id="fbx" class="fbx"><div class="row center"><button class="btn ghost" id="hintBtn" type="button">💡 Help</button><button class="btn" id="checkBtn" type="button" disabled>✔ Check</button></div></div></section>`;
    bindHome();
    const ask = H.ask || "Put the steps in order. " + plain(H.t);
    document.getElementById("sq").onclick = () => sayQ(ask);
    // two steps with the same words (e.g. "Click Change." twice) can swap places
    const st = {
      line: [],
      bank,
      done: false,
      same: (a, b) => a === b || cards[a].say === cards[b].say,
    };
    tiles(
      document.getElementById("line"),
      document.getElementById("bank"),
      st,
      () => {
        const cb = document.getElementById("checkBtn");
        if (cb) cb.disabled = st.bank.length > 0;
      },
    );
    document.getElementById("hintBtn").onclick = () => {
      tries++;
      st.hint();
    };
    const check = () => {
      const ok = st.line.every((w, k) => st.same(w.k, k));
      if (!ok && tries < 1) {
        tries++;
        st.done = true;
        st.draw();
        say("Try again!");
        document.getElementById("fbx").innerHTML =
          `<div class="fb no"><b>Almost! Try again.</b><span>The red steps are in the wrong place.</span></div><div class="row center"><button class="btn" id="againBtn" type="button">↺ Again</button></div>`;
        document.getElementById("againBtn").onclick = () => {
          let k = 0;
          while (k < st.line.length && st.same(st.line[k].k, k)) k++;
          while (st.line.length > k) st.bank.push(st.line.pop());
          st.done = false;
          document.getElementById("fbx").innerHTML =
            `<div class="row center"><button class="btn ghost" id="hintBtn" type="button">💡 Help</button><button class="btn" id="checkBtn" type="button" disabled>✔ Check</button></div>`;
          document.getElementById("hintBtn").onclick = () => {
            tries++;
            st.hint();
          };
          document.getElementById("checkBtn").onclick = check;
          st.draw();
        };
        return;
      }
      st.done = true;
      st.draw();
      if (ok && !tries) addPts(1);
      else
        S.miss.push({
          emoji: "🔢",
          right:
            H.t +
            ": " +
            steps.map((s, k) => k + 1 + ". " + plain(s.say)).join("  "),
        });
      feedback(
        ok,
        `<ol class="steps mini">${steps.map((s) => `<li>${stepHTML(s)}</li>`).join("")}</ol>`,
      );
      say(ok ? "Great!" : "Look at the right order.");
    };
    document.getElementById("checkBtn").onclick = check;
    autoSay(ask);
  }

  /* --- name . extension: tap the right part --- */
  function itParts(it) {
    const i = it.file.lastIndexOf(".");
    const parts = [
      { k: "name", t: it.file.slice(0, i) },
      { k: "dot", t: "." },
      { k: "ext", t: it.file.slice(i + 1) },
    ];
    const ask = {
      name: "the [name]",
      dot: "the [dot]",
      ext: "the [extension]",
    }[it.ask];
    let tries = 0;
    app.innerHTML = `${hud()}<section class="card pop fc">
    ${qHTML("Tap " + ask + ".")}
    <div class="parts-file">${ic(it.icon, 110)}<div class="parts">${parts.map((p, k) => `<button type="button" class="part p-${p.k}" data-p="${k}">${esc(p.t)}</button>`).join("")}</div></div>
    <div id="fbx" class="fbx"></div></section>`;
    bindHome();
    document.getElementById("sq").onclick = () => sayQ("Tap " + plain(ask));
    app.querySelectorAll("[data-p]").forEach(
      (b) =>
        (b.onclick = () => {
          const p = parts[+b.dataset.p];
          if (p.k !== it.ask) {
            tries++;
            b.classList.add("wrong");
            say(
              p.k === "dot"
                ? "This is the dot."
                : "This is the " +
                    (p.k === "ext" ? "extension" : "name") +
                    ". Try again!",
            );
            return;
          }
          b.classList.add("right");
          app.querySelectorAll("[data-p]").forEach((x) => (x.disabled = true));
          app.querySelector(".parts").classList.add("shown");
          if (!tries) addPts(1);
          else
            S.miss.push({
              icon: it.icon,
              right: `${it.file}: ${p.t} = ${it.ask === "ext" ? "extension" : it.ask}`,
            });
          feedback(
            true,
            `<span class="ne-ans"><b class="p-name">${esc(parts[0].t)}</b> = name · <b class="p-dot">.</b> = dot · <b class="p-ext">${esc(parts[2].t)}</b> = extension</span>`,
          );
          say(
            it.ask === "dot"
              ? "Yes, the dot."
              : `Yes! ${p.t} is the ${it.ask === "ext" ? "extension" : "name"}.`,
          );
        }),
    );
    autoSay("Tap " + plain(ask));
  }

  /* --- open question: answer out loud or in the notebook, then look at the model answer --- */
  function itOpen(it) {
    app.innerHTML = `${hud()}<section class="card pop fc">
    ${(hasPic(it) ? split : (x, y) => `<div class="row center">${x}</div>${y}`)(
      `${fromTag()}${hasPic(it) ? pic(it) : ""}`,
      `${qHTML(it.q)}
    <p class="hint">Say your answer, or write it in your notebook.</p>
    <div id="fbx" class="fbx"><div class="row center"><button class="btn" id="showBtn" type="button">💡 Show the answer</button></div></div>`,
    )}</section>`;
    bindHome();
    document.getElementById("sq").onclick = () => sayQ(it.q);
    document.getElementById("showBtn").onclick = () => {
      document.getElementById("fbx").innerHTML =
        `<div class="fb ok"><b>💡 A good answer</b><span class="fx">${tx(it.a)}</span></div><p class="hint">Was your answer like this?</p><div class="yn"><button type="button" class="opt big" id="yes">👍 Yes</button><button type="button" class="opt big" id="no">🤔 Not yet</button></div>`;
      readEl(app.querySelector("#fbx .fx"), it.a);
      document.getElementById("yes").onclick = () => {
        addPts(1);
        next();
      };
      document.getElementById("no").onclick = () => {
        S.miss.push({ img: it.img, vis: it.vis, right: it.q + " → " + it.a });
        next();
      };
    };
    autoSayQ(it.q);
  }

  /* --- do it in Mini Windows --- */
  function itSim(it) {
    let cur = 0;
    app.innerHTML = `${hud()}<section class="card pop">
    ${it.q ? `<div class="q"><span class="say big">${kw(it.q)}</span></div>` : ""}
    <div class="cap" id="cap"></div>
    <div class="simwrap"><div id="simbox"></div></div>
    <p class="turn">📱↻ Turn your phone sideways for a bigger screen.</p>
    <div class="row center"><button type="button" class="btn ghost" id="helpBtn">💡 Help</button></div>
    ${it.steps.length > 1 ? `<div id="stepsBox">${stepsHTML(it.steps, 0)}</div>` : ""}
    <div id="fbx" class="fbx"></div></section>`;
    bindHome();
    sim = W.create(document.getElementById("simbox"), { start: it.start });
    const cap = document.getElementById("cap");
    const caption = (k, extra) => {
      const s = it.steps[k];
      if (!s) return;
      cap.innerHTML = `<div class="capt">${it.steps.length > 1 ? `<span class="sno">${k + 1}/${it.steps.length}</span>` : ""}${actPill(s.act)}<span class="sbig">${kw(s.say)}</span><button type="button" class="abtn" id="capSay" aria-label="Listen">🔊</button></div>${extra || ""}${s.act === "type" ? `<div class="row center"><button type="button" class="btn ghost typebtn" id="typeBtn">⌨️ ${esc(s.text)}</button></div>` : ""}${s.act === "key" ? `<div class="row center"><button type="button" class="btn ghost keybtn" id="keyBtn">${esc(keyName(s.key))}</button></div>` : ""}`;
      document.getElementById("capSay").onclick = () => say(s.say);
      const tb = document.getElementById("typeBtn");
      if (tb) tb.onclick = () => sim.typeFor();
      const kb = document.getElementById("keyBtn");
      if (kb) kb.onclick = () => sim.pressKey(s.key);
      const sb = document.getElementById("stepsBox");
      if (sb) sb.innerHTML = stepsHTML(it.steps, k);
    };
    document.getElementById("helpBtn").onclick = () => {
      sim.showHelp();
      const s = it.steps[cur];
      if (s) say(s.say);
    };
    sim.run(it.steps, {
      mode: "try",
      helpAfter: it.steps.length > 1 ? 7000 : 9000,
      onStep: (k, s) => {
        cur = k;
        caption(k);
        return stepSay(s.say);
      },
      onWrong: (s, why) => {
        const msg =
          why === "kind"
            ? s.act === "right"
              ? TOUCH
                ? "Hold your finger on it."
                : "Use the right mouse button."
              : s.act === "dbl"
                ? "Click two times, fast."
                : "Try again."
            : why === "text"
              ? `Check what you typed. Type ${s.text}.`
              : "Not there. Try again!";
        caption(cur, `<div class="fb no"><b>💡 ${esc(msg)}</b></div>`);
        stepSay(msg);
      },
      onDone: (m) => {
        document.getElementById("helpBtn").remove();
        const sb = document.getElementById("stepsBox");
        if (sb) sb.innerHTML = stepsHTML(it.steps, it.steps.length);
        if (!m.wrongs) addPts(1);
        else
          S.miss.push({
            emoji: SIM.ic,
            right: it.steps
              .filter((s) => s.act !== "look")
              .map((s) => plain(s.say))
              .join(" → "),
          });
        cap.innerHTML = "";
        feedback(
          !m.wrongs,
          m.wrongs
            ? "You did it with help. Next time by yourself!"
            : "You did it by yourself!",
        );
      },
    });
  }

  /* --- put the thing in the right place: drag it there, or tap the place --- */
  function itPlace(it) {
    let tries = 0,
      busy = false;
    const T = it.thing || {};
    const spots = shuf(it.spots.map((s, k) => ({ ...s, k })));
    app.innerHTML = `${hud()}<section class="card pop fc">
    <div class="row center">${fromTag()}</div>
    ${qHTML(it.q)}
    <div class="place">
      <button type="button" class="thing" id="thing" aria-label="${esc(plain(T.label || "Drag me"))}">${pic(T, "pic tpic")}${T.label ? `<span>${kw(T.label)}</span>` : ""}</button>
      <p class="hint">✋ Drag it to the right place, or tap the place.</p>
      <div class="spots n${spots.length}">${spots.map((s, j) => `<button type="button" class="spot" data-j="${j}">${hasPic(s) ? pic(s, "pic spic") : ""}<b>${kw(s.t)}</b></button>`).join("")}</div>
    </div>
    <div id="fbx" class="fbx"></div></section>`;
    bindHome();
    document.getElementById("sq").onclick = () => sayQ(plain(it.q));
    const th = document.getElementById("thing");
    const choose = (j) => {
      if (busy) return;
      const s = spots[j];
      const b = app.querySelector(`.spot[data-j="${j}"]`);
      if (s.k !== 0) {
        tries++;
        b.classList.remove("wrong");
        void b.offsetWidth;
        b.classList.add("wrong");
        say(plain(s.t)).then(() => say(s.no || "Try again!"));
        return;
      }
      busy = true;
      b.classList.remove("wrong");
      b.classList.add("right");
      b.insertAdjacentHTML(
        "beforeend",
        `<span class="in-spot">${pic(T, "pic ipic")}</span>`,
      );
      th.classList.add("placed");
      app.querySelectorAll(".spot").forEach((x) => {
        x.disabled = true;
        if (x !== b) x.classList.add("dim");
      });
      const ans = (T.label ? T.label + " → " : "") + "[" + plain(s.t) + "]";
      if (!tries) addPts(1);
      else S.miss.push({ img: T.img, emoji: T.emoji, right: ans });
      say(plain(ans) + ". " + plain(it.x || ""));
      feedback(true, kw(ans) + (it.x ? `<br>${kw(it.x)}` : ""));
    };
    app
      .querySelectorAll(".spot")
      .forEach((b) => (b.onclick = () => choose(+b.dataset.j)));
    th.onpointerdown = (e) => {
      if (busy) return;
      e.preventDefault();
      const r = th.getBoundingClientRect();
      const sx = e.clientX,
        sy = e.clientY;
      let ghost = null;
      try {
        th.setPointerCapture(e.pointerId);
      } catch (_) {}
      const over = (ev) =>
        [...app.querySelectorAll(".spot")].find((b) => {
          const q = b.getBoundingClientRect();
          return (
            ev.clientX >= q.left &&
            ev.clientX <= q.right &&
            ev.clientY >= q.top &&
            ev.clientY <= q.bottom
          );
        });
      const mv = (ev) => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
          ghost = th.cloneNode(true);
          ghost.removeAttribute("id");
          ghost.classList.add("drag");
          ghost.style.width = r.width + "px";
          document.body.appendChild(ghost);
          th.classList.add("ghost");
        }
        if (ghost) {
          ghost.style.left = ev.clientX - r.width / 2 + "px";
          ghost.style.top = ev.clientY - r.height / 2 + "px";
          const o = over(ev);
          app
            .querySelectorAll(".spot")
            .forEach((b) => b.classList.toggle("over", b === o));
        }
      };
      const up = (ev) => {
        th.removeEventListener("pointermove", mv);
        th.removeEventListener("pointerup", up);
        th.removeEventListener("pointercancel", up);
        app
          .querySelectorAll(".spot")
          .forEach((b) => b.classList.remove("over"));
        if (!ghost) {
          say(plain(T.label || it.q));
          return;
        }
        ghost.remove();
        th.classList.remove("ghost");
        const o = over(ev);
        if (o) choose(+o.dataset.j);
      };
      th.addEventListener("pointermove", mv);
      th.addEventListener("pointerup", up);
      th.addEventListener("pointercancel", up);
    };
    autoSayQ(plain(it.q));
  }

  /* --- choose all the right ones --- */
  function itMulti(it) {
    let tries = 0;
    const sel = new Set();
    const opts = shuf(it.opts.map((o, k) => ({ ...o, k })));
    const pics = opts.some(hasPic);
    app.innerHTML = `${hud()}<section class="card pop fc">
    <div class="row center">${fromTag()}</div>
    ${qHTML(it.q)}
    <p class="hint">Tap <b>all</b> the right ones. Then press ✔ Check.</p>
    <div class="multi${pics ? " pics" : ""}">${opts.map((o, j) => `<button type="button" class="mopt" data-j="${j}" aria-pressed="false">${hasPic(o) ? pic(o, "pic mpc") : ""}<span>${kw(o.t)}</span><i class="mk" aria-hidden="true"></i></button>`).join("")}</div>
    <div id="fbx" class="fbx"><div id="tryMsg"></div><div class="row center"><button class="btn" id="checkBtn" type="button" disabled>✔ Check</button></div></div></section>`;
    bindHome();
    document.getElementById("sq").onclick = () => sayQ(plain(it.q));
    const btns = [...app.querySelectorAll(".mopt")];
    btns.forEach(
      (b) =>
        (b.onclick = () => {
          const j = +b.dataset.j;
          if (sel.has(j)) sel.delete(j);
          else {
            sel.add(j);
            say(plain(opts[j].t));
          }
          b.setAttribute("aria-pressed", sel.has(j));
          b.classList.remove("no");
          document.getElementById("checkBtn").disabled = !sel.size;
        }),
    );
    const right = opts.filter((o) => o.ok).map((o) => plain(o.t));
    document.getElementById("checkBtn").onclick = () => {
      const ok = opts.every((o, j) => !!o.ok === sel.has(j));
      if (!ok && tries < 1) {
        tries++;
        let bad = 0;
        btns.forEach((b, j) => {
          if (sel.has(j) && !opts[j].ok) {
            b.classList.add("no");
            bad++;
          }
        });
        const msg = bad
          ? "Almost! The red ones are not right."
          : "Almost! Find one more.";
        document.getElementById("tryMsg").innerHTML =
          `<div class="fb no"><b>${msg}</b></div>`;
        say(msg + " Try again!");
        return;
      }
      btns.forEach((b, j) => {
        b.disabled = true;
        b.classList.remove("no");
        if (opts[j].ok) b.classList.add("ok");
        else if (sel.has(j)) b.classList.add("no");
        else b.classList.add("dim");
      });
      if (ok && !tries) addPts(1);
      else
        S.miss.push({
          emoji: "✅",
          right: plain(it.q) + " → " + right.join(", "),
        });
      say(ok ? "" : "The right ones are: " + right.join(", "));
      feedback(
        ok,
        (ok ? "" : esc(right.join(" · "))) + (it.x ? `<br>${kw(it.x)}` : ""),
      );
    };
    autoSayQ(plain(it.q));
  }

  /* --- touch practice on a pretend tablet: tap, swipe, pinch, draw with a stylus --- */
  function itTouch(it) {
    const g = it.g;
    let fin = false;
    const HINT = {
      tap: "Tap the star with one finger.",
      swipe: "Put your finger on the picture and slide it to the left.",
      pinch: TOUCH
        ? "Put two fingers on the picture and move them apart."
        : "Put two fingers on the touchpad and move them apart, or press ＋.",
      draw: "Follow the dotted line with your finger, like a stylus.",
    }[g];
    app.innerHTML = `${hud()}<section class="card pop fc">
    ${qHTML(it.q)}
    <div class="tablet t-${g}"><div class="tscreen" id="ts"></div></div>
    <p class="hint" id="thint">👆 ${esc(HINT)}</p>
    <div class="tdots" id="tdots"></div>
    <div id="fbx" class="fbx"></div></section>`;
    bindHome();
    document.getElementById("sq").onclick = () => sayQ(plain(it.q));
    const ts = document.getElementById("ts");
    const dots = (n, k) =>
      (document.getElementById("tdots").innerHTML = Array.from(
        { length: n },
        (_, i) => `<i class="${i < k ? "on" : ""}"></i>`,
      ).join(""));
    const finish = () => {
      if (fin) return;
      fin = true;
      addPts(1);
      say("Great! " + plain(it.x || ""));
      feedback(true, kw(it.x || "You did it!"));
    };
    if (g === "tap") {
      let n = 0;
      const put = () => {
        ts.innerHTML = `<button type="button" class="tstar" id="tstar" aria-label="Star" style="left:${10 + Math.random() * 70}%;top:${12 + Math.random() * 60}%">⭐</button>`;
        document.getElementById("tstar").onclick = () => {
          n++;
          dots(3, n);
          if (n >= 3) {
            ts.innerHTML = '<div class="tbig">🎉</div>';
            finish();
          } else {
            say(["One!", "Two!"][n - 1]);
            put();
          }
        };
      };
      dots(3, 0);
      put();
    } else if (g === "swipe") {
      const P = it.pics;
      let k = 0;
      ts.innerHTML = `<div class="tstrip" id="tstrip">${P.map((p) => `<div class="tpg"><img src="${IMG(p)}" alt="" draggable="false"></div>`).join("")}</div>`;
      const strip = document.getElementById("tstrip");
      const go = (d) => {
        k = Math.max(0, Math.min(P.length - 1, k + d));
        strip.style.transform = `translateX(${-k * 100}%)`;
        dots(P.length, k + 1);
        if (k === P.length - 1) finish();
      };
      dots(P.length, 1);
      let x0 = null;
      ts.onpointerdown = (e) => {
        x0 = e.clientX;
        try {
          ts.setPointerCapture(e.pointerId);
        } catch (_) {}
      };
      ts.onpointerup = (e) => {
        if (x0 === null) return;
        const dx = e.clientX - x0;
        x0 = null;
        if (dx < -40) go(1);
        else if (dx > 40) go(-1);
      };
      ts.onpointercancel = () => (x0 = null);
    } else if (g === "pinch") {
      let sc = 1;
      ts.innerHTML = `<img class="tzoom" id="tz" src="${IMG(it.img)}" alt="" draggable="false">${TOUCH ? "" : `<div class="tzb"><button type="button" class="abtn" id="zOut" aria-label="Zoom out">－</button><button type="button" class="abtn" id="zIn" aria-label="Zoom in">＋</button></div>`}`;
      const img = document.getElementById("tz");
      const setSc = (v) => {
        sc = Math.max(1, Math.min(3, v));
        img.style.transform = `scale(${sc})`;
        dots(1, sc >= 1.8 ? 1 : 0);
        if (sc >= 1.8) finish();
      };
      dots(1, 0);
      const pts = new Map();
      let d0 = 0,
        s0 = 1;
      const dist = () => {
        const [a, b] = [...pts.values()];
        return Math.hypot(a.x - b.x, a.y - b.y);
      };
      ts.onpointerdown = (e) => {
        if (e.target.closest("button")) return; // the ＋ / － buttons
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try {
          ts.setPointerCapture(e.pointerId);
        } catch (_) {}
        if (pts.size === 2) {
          d0 = dist();
          s0 = sc;
        }
      };
      ts.onpointermove = (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2 && d0 > 0) setSc((s0 * dist()) / d0);
      };
      const lift = (e) => {
        pts.delete(e.pointerId);
        d0 = 0;
      };
      ts.onpointerup = lift;
      ts.onpointercancel = lift;
      // a laptop touchpad pinch arrives as ctrl + wheel
      ts.addEventListener(
        "wheel",
        (e) => {
          if (!e.ctrlKey) return;
          e.preventDefault();
          setSc(sc * (e.deltaY < 0 ? 1.08 : 0.93));
        },
        { passive: false },
      );
      const zi = document.getElementById("zIn");
      if (zi) {
        zi.onclick = () => setSc(sc + 0.4);
        document.getElementById("zOut").onclick = () => setSc(sc - 0.4);
      }
    } else if (g === "draw") {
      // a wavy line with 9 check points; draw over all of them
      const CP = Array.from({ length: 9 }, (_, i) => ({
        x: 40 + i * 40,
        y: 110 + Math.sin(i * 0.9) * 55,
      }));
      const path = "M" + CP.map((p) => `${p.x} ${p.y}`).join(" L");
      ts.innerHTML = `<svg viewBox="0 0 400 220" class="tdraw" id="tsvg"><path d="${path}" class="guide"/>${CP.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="9" class="cp" data-i="${i}"/>`).join("")}<polyline class="ink" id="tink" points=""/></svg>`;
      const svg = document.getElementById("tsvg");
      const ink = document.getElementById("tink");
      const hit = new Set();
      let pts = [],
        down = false;
      dots(CP.length, 0);
      const at = (e) => {
        const r = svg.getBoundingClientRect();
        return {
          x: ((e.clientX - r.left) / r.width) * 400,
          y: ((e.clientY - r.top) / r.height) * 220,
        };
      };
      const add = (e) => {
        const p = at(e);
        pts.push(Math.round(p.x) + "," + Math.round(p.y));
        ink.setAttribute("points", pts.join(" "));
        CP.forEach((c, i) => {
          if (!hit.has(i) && Math.hypot(c.x - p.x, c.y - p.y) < 22) {
            hit.add(i);
            svg.querySelector(`[data-i="${i}"]`).classList.add("on");
          }
        });
        dots(CP.length, hit.size);
        if (hit.size === CP.length) finish();
      };
      svg.onpointerdown = (e) => {
        down = true;
        try {
          svg.setPointerCapture(e.pointerId);
        } catch (_) {}
        add(e);
      };
      svg.onpointermove = (e) => {
        if (down) add(e);
      };
      svg.onpointerup = () => (down = false);
      svg.onpointercancel = () => (down = false);
    }
    autoSay(plain(it.q) + " " + HINT);
  }

  /* --- word search: tap the first letter, then the last letter (or drag) --- */
  function wsGrid(words, n) {
    const dirs = [
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    for (let t0 = 0; t0 < 200; t0++) {
      const g = Array.from({ length: n }, () => Array(n).fill(""));
      let ok = true;
      for (const w of words.slice().sort((a, b) => b.length - a.length)) {
        let put = false;
        for (let t = 0; t < 300 && !put; t++) {
          const [dr, dc] = pick(dirs);
          const r0 = Math.floor(Math.random() * (n - dr * (w.length - 1)));
          const c0 = Math.floor(Math.random() * (n - dc * (w.length - 1)));
          let fits = true;
          for (let i = 0; i < w.length && fits; i++) {
            const ch = g[r0 + dr * i][c0 + dc * i];
            if (ch && ch !== w[i]) fits = false;
          }
          if (!fits) continue;
          for (let i = 0; i < w.length; i++) g[r0 + dr * i][c0 + dc * i] = w[i];
          put = true;
        }
        if (!put) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      const AB = "ABCDEFGHIJKLMNOPRSTUVWY";
      return g.map((row) => row.map((ch) => ch || pick(AB.split(""))));
    }
  }
  function itWsearch(it) {
    const n = it.size || 10;
    const W8 = it.words.map((t) => ({
      t,
      w: t.toUpperCase().replace(/[^A-Z0-9]/g, ""),
      found: false,
      help: false,
    }));
    const g = wsGrid(
      W8.map((x) => x.w),
      n,
    );
    let start = null,
      fin = false;
    app.innerHTML = `${hud()}<section class="card pop fc">
    <div class="row center">${fromTag()}</div>
    ${qHTML(it.q)}
    <p class="hint">Tap the <b>first</b> letter, then the <b>last</b> letter. Words go → across, ↓ down or ↘ on a slant.</p>
    <div class="ws-wrap"><div class="ws" id="ws" style="--n:${n}">${g.map((row, r) => row.map((ch, c) => `<span class="wc" data-r="${r}" data-c="${c}">${ch}</span>`).join("")).join("")}</div>
    <ul class="ws-list" id="wsl"></ul></div>
    <div id="fbx" class="fbx"><div class="row center"><button class="btn ghost" id="helpBtn" type="button">💡 Help</button></div></div></section>`;
    bindHome();
    document.getElementById("sq").onclick = () => sayQ(plain(it.q));
    const grid = document.getElementById("ws");
    const cell = (r, c) => grid.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    const list = () =>
      (document.getElementById("wsl").innerHTML = W8.map(
        (x) =>
          `<li class="${x.found ? "ok" : ""}">${x.found ? "✓ " : ""}${esc(x.t)}</li>`,
      ).join(""));
    list();
    const line = (a, b) => {
      const dr = Math.sign(b.r - a.r),
        dc = Math.sign(b.c - a.c);
      const len = Math.max(Math.abs(b.r - a.r), Math.abs(b.c - a.c)) + 1;
      if (
        (b.r - a.r &&
          b.c - a.c &&
          Math.abs(b.r - a.r) !== Math.abs(b.c - a.c)) ||
        len < 2
      )
        return null;
      return Array.from({ length: len }, (_, i) => ({
        r: a.r + dr * i,
        c: a.c + dc * i,
      }));
    };
    const clearSel = () =>
      grid.querySelectorAll(".sel").forEach((x) => x.classList.remove("sel"));
    const tryLine = (a, b) => {
      clearSel();
      const cs = line(a, b);
      if (!cs) {
        say("Try again!");
        return;
      }
      const s = cs.map((p) => g[p.r][p.c]).join("");
      const x = W8.find(
        (x) => !x.found && (x.w === s || x.w === [...s].reverse().join("")),
      );
      if (!x) {
        cs.forEach((p) => {
          const el = cell(p.r, p.c);
          el.classList.add("bad");
          setTimeout(() => el.classList.remove("bad"), 450);
        });
        say("Not a word. Try again!");
        return;
      }
      x.found = true;
      cs.forEach((p) => cell(p.r, p.c).classList.add("found"));
      if (!x.help) addPts(1);
      else S.miss.push({ emoji: "🔎", right: x.t });
      list();
      say(x.t);
      if (W8.every((y) => y.found) && !fin) {
        fin = true;
        feedback(true, `All ${W8.length} words found!`);
      }
    };
    const at = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      return el && el.classList.contains("wc") && grid.contains(el)
        ? { r: +el.dataset.r, c: +el.dataset.c }
        : null;
    };
    let downAt = null;
    grid.onpointerdown = (e) => {
      if (fin) return;
      e.preventDefault();
      const p = at(e);
      if (!p) return;
      try {
        grid.releasePointerCapture(e.pointerId);
      } catch (_) {}
      if (start && (start.r !== p.r || start.c !== p.c)) {
        const s = start;
        start = null;
        downAt = null;
        tryLine(s, p);
        return;
      }
      start = p;
      downAt = p;
      clearSel();
      cell(p.r, p.c).classList.add("sel");
    };
    grid.onpointermove = (e) => {
      if (!downAt || !start) return;
      const p = at(e);
      if (!p) return;
      const cs = line(start, p);
      clearSel();
      (cs || [start]).forEach((q) => cell(q.r, q.c).classList.add("sel"));
    };
    grid.onpointerup = (e) => {
      if (!downAt) return;
      const p = at(e);
      downAt = null;
      if (p && start && (p.r !== start.r || p.c !== start.c)) {
        const s = start;
        start = null;
        tryLine(s, p);
      }
    };
    document.getElementById("helpBtn").onclick = () => {
      const x = W8.find((y) => !y.found);
      if (!x) return;
      x.help = true;
      for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++)
          for (const [dr, dc] of [
            [0, 1],
            [1, 0],
            [1, 1],
          ]) {
            const cs = line(
              { r, c },
              { r: r + dr * (x.w.length - 1), c: c + dc * (x.w.length - 1) },
            );
            if (
              cs &&
              cs.every((p) => p.r < n && p.c < n) &&
              cs.map((p) => g[p.r][p.c]).join("") === x.w
            ) {
              const el = cell(r, c);
              el.classList.add("hint");
              setTimeout(() => el.classList.remove("hint"), 2500);
              say("Look for " + x.t + ". It starts here.");
              return;
            }
          }
    };
    autoSayQ(plain(it.q));
  }

  /* --- tap the right words in a sentence or a paragraph (English) ---
     {type: "tapw", q, s: "the text", ans: {word: "label shown under it"}};  fix: true → the words are spelling mistakes,
     the label is the right spelling. A word counts once even if it is in the text twice.
     « Read taps » (off when the page opens): while it is on, the first tap on a word only reads it aloud
     (for a child who can't read it yet) and a second tap on the same word chooses it. */
  function itTap(it) {
    const key = (w) =>
      w
        .replace(/^[“"‘'(]+|[”"’'),.!?:;]+$/g, "")
        .replace(/[’]/g, "'")
        .toLowerCase();
    const ans = {};
    Object.keys(it.ans).forEach((k) => (ans[key(k)] = it.ans[k]));
    const need = Object.keys(ans).length;
    const found = new Set();
    let wrong = 0,
      helped = 0,
      fin = false,
      picked = null; // the word tapped once: heard, not chosen yet
    const paras = String(it.s).split(/\n/);
    const words = paras
      .map(
        (p) =>
          `<p>${p
            .split(/\s+/)
            .filter(Boolean)
            .map(
              (w) =>
                `<button type="button" class="tw" data-k="${esc(key(w))}">${esc(w)}</button>`,
            )
            .join(" ")}</p>`,
      )
      .join("");
    // a long paragraph takes the whole width; its picture goes small above it
    const long = String(it.s).length > 180;
    const side = `${fromTag()}${hasPic(it) ? pic(it) : ""}`;
    const main = `${qHTML(it.q)}
    <div class="tapbox${it.fix ? " fix" : ""}${long ? " long" : ""}">${words}</div>
    <p class="hint" id="tcount">Found <b>0</b> / ${need}</p>
    <div class="row center"><button type="button" class="abtn sm" id="tapSay" aria-pressed="${tapSay}"></button><span class="hint" id="tapHint"></span></div>
    <div id="fbx" class="fbx"><div class="row center"><button class="btn ghost" id="helpBtn" type="button">💡 Help</button></div></div>`;
    app.innerHTML = `${hud()}<section class="card pop fc">${hasPic(it) && !long ? split(side, main) : `<div class="row center">${fromTag()}${hasPic(it) ? pic(it, "pic mini") : ""}</div>${main}`}</section>`;
    bindHome();
    const qs = plain(it.q);
    document.getElementById("sq").onclick = () => sayQ(qs);
    const btns = [...app.querySelectorAll(".tw")];
    const tsBtn = document.getElementById("tapSay");
    const tapLabel = () => {
      tsBtn.textContent = "👆 Read taps: " + (tapSay ? "On" : "Off");
      tsBtn.setAttribute("aria-pressed", tapSay);
      document.getElementById("tapHint").textContent = tapSay
        ? "Tap a word to hear it. Tap it again to choose it."
        : "";
    };
    tapLabel();
    tsBtn.onclick = () => {
      tapSay = !tapSay;
      if (!tapSay && picked) {
        picked.classList.remove("pick");
        picked = null;
      }
      tapLabel();
    };
    const mark = (b) => {
      const k = b.dataset.k;
      btns
        .filter((x) => x.dataset.k === k)
        .forEach((x, j) => {
          x.classList.add("ok");
          x.disabled = true;
          if (!j && ans[k])
            x.insertAdjacentHTML("beforeend", `<small>${esc(ans[k])}</small>`);
        });
    };
    const finish = () => {
      fin = true;
      const got = Math.max(0, need - wrong - helped);
      addPts(got);
      if (got < need)
        S.miss.push({
          img: it.img,
          vis: it.vis,
          emoji: it.emoji,
          right:
            plain(it.q) +
            " → " +
            Object.keys(it.ans)
              .map((k) =>
                it.fix
                  ? `${k} → [${it.ans[k]}]`
                  : `[${k}]${it.ans[k] ? " (" + it.ans[k] + ")" : ""}`,
              )
              .join(", "),
        });
      document.getElementById("helpBtn").remove();
      say(got === need ? pick(PRAISE) : "Well done!").then(() =>
        it.x ? readEl(app.querySelector("#fbx .fx"), it.x) : null,
      );
      feedback(got === need, it.x ? `<span class="fx">${tx(it.x)}</span>` : "");
    };
    btns.forEach(
      (b) =>
        (b.onclick = () => {
          if (fin) return;
          const k = b.dataset.k;
          if (found.has(k)) return;
          const word = b.textContent.replace(/[.,!?;:”“"]/g, "");
          if (tapSay && picked !== b) {
            if (picked) picked.classList.remove("pick");
            picked = b;
            b.classList.add("pick");
            say(word, true);
            return;
          }
          const heard = picked === b; // read aloud by the first tap
          b.classList.remove("pick");
          picked = null;
          if (ans[k] !== undefined) {
            found.add(k);
            mark(b);
            document.querySelector("#tcount b").textContent = found.size;
            say(it.fix ? ans[k] : heard ? pick(PRAISE) : word, true);
            if (found.size === need) setTimeout(finish, 700);
            return;
          }
          wrong++;
          b.classList.remove("no");
          void b.offsetWidth;
          b.classList.add("no");
          const again = it.fix
            ? "This word is spelled right. Try again!"
            : "Try again!";
          if (heard) say(again, true);
          else say(word, true).then(() => say(again));
        }),
    );
    document.getElementById("helpBtn").onclick = () => {
      const k = Object.keys(ans).find((x) => !found.has(x));
      const b = btns.find((x) => x.dataset.k === k);
      if (!b) return;
      helped++;
      b.classList.add("hint");
      setTimeout(() => b.classList.remove("hint"), 2500);
      say("Look here.");
    };
    autoSayQ(qs);
  }

  /* --- sort words into boxes (English sounds and patterns) ---
     {type: "sort", q, cols: [{k, t, ex, e}], words: [{w, k: "ee" | ["ea", "y"], e, vis, x}], mark: ["like", "as"]}: tap a word, then tap its box.
     A word with vis (or src) and x shows its picture explanation under the boxes when it is tapped;
     mark colours those words in the chips and the box examples (signal words). */
  function itSort(it) {
    const bank = shuf(it.words.map((w, i) => ({ ...w, i })));
    const okFor = (w, k) => (Array.isArray(w.k) ? w.k : [w.k]).includes(k);
    let sel = null,
      fin = false;
    const tries = {};
    let pts = 0;
    const marked = (t) =>
      it.mark
        ? String(t)
            .split(/(\s+)/)
            .map((p) =>
              it.mark.includes(p.replace(/[^A-Za-z']/g, "").toLowerCase())
                ? `<span class="sig">${esc(p)}</span>`
                : esc(p),
            )
            .join("")
        : esc(t);
    app.innerHTML = `${hud()}<section class="card pop">
    <div class="row center">${fromTag()}</div>
    ${qHTML(it.q)}
    <p class="hint">Tap a word to hear it. Then tap its box.</p>
    <div class="sort-bank" id="sbank"></div>
    <div class="sort-cols n${it.cols.length}" id="scols">${it.cols
      .map(
        (c) =>
          `<button type="button" class="scol" data-c="${esc(c.k)}"><span class="sh">${c.e ? `<span class="se">${esc(c.e)}</span>` : ""}<b>${esc(c.t)}</b>${c.ex ? `<small>${it.mark ? marked(c.ex) : tx(c.ex)}</small>` : ""}</span><span class="sin"></span></button>`,
      )
      .join("")}</div>
    <div class="sort-pic" id="spic" hidden></div>
    <div id="fbx" class="fbx"></div></section>`;
    bindHome();
    const qs = plain(it.q);
    document.getElementById("sq").onclick = () => sayQ(qs);
    const chip = (w, cls) =>
      `<span class="schip ${cls || ""}" data-i="${w.i}">${w.e ? `<span class="se">${esc(w.e)}</span>` : ""}${marked(w.w)}</span>`;
    // the picture explanation of a word, under the boxes
    function explain(w) {
      const box = document.getElementById("spic");
      if (!(w.vis || w.src) || !w.x) return;
      box.hidden = false;
      box.innerHTML = `${pic(w, "pic card")}<div class="spx"><p class="spw">${marked(w.w)}</p><p>${tx(w.x)}</p></div>`;
    }
    function draw() {
      document.getElementById("sbank").innerHTML = bank
        .map(
          (w) =>
            `<button type="button" class="schip${sel === w.i ? " sel" : ""}" data-w="${w.i}">${w.e ? `<span class="se">${esc(w.e)}</span>` : ""}${marked(w.w)}</button>`,
        )
        .join("");
      app.querySelectorAll("[data-w]").forEach(
        (b) =>
          (b.onclick = () => {
            if (fin) return;
            const i = +b.dataset.w;
            sel = sel === i ? null : i;
            say(it.words[i].w, true);
            if (sel !== null) explain(it.words[i]);
            draw();
          }),
      );
    }
    draw();
    app.querySelectorAll(".scol").forEach(
      (c) =>
        (c.onclick = () => {
          if (fin) return;
          const col = it.cols.find((x) => x.k === c.dataset.c);
          if (sel === null) {
            say(col.t + (col.ex ? ", as in " + plain(col.ex) : ""));
            return;
          }
          const w = { ...it.words[sel], i: sel };
          if (!okFor(w, col.k)) {
            tries[w.i] = (tries[w.i] || 0) + 1;
            c.classList.remove("no");
            void c.offsetWidth;
            c.classList.add("no");
            say("Not this box. Try again!");
            return;
          }
          if (!tries[w.i]) pts++;
          else
            S.miss.push({ emoji: w.e || "🔤", right: `${w.w} → [${col.t}]` });
          bank.splice(
            bank.findIndex((x) => x.i === w.i),
            1,
          );
          c.querySelector(".sin").insertAdjacentHTML(
            "beforeend",
            chip(w, "ok"),
          );
          sel = null;
          say(w.w + ". " + col.t, true);
          draw();
          if (!bank.length) {
            fin = true;
            addPts(pts);
            feedback(
              pts === it.words.length,
              pts === it.words.length
                ? "All in the right boxes!"
                : `${pts} / ${it.words.length} the first time.`,
            );
          }
        }),
    );
    autoSayQ(qs);
  }

  /* ================= END ================= */
  function star(on) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" fill="${on ? "var(--hl)" : "var(--card)"}" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }
  function end() {
    leave();
    const pct = Math.round((S.score / Math.max(1, S.max)) * 100);
    const st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const msg =
      pct === 100
        ? "Perfect!"
        : pct >= 90
          ? "Excellent!"
          : pct >= 70
            ? "Very good!"
            : "Good work, keep going!";
    if (S.key && pct >= 70) setDone(S.key);
    app.innerHTML = `<section class="card pop">
    <span class="eyebrow">${esc(S.title)}</span>
    <div class="big-score">${S.score}<small> / ${S.max}</small></div>
    <div class="stars">${[0, 1, 2].map((i) => star(i < st)).join("")}</div>
    <h2>${msg}</h2>
    <div class="row"><button class="btn big" id="againBtn" type="button">↺ Again</button><button class="btn ghost" id="menuBtn" type="button">← Lesson</button></div>
  </section>
  ${S.miss.length ? `<section class="card"><h3>Let's look again <small class="muted">(${S.miss.length})</small></h3><ul class="review">${S.miss.map((m) => `<li>${hasPic(m) ? pic(m, "pic rv" + (m.vis || m.icon ? " vis" : "")) : ""}<div>${kw(m.right)}</div></li>`).join("")}</ul></section>` : ""}`;
    say(msg);
    document.getElementById("againBtn").onclick = () => {
      S.i = 0;
      S.score = 0;
      S.miss = [];
      S.items = S.items.map((x) =>
        x.type === "mc" || x.type === "parts" ? x : x,
      );
      show();
    };
    document.getElementById("menuBtn").onclick = S.back || home;
    top0();
  }

  // A direct link opens its game or exercise ("#ex/handson", "#play/quiz"; ← then goes to its tab and its section),
  // a school video of the Learn or Stories tab ("#learn/how-we-see")
  // or its tab ("#ex"); a link to a game or exercise the lesson no longer has opens the tab.
  const [t0, k0] = ((window.Kit && Kit.link && Kit.link.get()) || "").split(
    "/",
  );
  const G0 = t0 === "play" ? (L.games || []).findIndex((g) => g.k === k0) : -1;
  const X0 =
    t0 === "ex" ? (L.exercises || []).findIndex((x) => x.k === k0) : -1;
  if (TABS.some((t) => t.k === t0)) {
    tab = t0;
    store.set("cs-tab-" + LK, tab);
  }
  const g0 = G0 >= 0 ? L.games[G0].g : X0 >= 0 ? L.exercises[X0].g : null;
  if (g0) store.set(`cs-sec-${LK}-${tab}`, g0);
  const V0 = (L.videos || []).findIndex((v) => v.k === k0 && vidTab(v) === t0);
  if (G0 >= 0) startGame(G0);
  else if (X0 >= 0) startExercise(X0);
  else home();
  // "#learn/<video>", "#stories/<video>": the tab with the video's pop-up open
  if (V0 >= 0) playVideo(L.videos[V0], false);
})();
