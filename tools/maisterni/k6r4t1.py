import sys;sys.path.insert(0,"/home/claude/w")
from sc6 import *
with sync_playwright() as p:
    g=S6(p,45,sys.argv[1]);q=g.p;C=g.C;A,N,T,O,R=g.A,g.N,g.T,g.O,g.R
    R(1);g.sel(1);A("ifc","water");R(1);O("dry");g.shot("45a");R(1);g.next()
    A("ask","open");R(2);g.rm(2);A("ifa","open");T("горох",1);g.out();R(2);A("els","say");g.shot("45b");R(2);g.next()
    g.vis(".ms-go");q.click(".ms-go");q.wait_for_selector(".fk-k");
    def hold(k,ms):q.locator('.fk-k [data-k=%s]'%k).dispatch_event("pointerdown");q.wait_for_timeout(ms);q.locator('.fk-k [data-k=%s]'%k).dispatch_event("pointerup") if q.query_selector('.fk-k') else None
    hold("u",1300);g.busy();g.pr(3)
    g.sel(4);A("chx");N(-20,1);g.sel(1);A("ifk","chy");O("u",2);g.sel(1);A("ifk","chy");O("d",3);N(-20,3);g.shot("45c")
    g.vis(".ms-go");q.click(".ms-go");q.wait_for_selector(".fk-k");hold("u",1200);hold("r",1900);g.shot("45d");hold("d",500)
    if q.query_selector('.fk-k'):hold("r",800)
    if q.query_selector('.fk-k'):hold("l",400)
    g.busy(50000);g.pr(3);g.next()
    g.sel(2);A("sound","say");R(4);N(60);R(4);N(150);g.shot("45e");R(4);g.end("45")
