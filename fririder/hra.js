/* Фрірайдер NY: Ловець багів — 3D-фрірайд по геометричних фігурах.
   Фізика двовимірна (два колеса + вершник, метод Верле), світ тривимірний (three.js).
   Режими: вільна їзда (медалі, привид рекорду), «Ловець багів» (тестування гри зі звітом), конструктор трас.
   Дані лише в браузері: localStorage "fririder-v1", траси для обміну — код у посиланні #t=…, Рюкзак 🎒. */
import * as THREE from "../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
import { Music } from "./muzyka.js?v=1";
import { SEG, MAPS, BUGS, DECOYS, SEV, GRADES, build, compileFn, encodeTrack, decodeTrack, clampSeg, hashTrack } from "./trasy.js?v=3";

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const KEY = "fririder-v1";
const COLS = ["#4cc9f0", "#ff7eb6", "#ffd166", "#06d6a0", "#f72585", "#ff6b00", "#ffffff", "#e63946"];
const FRAMES = {
  sport: { n: "Спорт", e: "⚡", d: "Швидка рама: розганяється найсильніше.", acc: 36, max: 19, lean: 7, grip: .55 },
  tryuk: { n: "Трюк", e: "🔺", d: "Легка трикутна рама: легко крутити в повітрі.", acc: 30, max: 16, lean: 10, grip: .55 },
  tank: { n: "Танк", e: "🧱", d: "Важка рама: чіпко тримає трасу, повільніше крутиться.", acc: 30, max: 16, lean: 5.5, grip: .8 },
};
const HELMETS = { klasyk: ["⛑️", "Класик"], santa: ["🎅", "Шапка Миколая"], kub: ["🟪", "Куб"], tetra: ["🔺", "Тетраедр"], tor: ["🍩", "Тор"], korona: ["👑", "Корона"] };
const DEF = { name: "Кібер-Сова", frame: "tryuk", cFrame: "#06d6a0", cRim: "#f72585", cSuit: "#e63946", cHelm: "#4cc9f0", helmet: "santa", cape: true, cCape: "#ffd166", cTrail: "#4cc9f0", sticker: null, lite: false, music: true, grade: "6-7", maps: {}, my: [], verified: {}, heat: {} };
let P = load();
function load() { try { return { ...DEF, ...(JSON.parse(localStorage.getItem(KEY) || "null") || {}) } } catch (e) { return { ...DEF } } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (e) { toast("Не вдалося зберегти: пам'ять браузера заповнена") } }
const golds = () => Object.values(P.maps).filter((m) => m.medal === 3).length;
let toastT = 0;
function toast(t) { const e = $("#toast"); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => e.hidden = true, 2600) }

/* ================= рендер ================= */
const host = $("#scene");
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
R.toneMapping = THREE.ACESFilmicToneMapping;
host.appendChild(R.domElement);
function applyLite() { R.setPixelRatio(P.lite ? 1 : Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = !P.lite; R.shadowMap.type = THREE.PCFSoftShadowMap; resize() }
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .1, flatShading: true, ...o });

let stickerTex = null;
function makeRider(p, o = {}) {
  const g = new THREE.Group(), wheels = [];
  const M = (c, x = {}) => { const m = mat(c, x); if (o.ghost) { m.transparent = true; m.opacity = .32; m.depthWrite = false } return m };
  const wheel = (x) => {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(new THREE.TorusGeometry(.5, .11, 8, 24), M(0x1b1b2b)));
    w.add(new THREE.Mesh(new THREE.TorusGeometry(.4, .04, 6, 24), M(p.cRim, { metalness: .6, emissive: p.cRim, emissiveIntensity: .35 })));
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.03, .8, .03), M(0xdddddd)); s.rotation.z = i * Math.PI / 6; w.add(s) }
    w.position.set(x, 0, 0); g.add(w); wheels.push(w);
  };
  wheel(-1.05); wheel(1.05);
  const V = (x, y) => new THREE.Vector3(x, y - .62, 0);
  const tube = (a, b, c, rad) => {
    const v = new THREE.Vector3().subVectors(b, a);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, v.length(), 8), M(c, { metalness: .5 }));
    m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); g.add(m);
  };
  const th = p.frame === "tank" ? .1 : p.frame === "tryuk" ? .055 : .07;
  const bb = V(0, .7), seat = V(-.35, 1.55), head = V(.75, 1.6);
  tube(V(-1.05, .62), bb, p.cFrame, th); tube(bb, seat, p.cFrame, th); tube(seat, head, p.cFrame, th); tube(bb, head, p.cFrame, th); tube(V(-1.05, .62), seat, p.cFrame, th);
  tube(head, V(1.05, .62), "#222", .08);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.1, 8), M(0x222222)); bar.rotation.x = Math.PI / 2; bar.position.copy(V(.62, 1.95)); g.add(bar);
  const body = new THREE.Group(); g.add(body);
  const suit = M(p.cSuit), skin = M(0xf1c7a0);
  const add = (geo, m, x, y, rz = 0, z = 0) => { const q = new THREE.Mesh(geo, m); q.position.copy(V(x, y)); q.position.z = z; q.rotation.z = rz; body.add(q); return q };
  add(new THREE.BoxGeometry(.5, .95, .55), suit, 0, 2.25, -.75);
  add(new THREE.BoxGeometry(.25, .8, .25), M(0x222244), -.05, 1.6, 1.1, .2);
  add(new THREE.BoxGeometry(.22, .75, .22), M(0x222244), .15, 1.05, -.2, .2);
  add(new THREE.BoxGeometry(.2, .85, .2), suit, .42, 2.2, -1.05, .28);
  add(new THREE.SphereGeometry(.28, 12, 10), skin, .5, 2.75);
  if (!o.noHelmet) {
    const hm = M(p.cHelm, { metalness: .3 }), dome = () => add(new THREE.SphereGeometry(.34, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.9), hm, .48, 2.8, -.35);
    if (p.helmet === "kub") add(new THREE.BoxGeometry(.6, .5, .6), hm, .48, 2.9, -.2);
    else if (p.helmet === "tetra") add(new THREE.ConeGeometry(.42, .7, 3), hm, .48, 3.05, -.3);
    else if (p.helmet === "tor") { dome(); const t = add(new THREE.TorusGeometry(.32, .08, 8, 20), M(p.cHelm, { emissive: p.cHelm, emissiveIntensity: .6 }), .45, 3.15, -.3); t.rotation.x = Math.PI / 2 }
    else if (p.helmet === "korona") { dome(); add(new THREE.CylinderGeometry(.3, .26, .28, 5, 1, true), M("#ffd166", { metalness: .8, roughness: .2, side: 2 }), .45, 3.15, -.3) }
    else if (p.helmet === "santa") { add(new THREE.CylinderGeometry(.33, .33, .14, 14), M(0xffffff), .48, 2.88, -.3); add(new THREE.ConeGeometry(.3, .7, 12), M("#e63946"), .32, 3.18, .55); add(new THREE.SphereGeometry(.1, 8, 6), M(0xffffff), .02, 3.4) }
    else dome();
  }
  add(new THREE.BoxGeometry(.25, .1, .55), M(0x112233, { metalness: .9, roughness: .1, emissive: 0x2266ff, emissiveIntensity: .4 }), .75, 2.78);
  if (p.cape) add(new THREE.ConeGeometry(.3, .8, 3), M(p.cCape), -.4, 2.35, 1.9);
  if (p.sticker && stickerTex && !o.ghost) {
    tube(V(-1.0, .62), V(-1.25, 2.9), "#ccc", .025);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), new THREE.MeshBasicMaterial({ map: stickerTex, transparent: true, side: THREE.DoubleSide }));
    fl.position.copy(V(-1.75, 2.55)); g.add(fl);
  }
  if (!o.ghost) g.traverse((m) => { if (m.isMesh) m.castShadow = true });
  g.userData = { wheels, body };
  return g;
}
function loadSticker() {
  if (!P.sticker) { stickerTex = null; return Promise.resolve() }
  return new Promise((res) => { new THREE.TextureLoader().load(P.sticker, (t) => { t.colorSpace = THREE.SRGBColorSpace; stickerTex = t; res() }, undefined, () => { stickerTex = null; res() }) });
}

