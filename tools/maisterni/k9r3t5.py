import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,135,sys.argv[1]);q=g.p
    g.R();g.sh("a");g.F("t","Напій;Ціна;Є\nЛате;55;так\nКакао;45;так\nЧай;25\nСмузі;70;ні");g.R();g.F("t","Напій;Ціна;Є\nЛате;55;так\nКакао;45;так\nЧай;25;так\nСмузі;70;ні");g.R();g.sh("b");g.N()
    g.R();g.sh("c");g.S("e","u");g.R();g.S("d",";");g.R();g.sh("d");g.K_("h1");g.R();g.N()
    [g.S("f%d"%i,v) for i,v in enumerate("xpxa")];g.R();g.sh("e");g.S("f2","c");g.R();g.N()
    g.K_("mi");g.R();g.sh("f");g.K_("ml");g.R();g.K_("do");g.R();g.K_("ds");g.R();g.K_("dn");g.R();g.sh("g");g.N()
    for a in ("грошова одиниця","ключове","9-А або 9-Б","експорт","імпорт","обмін"):g.F("b",a);g.R()
    g.end("135")
