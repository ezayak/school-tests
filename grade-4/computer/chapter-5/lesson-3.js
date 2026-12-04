// Computer · Grade 4 · Unit 5 · Lesson 3 « Inserting numbers and text » (book pages 200–205).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-excel.js): Excel.
// Source: the e-book scroll screenshots (unit 5/001–293.png) and the figures of pages 200–203 and 211 (the table of Hands on 4,
// also used again in Lesson 4). Boxes 5.3.1–5.3.4 are how-to's; the boy's tip (Cell Styles) is one more.
// Hands on 1 has no key (// unverified). Hands on 2.1–2.3 are dropdowns whose choices were closed in the screenshots: likely
// choices (// unverified, TODO.md, UNVERIFIED.md). Hands on 3 is an open answer (model answer). Hands on 4 is done in Mini Excel,
// in two parts (type the table; colors and save); the book's picture does not name its colors: the light orange and light blue
// of the theme colors are used.
(function () {
  const LIB = {
    A1: "Floors",
    B1: "Fiction",
    C1: "Science",
    A2: "Floor 1",
    A3: "Floor 2",
  };
  window.LESSON = {
    n: 3,
    grade: 4,
    title: "Inserting numbers and text",
    unit: "Unit 5 · Lesson 3",
    book: "Book pages 200–205",
    cover: "text",
    question: {
      q: "Imagine you are keeping track of the number of books in a [library]. How could you organize the number of [fiction] and [nonfiction] books in different sections of the library?",
      a: "Make a [spreadsheet]: one [row] for each floor, one [column] for each kind of book. Type the [numbers] in the cells.", // unverified: the book asks, it has no answer
      img: "books",
    },
    words: [
      { w: "Enter data", m: "type text or numbers in a cell" },
      {
        w: "Enter key",
        m: "puts what you typed in the cell, goes one row down",
      },
      { w: "Column width", m: "how wide a column is" },
      { w: "Fill Color", m: "the button that colors the cell" },
      { w: "Cell Styles", m: "ready-made colors and looks for cells" },
    ],

    ideas: [
      {
        t: "Entering data",
        lines: [
          "[Click] the cell. [Type] your data.",
          "Then move to [another] cell.",
        ],
        img: "text",
        howto: "text",
      },
      {
        t: "Text and numbers together",
        lines: [
          "Type text and numbers in the [same] cell, like [Floor 1]?",
          "The spreadsheet treats it all as [text].",
        ],
        img: "text",
        howto: "text",
      },
      {
        t: "Move to another cell",
        lines: [
          "Press [Enter] or one of the [arrow keys] to move to another cell.",
          "[Enter] goes one row [down].",
        ],
        img: "text",
        howto: "text",
      },
      {
        t: "Left or right?",
        lines: [
          "[Text] always lines up on the [left] of the cell.",
          "[Numbers] always line up on the [right]. So you can tell them apart.",
        ],
        img: "numbers",
        howto: "numbers",
      },
      {
        t: "A mistake?",
        lines: [
          "Don't worry! [Click] the cell again.",
          "Type the right number or text. It takes the place of the old one.",
        ],
        img: "numbers",
      },
      {
        t: "Column width",
        lines: [
          "Long text in a narrow cell? Only [part] of it shows, but the rest is still there.",
          "Make the column [wider]: drag the [right edge] of its letter.",
        ],
        img: "wider",
        howto: "width",
      },
      {
        t: "Color a cell",
        lines: [
          "Add [color] to cells to make data stand out.",
          "[Home] tab → [Font] group → [Fill Color].",
        ],
        img: "fill",
        howto: "fill",
      },
      {
        t: "Cell Styles",
        lines: [
          "You can also change the cell's color with [Cell Styles].",
          "It is on the [Home] tab, in the [Styles] group.",
        ],
        img: "styles",
        howto: "styles",
      },
    ],

    howto: [
      {
        k: "text",
        t: "Enter text in cells",
        code: "5.3.1",
        ic: "🔤",
        img: "text",
        start: { app: "excel", xl: { sheet: "blank" } },
        steps: [
          { act: "click", t: "xl:c:A1", say: "Go to cell [A1]." },
          { act: "type", t: "xl:in", text: "Floors", say: "Type [Floors]." },
          {
            act: "key",
            t: "key:Right",
            key: "Right",
            say: "Press [→] to go to cell [B1].",
          },
          {
            act: "type",
            t: "xl:in",
            text: "Fiction",
            say: "Type [Fiction].",
          },
          {
            act: "key",
            t: "key:Right",
            key: "Right",
            say: "Press [→] to go to cell [C1].",
          },
          {
            act: "type",
            t: "xl:in",
            text: "Science",
            say: "Type [Science].",
          },
          { act: "click", t: "xl:c:A2", say: "Go to cell [A2]." },
          {
            act: "type",
            t: "xl:in",
            text: "Floor 1",
            say: "Type [Floor 1].",
          },
          {
            act: "key",
            t: "key:Enter",
            key: "Enter",
            say: "Press [Enter] to go to cell [A3].",
          },
          {
            act: "type",
            t: "xl:in",
            text: "Floor 2",
            say: "Type [Floor 2].",
          },
          {
            act: "key",
            t: "key:Enter",
            key: "Enter",
            say: "Press [Enter].",
          },
        ],
      },
      {
        k: "numbers",
        t: "Enter numbers in cells and save",
        code: "5.3.2",
        ic: "🔢",
        img: "numbers",
        start: { app: "excel", xl: { sheet: "blank", cells: LIB, act: "A4" } },
        steps: [
          { act: "click", t: "xl:c:B2", say: "Click cell [B2]." },
          { act: "type", t: "xl:in", text: "75", say: "Type [75]." },
          {
            act: "key",
            t: "key:Right",
            key: "Right",
            say: "Press [→] to go to cell [C2].",
          },
          { act: "type", t: "xl:in", text: "60", say: "Type [60]." },
          { act: "click", t: "xl:c:B3", say: "Click cell [B3]." },
          { act: "type", t: "xl:in", text: "80", say: "Type [80]." },
          {
            act: "key",
            t: "key:Right",
            key: "Right",
            say: "Press [→] to go to cell [C3].",
          },
          { act: "type", t: "xl:in", text: "90", say: "Type [90]." },
          {
            act: "key",
            t: "key:Enter",
            key: "Enter",
            say: "Press [Enter].",
          },
          { act: "click", t: "xl:save", say: "Now save: click [Save]." },
          {
            act: "type",
            t: "fd:name",
            text: "Library",
            say: "Type a name: [Library].",
          },
          { act: "click", t: "fd:ok", say: "Click [Save]." },
        ],
      },
      {
        k: "width",
        t: "Change the column width",
        code: "5.3.3",
        ic: "↔️",
        img: "wider",
        start: { app: "excel", xl: { sheet: "library", act: "A5" } },
        steps: [
          { act: "click", t: "xl:c:D1", say: "Go to cell [D1]." },
          {
            act: "type",
            t: "xl:in",
            text: "Total books",
            say: "Type [Total books].",
          },
          {
            act: "key",
            t: "key:Enter",
            key: "Enter",
            say: "Press [Enter].",
          },
          {
            act: "drag",
            t: "xl:edge:D",
            to: "xl:col:E",
            say: "Point to the [right edge] of column [D]: a double arrow. Hold and [drag] it to the right.",
          },
        ],
      },
      {
        k: "fill",
        t: "Color a cell",
        code: "5.3.4",
        ic: "🎨",
        img: "fill",
        start: {
          app: "excel",
          xl: { sheet: "library", cells: { D1: "Total books" }, act: "C4" },
        },
        steps: [
          { act: "click", t: "xl:c:A1", say: "Click cell [A1]." },
          {
            act: "click",
            t: "xl:fillarrow",
            say: "On the [Home] tab, in the [Font] group, click the [Fill Color] arrow.",
          },
          {
            act: "click",
            t: "xl:color:t7-1",
            say: "Click the color you want: [light blue].",
          },
          {
            act: "look",
            t: "xl:c:A1",
            say: "The color [fills] the cell.",
          },
        ],
      },
      {
        k: "styles",
        t: "Color a cell with Cell Styles",
        code: "Home › Cell Styles",
        ic: "🖌️",
        img: "styles",
        start: {
          app: "excel",
          xl: { sheet: "library", cells: { D1: "Total books" }, act: "C4" },
        },
        steps: [
          { act: "click", t: "xl:c:B1", say: "Click cell [B1]." },
          {
            act: "click",
            t: "xl:styles",
            say: "On the [Home] tab, in the [Styles] group, click [Cell Styles].",
          },
          { act: "click", t: "xl:style:good", say: "Click [Good]." },
        ],
      },
    ],

    games: [
      {
        k: "btn",
        t: "Which button or key?",
        en: "Enter, arrows, Fill Color, Cell Styles",
        ic: "🔘",
        items: [
          {
            type: "mc",
            q: "Give a cell a [background color].",
            opts: ["Fill Color", "Cell Styles", "Save"],
            oi: ["btn:excel:fill", "btn:excel:styles", "btn:excel:save"],
          },
          {
            type: "mc",
            q: "Choose a [ready-made] look, like [Good] or [Bad].",
            opts: ["Cell Styles", "Fill Color", "Save"],
            oi: ["btn:excel:styles", "btn:excel:fill", "btn:excel:save"],
          },
          {
            type: "mc",
            q: "Keep your work on the computer.",
            opts: ["Save", "Fill Color", "Cell Styles"],
            oi: ["btn:excel:save", "btn:excel:fill", "btn:excel:styles"],
          },
          {
            type: "mc",
            q: "Go to the cell [below].",
            opts: ["Enter ↩️", "Ctrl", "Shift"],
            emoji: "⬇️",
          },
          {
            type: "mc",
            q: "Go one cell to the [right].",
            opts: ["→", "←", "↑"],
            emoji: "➡️",
          },
        ],
      },
      {
        k: "side",
        t: "Left or right?",
        en: "Text on the left, numbers on the right",
        ic: "↔️",
        items: [
          {
            type: "mc",
            q: "You type [Floors] in a cell. Where does it line up?",
            opts: ["On the left", "On the right"],
            img: "numbers",
          },
          {
            type: "mc",
            q: "You type [75] in a cell. Where does it line up?",
            opts: ["On the right", "On the left"],
            img: "numbers",
          },
          {
            type: "mc",
            q: "You type [Floor 1]: text and a number together. Where does it line up?",
            opts: ["On the left", "On the right"],
            img: "numbers",
            x: "Text and numbers together are [text]: on the left.",
          },
          {
            type: "mc",
            q: "You type [90] in a cell. Where does it line up?",
            opts: ["On the right", "On the left"],
            img: "numbers",
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Text, numbers, width, color",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "To type in a cell, first [click] the cell.",
            a: true,
            img: "text",
          },
          {
            type: "tf",
            q: "Numbers line up on the [left] of the cell.",
            a: false,
            img: "numbers",
            x: "Numbers line up on the [right]. Text on the left.",
          },
          {
            type: "tf",
            q: "Made a mistake? Click the cell again and type the right one.",
            a: true,
            img: "numbers",
          },
          {
            type: "tf",
            q: "Text that is too long is [still there], even if you can't see all of it.",
            a: true,
            img: "width",
          },
          {
            type: "tf",
            q: "[Fill Color] is on the [Insert] tab.",
            a: false,
            img: "fill",
            x: "It is on the [Home] tab, in the [Font] group.",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Put the steps in the right order",
        ic: "🔢",
        items: [
          { type: "order", howto: "fill" },
          { type: "order", howto: "styles" },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Excel",
        en: "Type, color, make wider",
        ic: "📊",
        items: [
          {
            type: "sim",
            q: "Oops! B2 should be [70]. Fix it.",
            start: { app: "excel", xl: { sheet: "library", act: "A5" } },
            steps: [
              { act: "click", t: "xl:c:B2", say: "Click cell [B2]." },
              { act: "type", t: "xl:in", text: "70", say: "Type [70]." },
              {
                act: "key",
                t: "key:Enter",
                key: "Enter",
                say: "Press [Enter].",
              },
            ],
          },
          {
            type: "sim",
            q: "Color cell [C1] [yellow].",
            start: { app: "excel", xl: { sheet: "library", act: "A5" } },
            steps: [
              { act: "click", t: "xl:c:C1", say: "Click cell [C1]." },
              {
                act: "click",
                t: "xl:fillarrow",
                say: "Click the [Fill Color] arrow.",
              },
              {
                act: "click",
                t: "xl:color:yellow",
                say: "Click [Yellow] in the [Standard Colors].",
              },
            ],
          },
          {
            type: "sim",
            q: "Make column [A] wider.",
            start: { app: "excel", xl: { sheet: "library", act: "A5" } },
            steps: [
              {
                act: "drag",
                t: "xl:edge:A",
                to: "xl:col:B",
                say: "Drag the [right edge] of column [A] to the right.",
              },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "tf",
        t: "True or false",
        en: "Hands on! 1.1–1.4",
        ic: "✅",
        from: "Book p. 204 · Hands on! 1.1–1.4",
        keep: true,
        items: [
          // unverified: no key in the book
          {
            type: "tf",
            q: "If you type too much text in a cell, the extra words will be deleted from the cell.",
            a: false,
            img: "width",
            x: "The rest is [still there]. Make the column wider to see it.",
          },
          {
            type: "tf",
            q: "To make a column wider, you can drag the right edge of the column header at the top.",
            a: true,
            img: "wider",
          },
          {
            type: "tf",
            q: "You can go to the next row in a column by pressing the Enter key.",
            a: true,
            img: "text",
          },
          {
            type: "tf",
            q: 'You can change a cell\'s color on the "Home" tab in the "Styles" group using the "Cell Styles" option.',
            a: true,
            img: "styles",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 2.1–2.3",
        ic: "✏️",
        from: "Book pp. 204–205 · Hands on! 2.1–2.3",
        keep: true,
        items: [
          // unverified: the dropdown choices were closed in the screenshots; these are likely choices
          {
            type: "mc",
            q: "Press the ___ key or use one of the arrow keys on your keyboard to move to another cell.",
            opts: ["Enter", "Shift", "Space"],
            img: "text",
          },
          {
            type: "mc",
            q: "Press the Enter key or use one of the ___ keys on your keyboard to move to another cell.",
            opts: ["arrow", "number", "letter"],
            img: "../lesson-2/arrows",
          },
          {
            type: "mc",
            q: "The ___ option in Excel lets you change the background color of a cell.",
            opts: ["Fill Color", "Font Color", "Bold"],
            icon: "btn:excel:fill",
          },
          {
            type: "mc",
            q: "To make a column wider, ___ the right edge of the column header at the top.",
            opts: ["drag", "type", "delete"],
            img: "wider",
          },
        ],
      },
      {
        k: "think",
        t: "Think and answer",
        en: "Hands on! 3",
        ic: "💭",
        from: "Book p. 205 · Hands on! 3",
        items: [
          {
            type: "open",
            q: "Imagine you have a list of [animals] and their [weights]. How could you use Excel to organize the information into separate [columns]? Why is it easier to understand?",
            a: "Column [A]: the animal. Column [B]: its weight. One row for each animal. Each kind of information has its [own column], so you can [find] and [compare] the weights quickly.", // model answer
            img: "books",
          },
        ],
      },
      {
        k: "table",
        t: "Create a table and add color",
        en: "Hands on! 4",
        ic: "🎨",
        from: "Book p. 205 · Hands on! 4",
        keep: true,
        items: [
          {
            type: "sim",
            q: "Type the information of the picture.",
            img: "books",
            start: { app: "excel", xl: { sheet: "blank" } },
            steps: [
              { act: "click", t: "xl:c:A1", say: "Click cell [A1]." },
              {
                act: "type",
                t: "xl:in",
                text: "Floors",
                say: "Type [Floors].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              {
                act: "type",
                t: "xl:in",
                text: "Fiction",
                say: "Type [Fiction].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              {
                act: "type",
                t: "xl:in",
                text: "Science",
                say: "Type [Science].",
              },
              { act: "click", t: "xl:c:A2", say: "Click cell [A2]." },
              {
                act: "type",
                t: "xl:in",
                text: "Floor 1",
                say: "Type [Floor 1].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              { act: "type", t: "xl:in", text: "150", say: "Type [150]." },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              { act: "type", t: "xl:in", text: "180", say: "Type [180]." },
              { act: "click", t: "xl:c:A3", say: "Click cell [A3]." },
              {
                act: "type",
                t: "xl:in",
                text: "Floor 2",
                say: "Type [Floor 2].",
              },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              { act: "type", t: "xl:in", text: "210", say: "Type [210]." },
              { act: "key", t: "key:Right", key: "Right", say: "Press [→]." },
              { act: "type", t: "xl:in", text: "200", say: "Type [200]." },
              {
                act: "key",
                t: "key:Enter",
                key: "Enter",
                say: "Press [Enter].",
              },
            ],
          },
          {
            type: "sim",
            q: "Add the [colors] of the picture and [save] your spreadsheet.",
            img: "books",
            start: { app: "excel", xl: { sheet: "library2", act: "A5" } },
            steps: [
              {
                act: "drag",
                t: "xl:c:B1",
                to: "xl:c:B3",
                say: "Select [B1] to [B3]: hold on [B1] and drag down to [B3].",
              },
              {
                act: "click",
                t: "xl:fillarrow",
                say: "Click the [Fill Color] arrow.",
              },
              {
                act: "click",
                t: "xl:color:t5-1",
                say: "Click [light orange].",
              },
              {
                act: "drag",
                t: "xl:c:C1",
                to: "xl:c:C3",
                say: "Select [C1] to [C3].",
              },
              {
                act: "click",
                t: "xl:fillarrow",
                say: "Click the [Fill Color] arrow.",
              },
              {
                act: "click",
                t: "xl:color:t7-1",
                say: "Click [light blue].",
              },
              { act: "click", t: "xl:save", say: "Click [Save]." },
              {
                act: "type",
                t: "fd:name",
                text: "Library",
                say: "Type [Library].",
              },
              { act: "click", t: "fd:ok", say: "Click [Save]." },
            ],
          },
        ],
      },
    ],
  };
})();
