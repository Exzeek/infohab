// QA-прохід уроків urokinfo на живому сайті: скріншоти 400px/світла і 1280px/темна, помилки консолі, контраст відгуків, відео.
const {chromium} = require('playwright');
const fs = require('fs');
const B = 'https://urokinfo.com.ua';
const OUT = process.argv[2] || 'qa-out';
const W = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(OUT, {recursive: true});
const SOLVER = fs.readFileSync(__dirname + '/solver.js', 'utf8');
const ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'];

const LESSONS = [
  ['g6-01q', '/a/64SZxGV7eRipMZJuDjTJNj/', 'Квест «Справа про зниклу презентацію» 6 кл (код 6132)'],
  ['g6-01q-index', '/a/64SZxGV7eRipMZJuDjTJNj/index.html', 'той самий квест через /index.html'],
  ['g6-15q', '/a/Jq8sRzY3mKcW5vT2nXe7Pd/', 'Квест «ШІ-детективи» 6 кл (код 6133)'],
  ['scratch5', '/a/Lt545dW26fMfAtE77xn2Zw/', 'Цикли в Scratch 5 кл (бонус-картка)'],
  ['umovy8', '/a/Np4ecwgvB8Y8UhuvHeDwjB/', 'Умови 8 кл (бонус, CodeMirror)'],
  ['shemy57', '/a/HmaTwnuhJTRWrvV7fWCK9H/', 'Майстерня блок-схем 5–7 (Mermaid)'],
  ['k2101', '/2101/', '2 клас, код 2101'],
  ['k4104', '/4104/', '4 клас, код 4104'],
  ['k9102', '/9102/', '9 клас, код 9102'],
];
const ENVS = [
  ['mult-m2', '/seredovyshcha/multstudiia/?set=m2', 'МультСтудія, набір 2156 (m2)'],
  ['kosmos', '/kosmos/', 'Космодиспетчер'],
  ['pult', '/pult/', 'Пульт уроку'],
  ['home-code', '/', 'Головна: вхід за кодом 6132'],
];
const MODES = [
  {id: 'm400', viewport: {width: 400, height: 860}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'light'},
  {id: 'd1280', viewport: {width: 1280, height: 800}, deviceScaleFactor: 1, colorScheme: 'dark'},
];

// у сторінці: повний прохід уроку (розминка → картки → вправи → місія → результат)
async function fullRun(page, delay, pretty) {
  await page.addScriptTag({content: SOLVER});
  return page.evaluate(async ({delay, pretty}) => {
    const W = ms => new Promise(r => setTimeout(r, ms));
    const q = window.__qa; const log = [];
    const sv = el => { if (pretty && el && el.scrollIntoView) el.scrollIntoView({block: 'center'}); };
    const opt = {delay, onClick: async el => { sv(el); await W(pretty ? 120 : 0); el.click(); },
      onType: async (inp, v) => { sv(inp); inp.focus(); inp.value = ''; for (const ch of v) { inp.value += ch; inp.dispatchEvent(new Event('input', {bubbles: true})); if (pretty) await W(60); } },
      onSelect: async (s, v) => { sv(s); s.value = v; s.dispatchEvent(new Event('change', {bubbles: true})); }};
    const tab = async t => { const b = document.querySelector('nav.tabs [data-t="' + t + '"]'); if (!b) return false; b.click(); scrollTo(0, 0); await W(pretty ? 700 : 250); return true; };
    if (!window.L) return {err: 'немає window.L'};
    for (const t of ['warm', 'cards', 'ex']) {
      if (!await tab(t)) { log.push(t + ': немає вкладки'); continue; }
      const p = document.getElementById('p-' + t); if (!p) continue;
      if (t === 'cards') { const fc = [...p.querySelectorAll('.fc')]; for (const c of fc.slice(0, pretty ? 4 : 99)) await opt.onClick(c), await W(pretty ? 250 : 20); log.push('cards ' + fc.length); continue; }
      const res = []; for (const c of p.querySelectorAll('.card')) { if (!c.querySelector('.q')) continue; try { res.push(await q.solveCard(c, opt)); } catch (e) { res.push('ERR ' + e.message); } if (pretty) await W(350); }
      log.push(t + ': ' + res.join(','));
    }
    let stages = [];
    if (await tab('mission')) {
      for (let i = 0; i < 14; i++) { const c = q.curStage(); if (!c || c.dataset.qaDone) break; let r; try { r = await q.solveStage(c, opt); } catch (e) { r = 'ERR ' + e.message; } stages.push(r); if (/^stage\?|ERR/.test(r)) break; await W(pretty ? 900 : 400); }
      log.push('mission: ' + stages.join(','));
    }
    await tab('res'); await W(600);
    const pr = document.getElementById('p-res');
    const fb = [...document.querySelectorAll('[aria-live]')].map(x => x.textContent.trim()).filter(Boolean);
    const bad = fb.filter(t => /Не зовсім|Ще раз|Помилка|Неправ|Спробуй/i.test(t)).slice(0, 6);
    return {log, stages, bad, hud: ['hudEx', 'hudXp', 'hudGrade'].map(i => (document.getElementById(i) || {}).textContent).join(' | '),
      res: pr ? pr.innerText.replace(/\s+/g, ' ').slice(0, 600) : '(немає вкладки результату)'};
  }, {delay, pretty});
}

