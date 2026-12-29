// Mini Media program Scratch (Grade 4 Unit 6 « Coding with Scratch »): blocks to drag and connect, the stage with sprites,
// backdrops and costumes, and an engine that really runs the scripts. Loaded after shared/mediasim.js, styles in mediasim-scratch.css.
// The pictures are cut from the book's figures (shared/media/scratch/).
// Targets:
//   the top bar "sc:file" (→ "sc:new" "sc:save"), "sc:edit" (→ "sc:undo"), the project name "sc:title" (input);
//   the tabs "sc:tab:<code|costumes|sounds>"; a block category "sc:cat:<motion|looks|sound|events|control|sensing|operators|variables>";
//   a block in the palette "sc:p:<op>" (drag it; the ops are the keys of OPS below), the checkbox of answer "sc:chk:answer";
//   the script area "sc:area" (drag = move the view), a block in it "sc:b:<id>" (id = op + number in the order they were made:
//   "flag1", "move1", "move2"), the inside of a loop / if "sc:in:<id>" (else: "sc:in2:<id>"), a white box "sc:i:<id>:<0…>" (input,
//   or drop a round block on it), the empty place of a condition "sc:q:<id>:<0…>", a list on a block "sc:m:<id>:<0…>" (→ "sc:o:<value>");
//   zoom "sc:zoom:<in|out|reset>"; dropped on the palette ("sc:palette") a block is deleted; right-click → "sc:bdup" "sc:bdel";
//   the stage: "sc:flag" "sc:stop" "sc:full", a sprite on it "sc:sp:<name>" (drag it to "sc:stage"), its bubble "sc:bub:<name>",
//   the answer box "sc:ans" (input; then Enter or "sc:ansok"), the on-screen keys "sc:kb:<key>" (hold them);
//   the Sprite Pane: "sc:name" "sc:x" "sc:y" "sc:size" "sc:dir" (inputs) "sc:show" "sc:hide", a sprite "sc:s:<name>" (right-click →
//   "sc:sdup" "sc:sexport" "sc:sdel"), the bin of the chosen sprite "sc:del", Choose a Sprite "sc:addsprite", Choose a Backdrop
//   "sc:addback" (right-click on them → "sc:way:<upload|surprise|paint|library>");
//   the library: "sc:lcat:<All|Animals|…>" "sc:l:<name>" "sc:lback"; Costumes tab: "sc:cos:<n>" "sc:fliph" "sc:flipv"; Sounds: "sc:play".
// Drop rules: a block goes under the block it is dropped on, or first inside the loop it is dropped in.
// A start: {app: "scratch", sc: {title, backdrop: "Jurassic", cat: "looks", sel: 0, answer: true (its box shows on the stage),
//   sprites: [{lib: "Dinosaur4", name, x, y, dir, size, costume: 2, scripts: [[["flag"], ["repeat", 10, [["move", 10], ["next"]]]]]}]}};
//   a block = [op, value or block of each box …, [blocks inside], [blocks in else]]; without sc: a new project with the Cat.
(function () {
  "use strict";
  const M = window.MediaSim;
  if (!M) return;
  const HERE =
    typeof document !== "undefined" && document.currentScript
      ? document.currentScript.src.replace(/[^/]*$/, "")
      : "";
  const file = (f) => `${HERE}media/scratch/${f}`;
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const sv = (body, vb = "0 0 24 24") =>
    `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const L =
    'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const FLAG = sv(
    '<path d="M5 22V3" stroke="#45993d" stroke-width="2.6" stroke-linecap="round"/><path d="M5 4c5-3 8 3 15 0v10c-7 3-10-3-15 0z" fill="#4cbf56" stroke="#45993d" stroke-width="1.4"/>',
  );
  const STOP = sv(
    '<path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z" fill="#ec5959" stroke="#b84848" stroke-width="1.4"/>',
  );
  const CAT = sv(
    `<path d="M4 4l4 3h8l4-3v10a8 7 0 0 1-16 0z" fill="currentColor"/><circle cx="9" cy="12" r="1.3" fill="#855cd6"/><circle cx="15" cy="12" r="1.3" fill="#855cd6"/>`,
  );
  // drawn, not the real logo: an orange square with two blocks
  const APPIC = sv(
    '<rect x="2" y="2" width="20" height="20" rx="5" fill="#ff8c1a"/><path d="M6 6h3l1 1.5h2L13 6h5v5h-5l-1 1.5h-2L9 11H6z" fill="#fff"/><path d="M6 13h3l1 1.5h2l1-1.5h3v5h-3l-1 1.5h-2L9 18H6z" fill="#ffe0bd"/>',
  );

  /* ---------- the blocks ---------- */
  const CATS = {
    motion: "Motion",
    looks: "Looks",
    sound: "Sound",
    events: "Events",
    control: "Control",
    sensing: "Sensing",
    operators: "Operators",
    variables: "Variables",
  };
  // op: [category, shape, text, what is in the boxes at first]
  // shapes: hat, stack, cap (nothing goes under it), c (a mouth), cc (two mouths), ccap (a mouth, nothing under it), rep, bool
  // boxes: %n number, %s text, %q a condition, %m:<list> a list to choose from
  const OPS = {
    move: ["motion", "stack", "move %n steps", [10]],
    turnr: ["motion", "stack", "turn ↻ %n degrees", [15]],
    turnl: ["motion", "stack", "turn ↺ %n degrees", [15]],
    goto: ["motion", "stack", "go to %m:place", ["random position"]],
    gotoxy: ["motion", "stack", "go to x: %n y: %n", [0, 0]],
    glide: ["motion", "stack", "glide %n secs to x: %n y: %n", [1, 0, 0]],
    point: ["motion", "stack", "point in direction %n %m:dir", [90, ""]],
    changex: ["motion", "stack", "change x by %n", [10]],
    setx: ["motion", "stack", "set x to %n", [0]],
    changey: ["motion", "stack", "change y by %n", [10]],
    sety: ["motion", "stack", "set y to %n", [0]],
    bounce: ["motion", "stack", "if on edge, bounce", []],
    sayfor: ["looks", "stack", "say %s for %n seconds", ["Hello!", 2]],
    say: ["looks", "stack", "say %s", ["Hello!"]],
    thinkfor: ["looks", "stack", "think %s for %n seconds", ["Hmm...", 2]],
    think: ["looks", "stack", "think %s", ["Hmm..."]],
    costume: ["looks", "stack", "switch costume to %m:costume", [null]],
    next: ["looks", "stack", "next costume", []],
    backdrop: ["looks", "stack", "switch backdrop to %m:backdrop", [null]],
    nextback: ["looks", "stack", "next backdrop", []],
    changesize: ["looks", "stack", "change size by %n", [10]],
    setsize: ["looks", "stack", "set size to %n %", [100]],
    show: ["looks", "stack", "show", []],
    hide: ["looks", "stack", "hide", []],
    playuntil: ["sound", "stack", "play sound %m:sound until done", [null]],
    play: ["sound", "stack", "start sound %m:sound", [null]],
    flag: ["events", "hat", "when ⚑ clicked", []],
    keyhat: ["events", "hat", "when %m:key key pressed", ["space"]],
    spritehat: ["events", "hat", "when this sprite clicked", []],
    wait: ["control", "stack", "wait %n seconds", [1]],
    repeat: ["control", "c", "repeat %n", [10]],
    forever: ["control", "ccap", "forever", []],
    if: ["control", "c", "if %q then", [null]],
    ifelse: ["control", "cc", "if %q then", [null]],
    until: ["control", "c", "repeat until %q", [null]],
    stop: ["control", "cap", "stop %m:stop", ["all"]],
    touching: ["sensing", "bool", "touching %m:touch ?", ["mouse-pointer"]],
    ask: ["sensing", "stack", "ask %s and wait", ["What's your name?"]],
    answer: ["sensing", "rep", "answer", []],
    key: ["sensing", "bool", "key %m:key pressed?", ["space"]],
    mousedown: ["sensing", "bool", "mouse down?", []],
    mousex: ["sensing", "rep", "mouse x", []],
    mousey: ["sensing", "rep", "mouse y", []],
    add: ["operators", "rep", "%n + %n", ["", ""]],
    sub: ["operators", "rep", "%n - %n", ["", ""]],
    mul: ["operators", "rep", "%n * %n", ["", ""]],
    div: ["operators", "rep", "%n / %n", ["", ""]],
    random: ["operators", "rep", "pick random %n to %n", [1, 10]],
    gt: ["operators", "bool", "%s > %s", ["", 50]],
    lt: ["operators", "bool", "%s < %s", ["", 50]],
    eq: ["operators", "bool", "%s = %s", ["", 50]],
    and: ["operators", "bool", "%q and %q", [null, null]],
    or: ["operators", "bool", "%q or %q", [null, null]],
    not: ["operators", "bool", "not %q", [null]],
    join: ["operators", "rep", "join %s %s", ["apple ", "banana"]],
    var: ["variables", "rep", "my variable", []],
    setvar: ["variables", "stack", "set my variable to %s", [0]],
    changevar: ["variables", "stack", "change my variable by %n", [1]],
  };
  const shape = (b) => OPS[b.op][1];
  const isRep = (b) => shape(b) === "rep" || shape(b) === "bool";
  const isC = (b) => /^c/.test(shape(b)) && shape(b) !== "cap";
  const isCap = (b) => shape(b) === "cap" || shape(b) === "ccap";
  const parts = (op) => OPS[op][2].split(/(%(?:m:\w+|[nsq]))/).filter(Boolean);
  const slots = (op) =>
    parts(op)
      .filter((p) => /^%[nsqm]/.test(p) && p.length > 1)
      .map((p) => p.slice(1));
  const KEYS = [
    "space",
    "up arrow",
    "down arrow",
    "right arrow",
    "left arrow",
    "any",
    "a",
    "b",
    "c",
    "d",
    "s",
    "w",
  ];
  const DIRS = [
    [0, "↑"],
    [45, "↗"],
    [90, "→"],
    [135, "↘"],
    [180, "↓"],
    [-135, "↙"],
    [-90, "←"],
    [-45, "↖"],
  ];

  /* ---------- the library ---------- */
  // cos: [name, picture, width, height on the stage (480 × 360), upside down]
  const LIB = {
    Cat: {
      as: "Sprite1",
      tags: ["Animals"],
      snd: "Meow",
      cos: [["costume1", "cat-a", 96, 100]],
    },
    "Cat 2": {
      tags: ["Animals"],
      snd: "Meow",
      cos: [["cat 2", "cat-2", 118, 64]],
    },
    "Cat Flying": {
      tags: ["Animals"],
      snd: "Meow",
      cos: [["cat flying-a", "cat-flying", 130, 84]],
    },
    Bear: {
      tags: ["Animals"],
      cos: [
        ["bear-a", "bear-a", 151, 110],
        ["bear-b", "bear-b", 176, 95],
      ],
    },
    Dinosaur4: {
      tags: ["Animals"],
      cos: [
        ["dinosaur4-a", "dinosaur4-a", 109, 140],
        ["dinosaur4-b", "dinosaur4-b", 143, 140],
        ["dinosaur4-c", "dinosaur4-c", 109, 140],
        ["dinosaur4-d", "dinosaur4-d", 125, 156],
      ],
    },
    Mouse1: {
      tags: ["Animals"],
      cos: [
        ["mouse1-a", "mouse1-a", 101, 60],
        ["mouse1-b", "mouse1-a", 101, 60, true],
      ],
    },
    Octopus: {
      tags: ["Animals"],
      cos: [
        ["octopus-a", "octopus-a", 106, 140],
        ["octopus-d", "octopus-d", 116, 140],
        ["octopus-e", "octopus-e", 111, 140],
      ],
    },
    Fish: { tags: ["Animals"], cos: [["fish-a", "fish-a", 104, 60]] },
    Diver1: { tags: ["People"], cos: [["diver1-a", "diver1-a", 160, 80]] },
  };
  const BACK = {
    Jurassic: ["Outdoors", "jurassic.jpg"],
    Light: ["Patterns", "light.jpg"],
    "Underwater 1": ["Underwater", "underwater.jpg"],
    "Blue Sky": ["Outdoors", "bluesky.jpg"],
  };
  const LCATS = {
    sprite: ["All", "Animals", "People"],
    back: ["All", "Outdoors", "Underwater", "Patterns"],
  };

  /* ---------- a project ---------- */
  const mkBlock = (sp, op, args) => {
    sp.n[op] = (sp.n[op] || 0) + 1;
    const b = { id: op + sp.n[op], op, a: [] };
    OPS[op][3].forEach((d, i) => (b.a[i] = args && i in args ? args[i] : d));
    if (isC(b)) b.sub = [];
    if (shape(b) === "cc") b.sub2 = [];
    return b;
  };
  // ["repeat", 10, [["move", 10]]] → a block
  function parse(sp, d) {
    const [op, ...rest] = d;
    if (!OPS[op]) throw new Error("Scratch: no block " + op);
    const b = mkBlock(sp, op);
    // the little arrow list of « point in direction » is not a value
    const n = op === "point" ? 1 : OPS[op][3].length;
    for (let i = 0; i < n && i < rest.length; i++)
      b.a[i] = Array.isArray(rest[i]) ? parse(sp, rest[i]) : rest[i];
    if (b.sub) b.sub = (rest[n] || []).map((x) => parse(sp, x));
    if (b.sub2) b.sub2 = (rest[n + 1] || []).map((x) => parse(sp, x));
    return b;
  }
  const height = (list) =>
    list.reduce(
      (h, b) =>
        h +
        (shape(b) === "hat" ? 38 : 27) +
        (b.sub ? Math.max(16, height(b.sub)) + 13 : 0) +
        (b.sub2 ? Math.max(16, height(b.sub2)) + 27 : 0),
      0,
    );
  function freeName(s, base) {
    const has = (n) => s.sprites.some((x) => x.name === n);
    if (!has(base)) return base;
    const stem = base.replace(/\d+$/, "");
    let n = 2;
    while (has(stem + n)) n++;
    return stem + n;
  }
  function addSprite(s, o) {
    const def = LIB[o.lib] || LIB.Cat;
    const sp = {
      name: freeName(s, o.name || def.as || o.lib),
      lib: o.lib,
      snd: def.snd || "pop",
      cos: def.cos.map(([n, f, w, h, fv]) => ({ n, f, w, h, fv: !!fv })),
      ci: (o.costume || 1) - 1,
      x: o.x || 0,
      y: o.y || 0,
      dir: o.dir ?? 90,
      size: o.size || 100,
      vis: o.show !== false,
      n: {},
      scripts: [],
      bub: null,
    };
    let y = 14;
    (o.scripts || []).forEach((list) => {
      const blocks = list.map((d) => parse(sp, d));
      sp.scripts.push({ x: 14, y, blocks });
      y += height(blocks) + 18;
    });
    s.sprites.push(sp);
    return sp;
  }
  function project(o) {
    o = o || {};
    const s = {
      title: o.title || "Untitled",
      sprites: [],
      sel: 0,
      backs: ["backdrop1"],
      back: "backdrop1",
      tab: "code",
      cat: o.cat || "motion",
      zoom: o.zoom || 1,
      pan: { x: 0, y: 0 },
      lib: null,
      full: false,
      showAns: !!o.answer,
      answer: "",
      vars: 0,
      showVar: false,
      ask: null,
      threads: [],
      keys: new Set(),
      mouse: { x: 0, y: 0, down: false },
      now: 0,
      undo: [],
      rnd: Math.random,
      sound: null,
    };
    if (o.backdrop) {
      s.backs.push(o.backdrop);
      s.back = o.backdrop;
    }
    (o.sprites || [{ lib: "Cat" }]).forEach((x) => addSprite(s, x));
    s.sel = Math.min(o.sel || 0, s.sprites.length - 1);
    return s;
  }
  const cur = (s) => s.sprites[s.sel];

  /* ---------- finding and moving blocks ---------- */
  // where a block is: {list, i} (in a script or a mouth) or {owner, slot} (in a box of another block), and its script
  function where(sp, id) {
    const inBlock = (b, script) => {
      for (let k = 0; k < b.a.length; k++) {
        const v = b.a[k];
        if (v && v.op) {
          if (v.id === id) return { b: v, owner: b, slot: k, script };
          const r = inBlock(v, script);
          if (r) return r;
        }
      }
      for (const l of [b.sub, b.sub2]) {
        const r = l && inList(l, script);
        if (r) return r;
      }
      return null;
    };
    const inList = (list, script) => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === id) return { b: list[i], list, i, script };
        const r = inBlock(list[i], script);
        if (r) return r;
      }
      return null;
    };
    for (const sc of sp.scripts) {
      const r = inList(sc.blocks, sc);
      if (r) return r;
    }
    return null;
  }
  const holds = (list, id) =>
    list.some(
      (b) =>
        b.id === id ||
        holds(
          b.a.filter((v) => v && v.op),
          id,
        ) ||
        (b.sub && holds(b.sub, id)) ||
        (b.sub2 && holds(b.sub2, id)),
    );
  // takes a block out, with everything under it (a block in a box comes alone)
  function takeOut(sp, id) {
    const w = where(sp, id);
    if (!w) return null;
    if (w.owner) {
      w.owner.a[w.slot] = OPS[w.owner.op][3][w.slot];
      return [w.b];
    }
    const out = w.list.splice(w.i);
    sp.scripts = sp.scripts.filter((x) => x.blocks.length);
    return out;
  }
  const fits = (type, b) => (type === "q" ? shape(b) === "bool" : isRep(b));
  // puts blocks where they were dropped; at = the place on the script area when they don't connect to anything
  function putIn(sp, blocks, to, at) {
    const loose = (list, p) =>
      list.length && sp.scripts.push({ x: p.x, y: p.y, blocks: list });
    const t = String(to || "").split(":");
    const w = t[0] === "sc" && t[2] && where(sp, t[2]);
    const first = blocks[0];
    if (!w) return loose(blocks, at);
    if (isRep(first)) {
      let b = w.b,
        k = -1;
      const sl = slots(b.op);
      if ((t[1] === "i" || t[1] === "q") && fits(sl[+t[3]], first)) k = +t[3];
      else
        k = sl.findIndex(
          (x, i) => !/^m/.test(x) && fits(x, first) && !(b.a[i] && b.a[i].op),
        );
      if (k < 0) return loose(blocks, at);
      const was = b.a[k];
      b.a[k] = first;
      if (was && was.op) loose([was], { x: at.x + 30, y: at.y + 34 });
      return;
    }
    if (shape(first) === "hat") return loose(blocks, at);
    if (t[1] === "in" || t[1] === "in2") {
      const list = t[1] === "in" ? w.b.sub : w.b.sub2;
      if (!list) return loose(blocks, at);
      const rest = list.splice(0);
      list.push(...blocks);
      if (isCap(blocks[blocks.length - 1])) loose(rest, at);
      else list.push(...rest);
      return;
    }
    // on a block (or on a box of it): under it. A block in a box stands for the block that holds it
    let v = w;
    while (v && v.owner) v = where(sp, v.owner.id);
    if (!v || isCap(v.b)) return loose(blocks, at);
    const rest = v.list.splice(v.i + 1);
    v.list.push(...blocks);
    if (rest.length && isCap(blocks[blocks.length - 1]))
      loose(rest, { x: at.x + 20, y: at.y + 60 });
    else v.list.push(...rest);
  }
  function copyBlock(sp, b) {
    const n = mkBlock(sp, b.op);
    n.a = b.a.map((v) => (v && v.op ? copyBlock(sp, v) : v));
    if (b.sub) n.sub = b.sub.map((x) => copyBlock(sp, x));
    if (b.sub2) n.sub2 = b.sub2.map((x) => copyBlock(sp, x));
    return n;
  }
  const snap = (s) => {
    s.undo.push(
      JSON.stringify({
        sprites: s.sprites.map((x) => ({ ...x, bub: null })),
        sel: s.sel,
      }),
    );
    if (s.undo.length > 30) s.undo.shift();
  };

  /* ---------- running the scripts ---------- */
  const HALT = { halt: true };
  const num = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };
  const rad = (d) => (d * Math.PI) / 180;
  const wrapDir = (d) => {
    d = ((d % 360) + 360) % 360;
    return d > 180 ? d - 360 : d;
  };
  // Scratch compares numbers as numbers and words as words (big and small letters are the same)
  function cmp(a, b) {
    const na = Number(a),
      nb = Number(b);
    const blank = (x) => String(x).trim() === "";
    if (!blank(a) && !blank(b) && !Number.isNaN(na) && !Number.isNaN(nb))
      return na - nb;
    const x = String(a).toLowerCase(),
      y = String(b).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  }
  function half(sp) {
    const c = sp.cos[sp.ci],
      k = sp.size / 200,
      r = rad(sp.dir - 90),
      co = Math.abs(Math.cos(r)),
      si = Math.abs(Math.sin(r));
    return { w: (c.w * co + c.h * si) * k, h: (c.w * si + c.h * co) * k };
  }
  function place(sp, x, y) {
    const h = half(sp);
    const mx = 240 + Math.max(0, h.w - 15),
      my = 180 + Math.max(0, h.h - 15);
    sp.x = Math.max(-mx, Math.min(mx, x));
    sp.y = Math.max(-my, Math.min(my, y));
  }
  const edges = (sp) => {
    const h = half(sp);
    return {
      left: 240 + sp.x - h.w,
      right: 240 - sp.x - h.w,
      top: 180 - sp.y - h.h,
      bottom: 180 + sp.y - h.h,
    };
  };
  function bounce(sp) {
    const e = edges(sp);
    const near = Object.keys(e).sort((a, b) => e[a] - e[b])[0];
    if (e[near] > 0) return;
    let dx = Math.sin(rad(sp.dir)),
      dy = Math.cos(rad(sp.dir));
    if (near === "left") dx = Math.max(0.2, Math.abs(dx));
    if (near === "right") dx = -Math.max(0.2, Math.abs(dx));
    if (near === "top") dy = -Math.max(0.2, Math.abs(dy));
    if (near === "bottom") dy = Math.max(0.2, Math.abs(dy));
    sp.dir = wrapDir(Math.round((Math.atan2(dx, dy) * 180) / Math.PI));
    const f = edges(sp);
    if (f.left < 0) sp.x -= f.left;
    if (f.right < 0) sp.x += f.right;
    if (f.top < 0) sp.y += f.top;
    if (f.bottom < 0) sp.y -= f.bottom;
  }
  function touching(s, sp, what) {
    if (!sp.vis) return false;
    const h = half(sp);
    if (what === "edge") return Object.values(edges(sp)).some((v) => v <= 0);
    if (what === "mouse-pointer")
      return (
        Math.abs(s.mouse.x - sp.x) < h.w && Math.abs(s.mouse.y - sp.y) < h.h
      );
    return s.sprites.some((o) => {
      if (o === sp || o.name !== what || !o.vis) return false;
      const g = half(o);
      return (
        Math.abs(o.x - sp.x) < (h.w + g.w) * 0.8 &&
        Math.abs(o.y - sp.y) < (h.h + g.h) * 0.8
      );
    });
  }
  function value(s, sp, v) {
    if (v == null) return false;
    if (!v.op) return v;
    const g = (i) => value(s, sp, v.a[i]);
    switch (v.op) {
      case "answer":
        return s.answer;
      case "var":
        return s.vars;
      case "touching":
        return touching(s, sp, v.a[0]);
      case "key":
        return v.a[0] === "any" ? s.keys.size > 0 : s.keys.has(v.a[0]);
      case "mousedown":
        return s.mouse.down;
      case "mousex":
        return Math.round(s.mouse.x);
      case "mousey":
        return Math.round(s.mouse.y);
      case "add":
        return +(num(g(0)) + num(g(1))).toFixed(10);
      case "sub":
        return +(num(g(0)) - num(g(1))).toFixed(10);
      case "mul":
        return +(num(g(0)) * num(g(1))).toFixed(10);
      case "div":
        return num(g(0)) / num(g(1));
      case "random": {
        const a = num(g(0)),
          b = num(g(1)),
          lo = Math.min(a, b),
          hi = Math.max(a, b);
        return Number.isInteger(a) && Number.isInteger(b)
          ? lo + Math.floor(s.rnd() * (hi - lo + 1))
          : lo + s.rnd() * (hi - lo);
      }
      case "gt":
        return cmp(g(0), g(1)) > 0;
      case "lt":
        return cmp(g(0), g(1)) < 0;
      case "eq":
        return cmp(g(0), g(1)) === 0;
      case "and":
        return !!g(0) && !!g(1);
      case "or":
        return !!g(0) || !!g(1);
      case "not":
        return !g(0);
      case "join":
        return String(g(0)) + String(g(1));
    }
    return "";
  }
  function* runList(s, sp, list, T) {
    for (const b of list.slice()) yield* exec(s, sp, b, T);
  }
  function* pause(s, sec) {
    const end = s.now + Math.max(0, sec) * 1000;
    do yield;
    while (s.now < end);
  }
  function* exec(s, sp, b, T) {
    const v = (i) => value(s, sp, b.a[i]);
    const go = (d) => {
      place(
        sp,
        sp.x + d * Math.sin(rad(sp.dir)),
        sp.y + d * Math.cos(rad(sp.dir)),
      );
    };
    switch (b.op) {
      case "move":
        return go(num(v(0)));
      case "turnr":
        sp.dir = wrapDir(sp.dir + num(v(0)));
        return;
      case "turnl":
        sp.dir = wrapDir(sp.dir - num(v(0)));
        return;
      case "goto":
        if (b.a[0] === "mouse-pointer") place(sp, s.mouse.x, s.mouse.y);
        else
          place(
            sp,
            Math.round(s.rnd() * 440 - 220),
            Math.round(s.rnd() * 320 - 160),
          );
        return;
      case "gotoxy":
        return place(sp, num(v(0)), num(v(1)));
      case "glide": {
        const t0 = s.now,
          ms = Math.max(1, num(v(0)) * 1000),
          x0 = sp.x,
          y0 = sp.y,
          x1 = num(v(1)),
          y1 = num(v(2));
        for (;;) {
          yield;
          const k = Math.min(1, (s.now - t0) / ms);
          place(sp, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k);
          if (k >= 1) return;
        }
      }
      case "point":
        sp.dir = wrapDir(num(v(0)));
        return;
      case "changex":
        return place(sp, sp.x + num(v(0)), sp.y);
      case "setx":
        return place(sp, num(v(0)), sp.y);
      case "changey":
        return place(sp, sp.x, sp.y + num(v(0)));
      case "sety":
        return place(sp, sp.x, num(v(0)));
      case "bounce":
        return bounce(sp);
      case "say":
      case "think": {
        const t = String(v(0));
        sp.bub = t === "" ? null : { t, think: b.op === "think" };
        return;
      }
      case "sayfor":
      case "thinkfor": {
        const bub = { t: String(v(0)), think: b.op === "thinkfor" };
        sp.bub = bub;
        yield* pause(s, num(v(1)));
        if (sp.bub === bub) sp.bub = null;
        return;
      }
      case "costume": {
        const i = sp.cos.findIndex((c) => c.n === b.a[0]);
        sp.ci = i < 0 ? sp.ci : i;
        return;
      }
      case "next":
        sp.ci = (sp.ci + 1) % sp.cos.length;
        return;
      case "backdrop":
        if (s.backs.includes(b.a[0])) s.back = b.a[0];
        return;
      case "nextback":
        s.back = s.backs[(s.backs.indexOf(s.back) + 1) % s.backs.length];
        return;
      case "changesize":
        sp.size = Math.max(5, Math.min(400, sp.size + num(v(0))));
        return;
      case "setsize":
        sp.size = Math.max(5, Math.min(400, num(v(0))));
        return;
      case "show":
        sp.vis = true;
        return;
      case "hide":
        sp.vis = false;
        return;
      case "play":
        if (s.sound) s.sound(b.a[0] || sp.snd);
        return;
      case "playuntil":
        if (s.sound) s.sound(b.a[0] || sp.snd);
        yield* pause(s, 0.7);
        return;
      case "wait":
        return yield* pause(s, num(v(0)));
      case "repeat":
        for (let n = Math.round(num(v(0))); n > 0; n--) {
          yield* runList(s, sp, b.sub, T);
          yield;
        }
        return;
      case "forever":
        for (;;) {
          yield* runList(s, sp, b.sub, T);
          yield;
        }
      case "until":
        while (!value(s, sp, b.a[0])) {
          yield* runList(s, sp, b.sub, T);
          yield;
        }
        return;
      case "if":
        if (value(s, sp, b.a[0])) yield* runList(s, sp, b.sub, T);
        return;
      case "ifelse":
        yield* runList(s, sp, value(s, sp, b.a[0]) ? b.sub : b.sub2, T);
        return;
      case "stop":
        if (b.a[0] === "all") stopAll(s);
        throw HALT;
      case "ask": {
        while (s.ask) yield; // another sprite is still asking
        const q = { sp, t: String(v(0)), v: "" };
        s.ask = q;
        const bub = { t: q.t };
        sp.bub = bub;
        while (s.ask === q) yield;
        if (sp.bub === bub) sp.bub = null;
        return;
      }
      case "setvar":
        s.vars = v(0);
        return;
      case "changevar":
        s.vars = num(s.vars) + num(v(0));
        return;
    }
  }
  function start(s, sp, script) {
    s.threads = s.threads.filter((t) => t.script !== script);
    const T = { sp, script };
    T.gen = runList(s, sp, script.blocks, T);
    s.threads.push(T);
  }
  function stopAll(s) {
    s.threads = [];
    s.ask = null;
    s.sprites.forEach((x) => (x.bub = null));
  }
  function fire(s, op, test) {
    s.sprites.forEach((sp) =>
      sp.scripts.forEach((sc) => {
        if (sc.blocks[0].op === op && (!test || test(sp, sc.blocks[0])))
          start(s, sp, sc);
      }),
    );
  }
  const greenFlag = (s) => {
    stopAll(s);
    fire(s, "flag");
  };
  function keyDown(s, k) {
    if (s.keys.has(k)) return;
    s.keys.add(k);
    fire(s, "keyhat", (sp, b) => b.a[0] === k || b.a[0] === "any");
  }
  function submit(s) {
    if (!s.ask) return;
    s.answer = s.ask.v;
    s.ask = null;
  }
  // one picture of the film (Scratch makes 30 in a second)
  function tick(s, dt) {
    s.now += dt;
    for (const T of s.threads.slice()) {
      if (!s.threads.includes(T)) continue; // stopped by another script
      let done;
      try {
        done = T.gen.next().done;
      } catch (e) {
        if (e !== HALT) throw e;
        done = true;
      }
      if (done) s.threads = s.threads.filter((x) => x !== T);
    }
  }

  /* ---------- sounds (made here, no files) ---------- */
  let AC = null;
  function beep(name) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
      const t = AC.currentTime,
        o = AC.createOscillator(),
        g = AC.createGain(),
        f = AC.createBiquadFilter();
      o.connect(f).connect(g).connect(AC.destination);
      f.type = "lowpass";
      if (name === "Meow") {
        o.type = "sawtooth";
        o.frequency.setValueAtTime(420, t);
        o.frequency.linearRampToValueAtTime(760, t + 0.18);
        o.frequency.linearRampToValueAtTime(380, t + 0.6);
        f.frequency.setValueAtTime(700, t);
        f.frequency.linearRampToValueAtTime(2200, t + 0.2);
        f.frequency.linearRampToValueAtTime(600, t + 0.6);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.2, t + 0.08);
        g.gain.linearRampToValueAtTime(0, t + 0.62);
        o.start(t);
        o.stop(t + 0.65);
      } else {
        o.frequency.setValueAtTime(320, t);
        o.frequency.exponentialRampToValueAtTime(900, t + 0.07);
        f.frequency.value = 3000;
        g.gain.setValueAtTime(0.25, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        o.start(t);
        o.stop(t + 0.13);
      }
    } catch (e) {}
  }
  function speak(t) {
    try {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "en-US";
      u.rate = 0.9;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- drawing the blocks ---------- */
  const listOf = (s, sp, type) =>
    ({
      costume: sp ? sp.cos.map((c) => c.n) : ["costume1"],
      backdrop: s ? s.backs : ["backdrop1"],
      sound: [sp ? sp.snd : "Meow"],
      key: KEYS,
      place: ["random position", "mouse-pointer"],
      touch: [
        "mouse-pointer",
        "edge",
        ...(s ? s.sprites.filter((x) => x !== sp).map((x) => x.name) : []),
      ],
      stop: ["all", "this script"],
    })[type];
  const chars = (v) => Math.max(1, String(v ?? "").length) + 0.6;
  const word = (t) =>
    esc(t)
      .replace("⚑", `<span class="sc-fl">${FLAG}</span>`)
      .replace(/[↻↺]/, (x) => `<span class="sc-tu">${x}</span>`);
  function rowHTML(b, o) {
    let k = -1;
    return parts(b.op)
      .map((p) => {
        if (!/^%./.test(p) || p === "% ")
          return p.trim() ? `<span>${word(p.trim())}</span>` : "";
        const i = ++k,
          v = b.a[i],
          type = p.slice(1);
        if (v && v.op) return blockHTML(v, o);
        if (type === "q")
          return `<span class="sc-hex"${o.live ? ` data-t="sc:q:${b.id}:${i}"` : ""}></span>`;
        if (/^m/.test(type)) {
          const m = type.slice(2);
          const lab = m === "dir" ? "" : (v ?? listOf(o.s, o.sp, m)[0]);
          return `<span class="sc-menu"${o.live ? ` data-t="sc:m:${b.id}:${i}"` : ""}>${esc(lab)}<i>▾</i></span>`;
        }
        return o.live
          ? `<input class="sc-in" data-t="sc:i:${b.id}:${i}" value="${esc(v)}" style="width:${chars(v)}ch"${type === "n" ? ' inputmode="text"' : ""} autocomplete="off" spellcheck="false">`
          : `<span class="sc-val">${esc(v) || "&nbsp;&nbsp;"}</span>`;
      })
      .join("");
  }
  // o: {live: in the script area, pal: in the palette, s, sp}
  function blockHTML(b, o) {
    const [cat, sh] = OPS[b.op];
    const t = o.live
      ? ` data-t="sc:b:${b.id}" data-drag`
      : o.pal
        ? ` data-t="sc:p:${b.op}" data-drag`
        : "";
    if (isRep(b))
      return `<span class="sc-b sc-${sh} k-${cat}"${t}>${rowHTML(b, o)}</span>`;
    const hit =
      o.live && o.last === b && !isCap(b) ? `<i class="sc-hit"></i>` : "";
    if (!isC(b))
      return `<div class="sc-b sc-${sh} k-${cat}"${t}>${hit}${rowHTML(b, o)}</div>`;
    const mouth = (list, n) =>
      `<div class="sc-mouth"${o.live ? ` data-t="sc:${n}:${b.id}"` : ""}>${(list || []).map((x) => blockHTML(x, { ...o, last: null })).join("")}</div>`;
    return `<div class="sc-b sc-c sc-${sh} k-${cat}"${t}>${hit}<div class="sc-row">${rowHTML(b, o)}</div>${mouth(b.sub, "in")}${b.sub2 ? `<div class="sc-row"><span>else</span></div>${mouth(b.sub2, "in2")}` : ""}<div class="sc-foot">${/repeat|forever|until/.test(b.op) ? "⤴" : ""}</div></div>`;
  }
  const sample = (op) => {
    const b = { id: "", op, a: OPS[op][3].slice() };
    if (isC(b)) b.sub = [];
    if (shape(b) === "cc") b.sub2 = [];
    return b;
  };

  /* ---------- drawing the window ---------- */
  const cosImg = (c) =>
    `<img src="${file(c.f + ".png")}" alt="" draggable="false" style="${flips(c)}">`;
  const flips = (c) =>
    c.fh || c.fv ? `transform:scale(${c.fh ? -1 : 1},${c.fv ? -1 : 1})` : "";
  const backCss = (b) =>
    BACK[b] ? `background-image:url('${file(BACK[b][1])}')` : "";
  const AW = 360, // the script area
    AH = 406;
  const spStyle = (sp) => {
    const c = sp.cos[sp.ci],
      w = (c.w * sp.size) / 100,
      h = (c.h * sp.size) / 100;
    return `left:${240 + sp.x - w / 2}px;top:${180 - sp.y - h / 2}px;width:${w}px;height:${h}px;transform:rotate(${sp.dir - 90}deg);${sp.vis ? "" : "display:none"}`;
  };
  const bubStyle = (sp) => {
    if (!sp.bub || !sp.vis) return "display:none";
    const h = half(sp);
    const right = sp.x + h.w < 90;
    const y = Math.max(4, Math.min(290, 180 - sp.y - h.h - 34));
    return right
      ? `left:${Math.max(4, 240 + sp.x + h.w * 0.6)}px;top:${y}px`
      : `right:${Math.max(4, 240 - sp.x + h.w * 0.6)}px;top:${y}px`;
  };
  function stageHTML(s, k) {
    return `<div class="sc-stage" data-t="sc:stage" style="width:${480 * k}px;height:${360 * k}px"><div class="sc-world" style="transform:scale(${k});${backCss(s.back)}">${s.sprites
      .map(
        (sp) =>
          `<div class="sc-sp" data-t="sc:sp:${esc(sp.name)}" data-drag style="${spStyle(sp)}">${cosImg(sp.cos[sp.ci])}</div>`,
      )
      .join("")}${s.sprites
      .map(
        (sp) =>
          `<div class="sc-bub${sp.bub && sp.bub.think ? " think" : ""}" data-t="sc:bub:${esc(sp.name)}" style="${bubStyle(sp)}">${esc(sp.bub ? sp.bub.t : "")}</div>`,
      )
      .join(
        "",
      )}<div class="sc-mons">${s.showAns ? `<div>answer <b class="sc-mans">${esc(s.answer)}</b></div>` : ""}${s.showVar ? `<div>my variable <b class="sc-mvar">${esc(s.vars)}</b></div>` : ""}</div><div class="sc-ask${s.ask ? "" : " off"}"><input data-t="sc:ans" value="${esc(s.ask ? s.ask.v : "")}" autocomplete="off" spellcheck="false"><b data-t="sc:ansok">✓</b></div></div></div>`;
  }
  const usesKeys = (s) =>
    s.sprites.some((sp) => /"op":"key(hat)?"/.test(JSON.stringify(sp.scripts)));
  const keypad = (cls) =>
    `<div class="sc-pad ${cls}">${[
      ["up arrow", "↑"],
      ["left arrow", "←"],
      ["down arrow", "↓"],
      ["right arrow", "→"],
      ["space", "space"],
    ]
      .map(
        ([k, l]) =>
          `<b class="kb-${k.split(" ")[0]}" data-t="sc:kb:${k}" data-kb="${k}">${l}</b>`,
      )
      .join("")}</div>`;
  const stageBar = (s) =>
    `<div class="sc-sbar"><b class="sc-go${s.threads.length ? " on" : ""}" data-t="sc:flag" title="Go">${FLAG}</b><b class="sc-st${s.threads.length ? " on" : ""}" data-t="sc:stop" title="Stop">${STOP}</b><span></span><b class="sc-fs" data-t="sc:full" title="${s.full ? "Close full screen" : "Full screen"}">${sv(s.full ? `<path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" ${L}/>` : `<path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" ${L}/>`)}</b></div>`;
  function paletteHTML(s) {
    const sp = cur(s);
    return `<div class="sc-cats">${Object.entries(CATS)
      .map(
        ([k, n]) =>
          `<div class="sc-cat k-${k}${s.cat === k ? " on" : ""}" data-t="sc:cat:${k}"><i></i>${n}</div>`,
      )
      .join(
        "",
      )}</div><div class="sc-pal" data-t="sc:palette"><h4>${CATS[s.cat]}</h4>${Object.keys(
      OPS,
    )
      .filter((op) => OPS[op][0] === s.cat)
      .map((op) => {
        const chk =
          op === "answer"
            ? [s.showAns, "answer"]
            : op === "var"
              ? [s.showVar, "var"]
              : null;
        return `<div class="sc-pi">${chk ? `<b class="sc-chk${chk[0] ? " on" : ""}" data-t="sc:chk:${chk[1]}">${chk[0] ? "✓" : ""}</b>` : ""}${blockHTML(sample(op), { pal: true, s, sp })}</div>`;
      })
      .join("")}</div>`;
  }
  function areaHTML(s) {
    const sp = cur(s);
    const o = { live: true, s, sp };
    return `<div class="sc-area" data-t="sc:area" data-drag>${sp ? `<span class="sc-ghost">${cosImg(sp.cos[sp.ci])}</span>` : ""}<div class="sc-canvas" style="transform:translate(${s.pan.x}px,${s.pan.y}px) scale(${s.zoom})">${(
      (sp && sp.scripts) ||
      []
    )
      .map(
        (sc) =>
          `<div class="sc-script${s.threads.some((t) => t.script === sc) ? " run" : ""}" style="left:${sc.x}px;top:${sc.y}px">${sc.blocks.map((b, i) => blockHTML(b, { ...o, last: i === sc.blocks.length - 1 ? b : null })).join("")}</div>`,
      )
      .join(
        "",
      )}</div><div class="sc-zoom"><b data-t="sc:zoom:in">+</b><b data-t="sc:zoom:out">−</b><b data-t="sc:zoom:reset">=</b></div>${usesKeys(s) && !s.full ? keypad("small") : ""}</div>`;
  }
  function costumesHTML(s) {
    const sp = cur(s);
    if (!sp) return `<div class="sc-none">Add a sprite first.</div>`;
    const c = sp.cos[sp.ci];
    return `<div class="sc-colist">${sp.cos.map((x, i) => `<div class="sc-co${i === sp.ci ? " on" : ""}" data-t="sc:cos:${i + 1}"><small>${i + 1}</small>${cosImg(x)}<span>${esc(x.n)}</span></div>`).join("")}</div><div class="sc-paint"><div class="sc-ptools"><span>Costume</span><b class="sc-pname">${esc(c.n)}</b><b data-t="sc:fliph">⇋ Flip Horizontal</b><b data-t="sc:flipv">⇅ Flip Vertical</b></div><div class="sc-pcanvas">${cosImg(c)}</div></div>`;
  }
  function soundsHTML(s) {
    const sp = cur(s);
    if (!sp) return `<div class="sc-none">Add a sprite first.</div>`;
    return `<div class="sc-colist"><div class="sc-co on"><small>1</small><em>🔊</em><span>${esc(sp.snd)}</span></div></div><div class="sc-paint"><div class="sc-pcanvas"><b class="sc-playb" data-t="sc:play">▶ ${esc(sp.snd)}</b></div></div>`;
  }
  function paneHTML(s) {
    const sp = cur(s);
    const f = (k, v, w) =>
      `<input data-t="sc:${k}" value="${esc(v)}" style="width:${w}px"${sp ? "" : " disabled"} autocomplete="off" spellcheck="false">`;
    return `<div class="sc-pane"><div class="sc-sprites"><div class="sc-info"><label>Sprite ${f("name", sp ? sp.name : "", 84)}</label><label>x ${f("x", sp ? Math.round(sp.x) : "", 34)}</label><label>y ${f("y", sp ? Math.round(sp.y) : "", 34)}</label><span class="sc-shows">Show <b class="${sp && sp.vis ? "on" : ""}" data-t="sc:show" title="Show">👁</b><b class="${sp && !sp.vis ? "on" : ""}" data-t="sc:hide" title="Hide">⌀</b></span><label>Size ${f("size", sp ? Math.round(sp.size) : "", 34)}</label><label>Direction ${f("dir", sp ? Math.round(sp.dir) : "", 34)}</label></div><div class="sc-list">${s.sprites
      .map(
        (x, i) =>
          `<div class="sc-tile${i === s.sel ? " on" : ""}" data-t="sc:s:${esc(x.name)}">${cosImg(x.cos[x.ci])}<span>${esc(x.name)}</span>${i === s.sel ? `<b class="sc-bin" data-t="sc:del" title="Delete">${M.ICONS.trash}</b>` : ""}</div>`,
      )
      .join(
        "",
      )}</div><b class="sc-add" data-t="sc:addsprite" title="Choose a Sprite">${CAT}<i>+</i></b></div><div class="sc-stagecol"><span>Stage</span><div class="sc-bthumb" style="${backCss(s.back)}"></div><small>Backdrops<br>${s.backs.length}</small><b class="sc-add" data-t="sc:addback" title="Choose a Backdrop">${M.ICONS.photos}<i>+</i></b></div></div>`;
  }
  function libraryHTML(s) {
    const l = s.lib,
      sprite = l.kind === "sprite";
    const items = Object.entries(sprite ? LIB : BACK).filter(
      ([, d]) =>
        l.cat === "All" || (sprite ? d.tags.includes(l.cat) : d[0] === l.cat),
    );
    return `<div class="sc-lib"><div class="sc-lhead"><b data-t="sc:lback">← Back</b><span>Choose a ${sprite ? "Sprite" : "Backdrop"}</span></div><div class="sc-lcats">${LCATS[l.kind].map((c) => `<b class="${c === l.cat ? "on" : ""}" data-t="sc:lcat:${c}">${c}</b>`).join("")}</div><div class="sc-litems">${items.map(([n, d]) => `<div class="sc-li" data-t="sc:l:${n}">${sprite ? `<img src="${file(d.cos[0][1] + ".png")}" alt="" draggable="false">` : `<div class="sc-bthumb" style="${backCss(n)}"></div>`}<span>${n}</span></div>`).join("")}</div></div>`;
  }

  /* ---------- the film: only the stage changes, so what the child holds or types stays ---------- */
  const setTxt = (el, t) => {
    if (el && el.textContent !== t) el.textContent = t;
  };
  function paint(s, scr) {
    const w = scr.querySelector(".sc-world");
    if (!w) return;
    const sps = w.querySelectorAll(".sc-sp"),
      bubs = w.querySelectorAll(".sc-bub");
    if (sps.length !== s.sprites.length) return;
    const bg = BACK[s.back] ? `url("${file(BACK[s.back][1])}")` : "none";
    if (w.dataset.bg !== bg) {
      w.dataset.bg = bg;
      w.style.backgroundImage = bg;
    }
    s.sprites.forEach((sp, i) => {
      const css = spStyle(sp),
        c = sp.cos[sp.ci],
        el = sps[i];
      if (el.dataset.css !== css) {
        el.dataset.css = css;
        el.style.cssText = css;
      }
      const key = c.f + flips(c);
      if (el.dataset.co !== key) {
        el.dataset.co = key;
        const img = el.firstElementChild;
        if (!img.src.endsWith("/" + c.f + ".png")) img.src = file(c.f + ".png");
        img.style.cssText = flips(c);
      }
      const b = bubs[i];
      b.style.cssText = bubStyle(sp);
      b.classList.toggle("think", !!(sp.bub && sp.bub.think));
      setTxt(b, sp.bub ? sp.bub.t : "");
    });
    setTxt(w.querySelector(".sc-mans"), String(s.answer));
    setTxt(w.querySelector(".sc-mvar"), String(s.vars));
    const ask = w.querySelector(".sc-ask"),
      inp = ask.firstElementChild;
    if (ask.classList.contains("off") === !!s.ask) {
      ask.classList.toggle("off", !s.ask);
      inp.value = s.ask ? s.ask.v : "";
      if (s.ask && matchMedia("(hover: hover)").matches && !scr.__sc.demo())
        inp.focus({ preventScroll: true });
      else if (!s.ask && document.activeElement === inp) inp.blur();
    }
    const run = s.threads.length > 0;
    for (const q of [".sc-go", ".sc-st"])
      scr.querySelectorAll(q).forEach((x) => x.classList.toggle("on", run));
    scr.querySelectorAll(".sc-script").forEach((el, i) => {
      const sc = cur(s) && cur(s).scripts[i];
      el.classList.toggle(
        "run",
        s.threads.some((t) => t.script === sc),
      );
    });
    const sp = cur(s);
    if (sp)
      for (const [k, v] of [
        ["x", sp.x],
        ["y", sp.y],
        ["size", sp.size],
        ["dir", sp.dir],
      ]) {
        const el = scr.querySelector(`[data-t="sc:${k}"]`);
        const t = String(Math.round(v));
        if (el && el !== document.activeElement && el.value !== t) el.value = t;
      }
  }
  const KEYNAME = {
    " ": "space",
    ArrowUp: "up arrow",
    ArrowDown: "down arrow",
    ArrowLeft: "left arrow",
    ArrowRight: "right arrow",
  };
  // once for each pretend computer: the film, the keyboard, the on-screen keys and the block under the finger
  function wire(scr) {
    if (scr.__sc) return;
    const me = (scr.__sc = { s: null, demo: () => false });
    let last = 0;
    const loop = (t) => {
      if (!scr.isConnected) return done();
      requestAnimationFrame(loop);
      if (t - last < 31) return;
      const dt = Math.min(100, t - last);
      last = t;
      if (!me.s) return;
      if (me.s.threads.length) tick(me.s, dt);
      paint(me.s, scr);
    };
    requestAnimationFrame(loop);
    const typing = () =>
      /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName);
    const kd = (e) => {
      const s = me.s;
      if (!s || !scr.querySelector(".sc-world") || typing()) return;
      const k =
        KEYNAME[e.key] ||
        (/^[a-z0-9]$/i.test(e.key) ? e.key.toLowerCase() : null);
      if (!k || e.ctrlKey || e.metaKey || e.altKey) return;
      if (KEYNAME[e.key] && usesKeys(s)) e.preventDefault(); // the page must not scroll
      keyDown(s, k);
    };
    const ku = (e) => {
      const k = KEYNAME[e.key] || String(e.key).toLowerCase();
      if (me.s) me.s.keys.delete(k);
    };
    let held = null,
      ghost = null;
    const pd = (e) => {
      const kb = e.target.closest && e.target.closest("[data-kb]");
      if (me.s && kb && scr.contains(kb)) {
        held = kb.dataset.kb;
        keyDown(me.s, held);
      }
      if (me.s && e.target.closest && e.target.closest(".sc-stage"))
        me.s.mouse.down = true;
      grab = { x: e.clientX, y: e.clientY };
    };
    let grab = { x: 0, y: 0 };
    const pu = () => {
      if (held && me.s) me.s.keys.delete(held);
      held = null;
      if (me.s) me.s.mouse.down = false;
      dropGhost();
    };
    const dropGhost = () => {
      if (ghost) ghost.remove();
      scr.classList.remove("sc-drag", "sc-dragst");
      ghost = null;
      scr
        .querySelectorAll(".sc-lift")
        .forEach((x) => x.classList.remove("sc-lift"));
    };
    // the block (and the ones under it) follows the finger
    const lift = (el, cx, cy) => {
      const k = scr.getBoundingClientRect().width / 960;
      const r = el.getBoundingClientRect();
      ghost = document.createElement("div");
      ghost.className = "sc-carry";
      const z = /^sc:b:/.test(el.dataset.t) && me.s ? me.s.zoom : 1;
      ghost.style.transform = `scale(${z})`;
      const rep = el.matches(".sc-rep, .sc-bool");
      for (
        let x = el;
        x;
        x = rep || !/^sc:b:/.test(el.dataset.t) ? null : x.nextElementSibling
      ) {
        const c = x.cloneNode(true);
        c.classList.remove("ms-dragging", "ms-glow");
        c.querySelectorAll("[data-t]").forEach((y) =>
          y.removeAttribute("data-t"),
        );
        c.removeAttribute("data-t");
        ghost.appendChild(c);
        if (/^sc:b:/.test(el.dataset.t)) x.classList.add("sc-lift");
      }
      ghost.__off = { x: (cx - r.left) / k, y: (cy - r.top) / k };
      scr.appendChild(ghost);
      // the classes stay until the drop is done (mediasim.js takes ms-dragging away before it looks what is under the finger)
      scr.classList.add("sc-drag");
      if (!rep) scr.classList.add("sc-dragst");
    };
    const carry = (cx, cy) => {
      const r = scr.getBoundingClientRect(),
        k = r.width / 960;
      ghost.style.left = (cx - r.left) / k - ghost.__off.x + "px";
      ghost.style.top = (cy - r.top) / k - ghost.__off.y + "px";
    };
    const pm = (e) => {
      const w = scr.querySelector(".sc-world");
      if (me.s && w) {
        const r = w.getBoundingClientRect();
        if (r.width) {
          me.s.mouse.x = Math.max(
            -240,
            Math.min(240, ((e.clientX - r.left) / r.width) * 480 - 240),
          );
          me.s.mouse.y = Math.max(
            -180,
            Math.min(180, 180 - ((e.clientY - r.top) / r.height) * 360),
          );
        }
      }
      const el = scr.querySelector(".sc-b.ms-dragging");
      if (el && !ghost) lift(el, grab.x, grab.y);
      if (ghost && !me.auto) carry(e.clientX, e.clientY);
    };
    // Show me drags with its own arrow: the block follows the arrow
    me.follow = () => {
      const t0 = Date.now();
      me.auto = true;
      const f = () => {
        const el = scr.querySelector(".sc-b.ms-dragging"),
          c = scr.querySelector(".ms-cursor");
        if (c && (el || ghost)) {
          const r = c.getBoundingClientRect();
          if (el && !ghost) lift(el, r.left, r.top);
          if (ghost && el) carry(r.left, r.top);
        }
        if ((ghost && !el) || Date.now() - t0 > 4000 || !scr.isConnected) {
          me.auto = false;
          return dropGhost();
        }
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    // a tap on a white box selects what is in it: typing takes its place
    const fi = (e) => {
      if (scr.contains(e.target) && e.target.matches(".sc-in, .sc-info input"))
        setTimeout(() => e.target.select(), 0);
    };
    const on = [
      ["focusin", fi],
      ["keydown", kd],
      ["keyup", ku],
      ["pointerdown", pd, true],
      ["pointermove", pm],
      ["pointerup", pu],
      ["pointercancel", pu],
    ];
    on.forEach(([n, f, cap]) => document.addEventListener(n, f, !!cap));
    function done() {
      on.forEach(([n, f, cap]) => document.removeEventListener(n, f, !!cap));
    }
  }

  /* ---------- the program ---------- */
  const names = Object.keys(OPS).join("|");
  M.app("scratch", {
    name: "Scratch",
    ic: APPIC,
    pinned: true,
    theme: "sc-win",
    search: ["Scratch 3", "Coding"],
    targets: [
      /^sc:(file|new|save|edit|undo|title|area|palette|flag|stop|full|stage|ans|ansok|name|x|y|size|dir|show|hide|del|addsprite|addback|lback|fliph|flipv|play|bdup|bdel|sdup|sexport|sdel)$/,
      /^sc:tab:(code|costumes|sounds)$/,
      new RegExp(`^sc:cat:(${Object.keys(CATS).join("|")})$`),
      new RegExp(`^sc:p:(${names})$`),
      new RegExp(`^sc:(b|in|in2):(${names})\\d+$`),
      new RegExp(`^sc:(i|q|m):(${names})\\d+:\\d$`),
      /^sc:(o|sp|s|bub):.+$/,
      /^sc:chk:(answer|var)$/,
      /^sc:zoom:(in|out|reset)$/,
      /^sc:kb:.+$/,
      /^sc:cos:\d$/,
      /^sc:way:(upload|surprise|paint|library)$/,
      /^sc:lcat:\w+$/,
      new RegExp(
        `^sc:l:(${[...Object.keys(LIB), ...Object.keys(BACK)].join("|")})$`,
      ),
    ],
    // pictures of the blocks for the games: "btn:scratch:<op>"
    button: (op) =>
      OPS[op]
        ? `<span class="sc-pic">${blockHTML(sample(op), {})}</span>`
        : op === "greenflag"
          ? FLAG
          : op === "stopsign"
            ? STOP
            : "",
    title: (c) => `${c.s.title} - Scratch`,
    init(st) {
      return project(st.sc);
    },
    view(c) {
      const s = c.s;
      const tab = (k, n) =>
        `<b class="${s.tab === k ? "on" : ""}" data-t="sc:tab:${k}">${n}</b>`;
      return `<div class="sc"><div class="sc-top"><span class="sc-logo">${APPIC}</span><b data-t="sc:file">File ▾</b><b data-t="sc:edit">Edit ▾</b><input data-t="sc:title" value="${esc(s.title)}" autocomplete="off" spellcheck="false"></div><div class="sc-main"><div class="sc-left"><div class="sc-tabs">${tab("code", "Code")}${tab("costumes", "Costumes")}${tab("sounds", "Sounds")}</div><div class="sc-work">${s.tab === "code" ? paletteHTML(s) + areaHTML(s) : s.tab === "costumes" ? costumesHTML(s) : soundsHTML(s)}</div></div><div class="sc-right">${s.full ? "" : stageBar(s) + stageHTML(s, 2 / 3)}${paneHTML(s)}</div></div></div>`;
    },
    overlay(c) {
      const s = c.s;
      if (s.lib) return libraryHTML(s);
      if (s.full)
        return `<div class="sc-fullscr">${stageBar(s)}<div class="sc-fbody">${stageHTML(s, 1.24)}${usesKeys(s) ? keypad("big") : ""}</div></div>`;
      return "";
    },
    after(c, scr) {
      wire(scr);
      scr.__sc.s = c.s;
      scr.__sc.demo = c.demoing;
      c.s.sound = beep;
      if (c.s.ask && !c.demoing() && matchMedia("(hover: hover)").matches) {
        const el = scr.querySelector(".sc-ask input");
        if (el) el.focus({ preventScroll: true });
      }
    },
    input(c, t, v) {
      const s = c.s,
        b = t.split(":"),
        sp = cur(s);
      if (b[1] === "title") s.title = v;
      else if (b[1] === "ans") {
        if (s.ask) s.ask.v = v;
      } else if (b[1] === "i" && sp) {
        const w = where(sp, b[2]);
        if (w) w.b.a[+b[3]] = v;
        const el = c.find(t);
        if (el) el.style.width = chars(v) + "ch";
      } else if (sp && b[1] === "name") {
        if (v.trim() && !s.sprites.some((x) => x !== sp && x.name === v.trim()))
          sp.name = v.trim();
      } else if (sp && v.trim() !== "" && Number.isFinite(+v)) {
        if (b[1] === "x") place(sp, +v, sp.y);
        if (b[1] === "y") place(sp, sp.x, +v);
        if (b[1] === "size") sp.size = Math.max(5, Math.min(400, +v));
        if (b[1] === "dir") sp.dir = wrapDir(+v);
      }
    },
    dragPlan(c, st) {
      if (!/^sc:(p|b):/.test(st.t)) return null;
      const el = c.find(st.t);
      const scr = el && el.closest(".ms-screen");
      if (scr && scr.__sc) scr.__sc.follow();
      return {
        from: [0.12, 0.5],
        to: st.to === "sc:area" ? [st.px ?? 0.12, st.py ?? 0.12] : [0.15, 0.8],
      };
    },
    act(c, kind, t, info, b, wasMenu) {
      const s = c.s,
        sp = cur(s),
        what = b[1];
      if (b[0] === "key") {
        if (what === "Enter" && s.ask && c.st.lastIn === "sc:ans") submit(s);
        if (what === "Escape") s.full = false;
        // Show me presses the key itself; for the child the keyboard is listened to in wire()
        if (what === "Space" && c.demoing()) {
          keyDown(s, "space");
          c.later(() => s.keys.delete("space"), 250);
        }
        return;
      }
      if (b[0] !== "sc") return false;
      const rest = b.slice(2).join(":");
      switch (what) {
        case "file":
          return c.menuAt(t, [
            { t: "sc:new", label: "New" },
            { t: "sc:save", label: "Save to your computer" },
          ]);
        case "edit":
          return c.menuAt(t, [
            { t: "sc:undo", label: "Undo", off: !s.undo.length },
          ]);
        case "new":
          c.st.a[c.id] = project();
          return;
        case "save":
          return c.toast(`“${s.title}” is saved.`);
        case "undo": {
          const u = s.undo.pop();
          if (!u) return;
          stopAll(s);
          Object.assign(s, JSON.parse(u));
          return;
        }
        case "tab":
          s.tab = rest;
          return;
        case "cat":
          s.cat = rest;
          return;
        case "chk":
          if (rest === "answer") s.showAns = !s.showAns;
          else s.showVar = !s.showVar;
          return;
        case "zoom":
          s.zoom =
            rest === "reset"
              ? 1
              : Math.max(
                  0.5,
                  Math.min(1.6, s.zoom * (rest === "in" ? 1.2 : 1 / 1.2)),
                );
          if (rest === "reset") s.pan = { x: 0, y: 0 };
          return;
        case "flag":
          return greenFlag(s);
        case "stop":
          return stopAll(s);
        case "full":
          s.full = !s.full;
          return;
        case "ansok":
          return submit(s);
        case "bub": {
          const x = s.sprites.find((y) => y.name === rest);
          if (x && x.bub) speak(x.bub.t);
          return;
        }
        case "kb":
          // a short tap still counts as a press
          if (kind !== "click" && kind !== "dbl") return;
          keyDown(s, rest);
          c.later(() => s.keys.delete(rest), 200);
          return;
        case "area":
          if (
            kind === "drag" &&
            info.to === "sc:area" &&
            info.from &&
            info.at
          ) {
            s.pan.x += (info.at.px - info.from.px) * AW;
            s.pan.y += (info.at.py - info.from.py) * AH;
          }
          return;
        case "p":
        case "b":
          return this.blocks(c, kind, t, info, b, wasMenu);
        case "bdup":
        case "bdel": {
          const id = wasMenu && String(wasMenu.owner).split(":")[2];
          const w = sp && where(sp, id);
          if (!w) return;
          snap(s);
          if (what === "bdup")
            sp.scripts.push({
              x: w.script.x + 40,
              y: w.script.y + 40,
              blocks: [copyBlock(sp, w.b)],
            });
          else {
            // only this block goes: the ones under it stay
            const out = takeOut(sp, id);
            const under = out.slice(1);
            if (under.length) {
              if (w.list && w.i > 0) w.list.push(...under);
              else if (w.list && w.list !== w.script.blocks)
                w.list.push(...under);
              else sp.scripts.push({ ...w.script, blocks: under });
            }
          }
          return;
        }
        case "m": {
          const w = sp && where(sp, b[2]);
          if (!w) return;
          const type = slots(w.b.op)[+b[3]].slice(2);
          const now = type === "dir" ? String(w.b.a[0]) : w.b.a[+b[3]];
          return c.menuAt(
            t,
            type === "dir"
              ? DIRS.map(([d, a]) => ({
                  t: "sc:o:" + d,
                  label: `${a}  ${d}`,
                  on: String(d) === now,
                }))
              : listOf(s, sp, type).map((x) => ({
                  t: "sc:o:" + x,
                  label: x,
                  on: x === now,
                })),
          );
        }
        case "o": {
          const o = wasMenu && String(wasMenu.owner).split(":");
          const w = o && o[1] === "m" && sp && where(sp, o[2]);
          if (!w) return;
          const k = w.b.op === "point" ? 0 : +o[3];
          w.b.a[k] = w.b.op === "point" ? +rest : rest;
          return;
        }
        case "sp": {
          const x = s.sprites.find((y) => y.name === rest);
          if (!x) return;
          if (kind === "drag") {
            if (info.to === "sc:stage" && info.at)
              place(x, info.at.px * 480 - 240, 180 - info.at.py * 360);
            return;
          }
          if (kind === "click" || kind === "dbl")
            fire(s, "spritehat", (y) => y === x);
          return;
        }
        case "s": {
          const i = s.sprites.findIndex((y) => y.name === rest);
          if (i < 0) return;
          if (i !== s.sel) s.pan = { x: 0, y: 0 };
          s.sel = i;
          if (kind === "right")
            c.menuAt(
              t,
              [
                { t: "sc:sdup", label: "duplicate" },
                { t: "sc:sexport", label: "export" },
                { t: "sc:sdel", label: "delete" },
              ],
              { up: true, w: 130 },
            );
          return;
        }
        case "sdup": {
          if (!sp) return;
          snap(s);
          const n = JSON.parse(JSON.stringify({ ...sp, bub: null }));
          n.name = freeName(s, sp.name);
          n.x = sp.x > 60 ? sp.x - 110 : sp.x + 110;
          s.sprites.push(n);
          s.sel = s.sprites.length - 1;
          return;
        }
        case "sexport":
          return c.toast(`${sp.name} is saved on this computer.`);
        case "del":
        case "sdel":
          if (!sp) return;
          snap(s);
          s.threads = s.threads.filter((x) => x.sp !== sp);
          if (s.ask && s.ask.sp === sp) s.ask = null;
          s.sprites.splice(s.sel, 1);
          s.sel = Math.max(0, s.sel - 1);
          return;
        case "show":
        case "hide":
          if (sp) sp.vis = what === "show";
          return;
        case "addsprite":
        case "addback":
          if (kind === "right")
            return c.menuAt(
              t,
              [
                { t: "sc:way:upload", label: "Upload" },
                { t: "sc:way:surprise", label: "Surprise" },
                { t: "sc:way:paint", label: "Paint" },
                {
                  t: "sc:way:library",
                  label:
                    what === "addsprite"
                      ? "Choose a Sprite"
                      : "Choose a Backdrop",
                },
              ],
              { up: true, w: 170 },
            );
          s.lib = {
            kind: what === "addsprite" ? "sprite" : "back",
            cat: "All",
          };
          return;
        case "way": {
          const kindL =
            wasMenu && wasMenu.owner === "sc:addback" ? "back" : "sprite";
          if (rest === "library") s.lib = { kind: kindL, cat: "All" };
          else if (rest === "surprise") {
            const all = Object.keys(kindL === "back" ? BACK : LIB);
            this.choose(s, kindL, all[Math.floor(s.rnd() * all.length)]);
          } else
            c.toast(
              "This one is not in Mini Scratch. Choose from the library.",
            );
          return;
        }
        case "lback":
          s.lib = null;
          return;
        case "lcat":
          if (s.lib) s.lib.cat = rest;
          return;
        case "l":
          if (s.lib) this.choose(s, s.lib.kind, rest);
          s.lib = null;
          return;
        case "cos":
          if (sp && sp.cos[+rest - 1]) sp.ci = +rest - 1;
          return;
        case "fliph":
        case "flipv": {
          const x = sp && sp.cos[sp.ci],
            k = what === "fliph" ? "fh" : "fv";
          if (x) x[k] = !x[k];
          return;
        }
        case "play":
          if (sp) beep(sp.snd);
          return;
      }
    },
    choose(s, kind, name) {
      if (kind === "back") {
        if (!BACK[name]) return;
        if (!s.backs.includes(name)) s.backs.push(name);
        s.back = name;
        return;
      }
      if (!LIB[name]) return;
      snap(s);
      addSprite(s, { lib: name });
      s.sel = s.sprites.length - 1;
      s.pan = { x: 0, y: 0 };
    },
    // a block from the palette (p) or from the script area (b)
    blocks(c, kind, t, info, b, wasMenu) {
      const s = c.s,
        sp = cur(s);
      if (!sp) return c.toast("Add a sprite first.");
      if (kind !== "drag") {
        if (b[1] === "p") return c.toast("Drag the block to the script area.");
        if (kind === "right")
          return c.menuAt(
            t,
            [
              { t: "sc:bdup", label: "Duplicate" },
              { t: "sc:bdel", label: "Delete Block" },
            ],
            { w: 150 },
          );
        // a click on a script runs it, a second click stops it
        const w = where(sp, b[2]);
        if (!w || isRep(w.script.blocks[0])) return;
        if (s.threads.some((x) => x.script === w.script))
          s.threads = s.threads.filter((x) => x.script !== w.script);
        else start(s, sp, w.script);
        return;
      }
      const to = String(info.to || "");
      const bin = /^sc:(palette|p:|cat:|chk:)/.test(to);
      const inArea = /^sc:(area|b:|in2?:|i:|q:|m:|kb:|zoom:)/.test(to);
      if (b[1] === "p" && !inArea) return;
      if (b[1] === "b" && !bin && !inArea) return;
      const id = b[2];
      if (b[1] === "b") {
        // dropped on itself or on something it holds: nothing changes
        const w = where(sp, id),
          tid = to.split(":")[2];
        if (
          !w ||
          (tid &&
            /^sc:(b|in2?|i|q|m):/.test(to) &&
            holds(w.list ? w.list.slice(w.i) : [w.b], tid))
        )
          return;
      }
      snap(s);
      // where it lands when it does not connect: under the finger
      const at = { x: 20, y: 20 };
      const el = c.find(t),
        area = c.find("sc:area"),
        dest = c.find(to);
      if (el && area && info.at && dest) {
        const k = area.getBoundingClientRect().width / AW || 1;
        const a = area.getBoundingClientRect(),
          d = dest.getBoundingClientRect(),
          r = el.getBoundingClientRect();
        const f = info.from || { px: 0, py: 0 };
        const x = (d.left + d.width * info.at.px - f.px * r.width - a.left) / k,
          y = (d.top + d.height * info.at.py - f.py * r.height - a.top) / k;
        at.x = Math.round((x - s.pan.x) / s.zoom);
        at.y = Math.round((y - s.pan.y) / s.zoom);
      }
      const list = b[1] === "p" ? [mkBlock(sp, id)] : takeOut(sp, id);
      if (!list || bin) return;
      // a list shows its first choice: keep it
      list.forEach((x) =>
        slots(x.op).forEach((m, i) => {
          if (/^m/.test(m) && x.a[i] == null)
            x.a[i] = listOf(s, sp, m.slice(2))[0];
        }),
      );
      putIn(sp, list, to, at);
    },
  });
  // for the checks in node
  M.SCRATCH = {
    OPS,
    LIB,
    BACK,
    project,
    parse,
    where,
    takeOut,
    putIn,
    mkBlock,
    tick,
    greenFlag,
    stopAll,
    submit,
    keyDown,
    fire,
    cur,
    slots,
    parts,
    holds,
  };

  // the free-play tile on a Scratch page
  M.label = "Mini Scratch";
  M.ic = "🐱";
  M.hint =
    "A pretend computer with Scratch. Drag blocks to the script area, connect them, and click the green flag. Hold your finger (or right-click) on a sprite for more. Nothing can break!";
  M.about = "Play on a pretend computer with Scratch";
})();
