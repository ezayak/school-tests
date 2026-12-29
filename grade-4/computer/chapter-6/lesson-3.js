// Computer · Grade 4 · Unit 6 · Lesson 3 « Conditions » (book pages 249–262).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-scratch.js): Mini Scratch.
// Source: the e-book page screenshot chapter-6/0044_page-44.png (pictures cut from it).
// How-to's: the blue boxes 6.3.7 and 6.3.16, Figures 6.3.8, 6.3.17, 6.3.18 and the question about 12 on p. 258.
// Book mistakes fixed: p. 251 sends to Figure 6.2.7 (it is 6.3.7); the last row of « Comparing clocks » says 12:00 p.m. = 00:00
// (midnight is 12:00 a.m.): the row is cut from the picture.
// Not in the screenshot (they did not load, TODO.md): Hands on 1.1 and 2.2.
// No key for Hands on 1–4 (// unverified).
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
  const ENTER = {
    act: "key",
    t: "key:Enter",
    key: "Enter",
    say: "Press [Enter].",
  };
  // run the program and type an answer
  const answer = (text) => [
    FLAG,
    type("sc:ans", text, `Type the answer: [${text}].`),
    ENTER,
  ];
  // Mini Scratch with the Cat and one script
  const cat = (category, script, more) => ({
    app: "scratch",
    sc: {
      cat: category,
      ...more,
      sprites: [{ lib: "Cat", scripts: script ? [script] : [] }],
    },
  });

  // Figure 6.3.7
  const NAME = [
    ["flag"],
    ["ask", "What's your name?"],
    ["sayfor", ["join", "Hi ", ["answer"]], 2],
  ];
  // if answer (<, >, =) n then …
  const when = (op, n, block) => ["if", [op, ["answer"], n], [block]];
  const MORNING = "Good morning world!";
  const AFTERNOON = "Good afternoon world!";
  const TIME = [["flag"], ["ask", "What time is it?"]];
  const BEFORE = when("lt", 12, ["say", MORNING]);
  const AFTER = when("gt", 12, ["say", AFTERNOON]);
  // Figure 6.3.19
  const CHAT = [
    ...NAME,
    ["ask", "What country do you live in?"],
    ["sayfor", ["join", ["answer"], " is a really nice place!"], 2],
  ];
  // Hands on 4.2
  const COLD = "The weather is cold.";
  const HOT = "The weather is hot.";
  const TEMP = [["flag"], ["ask", "What's the temperature?"]];
  const IFCOLD = when("lt", 25, ["sayfor", COLD, 2]);
  const IFHOT = when("gt", 25, ["sayfor", HOT, 2]);

  // a row of the test tables: what does the Cat say?
  const says = (img, n, a, b, x) => ({
    type: "mc",
    q: `The answer is [${n}]. What does the Cat say?`,
    opts: [a, b, "Nothing"],
    img,
    ...(x ? { x } : {}),
  });
  // is it true?
  const cond = (e, a, x) => ({
    type: "mc",
    q: "Is this condition [true] or [false]?",
    opts: a ? ["true", "false"] : ["false", "true"],
    vis: { kind: "emoji", e },
    x,
  });
  // the three conditional operators
  const CHECKS = {
    gt: "Checks whether the first value is greater than the second value.",
    lt: "Checks whether the first value is less than the second value.",
    eq: "Checks whether the first value is equal to the second value.",
  };
  const operator = (op) => ({
    type: "mc",
    q: "What does this conditional operator block do?",
    opts: [
      CHECKS[op],
      ...Object.values(CHECKS).filter((c) => c !== CHECKS[op]),
    ],
    img: op,
  });

  window.LESSON = {
    n: 3,
    grade: 4,
    title: "Conditions",
    unit: "Unit 6 · Lesson 3",
    book: "Book pages 249–262",
    cover: "cover",
    question: {
      q: "Did you know you can [talk] with the Cat, without speaking?",
      a: "Yes! The Cat [asks] a question. You [type] your answer on the keyboard. The Cat [answers] you.",
      img: "hi",
    },
    words: [
      { w: "Condition", m: "something that can be true or false" },
      { w: "Decision", m: "choosing what to do" },
      { w: "True", m: "yes" },
      { w: "False", m: "no" },
      { w: "Answer", m: "what the user types" },
      { w: "Join", m: "put two things together" },
      { w: "Operator", m: "a block that compares or joins values" },
      { w: "Compare", m: "look at two values: bigger, smaller or the same" },
    ],

    ideas: [
      {
        t: "Talk with the Cat",
        lines: [
          "You can talk with a sprite using your [keyboard].",
          "The sprite asks. You [type] the answer.",
        ],
        img: "hi",
        howto: "talk",
      },
      {
        t: "ask and wait",
        lines: [
          "The sprite asks a [question].",
          "Then it [waits] for your answer.",
        ],
        img: "ask",
        howto: "chat",
      },
      {
        t: "Type your answer",
        lines: [
          "A [box] opens at the bottom of the stage.",
          "Type your answer. Press [Enter].",
        ],
        img: "typeans",
        howto: "talk",
      },
      {
        t: "answer",
        lines: [
          "The [answer] block saves what you type.",
          "It saves only the [last] answer.",
        ],
        img: "answer",
        howto: "chat",
      },
      {
        t: "Sensing blocks",
        lines: [
          "[ask] and [answer] are light blue [Sensing] blocks.",
          "We always use them [together].",
        ],
        img: "sensing",
      },
      {
        t: "The join block",
        lines: [
          "[join] puts two things together: words or numbers.",
          "Write them in the [white boxes].",
        ],
        img: "join",
        howto: "chat",
      },
      {
        t: "Operators blocks",
        lines: ["[join] is a green [Operators] block."],
        img: "operators",
      },
      {
        t: "The flowchart",
        lines: [
          "1. The Cat [asks] your name.",
          "2. The Cat says [Hi] and your name.",
        ],
        img: "flow1",
        howto: "chat",
      },
      {
        t: "What's your name?",
        lines: [
          "[join] goes inside [say]. [answer] goes inside [join].",
          "Type a [space] after Hi.",
        ],
        img: "hiscript",
        howto: "chat",
      },
      {
        t: "See the answer",
        lines: [
          "Click the [checkbox] next to answer.",
          "A box with the answer shows on the [stage].",
        ],
        img: "checkbox",
        howto: "talk",
      },
      {
        t: "Run the script",
        lines: [
          "Click the [green flag]. Type your answer. Press [Enter].",
          "The Cat says Hi to [you]!",
        ],
        img: "boy",
        howto: "talk",
      },
      {
        t: "Making decisions",
        lines: [
          "People make [decisions] every day.",
          "[If] it is raining, we use an umbrella.",
        ],
        vis: { kind: "emoji", e: "🌧️ ➡️ ☂️" },
      },
      {
        t: "Computers and decisions",
        lines: [
          "A computer [cannot] decide on its own.",
          "We tell it [what] to do and [when] to do it.",
        ],
        img: "cover",
      },
      {
        t: "Conditions",
        lines: [
          "A [condition] is true or false.",
          "The program checks it, and then it knows what to [do].",
        ],
        img: "if",
      },
      {
        t: "The if then block",
        lines: [
          "Is the condition [true]? The blocks inside [run].",
          "Is it [false]? The blocks inside do [not] run.",
        ],
        img: "if",
        howto: "check",
      },
      {
        t: "Control blocks",
        lines: ["[if then] is an orange [Control] block."],
        img: "control",
      },
      {
        t: "Conditional operators",
        lines: [
          "These three green blocks [compare] two values.",
          "The result is [true] (yes) or [false] (no).",
        ],
        img: "condops",
      },
      {
        t: "Two values",
        lines: [
          "Each block has [two] white boxes.",
          "The [first] value and the [second] value.",
        ],
        img: "values",
        howto: "morning",
      },
      {
        t: "Greater than >",
        lines: ["True when the first value is [bigger]."],
        img: "gt",
      },
      {
        t: "Less than <",
        lines: ["True when the first value is [smaller]."],
        img: "lt",
      },
      {
        t: "Equal to =",
        lines: ["True when the two values are the [same]."],
        img: "eq",
      },
      {
        t: "Smart Tip: only one time",
        lines: [
          "[if then] checks the condition only [one] time.",
          "Then the blocks inside run to the [end].",
        ],
        img: "if",
      },
      {
        t: "The 24-hour clock",
        lines: [
          "Scratch uses the [24-hour] clock: from 0 to 23.",
          "A number below [12] is the morning.",
        ],
        img: "clock",
      },
      {
        t: "Change the time",
        lines: [
          "a.m.: the number stays the [same].",
          "p.m.: [add 12]. 1:00 p.m. is 13:00. But 12:00 p.m. stays [12:00].",
        ],
        img: "clocks",
      },
      {
        t: "What time is it?",
        lines: [
          "The Cat asks the time. Is it [less than 12]?",
          "True: [Good morning world!] False: [Good afternoon world!]",
        ],
        img: "flow2",
      },
      {
        t: "Check the time",
        lines: ["The green block goes into the [empty place] of if then."],
        img: "check",
        howto: "check",
      },
      {
        t: "Good morning world!",
        lines: [
          "The computer checks: is the answer [less than 12]?",
          "If it is true, the Cat says [Good morning world!]",
        ],
        img: "morning",
        howto: "morning",
      },
      {
        t: "Morning or afternoon",
        lines: [
          "Two [if then] blocks check two conditions.",
          "Less than 12: [morning]. Greater than 12: [afternoon].",
        ],
        img: "script2",
        howto: "afternoon",
      },
      {
        t: "What about 12?",
        lines: [
          "12 is not less than 12. 12 is not [greater] than 12.",
          "The Cat says [nothing]. We need one more block: [=].",
        ],
        img: "alarm",
        howto: "twelve",
      },
    ],

    howto: [
      {
        k: "chat",
        t: "Have a chat with a sprite",
        code: "6.3.7",
        ic: "💬",
        img: "chat",
        start: cat("events"),
        steps: [
          drag(
            "sc:p:flag",
            "sc:area",
            "Drag [when flag clicked] into the script area.",
          ),
          click("sc:cat:sensing", "Click [Sensing]."),
          drag("sc:p:ask", "sc:b:flag1", "Drag [ask and wait] under it."),
          click("sc:cat:looks", "Click [Looks]."),
          drag(
            "sc:p:sayfor",
            "sc:b:ask1",
            "Drag [say Hello! for 2 seconds] under it.",
          ),
          click("sc:cat:operators", "Click [Operators]."),
          drag(
            "sc:p:join",
            "sc:i:sayfor1:0",
            "Drag [join] into the white box, on [Hello!]",
          ),
          type(
            "sc:i:join1:0",
            "Hi ",
            "Click [apple]. Type [Hi], and then a [space].",
          ),
          click("sc:cat:sensing", "Click [Sensing]."),
          drag(
            "sc:p:answer",
            "sc:i:join1:1",
            "Drag [answer] into the second box, on [banana].",
          ),
        ],
      },
      {
        k: "talk",
        t: "Run it and type your answer",
        code: "Figure 6.3.8",
        ic: "⌨️",
        img: "typeans",
        start: cat("sensing", NAME),
        steps: [
          click("sc:chk:answer", "Click the [checkbox] next to answer."),
          look("The [answer] box is on the stage. It is empty."),
          FLAG,
          type("sc:ans", "Lisa", "The Cat asks your name. Type [Lisa]."),
          ENTER,
          look("The Cat says [Hi Lisa]!", 2000),
        ],
      },
      {
        k: "check",
        t: "Check the time",
        code: "6.3.16",
        ic: "🕛",
        img: "check",
        start: cat("events"),
        steps: [
          drag(
            "sc:p:flag",
            "sc:area",
            "Drag [when flag clicked] into the script area.",
          ),
          click("sc:cat:sensing", "Click [Sensing]."),
          drag("sc:p:ask", "sc:b:flag1", "Drag [ask and wait] under it."),
          type(
            "sc:i:ask1:0",
            "What time is it?",
            "Click the white box. Type [What time is it?]",
          ),
          click("sc:cat:control", "Click [Control]."),
          drag("sc:p:if", "sc:b:ask1", "Drag [if then] under it."),
          click("sc:cat:operators", "Click [Operators]."),
          drag(
            "sc:p:lt",
            "sc:q:if1:0",
            "Drag the [<] block into the empty place, after [if].",
          ),
        ],
      },
      {
        k: "morning",
        t: "Say Good morning",
        code: "Figure 6.3.17",
        ic: "🌅",
        img: "morning",
        start: cat("sensing", [...TIME, ["if", ["lt"], []]]),
        steps: [
          drag(
            "sc:p:answer",
            "sc:i:lt1:0",
            "Drag [answer] into the first white box.",
          ),
          type("sc:i:lt1:1", "12", "Click [50] and type [12]."),
          click("sc:cat:looks", "Click [Looks]."),
          drag("sc:p:say", "sc:in:if1", "Drag [say] inside [if then]."),
          type(
            "sc:i:say1:0",
            MORNING,
            "Click [Hello!] and type [Good morning world!]",
          ),
          ...answer("10"),
          look("10 is less than 12. The Cat says [Good morning world!]", 1500),
        ],
      },
      {
        k: "afternoon",
        t: "Morning or afternoon",
        code: "Figure 6.3.18",
        ic: "🌇",
        img: "script2",
        start: cat("control", [...TIME, BEFORE]),
        steps: [
          drag(
            "sc:p:if",
            "sc:b:if1",
            "Drag a new [if then] block under the first one.",
          ),
          click("sc:cat:operators", "Click [Operators]."),
          drag(
            "sc:p:gt",
            "sc:q:if2:0",
            "Drag the [>] block into the empty place.",
          ),
          type("sc:i:gt1:1", "12", "Click [50] and type [12]."),
          click("sc:cat:sensing", "Click [Sensing]."),
          drag(
            "sc:p:answer",
            "sc:i:gt1:0",
            "Drag [answer] into the first white box.",
          ),
          click("sc:cat:looks", "Click [Looks]."),
          drag("sc:p:say", "sc:in:if2", "Drag [say] inside the new block."),
          type(
            "sc:i:say2:0",
            AFTERNOON,
            "Click [Hello!] and type [Good afternoon world!]",
          ),
          ...answer("15"),
          look(
            "15 is greater than 12. The Cat says [Good afternoon world!]",
            1500,
          ),
        ],
      },
      {
        k: "twelve",
        t: "Make it work for 12",
        code: "Page 258",
        ic: "⏰",
        img: "alarm",
        // the book asks for the blocks, it does not show them: our answer (midday = afternoon, as in Figure 6.3.15)
        start: cat("operators", [
          ...TIME,
          BEFORE,
          AFTER,
          ["if", null, [["say", AFTERNOON]]],
        ]),
        steps: [
          ...answer("12"),
          look("The Cat says [nothing]! We need one more condition."),
          drag(
            "sc:p:eq",
            "sc:q:if3:0",
            "Drag the [=] block into the empty place.",
          ),
          type("sc:i:eq1:1", "12", "Click [50] and type [12]."),
          click("sc:cat:sensing", "Click [Sensing]."),
          drag(
            "sc:p:answer",
            "sc:i:eq1:0",
            "Drag [answer] into the first white box.",
          ),
          ...answer("12"),
          look("Now it works. The Cat says [Good afternoon world!]", 1500),
        ],
      },
    ],

    games: [
      {
        k: "blocks",
        t: "Which block?",
        en: "What each block does",
        ic: "🧩",
        items: [
          {
            type: "mc",
            q: "The sprite [asks] a question.",
            opts: ["ask and wait", "say", "join"],
            oi: ["btn:scratch:ask", "btn:scratch:say", "btn:scratch:join"],
          },
          {
            type: "mc",
            q: "Saves what the user [types].",
            opts: ["answer", "join", "wait"],
            oi: ["btn:scratch:answer", "btn:scratch:join", "btn:scratch:wait"],
          },
          {
            type: "mc",
            q: "Puts two words [together].",
            opts: ["join", "answer", "ask and wait"],
            oi: ["btn:scratch:join", "btn:scratch:answer", "btn:scratch:ask"],
          },
          {
            type: "mc",
            q: "Checks a [condition].",
            opts: ["if then", "repeat", "wait"],
            oi: ["btn:scratch:if", "btn:scratch:repeat", "btn:scratch:wait"],
          },
          {
            type: "mc",
            q: "Is the first value [bigger]?",
            opts: ["greater than", "less than", "equal to"],
            oi: ["btn:scratch:gt", "btn:scratch:lt", "btn:scratch:eq"],
          },
          {
            type: "mc",
            q: "Are the two values the [same]?",
            opts: ["equal to", "greater than", "less than"],
            oi: ["btn:scratch:eq", "btn:scratch:gt", "btn:scratch:lt"],
          },
        ],
      },
      {
        k: "home",
        t: "Which color?",
        en: "Find the block's category",
        ic: "🎨",
        items: [
          {
            type: "mc",
            q: "Where is [ask and wait]?",
            opts: ["Sensing", "Looks", "Control"],
            img: "ask",
          },
          {
            type: "mc",
            q: "Where is [answer]?",
            opts: ["Sensing", "Operators", "Events"],
            img: "answer",
          },
          {
            type: "mc",
            q: "Where is [join]?",
            opts: ["Operators", "Sensing", "Motion"],
            img: "join",
          },
          {
            type: "mc",
            q: "Where is [if then]?",
            opts: ["Control", "Events", "Sensing"],
            icon: "btn:scratch:if",
          },
          {
            type: "mc",
            q: "Where is [greater than]?",
            opts: ["Operators", "Control", "Looks"],
            img: "gt",
          },
        ],
      },
      {
        k: "cond",
        t: "True or false?",
        en: "Check the condition",
        ic: "⚖️",
        items: [
          cond("8 > 5", true, "8 is [bigger] than 5."),
          cond("3 > 9", false, "3 is [smaller] than 9."),
          cond("4 < 10", true, "4 is [smaller] than 10."),
          cond("20 < 12", false, "20 is [bigger] than 12."),
          cond("12 = 12", true, "They are the [same]."),
          cond(
            "12 < 12",
            false,
            "They are the same. 12 is not [less] than 12.",
          ),
        ],
      },
      {
        k: "clock",
        t: "The 24-hour clock",
        en: "a.m. and p.m.",
        ic: "🕐",
        items: [
          {
            type: "mc",
            q: "[1:00 p.m.] is …",
            opts: ["13:00", "1:00", "11:00"],
            img: "clock",
            x: "1 + 12 = [13].",
          },
          {
            type: "mc",
            q: "[6:00 p.m.] is …",
            opts: ["18:00", "6:00", "16:00"],
            img: "clock",
            x: "6 + 12 = [18].",
          },
          {
            type: "mc",
            q: "[6:00 a.m.] is …",
            opts: ["06:00", "18:00", "12:00"],
            img: "clock",
            x: "a.m.: the number stays the [same].",
          },
          {
            type: "mc",
            q: "[9:00 p.m.] is …",
            opts: ["21:00", "9:00", "19:00"],
            img: "clock",
            x: "9 + 12 = [21].",
          },
          {
            type: "mc",
            q: "[Midnight] is …",
            opts: ["00:00", "12:00", "18:00"],
            img: "clock",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "The chat, the time",
        ic: "🔢",
        items: [
          {
            type: "order",
            t: "[Talk] with the Cat",
            steps: [
              { say: "Click the green flag.", e: "🚩" },
              { say: "The Cat asks your name.", e: "❓" },
              { say: "Type your name.", e: "⌨️" },
              { say: "Press Enter.", e: "↩️" },
              { say: "The Cat says Hi to you.", e: "👋" },
            ],
          },
          {
            type: "order",
            t: "The program [What time is it?]",
            steps: [
              { say: "Start.", e: "🚩" },
              { say: "Ask: What time is it?", e: "🕛" },
              { say: "Check: is the time less than 12?", e: "⚖️" },
              { say: "Say: Good morning world!", e: "🌅" },
            ],
          },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Scratch",
        en: "Three small tasks",
        ic: "🐱",
        items: [
          {
            type: "sim",
            q: "Change the question. The Cat asks: [How old are you?] Then run it.",
            start: cat("sensing", [
              ["flag"],
              ["ask", "What's your name?"],
              ["sayfor", ["answer"], 2],
            ]),
            steps: [
              type(
                "sc:i:ask1:0",
                "How old are you?",
                "Click the white box. Type [How old are you?]",
              ),
              ...answer("9"),
              look("The Cat says your [answer]."),
            ],
          },
          {
            type: "sim",
            q: "The condition is [missing]. Is the answer less than 12?",
            start: cat("operators", [
              ...TIME,
              ["if", null, [["say", MORNING]]],
            ]),
            steps: [
              drag(
                "sc:p:lt",
                "sc:q:if1:0",
                "Drag the [<] block into the empty place.",
              ),
              type("sc:i:lt1:1", "12", "Click [50] and type [12]."),
              click("sc:cat:sensing", "Click [Sensing]."),
              drag(
                "sc:p:answer",
                "sc:i:lt1:0",
                "Drag [answer] into the first white box.",
              ),
            ],
          },
          {
            type: "sim",
            q: "Test the program: the answer is [21].",
            start: cat("events", [...TIME, BEFORE, AFTER]),
            steps: [
              ...answer("21"),
              look("21 is greater than 12: [Good afternoon world!]"),
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "think",
        t: "Think and answer",
        en: "The answers 10 and 12",
        ic: "💭",
        from: "Book pp. 257–258",
        keep: true,
        items: [
          // our answers: the book asks, it has no key (unverified)
          {
            type: "mc",
            q: "If you answer [10], will the condition be true or false?",
            opts: ["true", "false"],
            img: "morning",
            x: "10 is [less] than 12.",
          },
          {
            type: "mc",
            q: "What will happen if your answer is exactly [12]?",
            opts: [
              "The Cat says nothing.",
              "The Cat says: Good morning world!",
              "The Cat says: Good afternoon world!",
            ],
            img: "script2",
            x: "12 is not less than 12, and not greater than 12.",
          },
          {
            type: "open",
            q: "Which blocks make the script work for an answer of [12]?",
            a: "One more [if then] block with the [=] block: if [answer = 12] then say [Good afternoon world!]",
            img: "alarm",
          },
        ],
      },
      {
        k: "table1",
        t: "Test table: the time",
        en: "Good morning or good afternoon?",
        ic: "🕛",
        from: "Book p. 258 · Test table",
        keep: true,
        items: [
          // no key in the book (unverified); 12 is after the new block is added
          says("script2", 5, MORNING, AFTERNOON, "5 is [less] than 12."),
          says("script2", 13, AFTERNOON, MORNING, "13 is [greater] than 12."),
          says("script2", 21, AFTERNOON, MORNING, "21 is [greater] than 12."),
          says("script2", 11, MORNING, AFTERNOON, "11 is [less] than 12."),
          {
            type: "mc",
            q: "You added a block: if answer [= 12]. The answer is [12]. What does the Cat say?",
            opts: [AFTERNOON, MORNING, "Nothing"],
            img: "alarm",
            x: "12:00 is midday. The [afternoon] starts.",
          },
        ],
      },
      {
        k: "tf1",
        t: "True or false",
        en: "Hands on! 1.2–1.8",
        ic: "✅",
        from: "Book p. 259 · Hands on! 1.2–1.8",
        keep: true,
        items: [
          // unverified: no key in the book. 1.1 did not load (TODO.md)
          {
            type: "tf",
            q: "You can use multiple [if then] blocks to check different conditions in a Scratch script.",
            a: true,
            img: "script2",
          },
          {
            type: "tf",
            q: "The [ask and wait] block is found in the [Looks] block category with the say block.",
            a: false,
            img: "ask",
            x: "It is in [Sensing].",
          },
          {
            type: "tf",
            q: "The [ask and wait] block makes a sprite ask [another sprite] a question.",
            a: false,
            img: "typeans",
            x: "The sprite asks the [user]: you.",
          },
          {
            type: "tf",
            q: "If the condition in an [if then] block is [true], the blocks inside will run.",
            a: true,
            img: "if",
          },
          {
            type: "tf",
            q: "The three [conditional operator] blocks are found in the green [Operators] block category.",
            a: true,
            img: "condops",
          },
          {
            type: "tf",
            q: "You [cannot] use the [join] block to combine a number and text.",
            a: false,
            img: "join",
            x: "[join] works with numbers and text.",
          },
          {
            type: "tf",
            q: "If the condition in an [if then] block is [false], the blocks inside will [not] run.",
            a: true,
            img: "if",
          },
        ],
      },
      {
        k: "ops",
        t: "What does this block do?",
        en: "Hands on! 2.1, 2.3",
        ic: "🟩",
        from: "Book p. 259 · Hands on! 2.1, 2.3",
        keep: true,
        // unverified: no key in the book. 2.2 did not load (TODO.md)
        items: [operator("eq"), operator("lt")],
      },
      {
        k: "dialog",
        t: "Write the dialog",
        en: "Hands on! 3",
        ic: "💬",
        from: "Book p. 260 · Hands on! 3",
        keep: true,
        items: [
          // the Cat's words are in the script (Figure 6.3.19); the user's answers are ours
          {
            type: "mc",
            q: "Cat: What's your name? You: [Alex]. What does the Cat say?",
            opts: [
              "Hi Alex",
              "What's your name?",
              "Alex is a really nice place!",
            ],
            img: "dialog",
          },
          {
            type: "mc",
            q: "What does the Cat ask [next]?",
            opts: [
              "What country do you live in?",
              "What time is it?",
              "How old are you?",
            ],
            img: "dialog",
          },
          {
            type: "mc",
            q: "You: [Egypt]. What does the Cat say?",
            opts: ["Egypt is a really nice place!", "Hi Egypt", "Hi Alex"],
            img: "dialog",
            x: "[answer] saves only the [last] answer.",
          },
          {
            type: "open",
            q: "Now read the whole [dialog]. Write your own in your notebook.",
            a: "Cat: What's your name? You: [Alex]. Cat: Hi [Alex]. Cat: What country do you live in? You: [Egypt]. Cat: [Egypt] is a really nice place!",
            img: "dialog",
          },
          {
            type: "sim",
            q: "Check it in Scratch: talk with the Cat.",
            start: cat("sensing", CHAT),
            steps: [
              FLAG,
              type("sc:ans", "Alex", "Type the name: [Alex]."),
              ENTER,
              look("The Cat says [Hi Alex]. Wait for the next question.", 2600),
              type("sc:ans", "Egypt", "Type the country: [Egypt]."),
              ENTER,
              look("The Cat says: [Egypt is a really nice place!]", 1500),
            ],
          },
        ],
      },
      {
        k: "weather",
        t: "Hot or cold?",
        en: "Hands on! 4.1–4.2",
        ic: "🌡️",
        from: "Book pp. 261–262 · Hands on! 4.1–4.2",
        keep: true,
        items: [
          // unverified: model answers, ours. The flowchart is drawn in the notebook
          {
            type: "order",
            t: "4.1 The [flowchart] of the temperature program",
            steps: [
              { say: "Start.", e: "🚩" },
              { say: "Ask: What's the temperature?", e: "🌡️" },
              { say: "Check: is it less than 25?", e: "⚖️" },
              {
                say: "Say: The weather is cold, or: The weather is hot.",
                e: "💬",
              },
              { say: "End.", e: "🏁" },
            ],
          },
          {
            type: "open",
            q: "4.1 Draw the [flowchart] in your notebook.",
            a: "[Oval]: Start. [Parallelogram]: What's the temperature? [Diamond]: If temperature < 25? [True]: Cat says, The weather is cold. [False]: Cat says, The weather is hot. [Oval]: End.",
            img: "flow2",
          },
          {
            type: "sim",
            q: "4.2 Fill in the [missing] blocks. Less than 25: cold. Greater than 25: hot.",
            start: cat("sensing", [
              ...TEMP,
              ["if", ["lt", "", 25], [["sayfor", COLD, 2]]],
              ["if", ["gt", ["answer"], ""], [["sayfor", "", 2]]],
            ]),
            steps: [
              drag(
                "sc:p:answer",
                "sc:i:lt1:0",
                "Drag [answer] into the empty box before [<].",
              ),
              type("sc:i:gt1:1", "25", "Type [25] in the box after [>]."),
              type("sc:i:sayfor2:0", HOT, "Type [The weather is hot.]"),
              ...answer("30"),
              look("30 is greater than 25: [The weather is hot.]", 1500),
            ],
          },
        ],
      },
      {
        k: "table2",
        t: "Test table: the temperature",
        en: "Hands on! 4.3",
        ic: "☀️",
        from: "Book p. 262 · Hands on! 4.3",
        keep: true,
        items: [
          // unverified: no key in the book, the answers are from the script
          says("temp", 5, COLD, HOT, "5 is [less] than 25."),
          says("temp", 43, HOT, COLD, "43 is [greater] than 25."),
          says("temp", 27, HOT, COLD, "27 is [greater] than 25."),
          says("temp", 24, COLD, HOT, "24 is [less] than 25."),
          {
            type: "sim",
            q: "Try it in Scratch: the temperature is [5].",
            start: cat("events", [...TEMP, IFCOLD, IFHOT]),
            steps: [
              ...answer("5"),
              look("5 is less than 25: [The weather is cold.]", 1500),
            ],
          },
        ],
      },
    ],
  };
})();
