/* Барвинка · рушій без DOM: області розмальовки, фарби, лінії з фото.
   Працює і в браузері (window.BVCore), і в Node (module.exports) — для тестів. */
(function(root){
"use strict";

/* ---------- випадковість із зерном і шум ---------- */
function rng(seed){let s=(seed>>>0)||1;return function(){s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
function hash2(x,y,seed){let h=(x*374761393+y*668265263+seed*1442695041)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296}
function noise(x,y,seed){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash2(xi,yi,seed),b=hash2(xi+1,yi,seed),c=hash2(xi,yi+1,seed),d=hash2(xi+1,yi+1,seed);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,seed){return noise(x,y,seed)*.6+noise(x*2.1,y*2.1,seed+7)*.28+noise(x*4.3,y*4.3,seed+13)*.12}

/* ---------- кольори ---------- */
function hex2rgb(h){h=String(h).replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");const n=parseInt(h,16)||0;return[(n>>16)&255,(n>>8)&255,n&255]}
function rgb2hex(r,g,b){return"#"+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("")}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
  if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2rgb(h,s,l){h=((h%360)+360)%360/360;if(!s){const v=l*255;return[v,v,v]}
  const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};
  return[f(h+1/3)*255,f(h)*255,f(h-1/3)*255]}
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
const WHITE=[255,255,255],BLACK=[0,0,0];

/* ---------- аналіз ліній: області для заливки ----------
   alpha — прозорість шару ліній (0…255) розміру W×H.
   gap — наскільки «закривати щілини» в лініях (0…4 пікселі).
   Повертає label (номер області для кожного пікселя, разом із пікселями під лініями),
   dist (відстань до лінії, 0…255) та опис областей. */
function analyze(alpha,W,H,opt){
  opt=opt||{};const gap=opt.gap==null?2:opt.gap,minArea=opt.minArea==null?Math.round(W*H/9000):opt.minArea,thr=opt.thr||110;
  const N=W*H,wall=new Uint8Array(N);
  for(let i=0;i<N;i++)wall[i]=alpha[i]>thr?1:0;
  /* розширюємо лінії на gap пікселів, щоб заливка не протікала крізь щілини */
  let block=wall;
  if(gap>0){block=new Uint8Array(wall);let cur=wall;
    for(let k=0;k<gap;k++){const nx=new Uint8Array(cur);
      for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++){const i=o+x;if(cur[i])continue;
        if((x>0&&cur[i-1])||(x<W-1&&cur[i+1])||(y>0&&cur[i-W])||(y<H-1&&cur[i+W]))nx[i]=1}}
      cur=nx}block=cur}
  /* зв'язні області (4-сусідство), скан-рядками */
  const label=new Int32Array(N),stack=new Int32Array(N);let L=0;const area=[0];
  for(let s=0;s<N;s++){if(block[s]||label[s])continue;L++;let sp=0,cnt=0;stack[sp++]=s;label[s]=L;
    while(sp){const i=stack[--sp];cnt++;const x=i%W;
      if(x>0){const j=i-1;if(!block[j]&&!label[j]){label[j]=L;stack[sp++]=j}}
      if(x<W-1){const j=i+1;if(!block[j]&&!label[j]){label[j]=L;stack[sp++]=j}}
      if(i>=W){const j=i-W;if(!block[j]&&!label[j]){label[j]=L;stack[sp++]=j}}
      if(i<N-W){const j=i+W;if(!block[j]&&!label[j]){label[j]=L;stack[sp++]=j}}}
    area.push(cnt)}
  /* дрібні острівці (дірочки в цифрах, шум у фото) не стають окремими областями */
  const keep=new Int32Array(L+1);let K=0;
  for(let l=1;l<=L;l++)if(area[l]>=minArea)keep[l]=++K;
  for(let i=0;i<N;i++)label[i]=label[i]?keep[label[i]]:0;
  /* решта пікселів (лінії, щілини, острівці) отримує найближчу область — так під краєм лінії немає білої облямівки */
  let qh=0,qt=0;const q=stack;
  for(let i=0;i<N;i++)if(label[i])q[qt++]=i;
  if(qt===0){label.fill(1);K=1}
  else while(qh<qt){const i=q[qh++],l=label[i],x=i%W;
    if(x>0&&!label[i-1]){label[i-1]=l;q[qt++]=i-1}
    if(x<W-1&&!label[i+1]){label[i+1]=l;q[qt++]=i+1}
    if(i>=W&&!label[i-W]){label[i-W]=l;q[qt++]=i-W}
    if(i<N-W&&!label[i+W]){label[i+W]=l;q[qt++]=i+W}}
  /* відстань до лінії (швидка двопрохідна оцінка), для об'єму й акварелі */
  const dist=new Uint8Array(N);
  for(let i=0;i<N;i++)dist[i]=wall[i]?0:255;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;let d=dist[i];if(!d)continue;
    if(x>0&&dist[i-1]+1<d)d=dist[i-1]+1;if(y>0&&dist[i-W]+1<d)d=dist[i-W]+1;
    if(x>0&&y>0&&dist[i-W-1]+1<d)d=dist[i-W-1]+1;if(x<W-1&&y>0&&dist[i-W+1]+1<d)d=dist[i-W+1]+1;dist[i]=d}
  for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;let d=dist[i];if(!d)continue;
    if(x<W-1&&dist[i+1]+1<d)d=dist[i+1]+1;if(y<H-1&&dist[i+W]+1<d)d=dist[i+W]+1;
    if(x<W-1&&y<H-1&&dist[i+W+1]+1<d)d=dist[i+W+1]+1;if(x>0&&y<H-1&&dist[i+W-1]+1<d)d=dist[i+W-1]+1;dist[i]=d}
  /* опис областей */
  const R=[];for(let l=0;l<=K;l++)R.push({id:l,x0:W,y0:H,x1:-1,y1:-1,area:0,maxD:1,sx:0,sy:0,edge:false});
  for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++){const i=o+x,r=R[label[i]];r.area++;r.sx+=x;r.sy+=y;
    if(x<r.x0)r.x0=x;if(x>r.x1)r.x1=x;if(y<r.y0)r.y0=y;if(y>r.y1)r.y1=y;if(dist[i]>r.maxD&&dist[i]<255)r.maxD=dist[i];
    if(x===0||y===0||x===W-1||y===H-1)r.edge=true}}
  for(const r of R){if(r.area){r.cx=r.sx/r.area;r.cy=r.sy/r.area}delete r.sx;delete r.sy}
  /* «Фон» — найбільша область, що торкається краю аркуша; у прогрес не рахується */
  let bg=0,bgA=0;for(const r of R)if(r.id&&r.edge&&r.area>bgA){bg=r.id;bgA=r.area}
  const countable=R.filter(r=>r.id&&r.id!==bg&&r.area>=Math.max(minArea*3,W*H/4000)).map(r=>r.id);
  return{W,H,label,dist,regions:R,count:K,bg,countable}}

