/* ІнтернетЛаб 3D — urokinfo.com.ua. 3D-вигляд поверх 2D-логіки net.js (window.NETLAB):
   «📶 Wi‑Fi у квартирі» — квартира Тимка, роутер і mesh можна тягати, теплова карта на підлозі, хвилі сигналу, зірки «Без мертвих зон»;
   «📦 Подорож фото» — 3D-карта міст, пакети летять видимим маршрутом (позиції читаємо з 2D-анімації #pk).
   Стан, перевірки завдань і збереження — лише в net.js; тут тільки малюємо й передаємо дії. Three.js (MIT), спільний /site/vendor. */
import * as THREE from "../../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
const NL = window.NETLAB, $ = s => document.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LOW = (navigator.hardwareConcurrency || 4) <= 2 || /Android [4-7]\b/.test(navigator.userAgent);

let R;
try { R = new THREE.WebGLRenderer({ antialias: !LOW, alpha: false }); } catch (e) { R = null; }
export const ok = !!R;
if (R) { R.setPixelRatio(Math.min(devicePixelRatio || 1, LOW ? 1 : 1.75)); R.outputColorSpace = THREE.SRGBColorSpace; R.domElement.className = "v3c"; R.domElement.tabIndex = 0; }

/* ---------- спільне ---------- */
const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .8 }, o || {}));
function label(text, sub, col) {
  const c = document.createElement("canvas"); c.width = 512; c.height = sub ? 168 : 104; const x = c.getContext("2d");
  x.font = "800 50px Nunito, sans-serif"; const w = Math.max(x.measureText(text).width, sub ? (x.font = "800 42px Nunito, sans-serif", x.measureText(sub).width) : 0) + 44;
  x.fillStyle = "#ffffffee"; x.strokeStyle = col || "#18202f33"; x.lineWidth = 6; const X = (512 - w) / 2;
  x.beginPath(); x.roundRect(X, 4, w, c.height - 8, 30); x.fill(); x.stroke();
  x.fillStyle = "#18202f"; x.textAlign = "center"; x.font = "800 50px Nunito, sans-serif"; x.fillText(text, 256, 64);
  if (sub) { x.font = "800 42px Nunito, sans-serif"; x.fillStyle = col || "#2b8a3e"; x.fillText(sub, 256, 136); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.renderOrder = 10;
  s.scale.set(2.2, 2.2 * c.height / 512, 1); return s;
}
function emoji(e, size) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); x.font = "100px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(e, 64, 72);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.renderOrder = 11; s.scale.setScalar(size || .9); return s;
}
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function lights(sc, sky) {
  sc.background = new THREE.Color(sky);
  sc.add(new THREE.HemisphereLight("#ffffff", "#b8c4d6", 1.5));
  const d = new THREE.DirectionalLight("#fff6e8", 1.6); d.position.set(-6, 12, 8); sc.add(d);
}
/* камера-орбіта: тягни пусте місце — обертай, колесо / два пальці — наближай */
function orbit(cam, tgt, st) {
  const upd = () => { const { th, ph, r } = st; cam.position.set(tgt.x + r * Math.sin(ph) * Math.sin(th), tgt.y + r * Math.cos(ph), tgt.z + r * Math.sin(ph) * Math.cos(th)); cam.lookAt(tgt); };
  upd(); return upd;
}

