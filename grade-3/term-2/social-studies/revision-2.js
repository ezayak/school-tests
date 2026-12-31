// Social Studies · Grade 3 · Term 2 · Final revision (New Nation Quest): Chapter 3 « Communities Build a Nation » · Lesson 6 « Creating a New Nation », parts 1 and 2.
// A Quest for shared/quest.js (format at the top of that file), with reward games. Its card is in games.js (Grade 3 · Term 2 · Final exam).
// What goes in: everything in the Term 2 booklet that the mid-term memo (20261123-Term (2) Memo for MidTerm Exam 2026-2027.pdf) does not list.
// The memo lists only Lesson 2 « Early Explorers »: that is revision-1 (Explorers Quest), not repeated here.
// Sources: 20261107-Term (2) - Grade 3.pdf (the booklet: pp. 7–8 and 10 part 1, pp. 11–13 part 2),
// 20261219-Term (2) Graded Homework 2 2026-2027.pdf (all 9 sentences), 20261212-chapter 3 lesson 6_part 1.pdf (teacher's slides, pp. 2–11).
// No answer key: part 1 follows the slides; part 2 has no slides, its answers follow the booklet's own sentences
// and the Grade 4 lesson « A New Nation » (grade-4/social-studies/chapter-2/lesson-2.js).
// Pictures: img/revision-2 (crops: .claude/skills/social-studies-lesson/scripts/pictures/g3-term-2-revision-2.py) and the Grade 4 lesson's.
// The booklet's fold-out about the Boston Tea Party (p. 10, no questions printed) became five choose questions.
// Left out: the word searches (pp. 9, 15), the dot-to-dot (p. 14) and the empty p. 16; booklet pp. 2–6 (Lesson 2).