/* ---------- фарби ----------
   paintFn повертає колір пікселя [r,g,b] для області; info — опис області.
   Кожна фарба працює однаково для заливки й (де можна) для пензля. */
const PAINTS={
  flat:{name:"Звичайна",fn:(c)=>()=>c},
  water:{name:"Акварель",fn:(c,o)=>{const s=o.seed;return(x,y,d)=>{
    const n=fbm(x/90,y/90,s),g=hash2(x>>1,y>>1,s+3)*.06,edge=Math.max(0,1-d/14);
    const k=Math.min(1,.42+n*.42+edge*.32+g);let col=mix(WHITE,c,k);if(edge>0)col=mix(col,mix(c,BLACK,.25),edge*.35);return col}}},
  pencil:{name:"Олівець",fn:(c,o)=>{const s=o.seed,ang=.7+((s%7)/7)*.6,ca=Math.cos(ang),sa=Math.sin(ang);return(x,y,d)=>{
    const t=x*ca+y*sa,h=Math.sin(t*.9+noise(x/30,y/30,s)*6)*.5+.5,g=hash2(x,y,s);
    const k=Math.min(1,.38+h*.42+(g>.82?-.2:0)+Math.min(.2,d<4?.2:0));return mix(WHITE,c,k)}}},
  chalk:{name:"Пастель",fn:(c,o)=>{const s=o.seed;return(x,y,d)=>{
    const g=hash2(x,y,s),b=noise(x/6,y/6,s+5),k=g<.12+b*.18?.25:.82+b*.18;return mix(WHITE,c,Math.min(1,k))}}},
  volume:{name:"Об'ємна",fn:(c,o)=>{const r=o.info,md=Math.max(6,Math.min(r.maxD,90)),diag=Math.max(40,Math.hypot(r.x1-r.x0,r.y1-r.y0));
    return(x,y,d)=>{const t=Math.min(1,(d>200?md:d)/md),sh=Math.sqrt(t),lx=((r.cx-x)+(r.cy-y))/diag;
      let col=mix(mix(c,BLACK,.45),c,Math.min(1,sh*1.15));const hl=Math.max(0,sh-.55)*Math.max(0,.4+lx)*1.4;return mix(col,WHITE,Math.min(.7,hl))}}},
  metal:{name:"Метал",fn:(c,o)=>{const s=o.seed;return(x,y)=>{
    const b=Math.sin((x*.45+y)*.018+noise(x/120,y/120,s)*3),k=.5+.5*b;
    let col=k<.5?mix(mix(c,BLACK,.5),c,k*2):mix(c,WHITE,(k-.5)*1.1);if(b>.93)col=mix(col,WHITE,.6);return col}}},
  glitter:{name:"Блискітки",fn:(c,o)=>{const s=o.seed,dark=mix(c,BLACK,.18);return(x,y)=>{
    const cx=x>>2,cy=y>>2,h=hash2(cx,cy,s);if(h>.965)return mix(c,WHITE,.85);if(h>.93)return mix(c,WHITE,.45);
    return mix(dark,c,noise(x/14,y/14,s))}}},
  rainbow:{name:"Веселка",fn:(c,o)=>{const r=o.info,w=Math.max(30,r.x1-r.x0+r.y1-r.y0),h0=rgb2hsl(c[0],c[1],c[2])[0];
    return(x,y)=>hsl2rgb(h0+((x-r.x0)+(y-r.y0))/w*330,.85,.6)}},
  grad:{name:"Градієнт",fn:(c,o)=>{const r=o.info,h=Math.max(20,r.y1-r.y0),top=mix(c,WHITE,.55),bot=mix(c,BLACK,.15);
    return(x,y)=>mix(top,bot,(y-r.y0)/h)}},
  dots:{name:"Горошок",fn:(c)=>{const dot=mix(c,WHITE,.78);return(x,y)=>{const row=Math.floor(y/30),ox=row%2?15:0,
    dx=((x+ox)%30)-15,dy=(y%30)-15;return dx*dx+dy*dy<64?dot:c}}},
  stripes:{name:"Смужки",fn:(c)=>{const st=mix(c,WHITE,.7);return(x,y)=>((x+y)%34)<15?st:c}},
  checks:{name:"Клітинка",fn:(c)=>{const b=mix(c,WHITE,.6);return(x,y)=>(((x/26)|0)+((y/26)|0))%2?b:c}},
  stars:{name:"Зірочки",fn:(c)=>{const st=mix(c,WHITE,.85);return(x,y)=>{const row=Math.floor(y/44),ox=row%2?22:0,
    dx=((x+ox)%44)-22,dy=(y%44)-22,r=Math.hypot(dx,dy);if(r>12)return c;const a=Math.atan2(dy,dx)+Math.PI/2,lim=6.5+5.5*Math.pow(Math.abs(Math.cos(a*2.5)),3);return r<lim?st:c}}}
};
const PAINT_ORDER=["flat","water","pencil","chalk","volume","metal","glitter","rainbow","grad","dots","stripes","checks","stars"];

/* Заповнює область кольором у буфері RGBA (data розміру bw×bh з початком bx,by). */
function fillRegion(A,id,data,bx,by,bw,bh,paint,hex,seed){
  const r=A.regions[id];if(!r||!r.area)return 0;const P=PAINTS[paint]||PAINTS.flat;
  const f=P.fn(hex2rgb(hex),{seed:seed||1,info:r});let n=0;const W=A.W,lab=A.label,dist=A.dist;
  for(let y=Math.max(r.y0,by);y<=Math.min(r.y1,by+bh-1);y++){const o=y*W;
    for(let x=Math.max(r.x0,bx);x<=Math.min(r.x1,bx+bw-1);x++){const i=o+x;if(lab[i]!==id)continue;
      const c=f(x,y,dist[i]),k=((y-by)*bw+(x-bx))*4;data[k]=c[0];data[k+1]=c[1];data[k+2]=c[2];data[k+3]=255;n++}}
  return n}

