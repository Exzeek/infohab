/* Ательє героя · рушій ляльки. Усе малює одна функція draw(): редактор, сцену, картинку в рюкзак і кадри.
   Крій не картинка поверх героя: його форма щоразу рахується з розмірів тіла (рамка R), тому сидить на кожному герої й рухається з ним.
   Одиниці: земля y=0, угору — мінус; герой заввишки близько 330. */
import{tile,cell,pal,mix,lum}from"./tkanyna.js";import{GRIP}from"./trof.js";
/* старі iPad не мають roundRect */
{const p=CanvasRenderingContext2D.prototype;if(!p.roundRect)p.roundRect=function(x,y,w,h,r){r=Math.min(Math.abs(+r||0),Math.abs(w)/2,Math.abs(h)/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()}}
export const OUT="#1b1e28";const LW=4.2,PI=Math.PI,{sin,cos,min,max,abs,hypot}=Math;
const lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>max(a,min(b,v));
export const BODY={
 kid:{n:"Дитина",leg:104,legW:25,hip:19,tor:98,sh:45,wa:36,hi:39,arm:84,armW:21,hx:62,hy:58,nk:4,foot:23,hand:12.5},
 robot:{n:"Робот",leg:84,legW:23,hip:27,tor:104,sh:57,wa:56,hi:53,arm:88,armW:19,hx:68,hy:50,nk:9,foot:28,hand:14,box:1},
 zvir:{n:"Звірятко",leg:62,legW:33,hip:23,tor:100,sh:46,wa:53,hi:55,arm:68,armW:26,hx:78,hy:62,nk:-4,foot:29,hand:14}};
/* дівчинка (b.g="d") і хлопчик ("h"): та сама дитина з іншою поставою; без g — герой зі старих збережень */
const KID={d:{...BODY.kid,n:"Дівчинка",sh:42,wa:33,hi:40,hx:61,armW:20},h:{...BODY.kid,n:"Хлопчик",sh:47,wa:40,hi:38,hy:57}};
export const bodyOf=(h,b)=>h==="kid"&&b&&KID[b.g]||BODY[h];
export const SKIN={kid:["#ffe0c7","#f9c9a4","#e8ab7e","#c68657","#94603c","#6b4430"],robot:["#ced4da","#74c0fc","#63e6be","#ffd43b","#ff8787","#b197fc"],zvir:["#f4a259","#adb5bd","#fff4e6","#a47148","#8ce99a","#91a7ff"]};
export const HAIRC=["#3b2417","#7a4a21","#d9952b","#f3d27a","#c0392b","#1b1e28","#f06595","#4dabf7","#69db7c"];
export const EYEC=["#5c3d2e","#1c7ed6","#2f9e44","#7048e8","#e8590c","#22d3ee"];
export const STYLE={
 div:[["hvo","Хвостики"],["kos","Коси"],["hvi","Високий хвіст"],["dov","Довге"],["kar","Каре"],["kuch","Кучері"],["puc","Пучок"],["kor","Коротка"]],
 hlo:[["chub","Чуб"],["kor","Коротка"],["pro","Проділ"],["izh","Їжачок"],["kuch","Кучері"],["iro","Ірокез"],["kar","Довша"]],
 robot:[["ant","Антена"],["dva","Дві антени"],["rad","Радар"],["vuh","Болти"],["gre","Гребінь"]],
 zvir:[["kit","Котик"],["zai","Зайчик"],["lys","Лисичка"],["ved","Ведмедик"],["pes","Песик"],["drak","Дракончик"]]};

/* ---------- тканина як заливка ---------- */
let GLOW=0;const K=f=>GLOW?"#000":f;
function fabFill(c,F,o={}){ /* o: x0,y0 — центр орнаменту */
 if(F.r==="emb"){c.fillStyle=pal(F)[+F.d[0]];c.fill();return}
 const t=tile(F),s=cell(F),q=F.n===16?8:16,k=s/q,P=c.createPattern(t,"repeat");P.setTransform(new DOMMatrix([k,0,0,k,(o.x0||0)-F.n*s/2,(o.y0||0)]));c.imageSmoothingEnabled=true;c.fillStyle=P;c.fill()}
/* path — функція, що ставить контур; f — тканина або колір */
function shp(c,path,f,o={}){c.beginPath();path(c);c.save();if(typeof f==="string"){c.fillStyle=K(f);c.fill()}else{fabFill(c,f,o);
  if(f.r==="emb"&&o.emb){const w=min([40,56,74][f.s],o.emb.w||99);c.save();c.clip();c.imageSmoothingEnabled=true;c.drawImage(tile(f),o.emb.x-w/2,o.emb.y-w/2,w,w);c.restore()}}
 if(o.sh!==0&&!GLOW){c.clip();const b=o.b||[-60,60];const g=c.createLinearGradient(b[0],0,b[1],0);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(.45,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(20,16,50,.2)");c.fillStyle=g;c.fill()}
 c.restore();if(o.lw!==0){c.lineWidth=o.lw||LW;c.strokeStyle=K(o.st||OUT);c.lineJoin=c.lineCap="round";c.stroke()}}
const line=(c,w,s,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineWidth=w;c.strokeStyle=K(s);c.lineCap=c.lineJoin="round";c.stroke()};
const circ=(c,x,y,r,f,lw=LW)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=K(f);c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=K(OUT);c.stroke()}};
const ell=(c,x,y,a,b,f,lw=0,rot=0)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fillStyle=K(f);c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=K(OUT);c.stroke()}};
const at=(c,x,y,a,f)=>{c.save();c.translate(x,y);if(a)c.rotate(a);f();c.restore()};

/* ---------- рамка тіла: спільна для ляльок і для намальованого героя ---------- */
function frame(B){const yh=-B.leg,ys=yh-B.tor,yw=lerp(ys,yh,.6);
 const hw=y=>{const t=cl((y-ys)/(yh-ys),0,1);return t<.6?lerp(B.sh,B.wa,t/.6*(2-t/.6)):lerp(B.wa,B.hi,(t-.6)/.4)};
 return{B,ys,yh,yw,hw,cx:0,leg:B.leg,sh:B.sh,hi:B.hi,head:{x:0,y:ys-B.nk-B.hy+8,rx:B.hx,ry:B.hy}}}
export const frameOf=(h,b)=>h==="mine"?null:frame(bodyOf(h,b));

/* контур тулуба й усього, що на ньому: e — запас на товщину одягу, fl — розліт донизу, sw — гойдання */
function torso(R,o){const{ys,yh,yw,hw}=R,e=o.e||0,y1=o.y1??yh,fl=o.fl||0,sw=o.sw||0,nk=o.nk??15,nd=o.nd??6,y0=o.y0;
 const X=y=>hw(min(y,yh))+e+(y>yw?fl*(y-yw)/60:0),S=y=>y>yw?sw*((y-yw)/90)**1.3:0;
 return c=>{const P=[],top0=ys+(R.B.box?9:15);for(let y=y0??top0;y<y1-6;y+=9)P.push(y);P.push(y1);
  if(y0==null){c.moveTo(-nk,ys-5);c.quadraticCurveTo(-X(top0)-(R.B.box?3:0),ys-(R.B.box?6:3),-X(top0),top0)}else c.moveTo(-X(y0),y0);
  for(const y of P)c.lineTo(-X(y)+S(y),y);
  const w=X(y1),s=S(y1);if(o.wave){const n=o.wave;for(let i=0;i<n;i++){const a=-w+2*w*i/n,b=-w+2*w*(i+1)/n;c.quadraticCurveTo(s+(a+b)/2,y1+11+2*sin(i*2+(o.t||0)*5),s+b,y1)}}else c.quadraticCurveTo(s,y1+7,s+w,y1);
  for(const y of P.reverse())c.lineTo(X(y)+S(y),y);
  if(y0==null){c.quadraticCurveTo(X(top0)+(R.B.box?3:0),ys-(R.B.box?6:3),nk,ys-5);if(o.v)c.lineTo(0,ys+nd);else c.quadraticCurveTo(0,ys+nd*1.6,-nk,ys-5)}c.closePath()}}
/* рукав чи холоша в місцевих осях кінцівки (униз по y) */
const tube=(w0,w1,y0,y1,cap)=>c=>{c.moveTo(-w1,y1);c.lineTo(-w0,y0+(cap||0));if(cap)c.quadraticCurveTo(-w0,y0,0,y0);else c.lineTo(-w0,y0);if(cap)c.quadraticCurveTo(w0,y0,w0,y0+cap);else c.lineTo(w0,y0);c.lineTo(w1,y1);c.quadraticCurveTo(0,y1+5,-w1,y1);c.closePath()};

/* ---------- крій. v = [довжина, рукав, ширина] від 0 до 10; tg — ознаки для місій ---------- */
export const CUT={
 top:{tee:{n:"Футболка",v:[4,3,2],tg:["легке"]},mai:{n:"Майка",v:[4,-1,1],tg:["легке","спорт"]},sor:{n:"Сорочка",v:[5,9,2],tg:["святкове"]},hud:{n:"Худі",v:[5,9,4],tg:["тепле"]},kur:{n:"Куртка",v:[5,10,4],tg:["тепле","від дощу"]},suk:{n:"Сукня",v:[6,2,6],tg:["святкове","легке"]}},
 bot:{sht:{n:"Штани",v:[9,-1,3],tg:["тепле"]},sho:{n:"Шорти",v:[3,-1,4],tg:["легке","спорт"]},spi:{n:"Спідниця",v:[3,-1,6],tg:["легке"]},shr:{n:"Шаровари",v:[8,-1,9],tg:["святкове"]}},
 shoe:{kro:{n:"Кросівки",v:[-1,-1,-1],tg:["спорт"]},cho:{n:"Чобітки",v:[4,-1,-1],tg:["від дощу","тепле"]},san:{n:"Сандалі",v:[-1,-1,-1],tg:["легке"]},rak:{n:"Ракетні",v:[-1,-1,-1],tg:["космос"],lock:"m7"}},
 head:{kep:{n:"Кепка",v:[-1,-1,-1],tg:["спорт","легке"]},sha:{n:"Шапка",v:[-1,-1,-1],tg:["тепле"]},kap:{n:"Капелюх",v:[-1,-1,5],tg:["святкове"]},ban:{n:"Бант",v:[-1,-1,-1],tg:["святкове"]},nav:{n:"Навушники",v:[-1,-1,-1],tg:["тепле"]},vin:{n:"Вінок",v:[-1,-1,-1],tg:["святкове"],lock:"m2"},sho:{n:"Шолом",v:[-1,-1,-1],tg:["космос","від дощу"],lock:"m8"},kor:{n:"Корона",v:[-1,-1,-1],tg:["святкове"],lock:"m9"}},
 back:{pla:{n:"Плащ",v:[8,-1,4],tg:["від дощу"]},sha:{n:"Шарф",v:[4,-1,-1],tg:["тепле"]},nap:{n:"Наплічник",v:[-1,-1,-1],tg:["похід"]},kry:{n:"Крила",v:[-1,-1,5],tg:["казка"],lock:"m4"},jet:{n:"Реактивний ранець",v:[-1,-1,-1],tg:["космос"],lock:"m6"}},
 hand:{myach:{n:"М'яч",tg:["спорт"]},par:{n:"Парасоля",tg:["від дощу"]},lih:{n:"Ліхтарик",tg:["похід"],lock:"m3"},pal:{n:"Чарівна паличка",tg:["казка"],lock:"m1"},pra:{n:"Прапорець",tg:["святкове"]},item:{n:"З рюкзака",tg:[]}}};
