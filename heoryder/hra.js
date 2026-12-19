/* Георидер — 3D-фрірайд по геометричних фігурах. Фізика двовимірна (два колеса + вершник, Верле),
   світ і роверист тривимірні (three.js). Редактор ровериста зберігається в localStorage "heoryder-v1". */
import * as THREE from "three";

const $ = (s) => document.querySelector(s);
const KEY = "heoryder-v1";
const COLS = ["#4cc9f0", "#ff7eb6", "#ffd166", "#06d6a0", "#f72585", "#ff6b00", "#ffffff", "#3a0ca3"];
const FRAMES = {
  sport: { n: "Спорт", d: "Швидка рама: розганяється найсильніше.", acc: 36, max: 19, lean: 7, grip: .55 },
  tryuk: { n: "Трюк", d: "Легка трикутна рама: легко крутити в повітрі.", acc: 30, max: 16, lean: 10, grip: .55 },
  tank: { n: "Танк", d: "Важка рама: чіпко тримає трасу, повільніше крутиться.", acc: 30, max: 16, lean: 5.5, grip: .8 },
};
const HELMETS = { klasyk: "⛑️ Класик", kub: "🟪 Куб", tetra: "🔺 Тетраедр", tor: "🍩 Тор", korona: "👑 Корона" };
const DEF = { name: "Кібер-Сова", frame: "tryuk", cFrame: "#06d6a0", cRim: "#f72585", cSuit: "#ff7eb6", cHelm: "#4cc9f0", helmet: "klasyk", cape: true, cCape: "#ffd166", cTrail: "#00f0ff", best: null, bestFree: null, crown: false, quiz: true };
let P = load();
function load() { try { return { ...DEF, ...(JSON.parse(localStorage.getItem(KEY) || "null") || {}) } } catch (e) { return { ...DEF } } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (e) { } }

/* ---------------- рендер ---------------- */
const host = $("#scene");
const R = new THREE.WebGLRenderer({ antialias: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.toneMapping = THREE.ACESFilmicToneMapping;
host.appendChild(R.domElement);
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .1, flatShading: true, ...o });

function makeRider(p) {
  const g = new THREE.Group(), wheels = [];
  const wheel = (x) => {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(new THREE.TorusGeometry(.5, .11, 8, 24), mat(0x1b1b2b)));
    w.add(new THREE.Mesh(new THREE.TorusGeometry(.4, .04, 6, 24), mat(p.cRim, { metalness: .6, emissive: p.cRim, emissiveIntensity: .35 })));
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.03, .8, .03), mat(0xdddddd)); s.rotation.z = i * Math.PI / 6; w.add(s) }
    w.position.set(x, 0, 0); g.add(w); wheels.push(w);
  };
  wheel(-1.05); wheel(1.05);
  const tube = (a, b, c = p.cFrame, rad = .07) => {
    const v = new THREE.Vector3().subVectors(b, a);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, v.length(), 8), mat(c, { metalness: .5 }));
    m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); g.add(m);
  };
  const V = (x, y) => new THREE.Vector3(x, y - .62, 0);
  const thick = p.frame === "tank" ? .1 : p.frame === "tryuk" ? .055 : .07;
  const bb = V(0, .7), seat = V(-.35, 1.55), head = V(.75, 1.6);
  tube(V(-1.05, .62), bb, p.cFrame, thick); tube(bb, seat, p.cFrame, thick); tube(seat, head, p.cFrame, thick); tube(bb, head, p.cFrame, thick); tube(V(-1.05, .62), seat, p.cFrame, thick);
  tube(head, V(1.05, .62), "#222", .08);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.1, 8), mat(0x222222)); bar.rotation.x = Math.PI / 2; bar.position.copy(V(.62, 1.95)); g.add(bar);
  const body = new THREE.Group(); g.add(body);
  const suit = mat(p.cSuit), skin = mat(0xf1c7a0);
  const add = (geo, m, x, y, rz = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.copy(V(x, y)); o.position.z = z; o.rotation.z = rz; body.add(o); return o };
  add(new THREE.BoxGeometry(.5, .95, .55), suit, 0, 2.25, -.75);
  add(new THREE.BoxGeometry(.25, .8, .25), mat(0x222244), -.05, 1.6, 1.1, .2);
  add(new THREE.BoxGeometry(.22, .75, .22), mat(0x222244), .15, 1.05, -.2, .2);
  add(new THREE.BoxGeometry(.2, .85, .2), suit, .42, 2.2, -1.05, .28);
  add(new THREE.SphereGeometry(.28, 12, 10), skin, .5, 2.75);
  const hm = mat(p.cHelm, { metalness: .3 });
  if (p.helmet === "kub") add(new THREE.BoxGeometry(.6, .5, .6), hm, .48, 2.9, -.2);
  else if (p.helmet === "tetra") add(new THREE.ConeGeometry(.42, .7, 3), hm, .48, 3.05, -.3);
  else if (p.helmet === "tor") { add(new THREE.SphereGeometry(.34, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.9), hm, .48, 2.8, -.35); const t = add(new THREE.TorusGeometry(.32, .08, 8, 20), mat(p.cHelm, { emissive: p.cHelm, emissiveIntensity: .6 }), .45, 3.15, -.3); t.rotation.x = Math.PI / 2 }
  else if (p.helmet === "korona") { add(new THREE.SphereGeometry(.34, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.9), hm, .48, 2.8, -.35); add(new THREE.CylinderGeometry(.3, .26, .28, 5, 1, true), mat("#ffd166", { metalness: .8, roughness: .2, side: 2 }), .45, 3.15, -.3) }
  else add(new THREE.SphereGeometry(.34, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.9), hm, .48, 2.8, -.35);
  add(new THREE.BoxGeometry(.25, .1, .55), mat(0x112233, { metalness: .9, roughness: .1, emissive: 0x2266ff, emissiveIntensity: .4 }), .75, 2.78);
  if (p.cape) add(new THREE.ConeGeometry(.3, .8, 3), mat(p.cCape), -.4, 2.35, 1.9);
  g.traverse((m) => { if (m.isMesh) m.castShadow = true });
  g.userData = { wheels, body };
  return g;
}

