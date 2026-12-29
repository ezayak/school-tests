// Computer · Grade 4 · Unit 6 · Lesson 1 « How to design a program » (book pages 218–233, with the unit opener and
// « Do you remember? » pp. 218–221).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-scratch.js): Mini Scratch.
// Source: the e-book page screenshots chapter-6/0041_page-41.png and 0042_page-42.png (pictures cut from them).
// The lesson has no blue « To … » box: the how-to's are the Algorithm of the Cat (p. 220), a backdrop (Figure 6.2) and the book's
// example program (Figures 6.1.4–6.1.6).
// Hands on 1.1 (p. 231) did not load in the screenshot: left out, in TODO.md. Hands on 1.2–1.10 are closed dropdowns: the choices are
// the four roles of p. 230. No key for Hands on 1–4 (// unverified).
// Left out: « Pick your role », nothing to answer (it is an idea card).
(function () {
  const ROLES = {
    Facilitator: "facilitator",
    Designer: "designer",
    Programmer: "prog-role",
    Tester: "tester",
  };
  // a question with the four roles as answers, each with its picture; the right one first
  const role = (q, a) => {
    const opts = [a, ...Object.keys(ROLES).filter((r) => r !== a)];
    return { type: "mc", q, opts, pics: opts.map((r) => ROLES[r]), two: true };
  };
  const STEPS = [
    { say: "Understand the problem.", img: "step1" },
    { say: "Create the algorithm.", img: "step2" },
    { say: "Draw the flowchart.", img: "step3" },
    { say: "Write the program.", img: "step4" },
  ];
  // the book's program (Figure 6.1.5): the Cat asks about its color
  const COLOR = [
    ["flag"],
    ["ask", "What color am I?"],
    ["if", ["eq", ["answer"], "orange"], [["sayfor", "Meow!", 2]]],
  ];
  const cat = (script, more) => ({
    app: "scratch",
    sc: {
      ...more,
      sprites: [{ lib: "Cat", ...(script ? { scripts: [script] } : {}) }],
    },
  });
  window.LESSON = {
    n: 1,
    grade: 4,
    title: "How to design a program",
    unit: "Unit 6 · Lesson 1",
    book: "Book pages 218–233",
    cover: "cover",
    question: {
      q: "What does a [programmer] do? How do you create a [program]?",
      a: "A programmer [writes programs]. First understand the problem. Then make an [algorithm], draw a [flowchart], and write the [program].",
      img: "steps",
    },
    words: [
      { w: "Program", m: "a list of instructions for the computer" },
      { w: "Programmer", m: "a person who writes programs" },
      {
        w: "Programming language",
        m: "the words and rules we use to tell the computer what to do",
      },
      { w: "Algorithm", m: "a step-by-step list of instructions" },
      { w: "Flowchart", m: "a drawing that shows the steps in order" },
      { w: "Decision", m: "a yes or no question in a flowchart" },
      { w: "Role", m: "your job in the team" },
    ],

    ideas: [
      {
        t: "Coding with Scratch",
        lines: [
          "[Coding] brings your ideas to life.",
          "In this unit you make projects in [Scratch].",
        ],
        img: "cover",
      },
      {
        t: "Do you remember? Algorithm",
        lines: [
          "An [algorithm] is a list of steps.",
          "Follow the steps in the right [order].",
        ],
        img: "catalgo",
        howto: "catalgo",
      },
      {
        t: "Do you remember? Scratch",
        lines: [
          "[Scratch] is a programming language for beginners.",
          "Drag [blocks] into the Script Area. Connect them like a [puzzle].",
        ],
        img: "scratch",
        howto: "catalgo",
      },
      {
        t: "Do you remember? Backdrops",
        lines: [
          "A [backdrop] is the picture behind the sprites, on the [stage].",
          "You can upload it, paint it, or choose it from the library.",
        ],
        img: "backdrops",
        howto: "backdrop",
      },
      {
        t: "Do you remember? Blocks",
        lines: [
          "Every group of [blocks] has its own [color].",
          "[Motion] moves. [Sound] plays. [Events] start a script. [Control] repeats and waits.",
        ],
        img: "blocks",
      },
      {
        t: "A computer program",
        lines: [
          "A [program] is a list of [instructions].",
          "It is stored on the computer's [hard drive]. It helps the computer do a task.",
        ],
        img: "code",
        howto: "run",
      },
      {
        t: "The programmer",
        lines: [
          "A [programmer] writes programs.",
          "The programmer uses a [programming language].",
        ],
        img: "programmer",
      },
      {
        t: "0s and 1s",
        lines: [
          "Computers use only [0s] and [1s].",
          "Special tools turn the program into 0s and 1s.",
        ],
        vis: { kind: "lines", rows: ["0 1 1 0 1 0 0 1", "1 0 0 1 1 1 0 0"] },
      },
      {
        t: "Programming language",
        lines: [
          "A [programming language] has few words and strict [rules].",
          "There are many of them. In this book we use [Scratch].",
        ],
        img: "language",
      },
      {
        t: "Smart Tip: many names",
        lines: [
          "[Developers], [programmers], [coders] and [software engineers] all make programs.",
          "Each one does a different part of the work.",
        ],
        img: "programmer",
      },
      {
        t: "Following instructions",
        lines: [
          "The program [gives] the instructions. The computer [reads] them. The computer [follows] them.",
          "A computer can't guess. The instructions must be [exact].",
        ],
        img: "gears",
        howto: "run",
      },
      {
        t: "Steps to create a program",
        lines: [
          "1. [Understand] the problem. 2. Create the [algorithm].",
          "3. Draw the [flowchart]. 4. Write the [program].",
        ],
        img: "steps",
      },
      {
        t: "A recipe is an algorithm",
        lines: [
          "We use [algorithms] every day.",
          "A [recipe] tells you what you need and the steps to follow.",
        ],
        img: "fruit",
      },
      {
        t: "Algorithm for a fruit salad",
        lines: [
          "It has [10 steps], from [Start] to [End].",
          "Step 7 is a question: does it [taste good]?",
        ],
        img: "salad",
      },
      {
        t: "Wrong instructions",
        lines: [
          "Computers only do what [people] tell them.",
          "Wrong instructions give a [wrong] result.",
        ],
        vis: { kind: "emoji", e: "📝❌ → 🖥️❌" },
      },
      {
        t: "Flowcharts",
        lines: [
          "A [flowchart] is a drawing of the steps, in the correct order.",
          "Every [shape] has its own meaning.",
        ],
        img: "shapes",
      },
      {
        t: "Oval: start and end",
        lines: ["It marks the [beginning] and the [end]."],
        img: "oval",
      },
      {
        t: "Rectangle: do something",
        lines: ["It is for [calculations] and [commands]."],
        img: "rect",
      },
      {
        t: "Parallelogram: data",
        lines: [
          "It is to [get] data and to [share] data.",
          "This is called [input] and [output].",
        ],
        img: "para",
      },
      {
        t: "Diamond: a decision",
        lines: ["It asks a question. The answer is [yes] or [no]."],
        img: "diamond",
      },
      {
        t: "Arrow: what is next",
        lines: [
          "It [connects] the shapes. It shows the [direction].",
          "You don't need all the shapes in every flowchart.",
        ],
        img: "arrow",
      },
      {
        t: "The fruit salad flowchart",
        lines: [
          "Each step goes in its own [shape].",
          "The [arrows] show the order.",
        ],
        img: "flowsalad",
      },
      {
        t: "True or False",
        lines: [
          "The diamond asks: [Is it good?]",
          "[True] means yes. [False] means no: add what is missing and ask again.",
        ],
        img: "decision",
      },
      {
        t: "1. Understand the problem",
        lines: [
          "The Cat asks: “What [color] am I?”",
          "If the answer is right, the Cat says something.",
        ],
        img: "problem",
        howto: "run",
      },
      {
        t: "2. Create the algorithm",
        lines: [
          "[Ask] about the cat's color. [Check] the answer.",
          "If the answer is [orange], the cat says [Meow!]",
        ],
        img: "step2",
      },
      {
        t: "3. Draw the flowchart",
        lines: [
          "The diamond asks: is the answer [orange]?",
          "[True]: the Cat says Meow! [False]: go to the end.",
        ],
        img: "flowcat",
      },
      {
        t: "4. Write the program",
        lines: [
          "Turn the flowchart into [blocks].",
          "Click the [green flag] and the program works!",
        ],
        img: "code",
        howto: "write",
      },
      {
        t: "The result",
        lines: ["You type [orange]. The Cat says [Meow!]"],
        img: "meow",
        howto: "run",
      },
      {
        t: "History: Ada Lovelace",
        lines: [
          "[Ada Lovelace] was the first [programmer] in history.",
          "In [1843] she wrote programs for Charles Babbage's machine. The machine was never finished.",
        ],
        vis: { kind: "emoji", e: "👩‍🏫 📜 ⚙️" },
      },
      {
        t: "Facilitator",
        lines: [
          "Keeps the team [focused]. Watches the [time].",
          "Helps everyone work together.",
        ],
        img: "facilitator",
      },
      {
        t: "Designer",
        lines: [
          "Makes the project [look] good.",
          "Designs the [sprites] and the [backdrops].",
        ],
        img: "designer",
      },
      {
        t: "Programmer",
        lines: [
          "Builds the project with [blocks].",
          "Makes the sprites [move] and [talk].",
        ],
        img: "prog-role",
      },
      {
        t: "Tester",
        lines: [
          "Runs the project and looks for [mistakes].",
          "Tells the team what to [fix].",
        ],
        img: "tester",
      },
      {
        t: "Work as a team",
        lines: [
          "Do you love drawing? Be the [designer]! Do you like puzzles? Be the [programmer]!",
          "In a new project, [switch roles]. Always [help] each other.",
        ],
        vis: { kind: "emoji", e: "🧑‍🤝‍🧑 🔄 💡" },
      },
    ],

    howto: [
      {
        k: "run",
        t: "Run the Cat's program",
        code: "Figures 6.1.5–6.1.6",
        ic: "🚩",
        img: "code",
        start: cat(COLOR, { cat: "events" }),
        steps: [
          {
            act: "click",
            t: "sc:flag",
            say: "Click the [green flag]. The program starts.",
          },
          {
            act: "type",
            t: "sc:ans",
            text: "orange",
            say: "The Cat asks: What color am I? Type [orange].",
          },
          { act: "key", t: "key:Enter", key: "Enter", say: "Press [Enter]." },
          {
            act: "look",
            t: "sc:stage",
            say: "The answer is right. The Cat says [Meow!]",
          },
        ],
      },
      {
        k: "write",
        t: "Finish the Cat's program",
        code: "Figure 6.1.5",
        ic: "🧩",
        img: "code",
        start: cat(
          [COLOR[0], COLOR[1], ["if", ["eq", ["answer"], "orange"], []]],
          { cat: "events" },
        ),
        steps: [
          {
            act: "look",
            t: "sc:b:if1",
            say: "This block checks the answer: is it [orange]?",
          },
          { act: "click", t: "sc:cat:looks", say: "Click [Looks]." },
          {
            act: "drag",
            t: "sc:p:sayfor",
            to: "sc:in:if1",
            say: "Drag [say Hello! for 2 seconds] inside the [if] block.",
          },
          {
            act: "type",
            t: "sc:i:sayfor1:0",
            text: "Meow!",
            say: "Click [Hello!] and type [Meow!]",
          },
          { act: "click", t: "sc:flag", say: "Click the [green flag]." },
          {
            act: "type",
            t: "sc:ans",
            text: "orange",
            say: "Type the answer: [orange].",
          },
          { act: "key", t: "key:Enter", key: "Enter", say: "Press [Enter]." },
          {
            act: "look",
            t: "sc:stage",
            say: "Your program works. The Cat says [Meow!]",
          },
        ],
      },
      {
        k: "catalgo",
        t: "Algorithm of the Cat",
        code: "Do you remember? p. 220",
        ic: "🐱",
        img: "catalgo",
        start: {
          app: "scratch",
          sc: { cat: "events", sprites: [{ lib: "Cat", x: -170 }] },
        },
        steps: [
          {
            act: "drag",
            t: "sc:p:flag",
            to: "sc:area",
            say: "Drag [when flag clicked] into the Script Area.",
          },
          { act: "click", t: "sc:cat:control", say: "Click [Control]." },
          {
            act: "drag",
            t: "sc:p:repeat",
            to: "sc:b:flag1",
            say: "Drag [repeat] under it.",
          },
          {
            act: "type",
            t: "sc:i:repeat1:0",
            text: "3",
            say: "Three times: click [10] and type [3].",
          },
          { act: "click", t: "sc:cat:motion", say: "Click [Motion]." },
          {
            act: "drag",
            t: "sc:p:move",
            to: "sc:in:repeat1",
            say: "Drag [move 10 steps] inside [repeat].",
          },
          {
            act: "type",
            t: "sc:i:move1:0",
            text: "100",
            say: "Click [10] and type [100].",
          },
          { act: "click", t: "sc:cat:sound", say: "Click [Sound]." },
          {
            act: "drag",
            t: "sc:p:playuntil",
            to: "sc:b:move1",
            say: "Drag [play sound Meow until done] under [move].",
          },
          { act: "click", t: "sc:flag", say: "Click the [green flag]." },
          {
            act: "look",
            t: "sc:stage",
            wait: 2500,
            say: "The Cat moves and says meow, [three] times.",
          },
        ],
      },
      {
        k: "backdrop",
        t: "Choose a backdrop",
        code: "Figure 6.2",
        ic: "🖼️",
        img: "backdrops",
        start: cat(),
        steps: [
          {
            act: "click",
            t: "sc:addback",
            say: "Click [Choose a Backdrop].",
          },
          { act: "click", t: "sc:lcat:Outdoors", say: "Click [Outdoors]." },
          { act: "click", t: "sc:l:Blue Sky", say: "Click [Blue Sky]." },
          {
            act: "look",
            t: "sc:stage",
            say: "The [stage] has a new backdrop.",
          },
        ],
      },
    ],

    games: [
      {
        k: "words",
        t: "Which word?",
        en: "Program, algorithm, flowchart",
        ic: "🔤",
        items: [
          {
            type: "mc",
            q: "A list of [instructions] for the computer.",
            opts: ["Program", "Programmer", "Backdrop"],
            img: "code",
          },
          {
            type: "mc",
            q: "A [person] who writes programs.",
            opts: ["Programmer", "Program", "Flowchart"],
            img: "programmer",
          },
          {
            type: "mc",
            q: "A step-by-step [list], like a recipe.",
            opts: ["Algorithm", "Sprite", "Tester"],
            img: "salad",
          },
          {
            type: "mc",
            q: "A [drawing] that shows the steps.",
            opts: ["Flowchart", "Backdrop", "Programmer"],
            img: "step3",
          },
          {
            type: "mc",
            q: "The [programming language] of this book.",
            opts: ["Scratch", "English", "Excel"],
            img: "language",
          },
          {
            type: "mc",
            q: "Computers use only these [numbers].",
            opts: ["0 and 1", "1 and 2", "9 and 10"],
            emoji: "🖥️",
          },
        ],
      },
      {
        k: "shapes",
        t: "Flowchart shapes",
        en: "Match the shape and its job",
        ic: "🔷",
        items: [
          {
            type: "match",
            pairs: [
              { img: "oval", label: "Start or end" },
              { img: "rect", label: "Do something" },
              { img: "para", label: "Get or share data" },
              { img: "diamond", label: "Yes or no?" },
              { img: "arrow", label: "What is next" },
            ],
          },
          {
            type: "mc",
            q: "“[Is it good?]” Which shape?",
            opts: ["Diamond", "Rectangle", "Oval"],
            pics: ["diamond", "rect", "oval"],
          },
          {
            type: "mc",
            q: "“[Wash fruit.]” Which shape?",
            opts: ["Rectangle", "Diamond", "Oval"],
            pics: ["rect", "diamond", "oval"],
          },
          {
            type: "mc",
            q: "“[Start.]” Which shape?",
            opts: ["Oval", "Diamond", "Rectangle"],
            pics: ["oval", "diamond", "rect"],
          },
          {
            type: "mc",
            q: "“[Ask about the cat's color.]” Which shape?",
            opts: ["Parallelogram", "Oval", "Diamond"],
            pics: ["para", "oval", "diamond"],
          },
        ],
      },
      {
        k: "read",
        t: "Read the flowchart",
        en: "The Cat and the fruit salad",
        ic: "👀",
        items: [
          {
            type: "mc",
            q: "You say [orange]. What does the Cat do?",
            opts: ["It says Meow!", "It says nothing.", "It asks again."],
            img: "flowcat",
          },
          {
            type: "mc",
            q: "You say [blue]. What does the Cat do?",
            opts: ["It says nothing.", "It says Meow!", "It runs."],
            img: "flowcat",
          },
          {
            type: "mc",
            q: "The salad is [not good]. What do you do?",
            opts: [
              "Add what is missing.",
              "Cover the bowl.",
              "Wash the fruit.",
            ],
            img: "decision",
          },
          {
            type: "mc",
            q: "The salad is [good]. What do you do next?",
            opts: [
              "Cover the bowl. Put it in the refrigerator.",
              "Add what is missing.",
              "Squeeze the oranges.",
            ],
            img: "flowsalad",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "A program, a fruit salad, the Cat",
        ic: "🔢",
        items: [
          {
            type: "order",
            t: "Make the [fruit salad]",
            steps: [
              { say: "Wash fruit.", e: "🍓" },
              { say: "Squeeze the oranges.", e: "🍊" },
              { say: "Ask an adult to cut the fruit.", e: "🔪" },
              { say: "Place the fruit in a bowl.", e: "🥣" },
              { say: "Pour the orange juice on the fruit.", e: "🧃" },
            ],
          },
          {
            type: "order",
            t: "The computer and the [instructions]",
            steps: [
              { say: "The program gives the instructions.", e: "📜" },
              { say: "The computer reads the instructions.", e: "🖥️" },
              { say: "The computer follows the instructions.", e: "🏃" },
            ],
          },
          { type: "order", howto: "run" },
        ],
      },
      {
        k: "team",
        t: "Who does it?",
        en: "The four roles of the team",
        ic: "🧑‍🤝‍🧑",
        items: [
          role("Who looks for [mistakes] in the project?", "Tester"),
          role("Who designs the [sprites] and [backdrops]?", "Designer"),
          role("Who builds the project with [blocks]?", "Programmer"),
          role("Who watches the [time] and helps the team?", "Facilitator"),
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Programs and programmers",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "A computer can [guess] what you want.",
            a: false,
            img: "gears",
            x: "It needs [exact] instructions.",
          },
          {
            type: "tf",
            q: "A [recipe] is like an algorithm.",
            a: true,
            img: "salad",
          },
          {
            type: "tf",
            q: "In a flowchart, [True] means yes.",
            a: true,
            img: "decision",
          },
          {
            type: "tf",
            q: "You must use [all] the shapes in every flowchart.",
            a: false,
            img: "shapes",
            x: "Use only the shapes you [need].",
          },
          {
            type: "tf",
            q: "[Ada Lovelace] was the first programmer.",
            a: true,
            emoji: "👩‍🏫",
          },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Scratch",
        en: "Run the program, change it",
        ic: "🐱",
        items: [
          {
            type: "sim",
            q: "Run the program. Give a [wrong] answer: [blue].",
            start: cat(COLOR, { cat: "events" }),
            steps: [
              { act: "click", t: "sc:flag", say: "Click the [green flag]." },
              {
                act: "type",
                t: "sc:ans",
                text: "blue",
                say: "Type [blue].",
              },
              {
                act: "key",
                t: "key:Enter",
                key: "Enter",
                say: "Press [Enter].",
              },
              {
                act: "look",
                t: "sc:stage",
                say: "The answer is not orange. The Cat says [nothing].",
              },
            ],
          },
          {
            type: "sim",
            q: "The Cat goes to the [dinosaurs]. Choose the backdrop [Jurassic].",
            start: cat(),
            steps: [
              {
                act: "click",
                t: "sc:addback",
                say: "Click [Choose a Backdrop].",
              },
              { act: "click", t: "sc:l:Jurassic", say: "Click [Jurassic]." },
            ],
          },
          {
            type: "sim",
            q: "The Cat says [Hello!] Now make it say [Hi!]",
            start: cat([["flag"], ["sayfor", "Hello!", 2]], { cat: "looks" }),
            steps: [
              {
                act: "type",
                t: "sc:i:sayfor1:0",
                text: "Hi!",
                say: "Click [Hello!] and type [Hi!]",
              },
              { act: "click", t: "sc:flag", say: "Click the [green flag]." },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "roles",
        t: "Who says it?",
        en: "Hands on! 1.2–1.10",
        ic: "💬",
        from: "Book p. 231 · Hands on! 1.2–1.10",
        keep: true,
        items: [
          // unverified: closed dropdowns, no key; the choices are the four roles of p. 230. 1.1 did not load (TODO.md)
          role(
            "“Let's plan how much [time] we will need for programming.”",
            "Facilitator",
          ),
          role(
            "“I [checked] everything, and there are no mistakes in the program.”",
            "Tester",
          ),
          role(
            "“Our idea works best with the underwater [backdrop].”",
            "Designer",
          ),
          role(
            "“We have [10 minutes] left—let's make sure we stay on track.”",
            "Facilitator",
          ),
          role(
            "“Can anyone help me finish [building the program]?”",
            "Programmer",
          ),
          role("“Hey team, let's stay [focused]!”", "Facilitator"),
          role(
            "“Programmer, the sprite [didn't move] as we had planned. Can you check it?”",
            "Tester",
          ),
          role(
            "“Let's add some [color] to make our animation better.”",
            "Designer",
          ),
          role(
            "“Does anyone need [help] with what they are doing?”",
            "Facilitator",
          ),
        ],
      },
      {
        k: "tf2",
        t: "True or false",
        en: "Hands on! 2.1–2.10",
        ic: "✅",
        from: "Book p. 232 · Hands on! 2.1–2.10",
        keep: true,
        items: [
          // unverified: no key in the book
          {
            type: "tf",
            q: "Algorithms are [only] used for recipes.",
            a: false,
            img: "fruit",
            x: "We use algorithms for [many] things.",
          },
          {
            type: "tf",
            q: "A programmer is a person who [writes] computer programs.",
            a: true,
            img: "programmer",
          },
          {
            type: "tf",
            q: "A flowchart shows the [steps] for solving a problem.",
            a: true,
            img: "step3",
          },
          {
            type: "tf",
            q: "Computers can [decide] what to do by themselves.",
            a: false,
            img: "gears",
            x: "Computers only do what [people] tell them.",
          },
          {
            type: "tf",
            q: "There is [only one] programming language.",
            a: false,
            img: "language",
            x: "There are [many] programming languages.",
          },
          {
            type: "tf",
            q: "Computers use [0s and 1s] to follow instructions.",
            a: true,
            vis: { kind: "lines", rows: ["0 1 1 0 1 0 0 1"] },
          },
          {
            type: "tf",
            q: "A program is a list of [instructions].",
            a: true,
            img: "code",
          },
          {
            type: "tf",
            q: "The [last] step in creating a program is understanding the problem you want to solve.",
            a: false,
            img: "step1",
            x: "It is the [first] step.",
          },
          {
            type: "tf",
            q: "A [rectangle] in a flowchart is used for calculations or commands.",
            a: true,
            img: "rect",
          },
          {
            type: "tf",
            q: "A [diamond] in a flowchart is used to show the end of the process.",
            a: false,
            img: "diamond",
            x: "A diamond is a [decision]. The [oval] shows the end.",
          },
        ],
      },
      {
        k: "order3",
        t: "Order the steps for designing a program",
        en: "Hands on! 3",
        ic: "🔢",
        from: "Book p. 232 · Hands on! 3",
        items: [
          {
            type: "order",
            t: "The steps for [creating a program]",
            steps: STEPS,
          },
        ],
      },
      {
        k: "present",
        t: "Create an algorithm and a flowchart",
        en: "Hands on! 4 · a presentation",
        ic: "🎤",
        from: "Book p. 233 · Hands on! 4",
        keep: true,
        items: [
          // model answers, ours (unverified)
          {
            type: "open",
            q: "Imagine you give a short [presentation] to your class. Write an [algorithm]: the steps to prepare it and share it.",
            a: "1. [Start]. 2. Choose a topic. 3. Make the slides. 4. Did I [finish] my slides? If not, go back to step 3. 5. Practice. 6. Am I [ready]? If not, go back to step 5. 7. Give the presentation. 8. [End].",
            img: "step2",
          },
          {
            type: "mc",
            q: "Now the flowchart. “[Make the slides.]” Which shape?",
            opts: ["Rectangle", "Diamond", "Oval"],
            pics: ["rect", "diamond", "oval"],
          },
          {
            type: "mc",
            q: "“[Did I finish my slides?]” Which shape?",
            opts: ["Diamond", "Rectangle", "Oval"],
            pics: ["diamond", "rect", "oval"],
          },
          {
            type: "mc",
            q: "“Am I ready to give my presentation?” [False.] What do you do?",
            opts: ["Practice again.", "Give the presentation.", "End."],
            img: "diamond",
          },
          {
            type: "open",
            q: "Draw the [flowchart] in your notebook. Which shapes do you use?",
            a: "[Ovals]: Start and End. [Rectangles]: choose a topic, make the slides, practice, give the presentation. [Diamonds]: Did I finish my slides? Am I ready? [Arrows] connect them.",
            img: "shapes",
          },
        ],
      },
    ],
  };
})();
