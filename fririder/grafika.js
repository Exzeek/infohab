/* Фрірайдер NY: картинка. Електроровер з підвіскою, вершник із суглобами, текстури снігу й льоду, гори, сяйво, частинки.
   Усе намальовано кодом: жодних зовнішніх картинок і моделей. */
import * as THREE from "../site/vendor/three.module.min.js";
const TAU = Math.PI * 2, V3 = (x, y, z = 0) => new THREE.Vector3(x, y, z), UP = V3(0, 1, 0);
export function rng(seed) { let s = seed || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

/* ---------- текстури ---------- */
const cnv = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c };
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep) } return t }
const speck = (x, w, h, n, cols, a, r) => { const R = rng(n); for (let i = 0; i < n; i++) { x.globalAlpha = a * (.3 + R() * .7); x.fillStyle = cols[i % cols.length]; const s = r * (.4 + R()); x.beginPath(); x.arc(R() * w, R() * h, s, 0, TAU); x.fill() } x.globalAlpha = 1 };
const TX = {};
export function surface(kind) { // множиться на колір матеріалу, тому малюємо близько до білого
  if (TX[kind]) return TX[kind];
  const c = cnv(512, 512, (x, w, h) => {
    const R = rng(kind.length * 97 + 5); x.fillStyle = "#e4e4ee"; x.fillRect(0, 0, w, h);
    if (kind === "rock") { // шари породи й тріщини
      for (let i = 0; i < 9; i++) { const y = i * h / 9, d = 10 + R() * 26; x.fillStyle = ["#c9c6dc", "#ffffff", "#b3aed0", "#ebe8f7"][i % 4]; x.globalAlpha = .55; x.beginPath(); x.moveTo(0, y); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y + (k % 8 ? Math.sin(k * 1.7 + i) * 9 : 0)); for (let k = 8; k >= 0; k--) x.lineTo(k * w / 8, y + d + (k % 8 ? Math.cos(k * 1.3 + i) * 8 : 0)); x.fill() } x.globalAlpha = 1;
      x.strokeStyle = "#7d78a8"; x.lineWidth = 2.5; x.globalAlpha = .5; for (let i = 0; i < 16; i++) { let a = 40 + R() * 430, b = 40 + R() * 430; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 4; k++) { a += (R() - .5) * 60; b += (R() - .3) * 40; x.lineTo(a, b) } x.stroke() } x.globalAlpha = 1;
      speck(x, w, h, 500, ["#9a95c2", "#ffffff", "#8f8ab8"], .5, 2.6);
    } else if (kind === "ice") {
      x.fillStyle = "#e6f1fa"; x.fillRect(0, 0, w, h);
      x.strokeStyle = "#ffffff"; for (let i = 0; i < 26; i++) { x.globalAlpha = .35 + R() * .5; x.lineWidth = 1 + R() * 5; const a = R() * w, b = R() * h; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 60 + R() * 120, b - 60 - R() * 120); x.stroke() }
      x.strokeStyle = "#8fbfdf"; for (let i = 0; i < 12; i++) { x.globalAlpha = .4; x.lineWidth = 2; let a = R() * w, b = R() * h; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 5; k++) { a += (R() - .5) * 90; b += (R() - .5) * 90; x.lineTo(a, b) } x.stroke() } x.globalAlpha = 1; speck(x, w, h, 90, ["#ffffff"], .8, 4);
    } else if (kind === "wood") {
      for (let i = 0; i < 8; i++) { const y = i * 64; x.fillStyle = ["#f3e6d6", "#d9c4ac", "#ffffff", "#e3d0b8"][i % 4]; x.fillRect(0, y, w, 60); x.fillStyle = "#6b4a2c"; x.fillRect(0, y + 60, w, 4); x.strokeStyle = "#a8825c"; x.globalAlpha = .55; x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); const yy = y + 10 + k * 13; x.moveTo(0, yy); for (let q = 0; q <= 8; q++) x.lineTo(q * 64, yy + (q % 8 ? Math.sin(q * 1.9 + k + i) * 3 : 0)); x.stroke() } x.globalAlpha = 1; x.fillStyle = "#59402a"; [30, 286].forEach((q) => { x.beginPath(); x.arc(q + (i % 2) * 128, y + 30, 5, 0, TAU); x.fill() }) }
    } else { // сніг
      x.fillStyle = "#f4f6ff"; x.fillRect(0, 0, w, h); speck(x, w, h, 420, ["#ffffff", "#d5dcf5", "#e6ebff"], .8, 9); speck(x, w, h, 260, ["#ffffff", "#bfcaf0"], .9, 1.6);
    }
  });
  return TX[kind] = tex(c, { rock: .055, ice: .1, wood: .16, snow: .12 }[kind]);
}
let glowT = null;
export function glowTex() { return glowT || (glowT = tex(cnv(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128) }))) }
export function glow(c, s, o = .8) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false })); m.scale.setScalar(s); return m }
/* м'яке відбиття для металу й льоду */
export function envMap(R) {
  const c = cnv(256, 128, (x) => { const g = x.createLinearGradient(0, 0, 0, 128); [[0, "#24307a"], [.38, "#7f8fe0"], [.5, "#ffd9e6"], [.56, "#dfe9ff"], [1, "#6d74b8"]].forEach(([k, v]) => g.addColorStop(k, v)); x.fillStyle = g; x.fillRect(0, 0, 256, 128); x.fillStyle = "#fff"; x.globalAlpha = .9; x.fillRect(40, 18, 40, 14); x.fillRect(150, 26, 60, 9) });
  const t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping; const p = new THREE.PMREMGenerator(R), e = p.fromEquirectangular(t).texture; p.dispose(); return e;
}

