#!/usr/bin/env python3
"""Головна: блок «Теми 2 семестру» за класами (замість новорічного, прохання вчителя 1.01.2027).
Порядок тем — tools/data/sem2.json (той самий, що в презентаціях 2 семестру), назви — з TOPICS головної, коди — site/codes.json.
Запускається в rebuild.sh після codes.py. Прибрати блок улітку: лишити в sem2.json {}."""
import html, json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
D = json.load(open(R + "tools/data/sem2.json", encoding="utf-8")); T = json.load(open("/tmp/topics.json", encoding="utf-8"))["T"]
inv = {}
for c, u in json.load(open(R + "site/codes.json", encoding="utf-8")).items(): inv.setdefault(u, c)
name = {}
for t in T:
    for r in t.get("res", []): name.setdefault("/" + r["url"].lstrip("/"), t["title"])
PL = lambda n: "тема" if n % 10 == 1 and n % 100 != 11 else "теми" if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14 else "тем"
E = lambda s: html.escape(s, quote=True); tabs, lists, miss = [], [], []
for k, us in D.items():
    lab = "10–11" if k == "10" else k; li = []
    for n, u in enumerate(us):
        if u not in name or u not in inv or not os.path.exists(R + u.strip("/") + ("/index.html" if u.endswith("/") else "")): miss.append(u); continue
        li.append(f'<li{" hidden" if len(li) > 3 else ""}><a href="{E(u)}"><b>{E(name[u])}</b><small>код {inv[u]}</small></a></li>')
    on = k == "5"; page = "10-11-klas" if k == "10" else k + "-klas"
    tabs.append(f'<button type="button" data-s2="{k}" aria-pressed="{"true" if on else "false"}" aria-label="{lab} клас">{lab}</button>')
    more = f'<button type="button" class="s2m">Ще {len(li) - 4} {PL(len(li) - 4)}</button>' if len(li) > 4 else ""
    lists.append(f'<div data-s2l="{k}"{"" if on else " hidden"}><ol>{"".join(li)}</ol><p>{more}<a href="/{page}/">Усі теми {lab} класу</a></p></div>')
if miss: raise SystemExit("sem2: немає уроку, назви чи коду: " + ", ".join(miss))
css = """<style>.s2{margin:28px 0 8px;padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px}.s2 h2{font:800 22px/1.25 var(--f-display);margin:0 0 4px}.s2>p{margin:0 0 12px;color:var(--muted);font-size:16px}
.s2t{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.s2t button{min-width:44px;min-height:44px;padding:0 10px;border:0;border-radius:12px;background:none;color:var(--ink);font:800 17px var(--f-body,Nunito,sans-serif);cursor:pointer}.s2t button:hover{background:var(--line)}.s2t button[aria-pressed=true]{background:var(--ink);color:var(--surface)}
.s2 ol{list-style:none;margin:0;padding:0}.s2 li{border-bottom:1px solid var(--line)}.s2 li a{display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:52px;padding:8px 2px;color:var(--ink);text-decoration:none}.s2 li a:hover b{text-decoration:underline}.s2 li b{font-size:17px;line-height:1.3;font-weight:700}.s2 li small{flex:0 0 auto;font-size:15px;color:var(--muted)}
.s2 div p{display:flex;gap:20px;align-items:center;margin:6px 0 0}.s2 div p a,.s2m{display:inline-flex;align-items:center;min-height:44px;padding:0;border:0;background:none;color:var(--ink);font:700 16px var(--f-body,Nunito,sans-serif);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.s2 [hidden]{display:none!important}@media(min-width:860px){.s2 ol{display:grid;grid-template-columns:1fr 1fr;column-gap:36px}}
.s2 :focus-visible{outline:3px solid var(--accent);outline-offset:2px}@media(max-width:640px){.s2{padding:16px;margin:18px 0 4px}.s2t{gap:2px}.s2t button{min-width:0;flex:1 1 0;padding:0 2px}.s2t button:last-child{flex:0 0 auto;padding:0 6px;font-size:15px;white-space:nowrap}}</style>"""
js = """<script>;(function(){var s=document.getElementById("s2"),K="s2-k";function go(k){s.querySelectorAll("[data-s2]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.s2===k))});s.querySelectorAll("[data-s2l]").forEach(function(d){d.hidden=d.dataset.s2l!==k})}
try{var k=localStorage.getItem(K);if(k&&s.querySelector('[data-s2="'+k+'"]'))go(k)}catch(e){}
s.addEventListener("click",function(e){var b=e.target.closest("[data-s2]"),m=e.target.closest(".s2m");if(b){go(b.dataset.s2);try{localStorage.setItem(K,b.dataset.s2)}catch(x){}}
if(m){var d=m.closest("[data-s2l]"),h=d.querySelectorAll("li[hidden]");h.forEach(function(l){l.hidden=false});m.remove();h[0]&&h[0].querySelector("a").focus({preventScroll:true})}})})();</script>"""
blk = "" if not D else f'<section class="s2" id="s2" aria-labelledby="s2H">{css}<h2 id="s2H">Теми 2 семестру</h2><p>Оберіть клас і відкрийте урок.</p><div class="s2t" role="group" aria-label="Клас">{"".join(tabs)}</div>{"".join(lists)}{js}</section>'
p = R + "index.html"; s = o = open(p, encoding="utf-8").read()
s = re.sub(r"<!--sem2-->.*?<!--/sem2-->\n?", "", s, flags=re.S); a = '  <section class="show" id="show"'
if s.count(a) != 1: raise SystemExit("sem2: не знайдено блок «Спробуйте зараз»")
s = s.replace(a, f"<!--sem2-->{blk}<!--/sem2-->\n" + a)
if s != o: open(p, "w", encoding="utf-8").write(s)
print("sem2: тем", sum(len(x) for x in D.values()))
