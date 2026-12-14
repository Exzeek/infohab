// Повна прискіплива перевірка сайту urokinfo (тимчасово, гілка qa-tmp/*).
// node tools/qa/full.js <base> <outDir> <shard> <nShards> [pagesJson]
// Для кожної сторінки: телефон 375 і комп'ютер 1280, світла й темна тема:
//   помилки JS і консолі, биті запити (4xx/5xx, 0 байт), горизонтальна прокрутка,
//   перекриті кнопки/текст (fixed/sticky), обрізаний текст, дрібний і блідий текст,
//   биті картинки, висота шапки; скриншот. На телефоні (світла) — «мавпа»: натискає кнопки й ловить помилки.
//   Уроки: проходимо до результату (розв'язувач), контраст результату й відгуків у світлій і темній,
//   F5 — чи лишився результат і код перевірки.
const {chromium} = require('playwright');
const fs = require('fs');
const [BASE, OUT, SHARD, NSH, PAGES] = [process.argv[2], process.argv[3] || 'qa-out', +(process.argv[4] || 0), +(process.argv[5] || 1), process.argv[6]];
const W = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(OUT + '/shots', {recursive: true});
const SOLVER = fs.readFileSync(__dirname + '/solver.js', 'utf8');
const ALL = JSON.parse(fs.readFileSync(PAGES || OUT + '/pages.json', 'utf8'));
const MINE = ALL.filter((_, i) => i % NSH === SHARD);
const MODES = [
  {id: 'm375l', viewport: {width: 375, height: 760}, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: 'light'},
  {id: 'm375d', viewport: {width: 375, height: 760}, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: 'dark'},
  {id: 'd1280l', viewport: {width: 1280, height: 800}, deviceScaleFactor: 1, colorScheme: 'light'},
  {id: 'd1280d', viewport: {width: 1280, height: 800}, deviceScaleFactor: 1, colorScheme: 'dark'},
];
const IGN = /goatcounter|gc\.zgo\.at|firebase|googleapis|gstatic|pyodide|Failed to fetch|NetworkError|Load failed|net::ERR_ABORTED|favicon|cdn\.jsdelivr|unpkg|esm\.sh|cdnjs|fonts\./i;
const slug = u => (u.replace(/^\/|\/$/g, '').replace(/[^a-zA-Z0-9.-]+/g, '_') || 'home');

