/* Офлайн режим. Бұл файлды tools/build.py толтырады: ойын жаңарған сайын V өзгереді. */
const V = "12180237", SHELL = "is1424-" + V, IMG = "is1424-img-ab3907292a", FILES = ["./", "icon.png", "style.css?v=12180237", "assets/size.js?v=12180237", "js/story.js?v=12180237", "js/laws.js?v=12180237", "js/lang.js?v=12180237", "js/qr.js?v=12180237", "js/stage.js?v=12180237", "js/audio.js?v=12180237", "js/cut.js?v=12180237", "js/film.js?v=12180237", "js/game.js?v=12180237", "js/ru.js?v=12180237", "js/en.js?v=12180237", "js/offline.js?v=12180237"];
addEventListener("install", e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("is1424-") && n !== SHELL && n !== IMG).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {           // жаңа нұсқа бар болса соны, желі баяу не жоқ болса сақталғанын ашады
    if (new URL(r.url).pathname.replace(/index\.html$/, "") !== new URL("./", location).pathname) return;
    const saved = () => caches.match("./", { ignoreSearch: true });
    e.respondWith(Promise.race([fetch(r).then(a => a.ok ? a : saved().then(s => s || a)), new Promise(ok => setTimeout(ok, 3000)).then(saved).then(s => s || fetch(r))]).catch(() => saved().then(s => s || Response.error())));
  } else e.respondWith(caches.match(r).then(s => s || fetch(r)));
});
