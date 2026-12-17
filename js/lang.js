/* Тіл. Ойынның негізгі мәтіні қазақша (story.js, laws.js). Басқа тіл таңдалса, ru.js не en.js соның үстіне салынады. */
(() => {
  const map = { ...(window.EXTRA || {}) };   // қазақша сөз → аудармасы: кейіпкерлердің аты осыдан алынады
  const put = (o, t) => { for (const k in t) if (typeof t[k] === "string") { map[o[k]] ??= t[k]; o[k] = t[k]; } else if (o[k]) put(o[k], t[k]); };
  const U = window.STORY.ui; if (window.TEXTS) put(window.STORY, window.TEXTS);
  const num = t => n => t.includes("#") ? t.replace("#", n) : n + t;
  window.LANG = {
    now: document.documentElement.lang, all: [["kk", "Қаз", "Қазақша"], ["ru", "Рус", "Русский"], ["en", "Eng", "English"]],
    tr: s => map[s] ?? s, step: num(U.step), page: num(U.page),
    set(l) { try { localStorage.setItem("is1424-lang", l); } catch { /* сақтау рұқсатсыз */ } location.reload(); }
  };
  document.title = `${U.title} 1424`;
})();
