// Français · Grade 4 · Leçon 4 « En classe » (Français plus 1, pages 18–19 · Cahier pages 14–15).
// Sources: the teacher's slides « Leçon 4 En classe » (28 Nov): the book and cahier pages, the answers to Parle 1–5 and Cahier ex. 2–8.
// Teacher's slide typos fixed: « regle », « eleves », « Stephanie » → « règle », « élèves », « Stéphanie »; « une gommes » → « une gomme » (Cahier ex. 6).
// Left out: Cahier p. 14 ex. 1 (listening, no transcript).
// Unverified (no key): Cahier p. 14 ex. 3, the eraser (« C’est une gomme. »). Cahier p. 15 ex. 6 is an open question: the teacher's model answer is built.
// Pictures: img/lesson-4/<name>.jpg, or "lesson-2/fouad" (another lesson), or emoji.
(function () {
  // a school thing → [English, Українська, العربية, Arabic "f" = هذه]
  const PH = {
    "un cartable": ["a school bag", "портфель", "حقيبة مدرسية", "f"],
    "deux cartables": ["two school bags", "два портфелі", "حقيبتان مدرسيتان"],
    "une trousse": ["a pencil case", "пенал", "مقلمة", "f"],
    "une règle": ["a ruler", "лінійка", "مسطرة", "f"],
    "deux règles": ["two rulers", "дві лінійки", "مسطرتان"],
    "trois règles": ["three rulers", "три лінійки", "ثلاث مساطر"],
    "une gomme": ["an eraser", "гумка", "ممحاة", "f"],
    "deux gommes": ["two erasers", "дві гумки", "ممحاتان"],
    "trois gommes": ["three erasers", "три гумки", "ثلاث ممحاوات"],
    "un crayon": ["a pencil", "олівець", "قلم رصاص"],
    "deux crayons": ["two pencils", "два олівці", "قلما رصاص"],
    "trois crayons": ["three pencils", "три олівці", "ثلاثة أقلام رصاص"],
    "des crayons": ["pencils", "олівці", "أقلام رصاص"],
    "un livre": ["a book", "книжка", "كتاب"],
    "deux livres": ["two books", "дві книжки", "كتابان"],
    "quatre livres": ["four books", "чотири книжки", "أربعة كتب"],
    "4 livres": ["4 books", "4 книжки", "4 كتب"],
    "cinq livres": ["five books", "п’ять книжок", "خمسة كتب"],
    "six livres": ["six books", "шість книжок", "ستة كتب"],
    "un cahier": ["a notebook", "зошит", "دفتر"],
    "deux cahiers": ["two notebooks", "два зошити", "دفتران"],
    "cinq cahiers": ["five notebooks", "п’ять зошитів", "خمسة دفاتر"],
    "six cahiers": ["six notebooks", "шість зошитів", "ستة دفاتر"],
    "sept cahiers": ["seven notebooks", "сім зошитів", "سبعة دفاتر"],
    "7 cahiers": ["7 notebooks", "7 зошитів", "7 دفاتر"],
    "un ordinateur": ["a computer", "комп’ютер", "حاسوب"],
    "deux ordinateurs": ["two computers", "два комп’ютери", "حاسوبان"],
    "un tableau": ["a board", "дошка", "سبورة", "f"],
    "deux stylos": ["two pens", "дві ручки", "قلما حبر"],
    "une copine": ["a friend (a girl)", "подруга", "صديقة", "f"],
    "un chat": ["a cat", "кіт", "قطة", "f"],
  };
  // « Dans la trousse, il y a … »: [English, Українська, العربية]
  const WHERE = {
    "Dans la trousse": ["In the pencil case", "У пеналі", "في المقلمة"],
    "Dans le cartable": [
      "In the school bag",
      "У портфелі",
      "في الحقيبة المدرسية",
    ],
    "En classe": ["In the classroom", "У класі", "في الصف"],
  };
  // « J’ai … », « Fouad a … »: [English, Українська, العربية]
  const WHO = {
    "J’ai": ["I have", "У мене є", "عندي"],
    "Tu as": ["You have", "У тебе є", "عندك"],
    "Il a": ["He has", "У нього є", "عنده"],
    "Elle a": ["She has", "У неї є", "عندها"],
    "Stéphanie a": ["Stéphanie has", "У Стефані є", "ستيفاني عندها"],
    "Fouad a": ["Fouad has", "У Фуада є", "فؤاد عنده"],
    "Alice a": ["Alice has", "В Аліси є", "أليس عندها"],
  };
  const NAMES = {
    // name → [English, Українська, العربية]
    Bouli: ["Bouli", "Булі", "بولي"],
    Alice: ["Alice", "Аліса", "أليس"],
    Fouad: ["Fouad", "Фуад", "فؤاد"],
    Stéphanie: ["Stéphanie", "Стефані", "ستيفاني"],
    Mounir: ["Mounir", "Мунір", "منير"],
  };

  const DICT = {
    "Regarde, Bouli !": ["Look, Bouli!", "Дивись, Булі!", "انظر يا بولي!"],
    "Non, Bouli.": ["No, Bouli.", "Ні, Булі.", "لا يا بولي."],
    "Qu’est-ce qu’il y a dans la trousse ?": [
      "What is in the pencil case?",
      "Що є в пеналі?",
      "ماذا يوجد في المقلمة؟",
    ],
    "Qu’est-ce qu’il y a dans le cartable ?": [
      "What is in the school bag?",
      "Що є в портфелі?",
      "ماذا يوجد في الحقيبة المدرسية؟",
    ],
    "Qu’est-ce qu’il y a en classe ?": [
      "What is in the classroom?",
      "Що є в класі?",
      "ماذا يوجد في الصف؟",
    ],
    "Qu’est-ce que c’est ?": ["What is it?", "Що це?", "ما هذا؟"],
    "Qu’est-ce que tu as ?": [
      "What do you have?",
      "Що в тебе є?",
      "ماذا عندك؟",
    ],
    "Qu’est-ce que Stéphanie a ?": [
      "What does Stéphanie have?",
      "Що є в Стефані?",
      "ماذا عند ستيفاني؟",
    ],
    "Qu’est-ce que Fouad a ?": [
      "What does Fouad have?",
      "Що є у Фуада?",
      "ماذا عند فؤاد؟",
    ],
    "Tu as un frère ?": [
      "Do you have a brother?",
      "У тебе є брат?",
      "هل عندك أخ؟",
    ],
    "Comment tu t’appelles ?": [
      "What is your name?",
      "Як тебе звати?",
      "ما اسمك؟",
    ],
    "Comment il s’appelle ?": [
      "What is his name?",
      "Як його звати?",
      "ما اسمه؟",
    ],
    "Quel âge elle a ?": ["How old is she?", "Скільки їй років?", "كم عمرها؟"],
    "Quel âge tu as ?": ["How old are you?", "Скільки тобі років?", "كم عمرك؟"],
    "Tu as dix ans.": [
      "You are ten years old.",
      "Тобі десять років.",
      "عمرك عشر سنوات.",
    ],
    "Elle a huit ans.": [
      "She is eight years old.",
      "Їй вісім років.",
      "عمرها ثماني سنوات.",
    ],
    "La copine de Stéphanie s’appelle Alice.": [
      "Stéphanie’s friend is called Alice.",
      "Подругу Стефані звати Аліса.",
      "صديقة ستيفاني اسمها أليس.",
    ],
    "Ce sont deux gommes.": [
      "These are two erasers.",
      "Це дві гумки.",
      "هاتان ممحاتان.",
    ],
    "Ce sont deux crayons.": [
      "These are two pencils.",
      "Це два олівці.",
      "هذان قلما رصاص.",
    ],
    "Ce sont deux livres.": [
      "These are two books.",
      "Це дві книжки.",
      "هذان كتابان.",
    ],
    "Ce sont deux cahiers.": [
      "These are two notebooks.",
      "Це два зошити.",
      "هذان دفتران.",
    ],
    "Ce sont deux cartables.": [
      "These are two school bags.",
      "Це два портфелі.",
      "هاتان حقيبتان مدرسيتان.",
    ],
    "Ce sont cinq cahiers.": [
      "These are five notebooks.",
      "Це п’ять зошитів.",
      "هذه خمسة دفاتر.",
    ],
    "Ce sont des crayons.": [
      "These are pencils.",
      "Це олівці.",
      "هذه أقلام رصاص.",
    ],
    "Ce sont des livres.": ["These are books.", "Це книжки.", "هذه كتب."],
    "Ce sont deux élèves.": [
      "These are two pupils.",
      "Це двоє учнів.",
      "هذان تلميذان.",
    ],
    "Une phrase interrogative est une question.": [
      "An interrogative sentence is a question.",
      "Питальне речення — це запитання.",
      "الجملة الاستفهامية هي سؤال.",
    ],
    // the words of the Phonétique (p. 19) and the cards
    "un bébé": ["a baby", "немовля", "طفل رضيع"],
    "j’ai": ["I have", "у мене є", "عندي"],
    et: ["and", "і", "و"],
    "un frère": ["a brother", "брат", "أخ"],
    "elle s’appelle": ["her name is", "її звати", "اسمها"],
    "c’est": ["it is", "це", "هذا"],
    Mounir: ["Mounir", "Мунір", "منير"],
    Bouli: ["Bouli", "Булі", "بولي"],
    "une trousse": PH["une trousse"],
    "un livre": PH["un livre"],
    "une gomme": PH["une gomme"],
    "un tableau": PH["un tableau"],
    "en classe": ["in the classroom", "у класі", "في الصف"],
    "il y a": ["there is / there are", "є", "يوجد"],
  };

  const END = { ".": ".", "!": "!", "?": "?" };
  const arE = (e) => (e === "?" ? "؟" : e);
  // « une règle, deux gommes et deux crayons » → [English, Українська, العربية] or null
  function list(s) {
    const xs = s.split(/, | et /).map((x) => PH[x]);
    if (xs.some((x) => !x)) return null;
    const join = (i, and) =>
      xs.length === 1
        ? xs[0][i]
        : xs
            .slice(0, -1)
            .map((x) => x[i])
            .join(", ") + ` ${and} ${xs[xs.length - 1][i]}`;
    return [
      join(0, "and"),
      join(1, "і"),
      xs.map((x) => x[2]).join(" و"),
      xs[0][0].match(/^an? /) ? "is" : "are",
      xs[0][3],
    ];
  }
  // one sentence → [English, Українська, العربية] or null
  function one(s) {
    let m = s.match(/^(.*?) ?([.!?])$/);
    if (!m) return null;
    const [, b, e] = m;
    let x;
    // « Dans la trousse, il y a trois crayons et deux gommes. »
    if (
      (m = b.match(
        /^(Dans la trousse|Dans le cartable|En classe), il y a (.+)$/,
      )) &&
      (x = list(m[2]))
    ) {
      const W = WHERE[m[1]];
      return [
        `${W[0]}, there ${x[3]} ${x[0]}${e}`,
        `${W[1]} є ${x[1]}${e}`,
        `${W[2]} ${x[2]}${arE(e)}`,
      ];
    }
    // « J’ai une trousse. », « Alice a un livre et un cahier ! »
    if (
      (m = b.match(
        /^(J’ai|Tu as|Il a|Elle a|Stéphanie a|Fouad a|Alice a) (.+)$/,
      )) &&
      (x = list(m[2]))
    ) {
      const W = WHO[m[1]];
      if (e === "?") return null;
      return [
        `${W[0]} ${x[0]}${e}`,
        `${W[1]} ${x[1]}${e}`,
        `${W[2]} ${x[2]}${arE(e)}`,
      ];
    }
    // « C’est un ordinateur ! », « C’est un livre ? »
    if ((m = b.match(/^C’est (.+)$/)) && PH[m[1]]) {
      const X = PH[m[1]];
      return [
        `It’s ${X[0]}${e}`,
        `Це ${X[1]}${e}`,
        `${X[3] ? "هذه" : "هذا"} ${X[2]}${arE(e)}`,
      ];
    }
    if ((m = b.match(/^(Il|Elle) s’appelle (\S+)$/)) && NAMES[m[2]]) {
      const il = m[1] === "Il",
        n = NAMES[m[2]];
      return [
        `${il ? "His" : "Her"} name is ${n[0]}${e}`,
        `${il ? "Його" : "Її"} звати ${n[1]}${e}`,
        `${il ? "اسمه" : "اسمها"} ${n[2]}${arE(e)}`,
      ];
    }
    return null;
  }

  // Un ou une ? [picture, noun]
  const GENRE = [
    ["regle", "une règle"],
    ["trousse", "une trousse"],
    ["c-gomme", "une gomme"],
    ["cartable", "un cartable"],
    ["cahier", "un cahier"],
    ["ordinateur", "un ordinateur"],
    ["tableau", "un tableau"],
    ["q4-livres", "un livre"],
  ];

  window.LESSON = {
    n: 4,
    grade: 4,
    title: "En classe",
    en: "In the classroom",
    uk: "У класі",
    ar: "في الصف",
    book: "Français plus 1 · pages 18–19 · Cahier pages 14–15",
    cover: "comic",

    // Menu tiles and their pictures. Titles come from MODES in french-lesson.js.
    learn: [
      { k: "story", img: "panel2" },
      { k: "words", img: "cartable" },
      { k: "sound", s: "é", img: "cahier" },
      { k: "sound", s: "è", img: "regle" },
      { k: "rule", img: "interrogative" },
    ],
    play: [
      { k: "listen", img: "trousse" },
      { k: "match", img: "ordinateur" },
      {
        k: "game",
        t: "Un ou une ?",
        en: "A or a? Look at the thing",
        img: "c-gomme",
        items: GENRE.map(([img, w]) => {
          const [a, n] = w.split(" ");
          return {
            type: "mc",
            img,
            q: `___ ${n}`,
            opts: a === "une" ? ["une", "un"] : ["un", "une"],
            two: true,
            full: w,
          };
        }),
      },
      {
        k: "game",
        t: "C’est ou Ce sont ?",
        en: "One thing or more than one?",
        img: "gommes",
        items: [
          ["gommes", "deux gommes"],
          ["trousse", "une trousse"],
          ["eleves", "deux élèves"],
          ["ordinateur", "un ordinateur"],
          ["cahiers", "cinq cahiers"],
          ["tableau", "un tableau"],
          ["cartables", "deux cartables"],
          ["cartable", "un cartable"],
        ].map(([img, w]) => {
          const single = /^une? /.test(w);
          return {
            type: "mc",
            img,
            q: `___ ${w}.`,
            opts: single ? ["C’est", "Ce sont"] : ["Ce sont", "C’est"],
            two: true,
            full: `${single ? "C’est" : "Ce sont"} ${w}.`,
          };
        }),
      },
      { k: "bword", img: "crayons" },
      { k: "bsent", img: "panel3" },
      { k: "ilelle", img: "lesson-2/stephanie" },
    ],

    // The people of the story.
    people: [
      {
        fr: "Mounir",
        img: "lesson-3/mounir",
        g: "il",
        en: "Mounir",
        uk: "Мунір",
        ar: "منير",
      },
      {
        fr: "Fouad",
        img: "lesson-2/fouad",
        g: "il",
        say: "Il s’appelle Fouad. Il a un cartable.",
        en: "Fouad: he has a school bag",
        uk: "Фуад: у нього є портфель",
        ar: "فؤاد: عنده حقيبة مدرسية",
      },
      {
        fr: "Alice",
        img: "lesson-2/alice",
        g: "elle",
        say: "Elle s’appelle Alice. Elle a un livre et un cahier.",
        en: "Alice: she has a book and a notebook",
        uk: "Аліса: у неї є книжка і зошит",
        ar: "أليس: عندها كتاب ودفتر",
      },
      {
        fr: "Stéphanie",
        img: "lesson-2/stephanie",
        g: "elle",
        say: "Elle s’appelle Stéphanie. Elle a une trousse.",
        en: "Stéphanie: she has a pencil case",
        uk: "Стефані: у неї є пенал",
        ar: "ستيفاني: عندها مقلمة",
      },
      {
        fr: "Bouli",
        img: "lesson-2/bouli",
        g: "il",
        en: "Bouli, the little alien",
        uk: "Булі, маленький інопланетянин",
        ar: "بولي، الكائن الفضائي الصغير",
      },
    ],

    // Words & phrases (flash cards): the school things of pages 18–19.
    phrases: [
      ...[
        ["un cartable", "cartable"],
        ["deux cartables", "cartables"],
        ["une trousse", "trousse"],
        ["une règle", "regle"],
        ["une gomme", "c-gomme"],
        ["deux gommes", "gommes"],
        ["deux crayons", "crayons"],
        ["des crayons", "q5-crayons"],
        ["un cahier", "cahier"],
        ["cinq cahiers", "cahiers"],
        ["deux livres", "q5-livres"],
        ["six livres", "livres"],
        ["un ordinateur", "ordinateur"],
        ["un tableau", "tableau"],
      ].map(([fr, img]) => ({
        fr,
        img,
        en: PH[fr][0],
        uk: PH[fr][1],
        ar: PH[fr][2],
      })),
      {
        fr: "deux élèves",
        img: "eleves",
        en: "two pupils",
        uk: "двоє учнів",
        ar: "تلميذان",
      },
      {
        fr: "en classe",
        img: "ph-classe",
        en: "in the classroom",
        uk: "у класі",
        ar: "في الصف",
      },
      {
        fr: "il y a",
        img: "p1",
        en: "there is / there are",
        uk: "є",
        ar: "يوجد",
      },
      {
        fr: "Qu’est-ce que c’est ?",
        img: "panel3",
        en: "What is it?",
        uk: "Що це?",
        ar: "ما هذا؟",
      },
      {
        fr: "Qu’est-ce qu’il y a dans la trousse ?",
        img: "panel2",
        en: "What is in the pencil case?",
        uk: "Що є в пеналі?",
        ar: "ماذا يوجد في المقلمة؟",
      },
    ],

    // The story (page 18, the Lis text), then « Des phrases pour parler ».
    story: [
      {
        img: "panel1",
        lines: [
          { who: "Mounir", fr: "Fouad a un cartable !" },
          { who: "Mounir", fr: "Alice a un livre et un cahier !" },
        ],
      },
      {
        img: "panel2",
        lines: [
          { who: "Stéphanie", fr: "Regarde, Bouli ! J’ai une trousse." },
          { who: "Bouli", fr: "Qu’est-ce qu’il y a dans la trousse ?" },
          {
            who: "Stéphanie",
            fr: "Dans la trousse, il y a trois crayons et deux gommes.",
          },
        ],
      },
      {
        img: "panel3",
        lines: [
          { who: "Bouli", fr: "Qu’est-ce que c’est ? C’est un livre ?" },
          { who: "Mira", fr: "Non, Bouli. C’est un ordinateur !" },
        ],
      },
      {
        img: "ph-cartable",
        title: "Des phrases pour parler",
        lines: [
          { who: "", fr: "Qu’est-ce qu’il y a dans le cartable ?" },
          { who: "", fr: "Dans le cartable, il y a une règle et un cahier." },
        ],
      },
      {
        img: "ph-classe",
        title: "Des phrases pour parler",
        lines: [
          { who: "", fr: "Qu’est-ce qu’il y a en classe ?" },
          { who: "", fr: "En classe, il y a un tableau et un ordinateur." },
        ],
      },
    ],

    // Phonétique (page 19): [e] and [ɛ]
    sounds: [
      {
        s: "é",
        ipa: "[e]",
        intro: "Le son é, comme Stéphanie.",
        hear: "é… é… Stéphanie, un bébé, deux élèves",
        img: "phonetique",
        words: ["Stéphanie", "un bébé", "deux élèves"],
        pics: { "un bébé": "lesson-2/michou", "un livre": "q4-livres" },
        not: [
          "une trousse",
          "un livre",
          "Bouli",
          "Mounir",
          "une gomme",
          "un tableau",
        ],
      },
      {
        s: "è",
        ipa: "[ɛ]",
        intro: "Le son è, comme une règle.",
        hear: "è… è… un frère, une règle",
        img: "phonetique",
        words: ["un frère", "une règle", "trois règles"],
        pics: {
          "un frère": "lesson-3/panel4",
          "trois règles": "q4-regles",
          "un livre": "q4-livres",
        },
        not: [
          "une trousse",
          "un livre",
          "Bouli",
          "Mounir",
          "une gomme",
          "un tableau",
        ],
      },
    ],

    // La phrase interrogative (page 19): a capital letter at the start, ? at the end.
    rule: {
      t: "La phrase interrogative",
      en: "The question",
      img: "interrogative",
      fr: "Une phrase interrogative est une question.",
      groups: [
        {
          t: "La phrase interrogative ( ? )",
          en: "A capital letter at the start, a question mark at the end",
          lines: [
            "Qu’est-ce que tu as ?",
            "Tu as un frère ?",
            "Qu’est-ce qu’il y a dans la trousse ?",
            "Comment tu t’appelles ?",
            "Qu’est-ce que c’est ?",
            "Quel âge elle a ?",
          ],
        },
      ],
      games: [
        { t: "❓ Interrogative ?", x: "interro" },
        { t: "✍️ Q… ?", x: "complete" },
      ],
    },

    // Sentences for "Build the sentence" (picture + sentence)
    sentences: [
      { fr: "Fouad a un cartable !", img: "panel1" },
      { fr: "J’ai une trousse.", img: "panel2" },
      { fr: "Qu’est-ce que c’est ?", img: "panel3" },
      { fr: "C’est un ordinateur.", img: "ordinateur" },
      { fr: "Qu’est-ce qu’il y a dans la trousse ?", img: "p1" },
      { fr: "C’est une règle.", img: "regle" },
      { fr: "Ce sont deux gommes.", img: "gommes" },
      { fr: "C’est un cahier.", img: "cahier" },
      { fr: "Ce sont deux livres.", img: "q5-livres" },
      { fr: "C’est un tableau.", img: "tableau" },
      { fr: "Qu’est-ce qu’il y a en classe ?", img: "ph-classe" },
      {
        fr: "Dans le cartable, il y a une règle et un cahier.",
        img: "ph-cartable",
      },
    ],

    // Words for "Build the word"
    build: [
      { fr: "cartable", img: "cartable" },
      { fr: "trousse", img: "trousse" },
      { fr: "livre", img: "q4-livres" },
      { fr: "cahier", img: "cahier" },
      { fr: "règle", img: "regle" },
      { fr: "gomme", img: "c-gomme" },
      { fr: "crayon", img: "crayons" },
      { fr: "tableau", img: "tableau" },
      { fr: "ordinateur", img: "ordinateur" },
      { fr: "classe", img: "ph-classe" },
    ],

    // School exercises (book, cahier). One menu tile per section.
    exercises: [
      {
        k: "parle",
        t: "Qu’est-ce qu’il y a… ?",
        en: "Count the things and choose",
        ic: "🗣️",
        img: "p1",
        from: "Livre p. 19 · Parle 1, 2 et 3",
        keep: true,
        items: [
          [
            "p1",
            "Qu’est-ce qu’il y a dans la trousse ?",
            "Dans la trousse, il y a ",
            [
              "une règle, deux gommes et deux crayons",
              "une règle, trois gommes et deux crayons",
              "deux règles, deux gommes et un crayon",
            ],
          ],
          [
            "p2",
            "Qu’est-ce qu’il y a dans le cartable ?",
            "Dans le cartable, il y a ",
            [
              "six livres, cinq cahiers, un crayon et une trousse",
              "cinq livres, six cahiers, un crayon et une trousse",
              "six livres, cinq cahiers, deux crayons et une trousse",
            ],
          ],
          [
            "p3",
            "Qu’est-ce qu’il y a en classe ?",
            "En classe, il y a ",
            [
              "deux cartables, un ordinateur et un tableau",
              "un cartable, un ordinateur et un tableau",
              "deux cartables, deux ordinateurs et un tableau",
            ],
          ],
        ].map(([img, q, a, opts]) => ({
          type: "mc",
          img,
          q,
          opts: opts.map((o) => `${a}${o}.`),
        })),
      },
      {
        k: "tuas",
        t: "Qu’est-ce que tu as ? Qu’est-ce que Stéphanie a ?",
        en: "Say what you have, what Stéphanie has",
        ic: "🗣️",
        img: "q4-trousse",
        from: "Livre p. 19 · Parle 4",
        keep: true,
        items: [
          [
            "q4-regles",
            "J’ai trois règles.",
            "J’ai deux règles.",
            "J’ai trois gommes.",
          ],
          [
            "cartable",
            "Stéphanie a un cartable.",
            "Stéphanie a deux cartables.",
            "Stéphanie a une trousse.",
          ],
          [
            "q4-trousse",
            "J’ai une trousse et une règle.",
            "J’ai une trousse et une gomme.",
            "J’ai une règle.",
          ],
          [
            "cahier",
            "Stéphanie a un cahier.",
            "Stéphanie a un livre.",
            "Stéphanie a deux cahiers.",
          ],
          [
            "q4-livres",
            "J’ai deux livres.",
            "J’ai deux cahiers.",
            "J’ai un livre.",
          ],
        ].map(([img, ...opts]) => ({
          type: "mc",
          img,
          q: opts[0].startsWith("J’")
            ? "Qu’est-ce que tu as ?"
            : "Qu’est-ce que Stéphanie a ?",
          opts,
        })),
      },
      {
        k: "cest",
        t: "Qu’est-ce que c’est ?",
        en: "C’est … (one) or Ce sont … (more)",
        ic: "🗣️",
        img: "q5-ordinateur",
        from: "Livre p. 19 · Parle 5",
        keep: true,
        items: [
          [
            "q5-gommes",
            "Ce sont deux gommes.",
            "C’est une gomme.",
            "Ce sont deux crayons.",
          ],
          [
            "trousse",
            "C’est une trousse.",
            "C’est un cartable.",
            "C’est une règle.",
          ],
          [
            "q5-livres",
            "Ce sont deux livres.",
            "Ce sont deux cahiers.",
            "C’est un livre.",
          ],
          [
            "q5-crayons",
            "Ce sont des crayons.",
            "C’est un crayon.",
            "Ce sont des livres.",
          ],
          [
            "q5-ordinateur",
            "C’est un ordinateur.",
            "C’est un tableau.",
            "C’est un cahier.",
          ],
        ].map(([img, ...opts]) => ({
          type: "mc",
          img,
          q: "Qu’est-ce que c’est ?",
          opts,
        })),
      },
      {
        k: "lis",
        t: "Lis. Entoure ce qui est vrai.",
        en: "Read, then choose what is true",
        ic: "📖",
        img: "lesson-2/alice",
        from: "Cahier p. 14 ex. 2",
        keep: true,
        text: {
          img: "lesson-2/alice",
          lines: [
            "Stéphanie a une copine. Elle s’appelle Alice. Elle a huit ans. Alice a un cartable.",
            "Dans le cartable, il y a une trousse, quatre livres et sept cahiers.",
          ],
        },
        items: [
          {
            type: "mc",
            emoji: "👧👧",
            q: "La ___ de Stéphanie s’appelle Alice.",
            opts: ["copine", "sœur"],
            two: true,
            full: "La copine de Stéphanie s’appelle Alice.",
          },
          {
            type: "mc",
            img: "cartable",
            q: "___ a un cartable.",
            opts: ["Alice", "Stéphanie"],
            two: true,
            full: "Alice a un cartable.",
          },
          {
            type: "mc",
            emoji: "🎒📚",
            q: "Dans ___, il y a quatre livres et sept cahiers.",
            opts: ["le cartable", "la trousse"],
            two: true,
            full: "Dans le cartable, il y a quatre livres et sept cahiers.",
          },
          {
            type: "fill",
            emoji: "🎒📚",
            parts: [
              "Dans le cartable, il y a ",
              ["4", "7"],
              " livres et ",
              ["4", "7"],
              " cahiers.",
            ],
            ans: ["4", "7"],
          },
          {
            type: "fill",
            img: "lesson-2/alice",
            parts: [
              "Alice a quatre ",
              ["livres", "trousses"],
              " et une ",
              ["trousse", "règle"],
              ".",
            ],
            ans: ["livres", "trousse"],
          },
        ],
      },
      {
        k: "dessins",
        t: "Regarde les dessins. Écris.",
        en: "Look at the drawings and write",
        ic: "✍️",
        img: "eleves",
        from: "Cahier p. 14 ex. 3",
        keep: true,
        // unverified: the key has no answer for the eraser
        items: [
          { type: "order", img: "c-regle", fr: "C’est une règle." },
          { type: "order", img: "c-trousse", fr: "C’est une trousse." },
          { type: "order", img: "eleves", fr: "Ce sont deux élèves." },
          { type: "order", img: "c-gomme", fr: "C’est une gomme." },
        ],
      },
      {
        k: "alice",
        t: "Regarde le dessin. Écris.",
        en: "What is in Alice’s school bag?",
        ic: "🎒",
        img: "c-alice",
        from: "Cahier p. 15 ex. 4",
        items: [
          {
            type: "order",
            img: "c-alice",
            q: "Alice a un cartable. Qu’est-ce qu’il y a dans le cartable ?",
            fr: "Dans le cartable, il y a une trousse, une règle, un livre, deux crayons et trois gommes.",
            cards: [
              "Dans le cartable,",
              "il y a",
              "une trousse,",
              "une règle,",
              "un livre,",
              "deux crayons",
              "et",
              "trois gommes.",
            ],
          },
        ],
      },
      {
        k: "fouad",
        t: "Regarde le dessin. Écris.",
        en: "What does Fouad have?",
        ic: "💻",
        img: "c-fouad",
        from: "Cahier p. 15 ex. 5",
        items: [
          {
            type: "order",
            img: "c-fouad",
            q: "Qu’est-ce que Fouad a ?",
            fr: "Fouad a un cartable, un cahier et un ordinateur.",
            cards: [
              "Fouad a",
              "un cartable,",
              "un cahier",
              "et",
              "un ordinateur.",
            ],
          },
        ],
      },
      {
        k: "trousse",
        t: "Tu as une trousse. Qu’est-ce qu’il y a dans la trousse ?",
        en: "The teacher’s model answer",
        ic: "✏️",
        img: "trousse",
        from: "Cahier p. 15 ex. 6",
        items: [
          {
            type: "order",
            emoji: "✏️🧽🖊️🖊️📏",
            q: "Tu as une trousse. Qu’est-ce qu’il y a dans la trousse ?",
            fr: "Dans la trousse, il y a un crayon, une gomme, deux stylos et une règle.",
            cards: [
              "Dans la trousse,",
              "il y a",
              "un crayon,",
              "une gomme,",
              "deux stylos",
              "et",
              "une règle.",
            ],
          },
        ],
      },
      {
        k: "interro",
        t: "Écris (I) si la phrase est interrogative.",
        en: "Is it a question?",
        ic: "❓",
        img: "interrogative",
        from: "Cahier p. 15 ex. 7",
        items: [
          {
            fr: "Tu as dix ans.",
            a: false,
            emoji: "🎂",
            x: "No: it tells something and ends with a point.",
          },
          {
            fr: "Quel âge tu as ?",
            a: true,
            emoji: "🎂❓",
            x: "Yes: it asks something and ends with ?",
          },
          {
            fr: "Qu’est-ce qu’il y a en classe ?",
            a: true,
            img: "ph-classe",
            x: "Yes: it asks something and ends with ?",
          },
          {
            fr: "Stéphanie a deux cahiers et une règle.",
            a: false,
            img: "lesson-2/stephanie",
            x: "No: it tells something and ends with a point.",
          },
        ].map((it) => ({
          type: "yn",
          ask: "❓ C’est une phrase interrogative ?",
          ...it,
        })),
      },
      {
        k: "complete",
        t: "Écris. Complète pour avoir une phrase interrogative.",
        en: "Add the capital letter and the right end: ? or .",
        ic: "✍️",
        emoji: "❓",
        from: "Cahier p. 15 ex. 8",
        items: [
          ["", "u’est-ce que tu as ", "Q", "?", "🎒❓"],
          ["lesson-3/mounir", "omment il s’appelle ", "C", "?"],
          ["lesson-2/alice", "uel âge elle a ", "Q", "?"],
          // the parent's note: this one tells something, so it ends with a point
          ["lesson-2/minou", "’est un chat ", "C", "."],
        ].map(([img, rest, a, end, emoji]) => ({
          type: "fill",
          ...(img ? { img } : { emoji }),
          parts: [["Q", "C"], rest, ["?", ".", "!"]],
          ans: [a, end],
        })),
      },
    ],

    // Translations: the phrases above, then sentences made from a pattern (one() above).
    dict: DICT,
    auto(fr) {
      const out = [];
      for (const s of fr.match(/[^.!?]+[.!?]*/g) || []) {
        const k = s.trim();
        const t = DICT[k] || DICT[k.replace(/\.$/, "")] || PH[k] || one(k);
        if (!t) return null;
        out.push(t);
      }
      return out.length
        ? [0, 1, 2].map((i) => out.map((t) => t[i]).join(" "))
        : null;
    },
  };
  // a revision page loads several lessons: each one keeps its data here
  (window.FR_DATA = window.FR_DATA || {})[4] = window.LESSON;
})();