// --- аудит у сторінці ---
const AUDIT = () => {
  const vw = innerWidth, vh = innerHeight, R = [];
  const vis = el => { if (!el || !el.getClientRects().length) return false; const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const sel = el => { if (!el || el.nodeType !== 1) return ''; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (el.classList.length) s += '.' + [...el.classList].slice(0, 2).join('.'); return s; };
  const path = el => { const a = []; for (let i = 0; el && i < 3 && el !== document.body; i++, el = el.parentElement) a.unshift(sel(el)); return a.join('>'); };
  const txt = el => (el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50);
  const out = {docW: document.documentElement.scrollWidth, vw, overflowX: [], covered: [], clipped: [], small: [], lowC: [], brokenImg: [], header: null, hscroll: false};
  // 1) горизонтальна прокрутка
  out.hscroll = document.documentElement.scrollWidth > vw + 2 && getComputedStyle(document.documentElement).overflowX !== 'hidden' && getComputedStyle(document.body).overflowX !== 'hidden';
  const inScroller = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') return true; } return false; };
  const all = [...document.body.querySelectorAll('*')];
  for (const el of all) {
    if (out.overflowX.length >= 6) break;
    const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    if (r.right > vw + 2 && r.left < vw && !inScroller(el) && vis(el)) {
      const pos = getComputedStyle(el).position; if (pos === 'fixed' && r.left > vw) continue;
      out.overflowX.push(path(el) + ` [${Math.round(r.left)}..${Math.round(r.right)}] «${txt(el).slice(0, 30)}»`);
    }
  }
  // 2) перекриття: що з видимих кнопок/полів/тексту під fixed/sticky
  const fixed = all.filter(el => { const p = getComputedStyle(el).position; return (p === 'fixed' || p === 'sticky') && vis(el) && !el.closest('dialog'); });
  const isOv = el => fixed.some(f => f === el || f.contains(el));
  const cands = all.filter(el => /^(BUTTON|INPUT|TEXTAREA|SELECT|A|CANVAS|P|LI|H1|H2|H3|LABEL|TD|IMG|SVG|PRE)$/.test(el.tagName) || el.classList.contains('opt') || el.classList.contains('chip'));
  const seen = new Set();
  for (const el of cands) {
    if (out.covered.length >= 8) break;
    if (isOv(el) || !vis(el) || el.closest('dialog,[hidden],[aria-hidden=true]')) continue;
    const r = el.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.top < 0 || r.bottom > vh || r.left < 0 || r.right > vw) continue;
    const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 4, r.top + 4], [r.right - 4, r.bottom - 4]];
    let hit = 0, by = null;
    for (const [x, y] of pts) { const t = document.elementFromPoint(x, y); if (t && t !== el && !el.contains(t) && !t.contains(el)) { const f = fixed.find(f => f === t || f.contains(t)); if (f) { hit++; by = f; } } }
    if (hit >= 2 || (hit === 1 && el.tagName === 'BUTTON')) { const k = sel(by) + '|' + sel(el); if (seen.has(k)) continue; seen.add(k); out.covered.push(`${path(by)} закриває ${path(el)} «${txt(el)}»`); }
  }
  // 3) обрізаний текст, дрібний текст, контраст
  const lum = c => { const m = String(c).match(/[\d.]+/g); if (!m) return null; const a = m.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return [.2126 * a[0] + .7152 * a[1] + .0722 * a[2], m[3] == null ? 1 : +m[3]]; };
  const bgOf = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage && s.backgroundImage !== 'none') return null; const l = lum(s.backgroundColor); if (l && l[1] > .6) return l[0]; } const l = lum(getComputedStyle(document.documentElement).backgroundColor); return l && l[1] > .6 ? l[0] : 1; };
  const cs = new Set();
  for (const el of all) {
    if (!vis(el) || el.closest('[aria-hidden=true],svg,noscript,script,style,.sr-only,.vh,.visually-hidden')) continue;
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1); if (!own) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const s = getComputedStyle(el); const fs = parseFloat(s.fontSize); const t = txt(el);
    if (fs < 11.5 && out.small.length < 6 && !cs.has('s' + t)) { cs.add('s' + t); out.small.push(`${fs}px ${path(el)} «${t.slice(0, 30)}»`); }
    if ((s.overflow === 'hidden' || s.overflowX === 'hidden' || s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 4) && el.clientWidth > 0 && out.clipped.length < 6 && !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
      out.clipped.push(`${path(el)} ${el.scrollWidth}>${el.clientWidth}w ${el.scrollHeight}>${el.clientHeight}h «${t.slice(0, 30)}»`);
    const f = lum(s.color); const b = bgOf(el); if (!f || b == null || f[1] < .6) continue;
    const ratio = (Math.max(f[0], b) + .05) / (Math.min(f[0], b) + .05);
    const large = fs >= 24 || (fs >= 18.6 && +s.fontWeight >= 700);
    if (ratio < (large ? 3 : 4.5) && !el.disabled && !el.closest('[disabled],.disabled')) out.lowC.push([+ratio.toFixed(2), fs, path(el), t.slice(0, 30)]);
  }
  out.lowC.sort((a, b) => a[0] - b[0]); out.lowCn = out.lowC.length; out.lowC = out.lowC.slice(0, 6);
  // 4) картинки
  for (const im of document.images) if (im.complete && im.naturalWidth === 0 && vis(im) && im.getAttribute('src')) out.brokenImg.push(im.getAttribute('src').slice(0, 80));
  // 5) шапка
  const h = document.querySelector('header, .k-top, .topbar, .top, .hdr');
  if (h && vis(h)) { const r = h.getBoundingClientRect(); out.header = `${sel(h)} ${Math.round(r.height)}px`; out.headerH = Math.round(r.height); }
  return out;
};

const SUBMIT = "()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const sd=document.querySelector('.k-side');if(sd)sd.classList.remove('min');const b=[...document.querySelectorAll('#kSubmit,#kRedo')].find(x=>!x.hidden);if(b)b.click();return !!b}";
const RES = []; // рядки звіту
function rec(o) { RES.push(o); fs.appendFileSync(`${OUT}/res-${SHARD}.jsonl`, JSON.stringify(o) + '\n'); }

async function openPage(ctx, u) {
  const page = await ctx.newPage(); const errs = [], net = [];
  page.on('pageerror', e => errs.push('JS: ' + String(e.message).slice(0, 220)));
  page.on('console', m => { if (m.type() === 'error' && !IGN.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)); });
  page.on('response', async r => { const url = r.url(); if (!url.startsWith(BASE)) return; const st = r.status();
    if (st >= 400) net.push(`${st} ${url.replace(BASE, '')}`);
    else if (st === 200 && /\.(js|css|json|html|svg|png|jpg|webp|glb|gltf|mp3|wav|woff2?)(\?|$)/.test(url)) { try { const b = await r.body(); if (b.length === 0) net.push(`0 байт ${url.replace(BASE, '')}`); } catch (e) {} } });
  page.on('requestfailed', r => { if (r.url().startsWith(BASE) && !/ERR_ABORTED/.test((r.failure() || {}).errorText)) net.push('failed ' + r.url().replace(BASE, '') + ' ' + (r.failure() || {}).errorText); });
  page.on('dialog', d => d.dismiss().catch(() => {}));
  let status = null;
  try { const resp = await page.goto(BASE + u, {waitUntil: 'load', timeout: 40000}); status = resp && resp.status(); } catch (e) { errs.push('goto: ' + String(e.message).slice(0, 120)); }
  await W(1300);
  return {page, errs, net, status};
}

