/* Фрірайдер NY — траси, побудова траси з відрізків і банк багів для «Ловця багів». */

import { buildFree, lpR } from "./trasy2.js?v=3";
import { routeLen } from "./fizyka.js?v=3";

/* Види відрізків. p — параметри: [ключ, підпис, мін, макс, крок, за замовчуванням]
   g — вкладка палітри; hx, hy — що міняє перетягування кінця відрізка вбік і вгору (hy зі знаком: "-h" — навпаки).
   Нові елементи (elementy.js) додаємо сюди одразу, коли вони з'являються на трасах гри. */
export const GROUPS = { road: "🛤️ Дорога", jump: "🦘 Стрибки", wall: "🧱 Перешкоди", mech: "⚙️ Механізми" };
export const SEG = {
  flat: { g: "road", hx: "L", n: "Рівно", e: "➖", p: [["L", "довжина, м", 2, 40, 1, 10]] },
  up: { g: "road", hx: "L", hy: "h", n: "Підйом", e: "↗️", p: [["L", "довжина, м", 3, 30, 1, 8], ["h", "висота, м", .5, 8, .5, 2]] },
  down: { g: "road", hx: "L", hy: "-h", n: "Спуск", e: "↘️", p: [["L", "довжина, м", 3, 30, 1, 8], ["h", "висота, м", .5, 8, .5, 2]] },
  wave: { g: "road", hx: "L", hy: "A", n: "Хвиля", e: "〰️", p: [["L", "довжина, м", 6, 40, 1, 20], ["A", "висота хвилі, м", .3, 3, .1, 1.2], ["k", "скільки хвиль", 1, 4, 1, 2]] },
  ramp: { g: "jump", hx: "L", hy: "a", n: "Трамплін", e: "📐", p: [["L", "довжина, м", 3, 12, 1, 8], ["a", "кут, °", 10, 40, 5, 25]] },
  gap: { g: "jump", hx: "L", n: "Яма", e: "🕳️", p: [["L", "ширина, м", 2, 8, .5, 4]] },
  land: { g: "jump", hx: "L", hy: "h", n: "Приземлення", e: "🛬", p: [["L", "довжина, м", 4, 14, 1, 10], ["h", "висота, м", 1, 6, .5, 3]] },
  steps: { g: "wall", hx: "n", hy: "h", n: "Сходинки", e: "🪜", p: [["n", "скільки", 1, 8, 1, 4], ["w", "ширина, м", 1.5, 5, .5, 3], ["h", "висота, м", .1, .45, .05, .25]] },
  bumps: { g: "wall", hx: "d", hy: "r", n: "Кола", e: "⚪", p: [["n", "скільки", 1, 6, 1, 3], ["r", "радіус r, м", 1, 4, .5, 2], ["d", "відстань, м", 4, 10, 1, 7]] },
  comb: { g: "wall", hx: "n", hy: "h", n: "Гребінка ▲", e: "🔺", p: [["n", "скільки", 1, 10, 1, 5], ["w", "основа, м", 1.5, 4, .5, 3], ["h", "висота, м", .3, 1.2, .1, .7]] },
  tunnel: { g: "wall", hx: "L", hy: "H", n: "Тунель", e: "🚇", p: [["L", "довжина, м", 6, 40, 1, 16], ["H", "висота стелі, м", 3.4, 7, .1, 4], ["d", "прогин підлоги, м", 0, 4, .5, 0]] },
  pit: { g: "wall", hx: "L", hy: "-d", n: "Улоговина", e: "🥣", p: [["L", "ширина, м", 6, 30, 1, 14], ["d", "глибина, м", 1, 6, .5, 2.5]] },
  climb: { g: "wall", hx: "L", hy: "h", n: "Стіна", e: "🧗", p: [["L", "довжина, м", 4, 16, 1, 8], ["h", "висота, м", 1, 6, .5, 3]] },
  drop: { g: "jump", hy: "-h", n: "Обрив", e: "⤵️", p: [["h", "висота, м", .5, 6, .5, 2]] },
  isl: { g: "jump", hx: "w", hy: "-dh", n: "Острівці", e: "🏝️", p: [["n", "скільки", 2, 8, 1, 3], ["w", "ширина, м", 2, 6, .5, 4], ["g", "щілина, м", .3, 1, .1, .6], ["dh", "крок униз, м", 0, 1, .1, .3]] },
  fn: { g: "road", hx: "L", n: "Графік y = …", e: "📈", p: [["L", "довжина, м", 4, 40, 1, 16]], ex: "0.05*x^2" },
  draw: { g: "road", hx: "L", n: "Малюнок", e: "✏️", nw: 1, p: [["L", "довжина, м", 8, 40, 1, 24]] },
  cave: { g: "wall", hx: "L", hy: "H", n: "Печера", e: "🔦", nw: 1, p: [["L", "довжина, м", 10, 40, 1, 24], ["H", "висота, м", 4, 8, .5, 5], ["A", "нерівності, м", 0, 2, .2, 1]] },
  loop: { g: "wall", hy: "R", n: "Петля", e: "🎡", nw: 1, p: [["R", "радіус, м", 3.6, 6, .2, 4.6]] },
  spr: { g: "jump", hx: "L", n: "Батут", e: "🟡", nw: 1, p: [["L", "ширина, м", 5, 14, 1, 9]] },
  plat: { g: "mech", hx: "L", n: "Платформа", e: "🛶", nw: 1, p: [["L", "ширина прірви, м", 12, 30, 1, 20], ["T", "туди й назад, с", 5, 14, 1, 8]] },
  lift: { g: "mech", hy: "h", n: "Ліфт", e: "🛗", nw: 1, p: [["h", "висота, м", -8, 12, 1, 6], ["T", "туди й назад, с", 5, 14, 1, 8]] },
  wind: { g: "mech", hx: "L", n: "Вітер", e: "🌬️", nw: 1, p: [["L", "довжина, м", 6, 40, 1, 16], ["a", "сила вбік", -14, 14, 1, 8], ["u", "сила вгору", 0, 34, 2, 0]] },
  door: { g: "mech", hx: "L", hy: "h", n: "Двері", e: "🔘", nw: 1, p: [["L", "від вимикача до дверей, м", 8, 40, 1, 16], ["h", "висота вимикача, м", 1, 6, .5, 1.5]] },
  grav: { g: "mech", hx: "L", hy: "H", n: "Догори дриґом", e: "🙃", nw: 1, p: [["L", "довжина, м", 24, 50, 1, 36], ["H", "висота стелі, м", 8, 14, 1, 10]] },
};
/* чим укрито відрізок */
export const COVER = { "": ["❄️", "звичайний"], ice: ["🧊", "лід"], mud: ["🟣", "липкий"] };
/* цілі, які можна поставити своїй трасі (назви й підказки — в elementy.js) */
export const TGOALS = { all: null, order: null, some: ["n", "скільки багів досить", 1, 12, 1, 3], trick: ["n", "очок за трюки", 200, 2000, 100, 400], time: ["n", "секунд на старті", 8, 60, 2, 20], run: null };
export const DRAW0 = [0, .5, 1.5, 2.5, 2.5, 1.5, 0, -1, -1.5, -1, 0, 1, 2, 2, 1, .5, 0];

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
  const mats = [], wind = [], btn = [], loops = [], grav = [], extra = [], at = [], rt = []; let dc = 0; const DCOL = ["#ff8a5b", "#5bd6ff", "#8ef0a0", "#ff7eb6", "#ffd166"];
  let x = 0, y = 0, ci = 0, rampTop = null;
  const tops = [], labels = [], shapes = [], cyc = () => PAL[(ci++) % PAL.length];
  const push = (top, c, seg, extra) => tops.push({ top, c, seg, ...extra });
  const add = (s, si) => {
    const P = s;
    const star = (sx, sy) => { if (P.s) shapes.push(P.s === 2 ? { x: sx, y: sy, mv: [0, 3, 3, 0] } : { x: sx, y: sy }) }, x0 = x, n0 = tops.length;
    rt.push([x, y + 1.2]);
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
      case "draw": { const Y = s.y || DRAW0, n = Y.length - 1, N = Math.round(s.L), t = []; for (let i = 0; i <= N; i++) { const u = i / N * n, k = Math.min(n - 1, Math.floor(u)), f = u - k, e = f * f * (3 - 2 * f); t.push([x + s.L * i / N, +(y + (Y[k] + (Y[k + 1] - Y[k]) * e) - Y[0]).toFixed(3)]) }
        push(t, "#7fd1ff", si); labels.push({ t: "мій рельєф", x: x + s.L / 2, y: Math.max(...t.map((p) => p[1])) + 2.6, si }); const m = t[Math.floor(N / 2)]; star(m[0], m[1] + 1.8); x += s.L; y = t[t.length - 1][1]; break }
      case "cave": { const n = Math.round(s.L), f = (u) => s.A * (1 - Math.cos(2 * Math.PI * u * Math.max(1, Math.round(s.L / 12)) / s.L)) / 2, t = [], c = []; for (let i = 0; i <= n; i++) { const u = s.L * i / n; t.push([x + u, y + f(u)]); if (u >= 1 && u <= s.L - 1) c.push([x + u, y + s.H + f(u) * .6 - (i % 3 === 1 ? .35 : 0)]) }
        push(t, "#6f6bd0", si, { k: "rock" }); tops.push({ block: [...c, [x + s.L - 1, y + s.H + 5], [x + 1, y + s.H + 5]], c: "#5a55a8", seg: si, k: "rock" }); labels.push({ t: `печера ${fmtL(s.H)} м`, x: x + s.L / 2, y: y + s.H + 6, si, num: s.H, unit: " м" }); star(x + s.L / 2, y + f(s.L / 2) + 1.6); x += s.L; break }
      case "loop": { const L = 2 * s.R + 10, cx = x + L / 2; push([[x, y], [x + L, y]], "#dfe9ff", si); loops.push({ x: cx, y: y + s.R, R: s.R }); labels.push({ t: `петля R = ${fmtL(s.R)}`, x: cx, y: y + 2 * s.R + 1.6, si, num: s.R, unit: "" }); star(cx, y + 2 * s.R - 1.6); rt.push(...lpR(cx, y + s.R, s.R)); x += L; break }
      case "spr": push([[x, y], [x + s.L, y]], "#ffe14d", si); mats.push([x, y - .5, x + s.L, y + .5, "spr"]); star(x + s.L / 2, y + 5.4); x += s.L; break;
      case "plat": { const w = 8; extra.push({ c: "#7fd1ff", seg: si, k: "ice", mv: [s.L - w - .6, 0, s.T, 0], pts: [[x + .3, y - 1], [x + .3 + w, y - 1], [x + .3 + w, y], [x + .3, y]] }); labels.push({ t: `платформа ${s.L} м`, x: x + s.L / 2, y: y + 3.4, si, num: s.L, unit: " м" }); star(x + s.L / 2, y + 2.4); x += s.L; break }
      case "lift": { const w = 9; extra.push({ c: "#7fd1ff", seg: si, k: "ice", mv: [0, s.h, s.T, 0], pts: [[x + .3, y - 1], [x + .3 + w, y - 1], [x + .3 + w, y], [x + .3, y]] }); labels.push({ t: `ліфт ${fmtL(Math.abs(s.h))} м`, x: x + w / 2, y: y + Math.max(0, s.h) + 3.6, si, num: Math.abs(s.h), unit: " м" }); star(x + w / 2, y + s.h / 2 + 2); x += w + .6; y += s.h; break }
      case "wind": push([[x, y], [x + s.L, y]], "#cfe3ff", si); wind.push([x, y - 1, x + s.L, y + (s.u ? 12 : 8), s.a, s.u]); labels.push({ t: s.u ? "потік угору" : s.a > 0 ? "вітер у спину" : "вітер назустріч", x: x + s.L / 2, y: y + 3.2, si }); star(x + s.L / 2, y + (s.u ? 5 : 2.2)); x += s.L; break;
      case "door": { const c = DCOL[dc++ % 5], i = btn.length, L = s.L + 5; push([[x, y], [x + L, y]], "#dfe9ff", si); btn.push([x + 2.5, y + s.h]); extra.push({ c, seg: si, k: "neon", dr: [i, 0, -9.4], pts: [[x + s.L + 2, y], [x + s.L + 3.2, y], [x + s.L + 3.2, y + 9], [x + s.L + 2, y + 9]] }); labels.push({ t: "ЯКЩО 🔘, ТО двері", x: x + s.L / 2 + 2, y: y + 4.6, si }); star(x + s.L / 2 + 2, y + 2.2); x += L; break }
      case "grav": { push([[x, y], [x + s.L, y]], "#dfe9ff", si); const n = Math.round(s.L), c = []; for (let i = 0; i <= n; i++) { const u = i / n, e = Math.min(1, Math.min(u, 1 - u) * 4); c.push([x + s.L * u, y + s.H + 3 - 3 * (e * e * (3 - 2 * e))]) } tops.push({ block: [...c, [x + s.L, y + s.H + 5], [x, y + s.H + 5]], c: "#8f7bff", seg: si, k: "rock" });
        grav.push([x + 5, y - 1, x + s.L - 7, y + s.H + 3]); labels.push({ t: "тут падаєш угору", x: x + s.L / 2, y: y + s.H / 2, si }); star(x + s.L / 2, y + s.H - 1.8); x += s.L; break }
    }
    if (P.m && P.t !== "spr") mats.push([x0, -1e3, x, 1e3, P.m]);
    for (const t of tops.slice(n0)) if (t.top && P.t !== "loop") t.top.forEach(([a, b]) => { if (a > rt[rt.length - 1][0] + 1.4) rt.push([a, b + 1.2]) });
  };
  const segs = [{ t: "flat", L: 12 }, ...(track.seg || []), { t: "flat", L: 16 }];
  segs.forEach((s, i) => { at.push([x, y]); const n = s.rep || 1; for (let r = 0; r < n; r++) add({ ...s, s: s.s && r === n - 1 }, i) });
  let minY = 0; tops.forEach((p) => (p.top || p.tri || []).forEach((q) => minY = Math.min(minY, q[1])));
  const bottom = minY - 7;
  const pieces = tops.map((p) => {
    if (p.circle) { const [cx, cy, r] = p.circle; return { c: p.c, seg: p.seg, pts: Array.from({ length: 28 }, (_, i) => [cx + r * Math.cos(i / 28 * 2 * Math.PI), cy + r * Math.sin(i / 28 * 2 * Math.PI)]) } }
    if (p.block) return { c: p.c, seg: p.seg, ceil: 1, k: p.k, pts: p.block };
    if (p.tri) return { c: p.c, seg: p.seg, pts: p.tri };
    const t = p.top; return { c: p.c, seg: p.seg, k: p.k, top: t, pts: [[t[0][0], bottom], ...t, [t[t.length - 1][0], bottom]] };
  });
  pieces.push(...extra);
  // стіни на старті й фініші
  pieces.unshift({ c: "#5a4fcf", wall: 1, pts: [[-4, bottom], [0, bottom], [0, 9], [-4, 9]] });
  pieces.push({ c: "#5a4fcf", wall: 1, pts: [[x, bottom], [x + 4, bottom], [x + 4, y + 9], [x, y + 9]] });
  rt.push([x - 6, y + 1.2]); const g = track.g && track.g.t !== "all" ? { ...track.g } : null, rtL = routeLen(rt);
  if (g && g.t === "some") g.n = Math.min(g.n, Math.max(1, shapes.length)); if (g && g.t === "time") g.add = 5;
  if (g && g.t === "run" && shapes.length) { const e = shapes[0]; delete e.mv; e.run = [Math.min(30, x / 3), rtL[rtL.length - 1][2] - 4, 8] }
  return { pieces, labels, shapes, start: { x: 4, y: 0 }, fin: { x: x - 6, y }, minY, bottom, len: x, at, rt, rtL, goal: g,
    ...(mats.length ? { mats } : {}), ...(wind.length ? { wind } : {}), ...(btn.length ? { btn } : {}), ...(loops.length ? { loops } : {}), ...(grav.length ? { grav } : {}) };
}

