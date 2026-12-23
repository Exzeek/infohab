import sys,os,json
from playwright.sync_api import sync_playwright as P
B="http://localhost:8765";O="/tmp/shots";os.makedirs(O,exist_ok=True)
A={"karta":"/a/N8nWk6s9qJxtMWec8NqHsV/","tymko":"/a/Uwp87XtSAtqkAf14gCRYmR/","sortyk":"/a/6Y1an4szqVVtwZXv39sRtr/","lystivka":"/a/9NgiAzZ4swZ3D9u8UfdPd8/#k2","poshta":"/a/JrnfPGAdu7wi8U8LnkxRiJ/#k2",
"block":"/a/PQn3pcmqXVtVegiS7e1DX6/s5-1.html?g=block","run":"/a/PQn3pcmqXVtVegiS7e1DX6/s5-1.html?g=run","ludo":"/a/PQn3pcmqXVtVegiS7e1DX6/s5-1.html?g=ludo","hole":"/a/PQn3pcmqXVtVegiS7e1DX6/s5-1.html?g=hole","hub85":"/a/PQn3pcmqXVtVegiS7e1DX6/s8-5.html","hub61":"/a/PQn3pcmqXVtVegiS7e1DX6/s6-1.html?g=run",
"basket":"/a/Ko62pQS9TpifYfRbfursyX/","basket8":"/a/QdD6scNmErgV7HjxSz7VCY/","bit":"/a/2iHKDvrRvPSquDAi9LJJPT/#k5","dj":"/a/KGcjg64Hz91E476JsKeSFL/#k5","kozak":"/a/XZ9PqyJQsi5kBzFTCrG62n/","bytva":"/a/QpQ8oRcCfzF9yRqG3iGbZS/","bytva8a":"/a/6tMGXg91YgrC9cQD7Mxr2Z/","bytva8b":"/a/FsnASq19HJiGWixJaoLTkd/","bytva8c":"/a/Q3wj23Xa8MaLBTNgj2eb9V/","bytvak":"/infobytva/","zhyvo":"/a/VjDGv7q5jjGhtFeWzPK32D/","zhyvop":"/a/AaNn8zC3LhqqnyRFWLkR1d/",
"tymkovel":"/a/CDxe2XfpBqWWN78VnFjgW3/","sortykvel":"/a/EKnu9rSxpzMvysYqMCFCtN/","arena":"/a/GeqvcYxEHq62ZjZBHxosig/","q302":"/a/AEHKxTbVVW7wurqmuayKJL/","q401":"/a/GkCKL4PoKc1ai3Dh3HVJ9Q/","q402":"/a/EjFs51WUKc9yWKeQjxNfoZ/","q403":"/a/EoHKR6pGUCQ1SktmmAnHAe/","enihma":"/a/Prb9xLmqTaJArxXtTu51jU/","shyfr":"/a/AaZVCjzwXjByfVxYQE1Cr5/","chysla":"/a/Tb7dHbEef3T3uL6YEEx9vX/","zadachi":"/a/UGPrt7tNfMpJ5HJSh9ybCR/"}
with P() as p:
  b=p.chromium.launch()
  for n,u in A.items():
    c=b.new_context(viewport={"width":1280,"height":720},locale="uk-UA",timezone_id="Europe/Kiev");g=c.new_page()
    try:
      g.goto(B+u,wait_until="load");g.wait_for_timeout(2200);g.screenshot(path=f"{O}/{n}.jpg",type="jpeg",quality=60)
      t=g.evaluate("[...document.querySelectorAll('button,a.btn,[role=button],input,select')].filter(e=>e.offsetParent).slice(0,40).map(e=>(e.id?'#'+e.id:'')+(e.className&&e.className.slice?'.'+String(e.className).split(' ').join('.'):'')+' '+(e.innerText||e.value||'').trim().slice(0,28).replace(/\\n/g,' '))")
      print("##",n,g.title(),"|",json.dumps(t,ensure_ascii=False))
    except Exception as e:print("##",n,"ERR",str(e)[:200])
    c.close()
  b.close()
