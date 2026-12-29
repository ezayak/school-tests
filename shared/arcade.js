// Reward games for the revisions: short arcade games on a <canvas>, no library, offline.
// A page loads arcade.css and, before its engine, this file. The Quest engine (shared/quest.js) opens a game after every N questions
// when its data has `games`; the questions are never inside a game.
//
// Arcade.list                       → [{ k, ic, t, how }]
// Arcade.play(host, k, { secs, onEnd })
//   draws game k in host and plays it for secs seconds (the clock stands still on ⏸, before the first tap and when the page is hidden);
//   nobody loses: a miss only costs time. onEnd() is called once, by the button back to the revision. Returns { stop }.
//
// A game: add({ k, ic, t, how, make(api) }), make returns { step(dt), draw(g), move(x, y), swipe(dir) } (the last two when it needs them).
//   The board is always W × H; api: W, H, col("--ke") (a theme colour), pts(n), beep(name), held (the arrow keys held down).
(function () {
  const W = 640,
    H = 480,
    STEP = 1 / 120; // the games move in equal small steps, so a slow tablet plays the same game
  const list = [];
  const add = (g) => list.push(g);
  const rnd = (n) => Math.floor(Math.random() * n);

  /* ---------- sound: short beeps, no files ---------- */
  const TONES = {
    hit: [420, 0.05],
    brick: [660, 0.06],
    eat: [780, 0.09],
    bonus: [1040, 0.16],
    miss: [170, 0.22],
    end: [880, 0.35],
  };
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
  let sound = read("sound") !== "0";
  function beep(name) {
    if (!sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const [f, d] = TONES[name],
        o = actx.createOscillator(),
        v = actx.createGain(),
        t = actx.currentTime;
      o.type = "triangle";
      o.frequency.value = f;
      v.gain.setValueAtTime(0.12, t);
      v.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(v).connect(actx.destination);
      o.start(t);
      o.stop(t + d);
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
      gone = false;
    const best = +read("best-" + G.k) || 0;
    host.innerHTML = `<div class="arcade">
    <div class="arc-bar"><span class="arc-n">⏱ <b id="arcTime"></b></span><span class="arc-n">⭐ <b id="arcPts">0</b></span><span class="arc-n">🏆 <b id="arcBest">${best}</b></span><button type="button" class="abtn sm" id="arcPause" aria-label="Pause">⏸</button><button type="button" class="abtn sm" id="arcSound" aria-label="Sound" aria-pressed="${sound}">${sound ? "🔊" : "🔇"}</button></div>
    <div class="arc-board"><canvas id="arcCanvas" aria-label="${G.t}"></canvas><button type="button" class="arc-cover" id="arcCover"></button></div>
    <div class="row arc-end"><button type="button" class="btn ghost" id="arcBack">Back to the questions</button></div>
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
    const game = G.make({
      W,
      H,
      col,
      beep,
      held,
      pts(n) {
        points += n;
        el("arcPts").textContent = points;
      },
    });

    function clock() {
      const s = Math.max(0, Math.ceil(left)),
        t = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      if (t !== shown) el("arcTime").textContent = shown = t;
    }
    function draw() {
      g.fillStyle = col("--sky");
      g.fillRect(0, 0, W, H);
      game.draw(g);
    }
    function say(big, small) {
      cover.hidden = false;
      cover.innerHTML = `<b>${big}</b><span>${small}</span>`;
    }
    function run() {
      if (state !== "ready" && state !== "pause") return;
      state = "run";
      cover.hidden = true;
      last = 0;
      debt = 0;
      raf = requestAnimationFrame(frame);
    }
    function pause() {
      if (state !== "run") return;
      state = "pause";
      held.clear();
      cancelAnimationFrame(raf);
      say("⏸", "Tap to go on");
    }
    function over() {
      state = "over";
      cancelAnimationFrame(raf);
      beep("end");
      const record = points > best;
      if (record) save("best-" + G.k, points);
      say(
        record ? "🏆 New record!" : "⏰ Time is up!",
        `${points} points · tap to go back to the questions`,
      );
    }
    function frame(t) {
      if (state !== "run") return;
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0; // a long stop never makes a jump
      last = t;
      left -= dt;
      for (debt += dt; debt >= STEP; debt -= STEP) game.step(STEP);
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
      if (points > best) save("best-" + G.k, points); // also when the child leaves before the time is up
      stop();
      if (opt.onEnd) opt.onEnd();
    }

    /* ---------- finger, mouse, keys ---------- */
    let from = null; // where the swipe began
    const at = (e) => {
      const r = cv.getBoundingClientRect();
      return [
        ((e.clientX - r.left) / r.width) * W,
        ((e.clientY - r.top) / r.height) * H,
      ];
    };
    cv.onpointerdown = (e) => {
      if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
      from = at(e);
      if (game.move) game.move(...from);
    };
    cv.onpointermove = (e) => {
      const [x, y] = at(e);
      if (game.move) game.move(x, y);
      if (!from || !game.swipe) return;
      const dx = x - from[0],
        dy = y - from[1];
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return;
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
    cv.onpointerup = cv.onpointercancel = () => (from = null);
    function key(e) {
      const d = KEYS[e.key];
      if (!d || state !== "run") return;
      e.preventDefault();
      held.add(d);
      if (game.swipe && !e.repeat) game.swipe(d);
    }
    const keyUp = (e) => held.delete(KEYS[e.key]);
    const hide = () => document.hidden && pause();
    addEventListener("keydown", key);
    addEventListener("keyup", keyUp);
    document.addEventListener("visibilitychange", hide);

    cover.onclick = () => (state === "over" ? back() : run());
    el("arcPause").onclick = () => (state === "pause" ? run() : pause());
    el("arcSound").onclick = () => {
      sound = !sound;
      save("sound", sound ? "1" : "0");
      el("arcSound").textContent = sound ? "🔊" : "🔇";
      el("arcSound").setAttribute("aria-pressed", sound);
    };
    el("arcBack").onclick = back;
    clock();
    draw();
    say(`${G.ic} ${G.t}`, `${G.how} Tap to start!`);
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

  /* ==================== Brick breaker ==================== */
  add({
    k: "bricks",
    ic: "🧱",
    t: "Brick breaker",
    how: "Move your finger to move the board.",
    make({ col, pts, beep, held }) {
      const COLS = 8,
        BW = W / COLS,
        BH = 26,
        TOP = 40,
        PY = H - 34, // the top of the board
        R = 9;
      const HUES = ["--heat", "--ke", "--hl", "--green", "--cool"];
      const GIFTS = ["↔️", "⚽", "🔥"]; // a wide board, two more balls, a ball that goes through bricks
      let px = W / 2,
        wide = 0,
        fire = 0,
        level = 0,
        bricks = [],
        balls = [],
        gifts = [];
      const half = () => (wide > 0 ? 85 : 55);
      const place = (x) => (px = Math.max(half(), Math.min(W - half(), x)));
      const serve = () =>
        balls.push({ x: px, y: PY - R - 1, a: Math.random() - 0.5, wait: 0.7 });
      const speed = () => Math.min(380 + level * 25, 500);
      function build() {
        bricks = [];
        for (let r = 0; r < 5; r++)
          for (let c = 0; c < COLS; c++)
            // every level has its own pattern: full, chessboard, columns, pyramid
            if (
              [true, (r + c) % 2 === 0, c % 3 !== 2, c >= r && c < COLS - r][
                level % 4
              ]
            )
              bricks.push({ x: c * BW, y: TOP + r * BH, h: HUES[r] });
      }
      build();
      serve();
      function broke(b) {
        pts(10);
        beep("brick");
        if (rnd(5) === 0)
          gifts.push({ x: b.x + BW / 2, y: b.y + BH / 2, e: GIFTS[rnd(3)] });
      }
      function gift(e) {
        beep("bonus");
        pts(5);
        if (e === "↔️") wide = 12;
        else if (e === "🔥") fire = 6;
        else if (balls.length < 6) {
          const b = balls[0] || { x: px, y: PY - R - 1 };
          for (const a of [-0.6, 0.6])
            balls.push({ x: b.x, y: b.y, vx: 0, vy: 0, a, wait: 0 });
        }
        place(px);
      }
      // the ball starts (or leaves the board) at angle a from straight up
      const launch = (b) => {
        b.vx = Math.sin(b.a) * speed();
        b.vy = -Math.cos(b.a) * speed();
        b.a = null;
      };
      function ballStep(b, dt) {
        if (b.wait > 0) {
          b.wait -= dt;
          b.x = px;
          b.y = PY - R - 1;
          return true;
        }
        if (b.a !== null) launch(b);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < R) ((b.x = R), (b.vx = Math.abs(b.vx)));
        if (b.x > W - R) ((b.x = W - R), (b.vx = -Math.abs(b.vx)));
        if (b.y < R) ((b.y = R), (b.vy = Math.abs(b.vy)));
        // the board: the place of the hit gives the new angle, never flat
        if (
          b.vy > 0 &&
          b.y > PY - R &&
          b.y < PY + 14 &&
          Math.abs(b.x - px) < half() + R
        ) {
          b.a = Math.max(-1, Math.min(1, (b.x - px) / half()));
          b.y = PY - R;
          launch(b);
          beep("hit");
        }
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
      return {
        move: (x) => place(x),
        step(dt) {
          if (held.has("left")) place(px - 480 * dt);
          if (held.has("right")) place(px + 480 * dt);
          wide -= dt;
          fire -= dt;
          balls = balls.filter((b) => ballStep(b, dt));
          gifts = gifts.filter((f) => {
            f.y += 130 * dt;
            if (f.y > PY - 12 && f.y < H && Math.abs(f.x - px) < half() + 14) {
              gift(f.e);
              return false;
            }
            return f.y < H + 20;
          });
          if (!balls.length) {
            beep("miss");
            serve();
          }
          if (!bricks.length) {
            level++;
            pts(50);
            beep("bonus");
            balls = [];
            gifts = [];
            build();
            serve();
          }
        },
        draw(g) {
          for (const b of bricks) {
            g.fillStyle = col(b.h);
            g.fillRect(b.x + 2, b.y + 2, BW - 4, BH - 4);
          }
          g.fillStyle = col(wide > 0 ? "--green" : "--ink");
          g.fillRect(px - half(), PY, half() * 2, 14);
          g.fillStyle = col(fire > 0 ? "--heat" : "--pe");
          for (const b of balls) disc(g, b.x, b.y, R);
          g.fillStyle = col("--ink");
          for (const f of gifts) emoji(g, f.e, f.x, f.y, 26);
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
    make({ col, pts, beep }) {
      const S = 40,
        NX = W / S,
        NY = H / S;
      const FRUIT = ["🍎", "🍓", "🍌", "🍇", "🍉"];
      const DIR = {
        left: [-1, 0],
        right: [1, 0],
        up: [0, -1],
        down: [0, 1],
      };
      let body = [
          [5, 6],
          [4, 6],
          [3, 6],
        ],
        dir = DIR.right,
        turns = [], // two quick swipes are both kept
        wait = 0,
        eaten = 0,
        food;
      const on = (x, y) => body.some((p) => p[0] === x && p[1] === y);
      function grow() {
        let x, y;
        do {
          x = rnd(NX);
          y = rnd(NY);
        } while (on(x, y));
        const star = eaten % 5 === 4;
        food = { x, y, e: star ? "🌟" : FRUIT[rnd(FRUIT.length)], star };
      }
      grow();
      return {
        swipe(d) {
          const n = DIR[d],
            c = turns.length ? turns[turns.length - 1] : dir;
          if (n[0] !== -c[0] && n !== c && turns.length < 2) turns.push(n);
        },
        step(dt) {
          wait += dt;
          if (wait < Math.max(0.13, 0.24 - eaten * 0.004)) return;
          wait = 0;
          dir = turns.shift() || dir;
          // through a wall: out on the other side
          const x = (body[0][0] + dir[0] + NX) % NX,
            y = (body[0][1] + dir[1] + NY) % NY;
          const ate = food.x === x && food.y === y;
          if (!ate) body.pop();
          const hit = body.findIndex((p) => p[0] === x && p[1] === y);
          if (hit >= 0) {
            // it bit its tail: the snake is short again, the points stay
            body = body.slice(0, Math.min(hit, 3));
            beep("miss");
          }
          body.unshift([x, y]);
          if (ate) {
            eaten++;
            pts(food.star ? 30 : 10);
            beep(food.star ? "bonus" : "eat");
            // the board is nearly full: start short again
            if (body.length > 90) body = body.slice(0, 3);
            grow();
          }
        },
        draw(g) {
          g.fillStyle = col("--ground");
          for (let x = 0; x < NX; x++)
            for (let y = x % 2; y < NY; y += 2) g.fillRect(x * S, y * S, S, S);
          g.fillStyle = col("--ink");
          emoji(g, food.e, food.x * S + S / 2, food.y * S + S / 2 + 2, 30);
          body.forEach(([x, y], i) => {
            g.fillStyle = col(i ? "--green" : "--pe");
            disc(g, x * S + S / 2, y * S + S / 2, i ? 17 : 19);
          });
          const [hx, hy] = body[0];
          for (const s of [-1, 1]) {
            const ex = hx * S + S / 2 + dir[0] * 7 + dir[1] * 7 * s,
              ey = hy * S + S / 2 + dir[1] * 7 + dir[0] * 7 * s;
            g.fillStyle = col("--snow");
            disc(g, ex, ey, 5);
            g.fillStyle = col("--deep");
            disc(g, ex, ey, 2.5);
          }
        },
      };
    },
  });

  window.Arcade = {
    list: list.map(({ k, ic, t, how }) => ({ k, ic, t, how })),
    play,
  };
})();
