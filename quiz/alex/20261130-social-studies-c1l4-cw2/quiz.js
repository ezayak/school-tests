// Sheet quiz: Social Studies (G4), St. John American School, Graded Classwork (2) (5 marks), Term 2 · Chapter 1 Lesson 4 « People and the Land »
// (grade-4/social-studies/chapter-1/lesson-4.js). Source: the parent's Telegram photo, job 20261130-201539-quiz-alex (p-1.jpg, one page).
// Pictures: the lesson's (img/lesson-4/). Changed to fit the quiz: « Fill in the blanks with correct word from the box »:
// each blank is a choice of 4 of the box's 5 words (Beach - lakes - Aquifer - Water treatment - Native Americans).
const P = (n) =>
  `../../../grade-4/social-studies/chapter-1/img/lesson-4/${n}.jpg`;
const PART = "Fill in the blanks with correct word from the box";

window.SHEET = {
  key: "quiz-alex-20261130-social-studies-c1l4-cw2",
  lang: "en",
  eyebrow: "Social Studies · Graded Classwork 2 · Chapter 1 Lesson 4",
  title: ["People", "Land"],
  imgDir: "img",
  cover: P("t-beach-forest"),
  qs: [
    {
      n: "1",
      part: PART,
      q: "An ______ is an underground layer of rock that holds water.",
      help: "Underground means under the ground. Some rock under the ground holds water, like a sponge. What is its name? Look at the picture.",
      p: P("t-aquifer"),
      o: ["Water treatment", "Aquifer", "Beach", "lakes"],
    },
    {
      n: "2",
      part: PART,
      q: "Pipes bring water from ______ and rivers to the plants.",
      help: "Farmers need water for their plants. Pipes carry the water. Where is there a lot of water? Rivers, and what other place with water?",
      p: P("t-sprinklers"),
      o: ["Native Americans", "Beach", "lakes", "Aquifer"],
    },
    {
      n: "3",
      part: PART,
      q: "______ houses are built near a beach and are built on stilts.",
      help: "Stilts are tall poles. They lift a house up, so the sea water does not come in. Read the sentence again: where are these houses?",
      p: P("t-stilts"),
      o: ["Beach", "lakes", "Water treatment", "Native Americans"],
    },
    {
      n: "4",
      part: PART,
      q: "______ burned forests to change the land.",
      help: "Long, long ago, some people burned forests. Then grass grew, and animals came to eat it. Who lived on this land a long time ago?",
      p: P("t-burn"),
      o: ["Aquifer", "Water treatment", "Beach", "Native Americans"],
    },
    {
      n: "5",
      part: PART,
      q: "______ means cleaning water so it is safe to use.",
      help: "Dirty water can make us sick. A big plant cleans the water. Then we can drink it. What is the name for cleaning water?",
      p: P("e-treatment"),
      o: ["Water treatment", "Aquifer", "lakes", "Beach"],
    },
  ],
};
