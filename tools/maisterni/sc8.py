from shot import *
class S8(G):
    def __init__(s,p,n,scr):
        super().__init__(p,n,scr);s.n=str(n);s.k=1
    def c(s,x):s.C('.ms '+x)
    def R(s,t=40000):s.vis(".ms-go");s.go(t);s.pr(s.k)
    def F(s,k,v):s.vis('.ms [data-f="%s"]'%k);s.p.fill('.ms [data-f="%s"]'%k,str(v))
    def S(s,k,v):s.vis('.ms [data-s="%s"]'%k);s.p.select_option('.ms [data-s="%s"]'%k,str(v))
    def V(s,k,v):s.vis('.ms [data-r="%s"]'%k);s.p.fill('.ms [data-r="%s"]'%k,str(v))
    def K_(s,*a):[s.c('[data-k="%s"]'%x) for x in a]
    def U(s,*a):[s.c('[data-u="%s"]'%x) for x in a]
    def B(s,*a):[(s.c(x),s.busy(),s.pr(s.k)) for x in a]
    def N(s):s.next();s.k+=1
    def sh(s,l):s.shot(s.n+l)
