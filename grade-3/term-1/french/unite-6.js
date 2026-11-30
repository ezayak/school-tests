// Français · Grade 3 · Léo et Théo Plus 1 · Unité 6 « Bonnes vacances ! » (Livre p. 52–61): the comic, Quel temps fait-il ?,
// la météo (la carte de France), En vacances (la valise), les activités, the songs « Bonjour soleil ! » and « Vive, vive les vacances ! »,
// le son [o] (o, ô, au, eau), Qu’est-ce que tu peux faire… (le monde autour de toi), Mes compétences 5–6 « Mes vacances idéales ». Book exercises only.
// Left out: p. 54 ex. 7 and the « corrige » part of p. 55 ex. 8 (listening, no transcript: ex. 8 asks the weather on the map instead),
// p. 55 ex. 9, p. 56 ex. 13, p. 58 ex. 2–3, p. 61 ex. 2–5 (personal / group work: their dialogues are in the story), p. 59 Brico (its dialogue is in the story),
// p. 56 ex. 11 « Pour aller à la campagne… » (open).
// Unverified (no key): p. 53 ex. 3 item 4 (« Non, Léo ne répare pas la tente. »: panel 5); p. 56 ex. 11 (the sea and the mountain things);
// p. 57 ex. 16 asks the [o] sound in the words of ex. 10; p. 58 ex. 1 endings of 1 (Disneyland), 3 (Athènes) and 5 (Égypte) (the matching is listening).
// The engine is grade-4/term-1/french/french-lesson.js. Pictures: img/unite-6/<name>.jpg (book scan out39–out46, own size;
// the holiday things are stills of video-6, except la casquette and le maillot de bain). People pictures, jaune / ciseaux from unite-3, gâteau / cadeaux from unite-4.
// Videos: video/cartoon-6.mp4 (p. 52 ex. 1), video/video-6.mp4 (p. 56 ex. 10: the holiday things), video/autour-6.mp4 (p. 58 ex. 1); online only.
(function () {
  // [French, English, Українська, العربية]
  const T = [
    // the comic p. 52–53
    ["Bonnes vacances !", "Happy holidays!", "Гарних канікул!", "عطلة سعيدة!"],
    ["Youpi !", "Yippee!", "Ура!", "يبي!"],
    ["Hourrah !", "Hooray!", "Гура!", "هورا!"],
    [
      "Tu vas où en vacances ?",
      "Where are you going on holiday?",
      "Куди ти їдеш на канікули?",
      "إلى أين تذهب في العطلة؟",
    ],
    [
      "Je vais au Maroc, à la mer.",
      "I’m going to Morocco, to the sea.",
      "Я їду в Марокко, на море.",
      "أذهب إلى المغرب، إلى البحر.",
    ],
    [
      "Moi, je vais à la campagne.",
      "Me, I’m going to the countryside.",
      "А я їду в село.",
      "أنا أذهب إلى الريف.",
    ],
    [
      "Moi, je pars à la montagne. Et vous ?",
      "Me, I’m leaving for the mountains. And you?",
      "А я їду в гори. А ви?",
      "أنا أسافر إلى الجبل. وأنتما؟",
    ],
    [
      "Nous allons au camping au lac du Bourget !",
      "We’re going camping at Lake Bourget!",
      "Ми їдемо в кемпінг на озеро Бурже!",
      "سنذهب إلى المخيم عند بحيرة بورجيه!",
    ],
    [
      "Au lac du Bourget ?",
      "To Lake Bourget?",
      "На озеро Бурже?",
      "إلى بحيرة بورجيه؟",
    ],
    [
      "Oui, en Savoie, où le temps est magnifique !",
      "Yes, in Savoy, where the weather is wonderful!",
      "Так, у Савої, де чудова погода!",
      "نعم، في سافوا، حيث الطقس رائع!",
    ],
    ["Plus tard…", "Later…", "Пізніше…", "لاحقًا…"],
    [
      "Tout est prêt ?",
      "Is everything ready?",
      "Усе готово?",
      "هل كل شيء جاهز؟",
    ],
    ["Bien sûr !", "Of course!", "Звісно!", "طبعًا!"],
    [
      "Léo, viens voir ! La tente a un trou. Il faut la réparer !",
      "Léo, come and see! The tent has a hole. We have to fix it!",
      "Лео, ходи подивись! У наметі дірка. Треба її полагодити!",
      "ليو، تعال وانظر! في الخيمة ثقب. يجب أن نصلحها!",
    ],
    [
      "Mais non ! Pas de problème : au lac, le temps est magnifique !",
      "Oh no! No problem: at the lake, the weather is wonderful!",
      "Та ні! Без проблем: на озері чудова погода!",
      "لا! لا مشكلة: عند البحيرة الطقس رائع!",
    ],
    [
      "Ah ! Il fait beau aujourd’hui ! On va nager ?",
      "Ah! The weather is nice today! Shall we go swimming?",
      "О! Сьогодні гарна погода! Підемо плавати?",
      "آه! الطقس جميل اليوم! هل نذهب للسباحة؟",
    ],
    [
      "Non, on va jouer au ballon !",
      "No, let’s play ball!",
      "Ні, пограймо в м’яч!",
      "لا، لنلعب بالكرة!",
    ],
    [
      "Oh ! Il fait mauvais ! Vite, à la tente !",
      "Oh! The weather is bad! Quick, to the tent!",
      "Ой! Погана погода! Швидко в намет!",
      "أوه! الطقس سيئ! بسرعة، إلى الخيمة!",
    ],
    [
      "Tu as raison : au lac, le temps est magnifique !",
      "You’re right: at the lake, the weather is wonderful!",
      "Ти маєш рацію: на озері чудова погода!",
      "معك حق: عند البحيرة الطقس رائع!",
    ],
    // the song p. 53
    [
      "Bonjour, bonjour soleil !",
      "Hello, hello sun!",
      "Привіт, привіт, сонечко!",
      "صباح الخير، صباح الخير يا شمس!",
    ],
    [
      "Par la fenêtre, tu me réveilles…",
      "Through the window, you wake me up…",
      "Крізь вікно ти мене будиш…",
      "من النافذة، توقظينني…",
    ],
    [
      "Pourquoi tu es si content ?",
      "Why are you so happy?",
      "Чому ти такий радий?",
      "لماذا أنت سعيدة هكذا؟",
    ],
    ["Parce que j’apporte", "Because I bring", "Бо я приношу", "لأنني أجلب"],
    ["le beau temps !", "the nice weather!", "гарну погоду!", "الطقس الجميل!"],
    ["Mais je regarde", "But I see", "Але я бачу", "لكنني أرى"],
    ["un gris nuage", "a grey cloud", "сіру хмаринку", "غيمة رمادية"],
    [
      "qui n’a pas l’air d’être sage !",
      "that doesn’t look good!",
      "яка не схожа на чемну!",
      "لا تبدو هادئة!",
    ],
    [
      "Et que fait-il maintenant ?",
      "And what is it doing now?",
      "І що вона робить тепер?",
      "وماذا تفعل الآن؟",
    ],
    [
      "Il apporte le mauvais temps !",
      "It brings the bad weather!",
      "Вона приносить погану погоду!",
      "إنها تجلب الطقس السيئ!",
    ],
    // p. 54
    [
      "Quel temps fait-il ?",
      "What’s the weather like?",
      "Яка погода?",
      "كيف الطقس؟",
    ],
    // p. 55 ex. 9
    [
      "Aujourd’hui c’est mercredi. Quel temps fait-il ?",
      "Today is Wednesday. What’s the weather like?",
      "Сьогодні середа. Яка погода?",
      "اليوم الأربعاء. كيف الطقس؟",
    ],
    [
      "Il fait froid, il pleut et il y a des nuages.",
      "It’s cold, it’s raining and there are clouds.",
      "Холодно, іде дощ і хмарно.",
      "الجو بارد، إنها تمطر وهناك غيوم.",
    ],
    ["Très bien !", "Very good!", "Дуже добре!", "جيد جدًا!"],
    // p. 56 ex. 11 and 13
    [
      "Qu’est-ce que je mets dans ma valise ?",
      "What do I put in my suitcase?",
      "Що я кладу у валізу?",
      "ماذا أضع في حقيبتي؟",
    ],
    [
      "Qu’est-ce que tu aimes faire en vacances ?",
      "What do you like doing on holiday?",
      "Що ти любиш робити на канікулах?",
      "ماذا تحب أن تفعل في العطلة؟",
    ],
    [
      "En vacances j’aime jouer au ballon !",
      "On holiday I like playing ball!",
      "На канікулах я люблю грати в м’яч!",
      "في العطلة أحب أن ألعب بالكرة!",
    ],
    // the song p. 57
    [
      "Vive, vive les vacances !",
      "Hooray, hooray for the holidays!",
      "Хай живуть, хай живуть канікули!",
      "تحيا، تحيا العطلة!",
    ],
    [
      "C’est la juste récompense !",
      "It’s the right reward!",
      "Це заслужена нагорода!",
      "إنها المكافأة العادلة!",
    ],
    [
      "Les devoirs et les leçons :",
      "Homework and lessons:",
      "Домашні завдання й уроки:",
      "الواجبات والدروس:",
    ],
    [
      "c’est fini ! Et alors, jouons !",
      "they’re over! So, let’s play!",
      "усе скінчилося! Тож граймо!",
      "انتهت! إذن، لنلعب!",
    ],
    [
      "C’est le moment de s’amuser,",
      "It’s time to have fun,",
      "Час розважатися,",
      "إنه وقت المرح،",
    ],
    [
      "de dormir et se relaxer !",
      "to sleep and relax!",
      "спати й відпочивати!",
      "والنوم والاسترخاء!",
    ],
    [
      "Faire du sport mais sans souffrir,",
      "Doing sport but without suffering,",
      "Займатися спортом, але без мук,",
      "ممارسة الرياضة لكن من غير تعب،",
    ],
    [
      "lire un livre pour le plaisir !",
      "reading a book for fun!",
      "читати книжку для задоволення!",
      "قراءة كتاب من أجل المتعة!",
    ],
    [
      "Les plus beaux jours de l’année",
      "The best days of the year",
      "Найкращі дні року",
      "أجمل أيام السنة",
    ],
    [
      "jusqu’au jour de la rentrée !",
      "until the first day back at school!",
      "аж до першого дня навчання!",
      "حتى يوم العودة إلى المدرسة!",
    ],
    // p. 57 Boîte à sons
    [
      "Le son [o] s’écrit « o », « ô », « au », « eau ».",
      "The sound [o] is written o, ô, au, eau.",
      "Звук [o] пишеться o, ô, au, eau.",
      "الصوت [o] يُكتب o، ô، au، eau.",
    ],
    // p. 58
    [
      "Qu’est-ce que tu peux faire…",
      "What can you do…",
      "Що ти можеш робити…",
      "ماذا يمكنك أن تفعل…",
    ],
    [
      "À Disneyland Paris, je peux jouer mais…",
      "At Disneyland Paris, I can play but…",
      "У Діснейленді в Парижі я можу гратися, але…",
      "في ديزني لاند باريس، يمكنني أن ألعب لكن…",
    ],
    [
      "À la montagne, je peux me promener…",
      "In the mountains, I can go for a walk…",
      "У горах я можу гуляти…",
      "في الجبل، يمكنني أن أتنزه…",
    ],
    [
      "En Grèce, à Athènes, je peux visiter le Parthénon mais…",
      "In Greece, in Athens, I can visit the Parthenon but…",
      "У Греції, в Афінах, я можу відвідати Парфенон, але…",
      "في اليونان، في أثينا، يمكنني أن أزور البارثينون لكن…",
    ],
    [
      "En Espagne, à Tenerife, je peux nager…",
      "In Spain, in Tenerife, I can swim…",
      "В Іспанії, на Тенерифе, я можу плавати…",
      "في إسبانيا، في تينيريفي، يمكنني أن أسبح…",
    ],
    [
      "En Égypte, je peux aller à dos de chameau mais…",
      "In Egypt, I can ride a camel but…",
      "В Єгипті я можу покататися на верблюді, але…",
      "في مصر، يمكنني أن أركب الجمل لكن…",
    ],
    [
      "… sans cueillir les fleurs sauvages !",
      "… without picking the wild flowers!",
      "… не зриваючи диких квітів!",
      "… من غير أن أقطف الأزهار البرية!",
    ],
    [
      "… dans les zones de baignade autorisées !",
      "… in the areas where swimming is allowed!",
      "… у дозволених для купання місцях!",
      "… في مناطق السباحة المسموح بها!",
    ],
    [
      "… je dois respecter le règlement !",
      "… I must follow the rules!",
      "… я мушу дотримуватися правил!",
      "… يجب أن أحترم القواعد!",
    ],
    [
      "… je ne dois pas jeter mes déchets par terre !",
      "… I must not throw my rubbish on the ground!",
      "… я не повинен кидати сміття на землю!",
      "… يجب ألّا أرمي نفاياتي على الأرض!",
    ],
    [
      "… je ne dois pas crier !",
      "… I must not shout!",
      "… я не повинен кричати!",
      "… يجب ألّا أصرخ!",
    ],
    [
      "À Disneyland Paris, je peux jouer mais je dois respecter le règlement !",
      "At Disneyland Paris, I can play but I must follow the rules!",
      "У Діснейленді в Парижі я можу гратися, але мушу дотримуватися правил!",
      "في ديزني لاند باريس، يمكنني أن ألعب لكن يجب أن أحترم القواعد!",
    ],
    [
      "À la montagne, je peux me promener sans cueillir les fleurs sauvages !",
      "In the mountains, I can go for a walk without picking the wild flowers!",
      "У горах я можу гуляти, не зриваючи диких квітів!",
      "في الجبل، يمكنني أن أتنزه من غير أن أقطف الأزهار البرية!",
    ],
    [
      "En Grèce, à Athènes, je peux visiter le Parthénon mais je ne dois pas jeter mes déchets par terre !",
      "In Greece, in Athens, I can visit the Parthenon but I must not throw my rubbish on the ground!",
      "У Греції, в Афінах, я можу відвідати Парфенон, але не повинен кидати сміття на землю!",
      "في اليونان، في أثينا، يمكنني أن أزور البارثينون لكن يجب ألّا أرمي نفاياتي على الأرض!",
    ],
    [
      "En Espagne, à Tenerife, je peux nager dans les zones de baignade autorisées !",
      "In Spain, in Tenerife, I can swim in the areas where swimming is allowed!",
      "В Іспанії, на Тенерифе, я можу плавати в дозволених для купання місцях!",
      "في إسبانيا، في تينيريفي، يمكنني أن أسبح في مناطق السباحة المسموح بها!",
    ],
    [
      "En Égypte, je peux aller à dos de chameau mais je ne dois pas crier !",
      "In Egypt, I can ride a camel but I must not shout!",
      "В Єгипті я можу покататися на верблюді, але не повинен кричати!",
      "في مصر، يمكنني أن أركب الجمل لكن يجب ألّا أصرخ!",
    ],
    // p. 59 Brico
    [
      "Il pleut. Il y a du vent. Oh, non ! C’est ton tour !",
      "It’s raining. It’s windy. Oh, no! It’s your turn!",
      "Іде дощ. Дме вітер. Ой, ні! Твоя черга!",
      "إنها تمطر. هناك رياح. أوه، لا! دورك!",
    ],
    [
      "Il pleut ! Il pleut ! Voilà, j’ai gagné !",
      "It’s raining! It’s raining! There, I’ve won!",
      "Іде дощ! Іде дощ! Ось, я виграв!",
      "إنها تمطر! إنها تمطر! ها قد فزت!",
    ],
    // p. 60–61 Mes compétences
    [
      "Mes vacances idéales",
      "My ideal holidays",
      "Мої ідеальні канікули",
      "عطلتي المثالية",
    ],
    [
      "Observe le dépliant des vacances idéales de Ahmed.",
      "Look at Ahmed’s ideal holiday leaflet.",
      "Роздивися буклет про ідеальні канікули Ахмеда.",
      "لاحظ مطوية العطلة المثالية لأحمد.",
    ],
    [
      "Mes vacances idéales : à la mer !",
      "My ideal holidays: at the sea!",
      "Мої ідеальні канікули: на морі!",
      "عطلتي المثالية: في البحر!",
    ],
    [
      "Dans ma valise je mets :",
      "In my suitcase I put:",
      "У валізу я кладу:",
      "في حقيبتي أضع:",
    ],
    [
      "À la mer, je peux :",
      "At the sea, I can:",
      "На морі я можу:",
      "في البحر، يمكنني:",
    ],
    [
      "Mes vacances idéales sont à la mer. Dans ma valise je mets mon maillot de bain… Je peux nager, faire du surf…",
      "My ideal holidays are at the sea. In my suitcase I put my swimsuit… I can swim, go surfing…",
      "Мої ідеальні канікули на морі. У валізу я кладу свій купальник… Я можу плавати, займатися серфінгом…",
      "عطلتي المثالية في البحر. في حقيبتي أضع لباس السباحة… يمكنني أن أسبح وأمارس ركوب الأمواج…",
    ],
    [
      "Pour aller à la montagne, dans ma valise je mets des chaussures de marche.",
      "To go to the mountains, in my suitcase I put walking shoes.",
      "Щоб поїхати в гори, у валізу я кладу черевики для ходьби.",
      "للذهاب إلى الجبل، أضع في حقيبتي أحذية المشي.",
    ],
    ["Je mets un pull…", "I put a jumper…", "Я кладу светр…", "أضع كنزة…"],
    ["… une casquette…", "… a cap…", "… кепку…", "… قبعة…"],
    [
      "… une gourde et un appareil photo !",
      "… a water bottle and a camera!",
      "… пляшку для води й фотоапарат!",
      "… قارورة ماء وآلة تصوير!",
    ],
    [
      "Le lundi je peux me promener.",
      "On Monday I can go for a walk.",
      "У понеділок я можу гуляти.",
      "يوم الاثنين يمكنني أن أتنزه.",
    ],
    [
      "Le mercredi je peux faire un pique-nique.",
      "On Wednesday I can have a picnic.",
      "У середу я можу влаштувати пікнік.",
      "يوم الأربعاء يمكنني أن أقوم بنزهة وطعام في الهواء الطلق.",
    ],
    [
      "Le jeudi je peux jouer au ballon.",
      "On Thursday I can play ball.",
      "У четвер я можу грати в м’яч.",
      "يوم الخميس يمكنني أن ألعب بالكرة.",
    ],
    [
      "Le mardi je peux observer les animaux.",
      "On Tuesday I can watch the animals.",
      "У вівторок я можу спостерігати за тваринами.",
      "يوم الثلاثاء يمكنني أن أراقب الحيوانات.",
    ],
    // exercises
    ["Vrai.", "True.", "Правда.", "صحيح."],
    ["Faux.", "False.", "Неправда.", "خطأ."],
    ["Oui.", "Yes.", "Так.", "نعم."],
    ["Non.", "No.", "Ні.", "لا."],
    [
      "Ahmed va à la montagne.",
      "Ahmed is going to the mountains.",
      "Ахмед їде в гори.",
      "أحمد يذهب إلى الجبل.",
    ],
    [
      "Faux. Ahmed va au Maroc, à la mer.",
      "False. Ahmed is going to Morocco, to the sea.",
      "Неправда. Ахмед їде в Марокко, на море.",
      "خطأ. أحمد يذهب إلى المغرب، إلى البحر.",
    ],
    [
      "Isabelle va à la campagne.",
      "Isabelle is going to the countryside.",
      "Ізабель їде в село.",
      "إيزابيل تذهب إلى الريف.",
    ],
    [
      "Lin va à la mer.",
      "Lin is going to the sea.",
      "Лін їде на море.",
      "لين تذهب إلى البحر.",
    ],
    [
      "Faux. Lin part à la montagne.",
      "False. Lin is leaving for the mountains.",
      "Неправда. Лін їде в гори.",
      "خطأ. لين تسافر إلى الجبل.",
    ],
    [
      "Léo et Théo vont au lac du Bourget.",
      "Léo and Théo are going to Lake Bourget.",
      "Лео і Тео їдуть на озеро Бурже.",
      "ليو وتيو يذهبان إلى بحيرة بورجيه.",
    ],
    [
      "Où va Ahmed en vacances ?",
      "Where is Ahmed going on holiday?",
      "Куди Ахмед їде на канікули?",
      "إلى أين يذهب أحمد في العطلة؟",
    ],
    [
      "Ahmed va au Maroc, à la mer.",
      "Ahmed is going to Morocco, to the sea.",
      "Ахмед їде в Марокко, на море.",
      "أحمد يذهب إلى المغرب، إلى البحر.",
    ],
    [
      "Ahmed va à la campagne.",
      "Ahmed is going to the countryside.",
      "Ахмед їде в село.",
      "أحمد يذهب إلى الريف.",
    ],
    [
      "Où part Lin ?",
      "Where is Lin going?",
      "Куди їде Лін?",
      "إلى أين تسافر لين؟",
    ],
    [
      "Lin part à la montagne.",
      "Lin is leaving for the mountains.",
      "Лін їде в гори.",
      "لين تسافر إلى الجبل.",
    ],
    [
      "Lin part à la mer.",
      "Lin is leaving for the sea.",
      "Лін їде на море.",
      "لين تسافر إلى البحر.",
    ],
    [
      "Lin part au lac du Bourget.",
      "Lin is leaving for Lake Bourget.",
      "Лін їде на озеро Бурже.",
      "لين تسافر إلى بحيرة بورجيه.",
    ],
    [
      "Où est le camping ?",
      "Where is the campsite?",
      "Де кемпінг?",
      "أين المخيم؟",
    ],
    [
      "Le camping est au lac du Bourget, en Savoie.",
      "The campsite is at Lake Bourget, in Savoy.",
      "Кемпінг на озері Бурже, у Савої.",
      "المخيم عند بحيرة بورجيه، في سافوا.",
    ],
    [
      "Le camping est au Maroc.",
      "The campsite is in Morocco.",
      "Кемпінг у Марокко.",
      "المخيم في المغرب.",
    ],
    [
      "Le camping est à la mer.",
      "The campsite is at the sea.",
      "Кемпінг на морі.",
      "المخيم في البحر.",
    ],
    [
      "Est-ce que Léo répare la tente ?",
      "Does Léo fix the tent?",
      "Чи лагодить Лео намет?",
      "هل يصلح ليو الخيمة؟",
    ],
    [
      "Non, Léo ne répare pas la tente.",
      "No, Léo doesn’t fix the tent.",
      "Ні, Лео не лагодить намет.",
      "لا، ليو لا يصلح الخيمة.",
    ],
    [
      "Oui, Léo répare la tente.",
      "Yes, Léo fixes the tent.",
      "Так, Лео лагодить намет.",
      "نعم، ليو يصلح الخيمة.",
    ],
    [
      "Où sont les vacances idéales d’Ahmed ?",
      "Where are Ahmed’s ideal holidays?",
      "Де ідеальні канікули Ахмеда?",
      "أين عطلة أحمد المثالية؟",
    ],
    [
      "Ses vacances idéales sont à la mer.",
      "His ideal holidays are at the sea.",
      "Його ідеальні канікули на морі.",
      "عطلته المثالية في البحر.",
    ],
    [
      "Ses vacances idéales sont à la montagne.",
      "His ideal holidays are in the mountains.",
      "Його ідеальні канікули в горах.",
      "عطلته المثالية في الجبل.",
    ],
    [
      "Ses vacances idéales sont à la campagne.",
      "His ideal holidays are in the countryside.",
      "Його ідеальні канікули в селі.",
      "عطلته المثالية في الريف.",
    ],
    [
      "Qu’est-ce qu’Ahmed met dans sa valise ?",
      "What does Ahmed put in his suitcase?",
      "Що Ахмед кладе у валізу?",
      "ماذا يضع أحمد في حقيبته؟",
    ],
    [
      "Il met son maillot de bain.",
      "He puts in his swimsuit.",
      "Він кладе свої плавки.",
      "يضع لباس السباحة.",
    ],
    [
      "Il met son anorak.",
      "He puts in his anorak.",
      "Він кладе свою куртку.",
      "يضع سترته الواقية من المطر.",
    ],
    [
      "Il met ses chaussures de marche.",
      "He puts in his walking shoes.",
      "Він кладе свої черевики для ходьби.",
      "يضع أحذية المشي.",
    ],
    [
      "Qu’est-ce qu’Ahmed peut faire à la mer ?",
      "What can Ahmed do at the sea?",
      "Що Ахмед може робити на морі?",
      "ماذا يمكن أن يفعل أحمد في البحر؟",
    ],
    [
      "Il peut nager, faire du surf.",
      "He can swim, go surfing.",
      "Він може плавати, займатися серфінгом.",
      "يمكنه أن يسبح ويمارس ركوب الأمواج.",
    ],
    [
      "Il peut visiter le Parthénon.",
      "He can visit the Parthenon.",
      "Він може відвідати Парфенон.",
      "يمكنه أن يزور البارثينون.",
    ],
    [
      "Il peut aller à dos de chameau.",
      "He can ride a camel.",
      "Він може покататися на верблюді.",
      "يمكنه أن يركب الجمل.",
    ],
    // words
    ["la mer", "the sea", "море", "البحر"],
    ["la montagne", "the mountains", "гори", "الجبل"],
    ["la campagne", "the countryside", "село", "الريف"],
    ["le lac", "the lake", "озеро", "البحيرة"],
    ["la tente", "the tent", "намет", "الخيمة"],
    ["la valise", "the suitcase", "валіза", "الحقيبة"],
    ["les vacances", "the holidays", "канікули", "العطلة"],
    // sentences
    [
      "On va nager ?",
      "Shall we go swimming?",
      "Підемо плавати?",
      "هل نذهب للسباحة؟",
    ],
    [
      "Il fait beau aujourd’hui !",
      "The weather is nice today!",
      "Сьогодні гарна погода!",
      "الطقس جميل اليوم!",
    ],
    [
      "Je vais à la mer.",
      "I’m going to the sea.",
      "Я їду на море.",
      "أذهب إلى البحر.",
    ],
    [
      "La tente a un trou.",
      "The tent has a hole.",
      "У наметі дірка.",
      "في الخيمة ثقب.",
    ],
  ];
  const DICT = {};
  for (const [fr, en, uk, ar] of T) DICT[fr] = [en, uk, ar];

  // [picture, French as printed, English, Українська, العربية]
  // p. 54 ex. 5
  const TEMPS = [
    [
      "beau",
      "Il fait beau !",
      "The weather is nice!",
      "Гарна погода!",
      "الطقس جميل!",
    ],
    [
      "mauvais",
      "Il fait mauvais !",
      "The weather is bad!",
      "Погана погода!",
      "الطقس سيئ!",
    ],
    ["chaud", "Il fait chaud !", "It’s hot!", "Жарко!", "الجو حار!"],
    ["froid", "Il fait froid !", "It’s cold!", "Холодно!", "الجو بارد!"],
  ];
  // p. 54 ex. 6, by the number of the photo
  const PHOTOS = [
    ["w1", "Il y a du soleil.", "It’s sunny.", "Світить сонце.", "الجو مشمس."],
    ["w2", "Il y a des nuages.", "It’s cloudy.", "Хмарно.", "هناك غيوم."],
    ["w3", "Il y a du vent.", "It’s windy.", "Дме вітер.", "هناك رياح."],
    ["w4", "Il y a du brouillard.", "It’s foggy.", "Туман.", "هناك ضباب."],
    ["w5", "Il neige.", "It’s snowing.", "Іде сніг.", "إنها تثلج."],
    ["w6", "Il pleut.", "It’s raining.", "Іде дощ.", "إنها تمطر."],
  ];
  // p. 55 ex. 8, the words of the map
  const METEO = [
    ["nuage", "le nuage", "the cloud", "хмара", "الغيمة"],
    ["pluie", "la pluie", "the rain", "дощ", "المطر"],
    ["neige", "la neige", "the snow", "сніг", "الثلج"],
    ["soleil2", "le soleil", "the sun", "сонце", "الشمس"],
    ["vent", "le vent", "the wind", "вітер", "الرياح"],
    ["brouillard", "le brouillard", "the fog", "туман", "الضباب"],
  ];
  // p. 56 ex. 10, in the book’s order
  const VALISE = [
    [
      "lunettes",
      "les lunettes de soleil",
      "the sunglasses",
      "сонцезахисні окуляри",
      "النظارات الشمسية",
    ],
    [
      "creme",
      "la crème solaire",
      "the sun cream",
      "сонцезахисний крем",
      "كريم الوقاية من الشمس",
    ],
    ["appareil", "l’appareil photo", "the camera", "фотоапарат", "آلة التصوير"],
    [
      "chaussures",
      "les chaussures de marche",
      "the walking shoes",
      "черевики для ходьби",
      "أحذية المشي",
    ],
    ["casquette", "la casquette", "the cap", "кепка", "القبعة"],
    [
      "maillot",
      "le maillot de bain",
      "the swimsuit",
      "купальник",
      "لباس السباحة",
    ],
    ["tongs", "les tongs", "the flip-flops", "в’єтнамки", "الشبشب"],
    ["short", "le short", "the shorts", "шорти", "الشورت"],
    [
      "anorak",
      "l’anorak",
      "the anorak",
      "куртка з капюшоном",
      "السترة الواقية من المطر",
    ],
    ["tshirt", "le t-shirt", "the T-shirt", "футболка", "القميص القصير"],
    ["pull", "le pull", "the jumper", "светр", "الكنزة"],
    [
      "gourde",
      "la gourde",
      "the water bottle",
      "пляшка для води",
      "قارورة الماء",
    ],
  ];
  // p. 56 ex. 12
  const ACTIONS = [
    ["lire", "lire", "to read", "читати", "أن أقرأ"],
    ["dormir", "dormir", "to sleep", "спати", "أن أنام"],
    ["promener", "me promener", "to go for a walk", "гуляти", "أن أتنزه"],
    ["nager", "nager", "to swim", "плавати", "أن أسبح"],
    [
      "ballon",
      "jouer au ballon",
      "to play ball",
      "грати в м’яч",
      "أن ألعب بالكرة",
    ],
    [
      "visiter",
      "visiter une ville",
      "to visit a town",
      "відвідати місто",
      "أن أزور مدينة",
    ],
  ];
  // p. 57 ex. 15, in the book’s order: [picture, word, English, Українська, العربية]
  const SON = [
    ["maillot", "maillot", "swimsuit", "купальник", "لباس السباحة"],
    ["unite-4/gateau", "gâteau", "cake", "торт", "الكعكة"],
    ["unite-3/leo", "Léo", "Léo", "Лео", "ليو"],
    ["👉", "au", "to the", "до", "إلى"],
    ["🔢", "numéro", "number", "номер", "رقم"],
    ["unite-3/jaune", "jaune", "yellow", "жовтий", "أصفر"],
    ["unite-3/ciseaux", "ciseaux", "scissors", "ножиці", "مقص"],
    ["beau", "beau", "nice", "гарний", "جميل"],
    ["unite-4/cadeaux", "cadeau", "present", "подарунок", "هدية"],
  ];
  for (const [, fr, en, uk, ar] of [
    ...TEMPS,
    ...PHOTOS,
    ...METEO,
    ...VALISE,
    ...ACTIONS,
    ...SON,
  ])
    DICT[fr] = [en, uk, ar];
  // the words for « Tu entends [o] ? » that have no [o]
  for (const [fr, en, uk, ar] of [
    ["pull", "jumper", "светр", "كنزة"],
    ["neige", "snow", "сніг", "ثلج"],
    ["pluie", "rain", "дощ", "مطر"],
    ["lire", "to read", "читати", "أن أقرأ"],
    ["nager", "to swim", "плавати", "أن أسبح"],
    ["vent", "wind", "вітер", "رياح"],
  ])
    DICT[fr] = [en, uk, ar];

  // p. 55 ex. 8: the weather on the map [town, sentence, English, Українська, العربية]
  const VILLES = [
    ["Calais", "Il pleut.", "Calais", "Кале", "كاليه"],
    ["Brest", "Il y a du vent.", "Brest", "Бресті", "بريست"],
    ["Paris", "Il y a des nuages.", "Paris", "Парижі", "باريس"],
    ["Strasbourg", "Il fait froid.", "Strasbourg", "Страсбурзі", "ستراسبورغ"],
    ["Bordeaux", "Il y a du soleil.", "Bordeaux", "Бордо", "بوردو"],
    ["Grenoble", "Il neige.", "Grenoble", "Греноблі", "غرونوبل"],
    ["Marseille", "Il fait chaud.", "Marseille", "Марселі", "مرسيليا"],
  ];
  for (const [v, , en, uk, ar] of VILLES)
    DICT[`Quel temps fait-il à ${v} ?`] = [
      `What’s the weather like in ${en}?`,
      `Яка погода в ${uk}?`,
      `كيف الطقس في ${ar}؟`,
    ];
  DICT["Il fait froid."] = ["It’s cold.", "Холодно.", "الجو بارد."];
  DICT["Il fait chaud."] = ["It’s hot.", "Жарко.", "الجو حار."];

  // p. 56 ex. 11: [place, picture, the right thing, two others] (the sea and the mountains only)
  const LIEU = {
    mer: ["à la mer", "the sea", "на море", "إلى البحر"],
    montagne: ["à la montagne", "the mountains", "у гори", "إلى الجبل"],
  };
  const VAL = [
    ["mer", "m4", "le maillot de bain", "l’anorak", "les chaussures de marche"],
    ["mer", "m4", "les tongs", "le pull", "l’anorak"],
    ["mer", "m4", "la crème solaire", "le pull", "les chaussures de marche"],
    [
      "montagne",
      "m2",
      "les chaussures de marche",
      "le maillot de bain",
      "les tongs",
    ],
    ["montagne", "m2", "l’anorak", "le maillot de bain", "les tongs"],
    ["montagne", "m2", "le pull", "le maillot de bain", "les tongs"],
  ];
  const VN = Object.fromEntries(VALISE.map(([, fr, ...t]) => [fr, t]));
  const valQ = (l) => `Pour aller ${LIEU[l][0]}, dans ma valise je mets…`;
  for (const l of Object.keys(LIEU)) {
    DICT[valQ(l)] = [
      `To go to ${LIEU[l][1]}, in my suitcase I put…`,
      `Щоб поїхати ${LIEU[l][2]}, у валізу я кладу…`,
      `للذهاب ${LIEU[l][3]}، أضع في حقيبتي…`,
    ];
  }
  const valFull = (l, x) => {
    const fr = `Pour aller ${LIEU[l][0]}, dans ma valise je mets ${x}.`;
    DICT[fr] = [
      `To go to ${LIEU[l][1]}, in my suitcase I put ${VN[x][0]}.`,
      `Щоб поїхати ${LIEU[l][2]}, у валізу я кладу: ${VN[x][1]}.`,
      `للذهاب ${LIEU[l][3]}، أضع في حقيبتي ${VN[x][2]}.`,
    ];
    return fr;
  };

  // p. 57 ex. 16: the [o] sound in the words of ex. 10 [word, has it]
  const SON16 = [
    ["le maillot de bain", true],
    ["les chaussures de marche", true],
    ["l’appareil photo", true],
    ["les lunettes de soleil", false],
    ["la casquette", false],
    ["le t-shirt", false],
    ["le pull", false],
    ["la gourde", false],
  ];
  const sonQ = (w) => `« ${w} » : tu entends le son [o] ?`;
  const sonFull = (w, y) =>
    y
      ? `Dans « ${w} », j’entends le son [o].`
      : `Dans « ${w} », je n’entends pas le son [o].`;
  for (const [w, y] of SON16) {
    DICT[sonQ(w)] = [
      `“${VN[w][0]}”: do you hear the sound [o]?`,
      `«${VN[w][1]}»: ти чуєш звук [o]?`,
      `«${VN[w][2]}»: هل تسمع الصوت [o]؟`,
    ];
    DICT[sonFull(w, y)] = y
      ? [
          `In “${VN[w][0]}”, I hear the sound [o].`,
          `У «${VN[w][1]}» я чую звук [o].`,
          `في «${VN[w][2]}» أسمع الصوت [o].`,
        ]
      : [
          `In “${VN[w][0]}”, I don’t hear the sound [o].`,
          `У «${VN[w][1]}» я не чую звука [o].`,
          `في «${VN[w][2]}» لا أسمع الصوت [o].`,
        ];
  }

  // p. 58 ex. 1: [picture, the caption, the right ending, the whole sentence]
  const MONDE = [
    [
      "m1",
      "À Disneyland Paris, je peux jouer mais…",
      "… je dois respecter le règlement !",
      "À Disneyland Paris, je peux jouer mais je dois respecter le règlement !",
    ],
    [
      "m2",
      "À la montagne, je peux me promener…",
      "… sans cueillir les fleurs sauvages !",
      "À la montagne, je peux me promener sans cueillir les fleurs sauvages !",
    ],
    [
      "m3",
      "En Grèce, à Athènes, je peux visiter le Parthénon mais…",
      "… je ne dois pas jeter mes déchets par terre !",
      "En Grèce, à Athènes, je peux visiter le Parthénon mais je ne dois pas jeter mes déchets par terre !",
    ],
    [
      "m4",
      "En Espagne, à Tenerife, je peux nager…",
      "… dans les zones de baignade autorisées !",
      "En Espagne, à Tenerife, je peux nager dans les zones de baignade autorisées !",
    ],
    [
      "m5",
      "En Égypte, je peux aller à dos de chameau mais…",
      "… je ne dois pas crier !",
      "En Égypte, je peux aller à dos de chameau mais je ne dois pas crier !",
    ],
  ];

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
  // a picture field from "name" or an emoji
  const pic = (p) => (/^[\w/-]+$/.test(p) ? { img: p } : { emoji: p });

  window.LESSON = {
    n: 6,
    key: "fr3-u6",
    imgDir: "unite-6",
    native: true,
    label: "Unité 6",
    grade: 3,
    title: "Bonnes vacances !",
    en: "Happy holidays! · the weather, the holiday suitcase, holiday activities",
    uk: "Гарних канікул! · погода, валіза на канікули, заняття на канікулах",
    ar: "عطلة سعيدة! · الطقس، حقيبة العطلة، أنشطة العطلة",
    book: "Léo et Théo Plus 1 · Livre p. 52–61",
    cover: "p2b",

    learn: [
      {
        k: "video",
        v: "cartoon-6",
        t: "Bonnes vacances !",
        en: "Video: the cartoon",
        from: "Livre p. 52 ex. 1",
        img: "p8",
      },
      { k: "story", img: "p2b" },
      { k: "words", img: "chaud" },
      {
        k: "video",
        v: "video-6",
        t: "En vacances",
        en: "Video: the holiday things",
        from: "Livre p. 56 ex. 10",
        img: "lunettes",
      },
      {
        k: "sound",
        s: "eau|au|ô|o",
        t: "Le son [o]",
        en: "The sound [o]: o, ô, au, eau",
        img: "sons",
      },
      {
        k: "video",
        v: "autour-6",
        t: "Qu’est-ce que tu peux faire…",
        en: "Video: what you can do on holiday",
        from: "Livre p. 58 ex. 1",
        img: "m5",
      },
    ],
    play: [
      { k: "listen", img: "valise" },
      { k: "match", img: "tongs" },
      { k: "ilelle", img: "unite-3/isabelle" },
      {
        k: "game",
        t: "Quel temps fait-il ?",
        en: "Hear the weather, tap the picture",
        img: "w1",
        items: [...TEMPS, ...PHOTOS].map((_, k, all) => tapOf(all, k)),
      },
      {
        k: "game",
        t: "Dans ma valise",
        en: "Hear a holiday thing, tap the picture",
        img: "gourde",
        items: VALISE.map((_, k) => tapOf(VALISE, k)),
      },
      { k: "bword", img: "w5" },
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
        en: "Ahmed, a boy: he goes to Morocco",
        uk: "Ахмед, хлопчик: він їде в Марокко",
        ar: "أحمد، ولد: يذهب إلى المغرب",
      },
      {
        fr: "Isabelle",
        img: "unite-3/isabelle",
        g: "elle",
        en: "Isabelle, a girl: she goes to the countryside",
        uk: "Ізабель, дівчинка: вона їде в село",
        ar: "إيزابيل، بنت: تذهب إلى الريف",
      },
      {
        fr: "Lin",
        img: "unite-3/lin",
        g: "elle",
        en: "Lin, a girl: she goes to the mountains",
        uk: "Лін, дівчинка: вона їде в гори",
        ar: "لين، بنت: تذهب إلى الجبل",
      },
    ],

    phrases: [
      W("les vacances", "p1"),
      W("la mer", "m4"),
      W("la montagne", "m2"),
      W("la campagne", "🌾"),
      W("le lac", "p6"),
      W("la tente", "p5"),
      W("la valise", "valise"),
      W("Quel temps fait-il ?", "w6"),
      ...TEMPS.map(([img, fr]) => W(fr, img)),
      ...PHOTOS.map(([img, fr]) => W(fr, img)),
      ...METEO.map(([img, fr]) => W(fr, img)),
      ...VALISE.map(([img, fr]) => W(fr, img)),
      ...ACTIONS.map(([img, fr]) => W(fr, img)),
    ],

    // p. 57 Boîte à sons: le son [o] s’écrit « o », « ô », « au », « eau »
    sounds: [
      {
        s: "eau|au|ô|o",
        ipa: "[o]",
        intro: "Le son [o] s’écrit « o », « ô », « au », « eau ».",
        hear: "maillot… gâteau… jaune",
        img: "sons",
        words: SON.map(([, w]) => w),
        pics: {
          ...Object.fromEntries(SON.map(([p, w]) => [w, pic(p)])),
          pull: { img: "pull" },
          neige: { img: "w5" },
          pluie: { img: "w6" },
          lire: { img: "lire" },
          nager: { img: "nager" },
          vent: { img: "w3" },
        },
        not: ["pull", "neige", "pluie", "lire", "nager", "vent"],
      },
    ],

    story: [
      {
        img: "p1",
        lines: [
          line("Léo", "Bonnes vacances !"),
          line("Ahmed", "Youpi !"),
          line("", "Hourrah !"),
        ],
      },
      { img: "p2", lines: [line("Théo", "Tu vas où en vacances ?")] },
      {
        img: "p2b",
        lines: [
          line("Ahmed", "Je vais au Maroc, à la mer."),
          line("Isabelle", "Moi, je vais à la campagne."),
          line("Lin", "Moi, je pars à la montagne. Et vous ?"),
          line("Léo", "Nous allons au camping au lac du Bourget !"),
        ],
      },
      {
        img: "p3",
        lines: [
          line("Ahmed", "Au lac du Bourget ?"),
          line("Léo", "Oui, en Savoie, où le temps est magnifique !"),
        ],
      },
      {
        img: "p4",
        lines: [
          line("", "Plus tard…"),
          line("Théo", "Tout est prêt ?"),
          line("Léo", "Bien sûr !"),
        ],
      },
      {
        img: "p5",
        lines: [
          line(
            "Théo",
            "Léo, viens voir ! La tente a un trou. Il faut la réparer !",
          ),
          line(
            "Léo",
            "Mais non ! Pas de problème : au lac, le temps est magnifique !",
          ),
        ],
      },
      {
        img: "p6",
        lines: [
          line("Léo", "Ah ! Il fait beau aujourd’hui ! On va nager ?"),
          line("Théo", "Non, on va jouer au ballon !"),
        ],
      },
      {
        img: "p7",
        lines: [line("Théo", "Oh ! Il fait mauvais ! Vite, à la tente !")],
      },
      {
        img: "p8",
        lines: [
          line("Théo", "Tu as raison : au lac, le temps est magnifique !"),
        ],
      },
      {
        title: "🎵 Bonjour soleil !",
        img: "soleil",
        lines: [
          "Bonjour, bonjour soleil !",
          "Par la fenêtre, tu me réveilles…",
          "Pourquoi tu es si content ?",
          "Parce que j’apporte",
          "le beau temps !",
          "Mais je regarde",
          "un gris nuage",
          "qui n’a pas l’air d’être sage !",
          "Et que fait-il maintenant ?",
          "Il apporte le mauvais temps !",
        ].map((fr) => line("", fr)),
      },
      {
        title: "☀️ La météo",
        img: "carte",
        lines: VILLES.map(([v, s]) => line(v, s)),
      },
      {
        img: "ex9",
        lines: [
          line("", "Aujourd’hui c’est mercredi. Quel temps fait-il ?"),
          line("", "Il fait froid, il pleut et il y a des nuages."),
          line("", "Très bien !"),
        ],
      },
      {
        title: "🧳 En vacances",
        img: "valise",
        lines: [line("", "Qu’est-ce que je mets dans ma valise ?")],
      },
      {
        img: "ex13",
        lines: [
          line("", "Qu’est-ce que tu aimes faire en vacances ?"),
          line("", "En vacances j’aime jouer au ballon !"),
        ],
      },
      {
        title: "🎵 Vive, vive les vacances !",
        img: "chanson",
        lines: [
          "Vive, vive les vacances !",
          "C’est la juste récompense !",
          "Les devoirs et les leçons :",
          "c’est fini ! Et alors, jouons !",
          "C’est le moment de s’amuser,",
          "de dormir et se relaxer !",
          "Faire du sport mais sans souffrir,",
          "lire un livre pour le plaisir !",
          "Vive, vive les vacances !",
          "C’est la juste récompense !",
          "Les plus beaux jours de l’année",
          "jusqu’au jour de la rentrée !",
        ].map((fr) => line("", fr)),
      },
      ...MONDE.map(([img, cap], k) => ({
        ...(k === 0 ? { title: "🌍 Qu’est-ce que tu peux faire…" } : {}),
        img,
        lines: [line("", cap)],
      })),
      {
        title: "🃏 Memory de la météo",
        img: "brico",
        lines: [
          line("", "Il pleut. Il y a du vent. Oh, non ! C’est ton tour !"),
          line("", "Il pleut ! Il pleut ! Voilà, j’ai gagné !"),
        ],
      },
      {
        title: "⭐ Mes vacances idéales",
        img: "depliant",
        lines: [
          line("", "Observe le dépliant des vacances idéales de Ahmed."),
          line("", "Mes vacances idéales : à la mer !"),
          line("", "Dans ma valise je mets :"),
          line("", "À la mer, je peux :"),
          line(
            "Ahmed",
            "Mes vacances idéales sont à la mer. Dans ma valise je mets mon maillot de bain… Je peux nager, faire du surf…",
          ),
        ],
      },
      {
        img: "ex3",
        lines: [
          line(
            "",
            "Pour aller à la montagne, dans ma valise je mets des chaussures de marche.",
          ),
          line("", "Je mets un pull…"),
          line("", "… une casquette…"),
          line("", "… une gourde et un appareil photo !"),
        ],
      },
      {
        img: "ex4",
        lines: [
          line("", "Le lundi je peux me promener."),
          line("", "Le mercredi je peux faire un pique-nique."),
          line("", "Le jeudi je peux jouer au ballon."),
          line("", "Le mardi je peux observer les animaux."),
        ],
      },
    ],

    sentences: [
      { fr: "On va nager ?", img: "p6" },
      { fr: "Il fait beau aujourd’hui !", img: "p6" },
      { fr: "Il fait mauvais !", img: "mauvais" },
      { fr: "Il y a du vent.", img: "w3" },
      { fr: "Il y a du brouillard.", img: "w4" },
      { fr: "Je vais à la mer.", img: "m4" },
      { fr: "La tente a un trou.", img: "p5" },
      { fr: "Qu’est-ce que je mets dans ma valise ?", img: "valise" },
    ],

    build: [
      { fr: "soleil", img: "soleil2" },
      { fr: "nuage", img: "nuage" },
      { fr: "vent", img: "vent" },
      { fr: "pluie", img: "pluie" },
      { fr: "neige", img: "neige" },
      { fr: "mer", img: "m4" },
      { fr: "lac", img: "p6" },
      { fr: "tente", img: "p5" },
      { fr: "valise", img: "valise" },
      { fr: "short", img: "short" },
      { fr: "pull", img: "pull" },
      { fr: "gourde", img: "gourde" },
    ],

    exercises: [
      {
        k: "vf",
        t: "Vrai ou faux ?",
        en: "True or false?",
        img: "p2b",
        from: "Livre p. 53 ex. 2",
        keep: true,
        items: [
          vf(
            "p2b",
            "Ahmed va à la montagne.",
            "Faux. Ahmed va au Maroc, à la mer.",
          ),
          vf("p2b", "Isabelle va à la campagne."),
          vf("p2b", "Lin va à la mer.", "Faux. Lin part à la montagne."),
          vf("p2b", "Léo et Théo vont au lac du Bourget."),
        ],
      },
      {
        k: "reponds",
        t: "Réponds",
        en: "Answer",
        img: "p5",
        from: "Livre p. 53 ex. 3",
        keep: true,
        items: [
          {
            type: "mc",
            img: "p2b",
            q: "Où va Ahmed en vacances ?",
            opts: [
              "Ahmed va au Maroc, à la mer.",
              "Ahmed va à la montagne.",
              "Ahmed va à la campagne.",
            ],
          },
          {
            type: "mc",
            img: "p2b",
            q: "Où part Lin ?",
            opts: [
              "Lin part à la montagne.",
              "Lin part à la mer.",
              "Lin part au lac du Bourget.",
            ],
          },
          {
            type: "mc",
            img: "p3",
            q: "Où est le camping ?",
            opts: [
              "Le camping est au lac du Bourget, en Savoie.",
              "Le camping est au Maroc.",
              "Le camping est à la mer.",
            ],
          },
          {
            type: "mc",
            img: "p5",
            q: "Est-ce que Léo répare la tente ?",
            opts: [
              "Non, Léo ne répare pas la tente.",
              "Oui, Léo répare la tente.",
            ],
          },
        ],
      },
      {
        k: "temps",
        t: "Quel temps fait-il ?",
        en: "Listen, tap the picture",
        img: "beau",
        from: "Livre p. 54 ex. 5",
        items: TEMPS.map((_, k) => tapOf(TEMPS, k)),
      },
      {
        k: "numero",
        t: "Écoute et dis le numéro",
        en: "Listen, tap the photo",
        img: "w2",
        from: "Livre p. 54 ex. 6",
        items: PHOTOS.map((_, k) => tapOf(PHOTOS, k)),
      },
      {
        k: "meteo",
        t: "La météo",
        en: "Read the map: what is the weather like in the town?",
        img: "carte",
        from: "Livre p. 55 ex. 8",
        items: [
          ...rounds(METEO, [
            [0, 1, 2],
            [3, 4, 5],
          ]),
          ...VILLES.map(([v, s], k) => ({
            type: "mc",
            img: "carte",
            q: `Quel temps fait-il à ${v} ?`,
            opts: [s, VILLES[(k + 2) % 7][1], VILLES[(k + 4) % 7][1]],
          })),
        ],
      },
      {
        k: "vacances",
        t: "En vacances",
        en: "The holiday things: match the picture and the word",
        img: "appareil",
        from: "Livre p. 56 ex. 10",
        items: rounds(VALISE, [
          [0, 1, 2, 3],
          [4, 5, 6, 7],
          [8, 9, 10, 11],
        ]),
      },
      {
        k: "valise",
        t: "Qu’est-ce que je mets dans ma valise ?",
        en: "What goes in the suitcase for the sea, for the mountains?",
        img: "valise",
        from: "Livre p. 56 ex. 11",
        items: VAL.map(([l, img, ...o]) => ({
          type: "mc",
          img,
          q: valQ(l),
          opts: o,
          full: valFull(l, o[0]),
        })),
      },
      {
        k: "activites",
        t: "Les activités",
        en: "Holiday activities: match the picture and the word",
        img: "nager",
        from: "Livre p. 56 ex. 12",
        items: rounds(ACTIONS, [
          [0, 1, 2],
          [3, 4, 5],
        ]),
      },
      {
        k: "son",
        t: "Le son [o]",
        en: "Do you hear the sound [o]?",
        img: "sons",
        from: "Livre p. 57 ex. 16",
        items: SON16.map(([w, y]) => ({
          type: "mc",
          img: VALISE.find((x) => x[1] === w)[0],
          q: sonQ(w),
          opts: y ? ["Oui.", "Non."] : ["Non.", "Oui."],
          full: sonFull(w, y),
        })),
      },
      {
        k: "monde",
        t: "Qu’est-ce que tu peux faire…",
        en: "Finish the sentence",
        img: "m3",
        from: "Livre p. 58 ex. 1",
        items: MONDE.map(([img, q, a, full], k) => ({
          type: "mc",
          img,
          q,
          opts: [a, MONDE[(k + 1) % 5][2], MONDE[(k + 3) % 5][2]],
          full,
        })),
      },
      {
        k: "depliant",
        t: "Mes vacances idéales",
        en: "Read Ahmed’s leaflet and answer",
        img: "depliant",
        from: "Livre p. 60 ex. 1",
        keep: true,
        items: [
          {
            type: "mc",
            img: "depliant",
            q: "Où sont les vacances idéales d’Ahmed ?",
            opts: [
              "Ses vacances idéales sont à la mer.",
              "Ses vacances idéales sont à la montagne.",
              "Ses vacances idéales sont à la campagne.",
            ],
          },
          {
            type: "mc",
            img: "depliant",
            q: "Qu’est-ce qu’Ahmed met dans sa valise ?",
            opts: [
              "Il met son maillot de bain.",
              "Il met son anorak.",
              "Il met ses chaussures de marche.",
            ],
          },
          {
            type: "mc",
            img: "depliant",
            q: "Qu’est-ce qu’Ahmed peut faire à la mer ?",
            opts: [
              "Il peut nager, faire du surf.",
              "Il peut visiter le Parthénon.",
              "Il peut aller à dos de chameau.",
            ],
          },
        ],
      },
    ],

    dict: DICT,
    auto: () => null,
  };
  (window.FR_DATA = window.FR_DATA || {}).u6 = window.LESSON;
})();
