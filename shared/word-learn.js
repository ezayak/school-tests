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

  const X = window.CS_EXT || {};
  window.CS_EXT = {
    ...X,
    items: { ...(X.items || {}), meet, find, sayit, spot, gap, pair },
    pts: {
      ...(X.pts || {}),
      meet: () => 0,
      sayit: () => 0,
      pair: (it) => (it.show ? 0 : 1),
    },
  };
})();
