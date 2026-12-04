// Mini Media programs for capture devices and sound (Grade 4 Unit 4 Lesson 1 « Use capture devices »): Windows Fax and Scan,
// Sound Recorder, Media Player and Audacity. Loaded after shared/mediasim.js. Targets:
//   Windows Fax and Scan "fs:newscan", the Select Device window "fs:dev" (the scanner) "fs:devok" "fs:devcancel", the New Scan
//   window "fs:preview" "fs:scan" "fs:cancel";
//   Sound Recorder "sr:rec" (Start recording) "sr:stop" (Stop recording) "sr:play", a recording "sr:item:<name>" (right-click →
//   "srm:share" "srm:rename" "srm:folder" (Show in folder) "srm:delete");
//   Media Player "mp:play" (play / pause) "mp:prev" "mp:next" "mp:repeat" "mp:vol";
//   Audacity: the menu bar "au:m:<File|Edit|Select|View|Transport|Tracks|Generate|Effect|Analyze|Tools|Help>", File "au:f:open"
//   "au:f:export", Effect "au:e:pt" (Pitch and Tempo) → "au:e:pitch" (Change Pitch) "au:e:speed" (Change Speed and Pitch),
//   "au:close" (closes a menu), the buttons "au:play" "au:pause" "au:stop", the sound wave "au:wave" (drag over it to select a
//   part: {act: "drag", t: "au:wave", to: "au:wave"}), the effect window "au:knob" (drag it to "au:track"), "au:track",
//   "au:preview" "au:apply" "au:cancel"; Export "au:x:cloud" "au:x:pc", the Export Audio window "au:x:name" (input) "au:x:fmt"
//   → "au:fmt:<MP3|WAV|OGG|FLAC>", "au:x:export" "au:x:cancel".
// A start: {app: "scan" | "recorder" | "player" | "audacity", recording: true, au: {file: "Recording.m4a", sel: [0.3, 0.6],
//   dlg: "pitch" | "speed" | "export"}, sr: {sel: "Recording.m4a"}}.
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
  const APPIC = {
    scan: sv(
      '<rect x="2" y="9" width="20" height="10" rx="2" fill="#5b6b80"/><rect x="4" y="5" width="16" height="5" rx="1" fill="#9aa6b5"/><rect x="5" y="13" width="14" height="4" rx="1" fill="#fff"/><path d="M6 15h9" stroke="#1a86d9" stroke-width="1.4"/>',
    ),
    recorder: sv(
      '<circle cx="12" cy="12" r="10" fill="#2b2b2b"/><rect x="9.5" y="5" width="5" height="9" rx="2.5" fill="#fff"/><path d="M7.5 11.5a4.5 4.5 0 0 0 9 0M12 16v3" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="17.5" cy="17.5" r="3" fill="#e0443a"/>',
    ),
    player: sv(
      '<rect x="2" y="2" width="20" height="20" rx="5" fill="#f2683a"/><path d="M10 7v10l7-5z" fill="#fff"/>',
    ),
    audacity: sv(
      '<circle cx="12" cy="12" r="10" fill="#1a3e9c"/><path d="M5 12h1.5M8 8v8M10.5 6v12M13 9v6M15.5 7v10M18 10v4" stroke="#ffb02e" stroke-width="1.6" stroke-linecap="round"/>',
    ),
  };
  const BTN = {
    rec: '<span class="sr-recb">●</span>',
    stop: `<span class="sr-recb stop">${IC.stop}</span>`,
    play: `<span class="au-b">${IC.play}</span>`,
    pause: `<span class="au-b">${IC.pause}</span>`,
    newscan: `<span class="fs-tb">${APPIC.scan}<b>New Scan</b></span>`,
    scan: '<span class="fs-btn">Scan</span>',
    effect: '<span class="au-mb">Effect</span>',
  };
  const ago = "10/17/2026 at 2:58 PM";
  const clock = (s) => {
    s = Math.max(0, s);
    const m = Math.floor(s / 60),
      r = s - m * 60;
    return `00:${String(m).padStart(2, "0")}:${r.toFixed(2).padStart(5, "0")}`;
  };

  /* ================= Windows Fax and Scan ================= */
  M.app("scan", {
    name: "Windows Fax and Scan",
    search: ["fax", "scan", "windows fax"],
    ic: APPIC.scan,
    button: (b) => BTN[b],
    targets: [/^fs:(newscan|dev|devok|devcancel|preview|scan|cancel)$/],
    init: () => ({ dlg: null, prev: false, busy: false, done: [] }),
    onOpen(c) {
      c.s.dlg = null;
      c.s.prev = false;
    },
    view(c) {
      const rows = [
        ["Microsoft Fax and Scan Team", "Welcome to Fax and Scan", "2/22/2026"],
        ...c.s.done.map((n) => ["Alex", n, "4/12/2026"]),
      ];
      return `<div class="fs"><div class="fs-menu"><span>File</span><span>Edit</span><span>View</span><span>Tools</span><span>Document</span><span>Help</span></div><div class="fs-tools"><span class="fs-tb">${IC.plus}<b>New Fax</b></span><span class="fs-tb" data-t="fs:newscan">${APPIC.scan}<b>New Scan</b></span><span class="fs-sep"></span><span>Reply</span><span>Forward</span><span>Forward as E-mail</span><span>Receive a Fax Now</span><span>Print...</span><span>Delete</span></div><div class="fs-main"><div class="fs-tree"><b>${IC.folder} Fax</b><span>Incoming</span><span class="on">Inbox</span><span>Drafts</span><span>Outbox</span><span>Sent Items</span><b>${IC.folder} Scan</b><span>Scanned Documents</span></div><div class="fs-right"><div class="fs-head"><span>Sender Name</span><span>Subject</span><span>Start Time</span><span>Pages</span><span>Size</span></div>${rows.map((r, i) => `<div class="fs-row${i === rows.length - 1 ? " on" : ""}"><span>${esc(r[0])}</span><span>${esc(r[1])}</span><span>${r[2]}</span><span>1</span><span>1 KB</span></div>`).join("")}<div class="fs-prev">${c.s.done.length ? `<img src="${c.pic("bus")}" alt="">` : "<p>Welcome to Windows Fax and Scan. Put a photo face down on the glass of the scanner, then click <b>New Scan</b>.</p>"}</div></div></div><div class="fs-status">${c.s.busy ? "Scanning…" : "Fax"}</div></div>`;
    },
    overlay(c) {
      const s = c.s;
      if (s.dlg === "dev")
        return `<div class="ms-dim"></div><div class="fs-dlg"><div class="ms-fdh"><span>Select Device</span><b class="x" data-t="fs:devcancel">${IC.close}</b></div><div class="fs-dbody"><h4>Choose a scanner</h4><div class="fs-devs"><div class="fs-dev${s.chosen ? " sel" : ""}" data-t="fs:dev">${APPIC.scan}<span>Microsoft Print to PDF<small>Ready</small></span></div></div><div class="fs-info"><span>Manufacturer: <b>Microsoft</b></span><span>Description: <b>WSD Scan Device</b></span><span class="ms-btn">Properties</span></div><div class="ms-fdbtns"><b class="pri" data-t="fs:devok">OK</b><b data-t="fs:devcancel">Cancel</b></div></div></div>`;
      if (s.dlg === "scan") {
        const row = (a, b) =>
          `<div class="fs-f"><label>${a}</label><span class="fs-sel">${b}</span></div>`;
        return `<div class="ms-dim"></div><div class="fs-dlg wide"><div class="ms-fdh"><span>New Scan</span><b class="x" data-t="fs:cancel">${IC.close}</b></div><div class="fs-ns"><div class="fs-nsl"><div class="fs-f"><label>Scanner:</label><span>Microsoft Print to PDF</span><span class="ms-btn">Change...</span></div>${row("Profile:", "Photo (Default)")}${row("Source:", "Flatbed")}${row("Color format:", "Color")}${row("File type:", "JPG (JPG File)")}${row("Resolution (DPI):", "300")}<div class="fs-f"><label>Brightness:</label><span class="fs-sl"><i></i></span><span>0</span></div><div class="fs-f"><label>Contrast:</label><span class="fs-sl"><i></i></span><span>0</span></div></div><div class="fs-nsr">${s.prev || s.busy ? `<img src="${c.pic("bus")}" alt="">` : ""}${s.busy ? '<i class="fs-beam"></i>' : ""}</div></div><div class="ms-fdbtns"><b data-t="fs:preview">Preview</b><b class="pri" data-t="fs:scan">Scan</b><b data-t="fs:cancel">Cancel</b></div></div>`;
      }
      return "";
    },
    act(c, kind, t, info, b) {
      if (b[0] !== "fs") return false;
      const s = c.s;
      if (b[1] === "newscan") {
        s.dlg = "dev";
        s.chosen = false;
      } else if (b[1] === "dev") {
        s.chosen = true;
        if (kind === "dbl") s.dlg = "scan";
      } else if (b[1] === "devok") {
        s.dlg = "scan";
        s.prev = false;
      } else if (b[1] === "devcancel" || b[1] === "cancel") s.dlg = null;
      else if (b[1] === "preview") s.prev = true;
      else if (b[1] === "scan") {
        if (s.busy) return;
        s.busy = true;
        c.later(() => {
          s.busy = false;
          s.dlg = null;
          const f = c.addFile("Documents", {
            name: "Image.jpg",
            kind: "pic",
            pic: "bus",
            kb: 1240,
          });
          s.done.push(f.name);
          c.toast("The photo is scanned. It is saved on your computer.");
          c.render();
        }, 1600);
      }
    },
  });

  /* ================= Sound Recorder ================= */
  M.app("recorder", {
    name: "Sound Recorder",
    search: ["sound recorder", "recorder", "voice"],
    ic: APPIC.recorder,
    button: (b) => BTN[b],
    targets: [
      /^sr:(rec|stop|play)$/,
      /^sr:item:.+$/,
      /^srm:(share|rename|folder|delete)$/,
    ],
    owns: (p) => p === "srm",
    init: (start) => ({
      rec: 0,
      sel: (start.sr && start.sr.sel) || null,
      playing: 0,
    }),
    onOpen(c) {
      const list = c.files("Recordings");
      if (!c.s.sel && list.length) c.s.sel = list[list.length - 1].name;
    },
    onClose(c) {
      c.s.rec = 0;
    },
    view(c) {
      const s = c.s;
      const list = c.files("Recordings");
      const f = list.find((x) => x.name === s.sel);
      const marks = [0, 1.92, 3.84, 5.76, 7.68, 9.6, 11.52, 13.44];
      const total = s.rec
        ? ""
        : f
          ? ` / ${clock(f.secs || 13).slice(0, 8)}`
          : "";
      return `<div class="sr"><div class="sr-side"><div class="sr-imp">${IC.plus} Import file</div>${list
        .map(
          (x) =>
            `<div class="sr-item${x.name === s.sel ? " on" : ""}" data-t="sr:item:${esc(x.name)}"><b>${esc(x.name.replace(/\.\w+$/, ""))}</b><small>${ago}</small><small class="r">0:${String(x.secs || 13).padStart(2, "0")}</small></div>`,
        )
        .join(
          "",
        )}</div><div class="sr-main"><h3>${s.rec ? "Recording…" : f ? esc(f.name.replace(/\.\w+$/, "")) : "Sound Recorder"}</h3><div class="sr-ruler">${marks.map((m) => `<span>${clock(m).slice(3, 8)}</span>`).join("")}</div><div class="sr-wave${s.rec ? " live" : ""}${s.playing ? " play" : ""}">${s.rec || f ? Array.from({ length: 60 }, (_, i) => `<i style="height:${s.rec ? 8 : 6 + Math.round(30 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)))}px"></i>`).join("") : '<p class="sr-tip">Click the red button and speak into your microphone.</p>'}<span class="sr-head"></span></div><div class="sr-bar"><span class="sr-mic">🎤 Headset Microphone ▾</span>${s.rec ? `<b class="sr-recb stop" data-t="sr:stop" title="Stop recording (Escape)">${IC.stop}</b>` : `<b class="sr-recb" data-t="sr:rec" title="Start recording">●</b>`}<span class="sr-time">${s.rec ? clock((Date.now() - s.rec) / 1000) : "00:00:00.00"}${total}</span><b class="sr-play" data-t="sr:play">${s.playing ? IC.pause : IC.play}</b><span>1x ▾</span><span>⚑ Mark</span></div></div></div>`;
    },
    // the clock runs while recording (one timer, whatever is drawn again)
    after(c, scr) {
      if (!c.s.rec || c.s.ticking) return;
      c.s.ticking = true;
      const tick = () => {
        const el = scr.querySelector(".sr-time");
        if (!c.s.rec || !el) {
          c.s.ticking = false;
          return;
        }
        el.textContent = clock((Date.now() - c.s.rec) / 1000);
        c.later(tick, 120);
      };
      c.later(tick, 120);
    },
    act(c, kind, t, info, b) {
      const s = c.s;
      const list = c.files("Recordings");
      if (b[0] === "sr") {
        if (b[1] === "rec") {
          s.rec = Date.now();
          s.sel = null;
        } else if (b[1] === "stop") {
          if (!s.rec) return;
          const secs = Math.max(4, Math.round((Date.now() - s.rec) / 1000));
          s.rec = 0;
          const f = c.addFile("Recordings", {
            ...c.recording(),
            secs: Math.min(secs, 13),
          });
          s.sel = f.name;
          c.toast("Your recording is saved.");
        } else if (b[1] === "item") {
          s.sel = b.slice(2).join(":");
          if (kind === "right")
            c.menuAt(
              t,
              [
                { t: "srm:share", label: "Share", key: "" },
                { t: "srm:rename", label: "Rename", key: "F2" },
                { t: "srm:folder", label: "Show in folder" },
                "-",
                { t: "srm:delete", label: "Delete", key: "Delete" },
              ],
              { at: info.at },
            );
        } else if (b[1] === "play") {
          const f = list.find((x) => x.name === s.sel);
          if (!f) return c.toast("Record something first.");
          s.playing = 1;
          c.later(() => {
            s.playing = 0;
            c.render();
          }, c.play(f));
        }
        return;
      }
      if (b[0] === "srm") {
        const f = list.find((x) => x.name === s.sel);
        if (!f) return;
        if (b[1] === "folder") c.showFolder("Recordings", f.name);
        if (b[1] === "share")
          c.toast("Share: send your recording to your friends and family.");
        if (b[1] === "rename") c.toast("Type a new name for the recording.");
        if (b[1] === "delete") {
          list.splice(list.indexOf(f), 1);
          s.sel = null;
          c.toast("The recording is deleted.");
        }
        return;
      }
      return false;
    },
  });

  /* ================= Media Player ================= */
  M.app("player", {
    name: "Media Player",
    search: ["media player", "player", "music"],
    ic: APPIC.player,
    theme: "dark",
    targets: [/^mp:(play|prev|next|repeat|vol)$/],
    init: () => ({
      file: null,
      folder: null,
      playing: 0,
      rep: false,
      mute: false,
    }),
    onOpen(c, o) {
      if (o.file) {
        c.s.file = o.file;
        c.s.folder = o.folder;
        start(c);
      }
    },
    onClose(c) {
      c.s.playing = 0;
    },
    view(c) {
      const s = c.s,
        f = s.file;
      const vid = f && f.frames;
      return `<div class="mp"><div class="mp-main">${f ? (vid ? `<div class="mp-vid${s.playing ? " on" : ""}">${f.frames.map((k, i) => `<img src="${c.pic(k)}" style="animation-delay:${i * 2}s" alt="">`).join("")}</div>` : `<div class="mp-art">♫</div><div class="mp-name"><b>${esc(f.name.replace(/\.\w+$/, ""))}</b><small>Unknown artist</small></div>`) : `<div class="mp-empty">Open a sound file from File Explorer to listen to it.</div>`}</div><div class="mp-seek"><span>0:00</span><i><b style="${s.playing ? `transition:width ${s.dur}ms linear;width:100%` : "width:0"}"></b></i><span>0:${String((f && f.secs) || 0).padStart(2, "0")}</span></div><div class="mp-bar"><span class="mp-t">${f ? esc(f.name.replace(/\.\w+$/, "")) : ""}</span><span class="mp-c"><b>⤨</b><b data-t="mp:prev" title="Previous">⏮</b><b class="big" data-t="mp:play" title="Play / Pause">${s.playing ? IC.pause : IC.play}</b><b data-t="mp:next" title="Next">⏭</b><b data-t="mp:repeat" class="${s.rep ? "on" : ""}" title="Repeat">🔁</b></span><span class="mp-r"><b data-t="mp:vol" title="Volume">${s.mute ? "🔇" : "🔊"}</b><b>⛶</b><b>⋯</b></span></div></div>`;
    },
    title: (c) => "Media Player",
    act(c, kind, t, info, b) {
      if (b[0] !== "mp") return false;
      const s = c.s;
      if (b[1] === "play") {
        if (!s.file) return c.toast("Open a sound file first.");
        if (s.playing) {
          s.playing = 0;
          c.hush();
        } else start(c);
      } else if (b[1] === "repeat") {
        s.rep = !s.rep;
        c.toast(
          s.rep ? "Repeat is on: the clip plays again." : "Repeat is off.",
        );
      } else if (b[1] === "vol") {
        s.mute = !s.mute;
        c.toast(s.mute ? "The sound is off." : "The sound is on.");
      } else if (b[1] === "prev" || b[1] === "next") {
        const list = s.folder
          ? c.files(s.folder).filter((x) => c.kindOf(x) === c.kindOf(s.file))
          : [];
        const i = list.indexOf(s.file);
        if (list.length > 1) {
          s.file =
            list[(i + (b[1] === "next" ? 1 : list.length - 1)) % list.length];
          start(c);
        } else c.toast("This is the only clip.");
      }
    },
  });
  function start(c) {
    const s = c.s;
    const ms = s.mute
      ? (s.file.secs || 5) * 400
      : c.play(s.file, { semi: s.file.semi, speed: s.file.speed });
    s.dur = s.file.frames ? (s.file.secs || 6) * 1000 : ms;
    const mine = (s.playing = Date.now());
    c.later(() => {
      if (s.playing !== mine) return;
      s.playing = 0;
      if (s.rep) start(c);
      c.render();
    }, s.dur);
  }

  /* ================= Audacity ================= */
  const MENUS = {
    File: [
      { t: "au:f:new", label: "New", key: "Ctrl+N", off: true },
      { t: "au:f:open", label: "Open...", key: "Ctrl+O" },
      { label: "Recent Files", sub: true, off: true },
      { label: "Open From Cloud...", off: true },
      "-",
      { label: "Save Project", sub: true, off: true },
      { label: "Save To Cloud...", off: true },
      "-",
      { t: "au:f:export", label: "Export Audio...", key: "Ctrl+Shift+E" },
      "-",
      { label: "Close", key: "Ctrl+W", off: true },
    ],
    Effect: [
      { label: "Plugin Manager", off: true },
      { label: "Add Realtime Effects", key: "E", off: true },
      { label: "Get more effects...", off: true },
      { label: "Get AI effects...", off: true },
      "-",
      { label: "Repeat Last Effect", key: "Ctrl+R", off: true },
      "-",
      { label: "Volume and Compression", sub: true, off: true },
      { label: "Fading", sub: true, off: true },
      { t: "au:e:pt", label: "Pitch and Tempo", sub: true },
      { label: "EQ and Filters", sub: true, off: true },
      { label: "Noise Removal and Repair", sub: true, off: true },
      { label: "Delay and Reverb", sub: true, off: true },
      { label: "Distortion and Modulation", sub: true, off: true },
      { label: "Special", sub: true, off: true },
      { label: "Spectral Tools", sub: true, off: true },
      { label: "Legacy", sub: true, off: true },
    ],
    PT: [
      { t: "au:e:pitch", label: "Change Pitch..." },
      { t: "au:e:speed", label: "Change Speed and Pitch..." },
      { label: "Change Tempo...", off: true },
      { label: "Paulstretch...", off: true },
      { label: "Sliding Stretch...", off: true },
    ],
  };
  const BAR = [
    "File",
    "Edit",
    "Select",
    "View",
    "Transport",
    "Tracks",
    "Generate",
    "Effect",
    "Analyze",
    "Tools",
    "Help",
  ];
  const menuBox = (items, x, y, w) =>
    `<div class="ms-menu au-menu" style="left:${x}px;top:${y}px;width:${w}px">${items
      .map((it) =>
        it === "-"
          ? "<hr>"
          : `<div class="ms-mi${it.off ? " off" : ""}"${it.off ? "" : ` data-t="${it.t}"`}><span class="ms-mt">${esc(it.label)}</span>${it.key ? `<small>${esc(it.key)}</small>` : ""}${it.sub ? "<small>›</small>" : ""}</div>`,
      )
      .join("")}</div>`;
  // the sound wave: the same shape for the same file; a part with an effect is drawn tighter (higher) or looser
  function waveSVG(s) {
    const n = 220,
      W = 760,
      H = 64;
    const seed = [...(s.file.name || "")].reduce(
      (a, ch) => a + ch.charCodeAt(0),
      0,
    );
    const words = [0.08, 0.26, 0.42, 0.6, 0.78];
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = i / n;
      const fx = s.fx.filter((e) => x >= e.a && x <= e.b).pop();
      const f = fx ? Math.pow(2, (fx.semi || 0) / 12) * (fx.speed || 1) : 1;
      const env = words.reduce(
        (m, w, j) =>
          Math.max(
            m,
            Math.exp(-Math.pow((x - w) / (0.045 + ((seed + j) % 3) * 0.01), 2)),
          ),
        0,
      );
      const a = (env * 0.9 + 0.04) * Math.abs(Math.sin(i * 0.9 * f + seed));
      const y = Math.max(1, a * H * 0.48);
      d += `M${((i + 0.5) * W) / n} ${H / 2 - y}V${H / 2 + y}`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" stroke="#3a50c8" stroke-width="2.4"/><path d="M0 ${H / 2}H${W}" stroke="#3a50c8" stroke-width="1"/></svg>`;
  }
  M.app("audacity", {
    name: "Audacity",
    search: ["audacity", "sound editor"],
    ic: APPIC.audacity,
    pinned: true,
    button: (b) => BTN[b],
    targets: [
      /^au:m:(File|Edit|Select|View|Transport|Tracks|Generate|Effect|Analyze|Tools|Help)$/,
      /^au:f:(new|open|export)$/,
      /^au:e:(pt|pitch|speed)$/,
      /^au:(close|play|pause|stop|wave|knob|track|preview|apply|cancel)$/,
      /^au:x:(cloud|pc|name|fmt|export|cancel)$/,
      /^au:fmt:(MP3|WAV|OGG|FLAC)$/,
    ],
    init(start, c) {
      const o = start.au || {};
      const s = {
        file: null,
        sel: o.sel || null,
        fx: [],
        menu: null,
        dlg: o.dlg || null,
        v: 0.5,
        playing: 0,
        x: { name: "", fmt: "MP3" },
      };
      s.pending = o.file || null;
      return s;
    },
    ready(start, c) {
      const s = c.s;
      if (s.pending) {
        const all = ["Recordings", "Music", "Documents"].flatMap((fo) =>
          c.files(fo),
        );
        s.file =
          all.find((f) => f.name === s.pending) ||
          (s.pending === "Recording.m4a" ? c.recording() : null);
        s.pending = null;
        if (s.dlg === "export") openExport(c);
      }
    },
    title: (c) => (c.s.file ? c.s.file.name.replace(/\.\w+$/, "") : "Audacity"),
    view(c) {
      const s = c.s;
      const tb = (t, i, cls) =>
        `<b class="au-b${cls ? " " + cls : ""}"${t ? ` data-t="${t}"` : ""}>${i}</b>`;
      const sel = s.sel
        ? `<i class="au-sel" style="left:${s.sel[0] * 100}%;width:${(s.sel[1] - s.sel[0]) * 100}%"></i>`
        : "";
      const play = s.playing
        ? `<i class="au-ph" style="--from:${(s.playFrom || 0) * 100}%;--to:${(s.playTo || 1) * 100}%;animation-duration:${s.playMs}ms"></i>`
        : "";
      return `<div class="au"><div class="au-menubar">${BAR.map((m) => `<span class="au-mb${s.menu === m || (m === "Effect" && s.menu === "PT") ? " on" : ""}" data-t="au:m:${m}">${m}</span>`).join("")}</div><div class="au-tools">${tb("au:pause", IC.pause)}${tb("au:play", IC.play, "play")}${tb("au:stop", IC.stop)}${tb("", "⏮")}${tb("", "⏭")}${tb("", "●", "rec")}${tb("", "🔁")}<span class="au-sep"></span><span class="au-tool">I</span><span class="au-tool">✎</span><span class="au-tool">✳</span><span class="au-sep"></span><span class="au-lab">🔊 Audio Setup</span><span class="au-lab">⇪ Share Audio</span><span class="au-meter">-54 -48 -42 -36 -30 -24 -18 -12 -6 0</span></div><div class="au-ruler">${["0.0", "0.5", "1.0", "1.5", "2.0", "2.5", "3.0", "3.5", "4.0"].map((x) => `<span>${x}</span>`).join("")}</div><div class="au-tracks">${
        s.file
          ? `<div class="au-track"><div class="au-th"><b>✕ ${esc(s.file.name.replace(/\.\w+$/, ""))}</b><span class="au-ms"><i>Mute</i><i>Solo</i></span><span class="au-fxb">Effects</span><span class="au-pan">L ━━●━━ R</span></div><div class="au-wave" data-t="au:wave" data-drag>${sel}<div class="au-ch">${waveSVG(s)}</div><div class="au-ch">${waveSVG(s)}</div>${play}</div></div>`
          : `<div class="au-drop">Click <b>File</b> › <b>Open</b> to open a sound file.</div>`
      }</div><div class="au-foot"><span>Tempo <b>120</b></span><span>Time Signature <b>4 / 4</b></span><span class="au-clock">00 h 00 m 0${s.sel ? Math.round(s.sel[0] * 4) : 0} s</span><span>Selection <b>${s.sel ? (s.sel[0] * 4.15).toFixed(3) : "0.000"} s – ${s.sel ? (s.sel[1] * 4.15).toFixed(3) : "0.000"} s</b></span></div><div class="au-status">${s.playing ? "Playing." : "Stopped."}</div></div>`;
    },
    overlay(c) {
      const s = c.s;
      let h = "";
      if (s.menu) {
        const i = BAR.indexOf(s.menu === "PT" ? "Effect" : s.menu);
        const x = 4 + i * 66;
        h += `<div class="au-catch" data-t="au:close"></div>`;
        if (MENUS[s.menu === "PT" ? "Effect" : s.menu])
          h += menuBox(MENUS[s.menu === "PT" ? "Effect" : s.menu], x, 52, 250);
        else
          h += menuBox(
            [{ label: "(Nothing to do here in Mini Media)", off: true }],
            x,
            52,
            250,
          );
        if (s.menu === "PT")
          h += menuBox(MENUS.PT, x + 252, 52 + 4 + 7 * 28 + 14, 220);
      }
      if (s.dlg === "pitch" || s.dlg === "speed") {
        const knob = `<div class="au-slider" data-t="au:track"><i class="au-knob" data-t="au:knob" data-drag style="left:${s.v * 100}%"></i></div>`;
        const semi = Math.round((s.v - 0.5) * 24);
        const mult = Math.pow(2, (s.v - 0.5) * 2);
        const body =
          s.dlg === "pitch"
            ? `<p>Estimated Start Pitch: D#/Eb7 (2450.000 Hz)</p><fieldset><legend>Pitch</legend><span>from <b>D#/Eb</b> 7</span><span>to <b>${["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"][(((3 + semi) % 12) + 12) % 12]}</b> ${7 + Math.floor((3 + semi) / 12)}</span><span>Semitones (half-steps): <b class="au-val">${semi.toFixed(2)}</b></span></fieldset><fieldset><legend>Frequency</legend><span>from <b>2450.00</b> to <b>${(2450 * Math.pow(2, semi / 12)).toFixed(2)}</b> Hz</span><span>Percent Change: <b>${((Math.pow(2, semi / 12) - 1) * 100).toFixed(3)}</b></span></fieldset>${knob}`
            : `<div class="au-row"><span>Speed Multiplier: <b class="au-val">${mult.toFixed(3)}</b></span><span>Percent Change: <b>${((mult - 1) * 100).toFixed(3)}</b></span></div>${knob}<div class="au-row"><span>Standard Vinyl rpm: from <b>33⅓</b> to <b>33⅓</b></span></div><fieldset><legend>Selection Length</legend><span>Current Length: <b>00h00m04.149s</b></span><span>New Length: <b>00h00m${(4.149 / mult).toFixed(3).padStart(6, "0")}s</b></span></fieldset>`;
        h += `<div class="ms-dim"></div><div class="au-dlg"><div class="ms-fdh"><span>${s.dlg === "pitch" ? "Change Pitch" : "Change Speed and Pitch"}</span><b class="x" data-t="au:cancel">${IC.close}</b></div><div class="au-dbody"><span class="ms-btn">Presets &amp; settings</span>${body}</div><div class="ms-fdbtns"><b data-t="au:preview">Preview</b><b data-t="au:cancel">Cancel</b><b class="pri" data-t="au:apply">Apply</b></div></div>`;
      }
      if (s.dlg === "export1")
        h += `<div class="ms-dim"></div><div class="au-dlg x1"><div class="ms-fdh"><span>Audacity</span><b class="x" data-t="au:x:cancel">${IC.close}</b></div><h3>How would you like to export?</h3><div class="au-cards"><div class="au-card"><div class="au-cimg">☁️</div><b>Share to audio.com</b><small>Uploads an uncompressed audio file and generates a shareable link.</small><span class="ms-btn" data-t="au:x:cloud">Share to audio.com</span></div><div class="au-card"><div class="au-cimg">💻</div><b>On your computer</b><small>Export MP3s, WAVs, FLACs and other formats to your computer.</small><span class="ms-btn pri" data-t="au:x:pc">Export to computer</span></div></div></div>`;
      if (s.dlg === "export2") {
        const r = (a, b) => `<div class="au-xr"><label>${a}</label>${b}</div>`;
        h += `<div class="ms-dim"></div><div class="au-dlg x2"><div class="ms-fdh"><span>Export Audio</span><b class="x" data-t="au:x:cancel">${IC.close}</b></div><div class="au-dbody">${r("File Name:", `<input data-t="au:x:name" value="${esc(s.x.name)}" autocomplete="off" spellcheck="false">`)}${r("Folder:", `<span class="au-box">C:\\Users\\Alex\\Documents</span><span class="ms-btn">Browse...</span>`)}${r("Format:", `<span class="au-box sel" data-t="au:x:fmt">${s.x.fmt} Files ▾</span>`)}<fieldset><legend>Audio options</legend>${r("Channels:", "<span>○ Mono  ◉ Stereo  ○ Custom mapping</span>")}${r("Sample Rate:", '<span class="au-box">44100 Hz ▾</span>')}${r("Quality:", '<span class="au-box">Standard, 170-210 kbps ▾</span>')}</fieldset>${r("Export Range:", "<span>◉ Entire Project   ○ Current Selection</span>")}</div><div class="ms-fdbtns"><b data-t="au:x:cancel">Cancel</b><b class="pri" data-t="au:x:export">Export</b></div></div>`;
        if (s.fmtOpen)
          h +=
            `<div class="au-catch" data-t="au:close"></div>` +
            menuBox(
              ["MP3", "WAV", "OGG", "FLAC"].map((f) => ({
                t: "au:fmt:" + f,
                label: f + " Files",
              })),
              395,
              190,
              180,
            );
      }
      return h;
    },
    input(c, t, v) {
      if (t === "au:x:name") c.s.x.name = v;
    },
    dragPlan(c, s) {
      if (s.t === "au:wave") return { from: [0.28, 0.5], to: [0.62, 0.5] };
      if (s.t === "au:knob")
        return {
          from: [0.5, 0.5],
          to: [c.s.dlg === "speed" ? 0.72 : 0.78, 0.5],
        };
      return null;
    },
    act(c, kind, t, info, b) {
      const s = c.s;
      if (kind === "key") {
        if (b[1] === "Space") playIt(c);
        return;
      }
      if (b[0] !== "au") return false;
      const k = b[1];
      if (k === "m") {
        s.menu = s.menu === b[2] ? null : b[2];
        return;
      }
      if (k === "close") {
        s.menu = null;
        s.fmtOpen = false;
        return;
      }
      if (k === "e" && b[2] === "pt") {
        s.menu = "PT";
        return;
      }
      s.menu = null;
      if (k === "f" && b[2] === "open") {
        const fo = c.files("Recordings").length ? "Recordings" : "Music";
        c.dialog({
          title: "Select one or more audio files",
          folder: fo,
          kinds: ["sound"],
          ok: "Open",
          type: "Audio files",
          onOk: (f) => {
            s.file = f;
            s.fx = [];
            s.sel = null;
          },
        });
        return;
      }
      if (k === "f" && b[2] === "export") {
        if (!s.file) return c.toast("Open a sound file first.");
        s.dlg = "export1";
        return;
      }
      if (k === "e" && (b[2] === "pitch" || b[2] === "speed")) {
        if (!s.file) return c.toast("Open a sound file first.");
        if (!s.sel) s.sel = [0, 1];
        s.dlg = b[2];
        s.v = 0.5;
        return;
      }
      if (k === "wave") {
        if (kind === "drag") {
          const a = (info.from || { px: 0.3 }).px,
            z = (info.at || { px: 0.6 }).px;
          s.sel = [Math.min(a, z), Math.max(a, z)];
          if (s.sel[1] - s.sel[0] < 0.03) s.sel = null;
        } else if (kind === "click") s.sel = null;
        return;
      }
      if (k === "play") return playIt(c);
      if (k === "pause" || k === "stop") {
        s.playing = 0;
        c.hush();
        return;
      }
      if (k === "track" || k === "knob") {
        if (kind === "drag" || kind === "click") {
          const p =
            kind === "click" && k === "track"
              ? info.at
              : info.to === "au:track"
                ? info.at
                : null;
          if (p) s.v = Math.max(0, Math.min(1, p.px));
        }
        return;
      }
      if (k === "preview") {
        const o =
          s.dlg === "pitch"
            ? { semi: Math.round((s.v - 0.5) * 24) }
            : { speed: Math.pow(2, (s.v - 0.5) * 2) };
        playIt(c, o);
        return;
      }
      if (k === "apply") {
        const e = { a: s.sel[0], b: s.sel[1] };
        if (s.dlg === "pitch") e.semi = Math.round((s.v - 0.5) * 24);
        else e.speed = Math.pow(2, (s.v - 0.5) * 2);
        s.fx.push(e);
        c.toast(
          s.dlg === "pitch"
            ? "The pitch is changed. Listen to it!"
            : "The speed is changed. Listen to it!",
        );
        s.dlg = null;
        return;
      }
      if (k === "cancel") {
        s.dlg = null;
        return;
      }
      if (k === "x") {
        if (b[2] === "cloud")
          return c.toast(
            "audio.com needs the Internet. Let's export to the computer.",
          );
        if (b[2] === "pc") return openExport(c);
        if (b[2] === "fmt") {
          s.fmtOpen = !s.fmtOpen;
          return;
        }
        if (b[2] === "cancel") {
          s.dlg = null;
          return;
        }
        if (b[2] === "export") {
          let name = String(s.x.name || "").trim() || "mix";
          name = name.replace(/\.\w+$/, "") + "." + s.x.fmt.toLowerCase();
          const last = s.fx[s.fx.length - 1] || {};
          const f = c.addFile("Documents", {
            ...s.file,
            name,
            kind: "sound",
            semi: last.semi,
            speed: last.speed,
            kb: 380,
          });
          s.dlg = null;
          c.toast(`${f.name} is saved in Documents.`);
          return;
        }
      }
      if (k === "fmt") {
        s.x.fmt = b[2];
        s.fmtOpen = false;
        return;
      }
    },
  });
  function openExport(c) {
    const s = c.s;
    s.x = {
      name: s.file ? s.file.name.replace(/\.\w+$/, "") : "mix",
      fmt: "MP3",
    };
    s.dlg = "export2";
  }
  function playIt(c, o) {
    const s = c.s;
    if (!s.file) return c.toast("Open a sound file first.");
    const part = s.sel || [0, 1];
    const fx =
      o || s.fx.filter((e) => e.b > part[0] && e.a < part[1]).pop() || {};
    const ms = c.play(s.file, { part: s.sel, semi: fx.semi, speed: fx.speed });
    s.playing = Date.now();
    s.playFrom = part[0];
    s.playTo = part[1];
    s.playMs = ms;
    const mine = s.playing;
    c.later(() => {
      if (s.playing !== mine) return;
      s.playing = 0;
      c.render();
    }, ms);
  }
})();