/* Маска області (або кількох) — альфа 255 там, де можна малювати пензлем «не виходячи за лінії». */
function regionMask(A,ids,out){const set=new Uint8Array(A.count+1);for(const id of ids)set[id]=1;const lab=A.label;
  for(let i=0,k=3;i<lab.length;i++,k+=4){out[k-3]=0;out[k-2]=0;out[k-1]=0;out[k]=set[lab[i]]?255:0}return out}

/* ---------- лінії з картинки ----------
   mode "lines": картинка вже є розмальовкою (темні лінії на світлому) — беремо темне.
   mode "photo": з фото знаходимо контури (оператор Собеля), detail 1…10. */
/* ---------- захист заливки від витікання ----------
   Якщо в контурі є розрив, ширший за gap з analyze, дві частини малюнка стають однією областю,
   і заливка «тече» (наприклад, із парканчика на весь фон). seal ще раз шукає області з ширшим
   закриттям щілин (opt.gap) і ділить таку злиту область на частини, кожна з яких — окрема заливка.
   Ділимо лише великі області (від 8% аркуша, тобто фон чи небо), щоб не різати обличчя й інші закриті деталі.
   Звичайні області лишаються як були; пікселі у вузькому місці дістаються найближчій частині. */
function seal(A,alpha,opt){opt=opt||{};const W=A.W,H=A.H,N=W*H,gap=opt.gap||6,big=opt.big||Math.round(N/1200);
  const B=analyze(alpha,W,H,{gap,minArea:Math.round(N/9000)});
  const cnt=new Map();for(let i=0;i<N;i++){const b=B.label[i];if(B.regions[b].area<big)continue;const k=b*1048576+A.label[i];cnt.set(k,(cnt.get(k)||0)+1)}
  const host=new Map(),hv=new Map();for(const [k,v] of cnt){const b=Math.floor(k/1048576),a=k%1048576;if(!hv.has(b)||v>hv.get(b)){hv.set(b,v);host.set(b,a)}}
  const per=new Map();for(const [b,a] of host){if(!per.has(a))per.set(a,[]);per.get(a).push(b)}
  const map=new Int32Array(B.regions.length);let K=A.count,n=0;const split=new Uint8Array(A.count+1);
  const minReg=opt.minRegion||N*.08;
  for(const [a,bs] of per){if(bs.length<2||A.regions[a].area<minReg)continue;n++;split[a]=1;bs.sort((p,q)=>B.regions[q].area-B.regions[p].area);bs.forEach((b,j)=>{map[b]=j?++K:a})}
  if(!n)return A;
  const label=new Int32Array(A.label),q=new Int32Array(N);let qh=0,qt=0;
  for(let i=0;i<N;i++){const a=A.label[i];if(!split[a])continue;const m=map[B.label[i]];if(m&&host.get(B.label[i])===a){label[i]=m;q[qt++]=i}else label[i]=-1}
  while(qh<qt){const i=q[qh++],l=label[i],x=i%W;
    if(x>0&&label[i-1]===-1){label[i-1]=l;q[qt++]=i-1}
    if(x<W-1&&label[i+1]===-1){label[i+1]=l;q[qt++]=i+1}
    if(i>=W&&label[i-W]===-1){label[i-W]=l;q[qt++]=i-W}
    if(i<N-W&&label[i+W]===-1){label[i+W]=l;q[qt++]=i+W}}
  for(let i=0;i<N;i++)if(label[i]===-1)label[i]=A.label[i];
  const dist=A.dist,R=[];for(let l=0;l<=K;l++)R.push({id:l,x0:W,y0:H,x1:-1,y1:-1,area:0,maxD:1,sx:0,sy:0,edge:false});
  for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++){const i=o+x,r=R[label[i]];r.area++;r.sx+=x;r.sy+=y;
    if(x<r.x0)r.x0=x;if(x>r.x1)r.x1=x;if(y<r.y0)r.y0=y;if(y>r.y1)r.y1=y;if(dist[i]>r.maxD&&dist[i]<255)r.maxD=dist[i];
    if(x===0||y===0||x===W-1||y===H-1)r.edge=true}}
  for(const r of R){if(r.area){r.cx=r.sx/r.area;r.cy=r.sy/r.area}delete r.sx;delete r.sy}
  let bg=0,bgA=0;for(const r of R)if(r.id&&r.edge&&r.area>bgA){bg=r.id;bgA=r.area}
  const minArea=Math.round(N/9000),countable=R.filter(r=>r.id&&r.id!==bg&&r.area>=Math.max(minArea*3,N/4000)).map(r=>r.id);
  return{W,H,label,dist,regions:R,count:K,bg,countable,sealed:n}}
function toLineAlpha(rgba,W,H,mode,detail){const N=W*H,lum=new Float32Array(N);
  for(let i=0,k=0;i<N;i++,k+=4){const a=rgba[k+3]/255;lum[i]=(rgba[k]*.299+rgba[k+1]*.587+rgba[k+2]*.114)*a+255*(1-a)}
  const out=new Uint8Array(N);
  if(mode!=="photo"){for(let i=0;i<N;i++){const v=255-lum[i];out[i]=v<40?0:v>110?255:Math.round((v-40)/70*255)}return out}
  /* легке розмиття, щоб не ловити шум */
  const bl=new Float32Array(N),tmp=new Float32Array(N),R=2;
  for(let y=0;y<H;y++){let s=0;for(let x=-R;x<=R;x++)s+=lum[y*W+Math.min(W-1,Math.max(0,x))];
    for(let x=0;x<W;x++){tmp[y*W+x]=s/(2*R+1);s+=lum[y*W+Math.min(W-1,x+R+1)]-lum[y*W+Math.max(0,x-R)]}}
  for(let x=0;x<W;x++){let s=0;for(let y=-R;y<=R;y++)s+=tmp[Math.min(H-1,Math.max(0,y))*W+x];
    for(let y=0;y<H;y++){bl[y*W+x]=s/(2*R+1);s+=tmp[Math.min(H-1,y+R+1)*W+x]-tmp[Math.max(0,y-R)*W+x]}}
  const mag=new Float32Array(N);const hist=new Uint32Array(256);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;
    const gx=-bl[i-W-1]-2*bl[i-1]-bl[i+W-1]+bl[i-W+1]+2*bl[i+1]+bl[i+W+1];
    const gy=-bl[i-W-1]-2*bl[i-W]-bl[i-W+1]+bl[i+W-1]+2*bl[i+W]+bl[i+W+1];
    const m=Math.min(255,Math.hypot(gx,gy)/4);mag[i]=m;hist[m|0]++}
  /* поріг за відсотком найсильніших контурів: більше деталей — нижчий поріг */
  const want=N*(.035+.012*Math.max(1,Math.min(10,detail||5)));let acc=0,thr=255;
  for(let v=255;v>0;v--){acc+=hist[v];if(acc>=want){thr=v;break}}thr=Math.max(10,thr);
  for(let i=0;i<N;i++){const m=mag[i];out[i]=m>=thr?255:m>=thr*.7?Math.round((m-thr*.7)/(thr*.3)*255):0}
  /* потовщуємо лінії до ~3 пікселів, щоб дитині було легко */
  const th=new Uint8Array(out);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;const m=Math.max(out[i-1],out[i+1],out[i-W],out[i+W]);if(m>th[i])th[i]=Math.round(m*.9)}
  return th}

