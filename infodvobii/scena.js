/* Інфо-двобій · «Вежа»: вигляд поверхів (серверна, мережа, хмара), дах для боса й ліфт між боями.
   Усе з примітивів і намальованих на місці текстур: жодних зовнішніх файлів. */
import * as THREE from "../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */

const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .7 }, o)), bas = (c, o) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o));
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o };
function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647 }
function cnv(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _e = new THREE.Euler();
function put(im, i, x, y, z, sx = 1, sy = sx, sz = sx, ry = 0) { im.setMatrixAt(i, _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(0, ry, 0)), _s.set(sx, sy, sz))) }
let GLOW = null;
export function glow() { return GLOW = GLOW || cnv(128, 128, x => { const r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.25, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = r; x.fillRect(0, 0, 128, 128) }) }
const spr = (c, o = 1) => new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(), color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));

/* ---------- 1. Серверна ---------- */
function serverna(o) {
  const g = new THREE.Group(), r = rng(7), D = o.dark;
  const ft = cnv(512, 512, (x, w) => {
    x.fillStyle = D ? "#182036" : "#aebbd6"; x.fillRect(0, 0, w, w);
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { x.fillStyle = (a + b) % 2 ? (D ? "#1c2640" : "#b8c4dd") : (D ? "#151c30" : "#a4b2d0"); x.fillRect(a * 128 + 3, b * 128 + 3, 122, 122); if ((a * 3 + b) % 5 === 0) { x.fillStyle = D ? "#0b1020" : "#7d8db3"; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { x.beginPath(); x.arc(a * 128 + 24 + i * 20, b * 128 + 24 + j * 20, 5, 0, 7); x.fill() } } }
  }); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(9, 6);
  const fl = add(g, new THREE.PlaneGeometry(50, 34), std(0xffffff, { map: ft, roughness: .55, metalness: .1 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = !o.lite;
  // шафи: передня стінка з блоками й решіткою
  const rt = cnv(256, 768, (x, w, h) => {
    x.fillStyle = D ? "#0f1526" : "#33415f"; x.fillRect(0, 0, w, h); x.strokeStyle = D ? "#3a486d" : "#6b7ca6"; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    for (let i = 0; i < 11; i++) { const y = 26 + i * 66; x.fillStyle = i % 4 === 3 ? (D ? "#24304f" : "#4b5b82") : (D ? "#1a233c" : "#3e4d72"); x.fillRect(22, y, w - 44, 54); x.fillStyle = "rgba(0,0,0,.35)"; for (let j = 0; j < 9; j++) x.fillRect(34 + j * 13, y + 10, 6, 34); x.fillStyle = "rgba(255,255,255,.10)"; x.fillRect(22, y, w - 44, 4) }
  });
  const spots = []; for (let i = -7; i <= 7; i++) spots.push([i * 1.42, -6.6, 0, 1 + (i % 2 ? .06 : 0)]);
  for (let i = 0; i < 5; i++) { spots.push([-6.3 - i * .25, -4.6 + i * 1.5, Math.PI / 2 - .12, 1]); spots.push([6.3 + i * .25, -4.6 + i * 1.5, -Math.PI / 2 + .12, 1]) }
  const side = std(D ? 0x1a2238 : 0x46557a, { roughness: .5 }), front = std(0xffffff, { map: rt, roughness: .45 });
  const bodies = new THREE.InstancedMesh(box(1.32, 4.4, 1), side, spots.length), faces = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.26, 4.3), front, spots.length);
  const per = o.lite ? 5 : 11, leds = new THREE.InstancedMesh(box(.055, .055, .03), bas(0xffffff, { toneMapped: false }), spots.length * per), L = [];
  spots.forEach(([x, z, ry, s], i) => {
    put(bodies, i, x, 2.2 * s, z, 1, s, 1, ry); const dx = Math.sin(ry), dz = Math.cos(ry); put(faces, i, x + dx * .505, 2.2 * s, z + dz * .505, 1, s, 1, ry);
    for (let k = 0; k < per; k++) { const n = i * per + k, a = .32 + (r() * 3 | 0) * .1, y = .36 + (r() * 11 | 0) * .37; put(leds, n, x + dx * .53 + dz * a, y, z + dz * .53 - dx * a, 1, 1, 1, ry); leds.setColorAt(n, _c.set([0x4ade80, 0x4ade80, 0x38bdf8, 0xfbbf24][r() * 4 | 0])); L.push(n) }
  });
  g.add(bodies, faces, leds);
  // світлові смуги на підлозі й лотки з кабелями вгорі
  const st = bas(D ? 0x3b82f6 : 0x2f5bea, { toneMapped: false }); for (const x of [-5.25, 5.25]) add(g, box(.07, .02, 11), st, x, .012, -.4); add(g, box(10.5, .02, .07), st, 0, .012, -5.7);
  const tray = std(D ? 0x232d49 : 0x6c7ba0); for (const x of [-4.9, 4.9]) { add(g, box(.5, .08, 9), tray, x, 4.75, -2.2); [0x2f5bea, 0xe0661b, 0x2f9e4f].forEach((c, i) => add(g, new THREE.CylinderGeometry(.05, .05, 9, 6), std(c), x - .14 + i * .14, 4.83, -2.2).rotation.x = Math.PI / 2) }
  const lamp = bas(0xdbe7ff, { toneMapped: false }); for (const x of [-3.2, 3.2]) add(g, box(2.4, .05, .16), lamp, x, 5.6, -4.4);
  let t = 0;
  return { g, sky: D ? [[0, "#060a16"], [.5, "#101a36"], [1, "#0a1022"]] : [[0, "#8496c2"], [.5, "#b3c1e2"], [1, "#96a6cc"]], fog: D ? 0x0f1830 : 0xa9b8db, fogR: [9, 30], hl: D ? .95 : 1.35, dl: D ? 2 : 2.3, dlc: 0xe8f0ff,
    tick(dt) { t += dt; if (t < .12) return; t = 0; for (let k = 0; k < 6; k++) leds.setColorAt(L[Math.random() * L.length | 0], _c.set([0x4ade80, 0x166534, 0x38bdf8, 0xfbbf24, 0x1e293b][Math.random() * 5 | 0])); leds.instanceColor.needsUpdate = true } };
}

/* ---------- 2. Мережа ---------- */
function merezha(o) {
  const g = new THREE.Group(), r = rng(21), D = o.dark, line = D ? 0x22d3ee : 0x0e7490;
  const ft = cnv(512, 512, (x, w) => { x.fillStyle = D ? "#07202b" : "#b4dbe6"; x.fillRect(0, 0, w, w); x.strokeStyle = D ? "rgba(34,211,238,.35)" : "rgba(14,116,144,.32)"; x.lineWidth = 3; const R = 64; for (let a = -1; a < 6; a++) for (let b = -1; b < 6; b++) { const cx = a * R * 1.5 + 32, cy = b * R * 1.732 + (a % 2 ? R * .866 : 0); x.beginPath(); for (let k = 0; k < 7; k++) x[k ? "lineTo" : "moveTo"](cx + R * Math.cos(k * Math.PI / 3), cy + R * Math.sin(k * Math.PI / 3)); x.stroke() } });
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(8, 6);
  const fl = add(g, new THREE.PlaneGeometry(50, 34), std(0xffffff, { map: ft, roughness: .5 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = !o.lite;
  // вузли та зв'язки
  const N = []; for (let i = 0; i < 30; i++) { const a = -1.45 + i / 29 * 2.9 + (r() - .5) * .12, R = 9 + r() * 4; N.push(new THREE.Vector3(Math.sin(a) * R, .9 + r() * 5.4, 2.5 - Math.cos(a) * R)) }
  const E = []; N.forEach((p, i) => { N.map((q, j) => [p.distanceTo(q), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(([, j]) => { if (j > i) E.push([i, j]) }) });
  const lg = new THREE.BufferGeometry().setFromPoints(E.flatMap(([a, b]) => [N[a], N[b]])); g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: line, transparent: true, opacity: .6 })));
  const nodes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.2, 1), std(0xffffff, { roughness: .35, emissive: D ? 0x164e63 : 0, emissiveIntensity: .8 }), N.length);
  N.forEach((p, i) => { const s = .8 + r() * 1.1; put(nodes, i, p.x, p.y, p.z, s); nodes.setColorAt(i, _c.set([0x22d3ee, 0x7d9bff, 0xffb020, 0x67e8f9][i % 4])) }); g.add(nodes);
  // пакети даних біжать зв'язками
  const K = o.lite ? 10 : 26, pk = new THREE.InstancedMesh(box(.16, .16, .16), bas(0xffffff, { toneMapped: false }), K), P = []; for (let i = 0; i < K; i++) { P.push({ e: r() * E.length | 0, k: r(), v: .3 + r() * .5 }); pk.setColorAt(i, _c.set(i % 3 ? 0xffb020 : 0xffffff)) } pk.frustumCulled = false; g.add(pk);
  // роутери обабіч арени
  const W = []; for (const [x, z, ry] of [[-6.4, -1.6, .55], [6.4, -1.6, -.55]]) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; g.add(b);
    const m = std(D ? 0x1f3a4d : 0xf4f6fb, { roughness: .4 }), dk = std(0x18202f); add(b, box(2.6, .62, 1.3), m, 0, .45, 0).castShadow = !o.lite; add(b, box(2.62, .08, 1.32), std(0x0891b2), 0, .2, 0);
    for (let i = 0; i < 5; i++) add(b, box(.12, .12, .03), bas([0x4ade80, 0x4ade80, 0xffb020, 0x38bdf8, 0x4ade80][i], { toneMapped: false }), -.8 + i * .3, .5, .66);
    for (const ax of [-1.05, 0, 1.05]) { const a = add(b, box(.13, 1.7, .13), dk, ax, 1.5, -.5); a.rotation.z = ax * -.12 }
    for (let i = 0; i < 3; i++) { const w = add(b, new THREE.TorusGeometry(.5, .035, 6, 28, Math.PI * .7), bas(line, { transparent: true, toneMapped: false }), 0, 2.2, -.5); w.rotation.z = Math.PI * .15; w.userData.k = i / 3; W.push(w) }
  }
  return { g, sky: D ? [[0, "#030d14"], [.45, "#083344"], [.56, "#0a2a38"], [1, "#04141c"]] : [[0, "#7cc4da"], [.45, "#c5e8f1"], [.56, "#d9f1f7"], [1, "#9fd0de"]], fog: D ? 0x08303f : 0xc0e4ee, fogR: [12, 34], hl: D ? 1.05 : 1.5, dl: D ? 2 : 2.4, dlc: 0xf0fbff,
    tick(dt) {
      P.forEach((p, i) => { p.k += dt * p.v; if (p.k >= 1) { p.k = 0; p.e = Math.random() * E.length | 0 } const [a, b] = E[p.e]; _p.lerpVectors(N[a], N[b], p.k); pk.setMatrixAt(i, _m.makeTranslation(_p.x, _p.y, _p.z)) }); pk.instanceMatrix.needsUpdate = true;
      W.forEach(w => { w.userData.k = (w.userData.k + dt * .45) % 1; const s = .5 + w.userData.k * 1.8; w.scale.set(s, s, 1); w.material.opacity = 1 - w.userData.k });
    } };
}

