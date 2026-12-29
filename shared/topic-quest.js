// Topic Quest engine: a revision made of topics on a trail; every topic is a few short tasks (English revisions).
// The questions, the matching and the score look like the Quest (shared/quest.js); its own look: the trail and the game ticket.
// A page loads theme.css, quiz.css, drag-words.css, arcade.css, topic-quest.css, then common.js, quiz-common.js,
// its data file (window.TOPIC_QUEST), arcade.js, then this file.
//
// window.TOPIC_QUEST = {
//   key: "g4en-t2-final",               // localStorage key prefix
//   hub: "../../term-1/english/index.html",
//   eyebrow: "Grade 4 English · Final exam, Term 2",
//   title: ["Word", "Trail"],           // two words of the big title
//   games: { price: 2, secs: 120, bonus: 30 },  // a reward game costs `price` stamps; a finished task gives 1 stamp (or its own `stamps`);
//           // a game lasts secs seconds, bonus more when no task since the last game had a mistake. No games: no ticket.
//   videos: [{ t, video }],             // optional: videos of the whole revision (Kit.videos)
//   topics: [ { k, ic, t, sub, c: "cool" (theme colour), videos: [{ t, video }],   // optional: the topic's own videos
//     tasks: [ { k, ic, t, how, stamps, keep: true (items stay in order), rule: { t, lines } (the 💡 Help button), items } ] } ]
//           // a topic without tasks shows « Soon »
// };
// A task (or one item) with a text to read has text: { t, parts: [{ h: heading, p: "…" }], svg: a map in a 320×180 box, cap }:
// the task opens with the text, one part on a page (e: its picture, w: [[hard word, meaning]]), a sentence on a line, and the map on the last page
// (look: what to find on it); then the whole text stays next to every question; at: the part with the answer, lit after the answer.
// Items (e: emoji picture, x: why):
//   { type: "mc", q, o: [answers, the right one first], e, x }
//   { type: "fix", s: "Right now, the boys [was] playing.", o: [right word, …], e, x }   tap the wrong word, then choose the right one
//   { type: "build", from, q, a: "She wrote a letter.", more: [extra words], e, x }      the new sentence from word tiles
//   { type: "match", q, p: [[emoji, left, right], …] }
//   { type: "find", s: "He took a [raincoat] and a [flashlight].", what: "compound words", e, x }   tap every word in [ ], a point each
//   { type: "sort", q, boxes: ["💧 water", …], w: [["hydrant", 0], …], x }            put every word in its box, a point each
//   { type: "order", q, a: ["I think …", "First, …"], e, x }                           sentences of a paragraph, put in order
//   { type: "write", word, q, a: model sentence, e, sum: true (then shows all the sentences of the task together) }                                     his own sentence, written or said: no right or wrong
// « Read taps » (as in the Quest, off when the page opens): while it is on, an answer, a word or a tile is read aloud when it is tapped,
// and a tapped answer is only chosen: « Check » marks it.
(function () {
  const D = window.TOPIC_QUEST;
  const { esc, shuf, pick, star } = Kit;
  const app = document.getElementById("app");
  const $ = (id) => document.getElementById(id);
  const GAMES = window.Arcade && D.games;

  /* ---------- what is saved on this device ---------- */
  const load = (k, d) => {
    try {
      const v = JSON.parse(localStorage.getItem(D.key + "-" + k));
      return v === null ? d : v;
    } catch (e) {
      return d;
    }
  };
  const store = (k, v) => {
    try {
      localStorage.setItem(D.key + "-" + k, JSON.stringify(v));
    } catch (e) {}
  };
  const best = load("best", {}); // "tenses/clues" → stars of the best try (0–3)
  let stamps = load("stamps", 0),
    clean = load("clean", true); // no mistake since the last game
  const id = (T, K) => T.k + "/" + K.k;
  const isDone = (T, K) => best[id(T, K)] !== undefined;
  const doneIn = (T) => T.tasks.filter((K) => isDone(T, K)).length;

  /* ---------- reading aloud ---------- */
  const V = Kit.voice("en-US");
  let turn = 0; // a newer sound stops the sentences still waiting of an older one
  const hush = () => {
    turn++;
    V.hush();
  };
  const say = (t) => {
    hush();
    const words = t
      .replace(/_+/g, "…")
      .replace(/\p{Extended_Pictographic}/gu, "")
      .trim();
    setTimeout(() => V.say(words, 0.75), 60);
  };
  let tapSay = false, // « Read taps »
    onTapSay = null; // what the question does when it is switched
  const tapRead = (t) => tapSay && say(t);
  const tapLabel = () => "👆 Read taps: " + (tapSay ? "On" : "Off");
  const ear = (t) =>
    V.ok
      ? `<button type="button" class="abtn sm" data-say="${esc(t)}" aria-label="Listen">🔊</button>`
      : "";

  /* ---------- the game ticket ---------- */
  const won = () => !!GAMES && stamps >= GAMES.price;
  const toGame = () => {
    const left = GAMES.price - stamps;
    return won()
      ? "Your ticket is full: play a game!"
      : `${left} more task${left === 1 ? "" : "s"} to a game`;
  };
  // the ticket floats in the top right corner of every screen (as the circle of the Quest does), a star for every stamp;
  // tap: a full ticket opens the games (not in the middle of a task); fresh: the last stamp is new
  function ticket(tap, fresh) {
    if (!GAMES) return "";
    const n = GAMES.price,
      have = Math.min(stamps, n),
      go = tap && won(),
      tag = go ? "button" : "div";
    const inside = won()
      ? `<b>${go ? "Play!" : "Full!"}</b>`
      : n > 3
        ? `<b>${have}/${n}</b>`
        : Array.from(
            { length: n },
            (_, i) =>
              `<i class="${i < have ? "on" : ""}${fresh && i === have - 1 ? " new" : ""}">${star(i < have)}</i>`,
          ).join("");
    return `<${tag} class="tq-ticket${won() ? " won" : ""}" ${go ? `type="button" data-play` : `role="img"`} aria-label="Game ticket. ${toGame()}"><svg viewBox="0 0 132 60" aria-hidden="true"><path d="M8 2H124a6 6 0 0 1 6 6V22a8 8 0 0 0 0 16V52a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V38a8 8 0 0 0 0-16V8a6 6 0 0 1 6-6Z"/><path class="cut" d="M46 8V52"/></svg><span class="tq-tk" aria-hidden="true">🎮</span><span class="tq-holes" aria-hidden="true">${inside}</span></${tag}>`;
  }
  const gameLine = () =>
    GAMES ? `<p class="to-game">🎮 <span>${toGame()}</span></p>` : "";

  // the emoji picture of a question or a page (only e: Kit.qPic takes p for a file name, here p is the pairs or the text)
  const pic = (q) => Kit.qPic({ e: q.e });
  const top = () => window.scrollTo({ top: 0 });
  // the buttons every screen can have; back: where the game returns to
  function bind(back, videos) {
    app
      .querySelectorAll("[data-say]")
      .forEach((b) => (b.onclick = () => say(b.dataset.say)));
    app
      .querySelectorAll("[data-play]")
      .forEach((b) => (b.onclick = () => reward(back)));
    if ($("videoBtn"))
      $("videoBtn").onclick = () => {
        hush();
        Kit.videos.open(videos);
      };
  }

  /* ---------- the trail ---------- */
  function home() {
    hush();
    Kit.link.set("");
    app.innerHTML = `<div class="topbar tq-bar"><a class="back" href="${esc(D.hub)}">← English</a><span class="eyebrow">${esc(D.eyebrow)}</span></div>${ticket(true)}
  <section class="card pop">
    <div class="tq-head"><h1 class="hero-title"><span class="p">${esc(D.title[0])}</span> <span class="k">${esc(D.title[1])}</span></h1>${Kit.videos.html(D.videos)}</div>
    ${gameLine()}
    <div class="tq-trail">${D.topics
      .map((T, i) => {
        const n = (T.tasks || []).length,
          d = n ? doneIn(T) : 0;
        return `<button type="button" class="tq-stop${n && d === n ? " done" : ""}" style="--c:var(--${esc(T.c)})" data-t="${i}" ${n ? "" : "disabled"}><span class="tq-no">${n && d === n ? "✓" : i + 1}</span><span class="tq-ic" aria-hidden="true">${T.ic}</span><b>${esc(T.t)}</b><span class="tq-sub">${esc(T.sub)}</span>${n ? `<span class="tq-dots" role="img" aria-label="${d} of ${n} tasks done">${T.tasks.map((K) => `<i class="${isDone(T, K) ? "on" : ""}"></i>`).join("")}</span>` : `<span class="tq-soon">Soon</span>`}</button>`;
      })
      .join("")}</div>
  </section>`;
    app
      .querySelectorAll("[data-t]")
      .forEach((b) => (b.onclick = () => topic(D.topics[+b.dataset.t])));
    bind(home, D.videos);
    top();
  }

  /* ---------- one topic: its videos and tasks ---------- */
  function topic(T) {
    hush();
    Kit.link.set(T.k);
    app.innerHTML = `<div class="topbar tq-bar"><button type="button" class="abtn" id="homeBtn">← All topics</button><span class="eyebrow">${doneIn(T)} of ${T.tasks.length} tasks done</span></div>${ticket(true)}
  <section class="card pop tq-topic" style="--c:var(--${esc(T.c)})">
    <div class="tq-head"><h2><span aria-hidden="true">${T.ic}</span> ${esc(T.t)}</h2>${Kit.videos.html(T.videos)}</div>
    ${gameLine()}
    <div class="tq-tasks">${T.tasks.map((K, i) => `<button type="button" class="tq-task${isDone(T, K) ? " done" : ""}" data-k="${i}"><span class="tq-ic" aria-hidden="true">${K.ic}</span><span class="tq-in"><b>${esc(K.t)}</b><span class="tq-sub">${esc(K.how)}</span></span>${isDone(T, K) ? `<span class="stars">${[0, 1, 2].map((s) => star(s < best[id(T, K)])).join("")}</span>` : `<span class="tq-n">${K.items.length}</span>`}</button>`).join("")}</div>
  </section>`;
    $("homeBtn").onclick = home;
    app
      .querySelectorAll("[data-k]")
      .forEach((b) => (b.onclick = () => start(T, T.tasks[+b.dataset.k])));
    bind(() => topic(T), T.videos);
    top();
  }

  /* ---------- one task ---------- */
  const S = {};
  const points = (q) =>
    q.type === "find" ? q.s.split("[").length - 1 : (q.p || q.w || [1]).length;
  function start(T, K) {
    Kit.link.set(id(T, K));
    Object.assign(S, {
      T,
      K,
      list: K.keep ? K.items : shuf(K.items),
      i: 0,
      score: 0,
      max: K.items.reduce((n, q) => n + points(q), 0),
      miss: [],
      own: [],
    });
    K.text ? read() : ask();
  }
  // the text of a reading task; lit: a part's number
  const textHTML = (X) =>
    `<h3>${esc(X.t)}</h3>${X.parts.map((b, i) => `<div class="tq-part" data-part="${i}">${b.h ? `<h4>${esc(b.h)}</h4>` : ""}<p>${esc(b.p)} ${ear((b.h ? b.h + ". " : "") + b.p)}</p></div>`).join("")}${X.svg ? `<figure class="tq-map" data-part="map"><svg viewBox="0 0 320 180" role="img" aria-label="Map">${X.svg}</svg><figcaption>${esc(X.cap || "")}</figcaption></figure>` : ""}`;
  // the text before the questions: page k, one part of it (the last page: the map)
  function read(k = 0) {
    hush();
    const X = S.K.text,
      last = X.parts.length + (X.svg ? 1 : 0) - 1,
      map = k === X.parts.length,
      part = map ? { h: "Look at the map", p: X.look || X.cap } : X.parts[k],
      lines = part.p.split(/(?<=[.!?]”?)\s+/);
    app.innerHTML = `<div class="topbar tq-bar"><button type="button" class="abtn" id="exitBtn">✕ Exit</button><b>${esc(X.t)}</b><span class="tq-pages" role="img" aria-label="Page ${k + 1} of ${last + 1}">${Array.from({ length: last + 1 }, (_, i) => `<i class="${i === k ? "now" : i < k ? "on" : ""}"></i>`).join("")}</span></div>${ticket()}
  <section class="card pop tq-page">
    ${map ? `<div class="scene" role="img" aria-label="Map"><svg viewBox="0 0 320 180">${X.svg}</svg></div>` : pic(part)}
    <h2>${esc(part.h || X.t)}</h2>
    <div class="tq-lines">${lines.map((l, i) => `<button type="button" data-line="${i}">${esc(l)}</button>`).join("")}</div>
    ${part.w ? `<div class="tq-hard">${part.w.map(([w, m]) => `<span>💡 <b>${esc(w)}</b> = ${esc(m)}</span>`).join("")}</div>` : ""}
    <div class="row tq-turn">${k ? `<button type="button" class="btn ghost" id="pgBack" aria-label="Page before">←</button>` : ""}${V.ok ? `<button type="button" class="btn ghost" id="readAll">🔊 Read to me</button>` : ""}<button type="button" class="btn" id="pgNext">${k < last ? "Next →" : "Questions →"}</button></div>
  </section>`;
    const bs = [...app.querySelectorAll("[data-line]")];
    const light = (n) =>
      bs.forEach((b, i) => b.classList.toggle("lit", i === n));
    // the sentences from … to …, each one lit while it is read
    async function aloud(from, to) {
      hush();
      const me = turn;
      for (let i = from; i <= to; i++) {
        light(i);
        await new Promise((r) => setTimeout(r, 120)); // speaking right after a stop is ignored by Chrome
        if (me !== turn) return;
        await V.say(lines[i], 0.75);
        // Kit's say() gives up waiting after 3.5 s: a long sentence is still being read
        for (let n = 0; n < 120 && V.ok && speechSynthesis.speaking; n++) {
          if (me !== turn) return;
          await new Promise((r) => setTimeout(r, 100));
        }
        if (me !== turn) return;
        await new Promise((r) => setTimeout(r, 350));
        if (me !== turn) return;
      }
      light(-1);
    }
    bs.forEach((b, i) => (b.onclick = () => aloud(i, i)));
    if ($("readAll")) $("readAll").onclick = () => aloud(0, lines.length - 1);
    if ($("pgBack")) $("pgBack").onclick = () => read(k - 1);
    $("pgNext").onclick = () => (k < last ? read(k + 1) : ask());
    $("exitBtn").onclick = () => topic(S.T);
    top();
  }
  function ask() {
    hush();
    onTapSay = null;
    if (S.i >= S.list.length) return end();
    const q = S.list[S.i];
    ITEMS[q.type](q);
    $("exitBtn").onclick = () => topic(S.T);
    if ($("ruleBtn"))
      $("ruleBtn").onclick = () => {
        const r = $("rule");
        r.hidden = !r.hidden;
        $("ruleBtn").setAttribute("aria-expanded", !r.hidden);
      };
    if ($("tapSay"))
      $("tapSay").onclick = () => {
        tapSay = !tapSay;
        $("tapSay").setAttribute("aria-pressed", tapSay);
        $("tapSay").textContent = tapLabel();
        if (!tapSay) hush();
        if (onTapSay) onTapSay();
      };
    bind();
    top();
  }
  // the frame of a question; label: what to do; body: the engine's part
  function frame(q, label, body) {
    const R = S.K.rule,
      X = q.text || S.K.text;
    app.innerHTML = `<div class="hud"><button type="button" class="abtn" id="exitBtn">✕ Exit</button><span class="qnum">${esc(S.K.t)} · ${S.i + 1} of ${S.list.length}</span><div class="meter" role="progressbar" aria-valuenow="${S.i}" aria-valuemin="0" aria-valuemax="${S.list.length}" aria-label="Progress"><i style="width:${(S.i / S.list.length) * 100}%"></i></div></div>${ticket()}
  <section class="card pop${X ? " tq-read" : ""}">${X ? `<div class="tq-text" id="text" tabindex="0">${textHTML(X)}</div><div class="tq-q">` : ""}
    <div class="qbar"><span class="qtype mc">${label}</span>${ear(q.say || q.q || "")}${R ? `<button type="button" class="abtn sm" id="ruleBtn" aria-expanded="false">💡 Help</button>` : ""}${V.ok && q.type !== "write" ? `<button type="button" class="abtn sm" id="tapSay" aria-pressed="${tapSay}">${tapLabel()}</button>` : ""}</div>
    ${pic(q)}
    ${R ? `<div class="tq-rule" id="rule" hidden><b>${esc(R.t)}</b>${R.lines.map((l) => `<span>${esc(l)}</span>`).join("")}</div>` : ""}
    ${body}
    <div id="fbx"></div>${X ? "</div>" : ""}
  </section>`;
  }
  // after an answer: got points, the message, « Next »
  function mark(got, all, title, html, miss) {
    S.score += got;
    if (got < all) S.miss.push(miss);
    // the place in the text
    const at = S.list[S.i].at,
      part =
        at !== undefined &&
        [...app.querySelectorAll("[data-part]")].find(
          (b) => b.dataset.part === String(at),
        );
    if (part) {
      part.classList.add("lit");
      const box = $("text");
      box.scrollTop +=
        part.getBoundingClientRect().top - box.getBoundingClientRect().top - 12;
    }
    onTapSay = null;
    $("fbx").innerHTML =
      `<div class="fb ${got === all ? "ok" : "no"}"><b>${title}</b><span>${html}</span></div><div class="row tq-end"><button class="btn next" id="nextBtn" type="button">${S.i + 1 < S.list.length ? "Next" : "Finish"}</button></div>`;
    $("nextBtn").onclick = () => {
      S.i++;
      ask();
    };
    $("nextBtn").focus({ preventScroll: true });
  }
  const good = () =>
    pick(["Correct!", "Great job!", "You got it!", "Nice work!"]);
  const optsHTML = (o) =>
    `<div class="opts${o.some((x) => x.length > 34) ? " long" : ""}">${o.map((t, i) => `<button type="button" class="opt" data-i="${i}"><span class="L">${"ABCD"[i]}</span><span>${esc(t)}</span></button>`).join("")}</div>`;
  // one of the buttons bs is the answer: a tap answers at once; with « Read taps » on it reads and chooses, « Check » answers.
  // cls: the class of the chosen one
  function choose(bs, texts, cls, answer) {
    let chosen = -1;
    const show = () => {
      bs.forEach((b, i) => {
        b.classList.toggle(cls, i === chosen);
        b.setAttribute("aria-pressed", i === chosen);
      });
      $("fbx").innerHTML = tapSay
        ? `<div class="row tq-end"><button type="button" class="btn" id="okBtn" ${chosen < 0 ? "disabled" : ""}>Check</button></div>`
        : "";
      if ($("okBtn"))
        $("okBtn").onclick = () => {
          const k = chosen;
          chosen = -1;
          show();
          answer(k);
        };
    };
    bs.forEach(
      (b, k) =>
        (b.onclick = () => {
          if (!tapSay) return answer(k);
          say(texts[k]);
          chosen = k;
          show();
        }),
    );
    onTapSay = () => {
      chosen = -1;
      show();
    };
    show();
  }
  // the answers of host: colours them after the answer, then done(right?, the chosen text)
  function bindOpts(host, o, right, done) {
    const bs = [...host.querySelectorAll(".opt")];
    choose(bs, o, "chosen", (k) => {
      bs.forEach((x, i) => {
        x.disabled = true;
        x.classList.add(o[i] === right ? "right" : i === k ? "wrong" : "dim");
      });
      done(o[k] === right, o[k]);
    });
  }

  const ITEMS = {
    mc(q) {
      const o = shuf(q.o);
      frame(
        q,
        "Choose the answer",
        `<p class="qtext">${esc(q.q)}</p>${optsHTML(o)}`,
      );
      bindOpts(app, o, q.o[0], (ok, t) =>
        mark(
          +ok,
          1,
          ok ? good() : "Not quite.",
          `${ok ? "" : `The answer is <strong>${esc(q.o[0])}</strong>. `}${esc(q.x)}`,
          { q: q.q, your: t, right: q.o[0] },
        ),
      );
    },

    // step 1: tap the wrong word (a wrong tap can be tried again, the point is lost); step 2: the right word
    fix(q) {
      const words = q.s.split(" "),
        bad = words.findIndex((w) => w.includes("["));
      const clear = (w) => w.replace(/[[\]]/g, "");
      const text = clear(q.s),
        right = q.s.replace(/\[.*?\]/, q.o[0]);
      let ok = true;
      frame(
        { ...q, say: text },
        "Find the mistake",
        `<p class="hint">One verb is wrong. Tap it.</p><p class="tq-sent">${words.map((w, i) => `<button type="button" data-w="${i}">${esc(clear(w))}</button>`).join(" ")}</p><div id="step2"></div>`,
      );
      const ws = [...app.querySelectorAll("[data-w]")];
      choose(ws, words.map(clear), "on", (i) => {
        if (i !== bad) {
          ok = false;
          ws[i].disabled = true;
          ws[i].classList.add("fine");
          return;
        }
        ws.forEach((x) => (x.disabled = true));
        ws[i].classList.add("bad");
        const o = shuf(q.o);
        $("step2").innerHTML =
          `<p class="qtext">Which word is right?</p>${optsHTML(o)}`;
        bindOpts($("step2"), o, q.o[0], (yes, t) => {
          const all = ok && yes;
          mark(
            +all,
            1,
            all
              ? good()
              : yes
                ? "Good, you found it in the end."
                : "Not quite.",
            `<strong>${esc(right)}</strong> ${esc(q.x)}`,
            { q: text, your: yes ? "another word first" : t, right },
          );
        });
      });
    },

    build(q) {
      const end = q.a.slice(-1),
        want = q.a.slice(0, -1);
      frame(
        { ...q, say: `${q.from} ${q.q}` },
        "Change the sentence",
        `<p class="tq-from">${esc(q.from)}</p><p class="qtext">${esc(q.q)}</p><div class="line" id="line"></div><div class="bank" id="bank"></div><div class="row tq-end" id="chk"><button type="button" class="btn" id="checkBtn" disabled>Check</button></div>`,
      );
      const tiles = shuf([...want.split(" "), ...(q.more || [])]).map((t) => ({
        t,
      }));
      const T = Kit.dragTiles($("line"), $("bank"), tiles, {
        ph: "Tap the words in order",
        onPlace: (w) => tapRead(w.t),
        onChange: (l) => ($("checkBtn").disabled = l.length < 2),
      });
      $("checkBtn").onclick = () => {
        const mine = T.line.map((w) => w.t).join(" "),
          ok = mine === want;
        T.lock();
        $("line").classList.add(ok ? "ok" : "no");
        $("chk").remove();
        mark(
          +ok,
          1,
          ok ? good() : "Not quite.",
          `${ok ? "" : `<strong>${esc(q.a)}</strong> `}${esc(q.x)}`,
          { q: `${q.from} ${q.q}`, your: mine + end, right: q.a },
        );
      };
    },

    order(q) {
      frame(
        q,
        "Put in order",
        `<p class="qtext">${esc(q.q)}</p><div class="line tq-long" id="line"></div><div class="bank tq-long" id="bank"></div><div class="row tq-end" id="chk"><button type="button" class="btn" id="checkBtn" disabled>Check</button></div>`,
      );
      const T = Kit.dragTiles(
        $("line"),
        $("bank"),
        shuf(q.a).map((t) => ({ t })),
        {
          ph: "Tap the sentences in order",
          onPlace: (w) => tapRead(w.t),
          onChange: (l, bank) => ($("checkBtn").disabled = bank.length > 0),
        },
      );
      $("checkBtn").onclick = () => {
        const mine = T.line.map((w) => w.t).join(" "),
          right = q.a.join(" "),
          ok = mine === right;
        T.lock();
        $("line").classList.add(ok ? "ok" : "no");
        $("chk").remove();
        mark(
          +ok,
          1,
          ok ? good() : "Not quite.",
          `${ok ? "" : `<strong>${esc(right)}</strong> `}${esc(q.x)}`,
          { q: q.q, your: mine, right },
        );
      };
    },

    match(q) {
      const L = shuf(q.p.map((_, i) => i)),
        R = shuf(L);
      const col = ["ke", "pe", "cool", "heat", "green"];
      let sel = null,
        pair = {},
        over = false;
      frame(
        q,
        "Matching",
        `<p class="qtext">${esc(q.q)}</p><div class="match"><div class="mcol" id="colL"></div><div class="mcol" id="colR"></div></div><div class="row tq-end" id="chk"><button type="button" class="btn" id="checkBtn">Check</button></div>`,
      );
      const tag = (l) =>
        `<span class="tag" style="background:var(--${col[L.indexOf(l)]})">${L.indexOf(l) + 1}</span>`;
      function draw() {
        const off = over ? "disabled" : "";
        $("colL").innerHTML = L.map((l) => {
          const has = pair[l] !== undefined;
          return `<button type="button" class="mi ${over ? (pair[l] === l ? "ok" : "no") : sel === l ? "sel" : ""}" data-l="${l}" ${off}><span class="ic">${q.p[l][0]}</span><span class="tx">${esc(q.p[l][1])}${over && pair[l] !== l ? `<span class="fix">→ ${esc(q.p[l][2])}</span>` : ""}</span>${has ? tag(l) : ""}</button>`;
        }).join("");
        $("colR").innerHTML = R.map((r) => {
          const l = L.find((x) => pair[x] === r);
          return `<button type="button" class="mi ${over ? (l === r ? "ok" : "no") : ""}" data-r="${r}" ${off}><span class="tx">${esc(q.p[r][2])}</span>${l !== undefined ? tag(l) : ""}</button>`;
        }).join("");
        app.querySelectorAll("[data-l]").forEach(
          (b) =>
            (b.onclick = () => {
              const l = +b.dataset.l;
              tapRead(q.p[l][1]);
              if (pair[l] !== undefined) delete pair[l];
              sel = sel === l ? null : l;
              draw();
            }),
        );
        app.querySelectorAll("[data-r]").forEach(
          (b) =>
            (b.onclick = () => {
              const r = +b.dataset.r,
                l = L.find((x) => pair[x] === r);
              tapRead(q.p[r][2]);
              if (l !== undefined) delete pair[l];
              if (sel !== null) pair[sel] = r;
              sel = null;
              draw();
            }),
        );
        if ($("checkBtn"))
          $("checkBtn").disabled = Object.keys(pair).length < L.length;
      }
      draw();
      $("checkBtn").onclick = () => {
        over = true;
        $("chk").remove();
        draw();
        const got = L.filter((l) => pair[l] === l).length,
          all = L.length;
        const no = L.find((l) => pair[l] !== l);
        mark(
          got,
          all,
          got === all ? "All matched!" : `${got} of ${all} correct`,
          got === all ? "Every pair is right." : "Look at the red boxes.",
          no !== undefined && {
            q: "Match: " + q.p[no][1],
            your: q.p[pair[no]][2],
            right: q.p[no][2],
          },
        );
      };
    },

    // a word tapped by mistake takes a point away
    find(q) {
      const words = q.s.split(" "),
        yes = words.map((w) => w.includes("[")),
        n = points(q),
        on = new Set();
      const clear = (w) => w.replace(/[[\]]/g, ""),
        bare = (i) => clear(words[i]).replace(/[^\w’-]/g, "");
      const text = clear(q.s);
      frame(
        { ...q, say: text },
        "Find the words",
        `<p class="hint">Tap the <b>${n}</b> ${esc(q.what)}.</p><p class="tq-sent">${words.map((w, i) => `<button type="button" data-w="${i}" aria-pressed="false">${esc(clear(w))}</button>`).join(" ")}</p><div class="row tq-end" id="chk"><button type="button" class="btn" id="checkBtn" disabled>Check</button></div>`,
      );
      const ws = [...app.querySelectorAll("[data-w]")];
      ws.forEach(
        (b, i) =>
          (b.onclick = () => {
            tapRead(bare(i));
            on.has(i) ? on.delete(i) : on.add(i);
            b.classList.toggle("on", on.has(i));
            b.setAttribute("aria-pressed", on.has(i));
            $("checkBtn").disabled = !on.size;
          }),
      );
      $("checkBtn").onclick = () => {
        const mine = [...on].sort((a, b) => a - b),
          extra = mine.filter((i) => !yes[i]).length,
          hit = mine.length - extra,
          got = Math.max(0, hit - extra);
        ws.forEach((b, i) => {
          b.disabled = true;
          b.classList.remove("on");
          if (yes[i]) b.classList.add(on.has(i) ? "hit" : "missed");
          else if (on.has(i)) b.classList.add("bad");
        });
        $("chk").remove();
        const right = words
          .map((_, i) => i)
          .filter((i) => yes[i])
          .map(bare)
          .join(", ");
        mark(
          got,
          n,
          got === n ? good() : `You found ${hit} of ${n}.`,
          `<strong>${esc(right)}</strong>. ${esc(q.x)}`,
          { q: text, your: mine.map(bare).join(", "), right },
        );
      };
    },

    // the marked word goes into the tapped box, then the next one is marked; a tapped word in a box comes back
    sort(q) {
      const all = shuf(q.w.map((_, i) => i)),
        at = {};
      let sel = all[0],
        over = false;
      frame(
        q,
        "Sort the words",
        `<p class="qtext">${esc(q.q)}</p><div class="tq-bank" id="bank"></div><div class="tq-boxes" id="boxes"></div><div class="row tq-end" id="chk"><button type="button" class="btn" id="checkBtn">Check</button></div>`,
      );
      const chip = (i) =>
        `<button type="button" class="tq-chip${over ? (at[i] === q.w[i][1] ? " ok" : " no") : sel === i ? " sel" : ""}" data-w="${i}" ${over ? "disabled" : ""}>${esc(q.w[i][0])}</button>`;
      function draw() {
        const left = all.filter((i) => at[i] === undefined);
        $("bank").innerHTML = left.map(chip).join("");
        $("boxes").innerHTML = q.boxes
          .map(
            (b, k) =>
              `<div class="tq-box"><button type="button" class="tq-drop" data-b="${k}" ${over || sel === null ? "disabled" : ""}>${esc(b)}</button><div class="tq-bank">${all
                .filter((i) => at[i] === k)
                .map(chip)
                .join("")}</div></div>`,
          )
          .join("");
        app.querySelectorAll("[data-w]").forEach(
          (b) =>
            (b.onclick = () => {
              sel = +b.dataset.w;
              tapRead(q.w[sel][0]);
              delete at[sel];
              draw();
            }),
        );
        app.querySelectorAll("[data-b]").forEach(
          (b) =>
            (b.onclick = () => {
              at[sel] = +b.dataset.b;
              tapRead(q.boxes[at[sel]]);
              sel = all.find((i) => at[i] === undefined) ?? null;
              draw();
            }),
        );
        if ($("checkBtn")) $("checkBtn").disabled = left.length > 0;
      }
      draw();
      $("checkBtn").onclick = () => {
        over = true;
        $("chk").remove();
        draw();
        const no = all.filter((i) => at[i] !== q.w[i][1]);
        const list = (f) => no.map((i) => `${q.w[i][0]} → ${f(i)}`).join(", ");
        const right = list((i) => q.boxes[q.w[i][1]]);
        mark(
          all.length - no.length,
          all.length,
          no.length
            ? `${all.length - no.length} of ${all.length} correct`
            : "All sorted!",
          `${no.length ? `<strong>${esc(right)}</strong>. ` : ""}${esc(q.x)}`,
          { q: q.q, your: list((i) => q.boxes[at[i]]), right },
        );
      };
    },

    // written or said: always a point, then the model sentence
    write(q) {
      frame(
        q,
        "Your own sentence",
        `<p class="qtext">${esc(q.q)}</p><p>Use the word <b class="tq-word">${esc(q.word)}</b> ${ear(q.word)}</p><textarea class="tq-write" id="own" rows="2" lang="en" aria-label="Your sentence" placeholder="Write here…"></textarea><p class="hint" id="tip"></p><div class="row tq-end" id="chk"><button type="button" class="btn ghost" id="saidBtn">🗣 I said it</button><button type="button" class="btn" id="checkBtn">✍️ I wrote it</button></div>`,
      );
      const done = (mine) => {
        $("chk").remove();
        $("tip").remove();
        $("own").readOnly = true;
        if (mine) S.own.push(mine);
        mark(
          1,
          1,
          "Good work!",
          `${mine ? `You wrote: ${esc(mine)}<br>` : ""}Another sentence: <strong>${esc(q.a)}</strong>${q.sum && S.own.length > 1 ? `<br>All together: <strong>${esc(S.own.join(" "))}</strong>` : ""}`,
        );
      };
      $("saidBtn").onclick = () => done("");
      $("checkBtn").onclick = () => {
        const t = $("own").value.trim();
        if (
          t.split(/\s+/).length < 3 ||
          !t.toLowerCase().includes(q.word.toLowerCase())
        )
          return ($("tip").textContent =
            `Write a whole sentence with the word “${q.word}”.`);
        done(t);
      };
    },
  };

  /* ---------- the end of a task: stars and a stamp on the ticket ---------- */
  function end() {
    const { T, K } = S,
      pct = Math.round((S.score / S.max) * 100),
      st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    best[id(T, K)] = Math.max(best[id(T, K)] || 0, st);
    store("best", best);
    stamps += K.stamps || 1;
    store("stamps", stamps);
    if (S.miss.length) clean = false;
    store("clean", clean);
    const nx = T.tasks.find((k) => !isDone(T, k));
    app.innerHTML = `<div class="topbar tq-bar"><b>${esc(T.t)} · ${esc(K.t)}</b></div>${ticket(true, true)}
  <section class="card pop">
    <h2>${st === 3 ? "🎉 Excellent!" : st ? "👍 Good work!" : "💪 Task finished!"}</h2>
    <div class="stars">${[0, 1, 2].map((i) => star(i < st)).join("")}</div>
    <p class="howto">${S.score} of ${S.max} points</p>
    ${gameLine()}
    <div class="row">${won() ? `<button class="btn big" data-play type="button">Play a game 🎮</button>` : ""}${nx ? `<button class="btn${won() ? " ghost" : ""}" id="nxBtn" type="button">Next task: ${esc(nx.t)}</button>` : ""}<button class="btn ghost" id="againBtn" type="button">Try again</button><button class="btn ghost" id="topicBtn" type="button">All tasks</button></div>
  </section>${S.miss.length ? `<section class="card"><h3>Let's review (${S.miss.length})</h3><ul class="review">${S.miss.map((m) => `<li><div class="q">${esc(m.q)}</div><div class="a">You chose: <s>${esc(m.your)}</s><br>Right answer: <em>${esc(m.right)}</em></div></li>`).join("")}</ul></section>` : ""}`;
    if (nx) $("nxBtn").onclick = () => start(T, nx);
    $("againBtn").onclick = () => start(T, K);
    $("topicBtn").onclick = () => topic(T);
    bind(() => topic(T));
    top();
  }

  /* ---------- the reward: choose a game; the ticket is paid when the game starts ---------- */
  function reward(back) {
    hush();
    const secs = GAMES.secs + (clean ? GAMES.bonus : 0);
    app.innerHTML = `<section class="card pop"><h2>🎉 Game time!</h2>
    <p class="howto">${clean ? `No mistakes: ${GAMES.bonus} seconds more!` : "Good work! Now have some fun."}</p>
    <div class="arc-pick">${Arcade.list.map((g) => `<button type="button" data-game="${g.k}"><span class="ic">${g.ic}</span><span>${esc(g.t)}</span></button>`).join("")}</div>
    <div class="row"><button class="btn ghost" id="laterBtn" type="button">Keep my ticket for later</button></div></section>`;
    app.querySelectorAll("[data-game]").forEach(
      (b) =>
        (b.onclick = () => {
          stamps -= GAMES.price;
          clean = true;
          store("stamps", stamps);
          store("clean", clean);
          app.innerHTML = `<section class="card" id="arcHost"></section>`;
          Arcade.play($("arcHost"), b.dataset.game, { secs, onEnd: back });
          top();
        }),
    );
    $("laterBtn").onclick = back;
    top();
  }

  // a direct link: "#tenses" opens a topic, "#tenses/clues" a task
  const [t0, k0] = (Kit.link.get() || "").split("/");
  const T0 = D.topics.find((t) => t.k === t0 && t.tasks),
    K0 = T0 && T0.tasks.find((k) => k.k === k0);
  Quiz.watch(app);
  K0 ? start(T0, K0) : T0 ? topic(T0) : home();
})();