/* ================= сцени ================= */
const game = new THREE.Scene(), shop = new THREE.Scene();
function lights(s, hemi) {
  s.add(new THREE.HemisphereLight(0xdfeeff, 0x4a3f8a, hemi));
  const sun = new THREE.DirectionalLight(0xfff3e0, 2.1); sun.position.set(-12, 20, 14); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, far: 80 });
  s.add(sun, sun.target); return sun;
}
const sun = lights(game, 1.15);
game.fog = new THREE.Fog(0x9fb4ee, 50, 140);
game.add(new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, fog: false, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: "varying vec3 p;void main(){vec3 d=normalize(p);float h=d.y;vec3 c=mix(vec3(1.,.8,.88),vec3(.16,.2,.55),smoothstep(-.05,.5,h));float s=fract(sin(dot(floor(d.xy*220.),vec2(12.9898,78.233)))*43758.5453);c+=step(.996,s)*smoothstep(.2,.5,h)*.9;gl_FragColor=vec4(c,1.);}"
})));
const groundM = new THREE.Mesh(new THREE.PlaneGeometry(900, 300), mat(0xeef3ff)); groundM.rotation.x = -Math.PI / 2; groundM.receiveShadow = true; game.add(groundM);
const decor = new THREE.Group(); game.add(decor);
function makeDecor(len) {
  decor.clear();
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cols = [0xff7eb6, 0xffd166, 0x8ef0c8, 0x7fd1ff, 0xb8a6ff];
  const n = Math.round((P.lite ? 14 : 40) * Math.max(1, len / 150));
  for (let i = 0; i < n; i++) {
    const x = -30 + (len + 60) * i / n + rnd() * 6, z = -24 - rnd() * 50;
    if (i % 3 === 0) { // ялинка з фігур
      const t = new THREE.Group(), gm = mat(0x1f8a5a);
      [[3, 3.4, 0], [2.4, 3, 2.2], [1.7, 2.6, 4.2]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), gm); c.position.y = y + h / 2; t.add(c) });
      const st = new THREE.Mesh(new THREE.OctahedronGeometry(.6), mat(0xffd166, { emissive: 0xffd166, emissiveIntensity: .9 })); st.position.y = 7.9; t.add(st);
      for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), mat(cols[k % 5], { emissive: cols[k % 5], emissiveIntensity: .7 })); const a = k * 1.7, r = 2.2 - (k % 3) * .5; b.position.set(Math.cos(a) * r, 1 + k * 1.05, Math.sin(a) * r); t.add(b) }
      const sc = 1 + rnd() * 1.2; t.scale.setScalar(sc); t.position.set(x, BOT, z); decor.add(t);
    } else {
      const k = i % 4, geo = [new THREE.IcosahedronGeometry(3 + rnd() * 3, 0), new THREE.BoxGeometry(5, 5, 5), new THREE.TorusGeometry(4, 1, 6, 12), new THREE.OctahedronGeometry(3.5)][k];
      const m = new THREE.Mesh(geo, mat(cols[i % 5])); m.position.set(x, BOT + 8 + rnd() * 14, z); m.rotation.set(rnd() * 3, rnd() * 3, 0); decor.add(m);
    }
  }
}
// сніг
const SN = 900, snowGeo = new THREE.BufferGeometry(), snowPos = new Float32Array(SN * 3);
for (let i = 0; i < SN; i++) { snowPos[i * 3] = Math.random() * 80 - 40; snowPos[i * 3 + 1] = Math.random() * 40 - 10; snowPos[i * 3 + 2] = Math.random() * 40 - 25 }
snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: .18, transparent: true, opacity: .9, depthWrite: false })); game.add(snow);
const world = new THREE.Group(); game.add(world);
const DEPTH = 3.2;
let BOT = -7;
const gcam = new THREE.PerspectiveCamera(42, 1, .1, 900);
lights(shop, 1.3);
const pod = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.3, .5, 6), mat(0x2b2160, { emissive: 0x3a0ca3, emissiveIntensity: .3 })); pod.position.y = -.25; pod.receiveShadow = true; shop.add(pod);
const podRing = new THREE.Mesh(new THREE.TorusGeometry(4.05, .06, 6, 6), new THREE.MeshBasicMaterial({ color: 0x00f0ff })); podRing.rotation.x = Math.PI / 2; podRing.rotation.z = Math.PI / 6; podRing.position.y = .02; shop.add(podRing);
const back = new THREE.Mesh(new THREE.IcosahedronGeometry(9, 0), mat(0x3a2f7a, { wireframe: true })); back.position.set(0, 3, -14); shop.add(back);
const spot = new THREE.SpotLight(0xff7eb6, 60, 30, .5, .6); spot.position.set(5, 9, 5); shop.add(spot);
const shopSnow = snow.clone(); shop.add(shopSnow);
const scam = new THREE.PerspectiveCamera(35, 1, .1, 200);
let shopRider = null;
function rebuildShop() { if (shopRider) shop.remove(shopRider); shopRider = makeRider(P); shopRider.position.y = .62; shop.add(shopRider) }

/* ================= траса ================= */
let T = null; // поточна траса: {def, B (побудова), segs, cells, shapeMeshes, labelEls, ...}
const GEOS = [() => new THREE.TetrahedronGeometry(.6), () => new THREE.OctahedronGeometry(.6), () => new THREE.BoxGeometry(.75, .75, .75), () => new THREE.IcosahedronGeometry(.6), () => new THREE.DodecahedronGeometry(.6)];
const SCOL = ["#ffd166", "#06d6a0", "#4cc9f0", "#f72585", "#ff7eb6"], SICON = ["▲", "◆", "■", "⬢", "⬟"];
const BCOL = [0xe63946, 0x06d6a0, 0xffd166, 0x4cc9f0, 0xff7eb6];
function makeBeetle(c) { // жучок-баг, якого ловлять у вільній їзді
  const g = new THREE.Group(), blk = mat(0x111122), sh = mat(c, { emissive: c, emissiveIntensity: .45 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), sh); body.scale.set(1, .8, .8); g.add(body);
  const belly = new THREE.Mesh(new THREE.CircleGeometry(.5, 16), blk); belly.rotation.x = Math.PI / 2; belly.scale.set(1, .8, 1); g.add(belly);
  const line = new THREE.Mesh(new THREE.BoxGeometry(.04, .42, .82), blk); line.position.y = .18; line.scale.y = .9; g.add(line);
  [[.18, .28, .2], [-.18, .28, .2], [.2, .22, -.22], [-.16, .2, -.24], [0, .38, .1]].forEach(([x, y, z]) => { const d = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), blk); d.position.set(z, y, x); g.add(d) });
  const head = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), blk); head.position.set(.5, .08, 0); g.add(head);
  [-1, 1].forEach((k) => { const a = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .4, 5), blk); a.position.set(.68, .26, k * .1); a.rotation.z = -.7; a.rotation.x = k * .3; g.add(a);
    const e = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: .6 })); e.position.set(.64, .14, k * .11); g.add(e) });
  for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .3, 4), blk); const k = i < 3 ? 1 : -1; l.position.set(-.25 + (i % 3) * .25, -.05, k * .4); l.rotation.x = k * .9; g.add(l) }
  g.scale.setScalar(1.25); return g;
}
function loadTrack(def, bugs) {
  world.clear(); $("#labels").innerHTML = "";
  const B = build(def); BOT = B.bottom;
  groundM.position.set(B.len / 2, BOT, 0); groundM.scale.x = Math.max(1, (B.len + 200) / 900); makeDecor(B.len);
  const sink = bugs.has("sink") ? pickSink(B) : -1;
  // меші
  B.pieces.forEach((p, i) => {
    const sh = new THREE.Shape(p.pts.map((a) => new THREE.Vector2(a[0], a[1])));
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: DEPTH, bevelEnabled: false }), mat(p.c));
    m.position.z = -DEPTH / 2; m.castShadow = m.receiveShadow = true; world.add(m);
    if (p.top) { // сніговий кожух
      const t = p.top, cap = [...t.map((q) => [q[0], q[1] + .02]), ...t.slice().reverse().map((q) => [q[0], q[1] - .28])];
      const cm = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(cap.map((a) => new THREE.Vector2(a[0], a[1]))), { depth: DEPTH + .12, bevelEnabled: false }), mat(0xffffff, { roughness: .9 }));
      cm.position.z = -DEPTH / 2 - .06; cm.receiveShadow = true; world.add(cm);
    }
  });
  // колізії: відрізки + кошики по x
  const { segs, cells, CS } = coll(B, sink);
  // фігури
  const beetles = RUN && RUN.mode !== "bug";
  const shapeMeshes = B.shapes.map((s, i) => {
    const g = new THREE.Group(), c = SCOL[i % 5];
    if (beetles) { g.add(makeBeetle(BCOL[i % BCOL.length])); g.userData.bug = 1 }
    else g.add(new THREE.Mesh(GEOS[i % 5](), mat(c, { emissive: c, emissiveIntensity: .8 })));
    const halo = new THREE.Mesh(new THREE.RingGeometry(.85, .95, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75, side: 2 })); g.add(halo);
    g.position.set(s.x, s.y, 0); world.add(g); return g;
  });
  // фініш з гірляндою
  const gate = new THREE.Group(), w = mat(0xffffff);
  const a = new THREE.Mesh(new THREE.BoxGeometry(.35, 5, .35), w); a.position.set(0, 2.5, -1.9); const b2 = a.clone(); b2.position.z = 1.9;
  gate.add(a, b2);
  for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.52, .45, .52), mat(i % 2 ? 0xffffff : 0x111111)); c.position.set(0, 4.78 + (i % 2 ? .45 : 0), -1.8 + i * .52); gate.add(c) }
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), mat(SCOL[i % 5], { emissive: SCOL[i % 5], emissiveIntensity: 1 })); l.position.set(.3, 4.3 - Math.sin(i / 8 * Math.PI) * .6, -1.9 + i * .475); gate.add(l) }
  gate.position.set(B.fin.x, B.fin.y, 0); gate.traverse((m) => m.castShadow = true); world.add(gate);
  // підписи (баг: одне число неправильне)
  let wrong = -1;
  if (bugs.has("label")) { const cand = B.labels.map((l, i) => l.num != null ? i : -1).filter((i) => i >= 0); wrong = cand[Math.floor(Math.random() * cand.length)] }
  const labelEls = B.labels.map((l, i) => {
    const e = document.createElement("div"); e.className = "tag";
    e.textContent = i === wrong ? l.t.replace(String(l.num).replace(".", ","), String(l.unit === "°" ? l.num + 15 : l.num + 2)) : l.t;
    $("#labels").appendChild(e); return e;
  });
  T = { def, B, segs, cells, CS, shapeMeshes, labelEls, gate, wrong };
}
function coll(B, sink) {
  const segs = [];
  B.pieces.forEach((p, i) => { const dy = i === sink ? -.4 : 0; p.pts.forEach((a, j) => { const b = p.pts[(j + 1) % p.pts.length]; segs.push([a[0], a[1] + dy, b[0], b[1] + dy]) }) });
  const cells = new Map(), CS = 4;
  segs.forEach((s) => { const a = Math.floor((Math.min(s[0], s[2]) - 1) / CS), b = Math.floor((Math.max(s[0], s[2]) + 1) / CS); for (let c = a; c <= b; c++) { if (!cells.has(c)) cells.set(c, []); cells.get(c).push(s) } });
  return { segs, cells, CS };
}
function pickSink(B) {
  const c = B.pieces.map((p, i) => p.top && !p.wall && p.top[0][0] > B.len * .25 && p.top[0][0] < B.len * .8 && (p.top[p.top.length - 1][0] - p.top[0][0]) >= 5 ? i : -1).filter((i) => i >= 0);
  return c.length ? c[Math.floor(Math.random() * c.length)] : -1;
}
function near(x) { return T.cells.get(Math.floor(x / T.CS)) || [] }

