/* 🏗️ «Хто будує?» — кілька учнів за одним комп'ютером, у кожного своє «Місто класу».
   Список імен лише в цьому браузері: mb-list {solo:1} (власний пристрій) або {cur,ok,L:[{i,n,k,t}]}.
   Дані названого учня: mb-l-<учень>-<урок>, mb-m-<учень>-<клас> і mb-p-<учень> (шлях учня, site/shliakh.js). Без імені — старі ключі env-les-<урок>, env-misto<клас>.
   «mb-» не входить у «Новий учень»: чужі міста на спільному ПК не стираються. У файл рюкзака йде лише поточний учень (site/skrynia.js). */
(function(){if(window.BUD)return;
var LS=localStorage,STALE=20*60e3,FRESH=60*60e3,MAX=60;
function g(k,v){try{if(v===undefined)return JSON.parse(LS.getItem(k)||"null");v===null?LS.removeItem(k):LS.setItem(k,JSON.stringify(v))}catch(e){return null}}
function norm(s){return String(s||"").toLowerCase().replace(/[ʼ’`]/g,"'").replace(/[^a-zа-яґєії0-9']/g,"")}
function id(n,k){var s=norm(n)+"|"+k,h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return(h>>>0).toString(36)}
function all(){return g("mb-list")||{L:[]}}
function find(d,i){return(d.L||[]).filter(function(x){return x.i===i})[0]||null}
/* ім'я з живого уроку (Пульт) вибирає учня саме; якщо він сказав «це не я» чи обрав інше ім'я — більше не нав'язуємо */
function lk(L){return L&&L.name?L.name+"|"+L.at:""}
function keys(p){var a=[];for(var i=0;i<LS.length;i++){var k=LS.key(i);if(k.indexOf(p)===0)a.push(k)}return a}
var B=window.BUD={norm:norm,
 list:function(){return(all().L||[]).slice().sort(function(a,b){return b.t-a.t})},
 solo:function(){return !!all().solo},
 /* чи вже відомо, як працювати: власний пристрій або свіжий вибір імені */
 asked:function(){var d=all();return !!(d.solo||(d.L||[]).length)},
 setSolo:function(){var d=all();d.solo=1;d.cur="";g("mb-list",d)},
 many:function(){var d=all();delete d.solo;d.cur="";g("mb-list",d)},
 /* хто будує зараз: null — невідомо (давно не було дії або ще не обрали) */
 cur:function(k){var d=all();if(d.solo)return null;var L=g("live");if(k&&L&&L.name&&Date.now()-(L.at||0)<90*60e3&&d.nl!==lk(L)){var x=find(d,d.cur);if(!x||norm(x.n)!==norm(L.name))return B.pick(L.name,k)}
  var c=find(d,d.cur);return c&&Date.now()-(d.ok||0)<STALE?c:null},
 last:function(){var d=all();return find(d,d.cur)},
 touch:function(){var d=all();if(!d.solo&&d.cur){var c=find(d,d.cur);d.ok=Date.now();if(c)c.t=d.ok;g("mb-list",d)}},
 pick:function(n,k,hand){n=String(n).replace(/[<>&"]/g,"").replace(/\s+/g," ").trim().slice(0,24);var d=all(),i=id(n,k),c=find(d,i);delete d.solo;d.L=d.L||[];
  if(!c){c={i:i,n:n,k:+k};d.L.push(c)}c.t=d.ok=Date.now();d.cur=i;if(hand)d.nl=lk(g("live"));
  if(d.L.length>MAX){d.L.sort(function(a,b){return b.t-a.t});d.L.splice(MAX).forEach(function(x){B.wipe(x.i)})}
  g("mb-list",d);return c},
 out:function(){var d=all();d.cur="";d.nl=lk(g("live"));g("mb-list",d)},
 wipe:function(i){keys("mb-l-"+i+"-").concat(keys("mb-m-"+i+"-")).concat(["mb-p-"+i]).forEach(function(k){LS.removeItem(k)})},
 del:function(i){B.wipe(i);var d=all();d.L=(d.L||[]).filter(function(x){return x.i!==i});if(d.cur===i)d.cur="";g("mb-list",d)},
 les:function(p,c){return c?"mb-l-"+c.i+"-"+p:"env-les-"+p},
 city:function(k,c){return c?"mb-m-"+c.i+"-"+k:"env-misto"+k},
 /* урок зроблено до вибору імені: щойно записане без імені (до години тому) переходить тому, хто назвався */
 claim:function(c,every){var n=0;if(every)keys("env-misto").forEach(function(k){var q=B.city(k.slice(9),c);if(!g(q)){g(q,g(k));g(k,null)}});keys("env-les-").forEach(function(k){var o=g(k);if(!o||!every&&Date.now()-(o.t||0)>FRESH)return;var q=B.les(k.slice(8),c),x=g(q)||{done:{}};Object.keys(o.done||{}).forEach(function(v){x.done[v]=1});x.n=Math.max(o.n||0,x.n||0);x.t=o.t;g(q,x);g(k,null);n++});return n},
 /* скільки уроків збережено без імені */
 free:function(){return keys("env-les-").length},
 /* проєкт розділу: ключ proj-<id>-<ім'я>-<клас>; для названого учня рахуємо лише його */
 mine:function(key,pid,c){if(key.indexOf("proj-"+pid+"-")!==0)return false;return !c||norm(key.slice(pid.length+6)).indexOf(norm(c.n))===0},
 g:g};
})();
