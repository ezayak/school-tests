// My texts (my-texts/index.html): the list of the reading texts made on this device (▶ Read · ✏️ Edit · 🗑)
// and the editor: a name, its picture (an emoji: 📖, or one chosen from suggestions or a search), the language
// (from the letters, or chosen), prose or poem, the text pasted in one box.
// 📤 Share: a link with the whole text in it, or (too long for a message) the text as a message (MyTexts.message);
// a link opened here (#add=…) or a link / message pasted into "Got a link or a text?" offers to save it.
// Storage and the text → paragraphs: shared/text-store.js. The reader: read.html (shared/text-reader.js).
// The emoji for a word: shared/dictation-store.js (MyDict, the picture search of My dictations).
// Styles: shared/dictation-maker.css (the look of My dictations).
(function () {
  const { esc } = Kit;
  const M = window.MyTexts;
  const app = document.getElementById("app");
  // the text being made or edited: {id, title, lang, poem, text}; langSet / poemSet: chosen by hand (the page stops guessing)
  let draft = null;
  let flash = ""; // the text just saved (lit up in the list)
  let sharing = ""; // the text whose share box is open
  let incoming; // a text from a link or a message: undefined = none, null = it could not be read
  const shares = {}; // id → {url} (a link that fits a message) or {msg} (the text as a message)
  // the share of a text: its link when that fits a message, else the message
  async function shareOf(d) {
    if (!shares[d.id]) {
      const url = M.link(await M.encode(d));
      shares[d.id] = url.length <= M.LINK_MAX ? { url } : { msg: M.message(d) };
    }
    return shares[d.id];
  }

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
  function incomingHTML() {
    if (incoming === undefined) return "";
    if (incoming === null)
      return `<section class="card md-incoming pop"><span class="eyebrow">Shared with you</span>
  <h2>This link or text does not work</h2><p class="hint">Part of it may be missing. Ask the other parent to send it again, or to copy the whole message.</p>
  <div class="row"><button class="btn ghost" type="button" data-act="skip">OK</button></div></section>`;
    const have = M.find(incoming);
    return `<section class="card md-incoming pop"><span class="eyebrow">Shared with you</span>
  <h2 dir="auto">${esc(incoming.title)}</h2><p class="note">${esc(info(incoming))}</p><p class="hint" dir="auto">${esc(preview(incoming))}</p>
  ${
    have
      ? `<p><b>You already have this text.</b></p><div class="row"><a class="btn" href="${esc(M.readUrl(have))}">▶ Read</a><button class="btn ghost" type="button" data-act="skip">OK</button></div>`
      : `<div class="row"><button class="btn big" type="button" data-act="keep">Save it</button><button class="btn ghost" type="button" data-act="skip">No, thanks</button></div>`
  }</section>`;
  }
  function shareHTML(d) {
    if (sharing !== d.id) return "";
    const sh = shares[d.id];
    if (!sh) return `<div class="md-share"><p class="hint">…</p></div>`;
    if (sh.url)
      return `<div class="md-share"><p class="hint">Send this link to another parent. When they open it, they can save this text on their device.</p>
  <div class="md-line"><input class="md-in" readonly value="${esc(sh.url)}" aria-label="Share link" id="link-${esc(d.id)}"><button class="abtn" type="button" data-act="copy" data-id="${esc(d.id)}">Copy</button></div>
  <p class="md-msg" id="smsg-${esc(d.id)}"></p></div>`;
    return `<div class="md-share"><p class="hint">This text is too long for a link in a message, so it is sent as text. Copy it and paste it into a message.
  The other parent pastes the whole message into “Got a link or a text?” in My texts.</p>
  <div class="row"><button class="abtn" type="button" data-act="copy" data-id="${esc(d.id)}">📋 Copy the text</button></div>
  <p class="md-msg" id="smsg-${esc(d.id)}"></p></div>`;
  }
  function itemHTML(d) {
    return `<article class="md-item${flash === d.id ? " md-new" : ""}">
  <div class="md-head"><span class="md-thumbs" aria-hidden="true"><span>${esc(d.ic)}</span></span><div><h3 dir="auto">${esc(d.title)}</h3><span class="note">${esc(info(d))}</span></div></div>
  <p class="hint" dir="auto">${esc(preview(d))}</p>
  <div class="md-acts"><a class="btn" href="${esc(M.readUrl(d))}">▶ Read</a><button class="abtn" type="button" data-act="share" data-id="${esc(d.id)}">📤 Share</button><button class="abtn" type="button" data-act="edit" data-id="${esc(d.id)}">✏️ Edit</button><button class="abtn md-del" type="button" data-act="del" data-id="${esc(d.id)}" aria-label="Delete">🗑</button></div>
  ${shareHTML(d)}</article>`;
  }
  function list() {
    draft = null;
    const all = M.list();
    app.innerHTML = `<section class="card pop">
  ${top('<a class="back" href="../index.html">← All games</a>', "Games · Reading")}
  <h1 class="hero-title"><span class="p">My</span> <span class="k">texts</span></h1>
  <div class="md-intro"><p class="howto">Paste any text in English, Ukrainian or Arabic and read it: the whole text, or syllable by syllable, word by word or sentence by sentence, with a stopwatch and the voice. Send it to other parents with a link.</p><button class="btn" type="button" data-act="new">+ New text</button></div>
</section>
<section class="card md-getlink"><h3>Got a link or a text from another parent?</h3>
  <p class="hint">Paste the link or the whole message here and tap Add.</p>
  <div class="md-line"><textarea class="md-in" id="code" rows="2" dir="auto" autocomplete="off" spellcheck="false" placeholder="https://…#add=…" aria-label="Link or message"></textarea><button class="btn" type="button" data-act="addcode">Add</button></div>
  <p class="md-msg" id="cmsg"></p></section>
${incomingHTML()}
${all.length ? `<section class="md-list">${all.map(itemHTML).join("")}</section>` : '<p class="md-empty">No texts yet. Tap “+ New text” to add the first one.</p>'}
<p class="note">Your texts are kept on this device, in this browser. Clearing the browser's data deletes them: share them to keep a copy.</p>`;
    if (flash) {
      const el = app.querySelector(".md-new");
      if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
      flash = "";
    } else window.scrollTo(0, 0);
  }

  /* ---------- sharing ---------- */
  function clearHash() {
    incoming = undefined;
    history.replaceState(null, "", location.pathname + location.search);
  }
  async function share(id) {
    const d = M.get(id);
    if (!d) return;
    sharing = sharing === id ? "" : id;
    if (!sharing) return list();
    const sh = await shareOf(d);
    list();
    if (navigator.share)
      navigator
        .share(
          sh.url
            ? {
                title: d.title,
                text: `Text “${d.title}” to read in Study Games:`,
                url: sh.url,
              }
            : { title: d.title, text: sh.msg },
        )
        .catch(() => {});
  }
  async function copyText(t) {
    try {
      await navigator.clipboard.writeText(t);
      return true;
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = t;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e2) {}
      ta.remove();
      return ok;
    }
  }
  async function copy(id) {
    const sh = shares[id];
    if (!sh) return;
    const ok = await copyText(sh.url || sh.msg);
    if (!ok && sh.url) document.getElementById("link-" + id).select();
    msg(
      "smsg-" + id,
      ok
        ? "Copied. Paste it into a message."
        : sh.url
          ? "Select the link and copy it."
          : "This browser could not copy it. Try another browser.",
      !ok,
    );
  }
  async function addCode() {
    const t = document.getElementById("code").value;
    if (!t.trim()) return msg("cmsg", "Paste a link or a message first.", true);
    const d = await M.decode(t);
    if (!d)
      return msg(
        "cmsg",
        "This link or message does not work. Ask for it again.",
        true,
      );
    incoming = d;
    list();
  }
  function keep() {
    const d = M.save(incoming);
    if (!d)
      return alert(
        "There is no room left on this device to save it. Delete an old text first.",
      );
    flash = d.id;
    clearHash();
    list();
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
  <div class="md-lab">Name and picture<div class="md-line"><button type="button" class="md-pic" id="icBtn" data-act="icon" aria-label="Change the picture" aria-expanded="false">${esc(draft.ic)}</button><input class="md-in" id="title" dir="auto" autocomplete="off" maxlength="${M.MAX.title}" placeholder="For example: The Little Red Hen" value="${esc(draft.title)}" aria-label="Name of the text"></div></div>
  <div id="icPick"></div>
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
  /* ---------- the picture: suggestions from the name and the text, a search, or any emoji typed ---------- */
  // the emoji lists of My dictations, by the language of the text
  const EMO_LANG = { en: "en-US", uk: "uk-UA", ar: "ar" };
  const COMMON = [
    ..."📖📚📝📜✏️🌳🌸🌞🌙⭐🌈❄️🌊🍂🍎🏠🏰🚀🚂⚽🎈🎁🎵👑🧚🐉🦄🐻🐱🐶🐰🦊🐸🐦🐟🐝🦋",
  ].reduce(
    // the list as emoji (✏️ ❄️ keep their variation selector)
    (a, c) => (c === "\uFE0F" ? (a[a.length - 1] += c) : a.push(c), a),
    [],
  );
  const EMO = /\p{Extended_Pictographic}/u;
  function icChoices(q) {
    const D = window.MyDict;
    const lang = EMO_LANG[draft.lang];
    q = q.trim();
    if (q) {
      if (EMO.test(q)) return [M.icon(q)];
      return D ? D.choices(q, lang, { search: true }) : [];
    }
    const name = document.getElementById("title").value;
    const words = (name + " " + draft.text.slice(0, 300)).trim();
    const out = [M.IC];
    if (D && words) out.push(...D.choices(words, lang, { max: 16 }));
    COMMON.forEach((e) => out.includes(e) || out.push(e));
    return out;
  }
  const icGrid = (es) =>
    es.length
      ? es
          .map(
            (e) =>
              `<button type="button" class="md-e" data-act="seticon" data-e="${esc(e)}">${esc(e)}</button>`,
          )
          .join("")
      : '<p class="hint">No pictures for this word. Search for another word, or type an emoji.</p>';
  async function openIcon() {
    const box = document.getElementById("icPick");
    const btn = document.getElementById("icBtn");
    if (box.innerHTML) {
      box.innerHTML = "";
      btn.setAttribute("aria-expanded", "false");
      return;
    }
    btn.setAttribute("aria-expanded", "true");
    box.innerHTML = `<div class="md-pick">
  <p class="hint">Tap a picture for this text.</p>
  <div class="md-grid" id="grid">${icGrid(icChoices(""))}</div>
  <input class="md-in md-q" id="q" dir="auto" autocomplete="off" placeholder="Search: cat, ball, rain… or type an emoji" aria-label="Search a picture">
  <div class="row"><button class="abtn" type="button" data-act="icon">Done</button></div>
</div>`;
    // the word lists are loaded the first time: then the suggestions are drawn again
    if (window.MyDict) {
      await Promise.all([
        MyDict.loadEmoji(EMO_LANG[draft.lang]),
        MyDict.loadEmoji("en-US"),
      ]);
      const g = document.getElementById("grid");
      const q = document.getElementById("q");
      if (g && q) g.innerHTML = icGrid(icChoices(q.value));
    }
  }
  function setIcon(e) {
    draft.ic = M.icon(e);
    document.getElementById("icBtn").textContent = draft.ic;
    openIcon(); // closes it
  }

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
    delete shares[d.id]; // the text may have changed
    list();
  }

  /* ---------- taps ---------- */
  app.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-act]");
    if (!b) return;
    const id = b.dataset.id;
    switch (b.dataset.act) {
      case "new":
        draft = {
          id: "",
          title: "",
          ic: M.IC,
          lang: "en",
          poem: false,
          text: "",
        };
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
      case "icon":
        return openIcon();
      case "seticon":
        return setIcon(b.dataset.e);
      case "save":
        return save();
      case "cancel":
        return list();
      case "share":
        return share(id);
      case "copy":
        return copy(id);
      case "addcode":
        return addCode();
      case "keep":
        return keep();
      case "skip":
        clearHash();
        return list();
    }
  });
  app.addEventListener("input", (ev) => {
    if (ev.target.id === "text") guess();
    if (ev.target.id === "q") {
      const g = document.getElementById("grid");
      if (g) g.innerHTML = icGrid(icChoices(ev.target.value));
    }
  });

  /* ---------- start: a shared link (#add=…) or the list ---------- */
  async function start() {
    if (/[#&]add=/.test(location.hash))
      incoming = await M.decode(location.hash);
    list();
  }
  addEventListener("hashchange", start);
  start();
})();
