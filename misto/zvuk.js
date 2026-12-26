/* 🔊 Звук міста: вулиця, звуки споруд, кроки й мелодія. Усе створює цей код (Web Audio): сторонніх файлів і ліцензій немає.
   Вантажиться лише після дотику до 🔊 (zvuk-ui.js). Кожен звук рахуємо один раз наперед і далі програємо готовим, тож слабкий ПК не навантажується.
   LIB — звуки (e, n — у списку для учня; без n — службові), CITY — що чути в кожному місті, SONG — мелодії. */

const RT=22050,rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- цеглинки звуку: o — контекст, x — куди, t — коли ---------- */
let NB=null;const noise=o=>{if(!NB||NB.sampleRate!==o.sampleRate){NB=o.createBuffer(1,o.sampleRate*3,o.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB};
const env=(o,x,t,d,g,a=.005)=>{const v=o.createGain();v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0004,t+Math.max(a+.01,d));v.connect(x);return v};
const flt=(o,x,type,f,q=.7)=>{const v=o.createBiquadFilter();v.type=type;v.frequency.value=f;v.Q.value=q;v.connect(x);return v};
const tone=(o,x,t,f0,f1,d,g,type="sine",a=.005)=>{const s=o.createOscillator();s.type=type;s.frequency.setValueAtTime(f0,t);if(f1!==f0)s.frequency.exponentialRampToValueAtTime(f1,t+d);s.connect(env(o,x,t,d,g,a));s.start(t);s.stop(t+d+.03)};
const hiss=(o,x,t,d,type,f0,f1,q,g,a=.005)=>{const s=o.createBufferSource();s.buffer=noise(o);s.loop=true;const v=flt(o,env(o,x,t,d,g,a),type,f0,q);if(f1!==f0)v.frequency.exponentialRampToValueAtTime(f1,t+d);s.connect(v);s.start(t,Math.random()*2);s.stop(t+d+.03)};
/* рівний шум із повільними хвилями гучності: море, вітер, гомін */
const wash=(o,x,D,type,f,q,g,W)=>{const s=o.createBufferSource();s.buffer=noise(o);s.loop=true;const v=o.createGain();v.gain.setValueAtTime(g*W[0],0);W.forEach((w,i)=>v.gain.linearRampToValueAtTime(g*w,D*i/(W.length-1)));s.connect(flt(o,v,type,f,q));v.connect(x);s.start(0);s.stop(D)};
const ding=(o,x,t,f,d,g)=>[[1,1],[2.01,.5],[2.99,.28],[4.2,.14]].forEach(([k,w])=>tone(o,x,t,f*k,f*k,d/Math.sqrt(k),g*w));
export const LIB={
 bird:{e:"🐦",n:"Пташка",d:1.9,f(o,x){[[0,3300,4300],[.13,3500,4500],[.26,3300,4200],[.62,4300,3100],[.78,4300,3100],[.94,4300,3000],[1.3,2900,3900],[1.42,3900,2700]].forEach(([t,a,b])=>tone(o,x,t,a,b,.1,.3,"sine",.015))}},
 bell:{e:"🔔",n:"Дзвіночок",d:2.6,f(o,x){ding(o,x,0,1047,1.6,.24);ding(o,x,.45,1319,1.6,.2);ding(o,x,.9,1568,1.7,.2)}},
 water:{e:"💧",n:"Струмок",d:4,loop:1,f(o,x,D){wash(o,x,D,"bandpass",900,.5,.1,[.8,1,.7,1,.8]);for(let t=.05;t<D-.2;t+=rnd(.05,.12)){const f=rnd(420,1300);tone(o,x,t,f,f*rnd(1.3,1.9),rnd(.05,.12),rnd(.05,.14),"sine",.01)}}},
 rain:{e:"🌧️",n:"Дощ",d:4,loop:1,f(o,x,D){wash(o,x,D,"highpass",1800,.4,.09,[1,.8,1,.9,1]);for(let t=0;t<D-.1;t+=rnd(.02,.07))hiss(o,x,t,.03,"bandpass",rnd(1500,5000),1500,5,rnd(.05,.25))}},
 wind:{e:"🍃",n:"Вітер",d:4.4,f(o,x,D){hiss(o,x,0,D,"bandpass",260,620,1.4,.5,1.7);hiss(o,x,.9,3.2,"bandpass",900,1700,1.2,.16,1.3)}},
 horn:{e:"🚢",n:"Гудок корабля",d:3,f(o,x){const v=flt(o,x,"lowpass",620,.8);[[0,1.1],[1.4,1.5]].forEach(([t,d])=>[110,138.6,165].forEach(f=>{tone(o,v,t,f,f*.985,d,.17,"sawtooth",.12);tone(o,v,t,f*1.004,f*.99,d,.1,"sawtooth",.12)}))}},
 train:{e:"🚂",n:"Потяг",d:3.4,f(o,x){for(let i=0;i<10;i++)hiss(o,x,.1+i*.31-i*i*.005,.2,"bandpass",i%2?700:480,260,1.1,.55,.01);[587,740,880].forEach(f=>tone(o,x,1.1,f*.97,f,1,.09,"triangle",.09))}},
 robot:{e:"🤖",n:"Робот",d:1.8,f(o,x){const v=flt(o,x,"lowpass",2600);[[0,520,780],[.17,780,620],[.34,980,1240],[.62,440,440],[.76,660,660],[.9,1320,700],[1.2,700,1400]].forEach(([t,a,b])=>tone(o,v,t,a,b,.13,.17,"square",.008))}},
 ball:{e:"🏀",n:"М'яч",d:2.5,f(o,x){let t=0,g=.8,s=.46;for(let i=0;i<8;i++){tone(o,x,t,170,72,.16,g);hiss(o,x,t,.04,"bandpass",900,500,1,g*.5);t+=s;s*=.8;g*=.78}}},
 clap:{e:"👏",n:"Оплески",d:3,f(o,x,D){for(let i=0;i<130;i++){const t=rnd(.02,D-.25),u=Math.sin(Math.PI*Math.min(1,t/D+.12));hiss(o,x,t,.045,"bandpass",rnd(900,2100),900,1.6,.34*u,.002)}}},
 drum:{e:"🥁",n:"Барабан",d:2.2,f(o,x){const q=.24;[0,3,4,6].forEach(i=>tone(o,x,i*q,150,50,.24,.8));[2,6].forEach(i=>hiss(o,x,i*q,.13,"highpass",1500,1500,.7,.32));for(let i=0;i<8;i++)hiss(o,x,i*q,.035,"highpass",6500,6500,.7,.14)}},
 box:{e:"🎶",n:"Музична скринька",d:3.6,f(o,x){[72,76,79,84,83,79,76,79,81,77,72].forEach((m,i)=>{const f=440*2**((m-69)/12);tone(o,x,i*.24,f,f,.9,.24);tone(o,x,i*.24,f*3,f*3,.3,.06)})}},
 radio:{e:"📡",n:"Сигнали",d:2.2,f(o,x,D){wash(o,x,D,"bandpass",2400,2,.02,[0,1,1,0]);[0,.12,.24,.5,.8,1.1,1.36,1.48,1.6].forEach((t,i)=>tone(o,x,t,i>2&&i<6?880:1175,i>2&&i<6?880:1175,i>2&&i<6?.2:.08,.18,"sine",.008))}},
 space:{e:"🛸",n:"Космос",d:3.6,f(o,x){tone(o,x,0,330,880,1.5,.2,"sine",.4);tone(o,x,1.2,880,392,1.9,.2,"sine",.3);tone(o,x,0,165,196,3.3,.16,"triangle",.8);[.5,1.4,2.2].forEach(t=>tone(o,x,t,2093,2637,.4,.05))}},
 keys:{e:"⌨️",n:"Клавіатура",d:1.9,f(o,x){let t=.02;while(t<1.7){hiss(o,x,t,.028,"bandpass",rnd(1700,3200),1500,2.2,rnd(.4,.7),.001);tone(o,x,t,rnd(210,290),150,.03,.18);t+=rnd(.07,.2)}}},
 gears:{e:"⚙️",n:"Механізм",d:2.4,f(o,x){for(let i=0;i<16;i++){hiss(o,x,i*.145,.03,"bandpass",i%2?2100:1500,1300,5,.7,.001);if(i%4===0)tone(o,x,i*.145,120,90,.12,.3,"triangle")}}},
 print:{e:"🖨️",n:"Друк",d:2.7,f(o,x){for(let i=0;i<4;i++){hiss(o,x,i*.62,.42,"bandpass",800,1900,2.4,.34,.05);tone(o,x,i*.62+.44,150,110,.08,.4,"triangle");hiss(o,x,i*.62+.44,.05,"bandpass",1300,900,1,.4)}}},
 cup:{e:"☕",n:"Чашки",d:2.2,f(o,x){[[0,2350],[.09,2900],[.7,2100],[1.15,3150],[1.24,2600]].forEach(([t,f])=>{tone(o,x,t,f,f,.4,.17);tone(o,x,t,f*2.42,f*2.42,.16,.06)})}},
 photo:{e:"📸",n:"Фотоапарат",d:1.3,f(o,x){[0,.62].forEach(t=>{hiss(o,x,t,.04,"bandpass",2600,1500,1.4,.8,.001);hiss(o,x,t+.09,.07,"bandpass",1500,900,1.4,.6,.001);tone(o,x,t+.16,900,1300,.14,.05)})}},
 /* службові: далекі звуки вулиці, кроки */
 gull:{d:1.8,f(o,x){[[0,1500,1050,.34],[.42,1650,1000,.36],[.86,1700,900,.5]].forEach(([t,a,b,d])=>{tone(o,x,t,a,b,d,.17,"triangle",.04);tone(o,x,t,a*2,b*2,d,.05,"sine",.04)})}},
 car:{d:4.6,f(o,x,D){hiss(o,x,0,D,"lowpass",240,700,.6,.55,2.2);hiss(o,x,1.2,2.6,"bandpass",800,420,.8,.12,1)}},
 bike:{d:1.1,f(o,x){for(let i=0;i<9;i++)ding(o,x,i*.045+(i>4?.18:0),2350,.35,.07)}},
 talk:{d:3.4,f(o,x){for(let t=.05,i=0;t<3;i++){const f=rnd(260,430),d=rnd(.09,.2);hiss(o,x,t,d,"bandpass",f*2.2,f*rnd(1.5,3),4,.42,.03);tone(o,x,t,f*.5,f*rnd(.42,.56),d,.12,"triangle",.03);t+=d+(i%5===4?rnd(.25,.5):.02)}}},
 whistle:{d:.9,f(o,x){[0,.3].forEach((t,i)=>{for(let q=0;q<(i?9:5);q++)tone(o,x,t+q*.045,2900,3080,.05,.13,"sine",.008)})}},
 whoosh:{d:3,f(o,x){hiss(o,x,0,2.9,"bandpass",300,1500,1.6,.4,1.4)}},
 leaf:{d:1.6,f(o,x){for(let i=0;i<34;i++)hiss(o,x,rnd(0,1.4),.04,"bandpass",rnd(2600,6000),2600,2,rnd(.06,.22),.004)}},
 step:{d:.2,f(o,x){hiss(o,x,0,.075,"lowpass",950,380,.7,.7,.004);hiss(o,x,.05,.08,"bandpass",2300,1500,.9,.12,.01)}},
 stepw:{d:.2,f(o,x){tone(o,x,0,165,90,.09,.5);hiss(o,x,0,.04,"bandpass",900,500,1,.35,.002)}}
};
/* bed(o,лівий/правий вихід,D) — рівне тло; far — далекі звуки [що, пауза від, до, гучність]; mid — що чути біля площі */
export const CITY={
 5:{bed(o,x,D){wash(o,x,D,"lowpass",420,.5,.3,[.35,.6,1,.5,.35,.75,.95,.45,.35]);wash(o,x,D,"bandpass",1500,.5,.05,[.1,.5,1,.3,.1,.6,.9,.2,.1])},far:[["gull",6,13,.3],["car",11,22,.3],["bike",14,28,.16],["talk",9,18,.14]],mid:null},
 6:{bed(o,x,D){wash(o,x,D,"bandpass",520,.4,.14,[.5,.8,1,.7,.5,.9,.7,.5]);wash(o,x,D,"highpass",3500,.4,.018,[.4,1,.6,.9,.4])},far:[["bird",3,8,.3],["leaf",7,15,.2],["car",20,38,.2],["talk",13,26,.12]],mid:"water"},
 7:{bed(o,x,D){[82.5,110,165.4].forEach((f,i)=>{const s=o.createOscillator(),g=o.createGain();s.frequency.value=Math.round(f*D)/D;g.gain.value=[.13,.11,.05][i];s.connect(g);g.connect(x);s.start(0);s.stop(D)});wash(o,x,D,"lowpass",300,.5,.12,[.6,1,.7,.9,.6])},far:[["whoosh",8,17,.24],["radio",10,20,.12],["robot",13,26,.1]],mid:"water"},
 8:{bed(o,x,D){wash(o,x,D,"bandpass",430,.7,.22,[.6,.9,.7,1,.8,.65,.95,.6]);wash(o,x,D,"bandpass",950,.9,.07,[.4,1,.5,.9,.3,1,.4])},far:[["whistle",9,18,.22],["ball",7,15,.26],["clap",13,26,.16],["car",15,30,.24]],mid:null},
 9:{bed(o,x,D){wash(o,x,D,"bandpass",360,.6,.17,[.7,1,.8,.6,.9,1,.7]);wash(o,x,D,"lowpass",240,.5,.14,[.6,1,.7,.9,.6])},far:[["talk",5,11,.22],["car",9,19,.32],["leaf",6,14,.24],["bike",12,25,.16],["cup",9,18,.12]],mid:"cup"}
};
/* мелодії: власні. p — акорди (ступені ладу) для частин А і Б, m — мотив [вісімка, висота в пентатоніці], v — чим грає */
export const SONG={
 5:{q:84,k:60,v:"box",a:[0,4,5,3],b:[3,0,1,4],m:[[0,4],[3,5],[4,7],[6,5]],w:[[0,7],[2,5],[4,4],[7,2]]},
 6:{q:76,k:55,v:"kal",a:[0,3,0,4],b:[5,3,0,4],m:[[0,5],[2,7],[4,8],[5,7],[6,5]],w:[[0,8],[3,7],[6,4]]},
 7:{q:66,k:57,v:"glass",minor:1,a:[0,5,2,6],b:[3,0,5,6],m:[[0,7],[4,9],[6,8]],w:[[0,5],[3,7],[6,4]]},
 8:{q:92,k:58,v:"kal",beat:1,a:[0,3,4,3],b:[5,3,0,4],m:[[0,5],[1,5],[3,7],[6,8]],w:[[0,8],[2,7],[3,5],[6,4]]},
 9:{q:72,k:53,v:"ep",beat:1,sev:1,a:[0,5,1,4],b:[3,2,1,4],m:[[0,7],[3,8],[4,7],[7,5]],w:[[1,5],[3,7],[4,8],[6,4]]}
};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],PMAJ=[0,2,4,7,9],PMIN=[0,3,5,7,10],hz=m=>440*2**((m-69)/12);
const VOICE={kal(o,x,t,f,g){tone(o,x,t,f,f,1.1,g);tone(o,x,t,f*2.98,f*2.98,.16,g*.25)},box(o,x,t,f,g){tone(o,x,t,f*2,f*2,1.3,g*.7);tone(o,x,t,f*4,f*4,.6,g*.16)},glass(o,x,t,f,g){tone(o,x,t,f,f,2.4,g*.9,"sine",.05);tone(o,x,t,f*2.003,f*2.003,1.6,g*.3,"sine",.03)},ep(o,x,t,f,g){tone(o,x,t,f,f,1.7,g);tone(o,x,t,f*2,f*2,.7,g*.3);tone(o,x,t,f*6,f*6,.07,g*.1)}};
/* 16 тактів ААБА; хвіст останніх нот накладаємо на початок, тож стику не чути */
function song(o,k,D){const S=SONG[k],T=60/S.q,SC=S.minor?MIN:MAJ,PN=S.minor?PMIN:PMAJ,V=VOICE[S.v],out=o.createGain();out.connect(o.destination);
 const dl=o.createDelay(1.5),fb=o.createGain(),wet=o.createGain();dl.delayTime.value=T*.75;fb.gain.value=.3;wet.gain.value=.28;dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(out);const mel=o.createGain();mel.connect(out);mel.connect(dl);const pad=flt(o,out,"lowpass",850,.5);
 const deg=d=>S.k+SC[d%7]+12*Math.floor(d/7),pn=n=>S.k+PN[n%5]+12*Math.floor(n/5);
 const parts=[S.a,S.a,S.b,S.a];parts.forEach((P,n)=>P.forEach((c,i)=>{const t0=(n*4+i)*4*T,ch=[0,2,4,...(S.sev?[6]:[])].map(q=>deg(c+q)),low=ch.map(m=>m>S.k+11?m-12:m);
  low.forEach(m=>{[1,1.004].forEach(e=>{const s=o.createOscillator(),g=o.createGain();s.type="triangle";s.frequency.value=hz(m)*e;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.032,t0+1);g.gain.setValueAtTime(.032,t0+4*T-.4);g.gain.linearRampToValueAtTime(0,t0+4*T+.9);s.connect(g);g.connect(pad);s.start(t0);s.stop(t0+4*T+1)})});
  const bs=hz(deg(c)-(deg(c)>S.k+5?24:12));tone(o,out,t0,bs,bs,1.5*T,.17,"sine",.02);tone(o,out,t0+2.5*T,bs,bs,1.1*T,.1,"sine",.02);
  /* мотив: сильна доля — найближча нота акорду; у четвертому такті дихаємо довгою нотою */
  const M=i===3?[[0,n===2?7:5]]:(n===2?S.w:S.m),up=i===1?1:i===2?-1:0;M.forEach(([e,h],z)=>{let m=pn(h+up);const C=[];ch.forEach(q=>C.push(q,q+12,q+24));/* слабка доля теж не треться об акорд на пів тону */if(e%4===0||i===3||C.some(q=>Math.abs(q-m)%12===1||Math.abs(q-m)%12===11)){m=C.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a)}V(o,mel,t0+e*T/2+(z%2?.012:0),hz(m),.15*(e%4===0?1:.8))});
  if(S.beat)for(let e=0;e<8;e++)hiss(o,out,t0+e*T/2+(e%2?T*.06:0),.05,"highpass",6000,6000,.6,e%4===2?.05:.022,.004)}));return D}
