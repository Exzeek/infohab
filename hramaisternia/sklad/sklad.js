/* Склад-сервер — зал ГраМайстерні. Робот штовхає пакети даних у гнізда серверної.
   Вчить планувати кроки й складати алгоритм: грати клавішами або скласти програму з повтором.
   Рівень — рядки символів: # стійка, - підлога, o гніздо, b пакет, B пакет у гнізді, r робот, R робот у гнізді, пробіл — поза складом. */
import { THREE, $, esc, enc, dec, ls, toast, sfx, scene3d, heroGet, heroPick, heroSprite, bindPad, copy, isMute, setMute } from "../zal.js";

const LV = [
  { n: "Перший пакет", h: "Підійди до пакета і штовхни його в гніздо.", b: 2, m: ["#######", "#-r-bo#", "#######"] },
  { n: "Поворот", h: "Пакет можна лише штовхати, тягнути не можна.", b: 6, m: ["######", "#r---#", "#-b--#", "#--#o#", "######"] },
  { n: "Через верх", h: "Обійди стійку, щоб штовхнути другий пакет.", b: 7, m: ["########", "#------#", "#-bo-b-#", "#r-#-o-#", "########"] },
  { n: "Дві полиці", h: "Спершу подумай, який пакет штовхати першим.", b: 10, m: ["#######", "#r----#", "#-b-bo#", "#----o#", "#######"] },
  { n: "Коридор", h: "У коридорі пакет не обійдеш, плануй наперед.", b: 19, m: ["########", "#---#--#", "#-b-b-o#", "#r--#-o#", "########"] },
  { n: "Чотири кути", h: "Пакет у кутку вже не витягнеш. Не заганяй його туди, де немає гнізда.", b: 21, m: ["#######", "#o---o#", "#-b-b-#", "#--r--#", "#-b-b-#", "#o---o#", "#######"] },
  { n: "Три стійки", h: "Шукай пакет, який заважає іншим.", b: 28, m: ["########", "#o-#---#", "#-b--b-#", "#-#-#r-#", "#o--b-o#", "########"] },
  { n: "Велика серверна", h: "Два проходи між рядами. Хто перший?", b: 37, m: ["#########", "#r--#---#", "#-b---b-#", "###-#-###", "#o-b--o-#", "#-----o-#", "#########"] }
];
const DIR = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] };
const ARW = { u: "⬆️", d: "⬇️", l: "⬅️", r: "➡️" };
const KEYS = { ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d", ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r" };

/* ---------- логіка ---------- */
function parse(m) {
  const H = m.length, W = Math.max(...m.map(r => r.length)), wall = [], goal = [], box = new Set();
  let p = 0;
  for (let y = 0; y < H; y++)for (let x = 0; x < W; x++) {
    const c = m[y][x] || " ", i = y * W + x;
    wall[i] = c === "#" ? 1 : c === " " ? 2 : 0;
    goal[i] = "oBR".includes(c);
    if (c === "b" || c === "B") box.add(i);
    if (c === "r" || c === "R") p = i;
  }
  return { W, H, wall, goal, box, p };
}
const clone = s => ({ ...s, box: new Set(s.box) });
function step(s, d) {
  const [dx, dy] = DIR[d], x = s.p % s.W + dx, y = (s.p / s.W | 0) + dy;
  if (x < 0 || y < 0 || x >= s.W || y >= s.H) return 0;
  const n = y * s.W + x;
  if (s.wall[n]) return 0;
  if (s.box.has(n)) {
    const x2 = x + dx, y2 = y + dy, t = y2 * s.W + x2;
    if (x2 < 0 || y2 < 0 || x2 >= s.W || y2 >= s.H || s.wall[t] || s.box.has(t)) return 0;
    s.box.delete(n); s.box.add(t); s.p = n; return 2;
  }
  s.p = n; return 1;
}
const won = s => [...s.box].every(i => s.goal[i]);
/* найкоротший розв'язок у кроках (пошук у ширину); null — розв'язку нема, -1 — завеликий рівень для перевірки */
function solve(s0, limit = 160000) {
  const key = s => s.p + ":" + [...s.box].sort((a, b) => a - b).join(",");
  if (won(s0)) return 0;
  let fr = [clone(s0)], seen = new Set([key(s0)]), d = 0;
  while (fr.length) {
    d++; const nx = [];
    for (const s of fr) for (const k of "udlr") {
      const t = clone(s); if (!step(t, k)) continue;
      const kk = key(t); if (seen.has(kk)) continue; seen.add(kk);
      if (won(t)) return d;
      if (seen.size > limit) return -1;
      nx.push(t);
    }
    fr = nx;
  }
  return null;
}