async function monkey(page, errs) {
  const start = page.url(); const log = [];
  for (let i = 0; i < 28; i++) {
    const before = errs.length;
    const r = await page.evaluate(i => {
      const vis = el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[hidden]');
      const bs = [...document.querySelectorAll('button, [role=button], .opt, .chip, .btn:not(a)')].filter(b => vis(b) && !b.disabled && !b.dataset.qaM && !/друк|print|завантаж|скач|pdf|поділит|копію|вийти|скинути|очистити|видалит|повноекран|⛶|камер|мікрофон|прочитати|🔊|озвуч/i.test(b.innerText + ' ' + (b.getAttribute('aria-label') || '')));
      const b = bs[0]; if (!b) return null; b.dataset.qaM = 1; const t = (b.innerText || b.getAttribute('aria-label') || b.className).replace(/\s+/g, ' ').trim().slice(0, 30);
      try { b.click(); } catch (e) { return t + ' ✗' + e.message; } return t;
    }, i).catch(e => 'eval ' + e.message.slice(0, 60));
    if (r == null) break;
    await W(180);
    if (errs.length > before) log.push(`після «${r}»: ${errs[errs.length - 1]}`);
    if (page.url().split('#')[0] !== start.split('#')[0]) { log.push(`«${r}» перейшов на ${page.url().replace(BASE, '')}`); break; }
  }
  return log;
}

async function playLesson(page) {
  await page.addScriptTag({content: SOLVER});
  return page.evaluate(async () => {
    const W = ms => new Promise(r => setTimeout(r, ms));
    const q = window.__qa, log = [];
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    const tab = async t => { const b = document.querySelector('nav.tabs [data-t="' + t + '"]'); if (!b) return false; b.click(); scrollTo(0, 0); await W(250); return true; };
    if (!window.L) return {err: 'немає window.L'};
    for (const t of ['warm', 'cards', 'ex']) {
      if (!await tab(t)) continue; const p = document.getElementById('p-' + t); if (!p) continue;
      if (t === 'cards') { for (const c of p.querySelectorAll('.fc')) { c.click(); await W(15); } continue; }
      const res = []; for (const c of p.querySelectorAll('.card')) { if (!c.querySelector('.q')) continue; try { res.push(await q.solveCard(c, {delay: 60})); } catch (e) { res.push('ERR ' + e.message); } }
      log.push(t + ':' + res.join(','));
    }
    const stages = [];
    if (await tab('mission')) {
      for (let i = 0; i < 16; i++) { const c = q.curStage(); if (!c || c.dataset.qaDone) break; let r; try { r = await q.solveStage(c, {delay: 60}); } catch (e) { r = 'ERR ' + e.message; } stages.push(r); if (/^stage\?|ERR/.test(r)) break; await W(350); }
      log.push('mission:' + stages.join(','));
    }
    const fin = document.getElementById('finish'); if (fin && !fin.disabled) { fin.click(); await W(1200); }
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    if (window.__LS && __LS.showTab) __LS.showTab('res'); else await tab('res');
    await W(1500);
    const pr = document.getElementById('p-res');
    const g = document.getElementById('rGrade');
    return {log, grade: g ? g.textContent.trim() : null, proof: !!document.getElementById('ihProof'),
      res: pr ? pr.innerText.replace(/\s+/g, ' ').slice(0, 300) : null, hud: ['hudEx', 'hudXp', 'hudGrade'].map(i => (document.getElementById(i) || {}).textContent).join('|')};
  });
}
const RESAUDIT = () => { // контраст і читабельність лише в зоні результату / відгуків
  const lum = c => { const m = String(c).match(/[\d.]+/g); if (!m) return null; const a = m.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return [.2126 * a[0] + .7152 * a[1] + .0722 * a[2], m[3] == null ? 1 : +m[3]]; };
  const bgOf = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage && s.backgroundImage !== 'none') return null; const l = lum(s.backgroundColor); if (l && l[1] > .6) return l[0]; } return lum(getComputedStyle(document.documentElement).backgroundColor)[0]; };
  const out = [];
  for (const el of document.querySelectorAll('#p-res *, #ihProof *, [aria-live] *, [aria-live], .fb, .fb *, .res-card *, .reward *')) {
    if (!el.getClientRects().length || el.closest('[hidden]')) continue;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = getComputedStyle(el), f = lum(s.color), b = bgOf(el); if (!f || b == null) continue;
    const r = (Math.max(f[0], b) + .05) / (Math.min(f[0], b) + .05), fs = parseFloat(s.fontSize);
    if (r < 4.5 || fs < 12) out.push([+r.toFixed(2), fs, el.textContent.replace(/\s+/g, ' ').trim().slice(0, 40)]);
  }
  return out.sort((a, b) => a[0] - b[0]).slice(0, 6);
};

