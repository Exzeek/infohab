#!/usr/bin/env python3
"""Герой з Ательє живий у 3D: увесь шлях учня дотиками на телефоні 360×654.
Ательє → справжнє вікно 🎒 → МультСтудія (об'ємний, махає, кліпає, говорить, лишається після перезавантаження) → Простір 3D («Живим героєм», «Рухи», збереження).
Два герої: готова лялька і малюнок учня. І старий герой з рюкзака, без даних про обличчя, теж має стати на сцену.
Запуск: CHROMIUM=/шлях python3 tools/heroi3d_test.py [http://localhost:8765]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) > 1: os.environ["BASE"] = sys.argv[1]
import atelie_test as A
from playwright.sync_api import sync_playwright
RIG = "()=>window.__MS.D.actors.map((a,i)=>window.__MS.rig(i))"
def page(t, url, ready):
    p = t.c.new_page(); p.on("pageerror", lambda e: t.bad("помилка JS: " + str(e)[:160])); p.on("dialog", lambda d: d.accept()); p.goto(A.BASE + url, wait_until="load"); p.wait_for_function(ready, timeout=60000)
    t.p.close(); t.p = p; p.wait_for_timeout(1200); p.evaluate("()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); return p
def u_riukzak(t, name):
    """кнопка гри, а не прямий запис: саме так герой потрапляє в рюкзак в учня"""
    t.tap("[data-a=menu]", 200); t.tap("[data-a=bag]", 200); t.tap("[data-a=bh]", 500); q = t.p.locator(".skr-dlg input").first; q.fill(name); t.tap("#skrOk"); t.p.wait_for_selector("#skrOk", state="detached", timeout=20000); t.p.wait_for_timeout(300); t.ev("document.querySelectorAll('.skr-nx,.skr-dlg').forEach(e=>e.remove())")
def main():
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None, args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] + (["--headless=shell"] if os.environ.get("CHROMIUM") else []))
        t = A.T(b, "tel"); t.w = "atelie"; t.new("/atelie/?vse=1"); t.ev(A.HERO, "A")
        t.ev("localStorage.setItem('trofei',JSON.stringify({dvobii:1,roboarena:2,fortetsia:3,vektor:4}))")
        t.tap("[data-a=free]", 300)
        for k in ("dvobii", "roboarena", "fortetsia", "vektor"): t.slot("tr"); t.tap(f"[data-a=tr][data-k={k}]", 60)
        t.p.wait_for_timeout(500); u_riukzak(t, "Лялька"); t.slot("body"); t.tap("[data-h=hlo]", 150); u_riukzak(t, "Хлопчик")
        t.slot("body"); t.tap("[data-a=mine]", 300); A.beru(t, "Мій друг"); t.p.wait_for_selector("#fit canvas", timeout=8000); t.p.wait_for_timeout(400); t.tap("[data-a=fitok]", 300); u_riukzak(t, "Малюнок")
        R = t.ev("SKR.list({kind:'hero'}).then(async l=>{const o={};for(const r of l){const f=await SKR.get(r.id);o[r.name]=[r.id,!!f.look,!!r.look]}return o})")
        t.ok(R.get("Лялька", [0, 0])[1] and R.get("Малюнок", [0, 0])[1], f"у рюкзаку немає даних для 3D: {R}"); t.ok(not any(v[2] for v in R.values()), "список рюкзака тягне важкі дані")
        # МультСтудія
        t.w = "mult"; page(t, "/seredovyshcha/multstudiia/?set=1", "window.__MS&&window.SKR&&__MS.D")
        K = t.ev("async ids=>{const o=[];for(const i of ids){const l=JSON.parse((await SKR.get(i)).look);o.push([l.b&&l.b.g||'',Object.keys(l.w.tr.on).sort().join()])}return o}", [R["Лялька"][0], R["Хлопчик"][0], R["Малюнок"][0]])
        t.ok(K == [["d", "back,chest,hand,head"], ["h", "back,chest,hand,head"], ["", "back,chest,hand,head"]], f"трофеї чи хлопчик з дівчинкою не дійшли до рюкзака: {K}")
        for n in ("Лялька", "Малюнок", "Мій друг"): t.ev("async id=>__MS.takeRec(await SKR.get(id))", R[n][0])
        t.p.wait_for_function("()=>{const L=__MS.D.actors.map((a,i)=>__MS.rig(i));return L.length===3&&L[0].doll&&L[1].gear&&L[2].vol}", timeout=30000)
        t.p.wait_for_timeout(500); q = t.ev(RIG); t.ok(q[0].get("tr") == 4 and q[1].get("tr") == 4, f"трофеї не на героях: {q[0].get('tr')}, {q[1].get('tr')}")
        t.ok(t.ev(RIG)[1]["fc"], "обличчя малюнка не знайдене: герой не кліпатиме й не говоритиме")
        t.ev("()=>{__MS.D.actors.forEach(a=>a.script=[{a:'wave'},{a:'say',t:'Привіт'}]);__MS.play({all:1})}"); seen = [set(), set()]; said = False
        for _ in range(14):
            q = t.ev(RIG)
            for i in (0, 1): seen[i].add(str([q[i]["armL"], q[i]["armR"]]))
            said = said or bool(q[0]["say"]); t.p.wait_for_timeout(250)
        for i, n in enumerate(("лялька", "малюнок")): t.ok(len(seen[i]) > 2, f"{n} не махає рукою")
        t.ev("__MS.stopPlay(false)"); t.shot("mult"); t.ev("()=>document.querySelector('#pad [data-m=big]').click()"); t.p.wait_for_timeout(1500)
        t.p.reload(); t.p.wait_for_function("()=>window.__MS&&__MS.D&&__MS.D.actors.length===3&&(L=>L[0]&&L[0].doll&&L[1]&&L[1].gear)(__MS.D.actors.map((a,i)=>__MS.rig(i)))", timeout=60000); print("✓ МультСтудія", flush=True)
        # Простір 3D
        t.w = "prostir"; page(t, "/prostir-3d/", "window.P3&&window.SKR"); n0 = t.ev("P3.strokes.length")
        for i, n in enumerate(("Лялька", "Малюнок")):
            t.tap("#bFromSkr", 400); A.beru(t, n); t.p.wait_for_selector("[data-how=live]", timeout=8000); t.tap("[data-how=live]"); t.p.wait_for_function("n=>P3.strokes.length===n", arg=n0 + i + 1, timeout=30000); t.p.wait_for_timeout(600)
            t.tap("[data-a='s:act']", 300); t.tap("[data-a='w:wave']", 300)
        t.shot("prostir"); ACT = "()=>P3.strokes.filter(o=>o.userData.look).map(o=>[o.userData.act,!!o.userData.tick])"; t.ok(t.ev(ACT) == [["wave", True]] * 2, f"герої не махають: {t.ev(ACT)}"); t.p.wait_for_timeout(2500)
        t.p.reload(); t.p.wait_for_function("window.P3&&window.SKR"); t.ev("P3.restored"); t.p.wait_for_timeout(2500); t.ok(t.ev(ACT) == [["wave", True]] * 2, f"після перезавантаження герої не живі: {t.ev(ACT)}"); print("✓ Простір 3D", flush=True); b.close()
    print("✅ живий герой" if not A.FAIL else "❌ живий герой: " + str(len(A.FAIL))); return 1 if A.FAIL else 0
if __name__ == "__main__": sys.exit(main())
