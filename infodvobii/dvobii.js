/* Інфо-двобій — 3D-файтинг з інформатики для інтерактивної дошки.
   Бійці — Kenney Mini Characters (CC0), охоронці «Вежі» — власні моделі (ohoronci.js), арена — велетенська клавіатура (власна модель з примітивів).
   Правильна відповідь = удар, серія = комбо, помилка = контрудар суперника. */
import * as THREE from "../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
import { GLTFLoader, MeshoptDecoder, cloneSkinned } from "/site/vendor/three-gltf.js";
import { makeGuard, inkSkinned } from "./ohoronci.js?v=2";
import { makeZone, makeLift, zoneOf, ZONES, drop } from "./scena.js?v=1";
import { heroModel, heroBody, heroPose } from "/seredovyshcha/multstudiia/geroi3d.js?v=1";

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TEMY = window.DV_TEMY || [];
const SKIN = { m: "mini_male_a", f: "mini_female_c" };
const TEAM = [{ n: "Біт", c: 0x2f5bea, l: 0x7d9bff }, { n: "Байт", c: 0xe0661b, l: 0xf59152 }];
const BOT = [{ n: "легкий", acc: .6, t: [5.2, 7.6] }, { n: "звичайний", acc: .75, t: [4, 6] }, { n: "сильний", acc: .88, t: [3, 4.6] }];
const ROUND_T = 75, HP = 100, CHEER_STEP = 12;
/* Вежа: власні охоронці поверхів (усі — герої Інфо-хабу) і бос семестру */
const GUARD = [
  { k: "piksel", n: "Піксель", ic: "🟩", c: 0x2f9e4f }, { k: "kursor", n: "Курсор", ic: "🖱️", c: 0x0ea5e9 }, { k: "kesh", n: "Кеш", ic: "🗂️", c: 0x8b5cf6 },
  { k: "bufer", n: "Буфер", ic: "📋", c: 0xeab308 }, { k: "drajver", n: "Драйвер", ic: "⚙️", c: 0x64748b }, { k: "faiervol", n: "Фаєрвол", ic: "🧱", c: 0xdc2626 },
  { k: "protokol", n: "Протокол", ic: "📡", c: 0x0891b2 }, { k: "kompiliator", n: "Компілятор", ic: "🧮", c: 0xa21caf }, { k: "server", n: "Сервер", ic: "🗄️", c: 0x334155 },
  { k: "klaster", n: "Кластер", ic: "🛰️", c: 0x1d4ed8 }];
const BOSS = { k: "semestron", n: "Семестрон", ic: "👾", c: 0xffb020, boss: true };
/* у кожного охоронця свій прийом: що він робить і як його перебити */
const MOVE = {
  piksel: { n: "🟩 Розмиття", d: "Кожне третє питання спершу розсипається на пікселі й за мить стає чітким." },
  kursor: { n: "🖱️ Перетягування", d: "Час від часу Курсор міняє місцями дві відповіді. Дивись на текст, а не на місце." },
  kesh: { n: "🗂️ Пам'ять на помилки", d: "Питання з помилкою повернеться. Відповіси правильно — удар буде подвійний." },
  bufer: { n: "📋 Копія удару", d: "Буфер копіює твоє комбо, щоб вставити його тобі. Встигни влучити ще раз — і копія зітреться." },
  drajver: { n: "⚙️ Оновлення", d: "Поранений Драйвер ставить оновлення й лікується. Правильна відповідь його перериває." },
  faiervol: { n: "🛡️ Щит", d: "Після свого влучання Фаєрвол ставить щит: наступний удар слабший. Пробивай щит серією." },
  protokol: { n: "📡 Два пакети", d: "Удар Протоколу летить двома пакетами. Встигни відповісти між ними — другий загубиться." },
  kompiliator: { n: "🧮 Помилка коду", d: "Помилка коштує вдвічі більше. Зате три правильні поспіль зупиняють Компілятор." },
  server: { n: "🗄️ Розгін", d: "Сервер щоразу думає швидше. Серія з трьох відповідей його перезавантажує." },
  klaster: { n: "🛰️ Запасний вузол", d: "Переможеш один вузол — увімкнеться другий, із частиною здоров'я. Влучання Кластера збиває комбо." },
  boss: { n: "👾 Дві фази", d: "Спершу щит. А коли в боса лишиться половина здоров'я, здійметься буря й він питатиме теми, де ти помилявся." }
};
/* набори тем: старі адреси (top10, 5-1 … 6-2, own) збережено, щоб нікому не зник прогрес */
const KLASY = ["2", "3", "4", "5", "6", "7", "8", "9"], TOP10 = ["klav", "fajly", "bezpeka", "prystroi", "odynytsi", "alhorytmy", "b-g07181c", "b-g8f7050", "b-g3cb957", "b-g6dc500"];
const vsOk = v => v === "top10" || v === "own" || /^[2-9]-[12]$/.test(v || "");
const PERK = { hp: { ic: "❤️", n: "Здоров'я", d: "Кожен бій починаєш зі 125" }, sh: { ic: "🛡️", n: "Щит", d: "Перший пропущений удар у бою не шкодить" }, tm: { ic: "⏱️", n: "Час", d: "Бій довший на 20 секунд, охоронці думають повільніше" } };
const KEYS_P = [["1", "2", "3", "4"], ["7", "8", "9", "0"]];
let PID = null;
/* 🎒 герой з рюкзака учня: наліпка з білою обводкою й кольоровим ребром */
const HERO = [null, null];
try { const h = JSON.parse(localStorage.getItem("dv-hero") || "[]"); [0, 1].forEach(i => { const x = h[i]; if (x && /^data:image\/png;base64,/.test(x.u || "") && x.w > 0 && x.h > 0) HERO[i] = { u: x.u, r: /^data:image\/png;base64,/.test(x.r || "") ? x.r : null, w: x.w, h: x.h, n: String(x.n || "Мій герой").slice(0, 24) } }) } catch (e) { }
const heroSave = () => { try { localStorage.setItem("dv-hero", JSON.stringify(HERO.map(H => H && { u: H.u, r: H.r, w: H.w, h: H.h, n: H.n }))) } catch (e) { } };
/* слабкий пристрій: лишаємо паперову наліпку замість об'ємної фігури */
const WEAK = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || /[?&#]hero=card/.test(location.href);
const FXN = { wave: 0, ripple: 0, replay: 0, win: 0, punch: 0 };

const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const day = () => new Date().toISOString().slice(0, 10);
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches };

/* ================= налаштування ================= */
const cfg = { mode: "2", sk: ["m", "f"], lv: 1, rw: 2, topic: "klav", live: null, vs: "top10", vk: "", own: [], gfx: "auto" };
const solo = () => cfg.mode !== "2", vzm = () => cfg.mode === "vz";
const rwN = () => vzm() ? 1 : cfg.rw;
(function hash() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("t")) cfg.topic = h.get("t");
  if (/^\d{5}$/.test(h.get("c") || "")) cfg.live = h.get("c");
  if (h.get("r") === "1") cfg.rw = 1;
  const vk = h.get("k"), vh = h.get("s"); if (KLASY.includes(vk)) { cfg.vs0 = `${vk}-${vh === "2" ? 2 : 1}`; cfg.vk = vk }
  if (h.get("m") === "bot") cfg.mode = "bot";
  else if (h.get("m") === "vz") cfg.mode = "vz";
  else if (!h.get("c") && matchMedia("(max-width:700px)").matches) cfg.mode = "bot";
})();
function press(sel, test) { $$(sel).forEach(b => b.setAttribute("aria-pressed", test(b) ? "true" : "false")) }
function syncSetup() {
  press("[data-mode]", b => b.dataset.mode === cfg.mode);
  press("[data-sk]", b => cfg.sk[+b.dataset.sk] === b.dataset.v);
  $$('[data-v="h"]').forEach(b => { const H = HERO[+b.dataset.sk]; b.textContent = H ? "🎒 " + H.n : "🎒 Мій герой"; b.title = H ? "Твій герой з рюкзака. Натисни ще раз, щоб узяти іншого" : "Взяти свого героя з рюкзака" });
  press("[data-lv]", b => +b.dataset.lv === cfg.lv);
  press("[data-rw]", b => +b.dataset.rw === cfg.rw); press("[data-gfx]", b => b.dataset.gfx === cfg.gfx);
  press(".tm", b => b.dataset.t === cfg.topic);
  const bot = cfg.mode === "bot";
  $("#pl2t").textContent = bot ? "Помаранчевий кут · Маскобот 🤖" : "Помаранчевий кут · Байт";
  $("#n2").hidden = bot; $("#sk2").hidden = bot; $("#lvB").hidden = !bot;
  const s = $("#pidS"); if (s.querySelector(`option[value="${cfg.topic}"]`)) s.value = cfg.topic; else s.value = "";
  document.body.classList.toggle("vzm", vzm()); if (vzm()) vzRender();
  const t = topicById(cfg.topic); $("#goH").textContent = t ? `Тема: ${t.ic || "📚"} ${t.n} · ${t.qs.length} питань` : "Оберіть тему";
}
let PID_FAIL = false;
function topicById(id) { return TEMY.find(t => t.id === id) || (PID && PID.temy.find(t => t.id === id)) || null }
function initSetup() {
  $("#temy").innerHTML = TEMY.map(t => `<button type="button" class="tm" data-t="${t.id}" aria-pressed="false"><i aria-hidden="true">${t.ic}</i><b>${esc(t.n)}</b><small>${esc(t.d || "")} · ${t.qs.length}</small></button>`).join("");
  document.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.mode) cfg.mode = b.dataset.mode;
    else if (b.dataset.sk) { const i = +b.dataset.sk; if (b.dataset.v === "h" && (!HERO[i] || cfg.sk[i] === "h")) { pickHero(i); return } cfg.sk[i] = b.dataset.v }
    else if (b.dataset.lv) cfg.lv = +b.dataset.lv;
    else if (b.dataset.rw) cfg.rw = +b.dataset.rw;
    else if (b.dataset.t) cfg.topic = b.dataset.t;
    else if (b.dataset.vk) { cfg.vk = b.dataset.vk; if (cfg.vk === "top") cfg.vs = "top10"; else if (cfg.vs !== "own") cfg.vs = cfg.vk + "-" + (/-2$/.test(cfg.vs) ? 2 : 1) }
    else if (b.dataset.vs) { if (b.disabled) return; cfg.vs = b.dataset.vs }
    else if (b.dataset.gfx) { cfg.gfx = b.dataset.gfx; try { localStorage.setItem("dv-gfx", cfg.gfx) } catch (e) { } gfx() }
    else return;
    syncSetup();
  });
  $("#pidS").addEventListener("change", e => { if (e.target.value) { cfg.topic = e.target.value; syncSetup() } });
  $("#thB").onclick = () => { const d = !isDark(); document.documentElement.dataset.theme = d ? "dark" : "light"; try { localStorage.setItem("dv-theme", d ? "dark" : "light") } catch (e) { } theme3d() };
  $("#goB").onclick = () => { if (window.dvOpen && !dvOpen()) return; if (!topicById(cfg.topic)) { $("#goH").textContent = "Спершу оберіть тему"; return } startMatch() };
  try { const n = JSON.parse(localStorage.getItem("dv-names") || "[]"); if (n[0]) $("#n1").value = n[0]; if (n[1]) $("#n2").value = n[1] } catch (e) { }
  fetch("/infodvobii/pidruchnyk.json").then(r => r.json()).then(j => {
    PID = j; const g = {}; KLASY.forEach(k => g[" " + k] = []);
    j.temy.forEach(t => (g[" " + t.k] || g[" 5"]).push(t));
    $("#pidS").insertAdjacentHTML("beforeend", Object.keys(g).filter(k => g[k].length).map(k => `<optgroup label="${k.trim()} клас">${g[k].map(t => `<option value="${t.id}">${esc(t.n)} (${t.qs.length})</option>`).join("")}</optgroup>`).join(""));
    syncSetup();
  }).catch(() => { $("#pidS").disabled = true; PID_FAIL = true; syncSetup() });
  $("#vzGo").onclick = () => { if (window.dvOpen && !dvOpen() || window.vzOpen && !vzOpen()) return; const T = vzTopics(); if (T.length < 3) { $("#vzN").textContent = "Оберіть щонайменше 3 теми"; return } vzGo(Math.min(vzProg().f, T.length)) };
  $("#vzRs").onclick = () => { const pr = vzProg(); pr.f = 0; pr.tries = {}; pr.miss = {}; delete pr.perk; vzSave(); vzRender() };
  $("#vzP").addEventListener("change", e => { const c = e.target; if (!c.matches("input")) return; const id = c.value; cfg.own = cfg.own.filter(x => x !== id); if (c.checked) { if (cfg.own.length >= 10) { c.checked = false; return } cfg.own.push(id) } try { localStorage.setItem("dv-vz-own", JSON.stringify(cfg.own)) } catch (e) { } vzRender() });
  $("#n1").addEventListener("input", () => { if (vzm()) vzRender() });
  try { const o = JSON.parse(localStorage.getItem("dv-vz-own") || "[]"); if (Array.isArray(o)) cfg.own = o.slice(0, 10); const v = localStorage.getItem("dv-vz-set"); if (vsOk(v)) cfg.vs = v; const g = localStorage.getItem("dv-gfx"); if (/^(auto|full|lite)$/.test(g || "")) cfg.gfx = g; if (!cfg.vk) cfg.vk = cfg.vs === "top10" ? "top" : cfg.vs === "own" ? localStorage.getItem("dv-vz-k") || "5" : cfg.vs[0] } catch (e) { }
  if (cfg.vs0) cfg.vs = cfg.vs0;
  if (cfg.live) liveSetup();
  syncSetup();
}

