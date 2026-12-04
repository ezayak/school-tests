// Computer · Grade 4 · Unit 4 · Lesson 2 « View images and videos » (book pages 150–156, and « Discover more » p. 184).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-photos.js): Photos.
// Same format as lesson-1.js. Source: the e-book screen recording (unit 4/input.mp4 and its frames) and the figures of pages 150–154.
// Figures 4.2.1 (Photos) and 4.2.2 (a video) have no numbered steps in the book: their how-to's follow the figures' notes.
// Hands on 2.1–2.4 (p. 156) are dropdowns whose choices were closed in the recording: the choices here are likely ones
// (// unverified, TODO.md, UNVERIFIED.md). Hands on 1.1–1.4 show their choices but no key (// unverified).
// Hands on 4 step 1 (find a photo of your city online) needs the Internet: Mini Media starts with a photo of London already saved.
(function () {
  const CLIFFS = { open: "Pictures/Cliffs.jpg" };
  window.LESSON = {
    n: 2,
    grade: 4,
    title: "View images and videos",
    unit: "Unit 4 · Lesson 2",
    book: "Book pages 150–156",
    cover: "photos",
    question: {
      q: "Have you ever taken a picture and thought it would turn out [even better] if you could make a [small change]?",
      a: "Yes! In [Photos] you can [erase] small spots, [crop] the photo, or [rotate] it.", // unverified: the book asks, it has no answer
      img: "photos",
    },
    words: [
      {
        w: "Microsoft Photos",
        m: "the program to view and edit pictures and videos",
      },
      { w: "Zoom in / out", m: "make the picture look bigger / smaller" },
      { w: "Video clip", m: "a short film" },
      { w: "Seek slider", m: "go forward or back in a video" },
      { w: "Erase", m: "remove small spots from a photo" },
      { w: "Rotate", m: "turn a photo" },
      { w: "Crop", m: "cut away the parts you don't want" },
    ],

    ideas: [
      {
        t: "Your images",
        lines: [
          "Pictures from the [Internet], photos from your [camera], drawings from [Paint]…",
          "View them all with the [Microsoft Photos] app.",
        ],
        img: "photos",
        howto: "view",
      },
      {
        t: "Next and Previous",
        lines: [
          "See all the images in a folder with the [Next] and [Previous] arrows.",
        ],
        img: "photos",
        howto: "view",
      },
      {
        t: "Zoom in and out",
        lines: [
          "Use the [zoom slider], press [Ctrl] + [+] or [Ctrl] + [–], or scroll the [mouse wheel].",
        ],
        img: "photos",
        howto: "view",
      },
      {
        t: "Delete, share, save",
        lines: [
          "[Delete] an image you don't want.",
          "[Share] photos with your friends or relatives. [Save as]: save the image and give it a name.",
        ],
        img: "photos",
        howto: "save",
      },
      {
        t: "Videos",
        lines: [
          "Many images together with sound make a [movie]!",
          "A [video clip] is a short film. Play it in the [Photos] app.",
        ],
        img: "video",
        howto: "video",
      },
      {
        t: "Play a video",
        lines: [
          "[Play], [Pause] and [Resume] the video.",
          "The [Seek slider] goes forward or back quickly. Change the [sound volume].",
        ],
        img: "video",
        howto: "video",
      },
      {
        t: "Videos on the Internet",
        lines: [
          "Some websites are just for videos, like [YouTube]: watch and share videos.",
        ],
        vis: { kind: "emoji", e: "🌐 ▶️" },
      },
      {
        t: "Edit a photo",
        lines: [
          "Fix your photos with an [editing program].",
          "[Erase] small things, [crop] to focus on one part, and more. Double-click a photo: it opens in [Photos].",
        ],
        img: "erase",
        howto: "erase",
      },
      {
        t: "Erase spots",
        lines: [
          "A dusty camera lens makes small [spots] on photos.",
          "[Edit] › [Erase] › click the spots. They are [removed]. Then [Save options] › [Save].",
        ],
        img: "erase",
        howto: "erase",
      },
      {
        t: "Rotate",
        lines: [
          "You can [rotate] (turn) a photo.",
          "Each click on [Rotate] turns it [clockwise] by [90 degrees].",
        ],
        img: "rotate-turn",
        howto: "rotate",
      },
      {
        t: "Crop",
        lines: [
          "[Crop] removes parts of a photo you don't want.",
          "Drag the [corners] of the grid. The [darker] parts will be removed.",
        ],
        img: "crop",
        howto: "crop",
      },
      {
        t: "Discover more: photo apps",
        lines: [
          "On a tablet or phone, download a photo app: [Adobe PS Express] (iPad, iPhone) or [PicsArt] (Android).",
          "Or use an [online photo editor] in your web browser, like piZap.",
        ],
        vis: { kind: "emoji", e: "📱 🖼️ 🌐" },
      },
    ],

    howto: [
      {
        k: "view",
        t: "View your photos",
        code: "Figure 4.2.1",
        ic: "🖼️",
        img: "photos",
        start: { open: "Pictures/Park.jpg" },
        steps: [
          {
            act: "click",
            t: "ph:next",
            say: "Click the [Next] arrow to see the next image.",
          },
          {
            act: "click",
            t: "ph:prev",
            say: "Click the [Previous] arrow to go back.",
          },
          {
            act: "click",
            t: "ph:zoomin",
            say: "[Zoom in]: the picture is bigger.",
          },
          {
            act: "click",
            t: "ph:zoomout",
            say: "[Zoom out]: the picture is smaller.",
          },
        ],
      },
      {
        k: "save",
        t: "Save the image with a name",
        code: "Figure 4.2.1",
        ic: "💾",
        img: "photos",
        start: { open: "Pictures/Park.jpg" },
        steps: [
          { act: "click", t: "ph:more", say: "Click [See more] (…)." },
          { act: "click", t: "phm:saveas", say: "Click [Save as]." },
          {
            act: "type",
            t: "fd:name",
            text: "My park",
            say: "Give it a name: [My park].",
          },
          { act: "click", t: "fd:ok", say: "Click [Save]." },
        ],
      },
      {
        k: "video",
        t: "Play a video",
        code: "Figure 4.2.2",
        ic: "▶️",
        img: "video",
        start: { open: "Videos/River Thames.mp4" },
        steps: [
          { act: "click", t: "pv:play", say: "Click [Play]." },
          { act: "look", t: "pv:seek", wait: 2000, say: "Watch the video." },
          { act: "click", t: "pv:play", say: "Click [Pause]." },
          {
            act: "drag",
            t: "pv:knob",
            to: "pv:seek",
            say: "Drag the [Seek slider] to go forward.",
          },
          {
            act: "click",
            t: "pv:vol",
            say: "Click [Volume] to change the sound.",
          },
          { act: "click", t: "pv:play", say: "Click [Play] to resume." },
        ],
      },
      {
        k: "erase",
        t: "Erase spots in a photo",
        code: "4.2.3",
        ic: "🧽",
        img: "erase",
        start: CLIFFS,
        steps: [
          {
            act: "click",
            t: "ph:edit",
            say: "Choose a photo, then click [Edit].",
          },
          { act: "click", t: "pe:erase", say: "Click [Erase]." },
          {
            act: "click",
            t: "pe:spot:0",
            say: "Select a [spot] with your mouse pointer.",
          },
          { act: "click", t: "pe:spot:0", say: "Select the next [spot]." },
          { act: "click", t: "pe:spot:0", say: "Select the last [spot]." },
          {
            act: "look",
            t: "pe:img",
            say: "The spots are [removed] from the photo.",
          },
          { act: "click", t: "pe:save", say: "Click [Save options]." },
          { act: "click", t: "pes:save", say: "From the list, click [Save]." },
        ],
      },
      {
        k: "rotate",
        t: "Rotate a photo",
        code: "4.2.5",
        ic: "🔄",
        img: "rotate",
        start: { app: "photos" },
        steps: [
          {
            act: "click",
            t: "ph:pick:Big Ben.jpg",
            say: "Select and open a picture: [Big Ben].",
          },
          {
            act: "click",
            t: "ph:rotate",
            say: "Click [Rotate]: it turns [clockwise].",
          },
          { act: "click", t: "ph:rotate", say: "Click [Rotate] again." },
        ],
      },
      {
        k: "crop",
        t: "Crop a photo",
        code: "4.2.6",
        ic: "✂️",
        img: "crop",
        start: { open: "Pictures/Bus.jpg" },
        steps: [
          {
            act: "click",
            t: "ph:edit",
            say: "Choose a photo and click [Edit].",
          },
          {
            act: "drag",
            t: "pe:c:tl",
            to: "pe:img",
            say: "[Crop] is selected. Drag a [corner] of the grid.",
          },
          {
            act: "drag",
            t: "pe:c:br",
            to: "pe:img",
            say: "Drag the other [corner]. The darker parts will be removed.",
          },
          { act: "click", t: "pe:save", say: "Click [Save options]." },
          { act: "click", t: "pes:save", say: "Click [Save]." },
          {
            act: "look",
            t: "ph:img",
            say: "The photo shows only the part you chose.",
          },
        ],
      },
    ],

    games: [
      {
        k: "btn",
        t: "Which button?",
        en: "The buttons of Photos",
        ic: "🔘",
        items: [
          {
            type: "mc",
            q: "Turn the photo [clockwise].",
            opts: ["Rotate", "Delete", "Share"],
            oi: ["btn:photos:rotate", "btn:photos:delete", "btn:photos:share"],
          },
          {
            type: "mc",
            q: "Remove an image you [don't want].",
            opts: ["Delete", "Rotate", "Edit"],
            oi: ["btn:photos:delete", "btn:photos:rotate", "btn:photos:edit"],
          },
          {
            type: "mc",
            q: "Send a photo to your [friends].",
            opts: ["Share", "Delete", "Zoom in"],
            oi: ["btn:photos:share", "btn:photos:delete", "btn:photos:zoomin"],
          },
          {
            type: "mc",
            q: "Open the tools to [fix] a photo.",
            opts: ["Edit", "Share", "Rotate"],
            oi: ["btn:photos:edit", "btn:photos:share", "btn:photos:rotate"],
          },
          {
            type: "mc",
            q: "Remove small [spots] from a photo.",
            opts: ["Erase", "Crop", "Share"],
            oi: ["btn:photos:erase", "btn:photos:crop", "btn:photos:share"],
          },
          {
            type: "mc",
            q: "Go forward in a video [quickly].",
            opts: ["Seek slider", "Volume", "Delete"],
            oi: ["btn:photos:seek", "btn:photos:vol", "btn:photos:delete"],
          },
        ],
      },
      {
        k: "tool",
        t: "Erase, crop or rotate?",
        en: "Pick the tool that fixes the photo",
        ic: "🛠️",
        items: [
          {
            type: "place",
            q: "The photo has small [spots] of dust.",
            img: "erase",
            thing: { emoji: "🟤", label: "Spots" },
            spots: [
              { t: "Erase", emoji: "🧽" },
              { t: "Crop", emoji: "✂️" },
              { t: "Rotate", emoji: "🔄" },
            ],
          },
          {
            type: "place",
            q: "The photo is [on its side].",
            img: "rotate-turn",
            thing: { emoji: "↪️", label: "On its side" },
            spots: [
              { t: "Rotate", emoji: "🔄" },
              { t: "Erase", emoji: "🧽" },
              { t: "Crop", emoji: "✂️" },
            ],
          },
          {
            type: "place",
            q: "You only want the [bus], not the building.",
            img: "crop",
            thing: { emoji: "🚌", label: "Only the bus" },
            spots: [
              { t: "Crop", emoji: "✂️" },
              { t: "Rotate", emoji: "🔄" },
              { t: "Erase", emoji: "🧽" },
            ],
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Photos and videos",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "Each click on [Rotate] turns the photo by 90 degrees.",
            a: true,
            img: "rotate-turn",
          },
          {
            type: "tf",
            q: "When you crop, the [lighter] parts are removed.",
            a: false,
            img: "crop",
            x: "The [darker] parts are removed.",
          },
          {
            type: "tf",
            q: "[Ctrl] + [+] zooms in on the image.",
            a: true,
            img: "photos",
          },
          {
            type: "tf",
            q: "You can play a video in the [Photos] app.",
            a: true,
            img: "video",
          },
          {
            type: "tf",
            q: "A dusty camera lens can make [spots] on a photo.",
            a: true,
            img: "erase",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Put the steps in the right order",
        ic: "🔢",
        items: [
          { type: "order", howto: "erase" },
          { type: "order", howto: "crop" },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Media",
        en: "View, rotate, erase, crop",
        ic: "🖼️",
        items: [
          {
            type: "sim",
            q: "Look at the [next] photo, then [zoom in].",
            start: { open: "Pictures/Park.jpg" },
            steps: [
              { act: "click", t: "ph:next", say: "Click [Next]." },
              { act: "click", t: "ph:zoomin", say: "Click [Zoom in]." },
            ],
          },
          {
            type: "sim",
            q: "Turn the photo of the [Thames] clockwise.",
            start: { open: "Pictures/Thames.jpg" },
            steps: [{ act: "click", t: "ph:rotate", say: "Click [Rotate]." }],
          },
          {
            type: "sim",
            q: "Remove the [spots] from the photo and save it.",
            start: CLIFFS,
            steps: [
              { act: "click", t: "ph:edit", say: "Click [Edit]." },
              { act: "click", t: "pe:erase", say: "Click [Erase]." },
              { act: "click", t: "pe:spot:0", say: "Click a spot." },
              { act: "click", t: "pe:spot:0", say: "Click a spot." },
              { act: "click", t: "pe:spot:0", say: "Click the last spot." },
              { act: "click", t: "pe:save", say: "Click [Save options]." },
              { act: "click", t: "pes:save", say: "Click [Save]." },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "notebook",
        t: "Write in your notebook",
        en: "Book p. 153",
        ic: "📓",
        from: "Book p. 153 · Notebook",
        items: [
          {
            type: "open",
            q: "Why might you need to [rotate] a photo before using it in a project?",
            a: "The photo can be [on its side] or [upside down]. You turn it so it is the [right way up] for your project.", // model answer
            img: "rotate-turn",
          },
        ],
      },
      {
        k: "choose",
        t: "Choose the best answer",
        en: "Hands on! 1.1–1.4",
        ic: "🔘",
        from: "Book p. 155 · Hands on! 1.1–1.4",
        keep: true,
        items: [
          {
            type: "mc",
            q: "Which button should you use to [remove] an image you don't want?",
            opts: ["Delete", "Save", "Share"], // unverified
            oi: ["btn:photos:delete", "btn:photos:save", "btn:photos:share"],
          },
          {
            type: "mc",
            q: "How can you [zoom in and out] of an image?",
            opts: [
              'Use the scroll wheel or press Ctrl + "+" or Ctrl + "-" on the keyboard.',
              'Click the "Next" button.',
              'Open the "Edit" menu and select "Increase" or "Decrease."',
            ], // unverified
            icon: "btn:photos:zoomin",
          },
          {
            type: "mc",
            q: "To remove a small [spot] in a photo, what should you do?",
            opts: [
              'Click "Erase" in the "Edit" menu.',
              'Click "Rotate" and turn the image.',
              'Click "Share" in the "File" menu.',
            ], // unverified
            img: "erase",
          },
          {
            type: "mc",
            q: "What does the [Crop] tool allow you to do with a photo?",
            opts: [
              "Remove parts of the photo you don't want.",
              "Share the photo with friends.",
              "Zoom in on the photo.",
            ], // unverified
            img: "crop",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 2.1–2.4",
        ic: "✏️",
        from: "Book p. 156 · Hands on! 2.1–2.4",
        keep: true,
        items: [
          // unverified: the dropdown choices were closed in the recording; these are likely choices
          {
            type: "mc",
            q: "When you want to remove small spots in a photo, use the ___ tool.",
            opts: ["Erase", "Crop", "Rotate"],
            icon: "btn:photos:erase",
          },
          {
            type: "mc",
            q: "The ___ tool lets you keep only the parts of a photo you want and remove the rest.",
            opts: ["Crop", "Erase", "Zoom"],
            icon: "btn:photos:crop",
          },
          {
            type: "mc",
            q: "If you want to watch a video, use the ___ button.",
            opts: ["Play", "Delete", "Share"],
            icon: "btn:photos:play",
          },
          {
            type: "mc",
            q: "To adjust how loud or quiet a video is, use the ___ control.",
            opts: ["Volume", "Seek", "Zoom"],
            icon: "btn:photos:vol",
          },
        ],
      },
      {
        k: "friend",
        t: "Think and answer",
        en: "Hands on! 3",
        ic: "💭",
        from: "Book p. 156 · Hands on! 3",
        items: [
          {
            type: "open",
            q: "You took a photo of your friend, but there are many other things around the [edges]. You want the photo to [focus] on your friend. Which tool would you use, and why?",
            a: "The [Crop] tool. I drag the corners close to my friend, and the things around the edges are [removed].", // model answer
            img: "crop",
          },
        ],
      },
      {
        k: "city",
        t: "Edit a photo of your city",
        en: "Hands on! 4",
        ic: "🏙️",
        from: "Book p. 156 · Hands on! 4",
        keep: true,
        items: [
          {
            type: "sim",
            q: "A photo of London is saved on the computer. Open it in [Photos] and [fix] the problems: erase the spots.",
            start: { app: "photos" },
            steps: [
              {
                act: "click",
                t: "ph:pick:Cliffs.jpg",
                say: "Open the photo: click it.",
              },
              { act: "click", t: "ph:edit", say: "Click [Edit]." },
              { act: "click", t: "pe:erase", say: "Click [Erase]." },
              { act: "click", t: "pe:spot:0", say: "Click a spot." },
              { act: "click", t: "pe:spot:0", say: "Click a spot." },
              { act: "click", t: "pe:spot:0", say: "Click the last spot." },
            ],
          },
          {
            type: "sim",
            q: "Choose something [interesting] in the photo and [crop] out everything else. Then [save] it.",
            start: { open: "Pictures/Bus.jpg", ph: { edit: "crop" } },
            steps: [
              {
                act: "drag",
                t: "pe:c:tl",
                to: "pe:img",
                say: "Drag a [corner] of the grid.",
              },
              {
                act: "drag",
                t: "pe:c:br",
                to: "pe:img",
                say: "Drag the other [corner].",
              },
              { act: "click", t: "pe:save", say: "Click [Save options]." },
              { act: "click", t: "pes:save", say: "Click [Save]." },
            ],
          },
        ],
      },
    ],
  };
})();
