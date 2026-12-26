import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,93,sys.argv[1]);q=g.p
    g.K_("fp");g.R();g.K_("fm");g.U("r1");g.K_("fp");g.U("r2");g.K_("fd");g.U("r3");g.K_("ft");g.sh("a");g.R();g.U("r4");g.K_("fn");g.R();g.N()
    g.R();g.S("t","dec");g.F("a",0);g.F("b",20);g.R();g.S("t","int");g.R();g.F("m","Введіть число");g.R();g.F("m","Введіть ціле число від 0 до 20");g.sh("b");g.R();g.S("t","list");g.F("l","Орли; Вовки");g.R();g.F("l","Орли; Леви; Вовки");g.F("m","Виберіть команду зі списку");g.R();g.sh("c");g.N()
    g.K_("h0");g.R();g.K_("h1");g.R();g.K_("h2","h3");g.R();g.sh("d");g.K_("h3");g.R();g.K_("cp");g.R();g.end("93")
