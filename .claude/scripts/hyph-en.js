// Makes shared/hyph-en.js: the US English hyphenation patterns (F. M. Liang's TeX hyphen.tex, as packed for libhyphen)
// for the 🧩 syllables of an English text in shared/text-reader.js.
//   node .claude/scripts/hyph-en.js [/usr/share/liblouis/tables/hyph_en_US.dic]
// The source is the Debian package liblouis-data (the same patterns as LibreOffice's hyph_en_US.dic).
const fs = require("fs");
const path = require("path");
const src = process.argv[2] || "/usr/share/liblouis/tables/hyph_en_US.dic";
const pats = fs
  .readFileSync(src, "latin1")
  .split("\n")
  .slice(1) // the charset line
  .map((l) => l.trim())
  .filter((l) => /^[a-z0-9.]+$/.test(l)); // no settings lines (LEFTHYPHENMIN …), no exceptions with "-"
const out = path.join(__dirname, "../../shared/hyph-en.js");
fs.writeFileSync(
  out,
  `// US English hyphenation patterns (F. M. Liang's TeX hyphen.tex) for the syllables of an English text in shared/text-reader.js.
// Made by .claude/scripts/hyph-en.js from ${path.basename(src)} (liblouis-data); do not edit by hand.
window.HYPH_EN = ${JSON.stringify(pats.join(" "))};
`,
);
console.log(`${pats.length} patterns → ${out}`);
