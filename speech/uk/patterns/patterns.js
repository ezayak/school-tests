// Візерунки (Мовлення): the data of the pattern games (shared/patterns.js). Everything here is shown and said in Ukrainian.
// colors: a bead's colour, its word for each gender of the shape (m, f, n); shapes: g = the gender of the word.
// beads.levels: the repeating part, a letter per bead (AAB = two of one bead, then one of another); towers.levels: the step.
window.PATTERNS = {
  lang: "uk-UA",
  group: "Візерунки",
  texts: {
    home: "← Усі ігри",
    ask: "Що далі?",
    howto: "Показати, як грати",
    listen: "Послухати",
    progress: (d, n) => `Зроблено ${d} з ${n}`,
    level: "Рівень",
    levels: "Рівні",
    start: "▶ Почати",
    retry: "Спробуй ще.",
    well: "Молодець!",
    done: "Готово!",
    first: (s, n) => `З першого разу: <b>${s}</b> з ${n}`,
    again: "🔁 Ще раз",
    next: "Далі →",
    warn: "На цьому пристрої може не бути українського голосу.",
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
    hint: "Подивись на намисто, послухай і вибери, яка намистинка буде далі.",
    n: 6,
    levels: ["AB", "AAB", "ABB", "ABC", "AABB"],
  },
  towers: {
    title: "Башточки",
    hint: "Подивись, як ростуть башточки, послухай числа і вибери наступну башточку.",
    n: 6,
    levels: [
      { t: "+1", step: 1 },
      { t: "+2", step: 2 },
      { t: "−1", step: -1 },
    ],
  },
};
