#!/usr/bin/env python3
"""Пояснення після помилки й режими оцінки (аудит, робота 4). python3 tools/otsinka_test.py http://localhost:8765
1) кожна вправа з data/zmist/pidkazky.json: до помилки підказок немає, далі запитання → підказка → пояснення → нове завдання, яке проходиться;
2) чотири режими: що рахується, що бачить учень; 3) учитель вибирає контрольний на «Провести урок» або в Пульті, учень отримує його за кодом,
здає, оцінка в Пульті, після перезавантаження перескласти не можна; 4) у Пульті видно, скільки робіт галереї чекає. SHOTS=тека — знімки."""
import json, os, pathlib, re, sys
T = pathlib.Path(__file__).resolve().parent
src = (T / "ekrany_test.py").read_text(encoding="utf-8")
exec(src[:src.index("PUP = [")])   # підміна Firebase з тими самими правилами запису: BASE, SHOTS, DB, get, setv, ok, FB, INIT
D0 = json.loads((T / "data/zmist/pidkazky.json").read_text(encoding="utf-8"))
a_, n_ = map(int, os.environ.get("SHARD", "1/1").split("/"))   # SHARD=1/3 — частина уроків; режими й шлях учитель → учень лише в першій
KODY = os.environ.get("KODY", "").split(",") if os.environ.get("KODY") else None
D = {i: d for j, (i, d) in enumerate(D0.items()) if j % n_ == a_ - 1 and (not KODY or d["kod"] in KODY)}; FIRST = next(iter(D0))
WRONG = """(w)=>{/* неправильна відповідь № w у відкритій вправі або в новому завданні; w<0 — правильна */
 const c=document.querySelector('#exList>.card:not(.lf-off)'),box=c.querySelector('.ots-new')||c,n=!!c.querySelector('.ots-new'),i=[...document.querySelectorAll('#exList>.card')].indexOf(c),e=n?L.pid.x[i].n:L.ex[i],q=s=>[...box.querySelectorAll(s)];
 if(e.type==='choice'){const k=w<0?e.a:e.o.map((_,j)=>j).filter(j=>j!==e.a)[w];box.querySelector('.opt[data-i="'+k+'"]').click()}
 else if(e.type==='input'||e.type==='number'){const f=box.querySelector('input');f.value=w<0?(e.type==='number'?e.a:e.a[0]):e.type==='number'?[1000,7,55,13].filter(x=>x!==e.a)[w]:['байт','секунда','метр','вітер'].filter(x=>!(e.re?new RegExp(e.re,e.flags==null?'i':e.flags).test(x):e.a.includes(x)))[w];f.dispatchEvent(new Event('input',{bubbles:true}))}
 else if(e.type==='chips')q('.row').forEach((r,j)=>r.querySelectorAll('.chip')[w<0?e.rows[j][1]:j===w%e.rows.length?(e.rows[j][1]+1)%e.cats.length:e.rows[j][1]].click());
 else if(e.type==='match'){for(let k=0;k<e.pairs.length;k++){const p=box.querySelectorAll('.ots-p')[k];if(p.querySelector('span:not(.nil)'))p.click()}
  const n=e.pairs.length,t=e.pairs.map((_,j)=>j);if(w>=0){const a=w%n,b=(w+1)%n;[t[a],t[b]]=[t[b],t[a]]}t.forEach((d,j)=>{box.querySelectorAll('.ots-p')[j].click();[...box.querySelectorAll('.ots-bank .opt')].find(b=>b.textContent===e.pairs[d][1]).click()})}
 else if(e.type==='order'){while(box.querySelector('.step button'))box.querySelector('.step button').click();const t=e.items.map((_,j)=>j);if(w>=0){const a=w%(t.length-1);[t[a],t[a+1]]=[t[a+1],t[a]]}t.forEach(j=>[...box.querySelectorAll('.chips .chip')].find(b=>b.textContent===e.items[j]).click())}
 else{const R=q('tbody tr');R.forEach(r=>r.getAttribute('aria-checked')==='true'&&r.click());const B=e.rows.map((r,j)=>r[r.length-1]?j:-1).filter(j=>j>=0);(w<0?B:w===0?[e.rows.findIndex(r=>!r[r.length-1])]:w===1?(B.length>1?B.slice(0,1):[...B,e.rows.findIndex(r=>!r[r.length-1])]):B.concat(e.rows.findIndex(r=>!r[r.length-1]))).forEach(j=>R[j].click())}
 const btn=[...box.querySelectorAll('.actions .btn')].filter(b=>b.getClientRects().length).pop();btn.click();const F=[...c.querySelectorAll('.fb')].filter(f=>f.textContent).pop();return F.textContent}"""