/* ---------- стан сторінки ---------- */
const prog = ls.get("sklad-prog", {});           // {рівень: кращі кроки}
let mode = "lv", cur = 0, L = null, S = null, hist = [], moves = 0, pushes = 0, done = false, friend = null;
let ED = ls.get("sklad-ed", null) || { n: "Мій склад", s: 8, m: blank(8) }, edTool = "#", edSolved = false, edBest = null;
let running = false;

function blank(n) { return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) => (x === 0 || y === 0 || x === n - 1 || y === n - 1) ? "#" : "-").join("")) }

/* ---------- 3D ---------- */
const cv = $("#cv"), V = scene3d(cv, 0x26304a);
let G = null, robot = null, boxM = new Map(), heroS = null;
const geo = V && {
  rack: new THREE.BoxGeometry(.94, .9, .94), led: new THREE.BoxGeometry(.1, .06, .02), tile: new THREE.BoxGeometry(.98, .08, .98),
  pk: new THREE.BoxGeometry(.66, .62, .66), ring: new THREE.TorusGeometry(.33, .05, 8, 28), disk: new THREE.CircleGeometry(.3, 28)
};
const mat = V && {
  rack: new THREE.MeshStandardMaterial({ color: 0x5c6b8a, roughness: .5, metalness: .3 }),
  t1: new THREE.MeshStandardMaterial({ color: 0x8a94ad, roughness: .9 }), t2: new THREE.MeshStandardMaterial({ color: 0x7a849e, roughness: .9 }),
  led: [0x51cf66, 0x4dabf7, 0xffd43b].map(c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1 })),
  ring: new THREE.MeshStandardMaterial({ color: 0x22b8cf, emissive: 0x22b8cf, emissiveIntensity: .9 }),
  disk: new THREE.MeshStandardMaterial({ color: 0x0b7285, emissive: 0x0b7285, emissiveIntensity: .35 }),
  pk: new THREE.MeshStandardMaterial({ color: 0xf08c00, roughness: .6 }), pkOk: new THREE.MeshStandardMaterial({ color: 0x40c057, emissive: 0x2b8a3e, emissiveIntensity: .45, roughness: .5 })
};
function pkTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#1d1b2e"; x.font = "800 20px monospace"; x.textAlign = "center";
  x.fillText("1011", 32, 28); x.fillText("0110", 32, 50); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let pkLabel = null;
