// Computer · Grade 4 · Unit 6 · Lesson 4 « Movement in Scratch » (book pages 263–271), the unit project « The fish catcher game »
// and Reflect (pp. 272–275), Discover more (p. 276) and the unit's Wrap up: the new skills and the Key Terms (p. 277).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-scratch.js): Mini Scratch.
// Source: the e-book page screenshots chapter-6/0045_page-45.png, 0046_page-46.png and 0047_page-47.png (pictures cut from them).
// How-to's: the blue box « To create your project » (p. 264), Figures 6.4.3, 6.4.4, 6.4.5B, 6.4.9, the bounce program of p. 265 and
// « up and down » of p. 269 (the book asks for it, it does not show the script).
// Book mistakes fixed: Figures 6.4.1 (forever) and 6.4.2 (stop) are printed as 6.3.1 and 6.3.2; « Look » in Figure 6.4.11 is « Looks ».
// Not in the screenshot (it did not load, TODO.md): Reflect 2 of the project.
// No key for Hands on 1–4, the project and the Key Terms (// unverified).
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
  const STOP = click("sc:stop", "Click the [stop] sign.");
  // the on-screen arrow keys of Mini Scratch
  const press = (key, say) => click(`sc:kb:${key} arrow`, say);
  // Mini Scratch with the mouse on the Light backdrop and one script
  const mouse = (category, script, zoom) => ({
    app: "scratch",
    sc: {
      backdrop: "Light",
      cat: category,
      zoom: zoom || 1,
      sprites: [{ lib: "Mouse1", scripts: script ? [script] : [] }],
    },
  });

  const MOVE = ["move", 10];
  const EDGE = ["bounce"];
  // if key … pressed? then point, move, bounce, next costume (Figure 6.4.9)
  const onKey = (key, dir) => [
    "if",
    ["key", key],
    [["point", dir], MOVE, EDGE, ["next"]],
  ];
  const RIGHT = onKey("right arrow", 90);
  const LEFT = onKey("left arrow", -90);
  const UP = onKey("up arrow", 0);
  const DOWN = onKey("down arrow", 180);
  // a new « if key pressed » that is not finished: still space and 90
  const EMPTY = onKey("space", 90);
  const loop = (...blocks) => [["flag"], ["forever", blocks]];

  // the project: the diver and the fish under the water
  const go = (cond, dir) => ["if", cond, [["point", dir], MOVE, EDGE]];
  const arrow = (key) => ["key", `${key} arrow`];
  const DIVER = loop(
    go(arrow("down"), 180),
    go(arrow("up"), 0),
    go(arrow("left"), -90),
    go(arrow("right"), 90),
  );
  const swim = (steps, ...more) => [
    ["flag"],
    ["show"],
    ["point", 45],
    ["forever", [["move", steps], EDGE, ...more]],
  ];
  const CATCH = ["if", ["touching", "Diver1"], [["hide"]]];
  const sea = (category, sel, diver, fish) => ({
    app: "scratch",
    sc: {
      title: "Underwater game",
      backdrop: "Underwater 1",
      cat: category,
      sel,
      sprites: [
        { lib: "Diver1", x: -120, y: -90, size: 70, scripts: [diver] },
        { lib: "Fish", x: 130, y: 90, size: 70, scripts: [fish] },
      ],
    },
  });

  // which way does the sprite go?
  const way = (e, n, others) => ({
    type: "mc",
    q: "Which number points the sprite [this way]?",
    opts: [String(n), ...others.map(String)],
    vis: { kind: "emoji", e },
  });
  // a Key Term of the Wrap up
  const term = (q, right, wrong, img) => ({
    type: "mc",
    q,
    opts: [right, ...wrong],
    img,
  });

  window.LESSON = {
    n: 4,
    grade: 4,
    title: "Movement in Scratch",
    unit: "Unit 6 · Lesson 4",
    book: "Book pages 263–277",
    cover: "cover",
    question: {
      q: "Can you think of something that repeats [forever] in the real world?",
      // unverified: our answer
      a: "[Day] and [night]! The Sun comes up every morning, again and again. It never stops.",
      img: "forever",
    },
    words: [
      { w: "Loop", m: "blocks that repeat" },
      { w: "Forever", m: "again and again, it never ends" },
      { w: "Infinite", m: "with no end" },
      { w: "Edge", m: "the side of the stage" },
      { w: "Bounce", m: "hit the edge and go back" },
      { w: "Direction", m: "the way the sprite looks and moves" },
      { w: "Degrees", m: "the numbers for turning, in a circle" },
      { w: "Event", m: "something you do: click, move the mouse, press a key" },
    ],

    ideas: [
      {
        t: "Loops",
        lines: [
          "Sometimes the same blocks must run [many times].",
          "We put them in a [loop].",
        ],
        img: "control",
        howto: "forever",
      },
      {
        t: "Three loop blocks",
        lines: [
          "[repeat] runs a number of times. [forever] never ends.",
          "[repeat until] runs until something is true.",
        ],
        vis: { kind: "emoji", e: "🔟 ♾️ 🎯" },
      },
      {
        t: "The forever block",
        lines: [
          "The blocks inside run again and again, [forever].",
          "This is an [infinite] loop.",
        ],
        img: "forever",
        howto: "forever",
      },
      {
        t: "No bump at the bottom",
        lines: [
          "Look at the bottom of [forever]: it is flat.",
          "No block goes under it, because it [never ends].",
        ],
        img: "forever",
      },
      {
        t: "Stop a forever loop",
        lines: [
          "Click the red [stop] sign.",
          "Or use the [stop all] block in the script.",
        ],
        img: "stopall",
        howto: "forever",
      },
      {
        t: "Control blocks",
        lines: [
          "[forever] and [stop all] are orange [Control] blocks.",
          "They control how the script runs.",
        ],
        img: "control",
      },
      {
        t: "When do we need it?",
        lines: [
          "A sprite moves and does [not stop].",
          "Many games use an infinite loop.",
        ],
        img: "girl",
        howto: "project",
      },
      {
        t: "Move one time",
        lines: [
          "Click the flag. The mouse moves [10 steps].",
          "Then it [stops].",
        ],
        img: "move10",
        howto: "move",
      },
      {
        t: "Move forever",
        lines: [
          "Put [move] inside [forever].",
          "The mouse goes on and on, [out] of the stage.",
        ],
        img: "moveforever",
        howto: "forever",
      },
      {
        t: "Don't go away!",
        lines: [
          "We want the mouse to [stay] on the stage.",
          "Let's [change] the script.",
        ],
        img: "boy",
        howto: "bounce",
      },
      {
        t: "Turn at the edge",
        lines: [
          "The mouse comes to the [edge]. It turns.",
          "It goes to the other side. It turns [again].",
        ],
        img: "boy2",
        howto: "bounce",
      },
      {
        t: "if on edge, bounce",
        lines: [
          "Is the sprite at the edge? It [turns] and goes back.",
          "It is a blue [Motion] block.",
        ],
        img: "bounce",
        howto: "bounce",
      },
      {
        t: "Right and left",
        lines: [
          "[move], then [if on edge, bounce], inside [forever].",
          "The mouse runs right and left.",
        ],
        img: "edge",
        howto: "bounce",
      },
      {
        t: "point in direction",
        lines: [
          "This block [turns] the sprite.",
          "Type a number, or choose an [arrow]. At first it is [90].",
        ],
        img: "point",
        howto: "around",
      },
      {
        t: "Which numbers?",
        lines: ["Type a number between [-180] and [180]."],
        img: "lisa",
      },
      {
        t: "Four directions",
        lines: ["Up is [0]. Down is [180].", "Right is [90]. Left is [-90]."],
        img: "four",
        howto: "updown",
      },
      {
        t: "The circle",
        lines: [
          "The right half: from [1] to [179].",
          "The left half has a minus: from [-1] to [-179].",
        ],
        img: "circle",
      },
      {
        t: "All around the stage",
        lines: [
          "First [point in direction 45]. Then the loop.",
          "The mouse goes [everywhere] on the stage.",
        ],
        img: "around",
        howto: "around",
      },
      {
        t: "Events",
        lines: [
          "You click, move the mouse, or press a key. This is an [event].",
          "The computer gets a [signal]. Then it does a job.",
        ],
        img: "keyboard",
      },
      {
        t: "key pressed?",
        lines: [
          "This block asks: is the key [pressed] now?",
          "Yes: [true]. No: [false].",
        ],
        img: "keypressed",
        howto: "keys",
      },
      {
        t: "A Sensing block",
        lines: [
          "[key pressed?] is a light blue [Sensing] block.",
          "Click the small arrow to choose the [key].",
        ],
        img: "sensing",
        howto: "keys",
      },
      {
        t: "Smart Tip: the arrow keys",
        lines: [
          "In games, we often use the four [arrow keys].",
          "They move the sprite in different [directions].",
        ],
        img: "arrows",
        howto: "keys",
      },
      {
        t: "You move the mouse!",
        lines: [
          "Press [→]: the mouse goes right. Press [←]: it goes left.",
          "One [if then] block for each key.",
        ],
        img: "rightleft",
        howto: "left",
      },
      {
        t: "Project: the fish catcher game",
        lines: [
          "You move the [diver] with the arrow keys.",
          "[Catch] the fish!",
        ],
        img: "game",
      },
      {
        t: "Discover more: Hopscotch",
        lines: [
          "[Hopscotch] is an app for the iPad.",
          "You make scripts and play them on other devices.",
        ],
        img: "hopscotch",
      },
      {
        t: "Discover more: mBlock",
        lines: [
          "[mBlock] is an app to learn to code.",
          "It works on [Android] and [Apple] devices.",
        ],
        img: "mblock",
      },
      {
        t: "My new skills: programs",
        lines: [
          "I know what a [programmer] does. I know the [steps] to make a program.",
          "I can plan with a [flowchart]. I can find and fix [bugs].",
        ],
        img: "../lesson-1/cover",
      },
      {
        t: "My new skills: Scratch",
        lines: [
          "I can use [costumes], [scripts], [conditions], [loops] and [events].",
          "I can work in a [team].",
        ],
        img: "../lesson-2/cover",
      },
    ],

    howto: [
      {
        k: "project",
        t: "Create your project",
        code: "To create your project",
        ic: "🐭",
        img: "cover",
        start: { app: "scratch" },
        steps: [
          click("sc:file", "Click [File]."),
          click("sc:new", "Click [New]. A new project opens."),
          click("sc:s:Sprite1", "Click the [Cat]."),
          click("sc:del", "Click the [Delete] icon."),
          click("sc:addsprite", "Click [Choose a Sprite]."),
          click("sc:l:Mouse1", "Click [Mouse1]."),
          click("sc:addback", "Click [Choose a Backdrop]."),
          click("sc:l:Light", "Click [Light]."),
          look("The [mouse] is on the stage. It is ready to move."),
        ],
      },
      {
        k: "move",
        t: "Move 10 steps",
        code: "Figure 6.4.3",
        ic: "👣",
        img: "move10",
        start: mouse("events"),
        steps: [
          drag(
            "sc:p:flag",
            "sc:area",
            "Drag [when flag clicked] into the script area.",
          ),
          click("sc:cat:motion", "Click [Motion]."),
          drag("sc:p:move", "sc:b:flag1", "Drag [move 10 steps] under it."),
          FLAG,
          look("The mouse moves 10 steps and [stops]."),
        ],
      },
      {
        k: "forever",
        t: "Move forever",
        code: "Figure 6.4.4",
        ic: "♾️",
        img: "moveforever",
        start: mouse("control", [["flag"]]),
        steps: [
          drag("sc:p:forever", "sc:b:flag1", "Drag [forever] under the flag."),
          click("sc:cat:motion", "Click [Motion]."),
          drag("sc:p:move", "sc:in:forever1", "Drag [move] inside [forever]."),
          FLAG,
          look("The mouse does [not] stop. It goes away!", 1800),
          STOP,
        ],
      },
      {
        k: "bounce",
        t: "Bounce at the edge",
        code: "Page 265",
        ic: "↔️",
        img: "edge",
        start: mouse("motion", loop(MOVE)),
        steps: [
          drag(
            "sc:p:bounce",
            "sc:b:move1",
            "Drag [if on edge, bounce] under [move], inside the loop.",
          ),
          FLAG,
          look("The mouse comes to the edge and [turns back].", 3000),
          STOP,
        ],
      },
      {
        k: "around",
        t: "Move all around the stage",
        code: "Figure 6.4.5B",
        ic: "🔀",
        img: "around",
        start: mouse("motion", loop(MOVE, EDGE)),
        steps: [
          drag(
            "sc:p:point",
            "sc:b:flag1",
            "Drag [point in direction] under the flag, before [forever].",
          ),
          type("sc:i:point1:0", "45", "Click [90] and type [45]."),
          FLAG,
          look("The mouse goes [all around] the stage.", 3500),
          STOP,
        ],
      },
      {
        k: "keys",
        t: "Move right with the arrow key",
        code: "Figure 6.4.9 · right",
        ic: "➡️",
        img: "rightleft",
        start: mouse("control", loop()),
        steps: [
          drag("sc:p:if", "sc:in:forever1", "Drag [if then] inside [forever]."),
          click("sc:cat:sensing", "Click [Sensing]."),
          drag(
            "sc:p:key",
            "sc:q:if1:0",
            "Drag [key pressed?] into the empty place, after [if].",
          ),
          click("sc:m:key1:0", "Click [space] on the block."),
          click("sc:o:right arrow", "Choose [right arrow]."),
          click("sc:cat:motion", "Click [Motion]."),
          drag(
            "sc:p:point",
            "sc:in:if1",
            "Drag [point in direction 90] inside [if then].",
          ),
          drag("sc:p:move", "sc:b:point1", "Drag [move] under it."),
          drag(
            "sc:p:bounce",
            "sc:b:move1",
            "Drag [if on edge, bounce] under it.",
          ),
          click("sc:cat:looks", "Click [Looks]."),
          drag("sc:p:next", "sc:b:bounce1", "Drag [next costume] under it."),
          FLAG,
          press("right", "Tap the [→] key next to the script."),
          look("The mouse goes [right]."),
          STOP,
        ],
      },
      {
        k: "left",
        t: "Move left with the arrow key",
        code: "Figure 6.4.9 · left",
        ic: "⬅️",
        img: "rightleft",
        start: mouse("sensing", loop(RIGHT, EMPTY), 0.88),
        steps: [
          click("sc:m:key2:0", "Click [space] on the second [if then]."),
          click("sc:o:left arrow", "Choose [left arrow]."),
          click(
            "sc:m:point2:1",
            "Click the small arrow next to the second [90].",
          ),
          click("sc:o:-90", "Choose [-90]: left."),
          FLAG,
          press("right", "Tap [→]."),
          look("The mouse goes [right]."),
          press("left", "Tap [←]."),
          look("The mouse turns and goes [left]."),
          STOP,
        ],
      },
      {
        k: "updown",
        t: "Move up and down",
        code: "Page 269",
        ic: "↕️",
        img: "four",
        // the two new blocks come first, so they are both seen; right and left are under them (the order changes nothing)
        start: mouse("sensing", loop(EMPTY, EMPTY, RIGHT, LEFT), 0.88),
        steps: [
          click("sc:m:key1:0", "Click [space] on the first [if then]."),
          click("sc:o:up arrow", "Choose [up arrow]."),
          click(
            "sc:m:point1:1",
            "Click the small arrow next to the first [90].",
          ),
          click("sc:o:0", "Choose [0]: up."),
          click("sc:m:key2:0", "Click [space] on the second [if then]."),
          click("sc:o:down arrow", "Choose [down arrow]."),
          click(
            "sc:m:point2:1",
            "Click the small arrow next to the second [90].",
          ),
          click("sc:o:180", "Choose [180]: down."),
          FLAG,
          press("up", "Tap [↑]. The mouse goes up."),
          press("down", "Tap [↓]. The mouse goes down."),
          look("Now you move the mouse in [four] directions!"),
          STOP,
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
            q: "Runs the blocks inside again and again. It [never ends].",
            opts: ["forever", "repeat 10", "if then"],
            oi: ["btn:scratch:forever", "btn:scratch:repeat", "btn:scratch:if"],
          },
          {
            type: "mc",
            q: "Runs the blocks inside [10 times].",
            opts: ["repeat 10", "forever", "wait"],
            oi: [
              "btn:scratch:repeat",
              "btn:scratch:forever",
              "btn:scratch:wait",
            ],
          },
          {
            type: "mc",
            q: "The sprite [turns back] at the edge of the stage.",
            opts: ["if on edge, bounce", "move", "stop all"],
            oi: ["btn:scratch:bounce", "btn:scratch:move", "btn:scratch:stop"],
          },
          {
            type: "mc",
            q: "[Turns] the sprite to a direction.",
            opts: ["point in direction", "move", "next costume"],
            oi: ["btn:scratch:point", "btn:scratch:move", "btn:scratch:next"],
          },
          {
            type: "mc",
            q: "Checks if a [key] is pressed.",
            opts: ["key pressed?", "answer", "touching?"],
            oi: [
              "btn:scratch:key",
              "btn:scratch:answer",
              "btn:scratch:touching",
            ],
          },
          {
            type: "mc",
            q: "[Stops] all the scripts.",
            opts: ["stop all", "forever", "wait"],
            oi: ["btn:scratch:stop", "btn:scratch:forever", "btn:scratch:wait"],
          },
        ],
      },
      {
        k: "dir",
        t: "Which direction?",
        en: "0, 90, 180, -90",
        ic: "🧭",
        items: [
          way("⬆️", 0, [90, 180]),
          way("➡️", 90, [-90, 0]),
          way("⬇️", 180, [0, 90]),
          way("⬅️", -90, [90, 180]),
          way("↗️", 45, [-45, 135]),
          way("↙️", -135, [135, -45]),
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
            q: "Where is [forever]?",
            opts: ["Control", "Motion", "Looks"],
            icon: "btn:scratch:forever",
          },
          {
            type: "mc",
            q: "Where is [if on edge, bounce]?",
            opts: ["Motion", "Sensing", "Control"],
            icon: "btn:scratch:bounce",
          },
          {
            type: "mc",
            q: "Where is [point in direction]?",
            opts: ["Motion", "Looks", "Events"],
            icon: "btn:scratch:point",
          },
          {
            type: "mc",
            q: "Where is [key pressed?]",
            opts: ["Sensing", "Events", "Operators"],
            icon: "btn:scratch:key",
          },
          {
            type: "mc",
            q: "Where is [stop all]?",
            opts: ["Control", "Sensing", "Motion"],
            icon: "btn:scratch:stop",
          },
          {
            type: "mc",
            q: "Where is [next costume]?",
            opts: ["Looks", "Motion", "Control"],
            icon: "btn:scratch:next",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Loops, edges and keys",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "A [forever] loop stops after 10 times.",
            a: false,
            img: "forever",
            x: "It [never] ends.",
          },
          {
            type: "tf",
            q: "The [stop] sign stops a forever loop.",
            a: true,
            icon: "btn:scratch:stopsign",
          },
          {
            type: "tf",
            q: "You can put a block [under] forever.",
            a: false,
            img: "forever",
            x: "The bottom is flat. It never ends.",
          },
          {
            type: "tf",
            q: "With [if on edge, bounce], the mouse stays on the stage.",
            a: true,
            img: "edge",
          },
          {
            type: "tf",
            q: "Pressing a key is an [event].",
            a: true,
            img: "keyboard",
          },
          {
            type: "tf",
            q: "You can use only [one] if then block in a script.",
            a: false,
            img: "rightleft",
            x: "You can use [many].",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "The project, the bounce",
        ic: "🔢",
        items: [
          {
            type: "order",
            t: "Create the [mouse] project",
            steps: [
              { say: "Open a new project.", e: "📄" },
              { say: "Delete the Cat.", e: "🗑️" },
              { say: "Add the Mouse1 sprite.", e: "🐭" },
              { say: "Add the Light backdrop.", e: "🖼️" },
              { say: "Make the script and run it.", e: "🚩" },
            ],
          },
          {
            type: "order",
            t: "The mouse [bounces]",
            steps: [
              { say: "Click the green flag.", e: "🚩" },
              { say: "The mouse moves to the right.", e: "➡️" },
              { say: "It comes to the edge.", e: "🧱" },
              { say: "It turns and moves to the left.", e: "⬅️" },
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
            q: "The mouse is too [fast]. Make it slow: 3 steps.",
            start: mouse("motion", loop(MOVE, EDGE)),
            steps: [
              type("sc:i:move1:0", "3", "Click [10] and type [3]."),
              FLAG,
              look("The mouse is [slow] now.", 2000),
              STOP,
            ],
          },
          {
            type: "sim",
            q: "The mouse goes [up and down], not right and left.",
            start: mouse("motion", loop(MOVE, EDGE)),
            steps: [
              drag(
                "sc:p:point",
                "sc:b:flag1",
                "Drag [point in direction] under the flag.",
              ),
              click("sc:m:point1:1", "Click the small arrow next to [90]."),
              click("sc:o:0", "Choose [0]: up."),
              FLAG,
              look("The mouse goes [up and down].", 2500),
              STOP,
            ],
          },
          {
            type: "sim",
            q: "Find the [bug]: press ←, and the mouse goes right. Fix it.",
            start: mouse("motion", loop(onKey("left arrow", 90))),
            steps: [
              FLAG,
              press("left", "Tap [←]. The mouse goes the wrong way!"),
              click("sc:m:point1:1", "Click the small arrow next to [90]."),
              click("sc:o:-90", "Choose [-90]: left."),
              press("left", "Tap [←] again."),
              look("The mouse goes [left]. The bug is fixed!"),
              STOP,
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "choose",
        t: "Choose the best answer",
        en: "Hands on! 1.1–1.3",
        ic: "☑️",
        from: "Book p. 270 · Hands on! 1.1–1.3",
        keep: true,
        items: [
          // unverified: no key in the book
          {
            type: "mc",
            q: "Which block do you use for an [infinite] loop?",
            opts: ["forever ( )", "repeat ( )", "repeat (forever)"],
            img: "control",
          },
          {
            type: "mc",
            q: "Which keys are typically used to move the sprite in different [directions]?",
            opts: [
              "The arrow keys",
              "The A, B, C, D keys",
              "The 1, 2, 3, 4 keys",
            ],
            img: "keyboard",
          },
          {
            type: "mc",
            q: "The value that you can type into the [point in direction ( )] block is between:",
            opts: [
              "-180 and 180 degrees.",
              "0 and 360 degrees.",
              "90 and -90 degrees.",
            ],
            img: "point",
          },
        ],
      },
      {
        k: "diff",
        t: "repeat or forever?",
        en: "Hands on! 2",
        ic: "🔁",
        from: "Book p. 270 · Hands on! 2",
        keep: true,
        items: [
          // unverified: our model answer; the two questions before it help to find it
          {
            type: "mc",
            q: "Which loop [stops] by itself?",
            opts: ["repeat 10", "forever"],
            oi: ["btn:scratch:repeat", "btn:scratch:forever"],
          },
          {
            type: "mc",
            q: "Which loop runs until you click [stop]?",
            opts: ["forever", "repeat 10"],
            oi: ["btn:scratch:forever", "btn:scratch:repeat"],
          },
          {
            type: "open",
            q: "What is the difference between a [repeat] and a [forever] loop?",
            a: "[repeat] runs the blocks a number of times, and then it stops. [forever] never ends: you must click the [stop] sign.",
            img: "control",
          },
        ],
      },
      {
        k: "circles",
        t: "Circle of my Scratch blocks",
        en: "Hands on! 3",
        ic: "🎯",
        from: "Book p. 271 · Hands on! 3",
        keep: true,
        // unverified: the blocks are ours, from the lessons of the unit
        items: [
          {
            type: "multi",
            q: "Which blocks go in the purple [Looks] circle?",
            opts: [
              { t: "say", img: "say", ok: true },
              { t: "next costume", img: "../lesson-2/nextc", ok: true },
              { t: "wait", img: "wait" },
              { t: "join", img: "../lesson-3/join" },
            ],
          },
          {
            type: "multi",
            q: "Which blocks go in the orange [Control] circle?",
            opts: [
              { t: "wait", img: "wait", ok: true },
              { t: "forever", img: "forever", ok: true },
              { t: "if then", img: "ifthen", ok: true },
              { t: "say", img: "say" },
              { t: "answer", img: "../lesson-3/answer" },
            ],
          },
          {
            type: "multi",
            q: "Which blocks go in the light blue [Sensing] circle?",
            opts: [
              { t: "ask and wait", img: "../lesson-3/ask", ok: true },
              { t: "answer", img: "../lesson-3/answer", ok: true },
              { t: "key pressed?", img: "keyblock", ok: true },
              { t: "repeat", img: "repeat" },
              { t: "join", img: "../lesson-3/join" },
            ],
          },
          {
            type: "multi",
            q: "Which blocks go in the green [Operators] circle?",
            opts: [
              { t: "join", img: "../lesson-3/join", ok: true },
              { t: "greater than >", img: "../lesson-3/gt", ok: true },
              { t: "equal to =", img: "../lesson-3/eq", ok: true },
              { t: "forever", img: "forever" },
              { t: "next costume", img: "../lesson-2/nextc" },
            ],
          },
          {
            type: "open",
            q: "Draw the circles in your notebook. Write the [blocks] you remember.",
            a: "[Looks]: say, next costume. [Control]: wait, repeat, forever, if then. [Sensing]: ask and wait, answer, key pressed? [Operators]: join, >, <, =",
            img: "circles",
          },
        ],
      },
      {
        k: "team",
        t: "Your own moving sprite",
        en: "Hands on! 4",
        ic: "🎮",
        from: "Book p. 271 · Hands on! 4",
        keep: true,
        items: [
          // unverified: the book lets the team choose; the octopus and its backdrop are our example
          {
            type: "sim",
            q: "Move the [octopus] with the keys. Add a backdrop and finish the script.",
            start: {
              app: "scratch",
              sc: {
                cat: "sensing",
                sprites: [
                  {
                    lib: "Octopus",
                    size: 70,
                    scripts: [loop(EMPTY, DOWN, RIGHT, LEFT)],
                  },
                ],
              },
            },
            steps: [
              click("sc:addback", "Click [Choose a Backdrop]."),
              click("sc:l:Underwater 1", "Click [Underwater 1]."),
              click("sc:m:key1:0", "Click [space] on the first [if then]."),
              click("sc:o:up arrow", "Choose [up arrow]."),
              click(
                "sc:m:point1:1",
                "Click the small arrow next to the first [90].",
              ),
              click("sc:o:0", "Choose [0]: up."),
              FLAG,
              press("up", "Test it: tap [↑]."),
              press("right", "Tap [→]."),
              press("down", "Tap [↓]."),
              press("left", "Tap [←]."),
              look("It works! The octopus [swims] in four directions."),
              STOP,
            ],
          },
          {
            type: "open",
            q: "Who does what in your [team]?",
            a: "[Designer]: chooses the sprite and the backdrop. [Programmer]: makes the script. [Tester]: presses all the keys. [Facilitator]: helps the team.",
            img: "../lesson-1/cover",
          },
        ],
      },
      {
        k: "project",
        t: "The fish catcher game",
        en: "Project, steps 1–4",
        ic: "🤿",
        from: "Book pp. 272–274 · Project",
        keep: true,
        items: [
          // unverified: the book gives the tasks, not the scripts; the texts and the scripts are ours
          {
            type: "open",
            q: "1. Describe the [problem].",
            a: "I want a game under the water. I move the [diver] with the arrow keys. The diver must [catch] the fish.",
            img: "game",
          },
          {
            type: "order",
            t: "2. The [algorithm] of the diver",
            steps: [
              { say: "Start.", e: "🚩" },
              { say: "Check: is an arrow key pressed?", e: "⌨️" },
              { say: "Turn to the direction of the key.", e: "🧭" },
              { say: "Move 10 steps.", e: "🤿" },
              { say: "Go back and check again, forever.", e: "♾️" },
            ],
          },
          {
            type: "open",
            q: "3. Draw the [flowchart] of the fish in your notebook.",
            a: "[Oval]: Start. [Rectangle]: Move 5 steps. If on edge, bounce. [Diamond]: Touching the diver? [False]: go back to Move. [True]: Hide. [Oval]: End.",
            img: "game",
          },
          {
            type: "sim",
            q: "4. Create the project [Underwater game]: a diver, a fish and a backdrop.",
            start: { app: "scratch" },
            steps: [
              type(
                "sc:title",
                "Underwater game",
                "Type the name: [Underwater game].",
              ),
              click("sc:s:Sprite1", "Click the [Cat]."),
              click("sc:del", "Click the [Delete] icon."),
              click("sc:addsprite", "Click [Choose a Sprite]."),
              click("sc:l:Diver1", "Click [Diver1]."),
              click("sc:addsprite", "Click [Choose a Sprite] again."),
              click("sc:l:Fish", "Click [Fish]."),
              click("sc:addback", "Click [Choose a Backdrop]."),
              click("sc:l:Underwater 1", "Click [Underwater 1]."),
              type(
                "sc:y",
                "100",
                "Move the fish up: type [100] in the [y] box.",
              ),
              look("The diver and the fish are [under the water]."),
            ],
          },
          {
            type: "sim",
            q: "4. Program the [diver]. The first condition is missing: the down arrow.",
            start: sea(
              "sensing",
              0,
              loop(
                go(null, 180),
                go(arrow("up"), 0),
                go(arrow("left"), -90),
                go(arrow("right"), 90),
              ),
              swim(5),
            ),
            steps: [
              drag(
                "sc:p:key",
                "sc:q:if1:0",
                "Drag [key pressed?] into the empty place.",
              ),
              click("sc:m:key4:0", "Click [space] on the new block."),
              click("sc:o:down arrow", "Choose [down arrow]."),
              FLAG,
              press("up", "Tap [↑]. The diver goes up."),
              press("down", "Tap [↓]. The diver goes down."),
              STOP,
            ],
          },
          {
            type: "sim",
            q: "4. Program the [fish]: it swims around the screen.",
            start: sea("motion", 1, DIVER, [["flag"], ["show"]]),
            steps: [
              drag(
                "sc:p:point",
                "sc:b:show1",
                "Drag [point in direction] under [show].",
              ),
              type("sc:i:point1:0", "45", "Click [90] and type [45]."),
              click("sc:cat:control", "Click [Control]."),
              drag("sc:p:forever", "sc:b:point1", "Drag [forever] under it."),
              click("sc:cat:motion", "Click [Motion]."),
              drag(
                "sc:p:move",
                "sc:in:forever1",
                "Drag [move] inside [forever].",
              ),
              type("sc:i:move1:0", "5", "Click [10] and type [5]."),
              drag(
                "sc:p:bounce",
                "sc:b:move1",
                "Drag [if on edge, bounce] under [move].",
              ),
              FLAG,
              look("The fish [swims] around the screen.", 3000),
              STOP,
            ],
          },
          {
            type: "sim",
            q: "4. [Catch] the fish: it hides when it touches the diver.",
            start: sea("sensing", 1, DIVER, swim(5, ["if", null, [["hide"]]])),
            steps: [
              drag(
                "sc:p:touching",
                "sc:q:if1:0",
                "Drag [touching?] into the empty place.",
              ),
              click("sc:m:touching1:0", "Click [mouse-pointer] on the block."),
              click("sc:o:Diver1", "Choose [Diver1]."),
              FLAG,
              look(
                "Move the diver with the arrow keys. [Catch] the fish!",
                3000,
              ),
            ],
          },
          {
            type: "sim",
            q: "4. [Duplicate] the fish. Make the new fish slow. Then play!",
            start: sea("motion", 1, DIVER, swim(5, CATCH)),
            steps: [
              {
                act: "right",
                t: "sc:s:Fish",
                say: "[Right-click] the Fish sprite.",
              },
              click("sc:sdup", "Click [duplicate]."),
              type(
                "sc:i:move1:0",
                "3",
                "The new fish has the same script. Click [5] and type [3].",
              ),
              click("sc:full", "Click the button with [four arrows]."),
              FLAG,
              look("Play! Catch the [two] fish with the arrow keys.", 3000),
            ],
          },
        ],
      },
      {
        k: "reflect",
        t: "Reflect",
        en: "Project · Reflect 1 and 3",
        ic: "💭",
        from: "Book p. 275 · Reflect 1, 3",
        keep: true,
        items: [
          // unverified: model answers, ours. Reflect 2 did not load (TODO.md)
          {
            type: "open",
            q: "1. What was your [role] during the project? What did you like and what would you change?",
            a: "I was the [programmer]. I liked moving the diver. I would add [more fish].",
            img: "game",
          },
          {
            type: "open",
            q: "3. What new [skills] did you learn?",
            a: "I can use a [forever] loop. I can move a sprite with the [arrow keys]. I can make a [game].",
            img: "arrows",
          },
        ],
      },
      {
        k: "terms1",
        t: "Key Terms 1",
        en: "Wrap up · programs and teams",
        ic: "🔑",
        from: "Book p. 277 · Key Terms",
        // unverified: the book lists the terms without meanings; the meanings are ours, as in Lessons 1–3
        items: [
          term(
            "A step-by-step list of instructions.",
            "algorithm",
            ["bug", "costume"],
            "../lesson-1/salad",
          ),
          term(
            "A drawing that shows the steps in order.",
            "flowchart",
            ["program", "loop"],
            "../lesson-1/flowsalad",
          ),
          term(
            "A list of instructions for the computer.",
            "program",
            ["role", "direction"],
            "../lesson-1/code",
          ),
          term(
            "A person who writes programs.",
            "programmer",
            ["tester", "designer"],
            "../lesson-1/programmer",
          ),
          term(
            "The words and rules we use to tell the computer what to do.",
            "programming language",
            ["flowchart", "duplicate"],
            "../lesson-1/language",
          ),
          term(
            "Your job in the team.",
            "role",
            ["event", "input"],
            "../lesson-1/cover",
          ),
          term(
            "Makes the sprites and the backdrops look good.",
            "designer",
            ["tester", "facilitator"],
            "../lesson-1/designer",
          ),
          term(
            "Looks for mistakes in the project.",
            "tester",
            ["designer", "facilitator"],
            "../lesson-1/tester",
          ),
          term(
            "Watches the time and helps the team.",
            "facilitator",
            ["programmer", "tester"],
            "../lesson-1/facilitator",
          ),
          term(
            "What the user gives to the program, for example an answer.",
            "input",
            ["costume", "bug"],
            "../lesson-3/typeans",
          ),
        ],
      },
      {
        k: "terms2",
        t: "Key Terms 2",
        en: "Wrap up · Scratch",
        ic: "🗝️",
        from: "Book p. 277 · Key Terms",
        // unverified: as above
        items: [
          term(
            "A mistake in a program.",
            "bug",
            ["loop", "event"],
            "../lesson-2/bug1",
          ),
          term(
            "Finding and fixing the mistakes.",
            "debugging",
            ["duplicate", "decision"],
            "../lesson-2/cycle",
          ),
          term(
            "One of the looks of a sprite.",
            "costume",
            ["role", "condition"],
            "../lesson-2/costumes",
          ),
          term(
            "Make a copy.",
            "duplicate",
            ["direction", "debugging"],
            "../lesson-2/dup1",
          ),
          term(
            "Something that can be true or false.",
            "condition",
            ["costume", "algorithm"],
            "../lesson-3/if",
          ),
          term(
            "Compares two values: >, < or =.",
            "conditional operator",
            ["event", "loop"],
            "../lesson-3/condops",
          ),
          term(
            "Choosing what to do.",
            "decision",
            ["direction", "bug"],
            "../lesson-1/decision",
          ),
          term("Blocks that repeat.", "loop", ["input", "decision"], "forever"),
          term(
            "The way the sprite looks and moves.",
            "direction",
            ["condition", "program"],
            "four",
          ),
          term(
            "Something you do: click, move the mouse, press a key.",
            "event",
            ["bug", "algorithm"],
            "keyboard",
          ),
        ],
      },
    ],
  };
})();
