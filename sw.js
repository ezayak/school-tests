// Service worker: makes Study Games work offline once installed.
// Every game listed in games.js is downloaded automatically, so adding a game
// only needs games.js to change. Shared styles/scripts live in shared/ and are listed in CORE.
// Bump VERSION if you want to force a full refresh.
const VERSION = "v456";
const CACHE = "study-games-" + VERSION;
const CORE = [
  "./",
  "./index.html",
  "./index.css",
  "./index.js",
  "./games.js",
  "./manifest.webmanifest",
  "./quiz-common.js",
  "./landscape.css",
  "./english-hub.css",
  "./english-hub.js",
  "./shared/theme.css",
  "./shared/quiz.css",
  "./shared/quest.js",
  "./shared/topic-quest.css",
  "./shared/topic-quest.js",
  "./shared/arcade.css",
  "./shared/arcade.js",
  "./shared/arcade/alex.webp",
  "./shared/arcade/ball.webp",
  "./shared/arcade/block-1.webp",
  "./shared/arcade/block-2.webp",
  "./shared/arcade/block-3.webp",
  "./shared/arcade/block-4.webp",
  "./shared/arcade/block-5.webp",
  "./shared/arcade/block-6.webp",
  "./shared/arcade/block-7.webp",
  "./shared/arcade/blocks-bg.webp",
  "./shared/arcade/brick-1.webp",
  "./shared/arcade/brick-2.webp",
  "./shared/arcade/brick-3.webp",
  "./shared/arcade/brick-4.webp",
  "./shared/arcade/brick-5.webp",
  "./shared/arcade/bricks-bg.webp",
  "./shared/arcade/bubble-1.webp",
  "./shared/arcade/bubble-2.webp",
  "./shared/arcade/bubble-3.webp",
  "./shared/arcade/bubble-4.webp",
  "./shared/arcade/bubble-5.webp",
  "./shared/arcade/bubbles-bg.webp",
  "./shared/arcade/bug-ant.webp",
  "./shared/arcade/bug-ladybird.webp",
  "./shared/arcade/bug-snail.webp",
  "./shared/arcade/cannon-base.webp",
  "./shared/arcade/cannon.webp",
  "./shared/arcade/fire.webp",
  "./shared/arcade/food-1.webp",
  "./shared/arcade/food-2.webp",
  "./shared/arcade/food-3.webp",
  "./shared/arcade/food-4.webp",
  "./shared/arcade/food-5.webp",
  "./shared/arcade/food-star.webp",
  "./shared/arcade/gift-balls.webp",
  "./shared/arcade/gift-fire.webp",
  "./shared/arcade/gift-wide.webp",
  "./shared/arcade/lucas.webp",
  "./shared/arcade/paddle.webp",
  "./shared/arcade/run-alex-jump.webp",
  "./shared/arcade/run-alex.webp",
  "./shared/arcade/run-bat.webp",
  "./shared/arcade/run-beach.webp",
  "./shared/arcade/run-beetle.webp",
  "./shared/arcade/run-bg.webp",
  "./shared/arcade/run-box.webp",
  "./shared/arcade/run-camel.webp",
  "./shared/arcade/run-cat.webp",
  "./shared/arcade/run-cave.webp",
  "./shared/arcade/run-city.webp",
  "./shared/arcade/run-crab.webp",
  "./shared/arcade/run-deer.webp",
  "./shared/arcade/run-desert.webp",
  "./shared/arcade/run-forest.webp",
  "./shared/arcade/run-goat.webp",
  "./shared/arcade/run-hedgehog.webp",
  "./shared/arcade/run-lizard.webp",
  "./shared/arcade/run-log.webp",
  "./shared/arcade/run-lucas-jump.webp",
  "./shared/arcade/run-lucas.webp",
  "./shared/arcade/run-mole.webp",
  "./shared/arcade/run-penguin.webp",
  "./shared/arcade/run-rabbit.webp",
  "./shared/arcade/run-rat.webp",
  "./shared/arcade/run-rock.webp",
  "./shared/arcade/run-rooster.webp",
  "./shared/arcade/run-snow.webp",
  "./shared/arcade/run-squirrel.webp",
  "./shared/arcade/run-turtle.webp",
  "./shared/arcade/snake-bg.webp",
  "./shared/arcade/snake-body.webp",
  "./shared/arcade/snake-eat.webp",
  "./shared/arcade/snake-head.webp",
  "./shared/arcade/snake-tail.webp",
  "./shared/sheet-quiz.js",
  "./shared/common.js",
  "./shared/lesson.css",
  "./shared/story.css",
  "./shared/story.js",
  "./shared/computer-lesson.css",
  "./shared/computer-lesson.js",
  "./shared/math.css",
  "./shared/math.js",
  "./shared/math-kit.js",
  "./shared/word-learn.css",
  "./shared/word-learn.js",
  "./shared/wordsim.css",
  "./shared/wordsim.js",
  "./shared/netsim.css",
  "./shared/netsim.js",
  "./shared/mediasim.css",
  "./shared/mediasim.js",
  "./shared/mediasim-sound.js",
  "./shared/mediasim-photos.js",
  "./shared/mediasim-clip.js",
  "./shared/mediasim-ppt.js",
  "./shared/mediasim-excel.js",
  "./shared/mediasim-scratch.css",
  "./shared/mediasim-scratch.js",
  "./shared/media/scratch/bear-a.png",
  "./shared/media/scratch/bear-b.png",
  "./shared/media/scratch/bluesky.jpg",
  "./shared/media/scratch/cat-2.png",
  "./shared/media/scratch/cat-a.png",
  "./shared/media/scratch/cat-flying.png",
  "./shared/media/scratch/dinosaur4-a.png",
  "./shared/media/scratch/dinosaur4-b.png",
  "./shared/media/scratch/dinosaur4-c.png",
  "./shared/media/scratch/dinosaur4-d.png",
  "./shared/media/scratch/diver1-a.png",
  "./shared/media/scratch/fish-a.png",
  "./shared/media/scratch/jurassic.jpg",
  "./shared/media/scratch/light.jpg",
  "./shared/media/scratch/mouse1-a.png",
  "./shared/media/scratch/octopus-a.png",
  "./shared/media/scratch/octopus-d.png",
  "./shared/media/scratch/octopus-e.png",
  "./shared/media/scratch/underwater.jpg",
  "./shared/media/bigben.jpg",
  "./shared/media/booths.jpg",
  "./shared/media/bus.jpg",
  "./shared/media/cliffs.jpg",
  "./shared/media/park.jpg",
  "./shared/media/thames.jpg",
  "./shared/arabic.css",
  "./shared/arabic-revision.css",
  "./shared/ss-arabic-revision.js",
  "./shared/spelling.css",
  "./shared/spelling.js",
  "./shared/spelling-ar.js",
  "./shared/dictation-store.js",
  "./shared/text-store.js",
  "./shared/dictation-maker.css",
  "./shared/drag-words.css",
  "./shared/reading.css",
  "./shared/reading.js",
  "./shared/text-reader.css",
  "./shared/text-reader.js",
  "./shared/hyph-en.js",
  "./shared/ukr-lesson.css",
  "./shared/ukr-lesson.js",
  "./shared/speed-reading.css",
  "./shared/speed-reading.js",
  "./shared/speech.css",
  "./shared/speech.js",
  "./shared/patterns.js",
  "./shared/math-uk.css",
  "./shared/math-uk.js",
  "./shared/times-games.css",
  "./shared/times-games.js",
  "./shared/number-games.css",
  "./shared/word-games.css",
  "./shared/word-games.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/sjas.png",
  "./icons/optima.svg",
];

