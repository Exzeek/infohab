/* ЗалізоЛаб 3D — urokinfo.com.ua. Відкритий корпус на столі: материнська плата, слоти й деталі в 3D,
   анімація POST (вентилятори, підсвітка, екран монітора), перегрів. Логіка, сумісність, оцінка — лише в index.html (window.ZLAB);
   клік по слоту в 3D = клік по тому самому слоту SVG. Three.js (MIT), спільний /site/vendor. */
import * as THREE from "../../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
const Z = window.ZLAB, $ = s => document.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LOW = (navigator.hardwareConcurrency || 4) <= 2;
let R3; try { R3 = new THREE.WebGLRenderer({ antialias: !LOW }); } catch (e) { R3 = null; }
export const ok = !!R3;
if (R3) { R3.setPixelRatio(Math.min(devicePixelRatio || 1, LOW ? 1 : 1.75)); R3.outputColorSpace = THREE.SRGBColorSpace; R3.domElement.className = "v3c"; }

const sc = new THREE.Scene(); sc.background = new THREE.Color("#e9edf5");
const cam = new THREE.PerspectiveCamera(40, 1, .1, 200), tgt = new THREE.Vector3(0, .2, -.6), st = { th: 0, ph: .7, r: 19 };
const upd = () => { cam.position.set(tgt.x + st.r * Math.sin(st.ph) * Math.sin(st.th), tgt.y + st.r * Math.cos(st.ph), tgt.z + st.r * Math.sin(st.ph) * Math.cos(st.th)); cam.lookAt(tgt); }; upd();
sc.add(new THREE.HemisphereLight("#ffffff", "#9aa5b8", 1.4));
const dl = new THREE.DirectionalLight("#fff4e6", 1.5); dl.position.set(-5, 12, 6); sc.add(dl);
const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .6 }, o || {}));
/* координати SVG 640×580 → стіл: X праворуч, Z до глядача */
const X = x => (x - 320) / 50, Zc = y => (y - 290) / 50, S = v => v / 50;
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

/* стіл, корпус, плата */
const desk = new THREE.Mesh(new THREE.BoxGeometry(22, .4, 16), M("#c8a27a", { roughness: .9 })); desk.position.y = -.95; sc.add(desk);
const caseG = new THREE.Group(); sc.add(caseG);
const cb = new THREE.Mesh(new THREE.BoxGeometry(S(620), .25, S(560)), M("#2b2f3a", { metalness: .4 })); cb.position.set(0, -.62, 0); caseG.add(cb);
[[0, -S(280), S(620), S(12)], [0, S(280), S(620), S(12)], [-S(310), 0, S(12), S(560)], [S(310), 0, S(12), S(560)]].forEach(([x, z, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, d), M("#3a3f4b", { metalness: .5 })); m.position.set(x, -.05, z); caseG.add(m); });
const board = new THREE.Mesh(new THREE.BoxGeometry(S(570), .08, S(440)), M("#1d3557", { roughness: .5 })); board.position.set(X(325), -.45, Zc(260)); sc.add(board);
for (let i = 0; i < 14; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(.03, .01, .5 + (i % 3) * .1), M("#8fb3d9")); t.position.set(X(60 + i * 38), -.4, Zc(455)); sc.add(t); }
const pin24 = new THREE.Mesh(new THREE.BoxGeometry(S(34), .2, S(60)), M("#495057")); pin24.position.set(X(587), -.3, Zc(170)); sc.add(pin24);
/* монітор позаду: екран показує те, що й 2D-термінал (#scr) */
const mc = document.createElement("canvas"); mc.width = 640; mc.height = 360; const mt = new THREE.CanvasTexture(mc); mt.colorSpace = THREE.SRGBColorSpace;
const mon = new THREE.Group(); const scr = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.6), new THREE.MeshBasicMaterial({ map: mt }));
const frame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4, .2), M("#18202f")); frame.position.z = -.12; mon.add(frame, scr);
const leg = new THREE.Mesh(new THREE.BoxGeometry(.4, 1.6, .3), M("#343a40")); leg.position.set(0, -2.6, -.2); mon.add(leg);
mon.position.set(0, 2.3, Zc(10) - 2.6); mon.rotation.x = -.12; sc.add(mon);