/* ---------------- рівень: усе з фігур ---------------- */
const PIECES = [], LABELS = [];
const rect = (x1, x2, y1, y2, c) => PIECES.push({ c, pts: [[x1, y1], [x2, y1], [x2, y2], [x1, y2]] });
const poly = (pts, c) => PIECES.push({ c, pts });
const circ = (cx, cy, r, c, n = 28) => PIECES.push({ c, pts: Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i / n * 2 * Math.PI), cy + r * Math.sin(i / n * 2 * Math.PI)]) });
(function build() {
  const B = -7;
  rect(-14, -10, B, 9, "#3a0ca3");                       // стіна старту
  rect(-10, 14, B, 0, "#4cc9f0");                         // старт
  const w = [[14, B]]; for (let x = 14; x <= 40.01; x += .5) w.push([x, 1.2 * (1 - Math.cos(2 * Math.PI * (x - 14) / 13))]); w.push([40, B]);
  poly(w, "#06d6a0"); LABELS.push({ t: "y = 1 − cos x", x: 27, y: 3.6, c: "#06d6a0" });
  rect(40, 48, B, 0, "#4cc9f0");
  poly([[48, B], [48, 0], [56, 4.62], [56, B]], "#ffd166"); LABELS.push({ t: "трамплін 30°", x: 51, y: 4.6, c: "#ffd166" });
  poly([[61, B], [61, 3.6], [71, 0], [71, B]], "#ffd166");
  rect(71, 84, B, 0, "#4cc9f0");
  for (let i = 0; i < 5; i++) rect(84 + i * 3, 87 + i * 3, B, .3 * (i + 1), "#ff7eb6");
  LABELS.push({ t: "сходинки 5 × 0,3", x: 90, y: 3.4, c: "#ff7eb6" });
  poly([[99, B], [99, 1.5], [105, 0], [105, B]], "#ff7eb6");
  rect(105, 182, B, 0, "#4cc9f0");
  [116, 123, 130].forEach((x) => circ(x, -1.2, 2, "#f72585")); LABELS.push({ t: "кола r = 2", x: 123, y: 3, c: "#f72585" });
  for (let i = 0; i < 5; i++) poly([[138 + i * 3, 0], [141 + i * 3, 0], [139.5 + i * 3, .8]], "#ffd166");
  LABELS.push({ t: "повтори 5 разів: ▲", x: 145, y: 3, c: "#ffd166" });
  rect(182, 186, B, 9, "#3a0ca3");
})();
const SEGS = [];
PIECES.forEach((p) => p.pts.forEach((a, i) => { const b = p.pts[(i + 1) % p.pts.length]; SEGS.push([a[0], a[1], b[0], b[1]]) }));
const START = { x: 0, y: 0 }, FIN = { x: 172, y: 0 };
const SHAPES0 = [
  { x: 20.5, y: 3.9, g: "tetra", c: "#ffd166", n: "тетраедр" },
  { x: 58.5, y: 6.6, g: "okta", c: "#06d6a0", n: "октаедр" },
  { x: 97.5, y: 2.7, g: "kub", c: "#4cc9f0", n: "куб" },
  { x: 123, y: 2.2, g: "ikosa", c: "#f72585", n: "ікосаедр" },
  { x: 150, y: 2.2, g: "dodeka", c: "#ff7eb6", n: "додекаедр" },
];
const GATES0 = [{ x: 43 }, { x: 104 }, { x: 134 }];
const QS = [
  ["Яка фігура має 3 рівні сторони?", "Рівносторонній трикутник", "Прямокутник", "Ромб"],
  ["Скільки граней у куба?", "6", "8", "4"],
  ["Сума кутів трикутника дорівнює…", "180°", "360°", "90°"],
  ["Яка фігура не має кутів?", "Коло", "Квадрат", "Трикутник"],
  ["Скільки вершин у прямокутника?", "4", "3", "5"],
  ["Кут 90° називають…", "прямим", "гострим", "тупим"],
  ["Точка (0; 0) на площині — це…", "початок координат", "кінець осі x", "вершина кута"],
  ["Цикл «повтори 5: ▲» намалює…", "5 трикутників", "1 трикутник", "5 квадратів"],
  ["Скільки граней у тетраедра?", "4", "3", "6"],
  ["Відрізок від центра кола до точки на колі — це…", "радіус", "діаметр", "хорда"],
  ["Яка фігура має 6 сторін?", "Шестикутник", "П'ятикутник", "Восьмикутник"],
  ["Якщо x зростає, а y = 2, графік — це…", "горизонтальна пряма", "вертикальна пряма", "парабола"],
];