// мінімальний контраст тексту відгуків/результату (WCAG)
async function contrast(page) {
  return page.evaluate(() => {
    const lum = c => { const m = c.match(/[\d.]+/g); if (!m) return null; const a = m.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return [.2126 * a[0] + .7152 * a[1] + .0722 * a[2], m[3] == null ? 1 : +m[3]]; };
    const bg = el => { while (el && el.nodeType === 1) { const c = getComputedStyle(el).backgroundColor; const l = lum(c); if (l && l[1] > .5) return l[0]; el = el.parentElement; } return lum(getComputedStyle(document.body).backgroundColor)[0]; };
    const sel = '#p-res *, [aria-live], .fb, .ok, .bad, .reward, .fin, .res-card';
    const out = [];
    for (const el of document.querySelectorAll(sel)) { if (!el.offsetParent || !el.childNodes.length) continue; const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!own) continue;
      const f = lum(getComputedStyle(el).color); if (!f) continue; const b = bg(el); const r = (Math.max(f[0], b) + .05) / (Math.min(f[0], b) + .05);
      out.push([+r.toFixed(2), el.textContent.trim().slice(0, 50), getComputedStyle(el).fontSize]); }
    out.sort((a, b) => a[0] - b[0]); return out.slice(0, 4);
  });
}

async function newPage(browser, mode, video) {
  const ctx = await browser.newContext(Object.assign({locale: 'uk-UA', recordVideo: video}, mode));
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
  page.on('response', async r => { if (r.request().resourceType() === 'document' && /urokinfo/.test(r.url())) { try { const b = await r.body(); errs.push(`doc ${r.status()} ${b.length}B ${r.url().replace(B, '')} age=${r.headers()['age']} cache=${r.headers()['x-cache']}`); } catch (e) {} } });
  page.on('requestfailed', r => { if (/urokinfo/.test(r.url())) errs.push('requestfailed: ' + r.url().slice(0, 120) + ' ' + (r.failure() || {}).errorText); });
  return {ctx, page, errs};
}

