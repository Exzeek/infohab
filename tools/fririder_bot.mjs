/* Перевірка трас Фрірайдера: пошук проїзду від старту до фінішу тією самою фізикою, що в грі.
   node tools/fririder_bot.mjs [id|all] [--rama=tryuk] [--shyryna=90] [--dity=N]
     без --dity  шукає швидкий проїзд і записує його в tools/fririder_proizd.json (список [кнопки, кроків])
     --dity=N    N заїздів «дитини»: рішення раз на 0,2 с, випадкова затримка до 0,15 с; показує, скільки доїхало
     --povtor    лише відтворює записані проїзди (швидко, для щоденної перевірки) */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url)), F = path.join(dir, "../fririder/");
const { coll, newState, step, doTurn, doVolt, cloneState, fromFlag, shapeAt, goalOk, moved, DT } = await import(F + "fizyka.js");
const { build, MAPS } = await import(F + "trasy.js"); const { MAPS2 } = await import(F + "trasy2.js");
/* траса з «Конструктора» (так було зроблено траси 1–10 до 23.12): стереже, щоб учнівські траси й коди їхали як раніше */
export const KONSTR = { id: "k1", n: "Траса з конструктора", k: 5, seg: JSON.parse(fs.readFileSync(path.join(dir, "fririder_konstr.json"), "utf8")) };
const opt = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith("--")).map((a) => { const [k, v] = a.slice(2).split("="); return [k, v ?? 1] }));
const ids = process.argv.slice(2).filter((a) => !a.startsWith("--")), OUT = path.join(dir, "fririder_proizd.json");
/* кнопки: 1 газ, 2 гальмо, 4 нахил ⟲, 8 нахил ⟳, 16 розворот перед дією */
const ACTS = [1, 5, 9, 0, 4, 8, 2, 6, 10, 17, 16], noBug = () => false;
export function apply(T, S, m, n, prev, ev) {
  if (m & 16) doTurn(S); if ((m & 4) && !(prev & 4)) doVolt(S, "left"); if ((m & 8) && !(prev & 8)) doVolt(S, "right");
  const k = { gas: m & 1, brake: m & 2, left: m & 4 ? 1 : 0, right: m & 8 ? 1 : 0 };
  for (let i = 0; i < n && !S.over; i++) step(T, S, k, noBug, ev);
}
const mkEv = (S) => ({ crash: (t) => { S.over = "crash"; S.why = t }, fin: () => { S.over = "win" }, shape() { }, early() { }, trick() { } });
/* маршрут: точки через 1 м; баги прив'язані до найближчої точки, далі без бага не зараховуємо */
export function route(B) {
  const R = []; let rt = B.rt; // старі траси: їдемо по верху відрізків
  if (!rt) { rt = [[B.start.x, B.start.y + 1]]; B.pieces.forEach((p) => p.top && p.top.forEach(([x, y]) => { if (x > rt[rt.length - 1][0] + 1 && x < B.fin.x) rt.push([x, y + 1.2]) })); rt.push([B.fin.x, B.fin.y + 1.2]) }
  for (let i = 1; i < rt.length; i++) { const a = rt[i - 1], b = rt[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L)); for (let k = i === 1 ? 0 : 1; k <= n; k++) R.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]) }
  const some = B.goal && B.goal.t === "some", at = B.shapes.map((s) => { if (s.run) return 1e9; let j = 0, d = 1e9; R.forEach((q, i) => { const e = Math.hypot(q[0] - s.x, q[1] - s.y); if (e < d - .3) { d = e; j = i } }); return some ? 1e9 : j }); // за ціллю «N із M» баги дають бал, а не межу
  const bt = (B.btn || []).map((b) => { let j = 0, d = 1e9; R.forEach((q, i) => { const e = Math.hypot(q[0] - b[0], q[1] - b[1]); if (e < d - .3) { d = e; j = i } }); return j });
  // точки, де під колесами буває лише рухома платформа: туди можна, тільки коли вона там
  const mv = R.map(([x, y]) => { const m = B.pieces.filter((p) => { if (!p.mv) return false; const a = Math.min(...p.pts.map((q) => q[0])), b = Math.max(...p.pts.map((q) => q[0])), t = Math.max(...p.pts.map((q) => q[1])); return x > a + Math.min(0, p.mv[0]) && x < b + Math.max(0, p.mv[0]) && y > t + Math.min(0, p.mv[1]) - 1 && y < t + Math.max(0, p.mv[1]) + 3.5 }); return m.length ? m.map((p) => ({ p, a: Math.min(...p.pts.map((q) => q[0])), b: Math.max(...p.pts.map((q) => q[0])), t: Math.max(...p.pts.map((q) => q[1])) })) : null });
  return { R, at, bt, mv };
}
function advance(rt, S, pi) { // найдальша точка маршруту, до якої доїхав (вікно вперед 7 м)
  const x = (S.pts[0].x + S.pts[1].x + S.pts[2].x) / 3, y = (S.pts[0].y + S.pts[1].y + S.pts[2].y) / 3;
  let cap = rt.R.length - 1; for (let i = 0; i < rt.at.length; i++) if (!S.got[i]) cap = Math.min(cap, rt.at[i]);
  let btn = -1; rt.bt.forEach((a, i) => { if (!S.bt[i] && a < cap) { cap = a; btn = i } }); if (rt.B.goal && !goalOk(rt.B, S)) cap = Math.min(cap, rt.R.length - 6);
  let best = pi, bd = 3.2; for (let i = pi + 1; i <= Math.min(cap, pi + 7); i++) { const u = rt.mv[i]; if (u && !u.some((m) => { const [a, b] = moved(m.p, S); return x > m.a + a - 3 && x < m.b + a + 3 && Math.abs(m.t + b + 1.2 - rt.R[i][1]) < 2.6 && rt.R[i][0] < m.b + a })) break; const d = Math.hypot(rt.R[i][0] - x, rt.R[i][1] - y); if (d < bd) { best = i } }
  if (best === pi && rt.B.goal && rt.B.goal.t === "some") for (let i = pi + 8; i <= Math.min(cap, pi + 30); i++) if (Math.hypot(rt.R[i][0] - x, rt.R[i][1] - y) < 2.4) best = i;
  const nx = rt.R[Math.min(rt.R.length - 1, best + 1)]; let d = Math.hypot(nx[0] - x, nx[1] - y);
  if (btn >= 0 && best >= cap) { const b = rt.B.btn[btn]; d = Math.min(...S.pts.map((p) => Math.hypot(p.x - b[0], p.y - b[1]))) } else if (best >= cap && rt.B.goal && rt.B.goal.t === "some") d = Math.min(...rt.B.shapes.map((b, i) => S.got[i] ? 99 : Math.hypot(b.x - x, b.y - y))); else if (best >= cap) { const i = rt.at.findIndex((a, j) => !S.got[j] && a === cap); if (i >= 0) d = (() => { const q = shapeAt(rt.B, i, S); return Math.min(...S.pts.map((p) => Math.hypot(p.x - q[0], p.y - q[1]))) })() }
  const q = rt.R[Math.min(rt.R.length - 1, best + 3)], c = rt.R[best], L = Math.hypot(q[0] - c[0], q[1] - c[1]) || 1, vx = (S.pts[0].x - S.pts[0].px + S.pts[1].x - S.pts[1].px) / 2 / DT, vy = (S.pts[0].y - S.pts[0].py + S.pts[1].y - S.pts[1].py) / 2 / DT;
  const plus = rt.B.goal && rt.B.goal.t === "some" ? 12 * S.got.filter(Boolean).length : rt.B.goal && rt.B.goal.t === "trick" ? Math.min(rt.B.goal.n, S.tp) / 60 : 0;
  return [best, plus + best - Math.min(rt.far || 12, d) + .12 * (vx * (q[0] - c[0]) + vy * (q[1] - c[1])) / L];
}
function score(S, v) {
  const [r, f] = S.pts, ang = Math.atan2(f.y - r.y, f.x - r.x), g = S.g || 1; let da = ang - (S.air ? (g < 0 ? Math.PI : 0) : S.slope); while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
  return v - Math.abs(da) * (S.air ? .5 : .8) - Math.abs(S.om || 0) * .12;
}
const key = (S) => { const [r, f] = S.pts; return [r.x * 1.4, r.y * 1.4, Math.atan2(f.y - r.y, f.x - r.x) * 4, (r.x - r.px) / DT / 2.5, (r.y - r.py) / DT / 2.5, (S.om || 0) / 1.5, S.dir, S.got.filter(Boolean).length, S.bt ? S.bt.filter(Boolean).length : 0, S.tp / 200].map(Math.round).join() };
function expand(T, rt, nodes, n) {
  const out = [];
  for (const N of nodes) for (const a of ACTS) {
    const S = cloneState(N.S), ev = mkEv(S); apply(T, S, a, n, N.a, ev);
    if (S.over === "crash") continue; const [pi, v] = advance(rt, S, N.pi);
    out.push({ S, a: a & 15, pi, v: S.over === "win" ? 1e6 - S.t : score(S, v), p: N, m: a });
  }
  return out;
}
const pick = (L, w) => { // 65 % найкращих + решта з різних місць маршруту: якщо лідери впадуть, є запасні
  L.sort((a, b) => b.v - a.v); const seen = new Set(), o = [], rest = [], bin = {}; for (const x of L) { const k = key(x.S); if (seen.has(k)) continue; seen.add(k); if (o.length < w * .65) o.push(x); else { const q = x.pi + "/" + x.S.dir; if ((bin[q] = (bin[q] || 0) + 1) <= 3) rest.push(x) } }
  return o.concat(rest.slice(0, w - o.length));
};
/* чи можна прожити ще 0,6 с хоч якоюсь простою дією */
function alive(T, N) { for (const m of [N.a, 9, 5, 0, 8, 4, 2]) { const S = cloneState(N.S), ev = mkEv(S); apply(T, S, m & 15, T.mov.length ? 480 : T.B.mats ? 264 : 144, N.a, ev); if (S.over !== "crash") return true } return false }
export function solve(T, frame, w, n = 40, maxT = 170) {
  const rt = route(T.B); rt.B = T.B; const S = newState(T.B, frame); let beam = [{ S, a: 0, pi: 0, v: 0, p: null, m: 0 }], best = beam[0], stall = 0;
  for (let t = 0; t < maxT / (n * DT); t++) {
    const C = pick(expand(T, rt, beam, n), Math.round(w * 1.5)); for (const x of C) if (!x.S.over && !alive(T, x)) x.v -= T.mov.length ? 40 : 9; const L = pick(C, w); if (!L.length) return { ok: false, best, rt };
    if (L[0].S.over === "win") return { ok: true, best: L[0], rt };
    if (L[0].pi > best.pi || L[0].S.got.filter(Boolean).length > best.S.got.filter(Boolean).length) { best = L[0]; stall = 0 } else if (++stall > 9 / (n * DT)) return { ok: false, best, rt }; beam = L;
  }
  return { ok: false, best, rt };
}
export const path2 = (N, n = 40) => { const o = []; for (; N && N.p; N = N.p) o.push(N.m); o.reverse(); const r = []; for (const m of o) { const l = r[r.length - 1]; if (l && l[0] === m && !(m & 16)) l[1] += n; else r.push([m, n]) } return r };
export function replay(T, frame, acts, each) { const S = newState(T.B, frame), ev = mkEv(S); let prev = 0; for (const [m, n] of acts) { for (let i = 0; i < n && !S.over; i += 8) { apply(T, S, i ? m & 15 : m, Math.min(8, n - i), i ? m : prev, ev); each && each(S) } prev = m & 15; if (S.over) break } return S }
function child(T, frame, seed) { // «дитина»: дивиться на 1,2 с уперед, діє із затримкою
  let x = seed * 7919 + 13; const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
  const rt = route(T.B); rt.B = T.B; rt.far = 40; let S = newState(T.B, frame), ev = mkEv(S), pi = 0, cur = 0, cpi = 0; const falls = []; let hi = 0, hiT = 0, lastC = null;
  while (S.over !== "win" && S.t < 90) {
    if (S.over) { falls.push([S.pts[2].x | 0, S.pts[2].y | 0]); if (falls.length > 14) break; const n = fromFlag(T, S, frame); S = n || newState(T.B, frame); ev = mkEv(S); cur = 0; pi = n ? cpi : 0 }
    if (S.cp && S.cp !== lastC) { lastC = S.cp; cpi = pi }
    if (pi > hi || S.t < hiT) { hi = pi; hiT = S.t } else if (S.t - hiT > 5) { hiT = S.t - 2; for (const m of [17, 1, 1, 1, 17, 1, 1].slice(0, 4 + rnd() * 3)) { apply(T, S, m, 72, cur, ev); cur = m & 15; if (S.over) break } continue } // застряг: від'їхати й розігнатися
    let beam = [{ S: cloneState(S), a: cur, pi, v: 0, p: null, m: 0 }], last = beam;
    for (let d = 0; d < 5; d++) { const L = pick(expand(T, rt, beam, 60), 7); if (!L.length) break; last = beam = L; if (L[0].S.over) break }
    let N = last[0]; while (N.p && N.p.p) N = N.p; const lag = Math.round(rnd() * 36), n = 48 + Math.round(rnd() * 10);
    apply(T, S, cur, lag, cur, ev); if (S.over) continue; const m = rnd() < .04 ? cur : N.m; apply(T, S, m, n, cur, ev); cur = m & 15; pi = advance(rt, S, pi)[0];
  }
  return { S, falls };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const ALL = [...MAPS, ...MAPS2, KONSTR], list = !ids.length || ids[0] === "all" ? ALL : ALL.filter((m) => ids.includes(m.id)), fr = opt.rama || "tryuk"; let bad = 0;
  const rd = () => { try { return JSON.parse(fs.readFileSync(OUT, "utf8")) } catch { return {} } };
  for (const m of list) {
    const B = build(m), T = { B, ...coll(B) }, t0 = Date.now();
    if (opt.povtor) { const a = rd()[m.id], S = a ? replay(T, a.f, a.a) : null, ok = S && S.over === "win"; if (!ok) bad++; console.log(ok ? "✅" : "❌", m.id, m.n, ok ? S.t.toFixed(1) + " с" : a ? S.why || "не доїхав" : "немає запису"); continue }
if (opt.dity) { const N = +opt.dity, r = []; for (let i = 1; i <= N; i++) r.push(child(T, fr, i)); const w = r.filter((x) => x.S.over === "win"), ts = w.map((x) => x.S.t).sort((a, b) => a - b), fl = r.map((x) => x.falls.length), c = {}; r.forEach((x) => x.falls.forEach(([a, b]) => { const k = (Math.round(a / 6) * 6) + "," + (Math.round(b / 6) * 6); c[k] = (c[k] || 0) + 1 })); console.log(`${m.id} ${m.n}: доїхали ${w.length}/${N}, медіана ${(ts[ts.length >> 1] || 0).toFixed(1)} с, падінь у середньому ${(fl.reduce((a, b) => a + b, 0) / N).toFixed(1)}: ` + Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `(${k})×${v}`).join(" ") + (w.length < N ? " застрягли: " + r.filter((x) => x.S.over !== "win").map((x) => `(${x.S.pts[0].x | 0},${x.S.pts[0].y | 0})`).join(" ") : "") + `  [${((Date.now() - t0) / 1000).toFixed(0)} с]`); continue }
    const nn = +(opt.krok || 40), q = solve(T, fr, +(opt.shyryna || 90), nn), S = q.best.S, a = path2(q.best, nn); if (!q.ok) bad++;
    console.log(q.ok ? "✅" : "❌", m.id, m.n, q.ok ? S.t.toFixed(1) + " с" : `зупинка в (${S.pts[0].x.toFixed(1)}, ${S.pts[0].y.toFixed(1)}), точка ${q.best.pi}/${q.rt.R.length}, багів ${S.got.filter(Boolean).length}/${S.got.length} [${S.got.map((g, i) => g ? "" : i).filter((s) => s !== "").join()}]`, `${((Date.now() - t0) / 1000).toFixed(0)} с роботи`);
    if (q.ok && !opt.sukho) { const o = rd(); o[m.id] = { f: fr, t: +S.t.toFixed(2), a }; fs.writeFileSync(OUT, "{\n" + Object.keys(o).sort((x, y) => (x[0] === y[0] ? x.slice(1) - y.slice(1) : "nek".indexOf(x[0]) - "nek".indexOf(y[0]))).map((k) => `"${k}":${JSON.stringify(o[k])}`).join(",\n") + "\n}\n") } else if (!q.ok) opt.slid && fs.writeFileSync(opt.slid, JSON.stringify(a));
  }
  process.exit(bad ? 1 : 0);
}