/* ================= фізика ================= */
const WR = .5, HR = .38, DT = 1 / 240;
let S = null, RUN = null; // RUN: {mode:"free"|"bug"|"test", def, mapIdx, bugs:Set, grade, pins:[]}
const keys = { gas: 0, brake: 0, left: 0, right: 0 };
const TRICK = { T: .9, LG: 4, KD: 4, VOLT: 1.9, REV: .4, TURN: .28, AF: .7 }; // диби, вольт, задній хід, розворот (як в Elasto Mania)
let gameRider = null, ghost = null, ghostData = null;
const trail = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.14 - i * .011, 8, 6), new THREE.MeshBasicMaterial({ color: P.cTrail, transparent: true, opacity: .85 - i * .08 })); game.add(m); return m });
function reset() {
  const F = FRAMES[P.frame], st = T.B.start;
  S = {
    F, t: 0, shown: 0, run: false, over: false, air: false, steps: 0, rec: [],
    pts: [{ x: st.x - 1.05, y: st.y + WR, px: st.x - 1.05, py: st.y + WR, s: 0, a: 0 },
      { x: st.x + 1.05, y: st.y + WR, px: st.x + 1.05, py: st.y + WR, s: 0, a: 0 },
      { x: st.x + .35, y: st.y + 2.6, px: st.x + .35, py: st.y + 2.6 }],
    got: T.B.shapes.map(() => false), hist: [],
    dir: 1, ry: 0, cam: 4, slope: 0, turn: null, volt: 0, pa: 0, spinA: 0, airT: 0, wh: 0, whShown: false,
  };
  S.L = [dist(S.pts[0], S.pts[1]), dist(S.pts[0], S.pts[2]), dist(S.pts[1], S.pts[2])];
  T.shapeMeshes.forEach((m) => m.visible = true);
  hud(); $("#msg").hidden = true; $("#tip").hidden = false; camSnap = true;
  if (ghost) ghost.visible = false;
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function closest(px, py, s) {
  const [x1, y1, x2, y2] = s, dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
  let t = l ? ((px - x1) * dx + (py - y1) * dy) / l : 0; t = Math.max(0, Math.min(1, t));
  return [x1 + t * dx, y1 + t * dy];
}
const bug = (id) => RUN && RUN.bugs.has(id);
function step() {
  const [r, f, h] = S.pts, F = S.F, dir = S.dir, D = dir > 0 ? r : f;
  const bl = dist(r, f) || 1, ux = (f.x - r.x) / bl, uy = (f.y - r.y) / bl, ang = Math.atan2(uy, ux);
  const vAlong = dir * ((r.x - r.px + f.x - f.px) * ux + (r.y - r.py + f.y - f.py) * uy) / 2 / DT;
  if (!keys.brake) S.rev = false;
  if (keys.gas || (keys.brake && bug("brake"))) D.s = dir * Math.min(F.max, dir * D.s + F.acc * DT);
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
  const om = (((ang - S.pa + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) / DT; S.pa = ang;
  let tq = lean * F.lean;
  if (lean && !S.air && lean * dir > 0) { // диби на місці: нахил назад тримає рівновагу
    const rel = lean * (ang - S.slope);
    tq = lean * F.lean * TRICK.LG * Math.max(-.8, Math.min(1, (TRICK.T - rel) / TRICK.T)) - TRICK.KD * om;
  }
  const back = dir * (ang - S.slope);
  if (!S.air && lean * dir <= 0 && back > TRICK.AF) { // антиперекид: газ на високих дибах не валить назад
    tq -= dir * F.lean * TRICK.LG * Math.min(1, (back - TRICK.AF) / .4); if (om * dir > 0) tq -= TRICK.KD * om;
  }
  const cx = (r.x + f.x + h.x) / 3, cy = (r.y + f.y + h.y) / 3;
  const g = bug("grav") && cx > T.B.len / 2 ? 9 : 20, vw = S.volt * TRICK.VOLT * F.lean / 7 * DT; S.volt = 0;
  for (const p of S.pts) {
    let vx = p.x - p.px, vy = p.y - p.py;
    if (tq) { vx += -(p.y - cy) * tq * DT * DT; vy += (p.x - cx) * tq * DT * DT }
    if (vw) { vx += -(p.y - cy) * vw; vy += (p.x - cx) * vw } // вольт: різкий поштовх
    vx *= .9995; vy *= .9995;
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy - g * DT * DT;
  }
  let tr = false, tf = false;
  for (let it = 0; it < 4; it++) {
    con(r, f, S.L[0]); con(r, h, S.L[1]); con(f, h, S.L[2]);
    tr = collideWheel(r, F.grip) || tr; tf = collideWheel(f, F.grip) || tf;
  }
  const wasAir = S.air; S.air = !(tr || tf);
  if (!S.air) { const w = tr && tf ? null : tr ? r : f; S.slope = w ? Math.atan2(-w.nx, w.ny) : ang }
  tricks(wasAir, dir > 0 ? tr : tf, dir > 0 ? tf : tr, om);
  for (const s of near(h.x)) { const [qx, qy] = closest(h.x, h.y, s); if ((h.x - qx) ** 2 + (h.y - qy) ** 2 < HR * HR) return crash("Вершник торкнувся траси головою.", h) }
  if (h.y < T.B.minY - 5 || r.y < T.B.minY - 5) return crash("Падіння в яму! Спробуй розігнатися сильніше.", r);
  const ws = bug("wheel") ? -1 : 1; for (const w of [r, f]) w.a -= ws * w.s * DT / WR;
  S.t += DT; if (!(bug("timer") && S.air)) S.shown += DT;
  if (++S.steps % 8 === 0) S.rec.push(+cx.toFixed(2), +((r.y + f.y) / 2).toFixed(2), +Math.atan2(f.y - r.y, f.x - r.x).toFixed(3));
  T.B.shapes.forEach((s, i) => {
    if (!S.got[i] && S.pts.some((p) => Math.hypot(p.x - s.x, p.y - s.y) < 1.4)) {
      S.got[i] = true; const first = S.got.filter(Boolean).length === 1;
      if (!(bug("keep") && first)) T.shapeMeshes[i].visible = false;
      const left = S.got.filter((g) => !g).length; Music.sfx("catch");
      flash(RUN.mode === "bug" ? "+ фігура" : left ? `🐞 +1 · ще ${left}` : "🐞 Усі баги спіймано! До фінішу 🏁"); hud();
    }
  });
  if (Math.abs(cx - T.B.fin.x) < 1.2) {
    if (S.got.every(Boolean)) return win();
    if (!S.warned) { S.warned = true; flash(RUN.mode === "bug" ? "Спершу збери всі фігури!" : "Фініш закрито: спершу злови всіх багів 🐞") }
  } else S.warned = false;
}
function tricks(wasAir, back, front, om) { // сальто і диби: похвала після трюку
  if (S.air) { S.airT += DT; S.spinA += om * DT; S.wh = 0; return }
  if (wasAir && S.airT > .3) { const n = Math.floor((Math.abs(S.spinA) + .5) / (2 * Math.PI)); if (n && RUN.mode !== "bug") { flash(n > 1 ? `🌀 Сальто ×${n}!` : "🌀 Сальто!"); Music.sfx("catch") } }
  S.airT = 0; S.spinA = 0;
  if (back && !front) { if ((S.wh += DT) > 1.2 && !S.whShown && RUN.mode !== "bug") { S.whShown = true; flash("🐎 Диби!") } }
  else if (back && front) { S.wh = 0; S.whShown = false }
}
function doTurn() { if (!S || S.over || S.turn) return; S.dir = -S.dir; S.rev = false; S.turn = { t: 0, a: S.L[1], b: S.L[2] }; startMove() }
function doVolt(k) { if (S && !S.over) S.volt += k === "left" ? 1 : -1 }
function con(a, b, L) { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6, k = (d - L) / d / 2; a.x += dx * k; a.y += dy * k; b.x -= dx * k; b.y -= dy * k }
function collideWheel(w, grip) {
  let hit = false;
  for (const s of near(w.x)) {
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

/* ================= гра: інтерфейс ================= */
const fmt = (t) => { if (t == null) return "—"; const m = Math.floor(t / 60), s = t - m * 60; return String(m).padStart(2, "0") + ":" + s.toFixed(1).padStart(4, "0") };
function hud() {
  if (!S) return;
  $("#hT").textContent = fmt(S.shown);
  let n = S.got.filter(Boolean).length; if (bug("count") && n > 0) n--;
  $("#hS").innerHTML = RUN.mode === "bug" ? T.B.shapes.map((s, i) => `<span style="color:${SCOL[i % 5]};opacity:${S.got[i] ? 1 : .3}">${SICON[i % 5]}</span>`).join("") + ` ${n}/${T.B.shapes.length}` : `🐞 ${n}/${T.B.shapes.length}`;
  const best = RUN.mode === "free" && RUN.mapIdx != null ? (P.maps[RUN.def.id] || {}).best : RUN.mode !== "bug" ? myBest() : null;
  $("#hB").textContent = fmt(best);
  $("#pinN").textContent = RUN.done ? Object.keys(RUN.done).filter((k) => RUN.items[k].real && RUN.done[k]).length : 0;
}
function myBest() { const h = hashTrack(RUN.def); return (P.verified[h] || {}).best }
let flashT = 0;
function flash(t) { const e = $("#flash"); e.textContent = t; e.hidden = false; clearTimeout(flashT); flashT = setTimeout(() => e.hidden = true, 1300) }
function crash(t, p) {
  S.over = true; keysOff();
  if (RUN.mode === "test") { const h = hashTrack(RUN.def), a = P.heat[h] || (P.heat[h] = []); a.push([+p.x.toFixed(1), +p.y.toFixed(1)]); if (a.length > 60) a.shift(); save() }
  Music.sfx("crash"); showMsg("💥 Ой!", esc(t), "crash");
}
function medalOf(def, t) { if (!def.gold) return 0; return t <= def.gold ? 3 : t <= def.silver ? 2 : 1 }
const MED = ["", "🥉 бронза", "🥈 срібло", "🥇 золото"];
function win() {
  S.over = true; keysOff(); Music.sfx("win");
  const t = S.shown, shownT = bug("finish") ? t + 5 : t;
  if (RUN.mode === "bug") { showMsg("🏁 Фініш!", `Час: <b>${fmt(shownT)}</b>.<br>Тепер заповни звіт тестувальника: що в цій збірці працювало не так?`, "bugfin"); return }
  let html = `Твій час: <b>${fmt(t)}</b>`, xpN = 0;
  if (RUN.mode === "free" && RUN.mapIdx != null) {
    const m = P.maps[RUN.def.id] || (P.maps[RUN.def.id] = {}), md = medalOf(RUN.def, t), rec = m.best == null || t < m.best;
    if (rec) { m.best = +t.toFixed(2); saveGhost(RUN.def.id) }
    const before = golds(); m.medal = Math.max(m.medal || 0, md); save();
    html += rec ? " — новий рекорд! 👻 Привид рекорду поїде з тобою наступного разу." : ` (рекорд ${fmt(m.best)})`;
    html += `<br>Медаль: <b>${MED[md]}</b>` + (md < 3 ? ` · золото до ${fmt(RUN.def.gold)}` : "");
    if (before < 3 && golds() >= 3) html += "<br>👑 Відкрито шолом «Корона»!";
    const nx = MAPS[RUN.mapIdx + 1]; if (nx && !m.done) html += `<br>🔓 Відкрито трасу ${RUN.mapIdx + 2}: «${esc(nx.n)}»`;
    m.done = 1; save(); RUN.next = nx ? RUN.mapIdx + 1 : null;
    if (window.TROF && MAPS.every((d) => P.maps[d.id] && P.maps[d.id].done)) setTimeout(() => TROF.award("fririder"), 2500);
    xpN = 5 * md;
    if (window.XP && xpN) { try { const r = XP.gain(`fririder:free:${RUN.def.id}:${md}`, xpN, "fririder"); if (r) html += `<br>⭐ +${xpN} XP` } catch (e) { } }
  } else {
    const h = hashTrack(RUN.def), v = P.verified[h] || (P.verified[h] = {});
    const rec = v.best == null || t < v.best; if (rec) v.best = +t.toFixed(2); v.ok = 1; save();
    html += rec ? " — новий рекорд цієї траси!" : ` (рекорд ${fmt(v.best)})`;
    if (RUN.mode === "test") html += "<br>✅ Траса пройдена автором: тепер нею можна поділитися.";
  }
  showMsg("🏁 Фініш!", html, "win");
}
function showMsg(h, t, kind) {
  $("#mH").textContent = h; $("#mT").innerHTML = t; $("#msg").hidden = false;
  $("#mAgain").hidden = kind === "bugfin"; $("#mReport").hidden = !(RUN.mode === "bug");
  $("#mBuild").hidden = RUN.mode !== "test"; $("#mSkr").hidden = kind !== "win";
  $("#mNext").hidden = !(kind === "win" && RUN.mode === "free" && RUN.next != null);
  (kind === "bugfin" ? $("#mReport") : $("#mAgain")).focus();
}
function keysOff() { for (const k in keys) keys[k] = 0; $$(".tb.on").forEach((b) => b.classList.remove("on")) }

/* привид рекорду */
function saveGhost(id) { try { localStorage.setItem("fririder-g-" + id, JSON.stringify(S.rec)) } catch (e) { } }
function loadGhost(id) { try { return JSON.parse(localStorage.getItem("fririder-g-" + id) || "null") } catch (e) { return null } }

/* ================= режими й екрани ================= */
let mode = "home";
function go(m) {
  mode = m; document.body.dataset.mode = m; keysOff(); const nx = document.querySelector(".skr-nx"); if (nx) nx.remove();
  if (m === "home" || m === "ed" || m === "maps") { if (m === "ed") drawEditor(); if (m === "maps") drawMaps(); if (m === "home") drawHome(); rebuildShop() }
  if (m === "build") drawBuild();
  Music.set(m === "game" && RUN ? (RUN.mode === "bug" ? "bugs" : "ride") : "menu");
  $("#scene").hidden = m === "build";
}
$$("[data-go]").forEach((b) => b.onclick = () => go(b.dataset.go));
$("#edPlay").onclick = () => { mapsMode = "free"; go("maps") };
$("#hFree").onclick = () => { mapsMode = "free"; go("maps") };
$("#hBug").onclick = () => { mapsMode = "bug"; go("maps") };
$("#lite").onchange = (e) => { P.lite = e.target.checked; save(); applyLite() };
function drawHome() { $("#lite").checked = P.lite; const n = Object.values(P.maps).filter((m) => m.best != null).length; $("#hProg").textContent = `Пройдено трас: ${n} з ${MAPS.length} · 🥇 ${golds()}` }

let mapsMode = "free", mapsTab = "maps";
function mapOpen(i) { return i === 0 || (P.maps[MAPS[i - 1].id] || {}).best != null }
function drawMaps() {
  $("#mapsH").textContent = mapsMode === "bug" ? "🐞 Ловець багів: обери трасу" : "🚲 Вільна їзда: обери трасу";
  $("#gradeRow").hidden = mapsMode !== "bug"; $("#mapTabs").hidden = mapsMode === "bug";
  $$("#gradeRow button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.g === P.grade)));
  $$("#mapTabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.t === mapsTab)));
  const tab = mapsMode === "bug" ? "maps" : mapsTab;
  if (tab === "maps") {
    $("#mapGrid").innerHTML = MAPS.map((m, i) => {
      const s = P.maps[m.id] || {}, bs = (s.bug || {})[P.grade];
      if (mapsMode !== "bug" && !mapOpen(i)) return `<button type="button" class="mc lock" data-lock="${i}"><span class="mn">🔒</span><b>${esc(m.n)}</b><small>${m.k} клас</small><span class="ms">злови всіх багів на трасі ${i}</span></button>`;
      return `<button type="button" class="mc" data-i="${i}"><span class="mn">${i + 1}</span><b>${esc(m.n)}</b><small>${m.k} клас</small>
        <span class="ms">${mapsMode === "bug" ? (bs != null ? "🐞 " + "⭐".repeat(bs) + "☆".repeat(3 - bs) : "🐞 ще не тестовано") : (s.best != null ? `${MED[s.medal || 1].split(" ")[0]} ${fmt(s.best)}` : "ще не пройдено")}</span></button>`;
    }).join("");
  } else {
    const my = P.my || [];
    $("#mapGrid").innerHTML = `<button type="button" class="mc new" data-new="1"><span class="mn">＋</span><b>Нова траса</b><small>у конструкторі</small></button>
      <button type="button" class="mc new" data-code="1"><span class="mn">🔑</span><b>Траса за кодом</b><small>від друга чи вчителя</small></button>
      <button type="button" class="mc new" data-skr="1"><span class="mn">🎒</span><b>З рюкзака</b><small>збережені траси</small></button>` +
      my.map((t, i) => { const v = P.verified[hashTrack(t)] || {}; return `<button type="button" class="mc" data-my="${i}"><span class="mn">🛠</span><b>${esc(t.n)}</b><small>${t.seg.length} відрізків</small><span class="ms">${v.best != null ? "⏱ " + fmt(v.best) : "ще не пройдено"}</span></button>` }).join("");
  }
}
$("#gradeRow").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P.grade = b.dataset.g; save(); drawMaps() };
$("#mapTabs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; mapsTab = b.dataset.t; drawMaps() };
$("#mapGrid").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.i != null) { const i = +b.dataset.i; mapsMode === "bug" ? startBug(i) : startRun({ mode: "free", def: MAPS[i], mapIdx: i }) }
  else if (b.dataset.lock != null) toast(`🔒 Спершу пройди трасу ${b.dataset.lock} і злови там усіх багів`)
  else if (b.dataset.my != null) { const t = P.my[+b.dataset.my]; openMyMenu(+b.dataset.my, t) }
  else if (b.dataset.new) { draft = { n: "Моя траса", seg: [{ t: "wave", L: 20, A: 1, k: 2, s: 1 }, { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4, s: 1 }, { t: "land", L: 10, h: 3 }] }; draftIdx = -1; sel = 0; saveDraft(); go("build") }
  else if (b.dataset.code) askCode();
  else if (b.dataset.skr) trackFromSkr();
};
function openMyMenu(i, t) {
  modal(`<h2>🛠 ${esc(t.n)}</h2><p>${t.seg.length} відрізків. Що робимо?</p><div class="row"><button class="btn" data-a="ride">▶ Їхати</button><button class="btn ghost" data-a="edit">✏️ Змінити</button><button class="btn ghost" data-a="del">🗑 Видалити</button></div>`, (a, close) => {
    if (a === "ride") { close(); startRun({ mode: "free", def: t }) }
    if (a === "edit") { close(); draft = JSON.parse(JSON.stringify(t)); draftIdx = i; sel = 0; saveDraft(); go("build") }
    if (a === "del") { if (confirm("Видалити трасу «" + t.n + "»?")) { P.my.splice(i, 1); save(); close(); drawMaps() } }
  });
}

/* ---- запуск заїзду ---- */
function startRun(o) {
  RUN = { pins: [], bugs: new Set(), ...o };
  loadTrack(RUN.def, RUN.bugs);
  if (gameRider) game.remove(gameRider);
  gameRider = makeRider(P, { noHelmet: bug("helmet") }); game.add(gameRider);
  let tc = P.cTrail; if (bug("trail")) tc = COLS.find((c) => c !== P.cTrail && c !== "#ffffff");
  trail.forEach((t) => t.material.color.set(tc));
  if (ghost) { game.remove(ghost); ghost = null } ghostData = null;
  if (RUN.mode === "free" && RUN.mapIdx != null) { ghostData = loadGhost(RUN.def.id); if (ghostData && ghostData.length > 6) { ghost = makeRider(P, { ghost: true }); game.add(ghost) } }
  $("#bugBar").hidden = RUN.mode !== "bug";
  $("#hSL").textContent = RUN.mode === "bug" ? "Фігури" : "Баги";
  $("#tipD").textContent = RUN.mode === "bug" ? "Не торкайся траси головою. Збери всі фігури, потім до фінішу 🏁" : "Не торкайся траси головою. Злови всіх багів 🐞 — тоді відкриється фініш 🏁";
  $("#runName").textContent = RUN.mode === "bug" ? `🐞 Тестова збірка · ${RUN.def.n}` : RUN.mode === "test" ? `🛠 Тест-драйв · ${RUN.def.n}` : RUN.def.n;
  go("game"); reset();
}
function startBug(i) {
  const G = GRADES[P.grade], def = MAPS[i];
  const pool = BUGS.filter((b) => b.need !== "label" || build(def).labels.some((l) => l.num != null)).sort(() => Math.random() - .5);
  const on = pool.slice(0, G.bugs), off = pool.slice(G.bugs, G.bugs + G.extra), dec = DECOYS.slice().sort(() => Math.random() - .5).slice(0, G.decoys);
  const items = [...on.map((b) => ({ ...b, real: true })), ...off.map((b) => ({ ...b, real: false })), ...dec.map((b) => ({ ...b, decoy: true }))].sort(() => Math.random() - .5);
  if (window.GL) GL.init({ id: "fririder", title: "Фрірайдер NY · Ловець багів", k: G.n, set: "Ловець багів", total: MAPS.length, unit: "трас" });
  modal(`<h2>🐞 Ти — тестувальник гри</h2><p>Розробники зібрали нову версію траси «${esc(def.n)}», але в ній є <b>баги</b>. Проїдь трасу (можна кілька разів) і уважно дивись: що працює не так, як мало б?</p>
    <ul class="ul"><li>Помітив щось дивне? Тисни <b>🐞 Баг!</b> (або клавішу B). Гра стане на паузу, ти назвеш баг, і розробники <b>одразу його виправлять</b>. Далі можна їхати або почати трасу заново.</li><li>Хибна тривога (назвав те, що не є багом) — мінус бал.</li><li>Після фінішу або кнопкою <b>📋 Звіт</b> заповниш звіт тестувальника.</li><li>Обережно: деякі дивні речі — не баги, а правила гри.</li></ul>
    <div class="row"><button class="btn" data-a="go">Почати тест ▶</button></div>`, (a, close) => { close(); startRun({ mode: "bug", def, mapIdx: i, bugs: new Set(on.map((b) => b.id)), items, grade: P.grade }) });
}

/* ---- звіт тестувальника ---- */
function openReport() {
  if (!RUN || RUN.mode !== "bug") return; keysOff(); S.over = true; $("#msg").hidden = true;
  const G = GRADES[RUN.grade];
  const D = RUN.done || {}, pins = Object.keys(D).length ? "Те, що ти вже назвав під час їзди, позначено 🔒." : "";
  modal(`<h2>📋 Звіт тестувальника</h2><p>Познач усе, що в цій збірці <b>було багом</b>. ${pins}</p>
    <div id="rList">${RUN.items.map((it, i) => `<div class="ri${D[i] ? " on lk" : ""}" data-i="${i}"><button type="button" class="rb" aria-pressed="${!!D[i]}"${D[i] ? " disabled" : ""}>${D[i] ? "🔒 Баг" : "🐞 Баг"}</button><span>${esc(it.n)}${D[i] && it.real && !RUN.bugs.has(it.id) ? " <small>🔧 виправлено</small>" : ""}</span>${G.sev ? `<div class="sv"${D[i] ? "" : " hidden"}>${[3, 2, 1].map((v) => `<button type="button" data-v="${v}" aria-pressed="${D[i] && D[i].sev === v}"${D[i] ? " disabled" : ""}>${SEV[v]}</button>`).join("")}</div>` : ""}</div>`).join("")}</div>
    ${G.report ? `<h3>Опиши один баг повністю</h3><label>Кроки: що ти робив<textarea id="rp1" rows="2" maxlength="300"></textarea></label><label>Очікувано: як мало бути<textarea id="rp2" rows="2" maxlength="300"></textarea></label><label>Фактично: що сталося<textarea id="rp3" rows="2" maxlength="300"></textarea></label>` : ""}
    <div class="row"><button class="btn" data-a="send">Перевірити звіт ✓</button><button class="btn ghost" data-a="back">↩ Ще поїздити</button></div>`, (a, close, box) => {
    if (a === "back") { close(); reset(); return }
    if (a === "send") { const res = grade(box, G); close(); showResult(res) }
  }, (box) => {
    box.querySelector("#rList").onclick = (e) => {
      const ri = e.target.closest(".ri"); if (!ri || ri.classList.contains("lk")) return;
      if (e.target.closest(".rb")) { const b = ri.querySelector(".rb"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); ri.classList.toggle("on", on); const sv = ri.querySelector(".sv"); if (sv) sv.hidden = !on }
      const v = e.target.closest("[data-v]"); if (v) ri.querySelectorAll("[data-v]").forEach((x) => x.setAttribute("aria-pressed", String(x === v)));
    };
  });
}
function grade(box, G) {
  let score = 0, max = 0, found = 0, missed = 0, fals = 0; const rows = [];
  RUN.items.forEach((it, i) => {
    const ri = box.querySelector(`.ri[data-i="${i}"]`), on = ri.classList.contains("on"), sv = ri.querySelector("[data-v][aria-pressed=true]"), sev = sv ? +sv.dataset.v : 0;
    if (it.real) { max += 2 + (G.sev ? 1 : 0); }
    let v;
    if (it.real && on) { score += 2; found++; let sOk = null; if (G.sev) { sOk = sev === it.sev; if (sOk) score += 1 } v = { c: "ok", t: "✅ Знайшов", s: sOk }; }
    else if (it.real) { missed++; v = { c: "bad", t: "❌ Пропустив" } }
    else if (on) { score -= 1; fals++; v = { c: "warn", t: it.decoy ? "⚠️ Це не баг" : "⚠️ Цього бага не було" } }
    else v = { c: "fine", t: "✔ Правильно не позначив" };
    rows.push({ it, v, sev });
  });
  let txt = null;
  if (G.report) { const f = ["#rp1", "#rp2", "#rp3"].map((s) => box.querySelector(s).value.trim()); max += 2; if (f.every((x) => x.length >= 8)) score += 2; txt = f }
  score = Math.max(0, score); const pct = max ? score / max : 0, stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .4 ? 1 : 0;
  return { rows, score, max, pct, stars, found, missed, fals, txt, total: RUN.items.filter((x) => x.real).length };
}
function showResult(r) {
  const m = P.maps[RUN.def.id] || (P.maps[RUN.def.id] = {}), b = m.bug || (m.bug = {}); b[RUN.grade] = Math.max(b[RUN.grade] || 0, r.stars); save();
  if (window.GL) GL.lv(RUN.mapIdx, { ok: r.pct >= .5, s: Math.max(1, r.stars), e: r.missed + r.fals, why: r.missed ? "пропущені баги" : r.fals ? "хибні тривоги" : null });
  const G = GRADES[RUN.grade];
  modal(`<h2>${r.stars ? "⭐".repeat(r.stars) : "🐞"} Результат тестування</h2>
    <p class="big2">Знайдено багів: <b>${r.found} з ${r.total}</b> · хибних тривог: <b>${r.fals}</b> · бали: <b>${r.score} з ${r.max}</b></p>
    <div class="res">${r.rows.map(({ it, v, sev }) => `<div class="rr ${v.c}"><b>${v.t}</b><span>${esc(it.n)}</span>${it.real || it.decoy ? `<small>${esc(it.why)}${G.sev && it.real ? ` Серйозність: ${SEV[it.sev]}${v.s === false ? ` (ти вказав: ${sev ? SEV[sev] : "нічого"})` : ""}.` : ""}</small>` : ""}</div>`).join("")}</div>
    ${r.txt ? `<p class="mut2">Повний опис бага ${r.txt.every((x) => x.length >= 8) ? "заповнено ✅ — учитель перевірить його зміст." : "не заповнено: напиши кроки, очікуване й фактичне."}</p>` : ""}
    <div class="row"><button class="btn" data-a="again">🔁 Нова збірка</button>${window.GL ? '<button class="btn ghost" data-a="send">📤 Вчителю</button>' : ""}<button class="btn ghost" data-a="maps">До трас</button></div>
    <div class="next"><div class="lbl">✨ Що далі?</div><a href="#" data-a="build">🛠 Збудуй свою трасу й дай другу протестувати</a></div>`, (a, close) => {
    if (a === "again") { close(); startBug(RUN.mapIdx) }
    if (a === "send") { GL.open() }
    if (a === "maps") { close(); go("maps") }
    if (a === "build") { close(); go("build") }
  });
}

/* ---- універсальне вікно ---- */
function modal(html, onAct, onOpen) {
  const ov = document.createElement("div"); ov.className = "ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
  ov.innerHTML = `<div class="card2">${html}<button type="button" class="x" aria-label="Закрити">✕</button></div>`; document.body.appendChild(ov);
  const box = ov.firstElementChild, close = () => { ov.remove(); document.removeEventListener("keydown", escK) };
  function escK(e) { if (e.key === "Escape") close() } document.addEventListener("keydown", escK);
  ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest(".x")) return close(); const a = e.target.closest("[data-a]"); if (a) { e.preventDefault(); onAct && onAct(a.dataset.a, close, box) } });
  onOpen && onOpen(box); const f = box.querySelector(".btn,button"); f && f.focus();
  return { box, close };
}

/* ---- кнопки гри ---- */
$("#mAgain").onclick = () => reset();
$("#mNext").onclick = () => { const i = RUN.next; if (i != null) startRun({ mode: "free", def: MAPS[i], mapIdx: i }) };
$("#mReport").onclick = () => openReport();
$("#mBuild").onclick = () => go("build");
$("#mSkr").onclick = () => skrRider();
$("#mMaps").onclick = () => RUN.mode === "test" ? go("build") : go("maps");
$("#again").onclick = () => reset();
$("#toMaps").onclick = () => RUN.mode === "test" ? go("build") : go("maps");
$("#pin").onclick = () => catchBug();
/* 🐞 Баг! — пауза, учень називає баг, і якщо він справжній, баг одразу виправляється */
function fixBug(id) {
  RUN.bugs.delete(id);
  if (id === "sink") Object.assign(T, coll(T.B, -1));
  if (id === "label" && T.wrong >= 0) T.labelEls[T.wrong].textContent = T.B.labels[T.wrong].t;
  if (id === "helmet") { game.remove(gameRider); gameRider = makeRider(P); game.add(gameRider) }
  if (id === "trail") trail.forEach((t) => t.material.color.set(P.cTrail));
  if (id === "keep") T.shapeMeshes.forEach((m, i) => { if (S.got[i]) m.visible = false });
  if (id === "timer") S.shown = S.t;
}
function catchBug() {
  if (!S || !RUN || RUN.mode !== "bug" || S.over) return;
  keysOff(); S.paused = true; RUN.done = RUN.done || {};
  const G = GRADES[RUN.grade], left = RUN.items.map((it, i) => [it, i]).filter(([it, i]) => !RUN.done[i]);
  modal(`<h2>⏸ 🐞 Що працює не так?</h2><p>Гру зупинено. Вибери баг, який ти щойно помітив. Якщо це справжній баг, розробники його <b>одразу виправлять</b>.</p>
    <div id="cList">${left.map(([it, i]) => `<button type="button" class="ci" data-i="${i}">${esc(it.n)}</button>`).join("")}</div>
    ${G.sev ? `<div id="cSev" hidden><p class="desc">Наскільки він серйозний?</p><div class="row">${[3, 2, 1].map((v) => `<button type="button" class="btn ghost" data-v="${v}" aria-pressed="false">${SEV[v]}</button>`).join("")}</div></div>` : ""}
    <div class="row"><button class="btn" data-a="fix" disabled>🔧 Виправити</button><button class="btn ghost" data-a="cancel">▶ Назад у гру</button></div>`, (a, close, box) => {
    if (a === "cancel") { close(); S.paused = false; return }
    if (a !== "fix") return;
    const sel = box.querySelector(".ci[aria-pressed=true]"); if (!sel) return;
    const sv = box.querySelector("[data-v][aria-pressed=true]"); if (G.sev && !sv) return toast("Вибери, наскільки баг серйозний");
    const i = +sel.dataset.i, it = RUN.items[i], sev = sv ? +sv.dataset.v : 0; RUN.done[i] = { sev };
    let h, t;
    if (it.real && RUN.bugs.has(it.id)) { fixBug(it.id); h = "🔧 Баг виправлено!"; t = `✅ ${esc(it.why)}${G.sev ? `<br>Серйозність: <b>${SEV[it.sev]}</b>${sev === it.sev ? " — ти оцінив правильно 👍" : ` (ти вказав: ${SEV[sev]})`}` : ""}`; Music.sfx("win") }
    else if (it.decoy) { h = "⚠️ Це не баг"; t = esc(it.why) + "<br>Хибна тривога: у звіті це мінус бал."; Music.sfx("crash") }
    else { h = "⚠️ Такого бага тут немає"; t = "У цій збірці це працює правильно. Хибна тривога: у звіті це мінус бал."; Music.sfx("crash") }
    const fixed = Object.keys(RUN.done).filter((k) => RUN.items[k].real).length;
    box.innerHTML = `<h2>${h}</h2><p>${t}</p><p class="desc">Виправлено багів: <b>${fixed}</b>. Шукай далі!</p><div class="row"><button class="btn" data-a="go">▶ Продовжити</button><button class="btn ghost" data-a="restart">↻ Рестарт траси</button></div>`;
    box.querySelector("[data-a=go]").focus(); hud();
    box.onclick = (e) => { const b = e.target.closest("[data-a]"); if (!b) return; close(); S.paused = false; if (b.dataset.a === "restart") reset() };
  }, (box) => {
    box.querySelector("#cList").onclick = (e) => { const b = e.target.closest(".ci"); if (!b) return; box.querySelectorAll(".ci").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); const sv = box.querySelector("#cSev"); if (sv) sv.hidden = false; box.querySelector("[data-a=fix]").disabled = false };
    const sv = box.querySelector("#cSev"); if (sv) sv.onclick = (e) => { const v = e.target.closest("[data-v]"); if (v) sv.querySelectorAll("[data-v]").forEach((x) => x.setAttribute("aria-pressed", String(x === v))) };
  });
}
$("#report").onclick = () => openReport();
const KM = { ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
addEventListener("keydown", (e) => {
  if (mode !== "game" || /INPUT|TEXTAREA/.test(e.target.tagName) || document.querySelector(".ov")) return;
  if (KM[e.code]) { e.preventDefault(); if (!S.over) { const k = KM[e.code]; if (!e.repeat && !keys[k] && (k === "left" || k === "right")) doVolt(k); keys[k] = 1; startMove() } }
  if (e.code === "KeyR" || (e.code === "Space" && S.over)) { e.preventDefault(); reset() }
  else if (e.code === "Space") { e.preventDefault(); if (!e.repeat) doTurn() }
  if (e.code === "KeyB" && RUN.mode === "bug") catchBug();
  if (e.code === "Escape") $("#toMaps").click();
});
addEventListener("keyup", (e) => { if (KM[e.code]) keys[KM[e.code]] = 0 });
addEventListener("blur", keysOff);
$$(".tb").forEach((b) => {
  const k = b.dataset.k;
  if (k === "turn") { b.addEventListener("pointerdown", (e) => { e.preventDefault(); doTurn() }); b.addEventListener("contextmenu", (e) => e.preventDefault()); return }
  const on = (e) => { e.preventDefault(); if (S.over) return; if ((k === "left" || k === "right") && !keys[k]) doVolt(k); keys[k] = 1; b.classList.add("on"); startMove() };
  const off = (e) => { e.preventDefault(); keys[k] = 0; b.classList.remove("on") };
  b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off); b.addEventListener("pointerleave", off);
  b.addEventListener("contextmenu", (e) => e.preventDefault());
});
function startMove() { if (!S.run) { S.run = true; $("#tip").hidden = true; if (ghost) ghost.visible = true } }

/* ================= редактор ровериста ================= */
function stats() { const F = FRAMES[P.frame]; return [["Швидкість", F.acc / 36, "#ffd166"], ["Контроль у повітрі", F.lean / 10, "#06d6a0"], ["Зчеплення", F.grip / .8, "#4cc9f0"]] }
function sw(id, key) {
  $(id).innerHTML = COLS.map((c) => `<button type="button" class="sw${P[key] === c ? " a" : ""}" style="background:${c}" data-c="${c}" aria-label="Колір ${c}" aria-pressed="${P[key] === c}"></button>`).join("");
  $(id).onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P[key] = b.dataset.c; save(); drawEditor() };
}
function drawEditor() {
  $("#nm").value = P.name;
  $("#frm").innerHTML = Object.entries(FRAMES).map(([k, f]) => `<button type="button" class="tile${P.frame === k ? " sel" : ""}" data-k="${k}" aria-pressed="${P.frame === k}"><span>${f.e}</span><small>${f.n}</small></button>`).join("");
  $("#frmD").textContent = FRAMES[P.frame].d;
  $("#hel").innerHTML = Object.entries(HELMETS).map(([k, [e, n]]) => { const lock = k === "korona" && golds() < 3; return `<button type="button" class="tile${P.helmet === k ? " sel" : ""}${lock ? " lock" : ""}" data-k="${k}" ${lock ? "disabled" : ""} aria-pressed="${P.helmet === k}"><span>${lock ? "🔒" : e}</span><small>${lock ? "3 золоті медалі" : n}</small></button>` }).join("");
  sw("#cF", "cFrame"); sw("#cR", "cRim"); sw("#cS", "cSuit"); sw("#cH", "cHelm"); sw("#cC", "cCape"); sw("#cT", "cTrail");
  $("#cape").checked = P.cape;
  $("#stk").innerHTML = P.sticker ? `<img src="${P.sticker}" alt="Наліпка"><button type="button" class="btn ghost sm" id="stkDel">Прибрати</button>` : `<span class="desc">Візьми свого героя з рюкзака 🎒 — він стане прапорцем на ровері.</span>`;
  const d = $("#stkDel"); if (d) d.onclick = () => { P.sticker = null; save(); loadSticker().then(drawEditor) };
  $("#st").innerHTML = stats().map(([n, v, c]) => `<div class="lbl">${n}</div><div class="bar"><div style="width:${Math.round(v * 100)}%;background:${c}"></div></div>`).join("");
  rebuildShop();
}
$("#frm").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P.frame = b.dataset.k; save(); drawEditor() };
$("#hel").onclick = (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; P.helmet = b.dataset.k; save(); drawEditor() };
$("#cape").onchange = (e) => { P.cape = e.target.checked; save(); drawEditor() };
$("#nm").oninput = (e) => { P.name = e.target.value.slice(0, 16); save() };
$("#tabs").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#tabs button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
  $$(".pane").forEach((p) => p.hidden = p.id !== b.dataset.p);
};
$("#rnd").onclick = () => {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  Object.assign(P, { frame: pick(Object.keys(FRAMES)), cFrame: pick(COLS), cRim: pick(COLS), cSuit: pick(COLS), cHelm: pick(COLS), cCape: pick(COLS), cTrail: pick(COLS), cape: Math.random() < .6, helmet: pick(Object.keys(HELMETS).filter((k) => k !== "korona" || golds() >= 3)) });
  save(); drawEditor();
};

