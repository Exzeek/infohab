// Демо-ролики 2D-середовищ (/seredovyshcha/*) для блоку «Спробуйте зараз»: підключено в demo_rec.js.
// Запис 1280×720 (h — інша висота), монтаж як у demo_rec.js, але кадр — робоча зона без панелі «Завдання»:
//   crop=940:529:0:96 (git — :150, klaviatura — :240; prezentatsiia — увесь кадр 1280:720),
//   прискорення = (тривалість − 2,9 с) / 9, постер — кадр на 70 % (poshta 45 %, klaviatura 30 %, prezentatsiia 60 %).
const W = ms => new Promise(r => setTimeout(r, ms));
const close = async p => { await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await W(400); };
const ty = async (p, s, d = 70) => { await p.keyboard.type(s, {delay: d}); };
const drag = async (p, pts, steps = 8) => { await p.mouse.move(pts[0][0], pts[0][1]); await p.mouse.down(); for (const [x, y] of pts.slice(1)) await p.mouse.move(x, y, {steps}); await p.mouse.up(); };
const UA = {}; [['йцукенгшщзхї', 'QWERTYUIOP[]'], ['фівапролджє', "ASDFGHJKL;'"], ['ячсмитьбю', 'ZXCVBNM,.']].forEach(([u, e]) => [...u].forEach((ch, i) => { const k = e[i]; UA[ch] = /[A-Z]/.test(k) ? 'Key' + k : ({'[': 'BracketLeft', ']': 'BracketRight', ';': 'Semicolon', "'": 'Quote', ',': 'Comma', '.': 'Period'})[k]; }));
module.exports = {
  bdzhilka: ['/seredovyshcha/bdzhilka/', async p => { await close(p);
    for (const d of ['R', 'R']) { await p.click(`[data-d="${d}"]`); await W(500); }
    await p.click('#run'); await W(3200);
    for (const d of ['R','R','R','R','R','D']) { await p.click(`[data-d="${d}"]`); await W(350); }
    await p.click('#run'); await W(5000);
  }],
  git: ['/seredovyshcha/git/', async p => { await close(p);
    for (const c of ['git init', 'git status', 'git add index.html', 'git commit -m "Головна сторінка"', 'git add .', 'git commit -m "Стилі й опис"', 'git log --oneline']) {
      await p.click('#cmd'); await ty(p, c, 60); await p.keyboard.press('Enter'); await W(1100); }
    await W(800);
  }],
  dokument: ['/seredovyshcha/dokument/', async p => { await close(p);
    await p.click('#page', {position: {x: 120, y: 70}}); await W(300);
    await ty(p, 'Мій клас — 5-Б'); await p.keyboard.press('Enter');
    await ty(p, 'У нашому класі 27 учнів. Ми любимо інформатику, походи й спільні свята.', 40); await W(400);
    const h = p.locator('#doc > *').first(); await h.click({clickCount: 3}); await W(300);
    await p.selectOption('#sStyle', {index: 2}); await W(700);
    await h.click(); await p.click('[data-c="justifyCenter"]'); await W(700);
    const t = p.locator('#doc > *').nth(1); const bb = await t.boundingBox();
    await p.mouse.dblclick(bb.x + 380, bb.y + bb.height / 2); await W(400); await p.click('[data-c="bold"]'); await W(400);
    await p.click('#bFore'); await W(400); await p.mouse.click(bb.x + 600, bb.y + bb.height / 2); await W(1500);
  }],
  kibershchyt: ['/seredovyshcha/kibershchyt/', async p => { await close(p);
    for (const f of ['urlx', 'lure', 'pass']) { await p.click(`.f[data-f="${f}"]`); await W(900); }
    await p.click('.vt'); await W(2200);
    await p.click('[data-i="1"]'); await W(1500);
    for (let k = 0; k < 3; k++) { const f = p.locator('#screen .f:not(.on):not(.got)').first(); if (!(await f.count())) break; await f.click().catch(() => {}); await W(800); }
    await p.click('.vt'); await W(2000);
  }],
  klaviatura: ['/seredovyshcha/klaviatura/', async p => { await close(p);
    for (const k of ['Space', 'Enter', 'Backspace', 'Shift', 'KeyF', 'KeyJ', 'Tab', 'Digit1', 'Escape']) { await p.keyboard.press(k); await W(700); }
    await p.click('#tFing'); await W(1500);
    await p.click('[data-k="bal2"]'); await W(1200);
    for (let i = 0; i < 10; i++) { await W(700); const t = await p.evaluate(() => { const b = [...document.querySelectorAll('#sg .bal')].sort((a, c) => parseFloat(c.style.bottom) - parseFloat(a.style.bottom))[0]; return b ? b.querySelector('.r').textContent.trim() : ''; }); const c = UA[t.toLowerCase()]; if (c) await p.keyboard.press(c); }
  }, {w: 1280, h: 800}],
  maliuvalka: ['/seredovyshcha/maliuvalka/', async p => { await close(p);
    const c = await p.$('#cv'); const b = await c.boundingBox(); const X = f => b.x + b.width * f, Y = f => b.y + b.height * f;
    const col = async v => { const s = await p.$$('#pal button'); if (s[v]) await s[v].click(); await W(200); };
    await p.click('[data-s="28"]'); await col(6);
    await drag(p, [[X(.05), Y(.85)], [X(.3), Y(.8)], [X(.55), Y(.88)], [X(.95), Y(.82)]], 12);
    await col(3); await p.click('[data-t="shape"]'); await W(400);
    await drag(p, [[X(.3), Y(.4)], [X(.55), Y(.78)]], 10);
    await col(2); await p.click('[data-t="line"]'); await W(300);
    await drag(p, [[X(.27), Y(.42)], [X(.425), Y(.18)]], 8); await drag(p, [[X(.425), Y(.18)], [X(.58), Y(.42)]], 8);
    await col(4); await p.click('[data-t="paint"]'); await p.click('[data-s="12"]');
    const pts = []; for (let a = 0; a <= 6.4; a += .35) pts.push([X(.82) + Math.cos(a) * 40, Y(.22) + Math.sin(a) * 40]); await drag(p, pts, 2);
    await p.click('[data-t="fill"]'); await p.mouse.click(X(.82), Y(.22)); await W(400);
    await p.click('[data-t="stamp"]'); await W(400); await p.mouse.click(X(.15), Y(.7)); await W(300); await p.mouse.click(X(.7), Y(.72)); await W(1200);
  }],
  myshka: ['/seredovyshcha/myshka-klaviatura/', async p => { await close(p);
    for (let i = 0; i < 10; i++) { const f = p.locator('#area .bub').first(); if (!(await f.count())) break; await f.click({force: true, timeout: 2000}).catch(() => {}); await W(600); }
    await W(1500); for (let i = 0; i < 5; i++) { const g = p.locator('#area .box:not([data-o])').first(); if (!(await g.count())) break; await g.dblclick({force: true, timeout: 2000}).catch(() => {}); await W(700); }
    await W(1200);
  }],
  pk: ['/seredovyshcha/pk/', async p => { await close(p);
    await p.dblclick('[data-app="notepad"]'); await W(1000); await p.click('#wins textarea'); await p.keyboard.type('Привіт! Це мій перший текст.', {delay: 60}); await W(800);
    await p.locator('#wins button:has-text("—")').first().click().catch(() => {}); await W(800);
    await p.dblclick('[data-app="browser"]'); await W(1500);
    await p.click('#wins input[placeholder*="дельфін"]'); await ty(p, 'дельфіни', 90); await W(300);
    await p.locator('#wins button:has-text("Знайти")').first().click(); await W(2500);
  }],
  poshta: ['/seredovyshcha/poshta/', async p => { await close(p);
    const it = await p.$$('#lst > *'); if (it[0]) await it[0].click(); await W(1800);
    await p.click('#bNew'); await W(800);
    const v = p.locator('#view'); const inp = v.locator('input:visible');
    await inp.nth(0).click(); await ty(p, 'olena.k@shkola.ua', 45); await W(300);
    await inp.nth(2).click(); await ty(p, 'Привіт!', 60); await W(300);
    await v.locator('textarea').first().click(); await ty(p, 'Добрий день! Надсилаю домашнє завдання. Гарного дня!', 40);
    await W(600); await v.locator('button:has-text("Надіслати")').first().click(); await W(1200);
    await p.locator('#fold >> text=Надіслані').first().click().catch(() => {});
    await W(1500);
  }],
  prezentatsiia: ['/seredovyshcha/prezentatsiia/', async p => { await close(p);
    await p.dblclick('#slide [data-id="e2"]'); await W(300); await ty(p, 'Наш шкільний город', 60);
    await p.dblclick('#slide [data-id="e3"]'); await W(300); await ty(p, 'Проєкт 6-А класу', 60);
    await p.selectOption('#tTheme', {index: 3}); await W(900);
    await p.click('#bAdd'); await W(900); await p.locator('#slide .el.ph').first().dblclick(); await W(300); await ty(p, 'Урожай за тиждень', 60); await p.click('#iChart'); await W(1200); await p.locator('button:has-text("Вставити"):visible').first().click(); await W(1200); await p.click('#bShow'); await W(2500);
  }, {}],
  providnyk: ['/seredovyshcha/providnyk/', async p => { await close(p);
    const t = n => p.locator('#files >> text=' + n).first();
    await t('кіт').click(); await W(400); await t('сонечко').click({modifiers: ['Control']}); await W(400); await t('ялинка').click({modifiers: ['Control']}); await W(700);
    await p.click('#bCut'); await W(800); await p.locator('#tree >> text=Малюнки').first().click(); await W(900);
    await p.click('#bPaste'); await W(1400); await p.locator('#tree >> text=Робочий стіл').first().click(); await W(800);
    await p.click('#bNew'); await W(700); await ty(p, 'Музика', 80); await p.keyboard.press('Enter'); await W(1500);
  }],
  rozum: ['/seredovyshcha/rozum/', async p => { await close(p);
    await p.click('#add'); await W(900); await p.click('#run'); await W(2500);
    for (let h = 0; h <= 95; h += 3) { await p.evaluate(v => { const r = document.querySelector('#hr'); r.value = v; r.dispatchEvent(new Event('input', {bubbles: true})); }, h); await W(110); }
    await W(800);
  }],
  sortuvannia: ['/seredovyshcha/sortuvannia/', async p => { await close(p);
    for (let i = 0; i < 16; i++) { const v = await p.evaluate(() => [...document.querySelectorAll('#bars .bar.cmp')].map(b => parseFloat(b.innerText)));
      if (v.length < 2) break; await p.click(v[0] > v[1] ? '#bSw' : '#bNx'); await W(650); }
    await W(1200);
  }],
  vektor: ['/seredovyshcha/vektor/', async p => { await (async (p, list, pick) => { await close(p);
    const cb = await (await p.$('#eCan')).boundingBox(); const cx = cb.x + cb.width / 2, cy = cb.y + cb.height / 2;
    for (const [t, fx, fy] of list) { await p.click(`[data-tool="${t}"]`); await W(600);
      if (t === 'img') { await p.locator(`text=${pick}`).last().click(); await W(600); }
      await drag(p, [[cx, cy], [cb.x + cb.width * fx, cb.y + cb.height * fy]], 14); await W(500); }
    await p.mouse.click(cb.x + 4, cb.y + 4); await W(300);
  })(p, [['rect', .3, .3], ['ellipse', .7, .3], ['star', .3, .7], ['tri', .7, .7], ['text', .5, .5]]);
    await p.click('[data-k="pbg"][data-v="#ffd43b"]').catch(() => {}); await W(1500); }],
  dyzain: ['/seredovyshcha/dyzain/', async p => { await (async (p, list, pick) => { await close(p);
    const cb = await (await p.$('#eCan')).boundingBox(); const cx = cb.x + cb.width / 2, cy = cb.y + cb.height / 2;
    for (const [t, fx, fy] of list) { await p.click(`[data-tool="${t}"]`); await W(600);
      if (t === 'img') { await p.locator(`text=${pick}`).last().click(); await W(600); }
      await drag(p, [[cx, cy], [cb.x + cb.width * fx, cb.y + cb.height * fy]], 14); await W(500); }
    await p.mouse.click(cb.x + 4, cb.y + 4); await W(300);
  })(p, [['rect', .5, .15], ['img', .3, .5, ], ['star', .7, .5], ['text', .5, .8]], 'Сонце');
    await p.click('[data-k="pbg"][data-v="#1c7ed6"]').catch(() => {}); await W(1500); }],
  zalizo: ['/seredovyshcha/zalizo/', async p => { await close(p);
    for (const [pt, sl] of [['r5', 'cpu'], ['box', 'cpu'], ['d5_8', 'A2'], ['ssd', 'sata1'], ['p450', 'psu']]) {
      await p.click(`.part[data-p="${pt}"]`); await W(600); await p.click(`#board [data-s="${sl}"]`, {force: true}); await W(900); }
    await p.click('#bPow'); await W(1200); await p.evaluate(() => window.scrollTo({top: 330, behavior: 'smooth'})); await W(3000);
  }, {w: 1280, h: 1000}],
  merezha: ['/seredovyshcha/merezha/', async p => { await close(p);
    const dev = async (id, re) => { await p.click(`[data-id="${id}"]`, {force: true}); await W(700);
      const b = p.locator('#insp button').filter({hasText: re}).first(); if (await b.count()) { await b.click(); await W(1000); } };
    await dev('router', /WAN|оптик/i); await dev('pc', /Кабель/); await dev('printer', /Кабель/); await dev('tv', /Кабель/); await dev('laptop', /Wi|Кабель/);
    await p.evaluate(() => window.scrollTo({top: 300, behavior: 'smooth'})); await W(800);
    for (const c of ['ping google.com', 'devices']) { await p.click(`[data-c="${c}"]`); await W(1500); }
  }, {w: 1280, h: 1000}],
};