export const SLOT=[["body","Вигляд"],["head","Голова"],["top","Верх"],["bot","Низ"],["shoe","Взуття"],["back","Спина"],["hand","Рука"]];
export const VN=["Довжина","Рукав","Ширина"];
const tk=v=>v/10;

/* ---------- намальований герой (з Барвинки, рюкзака) ---------- */
/* ln = {t,n,w,a}: маківка, шия, пояс, кісточки — частки висоти малюнка */
export function autoLines(im){const S=scan(im);const{W,H,run}=S;let bi=.45,bw=1e9;for(let y=H*.24|0;y<H*.62;y++){const r=run[y];if(!r)continue;const w=(r[1]-r[0])*(1+abs(y/H-.44)*.9);if(w<bw){bw=w;bi=y/H}}
 /* шия має бути вужча за голову; інакше ділимо за пропорцією */
 const hd=max(...run.slice(0,max(2,bi*H|0)).map(r=>r?r[1]-r[0]:0));const nk=run[bi*H|0];if(!nk||nk[1]-nk[0]>hd*.86)bi=.46;
 return{t:+(max(0,run.findIndex(Boolean))/H).toFixed(3),n:+bi.toFixed(3),w:+(bi+(1-bi)*.52).toFixed(3),a:.92}}
function scan(im){const w0=im.naturalWidth||im.width,h0=im.naturalHeight||im.height,H=min(320,h0),W=max(8,Math.round(w0*H/h0)),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,W,H);const D=x.getImageData(0,0,W,H).data,m=new Uint8Array(W*H),hol=new Uint8Array(W*H);let sx=0,n=0;for(let i=0;i<W*H;i++)if(D[i*4+3]>90)m[i]=1;
 /* незафарбоване всередині контуру — теж герой (у Барвинці воно прозоре): заливаємо від краю, решта порожнього — дірки */
 {const o=new Uint8Array(W*H),q=[];const p=i=>{if(!m[i]&&!o[i]){o[i]=1;q.push(i)}};for(let x=0;x<W;x++){p(x);p((H-1)*W+x)}for(let y=0;y<H;y++){p(y*W);p(y*W+W-1)}while(q.length){const i=q.pop(),x=i%W;if(x)p(i-1);if(x<W-1)p(i+1);if(i>=W)p(i-W);if(i<W*(H-1))p(i+W)}for(let i=0;i<W*H;i++)if(!m[i]&&!o[i])m[i]=hol[i]=1}
 for(let i=0;i<W*H;i++)if(m[i]){sx+=i%W;n++}const cx=n?sx/n:W/2,run=[];
 /* у рядку беремо відрізок, найближчий до осі героя (дрібні просвіти ігноруємо) */
 for(let y=0;y<H;y++){const L=[];let a=-1,gap=0;for(let q=0;q<=W;q++){const on=q<W&&m[y*W+q];if(on){if(a<0)a=q;gap=0}else if(a>=0&&++gap>3){L.push([a,q-gap]);a=-1}}if(a>=0)L.push([a,W-1]);L.sort((p,q)=>max(0,p[0]-cx,cx-p[1])-max(0,q[0]-cx,cx-q[1])||(q[1]-q[0])-(p[1]-p[0]));run.push(L[0]||null)}
 return{W,H,D,m,hol,cx,run,n}}
export const UH=330;
export function prepMine(im,ln){const S=scan(im),{W,H,D,m,run}=S,K=UH/H,yn=cl(ln.n*H|0,4,H-8),yw=cl(ln.w*H|0,yn+3,H-4),ya=cl(ln.a*H|0,yw+2,H-1),yt=cl(ln.t*H|0,0,yn-2);
 const med=(a,q)=>{a=a.filter(v=>v!=null).sort((p,r)=>p-r);return a.length?a[min(a.length-1,a.length*q|0)]:0};
 const hr=run.slice(yt,yn).filter(Boolean),hcx=med(hr.map(r=>(r[0]+r[1])/2),.5)||S.cx,hrx=max(8,med(hr.map(r=>(r[1]-r[0])/2),.7));
 const lo=run.slice(yn+(yw-yn)*.35|0,yw+1).filter(Boolean),tcx=med(lo.map(r=>(r[0]+r[1])/2),.5)||S.cx;let thw=max(6,med(lo.map(r=>(r[1]-r[0])/2),.2));
 /* підписи пікселів: 1 голова, 2 тулуб, 3 рука, 4 нога */
 const lb=new Uint8Array(W*H),ds=new Float32Array(W*H),tol=max(2,thw*.1);
 for(let y=yt;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!m[i])continue;if(y<yn)lb[i]=1;else if(y<=yw)lb[i]=abs(x-tcx)<=thw+tol?2:3;else lb[i]=9}
 /* нижче пояса: що з'єднане з поясом під тулубом — ноги, решта (кисті, хвости) — руки */
 const q=[];for(let x=max(0,Math.ceil(tcx-thw));x<=min(W-1,tcx+thw);x++){const i=(yw+1)*W+x;if(yw+1<H&&lb[i]===9){lb[i]=4;q.push(i)}}
 for(let k=0;k<q.length;k++){const i=q[k],x=i%W;for(const j of[x?i-1:-1,x<W-1?i+1:-1,i-W,i+W])if(j>=0&&j<W*H&&lb[j]===9){lb[j]=4;q.push(j)}}
 for(let i=0;i<W*H;i++)if(lb[i]===9)lb[i]=3;
 const mx=[1,1],jy=yn+(yw-yn)*.14;for(let i=0;i<W*H;i++)if(lb[i]===3){const x=i%W,y=i/W|0,s=x<tcx?0:1,d=hypot(x-(tcx+(s?thw:-thw)),y-jy);ds[i]=d;if(d>mx[s])mx[s]=d}for(let i=0;i<W*H;i++)if(lb[i]===3)ds[i]/=mx[i%W<tcx?0:1];
 let hand=[tcx+thw+6,yn+(yw-yn)*.8],bd=-1;for(let i=0;i<W*H;i++)if(lb[i]===3&&i%W>tcx){const d=i%W-tcx+.35*abs((i/W|0)-jy);if(d>bd){bd=d;hand=[i%W,i/W|0]}}
 const X=x=>(x-W/2)*K,Y=y=>(y-H)*K,ys=Y(yn),yh=Y(yw),sh=thw*K;
 const c=document.createElement("canvas");const k2=min(3,1000/H);c.width=W*k2;c.height=H*k2;const g=c.getContext("2d");g.imageSmoothingQuality="high";if(S.hol.includes(1)){/* білий папір під незафарбованим */const q=document.createElement("canvas");q.width=W;q.height=H;const I=new ImageData(W,H);for(let i=0;i<W*H;i++)if(S.hol[i])I.data.fill(255,i*4,i*4+4);q.getContext("2d").putImageData(I,0,0);for(const[a,b]of[[0,0],[-1,0],[1,0],[0,-1],[0,1]])g.drawImage(q,a*k2,b*k2,c.width,c.height)}g.drawImage(im,0,0,c.width,c.height);
 /* темні лінії малюнка лишаються поверх тканини; якщо тіло саме темне — лише контур одягу */
 const L=new Uint8ClampedArray(W*H*4);let dk=0,bn=0;for(let i=0;i<W*H;i++)if(lb[i]>1){bn++;const v=D[i*4]*.3+D[i*4+1]*.59+D[i*4+2]*.11;if(v<84){dk++;L[i*4+3]=min(255,(84-v)*7);L[i*4]=27;L[i*4+1]=30;L[i*4+2]=40}}
 let lc=null;if(dk<bn*.4){lc=document.createElement("canvas");lc.width=W;lc.height=H;lc.getContext("2d").putImageData(new ImageData(L,W,H),0,0)}
 return{im:c,W,H,K,lb,ds,lc,yn,yw,ya,R:{mine:1,B:{box:0},ys,yh,yw:lerp(ys,yh,.6),leg:-yh,ank:-Y(ya),sh,hi:sh,cx:X(tcx),hw:()=>sh,head:{x:X(hcx),y:(Y(yt)+ys)/2,rx:hrx*K,ry:max(14,(ys-Y(yt))/2)},hand:{x:X(hand[0]),y:Y(hand[1])}},rc:new Map()}}
/* шматок силуету, зафарбований тканиною; key — для кешу маски */
function region(c,M,key,test,F,o){let a=M.rc.get(key);if(!a){const{W,H}=M,I=new ImageData(W,H);let n=0;for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++)if(M.lb[i]&&test(M.lb[i],y,M.ds[i])){I.data[i*4+3]=255;n++}
   const m=document.createElement("canvas");m.width=W;m.height=H;m.getContext("2d").putImageData(I,0,0);
   /* силует із запасом 2 пікселі: одяг трохи більший за тіло, контур навколо всього шматка */
   const gr=(src,r,col)=>{const g=document.createElement("canvas");g.width=W;g.height=H;const x=g.getContext("2d");for(let k=0;k<12;k++)x.drawImage(src,cos(k*PI/6)*r,sin(k*PI/6)*r);x.drawImage(src,0,0);if(col){x.globalCompositeOperation="source-in";x.fillStyle=col;x.fillRect(0,0,W,H)}return g};
   const body=gr(m,1.6);a={m:body,o:gr(body,3.2,OUT),n};if(M.rc.size>60)M.rc.clear();M.rc.set(key,a)}
 if(!a.n)return;const{W,H,K}=M,z=2,fk=key[0]+F.n+F.d+F.p+F.r+F.s+(o&&o.emb|0)+key;M.fc=M.fc||new Map();let t=M.fc.get(fk);if(!t){t=document.createElement("canvas");t.width=W*z;t.height=H*z;const x=t.getContext("2d");x.setTransform(z/K,0,0,z/K,W*z/2,H*z);
 x.beginPath();x.rect(-W*K,-H*K,W*K*2,H*K*2);fabFill(x,F,{x0:M.R.cx,y0:M.R.ys});if(F.r==="emb"&&o&&o.emb){const w=min([40,56,74][F.s],M.R.sh*1.7);x.drawImage(tile(F),M.R.cx-w/2,o.emb-w/2,w,w)}
 const g=x.createLinearGradient(M.R.cx-M.R.sh*1.4,0,M.R.cx+M.R.sh*1.4,0);g.addColorStop(0,"rgba(255,255,255,.14)");g.addColorStop(.5,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(20,16,50,.18)");x.fillStyle=g;x.fillRect(-W*K,-H*K,W*K*2,H*K*2);
 x.setTransform(1,0,0,1,0,0);if(M.lc&&!(o&&o.nl))x.drawImage(M.lc,0,0,W*z,H*z);x.globalCompositeOperation="destination-in";x.imageSmoothingEnabled=true;x.drawImage(a.m,0,0,W*z,H*z);if(M.fc.size>24)M.fc.clear();M.fc.set(fk,t)}
 c.imageSmoothingEnabled=true;c.drawImage(a.o,-W*K/2,-H*K,W*K,H*K);c.drawImage(t,-W*K/2,-H*K,W*K,H*K)}

