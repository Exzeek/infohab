import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,63,sys.argv[1]);q=g.p
    pg=lambda x:g.c('.st-m [data-pg=%s]'%x)
    def z(i,c):pg(c);g.put(i,c)
    for i,c in dict(v="golovna",p="proekty",f="proekty",n="galereya",k="kontakty",e="kontakty",r="kontakty").items():z(i,c)
    g.R();g.sh("a");pg("kontakty");g.c('.st-p [data-b="0"]');q.wait_for_timeout(100);g.pr(1);z("k","galereya");g.R();g.N()
    g.R();g.K_("t#5c3c00");[g.K_("f+") for _ in range(5)];g.R();g.sh("b");g.K_("s");g.R();g.N()
    for x in ["c3","tx","ban"]:g.put(x,"p")
    g.R();g.sh("c");g.K_("ph")
    for _ in range(3):g.c('.st-p [data-b="0"]')
    for x in ["ban","c3","bt"]:g.put(x,"p")
    g.R();g.K_("dim");g.R();g.sh("d");g.N()
    g.F("h","Медіахвиля");g.K_("i🤖🚀🛰️");g.R();g.K_("mkontakty","R","R","R","R");g.R();g.K_("mgolovna","L");g.R();g.sh("e");g.K_("mpro","L","L");g.R();g.end("63")
