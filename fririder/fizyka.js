/* Фрірайдер NY: фізика без картинки. Два колеса + вершник (метод Верле), крок 1/240 с.
   Окремий файл, щоб та сама фізика працювала в грі (hra.js) і в перевірці трас (tools/fririder_bot.mjs).
   T — траса {B, segs, near, loops, grav}, S — стан їзди, keys — натиснуті кнопки, bug(id) — чи ввімкнено баг. */
export const WR = .5, HR = .38, DT = 1 / 240;
export const FRAMES = {
  sport: { n: "Спорт", e: "⚡", d: "Швидка рама: розганяється найсильніше.", acc: 36, max: 19, lean: 7, grip: .55 },
  tryuk: { n: "Трюк", e: "🔺", d: "Легка трикутна рама: легко крутити в повітрі.", acc: 30, max: 16, lean: 10, grip: .55 },
  tank: { n: "Танк", e: "🧱", d: "Важка рама: чіпко тримає трасу, повільніше крутиться.", acc: 30, max: 16, lean: 5.5, grip: .8 },
};
/* диби, вольт, задній хід, розворот (як в Elasto Mania) */
export const TRICK = { T: .9, LG: 4, KD: 4, VOLT: 1.9, REV: .4, TURN: .28, AF: .7 };
/* очки за трюки: база × комбо (до ×5, якщо між трюками менш як 4 с) */
export const TPTS = { flip: 200, wheel: 80, wheel2: 40, fly: 120, clean: 60, loop: 200, ceil: 100 };

/* Браузери рахують sin, cos, atan2 і hypot трохи по-різному (останній розряд), і за кілька секунд їзди це вже інша траєкторія.
   Тому довжину беремо через sqrt (він усюди однаковий), а кути й контури округлюємо: заїзд однаковий у будь-якому браузері. */
const hyp = (x, y) => Math.sqrt(x * x + y * y), at2 = (y, x) => Math.round(Math.atan2(y, x) * 1e9) / 1e9, q6 = (v) => Math.round(v * 1e6) / 1e6;
const dist = (a, b) => hyp(a.x - b.x, a.y - b.y);
const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a };
function closest(px, py, s) {
  const x1 = s[0], y1 = s[1], dx = s[2] - x1, dy = s[3] - y1, l = dx * dx + dy * dy;
  let t = l ? ((px - x1) * dx + (py - y1) * dy) / l : 0; t = Math.max(0, Math.min(1, t));
  return [x1 + t * dx, y1 + t * dy];
}

/* Колізії: відрізки контурів. Звичайні траси — кошики по x, вільні (B.free) — клітинки x,y. sink — баг «провалюється»: номер відрізка або (вільні траси) вікно [x0,y0,x1,y1], де підлога на 0,35 м нижча, ніж намальована */
export function coll(B, sink = -1) {
  let segs = [];
  B.pieces.forEach((p, i) => {
    if (p.deco) return; const dy = i === sink ? -.4 : 0;
    [p.pts, ...(p.holes || [])].forEach((ring) => ring.forEach((a, j) => { if (p.line && j === ring.length - 1) return; const b = ring[(j + 1) % ring.length]; const q = [a[0], a[1] + dy, b[0], b[1] + dy]; if (p.lay) q[6] = p.lay; segs.push(q) }));
  });
  (B.loops || []).forEach((l, i) => { // нижні чверті петлі тверді по черзі: спершу права (заїзд), після верху — ліва (виїзд)
    const N = 48, q = (k) => { const a = -Math.PI / 2 + k / N * 2 * Math.PI; return [l.x + l.R * Math.cos(a), l.y + l.R * Math.sin(a)] };
    for (let k = 0; k < N; k++) segs.push([...q(k), ...q(k + 1), i, k < N / 4 ? 0 : k >= N * 3 / 4 ? 1 : 2]);
  });
  if (Array.isArray(sink)) segs = segs.flatMap((s) => {
    const [x0, y0, x1, y1] = sink, dx = s[2] - s[0], dy = s[3] - s[1]; if (s[4] != null || Math.abs(dy) > Math.abs(dx) || Math.max(s[0], s[2]) <= x0 || Math.min(s[0], s[2]) >= x1) return [s];
    const at = (x) => s[1] + dy * (x - s[0]) / dx, m = at(Math.max(x0, Math.min(x1, (s[0] + s[2]) / 2))); if (m < y0 || m > y1) return [s];
    const c = [s[0], ...[x0, x1].filter((x) => (x - s[0]) * (x - s[2]) < 0).sort((a, b) => (a - b) * dx), s[2]], o = [];
    for (let i = 1; i < c.length; i++) { const mx = (c[i - 1] + c[i]) / 2, d = mx > x0 && mx < x1 ? -.35 : 0, q = [c[i - 1], at(c[i - 1]) + d, c[i], at(c[i]) + d]; if (s[6]) q[6] = s[6]; o.push(q) }
    return o;
  });
  for (const s of segs) for (let i = 0; i < 4; i++) s[i] = q6(s[i]);
  const cells = new Map(), CS = 4;
  if (B.free) {
    segs.forEach((s) => {
      const a = Math.floor((Math.min(s[0], s[2]) - .7) / CS), b = Math.floor((Math.max(s[0], s[2]) + .7) / CS), c = Math.floor((Math.min(s[1], s[3]) - .7) / CS), d = Math.floor((Math.max(s[1], s[3]) + .7) / CS);
      for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) { const k = i * 4096 + j; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(s) }
    });
    return { segs, cells, CS, near: (x, y) => cells.get(Math.floor(x / CS) * 4096 + Math.floor(y / CS)) || NONE };
  }
  segs.forEach((s) => { const a = Math.floor((Math.min(s[0], s[2]) - 1) / CS), b = Math.floor((Math.max(s[0], s[2]) + 1) / CS); for (let c = a; c <= b; c++) { if (!cells.has(c)) cells.set(c, []); cells.get(c).push(s) } });
  return { segs, cells, CS, near: (x) => cells.get(Math.floor(x / CS)) || NONE };
}
const NONE = [];
/* відрізок зараз не тримає: інший шар (рампа позаду) або відкрита чверть петлі */
const off = (S, s) => s[6] ? s[6] !== S.lay : s[4] != null && s[5] < 2 && S.lp[s[4]] !== s[5];

