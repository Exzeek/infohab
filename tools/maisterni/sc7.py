from sc6 import *
BOT="""(o)=>{const go=(k,t)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true}));let last='';clearInterval(window.__b);window.__b=setInterval(()=>{const x=n=>{const e=document.querySelector('.sk [data-s="'+n+'"]');return e?+e.getAttribute('transform').match(/\\(([-\\d.]+)/)[1]:null};const m=x('bug');let c=x('gd')??x('it');if(c==null||m==null||!document.querySelector('.fk-k')){last&&go(last,'keyup');last='';return}let k=Math.abs(c-m)<6?'':c>m?'ArrowRight':'ArrowLeft';if(!o.bad)for(const n of['en','en1']){const e=x(n);if(e!=null&&Math.abs(e-m)<92)['keydown','keyup'].forEach((t,i)=>setTimeout(()=>go('ArrowUp',t),i*90))}if(o.hold)k=o.hold;if(k!==last){last&&go(last,'keyup');k&&go(k,'keydown');last=k}},25)}"""
class S7(S6):
    def bot(s,n,t=80000,shot=None,**o):
        s.vis(".ms-go");s.p.click(".ms-go");s.p.evaluate(BOT,o);s.p.wait_for_timeout(900)
        if shot:s.shot(shot)
        s.busy(t);s.p.evaluate("clearInterval(window.__b)");s.p.evaluate("['ArrowLeft','ArrowRight'].forEach(k=>document.body.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true})))");s.pr(n)
