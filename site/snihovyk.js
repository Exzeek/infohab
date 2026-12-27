/* Сніговик на головній: ходить верхнім краєм карток «Я учень» / «Я вчитель», згортає сніг і скидає його вбік.
   Підключає лише site/season.js (1 грудня – 14 січня, тільки головна). Прибрати зовсім: видалити цей файл і рядок snihovyk.js у season.js.
   Не рухається: при prefers-reduced-motion, поки учень вводить код, у режимі проектора, коли вкладку чи картки не видно, на дуже повільних пристроях.
   Прибрав ряд карток — зістрибує на ряд нижче й чистить далі. Якщо нижчого ряду ще не видно, чекає, поки сторінку прогорнуть: сам її не гортає. Клацання чи дотик підсипає снігу. Його можна взяти мишею чи пальцем і перенести на іншу картку, кнопку чи блок головної. Кнопка ❄ у шапці ховає його разом зі снігом. */
(function(){
  if(window.SNIH)return;
  var INK="#18202f",ST=4,MAXL=760;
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

  /* ── сцена ──
     Усе лежить у шарі L (нульовий блок у body). T — поверхня, на якій стоїть сніговик; PL — її картка разом із сусідами в тому самому ряду. */
  var DOC=typeof document!=="undefined",D=DOC&&document.querySelector(".doors"),L,cv,c,css,bub,hnd,snw,T,W,H,PAD,K,DPR,Z=1,X0=0,Y0=0,PL=[],A=[],SN=[],raf=0,last=0,seen=true,slow=0,fr=0,bt=0,red=false,alive=false,io,ro,iv=0,sg="",HS=11,G=null,lazy=false,rq=0;
  var M={x:0,d:1,st:"wait",t:0,T:0,walk:0,load:0,n:0,left:1};
  var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
  /* фраза на бульбашці: за датою, інакше по черзі */
  function say(){var d=new Date(),m=d.getMonth(),n=d.getDate(),h=m===11?(n<=5?"З першим снігом!":n===6?"З Миколаєм!":n<24?"Скоро Новий рік!":n<27?"З Різдвом!":"З Новим роком!"):n<8?"З Новим роком!":"Гарного дня!";
    return[h,"Підсип мені снігу!"][M.n++]||""} /* далі прибирає мовчки */
  function bubble(t,ms){if(!bub)return;clearTimeout(bt);if(!t){bub.className="snB";return}
    bub.textContent=t;var bw=bub.offsetWidth,g=24*K,x=X0+M.x,v=L.getBoundingClientRect().left/Z,rt=document.documentElement.clientWidth/Z-v-6,r=x+g+10+bw<rt;
    bub.className="snB on"+(r?"":" l");bub.style.left=(r?x+g+8:Math.max(4-v,x-g-8-bw))+"px";bub.style.top=Y0+H-60+"px";
    if(ms)bt=setTimeout(function(){bubble("")},ms)}
  function plat(x){for(var i=0;i<PL.length;i++)if(x>=PL[i].a&&x<=PL[i].b)return PL[i];return null}
  /* верхній край картки з округленим кутом */
  function edge(x){var p=plat(x);if(!p)return H+40;var e=Math.min(x-p.a,p.b-x),r=p.r;return H-10+(e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)*(r-e))):0)}
  function cap(x){var p=plat(x);if(!p)return 0;var e=Math.min(x-p.a,p.b-x);return e<5?0:Math.min(1,(e-5)/16)}
  function ground(x){return Math.min(edge(x),H-10+3)}
  function add(x,amt,s){for(var i=Math.max(0,Math.floor((x-s*2.6)/ST));i<A.length&&i*ST<x+s*2.6;i++){var q=(i*ST-x)/s;A[i]+=amt*Math.exp(-q*q)*cap(i*ST)*Math.max(0,1-A[i]/(24*K))}}

  /* ── поверхні ── */
  /* що видно від блока: екран і гортальні стрічки обрізають його з боків */
  function clip(e,m){var p=e.parentElement;if(!p||p===document.body)return[0,document.documentElement.clientWidth];var k=m&&m.get(p);if(k)return k;k=clip(p,m);
    if(getComputedStyle(p).overflowX!=="visible"){var r=p.getBoundingClientRect();k=[Math.max(k[0],r.left),Math.min(k[1],r.right)]}if(m)m.set(p,k);return k}
  /* картка, кнопка чи блок із видимим краєм */
  function surf(e){var r=e.getBoundingClientRect();if(r.width<84||r.height<30)return null;var s=getComputedStyle(e);
    if(s.visibility!=="visible"||+s.opacity<.5||s.display==="inline"||s.position==="fixed"||s.position==="sticky")return null;
    var no=/^(transparent|rgba\(.*, 0\))$/,bd=parseFloat(s.borderTopWidth)>=1&&s.borderTopStyle!=="none"&&!no.test(s.borderTopColor);
    return bd||s.boxShadow!=="none"||!no.test(s.backgroundColor)||s.backgroundImage!=="none"?r:null}
  function all(){var o=[],m=new Map(),up=new Map(),y=scrollY;[].forEach.call(document.querySelectorAll(".wrap *,body>footer,body>footer *"),function(e){
      if(!/^(A|BUTTON|ARTICLE|SECTION|DIV|FORM|INPUT|DETAILS|SUMMARY|NAV|LI|FOOTER)$/.test(e.tagName)||e.closest(".qrov,.totop,svg"))return;
      var r=surf(e);if(!r)return;var k=clip(e,m),a=Math.max(r.left,k[0]),b=Math.min(r.right,k[1]);if(b-a<76)return;
      /* вкладений блок майже на самому краю своєї картки — це та сама поверхня */
      for(var p=e.parentElement,n=0;p&&n<6;p=p.parentElement,n++)if(up.has(p)&&r.top-up.get(p)<14)return;var u=e.parentElement;while(u&&!up.has(u))u=u.parentElement;up.set(e,r.top);o.push({e:e,a:a,b:b,t:r.top+y,h:r.height,out:!u})});return o}
  /* найближча поверхня до точки (x,y) у вікні: під нею або картка, над якою відпустили */
  function near(S,x,y,strict){var top=(document.querySelector("header.un")||{offsetHeight:0}).offsetHeight+56,nav=document.querySelector(".unb"),bot=innerHeight-(nav?nav.offsetHeight:0)-6,b=null,bc=1e9;
    S.forEach(function(s){var t=s.t-scrollY,dx=Math.max(0,s.a+14-x,x-s.b+14),dy=t-y;if(strict&&(t<top||t>bot))return;if(dy<-10&&y>t+s.h)return;var q=(dy<0?-dy*1.15:dy)+dx*2.2;if(q<bc-.5){bc=q;b=s}});return b}

  /* куди стрибнути далі: перший ряд карток під нинішнім. Якщо його ще не видно — широка картка-посилання всередині нинішньої («Баг дня»);
     поля й кнопки минає, щоб не заважати вводити код.
     Вертає елемент, false — ряд є, але його ще не видно, null — нижче нічого немає */
  function below(){
    if(!M.q||M.q.some(function(e){return!e.isConnected}))M.q=all().filter(function(s){s.e._sn=!s.out;return(s.out||/^(A|ARTICLE)$/.test(s.e.tagName)&&s.b-s.a>=240*Z)&&s.e.tagName!=="FOOTER"&&!s.e.closest("footer.uf")}).map(function(s){return s.e});
    var hd=(document.querySelector("header.un")||{offsetHeight:0}).offsetHeight+60*Z,nav=document.querySelector(".unb"),bot=innerHeight-(nav?nav.offsetHeight:0)-24,o=origin(),x=o.left+(X0+M.x)*Z,R=T.getBoundingClientRect(),y0,t,b,bd,L2,more=false;
    for(var inn=0;inn<2;inn++){y0=Math.max(inn?R.top+30*Z:R.bottom-4,hd);t=1e9;b=null;bd=1e9;L2=[];
      M.q.forEach(function(e){if(!e.offsetWidth||!!e._sn!==!!inn||e===T||e.contains(T))return;var r=e.getBoundingClientRect(),k=clip(e);if(r.top<y0||Math.min(r.right,k[1])-Math.max(r.left,k[0])<84)return;L2.push([e,r]);t=Math.min(t,r.top)});
      if(t===1e9)continue;if(t>bot){if(!inn)more=true;continue}
      L2.forEach(function(q){var r=q[1];if(r.top>t+4)return;var d=Math.max(0,r.left-x,x-r.right);if(d<bd){bd=d;b=q[0]}});return b}
    return more?false:null}
  function hop(){var e=below();M.done=M.wait=0;if(e){var o=origin();bubble("");start(e,o.left+(X0+M.x)*Z,o.top+(Y0+H-10)*Z,true);return}
    if(e===false){M.wait=1;if(M.st==="rest"&&seen&&!M.told){M.told=1;bubble("Гортай, нижче ще сніг!",5000)}}else if(M.n)bubble("Готово, чисто!",5000)}

  /* ряд поверхонь: сама T і сусіди впритул на тій самій висоті, на них він перестрибує */
  function row(){var P=T.parentElement,r=T.getBoundingClientRect(),o=[],i,j;if(!P||r.width<40)return[];
    var k=clip(T),q=[].map.call(P.children,function(e){if(e===T)return r;if(e.hidden||!e.offsetWidth)return null;var x=surf(e);return x&&Math.abs(x.top-r.top)<4?x:null}).filter(Boolean).sort(function(a,b){return a.left-b.left});
    q=q.map(function(x){var a=Math.max(x.left,k[0]),b=Math.min(x.right,k[1]);return{a:a,b:b,me:x===r,x:x}}).filter(function(x){return x.b-x.a>=(x.me?40:84)});
    i=j=q.findIndex(function(x){return x.me});if(i<0)return[];while(i>0&&q[i].a-q[i-1].b<44*Z)i--;while(j<q.length-1&&q[j+1].a-q[j].b<44*Z)j++;
    q=q.slice(i,j+1);q.forEach(function(x){var e=[].find.call(P.children,function(n){var z=n.getBoundingClientRect();return z.left===x.x.left&&Math.abs(z.top-x.x.top)<4&&z.width===x.x.width})||T;x.r=Math.min(28,x.x.height/Z/2,parseFloat(getComputedStyle(e).borderTopLeftRadius)||2)});return q}
  function origin(){var o=L.getBoundingClientRect();Z=o.width/100||1;return o}
  /* true — є де стояти; снігу не чіпає, якщо ширини ті самі */
  function measure(){
    var o=origin(),q=row();if(!q.length){sg="";return false}
    K=innerWidth<=560?.94:1.06;hnd.style.width=42*K+"px";hnd.style.height=60*K+"px";var cw=document.documentElement.clientWidth,l=q[0].a,rr=q[q.length-1].b;
    PAD=Math.max(0,Math.min(16,Math.floor(l/Z),Math.floor((cw-rr)/Z)));X0=(l-o.left)/Z-PAD;W=(rr-l)/Z+PAD*2;H=Math.round(64*K)+18;Y0=(T.getBoundingClientRect().top-o.top)/Z+10-H;
    PL=q.map(function(p){return{a:(p.a-l)/Z+PAD+1,b:(p.b-l)/Z+PAD-1,r:p.r}});HS=rr-l<220*Z?8:11;
    DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cv.style.width=W+"px";cv.style.height=H+"px";
    /* смуга, де можна підсипати сніг: над чужими блоками вузька, щоб не забирати їхні кнопки */
    var h=D.contains(T)&&T.parentElement===D?H-12:12;snw.style.width=W+"px";snw.style.height=h+3+"px";snw.dataset.h=h;put();sg=sig();return true}
  function put(){cv.style.left=snw.style.left=X0+"px";cv.style.top=Y0+"px";snw.style.top=Y0+H-10-snw.dataset.h+"px"}
  function sig(){var q=row();return q.map(function(p){return Math.round((p.b-p.a)/Z)+":"+Math.round((p.a-q[0].a)/Z)}).join(";")+"|"+Math.round(Z*50)+"|"+(innerWidth<=560)}
  /* місце для сніговика над картками головної, щоб він не заступав текст */
  function room(){D.style.marginTop="";var pv=D.previousElementSibling;while(pv&&!pv.offsetHeight)pv=pv.previousElementSibling;if(!pv||!D.offsetWidth)return;
    var ld=pv.querySelector("#lead")||pv,R=D.getBoundingClientRect(),z=origin()&&Z,gap=(R.top-ld.getBoundingClientRect().bottom)/z,need=Math.round(64*(innerWidth<=560?.94:1.06))+10;
    if(gap<need)D.style.marginTop=Math.round((parseFloat(getComputedStyle(D).marginTop)||0)+need-gap)+"px"}
  function home(){return[].find.call(D.children,function(e){return e.offsetWidth&&surf(e)})}
  function show(v){L.style.visibility=v?"":"hidden";L.hidden=!v}
  /* картка зсунулась, змінила ширину чи зникла: переставляємо, щоб він не висів у повітрі */
  function sync(){
    if(!L||G||M.st==="fall")return;
    if(document.body.lastElementChild!==L&&!L.isConnected)document.body.appendChild(L);
    if(document.documentElement.dataset.mode==="t"){if(!L.hidden){bubble("");show(false);pause()}return}
    if(!T||!T.isConnected||!T.offsetWidth||!T.getBoundingClientRect().height){
      var h=home();if(L.hidden){if(!h)return;T=h;show(true);watch();reset();return}
      var o=origin(),x=o.left+(X0+M.x)*Z,y=o.top+(Y0+H-10)*Z,b=near(all(),x,y);if(b&&!red&&alive&&Math.abs(b.t-scrollY-y)<700){start(b.e,x,y,true);return}
      if(!h){show(false);pause();return}T=h;watch();reset();return}
    if(L.hidden){show(true);reset();return}
    var w=innerWidth+"|"+D.offsetWidth;if(w!==sync.w){sync.w=w;room()}
    var p=origin(),q=sig();if(q!==sg){reset();return}
    var r=row();if(!r.length)return;var nx=(r[0].a-p.left)/Z-PAD,ny=(T.getBoundingClientRect().top-p.top)/Z+10-H;if(Math.abs(nx-X0)>.4||Math.abs(ny-Y0)>.4){X0=nx;Y0=ny;put();hand();if(/ on/.test(bub.className))bubble("")}}
  function reset(){bubble("");if(!measure()){return}fill(4);SN=[];M.load=0;var p=PL[0];M.x=p.a+Math.min(34*K,(p.b-p.a)/2);
    if(red)still();else{if(M.st!=="wait"&&M.st!=="rise"){set("rest");M.t=1;M.q=null;M.done=lazy||M.wait?0:1;M.pz=2.6}draw();play()}}
  function fill(h){A=[];for(var x=0;x<=W;x+=ST)A.push(h*cap(x)*(1+.22*Math.sin(x*.07)+.16*Math.sin(x*.19+1)))}

  function shape(){var on=false,i,x;c.beginPath();
    for(i=0;i<A.length;i++){x=i*ST;if(A[i]>.35&&plat(x)){if(!on){c.moveTo(x,edge(x)+1);on=true}c.lineTo(x,edge(x)-A[i]-.6)}else if(on){on=false;back(i-1)}}
    if(on)back(i-1)}
  function back(j){for(var x=j*ST;j>=0&&A[j]>.35&&plat(j*ST);j--)c.lineTo(j*ST,edge(j*ST)+1);c.closePath()}
  function flake(k,f){k.beginPath();k.arc(f.x,f.y,f.r,0,6.2832);k.fillStyle="#fff";k.fill();k.strokeStyle="#6f8ecb";k.lineWidth=1.4;k.stroke()}
  function draw(){
    c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);c.lineJoin="round";
    var g=c.createLinearGradient(0,H-24,0,H-8);g.addColorStop(0,"#fff");g.addColorStop(1,"#cfddf7");shape();c.fillStyle=g;c.fill();c.strokeStyle="#6f8ecb";c.lineWidth=1.9;c.stroke();
    var i;
    if(M.load>4&&M.st!=="toss"){var r=Math.sqrt(M.load/1.7),px=M.x+M.d*(33*K+r*.55),py=ground(px)+1;if(plat(px)){c.beginPath();c.moveTo(px-r*1.15,py);c.bezierCurveTo(px-r,py-r*.9,px-r*.5,py-r*1.25,px,py-r*1.15);c.bezierCurveTo(px+r*.6,py-r*1.1,px+r*.9,py-r*.5,px+r*1.2,py);c.closePath();c.fillStyle=g;c.fill();c.stroke()}}
    if(M.st!=="wait"&&M.st!=="held"&&M.st!=="fall"){var P={t:M.T,br:Math.sin(M.T*2.4),blink:M.T%3.4<.13},p,q,up=0;
      if(M.st==="rise"){p=M.t/.7;P.grow=p>=1?1:Math.max(.02,1+Math.pow(p-1,3)*2.4+Math.pow(p-1,2)*1.4);P.joy=1}
      if(M.st==="land"){p=M.t/.45;P.sq=Math.max(0,Math.sin(Math.min(1,p*1.15)*Math.PI))*1.1;P.hat=Math.sin(Math.min(1,p)*Math.PI)*3;P.joy=1;P.a=.5}
      if(M.st==="go"){P.walk=M.walk;P.lean=.06+Math.min(.12,M.load/5000)}
      if(M.st==="toss"){p=M.t;q=p<.18?ease(p/.18):p<.38?1:0;if(p<.18){P.a=lerp(.62,.8,q);P.sq=q*.5;P.clump=.6+q*.4;P.lean=.14*q}
        else if(p<.38){q=ease((p-.18)/.2);P.a=lerp(.8,-.95,q);P.gx=lerp(5,9,q);P.gy=lerp(-24,-30,q);P.lean=lerp(.14,-.12,q);P.clump=p<.33?1:0}
        else{q=ease((p-.42)/.26);P.a=lerp(-.95,.62,q);P.gx=lerp(9,5,q);P.gy=lerp(-30,-24,q);P.lean=lerp(-.12,0,q);P.joy=q<.6}}
      if(M.st==="jump"){p=M.t/M.jt;up=Math.sin(Math.PI*p)*8*K;P.a=.2;P.walk=1.2;P.lean=.1;P.hat=Math.sin(Math.PI*p)*1.5;P.joy=1}
      if(M.st==="tick"){p=M.t/.8;up=Math.abs(Math.sin(p*Math.PI*2))*4*K;P.hat=Math.sin(p*Math.PI)*4.5;P.joy=1;P.a=.5}
      if(M.st==="rest"||M.st==="hint"){q=ease(M.t/.35);P.a=lerp(.62,1.5708,q);P.gx=lerp(5,19,q);P.gy=lerp(-24,-30,q);P.nod=Math.sin(M.T*.9)*.04;P.joy=bub&&/ on/.test(bub.className)}
      P.up=up;man(c,M.x,ground(M.x)+1-(A[Math.round(M.x/ST)]||0)*.3,K,M.d,P)}
    for(i=0;i<SN.length;i++)flake(c,SN[i]);hand();
  }
  /* невидима ручка, за яку беруть сніговика; ходить разом з ним */
  function hand(){if(!hnd||G)return;var x=Math.round((X0+M.x-21*K)/3)*3,y=Math.round(Y0+H-10-58*K),k=x+"|"+y;if(k!==hand.k){hand.k=k;hnd.style.left=x+"px";hnd.style.top=y+"px"}}
  function excess(d){var s=0;for(var i=0;i<A.length;i++){var g=(i*ST-M.x)*d;if(g>30*K&&A[i]>2.6)s+=A[i]}return s}
  function set(st){M.st=st;M.t=0}
  function toss(){var x=M.x+M.d*26*K,y=ground(M.x)-46*K,n=Math.min(15,5+Math.round(M.load/55));for(var i=0;i<n;i++)SN.push({x:x+Math.random()*10*M.d,y:y+Math.random()*8,vx:M.d*(50+Math.random()*95),vy:-(20+Math.random()*60),r:1.8+Math.random()*2.6});M.load=0}
  function puff(n){for(var i=0;i<n;i++)SN.push({x:M.x+(Math.random()-.5)*30,y:ground(M.x)-6,vx:(Math.random()-.5)*120,vy:-60-Math.random()*90,r:1.6+Math.random()*2})}
  function plan(){if(excess(M.d)>14){set("go");return}if(excess(-M.d)>14){M.d=-M.d;set("go");return}
    if(M.st!=="rest"){set("rest");M.wait=0;M.done=lazy?0:1;M.pz=M.n<2?2.6:.9;bubble(say(),2500)}}
  function step(dt){
    var i,f,p,nx,bx;M.t+=dt;M.T+=dt;
    for(i=SN.length;i--;){f=SN[i];f.vy+=430*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;p=edge(f.x)-(A[Math.round(f.x/ST)]||0);if(f.vy>0&&f.y>Math.min(p,H+6)||f.x<-8||f.x>W+8){if(f.add&&p<H)add(f.x,f.add,11);SN.splice(i,1)}}
    if(M.st==="held"){haul(dt);return}
    if(M.st==="fall"){drop(dt);return}
    if(M.st==="wait"){if(M.t>.5){M.x=PL[0].a+Math.min(34*K,(PL[0].b-PL[0].a)/2);M.d=1;set("rise");for(i=0;i<A.length&&i*ST<M.x+22*K;i++)A[i]=Math.min(A[i],.9); /* зліпився зі снігу в кутку картки */puff(9)}return}
    if(M.st==="rise"){if(M.t>1.1){if(ls("snih-hint")){plan();return}ls("snih-hint","1");set("hint");bubble("Візьми й перенеси мене!",4200)}return} /* підказка лише раз на пристрій */
    if(M.st==="hint"){if(M.t>4.2)plan();return}
    if(M.st==="land"){if(M.t>.55){M.st="go";plan()}return}
    if(M.st==="tick"){if(M.t>.8){set("rest");M.t=1;plan()}return}
    if(M.st==="toss"){if(M.t>=.33&&M.load)toss();if(M.t>.72)plan();return}
    if(M.st==="jump"){M.x=lerp(M.ja,M.jb,Math.min(1,M.t/M.jt));if(M.t>=M.jt)plan();return}
    if(M.st==="rest"){
      if(M.poke&&M.t>.45){M.poke=0;if(excess(1)>14||excess(-1)>14){bubble("");plan();return}}
      if(M.done&&M.t>M.pz&&!SN.length)hop();return}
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

  /* ── перенесення ──
     G: {s — поверхні, x,y — вказівник, ox,oy — зсув ніг від вказівника, to — куди стане, k — полотно з ним, f — риска на обраному краї} */
  var KW=150,KH=150,FX=75,FY=118;
  function lift(){var k=document.createElement("canvas"),z=K*Z,d=Math.min(2,window.devicePixelRatio||1);k.className="snK";k.width=KW*z*d;k.height=KH*z*d;k.style.width=KW*z+"px";k.style.height=KH*z+"px";k._s=z*d;document.documentElement.appendChild(k);return k}
  function paint(k,x,y,P){var z=K*Z;k.style.transform="translate("+(x-FX*z)+"px,"+(y-FY*z)+"px)";var g=k.getContext("2d");g.setTransform(k._s,0,0,k._s,0,0);g.clearRect(0,0,KW,KH);man(g,FX,FY,1,M.d,P)}
  function down(e){if(red||!alive||G||e.button>0||e.isPrimary===false||M.st==="wait"||M.st==="rise"||M.st==="fall")return;
    e.preventDefault();G={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,on:false,touch:e.pointerType!=="mouse"};try{hnd.setPointerCapture(e.pointerId)}catch(x){}}
  function grab(){var o=origin();G.on=true;ls("snih-hint","1");bubble("");if(M.load)toss();
    /* пальцем: сніговик висить вище пальця, щоб його було видно */
    G.ox=o.left+(X0+M.x)*Z-G.x0;G.oy=o.top+(Y0+H-10)*Z-G.y0-(G.touch?34:4);G.s=all();G.vx=0;G.px=G.x;G.k=lift();G.f=document.createElement("div");G.f.className="snF";document.documentElement.appendChild(G.f);
    hnd.classList.add("on");set("held");draw();look();play()}
  function move(e){if(!G||e.pointerId!==G.id)return;G.x=e.clientX;G.y=e.clientY;if(!G.on&&Math.hypot(G.x-G.x0,G.y-G.y0)>6)grab();if(G.on){e.preventDefault();look()}}
  function look(){var x=G.x+G.ox,y=G.y+G.oy,b=near(G.s,x,y,true)||near(G.s,x,y);G.to=b;if(b){var t=b.t-scrollY;G.f.style.cssText="left:"+(b.a+8)+"px;top:"+(t-3)+"px;width:"+(b.b-b.a-16)+"px"}G.f.hidden=!b}
  function haul(dt){if(!G)return;
    /* біля краю екрана сторінка гортається сама */
    var nav=document.querySelector(".unb"),bt2=innerHeight-(nav?nav.offsetHeight:0),v=G.y<105?-(105-G.y):G.y>bt2-70?G.y-bt2+70:0;if(v){var y=scrollY;scrollBy(0,Math.max(-13,Math.min(13,v*.22)));if(scrollY!==y)look()}
    G.vx=G.vx*.8+(G.x-G.px)*.2;G.px=G.x;if(Math.abs(G.vx)>1.2)M.d=G.vx>0?1:-1;
    paint(G.k,G.x+G.ox,G.y+G.oy,{t:M.T*3,walk:M.T*11,lean:Math.max(-.35,Math.min(.35,Math.abs(G.vx)*.03)),hat:1.6+Math.sin(M.T*9)*.8,joy:1,a:.1+Math.sin(M.T*8)*.12})}
  function up(e){if(!G||e.pointerId!==G.id)return;var g=G,bad=e.type!=="pointerup";
    if(!g.on){G=null;if(!bad)tickle();return}
    if(!bad){g.x=e.clientX;g.y=e.clientY;look()}
    var to=bad?null:g.to,x=g.x+g.ox,y=g.y+g.oy;g.f.remove();hnd.classList.remove("on");G=null;M.k=g.k;start(to?to.e:T,x,y)}
  /* падіння (чи підскок угору) з точки x,y у вікні на верхній край e */
  function start(e,x,y,auto){var old=T;T=e;SN=[];M.load=0;if(!measure()){T=old&&old.isConnected&&old.offsetWidth?old:home();if(!T||!measure()){if(M.k){M.k.remove();M.k=null}set("rest");return}}
    if(!M.k)M.k=lift();fill(0);watch();set("fall");
    var o=origin(),lx=(x-o.left)/Z-X0,b=null,i,q=1e9;for(i=0;i<PL.length;i++){var u=Math.max(PL[i].a+20*K,Math.min(PL[i].b-20*K,lx));if(PL[i].b-PL[i].a<40*K)u=(PL[i].a+PL[i].b)/2;if(Math.abs(u-lx)<q){q=Math.abs(u-lx);b=u}}
    M.x=b;M.fx=x;M.fy=y;M.sy=scrollY;M.auto=auto;M.done=M.wait=0;M.q=null;var t=o.top+(Y0+H-10)*Z;M.ft=t>y?Math.max(.12,Math.sqrt((t-y)/1500)):.3;drop(0);play()}
  function drop(){var o=origin(),tx=o.left+(X0+M.x)*Z,ty=o.top+(Y0+H-10)*Z,p=Math.min(1,M.t/M.ft),y0=M.fy-(scrollY-M.sy),y=ty>y0?y0+(ty-y0)*p*p:y0+(ty-y0)*ease(p)-Math.sin(p*Math.PI)*16;
    fill(HS*Math.min(1,M.t/Math.max(.3,M.ft)));
    paint(M.k,M.fx+(tx-M.fx)*ease(p),y,{t:M.T*3,walk:1.2,hat:2+5*p,joy:1,a:-.2});
    if(p>=1){M.k.remove();M.k=null;fill(HS);for(var i=0;i<A.length;i++)if(Math.abs(i*ST-M.x)<17*K)A[i]=Math.min(A[i],1.5);set("land");puff(12);draw();
      /* поставили рукою за край екрана — підгортаємо сторінку до нього */
      var hd=(document.querySelector("header.un")||{offsetHeight:0}).offsetHeight,dy=ty-70<hd?ty-hd-110:ty>innerHeight-80?ty-innerHeight+160:0;if(dy&&!M.auto)scrollBy({top:dy,behavior:"smooth"})}}

  function held(){var a=document.activeElement;return M.st!=="held"&&M.st!=="fall"&&M.st!=="land"&&(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||document.documentElement.classList.contains("u-proj"))}
  function loop(t){raf=requestAnimationFrame(loop);var g=t-last;if(g<(M.st==="held"||M.st==="fall"?12:30))return;last=t;
    if(g<250&&M.st!=="held"&&M.st!=="fall"){fr++;slow=slow*.95+g*.05;if(!lazy&&fr>60&&slow>110){lazy=true;M.done=0;if(M.st!=="rest"){M.load=0;fill(.9);set("rest");M.t=1}draw();pause();return}} /* повільний пристрій: сам більше не ходить, але перенести й підсипати можна */
    if(held()){if(!M.hold){M.hold=1;bubble("")}return}M.hold=0;
    step(Math.min(M.st==="fall"||M.st==="land"?.15:.06,g/1000));if(!raf)return;if(M.st!=="held"||SN.length)draw();
    /* усе прибрано, проходи скінчились: зупиняємо малювання зовсім */
    if(M.st==="rest"&&!M.done&&M.t>3&&!SN.length&&!M.poke&&!/ on/.test(bub.className))pause()}
  function play(){if(red||!alive||raf||L.hidden||!seen&&M.st!=="held"&&M.st!=="fall"||document.hidden)return;last=performance.now();raf=requestAnimationFrame(loop)}
  function pause(){cancelAnimationFrame(raf);raf=0}
  function vis(){document.hidden?pause():play()}
  function tickle(){if(!alive)return;if(M.st==="rest"||M.st==="go"||M.st==="hint"){if(M.load)toss();set("tick");bubble("Ой, лоскотно!",1600);play()}}
  function tap(e){if(red||!alive||M.st==="wait"||M.st==="rise"||M.st==="held"||M.st==="fall"||M.st==="land")return;var x=(e.clientX-origin().left)/Z-X0,i;
    if(Math.abs(x-M.x)<19*K){tickle();return}
    if(!plat(x))return;for(i=0;i<12;i++)SN.push({x:x+(Math.random()-.5)*26,y:H-88*K-Math.random()*26,vx:(Math.random()-.5)*16,vy:30+Math.random()*50,r:1.8+Math.random()*2.4,add:2.6});
    M.poke=1;bubble("");if(M.st==="rest")M.t=0;play()}
  function still(){fill(11);var i;M.x=PL[0].a+(PL[0].b-PL[0].a)*.3;M.d=1;for(i=0;i<A.length;i++)if(i*ST<M.x+30*K)A[i]=Math.min(A[i],.9);M.st="rest";M.t=1;M.T=1;draw();bubble(say())}
  function watch(){if(!ro)return;ro.disconnect();ro.observe(document.body);ro.observe(T);if(T.parentElement)[].forEach.call(T.parentElement.children,function(e){ro.observe(e)})}
  function on(){
    if(L||!D)return;red=matchMedia("(prefers-reduced-motion:reduce)").matches;
    css=document.createElement("style");css.textContent=".snL{position:absolute;left:0;top:0;width:100px;height:0;z-index:6;pointer-events:none;will-change:transform}.snL[hidden]{display:none}.snC{position:absolute;pointer-events:none}"+
      ".snT[hidden]{display:none}.snT{position:absolute;pointer-events:auto;touch-action:manipulation;cursor:pointer;-webkit-tap-highlight-color:transparent}"+
      ".snH{position:absolute;left:0;top:0;pointer-events:auto;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.snH.on{cursor:grabbing}.snH[hidden]{display:none}"+
      ".snK{position:fixed;left:0;top:0;z-index:90;pointer-events:none;will-change:transform}.snF{position:fixed;z-index:89;height:5px;border-radius:5px;background:#2f5bea;box-shadow:0 0 0 2px #fff,0 0 12px 3px #2f5bea99;pointer-events:none}.snF[hidden]{display:none}"+
      ".snB{position:absolute;white-space:nowrap;padding:5px 12px;border-radius:14px;background:var(--surface,#fff);color:var(--ink,#18202f);border:2px solid var(--ink,#18202f);font:800 15px/1.35 Nunito,system-ui,sans-serif;pointer-events:none;opacity:0;transform:scale(.7);transform-origin:0 70%;transition:opacity .16s,transform .22s cubic-bezier(.3,1.6,.6,1)}.snB.l{transform-origin:100% 70%}.snB.on{opacity:1;transform:none}"+
      ".snB:after{content:'';position:absolute;left:-7px;top:11px;width:9px;height:9px;background:inherit;border:solid var(--ink,#18202f);border-width:0 0 2px 2px;transform:rotate(45deg)}.snB.l:after{left:auto;right:-7px;transform:rotate(225deg)}@media print{.snL,.snK,.snF{display:none}}";
    document.head.appendChild(css);
    var el=function(t,n){var e=document.createElement(t);e.className=n;L.appendChild(e);return e};
    L=document.createElement("div");L.className="snL";L.setAttribute("aria-hidden","true");document.body.appendChild(L);snw=el("div","snT");cv=el("canvas","snC");hnd=el("div","snH");hand.k="";bub=el("div","snB");c=cv.getContext("2d");
    if(!c){off();return}
    if(window.ResizeObserver)ro=new ResizeObserver(function(){if(!rq)rq=requestAnimationFrame(function(){rq=0;sync()})});iv=setInterval(function(){if(document.hidden)return;sync();if(!alive||L.hidden||G||held())return;if(M.wait&&M.st==="rest"){hop();return}
      /* учень прогорнув далі посеред роботи: решту снігу ніхто не бачить, тож наздоганяє у видимому ряду (коли сторінка вже стоїть) */
      var y=scrollY,o=y===M.gy;M.gy=y;if(o&&!seen&&!lazy&&/^(go|toss|jump|rest|tick)$/.test(M.st)&&T.getBoundingClientRect().bottom<0){var e=below();if(e)hop()}},500);addEventListener("resize",sync);document.addEventListener("scroll",side,{capture:true,passive:true});
    M={x:0,d:1,st:"wait",t:0,T:0,walk:0,load:0,n:0,done:0,wait:0};alive=!red;if(red)hnd.hidden=snw.hidden=true;
    if(window.IntersectionObserver&&!red){io=new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;seen?play():M.st==="held"||M.st==="fall"||pause()});io.observe(cv)}
    if(!red){snw.addEventListener("click",tap);hnd.addEventListener("pointerdown",down);hnd.addEventListener("pointermove",move);hnd.addEventListener("pointerup",up);hnd.addEventListener("pointercancel",up);
      hnd.addEventListener("touchstart",function(e){e.preventDefault()},{passive:false}); /* старі iPad: не гортати сторінку, коли тягнуть його */
      document.addEventListener("visibilitychange",vis)}
    T=home();if(!T||document.documentElement.dataset.mode==="t"){T=null;show(false);return} /* вигляд учителя: чекає, поки повернуться картки учня */
    room();sync.w=innerWidth+"|"+D.offsetWidth;if(!measure()){off();return}watch();
    if(red)still();else{fill(HS);draw();play()}}
  /* гортання вбік стрічки, на картці якої він стоїть */
  function side(e){if(T&&e.target!==document&&e.target.contains&&e.target.contains(T))sync()}
  function off(){pause();alive=false;clearTimeout(bt);clearInterval(iv);if(G){if(G.k)G.k.remove();if(G.f)G.f.remove();G=null}if(M.k){M.k.remove();M.k=null}if(io){io.disconnect();io=null}if(ro){ro.disconnect();ro=null}
    document.removeEventListener("visibilitychange",vis);document.removeEventListener("scroll",side,true);removeEventListener("resize",sync);if(L){L.remove();css.remove();L=cv=bub=hnd=null}SN=[];seen=true;sync.w="";if(D)D.style.marginTop=""}
  window.SNIH={man:man,on:on,off:off,state:function(){var o=L?L.getBoundingClientRect():{left:0,top:0},r=T&&T.getBoundingClientRect();return{st:M.st,x:M.x,wait:M.wait,run:!!raf,n:M.n,snow:A.reduce(function(a,b){return a+b},0),pl:PL.length,hidden:!L||L.hidden,
    fx:o.left+(X0+M.x)*Z,fy:o.top+(Y0+H-10)*Z,ty:r?r.top:0,on:T?T.tagName+"."+T.className:"",box:PL.map(function(p){return[o.left+(X0+p.a-1)*Z,(p.b-p.a+2)*Z]})}},el:function(){return T}};
})();