function mkRobot() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.27, .32, .42, 20), new THREE.MeshStandardMaterial({ color: 0x845ef7, roughness: .4, metalness: .2 }));
  body.position.y = .29; body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.BoxGeometry(.44, .3, .36), new THREE.MeshStandardMaterial({ color: 0xe5dbff, roughness: .4 }));
  head.position.y = .66; head.castShadow = true; g.add(head);
  const eye = new THREE.MeshStandardMaterial({ color: 0x1d1b2e, emissive: 0x22b8cf, emissiveIntensity: .8 });
  [-.1, .1].forEach(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), eye); e.position.set(x, .68, .18); g.add(e) });
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .2), eye); ant.position.y = .9; g.add(ant);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), mat.led[2]); tip.position.y = 1.01; g.add(tip);
  [-.3, .3].forEach(x => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .08, 14), new THREE.MeshStandardMaterial({ color: 0x212529 })); w.rotation.z = Math.PI / 2; w.position.set(x, .11, 0); g.add(w) });
  return g;
}
const at = (i, W, H, y = 0) => new THREE.Vector3(i % W - (W - 1) / 2, y, (i / W | 0) - (H - 1) / 2);
function build() {
  if (!V) { draw2d(); return }
  if (G) { V.sc.remove(G); G.traverse(o => { if (o.geometry && !Object.values(geo).includes(o.geometry)) o.geometry.dispose() }) }
  G = new THREE.Group(); V.sc.add(G); boxM.clear();
  const { W, H } = S; V.fit(W, H);
  for (let i = 0; i < W * H; i++) {
    const w = S.wall[i]; if (w === 2) continue;
    const p = at(i, W, H);
    if (w === 1) {
      const r = new THREE.Mesh(geo.rack, mat.rack); r.position.set(p.x, .45, p.z); r.castShadow = r.receiveShadow = true; G.add(r);
      for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(geo.led, mat.led[(i + k) % 3]); l.position.set(p.x - .25 + k * .25, .72 - k * .2, p.z + .475); G.add(l) }
      continue;
    }
    const t = new THREE.Mesh(geo.tile, ((i % W) + (i / W | 0)) % 2 ? mat.t1 : mat.t2); t.position.set(p.x, -.04, p.z); t.receiveShadow = true; G.add(t);
    if (S.goal[i]) { const r = new THREE.Mesh(geo.ring, mat.ring); r.rotation.x = -Math.PI / 2; r.position.set(p.x, .03, p.z); G.add(r); const d = new THREE.Mesh(geo.disk, mat.disk); d.rotation.x = -Math.PI / 2; d.position.set(p.x, .021, p.z); G.add(d) }
  }
  pkLabel = pkLabel || pkTex();
  for (const i of S.box) addBox(i);
  robot = mkRobot(); robot.position.copy(at(S.p, W, H)); G.add(robot);
  const hu = heroGet("sklad-hero");
  if (hu) { heroS = heroSprite(hu, .9); heroS.position.y = 1.45; robot.add(heroS) } else heroS = null;
  syncBoxes(true);
}
function addBox(i) {
  const g = new THREE.Group(), m = new THREE.Mesh(geo.pk, mat.pk); m.position.y = .31; m.castShadow = true; g.add(m);
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(.46, .46), new THREE.MeshBasicMaterial({ map: pkLabel })); lb.rotation.x = -Math.PI / 2; lb.position.y = .625; g.add(lb);
  g.position.copy(at(i, S.W, S.H)); g.userData = { i, m }; G.add(g); boxM.set(g, i);
}
/* пакети — за індексом; після ходу переносимо найближчий меш на нову клітинку */
function syncBoxes(jump) {
  const free = [...S.box], ms = [...boxM.keys()];
  const used = new Set();
  for (const g of ms) { const i = g.userData.i; if (S.box.has(i)) { used.add(i); g.userData.t = i } else g.userData.t = null }
  const rest = free.filter(i => !used.has(i));
  for (const g of ms) if (g.userData.t == null) g.userData.t = rest.shift();
  for (const g of ms) { g.userData.i = g.userData.t; g.userData.m.material = S.goal[g.userData.i] ? mat.pkOk : mat.pk; if (jump) g.position.copy(at(g.userData.i, S.W, S.H)) }
}
let face = 0, last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!V || !S) return;
  V.resize();
  const k = 1 - Math.pow(.0005, dt);
  if (robot) {
    robot.position.lerp(at(S.p, S.W, S.H), k);
    let a = robot.rotation.y, d = face - a; d = Math.atan2(Math.sin(d), Math.cos(d)); robot.rotation.y = a + d * k;
    robot.position.y = Math.abs(Math.sin(now / 160)) * .03;
  }
  for (const g of boxM.keys()) g.position.lerp(at(g.userData.i, S.W, S.H), k);
  mat.led.forEach((m, j) => m.emissiveIntensity = .5 + .5 * Math.max(0, Math.sin(now / 300 + j * 2.1)));
  mat.ring.emissiveIntensity = .6 + .4 * Math.sin(now / 400);
  V.place(0, 0, 1);
  V.draw();
}
const FACE = { u: Math.PI, d: 0, l: -Math.PI / 2, r: Math.PI / 2 };

/* ---------- 2D запасний вигляд ---------- */
function draw2d() {
  if (V || !S) return;
  const c = cv, w = c.clientWidth || 400, x = c.getContext("2d"), n = Math.max(S.W, S.H), z = Math.floor(w / n);
  c.width = c.height = z * n; x.fillStyle = "#161a26"; x.fillRect(0, 0, c.width, c.height);
  x.textAlign = "center"; x.textBaseline = "middle"; x.font = Math.round(z * .7) + "px sans-serif";
  const ox = (n - S.W) * z / 2, oy = (n - S.H) * z / 2;
  for (let i = 0; i < S.W * S.H; i++) {
    const px = ox + (i % S.W) * z, py = oy + (i / S.W | 0) * z, w2 = S.wall[i];
    if (w2 === 2) continue;
    x.fillStyle = w2 === 1 ? "#495057" : "#3b4458"; x.fillRect(px + 1, py + 1, z - 2, z - 2);
    if (w2 === 1) x.fillText("🗄", px + z / 2, py + z / 2 + 2);
    if (S.goal[i]) { x.strokeStyle = "#22b8cf"; x.lineWidth = 3; x.beginPath(); x.arc(px + z / 2, py + z / 2, z * .32, 0, 7); x.stroke() }
    if (S.box.has(i)) x.fillText(S.goal[i] ? "✅" : "📦", px + z / 2, py + z / 2 + 2);
    if (S.p === i) x.fillText("🤖", px + z / 2, py + z / 2 + 2);
  }
}
function view() { V ? syncBoxes(false) : draw2d() }