/* ================= Wi‑Fi у квартирі ================= */
const W = { sc: new THREE.Scene(), cam: new THREE.PerspectiveCamera(42, 16 / 9, .1, 200), st: { th: .0, ph: .82, r: 15.5, rMin: 9, rMax: 24 }, tgt: new THREE.Vector3(0, 0, .3) };
W.upd = orbit(W.cam, W.tgt, W.st);
const P2W = (x, y) => new THREE.Vector3(x - NL.GW / 2, 0, y - NL.GH / 2);
function buildWifi() {
  const sc = W.sc; lights(sc, "#eef3fb");
  /* підлога з тепловою картою: та сама формула cell()/bars(), що й у 2D */
  W.fc = document.createElement("canvas"); W.fc.width = 128; W.fc.height = 72; W.ft = new THREE.CanvasTexture(W.fc); W.ft.colorSpace = THREE.SRGBColorSpace;
  W.ft.magFilter = THREE.LinearFilter; W.ft.minFilter = THREE.LinearFilter;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(NL.GW, NL.GH), new THREE.MeshStandardMaterial({ map: W.ft, roughness: .95 }));
  fl.rotation.x = -Math.PI / 2; fl.name = "floor"; sc.add(fl); W.floor = fl;
  const base = new THREE.Mesh(new THREE.BoxGeometry(NL.GW + .6, .3, NL.GH + .6), M("#cfd6e3")); base.position.y = -.16; sc.add(base);
  /* стіни: висота й товщина — за типом (бетон / плитка / перегородка) */
  const wall = (x1, y1, x2, y2, k, low) => {
    const a = P2W(x1, y1), b = P2W(x2, y2), L = a.distanceTo(b); if (L < .01) return;
    const th = k >= 10 ? .24 : k >= 8 ? .16 : .1, h = low ? .3 : k >= 10 ? 1.25 : k >= 8 ? 1.05 : .85;
    const m = new THREE.Mesh(new THREE.BoxGeometry(L + th, h, th), M(k >= 10 ? "#8d96a6" : k >= 8 ? "#a9c6dd" : "#e9dfcf"));
    m.position.set((a.x + b.x) / 2, h / 2, (a.z + b.z) / 2); m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); sc.add(m);
  };
  const G = NL.GW, H = NL.GH; [[0, 0, G, 0, 12], [G, 0, G, H, 12], [G, H, 0, H, 12, 1], [0, H, 0, 0, 12]].forEach(w => wall(...w));  /* передня стіна низька — як макет у розрізі */
  NL.WALLS.forEach(w => wall(w[0], w[1], w[2], w[3], w[4]));
  /* меблі — щоб упізнати кімнати Тимка */
  const box = (x, y, w, d, h, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); const p = P2W(x, y); m.position.set(p.x, h / 2 + .01, p.z); sc.add(m); return m; };
  box(1.6, 1.0, 2.6, .9, .45, "#748ffc"); box(1.6, .6, 2.6, .25, .8, "#5c7cfa");            // диван у вітальні
  box(4.6, 3.6, 1.6, .9, .4, "#c08457");                                                 // столик
  box(9, .5, 3.2, .7, .9, "#ced4da"); box(9, 3.2, 1.6, 1.1, .75, "#d9a066");              // кухня: шафи й стіл
  box(13.5, 1.6, 2.4, 3, .5, "#f783ac"); box(13.5, .35, 2.4, .3, .9, "#e64980");           // ліжко в спальні
  box(2.2, 8.0, 1.2, 2.0, .45, "#69db7c"); box(4.6, 7.2, 1.2, .7, .75, "#ffd43b");         // дитяча
  box(7.5, 8.2, 2.0, 1.0, .55, "#e7f5ff");                                                // ванна
  box(13.6, 7.2, 2.4, .9, .75, "#a47148"); box(13.6, 8.0, .7, .7, .5, "#495057");          // кабінет: стіл і крісло
  /* роутер і mesh */
  const rt = new THREE.Group(); rt.name = "r";
  const body = new THREE.Mesh(new THREE.BoxGeometry(.9, .22, .6), M("#f8f9fa", { roughness: .4 })); body.position.y = .5; rt.add(body);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, .4, 10), M("#adb5bd")); stand.position.y = .2; rt.add(stand);
  [-.3, 0, .3].forEach((dx, i) => { const an = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .6, 8), M("#343a40")); an.position.set(dx, .85, -.2); an.rotation.z = (i - 1) * .25; rt.add(an); });
  W.led = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshBasicMaterial({ color: "#40c057" })); W.led.position.set(.3, .52, .31); rt.add(W.led);
  const hitR = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 1.3, 12), new THREE.MeshBasicMaterial({ visible: false })); hitR.position.y = .6; rt.add(hitR);
  rt.add(at(emoji("📡", .7), 0, 1.45, 0));
  sc.add(rt); W.rt = rt;
  const ms = new THREE.Group(); ms.name = "m";
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(.38, .44, .32, 24), M("#ffffff", { roughness: .35 })); puck.position.y = .56; ms.add(puck);
  const mst = new THREE.Mesh(new THREE.CylinderGeometry(.06, .1, .4, 10), M("#adb5bd")); mst.position.y = .2; ms.add(mst);
  W.mled = new THREE.Mesh(new THREE.TorusGeometry(.3, .04, 8, 28), new THREE.MeshBasicMaterial({ color: "#1c7ed6" })); W.mled.rotation.x = Math.PI / 2; W.mled.position.y = .73; ms.add(W.mled);
  const hitM = hitR.clone(); ms.add(hitM); ms.add(at(emoji("📶", .65), 0, 1.35, 0));
  sc.add(ms); W.ms = ms;
  /* хвилі сигналу */
  W.waves = [];
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(.9, 1.0, 48), new THREE.MeshBasicMaterial({ color: "#339af0", transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = .06; r.userData.k = i / 3; sc.add(r); W.waves.push(r); }
  W.mwaves = W.waves.map(w => { const c = w.clone(); c.material = w.material.clone(); sc.add(c); return c; });
  W.labels = NL.ROOMS.map(r => null);
}
const HC = [[250, 82, 82], [255, 146, 43], [252, 196, 25], [148, 216, 45], [64, 192, 87]];
const ROOMC = ["#fff4e6", "#f8f9fa", "#f3f0ff", "#ffffff", "#ebfbee", "#e3fafc", "#fff9db"];
let wSig = "", heat = true;
function wifiSync(force) {
  const D = NL.D, Wf = D.wifi, hb = $("#heat"); heat = !hb || hb.getAttribute("aria-pressed") !== "false";
  const sg = JSON.stringify([Wf, heat]); if (!force && sg === wSig) return; wSig = sg;
  /* підлога */
  const x = W.fc.getContext("2d"), cw = W.fc.width, ch = W.fc.height, sx = cw / NL.GW, sy = ch / NL.GH;
  NL.ROOMS.forEach((r, i) => { x.fillStyle = ROOMC[i]; x.fillRect(r[1] * sx, r[2] * sy, (r[3] - r[1]) * sx, (r[4] - r[2]) * sy); });
  if (heat) { const im = x.getImageData(0, 0, cw, ch); for (let i = 0; i < cw; i++) for (let j = 0; j < ch; j++) { const c = HC[NL.bars(NL.cell((i + .5) / sx, (j + .5) / sy))], k = (j * cw + i) * 4, a = .55; im.data[k] = im.data[k] * (1 - a) + c[0] * a; im.data[k + 1] = im.data[k + 1] * (1 - a) + c[1] * a; im.data[k + 2] = im.data[k + 2] * (1 - a) + c[2] * a; } x.putImageData(im, 0, 0); }
  W.ft.needsUpdate = true;
  /* пристрої */
  const pr = P2W(Wf.r.x, Wf.r.y); W.rt.position.copy(pr);
  W.ms.visible = !!Wf.m; if (Wf.m) { W.ms.position.copy(P2W(Wf.m.x, Wf.m.y)); W.mled.material.color.set(NL.meshOk() ? "#1c7ed6" : "#e03131"); }
  W.waves.forEach(w => w.material.color.set(Wf.band === "5" ? "#7950f2" : "#339af0"));
  W.mwaves.forEach(w => { w.visible = !!Wf.m && NL.meshOk(); w.material.color.set(Wf.band === "5" ? "#7950f2" : "#339af0"); });
  /* підписи кімнат */
  const RS = NL.roomStats();
  NL.ROOMS.forEach((r, i) => {
    if (W.labels[i]) { W.sc.remove(W.labels[i]); W.labels[i].material.map.dispose(); }
    const b = RS[i].b, s = label(r[0], ("▂▄▆█".slice(0, Math.max(1, b))) + " " + (b ? NL.SPEED[Wf.band][b] + " Мбіт/с" : "немає"), b >= 2 ? "#2b8a3e" : "#c92a2a");
    const c = P2W((r[1] + r[3]) / 2, (r[2] + r[4]) / 2); s.position.set(c.x, r[0] === "Коридор" ? 1.1 : 1.9, c.z); s.scale.multiplyScalar(r[0] === "Коридор" ? .8 : 1); W.sc.add(s); W.labels[i] = s;
  });
  /* зірки «Без мертвих зон» */
  const mn = Math.min(...RS.map(r => r.b)), stars = mn >= 3 && Wf.band === "5" ? 3 : mn >= 3 ? 2 : mn >= 2 ? 1 : 0;
  const el = $("#w3s"); if (el) el.innerHTML = `<b>Без мертвих зон</b> ${"⭐".repeat(stars)}${'<span style="opacity:.3">⭐</span>'.repeat(3 - stars)}<small>${stars === 3 ? "Ідеально: сильний сигнал усюди на 5 ГГц!" : stars === 2 ? "Сильний сигнал усюди. А на 5 ГГц?" : stars === 1 ? "Сигнал є всюди. Зроби ≥ 3 поділки в кожній кімнаті" : "Є «мертві зони» — шукай місце для роутера"}</small>`;
  if (stars && !dragging) try { window.XP && XP.gain("internet:wifi3d", 10 * stars, "internet", { perfect: stars === 3 }); } catch (e) {}
}
let dragging = null;

