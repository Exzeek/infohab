/* 🪪 Картка результату: учень без коду вчителя показує її на екрані, зберігає картинкою або ділиться нею.
   KARTKA.open(row) — row це рядок «v1|…» (16 полів), той самий, що йде в Пульт. Нічого нікуди не надсилає.
   Код перевірки — IHPROOF.code() (site/proof.js); QR веде вчителя на /perevirka/ із уже вписаними даними (після #, тож на сервер вони не йдуть).
   Підключає site/live.js на сторінках, де є «Надіслати вчителю». */
(function(){
if(window.KARTKA)return;
var NM={"В":"вправа","Л":"етап місії","К":"етап квесту","П":"завдання проєкту","Р":"завдання"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function v(x){x=String(x||"").trim();return x==="—"||x==="·"?"":x}
function parse(row){var f=String(row||"").split("|");if(f[0]!=="v1"||f.length<15)return null;
  var g=parseInt(f[7],10),name=v(f[4]),now=new Date(),path=location.pathname,d={k:v(f[1]),t:v(f[2]),c:v(f[3]),n:name,at:v(f[5])||"1",g:g>=1&&g<=12?g:null,ex:v(f[8]),m:v(f[9]),e:parseInt(f[10],10)||0,T:v(f[11]),fin:/^завершено/.test(f[14]||""),les:/(^|,)В\d/.test(f[15]||"")};
  d.err=String(f[15]||"").split(",").map(function(q){var m=/^([ВЛКПР])(\d+):(\d+)$/.exec(q.trim());return m&&+m[3]>0?NM[m[1]]+" "+m[2]:null}).filter(Boolean);
  d.kl=/^\d{1,2}$/.test(d.k)&&!/клас/.test(d.t)?" · "+d.k+" клас":"";d.date=now.toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})+", "+now.toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"});
  try{d.code=d.g&&d.n&&window.IHPROOF?IHPROOF.code(path,d.n,d.g):""}catch(e){d.code=""}
  d.url=d.code?"https://urokinfo.com.ua/perevirka/#u="+encodeURIComponent(IHPROOF.page(path))+"&n="+encodeURIComponent(d.n)+"&c="+d.code:"";return d}
function word(n){var m=n%10,h=n%100;return m===1&&h!==11?"помилка":m>=2&&m<=4&&(h<12||h>14)?"помилки":"помилок"}
function facts(d){var F=[],x=d.ex.split(" · ")[0].replace(/^([\d.,]+)\s*\/\s*(\d+)$/,"$1 з $2").replace(/^(\d+)[.,]0+ з/,"$1 з");if(x)F.push([x,/^[\d.,]+ з \d+$/.test(x)?(d.les?"вправи":"завдання"):"виконано"]);if(/^\d+$/.test(d.m))F.push([d.m+"%",d.les?"місія":"виконано"]);F.push([String(d.e),word(d.e)]);if(/хв/.test(d.T))F.push([d.T,"час"]);return F.slice(0,4)}
function qr(d,cb){if(!d.url)return;var go=function(){try{var q=qrcode(0,"M");q.addData(unescape(encodeURIComponent(d.url)));q.make();cb(q)}catch(e){}};
  if(window.qrcode)return go();var s=document.createElement("script");s.src="/site/qrcode.js";s.onload=go;document.head.appendChild(s)}
var CSS="#kart{position:fixed;inset:0;z-index:100003;background:#10142bcc;display:grid;place-items:center;padding:10px;overflow:auto;-webkit-overflow-scrolling:touch}"+
"#kart .kb{width:min(460px,100%);background:#fff;color:#18202f;border-radius:22px;overflow:hidden;font:17px/1.4 Nunito,system-ui,sans-serif;box-shadow:0 24px 70px #0008}"+
"#kart .kh{background:#1b5e2b;color:#fff;padding:12px 18px}#kart .kh small{display:block;font-size:14px;font-weight:700}#kart .kh b{display:block;font:800 21px/1.25 Unbounded,Nunito,sans-serif;overflow-wrap:anywhere}#kart .kh span{font-size:16px;font-weight:700}"+
"#kart .kc{padding:12px 18px 14px}#kart .kt{margin:0 0 8px;font-weight:800;font-size:18px;line-height:1.3}#kart .kg{display:flex;align-items:center;gap:12px;flex-wrap:wrap}#kart .kg strong{font:800 54px/1 Unbounded,Nunito,sans-serif;color:#1b5e2b}#kart .kg span{font-size:20px;font-weight:800}"+
"#kart .kf{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:10px 0 0;padding:0;list-style:none}#kart .kf li{background:#eef3ec;border-radius:12px;padding:6px 12px;font-size:15px;color:#3b4657}#kart .kf b{display:block;font-size:19px;color:#18202f}"+
"#kart .kw{margin:10px 0 0;padding:8px 12px;border-radius:12px;background:#fff3bf;color:#5c3c00;font-weight:800;font-size:16px}#kart .ke{margin:8px 0 0;font-size:15px;color:#3b4657}"+
"#kart .kp{display:flex;gap:12px;align-items:center;margin-top:10px;border:2px dashed #2b8a3e;border-radius:14px;padding:8px 12px}#kart .kp p{margin:0;font-size:15px;color:#3b4657}#kart .kp p b{display:block;font:800 24px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#18202f}#kart .kq{width:84px;height:84px;flex:none}#kart .kq svg{width:100%;height:100%;display:block}"+
"#kart .kr{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#kart .kr button{flex:1 1 140px;min-height:48px;border:0;border-radius:14px;padding:10px 12px;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer;background:#e4e8f0;color:#18202f}#kart .kr .p{background:#2b8a3e;color:#fff}#kart button:focus-visible{outline:3px solid #2f5bea;outline-offset:2px}"+
"@media (max-width:480px){#kart{padding:6px}#kart .kh{padding:10px 14px}#kart .kh b{font-size:19px}#kart .kc{padding:10px 14px 12px}#kart .kg strong{font-size:46px}#kart .kq{width:74px;height:74px}}";
function open(row){var d=typeof row==="object"&&row?row:parse(row);if(!d)return false;var o=document.getElementById("kart");if(o)o.remove();
  if(!document.getElementById("kartCss")){var s=document.createElement("style");s.id="kartCss";s.textContent=CSS;document.head.appendChild(s)}
  var back=document.activeElement;o=document.createElement("div");o.id="kart";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Картка результату");
  var share=null;try{share=navigator.canShare&&navigator.canShare({files:[new File(["x"],"a.png",{type:"image/png"})]})}catch(e){}
  o.innerHTML='<div class="kb"><div class="kh"><small>🪪 Картка результату · urokinfo.com.ua</small><b>'+esc(d.n||"Учень")+'</b><span>'+esc([d.c,d.date].filter(Boolean).join(" · "))+'</span></div><div class="kc"><p class="kt">'+esc(d.t)+esc(d.kl)+'</p>'+
   '<div class="kg">'+(d.g?'<strong>'+d.g+'</strong><span>з 12</span>':'<span>Оцінки ще немає</span>')+(+d.at>1?'<span style="font-size:16px;color:#3b4657">спроба '+esc(d.at)+'</span>':"")+'</div>'+
   '<ul class="kf">'+facts(d).map(function(x){return"<li><b>"+esc(x[0])+"</b>"+esc(x[1])+"</li>"}).join("")+'</ul>'+
   (d.err.length?'<p class="ke">Помилки були тут: '+esc(d.err.slice(0,6).join(", "))+(d.err.length>6?" та ще "+(d.err.length-6):"")+'.</p>':"")+
   (d.fin?"":'<p class="kw">Роботу ще не завершено.</p>')+
   (d.code?'<div class="kp"><div class="kq" aria-hidden="true"></div><p>Код перевірки<b>'+esc(d.code)+'</b>Учителю: наведіть камеру або впишіть код на urokinfo.com.ua/perevirka</p></div>':"")+
   '<div class="kr"><button type="button" class="p" data-a="png">⬇ Зберегти картинкою</button>'+(share?'<button type="button" data-a="sh">📤 Поділитися</button>':"")+'<button type="button" data-a="x">Закрити</button></div></div></div>';
  document.body.appendChild(o);qr(d,function(q){var b=o.querySelector(".kq");if(b)b.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})});
  function close(){o.remove();document.removeEventListener("keydown",key,true);try{back&&back.focus()}catch(e){}}
  function key(e){if(e.key==="Escape"){e.stopPropagation();close()}}document.addEventListener("keydown",key,true);
  o.onclick=function(e){if(e.target===o)return close();var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a;if(a==="x")return close();
   b.disabled=true;png(d).then(function(bl){b.disabled=false;var nm="urokinfo-"+String(d.n||"rezultat").toLowerCase().replace(/[^a-zа-яґєії0-9]+/gi,"-").replace(/^-|-$/g,"")+".png";
    if(a==="sh"){navigator.share({files:[new File([bl],nm,{type:"image/png"})],title:"Картка результату"}).catch(function(){});return}
    var l=document.createElement("a");l.href=URL.createObjectURL(bl);l.download=nm;document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(l.href)},20000);b.textContent="✓ Картинку збережено"},function(){b.disabled=false;b.textContent="Не вдалося. Зроби знімок екрана"})};
  o.querySelector('[data-a="png"]').focus({preventScroll:true});try{window.UE&&UE("ev-kartka",location.pathname)}catch(e){}return true}
