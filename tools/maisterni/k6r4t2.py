import sys;sys.path.insert(0,"/home/claude/w")
from sc6 import *
with sync_playwright() as p:
    g=S6(p,46,sys.argv[1]);q=g.p;C=g.C;A,N,T,O,R=g.A,g.N,g.T,g.O,g.R
    R(1);g.rm(2);g.rm(1);A("repeat","cell","water");N(9);R(1);N(8);g.shot("46a");R(1);g.next()
    A("repeat","cell","plant");N(6);R(2);g.rm(1);A("uwall","cell","plant");g.shot("46b");R(2);g.next()
    R(3);g.rm(1);A("repeat","repeat","cell","water");N(3);N(5,1);g.out();
    q.wait_for_timeout(50);g.sel(1);A("nrow");g.shot("46c");R(3);g.next()
    A("repeat","repeat","cell","plant","cell","plant");N(4);N(4,1);O("pea",1);g.sel(1);A("nrow");g.vis(".ms-go");R(4);g.shot("46d");g.end("46")