(function () {
  // a question: part, picture (a name, or emoji), question, answers (the first is right unless c), why
  const m = (l, p, q, o, x, more) => ({
    l,
    [/^[\w./-]+$/.test(p) ? "p" : "e"]: p,
    q,
    o,
    x,
    ...more,
  });
  // true or false
  const tf = (l, p, q, a, x) =>
    m(l, p, q, ["True", "False"], x, { c: a ? 0 : 1, k: 1 });
  const G4 = (n) =>
    `../../../grade-4/social-studies/chapter-2/img/lesson-2/${n}.jpg`;
  const ARMY = G4("washington-army"),
    MEETING = G4("congress"),
    FLAG = G4("e-flag");

  window.QUEST = {
    key: "g3ss-t2-final",
    hub: "../../../index.html",
    eyebrow: "Grade 3 Social Studies · Final term 2 revision",
    title: ["New Nation", "Quest"],
    imgDir: "img/revision-2",
    cover: "tea-party",
    chips: [
      ["The 13 colonies", "heat"],
      ["Boston Tea Party", "cool"],
      ["American Revolution", "pe"],
      ["Graded Homework 2", "ke"],
    ],
    videos: [
      {
        t: "Grade 3 SS - Create a new nation",
        video: "r2-grade-3-ss-create-a-new-nation",
      },
    ],
    lessons: [
      { n: 1, l: "Part 1 · Colonies and taxes" },
      { n: 2, l: "Part 2 · A new country" },
    ],
    games: { every: 10, secs: 120, bonus: 30 },
    mc: [
      /* ===== Part 1 · booklet p. 7 A: each word and its definition ===== */
      m(
        1,
        "colony",
        "It is a land ruled by a country that is far away. What is it?",
        ["colony", "tax", "protest", "colonist"],
        "A colony is land ruled by a country that is far away.",
      ),
      m(
        1,
        "government",
        "It is the amount of money that people pay for the government. What is it?",
        ["tax", "colony", "protest", "colonist"],
        "Tax is the amount of money that people pay for the government.",
      ),
      m(
        1,
        "colonist",
        "It is a person who lives in a colony. Who is it?",
        ["colonist", "colony", "tax", "protest"],
        "A colonist is a person who lives in a colony.",
      ),
      m(
        1,
        "protest",
        "It is a complaint, or display of disapproval. What is it?",
        ["protest", "tax", "colony", "colonist"],
        "To protest is to show that you do not agree.",
      ),

      /* ===== Part 1 · booklet p. 7 B: choose ===== */
      m(
        1,
        "ship-map",
        "By the 1700s, there were … British colonies.",
        ["13", "14", "20"],
        "By the 1700s, there were 13 British colonies in North America.",
        { k: 1 },
      ),
      m(
        1,
        "map-13",
        "The original colonies later became the …",
        ["United States", "France", "England"],
        "The 13 original colonies later became the United States.",
      ),
      m(
        1,
        "throw-tea",
        "A group of colonists decided to get rid of … in Boston Harbor in protest.",
        ["tea", "sugar", "food"],
        "They threw the tea into the water of Boston Harbor.",
      ),

      /* ===== Part 1 · booklet p. 8 C: true or false ===== */
      tf(
        1,
        "two-sides",
        "The Boston Tea Party increased the tension between Britain and the 13 colonies.",
        true,
        "After the Boston Tea Party, Britain and the colonies were more angry with each other.",
      ),
      tf(
        1,
        "settlers",
        "Early settlers came to live in North America from many countries in Africa.",
        false,
        "They came from many countries in Europe, like Spain, France and England.",
      ),
      tf(
        1,
        "ship-map",
        "Britain had thirteen colonies in North America.",
        true,
        "Britain had 13 (thirteen) colonies in North America.",
      ),
      tf(
        1,
        "goods",
        "Many colonists thought the taxes were fair.",
        false,
        "Many colonists thought the taxes were unfair.",
      ),

      /* ===== Part 1 · booklet p. 8 D: complete ===== */
      m(
        1,
        "harbor",
        "The Boston Tea Party occurred in …",
        ["Boston Harbor", "Philadelphia", "Washington D.C."],
        "The Boston Tea Party occurred (happened) in Boston Harbor.",
      ),
      m(
        1,
        "redcoats",
        "The British put laws to tax the colonists when they bought …, newspapers, … and more.",
        ["sugar and tea", "gold and spices", "furs and ships"],
        "The colonists paid tax when they bought sugar, newspapers, tea and more.",
      ),

      /* ===== Part 1 · Graded Homework (2): complete ===== */
      m(
        1,
        "map-13",
        "A … is a land that is ruled by another country.",
        ["colony", "settlement", "harbor"],
        "A colony is ruled by another country. Britain ruled the 13 colonies.",
      ),
      m(
        1,
        "💰 🏛️",
        "A … is money that people pay for the government.",
        ["tax", "protest", "colony"],
        "People pay tax. The government uses it for schools, roads, police and hospitals.",
      ),
      m(
        1,
        "settlement",
        "A … is a small community of people.",
        ["settlement", "tax", "protest"],
        "A settlement is any small community of people.",
      ),
      m(
        1,
        "colonist",
        "A … is a person who lives in a colony.",
        ["colonist", "president", "king"],
        "A person who lives in a colony is a colonist.",
      ),
      m(
        1,
        "crates",
        "In the Boston Tea Party, a group of colonists decided to get rid of … in Boston Harbor in …",
        ["tea … protest", "sugar … protest", "tea … peace"],
        "They got rid of the tea in protest: they did not agree with the taxes.",
      ),
      m(
        1,
        "ship-map",
        "Great Britain had … British colonies in North America.",
        ["thirteen", "three", "thirty"],
        "Great Britain had thirteen (13) colonies in North America.",
      ),
      m(
        1,
        "settlers",
        "Many settlers from many countries in … wanted to live in North America.",
        ["Europe", "Africa", "Asia"],
        "Spain, France and England are countries in Europe.",
      ),
      m(
        1,
        "redcoats",
        "The American colonists thought that the … were unfair.",
        ["taxes", "ships", "farms"],
        "The colonists thought that the British taxes were unfair.",
      ),
      m(
        1,
        "📢 😠",
        "… means complaint, or display of disapproval.",
        ["Protest", "Tax", "Settlement"],
        "Protest: a complaint, or display of disapproval.",
      ),

      /* ===== Part 1 · the Boston Tea Party (booklet p. 10, slides pp. 10–11) ===== */
      m(
        1,
        "goods",
        "The Boston Tea Party: how did it start?",
        [
          "The British put laws to tax the colonists.",
          "The colonists wanted to drink more tea.",
          "George Washington became the president.",
        ],
        "The colonists had to pay tax on sugar, newspapers, tea and more.",
      ),
      m(
        1,
        "protest",
        "The Boston Tea Party: who was involved?",
        [
          "A group of colonists",
          "A group of French fur traders",
          "The first president",
        ],
        "A group of American colonists did it.",
      ),
      m(
        1,
        "tea-party",
        "The Boston Tea Party: what happened?",
        [
          "Colonists threw tea into Boston Harbor.",
          "Colonists had a birthday party.",
          "Colonists sold tea to Spain.",
        ],
        "It was not a real party. The colonists threw the boxes of tea into the water.",
      ),
      m(
        1,
        "angry",
        "The Boston Tea Party: why did it happen?",
        [
          "The colonists did not agree with unfair taxes.",
          "The colonists did not like the taste of tea.",
          "The ship was too heavy.",
        ],
        "The colonists wanted justice and no unfair taxes.",
      ),
      m(
        1,
        "two-sides",
        "The Boston Tea Party: what happened after it?",
        [
          "There was more tension between Britain and the colonies.",
          "Britain and the colonies became friends.",
          "The colonists went back to Europe.",
        ],
        "It increased the tension between Britain and the 13 colonies.",
      ),

      /* ===== Part 1 · slides pp. 2–11 ===== */
      m(
        1,
        "two-sides",
        "The problem was: who should rule the 13 colonies?",
        [
          "Great Britain or the American colonists",
          "Spain or France",
          "Boston or Philadelphia",
        ],
        "Great Britain wanted more control. The colonists wanted freedom.",
      ),
      m(
        1,
        "redcoats",
        "What did Great Britain want?",
        ["More control and profits", "No taxes", "Freedom for the colonies"],
        "Great Britain wanted more control and profits (more money).",
      ),
      m(
        1,
        "angry",
        "What did the colonists want?",
        ["Freedom and fairness", "More taxes", "More British soldiers"],
        "The colonists wanted freedom and fairness: no unfair taxes.",
      ),
      m(
        1,
        "crates",
        "When was the Boston Tea Party?",
        ["December 16, 1773", "July 4, 1776", "April 19, 1775"],
        "The Boston Tea Party was on December 16, 1773.",
      ),

      /* ===== Part 2 · booklet p. 11 A: fill in the blanks ===== */
      m(
        2,
        "⚔️ 🔄",
        "A … is a sudden change in a government.",
        ["revolution", "constitution", "colony"],
        "A revolution is a sudden change in a government.",
      ),
      m(
        2,
        "📜 ⚖️",
        "A … is a written set of laws that tells how a government should work.",
        ["constitution", "revolution", "protest"],
        "The constitution is the written set of laws of a country.",
      ),
      m(
        2,
        FLAG,
        "… is the capital city of the United States.",
        ["Washington D.C.", "Philadelphia", "Boston"],
        "Washington D.C. is the capital city. It has the name of George Washington.",
      ),
      m(
        2,
        ARMY,
        "… led the soldiers in the American Revolution.",
        ["George Washington", "Thomas Jefferson", "Christopher Columbus"],
        "George Washington led the American soldiers.",
      ),
      m(
        2,
        "📜 🪶",
        "The Declaration of Independence was written by … and signed by leaders of the thirteen colonies.",
        ["Thomas Jefferson", "George Washington", "Louis Jolliet"],
        "Thomas Jefferson wrote the Declaration of Independence.",
      ),
      m(
        2,
        "map-13",
        "The 13 British colonies later became the …",
        ["United States", "Declaration of Independence", "United Kingdom"],
        "The 13 colonies became a new country: the United States.",
      ),

      /* ===== Part 2 · booklet p. 12 B: choose ===== */
      m(
        2,
        "🎆 🗽",
        "On …, the 13 colonies became free from Great Britain.",
        ["July 4, 1776", "October 4, 1776", "July 4, 2006"],
        "July 4, 1776 is the day of the Declaration of Independence.",
      ),
      m(
        2,
        "washington",
        "… was the first president of the United States of America.",
        ["George Washington", "Thomas Jefferson", "Colonist"],
        "George Washington was the first president.",
      ),
      m(
        2,
        MEETING,
        "The constitution was written in …",
        ["Philadelphia", "Texas", "Florida"],
        "The leaders met in Philadelphia to write the constitution.",
      ),
      m(
        2,
        "two-sides",
        "The 13 colonies wanted …, but Britain limited what they could do.",
        ["freedom", "sugar and tea", "wealth"],
        "The colonies wanted freedom: to rule themselves.",
      ),

      /* ===== Part 2 · booklet p. 12 C: true or false ===== */
      tf(
        2,
        "⚔️ 📅",
        "The revolution started on April 19, 1775.",
        true,
        "The American Revolution started on April 19, 1775.",
      ),
      tf(
        2,
        "📜 🪶",
        "The Declaration of Independence was written by Thomas Jefferson and signed by Great Britain.",
        false,
        "It was signed by leaders of the thirteen colonies, not by Great Britain.",
      ),
      tf(
        2,
        "washington",
        "After the war, leaders of the 13 colonies wanted Washington to lead the new government.",
        true,
        "Washington led the soldiers well, so they wanted him to lead the government too.",
      ),
      tf(
        2,
        MEETING,
        "In 1878, 55 people met in Philadelphia to write the constitution.",
        false,
        "They met in 1787, not in 1878. Look at the numbers carefully!",
      ),

      /* ===== Part 2 · booklet p. 13 D: complete ===== */
      m(
        2,
        ARMY,
        "George Washington led the soldiers in the …",
        ["American Revolution", "Boston Tea Party", "French government"],
        "George Washington led the soldiers in the American Revolution.",
      ),
      m(
        2,
        "📜 📢 🌍",
        "The … told the world that the 13 colonies were now free and independent.",
        ["Declaration of Independence", "Boston Tea Party", "tax law"],
        "Independent means free: not ruled by another country.",
      ),

      /* ===== Part 2 · more practice on the same facts ===== */
      m(
        2,
        MEETING,
        "When did 55 people meet to write the constitution?",
        ["In 1787", "In 1878", "In 1492"],
        "55 people met in Philadelphia in 1787.",
      ),
      m(
        2,
        FLAG,
        "What happened first?",
        [
          "The Boston Tea Party",
          "The Declaration of Independence",
          "Washington became the first president.",
        ],
        "First the Boston Tea Party (1773), then the Declaration (1776), then the first president (1789).",
      ),
    ],
    mt: [
      {
        l: 1,
        t: "Match each word to its meaning",
        p: [
          ["🗺️", "Colony", "A land ruled by a country that is far away"],
          ["🧑‍🌾", "Colonist", "A person who lives in a colony"],
          ["💰", "Tax", "Money that people pay for the government"],
          ["📢", "Protest", "A complaint, or display of disapproval"],
          ["🏘️", "Settlement", "A small community of people"],
        ],
      },
      {
        l: 2,
        t: "Match each word to its meaning",
        p: [
          ["⚔️", "Revolution", "A sudden change in a government"],
          [
            "⚖️",
            "Constitution",
            "A written set of laws that tells how a government should work",
          ],
          [
            "📜",
            "Declaration of Independence",
            "It told the world that the 13 colonies were free",
          ],
          ["🏛️", "Washington D.C.", "The capital city of the United States"],
        ],
      },
      {
        l: 2,
        t: "Match each name to the right sentence",
        p: [
          ["🎖️", "George Washington", "The first president"],
          ["🪶", "Thomas Jefferson", "Wrote the Declaration of Independence"],
          ["👥", "55 people", "Met to write the constitution"],
          ["👑", "Great Britain", "Ruled the 13 colonies"],
        ],
      },
      {
        l: 2,
        t: "Match each date to what happened",
        p: [
          ["🫖", "1773", "The Boston Tea Party"],
          ["⚔️", "1775", "The revolution started"],
          ["🎆", "1776", "The Declaration of Independence"],
          ["📜", "1787", "The constitution was written"],
        ],
      },
    ],
  };
})();