async function checks(browser) {
  const report = [];
  for (const mode of MODES) for (const [id, path, title] of [...LESSONS, ...ENVS]) {
    const {ctx, page, errs} = await newPage(browser, mode); const r = {id, mode: mode.id, title, path};
    try {
      const resp = await page.goto(B + path, {waitUntil: 'load', timeout: 45000}); await W(2500);
      r.status = resp && resp.status(); r.url = page.url(); r.htmlLen = (await page.content()).length; r.titleTag = await page.title();
      await page.screenshot({path: `${OUT}/${id}-${mode.id}-0.png`});
      if (LESSONS.find(l => l[0] === id)) {
        const t = await Promise.race([fullRun(page, 60, false), W(150000).then(() => ({err: 'timeout'}))]); Object.assign(r, t);
        r.contrast = await contrast(page);
        await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({path: `${OUT}/${id}-${mode.id}-res.png`});
        await page.screenshot({path: `${OUT}/${id}-${mode.id}-res-full.png`, fullPage: true});
      } else if (id === 'kosmos') {
        const st = page.getByRole('button', {name: /Почати місію/}); if (await st.count()) { await st.first().click(); await W(1200); }
        await page.screenshot({path: `${OUT}/${id}-${mode.id}-start.png`});
        r.nogl = await page.evaluate(() => { const n = document.getElementById('nogl'); return n ? !n.hidden && getComputedStyle(n).display !== 'none' : null; });
        for (const v of ['blockly', 'py']) { const b = page.locator(`#views [data-v="${v}"]`); if (await b.count()) { await b.click(); await W(1800); await page.screenshot({path: `${OUT}/${id}-${mode.id}-${v}.png`}); } }
        const go = page.locator('#go'); if (await go.count()) { await go.click().catch(() => {}); await W(3500); await page.screenshot({path: `${OUT}/${id}-${mode.id}-run.png`}); }
      } else if (id === 'mult-m2') {
        r.webgl = await page.evaluate(() => { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); });
        await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await W(500);
        const play = page.getByRole('button', {name: /Відтворити|▶/}).first(); if (await play.count()) { await play.click().catch(() => {}); await W(3000); }
        await page.screenshot({path: `${OUT}/${id}-${mode.id}-1.png`});
      } else if (id === 'home-code') {
        await page.fill('#codeIn', '6132'); await page.press('#codeIn', 'Enter'); await W(4000);
        r.after = page.url(); r.afterLen = (await page.content()).length; await page.screenshot({path: `${OUT}/${id}-${mode.id}-1.png`});
      } else { await page.screenshot({path: `${OUT}/${id}-${mode.id}-full.png`, fullPage: true}); }
      r.webgl = r.webgl ?? await page.evaluate(() => { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); });
    } catch (e) { r.err = String(e.message).slice(0, 300); }
    r.errs = errs.slice(0, 8); report.push(r); console.log(JSON.stringify(r).slice(0, 900));
    await ctx.close();
  }
  fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 1));
}

async function video(browser, path) {
  const mode = {viewport: {width: 540, height: 960}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'light'};
  const {ctx, page, errs} = await newPage(browser, mode);
  fs.mkdirSync(OUT + '/frames', {recursive: true}); let n = 0, on = true;
  const shoot = async () => { while (on) { try { await page.screenshot({path: `${OUT}/frames/f${String(n).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 88}); n++; } catch (e) {} await W(60); } };
  await page.goto(B + path, {waitUntil: 'load'}); await W(1500);
  const loop = shoot(); await W(1800);
  for (let y = 0; y < 3; y++) { await page.mouse.wheel(0, 300); await W(500); }
  await page.evaluate(() => scrollTo(0, 0)); await W(500);
  const r = await fullRun(page, 380, true);
  await page.evaluate(() => { const p = document.getElementById('p-res'); scrollTo(0, 0); if (p) p.scrollIntoView({block: 'start'}); }); await W(3500);
  for (let y = 0; y < 3; y++) { await page.mouse.wheel(0, 350); await W(900); }
  await page.evaluate(() => { const p = document.getElementById('p-res'); if (p) p.scrollIntoView({block: 'start'}); }); await W(3000);
  on = false; await loop; await ctx.close();
  fs.writeFileSync(OUT + '/frames/count.txt', String(n));
  console.log('VIDEO frames', n, JSON.stringify(r).slice(0, 600), errs.slice(0, 4));
}

(async () => {
  const browser = await chromium.launch({args: ARGS});
  const what = process.argv[3] || 'all';
  if (what === 'retry') { LESSONS.splice(0, LESSONS.length, ...LESSONS.filter(l => /g6-01q|k2101|k4104|k9102|g6-15q/.test(l[0]))); ENVS.splice(0, ENVS.length, ...ENVS.filter(e => e[0] === 'kosmos' || e[0] === 'mult-m2')); await checks(browser); }
  if (what === 'all' || what === 'checks') await checks(browser);
  if (what === 'all' || what === 'video') await video(browser, process.argv[4] || '/a/64SZxGV7eRipMZJuDjTJNj/index.html');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
