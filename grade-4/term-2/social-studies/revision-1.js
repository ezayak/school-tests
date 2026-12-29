// Social Studies · Grade 4 · Term 2 · Mid-term revision (Land Quest): Chapter 1 « Geography of the United States » · Lesson 4 « People and the Land ».
// A Quest for shared/quest.js (format at the top of that file). Its card is in games.js (Grade 4 · Term 2 · Mid-term exam).
// Source: 20261128-Memo -MidTerm 2- Grade 4 .pdf (p. 1): the Mid-Term Quiz (Term 2) covers Chapter 1, Lesson 4 « People and the Land »
// (book, copybook, booklet and sheets); the parent's note: « Chapter 1 Lesson 4 should be included in revision game ».
// Reuses the lesson grade-4/social-studies/chapter-1/lesson-4.js (book pp. 28–33, Term 2 booklet pp. 3–5, Graded Homework 1, the teacher's slides):
// its questions as Quest questions, its pictures (imgDir points to the lesson's folder).
// No answer key: the answers are the lesson's (grade-4/social-studies/UNVERIFIED.md).
// Changed to fit the Quest: the booklet's Answer, Quiz Time and the book's Lesson Check (open answers) became choose questions
// with the lesson's model answer as the right one; « What comes next? » (put in order) became « what comes first / next » questions;
// the booklet's Match and the lesson's words became matching rounds.
// Left out: the Quiz Time questions already asked in the booklet's Choose (the Ogallala Aquifer, the air, treatment plants, nonrenewable energy),
// the Learn cards and the story « Marjory Stoneman Douglas » (the lesson has them).

// a question for Lesson 4: pic = a picture name in the lesson's folder, or emoji; o = the answers, the right one first
const q4 = (q, pic, o, x) => ({
  l: 4,
  ...(/^[a-z]/.test(pic) ? { p: pic } : { e: pic }),
  q,
  o,
  x,
});
const ADAPT = ["Adapt to the land", "Change the land"];
const adapt = (q, pic, yes, x) =>
  q4(q, pic, yes ? ADAPT : [ADAPT[1], ADAPT[0]], x);
const where = (q, pic, fl, x) =>
  q4(q, pic, fl ? ["Florida", "Wisconsin"] : ["Wisconsin", "Florida"], x);