function heroMsg(t) { if (window.SKR && SKR.toast) SKR.toast(t); else $("#goH").textContent = t }
async function pickHero(i) {
  if (!window.SKR) { heroMsg("Рюкзак ще завантажується, спробуй за мить"); return }
  let n = 1; try { n = (await SKR.list({ kind: ["hero"] })).length } catch (e) { }
  if (!n) { heroMsg("У рюкзаку ще немає героя. Намалюй його в Барвинці й поклади в рюкзак"); return }
  const r = await SKR.pick({ kinds: ["hero"], title: "🎒 Хто вийде на ринг?" }); if (!r) return;
  let src = null; try { src = r.blob && /^image\//.test(r.blob.type || "") ? URL.createObjectURL(r.blob) : await SKR.url(r.id) } catch (e) { }
  const st = src && await sticker(src); if (!st) { heroMsg("Цього героя не вдалося відкрити на цьому пристрої"); return }
  HERO[i] = { ...st, n: String(r.name || "Мій герой").slice(0, 24) }; cfg.sk[i] = "h";
  heroSave();
  syncSetup(); heroMsg(`🥊 «${HERO[i].n}» виходить на ринг!`);
}
/* малюнок → наліпка: обрізати порожнє, біла обводка, до 512 px */
function sticker(src) {
  return new Promise(ok => {
    const im = new Image(); im.onerror = () => ok(null);
    im.onload = () => {
      const W0 = im.naturalWidth || im.width, H0 = im.naturalHeight || im.height; if (!W0 || !H0) return ok(null);
      const k0 = Math.min(1, 480 / Math.max(W0, H0)), w = Math.max(8, Math.round(W0 * k0)), h = Math.max(8, Math.round(H0 * k0));
      const a = document.createElement("canvas"); a.width = w; a.height = h; const ax = a.getContext("2d"); ax.drawImage(im, 0, 0, w, h);
      let d; try { d = ax.getImageData(0, 0, w, h).data } catch (e) { return ok(null) }
      let x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
      if (x1 < 0) return ok(null);
      const cw = x1 - x0 + 1, ch = y1 - y0 + 1, R = Math.max(5, Math.round(Math.max(cw, ch) * .028)), pad = R + 4;
      const c = document.createElement("canvas"); c.width = cw + pad * 2; c.height = ch + pad * 2; const x = c.getContext("2d");
      const sil = document.createElement("canvas"); sil.width = c.width; sil.height = c.height; const sx = sil.getContext("2d");
      sx.drawImage(a, x0, y0, cw, ch, pad, pad, cw, ch); sx.globalCompositeOperation = "source-in"; sx.fillStyle = "#fff"; sx.fillRect(0, 0, sil.width, sil.height);
      for (let t = 0; t < 24; t++) { const an = t / 24 * Math.PI * 2; x.drawImage(sil, Math.cos(an) * R, Math.sin(an) * R) }
      x.drawImage(sil, 0, 0); x.drawImage(a, x0, y0, cw, ch, pad, pad, cw, ch);
      const rw = document.createElement("canvas"); rw.width = cw; rw.height = ch; rw.getContext("2d").drawImage(a, x0, y0, cw, ch, 0, 0, cw, ch);
      ok({ u: c.toDataURL("image/png"), r: rw.toDataURL("image/png"), w: c.width, h: c.height });
    };
    im.src = src;
  });
}

/* ================= питання ================= */
function canon(s) { const ord = { ctrl: 0, alt: 1, shift: 2, win: 3 }; return s.split("+").map(x => x.trim()).filter(Boolean).sort((a, b) => (ord[a.toLowerCase()] ?? 9) - (ord[b.toLowerCase()] ?? 9)) }
/* літери-пастки тієї ж абетки, щоб слово не складалося саме */
function bait(a) { const abc = /[a-z]/i.test(a) ? "abcdefghiklmnoprstuvwxy" : "абвгдеиіїйклмнопрстуяь"; return shuf([...abc]).filter(c => !a.toLowerCase().includes(c)).slice(0, Math.max(3, 9 - new Set(a).size)) }
function prep(q) {
  if (q.t === "order") { let ix; do ix = shuf(q.a.map((x, i) => i)); while (ix.every((x, i) => x === i)); return { q: q.q, t: "order", a: q.a, ix, ans: q.a.join(" → "), tid: q.tid, raw: q, task: 1 } }
  if (q.t === "bug") { const o = shuf(q.a.map((x, i) => ({ x, ok: i === 0 }))); return { q: q.q, o, ans: q.a[0], tid: q.tid, raw: q, task: 1, bug: 1 } }
  if (q.t) {
    const pad = q.t === "keys" ? shuf([...new Set(canon(q.a).concat(q.x || []))]).slice(0, 9)
      : q.t === "abc" ? shuf([...new Set(q.a.toLowerCase().split(""))].concat(shuf((q.x || bait(q.a)).map(s => s.toLowerCase()).filter(c => !q.a.toLowerCase().includes(c)))).filter((c, i, A) => A.indexOf(c) === i).slice(0, 14))
        : ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    if (q.t === "keys") { const need = canon(q.a); need.forEach(k => { if (!pad.includes(k)) pad[pad.length - 1 - need.indexOf(k)] = k }) }
    return { q: q.q, t: q.t, a: q.a, alt: q.alt || [], pad, ans: q.a, tid: q.tid, raw: q };
  }
  const o = shuf(q.o.map((x, i) => ({ x, ok: i === 0 })));
  return { q: q.q, o, ans: q.o[0], tid: q.tid, raw: q };
}
function nextQ(p) {
  const P = S.p[p], V = p === 0 && vzm() && S.vz;
  /* Вежа: кожне четверте питання — завдання: розставити кроки, знайти помилку, набрати відповідь */
  if (V) {
    P.n = (P.n || 0) + 1; if (V.z.length && P.n % 4 === 3 && !(P.queue[0] && P.queue[0].back)) { if (!V.zq.length) V.zq = shuf(V.z); P.last = V.zq.shift(); P.q = prep(P.last); P.q.task = 1; P.inp = []; renderQ(p); vzQ(); return }
  }
  if (!P.queue.length) { P.queue = shuf(S.bank); if (P.last && P.queue[0] === P.last && P.queue.length > 1) P.queue.push(P.queue.shift()) }
  P.last = P.queue.shift(); P.q = prep(P.last); P.inp = [];
  if (p === 0 && S.syQ && P.q.o && P.q.o.length > 2) { S.syQ = false; const z = P.q.o.find(x => !x.ok); P.q.o = P.q.o.filter(x => x !== z) }
  renderQ(p); if (V) vzQ();
}

/* ================= стан гри ================= */
const S = { on: false, st: "idle", p: [], round: 0, wins: [0, 0], t: ROUND_T, paused: false, bank: [], id: "", ev: [], gt: 0, slow: 1, stopT: 0, liveSt: {}, cheerUsed: [0, 0], fx: [] };
const PAN = [$("#pa"), $("#pb")];
function pl(i) { return { hp: HP, max: HP, cmb: 0, best: 0, ok: 0, bad: 0, dmg: 0, lock: 0, sup: false, q: null, queue: [], inp: [], tot: { ok: 0, bad: 0, dmg: 0, best: 0 } } }
function name(i) { return i === 1 && vzm() && S.vz ? S.vz.g.n : i === 1 && cfg.mode === "bot" ? "Маскобот" : (($(i ? "#n2" : "#n1").value || "").trim() || (i ? "Гравець 2" : "Гравець 1")) }

function startMatch() {
  const t = vzm() && S.vz ? S.vz.topic : topicById(cfg.topic);
  S.bank = t.qs.slice(); S.topic = t;
  S.names = [name(0), name(1)];
  try { localStorage.setItem("dv-names", JSON.stringify([$("#n1").value.trim(), $("#n2").value.trim()])) } catch (e) { }
  S.p = [pl(0), pl(1)]; S.wins = [0, 0]; S.round = 0; S.id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  S.cheerUsed = [0, 0]; S.err = [];
  S.sy = solo() && !cfg.live && window.SYLA ? SYLA.kind("dvobii") : ""; S.syUsed = 0; /* ⚡ сила трофея (site/syla.js): лише проти комп'ютера, не вдвох і не в матчі класу */
  if (vzm() && S.vz && S.vz.perk === "hp") S.p[0].max = 125;
  document.body.classList.add("fight"); document.body.classList.toggle("bot", solo()); document.body.classList.toggle("vzf", vzm() && !!S.vz);
  if (vzm() && S.vz) { $("#h1 .nm em").textContent = S.vz.boss ? "Бос" : `Поверх ${S.vz.fl + 1}`; $(".botbar").firstChild.textContent = `${S.vz.g.ic} ${S.vz.g.n} думає `; $("#gic").textContent = S.vz.g.ic } else { $("#h1 .nm em").textContent = "Байт"; $(".botbar").firstChild.textContent = "🤖 Маскобот думає " }
  $("#end").classList.remove("on");
  $$(".hp").forEach((h, i) => { h.querySelector(".nm span").textContent = S.names[i] });
  PAN.forEach((p, i) => { p.querySelector(".ph b").textContent = S.names[i] });
  $("#tl").textContent = `${t.ic || "📚"} ${t.n}`;
  $$(".cheer").forEach(c => c.hidden = !S.live);
  S.on = true; init3d(); setZone(vzm() && S.vz ? S.vz.zone : null); theme3d(); setSkins(); layout();
  music(vzm() && S.vz ? (S.vz.boss ? "boss" : "vezha") : "arena");
  if (document.documentElement.requestFullscreen && matchMedia("(pointer:coarse)").matches && innerWidth > 900) document.documentElement.requestFullscreen().catch(() => { });
  startRound();
}
function startRound() {
  S.round++; S.t = (vzm() && S.vz ? S.vz.time : ROUND_T) + (S.sy === "chas" ? 15 : 0); S.syQ = S.sy === "pid"; S.st = "intro"; S.ev = [];
  S.p.forEach(P => { P.hurt = 0; P.tot.ok += P.ok; P.tot.bad += P.bad; P.tot.dmg += P.dmg; P.hp = P.max; P.cmb = 0; P.ok = 0; P.bad = 0; P.dmg = 0; P.lock = 0; P.inp = [] });
  S.p.forEach((P, i) => { P.sup = P.sup && S.live; nextQ(i) });
  F.forEach(f => f && revive(f)); camMode("arena"); cine(false);
  hud(); pips(); screen3d();
  lockAll(true);
  let lead = 1.35;
  if (vzm() && S.vz) {
    const V = S.vz; banner(V.boss ? "👾 БОС" : `Поверх ${V.fl + 1}`, `${V.g.ic} ${V.g.n} · ${S.topic.n}`, V.boss ? "s" : "", 1.8); lead = 1.85;
    later(.35, () => say(spk(1), "intro", 1, true));
    const m = MOVE[V.mv], dur = V.ease ? 2.2 : 3.6; later(1.85, () => tip(`Прийом охоронця: <b>${esc(m.n)}</b><br>${esc(m.d)}`, dur)); lead = 1.95 + dur;
    if (V.ease) later(.2, () => tip(`${esc(V.g.n)} втомився після попередньої спроби — думатиме трохи повільніше.`, 1.6));
  } else banner(`Раунд ${S.round}`, S.topic.n, "", 1.3);
  if (S.sy && S.round === 1) SYLA.say(`${SYLA.name(SYLA.key())}: ${SYLA.fx("dvobii", S.sy)}`);
  S.go = S.gt + lead; later(lead, () => { banner("БІЙ!", "", "", .9); sfx("bell"); S.st = "fight"; lockAll(false); if (solo()) botNext(); if (vzm() && S.vz) vzQ() });
  liveSync(true);
}
function lockAll(on) { PAN.forEach((p, i) => { p.classList.toggle("lock", on || S.p[i].lock > 0) }) }

/* ---------- відповідь ---------- */
function answer(p, ok, typed, picked) {
  const P = S.p[p], O = S.p[1 - p];
  if (S.st !== "fight" || P.lock > 0 || S.paused) return;
  const V = vzm() && S.vz, mv = V && V.mv, task = P.q.task;
  if (ok) {
    P.cmb++; P.ok++; P.best = Math.max(P.best, P.cmb);
    const sup = P.sup || P.cmb % 5 === 0;
    let dmg = 10 + Math.min(8, 2 * (P.cmb - 1)) + (task ? 7 : typed ? 4 : 0);
    if (sup) dmg = Math.round(dmg * 1.6);
    if (p === 0 && S.sy === "uda") dmg += 2;
    if (V && p === 0) {
      if (P.last.back) { dmg *= 2; flag("🗂️ Кеш очищено ×2") }
      if (O.shield) { O.shield = false; dmg = Math.max(4, Math.round(dmg * (P.cmb >= 3 || sup ? .9 : .6))); flag("🛡️ Щит!") }
      if (O.copy) { O.copy = 0; flag("📋 Копію стерто") } else if (mv === "bufer" && P.cmb >= 3) { O.copy = Math.min(V.low ? 14 : 20, dmg); flag("📋 Удар скопійовано") }
      if (V.upd > 0) { V.upd = 0; V.stun = S.gt + 1.5; flag("⚙️ Оновлення перервано") }
      if (V.pkt) { V.pkt = 0; flag("📡 Пакет загублено") }
      if (P.cmb % 3 === 0 && mv === "kompiliator") { V.stun = S.gt + 3; flag("🧮 Зупинка 3 с") }
      if (P.cmb % 3 === 0 && mv === "server" && V.boost < 1) { V.boost = 1; V.stun = S.gt + 1; flag("🗄️ Перезавантаження") }
    }
    if (V && p === 1) {
      if (mv === "faiervol" || (mv === "boss" && !V.ph2)) P.shield = true;
      if ((mv === "klaster" || (mv === "boss" && V.ph2)) && O.cmb >= 3) { O.cmb = 0; flag("🌀 Комбо збито") }
      if (P.copy) { dmg = Math.max(dmg, P.copy); P.copy = 0; flag("📋 Ctrl+V!") }
      if (mv === "server") V.boost = Math.max(V.low ? .75 : .65, V.boost * .92);
      if (mv === "protokol") { const d2 = dmg - (dmg >> 1), id = V.pkt = S.gt + 1; dmg >>= 1; later(V.low ? 4 : 2.8, () => { if (V.pkt === id && S.st === "fight") { V.pkt = 0; attack(1, d2, false, 0); hud() } }) }
    }
    P.sup = false; P.dmg += dmg;
    attack(p, dmg, sup, P.cmb);
    keysGlow(P.q.ans, p);
    if (typed) fb(p, "ok", `✓ Точно!${P.q.t === "order" ? "" : ` <b>${esc(P.q.ans)}</b>`}`, .9);
    P.lock = typed ? .55 : .35; lockAll(false);
    sfx("ok");
    later(P.lock, () => { P.lock = 0; if (S.st === "fight") { nextQ(p); lockAll(false) } });
  } else {
    P.bad++; P.cmb = 0;
    if (p === 0 && solo()) S.err.push({ q: P.q.q, raw: P.q.raw, me: picked, ok: P.q.ans, tid: P.q.tid || S.topic.id });
    let dmg = 6;
    if (V && p === 0) {
      const k = P.q.tid || S.topic.id; V.miss[k] = (V.miss[k] || 0) + 1;
      if (mv === "kompiliator") { dmg = V.low ? 9 : 12; flag("🧮 Помилка ×2") }
      if (mv === "kesh" && !task) P.queue.splice(1, 0, Object.assign({}, P.last, { back: 1 }));
    }
    O.dmg += dmg;
    attack(1 - p, dmg, false, 0, true);
    const wait = V && V.low && p === 0 ? 2.8 : P.q.t === "order" && p === 0 ? 2.4 : 1.6;
    fb(p, "bad", `<svg class="ic" aria-hidden="true"><use href="#mbot"/></svg><span>${P.q.bug ? "Майже… Помилка тут" : "Майже… Правильно"}: <b class="${/^(Ctrl|Alt|Shift|Win)/.test(P.q.ans) ? "mono" : ""}">${esc(P.q.ans)}</b></span>`, wait);
    P.lock = wait; lockAll(false); sfx("bad");
    later(wait, () => { P.lock = 0; if (S.st === "fight") { nextQ(p); lockAll(false) } });
  }
  hud();
}
function fb(p, cls, html, dur) {
  const e = PAN[p].querySelector(".fb"); e.className = "fb on " + cls; e.innerHTML = html;
  clearTimeout(e._t); e._t = setTimeout(() => e.className = "fb", dur * 1000 / (S.slow || 1));
}

/* ---------- панелі ---------- */
function renderQ(p) {
  const P = S.p[p], q = P.q, pan = PAN[p];
  const V = p === 0 && vzm() && S.vz, qe = pan.querySelector(".q.qq"), say1 = V && V.low && q.raw && q.raw.v && !MUTE;
  if (q.task && p === 0) { const g = q.t === "order" ? "🧩 Постав по порядку" : q.bug ? "🐞 Знайди помилку" : "⌨️ Набери відповідь"; qe.innerHTML = /^Знайди помилку\.?$/.test(q.q) ? `<span>🐞 ${esc(q.q)}</span>` : `<span><em class="tkt">${g}</em>${esc(q.q)}</span>` } else qe.textContent = q.q;
  qe.classList.toggle("spk", !!say1);
  const box = pan.querySelector(".ans,.bld");
  if (q.t === "order") {
    box.className = "bld ord"; box.innerHTML = `<div class="stp">${q.ix.map((k, i) => `<button type="button" class="k st" data-s="${k}"><i></i><span>${esc(q.a[k])}</span></button>`).join("")}</div><button type="button" class="k hit" data-k="go" disabled>⚡ Удар!</button>`;
  } else if (!q.t) {
    box.className = "ans" + (q.o.length === 3 ? " o3" : q.bug ? " bug" : "");
    const mono = q.o.every(o => /^(Ctrl|Alt|Shift|Win|F\d|\.)/.test(o.x) || o.x.length < 6);
    box.innerHTML = q.o.map((o, i) => `<button type="button" class="o${mono ? " mono" : ""}" data-i="${i}"><kbd>${KEYS_P[p][i]}</kbd><span>${esc(o.x)}</span></button>`).join("");
  } else {
    box.className = "bld";
    const hint = q.t === "keys" ? "Натискай клавіші — збери сполучення" : q.t === "abc" ? "Набери літери" : "Набери число";
    box.innerHTML = `<div class="slot" aria-live="polite"></div><div class="pad">${q.pad.map(k => `<button type="button" class="k${q.t === "keys" && /^(Ctrl|Alt|Shift|Win|Tab|Esc|Fn)$/.test(k) ? " mod" : ""}" data-k="${esc(k)}">${esc(k)}</button>`).join("")}<button type="button" class="k del" data-k="⌫" aria-label="Стерти">⌫</button><button type="button" class="k hit" data-k="go">⚡ Удар!</button></div>`;
    box.dataset.hint = hint; slot(p);
  }
}
function slot(p) {
  const P = S.p[p], q = P.q, el = PAN[p].querySelector(".slot"); if (!el) return;
  if (!P.inp.length) { el.innerHTML = `<span class="ph0">${esc(PAN[p].querySelector(".bld").dataset.hint)}</span>`; return }
  el.innerHTML = q.t === "keys" ? canon(P.inp.join("+")).map(k => `<span class="kc">${esc(k)}</span>`).join('<span class="plus">+</span>') : esc(P.inp.join(""));
}
function typed(p, k) {
  const P = S.p[p], q = P.q;
  if (k === "⌫") { P.inp.pop(); slot(p); return }
  if (k === "go") {
    if (!P.inp.length) return;
    if (q.t === "order") { if (P.inp.length < q.a.length) return; answer(p, P.inp.every((x, i) => q.a[x] === q.a[i]), true, P.inp.map(x => q.a[x]).join(" → ")); return }
    let ok;
    if (q.t === "keys") { const a = canon(q.a).map(s => s.toLowerCase()).sort().join("+"), b = canon(P.inp.join("+")).map(s => s.toLowerCase()).sort().join("+"); ok = a === b }
    else { const v = P.inp.join("").toLowerCase(); ok = [q.a].concat(q.alt).some(x => String(x).toLowerCase() === v) }
    answer(p, ok, true, q.t === "keys" ? canon(P.inp.join("+")).join("+") : P.inp.join("")); return;
  }
  if (q.t === "keys") { const i = P.inp.indexOf(k); if (i >= 0) P.inp.splice(i, 1); else P.inp.push(k) }
  else if (P.inp.length < 14) P.inp.push(k);
  sfx("tap"); slot(p);
}
/* крок у послідовності: натиснув — став наступним, ще раз — прибрав */
function step(p, k) {
  const P = S.p[p], i = P.inp.indexOf(k); if (i >= 0) P.inp.splice(i, 1); else P.inp.push(k); sfx("tap");
  PAN[p].querySelectorAll(".k.st").forEach(b => { const n = P.inp.indexOf(+b.dataset.s); b.classList.toggle("on", n >= 0); b.querySelector("i").textContent = n >= 0 ? n + 1 : "" });
  PAN[p].querySelector(".hit").disabled = P.inp.length < P.q.a.length;
}
function onBtn(b) {
  const pan = b.closest(".pan"); if (!pan) return; const p = +pan.dataset.p;
  if (p === 1 && solo()) return;
  const P = S.p[p]; if (!P || P.lock > 0 || S.st !== "fight" || P.hold > S.gt || b.disabled) return;
  b.classList.add("dn"); setTimeout(() => b.classList.remove("dn"), 120);
  if (b.dataset.i != null) { const o = P.q.o[+b.dataset.i]; b.classList.add(o.ok ? "ok" : "no"); if (!o.ok) { const r = [...pan.querySelectorAll(".o")][P.q.o.findIndex(x => x.ok)]; r && r.classList.add("ok") } answer(p, o.ok, false, o.x) }
  else if (b.dataset.s != null) step(p, +b.dataset.s);
  else if (b.dataset.k) typed(p, b.dataset.k);
}
PAN.forEach(pan => {
  pan.addEventListener("pointerdown", e => { const b = e.target.closest("button"); if (!b) return; e.preventDefault(); onBtn(b) });
  pan.addEventListener("click", e => { const b = e.target.closest("button"); if (b && e.detail === 0) onBtn(b) });
});
addEventListener("keydown", e => {
  if (!S.on || e.repeat) return;
  if (e.key === "Escape") { pause(!S.paused); return }
  for (let p = 0; p < 2; p++) { const i = KEYS_P[p].indexOf(e.key); if (i >= 0 && S.p[p].q && !S.p[p].q.t) { const b = PAN[p].querySelectorAll(".o")[i]; b && onBtn(b) } }
  /* сам за комп'ютером: літери, цифри й кроки можна набирати справжньою клавіатурою */
  const q = solo() && S.st === "fight" && !e.ctrlKey && !e.altKey && !e.metaKey && S.p[0].q; if (!q || !q.t || e.target.closest && e.target.closest(".bld")) return;
  const bs = [...PAN[0].querySelectorAll(".bld .k")];
  const b = e.key === "Enter" ? bs.find(x => x.dataset.k === "go") : e.key === "Backspace" ? bs.find(x => x.dataset.k === "⌫") : q.t === "order" ? bs.find((x, i) => x.dataset.s != null && i === +e.key - 1) : q.t !== "keys" && bs.find(x => x.dataset.k === e.key.toLowerCase());
  if (b) { e.preventDefault(); onBtn(b) }
});
PAN[0].querySelector(".qq").addEventListener("click", () => { if (vzm() && S.vz && S.st === "fight") qSay() });

/* ---------- Маскобот ---------- */
const botL = () => vzm() && S.vz ? S.vz.bot : BOT[cfg.lv];
function botNext() {
  if (!solo() || S.st !== "fight") return;
  const L = botL(), V = vzm() && S.vz; let d = L.t[0] + Math.random() * (L.t[1] - L.t[0]);
  if (V) { d *= V.boost; if (S.p[0].q && S.p[0].q.task) d *= S.p[0].q.t === "order" ? 1.9 : 1.6; if (V.stun > S.gt) d += V.stun - S.gt }
  S.bot = { t0: S.gt, d, q: S.p[1].q };
  const bq = PAN[1].querySelector(".botc .q"); bq.textContent = `${S.names[1]} думає: «${S.p[1].q.q.replace(/\s*—$/, "…")}»`;
  later(d, () => {
    if (S.st !== "fight" || !solo()) return;
    if (S.p[1].lock > 0) { later(.4, botNext); return }
    if (V && V.upd > 0) { bq.textContent = `${S.names[1]} ставить оновлення…`; later(.6, botNext); return }
    if (V && V.stun > S.gt) { later(V.stun - S.gt, botNext); return }
    const ok = Math.random() < botL().acc;
    answer(1, ok, !!S.p[1].q.t);
    bq.textContent = ok ? `${S.names[1]} влучив!` : `${S.names[1]} схибив!`;
    later(ok ? .5 : 1.7, botNext);
  });
}

/* ---------- HUD ---------- */
function hud() {
  S.p.forEach((P, i) => {
    const h = $("#h" + i), w = Math.max(0, P.hp) / P.max * 100 + "%";
    h.querySelector(".bar i").style.width = w; h.querySelector(".bar s").style.width = w;
    h.querySelector(".bar b").textContent = Math.max(0, Math.ceil(P.hp));
    const c = h.querySelector(".cmb"); c.hidden = P.cmb < 2; c.textContent = `🔥 Комбо ×${P.cmb}`; c.classList.toggle("hot", P.cmb >= 3);
    h.querySelector(".sup").hidden = !P.sup;
    if (i === 1) { const m = h.querySelector(".mvc"), V = vzm() && S.vz, t = !V ? "" : P.shield ? "🛡️ Щит" : P.copy ? "📋 Копія удару" : V.upd > 0 ? "⚙️ Оновлення" : V.pkt ? "📡 Пакет у дорозі" : V.boost < .95 ? `🗄️ Розгін ×${(1 / V.boost).toFixed(1).replace(".", ",")}` : V.node ? "🛰️ Вузол 2" : V.ph2 ? "👾 Фаза 2" : ""; m.hidden = !t; m.textContent = t }
    else { const m = h.querySelector(".pkc"), k = vzm() && S.vz && PERK[S.vz.perk]; m.hidden = !k || (S.vz.perk === "sh" && S.vz.psh); if (k) m.textContent = `${k.ic} ${k.n}` }
    PAN[i].querySelector(".st").textContent = `✓ ${P.ok}  ✗ ${P.bad}`;
  });
  const t = $("#tmr"); t.textContent = Math.max(0, Math.ceil(S.t)); t.classList.toggle("low", S.t <= 10);
}
function pips() {
  const n = rwN() === 1 ? 1 : 2;
  $("#pips").innerHTML = `<span>${S.names[0].split(" ")[0]}</span>${Array.from({ length: n }, (_, i) => `<i class="${i < S.wins[0] ? "a" : ""}"></i>`).join("")}<b>Раунд ${S.round}</b>${Array.from({ length: n }, (_, i) => `<i class="${i < S.wins[1] ? "b" : ""}"></i>`).join("")}<span>${S.names[1].split(" ")[0]}</span>`;
}
function banner(t, sub, cls, dur, stay) {
  const b = document.createElement("div"); b.className = "ban " + (cls || "") + (stay ? " stay" : ""); b.innerHTML = esc(t) + (sub ? `<small>${esc(sub)}</small>` : "");
  $("#fx").appendChild(b); if (!stay) setTimeout(() => b.remove(), (dur || 1.4) * 1000);
  return b;
}
function comboTag(p, n) { const e = document.createElement("div"); e.className = "combo " + (p ? "r" : "l"); e.textContent = n === 3 || (n > 5 && n % 5 === 3) ? `⚡ КІБЕР-ХВИЛЯ ×${n}` : n >= 5 ? `КОМБО ×${n}!` : `КОМБО ×${n}`; $("#fx").appendChild(e); setTimeout(() => e.remove(), 900) }

/* ---------- раунд і матч ---------- */
function checkKO() {
  if (S.st !== "fight") return;
  const k = S.p.findIndex(P => P.hp <= 0);
  if (k >= 0) endRound(1 - k, true);
}
function endRound(w, ko) {
  S.st = "ko"; lockAll(true); S.ev = S.ev.filter(e => e.keep);
  if (w >= 0) S.wins[w]++;
  const tok = S.kseq = (S.kseq || 0) + 1, alive = () => S.on && S.kseq === tok;
  if (ko) { S.slow = RM ? 1 : .3; setTimeout(() => { if (alive() && !S.rp) S.slow = 1 }, 900) }
  const L = w >= 0 ? F[1 - w] : null, W = w >= 0 ? F[w] : null;
  if (L) { play(L, "die", { once: true, hold: true }); L.dead = true }
  const rp = ko && !RM && !lite() && (!vzm() || (S.vz && (S.vz.boss || S.vz.fl === 0))) && R && W && L && S.lastHit && S.lastHit.p === w && S.lastHit.clip;
  let extra = 0;
  if (rp) { extra = REPLAY_MS + 900; setTimeout(() => alive() && replay(w), 1150); setTimeout(() => alive() && winPose(w), 1150 + REPLAY_MS) }
  else if (W) setTimeout(() => alive() && winPose(w), 700);
  sfx(ko ? "ko" : "bell");
  if (w === 0 && vzm() && S.vz) setTimeout(() => say(spk(1), "ko", 1, true), 500);
  else if (w >= 0 && !vzm()) { const who = spk(w); setTimeout(() => say(who, VO && VO.heroes[who] && VO.heroes[who].win ? "win" : "hit1", w, true), 900) }
  const t = ko ? "НОКАУТ!" : w < 0 ? "НІЧИЯ" : "ЧАС ВИЙШОВ";
  banner(t, w >= 0 ? `Раунд за ${S.names[w]}` : "Однаково здоров'я — раунд нікому", ko ? "ko" : "", 2.2);
  pips(); liveSync(true);
  const need = rwN() === 1 ? 1 : 2, maxR = rwN() === 1 ? 1 : 3;
  setTimeout(() => {
    if (!alive()) return;
    if (S.wins[0] >= need || S.wins[1] >= need || S.round >= maxR) endMatch();
    else startRound();
  }, 2600 + extra);
}
function endMatch() {
  S.st = "end"; lockAll(true);
  S.p.forEach(P => { P.tot.ok += P.ok; P.tot.bad += P.bad; P.tot.dmg += P.dmg; P.tot.best = Math.max(P.tot.best, P.best); P.ok = P.bad = P.dmg = 0 });
  let w = S.wins[0] > S.wins[1] ? 0 : S.wins[1] > S.wins[0] ? 1 : (S.p[0].tot.dmg > S.p[1].tot.dmg ? 0 : S.p[1].tot.dmg > S.p[0].tot.dmg ? 1 : -1);
  S.winner = w; liveSync(true); if (w === 0 && S.sy === "sts") SYLA.salut(4200);
  const human = w === 0 || (w === 1 && !solo());
  music(human ? "peremoha" : "");
  if (vzm() && S.vz) { vzEnd(w); return }
  const vic = human ? vicPhrase() : null; vicVoice(vic);
  const bot = cfg.mode === "bot";
  let xpNote = "";
  if (bot && w === 0 && window.XP) { const r = XP.gain("dvobii:bot:" + S.topic.id + ":" + day(), 20, "dvobii"); xpNote = r ? "+20 XP зараховано" : "XP за перемогу в цій темі сьогодні вже є" }
  const card = i => {
    const P = S.p[i], won = w === i, url = location.origin + `/infodvobii/xp/#d=${S.id}&r=${won ? "w" : "l"}&t=${encodeURIComponent(S.topic.id)}`;
    const qr = !bot && window.qrcode ? (() => { const q = qrcode(0, "M"); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 4, margin: 1, scalable: true }) })() : "";
    return `<div class="rp ${i ? "b" : ""}"><h3><span>${esc(S.names[i])}</span>${won ? "<em>🏆 Чемпіон</em>" : ""}</h3>
     <dl><dt>Раунди</dt><dd>${S.wins[i]}</dd><dt>Правильно</dt><dd>✓ ${P.tot.ok}</dd><dt>Помилки</dt><dd>✗ ${P.tot.bad}</dd><dt>Найдовше комбо</dt><dd>🔥 ${P.tot.best}</dd><dt>Удари</dt><dd>${P.tot.dmg} шкоди</dd></dl>
     ${qr ? `<div class="xpq">${qr}<p>Скануй телефоном<small>${won ? "+30 XP за перемогу" : "+10 XP за бій"}</small></p></div>` : ""}
     ${bot && i === 0 && xpNote ? `<div class="xpq"><p>⭐ ${esc(xpNote)}</p></div>` : ""}</div>`;
  };
  $("#endc").innerHTML = `<h2>${w < 0 ? "🤝 Нічия!" : `🏆 Чемпіон двобою — ${esc(S.names[w])}!`}<span>${esc(S.topic.ic || "📚")} ${esc(S.topic.n)} · раунди ${S.wins[0]} : ${S.wins[1]}</span></h2>
   ${vicHtml(vic)}<div class="res">${card(0)}${card(1)}</div>${bot ? review() : ""}
   <div class="endb"><button type="button" class="btn big" id="agB">🔁 Реванш</button><button type="button" class="btn ghost big" id="bkB">🎯 Інша тема</button></div>`;
  setTimeout(() => { $("#end").classList.add("on"); $("#agB").focus({ preventScroll: true }) }, 1200);
  $("#endc").onclick = e => { if (e.target.id === "agB") startMatch(); if (e.target.id === "bkB") quit() };
}
/* 🔍 розбір помилок: де схибив, як правильно і чому */
function whyOf(x) {
  const T = PID && PID.temy.find(t => t.id === x.tid), e = x.raw && x.raw.e; let c = null, u = T && T.u;
  if (typeof e === "string") c = e; else if (T && e != null && T.c && T.c[e]) c = `${T.c[e][0]} — ${T.c[e][1]}`;
  if (!c && PID && PID.own) for (const k in PID.own) { const O = PID.own[k], v = O.e[x.q]; if (v != null) { c = typeof v === "string" ? v : O.c[v] && `${O.c[v][0]} — ${O.c[v][1]}`; u = O.u; break } }
  if (!u && PID && PID.own && PID.own[x.tid]) u = PID.own[x.tid].u;
  return { c, u, n: (topicById(x.tid) || {}).n };
}
function review() {
  const E = [], seen = new Set(); (S.err || []).forEach(x => { if (!seen.has(x.q)) { seen.add(x.q); E.push(x) } }); if (!E.length) return S.p[0].tot.ok ? `<p class="rv0">🎯 Жодної помилки!</p>` : "";
  const L = new Map(), it = x => { const w = whyOf(x); if (w.u && w.n) L.set(w.u, w.n); return `<li><b>${esc(x.q)}</b>${x.me ? `<span class="n">✗ ${esc(x.me)}</span>` : ""}<span class="y">✓ ${esc(x.ok)}</span>${w.c ? `<small>${esc(w.c)}</small>` : ""}</li>` };
  const h = E.map(it), more = h.length - 3;
  return `<section class="rv"><h3>🔍 Розбір помилок</h3><ol>${h.slice(0, 3).join("")}</ol>${more > 0 ? `<details><summary>Ще ${more}</summary><ol start="4">${h.slice(3).join("")}</ol></details>` : ""}${L.size ? `<p class="rvl">Повторити: ${[...L].slice(0, 3).map(([u, n]) => `<a href="${u}" target="_blank" rel="noopener">📖 ${esc(n)}</a>`).join(" ")}</p>` : ""}</section>`;
}
function quit() { liftEnd(); S.kseq = (S.kseq || 0) + 1; cine(false); music(""); if (VSRC) try { VSRC.stop() } catch (e) { } S.on = false; S.st = "idle"; S.ev = []; document.body.classList.remove("fight", "bot", "vzf"); $("#end").classList.remove("on"); $("#pause").classList.remove("on"); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }) }
function pause(on) { if (!S.on || S.st === "end") return; S.paused = on; if (AC) on ? AC.suspend().catch(() => { }) : AC.resume().catch(() => { }); $("#pause").classList.toggle("on", on); if (on) $("#rsB").focus() }
$("#psB").onclick = () => pause(true); $("#rsB").onclick = () => pause(false); $("#qtB").onclick = quit;
$("#fsB").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => { }) };