/* ---------- гра ---------- */
function load(m, name) {
  L = parse(m); S = clone(L); hist = []; moves = pushes = 0; done = false; face = 0; build(); hud();
  $("#lvName").textContent = name;
}
function move(d) {
  if (!S || done || running) return false;
  const before = clone(S), r = step(S, d); face = FACE[d];
  if (!r) { sfx(140, .08, "square", .05); return false }
  hist.push({ s: before, m: moves, p: pushes }); moves++; if (r === 2) { pushes++; sfx(330, .07) } else sfx(520, .03, "sine", .04);
  view(); hud();
  if (won(S)) setTimeout(win, V ? 260 : 60);
  return true;
}
function undo() { if (running || !hist.length || done) return; const h = hist.pop(); S = h.s; moves = h.m; pushes = h.p; build(); hud() }
function restart() { if (running) return; load(L === null ? LV[0].m : toRows(L), $("#lvName").textContent) }
function toRows(st) { const r = []; for (let y = 0; y < st.H; y++) { let s = ""; for (let x = 0; x < st.W; x++) { const i = y * st.W + x; s += st.wall[i] === 1 ? "#" : st.wall[i] === 2 ? " " : st.p === i ? (st.goal[i] ? "R" : "r") : st.box.has(i) ? (st.goal[i] ? "B" : "b") : st.goal[i] ? "o" : "-" } r.push(s) } return r }
function hud() {
  const on = [...S.box].filter(i => S.goal[i]).length;
  $("#hud").innerHTML = `<span>👣 ${moves}</span><span>📦 ${pushes}</span><span class="g">🗄 ${on} / ${S.box.size}</span>`;
}
function bestOf() { return mode === "lv" ? LV[cur].b : mode === "fr" ? friend.b : edBest }
function stars(b) { if (!b || b < 0) return 0; return moves <= b ? 3 : moves <= Math.ceil(b * 1.5) ? 2 : 1 }
function win() {
  done = true; sfx(660, .12); setTimeout(() => sfx(880, .18), 120);
  const b = bestOf(), st = stars(b), ov = $("#ov");
  let extra = "";
  if (mode === "lv") {
    const k = "l" + cur, was = prog[k]; if (!was || moves < was) { prog[k] = moves; ls.set("sklad-prog", prog) }
    window.XP && XP.bump("sklad:lv" + cur, 10 + st * 5, 25, "sklad"); drawLv();
    extra = cur < LV.length - 1 ? `<button class="btn go" type="button" id="nx">Наступний рівень ➡️</button>` : `<p>Усі 8 рівнів пройдено! Тепер склади свій у вкладці «Свій рівень».</p>`;
  } else if (mode === "ed") {
    edSolved = true; edCheck(); extra = `<p>Тепер рівнем можна поділитися.</p>`;
    window.XP && XP.bump("sklad:own", 20, 60, "sklad");
  } else window.XP && XP.bump("sklad:fr", 15, 45, "sklad");
  const how = running || lastRunLen ? `<p>Програма з <b>${lastRunLen}</b> команд.</p>` : "";
  ov.innerHTML = `<div><h3>🗄 Усі пакети в гніздах!</h3><div class="stars" aria-label="${st} з 3 зірок">${"⭐".repeat(st)}${"☆".repeat(3 - st)}</div>
   <p>Кроків: <b>${moves}</b>${b > 0 ? ` · найкоротше можна за <b>${b}</b>` : ""}</p>${how}${extra}
   <button class="btn" type="button" id="again">🔄 Ще раз</button></div>`;
  ov.hidden = false; $("#again").onclick = () => { ov.hidden = true; restart() };
  const nx = $("#nx"); if (nx) nx.onclick = () => { ov.hidden = true; pickLv(cur + 1) };
  lastRunLen = 0;
}