/* найглибша точка кожної ділянки: там ставимо число */
function poles(A){const n=A.regions.length,best=new Int32Array(n).fill(-1),bd=new Uint8Array(n),L=A.label,D=A.dist;
  for(let i=0;i<L.length;i++){const l=L[i];if(l&&D[i]>bd[l]){bd[l]=D[i];best[l]=i}}return{idx:best,d:bd}}
/* сусідні ділянки (через спільну межу) */
function neighbours(A){const n=A.regions.length,adj=Array.from({length:n},()=>new Set()),L=A.label,W=A.W,H=A.H,R=3;
  for(let y=0;y<H;y+=1)for(let x=0;x<W-R;x+=1){const a=L[y*W+x],b=L[y*W+x+R];if(a&&b&&a!==b){adj[a].add(b);adj[b].add(a)}}
  for(let y=0;y<H-R;y+=1)for(let x=0;x<W;x+=1){const a=L[y*W+x],b=L[(y+R)*W+x];if(a&&b&&a!==b){adj[a].add(b);adj[b].add(a)}}
  return adj}
/* «За номерами»: кожній ділянці свій номер кольору, сусіди різного кольору */
const NUM_PAL=[["#4dabf7","блакитний"],["#fcc419","жовтий"],["#40c057","зелений"],["#ff6b6b","червоний"],["#9775fa","фіолетовий"],["#ff922b","помаранчевий"],["#f06595","рожевий"],["#8d5524","коричневий"],["#66d9e8","бірюзовий"],["#c0eb75","салатовий"]];
function numberPlan(A,opt){opt=opt||{};const minD=opt.minD||9,P=poles(A),adj=neighbours(A),seed=opt.seed||1;
  const ids=A.regions.map((r,i)=>i).filter(i=>i&&i!==A.bg&&P.d[i]>=minD).sort((a,b)=>A.regions[b].area-A.regions[a].area);
  const col=new Int16Array(A.regions.length).fill(-1),use=new Array(NUM_PAL.length).fill(0);
  if(A.bg&&P.d[A.bg]>=minD)col[A.bg]=-2;
  for(const id of ids){const ban=new Set();adj[id].forEach(nb=>{if(col[nb]>=0)ban.add(col[nb])});
    let best=-1,bs=1e9;for(let k=0;k<NUM_PAL.length;k++){if(ban.has(k))continue;const sc=use[k]*3+((k*7+id*13+seed)%5);if(sc<bs){bs=sc;best=k}}
    if(best<0)best=(id+seed)%NUM_PAL.length;col[id]=best;use[best]++}
  const usedK=[...new Set(ids.map(i=>col[i]))].sort((a,b)=>a-b),map={};usedK.forEach((k,i)=>map[k]=i);
  const legend=usedK.map(k=>({hex:NUM_PAL[k][0],name:NUM_PAL[k][1]}));
  const cells=ids.map(id=>{const i=P.idx[id];return{l:id,ci:map[col[id]],x:i%A.W,y:(i/A.W)|0,d:P.d[id]}});
  return{legend,cells}}
