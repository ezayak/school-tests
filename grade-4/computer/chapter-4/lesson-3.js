// Computer · Grade 4 · Unit 4 · Lesson 3 « Create a movie » (book pages 157–168).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-clip.js): Clipchamp.
// Same format as lesson-1.js. Source: the e-book screen recording (unit 4/input.mp4 and its frames) and the figures of pages 157–165.
// The book's movie uses its own London photos (Castle, Museum, Bridge …): Mini Media uses the London photos it has
// (Phone Booth, Big Ben, Thames, Bus, Park). Hands on 1.1–1.5 show their choices but no key (// unverified).
// Hands on 2.1–2.4 (pp. 167–168) are dropdowns whose choices were closed in the recording: likely choices
// (// unverified, TODO.md, UNVERIFIED.md). Hands on 4 (a 30-second video about your favourite singer) needs the singer's
// photos from the Internet: in Mini Media it is done with the London photos, and its « Describe each step » is an open answer.
(function () {
  const CLIPS = ["Phone Booth.jpg", "Big Ben.jpg", "Thames.jpg"];
  window.LESSON = {
    n: 3,
    grade: 4,
    title: "Create a movie",
    unit: "Unit 4 · Lesson 3",
    book: "Book pages 157–168",
    cover: "editor",
    question: {
      q: "Have you ever wanted to create your own [movie] combining [photos], [music], and [text]?",
      a: "Yes! With [Microsoft Clipchamp] you put photos, music and text on a [timeline], then you [export] your movie.", // unverified: the book asks, it has no answer
      img: "editor",
    },
    words: [
      {
        w: "Microsoft Clipchamp",
        m: "the program to make your own videos",
      },
      {
        w: "Import media",
        m: "bring photos, videos and music into your project",
      },
      { w: "Media library", m: "the place where your imported files are" },
      {
        w: "Timeline",
        m: "the line where photos, text and music go in order",
      },
      {
        w: "Handlebar",
        m: "the white bar you drag to show a photo longer or shorter",
      },
      { w: "Export", m: "save your movie as a video file" },
      { w: "Video quality", m: "480p, 720p, 1080p: how sharp the video is" },
      {
        w: "Artificial Intelligence (AI)",
        m: "computers that learn and think a bit like people",
      },
      { w: "Aspect ratio", m: "the shape of the video: Landscape or Portrait" },
    ],

    ideas: [
      {
        t: "Microsoft Clipchamp",
        lines: [
          "[Clipchamp] is a fun tool to make your own [videos], step by step.",
          "Put together [pictures], [text] and [music] to tell a [story].",
        ],
        img: "editor",
        howto: "add",
      },
      {
        t: "Add photos",
        lines: [
          "[Create a new video], then [Import media] → [Browse files].",
          "Your photos go to the [media library]. Drag them onto the [timeline].",
        ],
        img: "add",
        howto: "add",
      },
      {
        t: "The timing of a photo",
        lines: [
          "Each photo is shown for some [seconds].",
          "Drag the white [handlebar] to show it [longer] or [shorter].",
        ],
        img: "timing",
        howto: "timing",
      },
      {
        t: "Music",
        lines: [
          "Add [music] to go with your images, or to set the [mood].",
          "Import the audio file, then click [+] to put it on the timeline.",
        ],
        img: "music",
        howto: "music",
      },
      {
        t: "Text",
        lines: [
          "Add [titles] or [explanations] to your video.",
          "Text makes your video easier to [understand].",
        ],
        img: "text",
        howto: "text",
      },
      {
        t: "Time to read",
        lines: [
          "Make sure your text stays on screen [long enough] for people to read it.",
          "The [left] slider: the text appears. The [right] slider: the text disappears.",
        ],
        img: "text-time",
        howto: "text",
      },
      {
        t: "Save and export",
        lines: [
          "When you finish, click [Export] to save your movie as a [video file].",
          "Choose the quality: [480p] for drafts, [720p] a smaller file, [1080p] high quality.",
        ],
        img: "export",
        howto: "export",
      },
      {
        t: "Artificial Intelligence",
        lines: [
          "[AI] lets computers [learn] and [think] a bit like people.",
          "AI recognizes [pictures], understands what we [say], and even plays [games].",
        ],
        img: "ai-upload",
      },
      {
        t: "AI helps us",
        lines: [
          "AI saves [time]: it helps us find answers quickly.",
          "It makes life fun: it recommends new [games] we might like.",
        ],
        img: "ai-upload",
      },
      {
        t: "Create a video with AI",
        lines: [
          "Upload your [photos], then choose a [style], [music] and [effects].",
          "AI makes the video for you, [automatically].",
        ],
        img: "ai-upload",
        howto: "aiupload",
      },
      {
        t: "Do you like the style?",
        lines: [
          "Click the green [thumbs up] if you like the style, the red [thumbs down] if you don't.",
        ],
        img: "ai-style",
        howto: "aifinish",
      },
      {
        t: "Shape, music and font",
        lines: [
          "Choose the shape: [Landscape] or [Portrait]. Click [play] to preview your video.",
          "Click [Music] to see suggested background music, and choose a [font].",
        ],
        img: "ai-finish",
        howto: "aifinish",
      },
    ],

    howto: [
      {
        k: "add",
        t: "Add photos",
        code: "4.3.1",
        ic: "🖼️",
        img: "add",
        start: { app: "clip" },
        steps: [
          {
            act: "click",
            t: "cc:new",
            say: "From the [Home] menu, click [Create a new video].",
          },
          {
            act: "type",
            t: "cc:name",
            text: "My movie",
            say: "Type a name for the video: [My movie].",
          },
          {
            act: "click",
            t: "cc:importarrow",
            say: "Click the [arrow] next to Import media.",
          },
          {
            act: "click",
            t: "cci:browse",
            say: "From the list, click [Browse files].",
          },
          {
            act: "click",
            t: "fd:file:Phone Booth.jpg",
            say: "Select the photos you want: [Phone Booth]…",
          },
          {
            act: "click",
            t: "fd:file:Big Ben.jpg",
            say: "… and [Big Ben].",
          },
          { act: "click", t: "fd:ok", say: "Click [Open]." },
          {
            act: "look",
            t: "cc:media:Phone Booth.jpg",
            say: "Your photos are in the [media library].",
          },
          {
            act: "drag",
            t: "cc:media:Phone Booth.jpg",
            to: "cc:tl",
            say: "Drag [Phone Booth] onto the [timeline].",
          },
          {
            act: "drag",
            t: "cc:media:Big Ben.jpg",
            to: "cc:tl",
            say: "Drag [Big Ben] onto the timeline too.",
          },
        ],
      },
      {
        k: "timing",
        t: "Change the timing of a photo",
        code: "4.3.2",
        ic: "↔️",
        img: "timing",
        start: { cc: { name: "My movie", clips: CLIPS } },
        steps: [
          {
            act: "click",
            t: "cc:clip:0",
            say: "From the timeline, click the photo [Phone Booth].",
          },
          {
            act: "drag",
            t: "cc:clip:0:r",
            to: "cc:tl",
            say: "Drag the white [handlebar] to the right: the photo is shown [longer].",
          },
        ],
      },
      {
        k: "music",
        t: "Add music",
        code: "4.3.3",
        ic: "🎵",
        img: "music",
        start: { cc: { name: "My movie", clips: CLIPS } },
        steps: [
          { act: "click", t: "cc:import", say: "Click [Import media]." },
          {
            act: "click",
            t: "fd:nav:Music",
            say: "Open the [Music] folder.",
          },
          {
            act: "click",
            t: "fd:file:traffic.mp3",
            say: "Click the audio file [traffic.mp3].",
          },
          { act: "click", t: "fd:ok", say: "Click [Open]." },
          {
            act: "click",
            t: "cc:ruler",
            at: [0.06, 0.5],
            say: "Click the point on the timeline where the music [starts].",
          },
          {
            act: "click",
            t: "cc:add:traffic.mp3",
            say: "Click the plus sign [+] next to the audio file. It is added to your video.",
          },
        ],
      },
      {
        k: "text",
        t: "Add text",
        code: "4.3.4",
        ic: "🔤",
        img: "text",
        start: { cc: { name: "My movie", clips: CLIPS, audio: "traffic.mp3" } },
        steps: [
          {
            act: "click",
            t: "cc:ruler",
            at: [0.03, 0.5],
            say: "Click the point on the timeline where the text [starts].",
          },
          {
            act: "click",
            t: "cc:side:text",
            say: "On the bar on the left, click [Text].",
          },
          {
            act: "click",
            t: "cc:tadd:Groovy",
            say: "Choose a style from [Title]: click the plus sign [+] next to [Groovy].",
          },
          {
            act: "click",
            t: "cc:rtext",
            say: "From the right sidebar, click [Text].",
          },
          {
            act: "type",
            t: "cc:text",
            text: "Phone Booth",
            say: "In the Text box, type: [Phone Booth].",
          },
          {
            act: "drag",
            t: "cc:tclip:l",
            to: "cc:ttrack",
            say: "Drag the [left] slider: the moment the text [appears].",
          },
          {
            act: "drag",
            t: "cc:tclip:r",
            to: "cc:ttrack",
            say: "Drag the [right] slider: the moment the text [disappears].",
          },
        ],
      },
      {
        k: "export",
        t: "Save your movie",
        code: "4.3.5",
        ic: "💾",
        img: "export",
        start: {
          cc: {
            name: "My movie",
            clips: CLIPS,
            audio: "traffic.mp3",
            text: { text: "Phone Booth", a: 0.5, b: 4 },
          },
        },
        steps: [
          {
            act: "click",
            t: "cc:export",
            say: "On the menu bar, click [Export].",
          },
          {
            act: "click",
            t: "cce:720p",
            say: "Choose the video quality: [720p].",
          },
          {
            act: "click",
            t: "cc:savepc",
            say: "Click [Save to your computer].",
          },
          {
            act: "click",
            t: "fd:nav:Videos",
            say: "Select a location: the [Videos] folder.",
          },
          {
            act: "look",
            t: "fd:name",
            say: "The name of your movie: [My movie.mp4].",
          },
          { act: "click", t: "fd:ok", say: "Click [Save]." },
        ],
      },
      {
        k: "aiupload",
        t: "Upload media for an AI video",
        code: "4.3.6",
        ic: "✨",
        img: "ai-upload",
        start: { app: "clip" },
        steps: [
          {
            act: "click",
            t: "cc:ai",
            say: "On the Home menu, click [Create a video with AI].",
          },
          {
            act: "type",
            t: "ai:title",
            text: "Holidays in London",
            say: "Type a title for your video: [Holidays in London].",
          },
          {
            act: "click",
            t: "ai:add",
            say: "Click [Click to add media or drag & drop].",
          },
          {
            act: "click",
            t: "fd:file:Big Ben.jpg",
            say: "Select the media files: [Big Ben]…",
          },
          { act: "click", t: "fd:file:Bus.jpg", say: "… [Bus]…" },
          {
            act: "click",
            t: "fd:file:Phone Booth.jpg",
            say: "… and [Phone Booth].",
          },
          {
            act: "click",
            t: "fd:ok",
            say: "Click [Open] to upload them.",
          },
          { act: "click", t: "ai:start", say: "Click [Get started]." },
        ],
      },
      {
        k: "aifinish",
        t: "Finalize your AI movie",
        code: "4.3.7",
        ic: "🎬",
        img: "ai-style",
        start: {
          cc: {
            page: "ai",
            media: ["Big Ben.jpg", "Bus.jpg", "Phone Booth.jpg"],
            ai: { step: 2, title: "Holidays in London" },
          },
        },
        steps: [
          {
            act: "click",
            t: "ai:like",
            say: "Choose a video style: click the green [thumbs up] if you like it.",
          },
          { act: "click", t: "ai:next", say: "Click [Next]." },
          {
            act: "click",
            t: "ai:landscape",
            say: "Select the shape of the video: [Landscape].",
          },
          {
            act: "click",
            t: "ai:full",
            say: "Click [Full length] to set the video length.",
          },
          { act: "click", t: "ai:next", say: "Click [Next]." },
          {
            act: "click",
            t: "ai:music",
            say: "Click [Music] to choose a background track.",
          },
          {
            act: "click",
            t: "aim:Happy days",
            say: "Choose [Happy days].",
          },
          {
            act: "click",
            t: "ai:font",
            say: "Click [Font] to choose a font style.",
          },
          {
            act: "click",
            t: "aif:Montserrat",
            say: "Choose [Montserrat].",
          },
          {
            act: "click",
            t: "ai:export",
            say: "Click [Export] to save your video.",
          },
        ],
      },
    ],

    games: [
      {
        k: "btn",
        t: "Which button?",
        en: "The buttons of Clipchamp",
        ic: "🔘",
        items: [
          {
            type: "mc",
            q: "Start a new movie [from scratch].",
            opts: ["Create a new video", "Create a video with AI", "Export"],
            oi: ["btn:clip:new", "btn:clip:ai", "btn:clip:export"],
          },
          {
            type: "mc",
            q: "Bring your [photos] into Clipchamp.",
            opts: ["Import media", "Export", "Text"],
            oi: ["btn:clip:import", "btn:clip:export", "btn:clip:text"],
          },
          {
            type: "mc",
            q: "Add a [title] to your video.",
            opts: ["Text", "Import media", "Export"],
            oi: ["btn:clip:text", "btn:clip:import", "btn:clip:export"],
          },
          {
            type: "mc",
            q: "Save your movie as a [video file].",
            opts: ["Export", "Import media", "Create a new video"],
            oi: ["btn:clip:export", "btn:clip:import", "btn:clip:new"],
          },
          {
            type: "mc",
            q: "Put a file on the [timeline].",
            opts: ["The plus sign +", "Export", "Play"],
            oi: ["btn:clip:add", "btn:clip:export", "btn:clip:play"],
          },
          {
            type: "mc",
            q: "Show a photo [longer].",
            opts: ["The white handlebar", "Play", "Text"],
            oi: ["btn:clip:handle", "btn:clip:play", "btn:clip:text"],
          },
          {
            type: "mc",
            q: "Let [AI] make the video for you.",
            opts: ["Create a video with AI", "Create a new video", "Text"],
            oi: ["btn:clip:ai", "btn:clip:new", "btn:clip:text"],
          },
        ],
      },
      {
        k: "track",
        t: "Where on the timeline?",
        en: "Text, photos or music",
        ic: "🎞️",
        items: [
          {
            type: "place",
            q: "The title [Phone Booth] goes on the…",
            img: "text-time",
            thing: { emoji: "🏷️", label: "Title" },
            spots: [
              { t: "Text track", emoji: "🔤" },
              { t: "Photo track", emoji: "🖼️" },
              { t: "Audio track", emoji: "🎵" },
            ],
          },
          {
            type: "place",
            q: "The photo [Big Ben] goes on the…",
            img: "editor",
            thing: { emoji: "🖼️", label: "Big Ben.jpg" },
            spots: [
              { t: "Photo track", emoji: "🖼️" },
              { t: "Text track", emoji: "🔤" },
              { t: "Audio track", emoji: "🎵" },
            ],
          },
          {
            type: "place",
            q: "The music [traffic.mp3] goes on the…",
            img: "music",
            thing: { emoji: "🎵", label: "traffic.mp3" },
            spots: [
              { t: "Audio track", emoji: "🎵" },
              { t: "Photo track", emoji: "🖼️" },
              { t: "Text track", emoji: "🔤" },
            ],
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Making a movie",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "You drag photos from the media library onto the [timeline].",
            a: true,
            img: "editor",
          },
          {
            type: "tf",
            q: "[1080p] is the quality for drafts.",
            a: false,
            img: "export",
            x: "[480p] is for drafts. 1080p is [high quality].",
          },
          {
            type: "tf",
            q: "The [left] slider of a text sets when the text [disappears].",
            a: false,
            img: "text-time",
            x: "The left slider: the text [appears]. The right slider: it [disappears].",
          },
          {
            type: "tf",
            q: "[AI] can make a video for you from your own photos.",
            a: true,
            img: "ai-upload",
          },
          {
            type: "tf",
            q: "Text should stay on screen [long enough] to read it.",
            a: true,
            img: "text-time",
          },
          {
            type: "tf",
            q: "[Export] saves your movie as a video file.",
            a: true,
            img: "export",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Put the steps in the right order",
        ic: "🔢",
        items: [
          { type: "order", howto: "music" },
          { type: "order", howto: "export" },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Media",
        en: "Add a photo, timing, export",
        ic: "🎬",
        items: [
          {
            type: "sim",
            q: "Put the photo [Bus] on the timeline.",
            start: {
              cc: {
                name: "My movie",
                clips: ["Phone Booth.jpg"],
                media: ["Bus.jpg"],
              },
            },
            steps: [
              {
                act: "drag",
                t: "cc:media:Bus.jpg",
                to: "cc:tl",
                say: "Drag [Bus] onto the timeline.",
              },
            ],
          },
          {
            type: "sim",
            q: "Show the photo [Big Ben] longer.",
            start: { cc: { name: "My movie", clips: CLIPS } },
            steps: [
              {
                act: "click",
                t: "cc:clip:1",
                say: "Click the photo [Big Ben] on the timeline.",
              },
              {
                act: "drag",
                t: "cc:clip:1:r",
                to: "cc:tl",
                say: "Drag the white [handlebar] to the right.",
              },
            ],
          },
          {
            type: "sim",
            q: "Save the movie in [1080p] on your computer.",
            start: { cc: { name: "London", clips: CLIPS } },
            steps: [
              { act: "click", t: "cc:export", say: "Click [Export]." },
              { act: "click", t: "cce:1080p", say: "Choose [1080p]." },
              {
                act: "click",
                t: "cc:savepc",
                say: "Click [Save to your computer].",
              },
              { act: "click", t: "fd:ok", say: "Click [Save]." },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "choose",
        t: "Choose the best answer",
        en: "Hands on! 1.1–1.5",
        ic: "🔘",
        from: "Book pp. 166–167 · Hands on! 1.1–1.5",
        keep: true,
        items: [
          {
            type: "mc",
            q: "What is the [first step] to start a new movie project in Clipchamp?",
            opts: [
              'Click "Create a new video."',
              "Import music.",
              "Export the video.",
            ], // unverified
            icon: "btn:clip:new",
          },
          {
            type: "mc",
            q: "How do you change the [timing] of a photo in the timeline?",
            opts: [
              "Drag the white handlebars on the left or right side of the image.",
              'Right-click the photo and select "Duplicate."',
              "Double-click the photo and set the timing.",
            ], // unverified
            img: "timing",
          },
          {
            type: "mc",
            q: "How do you add [music] to a video?",
            opts: [
              'Click "Import media" and select an audio file.',
              'Click "Text" and add the text box in the timeline.',
              'Drag an image file to the timeline and click "OK."',
            ], // unverified
            img: "music",
          },
          {
            type: "mc",
            q: "Which feature lets you add [titles] or [messages] in your video?",
            opts: ['The "Text" tool', 'The "Audio" tool', 'The "Export" tool'], // unverified
            icon: "btn:clip:text",
          },
          {
            type: "mc",
            q: "To [save] your movie as a video file, which button should you use?",
            opts: ["Export", "Import media", "Create a new video"], // unverified
            icon: "btn:clip:export",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 2.1–2.4",
        ic: "✏️",
        from: "Book pp. 167–168 · Hands on! 2.1–2.4",
        keep: true,
        items: [
          // unverified: the dropdown choices were closed in the recording; these are likely choices
          {
            type: "mc",
            q: 'To add photos or videos to your project, go to ___ and select "Browse files."',
            opts: ["Import media", "Export", "Text"],
            icon: "btn:clip:import",
          },
          {
            type: "mc",
            q: 'The ___ tab allows you to add styles like "Groovy" and "Fade" to text in your video.',
            opts: ["Text", "Transitions", "Your media"],
            icon: "btn:clip:text",
          },
          {
            type: "mc",
            q: "If you want to create a video, click on ___ in the home menu to get started.",
            opts: ["Create a new video", "Export", "Import media"],
            icon: "btn:clip:new",
          },
          {
            type: "mc",
            q: "After selecting the quality for your video (like 720p or 1080p), click on ___ to save your project.",
            opts: ["Save to your computer", "Keep editing", "Import media"],
            icon: "btn:clip:savepc",
          },
        ],
      },
      {
        k: "think",
        t: "Think and answer",
        en: "Hands on! 3.1–3.2",
        ic: "💭",
        from: "Book p. 168 · Hands on! 3.1–3.2",
        keep: true,
        items: [
          {
            type: "open",
            q: "You are making a video with [AI] in Clipchamp. How would you choose the [style], the [length] and the [music]?",
            a: "I think about my [topic] and who will watch it. A happy trip: a [bright] style and [happy] music. Many photos: [Full length]. The thumbs show AI what I [like].", // model answer
            img: "ai-style",
          },
          {
            type: "open",
            q: "What can you do to make sure your video shows your [message] clearly?",
            a: "Add a [title] and short [text]. Keep the text on screen [long enough] to read. Put the photos in [order]. Choose music that [fits].", // model answer
            img: "text-time",
          },
        ],
      },
      {
        k: "singer",
        t: "Make a 30-second video",
        en: "Hands on! 4",
        ic: "🎤",
        from: "Book p. 168 · Hands on! 4",
        keep: true,
        items: [
          {
            type: "sim",
            q: "Open Clipchamp, create a new video and add [three photos]. Show the first photo [longer].",
            start: {},
            steps: [
              {
                act: "click",
                t: "task:clip",
                say: "Open [Clipchamp]: click it on the taskbar.",
              },
              {
                act: "click",
                t: "cc:new",
                say: "Click [Create a new video].",
              },
              { act: "click", t: "cc:import", say: "Click [Import media]." },
              {
                act: "click",
                t: "fd:file:Big Ben.jpg",
                say: "Select [Big Ben]…",
              },
              { act: "click", t: "fd:file:Bus.jpg", say: "… [Bus]…" },
              { act: "click", t: "fd:file:Park.jpg", say: "… and [Park]." },
              { act: "click", t: "fd:ok", say: "Click [Open]." },
              {
                act: "click",
                t: "cc:add:Big Ben.jpg",
                say: "Click [+] on [Big Ben].",
              },
              { act: "click", t: "cc:add:Bus.jpg", say: "Click [+] on [Bus]." },
              {
                act: "click",
                t: "cc:add:Park.jpg",
                say: "Click [+] on [Park].",
              },
              {
                act: "drag",
                t: "cc:clip:0:r",
                to: "cc:tl",
                say: "Drag the white [handlebar] of the first photo: it is shown [longer].",
              },
            ],
          },
          {
            type: "sim",
            q: "Add [music] and a [title], then export the video in [720p].",
            start: {
              cc: { clips: ["Big Ben.jpg", "Bus.jpg", "Park.jpg"] },
            },
            steps: [
              { act: "click", t: "cc:import", say: "Click [Import media]." },
              {
                act: "click",
                t: "fd:nav:Music",
                say: "Open the [Music] folder.",
              },
              {
                act: "click",
                t: "fd:file:traffic.mp3",
                say: "Click [traffic.mp3].",
              },
              { act: "click", t: "fd:ok", say: "Click [Open]." },
              {
                act: "click",
                t: "cc:add:traffic.mp3",
                say: "Click [+] on the music.",
              },
              { act: "click", t: "cc:side:text", say: "Click [Text]." },
              {
                act: "click",
                t: "cc:tadd:Groovy",
                say: "Click [+] next to [Groovy].",
              },
              {
                act: "click",
                t: "cc:rtext",
                say: "On the right, click [Text].",
              },
              {
                act: "type",
                t: "cc:text",
                text: "My video",
                say: "Type the title: [My video].",
              },
              { act: "click", t: "cc:export", say: "Click [Export]." },
              { act: "click", t: "cce:720p", say: "Choose [720p]." },
              {
                act: "click",
                t: "cc:savepc",
                say: "Click [Save to your computer].",
              },
              { act: "click", t: "fd:ok", say: "Click [Save]." },
            ],
          },
          {
            type: "open",
            q: "Describe each [step] you took to complete this task.",
            a: "I opened [Clipchamp] and clicked [Create a new video]. I imported three [photos] and put them on the [timeline]. I dragged the [handlebars] to fit the music. I added [music] and a [title]. I clicked [Export], chose [720p] and saved the video.", // model answer
            img: "export",
          },
        ],
      },
    ],
  };
})();
