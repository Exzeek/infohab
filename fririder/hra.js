/* Фрірайдер NY: Ловець багів — 3D-фрірайд по геометричних фігурах.
   Фізика двовимірна (два колеса + вершник, метод Верле), світ тривимірний (three.js).
   Режими: вільна їзда (медалі, привид рекорду), «Ловець багів» (тестування гри зі звітом), конструктор трас.
   Дані лише в браузері: localStorage "fririder-v1", траси для обміну — код у посиланні #t=…, Рюкзак 🎒. */
import * as THREE from "../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
import { Music } from "./muzyka.js?v=2";
import { SEG, GROUPS, COVER, TGOALS, DRAW0, MAPS, BUGS, DECOYS, SEV, GRADES, build, compileFn, encodeTrack, decodeTrack, clampSeg, hashTrack } from "./trasy.js?v=6";
import { MAPS2 } from "./trasy2.js?v=3";
import { FRAMES, DT, WR, coll, newState, step as fizStep, doTurn as fizTurn, doVolt as fizVolt, fromFlag, moved, shapeAt, timeLeft, goalOk } from "./fizyka.js?v=3";
import * as EL from "./elementy.js?v=2";
import * as GR from "./grafika.js?v=2";
import { UNLOCK, ITEMS, contracts, TRICKN } from "./nahorody.js?v=1";
const ALL = [...MAPS, ...MAPS2], N1 = MAPS.length; // 1–10 від легких до складних, 11–20 печери й петлі

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const KEY = "fririder-v1";
const COLS = ["#4cc9f0", "#ff7eb6", "#ffd166", "#06d6a0", "#f72585", "#ff6b00", "#ffffff", "#e63946"];
const HELMETS = GR.HELMETS;
const DEF = { name: "Кібер-Сова", frame: "tryuk", cFrame: "#06d6a0", cRim: "#f72585", cSuit: "#e63946", cHelm: "#4cc9f0", helmet: "santa", cape: true, cCape: "#ffd166", cTrail: "#4cc9f0", sticker: null, lite: false, music: true, grade: "6-7", maps: {}, my: [], verified: {}, heat: {}, tp: 0, un: {}, trail: "std" };
let P = load();
/* 23.12: перші 10 трас мають нову форму. Старий час і привид до неї не підходять, тому рекорд починається заново;
   медалі, нагороди, виклики, зірки «Ловця багів» і відкриті траси лишаються. */
if (!(P.tv >= 2)) { MAPS.forEach((d) => { const m = P.maps[d.id]; if (m) { if (m.best != null) m.done = 1; delete m.best } try { localStorage.removeItem("fririder-g-" + d.id) } catch (e) { } }); P.tv = 2; save() }
/* 25.12: те саме з трасами 11–20: нова форма, механізми й цілі */
if (P.tv === 2) { MAPS2.forEach((d) => { const m = P.maps[d.id]; if (m) { if (m.best != null) m.done = 1; delete m.best } try { localStorage.removeItem("fririder-g-" + d.id) } catch (e) { } }); P.tv = 3; save() }
const passed = (id) => { const m = P.maps[id] || {}; return m.best != null || !!m.done };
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
R.toneMappingExposure = 1.08;
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .1, flatShading: true, ...o });

let stickerTex = null;
const makeRider = (p, o = {}) => GR.makeRider(p, { sticker: stickerTex, lite: P.lite, ...o });
function loadSticker() {
  if (!P.sticker) { stickerTex = null; return Promise.resolve() }
  return new Promise((res) => { new THREE.TextureLoader().load(P.sticker, (t) => { t.colorSpace = THREE.SRGBColorSpace; stickerTex = t; res() }, undefined, () => { stickerTex = null; res() }) });
}

/* ================= сцени ================= */
const game = new THREE.Scene(), shop = new THREE.Scene();
function lights(s, hemi) {
  const hl = new THREE.HemisphereLight(0xdfe8ff, 0x5a4fa0, hemi); s.add(hl);
  const sun = new THREE.DirectionalLight(0xfff3e0, 2.1); sun.position.set(-12, 20, 14); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, far: 80 });
  sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; s.add(sun, sun.target); sun.userData.hemi = hl; return sun;
}
const sun = lights(game, 1.0);
game.fog = new THREE.Fog(0xa9a4e6, 45, 170);
game.environment = shop.environment = GR.envMap(R); game.environmentIntensity = .45; shop.environmentIntensity = .6;
const skyM = GR.sky(); game.add(skyM);
const groundM = new THREE.Mesh(new THREE.PlaneGeometry(1600, 420), mat(0xe9edff, { roughness: .95, map: null })); groundM.rotation.x = -Math.PI / 2; groundM.receiveShadow = true; game.add(groundM);
const decor = new THREE.Group(); game.add(decor);
const puff = GR.particles(420); game.add(puff.mesh);
const beam = new THREE.SpotLight(0xfff0c8, 0, 34, .5, .55, 1.1); game.add(beam, beam.target);
const cone = new THREE.Mesh(new THREE.ConeGeometry(2.6, 9, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, opacity: .06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); cone.geometry.rotateZ(Math.PI / 2).translate(4.5, 0, 0); game.add(cone);
// сніг
const SN = 900, snowGeo = new THREE.BufferGeometry(), snowPos = new Float32Array(SN * 3);
for (let i = 0; i < SN; i++) { snowPos[i * 3] = Math.random() * 80 - 40; snowPos[i * 3 + 1] = Math.random() * 40 - 10; snowPos[i * 3 + 2] = Math.random() * 40 - 25 }
snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, map: GR.glowTex(), size: .34, transparent: true, opacity: .9, depthWrite: false })); game.add(snow);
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
/* 🏆 легендарна річ зі слота «Трофей»: шолом, корона й навушники на голові, решта летить за вершником (моделі — site/trofei3d.js) */
let TR3 = null, legT = 0;
function legend(r) { const k = window.SYLA && SYLA.key && SYLA.key(); if (!k) return r;
  (TR3 = TR3 || import("../site/trofei3d.js")).then((m) => { const w = r.parent && m.wear(THREE, k), hd = r.userData.head; if (!w) return; w.g.rotation.y = Math.PI / 2;
    if (w.head) { if (k === "fririder") { hd.children.forEach((q) => { if (q !== hd.children[0]) q.visible = false }); w.g.scale.setScalar(.86); w.g.position.set(.02, .02, 0) } else if (k === "dvobii") { w.g.scale.setScalar(.6); w.g.position.set(-.02, .42, 0) } else { w.g.scale.setScalar(.92); w.g.position.set(0, .06, 0) } hd.add(w.g) }
    else { w.g.scale.setScalar(.95); w.g.position.set(-1.55, 2.05, 0); r.children[0].add(w.g) }
    w.g.traverse((q) => { if (q.isMesh) q.castShadow = true }); r.userData.leg = w }).catch(() => { }); return r }
