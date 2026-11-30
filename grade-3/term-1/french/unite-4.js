// Français · Grade 3 · Léo et Théo Plus 1 · Unité 4 « Anniversaire tropical ! » (Livre p. 34–43): the comic, les 12 mois et les 4 saisons,
// les nombres de 13 à 31, C’est quand ton anniversaire ?, la fête d’anniversaire, the songs, le son [ɛ] (è, ai, et), La fête parfaite,
// les anniversaires dans le monde, Mes compétences 3–4 « Affiche des anniversaires » (reading). Book exercises only.
// Left out: p. 36 ex. 7 and p. 40 ex. 3 (personal questions), p. 37 ex. 9 (ask your classmates: its dialogue is in the story),
// p. 38 ex. 11 (Ahmed’s story: listening, no transcript), p. 40 ex. 1 the order (listening: the pictures and sentences are matched instead),
// p. 41 Brico, p. 43 ex. 2–4 (survey, draw, write: their dialogue is in the story).
// Unverified (no key, from the pictures and the comic): p. 35 ex. 2 item 4 and ex. 3 items 3–4.
// The engine is grade-4/term-1/french/french-lesson.js. Pictures: img/unite-4/<name>.jpg (book scan out25–out31, own size;
// the party things are stills of video-4). People pictures from unite-3.
// Videos: video/cartoon-4.mp4 (p. 34 ex. 1), video/video-4.mp4 (p. 38 ex. 10: the party things), video/autour-4.mp4 (p. 40 ex. 2: birthdays in the world); online only.
(function () {
  // [French, English, Українська, العربية]
  const T = [
    // the comic p. 34
    [
      "Léo, viens voir ! La carte d’invitation d’Ahmed !",
      "Léo, come and see! Ahmed’s invitation card!",
      "Лео, ходи подивись! Запрошення від Ахмеда!",
      "ليو، تعالَ وانظر! بطاقة دعوة أحمد!",
    ],
    [
      "C’est son anniversaire ?",
      "Is it his birthday?",
      "У нього день народження?",
      "هل هو عيد ميلاده؟",
    ],
    ["Oui ! Regarde…", "Yes! Look…", "Так! Дивись…", "نعم! انظر…"],
    [
      "ALOHA !!!",
      "ALOHA!!! (hello in Hawaiian)",
      "АЛОХА!!! (привіт по-гавайськи)",
      "ألوها!!! (مرحبًا بلغة هاواي)",
    ],
    [
      "Pour mes 9 ans, je t’invite à fêter mon anniversaire en style tropical !",
      "For my 9th birthday, I invite you to celebrate my birthday tropical style!",
      "На мої 9 років запрошую тебе відсвяткувати мій день народження в тропічному стилі!",
      "بمناسبة بلوغي 9 سنوات، أدعوك للاحتفال بعيد ميلادي على الطريقة الاستوائية!",
    ],
    [
      "Je t’attends le 18 décembre chez moi !",
      "I’ll wait for you on 18 December at my home!",
      "Чекаю тебе 18 грудня в себе вдома!",
      "أنتظرك يوم 18 ديسمبر في بيتي!",
    ],
    [
      "Je compte sur toi !",
      "I’m counting on you!",
      "Я на тебе розраховую!",
      "أنا أعتمد عليك!",
    ],
    [
      "Quelle belle idée ! Une fête ambiance tropicale au mois de décembre !",
      "What a lovely idea! A tropical party in December!",
      "Яка гарна ідея! Тропічна вечірка в грудні!",
      "يا لها من فكرة جميلة! حفلة استوائية في شهر ديسمبر!",
    ],
    ["À la fête…", "At the party…", "На святі…", "في الحفلة…"],
    ["Oh, pardon !", "Oh, sorry!", "Ой, вибач!", "أوه، عفوًا!"],
    ["Zut !", "Oh no!", "Ой, лишенько!", "يا للأسف!"],
    ["Arrête, Léo !", "Stop, Léo!", "Припини, Лео!", "توقف يا ليو!"],
    [
      "Léo ! Pour utiliser ta planche de surf, tu dois attendre l’été !",
      "Léo! To use your surfboard, you have to wait for summer!",
      "Лео! Щоб покататися на дошці для серфінгу, треба чекати літа!",
      "ليو! لكي تستعمل لوح التزلج على الأمواج، يجب أن تنتظر الصيف!",
    ],
    [
      "Hiver ? Été ? Ça m’est égal ! Regarde !",
      "Winter? Summer? I don’t care! Look!",
      "Зима? Літо? Мені все одно! Дивись!",
      "شتاء؟ صيف؟ لا يهمني! انظر!",
    ],
    ["Ohhhhh !!!", "Ohhhhh!!!", "Ооооо!!!", "أوووه!!!"],
    ["BOUM !", "BOOM!", "БУМ!", "بوم!"],
    [
      "Ahahah !!! Pas de chance, Léo !",
      "Hahaha!!! Bad luck, Léo!",
      "Ха-ха-ха!!! Не пощастило, Лео!",
      "هاهاها!!! حظ سيئ يا ليو!",
    ],
    // songs p. 35 and p. 39
    [
      "Joyeux anniversaire !",
      "Happy birthday!",
      "З днем народження!",
      "عيد ميلاد سعيد!",
    ],
    [
      "Joyeux anniversaire Ahmed !",
      "Happy birthday, Ahmed!",
      "З днем народження, Ахмеде!",
      "عيد ميلاد سعيد يا أحمد!",
    ],
    [
      "On a plein de choses à faire !",
      "We have lots of things to do!",
      "У нас багато справ!",
      "لدينا أشياء كثيرة لنفعلها!",
    ],
    ["On mange le gâteau…", "We eat the cake…", "Ми їмо торт…", "نأكل الكعكة…"],
    [
      "On ouvre les cadeaux…",
      "We open the presents…",
      "Ми відкриваємо подарунки…",
      "نفتح الهدايا…",
    ],
    [
      "On souffle les bougies…",
      "We blow out the candles…",
      "Ми задуваємо свічки…",
      "نطفئ الشموع…",
    ],
    ["On chante…", "We sing…", "Ми співаємо…", "نغني…"],
    ["On danse…", "We dance…", "Ми танцюємо…", "نرقص…"],
    [
      "On va faire des folies !",
      "We’re going to go wild!",
      "Ми будемо шаленіти!",
      "سنمرح كثيرًا!",
    ],
    // p. 37 ex. 9
    [
      "C’est quand ton anniversaire ?",
      "When is your birthday?",
      "Коли твій день народження?",
      "متى عيد ميلادك؟",
    ],
    [
      "Mon anniversaire est le 4 Mai !",
      "My birthday is on 4 May!",
      "Мій день народження 4 травня!",
      "عيد ميلادي في 4 مايو!",
    ],
    [
      "Alors, tu es né au printemps ?",
      "So you were born in spring?",
      "То ти народився навесні?",
      "إذن، أنت وُلدت في الربيع؟",
    ],
    [
      "Oui, c’est ça !",
      "Yes, that’s right!",
      "Так, саме так!",
      "نعم، هذا صحيح!",
    ],
    // p. 40 La fête parfaite, les anniversaires dans le monde
    [
      "Comment organiser une fête parfaite ?",
      "How do you organise a perfect party?",
      "Як влаштувати ідеальне свято?",
      "كيف ننظم حفلة مثالية؟",
    ],
    [
      "Inviter tout le monde gentiment.",
      "Invite everyone kindly.",
      "Ввічливо запросити всіх.",
      "ندعو الجميع بلطف.",
    ],
    [
      "Remercier tout le monde à la fin.",
      "Thank everyone at the end.",
      "Подякувати всім наприкінці.",
      "نشكر الجميع في النهاية.",
    ],
    [
      "Préparer des jeux pour tout le monde.",
      "Prepare games for everyone.",
      "Підготувати ігри для всіх.",
      "نحضّر ألعابًا للجميع.",
    ],
    [
      "Demander ce que les autres aiment.",
      "Ask what the others like.",
      "Запитати, що люблять інші.",
      "نسأل عمّا يحبه الآخرون.",
    ],
    [
      "S’occuper de qui est timide ou triste.",
      "Look after anyone who is shy or sad.",
      "Подбати про тих, хто сором’язливий або сумний.",
      "نهتم بمن هو خجول أو حزين.",
    ],
    [
      "Aider à ranger et à nettoyer.",
      "Help tidy up and clean.",
      "Допомогти прибрати й помити.",
      "نساعد في الترتيب والتنظيف.",
    ],
    [
      "Les anniversaires dans le monde",
      "Birthdays around the world",
      "Дні народження у світі",
      "أعياد الميلاد في العالم",
    ],
    [
      "En Hongrie, Russie, Italie, Espagne, on tire l’oreille.",
      "In Hungary, Russia, Italy and Spain, people pull your ear.",
      "В Угорщині, Росії, Італії, Іспанії смикають за вухо.",
      "في المجر وروسيا وإيطاليا وإسبانيا، يشدّون الأذن.",
    ],
    [
      "Au Canada, on met du beurre sur le nez.",
      "In Canada, people put butter on your nose.",
      "У Канаді мажуть ніс маслом.",
      "في كندا، يضعون الزبدة على الأنف.",
    ],
    [
      "Au Mexique, on frappe la piñata avec un bâton.",
      "In Mexico, people hit the piñata with a stick.",
      "У Мексиці б’ють піньяту палицею.",
      "في المكسيك، يضربون البينياتا بعصا.",
    ],
    // p. 42–43 Mes compétences
    [
      "Pour ne pas oublier l’anniversaire de tes camarades, réalise une affiche des anniversaires !",
      "So you don’t forget your classmates’ birthdays, make a birthday poster!",
      "Щоб не забути дні народження однокласників, зроби плакат днів народження!",
      "حتى لا تنسى أعياد ميلاد زملائك، اصنع ملصقًا لأعياد الميلاد!",
    ],
    [
      "Pierre est né le 18 janvier ;",
      "Pierre was born on 18 January;",
      "П’єр народився 18 січня;",
      "وُلد بيار في 18 يناير؛",
    ],
    [
      "en février il n’y a pas d’anniversaire ;",
      "in February there is no birthday;",
      "у лютому немає дня народження;",
      "في فبراير لا يوجد عيد ميلاد؛",
    ],
    [
      "le 9 mars c’est l’anniversaire d’Emma ;",
      "on 9 March it is Emma’s birthday;",
      "9 березня день народження Емми;",
      "في 9 مارس عيد ميلاد إيما؛",
    ],
    [
      "en avril il n’y a pas d’anniversaire ;",
      "in April there is no birthday;",
      "у квітні немає дня народження;",
      "في أبريل لا يوجد عيد ميلاد؛",
    ],
    [
      "Lily est née le 27 mai…",
      "Lily was born on 27 May…",
      "Лілі народилася 27 травня…",
      "وُلدت ليلي في 27 مايو…",
    ],
    [
      "Qui est né/née en janvier ?",
      "Who was born in January?",
      "Хто народився / народилася в січні?",
      "من وُلد / وُلدت في يناير؟",
    ],
    ["Moi !", "Me!", "Я!", "أنا!"],
    ["Quel jour ?", "Which day?", "Якого дня?", "أي يوم؟"],
    ["Le huit.", "The eighth.", "Восьмого.", "في الثامن."],
    [
      "Charlotte est née le 8 janvier…",
      "Charlotte was born on 8 January…",
      "Шарлотта народилася 8 січня…",
      "وُلدت شارلوت في 8 يناير…",
    ],
    // exercises
    ["Vrai.", "True.", "Правда.", "صحيح."],
    ["Faux.", "False.", "Неправда.", "خطأ."],
    [
      "C’est l’anniversaire d’Isabelle.",
      "It is Isabelle’s birthday.",
      "Це день народження Ізабель.",
      "إنه عيد ميلاد إيزابيل.",
    ],
    [
      "Faux. C’est l’anniversaire d’Ahmed.",
      "False. It is Ahmed’s birthday.",
      "Неправда. Це день народження Ахмеда.",
      "خطأ. إنه عيد ميلاد أحمد.",
    ],
    [
      "C’est l’anniversaire d’Ahmed.",
      "It is Ahmed’s birthday.",
      "Це день народження Ахмеда.",
      "إنه عيد ميلاد أحمد.",
    ],
    [
      "La fête est chez Ahmed.",
      "The party is at Ahmed’s home.",
      "Свято вдома в Ахмеда.",
      "الحفلة في بيت أحمد.",
    ],
    [
      "La fête est en novembre.",
      "The party is in November.",
      "Свято в листопаді.",
      "الحفلة في نوفمبر.",
    ],
    [
      "Faux. La fête est en décembre.",
      "False. The party is in December.",
      "Неправда. Свято в грудні.",
      "خطأ. الحفلة في ديسمبر.",
    ],
    [
      "La fête est en décembre.",
      "The party is in December.",
      "Свято в грудні.",
      "الحفلة في ديسمبر.",
    ],
    ["Léo a de la chance.", "Léo is lucky.", "Лео щастить.", "ليو محظوظ."],
    [
      "Faux. Léo n’a pas de chance.",
      "False. Léo is not lucky.",
      "Неправда. Лео не щастить.",
      "خطأ. ليو ليس محظوظًا.",
    ],
    [
      "Léo n’a pas de chance.",
      "Léo is not lucky.",
      "Лео не щастить.",
      "ليو ليس محظوظًا.",
    ],
    [
      "Quel âge a Ahmed ?",
      "How old is Ahmed?",
      "Скільки років Ахмедові?",
      "كم عمر أحمد؟",
    ],
    [
      "Ahmed a neuf ans.",
      "Ahmed is nine.",
      "Ахмедові дев’ять років.",
      "عمر أحمد تسع سنوات.",
    ],
    [
      "Ahmed a huit ans.",
      "Ahmed is eight.",
      "Ахмедові вісім років.",
      "عمر أحمد ثماني سنوات.",
    ],
    [
      "Ahmed a dix ans.",
      "Ahmed is ten.",
      "Ахмедові десять років.",
      "عمر أحمد عشر سنوات.",
    ],
    [
      "Quelle est la date de la fête d’Ahmed ?",
      "What is the date of Ahmed’s party?",
      "Якого числа свято Ахмеда?",
      "ما تاريخ حفلة أحمد؟",
    ],
    ["Le 18 décembre.", "18 December.", "18 грудня.", "18 ديسمبر."],
    ["Le 18 novembre.", "18 November.", "18 листопада.", "18 نوفمبر."],
    ["Le 4 mai.", "4 May.", "4 травня.", "4 مايو."],
    [
      "Quel est le thème de la fête ?",
      "What is the theme of the party?",
      "Яка тема свята?",
      "ما موضوع الحفلة؟",
    ],
    [
      "C’est une fête tropicale.",
      "It is a tropical party.",
      "Це тропічне свято.",
      "إنها حفلة استوائية.",
    ],
    [
      "C’est une fête de l’école.",
      "It is a school party.",
      "Це шкільне свято.",
      "إنها حفلة المدرسة.",
    ],
    [
      "C’est une fête de Noël.",
      "It is a Christmas party.",
      "Це різдвяне свято.",
      "إنها حفلة عيد الميلاد المجيد.",
    ],
    [
      "Quel objet utilise Léo ?",
      "Which object does Léo use?",
      "Яку річ використовує Лео?",
      "ما الشيء الذي يستعمله ليو؟",
    ],
    [
      "Léo utilise une planche de surf.",
      "Léo uses a surfboard.",
      "Лео використовує дошку для серфінгу.",
      "ليو يستعمل لوح التزلج على الأمواج.",
    ],
    [
      "Léo utilise un ballon.",
      "Léo uses a balloon.",
      "Лео використовує повітряну кульку.",
      "ليو يستعمل بالونًا.",
    ],
    [
      "Léo utilise un gâteau.",
      "Léo uses a cake.",
      "Лео використовує торт.",
      "ليو يستعمل كعكة.",
    ],
    [
      "Pierre est né le 18 janvier.",
      "Pierre was born on 18 January.",
      "П’єр народився 18 січня.",
      "وُلد بيار في 18 يناير.",
    ],
    [
      "Il y a un anniversaire en février.",
      "There is a birthday in February.",
      "У лютому є день народження.",
      "يوجد عيد ميلاد في فبراير.",
    ],
    [
      "Faux. En février, il n’y a pas d’anniversaire.",
      "False. In February there is no birthday.",
      "Неправда. У лютому немає дня народження.",
      "خطأ. في فبراير لا يوجد عيد ميلاد.",
    ],
    [
      "Le 9 mars, c’est l’anniversaire d’Emma.",
      "On 9 March it is Emma’s birthday.",
      "9 березня день народження Емми.",
      "في 9 مارس عيد ميلاد إيما.",
    ],
    [
      "Lily est née le 27 avril.",
      "Lily was born on 27 April.",
      "Лілі народилася 27 квітня.",
      "وُلدت ليلي في 27 أبريل.",
    ],
    [
      "Faux. Lily est née le 27 mai.",
      "False. Lily was born on 27 May.",
      "Неправда. Лілі народилася 27 травня.",
      "خطأ. وُلدت ليلي في 27 مايو.",
    ],
    [
      "Lily est née le 27 mai.",
      "Lily was born on 27 May.",
      "Лілі народилася 27 травня.",
      "وُلدت ليلي في 27 مايو.",
    ],
    [
      "Charlotte est née le 8 janvier.",
      "Charlotte was born on 8 January.",
      "Шарлотта народилася 8 січня.",
      "وُلدت شارلوت في 8 يناير.",
    ],
    ["Ahmed a 9 ans.", "Ahmed is 9.", "Ахмедові 9 років.", "عمر أحمد 9 سنوات."],
    [
      "Ahmed souffle les bougies.",
      "Ahmed blows out the candles.",
      "Ахмед задуває свічки.",
      "أحمد يطفئ الشموع.",
    ],
    [
      "Léo a une planche de surf.",
      "Léo has a surfboard.",
      "У Лео є дошка для серфінгу.",
      "ليو عنده لوح تزلج على الأمواج.",
    ],
    [
      "la carte d’invitation",
      "the invitation card",
      "запрошення",
      "بطاقة الدعوة",
    ],
    [
      "la planche de surf",
      "the surfboard",
      "дошка для серфінгу",
      "لوح التزلج على الأمواج",
    ],
    ["la fête", "the party", "свято", "الحفلة"],
    ["l’anniversaire", "the birthday", "день народження", "عيد الميلاد"],
    ["è", "the letter è", "літера è", "الحرف è"],
    ["ai", "the letters ai", "літери ai", "الحرفان ai"],
    ["et", "the letters et", "літери et", "الحرفان et"],
    ["très", "very", "дуже", "جدًّا"],
    ["thème", "theme", "тема", "موضوع"],
    ["problème", "problem", "проблема", "مشكلة"],
    ["faire", "to do, to make", "робити", "يفعل"],
    ["saison", "season", "пора року", "فصل"],
    ["anniversaire", "birthday", "день народження", "عيد ميلاد"],
    ["furet", "ferret", "тхір", "ابن مقرض"],
  ];
  const DICT = {};
  for (const [fr, en, uk, ar] of T) DICT[fr] = [en, uk, ar];

  // [picture, French as printed, English, Українська, العربية]
  const MOIS = [
    ["janvier", "Janvier", "January", "січень", "يناير"],
    ["fevrier", "Février", "February", "лютий", "فبراير"],
    ["mars", "Mars", "March", "березень", "مارس"],
    ["avril", "Avril", "April", "квітень", "أبريل"],
    ["mai", "Mai", "May", "травень", "مايو"],
    ["juin", "Juin", "June", "червень", "يونيو"],
    ["juillet", "Juillet", "July", "липень", "يوليو"],
    ["aout", "Août", "August", "серпень", "أغسطس"],
    ["septembre", "Septembre", "September", "вересень", "سبتمبر"],
    ["octobre", "Octobre", "October", "жовтень", "أكتوبر"],
    ["novembre", "Novembre", "November", "листопад", "نوفمبر"],
    ["decembre", "Décembre", "December", "грудень", "ديسمبر"],
  ];
  const SAISONS = [
    ["hiver", "l’hiver", "winter", "зима", "الشتاء"],
    ["printemps", "le printemps", "spring", "весна", "الربيع"],
    ["ete", "l’été", "summer", "літо", "الصيف"],
    ["automne", "l’automne", "autumn", "осінь", "الخريف"],
  ];
  const NOMBRES = [
    ["n13", "treize", "thirteen", "тринадцять", "ثلاثة عشر"],
    ["n14", "quatorze", "fourteen", "чотирнадцять", "أربعة عشر"],
    ["n15", "quinze", "fifteen", "п’ятнадцять", "خمسة عشر"],
    ["n16", "seize", "sixteen", "шістнадцять", "ستة عشر"],
    ["n17", "dix-sept", "seventeen", "сімнадцять", "سبعة عشر"],
    ["n18", "dix-huit", "eighteen", "вісімнадцять", "ثمانية عشر"],
    ["n19", "dix-neuf", "nineteen", "дев’ятнадцять", "تسعة عشر"],
    ["n20", "vingt", "twenty", "двадцять", "عشرون"],
    ["n21", "vingt-et-un", "twenty-one", "двадцять один", "واحد وعشرون"],
    ["n22", "vingt-deux", "twenty-two", "двадцять два", "اثنان وعشرون"],
    ["n30", "trente", "thirty", "тридцять", "ثلاثون"],
    ["n31", "trente-et-un", "thirty-one", "тридцять один", "واحد وثلاثون"],
  ];
  // p. 38 ex. 10, in the book’s order
  const FETE = [
    ["gateau", "le gâteau", "the cake", "торт", "الكعكة"],
    ["chips", "les chips", "the crisps", "чипси", "رقائق البطاطس"],
    ["bougies", "les bougies", "the candles", "свічки", "الشموع"],
    ["bonbons", "les bonbons", "the sweets", "цукерки", "الحلوى"],
    [
      "jus",
      "le jus de fruits",
      "the fruit juice",
      "фруктовий сік",
      "عصير الفواكه",
    ],
    ["coca", "le coca", "the cola", "кола", "الكولا"],
    [
      "orangeade",
      "l’orangeade",
      "the orangeade",
      "апельсиновий напій",
      "شراب البرتقال",
    ],
    ["ballons", "les ballons", "the balloons", "повітряні кульки", "البالونات"],
    ["cadeaux", "les cadeaux", "the presents", "подарунки", "الهدايا"],
  ];
  const bare = (fr) => fr.replace(/^(le |la |les |l’)/, "");
  for (const [, fr, en, uk, ar] of [...MOIS, ...NOMBRES]) {
    DICT[fr] = [en, uk, ar];
    DICT[fr.toLowerCase()] = [en, uk, ar];
  }
  for (const [, fr, en, uk, ar] of [...SAISONS, ...FETE]) {
    DICT[fr] = [en, uk, ar];
    DICT[bare(fr)] = [en.replace(/^the /, ""), uk, ar.replace(/^ال/, "")];
  }
  // « Il ou Elle ? »
  for (const [n, g, en, uk, ar] of [
    ["Léo", "Il", "His", "Його звати Лео.", "اسمه ليو."],
    ["Théo", "Il", "His", "Його звати Тео.", "اسمه تيو."],
    ["Ahmed", "Il", "His", "Його звати Ахмед.", "اسمه أحمد."],
    ["Isabelle", "Elle", "Her", "Її звати Ізабель.", "اسمها إيزابيل."],
    ["Lin", "Elle", "Her", "Її звати Лін.", "اسمها لين."],
  ])
    DICT[`${g} s’appelle ${n}.`] = [`${en} name is ${n}.`, uk, ar];

  const line = (who, fr) => ({ who, fr });
  const W = (fr, img) => ({
    fr,
    img,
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
  // p. 39 ex. 13–14: [picture, word, how [ɛ] is written]
  const SON = [
    ["fete", "anniversaire", "ai"],
    ["saisons", "saison", "ai"],
    ["son-e", "très", "è"],
    ["unite-3/furet", "furet", "et"],
    ["carte", "thème", "è"],
    ["juillet", "juillet", "et"],
    ["mai", "mai", "ai"],
    ["chanson", "faire", "ai"],
    ["son-e", "problème", "è"],
  ];
  for (const [, w, s] of SON) {
    DICT[`« ${w} » : le son [ɛ] s’écrit…`] = [
      `« ${w} »: the sound [ɛ] is written…`,
      `« ${w} »: звук [ɛ] пишеться…`,
      `« ${w} »: الصوت [ɛ] يُكتب…`,
    ];
    DICT[`Dans « ${w} », le son [ɛ] s’écrit « ${s} ».`] = [
      `In « ${w} », the sound [ɛ] is written « ${s} ».`,
      `У « ${w} » звук [ɛ] пишеться « ${s} ».`,
      `في « ${w} » يُكتب الصوت [ɛ] « ${s} ».`,
    ];
  }
  const PARFAITE = [
    ["fa", "Inviter tout le monde gentiment."],
    ["fb", "Remercier tout le monde à la fin."],
    ["fc", "Préparer des jeux pour tout le monde."],
    ["fd", "Demander ce que les autres aiment."],
    ["fe", "S’occuper de qui est timide ou triste."],
    ["ff", "Aider à ranger et à nettoyer."],
  ];
  const MONDE = [
    ["hongrie", "En Hongrie, Russie, Italie, Espagne, on tire l’oreille."],
    ["canada", "Au Canada, on met du beurre sur le nez."],
    ["mexique", "Au Mexique, on frappe la piñata avec un bâton."],
  ];

  window.LESSON = {
    n: 4,
    key: "fr3-u4",
    imgDir: "unite-4",
    native: true,
    label: "Unité 4",
    grade: 3,
    title: "Anniversaire tropical !",
    en: "Tropical birthday! · the months and seasons, numbers 13 to 31, the birthday party",
    uk: "Тропічний день народження! · місяці й пори року, числа від 13 до 31, свято",
    ar: "عيد ميلاد استوائي! · الشهور والفصول، الأعداد من 13 إلى 31، حفلة عيد الميلاد",
    book: "Léo et Théo Plus 1 · Livre p. 34–43",
    cover: "carte",

    learn: [
      {
        k: "video",
        v: "cartoon-4",
        t: "Anniversaire tropical !",
        en: "Video: the cartoon",
        from: "Livre p. 34 ex. 1",
        img: "p8",
      },
      { k: "story", img: "carte" },
      { k: "words", img: "mois" },
      {
        k: "video",
        v: "video-4",
        t: "La fête d’anniversaire",
        en: "Video: the birthday party",
        from: "Livre p. 38 ex. 10",
        img: "fete",
      },
      {
        k: "sound",
        s: "è|ai|et",
        t: "Le son [ɛ]",
        en: "The sound [ɛ]: è, ai, et",
        img: "son-e",
      },
      {
        k: "video",
        v: "autour-4",
        t: "Les anniversaires dans le monde",
        en: "Video: birthdays around the world",
        from: "Livre p. 40 ex. 2",
        img: "mexique",
      },
    ],
    play: [
      { k: "listen", img: "gateau" },
      { k: "match", img: "ballons" },
      { k: "ilelle", img: "unite-3/ahmed" },
      {
        k: "game",
        t: "Les mois",
        en: "Hear a month, tap it",
        img: "juillet",
        items: MOIS.map((_, k) => tapOf(MOIS, k)),
      },
      {
        k: "game",
        t: "Les nombres de 13 à 31",
        en: "Hear a number, tap it",
        img: "nombres",
        items: NOMBRES.map((_, k) => tapOf(NOMBRES, k)),
      },
      { k: "bword", img: "cadeaux" },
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
        en: "Ahmed, a boy: it is his birthday",
        uk: "Ахмед, хлопчик: у нього день народження",
        ar: "أحمد، ولد: إنه عيد ميلاده",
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
        en: "Lin, a girl",
        uk: "Лін, дівчинка",
        ar: "لين، بنت",
      },
    ],

    phrases: [
      W("l’anniversaire", "amis"),
      W("la fête", "fete"),
      W("la carte d’invitation", "carte"),
      W("la planche de surf", "p7"),
      ...MOIS.map(([img, fr]) => W(fr, img)),
      ...SAISONS.map(([img, fr]) => W(fr, img)),
      ...NOMBRES.map(([img, fr]) => W(fr, img)),
      ...FETE.map(([img, fr]) => W(fr, img)),
    ],

    // p. 39 Boîte à sons: le son [ɛ] s’écrit « è », « ai », « et »
    sounds: [
      {
        s: "è|ai|et",
        ipa: "[ɛ]",
        intro: "Le son [ɛ] s’écrit è, ai, et.",
        hear: "anniversaire… très… juillet",
        img: "son-e",
        words: SON.map(([, w]) => w),
        pics: {
          ...Object.fromEntries(SON.map(([img, w]) => [w, img])),
          gâteau: "gateau",
          bougies: "bougies",
          bonbons: "bonbons",
          ballons: "ballons",
          coca: "coca",
          chips: "chips",
        },
        not: ["gâteau", "bougies", "bonbons", "ballons", "coca", "chips"],
      },
    ],

    story: [
      {
        img: "p1",
        lines: [
          line("Théo", "Léo, viens voir ! La carte d’invitation d’Ahmed !"),
          line("Léo", "C’est son anniversaire ?"),
          line("Théo", "Oui ! Regarde…"),
        ],
      },
      {
        img: "carte",
        lines: [
          "ALOHA !!!",
          "Pour mes 9 ans, je t’invite à fêter mon anniversaire en style tropical !",
          "Je t’attends le 18 décembre chez moi !",
          "Je compte sur toi !",
        ].map((fr) => line("Ahmed", fr)),
      },
      {
        img: "p3",
        lines: [
          line(
            "Léo",
            "Quelle belle idée ! Une fête ambiance tropicale au mois de décembre !",
          ),
        ],
      },
      {
        img: "p4",
        lines: [line("", "À la fête…"), line("Léo", "Oh, pardon !")],
      },
      {
        img: "p5",
        lines: [line("Léo", "Zut !"), line("Théo", "Arrête, Léo !")],
      },
      {
        img: "p6",
        lines: [
          line(
            "Ahmed",
            "Léo ! Pour utiliser ta planche de surf, tu dois attendre l’été !",
          ),
          line("Léo", "Hiver ? Été ? Ça m’est égal ! Regarde !"),
        ],
      },
      { img: "p7", lines: [line("Léo", "Ohhhhh !!!")] },
      {
        img: "p8",
        lines: [
          line("", "BOUM !"),
          line("les amis", "Ahahah !!! Pas de chance, Léo !"),
        ],
      },
      {
        title: "🎵 Joyeux anniversaire !",
        img: "amis",
        lines: [
          "Joyeux anniversaire !",
          "Joyeux anniversaire !",
          "Joyeux anniversaire Ahmed !",
          "Joyeux anniversaire !",
        ].map((fr) => line("", fr)),
      },
      {
        title: "C’est quand ton anniversaire ?",
        img: "anniv",
        lines: [
          line("", "C’est quand ton anniversaire ?"),
          line("", "Mon anniversaire est le 4 Mai !"),
          line("", "Alors, tu es né au printemps ?"),
          line("", "Oui, c’est ça !"),
        ],
      },
      {
        title: "🎵 La fête d’anniversaire !",
        img: "chanson",
        lines: [
          "Joyeux anniversaire !",
          "On a plein de choses à faire !",
          "On mange le gâteau…",
          "On ouvre les cadeaux…",
          "On souffle les bougies…",
          "On chante…",
          "On danse…",
          "On va faire des folies !",
          "Joyeux anniversaire !",
        ].map((fr) => line("", fr)),
      },
      {
        title: "🌍 La fête parfaite",
        img: "parfaite",
        lines: [
          "Comment organiser une fête parfaite ?",
          ...PARFAITE.map(([, fr]) => fr),
        ].map((fr) => line("", fr)),
      },
      ...MONDE.map(([img, fr], k) => ({
        ...(k ? {} : { title: "🌍 Les anniversaires dans le monde" }),
        img,
        lines: [line("", fr)],
      })),
      {
        title: "⭐ Affiche des anniversaires",
        img: "affiche",
        lines: [
          line(
            "",
            "Pour ne pas oublier l’anniversaire de tes camarades, réalise une affiche des anniversaires !",
          ),
          ...[
            "Pierre est né le 18 janvier ;",
            "en février il n’y a pas d’anniversaire ;",
            "le 9 mars c’est l’anniversaire d’Emma ;",
            "en avril il n’y a pas d’anniversaire ;",
            "Lily est née le 27 mai…",
          ].map((fr) => line("", fr)),
        ],
      },
      {
        img: "sondage",
        lines: [
          line("", "Qui est né/née en janvier ?"),
          line("", "Moi !"),
          line("", "Quel jour ?"),
          line("", "Le huit."),
        ],
      },
      {
        img: "tableau",
        lines: [line("", "Charlotte est née le 8 janvier…")],
      },
    ],

    sentences: [
      { fr: "C’est l’anniversaire d’Ahmed.", img: "carte" },
      { fr: "Ahmed a 9 ans.", img: "p6" },
      { fr: "La fête est en décembre.", img: "carte" },
      { fr: "Léo a une planche de surf.", img: "p7" },
      { fr: "Léo n’a pas de chance.", img: "p8" },
      { fr: "Ahmed souffle les bougies.", img: "e" },
      { fr: "On ouvre les cadeaux…", img: "cadeaux" },
      { fr: "Pierre est né le 18 janvier.", img: "affiche" },
    ],

    build: [
      { fr: "mai", img: "mai" },
      { fr: "juin", img: "juin" },
      { fr: "mars", img: "mars" },
      { fr: "avril", img: "avril" },
      { fr: "hiver", img: "hiver" },
      { fr: "été", img: "ete" },
      { fr: "treize", img: "n13" },
      { fr: "seize", img: "n16" },
      { fr: "vingt", img: "n20" },
      { fr: "trente", img: "n30" },
      { fr: "gâteau", img: "gateau" },
      { fr: "cadeaux", img: "cadeaux" },
    ],

    exercises: [
      {
        k: "vf",
        t: "Vrai ou faux ?",
        en: "True or false?",
        img: "carte",
        from: "Livre p. 35 ex. 2",
        keep: true,
        items: [
          vf(
            "carte",
            "C’est l’anniversaire d’Isabelle.",
            "Faux. C’est l’anniversaire d’Ahmed.",
          ),
          vf("carte", "La fête est chez Ahmed."),
          vf(
            "carte",
            "La fête est en novembre.",
            "Faux. La fête est en décembre.",
          ),
          vf("p8", "Léo a de la chance.", "Faux. Léo n’a pas de chance."),
        ],
      },
      {
        k: "reponds",
        t: "Réponds",
        en: "Answer",
        img: "p3",
        from: "Livre p. 35 ex. 3",
        keep: true,
        items: [
          {
            type: "mc",
            img: "carte",
            q: "Quel âge a Ahmed ?",
            opts: [
              "Ahmed a neuf ans.",
              "Ahmed a huit ans.",
              "Ahmed a dix ans.",
            ],
          },
          {
            type: "mc",
            img: "carte",
            q: "Quelle est la date de la fête d’Ahmed ?",
            opts: ["Le 18 décembre.", "Le 18 novembre.", "Le 4 mai."],
          },
          {
            type: "mc",
            img: "p3",
            q: "Quel est le thème de la fête ?",
            opts: [
              "C’est une fête tropicale.",
              "C’est une fête de l’école.",
              "C’est une fête de Noël.",
            ],
          },
          {
            type: "mc",
            img: "p7",
            q: "Quel objet utilise Léo ?",
            opts: [
              "Léo utilise une planche de surf.",
              "Léo utilise un ballon.",
              "Léo utilise un gâteau.",
            ],
          },
        ],
      },
      {
        k: "mois",
        t: "Les 12 mois",
        en: "The months: match the picture and the month",
        img: "mois",
        from: "Livre p. 36 ex. 5",
        items: rounds(MOIS, [
          [0, 1, 2, 3],
          [4, 5, 6, 7],
          [8, 9, 10, 11],
        ]),
      },
      {
        k: "saisons",
        t: "Les 4 saisons",
        en: "The seasons: match the picture and the season",
        img: "saisons",
        from: "Livre p. 36 ex. 6",
        items: rounds(SAISONS, [[0, 1, 2, 3]]),
      },
      {
        k: "nombres",
        t: "Les nombres de 13 à 31",
        en: "Numbers 13 to 31: match the number and the word",
        img: "nombres",
        from: "Livre p. 37 ex. 8",
        items: rounds(NOMBRES, [
          [0, 1, 2, 3],
          [4, 5, 6, 7],
          [8, 9, 10, 11],
        ]),
      },
      {
        k: "fete",
        t: "La fête d’anniversaire",
        en: "The party: listen, tap the picture",
        img: "fete",
        from: "Livre p. 38 ex. 10",
        items: FETE.map((_, k) => tapOf(FETE, k)),
      },
      {
        k: "son-e",
        t: "Le son [ɛ] : è, ai ou et ?",
        en: "How is [ɛ] written in the word?",
        img: "son-e",
        from: "Livre p. 39 ex. 14",
        keep: true,
        items: SON.map(([img, w, s]) => ({
          type: "mc",
          img,
          q: `« ${w} » : le son [ɛ] s’écrit…`,
          opts: [s, ...["è", "ai", "et"].filter((x) => x !== s)],
          full: `Dans « ${w} », le son [ɛ] s’écrit « ${s} ».`,
        })),
      },
      {
        k: "parfaite",
        t: "La fête parfaite",
        en: "A perfect party: match the picture and the sentence",
        img: "parfaite",
        from: "Livre p. 40 ex. 1",
        items: rounds(PARFAITE, [
          [0, 1, 2],
          [3, 4, 5],
        ]),
      },
      {
        k: "monde",
        t: "Les anniversaires dans le monde",
        en: "Birthdays around the world: match the photo and the sentence",
        img: "mexique",
        from: "Livre p. 40 ex. 2",
        items: rounds(MONDE, [[0, 1, 2]]),
      },
      {
        k: "affiche",
        t: "Affiche des anniversaires",
        en: "The birthday poster: true or false?",
        img: "affiche",
        from: "Livre p. 42 ex. 1",
        keep: true,
        items: [
          vf("affiche", "Pierre est né le 18 janvier."),
          vf(
            "affiche",
            "Il y a un anniversaire en février.",
            "Faux. En février, il n’y a pas d’anniversaire.",
          ),
          vf("affiche", "Le 9 mars, c’est l’anniversaire d’Emma."),
          vf(
            "affiche",
            "Lily est née le 27 avril.",
            "Faux. Lily est née le 27 mai.",
          ),
          vf("tableau", "Charlotte est née le 8 janvier."),
        ],
      },
    ],

    dict: DICT,
    auto: () => null,
  };
  (window.FR_DATA = window.FR_DATA || {}).u4 = window.LESSON;
})();
