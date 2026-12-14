// Перелік усіх справжніх сторінок сайту (без сторінок-переадресацій кодів).
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || '.';
const out = [];
function walk(d) {
  for (const n of fs.readdirSync(d, {withFileTypes: true})) {
    if (n.name.startsWith('.') || n.name === 'node_modules' || n.name === 'tools' || n.name === 'qa-out') continue;
    const p = path.join(d, n.name);
    if (n.isDirectory()) walk(p);
    else if (n.name.endsWith('.html')) {
      const t = fs.readFileSync(p, 'utf8');
      if (t.length < 2500 && /http-equiv="refresh"/.test(t)) continue;
      if (/^(404|offline)/.test(path.relative(ROOT, p)) ) {}
      let u = '/' + path.relative(ROOT, p).replace(/\\/g, '/');
      u = u.replace(/index\.html$/, '');
      const kind = /window\.MISSION|window\.L\s*=/.test(t) ? 'lesson' : /^\/seredovyshcha\/[^/]+\/$/.test(u) ? 'env' : 'page';
      out.push({u, kind, size: t.length});
    }
  }
}
walk(ROOT);
try { const codes = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/codes.json'), 'utf8')); const seen = new Set();
  for (const u of Object.values(codes)) { const m = String(u).match(/^(\/seredovyshcha\/[^/?#]+\/\?set=[\w-]+)/); if (m && !seen.has(m[1])) { seen.add(m[1]); out.push({u: m[1], kind: 'set', size: 0}); } } } catch (e) {}
out.sort((a, b) => a.u.localeCompare(b.u));
process.stdout.write(JSON.stringify(out));
