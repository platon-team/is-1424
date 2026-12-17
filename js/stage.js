/* Сахналардың қойылымы: фон, кейіпкерлердің орны, заттар, камера. Мәтін story.js ішінде, мұнда тек көрініс.
   Координат: 1600×900. Кейіпкер үшін y – табаны; бойы тереңдікке қарай өзі есептеледі. */
(() => {
  // h – көкжиек биіктігі, f – адам бойының еселігі, c – кейіпкерге түсетін жарық
  const BG = {
    corridor: { h: 400, f: 1.6, c: "" }, kitchen: { h: 330, f: 1.3, c: "brightness(.93) sepia(.1)" }, office: { h: 400, f: 1.55, c: "" },
    night: { h: 400, f: 1.45, c: "brightness(.84) saturate(.9)" }, class: { h: 400, f: 1.5, c: "" }, ruin: { h: 400, f: 1.5, c: "brightness(.94) saturate(.9)" },
    restaurant: { h: 380, f: 1.5, c: "brightness(.88) sepia(.12)" }, police: { h: 380, f: 1.55, c: "" }, road: { h: 415, f: 1.22, c: "brightness(.8) saturate(.85)" },
    parking: { h: 440, f: 1.32, c: "" }, yard: { h: 520, f: 1.1, c: "brightness(1.04)" }, archive: { h: 470, f: 1.35, c: "brightness(.94)" },
    cafe: { h: 400, f: 1.5, c: "" }, stop: { h: 430, f: 1.42, c: "brightness(.84) saturate(.88)" }, court: { h: 400, f: 1.45, c: "brightness(.98)" }, board: { h: 470, f: 1.5, c: "brightness(.94)" },
    city: { h: 470, f: 1, c: "brightness(.96)" }, cell: { h: 330, f: 1.3, c: "saturate(.72) brightness(.94)" }, flat: { h: 400, f: 1.43, c: "saturate(.85)" }
  };
  /* Қойылым: әр фонның дайын орындары бар. me – бас кейіпкер, a/b – басқалары, p – айғақ жататын жерлер.
     Орындар айғақ пен адам бірін-бірі жаппайтындай таңдалған. Кейіпкер: [x, y, айна, қайдан кіреді], айғақ: [x, y, биіктігі, бұрылуы] */
  const T = {
    corridor: { me: [1080, 1060, 1], a: [680, 900, 0, "d"], b: [880, 860, 0, "d"], p: { wall: [1465, 255, 220, 2], left: [345, 330, 170, -2], bench: [1385, 560, 130, -8] } },
    kitchen: { me: [300, 1010, 0, "l"], a: [720, 850], p: { table: [1290, 548, 125, 10], near: [1120, 540, 115, -8], wall: [1185, 270, 145, 0] } },
    office: { me: [400, 1050, 0, "l"], a: [960, 850, 1], p: { desk: [1250, 495, 130, 8], far: [1400, 490, 110, -6], wall: [1440, 205, 150, 0] } },
    night: { me: [680, 1040], a: [1140, 860, 1, "r"], p: { desk: [235, 495, 125, -8], lap: [400, 490, 105, 10], wall: [405, 335, 150, 2] } },
    class: { me: [620, 1060], a: [1470, 890, 1], b: [1180, 840], p: { board: [960, 325, 170, 2], board2: [1225, 325, 145, -3], desk: ["bg:class:250,700,2.4", 270, 700, 130, 0] } },
    cafe: { me: [330, 1050, 0, "l"], a: [760, 910, 1], p: { table: [1290, 590, 130, 10], board: [1414, 255, 200, 2] } },
    stop: { me: [400, 1060, 0, "l"], a: [860, 930, 1], p: { panel: [1228, 455, 185, 0], bench: [1450, 610, 120, -10] } },
    police: { me: [330, 1040], a: [1330, 860, 1, "r"], b: [640, 1000, 0, "l"], p: { board: [1095, 225, 160, 0], desk: [960, 525, 110, 10] } },
    court: { me: [500, 1050], a: [1020, 860, 1, "r"], p: { tv: [1381, 296, 112, 3] } },
    restaurant: { me: [330, 1040, 0, "l"], a: [1180, 870, 1], p: { table: [905, 505, 115, 14], near: [690, 500, 110, -20] } },
    ruin: { me: [620, 1090], a: [1110, 890, 1, "r"], p: { desk: ["bg:ruin:300,740,2.3", 290, 740, 170, 0] } },
    yard: { me: [410, 1190], a: [1130, 1120, 1, "r"], p: { crack: ["bg:yard:790,500,3", 785, 500, 230, 0], low: [665, 650, 115, -9] } },
    parking: { me: [880, 1080, 1], a: [540, 930, 0, "l"], p: { hood: [1170, 478, 110, 14] } },
    road: { me: [1170, 1070, 1], a: [830, 900, 0, "d"], b: [330, 1010, 0, "l"], p: { cam: [890, 545, 66, 0], phone: [330, 450, 84, -60] } }
  };
  // Көрініс: "фон(-flip) бас_кейіпкердің_қалпы | аты=сурет ... | айғақ=орны ..."
  const D = {
    grant: { 1: "corridor calm | Ерлан=yerlan | poster=wall list=left", "2a": "kitchen base | Анасы=mother | cert=table photo=wall", "2b": "cafe calm | Ерлан=yerlan_calm | list=table", "2m": "class calm | Тимур=timur | cert=board", "3a": "office calm | Маман=clerk | folder=desk", "3b": "office worry | Меңгеруші=manager | cert=desk",
      "4a": "stop calm | Ерлан=yerlan | phone=panel", "4b": "corridor- worry | Дана=dana_calm | list=wall", "5a": "police calm | Тергеуші=investigator | photo:envelope=desk", "5b": "stop phone | Ерлан=yerlan_calm | phone=bench" },
    check: { 1: "office- base | Директор=director | cert=desk candy=far", "2a": "corridor calm | Оқытушы=teacher | list=wall", "2b": "office- worry | Директор=director | candy=desk cert=far", "2m": "corridor- calm | Айгерім=aigerim | fire=wall", "3a": "office calm | Тексеруші=inspector | watch=desk", "3b": "restaurant calm | Тексеруші=inspector | watch=table phone=near",
      "4a": "office- calm | Директор=director | cert=desk", "4b": "office- base | Директор=director | cert=desk", "5a": "police calm | Тергеуші=investigator | usb=desk", "5b": "night- phone | Директор=director | usb=desk" },
    paper: { 1: "night base | Құрылтайшы=founder | list=desk drawing=wall", "2a": "office calm | Құрылтайшы=founder | cert=desk", "2b": "kitchen calm | Қызы=daughter | drawing=wall envelope=table", "2m": "night- calm | Ерасыл=erasyl | folder=desk", "3a": "corridor calm | Ата-ана=teacher | list=wall", "3b": "office worry | Құрылтайшы=founder | crack:room=desk",
      "4a": "night- calm | Құрылтайшы=founder | usb=desk", "4b": "night worry | Құрылтайшы=founder | folder=desk", "5a": "police calm | Тергеуші=investigator | photo:room=desk", "5b": "class worry | Құрылтайшы=founder Комиссия_мүшесі=member | desk=desk" },
    road: { 1: "road base | Полицей=police Нұрлан=nurlan | camera=cam phone=phone", "2a": "parking phone | Нұрлан=nurlan | cert=hood", "2b": "police calm | Тергеуші=investigator Нұрлан=nurlan | camera=desk", "2m": "cafe calm | Данияр=daniyar | cert=table", "3a": "office calm | Жұмыс_беруші=boss | cert=desk", "3b": "stop worry | Нұрлан=nurlan | phone=panel",
      "4a": "corridor- calm | Полицей=police | officer=wall", "4b": "kitchen worry | Анасы=mother | phone=table photo=wall", "5a": "court worry | Прокурор=investigator | camera:video=tv", "5b": "police worry | Тергеуші=investigator Нұрлан=nurlan | officer=board", "5c": "court calm | Прокурор=investigator | list=tv" },
    promise: { 1: "class base | Ата-ана=father | list=board drawing:school=board2", "2a": "class calm | Әли=ali | folder=board", "2b": "kitchen- calm | Құрбысы=friend | phone=table", "2m": "corridor- calm | Аида=aida | folder=bench", "3a": "class base | Ата-ана=father | cert=board", "3b": "corridor worry | Екінші_ата-ана=teacher | list=wall",
      "4a": "kitchen- base | Құрбысы=friend | poster:ad=table", "4b": "stop phone | Құрбысы=friend | envelope=bench", "5a": "corridor- calm | Әли=ali Ата-ана=father | cert=bench", "5b": "corridor- worry | Әли=ali Ата-ана=father | cert=bench" },
    roof: { 1: "yard base | Мердігер=contractor | crack=crack drawing:school=low", "2a": "office calm | Бастық=boss | cert=desk", "2b": "restaurant calm | Мердігер=contractor | list=table", "2m": "corridor calm | Бауыржан=baurzhan | photo:crack=bench", "3a": "class calm | Аружан=aruzhan | desk=desk", "3b": "night phone | Бастық=boss Аружан=aruzhan@class | phone=desk",
      "4a": "ruin worry | Бастық=boss | bg=desk", "4b": "ruin worry | Аружан=aruzhan | bg=desk", "5a": "police base | Тергеуші=investigator | photo:ruinpic=desk", "5b": "night- phone | Бастық=boss | drawing:school=desk" }
  };
  const S = {
    menu: { bg: "board", who: [["sanzhar", "sanzhar_calm", 760, 862], ["dana", "dana_calm", 905, 905], ["aidos", "aidos_calm", 1050, 862], ["yerlan", "yerlan_calm", 1195, 905], ["madina", "madina_calm", 1335, 862], ["arman", "arman_calm", 1475, 905]] },
    plain: { bg: "board", who: [] },
    prologue: { bg: "archive", who: [["Тергеуші", "investigator", 1220, 1080, 1, "r"]] },

    grant_clean: { bg: "corridor", who: [["Анасы", "mother", 660, 910], ["me", "sanzhar_calm", 1010, 980, 1]] },
    grant_closed: { bg: "kitchen", flip: 1, who: [["Анасы", "mother", 880, 850], ["me", "sanzhar_calm", 1250, 980, 1]] },
    check_closed: { bg: "class", who: [["me", "dana_calm", 700, 1030], ["Оқытушы", "teacher", 0, 0, 0, "i", "corridor"]] },
    paper_closed: { bg: "class", flip: 1, who: [["me", "aidos_calm", 440, 960], ["Қызы", "daughter", 730, 920, 1]] },
    road_closed: { bg: "kitchen", who: [["Анасы", "mother", 760, 850], ["me", "yerlan_calm", 370, 980, 0, "l"]] },
    promise_closed: { bg: "kitchen", flip: 1, who: [["me", "madina_calm", 1200, 980, 1], ["Әли", "ali", 860, 860]] },
    roof_closed: { bg: "class", flip: 1, who: [["me", "arman_calm", 420, 970], ["Аружан", "aruzhan", 740, 920, 1]] },
    grant_turn: { bg: "kitchen", who: [["Анасы", "mother", 760, 850], ["me", "sanzhar_sit", 380, 960]] },
    grant_scar: { bg: "police", who: [["me", "sanzhar_sit", 440, 1030], ["Тергеуші", "investigator", 1270, 850, 1, "r"]] },
    grant_fall: { bg: "cell", who: [["me", "sanzhar_sit", 760, 950], ["Анасы", "mother", 0, 0, 0, "i", "kitchen"]] },
    check_clean: { bg: "office", flip: 1, who: [["me", "dana_calm", 820, 980], ["Оқытушы", "teacher", 1160, 900, 1, "r"]] },
    check_turn: { bg: "corridor", who: [["me", "dana_calm", 1040, 990, 1], ["Оқытушы", "teacher", 700, 900, 0, "d"]] },
    check_scar: { bg: "corridor", flip: 1, who: [["me", "dana_sit", 1030, 960], ["Оқытушы", "teacher", 560, 860, 0, "d"]] },
    check_fall: { bg: "court", who: [["me", "dana_worry", 620, 1000], ["Директор", "director", 1120, 860, 1]] },
    paper_clean: { bg: "class", who: [["me", "aidos_calm", 1200, 920], ["Қызы", "daughter", 960, 900]] },
    paper_turn: { bg: "kitchen", who: [["me", "aidos_calm", 420, 980], ["Қызы", "daughter", 760, 870]] },
    paper_scar: { bg: "flat", who: [["me", "aidos_sit", 960, 900], ["Қызы", "daughter", 700, 850]] },
    paper_fall: { bg: "cell", who: [["me", "aidos_sit", 760, 950]], add: [["drawing", 1080, 700, 110, 12]] },
    road_clean: { bg: "kitchen", who: [["Анасы", "mother", 720, 850], ["me", "yerlan_calm", 330, 980, 0, "l"]] },
    road_turn: { bg: "kitchen", flip: 1, who: [["Анасы", "mother", 880, 850], ["me", "yerlan_sit", 1230, 960, 1]] },
    road_scar: { bg: "office", who: [["Жұмыс беруші", "boss", 1010, 850, 1], ["me", "yerlan_sit", 470, 980]] },
    road_fall: { bg: "court", who: [["me", "yerlan_worry", 700, 1000]] },
    promise_clean: { bg: "class", who: [["me", "madina_calm", 1220, 930], ["Әли", "ali", 960, 920]] },
    promise_turn: { bg: "class", who: [["me", "madina", 700, 1020], ["Әли", "ali", 1060, 920, 1]] },
    promise_scar: { bg: "city", who: [["me", "madina_phone", 470, 1010], ["Ата-ана", "father", 0, 0, 0, "i", "class"]] },
    promise_fall: { bg: "court", who: [["me", "madina_sit", 640, 1000]] },
    roof_clean: { bg: "class", who: [["me", "arman_calm", 1230, 940], ["Аружан", "aruzhan", 960, 910]] },
    roof_turn: { bg: "yard", who: [["me", "arman", 1010, 1110, 1], ["Аружан", "aruzhan", 620, 1080]] },
    roof_scar: { bg: "office", who: [["me", "arman_worry", 620, 1000], ["Аружан", "aruzhan", 1000, 880, 1, "r"]] },
    roof_fall: { bg: "cell", who: [["me", "arman_sit", 760, 950]], add: [["school", 1080, 700, 110, 12]] }
  };
  const SZ = window.SIZE, HERO = { grant: "sanzhar", check: "dana", paper: "aidos", road: "yerlan", promise: "madina", roof: "arman" };
  for (const sid in D) for (const n in D[sid]) {
    const [head, who, look] = D[sid][n].split("|").map(x => x.trim()), [room, pose] = head.split(" "), flip = room.endsWith("-") ? 1 : 0, b = room.replace("-", ""), t = T[b];
    const mir = ([x, y, f = 0, from]) => [flip ? 1600 - x : x, y, flip ? 1 - f : f, from === "l" && flip ? "r" : from === "r" && flip ? "l" : from];
    const me = HERO[sid] + (pose === "base" ? "" : "_" + pose);
    S[sid + n] = { bg: b, flip, who: [["me", me, ...mir(t.me)], ...who.split(" ").map((w, i) => { const [name, img] = w.split("="), [im, inset] = img.split("@"); return inset ? [name.replace("_", " "), im, 0, 0, 0, "i", inset] : [name.replace("_", " "), im, ...mir(t[i ? "b" : "a"])]; })],
      look: look.split(" ").map(w => { const [o, at] = w.split("="), q = t.p[at], im = o.split(":").pop(); if (q.length === 5) return [...q]; return [im, flip ? 1600 - q[0] : q[0], q[1], q[2], q[3] * (flip ? -1 : 1)]; }) };
  }
  S.grant2m.who[1].splice(2, 3, 1200, 880, 1);
  for (const k in S) for (const w of S[k].who) w[0] = LANG.tr(w[0]); // аты таңдалған тілде
  const file = p => window.FILES ? FILES(p) : p, bg = n => file(`assets/bg/${n}.jpg`), face = n => file(`assets/actors/${n}.webp`), pic = o => o.startsWith("bg:") ? null : file(`assets/prop/${o}.webp`);
  const el = (c, css, html = "") => { const e = document.createElement("div"); e.className = c; if (css) e.style.cssText = css; e.innerHTML = html; return e; };
  const layer = (w, d, cls = "") => { const e = el("ly " + cls); e.d = d; w.append(e); return e; };

  /* Камерасы бар көрініс: ойынның сахнасы да, комикс кадры да, галереядағы кішкентай сурет те осы */
  class View {
    constructor(box, id, o = {}) {
      const s = S[id], b = BG[s.bg]; Object.assign(this, { box, id, s, b, o, act: {}, cam: [800, 450, 1], to: [800, 450, 1], ease: .045 });
      this.el = el("view"); const back = layer(this.el, 1, "bk");
      if (o.flat) this.soft = back; else { back.innerHTML = `<img src="${bg(s.bg)}" alt="" class="${s.flip ? "fl" : ""}"><img src="${bg(s.bg + "_b")}" alt="" class="soft ${s.flip ? "fl" : ""}">`;
      this.soft = back.lastChild; }
      const add = [...(s.look || []), ...(s.add || [])];
      if (add.length && !o.bare) this.items = add; if (this.items && !o.flat) { const p = this.pr = layer(this.el, 1, "pr"); this.props = add.map(([n, x, y, h, r]) => { const z = SZ["p_" + n] || [1, 1], w = h * z[0] / z[1]; const e = el("pp" + (pic(n) ? "" : " hot"), `left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;--r:${r}deg`, pic(n) ? `<img src="${pic(n)}" alt="">` : ""); p.append(e); return e; }); }
      for (const [who, img, x, y, flip, from, room] of [...s.who].sort((p, q) => p[3] - q[3])) {
        if (o.only && !o.only.includes(who)) continue;
        if (from === "i") { this.act[who] = { who, inset: [img, room], x: 800, y: 900, h: 600, d: 1 }; continue; }
        const full = Math.min((y - b.h) * b.f, y - 72), d = 1 + Math.max(0, y - 760) / 2600, l = layer(this.el, d), a = el("ac", `left:${x}px;top:${y}px;filter:${b.c || "none"};--dl:${-(x % 37) / 10}s`);
        l.append(a); this.act[who] = { who, el: a, l, x, y, d, flip, full, from }; this.pose(who, img);
        if (o.enter && from) a.classList.add("off", "from-" + from);
      }
      if (!o.flat) box.append(this.el); this.size(); if (!o.w) new ResizeObserver(() => { this.size(); this.to = this.clamp(this.to); }).observe(box);
    }
    pose(who, img) {
      const a = this.act[who]; if (!a || a.inset || a.img === img) return; a.img = img;
      const [w, h, u] = SZ[img], H = a.h = a.full * u, W = H * w / h; if (this.o.flat) return;
      a.el.innerHTML = `<i style="width:${W * .95}px;left:${-W * .475}px;height:${W * .2}px;top:${-W * .11}px"></i><img src="${face(img)}" alt="" style="width:${W}px;height:${H}px;left:${-W / 2}px;top:${-H}px;--f:${a.flip ? -1 : 1}">`;
    }
    size() { this.W = this.o.w || this.box.clientWidth || innerWidth; this.H = this.o.h || this.box.clientHeight || innerHeight; this.k = Math.max(this.W / 1600, this.H / 900) * 1.035; }
    // Камера шегі: фонның шеті көрінбейді (pad – экранның төменгі жағын жауып тұрған карточканың биіктігі)
    clamp([x, y, z]) { const w = this.W / 2 / (this.k * z) + 14, h = this.H / 2 / (this.k * z) + 8; return [Math.max(w, Math.min(1600 - w, x)), Math.max(h, Math.min(900 - h + (this.pad || 0) / (this.k * z), y)), z]; }
    look(x, y, z, jump, sharp) { this.to = this.clamp([x, y, z]); const b = sharp ? 0 : Math.max(0, Math.min(.92, (z - 1.12) * 2.4)); this.blur = b; this.soft.style.opacity = b; if (this.pr) this.pr.style.opacity = Math.max(0, 1 - b * 1.4); if (jump) this.cam = [...this.to]; return this; }
    wide(jump, z = 1) {
      const all = Object.values(this.act).filter(a => a.el), on = all.filter(a => !a.el.classList.contains("off")), A = on.length ? on : all.filter(a => a.who === "me"); for (const a of all) a.el.classList.remove("dim"); let x = 800;
      // Тік экранға сахнаның бір бөлігі ғана сыяды: екі адам сыйса – екеуі, әйтпесе бас кейіпкер
      if (!this.o.w && this.W < this.H * .8 && A.length) { const X = A.map(a => a.x), lo = Math.min(...X), hi = Math.max(...X), half = this.W / 2 / (this.k * z); x = hi - lo < half * 1.15 ? (lo + hi) / 2 : (this.act.me?.el ? this.act.me : A[0]).x; }
      const me = A.find(a => a.x === x) || (!this.o.w && this.W < this.H * .8 && A.length ? A[0] : null), y = me && this.pad ? Math.max(450, me.y - me.h * .9 + .12 * this.H / (this.k * z)) : this.headroom(A, z);
      return this.look(x, y, z, jump);
    }
    // Аласа терезеде сахнаның үсті қиылады: камера бастар көрінгенше көтеріледі, бірақ төмендегі айғақты жасырмайды
    headroom(A, z) {
      if (this.o.w || !A.length) return 450; const k = this.k * z, top = Math.min(...A.map(a => a.y - a.h)), low = Math.max(0, ...(this.s.look || []).map(l => l[2] + (pic(l[0]) ? l[3] / 2 : -l[3] / 5)));
      return Math.min(450, Math.max(top + (this.H / 2 - Math.min(62, this.H * .11)) / k, low - (this.H / 2 - Math.min(120, this.H * .2)) / k));
    }
    // Кейіпкердің басын экранның (ax, ay) нүктесіне әкелу; vis – бойының қанша бөлігі көрінеді
    face(who, ax, ay, vis, jump) {
      const a = this.act[who]; if (!a || a.inset) return this.wide(jump);
      const sit = /_sit$/.test(a.img), S_ = this.H / (a.full * vis), z = Math.max(1, Math.min(this.o.max || 2.3, S_ / this.k)), s = this.k * (1 + (z - 1) * a.d), hy = a.y - a.h * (sit ? .84 : .9);
      for (const b of Object.values(this.act)) b.el?.classList.toggle("dim", b !== a);
      this.look(800 + (a.x - 800 - (ax - .5) * this.W / s) / a.d, 450 + (hy - 450 - (ay - .5) * this.H / s) / a.d, z, jump); return this;
    }
    at(a, c = this.to) { const s = this.k * (1 + (c[2] - 1) * a.d), hy = a.y - a.h * .9; return [this.W / 2 + (a.x - 800 - (c[0] - 800) * a.d) * s, this.H / 2 + (hy - 450 - (c[1] - 450) * a.d) * s, s]; }
    enter(who) { const a = this.act[who]; a?.el?.classList.remove("off"); }
    leave(who) { const a = this.act[who]; a?.el?.classList.add("off"); }
    draw(t = 0, mx = 0, my = 0, calm) {
      const now = performance.now(), dt = Math.min(.2, (now - (this.last || now - 16)) / 1000); this.last = now;
      const e = 1 - (1 - this.ease) ** (dt * 60); // уақытқа тәуелді: баяу компьютерде де камера үлгереді
      for (let i = 0; i < 3; i++) this.cam[i] += (this.to[i] - this.cam[i]) * e;
      const [x, y, z] = this.cam, dx = calm ? 0 : Math.sin(t * .31) * 5 + mx * 26, dy = calm ? 0 : Math.cos(t * .23) * 3 + my * 12;
      for (const l of this.el.children) {
        const s = this.k * (1 + (z - 1) * l.d), q = (l.d - 1) * 2 + .35;
        l.style.transform = `translate(${this.W / 2 + (-800 - (x - 800) * l.d) * s - dx * q * this.k}px,${this.H / 2 + (-450 - (y - 450) * l.d) * s - dy * q * this.k}px) scale(${s})`;
      }
    }
  }

  /* Көріністі бір суретке салу. Телефонда комикс кадрлары осылай шығады: ондаған қабаттың орнына бір шағын canvas,
     сондықтан жад аз кетеді де, айфон бетті қайта жүктемейді. */
  const pics = new Map(); let turn = Promise.resolve();
  const load = u => { const had = pics.get(u); if (had) { pics.delete(u); pics.set(u, had); return had; } const p = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; }); pics.set(u, p); p.catch(() => pics.delete(u)); while (pics.size > 6) pics.delete(pics.keys().next().value); return p; };
  // CSS сүзгілерінің матрицасы: Safari canvas-та filter қолдамайды, түсті өзіміз есептейміз
  const mul = (a, b) => a.map((_, i) => { const r = i / 4 | 0, c = i % 4; return a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0); });
  const matrix = css => [...css.matchAll(/(\w+)\(([\d.]+)\)/g)].reduce((m, [, f, t]) => { const v = +t, w = 1 - v;
    return mul(f === "brightness" ? [v, 0, 0, 0, 0, v, 0, 0, 0, 0, v, 0] : f === "contrast" ? [v, 0, 0, w * 127.5, 0, v, 0, w * 127.5, 0, 0, v, w * 127.5]
      : f === "saturate" ? [.213 + .787 * v, .715 * w, .072 * w, 0, .213 * w, .715 + .285 * v, .072 * w, 0, .213 * w, .715 * w, .072 + .928 * v, 0]
      : [.393 + .607 * w, .769 - .769 * w, .189 - .189 * w, 0, .349 - .349 * w, .686 + .314 * w, .168 - .168 * w, 0, .272 - .272 * w, .534 - .534 * w, .131 + .869 * w, 0], m); }, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]);
  const recolor = (c, css) => {
    const g = c.getContext("2d"), d = g.getImageData(0, 0, c.width, c.height), p = d.data, m = matrix(css);
    for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const r = p[i], q = p[i + 1], b = p[i + 2]; p[i] = m[0] * r + m[1] * q + m[2] * b + m[3]; p[i + 1] = m[4] * r + m[5] * q + m[6] * b + m[7]; p[i + 2] = m[8] * r + m[9] * q + m[10] * b + m[11]; }
    g.putImageData(d, 0, 0);
  };
  const free = c => { c.width = c.height = 0; };
  const sheet = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  async function draw(v, c, px, tone) {
    const { s, b, W, H, k } = v, [x, y, z] = v.cam, w = Math.round(W * px), h = Math.round(H * px), soft = v.blur || 0, g0 = sheet(w, h), g = g0.getContext("2d"), acts = Object.values(v.act).filter(a => a.el && !a.el.classList.contains("off")).map(a => ({ ...a, dim: a.el.classList.contains("dim") }));
    const cam = (g, d) => { const q = k * (1 + (z - 1) * d); g.setTransform(q * px, 0, 0, q * px, (W / 2 + (-800 - (x - 800) * d) * q) * px, (H / 2 + (-450 - (y - 450) * d) * q) * px); };
    const put = (g, i, X, Y, A, B, flip) => { g.save(); if (flip) { g.translate(X * 2 + A, 0); g.scale(-1, 1); } g.drawImage(i, X, Y, A, B); g.restore(); };
    g.imageSmoothingQuality = "high"; cam(g, 1); if (soft < .9) put(g, await load(bg(s.bg)), 0, 0, 1600, 900, s.flip);
    if (soft) { const i = await load(bg(s.bg + "_b")); g.globalAlpha = soft; put(g, i, 0, 0, 1600, 900, s.flip); }
    const pr = Math.max(0, 1 - soft * 1.4);
    if (pr) for (const [n, X, Y, T, r] of v.items || []) { if (!pic(n)) continue; const q = SZ["p_" + n] || [1, 1], A = T * q[0] / q[1], i = await load(pic(n)); g.save(); g.globalAlpha = pr; g.translate(X, Y); g.rotate(r * Math.PI / 180); g.shadowColor = "rgba(8,12,14,.5)"; g.shadowBlur = 8 * k * px; g.shadowOffsetY = 4 * k * px; g.drawImage(i, -A / 2, -T / 2, A, T); g.restore(); }
    g.globalAlpha = 1;
    // Кейіпкерлердің реңі бөлек: әрқайсысы жеке парақта боялып, сурет үстіне түседі
    for (const a of acts) {
      const i = await load(face(a.img)), [iw, ih] = SZ[a.img], B = a.h, A = B * iw / ih, css = (a.dim ? "brightness(.62) saturate(.8) " : "") + (b.c || ""), t = css ? sheet(w, h) : g0, q = t.getContext("2d");
      q.imageSmoothingQuality = "high"; cam(q, a.d); q.save(); q.translate(a.x, a.y - A * .01); q.scale(A * .475, A * .1); const f = q.createRadialGradient(0, 0, 0, 0, 0, 1); f.addColorStop(0, "rgba(8,12,14,.6)"); f.addColorStop(.96, "rgba(8,12,14,0)"); q.fillStyle = f; q.fillRect(-1, -1, 2, 2); q.restore();
      put(q, i, a.x - A / 2, a.y - B, A, B, a.flip); if (t !== g0) { recolor(t, css); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(t, 0, 0); free(t); }
    }
    if (tone) recolor(g0, tone); if (c.dead) return free(g0);
    // Дайын кадр – кәдімгі сурет: canvas айфонда жеке қабат болып, үстіндегінің бәрін де қабатқа айналдырады
    const url = await new Promise(r => { try { g0.toBlob(r, "image/jpeg", .9); } catch { r(null); } }).then(u => u && URL.createObjectURL(u)); if (!url) { g0.className = "flat"; c.replaceWith(g0); return; }
    free(g0); if (c.dead) return URL.revokeObjectURL(url); c.src = url; await c.decode?.().catch(() => {});
  }
  // Кадрлар кезекпен салынады: бір мезетте бір ғана үлкен сурет ашылады
  const paint = (v, c, px, tone) => turn = turn.then(() => c.dead || draw(v, c, px, tone)).catch(e => console.warn("кадр:", e.message || "сурет жүктелмеді"));

  // Ірі план: әрекеттің суреті
  const FX = { transfer: "phone", pay: "phone", call: "phone", hotline: "phone", give: "give", hand: "hand", refuse: "refuse", take: "take", door: "door", sign: "sign", type: "type", erase: "type", back: "back", shake: "shake", copy: "copy", walk: "walk", speak: "speak", write: "write", hold: "hold", count: "count" };
  // Әңгіме суретінде сахнада жоқ, бірақ сөз соған арналған адам
  const TALK = { road5a: "nurlan", road5b: "nurlan", road5c: "nurlan", check5a: "teacher", paper5a: "clerk" };
  const WOMEN = ["check", "promise"], poseOf = p => SZ[p] ? p : p.split("_")[0];
  const bust = (img, f, cls = "") => `<img class="bust ${cls}" src="${face(img)}" alt="" style="filter:${f || "none"}">`;
  /* Әрекеттің суреті. quiet – кейіпкердің өзі, talk – екеуінің әңгімесі; қалғаны – қолдың ірі планы */
  const art = (fx, sid, n) => {
    const room = S[sid + n] || S.plain, c = BG[room.bg].c, back = `<img class="full ${room.flip ? "fl" : ""}" src="${bg(room.bg + "_b")}" alt="">`, H = HERO[sid];
    if (fx === "tear") return back + `<div class="torn"><img src="${pic("cert")}" alt=""><img src="${pic("cert")}" alt=""></div>`;
    if (fx === "quiet" || (fx === "walk" && WOMEN.includes(sid))) return back + bust(poseOf(H + (fx === "quiet" ? "_worry" : "")), c, "q");
    if (fx === "talk") { const o = room.who.find(w => w[0] !== "me"); return back + bust(TALK[sid + n] || o[1], c, "r") + bust(poseOf(H + "_calm"), c, "l"); }
    return `<img class="full" src="${bg(fx === "stop" ? "road" : fx === "fall" ? "ruin" : "x_" + FX[fx])}" alt="">`;
  };
  const icon = (o, sid, n, i) => {
    const l = sid && S[sid + n]?.look?.[i]?.[0] || o;
    if (l.startsWith("bg:")) { const [, b, p, z] = l.match(/bg:(\w+):([\d,]+),([\d.]+)$/), [x, y] = p.split(","); return `<span class="crop" style="background-image:url(${bg(b)});background-size:${z * 100}%;background-position:${x / 16}% ${y / 9}%"></span>`; }
    return `<img src="${pic(l)}" alt="">`;
  };
  function thumb(box, id, shot) { const v = new View(box, id, { w: 400, h: 225 }); v.el.classList.add("still"); if (shot) v.face("me", .5, .42, .62, 1); else v.wide(1); v.draw(0, 0, 0, 1); new ResizeObserver(() => box.style.setProperty('--ts', box.clientWidth / 400)).observe(box); return v; }
  const preload = () => Promise.race([new Promise(r => setTimeout(r, 2500)), Promise.all(["board", "archive"].map(n => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = bg(n); })))]);
  const warm = (id, fx = []) => { const s = S[id]; if (!s) return; [bg(s.bg), bg(s.bg + "_b"), ...s.who.map(w => face(w[1])), ...fx.filter(a => FX[a]).map(a => bg("x_" + FX[a]))].forEach(u => { new Image().src = u; }); };
  window.STAGE = { S, BG, SZ, T, View, art, icon, thumb, preload, warm, HERO, FX, bg, pic, face, paint };
})();