/* ---------- рівні ---------- */
function drawLv() {
  $("#lvs").innerHTML = LV.map((l, i) => { const p = prog["l" + i], st = p ? (p <= l.b ? 3 : p <= Math.ceil(l.b * 1.5) ? 2 : 1) : 0; return `<button type="button" data-i="${i}" aria-pressed="${mode === "lv" && i === cur}">${i + 1}. ${esc(l.n)}<small>${st ? "⭐".repeat(st) + " · " + p + " кр." : "ще не пройдено"}</small></button>` }).join("");
  $("#lvs").querySelectorAll("button").forEach(b => b.onclick = () => pickLv(+b.dataset.i));
}
function pickLv(i) { mode = "lv"; cur = i; $("#ov").hidden = true; load(LV[i].m, (i + 1) + ". " + LV[i].n); $("#hint").textContent = "💡 " + LV[i].h; drawLv() }

/* ---------- програма ---------- */
let P = ls.get("sklad-code", []), openRp = -1, lastRunLen = 0;
const flat = () => { const o = []; P.forEach(c => { if (c.r) { o.push(...Array(c.n).fill(0).flatMap(() => c.b)) } else o.push(c.d) }); return o };
const size = () => P.reduce((s, c) => s + (c.r ? 1 + c.b.length : 1), 0);
function drawProg() {
  const h = []; P.forEach((c, i) => {
    if (c.r) { h.push(`<button class="ch rp${openRp === i ? " open" : ""}" type="button" data-i="${i}" title="Повтор: натисни, щоб прибрати">🔁×${c.n}</button>`); c.b.forEach((d, j) => h.push(`<button class="ch" type="button" data-i="${i}" data-j="${j}">${ARW[d]}</button>`)); h.push(`<button class="ch end" type="button" data-i="${i}" data-e="1">⏹</button>`) }
    else h.push(`<button class="ch" type="button" data-i="${i}">${ARW[c.d]}</button>`);
  });
  $("#prog").innerHTML = h.join(""); $("#pN").textContent = `Команд: ${size()} · кроків робота: ${flat().length}`;
  $("#prog").querySelectorAll(".ch").forEach(b => b.onclick = () => { if (running) return; const i = +b.dataset.i; if (b.dataset.j != null) P[i].b.splice(+b.dataset.j, 1); else if (b.dataset.e) openRp = openRp === i ? -1 : i; else { P.splice(i, 1); openRp = -1 } saveP(); drawProg() });
}
function saveP() { ls.set("sklad-code", P) }
function addCmd(d) { if (running) return; if (openRp >= 0 && P[openRp]) P[openRp].b.push(d); else P.push({ d }); saveP(); drawProg() }
async function runProg() {
  if (running) return; const seq = flat(); if (!seq.length) { toast("Спершу додай команди"); return }
  restart(); running = true; $("#ov").hidden = true; lastRunLen = size(); let n = 0;
  $("#run").disabled = true;
  for (const d of seq) {
    n++; await new Promise(r => setTimeout(r, V ? 300 : 200));
    running = false; const ok = move(d); running = true;
    if (!ok) { running = false; $("#run").disabled = false; toast(`Крок ${n}: робот не може піти ${ARW[d]} — там стійка або два пакети`); lastRunLen = 0; return }
    if (done) break;
  }
  running = false; $("#run").disabled = false;
  if (!done) { toast("Програма скінчилася, а пакети ще не всі в гніздах"); lastRunLen = 0 }
}

