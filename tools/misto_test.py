#!/usr/bin/env python3
"""Перевірка «Міст класів» як учень: python3 tools/misto_test.py http://localhost:8765
Дані сторінок (споруди = розділи, коди й уроки існують), 3D збирається, двоє учнів за одним ПК, урок → місто, «Це не я», файл рюкзака, «Новий учень»."""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = json.load(open(os.path.join(ROOT, "site/codes.json"), encoding="utf-8"))
bad = []
def ok(c, t):
    if not c: bad.append(t); print("  ❌", t)
def url(k): return "/misto/" if k == 6 else f"/misto/{k}/"
# кадри рідше: без відеокарти 3D дуже повільне, а логіці воно не потрібне
SLOW = "{window.requestAnimationFrame=c=>setTimeout(()=>c(performance.now()),900)}"
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    def ctx(w=390, h=800):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", reduced_motion="reduce"); c.add_init_script(SLOW); g = c.new_page()
        g.on("pageerror", lambda e: bad.append("помилка на " + g.url + ": " + str(e)[:160])); return c, g
    def city(g, k, q=""):
        g.goto(BASE + url(k) + q, wait_until="load"); g.wait_for_function("window.CITYV!==undefined", timeout=40000)
    c, g = ctx()
    for k in (5, 6, 7, 8, 9):
        city(g, k)
        Y = g.evaluate("CITY")
        for x in Y["b"]:
            ok(len(x["parts"]) == 8, f"{k}: {x['n']} — не 8 частин"); ok(x["pc"] in C, f"{k}: немає коду проєкту {x['pc']}")
            for l in x["les"]:
                ok(l["c"] in C, f"{k}: немає коду {l['c']}")
                for i in l["i"]: ok(os.path.isfile(os.path.join(ROOT, "a", i, "index.html")), f"{k}: немає уроку {i}")
        ok(g.evaluate("!!CITYV"), f"{k}: 3D не запустилось")
        ok(g.locator(".lb").count() == len(Y["b"]), f"{k}: міток не стільки, скільки споруд")
        ok(g.evaluate("document.documentElement.scrollWidth") <= 390, f"{k}: сторінка ширша за телефон")
        n = len(Y["b"][0]["les"])
        g.evaluate("n=>{const e=document.querySelector('#fr');e.value=String(n);e.dispatchEvent(new Event('change'))}", n)
        g.wait_for_function("k=>{const m=JSON.parse(localStorage['env-misto'+k]||'{}');return m.seen&&m.seen[0]&&m.seen[0][0]===8}", arg=k, timeout=60000)
    c.close()
    # двоє учнів за одним комп'ютером
    c, g = ctx(); g.set_default_timeout(20000); les = C["601"]; pid = les.split("/")[2]
    def work(n): g.wait_for_function("window.__LS&&__LS.S&&window.BUD"); g.evaluate("n=>{for(let i=0;i<n;i++)__LS.S.ex[i]={done:true,pts:1,tries:0}}", n)
    def rk(): return g.locator("#rk").inner_text().replace("\n", " ")
    def name(n):
        g.fill("#wnm", n); g.click("[data-add]"); g.wait_for_function("n=>document.querySelector('#wh').textContent.includes(n)", arg=n); g.wait_for_function("window.CITYV!==undefined")
    g.goto(BASE + les); work(10); g.wait_for_selector("#mbT"); ok("Це не я" not in g.inner_text("#mbT"), "власний пристрій: зайве «Це не я»")
    g.click("#mbT a"); g.wait_for_function("window.CITYV!==undefined"); ok("· 1 тема" in rk(), "урок без імені не потрапив у місто: " + rk())
    g.click("#wh"); name("Марко П"); ok("· 1 тема" in rk(), "після імені щойно зроблений урок не перейшов: " + rk())
    g.click("#wh"); name("Олена К"); ok("· 0 тем" in rk(), "другий учень бачить чуже місто: " + rk())
    # Олена обрана, але урок робить Марко → «Це не я»
    g.goto(BASE + C["602"]); work(10); g.wait_for_selector("#mbT button"); ok("Олена К" in g.inner_text("#mbT"), "підказка без імені")
    g.click("#mbT button"); g.wait_for_selector("#fd[open] [data-w]"); g.click("#fd [data-w]:has-text('Марко П')")
    g.wait_for_function("document.querySelector('#wh').textContent.includes('Марко П')"); g.wait_for_function("window.CITYV!==undefined"); ok("· 2 теми" in rk(), "«Це не я» не передало урок: " + rk())
    g.click("#wh"); g.click("#fd [data-w]:has-text('Олена К')"); g.wait_for_function("document.querySelector('#wh').textContent.includes('Олена К')"); ok("· 0 тем" in rk(), "«Це не я» лишило урок в Олени: " + rk())
    # давно не чіпали — питаємо знову
    g.evaluate("(d=>{d.ok-=36e5;localStorage['mb-list']=JSON.stringify(d)})(JSON.parse(localStorage['mb-list']))"); g.reload(); g.wait_for_selector("#fd[open] [data-w]")
    g.click("#fd [data-w]:has-text('Марко П')"); g.wait_for_function("document.querySelector('#wh').textContent.includes('Марко П')")
    # файл рюкзака: лише місто Марка, звичайними ключами; удома відкривається; «Новий учень» міст не стирає
    g.evaluate("new Promise((r,j)=>{if(window.SKR)return r();const s=document.createElement('script');s.src='/site/skrynia.js';s.onload=r;s.onerror=j;document.head.append(s)})")
    g.wait_for_function("Object.keys(localStorage).some(k=>k.startsWith('mb-m-')&&k.endsWith(JSON.parse(localStorage['mb-list']).cur+'-6'))", timeout=60000)
    o = g.evaluate("SKR.progMake()"); ok("env-les-" + pid in o and "env-misto6" in o and not any(x.startswith("mb-") for x in o), "файл рюкзака не містить місто учня або містить чужі: " + ",".join(o)[:200])
    c2, h = ctx(); city(h, 6); h.evaluate("new Promise((r,j)=>{const s=document.createElement('script');s.src='/site/skrynia.js';s.onload=r;s.onerror=j;document.head.append(s)})"); h.evaluate("o=>SKR.progApply(o)", o); city(h, 6)
    ok("· 2 теми" in h.locator("#rk").inner_text().replace("\n", " "), "удома місто з файлу не відкрилось"); c2.close()
    # живий урок у Пульті вибирає учня за іменем
    g.evaluate("localStorage.live=JSON.stringify({code:'12345',name:'Іван Б',at:Date.now()})"); g.goto(BASE + les); work(10); g.wait_for_selector("#mbT"); ok("Іван Б" in g.inner_text("#mbT"), "ім'я з Пульта не підхопилось"); g.evaluate("localStorage.removeItem('live')")
    # вхід «Моє місто» веде в останнє місто
    city(g, 8); g.goto(BASE + "/misto/?my"); g.wait_for_url("**/misto/8/"); c.close()
    c, g = ctx(); g.goto(BASE + "/misto/?my"); g.wait_for_selector("#fd[open] a[href='/misto/7/']"); c.close(); b.close()
print("❌ Міста: " + str(len(bad)) if bad else "✅ Міста класів: 5 міст, двоє учнів за одним ПК, рюкзак, Пульт")
for x in bad: print(" -", x)
sys.exit(1 if bad else 0)