/* та сама картка малюнком 1080 px завширшки */
function png(d){var F=document.fonts&&document.fonts.load?Promise.all([document.fonts.load("800 60px Unbounded","Оцінка 9"),document.fonts.load("800 40px Nunito","Оцінка")]).catch(function(){}):Promise.resolve();
  return Promise.all([F,new Promise(function(r){if(!d.url)return r(null);var t=setTimeout(function(){r(null)},3000);qr(d,function(q){clearTimeout(t);r(q)})})]).then(function(z){return new Promise(function(ok,no){
   var W=1080,c=document.createElement("canvas"),x=c.getContext("2d"),H=1400;c.width=W;c.height=H;var U="Unbounded,Nunito,sans-serif",N="Nunito,system-ui,sans-serif";
   function txt(s,X,Y,f,col,max,lh,lim){x.font=f;x.fillStyle=col;var w=String(s).split(" "),l="",n=0,y=Y;for(var i=0;i<w.length;i++){var t=l?l+" "+w[i]:w[i];if(x.measureText(t).width>max&&l){if(++n>=(lim||9)){while(l&&x.measureText(l+"…").width>max)l=l.slice(0,-1);x.fillText(l+"…",X,y);return y}x.fillText(l,X,y);y+=lh;l=w[i]}else l=t}while(l.length>2&&x.measureText(l).width>max)l=l.slice(0,-1);x.fillText(l,X,y);return y}
   x.fillStyle="#fff";x.fillRect(0,0,W,H);x.fillStyle="#1b5e2b";x.fillRect(0,0,W,300);
   txt("Картка результату · urokinfo.com.ua",60,80,"800 34px "+N,"#fff",960,40,1);txt(d.n||"Учень",60,168,"800 62px "+U,"#fff",960,70,1);txt([d.c,d.date].filter(Boolean).join(" · "),60,246,"700 38px "+N,"#fff",960,44,1);
   var y=txt(d.t+d.kl,60,384,"800 44px "+N,"#18202f",960,54,3)+150;
   if(d.g){x.font="800 150px "+U;x.fillStyle="#1b5e2b";x.fillText(d.g,60,y);var gw=x.measureText(d.g).width;txt("з 12",60+gw+30,y,"800 60px "+N,"#18202f",400,60,1)}else txt("Оцінки ще немає",60,y-20,"800 60px "+N,"#18202f",960,60,1);
   y+=50;facts(d).forEach(function(q,i){var X=60+(i%2)*490,Y=y+Math.floor(i/2)*140;x.fillStyle="#eef3ec";x.beginPath();x.roundRect?x.roundRect(X,Y,470,120,24):x.rect(X,Y,470,120);x.fill();txt(q[0],X+30,Y+56,"800 44px "+N,"#18202f",410,44,1);txt(q[1],X+30,Y+98,"700 32px "+N,"#3b4657",410,36,1)});
   y+=Math.ceil(facts(d).length/2)*140+44;if(d.err.length)y=txt("Помилки були тут: "+d.err.slice(0,6).join(", ")+(d.err.length>6?" та ще "+(d.err.length-6):"")+".",60,y,"700 34px "+N,"#3b4657",960,44,3)+50;
   if(!d.fin)y=txt("Роботу ще не завершено.",60,y,"800 40px "+N,"#8a4b00",960,44,1)+50;
   if(d.code){var q=z[1],S=230;x.strokeStyle="#2b8a3e";x.lineWidth=5;x.setLineDash([18,12]);x.strokeRect(60,y-10,960,S+50);x.setLineDash([]);if(q){var n=q.getModuleCount(),m=S/n;x.fillStyle="#000";for(var a=0;a<n;a++)for(var b=0;b<n;b++)if(q.isDark(a,b))x.fillRect(85+b*m,y+15+a*m,m+.6,m+.6)}
    var X=q?350:90;txt("Код перевірки",X,y+50,"700 34px "+N,"#3b4657",650,40,1);txt(d.code,X,y+122,"800 70px ui-monospace,Menlo,monospace","#18202f",650,70,1);txt("Учителю: наведіть камеру або впишіть код на urokinfo.com.ua/perevirka",X,y+176,"700 30px "+N,"#3b4657",640,38,3);y+=S+80}
   /* зайве поле знизу відрізаємо */
   var h=Math.min(H,Math.round(y)),k=document.createElement("canvas");k.width=W;k.height=h;k.getContext("2d").drawImage(c,0,0);k.toBlob(function(b){b?ok(b):no()},"image/png")})})}
window.KARTKA={open:open,parse:parse,png:png};
})();