/* «Об'ємний герой»: маска → надута 3D-сітка (спереду й ззаду) */
function inflate(mask,w,h,opt){opt=opt||{};const k=opt.k||.75,N=w*h,inside=new Uint8Array(N);for(let i=0;i<N;i++)inside[i]=mask[i]>127?1:0;
  const d=new Float32Array(N).fill(1e9);for(let i=0;i<N;i++)if(!inside[i])d[i]=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!d[i])continue;let v=d[i];
    if(x>0)v=Math.min(v,d[i-1]+1);if(y>0){v=Math.min(v,d[i-w]+1);if(x>0)v=Math.min(v,d[i-w-1]+1.414);if(x<w-1)v=Math.min(v,d[i-w+1]+1.414)}d[i]=x===0||y===0||x===w-1||y===h-1?Math.min(v,1):v}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;if(!d[i])continue;let v=d[i];
    if(x<w-1)v=Math.min(v,d[i+1]+1);if(y<h-1){v=Math.min(v,d[i+w]+1);if(x<w-1)v=Math.min(v,d[i+w+1]+1.414);if(x>0)v=Math.min(v,d[i+w-1]+1.414)}d[i]=v}
  let R=0;for(let i=0;i<N;i++)if(d[i]>R)R=d[i];if(!R)return null;
  /* перед: вершини в клітинках героя; висота плавно росте від краю до середини */
  const vid=new Int32Array(N).fill(-1),pos=[],uv=[],cell=[];let nv=0;const S=Math.max(w,h);
  /* opt.round — «надування частинами»: голова, руки, ноги й хвіст круглі кожен за своєю шириною й плавно зростаються з тілом */
  const RH=opt.round?roundHeights(inside,w,h,R,opt.lines):null;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!inside[i])continue;const dd=Math.min(R,Math.max(.5,d[i]-.5)),z=RH?Math.max(.5,RH[i])*k:Math.sqrt(dd*(2*R-dd))*k;
    vid[i]=nv++;cell.push(i);pos.push((x+.5-w/2)/S,-(y+.5-h/2)/S,z/S);uv.push((x+.5)/w,(y+.5)/h)}
  if(!nv)return null;
  const front=[];for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){const a=vid[y*w+x],b=vid[y*w+x+1],c=vid[(y+1)*w+x],e=vid[(y+1)*w+x+1];
    const n=(a>=0)+(b>=0)+(c>=0)+(e>=0);if(n===4){front.push(a,c,b,b,c,e)}else if(n===3){
      /* порядок проти годинникової стрілки, як у квадрата a-c-e-b */
      const ord=[a,c,e,b].filter(v=>v>=0);front.push(ord[0],ord[1],ord[2])}}
  if(!front.length)return null;
  /* край переду: ребра, що належать лише одному трикутнику */
  const ec=new Map(),key=(p,q)=>p<q?p*nv+q:q*nv+p;for(let t=0;t<front.length;t+=3)for(let j=0;j<3;j++){const p=front[t+j],q=front[t+(j+1)%3],kk=key(p,q);ec.set(kk,(ec.get(kk)||0)+1)}
  const edges=[],bnd=new Uint8Array(nv),bn=Array.from({length:nv},()=>[]);
  for(let t=0;t<front.length;t+=3)for(let j=0;j<3;j++){const p=front[t+j],q=front[t+(j+1)%3];if(ec.get(key(p,q))!==1)continue;edges.push(p,q,front[t+(j+2)%3]);bnd[p]=bnd[q]=1;bn[p].push(q);bn[q].push(p)}
  const nb=Array.from({length:nv},()=>[]);for(let t=0;t<front.length;t+=3)for(let j=0;j<3;j++){const p=front[t+j],q=front[t+(j+1)%3];if(nb[p].indexOf(q)<0)nb[p].push(q);if(nb[q].indexOf(p)<0)nb[q].push(p)}
  /* край без «драбинки»: згладжуємо лінію краю (Таубін, щоб фігура не зменшувалась) */
  if(opt.smooth!==false){const tx=new Float64Array(nv),ty=new Float64Array(nv);for(let it=0;it<12;it++){const lam=it%2?-.53:.5;
      for(let v=0;v<nv;v++){tx[v]=pos[v*3];ty[v]=pos[v*3+1];if(!bnd[v]||!bn[v].length)continue;let sx=0,sy=0;for(const q of bn[v]){sx+=pos[q*3];sy+=pos[q*3+1]}tx[v]+=lam*(sx/bn[v].length-pos[v*3]);ty[v]+=lam*(sy/bn[v].length-pos[v*3+1])}
      for(let v=0;v<nv;v++){pos[v*3]=tx[v];pos[v*3+1]=ty[v]}}
    const zz=new Float64Array(nv);for(let it=0;it<3;it++){for(let v=0;v<nv;v++){zz[v]=pos[v*3+2];if(bnd[v])continue;let s=0;for(const q of nb[v])s+=pos[q*3+2];if(nb[v].length)zz[v]=.5*zz[v]+.5*s/nb[v].length}for(let v=0;v<nv;v++)pos[v*3+2]=zz[v]}}
  /* бік фігури: окрема смужка кольором зсередини героя, а не чорним контуром */
  const D=Math.max(2,Math.round(S/70)),fuv=new Float32Array(nv*2),ox=new Float64Array(nv),oy=new Float64Array(nv);
  for(let v=0;v<nv;v++){if(!bnd[v])continue;let c=cell[v],cd=d[c];for(let st=0;st<D*3&&cd<D;st++){const cx=c%w,cy=(c/w)|0;let bc=c,bd=cd;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const o=Y*w+X;if(inside[o]&&d[o]>bd){bd=d[o];bc=o}}if(bc===c)break;c=bc;cd=bd}
    fuv[v*2]=(c%w+.5)/w;fuv[v*2+1]=(((c/w)|0)+.5)/h}
  for(let e=0;e<edges.length;e+=3){const p=edges[e],q=edges[e+1],r=edges[e+2];let nx=pos[q*3+1]-pos[p*3+1],ny=-(pos[q*3]-pos[p*3]);
    const mx=(pos[p*3]+pos[q*3])/2-pos[r*3],my=(pos[p*3+1]+pos[q*3+1])/2-pos[r*3+1];if(nx*mx+ny*my<0){nx=-nx;ny=-ny}ox[p]+=nx;oy[p]+=ny;ox[q]+=nx;oy[q]+=ny}
  const bl=[],bi=new Int32Array(nv).fill(-1);for(let v=0;v<nv;v++)if(bnd[v]){const l=Math.hypot(ox[v],oy[v])||1;ox[v]/=l;oy[v]/=l;bi[v]=bl.length;bl.push(v)}
  /* збираємо: перед, спина (дзеркально по z), смужка боку (перед — середина — спина) */
  const nB=bl.length,tot=nv*2+nB*3,P=new Float32Array(tot*3),U=new Float32Array(tot*2);
  for(let v=0;v<nv;v++){P[v*3]=pos[v*3];P[v*3+1]=pos[v*3+1];P[v*3+2]=pos[v*3+2];P[(nv+v)*3]=pos[v*3];P[(nv+v)*3+1]=pos[v*3+1];P[(nv+v)*3+2]=-pos[v*3+2];
    U[v*2]=uv[v*2];U[v*2+1]=uv[v*2+1];U[(nv+v)*2]=uv[v*2];U[(nv+v)*2+1]=uv[v*2+1]}
  const b0=nv*2;for(let j=0;j<nB;j++){const v=bl[j],z=pos[v*3+2],bulge=z*.55;for(let s2=0;s2<3;s2++){const o=b0+j*3+s2;
      P[o*3]=pos[v*3]+(s2===1?ox[v]*bulge:0);P[o*3+1]=pos[v*3+1]+(s2===1?oy[v]*bulge:0);P[o*3+2]=s2===0?z:s2===1?0:-z;U[o*2]=fuv[v*2];U[o*2+1]=fuv[v*2+1]}}
  const idx=[];for(let t=0;t<front.length;t+=3)idx.push(front[t],front[t+1],front[t+2]);for(let t=0;t<front.length;t+=3)idx.push(front[t]+nv,front[t+2]+nv,front[t+1]+nv);
  for(let e=0;e<edges.length;e+=3){const p=edges[e],q=edges[e+1],A=b0+bi[p]*3,B=b0+bi[q]*3;
    /* перевіряємо, що смужка дивиться назовні */
    const ax=P[A*3],ay=P[A*3+1],az=P[A*3+2],ux=P[B*3]-ax,uy=P[B*3+1]-ay,uz=P[B*3+2]-az,vx=P[(B+1)*3]-ax,vy=P[(B+1)*3+1]-ay,vz=P[(B+1)*3+2]-az;
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,flip=nx*(ox[p]+ox[q])+ny*(oy[p]+oy[q])<0;
    for(const s2 of[0,1]){const a1=A+s2,b1=B+s2,a2=A+s2+1,b2=B+s2+1;if(!flip)idx.push(a1,b1,b2,a1,b2,a2);else idx.push(a1,b2,b1,a1,a2,b2)}}
  const I=new Uint32Array(idx);
  return{pos:P,uv:U,idx:I,nv,bl,cell,verts:tot,tris:I.length/3,depth:R*k/S}}
