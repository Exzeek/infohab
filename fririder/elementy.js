/* Фрірайдер NY: спільний список елементів. Звідси беруть назви, підказки й вигляд і гра (hra.js), і «Конструктор» (trasy.js):
   новий елемент з'являється в обох місцях сам. Фізика елементів — у fizyka.js (MAT, moved, wind). */
import * as THREE from "../site/vendor/three.module.min.js";
import { snowCap, glow } from "./grafika.js?v=2";

/* на трасі: значок, коротка назва, що робить */
export const ELEM = {
  ice: { e: "🧊", n: "лід", d: "Колеса буксують. На гору вивозить лише розгін." },
  mud: { e: "🟣", n: "липкий сніг", d: "Дуже гальмує. Краще перестрибнути." },
  spr: { e: "🟡", n: "батут", d: "Підкидає завжди однаково. У повітрі є час на сальто." },
  mv: { e: "🛗", n: "рухома платформа", d: "Зачекай, заїдь і відпусти газ: платформа тримає колеса." },
  wind: { e: "🌬️", n: "вітер", d: "Потік несе туди, куди показують стрілки." },
  dr: { e: "🔘", n: "вимикач і двері", d: "ЯКЩО натиснути вимикач, ТО двері того ж кольору відчиняться." },
  loops: { e: "🎡", n: "петля", d: "Заїдь із розгону й не відпускай газ." },
  grav: { e: "🙃", n: "догори дриґом", d: "У рожевій зоні падаєш угору." },
  cave: { e: "🔦", n: "печера", d: "Темно, світить лише фара." },
};
export const inTrack = (B) => Object.keys(ELEM).filter((k) => k === "ice" || k === "mud" || k === "spr" ? (B.mats || []).some((z) => z[4] === k) || B.pieces.some((p) => p.m === k) : k === "mv" || k === "dr" ? B.pieces.some((p) => p[k]) : k === "cave" ? B.cave : B[k] && B[k].length);

/* цілі трас: значок, назва, що сказати на старті, що сказати біля зачиненого фінішу */
const bugs = (n) => n % 10 === 1 && n % 100 !== 11 ? "бага" : "багів";
export const GOALS = {
  all: { e: "🐞", n: "усі баги", tip: () => "Злови всіх багів 🐞, тоді відкриється фініш 🏁", early: () => "Фініш закрито: спершу злови всіх багів 🐞" },
  order: { e: "🔢", n: "за номерами", tip: () => "Лови багів за номерами: 1, 2, 3… Потім до фінішу 🏁", early: (g, B, S) => `Фініш закрито: наступний баг № ${S.got.indexOf(false) + 1}` },
  some: { e: "🧭", n: "обери дорогу", tip: (g, B) => `Злови будь-яких ${g.n} багів із ${B.shapes.length}. Дорогу обирай сам!`, early: (g, B, S) => { const k = g.n - S.got.filter(Boolean).length; return `Фініш закрито: потрібно ще ${k} ${bugs(k)} 🐞` } },
  run: { e: "🏃", n: "біглий баг", tip: () => "Один баг тікає! Наздожени його або перестрінь, злови решту, тоді до фінішу 🏁", early: (g, B, S) => S.got.some((v, i) => !v && B.shapes[i].run) ? "Фініш закрито: біглий баг ще на волі 🏃" : "Фініш закрито: спершу злови всіх багів 🐞" },
  trick: { e: "🌀", n: "очки за трюки", tip: (g) => `Злови всіх багів і набери ${g.n} очок за трюки, тоді відкриється фініш 🏁`, early: (g, B, S) => S.tp < g.n ? `Фініш закрито: ще ${g.n - S.tp} ${(n=>n%10===1&&n%100!==11?"очко":n%10>1&&n%10<5&&(n%100<12||n%100>14)?"очки":"очок")(g.n - S.tp)} за трюки 🌀` : "Фініш закрито: спершу злови всіх багів 🐞" },
  time: { e: "⏳", n: "встигни", tip: (g) => `Маєш ${g.n} секунд, кожен баг додає ще ${g.add || 0}. Злови всіх і встигни до фінішу 🏁`, early: () => "Фініш закрито: спершу злови всіх багів 🐞" },
};
export const goalOf = (B) => GOALS[(B.goal && B.goal.t) || "all"];