/* ================= Подорож фото ================= */
const P = { sc: new THREE.Scene(), cam: new THREE.PerspectiveCamera(40, 16 / 9, .1, 200), st: { th: 0, ph: .74, r: innerWidth < 700 ? 18.5 : 13.5, rMin: 7, rMax: 24 }, tgt: new THREE.Vector3(.4, 0, .4) };
P.upd = orbit(P.cam, P.tgt, P.st);
const N2W = n => new THREE.Vector3((n.x - 480) / 60, 0, (n.y - 270) / 60);
function buildPack() {
  const sc = P.sc; lights(sc, "#e7f5ff");
  const sea = new THREE.Mesh(new THREE.CircleGeometry(16, 48), M("#d0ebff")); sea.rotation.x = -Math.PI / 2; sea.position.y = -.02; sc.add(sea);
  const sh = new THREE.Shape(); const pts = [[380, 40], [520, 10], [720, 60], [820, 120], [760, 300], [820, 470], [640, 500], [480, 530], [400, 470], [330, 400], [360, 270], [330, 120]].map(p => N2W({ x: p[0], y: p[1] }));
  sh.moveTo(pts[0].x, -pts[0].z); pts.slice(1).forEach(p => sh.lineTo(p.x, -p.z));
  const land = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .12, bevelEnabled: false }), M("#b2f2bb")); land.rotation.x = -Math.PI / 2; sc.add(land);
  const homeLand = new THREE.Mesh(new THREE.BoxGeometry(5.6, .1, 2.6), M("#d3f9d8")); homeLand.position.set(N2W(NL.N.hr).x, .05, 0); sc.add(homeLand);
  const gLand = homeLand.clone(); gLand.position.x = N2W(NL.N.gm || { x: 900, y: 270 }).x - .3; gLand.scale.x = .6; sc.add(gLand);
  /* вузли: дім Тимка, роутер, провайдери, міста, бабуся */
  P.nodes = {};
  Object.entries(NL.N).forEach(([k, n]) => {
    const g = new THREE.Group(); g.position.copy(N2W(n)); g.position.y = .12;
    if (k === "me" || k === "gm") { const h = new THREE.Mesh(new THREE.BoxGeometry(.9, .7, .8), M(k === "me" ? "#ffe8cc" : "#ffdeeb")); h.position.y = .35; g.add(h);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(.75, .5, 4), M(k === "me" ? "#e8590c" : "#c2255c")); roof.position.y = .95; roof.rotation.y = Math.PI / 4; g.add(roof); }
    else if (k === "hr") { const b = new THREE.Mesh(new THREE.BoxGeometry(.6, .15, .4), M("#f8f9fa")); b.position.y = .1; g.add(b); [-.18, .18].forEach(dx => { const a = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .4, 6), M("#343a40")); a.position.set(dx, .35, -.12); g.add(a); }); }
    else if (/^isp/.test(k)) { const t = new THREE.Mesh(new THREE.BoxGeometry(.7, 1.6, .7), M("#91a7ff")); t.position.y = .8; g.add(t); const an = new THREE.Mesh(new THREE.CylinderGeometry(.03, .05, .7, 6), M("#495057")); an.position.y = 1.95; g.add(an); }
    else { [[0, 0, 1.1], [.38, .2, .7], [-.34, .25, .8], [.1, -.35, .55]].forEach(([dx, dz, h], i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.32, h, .32), M(["#dee2e6", "#ced4da", "#e9ecef", "#adb5bd"][i])); b.position.set(dx, h / 2, dz); g.add(b); }); }
    const lb = label(n.n, null, "#18202f33"); lb.position.y = k === "hr" ? 1.0 : /^isp/.test(k) ? 2.75 : 1.85; lb.scale.multiplyScalar(1.05); g.add(lb);
    const em = emoji(n.e, .55); em.position.y = lb.position.y + .5; g.add(em);
    sc.add(g); P.nodes[k] = g;
  });
  P.edges = {}; P.marks = {};
  NL.E.forEach(e => {
    const a = N2W(NL.N[e.a]), b = N2W(NL.N[e.b]), L = a.distanceTo(b), mid = a.clone().add(b).multiplyScalar(.5);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, L, 10), M("#74c0fc", { emissive: "#1c7ed6", emissiveIntensity: .15 }));
    m.position.set(mid.x, .2, mid.z); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); sc.add(m);
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, L * .8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.copy(m.position); hit.quaternion.copy(m.quaternion); hit.userData.e = e.id; if (e.t) sc.add(hit);
    P.edges[e.id] = { m, hit, mid };
  });
  P.pk = new Map(); P.geo = new THREE.BoxGeometry(.5, .5, .5); P.tex = {};
}
let pSig = "";
function packSync() {
  const D = NL.D, sg = JSON.stringify(D.edges); if (sg === pSig) return; pSig = sg;
  NL.E.forEach(e => {
    const st = NL.est(e), E3 = P.edges[e.id]; E3.m.material.color.set(st === "cut" ? "#e03131" : st === "slow" ? "#f08c00" : e.a === "me" ? "#4dabf7" : "#74c0fc");
    E3.m.material.opacity = st === "cut" ? .45 : 1; E3.m.material.transparent = st === "cut";
    if (P.marks[e.id]) { P.sc.remove(P.marks[e.id]); delete P.marks[e.id]; }
    if (st !== "ok") { const s = emoji(st === "cut" ? "🚧" : "🐢", .8); s.position.set(E3.mid.x, .75, E3.mid.z); P.sc.add(s); P.marks[e.id] = s; }
  });
}
/* пакети: беремо позиції з 2D-анімації (#pk у SVG), щоб маршрут і втрати були ті самі */
function packets(t) {
  const seen = new Set();
  document.querySelectorAll("#pk > g").forEach(g => {
    let o = P.pk.get(g); const tr = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute("transform") || ""); if (!tr) return;
    if (!o) { const img = g.querySelector("image"), href = img && (img.getAttribute("href") || img.getAttribute("xlink:href"));
      let tex = href && P.tex[href]; if (href && !tex) { tex = new THREE.TextureLoader().load(href); tex.colorSpace = THREE.SRGBColorSpace; P.tex[href] = tex; }
      const mats = [0, 1, 2, 3, 4, 5].map(i => i === 2 ? new THREE.MeshBasicMaterial({ map: tex || null, color: tex ? "#fff" : "#4dabf7" }) : M("#ffffff", { map: tex || null }));
      const m = new THREE.Mesh(P.geo, mats); const n = g.querySelector("text"); m.userData.g = g;
      const lb = emoji(n ? n.textContent : "", .35); lb.position.set(.3, .45, 0); m.add(lb);
      P.sc.add(m); o = { m, ph: Math.random() * 6 }; P.pk.set(g, o); }
    const x = +tr[1], y = +tr[2], p = N2W({ x, y }); o.m.position.set(p.x, .75 + (RM ? 0 : .15 * Math.sin(t * 4 + o.ph)), p.z); o.m.rotation.y = RM ? 0 : t * 1.5 + o.ph;
    const lost = [...g.querySelectorAll("text")].some(z => z.textContent === "💥");
    if (lost && !o.lost) { o.lost = 1; o.m.add(at(emoji("💥", 1.1), 0, .2, 0)); o.m.material.forEach(mm => { mm.transparent = true; mm.opacity = .35; }); }
    seen.add(g);
  });
  P.pk.forEach((o, g) => { if (!seen.has(g)) { P.sc.remove(o.m); P.pk.delete(g); } });
}

