from sc8 import *
class H:
    def __init__(s,g):s.g=g;s.q=g.p
    def X(s):return s.q.input_value(".ms [data-f=code]")
    def c(s,t):s.g.F("code",t);s.g.R()
    def r(s,*a):
        t=s.X()
        for i in range(0,len(a),2):
            assert a[i] in t,(a[i],t);t=t.replace(a[i],a[i+1],1)
        s.c(t)
    def P(s,t):s.g.c(".ms-pred .chip:text-is(\"%s\")"%t)