/* ---------- події за ігровим часом ---------- */
function later(d, fn, keep) { S.ev.push({ at: S.gt + d, fn, keep }) }
function tickEv() { const due = S.ev.filter(e => e.at <= S.gt); if (!due.length) return; S.ev = S.ev.filter(e => e.at > S.gt); due.forEach(e => e.fn()) }

/* ---------- звук ---------- */
let AC = null, MUTE = false;
function sfx(k) {
  if (MUTE) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return }
  const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
  const P = { tap: [660, 660, .03, .05, "square"], ok: [520, 880, .08, .12, "triangle"], bad: [220, 140, .1, .2, "sawtooth"], hit: [140, 60, .25, .18, "sine"], sup: [180, 40, .35, .45, "sawtooth"], bell: [880, 880, .12, .6, "triangle"], ko: [300, 50, .3, 1, "sawtooth"] }[k];
  if (!P) return; o.type = P[4]; o.frequency.setValueAtTime(P[0], t); o.frequency.exponentialRampToValueAtTime(P[1], t + P[3]);
  g.gain.setValueAtTime(P[2], t); g.gain.exponentialRampToValueAtTime(.001, t + P[3]); o.start(t); o.stop(t + P[3] + .02);
  if (k === "hit" || k === "sup") { const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * .12, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++)d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2; n.buffer = b; const ng = AC.createGain(); ng.gain.value = k === "sup" ? .35 : .2; n.connect(ng); ng.connect(AC.destination); n.start(t) }
}
(function () { const b = document.createElement("button"); b.type = "button"; b.textContent = "🔊"; b.title = "Звук"; b.setAttribute("aria-label", "Звук увімкнено"); b.onclick = () => { MUTE = !MUTE; b.textContent = MUTE ? "🔇" : "🔊"; b.setAttribute("aria-label", MUTE ? "Звук вимкнено" : "Звук увімкнено"); if (MUTE) { const k = MUS.k; music(""); MUS.want = k; if (VSRC) try { VSRC.stop() } catch (e) { } } else if (S.on && MUS.want && MUS.want !== "peremoha") music(MUS.want) }; $(".tools").prepend(b) })();