/* ---------- деталі ---------- */
const parts = new THREE.Group(); sc.add(parts); const fans = [], rgb = [];
function fan(r, col) { const g = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .06, 8, 28), M(col || "#adb5bd", { metalness: .5 })); ring.rotation.x = Math.PI / 2; g.add(ring);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * .25, r * .25, .1, 16), M("#868e96")); g.add(hub);
  const bl = new THREE.Group(); for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(r * .8, .03, r * .28), M("#495057")); b.position.x = r * .5; b.rotation.x = .4; const p = new THREE.Group(); p.rotation.y = i / 7 * Math.PI * 2; p.add(b); bl.add(p); }
  g.add(bl); fans.push(bl); return g; }
function build() {
  parts.clear(); fans.length = 0; rgb.length = 0; const Rr = Z.R, sl = Rr.slot, P = id => Z.PARTS[id], SL = Z.SL;
  board.material.color.set(Rr.board === "b650" ? "#163d2e" : "#1d3557");
  const box = (sid, h, col, y0) => { const o = SL[sid], m = new THREE.Mesh(new THREE.BoxGeometry(S(o.w), h, S(o.h)), M(col)); m.position.set(X(o.x + o.w / 2), (y0 ?? -.4) + h / 2, Zc(o.y + o.h / 2)); parts.add(m); return m; };
  if (sl.cpu) { box("cpu", .12, "#ced4da", -.41).material.metalness = .7; const tri = new THREE.Mesh(new THREE.CircleGeometry(.12, 3), M("#fab005")); tri.rotation.x = -Math.PI / 2; tri.position.set(X(SL.cpu.x + 14), -.27, Zc(SL.cpu.y + 14)); parts.add(tri); }
  if (sl.cool) { const c = P(sl.cool), r = c.cap > 100 ? 1.35 : 1.1; const f = fan(r, c.cap > 100 ? "#dee2e6" : "#868e96"); f.position.set(X(265), .25, Zc(160)); parts.add(f);
    const hs = new THREE.Mesh(new THREE.BoxGeometry(r * 1.7, .45, r * 1.7), M("#adb5bd", { metalness: .8, roughness: .3 })); hs.position.set(X(265), -.12, Zc(160)); parts.add(hs); }
  Z.B().ram.forEach(s => { if (!sl[s]) return; const p = P(sl[s]), o = SL[s]; const m = new THREE.Mesh(new THREE.BoxGeometry(S(o.w) * .55, .85, S(o.h)), M(p.rt === "DDR5" ? "#2f9e44" : "#e9b949")); m.position.set(X(o.x + o.w / 2), .02, Zc(o.y + o.h / 2)); parts.add(m);
    const top = new THREE.Mesh(new THREE.BoxGeometry(S(o.w) * .6, .06, S(o.h)), new THREE.MeshBasicMaterial({ color: "#868e96" })); top.position.set(m.position.x, .47, m.position.z); parts.add(top); rgb.push(top); });
  ["m2a", "m2b"].forEach(s => { if (!sl[s]) return; const m = box(s, .06, "#2b8a3e", -.41); const lab = new THREE.Mesh(new THREE.BoxGeometry(S(SL[s].w) * .5, .02, S(SL[s].h) * .7), M("#f1f3f5")); lab.position.set(m.position.x, -.32, m.position.z); parts.add(lab); });
  if (sl.pcie) { const o = SL.pcie, g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(S(460), .55, S(64)), M("#212529", { metalness: .4 })); g.add(body);
    [-2.4, .2].forEach(dx => { const f = fan(.5); f.position.set(dx, .3, 0); g.add(f); }); const strip = new THREE.Mesh(new THREE.BoxGeometry(S(460) * .9, .04, .08), new THREE.MeshBasicMaterial({ color: "#868e96" })); strip.position.set(0, .29, S(30)); g.add(strip); rgb.push(strip);
    g.position.set(X(290), .05, Zc(354)); parts.add(g); }
  ["sata1", "sata2"].forEach((s, i) => { if (!sl[s]) return; const p = P(sl[s]); const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, p.sp > 200 ? .14 : .5, 2.1), M(p.sp > 200 ? "#5c7cfa" : "#868e96", { metalness: .6 })); m.position.set(X(540) + 1.6, -.25 + (p.sp > 200 ? 0 : .18), Zc(300 + i * 60)); parts.add(m);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.2, 6), M("#e03131")); cab.rotation.z = Math.PI / 2; cab.position.set(X(575) + .4, -.2, Zc(SL[s].y + 10)); parts.add(cab); });
  if (sl.psu) { const p = P(sl.psu), m = box("psu", .95, "#343a40", -.55); m.material.metalness = .5; const f = fan(.5, "#495057"); f.position.set(m.position.x, .42, m.position.z); parts.add(f);
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshBasicMaterial({ color: p.w >= 650 ? "#fab005" : "#adb5bd" })); lab.rotation.x = -Math.PI / 2; lab.position.set(m.position.x - 1.5, .41, m.position.z); parts.add(lab);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(X(270), 0, Zc(530)), new THREE.Vector3(X(430), .5, Zc(520)), new THREE.Vector3(X(600), .4, Zc(380)), new THREE.Vector3(X(587), -.2, Zc(200))]);
    parts.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, .09, 8), M("#fab005"))); }
  /* слоти: рамки; якщо в руці деталь — зелені/червоні підказки */
  const H = Z.hand && Z.PARTS[Z.hand];
  const avail = ["cpu", ...Z.B().ram, ...Z.slotsOf("m2"), "pcie", ...Z.slotsOf("sata"), "psu"];
  avail.forEach(sid => { const o = SL[sid], filled = !!sl[sid];
    let col = "#c3fae8", op = filled ? 0 : .35; if (H && !filled && Z.slotType(sid) === H.t) { const w = Z.why(Z.hand, sid); col = w ? "#ff6b6b" : "#69db7c"; op = .75; }
    const fr = new THREE.Mesh(new THREE.BoxGeometry(S(o.w), .03, S(o.h)), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op }));
    fr.position.set(X(o.x + o.w / 2), -.39, Zc(o.y + o.h / 2)); fr.userData.sid = sid; fr.userData.pulse = op === .75; parts.add(fr);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(Math.max(S(o.w), .5), sid === "psu" ? 1.2 : .9, Math.max(S(o.h), .5)), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(fr.position.x, 0, fr.position.z); hit.userData.sid = sid; parts.add(hit); });
  if (H && H.t === "cool" && sl.cpu && !sl.cool) { const g = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, .05, 32), new THREE.MeshBasicMaterial({ color: "#69db7c", transparent: true, opacity: .6 })); g.position.set(X(265), -.2, Zc(160)); g.userData.sid = "cool"; g.userData.pulse = true; parts.add(g); }
  if (Rr.heat) { const glow = new THREE.Mesh(new THREE.SphereGeometry(1.2, 20, 12), new THREE.MeshBasicMaterial({ color: "#ff3b30", transparent: true, opacity: .35 })); glow.position.set(X(265), 0, Zc(160)); glow.userData.heat = 1; parts.add(glow); }
}
/* екран монітора */
function screen() { const x = mc.getContext("2d"), on = Z.R.on, b = Z.boot, lines = [...document.querySelectorAll("#scr > *")].map(e => [e.textContent, e.className]).slice(-9);
  x.fillStyle = on ? (b && b.ok ? "#0b1d12" : "#1d0b0b") : "#0d1117"; x.fillRect(0, 0, 640, 360);
  x.font = "700 22px 'JetBrains Mono', monospace"; let y = 40;
  if (!on && !lines.length) { x.fillStyle = "#495057"; x.fillText("Немає сигналу", 230, 190); }
  lines.forEach(([t, c]) => { x.fillStyle = /e/.test(c) ? "#ff8787" : /g/.test(c) ? "#8ce99a" : "#ced4da"; const w = t.length > 46 ? t.slice(0, 45) + "…" : t; x.fillText(w, 20, y); y += 36; });
  mt.needsUpdate = true; }

