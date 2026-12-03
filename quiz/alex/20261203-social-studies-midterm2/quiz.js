// Sheet quiz: Social Studies (G4), Mid-Term (2) exam, 4 pages, Questions 1–5 (28 items on the sheet)
// · Chapter 1 Lessons 3–4 « Regions and Resources », « People and the Land » (grade-4/social-studies/chapter-1/).
// Source: the parent's Telegram photos, job 20261203-103651-quiz-alex (p-4 = page 1, p-3 = page 2, p-2 = page 3, p-1 = page 4).
// Pictures: the lessons' (img/lesson-3/, img/lesson-4/, img/lesson-2/) and emoji. Changed to fit the quiz:
// Question 2: each sentence is two items, ✓ / ✗ then « correct it » as a choice; write-in questions (3, 4, 5) are choices.
const L = (l, n) =>
  `../../../grade-4/social-studies/chapter-1/img/${l}/${n}.jpg`;
const P3 = (n) => L("lesson-3", n);
const P4 = (n) => L("lesson-4", n);
const P2 = (n) => L("lesson-2", n);
const Q1 = "Question 1 · Choose the correct answer";
const Q2 = "Question 2 · Put (✓) or (✗), and correct the wrong ones";
const FIX = "Correct it";
const FIXQ = "If the sentence is wrong, how do you correct it?";
const RIGHT = "It is right. Nothing to correct.";
const TF = ["True (✓)", "False (✗)"];
const Q3 = "Question 3 · Complete using the words in the box";
const BOX3 = " (Irrigation – planting – Adapt – water treatment – renewable)";
const Q4 = "Question 4 · Answer the following questions";
const Q5 = "Question 5 · Guess who I am";

