// Візерунки (Мовлення): the data of the pattern games (shared/patterns.js). Everything here is shown in Ukrainian (the games have no voice).
// colors: a bead's colour, its word for each gender of the shape (m, f, n); shapes: g = the gender of the word.
// beads.levels: the repeating part, a letter per bead (AAB = two of one bead, then one of another), or {t, p: [several]};
// towers.levels: {t, step} (the step shown on arcs) or {t, steps: [several], hide: true} (not shown). t = the level's name on screen.
// frog.levels: {t, step} or {t, steps} (the frog's hop; never shown); odd.levels: {t, kind} or {t, kinds}, steps for numbers;
// beds.levels: {t, k} (carrots in a row) or {t, ks}; tree.levels: {t, k} (each row k times the one below) or {t, ks}.
window.PATTERNS = {
  lang: "uk-UA",
  group: "Візерунки",
  texts: {
    home: "← Усі ігри",
    ask: "Що далі?",
    howto: "Показати, як грати",
    progress: (d, n) => `Зроблено ${d} з ${n}`,
    level: "Рівень",
    levels: "Рівні",
    start: "▶ Почати",
    well: "Молодець!",
    first: (s, n) => `З першого разу: <b>${s}</b> з ${n}`,
    again: "🔁 Ще раз",
    next: "Далі →",
  },
  colors: [
    { fill: "#e8661a", m: "помаранчевий", f: "помаранчева", n: "помаранчеве" },
    { fill: "#3474cf", m: "синій", f: "синя", n: "синє" },
    { fill: "#2c9b4f", m: "зелений", f: "зелена", n: "зелене" },
    { fill: "#ffe14d", m: "жовтий", f: "жовта", n: "жовте" },
    { fill: "#8a5cc9", m: "фіолетовий", f: "фіолетова", n: "фіолетове" },
  ],
  shapes: [
    { id: "circle", t: "коло", g: "n" },
    { id: "square", t: "квадрат", g: "m" },
    { id: "triangle", t: "трикутник", g: "m" },
    { id: "star", t: "зірка", g: "f" },
    { id: "heart", t: "серце", g: "n" },
  ],
  beads: {
    title: "Намистинки",
    hint: "Подивись на намисто і вибери, яка намистинка буде далі.",
    n: 6,
    levels: [
      "AB",
      "AAB",
      "ABB",
      "ABC",
      "AABB",
      // the rule is not said: each item takes one of these
      { t: "?", p: ["AB", "AAB", "ABB", "ABC", "AABB"] },
    ],
  },
  towers: {
    title: "Башточки",
    hint: "Подивись, як змінюються башточки, і вибери наступну башточку.",
    n: 6,
    levels: [
      { t: "+1", step: 1 },
      { t: "+2", step: 2 },
      { t: "+3", step: 3 },
      { t: "−1", step: -1 },
      { t: "−2", step: -2 },
      // the step is not shown or named: no arcs, each item takes one of these steps
      { t: "↑ ?", steps: [1, 2, 3], hide: true },
      { t: "↓ ?", steps: [-1, -2, -3], hide: true },
      { t: "?", steps: [1, 2, 3, -1, -2, -3], hide: true },
    ],
  },
  frog: {
    title: "Жабка",
    hint: "Подивись, як стрибає жабка, і вибери, на який камінець вона стрибне далі.",
    n: 6,
    levels: [
      { t: "+1", step: 1 },
      { t: "+2", step: 2 },
      { t: "+3", step: 3 },
      { t: "−1", step: -1 },
      { t: "−2", step: -2 },
      // the step is not named
      { t: "↑ ?", steps: [1, 2, 3, 4] },
      { t: "↓ ?", steps: [-1, -2, -3, -4] },
      { t: "?", steps: [1, 2, 3, 4, -1, -2, -3, -4] },
    ],
  },
  odd: {
    title: "Зайве",
    ask: "Що зайве?",
    hint: "Подивись на ряд і торкнися того, що не підходить.",
    n: 6,
    // kind: shape (the shapes repeat), color (the colours repeat), number (the numbers go up or down by a step);
    // kinds: each item one of them
    levels: [
      { t: "Форми", kind: "shape" },
      { t: "Кольори", kind: "color" },
      { t: "Числа 1", kind: "number", steps: [1, 2] },
      { t: "Числа 2", kind: "number", steps: [3, 4, -1, -2, -3] },
      {
        t: "?",
        kinds: ["shape", "color", "number"],
        steps: [1, 2, 3, -1, -2],
      },
    ],
  },
  beds: {
    title: "Грядки",
    hint: "На кожній грядці на один ряд морквин більше. Скільки морквин буде на наступній грядці?",
    n: 6,
    // k: carrots in a row (the times table); ks: each item one of them (the table is not named)
    levels: [
      { t: "×2", k: 2 },
      { t: "×3", k: 3 },
      { t: "×5", k: 5 },
      { t: "×10", k: 10 },
      { t: "?", ks: [2, 3, 5, 10] },
    ],
  },
  tree: {
    title: "Дерево",
    hint: "З кожного листочка виростає кілька нових. Скільки листочків буде в наступному ряду?",
    n: 6,
    // k: each row is k times the one below; ks: each item one of them (not named)
    levels: [
      { t: "×2", k: 2 },
      { t: "×3", k: 3 },
      { t: "×5", k: 5 },
      { t: "×10", k: 10 },
      { t: "?", ks: [2, 3, 5, 10] },
    ],
  },
};
