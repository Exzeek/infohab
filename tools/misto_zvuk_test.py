#!/usr/bin/env python3
"""Звук міста: чи справді йде сигнал. python3 tools/misto_zvuk_test.py http://localhost:8765 [5 6 …]
До дотику тиша → 🔊 на прогулянці → вулиця й мелодія окремо → вимкнено → вкладка у фоні мовчить → вибір лишився після перезавантаження.
Місто 6: готовий звук, запис з підставного мікрофона (лише на пристрої), прибирання запису, відмова від мікрофона. CHROME_PATH, SHOTS."""
import json, math, os, re, struct, sys, tempfile, wave
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/"); KL = [int(x) for x in sys.argv[2:]] or [5, 6, 7, 8, 9]
SHOTS = os.environ.get("SHOTS"); ex = os.environ.get("CHROME_PATH"); bad = []
def ok(c, t): print("✅" if c else "❌", t); c or bad.append(t)
MIC = os.path.join(tempfile.mkdtemp(), "mic.wav"); w = wave.open(MIC, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000)
w.writeframes(b"".join(struct.pack("<h", int(12000 * math.sin(i * 2 * math.pi * 330 / 48000) * (1 if (i // 12000) % 2 else .1))) for i in range(48000 * 6))); w.close()
LV = "async()=>{let m=0;for(let i=0;i<14;i++){m=Math.max(m,ZVUK.Z.level());await new Promise(r=>setTimeout(r,90))}return +m.toFixed(4)}"
REC = "()=>new Promise(r=>{const q=indexedDB.open('misto-zvuk',1);q.onupgradeneeded=()=>q.result.createObjectStore('z');q.onsuccess=()=>{const x=q.result.transaction('z').objectStore('z').getAll();x.onsuccess=()=>{r(x.result.map(b=>b.size));q.result.close()}}})"
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--use-file-for-fake-audio-capture=" + MIC] + (["--no-sandbox", "--no-zygote", "--use-gl=angle", "--in-process-gpu"] if ex else []), **({"executable_path": ex} if ex else {}))
    errs, net = [], []
    def page(k, w=360, h=654, deny=False):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", has_touch=True, is_mobile=True, permissions=[] if deny else ["microphone"])
        c.add_init_script("window.requestAnimationFrame=c=>setTimeout(()=>c(performance.now()),300)")
        if deny: c.add_init_script("navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('x','NotAllowedError'))")
        c.add_init_script("(o=>{if(localStorage.__t)return;localStorage.__t=1;for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]))})(%s)" % json.dumps({f"env-misto{k}": {"done": {}, "from": 60, "seen": [[8, 0]] * 6}, "mb-list": {"solo": 1}, "misto-lite": "1"}))
        g = c.new_page(); g.set_default_timeout(25000); g.on("pageerror", lambda e: errs.append(f"{k}: " + str(e)[:160])); g.on("request", lambda r: r.method != "GET" and net.append(r.url[:80])); op(g, k); return c, g
    def op(g, k): g.goto(BASE + ("/misto/" if k == 6 else f"/misto/{k}/")); g.wait_for_function("window.CITYV&&window.ZVUK"); g.wait_for_timeout(1200)
    tap = lambda g, s: g.locator(s).first.tap()
    for k in KL:
        c, g = page(k); q = g.evaluate("k=>import('/misto/zvuk-ui.js').then(m=>import('/misto/zvuk.js').then(z=>[m.DEF[k].length===CITY.b.length,m.DEF[k].every(x=>z.LIB[x]),m.LIST.every(x=>z.LIB[x[0]]&&z.LIB[x[0]].n===x[2]),z.CITY[k].far.every(x=>z.LIB[x[0]])]))", k); ok(all(q), f"{k}: у кожної споруди є свій звук")
        ok(g.evaluate("!ZVUK.Z&&!ZVUK.ctx"), f"{k}: до дотику тиша"); tap(g, "#wa"); g.wait_for_function("CITYV.W"); g.wait_for_timeout(500)
        ov = g.evaluate("()=>{const a=document.querySelector('.wc').getBoundingClientRect(),z=document.querySelector('.zb').getBoundingClientRect(),x=document.querySelector('.wx').getBoundingClientRect(),h=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;return[h(a,z),h(x,z),z.right<=innerWidth]}"); ok(ov == [False, False, True], f"{k}: кнопка звуку нічого не закриває")
        tap(g, ".zb"); g.wait_for_function("ZVUK.Z&&ZVUK.Z.running"); g.wait_for_timeout(1500); a = g.evaluate(LV); tap(g, "[data-z=m]"); g.wait_for_timeout(1800); s = g.evaluate(LV); tap(g, "[data-z=m]"); tap(g, "[data-z=s]"); g.wait_for_timeout(2200); m = g.evaluate(LV)
        ok(a > .02 and s > .01 and m > .01, f"{k}: сигнал є: разом {a}, вулиця {s}, мелодія {m}")
        if k == KL[0]:
            tap(g, "[data-z=m]"); g.wait_for_timeout(900); ok(g.evaluate("ZVUK.ctx.state") == "suspended", "обидва вимкнено: тиша"); tap(g, "[data-z=m]"); g.wait_for_timeout(400)
            HID = "v=>{Object.defineProperty(document,'hidden',{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"
            g.evaluate(HID, True); g.wait_for_timeout(900); ok(g.evaluate("ZVUK.ctx.state") == "suspended", "інша вкладка: мовчить"); g.evaluate(HID, False); g.wait_for_function("ZVUK.Z.running")
            op(g, k); ok(g.evaluate("!ZVUK.ctx&&ZVUK.S.on===1&&ZVUK.S.m===1&&ZVUK.S.s===0"), "після перезавантаження вибір лишився, до дотику тиша"); tap(g, "#wa"); g.wait_for_function("ZVUK.Z&&ZVUK.Z.running"); ok(True, "з першим дотиком звук повернувся")
        c.close()
    if 6 in KL:
        c, g = page(6); tap(g, ".zb"); g.wait_for_timeout(400); tap(g, "[data-ed]"); g.wait_for_selector("#zs"); tap(g, "[data-zk=train]"); g.wait_for_timeout(300); S = "JSON.parse(localStorage['env-misto6']).snd"
        ok(g.evaluate(LV) > .03 and g.evaluate(S) == {"0": "train"}, "готовий звук чути, вибір збережено"); tap(g, "[data-rec]"); tap(g, ".zr [data-r]"); g.wait_for_selector(".zr [data-s]"); g.wait_for_timeout(1500); ok(g.evaluate(LV) < .002, "під час запису місто мовчить")
        tap(g, ".zr [data-s]"); g.wait_for_selector(".zr [data-ok]"); g.wait_for_timeout(150); ok(g.evaluate(LV) > .03, "запис чути"); 
        if SHOTS: g.screenshot(path=SHOTS + "/zapys.png")
        tap(g, ".zr [data-ok]"); g.wait_for_timeout(500); ok(re.match("my:", g.evaluate(S)["0"]) and len(g.evaluate(REC)) == 1, "запис збережено на пристрої")
        op(g, 6); g.wait_for_timeout(4500); ok(len(g.evaluate(REC)) == 1, "після перезавантаження запис є"); g.evaluate("()=>{const o=JSON.parse(localStorage['env-misto6']);o.snd={};localStorage['env-misto6']=JSON.stringify(o)}"); op(g, 6); g.wait_for_timeout(4500); ok(g.evaluate(REC) == [], "нічий запис прибрано"); c.close()
        c, g = page(6, deny=True); tap(g, ".zb"); tap(g, "[data-ed]"); g.wait_for_selector("#zs"); tap(g, "[data-rec]"); tap(g, ".zr [data-r]"); g.wait_for_selector(".zn"); ok("Мікрофон не відкрився" in g.inner_text(".zn"), "без мікрофона: пояснення"); tap(g, ".zr [data-x]"); tap(g, "[data-zk=bird]"); g.wait_for_timeout(300); ok(g.evaluate(LV) > .02, "без мікрофона готові звуки працюють"); c.close()
    b.close()
net = [x for x in net if not re.search(r"goatcounter|gc\.zgo", x)]; ok(not net, "нічого не надіслано " + "; ".join(net[:3])); ok(not errs, "без помилок JS " + "; ".join(errs[:3]))
print("❌ Звук міста: " + str(len(bad)) if bad else "✅ Звук міста: усе гаразд"); sys.exit(1 if bad else 0)