/* 10 перших трас — у trasy1.js, 11–20 — у trasy2.js. Відрізки (SEG) лишаються для «Конструктора» й кодів трас. */
export { MAPS } from "./trasy1.js?v=2";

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
  { id: "sink", n: "На одній ділянці колеса провалювалися в сніг", sev: 2, need: "first", why: "Колеса заходили в трасу, ніби вона там нижча, ніж намальована." },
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
  const s = JSON.stringify({ v: 1, n: t.n, seg: t.seg.map((x) => { const o = { ...x }; delete o.id; return o }), ...(t.g && t.g.t !== "all" ? { g: t.g } : {}) });
  return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeTrack(code) {
  try {
    const s = decodeURIComponent(escape(atob(String(code).trim().replace(/-/g, "+").replace(/_/g, "/"))));
    const o = JSON.parse(s); if (!o || !Array.isArray(o.seg)) return null;
    o.seg = o.seg.filter((x) => SEG[x.t]).slice(0, 40).map((x) => clampSeg(x));
    o.n = String(o.n || "Траса друга").slice(0, 30); const g = clampGoal(o.g); if (g) o.g = g; else delete o.g; return { n: o.n, seg: o.seg, ...(g ? { g } : {}) };
  } catch (e) { return null }
}
export function clampGoal(g) { if (!g || !(g.t in TGOALS) || g.t === "all") return null; const d = TGOALS[g.t]; return d ? { t: g.t, n: Math.max(d[2], Math.min(d[3], Math.round(+g.n) || d[5])) } : { t: g.t } }
export function clampSeg(x) {
  const d = SEG[x.t], o = { t: x.t };
  d.p.forEach(([k, , mn, mx, , def]) => { const v = +x[k]; o[k] = isFinite(v) ? Math.max(mn, Math.min(mx, v)) : def });
  if (x.t === "fn") o.e = compileFn(x.e) ? String(x.e).slice(0, 60) : d.ex;
  if (x.t === "draw") o.y = Array.isArray(x.y) && x.y.length >= 5 && x.y.length <= 25 ? x.y.map((v) => Math.max(-6, Math.min(8, +(+v || 0).toFixed(1)))) : DRAW0.slice();
  if (x.m === "ice" || x.m === "mud") o.m = x.m;
  if (x.s) o.s = +x.s === 2 ? 2 : 1; const r = Math.round(+x.rep || 1); if (r > 1) o.rep = Math.min(10, r);
  return o;
}
export function hashTrack(t) { let h = 2166136261; const s = JSON.stringify(t.seg || t.id) + (t.g && t.g.t !== "all" ? JSON.stringify(t.g) : ""); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(36) }
