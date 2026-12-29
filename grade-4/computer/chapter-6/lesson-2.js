// Computer · Grade 4 · Unit 6 · Lesson 2 « Sprites in Scratch » (book pages 234–248).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-scratch.js): Mini Scratch.
// Source: the e-book page screenshot chapter-6/0043_page-43.png (pictures cut from it); dino-a … dino-d are Mini Scratch's own costumes.
// How-to's: the blue boxes « To create your project », 6.2.3, 6.2.5, 6.2.11, 6.2.15 and Figures 6.2.2, 6.2.6, 6.2.14, 6.2.16, 6.2.17.
// Book mistake fixed: p. 241 says to test the script of Figure 6.2.14 with the green flag, but it starts with « when this sprite clicked »:
// here the child clicks the dinosaur.
// Not in the screenshot (they did not load, TODO.md): Hands on 1.1, 2.1, 2.2 and the picture of 4.2 (its costume and words are in Figure 6.2.18).
// Hands on 2.3–2.5 are closed dropdowns: the wrong choices are ours. No key for Hands on 1–4 (// unverified).
(function () {
  const click = (t, say) => ({ act: "click", t, say });
  const drag = (t, to, say) => ({ act: "drag", t, to, say });
  const type = (t, text, say) => ({ act: "type", t, text, say });
  const look = (say, wait) => ({
    act: "look",
    t: "sc:stage",
    say,
    ...(wait ? { wait } : {}),
  });
  const FLAG = click("sc:flag", "Click the [green flag].");
  // Mini Scratch with one sprite and its scripts
  const scratch = (sc, lib, scripts, more) => ({
    app: "scratch",
    sc: { ...sc, sprites: [{ lib, scripts: scripts || [], ...more }] },
  });
  const cat = (...scripts) => scratch({ cat: "motion" }, "Cat", scripts);
  const JUR = { backdrop: "Jurassic" };
  const NEXT = [["flag"], ["next"]];
  // the dance of Figure 6.2.14
  const DANCE = [
    ["spritehat"],
    [
      "repeat",
      10,
      [
        ["costume", "dinosaur4-b"],
        ["move", 10],
        ["wait", 0.2],
        ["costume", "dinosaur4-d"],
        ["wait", 0.2],
      ],
    ],
  ];
  const BUGS = [
    "Blocks in the wrong order",
    "Extra block",
    "Missing block",
    "Unconnected block",
    "Typing error",
  ];
  // a script with a bug: which kind is it? the right one first, two others
  const bug = (img, a) => ({
    type: "mc",
    q: "Find the [bug].",
    opts: [
      a,
      ...BUGS.filter((b) => b !== a).slice(
        BUGS.indexOf(a) % 3,
        (BUGS.indexOf(a) % 3) + 2,
      ),
    ],
    img,
  });
  const COS = ["octopus-a", "octopus-c", "octopus-d", "octopus-e"];
  const SAYS = [
    "Hello everyone!",
    "Every morning, I drink my tea...",
    "Every afternoon, I sail the boat...",
    "Every evening, I join my band.",
  ];
  const first = (list, i) => [list[i], ...list.filter((x, k) => k !== i)];

  window.LESSON = {
    n: 2,
    grade: 4,
    title: "Sprites in Scratch",
    unit: "Unit 6 · Lesson 2",
    book: "Book pages 234–248",
    cover: "cover",
    question: {
      q: "What kinds of [challenges] do you face when creating a program? How can you [solve] them?",
      a: "Sometimes the program has a [bug] and does not work. [Find] the bug, think of a solution, [fix] it, and [test] the program again.", // unverified: the book asks, it has no answer
      img: "cycle",
    },
    words: [
      { w: "Sprite", m: "a character in your project" },
      { w: "Sprite Pane", m: "the place that shows all your sprites" },
      { w: "Costume", m: "one of the looks of a sprite" },
      {
        w: "Animation",
        m: "pictures that change quickly and look like moving",
      },
      { w: "Duplicate", m: "make a copy" },
      { w: "Loop", m: "blocks that repeat" },
      { w: "Bug", m: "a mistake in a program" },
      { w: "Debugging", m: "finding and fixing the mistakes" },
    ],

    ideas: [
      {
        t: "Our project",
        lines: [
          "We make a [dinosaur] walk.",
          "It changes how it [looks] while it walks.",
        ],
        img: "cover",
      },
      {
        t: "The algorithm",
        lines: [
          "1. Change the look. 2. Move forward. 3. Change the look.",
          "4. [Repeat] steps 1, 2 and 3, [ten] times.",
        ],
        img: "poses",
      },
      {
        t: "The flowchart",
        lines: [
          "The [arrow] goes back to the top.",
          "The steps repeat [10 times].",
        ],
        img: "flowchart",
      },
      {
        t: "Create your project",
        lines: [
          "Open a [new project] in Scratch.",
          "Add the [Jurassic] backdrop.",
        ],
        img: "full",
        howto: "project",
      },
      {
        t: "The Sprite Pane",
        lines: [
          "The [Sprite Pane] shows every sprite in your project.",
          "Here you change the sprite's [name], [size], [position] and [direction].",
        ],
        img: "pane",
        howto: "pane",
      },
      {
        t: "Delete a sprite",
        lines: [
          "A new project starts with the [Cat]. We don't need it now.",
          "Delete a sprite, and its [script] is deleted too.",
        ],
        img: "delete",
        howto: "del",
      },
      {
        t: "Four ways to add a sprite",
        lines: [
          "[Upload] a picture. Get a [surprise] sprite.",
          "[Paint] your own. Or [choose] from the library.",
        ],
        img: "addways",
        howto: "add",
      },
      {
        t: "Find the dinosaur",
        lines: [
          "Click [Choose a Sprite]. Click [Animals].",
          "Choose [Dinosaur4].",
        ],
        img: "library",
        howto: "add",
      },
      {
        t: "Costumes",
        lines: [
          "A [costume] is one look of the sprite.",
          "Change costumes [quickly], and the sprite looks like it is moving.",
        ],
        img: "dinos",
        howto: "costumes",
      },
      {
        t: "The Costumes tab",
        lines: [
          "Dinosaur4 has [four] costumes. Each one has its own [name].",
          "Here you can also [flip] a costume or change its color.",
        ],
        img: "costumes",
        howto: "costumes",
      },
      {
        t: "Smart Tip: more costumes",
        lines: ["You can add as [many] costumes as you want to a sprite."],
        img: "boy",
      },
      {
        t: "Looks blocks",
        lines: [
          "The purple [Looks] blocks change how a sprite looks.",
          "Two of them are for [costumes].",
        ],
        img: "looks",
      },
      {
        t: "switch costume to",
        lines: [
          "This block changes to the costume you [choose].",
          "Click the little arrow and pick one from the [list].",
        ],
        img: "switch",
        howto: "dance",
      },
      {
        t: "next costume",
        lines: ["This block changes to the [next] costume in the list."],
        img: "nextc",
        howto: "change",
      },
      {
        t: "Dinosaur movements",
        lines: [
          "Each click on the [green flag] gives a new pose.",
          "Click fast, and the dinosaur moves! This is [animation].",
        ],
        img: "script1",
        howto: "change",
      },
      {
        t: "when this sprite clicked",
        lines: [
          "This script starts when you click the [sprite].",
          "It is a yellow [Events] block.",
        ],
        img: "hat",
        howto: "dance",
      },
      {
        t: "The dinosaur dances",
        lines: [
          "The [loop] repeats the steps 10 times.",
          "[wait] makes a short pause, so you can see each costume.",
        ],
        img: "dance",
        howto: "dance",
      },
      {
        t: "Smart Tip: many scripts",
        lines: [
          "One sprite can have [many] scripts.",
          "Use a [different] Events block for each script.",
        ],
        img: "dup2",
      },
      {
        t: "Duplicate a sprite",
        lines: [
          "[Duplicate] makes a copy of the sprite.",
          "The [code] is copied too. The new sprite is [Dinosaur2].",
        ],
        img: "dup1",
        howto: "dup",
      },
      {
        t: "Full screen",
        lines: [
          "The [green flag] moves both dinosaurs at the same time.",
          "The button with [four arrows] shows the project on the whole screen.",
        ],
        img: "full",
        howto: "fullscreen",
      },
      {
        t: "Name your project",
        lines: [
          "Give your project a [name] before you close it.",
          "Then you can find it in your list.",
        ],
        img: "full",
        howto: "name",
      },
      {
        t: "Online projects",
        lines: [
          "There are many Scratch ideas [online].",
          "Did you use someone's project? Say [who made it].",
        ],
        img: "girl",
      },
      {
        t: "Debugging",
        lines: [
          "A mistake in a program is a [bug].",
          "[Debugging] means finding and fixing bugs.",
        ],
        img: "cycle",
        howto: "fix",
      },
      {
        t: "The debugging cycle",
        lines: [
          "1. [Find] the bug. 2. [Think] of a solution.",
          "3. [Fix] the bug. 4. [Test] again.",
        ],
        img: "cycle",
        howto: "fix",
      },
      {
        t: "Bug: unconnected block",
        lines: ["The block does not [touch] the script. It does not work."],
        img: "bug1",
      },
      {
        t: "Bug: wrong order",
        lines: ["I wanted to [turn] first and then [move]."],
        img: "bug2",
      },
      {
        t: "Bug: extra block",
        lines: [
          "The sprite goes 100 steps, then 100 steps [back].",
          "One block is too [many].",
        ],
        img: "bug3",
      },
      {
        t: "Bug: missing block",
        lines: ["There is no [Events] block. The script does not start."],
        img: "bug4",
      },
      {
        t: "Bug: typing error",
        lines: ["There is no [number] in the white box."],
        img: "bug5",
      },
      {
        t: "Where to start, which way to go",
        lines: [
          "Tell the sprite where to [start] and which [way] to go.",
          "If not, it may do something else.",
        ],
        img: "bug6",
      },
      {
        t: "Smart Tip: be patient",
        lines: [
          "Be [patient] and keep trying.",
          "Look closely at the [details].",
        ],
        img: "boy",
      },
    ],

    howto: [
      {
        k: "project",
        t: "Create your project",
        code: "To create your project",
        ic: "🌋",
        img: "full",
        start: { app: "scratch" },
        steps: [
          click("sc:file", "Click [File]."),
          click("sc:new", "Click [New]. A new project opens."),
          click("sc:addback", "Click [Choose a Backdrop]."),
          click("sc:l:Jurassic", "Click [Jurassic]."),
          look("The Cat is in the land of the [dinosaurs]."),
        ],
      },
      {
        k: "pane",
        t: "Use the Sprite Pane",
        code: "Figure 6.2.2",
        ic: "🎛️",
        img: "pane",
        start: scratch(JUR, "Cat"),
        steps: [
          type("sc:name", "Tom", "Change the [name]: type [Tom]."),
          type("sc:size", "50", "Change the [size]: type [50]."),
          look("The Cat is [small] now."),
          click("sc:hide", "[Hide] the sprite: click the closed eye."),
          click("sc:show", "[Show] it again: click the open eye."),
        ],
      },
      {
        k: "del",
        t: "Delete a sprite",
        code: "6.2.3",
        ic: "🗑️",
        img: "delete",
        start: scratch(JUR, "Cat"),
        steps: [
          click("sc:s:Sprite1", "Click the [sprite]."),
          click("sc:del", "Click the [Delete] icon."),
          look("The Cat is [gone]."),
        ],
      },
      {
        k: "add",
        t: "Add a sprite",
        code: "6.2.5",
        ic: "🦖",
        img: "library",
        start: { app: "scratch", sc: { ...JUR, sprites: [] } },
        steps: [
          click("sc:addsprite", "Click [Choose a Sprite]."),
          click("sc:lcat:Animals", "Click [Animals]."),
          click("sc:l:Dinosaur4", "Click [Dinosaur4]."),
          look("The [dinosaur] is on the stage."),
        ],
      },
      {
        k: "costumes",
        t: "See the costumes",
        code: "Figure 6.2.6",
        ic: "👗",
        img: "costumes",
        start: scratch(JUR, "Dinosaur4"),
        steps: [
          click("sc:tab:costumes", "Click the [Costumes] tab."),
          click("sc:cos:2", "Click the second costume: [dinosaur4-b]."),
          click("sc:cos:4", "Click the last costume: [dinosaur4-d]."),
          click("sc:fliph", "Click [Flip Horizontal]. It looks the other way."),
          click("sc:tab:code", "Click [Code] to go back to the blocks."),
        ],
      },
      {
        k: "change",
        t: "Make a sprite change costumes",
        code: "6.2.11",
        ic: "🚩",
        img: "script1",
        start: scratch(JUR, "Dinosaur4"),
        steps: [
          click("sc:cat:events", "Click [Events]."),
          drag(
            "sc:p:flag",
            "sc:area",
            "Drag [when flag clicked] into the script area.",
          ),
          click("sc:cat:looks", "Click [Looks]."),
          drag("sc:p:next", "sc:b:flag1", "Drag [next costume] under it."),
          FLAG,
          click("sc:flag", "Click it [again]. The dinosaur moves!"),
        ],
      },
      {
        k: "dance",
        t: "Finish the dance",
        code: "Figure 6.2.14",
        ic: "💃",
        img: "dance",
        start: scratch({ ...JUR, cat: "looks" }, "Dinosaur4", [
          [DANCE[0], ["repeat", 10, DANCE[1][2].slice(0, 3)]],
        ]),
        steps: [
          drag(
            "sc:p:costume",
            "sc:b:wait1",
            "Drag [switch costume to] under [wait], inside the loop.",
          ),
          click("sc:m:costume2:0", "Click the [costume] on the new block."),
          click("sc:o:dinosaur4-d", "Choose [dinosaur4-d]."),
          click("sc:cat:control", "Click [Control]."),
          drag(
            "sc:p:wait",
            "sc:b:costume2",
            "Drag [wait] under the new block.",
          ),
          type("sc:i:wait2:0", "0.2", "Click [1] and type [0.2]."),
          click("sc:sp:Dinosaur4", "Click the [dinosaur] on the stage."),
          look("The dinosaur [dances]!", 3000),
        ],
      },
      {
        k: "dup",
        t: "Duplicate a sprite",
        code: "6.2.15",
        ic: "👯",
        img: "dup1",
        start: scratch({ ...JUR, cat: "looks" }, "Dinosaur4", [NEXT, DANCE], {
          x: 60,
          y: -40,
        }),
        steps: [
          {
            act: "right",
            t: "sc:s:Dinosaur4",
            say: "[Right-click] the Dinosaur4 sprite.",
          },
          click("sc:sdup", "Click [duplicate]."),
          click("sc:s:Dinosaur2", "Click the new sprite: [Dinosaur2]."),
          {
            act: "look",
            t: "sc:area",
            say: "It has the [same] code as the first dinosaur.",
          },
          click("sc:sp:Dinosaur2", "Click it on the stage. It [dances]!"),
        ],
      },
      {
        k: "fullscreen",
        t: "Show the project on the full screen",
        code: "Figure 6.2.16",
        ic: "🖥️",
        img: "full",
        start: {
          app: "scratch",
          sc: {
            ...JUR,
            sprites: [
              { lib: "Dinosaur4", x: -60, y: -40, scripts: [NEXT] },
              { lib: "Dinosaur4", x: 90, y: -40, scripts: [NEXT], costume: 3 },
            ],
          },
        },
        steps: [
          click("sc:full", "Click the button with [four arrows]."),
          FLAG,
          click("sc:flag", "Click it again. [Both] dinosaurs move."),
          click("sc:full", "Click the arrows again to go [back]."),
        ],
      },
      {
        k: "name",
        t: "Name and save your project",
        code: "Page 243",
        ic: "💾",
        img: "full",
        start: scratch(JUR, "Dinosaur4", [NEXT]),
        steps: [
          type("sc:title", "My dinosaur", "Type the name: [My dinosaur]."),
          click("sc:file", "Click [File]."),
          click("sc:save", "Click [Save to your computer]."),
        ],
      },
      {
        k: "fix",
        t: "Fix the bug",
        code: "Figure 6.2.17",
        ic: "🐞",
        img: "cycle",
        start: cat([["flag"], ["move", 0]]),
        steps: [
          click("sc:flag", "Run the program: click the [green flag]."),
          look("The Cat does [not] move. There is a bug!"),
          type(
            "sc:i:move1:0",
            "50",
            "Find the bug: [0] steps. Fix it: type [50].",
          ),
          click("sc:flag", "Test again: click the [green flag]."),
          look("The Cat moves [50] steps. It works!"),
        ],
      },
    ],

    games: [
      {
        k: "words",
        t: "Which word?",
        en: "Sprite, costume, bug",
        ic: "🔤",
        items: [
          {
            type: "mc",
            q: "One [look] of a sprite.",
            opts: ["Costume", "Backdrop", "Bug"],
            img: "dinos",
          },
          {
            type: "mc",
            q: "The place that shows [all your sprites].",
            opts: ["Sprite Pane", "Script area", "Stage"],
            img: "pane",
          },
          {
            type: "mc",
            q: "Make a [copy] of a sprite.",
            opts: ["Duplicate", "Delete", "Hide"],
            img: "dup1",
          },
          {
            type: "mc",
            q: "A [mistake] in a program.",
            opts: ["Bug", "Costume", "Loop"],
            img: "bug5",
          },
          {
            type: "mc",
            q: "Pictures change quickly. It looks like [moving].",
            opts: ["Animation", "Debugging", "Upload"],
            img: "poses",
          },
        ],
      },
      {
        k: "blocks",
        t: "Which block?",
        en: "What each block does",
        ic: "🧩",
        items: [
          {
            type: "mc",
            q: "Starts when you click the [sprite].",
            opts: ["when this sprite clicked", "when flag clicked", "wait"],
            oi: [
              "btn:scratch:spritehat",
              "btn:scratch:flag",
              "btn:scratch:wait",
            ],
          },
          {
            type: "mc",
            q: "Changes to the [next] costume.",
            opts: ["next costume", "switch costume to", "move"],
            oi: ["btn:scratch:next", "btn:scratch:costume", "btn:scratch:move"],
          },
          {
            type: "mc",
            q: "Makes a short [pause].",
            opts: ["wait", "repeat", "say"],
            oi: ["btn:scratch:wait", "btn:scratch:repeat", "btn:scratch:say"],
          },
          {
            type: "mc",
            q: "Does the steps [again and again].",
            opts: ["repeat", "wait", "next costume"],
            oi: ["btn:scratch:repeat", "btn:scratch:wait", "btn:scratch:next"],
          },
          {
            type: "mc",
            q: "You [choose] the costume from a list.",
            opts: ["switch costume to", "next costume", "move"],
            oi: ["btn:scratch:costume", "btn:scratch:next", "btn:scratch:move"],
          },
        ],
      },
      {
        k: "bugs",
        t: "Find the bug",
        en: "Five kinds of bugs",
        ic: "🐞",
        items: [
          bug("bug1", "Unconnected block"),
          bug("bug2", "Blocks in the wrong order"),
          bug("bug3", "Extra block"),
          bug("bug4", "Missing block"),
          bug("bug5", "Typing error"),
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Debugging, add a sprite, duplicate",
        ic: "🔢",
        items: [
          {
            type: "order",
            t: "The [debugging] cycle",
            steps: [
              { say: "Find the bug.", e: "🔍" },
              { say: "Think of a solution.", e: "💡" },
              { say: "Fix the bug.", e: "🔧" },
              { say: "Test the program again.", e: "🚩" },
            ],
          },
          { type: "order", howto: "add" },
          { type: "order", howto: "del" },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Sprites and costumes",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "A sprite can have [many] costumes.",
            a: true,
            img: "dinos",
          },
          {
            type: "tf",
            q: "A sprite can have only [one] script.",
            a: false,
            img: "dup2",
            x: "A sprite can have [many] scripts.",
          },
          {
            type: "tf",
            q: "Duplicate copies the [code] too.",
            a: true,
            img: "dup2",
          },
          {
            type: "tf",
            q: "A new project starts with a [dinosaur].",
            a: false,
            img: "delete",
            x: "It starts with the [Cat].",
          },
          {
            type: "tf",
            q: "After you fix a bug, [test] the program again.",
            a: true,
            img: "cycle",
          },
        ],
      },
      {
        k: "do",
        t: "Fix it in Mini Scratch",
        en: "Four scripts with a bug",
        ic: "🔧",
        items: [
          {
            type: "sim",
            q: "The block is [not connected]. Fix it and run the program.",
            start: cat([["flag"]], [["move", 50]]),
            steps: [
              drag(
                "sc:b:move1",
                "sc:b:flag1",
                "Drag [move] under [when flag clicked].",
              ),
              FLAG,
            ],
          },
          {
            type: "sim",
            q: "Turn first, then move. The [order] is wrong. Fix it.",
            start: cat([["flag"], ["move", 85], ["turnr", 15]]),
            steps: [
              drag(
                "sc:b:turnr1",
                "sc:b:flag1",
                "Drag [turn] under [when flag clicked].",
              ),
              FLAG,
            ],
          },
          {
            type: "sim",
            q: "There is an [extra] block. The Cat goes back. Fix it.",
            start: cat([["flag"], ["move", 100], ["move", -100]]),
            steps: [
              drag(
                "sc:b:move2",
                "sc:palette",
                "Drag [move -100] to the list of blocks. It is deleted.",
              ),
              FLAG,
            ],
          },
          {
            type: "sim",
            q: "A block is [missing]: nothing starts the script. Fix it.",
            start: scratch({ cat: "events" }, "Cat", [[["move", 10]]]),
            steps: [
              drag(
                "sc:p:flag",
                "sc:area",
                "Drag [when flag clicked] into the script area.",
              ),
              drag("sc:b:move1", "sc:b:flag1", "Drag [move] under it."),
              FLAG,
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "notebook",
        t: "Think and answer",
        en: "The next costume",
        ic: "📓",
        from: "Book p. 240 · notebook",
        items: [
          {
            type: "mc",
            q: "What is the [next costume] after Dinosaur4-d?",
            opts: ["dinosaur4-a", "dinosaur4-b", "dinosaur4-c"], // unverified; Mini Scratch and Scratch go back to the first one
            img: "dino-d",
            pics: ["dino-a", "dino-b", "dino-c"],
            x: "After the last costume, it goes back to the [first] one.",
          },
        ],
      },
      {
        k: "find",
        t: "Find the bugs",
        en: "Hands on! 1.2–1.3",
        ic: "🐞",
        from: "Book p. 246 · Hands on! 1.2–1.3",
        keep: true,
        items: [
          // unverified: no key in the book. 1.1 did not load (TODO.md)
          {
            type: "mc",
            q: "The sprite must move [300] steps and [then] say “Let's program!” What is the bug?",
            opts: [
              "The blocks are in the wrong order.",
              "A block is missing.",
              "There is no bug.",
            ],
            img: "s12",
          },
          {
            type: "sim",
            q: "Write the solution: first [move], then [say]. Fix the script.",
            start: scratch(
              { cat: "motion" },
              "Cat",
              [[["flag"], ["say", "Let's program!"], ["move", 300]]],
              { x: -170 },
            ),
            steps: [
              drag(
                "sc:b:move1",
                "sc:b:flag1",
                "Drag [move 300 steps] under [when flag clicked].",
              ),
              FLAG,
            ],
          },
          {
            type: "mc",
            q: "The sprite must move [300] steps and [then] say “Let's program!” Look at this script. What is the bug?",
            opts: [
              "There is no bug. The script is correct.",
              "The blocks are in the wrong order.",
              "There is an extra block.",
            ],
            img: "s13",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 2.3–2.5",
        ic: "✏️",
        from: "Book p. 247 · Hands on! 2.3–2.5",
        keep: true,
        items: [
          // unverified: closed dropdowns, the wrong choices are ours. 2.1 and 2.2 did not load (TODO.md)
          {
            type: "mc",
            q: "When correcting mistakes in a program, you need to pay close attention to the ___.",
            opts: ["details", "backdrop", "costume"],
            img: "bug5",
          },
          {
            type: "mc",
            q: "The ___ process means finding and fixing errors in an algorithm or a program.",
            opts: ["debugging", "animation", "duplicating"],
            img: "cycle",
          },
          {
            type: "mc",
            q: "When you delete a sprite, its ___ is also deleted.",
            opts: ["script", "backdrop", "stage"],
            img: "delete",
          },
        ],
      },
      {
        k: "blocks3",
        t: "Which blocks, in what order?",
        en: "Hands on! 3",
        ic: "🧩",
        from: "Book p. 247 · Hands on! 3",
        keep: true,
        items: [
          // model answer, ours (unverified)
          {
            type: "open",
            q: "A sprite must [move] forward, [stop], and then [change its costume]. Which blocks do you need, and in what order? Why is the order important?",
            a: "1. [when flag clicked]. 2. [move 10 steps]. 3. [wait 1 seconds]. 4. [next costume]. The computer follows the blocks from top to bottom. In a different order, the sprite does something else.",
            img: "poses",
          },
          {
            type: "sim",
            q: "Now build it: [move], [wait], [next costume].",
            start: scratch({ ...JUR, cat: "control" }, "Dinosaur4", [
              [["flag"], ["move", 50]],
            ]),
            steps: [
              drag("sc:p:wait", "sc:b:move1", "Drag [wait] under [move]."),
              click("sc:cat:looks", "Click [Looks]."),
              drag("sc:p:next", "sc:b:wait1", "Drag [next costume] under it."),
              FLAG,
            ],
          },
        ],
      },
      {
        k: "octopus",
        t: "What does the octopus say?",
        en: "Hands on! 4.1–4.4",
        ic: "🐙",
        from: "Book p. 248 · Hands on! 4.1–4.4",
        keep: true,
        items: [
          // the answers are in the script (Figure 6.2.18); the picture of 4.2 did not load (TODO.md)
          {
            type: "open",
            q: "Read the [script]. Each costume says something.",
            a: "octopus-a: [Hello everyone!] octopus-c: Every [morning], I drink my tea... octopus-d: Every [afternoon], I sail the boat... octopus-e: Every [evening], I join my band.",
            img: "octo",
          },
          {
            type: "mc",
            q: "This octopus says “[hi]”. What is the costume?",
            opts: first(COS, 0),
            img: "oct1",
          },
          {
            type: "mc",
            q: "[octopus-a]: what does it say?",
            opts: first(SAYS, 0),
            img: "octo",
          },
          {
            type: "mc",
            q: "[octopus-c]: what does it say?",
            opts: first(SAYS, 1),
            img: "octo",
          },
          {
            type: "mc",
            q: "This octopus is a [pirate]. What is the costume?",
            opts: first(COS, 2),
            img: "oct3",
          },
          {
            type: "mc",
            q: "[octopus-d]: what does it say?",
            opts: first(SAYS, 2),
            img: "octo",
          },
          {
            type: "mc",
            q: "This octopus plays the [drum]. What is the costume?",
            opts: first(COS, 3),
            img: "oct4",
          },
          {
            type: "mc",
            q: "[octopus-e]: what does it say?",
            opts: first(SAYS, 3),
            img: "octo",
          },
        ],
      },
    ],
  };
})();