(async () => {
  const browser = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const ctxs = {};
  for (const m of MODES) { const c = await browser.newContext(Object.assign({locale: 'uk-UA'}, m)); await c.route(/goatcounter|gc\.zgo\.at/, r => r.abort()); await c.addInitScript(() => { try { if (!localStorage.getItem('env-who')) localStorage.setItem('env-who', JSON.stringify({n: 'Петренко Іван', c: '5-Б'})); } catch (e) {} }); ctxs[m.id] = c; }
  let n = 0;
  for (const P of MINE) {
    n++;
    for (const m of MODES) {
      if (P.u.match(/\/s\d-\d\.html$/) && m.id !== 'd1280l' && m.id !== 'm375l') continue; // слайди розділів: дві перевірки досить
      if (P.kind === 'set' && m.id !== 'm375l' && m.id !== 'd1280d') continue;
      const {page, errs, net, status} = await openPage(ctxs[m.id], P.u);
      const o = {u: P.u, kind: P.kind, mode: m.id, status};
      try {
        await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}.jpg`, type: 'jpeg', quality: 55});
        o.top = await page.evaluate(AUDIT);
        await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await W(350);
        const bot = await page.evaluate(AUDIT); o.botCovered = bot.covered;
        if (bot.covered.length) await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}__niz.jpg`, type: 'jpeg', quality: 55});
        await page.evaluate(() => scrollTo(0, 0));
        if ((P.kind === 'env' || P.kind === 'set') && (m.id === 'm375l' || m.id === 'd1280d')) {
          o.submit = await page.evaluate(SUBMIT).catch(e => e.message); await W(3500);
          o.resC = await page.evaluate(RESAUDIT).catch(e => e.message);
          o.resAudit = await page.evaluate(AUDIT).catch(() => null);
          await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}__zdacha.jpg`, type: 'jpeg', quality: 55});
          await page.goto(BASE + P.u, {waitUntil: 'load'}).catch(() => {}); await W(1200);
        }
        if (m.id === 'm375l' && P.kind !== 'lesson') {
          o.monkey = await monkey(page, errs);
          o.after = await page.evaluate(AUDIT).catch(() => null);
          if (o.after && (o.after.covered.length || o.after.hscroll)) await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}__pislia.jpg`, type: 'jpeg', quality: 55});
        }
        if (P.kind === 'lesson' && (m.id === 'm375l' || m.id === 'd1280d')) {
          o.play = await Promise.race([playLesson(page), W(120000).then(() => ({err: 'timeout'}))]).catch(e => ({err: e.message.slice(0, 150)}));
          await page.evaluate(() => scrollTo(0, 0));
          o.resC = await page.evaluate(RESAUDIT).catch(e => e.message);
          o.resAudit = await page.evaluate(AUDIT).catch(() => null);
          await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}__rez.jpg`, type: 'jpeg', quality: 60, fullPage: true});
          // тема навпаки на тому самому екрані результату
          await page.evaluate(d => document.documentElement.setAttribute('data-theme', d), m.colorScheme === 'dark' ? 'light' : 'dark'); await W(300);
          o.resC2 = await page.evaluate(RESAUDIT).catch(e => e.message);
          await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}__rez-inv.jpg`, type: 'jpeg', quality: 60});
          await page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
          // F5
          if (m.id === 'm375l') {
            await page.reload({waitUntil: 'load'}).catch(() => {}); await W(2000);
            o.afterF5 = await page.evaluate(() => ({top: !!document.getElementById('ihProofTop'), txt: (document.getElementById('ihProofTop') || {}).innerText || '', hud: ['hudEx', 'hudXp', 'hudGrade'].map(i => (document.getElementById(i) || {}).textContent).join('|')})).catch(e => e.message);
            await page.screenshot({path: `${OUT}/shots/${slug(P.u)}__${m.id}__f5.jpg`, type: 'jpeg', quality: 55});
          }
        }
      } catch (e) { o.err = String(e.message).slice(0, 200); }
      o.errs = [...new Set(errs)].slice(0, 8); o.net = [...new Set(net)].slice(0, 8);
      rec(o);
      await page.close().catch(() => {});
    }
    if (n % 10 === 0) console.log(`[${SHARD}] ${n}/${MINE.length}`);
  }
  await browser.close();
  console.log('done', SHARD, MINE.length);
})();