/* ---------- музика й голоси (мелодії Suno для арени, Вежі й перемоги, свій бос; безкоштовна озвучка; файли в /infodvobii/muz/ і /infodvobii/zvuk/) ---------- */
const VO = window.DV_VO || null, VG = ["piksel", "kursor", "kesh", "bufer", "drajver", "faiervol", "protokol", "kompiliator", "server", "klaster"];
const BUF = {}, MUS = { k: "", want: "", src: null, g: null, tok: 0 };
let VSRC = null, VQ = false, VOT = -1e9, LASTV = -1;
function ac() { if (MUTE) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return null } if (AC.state === "suspended" && !S.paused) AC.resume().catch(() => { }); return AC }
function load(u) { if (!BUF[u]) BUF[u] = fetch(u).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).catch(() => null); return BUF[u] }
function music(k) {
  MUS.want = k; if (MUS.k === k && MUS.src) return;
  if (MUS.src) { try { MUS.src.stop() } catch (e) { } MUS.src = null }
  MUS.k = k; const tok = ++MUS.tok; if (!k) return;
  const A = ac(); if (!A) return;
  load(`/infodvobii/muz/${k}.mp3?v=2`).then(b => {
    if (!b || tok !== MUS.tok || MUTE) return;
    const s = A.createBufferSource(), g = A.createGain(); s.buffer = b; s.loop = k !== "peremoha"; g.gain.value = VSRC ? .1 : .3;
    s.connect(g); g.connect(A.destination); s.start(); MUS.src = s; MUS.g = g; s.onended = () => { if (MUS.src === s) MUS.src = null };
  });
}
function duck(on) { if (MUS.g && AC) MUS.g.gain.setTargetAtTime(on ? .1 : .3, AC.currentTime, .08) }
function voice(u, q) {
  const A = ac(); if (!A || (VSRC && VQ && !q)) return; const tok = q ? S.p[0].q : null; /* питання важливіше за вигуки бійців */
  load(u).then(b => { if (!b || MUTE || (q && (S.p[0].q !== tok || S.st !== "fight"))) return; VQ = !!q; if (VSRC) try { VSRC.stop() } catch (e) { } const s = A.createBufferSource(); s.buffer = b; s.connect(A.destination); VSRC = s; duck(true); s.onended = () => { if (VSRC === s) { VSRC = null; duck(false) } }; s.start() });
}
/* хто говорить за кут p: синій — Біт; помаранчевий — охоронець вежі, Маскобот або Байт */
function spk(p) { return p === 0 ? "bit" : vzm() && S.vz ? (S.vz.boss ? "semestron" : VG[GUARD.indexOf(S.vz.g)]) : cfg.mode === "bot" ? "bot" : "bajt" }
function say(who, key, side, force) {
  if (!VO || !who) return; const L = VO.heroes[who] || VO.guard[who], txt = L && L[key]; if (!txt) return;
  const now = performance.now(); if (!force && now - VOT < 3200) return; VOT = now;
  const e = document.createElement("div"); e.className = "say " + (side ? "r" : "l"); e.textContent = `«${txt}»`; $("#fx").appendChild(e); setTimeout(() => e.remove(), 2300);
  if (!MUTE) voice(`/infodvobii/zvuk/${who}-${key}.mp3?k=1`);
}
function qSay() { const V = vzm() && S.vz, q = S.p[0] && S.p[0].q; if (V && V.low && q && q.raw && q.raw.v) voice(`/infodvobii/zvuk/p/${q.raw.v}.mp3`, true) }
function hitLine(p, sup, cmb) {
  if (S.st !== "fight" || S.p[1 - p].hp <= 0) return;
  const who = spk(p), G = VO && VO.guard[who];
  if (G) { if (sup || Math.random() < .45) say(who, "hit", p); return }
  if (sup) say(who, "super", p, true); else if (cmb === 3 || cmb === 5) say(who, VO && VO.heroes[who] && VO.heroes[who].combo ? "combo" : "hit1", p); else if (Math.random() < .4) say(who, Math.random() < .5 ? "hit1" : "hit2", p);
}
function hurtLine(q) { const P = S.p[q]; if (P.hp > 0 && P.hp <= 35 && !P.hurt) { P.hurt = 1; say(spk(q), "hurt", q) } }
/* у звичайному двобої — лише фрази без вежі й боса */
function vicPhrase() { if (!VO || !VO.vic.length) return null; const ok = VO.vic.map((v, i) => i).filter(i => vzm() || !/веж|бос|поверх/i.test(VO.vic[i][0])), c = ok.filter(i => i !== LASTV), i = (c.length ? c : ok)[Math.floor(Math.random() * (c.length ? c : ok).length)]; if (i === undefined) return null; LASTV = i; return { i, t: VO.vic[i][0], p: VO.vic[i][1] } }
function vicHtml(v) { return v ? `<p class="vic">«${esc(v.t)}»<small>у стилі ${esc(v.p)}</small></p>` : "" }
function vicVoice(v) { if (v && !MUTE) setTimeout(() => S.st === "end" && voice(`/infodvobii/zvuk/diktor-v${String(v.i + 1).padStart(2, "0")}.mp3?k=1`), 1900) }

/* ================= 3D ================= */
/* легка графіка: без тіней, контурів і повтору, менше часток; сама вмикається, коли пристрій не встигає */
let LOW = false, FPS = { n: 0, t: 0, st: 0 }; try { LOW = sessionStorage.getItem("dv-low") === "1" } catch (e) { }
const lite = () => cfg.gfx === "lite" || (cfg.gfx === "auto" && (WEAK || LOW));
function gfx() {
  if (!R) return; const L = lite(); R.setPixelRatio(L ? 1 : Math.min(devicePixelRatio, 2));
  if (R.shadowMap.enabled === L) { R.shadowMap.enabled = !L; SC.userData.dl.castShadow = !L; SC.traverse(m => { if (m.material) [].concat(m.material).forEach(x => x.needsUpdate = true) }) }
  SC.traverse(m => { if (m.userData.ink) m.visible = !L }); if (S.on) layout();
}
function fpsTick(ms) {
  if (cfg.gfx !== "auto" || S.st !== "fight" || S.paused || document.hidden || ms > 900) return;
  FPS.n++; FPS.t += ms; if (FPS.n < 70 && FPS.t < 5000) return; const avg = FPS.t / FPS.n; FPS.n = FPS.t = 0; if (avg < 36) { FPS.st = 0; return }
  if (R.getPixelRatio() > 1) { R.setPixelRatio(1); layout(); return }
  if (++FPS.st >= 2 && !LOW) { LOW = true; try { sessionStorage.setItem("dv-low", "1") } catch (e) { } gfx() }
}
let R = null, SC, CAM, F = [null, null], KEYS = [], SCR, FL = [], RING = [], BURST, CLOCK = new THREE.Clock(), shake = 0, hitstop = 0, LDR = null, MODELS = {};
const CAMT = new THREE.Vector3(0, 1.05, 0);
function init3d() {
  if (R !== null) return;
  const cv = $("#cv");
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: !lite(), powerPreference: "high-performance" }) } catch (e) { R = false; document.body.classList.add("nogl"); $("#ld").hidden = true; loop(); return }
  R.setPixelRatio(lite() ? 1 : Math.min(devicePixelRatio, 2)); R.outputColorSpace = THREE.SRGBColorSpace; R.shadowMap.enabled = !lite(); R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  SC = new THREE.Scene(); CAM = new THREE.PerspectiveCamera(40, 2, .1, 80);
  const hl = new THREE.HemisphereLight(0xffffff, 0x556070, 1.5); SC.add(hl); SC.userData.hl = hl;
  const dl = new THREE.DirectionalLight(0xfff4e6, 2.4); dl.position.set(-3, 7, 5); dl.castShadow = !lite(); dl.shadow.mapSize.set(2048, 2048);
  Object.assign(dl.shadow.camera, { left: -5.5, right: 5.5, top: 4.5, bottom: -2.5, near: .5, far: 20 }); dl.shadow.bias = -.0006; dl.shadow.normalBias = .02; dl.shadow.radius = 3; SC.add(dl); SC.userData.dl = dl; SC.userData.decor = [];
  const rim = new THREE.DirectionalLight(0xbfd0ff, .8); rim.position.set(4, 3, -4); SC.add(rim);
  // кольорове світло кутів ззаду: бійці чітко відділяються від фону
  SC.userData.rims = [0, 1].map(i => { const l = new THREE.PointLight(TEAM[i].l, 9, 7, 1.6); l.position.set(i ? 3.2 : -3.2, 2.6, -1.1); SC.add(l); return l });
  // спалах удару
  const fl = new THREE.PointLight(0xffffff, 0, 6, 1.8); SC.add(fl); SC.userData.fl = fl;
  buildSky();
  // стіл
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ color: 0xcfd8ea, roughness: .9 }));
  desk.rotation.x = -Math.PI / 2; desk.receiveShadow = true; SC.add(desk); SC.userData.desk = desk; SC.userData.decor.push(desk);
  buildKeyboard(); buildMonitor(); buildProps(); buildFx(); buildMat(); buildWave();
  addEventListener("resize", layout); new ResizeObserver(layout).observe($("#stage"));
  $("#stage").addEventListener("pointerdown", () => { if (LIFT) LIFT.t = Math.max(LIFT.t, LIFT.d - .15); else if (S.st === "intro" && vzm() && S.vz && S.go - S.gt > .1) { S.ev = S.ev.filter(e => e.at >= S.go - .01); S.ev.forEach(e => e.at = S.gt); $$("#fx > *").forEach(e => e.remove()) } }); /* дотик пропускає ліфт і пояснення прийому */
  loadModels(); loop();
}
/* поверх Вежі: серверна, мережа, хмара або дах замість столу */
let ZN = null, ZK = "";
function setZone(k) {
  if (!R) return; const key = k ? k + (isDark() ? "d" : "l") + (lite() ? "0" : "1") : ""; if (ZN && ZN.set) ZN.set(1);
  if (key === ZK) return; ZK = key; if (ZN) { SC.remove(ZN.g); drop(ZN.g) } ZN = null;
  SC.userData.decor.forEach(m => m.visible = !k); FL.forEach(m => m.visible = !k);
  const mn = SC.userData.mon; mn.position.z = k ? -4.5 : -3.3; mn.scale.setScalar(k ? .82 : 1);
  if (k) { ZN = makeZone(k, { dark: isDark(), lite: lite(), rm: RM }); ZN.k = k; ZN.g.traverse(m => { if (m.isInstancedMesh) m.frustumCulled = false }); SC.add(ZN.g) }
}
function theme3d() {
  if (!R) return; const d = isDark(); if (ZN) { const ph = ZN.ph; setZone(ZN.k); if (ph === 2) ZN.set(2) }
  const bg = new THREE.Color(ZN ? ZN.fog : d ? 0x1b2346 : 0xd9e1f3); SC.background = bg; SC.fog = new THREE.Fog(bg, ...(ZN ? ZN.fogR : [13, 34])); skyPaint(d);
  SC.userData.dl.intensity = ZN ? ZN.dl : 2.4; SC.userData.dl.color.set(ZN ? ZN.dlc : 0xfff4e6);
  if (SC.userData.mat) matPaint(d);
  SC.userData.rims.forEach((l, i) => { l.color.set(d ? TEAM[i].l : TEAM[i].c); l.intensity = d ? 11 : 7 });
  SC.userData.desk.material.color.set(d ? 0x1c2333 : 0xc9d3e8);
  SC.userData.hl.intensity = ZN ? ZN.hl : d ? 1.1 : 1.5;
  RING.forEach((r, i) => r.material.color.set(d ? TEAM[i].l : TEAM[i].c));
}
/* --- клавіатура-арена --- */
const KB = [
  [["Esc", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["⌫", 2]],
  [["Tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["\\", 1.5]],
  [["Caps", 1.75], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], ["Enter", 2.25]],
  [["Shift", 2.25], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1], [".", 1], ["Shift", 1.75]],
  [["Ctrl", 1.25], ["Win", 1], ["Alt", 1.25], ["", 6], ["Alt", 1.25], ["Fn", 1], ["Ctrl", 1.25]]];
function keyTex(label, w) {
  const c = document.createElement("canvas"); c.width = Math.round(128 * w); c.height = 128; const x = c.getContext("2d");
  x.fillStyle = "#f4f6fb"; x.fillRect(0, 0, c.width, c.height);
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, "rgba(255,255,255,.6)"); g.addColorStop(1, "rgba(24,32,47,.08)"); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#18202f"; const f = label.length > 2 ? 34 : 56; x.font = `800 ${f}px Unbounded, "Arial Black", sans-serif`; x.textBaseline = "middle";
  if (label.length > 2) { x.textAlign = "left"; x.fillText(label, 16, 36) } else { x.textAlign = "center"; x.fillText(label, c.width / 2, 66) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/* клавіша-ковпачок: верх трохи вужчий; верхня грань окремо, решта одним шматком */
function keyGeo(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position, ix = [...g.index.array];
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) - Math.sign(p.getX(i)) * .035); p.setZ(i, p.getZ(i) - Math.sign(p.getZ(i)) * .035) }
  g.setIndex(ix.slice(12, 18).concat(ix.slice(0, 12), ix.slice(18))); g.clearGroups(); g.addGroup(0, 6, 0); g.addGroup(6, 30, 1); g.computeVertexNormals(); return g;
}
function buildKeyboard() {
  const U = .62, G = .07, D = 5 * U;
  const kb = new THREE.Group(); kb.position.set(0, 0, .55);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(13 * U + .5, .28, D + .5), new THREE.MeshStandardMaterial({ color: 0x2b3242, roughness: .55, metalness: .1 }));
  slab.position.y = .14; slab.castShadow = slab.receiveShadow = true; kb.add(slab);
  const side = new THREE.MeshStandardMaterial({ color: 0xd5dbe7, roughness: .5 });
  const edge = new THREE.Mesh(new THREE.BoxGeometry(13 * U + .5, .06, .12), new THREE.MeshStandardMaterial({ color: 0x2f5bea, emissive: 0x2f5bea, emissiveIntensity: .35 }));
  edge.position.set(0, .2, D / 2 + .28); kb.add(edge);
  KB.forEach((row, r) => {
    let x = -13 * U / 2;
    row.forEach(([lab, w]) => {
      const kw = w * U - G, geo = keyGeo(kw, .2, U - G);
      const top = new THREE.MeshStandardMaterial({ map: keyTex(lab, w), roughness: .45, emissive: 0x000000 });
      const m = new THREE.Mesh(geo, [top, side]);
      m.position.set(x + w * U / 2, .38, -D / 2 + U / 2 + r * U); m.receiveShadow = true;
      m.userData = { lab: lab.toLowerCase(), y: .38, glow: 0, col: new THREE.Color(), top };
      kb.add(m); KEYS.push(m); x += w * U;
    });
  });
  SC.add(kb); SC.userData.kbTop = .48 + kb.position.y;
}
function keysGlow(ans, p) {
  if (!R || !ans) return; const parts = canon(String(ans)).map(s => s.toLowerCase()); if (parts.length < 2 && !/^(ctrl|alt|shift|win)/.test(parts[0])) return;
  const col = new THREE.Color(isDark() ? TEAM[p].l : TEAM[p].c);
  KEYS.forEach(k => { if (parts.includes(k.userData.lab)) { k.userData.glow = 1; k.userData.col.copy(col) } });
}
/* --- монітор-табло --- */
function buildMonitor() {
  const g = new THREE.Group(); g.position.set(0, 0, -3.3);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(8.6, 4.3, .3), new THREE.MeshStandardMaterial({ color: 0x232a38, roughness: .4 }));
  frame.position.y = 3.25; frame.castShadow = true; g.add(frame);
  const c = document.createElement("canvas"); c.width = 1600; c.height = 780; SCR = { c, x: c.getContext("2d"), t: new THREE.CanvasTexture(c) }; SCR.t.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 3.95), new THREE.MeshBasicMaterial({ map: SCR.t, toneMapped: false }));
  scr.position.set(0, 3.25, .16); g.add(scr);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.2, .3), frame.material); neck.position.set(0, .7, -.1); g.add(neck);
  const foot = new THREE.Mesh(new THREE.BoxGeometry(2.6, .12, 1.2), frame.material); foot.position.set(0, .06, 0); foot.receiveShadow = foot.castShadow = true; g.add(foot);
  SC.add(g); SC.userData.mon = g; document.fonts && document.fonts.load("800 60px Unbounded").then(screen3d, screen3d);
}
function screen3d() {
  if (!SCR || !S.topic) return; const { c, x } = SCR, W = c.width, H = c.height;
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#18202f"); g.addColorStop(1, "#232a38"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(125,155,255,.10)"; x.lineWidth = 2; for (let i = 0; i < W; i += 50) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke() } for (let i = 0; i < H; i += 50) { x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke() }
  x.textAlign = "center"; x.textBaseline = "middle";
  x.font = '800 118px Unbounded, "Arial Black", sans-serif';
  const t1 = "ІНФО-", t2 = "ДВОБІЙ", w1 = x.measureText(t1).width, w2 = x.measureText(t2).width, sx = W / 2 - (w1 + w2) / 2;
  x.textAlign = "left"; x.fillStyle = "#7d9bff"; x.fillText(t1, sx, 210); x.fillStyle = "#f59152"; x.fillText(t2, sx + w1, 210);
  x.textAlign = "center"; x.fillStyle = "#e8ecf4"; x.font = '800 58px Nunito, sans-serif'; x.fillText(`${S.topic.ic || "📚"} ${S.topic.n}`.slice(0, 42), W / 2, 370);
  x.font = '800 84px Unbounded, "Arial Black", sans-serif'; x.fillStyle = "#ffb020"; x.fillText(vzm() && S.vz ? (S.vz.ph2 ? "ФАЗА 2" : S.vz.boss ? "БОС СЕМЕСТРУ" : `ПОВЕРХ ${S.vz.fl + 1} / ${S.vz.T.length}`) : `РАУНД ${S.round || 1}`, W / 2, 520);
  x.font = '800 72px Unbounded, "Arial Black", sans-serif'; x.fillStyle = "#7d9bff"; x.fillText(String(S.wins[0]), W / 2 - 160, 650); x.fillStyle = "#9aa4b6"; x.fillText(":", W / 2, 650); x.fillStyle = "#f59152"; x.fillText(String(S.wins[1]), W / 2 + 160, 650);
  SCR.t.needsUpdate = true;
}
function buildProps() {
  // миша з дротом
  const ms = new THREE.Mesh(new THREE.SphereGeometry(.6, 24, 16), new THREE.MeshStandardMaterial({ color: 0xe9edf5, roughness: .35 }));
  ms.scale.set(1, .5, 1.5); ms.position.set(5.6, .3, .8); ms.castShadow = true; SC.add(ms);
  const wh = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .12, 16), new THREE.MeshStandardMaterial({ color: 0x2f5bea })); wh.rotation.z = Math.PI / 2; wh.position.set(5.6, .6, .15); SC.add(wh);
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(5.6, .2, -.1), new THREE.Vector3(5.4, .1, -1.2), new THREE.Vector3(4.3, .1, -1.8), new THREE.Vector3(3, .1, -2.4)]), 30, .05, 8), new THREE.MeshStandardMaterial({ color: 0x5b6578 }));
  SC.add(cable);
  SC.userData.decor.push(ms, wh, cable);
  // летючі пікселі-декор
  const pg = new THREE.BoxGeometry(.22, .22, .22);
  for (let i = 0; i < (lite() ? 6 : 14); i++) {
    const m = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: [0x2f5bea, 0xe0661b, 0xffb020, 0x2f9e4f][i % 4], roughness: .5 }));
    m.position.set((Math.random() - .5) * 14, 1.5 + Math.random() * 4, -2 - Math.random() * 4); m.userData.sp = .3 + Math.random() * .6; m.userData.y = m.position.y; FL.push(m); SC.add(m);
  }
  // кільця під ногами
  for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(.48, .66, 48), new THREE.MeshBasicMaterial({ color: TEAM[i].c, transparent: true, opacity: .9, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.set(i ? 1.9 : -1.9, SC.userData.kbTop + .02, .55); RING.push(r); SC.add(r) }
}
/* --- ефекти --- */
const PCNT = 120, PART = [];
function buildFx() {
  BURST = new THREE.InstancedMesh(new THREE.BoxGeometry(.09, .09, .09), new THREE.MeshBasicMaterial({ toneMapped: false }), PCNT);
  BURST.instanceMatrix.setUsage(THREE.DynamicDrawUsage); BURST.frustumCulled = false;
  const m = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < PCNT; i++) { BURST.setMatrixAt(i, m); BURST.setColorAt(i, new THREE.Color(1, 1, 1)); PART.push({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 1 }) }
  SC.add(BURST);
  /* спалах-зірка в місці удару: видно з останньої парти */
  SC.userData.pow = [0, 1, 2].map(i => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: powTex(i), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, fog: false })); m.visible = false; m.renderOrder = 5; SC.add(m); return m });
  SC.userData.arc = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.62, .92, 28, 1, 0, 2.1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, fog: false })); m.visible = false; SC.add(m); return m });
  SC.userData.shock = [0, 1, 2, 3].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(.2, .28, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); r.visible = false; SC.add(r); return r });
}
function powTex(k) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), n = [11, 13, 15][k]; x.translate(128, 128); x.lineJoin = "round";
  const star = (R1, R2, f) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI, r = i % 2 ? R2 : R1 * (.82 + ((i * 7) % 5) * .045); x[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r) } x.closePath(); x.fillStyle = f; x.fill() };
  star(120, 62, "#18202f"); star(108, 56, ["#ffb020", "#ff7a1a", "#f43f5e"][k]); star(76, 40, "#ffe27a"); star(44, 24, "#ffffff"); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function pow(pos, big, w, p) { const m = SC.userData.pow[big ? 1 : w ? 2 : 0]; m.visible = true; m.position.copy(pos); m.position.z += .35; m.position.x += (p ? .28 : -.28); m.material.rotation = Math.random() * 6; m.material.opacity = 1; m.userData = { t: 0, s: big ? 2 : 1.05 } }
