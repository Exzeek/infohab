/* 🔧 ЗалізоЛаб · майстерня: термопаста, кабелі й поломки, які лагодять руками.
   Набори kabeli (5 кл.), svc2 (5 кл.), svc3 (8 кл.). Сцена — власний SVG, без WebGL, тож іде й на слабких ПК.
   Керування: торкнись речі в лотку, потім місця на схемі. Нічого не треба тягти. Стан — R.rem, зберігає каркас (KIT.store). */
window.REMONT=(function(){
"use strict";
const INK="#18202f",NS="http://www.w3.org/2000/svg",RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,350):ms));
/* ---------- звук: тихий, вимикається кнопкою; той самий перемикач, що в майстернях уроків ---------- */
const snd=(()=>{let c=null,o=null,mute=false;try{mute=localStorage.getItem("ms-mute")==="1"}catch(e){}
 const on=()=>{if(mute)return null;try{if(!c){c=new (window.AudioContext||window.webkitAudioContext)();o=c.createGain();o.gain.value=.35;o.connect(c.destination)}if(c.state==="suspended")c.resume();return c}catch(e){return null}};
 const note=(f,d,t,g,f2)=>{const x=on();if(!x)return;const n=x.currentTime,s=x.createOscillator(),v=x.createGain();s.type=t||"sine";s.frequency.setValueAtTime(f,n);if(f2)s.frequency.exponentialRampToValueAtTime(f2,n+d);v.gain.setValueAtTime(g||.2,n);v.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(v);v.connect(o);s.start(n);s.stop(n+d)};
 const hiss=(d,g)=>{const x=on();if(!x)return;const b=x.createBuffer(1,x.sampleRate*d,x.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=x.createBufferSource(),v=x.createGain();s.buffer=b;v.gain.value=g||.15;s.connect(v);v.connect(o);s.start()};
 return{note,hiss,click(){note(1500,.05,"square",.12);setTimeout(()=>note(700,.06,"square",.12),45)},no(){note(190,.16,"sawtooth",.12)},beep(){note(980,.42,"square",.16)},win(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>note(f,.22,"triangle",.22),i*110))},
  get mute(){return mute},toggle(){mute=!mute;try{localStorage.setItem("ms-mute",mute?"1":"0")}catch(e){}return mute}}})();

/* ---------- кабелі й роз'єми ---------- */
const CB={
 atx24:{n:"Головний кабель живлення",s:"Головний, 24",f:"24 контакти у два довгі ряди",c:"#ffd43b",fit:["atx24"],ok:"Плата отримає струм."},
 cpu8:{n:"Кабель живлення процесора",s:"Живлення CPU",f:"8 контактів і напис CPU",c:"#ff922b",fit:["cpu8"],ok:"Процесор отримає власне живлення."},
 gpu8:{n:"Кабель живлення відеокарти",s:"Живлення PCI-E",f:"8 контактів, з них 2 відстібаються, і напис PCI-E",c:"#f783ac",fit:["gpu8"],ok:"Відеокарта отримає власне живлення."},
 satap:{n:"Кабель живлення диска",s:"SATA, широкий",f:"широкий плаский штекер SATA",c:"#ff6b6b",fit:["satap"],ok:"Диск отримає струм."},
 satad:{n:"Кабель даних диска",s:"SATA, вузький",f:"вузький плаский штекер SATA",c:"#4dabf7",fit:["satad"],ok:"Плата бачитиме файли на диску."},
 fan:{n:"Кабель вентилятора кулера",s:"Вентилятор",f:"4 дрібні контакти в один ряд",c:"#63e6be",fit:["fan","sys"],ok:"Плата керуватиме вентилятором."},
 front:{n:"Провід кнопки живлення",s:"Кнопка корпуса",f:"крихітний штекер на 2 контакти",c:"#b197fc",fit:["front"],ok:"Плата почує, що кнопку натиснули."},
 video:{n:"Кабель монітора",s:"Монітор",f:"штекер HDMI зі скошеними кутами",c:"#e9ecef",fit:["vm","vg"],ok:""}};
/* роз'єми: центр, розмір, назва, форма */
const SK={
 atx24:{x:240,y:100,w:16,h:62,n:"Довгий роз'єм живлення плати",f:"24 гнізда у два довгі ряди"},
 cpu8:{x:80,y:44,w:36,h:18,n:"Роз'єм із написом CPU",f:"8 гнізд і напис CPU"},
 fan:{x:166,y:44,w:26,h:11,n:"Роз'єм CPU_FAN",f:"4 тонкі штирі в ряд"},
 sys:{x:150,y:184,w:26,h:11,n:"Роз'єм SYS_FAN",f:"4 тонкі штирі в ряд"},
 satad:{x:240,y:162,w:17,h:26,n:"Порт SATA на платі",f:"вузька плоска щілина"},
 gpu8:{x:212,y:205,w:36,h:16,n:"Роз'єм живлення на відеокарті",f:"8 гнізд і напис PCI-E"},
 satap:{x:246,y:318,w:13,h:34,n:"Широкий роз'єм на диску",f:"широка плоска щілина"},
 front:{x:224,y:262,w:24,h:12,n:"Штирі F_PANEL для кнопки корпуса",f:"кілька дрібних штирів"},
 vm:{x:43,y:92,w:13,h:26,n:"HDMI на материнській платі",f:"гніздо HDMI"},
 vg:{x:43,y:223,w:13,h:26,n:"HDMI на відеокарті",f:"гніздо HDMI"}};
/* де висить вільний штекер */
const RS={atx24:[284,252],cpu8:[286,150],gpu8:[284,202],satap:[212,298],satad:[206,350],fan:[150,160],front:[300,104],video:[17,262]};
const PATH={
 atx24:"M174 308C262 308 294 250 290 180C288 130 274 100 250 100",
 cpu8:"M174 302C286 300 272 170 270 96C268 12 160 22 82 34",
 gpu8:"M174 316C300 316 284 214 256 194C240 182 216 184 212 197",
 satap:"M174 332C204 334 214 318 240 318",
 satad:"M250 344C196 356 300 236 280 186C274 166 262 162 249 162",
 "fan:fan":"M146 66C156 62 160 58 166 50","fan:sys":"M140 148C142 162 150 164 150 178",
 front:"M292 62C318 130 322 262 236 262",
 "video:vm":"M388 160C388 200 336 170 332 300C330 398 330 390 180 391C40 392 14 392 12 300C10 180 8 92 36 92",
 "video:vg":"M388 160C388 200 336 170 332 300C330 398 330 390 180 391C40 392 14 392 12 330C10 270 12 223 36 223"};
const ORG={atx24:[174,308],cpu8:[174,302],gpu8:[174,316],satap:[174,332],satad:[250,344],fan:[140,146],front:[292,62]};
const loosePath=c=>{const r=RS[c];if(c==="video")return"M388 160C388 200 336 170 332 300C330 398 330 390 180 391C60 392 20 392 17 "+(r[1]+8);const o=ORG[c];return`M${o[0]} ${o[1]}Q${(o[0]+r[0])/2+(c==="satad"?-26:14)} ${Math.max(o[1],r[1])+16} ${r[0]} ${r[1]}`};
const pins=(cols,rows,s,g)=>{let o="";for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)o+=`<rect x="${x*(s+g)}" y="${y*(s+g)}" width="${s}" height="${s}" rx=".8"/>`;return o};
/* штекер у своїх координатах, центр 0,0 (для лотка й для сцени) */
function plug(c){const k=CB[c].c,b=(w,h,r)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r||2.5}" fill="${k}" stroke="${INK}" stroke-width="1.6"/>`;
 if(c==="atx24")return b(18,64)+`<g fill="${INK}" transform="translate(-5.7,-29.2)">${pins(2,12,4,.95).replace(/x="4.95"/g,'x="7.4"')}</g>`;
 if(c==="cpu8")return b(38,20)+`<g fill="${INK}" transform="translate(-15,-7)">${pins(4,2,4.6,3.6)}</g><rect x="17" y="-6" width="4" height="12" fill="${INK}"/>`;
 if(c==="gpu8")return b(26,20)+`<g transform="translate(-6,0)"></g><rect x="-20" y="-10" width="9" height="20" rx="2" fill="${k}" stroke="${INK}" stroke-width="1.6"/><g fill="${INK}" transform="translate(-9,-7)">${pins(3,2,4.6,2.6)}</g><g fill="${INK}" transform="translate(-18,-7)">${pins(1,2,4.6,2.6)}</g>`;
 if(c==="satap")return b(15,38)+`<path d="M-1 -14V13H4" fill="none" stroke="${INK}" stroke-width="3.4"/>`;
 if(c==="satad")return b(15,22)+`<path d="M-1 -7V6H4" fill="none" stroke="${INK}" stroke-width="3"/>`;
 if(c==="fan")return b(28,13)+`<g fill="${INK}" transform="translate(-10.4,-1.8)">${pins(4,1,3.6,2.1)}</g>`;
 if(c==="front")return b(17,13)+`<g fill="${INK}" transform="translate(-5.2,-2)">${pins(2,1,4,2.4)}</g>`;
 return`<path d="M-7 -13H4L8 -9V9L4 13H-7Z" fill="${k}" stroke="${INK}" stroke-width="1.6"/><path d="M-1 -7V7" stroke="${INK}" stroke-width="3.4"/>`}
function sock(id){const s=SK[id],lab=(t,x,y,a)=>`<text x="${x}" y="${y}" font-size="8" font-weight="800" fill="#d3f9d8"${a?` text-anchor="${a}"`:' text-anchor="middle"'}>${t}</text>`,o=`<rect x="${s.x-s.w/2}" y="${s.y-s.h/2}" width="${s.w}" height="${s.h}" rx="2" fill="#0d1220" stroke="#e9ecef" stroke-width="1.4"/>`,g=(t,c,r,z,q)=>`<g fill="#adb5bd" transform="translate(${t})">${pins(c,r,z,q)}</g>`;
 if(id==="atx24")return o+`<g fill="#adb5bd" transform="translate(${s.x-5.2},${s.y-28.7})">${pins(2,12,3.8,.95).replace(/x="4.75"/g,'x="6.6"')}</g>`;
 if(id==="cpu8")return o+g(`${s.x-15},${s.y-6.4}`,4,2,4.4,3.6)+lab("CPU",s.x+32,s.y+3);
 if(id==="gpu8")return o+g(`${s.x-15},${s.y-6}`,4,2,4.4,3.6);
 if(id==="fan"||id==="sys")return o+g(`${s.x-10.2},${s.y-1.8}`,4,1,3.6,2.1)+(id==="fan"?lab("CPU_FAN",s.x,s.y-8):lab("SYS_FAN",s.x,s.y+15));
 if(id==="front")return o+g(`${s.x-9},${s.y-1.8}`,4,1,3.4,1.6)+lab("F_PANEL",s.x-15,s.y+3,"end");
 if(id==="satad"||id==="satap")return o+`<path d="M${s.x-1} ${s.y-s.h/2+5}V${s.y+s.h/2-6}H${s.x+4}" fill="none" stroke="#adb5bd" stroke-width="2.4"/>`+(id==="satad"?lab("SATA",s.x-22,s.y+3):"");
 return`<path d="M${s.x+6} ${s.y-12}H${s.x-3}L${s.x-6} ${s.y-9}V${s.y+9}L${s.x-3} ${s.y+12}H${s.x+6}Z" fill="#0d1220" stroke="#e9ecef" stroke-width="1.4"/><path d="M${s.x} ${s.y-6}V${s.y+6}" stroke="#adb5bd" stroke-width="2.6"/>`}