/* ================= перемикання, вкладки, рух ================= */
let view = null, host = null, raf = 0, built = { wifi: 0, pack: 0 };
function size() { if (!host) return; const r = host.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height); R.setSize(w, h, false); const c = view === "wifi" ? W.cam : P.cam; c.aspect = w / h; c.updateProjectionMatrix(); }
const ro = R && new ResizeObserver(size);
export function mount(v, el) {
  if (!R) return false;
  if (v === "wifi" && !built.wifi) { buildWifi(); built.wifi = 1; }
  if (v === "pack" && !built.pack) { buildPack(); built.pack = 1; }
  view = v; if (host) ro.unobserve(host); host = el; el.prepend(R.domElement); ro.observe(el); size();
  if (v === "wifi") wifiSync(true); else { pSig = ""; packSync(); }
  if (!raf) raf = requestAnimationFrame(loop); return true;
}
export function unmount() { view = null; if (host) { ro.unobserve(host); host = null; } if (R.domElement.parentNode) R.domElement.remove(); }
function loop(ts) {
  raf = 0; if (!view || !host || !host.isConnected || host.closest("[hidden]")) { raf = view ? requestAnimationFrame(loop) : 0; return; }
  const t = ts / 1000;
  if (view === "wifi") {
    wifiSync(false);
    const sp = RM ? 0 : 1; W.waves.forEach((w, i) => { const k = ((t * .45 * sp + w.userData.k) % 1); const s = .6 + k * (NL.D.wifi.band === "5" ? 4 : 5.5); w.scale.setScalar(s); w.position.x = W.rt.position.x; w.position.z = W.rt.position.z; w.material.opacity = .55 * (1 - k); });
    W.mwaves.forEach((w, i) => { const k = ((t * .45 * sp + W.waves[i].userData.k + .5) % 1); w.scale.setScalar(.6 + k * 4); w.position.x = W.ms.position.x; w.position.z = W.ms.position.z; w.material.opacity = .5 * (1 - k); });
    W.led.material.color.set((Math.floor(t * 3) % 2 || RM) ? "#40c057" : "#8ce99a");
    R.render(W.sc, W.cam);
  } else { packSync(); packets(t); R.render(P.sc, P.cam); }
  raf = requestAnimationFrame(loop);
}