/* ================= Рюкзак 🎒 ================= */
function riderShot() {
  const bg = shop.background; shop.background = null; pod.visible = podRing.visible = back.visible = shopSnow.visible = false;
  const w = R.domElement.width, h = R.domElement.height; scam.position.set(1.2, 2.6, 8.5); scam.lookAt(0, 1.3, 0);
  R.setClearColor(0x000000, 0); R.render(shop, scam);
  const s = Math.min(w, h), c = document.createElement("canvas"); c.width = c.height = 512;
  c.getContext("2d").drawImage(R.domElement, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 512, 512);
  shop.background = bg; pod.visible = podRing.visible = back.visible = shopSnow.visible = true;
  return c;
}
function skrRider() { if (!window.SKR) return toast("Рюкзак ще завантажується"); SKR.putDialog({ img: riderShot(), name: P.name, from: "fririder", kinds: ["hero"], kind: "hero", clean: false }).then((id) => { if (id) { toast("🎒 Роверист у рюкзаку!"); window.XP && XP.gain("fririder:skr", 5, "fririder") } }) }
async function stickerFrom(r) {
  const u = await SKR.url(r.id); if (!u) return toast("Не вдалося відкрити цей малюнок");
  const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 128; const k = Math.min(128 / img.width, 128 / img.height); c.getContext("2d").drawImage(img, (128 - img.width * k) / 2, (128 - img.height * k) / 2, img.width * k, img.height * k); P.sticker = c.toDataURL("image/png"); save(); loadSticker().then(() => { drawEditor(); toast("✨ «" + String(r.name || "Герой").slice(0, 20) + "» тепер прапорець на ровері!") }) }; img.src = u;
}
$("#skrEd").onclick = () => {
  if (!window.SKR) return toast("Рюкзак ще завантажується");
  SKR.menu({ env: "fririder", title: "Фрірайдер NY", put: () => riderShot(), putKinds: ["hero"], putName: P.name, take: { kinds: ["hero", "item"], title: "🎒 Хто стане прапорцем на ровері?", fn: (r) => setTimeout(() => stickerFrom(r), 60) } });
};
$("#stkTake").onclick = () => { if (!window.SKR) return toast("Рюкзак ще завантажується"); SKR.pick({ kinds: ["hero", "item"], title: "🎒 Хто стане прапорцем на ровері?" }).then((r) => r && stickerFrom(r)) };
async function trackFromSkr() {
  if (!window.SKR) return toast("Рюкзак ще завантажується");
  const r = await SKR.pick({ kinds: ["game"], ext: ".fririder", title: "🎒 Відкрити трасу" }); if (!r) return;
  const full = await SKR.get(r.id); const txt = full && (full.file || full.blob) ? await (full.file || full.blob).text() : null;
  let t = null; try { const o = JSON.parse(txt); t = decodeTrack(encodeTrack(o)) } catch (e) { }
  if (!t) return toast("Це не траса Фрірайдера");
  addMy(t); toast("🎒 Трасу «" + t.n + "» додано в «Мої траси»"); drawMaps();
}
function addMy(t) { P.my = P.my || []; const h = hashTrack(t); if (!P.my.some((x) => hashTrack(x) === h)) { P.my.unshift(t); P.my = P.my.slice(0, 30); save() } }
function askCode() {
  modal(`<h2>🔑 Траса за кодом</h2><p>Встав код або посилання, яке надіслав друг чи вчитель.</p><textarea id="codeIn" rows="3" placeholder="Код траси"></textarea><div class="row"><button class="btn" data-a="ok">Відкрити</button></div>`, (a, close, box) => {
    const v = box.querySelector("#codeIn").value.trim(), code = (v.match(/#t=([\w-]+)/) || [, v])[1], t = decodeTrack(code);
    if (!t) { toast("Код не підходить. Перевір, чи скопійовано весь."); return }
    close(); addMy(t); startRun({ mode: "free", def: t });
  });
}

/* ================= конструктор трас ================= */
let draft = null, draftIdx = -1, sel = 0;
function loadDraft() { try { draft = JSON.parse(localStorage.getItem("fririder-draft") || "null") } catch (e) { } if (!draft || !Array.isArray(draft.seg)) draft = { n: "Моя траса", seg: [{ t: "wave", L: 20, A: 1, k: 2, s: 1 }, { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4, s: 1 }, { t: "land", L: 10, h: 3 }] } }
function saveDraft() { try { localStorage.setItem("fririder-draft", JSON.stringify(draft)) } catch (e) { } }
const fmtN = (v) => String(+(+v).toFixed(2)).replace(".", ",");
function segCode(s) {
  const d = SEG[s.t], args = s.t === "fn" ? `y = ${s.e}; ` + d.p.map(([k, n]) => `${n.split(",")[0]} ${fmtN(s[k])}`).join(", ") : d.p.map(([k, n]) => `${n.split(",")[0]} ${fmtN(s[k])}`).join(", ");
  return `${s.rep > 1 ? `<i>повтори ${s.rep}:</i> ` : ""}<b>${d.n.toLowerCase()}</b>(${esc(args)})${s.s ? " 🐞" : ""}`;
}
function drawBuild() {
  if (!draft) loadDraft();
  if (sel >= draft.seg.length) sel = draft.seg.length - 1;
  $("#bName").value = draft.n;
  $("#pal").innerHTML = Object.entries(SEG).map(([k, d]) => `<button type="button" data-t="${k}"><span>${d.e}</span>${d.n}</button>`).join("");
  $("#code").innerHTML = `<div class="cl fixed">0. <b>старт</b>(рівно 12 м)</div>` + draft.seg.map((s, i) => `<button type="button" class="cl${i === sel ? " sel" : ""}" data-i="${i}">${i + 1}. ${segCode(s)}</button>`).join("") + `<div class="cl fixed">${draft.seg.length + 1}. <b>фініш</b>(рівно 16 м)</div>`;
  drawParams(); drawPreview();
  const B = build(draft), h = hashTrack(draft), v = P.verified[h];
  $("#bStat").innerHTML = `Довжина ${Math.round(B.len)} м · багів 🐞 ${B.shapes.length} · відрізків ${draft.seg.length} з 40 · ${v && v.ok ? `<span class="okt">✅ пройдена автором (${fmt(v.best)})</span>` : `<span class="wt">⚠ ще не пройдена — зроби тест-драйв</span>`}`;
}
function drawParams() {
  const s = draft.seg[sel], box = $("#prm");
  if (!s) { box.innerHTML = `<p class="desc">Додай відрізок із палітри.</p>`; return }
  const d = SEG[s.t];
  box.innerHTML = `<div class="ph"><b>${d.e} ${sel + 1}. ${d.n}</b><span><button type="button" data-m="up" aria-label="Вище">↑</button><button type="button" data-m="dn" aria-label="Нижче">↓</button><button type="button" data-m="dup" aria-label="Копія">⧉</button><button type="button" data-m="del" aria-label="Видалити">🗑</button></span></div>` +
    (s.t === "fn" ? `<label class="pl">y = <input id="fnE" value="${esc(s.e)}" maxlength="60" autocomplete="off" spellcheck="false"></label><p class="desc" id="fnM">Можна: x, числа, + − * / ^ ( ), sin, cos, abs, sqrt. Приклад: 0.5*sin(x), 0.02*x^2</p>` : "") +
    d.p.map(([k, n, mn, mx, st]) => `<label class="pl"><span>${n}</span><input type="range" min="${mn}" max="${mx}" step="${st}" value="${s[k]}" data-k="${k}"><output>${fmtN(s[k])}</output></label>`).join("") +
    `<label class="pl"><span>повторити разів (цикл)</span><input type="range" min="1" max="10" step="1" value="${s.rep || 1}" data-k="rep"><output>${s.rep || 1}</output></label>
     <label class="chk"><input type="checkbox" id="segS" ${s.s ? "checked" : ""}> 🐞 Баг для ловлі над цим відрізком</label>`;
}
$("#prm").addEventListener("input", (e) => {
  const s = draft.seg[sel]; if (!s) return;
  if (e.target.dataset.k) { const k = e.target.dataset.k, v = +e.target.value; if (k === "rep") { if (v > 1) s.rep = v; else delete s.rep } else s[k] = v; e.target.nextElementSibling.textContent = fmtN(v) }
  if (e.target.id === "fnE") { const ok = !!compileFn(e.target.value); e.target.classList.toggle("bad", !ok); $("#fnM").textContent = ok ? "Формула працює ✅" : "Не розумію формулу. Можна: x, числа, + − * / ^ ( ), sin, cos, abs, sqrt."; if (ok) s.e = e.target.value.trim() }
  if (e.target.id === "segS") { if (e.target.checked) s.s = 1; else delete s.s }
  saveDraft(); refreshBuild();
});
let rbT = 0;
function refreshBuild() { clearTimeout(rbT); rbT = setTimeout(() => { const keep = document.activeElement && document.activeElement.closest("#prm"); const f = keep ? (document.activeElement.dataset.k || document.activeElement.id) : null; const c = $("#code"); c.innerHTML = `<div class="cl fixed">0. <b>старт</b>(рівно 12 м)</div>` + draft.seg.map((s, i) => `<button type="button" class="cl${i === sel ? " sel" : ""}" data-i="${i}">${i + 1}. ${segCode(s)}</button>`).join("") + `<div class="cl fixed">${draft.seg.length + 1}. <b>фініш</b>(рівно 16 м)</div>`; drawPreview(); const B = build(draft), v = P.verified[hashTrack(draft)]; $("#bStat").innerHTML = `Довжина ${Math.round(B.len)} м · багів 🐞 ${B.shapes.length} · відрізків ${draft.seg.length} з 40 · ${v && v.ok ? `<span class="okt">✅ пройдена автором (${fmt(v.best)})</span>` : `<span class="wt">⚠ ще не пройдена — зроби тест-драйв</span>`}` }, 60) }
$("#prm").addEventListener("click", (e) => {
  const b = e.target.closest("[data-m]"); if (!b) return; const m = b.dataset.m, a = draft.seg;
  if (m === "up" && sel > 0) { [a[sel - 1], a[sel]] = [a[sel], a[sel - 1]]; sel-- }
  if (m === "dn" && sel < a.length - 1) { [a[sel + 1], a[sel]] = [a[sel], a[sel + 1]]; sel++ }
  if (m === "dup" && a.length < 40) { a.splice(sel + 1, 0, JSON.parse(JSON.stringify(a[sel]))); sel++ }
  if (m === "del") { a.splice(sel, 1); sel = Math.max(0, sel - 1) }
  saveDraft(); drawBuild();
});
$("#pal").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return; if (draft.seg.length >= 40) return toast("Максимум 40 відрізків");
  const d = SEG[b.dataset.t], s = { t: b.dataset.t }; d.p.forEach(([k, , , , , def]) => s[k] = def); if (b.dataset.t === "fn") s.e = d.ex;
  draft.seg.splice(sel + 1, 0, s); sel = Math.min(sel + 1, draft.seg.length - 1); saveDraft(); drawBuild();
};
$("#code").onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; sel = +b.dataset.i; drawBuild() };
$("#bName").oninput = (e) => { draft.n = e.target.value.slice(0, 30) || "Моя траса"; saveDraft() };
$("#prev").onclick = (e) => { const t = e.target.closest("[data-si]"); if (!t) return; sel = +t.dataset.si; drawBuild() };
function drawPreview() {
  const B = build(draft), pad = 2, x0 = -4, x1 = B.len + 4; let y0 = B.minY - 2, y1 = -Infinity;
  B.pieces.forEach((p) => p.pts.forEach((q) => { if (q[1] < 30) y1 = Math.max(y1, q[1]) })); B.shapes.forEach((s) => y1 = Math.max(y1, s.y + 1)); y1 += 2;
  const W = x1 - x0, H = Math.max(10, y1 - y0), sy = (y) => y1 - y;
  let g = "";
  for (let x = 0; x <= B.len; x += 10) g += `<line x1="${x}" y1="${sy(y0)}" x2="${x}" y2="${sy(y1)}" class="gl"/><text x="${x + .3}" y="${sy(y0) - .5}" class="gt">${x}</text>`;
  for (let y = Math.ceil(y0 / 5) * 5; y <= y1; y += 5) g += `<line x1="${x0}" y1="${sy(y)}" x2="${x1}" y2="${sy(y)}" class="gl"/><text x="${x0 + .3}" y="${sy(y) - .3}" class="gt">${y}</text>`;
  const pcs = B.pieces.filter((p) => !p.wall).map((p) => `<polygon points="${p.pts.map((q) => `${q[0]},${sy(Math.max(q[1], y0))}`).join(" ")}" fill="${p.c}" class="${p.seg - 1 === sel ? "hl" : ""}" data-si="${p.seg - 1}"/>`).join("");
  const st = B.shapes.map((s) => `<text x="${s.x}" y="${sy(s.y)}" class="star">🐞</text>`).join("");
  const heat = (P.heat[hashTrack(draft)] || []).map(([x, y]) => `<circle cx="${x}" cy="${sy(y)}" r=".7" class="heat"/>`).join("");
  $("#prev").innerHTML = `<svg viewBox="${x0} 0 ${W} ${H}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Профіль траси">${g}${pcs}${st}${heat}<text x="${B.fin.x}" y="${sy(B.fin.y + 3)}" class="star">🏁</text><text x="2" y="${sy(3)}" class="star">🚲</text></svg>`;
  $("#heatN").textContent = heat ? `🔴 — де падали на тест-драйві (${(P.heat[hashTrack(draft)] || []).length})` : "";
}
$("#bTest").onclick = () => { if (!draft.seg.length) return toast("Додай хоча б один відрізок"); startRun({ mode: "test", def: JSON.parse(JSON.stringify(draft)) }) };
$("#bSave").onclick = () => { const t = JSON.parse(JSON.stringify(draft)); if (draftIdx >= 0 && P.my[draftIdx]) P.my[draftIdx] = t; else { P.my.unshift(t); draftIdx = 0 } save(); toast("💾 Збережено в «Мої траси»") };
$("#bNew").onclick = () => { if (!confirm("Почати нову трасу? Незбережені зміни зникнуть.")) return; draft = { n: "Моя траса", seg: [] }; draftIdx = -1; sel = 0; saveDraft(); drawBuild() };
function shareUrl() { const u = new URL(location.href); u.hash = "t=" + encodeTrack(draft); return u.toString() }
$("#bShare").onclick = () => {
  const v = P.verified[hashTrack(draft)];
  if (!(v && v.ok)) { modal(`<h2>⚠ Спершу пройди сам</h2><p>Ділитися можна лише трасою, яку автор сам пройшов до фінішу. Так ми знаємо, що вона проходима.</p><div class="row"><button class="btn" data-a="t">▶ Тест-драйв</button></div>`, (a, c) => { c(); $("#bTest").click() }); return }
  const url = shareUrl(), code = encodeTrack(draft); let qr = "";
  try { if (window.qrcode) { const q = qrcode(0, "L"); q.addData(url); q.make(); qr = q.createSvgTag({ cellSize: 3, margin: 2, scalable: true }) } } catch (e) { qr = "" }
  modal(`<h2>🔗 Поділитися трасою</h2><p>Надішли посилання або код другові. Він зможе проїхати трасу й знайти в ній баги.</p><div class="qr">${qr || ""}</div><label>Посилання<textarea rows="2" readonly id="shU">${esc(url)}</textarea></label><label>Код<textarea rows="2" readonly id="shC">${esc(code)}</textarea></label><div class="row"><button class="btn" data-a="cu">📋 Копіювати посилання</button><button class="btn ghost" data-a="cc">📋 Копіювати код</button></div>`, (a, c, box) => {
    const t = a === "cu" ? url : code; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Скопійовано ✅"), () => { const ta = box.querySelector(a === "cu" ? "#shU" : "#shC"); ta.select(); document.execCommand("copy"); toast("Скопійовано ✅") });
  });
};
function trackThumb() {
  const B = build(draft), c = document.createElement("canvas"); c.width = 480; c.height = 270; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 270); g.addColorStop(0, "#2a3590"); g.addColorStop(1, "#ffcfe0"); x.fillStyle = g; x.fillRect(0, 0, 480, 270);
  let y1 = -Infinity; B.pieces.forEach((p) => p.pts.forEach((q) => { if (q[1] < 30) y1 = Math.max(y1, q[1]) })); y1 += 6; const y0 = B.minY - 2, k = Math.min(460 / (B.len + 8), 230 / (y1 - y0));
  B.pieces.filter((p) => !p.wall).forEach((p) => { x.beginPath(); p.pts.forEach((q, i) => { const X = 10 + (q[0] + 4) * k, Y = 260 - (Math.max(q[1], y0) - y0) * k; i ? x.lineTo(X, Y) : x.moveTo(X, Y) }); x.closePath(); x.fillStyle = p.c; x.fill() });
  x.fillStyle = "#fff"; x.font = "800 26px Nunito,sans-serif"; x.fillText("🛠 " + draft.n, 14, 36); return c.toDataURL("image/png");
}
$("#bSkr").onclick = () => {
  if (!window.SKR) return toast("Рюкзак ще завантажується");
  const file = new Blob([JSON.stringify({ v: 1, n: draft.n, seg: draft.seg })], { type: "application/json" });
  const p = SKR.putFileDialog ? SKR.putFileDialog({ kind: "game", file, name: draft.n, from: "fririder", ext: ".fririder", thumb: trackThumb(), open: "fririder" }) : SKR.put({ kind: "game", file, name: draft.n, from: "fririder", ext: ".fririder", thumb: trackThumb(), open: "fririder" });
  Promise.resolve(p).then((id) => { if (id) toast("🎒 Траса в рюкзаку!") });
};
$("#bOpen").onclick = () => modal(`<h2>📂 Відкрити трасу</h2><div class="row"><button class="btn" data-a="code">🔑 За кодом</button><button class="btn ghost" data-a="skr">🎒 З рюкзака</button><button class="btn ghost" data-a="my">🛠 Мої траси</button></div>`, (a, c) => { c(); if (a === "code") askCode(); if (a === "skr") trackFromSkr().then(() => { mapsMode = "free"; mapsTab = "my"; go("maps") }); if (a === "my") { mapsMode = "free"; mapsTab = "my"; go("maps") } });

