// Français · Grade 4 (Alex) · Mid-term exam revision, Term 2. Engine: shared/topic-quest.js with lang: "fr" (format at the top of that file).
// Sources: the school's exam « Examen de mi-terme », versions A and B (7 December 2026; the parent's photos, quiz/alex/20261212-french-midterm2 and …2b):
//   topics 1–4 follow its order and have every question of both versions;
//   Devoir noté 1 of Term 2 with its Modèle de réponse (20261205): the verb avoir; the parent's list (2026-11-30): what to know by spelling (Dictée);
//   Leçon 3 « Quel âge tu as ? » and Leçon 4 « En classe »: the two reading texts (Cahier p. 8 ex. 2, p. 14 ex. 2) and the pictures.
// Changed for the app: « conjugue », « complète » and « Quel âge il / elle a ? » became choose; the missing letters of a number became the right spelling.
// Made for this page (not from school): the text of Karim, the sums, the topic « Questions », find the mistake, the mini exam with the text of Lina.
// No key for the exam: its answers are worked out from the text, the pictures and the lessons. Sheet typo fixed: « chérif » → « Chérif ».
// Left out: nothing of the exam. The older revision (term-1/french/revision-2) has the lessons' own exercises.
// Pictures: the lessons' (term-1/french/img); img/revision-1 = the two birthday cakes of the exam. The word list is at the end.
(function () {
  const L3 = "../../term-1/french/img/lesson-3/";
  const L4 = "../../term-1/french/img/lesson-4/";
  const EX = "img/revision-1/";

  // the answers and their translations
  const A = {
    ai: ["(I) have", "(я) маю"],
    as: ["(you) have", "(ти) маєш"],
    a: ["(he / she) has", "(він / вона) має"],
    avons: ["(we) have", "(ми) маємо"],
    avez: ["(you, many) have", "(ви) маєте"],
    ont: ["(they) have", "(вони) мають"],
    "J’": ["I", "Я"],
    Tu: ["You", "Ти"],
    Il: ["He", "Він"],
    Nous: ["We", "Ми"],
    Vous: ["You (many)", "Ви"],
    Elles: ["They (girls)", "Вони (дівчата)"],
    Vrai: ["True", "Правда"],
    Faux: ["False", "Неправда"],
    un: ["one", "один"],
    deux: ["two", "два"],
    trois: ["three", "три"],
    quatre: ["four", "чотири"],
    cinq: ["five", "п’ять"],
    six: ["six", "шість"],
    sept: ["seven", "сім"],
    huit: ["eight", "вісім"],
    neuf: ["nine", "дев’ять"],
    dix: ["ten", "десять"],
    "3ème": ["3rd", "3-му"],
    "4ème": ["4th", "4-му"],
    "5ème": ["5th", "5-му"],
    Lara: ["Lara", "Лара"],
    Rim: ["Rim", "Рім"],
    Rose: ["Rose", "Роз"],
    Pierre: ["Pierre", "П’єр"],
    Chérif: ["Chérif", "Шеріф"],
    Alain: ["Alain", "Ален"],
    Fouad: ["Fouad", "Фуад"],
    Alice: ["Alice", "Аліса"],
    Mirna: ["Mirna", "Мірна"],
    Stéphanie: ["Stéphanie", "Стефані"],
    Salma: ["Salma", "Сальма"],
    Mona: ["Mona", "Мона"],
    Sami: ["Sami", "Самі"],
    Omar: ["Omar", "Омар"],
    Lina: ["Lina", "Ліна"],
    "un frère": ["a brother", "брат"],
    "une sœur": ["a sister", "сестра"],
    "une copine": ["a friend (a girl)", "подруга"],
    "deux sœurs": ["two sisters", "дві сестри"],
    "deux frères": ["two brothers", "два брати"],
    règle: ["ruler", "лінійка"],
    gomme: ["eraser", "гумка"],
    stylo: ["pen", "ручка"],
    crayon: ["pencil", "олівець"],
    livre: ["book", "книжка"],
    cahier: ["notebook", "зошит"],
    trousse: ["pencil case", "пенал"],
    cartable: ["school bag", "портфель"],
    tableau: ["board", "дошка"],
    ordinateur: ["computer", "комп’ютер"],
    livres: ["books", "книжки"],
    cahiers: ["notebooks", "зошити"],
    trousses: ["pencil cases", "пенали"],
    gommes: ["erasers", "гумки"],
    règles: ["rulers", "лінійки"],
    stylos: ["pens", "ручки"],
    "C’est": ["It is (one)", "Це (один предмет)"],
    "Ce sont": ["These are (many)", "Це (багато)"],
    "Il a trois ans.": ["He is three years old.", "Йому три роки."],
    "Il a cinq ans.": ["He is five years old.", "Йому п’ять років."],
    "Il a sept ans.": ["He is seven years old.", "Йому сім років."],
    "Il a six ans.": ["He is six years old.", "Йому шість років."],
    "Il a un an.": ["He is one year old.", "Йому один рік."],
    "Il a dix ans.": ["He is ten years old.", "Йому десять років."],
    "Elle a trois ans.": ["She is three years old.", "Їй три роки."],
    "Elle a quatre ans.": ["She is four years old.", "Їй чотири роки."],
    "Elle a cinq ans.": ["She is five years old.", "Їй п’ять років."],
    "Elle a huit ans.": ["She is eight years old.", "Їй вісім років."],
    "J’ai neuf ans.": ["I am nine years old.", "Мені дев’ять років."],
    "J’ai une trousse.": ["I have a pencil case.", "У мене є пенал."],
    "Il s’appelle Fouad.": ["His name is Fouad.", "Його звати Фуад."],
    "Elle s’appelle Alice.": ["Her name is Alice.", "Її звати Аліса."],
    "C’est un ordinateur.": ["It is a computer.", "Це комп’ютер."],
    "Oui, j’ai un frère.": ["Yes, I have a brother.", "Так, у мене є брат."],
    "Il y a deux gommes.": ["There are two erasers.", "Там дві гумки."],
    "une règle, deux gommes et deux crayons": [
      "a ruler, two erasers and two pencils",
      "лінійка, дві гумки і два олівці",
    ],
    "une règle, trois gommes et un crayon": [
      "a ruler, three erasers and a pencil",
      "лінійка, три гумки й олівець",
    ],
    "deux règles, une gomme et deux crayons": [
      "two rulers, an eraser and two pencils",
      "дві лінійки, гумка і два олівці",
    ],
    "deux cartables, un ordinateur et un tableau": [
      "two school bags, a computer and a board",
      "два портфелі, комп’ютер і дошка",
    ],
    "un cartable, un ordinateur et un tableau": [
      "a school bag, a computer and a board",
      "портфель, комп’ютер і дошка",
    ],
    "deux cartables et deux tableaux": [
      "two school bags and two boards",
      "два портфелі і дві дошки",
    ],
    "un cartable, un cahier et un ordinateur": [
      "a school bag, a notebook and a computer",
      "портфель, зошит і комп’ютер",
    ],
    "un cartable, un livre et une trousse": [
      "a school bag, a book and a pencil case",
      "портфель, книжка і пенал",
    ],
    "un cahier, une règle et une gomme": [
      "a notebook, a ruler and an eraser",
      "зошит, лінійка і гумка",
    ],
    "?": ["a question mark", "знак питання"],
    ".": ["a full stop", "крапка"],
  };

  // a picture: a file (with a /) or emoji
  const pic = (p) => (/\//.test(p) ? { img: p + ".jpg" } : { e: p });
  // a question: q, its translation, the answers (the right one first), why, the picture, the line of the text with the answer
  const mc = (q, tr, o, x, p, at) => ({
    type: "mc",
    q,
    tr,
    o,
    ot: o.map((t) => A[t]),
    x,
    ...pic(p),
    at,
  });
  const tf = (q, tr, yes, x, p, at) =>
    mc(q, tr, yes ? ["Vrai", "Faux"] : ["Faux", "Vrai"], x, p, at);
  const build = (q, tr, a, tra, p, more) => ({
    type: "build",
    q,
    tr,
    a,
    tra,
    more,
    ...pic(p),
  });
  const ORDER = [
    "Mets les mots en ordre.",
    ["Put the words in order.", "Постав слова в правильному порядку."],
  ];
  const means = (...p) => ({
    type: "match",
    q: "Relie le mot et son sens.",
    tr: ["Match the word and its meaning.", "З’єднай слово і його значення."],
    p: p.map((w) => ["", ...w]),
  });
  const pairs = (...p) => ({
    type: "match",
    q: "Relie.",
    tr: ["Match.", "З’єднай."],
    p: p.map((w) => ["", ...w]),
  });
  const text = (t, ...parts) => ({
    t,
    parts: parts.map(([p, ...lines]) => ({ ...pic(p), lines })),
  });
  // a text and its words: one card, one star
  const reading = (n, t, tr, X, items, ...words) => {
    const g = { n: "Text " + n, t, tr };
    return [
      {
        k: "text" + n,
        ic: "📖",
        t: "Story",
        how: "Read, then answer",
        g,
        keep: true,
        text: X,
        items,
      },
      {
        k: "words" + n,
        ic: "🔤",
        t: "Words",
        how: "Match the meanings",
        g,
        items: words.map((w) => means(...w)),
      },
    ];
  };

  /* ---------- 1 · the reading texts ---------- */
  const RENE = text(
    "René",
    [
      "👦👋",
      [
        "Bonjour, je m’appelle René.",
        "Hello, my name is René.",
        "Привіт, мене звати Рене.",
      ],
      [
        "J’ai sept ans et je suis en 4ème primaire.",
        "I am seven years old and I am in Grade 4.",
        "Мені сім років, і я в 4-му класі.",
      ],
    ],
    [
      "👨👩👦👦👧",
      [
        "Mon père s’appelle Chérif et ma mère s’appelle Madeleine.",
        "My father’s name is Chérif and my mother’s name is Madeleine.",
        "Мого тата звати Шеріф, а маму — Мадлен.",
      ],
      [
        "J’ai un frère et une sœur.",
        "I have a brother and a sister.",
        "У мене є брат і сестра.",
      ],
      [
        "Mon frère s’appelle Pierre, il a dix ans.",
        "My brother’s name is Pierre, he is ten years old.",
        "Мого брата звати П’єр, йому десять років.",
      ],
      [
        "Ma sœur s’appelle Rose, elle a 2 ans.",
        "My sister’s name is Rose, she is 2 years old.",
        "Мою сестру звати Роз, їй 2 роки.",
      ],
    ],
    [
      "⚽📺❤️",
      [
        "Je joue avec Rose au ballon",
        "I play ball with Rose",
        "Я граю з Роз у м’яч",
      ],
      [
        "et je regarde la télévision avec Pierre.",
        "and I watch television with Pierre.",
        "і дивлюся телевізор із П’єром.",
      ],
      ["J’aime ma famille.", "I love my family.", "Я люблю свою родину."],
    ],
  );
  const WISSAM = text("Wissam, Mirna et Fouad", [
    "👦👦",
    [
      "Alain a un frère. Il s’appelle Wissam.",
      "Alain has a brother. His name is Wissam.",
      "В Алена є брат. Його звати Віссам.",
    ],
    ["Il a huit ans.", "He is eight years old.", "Йому вісім років."],
    [
      "Alice a une sœur. Elle s’appelle Mirna.",
      "Alice has a sister. Her name is Mirna.",
      "В Аліси є сестра. Її звати Мірна.",
    ],
    ["Elle a six ans.", "She is six years old.", "Їй шість років."],
    [
      "Fouad a trois copains et deux copines.",
      "Fouad has three friends (boys) and two friends (girls).",
      "У Фуада троє друзів і дві подруги.",
    ],
  ]);
  const BAG = text("Le cartable d’Alice", [
    "../../term-1/french/img/lesson-2/alice",
    [
      "Stéphanie a une copine.",
      "Stéphanie has a friend (a girl).",
      "У Стефані є подруга.",
    ],
    [
      "Elle s’appelle Alice. Elle a huit ans.",
      "Her name is Alice. She is eight years old.",
      "Її звати Аліса. Їй вісім років.",
    ],
    ["Alice a un cartable.", "Alice has a school bag.", "В Аліси є портфель."],
    [
      "Dans le cartable, il y a une trousse, quatre livres et sept cahiers.",
      "In the school bag, there is a pencil case, four books and seven notebooks.",
      "У портфелі є пенал, чотири книжки і сім зошитів.",
    ],
  ]);
  const KARIM = text(
    "Karim",
    [
      "👦🎒",
      [
        "Bonjour, je m’appelle Karim.",
        "Hello, my name is Karim.",
        "Привіт, мене звати Карім.",
      ],
      [
        "J’ai neuf ans et je suis en 4ème primaire.",
        "I am nine years old and I am in Grade 4.",
        "Мені дев’ять років, і я в 4-му класі.",
      ],
      [
        "Mon père s’appelle Sami et ma mère s’appelle Mona.",
        "My father’s name is Sami and my mother’s name is Mona.",
        "Мого тата звати Самі, а маму — Мона.",
      ],
    ],
    [
      "👧👦🐱",
      [
        "J’ai une sœur et un frère.",
        "I have a sister and a brother.",
        "У мене є сестра і брат.",
      ],
      [
        "Ma sœur s’appelle Salma, elle a cinq ans.",
        "My sister’s name is Salma, she is five years old.",
        "Мою сестру звати Сальма, їй п’ять років.",
      ],
      [
        "Mon frère s’appelle Omar, il a dix ans.",
        "My brother’s name is Omar, he is ten years old.",
        "Мого брата звати Омар, йому десять років.",
      ],
      [
        "Je joue avec Omar et je regarde la télévision avec Salma.",
        "I play with Omar and I watch television with Salma.",
        "Я граю з Омаром і дивлюся телевізор із Сальмою.",
      ],
    ],
  );
  const LINA = text("Lina", [
    "👧🎒",
    [
      "Bonjour, je m’appelle Lina. J’ai huit ans.",
      "Hello, my name is Lina. I am eight years old.",
      "Привіт, мене звати Ліна. Мені вісім років.",
    ],
    [
      "J’ai deux frères : Sami et Omar.",
      "I have two brothers: Sami and Omar.",
      "У мене два брати: Самі й Омар.",
    ],
    [
      "Sami a dix ans et Omar a trois ans.",
      "Sami is ten years old and Omar is three years old.",
      "Самі десять років, а Омару три роки.",
    ],
    [
      "Dans le cartable, j’ai un livre et une trousse.",
      "In the school bag, I have a book and a pencil case.",
      "У портфелі в мене книжка і пенал.",
    ],
  ]);

  const lire = [
    ...reading(
      1,
      "René",
      ["The text of the exam", "Текст з іспиту"],
      RENE,
      [
        mc(
          "René a ___ ans.",
          ["René is … years old.", "Рене … років."],
          ["sept", "huit", "neuf"],
          ["René says: « J’ai sept ans ».", "Рене каже: « J’ai sept ans »."],
          "👦🎂",
          1,
        ),
        mc(
          "La sœur de René s’appelle ___ .",
          ["René’s sister’s name is ….", "Сестру Рене звати …."],
          ["Rose", "Lara", "Rim"],
          [
            "« Ma sœur s’appelle Rose ».",
            "У тексті: « Ma sœur s’appelle Rose ».",
          ],
          "👧",
          5,
        ),
        mc(
          "René est en ___ primaire.",
          ["René is in Grade ….", "Рене в … класі."],
          ["4ème", "5ème", "3ème"],
          [
            "« Je suis en 4ème primaire ».",
            "У тексті: « Je suis en 4ème primaire ».",
          ],
          "🏫",
          1,
        ),
        tf(
          "René joue avec Pierre au ballon.",
          ["René plays ball with Pierre.", "Рене грає з П’єром у м’яч."],
          false,
          [
            "False: he plays ball with Rose. With Pierre he watches television.",
            "Неправда: він грає в м’яч із Роз. З П’єром він дивиться телевізор.",
          ],
          "👦⚽",
          6,
        ),
        tf(
          "Rose a 2 ans.",
          ["Rose is 2 years old.", "Роз 2 роки."],
          true,
          ["True: « elle a 2 ans ».", "Правда: « elle a 2 ans »."],
          "👧🎂",
          5,
        ),
        tf(
          "Rose a 3 ans.",
          ["Rose is 3 years old.", "Роз 3 роки."],
          false,
          ["False: Rose is 2.", "Неправда: Роз 2 роки."],
          "👧🎂",
          5,
        ),
        mc(
          "Le frère de René a ___ ans.",
          ["René’s brother is … years old.", "Братові Рене … років."],
          ["dix", "sept", "deux"],
          [
            "« Mon frère s’appelle Pierre, il a dix ans ».",
            "У тексті: « Mon frère s’appelle Pierre, il a dix ans ».",
          ],
          "👦🎂",
          4,
        ),
        mc(
          "Le père de René s’appelle ___ .",
          ["René’s father’s name is ….", "Тата Рене звати …."],
          ["Chérif", "Pierre", "Rose"],
          [
            "« Mon père s’appelle Chérif ».",
            "У тексті: « Mon père s’appelle Chérif ».",
          ],
          "👨",
          2,
        ),
      ],
      [
        ["mon père", "my father", "мій тато"],
        ["ma mère", "my mother", "моя мама"],
        ["mon frère", "my brother", "мій брат"],
        ["ma sœur", "my sister", "моя сестра"],
        ["ma famille", "my family", "моя родина"],
      ],
      [
        ["je joue", "I play", "я граю"],
        ["je regarde", "I watch", "я дивлюся"],
        ["j’aime", "I love", "я люблю"],
        ["je suis", "I am", "я є"],
        ["avec", "with", "з (разом)"],
      ],
    ),
    ...reading(
      2,
      "Wissam, Mirna et Fouad",
      ["Lesson 3, workbook p. 8", "Урок 3, зошит с. 8"],
      WISSAM,
      [
        mc(
          "Le frère de Wissam s’appelle ___ .",
          ["Wissam’s brother’s name is ….", "Брата Віссама звати …."],
          ["Alain", "Fouad", "Mirna"],
          [
            "Alain has a brother, Wissam: so Wissam’s brother is Alain.",
            "В Алена є брат Віссам, отже, брат Віссама — Ален.",
          ],
          "👦👦",
          0,
        ),
        tf(
          "Wissam a six ans.",
          ["Wissam is six years old.", "Віссаму шість років."],
          false,
          [
            "False: Wissam is eight. Mirna is six.",
            "Неправда: Віссаму вісім. Шість років Мірні.",
          ],
          "👦🎂",
          1,
        ),
        mc(
          "Mirna a ___ .",
          ["Mirna has ….", "У Мірни є …."],
          ["une sœur", "un frère", "une copine"],
          [
            "Mirna is Alice’s sister, so Mirna has a sister: Alice.",
            "Мірна — сестра Аліси, отже, у Мірни є сестра: Аліса.",
          ],
          "👧👧",
          2,
        ),
        mc(
          "Mirna a ___ ans.",
          ["Mirna is … years old.", "Мірні … років."],
          ["six", "huit", "dix"],
          ["« Elle a six ans ».", "У тексті: « Elle a six ans »."],
          "👧🎂",
          3,
        ),
        mc(
          "Fouad a ___ copines.",
          ["Fouad has … friends (girls).", "У Фуада … подруги."],
          ["deux", "trois", "quatre"],
          [
            "Trois copains (boys) and deux copines (girls).",
            "Trois copains (хлопці) і deux copines (дівчата).",
          ],
          "👧👧",
          4,
        ),
      ],
      [
        ["un copain", "a friend (a boy)", "друг"],
        ["une copine", "a friend (a girl)", "подруга"],
        ["un frère", "a brother", "брат"],
        ["une sœur", "a sister", "сестра"],
        ["Il a huit ans.", "He is eight.", "Йому вісім років."],
      ],
    ),
    ...reading(
      3,
      "Le cartable d’Alice",
      ["Lesson 4, workbook p. 14", "Урок 4, зошит с. 14"],
      BAG,
      [
        mc(
          "La copine de Stéphanie s’appelle ___ .",
          ["Stéphanie’s friend’s name is ….", "Подругу Стефані звати …."],
          ["Alice", "Mirna", "Rose"],
          ["« Elle s’appelle Alice ».", "У тексті: « Elle s’appelle Alice »."],
          "👧👧",
          1,
        ),
        tf(
          "Stéphanie a huit ans.",
          ["Stéphanie is eight years old.", "Стефані вісім років."],
          false,
          [
            "False: Alice is eight. The text doesn’t say Stéphanie’s age.",
            "Неправда: вісім років Алісі. Про вік Стефані в тексті не сказано.",
          ],
          "👧🎂",
          1,
        ),
        mc(
          "Dans le cartable, il y a quatre ___ .",
          ["In the school bag, there are four …", "У портфелі чотири …"],
          ["livres", "cahiers", "trousses"],
          [
            "Quatre livres and sept cahiers.",
            "Quatre livres — чотири книжки, sept cahiers — сім зошитів.",
          ],
          "🎒📚",
          3,
        ),
        mc(
          "Il y a ___ cahiers.",
          ["There are … notebooks.", "Там … зошитів."],
          ["sept", "quatre", "un"],
          ["« sept cahiers ».", "У тексті: « sept cahiers »."],
          "../../term-1/french/img/lesson-4/cahier",
          3,
        ),
        tf(
          "Dans le cartable, il y a une trousse.",
          ["In the school bag, there is a pencil case.", "У портфелі є пенал."],
          true,
          [
            "True: une trousse, quatre livres et sept cahiers.",
            "Правда: une trousse — пенал.",
          ],
          L4 + "trousse",
          3,
        ),
      ],
      [
        ["un cartable", "a school bag", "портфель"],
        ["dans", "in", "у, в"],
        ["il y a", "there is, there are", "є"],
        ["sept cahiers", "seven notebooks", "сім зошитів"],
        ["quatre livres", "four books", "чотири книжки"],
      ],
    ),
    ...reading(
      4,
      "Karim",
      ["A new text, like in the exam", "Новий текст, як на іспиті"],
      KARIM,
      [
        mc(
          "Karim a ___ ans.",
          ["Karim is … years old.", "Каріму … років."],
          ["neuf", "dix", "cinq"],
          ["Karim says: « J’ai neuf ans ».", "Карім каже: « J’ai neuf ans »."],
          "👦🎂",
          1,
        ),
        mc(
          "La mère de Karim s’appelle ___ .",
          ["Karim’s mother’s name is ….", "Маму Каріма звати …."],
          ["Mona", "Salma", "Sami"],
          [
            "« Ma mère s’appelle Mona ».",
            "У тексті: « ma mère s’appelle Mona ».",
          ],
          "👩",
          2,
        ),
        tf(
          "Karim a deux sœurs.",
          ["Karim has two sisters.", "У Каріма дві сестри."],
          false,
          [
            "False: one sister and one brother.",
            "Неправда: одна сестра й один брат.",
          ],
          "👧👧",
          3,
        ),
        mc(
          "Salma a ___ ans.",
          ["Salma is … years old.", "Сальмі … років."],
          ["cinq", "dix", "neuf"],
          [
            "« Ma sœur s’appelle Salma, elle a cinq ans ».",
            "У тексті: « Ma sœur s’appelle Salma, elle a cinq ans ».",
          ],
          "👧🎂",
          4,
        ),
        tf(
          "Karim joue avec Omar.",
          ["Karim plays with Omar.", "Карім грає з Омаром."],
          true,
          ["True: « Je joue avec Omar ».", "Правда: « Je joue avec Omar »."],
          "👦⚽👦",
          6,
        ),
        mc(
          "Karim regarde la télévision avec ___ .",
          [
            "Karim watches television with ….",
            "Карім дивиться телевізор із ….",
          ],
          ["Salma", "Omar", "Mona"],
          [
            "« Je regarde la télévision avec Salma ».",
            "У тексті: « je regarde la télévision avec Salma ».",
          ],
          "📺",
          6,
        ),
      ],
      [
        ["je m’appelle", "my name is", "мене звати"],
        ["elle a cinq ans", "she is five", "їй п’ять років"],
        ["la télévision", "the television", "телевізор"],
        ["bonjour", "hello", "привіт"],
      ],
    ),
  ];

  /* ---------- 2 · le verbe avoir ---------- */
  // why this form
  const WHY = {
    ai: ["With J’: ai (J’ai).", "З J’ (я): ai (J’ai)."],
    as: ["With Tu: as.", "З Tu (ти): as."],
    a: [
      "With Il, Elle or one name: a.",
      "З Il, Elle (він, вона) або одним іменем: a.",
    ],
    avons: ["With Nous: avons.", "З Nous (ми): avons."],
    avez: ["With Vous: avez.", "З Vous (ви): avez."],
    ont: ["With Ils, Elles: ont.", "З Ils, Elles (вони): ont."],
  };
  const AVOIR = {
    t: ["avoir = to have", "avoir = мати"],
    lines: [
      ["J’ai · I have", "J’ai · у мене є"],
      ["Tu as · you have", "Tu as · у тебе є"],
      ["Il a, Elle a · he has, she has", "Il a, Elle a · у нього є, у неї є"],
      ["Nous avons · we have", "Nous avons · у нас є"],
      ["Vous avez · you have (many people)", "Vous avez · у вас є"],
      ["Ils ont, Elles ont · they have", "Ils ont, Elles ont · у них є"],
      [
        "Age: J’ai huit ans = I am eight.",
        "Вік: J’ai huit ans = мені вісім років.",
      ],
    ],
  };
  const av = (q, tr, o, p) => mc(q, tr, o, WHY[o[0]], p);
  const fix = (s, tr, o, p) => ({
    type: "fix",
    s,
    tr,
    o,
    ot: o.map((t) => A[t]),
    x: WHY[o[0]],
    ...pic(p),
  });
  const RELIE = [
    "a deux sœurs.",
    "ont des amis français.",
    "as soif.",
    "avez mon stylo ?",
  ];
  const avoir = [
    {
      k: "relie",
      ic: "🔗",
      t: "Relie",
      how: "Match the two halves (exam 2A)",
      rule: AVOIR,
      keep: true,
      items: [
        pairs(
          ["Tu", RELIE[2]],
          ["Vous", RELIE[3]],
          ["Elle", RELIE[0]],
          ["Ils", RELIE[1]],
        ),
        pairs(
          ["Vous", RELIE[3]],
          ["Tu", RELIE[2]],
          ["Elles", RELIE[1]],
          ["Il", RELIE[0]],
        ),
      ],
    },
    {
      k: "conj-a",
      ic: "🅰️",
      t: "Conjugue · A",
      how: "Exam 2B, version A",
      rule: AVOIR,
      keep: true,
      items: [
        av(
          "Nous ___ des stylos.",
          ["We have pens.", "У нас є ручки."],
          ["avons", "avez", "ont"],
          "🧒🧒🖊️",
        ),
        av(
          "J’ ___ huit ans.",
          ["I am eight years old.", "Мені вісім років."],
          ["ai", "as", "a"],
          "👦🎂",
        ),
        av(
          "Il ___ un copain.",
          ["He has a friend.", "У нього є друг."],
          ["a", "as", "ai"],
          "👦🤝👦",
        ),
        av(
          "Elles ___ une voiture.",
          ["They have a car.", "У них є машина."],
          ["ont", "a", "avons"],
          "👩👩🚗",
        ),
        av(
          "Tu ___ une trousse ?",
          ["Do you have a pencil case?", "У тебе є пенал?"],
          ["as", "a", "avez"],
          L4 + "trousse",
        ),
        av(
          "Vous ___ des gommes.",
          ["You have erasers.", "У вас є гумки."],
          ["avez", "avons", "ont"],
          L4 + "gommes",
        ),
      ],
    },
    {
      k: "conj-b",
      ic: "🅱️",
      t: "Conjugue · B",
      how: "Exam 2B, version B",
      rule: AVOIR,
      keep: true,
      items: [
        av(
          "Vous ___ des stylos.",
          ["You have pens.", "У вас є ручки."],
          ["avez", "avons", "ont"],
          "🧒🧒🖊️",
        ),
        av(
          "Tu ___ huit ans.",
          ["You are eight years old.", "Тобі вісім років."],
          ["as", "a", "ai"],
          "👉👦🎂",
        ),
        av(
          "Ils ___ un copain.",
          ["They have a friend.", "У них є друг."],
          ["ont", "a", "avez"],
          "👦👦🤝👦",
        ),
        av(
          "Elle ___ une voiture.",
          ["She has a car.", "У неї є машина."],
          ["a", "as", "ont"],
          "👩🚗",
        ),
        av(
          "J’ ___ une trousse.",
          ["I have a pencil case.", "У мене є пенал."],
          ["ai", "a", "as"],
          L4 + "trousse",
        ),
        av(
          "Nous ___ des gommes.",
          ["We have erasers.", "У нас є гумки."],
          ["avons", "avez", "ont"],
          L4 + "gommes",
        ),
      ],
    },
    {
      k: "devoir",
      ic: "🏠",
      t: "Devoir noté",
      how: "The graded homework",
      rule: AVOIR,
      keep: true,
      items: [
        av(
          "Vous ___ une belle classe.",
          ["You have a beautiful classroom.", "У вас гарний клас."],
          ["avez", "avons", "ont"],
          "🏫",
        ),
        av(
          "Nous ___ des stylos bleus.",
          ["We have blue pens.", "У нас є сині ручки."],
          ["avons", "ont", "avez"],
          "🖊️🖊️",
        ),
        av(
          "Tu ___ onze ans.",
          ["You are eleven years old.", "Тобі одинадцять років."],
          ["as", "ai", "a"],
          "🎂",
        ),
        av(
          "Ils ___ des devoirs.",
          ["They have homework.", "У них є домашні завдання."],
          ["ont", "a", "avons"],
          "📚",
        ),
        av(
          "J’ ___ neuf ans.",
          ["I am nine years old.", "Мені дев’ять років."],
          ["ai", "a", "as"],
          "👦🎂",
        ),
      ],
    },
    {
      k: "erreur",
      ic: "🔎",
      t: "Find the mistake",
      how: "Tap the wrong word, then correct it",
      rule: AVOIR,
      items: [
        fix(
          "Nous [avez] un chien.",
          ["We have a dog.", "У нас є собака."],
          ["avons", "ont", "a"],
          "👫🐶",
        ),
        fix(
          "Tu [a] dix ans.",
          ["You are ten years old.", "Тобі десять років."],
          ["as", "ai", "ont"],
          "🎂",
        ),
        fix(
          "Elles [a] des cahiers.",
          ["They have notebooks.", "У них є зошити."],
          ["ont", "as", "avez"],
          "👧👧",
        ),
        fix(
          "Fouad [as] un cartable.",
          ["Fouad has a school bag.", "У Фуада є портфель."],
          ["a", "ont", "ai"],
          L4 + "cartable",
        ),
        fix(
          "Vous [avons] deux livres.",
          ["You have two books.", "У вас є дві книжки."],
          ["avez", "as", "ont"],
          L4 + "q5-livres",
        ),
      ],
    },
  ];

  /* ---------- 3 · dans la trousse, dans le cartable, en classe ---------- */
  const un = (p) => [
    "un " + p + ": the word goes with un.",
    "un " + p + ": слово вживаємо з un.",
  ];
  const une = (p) => [
    "une " + p + ": the word goes with une.",
    "une " + p + ": слово вживаємо з une.",
  ];
  const UNE = {
    t: ["un or une?", "un чи une?"],
    lines: [
      [
        "un: cartable, cahier, livre, crayon, stylo, tableau, ordinateur",
        "un: cartable, cahier, livre, crayon, stylo, tableau, ordinateur (чоловічий рід)",
      ],
      [
        "une: trousse, règle, gomme, classe",
        "une: trousse, règle, gomme, classe (жіночий рід)",
      ],
    ],
  };
  const CEST = {
    t: ["One or many?", "Один чи багато?"],
    lines: [
      [
        "C’est + one thing: C’est un livre.",
        "C’est + один предмет: C’est un livre.",
      ],
      [
        "Ce sont + many things: Ce sont deux livres.",
        "Ce sont + багато: Ce sont deux livres.",
      ],
    ],
  };
  const one = ["One thing: C’est.", "Один предмет: C’est."],
    many = ["More than one: Ce sont.", "Більше ніж один: Ce sont."];
  const choses = [
    {
      k: "images",
      ic: "🖼️",
      t: "Regarde et choisis",
      how: "Look at the picture (exam 3A)",
      keep: true,
      items: [
        mc(
          "Dans la trousse, il y a une ___ .",
          ["In the pencil case, there is a …", "У пеналі є …"],
          ["règle", "gomme", "trousse"],
          une("règle"),
          L4 + "regle",
        ),
        mc(
          "Dans la trousse, il y a une ___ .",
          ["In the pencil case, there is an …", "У пеналі є …"],
          ["gomme", "règle", "trousse"],
          une("gomme"),
          L4 + "c-gomme",
        ),
        mc(
          "Dans la trousse, il y a un ___ .",
          ["In the pencil case, there is a …", "У пеналі є …"],
          ["stylo", "crayon", "cahier"],
          un("stylo"),
          "🖊️",
        ),
        mc(
          "Dans la trousse, il y a un ___ .",
          ["In the pencil case, there is a …", "У пеналі є …"],
          ["crayon", "stylo", "livre"],
          un("crayon"),
          "✏️",
        ),
        mc(
          "Dans le cartable, il y a un ___ .",
          ["In the school bag, there is a …", "У портфелі є …"],
          ["livre", "cahier", "stylo"],
          un("livre"),
          "📕",
        ),
        mc(
          "Dans le cartable, il y a un ___ .",
          ["In the school bag, there is a …", "У портфелі є …"],
          ["cahier", "livre", "crayon"],
          un("cahier"),
          L4 + "cahier",
        ),
        mc(
          "Dans le cartable, il y a une ___ .",
          ["In the school bag, there is a …", "У портфелі є …"],
          ["trousse", "règle", "gomme"],
          une("trousse"),
          L4 + "trousse",
        ),
      ],
    },
    {
      k: "mots",
      ic: "🔤",
      t: "Words",
      how: "Match the meanings",
      items: [
        means(
          ["une trousse", ...A.trousse],
          ["un cartable", ...A.cartable],
          ["un tableau", ...A.tableau],
          ["un ordinateur", ...A.ordinateur],
        ),
        means(
          ["une gomme", ...A.gomme],
          ["une règle", ...A.règle],
          ["un crayon", ...A.crayon],
          ["un stylo", ...A.stylo],
        ),
        means(
          ["un livre", ...A.livre],
          ["un cahier", ...A.cahier],
          ["un élève", "a pupil", "учень"],
          ["en classe", "in the classroom", "у класі"],
        ),
      ],
    },
    {
      k: "genre",
      ic: "🗂️",
      t: "Un ou une ?",
      how: "Put every word in its box",
      rule: UNE,
      items: [
        {
          type: "sort",
          q: "Un ou une ?",
          tr: ["un or une?", "un чи une?"],
          boxes: ["un", "une"],
          w: [
            ["trousse", 1],
            ["livre", 0],
            ["règle", 1],
            ["cartable", 0],
            ["gomme", 1],
            ["stylo", 0],
          ],
          x: [
            "Une trousse, une règle, une gomme; the others go with un.",
            "Une trousse, une règle, une gomme; інші слова — з un.",
          ],
        },
        {
          type: "sort",
          q: "Un ou une ?",
          tr: ["un or une?", "un чи une?"],
          boxes: ["un", "une"],
          w: [
            ["cahier", 0],
            ["classe", 1],
            ["tableau", 0],
            ["sœur", 1],
            ["ordinateur", 0],
            ["crayon", 0],
          ],
          x: [
            "Une classe, une sœur; the others go with un.",
            "Une classe, une sœur; інші слова — з un.",
          ],
        },
      ],
    },
    {
      k: "cest",
      ic: "👀",
      t: "C’est ou Ce sont ?",
      how: "One thing or many?",
      rule: CEST,
      items: [
        mc(
          "___ un ordinateur.",
          ["… a computer.", "… комп’ютер."],
          ["C’est", "Ce sont"],
          one,
          L4 + "ordinateur",
        ),
        mc(
          "___ deux gommes.",
          ["… two erasers.", "… дві гумки."],
          ["Ce sont", "C’est"],
          many,
          L4 + "gommes",
        ),
        mc(
          "___ une trousse.",
          ["… a pencil case.", "… пенал."],
          ["C’est", "Ce sont"],
          one,
          L4 + "trousse",
        ),
        mc(
          "___ des crayons.",
          ["… pencils.", "… олівці."],
          ["Ce sont", "C’est"],
          many,
          L4 + "q5-crayons",
        ),
        mc(
          "___ deux élèves.",
          ["… two pupils.", "… двоє учнів."],
          ["Ce sont", "C’est"],
          many,
          L4 + "eleves",
        ),
        mc(
          "___ un tableau.",
          ["… a board.", "… дошка."],
          ["C’est", "Ce sont"],
          one,
          L4 + "tableau",
        ),
      ],
    },
    {
      k: "ilya",
      ic: "🔢",
      t: "Qu’est-ce qu’il y a ?",
      how: "Look, count and choose",
      items: [
        mc(
          "Qu’est-ce qu’il y a dans la trousse ?",
          ["What is in the pencil case?", "Що є в пеналі?"],
          [
            "une règle, deux gommes et deux crayons",
            "une règle, trois gommes et un crayon",
            "deux règles, une gomme et deux crayons",
          ],
          [
            "Count: 1 ruler, 2 erasers, 2 pencils.",
            "Порахуй: 1 лінійка, 2 гумки, 2 олівці.",
          ],
          L4 + "p1",
        ),
        mc(
          "Qu’est-ce qu’il y a en classe ?",
          ["What is in the classroom?", "Що є в класі?"],
          [
            "deux cartables, un ordinateur et un tableau",
            "un cartable, un ordinateur et un tableau",
            "deux cartables et deux tableaux",
          ],
          [
            "Count: 2 school bags, 1 computer, 1 board.",
            "Порахуй: 2 портфелі, 1 комп’ютер, 1 дошка.",
          ],
          L4 + "p3",
        ),
        mc(
          "Qu’est-ce que Fouad a ?",
          ["What does Fouad have?", "Що є у Фуада?"],
          [
            "un cartable, un cahier et un ordinateur",
            "un cartable, un livre et une trousse",
            "un cahier, une règle et une gomme",
          ],
          [
            "Fouad has a school bag, a notebook and a computer.",
            "У Фуада є портфель, зошит і комп’ютер.",
          ],
          L4 + "c-fouad",
        ),
        mc(
          "Alice a ___ gommes.",
          ["Alice has … erasers.", "В Аліси … гумки."],
          ["trois", "deux", "quatre"],
          [
            "Count the erasers: un, deux, trois.",
            "Порахуй гумки: un, deux, trois.",
          ],
          L4 + "c-alice",
        ),
      ],
    },
  ];

  /* ---------- 4 · l’âge et les nombres ---------- */
  const AGE = {
    t: ["How old?", "Скільки років?"],
    lines: [
      [
        "French says « to have » years: Il a cinq ans.",
        "Французькою вік «мають»: Il a cinq ans.",
      ],
      ["Il = a boy, Elle = a girl", "Il = хлопчик, Elle = дівчинка"],
      [
        "un an (1 year), deux ans, trois ans…",
        "un an (1 рік), deux ans, trois ans…",
      ],
    ],
  };
  const how = (g) =>
    g === "il"
      ? ["Quel âge il a ?", ["How old is he?", "Скільки йому років?"]]
      : ["Quel âge elle a ?", ["How old is she?", "Скільки їй років?"]];
  // the right spelling of a number; the wrong ones have no translation
  const spell = (n, ...o) => ({
    type: "mc",
    q: `Comment on écrit ${n} ?`,
    tr: [`How do we write ${n}?`, `Як пишемо ${n}?`],
    o,
    x: [`${n} = ${o[0]}`, `${n} = ${o[0]} (${A[o[0]][1]})`],
    e: "🔢✍️",
  });
  const N = [
    "un",
    "deux",
    "trois",
    "quatre",
    "cinq",
    "six",
    "sept",
    "huit",
    "neuf",
    "dix",
  ];
  const plus = (a, b) => {
    const r = a + b;
    return mc(
      `${N[a - 1]} et ${N[b - 1]} = ___`,
      [
        `${A[N[a - 1]][0]} and ${A[N[b - 1]][0]} = …`,
        `${A[N[a - 1]][1]} і ${A[N[b - 1]][1]} = …`,
      ],
      [N[r - 1], N[r - 2], N[r] || N[r - 3]],
      [`${a} + ${b} = ${r}`, `${a} + ${b} = ${r} (${A[N[r - 1]][1]})`],
      "➕",
    );
  };
  const nums = (...l) => pairs(...l.map((n) => [String(n), N[n - 1]]));
  const nombres = [
    {
      k: "age",
      ic: "🎂",
      t: "Quel âge il / elle a ?",
      how: "Look at the cake (exam 3B)",
      rule: AGE,
      keep: true,
      items: [
        mc(
          ...how("il"),
          ["Il a cinq ans.", "Il a trois ans.", "Elle a cinq ans."],
          [
            "A boy (Il) and the number 5 on the cake.",
            "Хлопчик (Il), на торті цифра 5.",
          ],
          EX + "age-5",
        ),
        mc(
          ...how("elle"),
          ["Elle a trois ans.", "Elle a cinq ans.", "Il a trois ans."],
          [
            "A girl (Elle) and the number 3 on the cake.",
            "Дівчинка (Elle), на торті цифра 3.",
          ],
          EX + "age-3",
        ),
        mc(
          ...how("elle"),
          ["Elle a quatre ans.", "Elle a huit ans.", "Il a six ans."],
          ["Four candles on the cake.", "На торті чотири свічки."],
          L3 + "c-anniv",
        ),
        mc(
          ...how("il"),
          ["Il a un an.", "Il a dix ans.", "Il a sept ans."],
          ["One candle: un an.", "Одна свічка: un an."],
          L3 + "c-bebe",
        ),
      ],
    },
    {
      k: "ordre",
      ic: "🧩",
      t: "Mets en ordre",
      how: "Build the sentence (exam 3C)",
      rule: AGE,
      keep: true,
      items: [
        build(
          ...ORDER,
          "J’ai neuf ans.",
          ["I am nine years old.", "Мені дев’ять років."],
          L3 + "num-9",
        ),
        build(
          ...ORDER,
          "Alice a dix ans.",
          ["Alice is ten years old.", "Алісі десять років."],
          L3 + "num-10",
        ),
        build(
          ...ORDER,
          "Tu as huit ans.",
          ["You are eight years old.", "Тобі вісім років."],
          L3 + "num-8",
        ),
        build(
          ...ORDER,
          "Fouad a neuf ans.",
          ["Fouad is nine years old.", "Фуаду дев’ять років."],
          L3 + "num-9",
        ),
        build(
          ...ORDER,
          "Il a un frère.",
          ["He has a brother.", "У нього є брат."],
          "👦👦",
          ["as"],
        ),
        build(
          ...ORDER,
          "Nous avons sept ans.",
          ["We are seven years old.", "Нам сім років."],
          L3 + "num-7",
          ["avez"],
        ),
      ],
    },
    {
      k: "lettres",
      ic: "🔡",
      t: "Écris le nombre",
      how: "The right spelling (exam 3D)",
      items: [
        spell(2, "deux", "daix", "doux"),
        spell(3, "trois", "trais", "trous"),
        spell(4, "quatre", "quoitre", "qaitre"),
        spell(5, "cinq", "sinq", "cinc"),
        spell(6, "six", "sis", "cix"),
        spell(7, "sept", "sait", "set"),
        spell(8, "huit", "hait", "uit"),
        spell(9, "neuf", "nauf", "noef"),
        spell(10, "dix", "dis", "dicx"),
      ],
    },
    {
      k: "relie-nombres",
      ic: "🔗",
      t: "1 = un",
      how: "Match the number and the word",
      items: [nums(1, 4, 6, 8, 9), nums(2, 3, 5, 7, 10)],
    },
    {
      k: "calcul",
      ic: "➕",
      t: "Calcule",
      how: "Add in French",
      items: [
        plus(1, 2),
        plus(2, 5),
        plus(4, 4),
        plus(3, 3),
        plus(6, 3),
        plus(5, 5),
        plus(3, 1),
      ],
    },
  ];

  /* ---------- 5 · la phrase interrogative ---------- */
  const Q = {
    t: ["A question", "Питальне речення"],
    lines: [
      [
        "It asks something. It starts with a capital letter and ends with ?",
        "Воно про щось питає. Починається з великої літери, у кінці — ?",
      ],
      ["Quel âge…? = How old…?", "Quel âge…? = Скільки років…?"],
      ["Comment…? = What name…?", "Comment…? = Як (звати)…?"],
      ["Qu’est-ce que…? = What…?", "Qu’est-ce que…? = Що…?"],
    ],
  };
  const asks = [
      "It asks something: a question mark.",
      "Речення питає: знак питання.",
    ],
    tells = ["It tells something: a full stop.", "Речення розповідає: крапка."];
  const phrase = [
    {
      k: "fin",
      ic: "❓",
      t: "? ou .",
      how: "How does the sentence end?",
      rule: Q,
      items: [
        mc(
          "Quel âge tu as ___",
          ["How old are you", "Скільки тобі років"],
          ["?", "."],
          asks,
          "🎂",
        ),
        mc(
          "Tu as dix ans ___",
          ["You are ten years old", "Тобі десять років"],
          [".", "?"],
          tells,
          L3 + "num-10",
        ),
        mc(
          "Qu’est-ce qu’il y a en classe ___",
          ["What is in the classroom", "Що є в класі"],
          ["?", "."],
          asks,
          "🏫",
        ),
        mc(
          "Fouad a un cartable ___",
          ["Fouad has a school bag", "У Фуада є портфель"],
          [".", "?"],
          tells,
          L4 + "cartable",
        ),
        mc(
          "Comment il s’appelle ___",
          ["What is his name", "Як його звати"],
          ["?", "."],
          asks,
          L3 + "mounir",
        ),
        mc(
          "Ce sont deux livres ___",
          ["These are two books", "Це дві книжки"],
          [".", "?"],
          tells,
          L4 + "q5-livres",
        ),
      ],
    },
    {
      k: "reponds",
      ic: "💬",
      t: "Réponds",
      how: "Choose the right answer",
      rule: Q,
      items: [
        mc(
          "Quel âge tu as ?",
          ["How old are you?", "Скільки тобі років?"],
          ["J’ai neuf ans.", "J’ai une trousse.", "Il s’appelle Fouad."],
          ["Quel âge asks about the age.", "Quel âge питає про вік."],
          "🎂",
        ),
        mc(
          "Comment elle s’appelle ?",
          ["What is her name?", "Як її звати?"],
          ["Elle s’appelle Alice.", "Elle a huit ans.", "Il s’appelle Fouad."],
          [
            "Elle: the answer is about a girl, and it is a name.",
            "Elle: відповідь про дівчинку, і це ім’я.",
          ],
          "../../term-1/french/img/lesson-2/alice",
        ),
        mc(
          "Qu’est-ce que c’est ?",
          ["What is it?", "Що це?"],
          ["C’est un ordinateur.", "Il a trois ans.", "J’ai neuf ans."],
          [
            "Qu’est-ce que c’est asks about a thing.",
            "Qu’est-ce que c’est питає про предмет.",
          ],
          L4 + "ordinateur",
        ),
        mc(
          "Qu’est-ce que tu as ?",
          ["What do you have?", "Що в тебе є?"],
          ["J’ai une trousse.", "J’ai neuf ans.", "Elle s’appelle Alice."],
          ["You say the thing that you have.", "Називаємо річ, яка в тебе є."],
          L4 + "trousse",
        ),
        mc(
          "Tu as un frère ?",
          ["Do you have a brother?", "У тебе є брат?"],
          ["Oui, j’ai un frère.", "Il a trois ans.", "C’est un ordinateur."],
          ["The answer is Oui or Non.", "Відповідь: Oui (так) або Non (ні)."],
          "👦👦",
        ),
        mc(
          "Qu’est-ce qu’il y a dans la trousse ?",
          ["What is in the pencil case?", "Що є в пеналі?"],
          ["Il y a deux gommes.", "Il a cinq ans.", "Il s’appelle Fouad."],
          ["Il y a tells what there is.", "Il y a каже, що там є."],
          L4 + "gommes",
        ),
      ],
    },
    {
      k: "question",
      ic: "🧩",
      t: "Build the question",
      how: "Put the words in order",
      rule: Q,
      items: [
        build(
          ...ORDER,
          "Quel âge tu as ?",
          ["How old are you?", "Скільки тобі років?"],
          "🎂❓",
        ),
        build(
          ...ORDER,
          "Quel âge elle a ?",
          ["How old is she?", "Скільки їй років?"],
          "👧🎂",
          ["as"],
        ),
        build(
          ...ORDER,
          "Comment il s’appelle ?",
          ["What is his name?", "Як його звати?"],
          "👦❓",
          ["t’appelles"],
        ),
        build(
          ...ORDER,
          "Qu’est-ce que c’est ?",
          ["What is it?", "Що це?"],
          "👀❓",
        ),
        build(
          ...ORDER,
          "Qu’est-ce que tu as ?",
          ["What do you have?", "Що в тебе є?"],
          "🎒❓",
          ["a"],
        ),
      ],
    },
  ];

  /* ---------- 6 · dictée: the parent's list « by spelling » ---------- */
  const dictee = (n, t, tr, letters, typing) => {
    const g = { n: "Dictée " + n, t, tr },
      items = (type, l) => l.map(([a, en, uk]) => ({ type, a, tra: [en, uk] }));
    return [
      {
        k: "lettres" + n,
        ic: "🔡",
        t: "Letters",
        how: "Build the words",
        g,
        keep: true,
        items: items("letters", letters),
      },
      {
        k: "ecris" + n,
        ic: "⌨️",
        t: "Type",
        how: "Hear and type",
        g,
        keep: true,
        items: items("typing", typing),
      },
    ];
  };
  const VERB = [
    ["J’ai, tu as.", "I have, you have.", "У мене є, у тебе є."],
    ["Il a, elle a.", "He has, she has.", "У нього є, у неї є."],
    ["Nous avons, vous avez.", "We have, you have.", "У нас є, у вас є."],
    [
      "Ils ont, elles ont.",
      "They have (boys), they have (girls).",
      "У них є (хлопці), у них є (дівчата).",
    ],
  ];
  const NUMS = [
    ["un, deux, trois", "one, two, three", "один, два, три"],
    ["quatre, cinq, six", "four, five, six", "чотири, п’ять, шість"],
    ["sept, huit", "seven, eight", "сім, вісім"],
    ["neuf, dix", "nine, ten", "дев’ять, десять"],
  ];
  const dictees = [
    ...dictee(
      1,
      "Le verbe avoir",
      ["The verb avoir", "Дієслово avoir"],
      VERB,
      VERB,
    ),
    ...dictee(
      2,
      "Les nombres de 1 à 10",
      ["The numbers from 1 to 10", "Числа від 1 до 10"],
      NUMS,
      NUMS,
    ),
    // the three sentences are long (13 words): their words are built from letters, the whole sentences typed
    ...dictee(
      3,
      "En classe",
      ["In the classroom", "У класі"],
      [
        [
          "un tableau, un ordinateur",
          "a board, a computer",
          "дошка, комп’ютер",
        ],
        [
          "des cartables, une trousse",
          "school bags, a pencil case",
          "портфелі, пенал",
        ],
        ["des livres, des cahiers", "books, notebooks", "книжки, зошити"],
        ["une gomme, une règle", "an eraser, a ruler", "гумка, лінійка"],
        ["un crayon, un stylo", "a pencil, a pen", "олівець, ручка"],
      ],
      [
        [
          "En classe, il y a un tableau, un ordinateur et des cartables.",
          "In the classroom, there is a board, a computer and school bags.",
          "У класі є дошка, комп’ютер і портфелі.",
        ],
        [
          "Dans le cartable, il y a une trousse, des livres et des cahiers.",
          "In the school bag, there is a pencil case, books and notebooks.",
          "У портфелі є пенал, книжки і зошити.",
        ],
        [
          "Dans la trousse, il y a une gomme, une règle, un crayon et un stylo.",
          "In the pencil case, there is an eraser, a ruler, a pencil and a pen.",
          "У пеналі є гумка, лінійка, олівець і ручка.",
        ],
      ],
    ),
  ];

  /* ---------- 7 · a mini exam: the parts of the real one, new questions, no Help ---------- */
  const withText = (q) => ({ ...q, text: LINA });
  const examen = [
    {
      k: "examen",
      ic: "📝",
      t: "Mini exam",
      how: "15 questions, like the real exam",
      stamps: 2,
      keep: true,
      items: [
        withText(
          mc(
            "Lina a ___ ans.",
            ["Lina is … years old.", "Ліні … років."],
            ["huit", "dix", "trois"],
            ["Lina says: « J’ai huit ans ».", "Ліна каже: « J’ai huit ans »."],
            "👧🎂",
            0,
          ),
        ),
        withText(
          mc(
            "Lina a ___ .",
            ["Lina has ….", "У Ліни є …."],
            ["deux frères", "deux sœurs", "un frère"],
            [
              "« J’ai deux frères : Sami et Omar ».",
              "У тексті: « J’ai deux frères : Sami et Omar ».",
            ],
            "👦👦",
            1,
          ),
        ),
        withText(
          tf(
            "Omar a dix ans.",
            ["Omar is ten years old.", "Омару десять років."],
            false,
            [
              "False: Omar is three, Sami is ten.",
              "Неправда: Омару три роки, а Самі десять.",
            ],
            "👦🎂",
            2,
          ),
        ),
        pairs(
          ["J’", "ai une sœur."],
          ["Nous", "avons un chat."],
          ["Elle", "a six ans."],
          ["Vous", "avez des livres."],
        ),
        av(
          "Tu ___ un ordinateur ?",
          ["Do you have a computer?", "У тебе є комп’ютер?"],
          ["as", "a", "ai"],
          L4 + "ordinateur",
        ),
        av(
          "Elles ___ des crayons.",
          ["They have pencils.", "У них є олівці."],
          ["ont", "a", "avez"],
          L4 + "q5-crayons",
        ),
        av(
          "Mirna ___ six ans.",
          ["Mirna is six years old.", "Мірні шість років."],
          ["a", "as", "ont"],
          "👧🎂",
        ),
        mc(
          "Dans la trousse, il y a deux ___ .",
          ["In the pencil case, there are two …", "У пеналі дві …"],
          ["gommes", "règles", "stylos"],
          ["Deux gommes = two erasers.", "Deux gommes = дві гумки."],
          L4 + "gommes",
        ),
        mc(
          "En classe, il y a un ___ .",
          ["In the classroom, there is a …", "У класі є …"],
          ["tableau", "cartable", "cahier"],
          un("tableau"),
          L4 + "tableau",
        ),
        mc(
          "___ deux cartables.",
          ["… two school bags.", "… два портфелі."],
          ["Ce sont", "C’est"],
          many,
          L4 + "cartables",
        ),
        mc(
          ...how("il"),
          ["Il a trois ans.", "Il a six ans.", "Elle a trois ans."],
          [
            "Three candles: « Il a trois ans ».",
            "Три свічки: « Il a trois ans ».",
          ],
          "👦🎂🕯️🕯️🕯️",
        ),
        build(
          ...ORDER,
          "Vous avez deux livres.",
          ["You have two books.", "У вас є дві книжки."],
          L4 + "q5-livres",
        ),
        build(
          ...ORDER,
          "Quel âge il a ?",
          ["How old is he?", "Скільки йому років?"],
          "👦❓",
        ),
        spell(4, "quatre", "catre", "quate"),
        {
          type: "typing",
          a: "J’ai une trousse et une règle.",
          tra: [
            "I have a pencil case and a ruler.",
            "У мене є пенал і лінійка.",
          ],
        },
      ],
    },
  ];

  window.TOPIC_QUEST = {
    key: "g4fr-t2-mid",
    lang: "fr",
    hub: "../../../index.html",
    back: "All games",
    eyebrow: "Grade 4 French · Mid-term exam, Term 2",
    title: ["French", "Trail"],
    games: { price: 2, secs: 120, bonus: 30 },
    topics: [
      {
        k: "lire",
        ic: "📖",
        t: "Reading",
        sub: "Compréhension",
        c: "cool",
        tasks: lire,
      },
      {
        k: "avoir",
        ic: "✋",
        t: "The verb avoir",
        sub: "J’ai, tu as, il a…",
        c: "ke",
        tasks: avoir,
      },
      {
        k: "choses",
        ic: "🎒",
        t: "School things",
        sub: "La trousse, le cartable, la classe",
        c: "green",
        tasks: choses,
      },
      {
        k: "nombres",
        ic: "🎂",
        t: "Age and numbers",
        sub: "Quel âge ? Un, deux, trois…",
        c: "heat",
        tasks: nombres,
      },
      {
        k: "phrase",
        ic: "❓",
        t: "Questions",
        sub: "La phrase interrogative",
        c: "pe",
        tasks: phrase,
      },
      {
        k: "dictee",
        ic: "✍️",
        t: "Dictation",
        sub: "Dictée",
        c: "other",
        tasks: dictees,
      },
      {
        k: "examen",
        ic: "📝",
        t: "Mini exam",
        sub: "Examen",
        c: "hl",
        tasks: examen,
      },
    ],
    // the words of the page; the ones in A (one word) are taken from there
    gloss: {
      ...Object.fromEntries(
        Object.entries(A).filter(([w]) => /^[\p{L}\d]+’?$/u.test(w)),
      ),
      bonjour: ["hello", "привіт"],
      je: ["I", "я"],
      "m’appelle": ["am called (my name is)", "звати (мене)"],
      "s’appelle": ["is called (his / her name is)", "звати (його / її)"],
      "t’appelles": ["are called (your name is)", "звати (тебе)"],
      "j’ai": ["I have", "у мене є"],
      ans: ["years (old)", "років"],
      an: ["year (old)", "рік"],
      et: ["and", "і"],
      suis: ["am", "є (я)"],
      est: ["is", "є (він / вона)"],
      en: ["in", "у, в"],
      primaire: ["primary school", "початкова школа"],
      mon: ["my", "мій"],
      ma: ["my", "моя"],
      père: ["father", "тато"],
      mère: ["mother", "мама"],
      frère: ["brother", "брат"],
      frères: ["brothers", "брати"],
      sœur: ["sister", "сестра"],
      sœurs: ["sisters", "сестри"],
      une: ["a (one)", "одна"],
      il: ["he", "він"],
      elle: ["she", "вона"],
      ils: ["they (boys)", "вони"],
      elles: ["they (girls)", "вони (дівчата)"],
      joue: ["play / plays", "граю / грає"],
      avec: ["with", "з (разом)"],
      au: ["(play) with the", "у"],
      ballon: ["ball", "м’яч"],
      regarde: ["watch / watches", "дивлюся / дивиться"],
      la: ["the", "(артикль)"],
      le: ["the", "(артикль)"],
      les: ["the", "(артикль)"],
      télévision: ["television", "телевізор"],
      "j’aime": ["I love", "я люблю"],
      famille: ["family", "родина"],
      de: ["of", "(чий? кого?)"],
      des: ["some", "(кілька)"],
      relie: ["match", "з’єднай"],
      mot: ["word", "слово"],
      mots: ["words", "слова"],
      son: ["its", "його"],
      sens: ["meaning", "значення"],
      copain: ["friend (a boy)", "друг"],
      copains: ["friends (boys)", "друзі"],
      copine: ["friend (a girl)", "подруга"],
      copines: ["friends (girls)", "подруги"],
      cartables: ["school bags", "портфелі"],
      "d’Alice": ["of Alice", "Аліси"],
      dans: ["in", "у, в"],
      y: ["there (il y a = there is)", "там (il y a = є)"],
      soif: ["thirst (as soif = are thirsty)", "спрага (as soif = хочеш пити)"],
      amis: ["friends", "друзі"],
      français: ["French", "французькі"],
      voiture: ["car", "машина"],
      belle: ["beautiful", "гарна"],
      classe: ["classroom", "клас"],
      bleus: ["blue", "сині"],
      onze: ["eleven", "одинадцять"],
      devoirs: ["homework", "домашні завдання"],
      chien: ["dog", "собака"],
      chat: ["cat", "кіт"],
      élève: ["pupil", "учень"],
      élèves: ["pupils", "учні"],
      ou: ["or", "чи, або"],
      ce: ["these (ce sont = these are)", "це"],
      sont: ["are", "є (вони)"],
      crayons: ["pencils", "олівці"],
      tableaux: ["boards", "дошки"],
      "qu’est-ce": ["what", "що"],
      "qu’il": ["that it (qu’il y a = there is)", "що (qu’il y a = є)"],
      que: ["that", "що"],
      quel: ["what, which", "який"],
      âge: ["age", "вік"],
      mets: ["put", "постав"],
      ordre: ["order", "порядок"],
      comment: ["how", "як"],
      on: ["we, people", "ми, люди"],
      écrit: ["write / writes", "пише, пишемо"],
      oui: ["yes", "так"],
      "c’est": ["it is", "це"],
      verbe: ["verb", "дієслово"],
      avoir: ["to have", "мати"],
      nombres: ["numbers", "числа"],
      à: ["to", "до"],
      René: ["René (a boy)", "Рене (хлопчик)"],
      Madeleine: ["Madeleine (the mother)", "Мадлен (мама)"],
      Wissam: ["Wissam (a boy)", "Віссам (хлопчик)"],
      Karim: ["Karim (a boy)", "Карім (хлопчик)"],
    },
  };
})();