/* корона й навушники сідають на простий шолом, бо шапка чи вуха під ними не вмістяться */
const dress = () => { const k = window.SYLA && SYLA.key && SYLA.key(); return k === "dvobii" || k === "kodstudiia" ? { ...P, helmet: "gladkyi" } : P };
const legTick = (r, dt) => { const w = r && r.userData.leg; if (!w) return; legT += dt; w.tick(legT); if (!w.head) w.g.position.y = 2.05 + Math.sin(legT * 2.4) * .09 };
function rebuildShop() { if (shopRider) shop.remove(shopRider); const own = mode === "ed"; shopRider = makeRider(own ? P : dress()); shopRider.position.y = .62; shop.add(shopRider); if (!own) legend(shopRider) } /* у «Мій роверист» видно вибраний шолом */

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
let fx = {}; // рухомі деталі траси: стрілки, зони, кристали
function loadTrack(def, bugs) {
  world.traverse((m) => { if (m.isMesh && m.geometry && !m.userData.keep) m.geometry.dispose() }); world.clear(); $("#labels").innerHTML = "";
  const B = build(def), cave = !!B.cave; BOT = B.bottom; fx = { arrows: [], zones: [], spin: [], mov: [], btn: [] };
  groundM.position.set(B.free ? (B.x0 + B.x1) / 2 : B.len / 2, BOT, 0); GR.scenery(decor, B, BOT, P.lite); decor.children.forEach((m) => m.userData.spin && fx.spin.push(m));
  game.fog.far = B.free ? 210 : 170; decor.visible = groundM.visible = snow.visible = !cave;
  sun.intensity = cave ? .75 : 2.1; sun.userData.hemi.intensity = cave ? .62 : 1; skyM.material.uniforms.dk.value = cave ? .7 : 0; beam.intensity = cave ? 90 : 0; cone.visible = cave;
  const sink = bugs.has("sink") ? pickSink(B) : -1;
  // меші
  const V2 = (a) => new THREE.Vector2(a[0], a[1]), D = DEPTH / 2;
  const face = (k, c) => { const m = mat(k === "snow" ? "#dfe6ff" : c, { map: P.lite ? null : GR.surface(k), roughness: k === "ice" ? .16 : .82, metalness: k === "ice" ? .12 : .02, flatShading: false }); if (k === "snow") { m.emissive = new THREE.Color("#8fa2e8"); m.emissiveIntensity = .22 } if (k === "ice") { m.emissive = new THREE.Color(c); m.emissiveIntensity = .1 } return m };
  B.pieces.forEach((p, i) => {
    const W = p.mv || p.dr ? new THREE.Group() : world; if (W !== world) { world.add(W); fx.mov.push({ g: W, p }); if (p.mv) world.add(EL.rail(p, DEPTH / 2)) }
    const sh = new THREE.Shape(p.pts.map(V2)); (p.holes || []).forEach((h) => sh.holes.push(new THREE.Path(h.map(V2))));
    const dep = p.lay ? 1.6 : B.free && i ? DEPTH - .08 : DEPTH, z0 = p.lay ? (p.lay === 1 ? .82 : -.82) - dep / 2 : -dep / 2, k = B.free ? p.k : p.wall ? "rock" : p.block ? "ice" : "ice";
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: dep, bevelEnabled: false }), B.free ? face(k, p.c) : mat(p.c, { map: P.lite ? null : GR.surface(k), roughness: .3 }));
    m.position.z = z0; m.castShadow = !cave; m.receiveShadow = true; if (p.dr) { m.material.emissive = new THREE.Color(p.c); m.material.emissiveIntensity = .55 } W.add(m); if (p.dr) return;
    if (p.m) { GR.runs(p.pts, 0, (ny) => ny > .5).forEach((l) => l.length > 1 && W.add(EL.ribbon(p.m, l, z0, z0 + dep))); return }
    if (!B.free) { if (p.top) { const c = new THREE.Mesh(GR.snowCap(dense(p.top), -D, D), snowMat()); c.receiveShadow = true; world.add(c) } return }
    [[p.pts, 0], ...(p.holes || []).map((h) => [h, 1])].forEach(([ring, hole]) => {
      if (k !== "wood" || p.lay == null) GR.runs(ring, hole, (ny) => ny > .5).forEach((l) => { if (l.length > 1) { const c = new THREE.Mesh(GR.snowCap(l, z0, z0 + dep), snowMat()); c.receiveShadow = true; W.add(c) } });
      else GR.runs(ring, hole, (ny) => ny > .5).forEach((l) => { if (l.length > 1) { const c = new THREE.Mesh(GR.snowCap(l, z0, z0 + dep, .1), snowMat()); c.receiveShadow = true; W.add(c) } });
      if (k !== "wood") GR.runs(ring, hole, (ny) => ny < -.75).forEach((l, q) => icicles(l, B, i * 7 + q + 3, dep, W));
    });
    if (cave && p.holes && p.holes.length) backWall(p, i);
  });
  B.loops && B.loops.forEach((l) => { const m = new THREE.Mesh(GR.loopRibbon(l), mat("#ffd98a", { roughness: .25, metalness: .2, side: THREE.DoubleSide, flatShading: true })); m.geometry.computeVertexNormals(); m.castShadow = true; world.add(m);
    for (let q = 0; q < 24; q++) { const a = -Math.PI / 2 + q / 24 * Math.PI * 2, b = GR.glow(SCOL[q % 5], .9, .9); b.position.set(l.x + Math.cos(a) * (l.R + .2), l.y + Math.sin(a) * (l.R + .2), .85 - 1.7 * q / 24 + .8); world.add(b) } });
  zones(B); arrows(B, bugs.has("arrow"));
  // колізії
  const C = coll(B, sink); EL.surfaces(C.segs, DEPTH / 2).forEach((m) => world.add(m));
  (B.btn || []).forEach((b, i) => { const d = B.pieces.find((p) => p.dr && p.dr[0] === i), g = EL.button(d ? d.c : "#ffd166"); g.position.set(b[0], b[1], 0); world.add(g); fx.btn.push(g) });
  // фігури
  const beetles = RUN && !isB();
  const shapeMeshes = B.shapes.map((s, i) => {
    const g = new THREE.Group(), c = SCOL[i % 5];
    if (beetles) { g.add(makeBeetle(BCOL[i % BCOL.length])); g.userData.bug = 1 }
    else g.add(new THREE.Mesh(GEOS[i % 5](), mat(c, { emissive: c, emissiveIntensity: .8 })));
    const halo = new THREE.Mesh(new THREE.RingGeometry(.85, .95, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75, side: 2 })); g.add(halo);
    { const gl = GR.glow(beetles ? BCOL[i % BCOL.length] : c, 3.4, .55); gl.position.z = -.3; g.add(gl) }
    if (B.goal && B.goal.t === "order") { g.userData.num = EL.number(i + 1); g.add(g.userData.num) }
    if (s.run) { g.scale.setScalar(1.25); const gl = GR.glow(0xff3b6b, 6, .55); gl.position.z = -.4; g.add(gl) }
    g.position.set(s.x, s.y, 0); world.add(g); return g;
  });
  // фініш з гірляндою
  const gate = new THREE.Group(), w = mat(0xffffff);
  const a = new THREE.Mesh(new THREE.BoxGeometry(.35, 5, .35), w); a.position.set(0, 2.5, -1.9); const b2 = a.clone(); b2.position.z = 1.9;
  gate.add(a, b2);
  for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.52, .45, .52), mat(i % 2 ? 0xffffff : 0x111111)); c.position.set(0, 4.78 + (i % 2 ? .45 : 0), -1.8 + i * .52); gate.add(c) }
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), mat(SCOL[i % 5], { emissive: SCOL[i % 5], emissiveIntensity: 1 })); l.position.set(.3, 4.3 - Math.sin(i / 8 * Math.PI) * .6, -1.9 + i * .475); gate.add(l) }
  gate.position.set(B.fin.x, B.fin.y, 0); if (B.fin.inv) gate.rotation.x = Math.PI; { const g1 = GR.glow(0xffe08a, 9, .5); g1.position.y = 3; gate.add(g1) } gate.traverse((m) => m.castShadow = true); world.add(gate);
  // підписи (баг: одне число неправильне)
  let wrong = -1; const com = (v) => String(v).replace(".", ",");
  if (bugs.has("label")) { const cand = B.labels.map((l, i) => l.num != null ? i : -1).filter((i) => i >= 0); wrong = cand[Math.floor(Math.random() * cand.length)] }
  const labelEls = B.labels.map((l, i) => {
    const e = document.createElement("div"); e.className = "tag";
    e.textContent = i === wrong ? l.t.replace(com(l.num), com(+(l.unit === "°" ? l.num + 15 : l.num + 2).toFixed(1))) : l.t;
    $("#labels").appendChild(e); return e;
  });
  T = { def, B, ...C, shapeMeshes, labelEls, gate, wrong };
}
const snowMat = () => mat(0xffffff, { roughness: .92, flatShading: false, map: P.lite ? null : GR.surface("snow"), side: THREE.DoubleSide });
function dense(t) { const o = []; for (let i = 1; i < t.length; i++) { const a = t[i - 1], b = t[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .9)); for (let k = i === 1 ? 0 : 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]) } return o }
let iceG = null;
function icicles(line, B, seed, dep, W = world) { // бурульки лише позаду мотоцикла, щоб не здавалися перешкодою
  const rnd = GR.rng(seed), at = []; for (let i = 1; i < line.length; i++) { const a = line[i - 1], b = line[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = rnd() * 1.6; t < L; t += .5 + rnd() * (P.lite ? 4 : 1.8)) at.push([a[0] + (b[0] - a[0]) * t / L, a[1] + (b[1] - a[1]) * t / L]) }
  const ok = at.filter(([x, y]) => !(B.grav && B.grav.some((z) => x > z[0] && x < z[2] && y > z[1] - 1 && y < z[3] + 2))); if (!ok.length) return;
  iceG = iceG || new THREE.ConeGeometry(.13, 1, 6).rotateX(Math.PI).translate(0, -.5, 0);
  const im = new THREE.InstancedMesh(iceG, mat("#cdefff", { roughness: .08, metalness: .1, emissive: 0x69c8ff, emissiveIntensity: .25, flatShading: false }), ok.length), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(); im.userData.keep = 1;
  ok.forEach(([x, y], i) => { const h = .25 + rnd() * rnd() * 1.1, w = .6 + rnd() * .8; M4.compose(new THREE.Vector3(x, y + .03, -dep / 2 + .15 + rnd() * .5), q, new THREE.Vector3(w, h, w)); im.setMatrixAt(i, M4) }); im.frustumCulled = false; W.add(im);
}
function backWall(p, seed) { // задня стіна печери, кристали й ліхтарики
  p.holes.forEach((h) => {
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9; h.forEach(([x, y]) => { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y) });
    const g = new THREE.PlaneGeometry(b - a + 2, d - c + 2), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, a + uv.getX(i) * (b - a), c + uv.getY(i) * (d - c));
    const m = new THREE.Mesh(g, mat("#5a55a8", { map: P.lite ? null : GR.surface("rock"), roughness: .95, flatShading: false })); m.position.set((a + b) / 2, (c + d) / 2, -DEPTH / 2 - .04); m.receiveShadow = true; world.add(m);
    const rnd = GR.rng(seed * 13 + 17), CC = ["#4cc9f0", "#b8a6ff", "#8ef0c8", "#ff7eb6"]; let acc = 5;
    for (let i = 0; i < h.length; i++) { const u = h[i], v = h[(i + 1) % h.length], L = Math.hypot(v[0] - u[0], v[1] - u[1]); let t = acc; while (t < L) { const x = u[0] + (v[0] - u[0]) * t / L, y = u[1] + (v[1] - u[1]) * t / L, k = GR.area(h) > 0 ? 1 : -1, nx = -(v[1] - u[1]) / L * k, ny = (v[0] - u[0]) / L * k; crystal(x, y, Math.atan2(ny, nx), CC[Math.floor(rnd() * 4)], rnd); t += 7 + rnd() * 7 } acc = t - L }
  });
}
function crystal(x, y, a, c, rnd) {
  const g = new THREE.Group(), m = mat(c, { emissive: c, emissiveIntensity: .75, roughness: .1, metalness: .1 }); for (let i = 0; i < 4; i++) { const h = .7 + rnd() * 1.3, q = new THREE.Mesh(new THREE.CylinderGeometry(.02, .15 + rnd() * .1, h, 6), m); q.rotation.z = (i - 1.5) * .42 + (rnd() - .5) * .2; q.position.set(-Math.sin(q.rotation.z) * h * .45, Math.cos(q.rotation.z) * h * .45, (rnd() - .5) * .3); g.add(q) }
  g.position.set(x, y, -DEPTH / 2 + .35); g.rotation.z = a - Math.PI / 2; const gl = GR.glow(c, 4.6, .34); gl.position.y = .7; g.add(gl); world.add(g);
}
function zones(B) { // зона перевернутої гравітації (рожева) і вітер (блакитний)
  const add = (o) => { world.add(o.m, o.f); fx.zones.push(o) };
  (B.grav || []).forEach((z) => add(EL.flow(z, DEPTH / 2, "#ffb3ea", 0xc23bd6, .55))); (B.wind || []).forEach((z) => add(EL.flow(z, DEPTH / 2, "#c9f6ff", 0x39c6ff, .6)));
}
let arG = null;
function arrows(B, wrong) {
  if (!B.arrows) return; const c = document.createElement("canvas"); c.width = 160; c.height = 96; const x = c.getContext("2d"); x.lineCap = x.lineJoin = "round"; [["#14102b", 26], ["#00f0ff", 15]].forEach(([s, w]) => { x.strokeStyle = s; x.lineWidth = w; [34, 74, 114].forEach((q) => { x.beginPath(); x.moveTo(q - 12, 20); x.lineTo(q + 14, 48); x.lineTo(q - 12, 76); x.stroke() }) });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; arG = arG || new THREE.PlaneGeometry(2.3, 1.38); fx.wrongA = -1; if (wrong) fx.wrongA = 1 + Math.floor(Math.random() * Math.min(4, B.arrows.length - 1));
  B.arrows.forEach((a, i) => { const m = new THREE.Mesh(arG, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .9 })); m.userData.keep = 1; m.position.set(a.x, a.y + .5, -DEPTH / 2 + .12); m.rotation.z = a.a + (i === fx.wrongA ? Math.PI : 0); m.renderOrder = 2; m.visible = false; world.add(m); fx.arrows.push(m) });
}
/* видно лише кілька найближчих стрілок попереду, щоб дорога туди й назад не плуталася */
function arrowStep(cx, cy) {
  const A = fx.arrows; if (!A.length) return; if (S.ar == null) S.ar = 0;
  for (let i = Math.min(A.length - 1, S.ar + 5); i >= S.ar; i--) if (Math.hypot(A[i].position.x - cx, A[i].position.y - cy - .4) < 4.6) { S.ar = i + 1; break }
  A.forEach((m, i) => m.visible = i >= S.ar && i < S.ar + 3);
}
function pickSink(B) {
  if (B.free) { // пологе місце під маршрутом десь посередині траси, не біля петлі й не під стелею з гравітацією
    const segs = coll(B).segs.filter((s) => s[4] == null && Math.abs(s[3] - s[1]) < .4 * Math.abs(s[2] - s[0])), R = [], c = [];
    for (let i = 1; i < B.rt.length; i++) { const p = B.rt[i - 1], q = B.rt[i], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2); for (let k = 0; k < n; k++) R.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]) }
    R.slice(Math.floor(R.length * .2), Math.floor(R.length * .9)).forEach(([x, y]) => {
      if (Math.abs(x - B.start.x) < 9 || Math.abs(x - B.fin.x) < 4 || (B.loops || []).some((l) => Math.abs(l.x - x) < l.R + 4) || (B.grav || []).some((z) => x > z[0] && x < z[2] && y > z[1])) return;
      const w = segs.reduce((a, s) => { const m = (s[1] + s[3]) / 2; return m > y - 2.8 && m < y - .3 ? a + Math.max(0, Math.min(x + 2.4, Math.max(s[0], s[2])) - Math.max(x - 2.4, Math.min(s[0], s[2]))) : a }, 0); if (w > 4.6 && w < 5) c.push([x - 2.4, y - 2.8, x + 2.4, y - .3]) });
    return c.length ? c[Math.floor(Math.random() * c.length)] : -1;
  }
  const c = B.pieces.map((p, i) => p.top && !p.wall && p.top[0][0] > B.len * .25 && p.top[0][0] < B.len * .8 && (p.top[p.top.length - 1][0] - p.top[0][0]) >= 5 ? i : -1).filter((i) => i >= 0);
  return c.length ? c[Math.floor(Math.random() * c.length)] : -1;
}
/* ================= фізика ================= */
let S = null, RUN = null; // RUN: {mode:"free"|"bug"|"test", def, mapIdx, bugs:Set, grade, pins:[]}
const keys = { gas: 0, brake: 0, left: 0, right: 0 };
let gameRider = null, ghost = null, ghostData = null;
const trail = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.14 - i * .011, 8, 6), new THREE.MeshBasicMaterial({ color: P.cTrail, transparent: true, opacity: .85 - i * .08 })); game.add(m); return m });
function btnMesh() { if (!fx.btn.length) return; const B = T.B; fx.btn.forEach((g) => { world.remove(g) }); fx.btn = B.btn.map((b, i) => { const d = B.pieces.find((p) => p.dr && p.dr[0] === i), g = EL.button(d ? d.c : "#ffd166"); g.position.set(b[0], b[1], 0); world.add(g); if (S.bt && S.bt[i]) EL.pressButton(g); return g }) }
/* ⚡ сила трофея (site/syla.js): діє в заїздах своїми трасами й трасами друзів; у тестуванні й тест-драйві спить */
const sy = (k) => !!RUN && RUN.sy === k;
let snaps = [], snapN = 0;
const compass = (() => { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(.75, 0); s.lineTo(-.45, .55); s.lineTo(-.15, 0); s.lineTo(-.45, -.55); const m = (k, c, z) => { const q = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true })); q.scale.setScalar(k); q.position.set(0, 0, z * .01); q.renderOrder = 8 + z; g.add(q) }; m(1.35, 0x1b1e28, 0); m(1, 0xffd43b, 1); g.visible = false; game.add(g); return g })();
/* захист: стан ровера раз на чверть секунди; після першого падіння вертаємось туди, де він ще стояв на колесах */
function snapS() { if (!sy("zah") || S.saved || ++snapN % 60) return; const { F, rec, hist, ...o } = S; snaps.push({ o: structuredClone(o), n: rec.length }); if (snaps.length > 24) snaps.shift() }
function rewind() {
  if (!sy("zah") || S.saved || !snaps.length) return false;
  const old = snaps.slice(0, -6), q = old.reverse().find((x) => !x.o.air && !x.o.turn && Math.abs(x.o.pts[1].y - x.o.pts[0].y) < 1.4 && x.o.pts[2].y > x.o.pts[0].y) || snaps[Math.max(0, snaps.length - 9)];
  const { F, rec } = S; rec.length = q.n; S = { ...q.o, F, rec, hist: [], saved: 1, run: false, over: false }; snaps = [];
  T.shapeMeshes.forEach((m, i) => m.visible = !S.got[i]); btnMesh(); keysOff(); hud(); camSnap = true; puff.clear(); Music.sfx("win"); SYLA.say("Перемотка! Це падіння не рахується. Тисни газ, коли готово"); return true;
}
/* підказка: стрілка біля ровериста на найближчого бага (у порядку — на наступного), далі на фініш */
function compassStep(cx, cy) {
  compass.visible = false; if (!sy("pid") || S.over) return; const B = T.B, ord = B.goal && B.goal.t === "order"; let t = null, bd = 1e9;
  if (goalOk(B, S)) t = [B.fin.x, B.fin.y + 1.5]; else for (let i = 0; i < S.got.length; i++) if (!S.got[i]) { const q = shapeAt(B, i, S), d = Math.hypot(q[0] - cx, q[1] - cy); if (d < bd) { bd = d; t = q } if (ord) break }
  if (!t) return; const dx = t[0] - cx, dy = t[1] - cy, d = Math.hypot(dx, dy); if (d < 6) return; compass.visible = true; compass.position.set(cx + dx / d * 3.6, cy + 1 + dy / d * 3.6, 1.6); compass.rotation.z = Math.atan2(dy, dx);
}
function reset() {
  snaps = []; S = newState(T.B, P.frame); if (sy("chas") && T.B.goal && T.B.goal.t === "time") S.tx = 5; if (RUN && RUN.skip) RUN.skip.forEach((i) => S.got[i] = true);
  T.shapeMeshes.forEach((m, i) => m.visible = !S.got[i]); btnMesh();
  hud(); $("#msg").hidden = true; $("#tip").hidden = false; camSnap = true; puff.clear();
  if (ghost) ghost.visible = false;
}
const bug = (id) => RUN && RUN.bugs.has(id);
const isB = () => !!RUN && (RUN.mode === "bug" || RUN.mode === "fixed"); // тестування: фігури замість жуків, без очок за трюки
const EV = {
  crash: (t, p) => crash(t, p), fin: () => win(),
  early: () => flash(isB() && !T.B.goal ? "Спершу збери всі фігури!" : EL.goalOf(T.B).early(T.B.goal, T.B, S)),
  btn: (i) => { EL.pressButton(fx.btn[i]); flash("🔘 Вимикач натиснуто: двері відчинено!"); Music.sfx("win") },
  spring: () => { Music.sfx("catch"); const [a, b] = S.pts; for (let k = 0; k < 10; k++) puff.emit((a.x + b.x) / 2 + (Math.random() - .5) * 2, Math.min(a.y, b.y) - .4, S.z || 0, (Math.random() - .5) * 8, Math.random() * 3, Math.random() * 2 - 1, .4, .3, "#ffe14d", 6) },
  shape: (i) => {
    const first = S.got.filter(Boolean).length === 1; if (!(bug("keep") && first)) T.shapeMeshes[i].visible = false;
    const need = T.B.goal && T.B.goal.t === "some" ? T.B.goal.n : S.got.length, left = Math.max(0, need - S.got.filter(Boolean).length), q = shapeAt(T.B, i, S), s = { x: q[0], y: q[1] }; Music.sfx("catch");
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; puff.emit(s.x, s.y, .2, Math.cos(a) * 5, Math.sin(a) * 5, 1, .55, .34, SCOL[k % 5], 4) }
    const g = T.B.goal, more = g && g.t === "trick" && S.tp < g.n; flash(isB() ? "+ фігура" : left ? `🐞 +1${g && g.t === "time" ? ` · ⏳ +${g.add} с` : ""} · ще ${left}` : more ? `🐞 Багів спіймано! Ще ${g.n - S.tp} очок за трюки 🌀` : g && g.t === "some" ? "🐞 Досить! Фініш відкрито 🏁" : "🐞 Усі баги спіймано! До фінішу 🏁"); hud();
  },
  trick: (k, n, pts, combo) => {
    if (sy("uda")) { const x = pts >> 1; S.tp += x; pts += x }
    if (isB()) { if (k === "flip") { flash(`🌀 Сальто ×${bug("flips") ? n * 2 : n}`); Music.sfx("catch") } return }
    flash(`${TRICKN[k]}${k === "flip" && n > 1 ? " ×" + n : ""} +${pts}${combo > 1 ? ` · комбо ×${combo}` : ""}`); if (k !== "wheel2") Music.sfx("catch");
  },
};
function step() { fizStep(T, S, keys, bug, EV); snapS() }
function doTurn() { if (fizTurn(S)) startMove() }
function doVolt(k) { fizVolt(S, k) }
function toFlag() { // після падіння — до останнього прапорця
  const n = S && S.over && fromFlag(T, S, P.frame); if (!n) return reset(); const c = [(n.pts[0].x + n.pts[1].x) / 2, (n.pts[0].y + n.pts[1].y) / 2, 0]; for (let i = 0; i < 90; i++) n.rec.push(...c);
  n.saved = S.saved; snaps = []; S = n; T.shapeMeshes.forEach((m, i) => m.visible = !S.got[i]); keysOff(); hud(); $("#msg").hidden = true; camSnap = true; puff.clear(); flash("⚑ Їдемо далі! +3 с");
}