/* Висота «надутої» фігури: ∇²u=−4 усередині, u=0 на краю, z=√u. Коло стає кулею, смуга (рука, нога) — круглою ковбаскою.
   lines — довгі темні лінії всередині малюнка (рука поверх тіла): там поверхня трохи западає, тож частини видно окремо */
function roundHeights(inside,w,h,R,lines){const N=w*h,lv=[{w,h,m:inside,l:lines||null}];
  /* від грубої сітки до точної: так у десятки разів швидше, ніж одразу на повній */
  while(Math.max(lv[lv.length-1].w,lv[lv.length-1].h)>28){const f=lv[lv.length-1],cw=(f.w+1)>>1,ch=(f.h+1)>>1,m=new Uint8Array(cw*ch),l=f.l?new Float32Array(cw*ch):null;
    for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){let n=0,c=0,s=0;for(let b=0;b<2;b++)for(let a=0;a<2;a++){const X=x*2+a,Y=y*2+b;if(X>=f.w||Y>=f.h)continue;c++;const q=Y*f.w+X;if(f.m[q])n++;if(l)s+=f.l[q]}m[y*cw+x]=n*2>c?1:0;if(l)l[y*cw+x]=s/4}lv.push({w:cw,h:ch,m,l})}
  let u=null;for(let k=lv.length-1;k>=0;k--){const L=lv[k],W=L.w,H=L.h,M=L.m,sc=1<<k,q=4*sc*sc,U=new Float32Array(W*H);
    if(u){const P=lv[k+1];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M[y*W+x])U[y*W+x]=u[(y>>1)*P.w+(x>>1)]}
    const it=k===lv.length-1?160:k?46:34,om=k===lv.length-1?1.7:1.55;
    for(let n=0;n<it;n++)for(let c=0;c<2;c++)for(let y=0;y<H;y++)for(let x=(y+c)&1;x<W;x+=2){const i=y*W+x;if(!M[i])continue;
      const s=(x?U[i-1]:0)+(x<W-1?U[i+1]:0)+(y?U[i-W]:0)+(y<H-1?U[i+W]:0),v=(s+q)/(4+(L.l?L.l[i]*sc*sc:0));U[i]+=om*(v-U[i])}
    u=U}
  const z=new Float32Array(N);for(let i=0;i<N;i++)if(inside[i])z[i]=Math.sqrt(Math.max(0,u[i]));return z}
/* довгі темні контури всередині героя (без очей, рота й дрібних рисок) → де поверхні западати */
function partLines(rgba,w,h,inside){const N=w*h,dk=new Uint8Array(N),L=new Float32Array(N);let hN=0;
  for(let i=0;i<N;i++)if(inside[i]){hN++;const q=i*4;if(rgba[q]*.3+rgba[q+1]*.59+rgba[q+2]*.11<78)dk[i]=1}
  /* товста чорна пляма (зіниця, чорна шерсть) — не лінія: лишаємо тільки пікселі, поряд з якими скоро світло */
  const T=Math.max(3,Math.round(Math.max(w,h)/42)),thin=new Uint8Array(N);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!dk[i])continue;let a=0,b=0;while(a<=T&&x+a<w&&dk[i+a])a++;while(b<=T&&x-b>=0&&dk[i-b])b++;let c=0,d=0;while(c<=T&&y+c<h&&dk[i+c*w])c++;while(d<=T&&y-d>=0&&dk[i-d*w])d++;if(Math.min(a+b,c+d)-1<=T)thin[i]=1}
  const lb=new Int32Array(N),q=new Int32Array(N),need=Math.sqrt(hN)*.42;let id=0,any=0;
  for(let i=0;i<N;i++){if(!thin[i]||lb[i])continue;id++;let qh=0,qt=0,x0=w,x1=0,y0=h,y1=0;q[qt++]=i;lb[i]=id;
    while(qh<qt){const p=q[qh++],x=p%w,y=(p/w)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const o=Y*w+X;if(thin[o]&&!lb[o]){lb[o]=id;q[qt++]=o}}}
    if(Math.max(x1-x0,y1-y0)<need)continue;any=1;for(let k=0;k<qt;k++)L[q[k]]=.05}
  return any?L:null}
