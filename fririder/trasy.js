/* Фрірайдер NY — траси, побудова траси з відрізків і банк багів для «Ловця багів». */

import { buildFree } from "./trasy2.js?v=1";

/* Види відрізків. p — параметри: [ключ, підпис, мін, макс, крок, за замовчуванням] */
export const SEG = {
  flat: { n: "Рівно", e: "➖", p: [["L", "довжина, м", 2, 40, 1, 10]] },
  up: { n: "Підйом", e: "↗️", p: [["L", "довжина, м", 3, 30, 1, 8], ["h", "висота, м", .5, 8, .5, 2]] },
  down: { n: "Спуск", e: "↘️", p: [["L", "довжина, м", 3, 30, 1, 8], ["h", "висота, м", .5, 8, .5, 2]] },
  wave: { n: "Хвиля", e: "〰️", p: [["L", "довжина, м", 6, 40, 1, 20], ["A", "висота хвилі, м", .3, 3, .1, 1.2], ["k", "скільки хвиль", 1, 4, 1, 2]] },
  ramp: { n: "Трамплін", e: "📐", p: [["L", "довжина, м", 3, 12, 1, 8], ["a", "кут, °", 10, 40, 5, 25]] },
  gap: { n: "Яма", e: "🕳️", p: [["L", "ширина, м", 2, 8, .5, 4]] },
  land: { n: "Приземлення", e: "🛬", p: [["L", "довжина, м", 4, 14, 1, 10], ["h", "висота, м", 1, 6, .5, 3]] },
  steps: { n: "Сходинки", e: "🪜", p: [["n", "скільки", 1, 8, 1, 4], ["w", "ширина, м", 1.5, 5, .5, 3], ["h", "висота, м", .1, .45, .05, .25]] },
  bumps: { n: "Кола", e: "⚪", p: [["n", "скільки", 1, 6, 1, 3], ["r", "радіус r, м", 1, 4, .5, 2], ["d", "відстань, м", 4, 10, 1, 7]] },
  comb: { n: "Гребінка ▲", e: "🔺", p: [["n", "скільки", 1, 10, 1, 5], ["w", "основа, м", 1.5, 4, .5, 3], ["h", "висота, м", .3, 1.2, .1, .7]] },
  tunnel: { n: "Тунель", e: "🚇", p: [["L", "довжина, м", 6, 40, 1, 16], ["H", "висота стелі, м", 3.4, 7, .1, 4], ["d", "прогин підлоги, м", 0, 4, .5, 0]] },
  pit: { n: "Улоговина", e: "🥣", p: [["L", "ширина, м", 6, 30, 1, 14], ["d", "глибина, м", 1, 6, .5, 2.5]] },
  climb: { n: "Стіна", e: "🧗", p: [["L", "довжина, м", 4, 16, 1, 8], ["h", "висота, м", 1, 6, .5, 3]] },
  drop: { n: "Обрив", e: "⤵️", p: [["h", "висота, м", .5, 6, .5, 2]] },
  isl: { n: "Острівці", e: "🏝️", p: [["n", "скільки", 2, 8, 1, 3], ["w", "ширина, м", 2, 6, .5, 4], ["g", "щілина, м", .3, 1, .1, .6], ["dh", "крок униз, м", 0, 1, .1, .3]] },
  fn: { n: "Графік y = …", e: "📈", p: [["L", "довжина, м", 4, 40, 1, 16]], ex: "0.05*x^2" },
};

