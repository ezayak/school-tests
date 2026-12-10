// Math · Grade 4 · Lesson 5-4 « Number or Shape Patterns » (Reveal Math, Unit 5).
// Sources: Student Edition Vol. 1 p. 145–148, Student Practice Book p. 41–42. Checked with the teacher's key 20261209-L_5-4.pdf (On My Own p. 147–148).
// School: Extra Practice 5-4 (20261209-Extra_Practice_-_L5-4.pdf, homework, no key: worked out), Homework 2 Term 2 (20261210-HW_2_T2_G4.pdf, no key: worked out). Video from Alex: video/l5-4-patterns.mp4 (Episode 2 - Patterns, online only). Log: grade-4/math/SOURCES.md.
// Number sequences are extended by their rule here (extend); shape patterns are pictures cropped from the book.
const extend = (seq, rule, count = 3) => {
  const out = [];
  let v = seq[seq.length - 1];
  for (let k = 0; k < count; k++) out.push((v = rule(v)));
  return out;
};
const R = {
  "+": (n) => (v) => v + n,
  "−": (n) => (v) => v - n,
  "×": (n) => (v) => v * n,
};
const ruleName = (op, n) =>
  op === "+" ? `Add ${n}` : op === "−" ? `Subtract ${n}` : `Multiply by ${n}`;
// "What is the rule?" for a number sequence (the right rule first, then likely mistakes).
// Each answer shows its rule counted from the first number: "Add 6: 6, 6 + 6 = 12, 12 + 6 = 18, …"
const RULE = { Add: "+", Subtract: "−", "Multiply by": "×" };
const counted = (start, name) => {
  const [, word, num] = name.match(/^(Add|Subtract|Multiply by) (\d+)$/);
  const op = RULE[word];
  const n = Number(num);
  const a = R[op](n)(start);
  const b = R[op](n)(a);
  return `${name}: ${start}, ${start} ${op} ${n} = ${a}, ${a} ${op} ${n} = ${b}, …`;
};
const ruleQ = (seq, op, n, wrong) => ({
  type: "mc",
  q: `${seq.join(", ")}, … What is the rule?`,
  opts: [ruleName(op, n), ...wrong].map((w) => counted(seq[0], w)),
  vis: { kind: "lines", rows: [seq.join(", ")] },
  x: `${seq[0]} ${op} ${n} = ${R[op](n)(seq[0])}: [${ruleName(op, n).toLowerCase()}] each time.`,
});
// "What are the next three numbers?" (worked out from the rule)
const nextQ = (seq, op, n, q) => {
  const next = extend(seq, R[op](n));
  const wrong1 = extend(seq, R["+"](op === "+" ? n + 1 : 1));
  const wrong2 = extend(seq, R[op === "−" ? "+" : "−"](n)).map((v) =>
    Math.abs(v),
  );
  return {
    type: "mc",
    q: q || `${seq.join(", ")}, … What are the next three numbers?`,
    opts: [next.join(", "), wrong1.join(", "), wrong2.join(", ")],
    vis: { kind: "lines", rows: [seq.join(", ") + ", ?, ?, ?"] },
    x: `The rule is ${ruleName(op, n).toLowerCase()}: [${next.join(", ")}].`,
  };
};
// a shape pattern from a picture: "What is the pattern unit / rule?"
// opts: [picture, words] pairs, the right one first; the answer shows the shapes, 🔊 says the words.
// A picture "@name" is a drawing img/lesson-5-4/name.jpg (coloured shapes as in the book), shown above its words.
const shapeQ = (q, img, opts, x) =>
  opts[0][0].startsWith("@")
    ? {
        type: "mc",
        q,
        img,
        opts: opts.map(([, words]) => words),
        pics: opts.map(([pic]) => pic.slice(1)),
        x,
      }
    : {
        type: "mc",
        q,
        img,
        opts: opts.map(([pic]) => pic),
        say: opts.map(([, words]) => words),
        x,
      };

