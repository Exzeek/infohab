// Демо-ролики 3D-середовищ для головної (блок «Спробуйте зараз», media/demo/*.mp4|jpg).
// 1) сервер: python3 -m http.server 8880   (з кореня репозиторію)
// 2) запис:  node tools/demo_rec.js [tablytsi ferma fortetsia kosmos]  → raw/<назва>.webm
// 3) монтаж (як у решти роликів: H.264 960×540, 24 к/с, ~9 с, без звуку, постер):
//    ffmpeg -ss <старт> -to <кінець> -i raw/N.webm -vf "setpts=PTS/<прискорення>,scale=960:540:flags=lanczos,fps=24" \
//      -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an media/demo/N.mp4
//    ffmpeg -ss <сек> -i media/demo/N.mp4 -frames:v 1 -q:v 6 media/demo/N.jpg
//    ТаблиціЛаб — з наближенням: crop=640:360:0:268 перед scale.
//    МультСтудія й РобоАрена — лише канва: crop=W:H:X:Y з рядка «канва x:y:w:h» (у запису 1280×900).
// Кирилицю в клітинки вводити через рядок формул #fx: Playwright набирає її без keydown.
const {chromium} = require('playwright');
const fs = require('fs');
const B = 'http://localhost:8880';
const W = ms => new Promise(r => setTimeout(r, ms));

const S = {
  // ТаблиціЛаб: журнал оцінок — дані, формула середнього, протягування
  tablytsi: ['/seredovyshcha/tablytsi/', async p => {
    await p.click('#kSets .k-x'); await W(600);
    const put = async (a, v) => { await p.click('#c_' + a); await p.click('#fx'); await p.keyboard.type(v, {delay: 55}); await p.keyboard.press('Enter'); await p.evaluate(()=>{let e=document.getElementById('c_A1');while(e=e.parentElement)if(e.scrollTop)e.scrollTop=0;scrollTo(0,0)}); await W(150); };
    await put('A1', 'Учень'); await put('B1', 'Укр'); await put('C1', 'Мат'); await put('D1', 'Інф'); await put('E1', 'Середній');
    const R = [['Оля', 10, 11, 12], ['Петро', 8, 9, 11], ['Ніна', 12, 10, 12], ['Іван', 7, 9, 10]];
    for (let i = 0; i < R.length; i++) { const r = i + 2; await put('A' + r, R[i][0]); await put('B' + r, '' + R[i][1]); await put('C' + r, '' + R[i][2]); await put('D' + r, '' + R[i][3]); }
    for (let r = 2; r <= 5; r++) await put('E' + r, `=ROUND(AVERAGE(B${r}:D${r}),1)`);
    await p.click('#c_E6'); await W(1500);
  }],
  // МультСтудія: мультик із двох сцен (галявина → місто, ракурс «Ближче»), «▶ Усі сцени»
  multstudiia: ['/seredovyshcha/multstudiia/', async p => {
    await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await W(300);
    await p.evaluate(() => { const M = __MS, D = M.D; D.bg = 'meadow'; D.music = 'none';
      M.addActor('cat'); M.addActor('robot'); M.addActor('dragon');
      D.actors[0].script = [{a: 'say', t: 'Куди йдемо?'}, {a: 'wait', n: 1}, {a: 'jump'}];
      D.actors[1].script = [{a: 'wait', n: 2}, {a: 'say', t: 'У місто!'}, {a: 'walk', n: 1}];
      D.actors[2].script = [{a: 'wait', n: 2}, {a: 'fly'}, {a: 'wave'}];
      M.scAdd(); });
    await W(300);
    await p.evaluate(() => { const M = __MS, D = M.D; D.bg = 'city'; D.cam = 'close';
      D.actors[0].script = [{a: 'say', t: 'Ура, місто!'}, {a: 'dance'}];
      D.actors[1].script = [{a: 'wait', n: 1}, {a: 'spin'}, {a: 'say', t: 'Сцена 2!'}];
      D.actors[2].script = [{a: 'dance'}, {a: 'wave'}];
      document.querySelector('#scn [data-s="0"]').click(); });
    await W(1200);
    await p.click('#bPlayAll'); await W(11500);
  }, {w: 1280, h: 900}],
  // РобоАрена: бій з ланцюжком «чому» поверх арени (на запис панель накладено на канву), камера «Мій робот»
  roboarena: ['/seredovyshcha/roboarena/?set=a8', async p => {
    await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await W(300);
    await p.evaluate(() => { const A = __RA; A.D.bot.name = 'Мій робот'; A.D.mode = 'survival';
      A.D.rules = [{c: 'lowhp', a: 'flee'}, {c: 'see', n: 1, c2: 'bonus', a: 'bonus'}, {c: 'inrange', a: 'attack'}, {c: 'see', a: 'chase'}, {c: 'always', a: 'patrol'}];
      A.go('arena'); A.battle(180); });
    await W(500);
    await p.evaluate(() => { document.querySelector('#camM').click(); const r = document.querySelector('#out').getBoundingClientRect(), pn = document.querySelector('#liveRule').closest('.panel');
      pn.style.cssText = `position:fixed;left:${r.left + 12}px;top:${r.bottom - 200}px;width:${Math.round(r.width * .62)}px;margin:0;z-index:50;background:rgba(255,255,255,.92);box-shadow:0 6px 20px #0005`; scrollTo(0, 0); });
    await W(12000);
  }, {w: 1280, h: 900}],
  // Ферма: посіяти лотки, полити, кілька днів — ростки ростуть
  ferma: ['/ferma/', async p => {
    await p.click('text=Почати'); await W(900);
    for (let i = 0; i < 2; i++) {
      await p.locator('text=Посіяти >> visible=true').first().click(); await W(700);
      await p.locator('button:has-text("Редиска") >> visible=true').first().click(); await W(900);
    }
    for (let d = 0; d < 6; d++) {
      const w = p.locator('button:has-text("Полити сухі")'); if (await w.count()) { await w.first().click().catch(() => {}); await W(400); }
      await p.locator('button:has-text("Наступний день")').first().click(); await W(1300);
    }
    await W(800);
  }],
  // Кібер-фортеця: розглянути лист і вирішити
  fortetsia: ['/fortetsia/', async p => {
    await p.click('text=Почати'); await W(2500);
    for (let i = 0; i < 3; i++) {
      await p.click('.bLook').catch(() => {}); await W(1800);
      const t = await p.evaluate(() => document.body.innerText);
      // підказка з «Розглянути»: підозріла адреса → блок
      const no = /підозр|фішинг|не справж|підробл|шахра|\.ru|-gov|bank-|ua-/i.test(t);
      await p.click(no ? '.bNo' : '.bOk').catch(() => {}); await W(2200);
      await p.locator('button:has-text("Далі") >> visible=true').first().click().catch(() => {}); await W(1500);
    }
  }],
  // Космодиспетчер: програма з блоків і запуск марсохода
  kosmos: ['/kosmos/', async p => {
    await p.click('text=Почати місію'); await W(900);
    await p.locator('.blk:has-text("вперед")').first().click(); await W(700);
    await p.locator('.num[data-id]').last().click(); await W(700);
    await p.locator('button:text-is("7") >> visible=true').last().click(); await W(900); await p.click('#go'); await W(6500);
  }],
  // Рибалка: закинути вудку, набрати приманку, витягти рибу словом (кирилиця — через #mob, як на телефоні)
  rybalka: ['/rybalka/?k=3', async p => {
    await p.evaluate(() => { localStorage.setItem('ryb-snd', '0'); });
    const typeTgt = async () => { const t = (await p.textContent('#tgt')).trim(); await p.focus('#mob'); for (const ch of t) { await p.keyboard.insertText(ch); await W(95); } return t; };
    for (let n = 0; n < 2; n++) {
      await p.keyboard.press('Space'); await W(2200);
      await typeTgt(); await W(900);
      await typeTgt(); await W(2600);
      await p.evaluate(() => document.querySelector('#cNext') && document.querySelector('#cNext').click()); await W(300);
      if (n === 0) await W(600);
    }
  }],
  // ГраМайстерня (монтаж: crop=1280:720:0:122): порожнє поле → стіни й монети → «Пройти гру» → герой збирає монети й доходить до фінішу
  hramaisternia: ['/hramaisternia/', async p => {
    p.on('dialog', d => d.accept());
    await p.selectOption('#tpl', 'empty'); await W(500);
    const paint = async (t, cells) => { await p.click(`#tools .tool[data-t="${t}"]`); await W(250); for (const i of cells) { await p.click(`#grid .cell[data-i="${i}"]`); await W(230); } };
    await paint('#', [16, 26, 36, 46, 61, 62, 63, 66, 67]);
    await paint('c', [84, 54, 58]);
    await paint('^', [33]);
    await W(600); await p.click('#bPlay'); await W(1200);
    await p.keyboard.press('Enter'); await W(500);
    for (const k of ['ArrowRight','ArrowRight','ArrowRight','ArrowUp','ArrowUp','ArrowUp','ArrowRight','ArrowRight','ArrowRight','ArrowRight','ArrowUp','ArrowUp','ArrowUp','ArrowUp']) { await p.keyboard.press(k); await W(330); }
    await W(2500);
  }, {w: 1280, h: 860}],
};

