/* Інфо-двобій · «Вежа»: власні 3D-моделі охоронців поверхів і боса Семестрона.
   Кожен охоронець — окрема фігура з примітивів у кубічному стилі арени: Піксель, Курсор, Кеш, Буфер, Драйвер,
   Фаєрвол, Протокол, Компілятор, Сервер, Кластер і Семестрон. Однаковий скелет (руки, ноги, тулуб, голова)
   і власні анімації: стійка, удари руками, удари ногами, падіння, радість. */
import * as THREE from "../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */

const DARK = 0x18202f, WHITE = 0xf4f6fb;
/* коробка зі скругленими ребрами: кути м'яко ловлять світло, а контур виходить суцільним */
function B(w, h, d) {
  const r = Math.min(.05, Math.min(w, h, d) * .3), g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2];
  for (let i = 0; i < p.count; i++) {
    const c = [p.getX(i), p.getY(i), p.getZ(i)].map((v, a) => Math.abs(v) > .4 ? Math.sign(v) * H[a] : Math.sign(v) * (H[a] - r)), q = c.map((v, a) => Math.max(-H[a] + r, Math.min(H[a] - r, v)));
    const e = c.map((v, a) => v - q[a]), l = Math.hypot(...e) || 1; n.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); p.setXYZ(i, q[0] + e[0] / l * r, q[1] + e[1] / l * r, q[2] + e[2] / l * r);
  }
  return g;
}
/* зливаємо деталі однієї частини тіла: замість десятків маленьких моделей — одна на матеріал */
function flat(list) {
  let nv = 0, ni = 0; const S = list.map(m => { m.updateMatrix(); const g = m.geometry, c = g.attributes.position.count; nv += c; ni += g.index ? g.index.count : c; return { g, x: m.matrix, c } });
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), v = new THREE.Vector3(), nm = new THREE.Matrix3(); let o = 0, k = 0;
  S.forEach(({ g, x, c }) => {
    const p = g.attributes.position, n = g.attributes.normal; nm.getNormalMatrix(x);
    for (let i = 0; i < c; i++) { v.fromBufferAttribute(p, i).applyMatrix4(x).toArray(P, (o + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, (o + i) * 3) }
    if (g.index) for (let i = 0; i < g.index.count; i++) I[k++] = g.index.getX(i) + o; else for (let i = 0; i < c; i++) I[k++] = i + o; o += c; g.dispose();
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}
/* усереднені нормалі в однакових точках: контур не рветься на ребрах */
export function smooth(g) {
  const p = g.attributes.position, n = g.attributes.normal, M = new Map(), K = new Array(p.count), A = new Float32Array(p.count * 3), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { const k = K[i] = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`, a = M.get(k) || M.set(k, new THREE.Vector3()).get(k); a.add(v.fromBufferAttribute(n, i)) }
  M.forEach(a => a.normalize()); K.forEach((k, i) => M.get(k).toArray(A, i * 3)); return new THREE.BufferAttribute(A, 3);
}
const INK = () => new THREE.MeshBasicMaterial({ color: 0x10151f, side: THREE.BackSide });
function bake(root, w) {
  const G = []; root.traverse(o => { if (!o.isMesh && o.children.some(c => c.isMesh)) G.push(o) }); const ink = INK();
  G.forEach(g => {
    const ms = g.children.filter(c => c.isMesh), by = new Map(); ms.forEach(m => { by.has(m.material) || by.set(m.material, []); by.get(m.material).push(m) }); ms.forEach(m => g.remove(m));
    const all = []; by.forEach((l, mat) => { const o = new THREE.Mesh(flat(l), mat); o.castShadow = o.receiveShadow = true; g.add(o); all.push(o) });
    const h = flat(all.map(o => new THREE.Mesh(o.geometry.clone(), ink))), n = smooth(h), p = h.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * w, p.getY(i) + n.getY(i) * w, p.getZ(i) + n.getZ(i) * w);
    const e = new THREE.Mesh(h, ink); e.userData.ink = true; g.add(e);
  });
}
/* контур для бійців з кістками: та сама модель, трохи роздута назовні */
export function inkSkinned(m, w) {
  const mat = INK(); mat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 inkN;").replace("#include <begin_vertex>", `#include <begin_vertex>\ntransformed += inkN * ${w.toFixed(5)};`) }; mat.customProgramCacheKey = () => "ink" + w.toFixed(5);
  if (!m.geometry.attributes.inkN) m.geometry.setAttribute("inkN", smooth(m.geometry));
  const o = m.isSkinnedMesh ? new THREE.SkinnedMesh(m.geometry, mat) : new THREE.Mesh(m.geometry, mat); if (m.isSkinnedMesh) o.bind(m.skeleton, m.bindMatrix); o.position.copy(m.position); o.quaternion.copy(m.quaternion); o.scale.copy(m.scale); o.frustumCulled = false; o.userData.ink = true; m.parent.add(o); return o;
}

function kit() {
  const mats = [], glow = [];
  const M = (c, o = {}) => { const m = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .5, metalness: 0 }, o)); (o.emissive ? glow : mats).push(m); return m };
  const E = (c, k = .9) => M(c, { emissive: c, emissiveIntensity: k, roughness: .4 });
  const add = (p, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; o.receiveShadow = true; p.add(o); return o };
  const node = (p, name, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.name = name; g.position.set(x, y, z); p.add(g); return g };
  return { mats, glow, M, E, add, node };
}

