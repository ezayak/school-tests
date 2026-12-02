// Ukrainian language and reading lessons (Optima, Grade 3): «Українська мова» (Кравцова, Придаток, Романова, Ч. 1)
// and «Українська література» (А. Савчук «Українська мова та читання», Ч. 2). Everything on screen is in Ukrainian.
// <body data-view="list">   → the subject page: window.UA_LESSONS (lessons.js), a side bar with the book's sections, one card per lesson;
//                             on the reading page also «🚀 Складова ракета» (window.READINGS from texts.js, the shared/reading.js texts).
// <body data-view="lesson"> → one lesson: window.UA_LESSON (lesson-N.js). Home = the title and two tabs of tiles:
//   reading (L.texts):  📖 Текст   – one tile per text; the reader shows it whole, syllable by syllable, word by word or
//                                    sentence by sentence (the syllable / word / sentence in colour; ← → or a tap by hand;
//                                    🔊 reads each one aloud; a tap on a word starts there). ▶ Старт / ⏸ Пауза / ⏹ Стоп run a
//                                    stopwatch (every mode) while the child moves the colour; with ⏩ Само on, ▶ also moves it
//                                    by itself at the 🐢 … 🐇 speed. Read to the end → ✓ (and the time).
//                       ❓ Питання – one tile per group; a group shows its questions one at a time, as slides.
//   language (L.learn): 📘 Урок    – one tile per slide: the rule with the book's examples (← →).
//                       ✏️ Вправи  – one tile per group of exercises, one exercise at a time, with a strip of them on top.
// Rows of an exercise / question: {q, ch: [...], a} (choose; a: [..] = several), {q, word: "звуки", alt} (letter tiles),
// {q, order: [words], alt: [[...]]} (word tiles in order), {q, open: "model answer"} (said aloud, nothing to check).
// ✓ Готово checks; all right → done (saved on the device). 💡 Підказка = help lines, 📝 Відповідь = the answers.
// An item's mean (a proverb's meaning …) is shown in a box beside the choices.
// The page loads shared/common.js (Kit.dragTiles, Kit.voice), its lesson-N.js, then this file; styles: lesson.css, math-uk.css
// (the lesson layout shared with Optima Math), drag-words.css (tiles), ukr-lesson.css; a reading lesson also loads shared/text-reader.js
// (before this file) and text-reader.css: the 📖 Текст reader.
(function () {
  "use strict";
  const { esc, shuf } = Kit;
  const app = document.getElementById("app");
  const view = document.body.dataset.view || "lesson";
  const HOME = "../../../index.html";
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        return v === null ? d : JSON.parse(v);
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    },
  };
  // finished lessons on this device, by page path (every text read and every exercise done)
  const COMPLETE = "ua-complete";
  const pageKey = (path) => new URL(path, location.href).pathname;
  // [word] → a highlighted word
  const kw = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<b class="mu-kw">$1</b>');
  const plain = (t) => String(t ?? "").replace(/[[\]]/g, "");
  const top0 = () => window.scrollTo({ top: 0 });
  // 1 вправа, 2 вправи, 5 вправ
  const plural = (n, [one, few, many]) =>
    n % 10 === 1 && n % 100 !== 11
      ? one
      : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)
        ? few
        : many;

  /* ================= list of lessons ================= */
  if (view === "list") {
    const M = window.UA_LESSONS || { grade: 3, parts: [] };
    const R = window.READINGS;
    const complete = store.get(COMPLETE, {});
    const [w1, w2] = M.subject.split(" ");
    app.innerHTML = `<section class="hub-head">
    <div class="topbar"><a class="back" href="${HOME}">← Усі ігри</a><span class="eyebrow">${esc(M.grade)} клас · ${esc(M.subject)}</span></div>
    <h1 class="hero-title"><span class="p">${esc(w1)}</span> <span class="k">${esc(w2 || "")}</span></h1>
  </section>
  <div id="secs"></div>`;
    const secs = M.parts.map((p, i) => ({
      k: p.k || "part-" + (i + 1),
      ic: p.ic,
      t: p.tab || p.t,
      n: p.items.length,
      html: `<h2 class="mu-part">${esc(p.t)}</h2><div class="items">${p.items.map((it) => Kit.lessonCard({ ...it, done: complete[pageKey(it.path)] && "✓ Пройдено" }, "Урок")).join("")}</div>`,
    }));
    // the reading page: the syllable-rocket texts (shared/reading.js) are one more part
    if (R)
      secs.push({
        k: "rocket",
        ic: "🚀",
        t: "Складова ракета",
        n: R.items.length,
        html: `<h2 class="mu-part">Складова ракета</h2><p class="howto">${esc(R.intro || "")}</p><div class="items">${R.items.map((it) => Kit.lessonCard(it, "Текст")).join("")}</div>`,
      });
    Kit.sideNav(document.getElementById("secs"), secs);
    document.title = `${M.subject} · ${M.grade} клас`;
    return;
  }

  /* ================= one lesson ================= */
  const L = window.UA_LESSON;
  const SUBJ = L.subject;
  const K = "ua-" + L.key; // saved: tab, done exercises, chosen answers, texts read, reader settings
  const pic = (name) => `${L.img}${name}.jpg`;
  const V = Kit.voice("uk-UA");
  const sayAll = (t) => {
    V.hush();
    String(t)
      .split(/(?<=[.!?…:;])\s+/)
      .map((x) => x.trim())
      .filter((x) => /[\p{L}\d]/u.test(x))
      .forEach((x) => V.say(x));
  };
  const sayBtn = (id) =>
    V.ok
      ? `<button type="button" class="abtn mu-say" id="${id}" aria-label="Прочитати">🔊</button>`
      : "";
  const done = store.get(K + "-done", {});
  const vals = store.get(K + "-vals", {});
  const read = store.get(K + "-read", {});
  const TEXTS = L.texts || [];
  const LEARN = L.learn || [];
  // every exercise has an id: k, or its book number, or "group-place" (questions have no numbers)
  L.groups.forEach((g, gi) =>
    g.items.forEach(
      (it, k) =>
        (it.id = it.k || (it.n != null ? String(it.n) : `${gi + 1}-${k + 1}`)),
    ),
  );
  const finished = () =>
    TEXTS.every((_, i) => read[i]) &&
    L.groups.every((g) => g.items.every((it) => done[it.id]));
  const saveFinished = () => {
    if (!finished()) return false;
    const c = store.get(COMPLETE, {});
    c[pageKey(location.href)] = true;
    store.set(COMPLETE, c);
    return true;
  };
  const lit = TEXTS.length > 0;
  const TABS = lit
    ? [
        { k: "read", ic: "📖", t: "Текст", sub: "читаємо" },
        { k: "tasks", ic: "❓", t: "Питання", sub: "до тексту" },
      ]
    : [
        { k: "learn", ic: "📘", t: "Урок", sub: "правило" },
        { k: "tasks", ic: "✏️", t: "Вправи", sub: "з підручника" },
      ];
  let tab = store.get(K + "-tab", TABS[0].k);
  if (!TABS.some((t) => t.k === tab)) tab = TABS[0].k;
  document.title = `${L.title} · ${SUBJ}`;

  let keyFn = null; // the keys of the screen on show (the reader: ← → space)
  let stopFn = null; // stops the reader's timer
  document.addEventListener("keydown", (e) => {
    if (keyFn && keyFn(e)) e.preventDefault();
  });
  function leave() {
    V.hush();
    keyFn = null;
    if (stopFn) stopFn();
    stopFn = null;
  }
  const tile = (m, data) =>
    `<button type="button" class="mode${m.done ? " done" : ""}" ${data}><span class="mi-ic">${esc(m.ic)}</span><b>${esc(m.t)}</b><small>${esc(m.sub)}</small>${m.done ? '<span class="tick" aria-label="зроблено">✓</span>' : ""}</button>`;
  const hud = (t, count) =>
    `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="До уроку">←</button><span class="qnum">${esc(t)}</span>${count ? `<span class="count">${count}</span>` : ""}</div>`;
  const bindHome = () => (document.getElementById("homeBtn").onclick = home);

  /* ---------- home: tabs and tiles ---------- */
  function home() {
    leave();
    const unit = lit
      ? ["питання", "питання", "питань"]
      : ["вправа", "вправи", "вправ"];
    let tiles;
    if (tab === "read")
      tiles = TEXTS.map((x, i) =>
        tile(
          {
            ic: x.ic || "📖",
            t: x.t,
            sub: [x.kind, x.author].filter(Boolean).join(" · "),
            done: read[i],
          },
          `data-x="${i}" id="x-${i}"`,
        ),
      );
    else if (tab === "learn")
      tiles = LEARN.map((c, i) =>
        tile(
          { ic: c.ic || "📘", t: c.t, sub: `Слайд ${i + 1}` },
          `data-i="${i}" id="i-${i}"`,
        ),
      );
    else
      tiles = L.groups.map((g, gi) => {
        const n = g.items.length,
          d = g.items.filter((it) => done[it.id]).length;
        return tile(
          {
            ic: g.ic,
            t: g.t,
            sub: `${n} ${plural(n, unit)}${d && d < n ? ` · ✓ ${d}` : ""}`,
            done: d === n,
          },
          `data-g="${gi}" id="g-${gi}"`,
        );
      });
    // the start of the lesson (like the other lessons): no frame; "← Subject" and the lesson's place on top,
    // the two parts as one big switch, the tiles on the page below it
    app.innerHTML = `<section class="les-start mu-start">
    <div class="les-bar"><a class="back" href="index.html">← ${esc(SUBJ)}</a><span class="les-where">Урок ${esc(L.n)} · ${esc(L.pages)}</span></div>
    <div class="mu-head"><h1 class="les-title">${esc(L.title)}</h1>${saveFinished() ? '<span class="mu-fin">✓ Урок пройдено</span>' : ""}</div>
    <div class="les-parts" role="group" aria-label="Розділ">${TABS.map((t) => `<button type="button" id="tab-${t.k}" data-tab="${t.k}" aria-pressed="${tab === t.k}"><span class="pi" aria-hidden="true">${t.ic}</span><span class="pt"><b>${esc(t.t)}</b><small>${esc(t.sub)}</small></span></button>`).join("")}</div>
    <div class="les-panel"><div class="modes">${tiles.join("")}</div></div>
  </section>`;
    app.querySelectorAll("[data-tab]").forEach(
      (b) =>
        (b.onclick = () => {
          tab = b.dataset.tab;
          store.set(K + "-tab", tab);
          home();
        }),
    );
    app
      .querySelectorAll("[data-x]")
      .forEach((b) => (b.onclick = () => reader(+b.dataset.x)));
    app
      .querySelectorAll("[data-i]")
      .forEach((b) => (b.onclick = () => slide(+b.dataset.i)));
    app.querySelectorAll("[data-g]").forEach(
      (b) =>
        (b.onclick = () => {
          const items = L.groups[+b.dataset.g].items;
          group(
            +b.dataset.g,
            Math.max(
              0,
              items.findIndex((it) => !done[it.id]),
            ),
          );
        }),
    );
  }

  /* ---------- 📖 Текст: the reader (shared/text-reader.js) ---------- */
  function reader(xi) {
    leave();
    const X = TEXTS[xi];
    const R = TextReader.open({
      host: app,
      text: X,
      voice: V,
      hud: hud(
        `📖 ${X.t}`,
        TEXTS.length > 1 ? `${xi + 1} / ${TEXTS.length}` : "",
      ),
      task: X.task ? kw(X.task) : "",
      img: X.img ? pic(X.img) : "",
      set: store.get(K + "-reader", {}),
      save: (s) => store.set(K + "-reader", s),
      end(t, fb) {
        read[xi] = true;
        store.set(K + "-read", read);
        fb.innerHTML = `<div class="fb ok"><b>🎉 Кінець! Текст прочитано.</b><span>${t ? `${t}. ` : ""}${L.groups.length ? "Тепер — питання до тексту." : ""}</span>${L.groups.length ? '<button type="button" class="btn" id="toQ">❓ До питань →</button>' : ""}</div>`;
        const q = document.getElementById("toQ");
        if (q)
          q.onclick = () => {
            tab = "tasks";
            store.set(K + "-tab", tab);
            home();
          };
      },
    });
    bindHome();
    keyFn = R.key;
    stopFn = R.stop;
  }

  /* ---------- 📘 Урок: one slide at a time ---------- */
  function slide(i) {
    leave();
    const n = LEARN.length;
    const c = LEARN[i];
    const vis =
      c.img || c.ex
        ? `<div class="mu-lv">${c.img ? `<img class="mu-pic" src="${esc(pic(c.img))}" alt="">` : ""}${c.ex ? `<div class="mu-ex ua-ex">${c.ex.map((x) => `<div>${kw(x)}</div>`).join("")}</div>` : ""}</div>`
        : "";
    app.innerHTML = `${hud("📘 Урок", `${i + 1} / ${n}`)}<section class="card pop mu-slide">
    <div class="mu-lh"><span class="mu-ic" aria-hidden="true">${esc(c.ic || "📘")}</span><h2>${esc(c.t)}</h2>${sayBtn("sq")}</div>
    <div class="mu-lb${vis ? "" : " one"}"><div class="mu-lt">${c.lines.map((l) => `<p>${kw(l)}</p>`).join("")}${c.text ? `<p class="mu-text">${esc(c.text)}</p>` : ""}</div>${vis}</div>
    ${c.from ? `<span class="mu-from">📖 ${esc(c.from)}</span>` : ""}
    <div class="dotsnav">${LEARN.map((_, k) => `<button type="button" class="dot${k === i ? " on" : ""}" data-go="${k}" aria-label="Слайд ${k + 1}"></button>`).join("")}</div>
    <div class="nav"><button type="button" class="btn ghost" id="prevBtn" aria-label="Назад"${i ? "" : " disabled"}>←</button><button type="button" class="btn" id="nextBtn" aria-label="${i + 1 < n ? "Далі" : "До уроку"}">${i + 1 < n ? "→" : "✓"}</button></div>
  </section>`;
    bindHome();
    const sq = document.getElementById("sq");
    if (sq)
      sq.onclick = () =>
        sayAll(
          plain([c.t, ...c.lines, c.text || "", ...(c.ex || [])].join(". ")),
        );
    app
      .querySelectorAll("[data-go]")
      .forEach((b) => (b.onclick = () => slide(+b.dataset.go)));
    document.getElementById("prevBtn").onclick = () => i && slide(i - 1);
    document.getElementById("nextBtn").onclick = () =>
      i + 1 < n ? slide(i + 1) : home();
    top0();
  }

  /* ---------- ✏️ Вправи / ❓ Питання: one at a time ---------- */
  const kindOf = (r) =>
    r.ch ? "ch" : r.word ? "word" : r.order ? "order" : "open";
  function group(gi, k) {
    leave();
    const G = L.groups[gi];
    const items = G.items;
    const it = items[k];
    const last = k === items.length - 1;
    const rows = (it.rows || []).map((r) => ({ ...r, kind: kindOf(r) }));
    const saved = vals[it.id] || {};
    const label = (x, j) => x.chip || (x.n != null ? `№${x.n}` : String(j + 1));
    const chips = () =>
      items
        .map(
          (x, j) =>
            `<button type="button" class="mu-chip${done[x.id] ? " done" : ""}${j === k ? " cur" : ""}" data-go="${j}" aria-label="${esc(label(x, j))}${done[x.id] ? ", зроблено" : ""}">${done[x.id] ? "✓ " : ""}${esc(label(x, j))}${x.hw ? '<span class="mu-hw" aria-label="домашнє">🏠</span>' : ""}</button>`,
        )
        .join("");
    const rowHTML = (r, ri) => {
      const q = r.q ? `<span class="mu-rq">${kw(r.q)}</span>` : "";
      if (r.kind === "ch") {
        const sel = saved[ri] || [];
        const multi = [].concat(r.a).length > 1;
        return `<div class="mu-row mu-qrow">${q}${multi ? '<span class="ua-many">Обери кілька.</span>' : ""}<span class="mu-chs">${r.ch.map((c) => `<button type="button" class="mu-ch${sel.includes(c) ? " on" : ""}" data-c="${ri}" data-v="${esc(c)}" data-multi="${multi}">${esc(c)}</button>`).join("")}</span></div>`;
      }
      if (r.kind === "word" || r.kind === "order")
        return `<div class="mu-row mu-qrow ua-tl">${q}<div class="line ua-line" id="L-${ri}"></div><div class="bank ua-bank" id="B-${ri}"></div></div>`;
      return `<div class="mu-row mu-qrow">${q}<p class="ua-open">🗣️ Скажи відповідь уголос. Тоді відкрий 📝 Відповідь і порівняй.</p></div>`;
    };
    const answerOf = (r) =>
      r.kind === "ch"
        ? [].concat(r.a).join(", ")
        : r.kind === "word"
          ? r.word
          : r.kind === "order"
            ? r.order.join(", ")
            : r.open;
    const solution = () =>
      `<div class="ua-sol">${rows.map((r) => `<div class="mu-sol">${r.q ? `<div>${kw(r.q)}</div>` : ""}<b>${esc(answerOf(r))}</b></div>`).join("")}${(it.x || []).map((x) => `<p>${kw(x)}</p>`).join("")}</div>`;
    const head =
      it.n != null
        ? `№ ${it.n}`
        : it.chip || (lit ? `Питання ${k + 1}` : `${k + 1}`);
    app.innerHTML = `${hud(`${G.ic} ${G.t}`, `${k + 1} / ${items.length}`)}<section class="card pop mu-taskcard${done[it.id] ? " is-done" : ""}">
    <div class="mu-strip">${chips()}</div>
    <div class="mu-task">
      <div class="mu-side">
        <div class="mu-qh"><span class="mu-num">${esc(head)}</span>${it.hw ? '<span class="mu-hwtag">🏠 домашнє</span>' : ""}${it.p ? `<span class="mu-pg">с. ${esc(it.p)}</span>` : ""}${sayBtn("sq")}</div>
        <p class="mu-q">${kw(it.q)}</p>
        ${it.tip ? `<p class="mu-tip">${kw(it.tip)}</p>` : ""}
        ${it.mean ? `<div class="ua-mean"><b>💭 Що означає</b><p>${kw(it.mean)}</p></div>` : ""}
        ${it.ic ? `<span class="ua-big" aria-hidden="true">${esc(it.ic)}</span>` : ""}
        ${it.img ? `<img class="mu-pic" src="${esc(pic(it.img))}" alt="">` : ""}
        <div class="mu-box" id="helpBox" hidden><b>💡 Підказка</b>${(it.help || []).map((h) => `<p>${kw(h)}</p>`).join("")}</div>
        <div class="mu-box" id="solBox" hidden><b>📝 Відповідь</b>${solution()}</div>
      </div>
      <div class="mu-main">
        <div class="mu-rows">${rows.map(rowHTML).join("")}</div>
        <div class="mu-acts">
          ${it.help ? '<button type="button" class="btn ghost" id="helpBtn">💡 Підказка</button>' : ""}
          <button type="button" class="btn ghost" id="solBtn">📝 Відповідь</button>
          <button type="button" class="btn" id="okBtn">✓ Готово</button>
        </div>
        <div class="mu-fb" id="fb" aria-live="polite">${done[it.id] ? '<div class="fb ok"><b>✓ Зроблено!</b></div>' : ""}</div>
        <div class="mu-nav">
          <button type="button" class="btn ghost" id="prevBtn"${k ? "" : " disabled"}>← Назад</button>
          <button type="button" class="btn" id="nextBtn">${last ? (lit ? "До питань ✓" : "До вправ ✓") : "Далі →"}</button>
        </div>
      </div>
    </div>
  </section>`;
    bindHome();
    const go = (j) => group(gi, j);
    const bindChips = () =>
      app
        .querySelectorAll("[data-go]")
        .forEach((b) => (b.onclick = () => go(+b.dataset.go)));
    bindChips();
    document.getElementById("prevBtn").onclick = () => k && go(k - 1);
    document.getElementById("nextBtn").onclick = () =>
      last ? home() : go(k + 1);
    const sq = document.getElementById("sq");
    if (sq)
      sq.onclick = () =>
        sayAll(
          plain(
            [
              it.q,
              it.tip || "",
              it.mean ? "Що означає: " + it.mean : "",
              ...rows.map((r) =>
                r.kind === "ch"
                  ? `${r.q || ""}. ${r.ch.join(". ")}`
                  : r.q || "",
              ),
            ]
              .filter(Boolean)
              .join(". "),
          ),
        );
    const toggle = (btn, box) => {
      const b = document.getElementById(btn),
        x = document.getElementById(box);
      if (b)
        b.onclick = () => {
          x.hidden = !x.hidden;
          b.classList.toggle("on", !x.hidden);
        };
    };
    toggle("helpBtn", "helpBox");
    toggle("solBtn", "solBox");
    const fb = document.getElementById("fb");
    const clear = () => (fb.innerHTML = "");
    const remember = () => {
      vals[it.id] = saved;
      store.set(K + "-vals", vals);
    };

    // tiles: the letters of a word / the words of an order, shuffled (never already in the right order)
    const boards = {};
    rows.forEach((r, ri) => {
      if (r.kind !== "word" && r.kind !== "order") return;
      const parts = r.kind === "word" ? [...r.word] : r.order.slice();
      let mixed = shuf(parts);
      for (let n = 0; n < 9 && mixed.join("|") === parts.join("|"); n++)
        mixed = shuf(parts);
      const Ln = document.getElementById("L-" + ri);
      boards[ri] = Kit.dragTiles(
        Ln,
        document.getElementById("B-" + ri),
        mixed.map((t) => ({ t })),
        {
          cls: r.kind === "word" ? "ua-let" : "ua-wd",
          ph:
            r.kind === "word" ? "Склади слово з букв" : "Перетягни слова сюди",
          onChange: () => {
            Ln.classList.remove("ok", "no");
            clear();
          },
        },
      );
    });
    app.querySelectorAll("[data-c]").forEach(
      (b) =>
        (b.onclick = () => {
          const id = b.dataset.c;
          const all = app.querySelectorAll(`[data-c="${id}"]`);
          all.forEach((x) => x.classList.remove("ok", "no"));
          if (b.dataset.multi !== "true")
            all.forEach((x) => x !== b && x.classList.remove("on"));
          b.classList.toggle("on");
          saved[id] = [...all]
            .filter((x) => x.classList.contains("on"))
            .map((x) => x.dataset.v);
          remember();
          clear();
        }),
    );

    // ✓ Готово: every answer right → done
    document.getElementById("okBtn").onclick = () => {
      let empty = 0,
        wrong = 0;
      rows.forEach((r, ri) => {
        if (r.kind === "open") return;
        if (r.kind === "ch") {
          const want = [].concat(r.a);
          const v = (saved[ri] || []).slice().sort();
          if (!v.length) return empty++;
          if (v.join("|") !== want.slice().sort().join("|")) wrong++;
          app
            .querySelectorAll(`[data-c="${ri}"].on`)
            .forEach((b) =>
              b.classList.add(want.includes(b.dataset.v) ? "ok" : "no"),
            );
          return;
        }
        const line = boards[ri].line.map((x) => x.t);
        const el = document.getElementById("L-" + ri);
        if (!line.length) return empty++;
        const ok =
          r.kind === "word"
            ? [r.word, ...(r.alt || [])].includes(line.join(""))
            : [r.order, ...(r.alt || [])].some(
                (o) => o.join("|") === line.join("|"),
              );
        if (!ok) wrong++;
        el.classList.add(ok ? "ok" : "no");
      });
      if (empty) {
        fb.innerHTML = `<div class="fb no"><span>Дай відповідь на кожне питання.</span></div>`;
        return;
      }
      if (wrong) {
        fb.innerHTML = `<div class="fb no"><b>Не все правильно</b><span>Спробуй ще раз. Можна подивитися 📝 Відповідь.</span></div>`;
        return;
      }
      done[it.id] = true;
      store.set(K + "-done", done);
      app.querySelector(".mu-taskcard").classList.add("is-done");
      app.querySelector(".mu-strip").innerHTML = chips();
      bindChips();
      const left = items.filter((x) => !done[x.id]).length;
      const unit = lit
        ? ["питання", "питання", "питань"]
        : ["вправа", "вправи", "вправ"];
      fb.innerHTML = `<div class="fb ok"><b>✓ Молодець!</b><span>${left ? `Тут залишилось: ${left} ${plural(left, unit)}.` : saveFinished() ? "🎉 Урок пройдено!" : lit ? "🎉 Усі питання тут зроблено!" : "🎉 Усі вправи тут зроблено!"}</span></div>`;
      document.getElementById("nextBtn").focus();
    };
    top0();
  }

  home();
})();
