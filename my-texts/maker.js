// My texts (my-texts/index.html): the list of the reading texts made on this device (▶ Read · ✏️ Edit · 🗑)
// and the editor: a name, the language (from the letters, or chosen), prose or poem, the text pasted in one box.
// Storage and the text → paragraphs: shared/text-store.js. The reader: read.html (shared/text-reader.js).
// Styles: shared/dictation-maker.css (the look of My dictations).
(function () {
  const { esc } = Kit;
  const M = window.MyTexts;
  const app = document.getElementById("app");
  // the text being made or edited: {id, title, lang, poem, text}; langSet / poemSet: chosen by hand (the page stops guessing)
  let draft = null;
  let flash = ""; // the text just saved (lit up in the list)

  const info = (d) =>
    `${M.words(d)} words · ${M.LANGS[d.lang].name}${d.poem ? " · poem" : ""}`;
  // the first words of the text
  const preview = (d) => {
    const t = d.text.replace(/\s+/g, " ");
    return t.length > 140 ? t.slice(0, 140).replace(/\s\S*$/, "") + "…" : t;
  };
  const top = (back, eyebrow) =>
    `<div class="topbar"><div class="toplinks">${back}</div><span class="eyebrow">${esc(eyebrow)}</span></div>`;
  const msg = (id, text, bad) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = text;
      el.classList.toggle("bad", !!bad);
    }
  };

  /* ---------- the list ---------- */
  function itemHTML(d) {
    return `<article class="md-item${flash === d.id ? " md-new" : ""}">
  <div class="md-head"><span class="md-thumbs" aria-hidden="true"><span>📖</span></span><div><h3 dir="auto">${esc(d.title)}</h3><span class="note">${esc(info(d))}</span></div></div>
  <p class="hint" dir="auto">${esc(preview(d))}</p>
  <div class="md-acts"><a class="btn" href="${esc(M.readUrl(d))}">▶ Read</a><button class="abtn" type="button" data-act="edit" data-id="${esc(d.id)}">✏️ Edit</button><button class="abtn md-del" type="button" data-act="del" data-id="${esc(d.id)}" aria-label="Delete">🗑</button></div>
</article>`;
  }
  function list() {
    draft = null;
    const all = M.list();
    app.innerHTML = `<section class="card pop">
  ${top('<a class="back" href="../index.html">← All games</a>', "Games · Reading")}
  <h1 class="hero-title"><span class="p">My</span> <span class="k">texts</span></h1>
  <div class="md-intro"><p class="howto">Paste any text in English, Ukrainian or Arabic and read it: the whole text, or syllable by syllable, word by word or sentence by sentence, with a stopwatch and the voice.</p><button class="btn" type="button" data-act="new">+ New text</button></div>
</section>
${all.length ? `<section class="md-list">${all.map(itemHTML).join("")}</section>` : '<p class="md-empty">No texts yet. Tap “+ New text” to add the first one.</p>'}
<p class="note">Your texts are kept on this device, in this browser. Clearing the browser's data deletes them.</p>`;
    if (flash) {
      const el = app.querySelector(".md-new");
      if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
      flash = "";
    } else window.scrollTo(0, 0);
  }

  /* ---------- the editor ---------- */
  const seg = (label, act, opts, on) =>
    `<div class="seg" role="group" aria-label="${esc(label)}">${opts
      .map(
        ([k, t]) =>
          `<button type="button" data-act="${act}" data-v="${k}" aria-pressed="${on === k}">${esc(t)}</button>`,
      )
      .join("")}</div>`;
  function edit() {
    app.innerHTML = `<section class="card pop">
  ${top('<button class="back md-link" type="button" data-act="cancel">← My texts</button>', draft.id ? "Edit the text" : "New text")}
  <h1 class="hero-title"><span class="p">Paste</span> <span class="k">the text</span></h1>
  <label class="md-lab">Name of the text<input class="md-in" id="title" dir="auto" autocomplete="off" maxlength="${M.MAX.title}" placeholder="For example: The Little Red Hen" value="${esc(draft.title)}"></label>
  <div class="md-opts"><div class="md-lab">Language (for the syllables and the voice)<span id="langSeg">${langSeg()}</span></div>
  <div class="md-lab">Kind of text<span id="poemSeg">${poemSeg()}</span></div></div>
  <label class="md-lab">The text<textarea class="md-text" id="text" dir="auto" rows="14" spellcheck="false" maxlength="${M.MAX.text}" placeholder="Once upon a time, a little red hen found some grains of wheat.&#10;&#10;“Who will help me plant the wheat?” she asked.">${esc(draft.text)}</textarea></label>
  <p class="hint">An empty line starts a new paragraph (in a poem, a new verse). Lines broken in the middle of a sentence are joined again. A short first line with no full stop becomes the name when the name is empty.</p>
  <div class="row"><button class="btn big" type="button" data-act="save">Save</button></div>
  <p class="md-msg bad" id="emsg"></p>
</section>`;
    window.scrollTo(0, 0);
  }
  const langSeg = () =>
    seg(
      "Language",
      "lang",
      Object.entries(M.LANGS).map(([k, L]) => [k, L.name]),
      draft.lang,
    );
  const poemSeg = () =>
    seg(
      "Kind of text",
      "poem",
      [
        ["prose", "📄 Story or article"],
        ["poem", "🎵 Poem (keep the lines)"],
      ],
      draft.poem ? "poem" : "prose",
    );
  // while the text is typed or pasted: the language from its letters, prose or poem from its lines (until chosen by hand)
  function guess() {
    const t = document.getElementById("text").value;
    draft.text = t;
    const l = M.langOf(t);
    if (!draft.langSet && l && l !== draft.lang) {
      draft.lang = l;
      document.getElementById("langSeg").innerHTML = langSeg();
    }
    const p = M.looksLikePoem(t);
    if (!draft.poemSet && p !== draft.poem) {
      draft.poem = p;
      document.getElementById("poemSeg").innerHTML = poemSeg();
    }
  }
  function save() {
    let title = document.getElementById("title").value.trim();
    let text = document.getElementById("text").value;
    if (!/[\p{L}\d]/u.test(text))
      return msg("emsg", "Paste or type the text first.", true);
    if (!title) [title, text] = M.splitTitle(text);
    const d = M.save({ ...draft, title, text });
    if (!d)
      return msg(
        "emsg",
        "There is no room left on this device to save it. Delete an old text first.",
        true,
      );
    flash = d.id;
    list();
  }

  /* ---------- taps ---------- */
  app.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-act]");
    if (!b) return;
    const id = b.dataset.id;
    switch (b.dataset.act) {
      case "new":
        draft = { id: "", title: "", lang: "en", poem: false, text: "" };
        return edit();
      case "edit": {
        const d = M.get(id);
        if (!d) return;
        draft = { ...d, langSet: true, poemSet: true };
        return edit();
      }
      case "del": {
        const d = M.get(id);
        if (d && confirm(`Delete “${d.title}”?`)) {
          M.remove(id);
          list();
        }
        return;
      }
      case "lang":
        draft.lang = b.dataset.v;
        draft.langSet = true;
        document.getElementById("langSeg").innerHTML = langSeg();
        return;
      case "poem":
        draft.poem = b.dataset.v === "poem";
        draft.poemSet = true;
        document.getElementById("poemSeg").innerHTML = poemSeg();
        return;
      case "save":
        return save();
      case "cancel":
        return list();
    }
  });
  app.addEventListener("input", (ev) => {
    if (ev.target.id === "text") guess();
  });

  list();
})();
