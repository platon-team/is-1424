/* Музыка мен дыбыстар браузерде синтезделеді: файл да, интернет те қажет емес. */
(() => {
  let ac, master, music, verb, timer, rainGain, step = 0, mood = "mid", next = 0, on = true;
  // Ре минор: әр көңіл күйге төрт аккорд (MIDI)
  const M = {
    mid: { ch: [[41, 57, 60, 64], [38, 57, 60, 65], [46, 58, 62, 65], [36, 55, 60, 64]], bpm: 80, mel: [72, 0, 0, 76, 0, 69, 0, 0] },
    low: { ch: [[38, 57, 60, 65], [34, 58, 62, 65], [41, 57, 60, 65], [36, 55, 60, 64]], bpm: 68, mel: [65, 0, 0, 0, 64, 0, 0, 0] },
    bad: { ch: [[38, 53, 57, 62], [34, 53, 58, 62], [43, 55, 58, 62], [33, 52, 57, 61]], bpm: 60, mel: [62, 0, 0, 0, 0, 61, 0, 0] },
    good: { ch: [[41, 57, 60, 65], [36, 55, 60, 64], [38, 57, 62, 65], [34, 58, 62, 65]], bpm: 88, mel: [72, 0, 69, 0, 77, 0, 76, 0] }
  };
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const noise = s => { const b = ac.createBuffer(1, ac.sampleRate * s, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };

  function init() {
    if (ac) return ac.resume();
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination);
    master = ac.createGain(); master.gain.value = on ? .8 : 0; master.connect(comp);
    music = ac.createGain(); music.gain.value = .5; music.connect(master);
    verb = ac.createConvolver(); const ir = ac.createBuffer(2, ac.sampleRate * 2.6, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    verb.buffer = ir; const wet = ac.createGain(); wet.gain.value = .35; verb.connect(wet).connect(music);
    const r = ac.createBufferSource(); r.buffer = noise(4); r.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1100;
    rainGain = ac.createGain(); rainGain.gain.value = 0; r.connect(lp).connect(rainGain).connect(master); r.start();
    next = ac.currentTime + .1; timer = setInterval(tick, 100);
  }
  function note(n, t, len, vol, type = "triangle", dest = music) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = type; o.frequency.value = hz(n); f.type = "lowpass"; f.frequency.setValueAtTime(2200, t); f.frequency.exponentialRampToValueAtTime(400, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0005, t + len);
    o.connect(f).connect(g); g.connect(dest); g.connect(verb); o.start(t); o.stop(t + len + .05);
  }
  function pad(n, t, len, vol) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = "sawtooth"; o.frequency.value = hz(n); o.detune.value = Math.random() * 12 - 6; f.type = "lowpass"; f.frequency.value = 420;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + len * .4); g.gain.linearRampToValueAtTime(0, t + len * 1.15);
    o.connect(f).connect(g).connect(music); o.start(t); o.stop(t + len * 1.2);
  }
  function tick() {
    if (next < ac.currentTime - 1) next = ac.currentTime + .05; // қойынды ұйықтап қалған болса
    while (next < ac.currentTime + .4) {
      const m = M[mood], e = 30 / m.bpm, bar = Math.floor(step / 8) % 4, i = step % 8, c = m.ch[bar];
      if (i === 0) { note(c[0], next, 3, .3, "sine"); c.slice(1).forEach(n => pad(n, next, e * 8, .035)); }
      if (i === 4) note(c[0] + 7, next, 1.6, .12, "sine");
      if (i % 2 === 0) note(c[1 + (i / 2) % 3], next, 1.3, .07);
      if (m.mel[i] && Math.floor(step / 32) % 2) note(m.mel[i] + (bar === 3 ? -1 : 0), next + .02, 2.4, .1);
      next += e; step++;
    }
  }
  function burst(dur, freq, vol, type = "bandpass", when = 0) {
    const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise(dur); f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    s.connect(f).connect(g).connect(master); s.start(t);
  }
  const fx = {
    click: () => burst(.03, 2600, .25),
    type: () => burst(.018, 3400, .05),
    step: () => { for (let i = 0; i < 3; i++) burst(.07, 240, .22, "lowpass", i * .24); },
    pop: () => burst(.05, 900, .18),
    paper: () => { burst(.22, 3200, .16, "highpass"); burst(.16, 4200, .1, "highpass", .12); },
    stamp: () => { burst(.16, 180, 1.2, "lowpass"); note(31, ac.currentTime, .3, .5, "sine", master); },
    item: () => { const t = ac.currentTime; note(74, t, .7, .12, "sine", master); note(81, t + .09, .9, .1, "sine", master); },
    good: () => { const t = ac.currentTime; [65, 69, 72].forEach((n, i) => note(n, t + i * .1, 1.4, .14, "triangle", master)); },
    grey: () => { const t = ac.currentTime; [62, 61].forEach((n, i) => note(n, t + i * .22, 1.2, .14, "triangle", master)); },
    bad: () => { const t = ac.currentTime; [50, 51, 44].forEach(n => note(n, t, 1.8, .16, "sawtooth", master)); },
    beat: () => { const t = ac.currentTime; note(30, t, .25, .6, "sine", master); note(28, t + .24, .3, .45, "sine", master); },
    whoosh: () => { const t = ac.currentTime, o = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); o.buffer = noise(.5); f.type = "bandpass"; f.Q.value = .8; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + .22); f.frequency.exponentialRampToValueAtTime(500, t + .48); g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.28, t + .2); g.gain.exponentialRampToValueAtTime(.001, t + .48); o.connect(f).connect(g).connect(master); o.start(t); },
    door: () => { burst(.5, 140, 1.1, "lowpass"); burst(.35, 900, .2, "bandpass", .04); }
  };
  window.SND = {
    init,
    fx: n => { if (ac && on) fx[n](); },
    mood: m => { if (M[m] && m !== mood) { mood = m; step = 0; } },
    rain: v => { if (ac) rainGain.gain.linearRampToValueAtTime(v, ac.currentTime + 1.2); },
    toggle: () => { on = !on; if (ac) master.gain.linearRampToValueAtTime(on ? .8 : 0, ac.currentTime + .15); return on; },
    get on() { return on; }
  };
})();
