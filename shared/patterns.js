// Візерунки (Мовлення): pattern games, the parent's design «Візерунки — pattern games». Styles: the .pt- part of speech.css.
// <body data-view="beads" data-game="patterns">  → Намистинки: a string of beads (colour and shape), which bead comes next?
// <body data-view="towers" data-game="patterns"> → Башточки: towers of cubes that grow by a step, which tower comes next?
// <body data-view="frog" data-game="patterns">   → Жабка: the frog hops on numbered stones (1–20, with dots), where next?
// <body data-view="odd" data-game="patterns">    → Зайве: a row of shapes, colours or numbers; tap the one that breaks the rule.
// <body data-view="beds" data-game="patterns">   → Грядки: beds with a row of carrots more each time (×2, ×3, ×5, ×10), how many next?
// <body data-view="tree" data-game="patterns">   → Дерево: rows of leaves, each k times the one below (×2, ×3, ×5, ×10), how many next?
// Data: window.PATTERNS (patterns.js in the group's folder): lang, group, texts, colours, shapes, and each game's title, hint and levels.
// A round is n items (6); the dots on top fill as he goes. No voice: the parent found it does not help in these games.
// Right: the piece goes into the gap, the next item. Wrong: the tile wiggles and stays (no red, nothing lost).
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
  const HANDI = icon(
    '<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5"/><path d="M12 10V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 11a1.5 1.5 0 0 1 3 0v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4 15a1.5 1.5 0 0 1 2.5-1.6L9 16"/>',
  );
  // the hand that taps the right tile (✋)
  const HAND = `<svg class="pt-hand" viewBox="-4 -4 58 72" aria-hidden="true"><path d="M12 26V6a6 6 0 0 1 12 0v18"/><path d="M24 22a6 6 0 0 1 12 0v4a6 6 0 0 1 12 0v12c0 14-10 24-22 24h-2C14 62 6 54 2 44l-1-3a6 6 0 0 1 10-6l1 2"/></svg>`;

  /* ================= the games ================= */
  // make(level) → {seq: what the scene shows, answer, opts: the tiles (one is answer), ask: the picture described (its aria-label)};
  // scene(item, done): the picture (done = the gap filled); tile(o): a tile's inside; name(o): a tile's aria-label.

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
      // lv.p: one rule ("AAB"), or several (a level that doesn't say its rule: each item takes one of them)
      const rule = Array.isArray(lv.p) ? Kit.pick(lv.p) : lv.p;
      const pat = [...rule].map((ch) => ch.charCodeAt(0) - 65);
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

  // towers: 3 towers of h0, h0 + step, h0 + 2·step cubes, the 4th is asked (1 to 10 cubes, a tile up to 11).
  // lv.step: one step, shown on arcs between the towers; lv.steps: each item takes one of them, and lv.hide: no arcs.
  const MAXH = 10;
  const cubes = (h, x, s) =>
    Array.from(
      { length: h },
      (_, i) =>
        `<rect class="pt-o pt-cube" x="${x - s / 2}" y="${-(i + 1) * s}" width="${s}" height="${s}" rx="${s / 7}"/>`,
    ).join("");
  let lastH = 0;
  const towers = {
    cls: "tall",
    wide: true,
    make(lv) {
      const s = lv.steps ? Kit.pick(lv.steps) : lv.step;
      const lo = s > 0 ? 1 : 1 - 3 * s,
        hi = s > 0 ? MAXH - 3 * s : MAXH;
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
        step: (s > 0 ? "+" : "−") + Math.abs(s),
        hide: !!lv.hide,
        // a tower of more than 8 cubes: smaller cubes, so 10 still fit
        cube: Math.max(...seq, answer) > 8 ? 27 : 34,
      };
    },
    name: (h) => String(h),
    tile: (h, it) =>
      `<svg class="pt-tower" viewBox="-22 ${-Math.max(9, ...it.opts) * 24 - 4} 44 ${Math.max(9, ...it.opts) * 24 + 8}" aria-hidden="true">${cubes(h, 0, 24)}</svg><span class="pt-num">${h}</span>`,
    scene(it, done) {
      const X = (i) => 100 + i * 200,
        GR = 300,
        CUBE = it.cube;
      const label = (i, t, c) =>
        `<circle class="pt-o pt-lab${c ? " " + c : ""}" cx="${X(i)}" cy="${GR + 40}" r="24"/><text class="pt-t" x="${X(i)}" y="${GR + 51}">${t}</text>`;
      const arcs = (it.hide ? [] : [0, 1])
        .map((i) => {
          const y1 = GR - it.seq[i] * CUBE - 14,
            y2 = GR - it.seq[i + 1] * CUBE - 14,
            top = Math.min(y1, y2) - 30;
          return `<path class="pt-arc" d="M${X(i) + 34} ${y1} Q${X(i) + 100} ${top} ${X(i + 1) - 34} ${y2}"/><text class="pt-st" x="${X(i) + 100}" y="${top + 8}">${esc(it.step)}</text>`;
        })
        .join("");
      const last = done
        ? `<g class="pt-pop" transform="translate(0 ${GR})">${cubes(it.answer, X(3), CUBE)}</g>${label(3, it.answer, "pt-okc")}`
        : `<rect class="pt-gap pt-gapt" x="${X(3) - 46}" y="${GR - 272 - 12}" width="92" height="${272 + 12}" rx="14"/>${label(3, "?", "pt-q")}`;
      return `<svg viewBox="0 0 800 380" role="img" aria-label="${esc(it.ask)}">
        <rect class="pt-o pt-ground" x="0" y="${GR}" width="800" height="14" rx="7"/>
        ${it.seq.map((h, i) => `<g transform="translate(0 ${GR})">${cubes(h, X(i), CUBE)}</g>${label(i, h)}`).join("")}
        ${arcs}${last}</svg>`;
    },
  };

  // a number as dots in frames of ten (2 rows of 5; 11–20 in two frames side by side), so he can count it
  function frames(v) {
    const f = Math.max(1, Math.ceil(v / 10));
    let s = "";
    for (let j = 0; j < f; j++) {
      const x0 = j * 124;
      s += `<rect class="pt-o pt-frame" x="${x0 + 3}" y="3" width="118" height="50" rx="8"/>`;
      for (let k = 0; k < 10; k++)
        s += `<circle class="pt-dot${j * 10 + k < v ? " on" : ""}" cx="${x0 + 16 + (k % 5) * 23}" cy="${16 + Math.floor(k / 5) * 24}" r="8"/>`;
    }
    return { w: f * 124 + 2, svg: s };
  }
  const numTile = (v) => {
    const f = frames(v);
    return `<span class="pt-num">${v}</span><svg class="pt-frames" viewBox="0 0 ${f.w} 56" aria-hidden="true">${f.svg}</svg>`;
  };
  // the step of a level: lv.step, or one of lv.steps for each item
  const stepOf = (lv) => (lv.steps ? Kit.pick(lv.steps) : lv.step);

  // frog: it hops on stones a, a + s, a + 2s, a + 3s (1 to 20); where does it land next?
  const FROG = (x, y, c) =>
    `<g class="pt-frog${c ? " " + c : ""}" transform="translate(${x} ${y})"><ellipse class="pt-o" rx="40" ry="28" fill="#2c9b4f"/><circle class="pt-o" cx="-19" cy="-26" r="13" fill="#ffffff"/><circle class="pt-o" cx="19" cy="-26" r="13" fill="#ffffff"/><circle cx="-17" cy="-25" r="5" fill="#1b2440"/><circle cx="21" cy="-25" r="5" fill="#1b2440"/><path d="M-15 6 Q0 15 15 6" fill="none" stroke="#1b2440" stroke-width="3.5" stroke-linecap="round"/></g>`;
  let lastF = 0;
  const frog = {
    cls: "pt-numtile",
    make(lv) {
      const s = stepOf(lv);
      const lo = s > 0 ? 1 : 1 - 4 * s,
        hi = s > 0 ? 20 - 4 * s : 20;
      let a = rnd(lo, hi);
      if (a === lastF && hi > lo) a = a === hi ? lo : a + 1;
      lastF = a;
      const seq = [a, a + s, a + 2 * s, a + 3 * s];
      const answer = a + 4 * s,
        d = Math.sign(s);
      // wrong: one hop of 1 instead of s (the usual slip), then the answer's neighbours
      const wrong = [seq[3] + d, answer + 1, answer - 1, answer + 2, answer - 2]
        .filter(
          (v, k, all) =>
            v >= 1 && v <= 20 && v !== answer && all.indexOf(v) === k,
        )
        .slice(0, 2);
      return {
        seq,
        answer,
        opts: Kit.shuf([answer, ...wrong]),
        ask: seq.join(", ") + ". " + T.ask,
      };
    },
    name: (v) => String(v),
    tile: numTile,
    scene(it, done) {
      const X = (i) => 100 + i * 200,
        SY = 300;
      const num = (v, i) => {
        const f = frames(v),
          sc = Math.min(1, 170 / f.w);
        return `<text class="pt-t pt-big" x="${X(i)}" y="58">${v}</text><g transform="translate(${X(i) - (f.w * sc) / 2} 78) scale(${sc})">${f.svg}</g>`;
      };
      const hop = (i) =>
        `<path class="pt-hop" d="M${X(i) + 34} ${SY - 18} Q${X(i) + 100} 175 ${X(i + 1) - 34} ${SY - 18}"/>`;
      const stones = [0, 1, 2, 3]
        .map(
          (i) =>
            `<ellipse class="pt-o pt-stone" cx="${X(i)}" cy="${SY}" rx="62" ry="22"/>`,
        )
        .join("");
      const last = done
        ? `<ellipse class="pt-o pt-stone" cx="${X(4)}" cy="${SY}" rx="62" ry="22"/>${hop(3)}${num(it.answer, 4)}${FROG(X(4), SY - 30, "pt-pop")}`
        : `<ellipse class="pt-gap pt-gapt" cx="${X(4)}" cy="${SY}" rx="62" ry="22"/><circle class="pt-o pt-lab pt-q" cx="${X(4)}" cy="44" r="30"/><text class="pt-t pt-qt" x="${X(4)}" y="56">?</text>${FROG(X(3), SY - 30)}`;
      return `<svg viewBox="0 0 1000 340" role="img" aria-label="${esc(it.ask)}">
        ${stones}${[0, 1, 2].map(hop).join("")}${it.seq.map(num).join("")}${last}</svg>`;
    },
  };

  // odd one out: a row that follows a rule, and one card that breaks it. lv.kind (or one of lv.kinds per item):
  // "shape" (one colour, the shapes repeat AB or ABC, one card a new shape), "color" (one shape, the colours repeat,
  // one a new colour), "number" (a row of numbers that go up or down by lv.steps, one number wrong).
  // Only rows where exactly one card can be the odd one are kept.
  function fits(vals, i, num) {
    const rest = vals.map((v, k) => [k, num ? +v : v]).filter(([k]) => k !== i);
    if (num) {
      const [[k0, v0], [k1, v1]] = rest;
      const s = (v1 - v0) / (k1 - k0);
      return s !== 0 && rest.every(([k, v]) => v === v0 + (k - k0) * s);
    }
    return [2, 3].some((p) => {
      const seen = {};
      for (const [k, v] of rest) {
        if (seen[k % p] !== undefined && seen[k % p] !== v) return false;
        seen[k % p] = v;
      }
      return new Set(Object.values(seen)).size > 1;
    });
  }
  const odd = {
    cls: "pt-card",
    tray: "pt-cards",
    make(lv) {
      for (;;) {
        const it = odd.row(lv.kinds ? Kit.pick(lv.kinds) : lv.kind, lv);
        if (!it) continue;
        const vals = it.opts.map((o) => o.key);
        const can = vals.map((v, i) => fits(vals, i, it.num));
        // only one card can be the odd one, and it is the one put in
        if (can.filter(Boolean).length === 1 && can[it.opts.indexOf(it.answer)])
          return it;
      }
    },
    row(kind, lv) {
      if (kind === "number") {
        const s = stepOf(lv);
        const lo = s > 0 ? 1 : 1 - 4 * s,
          hi = s > 0 ? 20 - 4 * s : 20;
        const a = rnd(lo, hi);
        const vals = [0, 1, 2, 3, 4].map((k) => a + k * s);
        const j = rnd(0, 4);
        const w = Kit.shuf([1, -1, 2, -2, 3, -3])
          .map((x) => vals[j] + x)
          .find((v) => v >= 1 && v <= 20 && !vals.includes(v));
        if (w === undefined) return null; // no near number is free: another row
        const opts = vals.map((v, k) => ({
          n: k === j ? w : v,
          key: String(k === j ? w : v),
        }));
        return {
          num: true,
          opts,
          answer: opts[j],
          fixed: { n: vals[j] },
          ask: opts.map((o) => o.n).join(", "),
        };
      }
      const rule = Kit.pick(["AB", "ABC"]),
        len = rule.length === 2 ? 5 : 6;
      const S = Kit.shuf(D.shapes),
        C = Kit.shuf(D.colors);
      // the part that changes (shapes or colours) and the part that stays
      const b = (k) =>
        kind === "shape" ? { s: S[k], c: C[0] } : { s: S[0], c: C[k] };
      const B = [...rule].map((x, k) => b(k));
      const extra = b(rule.length);
      const j = rnd(0, len - 1);
      const opts = Array.from({ length: len }, (_, k) => {
        const x = k === j ? extra : B[k % rule.length];
        return { b: x, key: x.s.id + x.c.fill };
      });
      return {
        opts,
        answer: opts[j],
        fixed: { b: B[j % rule.length] },
        ask: opts.map((o) => beads.name(o.b)).join(", "),
      };
    },
    name: (o) => (o.b ? beads.name(o.b) : String(o.n)),
    tile: (o) => (o.b ? beads.tile(o.b) : numTile(o.n)),
  };

  // beds: rows of k carrots; the beds have r, r + 1, r + 2 rows (k·r carrots…), how many in the next bed?
  // A carrot when there is room for one, else an orange dot (×10 in a full bed).
  const carrot = (x, y, c) =>
    c >= 26
      ? `<path class="pt-o pt-carrot" d="M${x - c * 0.26} ${y - c * 0.16} L${x + c * 0.26} ${y - c * 0.16} L${x} ${y + c * 0.4} Z"/><path class="pt-leaf" d="M${x} ${y - c * 0.16} l${-c * 0.14} ${-c * 0.24} M${x} ${y - c * 0.16} l0 ${-c * 0.3} M${x} ${y - c * 0.16} l${c * 0.14} ${-c * 0.24}"/>`
      : `<circle class="pt-o pt-carrot" cx="${x}" cy="${y}" r="${c * 0.34}"/>`;
  // v carrots in rows of k, from the bottom up, in a box w × h whose bottom middle is (x, y); cell = the size of one
  const patch = (v, k, x, y, cell) => {
    let s = "";
    for (let i = 0; i < v; i++)
      s += carrot(
        x + ((i % k) - (k - 1) / 2) * cell,
        y - (Math.floor(i / k) + 0.5) * cell,
        cell,
      );
    return s;
  };
  let lastR = 0;
  const beds = {
    cls: "tall",
    wide: true,
    make(lv) {
      const k = lv.ks ? Kit.pick(lv.ks) : lv.k;
      let r = rnd(1, 7);
      if (r === lastR) r = r === 7 ? 1 : r + 1;
      lastR = r;
      const seq = [r * k, (r + 1) * k, (r + 2) * k];
      const answer = (r + 3) * k;
      // wrong: one more carrot instead of one more row, and one row too many
      const opts = Kit.shuf([answer, seq[2] + 1, answer + k]);
      return {
        seq,
        answer,
        opts,
        k,
        rows: r + 3,
        ask: seq.join(", ") + ". " + T.ask,
      };
    },
    name: (v) => String(v),
    tile(v, it) {
      const rows = Math.ceil(Math.max(...it.opts) / it.k),
        c = 24;
      return `<svg class="pt-tower" viewBox="${(-it.k * c) / 2 - 4} ${-rows * c - 4} ${it.k * c + 8} ${rows * c + 8}" aria-hidden="true">${patch(v, it.k, 0, 0, c)}</svg><span class="pt-num">${v}</span>`;
    },
    scene(it, done) {
      const X = (i) => 125 + i * 250,
        W = 210,
        TOP = 20,
        BOT = 290;
      const cell = Math.min((W - 20) / it.k, (BOT - TOP - 20) / it.rows, 44);
      const bed = (i, c) =>
        `<rect class="${c}" x="${X(i) - W / 2}" y="${TOP}" width="${W}" height="${BOT - TOP}" rx="16"/>`;
      const label = (i, t, c) =>
        `<circle class="pt-o pt-lab${c ? " " + c : ""}" cx="${X(i)}" cy="${BOT + 40}" r="26"/><text class="pt-t" x="${X(i)}" y="${BOT + 51}">${t}</text>`;
      const last = done
        ? `${bed(3, "pt-o pt-bed")}<g class="pt-pop">${patch(it.answer, it.k, X(3), BOT - 10, cell)}</g>${label(3, it.answer, "pt-okc")}`
        : `${bed(3, "pt-gap pt-gapt")}${label(3, "?", "pt-q")}`;
      return `<svg viewBox="0 0 1000 380" role="img" aria-label="${esc(it.ask)}">
        ${it.seq.map((v, i) => bed(i, "pt-o pt-bed") + patch(v, it.k, X(i), BOT - 10, cell) + label(i, v)).join("")}${last}</svg>`;
    },
  };

  // tree: rows of leaves from the bottom up, each row k times the one below (a, a·k, a·k²), each leaf joined to the k
  // above it; how many leaves in the next row? A row of more than 32 leaves is a green crown with its number.
  const TREE_MAX = 32;
  let lastT = "";
  const tree = {
    cls: "pt-numtile",
    wide: true,
    make(lv) {
      const k = lv.ks ? Kit.pick(lv.ks) : lv.k;
      let a = rnd(1, k === 2 ? 3 : 2);
      if (k + "/" + a === lastT) a = a === 1 ? 2 : 1;
      lastT = k + "/" + a;
      const seq = [a, a * k, a * k * k];
      const answer = a * k * k * k;
      // wrong: adding instead of multiplying (1, 2, 4 → 6), and one row of the last too many
      const opts = Kit.shuf([answer, 2 * seq[2] - seq[1], answer + seq[2]]);
      return { seq, answer, opts, k, ask: seq.join(", ") + ". " + T.ask };
    },
    name: (v) => String(v),
    tile: (v) => `<span class="pt-num">${v}</span>`,
    scene(it, done) {
      const L = 140,
        R = 980,
        Y = [370, 280, 190, 95];
      const vals = [...it.seq, it.answer];
      const xs = (v) =>
        Array.from({ length: v }, (_, j) => L + ((j + 0.5) * (R - L)) / v);
      const rad = (v) => Math.min(22, ((R - L) / v) * 0.38);
      const crown = (i, v, c) =>
        `<rect class="pt-o pt-crown${c ? " " + c : ""}" x="${L}" y="${Y[i] - 32}" width="${R - L}" height="64" rx="32"/><text class="pt-t" x="${(L + R) / 2}" y="${Y[i] + 11}">${v}</text>`;
      const row = (i, c) => {
        const v = vals[i];
        if (v > TREE_MAX) return crown(i, v, c);
        const r = rad(v);
        return `<g${c ? ` class="${c}"` : ""}>${xs(v)
          .map(
            (x) =>
              `<circle class="pt-o pt-leafc" cx="${x}" cy="${Y[i]}" r="${r}"/>`,
          )
          .join("")}</g>`;
      };
      // the branches from row i up to row i + 1 (to the crown's bottom when it is one)
      const branches = (i) => {
        const up = vals[i + 1],
          px = vals[i] > TREE_MAX ? [] : xs(vals[i]);
        if (up > TREE_MAX)
          return px
            .map(
              (x) =>
                `<path class="pt-branch" d="M${x} ${Y[i]} L${x} ${Y[i + 1] + 32}"/>`,
            )
            .join("");
        const cx = xs(up);
        return cx
          .map(
            (x, j) =>
              `<path class="pt-branch" d="M${px[Math.floor(j / it.k)]} ${Y[i]} L${x} ${Y[i + 1]}"/>`,
          )
          .join("");
      };
      const label = (i, t, c) =>
        `<circle class="pt-o pt-lab${c ? " " + c : ""}" cx="62" cy="${Y[i]}" r="30"/><text class="pt-t${t === "?" ? " pt-qt" : ""}" x="62" y="${Y[i] + 11}">${t}</text>`;
      const top = done
        ? `${branches(2)}${row(3, "pt-pop")}${label(3, it.answer, "pt-okc")}`
        : `<rect class="pt-gap pt-gapt" x="${L}" y="${Y[3] - 36}" width="${R - L}" height="72" rx="36"/>${label(3, "?", "pt-q")}`;
      const trunk = vals[0] > TREE_MAX ? [] : xs(vals[0]);
      return `<svg viewBox="0 0 1000 420" role="img" aria-label="${esc(it.ask)}">
        <rect class="pt-o pt-ground" x="${L - 20}" y="404" width="${R - L + 40}" height="12" rx="6"/>
        ${trunk.map((x) => `<path class="pt-branch pt-trunk" d="M${x} 404 L${x} ${Y[0]}"/>`).join("")}
        ${branches(0)}${branches(1)}${top}${[0, 1, 2].map((i) => row(i) + label(i, vals[i])).join("")}</svg>`;
    },
  };

  const GAME = { beads, towers, frog, odd, beds, tree }[view];
  const LV = G.levels.map((l) => (typeof l === "string" ? { t: l, p: l } : l));

  /* ================= the round ================= */
  let level = Math.min(+store.get(KEY, 0) || 0, LV.length - 1);
  let n = 0,
    score = 0,
    item = null;
  app.innerHTML = `<section class="card pt-game">
    <div class="pt-top">
      <div class="pt-name"><div class="toplinks"><a class="back" href="${HOME}">${T.home}</a><a class="back" href="index.html">${esc(D.group)}</a></div>
        <h1 class="les-title">${esc(G.title)}</h1><span class="pt-lv" id="lv"></span></div>
      <div class="pt-tools">
        <div class="pt-dots" id="dots" role="img"></div>
        <button type="button" class="pt-btn" id="how" aria-label="${esc(T.howto)}" hidden>${HANDI}</button>
      </div>
    </div>
    <div class="pt-stage" id="stage"></div>
  </section>`;
  document.title = `${G.title} · ${D.group}`;
  const stage = document.getElementById("stage");
  const dots = document.getElementById("dots");
  const how = document.getElementById("how");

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
    how.hidden = dots.hidden = true;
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
    document.getElementById("go").onclick = start;
  }
  function start() {
    n = score = 0;
    how.hidden = dots.hidden = false;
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
    // GAME.scene: the picture with its gap (none in Зайве: the tiles are the row); GAME.cls / tray: classes of the tiles and the tray
    stage.innerHTML = `<span class="pt-ask">${esc(G.ask || T.ask)}</span>
      ${GAME.scene ? `<div class="pt-scene${GAME.wide ? " pt-wide" : ""}" id="scene">${GAME.scene(item, false)}</div>` : ""}
      <div class="pt-tray${GAME.tray ? " " + GAME.tray : ""}">${item.opts
        .map(
          (o, k) =>
            `<button type="button" class="pt-choice${GAME.cls ? " " + GAME.cls : ""}" data-k="${k}" aria-label="${esc(GAME.name(o))}">${GAME.tile(o, item)}</button>`,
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
    };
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
            return;
          }
          busy = true;
          tiles.forEach((x) => (x.disabled = true));
          b.classList.add("ok");
          if (GAME.scene) {
            stage.classList.add("pt-done");
            document.getElementById("scene").innerHTML = GAME.scene(item, true);
          } else {
            // Зайве: the odd card turns into the one that fits
            b.innerHTML = GAME.tile(item.fixed, item);
            b.classList.add("pt-fixed");
          }
          if (!miss && !helped) score++;
          tally(n + 1);
          const mine = item;
          await wait(1200);
          if (item !== mine) return; // the page moved on meanwhile
          n++;
          ask();
        }),
    );
  }
  function end() {
    tally(G.n);
    item = null;
    how.hidden = true;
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
  }
  begin();
})();
