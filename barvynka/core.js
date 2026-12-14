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
function toLineAlpha(rgba,W,H,mode,detail){const N=W*H,lum=new Float32Array(N);
  for(let i=0,k=0;i<N;i++,k+=4){const a=rgba[k+3]/255;lum[i]=(rgba[k]*.299+rgba[k+1]*.587+rgba[k+2]*.114)*a+255*(1-a)}
  const out=new Uint8Array(N);
  if(mode!=="photo"){for(let i=0;i<N;i++){const v=255-lum[i];out[i]=v<60?0:v>170?255:Math.round((v-60)/110*255)}return out}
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

const api={rng,hash2,noise,fbm,hex2rgb,rgb2hex,rgb2hsl,hsl2rgb,mix,analyze,PAINTS,PAINT_ORDER,fillRegion,regionMask,toLineAlpha};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.BVCore=api;
})(typeof window!=="undefined"?window:globalThis);