/* ================= цикл ================= */
let last = performance.now(), acc = 0, spin = 0, camSnap = true;
const v3 = new THREE.Vector3();
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); gcam.aspect = scam.aspect = w / h; gcam.updateProjectionMatrix(); scam.updateProjectionMatrix() }
addEventListener("resize", resize);
function moveSnow(dt, cx, cy, up) {
  const p = snowPos; for (let i = 0; i < SN; i++) {
    p[i * 3 + 1] += (up ? 1.6 : -1.6) * dt; p[i * 3] += Math.sin(i + p[i * 3 + 1] * .3) * dt * .4;
    if (p[i * 3 + 1] < cy - 14) p[i * 3 + 1] += 34; if (p[i * 3 + 1] > cy + 20) p[i * 3 + 1] -= 34;
    if (p[i * 3] < cx - 40) p[i * 3] += 80; if (p[i * 3] > cx + 40) p[i * 3] -= 80;
  } snowGeo.attributes.position.needsUpdate = true;
}
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (mode === "build") return;
  if (mode !== "game") {
    spin += dt * .5; if (shopRider) { shopRider.rotation.y = Math.sin(spin) * .7 - .2; shopRider.userData.wheels.forEach((w) => w.rotation.z -= dt * 3) }
    back.rotation.y += dt * .05; moveSnow(dt, 0, 2, false); shopSnow.geometry = snowGeo;
    const portrait = scam.aspect < 1, ed = mode === "ed";
    scam.position.set(1.4, portrait ? 3 : 3.4, portrait ? (mode === "home" ? 23 : 19) : mode === "home" ? 15 : 11); scam.lookAt(0, portrait ? (ed ? -2.4 : mode === "home" ? -2.2 : -1) : (mode === "home" ? -.2 : 1.4), 0);
    R.setClearColor(0x14102b, 1); shop.background = new THREE.Color(0x14102b);
    R.render(shop, scam); return;
  }
  if (S.paused && !document.querySelector(".ov")) S.paused = false;
  if (S.run && !S.over && !S.paused && !window.__frHold) { acc += dt; while (acc >= DT && !S.over) { step(); acc -= DT } } else acc = 0;
  const [r, f] = S.pts, cx = (r.x + f.x) / 2, cy = (r.y + f.y) / 2, ang = Math.atan2(f.y - r.y, f.x - r.x);
  S.ry += ((S.dir > 0 ? 0 : Math.PI) - S.ry) * Math.min(1, dt * 12); S.cam += (4 * S.dir - S.cam) * Math.min(1, dt * 2);
  const turned = S.ry > Math.PI / 2, wk = gameRider.userData.wheels;
  gameRider.position.set(cx, cy, 0); gameRider.rotation.set(0, S.ry, ang, "ZYX");
  wk[0].rotation.z = turned ? -f.a : r.a; wk[1].rotation.z = turned ? -r.a : f.a;
  gameRider.userData.body.rotation.z = ((keys.left ? 1 : 0) - (keys.right ? 1 : 0)) * .12 * (turned ? -1 : 1);
  if (ghost && ghostData && S.run) { const i = Math.min(Math.floor(S.t * 30), ghostData.length / 3 - 1) * 3; ghost.position.set(ghostData[i], ghostData[i + 1], -.9); ghost.rotation.z = ghostData[i + 2] }
  S.hist.unshift([r.x, r.y]); S.hist.length = Math.min(S.hist.length, 40);
  trail.forEach((m, i) => { const p = S.hist[Math.min(S.hist.length - 1, i * 3 + 2)]; m.position.set(p[0], p[1], 0); m.visible = S.run });
  T.shapeMeshes.forEach((m, i) => { const c = m.children[0]; if (m.userData.bug) { c.rotation.y = Math.sin(now / 500 + i) * .9; c.rotation.z = Math.sin(now / 130 + i) * .08 } else { c.rotation.x += dt; c.rotation.y += dt * 1.3 } m.position.y = T.B.shapes[i].y + Math.sin(now / 400 + i) * .15 });
  moveSnow(dt, cx, cy, bug("snow"));
  const portrait = gcam.aspect < 1, dz = portrait ? 30 : 21;
  v3.set(cx + S.cam, cy + (portrait ? 6 : 4.5), dz);
  if (camSnap) { gcam.position.copy(v3); camSnap = false }
  else if (bug("cam")) { gcam.position.lerp(v3, Math.min(1, dt * .7)); gcam.position.x += (Math.random() - .5) * .25 }
  else gcam.position.lerp(v3, Math.min(1, dt * 4));
  gcam.lookAt(gcam.position.x - S.cam / 4, gcam.position.y - 3.2, 0);
  sun.position.set(cx - 12, 20, 14); sun.target.position.set(cx, 0, 0);
  if (S.run && !S.over) hud();
  R.setClearColor(0x000000, 1); R.render(game, gcam);
  const W = innerWidth, H = innerHeight;
  T.B.labels.forEach((l, i) => {
    const e = T.labelEls[i]; v3.set(l.x, l.y, DEPTH / 2).project(gcam);
    const vis = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1;
    e.hidden = !vis; if (vis) e.style.transform = `translate(${(v3.x + 1) / 2 * W}px,${(1 - v3.y) / 2 * H}px) translate(-50%,-50%)`;
  });
}

/* ================= музика ================= */
function musBtn() { const b = $("#mus"); b.textContent = P.music ? "🎵" : "🔇"; b.setAttribute("aria-pressed", String(!!P.music)); b.title = P.music ? "Вимкнути музику" : "Увімкнути музику" }
$("#mus").onclick = (e) => { e.stopPropagation(); P.music = !P.music; save(); Music.toggle(P.music); musBtn() };
if (P.music === false) Music.toggle(false); musBtn();
const unlockA = () => { if (P.music) Music.unlock() };
addEventListener("pointerdown", unlockA, true); addEventListener("keydown", unlockA, true);

/* ================= старт ================= */
applyLite(); loadDraft();
loadSticker().then(() => {
  const m = location.hash.match(/t=([\w-]+)/), t = m && decodeTrack(m[1]);
  if (t) { addMy(t); history.replaceState(null, "", location.pathname + location.search); startRun({ mode: "free", def: t }); toast("Траса від друга: «" + t.n + "»") }
  else go("home");
  requestAnimationFrame(frame);
});
window.FR = { Music, get S() { return S }, get RUN() { return RUN }, get fin() { return T.B.fin }, keys, step: () => step(), doTurn, doVolt, startRun, startBug, MAPS, go, P, openReport };
