// Mini Media program Clipchamp (Grade 4 Unit 4 Lesson 3 « Create a movie »): make a video from photos, music and text,
// export it; or let AI make it (Auto compose). Loaded after shared/mediasim.js. Targets:
//   Home "cc:new" (Create a new video) "cc:ai" (Create a video with AI);
//   the editor: the name of the video "cc:name" (input), "cc:import" (the Open window) and its arrow "cc:importarrow"
//   (→ "cci:browse"), the left bar "cc:side:media" "cc:side:text", a file in Your media "cc:media:<name>" (drag it to "cc:tl"
//   or "cc:atrack") and its plus "cc:add:<name>", a text style "cc:tstyle:<Style>" and its plus "cc:tadd:<Style>" (Groovy …),
//   the right bar "cc:rtext" (→ the Text box "cc:text", input), "cc:play" (play / pause; also the Space key), "cc:export"
//   (→ "cce:480p" "cce:720p" "cce:1080p");
//   the timeline: the time ruler "cc:ruler" (click a place: the playhead goes there; a click step with at: [x, y]), the tracks
//   "cc:ttrack" (text) "cc:tl" (photos and videos) "cc:atrack" (audio), a photo "cc:clip:<i>" and its right handle
//   "cc:clip:<i>:r" (drag it to "cc:tl": the photo is shown longer or shorter), the text "cc:tclip" and its sliders
//   "cc:tclip:l" "cc:tclip:r" (drag them to "cc:ttrack": when the text appears and disappears);
//   the export page "cc:savepc" (Save to your computer → the Save window) "cc:keep" (Keep editing) "cc:home";
//   Create a video with AI: "ai:title" (input) "ai:add" (the Open window) "ai:start" (Get started), "ai:like" "ai:dislike"
//   "ai:choose" (Choose for me), "ai:next", "ai:landscape" "ai:portrait" "ai:full" "ai:short" "ai:play", "ai:music"
//   (→ "aim:<track>") "ai:font" (→ "aif:<font>") "ai:again" "ai:export" "ai:edit" (Edit in timeline) "ai:close".
// A start: {app: "clip"} (Home), cc: {page: "edit" | "ai" | "export", name, media: [names], clips: [names], audio: "traffic.mp3",
//   audioAt, text: {text, a, b, style}, side: "text", rtext: true, head, quality, ai: {step: 2–4, title}} (names: files in
//   Pictures, Music, Videos; clips are in Your media too).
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
    'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const I = {
    home: sv(`<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" ${L}/>`),
    brand: sv(`<path d="M5 20l3-9 9-7-2 9-9 7zM8 11l5 5" ${L}/>`),
    tpl: sv(
      `<rect x="3" y="3" width="8" height="8" rx="1" ${L}/><rect x="13" y="3" width="8" height="8" rx="1" ${L}/><rect x="3" y="13" width="8" height="8" rx="1" ${L}/><rect x="13" y="13" width="8" height="8" rx="1" ${L}/>`,
    ),
    gear: sv(
      `<circle cx="12" cy="12" r="3" ${L}/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" ${L}/>`,
    ),
    media: sv(
      `<path d="M3 7h6l2 2h10v10H3z" ${L}/><path d="M3 7V5h6l2 2" ${L}/>`,
    ),
    rec: sv(
      `<rect x="3" y="6" width="13" height="12" rx="2" ${L}/><path d="M16 10l5-3v10l-5-3" ${L}/>`,
    ),
    lib: sv(
      `<rect x="3" y="7" width="13" height="13" rx="2" ${L}/><path d="M7 4h13v13" ${L}/>`,
    ),
    text: sv(`<path d="M5 5h14M12 5v15M9 20h6" ${L}/>`),
    trans: sv(
      `<rect x="3" y="4" width="18" height="16" rx="2" ${L}/><path d="M12 4v16M3 12h18" ${L}/>`,
    ),
    cc: sv(
      `<rect x="3" y="5" width="18" height="14" rx="2" ${L}/><path d="M10 10.5a2 2 0 1 0 0 3M16 10.5a2 2 0 1 0 0 3" ${L}/>`,
    ),
    fade: sv(
      `<circle cx="12" cy="12" r="8" ${L}/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>`,
    ),
    fx: sv(`<path d="M4 20L14 10M15 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" ${L}/>`),
    color: sv(
      `<circle cx="12" cy="12" r="8" ${L}/><path d="M12 4v16" ${L}/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/>`,
    ),
    up: sv(`<path d="M12 16V4M7 9l5-5 5 5M4 20h16" ${L}/>`),
    gem: sv(
      '<path d="M6 4h12l3 5-9 11L3 9z" fill="#f5b400"/><path d="M3 9h18M9 4l3 16 3-16" fill="none" stroke="#a87400" stroke-width="1"/>',
    ),
    music: sv(
      `<path d="M9 18V5l11-2v13" ${L}/><circle cx="6.5" cy="18" r="2.5" ${L}/><circle cx="17.5" cy="16" r="2.5" ${L}/>`,
    ),
    pc: sv(
      `<rect x="3" y="4" width="18" height="12" rx="1" ${L}/><path d="M8 20h8M12 16v4" ${L}/>`,
    ),
    cloud: sv(
      '<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11.5-1.5A4.5 4.5 0 0 0 7 18z" fill="#1a86d9"/>',
    ),
    star: sv(
      '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" fill="currentColor"/>',
    ),
    up1: sv(
      '<path d="M7 10v10H4V10zM9 20h8.5a2 2 0 0 0 2-1.6l1.3-6A2 2 0 0 0 18.8 10H14l.8-4a1.8 1.8 0 0 0-3.4-1L9 10z" fill="currentColor"/>',
    ),
    undo: sv(`<path d="M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10h-2" ${L}/>`),
    cut: sv(
      `<circle cx="6" cy="18" r="3" ${L}/><circle cx="18" cy="18" r="3" ${L}/><path d="M8 16L18 4M16 16L6 4" ${L}/>`,
    ),
    zoom: sv(
      `<circle cx="10.5" cy="10.5" r="6.5" ${L}/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5" ${L}/>`,
    ),
  };
  const down = (h) =>
    h.replace("<svg", '<svg style="transform:rotate(180deg)"');
  // drawn, not the real logo: a purple square with a play sign
  const APPIC = sv(
    '<rect x="2" y="2" width="20" height="20" rx="5" fill="#7b4dd9"/><path d="M6 7h8l-3 4h8l-9 7 3-5H5z" fill="#fff" opacity=".92"/>',
  );
  const SPAN = 40; // seconds the timeline shows
  const LEN = 4; // seconds a new photo is shown
  const STYLES = [
    {
      name: "Organic",
      tags: ["Soft", "Inviting"],
      cols: ["#5b4636", "#c4552b", "#f0ead9"],
    },
    {
      name: "Bold",
      tags: ["Bright", "Strong"],
      cols: ["#111", "#ffd400", "#e8342e"],
    },
    {
      name: "Pop",
      tags: ["Fun", "Colourful"],
      cols: ["#ff4fa0", "#3ec7ff", "#fff35c"],
    },
    {
      name: "Classic",
      tags: ["Calm", "Simple"],
      cols: ["#1f2a44", "#9fb3d1", "#fff"],
    },
  ];
  const TEXTS = [
    "Typewriter",
    "Circular",
    "Groovy",
    "Fireworks",
    "Smoke",
    "Fade",
    "Clean Title",
    "TIDAL",
  ];
  const MUSIC = ["Keep it moving", "Happy days", "Calm morning", "Big city"];
  const FONTS = ["Quicksand", "Montserrat", "Comic Neue", "Georgia"];
  const BTN = {
    new: '<span class="cc-hb mini"><b>Create a new video</b><small>Start from scratch</small></span>',
    ai: `<span class="cc-hb ai mini"><b>Create a video with AI</b><small>Auto compose</small></span>`,
    import:
      '<span class="cc-imp mini"><span>Import media</span><i>⌄</i></span>',
    export: `<span class="cc-expb mini">${I.up}Export ⌄</span>`,
    text: `<span class="cc-rail mini"><span class="cc-ri">${I.text}<small>Text</small></span></span>`,
    add: '<span class="cc-plus mini">+</span>',
    handle:
      '<span class="cc-hdl mini"><span class="cc-clip"><b class="cc-h"></b></span>⟷</span>',
    play: `<span class="cc-pb mini">${IC.play}</span>`,
    savepc: '<span class="cc-savepc mini">Save to your computer</span>',
    like: `<span class="ai-thumbs mini"><b class="no">${down(I.up1)}</b><b class="yes">${I.up1}</b></span>`,
  };

  const total = (s) => s.clips.reduce((a, x) => a + x.len, 0);
  const starts = (s) => {
    let a = 0;
    return s.clips.map((x) => {
      const r = a;
      a += x.len;
      return r;
    });
  };
  const tm = (x) => {
    x = Math.max(0, x);
    const m = Math.floor(x / 60),
      sec = x - m * 60;
    return `${String(m).padStart(2, "0")}:${sec.toFixed(2).padStart(5, "0")}`;
  };
  const pct = (x) => `${((x / SPAN) * 100).toFixed(3)}%`;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // a file by its name: Pictures, Music, Videos
  function fileNamed(c, name) {
    for (const fo of ["Pictures", "Music", "Videos", "Desktop", "Downloads"]) {
      const f = c.files(fo).find((x) => x.name === name);
      if (f) return f;
    }
    return null;
  }
  const thumbOf = (f) => f.pic || (f.frames && f.frames[0]) || null;
  function addMedia(s, f) {
    if (!s.media.some((x) => x.name === f.name)) s.media.push(f);
  }
  function addClip(s, f) {
    const p = thumbOf(f);
    if (!p) return false;
    s.clips.push({ name: f.name, pic: p, len: LEN });
    return true;
  }
  function setAudio(s, f, at) {
    s.audio = {
      name: f.name,
      sfx: f.sfx,
      say: f.say,
      kind: "sound",
      secs: f.secs || 20,
      at: at || 0,
    };
  }

  M.app("clip", {
    name: "Clipchamp",
    search: ["clipchamp", "video editor", "movie", "video"],
    ic: APPIC,
    pinned: true,
    theme: "dark cc-win",
    button: (b) => BTN[b],
    owns: (p) => ["cci", "cce", "aim", "aif"].includes(p),
    targets: [
      /^cc:(new|ai|name|import|importarrow|rtext|text|play|export|ruler|ttrack|tl|atrack|tclip|savepc|keep|home|preview|cap)$/,
      /^cc:side:(media|text)$/,
      /^cc:(media|add):.+$/,
      /^cc:(tstyle|tadd):.+$/,
      /^cc:clip:\d+(:r)?$/,
      /^cc:tclip:(l|r)$/,
      /^cci:(browse)$/,
      /^cce:(480p|720p|1080p)$/,
      /^ai:(title|add|start|like|dislike|choose|next|landscape|portrait|full|short|play|music|font|again|export|edit|close)$/,
      /^aim:.+$/,
      /^aif:.+$/,
    ],
    init: (start) => ({
      page: "home",
      name: "",
      media: [],
      clips: [],
      audio: null,
      text: null,
      side: "media",
      rtext: false,
      head: 0,
      sel: null,
      playing: 0,
      quality: null,
      from: "edit",
      folder: "Pictures",
      ai: null,
      want: start.cc || null,
    }),
    ready(start, c) {
      const s = c.s,
        o = s.want;
      s.want = null;
      if (!o) return;
      s.page = o.page || "edit";
      s.name = o.name || "";
      (o.media || []).forEach((n) => {
        const f = fileNamed(c, n);
        if (f) addMedia(s, f);
      });
      (o.clips || []).forEach((n) => {
        const f = fileNamed(c, n);
        if (f && addClip(s, f)) addMedia(s, f);
      });
      if (o.audio) {
        const f = fileNamed(c, o.audio);
        if (f) {
          addMedia(s, f);
          setAudio(s, f, o.audioAt);
        }
      }
      if (o.text) s.text = { style: "Groovy", text: "", a: 0, b: 4, ...o.text };
      if (o.side) s.side = o.side;
      if (o.rtext && s.text) s.rtext = true;
      if (o.head != null) s.head = o.head;
      if (o.quality) s.quality = o.quality;
      if (s.page === "ai") {
        s.ai = newAI();
        s.ai.title = (o.ai && o.ai.title) || "";
        s.ai.step = (o.ai && o.ai.step) || 1;
        s.ai.media = [...s.media];
        s.media = [];
      }
      if (start.app !== "clip") c.openApp("clip");
    },
    onOpen(c) {
      c.s.playing = 0;
    },
    onClose(c) {
      const s = c.s;
      s.playing = 0;
      if (s.ai) s.ai.playing = 0;
    },
    title: () => "Clipchamp",
    view(c) {
      const s = c.s;
      if (s.page === "edit") return editView(c);
      if (s.page === "export") return exportView(c);
      if (s.page === "ai") return aiView(c);
      return homeView(c);
    },
    input(c, t, v) {
      const s = c.s;
      if (t === "cc:name") s.name = v;
      if (t === "cc:text" && s.text) {
        s.text.text = v;
        const cap = c.find("cc:cap");
        if (cap) cap.textContent = v;
        const tc = c.find("cc:tclip");
        const lab = tc && tc.querySelector("span");
        if (lab) lab.textContent = "T " + (v || s.text.style);
      }
      if (t === "ai:title" && s.ai) s.ai.title = v;
    },
    dragPlan(c, st) {
      const s = c.s;
      let m = /^cc:clip:(\d+):r$/.exec(st.t);
      if (m) {
        const i = +m[1],
          a = starts(s)[i] || 0,
          x = s.clips[i];
        const end = x ? a + x.len + 2.5 : 8;
        return { from: [0.5, 0.5], to: [clamp(end / SPAN, 0.02, 0.98), 0.5] };
      }
      m = /^cc:tclip:(l|r)$/.exec(st.t);
      if (m && s.text) {
        const x = m[1] === "l" ? s.text.a - 1.5 : s.text.b + 2;
        return { from: [0.5, 0.5], to: [clamp(x / SPAN, 0.01, 0.98), 0.5] };
      }
      return null;
    },
    act(c, kind, t, info, b) {
      const s = c.s;
      if (b[0] === "key") {
        if (b[1] === "Space" && s.page === "edit") togglePlay(c);
        return;
      }
      if (b[0] === "ai" || b[0] === "aim" || b[0] === "aif")
        return aiAct(c, kind, t, info, b);
      if (b[0] === "cci") {
        if (b[1] === "browse") importDlg(c);
        return;
      }
      if (b[0] === "cce") {
        s.quality = b[1];
        s.page = "export";
        s.from = "edit";
        s.playing = 0;
        c.hush();
        return;
      }
      if (b[0] !== "cc") return false;
      const k = b[1];
      if (k === "new") {
        Object.assign(s, {
          page: "edit",
          name: "",
          media: [],
          clips: [],
          audio: null,
          text: null,
          side: "media",
          rtext: false,
          head: 0,
          sel: null,
        });
        return;
      }
      if (k === "ai") {
        s.page = "ai";
        s.ai = newAI();
        return;
      }
      if (k === "home") {
        s.page = "home";
        return;
      }
      if (k === "keep") {
        s.page = "edit";
        return;
      }
      if (k === "savepc") return saveDlg(c);
      if (k === "import") return importDlg(c);
      if (k === "importarrow") {
        c.menuAt(
          t,
          [
            { t: "cci:browse", label: "Browse files", ic: I.pc },
            { label: "OneDrive", off: true },
            { label: "Google Drive", off: true },
            { label: "Dropbox", off: true },
            { label: "Xbox", off: true },
          ],
          { cls: "dark cc-impm", w: 180 },
        );
        return;
      }
      if (k === "side") {
        s.side = b[2];
        return;
      }
      if (k === "tstyle") {
        c.toast(`${b.slice(2).join(":")}: click + to add it to the timeline.`);
        return;
      }
      if (k === "tadd") {
        const style = b.slice(2).join(":");
        const a = clamp(s.head, 0, Math.max(0, total(s) - 1));
        s.text = { style, text: "", a, b: a + 4 };
        s.sel = "text";
        c.toast(
          `${style} is on the timeline. Click Text on the right to type.`,
        );
        return;
      }
      if (k === "rtext") {
        if (!s.text) {
          c.toast("Add text to the timeline first.");
          return;
        }
        s.rtext = !s.rtext;
        s.sel = "text";
        return;
      }
      if (k === "add") {
        const f = s.media.find((x) => x.name === b.slice(2).join(":"));
        if (f) useMedia(c, f, "add");
        return;
      }
      if (k === "media") {
        const f = s.media.find((x) => x.name === b.slice(2).join(":"));
        if (f && kind === "drag") useMedia(c, f, info.to);
        return;
      }
      if (k === "play") return togglePlay(c);
      if (k === "export") {
        if (!s.clips.length) {
          c.toast("Add photos to the timeline first.");
          return;
        }
        c.menuAt(
          t,
          [
            { t: "cce:480p", label: "480p", key: "For drafts" },
            {
              t: "cce:720p",
              label: "720p",
              key: "Smaller file, faster export",
            },
            { t: "cce:1080p", label: "1080p", key: "High quality" },
            { label: "4K", key: "Make the most of your 4K media", off: true },
            { label: "GIF", key: "For videos 15 seconds or less", off: true },
          ],
          { cls: "dark cc-expm", w: 300 },
        );
        return;
      }
      if (["ruler", "ttrack", "tl", "atrack"].includes(k) && kind === "click") {
        if (info.at && info.at.px != null)
          s.head = clamp(info.at.px * SPAN, 0, total(s));
        return;
      }
      if (k === "clip") {
        const i = +b[2],
          x = s.clips[i];
        if (!x) return;
        if (b[3] === "r") {
          if (kind !== "drag" || !info.at) return;
          const a = starts(s)[i];
          let end = null;
          if (info.to === "cc:tl") end = info.at.px * SPAN;
          const mm = /^cc:clip:(\d+)$/.exec(info.to || "");
          if (mm && s.clips[+mm[1]])
            end = starts(s)[+mm[1]] + info.at.px * s.clips[+mm[1]].len;
          if (end == null) return;
          const old = x.len;
          x.len = Math.round(clamp(end - a, 1, 20) * 10) / 10;
          s.sel = i;
          c.toast(
            `${x.name} is shown for ${x.len} seconds${x.len > old ? " (longer)" : x.len < old ? " (shorter)" : ""}.`,
          );
          return;
        }
        s.sel = i;
        if (info.at && info.at.px != null)
          s.head = starts(s)[i] + info.at.px * x.len;
        return;
      }
      if (k === "tclip") {
        if (!s.text) return;
        if (!b[2]) {
          s.sel = "text";
          return;
        }
        if (kind !== "drag" || !info.at) return;
        let x = null;
        if (info.to === "cc:ttrack") x = info.at.px * SPAN;
        if (info.to === "cc:tclip")
          x = s.text.a + info.at.px * (s.text.b - s.text.a);
        if (x == null) return;
        x = Math.round(x * 10) / 10;
        if (b[2] === "l") {
          s.text.a = clamp(x, 0, s.text.b - 1);
          s.head = s.text.a;
          c.toast(`The text appears at ${tm(s.text.a)}.`);
        } else {
          s.text.b = clamp(x, s.text.a + 1, SPAN);
          s.head = Math.min(s.text.b - 0.1, total(s));
          c.toast(`The text disappears at ${tm(s.text.b)}.`);
        }
        s.sel = "text";
        return;
      }
    },
  });

  function newAI() {
    return {
      step: 1,
      title: "",
      media: [],
      style: 0,
      liked: null,
      ratio: null,
      len: null,
      music: MUSIC[0],
      font: FONTS[0],
      pos: 0,
      playing: 0,
    };
  }

  function importDlg(c) {
    const s = c.s;
    c.dialog({
      title: "Open",
      mode: "open",
      folder: s.folder,
      kinds: ["pic", "video", "sound"],
      multi: true,
      ok: "Open",
      type: "All files",
      onOk: (files, fo) => {
        s.folder = fo;
        files.forEach((f) => addMedia(s, f));
        s.side = "media";
        c.toast(
          files.length === 1
            ? `${files[0].name} is in Your media.`
            : `${files.length} files are in Your media.`,
        );
      },
    });
  }
  // a file from Your media: + (add), or dropped on a track
  function useMedia(c, f, to) {
    const s = c.s;
    const snd = c.kindOf(f) === "sound";
    if (snd) {
      if (!["add", "cc:atrack", "cc:tl"].includes(to)) return;
      setAudio(s, f, clamp(s.head, 0, Math.max(0, total(s) - 1)));
      c.toast(`${f.name} is added to your video.`);
      return;
    }
    if (
      !["add", "cc:tl", "cc:preview", "cc:ttrack", "cc:atrack"].includes(to) &&
      !/^cc:clip:\d+$/.test(to)
    )
      return;
    if (addClip(s, f)) {
      s.sel = s.clips.length - 1;
      c.toast(`${f.name} is on the timeline.`);
    }
  }
  function togglePlay(c) {
    const s = c.s;
    if (s.playing) {
      s.playing = 0;
      c.hush();
      return;
    }
    const end = total(s);
    if (!end) {
      c.toast("Add photos to the timeline first.");
      return;
    }
    if (s.head >= end - 0.05) s.head = 0;
    const mine = (s.playing = Date.now());
    if (s.audio && s.head <= s.audio.at + 1) c.play(s.audio);
    const step = 0.25;
    const tick = () => {
      if (s.playing !== mine) return;
      s.head = Math.min(end, s.head + step);
      if (s.head >= end) s.playing = 0;
      c.render();
      if (s.playing === mine) c.later(tick, 250);
    };
    c.later(tick, 250);
  }
  function saveDlg(c) {
    const s = c.s;
    const name = (s.name || "Untitled video").trim();
    c.dialog({
      title: "Save As",
      mode: "save",
      folder: "Downloads",
      name: name + ".mp4",
      ok: "Save",
      type: "MP4 Video (*.mp4;*.m4v)",
      onOk: (n, fo) => {
        const secs = Math.round(total(s));
        const kb = secs * KB[s.quality || "1080p"];
        const nf = c.addFile(fo, {
          name: /\.mp4$/i.test(n) ? n : n + ".mp4",
          kind: "video",
          frames: s.clips.map((x) => x.pic).slice(0, 8),
          title: s.text ? s.text.text : "",
          sfx: s.audio && s.audio.sfx,
          secs,
          kb,
        });
        c.toast(`${nf.name} is saved in ${c.FOLDERS[fo]}.`);
      },
    });
  }
  const KB = { "480p": 300, "720p": 677, "1080p": 1300 };

  /* ---------- the pages ---------- */
  const logo = () =>
    `<span class="cc-logo"><span class="cc-lic">${APPIC}</span><b>Clipchamp</b></span>`;
  function homeView(c) {
    const nav = (ic, label, on) =>
      `<div class="cc-hn${on ? " on" : ""}">${ic}<span>${label}</span></div>`;
    const vids = c.files("Videos");
    return `<div class="cc cc-home"><div class="cc-hnav">${logo()}${nav(I.home, "Home", true)}${nav(I.brand, "Brand kit")}${nav(I.tpl, "Templates")}${nav(I.gear, "Settings")}</div><div class="cc-hmain"><div class="cc-hsearch">${IC.search}<span>Search templates</span></div><div class="cc-hero"><h3>Good to see you again</h3><div class="cc-hbtns"><div class="cc-hb" data-t="cc:new"><b>Create a new video</b><small>Start from scratch</small><i>+</i></div><div class="cc-hb ai" data-t="cc:ai"><b>Create a video with AI</b><small>Quickly auto compose a video using your own media</small><i>${I.star}</i></div></div></div><div class="cc-yv"><b>Your videos</b><div class="cc-yvl">${vids.map((v) => `<div class="cc-yvi"><img src="${c.pic(v.frames ? v.frames[0] : v.pic)}" alt=""><span>${esc(v.name)}</span></div>`).join("") || "<small>No videos yet.</small>"}</div></div></div></div>`;
  }

  function frameAt(s, x) {
    const st = starts(s);
    for (let i = 0; i < s.clips.length; i++)
      if (x >= st[i] && x < st[i] + s.clips[i].len) return s.clips[i];
    return s.clips[s.clips.length - 1] || null;
  }
  function editView(c) {
    const s = c.s;
    const end = total(s);
    const rail = (t, ic, label) =>
      `<div class="cc-ri${t && (t === "cc:side:" + s.side || (t === "cc:rtext" && s.rtext)) ? " on" : ""}"${t ? ` data-t="${t}"` : ""}>${ic}<small>${label}</small></div>`;
    const top = `<div class="cc-top"><span class="cc-burger">☰</span>${logo()}<input class="cc-name" data-t="cc:name" value="${esc(s.name)}" placeholder="Untitled video" autocomplete="off" spellcheck="false"><span class="cc-sp"></span><span class="cc-upg">${I.gem}Upgrade</span><span class="cc-expb" data-t="cc:export">${I.up}Export ⌄</span></div>`;
    const left = `<div class="cc-rail">${rail("cc:side:media", I.media, "Your media")}${rail("", I.rec, "Record &amp; create")}${rail("", I.lib, "Content library")}${rail("", I.tpl, "Templates")}${rail("cc:side:text", I.text, "Text")}${rail("", I.trans, "Transitions")}${rail("", I.brand, "Brand kit")}</div>`;
    let panel;
    if (s.side === "text") {
      const tile = (n) =>
        `<div class="cc-tt ${n.toLowerCase().replace(/\s+/g, "")}" data-t="cc:tstyle:${n}"><span>${n === "Typewriter" ? "Typewr|" : esc(n)}</span><b class="cc-plus" data-t="cc:tadd:${n}" title="Add to timeline">+</b></div>`;
      panel = `<div class="cc-panel txt"><b class="cc-ph">Plain text</b><div class="cc-tg">${tile("Text").replace("cc-tt text", "cc-tt plain")}</div><b class="cc-ph">Title</b><div class="cc-tg">${TEXTS.map(tile).join("")}</div></div>`;
    } else
      panel = `<div class="cc-panel"><div class="cc-impw"><span class="cc-imp" data-t="cc:import"><span>Import media</span></span><i class="cc-impa" data-t="cc:importarrow">⌄</i></div><div class="cc-mg">${
        s.media
          .map((f) => {
            const p = thumbOf(f);
            return `<div class="cc-m" data-t="cc:media:${esc(f.name)}" data-drag>${p ? `<img src="${c.pic(p)}" alt="" draggable="false">` : `<span class="cc-snd">${I.music}</span>`}<span>${esc(f.name)}</span><b class="cc-plus" data-t="cc:add:${esc(f.name)}" title="Add to timeline">+</b></div>`;
          })
          .join("") ||
        '<div class="cc-empty">Import your photos, videos and music.</div>'
      }</div><small class="cc-backup">ⓘ Your media isn't backed up</small></div>`;
    const fr = frameAt(s, s.head);
    const showText =
      s.text && s.head >= s.text.a && s.head <= s.text.b && fr
        ? `<div class="cc-cap ${s.text.style.toLowerCase().replace(/\s+/g, "")}" data-t="cc:cap">${esc(s.text.text)}</div>`
        : "";
    const prev = `<div class="cc-prev"><div class="cc-screen" data-t="cc:preview">${fr ? `<img src="${c.pic(fr.pic)}" alt="">${showText}` : '<span class="cc-drop">Drag and drop media here</span>'}</div><div class="cc-pctl"><span>${IC.back}</span><b class="cc-pb" data-t="cc:play" title="Play">${s.playing ? IC.pause : IC.play}</b><span>${IC.fwd}</span></div></div>`;
    const right = `<div class="cc-rail r">${rail("", I.cc, "Captions")}${rail("cc:rtext", I.text, "Text")}${rail("", I.fade, "Fade")}${rail("", I.fx, "Effects")}${rail("", I.color, "Adjust colors")}</div>`;
    const rpanel =
      s.rtext && s.text
        ? `<div class="cc-panel rp"><b class="cc-ph">T ${esc(s.text.style)}</b><label>Text</label><input class="cc-tin" data-t="cc:text" value="${esc(s.text.text)}" placeholder="Type your text" autocomplete="off" spellcheck="false"><label>Font</label><span class="cc-sel">Montserrat ⌄</span><small><u>Upload custom fonts</u> with brand kit</small></div>`
        : "";
    // the timeline
    const st = starts(s);
    const ticks = [];
    for (let x = 0; x <= SPAN; x += 2)
      ticks.push(
        `<i style="left:${pct(x)}"${x % 10 ? "" : ' class="big"'}>${x % 10 ? "" : x ? `0:${String(x).padStart(2, "0")}` : "0"}</i>`,
      );
    const clips = s.clips
      .map(
        (x, i) =>
          `<div class="cc-clip${s.sel === i ? " sel" : ""}" data-t="cc:clip:${i}" style="left:${pct(st[i])};width:${pct(x.len)};background-image:url('${c.pic(x.pic)}')"><span>${esc(x.name)}</span><b class="cc-h" data-t="cc:clip:${i}:r" data-drag></b></div>`,
      )
      .join("");
    const tclip = s.text
      ? `<div class="cc-tclip${s.sel === "text" ? " sel" : ""}" data-t="cc:tclip" style="left:${pct(s.text.a)};width:${pct(s.text.b - s.text.a)}"><b class="cc-h l" data-t="cc:tclip:l" data-drag></b><span>T ${esc(s.text.text || s.text.style)}</span><b class="cc-h" data-t="cc:tclip:r" data-drag></b></div>`
      : '<span class="cc-add">T + Add text</span>';
    const aclip = s.audio
      ? `<div class="cc-aclip" style="left:${pct(s.audio.at)};width:${pct(Math.min(s.audio.secs, SPAN - s.audio.at))}"><span>♫ ${esc(s.audio.name)}</span></div>`
      : '<span class="cc-add">♫ + Add audio</span>';
    const tl = `<div class="cc-tlw"><div class="cc-tlbar"><span>${I.undo}</span><span>${I.cut}</span><span class="cc-time">${tm(s.head)} / ${tm(end)}</span><span class="cc-sp"></span><span>${I.zoom}</span></div><div class="cc-tracks"><div class="cc-ruler" data-t="cc:ruler">${ticks.join("")}</div><div class="cc-trk t" data-t="cc:ttrack">${tclip}</div><div class="cc-trk v" data-t="cc:tl">${clips}</div><div class="cc-trk a" data-t="cc:atrack">${aclip}</div><b class="cc-head" style="left:${pct(s.head)}"></b></div></div>`;
    return `<div class="cc cc-ed">${top}<div class="cc-main">${left}${panel}<div class="cc-mid">${prev}${tl}</div>${rpanel}${right}</div></div>`;
  }

  function exportView(c) {
    const s = c.s;
    const secs = Math.round(total(s));
    const mb = ((secs * KB[s.quality || "1080p"]) / 1000).toFixed(2);
    const fr = s.clips[0];
    const row = (ic, label) =>
      `<div class="cc-xrow">${ic}<span>${label}</span><i>›</i></div>`;
    return `<div class="cc cc-exp"><div class="cc-xtop"><span class="cc-xb" data-t="cc:keep">← Keep editing</span><span class="cc-xb" data-t="cc:home">${I.home} Home</span></div><div class="cc-xmain"><div class="cc-xprev">${fr ? `<img src="${c.pic(fr.pic)}" alt="">` : ""}${s.text && fr ? `<div class="cc-cap ${s.text.style.toLowerCase().replace(/\s+/g, "")}">${esc(s.text.text)}</div>` : ""}</div><div class="cc-xside"><h3>${esc(s.name || "Untitled video")} <small>✎</small></h3><p class="cc-ok"><b>✓</b> Length: ${tm(secs).slice(0, 5)} · Size: ${mb} MB · ${esc(s.quality || "1080p")}</p><div class="cc-xh"><small>Save or share your video</small><span class="cc-savepc" data-t="cc:savepc">Save to your computer</span></div>${row(I.cloud, "Save to OneDrive")}${row(I.lib, "Save to Google Drive")}${row(IC.play, "Upload to YouTube")}${row(I.music, "Send to TikTok")}</div></div></div>`;
  }

  /* ---------- Create a video with AI (Auto compose) ---------- */
  function aiView(c) {
    const s = c.s,
      a = s.ai;
    const steps = ["Upload media", "Style", "Length", "Export"]
      .map(
        (n, i) =>
          `<span class="ai-st${a.step === i + 1 ? " on" : a.step > i + 1 ? " done" : ""}"><i>${i + 1}</i>${n}</span>`,
      )
      .join('<span class="ai-line"></span>');
    const head = `<div class="ai-head"><span class="ai-ac">${I.star} Auto compose</span><b class="ai-x" data-t="ai:close">${IC.close}</b></div><div class="ai-steps">${steps}</div>`;
    let body = "";
    const thumbs = a.media
      .map(
        (f) =>
          `<span class="ai-th"><img src="${c.pic(thumbOf(f))}" alt=""></span>`,
      )
      .join("");
    const preview = () => {
      const f =
        a.media[
          Math.min(a.media.length - 1, Math.floor(a.pos * a.media.length))
        ];
      return `<div class="ai-prev${a.ratio === "portrait" ? " tall" : ""}"><div class="ai-scr">${f ? `<img src="${c.pic(thumbOf(f))}" alt="">` : ""}<span class="ai-title">${esc(a.title || "My video")}</span></div><div class="ai-pc"><b class="cc-pb" data-t="ai:play">${a.playing ? IC.pause : IC.play}</b><span class="ai-bar"><i style="width:${a.pos * 100}%"></i></span><small>0:${String(Math.round(a.pos * 18)).padStart(2, "0")} / 0:18</small></div></div>`;
    };
    if (a.step === 1) {
      body = `<div class="ai-body"><label>What's the title of your video?</label><input class="ai-tin" data-t="ai:title" value="${esc(a.title)}" placeholder="Type a title" autocomplete="off" spellcheck="false"><label>Add your own media</label><div class="ai-drop" data-t="ai:add">${thumbs ? `<div class="ai-ths">${thumbs}<span class="ai-th plus">+</span></div>` : `<span class="ai-dic">${I.media}</span><b>Click to add media or drag &amp; drop</b><small>Your media will be reviewed by AI to compose your video.</small>`}</div><span class="ai-go${a.media.length ? "" : " off"}" data-t="ai:start">${I.star} Get started</span></div>`;
    } else if (a.step === 2) {
      const S = STYLES[a.style % STYLES.length];
      body = `<div class="ai-body c"><div class="ai-card"><div class="ai-art" style="background:${S.cols[2]}"><i style="background:${S.cols[0]}"></i><i style="background:${S.cols[1]}"></i><b style="color:${S.cols[0]}">${S.name}</b></div><div class="ai-tags">${S.tags.map((x) => `<span>${x}</span>`).join("")}<span class="cc-sp"></span>${S.cols.map((x) => `<i style="background:${x}"></i>`).join("")}</div></div><div class="ai-thumbs"><b class="no${a.liked === false ? " on" : ""}" data-t="ai:dislike" title="I don't like it">${down(I.up1)}</b><b class="yes${a.liked === true ? " on" : ""}" data-t="ai:like" title="I like it">${I.up1}</b></div><span class="ai-link" data-t="ai:choose">Choose for me</span><span class="ai-next" data-t="ai:next">Next</span></div>`;
    } else if (a.step === 3) {
      body = `<div class="ai-body two"><div><label>Which aspect ratio suits your video?</label><div class="ai-ratio"><span class="ai-r${a.ratio === "landscape" ? " on" : ""}" data-t="ai:landscape"><i class="w"></i>Landscape</span><span class="ai-r${a.ratio === "portrait" ? " on" : ""}" data-t="ai:portrait"><i class="h"></i>Portrait</span></div><label>How long should your video be?</label><div class="ai-chips"><span class="ai-chip${a.len === "short" ? " on" : ""}" data-t="ai:short">Shorter</span><span class="ai-chip${a.len === "full" ? " on" : ""}" data-t="ai:full">Full length</span></div><span class="ai-next" data-t="ai:next">Next</span></div>${preview()}</div>`;
    } else {
      body = `<div class="ai-body two"><div><div class="ai-row" data-t="ai:music"><span class="ai-ric m">${I.music}</span><span><b>Music</b><small>${esc(a.music)}</small></span><i>›</i></div><div class="ai-row" data-t="ai:font"><span class="ai-ric">Aa</span><span><b>Font</b><small>${esc(a.font)}</small></span><i>›</i></div><p>Not a fan? <span class="ai-link" data-t="ai:again">Create a new version</span></p><div class="ai-btns"><span class="ai-next" data-t="ai:export">Export</span><span class="ai-sec" data-t="ai:edit">Edit in timeline</span></div></div>${preview()}</div>`;
    }
    return `<div class="cc cc-ai">${head}${body}</div>`;
  }
  function aiAct(c, kind, t, info, b) {
    const s = c.s,
      a = s.ai;
    if (!a) return;
    if (b[0] === "aim") {
      a.music = b.slice(1).join(":");
      c.toast(`Music: ${a.music}.`);
      return;
    }
    if (b[0] === "aif") {
      a.font = b.slice(1).join(":");
      c.toast(`Font: ${a.font}.`);
      return;
    }
    const k = b[1];
    if (k === "close") {
      a.playing = 0;
      s.page = "home";
      return;
    }
    if (k === "add") {
      c.dialog({
        title: "Open",
        mode: "open",
        folder: "Pictures",
        kinds: ["pic", "video"],
        multi: true,
        ok: "Open",
        type: "All files",
        onOk: (files) => {
          files.forEach((f) => {
            if (!a.media.some((x) => x.name === f.name)) a.media.push(f);
          });
          c.toast(`${a.media.length} files are added.`);
        },
      });
      return;
    }
    if (k === "start") {
      if (!a.media.length) {
        c.toast("Add your photos first.");
        return;
      }
      a.step = 2;
      return;
    }
    if (k === "like") {
      a.liked = true;
      c.toast("You like this style.");
      return;
    }
    if (k === "dislike") {
      a.liked = false;
      a.style++;
      c.toast("Here is another style.");
      return;
    }
    if (k === "choose") {
      a.style = 0;
      a.liked = true;
      c.toast("AI chose a style for you.");
      return;
    }
    if (k === "next") {
      if (a.step === 3 && !a.ratio) {
        c.toast("Choose Landscape or Portrait.");
        return;
      }
      if (a.step === 3 && !a.len) {
        c.toast("Choose how long the video is.");
        return;
      }
      if (a.step < 4) a.step++;
      a.playing = 0;
      return;
    }
    if (k === "landscape" || k === "portrait") {
      a.ratio = k;
      return;
    }
    if (k === "full" || k === "short") {
      a.len = k;
      return;
    }
    if (k === "play") {
      if (a.playing) {
        a.playing = 0;
        return;
      }
      if (a.pos >= 0.99) a.pos = 0;
      const mine = (a.playing = Date.now());
      const tick = () => {
        if (a.playing !== mine) return;
        a.pos = Math.min(1, a.pos + 0.25 / 18);
        if (a.pos >= 1) a.playing = 0;
        c.render();
        if (a.playing === mine) c.later(tick, 250);
      };
      c.later(tick, 250);
      return;
    }
    if (k === "music" || k === "font") {
      const list = k === "music" ? MUSIC : FONTS;
      const cur = k === "music" ? a.music : a.font;
      c.menuAt(
        t,
        list.map((x) => ({
          t: (k === "music" ? "aim:" : "aif:") + x,
          label: x,
          on: x === cur,
        })),
        { side: true, w: 200 },
      );
      return;
    }
    if (k === "again") {
      a.style++;
      c.toast("AI made a new version of your video.");
      return;
    }
    if (k === "export" || k === "edit") {
      const per = a.len === "short" ? 2 : 3;
      s.clips = a.media.map((f) => ({
        name: f.name,
        pic: thumbOf(f),
        len: per,
      }));
      s.media = [...a.media];
      s.name = a.title || "My video";
      s.text = {
        style: "Fade",
        text: a.title || "My video",
        a: 0,
        b: per,
      };
      s.audio = {
        name: a.music,
        kind: "sound",
        secs: s.clips.length * per,
        at: 0,
      };
      s.head = 0;
      s.side = "media";
      s.rtext = false;
      a.playing = 0;
      if (k === "export") {
        s.quality = "1080p";
        s.page = "export";
        s.from = "ai";
      } else s.page = "edit";
    }
  }
})();
