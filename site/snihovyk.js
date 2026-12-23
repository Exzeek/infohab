/* Сніговик на головній: ходить верхнім краєм карток «Я учень» / «Я вчитель», згортає сніг і скидає його вбік.
   Підключає лише site/season.js (1 грудня – 14 січня, тільки головна). Прибрати зовсім: видалити цей файл і рядок snihovyk.js у season.js.
   Не рухається: при prefers-reduced-motion, поки учень вводить код, у режимі проектора, коли вкладку чи картки не видно, на дуже повільних пристроях.
   Сам робить AUTO проходів і відпочиває; клацання чи дотик підсипає снігу. Кнопка ❄ у шапці ховає його разом зі снігом. */
(function(){
  if(window.SNIH)return;
  var INK="#18202f",ST=4,AUTO=3,MAXL=760;
  var ease=function(p){return p<0?0:p>1?1:p*p*(3-2*p)},lerp=function(a,b,p){return a+(b-a)*p};

  /* ── малюнок: x,y — точка під ногами, k — масштаб, d — куди дивиться (1 / -1), P — поза ── */
  function man(c,x,y,k,d,P){
    var w=P.walk||0,s1=Math.sin(w),br=P.br||0,sq=P.sq||0;
    c.save();c.translate(x,y-(P.up||0));c.scale(k*d*(1+sq*.12),k*(1-sq*.16)*(P.grow===undefined?1:P.grow));c.lineJoin=c.lineCap="round";
    var L=function(col,wd){c.strokeStyle=col||INK;c.lineWidth=wd||2;c.stroke()},F=function(col){c.fillStyle=col;c.fill()},
        E=function(ex,ey,rx,ry,a){c.beginPath();c.ellipse(ex,ey,rx,ry===undefined?rx:ry,a||0,0,6.2832)};
    /* валянки */
    [[-6,-s1],[6,s1]].forEach(function(b){var lf=P.walk?Math.max(0,b[1])*3:0,fx=b[0]+(P.walk?b[1]*3.4:0);
      c.beginPath();c.moveTo(fx-5,-7-lf);c.lineTo(fx-5,-1.4-lf);c.quadraticCurveTo(fx-5,0-lf,fx-3.4,0-lf);c.lineTo(fx+6.5,0-lf);c.quadraticCurveTo(fx+8,-5-lf,fx+3,-5.6-lf);c.lineTo(fx+3,-8-lf);c.closePath();F("#5b3cc4");L()});
    c.save();c.translate(0,Math.abs(s1)*-1.2);c.rotate((P.lean||0));
    /* кінець шарфа ззаду */
    var fl=Math.sin(w*1.0+(P.t||0)*2)*2;
    c.beginPath();c.moveTo(-7,-31);c.quadraticCurveTo(-15,-31+fl,-20,-25+fl);c.lineTo(-17,-20+fl);c.quadraticCurveTo(-12,-26,-5,-26);c.closePath();F("#c2255c");L();
    /* тулуб */
    E(0,-18,15.5,14.5+br*.4);F("#fff");c.save();c.clip();E(-7,-12,16,13);c.globalCompositeOperation="source-atop";E(5,-23,17,15);c.globalCompositeOperation="source-over";c.beginPath();c.ellipse(4.5,-21.5,16,14.5,0,0,6.2832);c.rect(-30,-60,60,80);c.fillStyle="#d3e0f8";c.fill("evenodd");c.restore();E(0,-18,15.5,14.5+br*.4);L();
    /* кнопка живлення на животі */
    c.beginPath();c.arc(5.5,-16.5,4.4,-.95,Math.PI+.95);L("#2f5bea",2);c.beginPath();c.moveTo(5.5,-22.4);c.lineTo(5.5,-17.6);L("#2f5bea",2);
    /* голова */
    c.save();c.translate(2,-40-br*.6);c.rotate(P.nod||0);
    E(0,0,12,11.4);F("#fff");c.save();c.clip();c.beginPath();c.ellipse(3,-2,12,11.4,0,0,6.2832);c.rect(-20,-20,40,40);c.fillStyle="#d3e0f8";c.fill("evenodd");c.restore();E(0,0,12,11.4);L();
    E(-1,4,2.5,1.7);F("#ffa8c0");
    if(P.blink){c.beginPath();c.moveTo(.8,-1.4);c.lineTo(4,-1.4);c.moveTo(7.2,-1.4);c.lineTo(10,-1.4);L(INK,1.7)}
    else if(P.joy){c.beginPath();c.arc(2.4,-.6,1.9,Math.PI,0);L(INK,1.7);c.beginPath();c.arc(8.6,-.6,1.9,Math.PI,0);L(INK,1.7)}
    else{E(2.4,-1.4,1.6,2);F(INK);E(8.6,-1.4,1.6,2);F(INK);E(2.9,-2.1,.55);F("#fff");E(9.1,-2.1,.55);F("#fff")}
    c.beginPath();if(P.joy){c.moveTo(1.5,5);c.quadraticCurveTo(5,10.5,8.5,5);c.closePath();F("#c2255c");L(INK,1.4)}else{c.moveTo(1.4,5.4);c.quadraticCurveTo(3.4,7.6,6,6.6);L(INK,1.6)}
    c.beginPath();c.moveTo(5.8,.9);c.lineTo(18,3.6);c.lineTo(6,5);c.quadraticCurveTo(4.2,3,5.8,.9);c.closePath();F("#ff8a1f");L(INK,1.6);
    /* шапка */
    c.save();c.translate(0,-1.6-(P.hat||0));c.rotate((P.hat||0)*-.02);
    E(-3.5,-18.8,4.2);F("#ffd43b");L();
    c.beginPath();c.moveTo(-12,-4.5);c.bezierCurveTo(-13,-19,9,-20.5,11.4,-6.5);c.closePath();F("#5b3cc4");L();
    c.beginPath();c.moveTo(-6,-13.6);c.lineTo(-3,-8);c.moveTo(1,-15.4);c.lineTo(1.6,-9.4);L("#9b82ee",2);
    c.beginPath();c.moveTo(-12.6,-4.4);c.quadraticCurveTo(0,-9.8,12,-6.4);L(INK,7.4);c.beginPath();c.moveTo(-12.6,-4.4);c.quadraticCurveTo(0,-9.8,12,-6.4);L("#c9bcf7",3.8);
    c.restore();c.restore();
    /* шарф */
    c.beginPath();c.moveTo(-9.5,-29.8);c.quadraticCurveTo(1,-24,12.5,-28.8);L(INK,8.6);c.beginPath();c.moveTo(-9.5,-29.8);c.quadraticCurveTo(1,-24,12.5,-28.8);L("#c2255c",5);
    /* лопата й рукавиці */
    var gx=P.gx===undefined?5:P.gx,gy=P.gy===undefined?-24:P.gy,a=P.a===undefined?.62:P.a,ln=29,ca=Math.cos(a),sa=Math.sin(a);
    c.save();c.translate(gx,gy);c.rotate(a);
    c.beginPath();c.moveTo(-6,0);c.lineTo(ln-6,0);L(INK,5);c.beginPath();c.moveTo(-6,0);c.lineTo(ln-6,0);L("#c98a4b",2.2);
    c.translate(ln-7,0);c.beginPath();c.moveTo(0,-6.5);c.lineTo(10,-7.5);c.quadraticCurveTo(13,0,10,7.5);c.lineTo(0,6.5);c.quadraticCurveTo(-2,0,0,-6.5);c.closePath();F("#ffb020");L();c.beginPath();c.moveTo(3,-3);c.lineTo(8,-3.4);L("#ffe0a0",1.8);
    if(P.clump){E(6,-8,8*P.clump,6*P.clump);F("#fff");L("#7f9bd0",1.8)}
    c.restore();
    var hx=gx+ca*12,hy=gy+sa*12;
    c.beginPath();c.moveTo(-8,-19);c.lineTo(gx,gy);L(INK,2.6);
    c.beginPath();c.moveTo(11,-21);c.lineTo(hx,hy);L(INK,2.6);
    E(gx,gy,4,3.7);F("#2f5bea");L(INK,1.8);E(hx,hy,4,3.7);F("#2f5bea");L(INK,1.8);
    c.restore();c.restore();
  }

  /* ── сцена ── */
  var D=typeof document!=="undefined"&&document.querySelector(".doors"),cv,c,css,bub,W,H,PAD,K,DPR,PL=[],A=[],SN=[],raf=0,last=0,seen=true,slow=0,fr=0,bt=0,red=false,alive=false,io,ro,w0="";
  var M={x:0,d:1,st:"wait",t:0,T:0,walk:0,load:0,n:0,left:AUTO};
  /* фраза на бульбашці: за датою, інакше по черзі */
  function say(){var d=new Date(),m=d.getMonth(),n=d.getDate(),h=m===11?(n<=5?"З першим снігом!":n===6?"З Миколаєм!":n<24?"Скоро Новий рік!":n<27?"З Різдвом!":"З Новим роком!"):n<8?"З Новим роком!":"Гарного дня!";
    return[h,"Підсип мені снігу!","Готово, чисто!"][M.n++%3]}
  function bubble(t,ms){if(!bub)return;clearTimeout(bt);if(!t){bub.className="snB";return}
    bub.textContent=t;var bw=bub.offsetWidth,g=24*K,r=M.x+g+10+bw<W-PAD-6;bub.className="snB on"+(r?"":" l");bub.style.left=(r?M.x+g+8:Math.max(PAD,M.x-g-8-bw))-PAD+"px";
    if(ms)bt=setTimeout(function(){bubble("")},ms)}
  function plat(x){for(var i=0;i<PL.length;i++)if(x>=PL[i].a&&x<=PL[i].b)return PL[i];return null}
  /* верхній край картки з округленим кутом */
  function edge(x){var p=plat(x);if(!p)return H+40;var e=Math.min(x-p.a,p.b-x),r=p.r;return H-10+(e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)*(r-e))):0)}
  function cap(x){var p=plat(x);if(!p)return 0;var e=Math.min(x-p.a,p.b-x);return e<5?0:Math.min(1,(e-5)/16)}
  function ground(x){return Math.min(edge(x),H-10+3)}
  function add(x,amt,s){for(var i=Math.max(0,Math.floor((x-s*2.6)/ST));i<A.length&&i*ST<x+s*2.6;i++){var q=(i*ST-x)/s;A[i]+=amt*Math.exp(-q*q)*cap(i*ST)*Math.max(0,1-A[i]/(24*K))}}
  function measure(){
    var R=D.getBoundingClientRect(),z=D.offsetWidth?R.width/D.offsetWidth:1,L=D.offsetWidth,tp=null;
    if(!L)return false;
    K=innerWidth<=560?.94:1.06;PAD=Math.max(0,Math.min(16,Math.floor(R.left/z)));W=L+PAD*2;H=Math.round(64*K)+10+8;PL=[];
    [].forEach.call(D.children,function(e){if(e===cv||e===bub||e.hidden||!e.offsetWidth||getComputedStyle(e).position==="absolute")return;if(tp===null)tp=e.offsetTop;if(Math.abs(e.offsetTop-tp)<4){var a=e.offsetLeft-D.offsetLeft;if(D===e.offsetParent)a=e.offsetLeft;PL.push({a:a+PAD+1,b:a+PAD+e.offsetWidth-1,r:Math.min(28,parseFloat(getComputedStyle(e).borderTopLeftRadius)||20)})}});
    DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
    cv.style.cssText="left:"+-PAD+"px;top:"+(10-H)+"px;width:"+W+"px;height:"+H+"px";w0=sig();return PL.length>0}
  /* місце для сніговика над картками, щоб він не заступав текст */
  function room(){D.style.marginTop="";var pv=D.previousElementSibling;while(pv&&!pv.offsetHeight)pv=pv.previousElementSibling;if(!pv)return;
    var ld=pv.querySelector("#lead")||pv,R=D.getBoundingClientRect(),z=D.offsetWidth?R.width/D.offsetWidth:1,gap=(R.top-ld.getBoundingClientRect().bottom)/z,need=H-10+2;
    if(gap<need)D.style.marginTop=Math.round((parseFloat(getComputedStyle(D).marginTop)||0)+need-gap)+"px"}
  function fill(h){A=[];for(var x=0;x<=W;x+=ST)A.push(h*cap(x)*(1+.22*Math.sin(x*.07)+.16*Math.sin(x*.19+1)))}

  function shape(){var on=false,i,x;c.beginPath();
    for(i=0;i<A.length;i++){x=i*ST;if(A[i]>.35&&plat(x)){if(!on){c.moveTo(x,edge(x)+1);on=true}c.lineTo(x,edge(x)-A[i]-.6)}else if(on){on=false;back(i-1)}}
    if(on)back(i-1)}
  function back(j){for(var x=j*ST;j>=0&&A[j]>.35&&plat(j*ST);j--)c.lineTo(j*ST,edge(j*ST)+1);c.closePath()}
  function draw(){
    c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);c.lineJoin="round";
    var g=c.createLinearGradient(0,H-24,0,H-8);g.addColorStop(0,"#fff");g.addColorStop(1,"#cfddf7");shape();c.fillStyle=g;c.fill();c.strokeStyle="#6f8ecb";c.lineWidth=1.9;c.stroke();
    var i,f;
    if(M.load>4&&M.st!=="toss"){var r=Math.sqrt(M.load/1.7),px=M.x+M.d*(33*K+r*.55),py=ground(px)+1;if(plat(px)){c.beginPath();c.moveTo(px-r*1.15,py);c.bezierCurveTo(px-r,py-r*.9,px-r*.5,py-r*1.25,px,py-r*1.15);c.bezierCurveTo(px+r*.6,py-r*1.1,px+r*.9,py-r*.5,px+r*1.2,py);c.closePath();c.fillStyle=g;c.fill();c.stroke()}}
    if(M.st!=="wait"){var P={t:M.T,br:Math.sin(M.T*2.4),blink:M.T%3.4<.13},p,up=0;
      if(M.st==="rise"){p=M.t/.7;P.grow=p>=1?1:Math.max(.02,1+Math.pow(p-1,3)*2.4+Math.pow(p-1,2)*1.4);P.joy=1}
      if(M.st==="go"){P.walk=M.walk;P.lean=.06+Math.min(.12,M.load/5000)}
      if(M.st==="toss"){p=M.t;var q=p<.18?ease(p/.18):p<.38?1:0;if(p<.18){P.a=lerp(.62,.8,q);P.sq=q*.5;P.clump=.6+q*.4;P.lean=.14*q}
        else if(p<.38){q=ease((p-.18)/.2);P.a=lerp(.8,-.95,q);P.gx=lerp(5,9,q);P.gy=lerp(-24,-30,q);P.lean=lerp(.14,-.12,q);P.clump=p<.33?1:0}
        else{q=ease((p-.42)/.26);P.a=lerp(-.95,.62,q);P.gx=lerp(9,5,q);P.gy=lerp(-30,-24,q);P.lean=lerp(-.12,0,q);P.joy=q<.6}}
      if(M.st==="jump"){p=M.t/M.jt;up=Math.sin(Math.PI*p)*8*K;P.a=.2;P.walk=1.2;P.lean=.1;P.hat=Math.sin(Math.PI*p)*1.5;P.joy=1}
      if(M.st==="tick"){p=M.t/.8;up=Math.abs(Math.sin(p*Math.PI*2))*4*K;P.hat=Math.sin(p*Math.PI)*4.5;P.joy=1;P.a=.5}
      if(M.st==="rest"){q=ease(M.t/.35);P.a=lerp(.62,1.5708,q);P.gx=lerp(5,19,q);P.gy=lerp(-24,-30,q);P.nod=Math.sin(M.T*.9)*.04;P.joy=bub&&/ on/.test(bub.className)}
      P.up=up;man(c,M.x,ground(M.x)+1-(A[Math.round(M.x/ST)]||0)*.3,K,M.d,P)}
    for(i=0;i<SN.length;i++){f=SN[i];c.beginPath();c.arc(f.x,f.y,f.r,0,6.2832);c.fillStyle="#fff";c.fill();c.strokeStyle="#6f8ecb";c.lineWidth=1.4;c.stroke()}
  }
  function excess(d){var s=0;for(var i=0;i<A.length;i++){var g=(i*ST-M.x)*d;if(g>30*K&&A[i]>2.6)s+=A[i]}return s}
  function set(st){M.st=st;M.t=0}
  function toss(){var x=M.x+M.d*26*K,y=ground(M.x)-46*K,n=Math.min(15,5+Math.round(M.load/55));for(var i=0;i<n;i++)SN.push({x:x+Math.random()*10*M.d,y:y+Math.random()*8,vx:M.d*(50+Math.random()*95),vy:-(20+Math.random()*60),r:1.8+Math.random()*2.6});M.load=0}
  function plan(){if(excess(M.d)>14){set("go");return}if(excess(-M.d)>14){M.d=-M.d;set("go");return}
    if(M.st!=="rest"){M.left--;set("rest");M.gone=0;bubble(say(),5200)}}
  function step(dt){
    var i,f,p,nx,bx;M.t+=dt;M.T+=dt;
    for(i=SN.length;i--;){f=SN[i];f.vy+=430*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;p=edge(f.x)-(A[Math.round(f.x/ST)]||0);if(f.vy>0&&f.y>Math.min(p,H+6)||f.x<-8||f.x>W+8){if(f.add&&p<H)add(f.x,f.add,11);SN.splice(i,1)}}
    if(M.st==="wait"){if(M.t>.5){M.x=PL[0].a+34*K;M.d=1;set("rise");for(i=0;i<A.length&&i*ST<M.x+22*K;i++)A[i]=Math.min(A[i],.9); /* зліпився зі снігу в кутку картки */for(i=0;i<9;i++)SN.push({x:M.x+(Math.random()-.5)*30,y:ground(M.x)-6,vx:(Math.random()-.5)*120,vy:-60-Math.random()*90,r:1.6+Math.random()*2})}return}
    if(M.st==="rise"){if(M.t>1.1)plan();return}
    if(M.st==="tick"){if(M.t>.8){set("rest");M.t=1;plan()}return}
    if(M.st==="toss"){if(M.t>=.33&&M.load)toss();if(M.t>.72)plan();return}
    if(M.st==="jump"){M.x=lerp(M.ja,M.jb,Math.min(1,M.t/M.jt));if(M.t>=M.jt)plan();return}
    if(M.st==="rest"){M.gone+=dt;
      if(M.left>0)for(i=0;i<A.length;i++)if(Math.abs(i*ST-M.x)>26*K){p=cap(i*ST);if(A[i]<11*p)A[i]+=dt*.45*p*(.85+.2*Math.sin(i*.28)+.16*Math.sin(i*.76+1))}
      if(M.poke&&M.t>.45||M.left>0&&M.gone>22){M.poke=0;if(excess(1)>14||excess(-1)>14){bubble("");plan()}}return}
    if(M.st==="go"){
      var pl=plat(M.x)||PL[0],v=(66-Math.min(22,M.load*.03))*K;M.walk+=dt*v*.19;nx=M.x+M.d*v*dt;
      /* сніг перед лопатою збирається в купу */
      bx=nx+M.d*31*K;for(i=0;i<A.length;i++){p=(i*ST-nx)*M.d;if(p>-6&&(i*ST-bx)*M.d<=0&&A[i]>.9){M.load+=(A[i]-.9)*ST;A[i]=.9}}
      if(M.load>MAXL*K){set("toss");return}
      var end=M.d>0?pl.b-20*K:pl.a+20*K,atEnd=(nx-end)*M.d>=0,lip=(bx-(M.d>0?pl.b:pl.a))*M.d>=0;
      if(lip&&M.load>12){set("toss");return}
      if(atEnd){var j=PL.indexOf(pl)+M.d;if(PL[j]&&excess(M.d)>14){M.ja=M.x;M.jb=M.d>0?PL[j].a+20*K:PL[j].b-20*K;M.jt=.62;set("jump")}else{if(M.load)set("toss");else plan()}return}
      M.x=nx;
      if(!M.load&&excess(M.d)<=14&&M.t>.4)plan();
    }
  }
  function held(){var a=document.activeElement;return a&&a.tagName==="INPUT"&&D.contains(a)||document.documentElement.classList.contains("u-proj")}
  function loop(t){raf=requestAnimationFrame(loop);var g=t-last;if(g<30)return;last=t;
    if(g<400){fr++;slow=slow*.95+g*.05;if(fr>60&&slow>110){M.left=0;if(M.st!=="rest"){M.load=0;fill(.9);set("rest");M.t=1}draw();pause();alive=false;return}}
    if(held()){if(!M.hold){M.hold=1;bubble("")}return}M.hold=0;
    step(Math.min(.06,g/1000));draw();
    /* усе прибрано, проходи скінчились: зупиняємо малювання зовсім */
    if(M.st==="rest"&&M.left<=0&&M.t>8&&!SN.length&&!M.poke)pause()}
  function play(){if(red||!alive||raf||!seen||document.hidden)return;last=performance.now();raf=requestAnimationFrame(loop)}
  function pause(){cancelAnimationFrame(raf);raf=0}
  function vis(){document.hidden?pause():play()}
  function tap(e){if(red||!alive||M.st==="wait"||M.st==="rise")return;var R=cv.getBoundingClientRect(),z=R.width/W||1,x=(e.clientX-R.left)/z,i;
    if(Math.abs(x-M.x)<19*K){if(M.st==="rest"||M.st==="go"){if(M.load)toss();set("tick");bubble("Ой, лоскотно!",1600);M.left=Math.max(M.left,1);play()}return}
    if(!plat(x))return;for(i=0;i<12;i++)SN.push({x:x+(Math.random()-.5)*26,y:-4-Math.random()*26,vx:(Math.random()-.5)*16,vy:30+Math.random()*50,r:1.8+Math.random()*2.4,add:2.6});
    M.poke=1;M.left=Math.max(M.left,1);bubble("");if(M.st==="rest")M.t=0;play()}
  function still(){fill(11);var i;M.x=PL[0].a+(PL[0].b-PL[0].a)*.3;M.d=1;for(i=0;i<A.length;i++)if(i*ST<M.x+30*K)A[i]=Math.min(A[i],.9);M.st="rest";M.t=1;M.T=1;draw();bubble(say())}
  /* підпис розкладки карток: змінилась ширина чи місце картки → міряємо наново */
  function sig(){return D.offsetWidth+"|"+[].map.call(D.children,function(e){return e===cv||e===bub?"":e.offsetLeft+","+e.offsetWidth+","+(e.offsetTop-D.children[0].offsetTop>4)}).join(";")}
  function resize(){if(!cv||!D.offsetWidth||sig()===w0)return;bubble("");room();if(!measure())return;room();fill(4);SN=[];M.load=0;M.x=PL[0].a+34*K;if(red)still();else{if(M.st!=="wait"&&M.st!=="rise"){set("rest");M.t=1;M.gone=0}draw();play()}}
  function on(){
    if(cv||!D)return;red=matchMedia("(prefers-reduced-motion:reduce)").matches;
    css=document.createElement("style");css.textContent=".doors{position:relative}.snC{position:absolute;z-index:2;pointer-events:auto;touch-action:manipulation;cursor:pointer;-webkit-tap-highlight-color:transparent}"+
      ".snB{position:absolute;z-index:3;top:-50px;white-space:nowrap;padding:5px 12px;border-radius:14px;background:var(--surface,#fff);color:var(--ink,#18202f);border:2px solid var(--ink,#18202f);font:800 15px/1.35 Nunito,system-ui,sans-serif;pointer-events:none;opacity:0;transform:scale(.7);transform-origin:0 70%;transition:opacity .16s,transform .22s cubic-bezier(.3,1.6,.6,1)}.snB.l{transform-origin:100% 70%}.snB.on{opacity:1;transform:none}"+
      ".snB:after{content:'';position:absolute;left:-7px;top:11px;width:9px;height:9px;background:inherit;border:solid var(--ink,#18202f);border-width:0 0 2px 2px;transform:rotate(45deg)}.snB.l:after{left:auto;right:-7px;transform:rotate(225deg)}@media print{.snC,.snB{display:none}}";
    document.head.appendChild(css);
    cv=document.createElement("canvas");cv.className="snC";cv.setAttribute("aria-hidden","true");bub=document.createElement("div");bub.className="snB";bub.setAttribute("aria-hidden","true");
    D.appendChild(cv);D.appendChild(bub);c=cv.getContext("2d");
    if(!c||!measure()){off();return}
    room();measure();
    if(red){still()}else{fill(11);M={x:0,d:1,st:"wait",t:0,T:0,walk:0,load:0,n:0,left:AUTO,gone:0};alive=true;draw();
      cv.addEventListener("click",tap);document.addEventListener("visibilitychange",vis);
      if(window.IntersectionObserver){io=new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;seen?play():pause()});io.observe(cv)}play()}
    if(window.ResizeObserver){ro=new ResizeObserver(resize);ro.observe(D);[].forEach.call(D.children,function(e){if(e!==cv&&e!==bub)ro.observe(e)})}else addEventListener("resize",resize)}
  function off(){pause();alive=false;clearTimeout(bt);if(io){io.disconnect();io=null}if(ro){ro.disconnect();ro=null}document.removeEventListener("visibilitychange",vis);removeEventListener("resize",resize);if(cv){cv.remove();bub.remove();css.remove();cv=bub=null}SN=[];if(D)D.style.marginTop=""}
  window.SNIH={man:man,on:on,off:off,state:function(){return{st:M.st,x:M.x,left:M.left,run:!!raf,n:M.n,snow:A.reduce(function(a,b){return a+b},0),pl:PL.length,box:PL.map(function(p){return[p.a-PAD-1,p.b-p.a+2]})}}};
})();
