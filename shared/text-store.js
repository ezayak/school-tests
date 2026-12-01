// My texts: reading texts that parents paste on the device (my-texts/), read with the text reader (shared/text-reader.js).
// A text: {id, title, lang ("en" | "uk" | "ar"), ic (its picture: one emoji, 📖 by default), poem (true: the lines stay as they are),
// text (as pasted), made (time)}.
// Saved in localStorage ("my-texts"): it stays on this device until the browser's site data is cleared.
// Shared as a link (my-texts/index.html#add=<code>, Kit.pack) or, when that is too long for a message, as text (MyTexts.message).
window.MyTexts = (function () {
  const KEY = "my-texts";
  const LANGS = {
    en: { name: "English", voice: "en-US" },
    uk: { name: "Українська", voice: "uk-UA" },
    ar: { name: "العربية", voice: "ar", rtl: true },
  };
  const MAX = { title: 80, text: 30000, texts: 100 };

  /* ---------- the language, from the letters ---------- */
  // "ar" (Arabic letters), "uk" (Cyrillic), "en" (Latin), or "" (no letters)
  function langOf(text) {
    const n = (re) => (String(text).match(re) || []).length;
    const ar = n(/[ء-ي]/g),
      cy = n(/[Ѐ-ӿ]/g),
      la = n(/[A-Za-z]/g);
    const top = Math.max(ar, cy, la);
    if (!top) return "";
    return top === ar ? "ar" : top === cy ? "uk" : "en";
  }

  /* ---------- the pasted text → what the reader shows ---------- */
  const lines = (t) =>
    String(t)
      .replace(/\r\n?/g, "\n")
      .split("\n")
      .map((l) => l.replace(/\s+/g, " ").trim());
  // a line that ends a paragraph: it ends a sentence (or a heading-like line with no full stop is the last of its block)
  const ENDS = /[.!?…؟:»"”')]$/;
  // A poem: a stanza at every empty line, its lines as they are.
  // Prose: an empty line starts a paragraph; inside a block, a line that does not end a sentence goes on in the next one
  // (a text copied from a PDF breaks its lines anywhere), a line that does starts a new paragraph (a text from a web page).
  function paras(d) {
    const blocks = [[]];
    lines(d.text).forEach((l) => {
      if (l) blocks[blocks.length - 1].push(l);
      else if (blocks[blocks.length - 1].length) blocks.push([]);
    });
    const full = blocks.filter((b) => b.length);
    if (d.poem) return full;
    return full.flatMap((b) => {
      const out = [""];
      b.forEach((l) => {
        const i = out.length - 1;
        out[i] = out[i] ? out[i] + " " + l : l;
        if (ENDS.test(l)) out.push("");
      });
      return out.filter(Boolean);
    });
  }
  // a poem when most of its lines are short (4 lines or more)
  function looksLikePoem(text) {
    const ls = lines(text).filter(Boolean);
    if (ls.length < 4) return false;
    return ls.filter((l) => l.length <= 45).length / ls.length >= 0.7;
  }
  // a title on the first line of the pasted text (short, no full stop, more text after it): [title, the rest]
  function splitTitle(text) {
    const ls = String(text).replace(/\r\n?/g, "\n").split("\n");
    const i = ls.findIndex((l) => l.trim());
    if (i < 0) return ["", text];
    const t = ls[i].replace(/\s+/g, " ").trim();
    const rest = ls.slice(i + 1).join("\n");
    if (t.length > 60 || /[.,;!?…؟،]$/.test(t) || !rest.trim())
      return ["", text];
    return [t, rest.replace(/^\s*\n/, "")];
  }
  const words = (d) =>
    (String(d.text).match(/[\p{L}\d][\p{L}\p{M}\d'’-]*/gu) || []).length;

  /* ---------- checking data that comes from storage (or, later, from a link) ---------- */
  const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  // the picture of a text: the first emoji in s, or 📖
  const IC = "📖";
  const PIC = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;
  function icon(s) {
    s = str(s, 40);
    if (!PIC.test(s)) return IC;
    const gs =
      typeof Intl !== "undefined" && Intl.Segmenter
        ? [
            ...new Intl.Segmenter(undefined, {
              granularity: "grapheme",
            }).segment(s),
          ].map((x) => x.segment)
        : Array.from(s);
    return gs.find((g) => PIC.test(g)) || IC;
  }
  function clean(d) {
    if (!d || typeof d !== "object") return null;
    const text = str(d.text, MAX.text);
    if (!/[\p{L}\d]/u.test(text)) return null;
    return {
      id: typeof d.id === "string" && /^[a-z0-9]{1,20}$/.test(d.id) ? d.id : "",
      title: str(d.title, MAX.title).replace(/\s+/g, " ") || "My text",
      lang: LANGS[d.lang] ? d.lang : langOf(text) || "en",
      ic: icon(d.ic),
      poem: !!d.poem,
      text,
      made: Number.isFinite(d.made) ? d.made : Date.now(),
    };
  }

  /* ---------- saving on this device ---------- */
  function list() {
    try {
      const a = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(a) ? a.map(clean).filter(Boolean) : [];
    } catch (e) {
      return [];
    }
  }
  function write(a) {
    try {
      localStorage.setItem(KEY, JSON.stringify(a));
      return true;
    } catch (e) {
      return false;
    }
  }
  const get = (id) => list().find((d) => d.id === id) || null;
  // a new one goes first; an edited one stays in its place. false: no room on the device
  function save(d) {
    d = clean(d);
    if (!d) return false;
    if (!d.id)
      d.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const a = list();
    const i = a.findIndex((x) => x.id === d.id);
    if (i < 0) a.unshift(d);
    else a[i] = d;
    return write(a.slice(0, MAX.texts)) ? d : false;
  }
  const remove = (id) => write(list().filter((d) => d.id !== id));

  // the same name and text as a saved one (a link opened twice)
  const find = (d) =>
    list().find((x) => x.title === d.title && x.text === d.text) || null;

  // the reader's page for a text
  const readUrl = (d) => "read.html#" + encodeURIComponent(d.id);

  /* ---------- sharing: a link, or the text in a message ---------- */
  // A link has the whole text in it (Kit.pack: short keys t title, l language, i the picture (none: 📖), p 1 = poem, x the text);
  // nothing goes to a server.
  // A Telegram message holds 4096 characters: a longer link (with the line before it) does not fit, so such a text is sent
  // as a message: a first line the page knows, a line for the parent, then the text. Pasted back here, it is read again.
  const LINK_MAX = 3500;
  const encode = (d) =>
    Kit.pack({
      t: d.title,
      l: d.lang,
      ...(d.ic && d.ic !== IC ? { i: d.ic } : {}),
      ...(d.poem ? { p: 1 } : {}),
      x: d.text,
    });
  const link = (code, base) =>
    new URL("index.html#add=" + code, base || location.href).href;
  // the first line starts with the text's picture
  const HEAD =
    /^(.*)My texts · (.*) · (English|Українська|العربية)( · poem)?\s*$/;
  const message = (d) =>
    `${d.ic || IC} My texts · ${d.title} · ${LANGS[d.lang].name}${d.poem ? " · poem" : ""}\n` +
    `(Study Games → Games → My texts: paste this whole message into “Got a link or a text?”)\n\n${d.text}`;
  // a link, or a whole message with a link or a shared text in it → a text; null when none can be read
  async function decode(s) {
    s = String(s || "");
    const m = s.match(/add=([A-Za-z0-9_-]+)/);
    if (m)
      try {
        const p = await Kit.unpack(m[1]);
        return (
          (p &&
            clean({
              title: p.t,
              lang: p.l,
              ic: p.i,
              poem: p.p === 1,
              text: p.x,
            })) ||
          null
        );
      } catch (e) {
        return null;
      }
    const ls = s.replace(/\r\n?/g, "\n").split("\n");
    const i = ls.findIndex((l) => HEAD.test(l));
    if (i < 0) return null;
    const h = ls[i].match(HEAD);
    const name = Object.keys(LANGS).find((k) => LANGS[k].name === h[3]);
    let rest = ls.slice(i + 1);
    if (rest[0] && /^\(Study Games/.test(rest[0].trim())) rest = rest.slice(1);
    return clean({
      title: h[2],
      lang: name,
      ic: h[1],
      poem: !!h[4],
      text: rest.join("\n"),
    });
  }

  return {
    LANGS,
    MAX,
    IC,
    icon,
    langOf,
    paras,
    looksLikePoem,
    splitTitle,
    words,
    clean,
    list,
    get,
    save,
    remove,
    find,
    readUrl,
    LINK_MAX,
    encode,
    link,
    message,
    decode,
  };
})();
