// Перевірка: чи віддає сервер порожні сторінки уроків (без браузера, без JS).
const fs = require('fs');
const B = 'https://urokinfo.com.ua';
const dirs = fs.readdirSync('a').filter(d => fs.existsSync(`a/${d}/index.html`));
const codes = fs.readdirSync('.').filter(d => /^\d{4}$/.test(d));
(async () => {
  const out = {lessons: dirs.length, rounds: []};
  for (let round = 0; round < 2; round++) {
    const empty = []; let ok = 0;
    const list = [...dirs.map(d => `/a/${d}/`), ...(round === 0 ? codes.map(c => `/${c}/`) : [])];
    for (let i = 0; i < list.length; i += 8) {
      await Promise.all(list.slice(i, i + 8).map(async p => {
        try { const r = await fetch(B + p, {redirect: 'manual'}); const t = await r.text();
          if (t.length < 200) empty.push({p, st: r.status, len: t.length, h: Object.fromEntries(['age', 'x-cache', 'x-cache-hits', 'x-served-by', 'last-modified', 'etag', 'content-length', 'content-encoding', 'cache-control', 'via', 'server', 'x-github-request-id'].map(k => [k, r.headers.get(k)]))});
          else ok++;
        } catch (e) { empty.push({p, err: String(e)}); }
      }));
    }
    // повтор для порожніх з параметром, щоб обійти кеш
    for (const e of empty.slice(0, 40)) { try { const r = await fetch(B + e.p + '?nocache=' + Date.now()); e.bust = (await r.text()).length; } catch (x) { e.bust = 'err'; } }
    out.rounds.push({ok, empty});
    console.log('round', round, 'ok', ok, 'empty', empty.length, JSON.stringify(empty.slice(0, 3)));
  }
  fs.mkdirSync('qa-out', {recursive: true}); fs.writeFileSync('qa-out/probe.json', JSON.stringify(out, null, 1));
})();
