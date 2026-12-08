// A Hard Job (myWorld Interactive 4, Chapter 2 Lesson 2, book p. 58). Engine: shared/story.js.
// Text exactly as printed: the e-book page « A Hard Job » the teacher sent (S.S.English/textbook-html-1/A_Hard_Job.html),
// cut into short pages; the picture's caption (Shays' Rebellion) is a box. No Questions tab (the questions are in lesson-2.html).
// Pictures: the lesson's (.claude/skills/social-studies-lesson/scripts/pictures/chapter-2-lesson-2.py)
window.STORY = {
  key: "ss4-hard-job",
  subject: "Social Studies",
  title: "A Hard Job",
  kind: "A New Nation · Book p. 58",
  cover: "img/lesson-2/shays.jpg",
  lesson: { path: "lesson-2.html", label: "Lesson 2" },
  hub: "../index.html",
  question: "Why was it hard for the 13 new states to work together?",
  gloss: {
    independence: "freedom from rule by others",
    nation: "a country and its people",
    united: "joined together as one",
    independent: "free, ruled by nobody else",
    signed: "wrote their names on it to say yes",
    articles: "the Articles of Confederation: the first plan of government",
    confederation: "a union of states that agree to cooperate",
    govern: "to rule and make the laws",
    union: "a group joined together",
    cooperate: "to work together",
    congress: "a group of people who make a country's laws",
    responsible: "having the job of doing something",
    laws: "rules that everyone must follow",
    arguing: "saying angry things because they did not agree",
    disagreed: "did not agree",
    printing: "making with a machine, like money or books",
    decisions: "choices",
    taxes: "money people must pay to the government",
    economy: "the money, jobs and trade of a country",
    desperate: "very worried, with no hope",
    organized: "planned and got people together",
    revolt: "a fight against the government",
    massachusetts: "a state in the north-east of the USA",
    attacked: "fought against",
    rebellion: "a fight against the government",
    disappointed: "sad because something was not as good as they hoped",
  },
  pages: [
    {
      ch: "A Hard Job",
      emoji: "🇺🇸🧩",
      text: [
        "After winning independence, the Americans had to build a nation. The 13 new states called themselves the United States of America, but the country was not united in the way it is today. Each state felt independent. They were not used to working together.",
      ],
      easy: "The 13 states were free now. But they did not work together well.",
    },
    {
      ch: "A Hard Job",
      emoji: "🤝📜",
      text: [
        "In 1781, the states signed the Articles of Confederation to govern the country. A confederation is a union of states that agree to cooperate.",
      ],
      easy: "In 1781 the states signed the Articles of Confederation. They agreed to work together.",
    },
    {
      ch: "A Hard Job",
      img: "img/lesson-2/congress.jpg",
      text: [
        "Leaders from the states met in a congress. A congress is a group of people who are responsible for making a country's laws. But soon they were arguing. They disagreed about money, so soon each state was printing its own money. They also disagreed about who owned land in the west.",
      ],
      easy: "The leaders met in a Congress to make laws. But they argued about money and land.",
    },
    {
      ch: "A Hard Job",
      emoji: "💵📉",
      text: [
        "The new Congress of the Confederation did make some important decisions. It set up a way for new states to join the United States, for example. However, money problems continued. Taxes went up, and the economy slowed down.",
      ],
      easy: "Congress made a way for new states to join. But there were money problems: taxes went up.",
    },
    {
      ch: "A Hard Job",
      img: "img/lesson-2/shays.jpg",
      text: [
        "Many people felt desperate in the bad times. In 1786, a farmer organized a revolt. Daniel Shays and about 1,200 Massachusetts farmers attacked government buildings. It was time for change.",
        {
          box: "The picture",
          p: "Many of the farmers in Shays' Rebellion had fought in the Revolution. They were disappointed in the government formed under the Articles of Confederation.",
        },
      ],
      easy: "In 1786 Daniel Shays and 1,200 farmers attacked government buildings. The country had to change.",
    },
  ],
  summary: [
    {
      t: "Who",
      emoji: "🇺🇸",
      text: "The 13 new states: the United States of America.",
    },
    {
      t: "1781",
      emoji: "🤝📜",
      text: "The states signed the Articles of Confederation. Leaders met in a Congress, but they argued about money and land.",
    },
    {
      t: "1786",
      img: "img/lesson-2/shays.jpg",
      text: "Money problems. Daniel Shays and 1,200 farmers attacked government buildings: Shays' Rebellion.",
    },
    {
      t: "Message",
      emoji: "🔧",
      text: "The first government was too weak. It was time for change.",
    },
  ],
};