/* ---------- миша / дотик ---------- */
if (R) {
  const cv = R.domElement, ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitP = new THREE.Vector3();
  const pick = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v2, view === "wifi" ? W.cam : P.cam); };
  const S = () => view === "wifi" ? W : P;
  let drag = null; const pts = new Map(); let pinch0 = 0;
  cv.addEventListener("pointerdown", e => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); cv.setPointerCapture(e.pointerId);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); drag = null; return; }
    pick(e); drag = { x: e.clientX, y: e.clientY, moved: 0 };
    if (view === "wifi") {
      const hits = ray.intersectObjects([W.rt, W.ms].filter(o => o.visible), true); if (hits.length) { let o = hits[0].object; while (o.parent && !o.name) o = o.parent; drag.dev = o.name; dragging = o.name; NL.touch(); cv.style.cursor = "grabbing"; }
    }
  });
  cv.addEventListener("pointermove", e => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), s = S(); if (pinch0) { s.st.r = Math.max(s.st.rMin, Math.min(s.st.rMax, s.st.r * pinch0 / d)); s.upd(); } pinch0 = d; return; }
    if (!drag) { if (view === "wifi") { pick(e); cv.style.cursor = ray.intersectObjects([W.rt, W.ms].filter(o => o.visible), true).length ? "grab" : ""; } return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = 1;
    if (drag.dev) { pick(e); if (ray.ray.intersectPlane(plane, hitP)) { const x = Math.max(.3, Math.min(NL.GW - .3, hitP.x + NL.GW / 2)), y = Math.max(.3, Math.min(NL.GH - .3, hitP.z + NL.GH / 2)); NL.D.wifi[drag.dev] = { x, y }; NL.drawWifi(); } return; }
    const s = S(); s.st.th -= dx * .006; s.st.ph = Math.max(.32, Math.min(1.22, s.st.ph - dy * .004)); s.upd(); drag.x = e.clientX; drag.y = e.clientY;
  });
  const up = e => {
    pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0;
    if (drag && drag.dev) { NL.save(); NL.chk(); dragging = null; wSig = ""; cv.style.cursor = ""; }
    else if (drag && !drag.moved && view === "pack") {
      pick(e); const pk = ray.intersectObjects([...P.pk.values()].map(o => o.m), false); if (pk.length) { pk[0].object.userData.g.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
      else if (!NL.flying) { const h = ray.intersectObjects(Object.values(P.edges).map(x => x.hit), false); if (h.length) NL.edgeClick(h[0].object.userData.e); }
    }
    drag = null;
  };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", e => { e.preventDefault(); const s = S(); s.st.r = Math.max(s.st.rMin, Math.min(s.st.rMax, s.st.r * (e.deltaY > 0 ? 1.1 : .9))); s.upd(); }, { passive: false });
  /* клавіатура: стрілки рухають роутер (Shift — mesh), +/− — наближення */
  cv.addEventListener("keydown", e => {
    if (view !== "wifi") return; const k = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }[e.key];
    if (k) { e.preventDefault(); const dev = e.shiftKey && NL.D.wifi.m ? "m" : "r", p = NL.D.wifi[dev]; NL.touch(); NL.D.wifi[dev] = { x: Math.max(.3, Math.min(NL.GW - .3, p.x + k[0])), y: Math.max(.3, Math.min(NL.GH - .3, p.y + k[1])) }; NL.drawWifi(); NL.save(); NL.chk(); }
    if (e.key === "+" || e.key === "=" || e.key === "-") { const s = W; s.st.r = Math.max(s.st.rMin, Math.min(s.st.rMax, s.st.r * (e.key === "-" ? 1.1 : .9))); s.upd(); }
  });
}

/* для тестів і підказок: де на екрані пристрій (0..1) */
export function screenOf(dev) { const o = dev === "m" ? W.ms : W.rt, v = o.position.clone(); v.y = .6; v.project(W.cam); return { x: (v.x + 1) / 2, y: (1 - v.y) / 2 }; }
