// Computer · Grade 4 · Unit 5 · Lesson 2 « Row - Column - Cell » (book pages 194–199).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-excel.js): Excel.
// Source: the e-book scroll screenshots (unit 5/001–293.png) and the figures of pages 194–195. The lesson has no blue « To … »
// box: the how-to's follow Figures 5.2.1–5.2.2 and the robot's tip (arrow keys). The four small sheets of Hands on 1 are drawn
// again (img/lesson-2/grid-*.jpg), in the book's order a. B5, b. column B, c. A3, d. row 4.
// Hands on 1 and 3 have no key (// unverified). Hands on 2 and 4 are « Enter your answer » boxes: here they are choices.
// Book mistake: in Hands on 5 the path ends in A4 after step 9, and step 10 « Move one cell to the left » cannot be done from
// column A (Excel stays in A4): the answer is A4, and the exercise says why.
(function () {
  const CELL = (q, a, b, c) => ({
    type: "mc",
    q,
    opts: [a, b, c],
    img: "active",
  });
  window.LESSON = {
    n: 2,
    grade: 4,
    title: "Row - Column - Cell",
    unit: "Unit 5 · Lesson 2",
    book: "Book pages 194–199",
    cover: "cell",
    question: {
      q: "Have you ever played [chess]? Did you know that Excel cells are named just like the [squares] on a chessboard?",
      a: "Yes! A chess square has a [letter] and a [number], like e4. An Excel cell has a [column letter] and a [row number], like [B2].", // unverified: the book asks, it has no answer
      img: "active",
    },
    words: [
      { w: "Grid", m: "rows and columns of small boxes" },
      { w: "Cell", m: "one small box, where a row and a column meet" },
      { w: "Row", m: "cells side by side; it has a number: 1, 2, 3 …" },
      {
        w: "Column",
        m: "cells one under the other; it has a letter: A, B, C …",
      },
      { w: "Active cell", m: "the cell you clicked; its border is thicker" },
      { w: "Cell name", m: "column letter + row number, like A1" },
    ],

    ideas: [
      {
        t: "A grid",
        lines: [
          "A spreadsheet is a [grid] with [cells] in [rows] and [columns].",
          "We type data in the cells.",
        ],
        img: "cell",
      },
      {
        t: "A cell",
        lines: ["This small box is a [cell]."],
        img: "cell",
        howto: "cell",
      },
      {
        t: "A row",
        lines: [
          "This is a [row]: cells side by side.",
          "Each row has a [number] on the [left]: 1, 2, 3 … It is the row's name.",
        ],
        img: "row",
        howto: "row",
      },
      {
        t: "A column",
        lines: [
          "This is a [column]: cells one under the other.",
          "Each column has a capital [letter] at the [top]: A, B, C … It is the column's name.",
        ],
        img: "column",
        howto: "col",
      },
      {
        t: "The active cell",
        lines: [
          "Click a cell: it becomes [active].",
          "Its border gets [thicker].",
        ],
        img: "active",
        howto: "cell",
      },
      {
        t: "The name of a cell",
        lines: [
          "Each cell has its own name: the [column letter] and the [row number], for example [A1].",
          "The name of the active cell is in the [top left corner].",
        ],
        img: "active",
        howto: "cell",
      },
      {
        t: "The arrow keys",
        lines: [
          "Move from cell to cell with the [arrow keys].",
          "Press [↑] to go one cell [up]. Press [→] to go one cell to the [right].",
        ],
        img: "arrows",
        howto: "arrows",
      },
    ],

    howto: [
      {
        k: "cell",
        t: "Click a cell and find its name",
        code: "Figure 5.2.2",
        ic: "🟩",
        img: "active",
        start: { app: "excel", xl: { sheet: "blank" } },
        steps: [
          {
            act: "click",
            t: "xl:c:B3",
            say: "Click a cell: column [B], row [3]. Its border gets thicker.",
          },
          {
            act: "look",
            t: "xl:name",
            say: "Look at the top left corner: its name is [B3].",
          },
        ],
      },
      {
        k: "row",
        t: "Select a row",
        code: "Figure 5.2.1",
        ic: "↔️",
        img: "row",
        start: { app: "excel", xl: { sheet: "blank" } },
        steps: [
          {
            act: "click",
            t: "xl:row:4",
            say: "Click the number [4] on the left. Row 4 is selected.",
          },
        ],
      },
      {
        k: "col",
        t: "Select a column",
        code: "Figure 5.2.2",
        ic: "↕️",
        img: "column",
        start: { app: "excel", xl: { sheet: "blank" } },
        steps: [
          {
            act: "click",
            t: "xl:col:D",
            say: "Click the letter [D] at the top. Column D is selected.",
          },
        ],
      },
      {
        k: "arrows",
        t: "Move with the arrow keys",
        code: "Arrow keys",
        ic: "⬆️",
        img: "arrows",
        start: { app: "excel", xl: { sheet: "blank" } },
        steps: [
          { act: "click", t: "xl:c:C3", say: "Click cell [C3]." },
          {
            act: "key",
            t: "key:Up",
            key: "Up",
            say: "Press [↑]: one cell [up], to [C2].",
          },
          {
            act: "key",
            t: "key:Right",
            key: "Right",
            say: "Press [→]: one cell to the [right], to [D2].",
          },
          {
            act: "look",
            t: "xl:name",
            say: "The top left corner says [D2].",
          },
        ],
      },
    ],

    games: [
      {
        k: "name",
        t: "What is the cell's name?",
        en: "Column letter + row number",
        ic: "🔤",
        items: [
          CELL(
            "Column [B], row [5]. What is the cell's name?",
            "B5",
            "5B",
            "A5",
          ),
          CELL(
            "Column [A], row [1]. What is the cell's name?",
            "A1",
            "1A",
            "B1",
          ),
          CELL(
            "Column [D], row [3]. What is the cell's name?",
            "D3",
            "3D",
            "C4",
          ),
          CELL(
            "Column [C], row [7]. What is the cell's name?",
            "C7",
            "7C",
            "C1",
          ),
          CELL(
            "Cell [E2]. Which column is it in?",
            "Column E",
            "Column 2",
            "Column B",
          ),
          CELL("Cell [F9]. Which row is it in?", "Row 9", "Row F", "Row 6"),
        ],
      },
      {
        k: "what",
        t: "Row, column or cell?",
        en: "The parts of the grid",
        ic: "🟩",
        items: [
          {
            type: "mc",
            q: "Cells side by side, with a [number] on the left.",
            opts: ["Row", "Column", "Cell"],
            img: "row",
          },
          {
            type: "mc",
            q: "Cells one under the other, with a [letter] at the top.",
            opts: ["Column", "Row", "Cell"],
            img: "column",
          },
          {
            type: "mc",
            q: "[One] small box, where a row and a column meet.",
            opts: ["Cell", "Row", "Column"],
            img: "cell",
          },
          {
            type: "mc",
            q: "The cell you clicked. Its border is [thicker].",
            opts: ["Active cell", "Row", "Grid"],
            img: "active",
          },
          {
            type: "mc",
            q: "Where is the name of the active cell?",
            opts: [
              "In the top left corner",
              "At the bottom of the page",
              "On the keyboard",
            ],
            img: "active",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Rows, columns and cells",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "Rows have [numbers]. Columns have [letters].",
            a: true,
            img: "row",
          },
          {
            type: "tf",
            q: "The name [A1] means column A, row 1.",
            a: true,
            img: "active",
          },
          {
            type: "tf",
            q: "Press [↑] to go one cell down.",
            a: false,
            img: "arrows",
            x: "[↑] goes one cell [up].",
          },
          {
            type: "tf",
            q: "Two cells can have the [same] name.",
            a: false,
            img: "active",
            x: "Each cell has its [own] name.",
          },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Excel",
        en: "Click cells, rows and columns",
        ic: "📊",
        items: [
          {
            type: "sim",
            q: "Click cell [D5].",
            start: { app: "excel", xl: { sheet: "blank" } },
            steps: [
              {
                act: "click",
                t: "xl:c:D5",
                say: "Find column [D] and row [5]. Click the cell.",
              },
            ],
          },
          {
            type: "sim",
            q: "Select row [2], then column [C].",
            start: { app: "excel", xl: { sheet: "blank" } },
            steps: [
              { act: "click", t: "xl:row:2", say: "Click the number [2]." },
              { act: "click", t: "xl:col:C", say: "Click the letter [C]." },
            ],
          },
          {
            type: "sim",
            q: "Go from [A1] to [B3] with the arrow keys.",
            start: { app: "excel", xl: { sheet: "blank" } },
            steps: [
              { act: "click", t: "xl:c:A1", say: "Click cell [A1]." },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "Press [↓]: A2.",
              },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "Press [↓]: A3.",
              },
              {
                act: "key",
                t: "key:Right",
                key: "Right",
                say: "Press [→]: B3.",
              },
            ],
          },
          {
            type: "sim",
            q: "Click the cell of the [Teacher].",
            start: { app: "excel", xl: { sheet: "jobs" } },
            steps: [
              {
                act: "click",
                t: "xl:c:C4",
                say: "Find [Teacher]. Click it: it is cell [C4].",
              },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "pics",
        t: "Which picture?",
        en: "Hands on! 1.1–1.4",
        ic: "🖼️",
        from: "Book pp. 196–197 · Hands on! 1.1–1.4",
        keep: true,
        items: [
          // unverified: no key in the book (the answers follow the pictures)
          {
            type: "mc",
            q: "Which picture shows [row 4] selected in the spreadsheet?",
            opts: ["d.", "a.", "b.", "c."],
            pics: ["grid-row4", "grid-b5", "grid-colb", "grid-a3"],
            two: true,
          },
          {
            type: "mc",
            q: "Which picture shows cell [A3] selected in the spreadsheet?",
            opts: ["c.", "a.", "b.", "d."],
            pics: ["grid-a3", "grid-b5", "grid-colb", "grid-row4"],
            two: true,
          },
          {
            type: "mc",
            q: "Which picture shows [column B] selected in the spreadsheet?",
            opts: ["b.", "a.", "c.", "d."],
            pics: ["grid-colb", "grid-b5", "grid-a3", "grid-row4"],
            two: true,
          },
          {
            type: "mc",
            q: "Which picture shows cell [B5] selected in the spreadsheet?",
            opts: ["a.", "b.", "c.", "d."],
            pics: ["grid-b5", "grid-colb", "grid-a3", "grid-row4"],
            two: true,
          },
        ],
      },
      {
        k: "colrow",
        t: "Can you find the cell?",
        en: "Hands on! 2.1–2.6",
        ic: "🔎",
        from: "Book p. 197 · Hands on! 2.1–2.6",
        keep: true,
        items: [
          // the book's example: A3 = column one, row three; its boxes are typed answers, here choices
          CELL(
            "[B2] = column ___, row ___",
            "column two, row two",
            "column one, row two",
            "column two, row three",
          ),
          CELL(
            "[C2] = column ___, row ___",
            "column three, row two",
            "column two, row three",
            "column three, row three",
          ),
          CELL(
            "[D4] = column ___, row ___",
            "column four, row four",
            "column four, row three",
            "column three, row four",
          ),
          CELL(
            "[F9] = column ___, row ___",
            "column six, row nine",
            "column five, row nine",
            "column nine, row six",
          ),
          CELL(
            "[E6] = column ___, row ___",
            "column five, row six",
            "column six, row five",
            "column five, row five",
          ),
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Hands on! 3.1–3.5",
        ic: "✅",
        from: "Book pp. 197–198 · Hands on! 3.1–3.5",
        keep: true,
        items: [
          // unverified: no key in the book
          {
            type: "tf",
            q: "Each column in a spreadsheet has a lowercase letter (a, b, c…) at the top.",
            a: false,
            img: "column",
            x: "A [capital] letter: A, B, C …",
          },
          {
            type: "tf",
            q: "When a cell is active, its name shows at the top-left corner in a spreadsheet.",
            a: true,
            img: "active",
          },
          {
            type: "tf",
            q: "Each cell in a spreadsheet has a unique name.",
            a: true,
            img: "active",
          },
          {
            type: "tf",
            q: "Cells A1, B1, and C1 belong to the same row in a spreadsheet.",
            a: true,
            img: "row",
          },
          {
            type: "tf",
            q: "Each row has a number on the left-hand side in a spreadsheet.",
            a: true,
            img: "row",
          },
        ],
      },
      {
        k: "jobs",
        t: "Find the cell of each job",
        en: "Hands on! 4.1–4.5",
        ic: "💼",
        from: "Book p. 198 · Hands on! 4.1–4.5",
        keep: true,
        items: [
          // typed answers in the book, here choices
          {
            type: "mc",
            q: "[Doctor] = cell …",
            opts: ["B2", "B8", "C4"],
            img: "jobs",
          },
          {
            type: "mc",
            q: "[Teacher] = cell …",
            opts: ["C4", "E5", "B2"],
            img: "jobs",
          },
          {
            type: "mc",
            q: "[Engineer] = cell …",
            opts: ["E5", "E1", "C4"],
            img: "jobs",
          },
          {
            type: "mc",
            q: "[Scientist] = cell …",
            opts: ["E1", "E5", "B8"],
            img: "jobs",
          },
          {
            type: "mc",
            q: "[Singer] = cell …",
            opts: ["B8", "B2", "C4"],
            img: "jobs",
          },
        ],
      },
      {
        k: "path",
        t: "Follow the path",
        en: "Hands on! 5",
        ic: "🧭",
        from: "Book p. 199 · Hands on! 5",
        keep: true,
        items: [
          {
            type: "sim",
            q: "Start at [A1]. Follow the path with the [arrow keys].",
            start: { app: "excel", xl: { sheet: "blank" } },
            steps: [
              { act: "click", t: "xl:c:A1", say: "1. Start at cell [A1]." },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "2. Move two cells [down]: press [↓].",
              },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "Press [↓] again. You are in A3.",
              },
              {
                act: "key",
                t: "key:Right",
                key: "Right",
                say: "3. Move one cell to the [right]: press [→]. B3.",
              },
              {
                act: "key",
                t: "key:Up",
                key: "Up",
                say: "4. Move two cells [up]: press [↑].",
              },
              {
                act: "key",
                t: "key:Up",
                key: "Up",
                say: "Press [↑] again. You are in B1.",
              },
              {
                act: "key",
                t: "key:Right",
                key: "Right",
                say: "5. Move one cell to the [right]: press [→]. C1.",
              },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "6. Move three cells [down]: press [↓].",
              },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "Press [↓] again.",
              },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "Press [↓] again. You are in C4.",
              },
              {
                act: "key",
                t: "key:Down",
                key: "Down",
                say: "7. Move one cell [down]: press [↓]. C5.",
              },
              {
                act: "key",
                t: "key:Left",
                key: "Left",
                say: "8. Move two cells to the [left]: press [←].",
              },
              {
                act: "key",
                t: "key:Left",
                key: "Left",
                say: "Press [←] again. You are in A5.",
              },
              {
                act: "key",
                t: "key:Up",
                key: "Up",
                say: "9. Move one cell [up]: press [↑]. A4.",
              },
              {
                act: "key",
                t: "key:Left",
                key: "Left",
                say: "10. Move one cell to the [left]: press [←]. Column A is the first column: you [stay] in A4.",
              },
              {
                act: "look",
                t: "xl:name",
                say: "The top left corner says [A4].",
              },
            ],
          },
          {
            type: "mc",
            q: "What cell did you end up in?",
            opts: ["A4", "A5", "B4"], // unverified: book mistake, step 10 cannot be done (see the header)
            img: "arrows",
            x: "After step 9 you are in [A4]. Column A is the first column: you cannot go more to the left.",
          },
        ],
      },
    ],
  };
})();
