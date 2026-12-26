// Офіс, комп'ютер, безпека: сценарії показують дію учня і те, що з неї вийшло
const close = p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
const E = '/seredovyshcha/', pre = async p => { await close(p) };
module.exports = {
  // журнал оцінок уже набрано: формула середнього, протягнути вниз, діаграма
  tablytsi: {u: E + 'tablytsi/', h: 720, crop: [0, 106, 940], post: .97,
    pre: async (p, real) => { await close(p); const put = async (a, v) => { await p.click('#c_' + a); await p.fill('#fx', v); await p.press('#fx', 'Enter'); };
      const T = [['Учень', 'Укр', 'Мат', 'Інф', 'Середній'], ['Оля', 10, 11, 12], ['Петро', 8, 9, 11], ['Ніна', 12, 10, 12], ['Іван', 7, 9, 10], ['Софія', 11, 12, 11]];
      for (let r = 0; r < T.length; r++) for (let c = 0; c < T[r].length; c++) await put('ABCDE'[c] + (r + 1), '' + T[r][c]); await real(200); await p.evaluate(() => { document.activeElement.blur(); document.getElementById('c_E2').scrollIntoView({block: 'center'}); let e = document.getElementById('c_A1'); while (e = e.parentElement) if (e.scrollTop) e.scrollTop = 0; scrollTo(0, 0) }); await p.click('#c_E2'); await real(150); await p.evaluate(() => { let e = document.getElementById('c_A1'); while (e = e.parentElement) if (e.scrollTop) e.scrollTop = 0 }) },
    act: async (r, p) => { await r.cam(0, 232, 640, 500); for (let i = 2; i <= 6; i++) { if (i > 2) await r.tap('#c_E' + i, 180, 60); await p.click('#fx'); if (i === 2) await r.type('=ROUND(AVERAGE(B2:D2),1)', 50); else await p.fill('#fx', `=ROUND(AVERAGE(B${i}:D${i}),1)`); await r.key('Enter', i === 2 ? 450 : 130) }
      await r.cam(0, 106, 940, 500); await r.tap('[data-t=ins]', 350, 150); await r.tap('#bChart', 300, 350); await p.fill('#cLab', 'A2:A6'); await p.fill('#cVal', 'E2:E6'); await r.tap('#cTitle', 250, 80); await r.type('Середній бал', 50); await r.tap('button:has-text("Побудувати")', 350, 300); r.hide = 1; await r.W(1500) }},
  dokument: {u: E + 'dokument/', crop: [0, 106, 940], post: .96, h: 900,
    pre, act: async (r, p) => { await r.tap('#page', 350, 100, .3, .08); await r.type('Мій клас — 5-Б', 45); await p.keyboard.press('Enter'); await r.type('У нас 27 учнів. Любимо інформатику, походи й свята.', 24);
      const h = p.locator('#doc > *').first(); await h.click({clickCount: 3}); await r.W(150); await r.mv(...await r.at('#sStyle'), 300); await p.selectOption('#sStyle', {index: 2}); await r.W(350); await r.tap('[data-c="justifyCenter"]', 280, 300);
      await p.locator('#doc > *').nth(1).click(); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await r.tap('button:text-is("Вставлення")', 300, 150); await r.tap('#bTable', 250, 400); const b = p.locator('dialog[open] button, .dlg button').filter({hasText: /Вставити|Створити|Гаразд/}).locator('visible=true').first(); if (await b.count()) await r.tap(b, 300, 400);
      const td = p.locator('#doc td'); const W = ['День', 'Гурток', 'Час', 'Понеділок', 'Роботи', '15:00', 'Середа', 'Шахи', '16:00']; for (let i = 0; i < Math.min(W.length, await td.count()); i++) { await td.nth(i).click(); await p.keyboard.type(W[i]); await r.W(150) } r.hide = 1; await r.W(1300) }},
  prezentatsiia: {u: E + 'prezentatsiia/', crop: [0, 106, 940], post: .95, h: 960,
    pre: async (p, real) => { await close(p) },
    act: async (r, p) => { const ed = async (s, t, d) => { const [x, y] = await r.at(s); await r.mv(x, y, 260); await p.mouse.dblclick(x, y); await r.W(120); await r.type(t, d) };
      await ed('#slide [data-id="e2"]', 'Наш шкільний город', 40); await ed('#slide [data-id="e3"]', 'Проєкт 6-А класу', 34); await r.mv(...await r.at('#tTheme'), 300); await p.selectOption('#tTheme', {index: 3}); await r.W(700);
      await r.tap('#bAdd', 300, 350); await ed('#slide .el.ph', 'Урожай за тиждень', 34);
      const l = p.locator('#slide .el.ph').last(); if (await l.count()) { await l.click(); await p.keyboard.press('Escape'); await l.click().catch(() => {}); await p.keyboard.press('Delete'); await r.W(150) }
      await r.tap('#iChart', 300, 400); await r.tap('button:has-text("Вставити")', 350, 400); r.hide = 1; const b = await p.locator('#slide').boundingBox(); await r.cam(b.x - 12, b.y - 10, b.width + 24, 700); await r.W(1500) }},
  pk: {u: E + 'pk/', crop: [8, 70, 924], post: .55,
    pre, act: async (r, p) => { const dbl = async s => { const [x, y] = await r.at(s); await r.mv(x, y, 380); r.down = 1; await r.frame(); r.down = 0; await p.mouse.dblclick(x, y); await r.W(600) };
      await dbl('[data-app="notepad"]'); await r.tap('#wins textarea', 300, 80); await r.type('Привіт! Це мій перший текст.', 38); await r.W(250); await r.tap(p.locator('#wins button:has-text("—")').first(), 300, 450);
      await dbl('[data-app="browser"]'); await r.tap('#wins input[placeholder*="дельфін"]', 300, 80); await r.type('дельфіни', 60); await r.tap(p.locator('#wins button:has-text("Знайти")').first(), 300, 1700) }},
  klaviatura: {u: E + 'klaviatura/', w: 1280, h: 900, css: '#lvbar{display:none!important}#sg{height:250px!important;min-height:0!important}', crop: [0, 112, 940], post: .5,
    pre: async (p, real) => { await close(p); await p.evaluate(() => load('bal2')); await real(4200) },
    act: async (r, p) => { while (r.n < 215) { const c = await r.ev(() => { const g = document.querySelector('#sg').getBoundingClientRect().bottom; return hiNow && [...document.querySelectorAll('.bal:not(.pop)')].some(b => b.getBoundingClientRect().bottom < g - 24) ? codeFor(hiNow).c : '' }); if (c) await r.tap(`#kbw [data-c="${c}"]`, 330, 420).catch(() => {}); else await r.W(84) } await r.W(400) }},
  myshka: {u: E + 'myshka-klaviatura/', crop: [14, 116, 912], post: .25,
    pre, act: async (r, p) => { const go = async (s, dbl, n) => { for (let i = 0; i < n; i++) { const l = p.locator(s).first(); if (!(await l.count())) break; const b = await l.boundingBox().catch(() => 0); if (!b) break; await r.mv(b.x + b.width / 2, b.y + b.height / 2, 330); const q = await l.boundingBox().catch(() => 0) || b; r.x = q.x + q.width / 2; r.y = q.y + q.height / 2; r.down = 1; await r.frame(); dbl ? await p.mouse.dblclick(r.x, r.y) : await p.mouse.click(r.x, r.y); r.down = 0; await r.W(260) } };
      await go('#area .bub', 0, 9); await r.W(900); await go('#area .box:not([data-o])', 1, 6); await r.W(1000) }},
  bdzhilka: {u: E + 'bdzhilka/?set=', crop: [0, 100, 940], cut: 7, post: .92,
    pre: async (p, real) => { await close(p); await p.locator('.lv button, button:text-is("2"), [data-l="1"]').first().click().catch(() => {}); await real(500) },
    act: async (r, p) => { await r.W(300); for (const d of 'RRRRRD') await r.tap(`[data-d="${d}"]`, 200, 60); await r.tap('#run', 300, 100); r.hide = 1; await r.W(5200); }},
  providnyk: {u: E + 'providnyk/', crop: [0, 64, 940], post: .9,
    pre, act: async (r, p) => { const t = n => p.locator('#files >> text=' + n).first(), pt = async n => { const b = await t(n).boundingBox(); return [b.x + b.width / 2, b.y - 26] };
      await r.tap(await pt('кіт'), 380, 100); await p.keyboard.down('Control'); await r.tap(await pt('сонечко'), 300, 100); await r.tap(await pt('ялинка'), 300, 150); await p.keyboard.up('Control');
      await r.tap('#bCut', 300, 250); await r.tap(p.locator('#tree >> text=Малюнки').first(), 300, 350); await r.tap('#bPaste', 300, 700); await r.tap(p.locator('#tree >> text=Робочий стіл').first(), 300, 350); await r.tap('#bNew', 300, 250); await r.type('Музика', 70); await r.key('Enter', 900) }},
  poshta: {u: E + 'poshta/', crop: [0, 106, 940], post: .55,
    pre, act: async (r, p) => { await r.tap(p.locator('#lst > *').nth(2), 380, 1500); await r.tap('#bNew', 350, 400); const v = p.locator('#view'), I = v.locator('input:visible'); await r.tap(I.nth(0), 250, 60); await r.type('olena.k@shkola.ua', 28); await r.tap(I.nth(2), 200, 60); await r.type('Привіт!', 45); await r.tap(v.locator('textarea').first(), 200, 60); await r.type('Добрий день! Надсилаю домашнє завдання.', 28); await r.W(200); await r.tap(v.locator('button:has-text("Надіслати")').first(), 300, 1500) }},
  kibershchyt: {u: E + 'kibershchyt/', crop: [0, 100, 940], post: .75,
    pre, act: async (r, p) => { await r.W(300); for (const f of ['urlx', 'lure', 'pass']) await r.tap(`.f[data-f="${f}"]`, 380, 420); await r.tap(p.locator('button:has-text("Шахрайство")').first(), 350, 1700); await r.tap('[data-i="1"]', 350, 600); for (let k = 0; k < 2; k++) { const f = p.locator('#screen .f:not(.on):not(.got)').first(); if (await f.count()) await r.tap(f, 300, 350) } await r.tap(p.locator('button:has-text("Шахрайство")').first(), 350, 1500) }},
};
