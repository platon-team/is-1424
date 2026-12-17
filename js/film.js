/* Хронометраж – комикс-фильм. Әр көрініс – комикстің бір беті: камера кадрдан кадрға көшеді,
   соңында бетті түгел көрсетеді. Ойынның көрсеткіштері мен батырмалары мұнда көрінбейді. */
(() => {
  const G = window.STAGE; let PW = 1600, PH = 1290; const GAP = 18, SL = 34; let timer = [], nextFn = null, gone = 0, blobs = [];
  // Телефон мен планшет: кадрлар жеңіл суретпен шығады (stage.js, paint). Қатқан анимация да қабат ұстап тұрмауы керек
  const lite = () => window.LITE ?? !document.documentElement.classList.contains("mouse");
  const settle = el => { for (const a of el.getAnimations?.({ subtree: true }) || []) try { if (a.effect.getTiming().iterations !== Infinity) { a.finish(); if (!a.effect.pseudoElement) a.commitStyles(); } a.cancel(); } catch { a.cancel(); } };
  // Беттегі кадрлардың орны: әр қатарда ені бойынша бөліктер
  const PLAN = { 1: [[1]], 2: [[1], [1]], 3: [[1], [.52, .48]], 4: [[.6, .4], [.42, .58]], 5: [[.6, .4], [.31, .31, .38]], 6: [[.4, .28, .32], [.32, .3, .38]], 7: [[.5, .5], [.32, .34, .34], [.46, .54]], 8: [[.5, .5], [.32, .34, .34], [.36, .3, .34]], 9: [[.4, .28, .32], [.32, .34, .34], [.36, .3, .34]] };
  // Шешімнің салдары: сол әрекеттің айғағы іске тігіліп жатады
  const CLUE = { transfer: "phone", pay: "phone", call: "phone", hotline: "phone", give: "envelope", take: "envelope", sign: "pen", type: "laptop", erase: "laptop", tear: "cert" };
  // Телефонда – вебтун: әр кадр экранның енімен, камера төмен қарай жүреді
  const high = q => q.why ? 800 : q.pick ? 660 : q.wide ? 520 : 640;
  const strip = list => { let y = GAP; return list.map((q, i) => { const h = high(q), w = PW - GAP * 2, d = (i % 2 ? -1 : 1) * 16, b = { x: GAP, y, w, h, p: [[0, d > 0 ? 0 : 16], [w, d > 0 ? 16 : 0], [w, h - (d > 0 ? 0 : 16)], [0, h - (d > 0 ? 16 : 0)]] }; y += h + 6; return b; }); };
  function boxes(n, flip, PH_ = PH) {
    const rows = PLAN[n], hh = (PH_ - GAP * (rows.length + 1)) / rows.length, out = [];
    rows.forEach((r, ri) => {
      const w0 = PW - GAP * (r.length + 1), s = (ri + flip) % 2 ? SL : -SL; let x = GAP;
      r.forEach((q, i) => { const w = w0 * q, l = i ? s / 2 : 0, e = i < r.length - 1 ? s / 2 : 0; const bx = x - Math.abs(l), bw = w + Math.abs(l) + Math.abs(e), y = GAP + ri * (hh + GAP);
        const L = Math.abs(l), R = bw - Math.abs(e); // көлбеу шеттер
        out.push({ x: bx, y, w: bw, h: hh, p: [[L + l, 0], [R + e, 0], [R - e, hh], [L - l, hh]] }); x += w + GAP; });
    });
    return out;
  }

  /* Фильм мен комикстің кадрлары. full – комикс: бірде-бір сөз қалдырылмайды */
  function pagesOf(o, full) {
    const { s, p: path, T, U } = o, acts = path.map((_, i) => o.act(i)), LASTP = path.length, EL = o.ends;
    const pages = path.map(([node], n) => {
      const c = s.nodes[node], id = s.id + node, L = o.lines(n), nar0 = L[0] && !L[0].who ? L.shift() : null, A = acts[n], m = o.meters(n).honesty, shut = o.shut(n), to = path[n + 1] && s.nodes[path[n + 1][0]];
      if (!full && L.length > 3) L.splice(1, L.length - 3); const mine = o.saidBy(s, A);
      return { id, m, list: [
        { view: id, wide: 1, cap: `${c.year}. ${c.place}.`, nar: nar0?.t },
        ...L.map(l => l.who ? { view: id, face: o.roleOf(l.who, s), say: l.t, who: l.who, th: l.th } : { view: id, face: "me", nar: l.t }),
        // Таңдау кадры: мүмкін болған жолдар мен таңдалғаны; содан кейін сөзі, әрекеті және оның нәтижесі
        { pick: c.acts, on: path[n][1], n, room: G.S[id].bg },
        { view: id, face: "me", say: mine.t, who: mine.who, th: mine.th },
        { fx: A.fx, node, k: A.k, nar: A.r, chips: [[A.k, U["k" + A.k]], ...(to ? [["to", `${U.led}: ${to.place}`]] : []), ...shut.map(x => ["shut", `${U.closedNow}: ${T.outcome[x]}`])] },
        ...(full ? [{ view: id, face: o.roleOf(A.rw, s), say: A.re, who: A.rw }] : [])
      ] };
    });
    const bads = acts.map((a, i) => ({ a, i })).filter(x => x.a.k !== "good").sort((x, y) => (y.i === o.dec) - (x.i === o.dec) || (y.a.k === "bad") - (x.a.k === "bad")).slice(0, Math.max(0, Math.min(2, (full ? 7 : 6) - EL.length))).sort((x, y) => x.i - y.i), eid = `${s.id}_${o.o}`;
    pages.push({ id: eid, m: o.meters(LASTP).honesty, list: [
      { why: 1, room: "board" },
      ...bads.map(({ a, i }) => ({ ...(CLUE[a.fx] ? { item: `<img src="${G.pic(CLUE[a.fx])}" alt="">`, room: "archive" } : { fx: a.fx, node: path[i][0] }), k: a.k, nar: a.so, who: U.so, cold: 1 })),
      ...EL.map((l, i) => ({ view: eid, wide: i === 0 && 1, face: l.who ? o.roleOf(l.who, s) : "me", [l.who ? "say" : "nar"]: l.t, who: l.who, th: l.th })),
      { view: eid, face: "me", cap: U.now + ".", nar: o.future }
    ] });
    return pages;
  }

  /* Бір беттің кадрларын салу */
  function fill(o, pg, pi, bs, px, py, film, flat) {
    const { s, T, U, h } = o;
    // Жалпы көріністе ешкімнің басы кадрдан шықпауы керек
    const up = v => Math.min(...Object.values(v.act).filter(a => a.el).map(a => a.y - a.h * (/_sit$/.test(a.img) ? .96 : 1.04)), 490) - 34 + v.H / 2 / v.k / 1.02;
    pg.list.forEach((q, i) => { const b = pg.list[i - 1]; q.near = b?.view && !b.wide && b.face === q.face && !b.near; }); G.warm(pg.id);
      pg.list.forEach((q, i) => {
        const b = bs[i], poly = b.p.map(a => a.map(v => v.toFixed(1) + "px").join(" ")).join(","), txt = film ? 41 : b.w < 560 ? 25 : 28;
        const pan = h("div", { class: `pan ${q.k || ""}`, css: `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;--fs:${txt}px` }), clip = h("div", { class: "clip", css: `clip-path:polygon(${poly});filter:${o.tone(pg.m)}` }); pan.append(clip);
        q.b = { x: px + b.x, y: py + b.y, w: b.w, h: b.h }; q.el = pan;
        if (q.view) {
          const v = new G.View(clip, q.view, { w: b.w, h: b.h, flat, max: 3.4, enter: i > 0 || pi >= o.p.length ? 0 : 1 }); v.ease = .028; q.v = v; if (flat) { clip.style.filter = "none"; clip.append(q.cv = h("img", { class: "flat", alt: "" })); }
          // Кең кадрда сөз кейіпкердің қасында тұрады, тар кадрда – басының үстінде не астында
          const a0 = v.act[q.face], c0 = q.near ? .42 : .56; q.side = q.say && a0?.el && b.w / b.h > 1.45 ? (a0.x < 800 ? "r" : "l") : ""; q.f = q.side ? [q.side === "r" ? .25 : .75, .42, c0] : [.5, q.say ? .7 : .4, c0];
          q.go = () => {
            for (const k in v.act) v.enter(k);
            if (q.wide) { v.look(pi % 2 ? 1130 : 470, 400, 1.38, true); v.wide(false, 1.02); v.look(800, up(v), 1.02); } else { const a = v.act[q.face]; if (a?.inset) { clip.replaceChildren(); clip.append(h("div", { class: "solo", html: `<img class="full" src="${G.bg(a.inset[1] + "_b")}" alt=""><img class="bust call" src="${STAGE.face(a.inset[0])}" alt="">` })); o.live.delete(v); } else { const [x, y, c] = q.f; v.face(q.face, x + (q.near ? -.05 : .08), y, c * 1.14, true); v.face(q.face, x, y, c); } }
            o.live.add(v);
          }; q.still = () => { if (q.wide) v.look(800, up(v), 1.02, true); else v.face(q.face, ...q.f, true); v.draw(0, 0, 0, 1); };
          v.wide(true, 1.2); v.draw(0, 0, 0, 1);
        } else if (q.pick || q.why) {
          const back = `<img class="full" src="${G.bg(q.room + "_b")}" alt="">`, box = h("div", { class: "pk" }); clip.append(h("div", { class: "solo dark", html: back }), box);
          if (q.pick) box.append(h("b", {}, `${LANG.step(q.n + 1)}. ${U.act}`), ...q.pick.map((a, j) => h("p", { class: "op " + (j === q.on ? "on " + a.k : ""), css: `--i:${j}` }, a.t)));
          else box.append(h("b", {}, U.whyEnd), ...o.p.map((_, i) => o.act(i)).map((a, j) => h("p", { class: "op step " + a.k, css: `--i:${j}` }, h("i", {}, String(j + 1)), a.t, j === o.dec ? h("u", {}, U.key) : null)), h("em", {}, T.why[o.o]));
        } else clip.append(h("div", { class: q.item ? "solo item" : "solo fxs fx-" + q.fx, html: q.item ? `<img class="full" src="${G.bg(q.room + "_b")}" alt=""><span class="thing">${q.item}</span>` : `<div class="shot">${CUT.inner(q.fx, s.id, q.node)}</div>` }));
        if (q.k) clip.append(h("div", { class: "tint " + q.k })); if (q.chips) pan.append(h("div", { class: "chs" }, ...q.chips.map(([k, t]) => h("span", { class: k }, t))));
        pan.append(h("div", { class: "edge", html: `<svg viewBox="0 0 ${b.w} ${b.h}"><polygon points="${b.p.map(a => a.join(",")).join(" ")}"/></svg>` }));
        if (q.say) {
          const a = q.v?.act[q.face], bub = h("div", { class: "bub" + (q.th ? " th" : "") }, a?.el || !q.who ? null : h("b", {}, q.who), q.say); pan.append(bub); pg.el.append(pan);
          if (a?.el) {
            q.v.face(q.face, ...q.f); const [hx, hy, k] = q.v.at(a), r = a.full * .1 * k; q.v.wide(true, 1.2);
            if (q.side) { const x = q.side === "r" ? Math.min(hx + r + 46, b.w * .52) : 44, w = (q.side === "r" ? b.w - 44 : Math.max(hx - r - 46, b.w * .48)) - x; bub.classList.add("s" + q.side); bub.style.cssText = `left:${x}px;width:${w}px;max-width:none;translate:0;top:0`; bub.style.top = Math.max(20, Math.min(b.h - bub.offsetHeight - 22, hy - bub.offsetHeight * .4)) + "px"; }
            else if (hy - r * 1.3 < bub.offsetHeight + 46 && b.h - hy - r < bub.offsetHeight + 30 ? hy < b.h * .5 : hy - r * 1.3 < bub.offsetHeight + 46) bub.classList.add("low");
          } }
        if (q.nar || q.cap) pan.append(h("div", { class: "cap" + (q.cold ? " cold" : "") }, q.cap ? h("span", { class: "when" }, q.cap) : null, q.who && q.cold ? h("b", {}, q.who + ". ") : null, q.nar));
        pg.el.append(pan);
      });
  }

  /* Комикс: беттер төмен қарай парақталады, камера да, уақыт та жоқ – оқырман өзі оқиды.
     Басқа аяқталу таңдалса, тек өзгерген беттер ауысады: комикс қайта ашылмайды, оқырман орнында қалады.
     Экраннан алыс беттердің суреттері босатылады, әйтпесе телефонның жады толып, браузер сайтты өзі қайта жүктейді. */
  function read(o0) {
    const { ui, h } = o0, film = o0.tall(), flat = lite(); gone++; PW = film ? 860 : 1600;
    const root = h("div", { class: "comic", tabindex: "-1" }, h("header", {}, ...o0.head)), foot = h("footer", { class: "row" }, ...o0.foot); let sheets = [];
    const near = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.make()), { root, rootMargin: `${Math.min(900, innerHeight * 1.5)}px 0px` });
    const far = new IntersectionObserver(es => es.forEach(e => e.isIntersecting || e.target.drop()), { root, rootMargin: `${flat ? 1500 : Math.min(2600, innerHeight * 3)}px 0px` });
    const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && sheets.includes(e.target) && o0.at(sheets.indexOf(e.target))), { root, rootMargin: "-45% 0px -54% 0px" });
    const sheetOf = (o, pg, pi, key) => {
      const n = pg.list.length, ph = (PLAN[n] || PLAN[9]).length * 430 + GAP, bs = film ? strip(pg.list) : boxes(n, pi % 2, ph), H = film ? bs[n - 1].y + bs[n - 1].h + GAP : ph;
      const sheet = h("section", { class: "sheet", "aria-label": LANG.page(pi + 1), css: `aspect-ratio:${PW}/${H}` }); sheet.key = key; sheet.no = h("span", { class: "no" }, String(pi + 1));
      sheet.make = () => { if (pg.el) return; pg.el = h("div", { class: "pg on", css: `left:0;top:0;width:${PW}px;height:${H}px` }); sheet.append(pg.el); fill(o, pg, pi, bs, 0, 0, film, flat); for (const q of pg.list) { q.go?.(); if (q.v) { q.still(); o.live.delete(q.v); } q.el.classList.add("on", "set", "txt"); } if (flat) { settle(pg.el); for (const q of pg.list) if (q.cv?.isConnected) G.paint(q.v, q.cv, root.querySelector(".sheet").clientWidth / PW * Math.min(2.5, devicePixelRatio || 1), o.tone(pg.m)); } };
      sheet.drop = () => { if (!pg.el) return; pg.el.remove(); pg.el = null; for (const q of pg.list) { if (q.cv) { q.cv.dead = true; if (q.cv.src) URL.revokeObjectURL(q.cv.src); q.cv = null; } q.el = q.v = q.go = q.still = null; } };
      return sheet;
    };
    // Қай беттен бастап өзгергенін қайтарады
    const show = o => {
      const list = pagesOf(o, true).map((pg, i) => [pg, i, JSON.stringify(pg)]); let k = 0; while (k < list.length && sheets[k]?.key === list[k][2]) k++;
      for (const x of sheets.splice(k)) { for (const w of [near, far, seen]) w.unobserve(x); x.drop(); x.no.remove(); x.remove(); }
      for (const [pg, i, key] of list.slice(k)) { const x = sheetOf(o, pg, i, key); sheets.push(x); foot.before(x, x.no); for (const w of [near, far, seen]) w.observe(x); }
      return k;
    };
    const go = i => { const x = sheets[i]; if (x) { x.make(); root.scrollTop += x.getBoundingClientRect().top - root.getBoundingClientRect().top - 60; } };
    ui.append(root); root.append(foot); show(o0);
    const fit = () => root.style.setProperty("--z", root.querySelector(".sheet").clientWidth / PW); new ResizeObserver(fit).observe(root); fit(); root.focus({ preventScroll: true });
    return { show, go };
  }

  async function run(o) {
    const { s, p: path, T, U, ui, h, btn, live, calm } = o, film = o.tall(), tall = () => film, my = ++gone, ok = () => my === gone && o.alive(); let paused = false, jump = false, rate = 1;
    const wait = ms => new Promise(r => { let left = ms; const iv = setInterval(() => { if (!ok()) return clearInterval(iv); if (jump || (!paused && (left -= 50 * rate) <= 0)) { clearInterval(iv); nextFn = null; jump = false; r(); } }, 50); timer.push(iv); nextFn = () => { jump = true; }; });
    const rest = ms => new Promise(r => { const q = setTimeout(() => ok() && r(), calm ? 60 : ms); timer.push(q); });
    PW = film ? 860 : 1600; PH = film ? 4400 : 1290; const flat = lite();
    // Телефонда өтіп кеткен кадр бір суретке айналады, әйтпесе соңына дейін бүкіл фильм жадта тұрады
    const freeze = (q, pg) => { if (!flat || !ok() || !q.el) return; settle(q.el); if (!q.v?.el.isConnected) return; const im = h("img", { class: "flat", alt: "" }), box = q.v.el.parentNode; G.paint(q.v, im, innerWidth / PW * 1.6, o.tone(pg.m)).then(() => { if (!im.src) return; if (!ok()) return URL.revokeObjectURL(im.src); blobs.push(im.src); box.style.filter = "none"; q.v.el.replaceWith(im); }); };
    const board = h("div", { class: "board" }), bar = h("div", { class: "reel" }, h("i")), root = h("div", { class: "film", onclick: () => next() }, board, h("div", { class: "lb" }), h("div", { class: "lb b" }));
    const stopB = btn(U.pause, () => { paused = !paused; stopB.textContent = paused ? U.play : U.pause; root.classList.toggle("paused", paused); }, "btn alt");
    const fastB = btn(U.fast, () => { rate = rate === 1 ? 1.8 : 1; fastB.textContent = rate === 1 ? U.fast : U.slow; }, "btn alt");
    let skipTo = false; const ctl = h("div", { class: "ctl" }, stopB, fastB, btn(U.skip, () => { skipTo = true; paused = false; jump = true; }, "btn alt")); ui.append(root, ctl, bar);
    const end = s.ends[o.o], acts = path.map((_, i) => o.act(i)), LASTP = path.length, COLS = () => tall() ? LASTP + 1 : LASTP === 3 ? 2 : 3, ROWS = () => Math.ceil((LASTP + 1) / COLS()), EL = o.ends;

    const pages = pagesOf(o);

    // Беттер тақтада қатар жатады, сондықтан соңында бүкіл оқиға бір көрінеді
    const cols = COLS(), at = i => [(i % cols) * (PW + 90), Math.floor(i / cols) * (PH + 90)];
    const cam = { x: PW / 2, y: PH / 2, z: 1 };
    const aim = (x, y, w, hh, fill, ms) => { const z = Math.min(innerWidth * fill / w, innerHeight * fill / hh); board.style.transition = ms && !calm ? `transform ${ms}ms cubic-bezier(.7,0,.16,1)` : "none"; board.style.transform = `translate(${innerWidth / 2 - (x + w / 2) * z}px,${innerHeight / 2 - (y + hh / 2) * z}px) scale(${z})`; };
    const build = (pg, pi) => { if (pg.el) return; const [px, py] = at(pi), bs = tall() ? strip(pg.list) : boxes(pg.list.length, pi % 2); pg.el = h("div", { class: "pg", css: `left:${px}px;top:${py}px;width:${PW}px;height:${tall() ? bs[bs.length - 1].y + bs[bs.length - 1].h + GAP : PH}px` }); board.append(pg.el); fill(o, pg, pi, bs, px, py, film); };

    /* Түсірілім */
    SND.mood("mid"); build(pages[0], 0); pages[0].list[0].el.classList.add("on"); const total = pages.reduce((n, p) => n + p.list.length, 0); let done = 0;
    aim(0, 0, PW, tall() ? 1400 : PH, 1.5, 0); const title = h("div", { class: "opening" }, h("b", {}, s.title), h("span", {}, s.hero)); root.append(title); SND.fx("stamp"); await wait(2600); title.classList.add("bye"); setTimeout(() => title.remove(), 900);
    for (let pi = 0; pi < pages.length; pi++) {
      const pg = pages[pi]; build(pg, pi); if (pages[pi + 1]) setTimeout(() => ok() && build(pages[pi + 1], pi + 1), 1600); pg.el.classList.add("on"); SND.mood(pi === LASTP ? (o.o === "clean" || o.o === "turn" ? "good" : o.o === "scar" ? "low" : "bad") : o.moodOf(o.meters(pi)));
      for (const q of pg.list) {
        if (skipTo && pi < LASTP) { q.el.classList.add("on", "set"); q.go?.(); if (q.v) { q.still(); live.delete(q.v); } freeze(q, pg); done++; continue; }
        const first = q === pg.list[0], ms = first ? 1250 : 900; q.go?.(); aim(q.b.x, q.b.y, q.b.w, q.b.h, tall() ? .96 : .93, ms); SND.fx(first ? "paper" : "whoosh"); await rest(first ? 620 : 380);
        q.el.classList.add("on", "now"); if (q.fx) CUT.sound(q.fx); bar.firstChild.style.transform = `scaleX(${++done / total})`; await rest(420); if (q.say) SND.fx("pop"); q.el.classList.add("txt");
        const len = (q.say || "").length + (q.nar || "").length; await wait(q.why ? 6500 : q.pick ? 3400 : Math.max(1400, Math.min(4600, 600 + len * 33)) + (q.chips ? 900 : 0)); q.el.classList.remove("now"); { const e = q.el; setTimeout(() => { e.classList.add("set"); freeze(q, pg); }, 1600); } if (q.v) { const v = q.v; setTimeout(() => live.delete(v), 1500); }
      }
      if (skipTo && pi < LASTP) { pg.list.forEach(q => q.el.classList.add("txt")); continue; }
      const [x, y] = at(pi); if (!tall()) { aim(x, y, PW, PH, .95, 1300); SND.fx("whoosh"); } await wait(pi === LASTP ? 2000 : tall() ? 200 : 900);
    }
    /* Бүкіл оқиға бір тақтада */
    root.classList.add("whole"); { const W = COLS() * (PW + 90) + 30; tall() ? aim(-60, -60, W, innerHeight / innerWidth * W * .94, .97, 1900) : aim(-60, -60, W + 2000, ROWS() * (PH + 90) + 30, .97, 1900); }; SND.fx(o.o === "clean" || o.o === "turn" ? "good" : "beat"); ctl.remove(); bar.remove(); await rest(1500);
    ui.append(h("div", { class: "endcard " + o.o }, h("h2", {}, end.title), h("p", {}, T.outcome[o.o]), h("div", { class: "track" }, ...acts.map(a => h("i", { class: a.k }))), h("span", {}, T.why[o.o]), h("div", { class: "row" }, btn(U.archive, o.end), btn(U.replay, o.again, "btn alt"))));
    function next() { nextFn?.(); }
  }
  window.FILM = { run, read, next: () => nextFn?.(), stop: () => { gone++; blobs.splice(0).forEach(u => URL.revokeObjectURL(u)); timer.forEach(clearInterval); timer.forEach(clearTimeout); timer = []; nextFn = null; } };
})();
