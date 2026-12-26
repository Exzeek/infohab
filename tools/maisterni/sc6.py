from shot import *
class S6(G):
    def A(s,*a):[s.C('[data-p="%s"]'%x) for x in a]
    def N(s,v,i=0):
        e=s.p.locator('.ms-scr [data-num]').nth(i);e.scroll_into_view_if_needed();e.fill(str(v));s.p.wait_for_timeout(620)
    def T(s,v,i=0):s.p.locator('.ms-scr [data-str]').nth(i).fill(v);s.p.wait_for_timeout(620)
    def O(s,v,i=0):s.p.locator('.ms-scr [data-opt]').nth(i).select_option(v);s.p.wait_for_timeout(620)
    def sel(s,i):
        e=s.p.locator('.ms-scr li[data-k]').nth(i)
        if not e.evaluate("e=>e.classList.contains('on')"):s.p.wait_for_timeout(60);e.scroll_into_view_if_needed();s.K(e.locator('> .ms-row .ms-bt'),position={"x":8,"y":6});s.p.wait_for_timeout(60)
    def out(s):s.C('.ms-out')
    def rm(s,i):s.sel(i);s.p.locator('.ms-scr li[data-k]').nth(i).locator('> .ms-row [aria-label="Прибрати"]').click()
    def R(s,n,t=60000):s.vis(".ms-go");s.go(t);s.pr(n)