/* ---------------- сцени ---------------- */
const game = new THREE.Scene(), shop = new THREE.Scene();
function lights(s, hemi = 1.1) {
  s.add(new THREE.HemisphereLight(0xcfe8ff, 0x3a2a6a, hemi));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-12, 20, 14); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, far: 80 });
  s.add(sun, sun.target); return sun;
}
const sun = lights(game);
game.fog = new THREE.Fog(0xa9c9ff, 45, 130);
game.add(new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, fog: false, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: "varying vec3 p;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(vec3(1.,.75,.55),vec3(.32,.5,.95),smoothstep(-.05,.45,h)),1.);}"
})));
const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 300), mat(0x6a5acd)); ground.rotation.x = -Math.PI / 2; ground.position.set(80, -7, 0); ground.receiveShadow = true; game.add(ground);
const grid = new THREE.GridHelper(600, 150, 0xffffff, 0xb8a8ff); grid.position.set(80, -6.97, 0); grid.material.transparent = true; grid.material.opacity = .3; game.add(grid);
(function far() {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cols = [0xff7eb6, 0xffd166, 0x06d6a0, 0x4cc9f0, 0xf72585];
  for (let i = 0; i < 46; i++) {
    const k = i % 4, geo = [new THREE.ConeGeometry(4 + rnd() * 5, 8 + rnd() * 12, 3 + (i % 3)), new THREE.IcosahedronGeometry(3 + rnd() * 3, 0), new THREE.BoxGeometry(6, 10 + rnd() * 10, 6), new THREE.TorusGeometry(5, 1.2, 6, 12)][k];
    const m = new THREE.Mesh(geo, mat(cols[i % 5])); m.position.set(-40 + i * 5.5 + rnd() * 4, k === 1 ? 10 + rnd() * 8 : k === 3 ? 4 : -3, -30 - rnd() * 45); m.rotation.y = rnd() * 3; game.add(m);
  }
})();
const DEPTH = 3.2;
PIECES.forEach((p) => {
  const sh = new THREE.Shape(p.pts.map((a) => new THREE.Vector2(a[0], a[1])));
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: DEPTH, bevelEnabled: false }), mat(p.c));
  m.position.z = -DEPTH / 2; m.castShadow = m.receiveShadow = true; game.add(m);
});
// фініш
(function gate() {
  const g = new THREE.Group(), w = mat(0xffffff);
  const a = new THREE.Mesh(new THREE.BoxGeometry(.35, 5, .35), w); a.position.set(0, 2.5, -1.9); const b = a.clone(); b.position.z = 1.9;
  const top = new THREE.Mesh(new THREE.BoxGeometry(.5, .9, 4.2), mat(0x111111)); top.position.y = 5;
  for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.52, .45, .52), mat(i % 2 ? 0xffffff : 0x111111)); c.position.set(0, 4.78 + (i % 2) * .45 * 0, -1.8 + i * .52); c.position.y = 4.78 + ((i % 2) ? .45 : 0); g.add(c) }
  g.add(a, b, top); g.position.set(FIN.x, FIN.y, 0); g.traverse((m) => m.castShadow = true); game.add(g);
})();
// ворота-питання
const gateMeshes = GATES0.map((q) => {
  const y = groundY(q.x);
  const g = new THREE.Group(), m = mat(0xffd166, { emissive: 0xffd166, emissiveIntensity: .5 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, .14, 8, 6, Math.PI), m); ring.rotation.y = Math.PI / 2; g.add(ring);
  const sign = new THREE.Mesh(new THREE.OctahedronGeometry(.45), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: .6 })); sign.position.y = 3.2; g.add(sign);
  g.position.set(q.x, y, 0); game.add(g); return g;
});
function groundY(x) { let best = -99; SEGS.forEach(([x1, y1, x2, y2]) => { if (x1 === x2) return; const lo = Math.min(x1, x2), hi = Math.max(x1, x2); if (x < lo || x > hi) return; const y = y1 + (y2 - y1) * (x - x1) / (x2 - x1); if (y > best) best = y }); return best }
const GEOS = { tetra: () => new THREE.TetrahedronGeometry(.6), okta: () => new THREE.OctahedronGeometry(.6), kub: () => new THREE.BoxGeometry(.75, .75, .75), ikosa: () => new THREE.IcosahedronGeometry(.6), dodeka: () => new THREE.DodecahedronGeometry(.6) };
const shapeMeshes = SHAPES0.map((s) => {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(GEOS[s.g](), mat(s.c, { emissive: s.c, emissiveIntensity: .8 })));
  const halo = new THREE.Mesh(new THREE.RingGeometry(.85, .95, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, side: 2 })); g.add(halo);
  g.position.set(s.x, s.y, 0); game.add(g); return g;
});
const trail = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.14 - i * .011, 8, 6), new THREE.MeshBasicMaterial({ color: P.cTrail, transparent: true, opacity: .85 - i * .08 })); game.add(m); return m });
const gcam = new THREE.PerspectiveCamera(42, 1, .1, 800);

