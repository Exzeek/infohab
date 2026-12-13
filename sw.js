/* urokinfo service worker: сторінки — спершу мережа, потім кеш; файли сайту — з кешу з фоновим оновленням */
const V="urokinfo-8beb573643",CORE=["/","/vse/","/progres/","/vchyteliu/","/konstruktor/","/urok/","/yak-korystuvatysia/","/offline/","/site/nav.js","/site/season.js?v=1","/site/app.js","/site/upd.js?v=1","/site/vendor/workbox/workbox-window.prod.umd.js","/site/qrcode.js","/site/codes.json","/site/catalog.json","/favicon.svg","/manifest.webmanifest","/site/icon-192.png"];
/* середовища для класу з поганим інтернетом: кешуються заздалегідь, кожне окремо (помилка одного не зупиняє решту) */
const ENV=["/seredovyshcha/", "/site/pyed.js", "/site/kroky.js", "/site/vendor/sortable/Sortable.min.js", "/site/vendor/codemirror/cm.js", "/site/fonts.css", "/site/next.js", "/site/proj.js", "/site/islands-plus.js", "/seredovyshcha/tablytsi/", "/seredovyshcha/dokument/", "/seredovyshcha/kaviarnia/", "/seredovyshcha/kaviarnia/camp.js", "/hramaisternia/", "/hramaisternia/hra.js?v=3", "/seredovyshcha/providnyk/", "/seredovyshcha/merezha/", "/seredovyshcha/prezentatsiia/", "/seredovyshcha/poshta/", "/seredovyshcha/kibershchyt/", "/seredovyshcha/pk/", "/seredovyshcha/multstudiia/", "/seredovyshcha/internet/", "/seredovyshcha/internet/net.js", "/seredovyshcha/internet/net3d.js", "/seredovyshcha/roboarena/", "/seredovyshcha/roboarena/arena.js", "/seredovyshcha/fotolab/", "/seredovyshcha/fotolab/foto.js", "/seredovyshcha/fotolab/subjects.js", "/seredovyshcha/multstudiia/studio.js", "/site/vendor/three.module.min.js", "/seredovyshcha/kit.css", "/seredovyshcha/kit.js", "/seredovyshcha/zalizo/zalizo3d.js", "/site/xp.js", "/seredovyshcha/sheet-engine.js", "/seredovyshcha/xlsx.js", "/seredovyshcha/zip.js", "/seredovyshcha/docx.js", "/seredovyshcha/pptx.js", "/site/fonts/jetbrains-mono-cyrillic-400-normal.woff2", "/site/fonts/jetbrains-mono-cyrillic-500-normal.woff2", "/site/fonts/jetbrains-mono-cyrillic-600-normal.woff2", "/site/fonts/jetbrains-mono-cyrillic-700-normal.woff2", "/site/fonts/nunito-cyrillic-400-normal.woff2", "/site/fonts/nunito-cyrillic-500-normal.woff2", "/site/fonts/nunito-cyrillic-600-normal.woff2", "/site/fonts/nunito-cyrillic-700-normal.woff2", "/site/fonts/nunito-cyrillic-800-normal.woff2", "/site/fonts/nunito-cyrillic-900-normal.woff2", "/site/fonts/unbounded-cyrillic-500-normal.woff2", "/site/fonts/unbounded-cyrillic-600-normal.woff2", "/site/fonts/unbounded-cyrillic-700-normal.woff2", "/site/fonts/unbounded-cyrillic-800-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>Promise.allSettled(ENV.map(u=>c.add(u))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=="urokinfo-off").map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.startsWith("/media/")||r.headers.has("range"))return; /* відео: браузер сам, з Range */
  if(r.mode==="navigate"){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(u.pathname+u.search,cp))}return res})
      .catch(()=>caches.match(u.pathname+u.search).then(m=>m||caches.match(u.pathname)).then(m=>m||caches.match("/offline/"))));
    return}
  if(/\.(js|json|webmanifest)$/.test(u.pathname)){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)));
    return}
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}));
});
