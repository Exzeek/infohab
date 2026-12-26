import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,133,sys.argv[1]);q=g.p
    g.F("c",'"Одес');g.R();g.F("c",'"Одеса"');g.R();g.sh("a");g.F("c","9-А and 9-Б");g.R();g.F("c",'"9-А" or "9-Б"');g.R();g.F("c",">=40");g.R();g.sh("b");g.F("c",'>"40"');g.R();g.F("c","> 40");g.R();g.N()
    g.F("c","Какао");g.R();g.F("c","[Введіть напій:");g.R();g.sh("c");g.F("c","[Введіть напій:]");g.R();g.sh("d");g.N()
    g.K_("fn","fd");g.R();g.K_("fp");g.sh("e");g.R();g.K_("fd","fp");g.R();g.S("s","p");g.K_("oz");g.R();g.K_("oa");g.R();g.N()
    g.F("c","Київ");g.R();g.S("f","m");g.R();g.S("s","n");g.R();g.S("f","d");g.F("c","Какао");g.R();g.sh("f");g.F("c","какао or смузі");g.R();g.end("133")