const songLen=k=>16*4*60/SONG[k].q;
/* ---------- наперед пораховані звуки ---------- */
const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
const render=(ch,D,f)=>new Promise((r,j)=>{let o;try{o=new OAC(ch,Math.ceil(D*RT),RT)}catch(e){o=new OAC(ch,Math.ceil(D*44100),44100)}f(o);o.oncomplete=e=>r(e.renderedBuffer);const q=o.startRendering();if(q&&q.catch)q.catch(j)});
/* кінець m секунд підмішуємо до початку — безшовна петля довжиною D */
const seam=(b,D,x)=>{const n=Math.round(D*b.sampleRate),m=Math.min(b.length-n,Math.round(x*b.sampleRate)),c=new AudioBuffer({length:n,numberOfChannels:b.numberOfChannels,sampleRate:b.sampleRate});for(let q=0;q<b.numberOfChannels;q++){const a=b.getChannelData(q),d=c.getChannelData(q);d.set(a.subarray(0,n));for(let i=0;i<m;i++)d[i]+=a[n+i]}return c};
const cross=(b,D,x)=>{for(let q=0;q<b.numberOfChannels;q++){const a=b.getChannelData(q),n=Math.round(D*b.sampleRate),m=b.length-n;for(let i=0;i<m;i++){const u=i/m;a[i]*=Math.sin(u*Math.PI/2);a[n+i]*=Math.cos(u*Math.PI/2)}}return seam(b,D,x)};
const peak=b=>{let m=0;for(let q=0;q<b.numberOfChannels;q++){const d=b.getChannelData(q);for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m)m=v}}return m};
const norm=(b,to)=>{const m=peak(b);if(m>1e-4)for(let q=0;q<b.numberOfChannels;q++){const d=b.getChannelData(q);for(let i=0;i<d.length;i++)d[i]*=to/m}return b};
const BUF={};export const sound=k=>BUF[k]=BUF[k]||(L=>render(1,L.loop?L.d+.5:L.d,o=>L.f(o,o.destination,L.loop?L.d+.5:L.d)).then(b=>norm(L.loop?cross(b,L.d,.5):b,.8)))(LIB[k]);
export const bedOf=k=>render(2,9,o=>{const m=o.createChannelMerger(2);m.connect(o.destination);[0,1].forEach(c=>{const g=o.createGain();g.connect(m,0,c);CITY[k].bed(o,g,9)})}).then(b=>norm(cross(b,8,1),.5));
export const songOf=k=>{const D=songLen(k);return render(2,D+3,o=>song(o,k,D)).then(b=>norm(seam(b,D,3),.7))};
/* запис учня: обрізаємо тишу, вирівнюємо гучність */
export async function clip(ctx,blob){const a=await blob.arrayBuffer(),b=await new Promise((r,j)=>{const q=ctx.decodeAudioData(a,r,j);q&&q.catch&&q.catch(j)}),d=b.getChannelData(0),m=peak(b);if(m<.012)return null;const th=m*.06;let s=0,e=d.length-1;while(s<e&&Math.abs(d[s])<th)s++;while(e>s&&Math.abs(d[e])<th)e--;const sr=b.sampleRate;s=Math.max(0,s-sr*.04|0);e=Math.min(d.length,e+sr*.12|0,s+sr*4.2|0);const c=ctx.createBuffer(1,Math.max(1,e-s),sr);c.getChannelData(0).set(d.subarray(s,e));const o=c.getChannelData(0),f=Math.min(400,o.length/2|0);for(let i=0;i<f;i++){o[i]*=i/f;o[o.length-1-i]*=i/f}return norm(c,.8)}

