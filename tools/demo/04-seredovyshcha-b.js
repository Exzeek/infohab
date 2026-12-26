// Залізо, мережі, творчість, код
const close = p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
const E = '/seredovyshcha/', pre = async p => { await close(p) };
const lay = async (r, p, L) => { const b = await p.locator('#eCan').boundingBox(), X = f => b.x + b.width * f, Y = f => b.y + b.height * f;
  for (const [t, x, y, o] of L) { if (t === 'bg') { await r.tap(`[data-k="pbg"][data-v="${x}"]`, 300, 150); continue }
    const n0 = await p.locator('#eCan [data-id]').count(); await r.tap(`[data-tool="${t}"]`, 260, 150); if (t === 'img') { const l = p.locator('dialog[open] button, .dlg button').filter({hasText: o.pic}).locator('visible=true').first(); if (await l.count()) await r.tap(l, 250, 200) }
    const el = p.locator('#eCan [data-id]').last(), e = await el.boundingBox().catch(() => 0); if (e && await p.locator('#eCan [data-id]').count() > n0) await r.drag([[e.x + e.width / 2, e.y + e.height / 2], [X(x), Y(y)]], 380); if (o && o.col) await r.tap(p.locator(`[data-v="${o.col}"]`).locator('visible=true').first(), 260, 80).catch(() => {}) } };
module.exports = {
  fotolab: {u: E + 'fotolab/', load: 3500, crop: [6, 64, 936], post: .85,
    pre, act: async r => { const t = async (s, a) => r.tap(s, 330, a); await r.W(200); await t('[data-k="dragon"]', 450); await t('[data-c="#ffd43b"]', 350); await t('[data-k="warm"]', 300); await r.slide('#keyA', -40, 60, 900); await t('[data-k="violet"]', 350); await t('[data-k="robot"]', 400); await t('[data-c="#b197fc"]', 300); await t('#snap', 1500) }},
  internet: {u: E + 'internet/', load: 3000, crop: [0, 112, 940], post: .6,
    pre: async (p, real) => { await close(p); await p.locator('button:has-text("Подорож фото")').first().click(); await real(1800) },
    act: async r => { await r.W(200); await r.tap('[data-p="🚀"]', 380, 250); await r.tap('#send', 400, 200); r.hide = 1; await r.W(8500) }},
  zalizo: {u: E + 'zalizo/', load: 3500, crop: [6, 96, 936], post: .9,
    pre: async p => { await close(p); await p.evaluate(async () => { const u = performance.getEntriesByType('resource').map(r => r.name).find(n => /zalizo3d/.test(n)), m = await import(u), c = [...document.querySelectorAll('canvas')].find(c => c.dataset.engine); window.__zalPos = s => { const q = m.screenOf(s), b = c.getBoundingClientRect(); return [b.x + q.x * b.width, b.y + q.y * b.height] } }) }, act: async (r, p) => { await r.W(200); for (const [a, s] of [['r5', 'cpu'], ['box', 'cpu'], ['d5_8', 'A2'], ['ssd', 'sata1'], ['p450', 'psu']]) { await r.tap(`.part[data-p="${a}"]`, 300, 200); const q = await r.ev(s => window.__zalPos ? __zalPos(s) : null, s); await r.tap(q || `#board [data-s="${s}"]`, 380, 650) } await r.tap('#bPow', 350, 2200) }},
  merezha: {u: E + 'merezha/', crop: [0, 64, 940], post: .92,
    pre, act: async (r, p) => { for (const [id, re] of [['router', /WAN|оптик/i], ['pc', /Кабель/], ['printer', /Кабель/], ['tv', /Кабель/], ['laptop', /Wi/], ['phone', /Wi/], ['console', /Кабель|Wi/]]) { await r.tap(`[data-id="${id}"]`, 300, 120); const b = p.locator('#insp button').filter({hasText: re}).first(); if (await b.count()) { await b.evaluate(e => e.click()); await r.W(420) } } await r.tap('#bHeat', 350, 1800) }},
  vektor: {u: E + 'vektor/', crop: [0, 64, 940], post: .97,
    pre, act: async (r, p) => { await lay(r, p, [['bg', '#1c7ed6'], ['ellipse', .5, .42], ['star', .5, .42], ['text', .5, .82]]); await r.W(900) }},
  dyzain: {u: E + 'dyzain/', crop: [0, 64, 940], post: .97,
    pre, act: async (r, p) => { await lay(r, p, [['bg', '#1c7ed6'], ['img', .5, .4, {pic: 'Сонце'}], ['star', .22, .2], ['text', .5, .8]]); await r.W(900) }},
  git: {u: E + 'git/', crop: [0, 66, 940], post: .95,
    pre, act: async (r, p) => { await r.tap('#cmd', 350, 60); r.hide = 1; for (const c of ['git init', 'git add index.html', 'git commit -m "Головна"', 'git add .', 'git commit -m "Стилі"', 'git branch nova']) { await p.click('#cmd'); await r.type(c, 34); await r.key('Enter', 560) } await r.W(900) }},
  sortuvannia: {u: E + 'sortuvannia/', crop: [0, 160, 940], post: .9, w: 1280, h: 760,
    pre, act: async (r, p) => { await r.W(200); for (let i = 0; i < 18; i++) { const v = await r.ev(() => [...document.querySelectorAll('#bars .bar.cmp')].map(b => parseFloat(b.dataset.v || b.innerText))); if (v.length < 2) break; await r.tap(v[0] > v[1] ? '#bSw' : '#bNx', 160, 330) } await r.W(1000) }},
  rozum: {u: E + 'rozum/', crop: [0, 106, 940], post: .8, h: 740,
    pre, act: async (r, p) => { await r.tap('#add', 380, 500); await r.tap('#run', 350, 700); await r.slide('#hr', 0, 95, 5500); await r.W(600) }},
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
  hralab: {u: E + 'hralab/', crop: [0, 200, 940], post: .7, h: 800,
    pre, act: async (r, p) => { await r.tap('#go', 450, 900); r.hide = 1; const H = async (k, ms) => { await p.keyboard.down(k); await r.W(ms); await p.keyboard.up(k) }; const f = await p.locator('iframe').first().boundingBox().catch(() => 0); if (f) await p.mouse.click(f.x + f.width / 2, f.y + f.height / 2);
      for (const [k, ms] of [['ArrowRight', 700], ['Space', 80], ['ArrowRight', 800], ['Space', 80], ['ArrowRight', 800], ['ArrowLeft', 500], ['Space', 80], ['ArrowRight', 1000], ['Space', 80], ['ArrowRight', 700]]) await H(k, ms); await r.W(800) }},
  fizlab: {u: E + 'fizlab/', crop: [0, 200, 940], post: .35, h: 860,
    pre, act: async r => { await r.W(200); await r.tap('#go', 400, 3300); const b = r.p.locator('[data-a="pl"]').nth(1); for (let i = 0; i < 1; i++) await r.tap(b, 250, 80); await r.tap('#go', 350, 3800) }},
  istoriialab: {u: E + 'istoriialab/', crop: [0, 100, 940], post: .75,
    pre, act: async (r, p) => { await r.tap('#go', 400, 900); for (let i = 0; i < 4; i++) { const l = p.locator('button').filter({hasText: /^\s*1\s*\S/}).locator('visible=true').first(); if (!(await l.count())) break; await r.tap(l, 400, 1100) } await r.W(500) }},
};
