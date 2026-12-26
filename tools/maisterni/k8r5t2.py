import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,112,sys.argv[1]);q=g.p;r=g.r
    P=lambda t:g.c(".ms-pred .chip:text-is(\"%s\")"%t)
    for a in ("Червоний","Темно-синій","Два","240 px"):P(a);g.R();g.sh("a")
    g.N()
    g.R();r("color: ;","color: #fff4e6","h1 {\n  ","h1 {\n  color: ffd43b;");g.R();r("ffd43b","#ffd43b","#fff4e6","#fff4e6;\n  font-family: Arial;");g.R();r("#ffd43b","#c92a2a");g.sh("b");g.R();g.N()
    r("Arial; }\n","Arial; }\ncard { padding: 12px }\n");g.R();r("card {",".card {","12px }","12px; background: #ffe8cc; }\n#final { color: white; background: navy }");g.sh("c");g.R()
    r('<div class="card">Вовк','<div class="card star">Вовк');g.R();g.K_("tstyle.css");r("Arial; }\n","Arial; }\n.star { background: gold; }\n");g.R();r(".star { background: gold; }\n","","navy }","navy }\n.star { background: gold; }");g.sh("d");g.R();g.N()
    g.R();r("240px","190px");g.sh("e");g.R();g.R();r("190px;","190px;\n  margin-bottom: 16px;\n  border-radius: 8px;");g.R();g.N()
    g.sh("f");g.R();r("</title>",'</title>\n  <link rel="stylesheet" href="style.css">');g.R();g.K_("tnews.html");r("styles.css","style.css");g.R();g.K_("tstyle.css");r("black","#c92a2a");g.R();g.end("112")
