// Демо «Як проходить урок з Пультом» (media/demo/pult.mp4). Firebase не чіпає: window.LIVE підміняє tools/demo_live_fake.js.
// Сервер: python3 -m http.server 8765 з кореня; запис: node tools/demo_pult_rec.js rec → raw/pult-A.webm, raw/pult-P.webm, raw/pult-marks.json.
// Монтаж (позначки з marks): A[s1..e1] + P[s2..e2] + A[s3..e3], прискорення 1,5, 960×540, 24 к/с, crf 28; постер — кадр на 13 с.
const {chromium} = require('playwright'); const fs = require('fs');
const B = 'http://localhost:8765', REC = process.argv[2] === 'rec';
const W = ms => new Promise(r => setTimeout(r, ms));
const NAMES = ['Оля К.', 'Максим П.', 'Соня Д.', 'Артем Л.', 'Віка Р.', 'Назар С.', 'Ліза М.', 'Денис Т.'];
// В1..В10 — вправи уроку; помилки й хибні відповіді (як їх надсилає урок)
const RES = [
  {g: 11, e: 1, x: 'В1:0,В2:0,В3:0,В4:0,В5:1,В6:0,В7:0,В8:0,В9:0,В10:0', w: 'В5~Сам знайде й виправить помилку~1'},
  {g: 8, e: 4, x: 'В1:0,В2:1,В3:0,В4:0,В5:1,В6:1,В7:1,В8:0,В9:0,В10:0', w: 'В5~Сам знайде й виправить помилку~1|В6~схема~1|В7~9~1'},
  {g: 12, e: 0, x: 'В1:0,В2:0,В3:0,В4:0,В5:0,В6:0,В7:0,В8:0,В9:0,В10:0', w: ''},
  {g: 7, e: 5, x: 'В1:1,В2:0,В3:1,В4:0,В5:1,В6:1,В7:1,В8:0,В9:0,В10:0', w: 'В1~Будь-яке фото на жорсткому диску~1|В5~Сам знайде й виправить помилку~1|В7~9~1'},
  {g: 10, e: 2, x: 'В1:0,В2:0,В3:0,В4:0,В5:1,В6:0,В7:1,В8:0,В9:0,В10:0', w: 'В5~Сам знайде й виправить помилку~1|В7~7~1'},
  {g: 9, e: 3, x: 'В1:0,В2:0,В3:0,В4:1,В5:1,В6:1,В7:0,В8:0,В9:0,В10:0', w: 'В5~Попросить тебе виправити~1|В6~алгоритм~1'},
  {g: 11, e: 1, x: 'В1:0,В2:0,В3:0,В4:0,В5:0,В6:0,В7:1,В8:0,В9:0,В10:0', w: 'В7~9~1'},
  {g: 6, e: 6, x: 'В1:1,В2:1,В3:0,В4:1,В5:1,В6:1,В7:1,В8:0,В9:0,В10:0', w: 'В1~Будь-яке фото на жорсткому диску~1|В5~Сам знайде й виправить помилку~1|В6~схема~1|В7~9~1'},
];
(async () => {
  const b = await chromium.launch(); const V = {width: 1280, height: 720};
  const c = await b.newContext(Object.assign({viewport: V}, REC ? {recordVideo: {dir: 'raw/', size: V}} : {}));
  await c.addInitScript({content: fs.readFileSync(__dirname + '/demo_live_fake.js', 'utf8') + ';Element.prototype.requestFullscreen = function () { return Promise.resolve(); };'});
  const M = {}; const T0 = {}; const mark = (pg, k) => { M[k] = [pg, (Date.now() - T0[pg]) / 1000]; };
  const shot = async (p, n) => { if (!REC) await p.screenshot({path: 'raw/pult-dbg-' + n + '.png'}); };
  // 2. Презентація: екран уроку з Конструктора, етап «Canva-презентація»
  const c2 = await b.newContext(Object.assign({viewport: V}, REC ? {recordVideo: {dir: 'raw/', size: V}} : {})); await c2.addInitScript({content: fs.readFileSync(__dirname + '/demo_live_fake.js', 'utf8')});
  const K = await c2.newPage(); T0.K = Date.now(); await K.goto(B + '/konstruktor/#r=518'); await W(1200);
  const [P] = await Promise.all([c2.waitForEvent('page'), K.click('#bScreen')]); T0.P = Date.now(); P.on('pageerror', e => console.log('ERR P', e.message));
  await P.waitForLoadState(); await W(1500); await P.click('text=Далі →'); await W(300); mark('P', 's2'); await W(900);
  await P.click('text=▶ Старт'); await W(3200); await shot(P, '4'); mark('P', 'e2');
  const vP = REC && P.video(); await P.close(); await K.close(); if (REC) fs.renameSync(await vP.path(), 'raw/pult-P.webm'); await c2.close();
  const A = await c.newPage(); T0.A = Date.now(); A.on('pageerror', e => console.log('ERR A', e.message)); A.on('dialog', d => d.accept());
  // 1. Вибір уроку на сторінці теми → «Провести наживо»
  await A.goto(B + '/5-klas/rozdil-4/tema-2/'); await W(1200);
  const btn = A.locator('a:has-text("📡 Провести наживо")').first();
  await btn.scrollIntoViewIfNeeded(); await A.evaluate(() => scrollBy({top: -120})); mark('A', 's1'); await W(1300); await shot(A, '1');
  await btn.hover(); await W(500); await btn.click(); await A.waitForSelector('text=▶ Почати урок з цими завданнями'); await W(1500); await shot(A, '2');
  await A.click('text=▶ Почати урок з цими завданнями'); await W(1200);
  const CODE = await A.evaluate(() => CODE);
  const ST = {}; const put = (i) => A.evaluate(([C, k, v]) => __set('s/' + C + '/st/' + k, v), [CODE, 'u' + i, ST[i]]);
  for (let i = 0; i < NAMES.length; i++) { ST[i] = {n: NAMES[i], pg: 'Урок', u: '/klas/', ti: -1, ts: {'.sv': 'timestamp'}, j: {'.sv': 'timestamp'}}; await put(i); await W(380); }
  await W(1000); await shot(A, '3'); mark('A', 'e1');
  // 3. Завдання учням: «▶ всім», прогрес наживо
  mark('A', 's3'); await W(600);
  await A.click('[data-cur="1"]'); await W(900);
  for (let i = 0; i < NAMES.length; i++) { Object.assign(ST[i], {ti: 1, pg: 'Як створити програму', u: '/a/HqoG8E2wrAuDHucgKxwaWF/'}); ST[i].r = {1: {v: 1, d: 0, t: 10}}; ST[i].ts = {'.sv': 'timestamp'}; await put(i); }
  await A.evaluate(() => document.querySelector('#stats').scrollIntoView({behavior: 'smooth', block: 'start'})); await W(700);
  for (let s = 1; s <= 10; s++) { for (let i = 0; i < NAMES.length; i++) { const d = Math.min(10, Math.round(s * (0.8 + (i % 3) * 0.15))); ST[i].r[1].d = d; ST[i].r[1].e = Math.round(RES[i].e * d / 10); ST[i].ts = {'.sv': 'timestamp'}; await put(i); } await W(260); }
  await shot(A, '5');
  // 4. Оцінки й розбір помилок
  for (let i = 0; i < NAMES.length; i++) { ST[i].r[1] = Object.assign({v: 1, d: 10, t: 10}, RES[i]); ST[i].ts = {'.sv': 'timestamp'}; await put(i); await W(150); }
  await A.evaluate(() => draw()); await W(300); await A.evaluate(() => document.querySelector('#tb').scrollIntoView({behavior: 'smooth', block: 'center'})); await W(2000); await shot(A, '6');
  await A.evaluate(() => document.querySelector('#hard').scrollIntoView({behavior: 'smooth', block: 'start'})); await W(2200); await shot(A, '7');
  await A.click('#discB'); await W(1800); await shot(A, '8');
  const sh = A.locator('#dShow'); if (await sh.count()) { await sh.click(); await W(2000); } await shot(A, '9');
  await A.click('#dX').catch(() => A.keyboard.press('Escape')); await W(600);
  // 5. Домашнє з помилок
  await A.evaluate(() => document.querySelector('#hwfix').scrollIntoView({block: 'center'})); await W(800);
  await A.locator('#hwfixB').hover(); await W(500); await A.click('#hwfixB'); await W(150); await A.evaluate(() => scrollTo({top: 0})); await W(3200); await shot(A, '10'); await shot(A, '11'); mark('A', 'e3');
  const vA = REC && A.video(); await c.close();
  if (REC) { fs.renameSync(await vA.path(), 'raw/pult-A.webm'); }
  fs.writeFileSync('raw/pult-marks.json', JSON.stringify(M)); console.log(M); await b.close();
})();