/* ================= гра: інтерфейс ================= */
const fmt = (t) => { if (t == null) return "—"; const m = Math.floor(t / 60), s = t - m * 60; return String(m).padStart(2, "0") + ":" + s.toFixed(1).padStart(4, "0") };
function hud() {
  if (!S) return;
  const g = T.B.goal, tl = g && g.t === "time" ? Math.max(0, timeLeft(T.B, S)) : null; $("#hTL").textContent = tl == null ? "Час" : "Лишилось"; $("#hT").textContent = fmt(tl == null ? S.shown : tl); $("#hT").classList.toggle("low", tl != null && tl < 6);
  let n = S.got.filter(Boolean).length; if (bug("count") && n > 0) n--;
  $("#hS").innerHTML = isB() ? T.B.shapes.map((s, i) => `<span style="color:${SCOL[i % 5]};opacity:${S.got[i] ? 1 : .3}">${SICON[i % 5]}</span>`).join("") + ` ${n}/${T.B.shapes.length}` : `🐞 ${n}/${g && g.t === "some" ? g.n : T.B.shapes.length}` + (g && g.t === "trick" ? ` <span class="tp${S.tp >= g.n ? " ok" : ""}">🌀 ${S.tp}/${g.n}</span>` : "");
  const best = RUN.mode === "free" && RUN.mapIdx != null ? (P.maps[RUN.def.id] || {}).best : !isB() ? myBest() : null;
  $("#hB").textContent = fmt(best);
  $("#pinN").textContent = RUN.done ? Object.keys(RUN.done).filter((k) => RUN.items[k].real && RUN.done[k]).length : 0;
}
/* на старті пояснюємо одну річ: елемент, якого учень ще не бачив, або найголовніший */
function news(B) { const a = EL.inTrack(B).filter((k) => k !== "cave"); if (!a.length) return ""; P.el = P.el || {}; const k = a.find((x) => !P.el[x]) || a[0]; P.el[k] = 1; save(); const x = EL.ELEM[k]; return `<br><b class="cn">${x.e} ${x.n[0].toUpperCase() + x.n.slice(1)}.</b> ${x.d}` }
function myBest() { const h = hashTrack(RUN.def); return (P.verified[h] || {}).best }
let flashT = 0;
function flash(t) { const e = $("#flash"); e.textContent = t; e.hidden = false; clearTimeout(flashT); flashT = setTimeout(() => e.hidden = true, 1300) }
function crash(t, p) {
  if (!/^Час/.test(t) && rewind()) return;
  S.over = true; keysOff();
  if (RUN.mode === "test") { const h = hashTrack(RUN.def), a = P.heat[h] || (P.heat[h] = []); a.push([+p.x.toFixed(1), +p.y.toFixed(1)]); if (a.length > 60) a.shift(); save() }
  for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 6; puff.emit(p.x, p.y, 0, Math.cos(a) * v, Math.sin(a) * v + 2, Math.random() * 3 - 1, .7, .4, i % 3 ? "#ffffff" : P.cTrail) }
  Music.sfx("fall"); showMsg("💥 Ой!", esc(t) + (S.cp ? "<br>⚑ Прапорець стоїть там, де ти спіймав останн" + (isB() ? "ю фігуру." : "ього бага.") : ""), "crash");
}
function medalOf(def, t) { if (!def.gold) return 0; return t <= def.gold ? 3 : t <= def.silver ? 2 : 1 }
const MED = ["", "🥉 бронза", "🥈 срібло", "🥇 золото"];
function win() {
  S.over = true; keysOff(); Music.sfx("fin"); if (sy("sts")) SYLA.salut(4000);
  const t = S.shown, shownT = bug("finish") ? t + 5 : t;
  if (RUN.mode === "bug") { showMsg("🏁 Фініш!", `Час: <b>${fmt(shownT)}</b>.<br>Тепер заповни звіт тестувальника: що в цій збірці працювало не так?`, "bugfin"); return }
  if (RUN.mode === "fixed") { showMsg("✅ Виправлення перевірено", `Час: <b>${fmt(t)}</b>. Ти проїхав ту саму трасу після виправлень. Тестувальники називають це <b>регресійним тестуванням</b>.` + `<span class="fx">${RUN.fixed.map((b) => `<span>🔧 ${esc(b.n)}: <b>більше немає</b></span>`).join("")}</span>`, "win"); try { window.XP && XP.gain("fririder:fixed:" + RUN.def.id, 5, "fririder") } catch (e) { } return }
  if (window.DANI && RUN.from == null) DANI.add("frid", [String(RUN.def.n || "Траса").slice(0, 30), +t.toFixed(2), S.falls || 0, Math.round(S.tp || 0)]);
  let html = `Твій час: <b>${fmt(t)}</b>${S.falls ? ` (падінь: ${S.falls})` : ""}`, xpN = 0;
  if (RUN.mode === "free" && RUN.mapIdx != null) {
    const m = P.maps[RUN.def.id] || (P.maps[RUN.def.id] = {}), md = medalOf(RUN.def, t), rec = m.best == null || t < m.best;
    if (rec) { m.best = +t.toFixed(2); m.sy = (sy("zah") ? S.saved : sy("chas") || sy("pid")) ? 1 : 0; saveGhost(RUN.def.id) }
    const before = golds(); m.medal = Math.max(m.medal || 0, md); save();
    html += rec ? ` · 👻 новий рекорд${m.sy ? " із силою трофея ⚡" : ""}!` : ` (рекорд ${fmt(m.best)})`;
    html += `<br>Медаль: <b>${MED[md]}</b>` + (md < 3 ? ` · золото до ${fmt(RUN.def.gold)}` : "");
    if (before < 3 && golds() >= 3) html += "<br>👑 Відкрито шолом «Корона»!";
    const nx = RUN.mapIdx + 1 === N1 ? null : ALL[RUN.mapIdx + 1];
    m.done = 1; save(); RUN.next = nx ? RUN.mapIdx + 1 : null;
    if (RUN.mapIdx >= N1 && MAPS2.every((d) => P.maps[d.id] && P.maps[d.id].done)) giveItem("kubok", 2600);
    html += rewards(m);
    if (window.TROF && MAPS.every((d) => P.maps[d.id] && P.maps[d.id].done)) setTimeout(() => TROF.award("fririder"), 2500);
    xpN = 5 * md;
    if (window.XP && xpN) { try { const r = XP.gain(`fririder:free:${RUN.def.id}:${md}`, xpN, "fririder"); if (r) html += `<br>⭐ +${xpN} XP` } catch (e) { } }
  } else if (RUN.from != null) html += "<br>Це проба з середини. Щоб поділитися трасою, проїдь її від самого старту.";
  else {
    const h = hashTrack(RUN.def), v = P.verified[h] || (P.verified[h] = {});
    const rec = v.best == null || t < v.best; if (rec) v.best = +t.toFixed(2); v.ok = 1; save();
    html += rec ? " — новий рекорд цієї траси!" : ` (рекорд ${fmt(v.best)})`;
    if (RUN.mode === "test") html += "<br>✅ Траса пройдена автором: тепер нею можна поділитися.";
  }
  showMsg("🏁 Фініш!", html, "win");
}
const SKRT = $("#mSkr").textContent;
function showMsg(h, t, kind) {
  $("#flash").hidden = true; $("#mH").textContent = h; $("#mT").innerHTML = t; $("#msg").hidden = false;
  $("#mAgain").hidden = kind === "bugfin"; $("#mReport").hidden = !(RUN.mode === "bug"); const fl = kind === "crash" && !!S.cp; $("#mFlag").hidden = !fl; $("#mAgain").textContent = fl ? "↻ Спочатку" : "↻ Ще раз"; $("#mAgain").classList.toggle("ghost", fl);
  $("#mBuild").hidden = RUN.mode !== "test"; $("#mSkr").hidden = kind !== "win" || RUN.mode === "fixed"; const tab = kind === "win" && !!window.DANI && DANI.ready("frid"), sk = $("#mSkr"); sk.disabled = false; sk.dataset.tab = tab ? 1 : ""; sk.textContent = tab ? DANI.G.frid.btn : SKRT;
  $("#mNext").hidden = !(kind === "win" && RUN.mode === "free" && RUN.next != null);
  (kind === "bugfin" ? $("#mReport") : fl ? $("#mFlag") : $("#mAgain")).focus();
}
function keysOff() { for (const k in keys) keys[k] = 0; $$(".tb.on").forEach((b) => b.classList.remove("on")) }