let host = null, raf = 0, sig = "", sSig = "";
function size() { if (!host) return; const r = host.getBoundingClientRect(); R3.setSize(Math.max(1, r.width), Math.max(1, r.height), false); cam.aspect = r.width / Math.max(1, r.height); if (!st.user) { st.r = cam.aspect < 1 ? 30 : cam.aspect < 1.3 ? 23 : 19; upd(); } cam.updateProjectionMatrix(); }
const ro = R3 && new ResizeObserver(size);
export function mount(el) { if (!R3) return false; host = el; el.prepend(R3.domElement); ro.observe(el); size(); sig = ""; if (!raf) raf = requestAnimationFrame(loop); return true; }
export function unmount() { if (host) ro.unobserve(host); host = null; if (R3.domElement.parentNode) R3.domElement.remove(); }
function loop(ts) { raf = 0; if (!host) return; if (!host.isConnected || host.closest("[hidden]")) { raf = requestAnimationFrame(loop); return; }
  const Rr = Z.R; if (!Rr) { raf = requestAnimationFrame(loop); return; }
  const s1 = JSON.stringify([Rr.slot, Rr.board, Z.hand, Rr.heat]); if (s1 !== sig) { sig = s1; build(); }
  const scrEl = $("#scr"), s2 = (scrEl ? scrEl.textContent : "") + Rr.on + !!(Z.boot && Z.boot.ok); if (s2 !== sSig) { sSig = s2; screen(); }
  const t = ts / 1000, run = Rr.on && Z.boot && Z.boot.ok;
  fans.forEach((f, i) => { if (Rr.on && !RM) f.rotation.y += run ? .35 : .05 * Math.sin(t * 9 + i); });
  rgb.forEach((m, i) => m.material.color.setHSL(run ? ((t * .15 + i * .08) % 1) : 0, run ? .85 : 0, run ? .6 : .55));
  parts.children.forEach(o => { if (o.userData.pulse) o.material.opacity = .45 + .35 * Math.sin(t * 5); if (o.userData.heat) o.material.opacity = .2 + .2 * Math.abs(Math.sin(t * 4)); });
  R3.render(sc, cam); raf = requestAnimationFrame(loop); }

