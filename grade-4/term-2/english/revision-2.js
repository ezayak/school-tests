// English · Grade 4 · Revision for the Final exam of Term 2 (Word Trail). Engine: shared/topic-quest.js (format at the top of that file).
// Topics: the school's memo «English-G4-FinalTerm2-Memo» (29 Dec 2026, 1 page): Unit 3 Week 2 verb tenses; Unit 3 Week 5 vocabulary (8 words),
// compound words, Greek roots, argumentative text (reread, maps and headings, author's claim), writing.
// Every task is new: nothing is copied from the lessons (the lessons have the booklets' exercises). No school key: the answers are unverified.
// The texts, their maps and the exam's short text were written for this revision (the exam's text is "unseen").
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

  // a question about a text; at: the part with the answer
  const ask = (at, q, o, x) => ({ type: "mc", at, q, o, x });
  const READ = {
    t: "An argument",
    lines: [
      "Claim: what the author wants. Reasons: why.",
      "The other side: “Some people say…”",
      "Not sure? Go back to the text and reread.",
    ],
  };
  // the maps: 320 × 180
  const box = (x, y, w, h, c, t) =>
    `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" stroke="currentColor" stroke-width="2"/><text class="lbl" x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${t}</text>`;
  const emo = (x, y, e) =>
    `<text class="emo" x="${x}" y="${y}" font-size="22" text-anchor="middle">${e}</text>`;
  const GARDEN = {
    t: "A Garden for Our Town",
    parts: [
      {
        e: "🏚️ 🌻",
        p: "There is an empty lot on Palm Street. Nobody uses it. Our town should turn this lot into a garden for everyone.",
        w: [["empty lot", "land with nothing on it"]],
      },
      {
        h: "Fresh Food Close to Home",
        e: "🍅 🌿",
        p: "Many families here live far from the market. In a garden, they can grow tomatoes, beans and mint. Fresh vegetables help people stay healthy.",
        w: [["healthy", "strong, not sick"]],
      },
      {
        h: "A Cleaner Street",
        e: "🗑️ 🌷",
        p: "Right now, the lot is ugly. People throw bags and bottles in the lot. Let’s put flowers there! Plants help to clean the air.",
      },
      {
        h: "Is Water a Problem?",
        e: "🪣 🌧️",
        p: "Some people disagree. They say a garden needs too much water. Look at the map: the river is very close. We can also collect rainwater in barrels.",
        w: [
          ["disagree", "think something different"],
          ["barrel", "a very big, round box for water"],
        ],
      },
      {
        h: "Let’s Start!",
        e: "👨‍👩‍👧 🌱",
        p: "A garden gives us food, clean air and a place to meet. Let’s start planting!",
      },
    ],
    svg: `<rect class="f-grass" width="320" height="180"/><rect class="f-water" x="272" width="48" height="180"/><rect class="f-card" y="84" width="272" height="18"/><text class="lbl" x="130" y="98" text-anchor="middle">Palm Street</text><text class="lbl" x="296" y="30" text-anchor="middle">River</text>${box(8, 114, 66, 46, "f-card", "Market")}${box(84, 26, 66, 46, "f-card", "School")}${box(188, 112, 78, 52, "f-card", "Empty lot")}${emo(210, 66, "🏠")}${emo(245, 66, "🏠")}`,
    look: "Find Palm Street. Find the empty lot. What is next to it? Find the market. Is it near or far?",
    cap: "Map of our town · 🏠 = homes · blue = the river",
  };
  const WALK = {
    t: "The Walking Bus",
    parts: [
      {
        e: "🚗 🚸",
        p: "Every morning, the street in front of our school is full of cars. Our school should start a walking bus. In a walking bus, children walk to school together with two adults.",
        w: [["adults", "grown-up people"]],
      },
      {
        h: "Good for the Body",
        e: "🚶 💪",
        p: "Walking is good exercise. After a walk, children feel awake and ready to learn.",
        w: [["awake", "not sleepy"]],
      },
      {
        h: "Fewer Cars",
        e: "🚗 🌬️",
        p: "Twenty children in a walking bus can mean twenty fewer cars. The street is quiet and the air is cleaner.",
      },
      {
        h: "Is It Safe?",
        e: "🦺 🤔",
        p: "Some parents have a concern: is it safe? Two adults walk with the children, and everyone wears a yellow vest. The map shows the route. It does not cross Main Road.",
        w: [
          ["concern", "a worry"],
          ["route", "the way you go"],
        ],
      },
      {
        h: "Try It for One Week",
        e: "👟 📅",
        p: "Let’s try a walking bus for one week. We only need good shoes and two kind adults!",
      },
    ],
    svg: `<rect class="f-grass" width="320" height="180"/><rect class="f-card" y="10" width="320" height="22"/><text class="lbl" x="160" y="26" text-anchor="middle">Main Road</text><path class="st-heat" d="M34 160V76H285V112" stroke-width="5" stroke-dasharray="9 6"/>${emo(105, 122, "🌳")}${emo(160, 122, "🌳")}<text class="lbl" x="132" y="142" text-anchor="middle">Park</text>${emo(64, 140, "🏠")}${emo(64, 168, "🏠")}${box(250, 114, 64, 44, "f-card", "School")}${box(8, 128, 26, 26, "f-card", "1")}${box(120, 63, 26, 26, "f-card", "2")}${box(222, 63, 26, 26, "f-card", "3")}`,
    look: "The red line is the way to school. Find stops 1, 2 and 3. Find the park. Find Main Road. Does the red line cross it?",
    cap: "The route · 1, 2, 3 = the stops · red line = the way to school",
  };
  const VAN = {
    t: "Bring Back the Library Van",
    parts: [
      {
        p: "The library van came to our village every Monday. Last year, it stopped. The town should bring it back.",
      },
      {
        h: "Books for Everyone",
        p: "The nearest library is 20 kilometres away. Many children cannot go there alone. The van brought the books to us.",
      },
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
        tasks: [
          {
            k: "garden",
            ic: "🌻",
            t: "A Garden for Our Town",
            how: "Read the text and the map, then answer",
            keep: true,
            rule: READ,
            text: GARDEN,
            items: [
              ask(
                0,
                "What is the author’s claim?",
                [
                  "The town should turn the empty lot into a garden.",
                  "The town should build a bigger market.",
                  "People should not throw bottles in the river.",
                ],
                "The claim is what the author wants: “Our town should…”",
              ),
              ask(
                1,
                "Under which heading can you read about healthy vegetables?",
                [
                  "Fresh Food Close to Home",
                  "A Cleaner Street",
                  "Is Water a Problem?",
                ],
                "The heading tells what the part is about.",
              ),
              ask(
                2,
                "Which reason does the author give?",
                [
                  "Plants help to clean the air.",
                  "Gardens make a lot of money.",
                  "Children can play football there.",
                ],
                "It is in the part “A Cleaner Street”.",
              ),
              ask(
                "map",
                "Look at the map. What is next to the empty lot?",
                ["the river", "the market", "the school"],
                "The blue river is beside the lot.",
              ),
              ask(
                "map",
                "Look at the map. Which place is the farthest from the empty lot?",
                ["the market", "the school", "the river"],
                "The market is at the other end of Palm Street.",
              ),
              ask(
                3,
                "Reread. Why do some people disagree?",
                [
                  "They think a garden needs too much water.",
                  "They do not like vegetables.",
                  "They want to keep the rubbish.",
                ],
                "“They say a garden needs too much water.”",
              ),
              ask(
                "map",
                "How does the map help the author?",
                [
                  "It shows that water is close to the lot.",
                  "It shows how to grow tomatoes.",
                  "It shows who lives in the town.",
                ],
                "The river is next to the lot, so water is not a problem.",
              ),
              ask(
                2,
                "Which sentence proves that the lot is dirty now?",
                [
                  "“People throw bags and bottles in the lot.”",
                  "“Fresh vegetables help people stay healthy.”",
                  "“We can also collect rainwater in barrels.”",
                ],
                "Bags and bottles are rubbish.",
              ),
            ],
          },
          {
            k: "walkingbus",
            ic: "🚸",
            t: "The Walking Bus",
            how: "Read the text and the map, then answer",
            keep: true,
            rule: READ,
            text: WALK,
            items: [
              ask(
                0,
                "What is a walking bus?",
                [
                  "children who walk to school together with adults",
                  "a yellow bus with no driver",
                  "a bus that stops at the park",
                ],
                "Reread the first part.",
              ),
              ask(
                0,
                "What is the author’s claim?",
                [
                  "The school should start a walking bus.",
                  "The school should buy a new bus.",
                  "Children should come to school by car.",
                ],
                "“Our school should start a walking bus.”",
              ),
              ask(
                2,
                "What is the part “Fewer Cars” about?",
                [
                  "less traffic and cleaner air",
                  "how to drive a car",
                  "the price of a bus",
                ],
                "The heading helps you to guess.",
              ),
              ask(
                "map",
                "Look at the map. Which stop is next to the park?",
                ["Stop 2", "Stop 1", "Stop 3"],
                "Stop 2 is just above the trees.",
              ),
              ask(
                "map",
                "Look at the map. Which stop is the closest to the school?",
                ["Stop 3", "Stop 1", "Stop 2"],
                "Stop 3 is the last one before the school.",
              ),
              ask(
                3,
                "What is the parents’ concern?",
                ["Is it safe?", "Is it cheap?", "Is it fast?"],
                "A concern is a worry.",
              ),
              ask(
                3,
                "How does the author answer this concern?",
                [
                  "Two adults walk with the children.",
                  "The children walk alone.",
                  "The children run across Main Road.",
                ],
                "Adults, yellow vests, and a safe route.",
              ),
              ask(
                1,
                "Which sentence is a reason for a walking bus?",
                [
                  "“Walking is good exercise.”",
                  "“It does not cross Main Road.”",
                  "“The map shows the route.”",
                ],
                "A reason tells why the claim is a good idea.",
              ),
            ],
          },
          {
            k: "sort",
            ic: "🗂️",
            t: "Claim, reason, other side",
            how: "Sort the sentences of two authors",
            keep: true,
            rule: READ,
            items: [
              {
                type: "sort",
                q: "Two authors write about school. What is each sentence?",
                boxes: ["📣 the claim", "👍 a reason", "🙅 the other side"],
                w: [
                  ["Our school should have a longer break.", 0],
                  ["Every class should have a pet.", 0],
                  ["A longer break lets children rest and move.", 1],
                  ["Pets teach children to be kind.", 1],
                  ["Some people say a break takes time from lessons.", 2],
                  ["Some parents say pets make a mess.", 2],
                ],
                x: "A claim often has “should”. The other side often starts with “Some people say…”.",
              },
            ],
          },
          {
            k: "smart",
            ic: "🧠",
            t: "Smart reader",
            how: "What does a good reader do?",
            items: [
              mc(
                "😕 📖",
                "You read a part and do not understand it. What do you do?",
                [
                  "I go back and reread it slowly.",
                  "I close the book.",
                  "I jump to the last page.",
                ],
                "This is what “reread” means.",
              ),
              mc(
                "🏷️ 📄",
                "What does a heading tell you?",
                [
                  "what the part is about",
                  "who drew the pictures",
                  "how many pages there are",
                ],
                "Read the headings first: they help you find things.",
              ),
              mc(
                "🗺️ 📍",
                "What does a map show you?",
                ["where places are", "what people say", "what happened first"],
                "A map shows places.",
              ),
              mc(
                "🗝️ 🗺️",
                "What is the key of a map for?",
                [
                  "It explains the signs and colors.",
                  "It opens the map.",
                  "It tells the author’s name.",
                ],
                "For example: a blue line = a river.",
              ),
              mc(
                "📣 👩‍💼",
                "What does an argumentative text do?",
                [
                  "It gives a claim and reasons for it.",
                  "It tells a funny story.",
                  "It teaches you a recipe.",
                ],
                "The author wants you to agree.",
              ),
              mc(
                "🔍 📣",
                "Which word often helps you find the claim?",
                ["should", "yesterday", "under"],
                "“We should…”, “The school should…”",
              ),
            ],
          },
        ],
      },
      {
        k: "writing",
        ic: "✏️",
        t: "Writing",
        sub: "Say what you think and why",
        c: "other",
        tasks: [
          {
            k: "claim",
            ic: "📣",
            t: "Find the claim",
            how: "Which sentence says what the writer thinks?",
            items: [
              mc(
                "📱 🍽️",
                "The topic is phones at dinner. Which sentence is a claim?",
                [
                  "Families should put phones away at dinner.",
                  "We eat dinner at 7.",
                  "Do you have a phone?",
                ],
                "A claim says what you think people should do.",
              ),
              mc(
                "🚲 ⛑️",
                "The topic is bike helmets. Which sentence is a claim?",
                [
                  "Every child on a bike should wear a helmet.",
                  "My helmet is blue.",
                  "Where is my bike?",
                ],
                "The others are a fact and a question.",
              ),
              mc(
                "🛍️ 🐢",
                "The topic is plastic bags. Which sentence is a claim?",
                [
                  "Shops should stop giving plastic bags.",
                  "This bag is made of plastic.",
                  "How much is a bag?",
                ],
                "A claim can be right or wrong for other people: they can disagree.",
              ),
              mc(
                "🦁 🚌",
                "The topic is a class trip. Which sentence is a claim?",
                [
                  "The zoo is the best place for our class trip.",
                  "The zoo opens at 9.",
                  "Lions live in the zoo.",
                ],
                "“The best place” is what the writer thinks.",
              ),
            ],
          },
          {
            k: "reasons",
            ic: "🧲",
            t: "Match the reason",
            how: "Which reason goes with which claim?",
            keep: true,
            items: [
              {
                type: "match",
                q: "Match each claim to its reason",
                p: [
                  ["⛑️", "Wear a helmet!", "It keeps your head safe."],
                  ["🛍️", "Use a cloth bag!", "Plastic hurts sea animals."],
                  ["😴", "Go to bed early!", "Your brain needs sleep."],
                  ["📚", "Read every day!", "You learn new words."],
                ],
              },
              {
                type: "match",
                q: "Now match these claims and reasons",
                p: [
                  ["🚰", "Turn off the tap!", "Clean water is precious."],
                  ["🪥", "Brush your teeth!", "Sugar makes holes in them."],
                  ["🌳", "Plant a tree!", "It gives shade and clean air."],
                  ["🤝", "Help new students!", "They do not know anyone yet."],
                ],
              },
            ],
          },
          {
            k: "order",
            ic: "🧱",
            t: "Build the paragraph",
            how: "Put the sentences in order",
            keep: true,
            rule: {
              t: "A strong paragraph",
              lines: [
                "1. I think… (the claim)",
                "2. First, … (reason 1)",
                "3. Also, … (reason 2)",
                "4. That is why… (the end)",
              ],
            },
            items: [
              {
                type: "order",
                e: "🚲 ⛑️",
                q: "Put the paragraph about helmets in order.",
                a: [
                  "I think every child on a bike should wear a helmet.",
                  "First, a helmet keeps your head safe when you fall.",
                  "Also, drivers can see a bright helmet easily.",
                  "That is why I always put on my helmet.",
                ],
                x: "Claim, reason 1, reason 2, the end.",
              },
              {
                type: "order",
                e: "🍽️ 📱",
                q: "Put the paragraph about phones in order.",
                a: [
                  "I think families should put phones away at dinner.",
                  "First, we can talk about our day.",
                  "Also, we eat more slowly and enjoy the food.",
                  "That is why our phones should stay in another room.",
                ],
                x: "Claim, reason 1, reason 2, the end.",
              },
            ],
          },
          {
            k: "own",
            ic: "✍️",
            t: "My own argument",
            how: "Write or say it, one sentence at a time",
            keep: true,
            rule: {
              t: "The question",
              lines: [
                "Should children help to cook dinner?",
                "Say what you think. You can say yes or no.",
              ],
            },
            items: [
              write(
                "👧 🍳",
                "should",
                "Should children help to cook dinner? Write your claim.",
                "I think children should help to cook dinner.",
              ),
              write(
                "🥕 🔪",
                "because",
                "Why do you think so? Give one reason.",
                "It is a good idea because children learn a new skill.",
              ),
              write(
                "👨‍👩‍👧 😊",
                "also",
                "Give one more reason.",
                "Also, cooking together is fun for the family.",
              ),
              {
                ...write(
                  "🍲 🎉",
                  "that is why",
                  "Finish your paragraph.",
                  "That is why I want to help in the kitchen.",
                ),
                sum: true,
              },
            ],
          },
        ],
      },
      {
        k: "exam",
        ic: "🏆",
        t: "Mini exam",
        sub: "A bit of everything",
        c: "hl",
        tasks: [
          {
            k: "one",
            ic: "🏆",
            t: "Mini exam",
            how: "15 questions from all the topics. It gives 2 stamps!",
            keep: true,
            stamps: 2,
            items: [
              mc(
                "🎂 🎈",
                "Next Friday, my cousin ___ ten years old.",
                ["will be", "was", "is being"],
                "“Next Friday” is the future.",
              ),
              mc(
                "📞 🚿",
                "I ___ a shower when the phone rang.",
                ["was taking", "am taking", "will take"],
                "The phone rang in the middle of it.",
              ),
              mc(
                "🤫 👶",
                "Be quiet! The baby ___.",
                ["is sleeping", "slept", "sleeps"],
                "“Be quiet!” It is happening right now.",
              ),
              fix(
                "🚌 🏫",
                "The bus [leave] at 7 every morning.",
                ["leaves", "leaving", "are leaving"],
                "One bus, a habit: leaves.",
              ),
              build(
                "🐱 🥛",
                "The cat drinks milk.",
                "Make it past progressive.",
                "The cat was drinking milk.",
                ["is", "drank"],
                "was + drinking.",
              ),
              mc(
                "🤖 🚗",
                "Cars with no driver are one of the new ___ of our time.",
                ["advancements", "concerns", "characteristics"],
                "Advancements are new steps forward.",
              ),
              mc(
                "🎬 😐",
                "I loved the film but Dad did not. We ___ about it.",
                ["disagree", "inherit", "resistance"],
                "We have different opinions.",
              ),
              mc(
                "🦠 💊",
                "Some germs have a ___ to medicine: it does not stop them.",
                ["resistance", "concern", "agriculture"],
                "Resistance is fighting against something.",
              ),
              find(
                "🌞 🏖️",
                "Dad forgot his [sunglasses] and his [newspaper] at the beach.",
                "sun + glasses, news + paper.",
              ),
              mc(
                "🚪 🔔",
                "Someone is at the door. I can hear the ___.",
                ["doorbell", "belldoor", "bedspread"],
                "door + bell.",
              ),
              mc(
                "🪴 🥀",
                "The flower is dehydrated. What does it need?",
                ["water", "light", "time"],
                "hydr = water.",
              ),
              mc(
                "🔭 🌠",
                "She studies the stars. She is an ___.",
                ["astronomer", "agronomist", "animal"],
                "astro = stars.",
              ),
              {
                ...ask(
                  0,
                  "What is the author’s claim?",
                  [
                    "The town should bring the library van back.",
                    "The town should close the library.",
                    "Children should buy more books.",
                  ],
                  "“The town should bring it back.”",
                ),
                text: VAN,
              },
              {
                ...ask(
                  1,
                  "Reread. Why do children need the van?",
                  [
                    "The library is too far away.",
                    "The library has no books.",
                    "The van is very fast.",
                  ],
                  "The nearest library is 20 kilometres away.",
                ),
                text: VAN,
              },
              {
                ...ask(
                  1,
                  "Which other heading fits the part “Books for Everyone”?",
                  [
                    "A Library Too Far",
                    "How to Drive a Van",
                    "My Favorite Monday",
                  ],
                  "The part tells how far the library is.",
                ),
                text: VAN,
              },
            ],
          },
        ],
      },
    ],
  };
})();
