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
  // «Alex and Mama → they» (real.html): real people and animals first, then their pronoun. w: who, p: the pronoun, v: the verb
  // (he, she, it add s), ic / act: the pictures of who and of the verb. «we» is never an answer: for Alex himself
  // «Alex and Mama» could be «we» too.
  real: {
    title: "Alex and Mama → they",
    one: ["he", "she", "it"],
    who: [
      { w: "The dog", p: "it", v: "eat", ic: "🐶", act: "🍖" },
      { w: "The dogs", p: "they", v: "eat", ic: "🐶🐶", act: "🍖" },
      { w: "Alex", p: "he", v: "swim", ic: "👦", act: "🏊" },
      { w: "Mama", p: "she", v: "swim", ic: "👩", act: "🏊" },
      { w: "Alex and Mama", p: "they", v: "swim", ic: "👦👩", act: "🏊" },
    ],
    // no other word for them: only in step 1
    me: [
      { w: "I", p: "I", v: "swim", ic: "🙋‍♂️", act: "🏊" },
      { w: "You", p: "you", v: "swim", ic: "🫵", act: "🏊" },
      { w: "You", p: "you", v: "sing", ic: "🫵", act: "🎤" },
    ],
    fresh: [
      { w: "The cat", p: "it", v: "drink", ic: "🐱", act: "🥛" },
      { w: "The birds", p: "they", v: "sing", ic: "🐦🐦", act: "🎵" },
      { w: "Papa", p: "he", v: "read", ic: "👨", act: "📖" },
      { w: "Alex and Lucas", p: "they", v: "jump", ic: "👦👦", act: "🤸" },
    ],
    steps: [
      { t: "The dog eats", ic: "🐶" },
      { t: "Alex and Mama = they", ic: "👦👩" },
      { t: "They swim", ic: "🏊" },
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