/* нагороди за трюки: на фініші показуємо очки, один виклик і найближчу нагороду */
function rewards(m) {
  let h = "", p = S.tp; const cs = contracts(RUN.def, RUN.mapIdx, medalOf(RUN.def, S.t) === 3), i = m.con || 0, c = cs[i];
  if (c) { if (c.f(S)) { m.con = i + 1; p += 150; h += `<br>🎯 Виклик виконано: ${c.t} <b>+150</b>`; try { window.XP && XP.gain(`fririder:con:${RUN.def.id}:${i}`, 5, "fririder") } catch (e) { } } else h += `<br>🎯 Виклик: ${c.t}` }
  const was = P.tp; P.tp += p; if (p > (m.tr || 0)) m.tr = p; const got = UNLOCK.filter((u) => u.at > was && u.at <= P.tp), nx = UNLOCK.find((u) => u.at > P.tp);
  got.forEach((u) => { P.un[u.v] = 1; if (u.k === "item") giveItem(u.v, 900) }); save();
  h = `<br>🌀 Трюки: <b>${p}</b> очок` + h; if (got.length) h += got.map((u) => `<br>🎁 Відкрито: <b>${u.e} ${u.n}</b>${u.k === "item" ? "" : " (у «Мій роверист»)"}`).join("");
  else if (nx) { const a = (UNLOCK[UNLOCK.indexOf(nx) - 1] || { at: 0 }).at; h += `<span class="un"><span>🎁 ${nx.e} ${nx.n}: ще ${nx.at - P.tp} ${(n=>n%10===1&&n%100!==11?"очко":n%10>1&&n%10<5&&(n%100<12||n%100>14)?"очки":"очок")(nx.at - P.tp)}</span><i><i style="width:${Math.max(4, Math.round((P.tp - a) / (nx.at - a) * 100))}%"></i></i></span>` }
  return h;
}
function giveItem(k, wait) { // предмет у рюкзак, один раз
  P.it = P.it || {}; if (P.it[k]) return; const d = ITEMS[k];
  setTimeout(() => { if (!window.SKR || P.it[k]) return; const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 512; c.getContext("2d").drawImage(im, 0, 0, 512, 512); SKR.put({ kind: "item", name: d.n, img: c, from: "fririder", origin: "reward" }).then(() => { P.it[k] = 1; save(); toast(`🎒 «${d.n}» у твоєму рюкзаку!`) }, () => { }) }; im.src = "data:image/svg+xml;utf8," + encodeURIComponent(d.svg) }, wait);
}

/* привид рекорду */
function saveGhost(id) { try { localStorage.setItem("fririder-g-" + id, JSON.stringify(S.rec)) } catch (e) { } }
function loadGhost(id) { try { return JSON.parse(localStorage.getItem("fririder-g-" + id) || "null") } catch (e) { return null } }