/* ---------- злиття геометрій (кольори у вершинах) ---------- */
export function merge(parts) { // [geometry, колір, матриця?]
  const pos = [], nor = [], col = [], c = new THREE.Color();
  parts.forEach(([g, hex, m]) => { let q = g.index ? g.toNonIndexed() : g.clone(); if (m) q.applyMatrix4(m); c.set(hex); const p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(c.r, c.g, c.b) } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return g;
}
const MX = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), typeof s === "number" ? V3(s, s, s) : V3(...s));

/* ---------- електроровер і вершник ---------- */
function plate(pts, d, bev = .03) { const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -d / 2); return g }
function between(m, a, b) { const v = V3().subVectors(b, a), l = v.length() || 1e-4; m.position.copy(a).addScaledVector(v, .5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(UP, v.multiplyScalar(1 / l)) }
/* коліно чи лікоть: дві ланки l1, l2, згин у бік side */
function knee(a, b, l1, l2, side) { const dx = b.x - a.x, dy = b.y - a.y, d = Math.min(l1 + l2 - .001, Math.max(.05, Math.hypot(dx, dy))), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), L = Math.hypot(dx, dy) || 1; return V3(a.x + dx / L * k - dy / L * h * side, a.y + dy / L * k + dx / L * h * side, (a.z + b.z) / 2) }
const G = {}; // спільні геометрії
const geo = (k, f) => G[k] || (G[k] = f());
export const HELMETS = {
  klasyk: ["⛑️", "Класик"], santa: ["🎅", "Шапка Миколая"], kub: ["🟪", "Куб"], tetra: ["🔺", "Тетраедр"], tor: ["🍩", "Тор"], korona: ["👑", "Корона"],
  lys: ["🦊", "Лисеня"], kryga: ["🧊", "Крижаний"], drakon: ["🐲", "Дракон"],
};
export function makeRider(p, o = {}) {
  const g = new THREE.Group(), ch = new THREE.Group(), wheels = []; g.add(ch);
  const M = (c, x = {}) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: .5, metalness: .15, ...x }); if (o.ghost) { m.transparent = true; m.opacity = .28; m.depthWrite = false } return m };
  const dark = M(0x1b1c2a, { roughness: .75 }), steel = M(0xcfd5e6, { metalness: .9, roughness: .25 }), gold = M(0xffb52e, { metalness: .85, roughness: .3 }), body = M(p.cFrame, { roughness: .28, metalness: .25 }), neon = M(p.cRim, { emissive: p.cRim, emissiveIntensity: .9, roughness: .4 }), tire = M(0x16161f, { roughness: .95 });
  const put = (geom, m, x = 0, y = 0, z = 0, par = ch) => { const q = new THREE.Mesh(geom, m); q.position.set(x, y, z); par.add(q); return q };
  const lite = o.ghost || o.lite, big = p.frame === "tank", slim = p.frame === "tryuk";
  /* колеса: шипована гума, обід, спиці, гальмівний диск */
  const tw = big ? .15 : .115;
  for (const x of [-1.05, 1.05]) {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(geo("tire" + tw, () => { const parts = [[new THREE.TorusGeometry(.42, tw, 10, 30), "#fff"]]; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; for (const s of [-1, 0, 1]) parts.push([new THREE.BoxGeometry(.055, .05, tw * .62), "#fff", MX(Math.cos(a + (s ? .1 : 0)) * (.42 + tw * (s ? .82 : .98)), Math.sin(a + (s ? .1 : 0)) * (.42 + tw * (s ? .82 : .98)), s * tw * .62, 0, 0, a)]) } return merge(parts) }), tire));
    w.add(new THREE.Mesh(geo("rim", () => new THREE.TorusGeometry(.325, .032, 8, 30)), neon));
    if (!lite) { w.add(new THREE.Mesh(geo("spokes", () => { const a = []; for (let i = 0; i < 9; i++) a.push([new THREE.CylinderGeometry(.011, .011, .64, 5), "#fff", MX(0, 0, (i % 2 ? .03 : -.03), 0, 0, i / 9 * Math.PI)]); a.push([new THREE.CylinderGeometry(.075, .075, .2, 14), "#fff", MX(0, 0, 0, Math.PI / 2)]); return merge(a) }), steel));
      w.add(new THREE.Mesh(geo("disc", () => { const a = [[new THREE.RingGeometry(.12, .2, 24), "#fff", MX(0, 0, .085)]]; return merge(a) }), M(0xaab2c8, { metalness: .9, roughness: .3, side: 2 }))) }
    w.position.set(x, 0, 0); g.add(w); wheels.push(w);
  }
  const cyl = geo("cyl", () => new THREE.CylinderGeometry(1, 1, 1, 10)), rod = (r, m, par = g) => { const q = new THREE.Mesh(geo("cyl" + r, () => new THREE.CylinderGeometry(r, r, 1, 10)), m); par.add(q); return q };
  /* рама */
  const th = big ? .06 : slim ? .034 : .044, tube = (a, b, m = body, r = th) => between(rod(r, m, ch), V3(a[0], a[1], a[2] || 0), V3(b[0], b[1], b[2] || 0));
  for (const z of [-.13, .13]) { tube([-.18, .28, z], [.4, .16, z]); tube([.4, .16, z], [.66, 1.02, z * .4]); tube([-.18, .28, z], [-.42, .92, z]); tube([-.42, .92, z], [.66, 1.05, z * .4]) }
  /* батарея з вогниками, радіатор, захист */
  put(geo("bat" + p.frame, () => plate(big ? [[-.22, .2], [.42, .14], [.54, .72], [-.2, .78]] : [[-.16, .22], [.36, .16], [.48, .66], [-.12, .7]], big ? .4 : .28)), dark);
  for (let i = 0; i < 3; i++) for (const z of [-1, 1]) put(geo("bar", () => new THREE.BoxGeometry(.36, .035, .02)), neon, .13 + i * .02, .32 + i * .12, z * (big ? .235 : .175));
  put(geo("skid", () => plate([[-.25, .18], [.42, .1], [.52, .3], [.46, .16], [.42, .05], [-.25, .13]], .3, .01)), steel);
  put(geo("crank", () => { const a = [[new THREE.TorusGeometry(.13, .025, 6, 18), "#fff"]]; for (let i = 0; i < 10; i++) a.push([new THREE.BoxGeometry(.04, .04, .03), "#fff", MX(Math.cos(i / 10 * TAU) * .16, Math.sin(i / 10 * TAU) * .16, 0, 0, 0, i / 10 * TAU)]); return merge(a) }), gold, -.16, .27, .2);
  /* пластик: бік, сидіння, хвіст, крила */
  const sh = put(geo("shroud" + p.frame, () => plate(p.frame === "sport" ? [[.86, .92], [.6, 1.16], [.1, 1.12], [-.12, .92], [.12, .62], [.5, .56]] : big ? [[.72, .8], [.68, 1.16], [.05, 1.2], [-.2, .95], [0, .66], [.52, .6]] : [[.7, .92], [.52, 1.12], [.05, 1.06], [-.05, .9], [.2, .72], [.52, .74]], big ? .42 : .34, .04)), body);
  put(geo("seat", () => plate([[.12, 1.08], [.08, 1.16], [-.3, 1.1], [-.62, 1.16], [-.98, 1.3], [-1, 1.24], [-.62, 1.02], [-.2, .98]], .2, .04)), dark);
  put(geo("tail", () => plate([[-.4, .96], [-.7, 1.02], [-1.12, 1.24], [-1.3, 1.24], [-.95, .98], [-.5, .86]], .24, .02)), body); put(geo("lamp", () => new THREE.BoxGeometry(.05, .06, .2)), M(0xff3344, { emissive: 0xff2233, emissiveIntensity: 1.6 }), -1.27, 1.2);
  if (!lite) { const n = new THREE.Mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshBasicMaterial({ map: tex(cnv(96, 96, (x) => { x.fillStyle = "#fff"; x.fillRect(4, 4, 88, 88); x.fillStyle = "#14102b"; x.font = "900 60px Unbounded,Arial Black,sans-serif"; x.textAlign = "center"; x.fillText(String((String(p.name || "1").length * 7) % 90 + 7), 48, 70) })), transparent: true })); n.position.set(.34, .93, (big ? .21 : .17) + .055); ch.add(n); const n2 = n.clone(); n2.position.z *= -1; n2.rotation.y = Math.PI; ch.add(n2) }
  const fend = put(geo("fender", () => { const s = new THREE.TorusGeometry(.63, .07, 6, 14, 1.5); s.scale(1, 1, 2); return s }), body, 0, 0, 0, g); fend.rotation.z = .95;
  /* вилка, задній маятник і пружина рухаються разом із підвіскою */
  const forkU = [-.12, .12].map((z) => [rod(.052, gold), z]), forkL = [-.12, .12].map((z) => [rod(.034, steel), z]), arm = [-.14, .14].map((z) => [rod(big ? .055 : .042, steel), z]), shock = rod(.03, steel);
  const spring = new THREE.Mesh(geo("spring", () => { const P = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * TAU * 7; P.push(V3(Math.cos(a) * .072, i / 90 - .5, Math.sin(a) * .072)) } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 110, .017, 5) }), M(p.cRim, { roughness: .4 })); g.add(spring);
  /* кермо, фара */
  const bar = put(geo("hbar", () => merge([[new THREE.CylinderGeometry(.024, .024, .86, 8), "#fff", MX(0, 0, 0, Math.PI / 2)], [new THREE.CylinderGeometry(.04, .04, .17, 8), "#444", MX(0, 0, .42, Math.PI / 2)], [new THREE.CylinderGeometry(.04, .04, .17, 8), "#444", MX(0, 0, -.42, Math.PI / 2)]])), steel, .52, 1.36);
  tube([.62, 1.08], [.52, 1.36], steel, .035); put(geo("mask", () => plate([[.7, .98], [.94, 1.0], [.86, 1.24], [.66, 1.36], [.62, 1.2]], .26, .03)), body);
  const lamp = put(geo("eye", () => new THREE.SphereGeometry(.075, 12, 8)), M(0xffffff, { emissive: 0xfff2c4, emissiveIntensity: 2.4 }), .95, 1.1);
  if (!o.ghost) { const s = glow(0xfff0c0, .9, .7); s.position.set(1.02, 1.1, 0); ch.add(s) }
  /* вершник */
  const suit = M(p.cSuit, { roughness: .62 }), pads = M(0x232743, { roughness: .6 }), skin = M(0xf1c7a0), white = M(0xffffff, { roughness: .6 }), R = new THREE.Group(); ch.add(R);
  const cap = (r, m) => { const q = new THREE.Mesh(geo("limb" + r, () => { const c = new THREE.CapsuleGeometry(r, 1 - r * 0, 4, 10); c.scale(1, 1 / (1 + 2 * r) * 1.18, 1); return c }), m); R.add(q); return q };
  const torso = new THREE.Mesh(geo("torso", () => { const s = new THREE.CapsuleGeometry(.2, .42, 6, 14); s.scale(.9, 1, 1.28); return s }), suit); R.add(torso);
  const vest = new THREE.Mesh(geo("vest", () => { const s = new THREE.CapsuleGeometry(.205, .16, 6, 14); s.scale(1, 1, 1.3); return s }), pads); R.add(vest);
  const belt = new THREE.Mesh(geo("belt", () => { const s = new THREE.TorusGeometry(.19, .035, 6, 18); s.rotateX(Math.PI / 2); s.scale(.95, 1, 1.25); return s }), neon); R.add(belt);
  const limbs = [-1, 1].map((k) => ({ k, th: cap(.098, suit), sn: cap(.078, pads), kn: new THREE.Mesh(geo("pad", () => new THREE.SphereGeometry(.105, 10, 8)), neon), bt: new THREE.Mesh(geo("boot", () => plate([[-.12, -.06], [.2, -.06], [.22, .02], [.06, .1], [.05, .26], [-.11, .26]], .11, .025)), dark), ua: cap(.07, suit), fa: cap(.058, suit), el: new THREE.Mesh(geo("pad2", () => new THREE.SphereGeometry(.078, 8, 6)), pads), gl: new THREE.Mesh(geo("glove", () => new THREE.SphereGeometry(.075, 8, 6)), white) }));
  limbs.forEach((l) => R.add(l.kn, l.bt, l.el, l.gl));
  const head = new THREE.Group(); R.add(head); const hp = (geom, m, x = 0, y = 0, z = 0, par = head) => put(geom, m, x, y, z, par);
  hp(geo("neck", () => new THREE.CylinderGeometry(.08, .1, .2, 8)), skin, -.03, -.27);
  if (o.noHelmet) { hp(geo("face", () => new THREE.SphereGeometry(.24, 18, 14)), skin); const hair = hp(geo("hair", () => new THREE.SphereGeometry(.255, 18, 10, 0, TAU, 0, 1.35)), M(0x5b3a21)); hair.rotation.z = .35; for (const z of [-.09, .09]) hp(geo("pupil", () => new THREE.SphereGeometry(.032, 8, 6)), dark, .225, .03, z) }
  else {
    const hm = M(p.cHelm, { roughness: .18, metalness: .2 }), H = p.helmet, dome = () => { hp(geo("shell", () => { const s = new THREE.SphereGeometry(.3, 22, 16); s.scale(1.08, 1, .98); return s }), hm); hp(geo("chin", () => plate([[-.08, -.27], [.22, -.26], [.335, -.15], [.33, -.075], [.2, -.12], [0, -.13]], .26, .035)), hm); hp(geo("stripe", () => { const s = new THREE.TorusGeometry(.305, .018, 6, 30, Math.PI * 1.1); s.scale(1.08, 1, 1); s.rotateZ(.35); return s }), neon) };
    const peak = () => { const q = hp(geo("peak", () => plate([[0, .2], [.32, .24], [.56, .2], [.54, .16], [.3, .17], [.02, .12]], .34, .02)), body); q.position.y = .02 };
    if (H === "kub") { hp(geo("hkub", () => plate([[-.3, -.26], [.32, -.26], [.34, .3], [-.28, .32]], .5, .05)), hm); hp(geo("kvis", () => new THREE.BoxGeometry(.06, .2, .46)), M(0x12203f, { metalness: .9, roughness: .06, emissive: 0x2a7bff, emissiveIntensity: .5 }), .38, .04) }
    else if (H === "tetra") { dome(); const q = hp(geo("htet", () => new THREE.ConeGeometry(.3, .62, 3)), hm, -.02, .44); q.rotation.y = .5; q.rotation.z = .15 }
    else { dome();
      if (H === "tor") { const t = hp(geo("htor", () => new THREE.TorusGeometry(.33, .07, 10, 24)), M(p.cHelm, { emissive: p.cHelm, emissiveIntensity: .8 }), 0, .3); t.rotation.x = Math.PI / 2 }
      else if (H === "korona") { hp(geo("hkor", () => { const a = [[new THREE.CylinderGeometry(.27, .25, .16, 20, 1, true), "#fff"]]; for (let i = 0; i < 6; i++) a.push([new THREE.ConeGeometry(.07, .22, 4), "#fff", MX(Math.cos(i / 6 * TAU) * .26, .16, Math.sin(i / 6 * TAU) * .26)]); return merge(a) }), M(0xffd166, { metalness: .9, roughness: .2, side: 2 }), 0, .34); for (let i = 0; i < 6; i++) hp(geo("gem", () => new THREE.OctahedronGeometry(.045)), M([0xe63946, 0x06d6a0, 0x4cc9f0][i % 3], { emissive: [0xe63946, 0x06d6a0, 0x4cc9f0][i % 3], emissiveIntensity: .7 }), Math.cos(i / 6 * TAU + .5) * .275, .34, Math.sin(i / 6 * TAU + .5) * .275) }
      else if (H === "santa") { hp(geo("fur", () => { const s = new THREE.TorusGeometry(.29, .075, 8, 22); s.rotateX(Math.PI / 2); return s }), white, 0, .14); hp(geo("scap", () => merge([[new THREE.ConeGeometry(.29, .44, 18), "#fff", MX(-.03, .36, 0, 0, 0, .16)], [new THREE.ConeGeometry(.16, .4, 14), "#fff", MX(-.22, .54, 0, 0, 0, 1.15)]])), M("#e63946", { roughness: .8 })); hp(geo("pom", () => new THREE.IcosahedronGeometry(.1, 1)), white, -.44, .6) }
      else if (H === "lys") { for (const z of [-.17, .17]) { const e = hp(geo("ear", () => new THREE.ConeGeometry(.17, .44, 4)), M(0xff8a2b), -.04, .38, z); e.rotation.x = z * .9; const i = hp(geo("ear2", () => new THREE.ConeGeometry(.09, .3, 4)), white, .05, .36, z); i.rotation.x = z * .9 } peak() }
      else if (H === "kryga") { const im = M(0xaeeaff, { roughness: .05, metalness: .1, transparent: !o.ghost, opacity: o.ghost ? .28 : .85, emissive: 0x3bb8ff, emissiveIntensity: .35 }); [[0, .4, 0, .1, .42], [-.16, .32, .1, .5, .3], [.14, .32, -.08, -.4, .3], [-.24, .18, -.1, .9, .26]].forEach(([x, y, z, r, h]) => { const q = hp(new THREE.ConeGeometry(.08, h, 5), im, x, y, z); q.rotation.z = r }) }
      else if (H === "drakon") { const sp = M(0xff5d5d, { roughness: .4 }); for (let i = 0; i < 5; i++) { const a = .5 + i * .52, q = hp(geo("spike" + i, () => new THREE.ConeGeometry(.1 - i * .008, .38, 4)), sp, Math.cos(a) * .4, Math.sin(a) * .38); q.rotation.z = a - Math.PI / 2 } for (const z of [-.2, .2]) { const q = hp(geo("horn", () => new THREE.ConeGeometry(.065, .42, 7)), white, -.12, .32, z); q.rotation.z = .9; q.rotation.x = z } }
      else if (H !== "gladkyi") peak() }
  }
  if (!o.noHelmet) { const vz = hp(geo("visor", () => { const s = new THREE.SphereGeometry(.292, 20, 8, Math.PI - .95, 1.9, 1.15, .66); s.scale(1.14, 1.05, 1.02); return s }), M(0x12203f, { metalness: .9, roughness: .06, emissive: 0x2a7bff, emissiveIntensity: .35, side: 2 }));  }
  /* плащ або шарф: ланцюжок, що летить за вершником */
  let cloth = null;
  if (p.cape) { const N = 7, cg = new THREE.BufferGeometry(), arr = new Float32Array((N + 1) * 2 * 3), idx = []; for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); cg.setAttribute("position", new THREE.BufferAttribute(arr, 3)); cg.setIndex(idx); cg.computeVertexNormals(); const cm = new THREE.Mesh(cg, M(p.cCape, { side: 2, roughness: .8 })); cm.frustumCulled = false; R.add(cm); cloth = { N, arr, cg } }
  if (o.sticker && !o.ghost) { const f = rod(.018, steel, ch); between(f, V3(-1.05, 1.1), V3(-1.3, 2.35)); const fl = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), new THREE.MeshBasicMaterial({ map: o.sticker, transparent: true, side: 2 })); fl.position.set(-1.78, 2.05, 0); ch.add(fl) }
  if (!o.ghost) g.traverse((m) => { if (m.isMesh) m.castShadow = true });

  const st = { y: 0, vy: 0, p: 0, vp: 0, lean: 0, crouch: 0, t: Math.random() * 9, wind: 0 };
  /* d: {dt, lean −1..1 (нахил відносно ровера), push — удар підвіски, air, gas, v — швидкість} */
  function update(d = {}) {
    const dt = Math.min(.05, d.dt || .016); st.t += dt;
    st.vy += (-st.y * 190 - st.vy * 13 - (d.push || 0) * 60) * dt; st.y = Math.max(-.17, Math.min(.09, st.y + st.vy * dt)); if (d.air) st.y += (.06 - st.y) * Math.min(1, dt * 7);
    st.vp += (-(st.p - (d.gas ? .05 : d.brake ? -.05 : 0)) * 120 - st.vp * 12) * dt; st.p += st.vp * dt;
    st.lean += ((d.lean || 0) - st.lean) * Math.min(1, dt * 11); st.crouch += (((d.air ? .55 : 0) + Math.max(0, -st.y) * 3.4) - st.crouch) * Math.min(1, dt * 9); st.wind += (Math.min(1, (d.v || 0) / 14) - st.wind) * Math.min(1, dt * 5);
    ch.position.y = st.y; ch.rotation.z = st.p;
    const loc = (x, y, z) => V3(x, y, z).applyAxisAngle(V3(0, 0, 1), st.p).add(V3(0, st.y));
    forkU.forEach(([m, z]) => between(m, loc(.6, 1.14, z), loc(.86, .52, z))); forkL.forEach(([m, z]) => between(m, loc(.8, .66, z), V3(1.05, 0, z)));
    arm.forEach(([m, z]) => between(m, loc(-.18, .28, z), V3(-1.05, 0, z))); between(shock, V3(-.56, .15), loc(-.3, .84)); between(spring, V3(-.52, .28), loc(-.33, .74));
    fend.position.set(1.05, 0, 0);
    /* пози: стоїть на підніжках, нахиляється й присідає */
    const L = st.lean, C = st.crouch, hip = V3(-.34 - L * .2, 1.32 - C * .16 - Math.abs(L) * .05), sho = V3(.12 - L * .24, 1.86 - C * .24), hx = sho.x + .18 - L * .02, hy = sho.y + .27;
    between(torso, hip, sho); torso.scale.y = hip.distanceTo(sho) / .62; vest.position.copy(hip).lerp(sho, .72); vest.quaternion.copy(torso.quaternion); belt.position.copy(hip).lerp(sho, .06); belt.quaternion.copy(torso.quaternion);
    head.position.set(hx, hy, 0); head.rotation.z = -.05 + L * .12 - C * .08;
    limbs.forEach((l) => { const z = l.k * .15, h = V3(hip.x, hip.y - .02, z), f = V3(.02, .33, l.k * .24), k = knee(h, f, .56, .56, 1); k.z = l.k * .27; between(l.th, h, k); between(l.sn, k, f); l.kn.position.copy(k); l.bt.position.set(f.x, f.y - .02, f.z);
      const s = V3(sho.x, sho.y - .04, l.k * .27), hnd = V3(.52, 1.4, l.k * .42), e = knee(s, hnd, .36, .36, -1); e.z = l.k * .46; between(l.ua, s, e); between(l.fa, e, hnd); l.el.position.copy(e); l.gl.position.copy(hnd) });
    if (cloth) { const { N, arr, cg } = cloth, len = 1.05; let x = sho.x - .16, y = sho.y + .05; for (let i = 0; i <= N; i++) { const u = i / N, a = (1 - st.wind) * 1.35 + .12 + Math.sin(st.t * (6 + st.wind * 9) - i * .9) * (.12 + .2 * u) * (.4 + st.wind), w = .19 + .13 * u; if (i) { x -= Math.cos(a) * len / N; y -= Math.sin(a) * len / N } arr.set([x, y, -w, x, y, w], i * 6) } cg.attributes.position.needsUpdate = true; cg.computeVertexNormals() }
  }
  update({ dt: .016 }); g.userData = { wheels, body: R, head, update, lamp: lamp, st }; return g;
}

