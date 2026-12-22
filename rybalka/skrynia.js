/* 🎒 Рибалка + «Моя скриня»: мотлох у скриню, 📸 знімок улову (постер), 🐠 мій акваріум (фон).
   Окремий файл, гру (game.js) не чіпає: читає картку улову (#card) і збереження «ryb-save». */
(function(){
var FISH={plitka:["Плітка","#5c6f80","#e8eef3","plain",1],karas:["Карась","#8a6418","#f2d27a","plain",1],okun:["Окунь","#3f5a1e","#d9e3a0","stripes",1,"#e8592c"],
 lyashch:["Лящ","#5b4b2e","#d8c9a4","plain",1.1],korop:["Короп","#6b4510","#e2b257","scales",1.15],sudak:["Судак","#4b5548","#d7dccd","stripes",1.1],
 shchuka:["Щука","#2f4a22","#dfe8b8","spots",1.2,0,1.45],som:["Сом","#2c2a22","#a59c86","spots",1.45],zolota:["Золота рибка","#c2410c","#ffd166","plain",.9,0,1,1],
 tsar:["Цар-Щука","#2f4a22","#dfe8b8","spots",1.7,0,1.45,0,1],taras:["Сом Тарас","#2c2a22","#a59c86","spots",1.9],almaz:["Діамантовий Короп","#4dabf7","#e3fafc","scales",1.6,0,1,1]};
var BYNAME={};Object.keys(FISH).forEach(function(k){BYNAME[FISH[k][0]]=k});
var JUNK={"Старий черевик":"👢","Бляшанка":"🥫","Жмут водоростей":"🌿","Велосипедна шина":"🛞","Пляшка із запискою":"🍾"};
function $(s){return document.querySelector(s)}
function needSkr(){return window.SKR?Promise.resolve():new Promise(function(res,rej){var s=document.createElement("script");s.src="/site/skrynia.js";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function toast(m){needSkr().then(function(){SKR.toast(m)},function(){})}
/* малюємо рибу: тіло з переходом кольору, хвіст, плавці, візерунок, око */
function fish(x,k,cx,cy,L,dir,t){var f=FISH[k]||FISH.karas,len=L*(f[6]||1),h=L*.42;x.save();x.translate(cx,cy);x.scale(dir||1,1);
 var wag=Math.sin((t||0)*6)*.18;
 x.lineJoin="round";x.lineWidth=Math.max(2,L*.035);x.strokeStyle="#1b1e28";
 x.save();x.translate(-len*.48,0);x.rotate(wag);x.beginPath();x.moveTo(0,0);x.lineTo(-L*.34,-h*.62);x.quadraticCurveTo(-L*.24,0,-L*.34,h*.62);x.closePath();x.fillStyle=f[5]||f[1];x.fill();x.stroke();x.restore();
 x.beginPath();x.moveTo(-len*.08,-h*.42);x.quadraticCurveTo(len*.05,-h*.95,len*.2,-h*.44);x.closePath();x.fillStyle=f[5]||f[1];x.fill();x.stroke();
 var g=x.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,f[1]);g.addColorStop(.55,f[2]);g.addColorStop(1,f[2]);
 x.beginPath();x.ellipse(0,0,len/2,h/2,0,0,7);x.fillStyle=g;x.fill();
 x.save();x.clip();x.globalAlpha=.45;x.strokeStyle=f[1];x.fillStyle=f[1];x.lineWidth=Math.max(1.5,L*.03);
 if(f[3]==="stripes")for(var i=-2;i<=2;i++){x.beginPath();x.moveTo(i*len*.14,-h/2);x.lineTo(i*len*.14+len*.03,h*.15);x.stroke()}
 if(f[3]==="spots")for(var j=0;j<9;j++){x.beginPath();x.arc(((j*37)%100/100-.5)*len*.8,((j*53)%100/100-.65)*h*.6,L*.035,0,7);x.fill()}
 if(f[3]==="scales")for(var a=-3;a<=2;a++)for(var b=-1;b<=1;b++){x.beginPath();x.arc(a*len*.12,b*h*.22,L*.06,-1.2,1.2);x.stroke()}
 x.restore();
 x.beginPath();x.ellipse(0,0,len/2,h/2,0,0,7);x.lineWidth=Math.max(2,L*.035);x.strokeStyle="#1b1e28";x.stroke();
 x.beginPath();x.moveTo(len*.02,h*.12);x.quadraticCurveTo(-len*.1,h*.5,-len*.16,h*.14);x.fillStyle=f[5]||f[1];x.globalAlpha=.85;x.fill();x.globalAlpha=1;
 x.beginPath();x.moveTo(len*.24,-h*.32);x.quadraticCurveTo(len*.3,0,len*.24,h*.32);x.lineWidth=Math.max(1.5,L*.025);x.stroke();
 x.beginPath();x.arc(len*.33,-h*.1,L*.065,0,7);x.fillStyle="#fff";x.fill();x.lineWidth=Math.max(1.5,L*.02);x.stroke();x.beginPath();x.arc(len*.345,-h*.1,L*.032,0,7);x.fillStyle="#1b1e28";x.fill();
 x.beginPath();x.ellipse(-len*.05,-h*.22,len*.22,h*.07,-.1,0,7);x.fillStyle="rgba(255,255,255,.45)";x.fill();
 if(f[8]){x.fillStyle="#ffd43b";x.strokeStyle="#1b1e28";x.lineWidth=2;x.beginPath();var cw=L*.26,by=-h*.5;x.moveTo(len*.12-cw/2,by);x.lineTo(len*.12-cw/2,by-L*.16);x.lineTo(len*.12-cw/4,by-L*.08);x.lineTo(len*.12,by-L*.2);x.lineTo(len*.12+cw/4,by-L*.08);x.lineTo(len*.12+cw/2,by-L*.16);x.lineTo(len*.12+cw/2,by);x.closePath();x.fill();x.stroke()}
 if(f[7]){x.fillStyle="#fff";for(var s=0;s<3;s++){var sx=(s-1)*len*.25,sy=-h*.62-s%2*L*.06,r=L*.05*(1+Math.sin((t||0)*3+s)*.3);x.beginPath();x.moveTo(sx,sy-r);x.lineTo(sx+r*.3,sy-r*.3);x.lineTo(sx+r,sy);x.lineTo(sx+r*.3,sy+r*.3);x.lineTo(sx,sy+r);x.lineTo(sx-r*.3,sy+r*.3);x.lineTo(sx-r,sy);x.lineTo(sx-r*.3,sy-r*.3);x.closePath();x.fill()}}
 x.restore()}
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
/* 📸 знімок улову: постер 1080×1350 */
function photo(k,name,w,top){var c=cv(1080,1350),x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,"#ffd8a8");g.addColorStop(.42,"#74c0fc");g.addColorStop(1,"#1864ab");x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.fillStyle="#2b8a3e";x.beginPath();x.moveTo(0,520);for(var i=0;i<=12;i++)x.lineTo(i*90,470+((i*41)%7)*14);x.lineTo(1080,560);x.lineTo(0,560);x.fill();
 x.fillStyle="rgba(255,255,255,.18)";for(var j=0;j<14;j++){x.fillRect((j*173)%1000,600+j*48,140,6)}
 x.fillStyle="rgba(255,255,255,.95)";rr(x,90,90,900,150,40);x.fill();x.fillStyle="#1b1e28";x.textAlign="center";x.font="900 64px Unbounded,Nunito,system-ui,sans-serif";x.fillText(top||"🏆 Мій улов!",540,190);
 var r=x.createRadialGradient(540,800,40,540,800,420);r.addColorStop(0,"rgba(255,255,255,.75)");r.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=r;x.fillRect(100,380,880,840);
 fish(x,k,560,800,520,1,.3);
 x.fillStyle="#fff";rr(x,140,1060,800,190,40);x.fill();x.fillStyle="#1b1e28";x.font="900 78px Nunito,system-ui,sans-serif";x.fillText(name,540,1150);x.fillStyle="#1864ab";x.font="800 54px Nunito,system-ui,sans-serif";x.fillText((w?w+" · ":"")+new Date().toLocaleDateString("uk-UA"),540,1220);
 x.fillStyle="rgba(255,255,255,.9)";x.font="800 36px Nunito,system-ui,sans-serif";x.fillText("🎣 Рибалка · urokinfo.com.ua",540,1310);return c}
function junkImg(e){var c=cv(400,400),x=c.getContext("2d");x.font="300px serif";x.textAlign="center";x.textBaseline="middle";x.fillText(e,200,214);return c}
/* кнопки на картці улову */
function onCard(){var c=$("#card");if(!c||c.hidden)return;var cd=c.querySelector(".cd");if(!cd||cd.querySelector(".skr-ryb"))return;var ct=(c.querySelector(".ct")||{}).textContent||"",cn=((c.querySelector(".cn")||{}).textContent||"").replace(/^👑\s*/,"").trim(),cw=((c.querySelector(".cw")||{}).textContent||"").trim();
 var row=document.createElement("div");row.className="skr-ryb";var nx=c.querySelector("#cNext");
 if(/не риба/.test(ct)){var nm=cn.replace(/^\S+\s/,""),e=JUNK[nm]||cn.split(" ")[0];row.innerHTML='<button type="button">🎒 У скриню</button>';
  row.firstChild.onclick=function(){var b=this;b.disabled=true;needSkr().then(function(){return SKR.put({kind:"item",name:nm,img:junkImg(e),from:"rybalka",clean:false})}).then(function(){b.textContent="✅ У скрині: візьми в мультик";toast("🎒 «"+nm+"» тепер у скрині!")},function(){b.disabled=false;toast("Не вдалося покласти в скриню")})}}
 else{var k=BYNAME[cn];if(!k)return;row.innerHTML='<button type="button">📸 Знімок улову в скриню</button>';
  row.firstChild.onclick=function(){var b=this;b.disabled=true;needSkr().then(function(){return SKR.put({kind:"poster",name:("Улов: "+cn+(cw?" "+cw:"")).slice(0,40),img:photo(k,cn,cw,/ТРОФЕЙ/.test(ct)?"👑 Мій трофей!":"🏆 Мій улов!"),from:"rybalka"})}).then(function(){b.textContent="✅ Знімок у скрині (постери)";toast("📸 Знімок улову в скрині!")},function(){b.disabled=false;toast("Не вдалося зберегти знімок")})}}
 cd.insertBefore(row,nx||null)}
/* 🐠 мій акваріум */
function caught(){var s={};try{s=JSON.parse(localStorage.getItem("ryb-save")||"{}")||{}}catch(e){}var a=[];Object.keys(s.caught||{}).forEach(function(k){if(FISH[k])a.push(k)});Object.keys(s.trophy||{}).forEach(function(k){if(FISH[k])a.push(k)});return a}
function scene(x,W,H,list,t,still){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#a5d8ff");g.addColorStop(1,"#1864ab");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle="rgba(255,255,255,.12)";for(var i=0;i<5;i++){x.beginPath();x.moveTo(W*(.1+i*.2),0);x.lineTo(W*(.18+i*.2),0);x.lineTo(W*(.05+i*.2),H);x.lineTo(W*(-.02+i*.2),H);x.fill()}
 x.fillStyle="#e9c46a";x.beginPath();x.moveTo(0,H*.86);for(var s=0;s<=10;s++)x.lineTo(W*s/10,H*(.84+((s*7)%3)*.02));x.lineTo(W,H);x.lineTo(0,H);x.fill();
 for(var p=0;p<7;p++){var px=W*(.06+p*.15),ph=H*(.25+((p*5)%4)*.06);x.strokeStyle=p%2?"#2f9e44":"#40c057";x.lineWidth=W*.012;x.lineCap="round";x.beginPath();x.moveTo(px,H*.9);x.quadraticCurveTo(px+Math.sin(t*1.5+p)*W*.03,H*.9-ph/2,px+Math.sin(t*1.5+p+1)*W*.02,H*.9-ph);x.stroke()}
 x.fillStyle="#868e96";x.beginPath();x.ellipse(W*.78,H*.88,W*.09,H*.05,0,0,7);x.fill();x.fillStyle="#adb5bd";x.beginPath();x.ellipse(W*.7,H*.9,W*.05,H*.03,0,0,7);x.fill();
 list.forEach(function(k,i){var sp=.12+(i%4)*.05,ph=i*1.7,L=W*.13*(FISH[k][4]||1),ux=(t*sp+i*.37)%2,dir=ux<1?1:-1,u=ux<1?ux:2-ux,cx=still?W*(.15+((i*.29)%.7)):W*.1+u*W*.8,cy=H*(.18+((i*.37)%.6))+Math.sin(t+ph)*H*.03;fish(x,k,cx,cy,L,still?(i%2?-1:1):dir,t+ph)});
 x.fillStyle="rgba(255,255,255,.7)";for(var b=0;b<8;b++){var by=(H-((t*60+b*97)%H)),bx=W*(.3+((b*13)%5)*.1)+Math.sin(t+b)*8;x.beginPath();x.arc(bx,by,4+b%3*2,0,7);x.fill()}}
function aquarium(){var list=caught(),ov=document.createElement("div");ov.className="skr-aq";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Мій акваріум");
 ov.innerHTML='<div class="box"><div class="hd"><b>🐠 Мій акваріум</b><button type="button" class="x" aria-label="Закрити">✕</button></div><canvas width="960" height="540"></canvas><p>'+(list.length?"Тут плавають усі види, які ти впіймав: "+list.length+". Злови нових, і акваріум стане ще живішим!":"Поки порожньо. Злови першу рибу, і вона одразу попливе тут 🎣")+'</p><div class="rw">'+(list.length?'<button type="button" class="go">🎒 Акваріум у скриню (фон)</button>':"")+'<button type="button" class="cl">Закрити</button></div></div>';
 document.body.appendChild(ov);var c=ov.querySelector("canvas"),x=c.getContext("2d"),t0=performance.now(),run=1;(function loop(n){if(!run)return;scene(x,960,540,list,(n-t0)/1000);requestAnimationFrame(loop)})(t0);
 var close=function(){run=0;ov.remove()};ov.querySelector(".x").onclick=close;ov.querySelector(".cl").onclick=close;
 var go=ov.querySelector(".go");if(go)go.onclick=function(){go.disabled=true;var b=cv(1920,1080);scene(b.getContext("2d"),1920,1080,list,2.5,1);needSkr().then(function(){return SKR.put({kind:"bg",name:"Мій акваріум",img:b,from:"rybalka"})}).then(function(){go.textContent="✅ Фон у скрині: постав його в мультику";toast("🐠 Акваріум у скрині!")},function(){go.disabled=false;toast("Не вдалося зберегти")})}}
function css(){var s=document.createElement("style");s.textContent=
".skr-ryb{display:flex;justify-content:center;margin:10px 0 4px}.skr-ryb button{min-height:46px;padding:10px 16px;border-radius:14px;border:2px solid #5b3cc4;background:#fff;color:#1b1e28;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer}.skr-ryb button:disabled{opacity:1;border-color:#2f9e44;color:#1b5e20}"+
"#aqB{cursor:pointer;font:800 15px Nunito,system-ui,sans-serif;color:inherit;border:0}"+
".skr-aq{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;background:rgba(10,20,40,.7);font:16px/1.4 Nunito,system-ui,sans-serif}"+
".skr-aq .box{width:min(980px,96vw);max-height:94vh;overflow:auto;background:#fff;color:#1b1e28;border-radius:22px;padding:14px;box-shadow:0 20px 60px rgba(0,0,0,.4)}"+
".skr-aq .hd{display:flex;align-items:center;margin:0 0 8px}.skr-aq .hd b{flex:1;font:800 20px Unbounded,Nunito,sans-serif}.skr-aq .x{width:42px;height:42px;border:0;border-radius:12px;background:#f1f0fb;color:#1b1e28;font:800 18px sans-serif;cursor:pointer}"+
".skr-aq canvas{display:block;width:100%;height:auto;border-radius:16px;border:4px solid #1864ab}.skr-aq p{margin:10px 2px;font-size:16px;color:#2f3443}"+
".skr-aq .rw{display:flex;gap:8px;flex-wrap:wrap}.skr-aq .rw button{min-height:46px;padding:10px 16px;border-radius:14px;border:2px solid #1b1e28;background:#fff;color:#1b1e28;font:800 16px Nunito,sans-serif;cursor:pointer}.skr-aq .rw .go{background:#5b3cc4;border-color:#5b3cc4;color:#fff}"+
"@media (prefers-color-scheme:dark){.skr-aq .box{background:#1b1e28;color:#eef0f5}.skr-aq p{color:#d3d8e4}.skr-aq .x{background:#2c3040;color:#eef0f5}.skr-aq .rw button{background:#232736;color:#eef0f5;border-color:#3b4157}.skr-aq .rw .go{background:#7048e8;border-color:#7048e8}}";document.head.appendChild(s)}
function init(){css();var top=$(".top .sp");if(top){var b=document.createElement("button");b.type="button";b.id="aqB";b.className="glass";b.textContent="🐠 Акваріум";b.onclick=aquarium;top.after(b)}
 var c=$("#card");if(c)new MutationObserver(onCard).observe(c,{childList:true,attributes:true,attributeFilter:["hidden"]})}
window.RYBSKR={fish:fish,photo:photo,aquarium:aquarium};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
