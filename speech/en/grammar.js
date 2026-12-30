// Grammar in English: the Ukrainian boards «Хто що робить?» (../uk/grammar.js) in English. who: 6 pronouns (English «you» is one
// word for one or many); verbs: stem + end[k] («play» + «s» = he plays; an empty ending leaves the verb as it is).
window.SPEECH_GRAMMAR = {
  lang: "en-US",
  who: [
    { w: "I", ic: "🙋‍♂️" },
    { w: "you", ic: "🫵" },
    { w: "he", ic: "👦" },
    { w: "she", ic: "👧" },
    { w: "we", ic: "🙋‍♂️👧" },
    { w: "they", ic: "👦👧" },
  ],
  example: 4,
  // «Alex and Mama → they» (real.html): real people and animals first, then their pronoun. w: who, p: the pronoun (he, she, it: the
  // verb adds s), ic: the picture, k: whose verbs. The verb is drawn from acts, another one in every question, so he learns the s
  // and not one verb by heart; only verbs that just take s. «we» is never an answer: for Alex himself «Alex and Mama» could be «we» too.
  real: {
    title: "Alex and Mama → they",
    one: ["he", "she", "it"],
    acts: {
      animal: [
        { v: "eat", act: "🍖" },
        { v: "sleep", act: "💤" },
        { v: "drink", act: "💧" },
        { v: "run", act: "💨" },
        { v: "jump", act: "⬆️" },
        { v: "play", act: "🎾" },
      ],
      person: [
        { v: "swim", act: "🏊" },
        { v: "read", act: "📖" },
        { v: "sing", act: "🎤" },
        { v: "eat", act: "🍎" },
        { v: "drink", act: "🥤" },
        { v: "sleep", act: "💤" },
        { v: "write", act: "✏️" },
        { v: "draw", act: "🖍️" },
        { v: "cook", act: "🍳" },
        { v: "play", act: "⚽" },
        { v: "run", act: "🏃" },
        { v: "speak", act: "💬" },
      ],
    },
    who: [
      { w: "The dog", p: "it", ic: "🐶", k: "animal" },
      { w: "The dogs", p: "they", ic: "🐶🐶", k: "animal" },
      { w: "Alex", p: "he", ic: "👦", k: "person" },
      { w: "Mama", p: "she", ic: "👩", k: "person" },
      { w: "Alex and Mama", p: "they", ic: "👦👩", k: "person" },
    ],
    // no other word for them: only in step 1
    me: [
      { w: "I", p: "I", ic: "🙋‍♂️", k: "person" },
      { w: "You", p: "you", ic: "🫵", k: "person" },
    ],
    fresh: [
      { w: "The cat", p: "it", ic: "🐱", k: "animal" },
      { w: "The horses", p: "they", ic: "🐴🐴", k: "animal" },
      { w: "Papa", p: "he", ic: "👨", k: "person" },
      { w: "Alex and Lucas", p: "they", ic: "👦👦", k: "person" },
    ],
    steps: [
      { t: "The dog eats", ic: "🐶" },
      { t: "Alex and Mama = they", ic: "👦👩" },
      { t: "They swim, they read", ic: "🏊📖" },
      { t: "Find the picture", ic: "🔎" },
      { t: "New ones", ic: "✨" },
    ],
  },
  verbs: [
    { t: "sleep", ic: "😴", stem: "sleep", end: ["", "", "s", "s", "", ""] },
    { t: "drink", ic: "🥤", stem: "drink", end: ["", "", "s", "s", "", ""] },
    { t: "sing", ic: "🎤", stem: "sing", end: ["", "", "s", "s", "", ""] },
    { t: "read", ic: "📖", stem: "read", end: ["", "", "s", "s", "", ""] },
    { t: "play", ic: "🧸", stem: "play", end: ["", "", "s", "s", "", ""] },
    { t: "swim", ic: "🏊", stem: "swim", end: ["", "", "s", "s", "", ""] },
    { t: "write", ic: "✍️", stem: "write", end: ["", "", "s", "s", "", ""] },
    { t: "eat", ic: "🍎", stem: "eat", end: ["", "", "s", "s", "", ""] },
    { t: "jump", ic: "🤸", stem: "jump", end: ["", "", "s", "s", "", ""] },
  ],
};
