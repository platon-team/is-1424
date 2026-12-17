/* Сайттың офлайн режимі: ойын бір рет ашылған соң бар суретті құрылғыға сақтап алады да, кейін интернетсіз ашылады.
   window.OFFLINE.files тізімін tools/build.py жасайды. Компьютердегі қалтадан ашылғанда бұл файл қосылмайды. */
(() => {
  const O = window.OFFLINE; if (!O || !("serviceWorker" in navigator) || !window.caches) { window.OFFLINE = null; return; }
  const tr = s => LANG.tr(s); let done = 0, ready = false, busy = false;
  O.text = () => ready ? tr("Интернетсіз де ашылады") : busy || done ? `${tr("Интернетсіз ашу үшін сақталуда:")} ${Math.floor(done / O.files.length * 100)}%` : "";
  const say = () => { const e = document.querySelector(".qr-full .off"); if (e) e.textContent = O.text(); };
  const fill = async () => {
    if (busy || ready) return; busy = true;
    try {
      await navigator.serviceWorker.ready; const c = await caches.open(O.img), have = new Set((await c.keys()).map(r => r.url)), need = O.files.filter(f => !have.has(new URL(f, location.href).href));
      done = O.files.length - need.length; say();
      const work = async () => { for (let f; (f = need.shift());) { const r = await fetch(f, { priority: "low" }); if (!r.ok) throw new Error(`${f}: ${r.status}`); await c.put(f, r); done++; say(); } };
      await Promise.all([work(), work(), work()]); ready = true; navigator.storage?.persist?.().catch(() => {});
    } catch (e) { console.warn("офлайн:", e.message); setTimeout(fill, 20000); }   // байланыс үзілсе, қалғанын кейін жалғастырады
    busy = false; say();
  };
  addEventListener("online", fill);
  navigator.serviceWorker.register("sw.js").then(() => setTimeout(fill, 1500), e => console.warn("офлайн:", e.message));
})();
