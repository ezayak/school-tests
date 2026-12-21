// Dictation Unit 3 Week 3 · English, Grade 3. Source: 20261221-dictation-memo-unit3-week3 (2).pdf (dictation on 23 Dec). Engine: shared/spelling.js.
window.SPELLING = {
  title: "Unit 3 · Week 3",
  heading: "Dictation:",
  subtitle: "Grade 3 English · Dictation",
  lang: "en-US", // voice language
  pattern:
    "Vowels with r: like bear (are · air · ear · ere) · like dear (ear · eer · ere)",
  langs: { uk: "Українська", ar: "العربية" },
  items: [
    {
      w: "careful",
      pic: "careful",
      mark: [1, 3],
      tr: { uk: "обережний", ar: "حَذِر" },
    },
    { w: "there", pic: "there", mark: [2, 3], tr: { uk: "там", ar: "هناك" } },
    { w: "here", pic: "here", mark: [1, 3], tr: { uk: "тут", ar: "هنا" } },
    {
      w: "peer",
      pic: "peer",
      mark: [1, 3],
      tr: { uk: "одноліток", ar: "زميل في نفس العمر" },
    },
    { w: "where", pic: "where", mark: [2, 3], tr: { uk: "де", ar: "أين" } },
    {
      w: "gear",
      pic: "gear",
      mark: [1, 3],
      tr: { uk: "шестерня", ar: "تُرس" },
    },
    {
      w: "rear",
      pic: "rear",
      mark: [1, 3],
      tr: { uk: "задня частина", ar: "الجزء الخلفي" },
    },
    { w: "bear", pic: "bear", mark: [1, 3], tr: { uk: "ведмідь", ar: "دُبّ" } },
    {
      w: "dear",
      pic: "dear",
      mark: [1, 3],
      tr: { uk: "дорогий, любий", ar: "عزيز" },
    },
    {
      w: "shared",
      pic: "shared",
      mark: [2, 3],
      tr: { uk: "поділився", ar: "شارَكَ" },
    },
    {
      w: "I have a new pair of shoes.",
      type: "sentence",
      pic: "pair",
      key: "pair",
      tr: { uk: "У мене нова пара взуття.", ar: "عندي حذاء جديد." },
    },
    {
      w: "The baby stared at the clown.",
      type: "sentence",
      pic: "stared",
      key: "stared",
      tr: {
        uk: "Малюк пильно дивився на клоуна.",
        ar: "حدّق الطفل الصغير في المهرّج.",
      },
    },
  ],
  pics: ({ em, SKY, G }) => ({
    // carrying a full glass slowly past a warning sign
    careful: () =>
      SKY +
      G(150, "wood") +
      `${em(130, 98, 92, "🚶")}${em(80, 98, 44, "🥛")}${em(250, 90, 70, "⚠️")}`,
    // far away: the arrow goes to the house
    there: () =>
      SKY +
      G(130, "grass") +
      `${em(50, 118, 80, "🧒")}${em(270, 106, 56, "🏡")}<path class="st-ke" d="M96,112 L226,112" stroke-width="6" marker-end="url(#ah-ke)"/>`,
    // close: the arrow points down to the child's own place
    here: () =>
      SKY +
      G(140, "grass") +
      `<ellipse class="f-hl" cx="160" cy="158" rx="70" ry="14"/>${em(160, 112, 84, "🧒")}<path class="st-ke" d="M160,8 L160,48" stroke-width="7" marker-end="url(#ah-ke)"/>`,
    peer: () =>
      SKY +
      G(150) +
      `${em(115, 100, 92, "👦")}${em(205, 100, 92, "👦🏽")}${em(160, 32, 34, "🎒")}`,
    where: () =>
      SKY +
      G(150, "grass") +
      `${em(90, 100, 84, "🤷")}${em(210, 98, 84, "🗺️")}${em(160, 32, 40, "❓")}`,
    gear: () => SKY + `${em(130, 96, 110, "⚙️")}${em(222, 60, 64, "⚙️")}`,
    // the arrow points to the back of the car (it drives to the left)
    rear: () =>
      SKY +
      G(140, "road") +
      `${em(130, 106, 110, "🚗")}<path class="st-ke" d="M290,106 L206,106" stroke-width="7" marker-end="url(#ah-ke)"/>`,
    bear: () => SKY + G(150, "grass") + `${em(160, 92, 104, "🐻")}`,
    dear: () =>
      SKY + G(150, "wood") + `${em(125, 94, 92, "👵")}${em(220, 90, 66, "💌")}`,
    shared: () =>
      SKY +
      G(150) +
      `${em(66, 100, 80, "👧")}${em(254, 100, 80, "👦")}${em(136, 104, 44, "🍕")}${em(186, 104, 44, "🍕")}`,
    pair: () =>
      SKY +
      G(150, "wood") +
      `${em(110, 106, 84, "👟")}${em(205, 106, 84, "👟")}${em(270, 40, 36, "✨")}`,
    stared: () =>
      SKY +
      G(150) +
      `${em(80, 106, 78, "👶")}${em(236, 92, 96, "🤡")}<path class="st-ink" d="M126,100 L176,96" stroke-width="3" stroke-dasharray="6 6" marker-end="url(#ah-ink)"/>`,
  }),
};
