(() => {
  const T = window.STORY, U = T.ui, LAW = window.LAWS, $ = s => document.querySelector(s), ui = $("#ui"), stage = $("#stage"), over = $("#over");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const OUT = ["clean", "closed", "turn", "scar", "fall"], METERS = ["honesty", "trust", "wealth"], ST = Object.fromEntries(T.stories.map(s => [s.id, s]));
  const EIDS = T.stories.flatMap(s => OUT.map(o => s.id + "_" + o));
  const LOOKS = T.stories.flatMap(s => Object.entries(s.nodes).flatMap(([n, c]) => c.look.map((it, i) => ({ id: `${s.id}.${n}.${i}`, it, s, c, n, i }))));

  /* ---------- сақтау ---------- */
  const KEY = "is1424-v5", OLD = "is1424-v4";  // сюжет тармақтары өзгергендіктен, ескі нұсқадан тек табылған айғақтар алынады
  const blank = { routes: {}, ev: [], cur: null };
  let db; try { const raw = localStorage.getItem(KEY); db = { ...blank, ...(raw ? JSON.parse(raw) : { ev: JSON.parse(localStorage.getItem(OLD))?.ev || [] }) }; db.ev = db.ev.filter(id => LOOKS.some(l => l.id === id)); } catch { db = { ...blank }; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* жеке режимде сақтау жабық болуы мүмкін */ } };

  /* ---------- ереже ----------
     Әр іс – тармақталған жол: әр шешімнің "to" өрісі келесі сахнаны анықтайды. Жүрілген жол – [сахна, таңдау] тізімі.
     Іс ерте де аяқталуы мүмкін: "to" – "end". Кейбір шешімнің барар жері бұрынғы жолға байланысты ("alt").
     Адалдық: қатесі жоқ жолдың соңында 60-тан кем болмаса ғана «адал жол» ашылады, 40-тан төмен болса – із қалады.
     Сенім: соңғы сахнадағы "need" шешімі (басқа адамды адалдыққа көндіру) сенім жеткенде ғана ашылады.
     Болашақ: кейіпкердің кейінгі өмірін анықтайды, «қате жол» оны қосымша төмендетеді (verdict).
     Қате немесе заңсыз пайда (bad, dirt) болса: соңында шындық айтылса – «бетбұрыс», соңғы шешім де жемқор болса
     немесе қателік жасырылса – «қате жол», әйтпесе із қалады. Істен шыққан адал адамға (exit) ешкім кінә тақпайды. */
  const actAt = (s, [n, i]) => s.nodes[n].acts[i], kindAt = (s, p, n) => { const q = p.find(x => x[0] === n); return q && actAt(s, q).k; };
  const tainted = (s, p) => p.some(q => { const a = actAt(s, q); return a.k === "bad" || a.dirt; });
  const nextNode = (s, p) => { if (!p.length) return "1"; const a = actAt(s, p[p.length - 1]); return a.alt?.find(([w]) => meets(w, s, p))?.[1] || a.to; };
  const clamp = v => Math.max(0, Math.min(100, v));
  // Жүрілген жол бойынша көрсеткішті басынан есептеу: оралу, қорытынды мен хронометраж бірдей сан береді
  const meters = (s, p) => { const m = { ...T.start }; p.forEach(q => METERS.forEach((x, i) => m[x] = clamp(m[x] + T.effects[actAt(s, q).k][i]))); return m; };
  const finals = (s, p, o) => { const m = meters(s, p); METERS.forEach((x, i) => m[x] = clamp(m[x] + (T.verdict[o]?.[i] || 0))); return m; };
  const can = (s, p, a) => !a.need || meters(s, p).trust >= a.need;
  const resolve = (s, p) => {
    const last = actAt(s, p[p.length - 1]), m = meters(s, p).honesty;
    if (tainted(s, p)) return last.k === "bad" ? "fall" : last.k === "good" ? "turn" : p[p.length - 1][0].endsWith("b") && !last.exit ? "fall" : "scar";
    if (last.k === "good") return m >= 60 ? "clean" : "scar";
    return last.exit || m >= 40 ? "closed" : "scar";
  };
  const walk = (s, p, fn) => { const n = nextNode(s, p); if (n === "end") return fn(p); s.nodes[n].acts.forEach((a, i) => can(s, p, a) && walk(s, [...p, [n, i]], fn)); };
  // Кейіпкер жол көрсеткен адамдар: өзі бастаған әңгіме (lead) және соңында соңынан ергендер (won)
  const ledBy = (s, p) => p.filter(q => s.nodes[q[0]].lead).map(q => ({ who: s.lead.who, k: actAt(s, q).k, t: s.lead[actAt(s, q).k] }));
  const wonBy = (s, p) => p.map(q => actAt(s, q)).filter(a => a.won).map(a => a.won);
  const endLines = (s, p) => { const L = s.ends[resolve(s, p)].lines.filter(l => meets(l.when, s, p)), i = L.findIndex(l => l.who); L.splice(i < 0 ? L.length : i, 0, ...[...ledBy(s, p).map(x => x.t), ...wonBy(s, p)].map(t => ({ who: "", t }))); return L; };
  const future = (s, p) => { const o = resolve(s, p), w = finals(s, p, o).wealth; return s.future[w >= 65 ? "high" : w >= 35 || o === "closed" ? "mid" : "low"]; };
  const longest = (s, p) => { let m = p.length; walk(s, p, q => m = Math.max(m, q.length)); return m; };
  // Осы сәттен қай аяқталуларға жетуге болады
  const reach = (s, p) => { const o = new Set(); walk(s, p, q => o.add(resolve(s, q))); return OUT.filter(x => o.has(x)); };
  const meets = (when, s, p) => {
    // «3a=good» – сол сахнадағы таңдау, «any=bad» – жолда қате бар, «no=bad» – жоқ; үтір – «және», | – «немесе»
    return !when || when.split("|").some(w => w.split(",").every(x => { const [, n, op, k] = x.match(/^(\w+)(=|!)(\w+)$/);
      return n === "win" ? p.some(q => actAt(s, q).need) === (op === "=") : n === "any" ? tainted(s, p) : n === "no" ? !tainted(s, p) : (kindAt(s, p, n) === k) === (op === "="); }));
  };

  /* ---------- көмекшілер ---------- */
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, speaker = '<path class="f" d="M3 9v6h4l5 4.5v-15L7 9z"/>';
  const ICON = {
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.6 4.2 5.6 4.2 9s-1.2 6.4-4.2 9c-3-2.6-4.2-5.6-4.2-9S9 5.6 12 3z"/>'),
    on: svg(speaker + '<path d="M15.5 8.8a4.6 4.6 0 0 1 0 6.4M18.2 6a8.4 8.4 0 0 1 0 12"/>'), off: svg(speaker + '<path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
    grow: svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'), shrink: svg('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'),
    qr: svg('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path class="f" d="M13.5 13.5h3v3h-3zM17.5 17.5h3v3h-3zM17.5 13.5h3v1.6h-3zM13.5 18.9h1.6v1.6h-1.6z"/>')
  };
  const h = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "html") e.innerHTML = v; else if (k === "css") e.style.cssText = v;
      else if (k.startsWith("on")) e[k] = v; else if (k === "class") e.className = v; else e.setAttribute(k, v);
    }
    e.append(...kids.filter(x => x != null)); return e;
  };
  const btn = (t, fn, c = "btn") => h("button", { class: c, onclick: () => { SND.init(); SND.fx("click"); fn(); } }, t);
  let chatOn = false, relay = null, log = null;
  // Жаңа шыққан терезеге алғашқы сәтте тиген кездейсоқ басу есептелмейді (телефонда сөз бен таңдау бір жерде тұрады)
  const fresh = (e, ms = 650) => { e.fresh = performance.now() + ms; return e; };
  ui.addEventListener("click", e => { if (!e.isTrusted || !e.detail) return; for (let x = e.target; x && x !== ui; x = x.parentNode) if (x.fresh > performance.now()) { x.fresh = performance.now() + 450; e.stopPropagation(); e.preventDefault(); return; } }, true);
  let token = 0;                          // экран ауысқанда ескі сценарий тоқтайды
  const sleep = ms => { const t = token; return new Promise(r => setTimeout(() => t === token && r(), ms)); };
  const toast = t => { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 3600); };
  const screen = cls => { token++; advance = null; relay = null; window.FILM?.stop(); try { sessionStorage.removeItem("comic"); } catch { /* сақтау рұқсатсыз */ } for (const v of live) if (v !== view) live.delete(v); over.replaceChildren(); ui.replaceChildren(); document.body.className = (cls || "") + (cls === "play-on" && chatOn ? " chat-on" : ""); };

  /* ---------- камера, ауа ---------- */
  let view = null, born = performance.now(), mx = 0, my = 0, air = "dust", cx = 0, cy = 0;
  const live = new Set();                 // әр кадрда қозғалатын көріністер (сахна немесе фильм кадры)
  const tall = () => innerWidth < 821 && innerHeight > innerWidth, tiny = () => innerHeight < 520;
  // Сурет реңі адалдыққа байланысты: адал жолда жылы әрі айқын, жемқор жолда солғын
  const tone = v => { const q = v / 100; return `brightness(${(.96 + q * .14).toFixed(2)}) saturate(${(.5 + q * .62).toFixed(2)}) contrast(1.03)`; };
  const grade = v => { stage.style.filter = tone(v); };
  function show(id, weather = "dust", opt = {}) {
    air = weather; if (view?.id === id && !opt.enter) return view;
    const old = [...stage.children], a = h("div", { class: "art enter" }); stage.append(a);
    const was = view; view = new STAGE.View(a, id, opt); live.add(view);
    setTimeout(() => { old.forEach(o => o.remove()); if (was) live.delete(was); }, 1000); return view;
  }
  addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  const cv = $("#air"), g = cv.getContext("2d");
  const fit = () => { document.documentElement.style.setProperty("--vh", innerHeight / 100 + "px"); cv.width = innerWidth; cv.height = innerHeight; if (view) { view.size(); view.refit?.(); relay?.(); } }; addEventListener("resize", fit); fit();
  const drops = [...Array(130)].map(() => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7 }));
  function frame(now) {
    const t = (now - born) / 1000; cx += (mx - cx) * .05; cy += (my - cy) * .05;
    for (const v of live) v.draw(t, cx, cy, calm);
    const W = cv.width, H = cv.height; g.clearRect(0, 0, W, H); if (calm) return requestAnimationFrame(frame);
    if (air === "rain") {
      g.strokeStyle = "rgba(200,225,240,.34)"; g.lineWidth = 1.1; g.beginPath();
      for (const p of drops) { p.y += .019 * p.z; p.x -= .0025 * p.z; if (p.y > 1) { p.y = -.05; p.x = Math.random() * 1.1; } g.moveTo(p.x * W, p.y * H); g.lineTo(p.x * W - 4 * p.z, p.y * H + 30 * p.z); }
      g.stroke();
    } else {
      g.fillStyle = "rgba(255,226,160,.5)";
      for (const p of drops.slice(0, 54)) { p.y -= .00035 * p.z; p.x += Math.sin(t * .4 + p.z * 20) * .0002; if (p.y < 0) p.y = 1; g.beginPath(); g.arc(p.x * W, p.y * H, 1.8 * p.z, 0, 7); g.fill(); }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  const WET = /^(roof3b|promise4b)$/;
  const go = (id, mood, opt) => { const w = WET.test(id), v = show(id, w ? "rain" : "dust", opt); SND.rain(w ? .08 : 0); SND.mood(mood); return v; };

  /* ---------- сөйлесу тарихы: мессенджер сияқты терезе, кез келген сәтте жасырылады ---------- */
    const chat = $("#chat"), feed = h("div", { class: "feed", role: "log" }), docked = () => innerWidth >= 1200;
  chat.setAttribute("aria-label", U.chatHint);
  chat.append(h("header", {}, h("b", {}, U.chatHint), h("button", { class: "x", "aria-label": U.close, title: U.close, onclick: () => chatSet(false) }, "×")), feed);
  function chatSet(on) { chatOn = on; document.body.classList.toggle("chat-on", on && document.body.classList.contains("play-on")); $("#b-chat").setAttribute("aria-expanded", String(on)); if (on) feed.scrollTop = feed.scrollHeight; if (docked()) requestAnimationFrame(fit); }
  const faceOf = (s, n, role) => { const w = STAGE.S[s.id + n]?.who.find(x => x[0] === role); return h("span", { class: "av" }, w ? h("img", { src: STAGE.face(role === "me" ? STAGE.HERO[s.id] : w[1]), alt: "" }) : "☎"); };
  // Жазба түрлері: бөлім, сөз, ой, айғақ, шешім, нәтиже
  function note(k, d = {}) {
    if (!log) return; const { s, n } = log, me = d.who && roleOf(d.who, s) === "me"; let e;
    if (k === "say") e = d.who ? h("div", { class: "msg" + (me ? " me" : "") + (d.th ? " th" : "") }, me ? null : faceOf(s, n, d.who), h("div", {}, me ? null : h("b", {}, d.who), h("p", {}, d.t))) : h("p", { class: "sys" }, d.t);
    if (k === "part") e = h("div", { class: "part" }, h("b", {}, d.a), h("span", {}, d.b));
    if (k === "ev") e = h("button", { class: "msg evd", onclick: () => zoom(d.it, e, d.pic) }, h("span", { class: "pic", html: d.pic }), h("span", {}, h("small", {}, U.found), h("b", {}, d.it.name)));
    if (k === "act") e = h("div", { class: "msg me did " + d.a.k }, h("div", {}, h("b", {}, `${LANG.step(d.i + 1)}. ${U["k" + d.a.k]}`), h("p", {}, d.a.t)));
    if (k === "res") e = h("p", { class: "sys res " + d.a.k }, d.a.r);
    const low = feed.scrollHeight - feed.scrollTop - feed.clientHeight < 90; feed.append(e); if (low) feed.scrollTop = feed.scrollHeight;
  }
  const saidBy = (s, a) => ({ who: s.hero.split(",")[0], t: a.say, th: a.th });
  // Жүріп өткен көріністердің бәрі жолдан қайта жазылады, сондықтан жалғастырғанда да тарих толық
  function chatFrom(s, p, n, a, b) {
    feed.replaceChildren(); p.forEach(([m, j], i) => { const c = s.nodes[m], x = c.acts[j]; log = { s, n: m }; note("part", { a: `${LANG.step(i + 1)}`, b: `${c.year}. ${c.place}` });
      c.lines.filter(l => meets(l.when, s, p.slice(0, i))).forEach(l => note("say", l)); c.look.forEach((it, q) => note("ev", { it, pic: STAGE.icon(it.o, s.id, m, q) })); note("say", saidBy(s, x)); note("act", { a: x, i }); note("say", { who: x.rw, t: x.re }); note("res", { a: x }); });
    log = { s, n }; note("part", { a, b }); feed.scrollTop = feed.scrollHeight;
  }

  /* ---------- диалог: сөйлеген адамға камера барады, сөзі комикс көпіршігінде ---------- */
  let advance = null;
  // Кейіпкердің аты сахнадағы орнына айналады; бас кейіпкер – "me"
  const roleOf = (who, s) => who && s && who === s.hero.split(",")[0] ? "me" : who;
  function focus(who) {
    const a = view.act[who]; view.refit = () => focus(who); ui.querySelector(".phonecall")?.remove();
    if (!a) { view.wide(false, 1.06); return null; }
    if (a.inset) { if (tall() && view.act.me) view.face("me", .5, .58, .7); else view.wide(false, 1.06); ui.append(inset(a.inset)); return "inset"; }
    view.enter(who); const left = a.x < 800, side = left ? .3 : .7;
    view.face(who, tall() ? .5 : side, tall() ? .36 : .33, tall() ? .64 : .82);
    return tall() ? "b" : view.at(a)[0] < ui.clientWidth / 2 ? "l" : "r";
  }
  // Тік экранда карточка сахнаның астын жабады: камера бетті карточканың үстіндегі бос жерге әкеледі
  const cover = el => { if (!view || !tall()) return 0; const r = view.box.getBoundingClientRect(), top = el.offsetTop; view.pad = Math.max(0, r.bottom - top - 12); return Math.max(90, top - r.top); };
  const above = (el, vis) => { const A = cover(el), H = view.H; view.face("me", .5, Math.min(.36, A * .5 / H), Math.max(vis, .24 * H / A)); };
  const inset = ([img, room]) => h("div", { class: "phonecall", html: `<div><img class="full" src="${STAGE.bg(room + "_b")}" alt=""><img class="bust" src="${STAGE.face(img)}" alt=""></div>` });
  async function talk(lines, s) {
    const t = token;
    for (const l of lines) {
      ui.querySelector(".talk")?.remove(); for (const w of l.out || []) view.leave(w); const role = roleOf(l.who, s), side = focus(role); note("say", l);
      for (const [k, a] of Object.entries(view.act)) a.el?.classList.toggle("speak", k === role && !l.th);
      const p = h("p"), box = h("div", { class: "talk" + (l.who ? " say " + (side || "none") : " nar") + (l.th ? " th" : ""), role: "button", tabindex: "0", "aria-label": (l.who ? l.who + ": " : "") + l.t },
        l.who ? h("div", { class: "who" }, l.who) : null, p, h("span", { class: "go" }, U.next));
      p.textContent = l.t; ui.append(box); if (tall()) { cover(box); view.refit(); } if (l.who) SND.fx(l.th ? "paper" : "pop");
      relay = () => { if (!box.isConnected || tall()) return; const side = box.classList.contains("l") ? "l" : box.classList.contains("r") ? "r" : ""; if (!side) return; // көпіршік бастың қасына тұрады, құйрығы сөйлеген адамға қарайды
        const [x, y, k] = view.at(view.act[role]), half = view.act[role].full * .13 * k, w = Math.min(600, ui.clientWidth * .42), bh = box.offsetHeight;
        const bx = side === "l" ? Math.min(ui.clientWidth - w - 24, x + half + 46) : Math.max(24, x - half - 46 - w), top = v => Math.max(tiny() ? 44 : 84, Math.min(innerHeight - bh - 40, v)); let by = Math.max(120, top(y - bh * .45));
        for (const a of Object.values(view.act)) {  // көпіршік екінші адамның бетін жаппайды: үстіне не астына жылжиды
          if (!a.el || a === view.act[role]) continue; const [ax, ay, ak] = view.at(a), r = a.full * .09 * ak, up = ay - r * 1.5, dn = ay + r * 1.5;
          if (ax + r < bx || ax - r > bx + w || dn < 0 || up > by + bh + 6 || dn < by - 6) continue;
          const c = [top(up - bh - 16), top(dn + 10)].filter(v => v + bh <= up || v >= dn).sort((m, n) => Math.abs(m - by) - Math.abs(n - by))[0]; if (c != null) by = c;
        }
        box.style.cssText = `left:${bx}px;top:${by}px;width:${w}px;--ty:${Math.max(30, Math.min(bh - 40, y - by))}px`;
      }; relay();
      if (!calm) p.textContent = "";
      await new Promise(done => {
        let i = 0, over_ = false; if (!calm) p.style.minHeight = p.offsetHeight + "px";
        const ghost = h("span", { class: "ghost" }); // жазу барысында көпіршіктің көлемі өзгермейді
        const finish = () => { clearInterval(iv); p.textContent = l.t; over_ = true; box.classList.add("full"); };
        const iv = setInterval(() => { if (t !== token) return clearInterval(iv); p.textContent = l.t.slice(0, ++i); ghost.textContent = l.t.slice(i); p.append(ghost); if (i % 3 === 0) SND.fx("type"); if (i >= l.t.length) finish(); }, 22);
        if (calm) finish();
        advance = () => { if (t !== token) return; if (over_) { advance = null; done(); } else finish(); };
        box.onclick = () => advance && advance();
      });
      const a = view.act[role]; if (a?.who === LANG.tr("Нұрлан") && lines.slice(lines.indexOf(l) + 1).some(x => x.who === LANG.tr("Тергеуші"))) view.leave(role);
    }
    ui.querySelector(".talk")?.remove(); ui.querySelector(".phonecall")?.remove(); relay = null; for (const a of Object.values(view.act)) a.el?.classList.remove("speak");
  }

  /* ---------- көрсеткіштер ---------- */
  const MH = { honesty: "mHonesty", trust: "mTrust", wealth: "mWealth" };
  const rules = () => METERS.map(k => h("p", { class: "rule", css: `--c:${COL[k]}` }, h("b", {}, U[k]), U[MH[k]]));
  function legend() { const back = document.activeElement, close = () => { over.replaceChildren(); back?.focus({ preventScroll: true }); }, b = btn(U.close, close); over.replaceChildren(h("div", { class: "zoom law-full", role: "dialog", "aria-modal": "true", "aria-label": U.meters }, h("h3", {}, U.meters), ...rules(), b)); over.onclick = e => { if (e.target === over) close(); }; b.focus({ preventScroll: true }); }
  const COL = { honesty: "var(--lamp)", trust: "#8fc0ab", wealth: "#8fb4cc" };
  // Шешімдердің ізі: адал шешім жолды көтереді, қатесі төмен түсіреді
  const track = (s, p) => h("div", { class: "track", role: "img", "aria-label": `${LANG.step(p.length)}` }, ...Array.from({ length: nextNode(s, p) === "end" ? p.length : longest(s, p) }, (_, i) => h("i", { class: p[i] ? actAt(s, p[i]).k : i === p.length ? "now" : "" })));
  const hud = (s, c, p, m) => h("div", { class: "hud" }, h("div", { class: "yr" }, s.title, h("small", {}, c.year + ". " + c.place)),
    h("div", { class: "stp" }, `${LANG.step(p.length + 1)}`, track(s, p)),
    ...METERS.map(k => h("div", { class: "meter", id: "m-" + k, css: `--v:${m[k]};--c:${COL[k]}`, title: U[MH[k]], role: "button", tabindex: "0", onclick: legend, onkeydown: e => { if (e.key === "Enter") legend(); } }, h("div", {}, U[k], h("span", {}, String(m[k]))), h("i", {}, k === "wealth" ? null : h("u", { css: `left:${T.need}%` })))));
  function apply(m, e) {
    METERS.forEach((k, i) => {
      const was = m[k]; m[k] = Math.max(0, Math.min(100, m[k] + e[i]));
      const el = $("#m-" + k), d = m[k] - was; if (!el || !d) return;
      el.style.setProperty("--v", m[k]); el.querySelector("span").textContent = m[k];
      el.querySelector(".delta")?.remove(); el.append(h("b", { class: "delta " + (d > 0 ? "up" : "dn") }, (d > 0 ? "+" : "−") + Math.abs(d)));
    });
    grade(m.honesty);
  }

  /* ---------- сахнадағы заттар ---------- */
  async function cut(name, k, sid, n) {
    const c = CUT.node(name, k, sid, n), t = token; ui.append(c); CUT.sound(name);
    await Promise.race([sleep(calm ? 900 : 2700), new Promise(r => c.onclick = r)]);
    if (t === token) { c.classList.add("bye"); setTimeout(() => c.remove(), 320); }
  }
  // Зат сахнаның өзінде жатыр: оған камера жақындайды, айғақ жоғарғы қатарға қосылады
  function evidence(s, n, tray) {
    const c = s.nodes[n]; const spots = STAGE.S[s.id + n].look;
    return c.look.map((it, i) => {
      const id = `${s.id}.${n}.${i}`, box = view.props[i], [, x, y, ph] = spots[i];
      const b = h("button", { class: "prop look", "aria-label": it.name, title: it.name }); box.append(b); box.classList.add("ev-on");
      const pin = () => { if (!tray.querySelector(`[data-i="${i}"]`)) tray.append(h("button", { class: "pin", "data-i": i, title: it.name, "aria-label": it.name, html: STAGE.icon(it.o, s.id, n, i), onclick: () => zoom(it, b, STAGE.icon(it.o, s.id, n, i)) })); };
      const item = { x, y, b, seen: db.ev.includes(id), on: null };
      if (item.seen) { b.classList.add("seen"); pin(); }
      b.onclick = () => { if (over.firstChild || evidence.busy) return; evidence.busy = true; setTimeout(() => { evidence.busy = false; }, 600); SND.init(); SND.fx("item"); const back = [...view.to]; view.ease = .09; view.look(x, y, Math.min(2.3, 300 / ph), false);
        setTimeout(() => zoom(it, b, STAGE.icon(it.o, s.id, n, i), () => { view.ease = .045; if (item.on) item.on(); else view.look(...back); }), calm ? 0 : 430); item.mark?.();
        b.classList.add("seen"); if (!item.seen) note("ev", { it, pic: STAGE.icon(it.o, s.id, n, i) }); item.seen = true; pin(); if (!db.ev.includes(id)) { db.ev.push(id); save(); } };
      return item;
    });
  }
  function lawView(keys, back) {
    const close = () => { over.replaceChildren(); back?.focus({ preventScroll: true }); }, b = btn(U.close, close);
    over.replaceChildren(h("div", { class: "zoom law-full", role: "dialog", "aria-modal": "true", "aria-label": U.lawBtn },
      ...keys.flatMap(k => { const L = LAW[k]; return [h("span", { class: "lab" }, L.doc), h("h3", {}, L.title), ...L.text.map(x => h("p", {}, x)), h("a", { href: L.url, target: "_blank", rel: "noopener" }, U.lawLink)]; }),
      h("p", { class: "lab" }, U.lawNote), b));
    over.onclick = e => { if (e.target === over) close(); }; b.focus({ preventScroll: true });
  }
  function zoom(it, back, pic, then) {
    const close = () => { over.replaceChildren(); back?.focus({ preventScroll: true }); then?.(); }, b = btn(U.close, close);
    over.replaceChildren(h("div", { class: "zoom", role: "dialog", "aria-modal": "true", "aria-label": it.name }, h("div", { class: "exhibit", html: pic }), h("h3", {}, it.name), h("p", {}, it.t), b));
    over.onclick = e => { if (e.target === over) close(); }; b.focus({ preventScroll: true });
  }

  /* ---------- ойын ---------- */
  const moodOf = m => m.honesty >= 72 ? "good" : m.honesty >= 42 ? "mid" : m.honesty >= 20 ? "low" : "bad";

  async function card(a, b) { const c = h("div", { class: "title" }, h("b", {}, a), h("span", {}, b)); ui.append(c); SND.fx("stamp"); await sleep(calm ? 1400 : 2050); c.remove(); }

  async function start() { screen(); log = null; const t = token; grade(60); go("prologue", "mid", { enter: 1 }); SND.fx("door"); await talk(T.prologue); if (t === token) folders(); }
  const thumb = (box, id, shot) => { STAGE.thumb(box, id, shot); return box; };
  function folders() {
    screen("page-on"); grade(60); go("plain", "mid");
    ui.append(h("div", { class: "page" }, h("h1", {}, U.pickStory), h("p", { class: "lead" }, U.pickHint), h("div", { class: "rules" }, ...rules()),
      h("div", { class: "grid", css: "margin-top:30px" }, ...T.stories.map((s, i) => { const b = h("button", { class: "file", css: `--i:${i}`, onclick: () => { SND.init(); SND.fx("paper"); play(s, []); } },
        thumb(h("div", { class: "thumb" }), s.id + "1", 1), h("div", {}, h("h3", {}, s.title), h("span", { class: "lab" }, s.hero), h("p", {}, s.teaser), h("div", { class: "dots" }, ...OUT.map(o => h("i", { class: db.routes[s.id + "_" + o] ? o : "" }))))); return b; }))));
  }
  const panel = (s, n, a, i, fn, lack) => h("button", { class: "act" + (a.need ? " tr" : "") + (lack ? " off" : ""), css: `--i:${i}`, onclick: fn, ...(lack ? { disabled: "" } : {}) }, a.need ? h("em", {}, lack || U.needOk) : null, h("div", { class: "plate" }, h("div", { class: `shot fx-${a.fx}`, html: CUT.inner(a.fx, s.id, n) })), h("span", {}, h("b", {}, String(i + 1)), a.t));
  const fxOf = (s, n) => s.nodes[n]?.acts.map(a => a.fx) || [];

  async function play(s, p) {
    screen("play-on"); const n = nextNode(s, p), step = p.length, c = s.nodes[n], t = token, id = s.id + n, m = meters(s, p);
    db.cur = { s: s.id, p }; save(); chatFrom(s, p, n, `${LANG.step(step + 1)}`, `${c.year}. ${c.place}`); grade(m.honesty); STAGE.warm(id, fxOf(s, n)); c.acts.forEach((_, i) => STAGE.warm(s.id + nextNode(s, [...p, [n, i]]), []));
    const v = go(id, moodOf(m), { enter: 1 }); if (tall()) { const o = Object.values(v.act).find(a => a.el && a.who !== "me") || v.act.me; v.look(o.x, o.y - (o.h || 600) * .62, 1.2, true); v.wide(); } else { v.wide(true, 1.22); v.wide(); } SND.fx("paper"); await card(step ? c.year : s.title, step ? c.place : s.hero);
    if (c.open) await cut(c.open); if (t !== token) return;
    v.enter("me"); SND.fx("step"); const tray = h("div", { class: "tray" }); ui.append(hud(s, c, p, m), tray);
    await talk(c.lines.filter(l => meets(l.when, s, p)), s); if (t !== token) return;

    /* Айғақтарды қарап шығу: заттар адамдардың алдына шығады, жоғарыдағы белгі әрқайсысына камераны апарады */
    { const out = new Set(c.lines.filter(l => meets(l.when, s, p)).flatMap(l => l.out || [])); Object.keys(v.act).forEach(k => out.has(k) || v.enter(k)); } v.box.classList.add("looking");
    const items = evidence(s, n, tray), left = () => items.filter(x => !x.seen);
    const frameAll = () => { v.refit = frameAll; const q = left()[0]; if (tall() && q) v.look(q.x, q.y + 60, 1.4, false, true); else v.wide(); };
    if (left().length) {
      const cnt = h("b"), tip = h("div", { class: "ask tip" }, h("p", {}, U.look, " ", cnt), h("div", { class: "chips" }, ...items.map(x => { const b = h("button", { class: "chip" + (x.seen ? " on" : ""), "aria-label": U.look, onclick: () => x.b.click() }, x.seen ? "✓" : "?"); x.mark = () => { b.textContent = "✓"; b.classList.add("on"); count(); }; return b; })));
      const count = () => { cnt.textContent = `${items.length - left().length} / ${items.length}`; }; count(); ui.append(fresh(tip, 450)); cover(tip); frameAll();
      await new Promise(done => items.forEach(x => x.on = () => { if (left().length) frameAll(); else done(); })); if (t !== token) return;
      items.forEach(x => { x.on = null; x.mark = null; }); tip.remove();
    }
    v.box.classList.remove("looking"); document.activeElement?.blur(); const meShot = () => { v.refit = meShot; if (tall() && ask.isConnected) above(ask, .6); else v.face("me", .5, .25, .86); for (const a of Object.values(v.act)) a.el?.classList.remove("dim"); };
    const acts = h("div", { class: "acts n" + c.acts.length }), ask = h("div", { class: "ask" }, h("h2", {}, c.lead ? U.actLead : U.act), acts); ui.append(fresh(ask, 1100));
    const pick = await new Promise(done => { c.acts.forEach((a, i) => acts.append(panel(s, n, a, i, () => done(i), can(s, p, a) ? "" : U.needT + " " + m.trust))); meShot(); }); if (t !== token) return;
    const a = c.acts[pick]; [...acts.children].forEach((b, i) => { b.disabled = true; b.classList.add(i === pick ? "pick" : "no"); });
    SND.fx("stamp"); if (a.k === "bad") { document.body.classList.add("shake"); SND.fx("beat"); }
    await sleep(480); ask.remove(); const H = STAGE.HERO[s.id];
    // Кейіпкер алдымен шешімін айтады, содан кейін әрекет етеді, ал қасындағы адам соған жауап береді
    if (a.k === "good") v.pose("me", H + "_calm"); await talk([saidBy(s, a)], s); if (t !== token) return;
    note("act", { a, i: step }); await cut(a.fx, a.k, s.id, n); if (t !== token) return;
    if (a.k === "bad") v.pose("me", H + "_worry"); await talk([{ who: a.rw, t: a.re }], s); if (t !== token) return; note("res", { a });
    v.pose("me", H + (a.k === "bad" ? "_worry" : a.k === "grey" ? "_phone" : "_calm")); if (!tall()) v.face("me", .5, .3, .9);
    const was = reach(s, p), q = [...p, [n, pick]], now = reach(s, q), shut = was.filter(o => !now.includes(o)), to = nextNode(s, q), end = to === "end", turned = !c.lead && !s.nodes[to]?.lead && /b$/.test(to) !== /b$/.test(n);
    SND.fx(a.k); apply(m, T.effects[a.k]); SND.mood(moodOf(m)); ui.querySelector(".track")?.replaceWith(track(s, q));
    db.cur = { s: s.id, p: q }; if (end) db.cur = { s: s.id, p }; save();
    const keys = (a.law || c.law).split(",").filter(k => k !== "none"), next = btn(U.next, () => end ? finish(s, q) : play(s, q));
    const lb = keys.length ? h("button", { class: "btn alt" }, U.lawBtn) : null; if (lb) lb.onclick = () => { SND.fx("paper"); lawView(keys, lb); };
    ui.append(fresh(h("div", { class: "result " + a.k }, h("p", {}, a.r), h("p", { class: "mark" }, (c.lead ? U.led_ + ". " : a.need ? U.wonT + ". " : "") + (a.k === "good" ? U.clean : U.filed)),
      h("div", { class: "fork" }, h("span", { class: "to" }, end ? U.early : `${turned ? U.turned + ". " : ""}${U.nextScene}: ${s.nodes[to].place}`), ...shut.map(o => h("span", { class: "shut " + o }, `${U.closedNow}: `, h("s", {}, T.outcome[o])))),
      keys.length ? h("p", { class: "law" }, keys.map(k => LAW[k].title).join(" / ")) : null, h("div", { class: "row" }, next, lb)))); if (tall()) { v.refit = () => { const r = ui.querySelector(".result"); if (r) above(r, .6); }; v.refit(); } next.focus({ preventScroll: true });
  }

  async function finish(s, p) {
    const o = resolve(s, p); db.routes[s.id + "_" + o] = p; db.cur = null; save();
    screen("play-on"); const t = token; chatFrom(s, p, "_" + o, T.outcome[o], s.ends[o].title); await epilogue(s, p, o); if (t === token) summary(s, p);
  }
  async function epilogue(s, p, o) {
    const e = s.ends[o], t = token; grade(meters(s, p).honesty); document.body.classList.add("bare");
    go(s.id + "_" + o, o === "clean" || o === "turn" ? "good" : o === "scar" ? "low" : "bad", { enter: 1 }).wide(true, 1.2).wide(); SND.fx(o === "clean" || o === "turn" ? "good" : "beat");
    await card(e.title, T.outcome[o]); if (t !== token) return;
    view.enter("me"); await talk(endLines(s, p), s);
  }

  /* ---------- қорытынды: тергеу тақтасы ---------- */
  // Басқа аяқталуға апаратын ең жақын бұрылыс
  const detour = (s, p, o) => { for (let i = p.length - 1; i >= 0; i--) { const n = p[i][0], alt = s.nodes[n].acts.findIndex((a, j) => j !== p[i][1] && can(s, p.slice(0, i), a) && reach(s, [...p.slice(0, i), [n, j]]).includes(o)); if (alt >= 0) return { i, a: s.nodes[n].acts[alt] }; } };
  // Шешуші сәт: осы таңдаудан кейін аяқталу өзгермейтін болды
  const decisive = (s, p) => { const i = p.findIndex((_, i) => reach(s, p.slice(0, i + 1)).length === 1); return i < 0 ? p.length - 1 : i; };
  const said = (s, p, o, k) => { const m = meters(s, p), t = tainted(s, p);
    if (k === "honesty") return m.honesty < 60 ? U.dH0 : t ? U.dH2 : U.dH1;
    if (k === "trust") return wonBy(s, p).length ? U.dT1 : p.some((q, i) => { const a = s.nodes[q[0]].acts.find(a => a.need); return a && !can(s, p.slice(0, i), a); }) ? U.dT0 : U.dT2;
    return (T.verdict[o] ? U.verdict_ + ": " + T.verdict[o][2] + ". " : "") + future(s, p); };
  const faceLed = s => h("span", { class: "av big" }, h("img", { src: STAGE.face(STAGE.S[s.id + "2m"].who[1][1]), alt: "" }));
  function summary(s, p) {
    const dec = decisive(s, p);
    screen("page-on"); grade(60); go("plain", "mid"); const o = resolve(s, p), e = s.ends[o], m = finals(s, p, o), lv = p.map((_, i) => (100 - meters(s, p.slice(0, i + 1)).honesty) * 1.9), top = Math.min(...lv), R = Math.round(Math.max(...lv) - top), ys = [];
    const back = i => () => { SND.init(); SND.fx("paper"); play(s, p.slice(0, i)); };
    const cards = p.map((q, i) => {
      const c = s.nodes[q[0]], a = actAt(s, q), y = Math.round(lv[i] - top); ys.push(y);
      const shut = reach(s, p.slice(0, i)).filter(x => !reach(s, p.slice(0, i + 1)).includes(x)), last = i === p.length - 1;
      return h("article", { class: `polar ${a.k}`, css: `--y:${y}px;--i:${i};--r:${[-1.6, 1.2, -.8, 1.5, -1.1, 1.3][i % 6]}deg` },
        h("div", { class: `ph-shot shot fx-${a.fx}`, html: CUT.inner(a.fx, s.id, q[0]) }), h("div", { class: "pt" }, h("span", { class: "lab" }, `${LANG.step(i + 1)}. ${c.place}`), h("h3", {}, a.t),
          h("p", { class: "so" }, h("b", {}, U.so + ": "), a.so),
          shut.length && !last ? h("p", { class: "shutline" }, `${U.closedNow}: ${shut.map(x => T.outcome[x]).join(", ")}`) : null, i === dec ? h("b", { class: "keymark" }, U.key) : null,
          h("button", { class: "link", onclick: back(i) }, U.back)));
    });
    const line = ys.map((y, i) => `${(i + .5) * 100 / p.length},${y + 8}`).join(" ");
    const others = OUT.filter(x => x !== o).map(x => { const d = detour(s, p, x), seen = db.routes[s.id + "_" + x]; return h("article", { class: "end alt " + x + (seen ? "" : " lock") }, thumb(h("div", { class: "thumb" }), s.id + "_" + x),
      h("div", {}, h("span", { class: "badge " + x }, T.outcome[x]), h("h3", {}, seen ? s.ends[x].title : U.locked), d ? h("p", {}, `${LANG.step(d.i + 1)}. ${U.whatifPick}: `, h("b", {}, d.a.t)) : null, d ? btn(U.retry, back(d.i)) : null)); });
    ui.append(h("div", { class: "page sum " + o },
      h("section", { class: "verdict" }, h("div", { class: "vp" }, thumb(h("div", { class: "thumb" }), s.id + "_" + o), h("b", { class: "seal " + o }, T.outcome[o])),
        h("div", { class: "vt" }, h("span", { class: "lab" }, `${U.result}. ${s.title}`), h("h1", {}, e.title), h("p", { class: "why" }, T.why[o]), h("p", { class: "lead" }, e.lines.find(l => meets(l.when, s, p)).t),)),
      h("h2", {}, U.decides), h("div", { class: "fin" }, ...METERS.map(k => h("div", {}, h("div", { class: "meter", css: `--v:${m[k]};--c:${COL[k]}` }, h("div", {}, U[k], h("span", {}, `${T.start[k]} → ${m[k]}`)), h("i", {}, h("u", { css: `left:${T.start[k]}%` }))), h("p", {}, said(s, p, o, k))))),
      h("h2", {}, U.influence), h("div", { class: "grid two" }, ...ledBy(s, p).map(x => h("article", { class: "led " + x.k }, faceLed(s), h("div", {}, h("h3", {}, x.who), h("p", {}, x.t)))), ...wonBy(s, p).map(t => h("article", { class: "led good" }, h("b", { class: "plus" }, "+"), h("div", {}, h("h3", {}, U.wonT), h("p", {}, t))))),
      h("h2", {}, U.path), h("p", { class: "lead" }, U.pathHint),
      h("div", { class: "cork", css: `--n:${p.length}` }, h("div", { class: "string", html: `<svg viewBox="0 0 100 ${R + 16}" preserveAspectRatio="none"><polyline points="${line}" pathLength="1"/></svg>`, css: `height:${R + 16}px` }), ...cards),
      h("h2", {}, U.whatif), h("p", { class: "lead" }, U.whatifHint), h("div", { class: "grid four" }, ...others),
      h("h2", {}, U.caseHead), h("p", { class: "lead", css: "margin-bottom:16px" }, U.caseNote), h("div", { class: "grid one" }, caseCard(s.case)),
      h("div", { class: "row" }, btn(U.other, folders), btn(U.comicMine, () => comic(s, p), "btn alt"), btn(U.replay, () => replay(s.id + "_" + o), "btn alt"), btn(U.again, () => play(s, []), "btn alt"), btn(U.archive, () => gallery(0), "btn alt"))));
  }
  const caseCard = k => { const c = T.cases[k]; return h("article", { class: "case" }, h("span", { class: "lab" }, `${c.city}, ${c.year}`), h("h3", {}, c.title), h("p", {}, c.t), h("a", { href: c.url, target: "_blank", rel: "noopener" }, `${U.read} ${c.src}`)); };

  /* ---------- хронометраж: ойын емес, комикс-фильм (js/film.js) ---------- */
  // Таныстыру режимінде ашылмаған аяқталудың мысал жолы: шешімдері әртүрлі жолдың бірі
  const sample = (s, o) => { let best, top = -1; walk(s, [], p => { if (resolve(s, p) !== o) return; const ks = p.map(q => actAt(s, q).k), b = ks.filter(k => k === "bad").length, g = ks.filter(k => k === "grey").length; const v = o === "fall" ? b : o === "turn" ? -Math.abs(b - 2) * 2 - Math.abs(g - 1) : o === "scar" ? -Math.abs(g - 3) - b * 2 : -g - (o === "clean" && !p.some(q => actAt(s, q).need) ? .5 : 0); if (best === undefined || v > top) { best = p; top = v; } }); return best; };
  let demo = false;
  // Фильм мен комикс бір деректен құралады
  const reel = (s, p) => { const t = token, o = resolve(s, p); return { s, o, p, T, U, ui, h, btn, live, calm, tall, tone, roleOf, meters: n => meters(s, p.slice(0, n)), moodOf, dec: decisive(s, p), shut: n => { const x = reach(s, p.slice(0, n + 1)); return n < p.length - 1 ? reach(s, p.slice(0, n)).filter(o => !x.includes(o)) : []; }, saidBy, lines: n => s.nodes[p[n][0]].lines.filter(l => meets(l.when, s, p.slice(0, n))), act: n => actAt(s, p[n]), ends: endLines(s, p), future: future(s, p), alive: () => t === token }; };
  function replay(id) {
    screen("film-on"); const [sid, o] = id.split("_"), s = ST[sid]; SND.rain(0);
    FILM.run({ ...reel(s, db.routes[id] || sample(s, o)), end: () => gallery(0), again: () => replay(id) });
  }
  // Комикс: оқырман өз қарқынымен парақтайды, басқа жолды аяқталу батырмаларымен ашады
  function comic(s, p, page = 0) {
    screen("comic-on"); grade(60); SND.rain(0); SND.mood("mid"); go("plain", "mid"); let o = resolve(s, p), book; const mine = { [o]: p };
    // Телефон бетті өзі қайта жүктеп жіберсе, комикс дәл осы беттен ашылады
    const keep = i => { try { sessionStorage.comic = JSON.stringify([s.id, p, i]); } catch { /* сақтау рұқсатсыз */ } };
    // Комикстің соңында таңдалса, дәл осы жолға ең ұқсасы алынады: оқиға қай беттен бөлінсе, сол бет ашылады
    const close = x => { let best, top = -1; walk(s, [], q => { if (resolve(s, q) !== x) return; let k = 0; while (k < q.length && k < p.length && q[k][0] === p[k][0] && q[k][1] === p[k][1]) k++; if (k > top) { best = q; top = k; } }); return best; };
    const pick = (x, low) => { if (x === o) return; SND.fx("paper"); o = x; p = low && close(x) || mine[x] || db.routes[s.id + "_" + x] || sample(s, x); for (const b of ui.querySelectorAll(".comic .ends button")) b.classList.toggle("on", b.classList.contains(x)); const k = book.show(reel(s, p)); if (low) { book.go(k); toast(`${T.outcome[x]}. ${LANG.page(k + 1)}`); } keep(low ? k : 0); };
    const ends = low => h("div", { class: "ends" }, h("span", {}, U.comicEnd), ...OUT.map(x => h("button", { class: x + (x === o ? " on" : ""), onclick: () => pick(x, low) }, T.outcome[x])));
    book = FILM.read({ ...reel(s, p), at: keep, head: [h("h1", {}, s.title), h("p", { class: "lead" }, s.hero), h("p", { class: "lead" }, U.comicHint), ends(false)],
      foot: [ends(true), btn(U.play1, () => play(s, [])), btn(U.comic, shelf, "btn alt"), btn(U.home, menu, "btn alt")] }); if (page) book.go(page); keep(page);
  }
  function shelf() {
    screen("page-on"); grade(60); go("plain", "mid");
    ui.append(h("div", { class: "page" }, h("h1", {}, U.comicPick), h("p", { class: "lead" }, U.comicHint), h("div", { class: "grid", css: "margin-top:30px" }, ...T.stories.map((s, i) => h("button", { class: "file", css: `--i:${i}`, onclick: () => { SND.init(); SND.fx("paper"); const o = OUT.find(x => db.routes[s.id + "_" + x]); comic(s, o ? db.routes[s.id + "_" + o] : sample(s, "turn")); } },
      thumb(h("div", { class: "thumb" }), s.id + "1", 1), h("div", {}, h("h3", {}, s.title), h("span", { class: "lab" }, s.hero), h("p", {}, s.teaser)))))));
  }

  /* ---------- мәзір, мұрағат ---------- */
  const found = () => EIDS.filter(id => db.routes[id]).length;
  let lit = false;                       // алғашқы ашылуда бөлме қараңғы: шам бірінші басқанда жанады
  try { lit = !!sessionStorage.lit; sessionStorage.removeItem("lit"); } catch { /* сақтау рұқсатсыз */ }
  const langs = () => h("div", { class: "langs", role: "group" }, h("i", { html: ICON.globe }), ...LANG.all.map(([l, t, full]) => h("button", { lang: l, title: full, "aria-label": full, "aria-pressed": String(l === LANG.now), onclick: () => { if (l === LANG.now) return; if (lit) try { sessionStorage.lit = 1; } catch { /* сақтау рұқсатсыз */ } LANG.set(l); } }, t)));
  // QR-код: компьютерде бұрышта тұрады, телефонда тек белгісі көрінеді. Басқанда үлкейеді
  const qrCode = () => h("button", { class: "qr", "aria-label": LANG.tr("Ойынды телефоннан аш"), onclick: () => { SND.init(); SND.fx("paper"); qrBig(); } }, h("i", { html: QR.svg }), h("span", { html: ICON.qr }));
  function qrBig() {
    const back = document.activeElement, close = () => { over.replaceChildren(); back?.focus({ preventScroll: true }); }, b = btn(U.close, close);
    over.replaceChildren(h("div", { class: "zoom qr-full", role: "dialog", "aria-modal": "true", "aria-label": LANG.tr("Ойынды телефоннан аш") }, h("h3", {}, LANG.tr("Ойынды телефоннан аш")), h("i", { html: QR.svg }), h("p", { class: "lab" }, QR.url.replace(/^https:\/\/|\/$/g, "")), b));
    over.onclick = e => { if (e.target === over) close(); }; b.focus({ preventScroll: true });
  }
  function menu() {
    screen("menu-on"); grade(60); const v = go("menu", "mid"), c = db.cur, it = [], names = Object.fromEntries(T.stories.map(s => [STAGE.HERO[s.id], s]));
    if (c && ST[c.s]) it.push([U.resume, `${ST[c.s].title}, ${LANG.step(c.p.length + 1)}`, () => play(ST[c.s], c.p)]);
    it.push([U.stories, "", start], [U.comic, "", shelf], [U.endings, `${found()} / ${EIDS.length}`, () => gallery(0)], [U.evidence, `${LOOKS.filter(l => db.ev.includes(l.id)).length} / ${LOOKS.length}`, () => gallery(1)], [U.cases, "", () => gallery(2)], [U.credits, "", credits]);
    const tag = h("button", { class: "suspect" }); let on = 0, top = 0;
    // Телефонда кейіпкерлер өздігінен ауыспайды: оқырман жебемен не саусақпен сырғытып ауыстырады
    const hand = () => tall() || !document.documentElement.classList.contains("mouse"), turn = d => { SND.init(); SND.fx("paper"); spot((on + d + 6) % 6); };
    const flip = h("div", { class: "flip" }, h("button", { "aria-label": LANG.tr("Алдыңғы кейіпкер"), onclick: () => turn(-1) }, "‹"), h("button", { "aria-label": LANG.tr("Келесі кейіпкер"), onclick: () => turn(1) }, "›"));
    const spot = i => { on = i; const k = Object.keys(names)[i], s = names[k]; for (const [n, a] of Object.entries(v.act)) a.el.classList.toggle("lit", n === k); if (tall()) v.face(k, .5, .44, .9); else { v.wide(); }
      for (const a of Object.values(v.act)) a.el.classList.remove("dim"); tag.replaceChildren(h("span", { class: "lab" }, `№ ${i + 1}`), h("b", {}, s.title), h("span", {}, s.hero), h("em", {}, s.teaser)); tag.onclick = () => open(s); tag.classList.remove("in"); void tag.offsetWidth; tag.classList.add("in"); flip.hidden = !hand(); flip.style.bottom = (top = Math.max(top, ui.clientHeight - tag.offsetTop + 10)) + "px"; };
    const place = () => { const i = on; top = 0; for (let k = 0; k < 6; k++) spot(k); spot(i); }; // жебелер ең биік карточканың үстінде, бір орында тұрады
    const open = s => { SND.init(); SND.fx("paper"); play(s, []); };
    for (const [k, s] of Object.entries(names)) { const a = v.act[k]; if (a.el.querySelector("button")) continue; const b = h("button", { class: "hero-hit", tabindex: "-1", title: s.title, css: `left:${-a.h * .13}px;top:${-a.h}px;width:${a.h * .26}px;height:${a.h}px` }); b.onclick = () => { const i = Object.keys(names).indexOf(k); if (hand() && i !== on) turn(i - on); else open(s); }; b.onpointerenter = e => { if (e.pointerType === "mouse" && !hand() && document.body.classList.contains("menu-on")) { hold = 2; spot(Object.keys(names).indexOf(k)); } }; a.el.append(b); }
    let hold = 0; v.refit = place; const t = token, iv = setInterval(() => { if (t !== token) return clearInterval(iv); if (hand() || hold-- > 0 || !lit) return; hold = 0; spot((on + 1) % 6); }, 3400);
    ui.append(h("div", { class: "lampglow" }), h("div", { class: "menu" }, h("h1", {}, h("span", {}, U.title), h("b", {}, "1424")), h("p", { class: "sub" }, U.sub),
      h("ul", {}, ...it.map(([a, b, fn], i) => { const x = btn(a, fn, ""); x.append(h("span", { class: "lab" }, b)); return h("li", { css: `--i:${i}` }, x); }))), tag, flip, langs(), qrCode()); place();
    let sx = null, sy = 0; document.ontouchstart = e => { sx = t === token && lit ? e.touches[0].clientX : null; sy = e.touches[0].clientY; };
    document.ontouchend = e => { if (sx === null || t !== token) return; const p = e.changedTouches[0], dx = p.clientX - sx; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(p.clientY - sy) * 1.6) turn(dx < 0 ? 1 : -1); sx = null; };
    if (!lit) {
      document.body.classList.add("unlit");
      const on_ = () => { if (lit) return; lit = true; SND.init(); SND.fx("click"); setTimeout(() => SND.fx("stamp"), 260); document.body.classList.remove("unlit"); document.body.classList.add("ignite"); sp.classList.add("bye"); setTimeout(() => { sp.remove(); document.body.classList.remove("ignite"); }, 1300); removeEventListener("keydown", on_); };
      const sp = h("button", { class: "splash", onclick: on_ }, h("b", {}, "1424"), h("span", {}, U.splash)); ui.append(sp); addEventListener("keydown", on_);
    }
  }
  let file = 0;                          // айғақтар мұрағатындағы ашық папка
  function gallery(tab) {
    screen("page-on"); grade(60); go("plain", "mid"); const names = [U.endings, U.evidence, U.cases];
    const body = [
      () => [...T.stories.flatMap(s => [h("h2", {}, s.title), h("div", { class: "grid five" }, ...OUT.map(o => { const id = s.id + "_" + o, e = s.ends[o], ok = demo || db.routes[id];
        return h("article", { class: "end" + (ok ? "" : " lock") }, thumb(h("div", { class: "thumb" }), id), h("div", {}, h("h3", {}, ok ? e.title : U.locked), h("span", { class: "badge " + o }, T.outcome[o]), ok ? h("div", { class: "two" }, btn(U.comic, () => comic(s, db.routes[id] || sample(s, o))), btn(U.replay, () => replay(id), "btn alt")) : null)); }))]),
        h("div", { class: "row" }, btn(demo ? U.demoOff : U.demoOn, () => { demo = !demo; gallery(0); }, "btn alt"))],
      () => [h("p", { class: "lead" }, U.evHint), h("div", { class: "files", role: "tablist" }, ...T.stories.map((s, i) => { const A = LOOKS.filter(l => l.s === s), k = A.filter(l => demo || db.ev.includes(l.id)).length;
        const b = h("button", { class: "fold", role: "tab", "aria-selected": String(i === file), onclick: () => { SND.fx("paper"); file = i; const y = $(".page").scrollTop; gallery(1); $(".page").scrollTop = y; } }, thumb(h("div", { class: "thumb" }), s.id + "1", 1), h("b", {}, s.title), h("span", {}, `${k} / ${A.length}`)); b.style.setProperty("--p", k / A.length); return b; })),
        h("h2", {}, T.stories[file].title), h("p", { class: "lead" }, T.stories[file].hero), h("div", { class: "grid ev5" }, ...LOOKS.filter(l => l.s === T.stories[file]).map(({ id, it, s, c, n, i }) => { const ok = demo || db.ev.includes(id); return h("article", { class: "ev" + (ok ? "" : " lock") }, h("div", { class: "exhibit", html: ok ? STAGE.icon(it.o, s.id, n, i) : "<b>?</b>" }), h("div", {}, h("h3", { css: "font-weight:400" }, ok ? it.name : U.notFound), h("p", {}, ok ? it.t : c.place))); }))],
      () => [h("div", { class: "grid" }, ...T.stories.map(s => h("div", {}, h("p", { class: "lab", css: "margin-bottom:8px" }, s.title), caseCard(s.case))))]
    ][tab]();
    ui.append(h("div", { class: "page" }, h("h1", {}, U.archive), h("div", { class: "tabs", role: "tablist" }, ...names.map((n, i) => h("button", { role: "tab", "aria-selected": String(i === tab), onclick: () => { SND.fx("paper"); gallery(i); } }, n))), ...body));
  }
  function credits() { screen("page-on"); go("plain", "mid"); ui.append(h("div", { class: "page credits" }, h("h1", {}, U.credits), ...T.credits.map(t => h("p", {}, t)), h("div", { class: "row" }, btn(U.home, menu)))); }

  /* ---------- басқару ---------- */
  $("#b-home").textContent = U.home; $("#b-chat").textContent = U.chat; $("#b-chat").onclick = () => { SND.init(); SND.fx("paper"); chatSet(!chatOn); }; 
  $("#b-home").onclick = () => { SND.init(); SND.fx("click"); menu(); };
  const face = (b, icon, name) => { b.innerHTML = ICON[icon]; b.title = name; b.setAttribute("aria-label", name); }, full = () => face($("#b-full"), document.fullscreenElement ? "shrink" : "grow", U.full);
  face($("#b-snd"), "on", U.soundOn); full(); document.addEventListener("fullscreenchange", full);
  $("#b-snd").onclick = () => { SND.init(); const on = SND.toggle(); face($("#b-snd"), on ? "on" : "off", on ? U.soundOn : U.soundOff); };
  if (!document.fullscreenEnabled) $("#b-full").hidden = true;
  $("#b-full").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  addEventListener("pointerdown", () => SND.init(), { once: true });
  // Телефондағы «артқа» батырмасы сайттан шығармайды: алдымен ашық терезені жабады, сосын мәзірге қайтарады
  const hook = () => { try { history.pushState({ is: 1 }, ""); } catch { /* кейбір браузер файлдан ашқанда рұқсат бермейді */ } };
  addEventListener("pointerdown", hook, { once: true });
  addEventListener("popstate", () => {
    if (over.firstChild) over.querySelector("button.btn").click(); else if (document.body.classList.contains("chat-on") && !docked()) chatSet(false);
    else if (!document.body.classList.contains("menu-on")) menu(); else return addEventListener("pointerdown", hook, { once: true });
    hook();
  });
  let dial = "";
  addEventListener("keydown", e => {
    if (e.key === "Escape" && over.firstChild) return over.querySelector("button.btn").click();
    if (e.key === "Escape" && document.body.classList.contains("chat-on")) return chatSet(false);
    if (over.firstChild) return;
    if (document.body.classList.contains("film-on")) { if (e.key === " " || e.key === "ArrowRight") { e.preventDefault(); FILM.next(); } else if (e.key === "Escape") menu(); return; }
    const btns = ui.querySelectorAll("button.act");
    if (btns.length && btns[+e.key - 1]) return btns[+e.key - 1].click();
    if ((e.key === " " || e.key === "Enter") && advance && !e.target.closest("button") && !e.target.closest("#chat")) { e.preventDefault(); SND.init(); return advance(); }
    if (document.body.classList.contains("menu-on") && /^\d$/.test(e.key)) { dial = (dial + e.key).slice(-4); if (dial === "1424") { SND.init(); SND.fx("item"); toast(U.egg); } }
  });
  document.addEventListener("animationend", e => { if (e.animationName === "shake") document.body.classList.remove("shake"); });

  // Комикс оқып отырғанда бет қайта жүктелсе, сол жерден жалғасады; екі реттен артық қайталанса, мәзір ашылады
  const resume = () => {
    try { const [id, p, i] = JSON.parse(sessionStorage.comic), n = +sessionStorage.again || 0; sessionStorage.again = n + 1; setTimeout(() => sessionStorage.removeItem("again"), 8000); if (n < 2 && ST[id]) { lit = true; return comic(ST[id], p, i); } } catch { /* комикс ашылмаған */ }
    menu();
  };
  STAGE.preload().then(resume);
})();