window.SHEET = {
  key: "quiz-alex-20261203-social-studies-midterm2",
  lang: "en",
  eyebrow: "Social Studies · Mid-Term 2 · Chapter 1 Lessons 3–4",
  title: ["Mid-Term", "2"],
  imgDir: "img",
  cover: P4("t-beach-forest"),
  qs: [
    // ---- Question 1 · page 1
    {
      n: "1",
      part: Q1,
      q: "In ______, We can swim, surf, and relax on beaches.",
      help: "You swim and surf in warm water. Which place is warm and has beaches?",
      e: "🏊 🏄 🏖️ ☀️",
      o: ["Alaska", "Florida", "North Pole"],
      k: 1,
    },
    {
      n: "2",
      part: Q1,
      q: "People use ______ to build large structures.",
      help: "Large structures are very big things people build: roads, bridges, dams. What helps people build them? Tools and machines.",
      p: P4("bulldozer"),
      o: ["technology", "locations", "solar panels"],
      k: 1,
    },
    {
      n: "3",
      part: Q1,
      q: "______ is considered as a renewable resource.",
      help: "Renewable: it never runs out. It comes back again and again. Which one comes back every day?",
      p: P3("energy-sources"),
      o: ["sun", "Coal and iron", "Oil and natural gas"],
      k: 1,
    },
    {
      n: "4",
      part: Q1,
      q: "Beach Houses built on ______ can stay above flood water.",
      help: "A flood: the water comes up high onto the land. What lifts the house up, so the water goes under it?",
      e: "🏖️ 🏠 🌊",
      o: ["soil", "stilts", "sand"],
      k: 1,
    },
    // ---- page 2
    {
      n: "5",
      part: Q1,
      q: "The ______ Aquifer is a large one in the central U.S.A.",
      help: "An aquifer is water under the ground, in the rocks. Look at the map: this big one is in the middle of the U.S.A. What is its name?",
      p: P4("ogallala-map"),
      o: ["Castle", "Ogallala", "seas"],
      k: 1,
    },
    {
      n: "6",
      part: Q1,
      q: "People irrigate their crops with water brought in through pipes from ______",
      help: "Irrigate: bring water to plants. Plants need fresh water, not salty water. Where is the water fresh?",
      p: P4("w-irrigation"),
      o: ["rivers", "oceans", "seas"],
      k: 1,
    },
    {
      n: "7",
      part: Q1,
      q: "______ cut down trees to clear fields for planting.",
      help: "Settlers: people who came from far away to live in a new land. They came to America from a big part of the world. Which word names that whole part?",
      e: "⛵ 🪓 🌲 🌾",
      o: ["European settlers", "French settlers", "Italian settlers"],
      k: 1,
    },
    {
      n: "8",
      part: Q1,
      q: "How do stilts help beach houses?",
      help: "Stilts are tall poles under a house. Near the sea, the water can come up high. What do the poles do?",
      p: P4("stilts"),
      o: [
        "They provide decoration",
        "They raise the house above flood waters",
        "They are used for storage",
      ],
      k: 1,
    },
    {
      n: "9",
      part: Q1,
      q: "What do farmers often use to help to bring water to their crops?",
      help: "Crops are the plants on a farm. The farmer needs a way to give them water. Which one carries water?",
      p: P4("pivot"),
      o: ["Irrigation", "Computers", "Cars"],
      k: 1,
    },
    {
      n: "10",
      part: Q1,
      q: "Which of the following is a renewable resource?",
      help: "Renewable: it never runs out. Two of these come from under the ground and run out one day. Which one never runs out?",
      e: "🛢️ ⚫ 🌬️",
      o: ["Oil", "Coal", "Wind"],
      k: 1,
    },
    // ---- Question 2 · page 3
    {
      n: "11",
      part: Q2,
      q: "Everyone needs air to live, and it is a natural resource.",
      help: "A natural resource: something from nature that people use. We breathe air. Does air come from nature? True = ✓. False = ✗.",
      p: P3("air"),
      o: TF,
      k: 1,
    },
    {
      n: "11",
      part: FIX,
      q:
        FIXQ + " « Everyone needs air to live, and it is a natural resource. »",
      help: "First decide: is the sentence true or false? If it is true, there is nothing to correct.",
      p: P3("air"),
      o: [
        "Everyone needs air to live, and it is a man-made resource.",
        RIGHT,
        "Nobody needs air to live.",
      ],
    },
    {
      n: "12",
      part: Q2,
      q: "Some farms are far from water. So, an aquifer may bring water from lakes, streams, and rivers to the plants.",
      help: "An aquifer is water under the ground; it stays in the rocks. Something else carries water to the farm in pipes and ditches. Is the sentence right? True = ✓. False = ✗.",
      p: P4("irrigation-drawing"),
      o: TF,
      k: 1,
    },
    {
      n: "12",
      part: FIX,
      q:
        FIXQ +
        " « Some farms are far from water. So, an aquifer may bring water from lakes, streams, and rivers to the plants. »",
      help: "Which word means: bring water to the plants with pipes or ditches? Choose the true sentence.",
      e: "🏞️ ➡️ 🚰 ➡️ 🌽",
      o: [
        RIGHT,
        "So, a skyway may bring water from lakes, streams, and rivers to the plants.",
        "So, irrigation may bring water from lakes, streams, and rivers to the plants.",
        "So, a stilt may bring water from lakes, streams, and rivers to the plants.",
      ],
    },
    {
      n: "13",
      part: Q2,
      q: "In snowy places we can swim and surf.",
      help: "Snowy places are very cold. Can you swim in the sea there? True = ✓. False = ✗.",
      p: P2("snow-kids"),
      o: TF,
      k: 1,
    },
    {
      n: "13",
      part: FIX,
      q: FIXQ + " « In snowy places we can swim and surf. »",
      help: "Where is the water warm for swimming? Choose the true sentence.",
      e: "❄️ 🏄 ☀️",
      o: [
        "In rainy places we can swim and surf.",
        RIGHT,
        "In warm places we can swim and surf.",
        "In cold places we can swim and surf.",
      ],
    },
    {
      n: "14",
      part: Q2,
      q: "We clean water before we use it and after we use it.",
      help: "Water goes to a plant where it is cleaned. Is it cleaned only one time, or before and after we use it? True = ✓. False = ✗.",
      p: P4("e-treatment"),
      o: TF,
      k: 1,
    },
    {
      n: "14",
      part: FIX,
      q: FIXQ + " « We clean water before we use it and after we use it. »",
      help: "First decide: is the sentence true or false? If it is true, there is nothing to correct.",
      p: P4("e-treatment"),
      o: [
        "We clean water only after we use it.",
        "We never clean water.",
        RIGHT,
      ],
    },
    {
      n: "15",
      part: Q2,
      q: "Native Americans used to burn forests to clear land and create rich soil.",
      help: "Native Americans: the first people who lived in America. Long ago, how did they make space for farms? True = ✓. False = ✗.",
      p: P4("t-burn"),
      o: TF,
      k: 1,
    },
    {
      n: "15",
      part: FIX,
      q:
        FIXQ +
        " « Native Americans used to burn forests to clear land and create rich soil. »",
      help: "First decide: is the sentence true or false? If it is true, there is nothing to correct.",
      p: P4("t-fire-soil"),
      o: [
        RIGHT,
        "Native Americans used to burn houses to clear land.",
        "Native Americans used to burn roads to create rich soil.",
      ],
    },
    // ---- Question 3
    {
      n: "16",
      part: Q3,
      q:
        "We should use more ______ energy like the sun and wind to protect nonrenewable resources." +
        BOX3,
      help: "The sun and the wind never run out. Which word in the box means: it never runs out?",
      p: P3("wind"),
      o: ["renewable", "planting", "irrigation", "water treatment"],
    },
    {
      n: "17",
      part: Q3,
      q:
        "At ______ plants, water is cleaned before and after we use it." + BOX3,
      help: "This place cleans dirty water. Which words of the box name it?",
      e: "🚰 🏭 💧",
      o: ["irrigation", "water treatment", "renewable", "planting"],
    },
    {
      n: "18",
      part: Q3,
      q: "To ______ means to change to fit a new set of conditions." + BOX3,
      help: "People change their houses and clothes for cold or hot places. Which word of the box means: change to fit?",
      e: "🥶 🧥 🏠",
      o: ["plant", "irrigate", "adapt", "renew"],
    },
    {
      n: "19",
      part: Q3,
      q: "______ is putting seeds in the ground to grow." + BOX3,
      help: "You put a small seed in the soil. Later a plant grows. Which word of the box is this?",
      e: "🌰 🕳️ 🌱",
      o: ["Irrigation", "Adapting", "Planting", "Water treatment"],
    },
    {
      n: "20",
      part: Q3,
      q: "______ is the use of technology to bring water to crops." + BOX3,
      help: "Crops are farm plants. Pipes and machines bring water to them. Which word of the box is this?",
      p: P4("t-sprinklers"),
      o: ["Irrigation", "Planting", "Renewable", "Adapt"],
    },
    // ---- Question 4 · page 4
    {
      n: "21",
      part: Q4,
      q: "How did people protect the Ogallala Aquifer?",
      help: "Long ago, water went to the farms in open ditches. The sun dried up a lot of it. What did people build to stop that?",
      p: P4("ogallala-map"),
      o: [
        "They built more open ditches.",
        "They carried the water in tunnels under the ground.",
        "They built houses on stilts.",
      ],
    },
    {
      n: "22",
      part: Q4,
      q: "Why in snowy places houses have steep, sloped roofs?",
      help: "Steep: it goes down fast, like a slide. Snow is heavy. What happens to snow on a steep roof?",
      p: P4("t-snow-house"),
      o: [
        "To keep the snow on top of the house",
        "To make the house look tall",
        "To let the snow slide off easily",
      ],
    },
    {
      n: "23a",
      part: Q4,
      q: "Name three large structures that people build today using technology: a) ______",
      help: "Large structures: very big things people build with machines. Choose one (a, b and c must be three different ones).",
      p: P4("t-roads"),
      o: ["Roads", "Tents", "Chairs"],
    },
    {
      n: "23b",
      part: Q4,
      q: "Name three large structures that people build today using technology: b) ______",
      help: "Choose another very big thing people build. Not the one of a).",
      e: "🌉 🏗️ 🌊",
      o: ["Toys", "Bridges", "Boxes"],
    },
    {
      n: "23c",
      part: Q4,
      q: "Name three large structures that people build today using technology: c) ______",
      help: "Choose a third very big thing. This one holds back a river.",
      e: "🏞️ 🧱 💧",
      o: ["Books", "Cups", "Dams"],
    },
    // ---- Question 5
    {
      n: "24",
      part: Q5,
      q: "I am a large underground layer of rocks that holds water, to save it for farming and drinking.",
      help: "Underground: under the ground. Water hides in the rocks down there. Which word of the box is it?",
      e: "🌍 🪨 💧",
      o: ["Stilt", "Aquifer", "Technology", "Water treatment plant"],
    },
    {
      n: "25",
      part: Q5,
      q: "Iam a large poles that lift houses up.",
      help: "Poles: long sticks of wood or metal. They hold a house up high. Which word of the box is it?",
      e: "🏠 ⬆️ 🌊",
      o: ["Aquifer", "Burning forests", "Stilt", "Technology"],
    },
    {
      n: "26",
      part: Q5,
      q: "I help clean water to make it safe for people to drink and use at home",
      help: "Dirty water goes in. Clean water comes out. Which words of the box name this place?",
      p: P4("e-treatment"),
      o: ["Water treatment plant", "Aquifer", "Stilt", "Burning forests"],
    },
    {
      n: "27",
      part: Q5,
      q: "I am a method used by Native Americans to clear land and create rich soil.",
      help: "A method: a way to do something. Long ago, Native Americans made space for farms with fire. Which words of the box are it?",
      e: "🌲 🔥 🌱",
      o: ["Technology", "Burning forests", "Aquifer", "Stilt"],
    },
    {
      n: "28",
      part: Q5,
      q: "I am the process of using tools and scientific knowledge to do work, such as building roads and bridges.",
      help: "Tools and machines help people do big work. Which word of the box means this?",
      e: "🔧 🧪 🌉",
      o: ["Stilt", "Water treatment plant", "Burning forests", "Technology"],
    },
  ],
};
