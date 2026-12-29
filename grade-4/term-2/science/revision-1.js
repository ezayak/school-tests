// Science · Grade 4 · Term 2 · Mid-term revision (Wave Quest): Topic 3 « Waves and Information » · Lesson 1 « Properties of Waves ».
// A Quest for shared/quest.js (format at the top of that file). Its card is in games.js (Grade 4 · Term 2 · Mid-term exam).
// Source: the parent's note for the Mid-term 2 exam: Lesson 1 (the properties of waves), Booklet pp. 2–6, Science Book pp. 108–112.
// Keys: 20261122-wave practice sheet - answer key.pdf (pp. 1–2, booklet pp. 2–3) and 20261122-ELS19_NA_04_T3_L1_Quiz_AK.pdf (p. 1, booklet pp. 4–6):
// every answer of the practice sheet and the Lesson Quiz is the key's (they are the lesson's answers too).
// Reuses the lesson grade-4/science/topic-3/lesson-1.js (booklet, Lesson Quiz, Graded Homework (1), the teacher's slides, the book):
// its questions as Quest questions, its pictures (imgDir points to the lesson's folder).
// Changed to fit the Quest: the slides' « put in order » (the drum) became « what comes first / next » questions;
// the book's open questions (Lesson Check) became choose questions with the lesson's model answer as the right one;
// the lesson's key words became matching rounds; the lesson's animated scenes became emoji.
// Left out: nothing of booklet pp. 2–6; the Learn cards (the lesson has them).

// a question: pic = a picture name in the lesson's folder (e-crest, label-wave …) or emoji; o = the answers, the right one first
const q = (q, pic, o, x, more) => ({
  l: 1,
  ...(/^[a-z]/.test(pic) ? { p: pic } : { e: pic }),
  q,
  o,
  x,
  ...more,
});
const TF = ["True", "False"];
const tf = (s, pic, yes, x) => q(s, pic, TF, x, { k: 1, c: yes ? 0 : 1 });
const PARTS = ["Wavelength", "Crest", "Amplitude", "Trough"];
const LONGP = ["Wavelength", "Compression", "Rarefaction"];
const TL = ["Transverse wave", "Longitudinal wave"];
// right first, then the other words of the list
const pick = (right, list) => [right, ...list.filter((w) => w !== right)];
const type = (s, pic, tr, x) => q(s, pic, tr ? TL : [TL[1], TL[0]], x);