function arc(f, sup) { const m = SC.userData.arc[f.i]; m.visible = true; m.position.set(f.g.position.x + f.dir * .5, f.g.position.y + f.h * .58, .85); m.scale.set(f.dir * (sup ? 1.35 : 1), sup ? 1.35 : 1, 1); m.material.color.set(isDark() ? TEAM[f.i].l : TEAM[f.i].c).lerp(new THREE.Color(0xffffff), .45); m.userData = { t: 0, d: f.dir } }
let PI_ = 0;
function burst(pos, col, n) { if (lite()) n = Math.ceil(n * .4);
  const c1 = new THREE.Color(col), c2 = new THREE.Color(0xffb020), cw = new THREE.Color(0xffffff);
  for (let i = 0; i < n; i++) {
    const k = PI_++ % PCNT, P = PART[k]; P.life = .7 + Math.random() * .4; P.max = P.life; P.p.copy(pos);
    P.v.set((Math.random() - .5) * 5, Math.random() * 4 + 1, (Math.random() - .5) * 3); P.s = .6 + Math.random() * 1.2;
    BURST.setColorAt(k, [c1, c2, cw][i % 3]);
  }
  BURST.instanceColor.needsUpdate = true;
}
function shock(pos, big) { const r = SC.userData.shock.find(s => !s.visible) || SC.userData.shock[0]; r.visible = true; r.position.copy(pos); r.userData = { t: 0, big }; r.material.opacity = 1 }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3();
function fxTick(dt) {
  if (!BURST) return;
  for (let i = 0; i < PCNT; i++) {
    const P = PART[i]; if (P.life <= 0) continue; P.life -= dt;
    P.v.y -= 9 * dt; P.p.addScaledVector(P.v, dt); if (P.p.y < SC.userData.kbTop) { P.p.y = SC.userData.kbTop; P.v.y *= -.4; P.v.x *= .7 }
    const s = Math.max(0, P.life / P.max) * P.s; _m.compose(P.p, _q.setFromEuler(new THREE.Euler(P.life * 6, P.life * 4, 0)), _v.set(s, s, s)); BURST.setMatrixAt(i, _m);
    if (P.life <= 0) BURST.setMatrixAt(i, _m.makeScale(0, 0, 0));
  }
  BURST.instanceMatrix.needsUpdate = true;
  SC.userData.pow.forEach(m => { if (!m.visible) return; const u = m.userData; u.t += dt; const k = u.t / .3, s = u.s * (k < .3 ? .45 + k * 2.1 : 1.08 - (k - .3) * .25); m.scale.set(s, s, 1); m.material.opacity = k < .55 ? 1 : Math.max(0, 1 - (k - .55) / .45); if (k >= 1) m.visible = false });
  SC.userData.arc.forEach(m => { if (!m.visible) return; const u = m.userData; u.t += dt; const k = u.t / .22; m.rotation.z = 1.2 - k * 2.6; m.material.opacity = Math.max(0, .85 * (1 - k)); if (k >= 1) m.visible = false });
  SC.userData.shock.forEach(r => { if (!r.visible) return; r.userData.t += dt; const k = r.userData.t / .38, s = 1 + k * (r.userData.big ? 9 : 5); r.scale.set(s, s, s); r.material.opacity = Math.max(0, 1 - k); r.lookAt(CAM.position); if (k >= 1) r.visible = false });
}
function dmgNum(f, txt, cls) {
  if (!f) return; const p = f.g.position.clone(); p.y += f.h * 1.05; p.project(CAM);
  const st = $("#stage"), e = document.createElement("div"); e.className = "dmg " + (cls || "");
  e.style.left = ((p.x + 1) / 2 * st.clientWidth + (Math.random() - .5) * 40) + "px"; e.style.top = ((1 - p.y) / 2 * st.clientHeight) + "px"; e.textContent = txt;
  $("#fx").appendChild(e); setTimeout(() => e.remove(), 950);
}
/* --- небо-арена, килимок, хвиля, камера, повтор --- */
let HOME = 1.9;
const WAVE_T = .3, REPLAY_MS = 2900;
function grad(c, stops, x0, y0, x1, y1) { const x = c.getContext("2d"), g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, v]) => g.addColorStop(k, v)); return g }
function buildSky() {
  const c = document.createElement("canvas"); c.width = 64; c.height = 512; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.SphereGeometry(40, 32, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }));
  m.renderOrder = -1; SC.add(m); SC.userData.sky = { c, t, m };
}
function skyPaint(d) {
  const S_ = SC.userData.sky; if (!S_) return; const { c } = S_, x = c.getContext("2d");
  x.fillStyle = grad(c, ZN ? ZN.sky : d ? [[0, "#070b18"], [.38, "#121a38"], [.5, "#2a3366"], [.56, "#1b2346"], [1, "#0d1226"]] : [[0, "#7f97cf"], [.4, "#b8c7ea"], [.5, "#e3eaf9"], [.56, "#d2dbf0"], [1, "#b9c4de"]], 0, 0, 0, 512);
  x.fillRect(0, 0, 64, 512);
  if (!ZN || ZN.k === "dakh") for (let i = 0; i < 90; i++) { x.fillStyle = d ? `rgba(160,185,255,${.15 + Math.random() * .35})` : `rgba(255,255,255,${.2 + Math.random() * .4})`; x.fillRect(Math.random() * 64, Math.random() * 230, 1, 1) }
  S_.t.needsUpdate = true; if (S_.m.material.toneMapped === !!ZN) { S_.m.material.toneMapped = !ZN; S_.m.material.needsUpdate = true }
}
function buildMat() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), new THREE.MeshStandardMaterial({ map: t, roughness: .85 }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, .005, .55); m.receiveShadow = true; SC.add(m); SC.userData.mat = { c, t, m }; SC.userData.decor.push(m);
}
function matPaint(d) {
  const { c, t } = SC.userData.mat, x = c.getContext("2d"), W = c.width, H = c.height, r = 60;
  x.clearRect(0, 0, W, H); x.beginPath(); x.roundRect ? x.roundRect(8, 8, W - 16, H - 16, r) : x.rect(8, 8, W - 16, H - 16);
  x.fillStyle = d ? "#151b2c" : "#e7ecf7"; x.fill(); x.save(); x.clip();
  const L = x.createLinearGradient(0, 0, W, 0); L.addColorStop(0, d ? "rgba(125,155,255,.35)" : "rgba(47,91,234,.22)"); L.addColorStop(.45, "rgba(0,0,0,0)"); L.addColorStop(.55, "rgba(0,0,0,0)"); L.addColorStop(1, d ? "rgba(245,145,82,.35)" : "rgba(224,102,27,.22)");
  x.fillStyle = L; x.fillRect(0, 0, W, H);
  x.strokeStyle = d ? "rgba(255,255,255,.05)" : "rgba(24,32,47,.05)"; x.lineWidth = 2; for (let i = 0; i < W; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke() } for (let i = 0; i < H; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke() }
  x.restore(); x.lineWidth = 10; x.strokeStyle = d ? "#2a3350" : "#c9d3e8"; x.stroke();
  t.needsUpdate = true;
}
/* 🧸 об'ємний герой: той самий модуль, що в МультСтудії (голова, руки й ноги на кістках) */
function heroPrep(i) {
  const H = HERO[i]; if (!H || H.m3 !== undefined || H.ld || WEAK || !window.BVCore) return;
  H.ld = 1; const im = new Image();
  im.onload = () => {
    try {
      const W0 = im.naturalWidth, H0 = im.naturalHeight, k = Math.min(460 / W0, 460 / H0), dw = W0 * k, dh = H0 * k;
      const c = document.createElement("canvas"); c.width = c.height = 512; c.getContext("2d").drawImage(im, (512 - dw) / 2, 500 - dh, dw, dh);
      H.m3 = heroModel(c, { neck: findNeck(c), legs: findLegs(c) }) || null; H.dh = dh;
    } catch (e) { H.m3 = null }
    if (H.m3 && S.on) setSkins();
  };
  im.onerror = () => { H.m3 = null }; im.src = H.r || H.u;
}
function findLegs(cv) {
  const d = cv.getContext("2d").getImageData(0, 0, 512, 512).data, A = (x, y) => d[(y * 512 + x) * 4 + 3] > 40;
  let yB = -1, yT = 512; for (let y = 511; y >= 0 && yB < 0; y--) for (let x = 0; x < 512; x += 2) if (A(x, y)) { yB = y; break } if (yB < 0) return null;
  for (let y = 0; y < 512 && yT === 512; y++) for (let x = 0; x < 512; x += 2) if (A(x, y)) { yT = y; break } const H = yB - yT; if (H < 60) return null;
  const runs = y => { const r = []; let st = -1, gap = 0; for (let x = 0; x < 512; x++) { if (A(x, y)) { if (st < 0) st = x; gap = 0 } else if (st >= 0 && ++gap > 6) { r.push([st, x - gap]); st = -1; gap = 0 } } if (st >= 0) r.push([st, 511]); return r.filter(q => q[1] - q[0] >= 5) };
  let top = -1, miss = 0; const gaps = [];
  for (let y = yB - 2; y > yT + H * .35; y -= 2) { const r = runs(y); if (r.length >= 2) { top = y; miss = 0; const c = (r[0][0] + r[r.length - 1][1]) / 2; let best = null; for (let i = 0; i + 1 < r.length; i++) { const g = (r[i][1] + r[i + 1][0]) / 2; if (best === null || Math.abs(g - c) < Math.abs(best - c)) best = g } gaps.push(best) } else if (top > 0 && ++miss > 3) break; else if (top < 0 && y < yB - H * .15) break }
  if (top < 0 || yB - top < H * .1) return null; gaps.sort((a, b) => a - b); return { hip: Math.max(yT + H * .35, top - 4), split: gaps[gaps.length >> 1] };
}
function findNeck(cv) {
  const d = cv.getContext("2d").getImageData(0, 0, 512, 512).data, A = (x, y) => d[(y * 512 + x) * 4 + 3] > 40, R = []; let yT = -1, yB = 0, prev = null;
  for (let y = 0; y < 512; y++) {
    const r = []; let st = -1, gap = 0; for (let x = 0; x <= 512; x++) { if (x < 512 && A(x, y)) { if (st < 0) st = x; gap = 0 } else if (st >= 0 && (++gap > 4 || x === 512)) { r.push([st, x - gap]); st = -1; gap = 0 } }
    if (!r.length) { R[y] = null; continue } if (yT < 0) yT = y; yB = y;
    const ov = q => prev ? Math.min(q[1], prev[1]) - Math.max(q[0], prev[0]) : q[1] - q[0]; r.sort((a, b) => ov(b) - ov(a)); prev = R[y] = r[0];
  }
  const H = yB - yT; if (yT < 0 || H < 80) return null; const w = y => R[y] ? R[y][1] - R[y][0] + 1 : 0, mx = (a, b) => { let m = 0; for (let y = Math.max(yT, a | 0); y <= Math.min(yB, b | 0); y++) m = Math.max(m, w(y)); return m };
  let best = null; for (let y = Math.round(yT + H * .14); y < yT + H * .62; y++) { const c = w(y); if (c < 8) continue; const up = mx(yT, y - 1), dn = mx(y + 1, y + H * .25); if (up < c * 1.3 || dn < c * 1.2 || up < H * .12) continue; const q = c / Math.min(up, dn); if (!best || q < best.q - .01) best = { q, y, x: (R[y][0] + R[y][1]) / 2 } }
  return best && { y: best.y, x: best.x };
}
function makeVol(i, g) {
  const H = HERO[i]; let b; try { b = heroBody(H.m3, new THREE.MeshStandardMaterial({ map: H.m3.tex, roughness: .62, emissive: new THREE.Color(0) })) } catch (e) { return null }
  const hh = 1.95, k = hh / (H.dh / 256), hold = new THREE.Group(), body = new THREE.Group(); hold.add(body); body.add(b.mesh);
  b.mesh.scale.setScalar(k); b.mesh.position.y = -(2.02 - 500 / 256) * k; b.mesh.castShadow = true; b.mesh.receiveShadow = true;
  if (i === 1) hold.scale.x = -1;
  g.add(hold);
  return { g, card: hold, body, b3: b, mats: [b.mesh.material], h: hh, A: {}, head: null, hero: true, vol: true, pose: null, act: null };
}
function volTick(f, dt, off, kb) {
  const c = f.card, b = f.body, d3 = f.i === 1 ? -1 : 1; c.rotation.y = -f.g.rotation.y + d3 * .55; // три чверті до суперника
  const t = S.gt + f.i * 1.3; let sy = 1 + Math.sin(t * 3.4) * .02, rz = Math.sin(t * 1.7) * .03, rx = 0, ry = 0, y = 0;
  const st = { hx: Math.sin(t * 1.9) * .06, hy: Math.sin(t * .9) * .12, l: Math.sin(t * 4.2) * .12, lift: 0, aL: .25 + Math.sin(t * 3.4) * .12, aR: .25 + Math.sin(t * 3.4 + 1) * .12, cl: 0, fx: 1 };
  if (f.act) { f.act.t += dt; const k = Math.min(1, f.act.t / f.act.d), p = Math.sin(k * Math.PI); if (f.act.k === "kick") { st.l = p * 1.6; rz = -.12 * p } else { st.aR = .25 + p * 1.5; st.aL = .25 + p * .4; st.hx = .15 * p } if (k >= 1) f.act = null }
  if (off > 0) { const k = off / (f.ln.amp || 1); ry = .25 * k }
  if (kb > 0) { st.hx = -.45 * kb; st.aL = st.aR = 1.1 * kb; rx = -.35 * kb; sy = 1 - .05 * kb }
  if (f.pose) {
    f.pose.t += dt; const k = f.pose.t;
    if (f.pose.k === "die") { const q = Math.min(1, k * 2.6); rx = -1.45 * (q < 1 ? q * q : 1); st.aL = st.aR = 1.4; st.hx = -.4; st.l = .4; rz = 0 }
    if (f.pose.k === "win") { const p = (k % 1.05) / 1.05; y = Math.sin(p * Math.PI) * .5; ry = k < 1.05 ? p * Math.PI * 2 : 0; st.aL = st.aR = 2.5 + Math.sin(k * 9) * .15; st.hx = .15; st.l = 0; sy = 1 + (p < .12 ? -.1 : 0) }
  }
  try { heroPose(f.b3, st) } catch (e) { }
  b.scale.set(2 - sy, sy, 2 - sy); b.rotation.set(rx, ry, rz); b.position.y = y;
}
/* наліпка-боєць */
function makeCard(i, g) {
  const H = HERO[i], tex = new THREE.TextureLoader().load(H.u); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const hh = 1.95, ww = hh * H.w / H.h, geo = new THREE.PlaneGeometry(ww, hh); geo.translate(0, hh / 2, 0);
  const front = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, roughness: .6, emissive: new THREE.Color(0) });
  const edge = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, color: new THREE.Color(TEAM[i].c).multiplyScalar(.75), roughness: .7 });
  const back = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, color: 0xd3d9e8, roughness: .7 });
  const c = new THREE.Group(), b = new THREE.Group(); c.add(b);
  const fm = new THREE.Mesh(geo, front); fm.position.z = .03; fm.castShadow = true; b.add(fm);
  for (let k = 0; k < 5; k++) { const e = new THREE.Mesh(geo, edge); e.position.z = .02 - k * .01; b.add(e) }
  const bm = new THREE.Mesh(geo, back); bm.rotation.y = Math.PI; bm.position.z = -.03; bm.scale.x = -1; b.add(bm);
  if (i === 1) b.scale.x = -1;
  b.traverse(m => { if (m.isMesh) m.frustumCulled = false });
  g.add(c);
  return { g, card: c, body: b, mats: [front], h: hh, A: {}, head: null, hero: true, pose: null };
}
function cardTick(f, dt, off, kb) {
  const c = f.card, b = f.body; c.rotation.y = -f.g.rotation.y; // наліпка завжди дивиться в залу
  const t = S.gt + f.i * 1.3; let sy = 1 + Math.sin(t * 3.4) * .025, rz = Math.sin(t * 1.7) * .035, rx = 0, ry = 0, y = 0;
  if (off > 0) { const k = off / (f.ln.amp || 1); rz = -f.dir * .32 * k; sy = 1 - .08 * k }
  if (kb > 0) { rz = f.dir * .55 * kb; sy = 1 - .05 * kb }
  if (f.pose) {
    f.pose.t += dt; const k = f.pose.t;
    if (f.pose.k === "die") { const q = Math.min(1, k * 2.6); rx = -1.42 * (q < 1 ? q * q : 1) + (q >= 1 ? Math.sin(Math.min(1, (k - .38) * 4) * Math.PI) * .12 : 0); rz = 0; sy = 1 }
    if (f.pose.k === "win") { const p = (k % 1.05) / 1.05; y = Math.sin(p * Math.PI) * .55; ry = k < 1.05 ? p * Math.PI * 2 : 0; sy = 1 + (p < .12 ? -.12 : p > .9 ? -.1 : .05); rz = 0 }
  }
  b.scale.y = sy; b.scale.x = (f.i === 1 ? -1 : 1) * (2 - sy); b.rotation.set(rx, ry, rz); b.position.y = y;
}
/* ⚡ Кібер-хвиля: серія з 3 правильних відповідей */
function buildWave() {
  const core = new THREE.Mesh(new THREE.SphereGeometry(.22, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); halo.scale.set(1.5, 1.5, 1);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.32, .035, 8, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false }));
  const g = new THREE.Group(); g.add(core, halo, ring); g.visible = false; SC.add(g);
  const lt = new THREE.PointLight(0xffffff, 0, 3.5, 1.5); g.add(lt);
  SC.userData.wave = { g, core, halo, ring, lt, t: 9 };
}
let GLOW = null;
function glowTex() { if (GLOW) return GLOW; const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.25, "rgba(255,255,255,.55)"); r.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return GLOW = new THREE.CanvasTexture(c) }
function wave(p) {
  const W = SC.userData.wave, a = F[p], v = F[1 - p]; if (!W || !a || !v) return;
  const col = new THREE.Color(isDark() ? TEAM[p].l : TEAM[p].c);
  W.from = a.g.position.clone().add(new THREE.Vector3(a.dir * .45, a.h * .58, .1)); W.to = v.g.position.clone().add(new THREE.Vector3(0, v.h * .6, .1));
  W.t = 0; W.p = p; W.g.visible = true; W.core.material.color.copy(col).lerp(new THREE.Color(0xffffff), .45); W.halo.material.color.copy(col); W.ring.material.color.copy(col); W.lt.color.copy(col); W.lt.intensity = 14;
  FXN.wave++; sfx("sup");
}
function waveTick(dt) {
  const W = SC.userData.wave; if (!W || !W.g.visible) return;
  W.t += dt; const k = Math.min(1, W.t / WAVE_T);
  W.g.position.lerpVectors(W.from, W.to, k); W.g.position.y += Math.sin(k * Math.PI) * .25;
  W.ring.rotation.x += dt * 14; W.ring.rotation.y += dt * 9; const s = .8 + Math.sin(W.t * 40) * .15; W.halo.scale.set(1.5 * s, 1.5 * s, 1);
  if (Math.random() < .6) burst(W.g.position, W.halo.material.color.getHex(), 2);
  KEYS.forEach(kk => { kk.getWorldPosition(_v); if (Math.abs(_v.x - W.g.position.x) < .32 && kk.userData.glow < .8) { kk.userData.glow = 1; kk.userData.col.copy(W.halo.material.color) } });
  if (k >= 1) { W.g.visible = false; W.lt.intensity = 0 }
}
/* хвиля світла по клавішах від місця супер-удару */
function ripple(x0, p) {
  const col = new THREE.Color(isDark() ? TEAM[p].l : TEAM[p].c); FXN.ripple++;
  KEYS.forEach(k => { k.getWorldPosition(_v); const d = Math.hypot(_v.x - x0, _v.z - .55); later(d * .09, () => { k.userData.glow = 1; k.userData.col.copy(col) }, true) });
}
function flashL(pos, p, amt) { const l = SC.userData.fl; if (!l) return; l.position.copy(pos); l.position.z += .6; l.color.set(isDark() ? TEAM[p].l : TEAM[p].c); l.intensity = 30 * amt }
/* камера-режисер: зала, наїзд на супер-удар, повтор збоку, поза переможця */
const CAMS = { mode: "arena", p: null, l: new THREE.Vector3(), tp: new THREE.Vector3(), tl: new THREE.Vector3(), k: 3, until: 0 };
function camMode(m, arg, snap) {
  CAMS.mode = m; CAMS.arg = arg; if (!CAM || !CAM.userData.base) return;
  const B = CAM.userData.base, f = arg != null ? F[arg] : null, A = CAM.aspect || 1.6, tz = Math.tan(THREE.MathUtils.degToRad(20));
  if (m === "arena" || !f) { CAMS.tp.copy(B); CAMS.tl.copy(CAMT); CAMS.k = 2.6 }
  else if (m === "punch") { const v = F[1 - arg] || f, mx = f.home * .35 + v.home * .65, z = .55 + Math.max(B.z - .55, 0) * .72; CAMS.tp.set(mx * .5, CAMT.y + .35 + (z - .55) * .16, z); CAMS.tl.set(mx * .7, CAMT.y, .5); CAMS.k = 7 }
  else if (m === "replay") { const v = F[1 - arg] || f, mx = (f.home + v.home) / 2, z = .55 + Math.max(2.9, (HOME + .7) / (tz * A)); CAMS.tp.set(mx - v.dir * 1.2, SC.userData.kbTop + .8, z); CAMS.tl.set(mx + (v.home - mx) * .3, SC.userData.kbTop + 1, .55); CAMS.k = 2.2; CAMS.orb = { x: mx, z, t: 0, s: -v.dir } }
  else if (m === "win") { const fx = f.home, z = .55 + Math.max(4.3, 1.05 / (tz * A)); CAMS.tp.set(fx * .85, SC.userData.kbTop + 1.55, z); CAMS.tl.set(fx * .97, SC.userData.kbTop + 1.38, .55); CAMS.k = 4 }
  if (snap || !CAMS.p) { CAMS.p = true; CAM.position.copy(CAMS.tp); CAMS.l.copy(CAMS.tl); CAM.lookAt(CAMS.l) }
}
function punch(p) { if (RM || !R) return; FXN.punch++; camMode("punch", p); setTimeout(() => { if (CAMS.mode === "punch") camMode("arena") }, 700) }
function camTick(dt) {
  if (!CAM.userData.base) return;
  if (CAMS.mode === "replay" && CAMS.orb) { const o = CAMS.orb; o.t += dt; CAMS.tp.x = o.x + o.s * (1.2 - o.t * .45); CAMS.tp.z = o.z - o.t * .2 }
  if (CAMS.mode === "arena") { CAMS.tp.copy(CAM.userData.base); CAMS.tp.x += Math.sin(S.gt * .35) * .18; CAMS.tl.copy(CAMT) }
  const k = 1 - Math.exp(-CAMS.k * dt); CAM.position.lerp(CAMS.tp, k); CAMS.l.lerp(CAMS.tl, k);
  if (shake > 0) { shake = Math.max(0, shake - dt * .8); CAM.position.x += (Math.random() - .5) * shake; CAM.position.y += (Math.random() - .5) * shake }
  CAM.lookAt(CAMS.l);
  const fl = SC.userData.fl; if (fl && fl.intensity > 0) fl.intensity = Math.max(0, fl.intensity - dt * 90);
}
function cine(on) { const st = $("#stage"); if (st) st.classList.toggle("cine", !!on); const r = $("#rply"); if (r) r.hidden = !on }
/* ⏪ повільний повтор останнього удару */
function replay(w) {
  const a = F[w], v = F[1 - w], H = S.lastHit; if (!a || !v || !H) return;
  FXN.replay++; S.rp = true; cine(true); $$("#fx .ban").forEach(b => b.remove());
  [a, v].forEach(f => { f.dead = false; f.pose = null; f.kb.t = 9; f.ln.t = 9; f.g.position.x = f.home; f.g.rotation.z = 0; play(f, "idle", { ts: 1.4, fade: .05 }) });
  S.slow = .26; camMode("replay", w);
  later(.12, () => {
    const d = play(a, H.clip, { once: true, ts: H.sup ? 1 : 1.25 }) || .42; a.ln = { t: 0, d: Math.max(.45, d), amp: H.sup ? 1.25 : H.wv ? .55 : 1 };
    let at = Math.min(.24, d * .5); if (H.wv) { at = Math.max(at, .1) + WAVE_T; later(Math.max(.05, at - WAVE_T), () => wave(w), true) }
    later(at, () => {
      v.kb = { t: 0, amp: .8 }; v.flash = 1; const hp = v.g.position.clone(); hp.y += v.h * .65;
      burst(hp, isDark() ? TEAM[w].l : TEAM[w].c, 60); shock(hp, true); flashL(hp, w, 1); sfx("hit"); hitstop = .1; shake = .15;
      later(.12, () => { play(v, "die", { once: true, hold: true }); v.dead = true }, true);
    }, true);
  }, true);
  setTimeout(() => { S.rp = false; S.slow = 1; cine(false) }, REPLAY_MS - 150);
}
/* 🏆 поза переможця */
function winPose(w) {
  const W = F[w]; if (!W || !R) return; FXN.win++;
  camMode("win", w); play(W, "emote-yes", { once: true, ts: .9 });
  const top = W.g.position.clone(); top.y += W.h * 1.05;
  const cl = isDark() ? TEAM[w].l : TEAM[w].c; burst(top, cl, 50); setTimeout(() => burst(top, 0xffb020, 40), 350);
  const dl = SC.userData.rims[w]; if (dl) { const i0 = dl.intensity; dl.intensity = i0 * 2.2; setTimeout(() => dl.intensity = i0, 1600) }
}