/* ---------- клієнти ---------- */
const FULL={atx24:"atx24",cpu8:"cpu8",satap:"satap",satad:"satad",fan:"fan",front:"front",video:"vm"};
const GP=Object.assign({},FULL,{gpu8:"gpu8",video:"vg"});
const CL={
svc2:[
 {who:"Дідусь Степан",av:{sk:"#f2c6a0",h:"bald",hc:"#ced4da",b:"#5c7cfa",gl:1,br:"#ced4da"},say:"Тисну кнопку, а він мовчить. Жодна лампочка не світиться. Невже згорів?",st:{sw:0},
  why:"вимикач на блоці живлення стояв на 0",did:"перемкнуто на I",tip:"Перед ремонтом перевіряй просте: розетку, шнур і вимикач."},
 {who:"Учителька Ірина",av:{sk:"#f6d3b3",h:"bun",hc:"#8a5a2b",b:"#c2255c",gl:1},say:"Ми переносили комп'ютер в інший кабінет. Тепер він пише, що немає диска. Там усі мої уроки!",st:{c:{satad:null}},
  why:"вузький кабель SATA випав під час перенесення",did:"кабель даних повернуто в порт SATA",tip:"Файли цілі: диск був справний, до нього лише не доходив кабель."},
 {who:"Тарас, 5 клас",av:{sk:"#f6cfa8",h:"spike",hc:"#5b3a1e",b:"#2f9e44"},say:"Він гуде, як літак, а за десять хвилин сам вимикається. Я чистив його… ніколи.",st:{dust:7},
  why:"пил забив радіатор, і процесор перегрівався",did:"радіатор продуто стисненим повітрям",tip:"Чисти комп'ютер від пилу раз на пів року. Лише вимкнений і разом із дорослим."},
 {who:"Соломія, 7 клас",av:{sk:"#f4c9a4",h:"long",hc:"#d9822b",b:"#7a4fd8"},say:"Я додала пам'ять сама! Але тепер він тричі довго пищить, і екран чорний.",st:{ram:[1,0]},
  why:"планка пам'яті стояла криво, одна засувка не клацнула",did:"планку дотиснуто з обох боків",tip:"Пам'ять справна, купувати нову не треба. Тисни на обидва краї, доки не клацне."},
 {who:"Данило, геймер",av:{sk:"#e8b98e",h:"cap",hc:"#e0661b",b:"#343a46"},say:"Поставив нову відеокарту, а монітор пише «Немає сигналу». Продавець обманув?",st:{gpu:1,c:Object.assign({},GP,{video:"vm"})},
  why:"монітор був під'єднаний до плати, а не до відеокарти",did:"кабель монітора переставлено у відеокарту",tip:"Якщо в ПК є відеокарта, кабель монітора вставляй саме в неї."}],
svc3:[
 {who:"Тренер Ліги Роман",av:{sk:"#efc19a",h:"short",hc:"#343a40",b:"#e0661b",br:"#343a40"},say:"ПК гри вмикається, вентилятори крутяться, але екран чорний. І жодного писку.",st:{gpu:1,c:Object.assign({},GP,{cpu8:null})},
  why:"процесор не мав власного живлення",did:"під'єднано кабель CPU на 8 контактів",tip:"Головний кабель живить плату, а процесорові потрібен ще один, зверху ліворуч."},
 {who:"Аналітикиня Марта",av:{sk:"#f6d3b3",h:"long",hc:"#343a40",b:"#0f8a8a",gl:1},say:"Щоранку годинник показує 01.01.2010, а браузер лякає: «Сертифікат сайту недійсний».",st:{batt:"dead"},
  why:"сіла батарейка на платі, і ПК забував дату",did:"поставлено нову батарейку CR2032",tip:"Батарейка тримає час і налаштування BIOS. Її вистачає на 3–5 років."},
 {who:"Блогер Кирило",av:{sk:"#e8b98e",h:"curly",hc:"#8a5a2b",b:"#1e8fd6"},say:"Комп'ютеру сім років. Пилу немає, я чистив, але за хвилину роботи він вимикається.",st:{paste:{r:9,old:1}},
  why:"термопаста висохла й перестала передавати тепло",did:"стару пасту витерто, нанесено свіжу, кулер повернуто",tip:"Пасту міняють раз на кілька років або щоразу, коли знімають кулер."},
 {who:"Капітанка Злата",av:{sk:"#f4c9a4",h:"bun",hc:"#c2255c",b:"#364fc7"},say:"На екрані білий текст англійською про PCIe power cable, і далі нічого.",st:{gpu:1,c:Object.assign({},GP,{gpu8:null})},
  why:"відеокарта не отримувала власного живлення",did:"під'єднано кабель PCI-E",tip:"Потужній відеокарті замало струму з плати, тому в неї є свій роз'єм."},
 {who:"Стример Остап",av:{sk:"#f2c6a0",h:"cap",hc:"#7a4fd8",b:"#495057",gl:1},say:"Вентилятор же крутиться! А комп'ютер щоразу зупиняється й пише CPU Fan Error.",st:{c:{fan:"sys"}},
  why:"кулер процесора стояв у роз'ємі SYS_FAN",did:"кабель переставлено в CPU_FAN",tip:"Плата стежить саме за CPU_FAN: без нього вона вважає, що процесор не охолоджується."},
 {who:"Директорка Ліги",av:{sk:"#f6cfa8",h:"short",hc:"#868e96",b:"#5f3dc4"},say:"Після ремонту в «майстра» він пищить. Полагодьте все до фіналу, прошу!",st:{ram:[0,1],c:{satap:null}},
  why:"дві поломки: криво вставлена пам'ять і диск без живлення",did:"дотиснуто планку пам'яті, під'єднано живлення диска",tip:"Після кожного ремонту вмикай ПК знову: одна поломка може ховати іншу."}]};

/* ---------- стан ---------- */
function pc(o){const d=Object.assign({sw:1,cpu:1,rot:0,cool:1,dust:0,ram:[1,1],batt:"ok",gpu:0,paste:{r:9}},o||{});d.c=Object.assign({},FULL,(o&&o.c)||{});if(o&&o.paste)d.paste=Object.assign({},o.paste);d.ram=d.ram.slice();d.on=0;d.bad=0;return d}
function fresh(k){const f={k,i:0,done:{},p:null,hist:{}};
 if(k==="kabeli")f.p=pc({cpu:0,rot:2,cool:0,paste:null,c:{atx24:null,cpu8:null,satap:null,satad:null,fan:null,front:null,video:"vm"}});else f.p=pc(CL[k][0].st);
 return f}
let F=null,P=null,hand=null,sel=null,busy=false,mode=null,onSave=()=>{},miss={},last=null,run=0,holding=0;
const svc=()=>F&&F.k!=="kabeli",client=()=>CL[F.k]&&CL[F.k][F.i];
const ps=()=>{const a=P.paste;if(!a||a.r<2)return"none";if(a.old)return"old";if(a.used)return"used";return a.r<7?"low":a.r<=11.5?"ok":"much"};

/* ---------- сцена ---------- */
let svg=null,cam=[0,0,480,400];
const fan=(x,y,r,c)=>`<g transform="translate(${x},${y})"><circle r="${r}" fill="#1f2738" stroke="${INK}" stroke-width="2"/><g class="rm-fan">${[0,60,120,180,240,300].map(a=>`<path d="M0 0Q${r*.5} ${-r*.36} ${r*.88} ${-r*.05}Q${r*.5} ${r*.22} 0 0" fill="${c}" transform="rotate(${a})"/>`).join("")}</g><circle r="${r*.24}" fill="#e9ecef" stroke="${INK}"/></g>`;
const DUST=`<g fill="#a9afbd" opacity=".55"><circle cx="-7" cy="3" r="8"/><circle cx="6" cy="5" r="9"/><circle cx="1" cy="-7" r="9"/></g><g fill="#c3c8d3"><circle cx="-5" cy="1" r="6"/><circle cx="5" cy="3" r="6.5"/><circle cx="0" cy="-5" r="6"/></g><g fill="none" stroke="#7b8294" stroke-width=".9" stroke-linecap="round"><path d="M-13 -2q4 -7 10 -4t8 -5"/><path d="M-9 9q6 -5 11 -1t10 -3"/><path d="M-3 -13q5 3 3 8t6 7"/><path d="M-14 6l-4 3M13 -5l5 -3M4 13l2 5M-6 -12l-3 -5"/></g><g fill="#5b6578"><circle cx="-4" cy="4" r="1"/><circle cx="7" cy="-2" r="1.2"/><circle cx="1" cy="8" r=".9"/></g>`;
const DU=[[100,84],[140,80],[118,102],[92,116],[148,118],[112,134],[138,140]];
function face(a,m){const H={bald:`<path d="M374 236q-4 -14 2 -22M442 236q4 -14 -2 -22" stroke="${a.hc}" stroke-width="7" fill="none" stroke-linecap="round"/>`,short:`<path d="M375 232C370 196 390 188 408 188S446 196 441 232C436 214 424 210 408 210S380 214 375 232Z" fill="${a.hc}" stroke="${INK}" stroke-width="2"/>`,
  spike:`<path d="M375 230L372 204L386 206L388 188L402 200L412 184L420 200L436 192L434 208L446 210L441 230C434 214 422 211 408 211S382 214 375 230Z" fill="${a.hc}" stroke="${INK}" stroke-width="2"/>`,
  long:`<path d="M372 292C362 250 366 186 408 186S454 250 444 292L432 288C440 250 436 212 408 212S376 250 384 288Z" fill="${a.hc}" stroke="${INK}" stroke-width="2"/>`,
  bun:`<circle cx="408" cy="184" r="13" fill="${a.hc}" stroke="${INK}" stroke-width="2"/><path d="M374 238C368 200 388 192 408 192S448 200 442 238C438 214 424 211 408 211S378 214 374 238Z" fill="${a.hc}" stroke="${INK}" stroke-width="2"/>`,
  curly:`<g fill="${a.hc}" stroke="${INK}" stroke-width="2">${[[376,222],[380,204],[394,194],[410,190],[426,195],[438,206],[441,223]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10"/>`).join("")}</g>`,
  cap:`<path d="M374 220C374 192 392 186 408 186S442 192 442 220Z" fill="${a.hc}" stroke="${INK}" stroke-width="2"/><path d="M372 220H452Q454 212 442 211" fill="${a.hc}" stroke="${INK}" stroke-width="2"/>`}[a.h];
 const mo=m==="win"?`<path d="M394 254Q408 272 422 254Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`:m==="sad"?`<path d="M396 262Q408 250 420 262" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`:`<path d="M397 257H419" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
 const back=a.h==="long"?H:"";
 return`<g class="${m==="win"?"rm-joy":""}">${back}<path d="M350 372C350 312 372 292 408 292S466 312 466 372Z" fill="${a.b}" stroke="${INK}" stroke-width="2.5"/><path d="M396 276h24v18q-12 10 -24 0Z" fill="${a.sk}" stroke="${INK}" stroke-width="2"/><ellipse cx="408" cy="238" rx="33" ry="37" fill="${a.sk}" stroke="${INK}" stroke-width="2.5"/>${a.br?`<path d="M376 246C378 284 438 284 440 246C432 254 424 246 408 247S384 254 376 246Z" fill="${a.br}" stroke="${INK}" stroke-width="2"/><ellipse cx="408" cy="258" rx="17" ry="9" fill="${a.sk}"/>`:""}${back?`<path d="M378 226C384 204 432 204 438 226C424 214 392 214 378 226Z" fill="${a.hc}"/>`:H}<g fill="${INK}"><circle cx="396" cy="236" r="3.6"/><circle cx="420" cy="236" r="3.6"/></g>${m==="sad"?`<path d="M388 228l12 -4M428 228l-12 -4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`:""}${a.gl?`<g fill="#ffffff55" stroke="${INK}" stroke-width="2"><circle cx="396" cy="236" r="9"/><circle cx="420" cy="236" r="9"/><path d="M405 236h6"/></g>`:""}${mo}</g>`}
