/* Збереження й відкриття .pptx для ПрезентаціяЛаб (без сторонніх бібліотек).
   Модель P={theme, slides:[{bg?,tr,notes,els:[{type:text|pic|img|shape|chart|media,x,y,w,h (у %),...}]}]}
   save(P,{themeOf(P)->{bg,ink,acc}, colOf(e), raster(e)->Promise<dataURL png>}) → Promise<Blob>  */
(function(){
const X=s=>OZIP.xesc(String(s==null?"":s));
const W=12192000,H=6858000,emx=p=>Math.round(p/100*W),emy=p=>Math.round(p/100*H);
const NS='xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
const HDR='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const hex=c=>{if(!c)return null;c=String(c).trim();let m=/^#?([0-9a-f]{6})$/i.exec(c);if(m)return m[1].toUpperCase();m=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(c);if(m)return(m[1]+m[1]+m[2]+m[2]+m[3]+m[3]).toUpperCase();return null};
const PRST={rect:"rect",round:"roundRect",circle:"ellipse",tri:"triangle",arrow:"rightArrow",star:"star5",diamond:"diamond",cloud:"cloud"};
const PRSTR={};Object.entries(PRST).forEach(([k,v])=>PRSTR[v]=k);PRSTR.flowChartProcess="rect";PRSTR.flowChartConnector="circle";PRSTR.upArrow="arrow";PRSTR.leftArrow="arrow";PRSTR.downArrow="arrow";PRSTR.star4="star";PRSTR.star6="star";PRSTR.isoscelesTriangle="tri";PRSTR.rtTriangle="tri";PRSTR.wedgeRectCallout="round";
const ALG={left:"l",center:"ctr",right:"r",justify:"just"},ALGR={l:"left",ctr:"center",r:"right",just:"justify"};
function bgXml(bg){if(!bg)return"";const g=/linear-gradient\(\s*(\d+)deg\s*,\s*(#[0-9a-f]{3,6})\s*,\s*(#[0-9a-f]{3,6})\s*\)/i.exec(bg);
  if(g)return`<p:bg><p:bgPr><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:srgbClr val="${hex(g[2])}"/></a:gs><a:gs pos="100000"><a:srgbClr val="${hex(g[3])}"/></a:gs></a:gsLst><a:lin ang="${Math.round(((+g[1]-90+360)%360)*60000)}" scaled="0"/></a:gradFill><a:effectLst/></p:bgPr></p:bg>`;
  const h=hex(bg);return h?`<p:bg><p:bgPr><a:solidFill><a:srgbClr val="${h}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>`:""}
function xfrm(e,o){o=o||e;return`<a:xfrm${o.rot?` rot="${Math.round((((o.rot%360)+360)%360)*60000)}"`:""}${o.mir&&o.type!=="text"?' flipH="1"':""}><a:off x="${emx(e.x)}" y="${emy(e.y)}"/><a:ext cx="${Math.max(1,emx(e.w))}" cy="${Math.max(1,emy(e.h))}"/></a:xfrm>`}
function runPr(e,color){return`<a:rPr lang="uk-UA" sz="${Math.round((e.size||24)*100)}"${e.bold?' b="1"':' b="0"'}${e.ital?' i="1"':""}${e.und?' u="sng"':""} dirty="0">${color?`<a:solidFill><a:srgbClr val="${color}"/></a:solidFill>`:""}${e.font?`<a:latin typeface="${X(e.font)}"/><a:cs typeface="${X(e.font)}"/>`:""}</a:rPr>`}
function textBody(e,color){const lines=String(e.text||"").split("\n");const al=ALG[e.align]||"l";
  const ps=lines.map(l=>`<a:p><a:pPr algn="${al}"${e.list?' marL="342900" indent="-342900"':""}>${e.list?'<a:buFont typeface="Arial"/><a:buChar char="•"/>':"<a:buNone/>"}</a:pPr>${l?`<a:r>${runPr(e,color)}<a:t>${X(l)}</a:t></a:r>`:""}<a:endParaRPr lang="uk-UA" sz="${Math.round((e.size||24)*100)}" dirty="0"/></a:p>`).join("");
  return`<p:txBody><a:bodyPr wrap="square" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0" anchor="t"><a:normAutofit/></a:bodyPr><a:lstStyle/>${ps}</p:txBody>`}
const TR={fade:'<p:fade/>',push:'<p:push dir="l"/>',zoom:'<p:zoom/>',wipe:'<p:wipe dir="r"/>',split:'<p:split orient="vert" dir="out"/>',cover:'<p:cover dir="l"/>'};
function dataURLtoBytes(u){const m=/^data:([^;,]+)(;base64)?,(.*)$/s.exec(u);if(!m)return null;const mime=m[1];let bytes;
  if(m[2]){const bin=atob(m[3]);bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i)}else bytes=new TextEncoder().encode(decodeURIComponent(m[3]));return{mime,bytes}}
const THEME=`${HDR}<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme"><a:themeElements><a:clrScheme name="Office"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="44546A"/></a:dk2><a:lt2><a:srgbClr val="E7E6E6"/></a:lt2><a:accent1><a:srgbClr val="4472C4"/></a:accent1><a:accent2><a:srgbClr val="ED7D31"/></a:accent2><a:accent3><a:srgbClr val="A5A5A5"/></a:accent3><a:accent4><a:srgbClr val="FFC000"/></a:accent4><a:accent5><a:srgbClr val="5B9BD5"/></a:accent5><a:accent6><a:srgbClr val="70AD47"/></a:accent6><a:hlink><a:srgbClr val="0563C1"/></a:hlink><a:folHlink><a:srgbClr val="954F72"/></a:folHlink></a:clrScheme><a:fontScheme name="Office"><a:majorFont><a:latin typeface="Calibri Light"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;
const MASTER=`${HDR}<p:sldMaster ${NS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr><a:defRPr sz="4400"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr><a:defRPr sz="2800"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr></p:bodyStyle><p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>`;
const LAYOUT=`${HDR}<p:sldLayout ${NS} type="blank" preserve="1"><p:cSld name="Порожній"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
const REL=(id,type,target)=>`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${type}" Target="${target}"/>`;
const RELS=body=>`${HDR}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${body}</Relationships>`;

async function save(P,h){
  const files=[],media=[],ct=new Set();let mid=1;
  const slidesX=[];
  for(let si=0;si<P.slides.length;si++){const s=P.slides[si],T=h.themeOf(P);let sp="",nid=2;const rels=[REL("rId1","slideLayout","../slideLayouts/slideLayout1.xml")];let rn=2;
    for(const e of s.els){if(e.ph&&e.type!=="pic")continue;const nm=X((e.type==="text"?"Текст ":e.type==="shape"?"Фігура ":"Об'єкт ")+nid);
      if(e.type==="text"){sp+=`<p:sp><p:nvSpPr><p:cNvPr id="${nid}" name="${nm}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>${xfrm(e)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr>${textBody(e,hex(h.colOf(e)))}</p:sp>`}
      else if(e.type==="shape"){const f=hex(e.fill)||"FFD43B";sp+=`<p:sp><p:nvSpPr><p:cNvPr id="${nid}" name="${nm}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>${xfrm(e)}<a:prstGeom prst="${PRST[e.shape]||"rect"}"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${f}"/></a:solidFill>${e.line?`<a:ln w="25400"><a:solidFill><a:srgbClr val="${hex(e.line)||"333333"}"/></a:solidFill></a:ln>`:"<a:ln><a:noFill/></a:ln>"}</p:spPr>${e.text?textBody({...e,align:"center",size:e.size||24,list:false},hex(e.tc)||"1B1E28").replace('anchor="t"','anchor="ctr"'):'<p:txBody><a:bodyPr rtlCol="0" anchor="ctr"/><a:lstStyle/><a:p><a:endParaRPr lang="uk-UA"/></a:p></p:txBody>'}</p:sp>`}
      else{let url=e.type==="img"?e.src:await h.raster(e);if(!url){nid++;continue}let d=dataURLtoBytes(url);if(!d){nid++;continue}
        if(!/png|jpe?g|gif/.test(d.mime)){url=await h.raster(e);d=dataURLtoBytes(url)}
        const ext=/jpe?g/.test(d.mime)?"jpeg":/gif/.test(d.mime)?"gif":"png";ct.add(ext);const mname=`image${mid++}.${ext}`;files.push({name:"ppt/media/"+mname,data:d.bytes});
        const rid="rId"+(rn++);rels.push(REL(rid,"image","../media/"+mname));
        sp+=`<p:pic><p:nvPicPr><p:cNvPr id="${nid}" name="${nm}" descr="${X(e.alt||e.pic&&e.label||"")}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xfrm(e.fit||e,e)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`}
      nid++}
    const tr=TR[s.tr]?`<p:transition spd="med">${TR[s.tr]}</p:transition>`:"";
    const xml=`${HDR}<p:sld ${NS}><p:cSld>${bgXml(s.bg||T.bg)}<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${sp}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>${tr}</p:sld>`;
    files.push({name:`ppt/slides/slide${si+1}.xml`,data:xml},{name:`ppt/slides/_rels/slide${si+1}.xml.rels`,data:RELS(rels.join(""))});slidesX.push(si+1)}
  const n=slidesX.length;
  files.unshift(
   {name:"[Content_Types].xml",data:`${HDR}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[...ct].map(e=>`<Default Extension="${e}" ContentType="image/${e}"/>`).join("")}<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/><Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/><Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>${slidesX.map(i=>`<Override PartName="/ppt/slides/slide${i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`},
   {name:"_rels/.rels",data:RELS(REL("rId1","officeDocument","ppt/presentation.xml")+'<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'+REL("rId3","extended-properties","docProps/app.xml"))},
   {name:"docProps/core.xml",data:`${HDR}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X(h.title||"")}</dc:title><dc:creator>ПрезентаціяЛаб · urokinfo.com.ua</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`},
   {name:"docProps/app.xml",data:`${HDR}<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>ПрезентаціяЛаб</Application><Slides>${n}</Slides></Properties>`},
   {name:"ppt/presentation.xml",data:`${HDR}<p:presentation ${NS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slidesX.map((i,k)=>`<p:sldId id="${256+k}" r:id="rId${10+k}"/>`).join("")}</p:sldIdLst><p:sldSz cx="${W}" cy="${H}"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle><a:lvl1pPr><a:defRPr lang="uk-UA"/></a:lvl1pPr></p:defaultTextStyle></p:presentation>`},
   {name:"ppt/_rels/presentation.xml.rels",data:RELS(REL("rId1","slideMaster","slideMasters/slideMaster1.xml")+REL("rId2","theme","theme/theme1.xml")+REL("rId3","presProps","presProps.xml")+REL("rId4","viewProps","viewProps.xml")+REL("rId5","tableStyles","tableStyles.xml")+slidesX.map((i,k)=>REL("rId"+(10+k),"slide",`slides/slide${i}.xml`)).join(""))},
   {name:"ppt/presProps.xml",data:`${HDR}<p:presentationPr ${NS}/>`},
   {name:"ppt/viewProps.xml",data:`${HDR}<p:viewPr ${NS}><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr><p:gridSpacing cx="76200" cy="76200"/></p:viewPr>`},
   {name:"ppt/tableStyles.xml",data:`${HDR}<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>`},
   {name:"ppt/slideMasters/slideMaster1.xml",data:MASTER},{name:"ppt/slideMasters/_rels/slideMaster1.xml.rels",data:RELS(REL("rId1","slideLayout","../slideLayouts/slideLayout1.xml")+REL("rId2","theme","../theme/theme1.xml"))},
   {name:"ppt/slideLayouts/slideLayout1.xml",data:LAYOUT},{name:"ppt/slideLayouts/_rels/slideLayout1.xml.rels",data:RELS(REL("rId1","slideMaster","../slideMasters/slideMaster1.xml"))},
   {name:"ppt/theme/theme1.xml",data:THEME});
  return OZIP.zip(files,"application/vnd.openxmlformats-officedocument.presentationml.presentation")}

/* ---------- читання ---------- */
const P_=s=>new DOMParser().parseFromString(s,"application/xml");
const kids=(el,n)=>el?[...el.children].filter(e=>e.localName===n):[];
const kid=(el,n)=>kids(el,n)[0]||null;
const all=(el,n)=>el?[...el.getElementsByTagNameNS("*",n)]:[];
const RNS="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const rid=(el,a)=>el&&(el.getAttributeNS(RNS,a)||el.getAttribute("r:"+a));
function relMap(z,path){const dir=path.replace(/[^/]+$/,""),rp=dir+"_rels/"+path.split("/").pop()+".rels",m={};if(!z[rp])return m;
  all(P_(OZIP.text(z[rp])),"Relationship").forEach(r=>{let t=r.getAttribute("Target");if(r.getAttribute("TargetMode")==="External"){m[r.getAttribute("Id")]=t;return}
    const parts=(t.startsWith("/")?t.slice(1):dir+t).split("/"),out=[];parts.forEach(p=>{if(p==="..")out.pop();else if(p&&p!==".")out.push(p)});m[r.getAttribute("Id")]=out.join("/")});return m}
function clr(el,thm){if(!el)return null;const s=kid(el,"srgbClr");if(s)return"#"+s.getAttribute("val").toLowerCase();const sc=kid(el,"schemeClr");if(sc&&thm)return thm[sc.getAttribute("val")]||null;return null}
function b64(u8){let s="";for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
async function open(file){
  const z=await OZIP.unzip(file),T=n=>z[n]?OZIP.text(z[n]):null;const px=T("ppt/presentation.xml");if(!px)throw new Error("Це не презентація PowerPoint (.pptx)");
  const pd=P_(px),sz=all(pd,"sldSz")[0],SW=sz?+sz.getAttribute("cx"):W,SH=sz?+sz.getAttribute("cy"):H;const prel=relMap(z,"ppt/presentation.xml");
  const order=all(pd,"sldId").map(s=>prel[rid(s,"id")]).filter(Boolean);
  /* кольори теми */const thm={};const tp=Object.keys(z).find(n=>/^ppt\/theme\/theme\d+\.xml$/.test(n));if(tp){const td=P_(T(tp));const cs=all(td,"clrScheme")[0];if(cs)[...cs.children].forEach(c=>{const v=kid(c,"srgbClr")||kid(c,"sysClr");if(v)thm[c.localName]="#"+(v.getAttribute("lastClr")||v.getAttribute("val")).toLowerCase()});
    Object.assign(thm,{tx1:thm.dk1,bg1:thm.lt1,tx2:thm.dk2,bg2:thm.lt2})}
  const slides=[];let uid=1;const id=()=>"e"+(uid++);
  for(const sp of order){const sd=P_(T(sp)),rels=relMap(z,sp);const s={id:id(),lay:"blank",tr:"none",notes:"",els:[]};
    const bgp=all(sd,"bgPr")[0];if(bgp){const sf=kid(bgp,"solidFill"),gf=kid(bgp,"gradFill");if(sf)s.bg=clr(sf,thm);else if(gf){const st=all(gf,"gs").map(g=>clr(g,thm)).filter(Boolean);if(st.length>=2)s.bg=`linear-gradient(160deg,${st[0]},${st[st.length-1]})`}}
    const trn=all(sd,"transition")[0];if(trn){const t=[...trn.children].map(c=>c.localName).find(n=>["fade","push","zoom","wipe","split","cover"].includes(n));if(t)s.tr=t==="wipe"||t==="split"||t==="cover"?"push":t}
    /* нотатки */const np=Object.values(rels).find(t=>/notesSlide/.test(t));if(np&&z[np]){const nd=P_(T(np));const body=all(nd,"sp").find(x=>{const ph=all(x,"ph")[0];return ph&&ph.getAttribute("type")==="body"});if(body)s.notes=all(body,"p").map(p=>all(p,"t").map(t=>t.textContent).join("")).join("\n").trim()}
    const box=(el,ph)=>{const x=all(el,"xfrm")[0];if(x&&kid(x,"off")){const o=kid(x,"off"),e=kid(x,"ext");const B={x:+o.getAttribute("x")/SW*100,y:+o.getAttribute("y")/SH*100,w:+e.getAttribute("cx")/SW*100,h:+e.getAttribute("cy")/SH*100},rt=+x.getAttribute("rot")||0;if(rt){let d=Math.round(rt/60000)%360;if(d>180)d-=360;B.rot=d}if(x.getAttribute("flipH")==="1")B.mir=true;return B}
      const t=ph&&ph.getAttribute("type");if(t==="title"||t==="ctrTitle")return t==="ctrTitle"?{x:8,y:30,w:84,h:20}:{x:8,y:6,w:84,h:16};if(t==="subTitle")return{x:15,y:54,w:70,h:12};return{x:8,y:26,w:84,h:64}};
    const walk=async(parent)=>{for(const el of [...parent.children]){const n=el.localName;
      if(n==="grpSp"){await walk(el);continue}
      if(n==="sp"){const ph=all(kid(el,"nvSpPr"),"ph")[0],b=box(kid(el,"spPr")||el,ph),spPr=kid(el,"spPr"),geom=spPr&&kid(spPr,"prstGeom"),fill=spPr&&kid(spPr,"solidFill");
          const tb=kid(el,"txBody"),paras=tb?kids(tb,"p"):[],text=paras.map(p=>all(p,"t").map(t=>t.textContent).join("")).join("\n").replace(/\n+$/,"");
          const r0=tb&&all(tb,"rPr")[0],dr=tb&&all(tb,"defRPr")[0],pPr=paras[0]&&kid(paras[0],"pPr");const t=ph&&ph.getAttribute("type");
          const size=r0&&r0.getAttribute("sz")?+r0.getAttribute("sz")/100:dr&&dr.getAttribute("sz")?+dr.getAttribute("sz")/100:(t==="title"||t==="ctrTitle")?44:t==="subTitle"?24:ph?28:18;
          const color=r0&&clr(kid(r0,"solidFill"),thm);const font=r0&&kid(r0,"latin")?kid(r0,"latin").getAttribute("typeface"):"";
          const list=paras.some(p=>{const pp=kid(p,"pPr");return pp&&(kid(pp,"buChar")||kid(pp,"buAutoNum"))})||(ph&&(!t||t==="body"||t==="obj")&&!paras.some(p=>{const pp=kid(p,"pPr");return pp&&kid(pp,"buNone")}));
          const props={size,bold:!!(r0&&r0.getAttribute("b")==="1")||(t==="title"||t==="ctrTitle")&&!(r0&&r0.getAttribute("b")==="0"),ital:r0&&r0.getAttribute("i")==="1",und:r0&&r0.getAttribute("u")&&r0.getAttribute("u")!=="none",color:color||"auto",font:font&&!/^\+/.test(font)?font:"",align:ALGR[pPr&&pPr.getAttribute("algn")]||((t==="ctrTitle"||t==="subTitle")?"center":"left")};
          const prst=geom&&geom.getAttribute("prst");
          if(fill&&prst&&!(prst==="rect"&&text&&!fill)){s.els.push({id:id(),type:"shape",shape:PRSTR[prst]||"rect",...b,fill:clr(fill,thm)||"#ffd43b",text:text||"",tc:color||"",size:props.size,anim:"none",ao:0});continue}
          if(text)s.els.push({id:id(),type:"text",...b,text,list:!!list&&text.includes("\n")||!!list&&paras.length>0&&!!(pPr&&(kid(pPr,"buChar")||kid(pPr,"buAutoNum"))),...props,anim:"none",ao:0});continue}
        if(n==="pic"){const bl=all(el,"blip")[0],emb=rid(bl,"embed"),path=rels[emb];if(path&&z[path]){const ext=path.split(".").pop().toLowerCase();const mime=ext==="jpg"||ext==="jpeg"?"image/jpeg":ext==="gif"?"image/gif":ext==="svg"?"image/svg+xml":"image/png";
            if(["png","jpg","jpeg","gif","svg"].includes(ext)){const nv=all(el,"cNvPr")[0];s.els.push({id:id(),type:"img",...box(kid(el,"spPr")),src:`data:${mime};base64,${b64(z[path])}`,alt:nv?nv.getAttribute("descr")||"":"",anim:"none",ao:0})}}continue}
      }};
    const tree=all(sd,"spTree")[0];if(tree)await walk(tree);
    if(s.els.some(e=>e.type==="text"&&e.size>=36))s.lay="tt";slides.push(s)}
  if(!slides.length)throw new Error("У презентації немає слайдів");
  return{theme:"light",slides,uid}}
window.PPTX={save,open};
})();