// магазин (редактор)
lights(shop, 1.3); shop.background = new THREE.Color(0x14102b);
const pod = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.3, .5, 6), mat(0x2b2160, { emissive: 0x3a0ca3, emissiveIntensity: .3 })); pod.position.y = -.25; pod.receiveShadow = true; shop.add(pod);
const podRing = new THREE.Mesh(new THREE.TorusGeometry(4.05, .06, 6, 6), new THREE.MeshBasicMaterial({ color: 0x00f0ff })); podRing.rotation.x = Math.PI / 2; podRing.rotation.z = Math.PI / 6; podRing.position.y = .02; shop.add(podRing);
const back = new THREE.Mesh(new THREE.IcosahedronGeometry(9, 0), mat(0x3a2f7a, { wireframe: true })); back.position.set(0, 3, -14); shop.add(back);
const spot = new THREE.SpotLight(0xff7eb6, 60, 30, .5, .6); spot.position.set(5, 9, 5); shop.add(spot);
const scam = new THREE.PerspectiveCamera(35, 1, .1, 200);
let shopRider = null, gameRider = null;
function rebuildRiders() {
  if (shopRider) shop.remove(shopRider);
  if (gameRider) game.remove(gameRider);
  shopRider = makeRider(P); shopRider.position.y = .62; shop.add(shopRider);
  gameRider = makeRider(P); game.add(gameRider);
  trail.forEach((t) => t.material.color.set(P.cTrail));
}

