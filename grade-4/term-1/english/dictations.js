// English · Grade 4 · Term 1. Add one entry per lesson, dictation or story (newest last), and its files to "also" in games.js for offline use.
window.ENGLISH = {
  grade: 4,
  term: 1,
  heading: "Lessons, dictations & stories",
  intro:
    "Pick a lesson, a dictation or a story. Lessons have the booklet stories, words, grammar and idioms with moving pictures, games and the booklet exercises. Everything is read aloud.",
  items: [
    {
      kind: "Lesson",
      title: "Unit 1 · Week 3",
      sound: "Compound sentences",
      words:
        "FANBOYS · long e · 8 words · The Talent Show, Stormy Weather, An Honestly Fun Camp, A Surprise for Emily",
      note: "5 stories · 15 exercise sets",
      path: "unit1-week3.html",
    },
    {
      kind: "Lesson",
      title: "Unit 1 · Week 4",
      sound: "Complex sentences",
      words: "Clauses · subordinating conjunctions · long i · 12 idioms",
      note: "12 idioms · 15 exercise sets",
      path: "unit1-week4.html",
    },
    {
      kind: "Lesson",
      title: "Unit 1 · Week 5",
      sound: "Run-on sentences",
      words:
        "Fragments · long o · suffixes · 8 words · Dollars and Sense, Start Small, Think Big, A Helping Hand, homework, pets",
      note: "5 texts · 17 exercise sets",
      path: "unit1-week5.html",
    },
    {
      kind: "Dictation",
      title: "Unit 1 · Week 3",
      sound: "Long e",
      date: "28 Sep",
      words: "zebra, deed, concrete, belief, honey, breathe, family, receive",
      note: "8 words & 8 sentences",
      path: "english-dictation-unit1-week3.html",
    },
    {
      kind: "Dictation",
      title: "Unit 1 · Week 4",
      sound: "Long i",
      date: "26 Oct",
      words:
        "climb, pies, die, fright, slight, drive, shy, minding, pride, sly",
      note: "10 words & 10 sentences",
      path: "english-dictation-unit1-week4.html",
    },
    {
      kind: "Story",
      title: "The Dream Team",
      sound: "Realistic fiction",
      words:
        "Read along, summary, questions · Paired read: Making a Difference",
      note: "15 pages · 27 questions",
      path: "story-dream-team.html",
    },
    ...[
      [
        "The Talent Show",
        "Shared read · Unit 1 Week 3",
        "story-talent-show.html",
        "7 pages · 12 questions",
      ],
      [
        "Stormy Weather",
        "Classwork booklet · Unit 1 Weeks 3–4",
        "story-stormy-weather.html",
        "8 pages · 10 questions",
      ],
      [
        "An Honestly Fun Camp",
        "Homework booklet · Unit 1 Week 3",
        "story-honest-camp.html",
        "9 pages · 8 questions",
      ],
      [
        "A Surprise for Emily",
        "Homework booklet · Unit 1 Week 3",
        "story-surprise-emily.html",
        "6 pages · 7 questions",
      ],
      [
        "A Helping Hand",
        "Classwork booklet · Unit 1 Week 5",
        "story-helping-hand.html",
        "5 pages · 11 questions",
      ],
      [
        "Should Kids Have Homework Every Day?",
        "Homework booklet · Unit 1 Week 5",
        "story-homework.html",
        "4 pages · 6 questions",
      ],
      [
        "Should Kids Have Pets?",
        "Homework booklet · Unit 1 Week 5",
        "story-pets.html",
        "5 pages · 6 questions",
      ],
      [
        "Dollars and Sense",
        "Shared read · Unit 1 Week 5",
        "story-dollars-sense.html",
        "5 pages · 22 questions",
      ],
      [
        "Start Small, Think Big",
        "Leveled reader · Unit 1 Week 5 · Paired read: Spending and Saving",
        "story-start-small.html",
        "15 pages · 33 questions",
      ],
    ].map(([title, words, path, note]) => ({
      kind: "Story",
      title,
      sound: /Should|Helping|Dollars|Start/.test(title)
        ? "Argumentative text"
        : "Realistic fiction",
      words,
      note,
      path,
    })),
    // Term 2: files in grade-4/term-2/english/
    {
      kind: "Lesson",
      title: "Unit 2 · Week 5",
      sound: "Combining sentences",
      words:
        "Phrases, appositives, interjections · suffixes · similes & metaphors · 4 words · Deer, The Nautilus, The Beauty of Nature, The Magic of Rain, Putting On an Act",
      note: "4 poems · 19 exercise sets",
      path: "../../term-2/english/unit2-week5.html",
      term: 2,
    },
    {
      kind: "Dictation",
      title: "Unit 2 · Week 5",
      sound: "Suffixes",
      date: "16 Nov",
      words:
        "hardly, wonderful, darkness, shapeless, clearest, spoonful, carefully, painless, illness, slowly",
      note: "10 words & 10 sentences",
      path: "../../term-2/english/english-dictation-unit2-week5.html",
      term: 2,
    },
    ...[
      [
        "Animal Poems",
        "Book Shared Read · Dog, The Eagle, Chimpanzee, Rat · Unit 2 Week 5",
        "story-animal-poems.html",
        "4 poems · 20 questions",
      ],
      [
        "Deer",
        "Classwork booklet · Unit 2 Week 5",
        "story-deer.html",
        "6 stanzas · 12 questions",
      ],
      [
        "The Nautilus",
        "Classwork booklet · Unit 2 Week 5",
        "story-nautilus.html",
        "2 stanzas · 7 questions",
      ],
      [
        "The Beauty of Nature",
        "Homework booklet · Unit 2 Week 5 · haiku",
        "story-beauty-nature.html",
        "1 haiku · 6 questions",
      ],
      [
        "The Magic of Rain",
        "Homework booklet · Unit 2 Week 5",
        "story-magic-rain.html",
        "3 stanzas · 7 questions",
      ],
      [
        "Putting On an Act",
        "Leveled Reader · Unit 2 Week 5 · Graded Homework 1 (due 16 Dec)",
        "story-putting-act.html",
        "4 chapters, 3 haiku · 26 questions",
      ],
    ].map(([title, words, path, note]) => ({
      kind: "Story",
      title,
      sound: "Poetry",
      words,
      note,
      path: "../../term-2/english/" + path,
      term: 2,
    })),
    {
      kind: "Lesson",
      title: "Unit 3 · Week 2",
      sound: "Verb tenses",
      words:
        "Past, present, future · simple and progressive · subject-verb agreement · silent letters · context clues · How Vera Helped",
      note: "1 story · 18 exercise sets",
      path: "../../term-2/english/unit3-week2.html",
      term: 2,
    },
    {
      kind: "Dictation",
      title: "Unit 3 · Week 2",
      sound: "Silent letters",
      date: "15 Dec",
      words:
        "wrinkle, answer, knives, lambs, honor, resign, doubtful, plumber, known, hour",
      note: "10 words & 10 sentences",
      path: "../../term-2/english/english-dictation-unit3-week2.html",
      term: 2,
    },
    {
      kind: "Story",
      title: "How Vera Helped",
      sound: "Realistic fiction",
      words: "Classwork booklet · Unit 3 Week 2",
      note: "8 pages · 7 questions",
      path: "../../term-2/english/story-vera.html",
      term: 2,
    },
    {
      kind: "Lesson",
      title: "Unit 3 · Week 5",
      sound: "Irregular verbs",
      words:
        "Irregular past verbs · compound words · 8 words · Greek roots · Food for Thought, bedtime, dessert",
      note: "3 texts · 16 exercise sets",
      path: "../../term-2/english/unit3-week5.html",
      term: 2,
    },
    ...[
      [
        "Food for Thought",
        "Classwork booklet · Unit 3 Week 5 · hydroponics",
        "story-food-thought.html",
        "6 pages · 7 questions",
      ],
      [
        "Should Kids Be Allowed to Choose Their Own Bedtime?",
        "Homework booklet · Unit 3 Week 5",
        "story-bedtime.html",
        "4 pages · 4 questions",
      ],
      [
        "Should Kids Be Allowed to Have Dessert Every Day?",
        "Homework booklet · Unit 3 Week 5",
        "story-dessert.html",
        "4 pages · 4 questions",
      ],
      [
        "The Battle Against Pests",
        "Leveled Reader · Unit 3 Week 5",
        "story-battle-pests.html",
        "4 chapters, 1 paired read · 25 questions",
      ],
    ].map(([title, words, path, note]) => ({
      kind: "Story",
      title,
      sound: "Argumentative text",
      words,
      note,
      path: "../../term-2/english/" + path,
      term: 2,
    })),
  ],
};
