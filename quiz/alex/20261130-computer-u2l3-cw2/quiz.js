// Sheet quiz: Computer, Grade 4, CW2 for Term 2 "U2 L3" (Spelling and grammar check, Find and Replace), 2026-11-30.
// Unit 2 Lesson 3: grade-4/computer/chapter-2/lesson-3.js.
// Source: the parent's Telegram photo (job 20261130-201712-quiz-alex, p-1). Pictures: Unit 2 Lesson 3, crops of the sheet's
// icons (img/spelling.jpg, page.jpg, replace.jpg, cut.jpg for A1–A2) and of its ribbon groups (img/editing-clipboard.jpg for C).
// Changed to fit the quiz: A1–A2 choose from the sheet's 4 icons, said in words. Format: the top of shared/sheet-quiz.js; rules: the `sheet-quiz` skill.
const L3 = (n) => `../../../grade-4/computer/chapter-2/img/lesson-3/${n}.jpg`;
const ICONS = [
  "The ABC ✓ button",
  "The page button",
  "The Replace button",
  "The scissors button",
];

window.SHEET = {
  key: "quiz-alex-20261130-computer-u2l3-cw2",
  lang: "en",
  eyebrow: "Computer · CW2 for Term 2 · Unit 2 Lesson 3",
  title: ["Spelling", "Check"],
  imgDir: "img",
  cover: L3("grammar"),
  qs: [
    {
      n: "A1",
      part: "A · Choose",
      q: "It checks for spelling mistakes.",
      help: "Look at the 4 buttons in the picture. Spelling means the letters of a word. Which button looks at the letters of your words?",
      ps: ["spelling", "page", "replace", "cut"],
      o: ICONS,
      k: 1,
    },
    {
      n: "A2",
      part: "A · Choose",
      q: "It finds a word and replaces it with another one.",
      help: "Look at the 4 buttons again. Replace means: take one word out and put a new word in its place. Which button does that?",
      ps: ["spelling", "page", "replace", "cut"],
      o: ICONS,
      k: 1,
    },
    {
      n: "A3",
      part: "A · Choose",
      q: "You should click on the ______ tab to check for spelling mistakes.",
      help: "The tabs are the names at the top of Word. One tab has the tool that looks for wrong letters. Which tab?",
      e: "📄 🔤 ❌",
      o: ["Review", "Insert", "Design"],
      k: 1,
      sim: {
        app: "word",
        start: { doc: "marco" },
        say: "Click on the tabs at the top. Where is Spelling & Grammar?",
      },
    },
    {
      n: "A4",
      part: "A · Choose",
      q: 'To "Find and Replace", you can press ______.',
      help: "Find and Replace changes one word for another word. You press two keys together to open it. Which two keys?",
      p: L3("girl-ctrlh"),
      o: ["CTRL+H", "CTRL+N", "CTRL+C"],
      k: 1,
      sim: {
        app: "word",
        start: { doc: "dolphin" },
        say: "Try the keys. Which one opens Find and Replace?",
      },
    },
    {
      n: "A5",
      part: "A · Choose",
      q: "To check for grammar mistakes, Press ______ on your keyboard.",
      help: "Grammar means the words are in the right order and form. One key at the top of the keyboard checks your writing. Which key?",
      e: "⌨️ 📝 🔍",
      o: ["F7", "F10", "F5"],
      k: 1,
    },
    {
      n: "B1",
      part: "B · True or false",
      q: "You cannot fix any grammar mistakes in MS word.",
      help: "It says: Word can never help you fix a grammar mistake. Look at the picture: Word shows the mistake with a blue line. Is the sentence true?",
      p: L3("grammar"),
      o: ["True", "False"],
      k: 1,
      sim: {
        app: "word",
        start: { doc: "grammar", editor: true },
        say: "Look at the blue lines. Can you fix them?",
      },
    },
    {
      n: "B2",
      part: "B · True or false",
      q: "You can right click to see suggested corrections.",
      help: "Right click means you press the right button of the mouse on the word. A suggested correction is a better word that Word gives you. Is the sentence true?",
      e: "🖱️ 📝 💡",
      o: ["True", "False"],
      k: 1,
    },
    {
      n: "B3",
      part: "B · True or false",
      q: 'You can see "Find &Replace tool" in Home tab.',
      help: "Home is the first tab of Word. It has many buttons. Is the Find and Replace tool on the Home tab?",
      e: "🏠 🔍 🔁",
      o: ["True", "False"],
      k: 1,
    },
    {
      n: "B4",
      part: "B · True or false",
      q: 'You can click on "Copy" to change a word by another one.',
      help: "Copy makes a second one of the same thing. It says: Copy puts a new word in place of an old word. Is the sentence true?",
      e: "📄 📄 🔁",
      o: ["True", "False"],
      k: 1,
    },
    {
      n: "C",
      part: "C · Circle",
      q: "Circle the group where you can replace a word:",
      help: "Look at the picture. There are two groups of buttons. The name of each group is under it. In which group is the button to change a word for another word?",
      p: "editing-clipboard",
      o: ["Editing", "Clipboard"],
      k: 1,
    },
  ],
};
