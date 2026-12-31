// Reward games for the revisions: short arcade games on a <canvas>, no library, offline.
// A page loads arcade.css and, before its engine, this file. The Quest engine (shared/quest.js) opens a game after every N questions
// when its data has `games`; the questions are never inside a game.
//
// Arcade.list                       → [{ k, ic, t, how }]
// Arcade.play(host, k, { secs, onEnd, back })
//   draws game k in host and plays it for secs seconds (the clock stands still on ⏸, in the 3-2-1, when the game waits for a tap and when the page is hidden);
//   nobody loses the game: a miss costs 5 points (never below 0). onEnd() is called once, by the button (text: back) to the revision. Returns { stop }.
//
// A game: add({ k, ic, t, how, make(api) }), make returns { step(dt), draw(g) } and, when it needs them:
//   move(x, y) the finger is here · swipe(dir) every 26 px of a stroke, "left" … "down" · down(x, y) a touch begins (true: used up, no swipe or up follows)
//   up(moved) the finger is lifted (moved: it was a swipe) · key(dir) an arrow key (without it: swipe).
//   idle() true: the game waits for the child, the clock stands still.
//   The board is always W × H; api: W, H, col("--ke") (a theme colour), pts(n), miss(x, y) (−5 points and the sound of a miss), beep(name, step) (step: higher and higher), held (the arrow keys held down),
//   speed (0 slow · 1 normal · 2 fast, for a game with speeds: true), pic(g, name, x, y, w, h) (a picture of art: […], false when it is not there),
//   burst(x, y, colour), float(x, y, text), confetti().
// The pictures: shared/arcade/<name>.webp, made by .claude/scripts/arcade/cut.py; the places and the animals of the Runner by places.py next to it.
(function () {
  const W = 640,
    H = 480,
    STEP = 1 / 120; // the games move in equal small steps, so a slow tablet plays the same game
  const list = [];
  const add = (g) => list.push(g);
  const rnd = (n) => Math.floor(Math.random() * n);
  const MISS = 5; // points a miss costs, in every game
  const SPEEDS = ["🐢 Slow", "🙂 Normal", "🐇 Fast"];

  /* ---------- pictures ---------- */
  const me = document.currentScript,
    ART = me ? new URL(me.dataset.art || "arcade/", me.src).href : "arcade/";
  const pics = {};
  // done() is called when every picture is there (or can't come)
  function loadArt(names, done) {
    let n = names.length;
    const one = () => --n === 0 && done();
    if (!n) return done();
    for (const k of names) {
      if (pics[k] && pics[k].ok) {
        one();
        continue;
      }
      const im = (pics[k] = new Image());
      im.onload = () => {
        im.ok = true;
        one();
      };
      im.onerror = one;
      im.src = `${ART}${k}.webp`;
    }
  }
  function pic(g, k, x, y, w, h) {
    const im = pics[k];
    if (!im || !im.ok) return false;
    g.drawImage(im, x, y, w, h);
    return true;
  }

  /* ---------- sound: short beeps, no files ---------- */
  // every sound: notes [from Hz, to Hz, length, start]
  const TONES = {
    hit: [[300, 380, 0.07, 0]],
    brick: [[520, 880, 0.09, 0]],
    eat: [[600, 1000, 0.1, 0]],
    bonus: [
      [660, 660, 0.12, 0],
      [880, 880, 0.12, 0.08],
      [1320, 1320, 0.22, 0.16],
    ],
    miss: [[300, 150, 0.3, 0]],
    count: [[440, 440, 0.12, 0]],
    go: [[880, 880, 0.25, 0]],
    end: [
      [523, 523, 0.18, 0],
      [659, 659, 0.18, 0.14],
      [784, 784, 0.18, 0.28],
      [1047, 1047, 0.5, 0.42],
    ],
  };
  // the quiet music: one bar of a slow tune after another (Hz, 0 = a rest)
  const TUNE = [
    262, 330, 392, 330, 440, 392, 330, 0, 294, 349, 440, 349, 392, 330, 294, 0,
    262, 330, 392, 523, 440, 392, 330, 0, 349, 330, 294, 330, 262, 0, 196, 0,
  ];
  const BEAT = 0.34;
  let actx = null;
  const read = (k) => {
    try {
      return localStorage.getItem("arcade-" + k);
    } catch (e) {
      return null;
    }
  };
  const save = (k, v) => {
    try {
      localStorage.setItem("arcade-" + k, v);
    } catch (e) {}
  };
  let sound = read("sound") !== "0",
    music = read("music") !== "0";
  function wake() {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    return actx;
  }
  function note(from, to, d, t, vol, type) {
    const o = actx.createOscillator(),
      v = actx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + d);
    v.gain.setValueAtTime(0.001, t);
    v.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    v.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(v).connect(actx.destination);
    o.start(t);
    o.stop(t + d);
  }
  function beep(name, step = 0) {
    if (!sound) return;
    try {
      wake();
      const up = Math.pow(2, Math.min(step, 12) / 12);
      for (const [f, to, d, at] of TONES[name])
        note(f * up, to * up, d, actx.currentTime + at, 0.13, "triangle");
    } catch (e) {}
  }
  // called on every frame: puts the notes of the next moment in the queue, so the music stops with the game
  let beat = 0,
    due = 0;
  function sing() {
    if (!music) return;
    try {
      const now = wake().currentTime;
      if (due < now) due = now + 0.05;
      for (; due < now + 0.2; due += BEAT, beat++) {
        const f = TUNE[beat % TUNE.length];
        if (f) note(f, f, BEAT * 1.6, due, 0.025, "sine");
      }
    } catch (e) {}
  }

  const KEYS = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
  };

  function play(host, k, opt) {
    const G = list.find((g) => g.k === k) || list[0];
    let left = opt.secs || 120,
      points = 0,
      state = "ready", // ready · run · pause · over
      raf = 0,
      last = 0,
      debt = 0,
      shown = "",
      gone = false,
      ready = false, // the pictures are there
      count = 0, // 3-2-1 before the game starts or goes on
      speed = G.speeds ? Math.min(+read("speed") || 0, 2) : 0;
    // with speeds: every speed has its own record
    const bestKey = () => "best-" + G.k + (G.speeds ? "-" + speed : "");
    const best = () => +read(bestKey()) || 0;
    host.innerHTML = `<div class="arcade">
    <div class="arc-bar"><span class="arc-n">⏱ <b id="arcTime"></b></span><span class="arc-n">⭐ <b id="arcPts">0</b></span><span class="arc-n arc-best">🏆 <b id="arcBest">${best()}</b></span><button type="button" class="abtn sm" id="arcPause" aria-label="Pause">⏸</button><button type="button" class="abtn sm" id="arcSound" aria-label="Sound" aria-pressed="${sound}">${sound ? "🔊" : "🔇"}</button><button type="button" class="abtn sm" id="arcMusic" aria-label="Music" aria-pressed="${music}">🎵</button></div>
    <div class="arc-board"><canvas id="arcCanvas" aria-label="${G.t}"></canvas><div class="arc-cover" id="arcCover"></div></div>
    <div class="row arc-end"><button type="button" class="btn ghost" id="arcBack">${opt.back || "Back to the questions"}</button></div>
  </div>`;
    const el = (id) => document.getElementById(id);
    const cv = el("arcCanvas"),
      cover = el("arcCover"),
      g = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr;
    cv.height = H * dpr;
    g.scale(dpr, dpr);

    // the theme's colours (light or dark), read once
    const css = getComputedStyle(document.documentElement),
      cols = {};
    const col = (n) =>
      cols[n] || (cols[n] = css.getPropertyValue(n).trim() || "#888");
    const held = new Set();

    /* ---------- pieces, flying points, confetti ---------- */
    let bits = [],
      words = [];
    function bit(x, y, c, v, life) {
      if (bits.length > 220) return;
      const a = Math.random() * 7,
        q = v * (0.4 + Math.random() * 0.6);
      bits.push({
        x,
        y,
        vx: Math.cos(a) * q,
        vy: Math.sin(a) * q - v * 0.4,
        c,
        s: 4 + Math.random() * 6,
        a,
        va: (Math.random() - 0.5) * 14,
        t: life,
        life,
      });
    }
    function burst(x, y, c, n = 10) {
      for (let i = 0; i < n; i++) bit(x, y, c, 190, 0.7);
    }
    function confetti() {
      const cs = ["--heat", "--hl", "--green", "--cool", "--ke"];
      for (let i = 0; i < 90; i++)
        bit(W * Math.random(), H * 0.3 * Math.random(), cs[i % 5], 260, 2);
    }
    const float = (x, y, t) => words.push({ x, y, t, life: 0.9 });
    function stepFx(dt) {
      for (const b of bits) {
        b.life -= dt;
        b.vy += 420 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.a += b.va * dt;
      }
      for (const w of words) {
        w.life -= dt;
        w.y -= 45 * dt;
      }
      bits = bits.filter((b) => b.life > 0);
      words = words.filter((w) => w.life > 0);
    }
    function drawFx() {
      for (const b of bits) {
        g.save();
        g.globalAlpha = Math.min(1, (b.life / b.t) * 2);
        g.translate(b.x, b.y);
        g.rotate(b.a);
        g.fillStyle = col(b.c);
        g.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * 0.66);
        g.restore();
      }
      for (const w of words) {
        g.globalAlpha = Math.min(1, w.life * 2.5);
        label(g, w.t, w.x, w.y, 24, col);
      }
      g.globalAlpha = 1;
    }

    function pts(n) {
      points = Math.max(0, points + n);
      el("arcPts").textContent = points;
    }
    const make = () =>
      G.make({
        W,
        H,
        col,
        beep,
        held,
        speed,
        pic,
        burst,
        float,
        confetti,
        pts,
        miss(x, y) {
          pts(-MISS);
          float(x, y, "−" + MISS);
          beep("miss");
        },
      });
    let game = make();

    function clock() {
      const s = Math.max(0, Math.ceil(left)),
        t = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      if (t !== shown) el("arcTime").textContent = shown = t;
    }
    function draw() {
      g.fillStyle = col("--sky");
      g.fillRect(0, 0, W, H);
      game.draw(g);
      drawFx();
      if (count > 0) label(g, Math.ceil(count / 0.7), W / 2, H / 2, 130, col);
    }
    // the card over the board: words, more (HTML) and one button
    function say(big, small, more, button, go) {
      cover.hidden = false;
      cover.innerHTML = `<b>${big}</b><span>${small}</span>${more}<button type="button" class="btn arc-go" id="arcGo">${button}</button>`;
      el("arcGo").onclick = go;
    }
    function hello() {
      say(
        `${G.ic} ${G.t}`,
        G.how,
        G.speeds
          ? `<div class="seg" role="group" aria-label="How fast">${SPEEDS.map((t, i) => `<button type="button" id="arcV${i}" aria-pressed="${i === speed}">${t}</button>`).join("")}</div>`
          : "",
        ready ? "▶ Play" : "⏳",
        run,
      );
      el("arcGo").disabled = !ready;
      if (G.speeds)
        SPEEDS.forEach((_, i) => {
          el("arcV" + i).onclick = () => {
            speed = i;
            save("speed", i);
            el("arcBest").textContent = best();
            game = make();
            draw();
            hello();
          };
        });
    }
    function run() {
      if (gone || !ready || (state !== "ready" && state !== "pause")) return;
      state = "run";
      cover.hidden = true;
      last = 0;
      debt = 0;
      count = 2.1;
      beep("count");
      raf = requestAnimationFrame(frame);
    }
    function pause() {
      if (state !== "run") return;
      state = "pause";
      held.clear();
      cancelAnimationFrame(raf);
      say("⏸", "", "", "▶ Go on", run);
    }
    function over() {
      state = "over";
      cancelAnimationFrame(raf);
      beep("end");
      el("arcBack").style.visibility = "hidden"; // the card has the same button
      const record = points > best();
      if (record) save(bestKey(), points);
      say(
        record ? "🏆 New record!" : "⏰ Time is up!",
        `⭐ ${points} points`,
        `<div class="arc-boys"><img src="${ART}alex.webp" alt="" /><img src="${ART}lucas.webp" alt="" /></div>`,
        opt.back || "Back to the questions",
        back,
      );
    }
    function frame(t) {
      if (state !== "run") return;
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0; // a long stop never makes a jump
      last = t;
      if (count > 0) {
        const n = Math.ceil(count / 0.7);
        count -= dt;
        if (count <= 0) beep("go");
        else if (Math.ceil(count / 0.7) < n) beep("count");
      } else {
        if (!(game.idle && game.idle())) left -= dt;
        for (debt += dt; debt >= STEP; debt -= STEP) game.step(STEP);
      }
      stepFx(dt);
      sing();
      draw();
      clock();
      if (left <= 0) return over();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (gone) return;
      gone = true;
      state = "over";
      cancelAnimationFrame(raf);
      removeEventListener("keydown", key);
      removeEventListener("keyup", keyUp);
      document.removeEventListener("visibilitychange", hide);
    }
    function back() {
      if (gone) return;
      if (points > best()) save(bestKey(), points); // also when the child leaves before the time is up
      stop();
      if (opt.onEnd) opt.onEnd();
    }

    /* ---------- finger, mouse, keys ---------- */
    let from = null, // where the swipe began
      moved = false;
    const at = (e) => {
      const r = cv.getBoundingClientRect();
      return [
        ((e.clientX - r.left) / r.width) * W,
        ((e.clientY - r.top) / r.height) * H,
      ];
    };
    // the browser makes no scroll of a quick swipe: it would use up the next tap on a button
    cv.ontouchstart = (e) => e.preventDefault();
    cv.onpointerdown = (e) => {
      if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
      from = at(e);
      moved = false;
      if (game.move) game.move(...from);
      if (state === "run" && count <= 0 && game.down && game.down(...from))
        from = null;
    };
    cv.onpointermove = (e) => {
      const [x, y] = at(e);
      if (game.move) game.move(x, y);
      if (!from || !game.swipe || count > 0) return;
      const dx = x - from[0],
        dy = y - from[1];
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return;
      moved = true;
      from = [x, y]; // one long stroke can turn several times
      game.swipe(
        Math.abs(dx) > Math.abs(dy)
          ? dx > 0
            ? "right"
            : "left"
          : dy > 0
            ? "down"
            : "up",
      );
    };
    cv.onpointerup = () => {
      if (from && state === "run" && count <= 0 && game.up) game.up(moved);
      from = null;
    };
    cv.onpointercancel = () => (from = null);
    function key(e) {
      const d = KEYS[e.key];
      if (!d || state !== "run") return;
      e.preventDefault();
      held.add(d);
      const press = game.key || game.swipe;
      if (press && count <= 0 && (!e.repeat || game.repeat)) press(d);
    }
    const keyUp = (e) => held.delete(KEYS[e.key]);
    const hide = () => document.hidden && pause();
    addEventListener("keydown", key);
    addEventListener("keyup", keyUp);
    document.addEventListener("visibilitychange", hide);

    el("arcPause").onclick = () => (state === "pause" ? run() : pause());
    el("arcSound").onclick = () => {
      sound = !sound;
      save("sound", sound ? "1" : "0");
      el("arcSound").textContent = sound ? "🔊" : "🔇";
      el("arcSound").setAttribute("aria-pressed", sound);
    };
    el("arcMusic").onclick = () => {
      music = !music;
      save("music", music ? "1" : "0");
      el("arcMusic").setAttribute("aria-pressed", music);
    };
    el("arcBack").onclick = back;
    clock();
    draw();
    hello();
    loadArt([...(G.art || []), "alex", "lucas"], () => {
      ready = true;
      if (gone || state !== "ready") return;
      draw();
      hello();
    });
    return { stop };
  }

  const disc = (g, x, y, r) => {
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  const emoji = (g, e, x, y, size) => {
    g.font = `${size}px sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(e, x, y);
  };

  // words on the board: light letters with a dark edge, easy to read on every background
  function label(g, t, x, y, size, col) {
    g.font = `${size}px "Lilita One", sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineJoin = "round";
    g.lineWidth = Math.max(5, size / 9);
    g.strokeStyle = col("--deep");
    g.strokeText(t, x, y);
    g.fillStyle = col("--snow");
    g.fillText(t, x, y);
  }

  // a level is done: Alex and Lucas jump (t: the seconds that are left)
  function boys(g, pic, t, text, col) {
    const y = H - 250 - Math.abs(Math.sin(t * 6)) * 45;
    pic(g, "alex", 40, y, 134, 220);
    pic(g, "lucas", W - 178, y, 137, 220);
    label(g, text, W / 2, H / 2 - 30, 64, col);
  }

  /* ==================== Brick breaker ==================== */
  add({
    k: "bricks",
    ic: "🧱",
    t: "Brick breaker",
    how: "Move your finger to move the board.",
    speeds: true,
    // prettier-ignore
    art: ["bricks-bg", "brick-1", "brick-2", "brick-3", "brick-4", "brick-5", "paddle", "ball", "fire", "gift-wide", "gift-balls", "gift-fire"],
    make({
      col,
      pts,
      miss,
      beep,
      held,
      speed: sp,
      pic,
      burst,
      float,
      confetti,
    }) {
      // v: the ball's speed, up: more with every level, R: the ball, half: half of the board, one gift in every `gift` bricks
      const C = [
        { v: 190, up: 0, R: 14, half: 92, cols: 6, rows: 4, gift: 3 },
        { v: 280, up: 10, R: 12, half: 76, cols: 7, rows: 4, gift: 4 },
        { v: 380, up: 20, R: 10, half: 60, cols: 8, rows: 5, gift: 5 },
      ][sp];
      const { R, cols: COLS } = C,
        BW = W / COLS,
        BH = BW * 0.37,
        TOP = 30,
        PY = H - 62, // the top of the board
        PH = 28;
      const HUES = ["--heat", "--ke", "--hl", "--green", "--cool"];
      const GIFTS = ["gift-wide", "gift-balls", "gift-fire"]; // a wide board, two more balls, a ball that goes through bricks
      let px = W / 2,
        wide = 0,
        fire = 0,
        level = 0,
        bricks = [],
        balls = [],
        gifts = [],
        combo = 0, // bricks since the last touch of the board: the sound goes up
        bump = 0, // the board moves down a little when the ball hits it
        fresh = 0, // new bricks slide in from above
        party = 0; // the level is done: Alex and Lucas jump
      const half = () => C.half * (wide > 0 ? 1.45 : 1);
      const place = (x) => (px = Math.max(half(), Math.min(W - half(), x)));
      const speed = () => Math.min(C.v + level * C.up, C.v * 1.25);
      // a ball lies on the board until a tap; the first one of the game goes by itself
      const serve = (wait) =>
        balls.push({ x: px, y: PY - R, a: rnd(2) - 0.5, wait, trail: [] });
      const waits = () => balls.every((b) => b.wait === Infinity);
      function build() {
        bricks = [];
        fresh = 0.6;
        for (let r = 0; r < C.rows; r++)
          for (let c = 0; c < COLS; c++)
            // every level has its own pattern: full, chessboard, columns, pyramid
            if (
              [true, (r + c) % 2 === 0, c % 3 !== 2, c >= r && c < COLS - r][
                level % 4
              ]
            )
              bricks.push({ x: c * BW, y: TOP + r * BH, h: r });
      }
      build();
      serve(0.4);
      function broke(b) {
        const x = b.x + BW / 2,
          y = b.y + BH / 2;
        pts(10);
        beep("brick", combo++);
        burst(x, y, HUES[b.h]);
        float(x, y, "+10");
        if (rnd(C.gift) === 0) gifts.push({ x, y, e: GIFTS[rnd(3)] });
      }
      function gift(f) {
        beep("bonus");
        pts(5);
        float(f.x, PY - 30, "+5");
        if (f.e === "gift-wide") wide = 14;
        else if (f.e === "gift-fire") fire = 8;
        else if (balls.length < 5) {
          const b = balls.find((b) => b.wait <= 0) || { x: px, y: PY - R };
          for (const a of [-0.6, 0.6])
            balls.push({ x: b.x, y: b.y, a, wait: 0, trail: [] });
        }
        place(px);
      }
      // the ball leaves at angle a from straight up
      const launch = (b) => {
        b.vx = Math.sin(b.a) * speed();
        b.vy = -Math.cos(b.a) * speed();
        b.a = null;
      };
      function bounce(b) {
        // the place of the hit gives the new angle, never flat
        b.a = Math.max(-1, Math.min(1, (b.x - px) / half()));
        if (sp < 2 && bricks.length && bricks.length <= 3) {
          // the last bricks are hard to hit: the ball goes to the nearest one
          const to = (k) => Math.abs(k.x + BW / 2 - b.x),
            k = bricks.reduce((p, q) => (to(q) < to(p) ? q : p)),
            a = Math.atan2(k.x + BW / 2 - b.x, b.y - k.y - BH / 2);
          b.a = Math.max(-1, Math.min(1, a));
        }
        b.y = PY - R;
        launch(b);
        combo = 0;
        bump = 0.12;
        beep("hit");
      }
      function ballStep(b, dt) {
        if (b.wait > 0) {
          b.wait -= dt;
          b.x = px;
          b.y = PY - R;
          return true;
        }
        if (b.a !== null) launch(b);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.trail.push(b.x, b.y);
        if (b.trail.length > 80) b.trail.splice(0, 2);
        if (b.x < R) ((b.x = R), (b.vx = Math.abs(b.vx)));
        if (b.x > W - R) ((b.x = W - R), (b.vx = -Math.abs(b.vx)));
        if (b.y < R) ((b.y = R), (b.vy = Math.abs(b.vy)));
        if (
          b.vy > 0 &&
          b.y > PY - R &&
          b.y < PY + PH / 2 &&
          Math.abs(b.x - px) < half() + R
        )
          bounce(b);
        const i = bricks.findIndex(
          (k) =>
            b.x > k.x - R &&
            b.x < k.x + BW + R &&
            b.y > k.y - R &&
            b.y < k.y + BH + R,
        );
        if (i >= 0) {
          const [k] = bricks.splice(i, 1);
          if (fire <= 0) {
            // it bounces off the side it is nearest to
            const dx = Math.min(b.x - k.x + R, k.x + BW + R - b.x),
              dy = Math.min(b.y - k.y + R, k.y + BH + R - b.y);
            if (dx < dy) b.vx = Math.abs(b.vx) * (b.x < k.x + BW / 2 ? -1 : 1);
            else b.vy = Math.abs(b.vy) * (b.y < k.y + BH / 2 ? -1 : 1);
          }
          broke(k);
        }
        return b.y < H + R;
      }
      function done() {
        party = 2;
        pts(50);
        beep("end");
        confetti();
        float(W / 2, H / 2 + 40, "+50");
        balls = [];
        gifts = [];
        wide = fire = 0;
      }
      function throwBall() {
        for (const b of balls) if (b.wait === Infinity) b.wait = 0;
      }
      function drawBoard(g) {
        const x = px - half(),
          y = PY + (bump > 0 ? 3 : 0),
          w = half() * 2,
          im = pics.paddle;
        if (!im || !im.ok) {
          g.fillStyle = col("--cool");
          return g.fillRect(x, y, w, PH);
        }
        // the round ends keep their shape, only the middle gets wider
        const e = im.width * 0.127,
          s = (e * PH) / im.height;
        g.drawImage(im, 0, 0, e, im.height, x, y, s, PH);
        // prettier-ignore
        g.drawImage(im, e, 0, im.width - 2 * e, im.height, x + s, y, w - 2 * s, PH);
        g.drawImage(im, im.width - e, 0, e, im.height, x + w - s, y, s, PH);
      }
      function drawBall(g, b) {
        const hot = fire > 0;
        g.fillStyle = col(hot ? "--ke" : "--snow");
        for (let i = 0; i < b.trail.length; i += 10) {
          g.globalAlpha = (i / b.trail.length) * 0.3;
          disc(g, b.trail[i], b.trail[i + 1], R * (0.4 + i / 160));
        }
        g.globalAlpha = 1;
        if (hot && b.a === null) {
          // the flame is behind the ball
          const k = R / 29;
          g.save();
          g.translate(b.x, b.y);
          g.rotate(Math.atan2(-b.vx, b.vy));
          const ok = pic(g, "fire", -38.5 * k, -66 * k, 77 * k, 100 * k);
          g.restore();
          if (ok) return;
        }
        if (!pic(g, "ball", b.x - R, b.y - R, R * 2, R * 2))
          disc(g, b.x, b.y, R);
      }
      return {
        move: (x) => place(x),
        down: throwBall,
        key: (d) => d === "up" && throwBall(),
        idle: () => party > 0 || waits(),
        step(dt) {
          bump -= dt;
          fresh -= dt;
          if (party > 0) {
            party -= dt;
            if (party <= 0) {
              level++;
              build();
              serve(Infinity);
            }
            return;
          }
          if (held.has("left")) place(px - 480 * dt);
          if (held.has("right")) place(px + 480 * dt);
          if (!waits()) {
            wide -= dt;
            fire -= dt;
          }
          balls = balls.filter((b) => ballStep(b, dt));
          gifts = gifts.filter((f) => {
            f.y += (90 + sp * 20) * dt;
            if (f.y > PY - 20 && f.y < H && Math.abs(f.x - px) < half() + 20) {
              gift(f);
              return false;
            }
            return f.y < H + 24;
          });
          if (!bricks.length) return done();
          if (!balls.length) {
            miss(px, PY - 40);
            serve(Infinity);
          }
        },
        draw(g) {
          pic(g, "bricks-bg", 0, 0, W, H);
          const up = fresh > 0 ? -260 * (fresh / 0.6) ** 2 : 0;
          for (const b of bricks)
            if (
              !pic(
                g,
                "brick-" + (b.h + 1),
                b.x + 1.5,
                b.y + 1.5 + up,
                BW - 3,
                BH - 3,
              )
            ) {
              g.fillStyle = col(HUES[b.h]);
              g.fillRect(b.x + 2, b.y + 2 + up, BW - 4, BH - 4);
            }
          drawBoard(g);
          for (const b of balls) drawBall(g, b);
          for (const f of gifts) pic(g, f.e, f.x - 22, f.y - 22, 44, 44);
          if (party > 0) {
            boys(g, pic, party, `Level ${level + 2}!`, col);
          } else if (balls.length && waits())
            label(g, "👆 Tap!", W / 2, H / 2 + 50, 44, col);
        },
      };
    },
  });

  /* ==================== Snake ==================== */
  add({
    k: "snake",
    ic: "🐍",
    t: "Snake",
    how: "Swipe to turn. Eat the fruit!",
    speeds: true,
    // prettier-ignore
    art: ["snake-bg", "snake-head", "snake-eat", "snake-body", "snake-tail", "food-1", "food-2", "food-3", "food-4", "food-5", "food-star"],
    make({ col, pts, miss, beep, speed: sp, pic, burst, float, confetti }) {
      // S: a square, wait: seconds for one square, min: the shortest, less: shorter with every fruit
      const C = [
        { S: 160 / 3, wait: 0.42, min: 0.42, less: 0 },
        { S: 40, wait: 0.27, min: 0.19, less: 0.002 },
        { S: 40, wait: 0.19, min: 0.12, less: 0.003 },
      ][sp];
      const S = C.S,
        NX = Math.round(W / S),
        NY = Math.round(H / S);
      const HUES = ["--heat", "--heat", "--hl", "--comp", "--green"]; // the pieces of an eaten fruit
      const DIR = {
        left: [-1, 0],
        right: [1, 0],
        up: [0, -1],
        down: [0, 1],
      };
      let body = [
          [4, 5],
          [3, 5],
          [2, 5],
        ],
        old = body, // where every part was one step ago: the snake glides from there
        dir = DIR.right,
        turns = [], // two quick swipes are both kept
        wait = 0,
        eaten = 0,
        time = 0,
        food;
      const pace = () => Math.max(C.min, C.wait - eaten * C.less);
      const on = (x, y) => body.some((p) => p[0] === x && p[1] === y);
      const mid = (n) => n * S + S / 2;
      function grow() {
        let x, y;
        do {
          x = rnd(NX);
          y = rnd(NY);
        } while (on(x, y));
        const star = eaten % 5 === 4;
        food = { x, y, n: rnd(5), star };
      }
      grow();
      // the places of part i now: one, or two while it goes through a wall (out here, in there)
      function places(i) {
        const [x, y] = body[i],
          [a, b] = old[i] || body[i],
          k = Math.min(1, wait / pace());
        let dx = x - a,
          dy = y - b;
        if (Math.abs(dx) < 2 && Math.abs(dy) < 2)
          return [[mid(a + dx * k), mid(b + dy * k)]];
        dx = Math.abs(dx) > 1 ? -Math.sign(dx) : 0;
        dy = Math.abs(dy) > 1 ? -Math.sign(dy) : 0;
        return [
          [mid(a + dx * k), mid(b + dy * k)],
          [mid(x - dx * (1 - k)), mid(y - dy * (1 - k))],
        ];
      }
      // a picture turned to the angle a, its middle at x, y
      function turned(g, name, x, y, a, w, h) {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        const ok = pic(g, name, -w / 2, -h / 2, w, h);
        g.restore();
        return ok;
      }
      function part(g, x, y) {
        const r = S * 0.4;
        if (pic(g, "snake-body", x - r, y - r, r * 2, r * 2)) return;
        g.fillStyle = col("--cool");
        disc(g, x, y, r);
      }
      const close = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < S * 1.5;
      function drawBody(g) {
        const at = body.map((_, i) => places(i));
        for (let i = body.length - 1; i > 0; i--)
          for (const p of at[i]) {
            const to = at[i - 1].find((q) => close(p, q));
            if (i === body.length - 1) {
              // the tail points away from the part before it
              const a = to ? Math.atan2(to[1] - p[1], to[0] - p[0]) : 0;
              if (!turned(g, "snake-tail", p[0], p[1], a, S * 1.1, S * 0.6))
                part(g, ...p);
            } else part(g, ...p);
            // one more ball between two parts, so the body has no gaps
            if (to) part(g, (p[0] + to[0]) / 2, (p[1] + to[1]) / 2);
          }
        const near =
            Math.abs(food.x - body[0][0]) + Math.abs(food.y - body[0][1]) <= 2,
          a = Math.atan2(dir[1], dir[0]);
        for (const [x, y] of at[0])
          turned(
            g,
            near ? "snake-eat" : "snake-head",
            x + dir[0] * S * 0.12,
            y + dir[1] * S * 0.12,
            a,
            S * 1.25,
            S,
          ) || part(g, x, y);
      }
      return {
        swipe(d) {
          const n = DIR[d],
            c = turns.length ? turns[turns.length - 1] : dir;
          if (n[0] !== -c[0] && n !== c && turns.length < 2) turns.push(n);
        },
        step(dt) {
          wait += dt;
          time += dt;
          if (wait < pace()) return;
          wait = 0;
          dir = turns.shift() || dir;
          old = body.slice();
          // through a wall: out on the other side
          const x = (body[0][0] + dir[0] + NX) % NX,
            y = (body[0][1] + dir[1] + NY) % NY;
          const ate = food.x === x && food.y === y;
          if (!ate) body.pop();
          const hit = body.findIndex((p) => p[0] === x && p[1] === y);
          if (hit >= 0) {
            // it bit its tail: the snake is short again, the points stay
            for (const p of body.slice(Math.min(hit, 3)))
              burst(mid(p[0]), mid(p[1]), "--cool", 4);
            body = body.slice(0, Math.max(1, Math.min(hit, 3)));
            miss(mid(x), mid(y) - 20);
          }
          body.unshift([x, y]);
          if (ate) {
            const n = food.star ? 30 : 10;
            eaten++;
            pts(n);
            float(mid(x), mid(y) - 20, "+" + n);
            burst(mid(x), mid(y), food.star ? "--hl" : HUES[food.n], 12);
            beep(food.star ? "bonus" : "eat");
            // the board is nearly full: start short again
            if (body.length > NX * NY * 0.45) {
              confetti();
              body = body.slice(0, 3);
            }
            grow();
          }
        },
        draw(g) {
          if (!pic(g, "snake-bg", 0, 0, W, H)) {
            g.fillStyle = col("--ground");
            g.fillRect(0, 0, W, H);
          }
          // light and dark squares, like cut grass: they help to aim
          g.fillStyle = col("--snow");
          g.globalAlpha = 0.13;
          for (let x = 0; x < NX; x++)
            for (let y = x % 2; y < NY; y += 2) g.fillRect(x * S, y * S, S, S);
          g.globalAlpha = 1;
          const f = S * (0.86 + 0.07 * Math.sin(time * 4)),
            fx = mid(food.x) - f / 2,
            fy = mid(food.y) - f / 2;
          if (
            !pic(
              g,
              food.star ? "food-star" : `food-${food.n + 1}`,
              fx,
              fy,
              f,
              f,
            )
          ) {
            g.fillStyle = col("--heat");
            disc(g, mid(food.x), mid(food.y), f / 2);
          }
          drawBody(g);
        },
      };
    },
  });

  /* ==================== Bubble shooter ==================== */
  add({
    k: "bubbles",
    ic: "🫧",
    t: "Bubble shooter",
    how: "Point with your finger, lift it to shoot. Put 3 of one colour together!",
    speeds: true,
    // prettier-ignore
    art: ["bubbles-bg", "bubble-1", "bubble-2", "bubble-3", "bubble-4", "bubble-5", "cannon", "cannon-base"],
    make({
      col,
      pts,
      miss,
      beep,
      held,
      speed: sp,
      pic,
      burst,
      float,
      confetti,
    }) {
      // N: bubbles in a long row, ROWS: a bubble below this row is too low, start: rows at the start, miss: shots without a hit before a new row
      const C = [
        { N: 11, ROWS: 6, start: 4, miss: 8, hues: 3, v: 640 },
        { N: 13, ROWS: 7, start: 5, miss: 6, hues: 4, v: 760 },
        { N: 13, ROWS: 7, start: 5, miss: 4, hues: 5, v: 880 },
      ][sp];
      const { N, ROWS } = C, // a short row has one less and starts half a bubble later
        D = W / N,
        R = D / 2,
        RH = R * Math.sqrt(3),
        SX = W / 2,
        SY = H - 40, // the cannon turns around this point
        GUN = 74, // and is so long
        MAX = 1.35; // the flattest shot
      const HUES = ["--heat", "--hl", "--green", "--cool", "--comp"];
      let grid, // grid[row][column] = a colour or null
        par = 0, // which rows are the short ones (changes when a new row comes in at the top)
        hues = C.hues,
        level = 0,
        party = 0, // the board is empty: Alex and Lucas jump
        slide = 0, // a new row comes in from above
        misses = 0,
        angle = 0,
        ball = null, // the flying bubble
        falling = [];
      const short = (r) => (r + par) % 2;
      const cols = (r) => N - short(r);
      const X = (r, c) => R + c * D + (short(r) ? R : 0);
      const Y = (r) => R + r * RH;
      const newRow = (n) => Array.from({ length: n }, () => HUES[rnd(hues)]);
      const at = (r, c) => (grid[r] && grid[r][c]) || null;
      function near(r, c) {
        const s = short(r) ? 0 : -1; // the two neighbours in the row above and below
        return [
          [r, c - 1],
          [r, c + 1],
          [r - 1, c + s],
          [r - 1, c + s + 1],
          [r + 1, c + s],
          [r + 1, c + s + 1],
        ];
      }
      // every bubble reached from the start places, going only through bubbles that pass the test
      function reach(todo, ok) {
        const seen = new Set();
        while (todo.length) {
          const [r, c] = todo.pop(),
            id = r * 100 + c;
          if (seen.has(id) || !at(r, c) || !ok(at(r, c))) continue;
          seen.add(id);
          todo.push(...near(r, c));
        }
        return seen;
      }
      function build() {
        grid = [];
        slide = 0.4;
        for (let r = 0; r < C.start; r++) grid.push(newRow(cols(r)));
      }
      const all = () => grid.flat().filter(Boolean);
      // only colours that are still on the board
      const choose = () => {
        const a = all();
        return a.length ? a[rnd(a.length)] : HUES[rnd(hues)];
      };
      build();
      let now = choose(),
        next = choose();
      function drop(r, c, fast) {
        falling.push({ x: X(r, c), y: Y(r), h: grid[r][c], v: fast });
        grid[r][c] = null;
      }
      // bubbles that hang on nothing fall too; returns how many
      function dropLoose() {
        const top = reach(
          grid[0].map((_, i) => [0, i]),
          () => true,
        );
        let n = 0;
        grid.forEach((row, y) =>
          row.forEach((h, x) => {
            if (h && !top.has(y * 100 + x)) {
              drop(y, x, 0);
              n++;
            }
          }),
        );
        return n;
      }
      function land(b) {
        // the free place nearest to the bubble that touches the top or another bubble
        let best = null,
          bd = Infinity;
        for (let r = 0; r <= grid.length; r++)
          for (let c = 0; c < cols(r); c++) {
            if (at(r, c) || (r && !near(r, c).some(([a, d]) => at(a, d))))
              continue;
            const d = Math.hypot(X(r, c) - b.x, Y(r) - b.y);
            if (d < bd) ((bd = d), (best = [r, c]));
          }
        const [r, c] = best;
        if (!grid[r]) grid[r] = Array(cols(r)).fill(null);
        grid[r][c] = b.h;
        const same = reach([[r, c]], (h) => h === b.h);
        if (same.size >= 3) {
          for (const id of same) {
            const y = Math.floor(id / 100),
              x = id % 100;
            burst(X(y, x), Y(y), b.h, 7);
            grid[y][x] = null;
          }
          const loose = dropLoose();
          const n = same.size * 10 + loose * 15;
          pts(n);
          float(X(r, c), Y(r), "+" + n);
          beep(loose ? "bonus" : "brick");
          misses = 0;
        } else {
          beep("hit");
          if (++misses >= C.miss) {
            // too many shots without a hit: a new row pushes the others down
            slide = 0.4;
            misses = 0;
            par = 1 - par;
            grid.unshift(newRow(cols(0)));
          }
        }
        while (grid.length && !grid[grid.length - 1].some(Boolean)) grid.pop();
        if (!grid.length) {
          pts(100);
          float(W / 2, H / 2 + 40, "+100");
          beep("end");
          confetti();
          party = 2;
          hues = Math.min(5, hues + 1);
          return;
        } else if (grid.length > ROWS) {
          // too low: the lower part falls down
          miss(W / 2, H / 2);
          for (let y = 3; y < grid.length; y++)
            grid[y].forEach((h, x) => h && drop(y, x, 0));
          grid.length = 3;
          dropLoose();
        }
        // a colour that is gone from the board is not asked for any more
        const left = new Set(all());
        if (!left.has(now)) now = choose();
        if (!left.has(next)) next = choose();
      }
      function shoot() {
        if (ball || party > 0) return;
        ball = {
          x: SX,
          y: SY,
          vx: Math.sin(angle) * C.v,
          vy: -Math.cos(angle) * C.v,
          h: now,
        };
        now = next;
        next = choose();
      }
      const touches = (b) =>
        b.y <= R ||
        grid.some((row, r) =>
          row.some(
            (h, c) => h && Math.hypot(X(r, c) - b.x, Y(r) - b.y) < D * 0.88,
          ),
        );
      function fly(b, dt) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < R) ((b.x = R), (b.vx = Math.abs(b.vx)));
        if (b.x > W - R) ((b.x = W - R), (b.vx = -Math.abs(b.vx)));
      }
      const turn = (a) => (angle = Math.max(-MAX, Math.min(MAX, a)));
      const bubble = (g, x, y, h, r = R - 0.5) => {
        const name = "bubble-" + (HUES.indexOf(h) + 1);
        if (pic(g, name, x - r, y - r, r * 2, r * 2)) return;
        g.fillStyle = col(h);
        disc(g, x, y, r);
      };
      return {
        move: (x, y) => turn(Math.atan2(x - SX, Math.max(1, SY - y))),
        up: shoot,
        key: (d) => d === "up" && shoot(),
        idle: () => party > 0,
        step(dt) {
          slide -= dt;
          if (party > 0) {
            party -= dt;
            if (party <= 0) {
              level++;
              build();
              now = choose();
              next = choose();
            }
          }
          if (held.has("left")) turn(angle - 1.4 * dt);
          if (held.has("right")) turn(angle + 1.4 * dt);
          if (ball) {
            fly(ball, dt);
            if (touches(ball)) {
              const b = ball;
              ball = null;
              land(b);
            }
          }
          falling = falling.filter((f) => {
            f.v += 900 * dt;
            f.y += f.v * dt;
            return f.y < H + R;
          });
        },
        draw(g) {
          pic(g, "bubbles-bg", 0, 0, W, H);
          const up = slide > 0 ? -RH * (slide / 0.4) ** 2 : 0;
          grid.forEach((row, r) =>
            row.forEach((h, c) => h && bubble(g, X(r, c), Y(r) + up, h)),
          );
          if (!ball && party <= 0) {
            // the dotted line shows the way, also after a wall
            g.fillStyle = col("--snow");
            g.globalAlpha = 0.75;
            const b = {
              x: SX,
              y: SY,
              vx: Math.sin(angle) * 820,
              vy: -Math.cos(angle) * 820,
            };
            for (let i = 1; i < 90 && !touches(b); i++) {
              fly(b, 1 / 120);
              if (i % 4 === 0 && i > 16) disc(g, b.x, b.y, 3.5);
            }
            g.globalAlpha = 1;
          }
          for (const f of falling) bubble(g, f.x, f.y, f.h);
          if (ball) bubble(g, ball.x, ball.y, ball.h);
          // the bubble to shoot looks out of the cannon
          else if (party <= 0)
            bubble(
              g,
              SX + Math.sin(angle) * GUN,
              SY - Math.cos(angle) * GUN,
              now,
            );
          g.save();
          g.translate(SX, SY);
          g.rotate(angle);
          pic(g, "cannon", -30, -GUN + 8, 60, 90);
          g.restore();
          pic(g, "cannon-base", SX - 48, H - 62, 96, 74);
          if (party > 0) boys(g, pic, party, `Level ${level + 2}!`, col);
          else bubble(g, SX - 84, H - 28, next, 18);
        },
      };
    },
  });

  /* ==================== Tetris ==================== */
  add({
    k: "blocks",
    ic: "🟦",
    t: "Tetris",
    how: "Use the buttons, or slide the block. Tap it to turn it. Fill a whole row!",
    speeds: true,
    // prettier-ignore
    art: ["blocks-bg", "block-1", "block-2", "block-3", "block-4", "block-5", "block-6", "block-7"],
    make({ col, pts, miss, beep, speed: sp, pic, burst, float, confetti }) {
      // the board, wait: seconds for one step down, min: the shortest, less: shorter with every full row
      const C = [
        { NX: 8, NY: 12, wait: 1.2, min: 1.2, less: 0 },
        { NX: 10, NY: 16, wait: 0.8, min: 0.45, less: 0.02 },
        { NX: 10, NY: 16, wait: 0.5, min: 0.2, less: 0.02 },
      ][sp];
      const { NX, NY } = C,
        S = H / NY,
        LEFT = (W - NX * S) / 2;
      // [colour, the cells of the block, the size of the square it turns in]
      // prettier-ignore
      const SHAPES = [
        ["--cool", [[0, 1], [1, 1], [2, 1], [3, 1]], 4],
        ["--hl", [[0, 0], [1, 0], [0, 1], [1, 1]], 2],
        ["--comp", [[1, 0], [0, 1], [1, 1], [2, 1]], 3],
        ["--ke", [[2, 0], [0, 1], [1, 1], [2, 1]], 3],
        ["--pe", [[0, 0], [0, 1], [1, 1], [2, 1]], 3],
        ["--green", [[1, 0], [2, 0], [0, 1], [1, 1]], 3],
        ["--heat", [[0, 0], [1, 0], [1, 1], [2, 1]], 3],
      ];
      const ROWPTS = [0, 100, 250, 450, 700];
      // the round buttons beside the board
      const BUTTONS = [
        { k: "up", x: LEFT / 2, y: 225, e: "↻" },
        { k: "left", x: LEFT / 2, y: 370, e: "◀" },
        { k: "down", x: W - LEFT / 2, y: 225, e: "▼" },
        { k: "right", x: W - LEFT / 2, y: 370, e: "▶" },
      ];
      const BR = 56;
      const empty = () => Array(NX).fill(null);
      let grid = Array.from({ length: NY }, empty),
        bag = [],
        lines = 0,
        wait = 0,
        full = [], // the rows that are full: they shine for a moment, then they go
        shine = 0,
        fast = false,
        calm = 0, // just after a landing ▼ does nothing, so one long stroke never drops two blocks
        cur,
        next;
      function draws() {
        // all seven blocks come once before one comes again
        if (!bag.length) {
          bag = SHAPES.slice();
          for (let i = bag.length - 1; i > 0; i--) {
            const j = rnd(i + 1);
            [bag[i], bag[j]] = [bag[j], bag[i]];
          }
        }
        const [h, cells, n] = bag.pop();
        return { h, cells, n, x: Math.floor((NX - n) / 2), y: 0 };
      }
      const free = (x, y, cells) =>
        cells.every(
          ([a, b]) =>
            x + a >= 0 &&
            x + a < NX &&
            y + b < NY &&
            !(grid[y + b] || [])[x + a],
        );
      function enter() {
        cur = next || draws();
        next = draws();
        wait = 0;
        fast = false;
        calm = 0.25;
        if (!free(cur.x, cur.y, cur.cells)) {
          // full to the top: an empty board
          miss(W / 2, H / 2);
          grid.forEach((row, y) =>
            row.forEach(
              (h, x) => h && burst(LEFT + (x + 0.5) * S, (y + 0.5) * S, h, 2),
            ),
          );
          grid = Array.from({ length: NY }, empty);
        }
      }
      enter();
      function shift(d) {
        if (free(cur.x + d, cur.y, cur.cells)) cur.x += d;
      }
      function turn() {
        const cells = cur.cells.map(([a, b]) => [cur.n - 1 - b, a]);
        // beside a wall or another block it moves over a little
        for (const d of [0, -1, 1, -2, 2])
          if (free(cur.x + d, cur.y, cells)) {
            cur.x += d;
            cur.cells = cells;
            return beep("hit");
          }
      }
      function lock() {
        for (const [a, b] of cur.cells) grid[cur.y + b][cur.x + a] = cur.h;
        full = grid.flatMap((row, y) => (row.every(Boolean) ? [y] : []));
        const n = full.length;
        lines += n;
        pts(5 + ROWPTS[n]);
        beep(n ? "bonus" : "brick");
        if (!n) return enter();
        cur = null;
        shine = 0.45;
        float(W / 2, full[0] * S, "+" + ROWPTS[n]);
        if (n > 1) confetti();
      }
      function clear() {
        for (const y of full)
          grid[y].forEach((h, x) =>
            burst(LEFT + (x + 0.5) * S, (y + 0.5) * S, h, 4),
          );
        grid = grid.filter((_, y) => !full.includes(y));
        while (grid.length < NY) grid.unshift(empty());
        full = [];
        enter();
      }
      function act(d) {
        if (!cur) return;
        if (d === "left") shift(-1);
        else if (d === "right") shift(1);
        else if (d === "up") turn();
        else if (calm <= 0) fast = true;
      }
      function cell(g, h, x, y, s = S) {
        const name = "block-" + (SHAPES.findIndex((b) => b[0] === h) + 1);
        if (pic(g, name, x + 0.5, y + 0.5, s - 1, s - 1)) return;
        g.fillStyle = col(h);
        g.fillRect(x + 1, y + 1, s - 2, s - 2);
      }
      return {
        repeat: true, // an arrow key held down goes on moving
        key: act,
        swipe: (d) => d !== "up" && act(d),
        up: (moved) => !moved && act("up"),
        down(x, y) {
          const b = BUTTONS.find((b) => Math.hypot(b.x - x, b.y - y) < BR + 8);
          if (b) act(b.k);
          return !!b || x < LEFT || x > W - LEFT;
        },
        step(dt) {
          calm -= dt;
          if (!cur) {
            shine -= dt;
            if (shine <= 0) clear();
            return;
          }
          wait += dt;
          if (wait < (fast ? 0.02 : Math.max(C.min, C.wait - lines * C.less)))
            return;
          wait = 0;
          if (free(cur.x, cur.y + 1, cur.cells)) cur.y++;
          else lock();
        },
        draw(g) {
          pic(g, "blocks-bg", 0, 0, W, H);
          g.fillStyle = col("--deep");
          g.globalAlpha = 0.72;
          g.fillRect(LEFT, 0, NX * S, H);
          g.globalAlpha = 0.09;
          g.fillStyle = col("--snow");
          for (let x = 0; x <= NX; x++) g.fillRect(LEFT + x * S - 1, 0, 2, H);
          for (let y = 1; y < NY; y++) g.fillRect(LEFT, y * S - 1, NX * S, 2);
          g.globalAlpha = 1;
          grid.forEach((row, y) =>
            row.forEach((h, x) => h && cell(g, h, LEFT + x * S, y * S)),
          );
          if (cur) {
            // the light shadow shows where the block will land
            let y = cur.y;
            while (free(cur.x, y + 1, cur.cells)) y++;
            g.fillStyle = col("--snow");
            g.globalAlpha = 0.28;
            for (const [a, b] of cur.cells)
              g.fillRect(
                LEFT + (cur.x + a) * S + 2,
                (y + b) * S + 2,
                S - 4,
                S - 4,
              );
            g.globalAlpha = 1;
            for (const [a, b] of cur.cells)
              cell(g, cur.h, LEFT + (cur.x + a) * S, (cur.y + b) * S);
          } else {
            // full rows shine
            g.fillStyle = col("--snow");
            g.globalAlpha = 0.45 + 0.4 * Math.sin(shine * 28);
            for (const y of full) g.fillRect(LEFT, y * S, NX * S, S);
            g.globalAlpha = 1;
          }
          // the next block, top left
          g.fillStyle = col("--deep");
          g.globalAlpha = 0.72;
          g.fillRect(LEFT / 2 - 60, 20, 120, 104);
          g.globalAlpha = 1;
          const wide = Math.max(...next.cells.map((c) => c[0])) + 1,
            top = Math.min(...next.cells.map((c) => c[1])),
            high = Math.max(...next.cells.map((c) => c[1])) + 1 - top;
          for (const [a, b] of next.cells)
            cell(
              g,
              next.h,
              LEFT / 2 + (a - wide / 2) * 27,
              72 + (b - top - high / 2) * 27,
              27,
            );
          for (const b of BUTTONS) {
            g.fillStyle = col("--ink");
            disc(g, b.x, b.y + 4, BR);
            g.fillStyle = col("--card");
            disc(g, b.x, b.y, BR - 2);
            g.fillStyle = col("--ink");
            emoji(g, b.e, b.x, b.y, 48);
          }
        },
      };
    },
  });

  /* ==================== Runner ==================== */
  add({
    k: "runner",
    ic: "🏃",
    t: "Runner",
    how: "Tap to jump, tap again to jump higher. Jump on the animals: if they touch you, you lose 5 points!",
    speeds: true,
    // prettier-ignore
    art: ["run-bg", "run-rock", "run-log", "run-box", "run-alex", "run-alex-jump", "run-lucas", "run-lucas-jump", "food-1", "food-2", "food-3", "food-4", "food-5", "food-star", "run-beach", "run-forest", "run-desert", "run-snow", "run-city", "run-cave", "run-hedgehog", "run-rooster", "run-goat", "run-crab", "run-turtle", "run-squirrel", "run-deer", "run-camel", "run-lizard", "run-penguin", "run-rabbit", "run-cat", "run-rat", "run-mole", "run-bat", "run-beetle"],
    make({ col, pts, miss, beep, speed: sp, pic, burst, float, confetti }) {
      // v: pixels a second, up: more after every flag, gap: seconds between two things to jump over, run: how fast the animals run
      const C = [
        { v: 200, up: 0, gap: 2.6, run: 45 },
        { v: 280, up: 10, gap: 2, run: 60 },
        { v: 360, up: 18, gap: 1.6, run: 80 },
      ][sp];
      const GY = 404, // the ground
        X = 130, // the runner's place
        HIGH = 128, // how tall the runner is
        G = 1150,
        JUMP = 540;
      const THINGS = [
        { n: "run-rock", e: "🪨", w: 58, h: 49 },
        { n: "run-log", e: "🪵", w: 68, h: 43 },
        { n: "run-box", e: "📦", w: 52, h: 52 },
      ];
      // the places: the picture, the ground (earth, stones, edge) and the animals that live there [picture, how high, steps: a strip of so many steps]
      // prettier-ignore
      const PLACES = [
        { n: "run-bg", c: ["--wood", "--sand2", "--grass"], who: [["hedgehog", 44], ["rooster", 56], ["goat", 64]] },
        { n: "run-beach", c: ["#e3c27c", "#c9a45f", "#f6e3b0"], who: [["crab", 44], ["turtle", 48]] },
        { n: "run-forest", c: ["#6b4a32", "#8a6547", "#4f8a45"], who: [["squirrel", 52], ["hedgehog", 44], ["deer", 68]] },
        { n: "run-desert", c: ["#d99f58", "#b97f40", "#f3cd8a"], who: [["camel", 66], ["lizard", 52]] },
        { n: "run-snow", c: ["#a9c6de", "#88abc9", "#ffffff"], who: [["penguin", 60], ["rabbit", 54]] },
        { n: "run-city", c: ["#6d7482", "#f4f1e6", "#aab0bb"], who: [["cat", 56], ["rat", 42]] },
        { n: "run-cave", c: ["#7a5540", "#9c765a", "#b08062"], who: [["mole", 52, 3], ["bat", 68, 3], ["beetle", 54, 3]] },
      ];
      // every game goes through them in another order
      for (let i = PLACES.length - 1; i > 0; i--) {
        const j = rnd(i + 1);
        [PLACES[i], PLACES[j]] = [PLACES[j], PLACES[i]];
      }
      const WHO = ["alex", "lucas"];
      let y = 0, // how high the feet are
        vy = 0,
        jumps = 0,
        time = 0,
        way = 0,
        who = 0,
        flags = 0,
        trip = 0, // it hit something: slower for a moment
        safe = 0, // and nothing can hit it
        combo = 0,
        next = 1.6, // seconds to the next thing
        toFlag = 24,
        things = [],
        fruit = [],
        animals = [],
        calm = true, // the last one was a thing that stands still: an animal may come
        fade = 0, // the old place goes away behind the new one
        flag = null;
      const place = (i) => PLACES[i % PLACES.length];
      const speed = () =>
        Math.min(C.v + flags * C.up, C.v * 1.3) * (trip > 0 ? 0.45 : 1);
      function jump() {
        if (jumps >= 2) return;
        vy = jumps ? JUMP * 0.8 : JUMP;
        jumps++;
        beep("hit");
      }
      const fresh = (x, h) =>
        fruit.push({ x, y: GY - h, n: rnd(5), star: false });
      function more() {
        const x = W + 60;
        next = C.gap * (1 + Math.random() * 0.5);
        for (let i = 0; i < 2; i++) fresh(x + C.v * C.gap * 0.5 + i * 60, 45);
        // after every thing that stands still, mostly an animal
        calm = !calm && rnd(4) > 0;
        if (calm) {
          const who = place(flags).who,
            [n, h, steps = 1] = who[rnd(who.length)];
          animals.push({ x, n: "run-" + n, h, steps });
          return;
        }
        const t = THINGS[rnd(THINGS.length)];
        things.push({ x, t });
        // fruit in a bow over the thing: it shows the way to jump
        for (const [dx, h] of [
          [-70, 105],
          [0, 150],
          [70, 105],
        ])
          fresh(x + dx, h);
        fruit[fruit.length - 2].star = rnd(4) === 0;
      }
      // touched by an animal or against a thing: slower for a moment, 5 points less
      function bump(list, o, c) {
        list.splice(list.indexOf(o), 1);
        burst(o.x, GY - 20, c, 16);
        miss(X + 20, GY - HIGH - 30);
        trip = 0.7;
        safe = 1.6;
        combo = 0;
      }
      // the feet come down on an animal: it is gone, and the runner hops up again
      function stomp(a) {
        animals.splice(animals.indexOf(a), 1);
        burst(a.x, GY - a.h / 2, "--hl", 18);
        pts(10);
        float(a.x + 20, GY - a.h - 30, "+10");
        beep("brick", 4);
        vy = JUMP * 0.7;
        jumps = 1;
      }
      const move = (list, d) =>
        list.filter((o) => {
          o.x -= d;
          return o.x > -80;
        });
      function ground(g, p) {
        const [earth, stones, edge] = p.c.map((c) =>
          c[0] === "#" ? c : col(c),
        );
        // the hills go slowly; every second picture is a mirror, so the edges fit
        const at = (way * 0.12) % (W * 2);
        for (let i = 0; i < 4; i++) {
          const x = i * W - at;
          if (x <= -W || x >= W) continue;
          g.save();
          g.translate(i % 2 ? x + W : x, 0);
          if (i % 2) g.scale(-1, 1);
          pic(g, p.n, 0, 0, W + 1, H);
          g.restore();
        }
        g.fillStyle = earth;
        g.fillRect(0, GY, W, H - GY);
        g.fillStyle = stones;
        for (let x = -(way % 90); x < W; x += 90) {
          g.fillRect(x + 14, GY + 34, 26, 7);
          g.fillRect(x + 58, GY + 54, 18, 6);
        }
        g.fillStyle = edge;
        g.fillRect(0, GY - 4, W, 18);
        for (let x = -(way % 32); x < W + 16; x += 32) disc(g, x, GY + 12, 11);
      }
      return {
        down() {
          jump();
          return true;
        },
        key: (d) => d === "up" && jump(),
        step(dt) {
          const d = speed() * dt;
          time += dt;
          way += d;
          trip -= dt;
          safe -= dt;
          if (jumps) {
            y += vy * dt;
            vy -= G * dt;
            if (y <= 0) y = vy = jumps = 0;
          }
          things = move(things, d);
          fruit = move(fruit, d);
          animals = move(animals, d + C.run * (trip > 0 ? 0.45 : 1) * dt);
          fade -= dt;
          if (trip <= 0) next -= dt;
          toFlag -= dt;
          if (toFlag <= 0 && !flag) flag = { x: W + 60 };
          else if (next <= 0 && !flag && toFlag > 1.5) more();
          if (flag) {
            flag.x -= d;
            if (flag.x < X) {
              // the flag: now the other boy runs, in another place
              flag = null;
              flags++;
              fade = 0.8;
              who = 1 - who;
              toFlag = 24;
              next = 1.2;
              pts(50);
              float(X + 60, GY - 190, "+50");
              beep("end");
              confetti();
            }
          }
          // a jump on an animal is easier than being touched by it: the feet may land a little beside it
          const near = animals.find(
            (a) => Math.abs(a.x - X) < a.h / 2 + 36 && y < a.h,
          );
          if (near) {
            if (jumps && vy < 0 && y > near.h * 0.35) stomp(near);
            else if (
              safe <= 0 &&
              Math.abs(near.x - X) < near.h / 2 + 18 &&
              y < near.h * 0.7
            )
              bump(animals, near, "--heat");
          }
          if (safe <= 0) {
            const hit = things.find(
              (o) => Math.abs(o.x - X) < o.t.w / 2 + 16 && y < o.t.h * 0.75,
            );
            if (hit) bump(things, hit, "--wood");
          }
          fruit = fruit.filter((f) => {
            if (
              Math.abs(f.x - X) > 40 ||
              f.y < GY - y - HIGH - 14 ||
              f.y > GY - y + 14
            )
              return true;
            const n = f.star ? 25 : 5;
            pts(n);
            float(f.x, f.y - 16, "+" + n);
            burst(f.x, f.y, "--hl", 5);
            beep(f.star ? "bonus" : "eat", f.star ? 0 : combo++ % 8);
            return false;
          });
        },
        draw(g) {
          ground(g, place(flags));
          if (fade > 0) {
            g.globalAlpha = fade / 0.8;
            ground(g, place(flags - 1));
            g.globalAlpha = 1;
          }
          if (flag) {
            g.fillStyle = col("--snow");
            g.fillRect(flag.x - 3, GY - 170, 6, 168);
            for (let i = 0; i < 12; i++) {
              g.fillStyle = col((i + (i >> 2)) % 2 ? "--deep" : "--snow");
              g.fillRect(
                flag.x + 3 + (i % 4) * 18,
                GY - 170 + (i >> 2) * 18,
                18,
                18,
              );
            }
          }
          for (const f of fruit) {
            const s = f.star ? 42 : 34,
              b = Math.sin(time * 5 + f.x / 60) * 3;
            pic(
              g,
              f.star ? "food-star" : `food-${f.n + 1}`,
              f.x - s / 2,
              f.y - s / 2 + b,
              s,
              s,
            );
          }
          for (const { x, t } of things)
            if (!pic(g, t.n, x - t.w / 2, GY - t.h + 4, t.w, t.h)) {
              g.fillStyle = col("--ink");
              emoji(g, t.e, x, GY - t.h / 2 + 4, t.h * 1.05);
            }
          for (const a of animals) {
            // one picture: it runs with little hops; a strip: the steps one after another
            const im = pics[a.n],
              hop =
                a.steps > 1 ? 0 : Math.abs(Math.sin(time * 9 + a.x / 90)) * 6,
              y = GY - a.h + 4 - hop;
            if (im && im.ok) {
              const cw = im.width / a.steps,
                w = (a.h * cw) / im.height,
                i = Math.floor(time * 8) % a.steps;
              g.drawImage(im, i * cw, 0, cw, im.height, a.x - w / 2, y, w, a.h);
            } else {
              g.fillStyle = col("--heat");
              disc(g, a.x, y + a.h / 2, a.h / 2);
            }
          }
          // the runner
          g.fillStyle = col("--deep");
          g.globalAlpha = 0.25;
          g.save();
          g.translate(X, GY + 4);
          g.scale(1, 0.2);
          disc(g, 0, 0, Math.max(10, 30 - y / 12));
          g.restore();
          g.globalAlpha = safe > 0 && Math.floor(time * 12) % 2 ? 0.35 : 1;
          // running: a strip of 8 steps, one step every 22 pixels of the way; in the air: the jump picture
          const run = pics["run-" + WHO[who]],
            air = pics[`run-${WHO[who]}-jump`];
          g.save();
          g.translate(X, GY + 8 - y);
          if (jumps && air && air.ok)
            g.drawImage(
              air,
              -air.width / 4,
              -air.height / 2,
              air.width / 2,
              air.height / 2,
            );
          else if (run && run.ok) {
            const w = run.width / 8,
              h = run.height;
            g.drawImage(
              run,
              (Math.floor(way / 22) % 8) * w,
              0,
              w,
              h,
              -w / 4,
              -h / 2,
              w / 2,
              h / 2,
            );
          } else pic(g, WHO[who], -HIGH * 0.31, -HIGH, HIGH * 0.62, HIGH);
          g.restore();
          g.globalAlpha = 1;
        },
      };
    },
  });

  /* ==================== Tower defence ==================== */
  add({
    k: "tower",
    ic: "🏰",
    t: "Picnic defence",
    how: "The bugs want your picnic! Tap a circle to build a bubble cannon.",
    speeds: true,
    // prettier-ignore
    art: ["snake-bg", "bug-ladybird", "bug-ant", "bug-snail", "cannon", "bubble-1", "bubble-4", "bubble-5", "food-1", "food-2", "food-3", "food-4", "food-5"],
    make({ col, pts, miss, beep, speed: sp, pic, burst, float, confetti }) {
      // v: how fast the bugs walk, gap: seconds between two bugs, hp: how strong they are, coins at the start
      const C = [
        { v: 46, gap: 2, hp: 1, coins: 90 },
        { v: 60, gap: 1.4, hp: 1.25, coins: 90 },
        { v: 78, gap: 1.1, hp: 1.3, coins: 100 },
      ][sp];
      const WAY = [
        [-30, 96],
        [476, 96],
        [476, 222],
        [116, 222],
        [116, 352],
        [548, 352],
      ];
      const SPOTS = [
        [170, 159],
        [290, 159],
        [404, 159],
        [562, 159],
        [44, 287],
        [200, 287],
        [326, 287],
        [452, 287],
      ];
      // hue: the picture of its bubble; cold: the bug walks slowly; wide: bugs beside it are hit too
      const KINDS = [
        {
          t: "Bubbles",
          hue: 4,
          c: "--cool",
          cost: 30,
          far: 112,
          every: 0.75,
          hit: 1,
        },
        {
          t: "Cold",
          hue: 5,
          c: "--comp",
          cost: 40,
          far: 108,
          every: 1,
          hit: 0.6,
          cold: 2,
        },
        {
          t: "Big",
          hue: 1,
          c: "--heat",
          cost: 70,
          far: 126,
          every: 1.6,
          hit: 1.8,
          wide: 60,
        },
      ];
      const BUGS = [
        { n: "bug-ladybird", e: "🐞", hp: 3, v: 1, pts: 10, coins: 6 },
        { n: "bug-ant", e: "🐜", hp: 2, v: 1.4, pts: 10, coins: 5 },
        { n: "bug-snail", e: "🐌", hp: 7, v: 0.6, pts: 25, coins: 10 },
      ];
      const PICK = [140, 320, 500], // the three big buttons
        PY = 236,
        PR = 74;
      const legs = WAY.slice(1).map((b, i) =>
        Math.hypot(b[0] - WAY[i][0], b[1] - WAY[i][1]),
      );
      const LONG = legs.reduce((a, b) => a + b);
      let coins = C.coins,
        purse = 0, // a coin comes by itself now and then: nobody is stuck without a cannon
        towers = SPOTS.map(() => null),
        bugs = [],
        shots = [],
        gone = [], // bugs that fly away in a bubble
        food = 5,
        wave = 0,
        left = 0, // bugs of this wave that still have to come
        wait = 1,
        time = 0,
        pick = -1; // the circle that asks which cannon
      function place(d) {
        for (let i = 0; i < legs.length; i++) {
          if (d <= legs[i] || i === legs.length - 1) {
            const [ax, ay] = WAY[i],
              [bx, by] = WAY[i + 1],
              k = d / legs[i];
            return [ax + (bx - ax) * k, ay + (by - ay) * k, Math.sign(bx - ax)];
          }
          d -= legs[i];
        }
      }
      const price = (t) => Math.round(KINDS[t.k].cost * (t.n === 1 ? 1 : 1.5));
      const far = (t) => KINDS[t.k].far * (1 + 0.12 * (t.n - 1));
      function pay(n, x, y) {
        coins -= n;
        float(x, y - 34, "-" + n);
        beep("bonus");
      }
      function build(k) {
        const [x, y] = SPOTS[pick];
        if (coins < KINDS[k].cost) return beep("miss");
        pay(KINDS[k].cost, x, y);
        towers[pick] = { k, n: 1, x, y, a: 0, wait: 0.2 };
        burst(x, y, KINDS[k].c, 12);
        pick = -1;
      }
      function tap(x, y) {
        if (pick >= 0) {
          const k = PICK.findIndex((p) => Math.hypot(p - x, PY - y) < PR);
          if (k >= 0) build(k);
          else pick = -1;
          return;
        }
        let i = -1,
          near = 44;
        SPOTS.forEach(([a, b], j) => {
          const d = Math.hypot(a - x, b - y);
          if (d < near) ((near = d), (i = j));
        });
        if (i < 0) return;
        const t = towers[i];
        if (!t) {
          pick = i;
          beep("hit");
        } else if (t.n < 3 && coins >= price(t)) {
          pay(price(t), t.x, t.y);
          t.n++;
          burst(t.x, t.y, "--hl", 16);
        } else beep("hit");
      }
      function come() {
        // every wave has more bugs, and they get stronger
        const b = BUGS[wave < 2 ? 0 : rnd(wave < 3 ? 2 : 3)],
          hp = b.hp * C.hp * (1 + (wave - 1) * 0.26);
        bugs.push({
          b,
          hp,
          all: hp,
          d: 0,
          cold: 0,
          x: WAY[0][0],
          y: WAY[0][1],
          s: 1,
        });
      }
      function hurt(b, n, cold) {
        b.hp -= n;
        if (cold) b.cold = cold;
        if (b.hp > 0 || b.out) return;
        b.out = true;
        gone.push({ b: b.b, x: b.x, y: b.y, t: 1.6 });
        coins += b.b.coins;
        pts(b.b.pts);
        float(b.x, b.y - 22, "+" + b.b.pts);
        beep("eat");
      }
      function shoot(t, dt) {
        t.wait -= dt;
        // the bug that is nearest to the picnic
        let to = null;
        for (const b of bugs)
          if (Math.hypot(b.x - t.x, b.y - t.y) < far(t) && (!to || b.d > to.d))
            to = b;
        if (!to) return;
        t.a = Math.atan2(to.x - t.x, t.y - to.y);
        if (t.wait > 0) return;
        t.wait = KINDS[t.k].every;
        shots.push({
          x: t.x + Math.sin(t.a) * 26,
          y: t.y - Math.cos(t.a) * 26,
          to,
          k: KINDS[t.k],
          hit: KINDS[t.k].hit * [1, 1.8, 3][t.n - 1],
        });
      }
      const none = () => !towers.some(Boolean);
      // one coin: a yellow circle
      function coin(g, x, y, r) {
        g.fillStyle = col("--ke");
        disc(g, x, y, r);
        g.fillStyle = col("--hl");
        disc(g, x, y, r * 0.75);
      }
      function cannon(g, k, x, y, a, s) {
        g.fillStyle = col("--deep");
        disc(g, x, y, 30 * s);
        g.fillStyle = col(KINDS[k].c);
        disc(g, x, y, 27 * s);
        g.save();
        g.translate(x, y);
        g.rotate(a);
        pic(g, "cannon", -17 * s, -36 * s, 34 * s, 51 * s);
        g.restore();
      }
      function bug(g, b, x, y, side, size) {
        g.save();
        g.translate(x, y);
        if (side > 0) g.scale(-1, 1); // the pictures look to the left
        const im = pics[b.n],
          h = im && im.ok ? (size * im.height) / im.width : size;
        if (!pic(g, b.n, -size / 2, -h / 2, size, h)) {
          g.fillStyle = col("--ink");
          emoji(g, b.e, 0, 0, size * 0.85);
        }
        g.restore();
      }
      function road(g, wide, c) {
        g.fillStyle = col(c);
        WAY.forEach(([x, y], i) => {
          disc(g, x, y, wide / 2);
          if (!i) return;
          const [a, b] = WAY[i - 1];
          g.fillRect(
            Math.min(a, x) - (a === x ? wide / 2 : 0),
            Math.min(b, y) - (b === y ? wide / 2 : 0),
            Math.abs(a - x) || wide,
            Math.abs(b - y) || wide,
          );
        });
      }
      return {
        down(x, y) {
          tap(x, y);
          return true;
        },
        idle: () => pick >= 0 || none(),
        step(dt) {
          time += dt;
          if (pick >= 0 || none()) return; // the child thinks: everything waits
          purse += dt;
          if (purse > 0.8) {
            purse = 0;
            coins++;
          }
          wait -= dt;
          if (wait <= 0) {
            if (!left) {
              wave++;
              left = 4 + wave;
              float(W / 2, 40, `Wave ${wave}`);
            }
            come();
            left--;
            wait = left ? C.gap : C.gap + 3;
          }
          for (const b of bugs) {
            b.cold -= dt;
            b.d += C.v * b.b.v * (b.cold > 0 ? 0.45 : 1) * dt;
            [b.x, b.y] = place(b.d);
            b.s = place(b.d)[2] || b.s;
            if (b.d < LONG || b.out) continue;
            // it takes one fruit; when all are gone, there is a new picnic
            b.out = true;
            food--;
            miss(b.x, b.y - 40);
            burst(b.x, b.y, "--heat", 8);
            if (food <= 0) {
              food = 5;
              float(540, 300, "New picnic!");
            }
          }
          for (const t of towers) if (t) shoot(t, dt);
          shots = shots.filter((s) => {
            const dx = s.to.x - s.x,
              dy = s.to.y - s.y,
              d = Math.hypot(dx, dy),
              go = 330 * dt;
            if (d > go) {
              s.x += (dx / d) * go;
              s.y += (dy / d) * go;
              return true;
            }
            burst(s.to.x, s.to.y, s.k.c, s.k.wide ? 12 : 4);
            if (s.k.wide) {
              for (const b of bugs)
                if (Math.hypot(b.x - s.to.x, b.y - s.to.y) < s.k.wide)
                  hurt(b, s.hit);
            } else hurt(s.to, s.hit, s.k.cold);
            return false;
          });
          bugs = bugs.filter((b) => !b.out);
          gone = gone.filter((b) => {
            b.t -= dt;
            b.y -= 70 * dt;
            return b.t > 0;
          });
        },
        draw(g) {
          if (!pic(g, "snake-bg", 0, 0, W, H)) {
            g.fillStyle = col("--ground");
            g.fillRect(0, 0, W, H);
          }
          road(g, 54, "--wood");
          road(g, 46, "--sand");
          // the picnic
          g.fillStyle = col("--deep");
          disc(g, 580, 352, 50);
          g.fillStyle = col("--card");
          disc(g, 580, 352, 46);
          for (let i = 0; i < food; i++) {
            const a = (i / 5) * Math.PI * 2 - 1.57;
            pic(
              g,
              `food-${i + 1}`,
              580 + Math.cos(a) * 25 - 15,
              352 + Math.sin(a) * 25 - 15,
              30,
              30,
            );
          }
          SPOTS.forEach(([x, y], i) => {
            const t = towers[i];
            if (!t) {
              g.globalAlpha = 0.55 + (none() ? 0.3 * Math.sin(time * 5) : 0);
              g.fillStyle = col("--snow");
              disc(g, x, y, 28);
              g.globalAlpha = 1;
              return label(g, "+", x, y, 34, col);
            }
            cannon(g, t.k, x, y, t.a, 1);
            g.fillStyle = col("--hl");
            for (let s = 0; s < t.n; s++)
              disc(g, x + (s - (t.n - 1) / 2) * 12, y + 24, 4.5);
            // enough coins: this cannon can get better
            if (t.n < 3 && coins >= price(t))
              label(g, "⬆", x + 26, y - 20, 24, col);
          });
          for (const b of bugs) {
            const hop = Math.abs(Math.sin(b.d / 7)) * 3;
            if (b.cold > 0) {
              g.globalAlpha = 0.45;
              g.fillStyle = col("--glow");
              disc(g, b.x, b.y, 21);
              g.globalAlpha = 1;
            }
            bug(g, b.b, b.x, b.y - hop - 4, b.s, 48);
            if (b.hp < b.all) {
              g.fillStyle = col("--deep");
              g.fillRect(b.x - 17, b.y - 34, 34, 6);
              g.fillStyle = col("--green");
              g.fillRect(b.x - 16, b.y - 33, 32 * Math.max(0, b.hp / b.all), 4);
            }
          }
          for (const s of shots) {
            const r = s.k.wide ? 11 : 7;
            pic(g, "bubble-" + s.k.hue, s.x - r, s.y - r, r * 2, r * 2);
          }
          for (const b of gone) {
            g.globalAlpha = Math.min(1, b.t);
            bug(g, b.b, b.x, b.y, 0, 38);
            g.globalAlpha = Math.min(0.4, b.t * 0.4);
            pic(g, "bubble-4", b.x - 28, b.y - 28, 56, 56);
            g.globalAlpha = 1;
          }
          coin(g, 40, 446, 17);
          label(g, coins, 92, 447, 34, col);
          if (wave) label(g, `Wave ${wave}`, 320, 447, 26, col);
          if (pick >= 0) {
            g.fillStyle = col("--deep");
            g.globalAlpha = 0.72;
            g.fillRect(0, 0, W, H);
            g.globalAlpha = 1;
            label(g, "Choose a cannon", W / 2, 90, 42, col);
            KINDS.forEach((k, i) => {
              const x = PICK[i];
              g.globalAlpha = coins < k.cost ? 0.4 : 1;
              g.fillStyle = col("--card");
              disc(g, x, PY, PR);
              cannon(g, i, x, PY - 8, 0, 1.5);
              label(g, k.t, x, PY + 98, 28, col);
              coin(g, x - 20, PY + 52, 10);
              label(g, k.cost, x + 10, PY + 53, 24, col);
              g.globalAlpha = 1;
            });
          } else if (none()) label(g, "👆 Tap a circle!", W / 2, 40, 36, col);
        },
      };
    },
  });

  window.Arcade = {
    list: list.map(({ k, ic, t, how }) => ({ k, ic, t, how })),
    play,
  };
})();