/* ---------- частинки: сніг з-під коліс, іскри, конфеті ---------- */
export function particles(max) {
  const pos = new Float32Array(max * 3), col = new Float32Array(max * 3), siz = new Float32Array(max), alp = new Float32Array(max), g = new THREE.BufferGeometry(), P = Array.from({ length: max }, () => ({ l: 0 })); let n = 0; const c = new THREE.Color();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("col", new THREE.BufferAttribute(col, 3)); g.setAttribute("siz", new THREE.BufferAttribute(siz, 1)); g.setAttribute("alp", new THREE.BufferAttribute(alp, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 600 } }, vertexShader: "attribute vec3 col;attribute float siz,alp;varying vec3 c;varying float a;uniform float k;void main(){c=col;a=alp;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=siz*k/-p.z;gl_Position=projectionMatrix*p;}", fragmentShader: "varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,a*smoothstep(1.,.35,d));}" })); m.frustumCulled = false; m.renderOrder = 3;
  return {
    mesh: m,
    emit(x, y, z, vx, vy, vz, life, size, hex, grav = 9) { const i = n = (n + 1) % max; P[i] = { x, y, z, vx, vy, vz, l: life, L: life, s: size, g: grav }; c.set(hex).convertLinearToSRGB(); col.set([c.r, c.g, c.b], i * 3) },
    step(dt, h) { m.material.uniforms.k.value = h; for (let i = 0; i < max; i++) { const p = P[i]; if (p.l <= 0) { alp[i] = 0; continue } p.l -= dt; p.vy -= p.g * dt; p.vx *= 1 - 1.2 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; pos.set([p.x, p.y, p.z], i * 3); const u = Math.max(0, p.l / p.L); alp[i] = Math.min(1, u * 1.6); siz[i] = p.s * (1.5 - u * .5) } for (const k of ["position", "col", "siz", "alp"]) g.attributes[k].needsUpdate = true },
    clear() { P.forEach((p) => p.l = 0) },
  };
}

