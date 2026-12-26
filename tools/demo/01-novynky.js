// Перші в блоці «Новинки»: Фрірайдер, РобоАрена, Барвинка, МультСтудія, Простір 3D, Вежа
const fs = require('fs'), PR = JSON.parse(fs.readFileSync(__dirname + '/../fririder_proizd.json'));
const close = p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
module.exports = {
  fririder: {u: '/fririder/', cur: false, crop: [100, 0, 1080], css: '#tip,.tch{display:none!important}', load: 4000, post: .45, crf: 30,
    pre: async (p, real) => { await p.waitForFunction('window.FR&&FR.ALL');
      await p.evaluate(a => { const F = FR, i = F.ALL.findIndex(m => m.id === 'n6'); window.__frHold = true; F.startRun({mode: 'free', def: F.ALL[i], mapIdx: i}); F.S.run = true;
        let q = 0, p = 0, left = 0; window.__ride = n => { while (n-- > 0 && !F.S.over) { if (!left) { if (q >= a.length) return; const [m, k] = a[q++]; if (m & 16) F.doTurn(); if ((m & 4) && !(p & 4)) F.doVolt('left'); if ((m & 8) && !(p & 8)) F.doVolt('right'); Object.assign(F.keys, {gas: m & 1, brake: m & 2, left: m & 4 ? 1 : 0, right: m & 8 ? 1 : 0}); p = m & 15; left = k } left--; F.step() } } }, PR.n6.a); await real(1500); },
    hook: r => r.p.evaluate(() => __ride(10)), act: async r => { await r.W(10700) }},
  roboarena: {u: '/seredovyshcha/roboarena/?set=a8', load: 4000, crop: [4, 166, 926], post: .5, crf: 29,
    pre: async p => { await close(p); await p.evaluate(() => { __RA.D.bot.name = 'Мій робот' }) },
    act: async r => { await r.W(700);
      await r.ev(() => { const A = __RA; A.D.mode = 'survival'; A.D.rules = [{c: 'inrange', a: 'attack'}, {c: 'see', a: 'chase'}, {c: 'always', a: 'patrol'}]; A.go('arena'); A.battle(180); document.querySelector('#camA').click(); scrollTo(0, 0) });
      r.hide = 1; await r.skip(9000); await r.W(9500) }},
  barvynka: {u: '/barvynka/', crop: [268, 84, 1012], post: .97,
    pre: async p => { await close(p); await p.evaluate(() => { document.querySelector('#tools .pal').scrollIntoView({block: 'end'}) }) },
    act: async r => { const T = [['', '#74c0fc', 740, 300], ['', '#ffd43b', 378, 239], ['Блискітки', '#e03131', 540, 440], ['Блискітки', '#e03131', 710, 440], ['Градієнт', '#8a5a00', 624, 254], ['', '#ffd43b', 401, 519], ['', '#ffa94d', 585, 358], ['Веселка', '#ff6b6b', 815, 404]];
      const P = await r.ev(() => [...document.querySelectorAll('#tools .pal .sw')].map(x => x.dataset.col)), rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
      const near = c => P.filter(x => /^#.{6}/.test(x)).sort((a, b) => { const d = x => rgb(x).reduce((s, v, i) => s + (v - rgb(c)[i]) ** 2, 0); return d(a) - d(b) })[0]; let last = '', eff = '';
      for (const [e, c, x, y] of T) { if (e !== eff) { await r.tap(r.p.locator('#tools button').filter({hasText: e || 'Звичайна'}).first(), 260, 40); eff = e } const k = near(c); await r.ev(k => [...document.querySelectorAll(`#tools .sw[data-col="${k}"]`)].pop().scrollIntoView({block: 'nearest'}), k); if (k !== last) await r.tap(r.p.locator(`#tools .sw[data-col="${k}"]`).last(), 260, 40); last = k; await r.tap([x, y], 320, 260) } await r.mv(900, 330, 300); await r.W(900) }},
  multstudiia: {u: '/seredovyshcha/multstudiia/', w: 1280, h: 900, load: 4500, crop: [4, 214, 932], post: .6,
    pre: async (p, real) => { await close(p); await p.evaluate(() => { const M = __MS, D = M.D; D.bg = 'city'; D.music = 'none'; D.cam = 'wide'; M.addActor('cat'); M.addActor('robot'); M.addActor('dragon');
      D.actors[0].script = [{a: 'say', t: 'Танцюймо!'}, {a: 'floss'}, {a: 'flip'}, {a: 'dance'}, {a: 'win'}, {a: 'heart'}]; D.actors[1].script = [{a: 'wait', n: 1}, {a: 'robo'}, {a: 'say', t: 'Це моя програма!'}, {a: 'dance'}, {a: 'spin'}, {a: 'clap'}, {a: 'wave'}]; D.actors[2].script = [{a: 'wait', n: 1}, {a: 'jump'}, {a: 'tornado'}, {a: 'heart'}, {a: 'dance'}, {a: 'clap'}, {a: 'wave'}] }); await p.evaluate(() => { __MS.undo(); __MS.redo() }); await real(2500) },
    act: async r => { await r.W(300); await r.tap('#bPlay', 500, 100); r.hide = 1; await r.W(8300) }},
  prostir: {u: '/prostir-3d/', f: 'prostir-3d', load: 3500, cut: 7.9, crop: [0, 56, 1180], post: .72,
    pre: async p => { await close(p); await p.waitForFunction('window.P3') },
    act: async (r, p) => { const b = await p.locator('#sp3').boundingBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      await r.tap(p.locator('[data-col="#e03131"],[data-c="#e03131"],.sw').locator('visible=true').first(), 350, 100).catch(() => {}); await r.tap('[data-sm="solid"]', 350, 150); await r.tap('[data-out="free"]', 250, 150).catch(() => {});
      const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * 2 * Math.PI; pts.push([cx + 5 * 16 * Math.sin(t) ** 3, cy - 5 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]) }
      await r.drag(pts, 1700); await r.W(500);
      await r.slide('#fBu', 0, 70, 900).catch(e => console.log(e.message)); await r.slide('#fH', 20, 12, 500); await r.slide('#fTw', 0, 60, 600); await r.slide('#fTw', 60, 0, 400);
      await r.tap('[data-sm="draw"]', 300, 60); await r.ev(() => document.querySelector('#spRot').click()); r.hide = 1; await r.W(3600) }},
  vezha: {u: '/infodvobii/#m=vz', load: 3500, post: .6, crf: 30, cur: false,
    pre: async (p, real) => { await p.locator('button:has-text("Поверх 1")').first().click(); await real(1500) },
    act: async r => { for (let i = 0; i < 300 && await r.ev(() => __dv.S.st !== 'fight'); i++) await (i % 40 < 30 && i < 60 ? r.frame() : r.skip(80));
      for (let i = 0; i < 6; i++) { await r.W(600); await r.ev(() => __dv.answer(0, true)); await r.W(800); if (i == 2) await r.ev(() => __dv.answer(1, true)) } await r.W(1200) }},
};
