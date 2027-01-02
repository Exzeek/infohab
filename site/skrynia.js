/* 🎒 «Мій рюкзак» — спільне сховище робіт учня для всіх середовищ.
   Живе лише в браузері (IndexedDB «urokinfo-skrynia»), без акаунта й без інтернету. Нічого нікуди не надсилає.
   API (усе повертає Promise):
     SKR.put({kind,name,from,img,origin}) → id      kind: hero | bg | item | frames ; img: dataURL, Blob або canvas
     фон із шарами: SKR.put({kind:"bg",img:увесь малюнок,base:малюнок без наліпок,layers:[{img,x,y,w,h,r,f,name}]}) — x,y,w,h частки від ширини й висоти;
       інші середовища беруть увесь малюнок (blob), МультСтудія — base і наліпки окремо, щоб їх тягнути
     frames — смужка кадрів зліва направо: SKR.put({kind:"frames",img:смужка,n:кадрів}) (МультСтудія: «Кадр за кадром»)
     SKR.list({kind}) → [запис без файлу]           SKR.get(id) → запис із файлом (blob)
     SKR.del(id) · SKR.rename(id,name) · SKR.url(id) → dataURL файлу
     звук, документ, гра — файли: SKR.put({kind:"sound"|"doc"|"game",file:Blob,name,from,ext:".webm",thumb?,open?}) (open — середовище, що відкриває)
     SKR.putFileDialog({kind,file,name,from,ext,thumb,open}) — вікно з назвою; у меню 🎒 — skrynia.putFile:()=>{…} у KIT.start
     SKR.pick({kinds,title,ext}) → запис|null       вікно «Взяти з рюкзака» (ext — лише файли з цим розширенням)
     SKR.putDialog({img,name,kinds,from,clean})      вікно «Покласти в рюкзак» (вибір виду й назви)
     SKR.stamp(img,env) → Blob PNG з позначкою «Зроблено на urokinfo.com.ua»
     SKR.shareDialog({img|blob,name,env,url})       вікно «Поділитися» (меню телефона або завантаження)
     SKR.exportZip() · SKR.importZip(file) · SKR.usage() · SKR.saved()
     SKR.menu({env,title,put,take}) — вікно «Мій рюкзак» з кнопки 🎒 у шапці середовища */
(function(){if(window.SKR)return;
var DB="urokinfo-skrynia",ST="items";
var KINDS={hero:{e:"🧑‍🎨",n:"Герой",many:"Герої"},item:{e:"🎁",n:"Предмет",many:"Предмети"},bg:{e:"🖼️",n:"Фон",many:"Фони"},frames:{e:"🎞️",n:"Кадри",many:"Кадри"},poster:{e:"🪧",n:"Постер",many:"Постери"},sound:{e:"🎵",n:"Звук",many:"Звуки",file:1},doc:{e:"📄",n:"Документ",many:"Документи",file:1},game:{e:"🎮",n:"Гра",many:"Ігри",file:1},film:{e:"🎬",n:"Мультик",many:"Мультики",file:1}};
/* звідки відкривати файл з рюкзака: середовище → адреса (#skr=id відкриває запис) */
var OPEN={kodstudiia:"/seredovyshcha/kodstudiia/",vitryna:"/skrynia/vitryna/",dokument:"/seredovyshcha/dokument/",prezentatsiia:"/seredovyshcha/prezentatsiia/",tablytsi:"/seredovyshcha/tablytsi/",hramaisternia:"/hramaisternia/",multstudiia:"/seredovyshcha/multstudiia/",ihry_ryb:"/seredovyshcha/tablytsi/?set=ihry_ryb",ihry_ferma:"/seredovyshcha/tablytsi/?set=ihry_ferma",ihry_frid:"/seredovyshcha/tablytsi/?set=ihry_frid",ihry_druk:"/seredovyshcha/tablytsi/?set=ihry_druk"};
var MAXF=12*1048576,EMPTYF={sound:"Запиши звук у МультСтудії («🎙 Мої звуки» → 🎒).",doc:"Документи, презентації, таблиці й код потрапляють сюди самі, щойно ти попрацюєш у середовищі.",game:"У ГраМайстерні натисни «🎒 Гру в рюкзак».",film:"У МультСтудії натисни 🎒 угорі → «Покласти в рюкзак цей мультик»."};
var MAX={hero:1024,item:1024,bg:1920,frames:4096,poster:1920};
var ENVN={ekspedytsiia:"Експедиція тижня",atelie:"Ательє героя",stezhka:"Стежка Піксика",vitryna:"Вітрина проєкту",rybalka:"Рибалка",fririder:"Фрірайдер NY",ostrovy:"Острови 2–4 класів",infodvobii:"Інфо-двобій",ferma:"Цифрова ферма",barvynka:"Барвинка",maliuvalka:"Малювалка",multstudiia:"МультСтудія 3D",hramaisternia:"ГраМайстерня 3D",fotolab:"ФотоЛаб",skrynia:"Мій рюкзак",import:"з файлу",prostir:"Простір 3D",kosmos:"Космодиспетчер",bdzhilka:"Бджілка",dokument:"ДокументЛаб",dyzain:"ДизайнЛаб",fizlab:"ФізЛаб",git:"ГітЛаб",hralab:"ГраЛаб",internet:"ІнтернетЛаб",istoriialab:"ІсторіяЛаб",kibershchyt:"Кібербезпека",klaviatura:"Клавіатура",kodstudiia:"КодСтудія",merezha:"Мережа",myshka:"Мишка й клавіатура",pk:"ПК",poshta:"Пошта",prezentatsiia:"ПрезентаціяЛаб",providnyk:"Провідник",roboarena:"РобоАрена",rozum:"Розум",sortuvannia:"Сортування",tablytsi:"Таблиці",vektor:"Вектор",zalizo:"ЗалізоЛаб"};
var dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise(function(res,rej){if(!window.indexedDB){rej(new Error("no-idb"));return}
 var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains(ST)){var s=d.createObjectStore(ST,{keyPath:"id"});s.createIndex("kind","kind");s.createIndex("t","t")}};
 r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)};r.onblocked=function(){rej(new Error("blocked"))}});dbp.catch(function(){dbp=null});return dbp}
function tx(mode,fn){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction(ST,mode),s=t.objectStore(ST),out;var r=fn(s);if(r)r.onsuccess=function(){out=r.result};t.oncomplete=function(){res(out)};t.onerror=t.onabort=function(){rej(t.error||new Error("tx"))}})})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function toast(m){if(window.KIT&&KIT.toast){KIT.toast(m,2800);return}var t=document.getElementById("skrToast");if(!t){t=document.createElement("div");t.id="skrToast";t.className="skr-toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on")},2800)}
/* будь-яке зображення → <img> */
function loadImg(src){return new Promise(function(res,rej){if(src instanceof HTMLCanvasElement){res(src);return}if(src instanceof HTMLImageElement&&src.complete){res(src);return}
 var u=src instanceof Blob?URL.createObjectURL(src):src,i=new Image();i.onload=function(){res(i);if(src instanceof Blob)setTimeout(function(){URL.revokeObjectURL(u)},4000)};i.onerror=function(){rej(new Error("img"))};i.src=u})}
function cvOf(w,h){var c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
function blobOf(c,type,q){return new Promise(function(res){if(c.toBlob)c.toBlob(function(b){res(b)},type||"image/png",q);else{var d=c.toDataURL(type||"image/png",q),bin=atob(d.split(",")[1]),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);res(new Blob([u],{type:type||"image/png"}))}})}
/* білий (майже білий) фон, з'єднаний із краями малюнка → прозорий; заливка всередині лишається */
function clearWhite(c){var w=c.width,h=c.height,x=c.getContext("2d"),im=x.getImageData(0,0,w,h),d=im.data,seen=new Uint8Array(w*h),st=[];
 function white(p){var i=p*4;return d[i+3]<16||(d[i]>232&&d[i+1]>232&&d[i+2]>232)}
 for(var i=0;i<w;i++){st.push(i,(h-1)*w+i)}for(var j=0;j<h;j++){st.push(j*w,j*w+w-1)}
 while(st.length){var p=st.pop();if(seen[p])continue;seen[p]=1;if(!white(p))continue;d[p*4+3]=0;var px=p%w;if(px>0)st.push(p-1);if(px<w-1)st.push(p+1);if(p>=w)st.push(p-w);if(p<w*(h-1))st.push(p+w)}
 x.putImageData(im,0,0);return c}
