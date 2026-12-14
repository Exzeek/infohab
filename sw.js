/* urokinfo service worker: сторінки — спершу мережа, потім кеш; файли сайту — з кешу з фоновим оновленням */
const V="urokinfo-bfe0ccb57d",CORE=["/","/vse/","/progres/","/vchyteliu/","/konstruktor/","/urok/","/yak-korystuvatysia/","/offline/","/site/nav.js","/site/season.js?v=1","/site/app.js","/site/upd.js?v=1","/site/vendor/workbox/workbox-window.prod.umd.js","/site/qrcode.js","/site/codes.json","/site/catalog.json","/favicon.svg","/manifest.webmanifest","/site/icon-192.png"];
/* середовища для класу з поганим інтернетом: кешуються заздалегідь, кожне окремо (помилка одного не зупиняє решту) */
const ENV=["/seredovyshcha/", "/site/fonts.css", "/site/next.js", "/site/proj.js", "/site/islands-plus.js", "/seredovyshcha/tablytsi/", "/seredovyshcha/dokument/", "/seredovyshcha/kaviarnia/", "/seredovyshcha/kaviarnia/camp.js", "/hramaisternia/", "/hramaisternia/hra.js?v=3", "/site/hm-modes.js", "/seredovyshcha/providnyk/", "/seredovyshcha/merezha/", "/seredovyshcha/prezentatsiia/", "/seredovyshcha/poshta/", "/seredovyshcha/kibershchyt/", "/seredovyshcha/pk/", "/seredovyshcha/multstudiia/", "/seredovyshcha/internet/", "/seredovyshcha/internet/net.js", "/seredovyshcha/internet/net3d.js", "/seredovyshcha/roboarena/", "/seredovyshcha/roboarena/arena.js", "/seredovyshcha/fotolab/", "/seredovyshcha/fotolab/foto.js", "/seredovyshcha/fotolab/subjects.js", "/seredovyshcha/multstudiia/studio.js", "/site/vendor/three.module.min.js", "/seredovyshcha/kit.css", "/seredovyshcha/kit.js", "/site/tour.js?v=1", "/site/fx.js?v=1", "/site/vendor/anime/anime.min.js", "/seredovyshcha/fizlab/", "/seredovyshcha/fizlab/sim.js", "/site/vendor/matter/matter.min.js", "/seredovyshcha/hralab/", "/site/vendor/kaplay/kaplay.js", "/seredovyshcha/kodstudiia/", "/seredovyshcha/istoriialab/", "/site/vendor/inkjs/ink-full.js", "/site/vendor/inkjs/ink.js", "/seredovyshcha/zalizo/zalizo3d.js", "/site/xp.js", "/seredovyshcha/sheet-engine.js", "/seredovyshcha/xlsx.js", "/seredovyshcha/zip.js", "/seredovyshcha/docx.js", "/seredovyshcha/pptx.js", "/site/fonts/jetbrains-mono-cyrillic-400-normal.woff2", "/site/fonts/jetbrains-mono-cyrillic-500-normal.woff2", "/site/fonts/jetbrains-mono-cyrillic-600-normal.woff2", "/site/fonts/jetbrains-mono-cyrillic-700-normal.woff2", "/site/fonts/nunito-cyrillic-400-normal.woff2", "/site/fonts/nunito-cyrillic-500-normal.woff2", "/site/fonts/nunito-cyrillic-600-normal.woff2", "/site/fonts/nunito-cyrillic-700-normal.woff2", "/site/fonts/nunito-cyrillic-800-normal.woff2", "/site/fonts/nunito-cyrillic-900-normal.woff2", "/site/fonts/unbounded-cyrillic-500-normal.woff2", "/site/fonts/unbounded-cyrillic-600-normal.woff2", "/site/fonts/unbounded-cyrillic-700-normal.woff2", "/site/fonts/unbounded-cyrillic-800-normal.woff2"];
/* порожня відповідь (буває, поки GitHub Pages викладає нову версію) не потрапляє в кеш і не віддається з нього */
const full=res=>res&&res.ok?res.clone().arrayBuffer().then(b=>b.byteLength>0,()=>false):Promise.resolve(false);
const keep=(key,res)=>full(res).then(ok=>ok&&caches.open(V).then(c=>c.put(key,res)));
const hit=key=>caches.match(key).then(m=>full(m).then(ok=>ok?m:null));
const pre=(u,must)=>fetch(u,{cache:"reload"}).then(res=>full(res).then(ok=>{if(ok)return caches.open(V).then(c=>c.put(u,res));if(must)throw new Error("порожньо: "+u)}));
self.addEventListener("install",e=>{e.waitUntil(Promise.all(CORE.map(u=>pre(u,true))).then(()=>Promise.allSettled(ENV.map(u=>pre(u,false)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=="urokinfo-off").map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.startsWith("/media/")||r.headers.has("range"))return; /* відео: браузер сам, з Range */
  const old=()=>r.mode==="navigate"?hit(u.pathname+u.search).then(m=>m||hit(u.pathname)).then(m=>m||hit("/offline/")):hit(r);
  if(r.mode==="navigate"||/\.(js|json|webmanifest)$/.test(u.pathname)){
    /* сторінки й скрипти: спершу мережа; якщо мережа дала порожнечу або недоступна — збережена копія */
    const key=r.mode==="navigate"?u.pathname+u.search:r;
    e.respondWith(fetch(r).then(res=>!res.ok?res:full(res).then(ok=>{if(ok){keep(key,res.clone());return res}return old().then(m=>m||res)})).catch(()=>old().then(m=>m||Response.error())));
    return}
  e.respondWith(hit(r).then(m=>{const net=fetch(r).then(res=>{keep(r,res.clone());return res}).catch(()=>m);return m||net}));
});
