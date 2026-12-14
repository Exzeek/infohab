// Вибіркові знімки: node tools/qa/shots.js <base> <outDir> <list.json>
// list: [{u, mode, sel?, n?, play?, click?}] — знімок екрана, кольори елемента sel (до 4 шт.), рамка елемента збільшено
const {chromium} = require('playwright'); const fs = require('fs');
const [,, BASE, OUT, LIST] = process.argv; fs.mkdirSync(OUT + '/shots', {recursive: true});
const MODES = {m375l: {w: 375, h: 760, m: true, d: false}, m375d: {w: 375, h: 760, m: true, d: true}, d1280l: {w: 1280, h: 800, m: false, d: false}, d1280d: {w: 1280, h: 800, m: false, d: true}};
const slug = s => s.replace(/^\/|\/$/g, '').replace(/[^a-zA-Z0-9.-]+/g, '_') || 'home';
(async () => {
  const br = await chromium.launch({args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']});
  const L = JSON.parse(fs.readFileSync(LIST)); const res = [];
  for (const it of L) {
    const M = MODES[it.mode]; const ctx = await br.newContext({viewport: {width: M.w, height: M.h}, isMobile: M.m, hasTouch: M.m, deviceScaleFactor: 2, colorScheme: M.d ? 'dark' : 'light'});
    await ctx.addInitScript(() => { try { localStorage.setItem('env-who', JSON.stringify({n: 'Петренко Іван', c: '5-Б'})) } catch (e) {} });
    await ctx.route(/goatcounter|gc\.zgo/, r => r.abort());
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push('JS: ' + e.message)); page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)) });
    const o = {u: it.u, mode: it.mode, tag: it.tag || ''};
    try {
      await page.goto(BASE + it.u, {waitUntil: 'load', timeout: 45000}); await page.waitForTimeout(it.wait || 2500);
      if (it.play) { await page.addScriptTag({path: __dirname + '/solver.js'}); }
      if (it.eval) { o.eval = await page.evaluate(it.eval).catch(e => 'ERR ' + e.message); await page.waitForTimeout(1500); }
      if (it.click) { for (const c of [].concat(it.click)) { await page.locator(c).first().click({timeout: 4000}).catch(e => errs.push('click ' + c + ': ' + e.message.slice(0, 80))); await page.waitForTimeout(900); } }
      if (it.scroll) { await page.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({block: 'center'}); else scrollTo(0, s === 'bottom' ? 1e7 : 0) }, it.scroll); await page.waitForTimeout(600); }
      const tg = slug(it.u) + '__' + it.mode + (it.tag ? '__' + it.tag : '');
      await page.screenshot({path: `${OUT}/shots/${tg}.png`, fullPage: !!it.full});
      if (it.sel) {
        o.els = await page.evaluate(s => [...document.querySelectorAll(s)].slice(0, 4).map(e => { const cs = getComputedStyle(e); let b = e, bg = 'transparent'; while (b) { const c = getComputedStyle(b); if (c.backgroundImage !== 'none') { bg = 'IMG:' + c.backgroundImage.slice(0, 120) + ' / ' + c.backgroundColor; break } if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor)) { bg = c.backgroundColor; break } b = b.parentElement } const r = e.getBoundingClientRect(); return {t: (e.innerText || '').slice(0, 40), color: cs.color, bg, op: cs.opacity, fs: cs.fontSize, fw: cs.fontWeight, r: [r.x, r.y, r.width, r.height].map(Math.round)} }), it.sel);
        const el = page.locator(it.sel).first(); if (await el.count()) { await el.scrollIntoViewIfNeeded().catch(() => {}); await el.screenshot({path: `${OUT}/shots/${tg}__el.png`}).catch(() => {}); }
      }
    } catch (e) { o.err = e.message.slice(0, 200) }
    o.errs = errs; res.push(o); await ctx.close();
  }
  fs.writeFileSync(OUT + '/shots.json', JSON.stringify(res, null, 1)); await br.close();
})();