/* ---------- 3. Хмара ---------- */
function khmara(o) {
  const g = new THREE.Group(), r = rng(5), D = o.dark, n = o.lite ? 70 : 170;
  const puff = new THREE.InstancedMesh(new THREE.SphereGeometry(1, o.lite ? 10 : 16, o.lite ? 8 : 12), std(D ? 0x8fa3d9 : 0xffffff, { roughness: 1, emissive: D ? 0x26305c : 0x9db4e0, emissiveIntensity: D ? .5 : .28 }), n); puff.receiveShadow = !o.lite; g.add(puff);
  const C = []; const cl = (x, y, z, s) => C.push([x, y, z, s]);
  for (let i = 0; i < 16; i++) cl(-9 + i * 1.2, -.85 + r() * .25, -3.6 - r() * 1.6, 1.4 + r() * .6);
  for (let i = 0; i < 9; i++) { cl(-6.4 - r() * 1.4, -.35 + r() * .5, -3 + i * .75, 1.2 + r() * .7); cl(6.4 + r() * 1.4, -.35 + r() * .5, -3 + i * .75, 1.2 + r() * .7) }
  for (let i = 0; i < 14; i++) cl(-6 + i * .92, -.95 + r() * .2, 2.7 + r() * .7, .9 + r() * .4);
  for (let i = 0; i < 26; i++) cl(-5 + (i % 9) * 1.25, -1.05, -2 + (i / 9 | 0) * 1.6, 1.15 + r() * .2);
  [[-8, 3.8, -11], [8.6, 4.4, -12], [-3.5, 6.4, -15], [4.6, 6.2, -14], [12, 2.4, -9], [-12, 2.2, -9]].forEach(([x, y, z]) => { for (let k = 0; k < 9; k++) cl(x + (k - 4) * .62, y + r() * .5 - Math.abs(k - 4) * .12, z + r() * .7, .95 - Math.abs(k - 4) * .12 + r() * .2) });
  while (C.length > n) C.splice(r() * C.length | 0, 1); C.forEach((c, i) => put(puff, i, c[0], c[1], c[2], c[3], c[3] * .78, c[3])); for (let i = C.length; i < n; i++) put(puff, i, 0, -50, 0, .001);
  const sun = spr(D ? 0xc7d2fe : 0xfff1c2, .95); sun.position.set(7.4, 7.4, -17); sun.scale.setScalar(D ? 7 : 11); g.add(sun); const disk = add(g, new THREE.CircleGeometry(D ? 1 : 1.25, 40), bas(D ? 0xe8ecff : 0xffe7a3, { fog: false, toneMapped: false }), 7.4, 7.4, -17.2);
  // файли, що літають у хмарі
  const F = [], ic = ["📄", "🖼️", "🎵", "📁", "🎬", "📊"]; ic.forEach((e, i) => {
    const t = cnv(256, 256, x => { x.fillStyle = "#fff"; x.strokeStyle = "#18202f"; x.lineWidth = 10; x.beginPath(); x.roundRect ? x.roundRect(20, 20, 216, 216, 40) : x.rect(20, 20, 216, 216); x.fill(); x.stroke(); x.font = "120px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(e, 128, 138) });
    const m = add(g, box(.8, .8, .16), [std(0xc3cde4), std(0xc3cde4), std(0xc3cde4), std(0xc3cde4), std(0xffffff, { map: t }), std(0xffffff)], (i % 2 ? 1 : -1) * (5.4 + (i / 2 | 0) * .9), 1.7 + (i / 2 | 0) * 1.25, -1.4 - (i / 2 | 0) * 1.3); m.userData = { y: m.position.y, k: i }; F.push(m)
  });
  let t = 0; void disk;
  return { g, sky: D ? [[0, "#0b1030"], [.42, "#2a3a80"], [.52, "#5468b8"], [1, "#2b3674"]] : [[0, "#2f78d8"], [.36, "#5aa5ee"], [.47, "#8cc6f7"], [.53, "#cfe8fd"], [1, "#a8d0f3"]], fog: D ? 0x3a4a90 : 0xc4e2fb, fogR: [15, 42], hl: D ? 1.25 : 1.75, dl: D ? 2.1 : 2.7, dlc: D ? 0xdfe6ff : 0xfff3d6,
    tick(dt) { t += dt; puff.position.y = Math.sin(t * .5) * .06; puff.position.x = Math.sin(t * .12) * .35; F.forEach(m => { m.position.y = m.userData.y + Math.sin(t * .9 + m.userData.k) * .22; m.rotation.y = Math.sin(t * .6 + m.userData.k * 1.7) * .5 }) } };
}

/* ---------- 4. Дах: сцена боса ---------- */
function dakh(o) {
  const g = new THREE.Group(), r = rng(33), D = o.dark;
  const ft = cnv(512, 512, (x, w) => { x.fillStyle = D ? "#241d3d" : "#5a4f86"; x.fillRect(0, 0, w, w); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${D ? "150,130,220" : "255,255,255"},${r() * .07})`; x.fillRect(r() * w, r() * w, 3, 3) } x.strokeStyle = "rgba(0,0,0,.28)"; x.lineWidth = 5; for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, w); x.moveTo(0, i * 256); x.lineTo(w, i * 256); x.stroke() } });
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(6, 4);
  const fl = add(g, new THREE.PlaneGeometry(17, 11), std(0xffffff, { map: ft, roughness: .85 }), 0, 0, -.6); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = !o.lite;
  // майданчик із зіркою під ареною, парапет і гірлянди вогнів
  const pm = std(D ? 0x3b3161 : 0x7a6cab), gold = std(0xffb020, { emissive: 0x7a4c00, emissiveIntensity: .5, roughness: .4 });
  add(g, box(17, .7, .35), pm, 0, .35, -6.1); add(g, box(.35, .7, 11), pm, -8.5, .35, -.6); add(g, box(.35, .7, 11), pm, 8.5, .35, -.6); add(g, box(17.1, .1, .45), gold, 0, .74, -6.1);
  const lampN = 26, lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(.09, 8, 6), bas(0xffffff, { toneMapped: false }), lampN); for (let i = 0; i < lampN; i++) { put(lamps, i, -8.2 + i * .656, .9, -6.1); lamps.setColorAt(i, _c.set([0xffd166, 0x67e8f9, 0xf0abfc][i % 3])) } g.add(lamps);
  // нічне місто внизу
  const wt = cnv(128, 256, (x, w, h) => { x.fillStyle = "#1b1836"; x.fillRect(0, 0, w, h); for (let a = 0; a < 6; a++) for (let b = 0; b < 14; b++) { x.fillStyle = r() < .5 ? ["#ffd58a", "#9ad8ff", "#ffe9bd"][r() * 3 | 0] : "#2a2550"; x.fillRect(9 + a * 20, 8 + b * 18, 11, 10) } });
  const cN = o.lite ? 26 : 54, city = new THREE.InstancedMesh(box(1, 1, 1), bas(D ? 0xb9b4dd : 0xffffff, { map: wt }), cN); for (let i = 0; i < cN; i++) { const x = -21 + (i % (cN / 2)) / (cN / 2) * 42 + r(), h = 5 + r() * 6; put(city, i, x, -4.6 + h / 2, i < cN / 2 ? -13 - r() * 2 : -18 - r() * 3, 1.5 + r(), h, 1.5) } g.add(city);
  // щогла з маячком і тарілка зв'язку
  const mt = std(0x9aa4b6, { metalness: .4, roughness: .4 }), mast = new THREE.Group(); mast.position.set(-6.4, 0, -3.8); g.add(mast);
  for (const [x, z] of [[-.35, -.3], [.35, -.3], [0, .35]]) { const l = add(mast, new THREE.CylinderGeometry(.05, .06, 5.2, 6), mt, x * .55, 2.6, z * .55); l.rotation.set(-z * .12, 0, x * .12) } for (let i = 0; i < 5; i++) add(mast, new THREE.TorusGeometry(.3 - i * .04, .035, 6, 14), mt, 0, .8 + i * .95, 0).rotation.x = Math.PI / 2;
  const bec = add(mast, new THREE.SphereGeometry(.16, 12, 8), bas(0xff4d4d, { toneMapped: false }), 0, 5.35, 0), bg = spr(0xff4d4d, .9); bg.position.set(0, 5.35, 0); bg.scale.setScalar(1.6); mast.add(bg);
  const dish = new THREE.Group(); dish.position.set(6.5, 1.5, -3.6); dish.rotation.set(-.5, -.5, 0); g.add(dish); add(g, new THREE.CylinderGeometry(.12, .2, 1.5, 10), mt, 6.5, .75, -3.6);
  const dm = add(dish, new THREE.SphereGeometry(1.25, 26, 12, 0, Math.PI * 2, 0, 1.05), std(0xf4f6fb, { side: THREE.DoubleSide, roughness: .4 })); dm.rotation.x = -Math.PI / 2; dm.position.z = -1; add(dish, new THREE.CylinderGeometry(.03, .03, 1.1, 6), mt, 0, 0, .1).rotation.x = Math.PI / 2; add(dish, new THREE.SphereGeometry(.12, 10, 8), gold, 0, 0, .66);
  const mg = spr(0xd8ccff, .8); mg.position.set(-8.5, 8, -20); mg.scale.setScalar(8); g.add(mg); const moon = add(g, new THREE.CircleGeometry(1.5, 40), bas(0xf3efff, { fog: false, toneMapped: false }), -8.5, 8, -20.2);
  // друга фаза: буря, блискавки й кільце пікселів навколо боса
  const oN = 34, orb = new THREE.InstancedMesh(box(.13, .13, .13), bas(0xffffff, { toneMapped: false }), oN); for (let i = 0; i < oN; i++) orb.setColorAt(i, _c.set([0xfde047, 0xc084fc, 0xf472b6][i % 3])); orb.visible = false; orb.frustumCulled = false; g.add(orb);
  const aura = spr(0xc026d3, .75); aura.scale.set(4.6, 5, 1); aura.visible = false; g.add(aura);
  const bolt = new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(14 * 3), 3)), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, fog: false })), bolt2 = new THREE.Line(bolt.geometry, bolt.material); bolt.frustumCulled = bolt2.frustumCulled = false; bolt2.position.x = .05; g.add(bolt, bolt2);
  const Z = { g, ph: 1, t: 0, nb: 1.2, flash: 0, sky: 0, fog: 0, fogR: [14, 40], hl: 0, dl: 0, dlc: 0xffe9d0, boss: null,
    set(ph) {
      Z.ph = ph; const p2 = ph === 2; orb.visible = aura.visible = p2; bolt.material.opacity = 0; moon.material.color.set(p2 ? 0xffb4c4 : 0xf3efff); mg.material.color.set(p2 ? 0xff5c8a : 0xd8ccff);
      Z.sky = p2 ? [[0, "#2a0617"], [.36, "#7a1238"], [.5, "#c2335a"], [.56, "#5b1240"], [1, "#1a0618"]] : D ? [[0, "#0a0720"], [.4, "#2b1d63"], [.52, "#6d3f9e"], [.57, "#2a1d52"], [1, "#120c2c"]] : [[0, "#3b2f86"], [.4, "#7b62c9"], [.52, "#f0a3b4"], [.57, "#8b73cf"], [1, "#4a3c92"]];
      Z.fog = p2 ? 0x5b1238 : D ? 0x2a1d52 : 0x8672c4; Z.hl = p2 ? .95 : D ? 1.1 : 1.45; Z.dl = p2 ? 1.9 : D ? 2 : 2.3; Z.dlc = p2 ? 0xffc2cf : 0xffe9d0;
    },
    tick(dt) {
      Z.t += dt; const b = .5 + .5 * Math.sin(Z.t * (Z.ph === 2 ? 5 : 2.4)); bg.material.opacity = .25 + b * .7; bec.scale.setScalar(.85 + b * .3); dish.rotation.y = -.5 + Math.sin(Z.t * .4) * .4;
      if (Z.ph !== 2) return;
      const B = Z.boss, bx = B ? B.position.x : 1.9, by = B ? B.position.y : .7; aura.position.set(bx, by + 1.25, -.1); aura.material.opacity = .5 + Math.sin(Z.t * 3) * .15;
      for (let i = 0; i < oN; i++) { const a = i / oN * Math.PI * 2 + Z.t * 1.3, R = 1.35 + (i % 3) * .14; _e.set(a * 2, a, 0); orb.setMatrixAt(i, _m.compose(_p.set(bx + Math.cos(a) * R, by + 1.2 + Math.sin(a * 2 + i) * .35 + (i % 3 - 1) * .3, .55 + Math.sin(a) * R * .8), _q.setFromEuler(_e), _s.setScalar(.8 + (i % 4) * .25))) } orb.instanceMatrix.needsUpdate = true;
      if (bolt.material.opacity > 0) bolt.material.opacity = Math.max(0, bolt.material.opacity - dt * 3); Z.flash = Math.max(0, Z.flash - dt * 3);
      Z.nb -= dt; if (Z.nb <= 0 && !o.rm) { Z.nb = 2.4 + Math.random() * 2; const a = bolt.geometry.attributes.position; let x = (Math.random() < .5 ? -1 : 1) * (4.8 + Math.random() * 4), y = 10; for (let i = 0; i < 14; i++) { a.setXYZ(i, x, y, -11); x += (Math.random() - .5) * 1.2; y -= .75 } a.needsUpdate = true; bolt.material.opacity = 1; Z.flash = 1 }
    } };
  Z.set(1); return Z;
}
export const ZONES = { serverna: ["🗄️", "Серверна"], merezha: ["🌐", "Мережа"], khmara: ["☁️", "Хмара"], dakh: ["🌃", "Дах"] };
export const zoneOf = (i, N) => i >= N ? "dakh" : i < N / 3 ? "serverna" : i < N * 2 / 3 ? "merezha" : "khmara";
export function makeZone(k, o) { return { serverna, merezha, khmara, dakh }[k](o) }

/* ---------- ліфт: вежа в розрізі, кабіна з героєм піднімається на наступний поверх ---------- */
const ZC = { serverna: [0x3f5486, 0x7fb0ff], merezha: [0x0e7490, 0x67e8f9], khmara: [0x6f9be8, 0xeaf4ff], dakh: [0x6d28d9, 0xffb020] };
export function makeLift(N, icons, o) {
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1.8, 1, 130), H = 2.7, y0 = i => i * H;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), bas(0xffffff, { side: THREE.BackSide, fog: false, map: cnv(8, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); (o.dark ? [[0, "#0b0a24"], [.45, "#2a3a80"], [.62, "#141b38"], [1, "#0a1020"]] : [[0, "#4b3f97"], [.4, "#6fb0f2"], [.6, "#dcefff"], [1, "#9fb0d6"]]).forEach(([a, c]) => g.addColorStop(a, c)); x.fillStyle = g; x.fillRect(0, 0, w, h) }) })); sc.add(sky);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x667090, o.dark ? 1.5 : 1.9)); const dl = new THREE.DirectionalLight(0xfff4e6, 2.1); dl.position.set(-4, 6, 8); sc.add(dl); sc.add(dl.target);
  const wall = std(o.dark ? 0x232a45 : 0xe6ebf6, { roughness: .8 }), slab = std(0x18202f), glassM = std(0xbfdcff, { transparent: true, opacity: .16, roughness: .1 });
  for (let i = 0; i <= N; i++) {
    const z = zoneOf(i, N), [c, l] = ZC[z], g = new THREE.Group(); g.position.y = y0(i); sc.add(g);
    const done = i < o.from + (o.won ? 1 : 0);
    if (i < N) { add(g, box(5.4, H, 2), wall, -1.7, H / 2, -1.4); add(g, box(5.5, .16, 2.3), slab, -1.7, 0, -1.3); add(g, box(4.3, H - .7, .1), std(c, { emissive: l, emissiveIntensity: i === o.to ? .55 : .18 }), -1.75, H / 2 + .05, -.38); add(g, box(4.6, H - .42, .16), slab, -1.75, H / 2 + .05, -.5) }
    else { add(g, box(6.2, .22, 2.8), slab, -1.7, 0, -1.3); for (let k = 0; k < 7; k++) add(g, box(.42, .42, .3), std(0xffb020), -4.3 + k * .87, .3, .02); }
    const t = cnv(512, 256, x => { x.textAlign = "center"; x.textBaseline = "middle"; x.font = "150px sans-serif"; x.fillText(icons[i], 350, 138); x.font = '800 104px Unbounded,"Arial Black",sans-serif'; x.lineWidth = 16; x.strokeStyle = "#18202f"; x.fillStyle = done ? "#8df0a0" : "#fff"; const s = i < N ? (done ? "✓" : String(i + 1)) : "👑"; if (i < N) x.strokeText(s, 140, 136); x.fillText(s, 140, 136) });
    const lab = add(g, new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }), -1.75, H / 2 + (i < N ? .05 : .55), -.3); if (i >= N) lab.position.z = .1;
  }
  for (let i = 0; i < 9; i++) for (let j = -1; j < 2; j++) { const p = new THREE.Mesh(new THREE.SphereGeometry(1 - Math.abs(j) * .28, 12, 9), std(0xffffff, { roughness: 1, transparent: true, opacity: .92 })); p.scale.set(1.3, .85, .8); p.position.set((i % 2 ? 1 : -1) * (6 + (i * 5) % 7) + (i % 3) + j * 1.15, y0(N) * .55 + (i * 7 % 9) * y0(N) * .06, -8 - (i * 3) % 5); sc.add(p) }
  add(sc, new THREE.PlaneGeometry(80, 30), std(o.dark ? 0x141b2e : 0xb7c4e2), 0, -.02, 0).rotation.x = -Math.PI / 2;
  for (const x of [1.35, 3.25]) add(sc, box(.12, y0(N) + 3, .12), std(0x5b6578, { metalness: .4 }), x, (y0(N) + 3) / 2, -1.2); add(sc, box(1.9, y0(N) + 3, .06), glassM, 2.3, (y0(N) + 3) / 2, -1.25);
  const cab = new THREE.Group(); cab.position.set(2.3, 0, -.2); sc.add(cab);
  add(cab, box(1.9, .12, 1.7), std(0xffb020), 0, .06, 0); add(cab, box(1.9, .12, 1.7), std(0xffb020), 0, 2.42, 0); for (const x of [-.9, .9]) for (const z of [-.8, .8]) add(cab, box(.08, 2.4, .08), std(0x18202f), x, 1.2, z); add(cab, box(1.8, 2.3, .03), glassM, 0, 1.24, -.8); const lm = add(cab, box(1.2, .04, 1), bas(0xfff3c4, { toneMapped: false }), 0, 2.34, 0); void lm;
  const L = { sc, cam, cab, t: 0, d: 2.5, k: 0, from: y0(Math.max(0, o.from)), to: y0(o.to),
    resize(a) { cam.aspect = a; L.z = a < 1 ? 15 : 9.6; cam.updateProjectionMatrix() },
    tick(dt) { L.t += dt; const k = Math.min(1, Math.max(0, (L.t - .35) / (L.d - .75))), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; L.k = k; const y = L.from + (L.to - L.from) * e; cab.position.y = y + .02; cam.position.set(1.4, y + 2 + (1 - k) * .3, L.z); cam.lookAt(.35, y + 1.35, 0); dl.position.y = y + 6; dl.target.position.y = y; sky.position.y = y * .2; return L.t >= L.d } };
  L.resize(1.8); return L;
}
export function drop(root) { root.traverse(m => { if (m.geometry) m.geometry.dispose(); [].concat(m.material || []).forEach(x => { if (x.map && x.map !== GLOW) x.map.dispose(); x.dispose() }) }) }
