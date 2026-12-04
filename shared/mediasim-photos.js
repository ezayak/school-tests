// Mini Media program Photos (Grade 4 Unit 4 Lesson 2 « View images and videos »): view pictures and videos, rotate, delete,
// share, save as, zoom; Edit → Erase spots, Crop, Save options. Loaded after shared/mediasim.js. Targets:
//   the gallery (Photos opened without a file) "ph:pick:<name>"; the viewer "ph:edit" "ph:rotate" "ph:delete" "ph:share"
//   "ph:print" "ph:more" (→ "phm:saveas" "phm:copy" "phm:explorer") "ph:prev" "ph:next" "ph:zoomin" "ph:zoomout" "ph:img";
//   a video "pv:play" (play / pause / resume) "pv:back10" "pv:fwd30" "pv:vol" "pv:seek" (click a place on the bar) "pv:knob"
//   (drag it to "pv:seek");
//   Edit: the tools "pe:crop" "pe:adjust" "pe:filter" "pe:markup" "pe:erase" "pe:background", a spot of dust "pe:spot:<0-2>",
//   the photo "pe:img", the corners of the crop grid "pe:c:<tl|tr|bl|br>" (drag one to "pe:img"), "pe:save" (Save options →
//   "pes:copy" "pes:save" "pes:clip") "pe:cancel".
// A start: {open: "Pictures/Cliffs.jpg"} (the photo with spots of dust), {open: "Videos/River Thames.mp4"}, {app: "photos"} (the
//   gallery of Pictures), ph: {edit: "erase" | "crop"} (opens the editor on that tool).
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
    rotate: sv(`<path d="M20 11a8 8 0 1 1-2.4-5.7M20 4v5h-5" ${L}/>`),
    trash: IC.trash,
    heart: sv(
      `<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" ${L}/>`,
    ),
    print: sv(`<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" ${L}/>`),
    share: sv(`<path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7" ${L}/>`),
    info: sv(
      `<circle cx="12" cy="12" r="9" ${L}/><path d="M12 11v6M12 7.5v.5" ${L}/>`,
    ),
    zin: sv(
      `<circle cx="10.5" cy="10.5" r="6.5" ${L}/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5" ${L}/>`,
    ),
    zout: sv(
      `<circle cx="10.5" cy="10.5" r="6.5" ${L}/><path d="M15.5 15.5L21 21M8 10.5h5" ${L}/>`,
    ),
    crop: sv(`<path d="M6 2v16h16M2 6h16v16" ${L}/>`),
    adjust: sv(
      `<circle cx="12" cy="12" r="8" ${L}/><path d="M12 4v16" ${L}/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>`,
    ),
    filter: sv(
      `<circle cx="9" cy="10" r="5" ${L}/><circle cx="15" cy="10" r="5" ${L}/><circle cx="12" cy="15" r="5" ${L}/>`,
    ),
    markup: sv(`<path d="M4 20l4-1 11-11-3-3L5 16z" ${L}/>`),
    erase: sv(
      `<path d="M8 20h12M4 15l8-8 6 6-5 5H8z" ${L}/><path d="M4 15l4 5" ${L}/>`,
    ),
    bg: sv(
      `<rect x="3" y="4" width="18" height="16" rx="2" ${L}/><circle cx="12" cy="11" r="3" ${L}/><path d="M7 20a5 5 0 0 1 10 0" ${L}/>`,
    ),
    vol: sv(
      `<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7" ${L}/>`,
    ),
    mute: sv(
      `<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" ${L}/>`,
    ),
    back10: sv(
      `<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5" ${L}/><text x="12" y="15.5" font-size="7" text-anchor="middle" fill="currentColor">10</text>`,
    ),
    fwd30: sv(
      `<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5" ${L}/><text x="12" y="15.5" font-size="7" text-anchor="middle" fill="currentColor">30</text>`,
    ),
  };
  const BTN = {
    edit: '<span class="ph-edit">✎ Edit</span>',
    rotate: `<span class="ph-bb">${I.rotate}</span>`,
    delete: `<span class="ph-bb">${I.trash}</span>`,
    share: `<span class="ph-bb">${I.share}</span>`,
    more: `<span class="ph-bb">${IC.more}</span>`,
    zoomin: `<span class="ph-bb">${I.zin}</span>`,
    crop: `<span class="ph-bb">${I.crop}</span>`,
    erase: `<span class="ph-bb">${I.erase}</span>`,
    play: `<span class="ph-bb">${IC.play}</span>`,
    vol: `<span class="ph-bb">${I.vol}</span>`,
    seek: '<span class="ph-seekb"><i></i><b></b></span>',
    save: '<span class="ph-save">Save options ▾</span>',
  };
  const APPIC = sv(
    '<rect x="2" y="4" width="20" height="16" rx="3" fill="#1f7fd8"/><circle cx="16.5" cy="8.5" r="2" fill="#ffd23f"/><path d="M2 17l6-6 5 5 3-3 6 6v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#7fd1ff"/>',
  );
  const FULL = [0, 0, 1, 1];
  const AREA = { w: 900, h: 370 };

  // the photo: crop [l, t, r, b] of the picture (0–1), turned rot degrees, as big as fits in box
  function photoHTML(c, f, o) {
    o = o || {};
    const crop = o.crop || f.crop || FULL;
    const rot = (((o.rot ?? f.rot ?? 0) % 360) + 360) % 360;
    const a0 = M.ASPECT[f.pic] || 1.33;
    const cw = crop[2] - crop[0],
      ch = crop[3] - crop[1];
    const a = (a0 * cw) / ch; // the cut part, not turned
    const side = rot % 180 !== 0;
    const ar = side ? 1 / a : a; // as shown
    const box = o.box || AREA;
    const z = o.zoom || 1;
    let W = box.w,
      H = W / ar;
    if (H > box.h) {
      H = box.h;
      W = H * ar;
    }
    W *= z;
    H *= z;
    const iw = side ? H : W,
      ih = side ? W : H; // the picture before it is turned
    const bs = `${(100 / cw).toFixed(3)}% ${(100 / ch).toFixed(3)}%`;
    const bp = `${cw < 1 ? ((crop[0] / (1 - cw)) * 100).toFixed(3) : 0}% ${ch < 1 ? ((crop[1] / (1 - ch)) * 100).toFixed(3) : 0}%`;
    const spots = (o.spots || f.spots || [])
      .map(([x, y], i) => [(x - crop[0]) / cw, (y - crop[1]) / ch, i])
      .filter(([x, y]) => x > 0 && x < 1 && y > 0 && y < 1)
      .map(
        ([x, y, i]) =>
          `<i class="ph-spot"${o.erase ? ` data-t="pe:spot:${i}"` : ""} style="left:${(x * 100).toFixed(2)}%;top:${(y * 100).toFixed(2)}%"></i>`,
      )
      .join("");
    return `<div class="ph-photo${o.cls ? " " + o.cls : ""}"${o.t ? ` data-t="${o.t}"` : ""} style="width:${W}px;height:${H}px"><div class="ph-in" style="width:${iw}px;height:${ih}px;transform:translate(-50%,-50%) rotate(${rot}deg);background-image:url('${c.pic(f.pic)}');background-size:${bs};background-position:${bp}">${spots}${o.inner || ""}</div></div>`;
  }

  M.app("photos", {
    name: "Photos",
    search: ["photos", "microsoft photos", "pictures"],
    ic: APPIC,
    pinned: true,
    theme: "dark",
    button: (b) => BTN[b],
    owns: (p) => p === "phm" || p === "pes",
    targets: [
      /^ph:pick:.+$/,
      /^ph:(edit|rotate|delete|share|print|more|prev|next|zoomin|zoomout|img)$/,
      /^phm:(saveas|copy|explorer)$/,
      /^pv:(play|back10|fwd30|vol|seek|knob)$/,
      /^pe:(crop|adjust|filter|markup|erase|background|img|save|cancel)$/,
      /^pe:spot:\d$/,
      /^pe:c:(tl|tr|bl|br)$/,
      /^pes:(copy|save|clip)$/,
    ],
    init: (start) => ({
      file: null,
      folder: "Pictures",
      zoom: 1,
      ed: null,
      playing: 0,
      pos: 0,
      mute: false,
      want: (start.ph || {}).edit,
    }),
    ready(start, c) {
      if (c.s.want && c.s.file) openEdit(c, c.s.want);
      c.s.want = null;
    },
    onOpen(c, o) {
      const s = c.s;
      if (o.file) {
        s.file = o.file;
        s.folder = o.folder || "Pictures";
      }
      s.zoom = 1;
      s.ed = null;
      s.playing = 0;
      s.pos = 0;
    },
    onClose(c) {
      c.s.playing = 0;
      c.s.file = null;
      c.s.ed = null;
    },
    title: (c) => (c.s.file ? c.s.file.name : "Photos"),
    view(c) {
      const s = c.s,
        f = s.file;
      if (!f) {
        const list = [...c.files("Pictures"), ...c.files("Videos")];
        return `<div class="ph ph-gal"><div class="ph-gh"><b>Gallery</b><small>Pictures and Videos</small></div><div class="ph-grid">${list.map((x) => `<div class="ph-g" data-t="ph:pick:${esc(x.name)}">${x.frames ? `<img src="${c.pic(x.frames[0])}" alt=""><i>▶</i>` : `<img src="${c.pic(x.pic)}" alt="">`}<span>${esc(x.name)}</span></div>`).join("")}</div></div>`;
      }
      if (s.ed) return editView(c);
      const vid = !!f.frames;
      const tb = (t, i, tip) =>
        `<b class="ph-bb" data-t="${t}" title="${tip}">${i}</b>`;
      const top = `<div class="ph-top">${vid ? '<span class="ph-edit off">✂ Trim</span>' : `<span class="ph-edit" data-t="ph:edit">✎ Edit</span>`}${vid ? "" : tb("ph:rotate", I.rotate, "Rotate")}${tb("ph:delete", I.trash, "Delete")}${tb("", I.heart, "Favorite").replace(' data-t=""', "")}${tb("ph:print", I.print, "Print")}${tb("ph:share", I.share, "Share")}${tb("ph:more", IC.more, "See more")}<span class="ph-name">${esc(f.name)}</span></div>`;
      let main;
      if (vid) {
        const n = f.frames.length;
        const k = Math.min(n - 1, Math.floor(s.pos * n));
        const secs = f.secs || 15;
        const tm = (x) => `00:${String(Math.round(x)).padStart(2, "0")}`;
        main = `<div class="ph-view vid"><div class="pv-screen"><img src="${c.pic(f.frames[k])}" alt=""></div><div class="pv-bar"><b class="ph-bb" data-t="pv:play" title="Play / Pause">${s.playing ? IC.pause : IC.play}</b><b class="ph-bb" data-t="pv:back10" title="Back 10 seconds">${I.back10}</b><b class="ph-bb" data-t="pv:fwd30" title="Forward 30 seconds">${I.fwd30}</b><b class="ph-bb" data-t="pv:vol" title="Volume">${s.mute ? I.mute : I.vol}</b><span>${tm(s.pos * secs)}</span><span class="pv-seek" data-t="pv:seek"><i style="width:${s.pos * 100}%"></i><b class="pv-knob" data-t="pv:knob" data-drag style="left:${s.pos * 100}%"></b></span><span>${tm(secs)}</span><b class="ph-bb">⛶</b><b class="ph-bb">${IC.more}</b></div></div>`;
      } else {
        main = `<div class="ph-view"><b class="ph-arrow l" data-t="ph:prev" title="Previous">‹</b>${photoHTML(c, f, { zoom: s.zoom, t: "ph:img" })}<b class="ph-arrow r" data-t="ph:next" title="Next">›</b></div>`;
      }
      const pct = Math.round(s.zoom * 89);
      const foot = `<div class="ph-foot"><span>${I.info}</span><span>${vid ? "1920 x 1080" : "1524 x 1143"}</span><span>${c.size(f.kb || 700)}</span><span class="ph-zoom">${vid ? "" : `${pct}% <b class="ph-bb" data-t="ph:zoomout" title="Zoom out">${I.zout}</b><span class="ph-zs"><i style="left:${Math.min(100, (s.zoom / 4) * 100)}%"></i></span><b class="ph-bb" data-t="ph:zoomin" title="Zoom in">${I.zin}</b>`}</span></div>`;
      return `<div class="ph">${top}${main}${foot}</div>`;
    },
    dragPlan(c, st) {
      const P = {
        tl: [0.28, 0.22],
        tr: [0.74, 0.22],
        bl: [0.28, 0.82],
        br: [0.74, 0.82],
      };
      const m = /^pe:c:(\w+)$/.exec(st.t);
      if (m) return { from: [0.5, 0.5], to: P[m[1]] };
      if (st.t === "pv:knob") return { from: [0.5, 0.5], to: [0.6, 0.5] };
      return null;
    },
    act(c, kind, t, info, b) {
      const s = c.s,
        f = s.file;
      if (b[0] === "ph" && b[1] === "pick") {
        const name = b.slice(2).join(":");
        const fo = c.files("Pictures").some((x) => x.name === name)
          ? "Pictures"
          : "Videos";
        const x = c.files(fo).find((y) => y.name === name);
        if (x) {
          s.file = x;
          s.folder = fo;
          s.zoom = 1;
        }
        return;
      }
      if (b[0] === "ph") {
        if (!f) return;
        const k = b[1];
        if (k === "edit") openEdit(c, "crop");
        else if (k === "rotate") {
          f.rot = ((f.rot || 0) + 90) % 360;
        } else if (k === "delete") {
          const list = c.files(s.folder);
          const i = list.indexOf(f);
          list.splice(i, 1);
          c.toast(`${f.name} is deleted. It is in the Recycle Bin.`);
          s.file =
            list.filter((x) => !!x.frames === !!f.frames)[
              Math.min(i, list.length - 1)
            ] || null;
          s.playing = 0;
        } else if (k === "share")
          c.toast(
            "Share: send the photo to your friends or relatives (Email, Nearby sharing).",
          );
        else if (k === "print")
          c.toast("Print: the photo goes to the printer.");
        else if (k === "more")
          c.menuAt(
            t,
            [
              { t: "phm:saveas", label: "Save as", ic: IC.copy, key: "Ctrl+S" },
              { t: "phm:copy", label: "Copy", ic: IC.copy, key: "Ctrl+C" },
              { label: "Set as", off: true, sub: true },
              { label: "Resize image", off: true },
              {
                t: "phm:explorer",
                label: "Open in File Explorer",
                ic: IC.folder,
              },
              "-",
              { label: "Settings", off: true },
            ],
            { cls: "dark" },
          );
        else if (k === "prev" || k === "next") {
          const list = c.files(s.folder).filter((x) => !x.frames && x.pic);
          const i = list.indexOf(f);
          if (list.length)
            s.file =
              list[(i + (k === "next" ? 1 : list.length - 1)) % list.length];
          s.zoom = 1;
        } else if (k === "zoomin") s.zoom = Math.min(4, s.zoom * 1.25);
        else if (k === "zoomout") s.zoom = Math.max(0.5, s.zoom / 1.25);
        return;
      }
      if (b[0] === "phm") {
        if (!f) return;
        if (b[1] === "saveas")
          c.dialog({
            title: "Save as",
            mode: "save",
            folder: s.folder,
            name: f.name.replace(/(\.\w+)$/, " copy$1"),
            ok: "Save",
            type: "JPG (*.jpg)",
            onOk: (name, fo) => {
              const nf = c.addFile(fo, {
                ...f,
                name: /\.\w+$/.test(name) ? name : name + ".jpg",
              });
              c.toast(`${nf.name} is saved in ${c.FOLDERS[fo]}.`);
            },
          });
        if (b[1] === "copy")
          c.toast("The photo is copied. Paste it where you want.");
        if (b[1] === "explorer") c.showFolder(s.folder, f.name);
        return;
      }
      if (b[0] === "pv") {
        if (!f || !f.frames) return;
        const secs = f.secs || 15;
        if (b[1] === "play") {
          if (s.playing) s.playing = 0;
          else {
            if (s.pos >= 0.99) s.pos = 0;
            playVideo(c);
          }
        } else if (b[1] === "back10") s.pos = Math.max(0, s.pos - 10 / secs);
        else if (b[1] === "fwd30") s.pos = Math.min(1, s.pos + 30 / secs);
        else if (b[1] === "vol") {
          s.mute = !s.mute;
          c.toast(s.mute ? "The sound is off." : "The sound is on.");
        } else if (b[1] === "seek" && info.at) s.pos = info.at.px;
        else if (
          b[1] === "knob" &&
          kind === "drag" &&
          info.to === "pv:seek" &&
          info.at
        )
          s.pos = info.at.px;
        return;
      }
      if (b[0] === "pe" || b[0] === "pes") return editAct(c, kind, t, info, b);
      return false;
    },
  });

  function playVideo(c) {
    const s = c.s;
    const mine = (s.playing = Date.now());
    const secs = s.file.secs || 15;
    const tick = () => {
      if (s.playing !== mine) return;
      s.pos = Math.min(1, s.pos + 0.25 / secs);
      if (s.pos >= 1) s.playing = 0;
      c.render();
      if (s.playing === mine) c.later(tick, 250);
    };
    c.later(tick, 250);
  }

  /* ---------- the editor ---------- */
  function openEdit(c, tool) {
    const f = c.s.file;
    c.s.ed = {
      tool,
      crop: [...(f.crop || FULL)],
      spots: (f.spots || []).map((p) => [...p]),
      rot: f.rot || 0,
      menu: false,
    };
  }
  function editView(c) {
    const s = c.s,
      f = s.file,
      e = s.ed;
    const tool = (k, i, label) =>
      `<span class="pe-tool${e.tool === k ? " on" : ""}" data-t="pe:${k}">${i}<small>${label}</small></span>`;
    let photo;
    if (e.tool === "crop") {
      const [l, t, r, bt] = e.crop;
      const P = (x, y) => `left:${x * 100}%;top:${y * 100}%`;
      const inner = `<div class="pe-shade" style="clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 ${t * 100}%,${l * 100}% ${t * 100}%,${l * 100}% ${bt * 100}%,${r * 100}% ${bt * 100}%,${r * 100}% ${t * 100}%,0 ${t * 100}%)"></div><div class="pe-grid" style="left:${l * 100}%;top:${t * 100}%;width:${(r - l) * 100}%;height:${(bt - t) * 100}%"></div>${[
        ["tl", l, t],
        ["tr", r, t],
        ["bl", l, bt],
        ["br", r, bt],
      ]
        .map(
          ([k, x, y]) =>
            `<b class="pe-c ${k}" data-t="pe:c:${k}" data-drag style="${P(x, y)}"></b>`,
        )
        .join("")}`;
      photo = photoHTML(c, f, {
        crop: FULL,
        rot: 0,
        spots: e.spots,
        t: "pe:img",
        inner,
        box: { w: 640, h: 330 },
        cls: "crop",
      });
    } else
      photo = photoHTML(c, f, {
        crop: e.crop,
        rot: e.rot,
        spots: e.spots,
        t: "pe:img",
        erase: e.tool === "erase",
        box: { w: 640, h: 330 },
        cls: e.tool === "erase" ? "erase" : "",
      });
    const side =
      e.tool === "erase"
        ? `<div class="pe-side"><b>Generative erase</b><span>Auto apply <i class="pe-sw on"></i></span><span>Brush size</span><span class="pe-bar"><i></i></span><small>Click a spot of dust to erase it.</small></div>`
        : e.tool === "crop"
          ? `<div class="pe-side"><b>Crop</b><small>Drag a corner of the grid. The darker parts will be removed.</small><span>Aspect ratio: Free</span><span>${I.rotate} Rotate</span></div>`
          : `<div class="pe-side"><b>${esc(e.tool[0].toUpperCase() + e.tool.slice(1))}</b><small>Try Crop or Erase.</small></div>`;
    return `<div class="ph pe"><div class="pe-top"><span>${esc(f.name)}</span><span class="pe-tools">${tool("crop", I.crop, "Crop")}${tool("adjust", I.adjust, "Adjustment")}${tool("filter", I.filter, "Filter")}${tool("markup", I.markup, "Markup")}${tool("erase", I.erase, "Erase")}${tool("background", I.bg, "Background")}</span><span class="ph-save" data-t="pe:save">Save options ▾</span><span class="pe-cancel" data-t="pe:cancel">Cancel</span></div><div class="pe-main"><div class="pe-view">${photo}</div>${side}</div>${e.tool === "erase" ? '<div class="pe-hint">Erasing area or object in the selection.</div>' : ""}</div>`;
  }
  function editAct(c, kind, t, info, b) {
    const s = c.s,
      f = s.file,
      e = s.ed;
    if (!e || !f) return;
    if (b[0] === "pes") {
      if (b[1] === "save") {
        f.crop = e.crop;
        f.spots = e.spots;
        f.rot = e.rot;
        s.ed = null;
        c.toast("Saved. Your photo is changed.");
      } else if (b[1] === "copy") {
        const nf = c.addFile(s.folder, {
          ...f,
          name: f.name,
          crop: e.crop,
          spots: e.spots,
          rot: e.rot,
        });
        s.ed = null;
        s.file = nf;
        c.toast(`Saved as a copy: ${nf.name}.`);
      } else c.toast("The photo is copied.");
      return;
    }
    const k = b[1];
    if (k === "save") {
      c.menuAt(
        t,
        [
          { t: "pes:copy", label: "Save as copy" },
          { t: "pes:save", label: "Save" },
          { t: "pes:clip", label: "Copy to clipboard" },
        ],
        { cls: "dark ph-savem", w: 180 },
      );
      return;
    }
    if (k === "cancel") {
      s.ed = null;
      return;
    }
    if (
      ["crop", "adjust", "filter", "markup", "erase", "background"].includes(k)
    ) {
      e.tool = k;
      return;
    }
    if (k === "spot") {
      e.spots.splice(+b[2], 1);
      if (!e.spots.length) c.toast("The spots are removed from the photo.");
      return;
    }
    if (k === "c" && kind === "drag" && info.to === "pe:img" && info.at) {
      const [l, tp, r, bt] = e.crop;
      const x = info.at.px,
        y = info.at.py,
        m = 0.15;
      if (b[2] === "tl")
        e.crop = [Math.min(x, r - m), Math.min(y, bt - m), r, bt];
      if (b[2] === "tr")
        e.crop = [l, Math.min(y, bt - m), Math.max(x, l + m), bt];
      if (b[2] === "bl")
        e.crop = [Math.min(x, r - m), tp, r, Math.max(y, tp + m)];
      if (b[2] === "br")
        e.crop = [l, tp, Math.max(x, l + m), Math.max(y, tp + m)];
      return;
    }
  }
})();