/* ---------- поза ---------- */
export function pose(kind="stand",t=0){const P={bob:0,lean:0,ll:[0,1],lr:[0,1],al:.17,ar:.17,head:0,sw:0,blink:0,face:"ok",t,sx:1,sy:1,jump:0};
 const w=sin(t*2.1);P.blink=(t%3.7)<.12?1:0;
 if(kind==="stand"){P.bob=w*1.2;P.al=.17+w*.02;P.ar=.17-w*.02;P.sw=sin(t*1.4)*2}
 else if(kind==="walk"){const s=sin(t*7.2),u=cos(t*7.2);P.ll=[s*.05,1-max(0,s)*.2];P.lr=[s*.05,1-max(0,-s)*.2];P.bob=-abs(u)*5;P.lean=s*.035;P.al=.24+s*.26;P.ar=.24-s*.26;P.head=-s*.03;P.sw=s*9;P.face="joy"}
 else if(kind==="wave"){P.ar=2.45+sin(t*9)*.28;P.head=.06;P.face="joy";P.bob=w}
 else if(kind==="jump"){const k=abs(sin(t*4.6));P.jump=-k*46;P.al=.4+k*1.7;P.ar=.4+k*1.7;P.ll=[-.1*k,1-.12*k];P.lr=[.1*k,1-.12*k];P.sw=-k*3;P.face="joy";P.sy=k<.12?.95:1;P.sx=k<.12?1.05:1}
 else if(kind==="dance"){const s=sin(t*6.4);P.lean=s*.11;P.al=1.15+s*.9;P.ar=1.15-s*.9;P.bob=-abs(sin(t*6.4))*8;P.ll=[.05+s*.09,1-max(0,s)*.12];P.lr=[-.05+s*.09,1-max(0,-s)*.12];P.head=s*.09;P.sw=s*14;P.face="joy"}
 else if(kind==="sad"){P.head=.07;P.bob=2;P.al=.06;P.ar=.06;P.face="sad"}
 else if(kind==="wow"){P.al=.9;P.ar=.9;P.face="wow";P.bob=-2}
 else if(kind==="export"){P.al=.3;P.ar=.3;P.face="joy"}
 return P}

/* ---------- голова ---------- */
function hairBack(c,s,h,X,Y){const f=p=>shp(c,p,h,{b:[-X*1.4,X*1.4]});
 if(s==="dov")f(c=>{c.moveTo(-X*1.02,-Y*.3);c.bezierCurveTo(-X*1.38,Y*.5,-X*1.32,Y*1.2,-X*1.06,Y*1.78);c.quadraticCurveTo(0,Y*1.98,X*1.06,Y*1.78);c.bezierCurveTo(X*1.32,Y*1.2,X*1.38,Y*.5,X*1.02,-Y*.3);c.closePath()});
 if(s==="kar")f(c=>{c.moveTo(-X,-Y*.4);c.bezierCurveTo(-X*1.34,Y*.2,-X*1.28,Y*.7,-X*1.14,Y*.98);c.quadraticCurveTo(0,Y*1.12,X*1.14,Y*.98);c.bezierCurveTo(X*1.28,Y*.7,X*1.34,Y*.2,X,-Y*.4);c.closePath()});
 if(s==="hvo")for(const k of[-1,1]){f(c=>{c.moveTo(k*X*.84,-Y*.5);c.bezierCurveTo(k*X*1.7,-Y*.95,k*X*1.95,Y*.3,k*X*1.5,Y*.95);c.bezierCurveTo(k*X*1.3,Y*.55,k*X*1.1,Y*.2,k*X*.86,-Y*.1);c.closePath()});circ(c,k*X*1.0,-Y*.42,7.5,"#ff6b8b")}
 if(s==="kos")for(const k of[-1,1]){for(let i=4;i>=0;i--)ell(c,k*X*(1.06+i*.03),Y*(.3+i*.33),13.5-i*.9,13-i*.6,h,LW);circ(c,k*X*1.19,Y*1.9,7,"#ffd43b")}
 if(s==="hvi"){f(c=>{c.moveTo(X*.16,-Y*1.1);c.bezierCurveTo(X*.7,-Y*1.95,X*1.75,-Y*1.5,X*1.72,-Y*.4);c.bezierCurveTo(X*1.7,Y*.2,X*1.5,Y*.62,X*1.2,Y*.9);c.bezierCurveTo(X*1.34,Y*.2,X*1.2,-Y*.4,X*.66,-Y*.86);c.closePath()});ell(c,X*.52,-Y*1.1,13,8,"#ff6b8b",LW,.7)}
 if(s==="kuch"){for(let i=0;i<11;i++){const a=PI*(.86+i*.128);circ(c,cos(a)*X*1.02,sin(a)*Y*.98+4,X*.31,h)}ell(c,0,0,X*1.02,Y*.95,h)}}
function hairFront(c,s,h,X,Y){const f=(p,o)=>shp(c,p,h,{b:[-X*1.3,X*1.3],...o});
 const cap=(a,b,fr)=>c=>{c.moveTo(-X*1.05,Y*a);c.bezierCurveTo(-X*1.12,-Y*.85,-X*.62,-Y*1.24,0,-Y*1.22);c.bezierCurveTo(X*.62,-Y*1.24,X*1.12,-Y*.85,X*1.05,Y*b);fr(c);c.closePath()};
 if(s==="puc"){circ(c,0,-Y*1.38,X*.36,h);f(cap(-.02,-.02,c=>{c.quadraticCurveTo(X*.86,-Y*.5,X*.3,-Y*.66);c.quadraticCurveTo(-X*.6,-Y*.6,-X*1.05,-Y*.02)}));return}
 if(s==="kor"||s==="chub"){f(cap(.02,.02,c=>{c.quadraticCurveTo(X*.92,-Y*.22,X*.8,-Y*.42);c.lineTo(X*.5,-Y*.3);c.lineTo(X*.32,-Y*.52);c.lineTo(0,-Y*.32);c.lineTo(-X*.24,-Y*.54);c.lineTo(-X*.52,-Y*.3);c.lineTo(-X*.8,-Y*.44);c.quadraticCurveTo(-X*.94,-Y*.2,-X*1.05,Y*.02)}));
  if(s==="chub")f(c=>{c.moveTo(-X*.5,-Y*1.1);c.bezierCurveTo(-X*.4,-Y*1.75,X*.7,-Y*1.8,X*.86,-Y*1.2);c.bezierCurveTo(X*.7,-Y*1.36,X*.5,-Y*1.2,X*.5,-Y*1.0);c.closePath()});return}
 if(s==="izh"){f(c=>{c.moveTo(-X*1.05,Y*.02);const n=9;for(let i=0;i<=n;i++){const a=PI*(1.06+.88*i/n),b=a-PI*.049;if(i)c.lineTo(cos(b)*X*1.02,sin(b)*Y*1.06);c.lineTo(cos(a)*X*1.16,sin(a)*Y*1.36)}c.lineTo(X*1.05,Y*.02);c.quadraticCurveTo(X*.9,-Y*.34,X*.7,-Y*.52);c.quadraticCurveTo(0,-Y*.72,-X*.7,-Y*.52);c.quadraticCurveTo(-X*.9,-Y*.34,-X*1.05,Y*.02);c.closePath()});return}
 if(s==="pro"){f(cap(.04,.04,c=>{c.quadraticCurveTo(X*.98,-Y*.3,X*.52,-Y*.86);c.bezierCurveTo(X*.2,-Y*.42,-X*.5,-Y*.3,-X*.86,-Y*.34);c.quadraticCurveTo(-X*.98,-Y*.16,-X*1.05,Y*.04)}));line(c,2.6,"rgba(20,16,40,.45)",X*.52,-Y*.86,X*.42,-Y*1.12);return}
 if(s==="hvi"){f(cap(.0,.0,c=>{c.quadraticCurveTo(X*.94,-Y*.3,X*.74,-Y*.5);c.quadraticCurveTo(X*.1,-Y*.86,-X*.2,-Y*.34);c.quadraticCurveTo(-X*.6,-Y*.3,-X*.84,-Y*.42);c.quadraticCurveTo(-X*.95,-Y*.2,-X*1.05,Y*.0)}));return}
 if(s==="kar"||s==="hvo"||s==="kos"){f(cap(.12,.12,c=>{c.quadraticCurveTo(X*.94,-Y*.18,X*.84,-Y*.34);c.quadraticCurveTo(0,-Y*.5,-X*.84,-Y*.34);c.quadraticCurveTo(-X*.94,-Y*.18,-X*1.05,Y*.12)}));for(const q of[-.42,0,.42])line(c,2.4,"rgba(20,16,40,.4)",X*q,-Y*.82,X*q*1.05,-Y*.52);return}
 if(s==="dov"){f(cap(.3,.3,c=>{c.quadraticCurveTo(X*.98,-Y*.3,X*.1,-Y*.82);c.quadraticCurveTo(-X*.98,-Y*.3,-X*1.05,Y*.3)}));return}
 if(s==="kuch"){for(let i=0;i<7;i++){const a=PI*(1.1+i*.1335);circ(c,cos(a)*X*.86,sin(a)*Y*.86,X*.24,h)}ell(c,0,-Y*.8,X*.62,Y*.3,h);return}
 if(s==="iro"){f(c=>{c.moveTo(-X*.34,-Y*.62);const n=5;for(let i=0;i<n;i++){const a=-X*.5+i*X*.25;c.lineTo(a+X*.02,-Y*(1.5+(i===2?.16:i%4?.08:0)));c.lineTo(a+X*.17,-Y*1.12)}c.lineTo(X*.34,-Y*.62);c.quadraticCurveTo(0,-Y*.78,-X*.34,-Y*.62);c.closePath()})}}
