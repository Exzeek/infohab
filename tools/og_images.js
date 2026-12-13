// Малює картинки для соцмереж 1200×630 у стилі «Інфо-хаб» (DESIGN.md) для списку з /tmp/og_todo.json (tools/og_pages.py).
// Запуск із кореня репозиторію: node tools/og_images.js   (потрібен Playwright із Chromium)
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, ".."), OUT = path.join(ROOT, "media/og");
const todo = JSON.parse(fs.readFileSync("/tmp/og_todo.json", "utf8"));
const css = fs.readFileSync(path.join(ROOT, "site/fonts.css"), "utf8").replace(/url\(\/site\/fonts\//g, "url(file://" + ROOT + "/site/fonts/");
const BUB = `<svg viewBox="0 0 40 40" width="150" height="150"><ellipse cx="20" cy="23" rx="15" ry="14" fill="#e03131" stroke="#18202f" stroke-width="1.6"/><path d="M20 9v28" stroke="#18202f" stroke-width="1.6"/><circle cx="20" cy="10" r="7" fill="#18202f"/><circle cx="17.5" cy="9" r="2" fill="#fff"/><circle cx="22.5" cy="9" r="2" fill="#fff"/><circle cx="12" cy="20" r="2.6" fill="#18202f"/><circle cx="28" cy="20" r="2.6" fill="#18202f"/><circle cx="13" cy="29" r="2.2" fill="#18202f"/><circle cx="27" cy="29" r="2.2" fill="#18202f"/></svg>`;
const TPL = `<!doctype html><html><head><meta charset="utf-8"><style>${css}
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;background:#f4f6fb;font-family:Nunito,sans-serif}
.c{position:absolute;inset:44px 48px 58px;background:#fff;border:2px solid #dfe4ee;border-radius:28px;box-shadow:0 12px 0 #dfe4ee;border-top:18px solid var(--c);padding:42px 56px 0;overflow:hidden}
.tag{display:inline-block;font:800 30px Nunito;color:var(--ct);background:color-mix(in srgb,var(--c) 14%,#fff);border-radius:999px;padding:6px 22px}
h1{margin:26px 0 0;font:800 var(--fs,66px)/1.12 Unbounded,sans-serif;color:#18202f;letter-spacing:-.01em;max-width:820px}
.ft{position:absolute;left:56px;right:56px;bottom:30px;display:flex;align-items:center;gap:14px;font:800 28px Nunito;color:#5b6578}
.ft b{font:700 28px Unbounded;color:#18202f}.dot{width:14px;height:14px;border-radius:50%;background:var(--c)}
.bub{position:absolute;right:46px;top:150px;transform:rotate(8deg);filter:drop-shadow(0 6px 0 rgba(0,0,0,.12))}</style></head>
<body><div class="c"><span class="tag" id="sub"></span><h1 id="t"></h1><div class="bub">${BUB}</div>
<div class="ft"><span class="dot"></span><b>urokinfo.com.ua</b><span>· інтерактивні уроки інформатики</span></div></div></body></html>`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tpl = path.join("/tmp", "og_tpl.html"); fs.writeFileSync(tpl, TPL);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto("file://" + tpl); let n = 0;
  for (const it of todo) {
    const f = path.join(OUT, it.key + ".png"); if (fs.existsSync(f)) continue;
    await p.evaluate(it => {
      const r = document.documentElement; r.style.setProperty("--c", it.c); r.style.setProperty("--ct", it.ct);
      const s = document.getElementById("sub"); s.textContent = it.sub || "Інформатика"; const t = document.getElementById("t"); t.textContent = it.title;
      let fs = 66; t.style.setProperty("--fs", fs + "px");
      while (t.scrollHeight > 300 && fs > 38) { fs -= 4; t.style.setProperty("--fs", fs + "px"); }
    }, it);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: f, type: "png" }); n++;
  }
  await b.close(); console.log("og_images:", n, "нових");
})();