window.QUEST = {
  key: "g4sci-t2-mid",
  hub: "../../../index.html",
  eyebrow: "Grade 4 Science · Mid-term 2 revision",
  title: ["Wave", "Quest"],
  imgDir: "../../science/topic-3/img/lesson-1",
  cover: "surfer",
  chips: [
    ["Parts of a wave", "cool"],
    ["Transverse & longitudinal", "pe"],
    ["Amplitude & frequency", "heat"],
    ["Medium & energy", "green"],
    ["Graded Homework 1", "ke"],
  ],
  lessons: [{ n: 1, l: "L1 · Properties of waves" }],
  games: { every: 10, secs: 120, bonus: 30 },
  mc: [
    /* ===== Booklet p. 2–3 · Practice sheet (key: wave practice sheet - answer key) ===== */
    ...[
      [
        "1",
        "Wavelength",
        "Box 1 is over the line from one crest to the next crest: the wavelength.",
      ],
      ["2", "Crest", "Box 2 is at the top of the wave: the crest."],
      [
        "3",
        "Amplitude",
        "Box 3 is beside the arrow from the middle line up to the crest: the amplitude.",
      ],
      ["4", "Trough", "Box 4 is at the bottom of the wave: the trough."],
    ].map(([n, right, x]) =>
      q(
        `Practice sheet 1. Label the wave. What is box ${n}?`,
        "label-wave",
        pick(right, PARTS),
        x,
      ),
    ),
    q(
      "… is the disturbance that carries energy and travels in a repeating pattern.",
      "surfer",
      ["Wave", "Frequency", "Wave period"],
      "A wave carries energy. Its energy moves the surfer.",
    ),
    q(
      "… waves can travel through empty space.",
      "sun-earth",
      ["Light", "Sound", "Water"],
      "Light needs no medium: it comes from the Sun to the Earth through empty space.",
    ),
    q(
      "The greatest height (crest) of the wave from the resting position is called …",
      "amplitude",
      ["Amplitude", "Wavelength", "Frequency"],
      "From the middle line up to the crest: that height is the amplitude.",
    ),
    q(
      "The distance between similar points (from crest to crest or trough to trough) of the wave is called …",
      "e-wavelength",
      ["Wavelength", "Frequency", "Wave period"],
      "From one crest to the next crest is one wavelength.",
    ),
    q(
      "… is the number of wave repetitions in a certain amount of time.",
      "frequency",
      ["Frequency", "Wavelength", "Wave period"],
      "Count the waves in 1 second: that is the frequency.",
    ),
    q(
      "The … is the wave that moves perpendicular to the direction of particle.",
      "e-perpendicular",
      TL,
      "The particles go up and down, the wave goes sideways: a transverse wave.",
    ),
    q(
      "The … is the wave that moves in the same direction as the particles.",
      "e-parallel",
      [TL[1], TL[0]],
      "The particles go back and forth the same way as the wave: a longitudinal wave.",
    ),
    ...[
      [
        "1",
        "Wavelength",
        "Box 1 is over the arrow from one squeezed part to the next: the wavelength.",
      ],
      [
        "2",
        "Compression",
        "Box 2 points where the coils are squeezed close together: a compression.",
      ],
      [
        "3",
        "Rarefaction",
        "Box 3 points where the coils are spread out: a rarefaction.",
      ],
    ].map(([n, right, x]) =>
      q(
        `Practice sheet 3. Label the wave. What is box ${n}?`,
        "label-long",
        pick(right, LONGP),
        x,
      ),
    ),
    q(
      "This type of wave is called a …",
      "label-long",
      [TL[1], TL[0]],
      "It squeezes together and spreads out: a longitudinal wave.",
    ),

    /* ===== Booklet p. 4–6 · Lesson Quiz (key: ELS19 T3 L1 Quiz AK) ===== */
    ...["Wavelength", "Crest", "Amplitude", "Trough"].map((right, i) =>
      q(
        `Quiz 1. Gabriella's model of a transverse wave. What is box ${i + 1}?`,
        "label-wave",
        pick(right, PARTS),
        `The key: 1 wavelength, 2 crest, 3 amplitude, 4 trough. Box ${i + 1} is the ${right.toLowerCase()}.`,
      ),
    ),
    q(
      "Quiz 2. A transverse wave moves … to the particle motion.",
      "e-perpendicular",
      ["perpendicular", "parallel"],
      "Perpendicular: the particles go up and down, the wave goes sideways.",
    ),
    q(
      "Quiz 2. A … wave moves in the same direction as the particle motion.",
      "e-parallel",
      ["longitudinal", "taller"],
      "In a longitudinal wave the particles move the same way as the wave.",
    ),
    q(
      "Quiz 3. Armando's table. Which heading describes wavelength?",
      "wave-table",
      [
        "A. Wave",
        "B. Number of crests",
        "C. Distance between crests",
        "D. Height of crests",
      ],
      "Wavelength = the distance from one crest to the next.",
      { k: 1, c: 2 },
    ),
    q(
      "Quiz 4. The height of the crest represents the … of a wave.",
      "wave-table",
      ["amplitude", "wavelength", "frequency"],
      "The height of the crest is the amplitude.",
    ),
    q(
      "Quiz 4. Based on the table, the height of the wave is not dependent on the …",
      "e-q-r",
      ["frequency", "wave speed"],
      "Q and R both have 4 crests, but they are 10 cm and 20 cm high. The height does not depend on the frequency.",
    ),
    q(
      "Quiz 5. Picture 1 is wave …",
      "armando-waves",
      ["T", "S"],
      "Picture 1 has 8 short crests: wave T (8 crests, 10 cm).",
    ),
    q(
      "Quiz 5. Picture 2 is wave …",
      "armando-waves",
      ["S", "T"],
      "Picture 2 has 8 tall crests: wave S (8 crests, 20 cm).",
    ),
    q(
      "Quiz 6. Which feature on a model of an ocean wave is the best evidence that waves transfer energy?",
      "🌊 🛶",
      [
        "A. Show an ocean wave pushing a raft toward the shore.",
        "B. Label the wavelength of an ocean wave as 300 centimeters.",
        "C. Label the amplitude of an ocean wave as 300 centimeters.",
        "D. Show the different colors of an ocean wave.",
      ],
      "Energy makes things move. The wave moves the raft: that shows the energy.",
      { k: 1 },
    ),

    /* ===== Graded Homework (1), Term 2 ===== */
    q(
      "The material through which a wave travels is called a …",
      "🔔 〰️ 👂",
      ["Medium", "Vibration", "Frequency", "Wavelength"],
      "A medium is the material: air, water or wood. Sound travels through the air to your ear.",
    ),
    q(
      "Which wave can travel through empty space?",
      "sun-earth",
      ["Light wave", "Sound wave", "Water wave", "All waves"],
      "Light needs no medium: it comes from the Sun through empty space.",
    ),
    q(
      "The distance between two trough points on a wave is called …",
      "e-trough",
      ["Wavelength", "Amplitude", "Frequency", "Wave speed"],
      "From one trough to the next trough is one wavelength.",
    ),
    q(
      "… is the number of waves in a certain amount of time.",
      "frequency",
      ["Frequency", "Amplitude", "Wavelength", "Wave speed"],
      "Count the waves in 1 second: that is the frequency.",
    ),
    q(
      "Which characteristic describes how high a wave is from its resting position?",
      "amplitude",
      ["Amplitude", "Frequency", "Wavelength", "Wave speed"],
      "From the middle (rest) up to the crest: that height is the amplitude.",
    ),
    tf(
      "A wave is a disturbance that carries energy.",
      "surfer",
      true,
      "True. A wave is a disturbance that carries energy.",
    ),
    tf(
      "High-frequency waves have fewer repetitions in a certain amount of time.",
      "e-freq-high",
      false,
      "False. High frequency = many waves in 1 second, not fewer.",
    ),
    tf(
      "High frequency of waves has short wavelength.",
      "frequency",
      true,
      "True. Many waves fit in 1 second only if each wave is short.",
    ),
    tf(
      "Transverse waves consist of rarefactions and compressions.",
      "e-compression",
      false,
      "False. Compressions and rarefactions are in a longitudinal wave. A transverse wave has crests and troughs.",
    ),
    tf(
      "Longitudinal waves are moving along the particles in the same direction.",
      "e-longitudinal",
      true,
      "True. In a longitudinal wave the particles go back and forth the same way as the wave.",
    ),

    /* ===== Book pp. 108–112 and the teacher's slides ===== */
    q(
      "… and … are types of waves.",
      "sun-earth",
      ["Light and sound", "Rocks and sand", "Wood and glass"],
      "Light and sound are waves.",
    ),
    q(
      "The disturbances that cause waves are …",
      "tuning-fork",
      ["vibrations", "colors", "shadows"],
      "A vibration: something moves back and forth. It makes a wave.",
    ),
    q(
      "One back-and-forth motion causes one …",
      "tuning-fork",
      ["complete wave", "medium", "trough"],
      "One back-and-forth = one complete wave.",
    ),
    q(
      "Other waves need a material to travel through. This material is called a …",
      "🌬️ 💧 🪵",
      ["medium", "crest", "frequency"],
      "A medium is air, water or wood. Sound needs a medium. Light does not.",
    ),
    q(
      "The wave speed is … a wave travels.",
      "💡 🔊 🌊 🏁",
      ["how fast", "how high", "how loud"],
      "Wave speed: how fast a wave travels.",
    ),
    q(
      "Which wave is the fastest?",
      "💡 🔊 🌊",
      ["Light", "Sound", "Water wave"],
      "Light is faster than sound, and sound is faster than a water wave.",
    ),
    q(
      "In a storm, what comes first?",
      "⚡ 🔊",
      ["We see the lightning", "We hear the thunder"],
      "Light is faster than sound: we see lightning before we hear thunder.",
    ),
    q(
      "Why is it silent in outer space?",
      "🧑‍🚀 🔇",
      [
        "Sound needs a medium. In space there is no air.",
        "Space is too cold for sound.",
        "Sound is faster than light.",
      ],
      "Sound needs air to travel. There is no air in space, so there is no sound.",
    ),
    q(
      "Wave characteristics depend on the … that causes the wave.",
      "drummer",
      ["vibration", "color", "medium"],
      "Hit the drum hard: a big vibration, a loud sound. Softly: a small vibration, a quiet sound.",
    ),
    q(
      "How a drum makes a sound. What happens first?",
      "drummer",
      [
        "The drumsticks make the drum's surface move back and forth.",
        "The drum's surface pushes the air near it.",
        "A sound wave travels in the air.",
      ],
      "First the hit makes the surface vibrate. Then it pushes the air. Then the sound wave travels.",
    ),
    q(
      "The drum's surface moves back and forth. What happens next?",
      "🥁 💨",
      [
        "It pushes the air near it.",
        "The drumsticks hit the drum.",
        "The sound stops.",
      ],
      "The vibrating surface pushes the air. This makes a sound wave in the air.",
    ),
    q(
      "… amplitude sound waves are louder than low amplitude sound waves.",
      "e-loud",
      ["High", "Low"],
      "Big amplitude = loud. Small amplitude = quiet.",
    ),
    q(
      "A sound wave with a small amplitude is …",
      "e-quiet",
      ["quiet", "loud"],
      "Small amplitude = quiet sound.",
    ),
    q(
      "High frequency sound waves have a … pitch.",
      "🐦 🐻",
      ["higher", "lower"],
      "Pitch: how high or low a sound is. Many waves each second = a high sound, like a bird.",
    ),
    q(
      "More frequent waves are …, even in the same medium.",
      "e-freq-high",
      ["shorter", "longer"],
      "Many waves in 1 second: each wave is shorter.",
    ),
    type(
      "Particles move up and down. The wave moves sideways.",
      "e-transverse",
      true,
      "Up and down, the wave sideways: a transverse wave.",
    ),
    type(
      "It has crests and troughs.",
      "e-crest",
      true,
      "Crests and troughs are the top and bottom of a transverse wave.",
    ),
    type(
      "It squeezes together and spreads out.",
      "e-compression",
      false,
      "Squeeze (compression) and spread (rarefaction): a longitudinal wave.",
    ),
    type(
      "A sound wave in the air.",
      "🔔 〰️ 👂",
      false,
      "Sound waves are longitudinal: the air is squeezed and spread out.",
    ),
    type(
      "Shake a rope up and down.",
      "e-transverse",
      true,
      "The rope goes up and down, the wave goes along it: a transverse wave.",
    ),
    q(
      "A wave passes an anchored boat. The boat …",
      "boat",
      ["moves up and down", "is pushed to the shore"],
      "The wave carries energy, not the water, so the boat only goes up and down.",
    ),
    q(
      "You send a wave along a spring. After the wave has passed, the coils …",
      "longitudinal",
      ["return to their place", "move to the end of the spring"],
      "The wave transfers the energy. The coils move back and forth, then stop where they were.",
    ),
    q(
      "Transfer means to …",
      "📦 ➡️",
      ["relocate (move to another place)", "make bigger", "stop"],
      "Transfer = move to another place. A wave transfers energy.",
    ),
    q(
      "A pebble falls into a pond. The waves get … as they spread.",
      "🪨 💧 ⭕",
      ["smaller", "bigger"],
      "The energy is not lost: it spreads over a bigger area, so the waves get smaller.",
    ),
    q(
      "Two waves: one has more repetitions per second. How is it different?",
      "e-freq-high",
      [
        "It has a higher frequency and a shorter wavelength.",
        "It has a lower frequency and a longer wavelength.",
        "It is quieter.",
      ],
      "More waves each second = higher frequency and shorter wavelength.",
    ),
    q(
      "A tsunami is a giant water wave. Why is it dangerous when it reaches land?",
      "🌊 🏠",
      [
        "It carries a lot of energy: it can destroy buildings.",
        "It is very cold.",
        "It is very quiet.",
      ],
      "A big wave carries a lot of energy.",
    ),
    q(
      "Why does a surfer paddle at a certain speed?",
      "surfer",
      [
        "To move at the same speed as the wave.",
        "To make the wave bigger.",
        "To stop the wave.",
      ],
      "At the same speed as the wave, the wave can carry the surfer.",
    ),
  ],
  mt: [
    {
      l: 1,
      t: "Match each word to its meaning",
      p: [
        ["⬆️", "Crest", "the top of a wave"],
        ["⬇️", "Trough", "the bottom of a wave"],
        ["📏", "Amplitude", "how high the wave is from the middle"],
        ["↔️", "Wavelength", "the distance from one crest to the next"],
        ["⏱️", "Frequency", "how many waves in a certain time"],
      ],
    },
    {
      l: 1,
      t: "Match each word to its meaning",
      p: [
        ["🌊", "Wave", "carries energy in a repeating pattern"],
        ["📳", "Vibration", "something moves back and forth"],
        ["🌬️", "Medium", "the material a wave travels through"],
        ["🏃", "Wave speed", "how fast a wave travels"],
        ["📦", "Transfer", "to move to another place"],
      ],
    },
    {
      l: 1,
      t: "Match each word to its meaning",
      p: [
        [
          "↕️",
          "Transverse wave",
          "particles move up and down, the wave moves sideways",
        ],
        [
          "↔️",
          "Longitudinal wave",
          "particles move back and forth, the same way as the wave",
        ],
        ["🗜️", "Compression", "where a longitudinal wave squeezes together"],
        ["🫧", "Rarefaction", "where a longitudinal wave spreads out"],
      ],
    },
  ],
};
