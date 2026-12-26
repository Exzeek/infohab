import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,69,sys.argv[1]);q=g.p
    g.R();g.sh("a");g.S("f","pdf");g.R();g.S("f","docx");g.R();g.S("f","html");g.R();g.S("f","pdf");g.sh("b");g.R();g.S("q","min");g.R();g.N()
    g.R();g.K_("a#0b1a4a","b#6741d9","d180deg","t#ffffff");g.sh("c");g.R();g.K_("a#ffffff","t#fab005");g.R();g.K_("b#fab005","a#fab005");g.R();g.K_("a#ffffff","t#0b1a4a");g.sh("d");g.R();g.N()
    g.F("k","<h1>Бюлетень</h1>");g.sh("e");g.R();g.R();g.F("k","<p>Подкаст <b>щоп'ятниці</b></p>");g.R();g.F("k",'<a href="podkast.html">Слухати</a>');g.sh("f");g.R();g.N()
    k=lambda *a:[(g.K_(x),g.busy(),g.pr(4)) for x in a]
    k("open","ext","scn","del","scn","ask");g.sh("g");k("open","ext","ask","del");g.end("69")
