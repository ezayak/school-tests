// Mini Media program Excel (Grade 4 Unit 5 « Working with numbers »): a spreadsheet with rows, columns and cells, the Name Box
// and the Formula Bar, typing text and numbers, the arrow keys, Enter and Tab, column width, Fill Color, Cell Styles, formulas
// (+ − * / and brackets, SUM), and saving the workbook in Documents. Loaded after shared/mediasim.js.
// The ribbon uses the PowerPoint classes of mediasim.css (pp-…) in Excel's green (.pp.xl); the sheet is xl-….
// Targets:
//   the Excel start page "xl:blank" (Blank workbook), "xl:open" (the Open window: "fd:…"), a recent workbook "xl:recent:<name>";
//   a cell "xl:c:<A1–N20>" (click; double-click = edit it; drag from cell to cell = select them), the cell you type in "xl:in"
//   (the active cell: typing replaces what is in it), the Formula Bar "xl:fx" (input), the Name Box "xl:name", a row header
//   "xl:row:<1–20>", a column header "xl:col:<A–N>", the right edge of a column header "xl:edge:<A–N>" (drag it onto a header
//   or a cell to make the column wider or narrower; double-click = fit the text), the corner "xl:all";
//   the tabs "xl:tab:<File|Home|Insert|Page Layout|Formulas|Data|Review|View|Automate|Help>", the Save button "xl:save";
//   Home: "xl:bold" "xl:italic" "xl:underline", Fill Color "xl:fill" (the last color) and its arrow "xl:fillarrow"
//   (→ a color "xl:color:<id>": theme colors "t<column 0–9>-<row 0–5>", e.g. "t5-1" Orange, Accent 2, Lighter 80%; standard
//   colors darkred red orange yellow lightgreen green lightblue blue darkblue purple; "xl:color:none" No Fill),
//   Cell Styles "xl:styles" (→ "xl:style:<normal|bad|good|neutral|calc|check|input|note|h1|title|total|a1-20 … a6-20|a1 … a6>").
// Keys: Enter (down), CtrlEnter (stay), Tab (right), Up Down Left Right, F2 (edit), Delete (empty the cells), Escape (stop typing).
// A start: {app: "excel", xl: {sheet: "<people|jobs|library|library2|books|notebooks|planner|blank>", act: "B2", book: "Library",
//   cells: {D1: "Total books", …}, fills: {B1: "t5-1", …}, widths: {D: 90}}}; without xl the Excel start page shows.
// A workbook file: {name: "Library.xlsx", kind: "sheet", sheet: "books"} in start.files.Documents (double-click opens it).
(function () {
  "use strict";
  const M = window.MediaSim;
  if (!M) return;
  const IC = M.ICONS;
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const sv = (body, vb = "0 0 24 24") =>
    `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const L =
    'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  // drawn, not the real logo: a green square with a grid
  const APPIC = sv(
    '<rect x="2" y="2" width="20" height="20" rx="4" fill="#107c41"/><rect x="6" y="6" width="12" height="12" rx="1" fill="#fff"/><path d="M6 10h12M6 14h12M10 6v12M14 6v12" stroke="#107c41" stroke-width="1.2"/>',
  );

  /* ---------- the sheet ---------- */
  const NC = 14, // columns A–N
    NR = 20, // rows 1–20
    W0 = 64, // a column's width
    RH = 20, // a row's height
    HW = 32; // the row numbers
  const COLS = "ABCDEFGHIJKLMN".split("");
  const ci = (c) => COLS.indexOf(c);
  const parse = (ref) => {
    const m = /^([A-N])(\d{1,2})$/.exec(String(ref || "").toUpperCase());
    return m && +m[2] >= 1 && +m[2] <= NR ? { c: m[1], r: +m[2] } : null;
  };
  const refOf = (c, r) => c + r;

  /* ---------- colors ---------- */
  const THEME = [
    ["White, Background 1", "#ffffff"],
    ["Black, Text 1", "#000000"],
    ["Light Gray, Background 2", "#e8e8e8"],
    ["Dark Blue, Text 2", "#0e2841"],
    ["Blue, Accent 1", "#156082"],
    ["Orange, Accent 2", "#e97132"],
    ["Green, Accent 3", "#196b24"],
    ["Blue, Accent 4", "#0f9ed5"],
    ["Purple, Accent 5", "#a02b93"],
    ["Green, Accent 6", "#4ea72e"],
  ];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (h, to, k) =>
    "#" +
    hex(h)
      .map((v) =>
        Math.round(v + (to - v) * k)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  // the rows under each theme color: lighter and darker
  const SHADES = [
    ["Lighter 80%", (h) => mix(h, 255, 0.8)],
    ["Lighter 60%", (h) => mix(h, 255, 0.6)],
    ["Lighter 40%", (h) => mix(h, 255, 0.4)],
    ["Darker 25%", (h) => mix(h, 0, 0.25)],
    ["Darker 50%", (h) => mix(h, 0, 0.5)],
  ];
  const SH_WHITE = [5, 15, 25, 35, 50].map((p) => [
    `Darker ${p}%`,
    (h) => mix(h, 0, p / 100),
  ]);
  const SH_BLACK = [50, 35, 25, 15, 5].map((p) => [
    `Lighter ${p}%`,
    (h) => mix(h, 255, p / 100),
  ]);
  const COLORS = {};
  THEME.forEach(([name, h], col) => {
    COLORS[`t${col}-0`] = { name, c: h };
    const sh = col === 0 ? SH_WHITE : col === 1 ? SH_BLACK : SHADES;
    sh.forEach(([lab, f], i) => {
      COLORS[`t${col}-${i + 1}`] = { name: `${name}, ${lab}`, c: f(h) };
    });
  });
  const STANDARD = [
    ["darkred", "Dark Red", "#c00000"],
    ["red", "Red", "#ff0000"],
    ["orange", "Orange", "#ffc000"],
    ["yellow", "Yellow", "#ffff00"],
    ["lightgreen", "Light Green", "#92d050"],
    ["green", "Green", "#00b050"],
    ["lightblue", "Light Blue", "#00b0f0"],
    ["blue", "Blue", "#0070c0"],
    ["darkblue", "Dark Blue", "#002060"],
    ["purple", "Purple", "#7030a0"],
  ];
  STANDARD.forEach(([id, name, c]) => (COLORS[id] = { name, c }));
  // dark fills get white text
  const dark = (h) => {
    const [r, g, b] = hex(h);
    return 0.299 * r + 0.587 * g + 0.114 * b < 110;
  };

  /* ---------- Cell Styles ---------- */
  const ACC = [4, 5, 6, 7, 8, 9].map((i) => THEME[i][1]);
  const STYLES = [
    {
      h: "Good, Bad and Neutral",
      list: [
        ["normal", "Normal", {}],
        ["bad", "Bad", { fill: "#ffc7ce", color: "#9c0006" }],
        ["good", "Good", { fill: "#c6efce", color: "#006100" }],
        ["neutral", "Neutral", { fill: "#ffeb9c", color: "#9c5700" }],
      ],
    },
    {
      h: "Data and Model",
      list: [
        [
          "calc",
          "Calculation",
          { fill: "#f2f2f2", color: "#fa7d00", b: true, box: "#7f7f7f" },
        ],
        [
          "check",
          "Check Cell",
          { fill: "#a5a5a5", color: "#ffffff", b: true, box: "#3f3f3f" },
        ],
        [
          "input",
          "Input",
          { fill: "#ffcc99", color: "#3f3f76", box: "#7f7f7f" },
        ],
        ["note", "Note", { fill: "#ffffcc", box: "#b2b2b2" }],
      ],
    },
    {
      h: "Titles and Headings",
      list: [
        ["h1", "Heading 1", { b: true, color: "#0e2841", under: "#156082" }],
        ["title", "Title", { color: "#0e2841", big: true }],
        ["total", "Total", { b: true, over: "#156082" }],
      ],
    },
    {
      h: "Themed Cell Styles",
      list: [
        ...ACC.map((c, i) => [
          `a${i + 1}-20`,
          `20% - Accent${i + 1}`,
          { fill: mix(c, 255, 0.8) },
        ]),
        ...ACC.map((c, i) => [
          `a${i + 1}`,
          `Accent${i + 1}`,
          { fill: c, color: "#ffffff" },
        ]),
      ],
    },
  ];
  const STYLE = {};
  STYLES.forEach((g) =>
    g.list.forEach(([id, name, f]) => (STYLE[id] = { name, f })),
  );

  /* ---------- the book's sheets ---------- */
  const PEACH = "t5-1",
    SKY = "t7-1";
  const PRESETS = {
    blank: () => ({}),
    // Figure 5.1.3: some people, a table made with Format as Table
    people: () => {
      const rows = [
        ["Name", "Age", "City", "Profession", "Working hours"],
        ["Alex", "28", "New York", "Engineer", "160"],
        ["Stella", "34", "Los Angeles", "Teacher", "180"],
        ["Kim", "22", "Chicago", "Scientist", "110"],
        ["Marco", "45", "Houston", "Journalist", "120"],
        ["Tom", "27", "Miami", "Actor", "100"],
      ];
      const cells = {};
      rows.forEach((row, i) =>
        row.forEach((v, j) => {
          const c = {
            v,
            fill: i % 2 ? "#d9f2d0" : null,
            ...(i === 0 ? { b: true, dd: true } : {}),
          };
          cells[refOf(COLS[j + 1], i + 2)] = c;
        }),
      );
      return {
        cells,
        widths: { B: 70, C: 64, D: 84, E: 84, F: 100 },
        act: "I16",
      };
    },
    // Lesson 2, Hands on 4: jobs in different cells
    jobs: () => ({
      cells: {
        E1: { v: "Scientist" },
        B2: { v: "Doctor" },
        C4: { v: "Teacher" },
        E5: { v: "Engineer" },
        B8: { v: "Singer" },
      },
    }),
    // Lesson 3: the library after 5.3.1 and 5.3.2
    library: () => ({
      cells: {
        A1: { v: "Floors" },
        B1: { v: "Fiction" },
        C1: { v: "Science" },
        A2: { v: "Floor 1" },
        A3: { v: "Floor 2" },
        B2: { v: "75" },
        C2: { v: "60" },
        B3: { v: "80" },
        C3: { v: "90" },
      },
    }),
    // Lesson 3 Hands on 4: the library's new numbers, before the colors
    library2: () => ({
      cells: {
        A1: { v: "Floors" },
        B1: { v: "Fiction" },
        C1: { v: "Science" },
        A2: { v: "Floor 1" },
        A3: { v: "Floor 2" },
        B2: { v: "150" },
        C2: { v: "180" },
        B3: { v: "210" },
        C3: { v: "200" },
      },
    }),
    // Lesson 4: the library with colors
    books: () => {
      const cells = {
        A1: { v: "Floors" },
        B1: { v: "Fiction" },
        C1: { v: "Science" },
        A2: { v: "Floor 1" },
        A3: { v: "Floor 2" },
        B2: { v: "150" },
        C2: { v: "180" },
        B3: { v: "210" },
        C3: { v: "200" },
        D1: { v: "Total books" },
      };
      ["B1", "B2", "B3"].forEach((r) => (cells[r].fill = PEACH));
      ["C1", "C2", "C3"].forEach((r) => (cells[r].fill = SKY));
      return { cells, widths: { D: 80 } };
    },
    // Lesson 4 Hands on 3: notebooks for Grades 1, 2 and 3
    notebooks: () => {
      const cells = {
        A1: { v: "Classes" },
        B1: { v: "Students" },
        C1: { v: "Notebooks" },
        D1: { v: "Notebooks to order" },
        A2: { v: "Grade 1" },
        B2: { v: "20", fill: SKY },
        C2: { v: "2", fill: PEACH },
        A3: { v: "Grade 2" },
        B3: { v: "17", fill: SKY },
        C3: { v: "3", fill: PEACH },
        A4: { v: "Grade 3" },
        B4: { v: "18", fill: SKY },
        C4: { v: "4", fill: PEACH },
        A5: { v: "Total" },
        B5: { v: "", fill: SKY },
        C5: { v: "", fill: PEACH },
      };
      return { cells, widths: { A: 70, B: 70, C: 76, D: 120 } };
    },
    // the unit project: a study planner
    planner: () => {
      const cells = {};
      ["", "Math", "English", "Science", "Social Studies", "Total"].forEach(
        (v, j) => v && (cells[refOf(COLS[j], 1)] = { v, b: true, fill: SKY }),
      );
      ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].forEach(
        (v, i) => (cells["A" + (i + 2)] = { v, b: true, fill: SKY }),
      );
      return { cells, widths: { A: 84, E: 96 } };
    },
  };
  const colorOf = (f) => (f && COLORS[f] ? COLORS[f].c : f || null);

  /* ---------- numbers and formulas ---------- */
  const NUM = /^\s*-?(\d+\.?\d*|\.\d+)\s*$/;
  const show = (n) => {
    if (typeof n !== "number") return String(n);
    if (!isFinite(n)) return "#DIV/0!";
    return String(+n.toPrecision(10));
  };
  // the value of a cell: a number, a text, or an error ("#…")
  function valueOf(s, ref, seen) {
    const cell = s.cells[ref];
    const raw = cell ? String(cell.v ?? "") : "";
    if (raw.startsWith("=")) {
      seen = seen || new Set();
      if (seen.has(ref)) return "#REF!";
      seen.add(ref);
      const v = evalF(s, raw.slice(1), seen);
      seen.delete(ref);
      return v;
    }
    if (NUM.test(raw)) return parseFloat(raw);
    return raw;
  }
  const isErr = (v) => typeof v === "string" && v.startsWith("#");
  function evalF(s, src, seen) {
    const toks =
      String(src)
        .toUpperCase()
        .match(/\s*([A-Z]+\d+|\d+\.?\d*|\.\d+|[A-Z]+|[-+*/():,])\s*/g) || [];
    const T = toks.map((x) => x.trim());
    if (T.join("") !== String(src).toUpperCase().replace(/\s+/g, ""))
      return "#NAME?";
    let i = 0;
    const fail = (e) => {
      throw e;
    };
    const num = (v) =>
      isErr(v)
        ? fail(v)
        : v === ""
          ? 0
          : typeof v === "number"
            ? v
            : fail("#VALUE!");
    function expr() {
      let v = term();
      while (T[i] === "+" || T[i] === "-") {
        const op = T[i++];
        const w = term();
        v = op === "+" ? num(v) + num(w) : num(v) - num(w);
      }
      return v;
    }
    function term() {
      let v = factor();
      while (T[i] === "*" || T[i] === "/") {
        const op = T[i++];
        const w = factor();
        if (op === "/" && num(w) === 0) fail("#DIV/0!");
        v = op === "*" ? num(v) * num(w) : num(v) / num(w);
      }
      return v;
    }
    function factor() {
      const t = T[i++];
      if (t == null) fail("#NAME?");
      if (t === "-") return -num(factor());
      if (t === "+") return num(factor());
      if (t === "(") {
        const v = expr();
        if (T[i++] !== ")") fail("#NAME?");
        return v;
      }
      if (/^\d|^\./.test(t)) return parseFloat(t);
      if (parse(t)) {
        if (T[i] === ":") fail("#VALUE!");
        return valueOf(s, t, seen);
      }
      if (t === "SUM" && T[i] === "(") {
        i++;
        let sum = 0;
        for (;;) {
          const a = T[i++];
          if (T[i] === ":") {
            i++;
            const b = T[i++],
              p = parse(a),
              q = parse(b);
            if (!p || !q) fail("#NAME?");
            const [c1, c2] = [ci(p.c), ci(q.c)].sort((x, y) => x - y);
            const [r1, r2] = [p.r, q.r].sort((x, y) => x - y);
            for (let c = c1; c <= c2; c++)
              for (let r = r1; r <= r2; r++) {
                const v = valueOf(s, refOf(COLS[c], r), seen);
                if (isErr(v)) fail(v);
                if (typeof v === "number") sum += v;
              }
          } else {
            i--;
            sum += num(expr());
          }
          if (T[i] === ",") {
            i++;
            continue;
          }
          if (T[i++] !== ")") fail("#NAME?");
          return sum;
        }
      }
      return fail("#NAME?");
    }
    try {
      const v = expr();
      if (i < T.length) return "#NAME?";
      return v === "" ? 0 : v;
    } catch (e) {
      return typeof e === "string" ? e : "#NAME?";
    }
  }

  /* ---------- the state ---------- */
  function load(s, data) {
    data = data || {};
    s.cells = {};
    for (const [r, c] of Object.entries(data.cells || {}))
      s.cells[r] = typeof c === "string" ? { v: c } : { ...c };
    s.widths = { ...(data.widths || {}) };
    s.act = data.act || "A1";
    s.sel = { k: "cell" };
    s.edit = null;
    s.pop = null;
    s.point = null;
  }
  function loadStart(s, xl) {
    load(s, (PRESETS[xl.sheet] || PRESETS.blank)());
    for (const [r, v] of Object.entries(xl.cells || {}))
      s.cells[r] = { ...(s.cells[r] || {}), v };
    for (const [r, f] of Object.entries(xl.fills || {}))
      s.cells[r] = { ...(s.cells[r] || { v: "" }), fill: f };
    Object.assign(s.widths, xl.widths || {});
    if (xl.act) s.act = xl.act;
    s.book = xl.book || "Book1";
    s.saved = !!xl.book;
    s.home = false;
  }
  const snapshot = (s) => ({
    cells: JSON.parse(JSON.stringify(s.cells)),
    widths: { ...s.widths },
    act: "A1",
  });
  const wOf = (s, c) => s.widths[c] ?? W0;
  const leftOf = (s, c) => {
    let x = 0;
    for (let i = 0; i < ci(c); i++) x += wOf(s, COLS[i]);
    return x;
  };
  // the cells that are selected
  function selRefs(s) {
    const a = parse(s.act);
    const k = s.sel.k;
    const out = [];
    if (k === "row") COLS.forEach((c) => out.push(refOf(c, s.sel.r)));
    else if (k === "col")
      for (let r = 1; r <= NR; r++) out.push(refOf(s.sel.c, r));
    else if (k === "all")
      COLS.forEach((c) => {
        for (let r = 1; r <= NR; r++) out.push(refOf(c, r));
      });
    else if (k === "range") {
      const b = parse(s.sel.b);
      const [c1, c2] = [ci(a.c), ci(b.c)].sort((x, y) => x - y);
      const [r1, r2] = [a.r, b.r].sort((x, y) => x - y);
      for (let c = c1; c <= c2; c++)
        for (let r = r1; r <= r2; r++) out.push(refOf(COLS[c], r));
    } else out.push(s.act);
    return out;
  }
  const raw = (s, ref) => (s.cells[ref] ? String(s.cells[ref].v ?? "") : "");
  function setRaw(s, ref, v) {
    v = String(v ?? "");
    const c = s.cells[ref];
    if (c) c.v = v;
    else if (v !== "") s.cells[ref] = { v };
  }
  function commit(c) {
    const s = c.s;
    if (!s.edit) return;
    let v = s.edit.v;
    if (/^=/.test(v)) v = "=" + v.slice(1).replace(/\s+/g, "").toUpperCase();
    setRaw(s, s.edit.ref, v);
    s.edit = null;
    s.point = null;
    s.saved = false;
  }
  function move(s, dc, dr) {
    const a = parse(s.act);
    const c = Math.max(0, Math.min(NC - 1, ci(a.c) + dc));
    const r = Math.max(1, Math.min(NR, a.r + dr));
    s.act = refOf(COLS[c], r);
    s.sel = { k: "cell" };
  }
  // the colors a fill can be: a color id, a #hex, or null
  function fillSel(c, id) {
    const s = c.s;
    selRefs(s).forEach((r) => {
      if (!s.cells[r]) s.cells[r] = { v: "" };
      s.cells[r].fill = id;
      delete s.cells[r].st;
    });
    s.saved = false;
  }
  function styleSel(c, id) {
    const s = c.s;
    selRefs(s).forEach((r) => {
      if (!s.cells[r]) s.cells[r] = { v: "" };
      const x = s.cells[r];
      if (id === "normal") {
        delete x.st;
        x.fill = null;
        x.b = false;
      } else {
        x.st = id;
        x.fill = null;
      }
    });
    s.saved = false;
  }
  const isText = (v) => typeof v === "string" && !isErr(v) && v !== "";

  /* ---------- the ribbon ---------- */
  const I = {
    save: sv(
      `<path d="M4 4h13l3 3v13H4z" ${L}/><path d="M8 4v5h8V4M8 20v-6h8v6" ${L}/>`,
    ),
    undo: sv(`<path d="M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10h-2" ${L}/>`),
    redo: sv(`<path d="M15 7l5 5-5 5M20 12H9a5 5 0 0 0 0 10h2" ${L}/>`),
    paste: sv(
      `<rect x="5" y="4" width="14" height="17" rx="2" ${L}/><path d="M9 4V2h6v2" ${L}/><rect x="10" y="10" width="9" height="11" fill="#fff" ${L}/>`,
    ),
    cut: IC.cut,
    copy: IC.copy,
    brush: sv(`<path d="M5 3h12v5H5zM11 8v4M9 12h4v9H9z" ${L}/>`),
    bucket: sv(
      `<path d="M5 11l6-6 7 7-6 6z" ${L}/><path d="M18.5 13.5s1.8 2.2 1.8 3.3a1.8 1.8 0 0 1-3.6 0c0-1.1 1.8-3.3 1.8-3.3z" fill="currentColor"/>`,
    ),
    fontA: sv(`<path d="M6 17L12 4l6 13M8.5 12h7" ${L}/>`),
    border: sv(
      `<rect x="4" y="4" width="16" height="16" ${L} stroke-dasharray="2 2"/><path d="M4 20h16" stroke="currentColor" stroke-width="2"/>`,
    ),
    align: sv(`<path d="M4 6h16M4 10h10M4 14h16M4 18h10" ${L}/>`),
    pct: sv(
      `<path d="M18 5L6 19" ${L}/><circle cx="7" cy="7" r="2.3" ${L}/><circle cx="17" cy="17" r="2.3" ${L}/>`,
    ),
    cond: sv(
      `<rect x="4" y="4" width="16" height="16" ${L}/><path d="M4 9h16M4 14h16" ${L}/><rect x="5" y="10" width="6" height="3" fill="#e0533a"/>`,
    ),
    table: sv(
      `<rect x="4" y="4" width="16" height="16" ${L}/><path d="M4 9h16M4 14h16M10 4v16" ${L}/><rect x="4" y="4" width="16" height="5" fill="#2e75b6" opacity=".6"/>`,
    ),
    cstyle: sv(
      `<rect x="4" y="4" width="16" height="16" ${L}/><path d="M4 12h16M12 4v16" ${L}/><rect x="4.5" y="4.5" width="7" height="7" fill="#f4b183"/>`,
    ),
    cells: sv(
      `<rect x="4" y="4" width="16" height="16" ${L}/><path d="M4 12h16M12 4v16" ${L}/>`,
    ),
    find: sv(
      `<circle cx="10.5" cy="10.5" r="6" ${L}/><path d="M15 15l5 5" ${L}/>`,
    ),
    sum: sv(`<path d="M17 5H6l6 7-6 7h11" ${L}/>`),
    addins: sv(
      `<rect x="4" y="4" width="7" height="7" ${L}/><rect x="13" y="4" width="7" height="7" ${L}/><rect x="4" y="13" width="7" height="7" ${L}/><rect x="13" y="13" width="7" height="7" ${L}/>`,
    ),
    analyze: sv(
      `<rect x="4" y="3" width="16" height="18" rx="2" ${L}/><path d="M8 15v2M12 11v6M16 8v9" ${L}/>`,
    ),
    x: sv(`<path d="M7 7l10 10M17 7L7 17" ${L}/>`),
    ok: sv(`<path d="M5 12l4 4 10-10" ${L}/>`),
    fxI: '<i class="xl-fxi">fx</i>',
    blank: sv(
      '<rect x="3" y="2" width="18" height="20" rx="1.5" fill="#fff" stroke="#8a94a6" stroke-width="1.2"/><path d="M3 7h18M3 12h18M3 17h18M9 2v20M15 2v20" stroke="#c8ced8" stroke-width="1"/>',
    ),
  };
  const sm = (t, ic, lab, o) =>
    `<span class="pp-sm${o && o.on ? " on" : ""}"${t ? ` data-t="${t}"` : ""}${o && o.title ? ` title="${esc(o.title)}"` : ""}>${ic}${lab ? esc(lab) : ""}</span>`;
  const big = (t, ic, lab) =>
    `<span class="pp-big"${t ? ` data-t="${t}"` : ""}>${ic}<small>${esc(lab)}</small></span>`;
  const grp = (lab, inner) =>
    `<div class="pp-grp"><div class="pp-gin">${inner}</div><div class="pp-gl">${esc(lab)}</div></div>`;
  const fillBtn = (s) =>
    `<span class="xl-fillb"><b data-t="xl:fill" title="Fill Color">${I.bucket}<i style="background:${esc(colorOf(s.lastFill) || "#ffff00")}"></i></b><b data-t="xl:fillarrow" title="Fill Color: more colors" class="xl-arr">${IC.chev}</b></span>`;
  const BTN = {
    fill: `<span class="xl-fillb pic"><b>${I.bucket}<i style="background:#ffff00"></i></b><b class="xl-arr">${IC.chev}</b></span>`,
    styles: `<span class="pp-sm">${I.cstyle}Cell Styles ⌄</span>`,
    save: `<span class="pp-sm">${I.save}Save</span>`,
    blank: `<span class="pp-big">${I.blank}<small>Blank workbook</small></span>`,
    fx: `<span class="xl-fxpic">${I.x}${I.ok}${I.fxI}<b>=B2+C2</b></span>`,
    name: `<span class="xl-namepic">A1 ⌄</span>`,
    tabhome: '<span class="pp-tabpic">Home</span>',
  };
  function ribbon(c) {
    const s = c.s;
    const cur = s.cells[s.act] || {};
    if (s.tab === "Home")
      return [
        grp(
          "Clipboard",
          `${big("", I.paste, "Paste")}<span class="pp-col">${sm("", I.cut, "")}${sm("", I.copy, "")}${sm("", I.brush, "")}</span>`,
        ),
        grp(
          "Font",
          `<span class="pp-col"><span class="xl-frow"><span class="pp-dd">Aptos Narrow ⌄</span><span class="pp-dd">11 ⌄</span><span class="xl-ab">A<sup>^</sup> A<sup>ˇ</sup></span></span><span class="xl-frow">${sm("xl:bold", "<b class='xl-B'>B</b>", "", { on: cur.b, title: "Bold" })}${sm("xl:italic", "<i class='xl-I'>I</i>", "", { on: cur.i, title: "Italic" })}${sm("xl:underline", "<u class='xl-U'>U</u>", "", { on: cur.u, title: "Underline" })}${sm("", I.border, "")}${fillBtn(s)}<span class="xl-fontc" title="Font Color">${I.fontA}<i></i></span></span></span>`,
        ),
        grp("Alignment", big("", I.align, "Alignment")),
        grp(
          "Number",
          `<span class="pp-col"><span class="pp-dd">General ⌄</span><span class="xl-frow"><span class="pp-sm">$ ⌄</span><span class="pp-sm">%</span><span class="pp-sm">,</span></span></span>`,
        ),
        grp(
          "Styles",
          `<span class="pp-col">${sm("", I.cond, "Conditional Formatting ⌄")}${sm("", I.table, "Format as Table ⌄")}${sm("xl:styles", I.cstyle, "Cell Styles ⌄", { on: s.pop === "styles" })}</span>`,
        ),
        grp("Cells", big("", I.cells, "Cells")),
        grp("Editing", big("", I.find, "Editing")),
        grp("Add-ins", big("", I.addins, "Add-ins")),
        grp("", big("", I.analyze, "Analyze Data")),
      ].join("");
    const OTHER = {
      Insert: [
        ["Tables", "PivotTable", I.table],
        ["Illustrations", "Pictures", I.cells],
        ["Charts", "Charts", I.analyze],
      ],
      "Page Layout": [
        ["Themes", "Themes", I.cstyle],
        ["Page Setup", "Margins", I.cells],
      ],
      Formulas: [
        ["Function Library", "Insert Function", `<i class="xl-fxi big">fx</i>`],
        ["Function Library", "AutoSum", I.sum],
      ],
      Data: [
        ["Get & Transform Data", "Get Data", I.table],
        ["Sort & Filter", "Sort", I.align],
      ],
      Review: [["Proofing", "Spelling", I.fontA]],
      View: [["Workbook Views", "Normal", I.cells]],
      Automate: [["Office Scripts", "New Script", I.cells]],
      Help: [["Help", "Help", I.find]],
    };
    return (OTHER[s.tab] || [])
      .map(([g, lab, ic]) =>
        grp(
          g,
          `<span class="pp-big off">${ic}<small>${esc(lab)}</small></span>`,
        ),
      )
      .join("");
  }
  const TABS = [
    "File",
    "Home",
    "Insert",
    "Page Layout",
    "Formulas",
    "Data",
    "Review",
    "View",
    "Automate",
    "Help",
  ];

  /* ---------- drawing the sheet ---------- */
  function cellHTML(c, ref, info) {
    const s = c.s;
    const x = s.cells[ref] || {};
    const v = valueOf(s, ref);
    const st = x.st && STYLE[x.st] ? STYLE[x.st].f : {};
    const fill = colorOf(x.fill) || st.fill || null;
    let color = st.color || (fill && dark(fill) ? "#ffffff" : null);
    const num = typeof v === "number" || isErr(v);
    const p = parse(ref);
    const cls = ["xl-c"];
    if (num) cls.push("num");
    if (info.sel) cls.push("sel");
    if (info.act) cls.push("act");
    if (info.point) cls.push("point");
    if (x.b || st.b) cls.push("b");
    if (x.i) cls.push("i");
    if (x.u) cls.push("u");
    if (st.big) cls.push("big");
    // text runs on into the next cells while they are empty
    if (!num && isText(v)) {
      const nx = COLS[ci(p.c) + 1];
      if (nx && raw(s, refOf(nx, p.r)) === "") cls.push("ov");
    }
    const sty = [`width:${wOf(s, p.c)}px`];
    if (fill) sty.push(`background-color:${fill}`);
    if (color) sty.push(`color:${color}`);
    if (st.box) sty.push(`box-shadow:inset 0 0 0 1px ${st.box}`);
    if (st.under) sty.push(`border-bottom:3px solid ${st.under}`);
    if (st.over) sty.push(`border-top:1px solid ${st.over}`);
    const ed = s.edit && !s.edit.bar && s.edit.ref === ref ? s.edit : null;
    const keys = ed
      ? ed.mode === "edit"
        ? "CtrlEnter Tab Escape"
        : "CtrlEnter Tab Escape Up Down Left Right"
      : "CtrlEnter Tab Escape Up Down Left Right F2 Delete";
    const input = info.act
      ? `<input class="xl-in${ed ? " on" : ""}" data-t="xl:in" data-keys="${keys}" value="${esc(ed ? ed.v : "")}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cell ${ref}"${ed ? ` style="min-width:${Math.max(wOf(s, p.c), ed.v.length * 7 + 8)}px"` : ""}>`
      : "";
    return `<span class="${cls.join(" ")}" data-t="xl:c:${ref}" data-drag style="${sty.join(";")}"><span class="xl-v">${esc(v === "" ? "" : show(v))}</span>${x.dd ? '<i class="xl-dd">⌄</i>' : ""}${input}</span>`;
  }
  function sheetHTML(c) {
    const s = c.s;
    const sel = new Set(selRefs(s));
    const a = parse(s.act);
    const k = s.sel.k;
    const selCols = new Set([...sel].map((r) => parse(r).c));
    const selRows = new Set([...sel].map((r) => parse(r).r));
    const head = `<div class="xl-hr"><b class="xl-corner" data-t="xl:all"></b>${COLS.map(
      (col) =>
        `<b class="xl-ch${selCols.has(col) ? " on" : ""}${(k === "col" && s.sel.c === col) || k === "all" ? " full" : ""}" data-t="xl:col:${col}" style="width:${wOf(s, col)}px">${col}<i class="xl-edge" data-t="xl:edge:${col}" data-drag></i></b>`,
    ).join("")}</div>`;
    let rows = "";
    for (let r = 1; r <= NR; r++) {
      rows += `<div class="xl-row"><b class="xl-rh${selRows.has(r) ? " on" : ""}${(k === "row" && s.sel.r === r) || k === "all" ? " full" : ""}" data-t="xl:row:${r}">${r}</b>${COLS.map(
        (col) => {
          const ref = refOf(col, r);
          return cellHTML(c, ref, {
            act: ref === s.act,
            sel: sel.size > 1 && sel.has(ref) && ref !== s.act,
            point: s.point === ref,
          });
        },
      ).join("")}</div>`;
    }
    return `<div class="xl-grid">${head}${rows}</div>`;
  }
  function paletteHTML() {
    const sw = (id) =>
      `<b class="xl-sw" data-t="xl:color:${id}" title="${esc(COLORS[id].name)}" style="background:${COLORS[id].c}"></b>`;
    let theme = `<div class="xl-pr">${THEME.map((x, col) => sw(`t${col}-0`)).join("")}</div><div class="xl-pshades">`;
    for (let row = 1; row <= 5; row++)
      theme += `<div class="xl-pr">${THEME.map((x, col) => sw(`t${col}-${row}`)).join("")}</div>`;
    theme += "</div>";
    return `<div class="xl-pop xl-pal"><div class="xl-ph">Theme Colors</div>${theme}<div class="xl-ph">Standard Colors</div><div class="xl-pr">${STANDARD.map(([id]) => sw(id)).join("")}</div><div class="xl-pi" data-t="xl:color:none">No Fill</div><div class="xl-pi off">More Colors...</div></div>`;
  }
  function stylesHTML() {
    return `<div class="xl-pop xl-sty">${STYLES.map(
      (g) =>
        `<div class="xl-ph">${esc(g.h)}</div><div class="xl-sg">${g.list
          .map(([id, name, f]) => {
            const sty = [];
            if (f.fill) sty.push(`background:${f.fill}`);
            if (f.color) sty.push(`color:${f.color}`);
            if (f.box) sty.push(`box-shadow:inset 0 0 0 1px ${f.box}`);
            if (f.under) sty.push(`border-bottom:3px solid ${f.under}`);
            if (f.over) sty.push(`border-top:1px solid ${f.over}`);
            return `<b class="xl-si${f.b ? " b" : ""}${f.big ? " big" : ""}" data-t="xl:style:${id}" style="${sty.join(";")}">${esc(name)}</b>`;
          })
          .join("")}</div>`,
    ).join("")}</div>`;
  }
  function homeHTML(c) {
    const recent = c.files("Documents").filter((f) => c.kindOf(f) === "sheet");
    return `<div class="xl-home"><div class="xl-hside"><span class="xl-happ">${APPIC}Excel</span><span class="on">⌂ Home</span><span>＋ New</span><span data-t="xl:open">🗀 Open</span></div><div class="xl-hmain"><h3>Good morning</h3><div class="xl-new"><span class="xl-blank" data-t="xl:blank">${I.blank}<small>Blank workbook</small></span></div><h4>Recent</h4><div class="xl-recent">${recent.map((f) => `<div class="xl-rec" data-t="xl:recent:${esc(f.name)}">${c.fileIcon(f)}<span>${esc(f.name)}</span><small>Documents</small></div>`).join("") || '<div class="ms-empty">You have not opened any workbooks yet.</div>'}</div></div></div>`;
  }
  function view(c) {
    const s = c.s;
    if (s.home) return homeHTML(c);
    const tabH = TABS.map(
      (t) =>
        `<span class="pp-tab${s.tab === t ? " on" : ""}" data-t="xl:tab:${t}">${esc(t)}</span>`,
    ).join("");
    const a = s.act;
    const bar = s.edit ? s.edit.v : raw(s, a);
    const mode = s.edit
      ? s.point
        ? "Point"
        : s.edit.mode === "edit"
          ? "Edit"
          : "Enter"
      : "Ready";
    // Excel's status bar adds up the numbers you select
    const nums = selRefs(s)
      .map((r) => valueOf(s, r))
      .filter((v) => typeof v === "number");
    const stat =
      nums.length > 1
        ? `<span>Average: ${show(nums.reduce((x, y) => x + y, 0) / nums.length)}</span><span>Count: ${nums.length}</span><span>Sum: ${show(nums.reduce((x, y) => x + y, 0))}</span>`
        : "";
    const pop =
      s.pop === "fill" ? paletteHTML() : s.pop === "styles" ? stylesHTML() : "";
    return `<div class="pp xl"><div class="pp-qa"><span class="pp-auto">AutoSave <i class="pp-tg"></i> Off</span><span class="xl-qb" data-t="xl:save" title="Save">${I.save}</span><span class="xl-qb">${I.undo}</span><span class="xl-qb">${I.redo}</span><span>${esc(s.book)}${s.saved ? "" : ""} - Excel</span><span class="pp-sp"></span><span class="pp-srch">${IC.search} Search</span></div><div class="pp-tabs">${tabH}<span class="pp-sp"></span><span class="pp-share">Share ⌄</span></div><div class="pp-rib">${ribbon(c)}</div><div class="xl-fbar"><span class="xl-name" data-t="xl:name">${esc(a)}<i>⌄</i></span><span class="xl-fbtn">⋮ ${I.x}${I.ok}${I.fxI}</span><input class="xl-fx" data-t="xl:fx" data-keys="CtrlEnter Tab Escape" value="${esc(bar)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Formula Bar"></div>${sheetHTML(c)}<div class="xl-tabs"><span>◀ ▶</span><span class="xl-sheet">Sheet1</span><span>＋</span></div><div class="pp-status xl-status"><span>${mode}</span><span class="pp-sp"></span>${stat}<span>100%</span></div>${pop}</div>`;
  }

  /* ---------- doing things ---------- */
  function openBook(c, f) {
    const s = c.s;
    load(s, f.data || (PRESETS[f.sheet] || PRESETS.blank)());
    s.book = f.name.replace(/\.xlsx?$/i, "");
    s.saved = true;
    s.home = false;
    s.tab = "Home";
  }
  function save(c, as) {
    const s = c.s;
    commit(c);
    if (s.saved && !as) {
      const f = c.files("Documents").find((x) => x.name === s.book + ".xlsx");
      if (f) {
        f.data = snapshot(s);
        return c.toast(`${s.book}.xlsx is saved.`);
      }
    }
    c.dialog({
      title: "Save As",
      mode: "save",
      folder: "Documents",
      name: s.book,
      ok: "Save",
      type: "Excel Workbook (*.xlsx)",
      onOk: (n, fo) => {
        const name = /\.xlsx?$/i.test(n) ? n : n + ".xlsx";
        const list = c.files(fo);
        const old = list.find((x) => x.name === name);
        const data = snapshot(s);
        if (old) old.data = data;
        else c.addFile(fo, { name, kind: "sheet", kb: 9, data });
        s.book = name.replace(/\.xlsx?$/i, "");
        s.saved = true;
        c.toast(`${name} is saved in ${c.FOLDERS[fo]}.`);
      },
    });
  }
  // a click on a cell while you type a formula after = + - * / ( puts its name in the formula
  const pointing = (s) =>
    s.edit && /^=/.test(s.edit.v) && /[=+\-*/(,:]$/.test(s.edit.v.trim());

  M.app("excel", {
    name: "Excel",
    search: ["excel", "spreadsheet", "sheet", "microsoft excel"],
    ic: APPIC,
    pinned: true,
    keys: ["Up", "Down", "Left", "Right", "Tab", "F2", "Delete", "CtrlEnter"],
    button: (b) => BTN[b],
    targets: [
      /^xl:c:[A-N]\d{1,2}$/,
      /^xl:(in|fx|name|all|fill|fillarrow|styles|bold|italic|underline|save|blank|open)$/,
      /^xl:row:\d{1,2}$/,
      /^xl:col:[A-N]$/,
      /^xl:edge:[A-N]$/,
      /^xl:tab:[A-Z][\w ]*$/,
      /^xl:color:[\w-]+$/,
      /^xl:style:[\w-]+$/,
      /^xl:recent:.+$/,
    ],
    title: (c) => (c.s.home ? "Excel" : `${c.s.book} - Excel`),
    init(start) {
      const s = { tab: "Home", lastFill: "yellow", book: "Book1", home: true };
      load(s, {});
      if (start.xl) loadStart(s, start.xl);
      return s;
    },
    onOpen(c, o) {
      if (o.file) openBook(c, o.file);
    },
    view,
    input(c, t, v) {
      const s = c.s;
      if (t === "xl:in") {
        if (!s.edit) s.edit = { ref: s.act, v, mode: "enter" };
        s.edit.v = v;
        s.edit.bar = false;
        const el = c.find("xl:in");
        if (el) {
          el.classList.add("on");
          el.dataset.keys =
            s.edit.mode === "edit"
              ? "CtrlEnter Tab Escape"
              : "CtrlEnter Tab Escape Up Down Left Right";
          el.style.minWidth =
            Math.max(wOf(s, parse(s.act).c), v.length * 7 + 8) + "px";
        }
        const fx = c.find("xl:fx");
        if (fx) fx.value = v;
      } else if (t === "xl:fx") {
        if (!s.edit) s.edit = { ref: s.act, v, mode: "edit" };
        s.edit.v = v;
        s.edit.bar = true;
      }
    },
    dragPlan(c, s) {
      if (/^xl:edge:/.test(s.t))
        return { from: [0.5, 0.5], to: [s.px ?? 0.6, 0.5] };
      return null;
    },
    act(c, kind, t, info, b) {
      const s = c.s;
      if (b[0] === "key") {
        if (s.home || c.st.fd) return;
        const k = b[1];
        if (k === "Escape") {
          s.edit = null;
          s.point = null;
          s.pop = null;
          return;
        }
        if (k === "F2") {
          if (!s.edit) s.edit = { ref: s.act, v: raw(s, s.act), mode: "edit" };
          return;
        }
        if (k === "Delete") {
          if (s.edit) return;
          selRefs(s).forEach((r) => setRaw(s, r, ""));
          s.saved = false;
          return;
        }
        const was = s.edit ? s.edit.ref : s.act;
        commit(c);
        s.act = was;
        if (k === "Enter") move(s, 0, 1);
        else if (k === "Tab" || k === "Right") move(s, 1, 0);
        else if (k === "Left") move(s, -1, 0);
        else if (k === "Up") move(s, 0, -1);
        else if (k === "Down") move(s, 0, 1);
        else if (k === "CtrlEnter") s.sel = { k: "cell" };
        return;
      }
      if (b[0] !== "xl") return false;
      const what = b[1];
      if (what === "blank") {
        load(s, {});
        s.book = "Book1";
        s.saved = false;
        s.home = false;
        return;
      }
      if (what === "open")
        return c.dialog({
          title: "Open",
          mode: "open",
          folder: "Documents",
          kinds: ["sheet"],
          ok: "Open",
          type: "All Excel Files",
          onOk: (f) => openBook(c, f),
        });
      if (what === "recent") {
        const f = c
          .files("Documents")
          .find((x) => x.name === b.slice(2).join(":"));
        if (f) openBook(c, f);
        return;
      }
      if (what === "tab") {
        commit(c);
        const tab = b.slice(2).join(":");
        if (tab === "File") return save(c, false);
        s.tab = tab;
        s.pop = null;
        return;
      }
      if (what === "save") return save(c, false);
      // the colors and styles close their box
      if (what === "color") {
        commit(c);
        const id = b[2] === "none" ? null : b[2];
        fillSel(c, id);
        if (id) s.lastFill = id;
        s.pop = null;
        return;
      }
      if (what === "style") {
        commit(c);
        styleSel(c, b[2]);
        s.pop = null;
        return;
      }
      if (what === "fillarrow") {
        s.pop = s.pop === "fill" ? null : "fill";
        return;
      }
      if (what === "styles") {
        s.pop = s.pop === "styles" ? null : "styles";
        return;
      }
      s.pop = null;
      if (what === "fill") {
        commit(c);
        fillSel(c, s.lastFill);
        return;
      }
      if (what === "bold" || what === "italic" || what === "underline") {
        commit(c);
        const f = what[0];
        const refs = selRefs(s);
        const on = !(s.cells[s.act] || {})[f];
        refs.forEach((r) => {
          if (!s.cells[r]) s.cells[r] = { v: "" };
          s.cells[r][f] = on;
        });
        return;
      }
      if (what === "edge") {
        const col = b[2];
        if (kind === "dbl") {
          // fit the longest text of the column
          let w = 20;
          for (let r = 1; r <= NR; r++) {
            const v = valueOf(s, refOf(col, r));
            w = Math.max(w, show(v).length * 7 + 10);
          }
          s.widths[col] = w;
          return;
        }
        if (kind === "drag") {
          const to = String(info.to || "").split(":");
          const dc =
            to[1] === "col" || to[1] === "edge"
              ? to[2]
              : to[1] === "c" && parse(to[2])
                ? parse(to[2]).c
                : null;
          if (!dc) return;
          const px = info.at && info.at.px != null ? info.at.px : 0.5;
          const x =
            leftOf(s, dc) + (to[1] === "edge" ? wOf(s, dc) : px * wOf(s, dc));
          s.widths[col] = Math.max(14, Math.round(x - leftOf(s, col)));
          return;
        }
        return;
      }
      if (what === "fx") {
        if (!s.edit)
          s.edit = { ref: s.act, v: raw(s, s.act), mode: "edit", bar: true };
        return;
      }
      if (what === "in" || what === "name") return;
      if (what === "c") {
        const ref = b[2];
        if (kind === "drag") {
          commit(c);
          const to = String(info.to || "").split(":");
          s.act = ref;
          if (to[1] === "c" && parse(to[2]) && to[2] !== ref)
            s.sel = { k: "range", b: to[2] };
          else s.sel = { k: "cell" };
          return;
        }
        if (pointing(s) && ref !== s.edit.ref) {
          s.edit.v += ref;
          s.point = ref;
          return;
        }
        commit(c);
        s.act = ref;
        s.sel = { k: "cell" };
        if (kind === "dbl") s.edit = { ref, v: raw(s, ref), mode: "edit" };
        return;
      }
      commit(c);
      if (what === "row") {
        s.act = refOf("A", +b[2]);
        s.sel = { k: "row", r: +b[2] };
      } else if (what === "col") {
        s.act = refOf(b[2], 1);
        s.sel = { k: "col", c: b[2] };
      } else if (what === "all") {
        s.act = "A1";
        s.sel = { k: "all" };
      }
    },
    // the cell you type in gets the keyboard on a computer (a tablet opens its keyboard when you double-tap a cell)
    after(c, scr) {
      const s = c.s;
      if (s.home || c.st.fd || c.demoing()) return;
      const a = document.activeElement;
      if (a && a !== document.body && !scr.contains(a)) return;
      const el = scr.querySelector(s.edit && s.edit.bar ? ".xl-fx" : ".xl-in");
      if (!el) return;
      if (s.edit || matchMedia("(hover: hover)").matches) {
        el.focus({ preventScroll: true });
        if (s.edit) el.setSelectionRange(el.value.length, el.value.length);
      }
    },
  });

  // the free-play tile on an Excel page
  M.label = "Mini Excel";
  M.ic = "📊";
  M.hint =
    "A pretend computer with Excel. Click a cell and type, use the arrow keys, add colors and make formulas like =B2+C2. Nothing can break!";
  M.about = "Play on a pretend computer with Excel";
})();