export function newState(B, frame) {
  const F = FRAMES[frame] || FRAMES.tryuk, st = B.start;
  const S = {
    F, t: 0, shown: 0, run: false, over: false, air: false, steps: 0, rec: [],
    pts: [{ x: st.x - 1.05, y: st.y + WR, px: st.x - 1.05, py: st.y + WR, s: 0, a: 0 },
      { x: st.x + 1.05, y: st.y + WR, px: st.x + 1.05, py: st.y + WR, s: 0, a: 0 },
      { x: st.x + .35, y: st.y + 2.6, px: st.x + .35, py: st.y + 2.6 }],
    got: B.shapes.map(() => false), hist: [],
    dir: 1, ry: 0, cam: 4, slope: 0, turn: null, volt: 0, pa: 0, spinA: 0, airT: 0, wh: 0, whShown: false,
    lp: (B.loops || []).map(() => 0), lpR: (B.loops || []).map(() => false), g: 1, lay: 1, gr: 0, gf: 0,
    tp: 0, combo: 0, lastT: -9, land: null, cT: 0, cShown: false, st: { flip: 0, maxFlip: 0, wheel: 0, fly: 0, clean: 0, loop: 0, ceil: 0, combo: 0 },
  };
  S.L = [dist(S.pts[0], S.pts[1]), dist(S.pts[0], S.pts[2]), dist(S.pts[1], S.pts[2])];
  return S;
}
export function doTurn(S) { if (!S || S.over || S.turn) return false; S.dir = -S.dir; S.rev = false; S.turn = { t: 0, a: S.L[1], b: S.L[2] }; return true }
export function doVolt(S, k) { if (S && !S.over) S.volt += k === "left" ? 1 : -1 }

