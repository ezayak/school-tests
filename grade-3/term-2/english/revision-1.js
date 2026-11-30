// English · Grade 3 (Lucas) · Revision for the Mid-term exam of Term 2. Engine: shared/computer-lesson.js (data-subject="English").
// Made from the school's memo «Mid-Term 2 English Exam» (23 Nov 2026, 2 pages), in its order: Unit 2 Week 5 (the 4 words, the poetry words,
// phonics: consonant digraphs th ch sh tch wh, vocabulary strategy: similes, grammar: possessive nouns, poetry and point of view),
// Unit 4 Week 5 (metaphors), Unit 3 Week 2 (present-tense verbs, subject-verb agreement).
// Grade 3 English has no lesson files yet (only dictations), so there is nothing to ref: every exercise is built here from the booklets:
// Classwork booklet T2 (7 Nov 2026) pp. 2–26 and Homework booklet T2 (7 Nov 2026) pp. 2–18, every task in the booklets' order,
// plus the extra pages the parent ticked: the reading text «A Journey Through Space» (Classwork pp. 19–21) and the
// Long Vowels Graded Homework (16 Nov 2026). Pictures: img/revision-1/ (Classwork pp. 11 and 13), scenes and emoji everywhere else.
// No school key: the answers are from the rules printed in the booklets; open answers (point of view, poem questions,
// your own sentence) are models. Unverified: Homework p. 12 q. 1 (the oak poem rhymes in pairs, so it is not free verse:
// the sheet's two choices are free verse / limerick), Homework p. 13 q. 4 (simile = "stand as silent sentinels",
// metaphor = "roots, a network of ancient wisdom"), Graded Homework 7 ("funny": y = long e), "pich" → "pitch" (Classwork p. 8).
// As printed: Classwork p. 15 no. 5 "as bright diamonds", Classwork p. 18 no. 8 "as toast" (a simile: warm as toast).
// Left out: Homework p. 2 (the "Empanada Day" writing frame: the poem is not in the booklets), the writing tasks
// (writer's notebook Classwork pp. 3, 22, 24, Connect to Community p. 4, Writing Connection p. 8, Handwriting p. 25 B is a model answer here),
// the fluency chart (Classwork p. 12 B).
(function () {
  const G = {
    exam: "📋 The exam",
    words: "🔤 Vocabulary · 4 words",
    poem: "🎵 Poetry words",
    read: "📖 Reading · Poetry and point of view",
    phon: "🔊 Phonics · Consonant digraphs",
    sim: "🧱 Vocabulary strategy · Similes",
    poss: "🧩 Grammar · Possessive nouns",
    met: "🌈 Unit 4 Week 5 · Metaphors",
    verb: "🏃 Unit 3 Week 2 · Present-tense verbs",
    more: "⭐ More practice",
  };
  const SC = (bg, items, cap) => ({ kind: "scene", bg, items, cap });
  const E = (e, x, y, s, a) => ({ e, x, y, s, ...(a ? { a } : {}) });
  const T = (t, x, y, c = "good", s = 8) => ({ t, x, y, s, c });
  // mc: the right answer first (the engine shuffles)
  const mc = (q, opts, emoji, x) => ({
    type: "mc",
    q,
    opts,
    emoji,
    ...(x ? { x } : {}),
  });
  const mk = (q, opts, keep, emoji, x) => ({ ...mc(q, opts, emoji, x), keep });
  const open = (q, a, emoji) => ({ type: "open", q, a, emoji });
  const tap = (q, s, ans, emoji, x, fix) => ({
    type: "tapw",
    q,
    s,
    ans,
    emoji,
    ...(x ? { x } : {}),
    ...(fix ? { fix: true } : {}),
  });
  const ex = (k, g, t, from, ic, items, keep) => ({
    k,
    g,
    t,
    en: from.replace("p.", "page"),
    ic,
    from,
    items,
    ...(keep ? { keep: true } : {}),
  });
  // possessive form: the right form first, then the usual mistakes
  const pos = (q, right, wrong, emoji, x) => mc(q, [right, ...wrong], emoji, x);
  const DG = ["ch", "ck", "ph", "sh", "th"];
  const DG2 = ["ch", "th", "sh", "wh"];
  const SM = ["simile", "metaphor"];

  const OAK =
    "“Towering tall, an emerald crown, / The oak tree stands, renown. / Its roots dig deep, its branches wide, / A steadfast guardian of nature's pride. / From tiny acorn to giant frame, / It shelters life, a noble name.”";
  const FOREST =
    "“Sunlight filters through a canopy of emerald green. / A symphony of life unfolds beneath, / where towering trees stand as silent sentinels. / Their roots, a network of ancient wisdom, / anchor them to the earth. / In this verdant sanctuary, time seems to slow, / inviting moments of peace and reflection.”";

  window.LESSON = {
    n: "r2",
    key: "en3-mt2",
    grade: 3,
    title: "Mid-term 2 Revision",
    unit: "Term 2",
    book: "Wonders",
    hub: "../../term-1/english/index.html",
    imgDir: "img/revision-1",
    cover: "cover",
    question: {
      q: "What is on the English [Mid-term] exam?",
      a: "The [4 words], the [poetry words], [digraphs], [similes], [possessive nouns], [poetry] and [point of view], [metaphors] and [present-tense verbs].",
      img: "cover",
    },

    stories: [],

    decks: [
      {
        k: "exam",
        g: G.exam,
        t: "What is on the exam?",
        en: "The school’s memo, part by part",
        ic: "📋",
        cover: {
          vis: SC("school", [
            E("📋", 40, 54, 34),
            E("✏️", 70, 60, 22, "swing"),
          ]),
        },
        cards: [
          {
            t: "Unit 2 Week 5 · 4 words",
            lines: [
              "bounce · imagine · inventor · observer",
              "Read them, know what they mean, and use them in [your own sentences].",
            ],
            vis: SC("room", [
              E("🏀", 20, 60, 20, "jump"),
              E("💭", 42, 44, 22),
              E("🧑‍🔬", 64, 60, 22),
              E("🔭", 84, 56, 20),
            ]),
          },
          {
            t: "Poetry words",
            lines: ["[limerick] · [free verse] · [alliteration] · [rhyme]"],
            vis: SC("sky", [E("📜", 34, 54, 32), E("🎵", 68, 36, 20, "float")]),
          },
          {
            t: "Phonics · Consonant digraphs",
            lines: [
              "[th] them · [ch] lunch · [sh] fish · [tch] pitch · [wh] whales",
            ],
            vis: SC("plain", [
              T("th ch sh", 36, 46, "plain", 10),
              T("tch wh", 62, 66, "good", 10),
            ]),
          },
          {
            t: "Vocabulary strategy · Similes",
            lines: [
              "A [simile] compares two things with [like] or [as]: as brave as a lion.",
            ],
            vis: SC("grass", [
              E("🧒", 32, 58, 28),
              T("as brave as", 54, 30, "plain", 7),
              E("🦁", 74, 58, 30, "pulse"),
            ]),
          },
          {
            t: "Grammar · Possessive nouns",
            lines: [
              "the dog[’s] ball · the birds[’] nest · the children[’s] room",
            ],
            vis: SC("grass", [
              E("🐕", 34, 60, 30),
              E("⚽", 62, 70, 18, "jump"),
            ]),
          },
          {
            t: "Reading · Poetry",
            lines: [
              "Rhyme · alliteration · limerick · free verse.",
              "[Point of view]: who is talking in the poem (I, me) and what they think and feel.",
            ],
            src: "img/revision-1/learning-to-read.jpg",
          },
          {
            t: "Unit 4 Week 5 · Metaphors",
            lines: [
              "A [metaphor] says one thing [is] another, without like or as: Her hands were ice cubes.",
            ],
            vis: SC("plain", [
              E("✋", 32, 54, 30),
              T("=", 52, 54, "plain", 10),
              E("🧊", 72, 54, 30, "pulse"),
            ]),
          },
          {
            t: "Unit 3 Week 2 · Present-tense verbs",
            lines: [
              "The squirrel [climbs] the tree. The squirrels [climb] the tree.",
            ],
            vis: SC("grass", [E("🌳", 50, 50, 44), E("🐿️", 50, 40, 20, "go")]),
          },
        ],
      },
      {
        k: "words",
        g: G.words,
        t: "The 4 words",
        en: "bounce · imagine · inventor · observer",
        ic: "🔤",
        cover: {
          vis: SC("room", [E("🏀", 40, 60, 30, "jump"), E("💭", 66, 36, 24)]),
        },
        cards: [
          {
            t: "bounce",
            lines: [
              "to [spring back up] after hitting something",
              "The children love to bounce on the trampoline.",
            ],
            vis: SC("grass", [E("🤸", 50, 40, 32, "jump")], "bounce"),
          },
          {
            t: "imagine",
            lines: [
              "to make a [picture in your mind]",
              "He likes to imagine that he is Superman.",
            ],
            vis: SC(
              "room",
              [
                E("🧒", 34, 62, 30),
                E("💭", 56, 36, 22),
                E("🦸", 72, 30, 22, "float"),
              ],
              "imagine",
            ),
          },
          {
            t: "inventor",
            lines: [
              "a person who [makes something new] for the first time",
              "The machine is named after its inventor.",
            ],
            vis: SC(
              "room",
              [E("🧑‍🔬", 34, 60, 30), E("⚙️", 64, 54, 26, "spin")],
              "inventor",
            ),
          },
          {
            t: "observer",
            lines: [
              "a person who [watches] something carefully",
              "The star is not visible to an observer without a telescope.",
            ],
            vis: SC(
              "night",
              [
                E("🧒", 30, 66, 26),
                E("🔭", 50, 58, 26),
                E("⭐", 74, 24, 18, "blink"),
              ],
              "observer",
            ),
          },
        ],
      },
      {
        k: "poetry",
        g: G.poem,
        t: "Poetry words",
        en: "rhyme · alliteration · limerick · free verse",
        ic: "🎵",
        cover: {
          vis: SC("sky", [E("📜", 40, 54, 32), E("🎵", 66, 34, 22, "float")]),
        },
        cards: [
          {
            t: "rhyme",
            lines: [
              "Words that [end with the same sound]: bug · rug · tug",
              "See the bug on the rug, / I will give his leg a tug.",
            ],
            vis: SC(
              "room",
              [E("🐞", 40, 66, 20, "go"), E("🟥", 54, 74, 30)],
              "bug · rug",
            ),
          },
          {
            t: "alliteration",
            lines: [
              "Words close together that [start with the same sound]",
              "[T]ina [t]ook [t]en [t]eddy bears.",
            ],
            vis: SC(
              "room",
              [
                E("👧", 30, 60, 28),
                E("🧸", 56, 64, 18),
                E("🧸", 70, 64, 18),
                E("🧸", 84, 64, 18),
              ],
              "T T T T",
            ),
          },
          {
            t: "limerick",
            lines: [
              "A [funny] poem with [5 lines].",
              "Lines 1, 2 and 5 rhyme (Lars · stars · Mars). Lines 3 and 4 are short and rhyme (high · sky).",
            ],
            src: "img/revision-1/limericks.jpg",
          },
          {
            t: "free verse",
            lines: [
              "A poem with [no rhyme] and no fixed beat. The lines can be long or short.",
              "“Learning to Read” is free verse.",
            ],
            src: "img/revision-1/learning-to-read.jpg",
          },
          {
            t: "point of view",
            lines: [
              "Who is [telling] the poem? The [speaker] (I, me, my).",
              "What does the speaker [think and feel]? Look for clues in the words.",
            ],
            vis: SC(
              "room",
              [E("🧒", 40, 60, 32), E("💬", 64, 36, 24, "pulse")],
              "I · me · my",
            ),
          },
        ],
      },
      {
        k: "poems",
        g: G.read,
        t: "Read the poems",
        en: "From the classwork and homework booklets",
        ic: "📖",
        cover: { src: "img/revision-1/learning-to-read.jpg" },
        cards: [
          {
            t: "Learning to Read",
            lines: [
              "Classwork p. 11. Free verse: no rhyme. The speaker tells how they learned to read.",
            ],
            src: "img/revision-1/learning-to-read.jpg",
          },
          {
            t: "Missing Glasses · Curious Cat",
            lines: [
              "Classwork p. 13. Two limericks: 5 lines, rhyme, and a funny ending.",
            ],
            src: "img/revision-1/limericks.jpg",
          },
          {
            t: "The Majestic Oak",
            lines: OAK.replace(/[“”]/g, "").split(" / "),
            vis: SC(
              "grass",
              [E("🌳", 50, 50, 50), E("🌰", 26, 76, 14)],
              "Homework p. 12",
            ),
          },
          {
            t: "A forest poem",
            lines: FOREST.replace(/[“”]/g, "").split(" / "),
            vis: SC(
              "grass",
              [
                E("🌲", 30, 52, 40),
                E("🌳", 56, 50, 44),
                E("☀️", 80, 20, 20, "spin"),
              ],
              "Homework p. 13",
            ),
          },
        ],
      },
      {
        k: "digraphs",
        g: G.phon,
        t: "Consonant digraphs",
        en: "Two letters, one sound",
        ic: "🔊",
        cover: {
          vis: SC("plain", [
            T("th", 30, 50, "good", 12),
            T("ch", 52, 50, "plain", 12),
            T("sh", 74, 50, "good", 12),
          ]),
        },
        cards: [
          {
            t: "What is a digraph?",
            lines: [
              "Two letters that work together to make [one new sound].",
              "bath / tub: [th] stands for /th/.",
            ],
            vis: SC("room", [E("🛁", 50, 58, 40)], "bathtub"),
          },
          {
            t: "th",
            lines: ["[th]em · [th]ick · tru[th] · pa[th]way · [th]under"],
            vis: SC("rain", [E("⛈️", 50, 40, 40, "shake")], "thunder"),
          },
          {
            t: "ch",
            lines: ["tea[ch]er · [ch]eese · mu[ch] · [ch]ick · lun[ch]"],
            vis: SC(
              "room",
              [E("🧀", 40, 60, 30), E("🐤", 66, 62, 26, "jump")],
              "cheese · chick",
            ),
          },
          {
            t: "tch",
            lines: ["ha[tch] · stre[tch] · pi[tch] · scra[tch]"],
            vis: SC(
              "grass",
              [E("🥚", 40, 64, 26, "shake"), E("🐣", 64, 62, 26)],
              "hatch",
            ),
          },
          {
            t: "sh",
            lines: ["fi[sh] · [sh]ow · pu[sh] · sea[sh]ell"],
            vis: SC(
              "sky",
              [E("🐟", 40, 56, 30, "swing"), E("🐚", 70, 70, 22)],
              "fish · seashell",
            ),
          },
          {
            t: "wh",
            lines: ["[wh]at · [wh]ales · [wh]ere · [wh]eel"],
            vis: SC("sky", [E("🐋", 50, 60, 44, "swing")], "whales"),
          },
          {
            t: "ck · ph",
            lines: ["[ck] tri[ck] · [ph] = /f/ [ph]oto, dol[ph]in"],
            vis: SC("sky", [E("🐬", 50, 56, 40, "jump")], "dolphin"),
          },
        ],
      },
      {
        k: "similes",
        g: G.sim,
        t: "Similes",
        en: "like · as",
        ic: "🧱",
        cover: {
          vis: SC("grass", [
            E("🧒", 34, 58, 28),
            T("like", 54, 34, "plain", 8),
            E("🦁", 74, 58, 30),
          ]),
        },
        cards: [
          {
            t: "What is a simile?",
            lines: [
              "A [simile] compares two different things using [like] or [as].",
            ],
            vis: SC("grass", [
              E("🧒", 32, 58, 28),
              T("as brave as", 54, 30, "plain", 7),
              E("🦁", 74, 58, 30, "pulse"),
            ]),
          },
          {
            t: "like",
            lines: [
              "A book was [like] a bowl of letter soup.",
              "A book ↔ a bowl of letter soup",
            ],
            vis: SC("room", [
              E("📖", 34, 58, 30),
              T("like", 54, 34, "plain", 8),
              E("🥣", 72, 58, 30),
            ]),
          },
          {
            t: "as … as",
            lines: [
              "His shoes were [as] bright [as] the sun.",
              "shoes ↔ the sun",
            ],
            vis: SC("sky", [E("👟", 34, 62, 30), E("☀️", 72, 34, 32, "spin")]),
          },
        ],
      },
      {
        k: "possessive",
        g: G.poss,
        t: "Possessive nouns",
        en: "’s · s’",
        ic: "🧩",
        cover: { vis: SC("grass", [E("🐕", 36, 60, 30), E("🦴", 64, 70, 20)]) },
        cards: [
          {
            t: "What is a possessive noun?",
            lines: [
              "A noun that shows [who owns] something.",
              "I went to [Kim’s] house.",
            ],
            vis: SC(
              "grass",
              [E("👧", 30, 62, 26), E("🏠", 64, 54, 36)],
              "Kim’s house",
            ),
          },
          {
            t: "One owner: add ’s",
            lines: ["the dog → the [dog’s] ball", "Anthony → [Anthony’s] bag"],
            vis: SC(
              "grass",
              [E("🐕", 36, 60, 30), E("⚽", 64, 70, 18, "jump")],
              "the dog’s ball",
            ),
          },
          {
            t: "Many owners ending in s: add ’",
            lines: [
              "two birds → the [birds’] nest",
              "the swans → the two [swans’] pond",
            ],
            vis: SC(
              "grass",
              [E("🐦", 30, 40, 20), E("🐦", 50, 36, 20), E("🪺", 70, 62, 26)],
              "the birds’ nest",
            ),
          },
          {
            t: "Many owners not ending in s: add ’s",
            lines: [
              "men → the [men’s] team · women → [women’s]",
              "children → the [children’s] room · geese → the [geese’s] feathers",
            ],
            vis: SC(
              "room",
              [E("🧒", 30, 62, 24), E("👧", 48, 62, 24), E("🛏️", 72, 62, 30)],
              "the children’s room",
            ),
          },
          {
            t: "Collective nouns",
            lines: [
              "One word for a group: [family], group, band, herd.",
              "It is singular: the [family’s] home.",
            ],
            vis: SC(
              "grass",
              [E("👨‍👩‍👧", 34, 58, 32), E("🏡", 70, 54, 32)],
              "the family’s home",
            ),
          },
        ],
      },
      {
        k: "metaphors",
        g: G.met,
        t: "Metaphors",
        en: "One thing IS another",
        ic: "🌈",
        cover: {
          vis: SC("sky", [
            E("☁️", 40, 40, 34, "float"),
            T("=", 58, 46, "plain", 10),
            E("🧶", 74, 46, 24),
          ]),
        },
        cards: [
          {
            t: "What is a metaphor?",
            lines: [
              "A [metaphor] compares two different things [without like or as].",
              "It means something other than what it really says.",
            ],
            vis: SC(
              "plain",
              [
                E("✋", 32, 54, 30),
                T("=", 52, 54, "plain", 10),
                E("🧊", 72, 54, 30, "pulse"),
              ],
              "Her hands were ice cubes.",
            ),
          },
          {
            t: "Balls of cotton",
            lines: [
              "We watched the clouds overhead. [Balls of cotton] sailing against a deep blue sky.",
              "clouds ↔ balls of cotton",
            ],
            vis: SC("sky", [
              E("☁️", 34, 40, 32, "float"),
              E("☁️", 66, 30, 26, "float"),
            ]),
          },
          {
            t: "Simile or metaphor?",
            lines: [
              "[Simile]: like or as. The leaves were [like] bugs.",
              "[Metaphor]: no like or as. Her teacher [was] an angel.",
            ],
            vis: SC("plain", [
              T("like / as", 30, 50, "good", 9),
              T("is / was", 70, 50, "plain", 9),
            ]),
          },
        ],
      },
      {
        k: "verbs",
        g: G.verb,
        t: "Present-tense verbs",
        en: "The verb agrees with the subject",
        ic: "🏃",
        cover: {
          vis: SC("grass", [E("🌳", 50, 50, 44), E("🐿️", 50, 40, 20, "go")]),
        },
        cards: [
          {
            t: "Present tense",
            lines: ["A verb in the [present tense] tells what happens [now]."],
            vis: SC(
              "grass",
              [E("🌳", 50, 50, 44), E("🐿️", 50, 40, 20, "go")],
              "The squirrel climbs the tree.",
            ),
          },
          {
            t: "One: add -s",
            lines: [
              "The squirrel [climbs] the tree. The fox [runs]. She [tells] us.",
            ],
            vis: SC("grass", [E("🦊", 40, 62, 30, "go")], "The fox runs."),
          },
          {
            t: "Many, I, you: no -s",
            lines: [
              "The squirrels [climb]. The foxes [run].",
              "I [cook] dinner. You [study]. Charlie and Nora [make] a salad.",
            ],
            vis: SC(
              "grass",
              [E("🦊", 30, 62, 26, "go"), E("🦊", 56, 62, 26, "go")],
              "The foxes run.",
            ),
          },
          {
            t: "-sh -ch -ss -zz -x: add -es",
            lines: [
              "wash → [washes] · reach → [reaches] · pass → [passes] · buzz → [buzzes] · fix → [fixes]",
            ],
            vis: SC(
              "room",
              [E("🧽", 36, 60, 26, "shake"), E("🍽️", 62, 64, 26)],
              "Dad washes the dishes.",
            ),
          },
          {
            t: "consonant + y: y → ies",
            lines: [
              "try → [tries] · fry → [fries] · fly → [flies] · cry → [cries] · carry → [carries]",
              "but play → [plays] (a vowel before y)",
            ],
            vis: SC("sky", [E("🐦", 50, 40, 30, "float")], "The bird flies."),
          },
          {
            t: "Compound sentences",
            lines: [
              "Each subject agrees with [its own] verb:",
              "The dogs [bark], and the cat [meows].",
            ],
            vis: SC("grass", [
              E("🐕", 30, 62, 26, "shake"),
              E("🐕", 48, 62, 26),
              E("🐈", 74, 62, 24),
            ]),
          },
        ],
      },
      {
        k: "space",
        g: G.more,
        t: "A Journey Through Space",
        en: "Classwork pp. 19–21 · read it",
        ic: "🪐",
        cover: {
          vis: SC("night", [E("🪐", 40, 46, 34, "spin"), E("🌍", 70, 60, 24)]),
        },
        cards: [
          {
            t: "1 · The museum",
            lines: [
              "Last Saturday, Lina and her class visited the science museum. Their teacher, Ms. Huda, planned a special trip about Earth and its neighbors. Lina felt excited because she loved learning about space.",
              "When the students entered the museum, they saw a large model of the solar system. It showed the Sun in the center and the planets around it.",
            ],
            vis: SC("school", [
              E("🏛️", 30, 58, 30),
              E("👧", 56, 64, 22),
              E("☀️", 78, 34, 24, "spin"),
            ]),
          },
          {
            t: "2 · Mercury, Venus, Earth",
            lines: [
              "First, they studied Mercury. It was the planet closest to the Sun. Next, they looked at Venus. Its surface was extremely hot. Then they reached Earth. Lina noticed that Earth looked blue. “Why did Earth look blue?” she asked.",
              "“Much of Earth's surface was covered by water,” Ms. Huda explained. “That water made Earth look blue from space.”",
            ],
            vis: SC("night", [
              E("☀️", 18, 46, 26),
              E("🌑", 40, 50, 14),
              E("🟠", 56, 50, 18),
              E("🌍", 78, 50, 26, "spin"),
            ]),
          },
          {
            t: "3 · Mars, Jupiter, Saturn",
            lines: [
              "The students continued their tour. They saw Mars, which looked red because of rocks and dust. They also saw Jupiter. It was the largest planet in the solar system.",
              "After that, they looked at Saturn. The model showed beautiful rings around it. “What were the rings made of?” Lina asked. “The rings were made mostly of ice and rock,” Ms. Huda answered.",
            ],
            vis: SC("night", [
              E("🔴", 22, 52, 18),
              E("🟤", 48, 50, 32),
              E("🪐", 78, 50, 28, "spin"),
            ]),
          },
          {
            t: "4 · Earth from space",
            lines: [
              "Next, Ms. Huda showed the students a picture of Earth from space. They saw clouds, blue water, and land. Ms. Huda explained that scientists used satellites, telescopes, and photographs to study Earth and space.",
              "The students also learned about the Moon. The Moon was Earth's natural satellite, and it moved around Earth.",
            ],
            vis: SC("night", [
              E("🌍", 40, 54, 36, "spin"),
              E("🌙", 72, 32, 20, "float"),
              E("🛰️", 80, 70, 18, "float"),
            ]),
          },
          {
            t: "5 · What Lina discovered",
            lines: [
              "Before they left, Ms. Huda asked the students to write one thing they had discovered. Lina wrote, “I discovered that Earth was part of a much larger solar system.”",
              "When Lina returned home, she looked at the sky and thought about everything she had learned. She understood that Earth was only one part of a huge system in space.",
            ],
            vis: SC("night", [
              E("👧", 34, 66, 26),
              E("✨", 60, 26, 18, "blink"),
              E("🌙", 80, 22, 20),
            ]),
          },
        ],
      },
    ],

    ideas: [],

    games: [
      {
        k: "wmatch",
        g: G.words,
        t: "Match the 4 words",
        en: "word ↔ meaning",
        ic: "🔗",
        items: [
          {
            type: "match",
            pairs: [
              {
                vis: SC("grass", [E("🤸", 50, 44, 40, "jump")], "bounce"),
                label: "to spring back up after hitting something",
              },
              {
                vis: SC("room", [E("💭", 50, 46, 40)], "imagine"),
                label: "to make a picture in your mind",
              },
              {
                vis: SC("room", [E("🧑‍🔬", 50, 50, 40)], "inventor"),
                label: "a person who makes something new",
              },
              {
                vis: SC("night", [E("🔭", 50, 50, 40)], "observer"),
                label: "a person who watches carefully",
              },
            ],
          },
        ],
      },
      {
        k: "dsort",
        g: G.phon,
        t: "Digraph sort",
        en: "th · ch · sh · tch · wh",
        ic: "🔊",
        items: [
          {
            type: "sort",
            q: "Put each word in the box of its digraph.",
            cols: [
              { k: "th", t: "th", ex: "thunder", e: "⛈️" },
              { k: "ch", t: "ch", ex: "lunch", e: "🥪" },
              { k: "sh", t: "sh", ex: "fish", e: "🐟" },
              { k: "tch", t: "tch", ex: "pitch", e: "⚾" },
              { k: "wh", t: "wh", ex: "whales", e: "🐋" },
            ],
            words: [
              { w: "truth", k: "th", e: "✅" },
              { w: "pathway", k: "th", e: "🛤️" },
              { w: "cheese", k: "ch", e: "🧀" },
              { w: "teacher", k: "ch", e: "🧑‍🏫" },
              { w: "push", k: "sh", e: "🫸" },
              { w: "show", k: "sh", e: "🎭" },
              { w: "hatch", k: "tch", e: "🐣" },
              { w: "stretch", k: "tch", e: "🙆" },
              { w: "what", k: "wh", e: "❓" },
              { w: "wheel", k: "wh", e: "🛞" },
            ],
          },
        ],
      },
      {
        k: "smsort",
        g: G.met,
        t: "Simile or metaphor?",
        en: "like / as · is / was",
        ic: "🌈",
        items: [
          {
            type: "sort",
            q: "Is it a simile (like, as) or a metaphor?",
            cols: [
              { k: "s", t: "simile", ex: "as brave as a lion", e: "🦁" },
              {
                k: "m",
                t: "metaphor",
                ex: "Life is a roller coaster.",
                e: "🎢",
              },
            ],
            words: [
              { w: "as quiet as a mouse", k: "s", e: "🐭" },
              { w: "swims like a dolphin", k: "s", e: "🐬" },
              { w: "as bright as the sun", k: "s", e: "☀️" },
              { w: "The room is a dark cave.", k: "m", e: "🕳️" },
              { w: "My mind is a dictionary.", k: "m", e: "📕" },
              { w: "The exam is a piece of cake.", k: "m", e: "🍰" },
            ],
          },
        ],
      },
    ],

    exercises: [
      // ---------- 4 words ----------
      ex("vfill", G.words, "Choose the word", "Homework p. 3", "🔤", [
        mc(
          "The children love to ___ on the trampoline.",
          ["bounce", "imagine", "inventor", "observer"],
          "🤸",
        ),
        mc(
          "He likes to ___ that he is Superman.",
          ["imagine", "bounce", "inventor", "observer"],
          "🦸",
        ),
        mc(
          "The star is not visible to an ___ without a telescope.",
          ["observer", "inventor", "bounce", "imagine"],
          "🔭",
        ),
        mc(
          "The machine is named after its ___.",
          ["inventor", "observer", "imagine", "bounce"],
          "⚙️",
        ),
      ]),
      ex(
        "vuse",
        G.words,
        "Which sentence uses the word right?",
        "Memo: use the words",
        "✅",
        [
          mc(
            "bounce",
            [
              "The ball can bounce off the wall.",
              "I bounce a new idea in my head.",
              "She is a good bounce.",
            ],
            "🏀",
          ),
          mc(
            "imagine",
            [
              "Close your eyes and imagine a big castle.",
              "I imagine the ball on the floor with my foot.",
              "The imagine was red.",
            ],
            "🏰",
          ),
          mc(
            "inventor",
            [
              "The inventor made a new kind of bike.",
              "The inventor bounced on the bed all day.",
              "I inventor a new game.",
            ],
            "🚲",
          ),
          mc(
            "observer",
            [
              "The observer watched the birds very carefully.",
              "The observer is a kind of fruit.",
              "Please observer the door.",
            ],
            "🐦",
          ),
        ],
      ),
      ex("vown", G.words, "Your own sentence", "Memo: use the words", "✍️", [
        open(
          "Write your own sentence with [bounce].",
          "My little sister likes to bounce her red ball.",
          "🏀",
        ),
        open(
          "Write your own sentence with [imagine].",
          "I imagine that I can fly like a bird.",
          "💭",
        ),
        open(
          "Write your own sentence with [inventor].",
          "An inventor made the first telephone.",
          "🧑‍🔬",
        ),
        open(
          "Write your own sentence with [observer].",
          "A good observer looks at small things carefully.",
          "🔍",
        ),
      ]),
      // ---------- poetry words ----------
      ex(
        "pwords",
        G.poem,
        "Rhyme, alliteration, limerick or free verse?",
        "Homework pp. 3–4",
        "🎵",
        [
          mc(
            "Which is an example of [rhyme]?",
            [
              "See the bug on the rug / I will give his leg a tug",
              "The big bug bounced. / It ran under the bed.",
            ],
            "🐞",
            "bug · rug · tug end with the same sound.",
          ),
          mc(
            "Which is an example of [alliteration]?",
            ["Tina took ten teddy bears.", "Lucy saw a big spider."],
            "🧸",
            "Tina, took, ten, teddy: they all start with t.",
          ),
          mk(
            "“I need a front door for my hall / The replacement I bought was too tall. / So I hacked it and chopped it, / And carefully lopped it, / And now the thing is too small.” This poem is …",
            ["a limerick", "free verse"],
            ["a limerick", "free verse"],
            "🚪",
            "5 lines, hall · tall · small rhyme, chopped it · lopped it rhyme, and it is funny.",
          ),
          mk(
            "“I spot the hills / With yellow balls in autumn. / I light the prairie cornfield / Orange and gold clusters” This poem is …",
            ["free verse", "a limerick"],
            ["a limerick", "free verse"],
            "🌽",
            "No rhyme and no beat: free verse.",
          ),
        ],
      ),
      // ---------- reading: poetry and point of view ----------
      ex(
        "learn",
        G.read,
        "Learning to Read",
        "Classwork pp. 11–12",
        "📖",
        [
          {
            type: "mc",
            q: "What kind of poem is “Learning to Read”?",
            opts: ["free verse", "a limerick"],
            keep: ["a limerick", "free verse"],
            src: "img/revision-1/learning-to-read.jpg",
            x: "The lines do not rhyme and have no beat.",
          },
          mc(
            "Who is telling the poem (the speaker)?",
            [
              "a child who learned to read (I, me, my)",
              "the mom and dad",
              "a book",
            ],
            "🧒",
            "The poem says “When I began reading …”: the speaker is I.",
          ),
          mc(
            "At first, how did the speaker feel about books?",
            [
              "Confused: the letters were like a messy mush.",
              "Happy: every word was easy.",
              "Bored: books had no letters.",
            ],
            "😵‍💫",
            "“Not one word spoke to me in any language I understood.”",
          ),
          mc(
            "How does the poet show that learning to read is important to the speaker?",
            [
              "The speaker brought books to mom and dad like gifts.",
              "The speaker threw the books away.",
              "The speaker ate letter soup.",
            ],
            "🎁",
            "“So I brought books to my mom and dad like gifts for a long time.”",
          ),
          mc(
            "How does the speaker feel now?",
            [
              "Curious and happy: words bring the whole world into their hands.",
              "Sad: the world seems smaller.",
              "Angry at the letters.",
            ],
            "🌍",
            "“the words bring the whole world of incredible things into my open hands, curious as cats.”",
          ),
        ],
        true,
      ),
      ex(
        "lim",
        G.read,
        "Missing Glasses · Curious Cat",
        "Classwork p. 13",
        "👓",
        [
          {
            type: "mc",
            q: "How do you know these two poems are limericks?",
            opts: [
              "They have 5 lines, they rhyme (Lars, stars, Mars) and they are funny.",
              "They have no rhyme at all.",
              "They are very long and sad.",
            ],
            src: "img/revision-1/limericks.jpg",
            x: "A limerick: 5 lines, lines 1, 2 and 5 rhyme, lines 3 and 4 rhyme (around · found, high · sky), a funny ending.",
          },
          mc(
            "What makes “Missing Glasses” funny?",
            [
              "Her glasses were on her nose all the time.",
              "She lost her clothes.",
              "She found a cat.",
            ],
            "👓",
          ),
          mc(
            "What makes “Curious Cat” funny?",
            [
              "The cat wanted to go to the stars but only got to Mars.",
              "The cat was afraid of the sky.",
              "The cat could not climb.",
            ],
            "🐈",
          ),
          mc(
            "Who is the speaker in “Missing Glasses”?",
            [
              "the girl who looks for her glasses (I, my)",
              "the cat Lars",
              "her teacher",
            ],
            "👧",
          ),
        ],
        true,
      ),
      ex(
        "oak",
        G.read,
        "The Majestic Oak",
        "Homework p. 12",
        "🌳",
        [
          open(
            OAK + " Is this poem free verse or a limerick?",
            "It rhymes in pairs (crown · renown, wide · pride, frame · name), so it is not free verse. It has 6 lines, so it is not a real limerick either. The poem with rhyme on the sheet is the limerick. (No school key.)",
            "🌳",
          ),
          mc(
            OAK + " Which two words have alliteration?",
            ["Towering tall", "oak tree", "roots dig"],
            "🌳",
            "Towering, tall: both start with t.",
          ),
          mc(
            OAK + " Which two words rhyme?",
            ["wide · pride", "deep · wide", "oak · tree"],
            "🌳",
            "Also crown · renown and frame · name.",
          ),
          mc(
            OAK + " Which word describes the oak tree’s branches?",
            ["wide", "deep", "tiny"],
            "🌳",
            "“its branches wide”",
          ),
        ],
        true,
      ),
      ex(
        "forest",
        G.read,
        "A forest poem",
        "Homework p. 13",
        "🌲",
        [
          mk(
            FOREST + " This poem is …",
            ["free verse", "a limerick"],
            ["a limerick", "free verse"],
            "🌲",
            "No rhyme and long lines: free verse.",
          ),
          mc(
            FOREST + " What color are the leaves in the poem?",
            ["emerald green", "orange and gold", "blue"],
            "🍃",
            "“a canopy of emerald green”",
          ),
          mc(
            FOREST + " What are the trees’ roots compared to?",
            [
              "a network of ancient wisdom",
              "silent sentinels",
              "a symphony of life",
            ],
            "🌳",
          ),
          mc(
            FOREST + " Which words are the simile (with as)?",
            [
              "trees stand as silent sentinels",
              "roots, a network of ancient wisdom",
              "a canopy of emerald green",
            ],
            "💂",
            "No school key: the line with “as”.",
          ),
          mc(
            FOREST + " Which words are the metaphor?",
            [
              "Their roots, a network of ancient wisdom",
              "trees stand as silent sentinels",
              "time seems to slow",
            ],
            "🧠",
            "The roots are called a network of wisdom, without like or as. No school key.",
          ),
        ],
        true,
      ),
      ex(
        "iam",
        G.read,
        "I Am poem",
        "Homework p. 14",
        "🙋",
        [
          open(
            "I am … (two special things about you)",
            "I am kind and curious.",
            "🙋",
          ),
          open(
            "I wonder … (something you are curious about)",
            "I wonder how far the stars are.",
            "✨",
          ),
          open(
            "I want … · I worry … ",
            "I want a puppy. I worry when I lose my things.",
            "🐶",
          ),
          open(
            "I understand … · I say … · I dream …",
            "I understand that friends help each other. I say be kind. I dream of flying to the Moon.",
            "🌙",
          ),
        ],
        true,
      ),
      // ---------- phonics: digraphs ----------
      ex(
        "dfix",
        G.phon,
        "Fix the six spelling mistakes",
        "Classwork p. 8",
        "🐋",
        [
          tap(
            "Tap the [6 misspelled words].",
            "Once there were three wales who were best friends. Every day they met for luntch. Then they played games in the wide open sea. One day, a small fisch swam nearby. He asked if he could join theam. “Sure!” they said and asked him wat he liked to play. He said he liked to pich seashells. So the rest of the day the four friends played together.",
            {
              wales: "whales",
              luntch: "lunch",
              fisch: "fish",
              theam: "them",
              wat: "what",
              pich: "pitch",
            },
            "🐋🐟",
            "whales (wh) · lunch (ch) · fish (sh) · them (th) · what (wh) · pitch (tch)",
            true,
          ),
        ],
      ),
      ex("dfind", G.phon, "Find the digraph words", "Classwork p. 9", "🏔️", [
        tap(
          "Tap the words that have a [consonant digraph] (th, ch, sh, wh).",
          "The treacherous mountain pass was a daunting challenge for the intrepid climbers. The steep slopes were covered in slippery ice and snow. The biting wind whipped through the narrow canyons. The climbers shivered as they struggled to maintain their balance. Despite the harsh conditions, they pressed onward, determined to reach the summit. Finally, after hours of grueling effort, they succeeded, standing on the lofty peak and marveling at the breathtaking view.",
          {
            the: "th",
            treacherous: "ch",
            challenge: "ch",
            whipped: "wh",
            through: "th",
            shivered: "sh",
            they: "th",
            their: "th",
            harsh: "sh",
            reach: "ch",
            breathtaking: "th",
          },
          "🏔️🧗",
        ),
      ]),
      ex("dfill", G.phon, "Fill in the digraph", "Classwork p. 10", "🐬", [
        mk(
          "Did you ___eck your essay for mistakes?",
          ["ch", "ck", "ph", "sh", "th"],
          DG,
          "📝",
          "check",
        ),
        mk(
          "The magician's tri___ amazed all the children.",
          ["ck", "ch", "ph", "sh", "th"],
          DG,
          "🎩",
          "trick",
        ),
        mk(
          "The ___oto of the puppy is very cute!",
          ["ph", "ch", "ck", "sh", "th"],
          DG,
          "📷",
          "photo: ph sounds like f.",
        ),
        mk(
          "At night, we used a flas___light to see in the dark.",
          ["sh", "ch", "ck", "ph", "th"],
          DG,
          "🔦",
          "flashlight",
        ),
        mk(
          "She pu___es the swing high every time.",
          ["sh", "ch", "ck", "ph", "th"],
          DG,
          "🛝",
          "pushes",
        ),
        mk(
          "Listening to the ___under was both exciting and scary.",
          ["th", "ch", "ck", "ph", "sh"],
          DG,
          "⛈️",
          "thunder",
        ),
        mk(
          "The ___ef prepared a special meal for us.",
          ["ch", "ck", "ph", "sh", "th"],
          DG,
          "🧑‍🍳",
          "chef: here ch sounds like sh.",
        ),
        mk(
          "The dol___in jumped out of the water.",
          ["ph", "ch", "ck", "sh", "th"],
          DG,
          "🐬",
          "dolphin",
        ),
        mk(
          "The pa___ was covered with worms.",
          ["th", "ch", "ck", "ph", "sh"],
          DG,
          "🪱",
          "path",
        ),
        mk(
          "I found a giant sea___ell at the beach.",
          ["sh", "ch", "ck", "ph", "th"],
          DG,
          "🐚",
          "seashell",
        ),
      ]),
      ex("dsort2", G.phon, "Sort the spelling words", "Homework p. 9", "🗂️", [
        {
          type: "sort",
          q: "Read the spelling words. Put each one in the box of its digraph.",
          cols: [
            { k: "ch", t: "ch", ex: "couch", e: "🛋️" },
            { k: "th", t: "th", ex: "thunder", e: "⛈️" },
            { k: "tch", t: "tch", ex: "scratch", e: "🐈" },
            { k: "sh", t: "sh", ex: "show", e: "🎭" },
            { k: "wh", t: "wh", ex: "where", e: "❓" },
          ],
          words: [
            { w: "them", k: "th", e: "👥" },
            { w: "teacher", k: "ch", e: "🧑‍🏫" },
            { w: "hatch", k: "tch", e: "🐣" },
            { w: "truth", k: "th", e: "✅" },
            { w: "pitch", k: "tch", e: "⚾" },
            { w: "thick", k: "th", e: "📚" },
            { w: "what", k: "wh", e: "❓" },
            { w: "pathway", k: "th", e: "🛤️" },
            { w: "stretch", k: "tch", e: "🙆" },
            { w: "whales", k: "wh", e: "🐋" },
            { w: "fish", k: "sh", e: "🐟" },
            { w: "cheese", k: "ch", e: "🧀" },
            { w: "much", k: "ch", e: "➕" },
            { w: "chick", k: "ch", e: "🐤" },
            { w: "lunch", k: "ch", e: "🥪" },
          ],
        },
      ]),
      ex(
        "dmiss",
        G.phon,
        "The missing letters",
        "Homework p. 10",
        "🔡",
        [
          mk(
            "__ __ ick (thin is the opposite)",
            ["th", "ch", "sh", "wh"],
            DG2,
            "📚",
            "thick",
          ),
          mk("mu __ __", ["ch", "th", "sh", "wh"], DG2, "➕", "much"),
          mk("pit __ __", ["ch", "th", "sh", "wh"], DG2, "⚾", "pitch"),
          mk("tea __ __ er", ["ch", "th", "sh", "wh"], DG2, "🧑‍🏫", "teacher"),
          mk("lun __ __", ["ch", "th", "sh", "wh"], DG2, "🥪", "lunch"),
          mk("hat __ __", ["ch", "th", "sh", "wh"], DG2, "🐣", "hatch"),
          mk("__ __ eese", ["ch", "th", "sh", "wh"], DG2, "🧀", "cheese"),
          mk("stret __ __", ["ch", "th", "sh", "wh"], DG2, "🙆", "stretch"),
          mk(
            "__ __ ick (a baby hen)",
            ["ch", "th", "sh", "wh"],
            DG2,
            "🐤",
            "chick",
          ),
          mk("tru __ __", ["th", "ch", "sh", "wh"], DG2, "✅", "truth"),
          mk("pa __ __ way", ["th", "ch", "sh", "wh"], DG2, "🛤️", "pathway"),
          mk("__ __ em", ["th", "ch", "sh", "wh"], DG2, "👥", "them"),
          mk("fi __ __", ["sh", "ch", "th", "wh"], DG2, "🐟", "fish"),
          mk("__ __ ales", ["wh", "ch", "th", "sh"], DG2, "🐋", "whales"),
          mk("__ __ at", ["wh", "ch", "th", "sh"], DG2, "❓", "what"),
        ],
        true,
      ),
      // ---------- similes ----------
      ex(
        "sim1",
        G.sim,
        "Similes in “Learning to Read”",
        "Classwork p. 14",
        "🥣",
        [
          mc(
            "“The letters stirred together like a thick, messy mush.” Which words are the simile?",
            [
              "like a thick, messy mush",
              "The letters stirred",
              "stirred together",
            ],
            "🥣",
          ),
          mc(
            "“The letters stirred together like a thick, messy mush.” What two things are compared?",
            [
              "the letters and a messy mush",
              "the letters and a book",
              "a bowl and soup",
            ],
            "🔤",
          ),
          mc(
            "“When I began reading, a book was like a bowl of letter soup.” Which words are the simile?",
            [
              "a book was like a bowl of letter soup",
              "When I began reading",
              "of letter",
            ],
            "📖",
          ),
          mc(
            "“When I began reading, a book was like a bowl of letter soup.” What two things are compared?",
            [
              "a book and a bowl of letter soup",
              "reading and a book",
              "letters and Ps and Qs",
            ],
            "🥣",
          ),
          mc(
            "“So I brought books to my mom and dad like gifts for a long time.” Which words are the simile?",
            ["books … like gifts", "my mom and dad", "for a long time"],
            "🎁",
          ),
          mc(
            "“So I brought books to my mom and dad like gifts for a long time.” What two things are compared?",
            ["books and gifts", "mom and dad", "time and gifts"],
            "🎁",
          ),
        ],
        true,
      ),
      ex("sim2", G.sim, "Find the simile", "Classwork p. 15", "🦉", [
        mc(
          "John’s dad was always angry. He was like an angry lion every night. The simile is …",
          ["like an angry lion", "always angry", "every night"],
          "🦁",
        ),
        mc(
          "She ran home as fast as she could. She was like a predator in the wild. The simile is …",
          ["like a predator in the wild", "ran home", "as she could"],
          "🐆",
        ),
        mc(
          "His new shoes were bright. They were as bright as the sun. The simile is …",
          ["as bright as the sun", "His new shoes", "were bright"],
          "☀️",
        ),
        mc(
          "Janie was like a fire, always heated and always angry. The simile is …",
          ["like a fire", "always angry", "Janie was"],
          "🔥",
        ),
        mc(
          "The stars shone brightly. They were as bright diamonds, twinkling in the sky. The simile is …",
          ["as bright diamonds", "shone brightly", "in the sky"],
          "💎",
          "As printed on the sheet (as bright as diamonds).",
        ),
        mc(
          "He was brave and as fierce as a lion. The simile is …",
          ["as fierce as a lion", "He was brave", "brave and"],
          "🦁",
        ),
      ]),
      ex(
        "sim3",
        G.sim,
        "Complete the simile",
        "Homework p. 11",
        "🐊",
        [
          mc(
            "She was as quiet as ___.",
            ["a mouse", "a drum", "a storm"],
            "🐭",
            "Answers may vary: a mouse is quiet.",
          ),
          mc(
            "The old man looked just like ___.",
            ["my grandpa", "a baby", "a puppy"],
            "👴",
            "Answers may vary.",
          ),
          mc(
            "The light bulb glowed like ___.",
            ["the sun", "a rock", "the night"],
            "💡",
            "Answers may vary.",
          ),
          mc(
            "He ran as fast as ___.",
            ["a cheetah", "a snail", "a turtle"],
            "🐆",
            "Answers may vary.",
          ),
          mc(
            "The night was as dark as ___.",
            ["coal", "snow", "milk"],
            "🌑",
            "Answers may vary.",
          ),
          mc(
            "We worked like ___.",
            ["busy bees", "sleepy cats", "a pillow"],
            "🐝",
            "Answers may vary.",
          ),
          mc("as soft as a ___", ["kitten", "alligator", "worm"], "🐱"),
          mc("as slimy as a ___", ["worm", "kitten", "lion"], "🪱"),
          mc("as scaly as an ___", ["alligator", "kitten", "lion"], "🐊"),
          mc("as brave as a ___", ["lion", "worm", "kitten"], "🦁"),
          mc("runs like a ___", ["cheetah", "worm", "dolphin"], "🐆"),
          mc("swims like a ___", ["dolphin", "cheetah", "kitten"], "🐬"),
        ],
        true,
      ),
      // ---------- possessive nouns ----------
      ex(
        "pos1",
        G.poss,
        "One owner: ’s",
        "Classwork p. 2",
        "🐘",
        [
          pos(
            "the ears of the rabbit → the ___ ears",
            "rabbit’s",
            ["rabbits’", "rabbits"],
            "🐰",
          ),
          pos(
            "the trunk of the elephant → the ___ trunk",
            "elephant’s",
            ["elephants’", "elephants"],
            "🐘",
          ),
          pos(
            "the neck of the giraffe → the ___ neck",
            "giraffe’s",
            ["giraffes’", "giraffes"],
            "🦒",
          ),
          pos(
            "the whiskers of the cat → the ___ whiskers",
            "cat’s",
            ["cats’", "cats"],
            "🐱",
          ),
          pos(
            "the teeth of the shark → the ___ teeth",
            "shark’s",
            ["sharks’", "sharks"],
            "🦈",
          ),
          pos(
            "the feathers of the hawk → the ___ feathers",
            "hawk’s",
            ["hawks’", "hawks"],
            "🦅",
          ),
          mc(
            "“One bite of Abuelita’s empanadas / And my mouth purrs like a cat.” Which word is the possessive noun?",
            ["Abuelita’s", "empanadas", "mouth"],
            "🥟",
          ),
          mc(
            "What belongs to Abuelita?",
            ["the empanadas", "the cat", "my feet"],
            "🥟",
            "Abuelita’s empanadas = the empanadas of Abuelita.",
          ),
        ],
        true,
      ),
      ex("pos2", G.poss, "Many owners: s’", "Classwork p. 3", "🐿️", [
        pos(
          "the den of the rabbits → the ___ den",
          "rabbits’",
          ["rabbit’s", "rabbits’s"],
          "🐇",
        ),
        pos(
          "the cage of the parrots → the ___ cage",
          "parrots’",
          ["parrot’s", "parrots’s"],
          "🦜",
        ),
        pos(
          "the pond of the ducks → the ___ pond",
          "ducks’",
          ["duck’s", "ducks’s"],
          "🦆",
        ),
        pos(
          "the home of the family → the ___ home",
          "family’s",
          ["families’", "familys’"],
          "👨‍👩‍👧",
          "family is one group: ’s.",
        ),
        pos(
          "the lodge of the beavers → the ___ lodge",
          "beavers’",
          ["beaver’s", "beavers’s"],
          "🦫",
        ),
        pos(
          "the nest of the bluebirds → the ___ nest",
          "bluebirds’",
          ["bluebird’s", "bluebirds’s"],
          "🐦",
        ),
        pos(
          "the burrow of the chipmunks → the ___ burrow",
          "chipmunks’",
          ["chipmunk’s", "chipmunks’s"],
          "🐿️",
        ),
        pos(
          "the cave of the bears → the ___ cave",
          "bears’",
          ["bear’s", "bears’s"],
          "🐻",
        ),
        pos(
          "the web of the spiders → the ___ web",
          "spiders’",
          ["spider’s", "spiders’s"],
          "🕷️",
        ),
        pos(
          "the room of the children → the ___ room",
          "children’s",
          ["childrens’", "childs’"],
          "🧒",
          "children does not end in s: add ’s.",
        ),
      ]),
      ex("pos3", G.poss, "Complete the sentence", "Classwork p. 4", "🫎", [
        pos(
          "The (moose) ___ antlers are large.",
          "moose’s",
          ["mooses’", "moose"],
          "🫎",
        ),
        pos(
          "The (horse) ___ mane is soft and silky.",
          "horse’s",
          ["horses’", "horses"],
          "🐴",
        ),
        pos(
          "(Porcupines) ___ quills are sharp.",
          "Porcupines’",
          ["Porcupine’s", "Porcupines’s"],
          "🦔",
        ),
        pos(
          "A (rabbit) ___ tail is like cotton.",
          "rabbit’s",
          ["rabbits’", "rabbits"],
          "🐰",
        ),
        pos(
          "The (owls) ___ eyes are round.",
          "owls’",
          ["owl’s", "owls’s"],
          "🦉",
        ),
      ]),
      ex("pos4", G.poss, "Correct the sentence", "Classwork p. 5", "🐢", [
        mc(
          "Which is right?",
          [
            "The volunteer women’s group at the hospital held a bake sale.",
            "The volunteer womens group at the hospital held a bake sale.",
            "The volunteer womens’ group at the hospital held a bake sale.",
          ],
          "👩‍🍳",
        ),
        mc(
          "Which is right?",
          [
            "They raised money to help decorate the children’s wing.",
            "They raised money to help decorate the childrens’s wing.",
            "They raised money to help decorate the childrens’ wing.",
          ],
          "🏥",
        ),
        mc(
          "Which is right?",
          [
            "Now there is a beautiful mural showing animals’ homes.",
            "Now there is a beautiful mural showing animals homes.",
            "Now there is a beautiful mural showing animal’s’ homes.",
          ],
          "🖼️",
        ),
        mc(
          "Which is right?",
          [
            "My favorite part shows the Pacific Ocean’s sea life.",
            "My favorite part shows the Pacific Oceans’s sea life.",
            "My favorite part shows the Pacific Oceans sea life.",
          ],
          "🌊",
        ),
        mc(
          "Which is right?",
          [
            "I love the colors of the coral and fishes’ scales.",
            "I love the colors of the coral and fishes scales.",
            "I love the colors of the coral and fishes’s scales.",
          ],
          "🐠",
        ),
        mc(
          "Which is right?",
          [
            "My sister likes the speckled pattern on the sea turtles’ shells.",
            "My sister likes the speckled pattern on the sea turtles’s shells.",
            "My sister likes the speckled pattern on the sea turtles shells.",
          ],
          "🐢",
        ),
      ]),
      ex(
        "pos5",
        G.poss,
        "Read and answer",
        "Classwork p. 6",
        "🕷️",
        [
          mc(
            "“On summer mornings I wake up to the sound of the wind in the trees’ leaves.” Which word is a plural possessive noun?",
            ["trees’", "evenings", "wind", "leaves"],
            "🌳",
          ),
          mc(
            "“When I looked into the tree outside, I found a small bird’s nest with two blue eggs.” Which word is a singular possessive noun?",
            ["bird’s", "tree", "nest", "eggs"],
            "🪺",
          ),
          mc(
            "“Today I found a small spider in the attic of my families home.” What change should be made?",
            [
              "Change families to family’s",
              "Change families to families’",
              "Change families to familys’",
              "Make no change",
            ],
            "🏠",
            "One family owns the home: family’s.",
          ),
          mc(
            "“When the spiders web was finished, the spider walked to the edge of the web.” What change should be made?",
            [
              "Change spiders to spider’s",
              "Change spiders to spideres",
              "Change spiders to spiders’",
              "Make no change",
            ],
            "🕸️",
            "One spider owns the web: spider’s.",
          ),
        ],
        true,
      ),
      ex("pos6", G.poss, "Same meaning", "Classwork p. 7", "📚", [
        pos(
          "That book belongs to my friend. = It’s my ___ book.",
          "friend’s",
          ["friends’"],
          "📗",
        ),
        pos(
          "That’s the house where my friends live. = That’s my ___ house.",
          "friends’",
          ["friend’s"],
          "🏠",
        ),
        pos(
          "That car belongs to the family next door. = It’s my ___ car.",
          "neighbors’",
          ["neighbors’s"],
          "🚗",
        ),
        pos(
          "I always ask my teacher to help me. = I ask for my ___ help.",
          "teacher’s",
          ["teachers’"],
          "🧑‍🏫",
        ),
        pos(
          "My friend goes to a school just for girls. = She goes to a ___ school.",
          "girls’",
          ["girl’s"],
          "🏫",
        ),
        pos(
          "What does your teacher think about your progress? = What’s your ___ opinion?",
          "teacher’s",
          ["teachers’"],
          "💭",
        ),
        pos(
          "Our cat always sleeps on that chair. = It’s the ___ chair.",
          "cat’s",
          ["cats’"],
          "🐈",
        ),
        pos(
          "The party was organized by Susan. = It was ___ party.",
          "Susan’s",
          ["Susans’"],
          "🎉",
        ),
        pos(
          "That bike belongs to my best friend. = That’s my ___ bike.",
          "best friend’s",
          ["best friends’"],
          "🚲",
        ),
      ]),
      ex(
        "pos7",
        G.poss,
        "Rewrite with a possessive noun",
        "Homework p. 5",
        "🎒",
        [
          mc(
            "The sandals belong to Andrew.",
            [
              "They are Andrew’s sandals.",
              "They are Andrews’ sandals.",
              "They are Andrew sandals.",
            ],
            "🩴",
          ),
          mc(
            "The house belongs to Rudy.",
            ["It’s Rudy’s house.", "It’s Rudys’ house.", "It’s Rudy house."],
            "🏠",
          ),
          mc(
            "The mask belongs to Eric.",
            ["It’s Eric’s mask.", "It’s Erics’ mask.", "It’s Erics mask."],
            "🎭",
          ),
          mc(
            "The nuts belong to the birds.",
            [
              "They are the birds’ nuts.",
              "They are the bird’s’ nuts.",
              "They are the birds’s nuts.",
            ],
            "🥜",
          ),
          mc(
            "The bone belongs to the dog.",
            [
              "It’s the dog’s bone.",
              "It’s the dogs bone.",
              "It’s the dogs’s bone.",
            ],
            "🦴",
          ),
          mc(
            "The books belong to your brother.",
            [
              "They are your brother’s books.",
              "They are your brothers books.",
              "They are your brother books.",
            ],
            "📚",
          ),
          mc(
            "The room belongs to Jennie.",
            ["It’s Jennie’s room.", "It’s Jennies’ room.", "It’s Jennie room."],
            "🛏️",
          ),
        ],
      ),
      ex("pos8", G.poss, "Make the noun possessive", "Homework p. 6", "🧸", [
        pos(
          "The (baby) ___ toy fell on the floor.",
          "baby’s",
          ["babys’", "babies"],
          "🧸",
        ),
        pos(
          "(Suzy) ___ doll had red hair.",
          "Suzy’s",
          ["Suzys’", "Suzys"],
          "🪆",
        ),
        pos(
          "Those (boys) ___ shoes are in the locker.",
          "boys’",
          ["boy’s", "boys’s"],
          "👟",
        ),
        pos(
          "The (women) ___ computer was broken.",
          "women’s",
          ["womens’", "womans’"],
          "💻",
        ),
        pos(
          "The (dog) ___ ball went into the street.",
          "dog’s",
          ["dogs’", "dogs"],
          "⚽",
        ),
        pos(
          "(Ben) ___ mom brought his snack to school.",
          "Ben’s",
          ["Bens’", "Bens"],
          "🍎",
        ),
        pos(
          "The (children) ___ toys were left out in the rain.",
          "children’s",
          ["childrens’", "childrens"],
          "🌧️",
        ),
        pos(
          "The (girl) ___ milk spilled on the floor.",
          "girl’s",
          ["girls’s", "girls"],
          "🥛",
        ),
        pos(
          "(Tony) ___ sister fell off the swing.",
          "Tony’s",
          ["Tonys’", "Tonys"],
          "🛝",
        ),
        pos(
          "The (pan) ___ handle was very hot.",
          "pan’s",
          ["pans’", "pans"],
          "🍳",
        ),
      ]),
      ex("pos9", G.poss, "Plural possessive nouns", "Homework p. 7", "🪿", [
        pos(
          "The ___ dog. (the dog of the boys)",
          "boys’",
          ["boy’s", "boys’s"],
          "🐕",
        ),
        pos(
          "The ___ pens. (the pens of the teachers)",
          "teachers’",
          ["teacher’s", "teachers’s"],
          "🖊️",
        ),
        pos(
          "The ___ feathers. (the feathers of the geese)",
          "geese’s",
          ["geeses’", "goose’s"],
          "🪿",
          "geese does not end in s: add ’s.",
        ),
        pos(
          "The ___ prey. (the prey of the sharks)",
          "sharks’",
          ["shark’s", "sharks’s"],
          "🦈",
        ),
        pos(
          "The ___ trucks. (the trucks of the men)",
          "men’s",
          ["mens’", "man’s"],
          "🚚",
        ),
        pos(
          "The ___ notes. (the notes of the doctors)",
          "doctors’",
          ["doctor’s", "doctors’s"],
          "🩺",
        ),
        pos(
          "The ___ temple. (the temple of the people)",
          "people’s",
          ["peoples’", "person’s"],
          "🛕",
        ),
        pos(
          "The ___ food. (the food of the children)",
          "children’s",
          ["childrens’", "child’s"],
          "🍲",
        ),
        pos(
          "The ___ room. (the room of the brother)",
          "brother’s",
          ["brothers’", "brothers"],
          "🛏️",
        ),
        pos(
          "The ___ water bowl. (the water bowl of the cats)",
          "cats’",
          ["cat’s", "cats’s"],
          "🥣",
        ),
      ]),
      ex("pos10", G.poss, "Use the possessive case", "Homework p. 8", "👔", [
        mc(
          "The house of Peter is nice.",
          [
            "Peter’s house is nice.",
            "Peters’ house is nice.",
            "Peter house is nice.",
          ],
          "🏡",
        ),
        mc(
          "The legs of those dogs are short.",
          [
            "Those dogs’ legs are short.",
            "Those dog’s legs are short.",
            "Those dogs’s legs are short.",
          ],
          "🐕",
        ),
        mc(
          "The books of the boys are on the table.",
          [
            "The boys’ books are on the table.",
            "The boy’s books are on the table.",
            "The boys’s books are on the table.",
          ],
          "📚",
        ),
        mc(
          "The school of the children is old.",
          [
            "The children’s school is old.",
            "The childrens’ school is old.",
            "The childrens school is old.",
          ],
          "🏫",
        ),
        mc(
          "The car of my uncle is red.",
          [
            "My uncle’s car is red.",
            "My uncles’ car is red.",
            "My uncle car is red.",
          ],
          "🚗",
        ),
        mc(
          "The tail of the horse is not short.",
          [
            "The horse’s tail is not short.",
            "The horses’ tail is not short.",
            "The horse tail’s is not short.",
          ],
          "🐴",
        ),
        mc(
          "The toys of the babies are funny.",
          [
            "The babies’ toys are funny.",
            "The baby’s toys are funny.",
            "The babies’s toys are funny.",
          ],
          "🧸",
        ),
        mc(
          "The offices of the doctors are beautiful.",
          [
            "The doctors’ offices are beautiful.",
            "The doctor’s offices are beautiful.",
            "The doctors’s offices are beautiful.",
          ],
          "🏥",
        ),
        mc(
          "The hat of Mr. Henry is brown.",
          [
            "Mr. Henry’s hat is brown.",
            "Mr. Henrys’ hat is brown.",
            "Mr. Henry hat’s is brown.",
          ],
          "🎩",
        ),
        mc(
          "The shirt of the men are white.",
          [
            "The men’s shirts are white.",
            "The mens’ shirts are white.",
            "The man’s shirts are white.",
          ],
          "👔",
        ),
      ]),
      // ---------- metaphors (Unit 4 Week 5) ----------
      ex(
        "met1",
        G.met,
        "Metaphors in “Why I Run”",
        "Classwork p. 16",
        "🏃",
        [
          mc(
            "“The runners were a rumbling herd, except for a few—” What two things are compared?",
            [
              "the runners and a herd",
              "the runners and a few",
              "a herd and a few",
            ],
            "🐃",
            "The metaphor: The runners were a rumbling herd.",
          ),
          mc(
            "“Motorboats speeding over gray water, these runners would inspire anyone’s daughter.” What two things are compared?",
            [
              "the runners and motorboats",
              "water and a daughter",
              "motorboats and water",
            ],
            "🚤",
            "The metaphor: the runners are motorboats speeding over gray water.",
          ),
          mc(
            "“and although my feet started out as one big bruise” What two things are compared?",
            [
              "my feet and a big bruise",
              "my shoes and my feet",
              "home and shoes",
            ],
            "🦶",
            "The metaphor: my feet … one big bruise.",
          ),
        ],
        true,
      ),
      ex("met2", G.met, "What is compared?", "Classwork p. 17", "✈️", [
        mc(
          "Life is a roller coaster.",
          ["life · a roller coaster", "life · a car", "a roller · a coaster"],
          "🎢",
        ),
        mc(
          "My memory is cloudy.",
          ["my memory · a cloudy sky", "my memory · rain", "my head · a book"],
          "☁️",
        ),
        mc(
          "The room is a dark cave.",
          ["the room · a dark cave", "the room · a bed", "dark · light"],
          "🕳️",
        ),
        mc(
          "Her eyes are a deep, blue ocean.",
          ["her eyes · an ocean", "her eyes · the sky", "deep · blue"],
          "🌊",
        ),
        mc(
          "Stars are diamonds in the sky.",
          ["stars · diamonds", "stars · the sky", "diamonds · rings"],
          "💎",
        ),
        mc(
          "The tree is an umbrella for us.",
          ["the tree · an umbrella", "the tree · us", "an umbrella · rain"],
          "🌳",
        ),
        mc(
          "Her hands were ice cubes.",
          ["her hands · ice cubes", "her hands · water", "ice · cubes"],
          "🧊",
        ),
        mc(
          "The loaf of bread was a rock.",
          ["the loaf of bread · a rock", "bread · butter", "a rock · a stone"],
          "🍞",
        ),
      ]),
      ex(
        "met3",
        G.met,
        "What is compared? (homework)",
        "Homework p. 15",
        "🐷",
        [
          mc(
            "Pola is a clown in the class.",
            ["Pola · a clown", "Pola · the class", "a clown · a circus"],
            "🤡",
            "Pola is very funny.",
          ),
          mc(
            "The player is a cheetah when he runs.",
            [
              "the player · a cheetah",
              "the player · a ball",
              "a cheetah · a lion",
            ],
            "🐆",
            "The player runs very fast.",
          ),
          mc(
            "My baby is an angel when he sleeps.",
            ["my baby · an angel", "my baby · a bed", "an angel · the sky"],
            "👼",
            "The baby is very calm and sweet.",
          ),
          mc(
            "Life is a poem.",
            ["life · a poem", "life · a book", "a poem · a song"],
            "📜",
          ),
          mc(
            "My mind is a dictionary. I know all the words.",
            [
              "my mind · a dictionary",
              "my mind · words",
              "a dictionary · a book",
            ],
            "📕",
          ),
          mc(
            "The class is a freezer. All the students put on their jackets.",
            [
              "the class · a freezer",
              "the class · the students",
              "a freezer · jackets",
            ],
            "🥶",
            "The class is very cold.",
          ),
          mc(
            "The exam is a piece of cake.",
            ["the exam · a piece of cake", "the exam · a test", "cake · bread"],
            "🍰",
            "The exam is very easy.",
          ),
          mc(
            "Her cheeks were tomatoes when she fell down.",
            [
              "her cheeks · tomatoes",
              "her cheeks · the floor",
              "tomatoes · apples",
            ],
            "🍅",
            "Her cheeks were very red.",
          ),
        ],
      ),
      ex(
        "met4",
        G.met,
        "Simile or metaphor?",
        "Classwork p. 18",
        "⚖️",
        [
          mk(
            "John’s sister is a bee, working all the time.",
            ["metaphor", "simile"],
            SM,
            "🐝",
            "sister ↔ a bee: she works very hard.",
          ),
          mk(
            "The leaves were like bugs on the ground.",
            ["simile", "metaphor"],
            SM,
            "🍂",
            "leaves ↔ bugs (like): there were many small leaves on the ground.",
          ),
          mk(
            "Her teacher was an angel.",
            ["metaphor", "simile"],
            SM,
            "👼",
            "teacher ↔ an angel: the teacher is very kind.",
          ),
          mk(
            "His eyes are as blue as the ocean.",
            ["simile", "metaphor"],
            SM,
            "🌊",
            "eyes ↔ the ocean (as … as): his eyes are very blue.",
          ),
          mk(
            "The stars were diamonds sparkling in the sky.",
            ["metaphor", "simile"],
            SM,
            "💎",
            "stars ↔ diamonds: the stars shine brightly.",
          ),
          mk(
            "The policeman was like a lion when he caught the thief.",
            ["simile", "metaphor"],
            SM,
            "👮",
            "policeman ↔ a lion (like): he was brave and strong.",
          ),
          mk(
            "The snow was a blanket covering the streets.",
            ["metaphor", "simile"],
            SM,
            "❄️",
            "snow ↔ a blanket: the snow covered all the streets.",
          ),
          mk(
            "My room was as toast, so I slept well.",
            ["simile", "metaphor"],
            SM,
            "🍞",
            "As printed (as warm as toast): room ↔ toast (as). The room was warm.",
          ),
        ],
        true,
      ),
      // ---------- present-tense verbs (Unit 3 Week 2) ----------
      ex(
        "v1",
        G.verb,
        "Choose the verb",
        "Classwork p. 22",
        "💵",
        [
          mk(
            "Brandon ___ to make some money.",
            ["wants", "want"],
            ["want", "wants"],
            "💵",
            "Brandon = one: add -s.",
          ),
          mk(
            "He ___ of some ideas.",
            ["thinks", "think"],
            ["think", "thinks"],
            "💡",
          ),
          mk(
            "His parents ___ to him about his plans.",
            ["talk", "talks"],
            ["talk", "talks"],
            "👨‍👩‍👦",
            "parents = many: no -s.",
          ),
          mk(
            "They ___ him decide.",
            ["help", "helps"],
            ["help", "helps"],
            "🤝",
          ),
          mk(
            "Brandon ___ to walk dogs.",
            ["plans", "plan"],
            ["plan", "plans"],
            "🐕",
          ),
          mk("He ___ some flyers.", ["makes", "make"], ["make", "makes"], "📄"),
        ],
        true,
      ),
      ex(
        "v2",
        G.verb,
        "-es and -ies",
        "Classwork p. 23",
        "🧽",
        [
          mc(
            "wash → Dan ___",
            ["washes", "washs", "wash"],
            "🧽",
            "wash ends in sh: add -es.",
          ),
          mc(
            "fix → Mom ___",
            ["fixes", "fixs", "fix"],
            "🔧",
            "fix ends in x: add -es.",
          ),
          mc(
            "toss → They ___",
            ["toss", "tosses", "tosss"],
            "🏀",
            "They = many: no -s.",
          ),
          mc(
            "teach → Mr. Alvarez ___",
            ["teaches", "teachs", "teach"],
            "🧑‍🏫",
            "teach ends in ch: add -es.",
          ),
          mc(
            "fly → Lana ___",
            ["flies", "flys", "flyes"],
            "🪁",
            "consonant + y: y → ies.",
          ),
          mc(
            "“Scientists say Mars was once warm and wet like Earth is today.” Change Scientists to A scientist:",
            [
              "A scientist says Mars was once warm and wet like Earth is today.",
              "A scientist say Mars was once warm and wet like Earth is today.",
              "A scientist sayes Mars was once warm and wet like Earth is today.",
            ],
            "🔴",
            "A scientist = one: say → says.",
          ),
        ],
        true,
      ),
      ex(
        "v3",
        G.verb,
        "Singular or plural verb?",
        "Classwork p. 24",
        "🌻",
        [
          mk(
            "The garden club members ___ at noon.",
            ["meet", "meets"],
            ["meet", "meets"],
            "🌻",
          ),
          mk(
            "Jack and Shanda ___ the meeting.",
            ["lead", "leads"],
            ["lead", "leads"],
            "👫",
            "A compound subject (Jack and Shanda): no -s.",
          ),
          mk(
            "Lisa ___ a report on the flower sale.",
            ["gives", "give"],
            ["give", "gives"],
            "📋",
          ),
          mk(
            "She ___ us that we made fifty dollars.",
            ["tells", "tell"],
            ["tell", "tells"],
            "💵",
          ),
          mc(
            "Lisa (sit, sits) down, and I (stand, stands) up.",
            ["sits … stand", "sit … stands", "sits … stands"],
            "🪑",
            "Lisa = one: sits. I: stand.",
          ),
          mc(
            "I (explain, explains) that we planted ten trees last week, and the members (cheer, cheers) loudly.",
            ["explain … cheer", "explains … cheers", "explain … cheers"],
            "🌳",
            "I: explain. the members = many: cheer.",
          ),
          mc(
            "Jack and Shanda (end, ends) the meeting, and we all (walk, walks) home.",
            ["end … walk", "ends … walks", "end … walks"],
            "🚶",
          ),
        ],
        true,
      ),
      ex(
        "v4",
        G.verb,
        "Proofread the paragraph",
        "Classwork p. 25",
        "✈️",
        [
          tap(
            "Tap the verbs that do [not agree] with their subjects.",
            "Mom and Dad tells us that they have a big surprise for us. We gets in the car. Dad drives for about an hour. We parks at the airport and go inside. We watches out the big window.",
            { tells: "tell", gets: "get", parks: "park", watches: "watch" },
            "🚗",
            "Dad drives is right (Dad = one). We go is right.",
            true,
          ),
          tap(
            "Tap the verbs that do [not agree] with their subjects.",
            "Soon, a small plane land. Some time go by. I sees my grandparents waving to us from a distance. We hurries to the baggage claim to meet them. Everyone hugs! I carries their bags to the car.",
            {
              land: "lands",
              go: "goes",
              sees: "see",
              hurries: "hurry",
              carries: "carry",
            },
            "🛬",
            "Everyone hugs is right (everyone = one).",
            true,
          ),
          open(
            "Rewrite the paragraph so the verbs agree with their subjects.",
            "Mom and Dad tell us that they have a big surprise for us. We get in the car. Dad drives for about an hour. We park at the airport and go inside. We watch out the big window. Soon, a small plane lands. Some time goes by. I see my grandparents waving to us from a distance. We hurry to the baggage claim to meet them. Everyone hugs! I carry their bags to the car.",
            "✍️",
          ),
        ],
        true,
      ),
      ex(
        "v5",
        G.verb,
        "At the zoo",
        "Classwork p. 26",
        "🐒",
        [
          mc(
            "“A little girl jumps up and down as her brothers point at the elephants.” Which word is a singular verb?",
            ["jumps", "girl", "brothers", "point"],
            "🐘",
          ),
          mc(
            "“People watch a lion and the lion stares back.” Which word is a plural verb?",
            ["watch", "People", "lion", "stares"],
            "🦁",
          ),
          mc(
            "“We visits the monkeys first.” What is the correct way to write it?",
            [
              "We visit the monkeys first.",
              "We visites the monkeys first.",
              "We visit’s the monkeys first.",
              "No change needed.",
            ],
            "🐒",
          ),
          mc(
            "“A mother monkey carry her baby on her back.” What is the correct way to write it?",
            [
              "A mother monkey carries her baby on her back.",
              "A mother monkey carrys her baby on her back.",
              "A mother monkey carryes her baby on her back.",
              "No change needed.",
            ],
            "🐒",
            "consonant + y: carry → carries.",
          ),
        ],
        true,
      ),
      ex("v6", G.verb, "Use the verb", "Homework p. 16", "🐶", [
        mc(
          "The teachers ___ the exams. (grade)",
          ["grade", "grades", "grading"],
          "📝",
        ),
        mc(
          "The dog ___ at the postwoman. (bark)",
          ["barks", "bark", "barkes"],
          "🐕",
        ),
        mc("The clothes ___ wet. (feel)", ["feel", "feels", "feeles"], "👕"),
        mc("My mom ___ a cake. (bake)", ["bakes", "bake", "bakies"], "🎂"),
        mc(
          "The flower ___ to bloom. (start)",
          ["starts", "start", "startes"],
          "🌷",
        ),
        mc(
          "Our friends ___ a lot of pizza. (eat)",
          ["eat", "eats", "eates"],
          "🍕",
        ),
        mc(
          "The children ___ their HW every day. (do)",
          ["do", "does", "dos"],
          "📒",
        ),
        mc(
          "My friend ___ with his friends. (play)",
          ["plays", "play", "plaies"],
          "⚽",
          "a vowel before y: just add -s.",
        ),
        mc(
          "Ben ___ footsteps on the stairs. (hear)",
          ["hears", "hear", "heares"],
          "👂",
        ),
        mc(
          "The bird ___ high in the sky. (fly)",
          ["flies", "fly", "flys"],
          "🐦",
        ),
        mc(
          "Our snack ___ so delicious. (taste)",
          ["tastes", "taste", "tastees"],
          "🍪",
        ),
        mc("They ___ a new car. (want)", ["want", "wants", "wantes"], "🚗"),
        mc(
          "I ___ that he is a good person. (believe)",
          ["believe", "believes", "believies"],
          "🙂",
        ),
        mc(
          "Babies ___ on the floor. (crawl)",
          ["crawl", "crawls", "crawles"],
          "👶",
        ),
      ]),
      ex(
        "v7",
        G.verb,
        "Choose the correct verb",
        "Homework p. 17",
        "🧹",
        [
          mk("I ___ my room.", ["clean", "cleans"], ["clean", "cleans"], "🧹"),
          mk(
            "Sam ___ food.",
            ["buys", "buies"],
            ["buys", "buies"],
            "🛒",
            "a vowel before y: buy → buys.",
          ),
          mk(
            "The dogs ___ with me.",
            ["walk", "walks"],
            ["walks", "walk"],
            "🐕",
          ),
          mk(
            "My sister and I ___ in the park.",
            ["run", "runs"],
            ["run", "runs"],
            "🏃",
          ),
          mk("The students ___.", ["sing", "sings"], ["sings", "sing"], "🎤"),
        ],
        true,
      ),
      ex("v8", G.verb, "Find the mistake", "Homework pp. 17–18", "🐝", [
        mc(
          "They never cookes dinner.",
          [
            "They never cook dinner.",
            "They never cooks dinner.",
            "They never cookies dinner.",
          ],
          "🍳",
        ),
        mc(
          "Mice loves cheese.",
          ["Mice love cheese.", "Mice lovies cheese.", "Mices loves cheese."],
          "🐭",
          "Mice = many: no -s.",
        ),
        mc(
          "The kid plaies a lot.",
          [
            "The kid plays a lot.",
            "The kid play a lot.",
            "The kid playes a lot.",
          ],
          "🧒",
        ),
        mc(
          "She go to bed late.",
          [
            "She goes to bed late.",
            "She gos to bed late.",
            "She going to bed late.",
          ],
          "🛏️",
        ),
        mc(
          "You always studies hard.",
          [
            "You always study hard.",
            "You always studys hard.",
            "You always studyes hard.",
          ],
          "📖",
        ),
        mc(
          "He washs the dishes.",
          [
            "He washes the dishes.",
            "He wash the dishes.",
            "He washies the dishes.",
          ],
          "🍽️",
        ),
        mc(
          "Emma and I watches TV.",
          [
            "Emma and I watch TV.",
            "Emma and I watchs TV.",
            "Emma and I watchies TV.",
          ],
          "📺",
        ),
        mc(
          "My mom mix the ingredients together.",
          [
            "My mom mixes the ingredients together.",
            "My mom mixs the ingredients together.",
            "My mom mixies the ingredients together.",
          ],
          "🥣",
        ),
        mc(
          "The bee buzz by the bush.",
          [
            "The bee buzzes by the bush.",
            "The bee buzzs by the bush.",
            "The bee buzzies by the bush.",
          ],
          "🐝",
        ),
        mc(
          "My baby brother crys when he doesn’t see his mom.",
          [
            "My baby brother cries when he doesn’t see his mom.",
            "My baby brother cry when he doesn’t see his mom.",
            "My baby brother cryes when he doesn’t see his mom.",
          ],
          "😢",
        ),
      ]),
      // ---------- more practice (ticked pages outside the memo) ----------
      ex(
        "space",
        G.more,
        "A Journey Through Space",
        "Classwork pp. 20–21",
        "🪐",
        [
          mc(
            "Why did Lina and her class visit the science museum?",
            [
              "Their teacher planned a trip about Earth and its neighbors.",
              "They wanted to see a movie.",
              "They wanted to buy science books.",
              "They wanted to build a telescope.",
            ],
            "🏛️",
          ),
          mc(
            "Why did Earth look blue?",
            [
              "Much of Earth's surface was covered by water.",
              "It was covered with blue rocks.",
              "It was close to the Sun.",
              "Scientists painted it blue.",
            ],
            "🌍",
          ),
          mc(
            "What were Saturn's rings mostly made of?",
            [
              "ice and rock",
              "clouds and water",
              "sand and soil",
              "fire and smoke",
            ],
            "🪐",
          ),
          mc(
            "What tools did scientists use to study Earth and space?",
            [
              "satellites, telescopes, and photographs",
              "cars and buses",
              "globes and pencils",
              "books and maps",
            ],
            "🔭",
          ),
          mc(
            "What was the Moon?",
            [
              "Earth's natural satellite",
              "a star",
              "a planet",
              "the largest planet",
            ],
            "🌙",
          ),
          mc(
            "What did Lina discover?",
            [
              "Earth was part of a much larger solar system.",
              "Earth was the only planet.",
              "Jupiter was smaller than Earth.",
              "The Moon was a star.",
            ],
            "✨",
            "Option d is cut on the sheet (“The Moon was a s…”).",
          ),
        ],
        true,
      ),
      ex(
        "long",
        G.more,
        "Long vowels",
        "Graded Homework (16 Nov)",
        "🚂",
        [
          mc(
            "The boat is near the house. Which long vowel spelling?",
            ["oa (boat)", "ea (near)", "ou (house)"],
            "⛵",
            "boat: long o spelled oa.",
          ),
          mc(
            "The cake that mom made is delicious. Which long vowel spelling?",
            ["a_e (cake, made)", "o (mom)", "i (is)"],
            "🎂",
            "cake, made: long a spelled a_e.",
          ),
          mc(
            "The sheep’s color is brown. Which long vowel spelling?",
            ["ee (sheep)", "o (color)", "ow (brown)"],
            "🐑",
            "sheep: long e spelled ee.",
          ),
          mc(
            "Unicorns are magical. Which long vowel?",
            ["u (Unicorns): long u", "a (are)", "a (magical)"],
            "🦄",
            "Unicorns: long u spelled u.",
          ),
          mc(
            "The train is very crowded. Which long vowel spelling?",
            ["ai (train)", "ow (crowded)", "e (very)"],
            "🚂",
            "train: long a spelled ai.",
          ),
          mc(
            "Turn on the light. Which long vowel spelling?",
            ["igh (light)", "ur (Turn)", "o (on)"],
            "💡",
            "light: long i spelled igh.",
          ),
          mc(
            "The films we watched were funny. Which long vowel spelling?",
            ["e (we) · y (funny)", "i (films)", "a (watched)"],
            "🎬",
            "we: long e spelled e; funny: long e spelled y. No school key.",
          ),
          mc("Write a word: long i (i_e)", ["kite", "kit", "night"], "🪁"),
          mc("Write a word: long u (u_e)", ["cube", "cub", "cup"], "🧊"),
          mc("Write a word: long o (o)", ["go", "got", "boat"], "🟢"),
        ],
        true,
      ),
    ],
  };
})();
