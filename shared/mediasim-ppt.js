// Mini Media program PowerPoint (Grade 4 Unit 4 Lesson 4 « Transitions and animations »): a presentation about London with
// slide transitions, animations, their timing, Advance Slide, audio and video from the computer, and the slide show.
// Loaded after shared/mediasim.js. Targets:
//   the tabs "pp:tab:<Home|Insert|Design|Transitions|Animations|Slide Show|Audio Format|Video Format …>", a slide thumbnail
//   "pp:slide:<1–7>", a thing on the slide "pp:obj:<title|sub|text|bullets|pic|audio|video>", the empty slide "pp:canvas";
//   Transitions: "pp:preview", an effect "pp:tr:<None|Morph|Fade|Push|Wipe|Split>", "pp:dur" (input) with "pp:dur:up"
//   "pp:dur:down", "pp:applyall", Advance Slide "pp:onclick" "pp:after" (check boxes) "pp:aftert" (input) "pp:aftert:up|down";
//   Animations: "pp:apreview", an effect "pp:an:<None|Appear|Fade|Fly In|Wipe|Wheel|Grow & Turn|Zoom>", "pp:adur" "pp:adelay"
//   (inputs) with ":up" ":down", "pp:earlier" "pp:later" (Reorder Animation);
//   Insert: "pp:video" (→ "ppv:device") "pp:audio" (→ "ppa:pc" "ppa:rec"); the Insert Audio / Video / Picture window is the
//   Open window ("fd:…", its button "fd:ok" says Insert); the speaker "pp:obj:audio" and its Play "pp:aplay"; the video
//   "pp:obj:video" and its Play "pp:vplay"; Audio Format "pp:changepic" (→ "ppc:device");
//   Slide Show "pp:fromstart" "pp:fromcur", the key F5 (from the beginning), the slide show "pp:show" (click: next), Escape (end).
// A start: {app: "ppt"}, pp: {slide: 1–7, tab, sel: "text" …, trans: [[slide, "Fade"], …], anims: [[slide, "text", "Zoom"], …],
//   audio: slide (traffic.mp3 on it), video: slide (My movie.mp4 on it; give movie: true too)}.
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
  // drawn, not the real logo: an orange square with a slide
  const APPIC = sv(
    '<rect x="2" y="2" width="20" height="20" rx="4" fill="#c8481f"/><rect x="6" y="7" width="12" height="9" rx="1" fill="#fff"/><path d="M8 13l2.5-3 2 2 1.5-1.5L16 13z" fill="#c8481f"/>',
  );
  const scr = (inner) =>
    sv(
      `<rect x="3" y="5" width="18" height="14" rx="1.5" fill="#fff" stroke="#6b7a8c" stroke-width="1.2"/>${inner}`,
    );
  const TRI = {
    None: scr(""),
    Morph: scr(
      '<circle cx="9" cy="12" r="3" fill="#5b8fd6"/><rect x="13" y="9" width="5" height="6" fill="#9cc2f0"/>',
    ),
    Fade: scr(
      '<rect x="5" y="7" width="14" height="10" fill="#5b8fd6" opacity=".45"/>',
    ),
    Push: scr(
      '<rect x="5" y="11" width="14" height="6" fill="#5b8fd6"/><path d="M12 6v4M10 8l2-2 2 2" stroke="#1d5fae" fill="none"/>',
    ),
    Wipe: scr(
      '<rect x="5" y="7" width="7" height="10" fill="#5b8fd6"/><path d="M16 12h-3M14.5 10.5L13 12l1.5 1.5" stroke="#1d5fae" fill="none"/>',
    ),
    Split: scr(
      '<rect x="5" y="7" width="5" height="10" fill="#5b8fd6"/><rect x="14" y="7" width="5" height="10" fill="#5b8fd6"/>',
    ),
  };
  const star = (c1, c2) =>
    sv(
      `<path d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z" fill="${c1}" stroke="${c2}" stroke-width=".8"/>`,
    );
  const AN = [
    "None",
    "Appear",
    "Fade",
    "Fly In",
    "Wipe",
    "Wheel",
    "Grow & Turn",
    "Zoom",
  ];
  const ADUR = {
    Appear: 0.5,
    Fade: 0.5,
    "Fly In": 0.5,
    Wipe: 0.5,
    Wheel: 2,
    "Grow & Turn": 0.5,
    Zoom: 0.5,
  };
  const TDUR = { None: 0, Morph: 2, Fade: 0.7, Push: 1, Wipe: 1, Split: 1.5 };
  const I = {
    preview: sv(
      `<rect x="3" y="4" width="18" height="13" rx="1" ${L}/><path d="M10 8l5 2.5-5 2.5z" fill="#2e7d32"/><path d="M9 21h6M12 17v4" ${L}/>`,
    ),
    applyall: sv(
      `<rect x="3" y="3" width="11" height="8" ${L}/><rect x="7" y="8" width="11" height="8" fill="#fff" ${L}/><rect x="10" y="13" width="11" height="8" fill="#dbe8f7" ${L}/>`,
    ),
    sound: sv(
      `<path d="M4 9h4l5-4v14l-5-4H4z" ${L}/><path d="M16 9a4 4 0 0 1 0 6" ${L}/>`,
    ),
    clock: sv(
      `<circle cx="12" cy="12" r="8" ${L}/><path d="M12 7v5l3 2" ${L}/>`,
    ),
    delay: sv(
      `<circle cx="12" cy="12" r="8" ${L}/><path d="M12 7v5l3 2" stroke="#c42b1c" stroke-width="1.6" fill="none"/>`,
    ),
    play: sv('<path d="M7 5l12 7-12 7z" fill="#2e7d32"/>'),
    opts: sv(
      `<rect x="4" y="4" width="16" height="12" rx="1" fill="#eee" ${L}/><path d="M9 20l3-3 3 3" ${L}/>`,
    ),
    addan: sv(
      `<path d="M10 3l2 4.5 5 .5-3.7 3.3 1 4.9L10 13.6 5.7 16.2l1-4.9L3 8l5-.5z" fill="none" stroke="#777" stroke-width="1.1"/><path d="M18 14v7M14.5 17.5h7" ${L}/>`,
    ),
    video: sv(
      `<rect x="3" y="5" width="18" height="14" rx="1" ${L}/><path d="M3 9h18M3 15h18M7 5v4M12 5v4M17 5v4M7 15v4M12 15v4M17 15v4" ${L}/>`,
    ),
    audio: sv(
      `<path d="M4 9h4l5-4v14l-5-4H4z" ${L}/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" ${L}/>`,
    ),
    pics: sv(
      `<rect x="3" y="5" width="18" height="14" rx="1" ${L}/><path d="M3 16l5-5 4 4 3-3 6 6" ${L}/>`,
    ),
    shapes: sv(
      `<circle cx="9" cy="9" r="5" ${L}/><rect x="11" y="11" width="9" height="9" ${L}/>`,
    ),
    textbox: sv(
      `<rect x="3" y="4" width="18" height="16" ${L}/><path d="M8 9h8M12 9v8" ${L}/>`,
    ),
    wordart: sv(`<path d="M5 20L12 4l7 16M8 14h8" ${L}/>`),
    screenrec: sv(
      `<rect x="3" y="5" width="13" height="12" rx="1" stroke-dasharray="2 2" ${L}/><path d="M16 9l5-3v10l-5-3" ${L}/>`,
    ),
    changepic: sv(
      `<rect x="3" y="5" width="14" height="11" ${L}/><path d="M3 14l4-4 3 3 2-2 5 5" ${L}/><path d="M15 18l3 3 3-3M18 21v-6" ${L}/>`,
    ),
    up: sv(
      '<path d="M7 15l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2"/>',
    ),
    down: sv(
      '<path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/>',
    ),
    begin: sv(
      `<rect x="3" y="4" width="18" height="13" rx="1" ${L}/><path d="M10 8l5 2.5-5 2.5z" fill="currentColor"/>`,
    ),
    newslide: sv(
      `<rect x="3" y="5" width="15" height="11" ${L}/><path d="M19 15v6M16 18h6" ${L}/>`,
    ),
  };
  const BTN = {
    preview: `<span class="pp-big">${I.preview}<small>Preview</small></span>`,
    applyall: `<span class="pp-sm">${I.applyall}Apply To All</span>`,
    fade: `<span class="pp-gi">${TRI.Fade}<small>Fade</small></span>`,
    push: `<span class="pp-gi">${TRI.Push}<small>Push</small></span>`,
    zoom: `<span class="pp-gi">${star("#3cb371", "#1e7b45")}<small>Zoom</small></span>`,
    audio: `<span class="pp-big">${I.audio}<small>Audio</small></span>`,
    video: `<span class="pp-big">${I.video}<small>Video</small></span>`,
    changepic: `<span class="pp-sm">${I.changepic}Change Picture</span>`,
    onclick:
      '<span class="pp-sm"><i class="pp-cb on"></i>On Mouse Click</span>',
    after:
      '<span class="pp-sm"><i class="pp-cb on"></i>After: <b class="pp-num">00:10.00</b></span>',
    duration: `<span class="pp-sm">${I.clock}Duration: <b class="pp-num">01.00</b></span>`,
    delay: `<span class="pp-sm">${I.delay}Delay: <b class="pp-num">03.00</b></span>`,
    reorder: '<span class="pp-sm">▲ Move Earlier<br>▼ Move Later</span>',
    tabtr: '<span class="pp-tabpic">Transitions</span>',
    taban: '<span class="pp-tabpic">Animations</span>',
    tabins: '<span class="pp-tabpic">Insert</span>',
    num: '<span class="pp-numpic">1</span>',
  };

  const SLIDES = () =>
    [
      {
        kind: "title",
        title: "4 things that I loved about London",
        sub: "My trip to London",
      },
      {
        title: "What I loved about London",
        bullets: ["Parks", "The buses", "The Big Ben", "The river Thames"],
      },
      {
        title: "The parks",
        sub: "Nature and many parks",
        text: "The parks in London are big and full of green grass, tall trees, and pretty flowers. You can play, have picnics, or even see ducks and squirrels.",
        pic: "park",
      },
      {
        title: "The buses",
        sub: "Big and red",
        text: "The buses in London are red and very tall. You can sit on the top and see the city.",
        pic: "bus",
      },
      {
        title: "The Big Ben",
        sub: "The most beautiful clock in the world!",
        text: 'Big Ben is a huge clock tower in London. It makes a loud "bong" sound every hour.',
        pic: "bigben",
      },
      {
        title: "The river Thames",
        sub: "A long river",
        text: "The river Thames goes through London. Boats sail on it every day.",
        pic: "thames",
      },
      { title: "Let's watch the video", empty: true },
    ].map((x) => ({
      ...x,
      tr: null,
      adv: { click: true, after: false, t: 0 },
      anims: [],
      audio: null,
      video: null,
    }));
  const TABS = [
    "File",
    "Home",
    "Insert",
    "Draw",
    "Design",
    "Transitions",
    "Animations",
    "Slide Show",
    "Record",
    "Review",
    "View",
    "Help",
  ];
  const f2 = (x) => Math.max(0, x).toFixed(2).padStart(5, "0");
  const fT = (x) => {
    x = Math.max(0, x);
    const m = Math.floor(x / 60);
    return `${String(m).padStart(2, "0")}:${f2(x - m * 60)}`;
  };
  const parseT = (v) => {
    v = String(v || "").trim();
    let n;
    if (v.includes(":")) {
      const [m, sec] = v.split(":");
      n = (parseFloat(m) || 0) * 60 + (parseFloat(sec) || 0);
    } else n = parseFloat(v);
    return isNaN(n) ? null : Math.min(5999, Math.max(0, n));
  };
  const cls = (n) => n.toLowerCase().replace(/[^a-z]/g, "");

  M.app("ppt", {
    name: "PowerPoint",
    search: ["powerpoint", "power point", "presentation", "slides"],
    ic: APPIC,
    pinned: true,
    button: (b) => BTN[b],
    owns: (p) => ["ppv", "ppa", "ppc"].includes(p),
    targets: [
      /^pp:tab:[A-Za-z ]+$/,
      /^pp:slide:\d+$/,
      /^pp:obj:(title|sub|text|bullets|pic|audio|video)$/,
      /^pp:tr:(None|Morph|Fade|Push|Wipe|Split)$/,
      /^pp:an:(None|Appear|Fade|Fly In|Wipe|Wheel|Grow & Turn|Zoom)$/,
      /^pp:(canvas|preview|dur|applyall|onclick|after|aftert|apreview|adur|adelay|earlier|later|video|audio|changepic|aplay|vplay|fromstart|fromcur|show)$/,
      /^pp:(dur|aftert|adur|adelay):(up|down)$/,
      /^ppv:device$/,
      /^ppa:(pc|rec)$/,
      /^ppc:device$/,
    ],
    init: (start) => ({
      slides: SLIDES(),
      cur: 0,
      tab: "Home",
      sel: null,
      fx: null,
      show: null,
      want: start.pp || null,
    }),
    ready(start, c) {
      const s = c.s,
        o = s.want;
      s.want = null;
      if (!o) return;
      (o.trans || []).forEach(([n, name]) => {
        const sl = s.slides[n - 1];
        if (sl) sl.tr = { name, dur: TDUR[name] };
      });
      (o.anims || []).forEach(([n, obj, name]) => {
        const sl = s.slides[n - 1];
        if (sl) sl.anims.push({ obj, name, dur: ADUR[name] || 0.5, delay: 0 });
      });
      if (o.audio) {
        const f = c.files("Music").find((x) => x.name === "traffic.mp3");
        const sl = s.slides[o.audio - 1];
        if (f && sl) sl.audio = { file: f, pic: null };
      }
      if (o.video) {
        const f =
          c.files("Videos").find((x) => x.name === "My movie.mp4") ||
          c.files("Videos")[0];
        const sl = s.slides[o.video - 1];
        if (f && sl) sl.video = { file: f };
      }
      if (o.slide) s.cur = o.slide - 1;
      if (o.tab) s.tab = o.tab;
      if (o.sel) s.sel = o.sel;
      if (start.app !== "ppt") c.openApp("ppt");
    },
    onClose(c) {
      c.s.show = null;
      c.s.fx = null;
    },
    title: () => "Presentation1.pptx - PowerPoint",
    view: (c) => mainView(c),
    overlay: (c) => (c.s.show ? showView(c) : ""),
    after(c, root) {
      root.querySelectorAll(".pp-numin").forEach((el) => {
        el.addEventListener("focus", () => el.select());
      });
    },
    input(c, t, v) {
      const s = c.s,
        sl = s.slides[s.cur];
      const n = parseT(v);
      if (n == null) return;
      if (t === "pp:dur") {
        if (sl.tr) sl.tr.dur = Math.min(59, n);
      } else if (t === "pp:aftert") {
        sl.adv.t = n;
        sl.adv.after = true;
      } else if (t === "pp:adur" || t === "pp:adelay") {
        const a = sl.anims.find((x) => x.obj === s.sel);
        if (a) a[t === "pp:adur" ? "dur" : "delay"] = Math.min(59, n);
      }
    },
    act(c, kind, t, info, b) {
      const s = c.s;
      if (b[0] === "key") {
        if (b[1] === "F5") startShow(c, 0);
        else if (b[1] === "Escape" && s.show) s.show = null;
        else if ((b[1] === "Space" || b[1] === "Enter") && s.show) showNext(c);
        return;
      }
      if (b[0] === "ppv") return insertDlg(c, "video");
      if (b[0] === "ppa") {
        if (b[1] === "pc") return insertDlg(c, "audio");
        const sl = s.slides[s.cur];
        sl.audio = {
          file: {
            name: "Recorded Sound.m4a",
            kind: "sound",
            say: "Hello! This is my voice.",
            secs: 4,
            kb: 60,
          },
          pic: null,
        };
        s.sel = "audio";
        c.toast("Your voice is recorded and added to the slide.");
        return;
      }
      if (b[0] === "ppc") {
        const sl = s.slides[s.cur];
        if (!sl.audio) return;
        c.dialog({
          title: "Insert Picture",
          mode: "open",
          folder: "Pictures",
          kinds: ["pic"],
          ok: "Insert",
          type: "All Pictures",
          onOk: (f) => {
            sl.audio.pic = f.pic;
            c.toast("The audio icon is now the picture. Click it to listen.");
          },
        });
        return;
      }
      if (b[0] !== "pp") return false;
      const k = b[1];
      const sl = s.slides[s.cur];
      if (k === "show") return showNext(c);
      if (k === "tab") {
        s.tab = b.slice(2).join(":");
        if (s.tab === "File") {
          s.tab = "Home";
          c.toast("File: New, Open, Save, Print …");
        }
        return;
      }
      if (k === "slide") {
        const i = +b[2] - 1;
        if (s.slides[i]) {
          s.cur = i;
          s.sel = null;
          s.fx = null;
        }
        return;
      }
      if (k === "obj") {
        s.sel = b[2];
        return;
      }
      if (k === "canvas") {
        s.sel = null;
        return;
      }
      if (k === "tr") {
        const name = b[2];
        sl.tr = name === "None" ? null : { name, dur: TDUR[name] };
        fxPlay(c, "tr");
        return;
      }
      if (k === "preview") {
        if (!sl.tr) c.toast("This slide has no transition.");
        else fxPlay(c, "tr");
        return;
      }
      if (k === "applyall") {
        s.slides.forEach((x) => {
          x.tr = sl.tr ? { ...sl.tr } : null;
          x.adv = { ...sl.adv };
        });
        c.toast(
          sl.tr
            ? `${sl.tr.name} is applied to all the slides.`
            : "The same settings are applied to all the slides.",
        );
        return;
      }
      if (k === "onclick") {
        sl.adv.click = !sl.adv.click;
        return;
      }
      if (k === "after") {
        sl.adv.after = !sl.adv.after;
        return;
      }
      if (k === "an") {
        const name = b.slice(2).join(":");
        if (!s.sel || s.sel === "canvas") {
          c.toast("First click a text box or a picture on the slide.");
          return;
        }
        const i = sl.anims.findIndex((x) => x.obj === s.sel);
        if (name === "None") {
          if (i >= 0) sl.anims.splice(i, 1);
          return;
        }
        const a = { obj: s.sel, name, dur: ADUR[name], delay: 0 };
        if (i >= 0) sl.anims[i] = { ...sl.anims[i], name, dur: ADUR[name] };
        else sl.anims.push(a);
        fxPlay(c, "an", s.sel);
        return;
      }
      if (k === "apreview") {
        if (!sl.anims.length) c.toast("This slide has no animations.");
        else fxPlay(c, "an");
        return;
      }
      if (k === "earlier" || k === "later") {
        const i = sl.anims.findIndex((x) => x.obj === s.sel);
        const j = k === "earlier" ? i - 1 : i + 1;
        if (i < 0 || j < 0 || j >= sl.anims.length) return;
        [sl.anims[i], sl.anims[j]] = [sl.anims[j], sl.anims[i]];
        c.toast(`Now it is number ${j + 1}.`);
        return;
      }
      if (["dur", "aftert", "adur", "adelay"].includes(k)) {
        if (!b[2]) return;
        const d = b[2] === "up" ? 1 : -1;
        if (k === "dur" && sl.tr)
          sl.tr.dur = Math.max(0.25, Math.min(59, sl.tr.dur + d * 0.25));
        if (k === "aftert") {
          sl.adv.t = Math.max(0, sl.adv.t + d);
          sl.adv.after = true;
        }
        if (k === "adur" || k === "adelay") {
          const a = sl.anims.find((x) => x.obj === s.sel);
          if (!a) return;
          if (k === "adur") a.dur = Math.max(0.25, a.dur + d * 0.25);
          else a.delay = Math.max(0, a.delay + d * 0.25);
        }
        return;
      }
      if (k === "audio" || k === "video") {
        c.menuAt(
          t,
          k === "audio"
            ? [
                { t: "ppa:pc", label: "Audio on My PC...", ic: I.sound },
                { t: "ppa:rec", label: "Record Audio..." },
              ]
            : [
                { t: "ppv:device", label: "This Device...", ic: I.video },
                { label: "Stock Videos...", off: true },
                { label: "Online Videos...", off: true },
              ],
          { w: 190 },
        );
        return;
      }
      if (k === "changepic") {
        c.menuAt(
          t,
          [
            { t: "ppc:device", label: "This Device...", ic: I.pics },
            { label: "From Stock Images...", off: true },
            { label: "From Online Sources...", off: true },
            { label: "From Icons...", off: true },
            { label: "From Clipboard...", off: true },
          ],
          { w: 200 },
        );
        return;
      }
      if (k === "aplay") {
        if (sl.audio) {
          c.play(sl.audio.file);
          c.toast(`Playing ${sl.audio.file.name}.`);
        }
        return;
      }
      if (k === "vplay") {
        if (sl.video) {
          fxPlay(c, "video");
          if (sl.video.file.sfx) c.play(sl.video.file);
        }
        return;
      }
      if (k === "fromstart") return startShow(c, 0);
      if (k === "fromcur") return startShow(c, s.cur);
    },
  });

  function insertDlg(c, kind) {
    const s = c.s,
      sl = s.slides[s.cur];
    c.dialog({
      title: kind === "audio" ? "Insert Audio" : "Insert Video",
      mode: "open",
      folder: kind === "audio" ? "Music" : "Documents",
      kinds: [kind === "audio" ? "sound" : "video"],
      ok: "Insert",
      type: kind === "audio" ? "Audio Files" : "Video Files",
      onOk: (f) => {
        if (kind === "audio") {
          sl.audio = { file: f, pic: null };
          s.sel = "audio";
          c.toast("A speaker is on the slide. Click it, then click Play.");
        } else {
          sl.video = { file: f };
          s.sel = "video";
          c.toast("The video is on the slide. Click Play to preview it.");
        }
      },
    });
  }
  // an effect shown once on the slide (transition, animations, the video playing)
  function fxPlay(c, k, obj) {
    const s = c.s,
      sl = s.slides[s.cur];
    const id = Date.now() + Math.random();
    s.fx = { k, id, obj };
    let ms = 1500;
    if (k === "tr" && sl.tr) ms = sl.tr.dur * 1000 + 300;
    if (k === "an") {
      const list = obj ? sl.anims.filter((x) => x.obj === obj) : sl.anims;
      ms = list.reduce((a, x) => a + (x.delay + x.dur) * 1000, 300);
    }
    if (k === "video") ms = 4000;
    c.later(() => {
      if (s.fx && s.fx.id === id) {
        s.fx = null;
        c.render();
      }
    }, ms);
  }

  /* ---------- a slide (520 x 292) ---------- */
  // o: {live: targets and selection, mini, fx: {k, obj}, shown: how many animations are shown (slide show), tr: play the transition}
  function slideHTML(c, sl, o) {
    o = o || {};
    const s = c.s;
    const sel = (k) => (o.live && s.sel === k ? " sel" : "");
    const dt = (k) => (o.live ? ` data-t="pp:obj:${k}"` : "");
    // the animations: hidden until shown, or playing
    const order = sl.anims.map((a) => a.obj);
    let start = 0;
    const plan = {};
    sl.anims.forEach((a, i) => {
      start += a.delay;
      plan[a.obj] = { a, i, at: start };
      start += a.dur;
    });
    const an = (k) => {
      const p = plan[k];
      if (!p) return { c: "", st: "" };
      if (o.shown != null) {
        if (p.i >= o.shown) return { c: " pp-hide", st: "" };
        if (p.i === o.shown - 1)
          return {
            c: ` pp-an-${cls(p.a.name)}`,
            st: `animation-duration:${p.a.dur}s;animation-delay:${p.a.delay}s;`,
          };
        return { c: "", st: "" };
      }
      if (o.fx && o.fx.k === "an" && (!o.fx.obj || o.fx.obj === k)) {
        const at = o.fx.obj ? p.a.delay : p.at;
        return {
          c: ` pp-an-${cls(p.a.name)}`,
          st: `animation-duration:${p.a.dur}s;animation-delay:${at}s;`,
        };
      }
      return { c: "", st: "" };
    };
    const num = (k, x, y) => {
      const i = order.indexOf(k);
      return o.live && s.tab === "Animations" && i >= 0
        ? `<b class="pp-anum" style="left:${x}px;top:${y}px">${i + 1}</b>`
        : "";
    };
    const obj = (k, css, inner, extra) => {
      const A = an(k);
      return `<div class="pp-o ${extra || ""}${sel(k)}${A.c}"${dt(k)} style="${css}${A.st}">${inner}</div>`;
    };
    let h = '<i class="pp-deco"></i><i class="pp-deco b"></i>';
    if (sl.kind === "title") {
      h += obj(
        "title",
        "left:40px;top:86px;width:330px;",
        esc(sl.title),
        "pp-ttl big",
      );
      h += obj(
        "sub",
        "left:42px;top:190px;width:300px;",
        esc(sl.sub),
        "pp-sub",
      );
    } else {
      h += obj(
        "title",
        "left:34px;top:20px;width:360px;",
        esc(sl.title),
        "pp-ttl",
      );
      if (sl.sub)
        h += obj(
          "sub",
          "left:36px;top:54px;width:330px;",
          esc(sl.sub),
          "pp-sub",
        );
      if (sl.bullets)
        h += obj(
          "bullets",
          "left:40px;top:96px;width:300px;",
          sl.bullets.map((x) => `<p>▸ ${esc(x)}</p>`).join(""),
          "pp-bul",
        );
      if (sl.text) {
        h += obj(
          "text",
          "left:30px;top:88px;width:196px;",
          esc(sl.text),
          "pp-txt",
        );
        h += num("text", 14, 90);
      }
      if (sl.pic) {
        h += obj(
          "pic",
          "left:246px;top:76px;width:210px;height:150px;",
          `<img src="${c.pic(sl.pic)}" alt="" draggable="false">`,
          "pp-pic",
        );
        h += num("pic", 232, 78);
      }
      h += num("title", 20, 24);
    }
    if (sl.video) {
      const f = sl.video.file;
      const fr = f.frames || ["booths"];
      const playing = o.fx && o.fx.k === "video";
      h += obj(
        "video",
        "left:150px;top:72px;width:230px;height:150px;",
        `<div class="pp-vid${playing ? " play" : ""}">${fr
          .map(
            (p, i) =>
              `<img src="${c.pic(p)}" alt="" style="animation-delay:${i * (4 / fr.length)}s">`,
          )
          .join(
            "",
          )}</div><div class="pp-bar"><b${o.live ? ' data-t="pp:vplay"' : ""}>${IC.play}</b><span></span><small>00:00.00</small></div>`,
        "pp-vbox",
      );
    }
    if (sl.audio) {
      const p = sl.audio.pic;
      h += obj(
        "audio",
        "left:250px;top:228px;width:120px;",
        `<div class="pp-spk">${p ? `<img src="${c.pic(p)}" alt="" draggable="false">` : I.audio}</div>${o.live && s.sel === "audio" ? `<div class="pp-bar"><b data-t="pp:aplay">${IC.play}</b><span></span><small>00:00.00</small></div>` : ""}`,
        "pp-abox",
      );
    }
    const trc =
      o.tr && sl.tr
        ? ` pp-tr-${cls(sl.tr.name)}" style="animation-duration:${sl.tr.dur}s`
        : "";
    return `<div class="pp-sl${trc}"${o.live ? ' data-t="pp:canvas"' : ""}>${h}</div>`;
  }

  /* ---------- the window ---------- */
  function ribbon(c) {
    const s = c.s,
      sl = s.slides[s.cur];
    const big = (t, ic, label, off) =>
      `<span class="pp-big${off ? " off" : ""}"${t ? ` data-t="${t}"` : ""}>${ic}<small>${label}</small></span>`;
    const grp = (inner, label) =>
      `<div class="pp-grp"><div class="pp-gin">${inner}</div><small class="pp-gl">${label}</small></div>`;
    const spin = (t, v, off) =>
      `<span class="pp-spin${off ? " off" : ""}"><input class="pp-numin" data-t="${t}" value="${v}"${off ? " disabled" : ""} autocomplete="off" spellcheck="false"><span><b data-t="${t}:up">${I.up}</b><b data-t="${t}:down">${I.down}</b></span></span>`;
    if (s.tab === "Transitions") {
      const g = Object.keys(TRI)
        .map(
          (n) =>
            `<span class="pp-gi${(sl.tr ? sl.tr.name : "None") === n ? " on" : ""}" data-t="pp:tr:${n}">${TRI[n]}<small>${n}</small></span>`,
        )
        .join("");
      return `${grp(big("pp:preview", I.preview, "Preview"), "Preview")}${grp(`<div class="pp-gal">${g}</div>${big("", I.opts, "Effect Options", true)}`, "Transition to This Slide")}${grp(`<div class="pp-col"><span class="pp-sm">${I.sound}Sound: <span class="pp-dd">[No Sound] ⌄</span></span><span class="pp-sm">${I.clock}Duration: ${spin("pp:dur", f2(sl.tr ? sl.tr.dur : 0), !sl.tr)}</span><span class="pp-sm" data-t="pp:applyall">${I.applyall}Apply To All</span></div><div class="pp-col"><span class="pp-sm h">Advance Slide</span><span class="pp-sm" data-t="pp:onclick"><i class="pp-cb${sl.adv.click ? " on" : ""}"></i>On Mouse Click</span><span class="pp-sm"><span class="pp-cbw" data-t="pp:after"><i class="pp-cb${sl.adv.after ? " on" : ""}"></i>After:</span> ${spin("pp:aftert", fT(sl.adv.t))}</span></div>`, "Timing")}`;
    }
    if (s.tab === "Animations") {
      const cur = sl.anims.find((x) => x.obj === s.sel);
      const g = AN.map(
        (n) =>
          `<span class="pp-gi${(cur ? cur.name : "None") === n ? " on" : ""}" data-t="pp:an:${n}">${n === "None" ? star("#fff", "#999") : star("#3cb371", "#1e7b45")}<small>${n}</small></span>`,
      ).join("");
      return `${grp(big("pp:apreview", I.preview, "Preview"), "Preview")}${grp(`<div class="pp-gal">${g}</div>${big("", star("#3a7bd5", "#1d4f99"), "Effect Options", !cur)}`, "Animation")}${grp(big("", I.addan, "Add Animation", true), "Advanced Animation")}${grp(`<div class="pp-col"><span class="pp-sm">▷ Start: <span class="pp-dd">On Click ⌄</span></span><span class="pp-sm">${I.clock}Duration: ${spin("pp:adur", f2(cur ? cur.dur : 0), !cur)}</span><span class="pp-sm">${I.delay}Delay: ${spin("pp:adelay", f2(cur ? cur.delay : 0), !cur)}</span></div><div class="pp-col"><span class="pp-sm h">Reorder Animation</span><span class="pp-sm${cur ? "" : " off"}" data-t="pp:earlier">▲ Move Earlier</span><span class="pp-sm${cur ? "" : " off"}" data-t="pp:later">▼ Move Later</span></div>`, "Timing")}`;
    }
    if (s.tab === "Insert")
      return `${grp(big("", I.newslide, "New Slide", true), "Slides")}${grp(`${big("", I.pics, "Pictures", true)}${big("", I.shapes, "Shapes", true)}`, "Images")}${grp(`${big("", I.textbox, "Text Box", true)}${big("", I.wordart, "WordArt", true)}`, "Text")}${grp(`${big("pp:video", I.video, "Video ⌄")}${big("pp:audio", I.audio, "Audio ⌄")}${big("", I.screenrec, "Screen Recording", true)}`, "Media")}`;
    if (s.tab === "Slide Show")
      return `${grp(`${big("pp:fromstart", I.begin, "From Beginning")}${big("pp:fromcur", I.begin, "From Current Slide")}`, "Start Slide Show")}<div class="pp-tip">Or press <b>F5</b> on the keyboard.</div>`;
    if (s.tab === "Audio Format")
      return `${grp(`${big("", I.pics, "Remove Background", true)}${big("", I.opts, "Corrections", true)}${big("", I.opts, "Color", true)}<div class="pp-col"><span class="pp-sm off">Compress Pictures</span><span class="pp-sm" data-t="pp:changepic">${I.changepic}Change Picture ⌄</span><span class="pp-sm off">Reset Picture</span></div>`, "Adjust")}`;
    if (s.tab === "Video Format")
      return `${grp(big("pp:vplay", I.play, "Play"), "Preview")}${grp(`${big("", I.opts, "Corrections", true)}${big("", I.opts, "Color", true)}`, "Adjust")}`;
    return `${grp(big("", I.newslide, "New Slide", true), "Slides")}${grp('<div class="pp-col"><span class="pp-dd w">Century Gothic ⌄</span><span class="pp-sm"><b>B</b> <i>I</i> <u>U</u></span></div>', "Font")}${grp('<div class="pp-col"><span class="pp-sm">☰ ☷ ☰</span></div>', "Paragraph")}`;
  }
  function mainView(c) {
    const s = c.s,
      sl = s.slides[s.cur];
    const tabs = [
      ...TABS,
      ...(s.sel === "audio" && sl.audio ? ["Audio Format"] : []),
      ...(s.sel === "video" && sl.video ? ["Video Format"] : []),
    ];
    if (!tabs.includes(s.tab)) s.tab = "Home";
    const tabH = tabs
      .map(
        (n) =>
          `<span class="pp-tab${s.tab === n ? " on" : ""}${/Format$/.test(n) ? " ctx" : ""}" data-t="pp:tab:${n}">${n}</span>`,
      )
      .join("");
    const thumbs = s.slides
      .map(
        (x, i) =>
          `<div class="pp-th${i === s.cur ? " on" : ""}" data-t="pp:slide:${i + 1}"><span class="pp-thn">${i + 1}${x.tr || x.anims.length ? "<br>★" : ""}</span><span class="pp-thb"><span class="pp-scale">${slideHTML(c, x, { mini: true })}</span></span></div>`,
      )
      .join("");
    const fx = s.fx;
    const canvas = slideHTML(c, sl, {
      live: true,
      fx,
      tr: fx && fx.k === "tr",
    });
    return `<div class="pp"><div class="pp-qa"><span class="pp-auto">AutoSave <i class="pp-tg"></i> Off</span><span>Presentation1.pptx • Saved to this PC ⌄</span><span class="pp-sp"></span><span class="pp-srch">${IC.search} Search</span></div><div class="pp-tabs">${tabH}<span class="pp-sp"></span><span class="pp-rec">⦿ Record</span><span class="pp-share">Share ⌄</span></div><div class="pp-rib">${ribbon(c)}</div><div class="pp-main"><div class="pp-ths">${thumbs}</div><div class="pp-work"><div class="pp-stage">${canvas}</div><div class="pp-notes">Click to add notes</div></div></div><div class="pp-status"><span>Slide ${s.cur + 1} of ${s.slides.length}</span><span class="pp-sp"></span><span>Notes</span><span>${Math.round(100)}%</span></div></div>`;
  }

  /* ---------- the slide show ---------- */
  function startShow(c, i) {
    const s = c.s;
    s.fx = null;
    s.show = { i, shown: 0, id: Date.now(), tr: true, end: false };
    autoNext(c);
  }
  function autoNext(c) {
    const s = c.s,
      sh = s.show;
    if (!sh || sh.end) return;
    const sl = s.slides[sh.i];
    if (!sl.adv.after) return;
    const id = (sh.id = Date.now() + Math.random());
    const left = sl.anims
      .slice(sh.shown)
      .reduce((a, x) => a + x.delay + x.dur, 0);
    c.later(
      () => {
        if (!s.show || s.show.id !== id) return;
        if (s.show.shown < sl.anims.length) s.show.shown = sl.anims.length;
        showNext(c, true);
        c.render();
      },
      Math.max(sl.adv.t, left) * 1000 + (sl.tr ? sl.tr.dur * 1000 : 0),
    );
  }
  function showNext(c, auto) {
    const s = c.s,
      sh = s.show;
    if (!sh) return;
    if (sh.end) {
      s.show = null;
      return;
    }
    const sl = s.slides[sh.i];
    if (!auto && !sl.adv.click && sl.adv.after) return; // only the timer moves on
    if (sh.shown < sl.anims.length) {
      sh.shown++;
      sh.tr = false;
      return;
    }
    if (sh.i + 1 < s.slides.length) {
      sh.i++;
      sh.shown = 0;
      sh.tr = true;
      autoNext(c);
    } else sh.end = true;
  }
  function showView(c) {
    const s = c.s,
      sh = s.show;
    if (sh.end)
      return `<div class="pp-show" data-t="pp:show"><div class="pp-end">End of slide show, click to exit.</div></div>`;
    const sl = s.slides[sh.i];
    return `<div class="pp-show" data-t="pp:show"><div class="pp-showin"><span class="pp-scale">${slideHTML(c, sl, { shown: sh.shown, tr: sh.tr })}</span></div></div>`;
  }
})();
