// Sheet quiz: Social Studies (G4), St. John American School, Graded Classwork (1), Term 2 · Chapter 1 Lesson 4 « People and the Land »
// (grade-4/social-studies/chapter-1/lesson-4.js). Source: the parent's Telegram photo, job 20261130-201411-quiz-alex (p-1.jpg, one page).
// Pictures: the lesson's (img/lesson-4/). Changed to fit the quiz: each sentence is two items: ✓ / ✗ (True / False),
// then « correct it » as a choice of corrected sentences, one of them « It is right ».
const P = (n) =>
  `../../../grade-4/social-studies/chapter-1/img/lesson-4/${n}.jpg`;
const PART = "Put (✓) or (✗), and correct the wrong sentences";
const FIX = "If the sentence is wrong, how do you correct it?";
const RIGHT = "It is right. Nothing to correct.";

window.SHEET = {
  key: "quiz-alex-20261130-social-studies-c1l4",
  lang: "en",
  eyebrow: "Social Studies · Graded Classwork 1 · Chapter 1 Lesson 4",
  title: ["People", "Land"],
  imgDir: "img",
  cover: P("t-beach-forest"),
  qs: [
    {
      n: "1",
      part: PART,
      q: "Wind Turbines use sunlight to make clean electricity.",
      help: "Is this sentence true? A wind turbine has big blades that spin. What makes the blades spin: the wind or the sun? True = ✓. False = ✗.",
      p: P("wind-turbines"),
      o: ["True (✓)", "False (✗)"],
      k: 1,
    },
    {
      n: "1",
      part: "Correct it",
      q: FIX + " « Wind Turbines use sunlight to make clean electricity. »",
      help: "Think: what makes the blades of a wind turbine spin? Choose the sentence that is true.",
      p: P("t-wind-sun"),
      o: [
        RIGHT,
        "Wind Turbines use water to make clean electricity.",
        "Wind Turbines use wind to make clean electricity.",
        "Wind Turbines use coal to make clean electricity.",
      ],
    },
    {
      n: "2",
      part: PART,
      q: "You might practice skiing in the warm places.",
      help: "Skiing: you slide on snow with long boards on your feet. Do you find snow in warm places? True = ✓. False = ✗.",
      p: P("t-fun"),
      o: ["True (✓)", "False (✗)"],
      k: 1,
    },
    {
      n: "2",
      part: "Correct it",
      q: FIX + " « You might practice skiing in the warm places. »",
      help: "You need snow to ski. Which place has snow? Choose the true sentence.",
      e: "⛷️ ❄️ ☀️",
      o: [
        "You might practice skiing in the snowy places.",
        RIGHT,
        "You might practice skiing in the sandy places.",
      ],
    },
    {
      n: "3",
      part: PART,
      q: "In places with a lot of rain or snow, houses have steep, sloped roofs.",
      help: "Steep, sloped roof: the roof goes down like a slide. Look at the picture: the snow slides off. Is the sentence true? True = ✓. False = ✗.",
      p: P("e-roof"),
      o: ["True (✓)", "False (✗)"],
      k: 1,
    },
    {
      n: "3",
      part: "Correct it",
      q:
        FIX +
        " « In places with a lot of rain or snow, houses have steep, sloped roofs. »",
      help: "Only a wrong sentence needs a correction. Was this sentence true or false?",
      p: P("t-snow-house"),
      o: [
        "In places with a lot of rain or snow, houses have flat roofs.",
        "In places with a lot of rain or snow, houses have no roofs.",
        RIGHT,
      ],
    },
    {
      n: "4",
      part: PART,
      q: "The Ogallala Aquifer is a very big one in the central U.S.A.",
      help: "An aquifer is a layer of rock under the ground that holds water. Look at the map: where is the Ogallala Aquifer? Is it big? True = ✓. False = ✗.",
      p: P("ogallala-map"),
      o: ["True (✓)", "False (✗)"],
      k: 1,
    },
    {
      n: "4",
      part: "Correct it",
      q:
        FIX +
        " « The Ogallala Aquifer is a very big one in the central U.S.A. »",
      help: "Only a wrong sentence needs a correction. Look at the map again. Was the sentence true or false?",
      p: P("t-aquifer"),
      o: [
        RIGHT,
        "The Ogallala Aquifer is a very small one in the central U.S.A.",
        "The Ogallala Aquifer is a very big one in Egypt.",
      ],
    },
    {
      n: "5",
      part: PART,
      q: "Technology is the use of tools and scientific knowledge.",
      help: "Technology: people use tools and what science knows to do work. A bulldozer is technology. Is the sentence true? True = ✓. False = ✗.",
      p: P("t-bulldozer"),
      o: ["True (✓)", "False (✗)"],
      k: 1,
    },
    {
      n: "5",
      part: "Correct it",
      q: FIX + " « Technology is the use of tools and scientific knowledge. »",
      help: "Only a wrong sentence needs a correction. Think of the word « technology ». Was the sentence true or false?",
      p: P("w-technology"),
      o: [
        "Technology is the use of water and soil.",
        RIGHT,
        "Technology is the use of rain and snow.",
      ],
    },
  ],
};