SEE = "(s)=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length).map(e=>e.textContent.trim().slice(0,60))"
NOISE = ".hintbtn,.hw,.unt,.shl-h,.attn-tag,.attn-new,.skipb,.gx-react,#p-ex .hints"
CONTR = """()=>{const F=[...document.querySelectorAll('.ots .fb,.ots-line,.ots-top')].filter(f=>f.getClientRects().length&&f.textContent),P=c=>{const x=document.createElement('canvas').getContext('2d',{willReadFrequently:true});x.fillStyle=c;x.fillRect(0,0,1,1);return[...x.getImageData(0,0,1,1).data]},L=c=>{const v=c.slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
 return F.map(f=>{let n=f,b=[0,0,0,0];while(n&&b[3]<250){b=P(getComputedStyle(n).backgroundColor);n=n.parentElement}const a=L(P(getComputedStyle(f).color)),z=L(b);return[Math.round(10*(Math.max(a,z)+.05)/(Math.min(a,z)+.05))/10,parseFloat(getComputedStyle(f).fontSize),f.textContent.slice(0,40)]})}"""
def plain(s): return re.sub(r"[«»\"'’.,:;!?()\s]+", " ", str(s).lower()).strip()
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH") or os.environ.get("CHROMIUM")
    b = p.chromium.launch(args=["--no-sandbox"] if ex else [], **({"executable_path": ex} if ex else {})); errs = []
    def ctx(uid, w, h, dark=False):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", has_touch=w < 1000, is_mobile=w < 1000, color_scheme="dark" if dark else "light"); c.add_init_script(INIT % (FB, uid, uid)); g = c.new_page(); g.set_default_timeout(20000)
        g.on("dialog", lambda d: d.accept()); g.on("pageerror", lambda e: errs.append(g.url[-40:] + ": " + str(e)[:160])); return g
    def shot(g, n): SHOTS and g.screenshot(path=f"{SHOTS}/{n}.png")
    def lesson(g, i, m=""):
        g.goto(f"{BASE}/a/{i}/{m}"); g.wait_for_function("window.__LS&&window.__LF&&document.querySelector('.lf-n')"); g.wait_for_timeout(400); g.click('nav.tabs [data-t="ex"]'); g.wait_for_timeout(250)
    def nomer(g, k): g.evaluate("k=>document.querySelectorAll('#p-ex .lf-n')[k].click()", k); g.wait_for_timeout(120)
    def maist(g, s): g.evaluate("s=>{const I=__LS.S.m.items;I.forEach(x=>{x.done=true});__LS.api.report({score:s,items:I})}", s)
    def res(g): g.click('nav.tabs [data-t="res"]'); g.wait_for_timeout(200); return g.inner_text("#rPen").strip()
    rig = lambda g: g.evaluate("document.documentElement.scrollWidth-innerWidth")
    for i, d in D.items():
        for w, h, dark in ((360, 654, True), (1366, 768, False)):
            g = ctx("u", w, h, dark); lesson(g, i); N = g.evaluate("L.ex.length"); err = []; low = []
            for k in range(N):
                nomer(g, k); x = d["x"][k]; e = g.evaluate("k=>L.ex[k]", k)
                if g.evaluate(SEE, NOISE): err.append(f"В{k+1}: підказка до першої спроби {g.evaluate(SEE, NOISE)}")
                t = [g.evaluate(WRONG, q) for q in range(3)]; low += g.evaluate(CONTR); pr = [e["o"][e["a"]]] if e["type"] == "choice" else [str(e["a"])] if e["type"] == "number" else (e.get("a") or [])[:1] if e["type"] == "input" else []
                if "Подумай" not in t[0] or "Підказка" not in t[1] or "Розбираємо" not in t[2]: err.append(f"В{k+1}: порядок {t}")
                if any(plain(q) and re.search(r"(?<!\w)" + re.escape(plain(q)) + r"(?!\w)", plain(t[0])) and not re.search(r"(?<!\w)" + re.escape(plain(q)) + r"(?!\w)", plain(e["q"])) for q in pr) or "undefined" in "".join(t) or re.search(r"\{\w\}", "".join(t)): err.append(f"В{k+1}: у запитанні відповідь або порожнє місце: {t[0]}")
                if g.evaluate(SEE, NOISE): err.append(f"В{k+1}: зайве після помилки {g.evaluate(SEE, NOISE)}")
                if rig(g) > 1: err.append(f"В{k+1}: ширше за екран на {rig(g)}")
                if k % 2: z = g.evaluate(WRONG, 0); (("Підказка" in z) or err.append(f"В{k+1}: нове завдання без підказки: {z}"))
                if k == 1: g.evaluate(WRONG, 1)   # друга помилка в новому завданні: вправу закрито без бала
                else:
                    z = g.evaluate(WRONG, -1)
                    if "Правильно" not in z: err.append(f"В{k+1}: нове завдання не проходиться: {z}")
                if k in (0, 2, 7): shot(g, f"{d['kod']}-v{k+1}-{w}")
            st = g.evaluate("L.ex.map((_,k)=>[__LS.S.ex[k].done,__LS.S.ex[k].pts])")
            ok(not err and all(s[0] for s in st) and st[1][1] == 0 and all(s[1] == .5 for j, s in enumerate(st) if j != 1), f"{d['kod']}, {w} px: {N} вправ, запитання → підказка → пояснення → нове завдання" + ("" if not err else ": " + "; ".join(err[:6])) + ("" if all(s[0] for s in st) else f" {st}"))
            bd = [x for x in low if x[0] < 4.5 or x[1] < 16]; ok(not bd, f"{d['kod']}, {w} px: тексти після помилки читаються ({len(low)}, контраст від {min(x[0] for x in low)})" + (f": {bd[:3]}" if bd else ""))
            g.context.close()
        if i != FIRST: continue
        # режими: та сама робота — 8 правильно відразу, дві після помилки; майстерня 90 %
        want = {"n": (12, "Помилок"), "z": None, "k": None, "b": None}
        for m in "nzkb":
            g = ctx("m" + m, 360, 654, True); lesson(g, i, "?rezhym=" + m); N = g.evaluate("L.ex.length")
            for k in range(N):
                nomer(g, k)
                if k < 2:
                    t = g.evaluate(WRONG, 0)
                    if m == "k": ok("прийнято" in t and "Ще не так" not in t, "контрольна: відповідь прийнято, правильність не видно") if k == 0 else None; continue
                t = g.evaluate(WRONG, -1)
            g.evaluate("__LS.S.t0=Date.now()-40*60000"); maist(g, .9); g.wait_for_timeout(100); r0 = res(g); gr0 = g.evaluate("computeGrade().grade"); shot(g, f"rez-{m}-do"); g.click("#finish"); g.wait_for_timeout(300); r = g.inner_text("#rPen").strip(); q = g.evaluate("computeGrade()"); gr = g.evaluate("__LS.S.frozen.grade"); line_ = g.evaluate("G5line('А','5-Б')").split("|"); shot(g, f"rez-{m}")
            print("   ", m, gr, r)
            tx = {"n": gr == 12, "z": gr == 11 and "за помилки" not in r, "k": gr0 is None and gr == 10 and "Оцінка буде" in r0, "b": gr is None and line_[7] == "—" and "без оцінки" in r}[m]
            ok(tx and "за час" not in r, f"режим {m}: оцінка {gr}, 40 хвилин на неї не вплинули"); ok(rig(g) <= 1, f"режим {m}: результат уміщається на телефоні")
            if m == "k":
                g.click("#otsR"); g.wait_for_timeout(300); c = g.evaluate("[document.querySelectorAll('#exList>.card.ots-no').length,document.querySelectorAll('#exList>.card.done').length]"); ok(c == [2, N], f"контрольна: після завершення видно дві помилки з поясненням {c}"); nomer(g, 0); shot(g, "rozbir-k"); ok("Неправильно" in g.inner_text("#exList>.card:not(.lf-off) .fb"), "контрольна: пояснення біля помилки")
            g.context.close()
        g = ctx("kt", 1366, 768); lesson(g, i, "?rezhym=kt"); [(nomer(g, k), g.evaluate(WRONG, -1)) for k in range(N)]; maist(g, 1); g.evaluate("__LS.S.t0=Date.now()-40*60000"); res(g); g.click("#finish"); g.wait_for_timeout(200); ok(g.evaluate("__LS.S.frozen.grade") == 11 and "за час знято 1" in g.inner_text("#rPen"), "контрольний із часом: 40 хвилин знімають 1 бал, і це написано"); g.context.close()
        # майстерня: підказка лише після помилки
        for m in "zk":
            g = ctx("ma" + m, 1366, 768); g.goto(f"{BASE}/a/{i}/?rezhym={m}"); g.wait_for_timeout(900); g.click('nav.tabs [data-t="mission"]'); g.wait_for_timeout(700); a = g.evaluate(SEE, ".ms-hb,.ms-hint"); ok(not a, f"майстерня ({m}): до помилки підказки немає {a}"); g.context.close()
    # учитель → учень → Пульт
    if FIRST not in D:
        ok(not errs, "помилок сторінок немає " + "; ".join(errs[:4])); b.close(); print("❌ " + str(len(bad)) if bad else "✅ Пояснення працюють"); sys.exit(1 if bad else 0)
    i = FIRST; kod = D[i]["kod"]; N = 10; t = ctx("teach", 390, 844)
    t.route("**/gal/**", lambda r: r.fulfill(json=True if "admins" in r.request.url else {"a": True, "b": True, "c": True}, headers={"Access-Control-Allow-Origin": "*"}))
    t.goto(f"{BASE}/provesty/#r={kod}"); t.wait_for_selector("#rz"); ok(t.evaluate("document.querySelector('#rz').options.length") == 4, "«Провести урок»: чотири режими"); t.select_option("#rz", "k"); shot(t, "provesty"); ok(t.is_visible("#tmC") and not t.is_checked("#tmC"), "час за замовчуванням на оцінку не впливає"); t.fill("#c", "5-Б"); t.click("#f .big")
    t.wait_for_function("()=>document.querySelector('#cd')&&document.querySelector('#cd').textContent.length===5"); code = t.inner_text("#cd").strip(); S = "s/" + code; t.wait_for_timeout(1900); ix = next(j for j, x in enumerate(get(S)["meta"]["tasks"]) if i in x.get("url", "")); tk = lambda: get(S)["meta"]["tasks"][ix]
    ok(tk().get("rm") == "k" and not tk().get("tm") and t.input_value(f'[data-rm="{ix}"]') == "k", "Пульт: урок почався контрольним"); ok("на перевірці: 3" in t.inner_text("#galQ"), "Пульт: видно, що 3 роботи галереї чекають на перевірку"); shot(t, "pult")
    t.select_option(f'[data-rm="{ix}"]', "n"); t.wait_for_timeout(300); ok(tk()["rm"] == "n", "Пульт: режим змінено на навчальний"); t.select_option(f'[data-rm="{ix}"]', "k"); t.wait_for_timeout(300); ok(rig(t) <= 1, "Пульт: рядок режиму вміщається на телефоні")
    s = ctx("uchen", 360, 654); s.goto(f"{BASE}/klas/?c={code}"); s.wait_for_timeout(600); nm = s.locator("input[type=text]:visible, input:not([type]):visible"); nm.last.fill("Оля К."); s.keyboard.press("Enter"); s.wait_for_function("()=>JSON.parse(localStorage.getItem('live')||'null')"); s.wait_for_timeout(1500)
    lesson(s, i); ok("Контрольна" in s.inner_text("#p-ex .ots-top"), "учень за кодом бачить, що це контрольна"); shot(s, "uchen-k")
    for k in range(N): nomer(s, k); s.evaluate(WRONG, 0 if k < 2 else -1)
    nomer(s, 3); s.wait_for_timeout(5500); r = (get(S)["st"].get("uchen") or {}).get("r"); r = r[ix] if isinstance(r, list) else r[str(ix)]; ok(r.get("d") == N and not r.get("gp") and not r.get("g"), f"Пульт під час контрольної: зроблено {r.get('d')}, оцінки ще немає")
    maist(s, 1); res(s); s.click("#finish"); s.wait_for_timeout(300); gr = s.evaluate("__LS.S.frozen.grade")
    MARK = "[document.querySelectorAll('#exList .ok,#exList .no,#exList .bad,#exList .ots-e,#exList .ots-no').length,!!document.querySelector('#otsR')]"; ok("відкриє вчитель" in s.inner_text("#rPen") and s.evaluate(MARK) == [0, False], f"після контрольної правильних відповідей ще не видно {s.evaluate(MARK)}"); shot(s, "zdano-chekaie"); [s.fill(q, v) for q, v in (("#jName", "Коваль Оля"), ("#jCls", "5-Б")) if s.is_visible(q)]; s.click("#jSend"); s.wait_for_timeout(2500); R = lambda: (lambda q: q[ix] if isinstance(q, list) else q[str(ix)])(get(S)["st"]["uchen"]["r"])
    ok(R().get("g") == gr and "В1~" in str(R().get("w")), f"оцінка {gr} у Пульті, типові помилки теж"); ok(not s.is_visible("#again"), "контрольну не можна пройти знову")
    s.reload(); s.wait_for_timeout(6500); ok(R().get("g") == gr, "після перезавантаження оцінка в Пульті та сама"); s.click('nav.tabs [data-t="ex"]'); ok("відкриє вчитель" in s.inner_text("#p-ex .ots-top") and not s.evaluate(SEE, "#exList .card"), "після перезавантаження вправи закриті, доки вчитель не відкриє відповіді"); s.click('nav.tabs [data-t="res"]'); ok(not s.is_visible("#sendbox") and not s.is_visible("#finish"), "вдруге надіслати не можна"); shot(s, "zdano")
    setv(S + "/st/ihor", {"n": "Ігор П.", "j": 1, "ts": 1, "r": {str(ix): {"v": 1, "d": 3, "t": 15}}}); t.reload(); t.wait_for_selector(f'[data-rv="{ix}"]'); t.wait_for_timeout(1500); ok("Здали 1 з 2" in t.inner_text(f"#tl li:nth-child({ix + 1}) .rz"), "Пульт: видно, що один учень ще пише"); ok(rig(t) <= 1, "Пульт: рядок контрольної вміщається на телефоні"); shot(t, "pult-rv"); t.click(f'[data-rv="{ix}"]'); t.wait_for_timeout(400); ok(tk().get("rv") == 1, "Пульт: учитель відкрив відповіді")
    s.click('nav.tabs [data-t="ex"]'); s.wait_for_function("document.querySelectorAll('#exList>.card.ots-no').length===2", timeout=12000); ok(s.evaluate("document.querySelectorAll('#exList>.card.done').length") == N and "розбір" in s.inner_text("#p-ex .ots-top"), "учень сам побачив розбір: своя відповідь, правильна, пояснення"); nomer(s, 0); shot(s, "rozbir-zhyvyi"); s.wait_for_timeout(900); ok(R().get("g") == gr, "розбір оцінки не змінив")
    t.wait_for_timeout(500); shot(t, "pult-2"); ok(str(gr) in t.inner_text("#tb"), "Пульт показує оцінку в таблиці")
    ok(not errs, "помилок сторінок немає " + "; ".join(errs[:4])); b.close()
print("❌ " + str(len(bad)) if bad else "✅ Пояснення й режими оцінки працюють"); sys.exit(1 if bad else 0)
