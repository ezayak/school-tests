// My texts: one text in the reader (read.html#<id>): shared/text-reader.js with the text saved on this device
// (shared/text-store.js). The buttons are in Ukrainian for a Ukrainian text, in English for the others.
// Voice: the device's for English and Ukrainian; Arabic only Google's online voice (offline the device's), so the page
// has <meta name="referrer" content="no-referrer" />.
(function () {
  const { esc } = Kit;
  const M = window.MyTexts;
  const app = document.getElementById("app");
  const KEY = "my-texts-reader"; // the reader's settings: one for all the texts
  const store = {
    get(d) {
      try {
        return JSON.parse(localStorage.getItem(KEY)) || d;
      } catch (e) {
        return d;
      }
    },
    set(v) {
      try {
        localStorage.setItem(KEY, JSON.stringify(v));
      } catch (e) {}
    },
  };
  const id = decodeURIComponent(location.hash.slice(1));
  const d = id && M.get(id);
  if (!d) {
    app.innerHTML = `<section class="card pop"><div class="topbar"><div class="toplinks"><a class="back" href="index.html">← My texts</a></div></div>
  <h1 class="hero-title"><span class="p">Text</span> <span class="k">not found</span></h1>
  <p class="howto">This text is not saved on this device. Open My texts and choose it there.</p></section>`;
    return;
  }
  const uk = d.lang === "uk";
  const V =
    d.lang === "ar"
      ? Kit.voice("ar", { online: true })
      : Kit.voice(M.LANGS[d.lang].voice);
  document.title = `${d.title} · My texts`;
  const R = TextReader.open({
    host: app,
    text: { t: d.title, poem: d.poem, paras: M.paras(d), ic: d.ic },
    voice: V,
    lang: d.lang,
    ui: uk ? "uk" : "en",
    hud: `<div class="hud"><button type="button" class="abtn" id="homeBtn" aria-label="${uk ? "Мої тексти" : "My texts"}">←</button><span class="qnum" dir="auto">${esc(d.ic)} ${esc(d.title)}</span></div>`,
    set: store.get({}),
    save: store.set,
    end(t, fb) {
      fb.innerHTML = `<div class="fb ok"><b>${uk ? "🎉 Кінець! Текст прочитано." : "🎉 The end! You read the whole text."}</b>${t ? `<span>${t}.</span>` : ""}</div>`;
    },
  });
  document.getElementById("homeBtn").onclick = () => {
    R.stop();
    V.hush();
    location.href = "index.html";
  };
  document.addEventListener("keydown", (e) => {
    if (R.key(e)) e.preventDefault();
  });
})();