/* очі: білки, зіниці й сердиті брови; z — передня площина, на якій вони сидять */
function eyes(K, p, y, z, o = {}) {
  const s = o.s || 1, dx = (o.dx || .13) * s, wm = K.M(o.white || WHITE), pm = o.glow ? K.E(o.glow, 1.1) : K.M(DARK), bm = K.M(o.brow || DARK);
  for (const sx of [-1, 1]) {
    K.add(p, B(.14 * s, .14 * s, .04), wm, sx * dx, y, z + .02);
    K.add(p, B(.065 * s, .08 * s, .03), pm, sx * dx + sx * -.02 * s, y - .01 * s, z + .05);
    if (o.brow !== false) K.add(p, B(.17 * s, .035 * s, .04), bm, sx * dx, y + .1 * s, z + .04, 0, 0, sx * .32);
  }
}

/* спільний скелет; tw — ширина тулуба (для плечей), limb — колір рук і ніг, fist — колір кулаків */
function rig(K, tw, limb, fist, foot) {
  const root = new THREE.Group(); root.name = "guard";
  const R = K.node(root, "rig"), lm = K.M(limb), fm = K.M(fist || limb), sm = K.M(foot || DARK);
  for (const [n, sx] of [["legL", -1], ["legR", 1]]) {
    const L = K.node(R, n, sx * .16, .45, 0);
    K.add(L, B(.17, .36, .19), lm, 0, -.18, 0); K.add(L, B(.23, .1, .31), sm, 0, -.4, .04);
  }
  const hips = K.node(R, "hips", 0, .45, 0), body = K.node(hips, "body"), head = K.node(body, "head", 0, .7, 0);
  for (const [n, sx] of [["armL", -1], ["armR", 1]]) {
    const A = K.node(body, n, sx * (tw / 2 + .09), .58, 0);
    K.add(A, B(.14, .36, .14), lm, 0, -.17, 0); K.add(A, B(.21, .2, .21), fm, 0, -.43, 0);
  }
  return { root, body, head };
}