/* ================= режими й екрани ================= */
let mode = "home";
function go(m) {
  mode = m; document.body.dataset.mode = m; if (m === "game" && RUN) document.body.dataset.tr = RUN.mapIdx == null ? "svoia" : (RUN.mode === "bug" ? "b" : "t") + (RUN.mapIdx + 1); /* для site/kroky.js */ keysOff(); const nx = document.querySelector(".skr-nx"); if (nx) nx.remove();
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
function drawHome() { $("#lite").checked = P.lite; const n = ALL.filter((d) => passed(d.id)).length; $("#hProg").textContent = `Пройдено трас: ${n} з ${ALL.length} · 🥇 ${golds()}${P.tp ? ` · 🌀 ${P.tp}` : ""}` }

let mapsMode = "free", mapsTab = "maps";
function mapOpen(i) { return i === 0 || i === N1 || passed(ALL[i - 1].id) || passed(ALL[i].id) }
const TH = {};
function thumb(m) { // силует траси на картці
  if (TH[m.id]) return TH[m.id]; const B = build(m), x0 = B.x0 - 7, x1 = B.x1 + 7, y0 = B.y0 - 4, y1 = B.y1 + 6, w = x1 - x0, k = Math.max(1, Math.min(1.6, w / (y1 - y0) / 2.4)), h = (y1 - y0) * k, r = Math.max(1.1, w * .013); // довгі траси трохи витягуємо вгору, щоб форму було видно на малій картці
  const f = ([x, y]) => (Math.max(x0 - 2, Math.min(x1 + 2, x)) - x0).toFixed(1) + " " + ((y1 - Math.max(y0 - 2, Math.min(y1 + 2, y))) * k).toFixed(1), ring = (q) => "M" + q.map(f).join("L") + "Z";
  return TH[m.id] = `<svg class="th" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" aria-hidden="true">${(B.grav || []).map((z) => `<rect x="${z[0] - x0}" y="${(y1 - z[3]) * k}" width="${z[2] - z[0]}" height="${(z[3] - z[1]) * k}" fill="#c23bd6" opacity=".45"/>`).join("")}${B.pieces.map((p) => `<path d="${ring(p.pts)}${(p.holes || []).map(ring).join("")}" fill-rule="evenodd" fill="${p.c}"/>`).join("")}${(B.loops || []).map((l) => `<ellipse cx="${l.x - x0}" cy="${(y1 - l.y) * k}" rx="${l.R}" ry="${l.R * k}" fill="none" stroke="#ffd98a" stroke-width="${r.toFixed(1)}"/>`).join("")}${B.shapes.map((s) => `<circle cx="${s.x - x0}" cy="${((y1 - s.y) * k).toFixed(1)}" r="${r.toFixed(1)}" fill="#ff5d7a"/>`).join("")}</svg>`;
}
const tags = (m) => { const B = build(m), g = B.goal ? EL.GOALS[B.goal.t] : null, a = EL.inTrack(B).filter((k) => k !== "cave"); return (a.length ? " · " + a.slice(0, 3).map((k) => `<span title="${EL.ELEM[k].n}">${EL.ELEM[k].e}</span>`).join("") : "") + (g ? `<br><span class="gl2">${g.e} ${g.n}</span>` : "") };
function drawMaps() {
  $("#mapsH").textContent = mapsMode === "bug" ? "🐞 Ловець багів: обери трасу" : "🚲 Вільна їзда: обери трасу";
  $("#gradeRow").hidden = mapsMode !== "bug"; $("#mapTabs").hidden = false;
  $$("#gradeRow button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.g === P.grade)));
  $$("#mapTabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.t === mapsTab)));
  const tab = mapsTab; if (mapsMode === "bug" && tab === "my") { mapsTab = "maps"; return drawMaps() }
  $("#mapTabs [data-t=my]").hidden = mapsMode === "bug";
  if (tab !== "my") {
    $("#mapGrid").innerHTML = (tab === "new" ? MAPS2 : MAPS).map((m, j) => {
      const i = tab === "new" ? N1 + j : j, th = m.free ? thumb(m) : "", con = mapsMode !== "bug" && passed(m.id) ? ` · 🎯 ${P.maps[m.id].con || 0}/3` : "";
      const s = P.maps[m.id] || {}, bs = (s.bug || {})[P.grade];
      if (mapsMode !== "bug" && !mapOpen(i)) return `<button type="button" class="mc lock" data-lock="${i}">${th}<span class="mn">🔒</span><b>${esc(m.n)}</b><small>${m.k} клас${tags(m)}</small><span class="ms">пройди трасу ${i} до фінішу</span></button>`;
      return `<button type="button" class="mc" data-i="${i}">${th}<span class="mn">${i + 1}</span><b>${esc(m.n)}</b><small>${m.k} клас${tags(m)}</small>
        <span class="ms">${mapsMode === "bug" ? (bs != null ? "🐞 " + "⭐".repeat(bs) + "☆".repeat(3 - bs) : "🐞 ще не тестовано") : (s.best != null ? `${MED[s.medal || 1].split(" ")[0]} ${fmt(s.best)}${con}` : passed(m.id) ? `${s.medal ? MED[s.medal].split(" ")[0] : "✅"} траса оновлена${con}` : "ще не пройдено")}</span></button>`;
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
  if (b.dataset.i != null) { const i = +b.dataset.i; mapsMode === "bug" ? startBug(i) : startRun({ mode: "free", def: ALL[i], mapIdx: i }) }
  else if (b.dataset.lock != null) toast(`🔒 Спершу доїдь до фінішу траси ${b.dataset.lock}`)
  else if (b.dataset.my != null) { const t = P.my[+b.dataset.my]; openMyMenu(+b.dataset.my, t) }
  else if (b.dataset.new) { draft = fixDraft(START()); draftIdx = -1; sel = 0; saveDraft(); go("build") }
  else if (b.dataset.code) askCode();
  else if (b.dataset.skr) trackFromSkr();
};
function openMyMenu(i, t) {
  modal(`<h2>🛠 ${esc(t.n)}</h2><p>${t.seg.length} відрізків. Що робимо?</p><div class="row"><button class="btn" data-a="ride">▶ Їхати</button><button class="btn ghost" data-a="edit">✏️ Змінити</button><button class="btn ghost" data-a="del">🗑 Видалити</button></div>`, (a, close) => {
    if (a === "ride") { close(); startRun({ mode: "free", def: t }) }
    if (a === "edit") { close(); draft = fixDraft(JSON.parse(JSON.stringify(t))); draftIdx = i; sel = 0; saveDraft(); go("build") }
    if (a === "del") { if (confirm("Видалити трасу «" + t.n + "»?")) { P.my.splice(i, 1); save(); close(); drawMaps() } }
  });
}

/* ---- запуск заїзду ---- */
function startRun(o) {
  RUN = { pins: [], bugs: new Set(), ...o }; RUN.sy = RUN.mode === "free" && window.SYLA ? SYLA.kind("fririder") : "";
  loadTrack(RUN.def, RUN.bugs);
  if (gameRider) game.remove(gameRider);
  gameRider = makeRider(RUN.mode !== "bug" ? dress() : P, { noHelmet: bug("helmet") }); game.add(gameRider); if (RUN.mode !== "bug") legend(gameRider);
  let tc = P.cTrail; if (bug("trail")) tc = COLS.find((c) => c !== P.cTrail && c !== "#ffffff");
  trail.forEach((t) => t.material.color.set(tc));
  if (ghost) { game.remove(ghost); ghost = null } ghostData = null;
  if (RUN.mode === "free" && RUN.mapIdx != null) { ghostData = loadGhost(RUN.def.id); if (ghostData && ghostData.length > 6) { ghost = makeRider(P, { ghost: true }); game.add(ghost) } }
  $("#bugBar").hidden = RUN.mode !== "bug";
  $("#hSL").textContent = isB() ? "Фігури" : "Баги";
  const con = RUN.mode === "free" && RUN.mapIdx != null ? contracts(RUN.def, RUN.mapIdx)[(P.maps[RUN.def.id] || {}).con || 0] : null;
  $("#tipD").innerHTML = (isB() && !T.B.goal ? "Збери всі фігури, потім до фінішу 🏁" : isB() ? EL.goalOf(T.B).tip(T.B.goal, T.B).replace("🐞", "").replace(/багів/g, "фігур") : EL.goalOf(T.B).tip(T.B.goal, T.B)) + (T.B.free ? " Їдь за стрілками." : "") + (news(T.B) || "<br>Не торкайся траси головою.") + (con ? `<br><b class="cn">🎯 Виклик: ${con.t}</b>` : "") + (RUN.sy ? `<br><b class="cn">${SYLA.KIND[RUN.sy].e} ${SYLA.KIND[RUN.sy].n}:</b> ${SYLA.fx("fririder", RUN.sy)}` : "") + (RUN.mode === "fixed" ? `<br><b class="cn">🔧 Виправлено: ${RUN.fixed.map((b) => esc(b.s || b.n)).join("; ")}</b><br>Проїдь ще раз і перевір, що тепер усе працює.` : "");
  $("#runName").textContent = RUN.mode === "bug" ? `🐞 Тестова збірка · ${RUN.def.n}` : RUN.mode === "fixed" ? `✅ Виправлена версія · ${RUN.def.n}` : RUN.mode === "test" ? `🛠 Тест-драйв · ${RUN.def.n}` : RUN.def.n;
  if (RUN.from != null) { const B = T.B, a = B.at[RUN.from + 1] || [4, 0], q = [1.6, 0, -1, -2.4, -4, -6, 3, 5]; B.start = { x: 4, y: 0 }; for (const d of q) { B.start = { x: Math.max(4, a[0] + d), y: a[1] + .1 }; if (restOk(B.start)) break } B.shapes.forEach((s, i) => { if (s.x < B.start.x - 1 && !s.run) RUN.skip = [...(RUN.skip || []), i] }); $("#runName").textContent = `🛠 Проба звідси · ${RUN.def.n}` }
  go("game"); reset();
}
/* чи стоїть ровер на цьому місці рівно (для проби з середини траси) */
function restOk(st) { const n = newState({ ...T.B, start: st }, P.frame); let bad = false; const ev = { crash() { bad = true }, fin() { }, shape() { }, early() { }, trick() { } }, K = { gas: 0, brake: 0, left: 0, right: 0 }; for (let i = 0; i < 160 && !bad; i++) fizStep(T, n, K, () => false, ev); return !bad && Math.abs((n.pts[0].x + n.pts[1].x) / 2 - st.x) < 3 && n.pts[0].y > st.y - 1.5 }
function startBug(i) {
  const G = GRADES[P.grade], def = ALL[i], gi = Object.keys(GRADES).indexOf(P.grade), lb = build(def).labels.some((l) => l.num != null);
  const pool = BUGS.filter((b) => (b.g || 0) <= gi && !(def.free && def.free.goal && ((b.id === "gate" && def.free.goal.t === "some") || (b.id === "timer" && def.free.goal.t === "time"))) && (b.need === "label" ? lb : b.need === "first" ? i < N1 : b.need === "open" ? !(def.free && def.free.cave) : b.need === "free" ? !!def.free : true)).sort(() => Math.random() - .5);
  const sp = pool.findIndex((b) => b.hunt); if (sp > 0) pool.unshift(...pool.splice(sp, 1)); // один баг на заїзд треба шукати дослідом: трюком чи розворотом
  const on = pool.slice(0, G.bugs), off = pool.slice(G.bugs, G.bugs + G.extra), dec = DECOYS.slice().sort(() => Math.random() - .5).slice(0, G.decoys);
  const items = [...on.map((b) => ({ ...b, real: true })), ...off.map((b) => ({ ...b, real: false })), ...dec.map((b) => ({ ...b, decoy: true }))].sort(() => Math.random() - .5);
  if (window.GL) GL.init({ id: "fririder", title: "Фрірайдер NY · Ловець багів", k: G.n, set: "Ловець багів", total: N1, unit: "трас" });
  modal(`<h2>🐞 Ти — тестувальник гри</h2><p>Розробники зібрали нову версію траси «${esc(def.n)}», але в ній є <b>баги</b>. Проїдь трасу (можна кілька разів) і уважно дивись: що працює не так, як мало б?</p>
    <ul class="ul"><li>Помітив щось дивне? Тисни <b>🐞 Баг!</b> (або клавішу B). Гра стане на паузу, ти назвеш баг, і розробники <b>одразу його виправлять</b>. Далі можна їхати або почати трасу заново.</li><li>Хибна тривога (назвав те, що не є багом) — мінус бал.</li><li>Після фінішу або кнопкою <b>📋 Звіт</b> заповниш звіт тестувальника.</li><li>Один баг не видно, якщо просто їхати: <b>роби досліди</b>. Зроби сальто, розвернись, перевір правила гри.</li><li>Обережно: деякі дивні речі — не баги, а правила гри.</li></ul>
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
    <div class="row"><button class="btn" data-a="fixed">▶ Проїхати виправлену версію</button><button class="btn ghost" data-a="again">🔁 Нова збірка</button>${window.GL ? '<button class="btn ghost" data-a="send">📤 Вчителю</button>' : ""}<button class="btn ghost" data-a="maps">До трас</button></div>
    <div class="next"><div class="lbl">✨ Що далі?</div><a href="#" data-a="build">🛠 Збудуй свою трасу й дай другу протестувати</a></div>`, (a, close) => {
    if (a === "fixed") { close(); startRun({ mode: "fixed", def: RUN.def, mapIdx: RUN.mapIdx, fixed: RUN.items.filter((x) => x.real), grade: RUN.grade }) }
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
$("#mFlag").onclick = () => toFlag();
$("#mNext").onclick = () => { const i = RUN.next; if (i != null) startRun({ mode: "free", def: ALL[i], mapIdx: i }) };
$("#mReport").onclick = () => openReport();
$("#mBuild").onclick = () => go("build");
$("#mSkr").onclick = (e) => e.currentTarget.dataset.tab ? DANI.offer("frid", e.currentTarget) : skrRider();
$("#mMaps").onclick = () => RUN.mode === "test" ? go("build") : go("maps");
$("#again").onclick = () => reset();
$("#toMaps").onclick = () => RUN.mode === "test" ? go("build") : go("maps");
$("#pin").onclick = () => catchBug();
/* 🐞 Баг! — пауза, учень називає баг, і якщо він справжній, баг одразу виправляється */
function fixBug(id) {
  RUN.bugs.delete(id);
  if (id === "sink") Object.assign(T, coll(T.B));
  if (id === "label" && T.wrong >= 0) T.labelEls[T.wrong].textContent = T.B.labels[T.wrong].t;
  if (id === "helmet") { game.remove(gameRider); gameRider = makeRider(P); game.add(gameRider) }
  if (id === "trail") trail.forEach((t) => t.material.color.set(P.cTrail));
  if (id === "keep") T.shapeMeshes.forEach((m, i) => { if (S.got[i]) m.visible = false });
  if (id === "timer") S.shown = S.t;
  if (id === "arrow" && fx.wrongA >= 0) { fx.arrows[fx.wrongA].rotation.z -= Math.PI; fx.wrongA = -1 }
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
  if (e.code === "KeyR") { e.preventDefault(); reset() }
  else if (e.code === "Space" && S.over) { e.preventDefault(); if (e.repeat) return; !$("#msg").hidden && !$("#mFlag").hidden ? toFlag() : reset() }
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
function startMove() { if (!S.run) { if (sy("chas") && !S.t) for (const p of S.pts) p.px = p.x - 7 * DT; S.run = true; $("#tip").hidden = true; if (ghost) ghost.visible = true } }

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
  $("#hel").innerHTML = Object.entries(HELMETS).map(([k, [e, n]]) => { const u = UNLOCK.find((x) => x.k === "helmet" && x.v === k), lock = (k === "korona" && golds() < 3) || (u && !P.un[k]); return `<button type="button" class="tile${P.helmet === k ? " sel" : ""}${lock ? " lock" : ""}" data-k="${k}" ${lock ? "disabled" : ""} aria-pressed="${P.helmet === k}"><span>${lock ? "🔒" : e}</span><small>${lock ? (u ? `${u.at} 🌀` : "3 золоті медалі") : n}</small></button>` }).join("");
  sw("#cF", "cFrame"); sw("#cR", "cRim"); sw("#cS", "cSuit"); sw("#cH", "cHelm"); sw("#cC", "cCape"); sw("#cT", "cTrail");
  $("#trl").innerHTML = [["std", "⚪", "Кульки"], ["iskry", "✨", "Іскри"], ["veselka", "🌈", "Веселка"]].map(([k, e, n]) => { const u = UNLOCK.find((x) => x.k === "trail" && x.v === k), lock = u && !P.un[k]; return `<button type="button" class="tile${P.trail === k ? " sel" : ""}${lock ? " lock" : ""}" data-k="${k}" ${lock ? "disabled" : ""} aria-pressed="${P.trail === k}"><span>${lock ? "🔒" : e}</span><small>${lock ? `${u.at} 🌀` : n}</small></button>` }).join("");
  $("#cape").checked = P.cape;
  $("#stk").innerHTML = P.sticker ? `<img src="${P.sticker}" alt="Наліпка"><button type="button" class="btn ghost sm" id="stkDel">Прибрати</button>` : `<span class="desc">Візьми свого героя з рюкзака 🎒 — він стане прапорцем на ровері.</span>`;
  const d = $("#stkDel"); if (d) d.onclick = () => { P.sticker = null; save(); loadSticker().then(drawEditor) };
  $("#st").innerHTML = stats().map(([n, v, c]) => `<div class="lbl">${n}</div><div class="bar"><div style="width:${Math.round(v * 100)}%;background:${c}"></div></div>`).join("");
  rebuildShop();
}
$("#frm").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; P.frame = b.dataset.k; save(); drawEditor() };
$("#hel").onclick = (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; P.helmet = b.dataset.k; save(); drawEditor() };
$("#trl").onclick = (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; P.trail = b.dataset.k; save(); drawEditor() };
$("#cape").onchange = (e) => { P.cape = e.target.checked; save(); drawEditor() };
/* 🎙 свої звуки з МультСтудії: вибір лише тут, у гаражі */
const ZV = [["mus", "🎵 У заїзді"], ["fin", "🏁 На фініші"], ["fall", "💥 Коли впав"]];
function drawZv() { if (window.SVZ) SVZ.panel($("#zv"), "frid", ZV, { btn: "btn sm", ghost: "btn ghost sm", on: (s, r) => { Music.own(); if (r) { window.XP && XP.gain("fririder:zvuk", 5, "fririder"); if (s === "mus") setTimeout(() => Music.demo(), 300) } }, test: (s) => s === "mus" && Music.demo() }) }
function zvFromHash(r) { if (!r || r.kind !== "sound" || !window.SVZ) return; SVZ.take("frid", ZV, r).then((s) => { go("ed"); $('#tabs [data-p="pZ"]').click(); if (s) Music.own() }) }
$("#nm").oninput = (e) => { P.name = e.target.value.slice(0, 16); save() };
$("#tabs").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#tabs button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
  $$(".pane").forEach((p) => p.hidden = p.id !== b.dataset.p); if (b.dataset.p === "pZ") drawZv();
};
$("#rnd").onclick = () => {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  Object.assign(P, { frame: pick(Object.keys(FRAMES)), cFrame: pick(COLS), cRim: pick(COLS), cSuit: pick(COLS), cHelm: pick(COLS), cCape: pick(COLS), cTrail: pick(COLS), cape: Math.random() < .6, helmet: pick(Object.keys(HELMETS).filter((k) => (k !== "korona" || golds() >= 3) && !UNLOCK.some((u) => u.v === k && !P.un[k]))) });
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
/* Палітра, поверхні, цілі й підказки беруться зі спільних списків (trasy.js: SEG, COVER, TGOALS; elementy.js: ELEM, GOALS),
   тож новий елемент гри з'являється тут сам. */
let draft = null, draftIdx = -1, sel = 0, palTab = "road", zoom = innerWidth < 700 ? 1 : 0, undo = [], redo = [], snap = "";
const START = () => ({ n: "Моя траса", seg: [{ t: "wave", L: 20, A: 1, k: 2, s: 1 }, { t: "ramp", L: 8, a: 25 }, { t: "gap", L: 4, s: 1 }, { t: "land", L: 10, h: 3 }] });
const READY = [
  ["❄️", "Крижана гірка", "лід і розгін", { seg: [{ t: "down", L: 14, h: 4 }, { t: "flat", L: 10, m: "ice" }, { t: "up", L: 14, h: 3, m: "ice", s: 1 }, { t: "flat", L: 8 }, { t: "pit", L: 18, d: 4, m: "ice", s: 1 }, { t: "flat", L: 8 }, { t: "wave", L: 24, A: 1.2, k: 2, m: "ice", s: 1 }] }],
  ["🛗", "Завод платформ", "зачекай і заїдь", { seg: [{ t: "plat", L: 20, T: 8, s: 1 }, { t: "flat", L: 12 }, { t: "lift", h: 6, T: 8, s: 1 }, { t: "flat", L: 14, s: 1 }, { t: "plat", L: 18, T: 8, s: 1 }, { t: "flat", L: 12 }] }],
  ["🔘", "Якщо, то…", "вимикачі й двері", { seg: [{ t: "door", L: 14, h: 1.5, s: 1 }, { t: "climb", L: 8, h: 3 }, { t: "door", L: 18, h: 3, s: 1 }, { t: "drop", h: 3, s: 1 }, { t: "flat", L: 10 }, { t: "door", L: 22, h: 4 }] }],
  ["🎪", "Цирк", "батути, петля, трюки", { seg: [{ t: "ramp", L: 8, a: 20 }, { t: "gap", L: 4 }, { t: "spr", L: 14, s: 1 }, { t: "gap", L: 3 }, { t: "spr", L: 14, s: 1 }, { t: "gap", L: 3 }, { t: "flat", L: 18 }, { t: "loop", R: 4.6, s: 1 }, { t: "bumps", n: 3, r: 2, d: 7, s: 1 }], g: { t: "trick", n: 400 } }],
];
const fixDraft = (d) => { d.seg = d.seg.filter((x) => SEG[x.t]).slice(0, 40).map(clampSeg); return d };
function loadDraft() { try { draft = JSON.parse(localStorage.getItem("fririder-draft") || "null") } catch (e) { } if (!draft || !Array.isArray(draft.seg)) draft = START(); fixDraft(draft); snap = JSON.stringify(draft) }
/* кожна зміна запам'ятовується: ↶ скасувати, ↷ повернути. Рух повзунка — одна зміна */
let snT = 0;
function saveDraft(soft) {
  try { localStorage.setItem("fririder-draft", JSON.stringify(draft)) } catch (e) { }
  const put = () => { snT = 0; const n = JSON.stringify(draft); if (n === snap) return; undo.push(snap); if (undo.length > 60) undo.shift(); redo = []; snap = n; undoBtn() };
  if (soft) { if (!snT) snT = -1; clearTimeout(snT); snT = setTimeout(put, 500) } else { if (snT) clearTimeout(snT); put() }
}
function back1(a, b) { if (snT) { clearTimeout(snT); saveDraft() } if (!a.length) return; b.push(snap); snap = a.pop(); draft = JSON.parse(snap); try { localStorage.setItem("fririder-draft", snap) } catch (e) { } drawBuild() }
function undoBtn() { $("#bUndo").disabled = !undo.length; $("#bRedo").disabled = !redo.length }
$("#bUndo").onclick = () => back1(undo, redo); $("#bRedo").onclick = () => back1(redo, undo);
addEventListener("keydown", (e) => { if (mode !== "build" || !(e.ctrlKey || e.metaKey) || /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== "range" || document.querySelector(".ov")) return; if (e.code === "KeyZ") { e.preventDefault(); e.shiftKey ? back1(redo, undo) : back1(undo, redo) } if (e.code === "KeyY") { e.preventDefault(); back1(redo, undo) } });
const fmtN = (v) => String(+(+v).toFixed(2)).replace(".", ",");
function segCode(s) {
  const d = SEG[s.t], args = (s.t === "fn" ? `y = ${s.e}; ` : "") + d.p.map(([k, n]) => `${n.split(",")[0]} ${fmtN(s[k])}`).join(", ") + (s.m ? `, ${COVER[s.m][1]}` : "");
  return `${s.rep > 1 ? `<i>повтори ${s.rep}:</i> ` : ""}<b>${d.n.toLowerCase()}</b>(${esc(args)})${s.s === 2 ? " 🐞↕" : s.s ? " 🐞" : ""}`;
}
function drawCode() { $("#code").innerHTML = `<div class="cl fixed">0. <b>старт</b>(рівно 12 м)</div>` + draft.seg.map((s, i) => `<button type="button" class="cl${i === sel ? " sel" : ""}" data-i="${i}">${i + 1}. ${segCode(s)}</button>`).join("") + `<div class="cl fixed">${draft.seg.length + 1}. <b>фініш</b>(рівно 16 м)</div>` }
function drawStat() { const B = build(draft), v = P.verified[hashTrack(draft)]; $("#bStat").innerHTML = `Довжина ${Math.round(B.len)} м · багів 🐞 ${B.shapes.length} · відрізків ${draft.seg.length} з 40 · ${v && v.ok ? `<span class="okt">✅ пройдена автором (${fmt(v.best)})</span>` : `<span class="wt">⚠ ще не пройдена — зроби тест-драйв</span>`}` }
function drawPal() {
  $("#palT").innerHTML = Object.entries(GROUPS).map(([k, n]) => `<button type="button" data-g="${k}" aria-selected="${k === palTab}">${n}</button>`).join("");
  $("#pal").innerHTML = Object.entries(SEG).filter(([, d]) => d.g === palTab).map(([k, d]) => `<button type="button" data-t="${k}"><span>${d.e}</span>${d.n}${d.nw ? " <i>нове</i>" : ""}</button>`).join("");
}
$("#palT").onclick = (e) => { const b = e.target.closest("button"); if (b) { palTab = b.dataset.g; drawPal() } };
function drawGoal() {
  const g = draft.g || { t: "all" }, d = TGOALS[g.t]; $("#goalR").innerHTML = `<label>🏁 Ціль траси <select id="gSel">${Object.keys(TGOALS).map((k) => `<option value="${k}"${k === g.t ? " selected" : ""}>${EL.GOALS[k].e} ${EL.GOALS[k].n}</option>`).join("")}</select></label>` + (d ? `<label><span>${d[1]}</span><input type="range" id="gN" min="${d[2]}" max="${d[3]}" step="${d[4]}" value="${g.n}"><output>${g.n}</output></label>` : "");
}
$("#goalR").addEventListener("change", (e) => { if (e.target.id !== "gSel") return; const t = e.target.value, d = TGOALS[t]; if (t === "all") delete draft.g; else draft.g = d ? { t, n: d[5] } : { t }; saveDraft(); drawBuild() });
$("#goalR").addEventListener("input", (e) => { if (e.target.id !== "gN") return; draft.g.n = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; saveDraft(true); refreshBuild() });
function drawBuild() {
  if (!draft) loadDraft();
  if (sel >= draft.seg.length) sel = draft.seg.length - 1; if (sel < 0) sel = 0;
  $("#bName").value = draft.n; drawPal(); drawGoal(); drawCode(); drawParams(); drawPreview(true); drawStat(); undoBtn();
}
function drawParams() {
  const s = draft.seg[sel], box = $("#prm");
  if (!s) { box.innerHTML = `<p class="desc">Додай відрізок із палітри.</p>`; return }
  const d = SEG[s.t], help = { plat: "mv", lift: "mv", wind: "wind", door: "dr", grav: "grav", loop: "loops", spr: "spr" }[s.t];
  box.innerHTML = `<div class="ph"><b>${d.e} ${sel + 1}. ${d.n}</b><span><button type="button" data-m="up" aria-label="Раніше">←</button><button type="button" data-m="dn" aria-label="Пізніше">→</button><button type="button" data-m="dup" aria-label="Копія">⧉</button><button type="button" data-m="del" aria-label="Видалити">🗑</button></span></div>` +
    (help ? `<p class="desc">${EL.ELEM[help].d}</p>` : "") +
    (s.t === "fn" ? `<label class="pl">y = <input id="fnE" value="${esc(s.e)}" maxlength="60" autocomplete="off" spellcheck="false"></label><p class="desc" id="fnM">Можна: x, числа, + − * / ^ ( ), sin, cos, abs, sqrt. Приклад: 0.5*sin(x), 0.02*x^2</p>` : "") +
    (s.t === "draw" ? `<p class="desc">Веди пальцем або мишкою: дорога піде за лінією.</p><canvas id="pad" width="640" height="300" aria-label="Поле для малювання рельєфу"></canvas><div class="row"><button type="button" class="btn ghost sm" data-m="smooth">〰️ Згладити</button><button type="button" class="btn ghost sm" data-m="flat">➖ Вирівняти</button></div>` : "") +
    d.p.map(([k, n, mn, mx, st]) => `<label class="pl"><span>${n}</span><input type="range" min="${mn}" max="${mx}" step="${st}" value="${s[k]}" data-k="${k}"><output>${fmtN(s[k])}</output></label>`).join("") +
    `<label class="pl"><span>повторити разів (цикл)</span><input type="range" min="1" max="10" step="1" value="${s.rep || 1}" data-k="rep"><output>${s.rep || 1}</output></label>` +
    (/^(gap|spr|plat|lift)$/.test(s.t) ? "" : `<div class="chs"><span>Поверхня</span>${Object.entries(COVER).map(([k, [e, n]]) => `<button type="button" data-cov="${k}" aria-pressed="${(s.m || "") === k}">${e} ${n}</button>`).join("")}</div>`) +
    `<div class="chs"><span>Баг 🐞</span>${[["", "немає"], ["1", "є"], ["2", "літає ↕"]].map(([k, n]) => `<button type="button" data-bug="${k}" aria-pressed="${String(s.s || "") === k}">${n}</button>`).join("")}</div>`;
  if (s.t === "draw") padDraw();
}
/* малювання рельєфу: 17 точок по висоті від −6 до 8 м */
const PY = (v) => 300 - (v + 6.5) / 15 * 300, PV = (y) => Math.max(-6, Math.min(8, +((300 - y) / 300 * 15 - 6.5).toFixed(1)));
function padDraw() {
  const c = $("#pad"), s = draft.seg[sel]; if (!c || s.t !== "draw") return; const x = c.getContext("2d"), Y = s.y || (s.y = DRAW0.slice()), n = Y.length - 1, X = (i) => 14 + i / n * 612;
  x.fillStyle = "#0e0b24"; x.fillRect(0, 0, 640, 300); x.strokeStyle = "#ffffff1c"; x.lineWidth = 1; for (let v = -6; v <= 8; v += 2) { x.beginPath(); x.moveTo(0, PY(v)); x.lineTo(640, PY(v)); x.stroke() }
  x.beginPath(); x.moveTo(X(0), 300); for (let i = 0; i <= 160; i++) { const u = i / 160 * n, k = Math.min(n - 1, Math.floor(u)), f = u - k, e = f * f * (3 - 2 * f); x.lineTo(X(u), PY(Y[k] + (Y[k + 1] - Y[k]) * e)) } x.lineTo(X(n), 300); x.closePath(); x.fillStyle = "#3f7fd6"; x.fill(); x.strokeStyle = "#e9f6ff"; x.lineWidth = 7; x.lineJoin = "round"; x.stroke();
  x.fillStyle = "#ffd166"; Y.forEach((v, i) => { x.beginPath(); x.arc(X(i), PY(v), 6, 0, 7); x.fill() });
}
let padL = null;
function padAt(e) { const c = $("#pad"), r = c.getBoundingClientRect(), s = draft.seg[sel], n = s.y.length - 1, x = (e.clientX - r.left) / r.width * 640, y = (e.clientY - r.top) / r.height * 300, i = Math.max(0, Math.min(n, (x - 14) / 612 * n)), v = PV(y); const a = padL || [i, v], lo = Math.min(a[0], i), hi = Math.max(a[0], i); for (let k = Math.ceil(lo - .5); k <= Math.floor(hi + .5); k++) if (k >= 0 && k <= n) { const t = hi - lo < .01 ? 1 : Math.max(0, Math.min(1, (k - a[0]) / (i - a[0]))); s.y[k] = +(a[1] + (v - a[1]) * t).toFixed(1) } padL = [i, v]; padDraw(); refreshBuild() }
$("#prm").addEventListener("pointerdown", (e) => { if (e.target.id !== "pad") return; e.preventDefault(); try { e.target.setPointerCapture(e.pointerId) } catch (x) { } padL = null; padAt(e) });
$("#prm").addEventListener("pointermove", (e) => { if (e.target.id === "pad" && padL) padAt(e) });
["pointerup", "pointercancel"].forEach((t) => $("#prm").addEventListener(t, (e) => { if (e.target.id === "pad" && padL) { padL = null; saveDraft(); refreshBuild() } }));
$("#prm").addEventListener("input", (e) => {
  const s = draft.seg[sel]; if (!s) return;
  if (e.target.dataset.k) { const k = e.target.dataset.k, v = +e.target.value; if (k === "rep") { if (v > 1) s.rep = v; else delete s.rep } else s[k] = v; e.target.nextElementSibling.textContent = fmtN(v) }
  if (e.target.id === "fnE") { const ok = !!compileFn(e.target.value); e.target.classList.toggle("bad", !ok); $("#fnM").textContent = ok ? "Формула працює ✅" : "Не розумію формулу. Можна: x, числа, + − * / ^ ( ), sin, cos, abs, sqrt."; if (ok) s.e = e.target.value.trim() }
  saveDraft(true); refreshBuild();
});
let rbT = 0;
function refreshBuild() { clearTimeout(rbT); rbT = setTimeout(() => { drawCode(); drawPreview(); drawStat() }, 60) }
$("#prm").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const m = b.dataset.m, a = draft.seg, s = a[sel];
  if (b.dataset.cov != null) { if (b.dataset.cov) s.m = b.dataset.cov; else delete s.m }
  if (b.dataset.bug != null) { if (b.dataset.bug) s.s = +b.dataset.bug; else delete s.s }
  if (m === "up" && sel > 0) { [a[sel - 1], a[sel]] = [a[sel], a[sel - 1]]; sel-- }
  if (m === "dn" && sel < a.length - 1) { [a[sel + 1], a[sel]] = [a[sel], a[sel + 1]]; sel++ }
  if (m === "dup" && a.length < 40) { a.splice(sel + 1, 0, JSON.parse(JSON.stringify(a[sel]))); sel++ }
  if (m === "del") { a.splice(sel, 1); sel = Math.max(0, sel - 1); toast("Видалено. Повернути: ↶") }
  if (m === "smooth") s.y = s.y.map((v, i, q) => +((q[Math.max(0, i - 1)] + 2 * v + q[Math.min(q.length - 1, i + 1)]) / 4).toFixed(1));
  if (m === "flat") s.y = s.y.map(() => 0);
  saveDraft(); drawBuild();
});
$("#pal").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return; if (draft.seg.length >= 40) return toast("Максимум 40 відрізків");
  const at = draft.seg.length ? sel + 1 : 0; draft.seg.splice(at, 0, clampSeg({ t: b.dataset.t })); sel = at; saveDraft(); drawBuild();
};
$("#code").onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; sel = +b.dataset.i; drawBuild() };
$("#bName").oninput = (e) => { draft.n = e.target.value.slice(0, 30) || "Моя траса"; saveDraft(true) };
/* вигляд траси: дотик вибирає відрізок, жовту точку можна тягнути, 🔍 збільшує */
let PVW = null, drag = null;
$("#prev").addEventListener("click", (e) => { if (drag === "done") { drag = null; return } const t = e.target.closest("[data-si]"); if (!t) return; sel = Math.max(0, Math.min(draft.seg.length - 1, +t.dataset.si)); drawBuild() });
const num = (s, key, v) => { const q = SEG[s.t].p.find((x) => x[0] === key); if (!q) return; s[key] = +Math.max(q[2], Math.min(q[3], Math.round(v / q[4]) * q[4])).toFixed(2) };
$("#prev").addEventListener("pointerdown", (e) => { if (!e.target.closest("#hnd")) return; e.preventDefault(); const s = draft.seg[sel], d = SEG[s.t]; drag = { x: e.clientX, y: e.clientY, k: PVW.k, id: e.pointerId, a: d.hx && s[d.hx], b: d.hy && s[d.hy.replace("-", "")], n: s.rep || 1 }; try { $("#prev").setPointerCapture(e.pointerId) } catch (x) { } });
$("#prev").addEventListener("pointermove", (e) => {
  if (!drag || drag === "done" || e.pointerId !== drag.id) return; e.preventDefault(); const s = draft.seg[sel], d = SEG[s.t], dx = (e.clientX - drag.x) / drag.k / drag.n, dy = (drag.y - e.clientY) / drag.k / drag.n;
  if (d.hx) num(s, d.hx, drag.a + (d.hx === "n" ? dx / s.w : dx)); if (d.hy) { const key = d.hy.replace("-", ""), sg = d.hy[0] === "-" ? -1 : 1; num(s, key, drag.b + sg * (key === "a" ? dy * 4 : s.t === "steps" ? dy / s.n : dy)) }
  drag.mv = 1; $$("#prm [data-k]").forEach((i) => { if (i.dataset.k !== "rep") { i.value = s[i.dataset.k]; i.nextElementSibling.textContent = fmtN(s[i.dataset.k]) } }); drawPreview();
});
["pointerup", "pointercancel"].forEach((t) => $("#prev").addEventListener(t, () => { if (!drag || drag === "done") return; const m = drag.mv; drag = m ? "done" : null; if (m) { saveDraft(); drawCode(); drawStat(); setTimeout(() => { if (drag === "done") drag = null }, 60) } }));
$("#zIn").onclick = () => { zoom = Math.min(3, zoom + 1); drawPreview(true) }; $("#zOut").onclick = () => { zoom = Math.max(0, zoom - 1); drawPreview(true) };
function drawPreview(show) {
  const B = build(draft), box = $("#prev"), x0 = -4, x1 = B.len + 4; let y0 = B.minY - 2, y1 = -Infinity;
  B.pieces.forEach((p) => !p.wall && !p.dr && p.pts.forEach((q) => { if (q[1] < 30) y1 = Math.max(y1, q[1]) })); B.shapes.forEach((s) => y1 = Math.max(y1, s.y + 1)); (B.loops || []).forEach((l) => y1 = Math.max(y1, l.y + l.R)); y1 += 2;
  const W = x1 - x0, H = Math.max(10, y1 - y0), sy = (y) => y1 - y, w0 = box.clientWidth - 16, h0 = box.clientHeight - 12, fit = Math.min(w0 / W, h0 / H), k = Math.max(fit, Math.min([fit, 7, 11, 16][zoom], h0 / H)), pol = (q) => q.map((a) => `${a[0].toFixed(2)},${sy(Math.max(a[1], y0)).toFixed(2)}`).join(" ");
  let g = "";
  for (let x = 0; x <= B.len; x += 10) g += `<line x1="${x}" y1="${sy(y0)}" x2="${x}" y2="${sy(y1)}" class="gl"/><text x="${x + .3}" y="${sy(y0) - .5}" class="gt">${x}</text>`;
  for (let y = Math.ceil(y0 / 5) * 5; y <= y1; y += 5) g += `<line x1="${x0}" y1="${sy(y)}" x2="${x1}" y2="${sy(y)}" class="gl"/><text x="${x0 + .3}" y="${sy(y) - .3}" class="gt">${y}</text>`;
  const zn = (B.grav || []).map((z) => [z, "#c23bd6"]).concat((B.wind || []).map((z) => [z, "#39c6ff"])).map(([z, c]) => `<rect x="${z[0]}" y="${sy(z[3])}" width="${z[2] - z[0]}" height="${z[3] - z[1]}" fill="${c}" opacity=".28" class="nz"/>`).join("");
  const pcs = B.pieces.filter((p) => !p.wall).map((p) => (p.mv ? `<polygon points="${pol(p.pts.map((q) => [q[0] + p.mv[0], q[1] + p.mv[1]]))}" fill="none" class="gh"/>` : "") + `<polygon points="${pol(p.pts)}" fill="${p.c}" class="${p.seg - 1 === sel ? "hl" : ""}" data-si="${p.seg - 1}"/>`).join("");
  const mt = coll(B).segs.filter((s) => s[7]).map((s) => `<line x1="${s[0].toFixed(2)}" y1="${sy(s[1]).toFixed(2)}" x2="${s[2].toFixed(2)}" y2="${sy(s[3]).toFixed(2)}" stroke="${{ ice: "#00e5ff", mud: "#a06bff", spr: "#ff4d8d" }[s[7]]}" stroke-width=".7" class="nz"/>`).join("");
  const lp = (B.loops || []).map((l) => `<circle cx="${l.x}" cy="${sy(l.y)}" r="${l.R}" fill="none" stroke="#ffd98a" stroke-width=".5" class="nz"/>`).join(""), bt = (B.btn || []).map((b, i) => { const d = B.pieces.find((p) => p.dr && p.dr[0] === i); return `<circle cx="${b[0]}" cy="${sy(b[1])}" r="1" fill="${d ? d.c : "#fff"}" stroke="#fff" stroke-width=".25" class="nz"/>` }).join("");
  const st = B.shapes.map((s) => `<text x="${s.x}" y="${sy(s.y)}" class="star">${s.run ? "🏃" : "🐞"}</text>`).join("");
  const heat = (P.heat[hashTrack(draft)] || []).map(([x, y]) => `<circle cx="${x}" cy="${sy(y)}" r=".7" class="heat"/>`).join("");
  const a = B.at[sel + 1], b = B.at[sel + 2], s = draft.seg[sel], d = s && SEG[s.t], R = 13 / k, hnd = a && b && (d.hx || d.hy) ? `<g id="hnd"><circle cx="${b[0]}" cy="${sy(s.t === "wave" || s.t === "comb" || s.t === "tunnel" || s.t === "cave" || s.t === "grav" ? b[1] + 1.5 : b[1])}" r="${R * 1.7}" fill="transparent"/><circle cx="${b[0]}" cy="${sy(b[1])}" r="${R}" class="hd"/><path d="M${b[0] - R * .55} ${sy(b[1])}h${R * 1.1}${d.hy ? `M${b[0]} ${sy(b[1]) - R * .55}v${R * 1.1}` : ""}" stroke="#14102b" stroke-width="${R * .22}"/></g>` : "";
  const sc = box.scrollLeft; box.innerHTML = `<svg viewBox="${x0} 0 ${W} ${H}" width="${(W * k).toFixed(0)}" height="${(H * k).toFixed(0)}" role="img" aria-label="Профіль траси">${g}${zn}${pcs}${mt}${lp}${bt}${st}${heat}<text x="${B.fin.x}" y="${sy(B.fin.y + 3)}" class="star">🏁</text><text x="2" y="${sy(3)}" class="star">🚲</text>${hnd}</svg>`; PVW = { k, x0 };
  box.scrollLeft = show && a ? (((a[0] + (b ? b[0] : a[0])) / 2 - x0) * k - w0 / 2) : sc; $("#zOut").disabled = !zoom; $("#zIn").disabled = zoom > 2 || k >= h0 / H - .01;
  $("#heatN").textContent = heat ? `🔴 — де падали на тест-драйві (${(P.heat[hashTrack(draft)] || []).length})` : "";
}
const copyDraft = () => JSON.parse(JSON.stringify(draft));
$("#bTest").onclick = () => { if (!draft.seg.length) return toast("Додай хоча б один відрізок"); startRun({ mode: "test", def: copyDraft() }) };
$("#bHere").onclick = () => { if (!draft.seg.length) return toast("Додай хоча б один відрізок"); startRun({ mode: "test", def: copyDraft(), from: sel }) };
$("#bSave").onclick = () => { const t = copyDraft(); if (draftIdx >= 0 && P.my[draftIdx]) P.my[draftIdx] = t; else { P.my.unshift(t); draftIdx = 0 } save(); toast("💾 Збережено в «Мої траси»") };
function newDraft(t) { draft = fixDraft(t); draftIdx = -1; sel = 0; saveDraft(); drawBuild() }
$("#bNew").onclick = () => modal(`<h2>➕ Нова траса</h2><p>Почни з порожньої або візьми готову й перероби. Стару можна повернути кнопкою ↶.</p><div class="rdy"><button type="button" data-a="0"><span>⬜</span><b>Порожня</b><small>лише старт і фініш</small></button>${READY.map(([e, n, d], i) => `<button type="button" data-a="${i + 1}"><span>${e}</span><b>${n}</b><small>${d}</small></button>`).join("")}</div>`, (a, close) => { close(); const q = READY[+a - 1]; newDraft(q ? { n: q[1], ...JSON.parse(JSON.stringify(q[3])) } : { n: "Моя траса", seg: [] }) });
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
  const file = new Blob([JSON.stringify({ v: 1, n: draft.n, seg: draft.seg, ...(draft.g ? { g: draft.g } : {}) })], { type: "application/json" });
  const p = SKR.putFileDialog ? SKR.putFileDialog({ kind: "game", file, name: draft.n, from: "fririder", ext: ".fririder", thumb: trackThumb(), open: "fririder" }) : SKR.put({ kind: "game", file, name: draft.n, from: "fririder", ext: ".fririder", thumb: trackThumb(), open: "fririder" });
  Promise.resolve(p).then((id) => { if (id) toast("🎒 Траса в рюкзаку!") });
};
$("#bOpen").onclick = () => modal(`<h2>📂 Відкрити трасу</h2><div class="row"><button class="btn" data-a="code">🔑 За кодом</button><button class="btn ghost" data-a="skr">🎒 З рюкзака</button><button class="btn ghost" data-a="my">🛠 Мої траси</button></div>`, (a, c) => { c(); if (a === "code") askCode(); if (a === "skr") trackFromSkr().then(() => { mapsMode = "free"; mapsTab = "my"; go("maps") }); if (a === "my") { mapsMode = "free"; mapsTab = "my"; go("maps") } });

/* ================= цикл ================= */
let last = performance.now(), acc = 0, spin = 0, camSnap = true;
const v3 = new THREE.Vector3();
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); gcam.aspect = scam.aspect = w / h; gcam.updateProjectionMatrix(); scam.updateProjectionMatrix() }
addEventListener("resize", resize);
/* сніг з-під коліс: чим сильніше буксує, тим більше; удар об землю здіймає хмарку */
let fxA = 0;
function wheelsFx(dt, r, f, vx, vy, sp, push) {
  const D = S.dir > 0 ? r : f, on = S.dir > 0 ? S.tr : S.tf, q = P.lite ? .4 : 1; fxA += dt * 60;
  while (fxA >= 1) { fxA -= 1;
    if (on && D.nx != null) { const tx = D.ny, ty = -D.nx, slip = D.s - (vx * tx + vy * ty), n = Math.min(4, (Math.abs(slip) * .7 + sp * .09) * q); for (let i = 0; i < n; i++) if (Math.random() < n - i) { const k = -Math.sign(D.s || 1) * (2 + Math.random() * 3 + Math.abs(slip) * .5), u = 1 + Math.random() * 3.2; puff.emit(D.x - D.nx * .45, D.y - D.ny * .45, S.z + (Math.random() - .5) * .3, tx * k + D.nx * u + vx * .25, ty * k + D.ny * u + vy * .25, (Math.random() - .3) * 1.6, .35 + Math.random() * .4, .16 + Math.random() * .22, "#ffffff", 9 * (S.g || 1)) } }
    if (P.trail === "iskry" && !bug("trail") && sp > 3) for (let i = 0; i < 2; i++) puff.emit(D.x, D.y - .3, S.z, -vx * .1 + (Math.random() - .5) * 2, -vy * .1 + Math.random() * 2.4, .4, .5 + Math.random() * .4, .13, i ? "#ffd166" : P.cTrail, 7);
  }
  if (push > .9) [r, f].forEach((w) => { if (w.nx == null) return; for (let i = 0; i < 7 * push * q; i++) { const k = (Math.random() - .5) * 9; puff.emit(w.x - w.nx * .4, w.y - w.ny * .4, S.z, w.ny * k + vx * .2, -w.nx * k + w.ny * (1 + Math.random() * 2.5), Math.random() * 2 - .6, .5 + Math.random() * .35, .22 + Math.random() * .3, "#ffffff", 7) } });
}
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
    spin += dt * .5; if (shopRider) { shopRider.rotation.y = Math.sin(spin) * .7 - .2; shopRider.userData.wheels.forEach((w) => w.rotation.z -= dt * 6); shopRider.userData.update({ dt, v: 9, lean: Math.sin(spin * 1.7) * .3 }); legTick(shopRider, dt) }
    back.rotation.y += dt * .05; moveSnow(dt, 0, 2, false); shopSnow.geometry = snowGeo;
    const portrait = scam.aspect < 1, ed = mode === "ed";
    scam.position.set(1.4, portrait ? 3 : 3.4, portrait ? (mode === "home" ? 23 : 19) : mode === "home" ? 15 : 11); scam.lookAt(0, portrait ? (ed ? -2.4 : mode === "home" ? -2.2 : -1) : (mode === "home" ? -.2 : 1.4), 0);
    R.setClearColor(0x14102b, 1); shop.background = new THREE.Color(0x14102b);
    R.render(shop, scam); return;
  }
  if (S.paused && !document.querySelector(".ov")) S.paused = false;
  if (S.run && !S.over && !S.paused && !window.__frHold) { acc += dt; while (acc >= DT && !S.over && S.run) { step(); acc -= DT } } else acc = 0;
  const [r, f] = S.pts, cx = (r.x + f.x) / 2, cy = (r.y + f.y) / 2, ang = Math.atan2(f.y - r.y, f.x - r.x);
  S.ry += ((S.dir > 0 ? 0 : Math.PI) - S.ry) * Math.min(1, dt * 12); S.cam += (4 * S.dir - S.cam) * Math.min(1, dt * 2);
  const turned = S.ry > Math.PI / 2, wk = gameRider.userData.wheels;
  // шар і петля: ровер трохи зсувається вглиб або до глядача
  let zt = T.B.sw ? (S.lay === 1 ? .82 : -.82) : 0; if (T.B.loops) for (let i = 0; i < T.B.loops.length; i++) { const l = T.B.loops[i], dx = cx - l.x, dy = cy - l.y; if (Math.abs(dx) < l.R + 7 && dy < l.R + 1) { if (Math.hypot(dx, dy) < l.R + .2) { let u = (Math.atan2(dy, dx) + Math.PI / 2) / (2 * Math.PI); if (u < 0) u += 1; if (u > .85 && !S.lp[i]) u = 0; if (u < .15 && S.lp[i]) u = 1; zt = .85 - 1.7 * u } else zt = S.lp[i] ? -.85 : .85 } }
  S.z = S.z == null ? zt : S.z + (zt - S.z) * Math.min(1, dt * 7);
  gameRider.position.set(cx, cy, S.z); gameRider.rotation.set(0, S.ry, ang, "ZYX"); const vx = (r.x - r.px + f.x - f.px) / 2 / DT, vy = (r.y - r.py + f.y - f.py) / 2 / DT, sp = Math.hypot(vx, vy);
  wk[0].rotation.z = turned ? -f.a : r.a; wk[1].rotation.z = turned ? -r.a : f.a;
  const push = S.wasA && !S.air ? Math.min(3.2, S.vN / 5) : 0; S.wasA = S.air; if (S.air) S.vN = Math.abs(vy); 
  gameRider.userData.update({ dt, lean: ((keys.left ? 1 : 0) - (keys.right ? 1 : 0)) * (turned ? -1 : 1), push, air: S.air && S.run, gas: keys.gas, brake: keys.brake, v: sp }); legTick(gameRider, dt);
  if (S.run && !S.over && !S.paused) wheelsFx(dt, r, f, vx, vy, sp, push); puff.step(dt, R.domElement.height / (2 * Math.tan(gcam.fov * Math.PI / 360)));
  if (cone.visible) { const d = S.dir, a = ang + (d < 0 ? Math.PI : 0), hx = cx + Math.cos(a) * 1.02 - Math.sin(ang) * 1.1, hy = cy + Math.sin(a) * 1.02 + Math.cos(ang) * 1.1; cone.position.set(hx, hy, S.z); cone.rotation.z = a - .08 * d; beam.position.set(hx, hy, S.z + .6); beam.target.position.set(hx + Math.cos(a) * 9, hy + Math.sin(a) * 9 - .8, -.6) }
  skyM.position.set(gcam.position.x, gcam.position.y - 6, 0); skyM.material.uniforms.t.value = now / 1000; fx.spin.forEach((m) => { m.rotation.y += dt * m.userData.spin }); fx.zones.forEach((z) => { z.t.offset.x += z.vx * z.sp * dt; z.t.offset.y += z.vy * z.sp * dt }); fx.mov.forEach((o) => { const [a, b] = moved(o.p, S); o.g.position.set(a, b, 0) }); arrowStep(cx, cy + 1); fx.arrows.forEach((m, i) => m.material.opacity = .45 + .45 * Math.max(0, Math.sin(now / 260 - i * .9)));
  if (ghost && ghostData && S.run) { const i = Math.min(Math.floor(S.t * 30), ghostData.length / 3 - 1) * 3; ghost.position.set(ghostData[i], ghostData[i + 1], -.9); ghost.rotation.z = ghostData[i + 2]; ghost.userData.update({ dt, v: 10 }) }
  compassStep(cx, cy);
  S.hist.unshift([r.x, r.y]); S.hist.length = Math.min(S.hist.length, 40);
  trail.forEach((m, i) => { const p = S.hist[Math.min(S.hist.length - 1, i * 3 + 2)]; m.position.set(p[0], p[1], S.z - .05); m.visible = S.run && (P.trail !== "iskry" || sy("sts")); if ((P.trail === "veselka" || sy("sts")) && !bug("trail")) m.material.color.setHSL((now / 1400 + i * .09) % 1, .9, .6) });
  T.shapeMeshes.forEach((m, i) => { const c = m.children[0]; if (m.userData.bug) { c.rotation.y = Math.sin(now / 500 + i) * .9; c.rotation.z = Math.sin(now / 130 + i) * .08 } else { c.rotation.x += dt; c.rotation.y += dt * 1.3 } const q = shapeAt(T.B, i, S), run = T.B.shapes[i].run; if (m.userData.bug && run) c.rotation.y = q[0] < m.position.x - .001 ? Math.PI : 0; m.position.x = q[0]; m.position.y = q[1] + Math.sin(now / 400 + i) * .15; if (m.userData.num) { const nx = S.got.indexOf(false); m.userData.num.material.opacity = i === nx ? 1 : .45; m.userData.num.scale.setScalar(i === nx ? 1.5 + Math.sin(now / 180) * .2 : 1.1) } });
  moveSnow(dt, cx, cy, bug("snow"));
  const portrait = gcam.aspect < 1, dz = (portrait ? 30 : 21) + (T.B.free ? 1.5 : 0);
  v3.set(cx + S.cam, cy + (portrait ? 6 : 4.5), dz);
  if (camSnap) { gcam.position.copy(v3); camSnap = false }
  else if (bug("cam")) { gcam.position.lerp(v3, Math.min(1, dt * .7)); gcam.position.x += (Math.random() - .5) * .25 }
  else gcam.position.lerp(v3, Math.min(1, dt * 4));
  { const hh = dz * .384, hw = hh * gcam.aspect * (bug("cam") ? .92 : .6), g = gcam.position; g.x = Math.max(cx - hw, Math.min(cx + hw, g.x)); g.y = Math.max(cy - hh * .3, Math.min(cy + hh * .85, g.y)) } // байк завжди в кадрі, навіть на вузькому екрані
  gcam.lookAt(gcam.position.x - S.cam / 4, gcam.position.y - 3.2, 0);
  { const sy = T.B.free ? cy : 0; sun.position.set(cx - 12, sy + 20, 14); sun.target.position.set(cx, sy, 0) }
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
  else go(location.hash === "#konstruktor" ? "build" : "home");
  if (/[#&]skr=/.test(location.hash)) (function w(n) { if (window.SKR && window.SVZ) SKR.fromHash().then(zvFromHash); else if (n < 40) setTimeout(() => w(n + 1), 150) })(0);
  requestAnimationFrame(frame);
});
window.FR = { Music, get S() { return S }, get RUN() { return RUN }, get fin() { return T.B.fin }, keys, step: () => step(), doTurn, doVolt, startRun, startBug, MAPS, MAPS2, ALL, go, P, openReport, toFlag, get T() { return T }, gcam, R };