/* ---------------- фізика ---------------- */
const WR = .5, HR = .38, DT = 1 / 240;
let S = null;
const keys = { gas: 0, brake: 0, left: 0, right: 0 };
function reset() {
  const F = FRAMES[P.frame];
  S = {
    F, t: 0, run: false, over: false, paused: false, bonus: 0,
    pts: [{ x: START.x - 1.05, y: START.y + WR, px: START.x - 1.05, py: START.y + WR, s: 0, a: 0 },
      { x: START.x + 1.05, y: START.y + WR, px: START.x + 1.05, py: START.y + WR, s: 0, a: 0 },
      { x: START.x + .35, y: START.y + 2.6, px: START.x + .35, py: START.y + 2.6 }],
    got: SHAPES0.map(() => false), gates: GATES0.map(() => false), hist: [], qi: Math.floor(Math.random() * QS.length),
  };
  S.L = [dist(S.pts[0], S.pts[1]), dist(S.pts[0], S.pts[2]), dist(S.pts[1], S.pts[2])];
  shapeMeshes.forEach((m) => m.visible = true);
  gateMeshes.forEach((m) => m.visible = P.quiz);
  hud(); $("#msg").hidden = true; $("#q").hidden = true; $("#tip").hidden = false;
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function closest(px, py, s) {
  const [x1, y1, x2, y2] = s, dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
  let t = l ? ((px - x1) * dx + (py - y1) * dy) / l : 0; t = Math.max(0, Math.min(1, t));
  return [x1 + t * dx, y1 + t * dy];
}
function step() {
  const [r, f, h] = S.pts, F = S.F;
  if (keys.gas) { r.s = Math.min(F.max, r.s + F.acc * DT) }
  if (keys.brake) { r.s *= 1 - 10 * DT; f.s *= 1 - 10 * DT }
  const lean = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
  const cx = (r.x + f.x + h.x) / 3, cy = (r.y + f.y + h.y) / 3;
  for (const p of S.pts) {
    let vx = (p.x - p.px), vy = (p.y - p.py);
    if (lean) { vx += -(p.y - cy) * lean * F.lean * DT * DT; vy += (p.x - cx) * lean * F.lean * DT * DT }
    vx *= .9995; vy *= .9995;
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy - 20 * DT * DT;
  }
  for (let it = 0; it < 4; it++) {
    con(r, f, S.L[0]); con(r, h, S.L[1]); con(f, h, S.L[2]);
    for (const w of [r, f]) collideWheel(w, F.grip);
  }
  // голова
  for (const s of SEGS) { const [qx, qy] = closest(h.x, h.y, s); if ((h.x - qx) ** 2 + (h.y - qy) ** 2 < HR * HR) return crash("Ой! Вершник торкнувся траси головою.") }
  if (h.y < -6 || r.y < -6) return crash("Падіння в яму! Спробуй розігнатися сильніше.");
  for (const w of [r, f]) w.a -= w.s * DT / WR;
  S.t += DT;
  // фігури
  SHAPES0.forEach((s, i) => { if (!S.got[i] && S.pts.some((p) => Math.hypot(p.x - s.x, p.y - s.y) < 1.2)) { S.got[i] = true; shapeMeshes[i].visible = false; flash(`+ ${s.n}`); hud() } });
  // ворота
  if (P.quiz) GATES0.forEach((g, i) => { if (!S.gates[i] && cx > g.x) { S.gates[i] = true; gateMeshes[i].visible = false; ask() } });
  // фініш
  if (Math.abs(cx - FIN.x) < 1.2) {
    if (S.got.every(Boolean)) return win();
    if (!S.warned) { S.warned = true; flash("Спершу збери всі фігури!") }
  } else S.warned = false;
}
function con(a, b, L) {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6, k = (d - L) / d / 2;
  a.x += dx * k; a.y += dy * k; b.x -= dx * k; b.y -= dy * k;
}
function collideWheel(w, grip) {
  for (const s of SEGS) {
    const [qx, qy] = closest(w.x, w.y, s), dx = w.x - qx, dy = w.y - qy, d2 = dx * dx + dy * dy;
    if (d2 >= WR * WR) continue;
    const d = Math.sqrt(d2) || 1e-6, nx = dx / d, ny = dy / d, pen = WR - d;
    w.x += nx * pen; w.y += ny * pen;
    let vx = (w.x - w.px) / DT, vy = (w.y - w.py) / DT;
    const vn = vx * nx + vy * ny; if (vn < 0) { vx -= nx * vn; vy -= ny * vn }
    const tx = ny, ty = -nx, vt = vx * tx + vy * ty, slip = vt - w.s;
    const dv = slip * grip;
    vx -= tx * dv * .5; vy -= ty * dv * .5; w.s += dv * .5;
    w.px = w.x - vx * DT; w.py = w.y - vy * DT;
  }
}

/* ---------------- інтерфейс гри ---------------- */
const fmt = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return String(m).padStart(2, "0") + ":" + s.toFixed(1).padStart(4, "0") };
function hud() {
  if (!S) return;
  $("#hT").textContent = fmt(Math.max(0, S.t + S.bonus));
  $("#hS").innerHTML = SHAPES0.map((s, i) => `<span style="color:${s.c};opacity:${S.got[i] ? 1 : .3}">${{ tetra: "▲", okta: "◆", kub: "■", ikosa: "⬢", dodeka: "⬟" }[s.g]}</span>`).join("") + ` ${S.got.filter(Boolean).length}/${SHAPES0.length}`;
  const b = P.quiz ? P.best : P.bestFree; $("#hB").textContent = b ? fmt(b) : "—";
}
let flashT = 0;
function flash(t) { const e = $("#flash"); e.textContent = t; e.hidden = false; clearTimeout(flashT); flashT = setTimeout(() => e.hidden = true, 1400) }
function ask() {
  S.paused = true; keysOff();
  const q = QS[S.qi++ % QS.length], opts = q.slice(1).map((t, i) => ({ t, ok: i === 0 })).sort(() => Math.random() - .5);
  $("#qT").textContent = q[0];
  $("#qO").innerHTML = opts.map((o, i) => `<button type="button" class="opt" data-ok="${o.ok ? 1 : 0}"><b>${"ABC"[i]}</b>${o.t}</button>`).join("");
  $("#qR").textContent = ""; $("#q").hidden = false;
  $("#qO").querySelector("button").focus();
}
$("#qO").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || $("#qO").dataset.lock) return;
  const ok = b.dataset.ok === "1"; $("#qO").dataset.lock = 1;
  b.classList.add(ok ? "ok" : "bad");
  if (!ok) $("#qO").querySelector('[data-ok="1"]').classList.add("ok");
  S.bonus += ok ? -3 : 3;
  $("#qR").textContent = ok ? "Правильно! −3 секунди до часу 🚀" : "Не зовсім. +3 секунди до часу.";
  $("#qR").className = "qr " + (ok ? "good" : "badt");
  setTimeout(() => { $("#q").hidden = true; delete $("#qO").dataset.lock; S.paused = false; hud() }, ok ? 1100 : 1900);
});
function crash(t) { S.over = true; keysOff(); showMsg("💥 Ой!", t, false) }
function win() {
  S.over = true; keysOff();
  const bk = P.quiz ? "best" : "bestFree", t = Math.max(0, S.t + S.bonus), rec = !P[bk] || t < P[bk];
  if (rec) P[bk] = +t.toFixed(2);
  const unlock = !P.crown; P.crown = true; save(); hud();
  let xp = "";
  if (window.XP) { try { const r = XP.gain("heoryder:r1" + (P.quiz ? "q" : "") + ":" + new Date().toISOString().slice(0, 10), 15, "heoryder"); xp = r ? "⭐ +15 XP" : "" } catch (e) { } }
  showMsg("🏁 Фініш!", `Твій час: <b>${fmt(t)}</b>${rec ? " — новий рекорд!" : ` (рекорд ${fmt(P[bk])})`}${unlock ? "<br>👑 Відкрито шолом «Корона» в редакторі!" : ""}${xp ? "<br>" + xp : ""}`, true);
}
function showMsg(h, t, w) {
  $("#mH").textContent = h; $("#mT").innerHTML = t; $("#msg").hidden = false; $("#mNext").hidden = !w;
  $("#mAgain").focus();
}
function keysOff() { for (const k in keys) keys[k] = 0; document.querySelectorAll(".tb.on").forEach((b) => b.classList.remove("on")) }

