/* Фрірайдер NY — власна музика гри, що грає прямо в браузері (Web Audio, без файлів).
   3 мелодії: «Сніжне меню», «Фрірайд», «Ловець багів». Ноти — власний твір для urokinfo. */

const N = (s) => { // "A5" → частота
  const m = /^([A-G])(#|b)?(\d)$/.exec(s); if (!m) return 0;
  const i = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
  return 440 * 2 ** ((i + (+m[3] + 1) * 12 - 69) / 12);
};
const bars = (s) => s.trim().split(/\s+/); // "-" — тягнути, "." — пауза

const SONGS = {
  menu: { bpm: 96, step: 2, // крок = восьма
    lead: "bell", vol: 1.4,
    mel: bars(`A5 - C6 - A5 G5 F5 - D5 - F5 - A5 - G5 - F5 - D5 - Bb4 - D5 F5 E5 - - - G5 - - -
               A5 - C6 - D6 C6 A5 - C6 - A5 - E5 - G5 - F5 G5 A5 - D6 - C6 Bb5 A5 - G5 - F5 - - -`),
    ch: ["F3 A3 C4", "D3 F3 A3", "Bb2 D3 F3", "C3 E3 G3", "F3 A3 C4", "A2 C3 E3", "Bb2 D3 F3", "C3 E3 G3"],
    bass: "q", drums: "sleigh" },
  ride: { bpm: 150, step: 2,
    lead: "pluck", vol: .8,
    mel: bars(`E5 - G5 A5 B5 - A5 G5 E5 - - G5 . E5 D5 - B4 - D5 E5 G5 - F#5 - F#5 - E5 - D5 - - -
               E5 - G5 A5 B5 - D6 - C6 - B5 A5 G5 - E5 - G5 - A5 - B5 - G5 - F#5 - - - . . . .`),
    ch: ["E3 G3 B3", "C3 E3 G3", "G2 B2 D3", "D3 F#3 A3", "E3 G3 B3", "C3 E3 G3", "G2 B2 D3", "D3 F#3 A3"],
    bass: "drive", drums: "beat" },
  bugs: { bpm: 118, step: 2,
    lead: "pizz", vol: .85,
    mel: bars(`D5 - . F5 E5 . D5 . A4 - . . C#5 . D5 . Bb4 - . D5 C5 . Bb4 . A4 . C#5 . E5 - . .
               F5 . E5 . D5 . A4 . Bb4 . D5 . F5 . E5 D5 G5 . F5 . E5 . D5 . C#5 . E5 . A5 - . .`),
    ch: ["D3 F3 A3", "D3 F3 A3", "G2 Bb2 D3", "A2 C#3 E3", "D3 F3 A3", "Bb2 D3 F3", "G2 Bb2 D3", "A2 C#3 E3"],
    bass: "walk", drums: "tick", glitch: true },
};

/* 🎙 своя мелодія чи голос із рюкзака замість мелодії заїзду, ударні лишаються (site/zvuk-ihor.js) */
const Z = () => window.SVZ, own = () => cur !== "menu" && Z() && Z().get("frid", "mus");
let ctx = null, master = null, noiseBuf = null, cur = null, want = "menu", on = true, timer = 0, nextT = 0, idx = 0, demoT = 0;

function init() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  ctx = new AC(); master = ctx.createGain(); master.gain.value = .0001;
  const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
  if (Z()) Z().load("frid", ctx);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return true;
}
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec) }
function osc(type, f, t, dur, peak, dest, a = .005, filt) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; env(g, t, a, peak, dur);
  let n = o; if (filt) { const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = filt; o.connect(lp); n = lp }
  n.connect(g); g.connect(dest || master); o.start(t); o.stop(t + a + dur + .05);
}
function noise(t, dur, peak, type, f, q = 1) {
  const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf;
  fl.type = type; fl.frequency.value = f; fl.Q.value = q; env(g, t, .002, peak, dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random() * .5); s.stop(t + dur + .05);
}
const INST = {
  bell: (f, t, d, v) => { osc("sine", f, t, d * 1.6 + .5, .22 * v); osc("sine", f * 2.76, t, .35, .05 * v); osc("triangle", f * 2, t, .2, .03 * v) },
  pluck: (f, t, d, v) => { osc("square", f, t, Math.min(.5, d * .9 + .08), .07 * v, null, .004, 2600); osc("triangle", f / 2, t, .25, .06 * v) },
  pizz: (f, t, d, v) => { osc("triangle", f, t, .18, .2 * v); osc("square", f * 2, t, .06, .02 * v, null, .002, 3000) },
};
function kick(t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + .12); env(g, t, .002, .55, .18); o.connect(g); g.connect(master); o.start(t); o.stop(t + .25) }