/* ---------- гра: c={ctx,k,key(i),own(i),pos,built(i),where()} ---------- */
export function start(c){const x=c.ctx,k=c.k,CT=CITY[k],out=x.createGain(),cm=x.createDynamicsCompressor(),an=x.createAnalyser(),st=x.createGain(),dim=x.createBiquadFilter(),mu=x.createGain(),hp=x.createGain();
 out.gain.value=0;st.gain.value=mu.gain.value=0;dim.type="lowpass";dim.frequency.value=15000;st.connect(dim);dim.connect(out);mu.connect(out);hp.connect(out);out.connect(cm);cm.connect(an);an.connect(x.destination);an.fftSize=2048;
 const to=(p,v,s=.4)=>{const t=x.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,s/3)};
 let on=false,S={s:0,m:0},T=null,bed=null,bedG=null,mid=null,midG=null,msc=null,last=null,walked=0,foot=0,hush=0;const next=[],far=CT.far.map(q=>rnd(1,q[2]*.6));let idle=2;
 const play=(b,g,pan=0,bus=st,rate=1)=>{const s=x.createBufferSource(),v=x.createGain();s.buffer=b;s.playbackRate.value=rate;v.gain.value=g;s.connect(v);if(x.createStereoPanner){const p=x.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));v.connect(p);p.connect(bus)}else v.connect(bus);s.start();return s};
 const loop=(b,bus)=>{const s=x.createBufferSource(),v=x.createGain();v.gain.value=0;s.buffer=b;s.loop=true;s.connect(v);v.connect(bus);s.start();return[s,v]};
 const buf=i=>Promise.resolve(c.own(i)).catch(()=>null).then(b=>b||sound(c.key(i)));
 async function street(){if(!bed){bed=1;const b=await bedOf(k);[bed,bedG]=loop(b,st);if(CT.mid&&LIB[CT.mid].loop){const w=await sound(CT.mid);[mid,midG]=loop(w,st)}}}
 async function music(){if(!msc){msc=1;const b=await songOf(k);msc=x.createBufferSource();msc.buffer=b;msc.loop=true;msc.connect(mu);msc.start()}}
 function tick(){if(!on||x.state!=="running")return;const L=c.where(),t=x.currentTime,room=!!L.room,P=c.pos;
  if(!S.s)return;to(dim.frequency,room?420:15000,.5);if(bedG)to(bedG.gain,room?.24:L.walk?.4:.27,.8);
  const dc=Math.hypot(L.x,L.z);if(midG)to(midG.gain,L.walk&&!room?.42*Math.max(0,1-dc/8)**1.6:L.walk?0:.05,.4);
  if(L.walk){if(last){const d=Math.hypot(L.x-last[0],L.z-last[1]);if(d<2){walked+=d;if(walked>1.45){walked=0;foot^=1;sound(room?"stepw":"step").then(b=>on&&S.s&&play(b,.3,foot?.12:-.12,room?hp:st,rnd(.92,1.08)))}}}last=[L.x,L.z]}else last=null;
  if(room||t<hush)return;const rx=Math.cos(L.yaw||0),rz=-Math.sin(L.yaw||0);
  if(L.walk)P.forEach((p,i)=>{if(!c.built(i))return;const dx=p.x-L.x,dz=p.z-L.z,d=Math.hypot(dx,dz)||1,g=Math.max(0,1-(d-2.5)/8);if(g<=.04||(next[i]||0)>t)return;next[i]=t+60;buf(i).then(b=>{next[i]=x.currentTime+b.duration+rnd(1,3.2);on&&S.s&&play(b,.8*Math.min(1,g)**1.5,(dx*rx+dz*rz)/d*.75)})});
  else if(t>idle){const A=P.map((_,i)=>i).filter(i=>c.built(i)),i=L.sel!=null&&c.built(L.sel)?L.sel:A[Math.random()*A.length|0];idle=t+60;if(i==null)idle=t+5;else buf(i).then(b=>{idle=x.currentTime+b.duration+rnd(2,L.sel!=null?4:6);on&&S.s&&play(b,L.sel!=null?.45:.22,L.sel!=null?0:Math.max(-.7,Math.min(.7,P[i].x/14)))})}
  CT.far.forEach(([q,a,b,g],n)=>{if(far[n]>0&&(far[n]-=.15)>0)return;far[n]=rnd(a,b);sound(q).then(z=>on&&S.s&&play(z,g*(L.walk?1:.7)*rnd(.7,1),rnd(-.9,.9),st,rnd(.94,1.07)))})}
 const A={LIB,set(s){S={s:s.s?1:0,m:s.m?1:0};to(st.gain,S.s?1:0);to(mu.gain,S.m?.34:0,1.2);if(on){S.s&&street();S.m&&music()}},
  on(){on=true;const p=x.resume();to(out.gain,.85,.6);A.set(S);clearInterval(T);T=setInterval(tick,150);return p},
  off(){on=false;to(out.gain,0,.25);clearInterval(T);setTimeout(()=>{if(!on)x.suspend()},420)},
  /* послухати звук окремо: решта на мить стихає */
  hear(i){const t=x.currentTime;hush=t+3;return buf(i).then(b=>play(b,.8,0,hp))},hearBuf:b=>play(b,.85,0,hp),
  /* під час запису мовчимо, щоб мелодія не потрапила в мікрофон */
  quiet(q){to(out.gain,q?0:.85,.12)},
  level(){const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.sqrt(s/d.length)},get running(){return on&&x.state==="running"}};
 return A}
