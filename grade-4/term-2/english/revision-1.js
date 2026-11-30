// English · Grade 4 · Revision for the Mid-term exam of Term 2. Engine: shared/computer-lesson.js (data-subject="English").
// Made from the school's memo «Mid-Term 2 English Memo» (27 Nov 2026, 2 pages), in its order: Unit 2 Week 5 (4 words, poetry terms,
// suffixes -ly -ful -ness -less -fully -est, lyric poetry and haiku with rhyme, structure and character perspective, similes and metaphors,
// grammar: combining sentences, interjections, appositives, introductory phrases), Unit 3 Week 2 (silent letters, context clues).
// The page also loads unit2-week5.js and unit3-week2.js: ref("u2w5:vfill") takes exercise "vfill" of Unit 2 Week 5 (decks and games the same way).
// New here (no lesson has them): which sentence uses the word, your own sentence, the poetry terms, two unseen haiku and an unseen
// lyric poem (written for this revision: the exam's poem is "unseen"), the speaker's perspective, what each suffix means.
// No school key: the new answers are unverified (UNVERIFIED.md). Every new item has a scene that shows the sentence (the child reads with pictures).
// Left out: verb tenses (Unit 3 Week 2 grammar is not on the memo), the writing copybook (not scanned).
(function () {
  const D = window.EN_DATA || {};
  // ref("u2w5:csub", "exercises", g) → a copy of that week's exercise / deck / game, shown in section g of the revision
  const ref = (r, list, g) => {
    const [n, k] = r.split(":");
    return { ...D[n][list].find((x) => x.k === k), k: `${n}-${k}`, g };
  };
  const G = {
    words: "🔤 4 words",
    terms: "🎵 Poetry terms",
    sfx: "🔊 Suffixes",
    read: "📖 Lyric poetry and haiku",
    fig: "🧱 Similes and metaphors",
    gram: "🧩 Grammar",
    silent: "🔇 Silent letters",
    ctx: "🔍 Context clues",
  };
  const SC = (bg, items, cap) => ({ kind: "scene", bg, items, cap });
  const E = (e, x, y, s, a) => ({ e, x, y, s, ...(a ? { a } : {}) });
  const T = (t, x, y, c = "good", s = 8) => ({ t, x, y, s, c });
  const mc = (q, opts, vis, x) => ({
    type: "mc",
    q,
    opts,
    vis,
    ...(x ? { x } : {}),
  });
  const open = (q, a, vis) => ({ type: "open", q, a, vis }); // unverified: model answers
  // the pictures of the new poems
  const SEA = SC(
    "sky",
    [
      E("🌊", 30, 74, 30, "swing"),
      E("🦀", 62, 80, 18, "go"),
      E("🌅", 74, 30, 26, "float"),
    ],
    "the sea at sunset",
  );
  const SNOW = SC(
    "sky",
    [
      E("⛄", 34, 62, 32),
      E("🧒", 62, 66, 22, "pulse"),
      E("🧑", 78, 62, 26),
      E("❄️", 24, 20, 14, "float"),
    ],
    "a snowman with Dad",
  );
  const KITE = SC(
    "sky",
    [
      E("🪁", 66, 26, 28, "float"),
      E("🦋", 34, 30, 16, "swing"),
      E("🧒", 40, 74, 26),
      E("🌬️", 82, 54, 16, "float"),
    ],
    "my kite in the sky",
  );
  const SEA_T =
    "“Soft waves kiss the sand / A small crab runs to its home / The sun goes to sleep”";
  const SNOW_T =
    "“White snow on the hill / I build a snowman with Dad / We laugh in the cold”";
  const KITE_T =
    "“My kite goes up into the sky, / It dances like a butterfly. / I hold the string and feel so free, / The wind is singing just for me.”";

  window.LESSON = {
    n: "r2",
    key: "en4-mt2",
    grade: 4,
    title: "Mid-term 2 Revision",
    unit: "Term 2",
    book: "Wonders",
    hub: "../../term-1/english/index.html",
    imgDir: "img/unit2-week5",
    cover: "cover",
    question: {
      q: "What is on the English [Mid-term] exam?",
      a: "The [4 words], [poetry terms], [suffixes], a [poem] or [haiku] you have not seen, [similes and metaphors], [grammar], [silent letters] and [context clues].",
      img: "cover",
    },

    stories: [
      ...(D.u2w5.stories || []).map((s) => ({ ...s, g: G.read })),
      ...(D.u3w2.stories || []).map((s) => ({ ...s, g: G.ctx })),
    ],

    decks: [
      {
        k: "exam",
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
              "creative · descriptive · brittle · outstretched",
              "Read them, know what they mean, and use them in [your own sentences].",
            ],
            vis: SC("room", [
              E("🧑‍🎨", 22, 60, 22),
              E("📖", 44, 60, 20),
              E("🍪", 64, 60, 20, "shake"),
              E("🫱", 84, 60, 20),
            ]),
          },
          {
            t: "Poetry terms",
            lines: ["[simile] · [metaphor] · [rhyme] · [meter]"],
            vis: SC("sky", [E("📜", 34, 54, 32), E("🎵", 68, 36, 20, "float")]),
          },
          {
            t: "Phonics · Suffixes",
            lines: [
              "[-ly] quickly · [-ful] wonderful · [-ness] darkness",
              "[-less] painless · [-fully] carefully · [-est] fastest",
            ],
            vis: SC("plain", [
              T("quick", 30, 50, "plain", 10),
              T("+ ly", 66, 50, "good", 10),
            ]),
          },
          {
            t: "Reading · a poem you have not seen",
            lines: [
              "A [lyric poem] or a [haiku] you have [not seen] before.",
              "Rhyme and structure (lines, stanzas, 5-7-5) · the speaker’s [perspective] (what they think and feel).",
            ],
            src: "img/beauty-nature/leaves.jpg",
          },
          {
            t: "Vocabulary strategy · Similes and metaphors",
            lines: [
              "A [simile] uses [like] or [as]. A [metaphor] says one thing [is] another.",
            ],
            vis: SC("plain", [
              E("🧒", 32, 54, 30),
              T("=", 52, 54, "plain", 10),
              E("🦁", 72, 54, 30, "pulse"),
            ]),
          },
          {
            t: "Grammar",
            lines: [
              "[Combining sentences] with and · [interjections] (Wow!) · [appositives] (Sam, my brother,) · [introductory phrases] (After lunch,)",
            ],
            vis: SC("plain", [
              E("🧩", 36, 54, 30),
              E("😮", 68, 50, 26, "pop:0.6"),
            ]),
          },
          {
            t: "Unit 3 Week 2 · Silent letters",
            lines: [
              "knee · thumb · write · gnat · hour · autumn: we write the letter but do [not] say it.",
            ],
            vis: SC("plain", [
              E("🦵", 30, 54, 28),
              E("👍", 54, 54, 26),
              E("🤫", 78, 50, 24, "pulse"),
            ]),
          },
          {
            t: "Unit 3 Week 2 · Context clues",
            lines: ["Find the meaning of a new word in the words [around] it."],
            vis: SC("room", [
              E("📖", 36, 60, 30),
              E("🔍", 64, 46, 26, "swing"),
            ]),
          },
        ],
      },
      ref("u2w5:words", "decks", G.words),
      ref("u2w5:poetry", "decks", G.terms),
      ref("u2w5:suffix", "decks", G.sfx),
      {
        k: "unseen",
        g: G.read,
        t: "Three new poems",
        en: "Read them, then answer",
        ic: "🌊",
        cover: { vis: SEA },
        cards: [
          {
            t: "Haiku 1 · The Sea",
            lines: [
              "Soft waves kiss the sand (5)",
              "A small crab runs to its home (7)",
              "The sun goes to sleep (5)",
            ],
            vis: SEA,
          },
          {
            t: "Haiku 2 · Snow Day",
            lines: [
              "White snow on the hill (5)",
              "I build a snowman with Dad (7)",
              "We laugh in the cold (5)",
            ],
            vis: SNOW,
          },
          {
            t: "A lyric poem · My Kite",
            lines: [
              "My kite goes up into the [sky],",
              "It dances like a [butterfly].",
              "I hold the string and feel so [free],",
              "The wind is singing just for [me].",
            ],
            vis: KITE,
          },
        ],
      },
      ref("u2w5:figure", "decks", G.fig),
      ref("u2w5:combine", "decks", G.gram),
      ref("u2w5:phrases", "decks", G.gram),
      ref("u3w2:silent", "decks", G.silent),
      ref("u3w2:context", "decks", G.ctx),
    ],
    ideas: [],

    games: [
      ref("u2w5:vmatch", "games", G.words),
      ref("u2w5:rhyme", "games", G.terms),
      ref("u2w5:sbuild", "games", G.sfx),
      ref("u2w5:smsort", "games", G.fig),
      ref("u3w2:sgame", "games", G.silent),
      ref("u3w2:cmatch", "games", G.ctx),
    ],

    exercises: [
      // Unit 2 Week 5 · the 4 words
      ref("u2w5:vfill", "exercises", G.words),
      {
        k: "vuse",
        g: G.words,
        t: "Which sentence is right?",
        en: "The word used the right way",
        ic: "✅",
        from: "Memo: use the words in sentences",
        items: [
          mc(
            "Which sentence uses [brittle] the right way?",
            [
              "The old leaf was brittle and broke in my hand.",
              "The brittle pillow was soft and fluffy.",
              "My dog is brittle because he runs fast.",
            ],
            SC(
              "grass",
              [
                E("🍂", 40, 50, 30, "shake"),
                E("✋", 64, 62, 24),
                E("💥", 52, 30, 14, "pop:1"),
              ],
              "it breaks easily",
            ),
            "[brittle] = hard, but it breaks easily. A dry leaf breaks.",
          ),
          mc(
            "Which sentence uses [creative] the right way?",
            [
              "Mia is creative: she made a robot from old boxes.",
              "The creative rock sat on the road.",
              "I was creative, so I slept all day.",
            ],
            SC(
              "room",
              [
                E("👧", 30, 60, 28),
                E("📦", 56, 66, 20),
                E("🤖", 76, 56, 26, "pop:0.8"),
                E("💡", 30, 24, 14, "pulse"),
              ],
              "a new idea",
            ),
            "[creative] = good at making new things and new ideas.",
          ),
          mc(
            "Which sentence uses [descriptive] the right way?",
            [
              "The descriptive story told us about the big, green, scary dragon.",
              "The descriptive cup fell and broke.",
              "He ran descriptive to school.",
            ],
            SC(
              "room",
              [
                E("📖", 30, 62, 28),
                E("💭", 64, 34, 30),
                E("🐉", 64, 34, 16, "pop:0.6"),
              ],
              "I can see it in my mind",
            ),
            "[descriptive] = it tells clearly how something looks, sounds or feels.",
          ),
          mc(
            "Which sentence uses [outstretched] the right way?",
            [
              "The bird flew with its wings outstretched.",
              "The outstretched soup was hot.",
              "I outstretched my homework yesterday.",
            ],
            SC(
              "sky",
              [
                E("🦅", 50, 40, 36, "float"),
                E("☁️", 20, 24, 16),
                E("☁️", 82, 30, 14),
              ],
              "wings stretched out",
            ),
            "[outstretched] = stretched out as far as possible.",
          ),
        ],
      },
      {
        k: "vown",
        g: G.words,
        t: "Your own sentence",
        en: "Say it, then write it",
        ic: "✍️",
        from: "Memo: use the words in sentences of your own",
        items: [
          open(
            "Make your own sentence with [creative].",
            "My sister is very creative: she draws comics about our cat.",
            SC(
              "room",
              [
                E("👧", 30, 60, 28),
                E("✏️", 52, 50, 18, "swing"),
                E("🐈", 74, 62, 26),
              ],
              "drawing comics",
            ),
          ),
          open(
            "Make your own sentence with [descriptive].",
            "I wrote a descriptive poem about the noisy, crowded beach.",
            SC(
              "sky",
              [
                E("📝", 30, 60, 26),
                E("🏖️", 66, 62, 30),
                E("🌞", 80, 22, 16, "pulse"),
              ],
              "a poem about the beach",
            ),
          ),
          open(
            "Make your own sentence with [brittle].",
            "The ice on the pond was thin and brittle, so we did not walk on it.",
            SC(
              "sky",
              [
                E("🧊", 40, 66, 28, "shake"),
                E("🚫", 64, 40, 18),
                E("🚶", 78, 62, 22),
              ],
              "thin ice breaks",
            ),
          ),
          open(
            "Make your own sentence with [outstretched].",
            "The baby ran to Grandma with outstretched arms.",
            SC(
              "room",
              [E("👶", 30, 64, 24, "go"), E("👵", 72, 58, 32)],
              "arms out for a hug",
            ),
          ),
        ],
      },
      // poetry terms
      {
        k: "terms",
        g: G.terms,
        t: "Simile, metaphor, rhyme, meter",
        en: "What is it?",
        ic: "🎵",
        from: "Memo: poetry terms",
        keep: true,
        items: [
          mc(
            "Two things are compared with [like] or [as]. What is it?",
            ["a simile", "a metaphor", "a rhyme", "meter"],
            SC(
              "sky",
              [
                E("🏊", 32, 66, 28, "go"),
                T("like", 52, 30),
                E("🐟", 74, 66, 24, "swing"),
              ],
              "She swims like a fish.",
            ),
            "“She swims [like] a fish” is a simile.",
          ),
          mc(
            "Two things are compared [without] like or as: one thing [is] the other. What is it?",
            ["a metaphor", "a simile", "a rhyme", "meter"],
            SC(
              "night",
              [
                E("⭐", 30, 30, 18, "blink"),
                T("=", 52, 54, "light", 10),
                E("💎", 72, 60, 24, "pulse"),
              ],
              "The stars are diamonds.",
            ),
            "“The stars [are] diamonds” is a metaphor.",
          ),
          mc(
            "Words end with the [same sound]: cat, hat, bat. What is it?",
            ["rhyme", "meter", "a simile", "a metaphor"],
            SC(
              "room",
              [
                E("🐈", 24, 56, 24),
                E("🎩", 50, 56, 24),
                E("🦇", 76, 56, 24, "float"),
              ],
              "cat · hat · bat",
            ),
          ),
          mc(
            "The [beat] of the lines: how many syllables each line has. What is it?",
            ["meter", "rhyme", "a simile", "a stanza"],
            SC(
              "plain",
              [
                T("gol", 30, 46, "good", 12),
                T("den", 64, 46, "good", 12),
                E("👏", 30, 78, 14, "pop:0.2"),
                E("👏", 64, 78, 14, "pop:0.8"),
              ],
              "clap the beats",
            ),
          ),
          mc(
            "“The moon is a big silver ball.” What is it?",
            ["a metaphor", "a simile", "a rhyme", "meter"],
            SC(
              "night",
              [
                E("🌕", 40, 36, 32, "pulse"),
                T("=", 60, 40, "light", 10),
                E("⚪", 78, 40, 20),
              ],
              "moon = ball",
            ),
            "No like or as: the moon [is] a ball. A metaphor.",
          ),
          mc(
            "“He is as tall as a tree.” What is it?",
            ["a simile", "a metaphor", "a rhyme", "meter"],
            SC(
              "grass",
              [
                E("🧍", 34, 56, 34),
                T("as tall as", 54, 22),
                E("🌳", 74, 52, 40),
              ],
              "tall like a tree",
            ),
            "It uses [as … as]: a simile.",
          ),
          mc(
            "Which word [rhymes] with [rain]?",
            ["train", "rainbow", "run", "red"],
            SC(
              "rain",
              [E("🌧️", 32, 34, 28), E("🚆", 68, 66, 28, "go")],
              "rain · train",
            ),
            "rain – tr[ain]: the same end sound.",
          ),
          mc(
            "“I like to play out in the sun.” How many [syllables] does this line have?",
            ["8", "6", "10", "5"],
            SC(
              "grass",
              [
                E("🧒", 36, 62, 28, "pulse"),
                E("☀️", 72, 24, 24, "pulse"),
                E("⚽", 60, 72, 14),
              ],
              "I-like-to-play-out-in-the-sun",
            ),
            "I / like / to / play / out / in / the / sun = 8 beats.",
          ),
        ],
      },
      // suffixes
      {
        k: "smeaning",
        g: G.sfx,
        t: "What does the suffix mean?",
        en: "-ly, -ful, -ness, -less, -fully, -est",
        ic: "🧱",
        from: "Memo: suffixes",
        items: [
          mc(
            "The dog is [fearless]. What does it mean?",
            ["without fear", "full of fear", "very scared"],
            SC(
              "grass",
              [E("🐕", 40, 60, 30, "pulse"), E("🐻", 74, 56, 32)],
              "no fear",
            ),
            "fear + [less] = without fear.",
          ),
          mc(
            "The box is [colorful]. What does it mean?",
            ["full of colors", "without colors", "the most colors"],
            SC(
              "room",
              [E("🎁", 48, 56, 34, "pop:0.3"), E("🌈", 76, 28, 18, "float")],
              "many colors",
            ),
            "color + [ful] = full of color.",
          ),
          mc(
            "The turtle walks [slowly]. What does it mean?",
            ["in a slow way", "without slow", "the slowest"],
            SC("grass", [E("🐢", 40, 66, 30, "go")], "slow"),
            "slow + [ly] = in a slow way.",
          ),
          mc(
            "We were happy to see the [kindness] of our neighbor. What does [kindness] mean?",
            ["being kind", "without kind", "in a kind way"],
            SC(
              "room",
              [
                E("🧑", 32, 60, 28),
                E("🍲", 52, 60, 18, "pop:0.6"),
                E("👵", 74, 60, 28),
              ],
              "being kind",
            ),
            "kind + [ness] = being kind.",
          ),
          mc(
            "The cheetah is the [fastest] animal on land. What does it mean?",
            ["the most fast", "not fast", "full of fast"],
            SC(
              "grass",
              [
                E("🐆", 30, 62, 30, "go"),
                E("🐎", 62, 66, 22),
                E("🐢", 84, 72, 14),
              ],
              "number 1",
            ),
            "fast + [est] = the most fast.",
          ),
          mc(
            "Carry the eggs [carefully]. What does it mean?",
            ["in a way full of care", "without care", "the most care"],
            SC(
              "room",
              [
                E("🧒", 34, 60, 28),
                E("🥚", 56, 56, 16, "shake"),
                E("🥚", 66, 56, 16, "shake"),
              ],
              "slow, so they don't break",
            ),
            "care + [fully] = in a way full of care.",
          ),
        ],
      },
      ref("u2w5:sfx1", "exercises", G.sfx),
      ref("u2w5:ssort", "exercises", G.sfx),
      ref("u2w5:smean", "exercises", G.sfx),
      ref("u2w5:smiss", "exercises", G.sfx),
      ref("u2w5:sfx2", "exercises", G.sfx),
      ref("u2w5:sspell", "exercises", G.sfx),
      // reading: lyric poetry and haiku (unseen)
      {
        k: "haiku",
        g: G.read,
        t: "Two haiku you have not seen",
        en: "The Sea · Snow Day",
        ic: "🌊",
        from: "Memo: genre study, haiku (unseen text)",
        keep: true,
        items: [
          mc(
            `${SEA_T} What kind of poem is it?`,
            ["a haiku", "a story", "a letter"],
            SEA,
            "3 lines, 5-7-5 syllables, about nature: a haiku.",
          ),
          mc(`${SEA_T} How many [lines] does it have?`, ["3", "4", "5"], SEA),
          mc(
            `${SEA_T} How many syllables are in the [second] line?`,
            ["7", "5", "6"],
            SEA,
            "A / small / crab / runs / to / its / home = 7.",
          ),
          mc(
            `${SEA_T} What is the haiku about?`,
            ["the sea in the evening", "a snowman", "a school day"],
            SEA,
          ),
          mc(
            `${SEA_T} “The sun goes to sleep.” What does it mean?`,
            [
              "The sun goes down: it is evening.",
              "The sun is tired in bed.",
              "It is morning.",
            ],
            SC(
              "sky",
              [E("🌅", 50, 60, 40, "float"), E("🌙", 80, 22, 16, "pop:1")],
              "the sun goes down",
            ),
          ),
          mc(
            `${SNOW_T} Count the syllables of each line.`,
            ["5 · 7 · 5", "5 · 5 · 5", "7 · 5 · 7"],
            SNOW,
            "White snow on the hill = 5 · I build a snow-man with Dad = 7 · We laugh in the cold = 5.",
          ),
          mc(
            `${SNOW_T} Does this haiku rhyme?`,
            [
              "No. A haiku does not need to rhyme.",
              "Yes, every line rhymes.",
              "Yes, lines 1 and 2 rhyme.",
            ],
            SNOW,
            "hill · Dad · cold: no rhyme. A haiku counts syllables.",
          ),
          mc(
            `${SNOW_T} What season is it?`,
            ["winter", "summer", "spring"],
            SNOW,
          ),
        ],
      },
      {
        k: "lyric",
        g: G.read,
        t: "A lyric poem you have not seen",
        en: "My Kite: rhyme and structure",
        ic: "🪁",
        from: "Memo: lyric poetry, rhyme and structure",
        keep: true,
        items: [
          mc(
            `${KITE_T} What kind of poem is it?`,
            ["a lyric poem", "a haiku", "a fable"],
            KITE,
            "It tells the speaker’s [feelings] and it rhymes, like a song.",
          ),
          mc(
            `${KITE_T} How many [stanzas] does it have?`,
            ["1", "2", "4"],
            KITE,
            "4 lines with no space between them = 1 stanza.",
          ),
          mc(
            `${KITE_T} Which word rhymes with [sky]?`,
            ["butterfly", "free", "string"],
            SC(
              "sky",
              [E("☁️", 30, 30, 26), E("🦋", 70, 50, 26, "swing")],
              "sky · butterfly",
            ),
          ),
          mc(
            `${KITE_T} Which word rhymes with [free]?`,
            ["me", "kite", "wind"],
            KITE,
          ),
          mc(
            `${KITE_T} What is the rhyme scheme?`,
            ["AABB", "ABAB", "no rhyme"],
            KITE,
            "sky – butterfly (A A), free – me (B B).",
          ),
          mc(
            `${KITE_T} “It dances like a butterfly.” What is it?`,
            ["a simile", "a metaphor", "a haiku"],
            SC(
              "sky",
              [
                E("🪁", 32, 36, 26, "swing"),
                T("like", 52, 30),
                E("🦋", 72, 40, 24, "swing"),
              ],
              "kite like a butterfly",
            ),
            "It uses [like]: a simile.",
          ),
          mc(
            `${KITE_T} The lines all have 8 syllables. What is this beat called?`,
            ["meter", "rhyme", "a simile"],
            SC(
              "plain",
              [
                T("My kite goes up in-to the sky", 50, 40, "good", 7),
                E("👏", 50, 74, 16, "pulse"),
              ],
              "8 claps",
            ),
          ),
        ],
      },
      {
        k: "persp",
        g: G.read,
        t: "The speaker’s perspective",
        en: "What does the speaker think and feel?",
        ic: "💭",
        from: "Memo: character perspective",
        keep: true,
        items: [
          mc(
            "Who is the [speaker] of a poem?",
            [
              "the person who talks in the poem (I, me, we)",
              "the person who reads the poem",
              "the title",
            ],
            SC(
              "stage",
              [E("🧒", 44, 60, 32), E("💬", 66, 30, 22, "pop:0.5")],
              "I, me, we",
            ),
          ),
          mc(
            "What is the speaker’s [perspective]?",
            [
              "what the speaker thinks and feels",
              "how many lines there are",
              "the words that rhyme",
            ],
            SC(
              "plain",
              [
                E("🧒", 36, 62, 30),
                E("💭", 64, 32, 26, "pop:0.5"),
                E("❤️", 64, 32, 12, "pulse"),
              ],
              "thinks and feels",
            ),
          ),
          mc(
            `${KITE_T} How does the speaker feel?`,
            ["happy and free", "sad and lonely", "scared of the wind"],
            SC(
              "sky",
              [E("😄", 40, 66, 30, "pulse"), E("🪁", 70, 26, 24, "float")],
              "happy and free",
            ),
            "Clue: “I … feel so [free]”, “just for [me]”.",
          ),
          mc(
            `${KITE_T} Which words tell you the speaker’s feeling?`,
            ["feel so free", "into the sky", "I hold the string"],
            KITE,
          ),
          mc(
            `${SNOW_T} How does the speaker feel?`,
            [
              "happy: they laugh with Dad",
              "angry at the snow",
              "tired and cold",
            ],
            SC(
              "sky",
              [E("😆", 36, 60, 28, "pulse"), E("⛄", 66, 60, 30)],
              "laughing in the snow",
            ),
            "Clue: “We [laugh] in the cold.”",
          ),
          mc(
            "In “Deer”, where is the speaker when the poem begins?",
            ["in a car at night", "in a forest in the day", "at school"],
            { src: "img/deer/deer.jpg" },
            "The [headlights] shine on the deer, so the speaker is in a car at night.",
          ),
          open(
            `${KITE_T} Say how the speaker feels, and the words that show it.`,
            "The speaker feels happy and free. The poem says “I hold the string and feel so free” and “The wind is singing just for me.”",
            KITE,
          ),
        ],
      },
      // similes and metaphors
      ref("u2w5:deerfig", "exercises", G.fig),
      ref("u2w5:fig1", "exercises", G.fig),
      ref("u2w5:fig2", "exercises", G.fig),
      ref("u2w5:fig3", "exercises", G.fig),
      // grammar
      ref("u2w5:csub", "exercises", G.gram),
      ref("u2w5:cpred", "exercises", G.gram),
      ref("u2w5:cpairs", "exercises", G.gram),
      ref("u2w5:ctest", "exercises", G.gram),
      ref("u2w5:pai1", "exercises", G.gram),
      ref("u2w5:pai2", "exercises", G.gram),
      ref("u2w5:proof", "exercises", G.gram),
      // Unit 3 Week 2 · silent letters
      ref("u3w2:silent", "exercises", G.silent),
      ref("u3w2:lsort", "exercises", G.silent),
      ref("u3w2:lmean", "exercises", G.silent),
      ref("u3w2:lmiss", "exercises", G.silent),
      ref("u3w2:lspell", "exercises", G.silent),
      // Unit 3 Week 2 · context clues
      ref("u3w2:ctx1", "exercises", G.ctx),
      ref("u3w2:ctx2", "exercises", G.ctx),
    ],
  };
})();
