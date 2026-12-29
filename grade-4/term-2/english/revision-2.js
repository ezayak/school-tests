// English · Grade 4 · Revision for the Final exam of Term 2 (Word Trail). Engine: shared/topic-quest.js (format at the top of that file).
// Topics: the school's memo «English-G4-FinalTerm2-Memo» (29 Dec 2026, 1 page): Unit 3 Week 2 verb tenses; Unit 3 Week 5 vocabulary (8 words),
// compound words, Greek roots, argumentative text (reread, maps and headings, author's claim), writing.
// Every task is new: nothing is copied from the lessons (the lessons have the booklets' exercises). No school key: the answers are unverified.
// PREVIEW: only the first two topics have tasks.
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
  const write = (e, word, q, a) => ({ type: "write", e, word, q, a });

  const CLUES = {
    t: "Look for the time clue",
    lines: [
      "every day → plays · right now → is playing",
      "yesterday → played · at 5 yesterday → was playing",
      "tomorrow → will play · at 5 tomorrow → will be playing",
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
      },
      {
        k: "roots",
        ic: "🏛️",
        t: "Greek roots",
        sub: "hydro, photo, astro…",
        c: "pe",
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
