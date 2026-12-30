// Learning new words for the lesson engine (shared/computer-lesson.js): question types given to the engine through window.CS_EXT.
// The page loads this file (and shared/word-learn.css) before the engine; it adds to CS_EXT, so it can sit next to shared/math.js.
// Made for a child with aphasia: errorless learning. He sees and hears the right answer before he is asked, a wrong tap
// shows the right one at once, and every screen ends on the right answer.
//
// Question types:
//   {type: "meet", w, img, label}            – Meet the word: the picture big, the word and its meaning, said aloud; the red part
//                                              of the picture pulses (img + "-hi": the same picture with all but the red part pale).
//                                              Nothing to get wrong, no points.
//   {type: "find", w, img, opts: [img, …]}   – "Tap crest": pictures only, the first is right. A wrong tap: the right one lights up.
//   {type: "sayit", w, img}                  – Say it: the picture alone; 💡 the first letter, 👀 the word. No points.
//      start: "I → …" (written from the start), hint: "I → a" (💡 instead of the first letter), said: "I am" (the voice, instead of w).
//   {type: "gap", w, img, q, opts: [right, wrong]} – Finish the meaning: tap a word (it goes in the ___ and is said: a switch), ✔ Check.
//   {type: "pair", w: "I", to: "am", opts: ["am", "is", "are"], img, show} – Learn a pair by heart: "I → ?", tap its partner. The buttons
//      always stay in this order. show: true → the answer is written and its button glows, he only taps it (no points).
//      A wrong tap: the right one lights up. Said without the arrow: "I am" (said: "Yesterday: past" = other words for the voice).
//      when: "yesterday" | "today" | "tomorrow" (pair, sayit): the three days in a row over the question, this one lit up,
//      and the voice says it first: "Yesterday, I" → "Yesterday, I was".
//   {type: "build", who, p: "I" | "one" | "many", verb, rest, time: "past" | "present" | "future", prog, emoji, show, alone} – Build the
//      sentence in the tense asked for, step by step on one screen: 1 progressive or simple? 2 when? 3 the ending or the helping verb.
//      Every tap changes the sentence on top; the steps done stay under it. The verb only takes endings (play, jump: no danc-ing, no went);
//      p: who does it ("many" also for you). show: true → the right button glows in every step (no points).
//      alone: true → he taps the whole verb (was playing); 💡 opens the steps.
//   {type: "swap", w: "The bird", to: "it", verb: "eat", rest: "an apple", emoji, show, alone, note} – With or without -s, in two steps on
//      one screen: 1 the bird → it (he, she, it, we, they), 2 it → eats (eat or eats?). The word of step 1 stays on the screen.
//      The verb only takes s (no go-es, no fl-ies). show: true → the right button glows in both steps (no points).
//      alone: true → only step 2; 💡 shows the word of step 1. note: a line under the sentence at the end.
//   {type: "clip", t, scenes: [{vis, lines: ["He eat[s].", ["The bird = [it]", "For the bird, we say: it."]]}]} – A mini video: moving
//      pictures (vis, a Kit.scene) with lines that come one by one while they are said ([shown, said] = other words for the voice).
//      It plays by itself, works offline; ⏸, ↻ from the start, → at any time. No points.
//   {type: "spot", img, ask, marks: [...]}   – Tap on the picture: grey marks drawn over it (720×440 units), tap the one asked; alt: what the picture shows (for a screen reader).
//      marks: {k, w, dot: [x, y]} | {k, w, line: [x1, y1, x2, y2]} (an arrow to x2 y2; both: true → two heads); guide: [[x1, y1, x2, y2], …]
//      thin dashed lines that can't be tapped. A right tap turns the mark red and writes its word under the picture.
(function () {
  "use strict";
  const kw = (t) =>
    String(t ?? "")
      .replace(
        /[&<>"]/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
      )
      .replace(/\[([^\]]+)\]/g, '<b class="kw">$1</b>');

  // the three days, the one asked about lit up; dayOf: the same day for the voice ("Yesterday, ")
  const DAYS = [
    ["yesterday", "⬅️", "Yesterday"],
    ["today", "☀️", "Today"],
    ["tomorrow", "➡️", "Tomorrow"],
  ];
  const days = (when) =>
    when
      ? `<div class="wl-days">${DAYS.map(([k, e, t]) => `<div class="wl-day${k === when ? " on" : ""}"${k === when ? "" : ' aria-hidden="true"'}><span>${e}</span><b>${t}</b></div>`).join("")}</div>`
      : "";
  const dayOf = (when) =>
    when ? DAYS.find(([k]) => k === when)[2] + ", " : "";

  // the picture, with its pale copy over it that fades in and out (CSS .wl-pulse)
  const pulsePic = (A, img) =>
    `<div class="wl-pic"><img src="${A.IMG(img)}" alt="" draggable="false"><img class="wl-hi" src="${A.IMG(img + "-hi")}" alt="" draggable="false"></div>`;

  function nextBtn(A, label) {
    const box = document.getElementById("fbx");
    box.innerHTML = `<div class="row end wl-next"><button class="btn big" id="nextBtn" type="button">${label || "→"}</button></div>`;
    const nb = document.getElementById("nextBtn");
    nb.onclick = A.next;
    return nb;
  }

  function meet(it, A) {
    A.app.innerHTML = `${A.hud()}<section class="card pop fc wl-meet">
    <div class="row center"><span class="qtype">👀 New word</span></div>
    <button type="button" class="wl-tap" id="wlPic" aria-label="Listen again">${pulsePic(A, it.img)}</button>
    <div class="wl-word">${A.esc(it.w)}</div>
    <div class="q"><span class="say big">${kw(it.label)}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>
    <div id="fbx" class="fbx"></div></section>`;
    A.bindHome();
    const pic = A.app.querySelector(".wl-pic");
    const sayAll = () => {
      pic.classList.remove("wl-pulse");
      void pic.offsetWidth; // start the pulse again
      pic.classList.add("wl-pulse");
      return A.say(it.w).then(() => A.say(A.plain(it.label)));
    };
    document.getElementById("wlPic").onclick = sayAll;
    document.getElementById("sq").onclick = sayAll;
    nextBtn(A);
    pic.classList.add("wl-pulse");
    A.autoSayQ(it.w + ". " + it.label);
  }

  function find(it, A) {
    let tries = 0;
    const order = A.shuf(it.opts.map((img, k) => ({ img, k })));
    A.app.innerHTML = `${A.hud()}<section class="card pop fc">
    ${A.qHTML("Tap [" + it.w + "]")}
    <div class="wl-find n${order.length}">${order.map((o, j) => `<button type="button" class="wl-opt" data-j="${j}"><img src="${A.IMG(o.img)}" alt="" draggable="false"></button>`).join("")}</div>
    <div id="fbx" class="fbx"></div></section>`;
    A.bindHome();
    const ask = () => A.say(it.w);
    document.getElementById("sq").onclick = ask;
    const btns = [...A.app.querySelectorAll(".wl-opt")];
    const right = btns[order.findIndex((o) => o.k === 0)];
    btns.forEach(
      (b) =>
        (b.onclick = () => {
          if (b !== right) {
            // errorless: the wrong one goes pale, the right one lights up; he taps it
            tries++;
            b.classList.add("wrong");
            b.disabled = true;
            right.classList.add("wl-show");
            A.say("This one is " + it.w + ".");
            return;
          }
          btns.forEach((x) => {
            x.disabled = true;
            if (x !== b) x.classList.add("dim");
          });
          b.classList.remove("wl-show");
          b.classList.add("right");
          if (!tries) A.addPts(1);
          else A.S.miss.push({ img: it.img, right: it.w });
          A.feedback(true, `<b class="kw">${A.esc(it.w)}</b>`);
          A.say(it.w);
        }),
    );
    A.autoSayQ(it.w);
  }

  function sayit(it, A) {
    const hint = it.hint || it.w[0];
    A.app.innerHTML = `${A.hud()}<section class="card pop fc wl-meet wl-say">
    <div class="row center"><span class="qtype">🗣️ Say it</span></div>
    ${days(it.when)}${A.pic(it, "wl-pic")}
    <div class="wl-word wl-hint" id="wlWord">${A.esc(it.start || "") || "&nbsp;"}</div>
    <div class="row center"><button class="btn ghost" id="letterBtn" type="button">💡 ${A.esc(hint)}…</button><button class="btn ghost" id="wordBtn" type="button">👀 🔊</button></div>
    <div id="fbx" class="fbx"></div></section>`;
    A.bindHome();
    const word = document.getElementById("wlWord");
    document.getElementById("letterBtn").onclick = () => {
      word.textContent = hint + "…";
    };
    document.getElementById("wordBtn").onclick = () => {
      word.textContent = it.w;
      A.say(dayOf(it.when) + (it.said || it.w));
    };
    nextBtn(A);
  }

  function spot(it, A) {
    let tries = 0;
    const ask = it.marks.find((m) => m.k === it.ask);
    // an arrowhead at (x2, y2), pointing away from (x1, y1): a triangle, so it takes the mark's colour
    const head = (x1, y1, x2, y2) => {
      const a = Math.atan2(y2 - y1, x2 - x1),
        L = 30,
        s = 0.5;
      const p = (d) =>
        `${(x2 - L * Math.cos(a + d)).toFixed(1)},${(y2 - L * Math.sin(a + d)).toFixed(1)}`;
      return `<polygon class="ink" points="${x2},${y2} ${p(s)} ${p(-s)}"/>`;
    };
    const shape = (m, cls) => {
      if (m.dot)
        return `<circle class="${cls}" cx="${m.dot[0]}" cy="${m.dot[1]}" r="${cls === "hit" ? 40 : 15}"/>`;
      const [x1, y1, x2, y2] = m.line;
      return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${cls === "ink" ? head(x1, y1, x2, y2) + (m.both ? head(x2, y2, x1, y1) : "") : ""}`;
    };
    A.app.innerHTML = `${A.hud()}<section class="card pop fc">
    ${A.qHTML("Tap the [" + ask.w + "]")}
    <div class="wl-spot"><svg viewBox="0 0 720 440" role="img" aria-label="${A.esc(it.alt || "A wave")}">
      <image href="${A.IMG(it.img)}" width="720" height="440"/>
      ${(it.guide || []).map((g) => `<line class="guide" x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}"/>`).join("")}
      ${it.marks.map((m, j) => `<g class="mark" data-j="${j}">${shape(m, "ink")}${shape(m, "hit")}</g>`).join("")}
    </svg></div>
    <div class="wl-word" id="wlWord">&nbsp;</div>
    <div id="fbx" class="fbx"></div></section>`;
    A.bindHome();
    const sayQ = () => A.say("Tap the " + ask.w);
    document.getElementById("sq").onclick = sayQ;
    const marks = [...A.app.querySelectorAll(".mark")];
    const right = marks[it.marks.indexOf(ask)];
    let done = false;
    marks.forEach(
      (g, j) =>
        (g.onclick = () => {
          if (done) return;
          const m = it.marks[j];
          if (m !== ask) {
            tries++;
            g.classList.add("wrong");
            right.classList.add("wl-show");
            A.say("This is the " + m.w + ".");
            return;
          }
          done = true;
          right.classList.remove("wl-show");
          right.classList.add("right");
          document.getElementById("wlWord").textContent = ask.w;
          if (!tries) A.addPts(1);
          else A.S.miss.push({ img: it.img, right: ask.w });
          A.feedback(true, `<b class="kw">${A.esc(ask.w)}</b>`);
          A.say(ask.w);
        }),
    );
    A.autoSayQ("Tap the " + ask.w);
  }

  // Finish the meaning: {type: "gap", w, img, q: "the ___ of a wave", opts: [right, wrong]}. A tap puts the word in the gap
  // (and says it: the switch "Tap reads the word", On at first, remembered); ✔ Check checks it. A wrong one: try again.
  const TAPSAY = "wl-tapsay";
  const tapSays = () => {
    try {
      return localStorage.getItem(TAPSAY) !== "0";
    } catch (e) {
      return true;
    }
  };
  function gap(it, A) {
    let tries = 0,
      sel = null;
    const order = A.shuf(it.opts.map((t, k) => ({ t, k })));
    const sentence = (fill) =>
      `${A.esc(it.w)}: ${A.esc(it.q).replace("___", `<span class="wl-gap${fill ? " on" : ""}">${fill ? A.esc(fill) : "&nbsp;"}</span>`)}`;
    const on = tapSays();
    A.app.innerHTML = `${A.hud()}<section class="card pop fc">${A.split(
      A.pic(it),
      `<div class="q"><span class="say big" id="wlQ">${sentence()}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>
    <div class="opts two">${order.map((o, j) => `<div class="optrow"><button type="button" class="opt" data-j="${j}"><span class="ot">${A.esc(o.t)}</span></button></div>`).join("")}</div>
    <div class="row center wl-sw"><span class="lab">🔊 Tap reads the word</span><div class="seg wl-seg" role="group" aria-label="Tap reads the word"><button type="button" data-ts="1" aria-pressed="${on}">On</button><button type="button" data-ts="0" aria-pressed="${!on}">Off</button></div></div>
    <div id="fbx" class="fbx"><div class="row center"><button class="btn" id="checkBtn" type="button" disabled>✔ Check</button></div></div>`,
    )}</section>`;
    A.bindHome();
    const q = document.getElementById("wlQ");
    const full = () => it.w + ". " + it.q.replace("___", it.opts[0]);
    document.getElementById("sq").onclick = () =>
      A.say(it.w + ". " + it.q.replace("___", "…"));
    A.app.querySelectorAll("[data-ts]").forEach(
      (b) =>
        (b.onclick = () => {
          try {
            localStorage.setItem(TAPSAY, b.dataset.ts);
          } catch (e) {}
          A.app
            .querySelectorAll("[data-ts]")
            .forEach((x) => x.setAttribute("aria-pressed", x === b));
        }),
    );
    const opts = [...A.app.querySelectorAll(".opt")];
    const check = document.getElementById("checkBtn");
    opts.forEach(
      (b, j) =>
        (b.onclick = () => {
          sel = j;
          opts.forEach((x) => x.classList.toggle("sel", x === b));
          q.innerHTML = sentence(order[j].t);
          check.disabled = false;
          if (tapSays()) A.say(order[j].t);
        }),
    );
    check.onclick = () => {
      const b = opts[sel];
      if (order[sel].k !== 0) {
        tries++;
        b.classList.remove("sel");
        b.classList.add("wrong");
        b.disabled = true;
        q.innerHTML = sentence();
        check.disabled = true;
        A.say("Try again!");
        return;
      }
      opts.forEach((x) => (x.disabled = true));
      b.classList.remove("sel");
      b.classList.add("right");
      if (!tries) A.addPts(1);
      else A.S.miss.push({ img: it.img, right: full() });
      A.feedback(
        true,
        `<b class="kw">${A.esc(it.w)}</b>: ${A.esc(it.q).replace("___", `<b class="kw">${A.esc(it.opts[0])}</b>`)}`,
      );
      A.say(full());
    };
    A.autoSayQ(it.w + ". " + it.q.replace("___", "…"));
  }

  function pair(it, A) {
    let tries = 0;
    const said = dayOf(it.when) + (it.said || it.w + " " + it.to);
    const long = (it.w + it.to).length > 12 ? " long" : ""; // smaller letters
    const line = (on) =>
      `${A.esc(it.w)} <span class="wl-arrow">→</span> <span class="wl-gap on">${on ? A.esc(it.to) : "?"}</span>`;
    A.app.innerHTML = `${A.hud()}<section class="card pop fc">${A.split(
      A.pic(it),
      `${days(it.when)}<div class="q wl-pair${long}"><span class="wl-word" id="wlWord">${line(it.show)}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>
    <div class="wl-three n${it.opts.length}${long}">${it.opts.map((o, j) => `<button type="button" class="opt" data-j="${j}"><span class="ot">${A.esc(o)}</span></button>`).join("")}</div>
    <div id="fbx" class="fbx"></div>`,
    )}</section>`;
    A.bindHome();
    const ask = it.show ? said : dayOf(it.when) + it.w;
    document.getElementById("sq").onclick = () => A.say(ask);
    const btns = [...A.app.querySelectorAll(".wl-three .opt")];
    const right = btns[it.opts.indexOf(it.to)];
    if (it.show) right.classList.add("wl-show");
    btns.forEach(
      (b) =>
        (b.onclick = () => {
          if (b !== right) {
            // errorless: the right one lights up, he taps it
            tries++;
            b.classList.add("wrong");
            b.disabled = true;
            right.classList.add("wl-show");
            A.say(said);
            return;
          }
          btns.forEach((x) => {
            x.disabled = true;
            if (x !== b) x.classList.add("dim");
          });
          b.classList.remove("wl-show");
          b.classList.add("right");
          document.getElementById("wlWord").innerHTML = line(true);
          if (!it.show) {
            if (!tries) A.addPts(1);
            else A.S.miss.push({ img: it.img, right: said });
          }
          A.feedback(true, `<b class="kw">${A.esc(said)}</b>`);
          A.say(said);
        }),
    );
    A.autoSayQ(ask);
  }

  // Build the sentence: the helping verb, the verb and its ending for a time (past, present, future), progressive or simple
  const TIMES = ["past", "present", "future"];
  const BE = {
    past: { I: "was", one: "was", many: "were" },
    present: { I: "am", one: "is", many: "are" },
  };
  const verbIn = (it, time, prog) => {
    const aux =
      time === "future"
        ? prog
          ? "will be"
          : "will"
        : prog
          ? BE[time][it.p]
          : "";
    const end = prog
      ? "ing"
      : time === "past"
        ? "ed"
        : time === "present" && it.p === "one"
          ? "s"
          : "";
    return { aux, end, all: `${aux} ${it.verb}${end}`.trim() };
  };
  // the steps: q = the question, opts = [the button, its small line], right = the index, done = the line that stays, say = the voice
  function buildSteps(it) {
    const { aux, end, all } = verbIn(it, it.time, it.prog);
    const steps = [
      {
        q: "Progressive or simple?",
        opts: [
          ["progressive", "verb + ing"],
          ["simple", "no ing"],
        ],
        right: it.prog ? 0 : 1,
        done: it.prog
          ? `Progressive → ${it.verb} + [ing]`
          : `Simple → ${it.verb}, no ing`,
        say: it.prog ? `Progressive. ${it.verb}ing` : `Simple. ${it.verb}`,
      },
      {
        q: "When?",
        opts: it.prog
          ? [
              ["⬅️ past", "was, were"],
              ["☀️ present", "am, is, are"],
              ["➡️ future", "will be"],
            ]
          : [
              ["⬅️ past", "+ ed"],
              ["☀️ present", "+ s or no s"],
              ["➡️ future", "will"],
            ],
        right: TIMES.indexOf(it.time),
        say: it.time,
      },
    ];
    steps[1].done = `${it.time[0].toUpperCase() + it.time.slice(1)} → ${steps[1].opts[steps[1].right][1]}`;
    if (it.time === "future")
      steps.push({
        q: `Put ${aux} before the verb`,
        opts: [[aux]],
        right: 0,
        done: `[${aux}] ${it.verb}${end}`,
      });
    else if (it.prog) {
      const opts = [...new Set(Object.values(BE[it.time]))];
      steps.push({
        q: `${it.who} → ?`,
        opts: opts.map((o) => [o]),
        right: opts.indexOf(aux),
        done: `${it.who} → [${aux}]`,
      });
    } else if (it.time === "past")
      steps.push({
        q: "Add ed to the verb",
        opts: [["+ ed"]],
        right: 0,
        done: `${it.verb} + [ed]`,
      });
    else
      steps.push({
        q: `${it.who}: one or many?`,
        opts: [
          ["☝️ one", "he, she, it: + s"],
          ["👥 many", "we, they (and I, you): no s"],
        ],
        right: it.p === "one" ? 0 : 1,
        done: `${it.who} → ${end ? `${it.verb} + [s]` : `${all}, no s`}`,
      });
    return steps;
  }
  function build(it, A) {
    let tries = 0,
      at = 0; // the steps done
    const { aux, end, all } = verbIn(it, it.time, it.prog);
    const tense = `${it.time} ${it.prog ? "progressive" : "simple"}`;
    const full = `${it.who} ${all} ${it.rest}.`;
    const steps = buildSteps(it);
    // the sentence as it stands: the ending comes with step 1 (ing) or 3 (ed, s), the helping verb with step 3;
    // an empty place before the verb as soon as one is needed
    const line = () => {
      const finished = at === steps.length;
      const needs = aux && at >= (it.prog ? 1 : 2);
      const ending = end && at >= (it.prog ? 1 : 3) ? end : "";
      return `${A.esc(it.who)} ${needs ? `<span class="wl-aux${finished ? " on" : ""}">${finished ? aux : "?"}</span> ` : ""}<span class="wl-verb${finished ? " on" : ""}">${A.esc(it.verb)}${ending ? `<b class="wl-end">${ending}</b>` : ""}</span> ${A.esc(it.rest)}.`;
    };
    A.app.innerHTML = `${A.hud()}<section class="card pop fc wl-build">
    <div class="wl-task"><span class="wl-emo">${A.esc(it.emoji)}</span><span class="wl-tense">${A.esc(tense)}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>
    <div class="wl-line" id="wlLine" aria-live="polite">${line()}</div>
    <div class="wl-steps" id="wlSteps"></div>
    <div id="fbx" class="fbx"></div></section>`;
    A.bindHome();
    const sentence = document.getElementById("wlLine");
    const box = document.getElementById("wlSteps");
    const ask = `${it.who}, ${it.verb}, ${it.rest}. Make it ${tense}.`;
    document.getElementById("sq").onclick = () =>
      A.say(at === steps.length ? full : ask);
    // buttons in a row, the right one lights up after a wrong tap
    const choose = (host, opts, right, show, onRight) => {
      host.innerHTML = `<div class="wl-three n${opts.length}">${opts.map(([t, sub]) => `<button type="button" class="opt"><span class="ot">${A.esc(t)}${sub ? `<small>${A.esc(sub)}</small>` : ""}</span></button>`).join("")}</div>`;
      const btns = [...host.querySelectorAll(".opt")];
      if (show) btns[right].classList.add("wl-show");
      btns.forEach(
        (b, j) =>
          (b.onclick = () => {
            if (j === right) return onRight();
            tries++;
            b.classList.add("wrong");
            b.disabled = true;
            btns[right].classList.add("wl-show");
            A.say(btns[right].querySelector(".ot").firstChild.textContent);
          }),
      );
    };
    const finish = () => {
      at = steps.length;
      sentence.innerHTML = line();
      if (!it.show) {
        if (!tries) A.addPts(1);
        else A.S.miss.push({ emoji: it.emoji, right: full });
      }
      A.feedback(true, `<b class="kw">${A.esc(full)}</b>`);
      A.say(full);
    };
    const step = () => {
      const s = steps[at];
      const row = document.createElement("div");
      row.className = "wl-step";
      row.innerHTML = `<div class="wl-sq"><i>${at + 1}</i><b>${A.esc(s.q)}</b></div><div></div>`;
      box.append(row);
      choose(
        row.lastElementChild,
        s.opts,
        s.right,
        it.show || s.opts.length === 1,
        () => {
          row.className = "wl-step done";
          row.innerHTML = `<div class="wl-sq"><i>✓</i><span>${kw(s.done)}</span></div>`;
          at++;
          if (at === steps.length) return finish();
          sentence.innerHTML = line();
          A.say(s.say);
          step();
        },
      );
      row.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
    if (it.alone) {
      // the whole verb: the right one, the other form at the same time, the same form at another time
      const other = TIMES[(TIMES.indexOf(it.time) + 1) % 3];
      const opts = A.shuf([
        all,
        verbIn(it, it.time, !it.prog).all,
        verbIn(it, other, it.prog).all,
      ]);
      choose(
        box,
        opts.map((o) => [o]),
        opts.indexOf(all),
        false,
        () => {
          box.innerHTML = "";
          finish();
        },
      );
      const help = document.getElementById("fbx");
      help.innerHTML = `<div class="row center"><button class="btn ghost" id="helpBtn" type="button">💡 Step by step</button></div>`;
      document.getElementById("helpBtn").onclick = () => {
        help.innerHTML = "";
        box.innerHTML = "";
        step();
      };
    } else step();
    A.autoSayQ(ask);
  }

  // With or without -s: The bird → it → eats
  const WHO = ["he", "she", "it", "we", "they"];
  function swap(it, A) {
    let tries = 0,
      at = it.alone ? 1 : 0; // 0: who is it? 1: the verb; 2: done
    let hint = !it.alone; // is the word of step 1 on the screen?
    const s = WHO.indexOf(it.to) < 3;
    const verb = it.verb + (s ? "s" : "");
    const full = `${it.w} ${verb} ${it.rest}.`;
    const gap = (t) => `<span class="wl-gap on">${t}</span>`;
    const arrow = ' <span class="wl-arrow">→</span> ';
    const chain = () =>
      A.esc(it.w) +
      (hint ? arrow + gap(at ? A.esc(it.to) : "?") : "") +
      (at
        ? arrow +
          gap(
            at === 2
              ? A.esc(it.verb) + (s ? '<b class="wl-end">s</b>' : "")
              : "?",
          )
        : "");
    A.app.innerHTML = `${A.hud()}<section class="card pop fc">${A.split(
      A.pic(it),
      `<div class="q wl-pair long"><span class="wl-word" id="wlWord" aria-live="polite">${chain()}</span><button type="button" class="abtn" id="sq" aria-label="Listen">🔊</button></div>
    <div id="wlStep"></div>
    <div id="fbx" class="fbx"></div>`,
    )}</section>`;
    A.bindHome();
    const box = document.getElementById("wlStep");
    const word = document.getElementById("wlWord");
    const fbx = document.getElementById("fbx");
    const ask = () =>
      at === 2
        ? full
        : at && hint
          ? `${it.to}. ${it.verb}, or ${it.verb}s?`
          : at
            ? `${it.w}. ${it.verb}, or ${it.verb}s?`
            : `${it.w}. ${WHO.slice(0, 4).join(", ")}, or they?`;
    document.getElementById("sq").onclick = () => A.say(ask());
    const step = () => {
      const opts = at ? [it.verb, it.verb + "s"] : WHO;
      const right = opts.indexOf(at ? verb : it.to);
      box.innerHTML = `<div class="wl-three long n${opts.length}">${opts.map((o) => `<button type="button" class="opt"><span class="ot">${A.esc(o)}</span></button>`).join("")}</div>`;
      const btns = [...box.querySelectorAll(".opt")];
      if (it.show) btns[right].classList.add("wl-show");
      btns.forEach(
        (b, j) =>
          (b.onclick = () => {
            if (j !== right) {
              // errorless: the right one lights up, he taps it
              tries++;
              b.classList.add("wrong");
              b.disabled = true;
              btns[right].classList.add("wl-show");
              A.say(at ? `${it.to} ${verb}` : `${it.w}: ${it.to}`);
              return;
            }
            at++;
            if (at === 1) {
              word.innerHTML = chain();
              step();
              A.say(ask());
              return;
            }
            hint = true; // the whole chain at the end, also when he did it alone
            word.innerHTML = chain();
            box.innerHTML = "";
            if (!it.show) {
              if (!tries) A.addPts(1);
              else A.S.miss.push({ emoji: it.emoji, right: full });
            }
            A.feedback(
              true,
              `<b class="kw">${A.esc(full)}</b>${it.note ? `<br>${kw(it.note)}` : ""}`,
            );
            A.say(`${it.to} ${verb}. ${full}`);
          }),
      );
    };
    step();
    if (it.alone) {
      fbx.innerHTML = `<div class="row center"><button class="btn ghost" id="helpBtn" type="button">💡 Who is it?</button></div>`;
      document.getElementById("helpBtn").onclick = () => {
        hint = true;
        word.innerHTML = chain();
        fbx.innerHTML = "";
        A.say(`${it.w}: ${it.to}`);
      };
    }
    A.autoSayQ(ask());
  }

  // A mini video: the scenes one after the other, each line comes when it is said
  function clip(it, A) {
    let at = 0,
      run = 0; // a new number stops the scenes that were playing
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    A.app.innerHTML = `${A.hud()}<section class="card pop fc wl-meet wl-clip">
    <div class="row center"><span class="qtype">🎬 ${A.esc(it.t)}</span></div>
    <div class="wl-pic" id="wlPic"></div>
    <div class="wl-lines" id="wlLines" aria-live="polite"></div>
    <div class="wl-bar" aria-hidden="true">${it.scenes.map(() => "<i></i>").join("")}</div>
    <div class="row center"><button class="btn ghost" id="playBtn" type="button"></button><button class="btn ghost" id="againBtn" type="button">↻ Again</button></div>
    <div id="fbx" class="fbx"></div></section>`;
    A.bindHome();
    const card = A.app.querySelector(".wl-clip");
    const pic = document.getElementById("wlPic");
    const lines = document.getElementById("wlLines");
    const bar = [...card.querySelectorAll(".wl-bar i")];
    const playBtn = document.getElementById("playBtn");
    const draw = () => {
      pic.innerHTML = A.visHTML(it.scenes[at].vis);
      lines.innerHTML = "";
      bar.forEach((b, j) => b.classList.toggle("on", j <= at));
    };
    const state = (playing) => {
      card.classList.toggle("paused", !playing);
      playBtn.textContent = playing ? "⏸ Pause" : "▶ Play";
      playBtn.onclick = playing ? pause : play;
    };
    function pause() {
      run++;
      A.hush();
      state(false);
    }
    async function play() {
      const my = ++run;
      const off = () => my !== run || !card.isConnected; // paused, started again, or he left the screen
      state(true);
      for (; at < it.scenes.length; at++) {
        draw();
        await wait(700);
        for (const l of it.scenes[at].lines) {
          if (off()) return;
          const [shown, said] = Array.isArray(l) ? l : [l, A.plain(l)];
          lines.insertAdjacentHTML("beforeend", `<div>${kw(shown)}</div>`);
          // without a voice the line still stays long enough to read
          await Promise.all([A.say(said), wait(900 + said.length * 55)]);
          if (off()) return;
          await wait(500);
        }
        if (off()) return;
        await wait(600);
        if (off()) return;
      }
      at = 0; // ▶ starts again; the last scene stays
      state(false);
      document.getElementById("nextBtn").classList.add("wl-ready");
    }
    document.getElementById("againBtn").onclick = () => {
      A.hush();
      at = 0;
      play();
    };
    nextBtn(A);
    draw();
    // opened by a direct link: the browser gives no sound before the first tap, so ▶ waits for him
    const ua = navigator.userActivation;
    if (ua && !ua.hasBeenActive) state(false);
    else play();
  }

  const X = window.CS_EXT || {};
  window.CS_EXT = {
    ...X,
    items: {
      ...(X.items || {}),
      meet,
      find,
      sayit,
      spot,
      gap,
      pair,
      build,
      swap,
      clip,
    },
    pts: {
      ...(X.pts || {}),
      meet: () => 0,
      sayit: () => 0,
      pair: (it) => (it.show ? 0 : 1),
      build: (it) => (it.show ? 0 : 1),
      swap: (it) => (it.show ? 0 : 1),
      clip: () => 0,
    },
  };
})();