/* ---------- свій рівень ---------- */
const TOOLS = [["#", "🗄", "Стійка"], ["-", "⬜", "Підлога"], ["o", "⭕", "Гніздо"], ["b", "📦", "Пакет"], ["r", "🤖", "Робот"]];
function drawTools() {
  $("#tools").innerHTML = TOOLS.map(([c, e, n]) => `<button class="tool" type="button" data-c="${c}" aria-pressed="${edTool === c}"><span>${e}</span>${n}</button>`).join("");
  $("#tools").querySelectorAll(".tool").forEach(b => b.onclick = () => { edTool = b.dataset.c; drawTools() });
}
const EMO = { "#": "🗄", "-": "", o: "⭕", b: "📦", B: "✅", r: "🤖", R: "🤖", " ": "" };
function drawEd() {
  const g = $("#grid"), n = ED.s; g.style.setProperty("--n", n); g.classList.toggle("big", n > 9);
  g.innerHTML = ED.m.map((r, y) => [...r].map((c, x) => `<button class="cell${c === "#" ? " s" : c === "o" || c === "B" || c === "R" ? " o" : ""}" type="button" data-x="${x}" data-y="${y}" aria-label="клітинка ${x + 1}, ${y + 1}">${EMO[c]}</button>`).join("")).join("");
}
function put(x, y) {
  const m = ED.m.map(r => [...r]), c = m[y][x], g = "oBR".includes(c);
  let v = edTool;
  if (v === "b") v = g ? "B" : "b"; else if (v === "o") v = c === "b" ? "B" : c === "r" ? "R" : "o";
  else if (v === "r") { for (const r of m) for (let i = 0; i < r.length; i++) if (r[i] === "r") r[i] = "-"; else if (r[i] === "R") r[i] = "o"; v = g ? "R" : "r" }
  if (m[y][x] === v) return; m[y][x] = v; ED.m = m.map(r => r.join("")); edSolved = false; edBest = null; ls.set("sklad-ed", ED); drawEd(); edCheck(true);
}
let paint = false;
function bindGrid() {
  const g = $("#grid");
  const hit = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.closest && t.closest(".cell") };
  g.addEventListener("pointerdown", e => { const c = hit(e); if (!c) return; paint = true; g.setPointerCapture(e.pointerId); put(+c.dataset.x, +c.dataset.y) });
  g.addEventListener("pointermove", e => { if (!paint) return; const c = hit(e); if (c) put(+c.dataset.x, +c.dataset.y) });
  ["pointerup", "pointercancel"].forEach(ev => g.addEventListener(ev, () => paint = false));
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { const c = e.target.closest(".cell"); if (c) { e.preventDefault(); put(+c.dataset.x, +c.dataset.y) } } });
}
let chkT = 0;
function edCheck(later) {
  const s = parse(ED.m), nb = s.box.size, ng = s.goal.filter(Boolean).length, hasR = ED.m.some(r => /[rR]/.test(r));
  const rows = [[hasR, "Є робот 🤖"], [nb > 0 && nb === ng, `Пакетів стільки ж, скільки гнізд (зараз 📦 ${nb} і ⭕ ${ng})`]];
  const base = rows.every(r => r[0]);
  let sv = "…";
  if (base) {
    if (edBest == null && later) { clearTimeout(chkT); chkT = setTimeout(() => { edBest = solve(s); edCheck() }, 250) }
    sv = edBest == null ? "перевіряю…" : edBest === -1 ? "рівень великий, комп'ютер не встиг перевірити: пройди сам" : edBest === null ? "розв'язку немає: якийсь пакет не дійде до гнізда" : `розв'язується, найкоротше за ${edBest} кроків`;
  }
  rows.push([base && edBest > 0, "Рівень можна пройти: " + (base ? sv : "спершу два пункти вище")]);
  rows.push([edSolved, "Ти сам(-а) пройшов(-ла) рівень до кінця"]);
  $("#chk").innerHTML = rows.map(([ok, t]) => `<li class="${ok ? "ok" : ""}"><i>${ok ? "✅" : "⬜"}</i><span>${esc(t)}</span></li>`).join("");
  const can = edSolved && (edBest > 0 || edBest === -1);
  $("#bLink").disabled = !can; $("#shNote").textContent = can ? "Готово! Дай посилання другові: хай спробує пройти за менше кроків." : "Спершу пройди свій рівень до кінця: так кожен рівень на сайті точно проходиться.";
  return base;
}
function testEd() {
  if (!edCheck()) { toast("Додай робота й однакову кількість пакетів і гнізд"); return }
  if (edBest === null) { toast("У цього рівня немає розв'язку. Перестав пакети або гнізда"); return }
  mode = "ed"; $("#ov").hidden = true; load(ED.m, "🛠 " + (ED.n || "Мій склад")); $("#hint").textContent = "💡 Пройди свій рівень, щоб ним поділитися."; drawLv();
}

