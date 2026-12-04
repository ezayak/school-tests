// Computer · Grade 4 · Unit 4 · Lesson 1 « Use capture devices » (book pages 132–149, with the unit opener).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-sound.js): Windows Fax and Scan,
// File Explorer, Sound Recorder, Media Player, Audacity. Same format as chapter-3/lesson-1.js.
// Source: the e-book screen recording (unit 4/input.mp4 and its frames) and the figure pictures (pages 132–145).
// Hands on 1.1–1.5 and 3.1–3.6 (pp. 146–149) are dropdowns whose choices were closed in the recording: the choices here are likely
// ones written for the lesson (// unverified, TODO.md, UNVERIFIED.md). Hands on 2.1–2.4 show their choices but no key: the answers
// are from the lesson text (// unverified). Mini Media has no real microphone: a recording says "Hello! This is my sound clip."
(function () {
  const AU = (o) => ({
    app: "audacity",
    recording: true,
    au: { file: "Recording.m4a", ...o },
  });
  const EXT = [".mp4", ".pptx", ".jpg", ".docx", ".mp3"];
  // a Hands on 1 item: the right extension first (the engine shuffles)
  const ext = (q, icon, a) => ({
    type: "mc",
    q,
    icon,
    opts: [a, ...EXT.filter((e) => e !== a)],
  });
  window.LESSON = {
    n: 1,
    grade: 4,
    title: "Use capture devices",
    unit: "Unit 4 · Lesson 1",
    book: "Book pages 132–149",
    cover: "cover",
    question: {
      q: "Have you ever taken a photo, recorded a sound, or saved a video on a device? How do you think these files are [stored] and [shared] on your computer, phone, or tablet?",
      a: "The device saves them as [files]. You connect it to the computer, often with a [USB] cable, and copy the files.", // unverified: the book asks, it has no answer
      img: "cover",
    },
    words: [
      { w: "Multimedia", m: "sound, pictures and video" },
      {
        w: "Capture device",
        m: "a device that takes pictures, sound or video",
      },
      { w: "Scanner", m: "makes a digital copy of a photo or a paper" },
      { w: "Microphone", m: "records sound" },
      { w: "File extension", m: "the end of a file name, like .jpg" },
      { w: "Sound clip", m: "a short recording of sound" },
      { w: "Waveform", m: "a picture of a sound: wavy lines" },
      { w: "Pitch", m: "how high or low a sound is" },
      { w: "Audacity", m: "a program to edit sound clips" },
    ],

    ideas: [
      {
        t: "Working with media",
        lines: [
          "[Multimedia] is all around you: sounds, pictures and videos.",
          "In this unit you record and edit [sound], edit [pictures], make a [movie] and a [presentation].",
        ],
        img: "cover",
      },
      {
        t: "Capture devices",
        lines: [
          "Your computer can connect to devices that capture [pictures], [sound] and [video].",
          "It saves them as [multimedia] files.",
        ],
        img: "camera",
      },
      {
        t: "Digital camera",
        lines: ["Store photos from a [digital camera] on your computer."],
        img: "camera",
      },
      {
        t: "Smartphone",
        lines: ["Share photos that are stored on a [smartphone]."],
        img: "smartphone",
      },
      {
        t: "Scanner",
        lines: [
          "[Scan] photos or documents to store them on your computer.",
          "You can [edit] them later.",
        ],
        img: "scanner",
        howto: "scan",
      },
      {
        t: "USB",
        lines: [
          "You connect your capture devices to the computer with a [USB] cable.",
        ],
        img: "usb",
        howto: "store",
      },
      {
        t: "Microphone",
        lines: [
          "Record and save [sound clips] with a [microphone].",
          "Connect it to the [microphone port] of the computer (Mic or Mic In).",
        ],
        img: "microphone",
        howto: "record",
      },
      {
        t: "Scan a photo",
        lines: [
          "Put the photo [face down] on the glass of the scanner and close the lid.",
          "Open [Windows Fax and Scan] › [New Scan] › [Scan].",
        ],
        img: "scan-search",
        howto: "scan",
      },
      {
        t: "Smart Tip: video files",
        lines: [
          "Some video cameras make files in their [own format].",
          "Change them to a standard format like [MP4] or [WMV] so you can play or edit them.",
        ],
        vis: {
          kind: "icons",
          items: [
            { type: "mp4", label: "MP4" },
            { type: "wmv", label: "WMV" },
          ],
        },
      },
      {
        t: "Store photos and videos",
        lines: [
          "Connect your phone to the computer with a [USB] cable.",
          "Click [Open device to view files]. Then [Copy] or [Cut], and [Paste] the photos where you want.",
        ],
        img: "store",
        howto: "store",
      },
      {
        t: "Smart Tip: memory card",
        lines: [
          "A digital camera saves photos on a [memory card].",
          "Put the card in a [card reader] on your computer and open the files.",
        ],
        vis: { kind: "emoji", e: "📷 💾 🖥️" },
      },
      {
        t: "File sizes",
        lines: [
          "A text document is [small]: a few [KB]. A picture: [KB] or [MB].",
          "A song: a few [MB]. A video: many [MB] or even [GB] (1 GB = 1,000 MB).",
        ],
        vis: {
          kind: "sizes",
          items: [
            { type: "docx", name: "Story.docx", kb: 14 },
            { type: "jpg", name: "Park.jpg", kb: 762 },
            { type: "mp3", name: "Song.mp3", kb: 3400 },
            { type: "mp4", name: "Movie.mp4", kb: 1200000 },
          ],
        },
      },
      {
        t: "File extensions",
        lines: [
          "A file has a [name] and an [extension]: myfamily[.jpg].",
          "The extension shows the [type] of file.",
        ],
        vis: {
          kind: "lines",
          rows: [
            "Text: .txt · .docx",
            "Presentation: .pptx",
            "Image: .jpg · .png · .gif",
            "Sound: .wav · .wma · .mp3",
            "Video: .mp4 · .mov",
            "eBook: .pdf · .epub · Compressed: .zip",
          ],
        },
      },
      {
        t: "How big is my file?",
        lines: ["[Right-click] the file › [Show more options] › [Properties]."],
        vis: { kind: "emoji", e: "🖱️ 📏" },
      },
      {
        t: "Create a sound clip",
        lines: [
          "Open [Sound Recorder]. Click the red [Start recording] button and speak.",
          "Click [Stop recording]. Your recording is saved.",
        ],
        img: "recorder",
        howto: "record",
      },
      {
        t: "Share, rename, delete",
        lines: [
          "[Right-click] a recording in Sound Recorder.",
          "[Share] it with your friends and family, [Rename] it, or [Delete] it.",
        ],
        img: "stop",
        howto: "record",
      },
      {
        t: "History: the first microphone",
        lines: [
          "The first microphone was made in [1876] by Emile Berliner.",
          "It was part of the early [telephone].",
        ],
        vis: { kind: "emoji", e: "🎤 ☎️" },
      },
      {
        t: "Listen to your recording",
        lines: [
          "Right-click the recording › [Show in folder].",
          "Double-click the file. It plays in [Media Player]: Play, Pause, Next, Repeat, Volume.",
        ],
        img: "media-player",
        howto: "record",
      },
      {
        t: "Edit a sound clip: Audacity",
        lines: [
          "[Audacity] is a program to edit sound clips.",
          "The [waveform] is a picture of the sound: big waves are [loud], small waves are [soft].",
        ],
        img: "au-open",
        howto: "open",
      },
      {
        t: "Play a part",
        lines: [
          "[Drag] over the waveform to select a part.",
          "Click [Play] or press the [Spacebar].",
        ],
        img: "au-select",
        howto: "part",
      },
      {
        t: "Pitch and speed",
        lines: [
          "[Pitch] is how high or low a sound is.",
          "Change the [speed], and the pitch changes too. Change only the [pitch], and the speed stays the same.",
        ],
        img: "au-pitch",
        howto: "pitch",
      },
      {
        t: "Smart Tip: copy a sound",
        lines: [
          "Select part of a sound, [copy] it and [paste] it in another spot to repeat it.",
          "Watch the waveform change, then listen.",
        ],
        vis: { kind: "emoji", e: "〰️ 📋 〰️〰️" },
      },
      {
        t: "Export a sound clip",
        lines: [
          "File › [Export Audio] › [Export to computer].",
          "Type a name, choose [MP3], click [Export]. Now it plays on other devices.",
        ],
        img: "au-export",
        howto: "export",
      },
    ],

    howto: [
      {
        k: "scan",
        t: "Scan a photo",
        code: "4.1.1",
        ic: "🖨️",
        img: "scan",
        start: {},
        steps: [
          {
            act: "look",
            t: null,
            say: "Put a photo [face down] on the glass of the scanner. Close the lid.",
          },
          { act: "click", t: "task:search", say: "Click the [Search] box." },
          {
            act: "type",
            t: "s:q",
            text: "Windows Fax and Scan",
            say: "Type [Windows Fax and Scan].",
          },
          { act: "click", t: "s:best", say: "Open the program." },
          { act: "click", t: "fs:newscan", say: "Click [New Scan]." },
          { act: "click", t: "fs:dev", say: "Choose a [scanner]." },
          { act: "click", t: "fs:devok", say: "Click [OK]." },
          {
            act: "click",
            t: "fs:scan",
            say: "Click [Scan] to scan the photo.",
          },
        ],
      },
      {
        k: "store",
        t: "Store photos on your computer",
        code: "4.1.2",
        ic: "📲",
        img: "store",
        start: { usb: true },
        steps: [
          {
            act: "click",
            t: "ap:open",
            say: "Your phone is connected. Click [Open device to view files].",
          },
          {
            act: "click",
            t: "fx:file:Rocks.jpg",
            say: "Click the photo [Rocks].",
          },
          { act: "click", t: "fx:copy", say: "Click [Copy]." },
          {
            act: "click",
            t: "fx:nav:Pictures",
            say: "Go to the place you want: [Pictures].",
          },
          { act: "click", t: "fx:paste", say: "Click [Paste]." },
        ],
      },
      {
        k: "record",
        t: "Create a sound clip",
        code: "4.1.3",
        ic: "🎙️",
        img: "recorder",
        start: {},
        steps: [
          { act: "click", t: "task:start", say: "Click the [Start] button." },
          {
            act: "click",
            t: "start:recorder",
            say: "Find and click [Sound Recorder].",
          },
          {
            act: "click",
            t: "sr:rec",
            say: "Click the red [Start recording] button.",
          },
          {
            act: "look",
            t: "sr:stop",
            wait: 2500,
            say: "Speak into your microphone: Hello!",
          },
          { act: "click", t: "sr:stop", say: "Click [Stop recording]." },
          {
            act: "right",
            t: "sr:item:Recording.m4a",
            say: "[Right-click] the recording.",
          },
          {
            act: "click",
            t: "srm:folder",
            say: "Click [Show in folder] to find your recording.",
          },
          {
            act: "dbl",
            t: "fx:file:Recording.m4a",
            say: "Open your recording: [double-click] it.",
          },
        ],
      },
      {
        k: "open",
        t: "Open a file in Audacity",
        code: "4.1.4",
        ic: "📂",
        img: "au-open",
        start: { app: "audacity", recording: true },
        steps: [
          {
            act: "click",
            t: "au:m:File",
            say: "On the menu bar, click [File].",
          },
          { act: "click", t: "au:f:open", say: "Click [Open]." },
          {
            act: "click",
            t: "fd:file:Recording.m4a",
            say: "Select the file you want to edit: [Recording].",
          },
          { act: "click", t: "fd:ok", say: "Click [Open]." },
        ],
      },
      {
        k: "part",
        t: "Play a part of the sound clip",
        code: "4.1.5",
        ic: "▶️",
        img: "au-select",
        start: AU(),
        steps: [
          {
            act: "drag",
            t: "au:wave",
            to: "au:wave",
            say: "[Drag] over the waveform to select a part of the sound clip.",
          },
          {
            act: "click",
            t: "au:play",
            say: "Click [Play]. (Or press the Spacebar.)",
          },
        ],
      },
      {
        k: "pitch",
        t: "Change the pitch",
        code: "4.1.6",
        ic: "🎵",
        img: "au-pitch",
        start: AU({ sel: [0.3, 0.62] }),
        steps: [
          {
            act: "look",
            t: "au:wave",
            say: "A part of the waveform is selected.",
          },
          { act: "click", t: "au:m:Effect", say: "Click [Effect]." },
          { act: "click", t: "au:e:pt", say: "Point to [Pitch and Tempo]." },
          { act: "click", t: "au:e:pitch", say: "Click [Change Pitch]." },
          {
            act: "drag",
            t: "au:knob",
            to: "au:track",
            say: "Move the [slider] to the right or left.",
          },
          {
            act: "click",
            t: "au:preview",
            say: "Click [Preview] to listen to the change.",
          },
          {
            act: "click",
            t: "au:apply",
            say: "If you like it, click [Apply].",
          },
        ],
      },
      {
        k: "speed",
        t: "Change the speed",
        code: "4.1.7",
        ic: "⏩",
        img: "au-speed",
        start: AU({ sel: [0.3, 0.62] }),
        steps: [
          { act: "click", t: "au:m:Effect", say: "Click [Effect]." },
          { act: "click", t: "au:e:pt", say: "Point to [Pitch and Tempo]." },
          {
            act: "click",
            t: "au:e:speed",
            say: "Click [Change Speed and Pitch].",
          },
          {
            act: "drag",
            t: "au:knob",
            to: "au:track",
            say: "Move the [slider] to the right or left.",
          },
          { act: "click", t: "au:preview", say: "Click [Preview] to listen." },
          {
            act: "click",
            t: "au:apply",
            say: "If you like the result, click [Apply].",
          },
        ],
      },
      {
        k: "export",
        t: "Export a sound clip",
        code: "4.1.8",
        ic: "💾",
        img: "au-export",
        start: AU(),
        steps: [
          { act: "click", t: "au:m:File", say: "Open the [File] menu." },
          { act: "click", t: "au:f:export", say: "Click [Export Audio]." },
          { act: "click", t: "au:x:pc", say: "Click [Export to computer]." },
          {
            act: "type",
            t: "au:x:name",
            text: "My sound clip",
            say: "Type a name for your file: [My sound clip].",
          },
          { act: "click", t: "au:x:fmt", say: "Open the list of [formats]." },
          { act: "click", t: "au:fmt:MP3", say: "Choose [MP3]." },
          {
            act: "click",
            t: "au:x:export",
            say: "Click [Export] to save your file.",
          },
        ],
      },
    ],

    games: [
      {
        k: "device",
        t: "Which device?",
        en: "Camera, phone, scanner, microphone",
        ic: "📷",
        items: [
          {
            type: "mc",
            q: "Make a [digital copy] of your drawing.",
            opts: ["Scanner", "Microphone", "Digital camera"],
            pics: ["scanner", "microphone", "camera"],
          },
          {
            type: "mc",
            q: "Record your [voice].",
            opts: ["Microphone", "Scanner", "Smartphone"],
            pics: ["microphone", "scanner", "smartphone"],
          },
          {
            type: "mc",
            q: "Take a [photo] of the park.",
            opts: ["Digital camera", "Microphone", "Scanner"],
            pics: ["camera", "microphone", "scanner"],
          },
          {
            type: "mc",
            q: "Connect your phone to the computer with a…",
            opts: ["USB cable", "Microphone", "Scanner"],
            pics: ["usb", "microphone", "scanner"],
          },
          {
            type: "mc",
            q: "Share photos that are [stored on a phone].",
            opts: ["Smartphone", "Microphone", "Scanner"],
            pics: ["smartphone", "microphone", "scanner"],
          },
        ],
      },
      {
        k: "ext",
        t: "File types",
        en: "Match the file and its type",
        ic: "🏷️",
        items: [
          {
            type: "match",
            pairs: [
              { icon: "mp3", label: "Sound (.mp3)" },
              { icon: "jpg", label: "Image (.jpg)" },
              { icon: "mp4", label: "Video (.mp4)" },
            ],
          },
          {
            type: "match",
            pairs: [
              { icon: "docx", label: "Text (.docx)" },
              { icon: "pptx", label: "Presentation (.pptx)" },
              { icon: "zip", label: "Compressed (.zip)" },
            ],
          },
          {
            type: "mc",
            q: "In [myfamily.jpg], which part is the [extension]?",
            opts: [".jpg", "myfamily", "myfamily.jpg"],
            vis: { kind: "nameext", name: "myfamily", ext: "jpg", type: "jpg" },
          },
          {
            type: "mc",
            q: "Which one is a [sound] file?",
            opts: ["song.wav", "song.docx", "song.png"],
            icon: "mp3",
          },
        ],
      },
      {
        k: "size",
        t: "Small or big?",
        en: "KB, MB or GB",
        ic: "📏",
        items: [
          {
            type: "place",
            q: "A text document is usually…",
            img: "size-doc",
            thing: { emoji: "📄", label: "Text document" },
            spots: [
              { t: "A few KB", emoji: "🐜" },
              { t: "Many GB", emoji: "🐘" },
            ],
          },
          {
            type: "place",
            q: "A song is usually…",
            img: "size-sound",
            thing: { emoji: "🎵", label: "Song" },
            spots: [
              { t: "A few MB", emoji: "🐕" },
              { t: "Many GB", emoji: "🐘" },
            ],
          },
          {
            type: "place",
            q: "A long video with high quality can be…",
            img: "size-video",
            thing: { emoji: "🎬", label: "Long video" },
            spots: [
              { t: "Gigabytes (GB)", emoji: "🐘" },
              { t: "A few KB", emoji: "🐜" },
            ],
          },
          {
            type: "place",
            q: "A photo can be…",
            img: "size-pic",
            thing: { emoji: "🖼️", label: "Photo" },
            spots: [
              { t: "KB or MB", emoji: "🐕" },
              { t: "Many GB", emoji: "🐘" },
            ],
          },
          {
            type: "mc",
            q: "1 GB is…",
            opts: ["1,000 MB", "10 MB", "100 KB"],
            vis: { kind: "emoji", e: "🐘 = 1,000 × 🐕" },
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Capture devices and sound",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "You put the photo [face down] on the glass of the scanner.",
            a: true,
            img: "scanner",
          },
          {
            type: "tf",
            q: "The microphone connects to the [headphone] port only.",
            a: false,
            img: "microphone",
            x: "It needs the [microphone port] (Mic or Mic In).",
          },
          {
            type: "tf",
            q: "A [waveform] is a picture of a sound.",
            a: true,
            img: "au-select",
          },
          {
            type: "tf",
            q: "If you change the [speed] of a sound, the pitch changes too.",
            a: true,
            img: "au-speed",
          },
          {
            type: "tf",
            q: "If you change only the [pitch], the speed changes too.",
            a: false,
            img: "au-pitch",
            x: "Only the pitch changes. The [speed stays the same].",
          },
          {
            type: "tf",
            q: "To play a sound on other devices, export it as [MP3].",
            a: true,
            img: "au-export",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Put the steps in the right order",
        ic: "🔢",
        items: [
          { type: "order", howto: "scan" },
          { type: "order", howto: "record" },
          { type: "order", howto: "pitch" },
          { type: "order", howto: "export" },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Media",
        en: "Record, listen, edit",
        ic: "🎙️",
        items: [
          {
            type: "sim",
            q: "Record a sound clip in [Sound Recorder].",
            start: { app: "recorder" },
            steps: [
              { act: "click", t: "sr:rec", say: "Click [Start recording]." },
              { act: "look", t: "sr:stop", wait: 2000, say: "Speak: Hello!" },
              { act: "click", t: "sr:stop", say: "Click [Stop recording]." },
            ],
          },
          {
            type: "sim",
            q: "Find your recording and [listen] to it.",
            start: { app: "recorder", recording: true },
            steps: [
              {
                act: "right",
                t: "sr:item:Recording.m4a",
                say: "[Right-click] the recording.",
              },
              { act: "click", t: "srm:folder", say: "Click [Show in folder]." },
              {
                act: "dbl",
                t: "fx:file:Recording.m4a",
                say: "[Double-click] the file.",
              },
            ],
          },
          {
            type: "sim",
            q: "Make the selected part sound [higher].",
            start: AU({ sel: [0.25, 0.6] }),
            steps: [
              { act: "click", t: "au:m:Effect", say: "Click [Effect]." },
              {
                act: "click",
                t: "au:e:pt",
                say: "Point to [Pitch and Tempo].",
              },
              { act: "click", t: "au:e:pitch", say: "Click [Change Pitch]." },
              {
                act: "drag",
                t: "au:knob",
                to: "au:track",
                say: "Move the slider to the [right].",
              },
              { act: "click", t: "au:apply", say: "Click [Apply]." },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "ext",
        t: "The file extension",
        en: "Hands on! 1.1–1.5",
        ic: "🏷️",
        from: "Book p. 146 · Hands on! 1.1–1.5",
        keep: true,
        items: [
          // unverified: the dropdown choices were closed in the recording; these are likely choices
          ext(
            "Choose the file extension for this [video] file.",
            "mp4",
            ".mp4",
          ),
          ext(
            "Choose the file extension for this [PowerPoint] file.",
            "pptx",
            ".pptx",
          ),
          ext(
            "Choose the file extension for this [image] file.",
            "jpg",
            ".jpg",
          ),
          ext(
            "Choose the file extension for this [Word] file.",
            "docx",
            ".docx",
          ),
          ext(
            "Choose the file extension for this [sound] file.",
            "mp3",
            ".mp3",
          ),
        ],
      },
      {
        k: "choose",
        t: "Choose the best answer",
        en: "Hands on! 2.1–2.4",
        ic: "🔘",
        from: "Book pp. 147–148 · Hands on! 2.1–2.4",
        keep: true,
        items: [
          {
            type: "mc",
            q: "Which device should you use to [scan a photo] and save it on your computer?",
            opts: ["A scanner", "A microphone", "A smartphone"], // unverified
            pics: ["scanner", "microphone", "smartphone"],
          },
          {
            type: "mc",
            q: "If you want to [record] your own sound clip, which program should you use?",
            opts: ["Sound Recorder", "Windows Fax and Scan", "Microsoft Word"], // unverified
            oi: ["app:recorder", "app:scan", "docx"],
          },
          {
            type: "mc",
            q: "To change the [pitch and speed] of a sound clip, which menu option should you select in Audacity?",
            opts: ["Effect", "File", "View"], // unverified
            img: "au-pitch",
          },
          {
            type: "mc",
            q: "Which file extension is commonly used for [compressed] files?",
            opts: [".zip", ".jpg", ".mp3"], // unverified
            icon: "zip",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 3.1–3.6",
        ic: "✏️",
        from: "Book pp. 148–149 · Hands on! 3.1–3.6",
        keep: true,
        items: [
          // unverified: the dropdown choices were closed in the recording; these are likely choices
          {
            type: "mc",
            q: "To record a sound clip, you need to connect a ___ to your computer.",
            opts: ["microphone", "scanner", "printer"],
            img: "microphone",
          },
          {
            type: "mc",
            q: "The most common file extension for an [image] file is ___, and for a [sound] file, the extension is ___.",
            opts: [".jpg and .mp3", ".mp3 and .jpg", ".docx and .mp4"],
            vis: { kind: "icons", items: [{ type: "jpg" }, { type: "mp3" }] },
          },
          {
            type: "mc",
            q: "After recording a sound clip, you can use a program called ___ to edit the sound clip.",
            opts: ["Audacity", "Paint", "Sound Recorder"],
            oi: ["app:audacity", "jpg", "app:recorder"],
          },
          {
            type: "mc",
            q: "If you want to save your audio project in a format like MP3, click on ___ in the File menu of Audacity.",
            opts: ["Export Audio", "Open", "New"],
            img: "au-export",
          },
          {
            type: "mc",
            q: "A video file can be several ___ in size if it has high quality and is very long.",
            opts: ["gigabytes", "kilobytes", "bytes"],
            img: "size-video",
          },
          {
            type: "mc",
            q: "To record audio on a Windows computer, you can use the ___ Recorder application.",
            opts: ["Sound", "Video", "Screen"],
            icon: "app:recorder",
          },
        ],
      },
      {
        k: "think",
        t: "Think and answer",
        en: "Hands on! 4",
        ic: "💭",
        from: "Book p. 149 · Hands on! 4",
        items: [
          {
            type: "open",
            q: "Why is it important to save photos, videos and sound clips in [more than one place]? What might happen if you keep them in only one place?",
            a: "If the computer or phone [breaks] or is [lost], the files are lost too. A [copy] in another place (a USB drive, the cloud) keeps them safe.", // model answer
            img: "store",
          },
        ],
      },
      {
        k: "card",
        t: "An audio greeting card",
        en: "Hands on! 5",
        ic: "💌",
        from: "Book p. 149 · Hands on! 5",
        keep: true,
        items: [
          {
            type: "sim",
            q: "Think of a short, friendly message, like [Get well soon]. Open [Sound Recorder] and record it.",
            start: {},
            steps: [
              { act: "click", t: "task:start", say: "Click [Start]." },
              {
                act: "click",
                t: "start:recorder",
                say: "Click [Sound Recorder].",
              },
              { act: "click", t: "sr:rec", say: "Click [Start recording]." },
              {
                act: "look",
                t: "sr:stop",
                wait: 2500,
                say: "Speak clearly and with expression: Get well soon!",
              },
              { act: "click", t: "sr:stop", say: "Click [Stop recording]." },
            ],
          },
          {
            type: "sim",
            q: "Open [Audacity] and open your recording. Add a fun effect: change the [pitch].",
            start: { app: "audacity", recording: true },
            steps: [
              { act: "click", t: "au:m:File", say: "Click [File]." },
              { act: "click", t: "au:f:open", say: "Click [Open]." },
              {
                act: "click",
                t: "fd:file:Recording.m4a",
                say: "Click your [Recording].",
              },
              { act: "click", t: "fd:ok", say: "Click [Open]." },
              { act: "click", t: "au:m:Effect", say: "Click [Effect]." },
              {
                act: "click",
                t: "au:e:pt",
                say: "Point to [Pitch and Tempo].",
              },
              { act: "click", t: "au:e:pitch", say: "Click [Change Pitch]." },
              {
                act: "drag",
                t: "au:knob",
                to: "au:track",
                say: "Move the [slider].",
              },
              { act: "click", t: "au:apply", say: "Click [Apply]." },
            ],
          },
          {
            type: "sim",
            q: "[Export] your audio greeting card as a sound file and save it on your computer.",
            start: AU(),
            steps: [
              { act: "click", t: "au:m:File", say: "Click [File]." },
              { act: "click", t: "au:f:export", say: "Click [Export Audio]." },
              {
                act: "click",
                t: "au:x:pc",
                say: "Click [Export to computer].",
              },
              {
                act: "type",
                t: "au:x:name",
                text: "Greeting card",
                say: "Type the name: [Greeting card].",
              },
              { act: "click", t: "au:x:export", say: "Click [Export]." },
            ],
          },
        ],
      },
    ],
  };
})();
