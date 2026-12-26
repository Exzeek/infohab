import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,58,sys.argv[1]);q=g.p
    v=lambda *a:[g.c('.m7-d[data-v=%s]'%x) for x in a]
    t=lambda x:g.c('.m7-t [data-t=%s]'%x)
    v("pc","con","srv","nb");g.pr(1);v("cam");g.pr(1);t("wifi");v("cam","tel");t("bt");v("hp","mi");g.R();g.sh("a");t("wifi");v("nb");t("eth");v("cam");g.R();g.N()
    g.F("ss","Кібербаза 7");g.F("pw","12345678");g.S("pr","wpa3");g.R();g.F("pw","Сова-їсть-7-пікселів");g.R();g.sh("b");g.K_("gs","ad");g.R();g.N()
    o=lambda x:g.c('[data-so="%d"]'%x)
    o(0);g.R();o(3);g.sh("c");g.R();o(6);g.R();g.K_("r");o(0);g.K_("a");o(5);g.sh("d");g.R();g.N()
    n=lambda *a:g.B(*['.m7-n [data-n="%d"]'%x for x in a]);l=lambda x:g.B('[data-l="%d"]'%x)
    n(1,2);g.K_("fix");n(2);l(0);n(1);g.K_("fix");n(1);n(2,3);g.sh("e");g.K_("fix");l(2);n(4);g.K_("fix");n(4);g.end("58")
