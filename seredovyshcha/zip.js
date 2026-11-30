/* Мінімальний ZIP для файлів Office (.docx/.xlsx/.pptx): запис без стиснення, читання через DecompressionStream. */
(function(){
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u8){let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=CRC[(c^u8[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
const enc=new TextEncoder();
function toU8(d){if(d instanceof Uint8Array)return d;if(typeof d==="string")return enc.encode(d);if(d instanceof ArrayBuffer)return new Uint8Array(d);throw new Error("zip: bad data")}
/* files: [{name, data}] → Blob */
function zip(files,mime){
  const parts=[],central=[];let off=0;
  const dt=new Date(),dosT=(dt.getHours()<<11)|(dt.getMinutes()<<5)|(dt.getSeconds()>>1),dosD=((dt.getFullYear()-1980)<<9)|((dt.getMonth()+1)<<5)|dt.getDate();
  for(const f of files){
    const name=enc.encode(f.name),data=toU8(f.data),crc=crc32(data);
    const h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,dosT,true);h.setUint16(12,dosD,true);
    h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,name.length,true);h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),name,data);
    const c=new DataView(new ArrayBuffer(46));
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,dosT,true);c.setUint16(14,dosD,true);
    c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,name.length,true);c.setUint32(42,off,true);
    central.push(new Uint8Array(c.buffer),name);
    off+=30+name.length+data.length;
  }
  const csize=central.reduce((s,p)=>s+p.length,0);
  const e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,csize,true);e.setUint32(16,off,true);
  return new Blob([...parts,...central,new Uint8Array(e.buffer)],{type:mime||"application/zip"});
}
/* Blob|ArrayBuffer → {name: Uint8Array} */
async function unzip(src){
  const buf=src instanceof Blob?await src.arrayBuffer():src,u8=new Uint8Array(buf),dv=new DataView(buf);
  let eocd=-1;for(let i=u8.length-22;i>=Math.max(0,u8.length-65558);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}}
  if(eocd<0)throw new Error("Це не файл Office (немає структури ZIP)");
  const n=dv.getUint16(eocd+10,true);let p=dv.getUint32(eocd+16,true);const out={},dec=new TextDecoder();
  for(let k=0;k<n;k++){
    if(dv.getUint32(p,true)!==0x02014b50)break;
    const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    const name=dec.decode(u8.subarray(p+46,p+46+nl));p+=46+nl+el+cl;
    const lnl=dv.getUint16(lo+26,true),lel=dv.getUint16(lo+28,true),start=lo+30+lnl+lel,raw=u8.subarray(start,start+csz);
    if(meth===0)out[name]=raw.slice();
    else if(meth===8){
      if(typeof DecompressionStream==="undefined")throw new Error("Браузер застарий для відкриття файлів — онови його");
      const ds=new DecompressionStream("deflate-raw");const r=new Response(new Blob([raw]).stream().pipeThrough(ds));out[name]=new Uint8Array(await r.arrayBuffer());
    }
  }
  return out;
}
const text=u8=>u8?new TextDecoder().decode(u8):"";
const xesc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"");
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
function pick(accept){return new Promise(res=>{const i=document.createElement("input");i.type="file";i.accept=accept;i.onchange=()=>res(i.files[0]||null);i.click()})}
function safeName(s,def){s=String(s||"").trim().replace(/[\\/:*?"<>|]+/g,"").slice(0,60);return s||def}
window.OZIP={zip,unzip,text,xesc,download,pick,safeName,crc32};
})();
