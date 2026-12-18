/* Танкодром «Біт» — зал ГраМайстерні. Танк захищає базу-сервер від хвилі ворожих танків.
   Учень будує свій рівень (цегла, броня, вода, кущі), налаштовує правила «КОЛИ — ТО» і бонуси-покращення, грає сам або удвох.
   Поле — рядки символів: . порожньо, w цегла, s броня, v вода, k кущ, H база, 1 і 2 старт гравців, E поява ворогів. */
import { THREE, $, esc, enc, dec, ls, toast, sfx, boom, scene3d, labelTex, heroGet, heroPick, heroSprite, bindPad, copy, isMute, setMute } from "../zal.js";

const TPL = {
  boi: { n: "Перший бій", m: ["E......E......E", ".w.w.w...w.w.w.", ".w.w.w...w.w.w.", ".w.w.w.s.w.w.w.", ".w.w.......w.w.", ".......w.......", "s.ww..kkk..ww.s", ".......w.......", ".w.w.wwwww.w.w.", ".w.w.w...w.w.w.", ".w.w.......w.w.", ".w.w..www..w.w.", "...............", "......www......", "....1.wHw.2...."] },
  richka: { n: "Річка", m: ["E......E......E", "..kk.......kk..", ".wwww.s.s.wwww.", "...............", "vvv.vvvvvvv.vvv", "...k.......k...", ".w.w.w.w.w.w.w.", ".w.w.w.w.w.w.w.", "...k.......k...", "vvv.vvvvvvv.vvv", "...............", ".ss.ww...ww.ss.", "...........k...", "......www......", "...1..wHw..2..."] },
  fortetsia: { n: "Фортеця", m: ["E.....kEk.....E", ".sss.......sss.", "...s.wwwww.s...", ".w...w...w...w.", ".w.s.w.s.w.s.w.", ".w...........w.", "kkk.ssw.wss.kkk", "...............", ".www.w.w.w.www.", ".w...w...w...w.", ".w.s.......s.w.", "...s.wwwww.s...", ".....w...w.....", "......www......", "..1...wHw...2.."] },
  labirynt: { n: "Лабіринт броні", m: ["E......E......E", ".s.s.s.s.s.s.s.", ".w.w.w.w.w.w.w.", "...k.......k...", "ss.sss.w.sss.ss", "...w...w...w...", ".w.w.s.s.s.w.w.", ".w.....k.....w.", ".w.sss.w.sss.w.", "...w.......w...", "ss.w.ss.ss.w.ss", "...............", ".kk..s...s..kk.", "......www......", "..1...wHw...2.."] }
};
const RULES = [
  ["cnt", "👾", "КОЛИ починається бій → ТО ворогів у хвилі", [[8, "8"], [12, "12"], [16, "16"], [20, "20"]], 12],
  ["max", "🎯", "КОЛИ на полі вже стільки ворогів → ТО нові чекають", [[2, "2"], [3, "3"], [4, "4"]], 3],
  ["sp", "💨", "КОЛИ ворог їде → ТО швидкість", [[.75, "повільно"], [1, "звичайно"], [1.3, "швидко"]], 1],
  ["wave", "🛡", "КОЛИ з'являється ворог → ТО його вид", [[0, "лише звичайні"], [1, "мішанка: швидкі й броньовані"], [2, "важка: більше броньованих"]], 1],
  ["bon", "🎁", "КОЛИ вибуває кожен N-й ворог → ТО випадає бонус", [[3, "кожен 3-й"], [4, "кожен 4-й"], [5, "кожен 5-й"], [0, "без бонусів"]], 4],
  ["lives", "❤️", "КОЛИ танк гравця підбито → ТО мінус життя. Життів на старті", [[1, "1"], [3, "3"], [5, "5"]], 3],
  ["pl", "🎮", "КОЛИ грають → ТО гравців", [[1, "1 гравець"], [2, "удвох на одному комп'ютері"]], 1]
];
const DEFR = Object.fromEntries(RULES.map(r => [r[0], r[4]]));
const TOOLS = [["w", "🧱", "Цегла"], ["s", "⬛", "Броня"], ["v", "🌊", "Вода"], ["k", "🌳", "Кущ"], ["H", "💾", "База"], ["1", "🟡", "Гравець 1"], ["2", "🔵", "Гравець 2"], ["E", "🔴", "Вороги"], [".", "🧽", "Гумка"]];
const EMO = { w: "🧱", s: "⬛", v: "🌊", k: "🌳", H: "💾", 1: "🟡", 2: "🔵", E: "🔴", ".": "" };
const BONUS = { st: ["⭐", "Гармата сильніша"], sh: ["🛡", "Щит на 10 с"], fr: ["⏸", "Вороги завмерли на 8 с"], fo: ["🏰", "База в броні на 15 с"], hp: ["❤️", "+1 життя"], bm: ["💥", "Усі вороги на полі вибули"] };
const SOLID = new Set(["w", "s", "v", "H"]);
const DV = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] };
const ROT = { u: Math.PI, d: 0, l: -Math.PI / 2, r: Math.PI / 2 };
const HS = .42; // половина розміру танка

const blankMap = n => Array.from({ length: n }, (_, y) => ".".repeat(n).split("").map((c, x) => y === 0 && (x === 0 || x === n - 1 || x === (n >> 1)) ? "E" : y === n - 1 && x === (n >> 1) ? "H" : y === n - 1 && x === (n >> 1) - 3 ? "1" : (y === n - 2 && Math.abs(x - (n >> 1)) <= 1) || (y === n - 1 && Math.abs(x - (n >> 1)) === 1) ? "w" : c).join(""));
let G = ls.get("tank-ed", null) || { n: TPL.boi.n, s: 15, m: TPL.boi.m.slice(), r: { ...DEFR } };
G.r = { ...DEFR, ...(G.r || {}) };
let tool = "w", authored = ls.get("tank-won", ""), friend = false;
const sig = () => JSON.stringify([G.m, G.r]);

