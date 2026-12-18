// Демо-ролики середовищ, яких бракувало в «Спробуйте зараз» і в каруселі «Новинки» (18.12):
// Барвинка, Простір 3D, ГраМайстерня: катапульта (fizlab), гра кодом (hralab), ІсторіяЛаб, КодСтудія.
// Запис 1280×720 через demo_rec.js: node tools/demo_rec.js barvynka prostir3d fizlab hralab istoriialab kodstudiia
// Монтаж: scale=960:540, 24 к/с, H.264 crf 28, без звуку, ~10 с; постер — кадр на 70 %.
const W = ms => new Promise(r => setTimeout(r, ms));
const close = async p => { await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await W(400); };
const click = async (p, sel, t = 600) => { const l = p.locator(sel).first(); if (await l.count() && await l.isVisible().catch(() => false)) { await l.click().catch(() => {}); await W(t); return true; } return false; };
const drag = async (p, pts, steps = 12) => { await p.mouse.move(pts[0][0], pts[0][1]); await p.mouse.down(); for (const [x, y] of pts.slice(1)) await p.mouse.move(x, y, {steps}); await p.mouse.up(); };
const slide = async (p, sel, from, to, n = 12, t = 60) => { for (let i = 0; i <= n; i++) { await p.evaluate(([s, v]) => { const e = document.querySelector(s); if (!e) return; e.value = v; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); }, [sel, from + (to - from) * i / n]); await W(t); } };
module.exports = {
  // Барвинка: обрати розмальовку й залити ділянки різними кольорами
  barvynka: ['/barvynka/', async p => { await close(p);
    if (!(await p.locator('#lib').isVisible().catch(() => false))) await click(p, '#bLib', 800);
    await click(p, '#thumbs .th >> nth=3', 2200); await close(p);
    await click(p, '[data-tool="fill"]', 400);
    const b = await p.locator('#cLine').boundingBox();
    const cols = await p.$$eval('#tools .pal .sw', e => e.map(x => x.dataset.col)).catch(() => []);
    const pts = [[.5,.52],[.44,.42],[.56,.42],[.5,.66],[.4,.6],[.6,.6],[.5,.32],[.38,.75],[.62,.75],[.3,.5],[.7,.5],[.5,.82]].map(([x, y]) => [.5 + (x - .5) * .8, .5 + (y - .5) * .8]);
    for (let i = 0; i < pts.length; i++) {
      if (cols.length) await p.click(`#tools .pal .sw[data-col="${cols[(i * 5 + 2) % cols.length]}"]`).catch(() => {});
      await p.mouse.click(b.x + b.width * pts[i][0], b.y + b.height * pts[i][1]); await W(520);
    }
    await W(1200);
  }],
  // Простір 3D: свій контур → 3D (зірка, серце), повзунки висоти й закрутки, огляд мишею
  prostir3d: ['/prostir-3d/', async p => { await close(p);
    await click(p, '[data-sm="solid"]', 700); await click(p, '[data-out="star"]', 900);
    await slide(p, '#fH', 10, 70, 16); await slide(p, '#fTw', 0, 90, 16);
    const b = await p.locator('#sp3').boundingBox(); const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    await drag(p, [[cx - 150, cy], [cx + 50, cy - 60], [cx + 250, cy - 90]], 40); await W(400);
    await slide(p, '#fTp', 100, 30, 14); await slide(p, '#fBu', 0, 60, 14);
    await drag(p, [[cx + 200, cy], [cx - 50, cy + 40], [cx - 250, cy + 30]], 40); await W(1500);
  }],
  // ГраМайстерня: катапульта — запуск симуляції
  fizlab: ['/seredovyshcha/fizlab/', async p => { await close(p);
    await click(p, '#go', 4500); await click(p, '#go', 4500);
  }],
  // ГраМайстерня: гра кодом — запуск і кілька натискань стрілок
  hralab: ['/seredovyshcha/hralab/', async p => { await close(p);
    await click(p, '#go', 1200);
    const hold = async (k, ms) => { const b = await p.locator(`[data-k="${k}"]`).first().boundingBox().catch(() => null); if (!b) return; await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await W(ms); await p.mouse.up(); await W(120); };
    for (const [k, ms] of [['right', 700], ['space', 200], ['right', 600], ['space', 200], ['right', 800], ['left', 300], ['space', 200], ['right', 900], ['space', 200], ['right', 700]]) await hold(k, ms);
    await W(1200);
  }],
  // ІсторіяЛаб: «▶ Грати» і кілька виборів в історії
  istoriialab: ['/seredovyshcha/istoriialab/', async p => { await close(p);
    await click(p, '#go', 1600);
    for (let i = 0; i < 4; i++) { const ch = p.locator('#out button, #play button, .ch button, .choice, [data-ch]').first(); if (await ch.count()) { await ch.click().catch(() => {}); } await W(1700); }
    await W(800);
  }],
  // КодСтудія: запуск прикладу коду
  kodstudiia: ['/seredovyshcha/kodstudiia/', async p => { await close(p);
    await click(p, '#go', 1800);
    await p.evaluate(() => __KS.setCode(`// 🎨 Анімація кодом: кола кружляють навколо сонця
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
`)); await W(1200);
    await click(p, '#go', 7000);
  }],
};
