// Mini Media: a pretend Windows 11 computer with the media programs of the Grade 4 book Unit 4 « Working with media »,
// for the Computer lessons, made the same way as Mini Outlook (shared/netsim.js) so the lesson engine (shared/computer-lesson.js) can use it.
// This file is the computer itself; each program is its own file that adds itself with MediaSim.app(id, def), loaded after this one:
//   mediasim-sound.js (Windows Fax and Scan, Sound Recorder, Media Player, Audacity), mediasim-photos.js (Photos),
//   mediasim-clip.js (Clipchamp), mediasim-ppt.js (PowerPoint), and for Unit 5 « Working with numbers » mediasim-excel.js (Excel).
//   A page loads only the programs its lesson needs.
// MediaSim.create(box, {start}) draws it inside box. Everything the child can press has data-t="<target>":
//   taskbar "task:start" "task:search" "task:explorer" "task:<app>"; Start menu "start:<app>"; search box "s:q" (input, then
//   Enter) and its best match "s:best"; a window's "w:close"; the AutoPlay box of a USB device "ap:import" "ap:onedrive" "ap:sync"
//   "ap:open" "ap:none"; File Explorer "fx:nav:<folder>" (Desktop Downloads Documents Pictures Music Videos USB), a folder in the
//   list "fx:folder:<folder>", a file "fx:file:<name>" (right-click → "fxm:open" "fxm:cut" "fxm:copy" "fxm:delete"), the empty
//   part "fx:area" (right-click → "fxm:paste"), the command bar "fx:cut" "fx:copy" "fx:paste" "fx:delete";
//   the Open / Save / Insert window "fd:nav:<folder>" "fd:file:<name>" "fd:name" (input) "fd:ok" "fd:cancel"; a menu item "<menu>:<x>".
// Steps: {act: "click"|"dbl"|"right"|"drag"|"type"|"key"|"look", t, say}; a click can have at: [x, y] (where in the element
//   Show me clicks, 0–1, e.g. a place on a timeline; the program gets it as info.at.px / py); drag: {act: "drag", t, to} (to = the target it is
//   dropped on; t === to drags across it, e.g. over a sound wave); type: {act: "type", t: "s:q", text}; key: {act: "key",
//   t: "key:Enter", key: "Enter"} (keys: Enter, Escape, Space, F5; a program that lists keys: [...] also gets Up Down Left Right
//   Tab F2 Delete CtrlEnter, also from an input of it marked data-keys).
// A start: {app: "<app>" (in front), open: "Pictures/Park.jpg" (opens the file in its program), usb: true (the AutoPlay box),
//   explorer: "<folder>", files: {Pictures: [{name, kind, pic, kb}]} (more files), recording: true (Recording.m4a is there),
//   movie: true (My movie.mp4 is in Videos), search: "text"} plus the keys of each program (see its file).
(function () {
  "use strict";
  const SW = 960,
    SH = 540,
    TB = 46;
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // how Show me writes a key it presses
  const KEYLAB = {
    Enter: "Enter ↩",
    CtrlEnter: "Ctrl + Enter ↩",
    Up: "↑",
    Down: "↓",
    Left: "←",
    Right: "→",
  };
  // the book's London photos are next to this file, in shared/media/
  const HERE =
    typeof document !== "undefined" && document.currentScript
      ? document.currentScript.src.replace(/[^/]*$/, "")
      : "";
  const pic = (k) => `${HERE}media/${k}.jpg`;
  // width / height of each photo (shared/media/), to draw crops and turns
  const ASPECT = {
    bigben: 0.659,
    booths: 1.347,
    bus: 0.681,
    cliffs: 0.904,
    park: 0.88,
    thames: 1.62,
  };

  /* ---------- icons (drawn, not real logos) ---------- */
  const sv = (body, vb = "0 0 24 24") =>
    `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const L =
    'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const IC = {
    start: sv(
      '<rect x="3" y="3" width="8" height="8" rx="1" fill="#1a86d9"/><rect x="13" y="3" width="8" height="8" rx="1" fill="#1a86d9"/><rect x="3" y="13" width="8" height="8" rx="1" fill="#1a86d9"/><rect x="13" y="13" width="8" height="8" rx="1" fill="#1a86d9"/>',
    ),
    search: sv(
      `<circle cx="10.5" cy="10.5" r="6" ${L}/><path d="M15 15l5 5" ${L}/>`,
    ),
    explorer: sv(
      '<path d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#e8a91c"/><path d="M2 9h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#ffcf4a"/>',
    ),
    folder: sv(
      '<path d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#e8a91c"/><path d="M2 9h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#ffcf4a"/>',
    ),
    usb: sv(
      '<rect x="7" y="2" width="10" height="7" rx="1" fill="#9aa6b5"/><rect x="5" y="8" width="14" height="14" rx="3" fill="#41536b"/><path d="M12 12v6M9.5 14.5l2.5-2.5 2.5 2.5" stroke="#fff" stroke-width="1.6" fill="none"/>',
    ),
    pc: sv(
      '<rect x="2" y="4" width="20" height="13" rx="2" fill="#2f7de1"/><path d="M9 21h6M12 17v4" stroke="#6b7280" stroke-width="2"/>',
    ),
    close: sv(
      '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6"/>',
    ),
    min: sv('<path d="M5 12h14" stroke="currentColor" stroke-width="1.6"/>'),
    max: sv(
      '<rect x="5" y="5" width="14" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    ),
    cut: sv(
      `<circle cx="6" cy="18" r="3" ${L}/><circle cx="18" cy="18" r="3" ${L}/><path d="M8 16L18 3M16 16L6 3" ${L}/>`,
    ),
    copy: sv(
      `<rect x="8" y="8" width="12" height="13" rx="2" ${L}/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2" ${L}/>`,
    ),
    paste: sv(
      `<rect x="5" y="4" width="14" height="17" rx="2" ${L}/><path d="M9 4V2h6v2M9 10h6M9 14h6" ${L}/>`,
    ),
    trash: sv(`<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15" ${L}/>`),
    open: sv(`<path d="M3 7h7l2 2h9v10H3z" ${L}/>`),
    back: sv(`<path d="M15 5l-7 7 7 7" ${L}/>`),
    fwd: sv(`<path d="M9 5l7 7-7 7" ${L}/>`),
    up: sv(`<path d="M12 19V5M5 12l7-7 7 7" ${L}/>`),
    photos: sv(
      '<rect x="2" y="4" width="20" height="16" rx="3" fill="#1f7fd8"/><circle cx="16.5" cy="8.5" r="2" fill="#ffd23f"/><path d="M2 17l6-6 5 5 3-3 6 6v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#7fd1ff"/>',
    ),
    play: sv('<path d="M8 5v14l11-7z" fill="currentColor"/>'),
    pause: sv('<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>'),
    stop: sv(
      '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
    ),
    speaker: sv(
      '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    ),
    plus: sv(
      '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    ),
    chev: sv(
      '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    ),
    more: sv(
      '<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>',
    ),
  };
  // file icons, by kind
  const page = (inner) =>
    sv(
      `<path d="M5 2h10l5 5v15H5z" fill="#fff" stroke="#8a94a6" stroke-width="1.3"/><path d="M15 2v5h5" fill="#e9edf3" stroke="#8a94a6" stroke-width="1.3"/>${inner}`,
    );
  const FILEIC = {
    pic: page(
      '<rect x="7.5" y="10" width="10" height="8" rx="1" fill="#7cc7f2"/><path d="M7.5 18l3.5-4 3 3 1.5-1.5 2 2.5z" fill="#3e9f4f"/><circle cx="15" cy="12.2" r="1.2" fill="#ffd23f"/>',
    ),
    sound: page(
      '<path d="M11 18v-6l6-1.5v6" fill="none" stroke="#e0703a" stroke-width="1.6"/><circle cx="9.6" cy="18" r="1.7" fill="#e0703a"/><circle cx="15.6" cy="16.5" r="1.7" fill="#e0703a"/>',
    ),
    video: page(
      '<rect x="7.5" y="10" width="10" height="8" rx="1" fill="#6b5aa6"/><path d="M11 12v4l3.4-2z" fill="#fff"/>',
    ),
    doc: page(
      '<path d="M8 11h9M8 14h9M8 17h6" stroke="#2b62c9" stroke-width="1.4"/>',
    ),
    sheet: page(
      '<rect x="7" y="10" width="11" height="8" fill="#fff" stroke="#107c41" stroke-width="1.2"/><path d="M7 12.7h11M7 15.3h11M10.7 10v8M14.3 10v8" stroke="#107c41" stroke-width="1"/>',
    ),
    pres: page(
      '<rect x="7.5" y="10" width="10" height="7" rx="1" fill="#d2622a"/><path d="M10 15h5" stroke="#fff" stroke-width="1.3"/>',
    ),
    zip: page(
      '<path d="M12 9v9" stroke="#8a6d1f" stroke-width="2" stroke-dasharray="1.5 1.2"/>',
    ),
    txt: page('<path d="M8 11h9M8 14h9" stroke="#8a94a6" stroke-width="1.4"/>'),
  };
  const KIND = {
    jpg: "pic",
    jpeg: "pic",
    png: "pic",
    gif: "pic",
    webp: "pic",
    mp3: "sound",
    m4a: "sound",
    wav: "sound",
    wma: "sound",
    mp4: "video",
    mov: "video",
    wmv: "video",
    docx: "doc",
    doc: "doc",
    xlsx: "sheet",
    xls: "sheet",
    pptx: "pres",
    ppt: "pres",
    zip: "zip",
    txt: "txt",
  };
  const ext = (f) => (String(f).match(/\.(\w+)$/) || [, ""])[1].toLowerCase();
  const kindOf = (f) =>
    (f && f.kind) || KIND[ext(f && f.name ? f.name : f)] || "txt";

  /* ---------- the files on the computer ---------- */
  const FOLDERS = {
    Desktop: "Desktop",
    Downloads: "Downloads",
    Documents: "Documents",
    Pictures: "Pictures",
    Music: "Music",
    Videos: "Videos",
    Recordings: "Sound Recordings",
    USB: "USB Drive (D:)",
  };
  const NAV = [
    "Desktop",
    "Downloads",
    "Documents",
    "Pictures",
    "Music",
    "Videos",
    "USB",
  ];
  const P = (name, k, kb) => ({ name, kind: "pic", pic: k, kb: kb || 900 });
  const FILES = () => ({
    Desktop: [],
    Downloads: [],
    Documents: [{ name: "My notes.docx", kind: "doc", kb: 14 }],
    Pictures: [
      P("Big Ben.jpg", "bigben", 168),
      P("Bus.jpg", "bus", 1240),
      P("Park.jpg", "park", 762),
      P("Phone Booth.jpg", "booths", 980),
      P("Thames.jpg", "thames", 640),
      // the dusty photo of the book's « erase spots » (Figure 4.2.3): three spots of dust
      {
        ...P("Cliffs.jpg", "cliffs", 520),
        spots: [
          [0.3, 0.22],
          [0.62, 0.35],
          [0.45, 0.6],
        ],
      },
    ],
    Music: [
      {
        name: "traffic.mp3",
        kind: "sound",
        sfx: "traffic",
        kb: 3400,
        secs: 25,
      },
    ],
    Videos: [
      {
        name: "River Thames.mp4",
        kind: "video",
        frames: ["thames", "bigben", "bus"],
        secs: 15,
        kb: 24000,
      },
    ],
    Recordings: [],
    USB: [
      P("Rocks.jpg", "cliffs", 520),
      P("Thames.jpg", "thames", 640),
      P("Big Ben.jpg", "bigben", 168),
      P("Bus.jpg", "bus", 1240),
      P("Park.jpg", "park", 762),
    ],
  });
  // a recording says this (the pretend microphone); Audacity changes its pitch and speed
  const REC_TEXT = "Hello! This is my sound clip. Get well soon!";
  const recording = (name) => ({
    name: name || "Recording.m4a",
    kind: "sound",
    say: REC_TEXT,
    secs: 13,
    kb: 210,
  });
  const MOVIE = () => ({
    name: "My movie.mp4",
    kind: "video",
    frames: ["booths", "bigben", "bus", "park"],
    title: "Phone Booth",
    sfx: "traffic",
    secs: 25,
    kb: 16920,
  });

  /* ---------- sound: the device voice says a recording, a little tune for music ---------- */
  let actx = null;
  function hushSound() {
    try {
      if (window.speechSynthesis) speechSynthesis.cancel();
    } catch (e) {}
  }
  // o: {semi: semitones (pitch), speed: multiplier, part: [a, b] (0–1) of the clip}
  function playSound(f, o) {
    o = o || {};
    const speed = o.speed || 1;
    const semi = o.semi || 0;
    if (f.say && window.speechSynthesis && window.SpeechSynthesisUtterance) {
      let words = f.say.split(" ");
      if (o.part) {
        const a = Math.floor(o.part[0] * words.length),
          b = Math.max(a + 1, Math.ceil(o.part[1] * words.length));
        words = words.slice(a, b);
      }
      const u = new SpeechSynthesisUtterance(words.join(" "));
      u.lang = "en-US";
      u.rate = Math.max(0.3, Math.min(2.5, speed));
      u.pitch = Math.max(0.05, Math.min(2, (1 + semi / 12) * Math.sqrt(speed)));
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      return Math.round((words.length * 420) / speed) + 400;
    }
    if (f.sfx) {
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const t0 = actx.currentTime + 0.05;
        const k = Math.pow(2, semi / 12) * speed;
        // a car horn: two short honks
        [0, 0.5].forEach((d) => {
          const g = actx.createGain();
          g.gain.setValueAtTime(0.0001, t0 + d / speed);
          g.gain.exponentialRampToValueAtTime(0.18, t0 + d / speed + 0.03);
          g.gain.exponentialRampToValueAtTime(
            0.0001,
            t0 + d / speed + 0.35 / speed,
          );
          g.connect(actx.destination);
          [392, 494].forEach((hz) => {
            const os = actx.createOscillator();
            os.type = "square";
            os.frequency.value = hz * k;
            os.connect(g);
            os.start(t0 + d / speed);
            os.stop(t0 + d / speed + 0.4 / speed);
          });
        });
      } catch (e) {}
      return Math.round(1300 / speed);
    }
    return 1200;
  }

  /* ---------- the programs ---------- */
  const APPS = {};
  const ORDER = [];
  // what each kind of file opens with (the first program that is there)
  const OPENS = {
    pic: ["photos"],
    video: ["photos", "player"],
    sound: ["player"],
    sheet: ["excel"],
  };
  const TARGETS = [
    /^task:\w+$/,
    /^start:\w+$/,
    /^s:(q|best)$/,
    /^w:(close|min)$/,
    /^ap:(import|onedrive|sync|open|none)$/,
    /^fx:nav:\w+$/,
    /^fx:folder:\w+$/,
    /^fx:file:.+$/,
    /^fx:(area|cut|copy|paste|delete|back|up)$/,
    /^fxm:(open|cut|copy|paste|delete)$/,
    /^fd:nav:\w+$/,
    /^fd:file:.+$/,
    /^fd:(name|ok|cancel)$/,
    /^key:\w+$/,
  ];
  function app(id, def) {
    APPS[id] = { id, ...def };
    if (!ORDER.includes(id)) ORDER.push(id);
    (def.targets || []).forEach((r) => TARGETS.push(r));
  }

  // icon for the lesson pages: a file ("mp3", "file:jpg"), a program ("app:audacity"), a button ("btn:<app>:<name>")
  function icon(name) {
    const [base, a, b] = String(name).split(":");
    if (base === "btn") {
      const A = APPS[a];
      const h = A && A.button && A.button(b);
      return h ? `<span class="ms-bi">${h}</span>` : "";
    }
    if (base === "app" || APPS[base]) {
      const A = APPS[base === "app" ? a : base];
      return A ? `<span class="ms-ic ms-appic">${A.ic}</span>` : "";
    }
    const f = base === "file" ? a : base;
    if (f === "folder") return `<span class="ms-ic">${IC.folder}</span>`;
    if (f === "usb") return `<span class="ms-ic">${IC.usb}</span>`;
    return `<span class="ms-ic">${FILEIC[KIND[f] || f] || FILEIC.txt}</span>`;
  }
  const fileIcon = (f) =>
    kindOf(f) === "pic" && f.pic
      ? `<span class="ms-thumb"><img src="${pic(f.pic)}" alt="" draggable="false"></span>`
      : kindOf(f) === "video" && f.frames
        ? `<span class="ms-thumb vid"><img src="${pic(f.frames[0])}" alt="" draggable="false"><i>${IC.play}</i></span>`
        : `<span class="ms-fic">${FILEIC[kindOf(f)] || FILEIC.txt}</span>`;
  const size = (kb) =>
    kb >= 1024 * 1024
      ? (kb / 1024 / 1024).toFixed(1) + " GB"
      : kb >= 1024
        ? (kb / 1024).toFixed(1) + " MB"
        : Math.max(1, Math.round(kb)) + " KB";

  /* ---------- File Explorer (part of Windows, so here) ---------- */
  app("explorer", {
    name: "File Explorer",
    search: ["explorer", "files"],
    ic: IC.explorer,
    pinned: true,
    owns: (p) => p === "fx" || p === "fxm",
    title: (c) => c.FOLDERS[c.st.fx.folder],
    view(c) {
      const fx = c.st.fx;
      const list = c.files(fx.folder);
      const subs =
        fx.folder === "Documents" && c.st.files.Recordings.length
          ? ["Recordings"]
          : [];
      const path =
        fx.folder === "Recordings"
          ? "Documents › Sound Recordings"
          : fx.folder === "USB"
            ? "USB Drive (D:) › Pictures"
            : c.FOLDERS[fx.folder];
      return `<div class="ms-fx"><div class="ms-fxbar">${IC.back}${IC.fwd}${IC.up}<span class="ms-crumb">${IC.pc} › ${esc(path)}</span><span class="ms-fdsearch">Search ${esc(c.FOLDERS[fx.folder])}</span></div><div class="ms-fxcmd"><span class="ms-new">${IC.plus} New</span><b data-t="fx:cut" title="Cut">${IC.cut}</b><b data-t="fx:copy" title="Copy">${IC.copy}</b><b data-t="fx:paste" title="Paste" class="${fx.clip ? "" : "dim"}">${IC.paste}</b><b data-t="fx:delete" title="Delete">${IC.trash}</b><span class="ms-sep"></span><span>Sort</span><span>View</span><span class="ms-det">Details</span></div><div class="ms-fxmain"><div class="ms-fdnav">${NAV.map((f) => `<div class="ms-nav${f === fx.folder ? " on" : ""}" data-t="fx:nav:${f}">${f === "USB" ? IC.usb : IC.folder}<span>${esc(c.FOLDERS[f])}</span></div>`).join("")}</div><div class="ms-fxlist" data-t="fx:area">${subs.map((s) => `<div class="ms-fxf" data-t="fx:folder:${s}"><span class="ms-fic">${IC.folder}</span><span>${esc(c.FOLDERS[s])}</span></div>`).join("")}${list.map((f) => `<div class="ms-fxf${fx.sel === f.name ? " sel" : ""}${fx.clip && fx.clip.cut && fx.clip.from === fx.folder && fx.clip.name === f.name ? " cut" : ""}" data-t="fx:file:${esc(f.name)}">${fileIcon(f)}<span>${esc(f.name)}</span></div>`).join("") || (subs.length ? "" : `<div class="ms-empty">This folder is empty.</div>`)}</div></div><div class="ms-fxfoot">${list.length + subs.length} items${fx.sel ? ` · 1 item selected · ${size((list.find((f) => f.name === fx.sel) || {}).kb || 0)}` : ""}</div></div>`;
    },
    act(c, kind, t, info, b) {
      const fx = c.st.fx;
      const list = c.files(fx.folder);
      const selF = () => list.find((f) => f.name === fx.sel);
      const clip = (cut) => {
        const f = selF();
        if (!f) return c.toast("Click a file first.");
        fx.clip = { name: f.name, from: fx.folder, cut };
        c.toast(
          cut
            ? `${f.name} is cut. Now paste it.`
            : `${f.name} is copied. Now paste it.`,
        );
      };
      const paste = () => {
        if (!fx.clip) return c.toast("Cut or copy a file first.");
        const src = c.files(fx.clip.from);
        const f = src.find((x) => x.name === fx.clip.name);
        if (!f) return;
        if (fx.clip.cut && fx.clip.from === fx.folder) return;
        const nf = c.addFile(fx.folder, f);
        if (fx.clip.cut) src.splice(src.indexOf(f), 1);
        fx.sel = nf.name;
        c.toast(`${nf.name} is in ${c.FOLDERS[fx.folder]} now.`);
        fx.clip = null;
      };
      const del = () => {
        const f = selF();
        if (!f) return c.toast("Click a file first.");
        list.splice(list.indexOf(f), 1);
        fx.sel = null;
        c.toast(`${f.name} is in the Recycle Bin.`);
      };
      if (b[0] === "fx") {
        if (b[1] === "nav" || (b[1] === "folder" && kind === "dbl")) {
          fx.folder = b[2];
          fx.sel = null;
        } else if (b[1] === "folder") return;
        else if (b[1] === "file") {
          const name = b.slice(2).join(":");
          fx.sel = name;
          const f = list.find((x) => x.name === name);
          if (kind === "dbl" && f) c.openFile(f, fx.folder);
          if (kind === "right")
            c.menuAt(
              t,
              [
                { t: "fxm:open", label: "Open", ic: IC.open },
                { t: "fxm:cut", label: "Cut", ic: IC.cut, key: "Ctrl+X" },
                { t: "fxm:copy", label: "Copy", ic: IC.copy, key: "Ctrl+C" },
                "-",
                { t: "fxm:delete", label: "Delete", ic: IC.trash },
              ],
              { at: info.at },
            );
        } else if (b[1] === "area") {
          if (kind === "right")
            c.menuAt(
              t,
              [
                {
                  t: "fxm:paste",
                  label: "Paste",
                  ic: IC.paste,
                  key: "Ctrl+V",
                  off: !fx.clip,
                },
                { label: "View", sub: true, off: true },
                { label: "Sort by", sub: true, off: true },
              ],
              { at: info.at || { x: 520, y: 220 } },
            );
          else fx.sel = null;
        } else if (b[1] === "cut") clip(true);
        else if (b[1] === "copy") clip(false);
        else if (b[1] === "paste") paste();
        else if (b[1] === "delete") del();
        return;
      }
      if (b[0] === "fxm") {
        if (b[1] === "open") {
          const f = selF();
          if (f) c.openFile(f, fx.folder);
        }
        if (b[1] === "cut") clip(true);
        if (b[1] === "copy") clip(false);
        if (b[1] === "paste") paste();
        if (b[1] === "delete") del();
        return;
      }
      return false;
    },
  });

  /* ================= one Mini Media ================= */
  function create(box, opts) {
    opts = opts || {};
    box.classList.add("ms-box");
    box.innerHTML = `<div class="ms-screen" tabindex="0" role="application" aria-label="Pretend Windows computer"></div>`;
    const scr = box.firstElementChild;
    let k = 1;
    const fit = () => {
      k = box.clientWidth / SW || 1;
      scr.style.transform = `scale(${k})`;
      box.style.height = SH * k + "px";
    };
    fit();
    const ro = "ResizeObserver" in window ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(box);
    else addEventListener("resize", fit);

    let st = null,
      mis = null,
      toastT = 0;
    const timers = new Set();
    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };
    const curPos = { x: SW / 2, y: SH / 2 };

    /* ---------- state ---------- */
    function setup(start) {
      start = start || {};
      stop();
      hushSound();
      timers.forEach(clearTimeout);
      timers.clear();
      const files = FILES();
      for (const [f, list] of Object.entries(start.files || {}))
        (files[f] = files[f] || []).push(...list.map((x) => ({ ...x })));
      if (start.recording) files.Recordings.push(recording());
      if (start.movie) files.Videos.push(MOVIE());
      st = {
        files,
        app: null,
        open: [],
        a: {},
        startMenu: false,
        search: start.search != null ? { q: start.search } : null,
        ap: !!start.usb,
        fx: {
          folder: start.explorer || "Pictures",
          sel: null,
          clip: null,
          hist: [],
        },
        fd: null,
        menu: null,
        toast: "",
        start,
      };
      ORDER.forEach((id) => {
        st.a[id] = APPS[id].init ? APPS[id].init(start, ctx) || {} : {};
      });
      if (start.explorer) openApp("explorer");
      if (start.app && APPS[start.app]) openApp(start.app);
      if (start.open) {
        const [fo, name] = start.open.split("/");
        const f = (st.files[fo] || []).find((x) => x.name === name);
        if (f) openFile(f, fo);
      }
      ORDER.forEach((id) => APPS[id].ready && APPS[id].ready(start, ctxOf(id)));
      render();
    }

    /* ---------- what the programs get ---------- */
    const ctx = {
      esc,
      IC,
      pic,
      size,
      fileIcon,
      kindOf,
      FOLDERS,
      wait,
      get st() {
        return st;
      },
      render: () => render(),
      toast: (t) => toast(t),
      later,
      menuAt,
      dialog: (o) => openDialog(o),
      closeDialog: () => {
        st.fd = null;
      },
      files: (fo) => st.files[fo] || (st.files[fo] = []),
      addFile: (fo, f) => addFile(fo, f),
      openApp: (id, o) => openApp(id, o),
      openFile: (f, fo) => openFile(f, fo),
      closeApp: (id) => closeApp(id),
      showFolder: (fo, sel) => {
        st.fx.folder = fo;
        st.fx.sel = sel || null;
        openApp("explorer");
      },
      play: (f, o) => (demoing() ? 1500 : playSound(f, o)),
      hush: hushSound,
      demoing: () => demoing(),
      recording,
      REC_TEXT,
      MOVIE,
      find: (t) => find(t),
    };
    const ctxOf = (id) =>
      Object.assign(Object.create(ctx), { s: st.a[id], id });
    const demoing = () => !!(mis && mis.mode === "demo");

    function addFile(fo, f) {
      const list = ctx.files(fo);
      let name = f.name;
      const base = name.replace(/\.\w+$/, ""),
        e = name.slice(base.length);
      for (let n = 2; list.some((x) => x.name === name); n++)
        name = `${base} (${n})${e}`;
      const nf = { ...f, name };
      list.push(nf);
      return nf;
    }
    function openApp(id, o) {
      if (!APPS[id]) return;
      if (!st.open.includes(id)) st.open.push(id);
      st.app = id;
      st.startMenu = false;
      st.search = null;
      st.ap = false;
      st.menu = null;
      if (APPS[id].onOpen) APPS[id].onOpen(ctxOf(id), o || {});
    }
    function closeApp(id) {
      st.open = st.open.filter((x) => x !== id);
      if (APPS[id] && APPS[id].onClose) APPS[id].onClose(ctxOf(id));
      if (st.app === id) st.app = st.open[st.open.length - 1] || null;
      hushSound();
    }
    function openFile(f, fo) {
      const id = (OPENS[kindOf(f)] || []).find((x) => APPS[x]);
      if (!id) {
        toast(`${f.name} is open.`);
        return;
      }
      openApp(id, { file: f, folder: fo });
    }

    /* ---------- drawing ---------- */
    function render() {
      if (!st) return;
      const A = st.app && APPS[st.app];
      const c = A && ctxOf(A.id);
      const win = A
        ? `<div class="ms-win ${A.theme || ""}"><div class="ms-wbar"><span class="ms-wic">${A.ic}</span><span class="ms-wt">${esc((A.title && A.title(c)) || A.name)}</span><span class="ms-wb"><b data-t="w:min">${IC.min}</b><b>${IC.max}</b><b class="x" data-t="w:close">${IC.close}</b></span></div><div class="ms-wbody">${A.view(c)}</div></div>`
        : "";
      const over = A && A.overlay ? A.overlay(c) || "" : "";
      scr.innerHTML = `<div class="ms-desk"></div>${win}${over}${st.ap ? autoplay() : ""}${st.startMenu ? startMenu() : ""}${st.search ? searchPanel() : ""}${st.fd ? fileDlg() : ""}${taskbar()}${st.menu ? menuHTML() : ""}${st.toast ? `<div class="ms-toast">${esc(st.toast)}</div>` : ""}<div class="ms-cursor${demoing() ? " show" : ""}" aria-hidden="true" style="left:${curPos.x}px;top:${curPos.y}px"><svg viewBox="0 0 24 24"><path d="M3 2l15 11-7 1-3 7z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg></div>`;
      if (A && A.after) A.after(c, scr);
      if (mis && mis.glowing) glow(true);
    }
    function taskbar() {
      const pinned = [
        "explorer",
        ...ORDER.filter(
          (id) =>
            id !== "explorer" && (APPS[id].pinned || st.open.includes(id)),
        ),
      ];
      return `<div class="ms-task"><span class="ms-tl"></span><span class="ms-tc"><b class="ms-tbtn${st.startMenu ? " on" : ""}" data-t="task:start" title="Start">${IC.start}</b><span class="ms-tsearch" data-t="task:search">${IC.search}<span>Search</span></span>${pinned.map((id) => `<b class="ms-tbtn${st.open.includes(id) ? " run" : ""}${st.app === id ? " on" : ""}" data-t="task:${id}" title="${esc(APPS[id].name)}">${APPS[id].ic}</b>`).join("")}</span><span class="ms-tr">10:15<br>4/12/2026</span></div>`;
    }
    function startMenu() {
      const list = ORDER.filter((id) => !APPS[id].hidden)
        .map((id) => APPS[id])
        .sort((a, b) => a.name.localeCompare(b.name));
      let letter = "";
      return `<div class="ms-start"><div class="ms-st">All apps</div><div class="ms-sl">${list
        .map((A) => {
          const l = A.name[0].toUpperCase();
          const head =
            l !== letter ? `<div class="ms-sletter">${(letter = l)}</div>` : "";
          return `${head}<div class="ms-sapp" data-t="start:${A.id}"><span class="ms-sic">${A.ic}</span>${esc(A.name)}</div>`;
        })
        .join(
          "",
        )}</div><div class="ms-suser"><span class="ms-av">A</span>Alex</div></div>`;
    }
    function bestMatch(q) {
      q = String(q || "")
        .trim()
        .toLowerCase();
      if (q.length < 2) return null;
      return (
        ORDER.map((id) => APPS[id]).find((A) =>
          [A.name, ...(A.search || [])].some(
            (n) =>
              n.toLowerCase().startsWith(q) ||
              (q.length > 3 && n.toLowerCase().includes(q)),
          ),
        ) || null
      );
    }
    function searchResults() {
      const A = bestMatch(st.search && st.search.q);
      if (!A) return `<div class="ms-sempty">Type the name of a program.</div>`;
      return `<div class="ms-sh">Best match</div><div class="ms-best" data-t="s:best"><span class="ms-bic">${A.ic}</span><span><b>${esc(A.name)}</b><small>App</small></span></div><div class="ms-sh">Search the web</div><div class="ms-sweb">${IC.search}<span>${esc(A.name.toLowerCase())} app</span></div><div class="ms-sweb">${IC.search}<span>${esc(A.name.toLowerCase())} download</span></div>`;
    }
    function searchPanel() {
      return `<div class="ms-spanel"><div class="ms-sres">${searchResults()}</div></div><div class="ms-sbox">${IC.search}<input data-t="s:q" placeholder="Type here to search" value="${esc(st.search.q || "")}" autocomplete="off" spellcheck="false"></div>`;
    }
    function autoplay() {
      const it = (t, a, b, i) =>
        `<div class="ms-apit" data-t="ap:${t}"><span class="ms-apic">${i}</span><span><b>${a}</b><small>${b}</small></span></div>`;
      return `<div class="ms-ap"><div class="ms-aph">${IC.usb}<span><b>USB Drive (D:)</b><small>Choose what to do with this device.</small></span></div>${it("import", "Import photos and videos", "Photos", IC.photos)}${it("onedrive", "Import photos and videos", "OneDrive", IC.open)}${it("sync", "Sync digital media files to this device", "Windows Media Player", IC.play)}${it("open", "Open device to view files", "File Explorer", IC.explorer)}${it("none", "Take no action", "", IC.close)}</div>`;
    }
    function fileDlg() {
      const d = st.fd;
      const list = (st.files[d.folder] || []).filter(
        (f) => !d.kinds || d.kinds.includes(kindOf(f)),
      );
      const subs =
        d.folder === "Documents" && st.files.Recordings.length
          ? ["Recordings"]
          : [];
      return `<div class="ms-dim"></div><div class="ms-fd"><div class="ms-fdh"><span>${esc(d.title)}</span><b class="x" data-t="fd:cancel">${IC.close}</b></div><div class="ms-fdpath">${IC.back}${IC.fwd}${IC.up}<span class="ms-crumb">${IC.pc} › ${esc(FOLDERS[d.folder])}</span><span class="ms-fdsearch">Search ${esc(FOLDERS[d.folder])}</span></div><div class="ms-fdmain"><div class="ms-fdnav">${NAV.map((f) => `<div class="ms-nav${f === d.folder ? " on" : ""}" data-t="fd:nav:${f}">${f === "USB" ? IC.usb : IC.folder}<span>${esc(FOLDERS[f])}</span></div>`).join("")}</div><div class="ms-fdlist">${subs.map((s) => `<div class="ms-fdf" data-t="fd:nav:${s}">${IC.folder}<span>${esc(FOLDERS[s])}</span></div>`).join("")}${list.map((f) => `<div class="ms-fdf${d.sel.includes(f.name) ? " sel" : ""}" data-t="fd:file:${esc(f.name)}">${fileIcon(f)}<span>${esc(f.name)}</span></div>`).join("") || (subs.length ? "" : `<div class="ms-empty">This folder is empty.</div>`)}</div></div><div class="ms-fdfoot"><label>File name:</label><input data-t="fd:name" value="${esc(d.name || d.sel.join(" "))}" autocomplete="off" spellcheck="false"${d.mode === "save" ? "" : " readonly"}><span class="ms-fdtype">${esc(d.type || "All files")}</span><span class="ms-fdbtns"><b class="pri" data-t="fd:ok">${esc(d.ok || "Open")}</b><b data-t="fd:cancel">Cancel</b></span></div></div>`;
    }
    function menuHTML() {
      const m = st.menu;
      return `<div class="ms-menu${m.cls ? " " + m.cls : ""}" style="left:${m.x}px;top:${m.y}px">${m.items
        .map((it) =>
          it === "-"
            ? `<hr>`
            : `<div class="ms-mi${it.off ? " off" : ""}${it.sub ? " sub" : ""}${it.on ? " on" : ""}"${it.off ? "" : ` data-t="${esc(it.t)}"`}>${it.ic ? `<span class="ms-mic">${it.ic}</span>` : ""}<span class="ms-mt">${esc(it.label)}</span>${it.key ? `<small>${esc(it.key)}</small>` : ""}${it.sub ? "<small>›</small>" : ""}</div>`,
        )
        .join("")}</div>`;
    }
    // a menu under (or beside) the thing that opened it
    function menuAt(t, items, o) {
      o = o || {};
      const el = find(t);
      let x = 200,
        y = 120;
      if (el) {
        const r = el.getBoundingClientRect(),
          s = scr.getBoundingClientRect();
        x = (o.side ? r.right : r.left) / 1 - s.left;
        y = (o.side ? r.top : r.bottom) - s.top;
        x /= k;
        y /= k;
        if (o.at) {
          x = o.at.x;
          y = o.at.y;
        }
      }
      const w = o.w || 210,
        h = items.length * 30 + 10;
      if (o.up) y = y - h - (el ? el.getBoundingClientRect().height / k : 0);
      st.menu = {
        x: Math.max(4, Math.min(SW - w - 4, x)),
        y: Math.max(4, Math.min(SH - TB - h, y)),
        items,
        cls: o.cls,
        owner: t,
      };
    }
    function toast(t) {
      st.toast = t;
      clearTimeout(toastT);
      toastT = setTimeout(() => {
        if (!st) return;
        st.toast = "";
        const el = scr.querySelector(".ms-toast");
        if (el) el.remove();
      }, 2600);
    }

    /* ---------- the Open / Save window ---------- */
    // o: {title, mode: "open"|"save", folder, kinds: ["pic"], multi, name, ok: "Open", type, onOk(files | name, folder)}
    function openDialog(o) {
      st.fd = { mode: "open", sel: [], ...o };
      st.menu = null;
    }
    function fdAct(b, kind) {
      const d = st.fd;
      if (b[1] === "cancel") {
        st.fd = null;
        if (d.onCancel) d.onCancel();
        return;
      }
      if (b[1] === "nav") {
        d.folder = b[2];
        d.sel = [];
        return;
      }
      if (b[1] === "file") {
        const name = b.slice(2).join(":");
        if (d.mode === "save") d.name = name;
        else if (d.multi)
          d.sel = d.sel.includes(name)
            ? d.sel.filter((x) => x !== name)
            : [...d.sel, name];
        else d.sel = [name];
        if (kind === "dbl" && d.mode !== "save") return fdOk();
        return;
      }
      if (b[1] === "ok") return fdOk();
    }
    function fdOk() {
      const d = st.fd;
      if (d.mode === "save") {
        const name = String(d.name || "").trim();
        if (!name) return toast("Type a file name.");
        st.fd = null;
        d.onOk && d.onOk(name, d.folder);
        return;
      }
      const files = (st.files[d.folder] || []).filter((f) =>
        d.sel.includes(f.name),
      );
      if (!files.length) return toast("Choose a file first.");
      st.fd = null;
      d.onOk && d.onOk(d.multi ? files : files[0], d.folder);
    }

    /* ---------- doing things ---------- */
    function perform(kind, t, info) {
      if (!st) return;
      info = info || {};
      const b = String(t).split(":");
      const wasMenu = st.menu;
      if (kind !== "right") st.menu = null;
      if (b[0] === "key") {
        if (b[1] === "Escape") {
          st.startMenu = false;
          st.search = null;
          st.menu = null;
        }
        if (b[1] === "Enter" && st.search) {
          const A = bestMatch(st.search.q);
          if (A) openApp(A.id);
        }
        const A = st.app && APPS[st.app];
        if (A && A.act) A.act(ctxOf(A.id), kind, t, info, b);
        return render();
      }
      if (b[0] === "task") {
        if (b[1] === "start") {
          st.startMenu = !st.startMenu;
          st.search = null;
        } else if (b[1] === "search") {
          st.search = st.search ? null : { q: "" };
          st.startMenu = false;
        } else if (APPS[b[1]]) {
          if (st.app === b[1] && st.open.includes(b[1])) st.app = null;
          else openApp(b[1]);
        }
        return render();
      }
      if (b[0] === "start") {
        openApp(b[1]);
        return render();
      }
      if (b[0] === "s") {
        if (b[1] === "best") {
          const A = bestMatch(st.search && st.search.q);
          if (A) openApp(A.id);
          return render();
        }
        return;
      }
      if (b[0] === "w") {
        if (b[1] === "close") closeApp(st.app);
        if (b[1] === "min") st.app = null;
        return render();
      }
      if (b[0] === "ap") {
        st.ap = false;
        if (b[1] === "open") ctx.showFolder("USB");
        else if (b[1] !== "none")
          toast("Let's open the files in File Explorer.");
        return render();
      }
      if (b[0] === "fd" && st.fd) {
        fdAct(b, kind);
        return render();
      }
      // a menu item: the program (or File Explorer) that opened the menu does it
      st.startMenu = false;
      if (st.search && b[0] !== "s") st.search = null;
      for (const id of [st.app, ...ORDER]) {
        const A = id && APPS[id];
        if (A && A.act && (id === st.app || (A.owns && A.owns(b[0])))) {
          if (A.act(ctxOf(id), kind, t, info, b, wasMenu) !== false)
            return render();
        }
      }
      render();
    }

    /* ---------- the pointer: click, double-click, hold (= right-click), drag ---------- */
    function center(el, fx, fy) {
      const r = el.getBoundingClientRect(),
        s = scr.getBoundingClientRect();
      return {
        x: (r.left + r.width * (fx ?? 0.5) - s.left) / k,
        y: (r.top + r.height * (fy ?? 0.5) - s.top) / k,
      };
    }
    const toScr = (cx, cy) => {
      const s = scr.getBoundingClientRect();
      return { x: (cx - s.left) / k, y: (cy - s.top) / k };
    };
    // where the pointer is inside an element (0–1)
    const frac = (el, cx, cy) => {
      const r = el.getBoundingClientRect();
      return {
        px: Math.max(0, Math.min(1, (cx - r.left) / (r.width || 1))),
        py: Math.max(0, Math.min(1, (cy - r.top) / (r.height || 1))),
      };
    };
    let press = null,
      clicks = { t: "", time: 0 },
      lastLong = 0;
    scr.addEventListener("pointerdown", (e) => {
      if (e.button === 2) return;
      const field = e.target.closest("input, textarea");
      if (field) {
        if (mis && mis.mode === "demo") e.preventDefault();
        else if (mis && mis.mode === "try") {
          const s = mis.steps[mis.i];
          if (s && !(s.act === "type" && s.t === field.dataset.t)) {
            e.preventDefault();
            wrong(s, "place", toScr(e.clientX, e.clientY));
          }
        }
        return;
      }
      const el = e.target.closest("[data-t]");
      e.preventDefault();
      scr.focus({ preventScroll: true });
      if (!el) {
        if (st.menu || st.startMenu || st.search) {
          st.menu = null;
          st.startMenu = false;
          st.search = null;
          render();
        }
        return;
      }
      const drag = el.closest("[data-drag]") === el;
      press = {
        el,
        x: e.clientX,
        y: e.clientY,
        long: false,
        drag,
        moved: false,
        from: frac(el, e.clientX, e.clientY),
      };
      const p = press;
      if (drag) {
        try {
          scr.setPointerCapture(e.pointerId);
        } catch (er) {}
      }
      p.timer = setTimeout(() => {
        if (press !== p || p.moved) return;
        p.long = true;
        lastLong = Date.now();
        user("right", el.dataset.t, { at: toScr(p.x, p.y) });
      }, 550);
    });
    scr.addEventListener("pointermove", (e) => {
      if (!press) return;
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10 * k) {
        clearTimeout(press.timer);
        if (press.drag && !press.moved) {
          press.moved = true;
          press.el.classList.add("ms-dragging");
        }
      }
      if (press.moved) {
        const p = toScr(e.clientX, e.clientY);
        const g =
          scr.querySelector(".ms-dragdot") ||
          scr.appendChild(
            Object.assign(document.createElement("span"), {
              className: "ms-dragdot",
            }),
          );
        g.style.left = p.x + "px";
        g.style.top = p.y + "px";
      }
    });
    scr.addEventListener("pointerup", (e) => {
      if (!press) return;
      const pr = press;
      press = null;
      clearTimeout(pr.timer);
      const dot = scr.querySelector(".ms-dragdot");
      if (dot) dot.remove();
      if (pr.long) return;
      if (pr.moved) {
        pr.el.classList.remove("ms-dragging");
        const under = document.elementFromPoint(e.clientX, e.clientY);
        const dest = under && under.closest && under.closest("[data-t]");
        if (!dest) return;
        user("drag", pr.el.dataset.t, {
          to: dest.dataset.t,
          from: pr.from,
          at: frac(dest, e.clientX, e.clientY),
        });
        return;
      }
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const el = under && under.closest && under.closest("[data-t]");
      if (!el || (el !== pr.el && !pr.el.contains(el))) return;
      const t = pr.el.dataset.t;
      const now = Date.now();
      const dbl = clicks.t === t && now - clicks.time < 450;
      clicks = dbl ? { t: "", time: 0 } : { t, time: now };
      user(dbl ? "dbl" : "click", t, { at: frac(pr.el, e.clientX, e.clientY) });
    });
    scr.addEventListener("pointercancel", () => {
      if (press) clearTimeout(press.timer);
      press = null;
    });
    scr.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      if (Date.now() - lastLong < 900) return;
      const el = e.target.closest("[data-t]");
      if (el && !el.matches("input, textarea"))
        user("right", el.dataset.t, { at: toScr(e.clientX, e.clientY) });
    });
    scr.addEventListener("input", (e) => {
      if (mis && mis.mode === "demo") return;
      onType(e.target);
    });
    function setInput(t, v) {
      if (!t) return;
      if (t === "s:q" && st.search) {
        st.search.q = v;
        const r = scr.querySelector(".ms-sres");
        if (r) r.innerHTML = searchResults();
      } else if (t === "fd:name" && st.fd) st.fd.name = v;
      else {
        const A = st.app && APPS[st.app];
        if (A && A.input) A.input(ctxOf(A.id), t, v);
      }
      st.lastIn = t;
    }
    const norm = (x) =>
      String(x || "")
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
    // a text that ends with a space ("Hi ") is done only when the space is typed too
    const typedOk = (s, v) =>
      (!/\s$/.test(s.text) || /\s$/.test(v)) &&
      (s.loose ? norm(v).includes(norm(s.text)) : norm(v) === norm(s.text));
    function onType(el) {
      const t = el.dataset.t;
      setInput(t, el.value);
      const s = mis && mis.mode === "try" && mis.steps[mis.i];
      if (s && s.act === "type" && s.t === t && typedOk(s, el.value)) advance();
    }
    const KEYS = { Enter: "Enter", Escape: "Escape", " ": "Space", F5: "F5" };
    // more keys, only for a program that asks for them (keys: [...], e.g. Excel): older programs never get them
    const XKEYS = {
      ArrowUp: "Up",
      ArrowDown: "Down",
      ArrowLeft: "Left",
      ArrowRight: "Right",
      Tab: "Tab",
      F2: "F2",
      Delete: "Delete",
    };
    const appKey = (e) => {
      const A = st && st.app && !st.fd && APPS[st.app];
      const name =
        e.key === "Enter" && (e.ctrlKey || e.metaKey)
          ? "CtrlEnter"
          : XKEYS[e.key];
      return name && A && A.keys && A.keys.includes(name) ? name : null;
    };
    const onDocKey = (e) => {
      if (!box.isConnected) return;
      const a = document.activeElement;
      const inScr = a && scr.contains(a);
      if (a && !inScr && /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(a.tagName))
        return;
      if (!inScr && !mis) return;
      if (inScr && a.tagName === "TEXTAREA") return;
      if (inScr && a.tagName === "INPUT") {
        // an input that is a program's cell (data-keys) also sends the program's keys and Escape
        const xk =
          a.dataset.keys != null &&
          (appKey(e) || (e.key === "Escape" && "Escape"));
        if (xk || e.key === "Enter") {
          e.preventDefault();
          st.lastIn = a.dataset.t || st.lastIn;
          keyFrom(xk || "Enter");
        }
        return;
      }
      const name = appKey(e) || KEYS[e.key];
      if (!name) return;
      e.preventDefault();
      keyFrom(name);
    };
    document.addEventListener("keydown", onDocKey);
    function keyFrom(key) {
      user("key", "key:" + key, {});
    }

    /* ---------- missions (the same as Mini Outlook, plus drag) ---------- */
    function match(s, kind, t, info) {
      if (s.act === "click") return kind === "click" && t === s.t;
      if (s.act === "dbl") return kind === "dbl" && t === s.t;
      if (s.act === "right") return kind === "right" && t === s.t;
      if (s.act === "drag")
        return (
          kind === "drag" && t === s.t && (info || {}).to === (s.to || s.t)
        );
      if (s.act === "key")
        return (
          kind === "key" && t.toLowerCase() === ("key:" + s.key).toLowerCase()
        );
      return false;
    }
    function user(kind, t, info) {
      if (!mis) return perform(kind, t, info);
      if (mis.mode === "demo") return;
      if (mis.busy) {
        if (kind === "key") mis.pendingKey = t;
        return;
      }
      let s = mis.steps[mis.i];
      if (!s) return perform(kind, t, info);
      if (s.act === "look") {
        const nx = mis.steps[mis.i + 1];
        if (!nx || !match(nx, kind, t, info)) return;
        clearTimeout(mis.idle);
        mis.i++;
        s = nx;
        mis.cb.onStep && mis.cb.onStep(mis.i, s);
      }
      if (match(s, kind, t, info)) {
        perform(kind, t, info);
        advance();
        return;
      }
      // the first click of a double-click, and clicking the box you will type in, are not mistakes
      if (s.act === "dbl" && kind === "click" && t === s.t)
        return perform(kind, t, info);
      if (s.act === "type" && kind === "click" && t === s.t)
        return perform(kind, t, info);
      // a drag that ends in the wrong place: show it, it is not done yet
      if (s.act === "drag" && kind === "drag" && t === s.t)
        return wrong(s, "place");
      if (kind === "key" && t === "key:Escape") return;
      if (kind === "key" && s.act === "type") return wrong(s, "text");
      wrong(
        s,
        (kind !== s.act && t === s.t) || (s.act === "right" && t === s.t)
          ? "kind"
          : "place",
      );
    }
    function wrong(s, why, p) {
      mis.wrongs++;
      if (p) ring(p.x, p.y, "no");
      mis.glowing = true;
      glow(true);
      mis.cb.onWrong && mis.cb.onWrong(s, why);
    }
    const find = (t) => {
      if (t == null) return null;
      const all = [...scr.querySelectorAll(`[data-t="${CSS.escape(t)}"]`)];
      return (
        all.find((x) => x.offsetParent !== null || x.getClientRects().length) ||
        all[0] ||
        null
      );
    };
    function glow(on) {
      scr
        .querySelectorAll(".ms-glow")
        .forEach((x) => x.classList.remove("ms-glow"));
      if (!on || !mis) return;
      const s = mis.steps[mis.i];
      if (!s || !s.t) return;
      const el = find(s.t);
      if (el) el.classList.add("ms-glow");
      if (s.act === "drag" && s.to && s.to !== s.t) {
        const d = find(s.to);
        if (d) d.classList.add("ms-glow");
      }
    }
    async function advance() {
      if (!mis) return;
      const m = mis;
      m.busy = true;
      m.glowing = false;
      glow(false);
      m.i++;
      await wait(m.mode === "demo" ? 500 : 350);
      if (mis !== m) return;
      step();
    }
    async function step() {
      const m = mis;
      if (!m) return;
      clearTimeout(m.idle);
      m.glowing = false;
      if (m.i >= m.steps.length) {
        mis = null;
        render();
        m.cb.onDone && m.cb.onDone(m);
        return;
      }
      const s = m.steps[m.i];
      const said = m.cb.onStep ? m.cb.onStep(m.i, s) : null;
      if (m.mode === "demo") {
        await Promise.race([said || wait(0), wait(4500)]);
        if (mis !== m) return;
        await demoDo(s);
        if (mis !== m) return;
        m.i++;
        await wait(700);
        if (mis !== m) return;
        return step();
      }
      m.busy = false;
      if (m.pendingKey) {
        const key = m.pendingKey;
        m.pendingKey = null;
        if (s.act === "key") return user("key", key, {});
      }
      if (s.act === "look") {
        const at = m.i;
        m.glowing = true;
        glow(true);
        await Promise.race([said || wait(0), wait(5000)]);
        await wait(Math.max(900, s.wait || 0));
        if (mis !== m || m.i !== at) return;
        m.i++;
        return step();
      }
      if (s.act === "type") {
        const inp = find(s.t);
        if (inp && matchMedia("(hover: hover)").matches)
          inp.focus({ preventScroll: true });
      }
      m.idle = setTimeout(() => {
        if (mis === m && m.i < m.steps.length) {
          m.glowing = true;
          glow(true);
        }
      }, m.helpAfter ?? 6000);
    }
    async function moveTo(x, y, ms = 650) {
      const c = scr.querySelector(".ms-cursor");
      if (!c) return;
      c.classList.add("show");
      c.style.transition = `left ${ms}ms ease,top ${ms}ms ease`;
      c.style.left = x + "px";
      c.style.top = y + "px";
      curPos.x = x;
      curPos.y = y;
      await wait(ms + 60);
    }
    function ring(x, y, cls) {
      const r = document.createElement("span");
      r.className = "ms-ring " + (cls || "");
      r.style.left = x + "px";
      r.style.top = y + "px";
      scr.appendChild(r);
      setTimeout(() => r.remove(), 700);
    }
    async function typeInto(s, m, ms) {
      let el = find(s.t);
      if (!el) return;
      for (let i = 1; i <= s.text.length; i++) {
        el = find(s.t);
        if (!el || mis !== m) return;
        el.value = s.text.slice(0, i);
        setInput(s.t, el.value);
        await wait(ms);
      }
    }
    // where a demo drag starts and ends inside its elements (a program can say, e.g. the Audacity wave)
    function dragPlan(s) {
      const A = st.app && APPS[st.app];
      const p = A && A.dragPlan && A.dragPlan(ctxOf(A.id), s);
      if (p) return p;
      return s.to === s.t || !s.to
        ? { from: [0.3, 0.5], to: [0.7, 0.5] }
        : { from: [0.5, 0.5], to: [0.5, 0.5] };
    }
    async function demoDo(s) {
      const m = mis;
      if (s.act === "look") {
        glow(true);
        await wait(Math.max(1400, s.wait || 0));
        glow(false);
        return;
      }
      if (s.act === "key") {
        const kd = document.createElement("div");
        kd.className = "ms-key";
        kd.textContent = KEYLAB[s.key] || s.key;
        scr.appendChild(kd);
        await wait(1000);
        kd.remove();
        perform("key", "key:" + s.key, {});
        return;
      }
      const el = find(s.t);
      if (!el) return;
      el.classList.add("ms-glow");
      if (s.act === "drag") {
        const plan = dragPlan(s);
        const a = center(el, plan.from[0], plan.from[1]);
        await moveTo(a.x, a.y);
        if (mis !== m) return;
        ring(a.x, a.y);
        el.classList.add("ms-dragging");
        const dest = find(s.to || s.t) || el;
        const b = center(dest, plan.to[0], plan.to[1]);
        await moveTo(b.x, b.y, 900);
        el.classList.remove("ms-dragging", "ms-glow");
        if (mis !== m) return;
        perform("drag", s.t, {
          to: s.to || s.t,
          from: { px: plan.from[0], py: plan.from[1] },
          at: { px: plan.to[0], py: plan.to[1] },
          demo: true,
        });
        return;
      }
      // a click step can say where in its element: at: [0.2, 0.5] (a place on the timeline)
      const fr = s.at || [0.5, 0.5];
      const c = center(el, fr[0], fr[1]);
      await moveTo(c.x, c.y);
      if (mis !== m) return;
      if (s.act === "type") {
        el.classList.remove("ms-glow");
        await typeInto(s, m, 70);
        return;
      }
      ring(c.x, c.y);
      if (s.act === "dbl") {
        await wait(160);
        ring(c.x, c.y);
      }
      if (s.act === "right") {
        const lab = document.createElement("div");
        lab.className = "ms-rlab";
        lab.textContent = "Right-click";
        lab.style.left = c.x + 14 + "px";
        lab.style.top = c.y + 10 + "px";
        scr.appendChild(lab);
        setTimeout(() => lab.remove(), 900);
      }
      await wait(250);
      perform(
        s.act === "dbl" ? "dbl" : s.act === "right" ? "right" : "click",
        s.t,
        { at: { ...c, px: fr[0], py: fr[1] }, demo: true },
      );
    }
    function run(steps, cb) {
      stop();
      mis = {
        steps,
        cb: cb || {},
        mode: (cb && cb.mode) || "try",
        i: 0,
        wrongs: 0,
        busy: false,
        helpAfter: cb && cb.helpAfter,
      };
      const c = scr.querySelector(".ms-cursor");
      if (c) c.classList.toggle("show", mis.mode === "demo");
      step();
    }
    function stop() {
      if (mis) clearTimeout(mis.idle);
      mis = null;
      glow(false);
      const c = scr.querySelector(".ms-cursor");
      if (c) c.classList.remove("show");
    }
    async function typeFor() {
      if (!mis) return;
      const s = mis.steps[mis.i];
      if (!s || s.act !== "type") return;
      const m = mis;
      m.busy = true;
      await typeInto(s, m, 60);
      if (mis !== m) return;
      m.busy = false;
      advance();
    }
    // for the test harness: finish the mission the way Show me does it (it counts as done with help)
    async function solve() {
      const m = mis;
      if (!m || m.mode !== "try") return;
      m.wrongs++;
      while (mis === m && m.i < m.steps.length) {
        const i = m.i;
        const s = m.steps[i];
        if (s.act === "look") {
          while (mis === m && m.i === i) await wait(100);
          continue;
        }
        while (m.busy && mis === m) await wait(50);
        if (mis !== m || m.i !== i) continue;
        await demoDo(s);
        if (mis === m && m.i === i) await advance();
        await wait(50);
      }
    }

    setup(opts.start);
    const api = {
      setup,
      run,
      stop,
      find,
      render,
      typeFor,
      solve,
      pressKey: keyFrom,
      showHelp: () => {
        if (mis) {
          mis.glowing = true;
          glow(true);
        }
      },
      destroy() {
        stop();
        hushSound();
        timers.forEach(clearTimeout);
        clearTimeout(toastT);
        document.removeEventListener("keydown", onDocKey);
        if (ro) ro.disconnect();
        box.innerHTML = "";
        box.classList.remove("ms-box");
        delete box.__sim;
      },
      get state() {
        return st;
      },
      get mission() {
        return mis;
      },
    };
    box.__sim = api;
    return api;
  }

  // name, icon and help line used by the lesson pages for the free-play tile
  window.MediaSim = {
    create,
    app,
    icon,
    ICONS: IC,
    FILEIC,
    TARGETS,
    APPS,
    ASPECT,
    label: "Mini Media",
    ic: "🎬",
    hint: "A pretend computer with media programs. Record sounds, edit photos, make a movie and a presentation. Hold your finger (or right-click) for more. Nothing can break!",
    about: "Play on a pretend computer with media programs",
  };
})();
