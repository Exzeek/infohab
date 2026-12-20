/* лише для пробної копії: підставляє шлях гілки до адрес сайту, що починаються з «/» */
const P=new URL(self.registration.scope).pathname;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith("/sw.js"))return;
 if(e.request.mode==="navigate"&&u.searchParams.get("tema")==="temna"){e.respondWith(fetch(u.pathname.startsWith(P)?u.pathname+(u.pathname.endsWith("/")?"index.html":""):P+u.pathname.replace(/^\//,"")+(u.pathname.endsWith("/")?"index.html":"")).then(r=>r.text()).then(t=>new Response(t.replace(/(href|src)="\/(?!\/)/g,"$1=\""+P).replace("<head>","<head><script>document.documentElement.setAttribute('data-theme','dark')</script><script>addEventListener('load',()=>setTimeout(()=>{if(!/dbg/.test(location.hash))return;const W=document.documentElement.clientWidth,o=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>W+1&&r.width>0&&!e.closest('.demo'))o.push((e.id||e.className||e.tagName).toString().slice(0,30)+':'+Math.round(r.right))});document.title='SW'+document.documentElement.scrollWidth+'/'+W+' '+o.slice(0,8).join(' | ')},2500))</script>"),{headers:{"content-type":"text/html; charset=utf-8"}})));return}
 let p=u.pathname;if(!p.startsWith(P))p=P+p.replace(/^\//,"");if(p.endsWith("/"))p+="index.html";if(p===u.pathname)return;
 const doc=e.request.mode==="navigate"||/\.html$/.test(p);
 e.respondWith(fetch(p+u.search).then(r=>doc?r.text().then(t=>new Response(t.replace(/(href|src)="\/(?!\/)/g,"$1=\""+P),{status:r.status,headers:{"content-type":"text/html; charset=utf-8"}})):r))});