function ears(c,s,col,X,Y,t){const d=mix(col,"#ffffff",.5),f=(p,q=col)=>shp(c,p,q,{b:[-X,X]});
 for(const k of[-1,1]){if(s==="kit"||s==="lys"){const h=s==="lys"?1.62:1.46;f(c=>{c.moveTo(k*X*.95,-Y*.3);c.lineTo(k*X*.9,-Y*h);c.lineTo(k*X*.22,-Y*.88);c.closePath()});f(c=>{c.moveTo(k*X*.8,-Y*.62);c.lineTo(k*X*.8,-Y*(h-.28));c.lineTo(k*X*.44,-Y*.9);c.closePath()},s==="lys"?"#3b2417":"#ffb3c6")}
  if(s==="zai"){const w=sin(t*2.2+k)*.05;at(c,k*X*.42,-Y*.78,k*(.16+w),()=>{ell(c,0,-Y*.72,X*.2,Y*.82,col,LW);ell(c,0,-Y*.68,X*.1,Y*.58,"#ffb3c6")})}
  if(s==="ved"){circ(c,k*X*.74,-Y*.76,X*.29,col);circ(c,k*X*.74,-Y*.74,X*.15,d,0)}
  if(s==="pes"){at(c,k*X*.84,-Y*.62,-k*.18,()=>ell(c,k*X*.12,Y*.52,X*.24,Y*.6,mix(col,"#3b2417",.45),LW))}
  if(s==="drak"){f(c=>{c.moveTo(k*X*.62,-Y*.72);c.quadraticCurveTo(k*X*.95,-Y*1.1,k*X*.86,-Y*1.6);c.quadraticCurveTo(k*X*.42,-Y*1.3,k*X*.28,-Y*.88);c.closePath()},"#ffe8a3");f(c=>{c.moveTo(k*X*.92,-Y*.2);c.lineTo(k*X*1.4,-Y*.42);c.lineTo(k*X*1.24,-Y*.12);c.lineTo(k*X*1.36,Y*.14);c.lineTo(k*X*.92,Y*.18);c.closePath()},mix(col,"#ff922b",.55))}}
 if(s==="drak")for(const q of[-.0])f(c=>{c.moveTo(-X*.16,-Y*.95);c.lineTo(q,-Y*1.34);c.lineTo(X*.16,-Y*.95);c.closePath()},mix(col,"#ff922b",.55))}
function tail(c,s,col,R,sw){const y=R.yh-10,x=R.hi*.7,f=(p,q=col)=>shp(c,p,q,{b:[x,x+90]});
 at(c,x,y,sw*.012,()=>{if(s==="kit")f(c=>{c.moveTo(-6,8);c.bezierCurveTo(50,18,58,-20,44,-58);c.bezierCurveTo(42,-74,62,-76,64,-58);c.bezierCurveTo(78,0,60,42,-6,30);c.closePath()});
  if(s==="lys"){f(c=>{c.moveTo(-6,4);c.bezierCurveTo(60,20,34,-60,84,-74);c.bezierCurveTo(104,-10,84,46,-6,30);c.closePath()});f(c=>{c.moveTo(84,-74);c.bezierCurveTo(66,-68,58,-54,55,-42);c.quadraticCurveTo(74,-46,90,-34);c.quadraticCurveTo(92,-56,84,-74);c.closePath()},"#fff")}
  if(s==="zai")circ(c,10,14,17,mix(col,"#ffffff",.6));if(s==="ved")circ(c,6,14,13,col);
  if(s==="pes")f(c=>{c.moveTo(-6,2);c.quadraticCurveTo(34,2,44,-34);c.quadraticCurveTo(62,-30,56,-10);c.quadraticCurveTo(46,24,-6,24);c.closePath()});
  if(s==="drak"){f(c=>{c.moveTo(-6,2);c.quadraticCurveTo(44,14,70,-24);c.lineTo(92,-48);c.lineTo(90,-10);c.quadraticCurveTo(60,44,-6,32);c.closePath()});}})}
function face(c,h,L,P,X,Y){const gd=L.g==="d",gh=L.g==="h",e=EYEC[L.ey%EYEC.length],sad=P.face==="sad",wow=P.face==="wow",joy=P.face==="joy";
 if(h==="robot"){shp(c,c=>c.roundRect(-X*.8,-Y*.56,X*1.6,Y*1.18,15),"#171b2c",{sh:0,lw:3.4});const g=mix(e,"#ffffff",.42);c.save();c.shadowColor=g;c.shadowBlur=8;
   for(const k of[-1,1]){if(P.blink)line(c,5,g,k*X*.36-9,-Y*.06,k*X*.36+9,-Y*.06);else if(joy){c.beginPath();c.arc(k*X*.36,0,11,PI*1.08,PI*1.92);c.lineWidth=6;c.strokeStyle=g;c.lineCap="round";c.stroke()}else{c.beginPath();c.roundRect(k*X*.36-9,-Y*(wow?.36:.28),18,Y*(wow?.6:.44),8);c.fillStyle=g;c.fill()}}
   c.beginPath();if(sad)c.arc(0,Y*.54,12,PI*1.2,PI*1.8);else if(wow)c.arc(0,Y*.36,6,0,7);else c.arc(0,Y*.2,14,.25*PI,.75*PI);c.lineWidth=4.5;c.strokeStyle=g;c.lineCap="round";c.stroke();c.restore();
   ell(c,-X*.46,-Y*.42,X*.22,4,"rgba(255,255,255,.22)",0,-.1);return}
 const z=h==="zvir",ex=X*(z?.4:.4),ey=z?-Y*.1:Y*.06,rx=z?8.6:9.4,ry=(z?11:12.4)*(wow?1.14:1);
 if(z){ell(c,0,Y*.36,X*.42,Y*.36,"#fffaf2",0);}
 for(const k of[-1,1]){if(gd){const q=P.blink?ey+2:ey-ry*.62;for(const[a,b,x]of[[.55,-.34,5],[.92,.02,6]])line(c,3,OUT,k*(ex+rx*a),q+ry*(P.blink?0:b)*.6,k*(ex+rx*a+x),q+ry*(P.blink?0:b)*.6+(P.blink?4:-5+a*2))}if(P.blink){line(c,4,OUT,k*ex-8,ey+2,k*ex+8,ey+2);continue}ell(c,k*ex,ey,rx,ry,OUT);ell(c,k*ex,ey+ry*.28,rx*.72,ry*.58,e);ell(c,k*ex,ey+ry*.1,rx*.42,ry*.46,OUT);circ(c,k*ex-rx*.3,ey-ry*.42,3.5,"#fff",0);circ(c,k*ex+rx*.34,ey+ry*.36,1.9,"#fff",0);
  if(!z)line(c,gh?4.8:gd?2.6:3.4,"rgba(27,30,40,.75)",k*ex-8,ey-ry-7-(sad?k*3:0),k*ex+8,ey-ry-7+(sad?k*3:0))}
 for(const k of[-1,1])ell(c,k*X*.66,ey+ry+7,8.5,5,gd?"rgba(255,96,120,.45)":"rgba(255,96,120,.33)");
 const my=z?Y*.42:Y*.5;if(z){shp(c,c=>{c.moveTo(-8,Y*.18);c.quadraticCurveTo(0,Y*.1,8,Y*.18);c.quadraticCurveTo(4,Y*.3,0,Y*.31);c.quadraticCurveTo(-4,Y*.3,-8,Y*.18);c.closePath()},"#3a2a3a",{sh:0,lw:0})}
 c.beginPath();c.lineWidth=3.8;c.strokeStyle=OUT;c.lineCap="round";
 if(joy){c.moveTo(-12,my-3);c.quadraticCurveTo(0,my+17,12,my-3);c.quadraticCurveTo(0,my+2,-12,my-3);c.closePath();c.fillStyle="#b02a4c";c.fill();c.stroke()}
 else if(wow){c.ellipse(0,my+3,6,8,0,0,7);c.fillStyle="#b02a4c";c.fill();c.stroke()}
 else{const q=sad?-6:7;c.moveTo(-10,my+(sad?5:0));c.quadraticCurveTo(0,my+q,10,my+(sad?5:0));c.stroke()}}