/* --- бійці --- */
function loadModels() {
  LDR = new GLTFLoader(); LDR.setMeshoptDecoder(MeshoptDecoder);
  Promise.allSettled(Object.values(SKIN).map(n => LDR.loadAsync(`/site/3d/${n}.glb`).then(x => MODELS[n] = x))).then(() => { $("#ld").hidden = true; setSkins() });
}
function fitTo(o, h) {
  o.updateMatrixWorld(true); o.traverse(m => { if (m.isSkinnedMesh) { m.boundingBox = null; m.boundingSphere = null } });
  const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()), k = h / sz.y; o.scale.multiplyScalar(k); o.position.y -= b.min.y * k; return sz.y * k;
}
function makeFighter(i) {
  const sk = i === 1 && vzm() && S.vz ? S.vz.sk : cfg.sk[i];
  const n = SKIN[sk] || SKIN.m, x = MODELS[n]; const g = new THREE.Group(); let f;
  const GD = i === 1 && vzm() && S.vz && S.vz.g && S.vz.g.k ? S.vz.g : null;
  if (sk === "h" && HERO[i]) f = (HERO[i].m3 && makeVol(i, g)) || makeCard(i, g);
  else if (GD) { // власна модель охоронця «Вежі»
    const o = makeGuard(GD.k), sc = (GD.boss ? 2.15 : 1.75) / o.h; o.root.scale.setScalar(sc); g.add(o.root);
    o.root.traverse(m => { if (m.isMesh) m.frustumCulled = false; if (m.userData.ink) m.visible = !lite() });
    const mx = new THREE.AnimationMixer(o.root), A = {}; o.clips.forEach(c => A[c.name] = mx.clipAction(c));
    f = { g, o: o.root, mx, A, mats: o.mats, h: o.h * sc, head: o.head, own: true };
  } else if (x) {
    const o = cloneSkinned(x.scene), mats = [];
    o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.material = m.material.clone(); m.material.metalness = 0; m.material.roughness = Math.max(.55, m.material.roughness); m.material.emissive = new THREE.Color(0); mats.push(m.material); m.frustumCulled = false } });
    const h = fitTo(o, i === 1 && vzm() && S.vz && S.vz.boss ? 2.15 : 1.75); g.add(o); if (!WEAK) inkHero(o, h);
    const mx = new THREE.AnimationMixer(o), A = {}; x.animations.forEach(c => A[c.name.split("|").pop().toLowerCase()] = mx.clipAction(c));
    f = { g, o, mx, A, mats, h, head: o.getObjectByName("head") };
  } else {
    // запасний блоковий боєць, якщо модель не завантажилась
    const mat = new THREE.MeshStandardMaterial({ color: TEAM[i].c, emissive: 0 }), mh = new THREE.MeshStandardMaterial({ color: 0xf4f6fb, emissive: 0 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(.7, .8, .45), mat); b.position.y = .75; const hd = new THREE.Mesh(new THREE.BoxGeometry(.6, .55, .55), mh); hd.position.y = 1.45;
    [b, hd].forEach(m => { m.castShadow = true; g.add(m) }); f = { g, mats: [mat, mh], h: 1.75, A: {}, head: hd };
  }
  if (!f.own && !f.hero) accessory(f, i);
  f.home = i ? HOME : -HOME; f.dir = i ? -1 : 1; f.i = i;
  g.position.set(f.home, SC.userData.kbTop, .55); g.rotation.y = i ? -Math.PI / 2 : Math.PI / 2;
  f.kb = { t: 9 }; f.ln = { t: 9 }; f.flash = 0;
  play(f, "idle", { ts: 1.4 });
  return f;
}
/* чіткий темний контур довкола бійця */
function inkHero(o, h) {
  const L = []; o.updateMatrixWorld(true); o.traverse(m => { if (m.isMesh) L.push(m) });
  L.forEach(m => { try { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, e = m.matrixWorld.elements, k = m.isSkinnedMesh ? h / (b.max.y - b.min.y || 1) : Math.hypot(e[0], e[1], e[2]); inkSkinned(m, .017 / (k || 1)).visible = !lite() } catch (x) { } });
}
function accessory(f, i) {
  const G = i === 1 && vzm() && S.vz ? S.vz.g : null;
  const acc = new THREE.Group(), col = G ? G.c : TEAM[i].c, M = new THREE.MeshStandardMaterial({ color: col, roughness: .4 }), D = new THREE.MeshStandardMaterial({ color: 0x18202f, roughness: .5 });
  if (i === 0) { // навушники
    const band = new THREE.Mesh(new THREE.TorusGeometry(.33, .045, 10, 32, Math.PI), M); band.rotation.y = Math.PI / 2; acc.add(band);
    [-1, 1].forEach(s => { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .12, 20), M); cup.rotation.x = Math.PI / 2; cup.rotation.z = Math.PI / 2; cup.position.set(0, 0, 0); cup.position.x = 0; cup.position.z = 0; cup.position.set(s * .34, 0, 0); cup.rotation.set(0, 0, Math.PI / 2); acc.add(cup) });
  } else { // антена й пов'язка
    const hb = new THREE.Mesh(new THREE.TorusGeometry(.34, .04, 10, 40), M); hb.rotation.x = Math.PI / 2; hb.position.y = -.12; acc.add(hb);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .34, 8), D); st.position.y = .32; acc.add(st);
    const bl = new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffb020, emissive: 0xffb020, emissiveIntensity: .6 })); bl.position.y = .52; acc.add(bl);
    if (G && G.boss) { // корона з п'яти зубців
      const gold = new THREE.MeshStandardMaterial({ color: 0xffb020, roughness: .3, metalness: .3, emissive: 0x6b4a00, emissiveIntensity: .4 });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .1, 24, 1, true), gold); base.position.y = .02; acc.add(base);
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2, t = new THREE.Mesh(new THREE.ConeGeometry(.07, .2, 8), gold); t.position.set(Math.cos(a) * .3, .15, Math.sin(a) * .3); acc.add(t) }
    }
  }
  acc.traverse(m => { if (m.isMesh) m.castShadow = true });
  f.acc = acc; SC.add(acc);
}
/* 🏆 легендарна річ зі слота «Трофей» на бійцеві учня: корона, шолом і навушники на голові, решта летить за плечем (моделі — site/trofei3d.js) */
let TR3 = null;
function legend(f) {
  const k = solo() && window.SYLA && SYLA.key && SYLA.key(); if (!k) return;
  (TR3 = TR3 || import("../site/trofei3d.js")).then(m => {
    const w = F[0] === f && m.wear(THREE, k); if (!w) return; w.g.traverse(q => { if (q.isMesh) q.castShadow = true });
    if (w.head && f.acc) { f.acc.children.forEach(q => q.visible = false); w.g.scale.setScalar(k === "fririder" ? 1.42 : k === "dvobii" ? .78 : 1.2); w.g.position.y = k === "dvobii" ? .3 : k === "fririder" ? .02 : .08; f.acc.add(w.g) }
    else { w.g.scale.setScalar(.62); w.fly = true; SC.add(w.g) }
    f.leg = w;
  }).catch(() => { });
}
const _hp = new THREE.Vector3(), _hq = new THREE.Quaternion();
function accTick(f) {
  if (f.leg) { const w = f.leg, t = performance.now() / 1000; w.tick(t); if (w.fly) { const p = f.g.position; w.g.position.set(p.x - f.dir * .98, p.y + 1.95 + Math.sin(t * 2.2) * .06, p.z - .3); w.g.rotation.y = f.dir * .9; w.g.visible = f.g.visible; if (w.g.parent !== f.g.parent && f.g.parent) f.g.parent.add(w.g) } }
  if (!f.acc) return;
  if (f.head && f.head.isBone !== undefined && f.o) {
    f.head.getWorldPosition(_hp); f.head.getWorldQuaternion(_hq);
    const up = new THREE.Vector3(0, f.h * .27, 0).applyQuaternion(_hq); f.acc.position.copy(_hp).add(up); f.acc.quaternion.copy(_hq);
    const s = f.h / 1.75 * 1.18; f.acc.scale.setScalar(s);
  } else { f.g.updateMatrixWorld(); f.acc.position.copy(f.g.position).add(new THREE.Vector3(0, 1.72, 0)); f.acc.quaternion.copy(f.g.quaternion) }
  f.acc.visible = f.g.visible;
}
function setSkins() {
  if (!R || !SC) return;
  for (let i = 0; i < 2; i++) {
    const sk = i === 1 && vzm() && S.vz ? S.vz.sk : cfg.sk[i];
    if (sk === "h" && HERO[i]) heroPrep(i);
    const want = (i === 1 && vzm() && S.vz && S.vz.g && S.vz.g.k ? "g" : sk === "h" && HERO[i] ? "h" + (HERO[i].m3 ? "3" : "c") + HERO[i].u.length + HERO[i].u.slice(-24) : MODELS[SKIN[sk]] ? SKIN[sk] : "box") + i + (i === 1 && vzm() && S.vz ? ":" + S.vz.g.n : "");
    if (F[i] && F[i].key === want) continue;
    if (F[i]) { SC.remove(F[i].g); if (F[i].acc) SC.remove(F[i].acc); if (F[i].leg && F[i].leg.fly) F[i].leg.g.removeFromParent() }
    F[i] = makeFighter(i); F[i].key = want; SC.add(F[i].g); if (i === 0) legend(F[i]);
  }
}
function play(f, n, o = {}) {
  if (f && f.vol) { if (n === "die") f.pose = { k: "die", t: 0 }; else if (n === "emote-yes") f.pose = { k: "win", t: 0 }; else if (n === "idle") f.pose = null; else if (/^attack/.test(n)) { f.act = { k: /kick/.test(n) ? "kick" : "punch", t: 0, d: .5 } } return /^attack/.test(n) ? .5 : 0 }
  if (f && f.hero) { if (n === "die") f.pose = { k: "die", t: 0 }; else if (n === "emote-yes") f.pose = { k: "win", t: 0 }; else if (n === "idle") f.pose = null; return /^attack/.test(n) ? .5 : 0 }
  if (!f || !f.A) return 0; const a = f.A[n]; if (!a) return 0;
  const ts = o.ts || 1;
  if (!o.once && f.cur === a) return 0;
  a.reset(); a.setEffectiveTimeScale(ts); a.setEffectiveWeight(1);
  if (o.once) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true } else a.setLoop(THREE.LoopRepeat, Infinity);
  if (f.cur && f.cur !== a) { a.play(); f.cur.crossFadeTo(a, o.fade || .1, false) } else a.play();
  f.cur = a; const d = a.getClip().duration / ts;
  f.back = o.once && !o.hold ? S.gt + d * .92 : 0;
  return d;
}
function revive(f) { f.dead = false; f.grow = 1; f.g.scale.setScalar(1); f.g.rotation.y = f.i ? -Math.PI / 2 : Math.PI / 2; f.g.position.set(0, SC.userData.kbTop, .55); f.kb.t = 9; f.ln.t = 9; f.home = f.i ? HOME : -HOME; f.g.position.x = f.home; f.g.rotation.z = 0; f.pose = null; play(f, "idle", { ts: 1.4, fade: .25 }) }
function attack(p, dmg, sup, cmb, counter) {
  const a = F[p], v = F[1 - p];
  const clip = sup ? "attack-kick-right" : cmb >= 3 ? (cmb % 2 ? "attack-kick-left" : "attack-kick-right") : (Math.random() < .5 ? "attack-melee-right" : "attack-melee-left");
  let d = .42;
  const wv = !sup && !counter && (cmb === 3 || (cmb > 5 && cmb % 5 === 3));
  if (a) { d = play(a, clip, { once: true, ts: sup ? 1 : 1.25 }) || .42; a.ln = { t: 0, d: Math.max(.45, d), amp: sup ? 1.25 : wv ? .55 : 1.0 }; if (!wv && !RM) later(.08, () => F[p] === a && arc(a, sup)) }
  S.clip = S.clip || []; S.clip[p] = { clip, sup, wv };
  if (sup && !RM) { S.slow = .35; later(.55, () => S.slow = 1); banner("⚡ СУПЕР-УДАР!", S.names[p], "s", 1.1); sfx("sup"); punch(p); const l = document.createElement("div"); l.className = "spd"; $("#fx").appendChild(l); setTimeout(() => l.remove(), 700) }
  if (cmb >= 3 && !sup) comboTag(p, cmb);
  let hitAt = Math.min(.24, d * .5);
  if (wv && R && F[p] && F[1 - p]) { hitAt = Math.max(hitAt, .1) + WAVE_T; later(Math.max(.05, hitAt - WAVE_T), () => wave(p)) }
  later(hitAt, () => { impact(p, dmg, sup, counter); hitLine(p, sup, cmb) });
}
function impact(p, dmg, sup, counter) {
  const O = S.p[1 - p]; if (S.st !== "fight" && S.st !== "intro") return;
  const V = vzm() && S.vz;
  if (p === 1 && S.sy === "zah" && !S.syUsed && dmg > 0) { S.syUsed = 1; dmg = 0; flag("🛡️ Трофей урятував!", 1) }
  if (V && dmg && p === 1 && V.perk === "sh" && !V.psh) { V.psh = 1; dmg = 0; flag("🛡️ Щит привалу", 1) }
  O.hp = Math.max(0, O.hp - dmg);
  if (V && p === 0 && V.mv === "klaster" && O.hp <= 0 && !V.node) { V.node = 1; O.hp = V.low ? 12 : 20; V.stun = S.gt + 1.2; later(.25, () => banner("🛰️ ВУЗОЛ 2", "Кластер перемкнувся на запасний вузол", "s", 1.5)) }
  hud(); sfx("hit");
  if (vzm() && S.vz && S.vz.boss && !S.vz.ph2 && p === 0 && O.hp > 0 && O.hp <= HP / 2) vzPhase2();
  const v = F[1 - p];
  if (v) {
    v.kb = { t: 0, amp: sup ? .7 : .32 }; v.flash = 1;
    const hp = v.g.position.clone(); hp.y += v.h * .65; hp.x -= v.dir * -.1;
    burst(hp, isDark() ? TEAM[p].l : TEAM[p].c, sup ? 46 : 18); shock(hp, sup); pow(hp, sup, counter, p);
    if (sup) ripple(v.g.position.x, p); flashL(hp, p, sup ? 1 : .45);
  }
  S.lastHit = { p, sup, counter, ...(S.clip && S.clip[p] || {}) };
  if (dmg) dmgNum(v, (counter ? "контрудар −" : "−") + dmg, sup ? "s" : counter ? "c" : "");
  shake = Math.max(shake, sup ? .28 : .1); hitstop = RM ? 0 : sup ? .12 : .06;
  liveSync(); checkKO(); if (S.st === "fight") hurtLine(1 - p);
}

