import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,60,sys.argv[1]);q=g.p
    g.K_("win","fre");g.R();g.K_("lin");g.sh("a");g.R();g.K_("win","web");g.R();g.K_("mac","exe");g.R();g.K_("dmg");g.R();g.N()
    u=lambda *a:g.B(*['.n7-b [data-u="%s"]'%x for x in a])
    u(0,1);g.sh("b");u(0,2);u("go");g.sh("c");u("c0","c1","go");g.N()
    g.R();g.S("hp","sch");g.K_("e1","e2","e0");g.R();g.K_("e0","nt");g.sh("d");g.R();g.K_("sf");g.R();g.N()
    for a,z in dict(sl="f0",ma="f0",no="f1",ka="f1",na="f2",go="f2",po="f3",ne="f2").items():g.put(a,z)
    for i,x in enumerate(["Навчання","Плани","Подорожі","Медіа"]):g.F("n%d"%i,x)
    g.R();g.c('[data-ap=ne]');g.put("ne","f3");g.sh("e");g.R();g.end("60")
