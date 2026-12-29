// Quest engine: the revision game of Social Studies, Science, Math and Computer (the look of the Term 1 « Quest » pages).
// A page loads theme.css + quiz.css, then common.js, quiz-common.js, its data file (window.QUEST), then this file.
// Start screen (lessons, Quick · Normal · All), mixed questions with a picture and lettered answers, matching rounds, score and review.
//
// window.QUEST = {
//   key: "g3ss-t2-mid",                 // remembers the length and lesson choice (localStorage key prefix)
//   hub: "../../../index.html",         // "← All games"
//   eyebrow: "Grade 3 Social Studies · Mid-term 2 revision",
//   title: ["Explorers", "Quest"],      // two words of the big title (orange, blue)
//   imgDir: "img/revision-1",           // p: "cabot" → img/revision-1/cabot.jpg (a name with an extension or a "/" is used as it is)
//   cover: "explorers",                 // the start picture: a picture name, or { e: "🧭 ⛵" }
//   chips: [["Early explorers", "pe"]], // the topics under it (colours: pe ke cool heat green)
//   lessons: [{ n: 2, l: "L2 · Early explorers" }],  // the lesson filter (shown when there are 2 or more); "All lessons" is added
//   mc: [ { l, q, o: [answers], c: right (default 0), k: keep order, x: why, and one picture:
//           p: "name" | e: "🌍 🌦️" (emoji) | ps: ["a", "b", "c"] (pictures A B C…) | svg: "<…>" (drawn in a 320×180 box) } ],
//   games: { every: 10, secs: 120, bonus: 30 },  // optional: reward games (the page loads arcade.css and arcade.js before this file):
//           // with « All » questions chosen, the start screen then asks « Questions only » or « With games »: a game after `every` correct answers
//           // (a matching round counts as one, when every pair is right); a circle that floats over the page counts down how many are left;
//           // a game lasts secs seconds, bonus more when every answer since the last game was right
//   videos: [{ t: "Magnets", video: "r2-magnets" }],  // optional: the « 🎬 » button on the start screen, one or more videos
//           // (video/r2-magnets.mp4 + .jpg next to the page, Kit.videos in common.js, online only); no list or an empty one: no button
//   mt: [ { l, t: "Match each word to its meaning", p: [["🌦️", "Weather", "The condition of the air…"], …] } ],
// };
// An answer list ["True", "False"] shows as « True or false ».
// The child's place is saved after every answer (localStorage key-run): after a refresh, « ✕ Exit » or a closed page
// the start screen shows « Go on: question 34 of 107 ». An answered question is never asked again in the same round.
// Every question has 🔊 (reads the question) and « Read taps » (off when the page opens): while it is on,
// each answer or matching box is read aloud when it is tapped, and a tapped answer is only chosen:
// « Check » marks it, then only « Next » is left.
(function () {
  const D = window.QUEST;
  const { esc, shuf, pick, star } = Kit;
  const app = document.getElementById("app");
  const MC = D.mc || [],
    MT = D.mt || [];

  // one picture per question (the helpers are shared with the sheet quiz: Kit.qPic in common.js)
  const scene = (q) => Kit.qPic(q, D.imgDir);

  /* ---------- reading aloud ---------- */
  const lang = document.documentElement.lang || "en";
  const V = Kit.voice(lang === "en" ? "en-US" : lang);
  let tapSay = false; // « Read taps »: off every time the page opens
  // The device voice drops punctuation, so the text is said piece by piece (split at . , ? ! : ; before a space),
  // with a short rest after each piece: a comma or a full stop is heard. "1,000" and "3.5" stay whole.
  const RATE = 0.75;
  let turn = 0; // a newer say() stops the pieces still waiting of an older one
  const rest = (ms) => new Promise((r) => setTimeout(r, ms));
  const hush = () => {
    turn++;
    V.hush();
  };
  function say(t) {
    if (!V.ok || !t) return;
    const me = ++turn;
    V.hush();
    const parts = String(t)
      .split(/(?<=[.,!?:;])\s+/)
      .filter((x) => x.trim());
    parts.reduce(
      (p, x) =>
        p
          .then(() => me === turn && V.say(x, RATE))
          .then(() => me === turn && rest(/,$/.test(x) ? 150 : 350)),
      rest(60), // speaking right after cancel() is ignored by Chrome
    );
  }
  const tapRead = (t) => tapSay && say(t);
  // the question's label, 🔊 and « Read taps »
  const qbar = (label) =>
    `<div class="qbar">${label}${V.ok ? `<button type="button" class="abtn sm" id="sayQ" aria-label="Read the question">🔊</button><button type="button" class="abtn sm" id="tapSay" aria-pressed="${tapSay}">👆 Read taps: ${tapSay ? "On" : "Off"}</button>` : ""}</div>`;
  // onToggle: called after « Read taps » is switched
  function bindBar(text, onToggle) {
    const q = document.getElementById("sayQ"),
      t = document.getElementById("tapSay");
    if (q) q.onclick = () => say(text);
    if (t)
      t.onclick = () => {
        tapSay = !tapSay;
        t.setAttribute("aria-pressed", tapSay);
        t.textContent = "👆 Read taps: " + (tapSay ? "On" : "Off");
        if (!tapSay) hush();
        if (onToggle) onToggle();
      };
  }

  /* ---------- choices on the start screen ---------- */
  const LESSONS = [{ n: 0, l: "All lessons" }, ...(D.lessons || [])];
  const PAIRC = [
    "var(--ke)",
    "var(--pe)",
    "var(--cool)",
    "var(--heat)",
    "var(--green)",
  ];
  const LENS = [
    { mc: 8, mt: 2, l: "Quick · 10" },
    { mc: 16, mt: 4, l: "Normal · 20" },
    { mc: 0, mt: 0, l: "All" },
  ];
  const store = (k, v) => {
    try {
      localStorage.setItem(D.key + "-" + k, v);
    } catch (e) {}
  };
  const load = (k, list, def) => {
    try {
      const v = localStorage.getItem(D.key + "-" + k);
      if (v !== null && list[+v]) return +v;
    } catch (e) {}
    return def;
  };
  let lenIdx = load("len", LENS, 1),
    lesIdx = LESSONS.length > 2 ? load("lesson", LESSONS, 0) : 0;
  // reward games: only for a page with D.games that loads arcade.js
  const GAMES = window.Arcade && D.games;
  let gamesOn = GAMES ? load("games", ["off", "on"], 1) : 0,
    clean = true, // no mistake since the last game
    won = GAMES ? load("won", Array(100).fill(1), 0) : 0, // correct answers since the last game (kept when the page closes)
    due = false; // the game is won: it comes after this question
  // the games come only with all the questions, not with a short round
  const ALL = LENS.length - 1,
    playing = () => !!gamesOn && lenIdx === ALL;
  const need = () => Math.max(1, GAMES.every - won);
  const more = () =>
    due
      ? "You won a game!"
      : `${need()} more correct answer${need() === 1 ? "" : "s"} to the game`;
  // the way to the next game: a circle that floats over the page, it counts down the correct answers (arcade.css)
  function toGame(now) {
    if (!playing()) return "";
    const n = GAMES.every,
      part = 100 / n,
      has = due ? n : Math.min(won, n - 1),
      // one arc for every correct answer
      arcs = `${part - 2.5} 2.5 `.repeat(has) + "0 200";
    return `<div class="game-ring${due ? " won" : ""}${now ? " now" : ""}" id="toGame" role="img" aria-label="${more()}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="bg" cx="32" cy="32" r="26" pathLength="100" stroke-dasharray="${part - 2.5} 2.5"/>${has ? `<circle class="on" cx="32" cy="32" r="26" pathLength="100" stroke-dasharray="${arcs}"/>` : ""}</svg><b>${due ? "🎮" : need()}</b>${due ? "" : `<span class="ic" aria-hidden="true">🎮</span>`}</div>`;
  }
  // after every answer
  function count(ok) {
    if (!ok) clean = false;
    if (!playing()) return;
    if (ok) {
      won++;
      due = won >= GAMES.every;
      store("won", won);
    }
    document.getElementById("toGame").outerHTML = toGame(ok);
  }
  const pool = () => {
    const n = LESSONS[lesIdx].n;
    return {
      mc: MC.filter((q) => !n || q.l === n),
      mt: MT.filter((q) => !n || q.l === n),
    };
  };

  const S = { list: [], i: 0, score: 0, max: 0, miss: [] };

  /* ---------- the saved place ---------- */
  // when the data file changes, the old numbers of the questions mean nothing: the sign of the data tells
  const SIGN = (() => {
    let h = 0;
    for (const c of MC.map((q) => q.q + q.o).join() + MT.map((q) => q.t + q.p))
      h = (h * 31 + c.charCodeAt(0)) | 0;
    return h;
  })();
  const drop = () => {
    try {
      localStorage.removeItem(D.key + "-run");
    } catch (e) {}
  };
  // next: the question to go on with
  function keep(next) {
    store(
      "run",
      JSON.stringify({
        sign: SIGN,
        len: lenIdx,
        les: lesIdx,
        ids: S.list.map((q) => [
          q.type,
          (q.type === "mc" ? MC : MT).indexOf(q.of),
        ]),
        i: next,
        score: S.score,
        miss: S.miss,
        clean,
        due,
      }),
    );
  }
  function saved() {
    try {
      const r = JSON.parse(localStorage.getItem(D.key + "-run"));
      if (r && r.sign === SIGN && r.ids.length && LENS[r.len] && LESSONS[r.les])
        return r;
    } catch (e) {}
    return null;
  }
  const points = (list) =>
    list.reduce((t, q) => t + (q.type === "mc" ? 1 : q.p.length), 0);
  const ask = (type, q) => ({ type, of: q, ...q });
  function goOn(r) {
    lenIdx = r.len;
    lesIdx = r.les;
    S.list = r.ids.map(([t, k]) => ask(t, (t === "mc" ? MC : MT)[k]));
    S.i = r.i;
    S.score = r.score;
    S.miss = r.miss;
    S.max = points(S.list);
    clean = r.clean;
    due = r.due && playing(); // a game that is won but not played yet
    due ? reward() : render();
  }
  const bolt =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 1L3 9h4l-1 6 6-8H8z" fill="#1B2440"/></svg>';

  function start() {
    const L = LENS[lenIdx],
      P = pool();
    const mc = shuf(P.mc)
      .slice(0, L.mc || P.mc.length)
      .map((q) => ask("mc", q));
    const mt = shuf(P.mt)
      .slice(0, L.mt || P.mt.length)
      .map((q) => ask("mt", q));
    let list = shuf(mc.concat(mt));
    // avoid two matching rounds in a row when possible
    for (let i = 1; i < list.length; i++) {
      if (list[i].type === "mt" && list[i - 1].type === "mt") {
        const j = list.findIndex((q, k) => k > i && q.type === "mc");
        if (j > 0) [list[i], list[j]] = [list[j], list[i]];
      }
    }
    S.list = list;
    S.i = 0;
    S.score = 0;
    S.miss = [];
    clean = true;
    due = false;
    S.max = points(list);
    render();
  }

  function hud() {
    const pct = Math.round((S.i / S.list.length) * 100);
    return `<div class="hud"><button type="button" class="abtn" id="exitBtn">✕ Exit</button><span class="qnum">Question ${S.i + 1} of ${S.list.length}</span><div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i style="width:${pct}%"></i></div><span class="score" aria-label="Points">${bolt}<b id="pts">${S.score}</b></span></div>${toGame()}`;
  }

  function render() {
    if (!S.list.length) return home();
    if (S.i >= S.list.length) return end();
    const q = S.list[S.i];
    q.type === "mc" ? renderMC(q) : renderMT(q);
    // back to the start screen; the place is saved, « Go on » is there
    document.getElementById("exitBtn").onclick = () => {
      hush();
      S.list = [];
      home();
      window.scrollTo({ top: 0 });
    };
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // the start screen's choice under the number of questions: the questions alone, or with games
  const gameRows = () =>
    !GAMES
      ? ""
      : lenIdx !== ALL
        ? `<p class="to-game">🎮 <span>Choose <b>All</b> to play with games.</span></p>`
        : `<div class="row"><span class="eyebrow">How do you want to play?</span><div class="seg" role="group" aria-label="With or without games">${["📝 Questions only", "🎮 With games"].map((t, i) => `<button type="button" id="gm-${i}" data-gm="${i}" aria-pressed="${i === gamesOn}">${t}</button>`).join("")}</div></div>${gamesOn ? `<p class="to-game">🎮 <span>A game after every <b>${GAMES.every}</b> correct answers.</span></p>` : ""}`;

  function home() {
    const P = pool(),
      n = P.mc.length + P.mt.length,
      run = saved(),
      cover =
        typeof D.cover === "string" ? { p: D.cover } : D.cover || { e: "⭐" };
    app.innerHTML = `<section class="card pop">
    <div class="topbar"><a class="back" href="${esc(D.hub)}">← All games</a><span class="eyebrow">${esc(D.eyebrow)}</span></div>
    <h1 class="hero-title"><span class="p">${esc(D.title[0])}</span> <span class="k">${esc(D.title[1])}</span></h1>
    ${scene(cover)}${(D.videos || []).length ? `<div class="row">${Kit.videos.html(D.videos)}</div>` : ""}
    <p class="howto">Ready? Look at each picture, then choose the right answer.${MT.length ? " In matching rounds, tap a word and then tap its meaning." : ""} The questions are mixed up every time you play.</p>${run ? `<div class="row"><button class="btn big" id="goBtn" type="button">▶ ${run.i < run.ids.length ? `Go on: question ${run.i + 1} of ${run.ids.length}` : "Go on: see my score"}</button></div>` : ""}
    ${(D.chips || []).length ? `<div class="chips">${D.chips.map((c) => `<span class="chip ${esc(c[1] || "")}">${esc(c[0])}</span>`).join("")}</div>` : ""}
    ${LESSONS.length > 2 ? `<div class="row"><span class="eyebrow">Which lessons?</span><div class="seg" role="group" aria-label="Lessons">${LESSONS.map((l, i) => `<button type="button" id="les-${i}" data-les="${i}" aria-pressed="${i === lesIdx}">${esc(l.l)}</button>`).join("")}</div></div>` : ""}
    <div class="row"><span class="eyebrow">How many questions?</span><div class="seg" role="group" aria-label="Number of questions">${LENS.map((l, i) => `<button type="button" id="len-${i}" data-len="${i}" aria-pressed="${i === lenIdx}">${i === ALL ? "All · " + n : l.l}</button>`).join("")}</div></div>${gameRows()}
    <div class="row"><button class="btn ${run ? "ghost" : "big"}" id="startBtn" type="button">${run ? "Start again" : "Start"}</button></div>
  </section>`;
    app.querySelectorAll("[data-len]").forEach(
      (b) =>
        (b.onclick = () => {
          lenIdx = +b.dataset.len;
          store("len", lenIdx);
          home();
        }),
    );
    app.querySelectorAll("[data-les]").forEach(
      (b) =>
        (b.onclick = () => {
          lesIdx = +b.dataset.les;
          store("lesson", lesIdx);
          home();
        }),
    );
    app.querySelectorAll("[data-gm]").forEach(
      (b) =>
        (b.onclick = () => {
          gamesOn = +b.dataset.gm;
          store("games", gamesOn);
          home();
        }),
    );
    document.getElementById("startBtn").onclick = start;
    const vb = document.getElementById("videoBtn");
    if (vb)
      vb.onclick = () => {
        hush();
        Kit.videos.open(D.videos);
      };
    if (run) document.getElementById("goBtn").onclick = () => goOn(run);
    // the address names the chosen lesson (Kit.link, the 🔗 button copies it): "#lesson/2"; all lessons: no #
    if (window.Kit && Kit.link)
      Kit.link.set(lesIdx ? "lesson/" + LESSONS[lesIdx].n : "");
  }

  const nextRow = () =>
    `<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn next" id="nextBtn" type="button">${due ? "Play a game 🎮" : S.i + 1 < S.list.length ? "Next" : "See my score"}</button></div>`;
  function bindNext() {
    const n = document.getElementById("nextBtn");
    n.onclick = () => {
      hush();
      S.i++;
      due ? reward() : render();
    };
    n.focus({ preventScroll: true });
  }

  // the reward: choose a game, play it, then the next question (or the score)
  function reward() {
    const secs = GAMES.secs + (clean ? GAMES.bonus : 0),
      left = S.list.length - S.i;
    app.innerHTML = `<section class="card pop">
    <span class="eyebrow">${left ? `${left} more questions after the game` : "All the questions are done"}</span>
    <h2>🎉 Game time!</h2>
    <p class="howto">${clean ? `All your answers were right: ${GAMES.bonus} seconds more!` : "Good work! Now have some fun."}</p>
    <div class="arc-pick">${Arcade.list.map((g) => `<button type="button" data-game="${g.k}"><span class="ic">${g.ic}</span><span>${esc(g.t)}</span></button>`).join("")}</div>
    <div class="row"><button class="btn ghost" id="skipBtn" type="button">No game now</button></div>
  </section>`;
    won = 0;
    store("won", 0);
    clean = true;
    due = false;
    const used = () => keep(S.i); // from now on the game is not waiting any more
    app.querySelectorAll("[data-game]").forEach(
      (b) =>
        (b.onclick = () => {
          used();
          app.innerHTML = `<section class="card" id="arcHost"></section>`;
          Arcade.play(document.getElementById("arcHost"), b.dataset.game, {
            secs,
            onEnd: render,
          });
          window.scrollTo({ top: 0 });
        }),
    );
    document.getElementById("skipBtn").onclick = () => {
      used();
      render();
    };
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMC(q) {
    let opts = q.o.map((t, i) => ({ t, ok: i === (q.c || 0) }));
    if (!q.k) opts = shuf(opts);
    const long = opts.some((o) => o.t.length > 34);
    const tf = q.o.length === 2 && q.o[0] === "True" && q.o[1] === "False";
    app.innerHTML = `${hud()}<section class="card pop">
    ${qbar(`<span class="qtype mc">${tf ? "True or false" : "Choose the answer"}</span>`)}
    ${scene(q)}
    <p class="qtext">${esc(q.q)}</p>
    <div class="opts ${long ? "long" : ""}">${opts.map((o, i) => `<button type="button" class="opt" id="opt-${i}" data-i="${i}"><span class="L">${"ABCD"[i]}</span><span>${esc(o.t)}</span></button>`).join("")}</div>
    <div id="fbx"></div>
  </section>`;
    const btns = [...app.querySelectorAll(".opt")],
      fbx = document.getElementById("fbx");
    let chosen = -1,
      done = false;
    // « Read taps » on: a tap chooses (and reads) an answer, « Check » marks it
    function checkRow() {
      if (done) return;
      chosen = -1;
      btns.forEach((x) => {
        x.classList.remove("chosen");
        x.setAttribute("aria-pressed", "false");
      });
      fbx.innerHTML = tapSay
        ? `<div class="row" style="justify-content:flex-end"><button class="btn" id="checkBtn" type="button" disabled>Check my answer</button></div>`
        : "";
      const cb = document.getElementById("checkBtn");
      if (cb) cb.onclick = () => chosen >= 0 && answer(chosen);
    }
    function answer(k) {
      done = true;
      const b = btns[k],
        o = opts[k];
      const right = opts.find((z) => z.ok).t;
      btns.forEach((x, i) => {
        x.disabled = true;
        x.classList.remove("chosen");
        if (opts[i].ok) x.classList.add("right");
        else if (x !== b) x.classList.add("dim");
      });
      if (o.ok) S.score++;
      else {
        b.classList.add("wrong");
        S.miss.push({ q: q.q, your: o.t, right });
      }
      document.getElementById("pts").textContent = S.score;
      count(o.ok);
      keep(S.i + 1);
      fbx.innerHTML = `<div class="fb ${o.ok ? "ok" : "no"}"><b>${o.ok ? pick(["Correct!", "Great job!", "You got it!", "Nice work!"]) : "Not quite."}</b><span>${o.ok ? "" : "The answer is <strong>" + esc(right) + "</strong>. "}${esc(q.x || "")}</span></div>${nextRow()}`;
      bindNext();
    }
    bindBar(q.q, checkRow);
    checkRow();
    btns.forEach(
      (b, k) =>
        (b.onclick = () => {
          if (!tapSay) return answer(k);
          say(opts[k].t);
          chosen = k;
          btns.forEach((x) => {
            x.classList.toggle("chosen", x === b);
            x.setAttribute("aria-pressed", x === b);
          });
          document.getElementById("checkBtn").disabled = false;
        }),
    );
  }

  function renderMT(q) {
    const left = shuf(q.p.map((p, i) => ({ i, ic: p[0], t: p[1] })));
    const right = shuf(q.p.map((p, i) => ({ i, t: p[2] })));
    const pair = {}; // leftIdx -> rightIdx
    let sel = null,
      checked = false;
    app.innerHTML = `${hud()}<section class="card pop">
    ${qbar(`<span class="qtype mt">Matching · ${q.p.length} points</span>`)}
    <p class="qtext">${esc(q.t)}</p>
    <p class="hint">Tap a word on the left, then tap its meaning on the right. Tap again to undo.</p>
    <div class="match"><div class="mcol" id="colL"></div><div class="mcol" id="colR"></div></div>
    <div id="fbx"><div class="row" style="justify-content:flex-end"><button class="btn" id="checkBtn" type="button" disabled>Check my matches</button></div></div>
  </section>`;
    bindBar(q.t);
    const colL = document.getElementById("colL"),
      colR = document.getElementById("colR");
    function draw() {
      colL.innerHTML = left
        .map((l, k) => {
          const p = pair[l.i] !== undefined;
          const ok = checked && pair[l.i] === l.i;
          const cls = checked ? (ok ? "ok" : "no") : sel === l.i ? "sel" : "";
          return `<button type="button" class="mi ${cls}" id="ml-${k}" data-l="${l.i}" ${checked ? "disabled" : ""}><span class="ic">${l.ic}</span><span class="tx">${esc(l.t)}${checked && !ok ? `<span class="fix">→ ${esc(q.p[l.i][2])}</span>` : ""}</span>${p ? `<span class="tag" style="background:${PAIRC[k % PAIRC.length]}">${k + 1}</span>` : ""}</button>`;
        })
        .join("");
      colR.innerHTML = right
        .map((r, k) => {
          const li = Object.keys(pair).find((x) => pair[x] === r.i);
          const lk = li !== undefined ? left.findIndex((x) => x.i === +li) : -1;
          const cls =
            checked && li !== undefined ? (+li === r.i ? "ok" : "no") : "";
          return `<button type="button" class="mi ${cls}" id="mr-${k}" data-r="${r.i}" ${checked ? "disabled" : ""}><span class="tx">${esc(r.t)}</span>${lk >= 0 ? `<span class="tag" style="background:${PAIRC[lk % PAIRC.length]}">${lk + 1}</span>` : ""}</button>`;
        })
        .join("");
      colL.querySelectorAll("[data-l]").forEach(
        (b) =>
          (b.onclick = () => {
            const li = +b.dataset.l;
            tapRead(q.p[li][1]);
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
            tapRead(q.p[ri][2]);
            const owner = Object.keys(pair).find((x) => pair[x] === ri);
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
      if (cb) cb.disabled = Object.keys(pair).length < q.p.length;
    }
    draw();
    document.getElementById("checkBtn").onclick = () => {
      checked = true;
      let got = 0;
      q.p.forEach((p, i) => {
        if (pair[i] === i) got++;
        else
          S.miss.push({
            q: "Match: " + p[1],
            your: q.p[pair[i]][2],
            right: p[2],
          });
      });
      S.score += got;
      document.getElementById("pts").textContent = S.score;
      draw();
      const all = got === q.p.length;
      count(all);
      keep(S.i + 1);
      document.getElementById("fbx").innerHTML =
        `<div class="fb ${all ? "ok" : "no"}"><b>${all ? "All matched!" : got + " of " + q.p.length + " correct"}</b><span>${all ? "Every pair is right. Great job!" : "Check the green and red boxes. The red ones show the right meaning under the word."}</span></div>${nextRow()}`;
      bindNext();
    };
  }

  function end() {
    drop();
    const pct = Math.round((S.score / S.max) * 100);
    const st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const msg =
      pct === 100
        ? "Perfect score! You are ready for the exam."
        : pct >= 90
          ? "Excellent! Almost perfect."
          : pct >= 70
            ? "Good work! Look at the review below and play again."
            : pct >= 50
              ? "Not bad. Read the review below, then try again."
              : "Keep practicing. Read the review below and play again.";
    app.innerHTML = `<section class="card pop">
    <span class="eyebrow">Your score</span>
    <div class="big-score">${S.score}<small> / ${S.max} points</small></div>
    <div class="stars">${[0, 1, 2].map((i) => star(i < st)).join("")}</div>
    <h2>${pct}% · ${msg}</h2>${playing() ? `<p class="to-game">🎮 <span>${more()}</span></p>` : ""}
    <div class="row"><button class="btn big" id="againBtn" type="button">Play again</button><button class="btn ghost" id="homeBtn" type="button">Back to start</button></div>
  </section>
  ${S.miss.length ? `<section class="card"><h3>Let's review (${S.miss.length})</h3><ul class="review">${S.miss.map((m) => `<li><div class="q">${esc(m.q)}</div><div class="a">You chose: <s>${esc(m.your)}</s><br>Right answer: <em>${esc(m.right)}</em></div></li>`).join("")}</ul></section>` : ""}`;
    document.getElementById("againBtn").onclick = start;
    document.getElementById("homeBtn").onclick = () => {
      S.list = [];
      home();
    };
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // a direct link "#lesson/2" chooses that lesson's questions (the child still picks how many and taps Start)
  const [t0, k0] = ((window.Kit && Kit.link && Kit.link.get()) || "").split(
    "/",
  );
  const l0 =
    t0 === "lesson" ? LESSONS.findIndex((l) => String(l.n) === k0) : -1;
  if (l0 > 0 && LESSONS.length > 2) lesIdx = l0;
  Quiz.watch(app);
  home();
})();