/* ---------- редактор ---------- */
function drawTools() {
  $("#tools").innerHTML = TOOLS.map(([c, e, n]) => `<button class="tool" type="button" data-c="${c}" aria-pressed="${tool === c}"><span>${e}</span>${n}</button>`).join("");
  $("#tools").querySelectorAll(".tool").forEach(b => b.onclick = () => { tool = b.dataset.c; drawTools() });
}
function drawGrid() {
  const g = $("#grid"), n = G.s; g.style.setProperty("--n", n); g.classList.add("big");
  g.innerHTML = G.m.map((r, y) => [...r].map((c, x) => `<button class="cell${c === "s" ? " s" : c === "v" ? " v" : c === "k" ? " k" : c === "w" ? " w" : ""}" type="button" data-x="${x}" data-y="${y}" aria-label="клітинка ${x + 1}, ${y + 1}">${EMO[c] || ""}</button>`).join("")).join("");
}
function put(x, y) {
  const m = G.m.map(r => [...r]);
  if (m[y][x] === tool) return;
  if ("H12".includes(tool)) for (const r of m) for (let i = 0; i < r.length; i++) if (r[i] === tool) r[i] = ".";
  if ("H12".includes(m[y][x]) && tool !== m[y][x] && tool !== ".") { toast("Тут уже стоїть " + EMO[m[y][x]] + ". Спершу перенеси його"); return }
  m[y][x] = tool; G.m = m.map(r => r.join("")); save(); drawGrid(); check();
}
function save() { ls.set("tank-ed", G) }
let paint = false;
function bindGrid() {
  const g = $("#grid");
  const hit = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.closest && t.closest("#grid .cell") };
  g.addEventListener("pointerdown", e => { if (P) return; const c = hit(e); if (!c) return; paint = true; g.setPointerCapture(e.pointerId); put(+c.dataset.x, +c.dataset.y) });
  g.addEventListener("pointermove", e => { if (!paint) return; const c = hit(e); if (c && !"H12".includes(tool)) put(+c.dataset.x, +c.dataset.y) });
  ["pointerup", "pointercancel"].forEach(ev => g.addEventListener(ev, () => paint = false));
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { const c = e.target.closest(".cell"); if (c) { e.preventDefault(); put(+c.dataset.x, +c.dataset.y) } } });
}
function drawRules() {
  $("#rules").innerHTML = RULES.map(([k, ic, t, opts]) => `<div class="rule"><span class="ic">${ic}</span><span class="w">${t.replace("КОЛИ", "<b>КОЛИ</b>").replace("ТО", "<b>ТО</b>")}</span><select data-k="${k}" aria-label="${esc(t)}">${opts.map(([v, l]) => `<option value="${v}"${+G.r[k] === v ? " selected" : ""}>${l}</option>`).join("")}</select></div>`).join("");
  $("#rules").querySelectorAll("select").forEach(s => s.onchange = () => { G.r[s.dataset.k] = +s.value; save(); check() });
}
function find(m, ch) { const o = []; m.forEach((r, y) => [...r].forEach((c, x) => { if (c === ch) o.push([x, y]) })); return o }
function pathOk(m) {
  const n = m.length, H = find(m, "H")[0]; if (!H) return false;
  return find(m, "E").every(([sx, sy]) => {
    const seen = new Set([sx + "," + sy]), q = [[sx, sy]];
    while (q.length) { const [x, y] = q.shift(); if (x === H[0] && y === H[1]) return true; for (const [dx, dy] of Object.values(DV)) { const a = x + dx, b = y + dy, k = a + "," + b; if (a < 0 || b < 0 || a >= n || b >= n || seen.has(k) || "sv".includes(m[b][a])) continue; seen.add(k); q.push([a, b]) } }
    return false;
  });
}
function check() {
  const m = G.m, H = find(m, "H")[0], E = find(m, "E"), p1 = find(m, "1").length, p2 = find(m, "2").length;
  const guard = H ? [[-1, 0], [1, 0], [0, -1], [-1, -1], [1, -1]].filter(([dx, dy]) => "ws".includes((m[H[1] + dy] || "")[H[0] + dx])).length : 0;
  const rows = [
    [!!H && p1, "Є база 💾 і гравець 🟡"],
    [E.length > 0, `Є місця появи ворогів 🔴 (зараз ${E.length})`],
    [H && E.length && pathOk(m), "Вороги можуть доїхати до бази (через цеглу й кущі, але не через броню й воду)"],
    [guard >= 2, "Базу прикриває цегла або броня з кількох боків"],
    [G.r.pl === 1 || p2, "Для гри удвох є старт 🔵"],
    [authored === sig(), "Ти сам(-а) виграв(-ла) бій на цьому полі"]
  ];
  $("#chk").innerHTML = rows.map(([ok, t]) => `<li class="${ok ? "ok" : ""}"><i>${ok ? "✅" : "⬜"}</i><span>${esc(t)}</span></li>`).join("");
  const ready = rows.slice(0, 3).every(r => r[0]) && (G.r.pl === 1 || p2);
  const can = ready && authored === sig();
  $("#bLink").disabled = !can; $("#shNote").textContent = can ? "Готово! Дай посилання другові: хай захистить твою базу." : "Спершу виграй бій на своєму полі: так кожен рівень на сайті точно проходиться.";
  $("#steps").querySelectorAll("li").forEach((li, i) => li.classList.toggle("ok", [!!H && p1 && E.length, rows[2][0], true, authored === sig()][i]));
  return ready;
}

