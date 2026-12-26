// Залізо, мережі, творчість, код
const close = p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
const E = '/seredovyshcha/', pre = async p => { await close(p) };
// аркуш ДизайнЛаб/ВекторЛаб: ['bg', колір] або [інструмент, x, y (центр, частка аркуша), {im: № картинки, g: ширина після розтягування, col, text}]
const lay = async (r, p, L) => { const b = await p.locator('#eCan').boundingBox(), X = f => b.x + b.width * f, Y = f => b.y + b.height * f, press = async (l, ms) => { const q = await l.boundingBox(); if (q && q.y < 600) await r.tap(l, ms, 60); else await l.evaluate(e => e.click()) };
  for (const [t, x, y, o] of L) { if (t === 'bg') { await r.tap(`[data-k="pbg"][data-v="${x}"]`, 300, 150); continue }
    await r.tap(`[data-tool="${t}"]`, 260, 150); if (o.im != null) await r.tap(`[data-im="${o.im}"]`, 260, 150);
    if (o.text) { await p.fill('textarea[data-k="text"]', o.text); await p.locator('[data-k="bold"]').evaluate(e => e.checked || e.click()); if (o.size) { await p.fill('input[data-k="size"]', '' + o.size); await p.locator('input[data-k="size"]').dispatchEvent('change') } await r.W(160) } if (o.col) await press(p.locator(`[data-k="fill"][data-v="${o.col}"]`).first(), 240).catch(() => {});
    const el = p.locator('#eCan [data-id]').last(); if (o.g) { const h = await p.locator('#eCan .hd').boundingBox(), e = await el.boundingBox(), hx = h.x + h.width / 2, hy = h.y + h.height / 2, k = b.width * o.g / e.width; await r.drag([[hx, hy], [hx + e.width * (k - 1), hy + e.height * (k - 1)]], 380) }
    const e = await el.boundingBox(); await r.drag([[e.x + e.width / 2, e.y + e.height / 2], [X(x), Y(y)]], 380) }
  r.hide = 1; await p.locator('#eCan').evaluate(e => e.querySelectorAll('.hl,.hd,.rh,line[pointer-events]').forEach(x => x.remove())); await r.cam(0, b.y - 12, 940, 600); await r.W(1300) };