/* ---------------- редактор ---------------- */
function stats() {
  const F = FRAMES[P.frame];
  return [["Швидкість", F.acc / 36, "#ffd166"], ["Контроль у повітрі", F.lean / 10, "#06d6a0"], ["Зчеплення", F.grip / .8, "#4cc9f0"]];
}
function sw(id, key) {
  $(id).innerHTML = COLS.map((c) => `<button type="button" class="sw${P[key] === c ? " a" : ""}" style="background:${c}" data-c="${c}" aria-label="Колір ${c}" aria-pressed="${P[key] === c}"></button>`).join("");
  $(id).onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P[key] = b.dataset.c; save(); drawEditor() };
}
function drawEditor() {
  $("#nm").value = P.name;
  $("#frm").innerHTML = Object.entries(FRAMES).map(([k, f]) => `<button type="button" class="tile${P.frame === k ? " sel" : ""}" data-k="${k}" aria-pressed="${P.frame === k}"><span>${{ sport: "⚡", tryuk: "🔺", tank: "🧱" }[k]}</span><small>${f.n}</small></button>`).join("");
  $("#frmD").textContent = FRAMES[P.frame].d;
  $("#hel").innerHTML = Object.entries(HELMETS).map(([k, n]) => { const lock = k === "korona" && !P.crown; return `<button type="button" class="tile${P.helmet === k ? " sel" : ""}${lock ? " lock" : ""}" data-k="${k}" ${lock ? "disabled" : ""} aria-pressed="${P.helmet === k}"><span>${lock ? "🔒" : n.split(" ")[0]}</span><small>${lock ? "Пройди рівень" : n.split(" ").slice(1).join(" ")}</small></button>` }).join("");
  sw("#cF", "cFrame"); sw("#cR", "cRim"); sw("#cS", "cSuit"); sw("#cH", "cHelm"); sw("#cC", "cCape"); sw("#cT", "cTrail");
  $("#cape").checked = P.cape;
  $("#st").innerHTML = stats().map(([n, v, c]) => `<div class="lbl">${n}</div><div class="bar"><div style="width:${Math.round(v * 100)}%;background:${c}"></div></div>`).join("");
  const bb = P.quiz ? P.best : P.bestFree; $("#best").textContent = bb ? fmt(bb) : "ще немає";
  document.querySelectorAll("#modeB button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.q === "1") === P.quiz)));
  rebuildRiders();
}
$("#frm").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P.frame = b.dataset.k; save(); drawEditor() };
$("#hel").onclick = (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; P.helmet = b.dataset.k; save(); drawEditor() };
$("#modeB").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P.quiz = b.dataset.q === "1"; save(); drawEditor() };
$("#cape").onchange = (e) => { P.cape = e.target.checked; save(); drawEditor() };
$("#nm").oninput = (e) => { P.name = e.target.value.slice(0, 16); save() };
$("#tabs").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#tabs button").forEach((x) => x.setAttribute("aria-selected", x === b));
  document.querySelectorAll(".pane").forEach((p) => p.hidden = p.id !== b.dataset.p);
};
$("#rnd").onclick = () => {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  Object.assign(P, { frame: pick(Object.keys(FRAMES)), cFrame: pick(COLS), cRim: pick(COLS), cSuit: pick(COLS), cHelm: pick(COLS), cCape: pick(COLS), cTrail: pick(COLS), cape: Math.random() < .6, helmet: pick(Object.keys(HELMETS).filter((k) => k !== "korona" || P.crown)) });
  save(); drawEditor();
};