// Precache straight from the server, not the browser's HTTP cache, so one version never mixes old pages with new CSS.
const fresh = (p) => new Request(p, { cache: "reload" });

async function gamePaths() {
  try {
    const res = await fetch("./games.js", { cache: "no-store" });
    const txt = await res.text();
    const paths = [...txt.matchAll(/path:\s*"([^"]+)"/g)].map(
      (m) => "./" + m[1],
    );
    // extra files a game needs offline (lesson pages, scripts, pictures): also: ["a", "b"]
    for (const m of txt.matchAll(/also:\s*\[([^\]]*)\]/g))
      for (const f of m[1].matchAll(/"([^"]+)"/g)) paths.push("./" + f[1]);
    return paths;
  } catch (e) {
    return [];
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(CORE.map(fresh));
      const games = await gamePaths();
      await Promise.all(games.map((p) => cache.add(fresh(p)).catch(() => {})));
      self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("study-games-") && k !== CACHE)
          .map((k) => caches.delete(k)),
      );
      // pick up games added since install
      const cache = await caches.open(CACHE);
      const games = await gamePaths();
      await Promise.all(
        games.map(async (p) => {
          if (!(await cache.match(p)))
            await cache.add(fresh(p)).catch(() => {});
        }),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Google Fonts: cache-first
  if (
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(
      caches.open(CACHE).then(async (c) => {
        const hit = await c.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          c.put(req, res.clone());
          return res;
        } catch (e) {
          return hit || Response.error();
        }
      }),
    );
    return;
  }
  if (url.origin !== location.origin) return;
  // School videos are online only: never saved, so the app stays small (the lesson shows a message when offline)
  if (url.pathname.includes("/video/")) return;
  // Own files: network first (so updates show up), cache as offline fallback
  event.respondWith(
    (async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok) c.put(req, res.clone());
        return res;
      } catch (e) {
        return (
          (await c.match(req, { ignoreSearch: true })) ||
          (await c.match("./index.html")) ||
          Response.error()
        );
      }
    })(),
  );
});
