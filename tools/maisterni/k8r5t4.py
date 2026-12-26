import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,114,sys.argv[1]);q=g.p;r=g.r
    g.R();r("<input","<form>\n<input",'Записатися">','Записатися">\n</form>');g.R();r("<form>",'<form action="send.php">');g.R();g.sh("a");r('send.php"','send.php" method="post"');g.R();g.N()
    g.R();r('<input type="text" placeholder="Пошта">','<input type="email" placeholder="Пошта">');g.R();g.sh("b");r('type="email"','type="email" name="email"');g.R();r('name="pib"','name="pib" required');g.R();g.N()
    g.R();r("required>\n",'required>\n<textarea name="msg" rows="4"></textarea>\n<input type="button" value="Записатися">\n');g.R();r('"button"','"submit"');g.sh("c");g.R();g.R();r("Є своя форма",'<label for="form">Є своя форма</label>');g.R();r('"form"','"forma"');g.R();g.N()
    g.R();r("orange;","orange;\n  position: fixed;");g.R();g.sh("d");r("left: 0px","left: 122px");g.R();g.N()
    g.R();r("print {\n","print {\n  nav { display: none; }\n");g.R();r("nav {","nav, button {","none; }\n","none; }\n  body { background: white; }\n");g.sh("e");g.R();g.sh("f");g.end("114")
