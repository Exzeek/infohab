// Демо-ролики для головної, запис покадрово: час на сторінці йде рівно по 1/24 с на кадр, тож 3D плавне навіть без відеокарти.
// 1) python3 -m http.server 8880 (з кореня репозиторію); npm i playwright-core @sparticuz/chromium (NODE_PATH на їхню теку)
// 2) node tools/demo_kadry.js rybalka ferma …   → raw/<назва>.mp4 і аркуш кадрів raw/<назва>-ark.jpg
// 3) node tools/demo_kadry.js --klasty rybalka … → media/demo/<назва>.mp4|jpg і знімок картки s/<назва>.webp (якщо він є)
// Сценарії: tools/demo/*.js, {назва: {u: адреса, w,h: екран, pre: підготовка (не знімається), act: дія, crop:[x,y,ш], post: частка постера, sp: прискорення, cut: обрізати до секунди}}
const fs = require('fs'), path = require('path'), cp = require('child_process');
const {chromium} = require('playwright-core');
const R = path.join(__dirname, '..'), RAW = process.env.RAW || '/home/user/raw', B = process.env.B || 'http://localhost:8880', FPS = 24;
const S = {}; for (const f of fs.readdirSync(__dirname + '/demo')) Object.assign(S, require('./demo/' + f));
const real = ms => new Promise(r => setTimeout(r, ms));
// свій годинник у сторінці: поки __K.on=false, усе як завжди; потім час рухає лише __K.step(мс)
const CLOCK = () => {
  if (window.__K) return; const rR = window.requestAnimationFrame.bind(window), rC = window.cancelAnimationFrame.bind(window), rT = window.setTimeout.bind(window), rX = window.clearTimeout.bind(window), rN = performance.now.bind(performance), RD = Date;
  let on = false, t = 0, d0 = 0, id = 1e6, fr = [], tm = []; const now = () => on ? t : rN();
  performance.now = now; const D = class extends RD { constructor(...a) { a.length ? super(...a) : super(D.now()) } static now() { return Math.floor(d0 + now()) } }; d0 = RD.now() - rN(); window.Date = D;
  const back = new Map();
  window.requestAnimationFrame = f => { const k = ++id; fr.push([k, f]); if (!on) back.set(k, rR(() => { const i = fr.findIndex(x => x[0] === k); if (i < 0 || on) return; fr.splice(i, 1); f(now()) })); return k };
  window.cancelAnimationFrame = k => { fr = fr.filter(x => x[0] !== k); if (back.has(k)) rC(back.get(k)) };
  const add = (f, ms, rep, a) => { const k = ++id, o = {k, f, at: now() + (+ms || 0), rep: rep ? Math.max(4, +ms || 0) : 0, a}; tm.push(o); if (!on) arm(o); return k };
  const run = o => { const i = tm.indexOf(o); if (i < 0) return; if (o.rep) o.at = Math.max(o.at + o.rep, now() - 200); else tm.splice(i, 1); typeof o.f === 'function' ? o.f(...o.a) : (0, eval)(o.f) };
  const arm = o => { o.h = rT(() => { if (on || tm.indexOf(o) < 0) return; run(o); if (o.rep && tm.includes(o)) arm(o) }, Math.max(0, o.at - now())) };
  window.setTimeout = (f, ms, ...a) => add(f, ms, 0, a); window.setInterval = (f, ms, ...a) => add(f, ms, 1, a);
  window.clearTimeout = window.clearInterval = k => { const o = tm.find(x => x.k === k); if (o) { rX(o.h); tm = tm.filter(x => x !== o) } };
  window.__K = {go() { t = rN(); on = true }, off() { on = false; d0 += t - rN(); const f = fr; fr = []; f.forEach(x => window.requestAnimationFrame(x[1])); tm.forEach(arm) },
    step(ms, n) { for (let q = 0; q < n; q++) { t += ms / n; for (let g = 0; g < 400; g++) { const o = tm.filter(x => x.at <= t).sort((a, b) => a.at - b.at)[0]; if (!o) break; try { run(o) } catch (e) { console.error(e) } }
      const f = fr; fr = []; f.forEach(x => { try { x[1](t) } catch (e) { console.error(e) } }) }
      document.querySelectorAll('svg').forEach(v => { if (v.pauseAnimations && !v.ownerSVGElement && v.querySelector('animate,animateMotion,animateTransform')) { v.pauseAnimations(); v.setCurrentTime((v.__t = (v.__t || 0) + ms / 1000)) } });
      document.getAnimations().forEach(a => { try { if (a.playState === 'running') { a.pause(); a.__m = 1 } if (!a.__m) return; const e = a.effect.getComputedTiming().endTime; a.currentTime = Math.min(e, (a.currentTime || 0) + ms * (a.playbackRate || 1)); if (a.currentTime >= e) a.finish() } catch (e) {} }) }};
};
const CUR = `<svg id="__cur" viewBox="0 0 32 32" style="position:fixed;left:0;top:0;width:44px;height:44px;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 3px 4px #0007)"><path d="M4 2l22 13-10 2.4L10.5 27z" fill="#fff" stroke="#17202e" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
class Rec {
  constructor(p, s, dir) { Object.assign(this, {p, s, dir, n: 0, x: s.w * .6, y: s.h * .7, cur: s.cur !== false}) }
  async frame() {
    await this.p.evaluate(([ms, n, x, y, cur, h, d]) => { __K.step(ms, n); let e = document.getElementById('__cur'); const host = [...document.querySelectorAll('dialog[open],:popover-open')].pop() || document.documentElement; if (cur) { if (!e || e.parentNode !== host) { e && e.remove(); host.insertAdjacentHTML('beforeend', h); e = document.getElementById('__cur') } e.style.setProperty('transform', `translate(${x - 5}px,${y - 3}px) scale(${d ? .82 : 1})`, 'important') } else e && e.remove() }, [1000 / FPS * (this.s.sp || 1), this.s.sub || 1, this.x, this.y, this.cur && !this.hide, CUR, this.down]);
    for (const f of this.p.frames().slice(1)) await Promise.race([f.evaluate(ms => { if (window.__K) { if (!window.__kOn) { window.__kOn = 1; __K.go() } __K.step(ms, 1) } }, 1000 / FPS).catch(() => {}), real(1500)]); // гра в окремому віконці йде за тим самим часом
    if (this.s.hook) await this.s.hook(this);
    this.cdp = this.cdp || await this.p.context().newCDPSession(this.p); const c = this.clip || {x: 0, y: 0, width: this.s.w, height: this.s.w * 9 / 16};
    const q = await this.cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 92, clip: {...c, scale: 1280 / c.width}, optimizeForSpeed: true}); fs.writeFileSync(`${this.dir}/${String(this.n++).padStart(5, '0')}.jpg`, Buffer.from(q.data, 'base64'));
  }
  // камера: плавно наблизити ділянку (x, y, ширина; висота завжди 9/16)
  async cam(x, y, w, ms = 700) { const a = {...(this.clip || {x: 0, y: 0, width: this.s.w})}, n = Math.max(1, Math.round(ms * FPS / 1000)); for (let i = 1; i <= n; i++) { const k = i / n, e = k * k * (3 - 2 * k), W = a.width + (w - a.width) * e; this.clip = {x: a.x + (x - a.x) * e, y: a.y + (y - a.y) * e, width: W, height: W * 9 / 16}; await this.frame() } }
  async W(ms) { for (let i = 0; i < Math.round(ms * FPS / 1000); i++) await this.frame() }
  async skip(ms) { for (let i = 0; i < ms / 40; i++) { await this.p.evaluate(() => __K.step(40, 1)); for (const f of this.p.frames().slice(1)) await f.evaluate(() => { if (window.__K) { if (!window.__kOn) { window.__kOn = 1; __K.go() } __K.step(40, 1) } }).catch(() => {}) } } // час іде, кадри не пишуться
  async mv(x, y, ms = 380) { const a = this.x, b = this.y, n = Math.max(1, Math.round(ms * FPS / 1000)); for (let i = 1; i <= n; i++) { const k = i / n, e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; this.x = a + (x - a) * e; this.y = b + (y - b) * e; await this.p.mouse.move(this.x, this.y); await this.frame() } }
  loc(s) { return typeof s === 'string' ? this.p.locator(s).locator('visible=true').first() : s }
  async at(s, fx = .5, fy = .5) { const l = this.loc(s); const b = await l.boundingBox({timeout: 3000}).catch(() => null); if (!b) throw Error('немає ' + s); return [b.x + b.width * fx, b.y + b.height * fy] }
  async tap(s, ms = 380, after = 200, fx, fy) { const [x, y] = Array.isArray(s) ? s : await this.at(s, fx, fy); await this.mv(x, y, ms); this.down = 1; await this.p.mouse.down(); await this.W(90); await this.p.mouse.up(); this.down = 0; await this.W(after) }
  async drag(pts, ms = 700) { await this.mv(...pts[0], 300); this.down = 1; await this.p.mouse.down(); await this.frame(); for (const q of pts.slice(1)) await this.mv(...q, ms / (pts.length - 1)); await this.p.mouse.up(); this.down = 0; await this.W(120) }
  async type(t, ms = 60) { for (const c of t) { await this.p.keyboard.type(c); await this.W(ms) } }
  async key(k, after = 120) { await this.p.keyboard.press(k); await this.W(after) }
  async slide(s, a, b, ms = 900) { const n = Math.round(ms * FPS / 1000), l = this.loc(s), r = await l.boundingBox(), lo = +(await l.getAttribute('min') || 0), hi = +(await l.getAttribute('max') || 100); for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / n; this.x = r.x + 8 + (r.width - 16) * (v - lo) / (hi - lo); this.y = r.y + r.height / 2; this.down = 1; await l.evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})) }, v); await this.frame() } this.down = 0 }
  ev(f, a) { return this.p.evaluate(f, a) }
}
const sh = c => cp.execSync(c, {stdio: ['ignore', 'pipe', 'inherit']}).toString();
(async () => {
  const a = process.argv.slice(2), names = a.filter(x => !x.startsWith('--')), put = a.includes('--klasty'), look = a.includes('--look');
  if (put) { for (const n of names) { const s = S[n], o = `${R}/media/demo/${s.f || n}`, d = s.cut || +sh(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${RAW}/${n}.mp4`); let q = s.crf || 28;
      sh(`ffmpeg -v error -y -t ${d} -i ${RAW}/${n}.mp4 -vf scale=960:540:flags=lanczos -c:v libx264 -preset veryslow -crf ${q} -pix_fmt yuv420p -movflags +faststart -an ${o}.mp4`);
      sh(`ffmpeg -v error -y -ss ${d * (s.post || .7)} -i ${RAW}/${n}.mp4 -frames:v 1 -vf scale=960:540:flags=lanczos -q:v 5 ${o}.jpg`);
      if (fs.existsSync(`${R}/media/demo/s/${s.f || n}.webp`)) sh(`ffmpeg -v error -y -ss ${d * (s.post || .7)} -i ${RAW}/${n}.mp4 -frames:v 1 -vf scale=640:360:flags=lanczos -quality 78 ${R}/media/demo/s/${s.f || n}.webp`);
      console.log(n, d.toFixed(1) + ' с', Math.round(fs.statSync(o + '.mp4').size / 1024) + ' КБ') } return }
  const b = await chromium.launch({executablePath: process.env.CHROMIUM || '/tmp/chromium', env: {...process.env, LD_LIBRARY_PATH: '/tmp'}, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required']});
  for (const n of names) {
    const s = Object.assign({w: 1280, h: 720}, S[n]); if (!s.u) { console.log(n, 'сценарію немає'); continue }
    const dir = `${RAW}/k-${n}`; fs.rmSync(dir, {recursive: true, force: true}); fs.mkdirSync(dir, {recursive: true});
    const c = await b.newContext({viewport: {width: s.w, height: s.h}, deviceScaleFactor: s.dpr || 1, locale: 'uk-UA', timezoneId: 'Europe/Kiev', reducedMotion: 'no-preference', colorScheme: 'light', serviceWorkers: 'block'});
    await c.addInitScript(CLOCK); await c.addInitScript(() => { try { localStorage.setItem('ih-calm', '0') } catch (e) {} }); if (s.init) await c.addInitScript(s.init);
    const p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message.slice(0, 160))); p.on('dialog', d => d.accept().catch(() => {})); p.setDefaultTimeout(5000);
    const t0 = Date.now(), r = new Rec(p, s, dir);
    try {
      await p.goto(B + s.u, {waitUntil: 'load', timeout: 30000}); await real(s.load || 2500); await p.addStyleTag({content: '#glFab,.ihxp,#say,.say{display:none!important}' + (s.css || '')}); if (s.pre) await s.pre(p, real, r); await real(300);
      if (s.crop) r.clip = {x: s.crop[0], y: s.crop[1], width: s.crop[2], height: s.crop[2] * 9 / 16};
      await p.evaluate(() => __K.go()); if (look) await r.frame(); else await s.act(r, p);
    } catch (e) { console.log(n, '✗', e.message.split('\n').slice(0, 2).join(' ')); await p.screenshot({path: `${RAW}/${n}-err.jpg`, type: 'jpeg'}).catch(() => {}) }
    await c.close();
    if (r.n) { if (!look) sh(`ffmpeg -v error -y -framerate ${FPS} -i ${dir}/%05d.jpg -vf "pad=ceil(iw/2)*2:ceil(ih/2)*2" -c:v libx264 -preset veryfast -crf 12 -pix_fmt yuv420p ${RAW}/${n}.mp4`);
      const m = look ? 1 : 6; sh(`ffmpeg -v error -y -framerate ${FPS} -i ${dir}/%05d.jpg -vf "select='${[...Array(m)].map((_, i) => `eq(n,${Math.min(r.n - 1, Math.round(i * (r.n - 1) / Math.max(1, m - 1)))})`).join('+')}',scale=${look ? 960 : 480}:-2,tile=${look ? '1x1' : '3x2'}:padding=6" -vsync 0 -frames:v 1 -q:v 4 ${RAW}/${n}-ark.jpg`) }
    console.log(n, `${r.n} кадрів, ${(r.n / FPS).toFixed(1)} с, запис ${((Date.now() - t0) / 1000).toFixed(0)} с`, er.length ? 'ПОМИЛКИ: ' + [...new Set(er)].slice(0, 3).join(' | ') : '');
  }
  await b.close();
})();
