/* Барвинка · бібліотека: власні розмальовки (SVG), генератори мандал і вишиванок, піксель-код, наліпки. */
(function(){
"use strict";
const SW=5;
function wrap(body,sw){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600"><g fill="none" stroke="#000" stroke-width="'+(sw||SW)+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>'}
const f=n=>Math.round(n*10)/10;
function petals(cx,cy,r,len,n,w,rot){let s="";for(let i=0;i<n;i++){const a=(rot||0)+i*2*Math.PI/n,d=w/r;
  const p1=[cx+r*Math.cos(a-d),cy+r*Math.sin(a-d)],p2=[cx+r*Math.cos(a+d),cy+r*Math.sin(a+d)],t=[cx+(r+len)*Math.cos(a),cy+(r+len)*Math.sin(a)];
  const c1=[cx+(r+len*.55)*Math.cos(a-d*1.6),cy+(r+len*.55)*Math.sin(a-d*1.6)],c2=[cx+(r+len*.55)*Math.cos(a+d*1.6),cy+(r+len*.55)*Math.sin(a+d*1.6)];
  s+='<path d="M'+f(p1[0])+' '+f(p1[1])+' Q'+f(c1[0])+' '+f(c1[1])+' '+f(t[0])+' '+f(t[1])+' Q'+f(c2[0])+' '+f(c2[1])+' '+f(p2[0])+' '+f(p2[1])+'"/>'}return s}
function star(cx,cy,R,r,n){n=n||5;let d="";for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;d+=(i?"L":"M")+f(cx+q*Math.cos(a))+" "+f(cy+q*Math.sin(a))}return'<path d="'+d+'Z"/>'}
function cloud(x,y,s){s=s||1;return'<path d="M'+x+' '+y+' q'+f(-30*s)+' 0 '+f(-30*s)+' '+f(-24*s)+' q0 '+f(-26*s)+' '+f(30*s)+' '+f(-24*s)+' q'+f(8*s)+' '+f(-30*s)+' '+f(44*s)+' '+f(-26*s)+' q'+f(30*s)+' '+f(-16*s)+' '+f(52*s)+' '+f(12*s)+' q'+f(34*s)+' '+f(-2*s)+' '+f(30*s)+' '+f(32*s)+' q'+f(-2*s)+' '+f(30*s)+' '+f(-32*s)+' '+f(30*s)+'Z"/>'}
function flower(x,y,r,stem){return(stem?'<path d="M'+x+' '+(y+r*1.6)+' V'+stem+'"/><path d="M'+x+' '+(y+r*2.6)+' q'+r*1.6+' '+(-r*.8)+' '+r*2.2+' '+r*.3+' q'+(-r*1.4)+' '+r*.9+' '+(-r*2.2)+' '+(-r*.3)+'Z"/>':"")+'<circle cx="'+x+'" cy="'+y+'" r="'+r*.6+'"/>'+petals(x,y,r*.6,r*1.1,6,r*.32,-Math.PI/2)}
function sun(x,y,r){let s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';for(let i=0;i<10;i++){const a=i*Math.PI/5;s+='<path d="M'+f(x+(r+10)*Math.cos(a))+' '+f(y+(r+10)*Math.sin(a))+' L'+f(x+(r+26)*Math.cos(a))+' '+f(y+(r+26)*Math.sin(a))+'"/>'}return s}

/* ---------- власні розмальовки ---------- */
const P=[];
P.push({id:"bulbyk",t:"Бульбик-детектив",cat:"heroes",lv:1,svg:()=>wrap(
 sun(90,90,38)+cloud(640,110,1.1)+
 '<path d="M0 540 Q200 515 400 545 T800 530"/>'+
 '<ellipse cx="400" cy="370" rx="150" ry="135"/><path d="M400 235 V505"/>'+
 '<circle cx="333" cy="318" r="26"/><circle cx="467" cy="318" r="26"/><circle cx="318" cy="410" r="22"/><circle cx="482" cy="410" r="22"/><circle cx="355" cy="465" r="16"/><circle cx="445" cy="465" r="16"/>'+
 '<path d="M330 251 A72 72 0 1 1 470 251"/>'+
 '<circle cx="372" cy="205" r="17"/><circle cx="428" cy="205" r="17"/><circle cx="376" cy="208" r="6"/><circle cx="424" cy="208" r="6"/>'+
 '<path d="M382 236 Q400 250 418 236"/>'+
 '<path d="M318 160 Q325 92 400 88 Q475 92 482 160"/><ellipse cx="400" cy="162" rx="104" ry="15"/><path d="M332 132 Q400 118 468 132"/>'+
 '<path d="M548 350 Q575 330 595 322"/><circle cx="640" cy="300" r="46"/><circle cx="640" cy="300" r="34"/><path d="M622 286 Q630 276 642 274"/><path d="M604 330 L566 372 L578 384 L616 342"/>'+
 '<path d="M345 495 L328 528"/><path d="M455 495 L472 528"/><ellipse cx="320" cy="534" rx="26" ry="12"/><ellipse cx="480" cy="534" rx="26" ry="12"/>'+
 flower(120,470,22,525)+flower(700,465,20,522))});

P.push({id:"maskobot",t:"Маскобот на чергуванні",cat:"heroes",lv:1,svg:()=>wrap(
 star(110,110,34,15)+star(690,90,28,12)+star(660,220,20,9)+
 '<path d="M400 120 V82"/><circle cx="400" cy="68" r="15"/>'+
 '<rect x="300" y="120" width="200" height="150" rx="24"/><rect x="314" y="160" width="172" height="52" rx="16"/>'+
 '<circle cx="364" cy="186" r="14"/><circle cx="436" cy="186" r="14"/><path d="M370 238 Q400 256 430 238"/>'+
 '<rect x="372" y="270" width="56" height="26" rx="6"/>'+
 '<rect x="270" y="296" width="260" height="180" rx="28"/><rect x="320" y="322" width="160" height="92" rx="12"/>'+
 '<path d="M400 392 C360 366 366 336 388 342 C396 344 400 352 400 356 C400 352 404 344 412 342 C434 336 440 366 400 392Z"/>'+
 '<circle cx="335" cy="446" r="12"/><circle cx="375" cy="446" r="12"/><rect x="410" y="436" width="80" height="20" rx="10"/>'+
 '<path d="M270 320 Q220 330 208 392"/><path d="M270 350 Q236 360 232 398"/><circle cx="216" cy="412" r="22"/>'+
 '<path d="M530 320 Q590 300 610 246"/><path d="M530 350 Q596 334 632 260"/><circle cx="624" cy="236" r="22"/>'+
 '<rect x="312" y="476" width="56" height="54" rx="10"/><rect x="432" y="476" width="56" height="54" rx="10"/>'+
 '<rect x="296" y="526" width="88" height="28" rx="14"/><rect x="416" y="526" width="88" height="28" rx="14"/>'+
 '<path d="M0 566 H800"/>'+cloud(150,520,.8))});

/* Байтик-винахідник: герой urokinfo (цуценя з окулярами-гоглами, ключем і хвостом-пружинкою) */
function bGear(cx,cy,r,n){let d="";const t=r*0.22;for(let i=0;i<n;i++){const a0=i*2*Math.PI/n,a1=a0+Math.PI/n*0.5,a2=a0+Math.PI/n,a3=a0+Math.PI/n*1.5;
 const pt=(a,R)=>f(cx+R*Math.cos(a))+" "+f(cy+R*Math.sin(a));d+=(i?"L":"M")+pt(a0,r)+" L"+pt(a1-0.05,r+t)+" L"+pt(a2+0.05,r+t)+" L"+pt(a3,r)+" L"+pt(a0+2*Math.PI/n,r)}
 return '<path d="'+d+'Z"/><circle cx="'+cx+'" cy="'+cy+'" r="'+f(r*0.38)+'"/>'}
function bNut(cx,cy,r){let d="";for(let i=0;i<6;i++){const a=i*Math.PI/3;d+=(i?"L":"M")+f(cx+r*Math.cos(a))+" "+f(cy+r*Math.sin(a))}return '<path d="'+d+'Z"/><circle cx="'+cx+'" cy="'+cy+'" r="'+f(r*.45)+'"/>'}
function bBaitik(){return ''+
 // хвіст-пружинка
 '<path d="M476 432 C506 440 530 420 520 402 C510 388 492 404 506 414 C530 428 556 396 546 374"/><circle cx="544" cy="366" r="9"/>'+
 // тулуб і животик
 '<ellipse cx="400" cy="388" rx="86" ry="92"/><ellipse cx="400" cy="392" rx="46" ry="56"/>'+
 // пояс з інструментами
 '<path d="M318 424 Q400 446 482 424 L486 448 Q400 472 314 448 Z"/><rect x="386" y="432" width="28" height="22" rx="5"/>'+
 '<rect x="330" y="446" width="26" height="30" rx="5"/><path d="M340 446 V420 M346 446 V420"/>'+
 // лапи
 '<path d="M356 462 L348 520 M386 476 L384 520"/><ellipse cx="360" cy="528" rx="30" ry="14"/>'+
 '<path d="M414 476 L416 520 M444 462 L452 520"/><ellipse cx="440" cy="528" rx="30" ry="14"/>'+
 '<path d="M352 528 V536 M366 530 V538"/><path d="M434 530 V538 M448 528 V536"/>'+
 // ліва рука з ключем
 '<path d="M335 329 Q290 316 266 284 M320 362 Q284 352 252 302"/><circle cx="254" cy="284" r="20"/>'+
 '<path d="M244 268 L230 190 M260 266 L246 188"/><path d="M226 198 Q212 168 234 150 L240 172 L254 168 L250 146 Q274 156 264 194 Z"/>'+
 // права рука на боці
 '<path d="M468 334 Q512 316 530 282 M481 364 Q520 350 546 297"/><circle cx="542" cy="280" r="20"/>'+
 // комір із шестернею
 '<path d="M334 280 Q400 312 466 280 L470 298 Q400 330 330 298 Z"/>'+
 // голова
 '<path d="M323 152 Q306 96 290 58 Q330 70 338 140"/>'+
 '<path d="M467 144 Q520 104 546 128 Q556 182 522 222 Q506 230 486 228"/>'+
 '<ellipse cx="400" cy="200" rx="98" ry="84"/>'+
 '<path d="M330 190 Q336 166 368 170 Q394 180 388 212 Q368 230 342 220 Q326 206 330 190 Z"/>'+
 '<circle cx="364" cy="198" r="13"/><circle cx="368" cy="201" r="5"/><circle cx="436" cy="198" r="13"/><circle cx="440" cy="201" r="5"/>'+
 '<ellipse cx="400" cy="250" rx="50" ry="32"/>'+
 '<path d="M385 228 Q400 219 415 228 Q409 242 400 244 Q391 242 385 228 Z"/><path d="M400 244 V252 M376 254 Q400 272 424 254"/><path d="M388 262 Q400 292 412 262"/>'+
 // окуляри-гогли на лобі
 '<circle cx="362" cy="130" r="22"/><circle cx="362" cy="130" r="11"/>'+
 '<circle cx="438" cy="130" r="22"/><circle cx="438" cy="130" r="11"/><path d="M384 128 Q400 118 416 128"/>'}
P.push({id:"baitik",t:"Байтик-винахідник",cat:"heroes",lv:2,svg:()=>wrap(
 bGear(105,120,42,10)+bGear(172,196,24,8)+bNut(690,262,20)+bNut(96,330,16)+
 '<circle cx="655" cy="110" r="36"/><path d="M640 144 V162 H670 V144"/><path d="M642 170 H668 M645 178 H665"/><path d="M645 118 Q655 98 665 118"/>'+
 '<path d="M600 92 L582 82 M600 128 L580 134 M710 92 L728 82 M710 128 L730 134 M655 58 V40"/>'+
 '<path d="M0 580 Q200 566 400 580 T800 574 V600 H0 Z"/>'+
 '<rect x="598" y="470" width="132" height="60" rx="8"/><path d="M598 492 H730"/><path d="M642 470 V452 H686 V470"/><rect x="646" y="482" width="36" height="22" rx="4"/>'+
 bBaitik())});
P.push({id:"baitik-hero",t:"Знайомся: Байтик",cat:"heroes",lv:1,svg:()=>wrap(bBaitik())});

P.push({id:"raketa",t:"Ракета летить до Місяця",cat:"space",lv:2,svg:()=>wrap(
 '<path d="M400 60 C455 110 478 200 470 330 L330 330 C322 200 345 110 400 60Z"/><path d="M352 140 H448"/>'+
 '<circle cx="400" cy="210" r="36"/><circle cx="400" cy="210" r="24"/><circle cx="400" cy="280" r="14"/>'+
 '<path d="M330 260 L270 360 L330 345Z"/><path d="M470 260 L530 360 L470 345Z"/><rect x="345" y="330" width="110" height="34" rx="8"/>'+
 '<path d="M360 364 Q365 430 400 470 Q435 430 440 364Z"/><path d="M380 364 Q384 410 400 432 Q416 410 420 364Z"/>'+
 '<circle cx="650" cy="150" r="70"/><path d="M612 110 A40 40 0 0 0 610 196"/><circle cx="665" cy="130" r="12"/><circle cx="680" cy="185" r="9"/>'+
 '<circle cx="140" cy="430" r="62"/><ellipse cx="140" cy="430" rx="112" ry="24"/>'+
 star(160,120,32,14)+star(560,350,24,10)+star(250,240,18,8)+star(700,470,30,13)+star(520,520,16,7)+
 '<circle cx="90" cy="250" r="8"/><circle cx="300" cy="520" r="8"/><circle cx="600" cy="40" r="7"/>'+
 '<path d="M240 590 Q300 540 380 560 Q460 520 520 590"/>')});

P.push({id:"khatynka",t:"Хатинка біля лісу",cat:"nature",lv:1,svg:()=>wrap(
 sun(680,90,40)+cloud(250,110,1)+
 '<path d="M0 470 Q180 440 400 470 T800 455"/>'+
 '<rect x="250" y="270" width="260" height="200"/><path d="M220 280 L380 160 L540 280Z"/><rect x="460" y="170" width="34" height="70"/>'+
 '<path d="M478 160 q-14 -20 6 -32 q-4 -26 24 -26"/>'+
 '<rect x="350" y="360" width="64" height="110" rx="6"/><circle cx="400" cy="420" r="5"/>'+
 '<rect x="276" y="310" width="56" height="56" rx="4"/><path d="M304 310 V366 M276 338 H332"/>'+
 '<rect x="432" y="310" width="56" height="56" rx="4"/><path d="M460 310 V366 M432 338 H488"/><circle cx="380" cy="222" r="20"/>'+
 '<path d="M382 470 Q370 520 330 600"/><path d="M414 470 Q430 520 470 600"/>'+
 '<rect x="105" y="380" width="30" height="95"/><circle cx="120" cy="330" r="62"/><circle cx="92" cy="320" r="10"/><circle cx="140" cy="300" r="9"/><circle cx="135" cy="352" r="9"/>'+
 '<path d="M620 470 V340 M560 470 V345"/>'+'<path d="M545 345 H700 M545 410 H700"/>'+'<path d="M650 470 V340 M680 470 V340 M590 470 V345"/>'+
 flower(240,530,16)+flower(560,540,18)+flower(700,520,14))});

P.push({id:"metelyk",t:"Метелик на квітці",cat:"nature",lv:2,svg:()=>wrap(
 '<path d="M400 160 C360 80 220 60 200 140 C185 210 280 260 392 250Z"/><path d="M400 160 C440 80 580 60 600 140 C615 210 520 260 408 250Z"/>'+
 '<path d="M392 260 C300 270 230 330 260 390 C290 440 370 400 396 330Z"/><path d="M408 260 C500 270 570 330 540 390 C510 440 430 400 404 330Z"/>'+
 '<ellipse cx="400" cy="250" rx="16" ry="100"/><circle cx="400" cy="138" r="20"/><path d="M392 120 Q370 70 340 60"/><path d="M408 120 Q430 70 460 60"/>'+
 '<circle cx="336" cy="60" r="8"/><circle cx="464" cy="60" r="8"/>'+
 '<circle cx="270" cy="150" r="28"/><circle cx="530" cy="150" r="28"/><circle cx="320" cy="205" r="16"/><circle cx="480" cy="205" r="16"/>'+
 '<circle cx="305" cy="340" r="22"/><circle cx="495" cy="340" r="22"/><path d="M232 120 Q250 105 270 106"/><path d="M568 120 Q550 105 530 106"/>'+
 '<path d="M400 350 V600"/>'+
 '<path d="M400 460 Q470 410 540 440 Q480 490 400 480"/><path d="M400 520 Q330 470 260 500 Q320 548 400 540"/>'+
 flower(130,430,30,600)+flower(680,450,26,600))});

P.push({id:"soniashnyky",t:"Соняшники в полі",cat:"nature",lv:3,svg:()=>wrap(
 sun(700,80,36)+cloud(200,90,.9)+'<path d="M0 420 Q150 380 300 410 T600 400 T800 410"/>'+
 '<path d="M0 500 Q200 470 400 500 T800 490"/>'+
 '<path d="M200 300 Q195 420 205 600"/><path d="M400 230 Q405 400 398 600"/><path d="M600 320 Q598 450 606 600"/>'+
 '<path d="M202 430 q-70 -30 -96 10 q50 20 96 -10Z"/><path d="M400 380 q80 -40 110 0 q-60 30 -110 0Z"/><path d="M604 460 q-80 -20 -100 20 q60 20 100 -20Z"/>'+
 '<circle cx="200" cy="250" r="38"/><circle cx="200" cy="250" r="22"/>'+petals(200,250,38,46,12,11,0)+
 '<circle cx="400" cy="170" r="46"/><circle cx="400" cy="170" r="27"/>'+petals(400,170,46,54,14,11,.2)+
 '<circle cx="600" cy="270" r="34"/><circle cx="600" cy="270" r="20"/>'+petals(600,270,34,42,12,10,.1))});

P.push({id:"okean",t:"Підводний світ",cat:"nature",lv:2,svg:()=>wrap(
 '<path d="M0 520 Q120 495 240 520 T480 515 T800 520"/>'+
 '<ellipse cx="290" cy="230" rx="110" ry="68"/><path d="M398 230 L480 175 L470 230 L480 285Z"/><circle cx="230" cy="215" r="16"/><circle cx="226" cy="215" r="5"/>'+
 '<path d="M200 252 Q225 268 248 252"/><path d="M290 165 Q320 130 350 172"/><path d="M300 298 Q320 320 345 292"/><path d="M290 172 Q300 230 290 296"/><path d="M330 175 Q340 230 330 290"/>'+
 '<ellipse cx="600" cy="390" rx="78" ry="46"/><path d="M676 390 L736 350 L730 390 L736 430Z"/><circle cx="560" cy="380" r="11"/><path d="M600 346 V434 M630 350 V430"/>'+
 '<path d="M80 520 Q50 470 80 420 Q110 370 80 320 Q60 290 80 250"/><path d="M110 520 Q140 470 110 420 Q80 370 110 330"/>'+
 '<path d="M720 520 Q700 470 730 430 Q760 390 730 350"/>'+
 star(470,520,38,17)+'<path d="M600 540 Q600 490 640 480 Q680 490 680 540Z"/><path d="M620 540 L630 488 M660 540 L650 488"/>'+
 '<circle cx="460" cy="140" r="14"/><circle cx="490" cy="100" r="10"/><circle cx="470" cy="62" r="7"/><circle cx="160" cy="160" r="12"/><circle cx="140" cy="120" r="8"/>'+
 '<path d="M300 560 q20 -30 40 0 q20 -30 40 0"/>')});

P.push({id:"kotyk",t:"Котик і клубочок",cat:"animals",lv:2,svg:()=>wrap(
 '<path d="M0 520 H800"/><ellipse cx="420" cy="545" rx="300" ry="36"/>'+
 '<path d="M320 500 Q260 420 300 330 Q330 280 400 280 Q470 280 500 330 Q540 420 480 500Z"/>'+
 '<path d="M486 470 Q600 470 610 380 Q614 340 586 330 Q600 380 560 420 Q530 440 498 440"/>'+
 '<circle cx="400" cy="210" r="90"/><path d="M325 160 L320 82 L380 125"/><path d="M475 160 L480 82 L420 125"/><path d="M336 140 L334 104 L362 124"/><path d="M464 140 L466 104 L438 124"/>'+
 '<ellipse cx="365" cy="205" rx="16" ry="22"/><ellipse cx="435" cy="205" rx="16" ry="22"/><path d="M390 240 L410 240 L400 252Z"/><path d="M400 252 Q392 268 378 264 M400 252 Q408 268 422 264"/>'+
 '<path d="M350 245 L290 235 M350 255 L292 262 M450 245 L510 235 M450 255 L508 262"/>'+
 '<path d="M360 500 Q360 470 380 470 Q396 470 396 500"/><path d="M404 500 Q404 470 420 470 Q440 470 440 500"/>'+
 '<path d="M380 340 Q400 360 420 340"/>'+
 '<circle cx="640" cy="470" r="52"/><path d="M596 446 Q640 430 684 462 M592 476 Q640 460 688 490 M610 512 Q630 470 664 422"/><path d="M640 522 Q560 560 520 540 Q480 520 460 540"/>'+
 '<rect x="80" y="100" width="170" height="210" rx="8"/><path d="M165 100 V310 M80 205 H250"/>'+star(200,150,18,8))});

P.push({id:"kompiuter",t:"Мій комп'ютер",cat:"info",lv:3,svg:()=>{let k="";
 for(let r=0;r<3;r++)for(let c=0;c<10;c++)k+='<rect x="'+(214+c*36)+'" y="'+(442+r*30)+'" width="28" height="22" rx="4"/>';
 return wrap('<path d="M0 540 H800"/>'+
 '<rect x="210" y="70" width="380" height="270" rx="18"/><rect x="232" y="92" width="336" height="200" rx="8"/>'+
 '<circle cx="400" cy="316" r="8"/><path d="M370 340 L360 400 H440 L430 340"/><rect x="320" y="400" width="160" height="18" rx="8"/>'+
 '<circle cx="330" cy="170" r="34"/><path d="M314 162 V166 M346 162 V166 M314 180 Q330 194 346 180"/>'+
 '<rect x="390" y="130" width="150" height="20" rx="8"/><rect x="390" y="166" width="120" height="20" rx="8"/><rect x="390" y="202" width="140" height="20" rx="8"/>'+
 '<rect x="250" y="238" width="80" height="36" rx="10"/><rect x="346" y="238" width="80" height="36" rx="10"/>'+
 '<rect x="200" y="430" width="370" height="110" rx="14"/>'+k+
 '<path d="M640 440 C640 410 690 410 690 440 L690 500 C690 530 640 530 640 500Z"/><path d="M640 455 H690 M665 410 V455"/><path d="M665 410 Q660 380 620 380"/>'+
 '<path d="M60 540 L80 440 H160 L180 540Z"/><path d="M120 440 Q100 360 60 340 Q110 340 124 400 Q130 330 170 300 Q150 370 128 440"/>'+
 '<rect x="680" y="250" width="70" height="90" rx="6"/><path d="M692 270 H738 M692 290 H738 M692 310 H724"/>',4.5)}});

P.push({id:"budynochok",t:"Будиночок і м'ячик",cat:"nature",lv:1,svg:()=>wrap(
  '<path d="M200 250 L340 140 L480 250 Z"/><rect x="220" y="250" width="240" height="200"/><rect x="250" y="290" width="70" height="60"/>'+
  '<rect x="370" y="340" width="60" height="110"/><circle cx="418" cy="398" r="5"/><circle cx="660" cy="160" r="55"/>'+
  '<path d="M660 82 V64 M660 238 V256 M582 160 H564 M738 160 H756 M605 105 L592 92 M715 215 L728 228 M715 105 L728 92 M605 215 L592 228"/>'+
  '<path d="M'+(620+40*Math.cos(.09*Math.PI)).toFixed(1)+' '+(380+40*Math.sin(.09*Math.PI)).toFixed(1)+' A40 40 0 1 1 '+(620+40*Math.cos(1.91*Math.PI)).toFixed(1)+' '+(380+40*Math.sin(1.91*Math.PI)).toFixed(1)+'"/><path d="M598 362 q8 -10 20 -12" stroke-width="4"/><path d="M590 378 q2 -4 4 -6" stroke-width="4"/>'+
  '<path d="M80 470 q10 -22 20 0 q10 -22 20 0 M520 470 q10 -22 20 0 q10 -22 20 0 q10 -22 20 0"/>'+
  '<path d="M90 120 q0 -30 30 -30 q10 -24 40 -14 q24 -12 40 10 q26 4 20 34 Z"/>')});
P.push({id:"sova",t:"Сова вночі",cat:"animals",lv:3,svg:()=>{let fe="";for(let r=0;r<3;r++)for(let c=-2+r%2*.5;c<=2;c++){const x=400+c*36,y=330+r*34;fe+='<path d="M'+f(x-18)+' '+y+' Q'+f(x)+' '+(y+26)+' '+f(x+18)+' '+y+'"/>'}
 return wrap('<path d="M690 60 A70 70 0 1 0 730 180 A56 56 0 1 1 690 60Z"/>'+star(120,90,26,11)+star(240,60,16,7)+star(560,130,20,9)+star(100,260,18,8)+
 '<path d="M0 470 Q200 440 400 452 T800 440"/><path d="M0 500 Q200 470 400 482 T800 472"/><path d="M640 450 Q700 420 760 380"/><path d="M660 448 q20 -40 60 -30 q-20 30 -60 30Z"/>'+
 '<ellipse cx="400" cy="320" rx="140" ry="160"/><path d="M290 190 L270 120 L340 170"/><path d="M510 190 L530 120 L460 170"/>'+
 '<circle cx="345" cy="245" r="48"/><circle cx="455" cy="245" r="48"/><circle cx="345" cy="245" r="22"/><circle cx="455" cy="245" r="22"/><circle cx="352" cy="238" r="7"/><circle cx="462" cy="238" r="7"/>'+
 '<path d="M384 290 L416 290 L400 318Z"/>'+fe+
 '<path d="M262 300 Q210 380 270 440 Q290 380 280 310"/><path d="M538 300 Q590 380 530 440 Q510 380 520 310"/>'+
 '<path d="M350 470 l-10 20 M370 472 l0 22 M390 472 l10 20 M410 472 l-10 20 M430 472 l0 22 M450 470 l10 20"/>',4.5)}});

/* ---------- генератор мандал ---------- */
function mandala(seed,lv){const R=BVCore.rng(seed*7919+lv),n=[8,10,12,16][Math.floor(R()*4)],rings=lv===1?3:lv===2?5:7;
  const cx=400,cy=300;let s='<circle cx="400" cy="300" r="'+(26+R()*10|0)+'"/>',r=46;const step=(282-r)/rings;
  for(let k=0;k<rings;k++){const r2=r+step,m=Math.floor(R()*5),rot=R()<.5?0:Math.PI/n;
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+f(r)+'"/>';
    for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n,a2=a+Math.PI/n,ca=Math.cos(a),sa=Math.sin(a);
      if(m===0){/* пелюстки */const w=Math.PI/n*.8;const p1=[cx+r*Math.cos(a-w),cy+r*Math.sin(a-w)],p2=[cx+r*Math.cos(a+w),cy+r*Math.sin(a+w)],t=[cx+r2*ca,cy+r2*sa];
        s+='<path d="M'+f(p1[0])+' '+f(p1[1])+' Q'+f(cx+(r+step*.9)*Math.cos(a-w))+' '+f(cy+(r+step*.9)*Math.sin(a-w))+' '+f(t[0])+' '+f(t[1])+' Q'+f(cx+(r+step*.9)*Math.cos(a+w))+' '+f(cy+(r+step*.9)*Math.sin(a+w))+' '+f(p2[0])+' '+f(p2[1])+'"/>'}
      else if(m===1){/* кружечки */const rc=Math.min(step*.42,r*Math.PI/n*.8);s+='<circle cx="'+f(cx+(r+step/2)*ca)+'" cy="'+f(cy+(r+step/2)*sa)+'" r="'+f(rc)+'"/>'}
      else if(m===2){/* фестони */const p1=[cx+r*Math.cos(a),cy+r*Math.sin(a)],p2=[cx+r*Math.cos(a2+Math.PI/n),cy+r*Math.sin(a2+Math.PI/n)];
        s+='<path d="M'+f(p1[0])+' '+f(p1[1])+' Q'+f(cx+(r2+step*.35)*Math.cos(a2))+' '+f(cy+(r2+step*.35)*Math.sin(a2))+' '+f(p2[0])+' '+f(p2[1])+'"/>'}
      else if(m===3){/* зубці */const p1=[cx+r*Math.cos(a),cy+r*Math.sin(a)],t=[cx+r2*Math.cos(a2),cy+r2*Math.sin(a2)],p2=[cx+r*Math.cos(a2+Math.PI/n),cy+r*Math.sin(a2+Math.PI/n)];
        s+='<path d="M'+f(p1[0])+' '+f(p1[1])+' L'+f(t[0])+' '+f(t[1])+' L'+f(p2[0])+' '+f(p2[1])+'"/>'}
      else{/* краплі */const b=[cx+(r+step*.12)*ca,cy+(r+step*.12)*sa],t=[cx+(r2-step*.06)*ca,cy+(r2-step*.06)*sa],m=[cx+(r+step*.4)*ca,cy+(r+step*.4)*sa],w=Math.min(step*.42,r*Math.PI/n*.9),px=-sa*w,py=ca*w;
        s+='<path d="M'+f(t[0])+' '+f(t[1])+' Q'+f(m[0]+px)+' '+f(m[1]+py)+' '+f(b[0])+' '+f(b[1])+' Q'+f(m[0]-px)+' '+f(m[1]-py)+' '+f(t[0])+' '+f(t[1])+'"/>'}}
    r=r2}
  s+='<circle cx="400" cy="300" r="'+f(r)+'"/>';return wrap(s,lv===3?3.2:4)}

/* ---------- піксель-код: малюнки за номерами ---------- */
const PX={
 serce:{t:"Сердечко",col:{R:["#e03131","червоний"],P:["#ffa8a8","рожевий"]},rows:["..RR...RR..",".RRRR.RRRR.","RRPRRRRRRRR","RPPRRRRRRRR","RRRRRRRRRRR",".RRRRRRRRR.","..RRRRRRR..","...RRRRR...","....RRR....",".....R....."]},
 prapor:{t:"Серце України",col:{B:["#1c7ed6","синій"],Y:["#ffd43b","жовтий"]},rows:["..BB...BB..",".BBBB.BBBB.","BBBBBBBBBBB","BBBBBBBBBBB","YYYYYYYYYYY",".YYYYYYYYY.","..YYYYYYY..","...YYYYY...","....YYY....",".....Y....."]},
 bulbyk:{t:"Бульбик",col:{R:["#e03131","червоний"],K:["#1b1e28","чорний"],W:["#ffffff","білий"],G:["#2f9e44","зелений"]},rows:["....KKKK....","...KWKKWK...","...KKKKKK...","..RRRKKRRR..",".RRKRRKRKRR.",".RKKRRKRKKR.",".RRRRRKRRRR.",".RRKRRKRRKR.",".RKKRRKRKKR.","..RRRRKRRR..","...K....K...","GGGGGGGGGGGG"]},
 mukhomor:{t:"Мухомор",col:{R:["#e03131","червоний"],W:["#ffffff","білий"],Y:["#ffe8a3","кремовий"],G:["#2f9e44","зелений"]},rows:["....RRRR....","..RRWWRRRR..",".RRRWWRRWWR.",".RWRRRRRWWR.","RRWWRRRRRRRR","RRWWRRWWRRRR","RRRRRRWWRRRR","....YYYY....","....YYYY....","....YYYY....","..G.YYYY.G..","GGGGGGGGGGGG"]},
 raketa:{t:"Ракета",col:{R:["#e03131","червоний"],W:["#dee2e6","сріблястий"],B:["#4dabf7","блакитний"],O:["#f76707","помаранчевий"],Y:["#ffd43b","жовтий"]},rows:["....RR....","...RRRR...","...WWWW...","..WWBBWW..","..WBBBBW..","..WWBBWW..","..WWWWWW..","..WWWWWW..",".RWWWWWWR.","RRWWWWWWRR","RR.WWWW.RR","...OYYO...","...OYYO...","....OO...."]},
 soniakh:{t:"Соняшник",col:{Y:["#fcc419","жовтий"],B:["#6f4518","коричневий"],G:["#2f9e44","зелений"]},rows:["....YYYY....","..YYYYYYYY..",".YYYBBBBYYY.",".YYBBBBBBYY.","YYBBBBBBBBYY","YYBBBBBBBBYY",".YYBBBBBBYY.",".YYYBBBBYYY.","..YYYYYYYY..",".....GG.....",".GG..GG..GG.","..GGGGGGGG.."]}
};
function vyshyvanka(seed){const R=BVCore.rng(seed*104729+11),hw=7,hh=6,q=[];
  for(let y=0;y<hh;y++){q.push([]);for(let x=0;x<hw;x++){const d=Math.abs(x-y)+(R()<.35?0:1);q[y].push(R()<(d<2?.7:.35)?(R()<.72?"R":"K"):".")}}
  q[hh-1][hw-1]="R";const rows=[];
  for(let y=0;y<hh*2-1;y++){const yy=y<hh?y:hh*2-2-y;let s="";for(let x=0;x<hw*2-1;x++){const xx=x<hw?x:hw*2-2-x;s+=q[yy][xx]}rows.push(s)}
  return{t:"Вишиванка №"+seed,col:{R:["#c92a2a","червоний"],K:["#1b1e28","чорний"]},rows}}

/* ---------- наліпки (власні плоскі SVG з контуром) ---------- */
const O='stroke="#18202f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const ST=[
 ["bulbyk","Бульбик",'<path fill="#3d2b1f" '+O+' d="M28 30c4-18 40-18 44 0z"/><rect fill="#3d2b1f" '+O+' x="20" y="28" width="60" height="7" rx="3"/><circle cx="50" cy="42" r="14" fill="#2b2b2b" '+O+'/><circle cx="44" cy="40" r="4" fill="#fff"/><circle cx="56" cy="40" r="4" fill="#fff"/><ellipse cx="50" cy="70" rx="28" ry="25" fill="#e03131" '+O+'/><path d="M50 46v48" '+O+' fill="none"/><circle cx="38" cy="62" r="5" fill="#222"/><circle cx="62" cy="62" r="5" fill="#222"/><circle cx="39" cy="80" r="4.5" fill="#222"/><circle cx="61" cy="80" r="4.5" fill="#222"/>'],
 ["maskobot","Маскобот",'<path d="M50 8v12" '+O+'/><circle cx="50" cy="8" r="5" fill="#f06595" '+O+'/><rect x="14" y="20" width="72" height="56" rx="14" fill="#5b6578" '+O+'/><rect x="22" y="28" width="56" height="40" rx="9" fill="#a5d8ff" '+O+'/><path d="M16 40h68v14H16z" fill="#18202f"/><circle cx="35" cy="47" r="5" fill="#fff"/><circle cx="65" cy="47" r="5" fill="#fff"/><path d="M38 60q12 7 24-1" fill="none" '+O+'/><rect x="38" y="76" width="24" height="12" fill="#5b6578" '+O+'/>'],
 ["zirka","Зірка",'<path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3z" fill="#ffd43b" '+O+'/>'],
 ["serce","Сердечко",'<path d="M50 88C10 60 6 28 28 20c12-4 20 4 22 12 2-8 10-16 22-12 22 8 18 40-22 68z" fill="#f06595" '+O+'/>'],
 ["sontse","Сонечко",'<g '+O+'><path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M83 17L73 27M27 73L17 83" fill="none"/><circle cx="50" cy="50" r="24" fill="#ffd43b"/></g><circle cx="42" cy="46" r="3" fill="#18202f"/><circle cx="58" cy="46" r="3" fill="#18202f"/><path d="M41 57q9 8 18 0" fill="none" '+O+'/>'],
 ["khmarka","Хмаринка",'<path d="M22 74c-14 0-16-20-2-22-2-16 18-22 26-10 6-16 32-12 32 6 14 0 16 26 0 26z" fill="#fff" '+O+'/>'],
 ["derevo","Дерево",'<rect x="42" y="56" width="16" height="38" rx="3" fill="#8d5524" '+O+'/><circle cx="50" cy="40" r="32" fill="#40c057" '+O+'/><circle cx="38" cy="34" r="5" fill="#e03131" '+O+'/><circle cx="60" cy="48" r="5" fill="#e03131" '+O+'/>'],
 ["budynok","Будиночок",'<path d="M12 46L50 12l38 34z" fill="#e8590c" '+O+'/><rect x="20" y="46" width="60" height="46" fill="#ffe8cc" '+O+'/><rect x="42" y="62" width="16" height="30" fill="#8d5524" '+O+'/><rect x="26" y="54" width="12" height="12" fill="#a5d8ff" '+O+'/><rect x="62" y="54" width="12" height="12" fill="#a5d8ff" '+O+'/>'],
 ["kvitka","Квітка",'<path d="M50 54v40" '+O+' fill="none"/><path d="M50 80q16-14 26-4-12 10-26 4z" fill="#40c057" '+O+'/><g '+O+' fill="#cc5de8"><circle cx="50" cy="22" r="12"/><circle cx="70" cy="36" r="12"/><circle cx="62" cy="58" r="12"/><circle cx="38" cy="58" r="12"/><circle cx="30" cy="36" r="12"/></g><circle cx="50" cy="42" r="10" fill="#ffd43b" '+O+'/>'],
 ["raketa","Ракета",'<path d="M50 6c16 14 20 34 18 58H32C30 40 34 20 50 6z" fill="#e9ecef" '+O+'/><circle cx="50" cy="36" r="9" fill="#4dabf7" '+O+'/><path d="M32 46L18 72l14-4zM68 46l14 26-14-4z" fill="#e03131" '+O+'/><path d="M40 64q2 18 10 28 8-10 10-28z" fill="#ff922b" '+O+'/>'],
 ["miach","М'ячик",'<circle cx="50" cy="50" r="40" fill="#fff" '+O+'/><path d="M12 42q38 14 76 0M50 10q-16 40 0 80M50 10q16 40 0 80" fill="none" '+O+'/><path d="M14 40a40 40 0 0 1 36-30v80a40 40 0 0 1-36-30z" fill="#4dabf7" opacity=".5"/>'],
 ["veselka","Веселка",'<g fill="none" stroke-linecap="round"><path d="M10 80a40 40 0 0 1 80 0" stroke="#e03131" stroke-width="9"/><path d="M19 80a31 31 0 0 1 62 0" stroke="#fcc419" stroke-width="9"/><path d="M28 80a22 22 0 0 1 44 0" stroke="#40c057" stroke-width="9"/><path d="M37 80a13 13 0 0 1 26 0" stroke="#4dabf7" stroke-width="9"/></g>'],
 ["kit","Котик",'<path d="M24 38L20 10l20 16h20l20-16-4 28" fill="#ffa94d" '+O+'/><ellipse cx="50" cy="50" rx="30" ry="26" fill="#ffa94d" '+O+'/><circle cx="39" cy="46" r="4" fill="#18202f"/><circle cx="61" cy="46" r="4" fill="#18202f"/><path d="M46 56h8l-4 5z" fill="#f06595"/><path d="M50 61q-4 6-10 4M50 61q4 6 10 4" fill="none" '+O+'/><path d="M30 76q20 22 40 0" fill="#ffa94d" '+O+'/>'],
 ["ryba","Рибка",'<ellipse cx="44" cy="50" rx="32" ry="22" fill="#4dabf7" '+O+'/><path d="M74 50l20-16v32z" fill="#228be6" '+O+'/><circle cx="30" cy="45" r="5" fill="#fff" '+O+'/><path d="M40 30q10 20 0 40" fill="none" '+O+'/>']
].map(s=>({id:s[0],t:s[1],svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200">'+s[2]+'</svg>'}));

window.BVPages={P,mandala,PX,vyshyvanka,ST,CATS:[["all","Усі"],["team","Хвостата команда"],["heroes","Наші герої"],["animals","Тварини"],["nature","Природа"],["space","Космос"],["info","Інформатика"],["mandala","Мандали"],["pixel","Піксель-код"],["holiday","Свята"],["mine","Мої"]]};
})();
