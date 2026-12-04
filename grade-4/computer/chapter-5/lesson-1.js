// Computer · Grade 4 · Unit 5 · Lesson 1 « What is a spreadsheet? » (book pages 186–193, with the unit opener pp. 186–187).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-excel.js): Excel.
// Same format as chapter-4/lesson-1.js. Source: the e-book scroll screenshots (unit 5/001–293.png) and the figures of pages
// 186–190. The lesson has no blue « To … » box: the how-to's open Excel and read the book's spreadsheet (Figure 5.1.3).
// Hands on 1.1–1.5 show their choices but no key (// unverified). Hands on 2.1–2.3 are dropdowns: the choices of 2.2 were open
// in a screenshot (numbers, data, spreadsheet, mistakes); 2.1 and 2.3 are taken to have the same list (// unverified).
// Hands on 4.1–4.7 are Yes / No dropdowns (closed): the answers are ours (// unverified).
(function () {
  const JOBS = ["Teacher", "Engineer", "Scientist", "Journalist"];
  const JOBPICS = ["teacher", "engineer", "scientist", "journalist"];
  window.LESSON = {
    n: 1,
    grade: 4,
    title: "What is a spreadsheet?",
    unit: "Unit 5 · Lesson 1",
    book: "Book pages 186–193",
    cover: "cover",
    question: {
      q: "What are [spreadsheets] and how can they help us [organize] information?",
      a: "A spreadsheet is like a big sheet of paper with many small [boxes]. It keeps [data] in order, and the computer does the [math] quickly and correctly.", // unverified: the book asks, it has no answer
      img: "people",
    },
    words: [
      {
        w: "Spreadsheet",
        m: "a computer program like a big sheet of paper with many small boxes",
      },
      { w: "Microsoft Excel", m: "a spreadsheet program" },
      { w: "Data", m: "the numbers and text you type in a spreadsheet" },
      { w: "Calculation", m: "doing math: adding, taking away …" },
      { w: "Mistake", m: "something wrong, like a wrong answer in math" },
    ],

    ideas: [
      {
        t: "Working with numbers",
        lines: [
          "[Organizing] information helps you keep track of your schoolwork or your hobbies.",
          "In this unit you use [spreadsheets]: [rows], [columns] and [cells]. You do simple [math] with [formulas].",
        ],
        img: "cover",
      },
      {
        t: "Math on paper",
        lines: [
          "In the past, people did [calculations] on [paper].",
          "They often made [mistakes].",
        ],
        img: "paper",
      },
      {
        t: "Calculators and spreadsheets",
        lines: [
          "[Calculators] came and there were fewer mistakes.",
          "But a lot of information was still hard and slow. Today [spreadsheets] help us.",
        ],
        img: "paper",
      },
      {
        t: "Microsoft Excel",
        lines: [
          "[Microsoft Excel] is a [spreadsheet] program.",
          "Start it and you see a big page of small [boxes].",
        ],
        img: "excel",
        howto: "open",
      },
      {
        t: "History: VisiCalc",
        lines: [
          "The first spreadsheet program was [VisiCalc].",
          "[Dan Bricklin] and [Bob Frankston] made it in [1979]. It made the computer a serious [business] tool.",
        ],
        img: "excel",
      },
      {
        t: "What is a spreadsheet?",
        lines: [
          "A [spreadsheet] is like a large sheet of paper with lots of small [boxes].",
          "You type the information. The computer does the rest, [quickly] and [correctly].",
        ],
        img: "people",
        howto: "read",
      },
      {
        t: "Data",
        lines: [
          "You can type [numbers] and [text] in a spreadsheet.",
          "All this information is called [data].",
        ],
        img: "people",
        howto: "read",
      },
      {
        t: "Read the spreadsheet",
        lines: [
          "This sheet shows some people: their [name], [age], [city], [job] and working [hours].",
          "Alex is [28], lives in [New York], is an [engineer] and worked [160] hours last month.",
        ],
        img: "people",
        howto: "read",
      },
      {
        t: "Graphs and charts",
        lines: [
          "Spreadsheets help you [understand] information.",
          "They can make [graphs] and [charts]. Then sharing data is easier.",
        ],
        img: "scientist",
      },
      {
        t: "Teacher",
        lines: [
          "[Teachers] use spreadsheets to keep track of students' [grades] and [attendance].",
        ],
        img: "teacher",
      },
      {
        t: "Engineer",
        lines: [
          "[Engineers] use spreadsheets to track [project data], do [calculations], and manage people and [materials].",
        ],
        img: "engineer",
      },
      {
        t: "Scientist",
        lines: [
          "[Scientists] keep track of the [materials] they use in [experiments].",
          "They write down what happens during the experiment.",
        ],
        img: "scientist",
      },
      {
        t: "Journalist",
        lines: [
          "[Journalists] organize [facts], [interviews] and [deadlines].",
          "Then they write their stories [on time].",
        ],
        img: "journalist",
      },
    ],

    howto: [
      {
        k: "open",
        t: "Open Excel and start a new spreadsheet",
        code: "Start › Excel",
        ic: "📊",
        img: "excel",
        start: {},
        steps: [
          { act: "click", t: "task:start", say: "Click [Start]." },
          { act: "click", t: "start:excel", say: "Click [Excel]." },
          {
            act: "click",
            t: "xl:blank",
            say: "Click [Blank workbook]. A new spreadsheet opens.",
          },
        ],
      },
      {
        k: "read",
        t: "Read the book's spreadsheet",
        code: "Figure 5.1.3",
        ic: "🔎",
        img: "people",
        start: { app: "excel", xl: { sheet: "people" } },
        steps: [
          {
            act: "click",
            t: "xl:c:C3",
            say: "How old is Alex? Click the cell under [Age], in Alex's row.",
          },
          {
            act: "look",
            t: "xl:c:C3",
            say: "Alex is [28] years old.",
          },
          {
            act: "click",
            t: "xl:c:E3",
            say: "What is Alex's job? Click the cell under [Profession].",
          },
          {
            act: "look",
            t: "xl:c:E3",
            say: "Alex is an [engineer].",
          },
        ],
      },
    ],

    games: [
      {
        k: "who",
        t: "Who uses it?",
        en: "Spreadsheets at work",
        ic: "👩‍🏫",
        items: [
          {
            type: "mc",
            q: "Who keeps track of students' [grades]?",
            opts: JOBS,
            pics: JOBPICS,
            two: true,
          },
          {
            type: "mc",
            q: "Who tracks [project data] and [materials]?",
            opts: ["Engineer", "Teacher", "Scientist", "Journalist"],
            pics: ["engineer", "teacher", "scientist", "journalist"],
            two: true,
          },
          {
            type: "mc",
            q: "Who writes down what happens in an [experiment]?",
            opts: ["Scientist", "Teacher", "Engineer", "Journalist"],
            pics: ["scientist", "teacher", "engineer", "journalist"],
            two: true,
          },
          {
            type: "mc",
            q: "Who organizes [interviews] and [deadlines]?",
            opts: ["Journalist", "Teacher", "Engineer", "Scientist"],
            pics: ["journalist", "teacher", "engineer", "scientist"],
            two: true,
          },
        ],
      },
      {
        k: "word",
        t: "Which word?",
        en: "Spreadsheet, data, calculation",
        ic: "🔤",
        items: [
          {
            type: "mc",
            q: "A computer program like a big sheet of paper with many small [boxes].",
            opts: ["Spreadsheet", "Calculator", "Data"],
            img: "excel",
          },
          {
            type: "mc",
            q: "The [numbers] and [text] you type in a spreadsheet.",
            opts: ["Data", "Mistake", "Calculator"],
            img: "people",
          },
          {
            type: "mc",
            q: "A [spreadsheet program].",
            opts: ["Microsoft Excel", "Microsoft Word", "PowerPoint"],
            img: "excel",
          },
          {
            type: "mc",
            q: "The [first] spreadsheet program, from 1979.",
            opts: ["VisiCalc", "Excel", "Paint"],
            emoji: "🕰️",
          },
          {
            type: "mc",
            q: "In the past, people did calculations on paper. They often made …",
            opts: ["mistakes", "spreadsheets", "charts"],
            img: "paper",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "What is a spreadsheet?",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "A spreadsheet has lots of small [boxes].",
            a: true,
            img: "excel",
          },
          {
            type: "tf",
            q: "In a spreadsheet you can type [numbers] only.",
            a: false,
            img: "people",
            x: "You can type [numbers] and [text].",
          },
          {
            type: "tf",
            q: "The computer does the math [quickly] and [correctly].",
            a: true,
            img: "people",
          },
          {
            type: "tf",
            q: "Spreadsheets can make [graphs] and [charts].",
            a: true,
            img: "scientist",
          },
          {
            type: "tf",
            q: "With a lot of information, calculators are [easy] and fast.",
            a: false,
            img: "paper",
            x: "With a lot of information it was [hard] and slow.",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Open Excel",
        ic: "🔢",
        items: [{ type: "order", howto: "open" }],
      },
      {
        k: "do",
        t: "Do it in Mini Excel",
        en: "Open Excel, read the sheet",
        ic: "📊",
        items: [
          {
            type: "sim",
            q: "Open [Excel] with the [Search] box and start a new spreadsheet.",
            start: {},
            steps: [
              { act: "click", t: "task:search", say: "Click [Search]." },
              {
                act: "type",
                t: "s:q",
                text: "excel",
                say: "Type [excel].",
              },
              { act: "click", t: "s:best", say: "Click [Excel]." },
              {
                act: "click",
                t: "xl:blank",
                say: "Click [Blank workbook].",
              },
            ],
          },
          {
            type: "sim",
            q: "Which city does [Kim] live in? Click it.",
            start: { app: "excel", xl: { sheet: "people" } },
            steps: [
              {
                act: "click",
                t: "xl:c:D5",
                say: "Find Kim's row. Click the cell under [City]: [Chicago].",
              },
            ],
          },
          {
            type: "sim",
            q: "How many hours did [Tom] work? Click it.",
            start: { app: "excel", xl: { sheet: "people" } },
            steps: [
              {
                act: "click",
                t: "xl:c:F7",
                say: "Find Tom's row. Click the cell under [Working hours]: [100].",
              },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "choose",
        t: "Choose the best answer",
        en: "Hands on! 1.1–1.5",
        ic: "🔘",
        from: "Book pp. 191–192 · Hands on! 1.1–1.5",
        keep: true,
        items: [
          // unverified: the book shows the choices but no key
          {
            type: "mc",
            q: "What is a [spreadsheet]?",
            opts: [
              "A computer program that is like a large sheet of paper with many small boxes.",
              "Something that happens when a wrong calculation is made.",
              "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
              "Information we type into a computer.",
              "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
            ],
            img: "excel",
          },
          {
            type: "mc",
            q: "What is [data]?",
            opts: [
              "Information we type into a computer.",
              "Something that happens when a wrong calculation is made.",
              "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
              "A computer program that is like a large sheet of paper with many small boxes.",
              "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
            ],
            img: "people",
          },
          {
            type: "mc",
            q: "What is a [mistake]?",
            opts: [
              "Something that happens when a wrong calculation is made.",
              "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
              "A computer program that is like a large sheet of paper with many small boxes.",
              "Information we type into a computer.",
              "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
            ],
            img: "paper",
          },
          {
            type: "mc",
            q: "What is an [engineer]?",
            opts: [
              "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
              "Something that happens when a wrong calculation is made.",
              "A computer program that is like a large sheet of paper with many small boxes.",
              "Information we type into a computer.",
              "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
            ],
            img: "engineer",
          },
          {
            type: "mc",
            q: "What is a [journalist]?",
            opts: [
              "A career where people use spreadsheets to organize facts, interviews, and deadlines to write stories on time.",
              "Something that happens when a wrong calculation is made.",
              "A career where people use spreadsheets to organize data, solve problems, and plan projects.",
              "A computer program that is like a large sheet of paper with many small boxes.",
              "Information we type into a computer.",
            ],
            img: "journalist",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 2.1–2.3",
        ic: "✏️",
        from: "Book p. 192 · Hands on! 2.1–2.3",
        keep: true,
        items: [
          // the choices of 2.2 were open in the book (numbers, data, spreadsheet, mistakes); 2.1 and 2.3: the same list (unverified)
          {
            type: "mc",
            q: "Before computers, people did calculations on paper and often made many ___ when doing math.",
            opts: ["mistakes", "numbers", "data", "spreadsheet"],
            img: "paper",
          },
          {
            type: "mc",
            q: "A ___ is a computer program that is used to organize and analyze information.",
            opts: ["spreadsheet", "numbers", "data", "mistakes"],
            img: "excel",
          },
          {
            type: "mc",
            q: "On a spreadsheet, you can enter ___ and text.",
            opts: ["numbers", "data", "spreadsheet", "mistakes"],
            img: "people",
          },
          {
            type: "mc",
            q: "All this information is called ___.",
            opts: ["data", "numbers", "spreadsheet", "mistakes"],
            img: "people",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Hands on! 3.1–3.4",
        ic: "✅",
        from: "Book pp. 192–193 · Hands on! 3.1–3.4",
        keep: true,
        items: [
          // unverified: no key in the book
          {
            type: "tf",
            q: "Only scientists and engineers use spreadsheets in their jobs.",
            a: false,
            img: "teacher",
            x: "[Teachers], [doctors], [business owners] and others use them too.",
          },
          {
            type: "tf",
            q: "Microsoft Excel is a spreadsheet program.",
            a: true,
            img: "excel",
          },
          {
            type: "tf",
            q: "Spreadsheets help us analyze information and produce graphs and charts.",
            a: true,
            img: "scientist",
          },
          {
            type: "tf",
            q: "A spreadsheet can be used to organize numbers but not words.",
            a: false,
            img: "people",
            x: "You can type [numbers] and [text].",
          },
        ],
      },
      {
        k: "jobs",
        t: "Are spreadsheets important for this job?",
        en: "Hands on! 4.1–4.8",
        ic: "💼",
        from: "Book p. 193 · Hands on! 4.1–4.8",
        keep: true,
        items: [
          // unverified: Yes / No dropdowns, the book has no key
          {
            type: "mc",
            q: "[Teacher]: are spreadsheets important for this job?",
            opts: ["Yes", "No"],
            img: "teacher",
          },
          {
            type: "mc",
            q: "[Singer]: are spreadsheets important for this job?",
            opts: ["No", "Yes"],
            emoji: "🎤",
          },
          {
            type: "mc",
            q: "[Businessperson]: are spreadsheets important for this job?",
            opts: ["Yes", "No"],
            emoji: "💼",
          },
          {
            type: "mc",
            q: "[Actor]: are spreadsheets important for this job?",
            opts: ["No", "Yes"],
            emoji: "🎭",
          },
          {
            type: "mc",
            q: "[Engineer]: are spreadsheets important for this job?",
            opts: ["Yes", "No"],
            img: "engineer",
          },
          {
            type: "mc",
            q: "[Painter]: are spreadsheets important for this job?",
            opts: ["No", "Yes"],
            emoji: "🎨",
          },
          {
            type: "mc",
            q: "[Scientist]: are spreadsheets important for this job?",
            opts: ["Yes", "No"],
            img: "scientist",
          },
          {
            type: "open",
            q: "Choose a [profession] and think of ways [spreadsheets] are used in that job.",
            a: "A [doctor]: a list of patients, their [appointments], their weight and height, and the [medicines] they take.", // model answer
            img: "teacher",
          },
        ],
      },
    ],
  };
})();
