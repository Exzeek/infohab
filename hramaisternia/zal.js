/* Спільні дрібниці для залів ГраМайстерні (Танкодром «Біт», Склад-сервер):
   3D-сцена (three.js) з запасним 2D, звуки, підказки, код поширення, герой з рюкзака, кнопки на телефоні. */
import * as THREE from "../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
export { THREE };
export const $ = (s, r = document) => r.querySelector(s);
export const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const dec = t => JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/-/g, "+").replace(/_/g, "/")))));
export const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } }
};

let toastT = 0;
export function toast(t) {
  let el = $("#zalT");
  if (!el) {
    el = document.createElement("div"); el.id = "zalT"; el.setAttribute("role", "status");
    el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d1b2e;color:#fff;border-radius:999px;padding:9px 16px;font:800 15px Nunito,sans-serif;z-index:50;box-shadow:0 8px 24px #0005;max-width:calc(100vw - 24px);text-align:center";
    document.body.appendChild(el);
  }
  el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 2600);
}

let AC = null, mute = ls.get("zal-mute", false);
export function sfx(f, d = .12, type = "triangle", vol = .1) {
  if (mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d);
    o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d);
  } catch (e) { }
}
export function boom() { sfx(110, .35, "sawtooth", .12); setTimeout(() => sfx(70, .3, "square", .08), 40) }
export function setMute(m) { mute = m; ls.set("zal-mute", m) }
export function isMute() { return mute }

/* 3D-сцена на canvas. Повертає null, якщо WebGL немає (тоді гра малює 2D на тому ж canvas). */
export function scene3d(cv, bg = 0x1d1b2e) {
  try {
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
    r.setPixelRatio(Math.min(1.75, devicePixelRatio || 1));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    const sc = new THREE.Scene(); sc.background = new THREE.Color(bg);
    const cam = new THREE.PerspectiveCamera(45, 1, .1, 200);
    sc.add(new THREE.HemisphereLight(0xdfe9ff, 0x3a3150, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-6, 14, 8); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sc.add(sun); sc.add(sun.target);
    const S = { r, sc, cam, sun, ang: 0, W: 10, H: 10 };
    S.fit = (W, H) => {
      S.W = W; S.H = H; const h = Math.max(W, H) / 2 + 1.5, c = sun.shadow.camera;
      Object.assign(c, { left: -h, right: h, top: h, bottom: -h, near: .5, far: 60 }); c.updateProjectionMatrix();
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null }
    };
    S.resize = () => {
      const w = cv.clientWidth || 400, h = cv.clientHeight || 300;
      if (cv.width !== Math.round(w * r.getPixelRatio()) || cv.height !== Math.round(h * r.getPixelRatio())) { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() }
    };
    /* камера дивиться на поле під кутом; ang — поворот кнопками ↺ ↻ */
    S.place = (fx = 0, fz = 0, k = 1) => {
      const n = Math.max(S.W, S.H), a = cam.aspect < 1 ? 1 / cam.aspect : 1, d = (n * 1.18 + 2) * k * Math.min(a, 1.7);
      const x = Math.sin(S.ang) * d * .62, z = Math.cos(S.ang) * d * .62;
      cam.position.set(fx + x, d * 1.08, fz + z); cam.lookAt(fx, 0, fz);
      sun.position.set(fx - 6, 14, fz + 8); sun.target.position.set(fx, 0, fz);
    };
    S.draw = () => r.render(sc, cam);
    return S;
  } catch (e) { return null }
}

/* Матеріал-картинка з тексту або emoji (для табличок, прапорців) */
export function labelTex(txt, bg = "#ffffff", fg = "#1d1b2e", w = 128, h = 64) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = `800 ${Math.round(h * .55)}px Nunito,sans-serif`;
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* Герой з рюкзака: картинка 256×256, зберігається на пристрої під ключем key */
function sq(src, n) {
  return new Promise(res => {
    const i = new Image(); i.onload = () => {
      const c = document.createElement("canvas"); c.width = c.height = n;
      const k = Math.min(n / i.width, n / i.height), w = i.width * k, h = i.height * k;
      c.getContext("2d").drawImage(i, (n - w) / 2, n - h, w, h); res(c.toDataURL("image/png"));
    }; i.onerror = () => res(null); i.src = src;
  });
}
export function heroGet(key) { try { return localStorage.getItem(key) } catch (e) { return null } }
export async function heroPick(key, title) {
  if (!window.SKR) { toast("Рюкзак ще завантажується, спробуй за мить"); return undefined }
  const r = await SKR.pick({ kinds: ["hero", "item"], title });
  if (!r) {
    if (heroGet(key) && confirm("Прибрати свого героя і повернути звичайного?")) { try { localStorage.removeItem(key) } catch (e) { } toast("Повернули звичайного героя"); return null }
    return undefined;
  }
  const u = await SKR.url(r.id), d = u && await sq(u, 256);
  if (!d) { toast("Не вдалося відкрити цей малюнок"); return undefined }
  try { localStorage.setItem(key, d) } catch (e) { }
  toast("✨ «" + String(r.name || "Мій герой").slice(0, 20) + "» тепер у грі (видно на цьому пристрої)");
  return d;
}
/* Плоский «прапорець» з картинкою героя, завжди повернутий до камери */
export function heroSprite(url, size = 1) {
  const t = new THREE.TextureLoader().load(url); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
  s.scale.set(size, size, size); return s;
}

/* Кнопки на екрані: тримаєш — рух повторюється */
export function bindPad(root, onDir, onFire) {
  const held = new Map();
  root.querySelectorAll("[data-d]").forEach(b => {
    const d = b.dataset.d;
    const on = e => { e.preventDefault(); onDir(d, true); held.set(d, 1) };
    const off = e => { e && e.preventDefault(); if (held.has(d)) { held.delete(d); onDir(d, false) } };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
  });
  const f = root.querySelector("[data-f]");
  if (f && onFire) { f.addEventListener("pointerdown", e => { e.preventDefault(); onFire(true) }); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => f.addEventListener(ev, () => onFire(false))) }
}

/* Чи дозволено учню вже ділитися: гра пройдена автором */
export function shareUrl(path, key, data) { return location.origin + path + "#" + key + "=" + enc(data) }
export async function copy(t) { try { await navigator.clipboard.writeText(t); return true } catch (e) { return false } }
