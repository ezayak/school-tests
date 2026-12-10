// Dictation Unit 3 Week 2 · English, Grade 4. Source: 20261210-Dictation-Unit3-Week2.pdf (dictation on 15 Dec). Engine: shared/spelling.js.
// The sheet has sentences only: the words are the week's silent-letter spelling words in them (unit3-week2.js, "The 20 spelling words"), one per sentence.
window.SPELLING = {
  title: "Unit 3 · Week 2",
  heading: "Dictation:",
  subtitle: "Grade 4 English · Dictation",
  lang: "en-US", // voice language
  pattern: "Silent letters: wr · kn · mb · bt · gn · h",
  langs: { uk: "Українська", ar: "العربية" },
  items: [
    {
      w: "wrinkle",
      pic: "wrinkle",
      mark: [0, 1],
      tr: { uk: "м'яти, зморшка", ar: "يُجعِّد" },
    },
    {
      w: "answer",
      pic: "answer",
      mark: [3, 1],
      tr: { uk: "відповідати", ar: "يُجيب" },
    },
    {
      w: "knives",
      pic: "knives",
      mark: [0, 1],
      tr: { uk: "ножі", ar: "سكاكين" },
    },
    {
      w: "lambs",
      pic: "lambs",
      mark: [3, 1],
      tr: { uk: "ягнята", ar: "حملان" },
    },
    {
      w: "honor",
      pic: "honor",
      mark: [0, 1],
      tr: { uk: "честь", ar: "شرف" },
    },
    {
      w: "resign",
      pic: "resign",
      mark: [4, 1],
      tr: { uk: "звільнитися (з роботи)", ar: "يستقيل" },
    },
    {
      w: "doubtful",
      pic: "doubtful",
      mark: [3, 1],
      tr: { uk: "малоймовірний, сумнівний", ar: "مشكوك فيه" },
    },
    {
      w: "plumber",
      pic: "plumber",
      mark: [4, 1],
      tr: { uk: "сантехнік", ar: "سبّاك" },
    },
    {
      w: "known",
      pic: "known",
      mark: [0, 1],
      tr: { uk: "відомий", ar: "معروف" },
    },
    {
      w: "hour",
      pic: "hour",
      mark: [0, 1],
      tr: { uk: "година", ar: "ساعة" },
    },
    {
      w: "Try not to wrinkle your shirt.",
      type: "sentence",
      key: "wrinkle",
      pic: "shirt",
      tr: {
        uk: "Намагайся не зім'яти сорочку.",
        ar: "حاول ألّا تُجعِّد قميصك.",
      },
    },
    {
      w: "Can you answer that question?",
      type: "sentence",
      key: "answer",
      pic: "question",
      tr: {
        uk: "Ти можеш відповісти на це питання?",
        ar: "هل تستطيع أن تُجيب عن ذلك السؤال؟",
      },
    },
    {
      w: "We used knives to cut the meat.",
      type: "sentence",
      key: "knives",
      pic: "meat",
      tr: {
        uk: "Ми різали м'ясо ножами.",
        ar: "استعملنا السكاكين لتقطيع اللحم.",
      },
    },
    {
      w: "She has lambs on her farm.",
      type: "sentence",
      key: "lambs",
      pic: "farm",
      tr: {
        uk: "У неї на фермі є ягнята.",
        ar: "عندها حملان في مزرعتها.",
      },
    },
    {
      w: "It was an honor to be chosen.",
      type: "sentence",
      key: "honor",
      pic: "chosen",
      tr: {
        uk: "Бути обраним — це честь.",
        ar: "كان شرفًا أن يتم اختياري.",
      },
    },
    {
      w: "I must resign from my job.",
      type: "sentence",
      key: "resign",
      pic: "job",
      tr: {
        uk: "Я мушу звільнитися з роботи.",
        ar: "يجب أن أستقيل من عملي.",
      },
    },
    {
      w: "It's doubtful that we will win.",
      type: "sentence",
      key: "doubtful",
      pic: "win",
      tr: {
        uk: "Навряд чи ми переможемо.",
        ar: "من المشكوك فيه أن نفوز.",
      },
    },
    {
      w: "A plumber came to fix the pipes.",
      type: "sentence",
      key: "plumber",
      pic: "pipes",
      tr: {
        uk: "Сантехнік прийшов полагодити труби.",
        ar: "جاء سبّاك لإصلاح الأنابيب.",
      },
    },
    {
      w: "What are you known for?",
      type: "sentence",
      key: "known",
      pic: "famous",
      tr: {
        uk: "Чим ти відомий?",
        ar: "بماذا أنت معروف؟",
      },
    },
    {
      w: "The drive took an hour.",
      type: "sentence",
      key: "hour",
      pic: "drive",
      tr: {
        uk: "Поїздка тривала годину.",
        ar: "استغرقت الرحلة بالسيارة ساعة.",
      },
    },
  ],
  hub: "../../term-1/english/index.html",
  pics: ({ em, SKY, G }) => ({
    wrinkle: () =>
      SKY +
      G(150, "wood") +
      `${em(160, 92, 100, "👕")}<path class="st-ink" d="M130 80 q10 -8 20 0 t20 0 t20 0" fill="none"/><path class="st-ink" d="M135 110 q10 -8 20 0 t20 0" fill="none"/>`,
    answer: () =>
      SKY +
      G(150, "wood") +
      `${em(110, 96, 86, "🙋")}${em(230, 70, 44, "💬")}${em(230, 130, 34, "✅")}`,
    knives: () =>
      SKY + G(150, "wood") + `${em(120, 96, 80, "🔪")}${em(200, 96, 80, "🔪")}`,
    lambs: () =>
      SKY +
      G(150, "grass") +
      `${em(110, 110, 76, "🐑")}${em(220, 116, 60, "🐑")}`,
    honor: () =>
      SKY +
      G(150, "grass") +
      `${em(160, 92, 100, "🏅")}${em(260, 44, 30, "✨")}`,
    resign: () =>
      SKY +
      G(150, "wood") +
      `${em(120, 96, 86, "🧑‍💼")}${em(230, 100, 56, "🚪")}${em(270, 50, 30, "👋")}`,
    doubtful: () =>
      SKY +
      G(150, "grass") +
      `${em(150, 92, 100, "🤔")}${em(255, 48, 40, "❓")}`,
    plumber: () =>
      SKY +
      G(150, "wood") +
      `${em(120, 96, 90, "👷")}${em(230, 104, 60, "🔧")}`,
    known: () =>
      SKY +
      G(150, "road") +
      `${em(160, 96, 90, "🌟")}${em(60, 110, 44, "👋")}${em(260, 110, 44, "👋")}`,
    hour: () => SKY + G(150, "wood") + `${em(160, 92, 100, "🕐")}`,
    shirt: () =>
      SKY +
      G(150, "wood") +
      `${em(130, 100, 90, "👔")}${em(240, 70, 40, "🚫")}${em(240, 126, 40, "🙂")}`,
    question: () =>
      SKY +
      G(150, "wood") +
      `${em(80, 100, 70, "🧑‍🏫")}${em(160, 52, 50, "❓")}${em(240, 104, 70, "🙋")}`,
    meat: () =>
      SKY +
      G(150, "wood") +
      `${em(150, 104, 90, "🥩")}${em(250, 84, 56, "🔪")}${em(60, 84, 50, "🍽️")}`,
    farm: () =>
      SKY +
      G(140, "grass") +
      `${em(70, 90, 70, "👩‍🌾")}${em(170, 120, 56, "🐑")}${em(240, 124, 46, "🐑")}${em(260, 60, 60, "🛖")}`,
    chosen: () =>
      SKY +
      G(150, "wood") +
      `${em(150, 100, 90, "🧒")}${em(150, 40, 40, "🏆")}${em(60, 110, 44, "👏")}${em(260, 110, 44, "👏")}`,
    job: () =>
      SKY +
      G(150, "wood") +
      `${em(90, 100, 70, "🧑‍💼")}${em(170, 110, 50, "📄")}${em(250, 100, 60, "🏢")}`,
    win: () =>
      SKY +
      G(150, "grass") +
      `${em(100, 100, 80, "⚽")}${em(220, 90, 70, "🤔")}${em(220, 40, 30, "🏆")}`,
    pipes: () =>
      SKY +
      G(150, "wood") +
      `${em(100, 100, 80, "👷")}${em(200, 104, 56, "🔧")}${em(270, 100, 50, "🚰")}${em(260, 150, 26, "💧")}`,
    famous: () =>
      SKY +
      G(150, "wood") +
      `${em(150, 100, 80, "🧑‍🎤")}${em(250, 60, 40, "❓")}${em(60, 60, 34, "⭐")}`,
    drive: () =>
      SKY +
      G(140, "road") +
      `${em(140, 110, 90, "🚗")}${em(260, 50, 50, "🕐")}`,
  }),
};