/* ---------- вкладки й кнопки ---------- */
function tab(t) {
  document.querySelectorAll(".tabs [role=tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.t === t));
  $("#tLv").hidden = t !== "lv"; $("#tEd").hidden = t !== "ed"; $("#tPr").hidden = t !== "pr";
  if (t === "ed") { drawEd(); edCheck(true) }
}
function init() {
  document.querySelectorAll(".tabs [role=tab]").forEach(b => b.onclick = () => tab(b.dataset.t));
  drawLv(); drawTools(); drawProg(); bindGrid();
  $("#gName").value = ED.n; $("#gName").oninput = e => { ED.n = e.target.value.slice(0, 30); ls.set("sklad-ed", ED) };
  $("#sz").value = ED.s; $("#sz").onchange = e => { const n = +e.target.value; if (!confirm("Почати нове поле " + n + "×" + n + "? Поточне зникне.")) { e.target.value = ED.s; return } ED = { n: ED.n, s: n, m: blank(n) }; edSolved = false; edBest = null; ls.set("sklad-ed", ED); drawEd(); edCheck(true) };
  $("#bTest").onclick = testEd;
  $("#bLink").onclick = async () => { const u = location.origin + location.pathname + "#s=" + enc({ n: ED.n, m: ED.m, b: edBest }); const i = $("#link"); i.hidden = false; i.value = u; i.select(); toast(await copy(u) ? "🔗 Посилання скопійовано" : "Скопіюй посилання з поля") };
  document.querySelectorAll("#cmds [data-c]").forEach(b => b.onclick = () => addCmd(b.dataset.c));
  $("#rpt").onclick = () => { if (running) return; P.push({ r: 1, n: +$("#rpN").value, b: [] }); openRp = P.length - 1; saveP(); drawProg() };
  $("#rpEnd").onclick = () => { openRp = -1; drawProg() };
  $("#pDel").onclick = () => { if (running) return; if (openRp >= 0 && P[openRp] && P[openRp].b.length) P[openRp].b.pop(); else { P.pop(); openRp = -1 } saveP(); drawProg() };
  $("#pClr").onclick = () => { if (running || !P.length) return; if (confirm("Стерти всю програму?")) { P = []; openRp = -1; saveP(); drawProg() } };
  $("#run").onclick = runProg;
  $("#bUndo").onclick = undo; $("#bRe").onclick = () => { $("#ov").hidden = true; restart() };
  $("#bHero").onclick = async () => { const r = await heroPick("sklad-hero", "🎒 Мій робот для складу"); if (r !== undefined) build() };
  $("#bSnd").onclick = () => { setMute(!isMute()); $("#bSnd").textContent = isMute() ? "🔇" : "🔊" }; $("#bSnd").textContent = isMute() ? "🔇" : "🔊";
  document.querySelectorAll("#camB [data-r]").forEach(b => b.onclick = () => { if (V) V.ang += +b.dataset.r * Math.PI / 2 });
  addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input,select,textarea")) return;
    const d = KEYS[e.code]; if (d) { e.preventDefault(); move(d); return }
    if (e.code === "KeyZ" || e.code === "Backspace") { e.preventDefault(); undo() }
    if (e.code === "KeyR") restart();
  });
  bindPad($("#pad"), (d, on) => { if (on) move(d) });
  if (matchMedia("(pointer:coarse)").matches) $("#pad").hidden = false;
  if (!V) { $("#vw").classList.add("no3d"); $("#camB").hidden = true; addEventListener("resize", draw2d) }
  /* посилання від друга */
  const h = location.hash.match(/[#&]s=([^&]+)/);
  if (h) {
    try {
      const o = dec(h[1]); if (!Array.isArray(o.m) || o.m.length > 12 || o.m.some(r => typeof r !== "string" || r.length > 12 || /[^#\-obBrR ]/.test(r))) throw 0;
      friend = { n: String(o.n || "Рівень друга").slice(0, 30), m: o.m, b: Number.isFinite(o.b) ? o.b : null };
      if (friend.b == null) friend.b = solve(parse(friend.m));
      mode = "fr"; load(friend.m, "🎁 " + friend.n); $("#hint").textContent = "💡 Цей рівень склав твій друг. Пройди його за найменше кроків!";
      drawLv(); requestAnimationFrame(loop); return;
    } catch (e) { toast("Посилання на рівень пошкоджене, відкрили перший рівень") }
  }
  const q = new URLSearchParams(location.search).get("lv");
  pickLv(q && LV[+q - 1] ? +q - 1 : Math.min(LV.length - 1, Object.keys(prog).length));
  requestAnimationFrame(loop);
}
init();
