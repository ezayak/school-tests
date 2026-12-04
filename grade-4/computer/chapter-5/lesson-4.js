// Computer · Grade 4 · Unit 5 · Lesson 4 « Simple calculations » (book pages 206–212), the unit project « Study planner » and
// Reflect (pp. 213–215), Discover more (p. 216) and the unit's wrap up « Check out your new skills » and Key Terms (p. 217).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-excel.js): Excel.
// Source: the e-book scroll screenshots (unit 5/001–293.png) and the figures of pages 206–212 and 216; the table of arithmetic
// operators and the study planner are cut from the screenshots. Boxes 5.4.1 and 5.4.3 are how-to's; Figure 5.4.2 (Floor 2, the
// Formula Bar) and the notebook question « change B2 to 80 and C2 to 50 » are two more.
// Hands on 1 and 2 have no key (// unverified). Hands on 3 (notebooks to order) is done in Mini Excel: « each student gets 2
// notebooks » is the number in column C, so the formulas multiply B by C (=B2*2 would give the same answer).
// The Key Terms of p. 217 have no meanings in the book: the meanings here are ours (// unverified).
(function () {
  const LIBFILE = {
    Documents: [{ name: "Library.xlsx", kind: "sheet", kb: 9, sheet: "books" }],
  };
  const TOTALS = { D2: "=B2+C2", D3: "=B3+C3" };
  const NB = (cells, act) => ({
    app: "excel",
    xl: { sheet: "notebooks", cells: cells || {}, act: act || "A6" },
  });
  window.LESSON = {
    n: 4,
    grade: 4,
    title: "Simple calculations",
    unit: "Unit 5 · Lesson 4",
    book: "Book pages 206–217",
    cover: "add",
    question: {
      q: "What [challenges] might you face when working with a lot of text and numbers at the same time?",
      a: "Adding many numbers by hand is [slow], and it is easy to make [mistakes]. A [formula] does the math for you.", // unverified: the book asks, it has no answer
      img: "add",
    },
    words: [
      { w: "Formula", m: "a calculation in a cell; it starts with =" },
      { w: "Formula Bar", m: "the long box at the top that shows the formula" },
      { w: "+", m: "plus sign: addition" },
      { w: "-", m: "minus sign: subtraction" },
      { w: "*", m: "asterisk: multiplication" },
      { w: "/", m: "slash: division" },
      { w: "Ctrl + Enter", m: "do the calculation and stay in the cell" },
    ],

    ideas: [
      {
        t: "Formulas",
        lines: [
          "Use [formulas] to [add], [subtract], [multiply] or [divide] numbers.",
          "Let's add the books on each floor of the library.",
        ],
        img: "open",
        howto: "open",
      },
      {
        t: "A formula starts with =",
        lines: [
          "In cell [D2] type [=B2+C2]. It adds B2 and C2.",
          "A formula always starts with the sign [=]. Press [Ctrl] + [Enter].",
        ],
        img: "add",
        howto: "add",
      },
      {
        t: "The Formula Bar",
        lines: [
          "The formula stays [hidden] behind the answer.",
          "You see it in the [Formula Bar], next to the cell's name. Click it, or press [F2], to change it.",
        ],
        img: "formula-bar",
        howto: "floor2",
      },
      {
        t: "Answers change by themselves",
        lines: [
          "Change a number, and the answer of the formula changes [right away].",
          "That is why spreadsheets are amazing!",
        ],
        img: "formula-bar",
        howto: "change",
      },
      {
        t: "Multiplying",
        lines: [
          "It costs [$2] to borrow a book.",
          "In cell [E2] type [=D2*2]: the number of books [times] 2.",
        ],
        img: "multiply",
        howto: "multiply",
      },
      {
        t: "The math signs",
        lines: [
          "[+] adds: =B2+C2. [-] subtracts: =B2-C2.",
          "[*] multiplies: =B2*C2. [/] divides: =B2/C2.",
        ],
        img: "operators",
      },
      {
        t: "Apple Numbers",
        lines: [
          "[Apple Numbers] is a simple spreadsheet program for the iPad and iPhone.",
          "It does the same things as Excel. Tap [Format] to change how things look.",
        ],
        img: "numbers-app",
      },
      {
        t: "LibreOffice Calc",
        lines: [
          "[LibreOffice Calc] is [free]. You can download it from the Internet.",
          "It is very like Microsoft Excel.",
        ],
        img: "calc",
      },
      {
        t: "Check out your new skills",
        lines: [
          "I can explain what a [spreadsheet] is. I know [rows], [columns] and [cells].",
          "I can type text and numbers, add [color], and make [formulas].",
        ],
        img: "../lesson-1/cover",
      },
    ],

    howto: [
      {
        k: "open",
        t: "Open your spreadsheet",
        code: "5.4.1 · step 1",
        ic: "📂",
        img: "open",
        start: { files: LIBFILE },
        steps: [
          { act: "click", t: "task:start", say: "Click [Start]." },
          { act: "click", t: "start:excel", say: "Click [Excel]." },
          {
            act: "click",
            t: "xl:recent:Library.xlsx",
            say: "Click [Library.xlsx]: the spreadsheet of the last lesson.",
          },
        ],
      },
      {
        k: "add",
        t: "Add numbers",
        code: "5.4.1",
        ic: "➕",
        img: "add",
        start: {
          app: "excel",
          xl: { sheet: "books", book: "Library", act: "A5" },
        },
        steps: [
          { act: "click", t: "xl:c:D2", say: "Click cell [D2]." },
          {
            act: "type",
            t: "xl:in",
            text: "=B2+C2",
            say: "Type the formula [=B2+C2]. It adds B2 and C2.",
          },
          {
            act: "key",
            t: "key:CtrlEnter",
            key: "CtrlEnter",
            say: "Press [Ctrl] + [Enter] to calculate.",
          },
          { act: "look", t: "xl:c:D2", say: "150 + 180 = [330]." },
        ],
      },
      {
        k: "floor2",
        t: "Floor 2 and the Formula Bar",
        code: "Figure 5.4.2",
        ic: "📝",
        img: "formula-bar",
        start: {
          app: "excel",
          xl: {
            sheet: "books",
            book: "Library",
            cells: { D2: "=B2+C2" },
            act: "A5",
          },
        },
        steps: [
          { act: "click", t: "xl:c:D3", say: "Click cell [D3]." },
          {
            act: "type",
            t: "xl:in",
            text: "=B3+C3",
            say: "Type [=B3+C3].",
          },
          {
            act: "key",
            t: "key:CtrlEnter",
            key: "CtrlEnter",
            say: "Press [Ctrl] + [Enter]: [410].",
          },
          { act: "click", t: "xl:c:D2", say: "Click cell [D2]." },
          {
            act: "look",
            t: "xl:fx",
            say: "The cell shows 330. The [Formula Bar] shows the formula: [=B2+C2].",
          },
        ],
      },
      {
        k: "change",
        t: "Change a number: the answer changes",
        code: "Page 208",
        ic: "🔄",
        img: "formula-bar",
        start: {
          app: "excel",
          xl: { sheet: "books", book: "Library", cells: TOTALS, act: "A5" },
        },
        steps: [
          { act: "click", t: "xl:c:B2", say: "Click cell [B2]." },
          { act: "type", t: "xl:in", text: "80", say: "Type [80]." },
          {
            act: "key",
            t: "key:Right",
            key: "Right",
            say: "Press [→] to go to [C2].",
          },
          { act: "type", t: "xl:in", text: "50", say: "Type [50]." },
          { act: "key", t: "key:Enter", key: "Enter", say: "Press [Enter]." },
          {
            act: "look",
            t: "xl:c:D2",
            say: "Look at D2: 80 + 50 = [130]. It changed [right away]!",
          },
        ],
      },
      {
        k: "multiply",
        t: "Multiply numbers",
        code: "5.4.3",
        ic: "✖️",
        img: "multiply",
        start: {
          app: "excel",
          xl: { sheet: "books", book: "Library", cells: TOTALS, act: "A5" },
        },
        steps: [
          { act: "click", t: "xl:c:E1", say: "Click cell [E1]." },
          {
            act: "type",
            t: "xl:in",
            text: "Total cost",
            say: "Type [Total cost].",
          },
          { act: "click", t: "xl:c:E2", say: "Click cell [E2]." },
          {
            act: "type",
            t: "xl:in",
            text: "=D2*2",
            say: "Type [=D2*2]: the books of Floor 1 [times] $2.",
          },
          {
            act: "key",
            t: "key:CtrlEnter",
            key: "CtrlEnter",
            say: "Press [Ctrl] + [Enter]: [660].",
          },
          { act: "click", t: "xl:c:E3", say: "Click cell [E3]." },
          {
            act: "type",
            t: "xl:in",
            text: "=D3*2",
            say: "In the same way, type [=D3*2].",
          },
          {
            act: "key",
            t: "key:CtrlEnter",
            key: "CtrlEnter",
            say: "Press [Ctrl] + [Enter]: [820].",
          },
        ],
      },
    ],

    games: [
      {
        k: "sign",
        t: "Which sign?",
        en: "+ - * /",
        ic: "➗",
        items: [
          {
            type: "mc",
            q: "Which sign [adds] numbers?",
            opts: ["+", "-", "*", "/"],
            img: "operators",
            two: true,
          },
          {
            type: "mc",
            q: "Which sign [subtracts] (takes away)?",
            opts: ["-", "+", "*", "/"],
            img: "operators",
            two: true,
          },
          {
            type: "mc",
            q: "Which sign [multiplies]?",
            opts: ["*", "+", "-", "/"],
            img: "operators",
            two: true,
          },
          {
            type: "mc",
            q: "Which sign [divides]?",
            opts: ["/", "+", "-", "*"],
            img: "operators",
            two: true,
          },
          {
            type: "mc",
            q: "A formula always starts with …",
            opts: ["=", "+", "*"],
            img: "add",
          },
        ],
      },
      {
        k: "formula",
        t: "Which formula?",
        en: "Write the right formula",
        ic: "🧮",
        items: [
          {
            type: "mc",
            q: "[Add] B2 and C2.",
            opts: ["=B2+C2", "B2+C2", "=B2*C2"],
            img: "add",
            x: "A formula starts with [=].",
          },
          {
            type: "mc",
            q: "[Multiply] D2 by 2.",
            opts: ["=D2*2", "=D2+2", "=D2/2"],
            img: "multiply",
          },
          {
            type: "mc",
            q: "[Subtract] C2 from B2.",
            opts: ["=B2-C2", "=B2+C2", "=B2/C2"],
            img: "operators",
          },
          {
            type: "mc",
            q: "[Divide] B2 by C2.",
            opts: ["=B2/C2", "=B2*C2", "=B2-C2"],
            img: "operators",
          },
          {
            type: "mc",
            q: "B2 is [150] and C2 is [180]. What does [=B2+C2] show?",
            opts: ["330", "150180", "=B2+C2"],
            img: "add",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Formulas",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "Press [Ctrl] + [Enter] to calculate the formula.",
            a: true,
            img: "add",
          },
          {
            type: "tf",
            q: "You can see the formula in the [Formula Bar].",
            a: true,
            img: "formula-bar",
          },
          {
            type: "tf",
            q: "Change a number, and you must type the formula [again].",
            a: false,
            img: "formula-bar",
            x: "The answer changes [by itself], right away.",
          },
          {
            type: "tf",
            q: "Press [F2] to change the formula in the cell.",
            a: true,
            img: "formula-bar",
          },
          {
            type: "tf",
            q: "[LibreOffice Calc] is a free spreadsheet program.",
            a: true,
            img: "calc",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Put the steps in the right order",
        ic: "🔢",
        items: [
          { type: "order", howto: "add" },
          { type: "order", howto: "multiply" },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Excel",
        en: "Subtract, divide, find the formula",
        ic: "📊",
        items: [
          {
            type: "sim",
            q: "How many more [science] books than fiction books are on Floor 1? Use cell [F2].",
            start: {
              app: "excel",
              xl: { sheet: "books", book: "Library", cells: TOTALS, act: "A5" },
            },
            steps: [
              { act: "click", t: "xl:c:F2", say: "Click cell [F2]." },
              {
                act: "type",
                t: "xl:in",
                text: "=C2-B2",
                say: "Type [=C2-B2]: science minus fiction.",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [30] more.",
              },
            ],
          },
          {
            type: "sim",
            q: "Half of the books of Floor 2 are new. How many? Use cell [F3].",
            start: {
              app: "excel",
              xl: { sheet: "books", book: "Library", cells: TOTALS, act: "A5" },
            },
            steps: [
              { act: "click", t: "xl:c:F3", say: "Click cell [F3]." },
              {
                act: "type",
                t: "xl:in",
                text: "=D3/2",
                say: "Type [=D3/2]: D3 divided by 2.",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [205].",
              },
            ],
          },
          {
            type: "sim",
            q: "Find the formula of cell [D3].",
            start: {
              app: "excel",
              xl: { sheet: "books", book: "Library", cells: TOTALS, act: "A5" },
            },
            steps: [
              { act: "click", t: "xl:c:D3", say: "Click cell [D3]." },
              {
                act: "look",
                t: "xl:fx",
                say: "The [Formula Bar] shows [=B3+C3].",
              },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "notebook",
        t: "Write in your notebook",
        en: "Pages 208–209",
        ic: "📓",
        from: "Book pp. 208–209 · notebook questions",
        items: [
          {
            type: "open",
            q: "How would you calculate the total number of books using [paper] and [pencil]?",
            a: "I write the numbers one under the other and [add] them: 150 + 180 = [330]. It is slower, and I can make a [mistake].", // model answer
            img: "add",
          },
          {
            type: "open",
            q: "Change the number in cell B2 to [80] and C2 to [50]. How does the total in cell D2 change?",
            a: "D2 changes [by itself] to [130] (80 + 50), right away.", // model answer
            img: "formula-bar",
          },
        ],
      },
      {
        k: "choose",
        t: "Which formula?",
        en: "Hands on! 1.1–1.4",
        ic: "🔘",
        from: "Book pp. 211–212 · Hands on! 1.1–1.4",
        keep: true,
        items: [
          // unverified: the book shows the choices but no key
          {
            type: "mc",
            q: "Which formula will calculate the total number of books for [Floor 1]?",
            opts: ["=B2+C2", "=A2+B2", "=B3-C3"],
            img: "../lesson-3/books",
          },
          {
            type: "mc",
            q: "Which formula will calculate the total number of books for [Floor 2]?",
            opts: ["=B3+C3", "=B2-C2", "=A2+C2"],
            img: "../lesson-3/books",
          },
          {
            type: "mc",
            q: "Which formula will calculate the total number of [fiction] books?",
            opts: ["=B2+B3", "=A2-A3", "=C2+C3"],
            img: "../lesson-3/books",
          },
          {
            type: "mc",
            q: "Which formula will calculate the total number of [science] books?",
            opts: ["=C2+C3", "=A2+A3", "=B2-B3"],
            img: "../lesson-3/books",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Hands on! 2.1–2.4",
        ic: "✅",
        from: "Book p. 212 · Hands on! 2.1–2.4",
        keep: true,
        items: [
          // unverified: no key in the book
          {
            type: "tf",
            q: 'The "=" sign must always be used at the beginning of a formula in Excel.',
            a: true,
            img: "add",
          },
          {
            type: "tf",
            q: "The asterisk (*) is used for division in Excel.",
            a: false,
            img: "operators",
            x: "The asterisk [*] multiplies. The slash [/] divides.",
          },
          {
            type: "tf",
            q: 'The "-" sign is used to subtract numbers in Excel.',
            a: true,
            img: "operators",
          },
          {
            type: "tf",
            q: "You cannot multiply numbers in Excel.",
            a: false,
            img: "cost",
            x: "You can: use the asterisk [*], like =D2*2.",
          },
        ],
      },
      {
        k: "problem",
        t: "Notebooks to order",
        en: "Hands on! 3 a–e",
        ic: "📒",
        from: "Book p. 212 · Hands on! 3",
        keep: true,
        items: [
          {
            type: "sim",
            q: "a. In cell [B5], calculate the total number of [students].",
            img: "notebooks",
            start: NB(),
            steps: [
              { act: "click", t: "xl:c:B5", say: "Click cell [B5]." },
              {
                act: "type",
                t: "xl:in",
                text: "=B2+B3+B4",
                say: "Type [=B2+B3+B4].",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [55] students.",
              },
            ],
          },
          {
            type: "sim",
            q: "b. In cell [D2], calculate the notebooks for [Grade 1]: each student gets [2] notebooks.",
            img: "notebooks",
            start: NB({ B5: "=B2+B3+B4" }),
            steps: [
              { act: "click", t: "xl:c:D2", say: "Click cell [D2]." },
              {
                act: "type",
                t: "xl:in",
                text: "=B2*C2",
                say: "Type [=B2*C2]: 20 students times 2 notebooks (C2).",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [40].",
              },
            ],
          },
          {
            type: "sim",
            q: "c. In cell [D3], calculate the notebooks for [Grade 2]: each student gets [3] notebooks.",
            img: "notebooks",
            start: NB({ B5: "=B2+B3+B4", D2: "=B2*C2" }),
            steps: [
              { act: "click", t: "xl:c:D3", say: "Click cell [D3]." },
              {
                act: "type",
                t: "xl:in",
                text: "=B3*C3",
                say: "Type [=B3*C3].",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [51].",
              },
            ],
          },
          {
            type: "sim",
            q: "d. In cell [D4], calculate the notebooks for [Grade 3]: each student gets [4] notebooks.",
            img: "notebooks",
            start: NB({ B5: "=B2+B3+B4", D2: "=B2*C2", D3: "=B3*C3" }),
            steps: [
              { act: "click", t: "xl:c:D4", say: "Click cell [D4]." },
              {
                act: "type",
                t: "xl:in",
                text: "=B4*C4",
                say: "Type [=B4*C4].",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [72].",
              },
            ],
          },
          {
            type: "sim",
            q: "e. In cell [D5], calculate the [total] number of notebooks the school needs to order.",
            img: "notebooks",
            start: NB({
              B5: "=B2+B3+B4",
              D2: "=B2*C2",
              D3: "=B3*C3",
              D4: "=B4*C4",
            }),
            steps: [
              { act: "click", t: "xl:c:D5", say: "Click cell [D5]." },
              {
                act: "type",
                t: "xl:in",
                text: "=D2+D3+D4",
                say: "Type [=D2+D3+D4].",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [163] notebooks.",
              },
            ],
          },
          {
            type: "mc",
            q: "How many notebooks does the school need to [order]?",
            opts: ["163", "55", "9"],
            img: "notebooks",
            x: "40 + 51 + 72 = [163].",
          },
        ],
      },
      {
        k: "project",
        t: "Project: a study planner",
        en: "Project and Reflect 1–6",
        ic: "🗓️",
        from: "Book pp. 213–215 · Project and Reflect 1–6",
        keep: true,
        items: [
          {
            type: "sim",
            q: "Make your study planner: type the [minutes] for Monday and the [Total], then save it.",
            img: "planner",
            start: { app: "excel", xl: { sheet: "planner", act: "B7" } },
            steps: [
              {
                act: "click",
                t: "xl:c:B2",
                say: "Click [B2]: Math on Monday.",
              },
              {
                act: "type",
                t: "xl:in",
                text: "30",
                say: "Type [30] minutes.",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              {
                act: "type",
                t: "xl:in",
                text: "20",
                say: "English: type [20].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              {
                act: "type",
                t: "xl:in",
                text: "15",
                say: "Science: type [15].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              {
                act: "type",
                t: "xl:in",
                text: "15",
                say: "Social Studies: type [15].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              {
                act: "type",
                t: "xl:in",
                text: "=B2+C2+D2+E2",
                say: "Total: type [=B2+C2+D2+E2].",
              },
              {
                act: "key",
                t: "key:CtrlEnter",
                key: "CtrlEnter",
                say: "Press [Ctrl] + [Enter]: [80] minutes.",
              },
              { act: "click", t: "xl:save", say: "Click [Save]." },
              {
                act: "type",
                t: "fd:name",
                text: "Study planner",
                say: "Type a name: [Study planner].",
              },
              { act: "click", t: "fd:ok", say: "Click [Save]." },
            ],
          },
          {
            type: "open",
            q: "Reflect 1. Which part of the project did you find most [challenging], and how did you overcome it?",
            a: "Typing the [formula] for the total was hard. I checked the cell names in the [Name Box] and tried again.", // model answer
            img: "planner",
          },
          {
            type: "open",
            q: "Reflect 2. What challenges did you face when entering the study [minutes] for each subject, and how did you solve them?",
            a: "I typed a number in the [wrong] cell. I clicked the cell again and typed the right number.", // model answer
            img: "planner",
          },
          {
            type: "open",
            q: "Reflect 3. Why is it important to use [formulas] in Excel for calculating total study minutes?",
            a: "The formula adds [quickly] and [correctly], and the total [changes by itself] when I change a number.", // model answer
            img: "add",
          },
          {
            type: "open",
            q: "Reflect 4. How did you choose the [colors] for your study planner, and why is using different colors helpful?",
            a: "One color for the [days], one for the [subjects]. Colors make the table [clear] and easy to read.", // model answer
            img: "planner",
          },
          {
            type: "open",
            q: "Reflect 5. How would a study planner help you [organize] your study time for the week?",
            a: "I see what to study [each day] and for how long, so I don't forget a subject.", // model answer
            img: "planner",
          },
          {
            type: "open",
            q: "Reflect 6. If you change your study schedule in the middle of the week, how easy is it to update your [Excel] planner compared to a [handwritten] one?",
            a: "Very easy: I type the new number and the [total] changes by itself. On paper I must [erase] and add again.", // model answer
            img: "planner",
          },
        ],
      },
      {
        k: "terms",
        t: "Key Terms",
        en: "Wrap up · Key Terms",
        ic: "🔑",
        from: "Book p. 217 · Key Terms",
        items: [
          // unverified: the book lists the terms without meanings; the meanings are ours
          {
            type: "mc",
            q: "A program like a big sheet of paper with many small boxes.",
            opts: ["spreadsheet", "formula", "row"],
            img: "../lesson-1/excel",
          },
          {
            type: "mc",
            q: "Rows and columns of small boxes.",
            opts: ["grid", "calculation", "formula bar"],
            img: "../lesson-2/cell",
          },
          {
            type: "mc",
            q: "One small box, where a row and a column meet.",
            opts: ["cell", "grid", "column"],
            img: "../lesson-2/cell",
          },
          {
            type: "mc",
            q: "Cells side by side, with a number on the left.",
            opts: ["row", "column", "cell"],
            img: "../lesson-2/row",
          },
          {
            type: "mc",
            q: "Cells one under the other, with a letter at the top.",
            opts: ["column", "row", "active cell"],
            img: "../lesson-2/column",
          },
          {
            type: "mc",
            q: "The cell you clicked: its border is thicker.",
            opts: ["active cell", "formula", "grid"],
            img: "../lesson-2/active",
          },
          {
            type: "mc",
            q: "Doing math: adding, subtracting, multiplying, dividing.",
            opts: ["calculation", "cell", "row"],
            img: "operators",
          },
          {
            type: "mc",
            q: "A calculation in a cell that starts with =.",
            opts: ["formula", "spreadsheet", "column"],
            img: "add",
          },
          {
            type: "mc",
            q: "The long box at the top that shows the formula of the cell.",
            opts: ["formula bar", "grid", "active cell"],
            img: "formula-bar",
          },
        ],
      },
    ],
  };
})();