function tick(t, sixteenth) { // один крок (восьма)
  const S = SONGS[cur], spb = 60 / S.bpm, st = spb / S.step, i = idx, bar = Math.floor(i / 8) % 8, inBar = i % 8;
  // мелодія
  const n = S.mel[i % S.mel.length], me = own();
  if (me) { const L = Math.max(2, Math.ceil(me.dur / (st * 8) - .05)) * 8; if (i % L === 0) { Z().src(me, ctx, master, t, 1.1); Z().log.push("frid:mus") } }
  else if (n !== "-" && n !== ".") { let len = 1; while (S.mel[(i + len) % S.mel.length] === "-" && len < 8) len++; INST[S.lead](N(n), t, len * st, S.vol) }
  // акорди
  const ch = S.ch[bar].split(" ").map(N);
  if (cur === "menu" && inBar % 2 === 0) osc("sine", ch[(inBar / 2) % 3] * 2, t, .6, .035, null, .02);
  if (!me && cur === "ride" && inBar % 2 === 1) ch.forEach((f) => osc("sawtooth", f * 2, t, .12, .012, null, .004, 1800));
  if (!me && cur === "bugs" && (inBar === 2 || inBar === 6)) ch.forEach((f) => osc("triangle", f * 2, t, .1, .03));
  // бас
  const r = ch[0] / 2;
  if (S.bass === "q" && inBar % 2 === 0) osc("triangle", r, t, st * 1.6, .16, null, .01);
  if (!me && S.bass === "drive") osc("triangle", inBar % 2 ? r * 2 : r, t, st * .8, .2, null, .004);
  if (!me && S.bass === "walk" && inBar % 2 === 0) osc("triangle", [r, ch[1] / 2, ch[2] / 2, ch[1] / 2][inBar / 2], t, st * .7, .2, null, .004);
  // ударні
  if (S.drums === "sleigh") { noise(t, .05, .025, "highpass", 7000); if (inBar % 4 === 2) noise(t + st / 2, .05, .02, "highpass", 8000) }
  if (S.drums === "beat") {
    if (inBar % 4 === 0) kick(t); if (inBar % 4 === 2) noise(t, .14, .18, "bandpass", 1800, .8);
    noise(t, .03, .05, "highpass", 8000); noise(t + st / 2, .03, .03, "highpass", 9000);
    if (bar === 7 && inBar >= 6) noise(t + st / 2, .1, .12, "bandpass", 1500, .8);
  }
  if (S.drums === "tick") { if (inBar % 4 === 0) kick(t); noise(t, .02, .04, "highpass", 6000); if (inBar === 4) noise(t, .06, .08, "bandpass", 2500, 2) }
  if (S.glitch && inBar === 7 && bar % 2 === 1) for (let k = 0; k < 3; k++) osc("square", 1200 + ((bar * 7 + k * 13) % 9) * 180, t + k * st / 3, .03, .025, null, .001);
  idx++;
}
function loop() {
  if (!ctx || !cur) return;
  const st = 60 / SONGS[cur].bpm / SONGS[cur].step;
  while (nextT < ctx.currentTime + .15) { tick(nextT); nextT += st }
}
function start(name) {
  if (!init()) return;
  if (ctx.state === "suspended") ctx.resume();
  if (cur === name && timer) return;
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(Math.max(.0001, master.gain.value), t);
  if (cur && timer) { master.gain.exponentialRampToValueAtTime(.0001, t + .35) }
  const go = () => { cur = name; idx = 0; nextT = ctx.currentTime + .05; const g = master.gain, n = ctx.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(.0001, n); g.exponentialRampToValueAtTime(.5, n + .6); if (!timer) timer = setInterval(loop, 30) };
  if (cur && timer) { clearInterval(timer); timer = 0; setTimeout(go, 380) } else go();
}
function stop() { if (timer) { clearInterval(timer); timer = 0 } if (master) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(.0001, t) } cur = null }

export const Music = {
  get on() { return on },
  set(name) { want = name; if (on && ctx) start(name) },
  own() { if (ctx && Z()) return Z().load("frid", ctx) }, // звук обрано чи знято
  demo() { // послухати в гаражі: свій звук разом з ударними заїзду
    if (!on || !ctx || !Z() || !Z().get("frid", "mus")) return false;
    start("ride"); clearTimeout(demoT); demoT = setTimeout(() => { if (cur === "ride" && want === "menu") start("menu") }, 9000); return true;
  },
  toggle(v) { on = v; if (on) start(want); else stop() },
  unlock() { if (!on) return; if (ctx && ctx.state === "suspended") ctx.resume(); if (!ctx || !timer) start(want) }, // після першого дотику
  async render(name, secs) { // запис мелодії у файл (для перевірки)
    const keep = [ctx, master, noiseBuf, cur, idx]; const oc = new OfflineAudioContext(2, 44100 * secs, 44100);
    ctx = oc; master = oc.createGain(); master.gain.value = .5; const comp = oc.createDynamicsCompressor(); master.connect(comp); comp.connect(oc.destination);
    noiseBuf = oc.createBuffer(1, 44100, 44100); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    cur = name; idx = 0; const st = 60 / SONGS[name].bpm / SONGS[name].step; for (let t = .05; t < secs - .5; t += st) tick(t);
    const buf = await oc.startRendering(); [ctx, master, noiseBuf, cur, idx] = keep; return buf;
  },
  sfx(kind) {
    if (!on || !ctx) return; const t = ctx.currentTime;
    if (kind === "fin" || kind === "fall") { // свій звук на фініші чи після падіння; музика на цей час тихіша
      const d = Z() ? Z().play("frid", kind, ctx, ctx.destination, .8) : 0;
      if (d) { const g = master.gain; g.cancelScheduledValues(t); g.setTargetAtTime(.1, t, .05); g.setTargetAtTime(.5, t + d, .25); return }
      kind = kind === "fin" ? "win" : "crash";
    }
    if (kind === "catch") { osc("square", 880, t, .05, .05, null, .002, 4000); osc("square", 1320, t + .05, .08, .05, null, .002, 4000) }
    if (kind === "win") ["C5", "E5", "G5", "C6"].forEach((n, i) => INST.bell(N(n), t + i * .12, .3, 1));
    if (kind === "crash") { noise(t, .3, .2, "lowpass", 600); osc("sawtooth", 160, t, .3, .06, null, .002, 800) }
  },
};