/* ---------- вигляд у 3D ---------- */
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .5, metalness: .1, ...o });
const LOOK = {
  ice: () => std("#8feaff", { roughness: .04, metalness: .25, emissive: "#1aa9f0", emissiveIntensity: .42, side: THREE.DoubleSide }),
  mud: () => std("#a98cf5", { roughness: 1, emissive: "#5b3bb8", emissiveIntensity: .28, side: THREE.DoubleSide }),
  spr: () => std("#ffe14d", { roughness: .3, emissive: "#ff9f1c", emissiveIntensity: .5, side: THREE.DoubleSide }),
};
const TH = { ice: .36, mud: .5, spr: .42 };
const fine = (l) => { const o = [l[0]]; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .8)); for (let k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]) } return o };
/* стрічка особливої поверхні поверх траси */
export function ribbon(kind, line, z0, z1) {
  const g = new THREE.Group(), l = fine(line), m = new THREE.Mesh(snowCap(kind === "mud" ? l.map(([x, y]) => [x, y + .05 + .07 * Math.sin(x * 2.9)]) : l, z0 - .05, z1 + .05, TH[kind]), LOOK[kind]()); m.receiveShadow = true; g.add(m);
  if (kind === "spr") for (let i = 1; i < l.length - 1; i += 2) { const s = new THREE.Mesh(new THREE.TorusGeometry(.26, .07, 6, 14), std("#ff4d8d", { emissive: "#ff4d8d", emissiveIntensity: .5 })); s.position.set(l[i][0], l[i][1] - .5, z1 + .1); g.add(s) }
  if (kind === "ice") for (let i = 2; i < l.length - 1; i += 5) { const s = glow("#d9fbff", .9, .7); s.position.set(l[i][0], l[i][1] + .12, z1 + .1); g.add(s) }
  return g;
}
/* усі особливі ділянки нерухомої траси: сусідні відрізки з'єднуємо в одну стрічку */
export function surfaces(segs, D) {
  const out = [], L = segs.filter((s) => s[7]).map((s) => s[0] <= s[2] ? [[s[0], s[1]], [s[2], s[3]], s[7], s[6]] : [[s[2], s[3]], [s[0], s[1]], s[7], s[6]]).sort((a, b) => a[0][0] - b[0][0]);
  L.forEach(([a, b, k, lay]) => { const c = out.find((r) => r.k === k && r.lay === lay && Math.abs(r.l[r.l.length - 1][0] - a[0]) < .01 && Math.abs(r.l[r.l.length - 1][1] - a[1]) < .01); if (c) c.l.push(b); else out.push({ k, lay, l: [a, b] }) });
  return out.map((r) => { const z = r.lay === 1 ? .82 : r.lay === 2 ? -.82 : 0, h = r.lay ? .8 : D; return ribbon(r.k, r.l, z - h, z + h) });
}
/* напрямні рухомої платформи: видно, звідки й куди вона їде */
export function rail(p, D) {
  const g = new THREE.Group(), xs = p.pts.map((q) => q[0]), ys = p.pts.map((q) => q[1]), x = (Math.min(...xs) + Math.max(...xs)) / 2, y = (Math.min(...ys) + Math.max(...ys)) / 2, L = Math.hypot(p.mv[0], p.mv[1]), a = Math.atan2(p.mv[1], p.mv[0]), n = Math.max(3, Math.round(L / 1.1));
  for (let i = 0; i <= n; i++) { const s = glow(i % n ? "#7fe9ff" : "#ffd166", i % n ? .8 : 2, .75); s.position.set(x + Math.cos(a) * L * i / n, y + Math.sin(a) * L * i / n, -D - .25); g.add(s) }
  return g;
}
/* вимикач: велика кнопка кольору дверей */
export function button(c) {
  const g = new THREE.Group(), b = new THREE.Mesh(new THREE.CylinderGeometry(.95, 1.1, .3, 24), std("#2b2160", { roughness: .4 })), k = new THREE.Mesh(new THREE.SphereGeometry(.72, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(c, { emissive: c, emissiveIntensity: .85, roughness: .25 })), r = new THREE.Mesh(new THREE.TorusGeometry(1.35, .07, 8, 36), new THREE.MeshBasicMaterial({ color: c }));
  k.position.y = .15; g.add(b, k, r, glow(c, 5, .6)); b.rotation.x = k.rotation.x = 0; g.children.slice(0, 2).forEach((m) => { m.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2); m.rotation.x = Math.PI / 2 }); g.position.z = 0; g.userData = { k, r }; return g;
}
export function pressButton(g) { const { k, r } = g.userData; k.scale.y = .35; k.material.emissiveIntensity = .25; r.visible = false; g.children[3].material.opacity = .15 }
/* зона зі стрілками: вітер або перевернута гравітація */
export function flow(z, D, c1, c2, op) {
  const w = z[2] - z[0], h = z[3] - z[1], up = z.length < 6, a = up ? Math.PI / 2 : Math.atan2(z[5], z[4]), c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
  x.translate(64, 64); x.rotate(-a); x.strokeStyle = c1; x.lineWidth = up ? 9 : 7; x.lineCap = x.lineJoin = "round"; x.beginPath(); if (up) { x.moveTo(-14, -26); x.lineTo(14, 0); x.lineTo(-14, 26) } else { x.moveTo(-46, 0); x.lineTo(34, 0); x.moveTo(14, -18); x.lineTo(36, 0); x.lineTo(14, 18); x.moveTo(-30, -40); x.lineTo(10, -40); x.moveTo(-20, 40); x.lineTo(24, 40) } x.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 5, h / 5); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: op, depthWrite: false })); m.position.set(z[0] + w / 2, z[1] + h / 2, -D + .06); m.renderOrder = 1;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c2, transparent: true, opacity: up ? .26 : .2, depthWrite: false })); f.position.copy(m.position); f.position.z -= .02;
  return { t, z, vx: -Math.cos(a), vy: -Math.sin(a), sp: up ? .5 : 1.3, m, f };
}
/* номер над багом (ціль «за номерами») */
export function number(n) {
  const c = document.createElement("canvas"); c.width = c.height = 96; const x = c.getContext("2d"); x.fillStyle = "#14102b"; x.strokeStyle = "#ffd166"; x.lineWidth = 7; x.beginPath(); x.arc(48, 48, 40, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#fff"; x.font = "900 54px Nunito,Arial,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(n, 48, 51);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.setScalar(1.5); s.position.set(0, 1.55, 1); s.renderOrder = 4; return s;
}