/* --- розмір і камера --- */
function layout() {
  if (!R) return; const st = $("#stage"), w = st.clientWidth, h = st.clientHeight; if (!w || !h) return;
  R.setSize(w, h, false); CAM.aspect = w / h;
  const a = w / h, t = Math.tan(THREE.MathUtils.degToRad(20));
  HOME = a < 1.15 ? 1.3 : 1.9;
  const bs = vzm() && S.vz && S.vz.boss, half = HOME + .9, dist = THREE.MathUtils.clamp(Math.max(half / (t * a), (bs ? 3.3 : 2.35) / t / 2) * 1.04, 4.4, 14);
  CAMT.set(0, (a < 1.15 ? 1.25 : 1.2) + (bs ? .35 : 0), .3);
  CAM.fov = 40; CAM.userData.base = new THREE.Vector3(0, CAMT.y + .45 + dist * (a < 1.15 ? .3 : .2), .55 + dist); CAM.updateProjectionMatrix();
  F.forEach(f => { if (f && !S.rp) { f.home = f.i ? HOME : -HOME } });
  RING.forEach((r, i) => r.position.x = i ? HOME : -HOME);
  if (!CAMS.p) { CAM.position.copy(CAM.userData.base); CAMS.l.copy(CAMT); CAM.lookAt(CAMT) }
  camMode(CAMS.mode || "arena", CAMS.arg, true);
}

/* --- головний цикл --- */
function loop() {
  requestAnimationFrame(loop);
  const raw = CLOCK.getDelta(), rdt = Math.min(.05, raw);
  if (!S.on) return; if (R) fpsTick(raw * 1000);
  if (LIFT) { liftTick(S.paused ? 0 : raw > .3 ? .05 : raw); return }
  let dt = S.paused ? 0 : rdt;
  if (hitstop > 0) { hitstop -= rdt; dt = 0 }
  const gdt = dt * S.slow; S.gt += gdt;
  if (!S.paused) tickEv();
  if (S.st === "fight" && !S.paused) {
    S.t -= dt; if (S.t <= 0) { S.t = 0; hud(); const d = S.p[0].hp - S.p[1].hp; endRound(d > 0 ? 0 : d < 0 ? 1 : -1, false) }
    else if ((S.t | 0) !== (S._lt | 0)) { S._lt = S.t; hud() }
    if (S.st === "fight" && vzm() && S.vz) vzTick(gdt);
    if (S.bot && solo()) { const k = Math.min(1, (S.gt - S.bot.t0) / S.bot.d); $$(".botc u i,.botbar u i").forEach(e => e.style.width = (k * 100) + "%") }
  }
  if (R === false) { flatTick(); return }
  if (!R) return;
  F.forEach(f => {
    if (!f) return;
    if (f.mx) f.mx.update(gdt);
    if (f.back && S.gt >= f.back && !f.dead) { f.back = 0; play(f, "idle", { ts: 1.4, fade: .18 }) }
    // випад уперед
    f.ln.t += gdt; let off = 0; if (f.ln.t < f.ln.d) off = Math.sin(Math.PI * f.ln.t / f.ln.d) * f.ln.amp;
    // відкидання від удару
    f.kb.t += gdt; let kb = 0, tilt = 0; if (f.kb.t < .45) { const k = f.kb.t / .45; kb = Math.sin(Math.PI * Math.min(1, k * 1.4)) * f.kb.amp * (1 - k * .3); tilt = Math.sin(Math.PI * k) * f.kb.amp * .5 }
    f.g.position.x = f.home + f.dir * off - f.dir * kb; f.g.rotation.z = f.dir * tilt * .6;
    if (!f.dead && S.st === "fight") f.g.position.y = SC.userData.kbTop + Math.abs(Math.sin(S.gt * 4.2 + f.i)) * .02;
    if (f.grow && f.g.scale.x !== f.grow) { const k = f.g.scale.x + Math.sign(f.grow - f.g.scale.x) * Math.min(Math.abs(f.grow - f.g.scale.x), gdt * .25); f.g.scale.setScalar(k) }
    if (f.vol) volTick(f, gdt, off, kb); else if (f.hero) cardTick(f, gdt, off, kb);
    if (f.flash > 0) { f.flash = Math.max(0, f.flash - gdt * 4); f.mats.forEach(m => m.emissive && m.emissive.setRGB(f.flash, f.flash * .9, f.flash * .8)) }
    accTick(f);
  });
  RING.forEach((r, i) => { const f = F[i]; if (f) r.position.x = f.g.position.x; r.material.opacity = .75 + Math.sin(S.gt * 3 + i) * .15 });
  KEYS.forEach(k => { const u = k.userData; if (u.glow > 0) { u.glow = Math.max(0, u.glow - gdt * 1.1); u.top.emissive.copy(u.col).multiplyScalar(u.glow * .9); k.position.y = u.y - u.glow * .1 } });
  FL.forEach((m, i) => { m.rotation.x += gdt * m.userData.sp; m.rotation.y += gdt * m.userData.sp * .7; m.position.y = m.userData.y + Math.sin(S.gt * m.userData.sp + i) * .25 });
  if (ZN) { if (ZN.set) ZN.boss = F[1] && F[1].g; ZN.tick(gdt); if (ZN.ph === 2) { const l = SC.userData.dl; l.intensity = ZN.dl + ZN.flash * 1.6 } }
  fxTick(gdt); waveTick(gdt);
  camTick(rdt);
  R.render(SC, CAM);
}
function flatTick() { /* без WebGL: прості смайлики-бійці */ }

/* ================= живий урок: вболівання ================= */
function liveSetup() {
  const el = $("#livei"); el.hidden = false; el.textContent = `Урок ${cfg.live}: перевіряємо зв'язок…`;
  if (!window.LIVE) { addEventListener("load", liveSetup, { once: true }); return }
  LIVE.api(`s/${cfg.live}/meta`).then(m => {
    if (!m) throw 0;
    S.live = cfg.live;
    const url = location.origin + "/infodvobii/vbolivai/";
    const qr = window.qrcode ? (() => { const q = qrcode(0, "M"); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 3, margin: 1, scalable: true }) })() : "";
    el.innerHTML = `<div class="xpq">${qr}<p>📣 Урок ${cfg.live}: клас може вболівати з телефонів<small>У Пульті натисніть «📣 Учням: вболівати» — сторінка відкриється в усіх. Кожні ${CHEER_STEP} підтримок заряджають бійцю супер-удар.</small></p></div>`;
    S.liveStream = LIVE.stream(`s/${cfg.live}/st`, (type, path, data) => { if (type !== "put" && type !== "patch") return; setPath(S.liveSt, path, data, type === "patch"); cheerCount() });
  }).catch(() => { el.textContent = `Урок ${cfg.live}: вболівання працює лише на комп'ютері, де відкритий Пульт уроку. Двобій працює і без нього.` });
}
function setPath(root, path, data, patch) {
  const k = (path || "/").split("/").filter(Boolean); let o = root;
  if (!k.length) { if (patch) Object.assign(root, data || {}); else { Object.keys(root).forEach(x => delete root[x]); Object.assign(root, data || {}) } return }
  for (let i = 0; i < k.length - 1; i++) { o[k[i]] = o[k[i]] && typeof o[k[i]] === "object" ? o[k[i]] : {}; o = o[k[i]] }
  const last = k[k.length - 1];
  if (patch && data && typeof data === "object") o[last] = Object.assign(o[last] && typeof o[last] === "object" ? o[last] : {}, data);
  else if (data === null) delete o[last]; else o[last] = data;
}
function cheerCount() {
  if (!S.on || !S.id) return; const tot = [0, 0];
  Object.values(S.liveSt).forEach(s => { if (s && s.dvr === S.id && (s.dvs === 0 || s.dvs === 1)) tot[s.dvs] += Math.min(+s.dvc || 0, 6) });
  for (let i = 0; i < 2; i++) {
    const got = Math.floor(tot[i] / CHEER_STEP);
    if (got > S.cheerUsed[i] && S.st === "fight") { S.cheerUsed[i] = got; S.p[i].sup = true; banner("📣 Клас підтримує!", `Супер-удар для ${S.names[i]}`, "s", 1.2); hud() }
    const bar = $(`#h${i} .cheer u i`); if (bar) bar.style.width = ((tot[i] % CHEER_STEP) / CHEER_STEP * 100) + "%";
  }
}
let liveT = 0;
function liveSync(force) {
  if (!S.live || !window.LIVE) return; const now = Date.now(); if (!force && now - liveT < 1000) return; liveT = now;
  const dv = { id: S.id, n: S.names, h: S.p.map(P => Math.max(0, Math.round(P.hp))), st: S.st === "end" ? "end" : "fight", w: S.st === "end" ? S.winner : null, sc: S.wins, r: S.round, tm: S.topic ? S.topic.n : "" };
  LIVE.api(`s/${S.live}/meta/dv`, "PUT", dv).catch(() => { });
}

