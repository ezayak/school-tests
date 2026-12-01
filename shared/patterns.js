// Візерунки (Мовлення): pattern games, the parent's design «Візерунки — pattern games». Styles: the .pt- part of speech.css.
// <body data-view="beads" data-game="patterns">  → Намистинки: a string of beads (colour and shape), which bead comes next?
// <body data-view="towers" data-game="patterns"> → Башточки: towers of cubes that grow by a step, which tower comes next?
// Data: window.PATTERNS (patterns.js in the group's folder): lang, group, texts, colours, shapes, and each game's title, hint and levels.
// A round is n items (6); the dots on top fill as he goes. Everything on the screen is said aloud (🔊 says it again).
// Right: the piece goes into the gap, it is said, the next item. Wrong: the tile wiggles and stays, «Спробуй ще» (no red, nothing lost).
// After 2 misses the right tile glows and the others fade; ✋ shows it at once (a hand taps it). A star = right at the first tap, no help.
// The start screen picks the level (saved); the end screen: the stars, Ще раз (the same level), Далі (the next level).
(function () {
  const { esc } = Kit;
  const app = document.getElementById("app");
  const view = document.body.dataset.view;
  const HOME = "../../../index.html";
  const D = window.PATTERNS;
  const T = D.texts;
  const G = D[view];
  const V = Kit.voice(D.lang);
  const KEY = "pt-" + D.lang + "-" + view + "-level";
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
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const icon = (d) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const SPEAKER = icon(
    '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
  );
  const HANDI = icon(
    '<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5"/><path d="M12 10V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 11a1.5 1.5 0 0 1 3 0v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4 15a1.5 1.5 0 0 1 2.5-1.6L9 16"/>',
  );
  // the hand that taps the right tile (✋)
  const HAND = `<svg class="pt-hand" viewBox="-4 -4 58 72" aria-hidden="true"><path d="M12 26V6a6 6 0 0 1 12 0v18"/><path d="M24 22a6 6 0 0 1 12 0v4a6 6 0 0 1 12 0v12c0 14-10 24-22 24h-2C14 62 6 54 2 44l-1-3a6 6 0 0 1 10-6l1 2"/></svg>`;

  /* ================= the games ================= */
  // make(level) → {seq: what the scene shows, answer, opts: the tiles (one is answer), ask: what is said};
  // scene(item, done): the picture (done = the gap filled); tile(o): a tile's inside; name(o): what a tile says.

  // a bead's shape, drawn round (0, 0), about 80 across
  function star5() {
    const p = [];
    for (let k = 0; k < 10; k++) {
      const r = k % 2 ? 17 : 41,
        a = (Math.PI / 5) * k - Math.PI / 2;
      p.push(
        `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a) + 3).toFixed(1)}`,
      );
    }
    return `<path d="M${p.join(" L")} Z"/>`;
  }
  const SHAPE = {
    circle: '<circle r="38"/>',
    square: '<rect x="-36" y="-36" width="72" height="72" rx="10"/>',
    triangle: '<path d="M0 -38 L41 34 L-41 34 Z"/>',
    star: star5(),
    heart:
      '<path d="M0 34 C-20 20 -42 4 -42 -14 C-42 -30 -30 -38 -20 -38 C-10 -38 -3 -32 0 -24 C3 -32 10 -38 20 -38 C30 -38 42 -30 42 -14 C42 4 20 20 0 34 Z"/>',
  };
  const bead = (b, x, y, s, c) =>
    `<g class="pt-o${c ? " " + c : ""}" fill="${b.c.fill}" transform="translate(${x} ${y}) scale(${s})">${SHAPE[b.s.id]}</g>`;

  const beads = {
    make(lv) {
      const pat = [...lv.p].map((ch) => ch.charCodeAt(0) - 65);
      const p = pat.length,
        k = Math.max(...pat) + 1;
      // k different beads (shape and colour both differ), and one more as a wrong answer
      const S = Kit.shuf(D.shapes),
        C = Kit.shuf(D.colors);
      const B = [];
      for (let i = 0; i <= k; i++) B.push({ s: S[i], c: C[i] });
      const len = Math.min(2 * p + rnd(0, p - 1), 9);
      const seq = [];
      for (let i = 0; i < len; i++) seq.push(B[pat[i % p]]);
      const answer = B[pat[len % p]];
      const opts = Kit.shuf(B.slice(0, k).concat(k < 3 ? [B[k]] : []));
      return {
        seq,
        answer,
        opts,
        ask: seq.map(beads.name).join(", ") + ". " + T.ask,
      };
    },
    name: (b) => b.c[b.s.g] + " " + b.s.t,
    tile: (b) =>
      `<svg viewBox="-50 -50 100 100" aria-hidden="true">${bead(b, 0, 0, 1)}</svg>`,
    scene(it, done) {
      const n = it.seq.length + 1,
        W = n * 110 + 20;
      // the string: a curve that hangs down in the middle; the beads sit on it
      const at = (t) => [
        (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * (W / 2) + t * t * (W - 10),
        (1 - t) * (1 - t) * 70 + 2 * (1 - t) * t * 170 + t * t * 70,
      ];
      const pos = (i) => at((i + 0.5) / n);
      const [gx, gy] = pos(n - 1);
      const gap = done
        ? `<circle class="pt-ring" cx="${gx}" cy="${gy}" r="56"/>${bead(it.answer, gx, gy, 1, "pt-pop")}`
        : `<circle class="pt-glowc" cx="${gx}" cy="${gy}" r="58"/><circle class="pt-gap" cx="${gx}" cy="${gy}" r="44"/>`;
      return `<svg viewBox="0 0 ${W} 230" role="img" aria-label="${esc(it.ask)}">
        <path class="pt-line" d="M10 70 Q${W / 2} 170 ${W - 10} 70"/>
        ${it.seq.map((b, i) => bead(b, ...pos(i), 1)).join("")}${gap}</svg>`;
    },
  };

  // towers: 3 towers of h0, h0 + step, h0 + 2·step cubes, the 4th is asked (1 to 8 cubes, a tile up to 9)
  const CUBE = 34;
  const cubes = (h, x, s) =>
    Array.from(
      { length: h },
      (_, i) =>
        `<rect class="pt-o pt-cube" x="${x - s / 2}" y="${-(i + 1) * s}" width="${s}" height="${s}" rx="${s / 7}"/>`,
    ).join("");
  let lastH = 0;
  const towers = {
    make(lv) {
      const s = lv.step;
      const lo = s > 0 ? 1 : 1 - 3 * s,
        hi = s > 0 ? 8 - 3 * s : 8;
      let h0 = rnd(lo, hi);
      if (h0 === lastH && hi > lo) h0 = h0 === hi ? lo : h0 + 1;
      lastH = h0;
      const seq = [h0, h0 + s, h0 + 2 * s];
      const answer = h0 + 3 * s;
      const opts = Kit.shuf([
        answer,
        answer + 1,
        answer - 1 >= 1 ? answer - 1 : answer + 2,
      ]);
      return {
        seq,
        answer,
        opts,
        ask: seq.join(", ") + ". " + T.ask,
        step: lv.t,
      };
    },
    name: (h) => String(h),
    tile: (h) =>
      `<svg class="pt-tower" viewBox="-22 ${-9 * 24 - 4} 44 ${9 * 24 + 8}" aria-hidden="true">${cubes(h, 0, 24)}</svg><span class="pt-num">${h}</span>`,
    scene(it, done) {
      const X = (i) => 100 + i * 200,
        GR = 300;
      const label = (i, t, c) =>
        `<circle class="pt-o pt-lab${c ? " " + c : ""}" cx="${X(i)}" cy="${GR + 40}" r="24"/><text class="pt-t" x="${X(i)}" y="${GR + 51}">${t}</text>`;
      const arcs = [0, 1]
        .map((i) => {
          const y1 = GR - it.seq[i] * CUBE - 14,
            y2 = GR - it.seq[i + 1] * CUBE - 14,
            top = Math.min(y1, y2) - 30;
          return `<path class="pt-arc" d="M${X(i) + 34} ${y1} Q${X(i) + 100} ${top} ${X(i + 1) - 34} ${y2}"/><text class="pt-st" x="${X(i) + 100}" y="${top + 8}">${esc(it.step)}</text>`;
        })
        .join("");
      const last = done
        ? `<g class="pt-pop" transform="translate(0 ${GR})">${cubes(it.answer, X(3), CUBE)}</g>${label(3, it.answer, "pt-okc")}`
        : `<rect class="pt-gap pt-gapt" x="${X(3) - 46}" y="${GR - 8 * CUBE - 12}" width="92" height="${8 * CUBE + 12}" rx="14"/>${label(3, "?", "pt-q")}`;
      return `<svg viewBox="0 0 800 380" role="img" aria-label="${esc(it.ask)}">
        <rect class="pt-o pt-ground" x="0" y="${GR}" width="800" height="14" rx="7"/>
        ${it.seq.map((h, i) => `<g transform="translate(0 ${GR})">${cubes(h, X(i), CUBE)}</g>${label(i, h)}`).join("")}
        ${arcs}${last}</svg>`;
    },
  };

  const GAME = { beads, towers }[view];
  const LV = G.levels.map((l) => (typeof l === "string" ? { t: l, p: l } : l));

  /* ================= the round ================= */
  let level = Math.min(+store.get(KEY, 0) || 0, LV.length - 1);
  let n = 0,
    score = 0,
    run = 0,
    item = null;
  app.innerHTML = `<section class="card pt-game">
    <div class="pt-top">
      <div class="pt-name"><div class="toplinks"><a class="back" href="${HOME}">${T.home}</a><a class="back" href="index.html">${esc(D.group)}</a></div>
        <h1 class="les-title">${esc(G.title)}</h1><span class="pt-lv" id="lv"></span></div>
      <div class="pt-tools">
        <div class="pt-dots" id="dots" role="img"></div>
        <button type="button" class="pt-btn" id="how" aria-label="${esc(T.howto)}" hidden>${HANDI}</button>
        <button type="button" class="pt-btn pt-say" id="say" aria-label="${esc(T.listen)}" hidden>${SPEAKER}</button>
      </div>
    </div>
    <div class="pt-stage" id="stage"></div>
    <p class="sp-warn" id="warn" hidden>${esc(T.warn)}</p>
  </section>`;
  document.title = `${G.title} · ${D.group}`;
  const stage = document.getElementById("stage");
  const dots = document.getElementById("dots");
  const how = document.getElementById("how");
  const sayBtn = document.getElementById("say");

  // says a text; true when it was not cut off by a newer one
  async function say(text) {
    const my = ++run;
    V.hush();
    document.getElementById("warn").hidden = !V.ok || V.has();
    await V.say(text);
    return my === run;
  }
  function tally(done) {
    dots.innerHTML = Array.from(
      { length: G.n },
      (_, k) => `<span${k < done ? ' class="on"' : ""}></span>`,
    ).join("");
    dots.setAttribute("aria-label", T.progress(done, G.n));
  }
  function showLevel() {
    document.getElementById("lv").textContent =
      `${T.level} ${level + 1} · ${LV[level].t}`;
  }

  function begin() {
    how.hidden = sayBtn.hidden = true;
    dots.hidden = true;
    showLevel();
    stage.className = "pt-stage";
    stage.innerHTML = `<p class="sp-hint">${esc(G.hint)}</p>
      <div class="seg sp-sets" role="group" aria-label="${esc(T.levels)}">${LV.map((l, k) => `<button type="button" data-lv="${k}" aria-pressed="${k === level}">${k + 1} · ${esc(l.t)}</button>`).join("")}</div>
      <button type="button" class="btn big" id="go">${esc(T.start)}</button>`;
    stage.querySelectorAll("[data-lv]").forEach(
      (b) =>
        (b.onclick = () => {
          level = +b.dataset.lv;
          store.set(KEY, level);
          showLevel();
          stage
            .querySelectorAll("[data-lv]")
            .forEach((x) => x.setAttribute("aria-pressed", x === b));
        }),
    );
    document.getElementById("go").onclick = start; // the first tap also lets the browser speak
  }
  function start() {
    n = score = 0;
    how.hidden = sayBtn.hidden = dots.hidden = false;
    showLevel();
    ask();
  }
  function ask() {
    if (n >= G.n) return end();
    tally(n);
    item = GAME.make(LV[level]);
    let miss = 0,
      helped = false,
      busy = false;
    stage.className = "pt-stage";
    stage.innerHTML = `<span class="pt-ask">${esc(T.ask)}</span>
      <div class="pt-scene${view === "towers" ? " pt-wide" : ""}" id="scene">${GAME.scene(item, false)}</div>
      <div class="pt-tray">${item.opts
        .map(
          (o, k) =>
            `<button type="button" class="pt-choice${view === "towers" ? " tall" : ""}" data-k="${k}" aria-label="${esc(GAME.name(o))}">${GAME.tile(o)}</button>`,
        )
        .join("")}</div>`;
    const tiles = [...stage.querySelectorAll("[data-k]")];
    const right = tiles[item.opts.indexOf(item.answer)];
    // the right tile glows, the others fade (after 2 misses, or ✋ with a hand on it)
    const help = (hand) => {
      stage.classList.add("pt-hint");
      right.classList.add("pt-glow");
      if (hand && !right.querySelector(".pt-hand"))
        right.insertAdjacentHTML("beforeend", HAND);
    };
    how.onclick = () => {
      if (busy) return;
      helped = true;
      help(true);
      say(item.ask);
    };
    sayBtn.onclick = () => say(item.ask);
    tiles.forEach(
      (b) =>
        (b.onclick = async () => {
          if (busy) return;
          if (b !== right) {
            miss++;
            b.classList.remove("pt-wiggle");
            void b.offsetWidth; // starts the wiggle again
            b.classList.add("pt-wiggle");
            if (miss >= 2) help(false);
            say(T.retry);
            return;
          }
          busy = true;
          tiles.forEach((x) => (x.disabled = true));
          b.classList.add("ok");
          stage.classList.add("pt-done");
          document.getElementById("scene").innerHTML = GAME.scene(item, true);
          if (!miss && !helped) score++;
          tally(n + 1);
          const mine = item;
          await say(GAME.name(item.answer));
          await wait(700);
          if (item !== mine) return; // the page moved on meanwhile
          n++;
          ask();
        }),
    );
    say(item.ask);
  }
  function end() {
    tally(G.n);
    item = null;
    how.hidden = sayBtn.hidden = true;
    const more = level + 1 < LV.length;
    stage.className = "pt-stage pt-end";
    stage.innerHTML = `<div class="sp-stars pt-stars">${Array.from({ length: G.n }, (_, k) => Kit.star(k < score)).join("")}</div>
      <p class="sp-result">${score === G.n ? esc(T.well) + " " : ""}${T.first(score, G.n)}</p>
      <div class="sp-row"><button type="button" class="btn ghost" id="again">${esc(T.again)}</button>${more ? `<button type="button" class="btn" id="next">${esc(T.next)}</button>` : ""}<button type="button" class="btn ghost" id="levels">${esc(T.levels)}</button></div>`;
    document.getElementById("again").onclick = start;
    document.getElementById("levels").onclick = begin;
    if (more)
      document.getElementById("next").onclick = () => {
        level++;
        store.set(KEY, level);
        start();
      };
    say(score === G.n ? T.well : T.done);
  }
  begin();
})();