/* ---------------- режими ---------------- */
let mode = "shop";
function go(m) {
  mode = m; document.body.dataset.mode = m;
  if (m === "game") { rebuildRiders(); reset(); $("#scene canvas").focus?.() }
  else { drawEditor(); keysOff() }
}
$("#play").onclick = () => go("game");
$("#mAgain").onclick = () => reset();
$("#mNext").onclick = () => go("shop");
$("#toShop").onclick = () => go("shop");
$("#again").onclick = () => reset();

const KM = { ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
addEventListener("keydown", (e) => {
  if (mode !== "game" || e.target.tagName === "INPUT") return;
  if (KM[e.code]) { e.preventDefault(); if (!S.over && !S.paused) { keys[KM[e.code]] = 1; startRun() } }
  if (e.code === "KeyR" || (e.code === "Space" && S.over)) { e.preventDefault(); reset() }
  if (e.code === "Escape") go("shop");
});
addEventListener("keyup", (e) => { if (KM[e.code]) keys[KM[e.code]] = 0 });
addEventListener("blur", keysOff);
document.querySelectorAll(".tb").forEach((b) => {
  const k = b.dataset.k;
  const on = (e) => { e.preventDefault(); if (S.over || S.paused) return; keys[k] = 1; b.classList.add("on"); startRun() };
  const off = (e) => { e.preventDefault(); keys[k] = 0; b.classList.remove("on") };
  b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off); b.addEventListener("pointerleave", off);
  b.addEventListener("contextmenu", (e) => e.preventDefault());
});
function startRun() { if (!S.run) { S.run = true; $("#tip").hidden = true } }