/* ================= Вежа: одиночне сходження поверх за поверхом ================= */
let VZ_ALL = null;
const hsh = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36) };
function vzSet() { const v = cfg.vs; if (v === "own") return { id: v, own: true }; if (v === "top10") return { id: v, ids: TOP10 }; return { id: v, k: v[0], h: +v[2] } }
/* тем більше, ніж поверхів: сусідні теми стають одним поверхом */
function pack(A) {
  if (A.length <= 10) return A; const N = Math.ceil(A.length / 2), O = [];
  for (let i = 0, j = 0; j < N; j++) { const n = Math.round((A.length - i) / (N - j)), P = A.slice(i, i += n); O.push(n < 2 ? P[0] : { id: P.map(t => t.id).join("+"), n: P.map(t => t.n).join(" · "), ic: P[0].ic, k: P[0].k, parts: P, qs: P.flatMap(t => t.qs.map(q => Object.assign({}, q, { tid: t.id }))), z: P.flatMap(t => (t.z || []).map(q => Object.assign({}, q, { tid: t.id }))) }) }
  return O;
}
const PK = {};
function vzTopics() {
  const st = vzSet();
  if (st.ids) return st.ids.map(topicById).filter(Boolean);
  if (st.own) return cfg.own.map(topicById).filter(Boolean);
  if (!PID) return [];
  return PK[st.id] = PK[st.id] || pack(PID.temy.filter(t => t.k === st.k && t.h === st.h));
}
const vzSrc = T => T.flatMap(t => t.parts || [t]);
function vzPlayer() { return ($("#n1").value || "").trim() || "Гравець" }
function vzKey() { const st = vzSet(); return st.id + (st.own ? ":" + cfg.own.join(",") : "") + "|" + vzPlayer().toLowerCase() }
function vzLoad() { if (!VZ_ALL) { try { VZ_ALL = JSON.parse(localStorage.getItem("dv-vezha") || "{}") || {} } catch (e) { VZ_ALL = {} } } return VZ_ALL }
function vzProg() { const A = vzLoad(), k = vzKey(); if (!A[k] || typeof A[k] !== "object") A[k] = { f: 0, tries: {}, miss: {} }; const p = A[k]; p.tries = p.tries || {}; p.miss = p.miss || {}; p.f = +p.f || 0; return p }
function vzSave() { try { localStorage.setItem("dv-vezha", JSON.stringify(vzLoad())) } catch (e) { } }
function vzFloor(T, i) {
  const N = T.length;
  if (i >= N) return { g: BOSS, mv: "boss", boss: true, sk: "m", zone: "dakh" };
  const f = N > 1 ? i / (N - 1) : 0, gi = N > 1 ? Math.round(i * (GUARD.length - 1) / (N - 1)) : 0;
  return { g: GUARD[gi], mv: GUARD[gi].k, f, sk: gi % 2 ? "f" : "m", zone: zoneOf(i, N) };
}
function vzRender() {
  const st = vzSet(), kb = (at, v, on, t, off) => `<button type="button" data-${at}="${v}" aria-pressed="${on}"${off ? " disabled" : ""}>${t}</button>`;
  $("#vzK").innerHTML = kb("vk", "top", cfg.vk === "top", "⭐ Топ-10") + "<b>Клас:</b>" + KLASY.map(k => kb("vk", k, cfg.vk === k, k)).join("");
  const kl = cfg.vk === "top" ? "5" : cfg.vk; $("#vzS").innerHTML = cfg.vk === "top" ? "" : [1, 2].map(h => kb("vs", `${kl}-${h}`, cfg.vs === `${kl}-${h}`, h === 1 ? "І семестр" : "ІІ семестр", !PID)).join("") + kb("vs", "own", cfg.vs === "own", "✏️ Свій набір");
  $("#vzS").hidden = cfg.vk === "top"; $("#vzV").hidden = !(+cfg.vk < 5 && !st.own); try { localStorage.setItem("dv-vz-k", kl) } catch (e) { }
  const pk = $("#vzP");
  pk.hidden = !st.own;
  if (st.own) {
    const all = TEMY.concat(PID ? PID.temy : []).filter(t => cfg.own.includes(t.id) || (t.k.includes("–") ? kl === "5" || kl === "6" : t.k === kl)), key = kl + all.map(t => t.id).join();
    if (pk.dataset.k === key) pk.querySelectorAll("input").forEach(c => c.checked = cfg.own.includes(c.value));
    else pk.dataset.k = key, pk.innerHTML = all.map(t => `<label><input type="checkbox" value="${t.id}"${cfg.own.includes(t.id) ? " checked" : ""}><span>${t.ic || "📚"} ${esc(t.n)}${t.k && t.k.length === 1 ? ` <small class="mut">· ${t.k} кл.</small>` : ""}</span></label>`).join("");
  }
  const T = vzTopics(), pr = vzProg(), go = $("#vzGo"), note = $("#vzN");
  const loading = !PID && !PID_FAIL && (!st.ids || st.ids.some(id => !topicById(id)));
  const rows = [];
  for (let i = T.length; i >= 0; i--) {
    const F = vzFloor(T, i), cls = i < pr.f ? "ok" : i === Math.min(pr.f, T.length) && pr.f <= T.length ? "nx" : i > pr.f ? "lk" : "ok";
    const sub = F.boss ? `Питання з усіх ${vzSrc(T).length} тем · дві фази` : `${T[i].ic || "📚"} ${T[i].n}`;
    const tries = pr.tries[i] ? ` · спроб: ${pr.tries[i]}` : "";
    if (!i || F.zone !== vzFloor(T, i - 1).zone) F.zl = 1;
    if (i === Math.ceil(T.length / 2) - 1 && T.length) rows.push(`<li class="rst${pr.perk ? " ok" : ""}"><span aria-hidden="true">🏕️</span> Привал${pr.perk && PERK[pr.perk] ? `: ${PERK[pr.perk].ic} ${PERK[pr.perk].n}` : ""}</li>`);
    rows.push(`<li class="${cls}${F.boss ? " bs" : ""} z-${F.zone}" title="${esc(MOVE[F.mv].n)}: ${esc(MOVE[F.mv].d)}"><span class="fn">${F.boss ? "👑" : i + 1}</span><span class="gi" aria-hidden="true">${F.g.ic}</span><span class="gt"><b>${esc(F.g.n)} <em>${ZONES[F.zone][0]}<u> ${ZONES[F.zone][1]}</u></em></b><small>${esc(sub + tries)}</small></span><span class="gs">${cls === "ok" ? "✓ пройдено" : cls === "nx" ? "▶ далі" : "🔒"}</span></li>`);
  }
  $("#vzT").innerHTML = T.length ? rows.join("") : `<li><span class="fn">—</span><span class="gi">🗼</span><span class="gt"><b>${loading ? "Завантажуємо теми…" : "Оберіть теми"}</b><small>${st.own ? "Позначте від 3 до 10 тем — кожна стане поверхом" : "Теми з підручника не завантажились"}</small></span><span class="gs"></span></li>`;
  go.disabled = loading || T.length < 3;
  const nx = Math.min(pr.f, T.length), F = vzFloor(T, nx);
  go.textContent = T.length < 3 ? "⬆ Потрібно щонайменше 3 теми" : nx < T.length ? `⬆ Поверх ${nx + 1}: ${F.g.n}` : pr.f > T.length ? "👾 Ще раз на Семестрона" : "👾 На боса: Семестрон";
  note.textContent = !T.length ? "" : pr.f > T.length ? `🏆 ${vzPlayer()}: вежу підкорено! Можна ще раз на боса або почати спочатку.` : `${vzPlayer()}: пройдено ${Math.min(pr.f, T.length)} з ${T.length} поверхів${st.own ? ` · обрано тем: ${cfg.own.length} з 10` : ""}`;
  $("#vzRs").hidden = !pr.f;
  const lock = !!(window.vzOpen && !vzOpen());
  $("#vzLk").hidden = !lock;
  if (lock) { go.disabled = true; go.textContent = "🔒 Відкриття 15 грудня о 20:00"; if (!vzLkT) vzLkT = dvCountdown($("#vzLkT"), () => { vzLkT = null; vzRender() }, window.VZ_START) }
}
let vzLkT = null;
/* перейти на поверх: спершу привал (раз посередині вежі), потім ліфт і бій */
function vzGo(i, lift) {
  const T = vzTopics(), pr = vzProg(); if (T.length < 3) return;
  if (i >= Math.ceil(T.length / 2) && !PERK[pr.perk]) { vzRest(i, lift); return }
  if (lift && R && !RM && F[0]) liftShow(i, () => vzStart(i)); else vzStart(i);
}
function vzRest(i, lift) {
  $("#endc").innerHTML = `<h2>🏕️ Привал<span>Половина вежі позаду. Обери одну допомогу: вона діятиме до самого боса</span></h2>
   <div class="pks">${Object.entries(PERK).map(([k, x]) => `<button type="button" class="pk" data-pk="${k}"><i aria-hidden="true">${x.ic}</i><b>${x.n}</b><span>${x.d}</span></button>`).join("")}</div>`;
  $("#end").classList.add("on"); const f = $("#endc .pk"); f && f.focus({ preventScroll: true });
  $("#endc").onclick = e => { const b = e.target.closest("[data-pk]"); if (!b) return; vzProg().perk = b.dataset.pk; vzSave(); $("#end").classList.remove("on"); vzGo(i, lift) };
}
/* 🛗 ліфт між поверхами */
let LIFT = null;
function liftShow(i, cb) {
  const T = vzTopics(), N = T.length, fl = vzFloor(T, i), f = F[0]; $("#end").classList.remove("on"); S.kseq = (S.kseq || 0) + 1; S.st = "lift"; S.ev = []; S.slow = 1; cine(false); $$("#fx > *").forEach(e => e.remove()); document.body.classList.add("lift");
  LIFT = makeLift(N, T.map((t, k) => vzFloor(T, k).g.ic).concat("👾"), { from: i - 1, to: i, won: true, dark: isDark(), lite: lite() }); LIFT.cb = cb; FXN.lift = (FXN.lift || 0) + 1;
  revive(f); LIFT.cab.add(f.g); f.g.position.set(0, .12, 0); f.g.rotation.y = .35; if (f.acc) LIFT.sc.add(f.acc);
  const e = document.createElement("div"); e.className = "lft"; e.innerHTML = `<b>${fl.boss ? "👑 Дах" : `⬆ Поверх ${i + 1} з ${N}`}</b><span>${ZONES[fl.zone].join(" ")} · чекає ${esc(fl.g.n)}</span>`; $("#fx").appendChild(e);
  const c = R.getSize(new THREE.Vector2()); LIFT.resize(c.x / c.y); layout(); sfx("bell");
}
function liftTick(dt) {
  const L = LIFT, f = F[0]; S.gt += dt; if (f.mx) f.mx.update(dt); if (f.vol) volTick(f, dt, 0, 0); else if (f.hero) cardTick(f, dt, 0, 0); L.sc.updateMatrixWorld(); accTick(f);
  const end = L.tick(dt); R.render(L.sc, L.cam); if (end) { const cb = L.cb; liftEnd(); cb() }
}
function liftEnd() {
  if (!LIFT) return; const L = LIFT, f = F[0]; LIFT = null; document.body.classList.remove("lift"); $$("#fx .lft").forEach(e => e.remove());
  if (f) { SC.add(f.g); if (f.acc) SC.add(f.acc); revive(f); f.g.position.x = f.home } drop(L.sc); layout();
}
function vzStart(i) {
  const T = vzTopics(); if (T.length < 3) return;
  const pr = vzProg(), F = vzFloor(T, i), low = vzSrc(T).every(t => +t.k < 5), ease = Math.min(3, +pr.tries[i] || 0), perk = PERK[pr.perk] && i >= Math.ceil(T.length / 2) ? pr.perk : "", k = (1 + .12 * ease) * (low ? 1.45 : 1) * (perk === "tm" ? 1.12 : 1);
  let topic, bot;
  if (F.boss) {
    const A = vzSrc(T); topic = { id: "vz-boss", n: "Бос: усі теми", ic: "👾", qs: shuf(A.flatMap(t => shuf(t.qs).slice(0, 6).map(q => Object.assign({}, q, { tid: t.id })))), z: A.flatMap(t => (t.z || []).map(q => Object.assign({}, q, { tid: t.id }))) };
    bot = { acc: low ? .68 : .74, t: [4.8 * k, 6.6 * k] };
  } else { topic = T[i]; bot = { acc: .55 + (low ? .12 : .2) * F.f, t: [(6.2 - 1.3 * F.f) * k, (8.6 - 1.9 * F.f) * k] } }
  S.vz = { T, fl: i, boss: !!F.boss, g: F.g, mv: F.mv, sk: F.sk, zone: F.zone, topic, bot, ease, low, perk, time: (low ? 90 : 60) + (perk === "tm" ? 20 : 0), z: topic.z || [], zq: [], boost: 1, stun: 0, upd: 0, ups: 0, ph2: false, miss: Object.assign({}, pr.miss) };
  try { localStorage.setItem("dv-vz-set", cfg.vs) } catch (e) { }
  startMatch();
}
/* Драйвер ставить оновлення, коли здоров'я падає нижче 60 і 30 */
function vzTick(dt) {
  const V = S.vz, O = S.p[1]; if (V.mv !== "drajver" || O.hp <= 0) return;
  if (V.upd > 0) { V.upd = Math.max(0, V.upd - dt); O.hp = Math.min(O.max, O.hp + dt * (V.low ? 1.5 : 3)); if ((O.hp | 0) !== V._h) { V._h = O.hp | 0; hud() } }
  else if (V.ups < 2 && O.hp <= [60, 30][V.ups]) { V.ups++; V.upd = 7; flag("⚙️ Оновлення…"); hud() }
}
/* прийоми, що чіпають саме питання: розмиття й перетягування; для 2–4 класів — голос */
function vzQ() {
  const V = S.vz, P = S.p[0], q = P.q, pan = PAN[0]; pan.classList.remove("pix"); if (S.st !== "fight" || !q) return; qSay();
  if (V.mv === "piksel" && P.n % 3 === 2 && !q.task) { void pan.offsetWidth; pan.classList.add("pix"); setTimeout(() => pan.classList.remove("pix"), 1500) }
  if (V.mv === "kursor" && P.n % 3 !== 0 && !q.t && !q.bug && !q.sw) { q.sw = 1; later(V.low ? 2.6 : 1.5, () => {
    if (P.q !== q || S.st !== "fight" || P.lock > 0) return; const [a, b] = shuf(q.o.map((x, i) => i)); [q.o[a], q.o[b]] = [q.o[b], q.o[a]]; P.hold = S.gt + .55; renderQ(0); flag("🖱️ Перетягнув!");
    pan.querySelectorAll(".o").forEach((e, i) => { if (i === a || i === b) e.classList.add("swp") }) }) }
}
function vzPhase2() {
  const V = S.vz, A = vzSrc(V.T); V.ph2 = true; S.p[1].shield = false;
  if (ZN && ZN.set) { ZN.set(2); theme3d(); if (F[1]) F[1].grow = 1.16; shake = Math.max(shake, .3); KEYS.forEach(k => { k.getWorldPosition(_v); later(Math.abs(_v.x - HOME) * .12, () => { k.userData.glow = 1; k.userData.col.set(0xd946ef) }, true) }) } screen3d();
  const ids = new Set(A.map(t => t.id));
  const weak = Object.entries(V.miss).filter(([id, n]) => n > 0 && ids.has(id)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => topicById(id)).filter(Boolean);
  let txt;
  if (weak.length) { S.bank = shuf(weak.flatMap(t => t.qs.map(q => Object.assign({}, q, { tid: t.id })))); txt = `Семестрон питає теми, де ти найчастіше помилявся: <b>${weak.map(t => esc(t.n)).join(", ")}</b>` }
  else { S.bank = shuf(A.flatMap(t => t.qs.map(q => Object.assign({}, q, { tid: t.id })))); txt = "Помилок майже не було, тож Семестрон бере питання з усіх тем упереміш." }
  S.p.forEach(P => P.queue = []);
  banner("👾 ДРУГА ФАЗА", "", "s", 1.4); say("semestron", "faza2", 1, true); later(1.2, () => tip(txt, 3.4));
}
function vzEnd(w) {
  const V = S.vz, pr = vzProg(), won = w === 0, P = S.p[0], T = V.T;
  pr.miss = V.miss;
  let xp = "";
  if (won && V.boss && window.TROF) setTimeout(() => TROF.award("dvobii"), 2500);
  if (won) {
    if (V.fl >= pr.f) pr.f = V.fl + 1; delete pr.tries[V.fl];
    if (window.XP) { const amt = V.boss ? 40 : 10, r = XP.gain(`dvobii:vz:${hsh(vzKey())}:${V.boss ? "boss" : V.fl}:${day()}`, amt, "dvobii"); xp = r ? `⭐ +${amt} XP зараховано` : "XP за цей поверх сьогодні вже є" }
  } else pr.tries[V.fl] = (+pr.tries[V.fl] || 0) + 1;
  vzSave();
  const nx = V.fl + 1, NF = nx <= T.length ? vzFloor(T, nx) : null, vic = won ? vicPhrase() : null; vicVoice(vic);
  const h = won && V.boss ? `🏆 Вежу підкорено!<span>${T.length} поверхів і Семестрон переможені · ${esc(S.names[0])}</span>`
    : won ? `✅ Поверх ${V.fl + 1} пройдено!<span>${V.g.ic} ${esc(V.g.n)} · ${esc(S.topic.n)}</span>`
      : `${V.g.ic} ${esc(V.g.n)} цього разу сильніший<span>Прогрес збережено — поверх можна пройти ще раз</span>`;
  const btn = won && !V.boss ? `<button type="button" class="btn big" id="vzNx">${nx === Math.ceil(T.length / 2) && !pr.perk ? "🏕️ До привалу" : NF.boss ? "👾 На боса: Семестрон" : `⬆ Поверх ${nx + 1}: ${esc(NF.g.n)}`}</button>`
    : !won ? `<button type="button" class="btn big" id="vzAg">🔁 Ще раз</button>` : "";
  $("#endc").innerHTML = `<h2>${h}</h2>${vicHtml(vic)}<div class="vzE">
    ${won ? "" : `<p class="big">Наступна спроба: ${esc(V.g.n)} думатиме трохи повільніше.</p>`}
    <dl><dt>Правильно</dt><dd>✓ ${P.tot.ok}</dd><dt>Помилки</dt><dd>✗ ${P.tot.bad}</dd><dt>Найдовше комбо</dt><dd>🔥 ${P.tot.best}</dd><dt>Удари</dt><dd>${P.tot.dmg} шкоди</dd></dl>
    ${xp ? `<span class="xpb">${esc(xp)}</span>` : ""}
    ${won && !V.boss ? `<p>Пройдено ${pr.f} з ${T.length + 1} поверхів</p>` : ""}</div>${review()}
   <div class="endb">${btn}<button type="button" class="btn ghost big" id="vzBk">🗼 До вежі</button></div>`;
  setTimeout(() => { $("#end").classList.add("on"); const b = $("#vzNx") || $("#vzAg") || $("#vzBk"); b && b.focus({ preventScroll: true }) }, 1200);
  $("#endc").onclick = e => { const id = e.target.closest("button") && e.target.closest("button").id; if (id === "vzNx") vzGo(nx, true); if (id === "vzAg") vzStart(V.fl); if (id === "vzBk") { quit(); syncSetup() } };
}
function tip(html, dur) { const e = document.createElement("div"); e.className = "tq"; e.innerHTML = html; $("#fx").appendChild(e); setTimeout(() => e.remove(), dur * 1000) }
function flag(t) { const e = document.createElement("div"); e.className = "shd"; e.textContent = t; $("#fx").appendChild(e); setTimeout(() => e.remove(), 900) }

/* ---------- старт ---------- */
initSetup();
if (solo()) document.body.classList.add("bot-pref");
(function botbar() { const b = document.createElement("div"); b.className = "botbar"; b.innerHTML = '🤖 Маскобот думає <u><i></i></u>'; $("#stage").appendChild(b) })();
window.__dv = { S, cfg, answer, nextQ, adv: s => { for (; s > 0; s -= .1) { S.gt += .1; tickEv(); if (S.st === "fight" && vzm() && S.vz) vzTick(.1) } }, F: () => F, vzGo, review, lite, zone: () => ZN, lift: () => LIFT, info: () => R && R.info.render, step, typed, vzStart, vzTopics, vzProg, HERO, FXN, CAMS, cam: () => CAM, pickHero, setSkins };
