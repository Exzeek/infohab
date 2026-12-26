// Ігри в сітці «Спробуйте зараз» + місто класу і «Стежка Піксика»
const close = p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
const poch = async (p, real) => { const b = p.locator('button').filter({hasText: /^\s*(Почати|▶?\s*Почати місію|Поїхали)/}).locator('visible=true').last(); if (await b.count()) { await b.click(); await real(900) } };
module.exports = {
  infodvobii: {u: '/infodvobii/', load: 3000, cur: false, post: .5, crf: 30,
    pre: async (p, real) => { await p.evaluate(() => { const i = document.querySelectorAll('input[placeholder*="гравця"]'); [['Тарас', 0], ['Оля', 1]].forEach(([n, k]) => { if (i[k]) { i[k].value = n; i[k].dispatchEvent(new Event('input', {bubbles: true})); i[k].dispatchEvent(new Event('change', {bubbles: true})) } }) });
      await p.locator('button').filter({hasText: /До бою|Почати бій|Старт/}).first().click(); await real(1200) },
    act: async r => { for (let i = 0; i < 400 && await r.ev(() => __dv.S.st !== 'fight'); i++) await r.skip(80);
      for (const w of [0, 1, 0, 0, 1, 0]) { await r.W(650); await r.ev(w => __dv.answer(w, true), w); await r.W(850) } await r.W(900) }},
  rybalka: {u: '/rybalka/?k=3', load: 4000, cut: 7.6, post: .75, crf: 30, cur: false,
    pre: async (p, real) => { await p.click('[data-m="1"]'); await real(1500) },
    act: async (r, p) => { const tg = async () => { for (let i = 0; i < 60; i++) { if (((await p.textContent('#tgt')) || '').trim() && await p.isVisible('#tgt')) break; await r.W(80) } const t = (await p.textContent('#tgt')).trim(); await p.focus('#mob'); for (const c of t) { await p.keyboard.insertText(c); await r.W(130) } };
      await r.W(500); await p.keyboard.press('Space'); await r.W(2000); await tg(); await r.W(1000); await tg(); await r.W(4500) }},
  ferma: {u: '/ferma/?k=6', load: 4000, post: .8, crf: 30,
    pre: async (p, real) => { await p.click('[data-a=free]'); await real(1500); await poch(p, real); const k = await p.evaluate(() => { const s = __ferma.st, K = ['goroh', 'red', 'sonia', 'bur', 'kinza', 'rukola']; return JSON.stringify(s.trays[0]) + Object.keys(__ferma) }); if (process.env.V) console.log(k);
      for (const [i, n] of [[0, 'Горох'], [1, 'Редиска'], [2, 'Соняшник'], [3, 'Редиска'], [4, 'Горох'], [5, 'Редиска']]) { await p.evaluate(i => document.querySelector(`[data-tray="${i}"]`).click(), i); await real(250); await p.evaluate(n => { const b = [...document.querySelectorAll('button')].filter(b => b.offsetWidth && new RegExp(n).test(b.textContent) && !b.dataset.tray); (b[0] || {click() {}}).click() }, n); await real(300) } await p.evaluate(() => { __ferma.st.trays.forEach((t, i) => { t.g = .3 + i % 3 * .06; t.m = 70 }); let e = document.querySelector('[data-a=waterdry]'); while (e = e.parentElement) e.scrollTop = 0 }); await real(700) },
    act: async (r, p) => { for (let d = 0; d < 5; d++) { await r.ev(() => __ferma.st.trays.forEach(t => { t.m = Math.max(t.m, 58); t.h = 100 })); if (await p.isEnabled('[data-a=waterdry]').catch(() => 0)) await r.tap('[data-a=waterdry]', 260, 60); for (let i = 0; i < 40 && await p.isDisabled('#nx'); i++) await r.W(80); await r.tap('#nx', 260, 900) } await r.W(900) }},
  fortetsia: {u: '/fortetsia/?k=6', load: 4000, post: .4, crf: 30,
    pre: async (p, real) => { await p.click('[data-a=mis]'); await real(1200); await poch(p, real) },
    act: async (r, p) => { for (let i = 0; i < 3; i++) { for (let k = 0; k < 60 && !(await p.isVisible('.bLook').catch(() => 0)); k++) await r.W(80); await r.W(300); await r.tap('.bLook', 350, 900).catch(() => {});
      const no = await r.ev(() => /підозр|фішинг|не справж|підробл|шахра|\.ru|-gov|bank-|ua-|\.exe|\.click|\.shop|\.xyz|приз|виграл|терміново/i.test([...document.querySelectorAll('.bLook')].map(b => b.closest('div').parentElement.innerText).join(' '))); await r.tap(no ? '.bNo' : '.bOk', 350, 1300).catch(() => {}); const d = p.locator('button:has-text("Далі")').locator('visible=true').first(); if (await d.count()) await r.tap(d, 300, 500) } }},
  kosmos: {u: '/kosmos/?k=3', load: 4000, post: .5, crf: 30,
    pre: async (p, real) => { await p.click('[data-a=mis]'); await real(1200); await poch(p, real) },
    act: async (r, p) => { await r.tap('.blk:has-text("вперед")', 400, 350); const n = p.locator('.num[data-id]').last(); if (await n.count()) { await r.tap(n, 300, 250); const s = p.locator('button:text-is("7")').locator('visible=true').last(); if (await s.count()) await r.tap(s, 300, 300) } await r.tap('#go', 350, 100); await r.W(6000) }},
  hramaisternia: {u: '/hramaisternia/', w: 1280, h: 900, load: 3500, crop: [0, 178, 1280], post: .7,
    pre: async (p, real) => { await p.selectOption('#tpl', 'empty'); await real(500); await p.evaluate(() => { const q = (t, c) => { document.querySelector(`#tools .tool[data-t="${t}"]`).click(); c.forEach(i => document.querySelector(`#grid .cell[data-i="${i}"]`).click()) }; q('#', [16, 26, 36, 46]); q('^', [33]) }); await real(500) },
    act: async (r, p) => { const paint = async (t, c) => { await r.tap(`#tools .tool[data-t="${t}"]`, 280, 60); for (const i of c) await r.tap(`#grid .cell[data-i="${i}"]`, 160, 20) };
      await paint('#', [61, 62, 63, 66, 67]); await paint('c', [84, 54, 58]); await r.tap('#bPlay', 350, 700); await p.keyboard.press('Enter'); r.hide = 1; await r.W(300);
      for (const k of 'RRRUUURRRRUUUU') await r.key({R: 'ArrowRight', U: 'ArrowUp'}[k], 260); await r.W(1300) }},
  misto: {u: '/misto/?k=6', load: 4000, crop: [37, 124, 756], post: .55, crf: 30,
    act: async (r, p) => { await r.W(400); await r.tap('#dm', 450, 200); r.hide = 1; await r.W(9500) }},
  // друга справа першого дня: скласти ракету з деталей
  stezhka: {u: '/stezhka/', load: 2500, post: .62, init: () => { try { localStorage.setItem('stezhka', JSON.stringify({d: 0, n: 1, dn: []})) } catch (e) {} },
    act: async (r, p) => { await r.W(200); await r.tap('.pl', 350, 500); await r.tap('.nd[data-i="1"]', 350, 700);
      for (let i = 0; i < 6; i++) { const k = await r.ev(() => (document.querySelector('#ar .b') || {dataset: {}}).dataset.p); if (!k) break; await r.drag([await r.at('#ar .b'), await r.at(`[data-s="${k}"]`)], 480); await r.W(330) } r.hide = 1; await r.W(2600) }},
};
