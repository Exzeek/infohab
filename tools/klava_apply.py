#!/usr/bin/env python3
"""Уроки 2-4 класу: екранна клавіатура (і ще дві вправи) вміщаються на телефоні й планшеті.
Було: клавіша 3.6rem × 12 у ряді, тобто удвічі ширше за телефон 360 px; літери за краєм не натиснути.
Вставляє <style id="krai"> перед </head> в усі a/*/tNN.html з клавіатурою чи цими вправами. Ідемпотентний.
Перевірка: python3 tools/krai_test.py"""
import glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSS = """<style id="krai">
/* екранна клавіатура ділить ширину порівну (tools/klava_apply.py) */
.kb{width:100%;max-width:49rem;box-sizing:border-box}
.kr{width:100%;justify-content:center}
.key{flex:1 1 0;min-width:0;max-width:3.6rem;padding:0;position:relative;touch-action:manipulation}
.key.wide{flex:1 1 0;width:auto;max-width:24rem}.key.mid{flex:0 1 7rem;width:auto;max-width:7rem}
.key::after{content:"";position:absolute;inset:-.25rem -.18rem}
.anq{max-width:100%}
.aline{flex:0 1 26rem;min-width:0;width:26rem;box-sizing:border-box;overflow-wrap:anywhere}
.anq .big{flex:none;white-space:nowrap}
/* лічба: купка предметів мала висоту 0 і злипалась; підписи на сцені були величезні; верх блока «якщо» ховався */
@media (max-width:900px),(max-height:600px){
 .pile{height:min(38vh,20rem);flex:none}
 .cube{font-size:min(6.2vh,3.4rem)}
 .scene .it.tx{font-size:1rem!important}
 .ifw{justify-content:safe center}
}
@media (max-width:900px){.facew{flex-direction:column;gap:.8rem}}
@media (max-width:600px){
 .top .back,.top .hintbtn{padding:.4rem .7rem;font-size:.86rem;white-space:nowrap}
 .anq{width:100%;gap:.45rem}
 .anq .emo{font-size:1.8rem}
 .aline{flex:1 1 0;font-size:1.35rem;min-height:2.7rem;padding:.4rem .55rem;line-height:1.25}.aline .caret{height:1.5rem}
 .anq .big{font-size:.92rem;padding:.7rem .8rem;border-radius:999px}
 .page{width:100%;box-sizing:border-box;font-size:1.6rem;flex:0 0 auto}
 .kb{position:sticky;bottom:0;z-index:4;width:calc(100% + 1.6rem);max-width:none;margin:0 -.8rem;padding:.5rem .2rem .6rem;gap:.5rem;border-radius:.8rem .8rem 0 0}
 .kr{gap:.2rem}
 .key{height:2.9rem;font-size:1.2rem;border-radius:.4rem;box-shadow:0 3px 0 #adb5bd}
 .key.mid{flex:0 0 23%;font-size:.95rem}.key.wide{font-size:.95rem}
 .screen:has(.kb){padding-bottom:0}
 .screen:has(.kb) .arena,.anw:has(.kb),.tyw:has(.kb){min-height:0}
 .anw:has(.kb),.tyw:has(.kb){padding-bottom:0;gap:.6rem}
 .screen.on:has(.kb){display:flex;flex-direction:column}
 .screen:has(.kb) .top{margin-bottom:.4rem;flex:none}
 .screen:has(.kb) .dots{order:-1;margin:0 0 .45rem}.screen:has(.kb) .dots i{width:.5rem;height:.5rem}
 .screen:has(.kb) .robot{width:3.6rem}
 .screen:has(.kb) .talk{gap:.5rem}
 .screen:has(.kb) .bubble{padding:.55rem .75rem;font-size:1.02rem;line-height:1.3}
 html:has(.screen.on .kb) #uDock{display:none!important}
 .addr{min-width:0;overflow-wrap:anywhere}.kebab{flex:none}
 .fview .face{width:9rem}
 .frow{flex-wrap:nowrap;gap:.35rem}.frow b{width:3.6rem;font-size:.9rem}.fopt .face{width:3.7rem;height:3.7rem}
 .xfly{max-width:31%;padding:.35rem .3rem;font-size:.8rem;overflow-wrap:anywhere;min-height:44px}
 .pile{width:84vw}
 .scene .it.tx{font-size:.8rem!important;width:max-content;max-width:38%;padding:.45rem .4rem;overflow-wrap:anywhere;min-height:40px}
 .chq{flex-wrap:nowrap}.cho{width:100%;gap:.6rem}.chopt{padding:.75rem .6rem;font-size:1rem;min-width:0;overflow-wrap:anywhere;hyphens:auto}
}
</style>"""
n = 0
for f in sorted(glob.glob(ROOT + "/a/*/t[0-9][0-9].html")):
    t = open(f, encoding="utf-8").read()
    if ".kb{" not in t:
        continue
    s = re.sub(r'<style id="krai">.*?</style>', "", t, flags=re.S)
    s = s.replace("</head>", CSS + "</head>", 1)
    if s != t:
        open(f, "w", encoding="utf-8").write(s)
        n += 1
print("Клавіатура на телефоні: змінено сторінок", n)
