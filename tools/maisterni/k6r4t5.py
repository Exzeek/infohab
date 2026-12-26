import sys;sys.path.insert(0,"/home/claude/w")
from sc6 import *
with sync_playwright() as p:
    g=S6(p,49,sys.argv[1]);q=g.p;C=g.C;A,N,T,O,R=g.A,g.N,g.T,g.O,g.R
    def F(x,y):g.vis('[data-f=x]');q.fill('[data-f=x]',x);q.fill('[data-f=y]',y);R(1)
    F("50","100");F("300","50");g.shot("49a");F("100","50");F("150","-100");F("-150","−100");F("-100","100");F("200","-50");g.next()
    A("chy");N(100,1);R(2);A("chx");g.shot("49b");N(250,2);N(150,1);R(2);g.next()
    A("gl","gl","gl");N(100,1);T("100",1);N(100,2);T("-100",2);N(100,3);T("-100",3);R(3);g.shot("49c");N(-100,3);R(3);A("gl");N(-100,4);T("100",4);R(3);g.next()
    A(*["gl"]*5)
    for i,(x,y) in enumerate([(150,50),(80,80),(20,20),(80,100),(160,40)]):N(x,i);T(str(y),i)
    q.fill('[data-f=n]','Гарбуз');R(4)
    for i,(x,y) in enumerate([(-150,-50),(-80,80),(0,20),(80,100),(160,-40)]):N(x,i);T(str(y),i)
    R(4);g.shot("49d");g.end("49")