/* ---------- небо, гори, ліс, село ---------- */
export function sky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(420, 40, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, uniforms: { t: { value: 0 }, dk: { value: 0 } }, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 p;uniform float t,dk;
float n1(float x){return fract(sin(x*127.1)*43758.5453);}float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(n1(i),n1(i+1.),f);}
void main(){vec3 d=normalize(p);float h=d.y;vec3 c=mix(vec3(1.,.72,.78),vec3(.42,.36,.78),smoothstep(-.06,.16,h));c=mix(c,vec3(.07,.09,.33),smoothstep(.1,.55,h));
float s=fract(sin(dot(floor(d.xy*260.),vec2(12.9898,78.233)))*43758.5453);c+=step(.9965,s)*smoothstep(.16,.45,h)*(.6+.4*sin(t*3.+s*900.));
float x=d.x*7.;float w=ns(x+t*.05)*.16+ns(x*2.7-t*.07)*.05;float b=h-.2-w;float q0=ns(x*8.+t*.3);float a=smoothstep(0.,.04,b)*exp(-b*8.)*(.1+.9*q0*q0);c+=mix(vec3(.1,.95,.62),vec3(.62,.3,1.),smoothstep(0.,.26,b))*a*.6;
vec2 q=d.xy-vec2(-.36,.42);float r=length(q);c+=vec3(1.,.95,.8)*(smoothstep(.052,.046,r)*(.9-.25*ns(d.x*90.)*ns(d.y*70.))+.18*exp(-r*9.));
gl_FragColor=vec4(mix(c,c*.35,dk),1.);}` }));
  m.renderOrder = -10; return m;
}
const TREES = {};
function treeGeo(v) {
  if (TREES[v]) return TREES[v]; const R = rng(v * 31 + 3), a = [[new THREE.CylinderGeometry(.24, .34, 1.4, 7), "#5a3b26", MX(0, .7, 0)]], n = 4;
  for (let i = 0; i < n; i++) { const r = 2.5 - i * .52, h = 2.5 - i * .22, y = 1.2 + i * 1.45; const c = new THREE.ConeGeometry(r, h, 11, 1); const p = c.attributes.position; for (let k = 0; k < p.count; k++) if (p.getY(k) < 0) { const s = .82 + R() * .34; p.setX(k, p.getX(k) * s); p.setZ(k, p.getZ(k) * s); p.setY(k, p.getY(k) - R() * .25) } c.computeVertexNormals(); a.push([c, ["#124f3d", "#17634a", "#1c7556", "#228562"][i], MX(0, y + h / 2, 0, 0, v + i)]); const s = new THREE.ConeGeometry(r * .74, h * .62, 11, 1); a.push([s, "#eef3ff", MX(.05, y + h * .72, .04, 0, v + i)]) }
  return TREES[v] = merge(a);
}
let HOUSE = null;
function houseGeo() { return HOUSE || (HOUSE = merge([[new THREE.BoxGeometry(6, 3.6, 5), "#b9763f", MX(0, 1.8, 0)], [new THREE.BoxGeometry(6.1, .25, 5.1), "#7d4b26", MX(0, 3.5, 0)], [new THREE.CylinderGeometry(0.02, 4.5, 3.2, 4), "#f2f5ff", MX(0, 5.2, 0, 0, Math.PI / 4)], [new THREE.BoxGeometry(.8, 2, .8), "#8d5a3a", MX(1.6, 5.4, 0)], [new THREE.BoxGeometry(1, .3, 1), "#ffffff", MX(1.6, 6.5, 0)]])) }
function ridge(x0, x1, base, hgt, stepx, seed, top, bot, snowy) { // силует хребта зі сніговими шапками
  const R = rng(seed), pos = [], col = [], a = new THREE.Color(top), b = new THREE.Color(bot), w = new THREE.Color("#ffffff"), P = []; let y = hgt * .5;
  for (let x = x0; x <= x1; x += stepx * (.6 + R() * .8)) { y = hgt * (.35 + .65 * Math.abs(Math.sin(x * .021 + seed)) * (.55 + R() * .45)); P.push([x, y]) }
  const tri = (p, q, r, c1, c2, c3, z = 0) => { pos.push(p[0], base + p[1], z, q[0], base + q[1], z, r[0], base + r[1], z); for (const c of [c1, c2, c3]) col.push(c.r, c.g, c.b) };
  for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], k = i % 2 ? .95 : 1.05, A = a.clone().multiplyScalar(k), B = b.clone().multiplyScalar(k); tri([p[0], -30], [q[0], -30], q, B, B, A); tri([p[0], -30], q, p, B, A, A); if (snowy) { const u = .3, sh = w.clone().multiplyScalar(i % 2 ? .78 : 1); if (q[1] > hgt * .5) { const l = [q[0] + (p[0] - q[0]) * .55, q[1] + (Math.min(p[1], q[1]) - q[1]) * .55 - hgt * u * .3], m = [q[0], q[1] - hgt * u * .55]; tri(l, m, q, sh, sh, sh, .8); if (P[i + 1]) { const z = P[i + 1], n = [q[0] + (z[0] - q[0]) * .5, q[1] + (Math.min(z[1], q[1]) - q[1]) * .5 - hgt * u * .28]; const s2 = w.clone().multiplyScalar(.86); tri(m, n, q, s2, s2, s2, .8) } } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: 2, fog: false }));
}
export function scenery(grp, B, bot, lite) {
  grp.traverse((m) => { if (m.userData.own) { m.geometry && m.geometry.dispose() } }); grp.clear();
  const x0 = (B.x0 != null ? B.x0 : 0) - 90, x1 = (B.x1 != null ? B.x1 : B.len) + 90, R = rng(11), W = x1 - x0, up = B.free ? Math.max(0, (B.y1 - B.y0) * .3) : 0;
  [[-190, 78, 26, 5, "#8d8fe0", "#f3b9cf", 1], [-140, 52, 20, 9, "#6a6fd0", "#c9a3d6", 1], [-95, 30, 14, 14, "#4b52ad", "#9b8fd0", 0]].forEach(([z, h, s, sd, a, b, sn]) => { const m = ridge(x0 + z, x1 - z, bot, h + up, s, sd, a, b, sn); m.position.z = z; m.userData.own = 1; grp.add(m) });
  const tm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, flatShading: true }), n = Math.round((lite ? 40 : 120) * Math.min(3, W / 260)), q = new THREE.Quaternion(), M4 = new THREE.Matrix4();
  for (let v = 0; v < 3; v++) { const k = Math.ceil(n / 3), im = new THREE.InstancedMesh(treeGeo(v), tm, k); for (let i = 0; i < k; i++) { const z = -9 - Math.pow(R(), 1.4) * 66, s = .75 + R() * 1.25; q.setFromAxisAngle(UP, R() * TAU); M4.compose(V3(x0 + R() * W, bot - .2, z), q, V3(s, s * (.9 + R() * .35), s)); im.setMatrixAt(i, M4) } im.frustumCulled = false; grp.add(im) }
  const hm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, flatShading: true }), hn = Math.round(W / 55);
  for (let i = 0; i < hn; i++) { const h = new THREE.Mesh(houseGeo(), hm), x = x0 + (i + .5) * W / hn + (R() - .5) * 20, z = -20 - R() * 26; h.position.set(x, bot, z); h.rotation.y = (R() - .5) * .7; const wm = new THREE.MeshBasicMaterial({ color: 0xffd77a }); [[-1.5, 1.9], [1.5, 1.9]].forEach(([a, b]) => { const w = new THREE.Mesh(geo("win", () => new THREE.PlaneGeometry(1.1, 1.2)), wm); w.position.set(a, b, 2.52); h.add(w) }); const gl = glow(0xffc35a, 7, .45); gl.position.set(0, 2, 3.4); h.add(gl); grp.add(h) }
  /* фігури-ліхтарі: пам'ятаємо, що це світ геометричних фігур */
  const cols = [0xff7eb6, 0xffd166, 0x8ef0c8, 0x7fd1ff, 0xb8a6ff], fn = Math.round((lite ? 5 : 12) * Math.min(3, W / 260));
  for (let i = 0; i < fn; i++) { const c = cols[i % 5], gg = [() => new THREE.IcosahedronGeometry(1.7, 0), () => new THREE.BoxGeometry(2.4, 2.4, 2.4), () => new THREE.TorusGeometry(1.7, .5, 8, 14), () => new THREE.OctahedronGeometry(1.9)][i % 4]; const m = new THREE.Mesh(geo("fig" + i % 4, gg), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, roughness: .3, flatShading: true })); m.position.set(x0 + 60 + (W - 120) * (i + .5) / fn, bot + 14 + R() * (12 + up * 2), -20 - R() * 30); m.rotation.set(R() * 3, R() * 3, 0); m.userData.spin = .1 + R() * .3; const s = glow(c, 9, .35); m.add(s); grp.add(m) }
}

/* ---------- поверхні траси ---------- */
export const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1] } return s / 2 };
/* ланцюжки ребер, повернутих угору (сніг) або вниз (бурульки) */
export function runs(ring, hole, test) {
  const p = (area(ring) > 0) !== !!hole ? ring : ring.slice().reverse(), n = p.length, ok = p.map((a, i) => { const b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return test(-(b[0] - a[0]) / l) }), out = [];
  let s = ok.findIndex((v, i) => v && !ok[(i + n - 1) % n]); if (s < 0) return ok[0] ? [[...p, p[0]]] : []; for (let k = 0; k < n;) { if (ok[(s + k) % n]) { const r = [p[(s + k) % n]]; while (k < n && ok[(s + k) % n]) { k++; r.push(p[(s + k) % n]) } out.push(r) } else k++ } return out;
}
/* сніговий кожух уздовж ланцюжка: заокруглений передній край */
export function snowCap(line, z0, z1, th = .26) {
  const pos = [], idx = [], n = line.length, prof = [[z1 - .02, -th], [z1 + .13, -th * .55], [z1 + .11, -.06], [z1 - .02, .03], [z0 + .02, .03], [z0 - .11, -.06], [z0 - .1, -th]], m = prof.length;
  for (let i = 0; i < n; i++) { const a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; if (ny < 0) { nx = -nx; ny = -ny } const wob = 1 + .35 * Math.sin(line[i][0] * 1.7) * Math.sin(line[i][0] * .6 + 1); for (const [z, d] of prof) { const dd = d < -.1 ? d * wob : d; pos.push(line[i][0] + nx * dd, line[i][1] + ny * dd, z) } }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < m - 1; k++) { const a = i * m + k, b = a + m; idx.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* петля-стрічка: заїзд ближче до глядача, виїзд далі */
export function loopRibbon(l, w = 1.5, dz = .85) {
  const N = 72, pos = [], idx = []; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / N * TAU, z = dz - 2 * dz * i / N, c = Math.cos(a), s = Math.sin(a); for (const [r, q] of [[l.R, w / 2], [l.R, -w / 2], [l.R + .34, -w / 2], [l.R + .34, w / 2]]) pos.push(l.x + c * r, l.y + s * r, z + q) }
  for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; idx.push(a, b, a + 4, b, b + 4, a + 4) }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g.toNonIndexed();
}
