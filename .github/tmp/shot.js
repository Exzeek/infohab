const {chromium} = require('playwright'); const fs = require('fs');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(); fs.mkdirSync('demo-raw/shots', {recursive: true}); const rep = [];
  for (const [nm, w, h, mob] of [['pk', 1440, 900, false], ['noutbuk', 1366, 768, false], ['telefon', 390, 844, true]]) for (const cs of ['light', 'dark']) {
    const c = await b.newContext({viewport: {width: w, height: h}, isMobile: mob, hasTouch: mob, deviceScaleFactor: mob ? 2 : 1, colorScheme: cs});
    const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8880/', {waitUntil: 'load'}); await W(3500);
    await p.evaluate(async () => { const t = await (await fetch('/site/upd.js')).text(); const m = t.match(/function toast\(\)\{[\s\S]*?\}\s*function plain/); if (m) { (0, eval)(m[0].replace(/function plain$/, '') + ';toast()'); } });
    await W(400);
    const r = await p.evaluate(() => { const d = document.querySelector('.doors'), n = document.querySelector('#nov'), cb = document.querySelector('.codebox'), td = document.querySelector('.tdoor'); const v = document.querySelector('#nov video');
      return {novH: Math.round(n.getBoundingClientRect().height), doorsTop: Math.round(d.getBoundingClientRect().top), codeboxBottom: Math.round(cb.getBoundingClientRect().bottom), tdoorTop: Math.round(td.getBoundingClientRect().top), vh: innerHeight, videoSrc: v.currentSrc, playing: !v.paused, toast: !!document.getElementById('ihUpd')}; });
    rep.push({nm, cs, ...r, errs});
    await p.screenshot({path: `demo-raw/shots/${nm}-${cs}.png`});
    await p.click('#nvX'); await W(1500); await p.screenshot({path: `demo-raw/shots/${nm}-${cs}-2.png`, clip: await p.locator('#nov').boundingBox()});
    if (nm === 'pk' && cs === 'light') { for (let i = 0; i < 3; i++) { await p.click('#nvX'); await W(1200); await p.screenshot({path: `demo-raw/shots/nov-${i + 3}.png`, clip: await p.locator('#nov').boundingBox()}); }
      await p.locator('#show').scrollIntoViewIfNeeded(); await W(800); await p.screenshot({path: 'demo-raw/shots/sprobuite.png', clip: await p.locator('#show').boundingBox()});
      await p.click('#dmore').catch(() => {}); await W(1200); await p.screenshot({path: 'demo-raw/shots/sprobuite-usi.png', fullPage: false}); const bb = await p.locator('#demo').boundingBox(); await p.screenshot({path: 'demo-raw/shots/sprobuite-usi.png', clip: bb, fullPage: true}); }
    await c.close();
  }
  fs.writeFileSync('demo-raw/shots/zvit.json', JSON.stringify(rep, null, 1)); await b.close();
})();
// run 2