/* Один крок. ev: {crash(text, point), shape(i), fin(), trick(kind, n, pts, combo)} */
export function step(T, S, keys, bug, ev) {
  const B = T.B, [r, f, h] = S.pts, F = S.F, dir = S.dir, D = dir > 0 ? r : f;
  const bl = dist(r, f) || 1, ux = (f.x - r.x) / bl, uy = (f.y - r.y) / bl, ang = at2(uy, ux);
  const vAlong = dir * ((r.x - r.px + f.x - f.px) * ux + (r.y - r.py + f.y - f.py) * uy) / 2 / DT;
  if (!keys.brake) S.rev = false;
  if (keys.gas || (keys.brake && bug("brake"))) { const wk = dir < 0 && bug("turn") ? .22 : 1; D.s = dir * Math.min(F.max * (wk < 1 ? .3 : 1), dir * D.s + F.acc * wk * DT) }
  else if (keys.brake) {
    if (!S.rev && !S.air && Math.abs(vAlong) < .8) S.rev = true; // спершу зупинись, потім назад
    if (!S.rev || S.air) { r.s *= 1 - 10 * DT; f.s *= 1 - 10 * DT }
    else D.s = dir * Math.max(-F.max * TRICK.REV, Math.min(0, dir * D.s) - F.acc * .5 * DT); // задній хід
  }
  if (S.turn) { // розворот: вершник переходить на інший бік
    const k = Math.min(1, (S.turn.t += DT / TRICK.TURN)), e = k * k * (3 - 2 * k);
    S.L[1] = S.turn.a + (S.turn.b - S.turn.a) * e; S.L[2] = S.turn.b + (S.turn.a - S.turn.b) * e; if (k >= 1) S.turn = null;
  }
  let lean = (keys.left ? 1 : 0) - (keys.right ? 1 : 0); if (bug("lean")) lean = -lean;
  const om = (((ang - S.pa + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) / DT; S.pa = ang; S.om = om;
  let tq = lean * F.lean; const da = wrap(ang - S.slope);
  if (lean && !S.air && lean * dir > 0) { // диби на місці: нахил назад тримає рівновагу
    const rel = lean * da;
    tq = lean * F.lean * TRICK.LG * Math.max(-.8, Math.min(1, (TRICK.T - rel) / TRICK.T)) - TRICK.KD * om;
  }
  const back = dir * da;
  if (!S.air && lean * dir <= 0 && back > TRICK.AF) { // антиперекид: газ на високих дибах не валить назад
    tq -= dir * F.lean * TRICK.LG * Math.min(1, (back - TRICK.AF) / .4); if (om * dir > 0) tq -= TRICK.KD * om;
  }
  const cx = (r.x + f.x + h.x) / 3, cy = (r.y + f.y + h.y) / 3;
  let g = bug("grav") && (B.free ? S.got.filter(Boolean).length * 2 >= S.got.length : cx > B.len / 2) ? 9 : 20;
  S.g = 1; if (B.grav) for (const z of B.grav) if (cx > z[0] && cx < z[2] && cy > z[1] && cy < z[3]) { S.g = -1; if (bug("zone")) S.g = 1; g = 20 * S.g; break }
  const vw = S.volt * TRICK.VOLT * F.lean / 7 * DT; S.volt = 0;
  for (const p of S.pts) {
    let vx = p.x - p.px, vy = p.y - p.py;
    if (tq) { vx += -(p.y - cy) * tq * DT * DT; vy += (p.x - cx) * tq * DT * DT }
    if (vw) { vx += -(p.y - cy) * vw; vy += (p.x - cx) * vw } // вольт: різкий поштовх
    vx *= .9995; vy *= .9995;
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy - g * DT * DT;
  }
  if (S.lp.length) loops(B, S, cx, cy, ev);
  if (B.sw) for (const z of B.sw) if (cx > z[0] && cx < z[2] && cy > z[1] && cy < z[3]) { S.lay = z[4]; break }
  let tr = false, tf = false;
  for (let it = 0; it < 4; it++) {
    con(r, f, S.L[0]); con(r, h, S.L[1]); con(f, h, S.L[2]);
    tr = collideWheel(T, S, r, F.grip) || tr; tf = collideWheel(T, S, f, F.grip) || tf;
  }
  const wasAir = S.air; S.air = !(tr || tf); S.tr = tr; S.tf = tf; S.gr = tr ? 0 : S.gr + DT; S.gf = tf ? 0 : S.gf + DT; const onR = S.gr < .09, onF = S.gf < .09; // дотик мерехтить, тому пам'ятаємо його 0,09 с
  if (!S.air) { const w = tr && tf ? null : tr ? r : f; S.slope = w ? at2(-w.nx, w.ny) : ang }
  tricks(S, wasAir, dir > 0 ? onR : onF, dir > 0 ? onF : onR, om, ang, ev, tr ? r : f);
  for (const s of T.near(h.x, h.y)) { if (s.length > 4 && off(S, s)) continue; const [qx, qy] = closest(h.x, h.y, s); if ((h.x - qx) ** 2 + (h.y - qy) ** 2 < HR * HR) return ev.crash("Вершник торкнувся траси головою.", h) }
  const kill = B.kill != null ? B.kill : B.minY - 5;
  if (h.y < kill || r.y < kill) return ev.crash("Падіння в яму! Спробуй розігнатися сильніше.", r);
  if (B.top != null && h.y > B.top) return ev.crash("Ти вилетів за межі траси.", h);
  const ws = bug("wheel") ? -1 : 1; for (const w of [r, f]) w.a -= ws * w.s * DT / WR;
  S.t += DT; if (!(bug("timer") && S.air)) S.shown += DT;
  if (++S.steps % 8 === 0) S.rec.push(+cx.toFixed(2), +((r.y + f.y) / 2).toFixed(2), +at2(f.y - r.y, f.x - r.x).toFixed(3));
  const sh = B.shapes; for (let i = 0; i < sh.length; i++) if (!S.got[i]) { const s = sh[i]; if (S.pts.some((p) => hyp(p.x - s.x, p.y - s.y) < 1.4)) { S.got[i] = true; if (B.free) S.cp = { i, dir: S.dir, lay: S.lay, lp: S.lp.slice(), lpR: S.lpR.slice(), ar: S.ar }; ev.shape(i) } }
  if (Math.abs(cx - B.fin.x) < 1.2 && (!B.free || (B.fin.inv ? cy < B.fin.y + .5 && cy > B.fin.y - 5 : cy > B.fin.y - .5 && cy < B.fin.y + 5))) {
    if (S.got.every(Boolean) || bug("gate")) return ev.fin();
    if (!S.warned) { S.warned = true; ev.early() }
  } else S.warned = false;
}
function loops(B, S, cx, cy, ev) {
  B.loops.forEach((l, i) => {
    const d = hyp(cx - l.x, cy - l.y), left = cx < l.x;
    if (d < l.R && cy > l.y) { const k = left ? 1 : 0; if (k !== S.lp[i]) { S.lp[i] = k; S.lpR[i] = true } } // верхню точку пройдено
    else if (d > l.R + 1.4) { if (S.lpR[i] && (S.lp[i] === 1) !== left) trick(S, "loop", 1, ev); S.lpR[i] = false; S.lp[i] = left ? 0 : 1 }
  });
}
function trick(S, kind, n, ev) {
  S.combo = S.t - S.lastT < 4 ? Math.min(5, S.combo + 1) : 1; S.lastT = S.t;
  const base = kind === "flip" ? TPTS.flip * n * n : TPTS[kind], p = base * S.combo; S.tp += p;
  const st = S.st; st.combo = Math.max(st.combo, S.combo);
  if (kind === "flip") { st.flip += n; st.maxFlip = Math.max(st.maxFlip, n) } else if (kind !== "wheel2") st[kind]++;
  ev.trick(kind, n, p, S.combo);
}
function tricks(S, wasAir, back, front, om, ang, ev, w) {
  if (S.air) { S.airT += DT; S.spinA += om * DT; S.wh = 0; S.cT = 0; S.cShown = false; S.land = null; return }
  if (wasAir && S.airT > .3) {
    const n = Math.floor((Math.abs(S.spinA) + .5) / (2 * Math.PI)); if (n) trick(S, "flip", n, ev);
    if (S.airT > 1.15) trick(S, "fly", 1, ev);
    if (S.airT > .75) S.land = { t: 0, ok: Math.abs(wrap(ang - at2(-w.nx, w.ny))) < .3 };
  }
  S.airT = 0; S.spinA = 0;
  if (S.land) { S.land.t += DT; if (S.land.t > .3) { const ok = S.land.ok && back && front; S.land = null; if (ok) trick(S, "clean", 1, ev) } }
  if (w.ny < -.75) { if ((S.cT += DT) > .45 && !S.cShown) { S.cShown = true; trick(S, "ceil", 1, ev) } } else { S.cT = 0; S.cShown = false }
  if (back && !front) { S.wh += DT; if (S.wh > S.st.wheelT || !S.st.wheelT) S.st.wheelT = S.wh; if (S.wh > 1.2 && !S.whShown) { S.whShown = true; S.whN = 1; trick(S, "wheel", 1, ev) } else if (S.whShown && S.wh > 1.2 + S.whN && S.whN < 8) { S.whN++; trick(S, "wheel2", S.whN, ev) } }
  else if (back && front) { S.wh = 0; S.whShown = false }
}
function con(a, b, L) { const dx = b.x - a.x, dy = b.y - a.y, d = hyp(dx, dy) || 1e-6, k = (d - L) / d / 2; a.x += dx * k; a.y += dy * k; b.x -= dx * k; b.y -= dy * k }
function collideWheel(T, S, w, grip) {
  let hit = false;
  for (const s of T.near(w.x, w.y)) {
    if (s.length > 4 && off(S, s)) continue;
    const [qx, qy] = closest(w.x, w.y, s), dx = w.x - qx, dy = w.y - qy, d2 = dx * dx + dy * dy;
    if (d2 >= WR * WR) continue; hit = true;
    const d = Math.sqrt(d2) || 1e-6, nx = dx / d, ny = dy / d, pen = WR - d; w.nx = nx; w.ny = ny;
    w.x += nx * pen; w.y += ny * pen;
    let vx = (w.x - w.px) / DT, vy = (w.y - w.py) / DT;
    const vn = vx * nx + vy * ny; if (vn < 0) { vx -= nx * vn; vy -= ny * vn }
    const tx = ny, ty = -nx, vt = vx * tx + vy * ty, dv = (vt - w.s) * grip;
    vx -= tx * dv * .5; vy -= ty * dv * .5; w.s += dv * .5;
    w.px = w.x - vx * DT; w.py = w.y - vy * DT;
  }
  return hit;
}
/* Після падіння: стати біля останнього спійманого бага. Шукаємо поруч на маршруті місце, де ровер рівно стоїть.
   Спіймані баги лишаються, час іде далі, +3 с. */
export function fromFlag(T, S, frame) {
  const c = S.cp, B = T.B; if (!c || !B.rt) return null; const b = B.shapes[c.i], R = []; let j = 0, bd = 1e9;
  for (let i = 1; i < B.rt.length; i++) { const p = B.rt[i - 1], q = B.rt[i], n = Math.max(1, Math.round(hyp(q[0] - p[0], q[1] - p[1]) / 1.5)); for (let k = 0; k < n; k++) { const x = p[0] + (q[0] - p[0]) * k / n, y = p[1] + (q[1] - p[1]) * k / n, d = hyp(x - b.x, y - b.y); if (d < bd) { bd = d; j = R.length } R.push([x, y]) } }
  const ev = { crash() { n.over = true }, fin() { }, shape() { }, early() { }, trick() { } }, K = { gas: 0, brake: 0, left: 0, right: 0 }; let n = null;
  for (let q = 0; q <= 60; q++) {
    const i = j + (q % 3 === 2 ? 1 : -1) * Math.ceil(q * 2 / 3) * (q ? 1 : 0); if (q < 60 && (i < 0 || i >= R.length)) continue; const [x, y] = q < 60 ? R[i] : [B.start.x, B.start.y + 1]; // останній варіант — старт
    n = newState({ ...B, start: { x, y: y - .5 } }, frame); n.got = S.got.slice(); n.lay = c.lay; n.lp = c.lp.slice(); n.lpR = c.lpR.slice(); let up = 0;
    for (let k = 0; k < 420 && !n.over; k++) { step(T, n, K, () => false, ev); n.pts.forEach((p) => { p.px += (p.x - p.px) * .06; if (p.s) p.s *= .9 }); up = Math.max(up, Math.abs(n.pts[0].x + n.pts[1].x - 2 * x) / 2) }
    const [w, f] = n.pts, a = at2(f.y - w.y, f.x - w.x); if (n.over || n.g < 0 || Math.abs(a) > .45 || n.gr > .1 || n.gf > .1 || up > 3 || hyp(w.x - w.px, w.y - w.py) / DT > .8) continue;
    for (const p of n.pts) { p.px = p.x; p.py = p.y; if (p.s != null) p.s = 0 }
    if (c.dir < 0) { const t = n.L[1]; n.dir = -1; const h = n.pts[2], m = (w.x + f.x) / 2, my = (w.y + f.y) / 2, ux = q6(Math.cos(a)), uy = q6(Math.sin(a)), d = (h.x - m) * ux + (h.y - my) * uy; h.x -= 2 * d * ux; h.y -= 2 * d * uy; h.px = h.x; h.py = h.y; n.L[1] = n.L[2]; n.L[2] = t }
    return Object.assign(n, { t: S.t + 3, shown: S.shown + 3, rec: S.rec, steps: S.steps, falls: (S.falls || 0) + 1, cp: c, ar: c.ar, run: false, over: false, volt: 0, airT: 0, spinA: 0, ry: c.dir < 0 ? Math.PI : 0, cam: 4 * c.dir, tp: S.tp >> 1, st: { ...S.st }, lastT: -9 });
  }
  return null;
}
/* Копія стану для перевірки трас наперед */
export function cloneState(S) { return { ...S, pts: S.pts.map((p) => ({ ...p })), got: S.got.slice(), lp: S.lp.slice(), lpR: S.lpR.slice(), L: S.L.slice(), turn: S.turn && { ...S.turn }, land: S.land && { ...S.land }, st: { ...S.st }, rec: [], hist: [] } }
