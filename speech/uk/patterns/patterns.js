// Візерунки (Мовлення): the data of the pattern games (shared/patterns.js). Everything here is shown in Ukrainian (the games have no voice).
// colors: a bead's colour, its word for each gender of the shape (m, f, n); shapes: g = the gender of the word.
// beads.levels: the repeating part, a letter per bead (AAB = two of one bead, then one of another), or {t, p: [several]};
// towers.levels: {t, step} (the step shown on arcs) or {t, steps: [several], hide: true} (not shown). t = the level's name on screen.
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
};
