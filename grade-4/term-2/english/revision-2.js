// English · Grade 4 · Revision for the Final exam of Term 2 (Word Trail). Engine: shared/topic-quest.js (format at the top of that file).
// Topics: the school's memo «English-G4-FinalTerm2-Memo» (29 Dec 2026, 1 page): Unit 3 Week 2 verb tenses; Unit 3 Week 5 vocabulary (8 words),
// compound words, Greek roots, argumentative text (reread, maps and headings, author's claim), writing.
// Every task is new: nothing is copied from the lessons (the lessons have the booklets' exercises). No school key: the answers are unverified.
// PREVIEW: only the first four topics have tasks.
(function () {
  const mc = (e, q, o, x) => ({ type: "mc", e, q, o, x });
  const fix = (e, s, o, x) => ({ type: "fix", e, s, o, x });
  const build = (e, from, q, a, more, x) => ({
    type: "build",
    e,
    from,
    q,
    a,
    more,
    x,
  });
  const find = (e, s, x) => ({
    type: "find",
    e,
    what: "compound words",
    s,
    x,
  });
  const write = (e, word, q, a) => ({ type: "write", e, word, q, a });

  const CLUES = {
    t: "Look for the time clue",
    lines: [
      "every day → plays · right now → is playing",
      "yesterday → played · at 5 yesterday → was playing",
      "tomorrow → will play · at 5 tomorrow → will be playing",
    ],
  };

  const ROOTS = {
    t: "The 8 Greek roots",
    lines: [
      "phys = nature, body · hydro = water · photo = light · astro = stars",
      "chron = time · gen = race, kind · agr = field · tech = art, skill, method",
    ],
  };

  window.TOPIC_QUEST = {
    key: "g4en-t2-final",
    hub: "../../term-1/english/index.html",
    eyebrow: "Grade 4 English · Final exam, Term 2",
    title: ["Word", "Trail"],
    games: { price: 2, secs: 120, bonus: 30 },
    topics: [
      {
        k: "tenses",
        ic: "⏰",
        t: "Verb tenses",
        sub: "Past, present, future",
        c: "cool",
        videos: [
          { t: "Yesterday, today, tomorrow", video: "u3w2-tenses-dino" },
          { t: "Verb tenses", video: "u3w2-tenses" },
        ],
        tasks: [
          {
            k: "clues",
            ic: "🔎",
            t: "Time detective",
            how: "Find the time clue, choose the verb",
            rule: CLUES,
            items: [
              mc(
                "🌧️ 🚶",
                "Look! Dave ___ to school in the rain.",
                ["is walking", "walks", "walked"],
                "“Look!” means it is happening right now.",
              ),
              mc(
                "👵 🍞",
                "Grandma ___ fresh bread every Friday.",
                ["bakes", "is baking", "will be baking"],
                "“Every Friday” is a habit.",
              ),
              mc(
                "🌙 👂",
                "Last night, we ___ a loud noise.",
                ["heard", "hear", "will hear"],
                "“Last night” is over: hear → heard.",
              ),
              mc(
                "🕗 🪥",
                "At 8 o’clock last night, I ___ my teeth.",
                ["was brushing", "am brushing", "will be brushing"],
                "It was going on at one time in the past.",
              ),
              mc(
                "🌥️ ☔",
                "Take an umbrella. It ___ tomorrow.",
                ["will rain", "rained", "was raining"],
                "“Tomorrow” is the future.",
              ),
              mc(
                "🕔 🍽️",
                "Don’t call at 5 tomorrow. We ___ dinner.",
                ["will be eating", "were eating", "ate"],
                "It will be going on at one time in the future.",
              ),
            ],
          },
          {
            k: "story",
            ic: "🐐",
            t: "The hungry goat",
            how: "Finish the story",
            keep: true,
            rule: CLUES,
            items: [
              mc(
                "👦 👦 🚜",
                "Yesterday, Alex and Lucas ___ a farm.",
                ["visited", "visit", "will visit"],
                "“Yesterday” is over.",
              ),
              mc(
                "🚶 🐐",
                "While they ___ to the barn, a goat jumped out!",
                ["were walking", "are walking", "will walk"],
                "They were in the middle of walking when the goat jumped.",
              ),
              mc(
                "🐐 🧢",
                "The goat ___ Lucas’s hat and ran away.",
                ["took", "takes", "will take"],
                "The story is in the past: took … and ran.",
              ),
              mc(
                "👀 🐐",
                "“Look! It ___ my hat!” said Lucas.",
                ["is eating", "eats", "was eating"],
                "Lucas is watching it right now.",
              ),
              mc(
                "👨‍🌾 😄",
                "The farmer said, “That goat ___ hats every day!”",
                ["eats", "is eating", "will be eating"],
                "“Every day” is a habit.",
              ),
              mc(
                "🧢 🏠",
                "“Next time, I ___ my hat at home,” said Lucas.",
                ["will leave", "left", "was leaving"],
                "“Next time” is the future.",
              ),
            ],
          },
          {
            k: "fix",
            ic: "🛠️",
            t: "Fix the verb",
            how: "Find the mistake and repair it",
            rule: CLUES,
            items: [
              fix(
                "♟️ 👦",
                "Right now, the boys [was] playing chess.",
                ["are", "is", "were"],
                "Right now, and more than one boy: are.",
              ),
              fix(
                "👧 📖",
                "My sister [study] English every evening.",
                ["studies", "studys", "studying"],
                "One person, a habit: study → studies.",
              ),
              fix(
                "👩 💡",
                "Yesterday, Mom [buys] a new lamp.",
                ["bought", "buyed", "will buy"],
                "“Yesterday” is over: buy → bought.",
              ),
              fix(
                "🏛️ 🎟️",
                "Tomorrow, we will [visited] the museum.",
                ["visit", "visiting", "visits"],
                "After “will”, the verb does not change.",
              ),
              fix(
                "🕖 🍲",
                "At 7 last night, Dad was [cook] soup.",
                ["cooking", "cooked", "cooks"],
                "was + verb-ing.",
              ),
            ],
          },
          {
            k: "machine",
            ic: "🚀",
            t: "Time machine",
            how: "Move the sentence to another time",
            rule: {
              t: "The six tenses",
              lines: [
                "simple: plays · played · will play",
                "progressive: is playing · was playing · will be playing",
              ],
            },
            items: [
              build(
                "⚽ 👦",
                "Lucas plays football.",
                "Make it present progressive.",
                "Lucas is playing football.",
                ["was", "plays"],
                "is + playing: right now.",
              ),
              build(
                "✉️ 👧",
                "She writes a letter.",
                "Make it past simple.",
                "She wrote a letter.",
                ["writed", "will"],
                "write → wrote.",
              ),
              build(
                "🎬 🍿",
                "They watch a film.",
                "Make it past progressive.",
                "They were watching a film.",
                ["was", "watched"],
                "they → were + watching.",
              ),
              build(
                "👨 🧺",
                "I help my dad.",
                "Make it future simple.",
                "I will help my dad.",
                ["helped", "am"],
                "will + help.",
              ),
              build(
                "✈️ 🏛️",
                "We fly to Rome.",
                "Make it future progressive.",
                "We will be flying to Rome.",
                ["are", "flew"],
                "will be + flying.",
              ),
            ],
          },
        ],
      },
      {
        k: "words",
        ic: "🔤",
        t: "8 words",
        sub: "Know them, use them",
        c: "ke",
        videos: [{ t: "The week’s words", video: "u3w5-vocabulary" }],
        tasks: [
          {
            k: "which",
            ic: "💬",
            t: "What is the word?",
            how: "Read what happens, choose the word",
            items: [
              mc(
                "🤖 🩺",
                "Doctors now have robots that help them. These new steps forward are medical ___.",
                ["advancements", "concern", "agriculture"],
                "Advancements are new, better ways of doing things.",
              ),
              mc(
                "🌾 🐄",
                "Omar learns how to grow wheat and raise cows. He studies ___.",
                ["agriculture", "resistance", "advancements"],
                "Agriculture is growing crops and raising farm animals.",
              ),
              mc(
                "🐪 🏜️",
                "A camel has a hump and long eyelashes. These are its ___.",
                ["characteristics", "advancements", "agriculture"],
                "Characteristics are what make something what it is.",
              ),
              mc(
                "👧 🪟",
                "Mona’s brother is very late. She looks out of the window with ___.",
                ["concern", "agriculture", "resistance"],
                "Concern is a worry.",
              ),
              mc(
                "🐱 🐶",
                "“Cats are the best!” “No, dogs are!” The two friends ___.",
                ["disagree", "inherit", "prevalent"],
                "They have different opinions.",
              ),
              mc(
                "👩 👶",
                "Children can ___ their mother’s green eyes.",
                ["inherit", "disagree", "concern"],
                "Inherit is to get something from your parents.",
              ),
              mc(
                "🎒 🏫",
                "Almost every student has a backpack. Backpacks are ___ at school.",
                ["prevalent", "inherit", "disagree"],
                "Prevalent means common, almost everywhere.",
              ),
              mc(
                "🐛 🧴",
                "The spray does not hurt the bugs any more. They have a ___ to it.",
                ["resistance", "concern", "agriculture"],
                "Resistance is fighting against something.",
              ),
            ],
          },
          {
            k: "right",
            ic: "🕵️",
            t: "Which one makes sense?",
            how: "Choose the sentence that uses the word well",
            items: [
              mc(
                "📱 🏙️",
                "Which sentence uses “prevalent” well?",
                [
                  "Phones are prevalent: almost everyone has one.",
                  "Blue lions are prevalent: nobody has seen one.",
                ],
                "Prevalent things are almost everywhere.",
              ),
              mc(
                "🍕 🐟",
                "Which sentence uses “disagree” well?",
                [
                  "We disagree: I want pizza and he wants fish.",
                  "We disagree: we both want pizza.",
                ],
                "To disagree is to have different opinions.",
              ),
              mc(
                "🐕 🐶",
                "Which sentence uses “inherit” well?",
                [
                  "Puppies inherit brown fur from their parents.",
                  "I inherit a sandwich at lunch every day.",
                ],
                "You inherit something from your parents.",
              ),
              mc(
                "🌾 🥛",
                "Which sentence uses “agriculture” well?",
                [
                  "Agriculture gives us wheat, fruit and milk.",
                  "Agriculture gives us films and songs.",
                ],
                "Agriculture is farming.",
              ),
              mc(
                "🌱 🦠",
                "Which sentence uses “resistance” well?",
                [
                  "The plant has resistance, so it does not get sick.",
                  "The plant has resistance, so it always gets sick.",
                ],
                "Resistance is fighting against something.",
              ),
            ],
          },
          {
            k: "pairs",
            ic: "🧩",
            t: "Find the pairs",
            how: "Match each word to an example",
            keep: true,
            items: [
              {
                type: "match",
                q: "Match each word to its example",
                p: [
                  ["🌾", "agriculture", "A farmer plants corn."],
                  ["🚄", "advancements", "Trains are faster and safer now."],
                  ["😟", "concern", "“I hope the little bird is OK.”"],
                  ["🧬", "inherit", "“I got my dad’s curly hair.”"],
                ],
              },
              {
                type: "match",
                q: "Match each word to its example",
                p: [
                  ["🙅", "disagree", "“No, I don’t think so!”"],
                  ["🌍", "prevalent", "You can see it everywhere."],
                  ["🛡️", "resistance", "The body fights the germs."],
                  ["🦒", "characteristics", "A long neck and brown spots."],
                ],
              },
            ],
          },
          {
            k: "own",
            ic: "✍️",
            t: "My sentences",
            how: "Write or say your own sentence",
            items: [
              write(
                "🍦 🍫",
                "disagree",
                "You and a friend like different things. What happens?",
                "My friend and I disagree about the best ice cream.",
              ),
              write(
                "🐈 🤒",
                "concern",
                "Your cat is sick. How do you look at it?",
                "I look at my sick cat with concern.",
              ),
              write(
                "🚲 🏘️",
                "prevalent",
                "What do you see everywhere in your town?",
                "Cars are prevalent in my town.",
              ),
              write(
                "👨 👦",
                "inherit",
                "What can a child get from a parent?",
                "Children can inherit brown eyes from their dad.",
              ),
            ],
          },
        ],
      },
      {
        k: "compound",
        ic: "🏕️",
        t: "Compound words",
        sub: "camp + fire",
        c: "green",
        videos: [{ t: "Compound words", video: "u3w5-compound-words" }],
        tasks: [
          {
            k: "hunt",
            ic: "🔦",
            t: "Word hunt",
            how: "Find the compound words in the story",
            keep: true,
            rule: {
              t: "A compound word",
              lines: [
                "Two small words make one new word: sun + flower = sunflower.",
                "Can you cut it into two real words?",
              ],
            },
            items: [
              find(
                "👦 🎒",
                "Alex put a [flashlight] and a [raincoat] in his [backpack].",
                "flash + light, rain + coat, back + pack.",
              ),
              find(
                "🌅 🌊",
                "The boys walked to an old [lighthouse] at [sunset].",
                "light + house, sun + set.",
              ),
              find(
                "👣 ⭐",
                "They saw [footprints] and a [starfish] on the sand.",
                "foot + prints, star + fish.",
              ),
              find(
                "🌕 👒",
                "Suddenly, the [moonlight] showed a [scarecrow] in a big hat!",
                "moon + light, scare + crow.",
              ),
              find(
                "😄 🌳",
                "[Nobody] was scared, and they ran home to the [treehouse].",
                "no + body, tree + house.",
              ),
            ],
          },
          {
            k: "join",
            ic: "🔗",
            t: "Join the parts",
            how: "Match two small words to make a new one",
            keep: true,
            items: [
              {
                type: "match",
                q: "Make compound words: animals and things",
                p: [
                  ["⌨️", "key", "board"],
                  ["🪼", "jelly", "fish"],
                  ["🦗", "grass", "hopper"],
                  ["🧑‍🦽", "wheel", "chair"],
                ],
              },
              {
                type: "match",
                q: "Make compound words: people and things",
                p: [
                  ["🚒", "fire", "fighter"],
                  ["📰", "news", "paper"],
                  ["👂", "ear", "ring"],
                  ["🚀", "space", "ship"],
                ],
              },
            ],
          },
          {
            k: "whatis",
            ic: "🤔",
            t: "What is it called?",
            how: "Read the meaning, choose the word",
            items: [
              mc(
                "🚢 💡",
                "A tall house with a bright light for ships is a ___.",
                ["lighthouse", "houselight", "treehouse"],
                "The second word says what it is: a house.",
              ),
              mc(
                "🌧️ 🧥",
                "A coat for a rainy day is a ___.",
                ["raincoat", "coatrain", "rainbow"],
                "The second word says what it is: a coat.",
              ),
              mc(
                "🌊 ⭐",
                "A sea animal that looks like a star is a ___.",
                ["starfish", "fishstar", "goldfish"],
                "star + fish.",
              ),
              mc(
                "🏖️ 👣",
                "The mark of a foot in the sand is a ___.",
                ["footprint", "printfoot", "football"],
                "foot + print.",
              ),
              mc(
                "🌾 🐦",
                "It stands in a field and scares the crows. It is a ___.",
                ["scarecrow", "crowscare", "grasshopper"],
                "scare + crow.",
              ),
              mc(
                "🏕️ 🔦",
                "You hold this light in your hand in the dark. It is a ___.",
                ["flashlight", "lightflash", "sunlight"],
                "flash + light.",
              ),
            ],
          },
          {
            k: "test",
            ic: "🎯",
            t: "Exam practice",
            how: "Choose the right compound word",
            items: [
              mc(
                "📰 ☕",
                "Which of these is a compound word?",
                ["newspaper", "reading", "teacher"],
                "news + paper. “Reading” and “teacher” only have an ending: -ing, -er.",
              ),
              mc(
                "🧁 🕯️",
                "Which word is not a compound word?",
                ["candle", "cupcake", "popcorn"],
                "cup + cake, pop + corn. “Candle” has no two words in it.",
              ),
              mc(
                "🍨 ✏️",
                "“Ice cream” is a compound word too. How do we write it?",
                ["as two words", "as one word", "with a hyphen (-)"],
                "Some compound words are written as separate words, like “school day”.",
              ),
              mc(
                "🏃 😓",
                "You are tired. Don’t ___ it, sit down!",
                ["overdo", "overhead", "undertake"],
                "To overdo is to do too much.",
              ),
              mc(
                "⌚ 💦",
                "My watch is ___, so I can swim with it.",
                ["waterproof", "blindfold", "overhead"],
                "Waterproof things keep water out.",
              ),
              mc(
                "✈️ ☁️",
                "Look up! A plane is flying ___.",
                ["overhead", "overdo", "yourself"],
                "Overhead means above your head.",
              ),
              mc(
                "📢 🏟️",
                "The crowd heard the winner’s name from the ___.",
                ["loudspeaker", "yardstick", "bedspread"],
                "A loudspeaker makes a voice loud.",
              ),
            ],
          },
        ],
      },
      {
        k: "roots",
        ic: "🏛️",
        t: "Greek roots",
        sub: "hydro, photo, astro…",
        c: "pe",
        videos: [
          { t: "Greek roots", video: "u3w5-greek-roots" },
          {
            t: "Grade 4 English: Greek roots",
            video: "u3w5-grade-4-english-greek-roots",
          },
        ],
        tasks: [
          {
            k: "mean",
            ic: "🔑",
            t: "The 8 roots",
            how: "Match each root to its clue",
            keep: true,
            items: [
              {
                type: "match",
                q: "What does each root make you think of?",
                p: [
                  ["🔤", "hydro", "a glass of water"],
                  ["🔤", "photo", "a bright light"],
                  ["🔤", "astro", "stars in the sky"],
                  ["🔤", "phys", "nature and your body"],
                ],
              },
              {
                type: "match",
                q: "And these roots?",
                p: [
                  ["🔤", "chron", "a clock: time"],
                  ["🔤", "agr", "a farmer’s field"],
                  ["🔤", "tech", "skill: how to do or make things"],
                  ["🔤", "gen", "a family, the same kind"],
                ],
              },
            ],
          },
          {
            k: "guess",
            ic: "🕵️",
            t: "New word, old root",
            how: "Use the root to guess the word",
            rule: ROOTS,
            items: [
              mc(
                "🏃 🥵",
                "After the long run, Lucas was dehydrated. What did he need?",
                ["water", "light", "time"],
                "hydr = water. Dehydrated: without enough water.",
              ),
              mc(
                "🖨️ 📄",
                "Dad made a photocopy of my drawing. What is it?",
                [
                  "a copy made with light",
                  "a copy made with water",
                  "a copy made in a field",
                ],
                "photo = light.",
              ),
              mc(
                "🔭 👩‍🔬",
                "The astronomer looked at the sky all night. What does an astronomer study?",
                ["stars", "fields", "families"],
                "astro = stars.",
              ),
              mc(
                "⛹️ 💪",
                "Basketball is a physical activity. What do you use?",
                ["your body", "a computer", "a clock"],
                "phys = nature or body.",
              ),
              mc(
                "🧑‍🔧 💻",
                "A technician repaired our computer. What does a technician have?",
                ["a special skill", "a big farm", "a telescope"],
                "tech = art, skill, method.",
              ),
              mc(
                "👩‍🌾 🌾",
                "The agronomist checked the wheat. Where does she work?",
                ["in the fields", "in space", "under water"],
                "agr = field.",
              ),
              mc(
                "⛵ 🧭",
                "The captain had a chronometer on his ship. What did it measure?",
                ["time", "water", "light"],
                "chron = time.",
              ),
              mc(
                "👨‍👩‍👦 🧬",
                "Curly hair is in my genes. Where did I get it?",
                ["from my family", "from the sun", "from the water"],
                "gen = race or kind. Genes pass from parents to children.",
              ),
            ],
          },
          {
            k: "sort",
            ic: "🗂️",
            t: "Sort by root",
            how: "Find the root, choose the box",
            keep: true,
            rule: ROOTS,
            items: [
              {
                type: "sort",
                q: "Water, light or stars?",
                boxes: ["💧 water", "💡 light", "⭐ stars"],
                w: [
                  ["hydrant", 0],
                  ["dehydrated", 0],
                  ["photocopy", 1],
                  ["photographer", 1],
                  ["astronomer", 2],
                  ["astronomy", 2],
                ],
                x: "hydr = water, photo = light, astro = stars.",
              },
              {
                type: "sort",
                q: "Time, field or skill?",
                boxes: ["⏰ time", "🌾 field", "🛠️ skill"],
                w: [
                  ["chronometer", 0],
                  ["synchronize", 0],
                  ["agronomist", 1],
                  ["agronomy", 1],
                  ["technician", 2],
                  ["technique", 2],
                ],
                x: "chron = time, agr = field, tech = skill. The root can be in the middle: syn-chron-ize.",
              },
            ],
          },
          {
            k: "test",
            ic: "🎯",
            t: "Exam practice",
            how: "Put the right word in the sentence",
            rule: ROOTS,
            items: [
              mc(
                "🥤 ☀️",
                "It is very hot. Drink water to ___ your body.",
                ["hydrate", "photocopy", "synchronize"],
                "hydr = water.",
              ),
              mc(
                "⌚ ⌚",
                "Let’s ___ our watches, so they show the same time.",
                ["synchronize", "hydrate", "photocopy"],
                "chron = time.",
              ),
              mc(
                "🚒 🔥",
                "The firefighters took water from the ___.",
                ["hydrant", "technician", "astronomer"],
                "hydr = water.",
              ),
              mc(
                "🌌 🪐",
                "I love stars and planets. I want to study ___.",
                ["astronomy", "agronomy", "technique"],
                "astro = stars.",
              ),
              mc(
                "🎨 🖌️",
                "The artist showed us a new ___: a way to paint with a sponge.",
                ["technique", "hydrant", "chronometer"],
                "tech = art, skill, method.",
              ),
              mc(
                "📷 💍",
                "The ___ took pictures at the wedding.",
                ["photographer", "agronomist", "astronomer"],
                "photo = light. A camera uses light.",
              ),
              mc(
                "👨‍🌾 🌽",
                "The ___ told the farmer how to grow better corn.",
                ["agronomist", "photographer", "astronomer"],
                "agr = field.",
              ),
            ],
          },
        ],
      },
      {
        k: "reading",
        ic: "🗺️",
        t: "Reading",
        sub: "Maps, headings, the claim",
        c: "heat",
      },
      {
        k: "writing",
        ic: "✏️",
        t: "Writing",
        sub: "Say what you think and why",
        c: "other",
      },
      {
        k: "exam",
        ic: "🏆",
        t: "Mini exam",
        sub: "A bit of everything",
        c: "hl",
      },
    ],
  };
})();