window.QUEST = {
  key: "g4ss-t2-mid",
  hub: "../../../index.html",
  eyebrow: "Grade 4 Social Studies · Mid-term 2 revision",
  title: ["Land", "Quest"],
  imgDir: "../../social-studies/chapter-1/img/lesson-4",
  cover: "t-cover",
  chips: [
    ["Adapt to the land", "cool"],
    ["Change the land", "heat"],
    ["Technology", "pe"],
    ["Saving resources", "green"],
    ["Graded Homework 1", "ke"],
  ],
  lessons: [{ n: 4, l: "L4 · People and the Land" }],
  games: { every: 10, secs: 120, bonus: 30 },
  mc: [
    /* ===== Booklet p. 3–4 · Choose ===== */
    q4(
      "What does adapt mean?",
      "🌴➡️❄️",
      ["Changing to fit something new", "Staying the same"],
      "To adapt is to change to fit a new place, like wearing warm clothes when you move to a cold place.",
    ),
    q4(
      "What activity can you do in snowy places?",
      "❄️🏔️",
      ["Skiing", "Surfing"],
      "You ski down snowy hills. You surf on ocean waves, in warm places.",
    ),
    q4(
      "Why do some houses in rainy/snowy places have steep, sloped roofs?",
      "e-roof",
      [
        "To let rain and snow slide off easily",
        "To make the house look bigger",
      ],
      "A slope keeps rain and snow from collecting on top of the house.",
    ),
    q4(
      "How are beach buildings protected?",
      "stilts",
      [
        "by using stilts to raise the building",
        "by building underground tunnels",
      ],
      "Stilts hold the house up high, so rising water does not flood it.",
    ),
    q4(
      "How did European/English settlers clear fields for planting?",
      "🌲🪓",
      ["They cut down trees.", "They used technology."],
      "Long ago there were no big machines: the settlers cut down forests to make fields.",
    ),
    q4(
      "What is irrigation?",
      "pivot",
      ["Bringing water to crops", "Cleaning water"],
      "Irrigation uses technology to bring water to the crops.",
    ),
    q4(
      "What is an aquifer?",
      "e-aquifer",
      ["an underground water source", "a type of house"],
      "An aquifer is a layer of rock under the ground that holds water.",
    ),
    q4(
      "Where does wastewater go after it is treated?",
      "e-treatment",
      ["back into rivers", "into the soil"],
      "Treatment plants clean the dirty water, then send it back into rivers.",
    ),
    q4(
      "How do wind turbines make electricity?",
      "wind-turbines",
      ["They use wind.", "They use water."],
      "The wind turns the blades, and that makes electricity.",
    ),
    q4(
      "Why are wind and sun considered renewable resources?",
      "t-wind-sun",
      ["They never run out.", "They pollute the environment."],
      "The wind blows and the sun shines again and again: they never run out.",
    ),
    q4(
      "How did people use the technology to protect the Ogallala Aquifer?",
      "e-tunnel",
      [
        "They built tunnels underground.",
        "They created artificial rain clouds.",
      ],
      "In open ditches the sun dried up the water. Tunnels under the ground keep it.",
    ),
    q4(
      "Why is it important for the factories to help protect the air?",
      "e-scrubber",
      [
        "Because the air is important for everyone",
        "Because the air is too cold",
      ],
      "Everyone breathes the air: dirty air makes people sick.",
    ),
    q4(
      "Where is water cleaned before and after use?",
      "e-treatment",
      ["at treatment plants", "in houses"],
      "Treatment plants clean water before it goes to homes and after we use it.",
    ),
    q4(
      "What can people do to protect nonrenewable resources of energy?",
      "🛢️",
      ["use renewable resources instead", "use more nonrenewable resources"],
      "When we use wind and sun, we use less oil, so the oil lasts longer.",
    ),
    q4(
      "Where might you go if you want to swim and surf?",
      "🏄🌊",
      ["Florida", "Alaska"],
      "Florida is warm and has ocean beaches. Alaska is very cold.",
    ),
    q4(
      "What is the name of the large aquifer in Central U.S.A?",
      "ogallala-map",
      ["Ogallala aquifer", "Floridian aquifer"],
      "The Ogallala Aquifer is under 8 states in the middle of the USA.",
    ),
    q4(
      "Who used the fire to clean the land?",
      "t-burn",
      ["American Indians", "European settlers"],
      "American Indians burned prairies and forests to clear the land.",
    ),

    /* ===== Graded Homework 1 (Term 2) ===== */
    q4(
      "How did people protect the Ogallala Aquifer?",
      "ogallala-map",
      [
        "They carry the water in tunnels under the ground, and better irrigation wastes less water.",
        "They carry the water in open ditches in the sun.",
      ],
      "Open ditches lost water: the sun dried it up. Tunnels under the ground keep the water, and better irrigation wastes less.",
    ),
    q4(
      "Why did American Indians change the land by burning forests?",
      "🔥🌲",
      [
        "To clear the land: it made rich soil and grass for animals.",
        "To build big cities and roads.",
      ],
      "American Indians burned prairies and forests to clear the land. Then the soil was rich and grass grew for the animals.",
    ),
    q4(
      "___ : using technology to bring water to crops.",
      "irrigation-drawing",
      ["Irrigation", "Aquifer", "Beach house"],
      "Irrigation brings water to the crops in pipes, from lakes, rivers and streams.",
    ),
    q4(
      "An ___ is an underground layer of rocks that holds water.",
      "t-aquifer",
      ["Aquifer", "Irrigation", "Beach house"],
      "An aquifer is a layer of rock under the ground that holds water.",
    ),
    q4(
      "___ is a house built on or near a beach.",
      "t-beach-house",
      ["Beach house", "Skyway", "Aquifer"],
      "A beach house is at the beach. It stands on stilts, so the water does not come in.",
    ),

    /* ===== Adapt or change? (the lesson's game) ===== */
    adapt(
      "Wear warm clothes in cold Wisconsin",
      "🧥❄️",
      true,
      "People adapt: they change what they wear to fit the cold.",
    ),
    adapt(
      "Ski down snowy hills",
      "⛷️",
      true,
      "People adapt: they use the snow for fun.",
    ),
    adapt(
      "Build houses with steep roofs",
      "e-roof",
      true,
      "People adapt: the steep roof lets the snow slide off.",
    ),
    adapt(
      "Build houses on stilts at the beach",
      "stilts",
      true,
      "People adapt: stilts keep the house above the water.",
    ),
    adapt(
      "Build glass tunnels between buildings",
      "e-skyway",
      true,
      "People adapt: in Minnesota they walk inside the skyways in the cold winter.",
    ),
    adapt(
      "Burn the prairie to clear the land",
      "t-burn",
      false,
      "Burning changes the land: the trees and bushes are gone.",
    ),
    adapt(
      "Cut down forests to make fields",
      "🪓🌲",
      false,
      "Cutting the forests changes the land into fields.",
    ),
    adapt(
      "Clear land with big machines",
      "bulldozer",
      false,
      "Big machines change the land: they clear it for roads and buildings.",
    ),
    adapt(
      "Build dams to hold back rivers",
      "🧱💧",
      false,
      "A dam changes the land: it holds back the river's water.",
    ),

    /* ===== Florida or Wisconsin? (the lesson's game) ===== */
    where(
      "Where can you swim and surf in the ocean?",
      "🏄🌊",
      true,
      "Florida is warm and has ocean beaches.",
    ),
    where(
      "Where can you ski down snowy hills?",
      "⛷️🏔️",
      false,
      "Wisconsin has cold, snowy winters.",
    ),
    where(
      "Where can you swim in a freshwater lake?",
      "🏊",
      false,
      "Wisconsin has many freshwater lakes.",
    ),
    where(
      "Where do people use a lot of air conditioning?",
      "🥵",
      true,
      "Florida is hot: people cool their houses.",
    ),
    where(
      "Where do people bundle up against the cold?",
      "🧣🧤",
      false,
      "Wisconsin is cold in winter: people wear warm clothes.",
    ),

    /* ===== Technology at work (the lesson's game) ===== */
    q4(
      "What brings water to the crops?",
      "🌽💧",
      ["Irrigation", "A scrubber", "A wind turbine"],
      "Irrigation brings water to the crops.",
    ),
    q4(
      "What cleans the dirty air from a factory?",
      "🏭💨",
      ["A scrubber", "A treatment plant", "Irrigation"],
      "A scrubber cleans the smoke before it goes into the air.",
    ),
    q4(
      "What makes electricity from the wind?",
      "💨⚡",
      ["A wind turbine", "A pump", "A scrubber"],
      "The wind turns the blades of a wind turbine: that makes electricity.",
    ),
    q4(
      "What holds water under the ground?",
      "🪨💧",
      ["An aquifer", "A skyway", "A wind turbine"],
      "An aquifer is a layer of rock under the ground that holds water.",
    ),
    q4(
      "What links buildings in a cold, snowy city?",
      "🏢❄️",
      ["A skyway", "Stilts", "Irrigation"],
      "A skyway is a glass tunnel between buildings.",
    ),

    /* ===== What comes next? (the lesson's game: How fire helps the soil, Saving water) ===== */
    q4(
      "How fire helps the soil: what happens first?",
      "t-fire-soil",
      [
        "Fire clears trees and bushes.",
        "Ash goes into the soil.",
        "Rich soil helps new plants grow.",
      ],
      "First the fire clears the trees and bushes. Then ash goes into the soil.",
    ),
    q4(
      "Ash goes into the soil. What comes next?",
      "t-fire-soil",
      [
        "Rich soil helps new plants grow.",
        "Fire clears trees and bushes.",
        "The river floods the field.",
      ],
      "The ash makes the soil rich, so new plants grow.",
    ),
    q4(
      "Saving water: what happens first?",
      "🏞️💧",
      [
        "Pump water from lakes and rivers.",
        "A treatment plant cleans the water.",
        "We use it at homes and businesses.",
      ],
      "First the water is pumped from lakes and rivers, then it is cleaned.",
    ),
    q4(
      "Water is pumped from a river. What comes next?",
      "e-treatment",
      [
        "A treatment plant cleans the water so it is safe to drink.",
        "Used water goes back to rivers.",
        "We use it at homes and businesses.",
      ],
      "Before we use the water, a treatment plant cleans it.",
    ),
    q4(
      "We used the water at home. What comes next?",
      "♻️🌊",
      [
        "Used water is cleaned and goes back to rivers.",
        "We pump it from lakes and rivers.",
        "It goes into an aquifer in the sun.",
      ],
      "Used water goes to a treatment plant again, then back to the rivers.",
    ),

    /* ===== Booklet p. 5 · Answer, and the book's Lesson Check (pp. 29–33) ===== */
    q4(
      "What technology can we use to conserve (save) resources?",
      "e-tunnel",
      [
        "Tunnels, irrigation, scrubbers, treatment plants, wind turbines and solar panels",
        "Cutting down all the forests",
        "Open ditches in the sun",
      ],
      "Tunnels and irrigation save water, scrubbers clean the air, treatment plants clean water, wind and sun save oil.",
    ),
    q4(
      "Which one does NOT conserve resources?",
      "🪓🌲",
      [
        "Cutting down all the forests",
        "Scrubbers that clean the air",
        "Wind turbines and solar panels",
      ],
      "Cutting down all the forests uses up the trees: it does not save them.",
    ),
    q4(
      "Identify one way people in Minnesota have adapted to the environment.",
      "e-skyway",
      [
        "They built glass tunnels between buildings for the cold, snowy winter.",
        "They built houses on stilts at the beach.",
        "They burned the prairie.",
      ],
      "In Minnesota people walk inside the skyways, so they stay warm in the winter.",
    ),
    q4(
      "Explain why the Ogallala Aquifer is important to farming.",
      "pivot",
      [
        "It gives water to irrigate millions of acres of crops far from rivers.",
        "It makes electricity for the farms.",
        "It cleans the air from the factories.",
      ],
      "Many farms are far from rivers: the aquifer gives them water for wheat, corn and other crops.",
    ),
    q4(
      "Explain why people might settle near certain natural resources.",
      "⛏️🏠",
      [
        "They work in businesses that use those resources.",
        "They want to be far from work.",
        "The resources never run out.",
      ],
      "People depend on the resources for work. Example: miners live near the coal mines of Illinois.",
    ),
    q4(
      "How do you adapt to your physical environment?",
      "🥵🧥",
      [
        "Light clothes when it is hot, a warm coat when it is cold",
        "A warm coat when it is hot",
        "I cut down the trees",
      ],
      "To adapt is to change what you do to fit the weather.",
    ),
    q4(
      "What do people do outside that visitors to the United States would also want to do?",
      "t-fun",
      [
        "Swim and surf in Florida, swim in a lake, ski down snowy hills",
        "Build dams and clear the land",
        "Stay inside all year",
      ],
      "The land gives fun things to do: beaches, lakes and snowy hills.",
    ),
  ],
  mt: [
    {
      l: 4,
      t: "Booklet p. 5: match each word to its meaning",
      p: [
        ["🏢🌉", "Skyway", "connects different buildings across a large city."],
        ["🧥❄️", "Adapting", "means changing to fit the new conditions"],
        [
          "🪨💧",
          "Aquifer",
          "is an underground layer of rocks that holds water",
        ],
      ],
    },
    {
      l: 4,
      t: "Booklet p. 5: match each word to its meaning",
      p: [
        ["🌽💧", "Irrigation", "is using technology to bring water to crops."],
        [
          "🔧🔬",
          "Technology",
          "is the use of tools and scientific knowledge to do work",
        ],
        [
          "🏭💧",
          "Treatment plants",
          "provide clean water to the houses and treat the water to return it to the river",
        ],
      ],
    },
    {
      l: 4,
      t: "Match each word to its meaning",
      p: [
        ["🤲", "Depend", "to need something; to rely on it"],
        ["👀", "Monitor", "to watch and control"],
        ["💚", "Conserve", "to save and protect"],
        ["♻️☀️", "Renewable", "we can use it again and again (wind, sun)"],
        ["🏠🦵", "Stilts", "poles that lift a house up"],
      ],
    },
    {
      l: 4,
      t: "Match the technology to what it does",
      p: [
        ["🏭💨", "Scrubber", "cleans the dirty air from a factory"],
        ["💨⚡", "Wind turbine", "makes electricity from the wind"],
        ["🚇💧", "Tunnels", "carry water under the ground, out of the sun"],
        ["🌱", "Planting", "putting seeds in the ground to grow"],
      ],
    },
  ],
};
