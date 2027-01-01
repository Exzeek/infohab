#!/usr/bin/env python3
"""Одна помилка знижує оцінку лише раз, а час її не знижує (він сказав «Так, виправ усюди» і «Так, прибери всюди», 1.01.2027): python3 tools/otsinka_raz_test.py http://localhost:8765 [i/n]
1) у жодній сторінці уроку немає окремого штрафу за кількість помилок;
2) по уроку кожного класу й виду: вправи розв'язано з помилками, оцінка дорівнює сумі балів, рядок під нею складається саме в цю оцінку, про штраф за помилки ані слова.
SHOTS=тека — знімки результату."""
import glob, os, re, sys
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; B = (A[0] if A and A[0].startswith("http") else "http://localhost:8765").rstrip("/"); R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SHOTS = os.environ.get("SHOTS"); bad = []
def ok(c, t): print("✅" if c else "❌", t, flush=True); c or bad.append(t)
SH = next((tuple(map(int, x.split("/"))) for x in A if re.fullmatch(r"\d+/\d+", x)), (0, 1))
P = sorted(glob.glob(R + "/a/*/index.html")); old = [p[len(R):] for p in P if re.search(r"-\s*2\)\)?\s*\*\s*0?\.25|[Шш]траф за помилки|errPen", open(p, encoding="utf8").read())]
ok(not old, f"окремого штрафу за помилки немає в {len(P)} сторінках {old[:3]}")
TXT = re.compile(r"(?:timePen|tPen|pTime|penTime|pT)\s*=\s*(?:T|s)\s*<=|T<=NORM(?:_TOTAL)?(?:\*1\.5)?;\s*if\(grade|[Шш]траф за час|За час знято|час у межах норми|оцінка (?:за час|з урахуванням часу)|[Чч]ас впливають на оцінку")
import itertools
slow = [p[len(R):] for p in itertools.chain(*(glob.glob(R + x) for x in ("/a/*/*.html", "/seredovyshcha/kit.js", "/seredovyshcha/*/index.html", "/*/index.html", "/*-klas/**/index.html", "/index.html"))) if TXT.search(open(p, encoding="utf8", errors="ignore").read())]
SH[0] == 0 and ok(not slow, f"час ніде не знижує оцінки й тексти цього не кажуть {sorted(set(slow))[:5]}")
# рушій уроку: усі сторінки, де його видно (window.computeGrade)
E = [p for p in P if "window.computeGrade=compute" in (s := open(p, encoding="utf8").read())]; L = E[SH[0]::SH[1]]; kinds = {}; no = []
with sync_playwright() as pw:
    ex = os.environ.get("CHROME_PATH") or None; b = pw.chromium.launch(executable_path=ex, args=["--no-sandbox"] if ex else []); c = b.new_context(viewport={"width": 360, "height": 654}, has_touch=True, is_mobile=True, locale="uk-UA", service_workers="block"); c.route(lambda u: not u.startswith(B), lambda r: r.abort())
    for p in L:
        u = p[len(R):-len("index.html")]; g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:120])); g.goto(B + u, wait_until="domcontentloaded")
        # 6 вправ з першої спроби, решта з другої або третьої; половина місії з помилками
        r = g.evaluate("""()=>{const S=window.__LS.S,L=window.__LS.L,n=L.ex.length;L.ex.forEach((e,i)=>{const t=i<6?0:i%2+1;S.ex[i]={tries:t,done:true,pts:t===0?1:t===1?.5:0}});const I=S.m.items||[];I.forEach((x,i)=>{x.err=i%3+1;x.done=true});S.m.score=.75;S.m.errors=9;S.t0=Date.now()-9e6;S.tEnd=0;const r=computeGrade();
          const E=S.ex?L.ex.reduce((s,e,i)=>s+S.ex[i].pts,0)/n:0;return{g:r.grade,P:.6*E+.4*.75,T:r.timePen||0,dovho:r.T,er:r.errors,ots:!!window.OTS}}""")
        g.click("[data-t=res]"); g.wait_for_timeout(120); t = g.inner_text("#rPen"); w = round(12 * r["P"] - r["T"] + 1e-6); m = re.findall(r"Разом ([\d,]+), тож оцінка (\d+)", t); q = [float(x.replace(",", ".")) for x in re.findall(r"([\d,]+)(?: бал\w*)? із [74],", t)]
        good = r["g"] == g.inner_text("#rGrade") == str(r["g"]) or g.inner_text("#rGrade") == str(r["g"]); good = good and abs(r["g"] - (12 * r["P"] - r["T"])) <= .6 and m and int(m[0][1]) == r["g"] and abs(sum(q) - r["T"] - float(m[0][0].replace(",", "."))) < .01 and r["er"] > 5 and r["dovho"] > 5000 and not r["T"] and "час" not in t.lower() and "помил" not in t and not er
        if not good: no.append(u); print("  ", u, r, t, er, flush=True)
        k = re.search(r"grade:\s*(\d+)", open(p, encoding="utf8").read()); k = k[1] if k else "5"
        if SHOTS and k not in kinds: kinds[k] = 1; g.locator("#rPen").scroll_into_view_if_needed(); g.screenshot(path=f"{SHOTS}/r{k}-{SH[0]}.png")
        g.close()
    # лабораторії, ігри на урок, квести й архівні уроки зі своїм підрахунком: той самий стан із 0 і з 9 помилками понад бал дає ту саму оцінку
    K = [("grade();function", "(()=>{S.st.forEach((s,i)=>{s.done=true;s.pts=i%2?1:.5;s.err=0;s.tries=i%2?0:1});const a=grade();S.st.forEach(s=>s.err=9);const b=grade();return[a.g,b.g,12*b.sh-b.tPen]})()", "function share(){return S.st"),
         ("острів", "(()=>{const G=eval(typeof grade==='function'?'grade':'calc');S.lv.forEach((l,i)=>{l.done=true;l.pts=i%2?1:.5;l.fails=0});const a=G();S.lv.forEach(l=>l.fails=9);const b=G();return[a.g,b.g,12*b.share-b.tPen]})()", "S.lv.forEach(l=>{pts+=l.pts"),
         ("розділ", "(()=>{const a=compute();S.lab.errs=(S.lab.errs||0);const n=S.ex.length||EX.length;for(let i=0;i<n;i++){const k=Array.isArray(S.ex)?i:(Object.keys(S.ex)[i]??(EX[i].id??i));S.ex[k]=Object.assign(S.ex[k]||{},{done:true,pts:i%2?1:.5,tries:i%2?0:1})}S.lab.score=.8;const b=compute();S.lab.errs=20;const c=compute();return[b.grade,c.grade,c.base!=null?c.base-c.pTime:12*c.P-c.timePen]})()", "S.lab.score"),
         ("архів 6", "(()=>{G.lab.score=.8;EX.forEach((e,i)=>{const st=G.ex[e.id]||G.ex[i];if(st){st.done=true;st.pts=i%2?1:.5;st.tries=i%2?0:1}});const b=compute();G.lab.errs=20;const c=compute();return[b.grade,c.grade,Math.min(12*c.P-c.timePen,c.grade+.5)]})()", "G.lab.errs, T=totalT()"),
         ("квест", "(()=>{Q.firstXP.forEach((x,i)=>Q.firstXP[i]=0);const m=maxXP();Q.firstXP[0]=Math.round(m*.8);Q.errDone=0;const b=compute();Q.errDone=20;const c=compute();return[b.grade,c.grade,12*c.P-c.timePen]})()", "Q.firstXP.reduce"),
         ("лабораторія 8", "(()=>{T.forEach((t,i)=>{st.ok[i]=1;st.tries[i]=i%2?1:2});const c=calc();return[c.g,c.g,12*c.frac-c.pT]})()", "got+=n<=1?1:n===2"),
         ("розрахунки", "(()=>{EX.forEach((e,i)=>{const st=exState(e.id);st.done=true;st.pts=i%2?1:.5;st.tries=i%2?0:1});S.labScore=.8;S.labSubs=1;const b=calc();EX.forEach(e=>exState(e.id).tries=Math.max(2,exState(e.id).tries));const c=calc();return[b.g,c.g,c.base-c.penTime]})()", "S.labSubs)?0:Math.max"),
         ("презентація", "(()=>{G.practicalFirst={correct:8,total:10};G.finalFirst={correct:9,total:10};const b=compute();G.finalAttempts=9;const c=compute();return[b.grade,c.grade,12*c.P-c.timePen]})()", "0.5*E+0.25*Pr+0.25*F")]
    n2 = 0; no2 = []
    for p in P if SH[0] == 0 else []:
        s = open(p, encoding="utf8").read(); k = next((x for x in K if x[2] in s and "window.computeGrade=compute" not in s), None)
        if not k: continue
        n2 += 1; g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:120])); # частина сторінок ховає підрахунок у замиканні: на час перевірки відкриваємо до нього дверцята
        t = s.replace("function compute(){", "window.__t=x=>eval(x);function compute(){", 1).replace("function calc(){", "window.__t=x=>eval(x);function calc(){", 1); g.route(re.compile("/" + p.split("/")[-2] + "/$"), lambda r: r.fulfill(body=t, content_type="text/html; charset=utf-8"))
        g.goto(B + p[len(R):-len("index.html")], wait_until="domcontentloaded"); g.wait_for_timeout(150)
        try: a, b_, w = g.evaluate("x=>(window.__t||eval)(x)", k[1]); good = a == b_ and abs(b_ - max(1, min(12, w))) <= .51
        except Exception as e: a = b_ = w = str(e)[:160]; good = False
        if er or not good: no2.append(p[len(R):]); print("  ", k[0], p[len(R):], a, b_, w, er, flush=True)
        g.close()
    SH[0] == 0 and ok(n2 >= 28 and not no2, f"лабораторії, ігри, квести й архівні уроки: {n2} сторінок, зайві помилки оцінку не міняють, не збіглося {len(no2)}")
    ok(not no, f"частина {SH[0]}/{SH[1]}: {len(L)} уроків, оцінка дорівнює сумі балів, не збіглося {len(no)}"); b.close()
print("РАЗОМ:", "усе гаразд" if not bad else f"{len(bad)} не пройшло"); sys.exit(1 if bad else 0)
