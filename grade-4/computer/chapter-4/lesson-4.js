// Computer · Grade 4 · Unit 4 · Lesson 4 « Transitions and animations » (book pages 169–181), the unit project (pp. 182–183)
// and the unit's wrap up « Check out your new skills » and Key Terms (p. 185).
// All the content of the lesson. The how-to's are done in Mini Media (shared/mediasim.js + mediasim-ppt.js): PowerPoint.
// Same format as lesson-1.js. Source: the e-book screen recording (unit 4/input.mp4 and its frames) and the figures of pages 169–178
// (page176 (1) and page178 (1) are copies of page176 and page178).
// The book's presentation « What I loved about London » shows slides 4–6 only as small pictures: their text in Mini PowerPoint
// is made up (slide 3, « The parks », is the book's). Book mistake: box 4.4.1 says « Figures 4.1.1A and 4.1.1B » (they are 4.4.1A
// and 4.4.1B). Box 4.4.4 says Duration 2.00 and Delay 3.00, its figure shows 03.00 and 02.00: the how-to follows the text.
// Hands on 1.1–1.4 show their choices but no key (// unverified). Hands on 2.1–2.4 (p. 180) are dropdowns whose choices were
// closed in the recording: likely choices (// unverified, TODO.md, UNVERIFIED.md). Hands on 4 (a presentation about your
// favourite singer) needs the singer's photos and song: in Mini Media it is done on the London presentation.
// The Key Terms of p. 185 have no meanings in the book: the meanings here are ours (// unverified).
(function () {
  const FADE_ALL = [1, 2, 3, 4, 5, 6, 7].map((n) => [n, "Fade"]);
  window.LESSON = {
    n: 4,
    grade: 4,
    title: "Transitions and animations",
    unit: "Unit 4 · Lesson 4",
    book: "Book pages 169–185",
    cover: "animation",
    question: {
      q: "What makes a presentation [enjoyable]? Do you think adding [visual effects] or [sounds] could make it more interesting?",
      a: "Yes! [Transitions], [animations], [sound] and [video] make a presentation more fun to watch. But not too many!", // unverified: the book asks, it has no answer
      img: "transition",
    },
    words: [
      { w: "Microsoft PowerPoint", m: "the program to make presentations" },
      {
        w: "Transition",
        m: "a movement effect when you go from one slide to the next",
      },
      {
        w: "Animation",
        m: "a movement effect for text or a picture on a slide",
      },
      { w: "Apply To All", m: "give every slide the same transition" },
      { w: "Duration", m: "how long an effect lasts" },
      { w: "Delay", m: "how long to wait before the effect starts" },
      { w: "Advance Slide", m: "when the next slide comes" },
      { w: "Audio clip", m: "a sound or music on a slide" },
      { w: "Video clip", m: "a short film on a slide" },
    ],

    ideas: [
      {
        t: "Put it all together",
        lines: [
          "You made [sound clips], edited [photos] and made [videos].",
          "Now put it all together in a [presentation] with [Microsoft PowerPoint].",
        ],
        img: "transition",
      },
      {
        t: "Transitions",
        lines: [
          "[Transition effects] add movement when you go from one slide to the [next].",
          "For example, the slide can [fade] in or out.",
        ],
        img: "transition",
        howto: "tr",
      },
      {
        t: "Apply To All",
        lines: [
          "Chose a transition? Click [Apply To All] in the [Timing] group.",
          "Every slide in your presentation gets the [same] transition.",
        ],
        img: "apply-all",
        howto: "tr",
      },
      {
        t: "Animations",
        lines: [
          "[Animation effects] move [text] or [images] on a slide.",
          "They can fade in or out, fly in from the side, get bigger or smaller, change color, or spin.",
        ],
        img: "anim-select",
        howto: "an",
      },
      {
        t: "The small numbers",
        lines: [
          "The small [numbers] next to the text show the [order] of the animation effects.",
          "Point to an effect without clicking and wait one second: you see a [preview].",
        ],
        img: "animation",
        howto: "an",
      },
      {
        t: "How long is a transition?",
        lines: [
          "Change the [Duration]: type the time, or use the [up] and [down] arrows.",
          "Every transition has its own time: [Wipe] lasts 1 second, [Split] 1.5 seconds.",
        ],
        img: "tr-duration",
        howto: "trdur",
      },
      {
        t: "Duration and Delay",
        lines: [
          "[Duration] 2 seconds: the animation lasts 2 seconds.",
          "[Delay] 3 seconds: it starts 3 seconds after the slide appears.",
        ],
        img: "an-duration",
        howto: "andur",
      },
      {
        t: "Change the order",
        lines: [
          "Click a thing with an animation, then [Move Earlier] or [Move Later].",
          "Its number changes.",
        ],
        img: "an-duration",
        howto: "andur",
      },
      {
        t: "Slides that move by themselves",
        lines: [
          "[Advance Slide] → [After]: how many seconds each slide shows.",
          "Clear [On Mouse Click] for a fully automatic show. Press [F5] to start.",
        ],
        img: "advance",
        howto: "advance",
      },
      {
        t: "Sound and video",
        lines: [
          "A presentation can have [text], [images], [sound] and [video].",
          "They make your slideshow more [fun] and [interesting].",
        ],
        img: "audio",
        howto: "audio",
      },
      {
        t: "Record your voice",
        lines: [
          "Add a sound file from your computer, or [record] your voice:",
          "click the small arrow of [Audio], then [Record Audio].",
        ],
        img: "audio",
        howto: "audio",
      },
      {
        t: "The audio icon",
        lines: [
          "The speaker works like a big [play] button: click it to listen.",
          "You can change it into a [picture] with [Change Picture].",
        ],
        img: "audio-icon",
        howto: "icon",
      },
      {
        t: "Video clips",
        lines: [
          "A video keeps people [interested]. Use a video from your computer or the Internet.",
          "Click [Play] to preview it. Drag the [circles] to change its size.",
        ],
        img: "video-play",
        howto: "video",
      },
      {
        t: "Plan first",
        lines: [
          "Before you make a presentation, [gather information] and plan your ideas.",
          "Taking [notes] helps you organize your thoughts.",
        ],
        img: "video",
      },
      {
        t: "Check out your new skills",
        lines: [
          "I can connect devices, [scan] a photo, [record] and edit a sound clip.",
          "I can edit images, make a [movie] (also with AI), and add [transitions], [animations], audio and video to a presentation.",
        ],
        img: "../lesson-1/cover",
      },
    ],

    howto: [
      {
        k: "tr",
        t: "Apply slide transitions",
        code: "4.4.1",
        ic: "➡️",
        img: "transition",
        start: { app: "ppt" },
        steps: [
          {
            act: "click",
            t: "pp:slide:2",
            say: "Click the thumbnail of the slide: slide [2].",
          },
          {
            act: "click",
            t: "pp:tab:Transitions",
            say: "Click the [Transitions] tab.",
          },
          {
            act: "click",
            t: "pp:tr:Fade",
            say: "In [Transition to This Slide], click [Fade].",
          },
          {
            act: "click",
            t: "pp:preview",
            say: "Click [Preview] to see the transition.",
          },
          {
            act: "click",
            t: "pp:applyall",
            say: "Click [Apply To All]: every slide gets the transition.",
          },
        ],
      },
      {
        k: "an",
        t: "Add an animation effect",
        code: "4.4.2",
        ic: "✨",
        img: "animation",
        start: { pp: { slide: 3 } },
        steps: [
          {
            act: "click",
            t: "pp:obj:text",
            say: "Select a text box: click it.",
          },
          {
            act: "click",
            t: "pp:tab:Animations",
            say: "Click the [Animations] tab. Look at all the effects.",
          },
          {
            act: "click",
            t: "pp:an:Zoom",
            say: "Choose the effect you want: click [Zoom].",
          },
          {
            act: "click",
            t: "pp:obj:pic",
            say: "Now click the [picture].",
          },
          { act: "click", t: "pp:an:Fly In", say: "Click [Fly In]." },
          {
            act: "click",
            t: "pp:apreview",
            say: "Click [Preview] to see all the animations.",
          },
        ],
      },
      {
        k: "trdur",
        t: "Set the duration of a transition",
        code: "4.4.3",
        ic: "⏱️",
        img: "tr-duration",
        start: { pp: { slide: 1, trans: FADE_ALL } },
        steps: [
          {
            act: "click",
            t: "pp:slide:2",
            say: "Select a slide with a transition: slide [2].",
          },
          {
            act: "click",
            t: "pp:tab:Transitions",
            say: "Click the [Transitions] tab.",
          },
          {
            act: "type",
            t: "pp:dur",
            text: "2",
            loose: true,
            say: "In [Duration], type [2]: the transition lasts 2 seconds.",
          },
          {
            act: "click",
            t: "pp:preview",
            say: "Click [Preview] to see how long it lasts.",
          },
        ],
      },
      {
        k: "andur",
        t: "Set the duration of an animation",
        code: "4.4.4",
        ic: "⏳",
        img: "an-duration",
        start: { pp: { slide: 3, anims: [[3, "text", "Zoom"]] } },
        steps: [
          {
            act: "click",
            t: "pp:obj:text",
            say: "Select the text box with the [Zoom] animation.",
          },
          {
            act: "click",
            t: "pp:tab:Animations",
            say: "Click the [Animations] tab.",
          },
          {
            act: "type",
            t: "pp:adur",
            text: "2",
            loose: true,
            say: "[Duration]: type [2]. The Zoom lasts 2 seconds.",
          },
          {
            act: "type",
            t: "pp:adelay",
            text: "3",
            loose: true,
            say: "[Delay]: type [3]. It starts 3 seconds after the slide appears.",
          },
          {
            act: "click",
            t: "pp:apreview",
            say: "Click [Preview].",
          },
        ],
      },
      {
        k: "advance",
        t: "Set the Advance Slide time",
        code: "4.4.5",
        ic: "⏩",
        img: "advance",
        start: { pp: { slide: 1, trans: FADE_ALL } },
        steps: [
          {
            act: "click",
            t: "pp:slide:3",
            say: "Select the slide you want: slide [3].",
          },
          {
            act: "click",
            t: "pp:tab:Transitions",
            say: "Click the [Transitions] tab. Look at [Advance Slide].",
          },
          {
            act: "click",
            t: "pp:after",
            say: "Check the [After] box.",
          },
          {
            act: "type",
            t: "pp:aftert",
            text: "10",
            loose: true,
            say: "Type the time: [10] seconds.",
          },
          {
            act: "click",
            t: "pp:applyall",
            say: "Click [Apply To All]: every slide shows for 10 seconds.",
          },
          {
            act: "click",
            t: "pp:onclick",
            say: "Clear the [On Mouse Click] box: fully automatic.",
          },
          {
            act: "key",
            t: "key:F5",
            key: "F5",
            say: "Press [F5] to start the presentation.",
          },
        ],
      },
      {
        k: "audio",
        t: "Insert an audio clip",
        code: "4.4.6",
        ic: "🔊",
        img: "audio",
        start: { app: "ppt" },
        steps: [
          {
            act: "click",
            t: "pp:slide:3",
            say: "Select the slide you want to add sound to: slide [3].",
          },
          {
            act: "click",
            t: "pp:tab:Insert",
            say: "Click the [Insert] tab.",
          },
          { act: "click", t: "pp:audio", say: "In [Media], click [Audio]." },
          {
            act: "click",
            t: "ppa:pc",
            say: "Click [Audio on My PC].",
          },
          {
            act: "click",
            t: "fd:file:traffic.mp3",
            say: "Find the audio clip: [traffic.mp3].",
          },
          { act: "click", t: "fd:ok", say: "Click [Insert]." },
          {
            act: "click",
            t: "pp:obj:audio",
            say: "A [speaker] is on the slide. Click it.",
          },
          {
            act: "click",
            t: "pp:aplay",
            say: "Click [Play] below the speaker to listen.",
          },
        ],
      },
      {
        k: "icon",
        t: "Change the audio icon",
        code: "4.4.7",
        ic: "🖼️",
        img: "audio-icon",
        start: { pp: { slide: 3, audio: 3 } },
        steps: [
          {
            act: "click",
            t: "pp:obj:audio",
            say: "Click the [speaker] icon.",
          },
          {
            act: "click",
            t: "pp:tab:Audio Format",
            say: "Click the [Audio Format] tab.",
          },
          {
            act: "click",
            t: "pp:changepic",
            say: "In [Adjust], click [Change Picture].",
          },
          {
            act: "click",
            t: "ppc:device",
            say: "Click [This Device].",
          },
          {
            act: "click",
            t: "fd:file:Park.jpg",
            say: "Choose the picture: [Park].",
          },
          { act: "click", t: "fd:ok", say: "Click [Insert]." },
          {
            act: "look",
            t: "pp:obj:audio",
            say: "The speaker is now the [picture]. Click it to listen.",
          },
        ],
      },
      {
        k: "video",
        t: "Insert a video file",
        code: "4.4.8",
        ic: "🎞️",
        img: "video",
        start: { movie: true, app: "ppt" },
        steps: [
          {
            act: "click",
            t: "pp:slide:7",
            say: "Select the slide for the video: slide [7].",
          },
          {
            act: "click",
            t: "pp:tab:Insert",
            say: "Click the [Insert] tab.",
          },
          { act: "click", t: "pp:video", say: "Click [Video]." },
          {
            act: "click",
            t: "ppv:device",
            say: "Click [This Device].",
          },
          {
            act: "click",
            t: "fd:nav:Videos",
            say: "In the Insert Video window, click [Videos].",
          },
          {
            act: "click",
            t: "fd:file:My movie.mp4",
            say: "Find your video: [My movie.mp4].",
          },
          {
            act: "click",
            t: "fd:ok",
            say: "Click [Insert]. The video is in a box on the slide.",
          },
          {
            act: "click",
            t: "pp:vplay",
            say: "Click [Play] to preview the video.",
          },
        ],
      },
    ],

    games: [
      {
        k: "btn",
        t: "Which button?",
        en: "The buttons of PowerPoint",
        ic: "🔘",
        items: [
          {
            type: "mc",
            q: "See how the transition [looks].",
            opts: ["Preview", "Apply To All", "Audio"],
            oi: ["btn:ppt:preview", "btn:ppt:applyall", "btn:ppt:audio"],
          },
          {
            type: "mc",
            q: "Give [every slide] the same transition.",
            opts: ["Apply To All", "Preview", "Change Picture"],
            oi: ["btn:ppt:applyall", "btn:ppt:preview", "btn:ppt:changepic"],
          },
          {
            type: "mc",
            q: "Add a [sound] to the slide.",
            opts: ["Audio", "Video", "Preview"],
            oi: ["btn:ppt:audio", "btn:ppt:video", "btn:ppt:preview"],
          },
          {
            type: "mc",
            q: "Add a [movie] to the slide.",
            opts: ["Video", "Audio", "Apply To All"],
            oi: ["btn:ppt:video", "btn:ppt:audio", "btn:ppt:applyall"],
          },
          {
            type: "mc",
            q: "Use a [photo] for the audio icon.",
            opts: ["Change Picture", "Audio", "Preview"],
            oi: ["btn:ppt:changepic", "btn:ppt:audio", "btn:ppt:preview"],
          },
          {
            type: "mc",
            q: "The slides move [by themselves] after 10 seconds.",
            opts: ["After", "Preview", "Audio"],
            oi: ["btn:ppt:after", "btn:ppt:preview", "btn:ppt:audio"],
          },
          {
            type: "mc",
            q: "The animation starts [3 seconds later].",
            opts: ["Delay", "Duration", "Apply To All"],
            oi: ["btn:ppt:delay", "btn:ppt:duration", "btn:ppt:applyall"],
          },
        ],
      },
      {
        k: "which",
        t: "Transition or animation?",
        en: "Between slides, or on a slide",
        ic: "🎭",
        items: [
          {
            type: "place",
            q: "The new slide [fades in] after the old one.",
            img: "transition",
            thing: { emoji: "🌫️", label: "Fade" },
            spots: [
              { t: "Transition", emoji: "➡️" },
              { t: "Animation", emoji: "✨" },
            ],
          },
          {
            type: "place",
            q: "The [text] zooms in on the slide.",
            img: "animation",
            thing: { emoji: "🔍", label: "Zoom" },
            spots: [
              { t: "Animation", emoji: "✨" },
              { t: "Transition", emoji: "➡️" },
            ],
          },
          {
            type: "place",
            q: "The [picture] flies in from the side.",
            img: "anim-select",
            thing: { emoji: "🕊️", label: "Fly In" },
            spots: [
              { t: "Animation", emoji: "✨" },
              { t: "Transition", emoji: "➡️" },
            ],
          },
          {
            type: "place",
            q: "The new slide [pushes] the old slide away.",
            img: "apply-all",
            thing: { emoji: "👉", label: "Push" },
            spots: [
              { t: "Transition", emoji: "➡️" },
              { t: "Animation", emoji: "✨" },
            ],
          },
        ],
      },
      {
        k: "tf",
        t: "True or false",
        en: "Transitions and animations",
        ic: "✅",
        items: [
          {
            type: "tf",
            q: "A transition happens when you go from one slide to the [next].",
            a: true,
            img: "transition",
          },
          {
            type: "tf",
            q: "Animations are only for [pictures], not for text.",
            a: false,
            img: "anim-select",
            x: "Animations are for [text] and [images].",
          },
          {
            type: "tf",
            q: "The small [numbers] show the order of the animations.",
            a: true,
            img: "animation",
          },
          {
            type: "tf",
            q: "The [Split] transition lasts 1.5 seconds.",
            a: true,
            img: "tr-duration",
          },
          {
            type: "tf",
            q: "[Delay] 3 seconds: the animation starts 3 seconds after the slide appears.",
            a: true,
            img: "an-duration",
          },
          {
            type: "tf",
            q: "Press [F1] to start the presentation.",
            a: false,
            img: "advance",
            x: "Press [F5].",
          },
        ],
      },
      {
        k: "order",
        t: "Steps in order",
        en: "Put the steps in the right order",
        ic: "🔢",
        items: [
          { type: "order", howto: "audio" },
          { type: "order", howto: "video" },
        ],
      },
      {
        k: "do",
        t: "Do it in Mini Media",
        en: "Transition, animation, slide show",
        ic: "🎬",
        items: [
          {
            type: "sim",
            q: "Give slide [4] the [Push] transition.",
            start: { app: "ppt" },
            steps: [
              { act: "click", t: "pp:slide:4", say: "Click slide [4]." },
              {
                act: "click",
                t: "pp:tab:Transitions",
                say: "Click [Transitions].",
              },
              { act: "click", t: "pp:tr:Push", say: "Click [Push]." },
            ],
          },
          {
            type: "sim",
            q: "Make the picture of [Big Ben] zoom in.",
            start: { pp: { slide: 5 } },
            steps: [
              {
                act: "click",
                t: "pp:obj:pic",
                say: "Click the picture of [Big Ben].",
              },
              {
                act: "click",
                t: "pp:tab:Animations",
                say: "Click [Animations].",
              },
              { act: "click", t: "pp:an:Zoom", say: "Click [Zoom]." },
            ],
          },
          {
            type: "sim",
            q: "Start the [slide show] and go to the next slide.",
            start: { pp: { slide: 1, trans: FADE_ALL } },
            steps: [
              {
                act: "key",
                t: "key:F5",
                key: "F5",
                say: "Press [F5].",
              },
              {
                act: "click",
                t: "pp:show",
                say: "Click the slide: the [next] slide comes.",
              },
            ],
          },
        ],
      },
    ],

    exercises: [
      {
        k: "choose",
        t: "Choose the best answer",
        en: "Hands on! 1.1–1.4",
        ic: "🔘",
        from: "Book pp. 179–180 · Hands on! 1.1–1.4",
        keep: true,
        items: [
          {
            type: "mc",
            q: 'What does the "[Apply to All]" button do in PowerPoint transitions?',
            opts: [
              "It applies the chosen transition to all slides.",
              "It applies a sound to all slides.",
              "It applies a transition between two slides.",
            ], // unverified
            icon: "btn:ppt:applyall",
          },
          {
            type: "mc",
            q: "Which option lets you change the [picture] for an audio icon in PowerPoint?",
            opts: ["Change Picture", "Picture Format", "Change Audio"], // unverified
            icon: "btn:ppt:changepic",
          },
          {
            type: "mc",
            q: "If you want your presentation to move from slide to slide [automatically], which setting should you adjust?",
            opts: ["Advance Slide timing", "On Mouse Click", "Slide Duration"], // unverified
            icon: "btn:ppt:after",
          },
          {
            type: "mc",
            q: "Which animation effect will cause text or images to appear [slowly] on the slide?",
            opts: ["Fade", "Display", "Zoom"], // unverified
            img: "anim-select",
          },
        ],
      },
      {
        k: "complete",
        t: "Complete the sentence",
        en: "Hands on! 2.1–2.4",
        ic: "✏️",
        from: "Book p. 180 · Hands on! 2.1–2.4",
        keep: true,
        items: [
          // unverified: the dropdown choices were closed in the recording; these are likely choices
          {
            type: "mc",
            q: "To add a transition to a slide, select the slide and then go to the ___ tab.",
            opts: ["Transitions", "Animations", "Insert"],
            icon: "btn:ppt:tabtr",
          },
          {
            type: "mc",
            q: "The ___ button allows you to preview the transition effect on your slide.",
            opts: ["Preview", "Apply To All", "Effect Options"],
            icon: "btn:ppt:preview",
          },
          {
            type: "mc",
            q: "You can adjust the timing for a transition by changing the ___ option, which controls how long the effect lasts.",
            opts: ["Duration", "Sound", "Effect Options"],
            icon: "btn:ppt:duration",
          },
          {
            type: "mc",
            q: "You can add a(n) ___ clip to add sound effects or background music to your presentation.",
            opts: ["audio", "video", "picture"],
            icon: "btn:ppt:audio",
          },
        ],
      },
      {
        k: "think",
        t: "Think and answer",
        en: "Hands on! 3",
        ic: "💭",
        from: "Book p. 181 · Hands on! 3",
        items: [
          {
            type: "open",
            q: "Why is it important to be [careful] with animations and transitions? Can [too many] effects make a presentation worse?",
            a: "Yes. Too many effects are [distracting] and slow. People look at the movement, not at the [message]. Use a few [simple] effects.", // model answer
            img: "transition",
          },
        ],
      },
      {
        k: "singer",
        t: "Make a short presentation",
        en: "Hands on! 4",
        ic: "🎤",
        from: "Book p. 181 · Hands on! 4",
        keep: true,
        items: [
          {
            type: "sim",
            q: "Add a [transition] to all the slides and an [animation] to the text.",
            start: { pp: { slide: 3 } },
            steps: [
              {
                act: "click",
                t: "pp:tab:Transitions",
                say: "Click [Transitions].",
              },
              { act: "click", t: "pp:tr:Fade", say: "Click [Fade]." },
              {
                act: "click",
                t: "pp:applyall",
                say: "Click [Apply To All].",
              },
              {
                act: "click",
                t: "pp:obj:text",
                say: "Click the [text] box.",
              },
              {
                act: "click",
                t: "pp:tab:Animations",
                say: "Click [Animations].",
              },
              { act: "click", t: "pp:an:Fly In", say: "Click [Fly In]." },
            ],
          },
          {
            type: "sim",
            q: "On the last slide, add a [song] and a [video clip].",
            start: { movie: true, pp: { slide: 7, tab: "Insert" } },
            steps: [
              { act: "click", t: "pp:audio", say: "Click [Audio]." },
              {
                act: "click",
                t: "ppa:pc",
                say: "Click [Audio on My PC].",
              },
              {
                act: "click",
                t: "fd:file:traffic.mp3",
                say: "Click [traffic.mp3].",
              },
              { act: "click", t: "fd:ok", say: "Click [Insert]." },
              { act: "click", t: "pp:video", say: "Click [Video]." },
              {
                act: "click",
                t: "ppv:device",
                say: "Click [This Device].",
              },
              {
                act: "click",
                t: "fd:nav:Videos",
                say: "Click [Videos].",
              },
              {
                act: "click",
                t: "fd:file:My movie.mp4",
                say: "Click [My movie.mp4].",
              },
              { act: "click", t: "fd:ok", say: "Click [Insert]." },
            ],
          },
          {
            type: "open",
            q: "Your presentation must be less than [5 minutes] long. How can you make sure?",
            a: "I count the slides and set the time of each slide with [Advance Slide] → [After]. 10 slides × 20 seconds = 200 seconds: less than 5 minutes. I watch it with [F5].", // model answer
            img: "advance",
          },
        ],
      },
      {
        k: "project",
        t: "Project: a digital storybook",
        en: "Project and Reflect 7–9",
        ic: "📖",
        from: "Book pp. 182–183 · Project, Reflect 7–9",
        keep: true,
        items: [
          {
            type: "open",
            q: "Make a digital storybook of your [favorite hobby]. What are the [five] steps?",
            a: "1. Record a [sound] clip (Sound Recorder, Audacity). 2. Take [photos] and edit them (Photos: crop, rotate). 3. Make a [video] (Clipchamp: photos, music, text). 4. Add [transitions] and [animations] (PowerPoint). 5. [Present] it to the class.", // model answer
            img: "../lesson-1/cover",
          },
          {
            type: "open",
            q: "Which part of making your storybook did you [enjoy] the most, and why?",
            a: "I enjoyed making the [video] in Clipchamp, because I chose the photos and the music myself.", // model answer
            img: "../lesson-3/editor",
          },
          {
            type: "open",
            q: "What [problems] did you have with Audacity, Photos, Clipchamp and PowerPoint? How did you [solve] them?",
            a: "It was hard to select the right part of the sound in Audacity. I [zoomed in] and tried again, and I asked my [teacher].", // model answer
            img: "../lesson-1/au-select",
          },
          {
            type: "open",
            q: "How did you choose the [photos], [sounds] and [text] for your story?",
            a: "I chose photos that show my hobby [clearly], music that fits the [mood], and short text that explains each part.", // model answer
            img: "../lesson-3/text-time",
          },
          {
            type: "open",
            q: "What would you [add] or [change] in your storybook, and why?",
            a: "I would add a [video] of me doing my hobby, because it shows it better than photos.", // model answer
            img: "video-play",
          },
        ],
      },
      {
        k: "terms",
        t: "Key Terms",
        en: "The words of Unit 4",
        ic: "🔤",
        from: "Book p. 185 · Key Terms",
        items: [
          {
            type: "mc",
            q: "What is a [transition]?",
            opts: [
              "A movement effect between two slides",
              "A short film",
              "A picture of a speaker",
            ], // unverified: our meanings
            icon: "btn:ppt:fade",
          },
          {
            type: "mc",
            q: "What is an [animation]?",
            opts: [
              "A movement effect for text or a picture on a slide",
              "A sound file",
              "A folder for photos",
            ], // unverified: our meanings
            icon: "btn:ppt:zoom",
          },
          {
            type: "mc",
            q: "What is a [capture device]?",
            opts: [
              "A device that takes photos, videos or sounds into the computer",
              "A program to make slides",
              "A button to delete files",
            ], // unverified: our meanings
            img: "../lesson-1/camera",
          },
          {
            type: "mc",
            q: "What does [crop] mean?",
            opts: [
              "Cut away the parts of a photo you don't want",
              "Turn the photo",
              "Make the sound louder",
            ], // unverified: our meanings
            img: "../lesson-2/crop",
          },
          {
            type: "mc",
            q: "What does [rotate] mean?",
            opts: ["Turn", "Cut", "Record"], // unverified: our meanings
            img: "../lesson-2/rotate-turn",
          },
          {
            type: "mc",
            q: "What does [retouch] mean?",
            opts: [
              "Fix small problems in a photo, like spots",
              "Take a new photo",
              "Send a photo to a friend",
            ], // unverified: our meanings
            img: "../lesson-2/erase",
          },
          {
            type: "mc",
            q: "What does [resume] mean?",
            opts: [
              "Start again after a pause",
              "Stop for a short time",
              "Delete the video",
            ], // unverified: our meanings
            img: "../lesson-1/media-player",
          },
          {
            type: "mc",
            q: "What is a [video clip]?",
            opts: ["A short film", "A loud sound", "A slide with text"], // unverified: our meanings
            img: "../lesson-2/video",
          },
        ],
      },
    ],
  };
})();
