import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,116,sys.argv[1]);q=g.p;r=g.r
    def c(s):g.F("git",s);g.R()
    c("git add form.html\ngit commit");g.sh("a");c('git add .\ngit commit -m "Форма запису"');g.sh("b");c('git add .\ngit commit -m "Форма запису"\ngit push')
    c("git clone https://github.com/liga8a/site");g.sh("c");c("git clone https://github.com/liga8a/site.git\ngit checkout -b baner");g.N()
    g.R();[g.S("c%d"%i,v) for i,v in enumerate("210210")];g.sh("d");g.R();g.N()
    g.R();r("</h2>","</h1>");g.R();r("Untitled","Команди ліги");g.R();g.K_("tstyle.css");r("#card",".card");g.sh("e");g.R();g.N()
    g.R();r('width="90"','width="90" alt="Логотип ліги"','type="text"','type="email"');g.R();g.K_("tstyle.css");r("margin: 12px;","margin: 12px;\n  padding: 12px;");g.R();g.sh("f");g.N()
    g.K_("p3","p1","p5","p0","p2","p4");g.R();g.K_("pr2","p2");g.R();g.N()
    for a in ("html","css","git clone","nav","index.html","alt"):g.F("b",a);g.R()
    g.end("116")