/* --- охоронці --- */
const BUILD = {
  piksel(K) { // піксельна істота: кубічна голова з «пікселями», що відкололися
    const g = 0x2f9e4f, l = 0x6fd17f, d = 0x1f7a3a, r = rig(K, .62, d, l), G = K.M(g), L = K.M(l), D = K.M(d);
    K.add(r.body, B(.62, .62, .42), G, 0, .31, 0);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if ((a + b) % 2 === 0) K.add(r.body, B(.17, .17, .03), L, (a - 1) * .19, .12 + b * .19, .22);
    K.add(r.head, B(.64, .56, .56), G, 0, .28, 0);
    K.add(r.head, B(.16, .16, .16), L, -.3, .58, -.05); K.add(r.head, B(.16, .16, .16), D, .3, .58, .05);
    K.add(r.head, B(.1, .1, .1), L, .44, .74, 0); K.add(r.head, B(.08, .08, .08), L, -.46, .82, .08);
    K.add(r.head, B(.4, .07, .03), D, 0, .1, .29);
    eyes(K, r.head, .34, .28);
    return r;
  },
  kursor(K) { // курсор миші: голова — біла стрілка з чорним контуром
    const c = 0x0ea5e9, r = rig(K, .56, c, WHITE), C = K.M(c), W = K.M(WHITE), D = K.M(DARK);
    K.add(r.body, B(.56, .6, .4), C, 0, .3, 0); K.add(r.body, B(.3, .3, .03), W, 0, .34, .21);
    K.add(r.body, B(.04, .16, .04), D, 0, .4, .23);
    const pts = [[0, 0], [0, -1], [.26, -.76], [.44, -1.12], [.6, -1.04], [.43, -.7], [.74, -.7]];
    const shp = (k, ox, oy) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](ox + x * k, oy + y * k)); s.closePath(); return s };
    const ex = (s, d) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
    const a = K.add(r.head, ex(shp(.8, -.3, .9), .16), W, 0, 0, -.04);
    K.add(r.head, ex(shp(.92, -.33, .99), .1), D, 0, 0, -.08);
    eyes(K, r.head, .42, .12, { s: .8, dx: .11 }); void a;
    return r;
  },
  kesh(K) { // кеш: шафа з шухлядами, голова — тека
    const c = 0x8b5cf6, l = 0xc4b5fd, r = rig(K, .66, 0x6d28d9, l), C = K.M(c), L = K.M(l), D = K.M(DARK);
    K.add(r.body, B(.66, .64, .44), C, 0, .32, 0);
    for (const y of [.17, .47]) { K.add(r.body, B(.56, .24, .03), L, 0, y, .23); K.add(r.body, B(.18, .05, .05), D, 0, y, .26) }
    K.add(r.head, B(.66, .44, .42), L, 0, .24, 0); K.add(r.head, B(.28, .1, .42), L, -.19, .5, 0);
    K.add(r.head, B(.66, .03, .43), C, 0, .36, 0);
    eyes(K, r.head, .2, .21);
    return r;
  },
  bufer(K) { // буфер обміну: голова — планшет із затискачем
    const c = 0xeab308, r = rig(K, .56, 0xca8a04, 0xfde047), C = K.M(c), Br = K.M(0x8a5a2b), W = K.M(WHITE), Mt = K.M(0x94a3b8), Gr = K.M(0xcbd5e1);
    K.add(r.body, B(.56, .6, .4), C, 0, .3, 0); K.add(r.body, B(.4, .08, .03), K.M(0xfde047), 0, .5, .21);
    K.add(r.head, B(.62, .74, .1), Br, 0, .36, 0); K.add(r.head, B(.52, .6, .03), W, 0, .32, .06);
    K.add(r.head, B(.28, .13, .14), Mt, 0, .72, .02); K.add(r.head, B(.12, .06, .16), Mt, 0, .8, .02);
    for (const y of [.18, .1]) K.add(r.head, B(.36, .03, .02), Gr, 0, y, .08);
    eyes(K, r.head, .4, .06, { s: .95 });
    return r;
  },
  drajver(K) { // драйвер: голова — шестерня, що крутиться
    const c = 0x64748b, l = 0x94a3b8, r = rig(K, .6, 0x475569, l), C = K.M(c), L = K.M(l), D = K.M(DARK);
    K.add(r.body, B(.6, .6, .42), C, 0, .3, 0);
    for (const x of [-.22, .22]) for (const y of [.08, .52]) K.add(r.body, new THREE.CylinderGeometry(.03, .03, .03, 10), L, x, y, .22, Math.PI / 2);
    const gear = K.node(r.head, "gear", 0, .32, 0);
    K.add(gear, new THREE.CylinderGeometry(.3, .3, .2, 24), L, 0, 0, 0, Math.PI / 2);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; K.add(gear, B(.14, .12, .2), L, Math.cos(a) * .34, Math.sin(a) * .34, 0, 0, 0, a) }
    K.add(r.head, new THREE.CylinderGeometry(.2, .2, .03, 24), C, 0, .32, .1, Math.PI / 2);
    eyes(K, r.head, .34, .1, { s: .85, dx: .1 });
    return r;
  },
  faiervol(K) { // фаєрвол: широка цегляна стіна з вогнем на маківці
    const r = rig(K, .78, 0x991b1b, 0xef4444), Mo = K.M(0x78716c), R1 = K.M(0xdc2626), R2 = K.M(0xb91c1c);
    const wall = (p, y0, rows, w) => { K.add(p, B(w - .04, rows * .13, .4), Mo, 0, y0 + rows * .065, 0);
      for (let j = 0; j < rows; j++) { const off = j % 2 ? .1 : 0, n = 4; for (let k = 0; k < n; k++) { const x = -w / 2 + .1 + off + k * .2; if (x + .09 > w / 2) continue; K.add(p, B(.18, .11, .44), (j + k) % 3 ? R1 : R2, x, y0 + .065 + j * .13, 0) } } };
    wall(r.body, 0, 5, .78);
    wall(r.head, 0, 3, .78);
    for (const x of [-.29, 0, .29]) K.add(r.head, B(.18, .14, .44), R1, x, .46, 0);
    const F1 = K.E(0xf97316, .8), F2 = K.E(0xfacc15, 1);
    [[-.2, .2], [.05, .3], [.27, .22]].forEach(([x, h]) => { K.add(r.head, new THREE.ConeGeometry(.1, h, 6), F1, x, .53 + h / 2, -.02); K.add(r.head, new THREE.ConeGeometry(.05, h * .6, 6), F2, x, .53 + h * .3, .06) });
    eyes(K, r.head, .2, .22);
    return r;
  },
  protokol(K) { // протокол: голова з антеною-тарілкою, на грудях — хвилі сигналу
    const c = 0x0891b2, l = 0x67e8f9, r = rig(K, .56, 0x0e7490, l), C = K.M(c), L = K.M(l), W = K.M(WHITE), D = K.M(DARK);
    K.add(r.body, B(.56, .6, .4), C, 0, .3, 0);
    K.add(r.body, new THREE.SphereGeometry(.04, 10, 8), L, 0, .18, .21);
    [.1, .17, .24].forEach(rr => K.add(r.body, new THREE.TorusGeometry(rr, .022, 6, 20, Math.PI * .6), L, 0, .18, .21, 0, 0, Math.PI * .2));
    K.add(r.head, B(.52, .44, .42), C, 0, .22, 0);
    const dish = K.node(r.head, "dish", .14, .52, -.02); dish.rotation.set(-.75, 0, -.35);
    K.add(dish, new THREE.CylinderGeometry(.27, .07, .12, 22), W, 0, .05, 0);
    K.add(dish, new THREE.CylinderGeometry(.2, .2, .02, 22), K.M(0xcbd5e1), 0, .115, 0);
    K.add(dish, new THREE.CylinderGeometry(.018, .018, .3, 8), D, 0, .22, 0);
    K.add(dish, new THREE.SphereGeometry(.05, 10, 8), K.E(0xfacc15, .9), 0, .38, 0);
    K.add(r.head, B(.08, .1, .08), D, .14, .48, -.02);
    eyes(K, r.head, .24, .21, { s: .9 });
    return r;
  },
  kompiliator(K) { // компілятор: голова — монітор із кодом, на грудях — клавіші
    const c = 0xa21caf, r = rig(K, .6, 0x86198f, 0xf0abfc), C = K.M(c), D = K.M(DARK), S = K.M(0x111827), Kk = K.M(0xf5d0fe);
    K.add(r.body, B(.6, .6, .42), C, 0, .3, 0);
    for (let a = 0; a < 4; a++) for (let b = 0; b < 2; b++) K.add(r.body, B(.1, .08, .04), Kk, -.18 + a * .12, .16 + b * .11, .22);
    K.add(r.head, B(.72, .52, .32), D, 0, .3, 0); K.add(r.head, B(.62, .42, .02), S, 0, .3, .165);
    K.add(r.head, B(.12, .08, .12), D, 0, .02, 0);
    const G1 = K.E(0x4ade80, .9), G2 = K.E(0xf0abfc, .9);
    [[-.2, .16, .14, G1], [.02, .16, .2, G2], [-.12, .1, .28, G1]].forEach(([x, y, w, m]) => K.add(r.head, B(w, .03, .01), m, x + w / 2 - .06, y, .18));
    eyes(K, r.head, .37, .165, { white: 0x111827, glow: 0x22d3ee, brow: 0x22d3ee });
    return r;
  },
  server(K) { // сервер: висока стійка з блимаючими лампочками
    const c = 0x334155, r = rig(K, .6, 0x1e293b, 0x64748b), C = K.M(c), Sl = K.M(0x475569), G = K.E(0x22c55e, 1.1), A = K.E(0xf59e0b, 1);
    K.add(r.body, B(.6, .7, .44), C, 0, .35, 0);
    for (let j = 0; j < 4; j++) { const y = .1 + j * .16; K.add(r.body, B(.5, .1, .03), Sl, 0, y, .23); K.add(r.body, B(.04, .04, .02), j % 2 ? A : G, .19, y, .25); K.add(r.body, B(.04, .04, .02), G, .12, y, .25) }
    K.add(r.head, B(.58, .38, .44), C, 0, .2, 0); K.add(r.head, B(.5, .06, .03), Sl, 0, .06, .23);
    for (const x of [-.18, -.1, -.02]) K.add(r.head, B(.04, .04, .02), G, x, .06, .25);
    K.add(r.head, B(.02, .14, .02), Sl, -.22, .46, 0); K.add(r.head, B(.05, .05, .05), A, -.22, .54, 0);
    eyes(K, r.head, .25, .22, { white: 0x0f172a, glow: 0x4ade80, brow: false });
    return r;
  },
  klaster(K) { // кластер: голова з трьох вузлів, з'єднаних між собою
    const c = 0x1d4ed8, l = 0x93c5fd, r = rig(K, .58, 0x1e40af, l), C = K.M(c), L = K.M(l), D = K.M(0x1e3a8a);
    K.add(r.body, B(.58, .6, .42), C, 0, .3, 0);
    const nd = [[-.14, .42], [.14, .42], [0, .18]];
    nd.forEach(([x, y]) => K.add(r.body, new THREE.SphereGeometry(.055, 12, 8), L, x, y, .22));
    [[0, 1], [0, 2], [1, 2]].forEach(([a, b]) => { const [x1, y1] = nd[a], [x2, y2] = nd[b], len = Math.hypot(x2 - x1, y2 - y1); K.add(r.body, B(len, .025, .02), L, (x1 + x2) / 2, (y1 + y2) / 2, .22, 0, 0, Math.atan2(y2 - y1, x2 - x1)) });
    K.add(r.head, B(.46, .4, .42), C, 0, .22, 0);
    for (const [x, y] of [[-.34, .58], [.34, .58], [0, .7]]) K.add(r.head, B(.2, .2, .2), L, x, y, -.04);
    for (const [x, y, a] of [[-.2, .46, .9], [.2, .46, -.9]]) K.add(r.head, B(.04, .22, .04), D, x, y, -.04, 0, 0, a);
    K.add(r.head, B(.04, .16, .04), D, 0, .5, -.04);
    eyes(K, r.head, .24, .21, { s: .9 });
    return r;
  },
  semestron(K) { // бос: піксельний прибулець із короною
    const P = 0x8b5cf6, r = rig(K, .72, 0x6d28d9, 0xffb020, 0x4c1d95), Pm = K.M(P), Gd = K.M(0xffb020, { metalness: .3, roughness: .35 });
    K.add(r.body, B(.72, .66, .46), Pm, 0, .33, 0); K.add(r.body, B(.74, .1, .48), Gd, 0, .12, 0);
    K.add(r.body, B(.14, .12, .04), Gd, 0, .12, .25);
    const inv = ["..X.....X..", "...X...X...", "..XXXXXXX..", ".XX.XXX.XX.", "XXXXXXXXXXX", "X.XXXXXXX.X", "X.X.....X.X", "...XX.XX..."];
    const s = .075, cube = B(s, s, .3);
    inv.forEach((row, j) => [...row].forEach((ch, k) => { if (ch === "X") K.add(r.head, cube, Pm, (k - 5) * s, .62 - j * s, 0) }));
    const Ey = K.E(0xfde047, 1.2);
    for (const x of [-2, 2]) K.add(r.head, B(s * .9, s * .9, .05), Ey, x * s, .62 - 3 * s, .14);
    const crown = K.node(r.head, "crown", 0, .66, 0);
    K.add(crown, new THREE.CylinderGeometry(.24, .26, .1, 20, 1, true), Gd);
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; K.add(crown, new THREE.ConeGeometry(.06, .18, 8), Gd, Math.cos(a) * .24, .13, Math.sin(a) * .24) }
    K.add(crown, new THREE.SphereGeometry(.045, 10, 8), K.E(0x22d3ee, .9), 0, 0, .26);
    return r;
  }
};

