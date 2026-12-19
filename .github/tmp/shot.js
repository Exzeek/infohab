const {chromium} = require('playwright'); const fs = require('fs');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(); fs.mkdirSync('demo-raw/shots', {recursive: true}); const rep = [];
  for (const [nm, w, h, mob] of [['pk', 1440, 900, false], ['telefon', 390, 844, true], ['telefon360', 360, 740, true]]) for (const cs of ['light', 'dark']) {
    const c = await b.newContext({viewport: {width: w, height: h}, isMobile: mob, hasTouch: mob, deviceScaleFactor: mob ? 2 : 1, colorScheme: cs});
    const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8880/', {waitUntil: 'load'}); await W(3000);
    const n = p.locator('#nov'); await n.scrollIntoViewIfNeeded(); await W(1500);
    const r = await p.evaluate(() => { const v = document.querySelector('#nov .nvv').getBoundingClientRect(), n = document.querySelector('#nov').getBoundingClientRect(); return {videoW: Math.round(v.width), videoH: Math.round(v.height), novW: Math.round(n.width), novH: Math.round(n.height), sw: document.documentElement.scrollWidth > innerWidth}; });
    rep.push({nm, cs, ...r, errs});
    await p.screenshot({path: `demo-raw/shots/${nm}-${cs}.png`, clip: await n.boundingBox()});
    await p.click('#nvX'); await W(1500); await p.screenshot({path: `demo-raw/shots/${nm}-${cs}-2.png`, clip: await n.boundingBox()});
    await c.close();
  }
  fs.writeFileSync('demo-raw/shots/zvit.json', JSON.stringify(rep, null, 1)); await b.close();
})();