/* 🧸 малюнок → об'ємний герой: сітка й текстура «перед + спина» поруч. Спина без обличчя: очі й рот замальовані кольором навколо */
function heroMesh(src,opt){opt=opt||{};const M=opt.size||200,W0=src.width,H0=src.height,k=Math.min(1,M/Math.max(W0,H0)),w=Math.max(8,Math.round(W0*k)),h=Math.max(8,Math.round(H0*k));
  const mkc=(a,b)=>{const c=document.createElement("canvas");c.width=a;c.height=b;return c},c=mkc(w,h),x=c.getContext("2d",{willReadFrequently:true});x.drawImage(src,0,0,w,h);const im=x.getImageData(0,0,w,h),D=im.data,N=w*h,mask=new Uint8Array(N);let n=0;
  for(let i=0;i<N;i++)if(D[i*4+3]>110){mask[i]=255;n++}if(n<30)return null;
  const m=inflate(mask,w,h,{k:opt.k||.86,round:1,lines:partLines(D,w,h,mask)});if(!m)return null;
  /* фарба за край фігури: усе поза seed дістає колір найближчої точки, тому на шві немає ні світлих, ні темних рисок */
  const spread=(e,W,H,seed,lim)=>{const N=W*H,to=new Int32Array(N).fill(-1),q=new Int32Array(N);let a=0,b=0;for(let i=0;i<N;i++)if(seed[i]){to[i]=i;q[b++]=i}
    while(a<b){const i=q[a++],s=to[i],x=i%W,y=(i-x)/W;if(lim&&Math.hypot(x-s%W,y-Math.floor(s/W))>=lim)continue;
      for(let d=-1;d<2;d++)for(let c=-1;c<2;c++){const X=x+c,Y=y+d,j=Y*W+X;if(X<0||Y<0||X>=W||Y>=H||to[j]>=0)continue;to[j]=s;q[b++]=j;const o=j*4,p=s*4;e[o]=e[p];e[o+1]=e[p+1];e[o+2]=e[p+2];e[o+3]=255}}return to};
  /* спина: у клітинці — найчастіший нетемний колір довкола */
  const bw=Math.max(6,Math.round(w/3)),bh=Math.max(6,Math.round(h/3)),bc=mkc(bw,bh),bx=bc.getContext("2d"),bi=bx.createImageData(bw,bh),rr=Math.max(3,Math.round(Math.max(bw,bh)*.115)),H=new Map(),sm=mkc(bw,bh),sx=sm.getContext("2d",{willReadFrequently:true});sx.imageSmoothingEnabled=false;sx.drawImage(src,0,0,bw,bh);const S=sx.getImageData(0,0,bw,bh).data;
  for(let Y=0;Y<bh;Y++)for(let X=0;X<bw;X++){H.clear();let best=null,dark=null;for(let b=-rr;b<=rr;b++)for(let a=-rr;a<=rr;a++){const A=X+a,B=Y+b,d2=a*a+b*b;if(A<0||B<0||A>=bw||B>=bh||d2>rr*rr)continue;const o=(B*bw+A)*4;if(S[o+3]<128)continue;
      const lum=S[o]*.3+S[o+1]*.59+S[o+2]*.11,key=(S[o]>>5)<<10|(S[o+1]>>5)<<5|S[o+2]>>5,wt=(lum<60?.25:1)*(1.6-d2/(rr*rr));let e=H.get(key);if(!e)H.set(key,e=[0,0,0,0]);e[0]+=wt;e[1]+=S[o]*wt;e[2]+=S[o+1]*wt;e[3]+=S[o+2]*wt;if(!best||e[0]>best[0])best=e}
    if(best){const o=(Y*bw+X)*4;bi.data[o]=best[1]/best[0];bi.data[o+1]=best[2]/best[0];bi.data[o+2]=best[3]/best[0];bi.data[o+3]=255}}
  {const sd=new Uint8Array(bw*bh);for(let i=0;i<bw*bh;i++)sd[i]=bi.data[i*4+3];spread(bi.data,bw,bh,sd)}
  bx.putImageData(bi,0,0);const back=mkc(W0,H0),kx=back.getContext("2d");kx.imageSmoothingEnabled=true;kx.imageSmoothingQuality="high";kx.drawImage(bc,0,0,W0,H0);
  /* чорний контур по краю фігури в об'ємі розтягується на весь бік — замінюємо його темнішим кольором самої деталі */
  const fr=mkc(W0,H0),fx=fr.getContext("2d",{willReadFrequently:true});fx.drawImage(src,0,0);{const g=fx.getImageData(0,0,W0,H0),e=g.data,b=kx.getImageData(0,0,W0,H0).data,q=new Int32Array(W0*H0),dp=new Uint8Array(W0*H0),sd=new Int32Array(W0*H0),mx=Math.min(250,Math.max(6,Math.round(Math.max(W0,H0)*.06)));let qh=0,qt=0;
    const dark=o=>e[o+3]>60&&Math.max(e[o],e[o+1],e[o+2])<150&&e[o]*.3+e[o+1]*.59+e[o+2]*.11<96;for(let y=0;y<H0;y++)for(let x=0;x<W0;x++){const i=y*W0+x;if(e[i*4+3]<=60)continue;if(x===0||y===0||x===W0-1||y===H0-1||e[i*4-1]<=60||e[i*4+7]<=60||e[(i-W0)*4+3]<=60||e[(i+W0)*4+3]<=60){dp[i]=1;sd[i]=i;q[qt++]=i}}
    const edge=qt;let n1=0;for(let j=0;j<edge;j++)if(dark(q[j]*4))n1++;
    /* лише коли край справді обведений темним; чорний кіт лишається чорним, бо довкола нього інших кольорів немає */
    if(n1>edge*.3){const cnt=new Int32Array(mx+3);while(qh<qt){const i=q[qh++],o=i*4;if(!dark(o))continue;cnt[dp[i]]++;if(dp[i]<mx){const X=i%W0,Y=(i-X)/W0,sx=sd[i]%W0,sy=(sd[i]-sx)/W0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const A=X+u,B=Y+v,a=B*W0+A;if(A>=0&&B>=0&&A<W0&&B<H0&&!dp[a]&&dark(a*4)){dp[a]=Math.min(250,1+Math.round(Math.hypot(A-sx,B-sy)));sd[a]=sd[i];q[qt++]=a}}}}
      /* товщина контуру: доки темного на цій глибині багато. Лінії, що йдуть углиб (шия, пояс, вуха), лишаються цілими */
      let th=1;while(th<mx&&cnt[th+1]>cnt[1]*.42)th++;th+=1;const put=(o,f)=>{for(let c=0;c<3;c++)e[o+c]=b[o+c]*(1-.13*f)},soft=[];
      for(let j=0;j<qt;j++){const i=q[j],o=i*4;if(dp[i]<=th&&e[o+3]>60&&(dark(o)||dp[i]<3)){put(o,dp[i]/th);sd[i]=-1;soft.push(i)}}
      /* напівтемна облямівка між контуром і фарбою */
      for(let r=0,p=0;r<2;r++){const E=soft.length;for(;p<E;p++)for(const a of[soft[p]-1,soft[p]+1,soft[p]-W0,soft[p]+W0]){if(a<0||a>=W0*H0||sd[a]===-1||e[a*4+3]<=60)continue;const o=a*4,L=e[o]*.3+e[o+1]*.59+e[o+2]*.11,M=b[o]*.3+b[o+1]*.59+b[o+2]*.11;if(L<M*.86&&(!dark(o)||dp[a]<=th+2)){put(o,1);sd[a]=-1;soft.push(a)}}}}
    /* край малюнка змішаний з папером — беремо колір трохи глибше; тонкі волоски лишають свій */
    {const N0=W0*H0,d0=Math.max(2,Math.max(W0,H0)/170),op=new Uint8Array(N0),out=new Uint8Array(N0),t=new Uint8ClampedArray(e);for(let i=0;i<N0;i++){op[i]=e[i*4+3]>200;out[i]=!op[i]}
      const near=spread(t,W0,H0,out,d0+1.5),core=new Uint8Array(N0);for(let i=0;i<N0;i++)if(op[i]){const j=near[i],x=i%W0;core[i]=j<0||Math.hypot(x-j%W0,(i-x)/W0-Math.floor(j/W0))>d0}
      const got=spread(e,W0,H0,core,d0*2.2);for(let i=0;i<N0;i++)core[i]=got[i]>=0||op[i];spread(e,W0,H0,core)}
    fx.putImageData(g,0,0)}
  const tex=mkc(W0*2,H0),tx=tex.getContext("2d");tx.drawImage(fr,0,0);tx.drawImage(back,W0,0);
  /* uv: перед і бік — ліва половина, спина — права */
  const uv=new Float32Array(m.uv);for(let i=0;i<uv.length;i+=2)uv[i]=uv[i]*.5+(i/2>=m.nv&&i/2<m.nv*2?.5:0);return Object.assign({},m,{uv,tex,w,h})}