/* обрізати прозорі краї (для героя й предмета) */
function trim(c){var w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data,x0=w,y0=h,x1=-1,y1=-1;
 for(var y=0;y<h;y+=2)for(var x=0;x<w;x+=2)if(d[(y*w+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return null;x0=Math.max(0,x0-6);y0=Math.max(0,y0-6);x1=Math.min(w-1,x1+6);y1=Math.min(h-1,y1+6);var o=cvOf(x1-x0+1,y1-y0+1);o.getContext("2d").drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return o}
function fit(img,max){var w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,k=Math.min(1,max/Math.max(w,h)),c=cvOf(w*k,h*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);return c}
function thumbOf(c){var k=Math.min(1,256/Math.max(c.width,c.height)),t=cvOf(c.width*k,c.height*k);t.getContext("2d").drawImage(c,0,0,t.width,t.height);return t.toDataURL("image/png")}
/* підготовка файлу за видом: герой і предмет — PNG з прозорістю, обрізаний; фон — JPEG до 1920 px */
/* кадри: смужка без обрізання (рух героя всередині кадру лишається), мініатюра — останній кадр */
function prepFrames(src,n,clean){return loadImg(src).then(function(img){var c=fit(img,MAX.frames);if(clean)clearWhite(c);n=Math.max(1,Math.min(24,n|0||1));var fw=c.width/n,f=cvOf(fw,c.height);f.getContext("2d").drawImage(c,(n-1)*fw,0,fw,c.height,0,0,f.width,f.height);
 return blobOf(c,"image/png").then(function(b){return{blob:b,w:c.width,h:c.height,thumb:thumbOf(f),n:n}})})}
/* файл (звук, документ, гра): зберігаємо як є; мініатюра — своя картинка або значок із назвою */
function iconThumb(kind,name,ext){var c=cvOf(256,192),x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,192);g.addColorStop(0,kind==="sound"?"#e5dbff":kind==="game"?"#d3f9d8":"#d0ebff");g.addColorStop(1,"#ffffff");x.fillStyle=g;x.fillRect(0,0,256,192);
 x.font="72px serif";x.textAlign="center";x.textBaseline="middle";x.fillText(KINDS[kind].e,128,80);x.fillStyle="#1b1e28";x.font="800 18px Nunito, sans-serif";var t=String(name||"").slice(0,22);x.fillText(t,128,150);if(ext){x.fillStyle="#5b3cc4";x.font="800 14px Nunito, sans-serif";x.fillText(ext.toUpperCase(),128,174)}return c.toDataURL("image/png")}
function prepFile(o,kind){var f=o.file;if(!(f instanceof Blob))return Promise.reject(new Error("empty"));if(!f.size)return Promise.reject(new Error("empty"));if(f.size>MAXF)return Promise.reject(new Error("big"));
 var ext=String(o.ext||(f.name&&(f.name.match(/\.[a-z0-9]{1,5}$/i)||[""])[0])||"").toLowerCase().slice(0,6);
 var th=o.thumb?loadImg(o.thumb).then(function(im){return thumbOf(fit(im,512))},function(){return iconThumb(kind,o.name,ext)}):Promise.resolve(iconThumb(kind,o.name,ext));
 return th.then(function(t){return{blob:f,w:0,h:0,thumb:t,ext:ext,mime:f.type||"",open:o.open||o.from||""}})}
function prepare(src,kind,clean,n){if(kind==="frames")return prepFrames(src,n,clean);return loadImg(src).then(function(img){var c=fit(img,MAX[kind]||1024);
 if(kind==="bg"){var f=cvOf(c.width,c.height),fx=f.getContext("2d");fx.fillStyle="#fff";fx.fillRect(0,0,f.width,f.height);fx.drawImage(c,0,0);c=f} /* прозоре в JPEG стало б чорним */
 if(kind!=="bg"){if(clean)clearWhite(c);var t=trim(c);if(!t)throw new Error("empty");c=t}
 return(kind==="bg"?blobOf(c,"image/jpeg",.86):blobOf(c,"image/png")).then(function(b){return{blob:b,w:c.width,h:c.height,thumb:thumbOf(c)}})})}
/* образ з Ательє (тіло, крій, тканина): з ним герой у МультСтудії й Просторі 3D стає об'ємним */
function okLook(kind,l){if(kind!=="hero"||!l)return null;try{var s=typeof l==="string"?l:JSON.stringify(l);return s.length<700000&&JSON.parse(s).v===1?s:null}catch(e){return null}}
var asked=0;function persist(){if(asked)return;asked=1;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}}
function strip(r){var o={};for(var k in r)if(k!=="blob"&&k!=="base"&&k!=="layers"&&k!=="look")o[k]=r[k];if(r.layers)o.lay=r.layers.length;return o}
function b2u(b){return new Promise(function(ok,no){var f=new FileReader();f.onload=function(){ok(f.result)};f.onerror=no;f.readAsDataURL(b)})}
var SKR={KINDS:KINDS,ENVN:ENVN,
 ok:function(){return db().then(function(){return true},function(){return false})},
 put:function(o){if(SKR.resetting)return Promise.reject(new Error("reset"));var kind=KINDS[o.kind]?o.kind:"hero",LY=kind==="bg"&&o.base&&Array.isArray(o.layers)&&o.layers.length?o.layers.slice(-12):null;return(KINDS[kind].file?prepFile(o,kind):prepare(o.img,kind,o.clean,o.n)).then(function(p){return LY?prepare(o.base,"bg").then(function(q){return b2u(q.blob)}).then(function(u){p.base=u;return p},function(){return p}):p}).then(function(p){persist();
  var r={id:uid(),kind:kind,name:String(o.name||KINDS[kind].n).trim().slice(0,40)||KINDS[kind].n,from:o.from||"",origin:o.origin||"own",blob:p.blob,thumb:p.thumb,w:p.w,h:p.h,size:p.blob.size,t:o.t||Date.now()};if(p.n)r.n=p.n;if(KINDS[kind].file){r.ext=p.ext;r.mime=p.mime;r.open=p.open}if(LY&&p.base){r.base=p.base;r.layers=LY}if(o.trophy){r.trophy=String(o.trophy).slice(0,20);r.origin="reward"}if(o.ost)r.ost=String(o.ost).slice(0,8);var lk=okLook(kind,o.look);if(lk)r.look=lk;
  /* id: оновити наявну річ (частина трофея стала золотою), її мандрівки й ⭐ лишаються */
  return(o.id?SKR.get(o.id).then(function(x){if(x){r.id=x.id;if(x.used)r.used=x.used;if(x.fav)r.fav=1}}):Promise.resolve()).then(function(){return tx("readwrite",function(s){return s.put(r)})}).then(function(){try{dispatchEvent(new CustomEvent("skrynia",{detail:strip(r)}))}catch(e){}try{bc()&&bc().postMessage({id:r.id,kind:r.kind,name:r.name,from:r.from,t:r.t})}catch(e){}return r.id})})},
 list:function(f){f=f||{};return tx("readonly",function(s){return s.getAll()}).then(function(a){a=(a||[]).map(strip);if(f.kind)a=a.filter(function(r){return(Array.isArray(f.kind)?f.kind:[f.kind]).indexOf(r.kind)>=0});return a.sort(function(x,y){return y.t-x.t})})},
 get:function(id){return tx("readonly",function(s){return s.get(id)})},
 del:function(id){return tx("readwrite",function(s){return s.delete(id)})},
 rename:function(id,name){return SKR.get(id).then(function(r){if(!r)return;r.name=String(name||"").trim().slice(0,40)||r.name;return tx("readwrite",function(s){return s.put(r)})})},
 url:function(id){return SKR.get(id).then(function(r){return r?new Promise(function(res){var f=new FileReader();f.onload=function(){res(f.result)};f.readAsDataURL(r.blob)}):null})},
 usage:function(){return SKR.list().then(function(a){return{n:a.length,bytes:a.reduce(function(s,r){return s+(r.size||0)},0)}})}
};
/* ---------- вигляд вікон (власний, щоб працював і без kit.css) ---------- */
function css(){if(document.getElementById("skrCss"))return;if(!document.getElementById("skrCssR")){var r=document.createElement("style");r.id="skrCssR";r.textContent=".skr-rules{margin:8px 0;padding:10px 14px;border-radius:14px;background:#e7f5ff;color:#1b1e28;font:16px/1.45 Nunito,system-ui,sans-serif}.skr-rules ul{margin:6px 0 0;padding-left:20px}.skr-rules li{margin:2px 0}.skr-warn{margin:0 0 6px;padding:10px 14px;border-radius:14px;background:#fff3bf;color:#1b1e28;font:800 16px/1.4 Nunito,system-ui,sans-serif}.skr-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}.skr-b{display:inline-block;padding:10px 16px;border-radius:12px;border:2px solid #1b1e28;background:#fff;color:#1b1e28!important;font:800 16px Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer}.skr-main{background:#ffd23f}";document.head.appendChild(r)}var s=document.createElement("style");s.id="skrCss";s.textContent=
".skr-dlg{border:0;border-radius:20px;padding:0;max-width:min(680px,94vw);width:100%;background:#fff;color:#1b1e28;box-shadow:0 20px 60px rgba(20,20,50,.35);font:16px/1.45 Nunito,system-ui,sans-serif}"+
".skr-dlg::backdrop{background:rgba(20,18,40,.55)}.skr-in{padding:18px 18px 16px;max-height:86vh;overflow:auto}"+
".skr-h{display:flex;align-items:center;gap:10px;margin:0 0 10px}.skr-h b{font:800 19px/1.2 Unbounded,Nunito,sans-serif;flex:1}"+
".skr-x{border:0;background:#f1f0fb;color:#1b1e28;border-radius:12px;width:40px;height:40px;font:800 18px sans-serif;cursor:pointer}"+
".skr-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.skr-tabs button,.skr-b{border:2px solid #d9d4f5;background:#fff;color:#1b1e28;border-radius:12px;padding:8px 12px;font:800 15px Nunito,sans-serif;cursor:pointer;min-height:44px}"+
".skr-tabs button[aria-pressed=true]{background:#5b3cc4;border-color:#5b3cc4;color:#fff}.skr-b.go{background:#5b3cc4;border-color:#5b3cc4;color:#fff!important}.skr-b.ok{background:#2f9e44;border-color:#2f9e44;color:#fff}"+
".skr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px}"+
".skr-it{position:relative;border:2px solid #e3e0f5;border-radius:14px;background:repeating-conic-gradient(#f3f1fb 0 25%,#fff 0 50%) 0 0/18px 18px;padding:6px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;font:800 14px Nunito,sans-serif;color:#1b1e28;min-height:150px}"+
".skr-it:hover,.skr-it:focus-visible{border-color:#5b3cc4;outline:none}.skr-it img{width:100%;height:100px;object-fit:contain}.skr-it span{background:#fff;border-radius:8px;padding:1px 6px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".skr-it small{position:absolute;top:6px;left:6px;font-size:16px}.skr-empty{padding:18px;border:2px dashed #d9d4f5;border-radius:14px;text-align:center;color:#454b5c}"+
".skr-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}.skr-note{color:#454b5c;font-size:14.5px;margin:8px 0 0}"+
".skr-kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.skr-kinds button{border:2px solid #d9d4f5;background:#fff;color:#1b1e28;border-radius:14px;padding:10px 6px;font:800 15px Nunito,sans-serif;cursor:pointer}.skr-kinds button i{display:block;font-style:normal;font-size:28px}"+
".skr-kinds button[aria-pressed=true]{border-color:#5b3cc4;background:#efeafe}"+
".skr-soc{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0 0;font:700 14px Nunito,sans-serif}.skr-soc span{flex-basis:100%;color:inherit}.skr-soc a{border:2px solid #d9d4f5;border-radius:999px;padding:5px 12px;color:#5b3cc4;text-decoration:none;font-weight:800;background:#fff}.skr-soc a:hover{border-color:#5b3cc4}"+
".skr-aud{display:block;width:100%;margin:4px 0 8px}.skr-ico{font-size:64px;text-align:center;margin:4px 0}"+
".skr-prev{display:block;max-width:100%;max-height:260px;margin:0 auto;border-radius:12px;background:repeating-conic-gradient(#f3f1fb 0 25%,#fff 0 50%) 0 0/18px 18px}"+
".skr-name{width:100%;font:800 16px Nunito,sans-serif;padding:9px 12px;border:2px solid #d9d4f5;border-radius:12px;background:#fff;color:#1b1e28}"+
".skr-stat{font-weight:800;margin:0 0 6px;font-size:17px}.skr-warn{background:#fff4e0;border:2px solid #ffc078;border-radius:12px;padding:9px 12px;color:#5c3b00;font-weight:700;margin:6px 0}"+
".skr-menu{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.skr-menu .skr-b{text-align:left;width:100%}@media (max-width:520px){.skr-menu{grid-template-columns:1fr}}"+
".skr-lab{display:flex;gap:8px;align-items:center;font-weight:700;margin-top:8px}.skr-lab input{width:22px;height:22px}"+
".skr-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(30px);opacity:0;background:#1b1e28;color:#fff;padding:12px 18px;border-radius:14px;font:800 15px Nunito,sans-serif;z-index:2147483000;transition:.25s;pointer-events:none;max-width:90vw;text-align:center}.skr-toast.on{opacity:1;transform:translateX(-50%)}"+
"@media (prefers-color-scheme:dark){.skr-dlg{background:#1b1e28;color:#eef0f5}.skr-x{background:#2c3040;color:#eef0f5}.skr-tabs button,.skr-b,.skr-kinds button,.skr-name{background:#232736;color:#eef0f5;border-color:#3b4157}.skr-it{border-color:#3b4157;color:#1b1e28}.skr-note,.skr-empty{color:#c3c8d6}.skr-empty{border-color:#3b4157}.skr-kinds button[aria-pressed=true]{background:#33295e;border-color:#9775fa}.skr-warn{background:#3a2a10;color:#ffe3b0;border-color:#a8701a}}";
document.head.appendChild(s)}
function dlg(title,html,on){css();var d=document.createElement("dialog");d.className="skr-dlg";d.innerHTML='<div class="skr-in"><div class="skr-h"><b>'+title+'</b><button class="skr-x" data-x aria-label="Закрити">✕</button></div>'+html+"</div>";
 document.body.appendChild(d);var done=false;function close(v){if(done)return;done=true;try{d.close()}catch(e){}d.remove();on&&on.close&&on.close(v)}
 d.addEventListener("cancel",function(e){e.preventDefault();close(null)});d.addEventListener("click",function(e){if(e.target===d||e.target.hasAttribute("data-x"))close(null)});
 if(d.showModal)d.showModal();else d.setAttribute("open","");on&&on.open&&on.open(d,close);return d}
/* ---------- «Взяти з рюкзака» ---------- */
/* ---------- 📏 Герой для ігор: спільні умови й перевірка (РобоАрена, МультСтудія, ГраМайстерня, Космодиспетчер, Танкодром, ФотоЛаб) ---------- */
var HG={roboarena:["🤖","РобоАрена","стане роботом: колеса, ноги й зброю арена додасть сама"],multstudiia:["🎬","МультСтудія","ходитиме сценою: ноги мають бути внизу малюнка"],hramaisternia:["🎮","ГраМайстерня","бігатиме картою гри: малюй вигляд спереду"],kosmos:["🚀","Космодиспетчер","сяде пілотом у марсохід: голову й обличчя має бути добре видно"],tankodrom:["🪖","Танкодром","поїде на танку: малюй вигляд спереду"],fotolab:["📷","ФотоЛаб","стане в кадр фотостудії"]};
function envNow(){var p=location.pathname;return/roboarena/.test(p)?"roboarena":/multstudiia/.test(p)?"multstudiia":/tankodrom/.test(p)?"tankodrom":/hramaisternia/.test(p)?"hramaisternia":/kosmos/.test(p)?"kosmos":/fotolab/.test(p)?"fotolab":""}
SKR.heroRules=function(env){env=env===undefined?envNow():env;var g=HG[env];return'<div class="skr-rules"><b>📏 Герой для ігор має бути таким:</b><ul><li>👤 <b>цілий</b>, від голови до ніг, і <b>стоїть</b>, а не лежить</li><li>⬜ <b>без фону</b>: фон аркуша лишається білим</li><li>📐 <b>великий</b>: займає майже весь аркуш</li>'+(g?'<li>'+g[0]+' У грі «'+g[1]+'» герой '+g[2]+'.</li>':'')+'</ul></div>'};
SKR.heroFit=function(src){return loadImg(src).then(function(im){var c=document.createElement("canvas"),k=Math.min(1,200/Math.max(im.width||1,im.height||1));c.width=Math.max(4,Math.round((im.width||1)*k));c.height=Math.max(4,Math.round((im.height||1)*k));var x=c.getContext("2d");x.drawImage(im,0,0,c.width,c.height);var w=c.width,h=c.height,d=x.getImageData(0,0,w,h).data,n=0,i;for(i=3;i<d.length;i+=16)if(d[i]>40)n++;
 var a=function(X,Y){return d[(Y*w+X)*4+3]>200},corn=[a(0,0),a(w-1,0),a(0,h-1),a(w-1,h-1)].filter(Boolean).length;
 if(corn>=3)return{ok:false,why:"фон не прозорий: малюй героя без фону"};if(w>h*1.8)return{ok:false,why:"герой занадто широкий: він має стояти, а не лежати"};if(n<80)return{ok:false,why:"героя замало видно: намалюй його більшим"};return{ok:true}},function(){return{ok:true}})};
function heroWarn(why){return new Promise(function(res){dlg("⚠️ Цей герой може виглядати дивно",'<p class="skr-warn">У грі він може вийти не так, як ти задумав: '+esc(why)+'.</p>'+SKR.heroRules()+'<div class="skr-row"><button class="skr-b" data-go>Взяти все одно</button><a class="skr-b skr-main" href="/barvynka/" target="_blank" rel="noopener">🖍️ Перемалювати в Барвинці</a></div>',{open:function(d,close){d.querySelector("[data-go]").onclick=function(){close(true)}},close:function(v){res(!!v)}})})}
function needTrof(){return window.TROF?Promise.resolve():new Promise(function(res,rej){var s=document.createElement("script");s.src=(BASE||"")+"/site/trofei.js";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
/* ---------- 🎒 «Взяти з рюкзака» як ігровий інвентар ----------
   клітинки-слоти, відділи з лічильниками, рідкість за «мандрівками» роботи, ⭐ швидкі слоти, картка предмета */
var RAR=[{k:"common",n:"Звичайна",c:"#adb5bd"},{k:"rare",n:"Рідкісна",c:"#4dabf7"},{k:"epic",n:"Епічна",c:"#b197fc"},{k:"legend",n:"Легендарна",c:"#ffd43b"}];
function envHere(){var e=envNow();if(e)return e;var p=location.pathname.replace(/\/index\.html$/,"").split("/").filter(Boolean);return p.pop()||"site"}
function trips(r){var u=(r.used||[]).filter(function(e){return e!==r.from});return u.filter(function(e,i){return u.indexOf(e)===i})}
SKR.rarity=function(r){if(r.origin==="reward")return RAR[3];var n=trips(r).length;return RAR[n>=4?3:n>=2?2:n>=1?1:0]};
/* робота побувала в середовищі: так росте її рідкість */
SKR.use=function(id,env){env=env||envHere();return SKR.get(id).then(function(r){if(!r)return;r.used=r.used||[];if(r.used.indexOf(env)<0)r.used.push(env);return tx("readwrite",function(s){return s.put(r)})}).catch(function(){})};
SKR.fav=function(id,on){return SKR.get(id).then(function(r){if(!r)return;if(on)r.fav=1;else delete r.fav;return tx("readwrite",function(s){return s.put(r)})})};
function invCss(){if(document.getElementById("skrInvCss"))return;var s=document.createElement("style");s.id="skrInvCss";s.textContent=
".skr-inv{background:linear-gradient(160deg,#2d2366,#1b1e33);border-radius:18px;padding:12px;color:#fff;box-shadow:inset 0 0 0 2px #4b3d99}"+
".skr-inv .skr-tabs{margin:0 0 10px}.skr-inv .skr-tabs button{background:#3a2f7a;border-color:#5a4bb0;color:#fff}.skr-inv .skr-tabs button[aria-pressed=true]{background:#ffd43b;border-color:#ffd43b;color:#1b1e28}"+
".skr-inv .skr-tabs button em{font-style:normal;display:inline-block;min-width:22px;margin-left:4px;padding:0 6px;border-radius:999px;background:rgba(0,0,0,.28);font-size:13px}"+
".skr-cap{display:flex;justify-content:space-between;align-items:center;margin:0 0 8px;font:800 15px Nunito,sans-serif;color:#e5dbff}.skr-cap b{color:#fff}"+
".skr-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.skr-sl>*{min-width:0}"+
".skr-sl{position:relative;aspect-ratio:1;border-radius:14px;border:3px solid var(--rc,#5a4bb0);background:radial-gradient(circle at 50% 40%,#4a3d9a,#2a2260 75%);padding:6px 6px 24px;cursor:pointer;color:#fff;font:800 13px Nunito,sans-serif;display:block;width:100%;transition:transform .12s}"+
".skr-sl:hover,.skr-sl:focus-visible{transform:translateY(-2px);outline:3px solid #fff;outline-offset:1px}.skr-sl[aria-pressed=true]{outline:3px solid #ffd43b;outline-offset:2px}"+
".skr-sl img{display:block;width:100%;height:100%;min-width:0;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))}"+
".skr-sl .nm{position:absolute;left:4px;right:4px;bottom:4px;background:#fff;color:#1b1e28;border-radius:8px;padding:1px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}"+
".skr-sl .kd,.skr-sl .st,.skr-sl .nw,.skr-sl .nm{z-index:1}.skr-sl .kd{position:absolute;top:3px;left:4px;font-size:14px;line-height:1;padding:3px;border-radius:8px;background:rgba(27,30,51,.75)}.skr-sl .st{position:absolute;top:2px;right:5px;font-size:15px}"+
".skr-sl .nw{position:absolute;top:4px;right:4px;background:#ff6b6b;color:#fff;border-radius:999px;padding:0 6px;font-size:11.5px;letter-spacing:.02em}"+
".skr-sl.legend{box-shadow:0 0 14px rgba(255,212,59,.7)}.skr-sl.epic{box-shadow:0 0 10px rgba(177,151,252,.55)}"+
".skr-sl.lock img,.skr-card img.sil{filter:brightness(0) invert(1) opacity(.22)}.skr-sl.lock{border-style:dashed;border-color:#7d6fd0}.skr-sl.lock .nm{background:#3a2f7a;color:#e5dbff}.skr-sl.free{border:2px dashed #5a4bb0;background:rgba(255,255,255,.04);cursor:default}.skr-sl.free:hover{transform:none;outline:0}"+
".skr-card{display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:center;margin-top:12px;padding:12px;border-radius:16px;background:#fff;color:#1b1e28;border:3px solid var(--rc,#adb5bd)}"+
".skr-card img{width:120px;height:120px;object-fit:contain;border-radius:12px;background:repeating-conic-gradient(#f3f1fb 0 25%,#fff 0 50%) 0 0/16px 16px}"+
".skr-card h4{margin:0 0 4px;font:800 18px/1.25 Unbounded,Nunito,sans-serif}.skr-card p{margin:2px 0;font-size:15px;color:#2f3443}"+
".skr-rar{display:inline-block;padding:2px 10px;border-radius:999px;font:800 14px Nunito,sans-serif;color:#1b1e28;background:var(--rc)}"+
"#skrD{position:sticky;bottom:0;z-index:3}.skr-card .skr-row{margin-top:8px}.skr-tip{margin:10px 0 0;color:#e5dbff;font:700 14px/1.4 Nunito,sans-serif}"+
"@media (max-width:520px){.skr-inv{padding:10px}.skr-slots{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.skr-sl{padding:4px 4px 22px}.skr-sl .nm{font-size:12px}.skr-card{grid-template-columns:72px 1fr;gap:10px;padding:8px;box-shadow:0 -8px 18px rgba(20,16,50,.45)}.skr-card img{width:72px;height:72px}.skr-card h4{font-size:16px}.skr-card .tr{display:none}.skr-card .lg{display:none}.skr-card .skr-row{justify-content:flex-start;flex-wrap:nowrap}.skr-card [data-take]{flex:1}.skr-card .skr-b{padding:8px 10px}}"+
"@media (prefers-color-scheme:dark){.skr-card{background:#232736;color:#eef0f5}.skr-card p{color:#d3d8e4}.skr-card img{background:repeating-conic-gradient(#3a3f55 0 25%,#2c3040 0 50%) 0 0/16px 16px}}";
document.head.appendChild(s)}
function emptyText(cur){return EMPTYF[cur]?"Тут поки порожньо. "+EMPTYF[cur]:cur==="frames"?"Тут поки порожньо. У Барвинці відкрий «🎞️ Оживи героя» або таймлапс і натисни «🎒 Кадри в рюкзак».":cur==="poster"?"Тут поки порожньо. Зроби постер у ДизайнЛабі чи ФотоЛабі й натисни 🎒 угорі, а потім «Покласти в рюкзак».":cur==="all"?"Рюкзак поки порожній. Намалюй героя в Барвинці й натисни «🎒 У рюкзак».":"Тут поки порожньо. Намалюй "+(cur==="bg"?"фон":cur==="item"?"предмет":"героя")+" у Барвинці й натисни «🎒 У рюкзак»."}
SKR.pick=function(o){o=o||{};/* ext: рядок чи список — для всіх файлів; {film:[".json"]} — лише для названих видів */var exf=function(r){var e=o.ext;if(!e||!KINDS[r.kind].file)return true;if(typeof e==="object"&&!Array.isArray(e)){e=e[r.kind];if(!e)return true}return[].concat(e).indexOf(r.ext)>=0};var kinds=(o.kinds||Object.keys(KINDS)).filter(function(k){return KINDS[k]});invCss();return new Promise(function(res){
 var cur=kinds.length>1||kinds.indexOf("item")>=0?"all":kinds[0],sel=null,all=[];
 dlg(o.title||"🎒 Взяти з рюкзака",'<div class="skr-inv">'+(kinds.length>1||kinds.indexOf("item")>=0?'<div class="skr-tabs" role="group" aria-label="Відділи рюкзака">'+[["all","🎒","Усе"]].concat(kinds.map(function(k){return[k,KINDS[k].e,KINDS[k].many]})).concat(kinds.indexOf("item")>=0?[["trof","🏆","Трофеї"]]:[]).map(function(t){return'<button data-k="'+t[0]+'" aria-pressed="'+(t[0]===cur)+'">'+t[1]+" "+t[2]+'<em data-n="'+t[0]+'">0</em></button>'}).join("")+"</div>":"")+
  '<div class="skr-cap"><span>Слоти: <b id="skrCnt">0</b></span><span>⭐ улюблені — першими</span></div><div class="skr-slots" id="skrG" role="listbox" aria-label="Роботи в рюкзаку"></div><div id="skrD"></div>'+
  '<p class="skr-tip">Що в більшій кількості середовищ побувала робота, то вона рідкісніша: ⚪ звичайна → 🔵 рідкісна → 🟣 епічна → 🟡 легендарна.</p></div><div id="skrR"></div><p class="skr-note">Тут усе, що ти поклав у рюкзак в будь-якому середовищі сайту. <a href="'+SKR.href("/skrynia/")+'" target="_blank" rel="noopener">Відкрити весь рюкзак</a></p>',
 {open:function(d,close){var g=d.querySelector("#skrG"),det=d.querySelector("#skrD");
  function take(id){SKR.get(id).then(function(r){if(!r)return;var go=function(){if(!o.noUse)SKR.use(r.id);close(r)};if(r.kind!=="hero"||!r.blob||o.noUse)return go();var u=URL.createObjectURL(r.blob);SKR.heroFit(u).then(function(f){if(f.ok)return go();heroWarn(f.why).then(function(ok){if(ok)go()})})})}
  function card(r){var R=SKR.rarity(r),tr=trips(r).map(function(e){return ENVN[e]||e});det.innerHTML='<div class="skr-card" style="--rc:'+R.c+'"><img src="'+r.thumb+'" alt=""><div><h4>'+esc(r.name)+'</h4><p><span class="skr-rar" style="--rc:'+R.c+'">'+R.n+'</span> '+KINDS[r.kind].e+" "+KINDS[r.kind].n+'</p><p class="tr">Створено: '+esc(ENVN[r.from]||r.from||"—")+'</p><p class="tr">Побувала: '+(tr.length?esc(tr.join(", ")):"ще ніде, візьми її в гру чи мультик")+'</p>'+
    '<div class="skr-row"><button class="skr-b go" data-take>'+esc(o.take||"📥 Взяти")+'</button><button class="skr-b" data-fav aria-label="'+(r.fav?"Прибрати зі швидких слотів":"У швидкі слоти")+'">'+(r.fav?'☆<span class="lg"> Прибрати зі швидких</span>':'⭐<span class="lg"> У швидкі слоти</span>')+"</button></div></div></div>";
   det.querySelector("[data-take]").onclick=function(){take(r.id)};det.querySelector("[data-fav]").onclick=function(){SKR.fav(r.id,!r.fav).then(function(){r.fav=r.fav?0:1;load()})}}
  function draw(){var rr=d.querySelector("#skrR");if(rr)rr.innerHTML=(cur==="hero"||cur==="all"&&kinds.indexOf("hero")>=0)&&envNow()?SKR.heroRules():"";
   if(cur==="trof")return trof();var a=cur==="all"?all:all.filter(function(r){return r.kind===cur});a=a.slice().sort(function(x,y){return(y.fav?1:0)-(x.fav?1:0)||y.t-x.t});
   d.querySelector("#skrCnt").textContent=a.length+" / "+Math.ceil((a.length+4)/4)*4;
   if(!a.length){g.innerHTML='<div class="skr-empty" style="grid-column:1/-1;color:#fff;border-color:#5a4bb0">'+emptyText(cur)+"</div>";det.innerHTML="";return}
   var free=Math.ceil((a.length+4)/4)*4-a.length,now=Date.now();
   g.innerHTML=a.map(function(r){var R=SKR.rarity(r),nw=!trips(r).length&&now-r.t<3*864e5;return'<button class="skr-sl '+R.k+'" role="option" style="--rc:'+R.c+'" data-id="'+r.id+'" aria-pressed="'+(sel===r.id)+'" aria-label="'+esc(r.name)+", "+KINDS[r.kind].n+", "+R.n+'" title="'+esc(r.name)+" · "+R.n+'"><span class="kd">'+KINDS[r.kind].e+"</span>"+(r.fav?'<span class="st">⭐</span>':nw?'<span class="nw">нове</span>':"")+'<img src="'+r.thumb+'" alt=""><span class="nm">'+esc(r.name)+"</span></button>"}).join("")+new Array(free+1).join('<span class="skr-sl free" aria-hidden="true"></span>');
   g.querySelectorAll("[data-id]").forEach(function(b){b.onclick=function(){sel=b.dataset.id;g.querySelectorAll("[data-id]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});var r=a.filter(function(x){return x.id===sel})[0];if(r)card(r)};b.ondblclick=function(){take(b.dataset.id)}});
   var s=a.filter(function(x){return x.id===sel})[0]||a[0];sel=s.id;var sb=g.querySelector('[data-id="'+s.id+'"]');if(sb)sb.setAttribute("aria-pressed","true");card(s)}
  /* 🏆 полиця трофеїв: здобуті можна взяти, решта — силуети з підказкою, як здобути */
  function trof(){needTrof().then(function(){var mine={};all.forEach(function(r){if(r.trophy&&!mine[r.trophy])mine[r.trophy]=r});var n=Object.keys(mine).length,L=TROF.list.slice().sort(function(a,b){return!!mine[b.k]-!!mine[a.k]});
    d.querySelector("#skrCnt").textContent="🏆 "+n+" / "+L.length;
    g.innerHTML=L.map(function(t){var r=mine[t.k];var gt=!r&&TROF.put&&TROF.got()[t.k];if(gt)return'<button class="skr-sl legend" role="option" style="--rc:#ffd43b" data-back="'+t.k+'" aria-label="'+esc(t.n)+', трофей"><span class="kd">🏆</span><img src="'+TROF.url(t.k)+'" alt=""><span class="nm">'+esc(t.n)+'</span></button>';return r?'<button class="skr-sl legend" role="option" style="--rc:#ffd43b" data-id="'+r.id+'" aria-label="'+esc(t.n)+', трофей"><span class="kd">🏆</span><img src="'+r.thumb+'" alt=""><span class="nm">'+esc(t.n)+'</span></button>':'<button class="skr-sl lock" data-lock="'+t.k+'" aria-label="'+esc(t.n)+', ще не здобуто"><span class="kd">🔒</span><img src="'+TROF.url(t.k)+'" alt=""><span class="nm">???</span></button>'}).join("");
    g.querySelectorAll("[data-id]").forEach(function(b){b.onclick=function(){var r=all.filter(function(x){return x.id===b.dataset.id})[0];if(r)card(r);g.querySelectorAll(".skr-sl").forEach(function(x){x.setAttribute("aria-pressed",x===b)})};b.ondblclick=function(){take(b.dataset.id)}});
    g.querySelectorAll("[data-lock]").forEach(function(b){b.onclick=function(){var t=TROF.by(b.dataset.lock);g.querySelectorAll(".skr-sl").forEach(function(x){x.setAttribute("aria-pressed",x===b)});det.innerHTML='<div class="skr-card" style="--rc:#5a4bb0"><img class="sil" src="'+TROF.url(t.k)+'" alt=""><div><h4>🔒 '+esc(t.n)+'</h4><p><span class="skr-rar" style="--rc:#ffd43b">Легендарний трофей</span></p><p><b>Як здобути:</b> '+esc(t.how)+' ('+esc(t.env)+').</p></div></div>'}});
    g.querySelectorAll("[data-back]").forEach(function(b){b.onclick=function(){TROF.put(b.dataset.back).then(function(id){sel=id;load()})}});
    var f=g.querySelector('[aria-pressed="true"]')||g.querySelector("[data-id]")||g.querySelector("[data-lock]");if(f)f.click()},function(){g.innerHTML='<div class="skr-empty" style="grid-column:1/-1;color:#fff">Трофеї не завантажились — онови сторінку.</div>'})}
  function load(){SKR.list({kind:kinds}).then(function(a){a=a.filter(exf);all=a;
    d.querySelectorAll("[data-n]").forEach(function(e){var k=e.dataset.n;e.textContent=k==="all"?a.length:k==="trof"?a.filter(function(r){return r.trophy}).length:a.filter(function(r){return r.kind===k}).length;/* багато відділів: порожні ховаємо, щоб слоти були видні одразу */if(kinds.length>4&&k!=="all"&&k!=="trof"){var tb=e.closest("button");if(tb)tb.hidden=e.textContent==="0"&&k!==cur}});draw()},function(){g.innerHTML='<div class="skr-empty" style="grid-column:1/-1;color:#fff">Цей браузер не дає зберігати рюкзак (можливо, приватний режим).</div>'})}
  d.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){cur=b.dataset.k;d.querySelectorAll("[data-k]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});draw()}});load()},close:res})})};
/* ---------- «Покласти в рюкзак» ---------- */
SKR.putDialog=function(o){o=o||{};var kinds=(o.kinds||["hero","item","bg"]).filter(function(k){return KINDS[k]}),cur=o.kind&&KINDS[o.kind]?o.kind:kinds[0];return new Promise(function(res){
 var imgOf=function(k){return(o.imgs&&o.imgs[k])||o.img},srcOf=function(im){return im instanceof HTMLCanvasElement?im.toDataURL("image/png"):im.src};
 loadImg(o.img).then(function(im){var src=srcOf(im);
  dlg("🎒 Покласти в рюкзак",'<img class="skr-prev" src="'+src+'" alt="Мій малюнок">'+(kinds.length>1?'<div class="skr-kinds">'+kinds.map(function(k){return'<button data-k="'+k+'" aria-pressed="'+(k===cur)+'"><i>'+KINDS[k].e+"</i>"+KINDS[k].n+"</button>"}).join("")+"</div>":"")+
   '<label class="skr-note" for="skrN">Як назвеш?</label><input class="skr-name" id="skrN" maxlength="40" value="'+esc(o.name||"")+'" placeholder="Наприклад: Кіт Мурчик">'+
   (o.clean!==false?'<label class="skr-lab" id="skrCl"><input type="checkbox" id="skrC" checked> Прибрати білий фон навколо</label>':"")+
   '<div class="skr-row"><button class="skr-b go" id="skrOk">🎒 Покласти</button><button class="skr-b" data-x>Скасувати</button></div><p class="skr-note">Потім цю роботу можна взяти в МультСтудію 3D, Барвинку й на сторінці «Мій рюкзак». Усе зберігається лише в цьому браузері.</p>',
   {open:function(d,close){var nm=d.querySelector("#skrN");function upd(){var cl=d.querySelector("#skrCl");if(cl)cl.style.display=cur==="bg"||cur==="poster"?"none":"";if(o.imgs){var pv=d.querySelector(".skr-prev");loadImg(imgOf(cur)).then(function(m){if(pv)pv.src=srcOf(m)},function(){})}if(!nm.value||nm.dataset.auto){nm.value=o.name||("Мій "+KINDS[cur].n.toLowerCase());nm.dataset.auto=1}}
    nm.oninput=function(){delete nm.dataset.auto};
    d.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){cur=b.dataset.k;d.querySelectorAll("[data-k]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});upd()}});upd();
    d.querySelector("#skrOk").onclick=function(){var btn=this;btn.disabled=true;var c=d.querySelector("#skrC");
     SKR.put({kind:cur,name:nm.value,from:o.from,img:imgOf(cur),base:o.bases&&o.bases[cur],layers:o.layers&&o.layers[cur],clean:cur!=="bg"&&cur!=="poster"&&(!c||c.checked),origin:o.origin,look:o.look}).then(function(id){toast("🎒 «"+(nm.value||KINDS[cur].n)+"» тепер у рюкзаку!");close(id)},function(e){btn.disabled=false;toast(e&&e.message==="empty"?"Малюнок порожній — спершу щось намалюй 🙂":"Не вдалося зберегти: браузер не дав місця. Звільни рюкзак або збережи файл.")})}},close:res})},function(){res(null)})})};
/* ---------- «Покласти в рюкзак» файл: звук, документ, гру ---------- */
SKR.putFileDialog=function(o){o=o||{};var kind=KINDS[o.kind]&&KINDS[o.kind].file?o.kind:"doc";return new Promise(function(res){
 var prev=kind==="sound"&&o.file?'<audio class="skr-aud" controls src="'+URL.createObjectURL(o.file)+'"></audio>':o.thumb?'<img class="skr-prev" src="'+(o.thumb instanceof HTMLCanvasElement?o.thumb.toDataURL("image/png"):o.thumb)+'" alt="">':'<div class="skr-ico">'+KINDS[kind].e+'</div>';
 dlg("🎒 Покласти в рюкзак: "+KINDS[kind].n.toLowerCase(),prev+'<label class="skr-note" for="skrN">Як назвеш?</label><input class="skr-name" id="skrN" maxlength="40" value="'+esc(o.name||("Мій "+KINDS[kind].n.toLowerCase()))+'">'+
  '<div class="skr-row"><button class="skr-b go" id="skrOk">🎒 Покласти</button><button class="skr-b" data-x>Скасувати</button></div><p class="skr-note">'+(kind==="sound"?"Звук можна взяти в МультСтудію, Фрірайдер і ГраМайстерню":kind==="game"?"Гру можна знову відкрити в ГраМайстерні":"Файл можна знову відкрити в цьому середовищі")+' і зберегти на пристрій разом з рюкзаком.</p>',
  {open:function(d,close){var nm=d.querySelector("#skrN");d.querySelector("#skrOk").onclick=function(){var btn=this;btn.disabled=true;
    SKR.put({kind:kind,file:o.file,name:nm.value,from:o.from,ext:o.ext,thumb:o.thumb,open:o.open}).then(function(id){toast("🎒 «"+(nm.value||KINDS[kind].n)+"» тепер у рюкзаку!");close(id)},function(e){btn.disabled=false;toast(e&&e.message==="big"?"Файл завеликий для рюкзака (понад 12 МБ)":e&&e.message==="empty"?"Тут поки нічого зберігати 🙂":"Не вдалося зберегти: браузер не дав місця. Звільни рюкзак або збережи файл.")})}},close:res})})};
/* ---------- 🎒 меню рюкзака в будь-якому середовищі (кнопка в шапці kit.js) ----------
   SKR.menu({env, title, put:()=>canvas|null, putKinds, take:{kinds,title,fn(record)}}) */
function nw(n){var a=n%10,b=n%100;return a===1&&b!==11?"робота":a>=2&&a<=4&&(b<12||b>14)?"роботи":"робіт"}
function mb(b){return b<1048576?Math.max(1,Math.round(b/1024))+" КБ":(b/1048576).toFixed(1).replace(".",",")+" МБ"}
SKR.menu=function(o){o=o||{};var env=o.env||"";if(env&&o.title&&!ENVN[env])ENVN[env]=o.title;
 return new Promise(function(res){
 dlg("🎒 Мій рюкзак",'<div id="skrSt">…</div><div class="skr-menu">'+(eksp()?'<a data-ek class="skr-b go" href="'+SKR.href("/ekspedytsiia/")+'" style="text-decoration:none">🧭 До карти експедиції</a>':"")+
  (o.take?'<button class="skr-b go" data-m="take">📥 '+esc(o.take.label||"Взяти з рюкзака")+'</button>':"")+
  (o.take&&(o.take.kinds||[]).indexOf("item")>=0?"":'<button class="skr-b'+(o.take||o.put||o.putFile?"":" go")+'" data-m="wh">🧭 Де діють мої речі й трофеї</button>')+
  (o.put?'<button class="skr-b'+(o.take?"":" go")+'" data-m="put">🎒 Покласти в рюкзак те, що на екрані</button>':"")+(o.putFile?'<button class="skr-b'+(o.take||o.put?"":" go")+'" data-m="putf">🎒 Покласти в рюкзак '+esc(o.putFileLabel||"цю роботу")+'</button>':"")+
  '<button class="skr-b" data-m="save">💾 Зберегти рюкзак на пристрій</button><button class="skr-b" data-m="load">📂 Відновити рюкзак з файлу</button>'+
  '<a class="skr-b" data-m="all" href="'+SKR.href("/skrynia/")+'" target="_blank" rel="noopener" style="text-decoration:none">🗂 Відкрити весь рюкзак</a><a class="skr-b" href="'+SKR.href("/skrynia/#progres")+'" target="_blank" rel="noopener" style="text-decoration:none">⭐ Мій прогрес і трофеї</a><button class="skr-b" data-m="np">🧑‍🎓 Новий учень</button></div>'+
  '<input type="file" id="skrF" accept=".zip,application/zip,.txt,text/plain" hidden><p class="skr-note">Рюкзак спільний для всіх середовищ сайту: герої, фони, предмети, постери, звуки, документи, таблиці, презентації, ігри, трофеї й твій прогрес. Документи, презентації й таблиці потрапляють сюди самі. Без акаунта й без інтернету, нічого нікуди не надсилається.</p>',
 {open:function(d,close){var st=d.querySelector("#skrSt");
  function stat(){SKR.usage().then(function(u){var sv=SKR.saved(),days=sv?Math.floor((Date.now()-sv.t)/864e5):-1;
   st.innerHTML='<p class="skr-stat">У рюкзаку '+u.n+" "+nw(u.n)+(u.n?" · "+mb(u.bytes):"")+"</p>"+(!u.n?'<p class="skr-note">Поки порожньо. Поклади сюди свого героя з Барвинки або роботу з цього середовища.</p>':sv?'<p class="skr-note">💾 На пристрій востаннє збережено '+(days<1?"сьогодні":days===1?"вчора":days+" дн. тому")+"."+(days>=7?" Час зберегти ще раз.":"")+"</p>":'<p class="skr-warn">⚠️ Рюкзак живе лише в цьому браузері. Збережи його файлом на пристрій, щоб не загубити роботи й перенести їх на інший комп\'ютер, планшет чи телефон.</p>')},
   function(){st.innerHTML='<div class="skr-empty">Цей браузер не дає зберігати рюкзак (можливо, приватний режим). Відкрий сайт у звичайному вікні.</div>'})}
  stat();
  d.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(e){var m=b.dataset.m;
   if(m==="all")return;
   if(m==="take"){close("take");SKR.pick({kinds:o.take.kinds,title:o.take.title,ext:o.take.ext}).then(function(r){if(r&&o.take.fn)o.take.fn(r)});return}
   if(m==="wh"){close("wh");SKR.where();return}
   if(m==="put"){var c=null;try{c=o.put()}catch(x){}if(!c){toast("На екрані поки нема малюнка, який можна покласти в рюкзак");return}close("put");SKR.putDialog({img:c,from:env,kinds:o.putKinds||["poster","bg","item","hero"],name:o.putName}).then(function(id){if(id)SKR.get(id).then(function(r){SKR.next({env:env,force:1,text:"Твоя робота в рюкзаку. Куди її візьмемо?",items:SKR.goes[r&&r.kind]||["film","box"]})},function(){})});return}
   if(m==="putf"){close("putf");Promise.resolve().then(function(){return o.putFile()}).then(function(f){if(!f){toast("Тут поки нічого зберігати в рюкзак 🙂");return}f.from=f.from||env;SKR.putFileDialog(f).then(function(id){if(id&&eksp())SKR.next({env:env,force:1,saved:1,text:"Робота в рюкзаку. Глянь на карті, що далі!",items:[]})})},function(){toast("Не вдалося підготувати файл")});return}
   if(m==="save"){b.disabled=true;SKR.exportZip().then(function(n){b.disabled=false;stat();toast(!n?"Рюкзак порожній — нема що зберігати":SKR.lastHow==="share"?"💾 Рюкзак збережено":"💾 Файл рюкзака завантажено. Шукай його в «Завантаженнях».")},function(x){b.disabled=false;if(!x||x.name!=="AbortError")toast("Не вдалося зберегти файл")});return}
   if(m==="np"){close("np");SKR.newPupil();return}
   if(m==="load"){d.querySelector("#skrF").click()}}});
  d.querySelector("#skrF").onchange=function(){var f=this.files[0];this.value="";if(!f)return;SKR.importAny(f).then(function(r){toast(SKR.importMsg(r));stat()},function(){toast("Це не файл рюкзака urokinfo (потрібен .zip рюкзака або .txt з кодом прогресу)")})}},close:res})})};
/* ---------- 🧭 куди взяти річ: середовища, де вона справді стане на місце ----------
   #skr=id — середовище саме поставить її (take.fn у KIT.start); без нього — підказка, яку кнопку натиснути там */
var WHERE=[
 ["🎬","МультСтудія 3D","/seredovyshcha/multstudiia/",["hero","item","bg","poster","frames","sound","film"],"стане на сцену мультика",1],
 ["📷","ФотоЛаб","/seredovyshcha/fotolab/",["hero","item","bg","poster"],"потрапить у кадр фотостудії",1],
 ["🤖","РобоАрена 3D","/seredovyshcha/roboarena/",["hero","item"],"вийде на арену замість робота",1],
 ["🎨","ДизайнЛаб","/seredovyshcha/dyzain/",["hero","item","bg","poster"],"стане частиною постера",1],
 ["📄","ДокументЛаб","/seredovyshcha/dokument/",["hero","item","bg","poster"],"стане малюнком у тексті",1],
 ["🖥️","ПрезентаціяЛаб","/seredovyshcha/prezentatsiia/",["hero","item","bg","poster"],"з'явиться на слайді",1],
 ["🎮","ГраМайстерня 3D","/hramaisternia/",["hero","item"],"там натисни «🎒 Мій герой», і ним гратимуть",0],
 ["👗","Ательє героя","/atelie/",["hero","item"],"одягнеш героя у свій одяг",1],
 ["🚵","Фрірайдер NY","/fririder/",["sound"],"зазвучить у заїзді, на фініші чи коли впадеш",1],
 ["🎮","ГраМайстерня 3D","/hramaisternia/",["sound"],"зазвучить у твоїй грі",1]];
SKR.where=function(rec){var go=function(r){if(!r)return;var L=WHERE.filter(function(w){return w[3].indexOf(r.kind)>=0});
  dlg("🧭 Куди взяти «"+esc(r.name)+"»?",'<p class="skr-note" style="font-size:16px;margin:0 0 10px">Вибери середовище. Робота в рюкзаку лишиться.</p><div class="skr-menu">'+L.map(function(w){return'<a class="skr-b" style="text-decoration:none;font-weight:600" href="'+SKR.href(w[2])+(w[5]?"#skr="+r.id:"")+'"><b>'+w[0]+" "+w[1]+"</b><br>"+w[4]+"</a>"}).join("")+
   (r.trophy?'<button class="skr-b" data-tr>⚡ <b>Сила трофея</b><br>у яких іграх вона допомагає</button>':"")+"</div>",{open:function(d,close){var t=d.querySelector("[data-tr]");if(t)t.onclick=function(){close();needTrof().then(function(){TROF.open(r.trophy)})}}})};
 if(rec){go(rec);return}SKR.pick({kinds:["hero","item","bg","poster"],title:"🧭 Яку річ хочеш використати?",take:"🧭 Куди її взяти",noUse:1}).then(go)};
/* ---------- позначка «Зроблено на urokinfo.com.ua» ---------- */
function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
SKR.stamp=function(img,env){return loadImg(img).then(function(im){var w0=im.naturalWidth||im.width,h0=im.naturalHeight||im.height,k=Math.min(1,1600/Math.max(w0,h0)),w=Math.round(w0*k),h=Math.round(h0*k);
 var s=Math.max(1,Math.min(w,h)/420),bh=Math.round(60*s),pad=Math.round(18*s),c=cvOf(w,h+bh),x=c.getContext("2d");
 x.fillStyle="#ffffff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,w,h);
 x.fillStyle="#5b3cc4";x.fillRect(0,h,w,bh);x.textBaseline="middle";x.fillStyle="#ffffff";
 var t1="🎒 Зроблено на urokinfo.com.ua",t2=ENVN[env]||"",f1=Math.round(24*s),f2=Math.round(19*s);
 x.font="800 "+f1+"px Nunito,system-ui,sans-serif";var w1=x.measureText(t1).width;if(w1>w-pad*2){f1=Math.floor(f1*(w-pad*2)/w1);x.font="800 "+f1+"px Nunito,system-ui,sans-serif";w1=x.measureText(t1).width}
 x.fillText(t1,pad,h+bh/2);
 if(t2){x.font="700 "+f2+"px Nunito,system-ui,sans-serif";var tw=x.measureText(t2).width;if(pad*3+w1+tw<w){x.textAlign="right";x.fillStyle="#e5dbff";x.fillText(t2,w-pad,h+bh/2)}}
 return blobOf(c,"image/png")})};
/* ---------- «Поділитися» ---------- */
SKR.shareDialog=function(o){o=o||{};var env=o.env||"",url=o.url||(location.origin+location.pathname),name=(o.name||"Моя робота").trim();
 var made=o.blob?Promise.resolve(o.blob):SKR.stamp(o.img,env);
 return made.then(function(blob){var fname=(name.replace(/[\\/:*?"<>|]+/g,"").slice(0,40)||"робота")+(/video/.test(blob.type)?(/mp4/.test(blob.type)?".mp4":".webm"):".png"),file=null;
  try{file=new File([blob],fname,{type:blob.type})}catch(e){}
  var canFile=!!(file&&navigator.canShare&&navigator.canShare({files:[file]})),text=name+" — я зробив це на urokinfo.com.ua"+(ENVN[env]?" у середовищі «"+ENVN[env]+"»":"")+". Спробуй і ти: "+url+" #urokinfo";
  var prev=/image/.test(blob.type)?URL.createObjectURL(blob):"";
  return new Promise(function(res){dlg("📤 Поділитися",(prev?'<img class="skr-prev" src="'+prev+'" alt="Як виглядатиме допис">':"")+
   '<p class="skr-note"><b>Покажи друзям і рідним!</b> Знизу вже є позначка «Зроблено на urokinfo.com.ua», а в дописі буде посилання, щоб інші теж могли спробувати.</p>'+
   '<p class="skr-note">👨‍👩‍👧 TikTok, Instagram, Threads і Facebook — лише з 13 років. Якщо тобі менше, попроси батьків або вчителя поділитися. Не пиши в дописі своє прізвище, школу й клас.</p>'+
   '<div class="skr-row">'+(canFile?'<button class="skr-b go" id="skrSh">📤 Поділитися</button>':"")+'<button class="skr-b'+(canFile?"":" go")+'" id="skrDl">💾 Завантажити</button><button class="skr-b" id="skrCp">🔗 Копіювати посилання</button></div>'+
   (canFile?"":'<p class="skr-note">На комп\'ютері: завантаж '+(/video/.test(blob.type)?"відео":"картинку")+', а потім додай '+(/video/.test(blob.type)?"його":"її")+' до допису разом із посиланням.</p>')+SOCH,
   {open:function(d,close){var sh=d.querySelector("#skrSh");if(sh)sh.onclick=function(){navigator.share({files:[file],title:name,text:text}).then(function(){toast("📤 Надіслано!");close(1)},function(){})};
    d.querySelector("#skrDl").onclick=function(){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);toast("💾 Файл збережено")};
    d.querySelector("#skrCp").onclick=function(){(navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(function(){toast("🔗 Текст із посиланням скопійовано")},function(){prompt("Скопіюй текст:",text)})}},
    close:function(v){if(prev)setTimeout(function(){URL.revokeObjectURL(prev)},1000);res(v)}})})})};
/* ---------- ⭐ прогрес (XP, значки, середовища, трофеї) у тому ж файлі рюкзака; старий код IHP1 теж приймаємо ---------- */
function PK(k){return k==="ih-xp"||k==="trofei"||k==="isl-r"||/^env-/.test(k)}
function PKOK(k){return PK(k)||PUPIL.test(k)}
/* усе, що належить учневі (у файл рюкзака і в очищення «Новий учень»). Дані вчителя (Конструктор kb-*, Журнал zj-*, Пульт pult-*, відгуки ufb-*, форма uk-forma, клас РобоАрени arena-class, вибір Інфо-битви ib-sel) і налаштування пристрою (тема, звук, 3D) сюди не входять */
var PUPIL=/^(atelie(-im)?$|heroi-|env-|mh-|aw-|proj-|fririder-|hra-(draft|mine|pass|myhero|shared-)|fort-(save|cur|k$|seen-)|ferma-(save|cur|k$)|kos-(own|pilot|cur|badge|seen|save|k$|view)|ryb-(save|recent|chas|k$)|sklad-(ed|prog|code)$|dv-(xp|vezha|vz-own|vz-set|names|hero)$|tank-(ed|won)$|p3-(set|scene)$|ost-[nc]$|liga|isl-|g2:|u-badges-|prak-)|^(ih-xp|ih-name|inv-eq|trofei|ui-hist|skr-saved|u-proj|live|live-name|gl-name|kbd-stat|sortyk_rw|ostrovy|quiz8v1|match8-sec|mbit4|htmllab8|gramota|mv-gal|fz-reps)$/;
SKR.PUPIL=PUPIL;
/* бази браузера з роботами учня: малюнки й чернетки Барвинки, 3D-сцени Простору 3D */
var IDBS=["barvynka","urokinfo-prostir"];
function idbOpen(n){return new Promise(function(res){var known=indexedDB.databases?indexedDB.databases().then(function(l){return l.some(function(d){return d.name===n})}):Promise.resolve(true);known.then(function(ok){if(!ok)return res(null);var r=indexedDB.open(n);r.onsuccess=function(){res(r.result)};r.onerror=function(){res(null)};r.onupgradeneeded=function(){}},function(){res(null)})})}
function enc(v,bins){if(v instanceof Blob){bins.push(v);return{__b:bins.length-1,t:v.type}}if(v instanceof ArrayBuffer){bins.push(new Blob([v]));return{__ab:bins.length-1}}if(ArrayBuffer.isView(v)){bins.push(new Blob([v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength)]));return{__ta:bins.length-1,c:v.constructor.name}}
 if(Array.isArray(v))return v.map(function(x){return enc(x,bins)});if(v&&typeof v==="object"&&!(v instanceof Date)){var o={};for(var k in v)o[k]=enc(v[k],bins);return o}return v}
function dec(v,get){if(Array.isArray(v))return v.map(function(x){return dec(x,get)});if(v&&typeof v==="object"){if(typeof v.__b==="number")return new Blob([get(v.__b)],{type:v.t||""});if(typeof v.__ab==="number")return get(v.__ab).slice().buffer;if(typeof v.__ta==="number"){var C=self[v.c]||Uint8Array,b=get(v.__ta).slice().buffer;return new C(b)}var o={};for(var k in v)o[k]=dec(v[k],get);return o}return v}
function idbDump(bins){return Promise.all(IDBS.map(function(n){return idbOpen(n).then(function(d){if(!d)return null;var names=[].slice.call(d.objectStoreNames);if(!names.length){d.close();return null}
 return Promise.all(names.map(function(sn){return new Promise(function(res){var st=d.transaction(sn,"readonly").objectStore(sn),recs=[],c=st.openCursor();c.onsuccess=function(){var cu=c.result;if(cu){recs.push({k:st.keyPath?undefined:cu.key,v:enc(cu.value,bins)});cu.continue()}else res({n:sn,kp:st.keyPath,ai:st.autoIncrement,recs:recs})};c.onerror=function(){res({n:sn,kp:st.keyPath,ai:st.autoIncrement,recs:[]})}})})).then(function(stores){var o={name:n,v:d.version,stores:stores};d.close();return o})})})).then(function(a){return a.filter(Boolean)})}
function idbLoad(dump,get){return dump.reduce(function(p,D){return p.then(function(){return new Promise(function(res){if(!D||IDBS.indexOf(D.name)<0)return res();var r=indexedDB.open(D.name,D.v||1);r.onupgradeneeded=function(){var d=r.result;D.stores.forEach(function(s){if(!d.objectStoreNames.contains(s.n))d.createObjectStore(s.n,s.kp?{keyPath:s.kp,autoIncrement:!!s.ai}:{autoIncrement:!!s.ai})})};
 r.onerror=function(){res()};r.onsuccess=function(){var d=r.result,n=0;var ok=D.stores.filter(function(s){return d.objectStoreNames.contains(s.n)});if(!ok.length){d.close();return res()}var t=d.transaction(ok.map(function(s){return s.n}),"readwrite");
  ok.forEach(function(s){var st=t.objectStore(s.n);s.recs.forEach(function(x){try{var v=dec(x.v,get);if(st.keyPath)st.put(v);else st.put(v,x.k);n++}catch(e){}})});t.oncomplete=t.onerror=t.onabort=function(){d.close();res(n)}}})})},Promise.resolve())}
/* 🏗️ спільний ПК: «Міста класів» кількох учнів (site/bud.js, ключі mb-*). У файл іде лише місто поточного учня — під звичайними ключами, щоб удома відкрилось одразу */
function budId(){try{var d=JSON.parse(localStorage.getItem("mb-list")||"null");return d&&!d.solo&&d.cur?d.cur:""}catch(e){return""}}
var CITYK=/^env-(les-|misto\d|shl$)/;
function budKey(k){var b=budId();if(!b||!CITYK.test(k))return k;if(k==="env-shl")return"mb-p-"+b;return k.indexOf("env-les-")===0?"mb-l-"+b+"-"+k.slice(8):"mb-m-"+b+"-"+k.slice(9)}
SKR.progMake=function(core){var o={};try{var b=budId();for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(b){if(CITYK.test(k))continue;if(k==="mb-p-"+b){o["env-shl"]=localStorage.getItem(k);continue}if(k.indexOf("mb-l-"+b+"-")===0){o["env-les-"+k.slice(b.length+6)]=localStorage.getItem(k);continue}if(k.indexOf("mb-m-"+b+"-")===0){o["env-misto"+k.slice(b.length+6)]=localStorage.getItem(k);continue}}if(core?PK(k):PUPIL.test(k))o[k]=localStorage.getItem(k)}}catch(e){}return o};
function needXP(){return window.XP?Promise.resolve():new Promise(function(res){var s=document.createElement("script");s.src="/site/xp.js";s.onload=res;s.onerror=function(){res()};document.head.appendChild(s)})}
function doneN(v){try{var o=JSON.parse(v);return o&&o.done?Object.keys(o.done).length:0}catch(e){return 0}}
function stepsN(v){try{var o=JSON.parse(v)||{};return Array.isArray(o.done)?o.done.length:Object.keys(o).filter(function(k){return/^t\d+$/.test(k)&&o[k]}).length}catch(e){return 0}}
function islMerge(y,x,full){var n=0;if(!full){Object.keys(x).forEach(function(k){if(!((y[k]||0)>=x[k])){y[k]=x[k];n++}});return n}
 y.s=y.s||{};y.p=y.p||{};Object.keys(x.s||{}).forEach(function(k){if(/^[2-4]-\d+$/.test(k)&&!(y.s[k]>=x.s[k])){y.s[k]=+x.s[k]||0;n++}});
 Object.keys(x.p||{}).forEach(function(k){var a=y.p[k],b=x.p[k];if(!/^[2-4]-\d$/.test(k)||!b)return;if(!a){y.p[k]={t:b.t||1,g:b.g?1:0};n++}else if(b.g&&!a.g){a.g=1;delete a.put;n++}});return n}
SKR.progApply=function(o){return needXP().then(function(){return o&&o["env-dani"]&&!window.DANI?new Promise(function(res){var s=document.createElement("script");s.src="/site/dani-ihor.js";s.onload=s.onerror=function(){res()};document.head.appendChild(s)}):0}).then(function(){var n=0,xp=0;if(!o||typeof o!=="object")return{n:0,xp:0};
 Object.keys(o).forEach(function(k){var v=o[k];if(!PKOK(k)||typeof v!=="string")return;
  if(k==="ih-xp"){try{xp=window.XP&&XP.merge?XP.merge(JSON.parse(v))||0:0}catch(e){}return}
  if(k==="trofei"){try{var a=JSON.parse(v)||{},b=JSON.parse(localStorage.getItem("trofei")||"{}")||{};Object.keys(a).forEach(function(t){if(!b[t]){b[t]=a[t];n++}});localStorage.setItem("trofei",JSON.stringify(b))}catch(e){}return}
  /* острови 2–4 класів: наліпки, частини трофеїв і значки додаються, а не затирають одне одного; пройдений раз острів лишається пройденим */
  if(k==="isl-r"||/^u-badges-/.test(k)){try{var x=JSON.parse(v)||{},y=JSON.parse(localStorage.getItem(k)||"{}")||{};n+=islMerge(y,x,k==="isl-r");localStorage.setItem(k,JSON.stringify(y))}catch(e){}return}
  if(/^(g2:|prak-)/.test(k)){try{var c0=localStorage.getItem(k);if(c0==null||stepsN(v)>stepsN(c0)){localStorage.setItem(k,v);n++}}catch(e){}return}
  /* шлях учня: зроблені кроки з двох пристроїв додаються */
  if(k==="env-shl"){try{var q=budKey(k),u=JSON.parse(v)||{},w=JSON.parse(localStorage.getItem(q)||"null");if(w){w.d=w.d||{};w.sk=w.sk||{};Object.keys(u.d||{}).forEach(function(z){if(!w.d[z]){w.d[z]=+u.d[z]||1;n++}});Object.keys(u.sk||{}).forEach(function(z){w.sk[z]=1});if(!w.k)w.k=u.k;if(!w.at)w.at=u.at}else{w=u;n++}localStorage.setItem(q,JSON.stringify(w))}catch(e){}return}
  /* 📊 журнал ігор (site/dani-ihor.js): рядки з двох пристроїв разом */
  if(k==="env-dani"){try{var j0=localStorage.getItem(k),j1=JSON.parse(v);if(!j0){localStorage.setItem(k,v);n++}else if(window.DANI&&j1&&j1.v===1){var j2=JSON.stringify(DANI.merge(JSON.parse(j0),j1));if(j2!==j0){localStorage.setItem(k,j2);n++}}}catch(e){}return}
  if(!PK(k)&&!PUPIL.test(k))return;k=budKey(k);var cur=localStorage.getItem(k);if(cur==null||(/^(env|mb-l)-/.test(k)&&doneN(v)>doneN(cur))){try{localStorage.setItem(k,v);n++}catch(e){}}});return{n:n,xp:xp}})};
SKR.progCodeMake=function(){var b=new TextEncoder().encode(JSON.stringify(SKR.progMake(1))),s="";b.forEach(function(c){s+=String.fromCharCode(c)});return"IHP1."+btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
SKR.progCode=function(code){code=String(code||"").replace(/\s+/g,"");if(!/^IHP1\.[A-Za-z0-9_-]+$/.test(code))return null;try{var s=atob(code.slice(5).replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(new TextDecoder().decode(Uint8Array.from(s,function(c){return c.charCodeAt(0)})))}catch(e){return null}};
/* будь-який файл рюкзака: .zip (роботи + прогрес) або старий .txt з кодом прогресу → {n робіт, p наборів, xp} */
SKR.importAny=function(f){return f.slice(0,5).text().then(function(h){if(h==="IHP1."||/\.txt$/i.test(f.name||""))return f.text().then(function(t){var o=SKR.progCode(t);if(!o)throw new Error("not-skrynia");return SKR.progApply(o).then(function(r){return{n:0,p:r.n,xp:r.xp}})});
 return SKR.importZip(f).then(function(n){var r=SKR._lastProg||{n:0,xp:0};return{n:n,p:r.n,xp:r.xp}})})};
SKR.importMsg=function(r){var a=[];if(r.n)a.push(r.n+" "+nw(r.n));if(r.xp)a.push("+"+r.xp+" XP");if(r.p)a.push("прогрес (наборів і трофеїв: "+r.p+")");return a.length?"📂 Повернуто в рюкзак: "+a.join(", "):"Усе з цього файлу вже є в рюкзаку"};
/* 📄 автозбереження файлів середовищ: кожен файл (за назвою) — свій запис у рюкзаку; той самий файл оновлюється, якщо змінився вміст */
function hs(t){var h=5381;for(var i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return(h>>>0).toString(36)}
function digest(b){return b.arrayBuffer().then(function(a){if(window.crypto&&crypto.subtle)return crypto.subtle.digest("SHA-1",a).then(function(d){return Array.from(new Uint8Array(d)).map(function(x){return(x<16?"0":"")+x.toString(16)}).join("")});var u=new Uint8Array(a),h=5381;for(var i=0;i<u.length;i++)h=((h<<5)+h+u[i])|0;return String(h>>>0)})}
SKR.putAuto=function(o){if(SKR.resetting)return Promise.resolve(null);var kind=KINDS[o.kind]&&KINDS[o.kind].file?o.kind:"doc",env=String(o.from||"x").replace(/[^a-z0-9]/g,""),name=String(o.name||KINDS[kind].n).slice(0,40),id="auto-"+env+"-"+(o.wid?String(o.wid).replace(/[^a-z0-9]/g,"").slice(0,24):hs(name.toLowerCase()+"|"+(o.ext||"")));
 if(!(o.file instanceof Blob)||!o.file.size)return Promise.resolve(null);
 return Promise.all([digest(o.file),SKR.get(id).catch(function(){return null})]).then(function(a){var sum=a[0],old=a[1];if(old&&old.sum===sum)return id;
  return prepFile(o,kind).then(function(p){var r={id:id,kind:kind,name:name,from:o.from||"",origin:"own",auto:1,wid:o.wid||"",sum:sum,blob:p.blob,thumb:p.thumb,w:0,h:0,size:p.blob.size,t:Date.now(),ext:p.ext,mime:p.mime,open:p.open};if(old){r.used=old.used;r.fav=old.fav}
   return tx("readwrite",function(s){return s.put(r)}).then(function(){try{dispatchEvent(new CustomEvent("skrynia",{detail:strip(r)}))}catch(e){}return id})})})};
/* «робота»: окремий ідентифікатор на кожен новий файл (Новий / Нова / Чистий аркуш / Відкрити інший файл), щоб два «Документ1» не затирали одне одного */
SKR.workId=function(key,fresh){var k="aw-"+key,w=null;try{w=fresh?null:localStorage.getItem(k);if(!w){w=Date.now().toString(36)+Math.random().toString(36).slice(2,6);localStorage.setItem(k,w)}}catch(e){w=w||"x"}return w};
SKR.newWork=function(key){try{localStorage.removeItem("aw-"+key)}catch(e){}};
SKR.setWork=function(key,rec){if(rec&&rec.auto&&rec.wid){try{localStorage.setItem("aw-"+key,rec.wid)}catch(e){}}else SKR.newWork(key)};
SKR.NEWW=/^[^А-ЯҐЄІЇа-яґєії]*(Нов(ий|а|е)|Чистий|Почати (з нуля|заново))/;
/* середовище без kit.js (ГраМайстерня): SKR.autoWatch(fn → {kind,file,name,ext,thumb,from,open}, key) — зберігає, коли учень зупинився на 20 с або пішов з вкладки */
SKR.autoWatch=function(fn,key){var last=Date.now(),dirty=0,busy=0;if(key)document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(b&&!b.closest(".skr-dlg")&&SKR.NEWW.test(b.textContent||""))SKR.newWork(key)},true);function go(){if(!dirty||busy||SKR.resetting)return;busy=1;dirty=0;return Promise.resolve().then(fn).then(function(f){if(!f){if(key)SKR.newWork(key);return}if(key)f.wid=SKR.workId(key);return SKR.putAuto(f)}).catch(function(){}).then(function(){busy=0})}
 SKR.keep=function(){dirty=1;return Promise.resolve(go())};
 ["keydown","pointerup","input","change"].forEach(function(ev){document.addEventListener(ev,function(){last=Date.now();dirty=1},true)});setInterval(function(){if(Date.now()-last>20000)go()},10000);document.addEventListener("visibilitychange",function(){if(document.hidden)go()})};
/* 🧑‍🎓 «Новий учень» на спільному комп'ютері: зберегти рюкзак файлом, потім очистити роботи, прогрес, ім'я, історію й чернетки.
   Налаштування пристрою (тема, звук, 3D, Пульт учителя) лишаються. Інші відкриті вкладки сайту перезавантажуються, щоб не повернути старе. */
/* після очищення ця сторінка вже нічого не записує, поки не перезавантажиться */
function freeze(){try{Storage.prototype.setItem=function(){}}catch(e){}}
var KEEP=/(^|-)(theme|sound|mute|3d)$|^pult-|^off-saved$|^infohab-theme$|^ih-reset$/;
/* сліди уроків: спроби, здані контрольні, зроблені завдання (той самий перелік у site/uchni.js) */
var LES=/^(g\d+-|kontr-|arc:|chyt|liga|pylab-|flow-|scratchlab|brauzer3|live-done-|ots-k$|ih-proof$|shl-pic$)/;SKR.LES=LES;
SKR.resetting=0;
function wipe(){SKR.resetting=1;var ks=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if((PUPIL.test(k)||LES.test(k))&&!KEEP.test(k))ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)});localStorage.removeItem("shl-pic");localStorage.removeItem("mb-last");var mb=JSON.parse(localStorage.getItem("mb-list")||"null");if(mb){mb.cur="";localStorage.setItem("mb-list",JSON.stringify(mb))}localStorage.setItem("ih-reset",String(Date.now()))}catch(e){}freeze();
 try{bc()&&bc().postMessage({reset:Date.now()})}catch(e){}
 var gone=function(n){return new Promise(function(res){try{var r=indexedDB.deleteDatabase(n);r.onsuccess=r.onerror=r.onblocked=function(){res()}}catch(e){res()}setTimeout(res,3000)})};
 return tx("readwrite",function(s){return s.clear()}).catch(function(){}).then(function(){return Promise.all(IDBS.concat("urokinfo-heroi").map(gone))}).then(function(){return ks.length})}
SKR.newPupil=function(){return new Promise(function(res){dlg("🧑‍🎓 Новий учень",'<p class="skr-note" style="font-size:16px;color:inherit"><b>Для спільного комп\'ютера.</b> Спершу рюкзак збережеться одним файлом на пристрій: роботи, документи, малюнки й чернетки Барвинки, 3D-сцени, чернетки ігор, пройдені острови, XP, значки й трофеї. Потім усе це зникне з браузера, щоб наступний учень почав з порожнього рюкзака. Уроки й журнал учителя, Пульт і налаштування (тема, звук) лишаються.</p><p class="skr-warn">⚠️ Очищення не можна скасувати. Відновити роботи можна лише з файлу, тому перевір, що він збережеться.</p><div class="skr-row"><button class="skr-b go" id="skrNP">💾 Зберегти файл і очистити</button><button class="skr-b" data-x>Скасувати</button></div><p class="skr-note" id="skrNPm" role="status"></p>',
 {open:function(d,close){var b=d.querySelector("#skrNP"),m=d.querySelector("#skrNPm");b.onclick=function(){b.disabled=true;m.textContent="Готую файл рюкзака…";
   SKR.exportZip().then(function(n){m.textContent=n?"💾 Файл збережено. Очищаю…":"Рюкзак порожній. Очищаю…";return wipe()}).then(function(){m.textContent="✅ Готово! Відкриваю порожній рюкзак…";setTimeout(function(){close(true);location.reload()},1200)},
    function(e){b.disabled=false;m.textContent=e&&e.name==="AbortError"?"Файл не збережено, тому нічого не очищено.":"Не вдалося зберегти файл, тому нічого не очищено."})}},close:res})})};
/* ---------- файл рюкзака: ZIP із картинками + skrynia.json ---------- */
function needZip(){return window.OZIP?Promise.resolve(window.OZIP):new Promise(function(res,rej){var s=document.createElement("script");s.src="/seredovyshcha/zip.js";s.onload=function(){res(window.OZIP)};s.onerror=rej;document.head.appendChild(s)})}
SKR.exportZip=function(){return Promise.all([needZip(),tx("readonly",function(s){return s.getAll()})]).then(function(a){var Z=a[0],all=a[1]||[],PG=SKR.progMake(),IB=[],DUMP=null;
 return idbDump(IB).then(function(d){DUMP=d;var nb=d.reduce(function(n,D){return n+D.stores.reduce(function(m,s){return m+s.recs.length},0)},0);if(!all.length&&!Object.keys(PG).length&&!nb)return 0;
 return Promise.all(all.map(function(r){return r.blob.arrayBuffer().then(function(b){return{r:r,b:new Uint8Array(b)}})})).then(function(F){
  var files=[],man=[];F.forEach(function(f,i){var ext=KINDS[f.r.kind].file?(f.r.ext||".bin"):/jpeg/.test(f.r.blob.type)?".jpg":".png",fn=KINDS[f.r.kind].many+"/"+String(i+1).padStart(3,"0")+" "+Z.safeName(f.r.name,"робота")+ext;files.push({name:fn,data:f.b});man.push({file:fn,kind:f.r.kind,name:f.r.name,from:f.r.from,origin:f.r.origin,t:f.r.t,w:f.r.w,h:f.r.h,n:f.r.n,base:f.r.base,layers:f.r.layers,ext:f.r.ext,mime:f.r.mime,open:f.r.open,used:f.r.used,fav:f.r.fav,trophy:f.r.trophy,ost:f.r.ost,look:f.r.look,thumb:KINDS[f.r.kind].file?f.r.thumb:undefined})});
  files.push({name:"skrynia.json",data:JSON.stringify({v:1,site:"urokinfo.com.ua",items:man},null,1)});files.push({name:"progres.json",data:JSON.stringify(PG)});
  return Promise.resolve(DUMP).then(function(dump){if(dump.length)files.push({name:"bazy.json",data:JSON.stringify(dump)});return Promise.all(IB.map(function(b){return b.arrayBuffer()}))}).then(function(ab){ab.forEach(function(a,i){files.push({name:"bazy/"+i+".bin",data:new Uint8Array(a)})});
  var blob=Z.zip(files,"application/zip"),fname="мій-рюкзак-"+new Date().toISOString().slice(0,10)+".zip";
  return deliver(Z,blob,fname).then(function(how){try{localStorage.setItem("skr-saved",JSON.stringify({t:Date.now(),n:all.length}))}catch(e){}SKR.lastHow=how;return all.length||1})})})})})};
/* на телефоні й планшеті — меню «Поділитися» (Зберегти у Файли, Google Диск, Telegram…), на комп'ютері — звичайне завантаження */
function deliver(Z,blob,fname){var touch=matchMedia("(pointer:coarse)").matches;
 if(touch&&navigator.canShare&&window.File){try{var f=new File([blob],fname,{type:"application/zip"});if(navigator.canShare({files:[f]}))return navigator.share({files:[f],title:"Мій рюкзак urokinfo"}).then(function(){return"share"},function(e){if(e&&e.name==="AbortError")throw e;Z.download(blob,fname);return"download"})}catch(e){}}
 Z.download(blob,fname);return Promise.resolve("download")}
SKR.saved=function(){try{return JSON.parse(localStorage.getItem("skr-saved")||"null")}catch(e){return null}};
SKR.importZip=function(file){SKR._lastProg=null;return needZip().then(function(Z){return Z.unzip(file)}).then(function(out){var m,pg=null;try{if(out["progres.json"])pg=JSON.parse(new TextDecoder().decode(out["progres.json"]))}catch(e){}try{m=JSON.parse(new TextDecoder().decode(out["skrynia.json"]))}catch(e){if(!pg)throw new Error("not-skrynia");m={items:[]}}
 var bz=null;try{if(out["bazy.json"])bz=JSON.parse(new TextDecoder().decode(out["bazy.json"]))}catch(e){}
 return(pg?SKR.progApply(pg).then(function(r){SKR._lastProg=r}):Promise.resolve()).then(function(){return bz?idbLoad(bz,function(i){return out["bazy/"+i+".bin"]||new Uint8Array(0)}):0}).then(function(){
 return SKR.list().then(function(have){var key=function(r){return r.kind+"|"+r.name+"|"+r.t},seen={};have.forEach(function(r){seen[key(r)]=1});var n=0;
  return(m.items||[]).reduce(function(p,it){return p.then(function(){if(!KINDS[it.kind]||!out[it.file]||seen[key(it)])return;if(KINDS[it.kind].file){var fb=new Blob([out[it.file]],{type:String(it.mime||"").slice(0,80)});return prepFile({file:fb,name:it.name,ext:it.ext,thumb:typeof it.thumb==="string"&&it.thumb.indexOf("data:image/")===0?it.thumb:null,open:OPEN[it.open]?it.open:""},it.kind).then(function(pp){n++;var rec={id:uid(),kind:it.kind,name:it.name,from:it.from||"import",origin:it.origin||"own",blob:pp.blob,thumb:pp.thumb,w:0,h:0,size:pp.blob.size,t:it.t||Date.now(),ext:pp.ext,mime:pp.mime,open:pp.open};return tx("readwrite",function(s){return s.put(rec)})},function(){})}var blob=new Blob([out[it.file]],{type:/\.jpg$/.test(it.file)?"image/jpeg":"image/png"});
   return prepare(blob,it.kind,false,it.n).then(function(pp){n++;var rec={id:uid(),kind:it.kind,name:it.name,from:it.from||"import",origin:it.origin||"own",blob:pp.blob,thumb:pp.thumb,w:pp.w,h:pp.h,size:pp.blob.size,t:it.t||Date.now()};if(pp.n)rec.n=pp.n;if(Array.isArray(it.used))rec.used=it.used.slice(0,30).map(String);if(it.fav)rec.fav=1;if(it.trophy&&it.origin==="reward")rec.trophy=String(it.trophy).slice(0,20);if(/^[2-4]-[1-6]$/.test(it.ost||""))rec.ost=it.ost;var lk=okLook(it.kind,it.look);if(lk)rec.look=lk;if(it.kind==="bg"&&typeof it.base==="string"&&it.base.indexOf("data:image/")===0&&Array.isArray(it.layers)){rec.base=it.base;rec.layers=it.layers.slice(0,12).filter(function(l){return l&&typeof l.img==="string"&&l.img.indexOf("data:image/")===0})}return tx("readwrite",function(s){return s.put(rec)})},function(){})})},Promise.resolve()).then(function(){return n})})})})};

/* ---------- зв'язок між вкладками: робота з Барвинки одразу «прилітає» в МультСтудію ---------- */
var BC=null;function bc(){if(BC===null){try{BC=new BroadcastChannel("urokinfo-skrynia")}catch(e){BC=false}}return BC}
SKR.onNew=function(cb){var c=bc();if(c)c.addEventListener("message",function(e){if(e.data&&e.data.id)cb(e.data)})};
/* пробна копія живе в підпапці — посилання будуємо від неї; на живому сайті BASE порожній */
var BASE=(location.pathname.match(/^\/Exzeek\/infohab\/[0-9a-f]{40}/)||[""])[0];SKR.href=function(h){return BASE+h};
/* ---------- «Що далі?»: м'яка підказка після збереження, щоб робота жила далі ---------- */
var NEXT={
 dress:{e:"👗",t:"Одягни свого героя",d:"Ательє героя → «Вигляд» → «Свій герой»",h:"/atelie/"},
 film:{e:"🎬",t:"Зніми мультик",d:"МультСтудія 3D → «👥 Герої» → «🎒 З рюкзака»",h:"/seredovyshcha/multstudiia/"},
 frames:{e:"🎞️",t:"Зніми мультик із цих кадрів",d:"МультСтудія 3D → «Кадр за кадром» → «🎒 Кадри з рюкзака»",h:"/seredovyshcha/multstudiia/#kadry"},
 game:{e:"🎮",t:"Зроби гру зі своїм героєм",d:"ГраМайстерня → «🎒 Мій герой»",h:"/hramaisternia/"},
 box:{e:"🎒",t:"Мій рюкзак",d:"Усі твої роботи в одному місці",h:"/skrynia/"},
 space:{e:"🧊",t:"Зроби героя об'ємним",d:"Простір 3D → «🎒 З рюкзака» → «Об'ємним героєм»",h:"/prostir-3d/"},
 color:{e:"🖍️",t:"Розфарбуй ще одну",d:"Барвинка: розмальовки й свій герой",h:"/barvynka/"},
 pilot:{e:"🚀",t:"Посади героя пілотом",d:"Космодиспетчер → «🧑‍🚀 Пілот»",h:"/kosmos/"},
 scene:{e:"🎬",t:"Постав як фон у мультику",d:"МультСтудія 3D → «🌄 Фон» → «Свій фон з рюкзака»",h:"/seredovyshcha/multstudiia/"}};
/* куди найкраще взяти роботу кожного виду */
SKR.goes={hero:["game","pilot","film"],item:["film","game","box"],bg:["scene","box"],poster:["scene","box"],frames:["frames","box"]};
function nextCss(){if(document.getElementById("skrNxCss"))return;var s=document.createElement("style");s.id="skrNxCss";s.textContent=
".skr-nx{position:fixed;right:16px;bottom:16px;z-index:2147483000;width:min(360px,calc(100vw - 24px));background:#fff;color:#1b1e28;border:3px solid #7048e8;border-radius:20px;box-shadow:0 18px 50px rgba(30,20,80,.3);padding:14px 14px 12px;font:16px/1.4 Nunito,system-ui,sans-serif;transform:translateY(20px);opacity:0;transition:.25s}"+
".skr-nx.on{transform:none;opacity:1}.skr-nx h3{margin:0 34px 2px 0;font:800 19px/1.25 Unbounded,Nunito,sans-serif;color:#5b3cc4}.skr-nx p{margin:0 0 10px;color:#3d4254;font-size:15px}"+
".skr-nx .x{position:absolute;right:10px;top:10px;width:36px;height:36px;border:0;border-radius:10px;background:#f1effb;color:#1b1e28;font:800 18px Nunito,sans-serif;cursor:pointer}"+
".skr-nx .o{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin-top:8px;padding:10px 12px;border:2px solid #e3e0f5;border-radius:14px;background:#faf9ff;color:#1b1e28;text-decoration:none;font:inherit;cursor:pointer;min-height:52px}"+
".skr-nx .o:hover,.skr-nx .o:focus-visible{border-color:#7048e8;background:#f1edff}.skr-nx .o i{font-style:normal;font-size:26px;line-height:1}.skr-nx .o b{display:block;font-size:16px}.skr-nx .o small{display:block;color:#4f5668;font-size:13.5px}"+
".skr-nx .o.go{background:#5b3cc4;border-color:#5b3cc4;color:#fff}.skr-nx .o.go small{color:#e5dbff}"+
"@media (max-width:560px){.skr-nx{right:12px;left:12px;bottom:12px;width:auto}}"+
"@media (prefers-color-scheme:dark){.skr-nx{background:#1b1e28;color:#eef0f5;border-color:#9775fa}.skr-nx h3{color:#b197fc}.skr-nx p{color:#c9cede}.skr-nx .x{background:#2c3040;color:#eef0f5}.skr-nx .o{background:#232736;border-color:#3a3f55;color:#eef0f5}.skr-nx .o small{color:#b4bac8}.skr-nx .o.go{background:#7048e8;border-color:#7048e8;color:#fff}}";
document.head.appendChild(s)}
/* o: {env, text, items:["film","game",...], put:fn (поклади в рюкзак), back:{t,fn} (повернутися), force} */
/* 🧭 експедиція тижня триває, а це середовище — одна з її зупинок (site/ekspedytsiia.js): шлях назад на карту */
function eksp(){try{var c=(JSON.parse(localStorage.getItem("env-eksp")||"null")||{}).cur;return!!(c&&!c.end&&(c.p||[]).some(function(p){return location.pathname.indexOf(p)>=0}))}catch(e){return false}}
/* перед виходом на карту середовище дозберігає роботу в рюкзак (SKR.keep = () => Promise): інакше швидкий вихід губить її */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-ek]");if(!a||!SKR.keep||e.defaultPrevented||e.ctrlKey||e.metaKey)return;e.preventDefault();e.stopPropagation();if(a.dataset.ek==="1")return;a.dataset.ek="1";var u=a.href,n=0,go=function(){if(!n++)location.href=u};a.style.opacity=".7";setTimeout(go,6000);Promise.resolve().then(SKR.keep).then(go,go)},true);
SKR.next=function(o){o=o||{};if(eksp()){o=Object.assign({},o);o.items=[{e:"🧭",t:"Експедиція: до карти",d:"Зарахувати зупинку й рушати далі",h:"/ekspedytsiia/",go:1,ek:!o.saved}].concat((o.items||["film","game"]).map(function(k){return typeof k==="object"?Object.assign({},k,{go:0}):k}))}var key="skr-next-"+(o.env||"x");try{if(!o.force&&Date.now()-(+localStorage.getItem(key)||0)<6*60*1000)return;localStorage.setItem(key,Date.now())}catch(e){}
 nextCss();var old=document.querySelector(".skr-nx");if(old)old.remove();var d=document.createElement("aside");d.className="skr-nx";d.setAttribute("role","dialog");d.setAttribute("aria-label","Що далі?");
 var rows=[];if(o.back)rows.push('<button class="o go" data-n="back"><i>↩️</i><span><b>'+esc(o.back.t)+'</b><small>'+esc(o.back.d||"Твоя робота вже чекає там у рюкзаку")+'</small></span></button>');
 if(o.put)rows.push('<button class="o'+(o.back?"":" go")+'" data-n="put"><i>🎒</i><span><b>Поклади в рюкзак</b><small>Тоді візьмеш її в мультик чи гру</small></span></button>');
 (o.items||["film","game","box"]).slice(0,3-Math.min(rows.length,1)).forEach(function(k){var n=typeof k==="object"?k:NEXT[k];if(n)rows.push('<a'+(n.ek?" data-ek":"")+' class="o'+(n.go?" go":"")+'" href="'+SKR.href(n.h)+'"><i>'+n.e+'</i><span><b>'+n.t+'</b><small>'+n.d+'</small></span></a>')});
 d.innerHTML='<button class="x" aria-label="Закрити">✕</button><h3>✨ Що далі?</h3><p>'+esc(o.text||"Твоя робота готова. Можна дати їй нове життя:")+'</p>'+rows.slice(0,3).join("");
 document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add("on")});var t=setTimeout(close,40000);
 function close(){clearTimeout(t);d.classList.remove("on");setTimeout(function(){d.remove()},300)}
 d.addEventListener("pointerdown",function(){clearTimeout(t)});
 d.querySelector(".x").onclick=close;var b=d.querySelector('[data-n="put"]');if(b)b.onclick=function(){close();o.put()};var k=d.querySelector('[data-n="back"]');if(k)k.onclick=function(){close();o.back.fn()}};
/* urokinfo у соцмережах (у вікні «Поділитися»): відмітити сторінку чи подивитися роботи інших */
var SOC=[["📸","Instagram","https://www.instagram.com/urokinfo/"],["🧵","Threads","https://www.threads.com/@urokinfo"],["📘","Facebook","https://www.facebook.com/urokinfo"]],
 SOCH='<div class="skr-soc"><span>urokinfo у соцмережах — відміть нас <b>@urokinfo</b> і додай <b>#urokinfo</b>:</span>'+SOC.map(function(s){return'<a href="'+s[2]+'" target="_blank" rel="noopener">'+s[0]+" "+s[1]+"</a>"}).join("")+"</div>";
SKR.SOC=SOC;SKR.toast=toast;SKR.esc=esc;SKR.dlg=dlg;SKR.OPEN=OPEN;
/* 🧩 «Мій проєкт»: річний ланцюжок «Мій герой і його світ» (сторінка /skrynia/, вкладка «Проєкт класу» в Пульті) */
SKR.PROJ=[{k:"hero",e:"🧑‍🎨",n:"Герой",kinds:["hero"],env:"Барвинка",h:"/barvynka/",d:"Намалюй свого героя"},
 {k:"svit",e:"🖼️",n:"Світ героя",kinds:["bg"],env:"Барвинка чи ФотоЛаб",h:"/barvynka/",d:"Фон, де живе герой"},
 {k:"film",e:"🎬",n:"Мультик",kinds:["film","frames"],env:"МультСтудія 3D",h:"/seredovyshcha/multstudiia/",d:"Герой оживає на сцені"},
 {k:"game",e:"🎮",n:"Гра",kinds:["game"],env:"ГраМайстерня 3D",h:"/hramaisternia/",d:"Гра, де герой — головний"},
 {k:"show",e:"🪧",n:"Афіша чи презентація",kinds:["poster","doc"],ext:".pptx",env:"ДизайнЛаб чи ПрезентаціяЛаб",h:"/seredovyshcha/dyzain/",d:"Покажи проєкт класу"}];
/* 🧩 Річні проєкти: «Мій герой» (2–4 кл) і «Цифровий набір для молодших» (5 кл). Ключі кроків — у Пульті (s/<код>/st/<uid>/pj/<ключ>) */
SKR.PROJS={hero:{n:"Мій герой і його світ",sub:"Один герой за рік: малюнок, світ, мультик, гра й афіша. Кожен крок береться з твого рюкзака.",steps:SKR.PROJ},
 nabir:{n:"Цифровий набір для молодших",cls:"5 клас",sub:"Цілий рік ти збираєш для 3 класу набір на одну тему. Кожен розділ додає одну частину, а Вітрина складає їх разом.",vit:"/skrynia/vitryna/",steps:[
 {k:"hero",e:"🧑‍🎨",n:"Герой-провідник",kinds:["hero"],env:"Барвинка",h:"/barvynka/",d:"Намалюй героя, що веде малюків",r:"Старт"},
 {k:"npas",e:"📁",n:"Паспорт",kinds:["doc"],ext:".pasp",env:"Вітрина + Провідник",h:"/skrynia/vitryna/#pasp",d:"Тема, питання й папки проєкту",r:"Розділ 1"},
 {k:"nfak",e:"🔎",n:"Факти й джерела",kinds:["doc"],ext:".fakt",env:"Вітрина + Браузер",h:"/skrynia/vitryna/#fakty",d:"3–7 фактів, кожен із джерелом",r:"Розділ 2"},
 {k:"ndoc",e:"📄",n:"Посібник",kinds:["doc"],ext:".docx",env:"ДокументЛаб",h:"/seredovyshcha/dokument/?set=vilnyi",d:"1–2 сторінки з фактами й героєм",r:"Розділ 3"},
 {k:"ngra",e:"🎮",n:"Гра-вікторина",kinds:["game","film"],env:"ГраМайстерня 3D",h:"/hramaisternia/",d:"Гра чи мультик за фактами",r:"Розділ 4"},
 {k:"nafi",e:"🪧",n:"Афіша",kinds:["poster"],env:"ДизайнЛаб",h:"/seredovyshcha/dyzain/",d:"Обкладинка чи інфографіка набору",r:"Розділ 5"}]}};
SKR.projKey=function(){var q=(location.search.match(/[?&]proekt=([a-z]+)/)||[])[1],k=null;if(q&&SKR.PROJS[q]){try{localStorage.setItem("proj-kind",q)}catch(e){}return q}try{k=localStorage.getItem("proj-kind")}catch(e){}return SKR.PROJS[k]?k:"hero"};
SKR.setProj=function(k){if(!SKR.PROJS[k])return;try{localStorage.setItem("proj-kind",k)}catch(e){}};
/* запис, що зараховано за крок: вибраний учнем (proj-pick) або найновіший відповідного виду */
SKR.stepRec=function(s,a){var P={};try{P=JSON.parse(localStorage.getItem("proj-pick")||"{}")||{}}catch(e){}var ok=function(r){return s.kinds.indexOf(r.kind)>=0&&(r.kind!=="doc"||!s.ext||r.ext===s.ext)};
 return a.filter(function(r){return r.id===P[s.k]&&ok(r)})[0]||a.filter(ok)[0]||null};
/* середовище відкрило сторінку з #skr=id: віддаємо запис (для «Відкрити» на сторінці «Мій рюкзак») */
SKR.fromHash=function(){var m=location.hash.match(/[#&]skr=([a-z0-9-]+)/);if(!m)return Promise.resolve(null);try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}return SKR.get(m[1]).then(function(r){return r||null},function(){return null})};
/* інша вкладка натиснула «Новий учень»: не зберігати старе й перезавантажитись */
(function(){var on=function(){if(SKR.resetting)return;SKR.resetting=1;freeze();toast("🧑‍🎓 Новий учень: сторінка оновлюється");setTimeout(function(){location.reload()},400)};
 var c=bc();if(c)c.addEventListener("message",function(e){if(e.data&&e.data.reset)on()});addEventListener("storage",function(e){if(e.key==="ih-reset"&&e.newValue)on()})})();
window.SKR=SKR;
(window.SKRQ||[]).forEach(function(f){try{f(SKR)}catch(e){}});window.SKRQ={push:function(f){try{f(SKR)}catch(e){}}};
})();