/* помічник для набору «Паста й кабелі» */
const BIT=m=>`<g class="${m==="win"?"rm-joy":""}" transform="translate(408,372) scale(1.28)"><rect x="-32" y="-60" width="11" height="32" rx="5.5" fill="#1c6fb8" stroke="${INK}" stroke-width="2"/><rect x="21" y="-60" width="11" height="32" rx="5.5" fill="#1c6fb8" stroke="${INK}" stroke-width="2"/><rect x="-17" y="-26" width="11" height="25" rx="4" fill="#1c6fb8" stroke="${INK}" stroke-width="2"/><rect x="6" y="-26" width="11" height="25" rx="4" fill="#1c6fb8" stroke="${INK}" stroke-width="2"/><rect x="-22" y="-66" width="44" height="43" rx="11" fill="#4dabf7" stroke="${INK}" stroke-width="2.5"/><path d="M0 -112V-122" stroke="${INK}" stroke-width="3"/><circle cy="-125" r="5" fill="#ff6b9a" stroke="${INK}" stroke-width="2"/><rect x="-27" y="-112" width="54" height="42" rx="13" fill="#74c0fc" stroke="${INK}" stroke-width="2.5"/><rect x="-21" y="-105" width="42" height="28" rx="8" fill="${INK}"/><circle cx="-9" cy="-94" r="4.6" fill="#63e6be"/><circle cx="9" cy="-94" r="4.6" fill="#63e6be"/><path d="M-7 ${m==="sad"?-82:-85}q7 ${m==="sad"?-5:6} 14 0" fill="none" stroke="#63e6be" stroke-width="2.6" stroke-linecap="round"/></g>`;
function screenArt(k){const t=(x,y,s,c,z,a)=>`<text x="${x}" y="${y}" font-size="${z||9}" font-weight="800" fill="${c||"#d3f9d8"}"${a?"":' text-anchor="middle"'}>${s}</text>`,bg=c=>`<rect x="350" y="48" width="116" height="78" fill="${c}"/>`;
 if(!k||k==="off")return bg("#05070d");
 if(k==="nosig")return bg("#05070d")+t(408,84,"НЕМАЄ","#ff8787",15)+t(408,102,"СИГНАЛУ","#ff8787",15);
 if(k==="bios")return bg("#0b1220")+t(356,64,"BIOS","#fff",11,1)+t(356,80,"процесор ✓","#8ce99a",10,1)+t(356,94,"пам'ять ✓","#8ce99a",10,1)+t(356,108,"диск …","#ffd43b",10,1);
 if(k==="nodisk")return bg("#0b1220")+t(408,72,"Boot device","#ffd43b",13)+t(408,88,"not found","#ffd43b",13)+t(408,110,"диска не видно","#fff",11);
 if(k==="fanerr")return bg("#0b1220")+t(408,74,"CPU Fan","#ff8787",14)+t(408,92,"Error!","#ff8787",14)+t(408,112,"запуск зупинено","#fff",11);
 if(k==="pcie")return bg("#0b1220")+t(408,68,"Please connect","#fff",11)+t(408,83,"PCIe power","#ffd43b",13)+t(408,98,"cable","#ffd43b",13)+t(408,115,"(відеокарта)","#fff",10);
 const desk=bg("#5b3cc4")+`<circle cx="442" cy="62" r="26" fill="#fff" opacity=".14"/><circle cx="366" cy="118" r="30" fill="#fff" opacity=".12"/><rect x="350" y="114" width="116" height="12" fill="#0b1220" opacity=".8"/><g fill="#ffd43b">${[0,1,2].map(i=>`<rect x="${357+i*16}" y="56" width="11" height="9" rx="2"/>`).join("")}</g>`;
 if(k==="clock")return desk+`<rect x="372" y="70" width="86" height="34" rx="4" fill="#fff" stroke="${INK}"/>`+t(415,84,"Сертифікат","#b3261e",10)+t(415,97,"недійсний","#b3261e",10)+t(440,123,"01.01.2010","#ffd43b",9);
 if(k==="hot")return`<rect x="350" y="48" width="116" height="78" fill="#7a1f1a"/>`+t(408,84,"ПЕРЕГРІВ","#fff",15)+t(408,106,"вимикаюсь","#ffd8a8",13);
 return desk+t(415,88,"Готово!","#fff",17)+t(446,123,new Date().toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit"}),"#fff",9)}
const tri=(x,y,c)=>`<path d="M${x} ${y}h9l-9 -9z" fill="${c}" stroke="${INK}" stroke-width=".6"/>`;
const cpuArt=()=>`<rect x="-26" y="-26" width="52" height="52" rx="3" fill="#2f9e5b" stroke="${INK}" stroke-width="1.6"/><rect x="-20" y="-20" width="40" height="40" rx="4" fill="#e9ecef" stroke="#868e96" stroke-width="1.2"/><path d="M-17 -14Q0 -18 17 -14" stroke="#fff" stroke-width="2" fill="none"/><text y="-7" font-size="5.4" font-weight="800" text-anchor="middle" fill="#5b6578">ПРОЦЕСОР</text>${tri(-24.5,24.5,"#ffd43b")}`;
const oldPaste=`<g fill="#8a7f72" stroke="#5f564c" stroke-width=".7">${[[-9,-6,7],[6,-9,8],[10,5,6],[-4,8,8],[-13,6,4],[1,0,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><path d="M-12 -4l6 5l4 -6l7 8M-6 10l8 -4l8 5" stroke="#3b342c" stroke-width="1" fill="none"/>`;
const usedPaste=`<path d="M-16 -13Q0 -18 15 -12Q18 2 14 14Q0 18 -14 14Q-18 0 -16 -13Z" fill="#9aa4b6" opacity=".85"/><path d="M-12 -8Q0 -2 12 -9M-13 2Q0 8 13 1M-10 11Q0 15 11 9" stroke="#74809a" stroke-width="1.6" fill="none"/>`;
function pasteArt(){const a=P.paste;if(!a||a.r<.5)return"";if(a.old)return oldPaste;if(a.used)return usedPaste;const r=a.r;return`<g id="rmBlob"><circle r="${r}" fill="#8792a8" stroke="#5b6578" stroke-width="1"/><ellipse cx="${-r*.3}" cy="${-r*.35}" rx="${r*.38}" ry="${r*.25}" fill="#fff" opacity=".55"/></g>`}
function inner(){const g=P.gpu,L=[];
 let s=`<rect width="480" height="400" fill="url(#rmW)"/><rect y="372" width="480" height="28" fill="#c98a52"/><rect y="372" width="480" height="4" fill="#955c2e"/>
 <rect x="334" y="158" width="146" height="8" rx="3" fill="#c98a52" stroke="${INK}" stroke-width="1.6"/><g data-t="mon" tabindex="0" role="button" aria-label="Монітор"><path d="M398 136h20l5 22h-30z" fill="#39445c" stroke="${INK}" stroke-width="2"/><rect x="342" y="40" width="132" height="96" rx="8" fill="#232b3d" stroke="${INK}" stroke-width="2.5"/><g id="rmScr" clip-path="url(#rmMc)">${screenArt(P.scr)}</g></g>
 <g id="rmMan" data-t="man" tabindex="0" role="button" aria-label="${svc()?client().who:"Біт, помічник"}">${svc()?face(client().av,F.mood||"sad"):BIT(F.mood)}</g>
 <rect x="34" y="14" width="290" height="368" rx="12" fill="#39445c" stroke="${INK}" stroke-width="3"/><rect x="42" y="22" width="274" height="352" rx="7" fill="#161c2a"/>
 <rect x="50" y="28" width="206" height="248" rx="6" fill="#1b5e43" stroke="#2f9e6e" stroke-width="2"/><path d="M62 170H120V196M170 170h40v24M64 256h120M176 40h50v24M66 66v60M108 262v-14" stroke="#51cf9a" stroke-width="1.8" fill="none" opacity=".45"/><rect x="170" y="164" width="26" height="26" rx="3" fill="#0d1220" stroke="#51cf9a"/><g fill="#ffd43b" opacity=".85"><circle cx="58" cy="268" r="2.6"/><circle cx="248" cy="36" r="2.6"/><circle cx="248" cy="268" r="2.6"/><circle cx="58" cy="36" r="2.6"/></g>
 <rect x="35" y="36" width="19" height="84" rx="2" fill="#adb5bd" stroke="${INK}" stroke-width="1.6"/><g fill="#1f2738"><rect x="39" y="42" width="9" height="12"/><rect x="39" y="58" width="9" height="12"/></g>
 <circle id="rmLed" cx="208" cy="140" r="4" fill="${P.sw&&P.c.atx24?"#8ce99a":"#39445c"}" stroke="${INK}"/>`;
 /* сокет, процесор, паста, кулер */
 s+=`<g data-t="cpu" tabindex="0" role="button" aria-label="${P.cpu?"Процесор":"Сокет процесора"}"><rect x="92" y="76" width="60" height="60" rx="4" fill="#ced4da" stroke="${INK}" stroke-width="1.8"/><rect x="96" y="80" width="52" height="52" fill="#39445c"/><g fill="#ffd8a8" opacity=".8" transform="translate(99,83)">${pins(9,9,2.6,2.55)}</g>${tri(97.5,130.5,"#ffd43b")}${P.cpu?`<g transform="translate(122,106)">${cpuArt()}${pasteArt()}</g>`:""}</g>`;
 /* пам'ять */
 const [ra,rb]=P.ram,ang=ra&&rb?0:ra?4:rb?-4:6;
 s+=`<g data-t="ram" tabindex="0" role="button" aria-label="Оперативна пам'ять"><rect x="178" y="56" width="10" height="102" rx="2" fill="#0d1220" stroke="#e9ecef"/><rect x="192" y="56" width="10" height="102" rx="2" fill="#0d1220" stroke="#e9ecef"/><g transform="rotate(${ang} ${ra?183:rb?183:183} ${ra?62:rb?152:107})"><rect x="177.5" y="62" width="11" height="90" rx="1.6" fill="#2b8a3e" stroke="${INK}" stroke-width="1.4"/><g fill="${INK}">${[68,90,112,133].map(y=>`<rect x="180" y="${y}" width="6" height="14"/>`).join("")}</g></g><path d="M178 ${ra?57:52}h10" stroke="${ra?"#e9ecef":"#ff922b"}" stroke-width="5" transform="${ra?"":"rotate(-24 178 55)"}"/><path d="M178 ${rb?157:162}h10" stroke="${rb?"#e9ecef":"#ff922b"}" stroke-width="5" transform="${rb?"":"rotate(24 178 159)"}"/></g>`;
 /* батарейка */
 s+=`<g data-t="batt" tabindex="0" role="button" aria-label="Батарейка на платі"><circle cx="82" cy="186" r="15" fill="#0d1220" stroke="#adb5bd" stroke-width="1.6"/>${P.batt?`<circle cx="82" cy="186" r="12.5" fill="${P.batt==="dead"?"#adb5bd":"#f1f3f5"}" stroke="${INK}" stroke-width="1.4"/><path d="M78 186h8M82 182v8" stroke="${INK}" stroke-width="1.8"/>`:""}</g>`;
 /* відеокарта */
 s+=`<rect x="62" y="236" width="150" height="8" rx="2" fill="#0d1220" stroke="#e9ecef"/>`;
 if(g)s+=`<g data-t="gpu" tabindex="0" role="button" aria-label="Відеокарта"><rect x="35" y="204" width="15" height="40" rx="2" fill="#adb5bd" stroke="${INK}" stroke-width="1.6"/><rect x="50" y="208" width="186" height="36" rx="6" fill="#343a46" stroke="${INK}" stroke-width="2"/><rect x="50" y="238" width="186" height="5" fill="#7a4fd8"/>${fan(92,224,13,"#b197fc")}${fan(150,224,13,"#b197fc")}<text x="196" y="230" font-size="9" font-weight="800" fill="#fff" text-anchor="middle">ВІДЕО</text></g>`;
 /* блок живлення */
 s+=`<g data-t="psu" tabindex="0" role="button" aria-label="Блок живлення"><rect x="50" y="292" width="124" height="74" rx="6" fill="#5b6578" stroke="${INK}" stroke-width="2"/>${fan(132,330,28,"#ced4da")}<text x="78" y="306" font-size="9" font-weight="800" fill="#fff" text-anchor="middle">550 Вт</text></g><g data-t="sw" tabindex="0" role="button" aria-label="Вимикач блока живлення, ${P.sw?"увімкнено":"вимкнено"}"><rect x="64" y="314" width="28" height="42" rx="5" fill="${INK}"/><rect x="67" y="${P.sw?317:336}" width="22" height="17" rx="3" fill="${P.sw?"#8ce99a":"#ff8787"}"/><g font-size="12" font-weight="800" text-anchor="middle"><text x="78" y="330" fill="${P.sw?INK:"#fff"}">I</text><text x="78" y="349" fill="${P.sw?"#fff":INK}">0</text></g></g>`;
 /* диск */
 s+=`<g data-t="disk" tabindex="0" role="button" aria-label="Диск SSD"><rect x="244" y="298" width="66" height="58" rx="5" fill="#5f3dc4" stroke="${INK}" stroke-width="2"/><rect x="258" y="304" width="46" height="20" rx="2" fill="#fff"/><text x="281" y="319" font-size="13" font-weight="800" text-anchor="middle" fill="${INK}">SSD</text><circle cx="299" cy="346" r="3.4" fill="${P.on&&P.c.satap?"#8ce99a":"#39445c"}" stroke="${INK}"/></g>`;
 /* роз'єми */
 Object.keys(SK).forEach(id=>{if((id==="gpu8"||id==="vg")&&!g)return;s+=sock(id)});
 /* кулер */
 if(P.cool)s+=`<g id="rmCool" data-t="cool" tabindex="0" role="button" aria-label="Кулер процесора"><rect x="80" y="64" width="84" height="84" rx="9" fill="#ced4da" stroke="${INK}" stroke-width="2"/><path d="M86 70v72M158 70v72M92 68v76M152 68v76" stroke="#868e96" stroke-width="2"/>${fan(122,106,37,"#74c0fc")}<g id="rmDu">${DU.slice(0,P.dust).map(([x,y],i)=>`<g class="rm-du" data-d="${i}" transform="translate(${x},${y}) rotate(${i*47}) scale(${.92+i%3*.12})">${DUST}</g>`).join("")}</g></g>`;
 /* кнопка */
 s+=`<g data-t="pow" tabindex="0" role="button" aria-label="Кнопка живлення комп'ютера"><circle cx="292" cy="46" r="18" fill="#39445c" stroke="${INK}" stroke-width="2.4"/><circle cx="292" cy="46" r="12" fill="none" stroke="${P.on?"#8ce99a":"#e9ecef"}" stroke-width="3.4"/><path d="M292 37v9" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g>`;
 /* кабелі */
 Object.keys(P.c).forEach(c=>{const to=P.c[c],k=CB[c].c;if(!to&&c==="fan"&&!P.cool)return;if(!to&&!svc()&&!F.ph)return;const d=to?(PATH[c+":"+to]||PATH[c]):loosePath(c);
  s+=`<g class="rm-cab" data-c="${c}"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${c==="fan"||c==="front"?5.4:8.4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${k}" stroke-width="${c==="fan"||c==="front"?3:5.4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 5" opacity=".6"/></g>`;
  const x=to?SK[to].x:RS[c][0],y=to?SK[to].y:RS[c][1];L.push(`<g class="rm-pl${to?"":" loose"}" ${to?"":`data-l="${c}" tabindex="0" role="button" aria-label="Вільний штекер: ${CB[c].n}"`} transform="translate(${x},${y})">${to?"":`<rect x="-24" y="-24" width="48" height="48" fill="transparent"/>`}<g class="${to?"":"rm-sway"}">${plug(c)}</g></g>`)});
 s+=L.join("");
 /* дотикові зони роз'ємів */
 s+=`<g id="rmHit">`+Object.keys(SK).map(id=>{if((id==="gpu8"||id==="vg")&&!g)return"";const o=SK[id],w=Math.max(o.w+10,34),h=Math.max(o.h+10,34),c=Object.keys(P.c).find(q=>P.c[q]===id);
  const ring=hand&&CB[hand]&&!c,good=ring&&miss[hand]>1&&(id===hand||(hand==="video"&&id===(g?"vg":"vm")));
  return`<g data-s="${id}" tabindex="0" role="button" aria-label="${o.n}${c?", під'єднано: "+CB[c].n:", вільний"}"><rect x="${o.x-w/2}" y="${o.y-h/2}" width="${w}" height="${h}" rx="8" fill="${ring?(good?"#8ce99a44":"#ffd43b22"):"transparent"}" stroke="${ring?(good?"#8ce99a":"#ffd43b"):"none"}" stroke-width="2.6" class="${ring?"rm-ring":""}"/></g>`}).join("")+`</g>`;
 const T=hand&&!CB[hand]?({paste:P.cool?"cool":"cpu",wipe:P.cool?"cool":"cpu",cool:"cpu",cpu:"cpu",air:"cool",batt:"batt"})[hand]:null;
 if(T&&!mode){const b={cpu:[88,72,68,68],cool:[76,60,92,92],batt:[62,166,40,40]}[T];s+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="9" fill="#ffd43b22" stroke="#ffd43b" stroke-width="3" class="rm-ring" pointer-events="none"/>`}
 if(P.temp&&!mode)s+=`<g pointer-events="none"><rect x="88" y="150" width="68" height="24" rx="8" fill="${P.temp>=90?"#b3261e":P.temp>60?"#b45309":"#276b2b"}" stroke="#fff" stroke-width="2"/><text x="122" y="167.5" font-size="15" font-weight="800" fill="#fff" text-anchor="middle" id="rmT">${P.temp} °C</text></g>`;
 return s+`<g id="rmFx" pointer-events="none"></g><g id="rmMd"></g>`}
function draw(){if(!svg)return;svg.innerHTML=`<defs><linearGradient id="rmW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7edff"/><stop offset="1" stop-color="#cfdcff"/></linearGradient><clipPath id="rmMc"><rect x="350" y="48" width="116" height="78" rx="3"/></clipPath><clipPath id="rmLid"><rect x="102" y="86" width="40" height="40" rx="4"/></clipPath></defs>`+inner();
 svg.classList.toggle("on",!!P.on&&P.spin!==0);svg.classList.toggle("nofan",!P.c.fan);svg.classList.toggle("hand",!!hand);if(mode)drawMode();ui()}
function zoom(b,ms){const a=cam.slice(),t0=performance.now(),d=RM?1:ms||450;return new Promise(r=>{(function f(n){const k=Math.min(1,Math.max(0,(n-t0)/d)),e=1-Math.pow(1-k,3);cam=a.map((v,i)=>v+(b[i]-v)*e);svg.setAttribute("viewBox",cam.map(v=>v.toFixed(1)).join(" "));k<1?requestAnimationFrame(f):r()})(t0)})}
const HOME=[0,0,480,400],ZC=[62,56,120,100],ZD=[56,51,132,110],ZR=[128,44,152,127];
function fx(t,x,y,o){o=o||{};const g=$("#rmFx");if(!g)return;const e=document.createElementNS(NS,"text");e.textContent=t;[["x",x],["y",y],["font-size",o.z||22],["font-weight","800"],["text-anchor","middle"],["fill",o.c||"#fff"],["stroke",INK],["stroke-width",4],["paint-order","stroke"]].forEach(([k,v])=>e.setAttribute(k,v));g.append(e);const t0=performance.now(),d=o.d||1000;if(RM){setTimeout(()=>e.remove(),900);return}(function f(n){const k=(n-t0)/d;if(k>=1||!e.isConnected)return e.remove();e.setAttribute("y",y-(o.up==null?34:o.up)*k);e.setAttribute("opacity",k<.6?1:(1-k)/.4);requestAnimationFrame(f)})(t0)}
const puff=(x,y)=>{const g=$("#rmFx");if(!g||RM)return;for(let i=0;i<7;i++){const c=document.createElementNS(NS,"circle"),a=Math.random()*6.3,v=16+Math.random()*22;c.setAttribute("r",2+Math.random()*4);c.setAttribute("fill","#cbbda6");g.append(c);const t0=performance.now();(function f(n){const k=(n-t0)/600;if(k>=1||!c.isConnected)return c.remove();c.setAttribute("cx",x+Math.cos(a)*v*k);c.setAttribute("cy",y+Math.sin(a)*v*k-12*k);c.setAttribute("opacity",1-k);requestAnimationFrame(f)})(t0)}};

/* ---------- повідомлення й лоток ---------- */
let M={k:"i",t:"",x:""};
function say(k,t,x,h){M={k,t,x:x||"",h:h||""};uiMsg()}
function uiMsg(){const e=$("#rmMsg");if(!e)return;e.className="rm-msg "+M.k;e.innerHTML=`<b>${M.t}</b>${M.x?`<span>${M.x}</span>`:""}${M.h}`}
const TL={paste:["Паста",`<svg viewBox="-22 -22 44 44"><g transform="rotate(-38)"><rect x="-6" y="-12" width="12" height="24" rx="2" fill="#adb5bd" stroke="${INK}" stroke-width="2"/><rect x="-6" y="-4" width="12" height="10" fill="#fff"/><path d="M-3 12h6l-1.5 8h-3z" fill="#5b6578" stroke="${INK}" stroke-width="1.6"/><path d="M0 -12v-7M-7 -20h14" stroke="${INK}" stroke-width="3.4"/></g></svg>`],
 wipe:["Серветка",`<svg viewBox="-22 -22 44 44"><path d="M-17 -10L10 -16L17 11L-9 17Z" fill="#fff" stroke="${INK}" stroke-width="2.2"/><path d="M-10 -4L8 -8M-8 4L10 0M-6 11L11 7" stroke="#74c0fc" stroke-width="2.2"/></svg>`],
 air:["Балончик",`<svg viewBox="-22 -22 44 44"><rect x="-13" y="-9" width="16" height="28" rx="4" fill="#4dabf7" stroke="${INK}" stroke-width="2.2"/><rect x="-10" y="-17" width="10" height="8" rx="2" fill="#e9ecef" stroke="${INK}" stroke-width="2"/><path d="M1 -13h8" stroke="#ff6b6b" stroke-width="3.4"/><path d="M12 -13h6M12 -17l5 -3M12 -9l5 3" stroke="${INK}" stroke-width="2"/></svg>`],
 batt:["Нова батарейка",`<svg viewBox="-22 -22 44 44"><circle r="16" fill="#f1f3f5" stroke="${INK}" stroke-width="2.4"/><circle r="11.5" fill="none" stroke="#868e96" stroke-width="1.4"/><path d="M-5 0h10M0 -5v10" stroke="${INK}" stroke-width="2.6"/></svg>`],
 cool:["Кулер",`<svg viewBox="76 60 92 92"><rect x="80" y="64" width="84" height="84" rx="9" fill="#ced4da" stroke="${INK}" stroke-width="4"/>${fan(122,106,36,"#74c0fc")}</svg>`],
 cpu:["Процесор",`<svg viewBox="-30 -30 60 60">${cpuArt()}</svg>`]};
function tray(){const T=[];if(!P.cpu)T.push("cpu");if(!svc())T.push("paste","wipe");if(!P.cool)T.push("cool");
 if(svc())T.push("paste","wipe","air","batt");
 if(svc()||F.ph)Object.keys(P.c).forEach(c=>{if(!P.c[c]&&!(c==="fan"&&!P.cool))T.unshift(c)});
 return T}
function ui(){const e=$("#rmTray");if(!e)return;
 const w=$("#rmCl");if(w){if(svc()){const L=CL[F.k],c=client();w.innerHTML=`<div class="rm-q" role="group" aria-label="Клієнти">${L.map((x,i)=>`<button type="button" data-cl="${i}" class="${i===F.i?"cur ":""}${F.done[i]?"ok":""}" aria-label="Клієнт ${i+1}: ${x.who}${F.done[i]?", полагоджено, зірок "+F.done[i]:""}"${i===F.i?' aria-current="true"':""}><b>${i+1}</b><i>${F.done[i]?"★".repeat(F.done[i]):"•"}</i></button>`).join("")}</div><p><b>${c.who}:</b> «${c.say}»</p>`}
  w.hidden=!svc()}
 if(mode){e.className="rm-tray md";e.innerHTML=mode.bar();mode.bind&&mode.bind(e)}
 else{e.className="rm-tray";e.innerHTML=tray().map(t=>{const c=CB[t];return`<button type="button" data-h="${t}" class="${hand===t?"hand":""}" aria-pressed="${hand===t}">${c?`<svg viewBox="${t==="atx24"?"-36 -14 72 28":"-24 -24 48 48"}">${t==="atx24"?`<g transform="rotate(90)">${plug(t)}</g>`:plug(t)}</svg>`:TL[t][1]}<span>${c?c.s:TL[t][0]}</span></button>`}).join("")}
 const b=$("#rmPow");b.textContent=P.on?"⏻ Вимкнути ПК":"⚡ Увімкнути ПК";b.classList.toggle("off",!!P.on);b.disabled=busy||!!mode;
 $(".rm-act").hidden=!!mode;$("#rmSnd").textContent=snd.mute?"🔇":"🔊";$("#rmSnd").setAttribute("aria-label",snd.mute?"Увімкнути звук":"Вимкнути звук")}
const save=()=>{onSave()};
const bad=()=>{P.bad++;snd.no()};

/* ---------- дії ---------- */
function take(t){if(busy||mode)return;KIT.touch();if(P.on){offFirst();return}sel=null;hand=hand===t?null:t;
 if(!hand){say("i","Поклав назад","Обери іншу річ або торкнись деталі, щоб її оглянути.");draw();return}
 const c=CB[t];if(c)say("h",c.n,`Штекер: ${c.f}. Торкнись роз'єму такої самої форми.`);
 else if(t==="cpu")say("h","Процесор у руці","Торкнись сокета на платі.");
 else if(t==="cool")say("h","Кулер у руці","Торкнись процесора.");
 else if(t==="paste")say("h","Термопаста в руці",P.cool?"Процесор під кулером. Спершу зніми кулер: торкнись його двічі.":"Торкнись процесора.");
 else if(t==="wipe")say("h","Серветка в руці",P.cool?"Паста під кулером. Спершу зніми кулер: торкнись його двічі.":"Торкнись процесора, щоб витерти пасту.");
 else if(t==="air")say("h","Балончик зі стисненим повітрям","Торкнись місця, де накопичився пил.");
 else say("h","Нова батарейка в руці","Торкнись місця батарейки на платі.");
 if((t==="paste"||t==="wipe")&&P.cool)hand=null;
 draw()}
function offFirst(){say("w","Спершу вимкни ПК","Усередині струм. Майстер працює лише з вимкненим комп'ютером.");const b=$("#rmPow");b.classList.remove("rm-shake");void b.offsetWidth;b.classList.add("rm-shake")}
function shake(id){const o=SK[id]||{x:122,y:106};fx("✕",o.x,o.y,{c:"#ff8787",z:30,up:18})}
async function plugIn(c,id){P.c[c]=id;hand=null;sel=null;miss[c]=0;P.scr="off";P.temp=0;draw();snd.click();const g=svg.querySelector(`.rm-cab[data-c="${c}"]`);if(g)g.classList.add("new");fx("клац!",SK[id].x,SK[id].y-8,{z:17,c:"#ffd43b"});
 let x=CB[c].ok;if(c==="fan"&&id==="sys")x="Штекер підійшов. Але напис на роз'ємі SYS_FAN: він для вентиляторів корпуса.";if(c==="video")x=id==="vg"?"Монітор тепер бере картинку з відеокарти.":"Монітор тепер бере картинку з материнської плати.";
 say("g","Клац! Під'єднано",`${CB[c].n}. ${x}`);save()}
function socket(id){if(P.on)return offFirst();const c=Object.keys(P.c).find(q=>P.c[q]===id);
 if(hand&&CB[hand]){if(c){say("w","Роз'єм зайнятий",`Тут уже ${CB[c].n.toLowerCase()}.`);return}
  if(CB[hand].fit.includes(id))return plugIn(hand,id);
  miss[hand]=(miss[hand]||0)+1;bad();shake(id);say("er","Не заходить",`У руці ${CB[hand].f}. А тут ${SK[id].f}.${miss[hand]>1?" Правильне місце тепер зелене.":""}`);draw();save();return}
 if(hand)return use(id);
 if(c){if(sel===id){sel=null;const ok=c==="video"?id===(P.gpu?"vg":"vm"):c!=="fan"||id==="fan";P.c[c]=null;if(svc()&&ok)P.bad++;P.temp=0;hand=c;snd.note(500,.08,"square",.1,300);say("h","Від'єднано й тримаєш у руці",`${CB[c].n}. Торкнись роз'єму, куди його вставити.`);draw();save();return}
  sel=id;say("i",SK[id].n,`${CB[c].n} сидить міцно. Торкнись ще раз, щоб від'єднати.`);return}
 sel=null;say("i",SK[id].n,`Зараз порожній. Тут ${SK[id].f}.`)}
function look(id){const two=x=>{if(sel===id){sel=null;x();return true}sel=id;return false};
 if(id==="sw"){P.sw=P.sw?0:1;P.scr="off";P.temp=0;snd.click();say(P.sw?"g":"i",P.sw?"Вимикач на I":"Вимикач на 0",P.sw?"Струм іде в блок живлення.":"Блок живлення вимкнено, струму немає.");draw();save();return}
 if(id==="psu"){sel=null;say("i","Блок живлення",`Перетворює струм із розетки й роздає кабелями. Червоно-зелений вимикач зараз на ${P.sw?"I, увімкнено":"0, вимкнено"}.`);return}
 if(id==="cool"){if(two(()=>{P.cool=0;if(P.paste&&!P.paste.old&&P.paste.r>=2)P.paste.used=1;P.c.fan=null;P.temp=0;if(svc()&&!client().st.paste&&!P.ct){P.ct=1;P.bad++}snd.note(300,.15,"triangle",.2);say("i","Кулер знято",P.paste&&P.paste.old?"Паста на процесорі суха й потріскана. Її треба витерти.":P.paste&&P.paste.r>=2?"Паста розмазалась. Знята паста вдруге не працює: витри її й нанеси свіжу.":"На процесорі немає термопасти.");draw();save()}))return;
  say("i","Кулер процесора",P.dust?"Радіатор забитий пилом, повітря не проходить.":"Чистий, вентилятор ходить вільно. Щоб зняти кулер, торкнись ще раз.");if(P.dust)sel=null;return}
 if(id==="cpu"){sel=null;if(!P.cpu){say("i","Сокет процесора","Порожнє місце на платі. Знайди маленький трикутник у кутку.");return}
  const s=ps();say("i","Процесор",{none:"Чиста металева кришка, термопасти немає.",old:"Паста суха й потріскана, тепло крізь неї не йде.",used:"Паста розмазана старим кулером. Витри її серветкою.",low:"Крапля пасти замала.",ok:"Крапля пасти саме така, як треба.",much:"Пасти забагато, вона витече на плату."}[s]);return}
 if(id==="ram"){const ok=P.ram[0]&&P.ram[1];if(ok){sel=null;say("i","Оперативна пам'ять","Планка стоїть рівно, обидві засувки закриті.");return}
  if(two(()=>setMode("ram")))return;say("i","Оперативна пам'ять","Планка стоїть криво, помаранчева засувка відкрита. Торкнись ще раз, щоб підійти ближче.");return}
 if(id==="batt"){if(!P.batt){sel=null;say("i","Місце батарейки","Порожнє. Без батарейки ПК забуде дату.");return}
  if(two(()=>{if(P.batt==="ok"&&svc())P.bad++;P.batt=null;snd.click();say("i","Батарейку вийнято","Візьми нову з лотка й торкнись порожнього місця.");draw();save()}))return;
  say("i","Батарейка CR2032",P.batt==="dead"?"Тестер показує 1,9 вольта замість 3. Торкнись ще раз, щоб вийняти.":"Тестер показує 3 вольти, як і має бути.");return}
 sel=null;
 if(id==="gpu")say("i","Відеокарта",P.c.gpu8?"Сидить у слоті рівно, живлення під'єднано.":"Сидить у слоті рівно, а її роз'єм живлення порожній.");
 else if(id==="disk")say("i","Диск SSD",P.c.satap?"Тут зберігаються Windows і файли.":"Тут зберігаються Windows і файли. Широкий роз'єм збоку порожній.");
 else if(id==="mon")say("i","Монітор",P.c.video?"Його кабель іде за корпус, до роз'єму HDMI ліворуч.":"Його кабель вільно висить ліворуч від корпуса.");
 else if(id==="man"&&svc())say("i",client().who,`«${client().say}»`);
 else if(id==="man")say("i","Біт","Працюй зверху вниз: процесор, паста, кулер, кабелі. А потім вмикай.")}
async function use(id){const h=hand;
 if(h==="cpu"){if(id!=="cpu")return say("w","Процесору сюди не можна","Його місце у квадратному сокеті посередині плати.");hand=null;return setMode("cpu")}
 if(h==="paste"){if(id!=="cpu")return say("w","Паста потрібна не тут","Термопасту наносять лише на кришку процесора.");if(!P.cpu)return say("w","Спершу процесор","Паста йде на його кришку, а сокет ще порожній.");const s=ps();if(s==="old"||s==="used")return say("w","Спершу витри стару пасту","Свіжа паста поверх старої не працює. Візьми серветку.");hand=null;return setMode("paste")}
 if(h==="wipe"){if(id!=="cpu"||!P.cpu)return say("w","Тут витирати нічого","Серветка потрібна для пасти на процесорі.");if(ps()==="none")return say("i","Процесор чистий","Пасти на ньому немає.");hand=null;busy=true;snd.hiss(.35,.1);await zoom(ZC);P.paste=null;draw();fx("✨",122,100,{z:18,up:12});await wait(500);await zoom(HOME);busy=false;say("g","Чисто","Кришка процесора блищить. Можна наносити свіжу пасту.");draw();save();return}
 if(h==="cool"){if(id!=="cpu")return say("w","Кулер стоїть не тут","Він охолоджує процесор, тож іде просто на нього.");if(!P.cpu)return say("w","Спершу процесор","Сокет ще порожній.");return putCool()}
 if(h==="air"){if(id!=="cool"||!P.dust){return say("i","Тут чисто","Пилу немає. Оглянь деталі: де його видно?")}hand=null;return setMode("air")}
 if(h==="batt"){if(id!=="batt")return say("w","Батарейка сюди не стане","Її місце кругле, на платі ліворуч.");if(P.batt==="ok"){return say("i","Ця батарейка справна","Тестер показує 3 вольти, міняти не треба.")}P.batt="ok";hand=null;snd.click();fx("+",82,180,{c:"#8ce99a",z:26});say("g","Нову батарейку встановлено","Плюсом догори, як і має бути.");draw();save();return}}
async function putCool(){hand=null;busy=true;const s=ps(),r=(P.paste&&P.paste.r)||0;draw();await zoom(ZC);
 const g=$("#rmFx");if(r>=2){const c=document.createElementNS(NS,"g");c.setAttribute("clip-path",s==="much"?"":"url(#rmLid)");if(s!=="much")c.setAttribute("clip-path","url(#rmLid)");else c.removeAttribute("clip-path");c.innerHTML=`<circle cx="122" cy="106" r="${r}" fill="#8792a8"/>`;g.append(c);const q=c.firstChild,to=s==="low"?r*1.9:s==="ok"?30:33,t0=performance.now();
  await new Promise(z=>{(function f(n){const k=RM?1:Math.min(1,(n-t0)/700);q.setAttribute("r",r+(to-r)*k);k<1?requestAnimationFrame(f):z()})(t0)});
  if(s==="much"){c.insertAdjacentHTML("beforeend",`<path d="M92 118q-3 14 2 20q6 -4 3 -20zM138 130q-1 14 4 16q5 -5 2 -18z" fill="#8792a8" stroke="#5b6578"/>`)}await wait(s==="ok"?500:900)}
 P.cool=1;if(!F.ph)F.ph=1;snd.click();draw();await zoom(HOME);busy=false;
 const T={none:["w","Кулер стоїть насухо","Під ним немає термопасти. Увімкни ПК і подивись на температуру."],low:["w","Паста вкрила лише середину","Краплі замало, краї процесора лишилися сухі."],ok:["g","Паста вкрила всю кришку","Тепло легко піде в радіатор."],much:["w","Паста витекла на плату","Забагато. Зніми кулер, витри й нанеси меншу краплю."],old:["w","Під кулером стара паста","Вона суха й не передає тепла."],used:["w","Під кулером розмазана паста","Вдруге вона не працює: потрібна свіжа."]}[s];
 say(T[0],T[1],T[2]+(P.c.fan?"":" Не забудь про кабель вентилятора."));draw();save()}

/* ---------- режими зблизька ---------- */
function setMode(k){mode=MODES[k];sel=null;busy=true;draw();mode.say();zoom(mode.z).then(()=>{busy=false;ui()})}
async function endMode(){mode=null;draw();busy=true;ui();await zoom(HOME);busy=false;ui()}
function drawMode(){const g=$("#rmMd");g.innerHTML=mode.art();}
const MODES={
 cpu:{z:ZC,say(){say("h","Яким боком він стає?","Поверни процесор так, щоб його жовтий трикутник став над трикутником сокета.")},
  art:()=>`<g id="rmChip" style="cursor:pointer"><ellipse cx="122" cy="112" rx="30" ry="27" fill="#000" opacity=".3"/><g transform="translate(128,96) rotate(${P.rot*90}) scale(1.04)" opacity=".94">${cpuArt()}</g></g>`,
  bar:()=>`<button type="button" class="b" data-a="rot">↻ Повернути</button><button type="button" class="b p" data-a="put">⬇ Опустити</button>`,
  act(a){if(a==="rot"){P.rot=(P.rot+1)%4;snd.note(600,.05,"triangle",.15);draw();save()}
   if(a==="put"){if(P.rot%4){bad();say("er","Не лягає","Трикутники в різних кутках. Не тисни силою, зігнеш контакти. Поверни процесор ще.");const c=$("#rmChip");c.classList.add("rm-shake");setTimeout(()=>c.classList.remove("rm-shake"),500);save();return}
    P.cpu=1;snd.click();say("g","Процесор на місці","Трикутники збіглися, він ліг сам, без зусиль.");endMode();save()}},
  stage(){this.act("rot")}},
 paste:{z:ZC,say(){say("h","Видави краплю з горошину","Тримай кнопку, доки край краплі не зайде в зелене кільце.")},
  art:()=>`<g id="rmAim" pointer-events="none"><circle cx="122" cy="106" r="9.25" fill="none" stroke="#2f9e44" stroke-width="4.5" opacity=".38"/><circle cx="122" cy="106" r="7" fill="none" stroke="#1b5e2b" stroke-width=".9" stroke-dasharray="2 1.6"/><circle cx="122" cy="106" r="11.5" fill="none" stroke="#1b5e2b" stroke-width=".9" stroke-dasharray="2 1.6"/></g><g id="rmTube" pointer-events="none" transform="translate(${122+3},${106-3})"><path d="M0 0L6 -11L11 -7Z" fill="#5b6578" stroke="${INK}"/><rect x="5" y="-34" width="13" height="26" rx="2" fill="#adb5bd" stroke="${INK}" stroke-width="1.4" transform="rotate(40 8 -9)"/></g>`,
  bar:()=>`<button type="button" class="b p hold" data-a="hold">🧴 Тримай, щоб видавити</button><button type="button" class="b" data-a="done"${P.paste&&P.paste.r>=2?"":" disabled"}>Готово</button>`,
  act(a){if(a==="done"){const s=ps();if(s==="low"){say("w","Замала крапля","Не дістає до зеленого кільця. Дотисни ще трохи.");return}if(s==="much"){P.bad++;say("w","Забагато пасти","Крапля вийшла за кільце й витече на плату. Витри її серветкою і спробуй ще.")}else say("g","Саме з горошину","Кулер притисне краплю, і вона сама розтечеться. Тепер став кулер.");endMode();save()}},
  down(){if(holding)return;P.paste=P.paste||{r:0};holding=1;let t=performance.now();const f=n=>{if(!holding||!mode)return;P.paste.r=Math.min(18,P.paste.r+(n-t)/1000*(P.paste.r<5?9:6));t=n;const b=$("#rmBlob");const c=svg.querySelector('[data-t="cpu"]>g:last-child');if(!b||!c){if(P.paste.r>=.5)draw()}else{const r=P.paste.r,k=b.children;k[0].setAttribute("r",r);k[1].setAttribute("rx",r*.38);k[1].setAttribute("ry",r*.25);k[1].setAttribute("cx",-r*.3);k[1].setAttribute("cy",-r*.35)}requestAnimationFrame(f)};snd.hiss(.25,.05);requestAnimationFrame(f)},
  up(){if(!holding)return;holding=0;const s=ps();draw();save();if(s==="ok")say("g","Крапля в зеленому кільці","Натисни «Готово».");else if(s==="low")say("h","Ще замало","Тримай далі, доки край не зайде в зелене кільце.");else if(s==="much")say("er","Забагато пасти","Крапля більша за кільце. Натисни «Готово», витри її серветкою і повтори.")}},
 air:{z:ZD,say(){say("h","Продуй радіатор","Торкайся купок пилу або веди по них пальцем.")},art:()=>"",
  bar:()=>`<p class="rm-n">Лишилося купок пилу: <b>${P.dust}</b></p><button type="button" class="b p" data-a="blow">💨 Дмухнути</button>`,
  hit(x,y,any){const L=[...svg.querySelectorAll(".rm-du:not(.go)")];let b=null,bd=any?999:19;L.forEach(e=>{const d=DU[+e.dataset.d],q=Math.hypot(d[0]-x,d[1]-y);if(q<bd){bd=q;b=e}});if(!b)return;const d=DU[+b.dataset.d];b.classList.add("go");puff(d[0],d[1]);snd.hiss(.22,.22);setTimeout(()=>b.remove(),200);P.dust--;ui();save();
   if(!P.dust)setTimeout(()=>{say("g","Радіатор чистий","Повітря знову проходить між ребрами. Тепер увімкни ПК.");endMode();save()},650)},
  act(a){if(a==="blow"&&P.dust)this.hit(122,106,1)},brush:1},
 ram:{z:ZR,say(){say("h","Дотисни планку","Натисни на верхній і нижній край, доки обидві засувки не клацнуть.")},
  art:()=>[["0",58],["1",156]].map(([i,y])=>P.ram[i]?`<text x="206" y="${y+5}" font-size="10.5" font-weight="800" fill="#8ce99a" stroke="${INK}" stroke-width="2.5" paint-order="stroke">✓ клацнуло</text>`:`<g data-r="${i}" tabindex="0" role="button" aria-label="${i==="0"?"Верхній":"Нижній"} край планки" style="cursor:pointer"><rect x="160" y="${y-15}" width="46" height="30" rx="9" fill="#ffd43b33" stroke="#ffd43b" stroke-width="2" class="rm-ring"/><text x="210" y="${y+4}" font-size="12" font-weight="800" fill="#ffd43b" stroke="${INK}" stroke-width="2.5" paint-order="stroke">тисни</text></g>`).join(""),
  bar:()=>`<button type="button" class="b${P.ram[0]?"":" p"}" data-a="0"${P.ram[0]?" disabled":""}>⬇ Верхній край</button><button type="button" class="b${P.ram[1]?"":" p"}" data-a="1"${P.ram[1]?" disabled":""}>⬇ Нижній край</button>`,
  act(a){a=+a;if(P.ram[a])return;P.ram[a]=1;snd.click();draw();save();if(P.ram[0]&&P.ram[1])setTimeout(()=>{say("g","Клац! Планка стоїть рівно","Обидві засувки закриті. Тепер увімкни ПК.");endMode();save()},500)}}};

/* ---------- увімкнення ---------- */
/* телефон: під час запуску видно корпус і монітор, а потім і повідомлення під ними */
function view(e,b){if(!e||document.documentElement.classList.contains("k-embed")&&innerWidth>=900)return;const m=e.closest(".k-main");if(!m)return;const r=e.getBoundingClientRect(),q=m.getBoundingClientRect(),top=q.top+6,bot=Math.min(q.bottom,innerHeight)-8;let d=0;if(b==="start"){if(r.top<top||r.top>top+60)d=r.top-top;if(innerWidth>=600&&r.top>=top&&r.bottom<=bot)d=0}else if(r.bottom>bot)d=Math.min(r.bottom-bot,r.top-top);else if(r.top<top)d=r.top-top;if(Math.abs(d)>3)m.scrollBy({top:d,behavior:RM?"auto":"smooth"})}
function diag(){const c=P.c,h=(id,scr,t,x,on,o)=>Object.assign({ok:0,id,scr,t,x,on},o||{});
 if(!P.sw)return h("sw","off","Тиша","Лампочка на платі темна, вентилятори стоять. Струм навіть не заходить у комп'ютер.",0);
 if(!c.atx24)return h("atx24","off","Тиша","Лампочка на платі темна: блок живлення працює, а до плати струм не доходить.",0);
 if(!c.front)return h("front","off","Кнопка не діє","Зелена лампочка на платі світиться, тож струм є. Але плата не чує, що кнопку натиснули.",0);
 if(!P.cpu)return h("cpu","off","Нічого не відбувається","Струм є, а виконувати команди нема кому: сокет порожній.",0);
 if(!c.cpu8)return h("cpu8","nosig","Екран чорний, сигналів немає","Вентилятори крутяться, а процесор навіть не почав працювати.",1);
 if(!(P.ram[0]&&P.ram[1]))return h("ram","nosig","Піп… піп… піп…","Три довгі сигнали. Так плата скаржиться на оперативну пам'ять.",1,{beep:1});
 if(P.gpu&&!c.gpu8)return h("gpu8","pcie","Повідомлення на екрані","«Please connect PCIe power cable»: під'єднайте кабель живлення PCIe.",1);
 if(!c.video||(P.gpu&&c.video==="vm"))return h("video","nosig","Монітор: «Немає сигналу»","Комп'ютер працює, сигналів про помилку немає, але картинка до монітора не доходить.",1);
 if(!P.cool)return h("cool","hot","Аварійне вимкнення",`Процесор без кулера нагрівся до 105 °C за кілька секунд.`,0,{temp:105});
 if(c.fan!=="fan")return h("fan","fanerr","CPU Fan Error",c.fan?"Вентилятор крутиться, але плата не бачить його в роз'ємі процесора й зупинила запуск.":"Вентилятор на процесорі стоїть. Плата зупинила запуск, щоб нічого не згоріло.",1);
 if(!c.satap)return h("satap","nodisk","Диск не знайдено","Лампочка на диску темна: він навіть не ввімкнувся.",1);
 if(!c.satad)return h("satad","nodisk","Диск не знайдено","Лампочка на диску світиться, але плата його не бачить.",1);
 const s=ps();
 if(P.dust)return h("dust","hot","Перегрів, ПК вимкнувся","Вентилятор гуде щосили, а гаряче повітря не виходить.",0,{temp:97});
 if(s==="none")return h("paste","hot","Перегрів, ПК вимкнувся","Між процесором і кулером лишилося повітря, а воно погано передає тепло.",0,{temp:99});
 if(s==="old"||s==="used")return h("paste","hot","Перегрів, ПК вимкнувся","Радіатор ледь теплий, а процесор розпечений. Тепло застрягає між ними.",0,{temp:98});
 if(s==="low")return h("paste","hot","Перегрів, ПК вимкнувся","Паста вкрила лише середину процесора, краї перегрілися.",0,{temp:93});
 if(s==="much")return h("paste","hot","Паста на платі","Зайва паста витекла з-під кулера. Так лишати не можна: зніми кулер, витри й нанеси меншу краплю.",0,{temp:71});
 if(P.batt!=="ok")return h("batt","clock","Дата 01.01.2010","ПК запустився, але забув, який сьогодні день. Браузер не довіряє сайтам.",1);
 return{ok:1,scr:"desk",on:1,temp:44}}
async function heat(to){const t0=performance.now(),d=RM?1:1500;await new Promise(r=>{(function f(n){const k=Math.min(1,(n-t0)/d);P.temp=Math.round(28+(to-28)*k);const e=$("#rmT");if(!e)draw();else{e.textContent=P.temp+" °C";e.previousSibling.setAttribute("fill",P.temp>=90?"#b3261e":P.temp>60?"#b45309":"#276b2b")}k<1?requestAnimationFrame(f):r()})(t0)})}
async function power(){if(busy||mode)return;KIT.touch();hand=null;sel=null;
 if(P.on){P.on=0;P.scr="off";P.temp=0;if(F.mood==="win"&&!svc())F.mood=null;snd.note(320,.35,"sine",.15,90);say("i","ПК вимкнено","Тепер можна працювати всередині.");draw();save();return}
 busy=true;P.temp=0;P.scr="off";F.mood=svc()?"sad":null;const D=diag();snd.note(420,.07,"square",.12);say("i","Вмикаю…","Дивись на екран, лампочки й вентилятори.");
 view($(".rm-stage"),"start");
 const lives=!["sw","atx24","front","cpu"].includes(D.id);P.on=lives?1:0;draw();await wait(lives?700:900);
 if(lives){if(D.beep){P.scr="nosig";draw();for(let i=0;i<3;i++){snd.beep();fx("ПІП",150,40,{z:20,c:"#ffd43b",d:600});await wait(560)}}
  else if(["cpu8","gpu8","video"].includes(D.id)){P.scr=D.scr;draw();await wait(500)}
  else{P.scr="bios";draw();await wait(900);if(D.temp){if(D.id!=="cool"){P.scr="desk0";draw()}await heat(D.temp);if(!D.ok)await wait(400)}}}
 P.scr=D.scr;P.on=D.on;busy=false;last=D;
 if(!D.ok){snd.note(240,.3,"triangle",.18,140);F.fail=(F.fail||0)+1;if(F.won)F.exp=1;say("er",D.t,D.x)}
 else{F.mood="win";snd.win();fx("★",122,120,{z:40,c:"#ffd43b",up:60,d:1400});
  if(!svc()){if(F.exp)F.exp2=1;F.won=1;say("g","ПК працює, 44 °C!",F.exp2?"Дослід вдався: ти бачиш, за що відповідає кожен кабель.":"Кожен кабель на місці, процесор холодний. Тепер дослід: вимкни ПК, від'єднай будь-який кабель, увімкни й подивись, що зміниться.")}
  else act()}
 draw();save();view($("#rmMsg"),"nearest")}
function act(){const c=client(),st=P.bad===0?3:P.bad<=2?2:1,L=CL[F.k];F.done[F.i]=Math.max(F.done[F.i]||0,st);P.fixed=1;
 const nx=L.findIndex((x,i)=>!F.done[i]);
 say("g",`Полагоджено! <span class="rm-st" aria-label="Зірок: ${st} з 3">${"★".repeat(st)}${"☆".repeat(3-st)}</span>`,"",
 `<dl><dt>Причина</dt><dd>${c.why}</dd><dt>Зроблено</dt><dd>${c.did}</dd><dt>Порада</dt><dd>${c.tip}</dd>${st<3?`<dt>Зірки</dt><dd>${P.bad} ${P.bad===1?"зайва дія":P.bad<5?"зайві дії":"зайвих дій"}. Три зірки дають за ремонт без жодної.</dd>`:""}</dl>${nx>=0?`<button type="button" class="b p" data-go="${nx}">Наступний клієнт: ${L[nx].who} →</button>`:`<p class="rm-fin">🏁 Усіх клієнтів прийнято! Можна здавати роботу.</p>`}`)}
function go(i){if(busy||mode)return;F.i=i;P=F.p=pc(CL[F.k][i].st);F.mood="sad";hand=null;sel=null;miss={};hello();draw();save();view($(".rm-stage"),"start")}
const narrow=()=>innerWidth<900;
function hello(){if(svc())narrow()?say("i",client().who,`«${client().say}»`):say("i","Почни з огляду","Натисни «⚡ Увімкнути ПК» і подивись, що не так. Торкнись будь-якої деталі, щоб оглянути її.");
 else say("i",P.cpu?"Продовжуй збирати":"Почни з процесора",P.cpu?"Обери річ у лотку, потім торкнись її місця.":"Торкнись його в лотку, а потім сокета на платі. Помилишся, нічого не згорить.")}
function again(){if(busy||mode)return;KIT.touch();hand=null;sel=null;miss={};if(svc()){P=F.p=pc(client().st);F.mood="sad"}else{const f=fresh("kabeli");["won","exp","exp2","fail"].forEach(k=>{if(F[k])f[k]=F[k]});Object.keys(F).forEach(k=>delete F[k]);Object.assign(F,f);P=F.p}hello();draw();save()}

/* ---------- кліки ---------- */
const xy=e=>{const r=svg.getBoundingClientRect(),k=Math.max(cam[2]/r.width,cam[3]/r.height),ox=(r.width-cam[2]/k)/2,oy=(r.height-cam[3]/k)/2;return[cam[0]+(e.clientX-r.left-ox)*k,cam[1]+(e.clientY-r.top-oy)*k,k]};
function near(e){/* штекер у руці: палець може влучити поруч, беремо найближчий роз'єм */const[x,y,k]=xy(e);let b=null,bd=Math.max(20,26*k);Object.keys(SK).forEach(id=>{if((id==="gpu8"||id==="vg")&&!P.gpu)return;const o=SK[id],d=Math.hypot(Math.max(0,Math.abs(x-o.x)-o.w/2),Math.max(0,Math.abs(y-o.y)-o.h/2));if(d<bd){bd=d;b=id}});return b}
function hit(e){if(busy)return;KIT.touch();const t=e.target.closest?e.target:null;
 if(mode){const r=t&&t.closest("[data-r]");if(r)return mode.act(r.dataset.r);if(mode===MODES.cpu)return mode.stage();return}
 const g=t&&t.closest("[data-t]"),l=t&&t.closest("[data-l]"),s=t&&t.closest("[data-s]");
 if(g&&g.dataset.t==="pow")return power();
 if(g&&(g.dataset.t==="mon"||g.dataset.t==="man")&&!hand)return look(g.dataset.t);
 if(P.on)return offFirst();
 if(hand&&CB[hand]){const id=e.clientX!=null&&e.detail!==0?near(e):s&&s.dataset.s;if(id)return socket(id);if(l&&l.dataset.l!==hand)return take(l.dataset.l);say("w","Сюди кабель не вставиш",`Шукай жовту рамку. Штекер: ${CB[hand].f}.`);return}
 if(hand){const id=g?g.dataset.t:s?({fan:"cool",sys:"cool"})[s.dataset.s]||s.dataset.s:null;if(hand==="cool"&&id==="cool")return;if(id)return use(id);return}
 if(l)return take(l.dataset.l);if(s)return socket(s.dataset.s);if(g)return look(g.dataset.t);sel=null}

/* ---------- розмітка ---------- */
const CSS=`#fixV{display:grid;gap:10px;padding:10px 12px 14px;align-items:start}#fixV[hidden]{display:none}
#fixV .rm-stage{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#cfdcff;min-width:0}
#rmS{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}#rmS.md{touch-action:none}#rmS text{font-family:var(--f-body)}#rmS [tabindex]{cursor:pointer;outline:none}#rmS [tabindex]:focus-visible{outline:3px solid #ffb020;outline-offset:1px}
.rm-fan{transform-box:view-box;transform-origin:0 0}#rmS.on .rm-fan{animation:rmF .5s linear infinite}#rmS.on.nofan #rmCool .rm-fan{animation:none}@keyframes rmF{to{transform:rotate(360deg)}}
.rm-ring{animation:rmR 1s ease-in-out infinite alternate}@keyframes rmR{from{opacity:.45}to{opacity:1}}
.rm-sway{animation:rmW 1.4s ease-in-out infinite alternate}@keyframes rmW{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.rm-cab.new{animation:rmN .5s}@keyframes rmN{from{opacity:0}}.rm-du.go{opacity:.2;transition:opacity .2s}
.rm-joy{animation:rmJ .5s ease-in-out 4 alternate}@keyframes rmJ{to{transform:translateY(-7px)}}g.rm-joy[transform]{animation:none}
.rm-shake{animation:rmS .09s linear 5 alternate}@keyframes rmS{to{transform:translateX(6px)}}
.rm-side{display:grid;gap:10px;min-width:0;align-content:start}
#rmCl[hidden]{display:none}#rmCl{background:#fff3bf;color:#1b1e28;border-radius:14px;padding:9px 12px;font-size:16px;line-height:1.4}#rmCl p{margin:0}.rm-q{display:flex;gap:6px;margin-bottom:7px}.rm-q button{flex:0 1 58px;min-width:0;height:44px;border:2px solid #d0b95a;border-radius:12px;background:#fff;color:#1b1e28;display:grid;place-content:center;justify-items:center;line-height:1.05;padding:0}.rm-q b{font:800 16px var(--f-display)}.rm-q i{font-style:normal;font-size:13px;color:#8a5a00;letter-spacing:-1px}.rm-q .ok{background:#e3f3e4;border-color:#276b2b}.rm-q .ok i{color:#276b2b}.rm-q .cur{border-color:#b3410b;box-shadow:0 0 0 2px #b3410b}
.rm-msg{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-left:7px solid var(--acc);border-radius:14px;padding:10px 13px;display:grid;gap:3px;min-height:74px;align-content:start}.rm-msg>b{font:800 17px/1.3 var(--f-body)}.rm-msg>span{font-size:16px;line-height:1.42}
.rm-msg.g{border-left-color:#2f9e44;background:color-mix(in srgb,#2f9e44 11%,var(--surface))}.rm-msg.er{border-left-color:#e03131;background:color-mix(in srgb,#e03131 9%,var(--surface))}.rm-msg.w{border-left-color:#f08c00;background:color-mix(in srgb,#f08c00 11%,var(--surface))}.rm-msg.h{border-left-color:#ffb020}
.rm-msg dl{margin:4px 0 6px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 10px;font-size:16px;line-height:1.4}.rm-msg dt{font-weight:800}.rm-msg dd{margin:0}.rm-st{color:#a35c00;letter-spacing:2px;font-size:20px}@media (prefers-color-scheme:dark){.rm-st{color:#ffd43b}}.rm-fin{margin:2px 0;font-weight:800;font-size:16px}
.rm-tray{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:7px}.rm-tray button[data-h]{display:grid;justify-items:center;align-content:center;gap:3px;min-height:72px;border:2px solid var(--line);border-bottom-width:5px;background:var(--surface);color:var(--ink);border-radius:14px;padding:5px 3px;font:800 13px/1.15 var(--f-body)}.rm-tray button[data-h] svg{width:52px;height:34px}.rm-tray button.hand{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,var(--surface))}
.rm-tray.md{grid-template-columns:1fr 1fr}.rm-tray .hold{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none}.rm-n{margin:0;align-self:center;font-size:16px}
#fixV .b{min-height:50px;border:2px solid var(--line);border-bottom-width:5px;border-radius:14px;background:var(--surface);color:var(--ink);font:800 16px/1.2 var(--f-body);padding:8px 12px}#fixV .b.p{background:#5b3cc4;border-color:#3d2590;color:#fff}#fixV .b:disabled{opacity:.5}#fixV .rm-msg .b{justify-self:start}
.rm-act[hidden]{display:none}.rm-act{display:grid;grid-template-columns:1fr auto auto;gap:8px}#rmPow.off{background:#39445c;border-color:#18202f}#rmSnd,#rmAgain{min-width:50px}
@media (min-width:900px),(min-width:600px) and (orientation:landscape){#fixV{grid-template-columns:min(64%,calc((100dvh - 100px)*1.2)) minmax(0,1fr)}}
@media (max-width:899px){#rmCl p{display:none}#rmCl{order:5}.rm-q{margin:0}}
@media (max-width:899px) and (min-width:600px) and (orientation:portrait){.rm-tray{grid-template-columns:repeat(auto-fill,minmax(100px,1fr))}#fixV .rm-stage{width:min(100%,calc((100dvh - 440px)*1.2));margin:0 auto}}
@media (min-width:600px) and (max-height:500px){#fixV{grid-template-columns:calc((100dvh - 104px)*1.2) minmax(0,1fr)}#fixV .rm-stage{position:sticky;top:6px}}
@media (prefers-reduced-motion:reduce){#fixV *{animation:none!important}}`;
function mount(box){if(svg)return;const st=document.createElement("style");st.textContent=CSS;document.head.append(st);
 box.innerHTML=`<div class="rm-stage"><svg id="rmS" viewBox="0 0 480 400" role="group" aria-label="Відкритий корпус комп'ютера, монітор і клієнт"></svg></div><div class="rm-side"><div id="rmCl"></div><div id="rmMsg" class="rm-msg" role="status" aria-live="polite"></div><div id="rmTray" class="rm-tray"></div><div class="rm-act"><button type="button" class="b p" id="rmPow">⚡ Увімкнути ПК</button><button type="button" class="b" id="rmAgain" title="Почати цей ПК спочатку" aria-label="Почати цей ПК спочатку">↺</button><button type="button" class="b" id="rmSnd">🔊</button></div></div>`;
 svg=$("#rmS");svg.addEventListener("click",hit);
 svg.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const t=e.target.closest("[tabindex]");if(!t)return;e.preventDefault();const k=["s","t","l","r"].find(q=>t.dataset[q]!=null),v=t.dataset[k];hit({target:t,detail:0});const n=svg.querySelector(`[data-${k}="${v}"]`);if(n)n.focus()});
 let pr=0;svg.addEventListener("pointerdown",e=>{if(busy||!mode)return;pr=1;if(mode.down)mode.down();if(mode.hit){const[x,y]=xy(e);mode.hit(x,y)}});
 svg.addEventListener("pointermove",e=>{if(pr&&mode&&mode.brush&&!busy){const[x,y]=xy(e);mode.hit(x,y)}});
 const up=()=>{pr=0;if(holding)MODES.paste.up()};addEventListener("pointerup",up);addEventListener("pointercancel",up);addEventListener("blur",up);
 svg.addEventListener("contextmenu",e=>{if(mode)e.preventDefault()});svg.addEventListener("touchstart",e=>{if(mode)e.preventDefault()},{passive:false});
 const tr=$("#rmTray");tr.addEventListener("click",e=>{const h=e.target.closest("[data-h]"),a=e.target.closest("[data-a]");if(h)return take(h.dataset.h);if(a&&mode&&!busy&&a.dataset.a!=="hold"){KIT.touch();mode.act(a.dataset.a)}});
 tr.addEventListener("pointerdown",e=>{if(e.target.closest(".hold")&&mode&&!busy){e.preventDefault();MODES.paste.down()}});tr.addEventListener("contextmenu",e=>{if(e.target.closest(".hold"))e.preventDefault()});
 tr.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&e.target.closest(".hold")&&mode){e.preventDefault();if(!e.repeat)MODES.paste.down()}});tr.addEventListener("keyup",e=>{if(holding)MODES.paste.up()});
 $("#rmPow").onclick=power;$("#rmAgain").onclick=again;$("#rmSnd").onclick=()=>{snd.toggle();ui();if(!snd.mute)snd.click()};
 $("#rmCl").addEventListener("click",e=>{const b=e.target.closest("[data-cl]");if(b){KIT.touch();go(+b.dataset.cl)}});$("#rmMsg").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){KIT.touch();go(+b.dataset.go)}})}