/* трофей на голові. Шолом фрірайдера малюємо відкритим: обличчя має лишатися видно */
function trHead(c,G,X,Y){const m=.55+(G.z??5)*.09,q=G.im,put=(w,x,y0,fy)=>{const s=w*m/q.width;c.drawImage(q,x-q.width*s/2,y0-q.height*s*fy,q.width*s,q.height*s)};
 if(G.tr==="kodstudiia")return put(X*2.72,0,Y*.12,.68);if(G.tr==="dvobii")return put(X*1.98,0,-Y*.46,1);
 if(G.tr==="fririder"){c.save();c.scale(m,m);const hole=c=>{c.moveTo(-X*.72,-Y*.4);c.quadraticCurveTo(-X*.98,0,-X*.76,Y*.72);c.quadraticCurveTo(0,Y*1.0,X*.76,Y*.72);c.quadraticCurveTo(X*.98,0,X*.72,-Y*.4);c.quadraticCurveTo(0,-Y*.62,-X*.72,-Y*.4);c.closePath()};
   shp(c,c=>{c.moveTo(-X*1.22,Y*.1);c.bezierCurveTo(-X*1.26,-Y*1.0,-X*.7,-Y*1.42,0,-Y*1.42);c.bezierCurveTo(X*.7,-Y*1.42,X*1.26,-Y*1.0,X*1.22,Y*.1);c.quadraticCurveTo(X*1.2,Y*.86,X*.84,Y*1.02);c.quadraticCurveTo(0,Y*1.28,-X*.84,Y*1.02);c.quadraticCurveTo(-X*1.2,Y*.86,-X*1.22,Y*.1);c.closePath();hole(c)},"#e8364f",{b:[-X*1.3,X*1.3]});
   line(c,7,"rgba(255,255,255,.8)",-X*.62,-Y*1.12,-X*.2,-Y*1.27);for(let i=-2;i<=2;i++)shp(c,c=>c.roundRect(i*X*.27-5.500,Y*(1.0-abs(i)*.035),11,9,2),"#ffd43b",{sh:0,lw:2.4});
   shp(c,c=>{c.moveTo(-X*.86,-Y*.62);c.quadraticCurveTo(0,-Y*.92,X*.86,-Y*.62);c.quadraticCurveTo(X*.98,-Y*.38,X*.7,-Y*.34);c.quadraticCurveTo(0,-Y*.54,-X*.7,-Y*.34);c.quadraticCurveTo(-X*.98,-Y*.38,-X*.86,-Y*.62);c.closePath()},"#1c7ed6",{b:[-X,X]});
   circ(c,X*.56,-Y*.96,11,"#fff",3);c.fillStyle="#e03131";c.font="900 16px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("1",X*.56,-Y*.95);c.restore();return}
 put(X*1.55,0,-Y*.72,1)}
/* cov: яку частку зачіски зверху ховає убір */
const COV={kep:.34,sha:.42,kap:.3,sho:0,vin:0,kor:0,ban:0,nav:0};
function hat(c,k,G,H,t,o={}){const X=H.rx,Y=H.ry;if(k==="tr"){trHead(c,G,X,Y);return}const F=G.f,b=[-X*1.3,X*1.3],q={b,y0:-Y*1.5,x0:0},P=pal(F),c1=P[+F.d[F.d.length>>1]],s=[...new Set(F.d)].map(i=>P[+i]);
 if(k==="kep"){shp(c,c=>{c.moveTo(-X*1.08,-Y*.38);c.bezierCurveTo(-X*1.16,-Y*1.42,X*1.16,-Y*1.42,X*1.08,-Y*.38);c.quadraticCurveTo(0,-Y*.62,-X*1.08,-Y*.38);c.closePath()},F,{...q,emb:{x:0,y:-Y*.86,w:X*.8}});
   shp(c,c=>{c.moveTo(-X*.92,-Y*.46);c.quadraticCurveTo(0,-Y*.74,X*.92,-Y*.46);c.quadraticCurveTo(X*.98,-Y*.2,X*.62,-Y*.17);c.quadraticCurveTo(0,-Y*.34,-X*.62,-Y*.17);c.quadraticCurveTo(-X*.98,-Y*.2,-X*.92,-Y*.46);c.closePath()},mix(s[1]||s[0],"#14102b",.22),{b});circ(c,0,-Y*1.17,5,mix(s[0],"#14102b",.2),3)}
 if(k==="sha"){circ(c,0,-Y*1.42,X*.24,s[1]||mix(s[0],"#ffffff",.4));shp(c,c=>{c.moveTo(-X*1.08,-Y*.4);c.bezierCurveTo(-X*1.1,-Y*1.5,X*1.1,-Y*1.5,X*1.08,-Y*.4);c.closePath()},F,{...q,emb:{x:0,y:-Y*.85,w:X*.6}});
   shp(c,c=>c.roundRect(-X*1.16,-Y*.58,X*2.32,Y*.33,11),mix(s[0],"#ffffff",.3),{b});for(let i=-5;i<=5;i++)line(c,2,"rgba(27,30,40,.35)",X*.2*i,-Y*.5,X*.2*i,-Y*.33)}
 if(k==="kap"){const w=1.35+.05*(G.v?G.v[2]:5);shp(c,c=>c.ellipse(0,-Y*.52,X*w,Y*.24,0,0,7),F,{...q,b:[-X*w,X*w]});shp(c,c=>{c.moveTo(-X*.8,-Y*.56);c.bezierCurveTo(-X*.8,-Y*1.1,-X*.7,-Y*1.62,-X*.4,-Y*1.62);c.quadraticCurveTo(0,-Y*1.46,X*.4,-Y*1.62);c.bezierCurveTo(X*.7,-Y*1.62,X*.8,-Y*1.1,X*.8,-Y*.56);c.quadraticCurveTo(0,-Y*.4,-X*.8,-Y*.56);c.closePath()},F,{...q,emb:{x:0,y:-Y*1.08,w:X*.7}});
   shp(c,c=>{c.moveTo(-X*.8,-Y*.56);c.lineTo(-X*.8,-Y*.78);c.quadraticCurveTo(0,-Y*.62,X*.8,-Y*.78);c.lineTo(X*.8,-Y*.56);c.quadraticCurveTo(0,-Y*.4,-X*.8,-Y*.56);c.closePath()},mix(s[1]||s[0],"#14102b",.3),{b})}
 if(k==="ban"){at(c,X*.5,-Y*.98,.2,()=>{for(const z of[-1,1])shp(c,c=>{c.moveTo(0,0);c.bezierCurveTo(z*14,-26,z*46,-30,z*44,-4);c.bezierCurveTo(z*46,24,z*14,22,0,0);c.closePath()},F,{b:[-46,46],y0:-28});circ(c,0,0,9,s[1]||c1)})}
 if(k==="nav"){c.beginPath();c.arc(0,-Y*.08,X*1.1,PI*1.03,PI*1.97);c.lineWidth=15;c.strokeStyle=OUT;c.stroke();c.lineWidth=8;c.strokeStyle=s[0];c.stroke();for(const z of[-1,1])shp(c,c=>c.roundRect(z*X*1.08-13,-Y*.32,26,Y*.74,12),F,{b:[z*X-14,z*X+14],x0:z*X*1.08,y0:-Y*.32,emb:{x:z*X*1.08,y:Y*.05,w:22}})}
 if(k==="vin"){for(const z of[-1,1])for(let i=0;i<3;i++)line(c,5,s[i%s.length],z*X*(.92+i*.08),-Y*.3,z*X*(1.06+i*.12)+sin(t*3+i)*4,Y*(1.1+i*.1));for(let i=0;i<9;i++){const a=PI*(1.06+i*.11),x=cos(a)*X*1.02,y=sin(a)*Y*.62-Y*.42;ell(c,x+6,y+7,11,6,"#2f9e44",2.6,a);const r=i%2?10.5:13;for(let p=0;p<5;p++){const A=p*1.257+i;ell(c,x+cos(A)*r*.62,y+sin(A)*r*.62,r*.56,r*.56,s[i%s.length],2.2)}circ(c,x,y,r*.38,"#ffd43b",1.8)}}
 if(k==="kor"){const w=X*.82;shp(c,c=>{c.moveTo(-w,-Y*.62);c.lineTo(-w*1.12,-Y*1.42);c.lineTo(-w*.52,-Y*1.06);c.lineTo(0,-Y*1.6);c.lineTo(w*.52,-Y*1.06);c.lineTo(w*1.12,-Y*1.42);c.lineTo(w,-Y*.62);c.quadraticCurveTo(0,-Y*.46,-w,-Y*.62);c.closePath()},F,{...q,emb:{x:0,y:-Y*.95,w:X*.5}});for(const[x,y]of[[-w*1.12,-1.44],[0,-1.62],[w*1.12,-1.44]])circ(c,x,Y*y,6.5,"#ffd43b",3)}
 if(k==="sho"){const r=max(X,Y)*1.32;c.beginPath();c.arc(0,-Y*.04,r,0,7);c.fillStyle="rgba(190,228,255,.13)";c.fill();c.lineWidth=13;c.strokeStyle=OUT;c.stroke();c.lineWidth=7;c.strokeStyle=s[0];c.stroke();c.beginPath();c.arc(0,-Y*.04,r*.84,PI*1.1,PI*1.42);c.lineWidth=7;c.strokeStyle="rgba(255,255,255,.75)";c.lineCap="round";c.stroke();
   for(const z of[-1,1])shp(c,c=>c.roundRect(z*r-12,-20,24,40,9),F,{b:[z*r-12,z*r+12],x0:z*r,y0:-20});line(c,5,OUT,r*.6,-r*.86,r*.78,-r*1.2);circ(c,r*.78,-r*1.22,6.5,s[1]||"#fa5252",3)}}
function robotTop(c,s,col,e,X,Y,t){const g=mix(e,"#ffffff",.3);if(s==="ant"){line(c,7,OUT,0,-Y*.9,0,-Y*1.5);circ(c,0,-Y*1.56,9,g)}
 if(s==="dva")for(const k of[-1,1]){line(c,7,OUT,k*X*.5,-Y*.9,k*X*.72,-Y*1.5);circ(c,k*X*.74,-Y*1.55,8,g)}
 if(s==="rad"){line(c,7,OUT,X*.3,-Y*.9,X*.3,-Y*1.25);at(c,X*.3,-Y*1.32,sin(t*1.6)*.5-.3,()=>{shp(c,c=>{c.moveTo(-24,-14);c.quadraticCurveTo(0,26,24,-14);c.closePath()},mix(col,"#ffffff",.5),{b:[-24,24]});circ(c,0,-16,5,"#fa5252",2.6)})}
 if(s==="gre"){for(let i=-2;i<=2;i++)shp(c,c=>c.roundRect(i*X*.24-6,-Y*(1.4-abs(i)*.1),12,Y*.5,5),i%2?g:"#ff6b8b",{sh:0})}
 for(const k of[-1,1])shp(c,c=>c.roundRect(k*X*1.04-9,-Y*(s==="vuh"?.42:.26),18,Y*(s==="vuh"?.84:.52),6),mix(col,"#14102b",.28),{sh:0})}
function headDraw(c,h,L,P,R,back){const{rx:X,ry:Y}=R.head,B=L.b||L,W=L.w||{},hk=W.head&&W.head.k,sk=SKIN[h][B.c%6],hc=HAIRC[B.hc%HAIRC.length],cov=hk==="tr"?W.head.tr==="fririder"?.4:0:hk&&COV[hk]||0;
 /* під убором верх зачіски сховано: малюємо лише те, що нижче краю */
 const under=f=>{if(!cov){f();return}c.save();c.beginPath();c.rect(-X*3,-Y*(1-cov)-Y*.24,X*6,Y*6);c.clip();f();c.restore()};
 if(back){if(h==="kid"){if(cov&&B.st==="hvi"){c.save();c.translate(0,Y*.62);hairBack(c,B.st,hc,X,Y);c.restore()}else under(()=>hairBack(c,B.st,hc,X,Y))}return}
 if(h==="zvir"){if(cov&&B.st!=="pes"){c.save();c.translate(0,Y*.1);ears(c,B.st,sk,X*1.05,Y*.94,P.t);c.restore()}else ears(c,B.st,sk,X,Y,P.t)}
 if(h==="robot"){if(!cov&&hk!=="kor"&&hk!=="tr")robotTop(c,B.st,sk,EYEC[B.ey%6],X,Y,P.t);else robotTop(c,"x",sk,EYEC[B.ey%6],X,Y,P.t);shp(c,c=>c.roundRect(-X,-Y,X*2,Y*2,24),sk,{b:[-X,X]})}
 else{if(h==="kid")for(const k of[-1,1]){circ(c,k*X*.99,Y*.12,10.5,sk)}shp(c,c=>{c.moveTo(0,-Y);c.bezierCurveTo(X*.72,-Y,X*1.02,-Y*.5,X,Y*.08);c.bezierCurveTo(X*.98,Y*.72,X*.5,Y,0,Y);c.bezierCurveTo(-X*.5,Y,-X*.98,Y*.72,-X,Y*.08);c.bezierCurveTo(-X*1.02,-Y*.5,-X*.72,-Y,0,-Y);c.closePath()},sk,{b:[-X,X]});}
 face(c,h,B,P,X,Y);
 if(h==="kid")under(()=>hairFront(c,B.st,hc,X,Y));
 if(h==="zvir"&&B.st==="pes"&&cov)ears(c,"pes",sk,X,Y,P.t)}

/* ---------- одяг на рамці (спільний для всіх героїв) ---------- */
function backWear(c,G,R,P){const k=G.k,F=G.f,v=G.v||[],x=R.cx,ys=R.ys,sw=P.sw||0,t=P.t;
 if(k==="pla"){const y1=lerp(R.yh+6,-10,tk(v[0])),w=R.sh+10+tk(v[2])*46;c.save();c.translate(x,0);shp(c,c=>{c.moveTo(-R.sh*.72,ys-2);c.bezierCurveTo(-R.sh-14,ys+30,-w+sw*.4,lerp(ys,y1,.6),-w+sw*1.5,y1);for(let i=0;i<4;i++){const a=-w+w*2*(i+1)/4;c.quadraticCurveTo(a-w/4+sw*1.6,y1+12+sin(t*4+i)*3,a+sw*1.5,y1)}c.bezierCurveTo(w+sw*.4,lerp(ys,y1,.6),R.sh+14,ys+30,R.sh*.72,ys-2);c.closePath()},F,{b:[-w,w],y0:ys,emb:{x:sw*.6,y:lerp(ys,y1,.72)}});
   for(const z of[-.45,0,.45])line(c,2.6,"rgba(20,16,50,.28)",z*w*.7,ys+40,z*w*1.1+sw,y1-6);c.restore()}
 if(k==="kry"){const s=(.8+tk(v[2])*.55)*cl(R.sh/45,.8,1.2),fl=sin(t*5)*.09;for(const z of[-1,1])at(c,x+z*R.sh*.42,ys+30,0,()=>{c.scale(z*s,s);c.rotate(-.12+fl);shp(c,c=>{c.moveTo(0,0);c.bezierCurveTo(26,-66,92,-92,122,-62);c.bezierCurveTo(116,-40,112,-26,96,-14);c.bezierCurveTo(108,2,98,18,78,22);c.bezierCurveTo(78,42,50,56,28,44);c.quadraticCurveTo(8,34,0,14);c.closePath()},F,{b:[0,120],x0:60,y0:-80,emb:{x:62,y:-18}});line(c,2.6,"rgba(20,16,50,.3)",12,2,96,-14);line(c,2.6,"rgba(20,16,50,.3)",12,8,78,22)})}
 if(k==="nap"){c.save();c.translate(x,0);const w=R.sh+(R.mine?17:25);shp(c,c=>c.roundRect(-w,ys+4,w*2,R.yh-ys-4,22),F,{b:[-w,w],y0:ys});c.restore()}
 if(k==="jet"){for(const z of[-1,1])at(c,x+z*(R.sh+(R.mine?4:15)),ys+2,0,()=>{if(P.jump<-2||P.fly){const l=26+sin(t*40)*7;shp(c,c=>{c.moveTo(-11,72);c.quadraticCurveTo(0,72+l*1.8,11,72);c.closePath()},"#ff922b",{sh:0});shp(c,c=>{c.moveTo(-5,72);c.quadraticCurveTo(0,72+l,5,72);c.closePath()},"#ffe066",{sh:0,lw:0})}shp(c,c=>{c.moveTo(-15,10);c.quadraticCurveTo(0,-22,15,10);c.lineTo(15,64);c.lineTo(11,74);c.lineTo(-11,74);c.lineTo(-15,64);c.closePath()},F,{b:[-15,15],y0:-14,emb:{x:0,y:34,w:26}})})}}
function frontWear(c,G,R,P){const k=G.k,F=G.f,x=R.cx,ys=R.ys,s=[...new Set(F.d)].map(i=>pal(F)[+i]);c.save();c.translate(x,0);
 if(k==="pla"){shp(c,c=>{c.moveTo(-R.sh*.78,ys+2);c.quadraticCurveTo(0,ys+30,R.sh*.78,ys+2);c.lineTo(R.sh*.62,ys-9);c.quadraticCurveTo(0,ys+10,-R.sh*.62,ys-9);c.closePath()},F,{b:[-R.sh,R.sh],y0:ys-9});circ(c,0,ys+17,7,"#ffd43b",3)}
 if(k==="nap"||k==="jet")for(const z of[-1,1])line(c,13,OUT,z*R.sh*.56,ys+1,z*R.sh*.66,lerp(ys,R.yh,.66)),line(c,6.5,s[1]||mix(s[0],"#14102b",.35),z*R.sh*.56,ys+1,z*R.sh*.66,lerp(ys,R.yh,.66));
 if(k==="sha"){const l=lerp(24,96,tk(G.v[0])),w=min(R.sh*.95,R.head.rx*.8);at(c,-w*.42,ys+12,-.05+(P.sw||0)*.02,()=>shp(c,c=>{c.moveTo(-11,0);c.lineTo(-13,l);for(let i=0;i<4;i++){c.lineTo(-13+i*8+4,l+8);c.lineTo(-13+i*8+8,l)}c.lineTo(12,0);c.closePath()},F,{b:[-13,13],y0:0}));
   shp(c,c=>{c.moveTo(-w,ys-8);c.quadraticCurveTo(-w-6,ys+14,-w*.5,ys+18);c.quadraticCurveTo(0,ys+24,w*.5,ys+18);c.quadraticCurveTo(w+6,ys+14,w,ys-8);c.quadraticCurveTo(0,ys+9,-w,ys-8);c.closePath()},F,{b:[-w,w],y0:ys-8})}
 c.restore()}
/* спідниця, поділ сукні */
function skirt(c,R,G,P,y0,y1,fl,sw){const w=R.hi+5;c.save();c.translate(R.cx,0);const W=w+fl*(y1-y0)/60,n=5;shp(c,c=>{c.moveTo(-R.hw(y0)-4,y0);c.quadraticCurveTo(-w-3,lerp(y0,y1,.35),-W+sw,y1);for(let i=0;i<n;i++){const b=-W+2*W*(i+1)/n;c.quadraticCurveTo(b-W/n+sw,y1+11+sin(P.t*5+i)*1.5,b+sw,y1)}c.quadraticCurveTo(w+3,lerp(y0,y1,.35),R.hw(y0)+4,y0);c.quadraticCurveTo(0,y0+6,-R.hw(y0)-4,y0);c.closePath()},G.f,{b:[-W,W],y0,emb:{x:sw*.5,y:lerp(y0,y1,.58),w:W*1.2}});
 for(let i=1;i<n;i++){const b=-W+2*W*i/n;line(c,2.4,"rgba(20,16,50,.26)",b*.72+sw*.5,lerp(y0,y1,.42),b+sw,y1-2)}c.restore()}
/* деталі верху: коміри, ґудзики, кишені */
function topDetail(c,k,R,G,y1){const F=G.f,ys=R.ys,s=[...new Set(F.d)].map(i=>pal(F)[+i]),d=mix(s[1]||s[0],"#14102b",.25),w=lum(s[0])>.5?mix(s[0],"#14102b",.35):mix(s[0],"#ffffff",.55);c.save();c.translate(R.cx,0);
 if(k==="tee"){c.beginPath();c.moveTo(-15,ys-4);c.quadraticCurveTo(0,ys+12,15,ys-4);c.lineWidth=8;c.strokeStyle=OUT;c.lineCap="round";c.stroke();c.lineWidth=3.6;c.strokeStyle=w;c.stroke()}
 if(k==="sor"){line(c,2.6,"rgba(20,16,50,.45)",0,ys+14,0,y1+2);for(let y=ys+28;y<y1-4;y+=19)circ(c,0,y,3.6,"#fff",2.2);for(const z of[-1,1])shp(c,c=>{c.moveTo(0,ys+15);c.lineTo(z*24,ys+9);c.lineTo(z*19,ys-8);c.quadraticCurveTo(z*8,ys+2,0,ys+15);c.closePath()},w,{sh:0,lw:3.2})}
 if(k==="hud"){shp(c,c=>{c.moveTo(-30,ys-7);c.quadraticCurveTo(-32,ys+18,0,ys+22);c.quadraticCurveTo(32,ys+18,30,ys-7);c.quadraticCurveTo(0,ys+13,-30,ys-7);c.closePath()},F,{b:[-30,30],y0:ys-7});for(const z of[-1,1]){line(c,3,"#fff",z*9,ys+19,z*10,ys+42);circ(c,z*10,ys+44,3,"#fff",1.6)}
   const p=R.mine?lerp(ys,y1,.72):lerp(ys,y1,.68),h=min(26,(y1-p)*.8),W=R.sh*.62;if(h>9)shp(c,c=>{c.moveTo(-W*.7,p);c.lineTo(W*.7,p);c.lineTo(W,p+h*.55);c.lineTo(W,p+h);c.lineTo(-W,p+h);c.lineTo(-W,p+h*.55);c.closePath()},F,{lw:3,b:[-W,W],y0:ys})}
 if(k==="kur"){line(c,7,OUT,0,ys+8,0,y1+3);line(c,2.8,"#ffd43b",0,ys+8,0,y1+2);circ(c,0,ys+26,4.4,"#ffd43b",2.2);shp(c,c=>{c.moveTo(-26,ys-9);c.lineTo(-22,ys+12);c.quadraticCurveTo(0,ys+20,22,ys+12);c.lineTo(26,ys-9);c.quadraticCurveTo(0,ys+6,-26,ys-9);c.closePath()},d,{sh:0});
   for(const z of[-1,1]){const p=lerp(ys,y1,.66),W=R.sh*.62;line(c,3.4,"rgba(20,16,50,.55)",z*W*.55,p,z*W,p+11)}}
 if(k==="mai"){for(const z of[-1,1])line(c,3.4,w,z*17,ys+3,z*21,ys+16)}
 c.restore()}
function shoe(c,k,G,z,w,L){const F=G.f,s=[...new Set(F.d)].map(i=>pal(F)[+i]),q={b:[-w,w],y0:L-34};
 const base=c=>{c.moveTo(-w*.62-z*1,L-23);c.lineTo(w*.62-z*1,L-23);c.quadraticCurveTo(w*(z>0?1.18:.86),L-18,w*(z>0?1.22:.8),L-3);c.quadraticCurveTo(w*(z>0?1.2:.8),L+1,w*(z>0?1.1:.7),L+1);c.lineTo(-w*(z>0?.7:1.1),L+1);c.quadraticCurveTo(-w*(z>0?.8:1.2),L+1,-w*(z>0?.8:1.22),L-3);c.quadraticCurveTo(-w*(z>0?.86:1.18),L-18,-w*.62-z*1,L-23);c.closePath()};
 const sole=(h,col)=>shp(c,c=>c.roundRect(-w*(z>0?.84:1.26),L-h+1,w*2.1,h,4),col,{sh:0,lw:3.4});
 if(k==="kro"){shp(c,base,F,{...q,emb:{x:z*w*.2,y:L-12,w:18}});sole(8,"#fff");line(c,3,"#fff",z*w*.05-7,L-18,z*w*.05+7,L-15);line(c,3,"#fff",z*w*.12-7,L-12.500,z*w*.12+7,L-10)}
 if(k==="san"){sole(7,mix(s[0],"#7a4a21",.5));shp(c,c=>c.roundRect(-w*(z>0?.72:1.04),L-15,w*1.76,7.500,3),F,{...q,lw:3});shp(c,c=>c.roundRect(-w*.66,L-27,w*1.32,7,3),F,{...q,lw:3})}
 if(k==="cho"){const t=L-26-tk(G.v[0])*(L*.52);shp(c,c=>{base(c)},F,q);shp(c,tube(w*.8,w*.72,t,L-14),F,{...q,emb:{x:0,y:(t+L-20)/2,w:24}});shp(c,c=>c.roundRect(-w*.88,t-4,w*1.76,9,4),mix(s[1]||s[0],"#ffffff",.35),{sh:0,lw:3.2});sole(7,"#2b2f45")}
 if(k==="rak"){if(G.fire){const l=18+sin(G.fire*42+z)*6;shp(c,c=>{c.moveTo(-9,L+2);c.quadraticCurveTo(0,L+l*2,9,L+2);c.closePath()},"#ff922b",{sh:0,lw:3})}shp(c,base,F,q);shp(c,tube(w*.8,w*.74,L-44,L-14),F,{...q,emb:{x:0,y:L-30,w:24}});sole(9,"#adb5bd");shp(c,c=>{c.moveTo(z*w*.7,L-40);c.lineTo(z*w*1.4,L-22);c.lineTo(z*w*.8,L-18);c.closePath()},"#fa5252",{sh:0,lw:3})}}
/* річ у руці: (0,0) — долоня */
function hand(c,G,P,up){up=up||{x:90,y:150};const F=G.f,t=P.t,k=G.k;
 if(k==="myach"){circ(c,0,17,21,"#fff");c.save();c.beginPath();c.arc(0,17,19,0,7);c.clip();fabFill(c,F,{y0:-4});c.fill;c.restore();c.beginPath();c.arc(0,17,21,0,7);c.lineWidth=LW;c.strokeStyle=OUT;c.stroke();ell(c,-7,9,6,4,"rgba(255,255,255,.65)",0,-.5)}
 if(k==="par"){const D=max(0,hypot(up.x,up.y)-108);c.rotate(-Math.atan2(up.x,up.y)*(up.k||.92));line(c,8,OUT,0,10,0,-112-D);line(c,3.4,"#dee2e6",0,10,0,-112-D);c.beginPath();c.arc(-7,12,7,0,PI);c.lineWidth=7;c.strokeStyle=OUT;c.stroke();c.translate(0,-D);shp(c,c=>{c.moveTo(-94,-108);c.bezierCurveTo(-84,-196,84,-196,94,-108);for(let i=0;i<4;i++)c.quadraticCurveTo(94-47*i-23.5,-122,94-47*(i+1),-108);c.closePath()},F,{b:[-94,94],y0:-180,emb:{x:0,y:-140,w:46}});for(const z of[-1,1])line(c,2.600,"rgba(20,16,50,.35)",0,-172,z*47,-110);line(c,6,OUT,0,-174,0,-184)}
 if(k==="lih"){at(c,0,2,-1.15,()=>{if(P.beam){const g=c.createLinearGradient(0,0,190,0);g.addColorStop(0,"rgba(255,243,176,.75)");g.addColorStop(1,"rgba(255,243,176,0)");c.beginPath();c.moveTo(26,-10);c.lineTo(200,-62);c.lineTo(200,62);c.lineTo(26,10);c.closePath();c.fillStyle=g;c.fill()}shp(c,c=>c.roundRect(-18,-8,36,16,5),F,{b:[-18,18],y0:-8});shp(c,c=>{c.moveTo(16,-9);c.lineTo(30,-14);c.lineTo(30,14);c.lineTo(16,9);c.closePath()},"#ffe066",{sh:0})})}
 if(k==="pal"){at(c,0,0,.5,()=>{line(c,9,OUT,0,16,0,-52);line(c,4.500,"#fff",0,16,0,-52);at(c,0,-62,t*.8,()=>shp(c,c=>{for(let i=0;i<10;i++){const r=i%2?9:21,a=i*PI/5-PI/2;c[i?"lineTo":"moveTo"](cos(a)*r,sin(a)*r)}c.closePath()},F,{b:[-20,20],y0:-20}))});for(let i=0;i<3;i++){const a=t*2+i*2.1;circ(c,26+cos(a)*26,-52+sin(a)*22,3,"#ffe066",0)}}
 if(k==="pra"){line(c,8,OUT,0,18,0,-104);line(c,3.500,"#f4d8a8",0,18,0,-104);shp(c,c=>{const w=sin(t*5)*5;c.moveTo(2,-102);c.quadraticCurveTo(30,-112+w,68,-98-w);c.lineTo(68,-58-w);c.quadraticCurveTo(30,-70+w,2,-60);c.closePath()},F,{b:[0,70],x0:35,y0:-104,emb:{x:35,y:-80,w:36}})}
 if(k==="item"&&G.im){const w=G.im.width,h=G.im.height,s=(38+(G.z??5)*9)/max(w,h);const g=G.tr&&GRIP[G.tr]||[.5,.72],m=s*(g[2]||1);if(G.pl==="hand")c.drawImage(G.im,-w*m*g[0],-h*m*g[1],w*m,h*m)}}
export const HEADISH=["head","chest","spyna"];

/* трофеї: у руці — як предмет, на голові — як убір; груди й спина окремо */
function withTr(w){const t=w.tr.on||{},o={...w};if(t.hand&&t.hand.im)o.hand={k:"item",pl:"hand",im:t.hand.im,z:t.hand.z,tr:t.hand.k};if(t.head&&t.head.im)o.head={k:"tr",tr:t.head.k,im:t.head.im,z:t.head.z};if(t.chest&&t.chest.im)o.tc=t.chest;if(t.back&&t.back.im)o.tb=t.back;return o}
/* ---------- усе разом ---------- */
/* L — образ {h, b:{c,st,hc,ey}, w:{top,bot,shoe,head,back,hand}, M?}; W=false — без одягу */
export function draw(c,L,P,o={}){GLOW=o.glow?1:0;try{draw1(c,L,P,o)}finally{GLOW=0}}
function draw1(c,L,P,o){P=P||pose();const M=L.h==="mine"?L.M:null;if(L.h==="mine"&&!M)return;const w0=L.w||{},w=w0.tr?withTr(w0):w0,R=M?M.R:frame(bodyOf(L.h,L.b));
 c.save();c.translate(0,P.jump||0);if(o.shadow!==false){c.save();c.translate(0,-(P.jump||0));ell(c,0,1,(M?M.R.sh*1.5:R.hi*1.7)*(1+(P.jump||0)/160),8,"rgba(20,16,50,.24)");c.restore()}
 c.scale(P.sx||1,P.sy||1);c.rotate(P.lean||0);c.translate(0,P.bob||0);
 const it=w.hand&&w.hand.k==="item"&&w.hand.im?w.hand:null;
 const itAt=(x,y,s)=>{const q=it.im,k=s*(.55+(it.z??5)*.09)/max(q.width,q.height);c.drawImage(q,x-q.width*k/2,y-q.height*k/2,q.width*k,q.height*k)};
 if(o.flat){drawMine(c,L,R,P,w,M,o);c.restore();return}if(w.back)backWear(c,w.back,R,P);if(w.tb){const q=w.tb.im,k=max(R.sh,34)*3.7*(.55+w.tb.z*.09)/max(q.width,q.height);at(c,R.cx-R.sh*.95,lerp(R.ys,R.yh,.34),-.34,()=>c.drawImage(q,-q.width*k/2,-q.height*k/2,q.width*k,q.height*k))}if(it&&it.pl==="spyna")itAt(R.cx,lerp(R.ys,R.yh,.4),R.sh*4.2);
 (M?drawMine:drawDoll)(c,L,R,P,w,M,o);
 if(w.tc){const q=w.tc.im,k=R.sh*1.45*(.55+w.tc.z*.09)/max(q.width,q.height),y=lerp(R.ys,R.yh,.58)-q.height*k/2;for(const[lw,s]of[[7,OUT],[3.2,"#ffd43b"]])for(const z of[-1,1])line(c,lw,s,R.cx+z*R.sh*.5,R.ys+(M?2:-1),R.cx+z*2,y+5);c.drawImage(q,R.cx-q.width*k/2,y,q.width*k,q.height*k)}
 if(it&&it.pl==="chest")itAt(R.cx,lerp(R.ys,R.yh,.52),R.sh*1.5);
 if(it&&it.pl==="head")at(c,R.head.x,R.head.y,P.head||0,()=>{const q=it.im,k=R.head.rx*2.5*(.55+(it.z??5)*.09)/max(q.width,q.height);itAt(0,-R.head.ry*.5-q.height*k/2,R.head.rx*2.5)});
 c.restore()}
function topY(R,k,v){return k==="suk"?R.yh-6:lerp(R.yh-22,R.yh+R.leg*.36,tk(v[0]))}
const HOLD={par:2.05,lih:.95,pal:1.05,pra:1.15,myach:.6,item:.8};
function holdArm(w,P){const k=w.hand&&(w.hand.k!=="item"||!w.hand.pl||w.hand.pl==="hand")&&w.hand.k;return k?(P.ar>.9&&k!=="par"?P.ar:HOLD[k]+(k==="par"?0:(P.ar-.2)*.4)):P.ar}
/* убори сидять вище там, де очі високо */
const HUP={kid:0,robot:.2,zvir:.2,mine:.1};
const hatUp=(h,G,Y)=>G.k==="nav"||G.k==="sho"||G.tr==="kodstudiia"||G.tr==="fririder"?0:-HUP[h]*Y;
function drawDoll(c,L,R,P,w,M,o){const h=L.h,B=R.B,b=L.b,sk=SKIN[h][b.c%6],{ys,yh}=R,ro=h==="robot",met=ro?mix(sk,"#14102b",.3):sk,sw=P.sw||0;
 if(h==="zvir")tail(c,b.st,sk,R,sw);
 at(c,R.head.x,R.head.y,P.head,()=>headDraw(c,h,{...L,w},P,R,true));
 /* ноги */
 const T=w.top,Bt=w.bot,S=w.shoe,pants=Bt&&(Bt.k==="sht"||Bt.k==="sho"||Bt.k==="shr"),lw=B.legW/2;
 for(const z of[-1,1]){const q=z<0?P.ll:P.lr,len=(B.leg-4)*q[1];at(c,z*B.hip,yh+4,-q[0],()=>{
   shp(c,tube(lw,lw*.92,-6,len-9),met,{b:[-lw,lw],lw:LW});if(ro)for(let y=14;y<len-22;y+=13)line(c,3,"rgba(20,16,50,.4)",-lw+3,y,lw-3,y);
   /* стопа */
   shp(c,c=>{c.moveTo(-lw*.9,len-18);c.lineTo(lw*.9,len-18);c.quadraticCurveTo(z>0?B.foot:lw*1.1,len-14,z>0?B.foot:lw*1.05,len-2);c.quadraticCurveTo(z>0?B.foot:lw,len+1,0,len+1);c.quadraticCurveTo(z<0?-B.foot:-lw,len+1,z<0?-B.foot:-lw*1.05,len-2);c.quadraticCurveTo(z<0?-B.foot:-lw*1.1,len-14,-lw*.9,len-18);c.closePath()},ro?mix(sk,"#14102b",.45):h==="kid"&&!S?"#fff":sk,{b:[-24,24]});
   const boot=S&&(S.k==="cho"||S.k==="rak"),fw=B.foot*.92,SG=S&&{...S,fire:P.fly||P.jump<-6?P.t||.1:0};if(S&&!boot)shoe(c,S.k,SG,z,fw,len);
   if(pants){const v=Bt.v,e=3.500+tk(v[2])*9,l=lerp(B.leg*.24,len-10,tk(v[0]));if(Bt.k==="shr"){const W=lw+6+tk(v[2])*15;shp(c,c=>{c.moveTo(-lw-4,-8);c.bezierCurveTo(-W*1.15,l*.3,-W*1.1,l*.86,-lw-3,l);c.lineTo(lw+3,l);c.bezierCurveTo(W*1.1,l*.86,W*1.15,l*.3,lw+4,-8);c.closePath()},Bt.f,{b:[-W,W],y0:-8});shp(c,c=>c.roundRect(-lw-5,l-5,lw*2+10,9,4),mix(pal(Bt.f)[+Bt.f.d[0]],"#14102b",.35),{sh:0,lw:3.2})}
     else shp(c,tube(lw+3.500,lw+e,-8,l),Bt.f,{b:[-lw-e,lw+e],y0:-8})}
   if(boot)shoe(c,S.k,SG,z,fw,len)})}
 /* тулуб */
 shp(c,torso(R,{y1:yh+6,nk:14,nd:2}),sk,{b:[-B.sh,B.sh]});
 if(h==="zvir")ell(c,0,lerp(ys,yh,.62),B.wa*.62,B.tor*.36,mix(sk,"#ffffff",.55));
 if(ro&&!T){shp(c,c=>c.roundRect(-26,ys+26,52,34,8),"#171b2c",{sh:0,lw:3.200});for(let i=0;i<3;i++)circ(c,-13+i*13,ys+43,4,["#ff6b6b","#ffd43b","#69db7c"][(i+(P.t*2|0))%3],0)}
 if(h==="kid"&&!T){shp(c,torso(R,{y1:yh-14,nk:17,nd:10,e:.5}),"#fff",{b:[-B.sh,B.sh],lw:3})}
 if(h==="kid"&&!Bt&&!(T&&T.k==="suk"))shp(c,torso(R,{y0:yh-18,y1:yh+12,e:1.500}),"#fff",{lw:3,b:[-B.hi,B.hi]});
 if(pants){const v=Bt.v,e=4+tk(v[2])*4;shp(c,c=>{torso(R,{y0:yh-20,y1:yh+15,e})(c)},Bt.f,{b:[-B.hi,B.hi],y0:yh-20});line(c,2.800,"rgba(20,16,50,.4)",0,yh-4,0,yh+17);shp(c,torso(R,{y0:yh-22,y1:yh-13,e:e-.5}),mix(pal(Bt.f)[+Bt.f.d[0]],"#14102b",.28),{sh:0,lw:3})}
 if(Bt&&Bt.k==="spi")skirt(c,R,Bt,P,yh-20,lerp(yh+16,-14,tk(Bt.v[0])),6+tk(Bt.v[2])*38,sw);
 if(T){const v=T.v,k=T.k,y1=topY(R,k,v),e=3+tk(v[2])*6;if(k==="suk"){skirt(c,R,T,P,R.yw+4,lerp(yh+16,-10,tk(v[0])),6+tk(v[2])*36,sw);shp(c,torso(R,{y1:R.yw+9,e:3,nk:17,nd:8}),T.f,{b:[-B.sh,B.sh],y0:ys,emb:{x:0,y:lerp(ys,R.yw,.6),w:B.sh*1.2}});shp(c,torso(R,{y0:R.yw,y1:R.yw+9,e:4}),mix(pal(T.f)[+[...new Set(T.f.d)][1]||0],"#14102b",.15),{sh:0,lw:3})}
   else{if(k==="mai")shp(c,torsoTank(R,y1,e),T.f,{b:[-B.sh,B.sh],y0:ys,emb:{x:0,y:lerp(ys,y1,.55),w:B.sh*1.5}});else shp(c,torso(R,{y1,e,nk:k==="tee"?16:18,nd:k==="sor"?16:7,v:k==="sor",fl:tk(v[2])*5}),T.f,{b:[-B.sh-6,B.sh+6],y0:ys,emb:{x:0,y:lerp(ys,y1,.56),w:B.sh*1.5}});topDetail(c,k,R,T,y1)}}
 if(w.back)frontWear(c,w.back,R,P);
 /* руки */
 for(const z of[-1,1]){const a=z<0?P.al:holdArm(w,P),aw=B.armW/2;at(c,z*(B.sh-aw*.5),ys+aw+4,-z*a,()=>{
   const hold=z>0&&w.hand&&(w.hand.k!=="item"||w.hand.pl==="hand"||!w.hand.pl);
   shp(c,tube(aw,aw*.88,-aw,B.arm-6,aw),met,{b:[-aw,aw]});if(ro)for(let y=12;y<B.arm-12;y+=12)line(c,3,"rgba(20,16,50,.4)",-aw+3,y,aw-3,y);
   if(hold)at(c,0,B.arm,z*a-(P.head||0),()=>hand(c,w.hand,P,{x:B.sh+sin(a)*B.arm-8,y:cos(PI-a)*B.arm*1+B.nk+B.hy*2-6}));
   circ(c,0,B.arm,B.hand,ro?mix(sk,"#14102b",.45):sk);
   if(T&&T.v[1]>=0){const k=T.k,l=lerp(aw+9,B.arm-B.hand*.35,tk(T.v[1])),e=3+tk(T.v[2])*(k==="hud"||k==="kur"?4.500:2.500),puff=k==="suk"?5:0;shp(c,tube(aw+3+puff,aw+e+puff*.4,-aw-3,l,aw+3),T.f,{b:[-aw-e,aw+e],y0:-aw});if((k==="hud"||k==="kur"||k==="sor")&&T.v[1]>4)shp(c,c=>c.roundRect(-aw-e-1,l-7,(aw+e+1)*2,10,4),mix(pal(T.f)[+T.f.d[0]],"#14102b",.25),{sh:0,lw:3.2})}})}
 at(c,R.head.x,R.head.y,P.head,()=>{headDraw(c,h,{...L,w},P,R,false);if(w.head)c.translate(0,hatUp(h,w.head,R.head.ry)),hat(c,w.head.k,w.head,R.head,P.t)})}
function torsoTank(R,y1,e){const{ys,yh,hw}=R,X=y=>hw(min(y,yh))+e;return c=>{const a=R.sh*.62;c.moveTo(-14,ys-4);c.lineTo(-a,ys-3);c.quadraticCurveTo(-a+2,ys+24,-X(ys+34),ys+36);for(let y=ys+44;y<y1;y+=9)c.lineTo(-X(y),y);c.lineTo(-X(y1),y1);c.quadraticCurveTo(0,y1+7,X(y1),y1);for(let y=y1-9;y>ys+40;y-=9)c.lineTo(X(y),y);c.lineTo(X(ys+34),ys+36);c.quadraticCurveTo(a-2,ys+24,a,ys-3);c.lineTo(14,ys-4);c.quadraticCurveTo(0,ys+24,-14,ys-4);c.closePath()}}
function drawMine(c,L,R,P,w,M,o){const T=w.top,Bt=w.bot,S=w.shoe,{W,H,K}=M,py=y=>y/K+H;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";if(!GLOW)c.drawImage(M.im,-W*K/2,-H*K,W*K,H*K);
 if(o.naked)return;const legs=-R.yh;
 if(Bt&&Bt.k!=="spi"){const y1=py(lerp(R.yh+legs*.25,-(R.ank)+2,tk(Bt.v[0])));region(c,M,"b"+(y1|0),(l,y)=>(l===4&&y<=y1)||(l===2&&y>=M.yw-(M.yw-M.yn)*.14),Bt.f)}
 if(S){const top=S.k==="cho"?py(-R.ank-legs*(.1+.3*tk(S.v[0]))):S.k==="rak"?py(-R.ank-legs*.12):py(-R.ank);region(c,M,"s"+(top|0),(l,y)=>l===4&&y>=top,S.f)}
 if(Bt&&Bt.k==="spi"&&!o.flat)skirt(c,R,Bt,P,R.yh-8,lerp(R.yh+legs*.25,-8,tk(Bt.v[0])),6+tk(Bt.v[2])*38,P.sw||0);
 if(T){const k=T.k,dr=k==="suk",y1=dr?R.yh:lerp(R.yh-8,R.yh+legs*.4,tk(T.v[0])),Y1=py(y1),sl=T.v[1]<0?-1:.12+tk(T.v[1])*.76;region(c,M,"t"+(Y1|0)+"_"+sl.toFixed(2),(l,y,d)=>(l===2&&y<=Y1)||(l===4&&y<=Y1)||(l===3&&d<=sl),T.f,{emb:lerp(R.ys,y1,.55)});
   if(dr){if(!o.flat)skirt(c,R,T,P,R.yh-6,lerp(R.yh+legs*.25,-8,tk(T.v[0])),6+tk(T.v[2])*36,P.sw||0)}else if(R.sh>20)topDetail(c,k==="mai"?"":k,R,T,y1)}
 if(o.flat)return;if(w.back)frontWear(c,w.back,R,P);
 if(w.head)at(c,R.head.x,R.head.y+hatUp('mine',w.head,R.head.ry),0,()=>hat(c,w.head.k,w.head,R.head,P.t));
 if(w.hand&&(w.hand.k!=="item"||w.hand.pl==="hand"||!w.hand.pl))at(c,R.hand.x,R.hand.y,0,()=>hand(c,w.hand,P,{k:.4,x:R.hand.x-R.head.x,y:max(118,R.hand.y-(R.head.y-R.head.ry)+16)}))}

/* картинка образу на прозорому тлі, обрізана по краях */
export function render(L,P,o={}){const k=o.k||2.4,pad=o.pad||230,c=document.createElement("canvas");c.width=pad*2*k;c.height=(o.h||620)*k;const x=c.getContext("2d",{willReadFrequently:true});x.setTransform(k,0,0,k,pad*k,(o.h||620)*k-26*k);draw(x,L,P,{shadow:false,...o});if(o.trim===false)return c;
 const W=c.width,H=c.height,D=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y+=2)for(let X=0;X<W;X+=2)if(D[(y*W+X)*4+3]>12){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return c;x0=max(0,x0-6);y0=max(0,y0-6);x1=min(W-1,x1+6);y1=min(H-1,y1+6);const t=document.createElement("canvas");t.width=x1-x0+1;t.height=y1-y0+1;t.getContext("2d").drawImage(c,-x0,-y0);return t}
