// Computer · Grade 4 · Term 2 · Final revision (Word & Excel Quest): Unit 2 · Lesson 2 « Images and graphics »,
// Lesson 3 « Editing and grammar check », Lesson 4 « Views and print »; Unit 5 · Lesson 1 « What is a spreadsheet? ».
// A Quest for shared/quest.js (format at the top of that file). Its card is in games.js (Grade 4 · Term 2 · Final exam).
// Source: the parent's note for the Term 2 final exam (2026-12-31): these four lessons, « use classworks, homeworks and book questions ».
// No new school sheet and no key: the questions and answers are the lessons' own.
// Lessons 2 and 3 (CW1, CW2, HW1, Hands on!): the questions of the mid-term Quest, revision-1.js, loaded by the page before this file
// (also its helpers tf, btn, word); the game questions that repeat a book or school question are left out (REPEATS).
// Lesson 4: grade-4/computer/chapter-2/lesson-4.js (book pages 86–94, HW2 for Term 2). There is no class work sheet for it.
// Unit 5 Lesson 1: grade-4/computer/chapter-5/lesson-1.js (book pages 186–193). There is no class work or homework sheet for it.
// The Hands on! and HW2 answers have no school key: grade-4/computer/UNVERIFIED.md.
// Changed to fit the Quest: « Do it in Mini Word / Mini Excel » and « Steps in order » became « what do you click » questions;
// Hands on 1.1–1.5 of Unit 5 show 4 of the book's 5 choices.
// Left out: the open answers (the SmartArt about sports, food water and shelter, spreadsheets in a profession you choose).
(function () {
  const MID = window.QUEST;
  // the first words of the mid-term questions not asked again
  const REPEATS = [
    "Keep only the parrot",
    "Cut away the edges",
    "Put the text around the picture.",
    "Give the picture a shadow",
    "Put a blue line",
    "Make a diagram of ideas",
    "Show how a butterfly grows",
    "Show a team",
    "A cycle shows levels",
    "Remove Background deletes",
    "Find every place a word",
    "Change a word for another",
    "Look for mistakes",
    "Open Find and Replace with",
    "F7 opens",
    "Replace is on the Home tab",
    "Replace All asks",
    "The same word must change",
  ];
  const mid = MID.mc.filter((q) => !REPEATS.some((r) => q.q.startsWith(r)));

  const P4 = (n) => `../../computer/chapter-2/img/lesson-4/${n}.jpg`;
  const P5 = (n) => `../../computer/chapter-5/img/lesson-1/${n}.jpg`;
  const U5 = 5; // the lesson number of Unit 5 · Lesson 1 in the filter
  // Hands on 4: is a spreadsheet important for this job?
  const job = (name, yes, pic, x) => ({
    l: U5,
    ...pic,
    q: `${name}: are spreadsheets important for this job?`,
    o: ["Yes", "No"],
    c: yes ? 0 : 1,
    k: 1,
    x,
  });

  window.QUEST = {
    key: "g4comp-t2-final",
    hub: "../../../index.html",
    eyebrow: "Grade 4 Computer · Final exam, Term 2 revision",
    title: ["Word & Excel", "Quest"],
    imgDir: "../../computer/chapter-2/img/lesson-2",
    cover: P5("cover"),
    chips: [
      ["Images and graphics", "pe"],
      ["Editing and grammar", "ke"],
      ["Views and print", "cool"],
      ["Spreadsheets", "green"],
    ],
    lessons: [
      { n: 2, l: "U2 L2 · Images and graphics" },
      { n: 3, l: "U2 L3 · Editing and grammar" },
      { n: 4, l: "U2 L4 · Views and print" },
      { n: U5, l: "U5 L1 · What is a spreadsheet?" },
    ],
    games: { every: 10, secs: 120, bonus: 30 },
    mc: [
      ...mid,

      /* ===== Lesson 4 · What does this button do? (Hands on 1.1–1.3) ===== */
      {
        l: 4,
        svg: btn("readmode", "Read Mode"),
        q: "What does this button do in Microsoft Word?",
        o: [
          "Makes it easier to read the document by resizing the text and hiding most of the editing tools",
          "Shows how the document will be displayed when printed on paper",
          "Shows the document as it would look on a web page",
        ],
        x: "Read Mode is the best view to read: big text, most buttons hidden.",
      },
      {
        l: 4,
        svg: btn("weblayout", "Web Layout"),
        q: "What does this button do in Microsoft Word?",
        o: [
          "Shows the document as it would look on a web page",
          "Shows how the document will be displayed when printed on paper",
          "Makes it easier to read the document by resizing the text and hiding most of the editing tools",
        ],
        x: "Web Layout: how the document looks on a website.",
      },
      {
        l: 4,
        svg: btn("printlayout", "Print Layout"),
        q: "What does this button do in Microsoft Word?",
        o: [
          "Shows how the document will be displayed when printed on paper",
          "Makes it easier to read the document by resizing the text and hiding most of the editing tools",
          "Shows the document as it would look on a web page",
        ],
        x: "Print Layout: how the document looks on paper.",
      },

      /* ===== Lesson 4 · True or false (Hands on 2.1–2.5) ===== */
      tf(
        4,
        'The "Read Mode" tool is available on the "Review" tab.',
        false,
        { p: P4("views") },
        "Read Mode is on the View tab.",
      ),
      tf(
        4,
        "To print a copy of your document, you can press Ctrl + P on the keyboard.",
        true,
        { svg: word("Ctrl + P") },
        "Press Ctrl + P, then Enter.",
      ),
      tf(
        4,
        'You can find local or network printers in the "Printer" list if they are available.',
        true,
        { p: P4("print") },
        "A local printer is connected to your computer. A network printer is shared.",
      ),
      tf(
        4,
        'The command "Print All Pages" prints the whole document.',
        true,
        { p: P4("print-settings") },
        "Print All Pages: the whole document.",
      ),
      tf(
        4,
        'To print a document horizontally, you have to select "Landscape Orientation."',
        true,
        { svg: btn("landscape", "Landscape") },
        "Landscape: the page lies sideways (horizontal).",
      ),

      /* ===== Lesson 4 · Complete the sentence (Hands on 3.1–3.4) ===== */
      {
        l: 4,
        p: P4("print-settings"),
        q: '___ prints only the page that is displayed in "Print Preview."',
        o: [
          "Print Current Page",
          "Print All Pages",
          "Print Selection",
          "Custom Print",
        ],
        x: "Print Current Page: the page in the preview.",
      },
      {
        l: 4,
        p: P4("print"),
        q: "To print a document four times, you have to change the ___ value.",
        o: ["Copies", "Pages", "Printer"],
        x: "Copies: how many times the document is printed.",
      },
      {
        l: 4,
        p: P4("print-settings"),
        q: "___ allows you to print specific pages or sections of a document.",
        o: [
          "Custom Print",
          "Print All Pages",
          "Print Current Page",
          "Print Selection",
        ],
        x: "Custom Print: the pages you type, like 1-5, 8.",
      },
      {
        l: 4,
        p: P4("print-settings"),
        q: "___ allows you to print only a highlighted or selected part of a document.",
        o: [
          "Print Selection",
          "Print Current Page",
          "Print All Pages",
          "Custom Print",
        ],
        x: "Print Selection: only what you selected.",
      },

      /* ===== Lesson 4 · Homework 2 (HW2 for Term 2) ===== */
      {
        l: 4,
        p: P4("print-settings"),
        q: "___ prints only the page you preview on the right side.",
        o: ["Print Current Page", "Print Selection", "Custom Print", "Copies"],
        x: "Print Current Page: the page in the preview.",
      },
      {
        l: 4,
        p: P4("print-settings"),
        q: "___ prints only a selected part of a document.",
        o: ["Print Selection", "Print Current Page", "Custom Print", "Copies"],
        x: "First select the part, then click Print Selection.",
      },
      {
        l: 4,
        p: P4("print-settings"),
        q: "___ prints specific pages in a document.",
        o: ["Custom Print", "Print Current Page", "Print Selection", "Copies"],
        x: "Custom Print: you type the pages.",
      },
      {
        l: 4,
        p: P4("print"),
        q: "You need to change the ___ value to print a document 3 times.",
        o: ["Copies", "Print Current Page", "Print Selection", "Custom Print"],
        x: "Copies: 3 prints the document 3 times.",
      },
      {
        l: 4,
        p: P4("views"),
        q: 'You can find "Read Mode" in the ___ tab.',
        o: ["View", "Home"],
        x: "View tab › Views group › Read Mode.",
      },
      {
        l: 4,
        e: "📄 🖨️",
        q: "It shows how the document will look when printed.",
        o: ["Print Layout", "Web Layout"],
        x: "Print Layout: on paper. Web Layout: on a website.",
      },
      {
        l: 4,
        p: P4("print-settings"),
        q: 'The command "Print All Pages" prints the ___ document.',
        o: ["whole", "current"],
        x: "All pages = the whole document.",
      },
      {
        l: 4,
        e: "🌐 💻",
        q: "It shows how the document looks on a web page.",
        o: ["Web Layout", "Read Mode"],
        x: "Web Layout: like a website.",
      },
      tf(
        4,
        'You need to press "Shift + P" to print a document quickly.',
        false,
        { e: "⌨️ 🖨️" },
        "Press Ctrl + P.",
      ),
      tf(
        4,
        "You should make sure that the printer has enough paper before printing.",
        true,
        { p: P4("print") },
        "Count first: 5 pages × 10 copies = 50 sheets of paper.",
      ),

      /* ===== Lesson 4 · The lesson's games and how-to's ===== */
      {
        l: 4,
        e: "📖 👀",
        q: "I want to read a long story. Which view?",
        o: ["Read Mode", "Print Layout", "Web Layout"],
        x: "Read Mode is the best view to read.",
      },
      tf(
        4,
        "Print Layout is the usual view of Microsoft Word.",
        true,
        { svg: btn("printlayout", "Print Layout") },
        "Word opens in Print Layout.",
      ),
      tf(
        4,
        "In Read Mode you see all the buttons of the ribbon.",
        false,
        { p: P4("read-mode") },
        "Read Mode hides most of the buttons.",
      ),
      {
        l: 4,
        p: P4("read-mode"),
        q: "You are in Read Mode. How do you go back to write?",
        o: ["View › Edit Document", "File › Print", "Home › Replace"],
        x: "In Read Mode: View › Edit Document.",
      },
      {
        l: 4,
        p: P4("print"),
        q: "Open the Print screen: click the ___ tab, then Print.",
        o: ["File", "Home", "View"],
        x: "File tab › Print.",
      },
      {
        l: 4,
        p: P4("print"),
        q: "On the Print screen, what do you see on the right?",
        o: ["The Print Preview", "The Settings", "The Editor"],
        x: "On the right: the Print Preview. On the left: the Settings.",
      },
      {
        l: 4,
        e: "1️⃣ 3️⃣ 🖨️",
        q: "Print pages 1 and 3. You click Custom Print. What do you type in Pages?",
        o: ["1, 3", "1-3", "2"],
        x: "1, 3 = pages 1 and 3. 1-3 = pages 1, 2 and 3.",
      },
      tf(
        4,
        "Portrait means the page lies sideways.",
        false,
        { svg: btn("portrait", "Portrait") },
        "Portrait stands up. Landscape lies sideways.",
      ),
      {
        l: 4,
        e: "📄 ✖️ 🔟",
        q: "Your document has 5 pages. You print 10 copies. How many sheets of paper?",
        o: ["50", "15", "10"],
        x: "5 pages × 10 copies = 50 sheets.",
      },
      {
        l: 4,
        e: "🪑 💻",
        q: "Be safe! How do you sit at the computer?",
        o: ["Sit properly", "Lie on the desk", "Bend your neck down"],
        x: "Sit properly, so your neck and back don't hurt.",
      },

      /* ===== Unit 5 Lesson 1 · Choose the best answer (Hands on 1.1–1.5) ===== */
      {
        l: U5,
        p: P5("excel"),
        q: "What is a spreadsheet?",
        o: [
          "A computer program that is like a large sheet of paper with many small boxes.",
          "Something that happens when a wrong calculation is made.",
          "Information we type into a computer.",
          "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
        ],
        x: "A spreadsheet has lots of small boxes for numbers and text.",
      },
      {
        l: U5,
        p: P5("people"),
        q: "What is data?",
        o: [
          "Information we type into a computer.",
          "Something that happens when a wrong calculation is made.",
          "A computer program that is like a large sheet of paper with many small boxes.",
          "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
        ],
        x: "The numbers and the text you type are data.",
      },
      {
        l: U5,
        p: P5("paper"),
        q: "What is a mistake?",
        o: [
          "Something that happens when a wrong calculation is made.",
          "Information we type into a computer.",
          "A computer program that is like a large sheet of paper with many small boxes.",
          "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
        ],
        x: "A mistake is something wrong, like a wrong answer in math.",
      },
      {
        l: U5,
        p: P5("engineer"),
        q: "What is an engineer?",
        o: [
          "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
          "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
          "Something that happens when a wrong calculation is made.",
          "Information we type into a computer.",
        ],
        x: "Engineers track project data and do calculations.",
      },
      {
        l: U5,
        p: P5("journalist"),
        q: "What is a journalist?",
        o: [
          "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
          "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
          "Information we type into a computer.",
          "A computer program that is like a large sheet of paper with many small boxes.",
        ],
        x: "Journalists organize facts, interviews and deadlines.",
      },

      /* ===== Unit 5 Lesson 1 · Complete the sentence (Hands on 2.1–2.3) ===== */
      {
        l: U5,
        p: P5("paper"),
        q: "Before computers, people did calculations on paper and often made many ___ when doing math.",
        o: ["mistakes", "numbers", "data", "spreadsheet"],
        x: "On paper it is easy to make mistakes.",
      },
      {
        l: U5,
        p: P5("excel"),
        q: "A ___ is a computer program that is used to organize and analyze information.",
        o: ["spreadsheet", "numbers", "data", "mistakes"],
        x: "For example, Microsoft Excel.",
      },
      {
        l: U5,
        p: P5("cover"),
        q: "On a spreadsheet, you can enter ___ and text.",
        o: ["numbers", "spreadsheet", "mistakes"],
        x: "You can type numbers and text.",
      },
      {
        l: U5,
        e: "🔢 🔤 💻",
        q: "You type numbers and text in a spreadsheet. All this information is called ___.",
        o: ["data", "spreadsheet", "mistakes"],
        x: "Numbers and text in a spreadsheet = data.",
      },

      /* ===== Unit 5 Lesson 1 · True or false (Hands on 3.1–3.4) ===== */
      tf(
        U5,
        "Only scientists and engineers use spreadsheets in their jobs.",
        false,
        { p: P5("teacher") },
        "Teachers, journalists, business owners and others use them too.",
      ),
      tf(
        U5,
        "Microsoft Excel is a spreadsheet program.",
        true,
        { p: P5("excel") },
        "Start Excel and you see a big page of small boxes.",
      ),
      tf(
        U5,
        "Spreadsheets help us analyze information and produce graphs and charts.",
        true,
        { p: P5("scientist") },
        "With graphs and charts, sharing data is easier.",
      ),
      tf(
        U5,
        "A spreadsheet can be used to organize numbers but not words.",
        false,
        { p: P5("people") },
        "You can type numbers and text.",
      ),

      /* ===== Unit 5 Lesson 1 · Important for this job? (Hands on 4.1–4.7) ===== */
      job(
        "Teacher",
        true,
        { p: P5("teacher") },
        "Teachers keep track of students' grades and attendance.",
      ),
      job(
        "Singer",
        false,
        { e: "🎤" },
        "A singer sings. The job is not about numbers and data.",
      ),
      job(
        "Businessperson",
        true,
        { e: "💼" },
        "Spreadsheets are a serious business tool.",
      ),
      job(
        "Actor",
        false,
        { e: "🎭" },
        "An actor acts. The job is not about numbers and data.",
      ),
      job(
        "Engineer",
        true,
        { p: P5("engineer") },
        "Engineers track project data and do calculations.",
      ),
      job(
        "Painter",
        false,
        { e: "🎨" },
        "A painter paints. The job is not about numbers and data.",
      ),
      job(
        "Scientist",
        true,
        { p: P5("scientist") },
        "Scientists keep track of materials and experiments.",
      ),

      /* ===== Unit 5 Lesson 1 · The lesson's games and how-to's ===== */
      {
        l: U5,
        e: "📝 💯",
        q: "Who keeps track of students' grades?",
        o: ["Teacher", "Engineer", "Scientist", "Journalist"],
        x: "Teachers: grades and attendance.",
      },
      {
        l: U5,
        e: "🏗️ 📐",
        q: "Who tracks project data and materials?",
        o: ["Engineer", "Teacher", "Journalist"],
        x: "Engineers track project data and manage people and materials.",
      },
      {
        l: U5,
        e: "🧪 🔬",
        q: "Who writes down what happens in an experiment?",
        o: ["Scientist", "Teacher", "Journalist"],
        x: "Scientists write down what happens during the experiment.",
      },
      {
        l: U5,
        e: "🎙️ 📰",
        q: "Who organizes interviews and deadlines?",
        o: ["Journalist", "Engineer", "Scientist"],
        x: "Journalists write their stories on time.",
      },
      {
        l: U5,
        e: "🕰️ 💻",
        q: "What was the first spreadsheet program, from 1979?",
        o: ["VisiCalc", "Excel", "Paint"],
        x: "Dan Bricklin and Bob Frankston made VisiCalc in 1979.",
      },
      tf(
        U5,
        "The computer does the math quickly and correctly.",
        true,
        { e: "💻 ➕ ✅" },
        "You type the information. The computer does the rest.",
      ),
      tf(
        U5,
        "With a lot of information, calculators are easy and fast.",
        false,
        { e: "🧮 😓" },
        "With a lot of information it was hard and slow. Spreadsheets help us.",
      ),
      {
        l: U5,
        p: P5("excel"),
        q: "Start › Excel. What do you click to start a new spreadsheet?",
        o: ["Blank workbook", "Print Layout", "Replace All"],
        x: "Click Blank workbook: a new spreadsheet opens.",
      },
      {
        l: U5,
        p: P5("people"),
        q: "Read the spreadsheet. Which city does Kim live in?",
        o: ["Chicago", "Miami", "New York"],
        x: "Find Kim's row, then look under City: Chicago.",
      },
      {
        l: U5,
        p: P5("people"),
        q: "Read the spreadsheet. How many hours did Tom work?",
        o: ["100", "160", "120"],
        x: "Find Tom's row, then look under Working hours: 100.",
      },
      {
        l: U5,
        p: P5("people"),
        q: "Read the spreadsheet. What is Alex's job?",
        o: ["Engineer", "Teacher", "Actor"],
        x: "Find Alex's row, then look under Profession: Engineer.",
      },
    ],
    mt: [
      ...MID.mt,
      {
        l: 4,
        t: "Match each word to its meaning",
        p: [
          ["📄", "Print Layout", "shows how the document looks on paper"],
          ["🌐", "Web Layout", "shows how the document looks on a website"],
          ["📖", "Read Mode", "the best view to read: most buttons hidden"],
          ["👀", "Print Preview", "shows how the pages will be printed"],
          ["📑", "Copies", "how many times the document is printed"],
        ],
      },
      {
        l: 4,
        t: "Match each print setting to what it does",
        p: [
          ["📚", "Print All Pages", "prints the whole document"],
          ["🖱️", "Print Selection", "prints only the part you selected"],
          ["👁️", "Print Current Page", "prints the page in the preview"],
          ["🔢", "Custom Print", "prints the pages you type, like 1-5, 8"],
          ["↔️", "Landscape", "the page lies sideways"],
        ],
      },
      {
        l: U5,
        t: "Match each word to its meaning",
        p: [
          [
            "📊",
            "Spreadsheet",
            "a program like a big sheet of paper with many small boxes",
          ],
          ["🟩", "Microsoft Excel", "the name of a spreadsheet program"],
          ["🔤", "Data", "the numbers and text you type"],
          ["➕", "Calculation", "doing math: adding, taking away"],
          ["❌", "Mistake", "something wrong, like a wrong answer in math"],
        ],
      },
      {
        l: U5,
        t: "Match each person to how they use spreadsheets",
        p: [
          ["👩‍🏫", "Teacher", "students' grades and attendance"],
          ["👷", "Engineer", "project data, calculations and materials"],
          ["🧑‍🔬", "Scientist", "what happens in experiments"],
          ["📰", "Journalist", "facts, interviews and deadlines"],
        ],
      },
    ],
  };
})();