/* ---------------- цикл ---------------- */
let last = performance.now(), acc = 0, spin = 0;
const v3 = new THREE.Vector3();
function resize() {
  const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h, false);
  gcam.aspect = scam.aspect = w / h; gcam.updateProjectionMatrix(); scam.updateProjectionMatrix();
}
addEventListener("resize", resize);
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (mode === "shop") {
    spin += dt * .5; shopRider.rotation.y = Math.sin(spin) * .7 - .2;
    shopRider.userData.wheels.forEach((w) => w.rotation.z -= dt * 3);
    back.rotation.y += dt * .05;
    const portrait = scam.aspect < 1;
    scam.position.set(1.4, portrait ? 3 : 3.4, portrait ? 19 : 11); scam.lookAt(0, portrait ? -2.4 : 1.4, 0);
    R.render(shop, scam); return;
  }
  if (S.run && !S.over && !S.paused) { acc += dt; while (acc >= DT && !S.over && !S.paused) { step(); acc -= DT } } else acc = 0;
  const [r, f] = S.pts, cx = (r.x + f.x) / 2, cy = (r.y + f.y) / 2, ang = Math.atan2(f.y - r.y, f.x - r.x);
  gameRider.position.set(cx, cy, 0); gameRider.rotation.z = ang;
  gameRider.userData.wheels[0].rotation.z = r.a; gameRider.userData.wheels[1].rotation.z = f.a;
  gameRider.userData.body.rotation.z = ((keys.left ? 1 : 0) - (keys.right ? 1 : 0)) * .12;
  S.hist.unshift([r.x, r.y]); S.hist.length = Math.min(S.hist.length, 40);
  trail.forEach((m, i) => { const p = S.hist[Math.min(S.hist.length - 1, i * 3 + 2)]; m.position.set(p[0], p[1], 0); m.visible = S.run });
  shapeMeshes.forEach((m, i) => { m.children[0].rotation.x += dt; m.children[0].rotation.y += dt * 1.3; m.position.y = SHAPES0[i].y + Math.sin(now / 400 + i) * .15 });
  gateMeshes.forEach((m) => m.children[1].rotation.y += dt * 2);
  const portrait = gcam.aspect < 1, dz = portrait ? 30 : 21;
  v3.set(cx + 4, cy + (portrait ? 6 : 4.5), dz);
  gcam.position.lerp(v3, S.run ? Math.min(1, dt * 4) : 1);
  gcam.lookAt(gcam.position.x - 1, gcam.position.y - 3.2, 0);
  sun.position.set(cx - 12, 20, 14); sun.target.position.set(cx, 0, 0);
  if (S.run && !S.over) hud();
  R.render(game, gcam);
  // підписи
  const W = host.clientWidth, H = host.clientHeight;
  LABELS.forEach((l, i) => {
    const e = labelEls[i]; v3.set(l.x, l.y, DEPTH / 2).project(gcam);
    const vis = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1;
    e.hidden = !vis; if (vis) e.style.transform = `translate(${(v3.x + 1) / 2 * W}px,${(1 - v3.y) / 2 * H}px) translate(-50%,-50%)`;
  });
}
const labelEls = LABELS.map((l) => { const e = document.createElement("div"); e.className = "tag"; e.style.color = l.c; e.textContent = l.t; $("#labels").appendChild(e); return e });

resize(); go("shop"); requestAnimationFrame(frame);
window.__step = () => step();
window.HEORYDER = { get S() { return S }, keys, go, P };
