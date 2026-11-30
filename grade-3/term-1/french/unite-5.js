// Français · Grade 3 · Léo et Théo Plus 1 · Unité 5 « Après-midi au parc » (Livre p. 44–51): the comic, Quelle heure est-il ?,
// matin / midi / après-midi / soir / nuit, les jours de la semaine, l’emploi du temps, la routine, the songs « Allô ! » and « Le temps passe »,
// le son [ø] et le son [œ] (eu, œ), C’est quand, le bon moment ? (l’heure à travers le monde). Book exercises only.
// Left out: p. 48 ex. 12 and p. 50 ex. 1 and 3 (personal questions: the dialogue of ex. 12 is in the story),
// p. 48 ex. 13 (listening, no transcript), p. 51 Brico (its dialogue is in the story).
// Unverified (no key, from the comic): p. 45 ex. 3 item 2 (« C’est Lin. »: she phones Léo in panel 1).
// p. 47 ex. 9 is built for every day of the week in the book’s pattern; p. 50 ex. 2 asks the times on the map.
// The engine is grade-4/term-1/french/french-lesson.js. Pictures: img/unite-5/<name>.jpg (book scan out32–out38, own size;
// the clocks h-* are stills of video-5). People pictures and jeu / bleu / horloge from unite-3.
// Videos: video/cartoon-5.mp4 (p. 44 ex. 1), video/video-5.mp4 (p. 46 ex. 5: the clocks), video/autour-5.mp4 (p. 50 ex. 2: the time around the world); online only.
(function () {
  // [French, English, Українська, العربية]
  const T = [
    // the comic p. 44
    [
      "Mercredi matin…",
      "Wednesday morning…",
      "Середа, ранок…",
      "صباح الأربعاء…",
    ],
    [
      "Allô ? C’est Lin !",
      "Hello? It’s Lin!",
      "Алло? Це Лін!",
      "ألو؟ أنا لين!",
    ],
    [
      "Bonjour, Lin. C’est Léo. Comment vas-tu ?",
      "Hello, Lin. It’s Léo. How are you?",
      "Привіт, Лін. Це Лео. Як справи?",
      "مرحبًا يا لين. أنا ليو. كيف حالك؟",
    ],
    [
      "Ça va, merci ! Dis, on va goûter au parc cet après-midi ?",
      "Fine, thanks! Say, shall we have a snack in the park this afternoon?",
      "Добре, дякую! Слухай, підемо по обіді в парк на полуденок?",
      "بخير، شكرًا! قل، هل نذهب لنأكل وجبة خفيفة في الحديقة بعد الظهر؟",
    ],
    [
      "Oui, d’accord ! C’est une bonne idée ! À tout à l’heure !",
      "Yes, OK! It’s a good idea! See you later!",
      "Так, гаразд! Гарна ідея! До зустрічі!",
      "نعم، موافق! إنها فكرة جيدة! إلى اللقاء بعد قليل!",
    ],
    ["Plus tard…", "Later…", "Пізніше…", "لاحقًا…"],
    ["Théo, dépêche-toi !", "Théo, hurry up!", "Тео, поспішай!", "تيو، أسرع!"],
    ["J’arrive !", "I’m coming!", "Іду!", "أنا قادم!"],
    [
      "On va jouer au frisbee ?",
      "Shall we play frisbee?",
      "Пограємо у фризбі?",
      "هل نلعب بالفريسبي؟",
    ],
    ["Oui !", "Yes!", "Так!", "نعم!"],
    ["Super !", "Great!", "Супер!", "رائع!"],
    [
      "Hector, fais attention !",
      "Hector, be careful!",
      "Гекторе, обережно!",
      "هكتور، انتبه!",
    ],
    [
      "Oh, il est déjà six heures ! Il est tard !",
      "Oh, it’s already six o’clock! It’s late!",
      "Ой, вже шоста година! Уже пізно!",
      "أوه، الساعة السادسة بالفعل! لقد تأخر الوقت!",
    ],
    [
      "Il faut rentrer !",
      "We have to go home!",
      "Треба йти додому!",
      "يجب أن نعود إلى البيت!",
    ],
    ["Hector ?!", "Hector?!", "Гекторе?!", "هكتور؟!"],
    [
      "Mais, où est Hector ?",
      "But where is Hector?",
      "А де Гектор?",
      "لكن، أين هكتور؟",
    ],
    ["Hector ?!!!", "Hector?!!!", "Гекторе?!!!", "هكتور؟!!!"],
    ["Ah ! Le voilà !", "Ah! There he is!", "О! Ось він!", "آه! ها هو!"],
    // the song p. 45
    ["Allô !? Allô !?", "Hello!? Hello!?", "Алло!? Алло!?", "ألو!؟ ألو!؟"],
    [
      "Qui est à l’appareil ?",
      "Who is on the phone?",
      "Хто біля телефону?",
      "من المتكلم؟",
    ],
    ["C’est moi, Léo !", "It’s me, Léo!", "Це я, Лео!", "أنا، ليو!"],
    [
      "Ouvre bien tes oreilles !",
      "Listen carefully!",
      "Слухай уважно!",
      "افتح أذنيك جيدًا!",
    ],
    ["C’est mercredi", "It’s Wednesday", "Сьогодні середа", "اليوم الأربعاء"],
    [
      "et l’école est fermée,",
      "and the school is closed,",
      "і школа зачинена,",
      "والمدرسة مغلقة،",
    ],
    [
      "tu veux venir au parc pour jouer ?",
      "do you want to come to the park to play?",
      "хочеш прийти в парк погратися?",
      "هل تريد أن تأتي إلى الحديقة لتلعب؟",
    ],
    ["Youpi ! D’accord,", "Yippee! OK,", "Ура! Гаразд,", "يبي! موافق،"],
    [
      "c’est une très bonne idée !",
      "it’s a very good idea!",
      "це дуже гарна ідея!",
      "إنها فكرة جيدة جدًا!",
    ],
    [
      "À tout à l’heure, mais",
      "See you later, but",
      "До зустрічі, але",
      "إلى اللقاء بعد قليل، لكن",
    ],
    [
      "avec un bon goûter !",
      "with a nice snack!",
      "зі смачним полуденком!",
      "مع وجبة خفيفة لذيذة!",
    ],
    // p. 46 ex. 7
    [
      "Regarde l’horloge, quelle heure est-il ?",
      "Look at the clock, what time is it?",
      "Подивися на годинник, котра година?",
      "انظر إلى الساعة، كم الساعة؟",
    ],
    [
      "Il est huit heures !",
      "It’s eight o’clock!",
      "Восьма година!",
      "الساعة الثامنة!",
    ],
    [
      "Non, regarde mieux…",
      "No, look more carefully…",
      "Ні, подивися уважніше…",
      "لا، انظر جيدًا…",
    ],
    [
      "Il est neuf heures !",
      "It’s nine o’clock!",
      "Дев’ята година!",
      "الساعة التاسعة!",
    ],
    // p. 47 ex. 9 and 10
    [
      "Hier c’était lundi, demain ce sera mercredi. Quel jour sommes-nous aujourd’hui ?",
      "Yesterday was Monday, tomorrow will be Wednesday. What day is it today?",
      "Учора був понеділок, завтра буде середа. Який сьогодні день?",
      "أمس كان الاثنين، وغدًا سيكون الأربعاء. ما اليوم؟",
    ],
    [
      "Aujourd’hui nous sommes… mardi !",
      "Today it is… Tuesday!",
      "Сьогодні… вівторок!",
      "اليوم… الثلاثاء!",
    ],
    [
      "Quel jour et à quelle heure il y a Français ?",
      "What day and what time is there French?",
      "Якого дня і о котрій годині французька?",
      "في أي يوم وفي أي ساعة توجد حصة الفرنسية؟",
    ],
    [
      "Lundi à neuf heures.",
      "Monday at nine o’clock.",
      "У понеділок о дев’ятій годині.",
      "يوم الاثنين في الساعة التاسعة.",
    ],
    // p. 48 ex. 12
    [
      "À quelle heure tu te lèves le lundi ?",
      "What time do you get up on Mondays?",
      "О котрій годині ти встаєш у понеділок?",
      "في أي ساعة تستيقظ يوم الاثنين؟",
    ],
    [
      "Le lundi, je me lève à 7 heures.",
      "On Mondays, I get up at 7 o’clock.",
      "У понеділок я встаю о 7 годині.",
      "يوم الاثنين، أستيقظ في الساعة 7.",
    ],
    // the song p. 49
    [
      "Une heure, deux heures, trois heures",
      "One o’clock, two o’clock, three o’clock",
      "Перша година, друга, третя",
      "الساعة الواحدة، الثانية، الثالثة",
    ],
    [
      "à la montre de ma sœur…",
      "on my sister’s watch…",
      "на годиннику моєї сестри…",
      "في ساعة يد أختي…",
    ],
    [
      "Le temps passe, le temps passe.",
      "Time goes by, time goes by.",
      "Час іде, час іде.",
      "الوقت يمضي، الوقت يمضي.",
    ],
    [
      "Tic et tac avec mon cœur.",
      "Tick and tock with my heart.",
      "Тік і так разом з моїм серцем.",
      "تيك وتاك مع قلبي.",
    ],
    [
      "Quatre heures, cinq heures, six heures",
      "Four o’clock, five o’clock, six o’clock",
      "Четверта година, п’ята, шоста",
      "الساعة الرابعة، الخامسة، السادسة",
    ],
    [
      "à l’horloge du professeur…",
      "on the teacher’s clock…",
      "на годиннику вчителя…",
      "في ساعة المعلم…",
    ],
    [
      "Sept heures, huit heures, neuf heures",
      "Seven o’clock, eight o’clock, nine o’clock",
      "Сьома година, восьма, дев’ята",
      "الساعة السابعة، الثامنة، التاسعة",
    ],
    [
      "à la pendule du directeur…",
      "on the head teacher’s clock…",
      "на годиннику директора…",
      "في ساعة المدير…",
    ],
    [
      "Dix heures, onze heures, douze heures.",
      "Ten o’clock, eleven o’clock, twelve o’clock.",
      "Десята година, одинадцята, дванадцята.",
      "الساعة العاشرة، الحادية عشرة، الثانية عشرة.",
    ],
    [
      "C’est midi, l’heure du bonheur…",
      "It’s noon, the happy hour…",
      "Полудень, година щастя…",
      "إنه الظهر، ساعة السعادة…",
    ],
    // p. 50
    [
      "C’est quand, le bon moment ?",
      "When is the right time?",
      "Коли слушний час?",
      "متى الوقت المناسب؟",
    ],
    [
      "Observe et indique à quelle heure tu fais ces actions.",
      "Look and say at what time you do these things.",
      "Роздивися і скажи, о котрій годині ти це робиш.",
      "لاحظ وقل في أي ساعة تقوم بهذه الأعمال.",
    ],
    [
      "Je veux téléphoner à mon ami Josh qui habite à Sydney…",
      "I want to phone my friend Josh who lives in Sydney…",
      "Я хочу подзвонити своєму другові Джошу, який живе в Сіднеї…",
      "أريد أن أتصل بصديقي جوش الذي يسكن في سيدني…",
    ],
    [
      "Oh, non ! Pas possible !",
      "Oh, no! Not possible!",
      "Ой, ні! Не можна!",
      "أوه، لا! غير ممكن!",
    ],
    [
      "Ici, il est 18 heures, mais à Sydney il est 2 heures du matin !",
      "Here it’s 6 pm, but in Sydney it’s 2 o’clock in the morning!",
      "Тут 18 година, а в Сіднеї 2 година ночі!",
      "هنا الساعة 18، لكن في سيدني الساعة 2 صباحًا!",
    ],
    // p. 51
    [
      "Quel jour sommes-nous aujourd’hui ?",
      "What day is it today?",
      "Який сьогодні день?",
      "ما اليوم؟",
    ],
    [
      "Aujourd’hui c’est mardi 12 octobre !",
      "Today is Tuesday 12 October!",
      "Сьогодні вівторок, 12 жовтня!",
      "اليوم الثلاثاء 12 أكتوبر!",
    ],
    // words
    ["le parc", "the park", "парк", "الحديقة"],
    ["le frisbee", "the frisbee", "фризбі", "الفريسبي"],
    ["le téléphone", "the phone", "телефон", "الهاتف"],
    ["l’horloge", "the clock", "годинник", "الساعة"],
    ["l’emploi du temps", "the timetable", "розклад уроків", "جدول الحصص"],
    [
      "Quelle heure est-il ?",
      "What time is it?",
      "Котра година?",
      "كم الساعة؟",
    ],
    [
      "Les jours de la semaine",
      "The days of the week",
      "Дні тижня",
      "أيام الأسبوع",
    ],
    ["Remets dans l’ordre.", "Put in order.", "Розстав по порядку.", "رتّب."],
    [
      "lundi mardi mercredi jeudi vendredi samedi dimanche",
      "Monday Tuesday Wednesday Thursday Friday Saturday Sunday",
      "понеділок вівторок середа четвер п’ятниця субота неділя",
      "الاثنين الثلاثاء الأربعاء الخميس الجمعة السبت الأحد",
    ],
    // p. 45 ex. 2–3
    [
      "L’histoire se déroule un lundi.",
      "The story happens on a Monday.",
      "Історія відбувається в понеділок.",
      "تجري القصة يوم الاثنين.",
    ],
    [
      "Faux. L’histoire se déroule un mercredi.",
      "False. The story happens on a Wednesday.",
      "Неправда. Історія відбувається в середу.",
      "خطأ. تجري القصة يوم الأربعاء.",
    ],
    [
      "Lin propose à Léo d’aller au parc.",
      "Lin suggests to Léo going to the park.",
      "Лін пропонує Лео піти в парк.",
      "تقترح لين على ليو الذهاب إلى الحديقة.",
    ],
    [
      "Les amis se rencontrent le matin.",
      "The friends meet in the morning.",
      "Друзі зустрічаються вранці.",
      "يلتقي الأصدقاء في الصباح.",
    ],
    [
      "Faux. Les amis se rencontrent l’après-midi.",
      "False. The friends meet in the afternoon.",
      "Неправда. Друзі зустрічаються по обіді.",
      "خطأ. يلتقي الأصدقاء بعد الظهر.",
    ],
    [
      "Ahmed veut jouer au ballon.",
      "Ahmed wants to play ball.",
      "Ахмед хоче грати в м’яч.",
      "يريد أحمد أن يلعب بالكرة.",
    ],
    [
      "Faux. Ahmed veut jouer au frisbee.",
      "False. Ahmed wants to play frisbee.",
      "Неправда. Ахмед хоче грати у фризбі.",
      "خطأ. يريد أحمد أن يلعب بالفريسبي.",
    ],
    [
      "On est quel jour ?",
      "What day is it?",
      "Який сьогодні день?",
      "ما اليوم؟",
    ],
    [
      "On est mercredi.",
      "It’s Wednesday.",
      "Сьогодні середа.",
      "اليوم الأربعاء.",
    ],
    ["On est lundi.", "It’s Monday.", "Сьогодні понеділок.", "اليوم الاثنين."],
    ["On est samedi.", "It’s Saturday.", "Сьогодні субота.", "اليوم السبت."],
    ["C’est Lin.", "It’s Lin.", "Це Лін.", "إنها لين."],
    ["C’est Ahmed.", "It’s Ahmed.", "Це Ахмед.", "إنه أحمد."],
    ["C’est Isabelle.", "It’s Isabelle.", "Це Ізабель.", "إنها إيزابيل."],
    [
      "Que propose Ahmed à ses amis ?",
      "What does Ahmed suggest to his friends?",
      "Що пропонує Ахмед своїм друзям?",
      "ماذا يقترح أحمد على أصدقائه؟",
    ],
    [
      "Ahmed propose de jouer au frisbee.",
      "Ahmed suggests playing frisbee.",
      "Ахмед пропонує пограти у фризбі.",
      "يقترح أحمد أن يلعبوا بالفريسبي.",
    ],
    [
      "Ahmed propose de jouer au ballon.",
      "Ahmed suggests playing ball.",
      "Ахмед пропонує пограти в м’яч.",
      "يقترح أحمد أن يلعبوا بالكرة.",
    ],
    [
      "Ahmed propose de goûter.",
      "Ahmed suggests having a snack.",
      "Ахмед пропонує перекусити.",
      "يقترح أحمد أن يأكلوا وجبة خفيفة.",
    ],
    [
      "Il est tard. Quelle heure est-il ?",
      "It’s late. What time is it?",
      "Уже пізно. Котра година?",
      "لقد تأخر الوقت. كم الساعة؟",
    ],
    [
      "Il est six heures.",
      "It’s six o’clock.",
      "Шоста година.",
      "الساعة السادسة.",
    ],
    [
      "Il est neuf heures.",
      "It’s nine o’clock.",
      "Дев’ята година.",
      "الساعة التاسعة.",
    ],
    // sentences
    ["Il est tard !", "It’s late!", "Уже пізно!", "لقد تأخر الوقت!"],
    // p. 48 ex. 17
    [
      "Le son [ø] ou le son [œ] ?",
      "The sound [ø] or the sound [œ]?",
      "Звук [ø] чи звук [œ]?",
      "الصوت [ø] أم الصوت [œ]؟",
    ],
  ];
  const DICT = {};
  for (const [fr, en, uk, ar] of T) DICT[fr] = [en, uk, ar];

  // [picture, French as printed, English, Українська, العربية]
  const MOMENTS = [
    ["matin", "matin", "morning", "ранок", "الصباح"],
    ["midi", "midi", "noon", "полудень", "الظهر"],
    ["apres-midi", "après-midi", "afternoon", "після обіду", "بعد الظهر"],
    ["soir", "soir", "evening", "вечір", "المساء"],
    ["nuit", "nuit", "night", "ніч", "الليل"],
  ];
  // the days have no picture of their own: their number in the week
  const JOURS = [
    ["1️⃣", "lundi", "Monday", "понеділок", "الاثنين"],
    ["2️⃣", "mardi", "Tuesday", "вівторок", "الثلاثاء"],
    ["3️⃣", "mercredi", "Wednesday", "середа", "الأربعاء"],
    ["4️⃣", "jeudi", "Thursday", "четвер", "الخميس"],
    ["5️⃣", "vendredi", "Friday", "п’ятниця", "الجمعة"],
    ["6️⃣", "samedi", "Saturday", "субота", "السبت"],
    ["7️⃣", "dimanche", "Sunday", "неділя", "الأحد"],
  ];
  // p. 46 ex. 5, in the book’s order (pictures: stills of video-5)
  const HEURES = [
    [
      "h-demie",
      "Il est trois heures et demie.",
      "It’s half past three.",
      "Пів на четверту.",
      "الساعة الثالثة والنصف.",
    ],
    [
      "h-cinq",
      "Il est cinq heures.",
      "It’s five o’clock.",
      "П’ята година.",
      "الساعة الخامسة.",
    ],
    [
      "h-minuit",
      "Il est minuit.",
      "It’s midnight.",
      "Північ.",
      "إنه منتصف الليل.",
    ],
    [
      "h-huit",
      "Il est huit heures.",
      "It’s eight o’clock.",
      "Восьма година.",
      "الساعة الثامنة.",
    ],
    ["h-midi", "Il est midi.", "It’s noon.", "Полудень.", "إنه الظهر."],
  ];
  // p. 48 ex. 11, in the book’s order
  const ROUTINE = [
    ["leve", "Je me lève.", "I get up.", "Я встаю.", "أستيقظ."],
    [
      "petit-dej",
      "Je prends mon petit-déjeuner.",
      "I have my breakfast.",
      "Я снідаю.",
      "أتناول فطوري.",
    ],
    [
      "ecole",
      "Je vais à l’école.",
      "I go to school.",
      "Я йду до школи.",
      "أذهب إلى المدرسة.",
    ],
    ["dejeune", "Je déjeune.", "I have lunch.", "Я обідаю.", "أتناول الغداء."],
    [
      "devoirs",
      "Je fais mes devoirs.",
      "I do my homework.",
      "Я роблю домашнє завдання.",
      "أقوم بواجباتي.",
    ],
    [
      "joue",
      "Je joue avec mes amis.",
      "I play with my friends.",
      "Я граюся з друзями.",
      "ألعب مع أصدقائي.",
    ],
    ["dine", "Je dîne.", "I have dinner.", "Я вечеряю.", "أتناول العشاء."],
    [
      "coucher",
      "Je vais me coucher.",
      "I go to bed.",
      "Я йду спати.",
      "أذهب إلى النوم.",
    ],
  ];
  for (const [, fr, en, uk, ar] of [
    ...MOMENTS,
    ...JOURS,
    ...HEURES,
    ...ROUTINE,
  ])
    DICT[fr] = [en, uk, ar];

  // « Il ou Elle ? »
  for (const [n, g, en, uk, ar] of [
    ["Léo", "Il", "His", "Його звати Лео.", "اسمه ليو."],
    ["Théo", "Il", "His", "Його звати Тео.", "اسمه تيو."],
    ["Ahmed", "Il", "His", "Його звати Ахмед.", "اسمه أحمد."],
    ["Isabelle", "Elle", "Her", "Її звати Ізабель.", "اسمها إيزابيل."],
    ["Lin", "Elle", "Her", "Її звати Лін.", "اسمها لين."],
  ])
    DICT[`${g} s’appelle ${n}.`] = [`${en} name is ${n}.`, uk, ar];

  // p. 47 ex. 9 for every day: [hier, aujourd’hui, demain]
  const day = (k) => JOURS[(k + 7) % 7];
  const HIER = [1, 2, 3, 4, 5, 6].map((k) => [day(k - 1), day(k), day(k + 1)]);
  for (const [h, a, d] of HIER) {
    DICT[
      `Hier c’était ${h[1]}, demain ce sera ${d[1]}. Quel jour sommes-nous aujourd’hui ?`
    ] = [
      `Yesterday was ${h[2]}, tomorrow will be ${d[2]}. What day is it today?`,
      `Учора був ${h[3]}, завтра буде ${d[3]}. Який сьогодні день?`,
      `أمس كان ${h[4]}، وغدًا سيكون ${d[4]}. ما اليوم؟`,
    ];
  }
  for (const [, fr, en, uk, ar] of JOURS)
    DICT[`Aujourd’hui nous sommes ${fr}.`] = [
      `Today it is ${en}.`,
      `Сьогодні ${uk}.`,
      `اليوم ${ar}.`,
    ];

  // p. 47 ex. 10: [subject, right, two others]
  const HN = {
    neuf: ["nine", "дев’ятій", "التاسعة"],
    dix: ["ten", "десятій", "العاشرة"],
    onze: ["eleven", "одинадцятій", "الحادية عشرة"],
    quatorze: ["two pm", "чотирнадцятій", "الثانية بعد الظهر"],
    quinze: ["three pm", "п’ятнадцятій", "الثالثة بعد الظهر"],
    seize: ["four pm", "шістнадцятій", "الرابعة بعد الظهر"],
  };
  const JN = Object.fromEntries(JOURS.map(([, fr, ...t]) => [fr, t]));
  const at = (j, h) => {
    const fr = `${j[0].toUpperCase()}${j.slice(1)} à ${h} heures.`;
    DICT[fr] = [
      `${JN[j][0]} at ${HN[h][0]}${/pm/.test(HN[h][0]) ? "" : " o’clock"}.`,
      `У ${JN[j][1]} о ${HN[h][1]} годині.`,
      `يوم ${JN[j][2]} في الساعة ${HN[h][2]}.`,
    ];
    return fr;
  };
  const MATIERES = {
    Histoire: ["History", "історія", "التاريخ"],
    "EPS*": ["PE", "фізкультура", "التربية البدنية"],
    "Éducation civique": [
      "Citizenship",
      "громадянська освіта",
      "التربية المدنية",
    ],
    Géographie: ["Geography", "географія", "الجغرافيا"],
    Sport: ["Sport", "спорт", "الرياضة"],
    Français: ["French", "французька", "الفرنسية"],
  };
  for (const [m, [en, uk, ar]] of Object.entries(MATIERES))
    DICT[`Quel jour et à quelle heure il y a ${m} ?`] = [
      `What day and what time is there ${en}?`,
      `Якого дня і о котрій годині ${uk}?`,
      `في أي يوم وفي أي ساعة توجد حصة ${ar}؟`,
    ];
  const EDT = [
    ["Français", ["lundi", "neuf"], ["mercredi", "neuf"], ["lundi", "dix"]],
    ["Histoire", ["lundi", "seize"], ["mardi", "seize"], ["jeudi", "seize"]],
    [
      "EPS*",
      ["mardi", "quatorze"],
      ["lundi", "quatorze"],
      ["jeudi", "quatorze"],
    ],
    [
      "Éducation civique",
      ["vendredi", "dix"],
      ["jeudi", "dix"],
      ["mardi", "dix"],
    ],
    ["Géographie", ["vendredi", "onze"], ["jeudi", "onze"], ["lundi", "onze"]],
    ["Sport", ["jeudi", "seize"], ["vendredi", "seize"], ["lundi", "quinze"]],
  ];

  // p. 49 ex. 15–16: [picture, word, ø | œ]
  const SON = [
    ["unite-3/jeu", "jeu", "ø"],
    ["unite-3/bleu", "bleu", "ø"],
    [{ emoji: "2️⃣" }, "deux", "ø"],
    [{ emoji: "4️⃣" }, "jeudi", "ø"],
    ["dejeune", "déjeuner", "ø"],
    [{ emoji: "😄" }, "joyeux", "ø"],
    [{ emoji: "👧" }, "sœur", "œ"],
    [{ emoji: "❤️" }, "cœur", "œ"],
    ["h-cinq", "heure", "œ"],
    [{ emoji: "🌸" }, "fleur", "œ"],
    [{ emoji: "9️⃣" }, "neuf", "œ"],
    [{ emoji: "🧑‍🏫" }, "professeur", "œ"],
  ];
  for (const [w, en, uk, ar] of [
    ["jeu", "game", "гра", "لعبة"],
    ["bleu", "blue", "синій", "أزرق"],
    ["deux", "two", "два", "اثنان"],
    ["jeudi", "Thursday", "четвер", "الخميس"],
    ["déjeuner", "to have lunch", "обідати", "يتغدى"],
    ["joyeux", "happy", "радісний", "سعيد"],
    ["sœur", "sister", "сестра", "أخت"],
    ["cœur", "heart", "серце", "قلب"],
    ["heure", "hour", "година", "ساعة"],
    ["heures", "hours, o’clock", "години", "ساعات"],
    ["fleur", "flower", "квітка", "زهرة"],
    ["neuf", "nine", "дев’ять", "تسعة"],
    ["professeur", "teacher", "учитель", "معلم"],
    ["directeur", "head teacher", "директор", "مدير"],
    ["bonheur", "happiness", "щастя", "سعادة"],
  ])
    DICT[w] = [en, uk, ar];
  // ex. 17: the words of the song « Le temps passe » with [ø] or [œ]
  const CHANSON = [
    [{ emoji: "2️⃣" }, "deux", "ø"],
    ["h-cinq", "heures", "œ"],
    [{ emoji: "👧" }, "sœur", "œ"],
    [{ emoji: "❤️" }, "cœur", "œ"],
    [{ emoji: "9️⃣" }, "neuf", "œ"],
    [{ emoji: "🧑‍🏫" }, "professeur", "œ"],
    [{ emoji: "🧑‍💼" }, "directeur", "œ"],
    [{ emoji: "😊" }, "bonheur", "œ"],
  ];
  for (const [, w] of CHANSON)
    DICT[`« ${w} » : le son [ø] ou le son [œ] ?`] = [
      `« ${w} »: the sound [ø] or the sound [œ]?`,
      `« ${w} »: звук [ø] чи звук [œ]?`,
      `« ${w} »: الصوت [ø] أم الصوت [œ]؟`,
    ];
  for (const [, w, s] of CHANSON)
    DICT[`Dans « ${w} », j’entends le son [${s}].`] = [
      `In « ${w} », I hear the sound [${s}].`,
      `У « ${w} » я чую звук [${s}].`,
      `في « ${w} » أسمع الصوت [${s}].`,
    ];
  for (const s of ["ø", "œ"])
    DICT[`le son [${s}]`] = [`the sound [${s}]`, `звук [${s}]`, `الصوت [${s}]`];

  // p. 50 ex. 2: the map
  const VILLES = [
    ["Londres", "dix-sept heures", "London", "17:00", "17:00", "17:00"],
    ["Paris", "dix-huit heures", "Paris", "18:00", "18:00", "18:00"],
    ["Moscou", "dix-neuf heures", "Moscow", "19:00", "19:00", "19:00"],
    ["New York", "dix heures", "New York", "10:00", "10:00", "10:00"],
    ["Montevideo", "onze heures", "Montevideo", "11:00", "11:00", "11:00"],
    ["Casablanca", "seize heures", "Casablanca", "16:00", "16:00", "16:00"],
    ["Sydney", "deux heures", "Sydney", "2:00", "2:00", "2:00"],
    ["Tokyo", "une heure", "Tokyo", "1:00", "1:00", "1:00"],
  ];
  const VUK = {
    Londres: "Лондоні",
    Paris: "Парижі",
    Moscou: "Москві",
    "New York": "Нью-Йорку",
    Montevideo: "Монтевідео",
    Casablanca: "Касабланці",
    Sydney: "Сіднеї",
    Tokyo: "Токіо",
  };
  const VAR = {
    Londres: "لندن",
    Paris: "باريس",
    Moscou: "موسكو",
    "New York": "نيويورك",
    Montevideo: "مونتيفيديو",
    Casablanca: "الدار البيضاء",
    Sydney: "سيدني",
    Tokyo: "طوكيو",
  };
  for (const [v, , en] of VILLES)
    DICT[`Quelle heure est-il à ${v} ?`] = [
      `What time is it in ${en}?`,
      `Котра година в ${VUK[v]}?`,
      `كم الساعة في ${VAR[v]}؟`,
    ];
  for (const [, h, , t] of VILLES)
    DICT[`Il est ${h}.`] = [`It’s ${t}.`, `Зараз ${t}.`, `الساعة ${t}.`];

  const line = (who, fr) => ({ who, fr });
  const W = (fr, img) => ({
    fr,
    ...(/^[\w/-]+$/.test(img) ? { img } : { emoji: img }),
    en: DICT[fr][0],
    uk: DICT[fr][1],
    ar: DICT[fr][2],
  });
  // the right picture and two others, the right one in a different place each time
  const tapOf = (list, k) => {
    const others = list
      .filter((_, j) => j !== k)
      .filter((_, j) => (j + k) % 2 === 0)
      .slice(0, 2);
    const opts = [list[k][0], ...others.map((x) => x[0])];
    for (let r = 0; r < k % 3; r++) opts.push(opts.shift());
    return { type: "tap", say: list[k][1], opts, a: list[k][0] };
  };
  // Vrai ou faux: the right answer first ("Faux. …" with the correction)
  const vf = (img, q, fix) => ({
    type: "mc",
    img,
    q,
    opts: fix ? [fix, "Vrai."] : ["Vrai.", "Faux."],
  });
  // match in rounds: groups of indexes into a list [img, fr, …]
  const rounds = (list, groups) =>
    groups.map((g) => ({
      type: "match",
      pairs: g.map((i) => ({ img: list[i][0], fr: list[i][1] })),
    }));
  // a picture field from "name" or {emoji}
  const pic = (p) => (typeof p === "string" ? { img: p } : p);

  window.LESSON = {
    n: 5,
    key: "fr3-u5",
    imgDir: "unite-5",
    native: true,
    label: "Unité 5",
    grade: 3,
    title: "Après-midi au parc",
    en: "An afternoon in the park · the time, the days of the week, the daily routine",
    uk: "Після обіду в парку · котра година, дні тижня, розпорядок дня",
    ar: "بعد الظهر في الحديقة · الساعة، أيام الأسبوع، الروتين اليومي",
    book: "Léo et Théo Plus 1 · Livre p. 44–51",
    cover: "p4",

    learn: [
      {
        k: "video",
        v: "cartoon-5",
        t: "Après-midi au parc",
        en: "Video: the cartoon",
        from: "Livre p. 44 ex. 1",
        img: "p8",
      },
      { k: "story", img: "p4" },
      { k: "words", img: "moments" },
      {
        k: "video",
        v: "video-5",
        t: "Quelle heure est-il ?",
        en: "Video: the clocks",
        from: "Livre p. 46 ex. 5",
        img: "h-demie",
      },
      {
        k: "sound",
        s: "eu",
        t: "Le son [ø]",
        en: "The sound [ø]: eu",
        img: "sons",
      },
      {
        k: "sound",
        s: "œ|eu",
        t: "Le son [œ]",
        en: "The sound [œ]: œ, eu",
        img: "sons",
      },
      {
        k: "video",
        v: "autour-5",
        t: "C’est quand, le bon moment ?",
        en: "Video: the time around the world",
        from: "Livre p. 50 ex. 2",
        img: "monde",
      },
    ],
    play: [
      { k: "listen", img: "matin" },
      { k: "match", img: "joue" },
      { k: "ilelle", img: "unite-3/lin" },
      {
        k: "game",
        t: "Quelle heure est-il ?",
        en: "Hear the time, tap the clock",
        img: "h-huit",
        items: HEURES.map((_, k) => tapOf(HEURES, k)),
      },
      {
        k: "game",
        t: "La routine",
        en: "Hear a sentence, tap the picture",
        img: "leve",
        items: ROUTINE.map((_, k) => tapOf(ROUTINE, k)),
      },
      { k: "bword", img: "nuit" },
      { k: "bsent", img: "p6" },
    ],

    people: [
      {
        fr: "Léo",
        img: "unite-3/leo",
        g: "il",
        en: "Léo, a boy",
        uk: "Лео, хлопчик",
        ar: "ليو، ولد",
      },
      {
        fr: "Théo",
        img: "unite-3/theo",
        g: "il",
        en: "Théo, Léo’s twin brother",
        uk: "Тео, брат-близнюк Лео",
        ar: "تيو، توأم ليو",
      },
      {
        fr: "Ahmed",
        img: "unite-3/ahmed",
        g: "il",
        en: "Ahmed, a boy",
        uk: "Ахмед, хлопчик",
        ar: "أحمد، ولد",
      },
      {
        fr: "Isabelle",
        img: "unite-3/isabelle",
        g: "elle",
        en: "Isabelle, a girl",
        uk: "Ізабель, дівчинка",
        ar: "إيزابيل، بنت",
      },
      {
        fr: "Lin",
        img: "unite-3/lin",
        g: "elle",
        en: "Lin, a girl: she phones Léo",
        uk: "Лін, дівчинка: вона дзвонить Лео",
        ar: "لين، بنت: تتصل بليو",
      },
    ],

    phrases: [
      W("le parc", "p5"),
      W("le frisbee", "p4"),
      W("le téléphone", "telephone"),
      W("l’horloge", "unite-3/horloge"),
      W("l’emploi du temps", "edt"),
      W("Quelle heure est-il ?", "ex7"),
      ...HEURES.map(([img, fr]) => W(fr, img)),
      ...MOMENTS.map(([img, fr]) => W(fr, img)),
      ...JOURS.map(([img, fr]) => W(fr, img)),
      ...ROUTINE.map(([img, fr]) => W(fr, img)),
    ],

    // p. 49 Boîte à sons: le son [ø] s’écrit « eu », le son [œ] s’écrit « œ » ou « eu »
    sounds: [
      {
        s: "eu",
        ipa: "[ø]",
        intro: "Le son [ø] s’écrit eu.",
        hear: "jeu… bleu… deux",
        img: "sons",
        words: SON.filter((x) => x[2] === "ø").map(([, w]) => w),
        pics: {
          ...Object.fromEntries(SON.map(([p, w]) => [w, p])),
          lundi: { emoji: "1️⃣" },
          mardi: { emoji: "2️⃣" },
          matin: "matin",
          midi: "midi",
          soir: "soir",
          nuit: "nuit",
        },
        not: ["lundi", "mardi", "matin", "midi", "soir", "nuit"],
      },
      {
        s: "œ|eu",
        ipa: "[œ]",
        intro: "Le son [œ] s’écrit œ ou eu.",
        hear: "sœur… cœur… heure",
        img: "sons",
        words: SON.filter((x) => x[2] === "œ").map(([, w]) => w),
        pics: {
          ...Object.fromEntries(SON.map(([p, w]) => [w, p])),
          lundi: { emoji: "1️⃣" },
          samedi: { emoji: "6️⃣" },
          matin: "matin",
          midi: "midi",
          soir: "soir",
          nuit: "nuit",
        },
        not: ["lundi", "samedi", "matin", "midi", "soir", "nuit"],
      },
    ],

    story: [
      {
        img: "p1",
        lines: [
          line("", "Mercredi matin…"),
          line("Lin", "Allô ? C’est Lin !"),
          line("Léo", "Bonjour, Lin. C’est Léo. Comment vas-tu ?"),
        ],
      },
      {
        img: "p2",
        lines: [
          line(
            "Lin",
            "Ça va, merci ! Dis, on va goûter au parc cet après-midi ?",
          ),
          line(
            "Léo",
            "Oui, d’accord ! C’est une bonne idée ! À tout à l’heure !",
          ),
        ],
      },
      {
        img: "p3",
        lines: [
          line("", "Plus tard…"),
          line("Léo", "Théo, dépêche-toi !"),
          line("Théo", "J’arrive !"),
        ],
      },
      {
        img: "p4",
        lines: [
          line("Ahmed", "On va jouer au frisbee ?"),
          line("les amis", "Oui !"),
          line("les amis", "Super !"),
        ],
      },
      { img: "p5", lines: [line("Théo", "Hector, fais attention !")] },
      {
        img: "p6",
        lines: [
          line("Lin", "Oh, il est déjà six heures ! Il est tard !"),
          line("Ahmed", "Il faut rentrer !"),
        ],
      },
      {
        img: "p7",
        lines: [
          line("Théo", "Hector ?!"),
          line("Léo", "Mais, où est Hector ?"),
          line("les amis", "Hector ?!!!"),
        ],
      },
      { img: "p8", lines: [line("les amis", "Ah ! Le voilà !")] },
      {
        title: "🎵 Allô !",
        img: "telephone",
        lines: [
          "Allô !? Allô !?",
          "Qui est à l’appareil ?",
          "C’est moi, Léo !",
          "Ouvre bien tes oreilles !",
          "C’est mercredi",
          "et l’école est fermée,",
          "tu veux venir au parc pour jouer ?",
          "Youpi ! D’accord,",
          "c’est une très bonne idée !",
          "À tout à l’heure, mais",
          "avec un bon goûter !",
        ].map((fr) => line("", fr)),
      },
      {
        title: "Quelle heure est-il ?",
        img: "ex7",
        lines: [
          line("", "Regarde l’horloge, quelle heure est-il ?"),
          line("", "Il est huit heures !"),
          line("", "Non, regarde mieux…"),
          line("", "Il est neuf heures !"),
          line("", "Oui !"),
        ],
      },
      {
        title: "Les jours de la semaine",
        img: "ex9",
        lines: [
          line(
            "",
            "Hier c’était lundi, demain ce sera mercredi. Quel jour sommes-nous aujourd’hui ?",
          ),
          line("", "Aujourd’hui nous sommes… mardi !"),
        ],
      },
      {
        img: "ex10",
        lines: [
          line("", "Quel jour et à quelle heure il y a Français ?"),
          line("", "Lundi à neuf heures."),
        ],
      },
      {
        title: "La routine",
        img: "ex12",
        lines: [
          line("", "À quelle heure tu te lèves le lundi ?"),
          line("", "Le lundi, je me lève à 7 heures."),
        ],
      },
      {
        title: "🎵 Le temps passe",
        img: "chanson",
        lines: [
          "Une heure, deux heures, trois heures",
          "à la montre de ma sœur…",
          "Le temps passe, le temps passe.",
          "Tic et tac avec mon cœur.",
          "Quatre heures, cinq heures, six heures",
          "à l’horloge du professeur…",
          "Sept heures, huit heures, neuf heures",
          "à la pendule du directeur…",
          "Dix heures, onze heures, douze heures.",
          "C’est midi, l’heure du bonheur…",
        ].map((fr) => line("", fr)),
      },
      {
        title: "🌍 C’est quand, le bon moment ?",
        img: "bon-moment",
        lines: [
          line("", "Observe et indique à quelle heure tu fais ces actions."),
        ],
      },
      {
        img: "monde",
        lines: [
          "Je veux téléphoner à mon ami Josh qui habite à Sydney…",
          "Oh, non ! Pas possible !",
          "Ici, il est 18 heures, mais à Sydney il est 2 heures du matin !",
        ].map((fr) => line("", fr)),
      },
      {
        title: "📅 Le calendrier",
        img: "calendrier",
        lines: [
          line("", "Quel jour sommes-nous aujourd’hui ?"),
          line("", "Aujourd’hui c’est mardi 12 octobre !"),
        ],
      },
    ],

    sentences: [
      { fr: "On va jouer au frisbee ?", img: "p4" },
      { fr: "Il est tard !", img: "p6" },
      { fr: "Il faut rentrer !", img: "p6" },
      { fr: "Il est cinq heures.", img: "h-cinq" },
      { fr: "Je prends mon petit-déjeuner.", img: "petit-dej" },
      { fr: "Je fais mes devoirs.", img: "devoirs" },
      { fr: "Je vais me coucher.", img: "coucher" },
      { fr: "Lundi à neuf heures.", img: "edt" },
    ],

    build: [
      { fr: "lundi", emoji: "1️⃣" },
      { fr: "mardi", emoji: "2️⃣" },
      { fr: "jeudi", emoji: "4️⃣" },
      { fr: "samedi", emoji: "6️⃣" },
      { fr: "matin", img: "matin" },
      { fr: "midi", img: "midi" },
      { fr: "soir", img: "soir" },
      { fr: "nuit", img: "nuit" },
      { fr: "heure", img: "h-cinq" },
      { fr: "parc", img: "p5" },
      { fr: "sœur", emoji: "👧" },
      { fr: "fleur", emoji: "🌸" },
    ],

    exercises: [
      {
        k: "vf",
        t: "Vrai ou faux ?",
        en: "True or false?",
        img: "p2",
        from: "Livre p. 45 ex. 2",
        keep: true,
        items: [
          vf(
            "p1",
            "L’histoire se déroule un lundi.",
            "Faux. L’histoire se déroule un mercredi.",
          ),
          vf("p2", "Lin propose à Léo d’aller au parc."),
          vf(
            "p2",
            "Les amis se rencontrent le matin.",
            "Faux. Les amis se rencontrent l’après-midi.",
          ),
          vf(
            "p4",
            "Ahmed veut jouer au ballon.",
            "Faux. Ahmed veut jouer au frisbee.",
          ),
        ],
      },
      {
        k: "reponds",
        t: "Réponds",
        en: "Answer",
        img: "p6",
        from: "Livre p. 45 ex. 3",
        keep: true,
        items: [
          {
            type: "mc",
            img: "p1",
            q: "On est quel jour ?",
            opts: ["On est mercredi.", "On est lundi.", "On est samedi."],
          },
          {
            type: "mc",
            img: "p1",
            q: "Qui est à l’appareil ?",
            opts: ["C’est Lin.", "C’est Ahmed.", "C’est Isabelle."],
          },
          {
            type: "mc",
            img: "p4",
            q: "Que propose Ahmed à ses amis ?",
            opts: [
              "Ahmed propose de jouer au frisbee.",
              "Ahmed propose de jouer au ballon.",
              "Ahmed propose de goûter.",
            ],
          },
          {
            type: "mc",
            img: "p6",
            q: "Il est tard. Quelle heure est-il ?",
            opts: ["Il est six heures.", "Il est neuf heures.", "Il est midi."],
          },
        ],
      },
      {
        k: "heures",
        t: "Quelle heure est-il ?",
        en: "Listen, tap the clock",
        img: "h-demie",
        from: "Livre p. 46 ex. 5",
        items: HEURES.map((_, k) => tapOf(HEURES, k)),
      },
      {
        k: "moments",
        t: "Matin, midi, après-midi, soir, nuit",
        en: "The times of the day: match the picture and the word",
        img: "moments",
        from: "Livre p. 46 ex. 6",
        items: rounds(MOMENTS, [[0, 1, 2, 3, 4]]),
      },
      {
        k: "horloge",
        t: "Regarde l’horloge",
        en: "Look at the clock: what time is it?",
        img: "ex7",
        from: "Livre p. 46 ex. 7",
        items: [
          {
            type: "mc",
            img: "ex7",
            q: "Regarde l’horloge, quelle heure est-il ?",
            opts: [
              "Il est neuf heures !",
              "Il est huit heures !",
              "Il est midi.",
            ],
          },
        ],
      },
      {
        k: "jours",
        t: "Les jours de la semaine",
        en: "Put the days of the week in order",
        img: "jours",
        from: "Livre p. 47 ex. 8",
        items: [
          {
            type: "order",
            img: "jours",
            q: "Remets dans l’ordre.",
            fr: "lundi mardi mercredi jeudi vendredi samedi dimanche",
          },
        ],
      },
      {
        k: "aujourdhui",
        t: "Quel jour sommes-nous aujourd’hui ?",
        en: "Yesterday, today, tomorrow: which day is today?",
        img: "ex9",
        from: "Livre p. 47 ex. 9",
        keep: true,
        items: HIER.map(([h, a, d]) => ({
          type: "mc",
          img: "ex9",
          q: `Hier c’était ${h[1]}, demain ce sera ${d[1]}. Quel jour sommes-nous aujourd’hui ?`,
          opts: [a[1], h[1], d[1]],
          full: `Aujourd’hui nous sommes ${a[1]}.`,
        })),
      },
      {
        k: "emploi",
        t: "L’emploi du temps",
        en: "Read the timetable: what day and what time?",
        img: "edt",
        from: "Livre p. 47 ex. 10",
        keep: true,
        items: EDT.map(([m, ...o]) => ({
          type: "mc",
          img: "edt",
          q: `Quel jour et à quelle heure il y a ${m} ?`,
          opts: o.map(([j, h]) => at(j, h)),
        })),
      },
      {
        k: "routine",
        t: "La routine",
        en: "The daily routine: match the picture and the sentence",
        img: "leve",
        from: "Livre p. 48 ex. 11",
        items: rounds(ROUTINE, [
          [0, 1, 2, 3],
          [4, 5, 6, 7],
        ]),
      },
      {
        k: "son",
        t: "Le son [ø] ou le son [œ] ?",
        en: "Find the sounds [ø] and [œ] in the song",
        img: "chanson",
        from: "Livre p. 49 ex. 17",
        items: CHANSON.map(([p, w, s]) => ({
          type: "mc",
          ...pic(p),
          q: `« ${w} » : le son [ø] ou le son [œ] ?`,
          opts: [`le son [${s}]`, `le son [${s === "ø" ? "œ" : "ø"}]`],
          full: `Dans « ${w} », j’entends le son [${s}].`,
        })),
      },
      {
        k: "monde",
        t: "Quelle heure est-il à travers le monde ?",
        en: "Read the map: what time is it in the city?",
        img: "monde",
        from: "Livre p. 50 ex. 2",
        items: VILLES.map(([v, h], k) => ({
          type: "mc",
          img: "monde",
          q: `Quelle heure est-il à ${v} ?`,
          opts: [
            `Il est ${h}.`,
            `Il est ${VILLES[(k + 1) % 8][1]}.`,
            `Il est ${VILLES[(k + 3) % 8][1]}.`,
          ],
        })),
      },
    ],

    dict: DICT,
    auto: () => null,
  };
  (window.FR_DATA = window.FR_DATA || {}).u5 = window.LESSON;
})();