/* безпечний розбір формули: лише x, числа, + − * / ^ ( ) і кілька функцій */
export function compileFn(src) {
  const s = String(src || "").toLowerCase().replace(/\s+/g, "").replace(/,/g, ".").replace(/−/g, "-");
  if (!s || s.length > 60) return null;
  if (!/^(?:[0-9x.+\-*/^()]|sin|cos|abs|sqrt|pi)+$/.test(s)) return null;
  const js = s.replace(/\^/g, "**").replace(/sin|cos|abs|sqrt/g, (m) => "Math." + m).replace(/pi/g, "Math.PI").replace(/(\d)(x|\()/g, "$1*$2").replace(/x\(/g, "x*(");
  try { const f = new Function("x", "return " + js); const v = f(1); if (typeof v !== "number") return null; return f } catch (e) { return null }
}

const fmtL = (v) => String(+(+v).toFixed(1)).replace(".", ",");
const TAN = (d) => Math.tan(d * Math.PI / 180);
const PAL = ["#7fd1ff", "#b8a6ff", "#8ef0c8", "#ffb3c7", "#ffd98a"];

/* Будує трасу: { pieces:[{pts,c,seg}], labels, shapes, start, fin, minY, bottom, len } */
export function build(track) {
  if (track.free) return buildFree(track);
  let x = 0, y = 0, ci = 0, rampTop = null;
  const tops = [], labels = [], shapes = [], cyc = () => PAL[(ci++) % PAL.length];
  const push = (top, c, seg, extra) => tops.push({ top, c, seg, ...extra });
  const add = (s, si) => {
    const P = s;
    const star = (sx, sy) => { if (P.s) shapes.push({ x: sx, y: sy }) };
    switch (s.t) {
      case "flat": push([[x, y], [x + s.L, y]], "#dfe9ff", si); star(x + s.L / 2, y + 2.2); x += s.L; break;
      case "up": push([[x, y], [x + s.L, y + s.h]], cyc(), si); labels.push({ t: `підйом ${Math.round(Math.atan2(s.h, s.L) * 180 / Math.PI)}°`, x: x + s.L / 2, y: y + s.h / 2 + 2, si }); star(x + s.L / 2, y + s.h / 2 + 2.2); x += s.L; y += s.h; break;
      case "down": push([[x, y], [x + s.L, y - s.h]], cyc(), si); star(x + s.L / 2, y - s.h / 2 + 2.2); x += s.L; y -= s.h; break;
      case "wave": { const t = []; for (let i = 0; i <= s.L * 2; i++) { const u = i / 2; t.push([x + u, y + s.A * (1 - Math.cos(2 * Math.PI * s.k * u / s.L)) / 2]) } push(t, "#8ef0c8", si); labels.push({ t: "y = 1 − cos x", x: x + s.L / 2, y: y + s.A + 2.2, si }); star(x + s.L / (2 * s.k), y + s.A + 1.6); x += s.L; break }
      case "ramp": { const top = y + s.L * TAN(s.a); push([[x, y], [x + s.L, top]], "#ffd98a", si, { drop: true }); rampTop = top; labels.push({ t: `трамплін ${s.a}°`, x: x + s.L / 2, y: top + 1.5, si, num: s.a, unit: "°" }); star(x + s.L * .7, top + 2); x += s.L; break }
      case "gap": star(x + s.L / 2, (rampTop != null ? rampTop : y) + 1.4); labels.push({ t: `яма ${s.L} м`, x: x + s.L / 2, y: y + 1, si, num: s.L, unit: " м" }); x += s.L; break;
      case "land": push([[x, y + s.h], [x + s.L, y]], "#ffd98a", si, { rise: true }); star(x + s.L / 2, y + s.h / 2 + 2.2); x += s.L; break;
      case "steps": { for (let i = 0; i < s.n; i++) push([[x + i * s.w, y + (i + 1) * s.h], [x + (i + 1) * s.w, y + (i + 1) * s.h]], "#ffb3c7", si, { rise: true, drop: i === s.n - 1 ? false : false }); labels.push({ t: `сходинки ${s.n} × ${String(s.h).replace(".", ",")}`, x: x + s.n * s.w / 2, y: y + s.n * s.h + 2.4, si, num: s.n, unit: "" }); star(x + s.n * s.w - s.w / 2, y + s.n * s.h + 1.8); x += s.n * s.w; y += s.n * s.h; break }
      case "bumps": { const L = s.n * s.d; push([[x, y], [x + L, y]], "#dfe9ff", si); for (let i = 0; i < s.n; i++) tops.push({ circle: [x + s.d * (i + .5), y - s.r + .8, s.r], c: "#b8a6ff", seg: si }); labels.push({ t: `кола r = ${String(s.r).replace(".", ",")}`, x: x + L / 2, y: y + 3, si, num: s.r, unit: "" }); star(x + s.d * (s.n - .5), y + 2.4); x += L; break }
      case "comb": { const L = s.n * s.w; push([[x, y], [x + L, y]], "#dfe9ff", si); for (let i = 0; i < s.n; i++) tops.push({ tri: [[x + i * s.w, y], [x + (i + 1) * s.w, y], [x + (i + .5) * s.w, y + s.h]], c: "#ffd98a", seg: si }); labels.push({ t: `повтори ${s.n}: ▲`, x: x + L / 2, y: y + 2.6, si, num: s.n, unit: "" }); star(x + L / 2, y + s.h + 1.8); x += L; break }
      case "tunnel": { const t = []; for (let i = 0; i <= s.L * 2; i++) { const u = i / 2; t.push([x + u, y - s.d * Math.sin(Math.PI * u / s.L)]) }
        push(t, "#cfe3ff", si); tops.push({ block: [[x + .5, y + s.H], [x + s.L - .5, y + s.H], [x + s.L - .5, y + s.H + 1.4], [x + .5, y + s.H + 1.4]], c: "#8fb8ff", seg: si });
        labels.push({ t: `тунель ${fmtL(s.H)} м`, x: x + s.L / 2, y: y + s.H + 2.2, si, num: s.H, unit: " м" }); star(x + s.L / 2, y - s.d + 1.4); x += s.L; break }
      case "pit": { const t = []; for (let i = 0; i <= s.L * 2; i++) { const u = i / 2; t.push([x + u, y - s.d * Math.sin(Math.PI * u / s.L)]) }
        push(t, "#b8a6ff", si); labels.push({ t: `улоговина ${fmtL(s.d)} м`, x: x + s.L / 2, y: y + 2, si, num: s.d, unit: " м" }); star(x + s.L / 2, y - s.d + 1.3); x += s.L; break }
      case "climb": { const t = []; for (let i = 0; i <= s.L * 2; i++) { const u = i / 2; t.push([x + u, y + s.h * (u / s.L) ** 2]) }
        push(t, "#ffb3c7", si); labels.push({ t: `стіна ${fmtL(s.h)} м`, x: x + s.L / 2, y: y + s.h + 2, si, num: s.h, unit: " м" }); star(x + s.L + .5, y + s.h + 1.6); x += s.L; y += s.h; break }
      case "drop": push([[x, y], [x + .3, y - s.h]], "#7fd1ff", si); labels.push({ t: `обрив ${fmtL(s.h)} м`, x: x + .2, y: y + 1.6, si, num: s.h, unit: " м" }); star(x + 2.5, y - s.h + 1.6); x += .3; y -= s.h; break;
      case "isl": { for (let i = 0; i < s.n; i++) { const x0 = x + i * (s.w + s.g), yy = y - i * s.dh; push([[x0, yy], [x0 + s.w, yy]], i % 2 ? "#8ef0c8" : "#ffd98a", si) }
        const L = s.n * s.w + (s.n - 1) * s.g; labels.push({ t: `острівці ${s.n}`, x: x + L / 2, y: y + 2.2, si, num: s.n, unit: "" }); star(x + L / 2, y - (s.n - 1) * s.dh / 2 + 1.5); x += L; y -= (s.n - 1) * s.dh; break }
      case "fn": { const f = compileFn(s.e) || (() => 0); const f0 = f(0) || 0, t = []; let last = 0;
        for (let i = 0; i <= s.L * 2; i++) { const u = i / 2; let v = f(u) - f0; if (!isFinite(v)) v = last; v = Math.max(-15, Math.min(15, v)); last = v; t.push([x + u, y + v]) }
        push(t, "#7fd1ff", si); labels.push({ t: `y = ${s.e}`, x: x + s.L / 2, y: y + Math.max(...t.map((p) => p[1] - y)) + 2.4, si }); star(x + s.L / 2, t[Math.floor(t.length / 2)][1] + 2); x += s.L; y = t[t.length - 1][1]; break }
    }
  };
  const segs = [{ t: "flat", L: 12 }, ...(track.seg || []), { t: "flat", L: 16 }];
  segs.forEach((s, i) => { const n = s.rep || 1; for (let r = 0; r < n; r++) add({ ...s, s: s.s && r === n - 1 }, i) });
  let minY = 0; tops.forEach((p) => (p.top || p.tri || []).forEach((q) => minY = Math.min(minY, q[1])));
  const bottom = minY - 7;
  const pieces = tops.map((p) => {
    if (p.circle) { const [cx, cy, r] = p.circle; return { c: p.c, seg: p.seg, pts: Array.from({ length: 28 }, (_, i) => [cx + r * Math.cos(i / 28 * 2 * Math.PI), cy + r * Math.sin(i / 28 * 2 * Math.PI)]) } }
    if (p.block) return { c: p.c, seg: p.seg, ceil: 1, pts: p.block };
    if (p.tri) return { c: p.c, seg: p.seg, pts: p.tri };
    const t = p.top; return { c: p.c, seg: p.seg, top: t, pts: [[t[0][0], bottom], ...t, [t[t.length - 1][0], bottom]] };
  });
  // стіни на старті й фініші
  pieces.unshift({ c: "#5a4fcf", wall: 1, pts: [[-4, bottom], [0, bottom], [0, 9], [-4, 9]] });
  pieces.push({ c: "#5a4fcf", wall: 1, pts: [[x, bottom], [x + 4, bottom], [x + 4, y + 9], [x, y + 9]] });
  return { pieces, labels, shapes, start: { x: 4, y: 0 }, fin: { x: x - 6, y }, minY, bottom, len: x };
}

/* 10 новорічних трас: від 4 до 9 класу. Довгі, з тунелями, улоговинами, стінами й обривами */
const W = (L, A, k, st) => ({ t: "wave", L, A, k, ...(st ? { s: 1 } : {}) });
const F = (L, st) => ({ t: "flat", L, ...(st ? { s: 1 } : {}) });
/* готові «блоки» другої частини траси: кожен перевірено автопілотом */
const BL = {
  pit: [F(6), { t: "pit", L: 16, d: 2.5, s: 1 }], tun: [F(6), { t: "tunnel", L: 18, H: 4.2, d: 1, s: 1 }],
  wall: [F(6), { t: "climb", L: 10, h: 3, s: 1 }, F(6), { t: "drop", h: 3 }, F(6)], jump: [F(8), { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4, s: 1 }, { t: "land", L: 10, h: 3 }, F(6)],
  isl: [{ t: "isl", n: 4, w: 4, g: .6, dh: .3, s: 1 }, F(4)], wave: [W(24, 1.2, 3, 1)], kola: [{ t: "bumps", n: 3, r: 2, d: 7, s: 1 }],
  comb: [{ t: "comb", n: 4, w: 3, h: .6, s: 1 }, F(4)], hill: [{ t: "up", L: 12, h: 3 }, F(4, 1), { t: "down", L: 12, h: 3 }], st: [{ t: "steps", n: 4, w: 3, h: .25, s: 1 }, F(4), { t: "drop", h: 1 }, F(4)],
  jump2: [F(8), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, F(6)], sin: [{ t: "fn", L: 24, e: "1.5*sin(x/2)", s: 1 }],
  cave: [F(6), { t: "tunnel", L: 24, H: 4, d: 2.5, s: 1 }, F(4)], deep: [F(6), { t: "pit", L: 20, d: 4, s: 1 }, F(4)],
};
const act = (s) => s.split(" ").flatMap((k) => BL[k].map((x) => ({ ...x })));
export const MAPS = [
  { id: "n1", gold: 66, silver: 94, n: "Перший сніг", k: 4, seg: [W(20, .8, 2, 1), F(8), { t: "up", L: 10, h: 1.5 }, F(6, 1), { t: "down", L: 10, h: 1.5 }, { t: "pit", L: 14, d: 2, s: 1 }, F(6), { t: "comb", n: 3, w: 3, h: .5, s: 1 }, { t: "tunnel", L: 16, H: 4.2, d: 0, s: 1 }, F(6), W(24, 1, 3, 1), { t: "up", L: 12, h: 2 }, { t: "drop", h: 1.5, s: 1 }, F(8), { t: "bumps", n: 2, r: 2, d: 7, s: 1 }, { t: "steps", n: 3, w: 3, h: .25 }, { t: "down", L: 12, h: 2, s: 1 }, W(20, .6, 2), { t: "isl", n: 3, w: 4, g: .6, dh: .3, s: 1 }, F(10), { t: "pit", L: 16, d: 2.5, s: 1 }, ...act("hill pit wave kola tun st isl")] },
  { id: "n2", gold: 48, silver: 69, n: "Ялинкова гірка", k: 4, seg: [{ t: "up", L: 14, h: 3 }, F(4, 1), { t: "down", L: 14, h: 3 }, W(24, 1.2, 2, 1), { t: "bumps", n: 2, r: 2, d: 7, s: 1 }, F(6), { t: "climb", L: 10, h: 2.5, s: 1 }, F(8), { t: "drop", h: 2.5 }, { t: "pit", L: 18, d: 3, s: 1 }, { t: "tunnel", L: 20, H: 4, d: 1, s: 1 }, { t: "up", L: 16, h: 4 }, F(6, 1), { t: "down", L: 10, h: 2 }, { t: "drop", h: 2, s: 1 }, W(30, 1.4, 3, 1), F(6), { t: "isl", n: 4, w: 4, g: .6, dh: .4, s: 1 }, { t: "pit", L: 14, d: 2, s: 1 }, ...act("wave tun hill pit kola isl wall")] },
  { id: "n3", gold: 80, silver: 114, n: "Сходинки до свята", k: 5, seg: [{ t: "steps", n: 4, w: 3, h: .25, s: 1 }, F(6), { t: "down", L: 8, h: 1 }, { t: "comb", n: 4, w: 3, h: .6, s: 1 }, F(4), { t: "steps", n: 3, w: 3, h: .3 }, { t: "drop", h: 2, s: 1 }, F(8), { t: "tunnel", L: 18, H: 4, d: 1.5, s: 1 }, F(4), { t: "steps", n: 5, w: 2.5, h: .3, s: 1 }, { t: "isl", n: 4, w: 3.5, g: .7, dh: .4, s: 1 }, { t: "pit", L: 16, d: 3, s: 1 }, { t: "climb", L: 8, h: 2, s: 1 }, F(6), { t: "comb", n: 5, w: 3, h: .7 }, { t: "down", L: 12, h: 2.5, s: 1 }, W(20, 1, 2), { t: "steps", n: 4, w: 3, h: .3, s: 1 }, { t: "drop", h: 3 }, F(8, 1), ...act("st comb tun st pit isl wall")] },
  { id: "n4", gold: 45, silver: 64, n: "Трамплін Миколая", k: 5, seg: [F(8), { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4, s: 1 }, { t: "land", L: 10, h: 3 }, F(8), W(18, 1, 2, 1), { t: "tunnel", L: 14, H: 3.6, d: 0, s: 1 }, { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4.5, s: 1 }, { t: "land", L: 10, h: 3 }, { t: "pit", L: 16, d: 3, s: 1 }, { t: "climb", L: 10, h: 3, s: 1 }, F(6), { t: "drop", h: 3, s: 1 }, F(8), { t: "ramp", L: 9, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, { t: "comb", n: 4, w: 3, h: .6, s: 1 }, { t: "isl", n: 3, w: 4, g: .8, dh: .5, s: 1 }, ...act("jump wave tun jump pit comb wall")] },
  { id: "n5", gold: 55, silver: 78, n: "Сніжні кола", k: 6, seg: [{ t: "bumps", n: 3, r: 2, d: 7, s: 1 }, F(6), { t: "bumps", n: 2, r: 3, d: 9, s: 1 }, W(26, 1.6, 2), { t: "up", L: 10, h: 2, s: 1 }, { t: "tunnel", L: 22, H: 4, d: 2, s: 1 }, { t: "down", L: 12, h: 2 }, { t: "bumps", n: 4, r: 2.5, d: 8, s: 1 }, { t: "pit", L: 20, d: 4, s: 1 }, { t: "climb", L: 12, h: 3.5, s: 1 }, F(4), { t: "drop", h: 3.5 }, { t: "bumps", n: 3, r: 3, d: 9, s: 1 }, { t: "isl", n: 4, w: 4, g: .7, dh: .3, s: 1 }, W(30, 2, 3, 1), ...act("kola deep wave tun kola isl hill")] },
  { id: "n6", gold: 57, silver: 81, n: "Хуртовина-синусоїда", k: 6, seg: [{ t: "fn", L: 30, e: "1.2*sin(x/2)", s: 1 }, F(8), { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4, s: 1 }, { t: "land", L: 10, h: 3 }, { t: "fn", L: 24, e: "0.8*sin(x)", s: 1 }, { t: "tunnel", L: 24, H: 3.8, d: 2, s: 1 }, { t: "fn", L: 30, e: "2*sin(x/3)", s: 1 }, { t: "climb", L: 10, h: 3, s: 1 }, { t: "drop", h: 3 }, { t: "fn", L: 36, e: "1.5*sin(x/2)*sin(x/6)", s: 1 }, { t: "pit", L: 18, d: 3.5, s: 1 }, F(8), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, { t: "fn", L: 24, e: "abs(sin(x/2))", s: 1 }, ...act("sin jump cave sin wall deep")] },
  { id: "n7", gold: 59, silver: 84, n: "Гребінка бурульок", k: 7, seg: [{ t: "comb", n: 5, w: 3, h: .8, s: 1 }, F(6), { t: "steps", n: 5, w: 3, h: .3, s: 1 }, { t: "tunnel", L: 20, H: 3.6, d: 0, s: 1 }, { t: "down", L: 8, h: 1.5 }, F(10), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, { t: "comb", n: 6, w: 3, h: .9, s: 1 }, { t: "pit", L: 18, d: 4, s: 1 }, { t: "climb", L: 12, h: 4, s: 1 }, F(4), { t: "isl", n: 5, w: 3.5, g: .8, dh: .4, s: 1 }, { t: "tunnel", L: 18, H: 3.5, d: 1.5, s: 1 }, { t: "comb", n: 4, w: 2.5, h: .8 }, { t: "drop", h: 3, s: 1 }, W(24, 1.5, 3, 1), ...act("comb tun jump2 comb cave isl wall")] },
  { id: "n8", gold: 59, silver: 84, n: "Подвійний стрибок", k: 7, seg: [F(8), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, F(10), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, { t: "bumps", n: 2, r: 2, d: 7, s: 1 }, { t: "climb", L: 12, h: 4, s: 1 }, F(6), { t: "drop", h: 4 }, { t: "pit", L: 20, d: 4, s: 1 }, F(8), { t: "ramp", L: 9, a: 30 }, { t: "gap", L: 5.5, s: 1 }, { t: "land", L: 12, h: 4 }, { t: "tunnel", L: 22, H: 3.6, d: 2.5, s: 1 }, F(8), { t: "ramp", L: 8, a: 35 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 4 }, { t: "isl", n: 4, w: 4, g: .9, dh: .5, s: 1 }, ...act("jump2 kola deep jump2 cave jump2")] },
  { id: "n9", gold: 56, silver: 79, n: "Крижані графіки", k: 8, seg: [{ t: "fn", L: 20, e: "0.01*x^2" }, F(4, 1), { t: "fn", L: 20, e: "-0.2*x" }, { t: "fn", L: 24, e: "abs(sin(x/3))*1.5", s: 1 }, { t: "tunnel", L: 24, H: 4, d: 3, s: 1 }, { t: "fn", L: 24, e: "0.008*x^3/(1+0.02*x^2)", s: 1 }, { t: "drop", h: 3 }, { t: "fn", L: 30, e: "-2*sin(x/4.8)", s: 1 }, F(10), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 10, h: 3.6 }, { t: "fn", L: 20, e: "sqrt(x)", s: 1 }, { t: "fn", L: 20, e: "-0.01*x^2", s: 1 }, { t: "comb", n: 4, w: 3, h: .8, s: 1 }, { t: "pit", L: 20, d: 4.5, s: 1 }, { t: "fn", L: 30, e: "cos(x/2)-1", s: 1 }, ...act("sin cave deep jump2 comb sin")] },
  { id: "n10", gold: 74, silver: 105, n: "Новорічна ніч", k: 9, seg: [W(26, 2, 2, 1), F(8), { t: "ramp", L: 9, a: 30 }, { t: "gap", L: 5.5, s: 1 }, { t: "land", L: 12, h: 4 }, { t: "steps", n: 5, w: 3, h: .3, s: 1 }, { t: "tunnel", L: 26, H: 3.5, d: 2.5, s: 1 }, { t: "bumps", n: 3, r: 2.5, d: 8, s: 1 }, { t: "climb", L: 12, h: 4.5, s: 1 }, F(4), { t: "drop", h: 4 }, F(6, 1), { t: "pit", L: 22, d: 5, s: 1 }, F(8), { t: "comb", n: 5, w: 3, h: .7 }, { t: "isl", n: 6, w: 3.5, g: .9, dh: .4, s: 1 }, { t: "fn", L: 20, e: "sin(x/2)", s: 1 }, F(8), { t: "ramp", L: 8, a: 30 }, { t: "gap", L: 5, s: 1 }, { t: "land", L: 12, h: 4 }, F(6), { t: "tunnel", L: 20, H: 3.5, d: 0, s: 1 }, { t: "climb", L: 14, h: 4.5, s: 1 }, F(6), { t: "drop", h: 4 }, F(6), W(30, 1.5, 3, 1), ...act("jump2 cave deep comb isl jump2 wall cave")] },
];

/* Банк багів. sev: 3 — критичний, 2 — середній, 1 — косметичний. need — що має бути на трасі */
export const BUGS = [
  { id: "count", n: "Лічильник фігур не зарахував одну зібрану фігуру", sev: 2, why: "Лічильник показував на 1 фігуру менше, ніж ти зібрав." },
  { id: "keep", n: "Зібрана фігура не зникла з траси", sev: 1, why: "Одна фігура лишалася висіти після того, як ти її зібрав." },
  { id: "wheel", n: "Колеса крутилися не в той бік", sev: 1, why: "Ровер їхав уперед, а колеса крутилися назад." },
  { id: "timer", n: "Таймер зупинявся, коли ровер був у повітрі", sev: 2, why: "Під час стрибків і на горбах час не йшов, тож рекорд нечесний." },
  { id: "brake", n: "Гальмо розганяло ровер замість зупиняти", sev: 3, why: "Кнопка гальма працювала як газ. Це критично: гравець не може зупинитися." },
  { id: "lean", n: "Нахил уліво й управо був переплутаний", sev: 3, why: "◀ нахиляв ровер уперед, а ▶ назад. Керування не відповідало кнопкам." },
  { id: "label", n: "Підпис на трасі показував неправильне число", sev: 1, need: "label", why: "Число на табличці не збігалося з тим, що є на трасі." },
  { id: "finish", n: "Час на фініші не збігався з таймером", sev: 2, why: "У вікні фінішу час був на 5 секунд більший, ніж на таймері." },
  { id: "trail", n: "Слід був не того кольору, що в редакторі", sev: 1, why: "Колір сліду не збігався з вибраним у «Мому роверисті»." },
  { id: "sink", n: "На одній ділянці колеса провалювалися в сніг", sev: 2, need: "old", why: "Колеса заходили в трасу, ніби вона там нижча, ніж намальована." },
  { id: "grav", n: "Після середини траси ровер літав, як на Місяці", sev: 2, why: "У другій половині траси гравітація ставала слабшою." },
  { id: "cam", n: "Камера відставала від ровера й смикалась", sev: 1, why: "Камера не встигала за ровером, і він виїжджав за край екрана." },
  { id: "helmet", n: "Шолом ровериста зник", sev: 1, why: "Роверист їхав без шолома, хоча в редакторі шолом вибрано." },
  { id: "snow", n: "Сніг падав угору", sev: 1, need: "open", why: "Сніжинки летіли знизу вгору." },
  { id: "arrow", n: "Одна стрілка на трасі показувала не туди", sev: 2, need: "free", why: "Стрілка вела в інший бік, ніж дорога. Гравець міг заблукати." },
  { id: "flips", n: "Гра рахувала вдвічі більше сальто", sev: 1, hunt: 1, g: 1, why: "Одне сальто показувалося як «×2». Це видно, лише якщо зробити трюк." },
  { id: "turn", n: "Після розвороту ровер ледве їхав", sev: 2, need: "free", hunt: 1, why: "Коли ровер дивився вліво, газ працював уп'ятеро слабше." },
  { id: "gate", n: "Фініш зараховувався без усіх фігур", sev: 3, hunt: 1, g: 2, why: "Можна було фінішувати, не зібравши фігури. Щоб це знайти, треба навмисно порушити правило гри." },
];
/* Не баги, а правила гри — щоб учень відрізняв баг від задуму */
export const DECOYS = [
  { id: "d_head", n: "Ровер падає, якщо торкнутися траси головою", why: "Це правило гри: голова не має торкатися траси." },
  { id: "d_fin", n: "Фініш закритий, поки не зібрано всі фігури", why: "Так задумано: спершу збери всі фігури." },
  { id: "d_air", n: "У повітрі ровер можна обертати стрілками", why: "Це керування в повітрі, так і має бути." },
  { id: "d_hill", n: "На крутий підйом важко виїхати без розгону", sev: 0, why: "Це фізика: без швидкості на гору не виїдеш." },
  { id: "d_rec", n: "Рекорд зберігається окремо для кожної траси", why: "Так задумано, щоб порівнювати однакові траси." },
];
export const SEV = ["", "косметичний", "середній", "критичний"];
/* скільки багів підкладати й що просити у звіті залежно від класу */
export const GRADES = {
  "4-5": { n: "4–5 клас", bugs: 3, sev: false, report: false, decoys: 2, extra: 2 },
  "6-7": { n: "6–7 клас", bugs: 4, sev: true, report: false, decoys: 2, extra: 2 },
  "8-9": { n: "8–9 клас", bugs: 5, sev: true, report: true, decoys: 3, extra: 3 },
};

/* код траси для обміну: JSON → base64url */
export function encodeTrack(t) {
  const s = JSON.stringify({ v: 1, n: t.n, seg: t.seg.map((x) => { const o = { ...x }; delete o.id; return o }) });
  return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeTrack(code) {
  try {
    const s = decodeURIComponent(escape(atob(String(code).trim().replace(/-/g, "+").replace(/_/g, "/"))));
    const o = JSON.parse(s); if (!o || !Array.isArray(o.seg)) return null;
    o.seg = o.seg.filter((x) => SEG[x.t]).slice(0, 40).map((x) => clampSeg(x));
    o.n = String(o.n || "Траса друга").slice(0, 30); return o;
  } catch (e) { return null }
}
export function clampSeg(x) {
  const d = SEG[x.t], o = { t: x.t };
  d.p.forEach(([k, , mn, mx, , def]) => { const v = +x[k]; o[k] = isFinite(v) ? Math.max(mn, Math.min(mx, v)) : def });
  if (x.t === "fn") o.e = compileFn(x.e) ? String(x.e).slice(0, 60) : d.ex;
  if (x.s) o.s = 1; const r = Math.round(+x.rep || 1); if (r > 1) o.rep = Math.min(10, r);
  return o;
}
export function hashTrack(t) { let h = 2166136261; const s = JSON.stringify(t.seg || t.id); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(36) }