/* --- анімації з ключових поз --- */
const NODES = ["armL", "armR", "legL", "legR", "body", "head", "rig"];
const DEF = { armL: [-1.1, 0, .2], armR: [-1.1, 0, -.2], legL: [0, 0, 0], legR: [0, 0, 0], body: [0, 0, 0], head: [0, 0, 0], rig: [0, 0, 0], hips: [0, .45, 0], rigp: [0, 0, 0] };
const q = e => new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2])).toArray();
function clip(name, keys, extra) {
  const t = keys.map(k => k[0]), tr = NODES.map(n => new THREE.QuaternionKeyframeTrack(n + ".quaternion", t, keys.flatMap(k => q(k[1][n] || DEF[n]))));
  tr.push(new THREE.VectorKeyframeTrack("hips.position", t, keys.flatMap(k => k[1].hips || DEF.hips)));
  tr.push(new THREE.VectorKeyframeTrack("rig.position", t, keys.flatMap(k => k[1].rigp || DEF.rigp)));
  if (extra) tr.push(...extra);
  return new THREE.AnimationClip(name, t[t.length - 1], tr);
}
function clips(root) {
  const spin = root.getObjectByName("gear") ? [new THREE.QuaternionKeyframeTrack("gear.quaternion", [0, 1.2], [...q([0, 0, 0]), ...q([0, 0, -Math.PI / 4])])] : null;
  const punch = (s) => { const a = s > 0 ? "armR" : "armL", o = s > 0 ? "armL" : "armR", z = s > 0 ? -1 : 1;
    return clip(s > 0 ? "attack-melee-right" : "attack-melee-left", [
      [0, {}], [.1, { [a]: [-.55, 0, z * .15], body: [0, s * .3, 0], hips: [0, .44, -.05] }],
      [.22, { [a]: [-1.62, 0, z * .02], [o]: [-1.2, 0, -z * .3], body: [0, -s * .4, 0], hips: [0, .44, .16], head: [.1, 0, 0] }],
      [.5, {}]]) };
  const kick = (s) => { const l = s > 0 ? "legR" : "legL";
    return clip(s > 0 ? "attack-kick-right" : "attack-kick-left", [
      [0, {}], [.14, { [l]: [.35, 0, 0], body: [-.1, 0, 0], hips: [0, .47, -.05] }],
      [.3, { [l]: [-1.45, 0, 0], body: [-.32, 0, 0], hips: [0, .5, .12], armL: [-1.4, 0, .4], armR: [-1.4, 0, -.4] }],
      [.6, {}]]) };
  return [
    clip("idle", [[0, {}], [.6, { hips: [0, .42, 0], armL: [-.95, 0, .26], armR: [-1.22, 0, -.24], head: [0, 0, -.05], body: [.04, 0, 0] }], [1.2, {}]], spin),
    punch(1), punch(-1), kick(1), kick(-1),
    clip("die", [[0, {}], [.25, { rig: [-.35, 0, 0], rigp: [0, .12, 0], armL: [-2.4, 0, .7], armR: [-2.4, 0, -.7] }],
      [.7, { rig: [-1.52, 0, 0], rigp: [0, .06, -.1], armL: [-2.9, 0, .9], armR: [-2.9, 0, -.9], legL: [-.2, 0, 0], legR: [.15, 0, 0], head: [-.2, 0, 0] }],
      [.85, { rig: [-1.5, 0, 0], rigp: [0, .05, -.1], armL: [-2.9, 0, .9], armR: [-2.9, 0, -.9], legL: [-.2, 0, 0], legR: [.15, 0, 0], head: [-.2, 0, 0] }]]),
    clip("emote-yes", [[0, {}], [.22, { hips: [0, .72, 0], armL: [-2.9, 0, .35], armR: [-2.9, 0, -.35] }], [.45, { armL: [-2.7, 0, .2], armR: [-2.7, 0, -.2] }],
      [.68, { hips: [0, .68, 0], armL: [-3, 0, .4], armR: [-3, 0, -.4] }], [1, {}]])
  ];
}

export const GUARD_IDS = Object.keys(BUILD);
/* повертає { root, clips, mats, head, h } — h у метрах сцени до масштабу */
export function makeGuard(id) {
  const K = kit(), r = (BUILD[id] || BUILD.piksel)(K); bake(r.root, .016);
  return { root: r.root, clips: clips(r.root), mats: K.mats, head: r.head, h: 1.75 };
}
