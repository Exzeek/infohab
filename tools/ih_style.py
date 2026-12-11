"""Спільні токени дизайну «Інфо-хаб» для згенерованих сторінок (теми, /tema/).
Старі назви змінних (--fg, --mut, --card, --acc) лишаються як псевдоніми."""
KC={2:('#d9480f','#ff922b'),3:('#1e8fd6','#5ab6f0'),4:('#7a4fd8','#a98af0'),5:('#c2255c','#f06595'),6:('#2f9e4f','#5cc77a'),7:('#3b5bdb','#7c94ff'),8:('#e0661b','#f59152'),9:('#0f8a8a','#3cc0bf'),10:('#5f3dc4','#b197fc')}
BASE='''<style>:root{--bg:#f4f6fb;--surface:#fff;--surface-2:#e9edf5;--ink:#18202f;--muted:#5b6578;--line:#dfe4ee;--accent:#2f5bea;--c:var(--accent);--send:#ffb020;--ok:#2e7d32;
--fg:var(--ink);--mut:var(--muted);--card:var(--surface);--acc:var(--c)}
@media(prefers-color-scheme:dark){:root{--bg:#11141b;--surface:#1a1f2a;--surface-2:#232a38;--ink:#e8ecf4;--muted:#9aa4b6;--line:#2b3242;--accent:#7d9bff;--ok:#5cc77a}}
*{box-sizing:border-box}body{margin:0;font:16px/1.55 Nunito,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink)}main{max-width:1040px;margin:auto;padding:14px 16px 48px}
a{color:var(--c)}nav.bc{font-size:14px;color:var(--muted)}nav.bc a{color:var(--muted)}
h1{font:700 clamp(22px,3.6vw,32px)/1.18 Unbounded,Nunito,sans-serif;margin:8px 0 8px;letter-spacing:-.01em}h2{font:700 19px/1.25 Unbounded,Nunito,sans-serif;margin:30px 0 10px}
p.lead{color:var(--muted);max-width:72ch;margin:0 0 10px}
.hero{background:var(--surface);border:1px solid var(--line);border-top:6px solid var(--c);border-radius:16px;padding:14px 18px 14px;margin:10px 0 14px}
.badge{display:inline-flex;align-items:center;gap:6px;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;background:var(--c);border-radius:999px;padding:3px 10px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 16px;margin:8px 0}
footer{margin-top:36px;font-size:14px;color:var(--muted)}
@media(max-width:640px){main{padding:10px 12px 40px}.hero{padding:12px 14px}}</style>'''
def cvars(k):
  if k not in KC: return ''
  l,d=KC[k];return f'<style>:root{{--c:{l}}}@media(prefers-color-scheme:dark){{:root{{--c:{d}}}}}</style>'