/* ---------- 3D ---------- */
const cv = $("#cv"), V = scene3d(cv, 0x1c2433);
let W3 = null, tileM = new Map(), bushM = [], baseM = null, fxs = [];
function brickTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  x.fillStyle = "#b5532c"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#e8c9a8";
  for (let r = 0; r < 4; r++) { x.fillRect(0, r * 16 + 14, 64, 2); for (let k = 0; k < 3; k++) x.fillRect(((k * 32) + (r % 2 ? 16 : 0)) % 64, r * 16, 2, 14) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function steelTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 64, 64); g.addColorStop(0, "#ced4da"); g.addColorStop(1, "#868e96"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = "#495057"; x.lineWidth = 3; x.strokeRect(4, 4, 56, 56); x.fillStyle = "#495057";[[10, 10], [54, 10], [10, 54], [54, 54]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 3, 0, 7); x.fill() });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function groundTex(n) {
  const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d");
  x.fillStyle = "#56624a"; x.fillRect(0, 0, 512, 512); x.strokeStyle = "rgba(255,255,255,.07)"; x.lineWidth = 2;
  for (let i = 0; i <= n; i++) { const p = i * 512 / n; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 512); x.moveTo(0, p); x.lineTo(512, p); x.stroke() }
  for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? "40,50,30" : "120,130,90"},.25)`; x.fillRect(Math.random() * 512, Math.random() * 512, 3, 3) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const GEO = V && { brick: new THREE.BoxGeometry(1, .62, 1), steel: new THREE.BoxGeometry(1, .7, 1), water: new THREE.PlaneGeometry(1, 1), bush: new THREE.IcosahedronGeometry(.32, 0), bul: new THREE.SphereGeometry(.09, 10, 8), bon: new THREE.BoxGeometry(.5, .5, .5) };
const MAT = V && {
  brick: new THREE.MeshStandardMaterial({ map: brickTex(), roughness: .9 }), steel: new THREE.MeshStandardMaterial({ map: steelTex(), roughness: .35, metalness: .6 }),
  water: new THREE.MeshStandardMaterial({ color: 0x1c7ed6, emissive: 0x0b4f8a, emissiveIntensity: .4, roughness: .15, metalness: .2, transparent: true, opacity: .9 }),
  bush: new THREE.MeshStandardMaterial({ color: 0x2f9e44, roughness: .8, flatShading: true }), bush2: new THREE.MeshStandardMaterial({ color: 0x40c057, roughness: .8, flatShading: true }),
  bul: new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffd43b, emissiveIntensity: 1.2 }), bulE: new THREE.MeshStandardMaterial({ color: 0xff8787, emissive: 0xfa5252, emissiveIntensity: 1.2 }),
  track: new THREE.MeshStandardMaterial({ color: 0x212529, roughness: .9 }), metal: new THREE.MeshStandardMaterial({ color: 0x343a40, roughness: .4, metalness: .6 }),
  shield: new THREE.MeshStandardMaterial({ color: 0x74c0fc, emissive: 0x339af0, emissiveIntensity: .6, transparent: true, opacity: .28, depthWrite: false })
};
const TCOL = { p1: 0xf2c94c, p2: 0x4dabf7, n: 0xe03131, f: 0xf76707, a: 0x7048e8 };
const tp = (x, y) => new THREE.Vector3(x - P.n / 2, 0, y - P.n / 2);
function mkTank(col) {
  const g = new THREE.Group(), body = new THREE.MeshStandardMaterial({ color: col, roughness: .5, metalness: .25 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(.64, .24, .72), body); hull.position.y = .22; hull.castShadow = true; g.add(hull);
  [-.36, .36].forEach(x => { const t = new THREE.Mesh(new THREE.BoxGeometry(.16, .22, .82), MAT.track); t.position.set(x, .13, 0); t.castShadow = true; g.add(t) });
  const tur = new THREE.Mesh(new THREE.CylinderGeometry(.19, .22, .17, 16), body); tur.position.y = .42; tur.castShadow = true; g.add(tur);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .44, 10), MAT.metal); bar.rotation.x = Math.PI / 2; bar.position.set(0, .43, .3); g.add(bar);
  const hatch = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .04, 12), MAT.metal); hatch.position.set(.05, .52, -.05); g.add(hatch);
  g.userData.body = body; return g;
}
function mkBase() {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(new THREE.BoxGeometry(.86, .3, .86), new THREE.MeshStandardMaterial({ color: 0x495057, metalness: .4, roughness: .5 })); ped.position.y = .15; ped.castShadow = true; g.add(ped);
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(.26), new THREE.MeshStandardMaterial({ color: 0x63e6be, emissive: 0x20c997, emissiveIntensity: .9 })); core.position.y = .62; g.add(core);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(.6, .3), new THREE.MeshBasicMaterial({ map: labelTex("💾 база", "#1d1b2e", "#ffffff", 160, 80) })); sign.position.set(0, .16, .44); g.add(sign);
  g.userData.core = core; return g;
}
function bonusMesh(k) {
  const m = new THREE.Mesh(GEO.bon, new THREE.MeshStandardMaterial({ map: labelTex(BONUS[k][0], "#fff3bf", "#1d1b2e", 96, 96), emissive: 0xffd43b, emissiveIntensity: .25 }));
  m.castShadow = true; return m;
}
function build3d() {
  if (!V) return;
  if (W3) { V.sc.remove(W3) }
  W3 = new THREE.Group(); V.sc.add(W3); tileM.clear(); bushM = []; fxs = [];
  const n = P.n; V.fit(n, n);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(n, n), new THREE.MeshStandardMaterial({ map: groundTex(n), roughness: 1 }));
  gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; W3.add(gr);
  const rim = new THREE.Mesh(new THREE.BoxGeometry(n + .6, .3, n + .6), MAT.metal); rim.position.y = -.16; W3.add(rim);
  for (let y = 0; y < n; y++)for (let x = 0; x < n; x++) setTile(x, y);
  baseM = mkBase(); const H = P.base; baseM.position.copy(tp(H[0] + .5, H[1] + .5)); W3.add(baseM);
  for (const t of P.tanks) addTankMesh(t);
}
function setTile(x, y) {
  if (!V) return;
  const k = y * P.n + x, old = tileM.get(k); if (old) { W3.remove(old); tileM.delete(k) }
  const c = P.t[y][x], p = tp(x + .5, y + .5); let m = null;
  if (c === "w") { m = new THREE.Mesh(GEO.brick, MAT.brick); m.position.set(p.x, .31, p.z) }
  else if (c === "s") { m = new THREE.Mesh(GEO.steel, MAT.steel); m.position.set(p.x, .35, p.z) }
  else if (c === "v") { m = new THREE.Mesh(GEO.water, MAT.water); m.rotation.x = -Math.PI / 2; m.position.set(p.x, .02, p.z) }
  else if (c === "k") {
    m = new THREE.Group();[[-.2, -.18, .34], [.2, -.15, .3], [0, .2, .36], [-.18, .22, .28], [.22, .2, .3]].forEach(([a, b, s], i) => { const s1 = new THREE.Mesh(GEO.bush, i % 2 ? MAT.bush : MAT.bush2); s1.scale.setScalar(s / .32); s1.position.set(a, .46 + (i % 3) * .06, b); s1.castShadow = true; m.add(s1) });
    m.position.set(p.x, 0, p.z); bushM.push(m);
  }
  if (m) { if (m.isMesh) { m.castShadow = c !== "v"; m.receiveShadow = true } W3.add(m); tileM.set(k, m) }
}
function addTankMesh(t) {
  if (!V) return;
  t.m = mkTank(TCOL[t.pid || t.type]); W3.add(t.m);
  if (t.pid === "p1") { const h = heroGet("tank-hero"); if (h) { const s = heroSprite(h, .8); s.position.y = 1.15; t.m.add(s) } }
  if (t.pid) { const sh = new THREE.Mesh(new THREE.SphereGeometry(.62, 18, 12), MAT.shield); sh.position.y = .3; sh.visible = false; t.m.add(sh); t.sh = sh }
}
function fx(x, y, col = 0xff922b, s = 1) {
  if (!V) { P.fx2.push({ x, y, t: 0, s }); return }
  const m = new THREE.Mesh(new THREE.SphereGeometry(.3 * s, 12, 10), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1, transparent: true, opacity: .9, depthWrite: false }));
  m.position.copy(tp(x, y)).setY(.4); W3.add(m); fxs.push({ m, t: 0, s });
}

/* ---------- бій ---------- */
let P = null, keys = new Set(), padDir = null, padFire = false, last = 0;
const HOLD = { p1: [], p2: [] };
function startGame() {
  if (!check()) { toast("Додай базу, гравця, місця появи ворогів і шлях від них до бази"); return }
  const n = G.s, r = G.r, t = G.m.map(r => [...r]);
  const H = find(G.m, "H")[0], S1 = find(G.m, "1")[0], S2 = find(G.m, "2")[0], E = find(G.m, "E");
  for (const row of t) for (let i = 0; i < row.length; i++) if ("12E".includes(row[i])) row[i] = ".";
  const kinds = []; for (let i = 0; i < r.cnt; i++) kinds.push(r.wave === 0 ? "n" : r.wave === 1 ? ["n", "n", "f", "n", "a"][i % 5] : ["n", "f", "a"][i % 3]);
  P = { n, t, base: H, E, kinds, next: 0, left: r.cnt, spawnT: 1, spawns: [], tanks: [], bullets: [], bonus: null, freeze: 0, fort: 0, time: 0, over: false, score: 0, fx2: [], ei: 0 };
  const mkP = (pid, s) => ({ pid, x: s[0] + .5, y: s[1] + .5, dir: "u", lives: r.lives, lvl: 1, shield: 3, cool: 0, start: s, alive: true, wait: 0 });
  P.tanks.push(mkP("p1", S1)); if (r.pl === 2 && S2) P.tanks.push(mkP("p2", S2));
  build3d(); $("#ov").hidden = true; document.body.classList.add("playing"); $("#bPlay").hidden = true; $("#bStop").hidden = false;
  $("#grid").classList.add("play"); hud(); if (matchMedia("(max-width:900px)").matches) $("#vw").scrollIntoView({ block: "start", behavior: "smooth" }); sfx(392, .1); setTimeout(() => sfx(523, .14), 110);
  if (!V) draw2d();
}
function stopGame() { P = null; document.body.classList.remove("playing"); $("#bPlay").hidden = false; $("#bStop").hidden = true; $("#ov").hidden = true; $("#grid").classList.remove("play"); preview() }
const players = () => P.tanks.filter(t => t.pid);
const tileAt = (x, y) => (x < 0 || y < 0 || x >= P.n || y >= P.n) ? "#" : P.t[y][x];
function blocked(t, x, y) {
  if (x - HS < 0 || y - HS < 0 || x + HS > P.n || y + HS > P.n) return true;
  for (let a = Math.floor(x - HS); a <= Math.floor(x + HS - 1e-6); a++)for (let b = Math.floor(y - HS); b <= Math.floor(y + HS - 1e-6); b++)if (SOLID.has(tileAt(a, b))) return true;
  for (const o of P.tanks) if (o !== t && o.alive && Math.abs(o.x - x) < HS * 2 && Math.abs(o.y - y) < HS * 2 && !(Math.abs(o.x - t.x) < HS * 2 && Math.abs(o.y - t.y) < HS * 2)) return true;
  return false;
}
function drive(t, d, spd, dt) {
  if (d !== t.dir) {
    const [dx] = DV[d];
    if (dx) { const c = Math.floor(t.y) + .5; if (!blocked(t, t.x, c)) t.y = c } else { const c = Math.floor(t.x) + .5; if (!blocked(t, c, t.y)) t.x = c }
    t.dir = d;
  }
  const [dx, dy] = DV[d], nx = t.x + dx * spd * dt, ny = t.y + dy * spd * dt;
  if (blocked(t, nx, ny)) return false;
  t.x = nx; t.y = ny; return true;
}
function fire(t) {
  const mine = P.bullets.filter(b => b.o === t).length, maxB = t.pid && t.lvl >= 2 ? 2 : 1;
  if (t.cool > 0 || mine >= maxB) return;
  const [dx, dy] = DV[t.dir];
  const b = { x: t.x + dx * .5, y: t.y + dy * .5, dx, dy, o: t, team: t.pid ? 0 : 1, sp: t.pid ? (t.lvl >= 2 ? 11 : 8) : (t.type === "f" ? 7.5 : 6), pow: t.pid ? t.lvl : 1 };
  P.bullets.push(b); t.cool = t.pid ? .22 : .5;
  if (V) { b.m = new THREE.Mesh(GEO.bul, b.team ? MAT.bulE : MAT.bul); b.m.position.copy(tp(b.x, b.y)).setY(.43); W3.add(b.m) }
  if (t.pid) sfx(620, .05, "square", .05);
}
function killBullet(b) { b.dead = true; if (b.m) W3.remove(b.m) }
function hitTile(b, x, y) {
  const c = tileAt(x, y);
  if (c === "#") { killBullet(b); return true }
  if (c === "w" || (c === "s" && b.pow >= 3)) {
    P.t[y][x] = "."; setTile(x, y);
    /* сусідня цеглина поперек польоту теж руйнується, якщо куля летить між ними */
    const fx2 = b.dx ? 0 : (b.x % 1 < .5 ? -1 : 1), fy2 = b.dy ? 0 : (b.y % 1 < .5 ? -1 : 1);
    const ax = x + fx2, ay = y + fy2; if ((fx2 || fy2) && Math.abs((b.dx ? b.y : b.x) % 1 - .5) > .32 && tileAt(ax, ay) === "w") { P.t[ay][ax] = "."; setTile(ax, ay) }
    fx(x + .5, y + .5, 0xe8590c, .6); sfx(180, .08, "square", .06); killBullet(b); return true;
  }
  if (c === "s") { sfx(900, .04, "square", .04); killBullet(b); return true }
  if (c === "H") { killBullet(b); baseDown(); return true }
  return false;
}
function baseDown() {
  if (P.over) return; const H = P.base; fx(H[0] + .5, H[1] + .5, 0xfa5252, 2.2); boom();
  if (baseM) { baseM.userData.core.material.emissiveIntensity = 0; baseM.userData.core.material.color.set(0x495057) }
  end(false, "Базу-сервер підбито");
}
function hurt(t) {
  if (t.pid) {
    if (t.shield > 0) return;
    fx(t.x, t.y, 0xffd43b, 1.4); boom(); t.alive = false; t.lives--; t.lvl = 1; if (t.m) t.m.visible = false;
    if (t.lives > 0) t.wait = 1.2; else if (players().every(p => p.lives <= 0)) end(false, "Танки гравців вибули");
  } else {
    t.hp--; sfx(300, .06, "square", .05);
    if (t.hp > 0) { t.flash = .15; return }
    t.alive = false; if (t.m) W3.remove(t.m); fx(t.x, t.y, 0xff922b, 1.4); boom(); P.score += { n: 100, f: 200, a: 300 }[t.type]; P.left--;
    if (t.carrier) dropBonus();
    if (P.left <= 0) end(true);
  }
  hud();
}
function dropBonus() {
  const free = []; for (let y = 0; y < P.n; y++)for (let x = 0; x < P.n; x++)if (P.t[y][x] === "." || P.t[y][x] === "k") free.push([x, y]);
  const ks = Object.keys(BONUS), k = ks[Math.random() * ks.length | 0], [x, y] = free[Math.random() * free.length | 0];
  if (P.bonus && P.bonus.m) W3.remove(P.bonus.m);
  P.bonus = { k, x: x + .5, y: y + .5, t: 15 }; if (V) { P.bonus.m = bonusMesh(k); P.bonus.m.position.copy(tp(x + .5, y + .5)).setY(.6); W3.add(P.bonus.m) }
  sfx(880, .08); toast("🎁 З'явився бонус " + BONUS[k][0] + ". Підбери його танком!");
}
function take(p) {
  const b = P.bonus; if (b.m) W3.remove(b.m); P.bonus = null; sfx(988, .1); setTimeout(() => sfx(1318, .12), 90);
  if (b.k === "st") p.lvl = Math.min(3, p.lvl + 1);
  if (b.k === "sh") p.shield = 10;
  if (b.k === "fr") P.freeze = 8;
  if (b.k === "hp") p.lives++;
  if (b.k === "bm") P.tanks.filter(t => !t.pid && t.alive).forEach(t => { t.hp = 1; hurt(t) });
  if (b.k === "fo") { P.fort = 15; ring(c => c === "w" || c === "." ? "s" : c) }
  toast(BONUS[b.k][0] + " " + BONUS[b.k][1] + (b.k === "st" ? ` (рівень ${p.lvl}${p.lvl === 3 ? ": пробиває броню" : p.lvl === 2 ? ": швидше і 2 снаряди" : ""})` : "")); hud();
}
function ring(f) { const [hx, hy] = P.base; for (let dy = -1; dy <= 1; dy++)for (let dx = -1; dx <= 1; dx++) { const x = hx + dx, y = hy + dy; if ((dx || dy) && x >= 0 && y >= 0 && x < P.n && y < P.n && !P.tanks.some(t => t.alive && Math.abs(t.x - x - .5) < .9 && Math.abs(t.y - y - .5) < .9)) { const c = P.t[y][x], v = f(c); if (v !== c) { P.t[y][x] = v; setTile(x, y) } } } }
function spawnEnemy() {
  if (P.next >= P.kinds.length || P.tanks.filter(t => !t.pid && t.alive).length + P.spawns.length >= G.r.max) return;
  for (let k = 0; k < P.E.length; k++) {
    const e = P.E[(P.ei + k) % P.E.length], x = e[0] + .5, y = e[1] + .5;
    if (P.tanks.some(t => t.alive && Math.abs(t.x - x) < .9 && Math.abs(t.y - y) < .9) || P.spawns.some(s => s.x === x && s.y === y)) continue;
    P.ei = (P.ei + k + 1) % P.E.length; const i = P.next++;
    const s = { x, y, t: .8, type: P.kinds[i], carrier: G.r.bon > 0 && (i + 1) % G.r.bon === 0 };
    if (V) { s.m = new THREE.Mesh(new THREE.OctahedronGeometry(.3), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfcc419, emissiveIntensity: 1 })); s.m.position.copy(tp(x, y)).setY(.4); W3.add(s.m) }
    P.spawns.push(s); return;
  }
}
function upd(dt) {
  if (!P || P.over) return;
  P.time += dt;
  /* поява ворогів */
  P.spawnT -= dt; if (P.spawnT <= 0) { P.spawnT = 1.6; spawnEnemy() }
  for (const s of P.spawns) { s.t -= dt; if (s.m) { s.m.rotation.y += dt * 8; s.m.scale.setScalar(.6 + .5 * Math.abs(Math.sin(s.t * 9))) } }
  P.spawns = P.spawns.filter(s => {
    if (s.t > 0) return true; if (s.m) W3.remove(s.m);
    const sp = { n: 2.2, f: 3.3, a: 1.8 }[s.type] * G.r.sp;
    const t = { type: s.type, x: s.x, y: s.y, dir: "d", hp: s.type === "a" ? 3 : 1, sp, carrier: s.carrier, alive: true, cool: 0, fireT: 1 + Math.random(), thinkT: .5 };
    P.tanks.push(t); addTankMesh(t); return false;
  });
  if (P.freeze > 0) P.freeze -= dt;
  if (P.fort > 0) { P.fort -= dt; if (P.fort <= 0) ring(c => c === "s" ? "w" : c) }
  /* гравці */
  for (const p of players()) {
    p.cool -= dt; if (p.shield > 0) p.shield -= dt;
    if (!p.alive) { if (p.lives > 0 && (p.wait -= dt) <= 0) { p.x = p.start[0] + .5; p.y = p.start[1] + .5; if (!blocked(p, p.x, p.y)) { p.alive = true; p.dir = "u"; p.shield = 3; if (p.m) p.m.visible = true } } continue }
    const d = wantDir(p.pid); if (d) drive(p, d, 3.4, dt);
    if (wantFire(p.pid)) fire(p);
    if (P.bonus && Math.abs(P.bonus.x - p.x) < .7 && Math.abs(P.bonus.y - p.y) < .7) take(p);
  }
  /* вороги */
  const H = P.base;
  for (const t of P.tanks) {
    if (t.pid || !t.alive) continue; t.cool -= dt; if (t.flash > 0) t.flash -= dt;
    if (P.freeze > 0) continue;
    t.thinkT -= dt;
    const moved = drive(t, t.dir, t.sp, dt);
    const atC = Math.abs(t.x % 1 - .5) < .08 && Math.abs(t.y % 1 - .5) < .08;
    if (!moved || (atC && t.thinkT <= 0)) {
      t.thinkT = .7 + Math.random() * 1.6;
      const toBase = Math.random() < .45, dx = H[0] + .5 - t.x, dy = H[1] + .5 - t.y;
      let nd = toBase ? (Math.abs(dx) > Math.abs(dy) && Math.random() < .6 ? (dx > 0 ? "r" : "l") : (dy > 0 ? "d" : "u")) : "udlr"[Math.random() * 4 | 0];
      if (!moved && nd === t.dir) nd = "udlr"[Math.random() * 4 | 0];
      drive(t, nd, 0, 0);
    }
    if ((t.fireT -= dt) <= 0) { t.fireT = .9 + Math.random() * 1.4; fire(t) }
  }
  /* снаряди */
  for (const b of P.bullets) {
    if (b.dead) continue;
    let dist = b.sp * dt; const st = .12;
    while (dist > 0 && !b.dead) {
      const s = Math.min(st, dist); dist -= s; b.x += b.dx * s; b.y += b.dy * s;
      if (hitTile(b, Math.floor(b.x), Math.floor(b.y))) break;
      for (const t of P.tanks) if (t.alive && (t.pid ? 0 : 1) !== b.team && Math.abs(t.x - b.x) < HS && Math.abs(t.y - b.y) < HS) { killBullet(b); hurt(t); break }
      if (b.dead) break;
      for (const o of P.bullets) if (o !== b && !o.dead && o.team !== b.team && Math.abs(o.x - b.x) < .25 && Math.abs(o.y - b.y) < .25) { killBullet(o); killBullet(b); fx(b.x, b.y, 0xffffff, .4); break }
    }
    if (b.m && !b.dead) b.m.position.copy(tp(b.x, b.y)).setY(.43);
  }
  P.bullets = P.bullets.filter(b => !b.dead);
  if (P.bonus) { P.bonus.t -= dt; if (P.bonus.t <= 0) { if (P.bonus.m) W3.remove(P.bonus.m); P.bonus = null } }
  P.tanks = P.tanks.filter(t => t.pid || t.alive);
  hudT -= dt; if (hudT <= 0) { hudT = .25; hud() }
}
let hudT = 0;
function hud() {
  if (!P) { $("#hud").innerHTML = ""; return }
  const ps = players().map(p => `<span class="${p.pid === "p2" ? "p2" : ""}">${p.pid === "p1" ? "🟡" : "🔵"} ❤️ ${Math.max(0, p.lives)} · ⭐${p.lvl}${p.shield > 0 ? " 🛡" : ""}</span>`).join("");
  $("#hud").innerHTML = ps + `<span class="b">👾 ${P.left}</span><span>🏆 ${P.score}</span>` + (P.freeze > 0 ? `<span>⏸ ${Math.ceil(P.freeze)}</span>` : "") + (P.fort > 0 ? `<span>🏰 ${Math.ceil(P.fort)}</span>` : "");
}
function end(win, why) {
  P.over = true; P.win = win; hud();
  const ov = $("#ov"), t = Math.round(P.time);
  let extra = "";
  if (win) {
    sfx(523, .12); setTimeout(() => sfx(659, .12), 120); setTimeout(() => sfx(784, .2), 240);
    if (!friend) { authored = sig(); ls.set("tank-won", authored); check() }
    window.XP && XP.bump(friend ? "tank:fr" : "tank:win", 20, 80, "tank");
    extra = friend ? `<p>Ти захистив(-ла) базу друга! Тепер зроби свій рівень.</p><button class="btn go" type="button" id="mine">🛠 Свій рівень</button>` : `<p>Тепер рівнем можна поділитися.</p>`;
  }
  ov.innerHTML = `<div><h3>${win ? "🏆 Базу захищено!" : "💥 " + esc(why)}</h3><p>Очки: <b>${P.score}</b> · час: <b>${t} с</b></p>${win ? "" : "<p>Підказка: прикрий базу цеглою або бронею, а бонус 🏰 зробить її непробивною на 15 с.</p>"}${extra}
   <button class="btn or" type="button" id="again">▶ Ще раз</button> <button class="btn" type="button" id="toEd">🛠 До редактора</button></div>`;
  ov.hidden = false;
  $("#again").onclick = startGame; $("#toEd").onclick = stopGame;
  const mi = $("#mine"); if (mi) mi.onclick = () => { friend = false; history.replaceState(null, "", location.pathname); $("#frB").hidden = true; G = ls.get("tank-ed", null) || { n: TPL.boi.n, s: 15, m: TPL.boi.m.slice(), r: { ...DEFR } }; G.r = { ...DEFR, ...G.r }; syncUI(); stopGame() };
}

/* ---------- керування ---------- */
const K1 = { KeyW: "u", KeyS: "d", KeyA: "l", KeyD: "r" }, K2 = { ArrowUp: "u", ArrowDown: "d", ArrowLeft: "l", ArrowRight: "r" };
function wantDir(pid) {
  const h = HOLD[pid]; if (pid === "p1" && padDir) return padDir; return h.length ? h[h.length - 1] : null;
}
function wantFire(pid) {
  if (pid === "p1") return keys.has("Space") || padFire || (G.r.pl === 1 && (keys.has("Enter") || keys.has("ShiftRight")));
  return keys.has("Enter") || keys.has("ShiftRight") || keys.has("Numpad0");
}
function hold(pid, d, on) { const h = HOLD[pid], i = h.indexOf(d); if (i >= 0) h.splice(i, 1); if (on) h.push(d) }
addEventListener("keydown", e => {
  if (e.target.closest && e.target.closest("input,select,textarea")) return;
  if (!P) return;
  if (e.code === "Escape") { stopGame(); return }
  const two = G.r.pl === 2;
  if (K1[e.code]) { e.preventDefault(); hold("p1", K1[e.code], true) }
  else if (K2[e.code]) { e.preventDefault(); hold(two ? "p2" : "p1", K2[e.code], true) }
  if (["Space", "Enter", "ShiftRight", "Numpad0"].includes(e.code)) e.preventDefault();
  keys.add(e.code);
});
addEventListener("keyup", e => {
  keys.delete(e.code); const two = G.r.pl === 2;
  if (K1[e.code]) hold("p1", K1[e.code], false); else if (K2[e.code]) hold(two ? "p2" : "p1", K2[e.code], false);
});
addEventListener("blur", () => { keys.clear(); HOLD.p1.length = HOLD.p2.length = 0 });

/* ---------- кадр ---------- */
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
  if (P && !P.over) { let left = dt; while (left > 0) { const s = Math.min(1 / 120, left); upd(s); left -= s } }
  if (!V) { if (P) draw2d(); return }
  V.resize();
  if (P && W3) {
    for (const t of P.tanks) {
      if (!t.m) continue; t.m.position.copy(tp(t.x, t.y));
      const a = t.m.rotation.y, d = Math.atan2(Math.sin(ROT[t.dir] - a), Math.cos(ROT[t.dir] - a)); t.m.rotation.y = a + d * Math.min(1, dt * 18);
      if (t.sh) t.sh.visible = t.shield > 0 && (t.shield > 2 || Math.sin(now / 60) > 0);
      const body = t.m.userData.body;
      if (!t.pid) { body.emissive.set(t.carrier && Math.sin(now / 120) > 0 ? 0xffd43b : t.flash > 0 ? 0xffffff : 0x000000); body.emissiveIntensity = t.carrier ? .6 : .8; if (t.type === "a") body.color.set(t.hp >= 3 ? 0x7048e8 : t.hp === 2 ? 0x9775fa : 0xd0bfff); if (P.freeze > 0) body.emissive.set(0x74c0fc) }
      else { body.emissive.set(t.lvl >= 3 ? 0xff6b6b : t.lvl === 2 ? 0xffa94d : 0x000000); body.emissiveIntensity = .25 }
    }
    if (P.bonus && P.bonus.m) { P.bonus.m.rotation.y += dt * 2; P.bonus.m.position.y = .6 + Math.sin(now / 250) * .12; P.bonus.m.visible = P.bonus.t > 3 || Math.sin(now / 70) > 0 }
    for (const f of fxs) { f.t += dt; const k = f.t / .45; f.m.scale.setScalar(1 + k * 2.2 * f.s); f.m.material.opacity = Math.max(0, .9 - k) }
    fxs = fxs.filter(f => { if (f.t >= .45) { W3.remove(f.m); f.m.material.dispose(); f.m.geometry.dispose(); return false } return true });
    if (baseM && !P.over) baseM.userData.core.rotation.y += dt * 1.5;
    MAT.water.emissiveIntensity = .3 + .15 * Math.sin(now / 500);
    const shake = fxs.some(f => f.s > 1.2) ? .06 : 0;
    V.place(shake * (Math.random() - .5), shake * (Math.random() - .5), 1);
  } else V.place(0, 0, 1);
  V.draw();
}

/* ---------- 2D запасний вигляд ---------- */
const C2 = { w: "#b5532c", s: "#adb5bd", v: "#1c7ed6", k: "#2f9e44", ".": "#56624a", H: "#20c997" };
/* герой зі Скрині на танку гравця 1 у 2D-режимі */
let hImg = null, hSrc = "";
function hero2d() { const h = heroGet("tank-hero"); if (!h) return null; if (h !== hSrc) { hSrc = h; hImg = new Image(); hImg.onload = () => draw2d(); hImg.src = h } return hImg.complete && hImg.naturalWidth ? hImg : null }
function draw2d() {
  if (V) return;
  const src = P ? P.t : G.m.map(r => [...r]), n = src.length, c = cv, w = c.clientWidth || 400, z = Math.floor(w / n), x = c.getContext("2d");
  if (c.width !== z * n) { c.width = c.height = z * n }
  x.fillStyle = C2["."]; x.fillRect(0, 0, c.width, c.height);
  x.textAlign = "center"; x.textBaseline = "middle"; x.font = Math.round(z * .75) + "px sans-serif";
  for (let y = 0; y < n; y++)for (let i = 0; i < n; i++) { const ch = src[y][i]; if (ch !== "." && ch !== "k" && C2[ch]) { x.fillStyle = C2[ch]; x.fillRect(i * z, y * z, z, z) } if (!P && "H12E".includes(ch)) { const hi = ch === "1" && hero2d(); if (hi) x.drawImage(hi, i * z - z * .15, y * z - z * .15, z * 1.3, z * 1.3); else x.fillText(EMO[ch], i * z + z / 2, y * z + z / 2) } }
  if (P) {
    const [hx, hy] = P.base; x.fillText(P.over && !P.win ? "💥" : "💾", hx * z + z / 2, hy * z + z / 2);
    for (const t of P.tanks) if (t.alive) { const col = "#" + TCOL[t.pid || t.type].toString(16).padStart(6, "0"); x.fillStyle = col; x.fillRect((t.x - HS) * z, (t.y - HS) * z, HS * 2 * z, HS * 2 * z); const [dx, dy] = DV[t.dir]; x.strokeStyle = "#212529"; x.lineWidth = z * .16; x.beginPath(); x.moveTo(t.x * z, t.y * z); x.lineTo((t.x + dx * .6) * z, (t.y + dy * .6) * z); x.stroke(); if (t.pid === "p1") { const hi = hero2d(); if (hi) x.drawImage(hi, (t.x - .45) * z, (t.y - .45) * z, z * .9, z * .9) } if (t.shield > 0) { x.strokeStyle = "#74c0fc"; x.lineWidth = 2; x.strokeRect((t.x - .5) * z, (t.y - .5) * z, z, z) } }
    for (const b of P.bullets) { x.fillStyle = b.team ? "#ff8787" : "#ffe066"; x.beginPath(); x.arc(b.x * z, b.y * z, z * .12, 0, 7); x.fill() }
    for (const s of P.spawns) x.fillText("✨", s.x * z, s.y * z);
    if (P.bonus) x.fillText(BONUS[P.bonus.k][0], P.bonus.x * z, P.bonus.y * z);
    P.fx2 = P.fx2.filter(f => (f.t += 1 / 60) < .4); for (const f of P.fx2) x.fillText("💥", f.x * z, f.y * z);
  }
  for (let y = 0; y < n; y++)for (let i = 0; i < n; i++)if (src[y][i] === "k") { x.fillStyle = "rgba(47,158,68,.88)"; x.fillRect(i * z, y * z, z, z) }
}

/* ---------- попередній вигляд у редакторі ---------- */
function preview() {
  if (!V) { draw2d(); return }
  const n = G.s, t = G.m.map(r => [...r]); for (const row of t) for (let i = 0; i < row.length; i++) if ("12E".includes(row[i])) row[i] = ".";
  P = { n, t, base: find(G.m, "H")[0] || [n >> 1, n - 1], tanks: [], preview: true };
  build3d();
  /* у редакторі показуємо гравців і місця появи */
  find(G.m, "1").concat(find(G.m, "2")).forEach(([x, y], i) => { const p1 = i === 0 && find(G.m, "1").length, m = mkTank(p1 ? TCOL.p1 : TCOL.p2); m.rotation.y = Math.PI; m.position.copy(tp(x + .5, y + .5)); if (p1) { const h = heroGet("tank-hero"); if (h) { const s = heroSprite(h, .8); s.position.y = 1.15; m.add(s) } } W3.add(m) });
  find(G.m, "E").forEach(([x, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .04, 20), new THREE.MeshStandardMaterial({ color: 0xfa5252, emissive: 0xe03131, emissiveIntensity: .6 })); m.position.copy(tp(x + .5, y + .5)).setY(.03); W3.add(m) });
  if (!find(G.m, "H")[0]) W3.remove(baseM);
  P = null; pvP = { n };
}
let pvP = null;
const _tp = tp;

function syncUI() {
  $("#gName").value = G.n || ""; drawTools(); drawGrid(); drawRules(); check();
}
let pvT = 0;
const origSave = save;
function init() {
  syncUI(); bindGrid();
  $("#gName").oninput = e => { G.n = e.target.value.slice(0, 30); save() };
  $("#tpl").onchange = e => { const k = e.target.value; e.target.value = ""; if (!TPL[k]) return; if (!confirm("Замінити поле шаблоном «" + TPL[k].n + "»?")) return; G.m = TPL[k].m.slice(); G.s = 15; G.n = TPL[k].n; save(); syncUI(); preview() };
  $("#bNew").onclick = () => { if (!confirm("Почати з порожнього поля?")) return; G.m = blankMap(15); G.s = 15; save(); syncUI(); preview() };
  $("#bPlay").onclick = startGame; $("#bStop").onclick = stopGame;
  $("#bLink").onclick = async () => { const u = location.origin + location.pathname + "#t=" + enc({ n: G.n, m: G.m, r: G.r }); const i = $("#link"); i.hidden = false; i.value = u; i.select(); toast(await copy(u) ? "🔗 Посилання скопійовано" : "Скопіюй посилання з поля") };
  $("#bHero").onclick = async () => { const r = await heroPick("tank-hero", "🎒 Мій герой на танку"); if (r !== undefined) { if (P) build3d(); else preview() } };
  $("#bSnd").onclick = () => { setMute(!isMute()); $("#bSnd").textContent = isMute() ? "🔇" : "🔊" }; $("#bSnd").textContent = isMute() ? "🔇" : "🔊";
  document.querySelectorAll("#camB [data-r]").forEach(b => b.onclick = () => { if (V) V.ang += +b.dataset.r * Math.PI / 4 });
  bindPad($("#pad"), (d, on) => { if (on) padDir = d; else if (padDir === d) padDir = null }, on => padFire = on);
  if (matchMedia("(pointer:coarse)").matches) $("#pad").hidden = false;
  if (!V) { $("#vw").classList.add("no3d"); $("#camB").hidden = true; addEventListener("resize", draw2d) }
  /* перерисовувати 3D-прев'ю після змін у редакторі */
  const g = $("#grid"); new MutationObserver(() => { if (P) return; clearTimeout(pvT); pvT = setTimeout(preview, 120) }).observe(g, { childList: true });
  const h = location.hash.match(/[#&]t=([^&]+)/);
  if (h) {
    try {
      const o = dec(h[1]); if (!Array.isArray(o.m) || ![13, 15].includes(o.m.length) || o.m.some(r => typeof r !== "string" || r.length !== o.m.length || /[^.wsvkH12E]/.test(r))) throw 0;
      G = { n: String(o.n || "Рівень друга").slice(0, 30), s: o.m.length, m: o.m, r: { ...DEFR } };
      for (const [k, , , opts] of RULES) if (o.r && opts.some(([v]) => v === o.r[k])) G.r[k] = o.r[k];
      friend = true; $("#frB").hidden = false; $("#frN").textContent = G.n; save = () => { };
    } catch (e) { toast("Посилання на рівень пошкоджене, відкрили твоє поле") }
  }
  syncUI(); preview(); requestAnimationFrame(loop);
  if (friend) $("#frGo").onclick = startGame;
}
init();
if (/[?&]debug\b/.test(location.search)) window.__tk = { P: () => P, end, G: () => G, dropBonus, take };