window.LESSON = {
  n: "5-4",
  key: "math4-l5-4",
  grade: 4,
  title: "Number and Shape Patterns",
  en: "Repeating patterns (a pattern unit) and growing patterns (a pattern rule)",
  unit: "Unit 5 · Lesson 5-4",
  book: "Book p. 145–148 · Practice Book p. 41–42",
  imgDir: "img/lesson-5-4",
  cover: "curious",
  question: {
    q: "How can I tell if shapes or numbers follow a [pattern]?",
    a: "Look for a part that [repeats] (the pattern unit: circle, triangle, square …) or a [rule] that makes it grow (add 4: 10, 14, 18, 22 …).",
    img: "necklace-a",
  },
  words: [
    { w: "Pattern", m: "shapes or numbers that follow a rule" },
    { w: "Sequence", m: "shapes or numbers in an order" },
    {
      w: "Pattern unit",
      m: "the part of a repeating pattern that repeats: circle, triangle, square",
    },
    { w: "Pattern rule", m: "what happens each time: add 4, multiply by 2 …" },
    { w: "Repeating pattern", m: "the same unit again and again" },
    { w: "Growing pattern", m: "it gets bigger by a rule each time" },
  ],
  ideas: [
    {
      t: "What do you notice?",
      ic: "🧱",
      img: "curious",
      lines: [
        "Top: colours that come back again and again: a [repeating] pattern.",
        "Bottom: towers 1, 2, 3, 4 … blocks tall.",
        "Each tower has [1 more] block: a growing pattern.",
      ],
    },
    {
      t: "A repeating pattern",
      ic: "📿",
      img: "necklace-a",
      lines: [
        "Necklace A: circle, triangle, square, circle, triangle, square …",
        "The [pattern unit] is blue circle, yellow triangle, red square.",
        "Next: a [blue circle], a yellow triangle, a red square.",
      ],
    },
    {
      t: "A growing pattern",
      ic: "📈",
      img: "necklace-b",
      lines: [
        "Necklace B: 1 square, then 2 squares, then 3 squares …",
        "The [pattern rule]: add 1 more red square each time.",
        "Next: circle, triangle and [4] red squares.",
      ],
    },
    {
      t: "Number patterns",
      ic: "🔢",
      lines: [
        "10, 14, 18, 22, …: each number is [4 more].",
        "The rule is add 4: 26, 30, [34].",
        "6, 12, 24, 48: multiply by [2] each time.",
      ],
      vis: {
        kind: "lines",
        rows: ["10, 14, 18, 22, 26, 30, 34", "6, 12, 24, 48, 96"],
      },
    },
    {
      t: "The 30th bead",
      ic: "🔮",
      img: "own11",
      lines: [
        "The unit has [3] beads: circle, triangle, square.",
        "Beads 3, 6, 9 … 30 are squares: 30 = 10 × 3.",
        "The 30th bead is a [square].",
      ],
    },
  ],

  // the video Alex was sent (Math/Episode 2 - Patterns.mp4): a tile on the Learn tab, online only
  videos: [
    {
      k: "patterns",
      t: "Patterns · What comes next?",
      en: "🎬 Video from Alex",
      video: "l5-4-patterns",
      img: "patterns-video",
      first: true,
    },
  ],

  games: [
    {
      k: "rule",
      t: "What is the rule?",
      en: "Number patterns",
      ic: "🔍",
      items: [
        [[5, 9, 13, 17], "+", 4, ["Add 5", "Multiply by 2"]],
        [[3, 9, 27, 81], "×", 3, ["Add 6", "Add 3"]],
        [[60, 52, 44, 36], "−", 8, ["Subtract 6", "Add 8"]],
        [[7, 14, 28, 56], "×", 2, ["Add 7", "Add 14"]],
        [[11, 22, 33, 44], "+", 11, ["Multiply by 2", "Add 10"]],
      ].map(([s, op, n, w]) => ruleQ(s, op, n, w)),
    },
    {
      k: "next",
      t: "What comes next?",
      en: "Three more numbers",
      ic: "➡️",
      items: [
        [[8, 16, 24, 32], "+", 8],
        [[100, 90, 80, 70], "−", 10],
        [[2, 6, 18, 54], "×", 3],
        [[15, 30, 45, 60], "+", 15],
      ].map(([s, op, n]) => nextQ(s, op, n)),
    },
  ],

  exercises: [
    {
      k: "curious",
      g: "📗 Book · p. 145–148",
      t: "Be Curious",
      en: "Blocks",
      ic: "🧱",
      from: "Book p. 145 · Be Curious",
      keep: true,
      items: [
        {
          type: "open",
          q: "What do you notice? What do you wonder?",
          img: "curious",
          // unverified: p. 145 is not in the key
          a: "The top blocks repeat: two blocks stacked, then a row, again and again. The towers at the bottom grow: each one is 1 block taller than the one before. I wonder how tall the next tower would be.",
        },
      ],
    },
    {
      k: "learn",
      g: "📗 Book · p. 145–148",
      t: "Learn: Opa's necklaces",
      en: "What comes next?",
      ic: "📿",
      from: "Book p. 146 · Learn",
      keep: true,
      items: [
        shapeQ(
          "Necklace A: what will Opa add next?",
          "necklace-a",
          [
            ["@na-1", "A blue circle, a yellow triangle, a red square"],
            ["@na-2", "Two red squares"],
            ["@na-3", "A yellow triangle, a blue circle"],
          ],
          "The [pattern unit] repeats: circle, triangle, square.",
        ),
        shapeQ(
          "Necklace B: after the last circle, what will Opa add?",
          "necklace-b",
          [
            ["@nb-1", "A yellow triangle and four red squares"],
            ["@nb-2", "A yellow triangle and three red squares"],
            ["@nb-3", "A blue circle and a red square"],
          ],
          "The rule: [one more] red square each time: 1, 2, 3, then 4.",
        ),
      ],
    },
    {
      k: "together",
      g: "📗 Book · p. 145–148",
      t: "Work Together",
      en: "10, 14, 18, 22",
      ic: "🤝",
      from: "Book p. 146 · Work Together",
      keep: true,
      items: [nextQ([10, 14, 18, 22], "+", 4)],
    },
    {
      k: "own1",
      g: "📗 Book · p. 145–148",
      t: "On My Own 1–6",
      en: "The pattern unit or rule",
      ic: "🔍",
      from: "Book p. 147 · On My Own 1–6",
      keep: true,
      items: [
        shapeQ(
          "What is the pattern unit?",
          "own1",
          [
            ["@o1-1", "Square, square, circle, triangle"],
            ["@o1-2", "Square, circle, triangle"],
            ["@o1-3", "Square, square, circle"],
          ],
          "Square, square, circle, triangle, then it [repeats].",
        ),
        ruleQ([6, 12, 24, 48, 96], "×", 2, ["Add 6", "Add 12"]),
        {
          type: "mc",
          q: "4, 8, 10, 4, 8, 10: what is the pattern unit?",
          opts: ["4, 8, 10", "Add 4", "4, 8"],
          vis: { kind: "lines", rows: ["4, 8, 10, 4, 8, 10"] },
          x: "[4, 8, 10] repeats: a repeating pattern.",
        },
        shapeQ(
          "What is the rule?",
          "own4",
          [
            ["+ ⚪ ⚪", "Add 2 circles each row"],
            ["+ ⚪", "Add 1 circle each row"],
            ["+ ⚪ ⚪ ⚪", "Add 3 circles each row"],
          ],
          "1, 3, 5, 7 circles: [add 2].",
        ),
        shapeQ(
          "What is the rule?",
          "own5",
          [
            ["+ ⬛ ⬛ ⬛ ⬛", "Add 4 squares each time"],
            ["+ ⬛ ⬛", "Add 2 squares each time"],
            ["+ ⬛ ⬛ ⬛ ⬛ ⬛", "Add 5 squares each time"],
          ],
          "1, 5, 9 squares: [add 4]: add a square to each end of the figure.",
        ),
        ruleQ([12, 20, 28, 36, 44], "+", 8, ["Add 12", "Multiply by 2"]),
      ],
    },
    {
      k: "own7",
      g: "📗 Book · p. 145–148",
      t: "On My Own 7–11",
      en: "Extend the pattern",
      ic: "➡️",
      from: "Book p. 147–148 · On My Own 7–11",
      keep: true,
      items: [
        nextQ([36, 30, 24], "−", 6),
        shapeQ(
          "1, 3, 5 squares. How many squares in the next three shapes?",
          "own8",
          [
            ["7, 9, 11", "7, 9, 11"],
            ["6, 7, 8", "6, 7, 8"],
            ["8, 11, 14", "8, 11, 14"],
          ],
          "[Add 2] squares each time: one to the right and one to the bottom side.",
        ),
        {
          type: "mc",
          q: "_, 4, 8, _, 32, _, 128: what are the missing numbers?",
          opts: ["2 … 16 … 64", "0 … 20 … 100", "2 … 12 … 80"],
          vis: { kind: "lines", rows: ["_, 4, 8, _, 32, _, 128"] },
          x: "Multiply by [2] (doubling): 2, 4, 8, 16, 32, 64, 128.",
        },
        shapeQ(
          "2, 5, 7 dots. How many dots in the next three shapes?",
          "own10",
          [
            ["10, 12, 15", "10, 12, 15"],
            ["9, 11, 13", "9, 11, 13"],
            ["8, 10, 12", "8, 10, 12"],
          ],
          "The pattern repeats 2 dots then 3 dots: 2, 2 + 3, 2 + 3 + 2, then [10], 12, 15.",
        ),
        shapeQ(
          "What is the 30th bead on the string?",
          "own11",
          [
            ["@o11-s", "A square"],
            ["@o11-c", "A circle"],
            ["@o11-t", "A triangle"],
          ],
          "Every third bead is a red square, and 30 is a multiple of 3 (30 = 10 × 3): a [square].",
        ),
        {
          type: "open",
          q: "Reflect: How can you tell whether a sequence of shapes or numbers follows a pattern?",
          img: "necklace-a",
          // unverified: the key says "Answers may vary"
          a: "I look for a part that repeats (the pattern unit), or I check what changes from one to the next: if it is the same every time (add 4, multiply by 2), that is the pattern rule.",
        },
      ],
    },
    {
      k: "pb",
      g: "📘 Practice Book · p. 41–42",
      t: "Additional Practice 1–10",
      en: "Lesson 5-4",
      ic: "📘",
      from: "Practice Book p. 41–42",
      keep: true,
      items: [
        nextQ([16, 24, 32, 40], "+", 8),
        nextQ([3, 6, 12, 24], "×", 2),
        nextQ([49, 42, 35, 28], "−", 7),
        nextQ([90, 75, 60, 45], "−", 15),
        shapeQ(
          "1, 4, 7, 10 squares. What is the rule?",
          "pb5",
          [
            ["+ ⬛ ⬛ ⬛", "Add 3 squares each row"],
            ["+ ⬛ ⬛ ⬛ ⬛", "Add 4 squares each row"],
            ["× 2", "Multiply by 2"],
          ],
          "1, 4, 7, 10: [add 3].",
        ),
        ruleQ([22, 34, 46, 58], "+", 12, ["Add 10", "Add 22"]),
        shapeQ(
          "What is the pattern unit?",
          "pb7",
          [
            ["● ★ ■ ■ ▲", "Circle, star, square, square, triangle"],
            ["● ★ ■", "Circle, star, square"],
            ["● ★ ■ ▲", "Circle, star, square, triangle"],
          ],
          "Circle, star, square, square, triangle, then it [repeats].",
        ),
        ruleQ([5, 15, 45, 135], "×", 3, ["Add 10", "Add 30"]),
        nextQ([26, 39, 52], "+", 13),
        shapeQ(
          "5, 7, 9 squares. How many in the next three shapes?",
          "pb10",
          [
            ["11, 13, 15", "11, 13, 15"],
            ["10, 11, 12", "10, 11, 12"],
            ["12, 15, 18", "12, 15, 18"],
          ],
          "[Add 2] squares each time: one more on each leg.",
        ),
      ],
    },
    {
      k: "school",
      g: "🏫 School",
      t: "Extra Practice 5-4",
      en: "Homework 2026-12-09",
      ic: "🏫",
      from: "Extra Practice 5-4 (homework)",
      keep: true,
      items: [
        shapeQ(
          "What is the pattern unit?",
          "ep1",
          [
            ["⚫⚫ · ⚫⚫⚫⚫", "2 dots, then 4 dots, again and again"],
            ["+ ⚫⚫", "Add 2 dots each time"],
            ["⚫⚫ · ⚫⚫⚫⚫ · ⚫⚫⚫⚫⚫⚫", "2 dots, 4 dots, 6 dots"],
          ],
          "2 dots, 4 dots, 2 dots, 4 dots: the unit [2 dots, 4 dots] repeats.",
        ),
        shapeQ(
          "What is the pattern unit?",
          "ep2",
          [
            ["● ▲ ■ ■", "Circle, triangle, square, square"],
            ["● ▲ ■", "Circle, triangle, square"],
            ["● ▲", "Circle, triangle"],
          ],
          "Circle, triangle, square, square, then it [repeats].",
        ),
        ruleQ([28, 35, 42, 49], "+", 7, ["Add 5", "Multiply by 2"]),
        ruleQ([98, 86, 74, 62], "−", 12, ["Subtract 10", "Add 12"]),
        nextQ([45, 40, 35, 30], "−", 5),
        ruleQ([45, 40, 35, 30], "−", 5, ["Subtract 4", "Add 5"]),
        nextQ([2, 4, 8], "×", 2),
        ruleQ([2, 4, 8], "×", 2, ["Add 2", "Add 4"]),
      ],
    },
    // Homework 2, Term 2 (20261210-HW_2_T2_G4.pdf, due 15 Dec, no key: worked out).
    // 1 and 4 go back to Unit 4 (times tens / hundreds), 2 to Lesson 5-3 (multiples).
    {
      k: "hw2",
      g: "🏫 School",
      t: "Homework 2",
      en: "Homework 2 · due 2026-12-15",
      ic: "🏫",
      from: "Homework 2, Term 2 (due 15 Dec)",
      keep: true,
      items: [
        {
          type: "mc",
          q: "7 × 50 = 7 × ? [tens]",
          opts: ["5", "2", "30", "7"],
          vis: { kind: "lines", rows: ["50 = ? tens", "7 × 50 = 7 × ? tens"] },
          x: "50 = [5] tens, so 7 × 50 = 7 × 5 tens = 35 tens = 350.",
        },
        {
          type: "mc",
          q: "Which number is a [multiple] of 7?",
          opts: ["49", "8", "17", "54"],
          vis: { kind: "lines", rows: ["7, 14, 21, 28, 35, 42, …"] },
          x: "7 × 7 = [49]. 8, 17 and 54 are not in the 7 times table.",
        },
        {
          type: "mc",
          q: "3, 9, 27, 81, … What is the [rule]?",
          opts: ["Multiply by 3", "Add 5", "Add 10", "Subtract 5"],
          vis: { kind: "lines", rows: ["3, 9, 27, 81"] },
          x: "3 × 3 = 9, 9 × 3 = 27, 27 × 3 = 81: [multiply by 3].",
        },
        {
          type: "mc",
          q: "600 × 5 is the same as …",
          opts: [
            "(6 × 5) × 100",
            "(6 × 50) × 100",
            "(8 × 3) × 100",
            "(60 × 5) × 100",
          ],
          vis: { kind: "lines", rows: ["600 = 6 × 100", "600 × 5 = ?"] },
          x: "600 × 5 = (6 × 5) × 100 = 30 × 100 = [3000].",
        },
        {
          type: "num",
          q: "54, 49, 44, ? What is the [next] number?",
          a: 39,
          vis: { kind: "lines", rows: ["54, 49, 44, ?, ?"] },
          x: "44 − 5 = [39]",
        },
        {
          type: "num",
          q: "54, 49, 44, 39, ? What is the next number?",
          a: 34,
          vis: { kind: "lines", rows: ["54, 49, 44, 39, ?"] },
          x: "39 − 5 = [34]",
        },
        ruleQ([54, 49, 44], "−", 5, ["Subtract 4", "Add 5"]),
      ],
    },
  ],
};