/* м'які нормалі героя: спільні на шві перед—бік—спина й трохи розмиті, щоб край не був «драбинкою» */
function heroNormals(m,pos){const P=pos||m.pos,nv=m.nv,I=m.idx,weld=N=>{for(let j=0;j<m.bl.length;j++){const v=m.bl[j],a=nv*2+j*3;for(const[p,q]of[[v,a],[v+nv,a+2]])for(let i=0;i<3;i++){const s=N[p*3+i]+N[q*3+i];N[p*3+i]=N[q*3+i]=s}}};let N=normals(P,I);weld(N);
  for(let k=0;k<4;k++){const T=new Float32Array(N);for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;for(let i=0;i<3;i++){const s=(N[a+i]+N[b+i]+N[c+i])*.35;T[a+i]+=s;T[b+i]+=s;T[c+i]+=s}}weld(T);for(let i=0;i<T.length;i+=3){const l=Math.hypot(T[i],T[i+1],T[i+2])||1;T[i]/=l;T[i+1]/=l;T[i+2]/=l}N=T}return N}
/* нормалі для сітки (потрібні для GLB) */
function normals(P,I){const N=new Float32Array(P.length);for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;
  const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const o of[a,b,c]){N[o]+=nx;N[o+1]+=ny;N[o+2]+=nz}}
  for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N}
/* мінімальний запис GLB: одна сітка з текстурою PNG */
function glb(m,png,name){const Nn=normals(m.pos,m.idx),parts=[],views=[];let off=0;
  const push=(arr,target)=>{const b=new Uint8Array(arr.buffer,arr.byteOffset,arr.byteLength);views.push({buffer:0,byteOffset:off,byteLength:b.length,...(target?{target}:{})});parts.push(b);off+=b.length;const pad=(4-off%4)%4;if(pad){parts.push(new Uint8Array(pad));off+=pad}return views.length-1};
  const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<m.pos.length;i+=3)for(let j=0;j<3;j++){mn[j]=Math.min(mn[j],m.pos[i+j]);mx[j]=Math.max(mx[j],m.pos[i+j])}
  const vp=push(m.pos,34962),vn=push(m.nrm||Nn,34962),vu=push(m.uv,34962),vi=push(m.idx,34963),vimg=push(png),vc=m.col?push(m.col,34962):-1;
  /* m.parts: [{start,count,name,metal,rough,glow:[r,g,b],alpha}] — частини з різним матеріалом; m.col — колір вершин */
  const parts2=m.parts&&m.parts.length?m.parts:[{start:0,count:m.idx.length}],attr=Object.assign({POSITION:0,NORMAL:1,TEXCOORD_0:2},m.col?{COLOR_0:3}:{}),a0=m.col?4:3;
  const n=m.pos.length/3,json={asset:{version:"2.0",generator:"Барвинка · urokinfo.com.ua"},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:name||"Герой"}],
    meshes:[{name:name||"Герой",primitives:parts2.map((q,i)=>({attributes:attr,indices:a0+i,material:i}))}],
    materials:parts2.map(q=>Object.assign({name:q.name||"Фарба",pbrMetallicRoughness:Object.assign({baseColorTexture:{index:0},metallicFactor:q.metal||0,roughnessFactor:q.rough==null?.65:q.rough},q.alpha?{baseColorFactor:[1,1,1,q.alpha]}:{})},q.alpha?{alphaMode:"BLEND"}:{alphaMode:"MASK",alphaCutoff:.5},q.glow?{emissiveFactor:q.glow}:{})),
    textures:[{sampler:0,source:0}],samplers:[{magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}],images:[{bufferView:vimg,mimeType:"image/png"}],
    accessors:[{bufferView:vp,componentType:5126,count:n,type:"VEC3",min:mn,max:mx},{bufferView:vn,componentType:5126,count:n,type:"VEC3"},{bufferView:vu,componentType:5126,count:n,type:"VEC2"},...(m.col?[{bufferView:vc,componentType:5126,count:n,type:"VEC3"}]:[]),...parts2.map(q=>({bufferView:vi,byteOffset:q.start*4,componentType:5125,count:q.count,type:"SCALAR"}))],
    bufferViews:views,buffers:[{byteLength:off}]};
  let js=new TextEncoder().encode(JSON.stringify(json));const jp=(4-js.length%4)%4;if(jp){const t=new Uint8Array(js.length+jp);t.set(js);t.fill(32,js.length);js=t}
  const total=12+8+js.length+8+off,out=new Uint8Array(total),dv=new DataView(out.buffer);
  dv.setUint32(0,0x46546C67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);dv.setUint32(12,js.length,true);dv.setUint32(16,0x4E4F534A,true);out.set(js,20);
  let p=20+js.length;dv.setUint32(p,off,true);dv.setUint32(p+4,0x004E4942,true);p+=8;for(const b of parts){out.set(b,p);p+=b.length}return out}

const api={poles,neighbours,numberPlan,NUM_PAL,inflate,heroMesh,heroNormals,partLines,normals,glb,rng,hash2,noise,fbm,hex2rgb,rgb2hex,rgb2hsl,hsl2rgb,mix,analyze,seal,PAINTS,PAINT_ORDER,fillRegion,regionMask,toLineAlpha};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.BVCore=api;
})(typeof window!=="undefined"?window:globalThis);