/* миша / дотик: клік по слоту = клік у SVG; тягнути пусте місце — обертати; колесо — наближати */
if (R3) {
  const cv = R3.domElement, ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let drag = null;
  const pick = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v2, cam); };
  cv.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, m: 0 }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => { if (!drag) { pick(e); cv.style.cursor = ray.intersectObjects(parts.children.filter(o => o.userData.sid), false).length ? "pointer" : ""; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.m = 1; if (!drag.m) return;
    st.th = Math.max(-1.1, Math.min(1.1, st.th - dx * .006)); st.ph = Math.max(.25, Math.min(1.15, st.ph - dy * .004)); st.user = 1; upd(); drag.x = e.clientX; drag.y = e.clientY; });
  cv.addEventListener("pointerup", e => { if (drag && !drag.m) { pick(e); const h = ray.intersectObjects(parts.children.filter(o => o.userData.sid), false);
      if (h.length) { let sid = h[0].object.userData.sid; const H = Z.hand && Z.PARTS[Z.hand]; if (H && H.t === "cool" && sid === "cpu") sid = "cool"; if (!Z.click(sid) && sid === "cool") Z.click("cpu"); } }
    drag = null; });
  cv.addEventListener("wheel", e => { e.preventDefault(); st.user = 1; st.r = Math.max(8, Math.min(34, st.r * (e.deltaY > 0 ? 1.1 : .9))); upd(); }, { passive: false });
}
/* для тестів: екранна позиція слоту (0..1) */
export function screenOf(sid) { const o = Z.SL[sid], v = new THREE.Vector3(X(o.x + o.w / 2), -.3, Zc(o.y + o.h / 2)); v.project(cam); return { x: (v.x + 1) / 2, y: (1 - v.y) / 2 }; }
