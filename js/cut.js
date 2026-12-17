/* Ірі пландар: таңдаудан кейін кадр экранға соғылып ашылады. Телефон мен ноутбук экранындағы жазу үстінен салынады. */
(() => {
  const U = window.STORY.ui, G = window.STAGE;
  const scr = { // 1600×900 суреттің ішіндегі экрандардың орны
    phone: inner => `<div class="scr ph">${inner}</div>`,
    type: inner => `<div class="scr lt">${inner}</div>`
  };
  const bar = c => `<i class="bar ${c}"></i>`;
  const OVER = {
    transfer: () => scr.phone(`<b class="ic bad">↑</b>${bar("bad")}<em class="late bad">${U.sent}</em>`),
    pay: () => scr.phone(`<b class="ic ok">✓</b>${bar("ok")}<em class="late ok">${U.paid}</em>`),
    call: () => scr.phone(`<span class="dots3"><i></i><i></i><i></i></span>`),
    hotline: () => scr.phone(`<span class="dial">${[..."1424"].map((d, i) => `<b style="--i:${i}">${d}</b>`).join("")}</span><span class="waves"><i></i><i></i><i></i></span>`),
    type: () => scr.type(`<div class="rows in">${[72, 54, 80, 61, 70].map((w, i) => `<i style="--i:${i};width:${w}%"></i>`).join("")}</div><em class="late ok">${U.saved}</em>`),
    erase: () => scr.type(`<div class="rows out">${[72, 54, 80, 61, 70].map((w, i) => `<i style="--i:${i};width:${w}%"></i>`).join("")}</div><em class="late bad mid">${U.deleted}</em>`),
    sign: () => `<b class="stamp late">${U.act_doc}</b>`,
    refuse: () => `<div class="rays"></div>`, stop: () => `<div class="beacon"></div>`,
    fall: () => `<div class="dust">${[0, 1, 2, 3, 4, 5].map(i => `<i style="--i:${i}"></i>`).join("")}</div>`
  };
  const SOUND = { door: "door", give: "paper", take: "paper", sign: "paper", call: "item", hotline: "item", transfer: "grey", pay: "item", type: "type", erase: "grey", hand: "paper", refuse: "beat", tear: "paper", stop: "beat", fall: "door", back: "paper", shake: "grey", copy: "click", walk: "step", speak: "item", write: "paper", hold: "pop", count: "paper", quiet: "grey", talk: "pop" };
  // Кадрдың мазмұны: ойын, фильм және қорытынды тақтасы осыны қолданады
  const inner = (fx, sid, n) => G.art(fx, sid, n) + (OVER[fx]?.() || "");
  window.CUT = {
    names: Object.keys(SOUND),
    inner,
    node(fx, k = "", sid, n) { const d = document.createElement("div"); d.className = `cut fx-${fx} ${k}`; d.innerHTML = `<div class="plate"><div class="shot">${inner(fx, sid, n)}</div></div>`; return d; },
    sound: n => { SND.fx("whoosh"); SND.fx(SOUND[n]); if (n === "sign") setTimeout(() => SND.fx("stamp"), 1150); if (n === "hotline") for (let i = 0; i < 4; i++) setTimeout(() => SND.fx("click"), 450 + i * 220); if (n === "type" || n === "erase") for (let i = 1; i < 12; i++) setTimeout(() => SND.fx("click"), i * 120); }
  };
})();