function show(f,cb){F=f;P=F.p;onSave=cb;hand=sel=mode=null;busy=false;holding=0;miss={};if(P.on&&!P.fixed){P.on=0;P.scr="off";P.temp=0}cam=HOME.slice();svg.setAttribute("viewBox",HOME.join(" "));if(svc()&&P.fixed)act();else hello();draw()}

/* ---------- набори завдань ---------- */
const S3=n=>()=>Object.values(F.done).filter(x=>x===3).length>=n,D=i=>()=>!!F.done[i];
const SETS={
 kabeli:{name:"5 клас. Паста й кабелі: підготуй ПК до запуску",cls:5,lvl:2,norm:12,rem:1,
  story:"Відкритий корпус, а поруч процесор, термопаста, кулер і жмут кабелів. Обери річ у лотку, потім торкнись її місця. Коли ввімкнеш, комп'ютер сам покаже, чого бракує.",
  tasks:[
  {t:"Постав <b>процесор</b>: його трикутник має збігтися з трикутником на сокеті.",ok:()=>!!P.cpu},
  {bit:{say:"Термопаста тримає кулер, як клей.",ok:false,why:"Кулер тримають кріплення. Паста заповнює дрібні щілини, щоб тепло швидше йшло в радіатор."},t:"Нанеси <b>термопасту</b>: крапля завбільшки з горошину.",ok:()=>ps()==="ok"},
  {t:"Постав <b>кулер</b> на процесор так, щоб паста вкрила всю кришку.",ok:()=>!!P.cool&&ps()==="ok"},
  {t:"Подай струм: <b>головний кабель</b> до плати й кабель <b>CPU</b> до процесора.",ok:()=>!!P.c.atx24&&!!P.c.cpu8},
  {t:"Під'єднай <b>диск</b> двома кабелями: струм і дані.",hint:"порівняй ширину штекера й роз'єму",ok:()=>!!P.c.satap&&!!P.c.satad},
  {t:"Під'єднай <b>вентилятор</b> кулера в CPU_FAN і <b>кнопку</b> корпуса в F_PANEL.",ok:()=>P.c.fan==="fan"&&!!P.c.front},
  {t:"<b>Увімкни ПК</b>: він має завантажитися й лишитися холоднішим за 60 °C.",ok:()=>!!F.won},
  {t:"<b>Дослід:</b> вимкни ПК, від'єднай один кабель, увімкни й подивись. Потім поверни кабель і ввімкни знову.",hint:"щоб від'єднати, торкнись штекера двічі",ok:()=>!!F.exp2}]},
 svc2:{name:"5 клас. Сервісний центр: ще 5 клієнтів",cls:5,lvl:3,norm:18,rem:1,
  story:"У майстерні черга, а купувати нічого не треба: усе лагодиться руками. Увімкни ПК, подивись і послухай, оглянь деталі та знайди причину. Перед ремонтом вимикай комп'ютер.",
  tasks:[
  {bit:{say:"Якщо комп'ютер не вмикається, потрібен новий.",ok:false,why:"Часто винні вимикач, кабель або пил. Спершу перевір просте й безкоштовне."},t:"Клієнт 1: поверни до життя ПК, який <b>мовчить</b>.",ok:D(0)},
  {t:"Клієнт 2: знайди, чому ПК <b>не бачить диска</b>.",hint:"подивись, чи нічого не висить вільно",ok:D(1)},
  {t:"Клієнт 3: зупини <b>перегрів</b>.",ok:D(2)},
  {t:"Клієнт 4: з'ясуй, чому ПК <b>пищить</b>, і полагодь без нових деталей.",ok:D(3)},
  {t:"Клієнт 5: поверни <b>зображення</b> на монітор.",hint:"куди йде кабель монітора?",ok:D(4)},
  {t:"Точний майстер: щонайменше <b>3 ремонти на ★★★</b>, без зайвих дій.",hint:"торкнись номера клієнта, щоб повторити ремонт",ok:S3(3)}]},
 svc3:{name:"8 клас. Складна діагностика: 6 клієнтів",cls:8,lvl:3,norm:20,rem:1,
  story:"Напередодні фіналу Ліги зламалися шість комп'ютерів. Симптоми схожі, а причини різні. Дивись на лампочки, екран і температуру, звужуй коло й лагодь лише несправне.",
  tasks:[
  {bit:{say:"Екран чорний, отже зламався монітор.",ok:false,why:"Чорний екран буває й тоді, коли не працюють процесор, пам'ять, відеокарта або кабель. Монітор лише показує."},t:"Клієнт 1: <b>екран чорний</b>, сигналів немає. Знайди причину.",ok:D(0)},
  {t:"Клієнт 2: ПК <b>забуває дату</b>. Полагодь.",hint:"що живить годинник, коли ПК вимкнено?",ok:D(1)},
  {bit:{say:"Що більше термопасти, то холодніший процесор.",ok:false,why:"Потрібен тонкий шар. Зайва паста витікає на плату, а товстий шар передає тепло гірше за метал."},t:"Клієнт 3: пилу немає, а ПК <b>перегрівається</b>. Виправ.",ok:D(2)},
  {t:"Клієнт 4: прочитай <b>повідомлення англійською</b> й виконай, що воно просить.",ok:D(3)},
  {t:"Клієнт 5: вентилятор крутиться, а плата пише <b>CPU Fan Error</b>. Чому?",hint:"прочитай написи біля роз'ємів",ok:D(4)},
  {t:"Клієнт 6: тут <b>дві поломки</b>. Знайди обидві.",ok:D(5)},
  {t:"Точний майстер: щонайменше <b>4 ремонти на ★★★</b>, без зайвих дій.",hint:"торкнись номера клієнта, щоб повторити ремонт",ok:S3(4)}]}};
return{SETS,fresh,mount,show,get F(){return F},get P(){return P},get busy(){return busy},SK,RS,CB}
})();