const real = ms => new Promise(r => setTimeout(r, ms));
module.exports = {
  fotolab: {u: E + 'fotolab/', load: 3500, crop: [6, 64, 936], post: .85,
    pre, act: async r => { const t = async (s, a) => r.tap(s, 330, a); await r.W(200); await t('[data-k="dragon"]', 450); await t('[data-c="#ffd43b"]', 350); await t('[data-k="warm"]', 300); await r.slide('#keyA', -40, 60, 900); await t('[data-k="violet"]', 350); await t('[data-k="robot"]', 400); await t('[data-c="#b197fc"]', 300); await t('#snap', 1500) }},
  internet: {u: E + 'internet/', load: 3000, crop: [0, 112, 940], post: .6,
    pre: async (p, real) => { await close(p); await p.locator('button:has-text("Подорож фото")').first().click(); await real(1800) },
    act: async r => { await r.W(200); await r.tap('[data-p="🚀"]', 380, 250); await r.tap('#send', 400, 200); r.hide = 1; await r.W(8500) }},
  zalizo: {u: E + 'zalizo/', h: 1000, load: 3500, crop: [6, 96, 936], post: .9,
    pre: async p => { await close(p); await p.evaluate(async () => { const u = performance.getEntriesByType('resource').map(r => r.name).find(n => /zalizo3d/.test(n)), m = await import(u), c = [...document.querySelectorAll('canvas')].find(c => c.dataset.engine); window.__zalPos = s => { const q = m.screenOf(s), b = c.getBoundingClientRect(); return [b.x + q.x * b.width, b.y + q.y * b.height] } }) }, act: async (r, p) => { await r.W(200); for (const [a, s] of [['r5', 'cpu'], ['box', 'cpu'], ['d5_8', 'A2'], ['ssd', 'sata1'], ['p450', 'psu']]) { await r.tap(`.part[data-p="${a}"]`, 300, 200); const q = await r.ev(s => window.__zalPos ? __zalPos(s) : null, s); await r.tap(q || `#board [data-s="${s}"]`, 380, 650) } await r.tap('#bPow', 350, 1500); r.hide = 1; await r.W(2200) }},
  merezha: {u: E + 'merezha/', h: 760, crop: [0, 64, 940], post: .92,
    pre, act: async (r, p) => { for (const [id, re] of [['router', /WAN/], ['pc', /Кабель до роутера/], ['printer', /Кабель до роутера/], ['tv', /Кабель до роутера/], ['phone', /Wi.Fi/], ['laptop', /Wi.Fi/]]) { await r.tap(`#plan .dev[data-id="${id}"] .bg`, 300, 120); const l = p.locator('#insp .acts button').filter({hasText: re}).first(); if (await l.count()) await r.tap(l, 220, 220); await r.ev(() => { sel = null; draw() }); await r.W(160) } await r.tap('#bHeat', 350, 1800) }},
  vektor: {u: E + 'vektor/', h: 700, crop: [0, 64, 940], post: .97,
    pre, act: async (r, p) => { await lay(r, p, [['bg', '#7048e8'], ['ellipse', .5, .4, {g: .62, col: '#ffd43b'}], ['star', .5, .39, {g: .42, col: '#e03131'}], ['text', .5, .86, {text: 'Ліга 8-Б', g: .5, col: '#ffffff'}]]) }},
  dyzain: {u: E + 'dyzain/', h: 720, crop: [0, 64, 940], post: .97,
    pre, act: async (r, p) => { await lay(r, p, [['bg', '#1c7ed6'], ['img', .5, .44, {im: 15, g: .4}], ['text', .5, .1, {text: 'День космосу', size: 68, col: '#ffffff'}], ['text', .5, .86, {text: '12 квітня, актова зала', size: 38, col: '#ffd43b'}]]) }},
  git: {u: E + 'git/', crop: [0, 66, 940], post: .95,
    pre, act: async (r, p) => { await r.tap('#cmd', 350, 60); r.hide = 1; for (const c of ['git init', 'git add index.html', 'git commit -m "Головна"', 'git add .', 'git commit -m "Стилі"', 'git branch nova']) { await p.click('#cmd'); await r.type(c, 34); await r.key('Enter', 560) } await r.W(900) }},
  sortuvannia: {u: E + 'sortuvannia/', crop: [0, 204, 940], post: .9, w: 1280, h: 760,
    pre, act: async (r, p) => { await r.W(200); for (let i = 0; i < 18; i++) { const v = await r.ev(() => [...document.querySelectorAll('#bars .bar.cmp')].sort((a, b) => a.getBoundingClientRect().x - b.getBoundingClientRect().x).map(b => parseFloat(b.dataset.v || b.innerText))); if (v.length < 2) break; await r.tap(v[0] > v[1] ? '#bSw' : '#bNx', 150, 300) } r.hide = 1; await r.W(1000) }},
  rozum: {u: E + 'rozum/', crop: [0, 106, 940], post: .72, h: 760,
    pre, act: async (r, p) => { await r.tap('#add', 380, 400); await r.ev(() => { R.k.rules.push({s: 'temp', op: '>', v: 22, a: 'heater', on: 0}, {s: 'light', op: '<', v: 300, a: 'lamp', on: 1}); R.k.S = null; }).catch(() => {}); await r.tap('#add', 200, 300); await r.tap('#run', 350, 300); r.hide = 1; await r.cam(0, 330, 690, 800); r.hide = 0; await r.slide('#hr', 0, 95, 5200); await r.W(500) }},
  kodstudiia: {u: E + 'kodstudiia/', crop: [0, 106, 940], post: .8,
    pre: async (p, real) => { await close(p); await p.evaluate(() => __KS.setCode(`// 🎨 Планети кружляють навколо сонця
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(24, 32, 47);
  noStroke();
  for (let i = 0; i < 12; i++) {
    let a = frameCount * 0.03 + i * PI / 6;
    fill(120 + i * 10, 90 + i * 12, 255 - i * 12);
    circle(200 + cos(a) * 130, 200 + sin(a) * 130, 26 + i * 3);
  }
  fill(255, 196, 0);
  circle(200, 200, 90 + sin(frameCount * 0.1) * 20);
}
`)); await real(600) }, act: async r => { await r.W(300); await r.tap('#go', 450, 200); r.hide = 1; await r.W(7000) }},
  hralab: {u: E + 'hralab/', crop: [0, 200, 940], post: .6, h: 800, load: 3000,
    pre: async (p, real) => { await close(p); await p.evaluate(t => { view.dispatch({changes: {from: 0, to: view.state.doc.length, insert: t}}) }, `// 🎮 Моя гра: збери всі монети
setGravity(1600);
add([rect(width(), 40), pos(0, height() - 40), area(), body({ isStatic: true }), color(47, 158, 79)]);
const player = add([rect(36, 36), pos(40, 200), area(), body(), color(232, 89, 12)]);
onKeyDown("right", () => player.move(200, 0));
onKeyDown("left", () => player.move(-200, 0));
onKeyPress("space", () => { if (player.isGrounded()) player.jump(640); });

let n = 0;
const label = add([text("Монети: 0", { size: 26 }), pos(16, 12), color(24, 32, 47)]);
[150, 250, 350, 450, 550].forEach((x, i) =>
  add([circle(14), pos(x, i % 2 ? 200 : 300), area(), color(255, 176, 32), "coin"]));
player.onCollide("coin", (c) => {
  destroy(c); n = n + 1; label.text = "Монети: " + n;
});
`); await real(500) },
    act: async (r, p) => { await r.W(300); await r.tap('#go', 400, 100); for (let i = 0; i < 40; i++) { await real(60); await r.skip(40) } r.hide = 1; await r.W(500); const f = await p.locator('iframe').first().boundingBox().catch(() => 0); if (f) await p.mouse.click(f.x + f.width / 2, f.y + f.height - 30);
      const X = {ArrowRight: 'right', Space: 'space', ArrowLeft: 'left'}, H = async (k, ms) => { await p.keyboard.down(k); await r.W(ms); await p.keyboard.up(k) };
      await p.keyboard.down('ArrowRight'); for (let i = 0; i < 2; i++) { await r.W(i ? 460 : 800); await p.keyboard.down('Space'); await r.W(90); await p.keyboard.up('Space'); await r.W(520) } await r.W(130); await p.keyboard.up('ArrowRight'); await r.cam(440, 196, 490, 500); await H('ArrowLeft', 700); await H('Space', 90); await r.W(1300) }},
  fizlab: {u: E + 'fizlab/', crop: [0, 200, 940], post: .92, h: 1200,
    pre, act: async (r, p) => { await r.W(200); await r.tap('#go', 400, 2300); const b = p.locator('[data-a="pl"]').nth(1), q = await b.boundingBox(), g = await p.locator('#go').boundingBox(); await r.cam(0, g.y - 60, 940, 500); await r.tap(b, 350, 400); await r.tap('#go', 350, 60); r.hide = 1; await r.cam(0, 200, 940, 400); await r.W(3200) }},
  istoriialab: {u: E + 'istoriialab/', crop: [0, 66, 940], post: .75,
    pre, act: async (r, p) => { await r.tap('#go', 400, 900); for (let i = 0; i < 4; i++) { const l = p.locator('button').filter({hasText: /^\s*1\s*\S/}).locator('visible=true').first(); if (!(await l.count())) break; await r.tap(l, 400, 1100) } await r.W(500) }},
};
