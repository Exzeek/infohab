"""Знімки Фрірайдера: проїзд за записом із tools/fririder_proizd.json до потрібної секунди. python tools/fririder_znimky.py out [слово]"""
import sys, json, os, time
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; ONLY = sys.argv[2] if len(sys.argv) > 2 else os.environ.get("ONLY", "")
PR = json.load(open("tools/fririder_proizd.json"))
PLAY = """([id,acts,upto,pre])=>{const F=window.FR,A=F.ALL||F.MAPS,i=A.findIndex(m=>m.id===id);if(pre)Object.assign(F.P,pre);window.__frHold=true;F.startRun({mode:'free',def:A[i],mapIdx:i});const S=()=>F.S;S().run=true;document.querySelector('#tip').hidden=true;
let p=0,n=0;const N=Math.round(upto*240);for(const [m,k] of acts){if(m&16)F.doTurn();if((m&4)&&!(p&4))F.doVolt('left');if((m&8)&&!(p&8))F.doVolt('right');Object.assign(F.keys,{gas:m&1,brake:m&2,left:m&4?1:0,right:m&8?1:0});for(let q=0;q<k&&n<N&&!S().over;q++,n++)F.step();p=m&15;if(n>=N||S().over)break}return [S().over,S().t,S().got.filter(Boolean).length+'/'+S().got.length,S().tp]}"""
def main():
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"])
        def page(port, w, h, touch=False):
            c = b.new_context(viewport={"width": w, "height": h}, has_touch=touch, is_mobile=touch, device_scale_factor=2 if touch else 1); pg = c.new_page()
            pg.on("pageerror", lambda e: print("ПОМИЛКА", str(e)[:300])); pg.on("console", lambda m: m.type in ("error",) and "404" not in m.text and print("консоль:", m.text[:300]))
            pg.goto(f"http://localhost:{port}/fririder/", wait_until="load"); pg.wait_for_function("window.FR", timeout=60000); pg.wait_for_timeout(1500); return pg
        def shot(pg, n, wait=1800):
            if ONLY and ONLY not in n: return
            t = time.time(); pg.wait_for_timeout(wait); pg.screenshot(path=f"{OUT}/{n}.jpg", type="jpeg", quality=86, timeout=90000); print(n, round(time.time() - t, 1), "с", flush=True)
        def ride(pg, id, at, n, pre=None):
            if ONLY and ONLY not in n: return
            print(n, pg.evaluate(PLAY, [id, PR[id]["a"], at, pre]), flush=True); shot(pg, n)
        if os.environ.get("DO"):
            o = page(8766, 1280, 720); shot(o, "do-pk-golovna"); ride(o, "n4", 9, "do-pk-n4"); o.close()
        g = page(8765, 1280, 720); shot(g, "pk-golovna")
        g.evaluate("()=>{FR.P.un={lys:1,iskry:1};document.querySelector('#hFree').click();document.querySelector('#mapTabs [data-t=new]').click()}"); shot(g, "pk-trasy")
        g.evaluate("()=>{FR.go('ed')}"); shot(g, "pk-roveryst"); 
        ride(g, "n4", 9, "pk-n4")
        for id, ts in SHOTS.items():
            for t in ts: ride(g, id, t, f"pk-{id}-{t}")
        m = page(8765, 390, 844, True); shot(m, "tel-golovna"); ride(m, "e3", 4.2, "tel-e3"); ride(m, "e2", 9, "tel-e2")
        b.close()
SHOTS = {"e1": [3, 8], "e2": [2.5, 9], "e3": [2.6, 9.5], "e4": [6.2], "e5": [8], "e6": [12], "e7": [9], "e8": [12], "e9": [7.5], "e10": [7]}
main()
