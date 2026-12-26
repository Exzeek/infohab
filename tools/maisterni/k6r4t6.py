import sys;sys.path.insert(0,"/home/claude/w")
from sc6 import *
with sync_playwright() as p:
    g=S6(p,50,sys.argv[1]);q=g.p;C=g.C;R=g.R
    S=lambda k,v:(g.vis('[data-%s]'%k),q.select_option('[data-%s]'%k,v))
    R(1);g.shot("50a");S('o="1"',"і");R(1);R(1);S('o="1"',"або");R(1);R(1);C('[data-n="1"]');g.shot("50b");R(1);g.next()
    def sl(k,v):q.eval_on_selector('[data-r=%s]'%k,"(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))}",str(v))
    R(2);sl("m",4);sl("w",6);R(2);sl("m",2);R(2);g.shot("50c");sl("w",9);R(2);g.next()
    S('a="1"',"h");S('o="1"',"або");S('a="2"',"g");R(3);S('o="2"',"і");C('[data-n="2"]');g.shot("50d");R(3);g.end("50")