Object.assign(S, require('./demo_rec_2d.js')); // 17 середовищ без 3D: node tools/demo_rec.js dokument git …
Object.assign(S, require('./demo_rec_novi.js')); // Барвинка, Простір 3D, катапульта, гра кодом, ІсторіяЛаб, КодСтудія

(async () => {
  const only = process.argv.slice(2);
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  for (const [name, [url, act, vp]] of Object.entries(S)) {
    if (only.length && !only.includes(name)) continue;
    const V = vp ? {width: vp.w, height: vp.h} : {width: 1280, height: 720};
    const c = await b.newContext({viewport: V, recordVideo: {dir: 'raw/' + name, size: V}});
    const p = await c.newPage(); p.on('pageerror', e => console.log(name, 'ERR', e.message));
    const t0 = Date.now(); await p.goto(B + url, {waitUntil: 'load'}); await W(3000);
    const tStart = (Date.now() - t0) / 1000;
    try { await act(p); } catch (e) { console.log(name, 'сценарій:', e.message.split('\n')[0]); }
    const dur = (Date.now() - t0) / 1000;
    await p.screenshot({path: 'raw/' + name + '-end.png'});
    const box = await p.evaluate(() => { const r = document.querySelector('canvas#out').getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join(':'); }).catch(() => '');
    if (box) console.log(name, 'канва x:y:w:h =', box);
    const v = p.video(); await c.close();
    fs.renameSync(await v.path(), 'raw/' + name + '.webm');
    console.log(name, 'старт дії', tStart.toFixed(1), 'с, усього', dur.toFixed(1), 'с');
  }
  await b.close();
})();
