from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua";O="tools/ohliad/out/";L="/a/6Y1an4szqVVtwZXv39sRtr/t01.html"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for n,w,h in (("tel",360,654),("pk",1366,768)):
        m=w<900;c=b.new_context(viewport={"width":w,"height":h},is_mobile=m,has_touch=m,locale="uk-UA");g=c.new_page()
        g.on("pageerror",lambda e:print(n,"ПОМИЛКА",g.url,str(e)[:160]));g.on("response",lambda r:r.status>=400 and "urokinfo" in r.url and print(n,r.status,r.url))
        def sh(u,k,t=2500):
            g.goto(B+u,wait_until="load");g.wait_for_timeout(t);g.screenshot(path=O+n+"-"+k+".png")
        sh("/","holovna")
        g.goto(B+"/skrynia/");g.wait_for_timeout(1200);g.evaluate("TROF.award('fririder',true)&&0");g.wait_for_timeout(700);g.reload();g.wait_for_timeout(1500)
        x=g.locator("[data-tr=fririder]");x.scroll_into_view_if_needed();x.tap() if m else x.click();g.wait_for_timeout(700);print(n,"трофей відкрито",g.locator("#trofBig").count());g.screenshot(path=O+n+"-trofei.png")
        c.route("**"+L,lambda r:r.fulfill(response=(z:=r.fetch()),body=z.text().replace("\nintro();\n})();","\nwindow.__o=()=>openStage(G.stages.findIndex(s=>s.type=='answer'));intro();\n})();")))
        g.goto(B+L+"?z=1") if False else g.goto(B+L);g.wait_for_timeout(1500)
        try:
            g.evaluate("__o()");g.wait_for_timeout(1200)
        except Exception as e:print(n,"клавіатура",str(e)[:120])
        g.screenshot(path=O+n+"-klava.png")
        sh("/infodvobii/#m=vz","vezha",9000);sh("/misto/5/","misto",6000)
    b.close()
