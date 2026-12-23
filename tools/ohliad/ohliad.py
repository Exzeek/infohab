"""Огляд середовищ: знімки й виміри на телефоні, планшеті, ноутбуці. Сайту не змінює."""
import json, os, sys
from playwright.sync_api import sync_playwright
part, total = int(sys.argv[1]), int(sys.argv[2])
B = "http://localhost:8765"
ENVS = ["bdzhilka","dokument","dyzain","fizlab","fotolab","git","hralab","internet","istoriialab","kaviarnia","kibershchyt","klaviatura","kodstudiia","merezha","myshka-klaviatura","pk","poshta","prezentatsiia","providnyk","roboarena","rozum","sortuvannia","tablytsi","vektor","zalizo","HM"]
VP = {"tel": (390, 844, True), "plan": (820, 1180, True), "nout": (1366, 768, False)}
os.makedirs("out", exist_ok=True)
MEAS = r"""()=>{
 const vw=innerWidth,vh=innerHeight,vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05};
 const scr=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(s.overflowX)&&p.getBoundingClientRect().right<=vw+2)return /auto|scroll/.test(s.overflowX)?'scroll':'cut'}return ''};
 const id=e=>(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+' «'+(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40)+'»');
 const o={vw,vh,sw:document.scrollingElement.scrollWidth,sh:document.scrollingElement.scrollHeight,over:[],small:{},tiny:[],cover:[]};
 for(const e of document.querySelectorAll('body *')){ if(!vis(e)||e.closest('svg')&&e.tagName!=='svg'||e.closest('section.envt'))continue; const r=e.getBoundingClientRect();
  if(r.right>vw+3&&r.left<vw&&o.over.length<12){const k=scr(e);if(k!=='scroll')o.over.push(id(e)+' право '+Math.round(r.right)+(k?' обрізано':''))}
  const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
  if(own){const f=parseFloat(getComputedStyle(e).fontSize);if(f<12.5){const k=f.toFixed(1);(o.small[k]=o.small[k]||[]).length<6&&o.small[k].push(id(e))}}
  if(/^(BUTTON|A|INPUT|SELECT)$/.test(e.tagName)&&r.top<vh&&r.bottom>0&&r.left<vw&&(r.height<34||r.width<30)&&e.type!=='checkbox'&&e.type!=='radio'&&o.tiny.length<14)o.tiny.push(id(e)+' '+Math.round(r.width)+'×'+Math.round(r.height));
  if(/^(BUTTON)$/.test(e.tagName)&&r.top>=0&&r.bottom<=vh&&r.left>=0&&r.right<=vw&&!document.querySelector('dialog[open]')){const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(t&&!e.contains(t)&&!t.contains(e)&&o.cover.length<8)o.cover.push(id(e)+' під '+id(t).slice(0,50))}
 }
 const rc=s=>{const e=document.querySelector(s);if(!e||!vis(e))return null;const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]};
 o.app=rc('#app');o.side=rc('.k-side');o.top=rc('.k-top');o.task=rc('#kTasks li');o.appScroll=document.querySelector('#app')?[document.querySelector('#app').scrollHeight,document.querySelector('#app').clientHeight]:null;
 o.dlg=[...document.querySelectorAll('dialog[open],.driver-popover')].map(d=>d.textContent.trim().replace(/\s+/g,' ').slice(0,200));
 return o}"""
def axe(pg):
    try:
        if not pg.evaluate("!!window.axe"): pg.add_script_tag(url=B + "/tools/vendor/axe.min.js")
        r = pg.evaluate("()=>axe.run(document,{runOnly:['color-contrast','button-name','label']}).then(r=>r.violations.flatMap(v=>v.nodes.slice(0,8).map(n=>v.id+': '+n.target.join(' ')+' '+((n.any[0]||{}).data||{}).contrastRatio+' '+n.html.slice(0,80))))")
        return r
    except Exception as e: return ["axe: " + str(e)[:100]]
close = "document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelectorAll('.driver-popover-close-btn').forEach(b=>b.click())"
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    for i, env in enumerate(ENVS):
        if i % total != part: continue
        url = "/hramaisternia/" if env == "HM" else f"/seredovyshcha/{env}/"
        rep = {}
        for v, (w, h, t) in VP.items():
            ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=t, is_mobile=t, device_scale_factor=1)
            pg = ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
            pg.on("console", lambda m: errs.append("console: " + m.text[:200]) if m.type == "error" else None)
            pg.on("dialog", lambda d: d.accept())
            R = rep[v] = {}
            shot = lambda n: pg.screenshot(path=f"out/{env}-{v}-{n}.jpg", type="jpeg", quality=60, timeout=20000)
            try:
                pg.goto(B + url, wait_until="load", timeout=40000); pg.wait_for_timeout(2600)
                shot("0-vkhid"); R["vkhid"] = pg.evaluate(MEAS)["dlg"]
                try: keys = pg.evaluate("typeof SETS==='object'?Object.entries(SETS).map(([k,s])=>[k,s.name,s.cls||'',s.norm||'',s.tasks.map(t=>t.t.replace(/<[^>]+>/g,''))]):[]")
                except Exception: keys = []
                rep["sets"] = keys
                pg.evaluate(close)
                for n, k in enumerate(keys or [[None]]):
                    if n and v == "plan": continue
                    if k[0]:
                        pg.goto(B + url + "?set=" + k[0], wait_until="load", timeout=40000); pg.wait_for_timeout(1800)
                        pg.evaluate(close); pg.wait_for_timeout(300)
                    shot(f"1-{k[0] or 'start'}")
                    m = R[k[0] or "start"] = pg.evaluate(MEAS)
                    if n == 0:
                        m["axe"] = axe(pg)
                        if v == "tel" and pg.locator("#kTog").count():
                            pg.evaluate("document.querySelector('#kTog').click()"); pg.wait_for_timeout(500); shot("2-zavdannia")
                        if pg.locator("#kSubmit").count():
                            pg.evaluate("document.querySelector('#kSubmit').click()"); pg.wait_for_timeout(1500); shot("3-rezultat"); R["rez"] = pg.evaluate(MEAS); R["rez"]["axe"] = axe(pg)
            except Exception as e:
                R["ZBII"] = str(e)[:300]
                try: shot("zbii")
                except Exception: pass
            R["errs"] = list(dict.fromkeys(errs))[:10]
            ctx.close()
        json.dump(rep, open(f"out/{env}.json", "w"), ensure_ascii=False, indent=1)
        print(env, {v: (rep[v].get("ZBII"), len(rep[v]["errs"])) for v in VP}, flush=True)
    b.close()
