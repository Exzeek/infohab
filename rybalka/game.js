/* Рибалка — urokinfo.com.ua. Містить three.js (MIT, © 2010-2026 three.js authors) */
var zl="187";var nf=0,zh=1,sf=2;var Ja=1,rf=2,Nr=3,ls=0,$e=1,He=2,zs=0,Ur=1,kh=2,Hh=3,Gh=4,af=5;var ks=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,Vh=204,Wh=205,mf=206,gf=207,_f=208,xf=209,yf=210,vf=211,Mf=212,Sf=213,bf=214,nl=0,il=1,sl=2,_r=3,rl=4,al=5,ol=6,ll=7,Xh=0,Ef=1,Tf=2,hi=0,qh=1,Yh=2,$h=3,ja=4,Zh=5,Kh=6,Jh=7;var jh=300,Hs=301,Fr=302,kl=303,Hl=304,xr=1e3,ri=1001,cl=1002,Ye=1003,wf=1004;var Qa=1005;var fn=1006,Gl=1007;var Ui=1008;var bn=1009,Qh=1010,tu=1011,Or=1012,Vl=1013,Jn=1014,Bn=1015,jn=1016,Wl=1017,Xl=1018,Gs=1020,eu=35902,nu=35899,iu=1021,su=1022,Qn=1023,Pi=1026,Fi=1027,ql=1028,Yl=1029,cs=1030,$l=1031;var Zl=1033,to=33776,eo=33777,no=33778,io=33779,Kl=35840,Jl=35841,jl=35842,Ql=35843,tc=36196,ec=37492,nc=37496,ic=37488,sc=37489,so=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,yc=37821,vc=36492,Mc=36494,Sc=36495,bc=36283,Ec=36284,ro=36285,Tc=36286;var va=2300,hl=2301,Qo=2302,Rh=2303,Ch=2400,Ih=2401,Ph=2402;var Af=3200;var wc=0,Rf=1,Oi="",Le="srgb",Ma="srgb-linear",Sa="linear",xe="srgb";var tl=7680;var Cf=519,If=512,Pf=513,Lf=514,ru=515,Df=516,Nf=517,au=518,ou=519,lu=35044;var cu="300 es",Nn=2e3,yr=2001;function mm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=ba("canvas");return i.style.display="block",i}var gd={},vr=null;function Ea(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function Ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Ff(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Ff(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function As(...i){let t=i.join(" ");t in gd||(gd[t]=!0,Wt(...i))}function Of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[nl]:nl,[sl]:ol,[rl]:rl,[_r]:al,[il]:il,[ol]:sl,[ll]:ll,[al]:_r},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,ul=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function _m(i,t){return(i%t+t)%t}function eh(i,t,e){return(1-e)*i+e*t}function zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(i,t){if(t.constructor===Float32Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hf(i,t){if(t.constructor===Float32Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mu=class mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mu.prototype.isVector2=!0;var lt=mu,vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||c!==f||o!==d||h!==p){let m=c*f+o*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-l;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,l=Math.sin(l*_)/b,c=c*g+f*l,o=o*g+d*l,h=h*g+p*l,u=u*g+y*l}else{c=c*g+f*l,o=o*g+d*l,h=h*g+p*l,u=u*g+y*l;let _=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=_,o*=_,h*=_,u*=_}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+h*u+c*d-o*f,t[e+1]=c*p+h*f+o*u-l*d,t[e+2]=o*p+h*d+l*f-c*u,t[e+3]=h*p-l*u-c*f-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"YZX":this._x=f*h*u+o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u-f*d*p;break;case"XZY":this._x=f*h*u-o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gu=class gu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+c*o+a*u-l*h,this.y=n+c*h+l*o-r*u,this.z=s+c*u+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;var N=gu,nh=new N,_d=new vn,_u=class _u{constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],_=s[1],b=s[4],v=s[7],R=s[2],A=s[5],x=s[8];return r[0]=a*y+l*_+c*R,r[3]=a*m+l*b+c*A,r[6]=a*g+l*v+c*x,r[1]=o*y+h*_+u*R,r[4]=o*m+h*b+u*A,r[7]=o*g+h*v+u*x,r[2]=f*y+d*_+p*R,r[5]=f*m+d*b+p*A,r[8]=f*g+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=h*a-l*o,f=l*c-h*r,d=o*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*o-h*n)*y,t[2]=(l*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-l*e)*y,t[6]=d*y,t[7]=(n*c-o*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var Jt=_u,ih=new Jt,xd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var de=xm();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=ba("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var vm=0,rh=new N,pn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=fn,a=Ui,l=Qn,c=bn,o=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=hs(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=jh;pn.DEFAULT_ANISOTROPY=1;var xu=class xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(o+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(o+1)/2,v=(d+1)/2,R=(g+1)/2,A=(h+f)/4,x=(u+y)/4,w=(p+m)/4;return b>v&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=x/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((o+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;var we=xu,fl=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bl=class Bl{constructor(t,e,n,s,r,a,l,c,o,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,h,u,f,d,p,y,m)}set(t,e,n,s,r,a,l,c,o,h,u,f,d,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=c,g[2]=o,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=l*h,y=l*u;e[0]=c*h,e[4]=-c*u,e[8]=o,e[1]=d+p*o,e[5]=f-y*o,e[9]=-l*c,e[2]=y-f*o,e[6]=p+d*o,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=o*h,y=o*u;e[0]=f+y*l,e[4]=p*l-d,e[8]=a*o,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-p,e[6]=y+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=o*h,y=o*u;e[0]=f-y*l,e[4]=-a*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*h,e[9]=y-f*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=l*h,y=l*u;e[0]=c*h,e[4]=p*o-d,e[8]=f*o+y,e[1]=c*u,e[5]=y*o+f,e[9]=d*o-p,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*o,p=l*c,y=l*o;e[0]=c*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*c,d=a*o,p=l*c,y=l*o;e[0]=c*h,e[4]=-u,e[8]=o*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,Sm)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),$i.crossVectors(n,Tn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),$i.crossVectors(n,Tn)),$i.normalize(),vo.crossVectors(Tn,$i),s[0]=$i.x,s[4]=vo.x,s[8]=Tn.x,s[1]=$i.y,s[5]=vo.y,s[9]=Tn.y,s[2]=$i.z,s[6]=vo.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],_=n[3],b=n[7],v=n[11],R=n[15],A=s[0],x=s[4],w=s[8],O=s[12],I=s[1],L=s[5],D=s[9],k=s[13],P=s[2],H=s[6],$=s[10],V=s[14],ot=s[3],K=s[7],it=s[11],at=s[15];return r[0]=a*A+l*I+c*P+o*ot,r[4]=a*x+l*L+c*H+o*K,r[8]=a*w+l*D+c*$+o*it,r[12]=a*O+l*k+c*V+o*at,r[1]=h*A+u*I+f*P+d*ot,r[5]=h*x+u*L+f*H+d*K,r[9]=h*w+u*D+f*$+d*it,r[13]=h*O+u*k+f*V+d*at,r[2]=p*A+y*I+m*P+g*ot,r[6]=p*x+y*L+m*H+g*K,r[10]=p*w+y*D+m*$+g*it,r[14]=p*O+y*k+m*V+g*at,r[3]=_*A+b*I+v*P+R*ot,r[7]=_*x+b*L+v*H+R*K,r[11]=_*w+b*D+v*$+R*it,r[15]=_*O+b*k+v*V+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],g=t[15],_=c*d-o*f,b=l*d-o*u,v=l*f-c*u,R=a*d-o*h,A=a*f-c*h,x=a*u-l*h;return e*(y*_-m*b+g*v)-n*(p*_-m*R+g*A)+s*(p*b-y*R+g*x)-r*(p*v-y*A+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],g=t[15],_=e*l-n*a,b=e*c-s*a,v=e*o-r*a,R=n*c-s*l,A=n*o-r*l,x=s*o-r*c,w=h*y-u*p,O=h*m-f*p,I=h*g-d*p,L=u*m-f*y,D=u*g-d*y,k=f*g-d*m,P=_*k-b*D+v*L+R*I-A*O+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(l*k-c*D+o*L)*H,t[1]=(s*D-n*k-r*L)*H,t[2]=(y*x-m*A+g*R)*H,t[3]=(f*A-u*x-d*R)*H,t[4]=(c*I-a*k-o*O)*H,t[5]=(e*k-s*I+r*O)*H,t[6]=(m*v-p*x-g*b)*H,t[7]=(h*x-f*v+d*b)*H,t[8]=(a*D-l*I+o*w)*H,t[9]=(n*I-e*D-r*w)*H,t[10]=(p*A-y*v+g*_)*H,t[11]=(u*v-h*A-d*_)*H,t[12]=(l*O-a*L-c*w)*H,t[13]=(e*L-n*O+s*w)*H,t[14]=(y*b-p*R-m*_)*H,t[15]=(h*R-u*b+f*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,u=l+l,f=r*o,d=r*h,p=r*u,y=a*h,m=a*u,g=l*u,_=c*o,b=c*h,v=c*u,R=n.x,A=n.y,x=n.z;return s[0]=(1-(y+g))*R,s[1]=(d+v)*R,s[2]=(p-b)*R,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+g))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(p+b)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qs.set(s[0],s[1],s[2]).length(),l=Qs.set(s[4],s[5],s[6]).length(),c=Qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let o=1/a,h=1/l,u=1/c;return Xn.elements[0]*=o,Xn.elements[1]*=o,Xn.elements[2]*=o,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=Nn,c=!1){let o=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(c)p=r/(a-r),y=a*r/(a-r);else if(l===Nn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===yr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=y,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Nn,c=!1){let o=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(c)p=1/(a-r),y=a/(a-r);else if(l===Nn)p=-2/(a-r),y=-(a+r)/(a-r);else if(l===yr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=p,o[14]=y,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Bl.prototype.isMatrix4=!0;var le=Bl,Qs=new N,Xn=new le,Mm=new N(0,0,0),Sm=new N(1,1,1),$i=new N,vo=new N,Tn=new N,vd=new le,Md=new vn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Md.setFromEuler(this),this.setFromQuaternion(Md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,Sd=new N,tr=new vn,Ti=new le,Mo=new N,oa=new N,Em=new N,Tm=new vn,bd=new N(1,0,0),Ed=new N(0,1,0),Td=new N(0,0,1),wd={type:"added"},wm={type:"removed"},er={type:"childadded",child:null},ah={type:"childremoved",child:null},Ce=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Un,n=new vn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Sd.copy(t).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(oa,Mo,this.up):Ti.lookAt(Mo,oa,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ti),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),er.child=t,this.dispatchEvent(er),er.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,Em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new N(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(o,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;o.inputState.pinching&&f>d+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&f<=d-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},So={h:0,s:0,l:0};function oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=_m(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oh(a,r,t+1/3),this.g=oh(a,r,t),this.b=oh(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return de.workingToColorSpace(en.copy(this),t),Math.round(oe(en.r*255,0,255))*65536+Math.round(oe(en.g*255,0,255))*256+Math.round(oe(en.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Le){de.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(So);let n=eh(Zi.h,So.h,e),s=eh(Zi.s,So.s,e),r=eh(Zi.l,So.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new It;It.NAMES=Gf;var br=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new N,wi=new N,lh=new N,Ai=new N,nr=new N,ir=new N,Ad=new N,ch=new N,hh=new N,uh=new N,dh=new we,fh=new we,ph=new we,si=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),wi.subVectors(n,e),lh.subVectors(t,e);let a=qn.dot(qn),l=qn.dot(wi),c=qn.dot(lh),o=wi.dot(wi),h=wi.dot(lh),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(o*c-l*h)*f,p=(a*h-l*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(l,Ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,n),ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),wi.subVectors(t,e),qn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),qn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;nr.subVectors(s,n),ir.subVectors(r,n),ch.subVectors(t,n);let c=nr.dot(ch),o=ir.dot(ch);if(c<=0&&o<=0)return e.copy(n);hh.subVectors(t,s);let h=nr.dot(hh),u=ir.dot(hh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(nr,a);uh.subVectors(t,r);let d=nr.dot(uh),p=ir.dot(uh);if(p>=0&&d<=p)return e.copy(r);let y=d*o-c*p;if(y<=0&&o>=0&&p<=0)return l=o/(o-p),e.copy(n).addScaledVector(ir,l);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Ad.subVectors(r,s),l=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ad,l);let g=1/(m+y+f);return a=y*g,l=f*g,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),Eo.subVectors(this.max,la),sr.subVectors(t.a,la),rr.subVectors(t.b,la),ar.subVectors(t.c,la),Ki.subVectors(rr,sr),Ji.subVectors(ar,rr),bs.subVectors(sr,ar);let e=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-bs.z,bs.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,bs.z,0,-bs.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-bs.y,bs.x,0];return!mh(e,sr,rr,ar,Eo)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,sr,rr,ar,Eo))?!1:(To.crossVectors(Ki,Ji),e=[To.x,To.y,To.z],mh(e,sr,rr,ar,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new N,new N,new N,new N,new N,new N,new N,new N],Yn=new N,bo=new Mn,sr=new N,rr=new N,ar=new N,Ki=new N,Ji=new N,bs=new N,la=new N,Eo=new N,To=new N,Es=new N;function mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let l=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),o=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var ke=new N,wo=new lt,Rm=0,Be=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hf(t,this.array)}};var Aa=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ra=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cm=new Mn,ca=new N,gh=new N,li=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(gh)),this.expandByPoint(ca.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Dn=new le,_h=new Ce,or=new N,wn=new Mn,ha=new Mn,qe=new N,fe=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mm(t)?Ra:Aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ha.setFromBufferAttribute(l),this.morphTargetsRelative?(qe.addVectors(wn.min,ha.min),wn.expandByPoint(qe),qe.addVectors(wn.max,ha.max),wn.expandByPoint(qe)):(wn.expandByPoint(ha.min),wn.expandByPoint(ha.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)qe.fromBufferAttribute(l,o),c&&(or.fromBufferAttribute(t,o),qe.add(or)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let O=0;O<n.count;O++)l[O]=new N,c[O]=new N;let h=new N,u=new N,f=new N,d=new lt,p=new lt,y=new lt,m=new N,g=new N;function _(O,I,L){o[O]=o[I]=o[L]=1,h.fromBufferAttribute(n,O),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let D=1/(p.x*y.y-y.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(D),l[O].add(m),l[I].add(m),l[L].add(m),c[O].add(g),c[I].add(g),c[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let O=0,I=b.length;O<I;++O){let L=b[O],D=L.start,k=L.count;for(let P=D,H=D+k;P<H;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new N,R=new N,A=new N,x=new N;function w(O){A.fromBufferAttribute(s,O),x.copy(A);let I=l[O];v.copy(I),v.sub(A.multiplyScalar(A.dot(I))).normalize(),R.crossVectors(x,I);let D=R.dot(c[O])<0?-1:1;a.setXYZW(O,v.x,v.y,v.z,D)}for(let O=0,I=n.count;O<I;++O)o[O]&&w(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,l=new N,c=new N,o=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),l.add(h),c.add(h),o.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,u=l.normalized,f=new o.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){l.isInterleavedBufferAttribute?d=c[y]*l.data.stride+l.offset:d=c[y]*h;for(let g=0;g<h;g++)f[p++]=o[d++]}return new Be(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let f=o[h],d=t(f,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,f=o.length;u<f;u++){let d=o[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],u=r[o];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new N,Er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hf(t,this.data.array)}},xh=new N,Pm=new N,Lm=new Jt,$n=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xh.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,Zn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Ur,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Wh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qi=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,ua=new N,cr=new N,hr=new N,ur=new lt,da=new lt,Vf=new le,Ao=new N,fa=new N,Ro=new N,Cd=new lt,yh=new lt,Id=new lt,Cs=class extends Ce{constructor(t=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ca(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Er(n,3,0,!1)),lr.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Co(Ao.set(-.5,-.5,0),hr,a,cr,s,r),Co(fa.set(.5,-.5,0),hr,a,cr,s,r),Co(Ro.set(.5,.5,0),hr,a,cr,s,r),Cd.set(0,0),yh.set(1,0),Id.set(1,1);let l=t.ray.intersectTriangle(Ao,fa,Ro,!1,ua);if(l===null&&(Co(fa.set(-.5,.5,0),hr,a,cr,s,r),yh.set(0,1),l=t.ray.intersectTriangle(Ao,Ro,fa,!1,ua),l===null))return;let c=t.ray.origin.distanceTo(ua);c<t.near||c>t.far||e.push({distance:c,point:ua.clone(),uv:si.getInterpolation(ua,Ao,fa,Ro,Cd,yh,Id,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Co(i,t,e,n,s,r){ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(da.x=r*ur.x-s*ur.y,da.y=s*ur.x+r*ur.y):da.copy(ur),i.copy(t),i.x+=da.x,i.y+=da.y,i.applyMatrix4(Vf)}var Ci=new N,vh=new N,Io=new N,Po=new N,Tr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vh.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Io),l=Po.dot(this.direction),c=-Po.dot(Io),o=Po.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-l,f=a*l-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*l)+f*(a*u+f+2*c)+o}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;else f<=-p?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+o):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+o):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+o);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(Io,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(n=(t.min.x-f.x)*o,s=(t.max.x-f.x)*o):(n=(t.max.x-f.x)*o,s=(t.min.x-f.x)*o),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,b=n.z-a.z,v=Math.abs(c),R=Math.abs(o),A=Math.abs(h),x,w,O,I,L,D,k,P,H,$,V,ot;if(v>=R&&v>=A?(O=c,D=u,H=p,ot=g,c>=0?(x=o,w=h,I=f,L=d,k=y,P=m,$=_,V=b):(x=h,w=o,I=d,L=f,k=m,P=y,$=b,V=_)):R>=A?(O=o,D=f,H=y,ot=_,o>=0?(x=h,w=c,I=d,L=u,k=m,P=p,$=b,V=g):(x=c,w=h,I=u,L=d,k=p,P=m,$=g,V=b)):(O=h,D=d,H=m,ot=b,h>=0?(x=c,w=o,I=u,L=f,k=p,P=y,$=g,V=_):(x=o,w=c,I=f,L=u,k=y,P=p,$=_,V=g)),O===0)return null;let K=x/O,it=w/O,at=1/O,At=I-K*D,Ot=L-it*D,Q=k-K*H,xt=P-it*H,Rt=$-K*ot,kt=V-it*ot,St=Rt*xt-kt*Q,Pt=At*kt-Ot*Rt,Me=Q*Ot-xt*At;if(s){if(St<0||Pt<0||Me<0)return null}else if((St<0||Pt<0||Me<0)&&(St>0||Pt>0||Me>0))return null;let Vt=St+Pt+Me;if(Vt===0)return null;let te=at*(St*D+Pt*H+Me*ot);return(Vt>0?te<0:te>0)?null:this.at(te/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new le,Ts=new Tr,Lo=new li,Ld=new N,Do=new N,No=new N,Uo=new N,Mh=new N,Fo=new N,Dd=new N,Oo=new N,Ut=class extends Ce{constructor(t=new fe,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Fo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],u=r[c];h!==0&&(Mh.fromBufferAttribute(u,t),a?Fo.addScaledVector(Mh,h):Fo.addScaledVector(Mh.sub(e),h))}e.add(Fo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Lo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Lo,Ld)===null||Ts.origin.distanceToSquared(Ld)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,R=b;v<R;v+=3){let A=l.getX(v),x=l.getX(v+1),w=l.getX(v+2);s=Bo(this,g,t,n,o,h,u,A,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=l.getX(m),b=l.getX(m+1),v=l.getX(m+2);s=Bo(this,a,t,n,o,h,u,_,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,R=b;v<R;v+=3){let A=v,x=v+1,w=v+2;s=Bo(this,g,t,n,o,h,u,A,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=m,b=m+1,v=m+2;s=Bo(this,a,t,n,o,h,u,_,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nm(i,t,e,n,s,r,a,l){let c;if(t.side===$e?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===ls,l),c===null)return null;Oo.copy(l),Oo.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Oo);return o<e.near||o>e.far?null:{distance:o,point:Oo.clone(),object:i}}function Bo(i,t,e,n,s,r,a,l,c,o){i.getVertexPosition(l,Do),i.getVertexPosition(c,No),i.getVertexPosition(o,Uo);let h=Nm(i,t,e,n,Do,No,Uo,Dd);if(h){let u=new N;si.getBarycoord(Dd,Do,No,Uo,u),s&&(h.uv=si.getInterpolatedAttribute(s,l,c,o,u,new lt)),r&&(h.uv1=si.getInterpolatedAttribute(r,l,c,o,u,new lt)),a&&(h.normal=si.getInterpolatedAttribute(a,l,c,o,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new N,materialIndex:0};si.getNormal(Do,No,Uo,f.normal),h.face=f,h.barycoord=u}return h}var Ia=class extends pn{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Ye,h=Ye,u,f){super(null,a,l,c,o,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new le,Nd=new le,zo=[],Ud=new Mn,Um=new le,pa=new Ut,ma=new li,Fn=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Ud.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),ma.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Nd.multiplyMatrices(n,dr),pa.matrixWorld=Nd,pa.raycast(t,zo);for(let a=0,l=zo.length;a<l;a++){let c=zo[a];c.instanceId=r,c.object=this,e.push(c)}zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(s*this.count),s,this.count,ql,Bn));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new li,Fm=new lt(.5,.5),ko=new N,ts=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],b=r[13],v=r[14],R=r[15];if(s[0].setComponents(o-a,d-h,g-p,R-_).normalize(),s[1].setComponents(o+a,d+h,g+p,R+_).normalize(),s[2].setComponents(o+l,d+u,g+y,R+b).normalize(),s[3].setComponents(o-l,d-u,g-y,R-b).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(o-c,d-f,g-m,R-v).normalize();else if(s[4].setComponents(o-c,d-f,g-m,R-v).normalize(),e===Nn)s[5].setComponents(o+c,d+f,g+m,R+v).normalize();else if(e===yr)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Fm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fd=new le,ml=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kn=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gl=new N,_l=new N,Od=new le,ga=new Tr,Ho=new li,Sh=new N,Bd=new N,Ar=class extends Ce{constructor(t=new fe,e=new Kn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)gl.fromBufferAttribute(e,s-1),_l.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=gl.distanceTo(_l);t.setAttribute("lineDistance",new Gt(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Od.copy(s).invert(),ga.copy(t.ray).applyMatrix4(Od);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=o){let g=h.getX(y),_=h.getX(y+1),b=Go(this,t,ga,c,g,_,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=Go(this,t,ga,c,y,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=o){let g=Go(this,t,ga,c,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=Go(this,t,ga,c,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Go(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(gl.fromBufferAttribute(l,s),_l.fromBufferAttribute(l,r),e.distanceSqToSegment(gl,_l,Sh,Bd)>n)return;Sh.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Sh);if(!(o<t.near||o>t.far))return{distance:o,point:Bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zd=new N,kd=new N,Li=class extends Ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zd.fromBufferAttribute(e,s),kd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zd.distanceTo(kd);t.setAttribute("lineDistance",new Gt(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Is=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new le,Lh=new Tr,Vo=new li,Wo=new N,Rr=class extends Ce{constructor(t=new fe,e=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;Hd.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(Hd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=n.index,u=n.attributes.position;if(o!==null){let f=Math.max(0,a.start),d=Math.min(o.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let m=o.getX(p);Wo.fromBufferAttribute(u,m),Gd(Wo,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,y=d;p<y;p++)Wo.fromBufferAttribute(u,p),Gd(Wo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Gd(i,t,e,n,s,r,a){let l=Lh.distanceSqToPoint(i);if(l<e){let c=new N;Lh.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends pn{constructor(t=[],e=Hs,n,s,r,a,l,c,o,h){super(t,e,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends pn{constructor(t,e,n,s,r,a,l,c,o){super(t,e,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends pn{constructor(t,e,n=Jn,s,r,a,l=Ye,c=Ye,o,h=Pi,u=1){if(h!==Pi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends Di{constructor(t,e=Jn,n=Hs,s,r,a=Ye,l=Ye,c,o=Pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function p(y,m,g,_,b,v,R,A,x,w,O){let I=v/x,L=R/w,D=v/2,k=R/2,P=A/2,H=x+1,$=w+1,V=0,ot=0,K=new N;for(let it=0;it<$;it++){let at=it*L-k;for(let At=0;At<H;At++){let Ot=At*I-D;K[y]=Ot*_,K[m]=at*b,K[g]=P,o.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(At/x),u.push(1-it/w),V+=1}}for(let it=0;it<w;it++)for(let at=0;at<x;at++){let At=f+at+H*it,Ot=f+at+H*(it+1),Q=f+(at+1)+H*(it+1),xt=f+(at+1)+H*it;c.push(At,Ot,xt),c.push(Ot,Q,xt),ot+=6}l.addGroup(d,ot,O),d+=ot,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ps=class i extends fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],o=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,y=s+1,m=new N,g=new N;for(let _=0;_<=p;_++){let b=0,v=0,R=0,A=0;if(_<=n){let O=_/n,I=O*Math.PI/2;v=-h-t*Math.cos(I),R=t*Math.sin(I),A=-t*Math.cos(I),b=O*u}else if(_<=n+r){let O=(_-n)/r;v=-h+O*e,R=t,A=0,b=u+O*f}else{let O=(_-n-r)/n,I=O*Math.PI/2;v=h+t*Math.sin(I),R=t*Math.cos(I),A=t*Math.sin(I),b=u+f+O*u}let x=Math.max(0,Math.min(1,b/d)),w=0;_===0?w=.5/s:_===p&&(w=-.5/s);for(let O=0;O<=s;O++){let I=O/s,L=I*Math.PI*2,D=Math.sin(L),k=Math.cos(L);g.x=-R*k,g.y=v,g.z=R*D,l.push(g.x,g.y,g.z),m.set(-R*k,A,R*D),m.normalize(),c.push(m.x,m.y,m.z),o.push(I+w,x)}if(_>0){let O=(_-1)*y;for(let I=0;I<s;I++){let L=O+I,D=O+I+1,k=_*y+I,P=_*y+I+1;a.push(L,D,k),a.push(D,P,k)}}}this.setIndex(a),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},es=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],o=new N,h=new lt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;o.x=t*Math.cos(d),o.y=t*Math.sin(d),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=n/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function _(){let v=new N,R=new N,A=0,x=(e-t)/n;for(let w=0;w<=r;w++){let O=[],I=w/r,L=I*(e-t)+t;for(let D=0;D<=s;D++){let k=D/s,P=k*c+l,H=Math.sin(P),$=Math.cos(P);R.x=L*H,R.y=-I*n+m,R.z=L*$,u.push(R.x,R.y,R.z),v.set(H,x,$).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-I),O.push(p++)}y.push(O)}for(let w=0;w<s;w++)for(let O=0;O<r;O++){let I=y[O][w],L=y[O+1][w],D=y[O+1][w+1],k=y[O][w+1];(t>0||O!==0)&&(h.push(I,L,k),A+=3),(e>0||O!==r-1)&&(h.push(L,D,k),A+=3)}o.addGroup(g,A,0),g+=A}function b(v){let R=p,A=new lt,x=new N,w=0,O=v===!0?t:e,I=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=s;D++){let P=D/s*c+l,H=Math.cos(P),$=Math.sin(P);x.x=O*$,x.y=m*I,x.z=O*H,u.push(x.x,x.y,x.z),f.push(0,I,0),A.x=H*.5+.5,A.y=$*.5*I+.5,d.push(A.x,A.y),p++}for(let D=0;D<s;D++){let k=R+D,P=L+D;v===!0?h.push(P,P+1,k):h.push(P+1,P,k),w+=3}o.addGroup(g,w,v===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ci=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cr=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),o(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let b=new N,v=new N,R=new N;for(let A=0;A<e.length;A+=3)d(e[A+0],b),d(e[A+1],v),d(e[A+2],R),c(b,v,R,_)}function c(_,b,v,R){let A=R+1,x=[];for(let w=0;w<=A;w++){x[w]=[];let O=_.clone().lerp(v,w/A),I=b.clone().lerp(v,w/A),L=A-w;for(let D=0;D<=L;D++)D===0&&w===A?x[w][D]=O:x[w][D]=O.clone().lerp(I,D/L)}for(let w=0;w<A;w++)for(let O=0;O<2*(A-w)-1;O++){let I=Math.floor(O/2);O%2===0?(f(x[w][I+1]),f(x[w+1][I]),f(x[w][I])):(f(x[w][I+1]),f(x[w+1][I+1]),f(x[w+1][I]))}}function o(_){let b=new N;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new N;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=m(_)/2/Math.PI+.5,R=g(_)/Math.PI+.5;a.push(v,1-R)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],R=a[_+4],A=Math.max(b,v,R),x=Math.min(b,v,R);A>.9&&x<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let v=_*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let _=new N,b=new N,v=new N,R=new N,A=new lt,x=new lt,w=new lt;for(let O=0,I=0;O<r.length;O+=9,I+=6){_.set(r[O+0],r[O+1],r[O+2]),b.set(r[O+3],r[O+4],r[O+5]),v.set(r[O+6],r[O+7],r[O+8]),A.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),R.copy(_).add(b).add(v).divideScalar(3);let L=m(R);y(A,I+0,_,L),y(x,I+2,b,L),y(w,I+4,v,L)}}function y(_,b,v,R){R<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Na=class i extends Cr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xo=new N,qo=new N,bh=new N,Yo=new si,Ua=class extends fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(el*e),a=t.getIndex(),l=t.getAttribute("position"),c=a?a.count:l.count,o=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<c;p+=3){a?(o[0]=a.getX(p),o[1]=a.getX(p+1),o[2]=a.getX(p+2)):(o[0]=p,o[1]=p+1,o[2]=p+2);let{a:y,b:m,c:g}=Yo;if(y.fromBufferAttribute(l,o[0]),m.fromBufferAttribute(l,o[1]),g.fromBufferAttribute(l,o[2]),Yo.getNormal(bh),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let b=(_+1)%3,v=u[_],R=u[b],A=Yo[h[_]],x=Yo[h[b]],w=`${v}_${R}`,O=`${R}_${v}`,I=f.get(O);I?(bh.dot(I.normal)<=r&&(d.push(A.x,A.y,A.z),d.push(x.x,x.y,x.z)),f.set(O,null)):f.has(w)||f.set(w,{index0:o[_],index1:o[b],normal:bh.clone()})}}for(let p of f.values())if(p){let{index0:y,index1:m}=p;Xo.fromBufferAttribute(l,y),qo.fromBufferAttribute(l,m),d.push(Xo.x,Xo.y,Xo.z),d.push(qo.x,qo.y,qo.z)}this.setAttribute("position",new Gt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new lt:new N);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],l=new N,c=new le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),f<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=o-this.aY;c=f*h-d*u+this.aX,o=f*u+d*h+this.aY}return n.set(c,o)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends Ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,u){let f=(a-r)/o-(l-r)/(o+h)+(l-a)/h,d=(l-a)/h-(c-a)/(h+u)+(c-l)/u;f*=h,d*=h,s(a,l,f,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Vd=new N,Wd=new N,Eh=new hu,Th=new hu,wh=new hu,ns=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(Wd.subVectors(s[0],s[1]).add(s[0]),o=Wd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Eh.initNonuniformCatmullRom(o.x,u.x,f.x,h.x,p,y,m),Th.initNonuniformCatmullRom(o.y,u.y,f.y,h.y,p,y,m),wh.initNonuniformCatmullRom(o.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Eh.initCatmullRom(o.x,u.x,f.x,h.x,this.tension),Th.initCatmullRom(o.y,u.y,f.y,h.y,this.tension),wh.initCatmullRom(o.z,u.z,f.z,h.z,this.tension));return n.set(Eh.calc(c),Th.calc(c),wh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function Om(i,t){let e=1-i;return e*e*t}function Bm(i,t){return 2*(1-i)*i*t}function zm(i,t){return i*i*t}function xa(i,t,e,n){return Om(i,t)+Bm(i,e)+zm(i,n)}function km(i,t){let e=1-i;return e*e*e*t}function Hm(i,t){let e=1-i;return 3*e*e*i*t}function Gm(i,t){return 3*(1-i)*i*i*t}function Vm(i,t){return i*i*i*t}function ya(i,t,e,n,s){return km(i,t)+Hm(i,e)+Gm(i,n)+Vm(i,s)}var Fa=class extends In{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ya(t,s.x,r.x,a.x,l.x),ya(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends In{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ya(t,s.x,r.x,a.x,l.x),ya(t,s.y,r.y,a.y,l.y),ya(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends In{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends In{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends In{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends In{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y),xa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Xd(l,c.x,o.x,h.x,u.x),Xd(l,c.y,o.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:ns,CubicBezierCurve:Fa,CubicBezierCurve3:yl,EllipseCurve:Ir,LineCurve:Oa,LineCurve3:vl,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:za,SplineCurve:ka}),Sl=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Sl{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Oa(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ba(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Fa(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+o,e+h,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let o=new Ir(t,e,n,s,r,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},On=class extends Ha{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ha().fromJSON(s))}return this}};function Wm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=Zm(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let h=l,u=c;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return Ga(r,a,e,l,c,o,0),a}function Wf(i,t,e,n,s){let r;if(s===ag(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=qd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qd(a/n|0,i[a],i[a+1],r);return r&&Pr(r,r.next)&&(Wa(r),r=r.next),r}function Ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||De(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?qm(i,n,s,r):Xm(i)){t.push(c.i,i.i,o.i),Wa(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=Ym(Ls(i),t),Ga(i,t,e,n,s,r,2)):a===2&&$m(i,t,e,n,s,r):Ga(Ls(i),t,e,n,s,r,1);break}}}function Xm(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,o=n.y,h=Math.min(s,r,a),u=Math.min(l,c,o),f=Math.max(s,r,a),d=Math.max(l,c,o),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&_a(s,l,r,c,a,o,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(l,c,o),p=Math.min(h,u,f),y=Math.max(l,c,o),m=Math.max(h,u,f),g=Dh(d,p,t,e,n),_=Dh(y,m,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=g&&v&&v.z<=_;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&_a(l,h,c,u,o,f,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&_a(l,h,c,u,o,f,v.x,v.y)&&De(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&_a(l,h,c,u,o,f,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&_a(l,h,c,u,o,f,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ym(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&qf(n,e,e.next,s)&&Va(n,s)&&Va(s,n)&&(t.push(n.i,e.i,s.i),Wa(e),Wa(e.next),e=i=s),e=e.next}while(e!==i);return Ls(e)}function $m(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&ig(a,l)){let c=Yf(a,l);a=Ls(a,a.next),c=Ls(c,c.next),Ga(a,t,e,n,s,r,0),Ga(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Zm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,o=Wf(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(ng(o))}s.sort(Km);for(let r=0;r<s.length;r++)e=Jm(s[r],e);return e}function Km(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jm(i,t){let e=jm(i,t);if(!e)return t;let n=Yf(e,i);return Ls(n,n.next),Ls(e,e.next)}function jm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Xf(s<o?n:r,s,c,o,s<o?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Va(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Qm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==l);return a}function Qm(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function tg(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eg(s)}function eg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let o=0;o<e&&(l++,a=a.nextZ,!!a);o++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ng(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function _a(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Xf(i,t,e,n,s,r,a,l)}function ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sg(i,t)&&(Va(i,t)&&Va(t,i)&&rg(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Pr(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){let s=Zo(De(i,t,e)),r=Zo(De(i,t,n)),a=Zo(De(e,n,i)),l=Zo(De(e,n,t));return!!(s!==r&&a!==l||s===0&&$o(i,e,t)||r===0&&$o(i,n,t)||a===0&&$o(e,i,n)||l===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zo(i){return i>0?1:i<0?-1:0}function sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Va(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qd(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ag(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uh=class{static triangulate(t,e,n=2){return Wm(t,e,n)}},ai=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yd(t),$d(n,t);let a=t.length;e.forEach(Yd);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,$d(n,e[c]);let l=Uh.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Yd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $d(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ds=class i extends fe{constructor(t=new On([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let o=t[l];a(o)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:og,b,v=!1,R,A,x,w;if(g){b=g.getSpacedPoints(h),v=!0,f=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,rt),A=new N,x=new N,w=new N}f||(m=0,d=0,p=0,y=0);let O=l.extractPoints(o),I=O.shape,L=O.holes;if(!ai.isClockWise(I)){I=I.reverse();for(let rt=0,mt=L.length;rt<mt;rt++){let ft=L[rt];ai.isClockWise(ft)&&(L[rt]=ft.reverse())}}function k(rt){let ft=10000000000000001e-36,Tt=rt[0];for(let vt=1;vt<=rt.length;vt++){let Kt=vt%rt.length,Ct=rt[Kt],ae=Ct.x-Tt.x,ee=Ct.y-Tt.y,ce=ae*ae+ee*ee,z=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ue=ft*z*z;if(ce<=Ue){rt.splice(Kt,1),vt--;continue}Tt=Ct}}k(I),L.forEach(k);let P=L.length,H=I;for(let rt=0;rt<P;rt++){let mt=L[rt];I=I.concat(mt)}function $(rt,mt,ft){return mt||Yt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(mt,ft)}let V=I.length;function ot(rt,mt,ft){let Tt,vt,Kt,Ct=rt.x-mt.x,ae=rt.y-mt.y,ee=ft.x-rt.x,ce=ft.y-rt.y,z=Ct*Ct+ae*ae,Ue=Ct*ce-ae*ee;if(Math.abs(Ue)>Number.EPSILON){let se=Math.sqrt(z),ye=Math.sqrt(ee*ee+ce*ce),_t=mt.x-ae/se,Se=mt.y+Ct/se,Ht=ft.x-ce/ye,qt=ft.y+ee/ye,C=((Ht-_t)*ce-(qt-Se)*ee)/(Ct*ce-ae*ee);Tt=_t+Ct*C-rt.x,vt=Se+ae*C-rt.y;let M=Tt*Tt+vt*vt;if(M<=2)return new lt(Tt,vt);Kt=Math.sqrt(M/2)}else{let se=!1;Ct>Number.EPSILON?ee>Number.EPSILON&&(se=!0):Ct<-Number.EPSILON?ee<-Number.EPSILON&&(se=!0):Math.sign(ae)===Math.sign(ce)&&(se=!0),se?(Tt=-ae,vt=Ct,Kt=Math.sqrt(z)):(Tt=Ct,vt=ae,Kt=Math.sqrt(z/2))}return new lt(Tt/Kt,vt/Kt)}let K=[];for(let rt=0,mt=H.length,ft=mt-1,Tt=rt+1;rt<mt;rt++,ft++,Tt++)ft===mt&&(ft=0),Tt===mt&&(Tt=0),K[rt]=ot(H[rt],H[ft],H[Tt]);let it=[],at,At=K.concat();for(let rt=0,mt=P;rt<mt;rt++){let ft=L[rt];at=[];for(let Tt=0,vt=ft.length,Kt=vt-1,Ct=Tt+1;Tt<vt;Tt++,Kt++,Ct++)Kt===vt&&(Kt=0),Ct===vt&&(Ct=0),at[Tt]=ot(ft[Tt],ft[Kt],ft[Ct]);it.push(at),At=At.concat(at)}let Ot;if(m===0)Ot=ai.triangulateShape(H,L);else{let rt=[],mt=[];for(let ft=0;ft<m;ft++){let Tt=ft/m,vt=d*Math.cos(Tt*Math.PI/2),Kt=p*Math.sin(Tt*Math.PI/2)+y;for(let Ct=0,ae=H.length;Ct<ae;Ct++){let ee=$(H[Ct],K[Ct],Kt);Pt(ee.x,ee.y,-vt),Tt===0&&rt.push(ee)}for(let Ct=0,ae=P;Ct<ae;Ct++){let ee=L[Ct];at=it[Ct];let ce=[];for(let z=0,Ue=ee.length;z<Ue;z++){let se=$(ee[z],at[z],Kt);Pt(se.x,se.y,-vt),Tt===0&&ce.push(se)}Tt===0&&mt.push(ce)}}Ot=ai.triangulateShape(rt,mt)}let Q=Ot.length,xt=p+y;for(let rt=0;rt<V;rt++){let mt=f?$(I[rt],At[rt],xt):I[rt];v?(x.copy(R.normals[0]).multiplyScalar(mt.x),A.copy(R.binormals[0]).multiplyScalar(mt.y),w.copy(b[0]).add(x).add(A),Pt(w.x,w.y,w.z)):Pt(mt.x,mt.y,0)}for(let rt=1;rt<=h;rt++)for(let mt=0;mt<V;mt++){let ft=f?$(I[mt],At[mt],xt):I[mt];v?(x.copy(R.normals[rt]).multiplyScalar(ft.x),A.copy(R.binormals[rt]).multiplyScalar(ft.y),w.copy(b[rt]).add(x).add(A),Pt(w.x,w.y,w.z)):Pt(ft.x,ft.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let mt=rt/m,ft=d*Math.cos(mt*Math.PI/2),Tt=p*Math.sin(mt*Math.PI/2)+y;for(let vt=0,Kt=H.length;vt<Kt;vt++){let Ct=$(H[vt],K[vt],Tt);Pt(Ct.x,Ct.y,u+ft)}for(let vt=0,Kt=L.length;vt<Kt;vt++){let Ct=L[vt];at=it[vt];for(let ae=0,ee=Ct.length;ae<ee;ae++){let ce=$(Ct[ae],at[ae],Tt);v?Pt(ce.x,ce.y+b[h-1].y,b[h-1].x+ft):Pt(ce.x,ce.y,u+ft)}}}Rt(),kt();function Rt(){let rt=s.length/3;if(f){let mt=0,ft=V*mt;for(let Tt=0;Tt<Q;Tt++){let vt=Ot[Tt];Me(vt[2]+ft,vt[1]+ft,vt[0]+ft)}mt=h+m*2,ft=V*mt;for(let Tt=0;Tt<Q;Tt++){let vt=Ot[Tt];Me(vt[0]+ft,vt[1]+ft,vt[2]+ft)}}else{for(let mt=0;mt<Q;mt++){let ft=Ot[mt];Me(ft[2],ft[1],ft[0])}for(let mt=0;mt<Q;mt++){let ft=Ot[mt];Me(ft[0]+V*h,ft[1]+V*h,ft[2]+V*h)}}n.addGroup(rt,s.length/3-rt,0)}function kt(){let rt=s.length/3,mt=0;St(H,mt),mt+=H.length;for(let ft=0,Tt=L.length;ft<Tt;ft++){let vt=L[ft];St(vt,mt),mt+=vt.length}n.addGroup(rt,s.length/3-rt,1)}function St(rt,mt){let ft=rt.length;for(;--ft>=0;){let Tt=ft,vt=ft-1;vt<0&&(vt=rt.length-1);for(let Kt=0,Ct=h+m*2;Kt<Ct;Kt++){let ae=V*Kt,ee=V*(Kt+1),ce=mt+Tt+ae,z=mt+vt+ae,Ue=mt+vt+ee,se=mt+Tt+ee;Vt(ce,z,Ue,se)}}}function Pt(rt,mt,ft){c.push(rt),c.push(mt),c.push(ft)}function Me(rt,mt,ft){te(rt),te(mt),te(ft);let Tt=s.length/3,vt=_.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Qt(vt[0]),Qt(vt[1]),Qt(vt[2])}function Vt(rt,mt,ft,Tt){te(rt),te(mt),te(Tt),te(mt),te(ft),te(Tt);let vt=s.length/3,Kt=_.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);Qt(Kt[0]),Qt(Kt[1]),Qt(Kt[3]),Qt(Kt[1]),Qt(Kt[2]),Qt(Kt[3])}function te(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function Qt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ml[s.type]().fromJSON(s)),new i(n,t.options)}},og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],o=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(l,c),new lt(o,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],o=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new lt(a,1-c),new lt(o,1-u),new lt(f,1-p),new lt(y,1-g)]:[new lt(l,1-c),new lt(h,1-u),new lt(d,1-p),new lt(m,1-g)]}};function lg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var is=class i extends Cr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xa=class i extends fe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],l=[],c=[],o=[],h=1/e,u=new N,f=new lt,d=new N,p=new N,y=new N,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let _=0;_<=e;_++){let b=n+_*h*s,v=Math.sin(b),R=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*R,a.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),l.push(f.x,f.y);let x=c[3*A+0]*v,w=c[3*A+1],O=c[3*A+0]*R;o.push(x,w,O)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let v=b+_*t.length,R=v,A=v+t.length,x=v+t.length+1,w=v+1;r.push(R,A,w),r.push(x,w,A)}this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2)),this.setAttribute("normal",new Gt(o,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},qa=class i extends Cr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sn=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=t/l,f=e/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let b=0;b<o;b++){let v=b*u-r;p.push(v,-_,0),y.push(0,0,1),m.push(b/l),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<l;_++){let b=_+o*g,v=_+o*(g+1),R=_+1+o*(g+1),A=_+1+o*g;d.push(b,v,A),d.push(v,R,A)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(y,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ns=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],o=[],h=[],u=t,f=(e-t)/s,d=new N,p=new lt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),o.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let _=g+m,b=_,v=_+n+1,R=_+n+2,A=_+1;l.push(b,v,A),l.push(v,R,A)}}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Us=class i extends fe{constructor(t=new On([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,c=0;if(Array.isArray(t)===!1)o(t);else for(let h=0;h<t.length;h++)o(t[h]),this.addGroup(l,c,h),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(a,2));function o(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];ai.isClockWise(_)===!0&&(p[m]=_.reverse())}let y=ai.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=y.length;m<g;m++){let _=y[m],b=_[0]+u,v=_[1]+u,R=_[2]+u;n.push(b,v,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return cg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function cg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var sn=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new N,f=new N,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,v=a+b*l,R=t*Math.cos(v),A=Math.sqrt(t*t-R*R),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let O=w/e,I=s+O*r;u.x=-A*Math.cos(I),u.y=R,u.z=A*Math.sin(I),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(O+x,1-b),_.push(o++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let b=h[g][_+1],v=h[g][_],R=h[g+1][_],A=h[g+1][_+1];(g!==0||a>0)&&d.push(b,v,A),(g!==n-1||c<Math.PI)&&d.push(v,R,A)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(y,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ni=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],f=new N,d=new N,p=new N;for(let y=0;y<=n;y++){let m=a+y/n*l;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,b=(s+1)*(y-1)+m,v=(s+1)*y+m;c.push(g,_,v),c.push(_,b,v)}this.setIndex(c),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fs=class i extends fe{constructor(t=new za(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new N,c=new N,o=new lt,h=new N,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function y(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),_(),g()}function m(b){h=t.getPointAt(b/e,h);let v=a.normals[b],R=a.binormals[b];for(let A=0;A<=s;A++){let x=A/s*Math.PI*2,w=Math.sin(x),O=-Math.cos(x);c.x=O*v.x+w*R.x,c.y=O*v.y+w*R.y,c.z=O*v.z+w*R.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}function g(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let R=(s+1)*(b-1)+(v-1),A=(s+1)*b+(v-1),x=(s+1)*b+v,w=(s+1)*(b-1)+v;p.push(R,A,w),p.push(A,x,w)}}function _(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)o.x=b/e,o.y=v/s,d.push(o.x,o.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zd(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var $f={clone:Vs,merge:rn},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},me=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var El=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,l=2*e-n;break;case Ph:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,c=2*n-e;break;case Ph:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let R=0;R!==l;++R)r[R]=g*a[h+R]+_*a[o+R]+b*a[c+R]+v*a[u+R];return r}},Al=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*u+a[c+f]*h;return r}},Rl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==l;++m)r[m]=a[o+m]*y+a[c+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let y=a[o+p],m=a[c+p],g=d*f+p*2,_=u[g],b=u[g+1],v=t*f+p*2,R=h[v],A=h[v+1],x=pg(n,e,_,R,s);r[p]=Zf(x,y,b,A,m)}return r}};function Zf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Zf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=fg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ko(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ko(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ko(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Yt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Yt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&gm(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){Yt("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)c=!0;else{let u=l*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=hl;var rs=class extends Ln{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=va;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="color";var Pl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="number";var Ll=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)vn.slerpFlat(r,0,a,o-l,a,o,c);return r}},Ya=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Ln{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=va;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let d=o[u],p=o[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new Nl,Ul=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Os=class extends $a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ah=new le,jd=new N,Qd=new N,Fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new N,jo=new vn,ii=new N,Za=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,jo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Jo,jo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new N,tf=new lt,ef=new lt,nn=class extends Za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bs=class extends Za{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Fl{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var pr=-90,mr=1,Dr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new nn(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new nn(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new nn(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new nn(pr,mr,t,e);c.layers=this.layers,this.add(c);let o=new nn(pr,mr,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ol=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",mg=new RegExp("["+du+"]","g"),fu="[^"+du+"]",gg="[^"+du.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",fu),xg=/(WCOD+)?/.source.replace("WCOD",gg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),Mg=new RegExp("^"+_g+xg+yg+vg+"$"),Sg=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Oh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var Ka=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Wt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var yu=class yu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yu.prototype.isMatrix2=!0;var Bh=yu;function pu(i,t,e,n){let s=bg(n);switch(e){case iu:return i*t;case ql:return i*t/s.components*s.byteLength;case Yl:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Zl:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:case so:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bc:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(i){switch(i){case bn:case Qh:return{byteLength:1,components:1};case Or:case tu:case jn:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Jn:case Vl:case Bn:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);function xp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rg(i){let t=new WeakMap;function e(l,c){let o=l.array,h=l.usage,u=o.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,o,h),l.onUploadCallback();let d;if(o instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=i.SHORT;else if(o instanceof Uint32Array)d=i.UNSIGNED_INT;else if(o instanceof Int32Array)d=i.INT;else if(o instanceof Int8Array)d=i.BYTE;else if(o instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,o){let h=c.array,u=c.updateRanges;if(i.bindBuffer(o,l),u.length===0)i.bufferSubData(o,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];i.bufferSubData(o,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=t.get(l);if(o===void 0)t.set(l,e(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,A0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,f_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,U_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,F_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Q_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:Cg,alphahash_pars_fragment:Ig,alphamap_fragment:Pg,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:Ug,aomap_pars_fragment:Fg,batching_pars_vertex:Og,batching_vertex:Bg,begin_vertex:zg,beginnormal_vertex:kg,bsdfs:Hg,iridescence_fragment:Gg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:$g,color_pars_fragment:Zg,color_pars_vertex:Kg,color_vertex:Jg,common:jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:w0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:k0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:$0,normal_pars_vertex:Z0,normal_vertex:K0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:t_,iridescence_pars_fragment:e_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:a_,dithering_pars_fragment:o_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:u_,shadowmap_vertex:d_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:__,specularmap_fragment:x_,specularmap_pars_fragment:y_,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:b_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:w_,worldpos_vertex:A_,background_vert:R_,background_frag:C_,backgroundCube_vert:I_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:D_,depth_vert:N_,depth_frag:U_,distance_vert:F_,distance_frag:O_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:k_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:$_,meshnormal_frag:Z_,meshphong_vert:K_,meshphong_frag:J_,meshphysical_vert:j_,meshphysical_frag:Q_,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ax,sprite_frag:ox},bt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},di={basic:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:rn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:rn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new It(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:rn([bt.points,bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:rn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:rn([bt.common,bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:rn([bt.sprite,bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:rn([bt.common,bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:rn([bt.lights,bt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};di.physical={uniforms:rn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Rc={r:0,b:0,g:0},lx=new le,yp=new Jt;yp.set(-1,0,0,0,1,0,0,0,1);function cx(i,t,e,n,s,r){let a=new It(0),l=s===!0?0:1,c,o,h=null,u=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let v=_.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(_){let b=!1,v=d(_);v===null?m(a,l):v&&v.isColor&&(m(v,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,b){let v=d(b);v&&v.isCubeTexture?(o===void 0&&(o=new Ut(new Cn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Vs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(yp),o.material.toneMapped=de.getTransfer(v.colorSpace)!==xe,(h!==v||u!==v.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ut(new Sn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Vs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=de.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(Rc,uu(i)),e.buffers.color.setClear(Rc.r,Rc.g,Rc.b,b,r)}function g(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:p,addToRenderList:y,dispose:g}}function hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(L,D,k,P,H){let $=!1,V=u(L,P,k,D);r!==V&&(r=V,o(r.object)),$=d(L,P,k,H),$&&p(L,P,k,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(L,D,k,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function o(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,D,k,P){let H=P.wireframe===!0,$=n[D.id];$===void 0&&($={},n[D.id]=$);let V=L.isInstancedMesh===!0?L.id:0,ot=$[V];ot===void 0&&(ot={},$[V]=ot);let K=ot[k.id];K===void 0&&(K={},ot[k.id]=K);let it=K[H];return it===void 0&&(it=f(c()),K[H]=it),it}function f(L){let D=[],k=[],P=[];for(let H=0;H<e;H++)D[H]=0,k[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:P,object:L,attributes:{},index:null}}function d(L,D,k,P){let H=r.attributes,$=D.attributes,V=0,ot=k.getAttributes();for(let K in ot)if(ot[K].location>=0){let at=H[K],At=$[K];if(At===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(At=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(At=L.instanceColor)),at===void 0||at.attribute!==At||At&&at.data!==At.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function p(L,D,k,P){let H={},$=D.attributes,V=0,ot=k.getAttributes();for(let K in ot)if(ot[K].location>=0){let at=$[K];at===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let At={};At.attribute=at,at&&at.data&&(At.data=at.data),H[K]=At,V++}r.attributes=H,r.attributesNum=V,r.index=P}function y(){let L=r.newAttributes;for(let D=0,k=L.length;D<k;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){let k=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;k[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),H[L]!==D&&(i.vertexAttribDivisor(L,D),H[L]=D)}function _(){let L=r.newAttributes,D=r.enabledAttributes;for(let k=0,P=D.length;k<P;k++)D[k]!==L[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function b(L,D,k,P,H,$,V){V===!0?i.vertexAttribIPointer(L,D,k,H,$):i.vertexAttribPointer(L,D,k,P,H,$)}function v(L,D,k,P){y();let H=P.attributes,$=k.getAttributes(),V=D.defaultAttributeValues;for(let ot in $){let K=$[ot];if(K.location>=0){let it=H[ot];if(it===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),it!==void 0){let at=it.normalized,At=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let Q=Ot.buffer,xt=Ot.type,Rt=Ot.bytesPerElement,kt=xt===i.INT||xt===i.UNSIGNED_INT||it.gpuType===Vl;if(it.isInterleavedBufferAttribute){let St=it.data,Pt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Me=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Vt=0;Vt<K.locationSize;Vt++)g(K.location+Vt,St.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Vt=0;Vt<K.locationSize;Vt++)m(K.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Vt=0;Vt<K.locationSize;Vt++)b(K.location+Vt,At/K.locationSize,xt,at,Pt*Rt,(Me+At/K.locationSize*Vt)*Rt,kt)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<K.locationSize;St++)g(K.location+St,it.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<K.locationSize;St++)m(K.location+St);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let St=0;St<K.locationSize;St++)b(K.location+St,At/K.locationSize,xt,at,At*Rt,At/K.locationSize*St*Rt,kt)}}else if(V!==void 0){let at=V[ot];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(K.location,at);break;case 3:i.vertexAttrib3fv(K.location,at);break;case 4:i.vertexAttrib4fv(K.location,at);break;default:i.vertexAttrib1fv(K.location,at)}}}}_()}function R(){O();for(let L in n){let D=n[L];for(let k in D){let P=D[k];for(let H in P){let $=P[H];for(let V in $)h($[V].object),delete $[V];delete P[H]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let k in D){let P=D[k];for(let H in P){let $=P[H];for(let V in $)h($[V].object),delete $[V];delete P[H]}}delete n[L.id]}function x(L){for(let D in n){let k=n[D];for(let P in k){let H=k[P];if(H[L.id]===void 0)continue;let $=H[L.id];for(let V in $)h($[V].object),delete $[V];delete H[L.id]}}}function w(L){for(let D in n){let k=n[D],P=L.isInstancedMesh===!0?L.id:0,H=k[P];if(H!==void 0){for(let $ in H){let V=H[$];for(let ot in V)h(V[ot].object),delete V[ot];delete H[$]}delete k[P],Object.keys(k).length===0&&delete n[D]}}}function O(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function ux(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),e.update(o,n,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let f=0;for(let d=0;d<h;d++)f+=o[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function dx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let w=x===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bn&&x!==Bn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&(Wt("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:R,samples:A}}function fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $n,l=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):o();else{let _=r?0:n,b=_*4,v=g.clippingState||null;c.value=v,v=h(p,f,b,d);for(let R=0;R!==b;++R)v[R]=e[R];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=d;b!==y;++b,v+=4)a.copy(u[b]).applyMatrix4(_,l),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var lo=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:zs});r.uniforms.tEquirect.value=e;let a=new Ut(s,r),l=e.minFilter;return e.minFilter===Ui&&(e.minFilter=fn),new Dr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jf=256,px=3,mx=20,vp=256,Mp=16,gx=3,_x=new N,xx=new It,Ic=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Ut(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=_x}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(xx));let m=new Dr(n,s,h);return m.position.copy(l),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,zf(t))}_fromTexture(t,e){t.mapping===Hs||t.mapping===Fr?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jf(t,!1,!1),n=Math.log2(t)-px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hs||t.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=vx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-gx)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function jf(i,t,e){return new lo(i,{minFilter:Ui,generateMipmaps:t,type:jn,colorSpace:Ma,depthBuffer:e})}function co(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:$e,blending:zs,depthTest:!1,depthWrite:!1})}function yx(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vx(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mx(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qf(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tp(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===kl||d===Hl)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new lo(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",o),l(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===kl||d===Hl,y=d===Hs||d===Fr;if(p||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ic(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Ic(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===kl?f.mapping=Hs:d===Hl&&(f.mapping=Fr),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function o(f){let d=f.target;d.removeEventListener("dispose",o);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function Ex(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,b=m.count>=65535?Ra:Aa,v=new b(Math.ceil(_/3)*6,1),R=v.array;if(y!==null){let x=y.array;g=y.version;for(let w=0,O=0;w<_;w+=3){let I=x[w+0],L=x[w+1],D=x[w+2];R[O++]=I,R[O++]=L,R[O++]=L,R[O++]=D,R[O++]=D,R[O++]=I}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let O=x+0,I=x+1,L=x+2;R[w++]=O,R[w++]=I,R[w++]=I,R[w++]=L,R[w++]=L,R[w++]=O}}v.version=g;let A=r.get(p);A&&t.remove(A),r.set(p,v)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:o,update:h,getWireframeAttribute:f,dispose:d}}function Tx(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function o(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,t,e){let n=new WeakMap,s=new we;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let O=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=l.attributes.position.count*b,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*R*4*u),x=new Ta(A,v,R,u);x.type=Bn,x.needsUpdate=!0;let w=b*4;for(let I=0;I<u;I++){let L=m[I],D=g[I],k=_[I],P=v*R*4*I;for(let H=0;H<L.count;H++){let $=H*w;d===!0&&(s.fromBufferAttribute(L,H),A[P+$+0]=s.x,A[P+$+1]=s.y,A[P+$+2]=s.z,A[P+$+3]=0),p===!0&&(s.fromBufferAttribute(D,H),A[P+$+4]=s.x,A[P+$+5]=s.y,A[P+$+6]=s.z,A[P+$+7]=0),y===!0&&(s.fromBufferAttribute(k,H),A[P+$+8]=s.x,A[P+$+9]=s.y,A[P+$+10]=s.z,A[P+$+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new lt(v,R)},n.set(l,f),l.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<o.length;y++)d+=o[y];let p=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rx(i,t,e,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,u=o.geometry,f=t.get(o,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Cx={[qh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function Ix(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new fe;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(h,u),d=new Bs(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,b=[],v=!1;this.setSize=function(R,A){a.setSize(R,A),l!==null&&l.setSize(R,A),c!==null&&c.setSize(R,A);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(R,A)}},this.setEffects=function(R){b=R,v=b.length>0&&b[0].isRenderPass===!0;let A=a.width,x=a.height;b.length>0&&l===null&&(l=new An(A,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new An(A,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(O=>O.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&o===null&&(o=new Di(A,x),r===!0&&(o.format=Fi,o.type=Gs)),a.dispose(),a.depthTexture=w?o:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let O=0;O<b.length;O++){let I=b[O];I.setSize&&I.setSize(A,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(R,A){if(m||R.toneMapping===hi&&b.length===0)return!1;if(_=A,A!==null){let x=A.width,w=A.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return v===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=hi,!0},this.hasRenderPass=function(){return v},this.end=function(R,A){R.toneMapping=g,m=!0;let x=a,w=l;for(let O=0;O<b.length;O++){let I=b[O];I.enabled!==!1&&(I.render(R,w,x,A),I.needsSwap!==!1&&(x=w,w=w===l?c:l))}if(p!==R.outputColorSpace||y!==R.toneMapping){p=R.outputColorSpace,y=R.toneMapping,u.defines={},de.getTransfer(p)===xe&&(u.defines.SRGB_TRANSFER="");let O=Cx[y];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(_),R.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Sp=new pn,bp=new Di(1,1),Ep=new La(1),Tp=new Ta,wp=new pl,Ap=new Pa,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pc(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),Ve(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),Ve(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),Ve(e,n)}}function Bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Lc(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lc(bp):r=Sp,e.setTexture2D(t||r,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wp,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lc(Ep):r=Ap,e.setTextureCube(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tp,s)}function Kx(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}function Jx(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){let e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qx(i,t){let e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function ty(i,t){let e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function ey(i,t){let e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ny(i,t){let e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iy(i,t){let e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sy(i,t){i.uniform1iv(this.addr,t)}function ry(i,t){i.uniform2iv(this.addr,t)}function ay(i,t){i.uniform3iv(this.addr,t)}function oy(i,t){i.uniform4iv(this.addr,t)}function ly(i,t){i.uniform1uiv(this.addr,t)}function cy(i,t){i.uniform2uiv(this.addr,t)}function hy(i,t){i.uniform3uiv(this.addr,t)}function uy(i,t){i.uniform4uiv(this.addr,t)}function dy(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lc(bp):a=Sp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function fy(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wp,r[a])}function py(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lc(Ep):a=Ap;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function my(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tp,r[a])}function gy(i){switch(i){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kx(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},vu=/(\w+)(\])?(\[|\.)?/g;function ap(i,t){i.seq.push(t),i.map[t.id]=t}function _y(i,t,e){let n=i.name,s=n.length;for(vu.lastIndex=0;;){let r=vu.exec(n),a=vu.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){ap(e,o===void 0?new Su(l,i,t):new bu(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Eu(l),ap(e,u)),e=u}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);_y(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xy=37297,yy=0;function vy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var lp=new Jt;function My(i){de._getMatrix(lp,de.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vy(i.getShaderSource(t),l)}else return r}function Sy(i,t){let e=My(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[qh]:"Linear",[Yh]:"Reinhard",[$h]:"Cineon",[ja]:"ACESFilmic",[Kh]:"AgX",[Jh]:"Neutral",[Zh]:"Custom"};function Ey(i,t){let e=by[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new N;function Ty(){de.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ry(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function oo(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Cy,Iy)}function Iy(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(i){return i.replace(Py,Ly)}function Ly(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Dy={[Ja]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Ny(i){return Dy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[Fr]:"ENVMAP_MODE_REFRACTION"};function Fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function By(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[i.combine]||"ENVMAP_BLENDING_NONE"}function zy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Ny(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fy(e),u=By(e),f=wy(e),d=Ay(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(y=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?re.tonemapping_pars_fragment:"",e.toneMapping!==hi?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Tu(a),a=hp(a,e),a=up(a,e),l=Tu(l),l=hp(l,e),l=up(l,e),a=dp(a),l=dp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,b=g+m+l,v=op(s,s.VERTEX_SHADER,_),R=op(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(R)||"",P=L.trim(),H=D.trim(),$=k.trim(),V=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,R);else{let K=cp(s,v,"vertex"),it=cp(s,R,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+K+`
`+it)}else P!==""?Wt("WebGLProgram: Program Info Log:",P):(H===""||$==="")&&(ot=!1);ot&&(I.diagnostics={runnable:V,programLog:P,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:m}})}s.deleteShader(v),s.deleteShader(R),x=new Br(s,p),w=Ry(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,xy)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}var ky=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=ky++,this.code=t,this.usedTimes=0}};function Hy(i){return i===cs||i===so||i===ro}function Gy(i,t,e,n,s,r){let a=new wa,l=new wu,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,O,I,L,D){let k=I.fog,P=L.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||H,$),ot=f[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,at=it!==void 0?it.length:0,At=0;P.morphAttributes.position!==void 0&&(At=1),P.morphAttributes.normal!==void 0&&(At=2),P.morphAttributes.color!==void 0&&(At=3);let Ot,Q,xt,Rt;if(ot){let ut=di[ot];Ot=ut.vertexShader,Q=ut.fragmentShader}else{Ot=x.vertexShader,Q=x.fragmentShader;let ut=l.getVertexShaderStage(x),ie=l.getFragmentShaderStage(x);l.update(x,ut,ie),xt=ut.id,Rt=ie.id}let kt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,Me=L.isBatchedMesh===!0,Vt=!!x.map,te=!!x.matcap,Qt=!!V,rt=Qt&&V.isPMREMTexture===!0,mt=!!x.aoMap,ft=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Kt=!!x.displacementMap,Ct=!!x.emissiveMap,ae=!!x.metalnessMap,ee=!!x.roughnessMap,ce=x.anisotropy>0,z=x.clearcoat>0,Ue=x.diffuseRoughness>0,se=x.dispersion>0,ye=x.retroreflectivity>0,_t=x.iridescence>0,Se=x.sheen>0,Ht=x.transmission>0,qt=ce&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,W=z&&!!x.clearcoatRoughnessMap,ht=Ue&&!!x.diffuseRoughnessMap,st=_t&&!!x.iridescenceMap,dt=_t&&!!x.iridescenceThicknessMap,pt=Se&&!!x.sheenColorMap,tt=Se&&!!x.sheenRoughnessMap,nt=!!x.specularMap,E=!!x.specularColorMap,S=!!x.specularIntensityMap,F=Ht&&!!x.transmissionMap,U=Ht&&!!x.thicknessMap,G=!!x.gradientMap,Y=!!x.alphaMap,Z=x.alphaTest>0,ct=!!x.alphaHash,et=!!x.extensions,J=hi;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(J=i.toneMapping);let gt=rt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:Q,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Me,batchingColor:Me&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:te,envMap:Qt,envMapMode:Qt&&V.mapping,envMapPMREM:rt,envMapMaxLod:rt?gt.length-1:null,envMapSize:rt?gt[0].width:null,aoMap:mt,lightMap:ft,bumpMap:Tt,normalMap:vt,displacementMap:Kt,emissiveMap:Ct,normalMapObjectSpace:vt&&x.normalMapType===Rf,normalMapTangentSpace:vt&&x.normalMapType===wc,packedNormalMap:vt&&x.normalMapType===wc&&Hy(x.normalMap.format),metalnessMap:ae,roughnessMap:ee,anisotropy:ce,anisotropyMap:qt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:Ue,diffuseRoughnessMap:ht,dispersion:se,retroreflection:ye,iridescence:_t,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:Se,sheenColorMap:pt,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:E,specularIntensityMap:S,transmission:Ht,transmissionMap:F,thicknessMap:U,gradientMap:G,opaque:x.transparent===!1&&x.blending===Ur&&x.alphaToCoverage===!1,alphaMap:Y,alphaTest:Z,alphaHash:ct,combine:x.combine,mapUv:Vt&&d(x.map.channel),aoMapUv:mt&&d(x.aoMap.channel),lightMapUv:ft&&d(x.lightMap.channel),bumpMapUv:Tt&&d(x.bumpMap.channel),normalMapUv:vt&&d(x.normalMap.channel),displacementMapUv:Kt&&d(x.displacementMap.channel),emissiveMapUv:Ct&&d(x.emissiveMap.channel),metalnessMapUv:ae&&d(x.metalnessMap.channel),roughnessMapUv:ee&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:E&&d(x.specularColorMap.channel),specularIntensityMapUv:S&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:U&&d(x.thicknessMap.channel),alphaMapUv:Y&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(vt||ce),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Vt||Y),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:At,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)w.push(O),w.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=f[x.type],O;if(w){let I=di[w];O=$f.clone(I.uniforms)}else O=x.uniforms;return O}function b(x,w){let O=h.get(w);return O!==void 0?++O.usedTimes:(O=new zy(i,w,x,s),o.push(O),h.set(w,O)),O}function v(x){if(--x.usedTimes===0){let w=o.indexOf(x);o[w]=o[o.length-1],o.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:R,programs:o,dispose:A}}function Vy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,y,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function c(f,d,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let b=l(f,d,p,y,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function o(f,d,p,y,m,g){let _=l(f,d,p,y,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Wy),n.length>1&&n.sort(d||pp),s.length>1&&s.sort(d||pp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:h}}function Xy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mp,i.set(n,[a])):s>=r.length?(a=new mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $y=0;function Zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ky(i){let t=new qy,e=Yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new N);let s=new N,r=new le,a=new le;function l(o){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,_=0,b=0,v=0,R=0,A=0,x=0,w=0,O=0,I=0;o.sort(Zy);for(let D=0,k=o.length;D<k;D++){let P=o[D],H=P.color,$=P.intensity,V=P.distance,ot=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cs?ot=P.shadow.map.texture:ot=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*$,u+=H.g*$,f+=H.b*$;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],$);I++}else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let it=P.shadow,at=e.get(P);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[p]=at,n.sunShadowMap[p]=ot;let At=it.getViewportCount();for(let Ot=0;Ot<At;Ot++)n.sunShadowMatrix[y+Ot]=it.getMatrix(Ot),n.sunShadowCascade[y+Ot]=it._cascadeData[Ot];y+=At,p++}n.sun[d]=K,d++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let it=P.shadow,at=e.get(P);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.directionalShadow[m]=at,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=P.shadow.matrix,R++}n.directional[m]=K,m++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(H).multiplyScalar($),K.distance=V,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[_]=K;let it=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,it.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[_]=it.matrix,P.castShadow){let at=e.get(P);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.spotShadow[_]=at,n.spotShadowMap[_]=ot,x++}_++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(H).multiplyScalar($),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=K,b++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let it=P.shadow,at=e.get(P);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=K,g++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar($),K.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[v]=K,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==b||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==R||L.numPointShadows!==A||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-O,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=I,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=b,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=R,L.numPointShadows=A,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=I,n.version=$y++)}function c(o,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=o.length;_<b;_++){let v=o[_];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(v.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:n}}function gp(i){let t=new Ky(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function o(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Jy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new gp(i),t.set(s,[l])):r>=a.length?(l=new gp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ev=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],_p=new le,ao=new N,Mu=new N;function nv(i,t,e){let n=new ts,s=new lt,r=new lt,a=new we,l=new El,c=new Tl,o={},h=e.maxTextureSize,u={[ls]:$e,[$e]:ls,[He]:He},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:jy,fragmentShader:Qy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ut(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let g=this.type;this.render=function(A,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===rf&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(zs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=A.length;P<H;P++){let $=A[P],V=$.shadow;if(V===void 0){Wt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ot=V.getFrameExtents();s.multiply(ot),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,V.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Nr){if($.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new An(s.x,s.y,{format:cs,type:jn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Di(s.x,s.y,Bn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye}else $.isPointLight?(V.map=new lo(s.x),V.map.depthTexture=new La(s.x,Jn)):(V.map=new An(s.x,s.y),V.map.depthTexture=new Di(s.x,s.y,Jn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Pi,this.type===Ja?(V.map.depthTexture.compareFunction=K?au:ru,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let it=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,w);let at=V.camera.layers.mask&4294967294?V.camera.layers:w.layers;for(let At=0;At<it;At++){let Ot=V.getCamera(At);if($.isPointLight){let Q=V.camera,xt=V.matrix,Rt=$.distance||Q.far;Rt!==Q.far&&(Q.far=Rt,Q.updateProjectionMatrix()),ao.setFromMatrixPosition($.matrixWorld),Q.position.copy(ao),Mu.copy(Q.position),Mu.add(tv[At]),Q.up.copy(ev[At]),Q.lookAt(Mu),Q.updateMatrixWorld(),xt.makeTranslation(-ao.x,-ao.y,-ao.z),_p.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(_p,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,At),i.clear();else{At===0&&(i.setRenderTarget(V.map),i.clear());let Q=V.getViewport(At);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(a)}n=V.getFrustum(At),v(x,w,Ot,$,at,this.type)}V.isPointLightShadow!==!0&&this.type===Nr&&_(V,w),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(O,I,L)};function _(A,x){let w=t.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new An(s.x,s.y,{format:cs,type:jn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,w,d,y,null)}function b(A,x,w,O){let I=null,L=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)I=L;else if(I=w.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=I.uuid,k=x.uuid,P=o[D];P===void 0&&(P={},o[D]=P);let H=P[k];H===void 0&&(H=I.clone(),P[k]=H,x.addEventListener("dispose",R)),I=H}if(I.visible=x.visible,I.wireframe=x.wireframe,O===Nr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let D=i.properties.get(I);D.light=w}return I}function v(A,x,w,O,I,L){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Nr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let P=t.update(A),H=A.material;if(Array.isArray(H)){let $=P.groups;for(let V=0,ot=$.length;V<ot;V++){let K=$[V],it=H[K.materialIndex];if(it&&it.visible){let at=b(A,it,O,L);A.onBeforeShadow(i,A,x,w,P,at,K),i.renderBufferDirect(w,null,P,at,A,K),A.onAfterShadow(i,A,x,w,P,at,K)}}}else if(H.visible){let $=b(A,H,O,L);A.onBeforeShadow(i,A,x,w,P,$,null),i.renderBufferDirect(w,null,P,$,A,null),A.onAfterShadow(i,A,x,w,P,$,null)}}let k=A.children;for(let P=0,H=k.length;P<H;P++)v(k[P],x,w,O,I,L)}function R(A){A.target.removeEventListener("dispose",R);for(let w in o){let O=o[w],I=A.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function iv(i,t){function e(){let S=!1,F=new we,U=null,G=new we(0,0,0,0);return{setMask:function(Y){U!==Y&&!S&&(i.colorMask(Y,Y,Y,Y),U=Y)},setLocked:function(Y){S=Y},setClear:function(Y,Z,ct,et,J){J===!0&&(Y*=et,Z*=et,ct*=et),F.set(Y,Z,ct,et),G.equals(F)===!1&&(i.clearColor(Y,Z,ct,et),G.copy(F))},reset:function(){S=!1,U=null,G.set(-1,0,0,0)}}}function n(){let S=!1,F=!1,U=null,G=null,Y=null;return{setReversed:function(Z){if(F!==Z){let ct=t.get("EXT_clip_control");Z?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),F=Z;let et=Y;Y=null,this.setClear(et)}},getReversed:function(){return F},setTest:function(Z){Z?St(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(Z){U!==Z&&!S&&(i.depthMask(Z),U=Z)},setFunc:function(Z){if(F&&(Z=Bf[Z]),G!==Z){switch(Z){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}G=Z}},setLocked:function(Z){S=Z},setClear:function(Z){Y!==Z&&(Y=Z,F&&(Z=1-Z),i.clearDepth(Z))},reset:function(){S=!1,U=null,G=null,Y=null,F=!1}}}function s(){let S=!1,F=null,U=null,G=null,Y=null,Z=null,ct=null,et=null,J=null;return{setTest:function(gt){S||(gt?St(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(gt){F!==gt&&!S&&(i.stencilMask(gt),F=gt)},setFunc:function(gt,Ft,ut){(U!==gt||G!==Ft||Y!==ut)&&(i.stencilFunc(gt,Ft,ut),U=gt,G=Ft,Y=ut)},setOp:function(gt,Ft,ut){(Z!==gt||ct!==Ft||et!==ut)&&(i.stencilOp(gt,Ft,ut),Z=gt,ct=Ft,et=ut)},setLocked:function(gt){S=gt},setClear:function(gt){J!==gt&&(i.clearStencil(gt),J=gt)},reset:function(){S=!1,F=null,U=null,G=null,Y=null,Z=null,ct=null,et=null,J=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,b=null,v=null,R=null,A=null,x=null,w=new It(0,0,0),O=0,I=!1,L=null,D=null,k=null,P=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ot=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=ot>=1):K.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=ot>=2);let it=null,at={},At=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Q=new we().fromArray(At),xt=new we().fromArray(Ot);function Rt(S,F,U,G){let Y=new Uint8Array(4),Z=i.createTexture();i.bindTexture(S,Z),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<U;ct++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(F,0,i.RGBA,1,1,G,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(F+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return Z}let kt={};kt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),St(i.DEPTH_TEST),a.setFunc(_r),Tt(!1),vt(zh),St(i.CULL_FACE),mt(zs);function St(S){h[S]!==!0&&(i.enable(S),h[S]=!0)}function Pt(S){h[S]!==!1&&(i.disable(S),h[S]=!1)}function Me(S,F){return f[S]!==F?(i.bindFramebuffer(S,F),f[S]=F,S===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=F),S===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=F),!0):!1}function Vt(S,F){let U=p,G=!1;if(S){U=d.get(F),U===void 0&&(U=[],d.set(F,U));let Y=S.textures;if(U.length!==Y.length||U[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,ct=Y.length;Z<ct;Z++)U[Z]=i.COLOR_ATTACHMENT0+Z;U.length=Y.length,G=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,G=!0);G&&i.drawBuffers(U)}function te(S){return y!==S?(i.useProgram(S),y=S,!0):!1}let Qt={[ks]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Qt[cf]=i.MIN,Qt[hf]=i.MAX;let rt={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Vh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(S,F,U,G,Y,Z,ct,et,J,gt){if(S===zs){m===!0&&(Pt(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),S!==af){if(S!==g||gt!==I){if((_!==ks||R!==ks)&&(i.blendEquation(i.FUNC_ADD),_=ks,R=ks),gt)switch(S){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",S);break}else switch(S){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",S);break}b=null,v=null,A=null,x=null,w.set(0,0,0),O=0,g=S,I=gt}return}Y=Y||F,Z=Z||U,ct=ct||G,(F!==_||Y!==R)&&(i.blendEquationSeparate(Qt[F],Qt[Y]),_=F,R=Y),(U!==b||G!==v||Z!==A||ct!==x)&&(i.blendFuncSeparate(rt[U],rt[G],rt[Z],rt[ct]),b=U,v=G,A=Z,x=ct),(et.equals(w)===!1||J!==O)&&(i.blendColor(et.r,et.g,et.b,J),w.copy(et),O=J),g=S,I=!1}function ft(S,F){S.side===He?Pt(i.CULL_FACE):St(i.CULL_FACE);let U=S.side===$e;F&&(U=!U),Tt(U),S.blending===Ur&&S.transparent===!1?mt(zs):mt(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),a.setFunc(S.depthFunc),a.setTest(S.depthTest),a.setMask(S.depthWrite),r.setMask(S.colorWrite);let G=S.stencilWrite;l.setTest(G),G&&(l.setMask(S.stencilWriteMask),l.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),l.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Ct(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(S){L!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),L=S)}function vt(S){S!==nf?(St(i.CULL_FACE),S!==D&&(S===zh?i.cullFace(i.BACK):S===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),D=S}function Kt(S){S!==k&&(V&&i.lineWidth(S),k=S)}function Ct(S,F,U){S?(St(i.POLYGON_OFFSET_FILL),(P!==F||H!==U)&&(P=F,H=U,a.getReversed()&&(F=-F,U=-U),i.polygonOffset(F,U))):Pt(i.POLYGON_OFFSET_FILL)}function ae(S){S?St(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function ee(S){S===void 0&&(S=i.TEXTURE0+$-1),it!==S&&(i.activeTexture(S),it=S)}function ce(S,F,U){U===void 0&&(it===null?U=i.TEXTURE0+$-1:U=it);let G=at[U];G===void 0&&(G={type:void 0,texture:void 0},at[U]=G),(G.type!==S||G.texture!==F)&&(it!==U&&(i.activeTexture(U),it=U),i.bindTexture(S,F||kt[S]),G.type=S,G.texture=F)}function z(){let S=at[it];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(S){Yt("WebGLState:",S)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(S){Yt("WebGLState:",S)}}function ye(){try{i.texSubImage2D(...arguments)}catch(S){Yt("WebGLState:",S)}}function _t(){try{i.texSubImage3D(...arguments)}catch(S){Yt("WebGLState:",S)}}function Se(){try{i.compressedTexSubImage2D(...arguments)}catch(S){Yt("WebGLState:",S)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(S){Yt("WebGLState:",S)}}function qt(){try{i.texStorage2D(...arguments)}catch(S){Yt("WebGLState:",S)}}function C(){try{i.texStorage3D(...arguments)}catch(S){Yt("WebGLState:",S)}}function M(){try{i.texImage2D(...arguments)}catch(S){Yt("WebGLState:",S)}}function W(){try{i.texImage3D(...arguments)}catch(S){Yt("WebGLState:",S)}}function ht(S){return u[S]!==void 0?u[S]:i.getParameter(S)}function st(S,F){u[S]!==F&&(i.pixelStorei(S,F),u[S]=F)}function dt(S){Q.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),Q.copy(S))}function pt(S){xt.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),xt.copy(S))}function tt(S,F){let U=o.get(F);U===void 0&&(U=new WeakMap,o.set(F,U));let G=U.get(S);G===void 0&&(G=i.getUniformBlockIndex(F,S.name),i.uniformBlockBinding(F,G,G),U.set(S,G))}function nt(S,F,U){let Y=o.get(F).get(S);c[Y]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,U),c[Y]=U)}function E(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,at={},f={},c={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,b=null,v=null,R=null,A=null,x=null,w=new It(0,0,0),O=0,I=!1,L=null,D=null,k=null,P=null,H=null,Q.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:St,disable:Pt,bindFramebuffer:Me,drawBuffers:Vt,useProgram:te,setBlending:mt,setMaterial:ft,setFlipSided:Tt,setCullFace:vt,setLineWidth:Kt,setPolygonOffset:Ct,setScissorTest:ae,activeTexture:ee,bindTexture:ce,unbindTexture:z,compressedTexImage2D:Ue,compressedTexImage3D:se,texImage2D:M,texImage3D:W,pixelStorei:st,getParameter:ht,updateUBOMapping:tt,uniformBlockBinding:nt,texStorage2D:qt,texStorage3D:C,texSubImage2D:ye,texSubImage3D:_t,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ht,scissor:dt,viewport:pt,reset:E}}function sv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new lt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return m?new OffscreenCanvas(C,M):ba("canvas")}function _(C,M,W){let ht=1,st=qt(C);if((st.width>W||st.height>W)&&(ht=W/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(ht*st.width),pt=Math.floor(ht*st.height);f===void 0&&(f=g(dt,pt));let tt=M?g(dt,pt):f;return tt.width=dt,tt.height=pt,tt.getContext("2d").drawImage(C,0,0,dt,pt),Wt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+pt+")."),tt}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function b(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,M,W,ht,st,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;ht&&(pt=t.get("EXT_texture_norm16"),pt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=M;if(M===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8),W===i.UNSIGNED_SHORT&&pt&&(tt=pt.R16_EXT),W===i.SHORT&&pt&&(tt=pt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),M===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8),W===i.UNSIGNED_SHORT&&pt&&(tt=pt.RG16_EXT),W===i.SHORT&&pt&&(tt=pt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&pt&&(tt=pt.RGB16_EXT),W===i.SHORT&&pt&&(tt=pt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),M===i.RGBA){let nt=dt?Sa:de.getTransfer(st);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=nt===xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pt&&(tt=pt.RGBA16_EXT),W===i.SHORT&&pt&&(tt=pt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,M){let W;return C?M===null||M===Jn||M===Gs?W=i.DEPTH24_STENCIL8:M===Bn?W=i.DEPTH32F_STENCIL8:M===Or&&(W=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jn||M===Gs?W=i.DEPTH_COMPONENT24:M===Bn?W=i.DEPTH_COMPONENT32F:M===Or&&(W=i.DEPTH_COMPONENT16),W}function w(C,M){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==fn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function O(C){let M=new WeakRef(C);n.get(C).__ref=M,p.add(M),y.register(C,M,M)}function I(C){let M=n.get(C).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function L(C){k(C.target)}function D(C){P(C.target)}function k(C){C.removeEventListener("dispose",L),I(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",D),I(C),ot(C)}function H(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):k(M))}p.clear(),u.clear()}function $(C){let M=n.get(C);if(M.__webglInit===void 0)return;let W=C.source,ht=d.get(W);if(ht){let st=ht[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&V(C),Object.keys(ht).length===0&&d.delete(W)}n.remove(C)}function V(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let W=C.source,ht=d.get(W);delete ht[M.__cacheKey],a.memory.textures--}function ot(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&k(W),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let dt=0;dt<M.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)i.deleteFramebuffer(M.__webglFramebuffer[st]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ht=C.textures;for(let st=0,dt=ht.length;st<dt;st++){let pt=n.get(ht[st]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(ht[st])}n.remove(C)}let K=0;function it(){K=0}function at(){return K}function At(C){K=C}function Ot(){let C=K;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function Q(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function xt(C,M){let W=n.get(C);if(C.isVideoTexture&&Se(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ht=C.image;if(ht===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(W,C,M);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function Rt(C,M){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ft(W,C,M);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function kt(C,M){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ft(W,C,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function St(C,M){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Tt(W,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Pt={[xr]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},Me={[Ye]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[Qa]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Vt={[If]:i.NEVER,[ou]:i.ALWAYS,[Pf]:i.LESS,[ru]:i.LEQUAL,[Lf]:i.EQUAL,[au]:i.GEQUAL,[Df]:i.GREATER,[Nf]:i.NOTEQUAL};function te(C,M){if(M.type===Bn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===fn||M.magFilter===Gl||M.magFilter===Qa||M.magFilter===Ui||M.minFilter===fn||M.minFilter===Gl||M.minFilter===Qa||M.minFilter===Ui)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Pt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Pt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Pt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Me[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ye||M.minFilter!==Qa&&M.minFilter!==Ui||M.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L),O(M));let ht=M.source,st=d.get(ht);st===void 0&&(st={},d.set(ht,st));let dt=Q(M);if(dt!==C.__cacheKey){st[dt]===void 0&&(st[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[dt].usedTimes++;let pt=st[C.__cacheKey];pt!==void 0&&(st[C.__cacheKey].usedTimes--,pt.usedTimes===0&&V(M)),C.__cacheKey=dt,C.__webglTexture=st[dt].texture}return W}function rt(C,M,W){return Math.floor(Math.floor(C/W)/M)}function mt(C,M,W,ht){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,ht,M.data);else{dt.sort((S,F)=>S.start-F.start);let pt=0;for(let S=1;S<dt.length;S++){let F=dt[pt],U=dt[S],G=F.start+F.count,Y=rt(U.start,M.width,4),Z=rt(F.start,M.width,4);U.start<=G+1&&Y===Z&&rt(U.start+U.count-1,M.width,4)===Y?F.count=Math.max(F.count,U.start+U.count-F.start):(++pt,dt[pt]=U)}dt.length=pt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),E=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let S=0,F=dt.length;S<F;S++){let U=dt[S],G=Math.floor(U.start/4),Y=Math.ceil(U.count/4),Z=G%M.width,ct=Math.floor(G/M.width),et=Y,J=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(i.TEXTURE_2D,0,Z,ct,et,J,W,ht,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,E)}}function ft(C,M,W){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);let st=Qt(C,M),dt=M.source;e.bindTexture(ht,C.__webglTexture,i.TEXTURE0+W);let pt=n.get(dt);if(dt.version!==pt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let J=de.getPrimaries(de.workingColorSpace),gt=M.colorSpace===Oi?null:de.getPrimaries(M.colorSpace),Ft=M.colorSpace===Oi||J===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let nt=_(M.image,!1,s.maxTextureSize);nt=Ht(M,nt);let E=r.convert(M.format,M.colorSpace),S=r.convert(M.type),F=A(M.internalFormat,E,S,M.normalized,M.colorSpace,M.isVideoTexture);te(ht,M);let U,G=M.mipmaps,Y=M.isVideoTexture!==!0,Z=pt.__version===void 0||st===!0,ct=dt.dataReady,et=w(M,nt);if(M.isDepthTexture)F=x(M.format===Fi,M.type),Z&&(Y?e.texStorage2D(i.TEXTURE_2D,1,F,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,E,S,null));else if(M.isDataTexture)if(G.length>0){Y&&Z&&e.texStorage2D(i.TEXTURE_2D,et,F,G[0].width,G[0].height);for(let J=0,gt=G.length;J<gt;J++)U=G[J],Y?ct&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,U.width,U.height,E,S,U.data):e.texImage2D(i.TEXTURE_2D,J,F,U.width,U.height,0,E,S,U.data);M.generateMipmaps=!1}else Y?(Z&&e.texStorage2D(i.TEXTURE_2D,et,F,nt.width,nt.height),ct&&mt(M,nt,E,S)):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,E,S,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Y&&Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,F,G[0].width,G[0].height,nt.depth);for(let J=0,gt=G.length;J<gt;J++)if(U=G[J],M.format!==Qn)if(E!==null)if(Y){if(ct)if(M.layerUpdates.size>0){let Ft=pu(U.width,U.height,M.format,M.type);for(let ut of M.layerUpdates){let ie=U.data.subarray(ut*Ft/U.data.BYTES_PER_ELEMENT,(ut+1)*Ft/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ut,U.width,U.height,1,E,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,U.width,U.height,nt.depth,E,U.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,F,U.width,U.height,nt.depth,0,U.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,U.width,U.height,nt.depth,E,S,U.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,F,U.width,U.height,nt.depth,0,E,S,U.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Y&&Z&&e.texStorage2D(i.TEXTURE_2D,et,F,G[0].width,G[0].height);for(let J=0,gt=G.length;J<gt;J++)U=G[J],M.format!==Qn?E!==null?Y?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,U.width,U.height,E,U.data):e.compressedTexImage2D(i.TEXTURE_2D,J,F,U.width,U.height,0,U.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?ct&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,U.width,U.height,E,S,U.data):e.texImage2D(i.TEXTURE_2D,J,F,U.width,U.height,0,E,S,U.data)}else if(M.isDataArrayTexture)if(Y){if(Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,F,nt.width,nt.height,nt.depth),ct)if(M.layerUpdates.size>0){let J=pu(nt.width,nt.height,M.format,M.type);for(let gt of M.layerUpdates){let Ft=nt.data.subarray(gt*J/nt.data.BYTES_PER_ELEMENT,(gt+1)*J/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,nt.width,nt.height,1,E,S,Ft)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,E,S,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,nt.width,nt.height,nt.depth,0,E,S,nt.data);else if(M.isData3DTexture)Y?(Z&&e.texStorage3D(i.TEXTURE_3D,et,F,nt.width,nt.height,nt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,E,S,nt.data)):e.texImage3D(i.TEXTURE_3D,0,F,nt.width,nt.height,nt.depth,0,E,S,nt.data);else if(M.isFramebufferTexture){if(Z)if(Y)e.texStorage2D(i.TEXTURE_2D,et,F,nt.width,nt.height);else{let J=nt.width,gt=nt.height;for(let Ft=0;Ft<et;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,F,J,gt,0,E,S,null),J>>=1,gt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),nt.parentNode!==J){J.appendChild(nt),u.add(M),J.onpaint=gt=>{let Ft=gt.changedElements;for(let ut of u)Ft.includes(ut.image)&&(ut.needsUpdate=!0)},J.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Ft=i.RGBA,ut=i.RGBA,ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ft,ut,ie,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(G.length>0){if(Y&&Z){let J=qt(G[0]);e.texStorage2D(i.TEXTURE_2D,et,F,J.width,J.height)}for(let J=0,gt=G.length;J<gt;J++)U=G[J],Y?ct&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,E,S,U):e.texImage2D(i.TEXTURE_2D,J,F,E,S,U);M.generateMipmaps=!1}else if(Y){if(Z){let J=qt(nt);e.texStorage2D(i.TEXTURE_2D,et,F,J.width,J.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,E,S,nt)}else e.texImage2D(i.TEXTURE_2D,0,F,E,S,nt);b(M)&&M.mipmapsAutoUpdate===!0&&v(ht),pt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Tt(C,M,W){if(M.image.length!==6)return;let ht=Qt(C,M),st=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let dt=n.get(st);if(st.version!==dt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let pt=de.getPrimaries(de.workingColorSpace),tt=M.colorSpace===Oi?null:de.getPrimaries(M.colorSpace),nt=M.colorSpace===Oi||pt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let E=M.isCompressedTexture||M.image[0].isCompressedTexture,S=M.image[0]&&M.image[0].isDataTexture,F=[];for(let ut=0;ut<6;ut++)!E&&!S?F[ut]=_(M.image[ut],!0,s.maxCubemapSize):F[ut]=S?M.image[ut].image:M.image[ut],F[ut]=Ht(M,F[ut]);let U=F[0],G=r.convert(M.format,M.colorSpace),Y=r.convert(M.type),Z=A(M.internalFormat,G,Y,M.normalized,M.colorSpace),ct=M.isVideoTexture!==!0,et=dt.__version===void 0||ht===!0,J=st.dataReady,gt=w(M,U);te(i.TEXTURE_CUBE_MAP,M);let Ft;if(M.isDepthTexture){if(Z=x(M.format===Fi,M.type),et)if(ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,U.width,U.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Z,U.width,U.height,0,G,Y,null)}else if(E){ct&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Z,U.width,U.height);for(let ut=0;ut<6;ut++){Ft=F[ut].mipmaps;for(let ie=0;ie<Ft.length;ie++){let be=Ft[ie];M.format!==Qn?G!==null?ct?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie,0,0,be.width,be.height,G,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie,Z,be.width,be.height,0,be.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie,0,0,be.width,be.height,G,Y,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie,Z,be.width,be.height,0,G,Y,be.data)}}}else{if(Ft=M.mipmaps,ct&&et){Ft.length>0&&gt++;let ut=qt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Z,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(S){ct?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,F[ut].width,F[ut].height,G,Y,F[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Z,F[ut].width,F[ut].height,0,G,Y,F[ut].data);for(let ie=0;ie<Ft.length;ie++){let Gn=Ft[ie].image[ut].image;ct?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie+1,0,0,Gn.width,Gn.height,G,Y,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie+1,Z,Gn.width,Gn.height,0,G,Y,Gn.data)}}else{ct?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,G,Y,F[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Z,G,Y,F[ut]);for(let ie=0;ie<Ft.length;ie++){let be=Ft[ie];ct?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie+1,0,0,G,Y,be.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ie+1,Z,G,Y,be.image[ut])}}}b(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=st.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function vt(C,M,W,ht,st,dt){let pt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),nt=A(W.internalFormat,pt,tt,W.normalized,W.colorSpace),E=n.get(M),S=n.get(W);if(S.__renderTarget=M,!E.__hasExternalTextures){let F=Math.max(1,M.width>>dt),U=Math.max(1,M.height>>dt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,nt,F,U,M.depth,0,pt,tt,null):e.texImage2D(st,dt,nt,F,U,0,pt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),_t(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,st,S.__webglTexture,0,ye(M)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,st,S.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let ht=M.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,dt=x(M.stencilBuffer,st),pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(M),dt,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(M),dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,dt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let ht=M.textures;for(let st=0;st<ht.length;st++){let dt=ht[st],pt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),nt=A(dt.internalFormat,pt,tt,dt.normalized,dt.colorSpace);_t(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(M),nt,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(M),nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(C,M,W){let ht=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(M.depthTexture);st.__renderTarget=M;let dt=ht?M.depthTexture.image[0]:M.depthTexture.image;(!st.__webglTexture||dt.width!==M.width||dt.height!==M.height)&&(dt.width=M.width,dt.height=M.height,M.depthTexture.needsUpdate=!0),ht?St(M.depthTexture,0):xt(M.depthTexture,0);let pt=st.__webglTexture,tt=ye(M),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,E=M.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Pi)_t(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,nt,pt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,E,nt,pt,0);else if(M.depthTexture.format===Fi)_t(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,nt,pt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,E,nt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){let st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=ht}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)Ct(M.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?Ct(M.__webglFramebuffer[0],C,0):Ct(M.__webglFramebuffer,C,0);else if(W){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=i.createRenderbuffer(),Kt(M.__webglDepthbuffer[ht],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Kt(M.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,M,W){let ht=n.get(C);M!==void 0&&vt(ht.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ae(C)}function ce(C){let M=C.texture,W=n.get(C),ht=n.get(M);C.addEventListener("dispose",D),O(C);let st=C.textures,dt=C.isWebGLCubeRenderTarget===!0,pt=st.length>1;if(pt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,a.memory.textures++),dt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let nt=0;nt<M.mipmaps.length;nt++)W.__webglFramebuffer[tt][nt]=i.createFramebuffer()}else W.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)W.__webglFramebuffer[tt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pt)for(let tt=0,nt=st.length;tt<nt;tt++){let E=n.get(st[tt]);E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_t(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let nt=st[tt];W.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let E=r.convert(nt.format,nt.colorSpace),S=r.convert(nt.type),F=A(nt.internalFormat,E,S,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),U=ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),te(i.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)vt(W.__webglFramebuffer[tt][nt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else vt(W.__webglFramebuffer[tt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let tt=0,nt=st.length;tt<nt;tt++){let E=st[tt],S=n.get(E),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,S.__webglTexture),te(F,E),vt(W.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0+tt,F,0),b(E)&&v(F)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ht.__webglTexture),te(tt,M),M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)vt(W.__webglFramebuffer[nt],C,M,i.COLOR_ATTACHMENT0,tt,nt);else vt(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,tt,0);b(M)?v(tt):M.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ae(C)}function z(C){let M=C.textures;for(let W=0,ht=M.length;W<ht;W++){let st=M[W];if(b(st)&&st.mipmapsAutoUpdate===!0){let dt=R(C),pt=n.get(st).__webglTexture;e.bindTexture(dt,pt),v(dt),e.unbindTexture()}}}let Ue=[];function se(C){if(C.samples>0){if(_t(C)===!1){let M=C.textures,W=C.width,ht=C.height,st=i.COLOR_BUFFER_BIT,dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),tt=M.length>1;if(tt)for(let E=0;E<M.length;E++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let E=0;E<M.length;E++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[E]);let S=n.get(M[E]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,st,i.NEAREST),c===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+E),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ue.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let E=0;E<M.length;E++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.RENDERBUFFER,pt.__webglColorRenderbuffer[E]);let S=n.get(M[E]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+E,i.TEXTURE_2D,S,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function _t(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ht(C,M){let W=C.colorSpace,ht=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Ma&&W!==Oi&&(de.getTransfer(W)===xe?(ht!==Qn||st!==bn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),M}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(o.width=C.naturalWidth||C.width,o.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(o.width=C.displayWidth,o.height=C.displayHeight):(o.width=C.width,o.height=C.height),o}this.allocateTextureUnit=Ot,this.resetTextureUnits=it,this.getTextureUnits=at,this.setTextureUnits=At,this.setTexture2D=xt,this.setTexture2DArray=Rt,this.setTexture3D=kt,this.setTextureCube=St,this.rebindTextures=ee,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=_t,this.dispose=H}function rv(i,t){function e(n,s=Oi){let r,a=de.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Qn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Jl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===so||n===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===ec)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Mc||n===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Ec||n===ro||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:av,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Ru,g={},_=e.getContextAttributes(),b=null,v=null,R=[],A=[],x=new lt,w=null,O=null,I=new nn;I.viewport=new we;let L=new nn;L.viewport=new we;let D=[I,L],k=new Ol,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let xt=R[Q];return xt===void 0&&(xt=new Sr,R[Q]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Q){let xt=R[Q];return xt===void 0&&(xt=new Sr,R[Q]=xt),xt.getGripSpace()},this.getHand=function(Q){let xt=R[Q];return xt===void 0&&(xt=new Sr,R[Q]=xt),xt.getHandSpace()};function $(Q){let xt=A.indexOf(Q.inputSource);if(xt===-1)return;let Rt=R[xt];Rt!==void 0&&(Rt.update(Q.inputSource,Q.frame,o||a),Rt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ot);for(let Q=0;Q<R.length;Q++){let xt=A[Q];xt!==null&&(A[Q]=null,R[Q].disconnect(xt))}P=null,H=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,v=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),O!==null){let Q=O.camera;Q.fov=O.fov,Q.zoom=O.zoom,Q.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(Q){o=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?Fi:Pi,kt=_.stencil?Gs:Jn);let Pt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new An(f.textureWidth,f.textureHeight,{format:Qn,type:bn,depthTexture:new Di(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new An(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(Q){for(let xt=0;xt<Q.removed.length;xt++){let Rt=Q.removed[xt],kt=A.indexOf(Rt);kt>=0&&(A[kt]=null,R[kt].disconnect(Rt))}for(let xt=0;xt<Q.added.length;xt++){let Rt=Q.added[xt],kt=A.indexOf(Rt);if(kt===-1){for(let Pt=0;Pt<R.length;Pt++)if(Pt>=A.length){A.push(Rt),kt=Pt;break}else if(A[Pt]===null){A[Pt]=Rt,kt=Pt;break}if(kt===-1)break}let St=R[kt];St&&St.connect(Rt)}}function K(Q,xt){xt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(xt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let xt=Q.near,Rt=Q.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),k.near=L.near=I.near=xt,k.far=L.far=I.far=Rt,(P!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,H=k.far),k.layers.mask=Q.layers.mask|6,I.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let kt=Q.parent,St=k.cameras;K(k,kt);for(let Pt=0;Pt<St.length;Pt++)K(St[Pt],kt);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&Q.isPerspectiveCamera&&(O={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,k,kt)};function it(Q,xt,Rt){Rt===null?Q.matrix.copy(xt.matrixWorld):(Q.matrix.copy(Rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(xt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(xt.projectionMatrix),Q.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ul*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Q){return g[Q]};let at=null;function At(Q,xt){if(h=xt.getViewerPose(o||a),p=xt,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let kt=!1;Rt.length!==k.cameras.length&&(k.cameras.length=0,kt=!0);for(let Vt=0;Vt<Rt.length;Vt++){let te=Rt[Vt],Qt=null;if(d!==null)Qt=d.getViewport(te);else{let mt=u.getViewSubImage(f,te);Qt=mt.viewport,Vt===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let rt=D[Vt];rt===void 0&&(rt=new nn,rt.layers.enable(Vt),rt.viewport=new we,D[Vt]=rt),rt.matrix.fromArray(te.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(te.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Vt===0&&(k.matrix.copy(rt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),kt===!0&&k.cameras.push(rt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Vt=u.getDepthInformation(Rt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<Rt.length;Vt++){let te=Rt[Vt].camera;if(te){let Qt=g[te];Qt||(Qt=new Da,g[te]=Qt);let rt=u.getCameraImage(te);Qt.sourceTexture=rt}}}}for(let Rt=0;Rt<R.length;Rt++){let kt=A[Rt],St=R[Rt];kt!==null&&St!==void 0&&St.update(kt,xt,o||a)}at&&at(Q,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Ot=new xp;Ot.setAnimationLoop(At),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}},lv=new le,Rp=new Jt;Rp.set(-1,0,0,0,1,0,0,0,1);function cv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,uu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?c(m,g,_,b):g.isSpriteMaterial?o(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},r={};function a(_,b){let v=b.program;n.uniformBlockBinding(_,v,s[_.id])}function l(_,b){let v=s[_.id];v===void 0&&(p(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(_,R);let A=t.render.frame;r[_.id]!==A&&(o(_),r[_.id]=A)}function c(_){let b=i.createBuffer(),v=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function o(_){let b=s[_.id],v=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,x=v.length;A<x;A++){let w=v[A];if(Array.isArray(w))for(let O=0,I=w.length;O<I;O++)h(w[O],A,O,R);else h(w,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,v,R){if(f(_,b,v,R)===!0){let A=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let O=0;O<x.length;O++){let I=x[O],L=y(I,!0);u(I,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function u(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function f(_,b,v,R){let A=_.value,x=b+"_"+v;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);let w=R[x],O=!1;for(let I=0;I<A.length;I++)d(A[I],w,I)===!0&&(O=!0);return O}return d(A,R,x)}function d(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let R=b[v];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let b=_.uniforms,v=0,R=16;for(let x=0,w=b.length;x<w;x++){let O=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,L=O.length;I<L;I++){let D=O[I],k=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(b[x])||Array.isArray(D.value),H=v;for(let V=0,ot=k.length;V<ot;V++){let K=k[V],it=y(K,P),at=v%R,At=at%it.boundary,Ot=at+At;v+=At,Ot!==0&&R-Ot<it.storage&&(v+=R-Ot),V===0&&(H=v),v+=it.storage}let $=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new $((v-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let A=v%R;return A>0&&(v+=R-A),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:g}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function dv(){return ui===null&&(ui=new Ia(uv,16,16,cs,jn),ui.name="DFG_LUT",ui.minFilter=fn,ui.magFilter=fn,ui.wrapS=ri,ui.wrapT=ri,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var zr=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=d,m=new Set([Zl,$l,Yl]),g=new Set([bn,Jn,Or,Gs,Wl,Xl]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,A=null,x=[],w=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,D=null,k=null,P=null,H=null;this._outputColorSpace=Le;let $=0,V=0,ot=null,K=-1,it=null,at=new we,At=new we,Ot=null,Q=new It(0),xt=0,Rt=e.width,kt=e.height,St=1,Pt=null,Me=null,Vt=new we(0,0,Rt,kt),te=new we(0,0,Rt,kt),Qt=!1,rt=new ts,mt=new ml,ft=!1,Tt=!1,vt=new le,Kt=new N,Ct=new we,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ce(){return ot===null?St:1}let z=n;function Ue(T,B){return e.getContext(T,B)}let se,ye,_t,Se,Ht,qt,C,M,W,ht,st,dt,pt,tt,nt,E,S,F,U,G,Y,Z,ct;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),z===null){let B="webgl2";if(z=Ue(B,T),z===null)throw Ue(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Yt("WebGLRenderer: "+T.message),T}function et(){se=new bx(z),se.init(),Y=new rv(z,se),ye=new dx(z,se,t,Y),_t=new iv(z,se),ye.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),k=z.createFramebuffer(),P=z.createFramebuffer(),H=z.createFramebuffer(),Se=new wx(z),Ht=new Vy,qt=new sv(z,se,_t,Ht,ye,Y,Se),C=new Sx(I),M=new Rg(z),Z=new hx(z,M),W=new Ex(z,M,Se,Z),ht=new Rx(z,W,M,Z,Se),F=new Ax(z,ye,qt),nt=new fx(Ht),st=new Gy(I,C,se,ye,Z,nt),dt=new cv(I,Ht),pt=new Xy,tt=new Jy(se),S=new cx(I,C,_t,ht,p,c),E=new nv(I,ht,ye),ct=new hv(z,Se,ye,_t),U=new ux(z,se,Se),G=new Tx(z,se,Se),Se.programs=st.programs,I.capabilities=ye,I.extensions=se,I.properties=Ht,I.renderLists=pt,I.shadowMap=E,I.state=_t,I.info=Se}y!==bn&&(O=new Ix(y,e.width,e.height,l,s,r));let J=new Cu(I,z);this.xr=J,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(T){T!==void 0&&(St=T,this.setSize(Rt,kt,!1))},this.getSize=function(T){return T.set(Rt,kt)},this.setSize=function(T,B,j=!0){if(J.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,kt=B,e.width=Math.floor(T*St),e.height=Math.floor(B*St),j===!0&&(e.style.width=T+"px",e.style.height=B+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Rt*St,kt*St).floor()},this.setDrawingBufferSize=function(T,B,j){Rt=T,kt=B,St=j,e.width=Math.floor(T*j),e.height=Math.floor(B*j),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(y===bn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,B,j,X){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,B,j,X),_t.viewport(at.copy(Vt).multiplyScalar(ce()).round())},this.getScissor=function(T){return T.copy(te)},this.setScissor=function(T,B,j,X){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,B,j,X),_t.scissor(At.copy(te).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){_t.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){Pt=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(S.getClearColor())},this.setClearColor=function(){S.setClearColor(...arguments)},this.getClearAlpha=function(){return S.getClearAlpha()},this.setClearAlpha=function(){S.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,j=!0){let X=0;if(T){let q=!1;if(ot!==null){let Mt=ot.texture.format;q=m.has(Mt)}if(q){let Mt=ot.texture.type,Lt=g.has(Mt),yt=S.getClearColor(),Et=S.getClearAlpha(),Bt=yt.r,jt=yt.g,he=yt.b;Lt?(_[0]=Bt,_[1]=jt,_[2]=he,_[3]=Et,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=Bt,b[1]=jt,b[2]=he,b[3]=Et,z.clearBufferiv(z.COLOR,0,b))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),S.dispose(),pt.dispose(),tt.dispose(),qt.dispose(),Ht.dispose(),C.dispose(),ht.dispose(),W.dispose(),Z.dispose(),ct.dispose(),st.dispose(),J.dispose(),J.removeEventListener("sessionstart",na),J.removeEventListener("sessionend",ia),Vn.stop()};function gt(T){T.preventDefault(),Ea("WebGLRenderer: Context Lost."),L=!0}function Ft(){Ea("WebGLRenderer: Context Restored."),L=!1;let T=Se.autoReset,B=E.enabled,j=E.autoUpdate,X=E.needsUpdate,q=E.type;et(),Se.autoReset=T,E.enabled=B,E.autoUpdate=j,E.needsUpdate=X,E.type=q}function ut(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){let B=T.target;B.removeEventListener("dispose",ie),be(B)}function be(T){Gn(T),Ht.remove(T)}function Gn(T){let B=Ht.get(T).programs;B!==void 0&&(B.forEach(function(j){st.releaseProgram(j)}),T.isShaderMaterial&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,j,X,q,Mt){B===null&&(B=ae);let Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=dm(T,B,j,X,q);_t.setMaterial(X,Lt);let Et=j.index,Bt=1;if(X.wireframe===!0){if(Et=W.getWireframeAttribute(j),Et===void 0)return;Bt=2}let jt=j.drawRange,he=j.attributes.position,Dt=jt.start*Bt,ue=(jt.start+jt.count)*Bt;Mt!==null&&(Dt=Math.max(Dt,Mt.start*Bt),ue=Math.min(ue,(Mt.start+Mt.count)*Bt)),Et!==null?(Dt=Math.max(Dt,0),ue=Math.min(ue,Et.count)):he!=null&&(Dt=Math.max(Dt,0),ue=Math.min(ue,he.count));let ze=ue-Dt;if(ze<0||ze===1/0)return;Z.setup(q,X,yt,j,Et);let Te,Ee=U;if(Et!==null&&(Te=M.get(Et),Ee=G,Ee.setIndex(Te)),q.isMesh)X.wireframe===!0?(_t.setLineWidth(X.wireframeLinewidth*ce()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if(q.isLine){let je=X.linewidth;je===void 0&&(je=1),_t.setLineWidth(je*ce()),q.isLineSegments?Ee.setMode(z.LINES):q.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else q.isPoints?Ee.setMode(z.POINTS):q.isSprite&&Ee.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let je=q._multiDrawStarts,Nt=q._multiDrawCounts,un=q._multiDrawCount,ge=Et?M.get(Et).bytesPerElement:1,Ms=Ht.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<un;Qe++)Ms.setValue(z,"_gl_DrawID",Qe),Ee.render(je[Qe]/ge,Nt[Qe])}else if(q.isInstancedMesh)Ee.renderInstances(Dt,ze,q.count);else if(j.isInstancedBufferGeometry){let je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Nt=Math.min(j.instanceCount,je);Ee.renderInstances(Dt,ze,Nt)}else Ee.render(Dt,ze)};function ea(T,B,j,X){D!==null&&T.isNodeMaterial&&D.setObject(X,T),ft===!0&&nt.setState(T,j,!1),T.transparent===!0&&T.side===He&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,qi(T,B,X),T.side=ls,T.needsUpdate=!0,qi(T,B,X),T.side=He):qi(T,B,X)}this.compile=function(T,B,j=null){j===null&&(j=T),D!==null&&D.renderStart(T,B,j),A=tt.get(j),A.init(B),w.push(A),j.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),T!==j&&T.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),Tt=this.localClippingEnabled,ft=nt.init(this.clippingPlanes,Tt),ft===!0&&nt.setGlobalState(this.clippingPlanes,B),D!==null&&E.render(A.state.shadowsArray,j,B);let X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){let yt=Mt[Lt];ea(yt,j,B,q),X.add(yt)}else ea(Mt,j,B,q),X.add(Mt)}),A=w.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(T,B,j=null){let X=this.compile(T,B,j);return new Promise(q=>{function Mt(){if(X.forEach(function(Lt){let Et=Ht.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&X.delete(Lt)}),X.size===0){q(T);return}setTimeout(Mt,10)}se.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Js=null;function th(T){Js&&Js(T)}function na(){Vn.stop()}function ia(){Vn.start()}let Vn=new xp;Vn.setAnimationLoop(th),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(T){Js=T,J.setAnimationLoop(T),T===null?Vn.stop():Vn.start()},J.addEventListener("sessionstart",na),J.addEventListener("sessionend",ia),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,B);let j=J.enabled===!0&&J.isPresenting===!0,X=O!==null&&(ot===null||j)&&O.begin(I,ot);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,B,ot),A=tt.get(T,w.length),A.init(B),A.state.textureUnits=qt.getTextureUnits(),w.push(A),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?mt.setFromArrayCamera(B):rt.setFromProjectionMatrix(vt,Nn,B.reversedDepth),Tt=this.localClippingEnabled,ft=nt.init(this.clippingPlanes,Tt),R=pt.get(T,x.length),R.init(),x.push(R),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let Lt=I.xr.getDepthSensingMesh();Lt!==null&&Xi(Lt,B,-1/0,I.sortObjects)}Xi(T,B,0,I.sortObjects),R.finish(),D!==null&&D.updateLights(A.state.lightsArray),I.sortObjects===!0&&R.sort(Pt,Me),ee=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ee&&S.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),ft===!0&&nt.beginShadows();let q=A.state.shadowsArray;if(E.render(q,T,B),ft===!0&&nt.endShadows(),(X&&O.hasRenderPass())===!1){let Lt=R.opaque,yt=R.transmissive;if(A.setupLights(),B.isArrayCamera){let Et=B.cameras;if(yt.length>0)for(let Bt=0,jt=Et.length;Bt<jt;Bt++){let he=Et[Bt];Fe(Lt,yt,T,he)}ee&&S.render(T);for(let Bt=0,jt=Et.length;Bt<jt;Bt++){let he=Et[Bt];sa(R,T,he,he.viewport)}}else yt.length>0&&Fe(Lt,yt,T,B),ee&&S.render(T),sa(R,T,B)}ot!==null&&V===0&&(qt.updateMultisampleRenderTarget(ot),qt.updateRenderTargetMipmap(ot)),X&&O.end(I),T.isScene===!0&&T.onAfterRender(I,T,B),Z.resetDefaultState(),K=-1,it=null,w.pop(),w.length>0?(A=w[w.length-1],qt.setTextureUnits(A.state.textureUnits),ft===!0&&nt.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,D!==null&&D.renderEnd()};function Xi(T,B,j,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Lt=B.isArrayCamera?mt:rt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){X&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let yt=ht.update(T),Et=T.material;Et.visible&&R.push(T,yt,Et,j,Ct.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=B.isArrayCamera?mt:rt;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let yt=ht.update(T),Et=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ct.copy(yt.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Et)){let Bt=yt.groups;for(let jt=0,he=Bt.length;jt<he;jt++){let Dt=Bt[jt],ue=Et[Dt.materialIndex];ue&&ue.visible&&R.push(T,yt,ue,j,Ct.z,Dt,B)}}else Et.visible&&R.push(T,yt,Et,j,Ct.z,null,B)}}}let Mt=T.children;for(let Lt=0,yt=Mt.length;Lt<yt;Lt++)Xi(Mt[Lt],B,j,X)}function sa(T,B,j,X){let{opaque:q,transmissive:Mt,transparent:Lt}=T;A.setupLightsView(j),ft===!0&&nt.setGlobalState(I.clippingPlanes,j),X&&_t.viewport(at.copy(X)),q.length>0&&Oe(q,B,j),Mt.length>0&&Oe(Mt,B,j),Lt.length>0&&Oe(Lt,B,j),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Fe(T,B,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let Dt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new An(1,1,{generateMipmaps:!0,type:Dt?jn:bn,minFilter:Ui,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Mt=A.state.transmissionRenderTarget[X.id],Lt=X.viewport||at;Mt.setSize(Lt.z*I.transmissionResolutionScale,Lt.w*I.transmissionResolutionScale);let yt=I.getRenderTarget(),Et=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor(Q),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),ee&&S.render(j);let jt=I.toneMapping;I.toneMapping=hi;let he=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),A.setupLightsView(X),ft===!0&&nt.setGlobalState(I.clippingPlanes,X),Oe(T,j,X),qt.updateMultisampleRenderTarget(Mt),qt.updateRenderTargetMipmap(Mt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ue=0,ze=B.length;ue<ze;ue++){let Te=B[ue],{object:Ee,geometry:je,material:Nt,group:un}=Te;if(Nt.side===He&&Ee.layers.test(X.layers)){let ge=Nt.side;Nt.side=$e,Nt.needsUpdate=!0,ra(Ee,j,X,je,Nt,un),Nt.side=ge,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(qt.updateMultisampleRenderTarget(Mt),qt.updateRenderTargetMipmap(Mt))}I.setRenderTarget(yt,Et,Bt),I.setClearColor(Q,xt),he!==void 0&&(X.viewport=he),I.toneMapping=jt}function Oe(T,B,j){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Mt=T.length;q<Mt;q++){let Lt=T[q],{object:yt,geometry:Et,group:Bt}=Lt,jt=Lt.material;jt.allowOverride===!0&&X!==null&&(jt=X),yt.layers.test(j.layers)&&ra(yt,B,j,Et,jt,Bt)}}function ra(T,B,j,X,q,Mt){D!==null&&q.isNodeMaterial&&D.setObject(T,q),T.onBeforeRender(I,B,j,X,q,Mt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(I,B,j,X,T,Mt),q.transparent===!0&&q.side===He&&q.forceSinglePass===!1?(q.side=$e,q.needsUpdate=!0,I.renderBufferDirect(j,B,X,q,T,Mt),q.side=ls,q.needsUpdate=!0,I.renderBufferDirect(j,B,X,q,T,Mt),q.side=He):I.renderBufferDirect(j,B,X,q,T,Mt),T.onAfterRender(I,B,j,X,q,Mt)}function aa(T){let B=0;for(let j of T)j.texture!==null&&B++;return B}function qi(T,B,j){B.isScene!==!0&&(B=ae);let X=Ht.get(T),q=A.state.lights,Mt=A.state.shadowsArray,Lt=q.state.version,yt=st.getParameters(T,q.state,Mt,B,j,A.state.lightProbeGridArray),Et=st.getProgramCacheKey(yt),Bt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,jt),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",ie),Bt=new Map,X.programs=Bt,X.programVariants=new Map);let he=Bt.get(Et);if(he!==void 0){if(X.currentProgram===he&&X.lightsStateVersion===Lt)return fd(T,yt),he}else yt.uniforms=st.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,j,yt),T.onBeforeCompile(yt,I),he=st.acquireProgram(yt,Et),Bt.set(Et,he),X.uniforms=yt.uniforms;let Dt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=nt.uniform),fd(T,yt),X.needsLights=pm(T),X.lightsStateVersion=Lt,X.needsLights&&(Dt.ambientLightColor.value=q.state.ambient,Dt.lightProbe.value=q.state.probe,Dt.sunLights.value=q.state.sun,Dt.sunLightShadows.value=q.state.sunShadow,Dt.directionalLights.value=q.state.directional,Dt.directionalLightShadows.value=q.state.directionalShadow,Dt.spotLights.value=q.state.spot,Dt.spotLightShadows.value=q.state.spotShadow,Dt.rectAreaLights.value=q.state.rectArea,Dt.ltc_1.value=q.state.rectAreaLTC1,Dt.ltc_2.value=q.state.rectAreaLTC2,Dt.pointLights.value=q.state.point,Dt.pointLightShadows.value=q.state.pointShadow,Dt.hemisphereLights.value=q.state.hemi,Dt.sunShadowMatrix.value=q.state.sunShadowMatrix,Dt.sunShadowCascade.value=q.state.sunShadowCascade,Dt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Dt.spotLightMatrix.value=q.state.spotLightMatrix,Dt.spotLightMap.value=q.state.spotLightMap,Dt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=aa(A.state.lightProbeGridArray),X.currentProgram=he,X.uniformsList=null,he}function um(T,B,j,X,q){let Mt=Ht.get(T),Lt=Mt.currentProgram.id+","+X+","+q,yt=Mt.programVariants.get(Lt);return yt===void 0?(yt=qi(T,B,j),Mt.programVariants.set(Lt,yt)):(Mt.currentProgram=yt,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=q),yt}function dd(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function fd(T,B){let j=Ht.get(T);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function dm(T,B,j,X,q){B.isScene!==!0&&(B=ae),qt.resetTextureUnits();let Mt=B.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,yt=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:de.workingColorSpace,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Bt=C.get(X.envMap||Lt,Et),jt=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,he=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,ze=!!j.morphAttributes.color,Te=hi;X.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Te=I.toneMapping);let Ee=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,je=Ee!==void 0?Ee.length:0,Nt=Ht.get(X),un=A.state.lights;if(ft===!0&&(Tt===!0||T!==it)){let Pe=T===it&&X.id===K;nt.setState(X,T,Pe)}let ge=!1,Ms=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==un.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Bt||X.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==he||Nt.morphTargets!==Dt||Nt.morphNormals!==ue||Nt.morphColors!==ze||Nt.morphTargetsCount!==je||Nt.numLightProbeGrids!==aa(A.state.lightProbeGridArray)?ge=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==Te)&&(Ms=!0):(ge=!0,Nt.__version=X.version);let Qe=Nt.currentProgram;(ge===!0||Ms===!0)&&(Qe=Ms===!0?um(X,B,q,yt,Te):qi(X,B,q),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Qe,Nt));let yo=!1,Yi=!1,Ss=!1,pe=Qe.getUniforms(),Ke=Nt.uniforms;if(_t.useProgram(Qe.program)&&(yo=!0,Yi=!0,Ss=!0),X.id!==K&&(K=X.id,Yi=!0),yo||it!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",T.projectionMatrix),pe.setValue(z,"viewMatrix",T.matrixWorldInverse);let Xe=pe.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,Kt.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),it!==T&&(it=T,Yi=!0,Ss=!0)}if(Nt.needsLights&&(un.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",un.state.sunShadowMap,qt),un.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",un.state.directionalShadowMap,qt),un.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",un.state.spotShadowMap,qt),un.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",un.state.pointShadowMap,qt)),q.isSkinnedMesh){pe.setOptional(z,q,"bindMatrix"),pe.setOptional(z,q,"bindMatrixInverse");let Pe=q.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(z,"boneTexture",Pe.boneTexture,qt))}q.isBatchedMesh&&(pe.setOptional(z,q,"batchingTexture"),pe.setValue(z,"batchingTexture",q._matricesTexture,qt),pe.setOptional(z,q,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",q._indirectTexture,qt),pe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",q._colorsTexture,qt));let Wn=j.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&F.update(q,j,Qe),(Yi||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,pe.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=dv()),Yi){if(pe.setValue(z,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&fm(Ke,Ss),Mt&&X.fog===!0&&dt.refreshFogUniforms(Ke,Mt),dt.refreshMaterialUniforms(Ke,X,St,kt,A.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Pe=v,Xe=0;for(let Ei of A.state.lightProbeGridArray)Ei.texture!==null&&(Pe.textures[Xe]=Ei.texture,Pe.min[Xe]=Ei.boundingBox.min,Pe.max[Xe]=Ei.boundingBox.max,Pe.resolution[Xe]=Ei.resolution,Xe++);for(let Ei in Pe)Pe[Ei].length=Xe;Ke.probesSH.value=Pe.textures,Ke.probesMin.value=Pe.min,Ke.probesMax.value=Pe.max,Ke.probesResolution.value=Pe.resolution}Br.upload(z,dd(Nt),Ke,qt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Br.upload(z,dd(Nt),Ke,qt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(z,"center",q.center),pe.setValue(z,"modelViewMatrix",q.modelViewMatrix),pe.setValue(z,"normalMatrix",q.normalMatrix),pe.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Pe=X.uniformsGroups;for(let Xe=0,Ei=Pe.length;Xe<Ei;Xe++){let md=Pe[Xe];ct.update(md,Qe),ct.bind(md,Qe)}}return Qe}function fm(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function pm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(T,B,j){let X=Ht.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=B,Ht.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let j=Ht.get(T);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,j=0){ot=T,$=B,V=j;let X=null,q=!1,Mt=!1;if(T){let yt=Ht.get(T);if(yt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,yt.__webglFramebuffer),at.copy(T.viewport),At.copy(T.scissor),Ot=T.scissorTest,_t.viewport(at),_t.scissor(At),_t.setScissorTest(Ot),K=-1;return}else if(yt.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(yt.__hasExternalTextures)qt.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&Ht.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}let Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Mt=!0);let Bt=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?X=Bt[B][j]:X=Bt[B],q=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?X=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?X=Bt[j]:X=Bt,at.copy(T.viewport),At.copy(T.scissor),Ot=T.scissorTest}else at.copy(Vt).multiplyScalar(St).floor(),At.copy(te).multiplyScalar(St).floor(),Ot=Qt;if(j!==0&&(X=k),_t.bindFramebuffer(z.FRAMEBUFFER,X)&&_t.drawBuffers(T,X),_t.viewport(at),_t.scissor(At),_t.setScissorTest(Ot),q){let yt=Ht.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,j)}else if(Mt){let yt=B;for(let Et=0;Et<T.textures.length;Et++){let Bt=Ht.get(T.textures[Et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Et,Bt.__webglTexture,j,yt)}}else if(T!==null&&j!==0){let yt=Ht.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,j)}K=-1};function pd(T){let B=Ht.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=ye.textureFormatReadable(T.format),B.__typeReadable=ye.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,j,X,q,Mt,Lt,yt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt],Array.isArray(Et)&&(Et=Et[0])),Et){_t.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Bt=T.textures[yt],jt=Bt.format,he=Bt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let Dt=pd(Bt);if(Dt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&j>=0&&j<=T.height-q&&z.readPixels(B,j,X,q,Y.convert(jt),Y.convert(he),Mt)}finally{let Bt=ot!==null?Ht.get(ot).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,B,j,X,q,Mt,Lt,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt],Array.isArray(Et)&&(Et=Et[0])),Et)if(B>=0&&B<=T.width-X&&j>=0&&j<=T.height-q){_t.bindFramebuffer(z.FRAMEBUFFER,Et);let Bt=T.textures[yt],jt=Bt.format,he=Bt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let Dt=pd(Bt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(B,j,X,q,Y.convert(jt),Y.convert(he),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ze=ot!==null?Ht.get(ot).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,ze);let Te=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Of(z,Te,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ue),z.deleteSync(Te),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,j=0){let X=Math.pow(2,-j),q=Math.floor(T.image.width*X),Mt=Math.floor(T.image.height*X),Lt=B!==null?B.x:0,yt=B!==null?B.y:0;qt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Lt,yt,q,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(T,B,j=null,X=null,q=0,Mt=0){let Lt,yt,Et,Bt,jt,he,Dt,ue,ze,Te=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(j!==null)Lt=j.max.x-j.min.x,yt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,Bt=j.min.x,jt=j.min.y,he=j.isBox3?j.min.z:0;else{let pe=Math.pow(2,-q);Lt=Math.floor(Te.width*pe),yt=Math.floor(Te.height*pe),T.isDataArrayTexture?Et=Te.depth:T.isData3DTexture?Et=Math.floor(Te.depth*pe):Et=1,Bt=0,jt=0,he=0}X!==null?(Dt=X.x,ue=X.y,ze=X.z):(Dt=0,ue=0,ze=0);let Ee=Y.convert(B.format),je=Y.convert(B.type),Nt;B.isData3DTexture?(qt.setTexture3D(B,0),Nt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qt.setTexture2DArray(B,0),Nt=z.TEXTURE_2D_ARRAY):(qt.setTexture2D(B,0),Nt=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let un=_t.getParameter(z.UNPACK_ROW_LENGTH),ge=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),Ms=_t.getParameter(z.UNPACK_SKIP_PIXELS),Qe=_t.getParameter(z.UNPACK_SKIP_ROWS),yo=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Te.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),_t.pixelStorei(z.UNPACK_SKIP_ROWS,jt),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,he);let Yi=T.isDataArrayTexture||T.isData3DTexture,Ss=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let pe=Ht.get(T),Ke=Ht.get(B),Wn=Ht.get(pe.__renderTarget),Pe=Ht.get(Ke.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Xe=0;Xe<Et;Xe++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,q,he+Xe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(B).__webglTexture,Mt,ze+Xe)),z.blitFramebuffer(Bt,jt,Bt+Lt,jt+yt,Dt,ue,Dt+Lt,ue+yt,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Ht.has(T)){let pe=Ht.get(T),Ke=Ht.get(B);_t.bindFramebuffer(z.READ_FRAMEBUFFER,P),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Wn=0;Wn<Et;Wn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.__webglTexture,q,he+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,q),Ss?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.__webglTexture,Mt,ze+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ke.__webglTexture,Mt),q!==0?z.blitFramebuffer(Bt,jt,Bt+Lt,jt+yt,Dt,ue,Dt+Lt,ue+yt,z.COLOR_BUFFER_BIT,z.NEAREST):Ss?z.copyTexSubImage3D(Nt,Mt,Dt,ue,ze+Wn,Bt,jt,Lt,yt):z.copyTexSubImage2D(Nt,Mt,Dt,ue,Bt,jt,Lt,yt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ss?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Nt,Mt,Dt,ue,ze,Lt,yt,Et,Ee,je,Te.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,Mt,Dt,ue,ze,Lt,yt,Et,Ee,Te.data):z.texSubImage3D(Nt,Mt,Dt,ue,ze,Lt,yt,Et,Ee,je,Te):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,Dt,ue,Lt,yt,Ee,je,Te.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,Dt,ue,Te.width,Te.height,Ee,Te.data):z.texSubImage2D(z.TEXTURE_2D,Mt,Dt,ue,Lt,yt,Ee,je,Te);_t.pixelStorei(z.UNPACK_ROW_LENGTH,un),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ge),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Ms),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,yo),Mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),_t.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){$=0,V=0,ot=null,_t.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var fv={Box3:Mn,BoxGeometry:Cn,BufferAttribute:Be,BufferGeometry:fe,CanvasTexture:Rn,CapsuleGeometry:Ps,CatmullRomCurve3:ns,CircleGeometry:es,Color:It,ConeGeometry:ci,CylinderGeometry:Ae,DoubleSide:He,EdgesGeometry:Ua,ExtrudeGeometry:Ds,Float32BufferAttribute:Gt,Group:Ne,IcosahedronGeometry:is,InstancedMesh:Fn,LatheGeometry:Xa,LineBasicMaterial:Kn,LineSegments:Li,Matrix4:le,Mesh:Ut,MeshBasicMaterial:mn,MeshStandardMaterial:me,Object3D:Ce,OctahedronGeometry:qa,PlaneGeometry:Sn,Quaternion:vn,RingGeometry:Ns,SRGBColorSpace:Le,Shape:On,SphereGeometry:sn,TorusGeometry:Ni,TubeGeometry:Fs,Vector2:lt,Vector3:N};function Ip(i,t){let e=null,n=window.SYLA&&SYLA.key&&SYLA.key();return n&&import(new URL("../site/trofei3d.js",import.meta.url).href).then(r=>{e=r.stand(fv,n),e&&(i.add(e.g),window.__leg=n)}).catch(()=>{}),(s,r)=>{e&&(t(e.g,r,s),e.tick(s))}}var gn=i=>i.trim().split(/\s*[|\n]\s*/),Pp={2:{1:gn("\u043A\u0456\u0442|\u0441\u043E\u043C|\u0440\u0430\u043A|\u043B\u0456\u0441|\u043C\u0430\u043A|\u043E\u043A\u043E|\u0434\u0443\u0431|\u0441\u0430\u0434|\u043B\u0443\u043A|\u0441\u0456\u043A|\u0434\u0456\u043C|\u043D\u0456\u0441|\u0440\u043E\u0442|\u0441\u043E\u043D|\u0434\u0438\u043C|\u043C\u0435\u0434|\u0441\u0438\u0440|\u043B\u0435\u0432|\u043A\u0438\u0442|\u043B\u0438\u043D|\u0440\u0443\u043A\u0430|\u043D\u043E\u0433\u0430|\u043C\u0430\u043C\u0430|\u0442\u0430\u0442\u043E|\u0432\u043E\u0434\u0430|\u043B\u0456\u0442\u043E|\u043D\u0435\u0431\u043E|\u0441\u043E\u0432\u0430|\u0433\u043E\u0440\u0430|\u0437\u0438\u043C\u0430|\u0440\u0438\u0431\u0430|\u0432\u0443\u0434\u043A\u0430|\u0447\u043E\u0432\u0435\u043D|\u0440\u0430\u043D\u043E\u043A|\u0441\u043E\u043D\u0446\u0435|\u043C\u0456\u0441\u0442\u043E|\u043F\u0430\u0440\u043A|\u043F\u0435\u0440\u043E|\u0440\u043E\u0441\u0430|\u0436\u0430\u0431\u0430|\u043A\u043E\u0437\u0430|\u043B\u0438\u0441|\u0437\u0443\u0431|\u0441\u0442\u0456\u043B|\u043A\u043B\u0430\u0441|\u0443\u0440\u043E\u043A|\u043F\u0435\u043D\u0430\u043B|\u043B\u0438\u043C\u043E\u043D|\u0445\u043C\u0430\u0440\u0430|\u0432\u0435\u0441\u043D\u0430|\u043F\u0456\u0441\u043E\u043A|\u043E\u0437\u0435\u0440\u043E|\u043A\u0430\u0447\u043A\u0430|\u0445\u0432\u0438\u043B\u044F|\u043A\u0443\u0449|\u0432\u0456\u0442\u0435\u0440|\u043D\u0438\u0442\u043A\u0430|\u0441\u043B\u043E\u043D|\u0442\u0438\u0433\u0440|\u0432\u0435\u0434\u043C\u0456\u0434\u044C"),3:gn("\u0441\u0438\u043D\u0454 \u043D\u0435\u0431\u043E|\u0442\u0438\u0445\u0438\u0439 \u0440\u0430\u043D\u043E\u043A|\u043C\u043E\u043A\u0440\u0438\u0439 \u043F\u0456\u0441\u043E\u043A|\u043C\u0430\u043B\u0438\u0439 \u043E\u043A\u0443\u043D\u044C|\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F|\u0441\u0442\u0430\u0440\u0438\u0439 \u0434\u0443\u0431|\u0442\u0435\u043F\u043B\u0438\u0439 \u0432\u0456\u0442\u0435\u0440|\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430|\u0441\u043E\u043D\u043D\u0435 \u043E\u0437\u0435\u0440\u043E|\u0431\u0456\u043B\u0438\u0439 \u043B\u0435\u043B\u0435\u043A\u0430|\u0441\u043C\u0430\u0447\u043D\u0438\u0439 \u043F\u0438\u0440\u0456\u0433|\u0441\u0456\u0440\u0438\u0439 \u043A\u0456\u0442|\u0436\u043E\u0432\u0442\u0438\u0439 \u043B\u0438\u0441\u0442|\u0437\u0435\u043B\u0435\u043D\u0430 \u0436\u0430\u0431\u0430|\u0442\u0435\u043C\u043D\u0430 \u0445\u043C\u0430\u0440\u0430|\u0431\u0456\u043B\u0430 \u0445\u0432\u0438\u043B\u044F|\u043D\u043E\u0432\u0438\u0439 \u0447\u043E\u0432\u0435\u043D|\u0434\u043E\u0431\u0440\u0430 \u043C\u0430\u043C\u0430|\u0440\u0430\u043D\u043D\u044F \u0440\u043E\u0441\u0430|\u0441\u0438\u043D\u044F \u0440\u0456\u0447\u043A\u0430|\u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u0438\u0442|\u043C\u0430\u043B\u0430 \u0440\u0438\u0431\u043A\u0430|\u0442\u0435\u043F\u043B\u0438\u0439 \u0434\u043E\u0449|\u0448\u0432\u0438\u0434\u043A\u0438\u0439 \u0437\u0430\u0454\u0446\u044C"),5:gn("\u043C\u0430\u043C\u0430 \u0432\u0430\u0440\u0438\u0442\u044C \u044E\u0448\u043A\u0443|\u0442\u0430\u0442\u043E \u043D\u0435\u0441\u0435 \u0432\u0443\u0434\u043A\u0443|\u043A\u0456\u0442 \u0441\u043F\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456|\u0436\u0430\u0431\u0430 \u0441\u0438\u0434\u0438\u0442\u044C \u043D\u0430 \u043B\u0438\u0441\u0442\u0456|\u043A\u0430\u0447\u043A\u0430 \u043F\u043B\u0438\u0432\u0435 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430|\u0441\u043E\u043D\u0446\u0435 \u0433\u0440\u0456\u0454 \u0432\u043E\u0434\u0443|\u0432\u0456\u0442\u0435\u0440 \u0436\u0435\u043D\u0435 \u0445\u0432\u0438\u043B\u044E|\u0434\u0456\u0442\u0438 \u0439\u0434\u0443\u0442\u044C \u0434\u043E \u0440\u0456\u0447\u043A\u0438|\u0441\u043E\u043C \u0436\u0438\u0432\u0435 \u043D\u0430 \u0434\u043D\u0456|\u043C\u0438 \u043B\u043E\u0432\u0438\u043C\u043E \u0440\u0438\u0431\u0443|\u043B\u0435\u043B\u0435\u043A\u0430 \u0441\u0442\u043E\u0457\u0442\u044C \u0443 \u0442\u0440\u0430\u0432\u0456|\u0447\u043E\u0432\u0435\u043D \u043F\u043B\u0438\u0432\u0435 \u043F\u043E \u0440\u0456\u0447\u0446\u0456|\u0440\u0430\u043A \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043D\u043E\u0440\u0456|\u0431\u0430\u0431\u0443\u0441\u044F \u043F\u0435\u0447\u0435 \u043F\u0438\u0440\u0456\u0433|\u0434\u043E\u0449 \u043F\u0430\u0434\u0430\u0454 \u043D\u0430 \u043B\u0438\u0441\u0442\u044F|\u0437\u0430\u0454\u0446\u044C \u0431\u0456\u0436\u0438\u0442\u044C \u0434\u043E \u043B\u0456\u0441\u0443|\u043D\u0430 \u043D\u0435\u0431\u0456 \u0431\u0456\u043B\u0430 \u0445\u043C\u0430\u0440\u0430|\u0443 \u043A\u043B\u0430\u0441\u0456 \u0442\u0438\u0445\u043E|\u043C\u0438 \u043C\u0430\u043B\u044E\u0454\u043C\u043E \u043C\u043E\u0440\u0435|\u0441\u043E\u0431\u0430\u043A\u0430 \u043B\u044E\u0431\u0438\u0442\u044C \u0432\u043E\u0434\u0443")},3:{1:gn("\u0441\u0442\u0430\u0432\u043E\u043A|\u0432\u0443\u0434\u043A\u0430|\u043F\u043B\u0456\u0442\u043A\u0430|\u043E\u043A\u0443\u043D\u044C|\u0431\u0435\u0440\u0435\u0433|\u0432\u0435\u0441\u043B\u043E|\u043A\u0430\u0447\u043A\u0430|\u0433\u0430\u0447\u043E\u043A|\u0442\u0440\u0430\u0432\u0430|\u0445\u0432\u0438\u043B\u044F|\u0447\u043E\u0432\u0435\u043D|\u043F\u0456\u0441\u043E\u043A|\u0440\u0430\u043D\u043E\u043A|\u0436\u0430\u0431\u0430|\u043C\u0456\u0441\u0442|\u043B\u0456\u043B\u0456\u044F|\u043E\u0437\u0435\u0440\u043E|\u0432\u0456\u0442\u0435\u0440|\u0440\u0456\u0447\u043A\u0430|\u043A\u0430\u0440\u0430\u0441\u044C|\u0441\u043E\u043D\u0446\u0435|\u0445\u043C\u0430\u0440\u0430|\u0434\u043E\u0449\u0438\u043A|\u043C\u0456\u0441\u0442\u043E\u043A|\u044F\u043A\u0456\u0440|\u043C\u0430\u044F\u043A|\u0441\u0456\u0442\u043A\u0430|\u0440\u0438\u0431\u0430|\u0449\u0443\u043A\u0430|\u043A\u043E\u0440\u043E\u043F|\u043B\u0435\u043B\u0435\u043A\u0430|\u0447\u0430\u043F\u043B\u044F|\u043A\u0430\u043B\u044E\u0436\u0430|\u0440\u044E\u043A\u0437\u0430\u043A|\u0437\u043E\u0448\u0438\u0442|\u0448\u043A\u043E\u043B\u0430|\u0434\u043E\u0448\u043A\u0430|\u043C\u0438\u0448\u043A\u0430|\u0435\u043A\u0440\u0430\u043D|\u043F\u0430\u043F\u043A\u0430|\u0431\u0443\u043A\u0432\u0430|\u0441\u043B\u043E\u0432\u043E|\u043A\u0430\u0437\u043A\u0430|\u043C'\u044F\u0447|\u043F'\u044F\u0442\u044C|\u0441\u0456\u043C'\u044F|\u043F\u043E\u0434\u0432\u0456\u0440'\u044F|\u0434\u0436\u0435\u0440\u0435\u043B\u043E|\u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C|\u043A\u043E\u043C\u0430\u0440|\u0431\u0434\u0436\u043E\u043B\u0430|\u043C\u0456\u0441\u044F\u0446\u044C|\u0437\u0456\u0440\u043A\u0430|\u0432\u0435\u0447\u0456\u0440|\u043B\u0456\u0442\u0435\u0440\u0430|\u043F\u0435\u043D\u0430\u043B|\u043A\u0440\u0435\u0439\u0434\u0430|\u043B\u0456\u043D\u0456\u0439\u043A\u0430|\u0431\u0443\u0440\u044F\u043A|\u043E\u0433\u0456\u0440\u043E\u043A"),3:gn("\u0442\u0438\u0445\u0430 \u0432\u043E\u0434\u0430|\u0441\u0438\u043D\u044F \u0440\u0456\u0447\u043A\u0430|\u0437\u0435\u043B\u0435\u043D\u0438\u0439 \u043B\u0438\u0441\u0442|\u043C\u043E\u043A\u0440\u0438\u0439 \u0447\u043E\u0432\u0435\u043D|\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430|\u0448\u0432\u0438\u0434\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C|\u0440\u0430\u043D\u043D\u044F \u0437\u043E\u0440\u044F|\u0441\u0440\u0456\u0431\u043D\u0430 \u043F\u043B\u0456\u0442\u043A\u0430|\u0432\u0438\u0441\u043E\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433|\u0433\u043B\u0438\u0431\u043E\u043A\u0430 \u044F\u043C\u0430|\u0441\u0442\u0430\u0440\u0438\u0439 \u043C\u0456\u0441\u0442|\u0431\u0456\u043B\u0430 \u043B\u0456\u043B\u0456\u044F|\u0441\u0432\u0456\u0436\u0438\u0439 \u0432\u0456\u0442\u0435\u0440|\u043C\u0430\u043B\u0438\u0439 \u043A\u0430\u0440\u0430\u0441\u044C|\u0433\u0443\u0441\u0442\u0430 \u0442\u0440\u0430\u0432\u0430|\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F|\u0436\u043E\u0432\u0442\u0438\u0439 \u043F\u0456\u0441\u043E\u043A|\u0442\u0435\u043C\u043D\u0430 \u0445\u043C\u0430\u0440\u0430|\u0441\u0438\u043B\u044C\u043D\u0430 \u0445\u0432\u0438\u043B\u044F|\u043C\u0456\u0446\u043D\u0438\u0439 \u044F\u043A\u0456\u0440|\u044F\u0441\u043A\u0440\u0430\u0432\u0438\u0439 \u043C\u0430\u044F\u043A|\u043C\u043E\u043A\u0440\u0435 \u0432\u0435\u0441\u043B\u043E|\u043F\u0435\u0440\u0448\u0430 \u043A\u0440\u0430\u043F\u043B\u044F|\u0434\u0430\u043B\u0435\u043A\u0438\u0439 \u0433\u0440\u0456\u043C|\u0440\u0438\u0431\u0430\u043B\u044C\u0441\u044C\u043A\u0430 \u0441\u0456\u0442\u043A\u0430|\u0432\u0435\u0441\u0435\u043B\u0430 \u0441\u0456\u043C'\u044F|\u043F'\u044F\u0442\u044C \u0447\u043E\u0432\u043D\u0456\u0432|\u0442\u0435\u043F\u043B\u0438\u0439 \u0432\u0435\u0447\u0456\u0440"),5:gn("\u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0432\u0441\u0442\u0430\u0454 \u0440\u0430\u043D\u043E|\u043E\u043A\u0443\u043D\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043E\u0447\u0435\u0440\u0435\u0442\u0456|\u0432\u043E\u0434\u0430 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456|\u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u043B\u0435\u0442\u0438\u0442\u044C \u0447\u0430\u043F\u043B\u044F|\u0442\u0430\u0442\u043E \u0432\u0437\u044F\u0432 \u043D\u043E\u0432\u0443 \u0432\u0443\u0434\u043A\u0443|\u043C\u0438 \u0441\u0438\u0434\u0438\u043C\u043E \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043F\u0456\u0440\u043D\u0443\u0432 \u043F\u0456\u0434 \u0432\u043E\u0434\u0443|\u043A\u0430\u0440\u0430\u0441\u044C \u043B\u044E\u0431\u0438\u0442\u044C \u0442\u0435\u043F\u043B\u0443 \u0432\u043E\u0434\u0443|\u0441\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C \u043D\u0430\u0434 \u043B\u0456\u0441\u043E\u043C|\u0447\u043E\u0432\u0435\u043D \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0445\u0432\u0438\u043B\u044F\u0445|\u0436\u0430\u0431\u0430 \u0441\u0442\u0440\u0438\u0431\u043D\u0443\u043B\u0430 \u0443 \u0432\u043E\u0434\u0443|\u0432\u0456\u0442\u0435\u0440 \u0433\u043E\u0439\u0434\u0430\u0454 \u043E\u0447\u0435\u0440\u0435\u0442|\u0440\u0438\u0431\u043A\u0438 \u043B\u044E\u0431\u043B\u044F\u0442\u044C \u0447\u0438\u0441\u0442\u0443 \u0432\u043E\u0434\u0443|\u043C\u0438 \u043F\u0440\u0438\u0431\u0440\u0430\u043B\u0438 \u0441\u043C\u0456\u0442\u0442\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456|\u0431\u0430\u0431\u0443\u0441\u044F \u043F\u0435\u0447\u0435 \u043F\u0438\u0440\u0456\u0433 \u0437 \u044F\u0431\u043B\u0443\u043A\u0430\u043C\u0438|\u043D\u0430 \u0443\u0440\u043E\u0446\u0456 \u043C\u0438 \u0434\u0440\u0443\u043A\u0443\u0454\u043C\u043E \u0441\u043B\u043E\u0432\u0430|\u043C\u0438\u0448\u043A\u0430 \u043B\u0435\u0436\u0438\u0442\u044C \u0431\u0456\u043B\u044F \u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0438|\u043C'\u044F\u0447 \u0443\u043F\u0430\u0432 \u0443 \u043A\u0430\u043B\u044E\u0436\u0443|\u043A\u0430\u0447\u043A\u0430 \u0432\u0435\u0434\u0435 \u043C\u0430\u043B\u0438\u0445 \u043A\u0430\u0447\u0435\u043D\u044F\u0442|\u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0441\u0432\u0456\u0442\u0438\u0442\u044C \u043C\u0456\u0441\u044F\u0446\u044C|\u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443 \u043B\u0435\u0436\u0438\u0442\u044C \u043F\u0435\u043D\u0430\u043B|\u043B\u0435\u043B\u0435\u043A\u0430 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0432\u0441\u044F \u0434\u043E\u0434\u043E\u043C\u0443")},4:{1:gn("\u043E\u0437\u0435\u0440\u043E|\u0431\u0435\u0440\u0435\u0433|\u0440\u0438\u0431\u0430\u043B\u043A\u0430|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C|\u0447\u043E\u0432\u0435\u043D|\u0432\u0435\u0441\u043B\u043E|\u0445\u0432\u0438\u043B\u044F|\u0442\u0443\u043C\u0430\u043D|\u0441\u0432\u0456\u0442\u0430\u043D\u043E\u043A|\u043E\u0447\u0435\u0440\u0435\u0442|\u0433\u0430\u0447\u043E\u043A|\u043F\u043B\u0456\u0442\u043A\u0430|\u043A\u0430\u0440\u0430\u0441\u044C|\u043A\u043E\u0440\u043E\u043F|\u0449\u0443\u043A\u0430|\u0441\u0443\u0434\u0430\u043A|\u043B\u044F\u0449|\u0447\u0430\u043F\u043B\u044F|\u0447\u0430\u0439\u043A\u0430|\u043B\u0430\u0441\u0442\u0456\u0432\u043A\u0430|\u0432\u0456\u0442\u0435\u0440|\u0445\u043C\u0430\u0440\u0430|\u0434\u043E\u0449\u0438\u043A|\u0441\u043E\u043D\u0446\u0435|\u043C\u0456\u0441\u0442\u043E\u043A|\u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C|\u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C|\u043C\u0430\u044F\u043A|\u044F\u043A\u0456\u0440|\u0432\u0456\u0442\u0440\u0438\u043B\u043E|\u043A\u0430\u043F\u0456\u0442\u0430\u043D|\u043A\u043E\u043C\u0430\u043D\u0434\u0430|\u043A\u043B\u0430\u0432\u0456\u0448\u0430|\u0435\u043A\u0440\u0430\u043D|\u043F\u0430\u043F\u043A\u0430|\u0444\u0430\u0439\u043B|\u043C\u0430\u043B\u044E\u043D\u043E\u043A|\u0442\u0435\u043A\u0441\u0442|\u0441\u043B\u0430\u0439\u0434|\u043A\u0443\u0440\u0441\u043E\u0440|\u043C\u0438\u0448\u043A\u0430|\u043A\u043D\u043E\u043F\u043A\u0430|\u0432\u0456\u043A\u043D\u043E|\u043F\u0430\u043C'\u044F\u0442\u044C|\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440|\u0437\u0432'\u044F\u0437\u043E\u043A|\u043F'\u044F\u0442\u043D\u0438\u0446\u044F|\u043F\u043E\u0434\u0432\u0456\u0440'\u044F|\u043C'\u044F\u0442\u0430|\u0434\u0436\u0435\u0440\u0435\u043B\u043E|\u0434\u0437\u0432\u043E\u043D\u0438\u043A|\u0449\u043E\u0434\u0435\u043D\u043D\u0438\u043A|\u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F|\u043F\u0456\u0434\u043A\u0430\u0437\u043A\u0430|\u0440\u044E\u043A\u0437\u0430\u043A|\u043F\u0456\u0434\u0440\u0443\u0447\u043D\u0438\u043A|\u0437\u043E\u0448\u0438\u0442|\u043F\u0435\u0440\u0435\u0440\u0432\u0430|\u0434\u0440\u0443\u0437\u0456|\u043F\u0430\u0440\u043E\u043C"),3:gn("\u041E\u043A\u0443\u043D\u044C \u043A\u043B\u044E\u0454.|\u0422\u0438\u0445\u0430 \u0432\u043E\u0434\u0430.|\u0420\u0430\u043D\u043E\u043A \u043D\u0430 \u043E\u0437\u0435\u0440\u0456.|\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u0442\u043E\u043D\u0435.|\u041F\u043B\u0456\u0442\u043A\u0430 \u0441\u0440\u0456\u0431\u043D\u0430.|\u0422\u044F\u0433\u043D\u0438 \u0441\u0438\u043B\u044C\u043D\u0456\u0448\u0435!|\u0427\u0430\u043F\u043B\u044F \u043B\u0435\u0442\u0438\u0442\u044C.|\u0425\u0432\u0438\u043B\u044F \u0431\u0456\u0436\u0438\u0442\u044C.|\u0421\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C.|\u0412\u0443\u0434\u043A\u0430 \u0433\u043D\u0435\u0442\u044C\u0441\u044F.|\u0428\u0443\u043C\u0438\u0442\u044C \u043E\u0447\u0435\u0440\u0435\u0442.|\u0427\u0438\u0441\u0442\u0438\u0439 \u0441\u0442\u0430\u0432\u043E\u043A.|\u0411\u0456\u0442 \u043B\u043E\u0432\u0438\u0442\u044C \u0440\u0438\u0431\u0443.|\u041D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0442\u0443\u043C\u0430\u043D.|\u0429\u0443\u043A\u0430 \u043B\u044E\u0431\u0438\u0442\u044C \u0433\u043B\u0438\u0431\u0438\u043D\u0443.|\u0422\u0430\u0442\u043E \u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0440\u0438\u0431\u0443.|\u0412\u0456\u0442\u0435\u0440 \u0436\u0435\u043D\u0435 \u0445\u0432\u0438\u043B\u0456.|\u041C\u0430\u044F\u043A \u0441\u0432\u0456\u0442\u0438\u0442\u044C \u044F\u0441\u043D\u043E.|\u042F\u043A\u0456\u0440 \u0442\u0440\u0438\u043C\u0430\u0454 \u0447\u043E\u0432\u0435\u043D.|\u0413\u0440\u0438\u043C\u0438\u0442\u044C \u0434\u0430\u043B\u0435\u043A\u0438\u0439 \u0433\u0440\u0456\u043C.|\u0427\u043E\u0432\u0435\u043D \u0456\u0434\u0435 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430.|\u0414\u043E\u0449 \u0441\u0442\u0443\u043A\u0430\u0454 \u043F\u043E \u0432\u043E\u0434\u0456.|\u0422\u0440\u0438\u043C\u0430\u0439 \u043C\u0456\u0446\u043D\u0456\u0448\u0435 \u043A\u0435\u0440\u043C\u043E!|\u0412\u0435\u0441\u043B\u0443\u0439 \u0448\u0432\u0438\u0434\u0448\u0435!|\u041B\u0456\u0445\u0442\u0430\u0440 \u0441\u0432\u0456\u0442\u0438\u0442\u044C \u0443 \u0442\u0443\u043C\u0430\u043D\u0456.|\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u0440\u0430\u0446\u044E\u0454 \u0440\u0430\u0437\u043E\u043C.|\u0425\u0432\u0438\u043B\u044F \u0445\u0438\u0442\u043D\u0443\u043B\u0430 \u0447\u043E\u0432\u0435\u043D.|\u0411\u0443\u0440\u044F \u0441\u043A\u043E\u0440\u043E \u043C\u0438\u043D\u0435."),5:gn("\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0441\u0442\u043E\u0457\u0442\u044C \u0433\u0443\u0441\u0442\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.|\u0421\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0454.|\u041A\u0430\u0440\u0430\u0441\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u0435\u0440\u0435\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F.|\u0411\u0456\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0456\u0441\u0442\u043A\u0430 \u043A\u043B\u044E\u0454 \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C.|\u0414\u0456\u0434\u0443\u0441\u044C \u043D\u0430\u0432\u0447\u0438\u0432 \u043C\u0435\u043D\u0435 \u0432'\u044F\u0437\u0430\u0442\u0438 \u0433\u0430\u0447\u043E\u043A.|\u0421\u043E\u043D\u0446\u0435 \u0437\u043E\u043B\u043E\u0442\u0438\u0442\u044C \u0432\u043E\u0434\u0443 \u0432 \u0442\u0438\u0445\u0456\u0439 \u0437\u0430\u0442\u043E\u0446\u0456.|\u0429\u0443\u043A\u0430 \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.|\u041C\u0438 \u0432\u0456\u0434\u043F\u0443\u0441\u0442\u0438\u043B\u0438 \u043C\u0430\u043B\u0443 \u0440\u0438\u0431\u043A\u0443 \u043D\u0430\u0437\u0430\u0434 \u0443 \u0440\u0456\u0447\u043A\u0443.|\u041F\u0456\u0434 \u0432\u0435\u0447\u0456\u0440 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u044E \u043B\u0456\u0442\u0430\u044E\u0442\u044C \u043B\u0430\u0441\u0442\u0456\u0432\u043A\u0438.|\u0427\u0438\u0441\u0442\u0438\u0439 \u0431\u0435\u0440\u0435\u0433 \u0440\u0430\u0434\u0443\u0454 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u0440\u0438\u0431\u0430\u043B\u043A\u0443.|\u0427\u043E\u0432\u0435\u043D \u043F\u043E\u0432\u043E\u043B\u0456 \u043F\u043B\u0438\u0432\u0435 \u0434\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430.|\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043B\u0435\u0434\u044C \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u043E\u0434\u0456.|\u0427\u0430\u0439\u043A\u0430 \u043A\u0440\u0443\u0436\u043B\u044F\u0454 \u043D\u0430\u0434 \u0442\u0438\u0445\u0438\u043C \u043F\u043B\u0435\u0441\u043E\u043C.|\u041C\u0438 \u043D\u0430\u043C\u0430\u043B\u044E\u0432\u0430\u043B\u0438 \u043E\u0437\u0435\u0440\u043E \u043D\u0430 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0456.|\u0424\u0430\u0439\u043B \u0437 \u043C\u0430\u043B\u044E\u043D\u043A\u043E\u043C \u043B\u0435\u0436\u0438\u0442\u044C \u0443 \u043C\u043E\u0457\u0439 \u043F\u0430\u043F\u0446\u0456.|\u041D\u0430 \u0441\u043B\u0430\u0439\u0434\u0456 \u044F \u0434\u043E\u0434\u0430\u0432 \u0444\u043E\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u043E\u0457 \u0449\u0443\u043A\u0438.|\u041F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C \u043C\u0438 \u0437\u0431\u0435\u0440\u0435\u0433\u043B\u0438 \u0432\u0441\u0456 \u0444\u0430\u0439\u043B\u0438.|\u041F\u0430\u043B\u044C\u0446\u0456 \u0437\u043D\u0430\u044E\u0442\u044C \u0441\u0432\u043E\u0457 \u043C\u0456\u0441\u0446\u044F \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0456.|\u0414\u0438\u0432\u0438\u0441\u044C \u043D\u0430 \u0435\u043A\u0440\u0430\u043D, \u0430 \u043D\u0435 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0456.|\u041F\u0456\u0441\u043B\u044F \u0434\u043E\u0449\u0443 \u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u0437'\u044F\u0432\u0438\u043B\u0430\u0441\u044C \u0432\u0435\u0441\u0435\u043B\u043A\u0430.|\u041C\u0438 \u0440\u0430\u0437\u043E\u043C \u043F\u0440\u0438\u0431\u0440\u0430\u043B\u0438 \u0441\u043C\u0456\u0442\u0442\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456.|\u0421\u0442\u0430\u0440\u0438\u0439 \u0447\u043E\u0432\u0435\u043D \u0432\u0456\u0434\u043F\u043E\u0447\u0438\u0432\u0430\u0454 \u043F\u0456\u0434 \u0432\u0435\u0440\u0431\u043E\u044E.")},5:{1:gn("\u043F\u0430\u0440\u043E\u043B\u044C|\u043F\u0430\u043F\u043A\u0430|\u0444\u0430\u0439\u043B|\u043A\u0443\u0440\u0441\u043E\u0440|\u043C\u043E\u043D\u0456\u0442\u043E\u0440|\u0431\u0440\u0430\u0443\u0437\u0435\u0440|\u0441\u0430\u0439\u0442|\u043F\u043E\u0448\u0442\u0430|\u0441\u043B\u0430\u0439\u0434|\u043A\u043B\u0430\u0432\u0456\u0448\u0430|\u043F\u0440\u043E\u0431\u0456\u043B|\u043F\u0440\u0438\u043D\u0442\u0435\u0440|\u0441\u043A\u0430\u043D\u0435\u0440|\u0434\u0438\u0441\u043A|\u043F\u0430\u043C'\u044F\u0442\u044C|\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440|\u0437\u0432'\u044F\u0437\u043E\u043A|\u043C\u0435\u0440\u0435\u0436\u0430|\u0441\u0435\u0440\u0432\u0435\u0440|\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0430|\u0442\u0430\u0431\u043B\u0438\u0446\u044F|\u043C\u0430\u043B\u044E\u043D\u043E\u043A|\u043E\u0431'\u0454\u043A\u0442|\u043A\u043E\u043B\u043E\u043D\u043A\u0430|\u0435\u043A\u0440\u0430\u043D|\u044F\u0440\u043B\u0438\u043A|\u0432\u0456\u043A\u043D\u043E|\u043C\u0435\u043D\u044E|\u043A\u043E\u043C\u0430\u043D\u0434\u0430|\u043A\u043D\u043E\u043F\u043A\u0430|\u0432\u0443\u0434\u043A\u0430|\u043A\u043E\u0440\u043E\u043F|\u0449\u0443\u043A\u0430|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C|\u0441\u0432\u0456\u0442\u0430\u043D\u043E\u043A|\u043E\u0447\u0435\u0440\u0435\u0442|\u0440\u0438\u0431\u0430\u043B\u043A\u0430|\u0447\u043E\u0432\u0435\u043D|\u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C|\u043C\u0430\u044F\u043A|\u044F\u043A\u0456\u0440|\u0445\u0432\u0438\u043B\u044F|\u0432\u0456\u0442\u0435\u0440|\u043E\u0437\u0435\u0440\u043E|\u0431\u0435\u0440\u0435\u0433|\u0442\u0443\u0440\u043D\u0456\u0440|\u043B\u0456\u0445\u0442\u0430\u0440|\u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F|\u043F\u0456\u0434\u043A\u0430\u0437\u043A\u0430|\u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F|\u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F|\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442|\u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F|\u043F\u043E\u0448\u0443\u043A|\u043A\u043E\u043F\u0456\u044F|\u0440\u044F\u0434\u043E\u043A|\u0430\u0431\u0437\u0430\u0446|\u0441\u0438\u043C\u0432\u043E\u043B|\u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0430|\u0434\u0440\u0443\u043A\u0430\u0440\u043A\u0430"),3:gn("\u0424\u0430\u0439\u043B \u0437\u0431\u0435\u0440\u0456\u0433\u0441\u044F.|\u0420\u0438\u0431\u0430 \u043A\u043B\u044E\u0454!|\u041F\u0430\u043F\u043A\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u044F.|\u0411\u0456\u0442 \u043F\u0440\u0430\u0446\u044E\u0454.|\u041C\u0438\u0448\u0430 \u043A\u043B\u0430\u0446\u043D\u0443\u043B\u0430.|\u041D\u043E\u0432\u0438\u0439 \u0441\u043B\u0430\u0439\u0434.|\u0412\u0443\u0434\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430.|\u0421\u0430\u0439\u0442 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E.|\u041A\u0443\u0440\u0441\u043E\u0440 \u0431\u043B\u0438\u043C\u0430\u0454.|\u041B\u0438\u0441\u0442 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.|\u0414\u0438\u0441\u043A \u0437\u0430\u043F\u043E\u0432\u043D\u0435\u043D\u043E.|\u0429\u0443\u043A\u0430 \u0431\u043B\u0438\u0437\u044C\u043A\u043E!|\u0429\u0443\u043A\u0430 \u0447\u0430\u0442\u0443\u0454 \u0431\u0456\u043B\u044F \u0431\u0435\u0440\u0435\u0433\u0430.|\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u0441\u0430\u0439\u0442\u0438.|\u0420\u043E\u0431\u043E\u0442 \u0411\u0456\u0442 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432.|\u041C\u043E\u043D\u0456\u0442\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F.|\u041B\u044F\u0449 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0433\u043B\u0438\u0431\u0438\u043D\u0438.|\u042F\u0440\u043B\u0438\u043A \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443.|\u041F\u0440\u0438\u043D\u0442\u0435\u0440 \u0434\u0440\u0443\u043A\u0443\u0454 \u0437\u0432\u0456\u0442.|\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0442\u0440\u0435\u0431\u0430 \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438.|\u0425\u0432\u0438\u043B\u044F \u0432\u0434\u0430\u0440\u0438\u043B\u0430 \u0432 \u0431\u043E\u0440\u0442.|\u041C\u0430\u044F\u043A \u043F\u043E\u0434\u0430\u0454 \u0441\u0438\u0433\u043D\u0430\u043B.|\u0417\u0432'\u044F\u0437\u043E\u043A \u0437 \u0431\u0435\u0440\u0435\u0433\u043E\u043C \u0454.|\u041B\u0456\u0445\u0442\u0430\u0440 \u0433\u043E\u0440\u0438\u0442\u044C \u0443 \u0442\u0435\u043C\u0440\u044F\u0432\u0456.|\u0412\u0456\u0442\u0435\u0440 \u0440\u0432\u0435 \u0432\u0456\u0442\u0440\u0438\u043B\u043E.|\u041A\u0430\u043F\u0456\u0442\u0430\u043D \u0442\u0440\u0438\u043C\u0430\u0454 \u043A\u0443\u0440\u0441.|\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0435 \u0437\u0434\u0430\u0454\u0442\u044C\u0441\u044F.|\u0411\u0435\u0440\u0435\u0433 \u0443\u0436\u0435 \u0431\u043B\u0438\u0437\u044C\u043A\u043E!"),5:gn("\u041D\u0430\u0434\u0456\u0439\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0434\u043E\u0432\u0433\u0438\u043C \u0456 \u0441\u043A\u043B\u0430\u0434\u043D\u0438\u043C.|\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0442\u0438\u0445\u043E \u0441\u0438\u0434\u0438\u0442\u044C \u043D\u0430 \u0434\u0435\u0440\u0435\u0432'\u044F\u043D\u043E\u043C\u0443 \u043C\u0456\u0441\u0442\u043A\u0443.|\u041E\u043F\u0435\u0440\u0430\u0446\u0456\u0439\u043D\u0430 \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043A\u0435\u0440\u0443\u0454 \u0440\u043E\u0431\u043E\u0442\u043E\u044E \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0430.|\u041D\u0435 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0439 \u043B\u0438\u0441\u0442\u0438 \u0432\u0456\u0434 \u043D\u0435\u0437\u043D\u0430\u0439\u043E\u043C\u0438\u0445 \u043B\u044E\u0434\u0435\u0439.|\u0411\u0456\u0442 \u0437\u0431\u0435\u0440\u0456\u0433 \u0444\u043E\u0442\u043E \u0443\u043B\u043E\u0432\u0443 \u0432 \u043E\u043A\u0440\u0435\u043C\u0443 \u043F\u0430\u043F\u043A\u0443.|\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u043A\u0440\u0443\u0436\u043B\u044F\u044E\u0442\u044C \u0431\u0456\u043B\u0456 \u0447\u0430\u0439\u043A\u0438.|\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0439 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0432 \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0434\u0436\u0435\u0440\u0435\u043B\u0430\u0445.|\u0412\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u043E\u0440\u043E\u043F \u0434\u043E\u0432\u0433\u043E \u043D\u0435 \u0437\u0434\u0430\u0432\u0430\u0432\u0441\u044F \u0440\u0438\u0431\u0430\u043B\u0446\u0456.|\u0421\u0442\u0432\u043E\u0440\u044E\u0439 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0456 \u043A\u043E\u043F\u0456\u0457 \u0432\u0430\u0436\u043B\u0438\u0432\u0438\u0445 \u0444\u0430\u0439\u043B\u0456\u0432.|\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C \u0443 \u0444\u0430\u0439\u043B\u0430\u0445.|\u041F\u0430\u043F\u043A\u0438 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u044E\u0442\u044C \u043D\u0430\u0432\u0435\u0441\u0442\u0438 \u043B\u0430\u0434.|\u041A\u043E\u0440\u043E\u043F \u0432\u0438\u0440\u0438\u043D\u0443\u0432 \u0431\u0456\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0456\u0441\u0442\u043A\u0430.|\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043F\u0440\u0438\u0439\u0448\u043B\u043E \u043D\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0443 \u043F\u043E\u0448\u0442\u0443.|\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0430\u0432 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u044E.|\u0413\u0430\u0440\u043D\u0435 \u0444\u043E\u0442\u043E \u0443\u043B\u043E\u0432\u0443 \u043C\u043E\u0436\u043D\u0430 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u0438 \u0432 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442.|\u041D\u0430\u0437\u0432\u0430 \u0444\u0430\u0439\u043B\u0430 \u043C\u0430\u0454 \u043F\u0456\u0434\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438, \u0449\u043E \u0432 \u043D\u044C\u043E\u043C\u0443.|\u0421\u043E\u043D\u0446\u0435 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E \u0441\u0456\u0434\u0430\u0454 \u0437\u0430 \u0434\u0430\u043B\u0435\u043A\u0438\u0439 \u043B\u0456\u0441.|\u0429\u0443\u043A\u0430 \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0430\u043C, \u0434\u0435 \u0433\u0443\u0441\u0442\u0438\u0439 \u043E\u0447\u0435\u0440\u0435\u0442.|\u041F\u0435\u0440\u0435\u0434 \u0434\u0440\u0443\u043A\u043E\u043C \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0449\u0435 \u0440\u0430\u0437.|\u041D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0439, \u0442\u043E\u0447\u043D\u0456\u0441\u0442\u044C \u0432\u0430\u0436\u043B\u0438\u0432\u0456\u0448\u0430 \u0437\u0430 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C.|\u041A\u043E\u0448\u0438\u043A \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u0456 \u0444\u0430\u0439\u043B\u0438, \u043F\u043E\u043A\u0438 \u0439\u043E\u0433\u043E \u043D\u0435 \u043E\u0447\u0438\u0441\u0442\u044F\u0442\u044C.|\u041F\u043E\u0448\u0443\u043A \u0437\u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C \u0444\u0430\u0439\u043B \u0437\u0430 \u0447\u0430\u0441\u0442\u0438\u043D\u043E\u044E \u043D\u0430\u0437\u0432\u0438.")},6:{1:gn("\u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C|\u0446\u0438\u043A\u043B|\u0443\u043C\u043E\u0432\u0430|\u0437\u043C\u0456\u043D\u043D\u0430|\u0441\u043F\u0440\u0430\u0439\u0442|\u0441\u043A\u0440\u0438\u043F\u0442|\u043A\u043E\u043C\u0430\u043D\u0434\u0430|\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0430|\u043F\u0440\u043E\u0454\u043A\u0442|\u0441\u0446\u0435\u043D\u0430|\u0431\u043B\u043E\u043A|\u043F\u043E\u0434\u0456\u044F|\u043B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A|\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F|\u0444\u043E\u0440\u043C\u0443\u043B\u0430|\u0442\u0430\u0431\u043B\u0438\u0446\u044F|\u043A\u043B\u0456\u0442\u0438\u043D\u043A\u0430|\u0441\u0442\u043E\u0432\u043F\u0435\u0446\u044C|\u0440\u044F\u0434\u043E\u043A|\u0434\u0456\u0430\u0433\u0440\u0430\u043C\u0430|\u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F|\u0441\u043B\u0430\u0439\u0434|\u0430\u043D\u0456\u043C\u0430\u0446\u0456\u044F|\u043C\u0430\u043A\u0435\u0442|\u043E\u0431'\u0454\u043A\u0442|\u043F\u0430\u043C'\u044F\u0442\u044C|\u0437\u0432'\u044F\u0437\u043E\u043A|\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440|\u043C\u0435\u0440\u0435\u0436\u0430|\u0437\u0430\u043F\u0438\u0442|\u043F\u043E\u0448\u0443\u043A|\u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F|\u0434\u0436\u0435\u0440\u0435\u043B\u043E|\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442|\u0430\u0431\u0437\u0430\u0446|\u043A\u043E\u043B\u043E\u043D\u0442\u0438\u0442\u0443\u043B|\u0441\u043F\u0438\u0441\u043E\u043A|\u0441\u0442\u0438\u043B\u044C|\u0448\u0430\u0431\u043B\u043E\u043D|\u043A\u043E\u043F\u0456\u044F|\u0440\u0435\u0437\u0435\u0440\u0432|\u0449\u0443\u043A\u0430|\u043A\u043E\u0440\u043E\u043F|\u0441\u0443\u0434\u0430\u043A|\u0441\u0432\u0456\u0442\u0430\u043D\u043E\u043A|\u043E\u0447\u0435\u0440\u0435\u0442|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C|\u0442\u0443\u0440\u043D\u0456\u0440|\u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C|\u043C\u0430\u044F\u043A|\u0432\u0456\u0442\u0440\u0438\u043B\u043E|\u043B\u0456\u0445\u0442\u0430\u0440|\u043A\u0430\u043F\u0456\u0442\u0430\u043D|\u0435\u043A\u0456\u043F\u0430\u0436|\u0445\u0432\u0438\u043B\u044F|\u043F\u0435\u0440\u0435\u043C\u043E\u0433\u0430|\u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F|\u043F\u0456\u0434\u043A\u0430\u0437\u043A\u0430|\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442|\u043F\u043E\u043C\u0438\u043B\u043A\u0430"),3:gn("\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E.|\u041A\u043B\u044E\u0454 \u043E\u043A\u0443\u043D\u044C!|\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044C.|\u0426\u0438\u043A\u043B \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E.|\u0423\u043C\u043E\u0432\u0430 \u0456\u0441\u0442\u0438\u043D\u043D\u0430.|\u0421\u043F\u0440\u0430\u0439\u0442 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.|\u0411\u043B\u043E\u043A \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043E.|\u0422\u0430\u0431\u043B\u0438\u0446\u044F \u0433\u043E\u0442\u043E\u0432\u0430.|\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u0440\u0430\u0446\u044E\u0454.|\u0421\u043B\u0430\u0439\u0434 \u0434\u043E\u0434\u0430\u043D\u043E.|\u041A\u043E\u0434 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E.|\u041F\u043E\u043C\u0438\u043B\u043A\u0443 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.|\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F.|\u0423\u043C\u043E\u0432\u0430 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0454, \u0447\u0438 \u043F\u0440\u0430\u0432\u0434\u0430 \u0446\u0435.|\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u0456.|\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u043C\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u0439 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0434\u0456\u0439.|\u0414\u0456\u0430\u0433\u0440\u0430\u043C\u0430 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0434\u0430\u043D\u0456 \u043D\u0430\u043E\u0447\u043D\u043E.|\u0421\u043E\u043C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u0441\u0442\u0430\u0440\u0438\u043C \u043A\u043E\u0440\u0447\u0435\u043C.|\u0425\u0432\u0438\u043B\u044F \u043D\u0430\u043A\u0440\u0438\u043B\u0430 \u043F\u0430\u043B\u0443\u0431\u0443.|\u041C\u0430\u044F\u043A \u0431\u043B\u0438\u043C\u0430\u0454 \u0437\u0430 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u043E\u043C.|\u041F\u043E\u043A\u0438 \u0445\u0432\u0438\u043B\u0456 \u0432\u0438\u0441\u043E\u043A\u0456, \u0442\u0440\u0438\u043C\u0430\u0439 \u043A\u0443\u0440\u0441.|\u042F\u043A\u0449\u043E \u0447\u0443\u0454\u0448 \u0433\u0440\u0456\u043C, \u0432\u0435\u0441\u043B\u0443\u0439 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430.|\u041B\u0456\u0445\u0442\u0430\u0440 \u0432\u0438\u0434\u043D\u043E \u0437\u0434\u0430\u043B\u0435\u043A\u0443.|\u0417\u0432'\u044F\u0437\u043E\u043A \u0437 \u0447\u043E\u0432\u043D\u043E\u043C \u0432\u0456\u0434\u043D\u043E\u0432\u043B\u0435\u043D\u043E.|\u041A\u0430\u043F\u0456\u0442\u0430\u043D \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u0438\u0432 \u043F\u0440\u043E\u0433\u043D\u043E\u0437.|\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0434\u0456\u0454 \u0437\u0430 \u043F\u043B\u0430\u043D\u043E\u043C.|\u0429\u0435 \u043A\u0456\u043B\u044C\u043A\u0430 \u043C\u0435\u0442\u0440\u0456\u0432 \u0434\u043E \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0456.|\u0428\u0442\u043E\u0440\u043C \u0443\u0449\u0443\u0445\u0430\u0454."),5:gn("\u0423\u043C\u043E\u0432\u0430 \u0432 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0456 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u0454 \u0432\u0438\u0431\u0440\u0430\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0443 \u0434\u0456\u044E.|\u0412\u0435\u043B\u0438\u043A\u0430 \u0449\u0443\u043A\u0430 \u043D\u0435\u0441\u043F\u043E\u0434\u0456\u0432\u0430\u043D\u043E \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.|\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044F \u0441\u0430\u043C\u0430 \u043E\u0431\u0447\u0438\u0441\u043B\u044E\u0454 \u0444\u043E\u0440\u043C\u0443\u043B\u0438 \u0439 \u0431\u0443\u0434\u0443\u0454 \u0434\u0456\u0430\u0433\u0440\u0430\u043C\u0438.|\u0414\u043E\u0441\u0432\u0456\u0434\u0447\u0435\u043D\u0438\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u043D\u0430\u0454, \u0434\u0435 \u0440\u0438\u0431\u0430 \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432\u0434\u0435\u043D\u044C.|\u0426\u0438\u043A\u043B \u0456\u0437 \u043B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u044E\u0454 \u0434\u0456\u0457 \u0437\u0430\u0434\u0430\u043D\u0443 \u043A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0440\u0430\u0437\u0456\u0432.|\u0413\u0430\u0440\u043D\u0430 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u043C\u0430\u0454 \u043C\u0430\u043B\u043E \u0442\u0435\u043A\u0441\u0442\u0443 \u0439 \u0437\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u0456 \u0441\u0445\u0435\u043C\u0438.|\u041D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443 \u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u0441\u0442\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0433\u0443\u0441\u0442\u0438\u0439 \u0431\u0456\u043B\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.|\u041F\u0435\u0440\u0435\u0434 \u0442\u0438\u043C \u044F\u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443, \u043F\u0435\u0440\u0435\u0432\u0456\u0440 \u0457\u0457 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C.|\u0414\u0430\u043D\u0456 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 \u043C\u043E\u0436\u043D\u0430 \u0441\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u0439 \u0444\u0456\u043B\u044C\u0442\u0440\u0443\u0432\u0430\u0442\u0438 \u0437\u0430 \u0443\u043C\u043E\u0432\u043E\u044E.|\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0441\u043B\u0430\u0439\u0434\u0456\u0432.|\u0421\u043F\u0440\u0430\u0439\u0442 \u0432\u0438\u043A\u043E\u043D\u0443\u0454 \u043A\u043E\u043C\u0430\u043D\u0434\u0438 \u0437\u0456 \u0441\u043A\u0440\u0438\u043F\u0442\u0443.|\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u043E\u0447\u0438\u043D\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0437\u043D\u0430\u043A\u0430 \u0440\u0456\u0432\u043D\u043E\u0441\u0442\u0456.|\u041A\u043E\u0440\u043E\u043F \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E \u043F\u043B\u0438\u0432\u0435 \u043F\u0456\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F\u043C.|\u0414\u043B\u044F \u043F\u043E\u0448\u0443\u043A\u0443 \u0434\u043E\u0434\u0430\u0439 \u043A\u043B\u044E\u0447\u043E\u0432\u0456 \u0441\u043B\u043E\u0432\u0430.|\u041F\u0440\u043E\u0433\u0440\u0430\u043C\u0456\u0441\u0442 \u0448\u0443\u043A\u0430\u0454 \u043F\u043E\u043C\u0438\u043B\u043A\u0443 \u043A\u0440\u043E\u043A \u0437\u0430 \u043A\u0440\u043E\u043A\u043E\u043C.|\u0414\u043E\u0431\u0440\u0430 \u043D\u0430\u0437\u0432\u0430 \u0437\u043C\u0456\u043D\u043D\u043E\u0457 \u043F\u043E\u044F\u0441\u043D\u044E\u0454, \u0449\u043E \u0432 \u043D\u0456\u0439 \u043B\u0435\u0436\u0438\u0442\u044C.|\u0414\u0456\u0430\u0433\u0440\u0430\u043C\u0430 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u0454 \u043F\u043E\u043C\u0456\u0442\u0438\u0442\u0438 \u0442\u0435, \u0447\u043E\u0433\u043E \u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u0432 \u0447\u0438\u0441\u043B\u0430\u0445.|\u0422\u043E\u0447\u043D\u0456 \u043F\u0430\u043B\u044C\u0446\u0456 \u0437 \u0447\u0430\u0441\u043E\u043C \u0441\u0442\u0430\u044E\u0442\u044C \u0456 \u0448\u0432\u0438\u0434\u043A\u0438\u043C\u0438.|\u0412\u043A\u0430\u0436\u0438 \u0434\u0436\u0435\u0440\u0435\u043B\u043E, \u044F\u043A\u0449\u043E \u0432\u0437\u044F\u0432 \u0447\u0443\u0436\u0438\u0439 \u043C\u0430\u043B\u044E\u043D\u043E\u043A.|\u041E\u0434\u0438\u043D \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u043B\u0435\u0433\u0448\u0435 \u0440\u043E\u0437\u0431\u0438\u0442\u0438 \u043D\u0430 \u043A\u0456\u043B\u044C\u043A\u0430 \u043C\u0435\u043D\u0448\u0438\u0445.|\u0421\u0443\u0434\u0430\u043A \u043F\u043E\u043B\u044E\u0454 \u0432\u0432\u0435\u0447\u0435\u0440\u0456, \u043A\u043E\u043B\u0438 \u0432\u043E\u0434\u0430 \u0441\u0442\u0430\u0454 \u0442\u0435\u043C\u043D\u043E\u044E.|\u041F\u0435\u0440\u0435\u0432\u0456\u0440 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442, \u043F\u0435\u0440\u0448 \u043D\u0456\u0436 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u0439\u043E\u0433\u043E \u043A\u043B\u0430\u0441\u0443.")}};var Dc={1:["\u{1F41F}","\u0417\u0433\u0440\u0430\u044F","\u0441\u043B\u043E\u0432\u0430"],3:["\u26C8\uFE0F","\u0428\u0442\u043E\u0440\u043C","\u043A\u043E\u0440\u043E\u0442\u043A\u0456 \u0444\u0440\u0430\u0437\u0438"],5:["\u{1F3C6}","\u0422\u0443\u0440\u043D\u0456\u0440","\u0440\u0435\u0447\u0435\u043D\u043D\u044F"]},Iu={2:15,3:25,4:40,5:55,6:70},fi=30,Bi=(i,t,e,n)=>{let s=Math.abs(i)%100,r=s%10;return s>10&&s<20?n:r===1?t:r>1&&r<5?e:n},Hr=i=>String(Math.round(i*10)/10).replace(".",","),pv=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0"),zi=(i,t)=>i+Math.random()*(t-i),pi=(i,t,e)=>i+(t-i)*e;function Lp(i){let{scene:t,camera:e,FISH:n,ls:s,ui:r,SFX:a,$:l}=i,c=matchMedia("(prefers-reduced-motion:reduce)").matches,o=null,h=!1,u=()=>{let E=s.get("ryb-chas",null)||{};return E.runs=Array.isArray(E.runs)?E.runs:[],E.tl=E.tl||{},E},f=(E,S,F)=>u().runs.filter(U=>U.d===E&&U.k===S&&U.dev===F),d=()=>u().dev||(matchMedia("(pointer:coarse)").matches?"t":"k"),p=(E,S,F)=>f(E,S,F||d()).pop()||null;function y(E,S){let F=[],U="";return()=>{if(!F.length){F=Pp[S][E].slice();for(let G=F.length-1;G>0;G--){let Y=Math.floor(Math.random()*(G+1));[F[G],F[Y]]=[F[Y],F[G]]}F[F.length-1]===U&&F.reverse()}return U=F.pop()}}let m=new Ne;m.visible=!1,t.add(m);let g=(E,S)=>new me(Object.assign({color:E,roughness:.7},S||{})),_={},b=()=>e.aspect<1;function v(){if(_.net)return _.net;let E=new Ne,S=new Fn(new sn(.13,12,8),g("#ffffff",{roughness:.45}),12),F=new le;for(let Y=0;Y<12;Y++){let Z=Y/12*Math.PI*2;F.makeTranslation(Math.cos(Z)*.95,.05,Math.sin(Z)*.95),S.setMatrixAt(Y,F),S.setColorAt(Y,new It(Y%2?"#ffffff":"#f03e3e"))}E.add(S);let U=new Ut(new Ni(.95,.05,8,40),g("#e8a04c"));U.rotation.x=Math.PI/2,E.add(U);let G=new Ut(new Ae(.93,.7,.5,24,4,!0),new mn({color:"#dff6ff",wireframe:!0,transparent:!0,opacity:.35}));return G.position.y=-.2,E.add(G),m.add(E),_.net=E}function R(E,S){let F=new On;F.moveTo(-1.15,-.42),F.quadraticCurveTo(-1.28,0,-1.15,.42),F.quadraticCurveTo(.5,.62,1.5,0),F.quadraticCurveTo(.5,-.62,-1.15,-.42);let U=(Y,Z,ct,et)=>{let J=new Ds(F,{depth:Z,bevelEnabled:!1,curveSegments:10});J.rotateX(-Math.PI/2),J.scale(Y,1,Y);let gt=J.attributes.position;for(let ut=0;ut<gt.count;ut++){let ie=.62+.38*Math.min(1,Math.max(0,gt.getY(ut)/Z));gt.setX(ut,gt.getX(ut)*ie),gt.setZ(ut,gt.getZ(ut)*ie)}J.computeVertexNormals();let Ft=new Ut(J,g(et));return Ft.position.y=ct,Ft},G=new Ne;return G.add(U(1,.5,-.12,E),U(1.05,.1,.36,S),U(.9,.06,.41,"#8a5a33")),G}function A(){let E=["#e03131","#1971c2","#2f9e44","#f08c00"][(_.bn=(_.bn||0)+1)%4],S=new Ne,F=R(E,"#fff4e0");S.add(F);let U=new Ut(new Ae(.035,.045,1.5,8),g("#6b4423"));U.position.set(-.55,1.15,0),S.add(U);let G=new Ut(new Us((()=>{let et=new On;return et.moveTo(0,0),et.lineTo(0,.95),et.quadraticCurveTo(.5,.5,.85,.05),et.closePath(),et})()),g("#fff8e7",{side:He,emissive:"#8a7f6a",emissiveIntensity:.8}));G.position.set(-.5,.85,0),S.add(G);let Y=new Ut(new sn(.11,12,10),new mn({color:"#ffd43b"}));Y.position.set(-.55,1.95,0),S.add(Y);let Z=new Cs(new Qi({map:x(),color:"#ffd98a",transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));Z.scale.setScalar(1.5),Z.position.copy(Y.position),S.add(Z);let ct=[0,1,2].map(et=>{let J=i.makeFish(n[[0,2,1][et]]);return J.scale.setScalar(.48),J.position.set(.62-et*.36,.62,et===1?.12:-.1),J.rotation.set(.5,.5+et*.5,.12),S.add(J),J});return S.userData={fish:ct,bow:new N(1.4,.45,0)},m.add(S),S}function x(){if(_.gt)return _.gt;let E=document.createElement("canvas");E.width=E.height=64;let S=E.getContext("2d"),F=S.createRadialGradient(32,32,2,32,32,32);return F.addColorStop(0,"#fff"),F.addColorStop(.3,"rgba(255,255,255,.5)"),F.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=F,S.fillRect(0,0,64,64),_.gt=new Rn(E)}function w(E,S){let F=new Ne,U=new Ut(new Ae(.42,.5,.3,16),g(S));F.add(U);let G=new Ut(new Ae(.035,.045,3.6,8),g("#f8f9fa",{roughness:.4}));G.position.y=1.8,F.add(G);let Y=document.createElement("canvas");Y.width=256,Y.height=128;let Z=new Rn(Y);Z.colorSpace=Le;let ct=new Sn(1.3,.65,10,1);ct.translate(.67,0,0);let et=new Ut(ct,new mn({map:Z,side:He,fog:!1}));return et.position.y=.6,F.add(et),F.userData={f:et,y:.6,base:ct.attributes.position.array.slice(),set(J){if(F.userData.txt===J)return;F.userData.txt=J;let gt=Y.getContext("2d");gt.fillStyle=S,gt.fillRect(0,0,256,128),gt.fillStyle="#fff",gt.textAlign="center",gt.font="800 "+(E.length>6?38:50)+"px Nunito, sans-serif",gt.fillText(E,128,50),gt.font="800 44px Nunito, sans-serif",gt.fillText(J,128,104),Z.needsUpdate=!0}},m.add(F),F}function O(){if(_.rain)return _.rain;let E=c?70:280,S=new Float32Array(E*6);for(let G=0;G<E;G++)S[G*6]=zi(-9,9),S[G*6+1]=zi(0,9),S[G*6+2]=zi(-14,4);let F=new fe;F.setAttribute("position",new Be(S,3));let U=new Li(F,new Kn({color:"#dbeafe",transparent:!0,opacity:0,fog:!1}));return U.frustumCulled=!1,m.add(U),_.rain=U}let I=i.env,L={top:I.top.clone(),hor:I.hor.clone(),fog:I.fog.clone(),deep:I.deep.clone(),shal:I.shal.clone(),sun:I.sun.intensity,hemi:I.hemi.intensity,cl:I.clouds.map(E=>E.material.color.clone())},D={top:new It("#26364a"),hor:new It("#7f8fa0"),fog:new It("#75879a"),deep:new It("#0a2431"),shal:new It("#1f5560"),cl:new It("#5b6878")},k=0,P=0,H=0,$=9;function V(E){if(Math.abs(P-k)<.001&&!H&&k<.001)return;k+=(P-k)*Math.min(1,E*1.4),P===0&&k<.004&&(k=0),H=Math.max(0,H-E*2.2);let S=H*.35;["top","hor","fog","deep","shal"].forEach(F=>{I[F].copy(L[F]).lerp(D[F],k)}),S&&(I.top.lerp(ot,S),I.hor.lerp(ot,S)),t.fog.color.copy(I.fog),I.sun.intensity=pi(L.sun,.7,k),I.hemi.intensity=pi(L.hemi,1.25,k)+S*2,I.clouds.forEach((F,U)=>F.material.color.copy(L.cl[U]).lerp(D.cl,k)),i.waves(1+k*(c?.5:1.25)),i.sunP.value=1-k*.97,_.rain&&(_.rain.material.opacity=Math.max(0,k-.35)*.75)}let ot=new It("#ffffff"),K=new N,it=new N,at=new N;function At(){if(_.pool)return;let E={plitka:.62,karas:.62,okun:.62,zolota:.95,lyashch:1.1,korop:1.15,sudak:1.15,shchuka:.95,som:.7};_.pool=(o.d===5?["lyashch","korop","sudak","shchuka","lyashch","korop"]:["plitka","karas","okun","plitka","karas","okun","plitka","karas","okun","zolota"]).map((S,F)=>{let U=n.find(Y=>Y.id===S),G=i.makeFish(U);return G.userData.s0=E[S],m.add(G),{F:U,m:G,role:"off",t:0,ph:F*1.7,a:F/9*Math.PI*2}})}function Ot(){_.pool&&(_.pool.forEach(E=>{m.remove(E.m),E.m.traverse(S=>{S.geometry&&S.geometry.dispose(),S.material&&(S.material.map&&S.material.map.dispose(),S.material.dispose())})}),_.pool=null)}let Q=()=>b()?new N(1.15,0,.3):o&&o.d===5?new N(3.7,0,-3):new N(2.85,0,-.4);function xt(E){let S=_.pool,F=G=>G.role!=="hook"&&G.role!=="fly"&&G.F.id==="zolota"==!!E,U;if(o.d===5){let G=S.filter(Y=>F(Y)&&o.kg>=Y.F.w[0]&&o.kg<=Y.F.w[1]);U=(G.length?G:S.filter(F)).sort((Y,Z)=>Z.t-Y.t)[0]}else{let G=S.filter(F);U=G.filter(Y=>Y.role==="shoal").sort((Y,Z)=>Z.m.position.z-Y.m.position.z)[0]||G.sort((Y,Z)=>Z.t-Y.t)[0]}return U?(U.role!=="shoal"&&(U.m.position.set(zi(-2,2),-.3,-9),U.m.scale.setScalar(.01)),U.role="hook",U.t=0,U.from=U.m.position.clone(),U):null}function Rt(E){E&&(E.role="run",E.t=0,E.from=E.m.position.clone(),i.splash(E.m.position,26,.9),i.ring(E.m.position))}function kt(E,S,F){let U=E.m,G=U.userData.s0;if(E.t+=S,U.visible=E.role!=="off",!U.visible)return;U.userData.tail.rotation.y=Math.sin(F*(E.role==="hook"?16:10)+E.ph)*.5;let Y=G;if(E.role==="shoal"){let Z=E.a+F*.42,ct=b()?1.7:3.4,et=Math.cos(Z)*ct,J=-5.2+Math.sin(Z)*1.9,gt=Math.sin(F*1.9+E.ph*2.3),Ft=Math.max(-.26,gt*.75-.05);K.set(et,i.W(et,J,F)+Ft,J),U.position.lerp(K,Math.min(1,S*(E.t<1.5?2.5:9))),U.rotation.set(0,Math.atan2(-Math.cos(Z)*1.9,-Math.sin(Z)*ct),Math.cos(F*1.9+E.ph*2.3)*.55)}else if(E.role==="hook"){let Z=Math.min(1,E.t/.35),ct=o&&o.text?o.pos/o.text.length:0,et=o&&o.d===5;at.set(Math.sin(F*3)*.28,i.W(0,pi(-5,1.2,ct),F)+(et?.02:.08)+Math.sin(F*6)*.07,pi(et?-9:-4.4,b()?-.6:et?-2.6:.2,ct)),U.position.lerpVectors(E.from,at,Z),Z<1&&(U.position.y+=Math.sin(Z*Math.PI)*.5),U.rotation.set(0,-Math.PI/2+.75+Math.sin(F*4)*.25,Math.sin(F*6)*.14),Y=G*1.15}else if(E.role==="fly"){let Z=Math.min(1,E.t/.62),ct=Q();U.position.lerpVectors(E.from,ct,Z),U.position.y+=Math.sin(Z*Math.PI)*(o&&o.d===5?2.3:1.7),U.rotation.set(0,.2,pi(1,-1.1,Z)),Y=G*1.15,Z>=1&&(E.role="net",E.t=0,i.splash(ct,14,.55))}else if(E.role==="net"){let Z=Q(),ct=F*1.5*(E.ph%2>1?1:-1)+E.ph;Y=G*.62,U.position.set(Z.x+Math.cos(ct)*.5,i.W(Z.x,Z.z,F)+.03+Math.max(0,Math.sin(F*2.3+E.ph*3))*.28,Z.z+Math.sin(ct)*.5),U.rotation.set(0,-ct-(E.ph%2>1?Math.PI/2:-Math.PI/2),Math.cos(F*2.3+E.ph*3)*.35);let et=_.pool.filter(J=>J.role==="net");et.length>(o&&o.d===5?3:4)&&et.reduce((J,gt)=>gt.t>J.t?gt:J)===E&&St(E)}else if(E.role==="run"){let Z=Math.min(1,E.t/.9);U.position.set(E.from.x+(E.ph%2>1?4:-4)*Z,E.from.y+Math.sin(Z*Math.PI)*1.1-Z*.5,E.from.z-4*Z),U.rotation.set(0,E.ph%2>1?.5:Math.PI-.5,pi(.9,-1,Z)),Z>=1&&St(E)}U.scale.setScalar(Math.min(Y,U.scale.x+S*3*Y))}function St(E){E.t=0,E.m.scale.setScalar(.01),o&&o.d===1&&E.F.id!=="zolota"?(E.role="shoal",E.m.position.set(zi(-4,4),-.3,-9)):(E.role="off",E.m.visible=!1)}let Pt={};function Me(E){r.bar.classList.toggle("race",!!E),E&&!Pt.g&&(Pt.g=document.createElement("em"),Pt.g.innerHTML="<b></b>",r.bar.append(Pt.g)),Pt.g&&(Pt.g.hidden=!E),r.msg.setAttribute("aria-live",E?"off":"polite"),E||(r.barI.style.width="",r.barI.style.background="")}function Vt(){let E=o.d,S=o.k,F=p(E,S,o.dev),U=F&&u().tl[E+"-"+S+"-"+o.dev];if(o.prev=F,F&&Array.isArray(U)&&U.length===fi)o.gh={n:"\u0440\u0430\u043D\u0456\u0448\u0435",f:"\u0420\u0430\u043D\u0456\u0448\u0435",tl:U};else{let G=Iu[S]*E;o.gh={n:"\u0411\u0456\u0442",f:"\u0411\u0456\u0442",bit:1,tl:Array.from({length:fi},(Y,Z)=>{let ct=G*(Z+1)/fi;return[ct,ct*.085]})}}Pt.g&&(Pt.g.firstChild.textContent=o.gh.n),_.f2&&o.d===5&&(m.remove(_.f2),_.f2=w(o.gh.f,"#1c7ed6"))}let te=E=>{let S=Math.min(1,o.el/o.T)*fi,F=Math.floor(S),U=G=>G<=0?0:+(o.gh.tl[Math.min(fi,G)-1]||[])[E]||0;return pi(U(F),U(F+1),S-F)},Qt=()=>o.d===5?2:o.d===1&&o.k<=3?1:0,rt=()=>o.sy==="uda"?3:5,mt=()=>o.d===1?Qt()?"\u0421\u043B\u043E\u0432\u043E = \u0440\u0438\u0431\u043A\u0430. \u0414\u0432\u0456 \u043F\u043E\u043C\u0438\u043B\u043A\u0438 \u0432 \u0441\u043B\u043E\u0432\u0456, \u0456 \u0432\u043E\u043D\u0430 \u0432\u0442\u0435\u0447\u0435.":"\u0421\u043B\u043E\u0432\u043E \u0431\u0435\u0437 \u043F\u043E\u043C\u0438\u043B\u043A\u0438 = \u0440\u0438\u0431\u043A\u0430 \u0432 \u0441\u0430\u0434\u043A\u0443.":o.d===3?"\u0414\u0440\u0443\u043A\u0443\u0439 \u0456 \u0442\u044F\u0433\u043D\u0438 \u0447\u043E\u0432\u043D\u0438 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430. \u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u043C\u0438\u0432\u0430\u0454 \u0440\u0438\u0431\u0443 \u0437\u0430 \u0431\u043E\u0440\u0442.":"\u0420\u0435\u0447\u0435\u043D\u043D\u044F = \u0432\u0435\u043B\u0438\u043A\u0430 \u0440\u0438\u0431\u0430. \u041D\u0430 \u0442\u0440\u0435\u0442\u0456\u0439 \u043F\u043E\u043C\u0438\u043B\u0446\u0456 \u0437\u0456\u0440\u0432\u0435\u0442\u044C\u0441\u044F.";function ft(E,S){pt(),i.closeCards();let F=i.sila();o={d:E,k:S,T:E*60,el:0,lt:0,on:!1,over:!1,grace:0,pause:"",ok:0,bad:0,n:0,gold:0,lostF:0,boats:0,sc:0,streak:0,pos:0,er:0,text:"",next:"",dev:d(),cnt:{k:0,t:0},tl:[],kb:{},sy:F,free:F==="zah"?1:0,draw:y(E,S),note:"",noteT:0,idle:0,shown:-1,gone0:[],over3:[]},_.for!==E&&(Ot(),_.for=E),m.visible=!0,document.documentElement.classList.add("ryb-run"),Me(!0),v().visible=E!==3,E!==3&&At(),E===5&&!_.f1&&(_.f1=w("\u0422\u0438","#2b8a3e"),_.f2=w("\u0420\u0430\u043D\u0456\u0448\u0435","#1c7ed6")),_.f1&&(_.f1.visible=_.f2.visible=E===5),Vt(),E===5&&(_.f2.visible=!0),E===3?(O().visible=!0,P=.55):(P=0,_.rain&&(_.rain.visible=!1)),_.pool&&_.pool.forEach((U,G)=>{if(U.t=0,E===1&&G<7){U.role="shoal",U.m.scale.setScalar(.01);let Y=U.a;U.m.position.set(Math.cos(Y)*3,-.3,-5+Math.sin(Y)*2)}else U.role="off",U.m.visible=!1}),o.next=o.draw(),Tt(),r.bar.hidden=!1,r.btn.hidden=!0,i.say(mt()+" \u0427\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437 \u043F\u0435\u0440\u0448\u043E\u0457 \u043B\u0456\u0442\u0435\u0440\u0438."),i.setState("run"),ce()}function Tt(){o.text=o.next,o.next=o.draw(),o.pos=0,o.er=0,o.gone=!1,o.isGold=o.d===1&&o.streak>0&&o.streak%rt()===0,o.d===5&&(o.kg=o.text.length/10),o.d===3?vt():o.h=xt(o.isGold),Kt()}function vt(){o.boat&&o.gone0.push(o.boat);let E=A(),S=o.boats%2?1:-1;E.userData.t=0,E.userData.x0=S*zi(1.2,b()?1.8:4),E.userData.left=3,o.boat=E,E.position.set(E.userData.x0,0,-13),E.scale.setScalar(.01)}function Kt(){i.paintTarget(o.text,o.pos,"reel"+(o.text.length>26?" long":""));let E=o.d===1&&!o.gone&&(o.streak+1)%rt()===0&&o.er<=Qt();r.hint.innerHTML=`\u0434\u0430\u043B\u0456: <b>${o.next}</b>${E&&o.sy==="pid"?" \u2728":""}`}function Ct(E,S){o.note=E,o.noteT=1.3,o.nb=!!S,ee(1)}function ae(){return o.d===1?`\u{1F41F} ${o.n}${o.gold?` \xB7 \u2728 ${o.gold}`:""}`:o.d===3?`\u26F5 ${o.boats} \xB7 \u{1F41F} ${o.n}`:`\u2696\uFE0F ${Hr(o.sc)} \u043A\u0433`}function ee(E){let S=Math.ceil(Math.max(0,o.T-o.el));!E&&S===o.shown||(o.shown=S,r.msg.className="msg run"+(o.noteT>0&&o.nb?" bad":""),r.msg.textContent=`\u23F1 ${pv(S)} \xB7 ${ae()}${o.noteT>0?" \xB7 "+o.note:""}`)}function ce(){let E=te(0),S=Math.max(+(o.gh.tl[fi-1]||[0])[0]||1,10)*1.15,F=Math.max(S,o.ok*1.15);r.barI.style.width=Math.min(100,o.ok/F*100)+"%",r.barI.style.background=o.ok>=E?"#40c057":"#fab005";let U=Math.min(100,E/F*100);Pt.g.style.left=U+"%",Pt.g.firstChild.style.transform=`translateX(-${U}%)`}function z(E,S){if(!o||o.over)return!1;if(o.pause&&qt(),E===" "&&o.pos===0||(o.on||(o.on=!0,o.lt=performance.now(),o.idle=0,i.say(""),o.cnt[S]===0&&S!==o.dev&&(o.dev=S,Vt()),ee(1)),_t(),o.over&&!o.grace))return!0;o.cnt[S]++,o.idle=0;let F=o.text[o.pos],U=E===F;return i.stat(F,U),i.flashKey(U),U?(o.pos++,o.grace||o.ok++,a.click(),o.pos>=o.text.length?se():Kt()):o.grace||(o.bad++,o.kb[F]=(o.kb[F]||0)+1,Ue()),ce(),!0}function Ue(){if(o.er++,a.bad(),i.shake(r.tgt),o.streak=0,o.free&&(o.d===3?o.boat.userData.left>0:o.er>Qt())){o.free=0,o.er=Math.min(o.er,Qt()),o.d===3&&(o.er=0),SYLA.say("\u0412\u043E\u043B\u043E\u0441\u0456\u043D\u044C \u0443\u0442\u0440\u0438\u043C\u0430\u043B\u0430 \u0440\u0438\u0431\u0443! \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456");return}if(o.d===3){let E=o.boat.userData;if(i.cam(.35),E.left>0){E.left--,o.lostF++;let S=E.fish[E.left];t.attach(S),o.over3.push({f:S,t:0,p:S.position.clone()}),a.splash(),Ct("\u0445\u0432\u0438\u043B\u044F \u0437\u043C\u0438\u043B\u0430 \u0440\u0438\u0431\u0443",1)}return}o.er===Qt()+1&&!o.gone?(o.gone=!0,o.lostF++,Rt(o.h),o.h=null,a.lose(),Ct(o.d===5?"\u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F!":"\u0432\u0442\u0435\u043A\u043B\u0430!",1),o.d===5&&setTimeout(()=>{o&&!o.over&&o.gone&&Tt()},350)):o.gone||Ct(o.d===5?"\u0440\u0438\u0431\u0430 \u0441\u0456\u043F\u043D\u0443\u043B\u0430\u0441\u044F":"\u043E\u0431\u0435\u0440\u0435\u0436\u043D\u043E!",1)}function se(){if(o.d===3){let E=o.boat.userData;o.boats++,o.n+=E.left,E.out=0,ye(),Ct(E.left===3?"\u0443\u0432\u0435\u0441\u044C \u0443\u043B\u043E\u0432 \u0446\u0456\u043B\u0438\u0439!":E.left?`\u0434\u043E\u0432\u0435\u0437\u043B\u0438 ${E.left}`:"\u0447\u043E\u0432\u0435\u043D \u0443\u0434\u043E\u043C\u0430")}else if(!o.gone){o.n++,o.streak++;let E=o.h;if(E&&(E.role="fly",E.t=0,E.from=E.m.position.clone(),i.splash(E.m.position,16,.7),i.ring(E.m.position)),a.nibble(),o.d===5){let S=Math.round(o.text.length*(o.er?.6:1))/10;o.sc+=S,E&&i.keep(E.F,S),Ct(`+${Hr(S)} \u043A\u0433`),a.splash()}else o.isGold&&(o.gold++,a.bell(),Ct("\u0437\u043E\u043B\u043E\u0442\u0430!")),E&&i.keep(E.F)}if(o.h=null,o.grace){C();return}Tt(),ee(1)}let ye=()=>a.bell();function _t(){if(!o||!o.on||o.pause||o.over||o.grace)return;let E=performance.now(),S=(E-o.lt)/1e3;for(o.lt=E,o.el=Math.min(o.T,o.el+S),o.idle+=S;o.tl.length<Math.floor(o.el/o.T*fi+1e-6);)o.tl.push([o.ok,Math.round((o.d===5?o.sc:o.n)*10)/10]);if(o.el>=o.T){for(o.over=!0;o.tl.length<fi;)o.tl.push([o.ok,Math.round((o.d===5?o.sc:o.n)*10)/10]);o.sy==="chas"&&o.pos>0&&!o.gone&&!o.grace?(o.grace=1,o.over=!1,o.el=o.T,o.lock=E+4e3,o.pause="",Ct("\u0434\u043E\u043F\u0438\u0448\u0438!")):C()}else o.idle>20&&Se("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.")}function Se(E){!o||!o.on||o.pause||o.over||o.grace||(Ht(),o.pause=E,i.say("\u23F8 "+E))}function Ht(){let E=performance.now();o.el=Math.min(o.T-.05,o.el+(E-o.lt)/1e3),o.lt=E}function qt(){o.pause="",o.lt=performance.now(),o.idle=0,o.shown=-1,ee(1)}addEventListener("blur",()=>Se("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.")),document.addEventListener("visibilitychange",()=>{document.hidden&&Se("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.")}),i.mob&&i.mob.addEventListener("blur",()=>{o&&o.dev==="t"&&Se("\u041F\u0430\u0443\u0437\u0430. \u0422\u043E\u0440\u043A\u043D\u0438\u0441\u044C \u043E\u0437\u0435\u0440\u0430, \u0449\u043E\u0431 \u0434\u0440\u0443\u043A\u0443\u0432\u0430\u0442\u0438 \u0434\u0430\u043B\u0456.")});function C(){o.over=!0,o.grace=0;let E=o,S=E.ok+E.bad?Math.round(100*E.ok/(E.ok+E.bad)):0,F=Math.round(E.ok/E.d);r.hint.textContent="",r.tgt.innerHTML="",P=0,E.h&&(Rt(E.h),E.h=null);let U=u(),G=E.d+"-"+E.k+"-"+E.dev,Y={d:E.d,k:E.k,dev:E.dev,t:Date.now(),cpm:F,acc:S,n:E.n,sc:Math.round(E.sc*10)/10,b:E.boats,g:E.gold,l:E.lostF};E.old=f(E.d,E.k,E.dev),E.rec=Y,E.ok>=5&&(U.runs.push(Y),U.runs=U.runs.slice(-60),U.tl[G]=E.tl,U.dev=E.dev,s.set("ryb-chas",U),window.DANI&&DANI.add("druk",[Dc[E.d][1]+(E.dev==="t"?" (\u0442\u0435\u043B\u0435\u0444\u043E\u043D)":""),F,S,E.d])),i.setState("runend"),a.win(),i.say("\u23F1 \u0427\u0430\u0441! \u0420\u0430\u0445\u0443\u0454\u043C\u043E \u0443\u043B\u043E\u0432\u2026"),i.saved(),setTimeout(()=>{o===E&&M(E)},1200)}function M(E){let S=E.rec,F=E.prev,U=Dc[E.d],G=F?S.cpm-F.cpm:0,Y=F?S.acc-F.acc:0,Z=Fe=>Bi(Fe,"\u0437\u043D\u0430\u043A","\u0437\u043D\u0430\u043A\u0438","\u0437\u043D\u0430\u043A\u0456\u0432"),ct,et=!1;F?G>0?(et=!0,ct=`\u25B2 \u041D\u0430 ${G} ${Z(G)} \u0431\u0456\u043B\u044C\u0448\u0435, \u043D\u0456\u0436 \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 (${F.cpm})`):Y>0?(et=!0,ct=`\u25B2 \u0422\u043E\u0447\u043D\u0456\u0441\u0442\u044C \u0437\u0440\u043E\u0441\u043B\u0430: \u0431\u0443\u043B\u043E ${F.acc}%, \u0441\u0442\u0430\u043B\u043E ${S.acc}%`):G===0?ct=`\u0421\u0442\u0456\u043B\u044C\u043A\u0438 \u0436, \u044F\u043A \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 (${F.cpm})`:ct=`\u041C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u0431\u0443\u043B\u043E ${F.cpm}. \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435 \u0440\u0430\u0437!`:ct=S.cpm>Iu[E.k]?(et=!0,`\u0422\u0438 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 \u0411\u0456\u0442\u0430 (${Iu[E.k]}). \u041D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u0437\u043C\u0430\u0433\u0430\u0439\u0441\u044F \u0437 \u0446\u0438\u043C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C.`):"\u0426\u0435 \u0442\u0432\u0456\u0439 \u043F\u0435\u0440\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442. \u041D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u0437\u043C\u0430\u0433\u0430\u0439\u0441\u044F \u0437 \u043D\u0438\u043C.";let J=E.old.reduce((Fe,Oe)=>Math.max(Fe,Oe.cpm),0),gt=E.old.length>0&&S.cpm>J;et&&(gt||!F)&&E.sy==="sts"&&SYLA.salut();let Ft=E.d===1?[S.n+(S.g?` <i>\u2728${S.g}</i>`:""),Bi(S.n,"\u0440\u0438\u0431\u043A\u0430","\u0440\u0438\u0431\u043A\u0438","\u0440\u0438\u0431\u043E\u043A")]:E.d===3?[S.b,Bi(S.b,"\u0447\u043E\u0432\u0435\u043D \u0443\u0434\u043E\u043C\u0430","\u0447\u043E\u0432\u043D\u0438 \u0432\u0434\u043E\u043C\u0430","\u0447\u043E\u0432\u043D\u0456\u0432 \u0443\u0434\u043E\u043C\u0430")]:[Hr(S.sc),"\u043A\u0433 \u0443\u043B\u043E\u0432\u0443"],ut=Object.keys(E.kb).sort((Fe,Oe)=>E.kb[Oe]-E.kb[Fe])[0],ie=F&&E.gh.tl&&!E.gh.bit?E.gh.tl:null,be=E.d===5?5:6,Gn=(Fe,Oe)=>{let ra=fi/be,aa=qi=>qi<=0?0:+(Fe[qi-1]||[0])[0];return(aa((Oe+1)*ra)-aa(Oe*ra))/(E.T/be)*60},ea=[...Array(be)].map((Fe,Oe)=>[Gn(E.tl,Oe),ie?Gn(ie,Oe):0]),Js=Math.max(10,...ea.flat()),th=ea.map(([Fe,Oe])=>`<span>${ie?`<u style="height:${Math.round(Oe/Js*100)}%"></u>`:""}<i style="height:${Math.max(3,Math.round(Fe/Js*100))}%"></i></span>`).join(""),na=E.d===5&&E.old.length?[...E.old,S].sort((Fe,Oe)=>Oe.sc-Fe.sc).slice(0,3):null,ia=!!window.DANI&&DANI.G.druk&&DANI.ready("druk"),Vn=W(),Xi=l("#card");Xi.hidden=!1,Xi.className="ov run",Xi.innerHTML=`<div class="cd rc" role="dialog" aria-label="\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0437\u0430\u0457\u0437\u0434\u0443"><div class="ct">${U[0]} ${U[1]} \xB7 ${E.d} ${Bi(E.d,"\u0445\u0432\u0438\u043B\u0438\u043D\u0430","\u0445\u0432\u0438\u043B\u0438\u043D\u0438","\u0445\u0432\u0438\u043B\u0438\u043D")} \xB7 ${E.k} \u043A\u043B\u0430\u0441${E.dev==="t"?" \xB7 \u0442\u0435\u043B\u0435\u0444\u043E\u043D":""}</div>
 <div class="rn"><b>${S.cpm}</b><span>${Z(S.cpm)}<br>\u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443</span></div><div class="rv${et?" up":""}">${gt?"\u{1F3C5} \u0422\u0432\u0456\u0439 \u0440\u0435\u043A\u043E\u0440\u0434! ":""}${ct}</div>
 <div class="r3"><div><b>${S.acc}%</b>\u0442\u043E\u0447\u043D\u0456\u0441\u0442\u044C</div><div><b>${Ft[0]}</b>${Ft[1]}</div><div>${ut?`<b><kbd>${ut===" "?"\u041F\u0440\u043E\u0431\u0456\u043B":ut.toUpperCase()}</kbd></b>\u0446\u044F \u043A\u043B\u0430\u0432\u0456\u0448\u0430 \u043D\u0430\u0439\u0432\u0430\u0436\u0447\u0430`:"<b>\u2713</b>\u0431\u0435\u0437 \u043F\u043E\u043C\u0438\u043B\u043E\u043A"}</div></div>
 <div class="rt"><div class="rb" aria-hidden="true">${th}</div><small>${ie?"\u0422\u0435\u043C\u043F \u0437\u0430\u0457\u0437\u0434\u0443. \u041A\u043E\u043D\u0442\u0443\u0440: \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443":"\u0422\u0432\u0456\u0439 \u0442\u0435\u043C\u043F \u0432\u0456\u0434 \u0441\u0442\u0430\u0440\u0442\u0443 \u0434\u043E \u0444\u0456\u043D\u0456\u0448\u0443"}</small></div>
 ${na?`<div class="rp">${na.map((Fe,Oe)=>`<span${Fe===S?' class="me"':""}>${["\u{1F947}","\u{1F948}","\u{1F949}"][Oe]} ${Hr(Fe.sc)} \u043A\u0433</span>`).join("")}</div>`:""}${Vn?'<div class="rv up">\u{1F3EE} \u0423\u0441\u0456 \u0442\u0440\u0438 \u0437\u0430\u0457\u0437\u0434\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E: \u0442\u0435\u0431\u0435 \u0447\u0435\u043A\u0430\u0454 \u0442\u0440\u043E\u0444\u0435\u0439!</div>':""}
 <div class="rx"><button type="button" id="cNext">\u23F1 \u0429\u0435 \u0440\u0430\u0437</button><button type="button" class="sec" id="cOther">\u0406\u043D\u0448\u0438\u0439 \u0437\u0430\u0457\u0437\u0434</button>${ia?`<button type="button" class="sec" id="cTab">${DANI.G.druk.btn}</button>`:'<button type="button" class="sec" id="cPhoto">\u{1F4F8} \u0413\u0440\u0430\u043C\u043E\u0442\u0430 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A</button>'}</div></div>`,i.say(""),r.bar.hidden=!0,i.mob&&i.mob.blur(),E.cardAt=performance.now(),i.setState("card");let sa=()=>{Xi.hidden=!0,Vn&&window.TROF&&TROF.award("likhtar")};l("#cNext").onclick=()=>{if(performance.now()-E.cardAt<700)return;let Fe=E.d,Oe=E.k;if(sa(),Vn){pt(),i.pick();return}ft(Fe,Oe),i.focus()},l("#cOther").onclick=()=>{sa(),pt(),i.pick()},ia?l("#cTab").onclick=Fe=>DANI.offer("druk",Fe.currentTarget):l("#cPhoto").onclick=()=>ht(E)}function W(){try{let E=JSON.parse(localStorage.getItem("trofei")||"{}")||{},S=u().runs;return!!window.TROF&&!!TROF.by("likhtar")&&!E.likhtar&&[1,3,5].every(F=>S.some(U=>U.d===F))}catch{return!1}}function ht(E){let S=E.rec,F=document.createElement("canvas");F.width=F.height=1080;let U=F.getContext("2d");i.shot(U,1080);let G=U.createLinearGradient(0,0,0,1080);G.addColorStop(0,"rgba(6,32,48,.55)"),G.addColorStop(.5,"rgba(6,32,48,.78)"),G.addColorStop(1,"rgba(6,32,48,.9)"),U.fillStyle=G,U.fillRect(0,0,1080,1080),U.strokeStyle="#ffd43b",U.lineWidth=14,U.strokeRect(34,34,1012,1012),U.textAlign="center";let Y=(ct,et,J,gt)=>{U.font=J,U.fillStyle=gt,U.fillText(ct,540,et)},Z=E.d+" "+Bi(E.d,"\u0445\u0432\u0438\u043B\u0438\u043D\u0430","\u0445\u0432\u0438\u043B\u0438\u043D\u0438","\u0445\u0432\u0438\u043B\u0438\u043D");Y("\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0430 \u0447\u0430\u0441",170,"800 64px Unbounded, Nunito, sans-serif","#ffd43b"),Y(`${Dc[E.d][1]} \xB7 ${Z} \xB7 ${E.k} \u043A\u043B\u0430\u0441`,245,"800 42px Nunito, sans-serif","#e7f5ff"),Y(String(S.cpm),560,"800 300px Unbounded, Nunito, sans-serif","#ffffff"),Y(Bi(S.cpm,"\u0437\u043D\u0430\u043A","\u0437\u043D\u0430\u043A\u0438","\u0437\u043D\u0430\u043A\u0456\u0432")+" \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443",650,"800 58px Nunito, sans-serif","#ffffff"),Y(`\u0422\u043E\u0447\u043D\u0456\u0441\u0442\u044C ${S.acc}%`,780,"800 64px Nunito, sans-serif","#8ce99a"),Y(E.d===1?`${S.n} ${Bi(S.n,"\u0440\u0438\u0431\u043A\u0430","\u0440\u0438\u0431\u043A\u0438","\u0440\u0438\u0431\u043E\u043A")} \u0443 \u0441\u0430\u0434\u043A\u0443`:E.d===3?`${S.b} ${Bi(S.b,"\u0447\u043E\u0432\u0435\u043D","\u0447\u043E\u0432\u043D\u0438","\u0447\u043E\u0432\u043D\u0456\u0432")} \u0431\u0456\u043B\u044F \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0456`:`\u0423\u043B\u043E\u0432 ${Hr(S.sc)} \u043A\u0433`,860,"800 50px Nunito, sans-serif","#ffffff"),Y(new Date(S.t).toLocaleDateString("uk-UA")+" \xB7 urokinfo",975,"700 38px Nunito, sans-serif","#a5d8ff"),i.toBag(F,`\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0430 \u0447\u0430\u0441: ${S.cpm} ${Bi(S.cpm,"\u0437\u043D\u0430\u043A","\u0437\u043D\u0430\u043A\u0438","\u0437\u043D\u0430\u043A\u0456\u0432")} \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443`)}function st(E,S){if(V(E),!o||(_t(),!o))return!1;o.grace&&performance.now()>o.lock&&C(),o.noteT>0&&(o.noteT-=E,o.noteT<=0&&(o.shown=-1)),o.on&&!o.pause&&!o.over&&(ee(),ce());let F=_.net;if(F&&F.visible){let G=Q();F.position.set(G.x,i.W(G.x,G.z,S),G.z),F.rotation.set(Math.sin(S*1.2)*.05,S*.1,Math.cos(S)*.05)}_.pool&&_.pool.forEach(G=>kt(G,E,S));let U=null;if(o.h&&(U=(o.h.m.userData.mouth||o.h.m).getWorldPosition(it)),o.d===3){let G=o.el/o.T;P=o.over?0:o.on?G<.33?.55:G<.66?.8:1:.45;let Y=_.rain;if(Y&&k>.35){let et=Y.geometry.attributes.position.array;for(let J=0;J<et.length;J+=6)et[J+1]-=E*13,et[J]-=E*1.6,et[J+1]<-.2&&(et[J+1]=zi(7,10),et[J]=zi(-8,10)),et[J+3]=et[J]+.05,et[J+4]=et[J+1]+.42,et[J+5]=et[J+2];Y.geometry.attributes.position.needsUpdate=!0}!c&&o.on&&!o.over&&G>.5&&($-=E,$<0&&($=zi(11,18),H=1,i.thunder()));let Z=o.boat,ct=(et,J,gt,Ft)=>{let ut=et.userData;ut.t+=E,et.scale.setScalar(Math.min(1,et.scale.x+E*2.5)),et.position.x+=(J-et.position.x)*Math.min(1,E*(Ft?3:4)),et.position.z+=(gt-et.position.z)*Math.min(1,E*(Ft?3:4)),et.position.y=i.W(et.position.x,et.position.z,S)-.02,et.rotation.set(Math.sin(S*1.7+ut.x0)*.14*(1+k),-Math.PI/2+.45*(ut.x0>0?-1:1)+(Ft?.9:0),Math.sin(S*2.1+ut.x0)*.12*(1+k))};if(Z){let et=o.pos/o.text.length,J=b()?-2.6:-1.6;o.over?ct(Z,Z.position.x,Z.position.z):ct(Z,pi(Z.userData.x0,b()?0:.2,et),pi(-11.5,J,et)),Z.updateMatrixWorld(),U=it.copy(Z.userData.bow).applyMatrix4(Z.matrixWorld)}o.gone0.forEach(et=>{ct(et,b()?4.5:7.5,1.5,1),et.userData.out=(et.userData.out||0)+E}),o.gone0=o.gone0.filter(et=>et.userData.out<1.6?!0:(dt(et),!1)),o.over3.forEach(et=>{et.t+=E;let J=Math.min(1,et.t/.8);et.f.position.set(et.p.x-1.4*J,pi(et.p.y,-.4,J)+Math.sin(J*Math.PI)*1.3,et.p.z+.8*J),et.f.rotation.z=J*5,J>=1&&!et.end&&(et.end=1,i.splash(K.set(et.f.position.x,0,et.f.position.z),16,.7),t.remove(et.f))}),o.over3=o.over3.filter(et=>!et.end)}if(o.d===5&&_.f1){let G=b(),Y=te(1),Z=Math.max(4,o.sc,+(o.gh.tl[fi-1]||[])[1]||0)*1.05;[[_.f1,o.sc,G?-1.75:-4.1],[_.f2,Y,G?-.55:-2.5]].forEach(([ct,et,J],gt)=>{let Ft=ct.userData,ut=G?-4.2:-3.2;ct.position.set(J,i.W(J,ut,S)+.05,ut),ct.rotation.z=Math.sin(S*1.1+gt)*.03,ct.scale.setScalar(G?.62:1),Ft.y+=(.7+et/Z*2.6-Ft.y)*Math.min(1,E*3),Ft.f.position.y=Ft.y,Ft.set(Hr(et)+" \u043A\u0433");let ie=Ft.f.geometry.attributes.position;for(let be=0;be<ie.count;be++)ie.setZ(be,Math.sin(Ft.base[be*3]*4-S*5+gt)*.09*Ft.base[be*3]);ie.needsUpdate=!0})}return U&&!o.over?U:null}function dt(E){m.remove(E),E.traverse(S=>{S.geometry&&S.geometry.dispose(),S.material&&S.material!==void 0&&(S.material.map&&S.material.map!==_.gt&&S.material.map.dispose(),S.material.dispose())})}function pt(){o&&(o.boat&&dt(o.boat),o.gone0.forEach(dt),o.over3.forEach(E=>t.remove(E.f))),o=null,P=0,document.documentElement.classList.remove("ryb-run"),m.visible=!1,_.rain&&(_.rain.visible=!1),Me(!1),r.bar.hidden=!0,r.hint.textContent=""}function tt(E){let S=d();return[1,3,5].map(F=>{let U=p(F,E,S),G=Dc[F];return`<button type="button" data-d="${F}">${G[0]} ${F} \u0445\u0432<small><b>${G[1]}</b>${G[2]}${U?`<br>\u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 ${U.cpm}`:""}</small></button>`}).join("")}function nt(E){let S=d(),F=[1,3,5].map(U=>{let G=f(U,E,S).reduce((Y,Z)=>Math.max(Y,Z.cpm),0);return G?`${U} \u0445\u0432: <b>${G}</b>`:""}).filter(Boolean);return F.length?`\u23F1 \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0435 \u043D\u0430 \u0447\u0430\u0441, \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432 \xB7 ${F.join(" \xB7 ")}`:""}return{start:ft,stop:pt,onChar:z,tick:st,menu:tt,bests:nt,hold:Se,get active(){return!!o},get run(){return o},get prog(){return o&&o.text?o.pos/o.text.length:0},get wx(){return k},test:{skip(E){o&&(o.el+=E)}}}}function Pu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new fe;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,p,h),o+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let p=Dp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Dp(i){let t,e,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Be(a,e,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);l.setComponent(f+u,p,y)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var ne=i=>document.querySelector(i),Vi={Backquote:"'",KeyQ:"\u0439",KeyW:"\u0446",KeyE:"\u0443",KeyR:"\u043A",KeyT:"\u0435",KeyY:"\u043D",KeyU:"\u0433",KeyI:"\u0448",KeyO:"\u0449",KeyP:"\u0437",BracketLeft:"\u0445",BracketRight:"\u0457",Backslash:"\u0491",KeyA:"\u0444",KeyS:"\u0456",KeyD:"\u0432",KeyF:"\u0430",KeyG:"\u043F",KeyH:"\u0440",KeyJ:"\u043E",KeyK:"\u043B",KeyL:"\u0434",Semicolon:"\u0436",Quote:"\u0454",KeyZ:"\u044F",KeyX:"\u0447",KeyC:"\u0441",KeyV:"\u043C",KeyB:"\u0438",KeyN:"\u0442",KeyM:"\u044C",Comma:"\u0431",Period:"\u044E",Slash:".",Space:" ",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",Minus:"-",Equal:"="},kc={Digit1:"!",Digit2:'"',Digit3:"\u2116",Digit4:";",Digit5:"%",Digit6:":",Digit7:"?",Digit8:"*",Digit9:"(",Digit0:")",Minus:"_",Equal:"+",Slash:","},mv={lp:"\u043B\u0456\u0432\u0438\u0439 \u043C\u0456\u0437\u0438\u043D\u0435\u0446\u044C",lr:"\u043B\u0456\u0432\u0438\u0439 \u0431\u0435\u0437\u0456\u043C\u0435\u043D\u043D\u0438\u0439",lm:"\u043B\u0456\u0432\u0438\u0439 \u0441\u0435\u0440\u0435\u0434\u043D\u0456\u0439",li:"\u043B\u0456\u0432\u0438\u0439 \u0432\u043A\u0430\u0437\u0456\u0432\u043D\u0438\u0439",ri:"\u043F\u0440\u0430\u0432\u0438\u0439 \u0432\u043A\u0430\u0437\u0456\u0432\u043D\u0438\u0439",rm:"\u043F\u0440\u0430\u0432\u0438\u0439 \u0441\u0435\u0440\u0435\u0434\u043D\u0456\u0439",rr:"\u043F\u0440\u0430\u0432\u0438\u0439 \u0431\u0435\u0437\u0456\u043C\u0435\u043D\u043D\u0438\u0439",rp:"\u043F\u0440\u0430\u0432\u0438\u0439 \u043C\u0456\u0437\u0438\u043D\u0435\u0446\u044C",th:"\u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043F\u0430\u043B\u0435\u0446\u044C"},Up={};[["lp","Backquote Digit1 KeyQ KeyA KeyZ"],["lr","Digit2 KeyW KeyS KeyX"],["lm","Digit3 KeyE KeyD KeyC"],["li","Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB"],["ri","Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM"],["rm","Digit8 KeyI KeyK Comma"],["rr","Digit9 KeyO KeyL Period"],["rp","Digit0 Minus Equal KeyP BracketLeft BracketRight Semicolon Quote Slash Backslash"],["th","Space"]].forEach(([i,t])=>t.split(" ").forEach(e=>Up[e]=i));function Fp(i){if(i==null)return null;let t=i.toLowerCase();for(let e in Vi)if(Vi[e]===i)return{c:e,sh:!1};for(let e in kc)if(kc[e]===i)return{c:e,sh:!0};for(let e in Vi)if(Vi[e]===t&&t!==i)return{c:e,sh:!0};return null}var hn={get(i,t){try{let e=localStorage.getItem(i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},Hi=hn.get("kbd-stat",{});function Bu(i,t){window.GL&&!ln()&&!Si()&&GL.cnt(t?"ok":"bad",1,t?null:i===" "?"\u043F\u0440\u043E\u0431\u0456\u043B":i);let e=Fp(i);if(!e)return;let n=Hi[e.c]||(Hi[e.c]={n:0,e:0});n.n++,t||n.e++,hn.set("kbd-stat",Hi)}function Op(i){return Object.keys(Hi).filter(t=>Vi[t]&&/[а-яіїєґ]/.test(Vi[t])&&Hi[t].n>=3).sort((t,e)=>Hi[e].e/Hi[e].n-Hi[t].e/Hi[t].n).slice(0,i).map(t=>Vi[t])}var Zs={2:{bait:1,spc:2.2,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F",t:[["\u043C\u0430","\u043B\u0430","\u043D\u0430","\u0440\u0430","\u043E\u043A","\u0443\u0441","\u043B\u0456","\u043A\u043E","\u0442\u043E","\u043C\u0438","\u0432\u043E","\u0434\u0443","\u0441\u0435","\u043A\u0430","\u043D\u0456","\u043C\u043E","\u0432\u0456","\u043F\u0430","\u0434\u0430","\u0441\u043E","\u0440\u044F","\u0442\u0443","\u043B\u0435","\u0430\u043A","\u043E\u0440","\u0430\u043F","\u0432\u0456","\u0441\u0443","\u0440\u043E","\u043D\u0443","\u044F\u043C","\u0435\u043D","\u0456\u0440","\u043E\u043B","\u0430\u0441","\u0443\u043A","\u0440\u0438","\u0442\u0438","\u0434\u0435","\u043C\u0456","\u043F\u0443","\u0441\u044F","\u0432\u0435","\u0440\u0435"],["\u043A\u0456\u0442","\u043B\u0456\u0441","\u0441\u043E\u043C","\u0440\u0430\u043A","\u043C\u0430\u043A","\u043E\u043A\u043E","\u0434\u0443\u0431","\u0441\u0430\u0434","\u043B\u0443\u043A","\u0441\u0456\u043A","\u0434\u0456\u043C","\u043C\u043E\u0445","\u043B\u0438\u043D","\u043D\u0456\u0441","\u0440\u043E\u0442","\u0441\u043E\u043D","\u0434\u0438\u043C","\u043F\u0435\u0441","\u043C\u0435\u0434","\u0441\u0438\u0440","\u043B\u0435\u0432","\u0432\u0443\u0441","\u043F\u0430\u043D","\u043B\u0430\u0434","\u0441\u043E\u0432\u0430","\u043A\u0438\u0442","\u0440\u0443\u043A\u0430","\u043D\u043E\u0433\u0430","\u043C\u0430\u043C\u0430","\u0442\u0430\u0442\u043E","\u0432\u043E\u0434\u0430","\u043B\u0456\u0442\u043E","\u043D\u0435\u0431\u043E","\u043B\u0438\u043C\u043E\u043D","\u0434\u0435\u0440\u0435\u0432\u043E","\u043C\u043E\u043B\u043E\u043A\u043E","\u0440\u0430\u043D\u043E\u043A","\u0432\u043E\u0440\u043E\u043D\u0430","\u0441\u043E\u043D\u0446\u0435","\u043C\u0456\u0441\u0442\u043E","\u043F\u0430\u0440\u043A","\u043A\u0430\u0432\u0443\u043D","\u043F\u0435\u0440\u043E","\u043F\u0435\u043D\u0430\u043B","\u043F\u0430\u043F\u0456\u0440","\u0432\u0435\u0434\u043C\u0456\u0434\u044C","\u0434\u044F\u0442\u0435\u043B","\u043B\u0435\u043B\u0435\u043A\u0430","\u043C\u043E\u0440\u043A\u0432\u0430","\u043F\u0438\u0440\u0456\u0433","\u0441\u043E\u0431\u0430\u043A\u0430","\u0440\u0430\u043A\u0435\u0442\u0430","\u043F\u0456\u0441\u043E\u043A"],["\u0440\u0438\u0431\u0430","\u0447\u043E\u0432\u0435\u043D","\u0432\u0443\u0434\u043A\u0430","\u0440\u0456\u0447\u043A\u0430","\u0441\u0442\u0430\u0432\u043E\u043A","\u043A\u0430\u0447\u043A\u0430","\u043C\u0456\u0442\u043A\u0430","\u043E\u0441\u043E\u043A\u0430","\u043B\u0430\u0442\u0430\u0442\u0442\u044F","\u043A\u043E\u043C\u0430\u0440","\u0432\u0435\u0441\u043B\u043E","\u043A\u043E\u0448\u0438\u043A","\u0441\u0456\u0442\u043A\u0430","\u043C\u0443\u043B\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433","\u0442\u0438\u0445\u0438\u0439 \u0440\u0430\u043D\u043E\u043A","\u0441\u0438\u043D\u0454 \u043D\u0435\u0431\u043E","\u043C\u043E\u043A\u0440\u0438\u0439 \u043F\u0456\u0441\u043E\u043A","\u043C\u0430\u043B\u0438\u0439 \u043E\u043A\u0443\u043D\u044C","\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F","\u0441\u0442\u0430\u0440\u0438\u0439 \u0434\u0443\u0431","\u0442\u0435\u043F\u043B\u0438\u0439 \u0432\u0456\u0442\u0435\u0440","\u0441\u0440\u0456\u0431\u043D\u0430 \u043F\u043B\u0456\u0442\u043A\u0430","\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430","\u0441\u043E\u043D\u043D\u0435 \u043E\u0437\u0435\u0440\u043E","\u0437\u0435\u043B\u0435\u043D\u0430 \u0440\u044F\u0441\u043A\u0430","\u0431\u0456\u043B\u0438\u0439 \u043B\u0435\u043B\u0435\u043A\u0430","\u043A\u043E\u043B\u044C\u043E\u0440\u043E\u0432\u0456 \u043A\u0430\u043C\u0456\u043D\u0446\u0456","\u0441\u043C\u0430\u0447\u043D\u0438\u0439 \u043F\u0438\u0440\u0456\u0433","\u043C\u0430\u043C\u0430 \u0432\u0430\u0440\u0438\u0442\u044C \u044E\u0448\u043A\u0443","\u0442\u0430\u0442\u043E \u043D\u0435\u0441\u0435 \u0432\u0443\u0434\u043A\u0443","\u043A\u0456\u0442 \u0441\u043F\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456"]]},3:{bait:2,spc:1.5,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448",t:[["\u043A\u0456\u0442","\u0441\u043E\u043C","\u0440\u0430\u043A","\u043B\u0456\u0441","\u043C\u0430\u043A","\u043B\u0438\u043D","\u0441\u0442\u0430\u0432\u043E\u043A","\u0432\u0443\u0434\u043A\u0430","\u043F\u043B\u0456\u0442\u043A\u0430","\u043E\u043A\u0443\u043D\u044C","\u0431\u0435\u0440\u0435\u0433","\u0432\u0435\u0441\u043B\u043E","\u043A\u0430\u0447\u043A\u0430","\u0433\u0430\u0447\u043E\u043A","\u0442\u0440\u0430\u0432\u0430","\u0445\u0432\u0438\u043B\u044F","\u0447\u043E\u0432\u0435\u043D","\u043F\u0456\u0441\u043E\u043A","\u0440\u0430\u043D\u043E\u043A","\u0436\u0430\u0431\u0430","\u043C\u0456\u0441\u0442","\u043B\u0456\u043B\u0456\u044F","\u043E\u0437\u0435\u0440\u043E","\u0432\u0456\u0442\u0435\u0440"],["\u0442\u0438\u0445\u0430 \u0432\u043E\u0434\u0430","\u0441\u0438\u043D\u044F \u0440\u0456\u0447\u043A\u0430","\u0437\u0435\u043B\u0435\u043D\u0438\u0439 \u043B\u0438\u0441\u0442","\u043C\u043E\u043A\u0440\u0438\u0439 \u0447\u043E\u0432\u0435\u043D","\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430","\u0448\u0432\u0438\u0434\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C","\u0442\u0435\u043F\u043B\u0438\u0439 \u0440\u0430\u043D\u043E\u043A","\u0440\u0430\u043D\u043D\u044F \u0437\u043E\u0440\u044F","\u0441\u0440\u0456\u0431\u043D\u0430 \u043F\u043B\u0456\u0442\u043A\u0430","\u0432\u0438\u0441\u043E\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433","\u0433\u043B\u0438\u0431\u043E\u043A\u0430 \u044F\u043C\u0430","\u0441\u0442\u0430\u0440\u0438\u0439 \u043C\u0456\u0441\u0442","\u0431\u0456\u043B\u0430 \u043B\u0456\u043B\u0456\u044F","\u0441\u0432\u0456\u0436\u0438\u0439 \u0432\u0456\u0442\u0435\u0440","\u043C\u0430\u043B\u0438\u0439 \u043A\u0430\u0440\u0430\u0441\u044C","\u0433\u0443\u0441\u0442\u0430 \u0442\u0440\u0430\u0432\u0430","\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F","\u0436\u043E\u0432\u0442\u0438\u0439 \u043F\u0456\u0441\u043E\u043A"],["\u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0432\u0441\u0442\u0430\u0454 \u0440\u0430\u043D\u043E","\u043E\u043A\u0443\u043D\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043E\u0447\u0435\u0440\u0435\u0442\u0456","\u0432\u043E\u0434\u0430 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456","\u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u043B\u0435\u0442\u0438\u0442\u044C \u0447\u0430\u043F\u043B\u044F","\u0442\u0430\u0442\u043E \u0432\u0437\u044F\u0432 \u043D\u043E\u0432\u0443 \u0432\u0443\u0434\u043A\u0443","\u043C\u0438 \u0441\u0438\u0434\u0438\u043C\u043E \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456","\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043F\u0456\u0440\u043D\u0443\u0432 \u043F\u0456\u0434 \u0432\u043E\u0434\u0443","\u043A\u0430\u0440\u0430\u0441\u044C \u043B\u044E\u0431\u0438\u0442\u044C \u0442\u0435\u043F\u043B\u0443 \u0432\u043E\u0434\u0443","\u0441\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C \u043D\u0430\u0434 \u043B\u0456\u0441\u043E\u043C","\u0447\u043E\u0432\u0435\u043D \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0445\u0432\u0438\u043B\u044F\u0445","\u0436\u0430\u0431\u0430 \u0441\u0442\u0440\u0438\u0431\u043D\u0443\u043B\u0430 \u0443 \u0432\u043E\u0434\u0443","\u0432\u0456\u0442\u0435\u0440 \u0433\u043E\u0439\u0434\u0430\u0454 \u043E\u0447\u0435\u0440\u0435\u0442"]]},4:{bait:3,spc:1.1,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448\u0447\u0445\u0436\u044E\u0446\u0449\u0457\u0454\u0444",t:[["\u041E\u043A\u0443\u043D\u044C \u043A\u043B\u044E\u0454.","\u0422\u0438\u0445\u0430 \u0432\u043E\u0434\u0430.","\u0420\u0430\u043D\u043E\u043A \u043D\u0430 \u043E\u0437\u0435\u0440\u0456.","\u041E\u0441\u044C \u0456 \u0449\u0443\u043A\u0430!","\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u0442\u043E\u043D\u0435.","\u041F\u043B\u0456\u0442\u043A\u0430 \u0441\u0440\u0456\u0431\u043D\u0430.","\u0422\u044F\u0433\u043D\u0438 \u0441\u0438\u043B\u044C\u043D\u0456\u0448\u0435!","\u0427\u0430\u043F\u043B\u044F \u043B\u0435\u0442\u0438\u0442\u044C.","\u0425\u0432\u0438\u043B\u044F \u0431\u0456\u0436\u0438\u0442\u044C.","\u041B\u0438\u043D \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F.","\u0421\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C.","\u0412\u0443\u0434\u043A\u0430 \u0433\u043D\u0435\u0442\u044C\u0441\u044F.","\u041A\u043B\u044E\u0454 \u043A\u0430\u0440\u0430\u0441\u044C!","\u0428\u0443\u043C\u0438\u0442\u044C \u043E\u0447\u0435\u0440\u0435\u0442.","\u0427\u0438\u0441\u0442\u0438\u0439 \u0441\u0442\u0430\u0432\u043E\u043A."],["\u0411\u0456\u0442 \u043B\u043E\u0432\u0438\u0442\u044C \u0440\u0438\u0431\u0443.","\u041D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0442\u0443\u043C\u0430\u043D.","\u0429\u0443\u043A\u0430 \u043B\u044E\u0431\u0438\u0442\u044C \u0433\u043B\u0438\u0431\u0438\u043D\u0443.","\u0421\u043E\u043C \u0436\u0438\u0432\u0435 \u043F\u0456\u0434 \u043A\u043E\u0440\u0447\u0435\u043C.","\u041B\u044F\u0449 \u043A\u043B\u044E\u0454 \u043D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443.","\u0422\u0430\u0442\u043E \u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0440\u0438\u0431\u0443.","\u0427\u043E\u0432\u0435\u043D \u043F\u043B\u0438\u0432\u0435 \u0434\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430.","\u041C\u0438 \u0432\u0437\u044F\u043B\u0438 \u0447\u0435\u0440\u0432'\u044F\u0447\u043A\u0456\u0432.","\u041E\u043A\u0443\u043D\u044C \u0432\u0438\u0441\u0442\u0440\u0438\u0431\u043D\u0443\u0432 \u0437 \u0432\u043E\u0434\u0438.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u0432\u0430\u0440\u0438\u0432 \u044E\u0448\u043A\u0443.","\u041D\u0430 \u0433\u0430\u0447\u043A\u0443 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u043F\u043B\u0456\u0442\u043A\u0430.","\u0412\u0456\u0442\u0435\u0440 \u0436\u0435\u043D\u0435 \u0445\u0432\u0438\u043B\u0456.","\u0427\u0430\u0439\u043A\u0430 \u043A\u0440\u0443\u0436\u043B\u044F\u0454 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u044E.","\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043B\u0435\u0434\u044C \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F."],["\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0441\u0442\u043E\u0457\u0442\u044C \u0433\u0443\u0441\u0442\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.","\u0421\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0454.","\u041A\u0430\u0440\u0430\u0441\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u0435\u0440\u0435\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F.","\u0411\u0456\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0456\u0441\u0442\u043A\u0430 \u043A\u043B\u044E\u0454 \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C.","\u0414\u0456\u0434\u0443\u0441\u044C \u043D\u0430\u0432\u0447\u0438\u0432 \u043C\u0435\u043D\u0435 \u0432'\u044F\u0437\u0430\u0442\u0438 \u0433\u0430\u0447\u043E\u043A.","\u0421\u043E\u043D\u0446\u0435 \u0437\u043E\u043B\u043E\u0442\u0438\u0442\u044C \u0432\u043E\u0434\u0443 \u0432 \u0442\u0438\u0445\u0456\u0439 \u0437\u0430\u0442\u043E\u0446\u0456.","\u0429\u0443\u043A\u0430 \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.","\u041C\u0438 \u0432\u0456\u0434\u043F\u0443\u0441\u0442\u0438\u043B\u0438 \u043C\u0430\u043B\u0443 \u0440\u0438\u0431\u043A\u0443 \u043D\u0430\u0437\u0430\u0434 \u0443 \u0440\u0456\u0447\u043A\u0443.","\u041F\u0456\u0434 \u0432\u0435\u0447\u0456\u0440 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u044E \u043B\u0456\u0442\u0430\u044E\u0442\u044C \u043B\u0430\u0441\u0442\u0456\u0432\u043A\u0438.","\u0427\u0438\u0441\u0442\u0438\u0439 \u0431\u0435\u0440\u0435\u0433 \u0440\u0430\u0434\u0443\u0454 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u0440\u0438\u0431\u0430\u043B\u043A\u0443."]]},5:{bait:3,spc:.85,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448\u0447\u0445\u0436\u044E\u0446\u0449\u0457\u0454\u0444\u0439\u0491",t:[["\u0424\u0430\u0439\u043B \u0437\u0431\u0435\u0440\u0456\u0433\u0441\u044F.","\u0420\u0438\u0431\u0430 \u043A\u043B\u044E\u0454!","\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0430\u0434\u0456\u0439\u043D\u0438\u0439?","\u0422\u0438\u0441\u043D\u0438 \u043F\u0440\u043E\u0431\u0456\u043B.","\u041F\u0430\u043F\u043A\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u044F.","\u0411\u0456\u0442 \u043F\u0440\u0430\u0446\u044E\u0454.","\u041C\u0438\u0448\u0430 \u043A\u043B\u0430\u0446\u043D\u0443\u043B\u0430.","\u041D\u043E\u0432\u0438\u0439 \u0441\u043B\u0430\u0439\u0434.","\u0412\u0443\u0434\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430.","\u0421\u0430\u0439\u0442 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E.","\u0490\u0430\u043D\u043E\u043A \u0431\u0456\u043B\u044F \u0432\u043E\u0434\u0438.","\u041A\u0443\u0440\u0441\u043E\u0440 \u0431\u043B\u0438\u043C\u0430\u0454.","\u041B\u0438\u0441\u0442 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.","\u0414\u0438\u0441\u043A \u0437\u0430\u043F\u043E\u0432\u043D\u0435\u043D\u043E.","\u0429\u0443\u043A\u0430 \u0431\u043B\u0438\u0437\u044C\u043A\u043E!"],["\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C \u0443 \u0444\u0430\u0439\u043B\u0430\u0445.","\u0429\u0443\u043A\u0430 \u0447\u0430\u0442\u0443\u0454 \u0431\u0456\u043B\u044F \u0431\u0435\u0440\u0435\u0433\u0430.","\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u0441\u0430\u0439\u0442\u0438.","\u041F\u0430\u043F\u043A\u0438 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u044E\u0442\u044C \u043D\u0430\u0432\u0435\u0441\u0442\u0438 \u043B\u0430\u0434.","\u0420\u043E\u0431\u043E\u0442 \u0411\u0456\u0442 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432.","\u041A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0430 \u0432\u0432\u043E\u0434\u0438\u0442\u044C \u0442\u0435\u043A\u0441\u0442 \u0443 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440.","\u041C\u043E\u043D\u0456\u0442\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F.","\u041A\u043E\u0440\u043E\u043F \u0432\u0438\u0440\u0438\u043D\u0443\u0432 \u0431\u0456\u043B\u044F \u0491\u0430\u043D\u043A\u0443.","\u041B\u044F\u0449 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0433\u043B\u0438\u0431\u0438\u043D\u0438.","\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043F\u0440\u0438\u0439\u0448\u043B\u043E \u043D\u0430 \u043F\u043E\u0448\u0442\u0443.","\u042F\u0440\u043B\u0438\u043A \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0430\u0432 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u044E.","\u041F\u0440\u0438\u043D\u0442\u0435\u0440 \u0434\u0440\u0443\u043A\u0443\u0454 \u0437\u0432\u0456\u0442.","\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0442\u0440\u0435\u0431\u0430 \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438."],["\u041D\u0430\u0434\u0456\u0439\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0434\u043E\u0432\u0433\u0438\u043C \u0456 \u0441\u043A\u043B\u0430\u0434\u043D\u0438\u043C.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0442\u0438\u0445\u043E \u0441\u0438\u0434\u0438\u0442\u044C \u043D\u0430 \u0434\u0435\u0440\u0435\u0432'\u044F\u043D\u043E\u043C\u0443 \u043C\u0456\u0441\u0442\u043A\u0443.","\u041E\u043F\u0435\u0440\u0430\u0446\u0456\u0439\u043D\u0430 \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043A\u0435\u0440\u0443\u0454 \u0440\u043E\u0431\u043E\u0442\u043E\u044E \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0430.","\u041D\u0435 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0439 \u043B\u0438\u0441\u0442\u0438 \u0432\u0456\u0434 \u043D\u0435\u0437\u043D\u0430\u0439\u043E\u043C\u0438\u0445 \u043B\u044E\u0434\u0435\u0439.","\u0411\u0456\u0442 \u0437\u0431\u0435\u0440\u0456\u0433 \u0444\u043E\u0442\u043E \u0443\u043B\u043E\u0432\u0443 \u0432 \u043E\u043A\u0440\u0435\u043C\u0443 \u043F\u0430\u043F\u043A\u0443.","\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u043A\u0440\u0443\u0436\u043B\u044F\u044E\u0442\u044C \u0431\u0456\u043B\u0456 \u0447\u0430\u0439\u043A\u0438.","\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0439 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0432 \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0434\u0436\u0435\u0440\u0435\u043B\u0430\u0445.","\u0412\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u043E\u0440\u043E\u043F \u0434\u043E\u0432\u0433\u043E \u043D\u0435 \u0437\u0434\u0430\u0432\u0430\u0432\u0441\u044F \u0440\u0438\u0431\u0430\u043B\u0446\u0456.","\u0421\u0442\u0432\u043E\u0440\u044E\u0439 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0456 \u043A\u043E\u043F\u0456\u0457 \u0432\u0430\u0436\u043B\u0438\u0432\u0438\u0445 \u0444\u0430\u0439\u043B\u0456\u0432.","\u0490\u0430\u0432\u0430 \u0441\u0456\u043B\u0430 \u043D\u0430 \u0447\u043E\u0432\u0435\u043D \u0456 \u0434\u0438\u0432\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u043E\u0434\u0443."]]},6:{bait:3,spc:.7,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448\u0447\u0445\u0436\u044E\u0446\u0449\u0457\u0454\u0444\u0439\u0491",t:[["\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E.","\u041A\u043B\u044E\u0454 \u043E\u043A\u0443\u043D\u044C!","\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044C.","\u0426\u0438\u043A\u043B \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E.","\u0423\u043C\u043E\u0432\u0430 \u0456\u0441\u0442\u0438\u043D\u043D\u0430.","\u0421\u043F\u0440\u0430\u0439\u0442 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.","\u0411\u043B\u043E\u043A \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043E.","\u0422\u0430\u0431\u043B\u0438\u0446\u044F \u0433\u043E\u0442\u043E\u0432\u0430.","\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u0440\u0430\u0446\u044E\u0454.","\u0421\u043B\u0430\u0439\u0434 \u0434\u043E\u0434\u0430\u043D\u043E.","\u0429\u0443\u043A\u0430 \u043D\u0430 \u0433\u0430\u0447\u043A\u0443!","\u041B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A +1.","\u0421\u0446\u0435\u043D\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044C.","\u041A\u043E\u0434 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E.","\u041F\u043E\u043C\u0438\u043B\u043A\u0443 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E."],["\u0426\u0438\u043A\u043B \u043F\u043E\u0432\u0442\u043E\u0440\u044E\u0454 \u043A\u043E\u043C\u0430\u043D\u0434\u0438 \u043A\u0456\u043B\u044C\u043A\u0430 \u0440\u0430\u0437\u0456\u0432.","\u041D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443 \u0440\u0438\u0431\u0430 \u043A\u043B\u044E\u0454 \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0435.","\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0441\u043B\u0430\u0439\u0434\u0456\u0432.","\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F.","\u0421\u043F\u0440\u0430\u0439\u0442 \u0432\u0438\u043A\u043E\u043D\u0443\u0454 \u043A\u043E\u043C\u0430\u043D\u0434\u0438 \u0437\u0456 \u0441\u043A\u0440\u0438\u043F\u0442\u0443.","\u0423\u043C\u043E\u0432\u0430 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0454, \u0447\u0438 \u043F\u0440\u0430\u0432\u0434\u0430 \u0446\u0435.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u0456.","\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u043E\u0447\u0438\u043D\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0437\u043D\u0430\u043A\u0430 \u0440\u0456\u0432\u043D\u043E\u0441\u0442\u0456.","\u041A\u043E\u0440\u043E\u043F \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E \u043F\u043B\u0438\u0432\u0435 \u043F\u0456\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F\u043C.","\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u043C\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u0439 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0434\u0456\u0439.","\u0414\u0456\u0430\u0433\u0440\u0430\u043C\u0430 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0434\u0430\u043D\u0456 \u043D\u0430\u043E\u0447\u043D\u043E.","\u0421\u043E\u043C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u0441\u0442\u0430\u0440\u0438\u043C \u043A\u043E\u0440\u0447\u0435\u043C.","\u0411\u043B\u043E\u043A\u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u0443 \u0437'\u0454\u0434\u043D\u0443\u044E\u0442\u044C\u0441\u044F \u044F\u043A \u043F\u0430\u0437\u043B\u0438.","\u0414\u043B\u044F \u043F\u043E\u0448\u0443\u043A\u0443 \u0434\u043E\u0434\u0430\u0439 \u043A\u043B\u044E\u0447\u043E\u0432\u0456 \u0441\u043B\u043E\u0432\u0430."],["\u0423\u043C\u043E\u0432\u0430 \u0432 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0456 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u0454 \u0432\u0438\u0431\u0440\u0430\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0443 \u0434\u0456\u044E.","\u0412\u0435\u043B\u0438\u043A\u0430 \u0449\u0443\u043A\u0430 \u043D\u0435\u0441\u043F\u043E\u0434\u0456\u0432\u0430\u043D\u043E \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.","\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044F \u0441\u0430\u043C\u0430 \u043E\u0431\u0447\u0438\u0441\u043B\u044E\u0454 \u0444\u043E\u0440\u043C\u0443\u043B\u0438 \u0439 \u0431\u0443\u0434\u0443\u0454 \u0434\u0456\u0430\u0433\u0440\u0430\u043C\u0438.","\u041F\u0440\u043E\u0454\u043A\u0442 \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0441\u043F\u0440\u0430\u0439\u0442\u0456\u0432, \u0441\u0446\u0435\u043D \u0456 \u0441\u043A\u0440\u0438\u043F\u0442\u0456\u0432.","\u0414\u043E\u0441\u0432\u0456\u0434\u0447\u0435\u043D\u0438\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u043D\u0430\u0454, \u0434\u0435 \u0440\u0438\u0431\u0430 \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432\u0434\u0435\u043D\u044C.","\u0426\u0438\u043A\u043B \u0456\u0437 \u043B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u044E\u0454 \u0434\u0456\u0457 \u0437\u0430\u0434\u0430\u043D\u0443 \u043A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0440\u0430\u0437\u0456\u0432.","\u0413\u0430\u0440\u043D\u0430 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u043C\u0430\u0454 \u043C\u0430\u043B\u043E \u0442\u0435\u043A\u0441\u0442\u0443 \u0439 \u0437\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u0456 \u0441\u0445\u0435\u043C\u0438.","\u041D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443 \u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u0441\u0442\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0433\u0443\u0441\u0442\u0438\u0439 \u0431\u0456\u043B\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.","\u041F\u0435\u0440\u0435\u0434 \u0442\u0438\u043C \u044F\u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443, \u043F\u0435\u0440\u0435\u0432\u0456\u0440 \u0457\u0457 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C.","\u0414\u0430\u043D\u0456 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 \u043C\u043E\u0436\u043D\u0430 \u0441\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u0439 \u0444\u0456\u043B\u044C\u0442\u0440\u0443\u0432\u0430\u0442\u0438 \u0437\u0430 \u0443\u043C\u043E\u0432\u043E\u044E."]]}},zn=[{id:"plitka",n:"\u041F\u043B\u0456\u0442\u043A\u0430",tier:0,w:[.1,.4],c:["#5c6f80","#e8eef3"],p:"plain",r:12},{id:"karas",n:"\u041A\u0430\u0440\u0430\u0441\u044C",tier:0,w:[.2,.8],c:["#8a6418","#f2d27a"],p:"plain",r:12},{id:"okun",n:"\u041E\u043A\u0443\u043D\u044C",tier:0,w:[.2,.9],c:["#3f5a1e","#d9e3a0"],p:"stripes",r:10,fin:"#e8592c"},{id:"lyashch",n:"\u041B\u044F\u0449",tier:1,w:[.8,2.5],c:["#5b4b2e","#d8c9a4"],p:"plain",r:8},{id:"korop",n:"\u041A\u043E\u0440\u043E\u043F",tier:1,w:[1,5],c:["#6b4510","#e2b257"],p:"scales",r:8},{id:"sudak",n:"\u0421\u0443\u0434\u0430\u043A",tier:1,w:[1,4],c:["#4b5548","#d7dccd"],p:"stripes",r:6},{id:"shchuka",n:"\u0429\u0443\u043A\u0430",tier:2,w:[2,8],c:["#2f4a22","#dfe8b8"],p:"spots",r:6,long:1.45},{id:"som",n:"\u0421\u043E\u043C",tier:2,w:[8,30],c:["#2c2a22","#a59c86"],p:"spots",r:2,big:1.6,rare:1},{id:"zolota",n:"\u0417\u043E\u043B\u043E\u0442\u0430 \u0440\u0438\u0431\u043A\u0430",tier:2,w:[.1,.2],c:["#c2410c","#ffd166"],p:"plain",r:1.5,rare:1,gold:1}],Je=null,kn=hn.get("ryb-sound",!1),Fc=null,fs=null;function jr(){if(!Je)try{Je=new(window.AudioContext||window.webkitAudioContext),Fc=Je.createGain(),Fc.gain.value=1,Fc.connect(Je.destination)}catch{}return Je&&Je.state==="suspended"&&Je.resume().catch(()=>{}),Je&&kn&&gv(),Je}function td(){return Fc||Je&&Je.destination}function an(i,t,e,n,s,r){if(!kn)return;let a=jr();if(!a)return;let l=a.currentTime+(r||0),c=a.createOscillator(),o=a.createGain();c.type=e||"sine",c.frequency.setValueAtTime(i,l),s&&c.frequency.exponentialRampToValueAtTime(s,l+t),o.gain.setValueAtTime(n||.12,l),o.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(o).connect(td()),c.start(l),c.stop(l+t+.02)}var Lu={};function Bp(i,t){if(Lu[t])return Lu[t];let e=i.sampleRate*2,n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0),r=0;for(let a=0;a<e;a++){let l=Math.random()*2-1;t==="brown"?(r=(r+.02*l)/1.02,s[a]=r*3.5):s[a]=l}return Lu[t]=n}function gi(i,t,e,n,s,r,a){if(!kn)return;let l=jr();if(!l)return;let c=l.currentTime+(r||0),o=l.createBufferSource();o.buffer=Bp(l,"white");let h=l.createBiquadFilter();h.type=e||"lowpass",h.frequency.setValueAtTime(n||900,c),s&&h.frequency.exponentialRampToValueAtTime(s,c+i),a&&(h.Q.value=a);let u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(t||.25,c+Math.min(.02,i/4)),u.gain.exponentialRampToValueAtTime(1e-4,c+i),o.connect(h).connect(u).connect(td()),o.start(c,Math.random()),o.stop(c+i+.02)}function zu(i,t){for(let e=0;e<i;e++)an(900+Math.random()*900,.05,"sine",.035,500,(t||0)+.08+Math.random()*.35)}var ki=(i,t)=>i+Math.random()*(t-i);function gv(){if(fs||!kn||!Je)return;let i=Je,t=i.createGain();t.gain.value=0,t.connect(td()),t.gain.linearRampToValueAtTime(1,i.currentTime+2.5),fs={g:t,nodes:[],timers:[]};let e=(c,o,h,u,f,d)=>{let p=i.createBufferSource();p.buffer=Bp(i,c),p.loop=!0;let y=i.createBiquadFilter();y.type=o,y.frequency.value=h;let m=i.createGain();m.gain.value=u;let g=i.createOscillator(),_=i.createGain();g.frequency.value=f,_.gain.value=d,g.connect(_).connect(m.gain),p.connect(y).connect(m).connect(t),p.start(),g.start(),fs.nodes.push(p,g)};e("brown","lowpass",420,.05,.18,.03),e("white","bandpass",340,.006,.05,.004);let n=(c,o)=>{fs.timers.push(setTimeout(()=>{fs&&o()},c))},s=()=>{gi(.5,.05,"lowpass",600,260),n(ki(1800,4200),s)},r=()=>{let c=2+Math.floor(Math.random()*4),o=ki(2300,3400),h=Math.random();for(let u=0;u<c;u++){let f=u*ki(.11,.17);h<.5?an(o,.09,"sine",.022,o*1.35,f):an(o*1.2,.07,"sine",.02,o*.85,f)}n(ki(2500,7500),r)},a=()=>{an(700,.32,"sine",.03,660,0),an(560,.42,"sine",.03,530,.42),n(ki(26e3,45e3),a)},l=()=>{gi(.35,.045,"lowpass",900,300),zu(3,.05),n(ki(14e3,3e4),l)};n(400,s),n(1200,r),n(ki(9e3,16e3),a),n(ki(8e3,15e3),l)}function _v(){if(!fs)return;let i=fs;fs=null,i.timers.forEach(clearTimeout);try{i.g.gain.linearRampToValueAtTime(0,Je.currentTime+.6)}catch{}setTimeout(()=>{i.nodes.forEach(t=>{try{t.stop()}catch{}});try{i.g.disconnect()}catch{}},800)}["pointerdown","keydown"].forEach(i=>addEventListener(i,()=>{kn&&jr()},{once:!0,capture:!0}));document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend().catch(()=>{}):kn&&Je.resume().catch(()=>{}))});var xn={cast:()=>{gi(.38,.16,"bandpass",500,2600,0,1.2);for(let i=0;i<14;i++)an(2600+Math.random()*300,.012,"square",.018,0,.18+i*.045)},plop:()=>{an(300,.18,"sine",.1,110),gi(.28,.22,"lowpass",900,300,.01),zu(3,.02)},nibble:()=>{an(480,.07,"sine",.05,720),gi(.09,.06,"lowpass",1400,500)},bell:()=>{an(1318,.6,"sine",.1),setTimeout(()=>an(1760,.5,"sine",.07),90),gi(.25,.12,"lowpass",1200,400,.05)},click:()=>{gi(.018,.12,"highpass",3200,0),an(1700,.012,"square",.012)},bad:()=>{an(150,.18,"sawtooth",.05,120),an(1200,.15,"triangle",.015,1500)},splash:()=>{gi(.6,.32,"lowpass",1600,350),zu(6,.05)},win:()=>{for(let i=0;i<5;i++)gi(.06,.12,"bandpass",900,500,.15+i*.11,2);[523,659,784,1046].forEach((i,t)=>setTimeout(()=>an(i,.25,"triangle",.08),350+t*110))},lose:()=>{an(2200,.12,"triangle",.05,700),an(400,.5,"sine",.07,120,.1)}},on=ne("#gl"),vi;try{vi=new zr({canvas:on,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ne("#nogl").hidden=!1,i}var ku=Math.min(window.devicePixelRatio||1,1.5);vi.setPixelRatio(ku);vi.outputColorSpace=Le;vi.toneMapping=ja;vi.toneMappingExposure=1.05;var _e=new Rs,Ze=new nn(52,1,.1,900),Oc=new N(0,2.35,7.2);Ze.position.copy(Oc);Ze.lookAt(0,.7,-6);var ed=new N(-.45,.2,-1).normalize(),nd=new It("#ffd9b0"),id=new It("#4a86c9"),sd=new It("#e9d6c0");_e.fog=new br(sd,35,230);var rd={value:1},xv=new Ut(new sn(500,32,16),new Pn({side:$e,depthWrite:!1,fog:!1,uniforms:{uTop:{value:id},uHor:{value:nd},uSun:{value:ed},uS:rd},vertexShader:"varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uTop,uHor,uSun;uniform float uS;varying vec3 vD;void main(){float y=max(vD.y,0.);vec3 c=mix(uHor,uTop,pow(y,.55));float s=max(dot(normalize(vD),uSun),0.);c+=(vec3(1.,.8,.55)*pow(s,350.)*3.+vec3(1.,.7,.45)*pow(s,8.)*.35)*uS;gl_FragColor=vec4(c,1.);}"}));_e.add(xv);var zp=new Os("#cfe6ff","#4a5a3a",1.1);_e.add(zp);var ad=new os("#ffe2bd",2.2);ad.position.copy(ed).multiplyScalar(50).setY(30);_e.add(ad);var Xs=new os("#fff1dc",0);Xs.position.set(2.5,5,9);_e.add(Xs);_e.add(Xs.target);var kp=1,Hc=(i,t,e)=>(Math.sin(i*.29+t*.17+e*1.1)*.11+Math.sin(-i*.21+t*.43+e*1.4)*.07+Math.sin(i*.83+t*.37+e*2.1)*.035+Math.sin(i*1.7-t*1.3+e*2.7)*.022)*kp,Xr={uT:{value:0},uA:{value:1},uS:rd,uSun:{value:ed},uDeep:{value:new It("#0f3b4f")},uShal:{value:new It("#2f7f86")},uSky:{value:id},uHor:{value:nd},uFog:{value:sd},uFN:{value:35},uFF:{value:230},uRip:{value:new we(0,0,-99,0)}},Hp=new Ut(new Sn(600,600,160,160),new Pn({uniforms:Xr,fog:!1,vertexShader:`uniform float uT,uA;uniform vec4 uRip;varying vec3 vW;varying vec3 vN;
 float h(vec2 p){float r=0.;float d=distance(p,uRip.xy);float a=uT-uRip.z;if(a>0.&&a<3.)r=sin(d*7.-a*9.)*.06*exp(-d*.6)*(1.-a/3.)*smoothstep(a*3.2+.3,a*3.2-.6,d);
  return (sin(p.x*.29+p.y*.17+uT*1.1)*.11+sin(-p.x*.21+p.y*.43+uT*1.4)*.07+sin(p.x*.83+p.y*.37+uT*2.1)*.035+sin((p.x*1.7-p.y*1.3)+uT*2.7)*.022)*uA+r;}
 void main(){vec4 w=modelMatrix*vec4(position,1.);float e=.06;float y=h(w.xz);float hx=h(w.xz+vec2(e,0.))-y;float hz=h(w.xz+vec2(0.,e))-y;vN=normalize(vec3(-hx/e,1.,-hz/e));w.y+=y;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform float uT,uA,uS,uFN,uFF;uniform vec3 uSun,uDeep,uShal,uSky,uHor,uFog;uniform vec4 uRip;varying vec3 vW;varying vec3 vN;
 float h(vec2 p){float r=0.;float d=distance(p,uRip.xy);float a=uT-uRip.z;if(a>0.&&a<3.)r=sin(d*7.-a*9.)*.06*exp(-d*.6)*(1.-a/3.)*smoothstep(a*3.2+.3,a*3.2-.6,d);
  return (sin(p.x*.29+p.y*.17+uT*1.1)*.11+sin(-p.x*.21+p.y*.43+uT*1.4)*.07+sin(p.x*.83+p.y*.37+uT*2.1)*.035+sin((p.x*1.7-p.y*1.3)+uT*2.7)*.022)*uA+r;}
 void main(){vec3 v=normalize(cameraPosition-vW);vec2 q=vW.xz;float e0=.04,y0=h(q);vec3 pn=normalize(vec3(-(h(q+vec2(e0,0.))-y0)/e0,1.,-(h(q+vec2(0.,e0))-y0)/e0));
  vec3 n=normalize(pn+vec3(sin(q.x*6.1+q.y*2.3+uT*3.)*.035+sin(q.y*8.7-q.x*3.1-uT*2.3)*.025+sin((q.x*13.+q.y*17.)+uT*4.1)*.012,0.,cos(q.y*7.3+q.x*1.7+uT*2.6)*.035+sin(q.x*10.9-q.y*4.4+uT*1.7)*.025+cos((q.x*15.-q.y*11.)-uT*3.7)*.012));
  float fr=pow(1.-max(dot(n,v),0.),4.);vec3 r=reflect(-v,n);vec3 sk=mix(uHor,uSky,clamp(r.y*1.6,0.,1.));
  vec3 c=mix(uShal,uDeep,clamp(length(q-vec2(0.,6.))/40.,0.,1.));c=mix(c,sk,clamp(fr*.9+.12,0.,1.));
  float sp=pow(max(dot(r,uSun),0.),260.)*2.2+pow(max(dot(r,uSun),0.),20.)*.18;c+=vec3(1.,.85,.6)*sp*uS;
  float d=distance(cameraPosition,vW);c=mix(c,uFog,smoothstep(uFN,uFF,d));gl_FragColor=vec4(c,1.);}`}));Hp.rotation.x=-Math.PI/2;_e.add(Hp);var yv=new me({color:"#557a4c",roughness:1,flatShading:!0});for(let i=0;i<9;i++){let t=new Ut(new is(1,1),yv),e=-150+i*38+Math.random()*12;t.scale.set(26+Math.random()*16,7+Math.random()*9,14+Math.random()*6),t.position.set(e,-2,-120-Math.random()*25),_e.add(t)}var vv=(()=>{let i=[],t=new Ae(.12,.16,.9,6);return t.translate(0,.45,0),i.push(t),[[1.15,1.5,.55],[.9,1.3,1.35],[.62,1.1,2.05]].forEach(([e,n,s],r)=>{let a=new ci(e,n,8,1);a.rotateY(r*.4),a.translate(0,s+n/2,0),i.push(a)}),i.forEach(e=>{e.deleteAttribute("uv");let n=e.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++){let a=e.attributes.position.getY(r),l=e===i[0]?-1:Math.min(1,a/3.2);l<0?(s[r*3]=.32,s[r*3+1]=.2,s[r*3+2]=.12):(s[r*3]=.55+l*.45,s[r*3+1]=.6+l*.4,s[r*3+2]=.55+l*.35)}e.setAttribute("color",new Be(s,3))}),Pu(i)})(),Hu=new Fn(vv,new me({color:"#ffffff",vertexColors:!0,roughness:.9,flatShading:!0,color:"#7d8f74"}),340),ms=new le,gs=new vn,_s=new N,Ys=new N;for(let i=0;i<340;i++){let t=-110+Math.random()*220,e=-62-Math.random()*26,n=1+Math.random()*1.6;_s.set(n*1.15,n*(1.05+Math.random()*.5),n*1.15),Ys.set(t,-.3,e),ms.compose(Ys,gs,_s),Hu.setMatrixAt(i,ms),Hu.setColorAt(i,new It().setHSL(.3+Math.random()*.07,.45,.17+Math.random()*.1))}_e.add(Hu);{let i=[],t=new Ae(.13,.18,1.2,6);t.translate(0,.6,0),i.push(t),[[0,1.9,0,.95],[.55,1.6,.2,.7],[-.5,1.65,-.15,.72],[.1,2.45,.1,.6]].forEach(([s,r,a,l])=>{let c=new is(l,1);c.translate(s,r,a),i.push(c)}),i.forEach(s=>{s.deleteAttribute("uv"),s.deleteAttribute("normal")});let e=Pu(i.map(s=>s.toNonIndexed()));e.computeVertexNormals();let n=new Fn(e,new me({color:"#9aa88a",roughness:.95,flatShading:!0}),70);for(let s=0;s<70;s++){let r=-100+Math.random()*200,a=-60-Math.random()*14,l=1.1+Math.random()*1.1;_s.set(l,l*(.9+Math.random()*.3),l),gs.setFromEuler(new Un(0,Math.random()*6,0)),Ys.set(r,-.3,a),ms.compose(Ys,gs,_s),n.setMatrixAt(s,ms),n.setColorAt(s,new It().setHSL(.2+Math.random()*.1,.42,.22+Math.random()*.1))}gs.identity(),_e.add(n)}var Mv=new me({color:"#5f7d3a",roughness:1,flatShading:!0});[[-15,-6],[16,-9]].forEach(([i,t])=>{let e=new Ut(new sn(1,16,8),Mv);e.scale.set(9,1.3,16),e.position.set(i,-.6,t),_e.add(e)});var Gp=new Ae(.018,.03,1,4);Gp.translate(0,.5,0);var Gu=new Fn(Gp,new me({color:"#7c8a3c",roughness:.8}),220),Sv=new Ps(.04,.18,3,6),Vu=new Fn(Sv,new me({color:"#5a3a1e",roughness:.9}),60),Wu=[];for(let i=0;i<220;i++){let e=(i%2?1:-1)*(5.2+Math.random()*4.5),n=1.5-Math.random()*13,s=1.1+Math.random()*1.4;Wu.push({x:e,z:n,h:s,ph:Math.random()*6,head:i<60})}function bv(i){for(let t=0;t<Wu.length;t++){let e=Wu[t],n=Math.sin(i*1.3+e.ph)*.07+Math.sin(i*.4+e.x)*.04;if(gs.setFromEuler(new Un(n,0,n*.6)),_s.set(1,e.h,1),Ys.set(e.x,-.1,e.z),ms.compose(Ys,gs,_s),Gu.setMatrixAt(t,ms),e.head){let s=new N(0,e.h*.92,0).applyQuaternion(gs).add(Ys);_s.set(1,1,1),ms.compose(s,gs,_s),Vu.setMatrixAt(t,ms)}}Gu.instanceMatrix.needsUpdate=!0,Vu.instanceMatrix.needsUpdate=!0}_e.add(Gu,Vu);var Ev=new me({color:"#3f7f3a",roughness:.7,side:He}),Vp=[];for(let i=0;i<14;i++){let t=new es(.35+Math.random()*.25,20,.35,Math.PI*2-.5),e=new Ut(t,Ev);e.rotation.x=-Math.PI/2,e.rotation.z=Math.random()*6;let n=(i%2?1:-1)*(2.8+Math.random()*3),s=-1-Math.random()*9;if(e.position.set(n,0,s),_e.add(e),Vp.push(e),i%4===0){let r=new Ut(new ci(.12,.14,8,1,!0),new me({color:"#fff5f8",side:He,emissive:"#553344",emissiveIntensity:.2}));r.position.y=.06,r.rotation.x=Math.PI,e.add(r),r.rotation.set(Math.PI/2,0,0)}}var Wp=new me({color:"#8a5a33",roughness:.85});for(let i=0;i<14;i++){let t=new Ut(new Cn(2.6,.08,.3),Wp.clone());t.material.color.offsetHSL(0,0,(Math.random()-.5)*.08),t.position.set(0,.45,9.6-i*.34),_e.add(t)}[[-1.2,5.3],[1.2,5.3],[-1.2,8],[1.2,8]].forEach(([i,t])=>{let e=new Ut(new Ae(.09,.1,2.2,8),Wp);e.position.set(i,-.5,t),_e.add(e)});function Tv(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");for(let n=0;n<14;n++){let s=30+Math.random()*68,r=45+Math.random()*38,a=Math.min(14+Math.random()*24,s-2,126-s,r-2,126-r),l=t.createRadialGradient(s,r,0,s,r,a);l.addColorStop(0,"rgba(255,255,255,.9)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.arc(s,r,a,0,7),t.fill()}let e=new Rn(i);return e.colorSpace=Le,e}var od=[];for(let i=0;i<9;i++){let t=new Cs(new Qi({map:Tv(),transparent:!0,opacity:.85,fog:!1,depthWrite:!1,color:"#fff4ea"}));t.scale.set(70+Math.random()*50,30+Math.random()*16,1),t.position.set(-220+i*55+Math.random()*20,45+Math.random()*35,-300-Math.random()*60),_e.add(t),od.push(t)}var Xp=[];for(let i=0;i<4;i++){let t=new fe;t.setAttribute("position",new Gt([-.6,0,0,0,0,0,0,0,0,.6,0,0],3));let e=new Li(t,new Kn({color:"#2b2b33",fog:!1}));e.position.set(-60-i*9,24+i*2.5,-90-i*4),e.scale.setScalar(1.6),_e.add(e),Xp.push({l:e,ph:i*1.3})}var xi=new Ne;_e.add(xi);var ld=4.6,qp=new Ut(new Ae(.012,.032,ld,8),new me({color:"#7a4a24",roughness:.45,metalness:.15}));qp.position.y=ld/2;xi.add(qp);var qc=new Ut(new Ae(.08,.08,.08,16),new me({color:"#9aa3ad",metalness:.8,roughness:.3}));qc.rotation.z=Math.PI/2;qc.position.set(.06,.6,0);xi.add(qc);xi.position.set(1.45,.55,6.4);xi.rotation.set(-1.05,.32,.16);var Gc=new Ce;Gc.position.y=ld;xi.add(Gc);var Xu=40,Yp=new fe;Yp.setAttribute("position",new Gt(new Float32Array(Xu*3),3));var fo=new Ar(Yp,new Kn({color:"#f1f1f1",transparent:!0,opacity:.75}));_e.add(fo);var ti=new Ne;_e.add(ti);var wv=new Ut(new sn(.09,16,8,0,Math.PI*2,0,Math.PI/2),new me({color:"#ff2d2d",roughness:.4,emissive:"#550000"})),Av=new Ut(new sn(.09,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new me({color:"#ffffff",roughness:.4})),$p=new Ut(new Ae(.012,.012,.16,6),new me({color:"#ff2d2d"}));$p.position.y=.14;ti.add(wv,Av,$p);ti.scale.setScalar(2.2);var ei=new Ut(new es(.5,24),new mn({color:"#06212b",transparent:!0,opacity:0,depthWrite:!1}));ei.rotation.x=-Math.PI/2;ei.scale.set(1.8,.6,1);_e.add(ei);var go=140,cd=new fe,Gi=new Float32Array(go*3),qs=new Float32Array(go*3),Bc=new Float32Array(go);cd.setAttribute("position",new Be(Gi,3));var Vc=document.createElement("canvas");Vc.width=Vc.height=32;{let i=Vc.getContext("2d"),t=i.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,32,32)}var Rv=new Rr(cd,new Is({size:.12,map:new Rn(Vc),transparent:!0,depthWrite:!1,color:"#e6f6ff"}));_e.add(Rv);var Cv=0;function Ks(i,t,e){for(let n=0;n<t;n++){let s=Cv++%go;Gi[s*3]=i.x,Gi[s*3+1]=i.y+.02,Gi[s*3+2]=i.z;let r=Math.random()*6.28,a=(.6+Math.random())*(e||1);qs[s*3]=Math.cos(r)*a*.9,qs[s*3+1]=1.6+Math.random()*2.2*(e||1),qs[s*3+2]=Math.sin(r)*a*.9,Bc[s]=1}}var zc=[];function Qr(i){let t=new Ut(new Ns(.9,1,40),new mn({color:"#ffffff",transparent:!0,opacity:.6,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(i.x,.03,i.z),t.scale.setScalar(.1),_e.add(t),zc.push({m:t,t:0}),Xr.uRip.value.set(i.x,i.z,Zu.getElapsedTime(),0)}var Du={plitka:{d:.3,hump:.1,snout:.45,th:.42,tail:"fork",eye:"#c92a2a",fin:"#d9622b",dors:[.45,.62,.22],anal:[.22,.36,.12],pel:1},karas:{d:.48,hump:.18,snout:.38,th:.4,tail:"notch",eye:"#d4a017",fin:"#9a6a1c",dors:[.3,.66,.2],anal:[.18,.3,.12],pel:1},okun:{d:.36,hump:.3,snout:.55,th:.45,tail:"fork",eye:"#e8a317",fin:"#e8592c",dors:[.28,.72,.26],spiny:1,anal:[.2,.32,.13],pel:1,stripes:6},lyashch:{d:.56,hump:.3,snout:.5,th:.28,tail:"fork",eye:"#e3c27a",fin:"#6b5a3a",dors:[.48,.62,.26],anal:[.1,.48,.14],pel:1},korop:{d:.38,hump:.22,snout:.4,th:.46,tail:"fork",eye:"#d4a017",fin:"#7a4a12",dors:[.25,.7,.16],anal:[.18,.3,.12],pel:1,barb:2,bigScale:1},sudak:{d:.25,hump:.08,snout:.7,th:.4,tail:"fork",eye:"#bfc7c0",fin:"#7d8574",dors:[.25,.72,.22],spiny:1,anal:[.16,.3,.12],pel:1,stripes:8,spotsFin:1},shchuka:{d:.19,hump:.02,snout:.95,th:.5,tail:"fork",eye:"#e8c547",fin:"#8a6a2a",dors:[.1,.28,.18],anal:[.1,.26,.14],pel:1,spots:1,duck:1},som:{d:.22,hump:.04,snout:.2,th:.72,tail:"round",eye:"#d4b04a",fin:"#3b362a",dors:[.62,.7,.1],anal:[.04,.58,.1],pel:1,barb:6,flatHead:1},zolota:{d:.46,hump:.16,snout:.4,th:.4,tail:"veil",eye:"#f3e6c0",fin:"#ff922b",dors:[.3,.66,.24],anal:[.18,.3,.14],pel:1,gold:1}};function Iv(i,t){let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);if(s.addColorStop(0,i.c[0]),s.addColorStop(.38,i.c[0]),s.addColorStop(.62,i.c[1]),s.addColorStop(1,"#fbfaf4"),n.fillStyle=s,n.fillRect(0,0,512,256),t.gold){let c=n.createLinearGradient(0,0,512,0);c.addColorStop(0,"rgba(255,220,120,.25)"),c.addColorStop(.6,"rgba(255,255,255,.15)"),c.addColorStop(1,"rgba(255,200,80,.3)"),n.fillStyle=c,n.fillRect(0,0,512,256)}if(t.stripes){n.fillStyle="rgba(15,22,10,.55)";for(let c=0;c<t.stripes;c++){let o=70+c*(330/t.stripes);n.beginPath(),n.moveTo(o,0),n.quadraticCurveTo(o+14,60,o+4,118),n.lineTo(o+18,118),n.quadraticCurveTo(o+30,60,o+20,0),n.fill()}}if(t.spots)for(let c=0;c<120;c++){let o=40+Math.random()*440,h=24+Math.random()*130;n.fillStyle=`rgba(${i.id==="som"?"20,18,12":"235,240,190"},${.35+Math.random()*.3})`,n.beginPath(),n.ellipse(o,h,5+Math.random()*7,3+Math.random()*4,Math.random(),0,7),n.fill()}let r=t.bigScale?18:9;n.lineWidth=t.bigScale?2.2:1.2;for(let c=r;c<236;c+=r*.72)for(let o=(c/r|0)%2*r*.5+40;o<470;o+=r){let h=c<120?.28:.14;n.strokeStyle=`rgba(0,0,0,${h})`,n.beginPath(),n.arc(o,c,r*.62,.15*Math.PI,.85*Math.PI),n.stroke(),n.strokeStyle=`rgba(255,255,255,${h*.9})`,n.beginPath(),n.arc(o,c-1.5,r*.55,.25*Math.PI,.75*Math.PI),n.stroke()}n.strokeStyle="rgba(30,30,20,.45)",n.lineWidth=2,n.beginPath(),n.moveTo(30,112),n.bezierCurveTo(160,96,320,88,410,82),n.stroke(),n.strokeStyle="rgba(0,0,0,.35)",n.lineWidth=4,n.beginPath(),n.arc(470,128,70,Math.PI*.62,Math.PI*1.38),n.stroke(),n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=2,n.beginPath(),n.arc(466,128,70,Math.PI*.64,Math.PI*1.36),n.stroke();let a=n.createLinearGradient(400,0,512,0);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,.25)"),n.fillStyle=a,n.fillRect(400,0,112,256);let l=new Rn(e);return l.colorSpace=Le,l.anisotropy=4,l}function Pv(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle=i,e.fillRect(0,0,128,128),e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=2;for(let s=4;s<128;s+=10)e.beginPath(),e.moveTo(s,0),e.lineTo(s,128),e.stroke();e.strokeStyle="rgba(255,255,255,.25)",e.lineWidth=1;for(let s=8;s<128;s+=10)e.beginPath(),e.moveTo(s,0),e.lineTo(s,128),e.stroke();let n=new Rn(t);return n.colorSpace=Le,n.wrapS=n.wrapT=xr,n}function Lv(i,t){let s=[],r=[],a=[],l=1.6*t,c=.13,o=u=>{let f=Math.pow(Math.max(0,1-u),.3+i.snout*.45),d=Math.pow(u,.55);return Math.max(c*(1-u*2),f*d*1.75)};for(let u=0;u<=44;u++){let f=u/44,d=-l/2+f*l,p=i.d*t*o(f),y=p*(1+i.hump*Math.sin(Math.PI*f)),m=p*(1-i.hump*.35),g=p*i.th*(i.flatHead&&f>.7?1.6:1)*(i.duck&&f>.85?.7:1);for(let _=0;_<=28;_++){let b=_/28*Math.PI*2,v=Math.cos(b),R=Math.sin(b),A=v>0?v*y:v*m;s.push(d,A,R*g),r.push(f,1-(1-v)/2)}}for(let u=0;u<44;u++)for(let f=0;f<28;f++){let d=u*29+f,p=d+28+1;a.push(d,p,d+1,p,p+1,d+1)}let h=new fe;return h.setAttribute("position",new Gt(s,3)),h.setAttribute("uv",new Gt(r,2)),h.setIndex(a),h.computeVertexNormals(),h.userData.prof=o,h}function ho(i,t,e){let n=new On;n.moveTo(i[0][0],i[0][1]);for(let a=1;a<i.length;a++){let l=i[a];l.length===4?n.quadraticCurveTo(l[0],l[1],l[2],l[3]):n.lineTo(l[0],l[1])}let s=new Us(n,12),r=s.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*(e||4),r.getY(a)*4);return new Ut(s,t)}function Yc(i){let t=Du[i.id]||Du[i.boss&&i.boss.base]||Du.karas,e=new Ne,n=(i.long||1)*(i.big||1),s=1.6*n,r=!Qu,a=r?Lr:me,l=new a(Object.assign({map:Iv(i,t),roughness:.42,metalness:t.gold||i.gold?.45:.12,emissive:t.gold?"#5a2200":"#000",emissiveIntensity:t.gold?.25:0},r?{clearcoat:.8,clearcoatRoughness:.28}:{})),c=Lv(t,n),o=new Ut(c,l);e.add(o);let h=c.userData.prof,u=D=>t.d*n*h(D),f=i.fin||t.fin,d=new me({map:Pv(f),roughness:.55,side:He,transparent:!0,opacity:.86,depthWrite:!1}),p=D=>-s/2+D*s,y=D=>u(D)*(1+t.hump*Math.sin(Math.PI*D)),m=D=>-u(D)*(1-t.hump*.35);{let[D,k,P]=t.dors,H=p(D),$=p(k),V=y(D)*.92,ot=y(k)*.92,K=P*n,it=[[H,V]];if(t.spiny){for(let Ot=1;Ot<=9;Ot++){let Q=H+($-H)*Ot/9,xt=V+(ot-V)*Ot/9;it.push([Q-($-H)/9*.5,xt+K*(1-.35*Ot/9)]),it.push([Q,xt+K*.55*(1-.3*Ot/9)])}it.push([$,ot])}else it.push([H+($-H)*.25,V+K*1.05],[H+($-H)*.55,V+K*.95,$,ot]);let at=ho(it,d);e.add(at)}{let[D,k,P]=t.anal,H=p(D),$=p(k),V=m(D)*.9,ot=m(k)*.9,K=P*n;e.add(ho([[H,V],[H+($-H)*.2,V-K],[H+($-H)*.6,V-K*.8,$,ot]],d))}[-1,1].forEach(D=>{let k=ho([[0,0],[-.16*n,-.09*n],[-.24*n,.01*n,-.02*n,.04*n]],d);k.position.set(p(.74),m(.74)*.35,D*u(.74)*t.th*.95),k.rotation.set(D*.5,D*.35,-.35),e.add(k);let P=ho([[0,0],[-.13*n,-.1*n],[-.18*n,-.01*n,-.01*n,.02*n]],d);P.position.set(p(.5),m(.5)*.85,D*u(.5)*t.th*.6),P.rotation.set(D*.7,0,-.2),e.add(P)});let g=new Ne,_=Math.max(u(0),.05*n)*1.2,b=(t.tail==="veil"?1.9:1)*n,v=t.tail==="round"?[[0,_*.4],[-.34*b,.3*b,-.34*b,0],[-.34*b,-.3*b,0,-_*.4]]:t.tail==="notch"?[[0,_*.4],[-.36*b,.3*b],[-.28*b,0],[-.36*b,-.3*b],[0,-_*.4]]:t.tail==="veil"?[[0,_*.3],[-.35*b,.42*b,-.42*b,.2*b],[-.3*b,0],[-.42*b,-.2*b],[-.35*b,-.42*b,0,-_*.3]]:[[0,_*.4],[-.42*b,.36*b],[-.24*b,.02*b],[-.42*b,-.36*b],[0,-_*.4]],R=ho(v,d,3);g.add(R),g.position.x=p(.015),e.add(g);let A=i.id==="zolota"?.76:t.snout<.45?.82:.86,x=p(A),w=y(A)*.3,O=u(A)*t.th*.92,I=Math.max(.045,.06*Math.sqrt(n))*(i.id==="zolota"?1.1:1);if([-1,1].forEach(D=>{let k=new Ne,P=new Ut(new sn(I,16,12),new me({color:t.eye,roughness:.3,metalness:.2}));k.add(P);let H=new Ut(new sn(I*.6,14,10),new me({color:"#050505",roughness:.05}));H.position.z=D*I*.5,k.add(H);let $=new Ut(new sn(I*.18,8,6),new mn({color:"#ffffff"}));$.position.set(I*.25,I*.3,D*I*.95),k.add($),k.scale.z=.55,k.position.set(x,w,D*Math.max(O-I*(t.d>.44?1:.6),O*.35)),e.add(k)}),t.barb){let D=new me({color:i.c[0],roughness:.6});for(let k=0;k<t.barb;k++){let P=k%2?1:-1,H=(t.barb>2?.55:.16)*n*(k<2?1:.6),$=new ns([new N(0,0,0),new N(H*.4,-H*.15,P*H*.3),new N(H*.8,-H*.45,P*H*.6),new N(H,-H*.8,P*H*.7)]),V=new Ut(new Fs($,10,.008*n+.004,5),D);V.position.set(p(.97),m(.97)*.2-k*.01,P*.02),V.rotation.y=Math.PI*(k<2?0:.15*P),e.add(V)}}let L=new Ce;return L.position.set(s/2-.02*n,m(.98)*.1,0),e.add(L),e.userData.mouth=L,e.traverse(D=>{D.isMesh&&(D.castShadow=!1)}),e.userData.tail=g,e}var Ie=+new URLSearchParams(location.search).get("k")||hn.get("ryb-k",3);Zs[Ie]||(Ie=3);var yi=ne("#mob"),$t=Object.assign({caught:{},total:0,lost:0,best:{},xp:0,junk:{},trophy:{},bossCD:0},hn.get("ryb-save",{})),Mi=(()=>{try{return sessionStorage.getItem("ryb-mode")}catch{return null}})(),ln=()=>Mi==="1",Si=()=>Mi==="2",Zr="",qu=!1,$s=!1,qr=0,Zp=()=>window.SYLA?SYLA.kind("rybalka"):"",wt="idle",ps="",ds=0,_n="",_i=0,ys=0,Hn=0,En=0,Xt=null,zt=null,Yr=0,Yu=0,uo=0,Kp=0,xs=0,Kr=[],$c=0,$u=new N(0,0,-9),ve=new N(0,0,-9),Zu=new Ka,Zt={msg:ne("#msg"),tgt:ne("#tgt"),hint:ne("#hint"),bar:ne("#bar"),barI:ne("#bar i"),btn:ne("#cast"),lay:ne("#lay")},bi=()=>Math.min(12,1+Math.floor($t.xp/3));function Zc(){let i=bi();return{m:Math.max(.6,1-(i-1)*.04),bait:Math.min(4,Zs[Ie].bait+(i>=5?1:0)+(i>=9?1:0)),errK:Math.max(.16,.35-(i-1)*.016),L:i}}var Wc=[{id:"tsar",n:"\u0426\u0430\u0440-\u0429\u0443\u043A\u0430",base:"shchuka",s:2,crown:1,w:[14,20],say:"\u{1F451} \u0426\u0435 \u0441\u0430\u043C\u0430 \u0426\u0430\u0440-\u0429\u0443\u043A\u0430! \u0422\u0440\u0438 \u0440\u0438\u0432\u043A\u0438 \u2014 \u043D\u0435 \u0432\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439!"},{id:"taras",n:"\u0421\u043E\u043C \u0422\u0430\u0440\u0430\u0441",base:"som",s:1.35,w:[45,70],say:"\u{1F40B} \u041A\u043B\u044E\u0454 \u0441\u0442\u0430\u0440\u0438\u0439 \u0421\u043E\u043C \u0422\u0430\u0440\u0430\u0441 \u2014 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u0443 \u0446\u044C\u043E\u043C\u0443 \u043E\u0437\u0435\u0440\u0456!"},{id:"almaz",n:"\u0414\u0456\u0430\u043C\u0430\u043D\u0442\u043E\u0432\u0438\u0439 \u041A\u043E\u0440\u043E\u043F",base:"korop",s:2,shiny:1,w:[10,14],say:"\u{1F48E} \u0414\u0456\u0430\u043C\u0430\u043D\u0442\u043E\u0432\u0438\u0439 \u041A\u043E\u0440\u043E\u043F! \u0419\u043E\u0433\u043E \u0431\u0430\u0447\u0438\u043B\u0438 \u043B\u0438\u0448\u0435 \u0432 \u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0445\u2026"}],Wr=[{id:"chobit",n:"\u0421\u0442\u0430\u0440\u0438\u0439 \u0447\u0435\u0440\u0435\u0432\u0438\u043A",e:"\u{1F462}",joke:"\u0425\u0442\u043E\u0441\u044C \u0437\u0430\u0433\u0443\u0431\u0438\u0432 \u0439\u043E\u0433\u043E \u0440\u043E\u043A\u0456\u0432 \u0441\u043E\u0440\u043E\u043A \u0442\u043E\u043C\u0443. \u0422\u0435\u043F\u0435\u0440 \u0443 \u0442\u0435\u0431\u0435 \u0454 \u043F\u0430\u0440\u0430\u2026 \u043C\u0430\u0439\u0436\u0435."},{id:"banka",n:"\u0411\u043B\u044F\u0448\u0430\u043D\u043A\u0430",e:"\u{1F96B}",joke:"\u0421\u043C\u0456\u0442\u0442\u044F \u0432 \u043E\u0437\u0435\u0440\u0456 \u2014 \u043F\u043E\u0433\u0430\u043D\u043E. \u0422\u0438 \u0449\u043E\u0439\u043D\u043E \u0439\u043E\u0433\u043E \u043F\u0440\u0438\u0431\u0440\u0430\u0432! \u267B\uFE0F"},{id:"vodorosti",n:"\u0416\u043C\u0443\u0442 \u0432\u043E\u0434\u043E\u0440\u043E\u0441\u0442\u0435\u0439",e:"\u{1F33F}",joke:"\u041D\u0443 \u0445\u043E\u0447 \u0433\u0430\u0447\u043E\u043A \u043D\u0435 \u043F\u043E\u0440\u043E\u0436\u043D\u0456\u0439 \u{1F605}"},{id:"shyna",n:"\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u043D\u0430 \u0448\u0438\u043D\u0430",e:"\u{1F6DE}",joke:"\u0422\u0435\u043F\u0435\u0440 \u0443 \u043A\u043E\u0433\u043E\u0441\u044C \u0431\u0443\u0434\u0435 \u0437\u0430\u043F\u0430\u0441\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E."},{id:"plyashka",n:"\u041F\u043B\u044F\u0448\u043A\u0430 \u0456\u0437 \u0437\u0430\u043F\u0438\u0441\u043A\u043E\u044E",e:"\u{1F37E}",note:1}],Np=["\u0420\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0443 QWERTY \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B\u0438 \u0449\u0435 \u0434\u043B\u044F \u0434\u0440\u0443\u043A\u0430\u0440\u0441\u044C\u043A\u0438\u0445 \u043C\u0430\u0448\u0438\u043D\u043E\u043A \u0443 XIX \u0441\u0442\u043E\u043B\u0456\u0442\u0442\u0456.","\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0443 \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0443 \u0447\u0430\u0441\u0442\u043E \u043D\u0430\u0437\u0438\u0432\u0430\u044E\u0442\u044C \u0419\u0426\u0423\u041A\u0415\u041D \u2014 \u0437\u0430 \u043F\u0435\u0440\u0448\u0438\u043C\u0438 \u043B\u0456\u0442\u0435\u0440\u0430\u043C\u0438 \u0432\u0435\u0440\u0445\u043D\u044C\u043E\u0433\u043E \u0440\u044F\u0434\u0443.","\u0411\u0456\u0442 \u2014 \u0446\u0435 \u043D\u0430\u0439\u043C\u0435\u043D\u0448\u0430 \u043E\u0434\u0438\u043D\u0438\u0446\u044F \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u0457: 0 \u0430\u0431\u043E 1.","\u041F\u0435\u0440\u0448\u0438\u0439 \u0432\u0456\u0434\u043E\u043C\u0438\u0439 \u0432\u0456\u0440\u0443\u0441 \u0434\u043B\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u0438\u0445 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0456\u0432 \u0437'\u044F\u0432\u0438\u0432\u0441\u044F \u0443 1986 \u0440\u043E\u0446\u0456.","\u041C\u0430\u0439\u0441\u0442\u0440\u0438 \u0434\u0440\u0443\u043A\u0443 \u043D\u0430\u0431\u0438\u0440\u0430\u044E\u0442\u044C \u0442\u0435\u043A\u0441\u0442 \u043D\u0430\u043E\u0441\u043B\u0456\u043F: \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u0435\u043A\u0440\u0430\u043D, \u0430 \u043D\u0435 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0456.","\u041A\u043E\u043C\u0431\u0456\u043D\u0430\u0446\u0456\u044F Ctrl+Z \u0441\u043A\u0430\u0441\u043E\u0432\u0443\u0454 \u043E\u0441\u0442\u0430\u043D\u043D\u044E \u0434\u0456\u044E \u2014 \u0440\u044F\u0442\u0456\u0432\u043D\u0430 \u043A\u043D\u043E\u043F\u043A\u0430!","\u041D\u0430\u0439\u0448\u0432\u0438\u0434\u0448\u0456 \u0434\u0440\u0443\u043A\u0430\u0440\u0456 \u0441\u0432\u0456\u0442\u0443 \u043D\u0430\u0431\u0438\u0440\u0430\u044E\u0442\u044C \u043F\u043E\u043D\u0430\u0434 200 \u0441\u043B\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443.","\u041F\u0440\u043E\u0431\u0456\u043B \u2014 \u043D\u0430\u0439\u0447\u0430\u0441\u0442\u0456\u0448\u0435 \u043D\u0430\u0442\u0438\u0441\u043A\u0430\u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0430 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0456.","\u041F\u0430\u043B\u044C\u0446\u0456 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0430\u0445 \u0410 \u0456 \u041E \u2014 \u0446\u0435 \xAB\u0434\u043E\u043C\u0430\u0448\u043D\u044F \u043F\u043E\u0437\u0438\u0446\u0456\u044F\xBB. \u041D\u0430 \u043D\u0438\u0445 \u0454 \u0433\u043E\u0440\u0431\u0438\u043A\u0438!","\u041F\u0435\u0440\u0448\u0438\u0439 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u043D\u0438\u0439 \xAB\u0431\u0430\u0433\xBB \u0431\u0443\u0432 \u0441\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u043C \u043C\u0435\u0442\u0435\u043B\u0438\u043A\u043E\u043C, \u0449\u043E \u0437\u0430\u0441\u0442\u0440\u044F\u0433 \u0443 \u0440\u0435\u043B\u0435 \u0432 1947 \u0440\u043E\u0446\u0456.","\u0421\u043B\u043E\u0432\u043E \xAB\u043F\u0430\u0440\u043E\u043B\u044C\xBB \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0434\u043E\u0432\u0433\u0438\u043C: \u0444\u0440\u0430\u0437\u0430 \u0437 \u0447\u043E\u0442\u0438\u0440\u044C\u043E\u0445 \u0441\u043B\u0456\u0432 \u043D\u0430\u0434\u0456\u0439\u043D\u0456\u0448\u0430 \u0437\u0430 \xAB12345\xBB.","\u041B\u0456\u0442\u0435\u0440\u0443 \u0490 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u043B\u0438 \u0432 \u0443\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0438\u0439 \u043F\u0440\u0430\u0432\u043E\u043F\u0438\u0441 \u0443 1990 \u0440\u043E\u0446\u0456."];function Dv(){if(ln())return null;let i=bi();return i<3||i%3!==0||$t.trophy["L"+i]||$t.bossCD>0?null:i>=12?Wc[Math.floor(Math.random()*3)]:Wc[(i/3-1)%3]}var Ws=null;function Nv(){$t.dry=0;let i,t=Wr.filter(e=>!$t.junk[e.id]);return Object.keys($t.junk).length?t.length&&Math.random()<.7?i=t[Math.floor(Math.random()*t.length)]:i=Wr[Math.floor(Math.random()*Wr.length)]:i=Wr[0],{junk:i,id:i.id,n:i.n,tier:0}}function Jp(){if(Ws&&Ws!=="junk"){let t=zn.find(e=>e.id===Ws);if(Ws=null,t)return t}if(Ws==="junk"){Ws=null;let t=Wr[4];return{junk:t,id:t.id,n:t.n,tier:0}}let i=Dv();if(i){let t=zn.find(e=>e.id===i.base);return Object.assign({},t,{boss:i,id:i.id,n:i.n,w:i.w})}return $t.dry=($t.dry||0)+1,$t.dry>=7||$t.dry>=2&&Math.random()<.15?Nv():Uv()}function Uv(){let i=bi(),t=Math.random(),e=Ie<=2?.62:Ie===3?.45:.35,n=Ie<=2?.08:Ie===3?.15:.25;e=Math.max(.15,e-(i-1)*.035),n=Math.min(.5,n+(i-1)*.025)+(Zr==="uda"?.15:0);let s=t<e?0:t<1-n?1:2,r=zn.filter(c=>c.tier===s),a=r.reduce((c,o)=>c+o.r,0),l=Math.random()*a;for(let c of r)if(l-=c.r,l<=0)return c;return r[0]}var Nu=hn.get("ryb-recent",{});function jp(i,t){let e=t??i.tier,n=[...new Set(Zs[Ie].t[e])],s=Nu[Ie+"-"+e]||(Nu[Ie+"-"+e]=[]),r=Math.min(n.length-2,Math.ceil(n.length*.7)),a=n.filter(h=>!s.includes(h));a.length||(a=n.slice());let l=Op(4),c=a.map(h=>({x:h,w:Math.min(2,[...h.toLowerCase()].filter(u=>l.includes(u)).length)*.6+Math.random()*3}));c.sort((h,u)=>u.w-h.w);let o=c[0].x;for(s.push(o);s.length>r;)s.shift();return hn.set("ryb-recent",Nu),o}function Fv(){let i=Zc().bait,t=[...Zs[Ie].pool],e=Op(4).filter(s=>t.includes(s)),n="";for(let s=0;s<i;s++){let r=e.length&&Math.random()<.45?e:t;n+=r[Math.floor(Math.random()*r.length)]}return n}function Jr(i,t,e){Zt.tgt.className="tgt"+(e?" "+e:"");let n="",s=0;for(let r of i.match(/ +|[^ ]+/g)||[]){let a=[...r].map(l=>{let c=s++;return`<span class="${c<t?"d":c===t?"c":""}">${l===" "?" ":l.replace(/[<&]/g,"")}</span>`}).join("");n+=r[0]===" "?a:`<span class="w">${a}</span>`}Zt.tgt.innerHTML=n,Ov(i[t])}function Ov(i){if(i==null){Zt.hint.textContent="";return}let t=Fp(i);if(!t){Zt.hint.textContent="";return}let e=Up[t.c];Zt.hint.innerHTML=`\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430: <b>${i===" "?"\u041F\u0440\u043E\u0431\u0456\u043B":i.toUpperCase()}</b>${t.sh?" + Shift":""}${e?` \xB7 ${mv[e]}`:""}`}function yn(i,t){Zt.msg.textContent=i,Zt.msg.className="msg"+(t?" bad":"")}var ni=document.createElement("div");ni.className="boss";ni.hidden=!0;document.body.append(ni);function Qp(){if(!Xt||!Xt.boss){ni.hidden=!0;return}ni.hidden=!1,ni.innerHTML=`<b>${Xt.boss.n}</b> <span>${"\u2764\uFE0F".repeat(Kr.length-xs)}${"\u{1F5A4}".repeat(xs)}</span>`}function po(){wt!=="idle"&&wt!=="done"||(jr(),_o(),ne("#card").hidden=!0,wt="cast",Yu=0,xn.cast(),$u.set((Math.random()-.5)*4.5,0,-7.5-Math.random()*5),Zt.btn.hidden=!0,yn("\u0417\u0430\u043A\u0438\u0434\u0430\u0454\u043C\u043E \u0432\u0443\u0434\u043A\u0443\u2026"),Zt.tgt.innerHTML="",Zt.hint.textContent="",Zt.bar.hidden=!0)}function Bv(){wt="wait",ps=Fv(),ds=0,uo=0,Zr=Zp(),qu=$s=!1,Xt=Jp(),$t.bossCD>0&&!Xt.boss&&($t.bossCD--,hn.set("ryb-save",$t)),yn(Xt.boss?"\u0412\u043E\u0434\u0430 \u0434\u0438\u0432\u043D\u043E \u0445\u0432\u0438\u043B\u044E\u0454\u0442\u044C\u0441\u044F\u2026 \u041D\u0430\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0443 \u{1FAB1}":Zr==="pid"?`\u{1F9ED} \u041A\u043B\u044E\u0454: ${Xt.junk?"\u0449\u043E\u0441\u044C \u0434\u0438\u0432\u043D\u0435":Xt.n}! \u041D\u0430\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0443 \u{1FAB1}`:"\u041D\u0430\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0443 \u2014 \u0456 \u0440\u0438\u0431\u0430 \u043F\u043E\u0447\u043D\u0435 \u043A\u043B\u044E\u0432\u0430\u0442\u0438 \u{1FAB1}"),Jr(ps,0,"bait"),ei.material.opacity=0,ei.scale.set(Xt.boss?4:1.8,Xt.boss?1.3:.6,1),ei.position.set(ve.x+(Math.random()-.5)*6,-.04,ve.z-5)}function zv(){wt="reel";let i=Zc();_i=0,ys=0,xs=0,$c=0,Kr=Xt.boss?[...Zs[Ie].t[2]].sort(()=>Math.random()-.5).slice(0,3):[jp(Xt)],_n=Kr[0],En=ln()?1/0:(Xt.boss?3:4)+_n.length*Zs[Ie].spc*i.m*(Xt.junk?1.3:Xt.boss?.95:Xt.rare?.85:1),tm(),Hn=En,Kp=performance.now(),xn.bell(),yn(Xt.boss?Xt.boss.say:Xt.junk?"\u{1F3A3} \u041A\u043B\u044E\u0454! \u0429\u043E\u0441\u044C \u0432\u0430\u0436\u043A\u0435 \u0439 \u0434\u0438\u0432\u043D\u0435\u2026 \u0422\u044F\u0433\u043D\u0438:":ln()?`\u{1F3A3} \u041A\u043B\u044E\u0454! ${Xt.rare?"\u0426\u0435 \u0449\u043E\u0441\u044C \u0432\u0435\u043B\u0438\u043A\u0435! ":""}\u0422\u044F\u0433\u043D\u0438 \u2014 \u043D\u0430\u0431\u0438\u0440\u0430\u0439 \u0431\u0435\u0437 \u043F\u043E\u0441\u043F\u0456\u0445\u0443:`:`\u{1F3A3} \u041A\u043B\u044E\u0454! ${Xt.rare?"\u0426\u0435 \u0449\u043E\u0441\u044C \u0432\u0435\u043B\u0438\u043A\u0435! ":""}\u0422\u044F\u0433\u043D\u0438 \u2014 \u043D\u0430\u0431\u0438\u0440\u0430\u0439 \u0448\u0432\u0438\u0434\u043A\u043E:`),Jr(_n,0,"reel"),Zt.bar.hidden=ln(),Qp(),zt=Xt.junk?Zv(Xt.junk):Yc(Xt),Xt.boss&&(zt.userData.s=Xt.boss.s,zt.userData.boss=1,cm(zt,Xt.boss),Wi=.6),zt.position.set(ve.x,-.35,ve.z),zt.scale.setScalar(.01),_e.add(zt),Yr=0,Ks(ve,Xt.boss?50:18,Xt.boss?1.2:.6),Qr(ve),xn.splash()}function tm(){qr=0,Zr==="chas"&&isFinite(En)&&(qr=En*.25,En+=qr)}function kv(){Hn<qr&&($s=!0),$c+=_n.length,xs++,Qp(),zt.userData.br=1.2,Ks(zt.position,40,1.1),Qr(zt.position),xn.splash(),Wi=.5,_n=Kr[xs],_i=0,En=3+_n.length*Zs[Ie].spc*Zc().m*.95,tm(),Hn=En,yn(`\u0420\u0438\u0432\u043E\u043A ${xs+1} \u0437 ${Kr.length}! \u041D\u0435 \u0432\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439!`),Jr(_n,0,"reel")}function Hv(){isFinite(En)&&Hn<qr&&($s=!0),wt="jump",Yr=0,xn.win(),ni.hidden=!0,Zt.bar.hidden=!0,Zt.hint.textContent="";let i=(performance.now()-Kp)/1e3,t=Math.round(($c+_n.length)/i*60);if(ln()||($t.best.cpm=Math.max($t.best.cpm||0,t)),Ks(zt.position,Xt.boss?120:60,Xt.boss?1.6:1.2),Qr(zt.position),xn.splash(),Xt.junk){let c=Xt.junk;$t.junk[c.id]=($t.junk[c.id]||0)+1,hn.set("ryb-save",$t),setTimeout(()=>Vv(c),900),Xc();return}let e=bi(),n=+(Xt.w[0]+Math.random()*(Xt.w[1]-Xt.w[0])).toFixed(Xt.w[1]<1?2:1),s=!1,r=!1;if(Xt.boss){$t.trophy["L"+e]=1;let c=$t.trophy[Xt.id]||{n:0,best:0};r=!c.n,c.n++,c.best=Math.max(c.best,n),$t.trophy[Xt.id]=c}else{let c=$t.caught[Xt.id]||{n:0,best:0};c.n++,s=n>c.best&&c.n>1,r=c.n===1,c.best=Math.max(c.best,n),$t.caught[Xt.id]=c}$t.total++,ln()||$t.xp++,hn.set("ryb-save",$t);let a=!ln()&&!$s&&Xv();!ln()&&!$s&&window.GL&&GL.cnt("fish");let l=bi()>e;us={F:Xt,w:n,date:Date.now()},window.DANI&&DANI.add("ryb",[Xt.n,n,t,ys]),setTimeout(()=>{Gv(Xt,n,t,s,r,l,a)},Xt.boss?1300:900),Xc()}function em(i){if(Zr==="zah"&&!qu){qu=$s=!0,ys=Math.floor(ys/2),isFinite(En)&&(Hn=Math.max(Hn,En*.5)),window.GL&&!ln()&&GL.cnt("lost"),Ks(ve,30,1),xn.splash(),SYLA.say("\u0412\u043E\u043B\u043E\u0441\u0456\u043D\u044C \u0443\u0442\u0440\u0438\u043C\u0430\u043B\u0430 \u0440\u0438\u0431\u0443! \u0422\u044F\u0433\u043D\u0438 \u0434\u0430\u043B\u0456");return}wt="lose",Yr=0,$t.lost++,window.GL&&!ln()&&GL.cnt("lost"),Xt&&Xt.boss&&($t.bossCD=2),hn.set("ryb-save",$t),xn.lose(),xn.splash(),Ks(zt?zt.position:ve,50,1),Qr(zt?zt.position:ve),ni.hidden=!0,yn(Xt&&Xt.boss?`${Xt.boss.n} \u0437\u0456\u0440\u0432\u0430\u0432\u0441\u044F! \u0412\u0456\u043D \u043F\u043E\u0432\u0435\u0440\u043D\u0435\u0442\u044C\u0441\u044F \u0437\u0430 \u043A\u0456\u043B\u044C\u043A\u0430 \u0437\u0430\u043A\u0438\u0434\u0430\u043D\u044C \u2014 \u0433\u043E\u0442\u0443\u0439\u0441\u044F \u{1F4AA}`:i||"\u0415\u0445, \u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F! \u{1F41F}\u{1F4A8} \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435 \u0440\u0430\u0437 \u2014 \u0437\u0430\u043A\u0438\u043D\u044C \u0432\u0443\u0434\u043A\u0443.",!0),Zt.tgt.innerHTML="",Zt.bar.hidden=!0,Zt.hint.textContent="",setTimeout(()=>{wt="done",Zt.btn.hidden=!1,Zt.btn.textContent="\u{1F3A3} \u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0437\u043D\u043E\u0432\u0443",Zt.btn.focus()},1600)}function _o(){zt&&(_e.remove(zt),zt=null)}function nm(i,t){let e=ne("#card");e.hidden=!1,e.className="ov low",e.innerHTML=`<div class="cd">${i}<button type="button" id="cNext">${t||"\u{1F3A3} \u041B\u043E\u0432\u0438\u0442\u0438 \u0434\u0430\u043B\u0456"} <small>\u041F\u0440\u043E\u0431\u0456\u043B / Enter</small></button></div>`,Jc=0,ne("#cNext").onclick=()=>{e.hidden=!0,wt="done",po(),matchMedia("(pointer:coarse)").matches&&setTimeout(()=>yi.focus(),300)},wt="card",yn(""),Zt.tgt.innerHTML=""}function Gv(i,t,e,n,s,r,a){let l=!!window.DANI&&DANI.ready("ryb");Zr==="sts"&&(i.boss||i.rare||s||n)&&SYLA.salut();let c=i.boss?`\u{1F3C6} \u0422\u0420\u041E\u0424\u0415\u0419! ${s?"\u041D\u043E\u0432\u0438\u0439 \u0443 \u043A\u043E\u043B\u0435\u043A\u0446\u0456\u0457 \u0442\u0440\u043E\u0444\u0435\u0457\u0432":"\u0417\u043D\u043E\u0432\u0443 \u043F\u0435\u0440\u0435\u043C\u0456\u0433!"}`:s?"\u{1F195} \u041D\u043E\u0432\u0438\u0439 \u0432\u0438\u0434 \u0443 \u043A\u043E\u043B\u0435\u043A\u0446\u0456\u0457!":n?"\u{1F3C6} \u0420\u0435\u043A\u043E\u0440\u0434!":"\u0423\u043B\u043E\u0432!",o=a?`<div class="lvup fin">\u{1F389} \u0414\u0435\u0441\u044F\u0442\u044C \u0440\u0438\u0431\u043E\u043A \u0443 \u0437\u0430\u043B\u0456\u043A!<br>\u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435: \u043F\u0435\u0440\u0435\u0432\u0435\u0440\u0448\u0438\u0442\u0438 \u0441\u0432\u043E\u044E \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C ${$t.best.cpm||e} \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432. \u0410\u0431\u043E \u043F\u043E\u0442\u0440\u0435\u043D\u0443\u0439\u0441\u044F \u0432 <a href="/seredovyshcha/klaviatura/">\u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u043D\u043E\u043C\u0443 \u0442\u0440\u0435\u043D\u0430\u0436\u0435\u0440\u0456</a>.</div>`:"";nm(`<div class="ct">${c}</div><div class="cn">${i.boss?"\u{1F451} ":""}${i.n}</div><div class="cw">${t} \u043A\u0433</div><div class="cs">${ln()?"\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C \xB7 \u043F\u043E\u043C\u0438\u043B\u043E\u043A "+ys:"\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C "+e+" \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432 \xB7 \u043F\u043E\u043C\u0438\u043B\u043E\u043A "+ys}</div>${r?`<div class="lvup">\u2B50 \u041D\u043E\u0432\u0438\u0439 \u0440\u0456\u0432\u0435\u043D\u044C ${bi()}! \u0420\u0438\u0431\u0430 \u0445\u0438\u0442\u0440\u0456\u0448\u0430\u0454: \u0447\u0430\u0441\u0443 \u043C\u0435\u043D\u0448\u0435, \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0430 \u0434\u043E\u0432\u0448\u0430, \u0440\u0438\u0431\u0438\u043D\u0438 \u0431\u0456\u043B\u044C\u0448\u0456.${bi()%3===0?" \u0410 \u0449\u0435 \u043A\u0430\u0436\u0443\u0442\u044C, \u0443 \u0433\u043B\u0438\u0431\u0438\u043D\u0456 \u043F\u0440\u043E\u043A\u0438\u043D\u0443\u0432\u0441\u044F \u0445\u0442\u043E\u0441\u044C \u0432\u0435\u043B\u0438\u043A\u0438\u0439\u2026":""}</div>`:""}${o}<div class="cx">${l?`<button type="button" class="sec" id="cTab">${DANI.G.ryb.btn}</button>`:'<button type="button" class="sec" id="cPhoto">\u{1F4F8} \u0417\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A</button>'}<span>\u041F\u043E\u0442\u044F\u0433\u043D\u0438 \u0440\u0438\u0431\u0443, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438</span></div>`,a?"\u{1F3A3} \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435":null),l?ne("#cTab").onclick=h=>DANI.offer("ryb",h.currentTarget):ne("#cPhoto").onclick=qv}function Vv(i){nm(`<div class="ct">\u041E\u0439! \u0426\u0435 \u043D\u0435 \u0440\u0438\u0431\u0430\u2026</div><div class="cn">${i.e} ${i.n}</div><div class="cs">${i.note?"\u0423 \u043F\u043B\u044F\u0448\u0446\u0456 \u0437\u0430\u043F\u0438\u0441\u043A\u0430: \xAB"+Np[Math.floor(Math.random()*Np.length)]+"\xBB":i.joke}</div><div class="cx"><button type="button" class="sec" id="cJunk">\u{1F392} \u0423 \u0440\u044E\u043A\u0437\u0430\u043A \u044F\u043A \u043F\u0440\u0435\u0434\u043C\u0435\u0442</button></div>`),ne("#cJunk").onclick=()=>Yv(i)}function Nc(){return isFinite(En)&&En>0?Hn/En:1}function hd(i,t){if(wt==="wait"){if(ds>=ps.length)return;let e=ps[ds],n=i.toLowerCase()===e;Bu(e,n),mo(n),n?(ds++,uo=1,xn.nibble(),Jr(ps,ds,"bait"),ei.material.opacity=Math.min(.42,.12+ds/ps.length*.3),ds>=ps.length?setTimeout(zv,350):yn("\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u0441\u043C\u0438\u043A\u043D\u0443\u0432\u0441\u044F\u2026 \u0449\u0435!")):yn("\u0420\u0438\u0431\u0430 \u043F\u0440\u0438\u043D\u044E\u0445\u0443\u0454\u0442\u044C\u0441\u044F\u2026 \u0428\u0443\u043A\u0430\u0439 \u043B\u0456\u0442\u0435\u0440\u0443 "+e.toUpperCase(),!0);return}if(wt==="reel"){if(_i>=_n.length)return;let e=_n[_i],n=i===e;Bu(e,n),mo(n),n?(_i++,xn.click(),Jr(_n,_i,"reel"),_i>=_n.length&&(xs<Kr.length-1?kv():Hv())):(ys++,Hn-=.6,xn.bad(),Wi=.25,Zt.tgt.classList.remove("shake"),Zt.tgt.offsetWidth,Zt.tgt.classList.add("shake"),ys>Math.max(4,Math.round(($c+_n.length)*Zc().errK*(ln()?1.6:1)))&&em("\u0412\u043E\u043B\u043E\u0441\u0456\u043D\u044C \u043D\u0435 \u0432\u0438\u0442\u0440\u0438\u043C\u0430\u043B\u0430 \u2014 \u0437\u0430\u0431\u0430\u0433\u0430\u0442\u043E \u043F\u043E\u043C\u0438\u043B\u043E\u043A. \u0420\u0438\u0431\u0430 \u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F!"))}}function mo(i){Zt.tgt.style.boxShadow=i?"0 0 0 3px #40c05788":"0 0 0 3px #fa525288",clearTimeout(mo.h),mo.h=setTimeout(()=>Zt.tgt.style.boxShadow="",180)}document.addEventListener("keydown",i=>{if(Si()&&wt==="run"&&i.repeat){i.preventDefault();return}if(i.metaKey||(i.ctrlKey||i.altKey)&&!((i.ctrlKey&&i.altKey||i.getModifierState&&i.getModifierState("AltGraph"))&&i.key&&i.key.length===1)||i.target&&/SELECT|INPUT|TEXTAREA/.test(i.target.tagName)&&i.target.id!=="mob")return;if(Si()&&(wt==="runend"||wt==="card"||wt==="idle"||wt==="done")){if(i.target&&i.target.tagName==="BUTTON"&&wt!=="runend")return;i.code==="Enter"&&wt==="card"&&ne("#cNext").click(),(i.code==="Space"||i.code==="Enter"||wt==="runend")&&i.preventDefault();return}if((i.code==="Space"||i.code==="Enter")&&(wt==="idle"||wt==="done"||wt==="card")){i.preventDefault(),wt==="card"?ne("#cNext").click():(Mi==null&&(Kc("0"),cn.hidden=!0,Zt.btn.hidden=!1),po());return}if(wt!=="wait"&&wt!=="reel"&&wt!=="run"||wt==="run"&&!ne("#colm").hidden)return;let t=null,e=i.key;if(e&&e.length===1)if(/[a-z]/i.test(e)&&Vi[i.code]){let n=i.getModifierState&&i.getModifierState("CapsLock"),s=Vi[i.code];t=/[а-яіїєґ]/.test(s)?i.shiftKey!==n?s.toUpperCase():s:i.shiftKey&&kc[i.code]?kc[i.code]:s,Zt.lay.textContent="\u041F\u0435\u0440\u0435\u043C\u043A\u043D\u0438 \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0443 \u043D\u0430 \u0423\u041A\u0420: Alt + Shift \u0430\u0431\u043E Win + \u041F\u0440\u043E\u0431\u0456\u043B"}else t=/[ʼ’`]/.test(e)?"'":e,/[а-яіїєґ]/i.test(e)&&(Zt.lay.textContent="");t!=null&&(i.preventDefault(),wt==="run"?We.onChar(t,!i.code||document.documentElement.classList.contains("kbd-open")?"t":"k"):hd(t,i.code))});yi.addEventListener("input",()=>{let i=yi.value.replace(/\n/g,"");yi.value="";for(let t of i){let e=/[ʼ’`]/.test(t)?"'":t;wt==="run"?We.onChar(e,"t"):hd(e)}});ne("#stage").addEventListener("pointerdown",()=>{matchMedia("(pointer:coarse)").matches&&(wt==="wait"||wt==="reel"||wt==="run")&&yi.focus()});Zt.btn.onclick=()=>{if(Mi==null)return im();if(Si())return ta();po(),matchMedia("(pointer:coarse)").matches&&setTimeout(()=>yi.focus(),400)};var cn=document.createElement("div");cn.className="mode";cn.hidden=!0;cn.innerHTML='<button type="button" data-m="0">\u{1F3AF} \u041C\u0456\u0441\u0456\u0457<small>\u0440\u0456\u0432\u043D\u0456, \u0431\u043E\u0441\u0438, \u0437\u0430\u043B\u0456\u043A \u0443\u0447\u0438\u0442\u0435\u043B\u044E</small></button><button type="button" data-m="1">\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u043E<small>\u0431\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430, \u0443 \u0441\u0432\u043E\u0454\u043C\u0443 \u0442\u0435\u043C\u043F\u0456</small></button><button type="button" data-m="2">\u23F1 \u041D\u0430 \u0447\u0430\u0441<small>\u0434\u0440\u0443\u043A \u043D\u0430 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: 1, 3 \u0430\u0431\u043E 5 \u0445\u0432\u0438\u043B\u0438\u043D</small></button>';var Wv=cn.innerHTML;Zt.btn.before(cn);function Kc(i){Mi=i;try{sessionStorage.setItem("ryb-mode",i)}catch{}document.documentElement.classList.toggle("ryb-free",i==="1")}function im(){wt==="idle"&&(Zt.btn.hidden=!0,cn.innerHTML=Wv,cn.className="mode",cn.hidden=!1,yn("\u042F\u043A \u0440\u0438\u0431\u0430\u043B\u0438\u043C\u043E \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456?"))}function ta(){wt="idle",Zt.btn.hidden=!0,Zt.tgt.innerHTML="",cn.innerHTML=We.menu(Ie),cn.className="mode runs",cn.hidden=!1,yn("\u23F1 \u041E\u0431\u0435\u0440\u0438 \u0437\u0430\u0457\u0437\u0434")}var sm=()=>{matchMedia("(pointer:coarse)").matches&&yi.focus()};cn.addEventListener("click",i=>{let t=i.target.closest("[data-d]");if(t){cn.hidden=!0,jr(),We.start(+t.dataset.d,Ie),sm();return}let e=i.target.closest("[data-m]");if(e){if(Kc(e.dataset.m),Si())return ta();cn.hidden=!0,Zt.btn.hidden=!1,po(),matchMedia("(pointer:coarse)").matches&&setTimeout(()=>yi.focus(),400)}});var We=Lp({scene:_e,camera:Ze,FISH:zn,ls:hn,ui:Zt,SFX:xn,$:ne,mob:yi,W:Hc,makeFish:Yc,say:yn,stat:Bu,flashKey:mo,paintTarget:Jr,splash:Ks,ring:Qr,sila:Zp,pick:ta,focus:sm,thunder:()=>{gi(2.2,.2,"lowpass",240,50,.25)},waves:i=>{kp=i,Xr.uA.value=i},sunP:rd,cam:i=>{Wi=Math.max(Wi,i)},setState:i=>{wt=i},saved:()=>{hn.set("ryb-save",$t),Xc()},closeCards:()=>{_o(),ni.hidden=!0,ne("#card").hidden=!0},shake:i=>{i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake")},keep:(i,t)=>{let e=$t.caught[i.id]||{n:0,best:0};e.n++,e.best=Math.max(e.best,t||+ki(i.w[0],i.w[1]).toFixed(i.w[1]<1?2:1)),$t.caught[i.id]=e,$t.total++},shot:(i,t)=>{vi.render(_e,Ze);let e=on.width,n=on.height,s=Math.min(e,n);i.drawImage(on,(e-s)/2,(n-s)/2,s,s,0,0,t,t)},toBag:(i,t)=>jc(i).then(e=>xo().then(n=>n.put({kind:"poster",name:t,img:e,from:"rybalka"}))).then(()=>{vs("\u{1F4F8} \u0413\u0440\u0430\u043C\u043E\u0442\u0430 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A\u0443");let e=ne("#cPhoto");e&&(e.disabled=!0,e.textContent="\u2713 \u0413\u0440\u0430\u043C\u043E\u0442\u0430 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A\u0443")},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0433\u0440\u0430\u043C\u043E\u0442\u0443 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A")),env:{top:id,hor:nd,fog:sd,deep:Xr.uDeep.value,shal:Xr.uShal.value,sun:ad,hemi:zp,clouds:od}});Mi==null?im():(Kc(Mi),Si()&&ta());var Jc=0,$r=null;on.style.touchAction="none";on.addEventListener("pointerdown",i=>{wt==="card"&&zt&&($r={x:i.clientX,r:Jc},on.setPointerCapture&&on.setPointerCapture(i.pointerId))});on.addEventListener("pointermove",i=>{$r&&(Jc=$r.r+(i.clientX-$r.x)*.012)});addEventListener("pointerup",()=>{$r=null});var us=null;function Xv(){try{let i=window.GL&&GL.calc();return!!i&&i.d===i.t-1}catch{return!1}}function xo(){return window.SKR?Promise.resolve(window.SKR):new Promise((i,t)=>{let e=document.createElement("script");e.src="/site/skrynia.js",e.onload=()=>i(window.SKR),e.onerror=t,document.head.appendChild(e)})}function vs(i){xo().then(t=>t.toast(i),()=>yn(i))}function jc(i){return new Promise(t=>i.toBlob(t,"image/png"))}function qv(){if(!us||!zt)return;vi.render(_e,Ze);let i=on,t=i.width,e=i.height,n=zt.position.clone().project(Ze),s=(n.x+1)/2*t,r=(1-n.y)/2*e,a=Math.min(t,e)*.78,l=document.createElement("canvas");l.width=l.height=1080;let c=l.getContext("2d"),o=Math.max(0,Math.min(t-a,s-a/2)),h=Math.max(0,Math.min(e-a,r-a*.45));c.drawImage(i,o,h,a,a,0,0,1080,1080);let u=c.createLinearGradient(0,760,0,1080);u.addColorStop(0,"rgba(8,28,45,0)"),u.addColorStop(1,"rgba(8,28,45,.85)"),c.fillStyle=u,c.fillRect(0,700,1080,380),c.fillStyle="#fff",c.textAlign="left",c.font="800 84px Unbounded, Nunito, sans-serif",c.fillText((us.F.boss?"\u{1F451} ":"")+us.F.n,56,930),c.font="800 52px Nunito, sans-serif",c.fillStyle="#ffd43b",c.fillText(us.w+" \u043A\u0433",56,1e3),c.fillStyle="#e7f5ff",c.font="700 34px Nunito, sans-serif",c.fillText(new Date(us.date).toLocaleDateString("uk-UA")+" \xB7 \u0420\u0438\u0431\u0430\u043B\u043A\u0430 \xB7 urokinfo",56,1050);let f=us.F.n+" "+us.w+" \u043A\u0433";jc(l).then(d=>xo().then(p=>p.put({kind:"poster",name:f,img:d,from:"rybalka"})).then(()=>{vs("\u{1F4F8} \u0417\u043D\u0456\u043C\u043E\u043A \xAB"+f+"\xBB \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443");let p=ne("#cPhoto");p&&(p.disabled=!0,p.textContent="\u2713 \u0417\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443")},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0437\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A")))}function Yv(i){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",e.font="340px serif",e.fillText(i.e,256,250),jc(t).then(n=>xo().then(s=>s.put({kind:"item",name:i.n,img:n,from:"rybalka"})).then(()=>{vs("\u{1F392} \xAB"+i.n+"\xBB \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443. \u041C\u043E\u0436\u043D\u0430 \u0432\u0437\u044F\u0442\u0438 \u0432 \u043C\u0443\u043B\u044C\u0442\u0438\u043A \u0447\u0438 \u0433\u0440\u0443");let s=ne("#cJunk");s&&(s.disabled=!0,s.textContent="\u2713 \u0423 \u0440\u044E\u043A\u0437\u0430\u043A\u0443")},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A")))}function rm(){let i=zn.filter(L=>$t.caught[L.id]),t=document.createElement("div");t.className="ov aq",t.innerHTML=`<div class="cd wide"><div class="ct">\u{1F420} \u041C\u0456\u0439 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C \xB7 ${i.length} \u0437 ${zn.length} \u0432\u0438\u0434\u0456\u0432</div><canvas id="aqc" aria-label="\u0410\u043A\u0432\u0430\u0440\u0456\u0443\u043C \u0437\u0456 \u0441\u043F\u0456\u0439\u043C\u0430\u043D\u0438\u043C\u0438 \u0440\u0438\u0431\u0430\u043C\u0438"></canvas><div class="cs">${i.length?"\u041F\u043E\u0442\u044F\u0433\u043D\u0438, \u0449\u043E\u0431 \u043E\u0433\u043B\u044F\u043D\u0443\u0442\u0438 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C. \u041D\u043E\u0432\u0456 \u0432\u0438\u0434\u0438 \u0437'\u044F\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u0442\u0443\u0442 \u0441\u0430\u043C\u0456.":"\u0422\u0443\u0442 \u043F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u0421\u043F\u0456\u0439\u043C\u0430\u0439 \u043F\u0435\u0440\u0448\u0443 \u0440\u0438\u0431\u0443, \u0456 \u0432\u043E\u043D\u0430 \u043F\u043E\u043F\u043B\u0438\u0432\u0435 \u0442\u0443\u0442."}</div><button type="button" id="aqBg">\u{1F5BC}\uFE0F \u0417\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A \u044F\u043A \u0444\u043E\u043D</button> <button type="button" id="aqX" class="sec">\u0417\u0430\u043A\u0440\u0438\u0442\u0438</button></div>`,document.body.appendChild(t);let e=t.querySelector("#aqc"),n=Math.min(700,innerWidth*.9-40),s=Math.round(n*(n<420?.95:.62));e.width=n*ku,e.height=s*ku,e.style.width=n+"px",e.style.height=s+"px";let r;try{r=new zr({canvas:e,antialias:!0,preserveDrawingBuffer:!0})}catch{t.querySelector(".cs").textContent="\u0422\u0443\u0442 \u043D\u0435 \u0432\u043C\u0438\u043A\u0430\u0454\u0442\u044C\u0441\u044F 3D, \u0442\u043E\u0436 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C\u0430 \u043D\u0435 \u0432\u0438\u0434\u043D\u043E."}let a=new Rs,l=new nn(40,n/s,.1,100);l.position.set(0,0,9.5),a.background=new It("#0b4f6c"),a.fog=new br("#0b4f6c",8,20),a.add(new Os("#bfefff","#1b3a2a",1.2));let c=new os("#fff6dc",2);c.position.set(2,6,4),a.add(c);let o=new Ut(new Sn(14,8,40,20),new me({color:"#e4c98f",roughness:1}));o.rotation.x=-Math.PI/2,o.position.y=-2.4;let h=o.geometry.attributes.position;for(let L=0;L<h.count;L++)h.setZ(L,Math.sin(h.getX(L)*1.3)*.08+Math.random()*.06);o.geometry.computeVertexNormals(),a.add(o);let u=new Ut(new Sn(14,7),new mn({color:"#0e6385"}));u.position.set(0,.6,-3.5),a.add(u);let f=new me({color:"#2f9e44",roughness:.8,side:He}),d=[];for(let L=0;L<16;L++){let D=1.2+Math.random()*2.2,k=new Sn(.22,D,1,8);k.translate(0,D/2,0);let P=new Ut(k,f);P.position.set(-5.5+Math.random()*11,-2.4,-2.8+Math.random()*1.6),P.rotation.y=Math.random()*3,a.add(P),d.push({m:P,ph:Math.random()*6,base:k.attributes.position.array.slice()})}let p=new me({color:"#7a7f8a",roughness:.9,flatShading:!0});for(let L=0;L<6;L++){let D=new Ut(new Na(.3+Math.random()*.4,0),p);D.position.set(-5+Math.random()*10,-2.3,-2.5+Math.random()*2.5),D.scale.y=.6,a.add(D)}let y=60,m=new fe,g=new Float32Array(y*3);for(let L=0;L<y;L++)g[L*3]=-5+Math.random()*10,g[L*3+1]=-2.4+Math.random()*5,g[L*3+2]=-2+Math.random()*3;m.setAttribute("position",new Be(g,3)),a.add(new Rr(m,new Is({color:"#e3fafc",size:.07,transparent:!0,opacity:.8})));let _=new Ut(new Cn(12.4,5.6,6),new Lr({color:"#c5f6fa",transparent:!0,opacity:.08,roughness:.05,side:$e}));_.position.y=.4,a.add(_);let b=i.map((L,D)=>{let k=Yc(L),P=L.id==="som"?.7:L.id==="shchuka"?.85:L.id==="zolota"?1.5:1.25;return k.scale.setScalar(P),a.add(k),{f:k,r:1.8+D*1.37%2.4,y:-1.4+D*.83%2.8,sp:.25+D*.41%.35,ph:D*1.9,dir:D%2?1:-1}}),v=Math.max(.35,(Math.tan(Math.PI/9)*9.5*n/s-1.3)/4.2),R=0,A=null,x=!0,w=performance.now();e.addEventListener("pointerdown",L=>{A={x:L.clientX,r:R}}),addEventListener("pointermove",L=>{A&&(R=Math.max(-.6,Math.min(.6,A.r+(L.clientX-A.x)*.004)))}),addEventListener("pointerup",()=>A=null);function O(){if(!x||!r)return;requestAnimationFrame(O);let L=(performance.now()-w)/1e3;b.forEach(D=>{let k=L*D.sp*D.dir+D.ph;D.f.position.set(Math.cos(k)*D.r*v,D.y+Math.sin(L*.7+D.ph)*.25,Math.sin(k)*D.r*.55-.4);let P=-Math.sin(k)*D.r*v*D.dir,H=Math.cos(k)*D.r*.55*D.dir;D.f.rotation.y=Math.atan2(-H,P),D.f.userData.tail.rotation.y=Math.sin(L*7+D.ph)*.5});for(let D=0;D<y;D++)g[D*3+1]+=.012,g[D*3+1]>3&&(g[D*3+1]=-2.4);m.attributes.position.needsUpdate=!0,d.forEach(D=>{D.m.rotation.z=Math.sin(L*1.2+D.ph)*.12}),l.position.set(Math.sin(R)*9.5,.2,Math.cos(R)*9.5),l.lookAt(0,-.2,0),r.render(a,l)}O();let I=()=>{x=!1,t.remove(),r&&(r.dispose(),r.forceContextLoss&&r.forceContextLoss())};return t.querySelector("#aqX").onclick=I,t.addEventListener("click",L=>{L.target===t&&I()}),t.querySelector("#aqBg").onclick=()=>{r&&(r.render(a,l),jc(e).then(L=>xo().then(D=>D.put({kind:"bg",name:"\u041C\u0456\u0439 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C",img:L,from:"rybalka"})).then(()=>{vs("\u{1F5BC}\uFE0F \u0410\u043A\u0432\u0430\u0440\u0456\u0443\u043C \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443. \u0412\u0456\u0437\u044C\u043C\u0438 \u0439\u043E\u0433\u043E \u0444\u043E\u043D\u043E\u043C \u0443 \u041C\u0443\u043B\u044C\u0442\u0421\u0442\u0443\u0434\u0456\u0457");let D=t.querySelector("#aqBg");D.disabled=!0,D.textContent="\u2713 \u0424\u043E\u043D \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443"},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A"))))},t}var Ku=ne("#ksel");Ku.value=String(Ie);Ku.onchange=()=>{if(Ie=+Ku.value,hn.set("ryb-k",Ie),history.replaceState(null,"","?k="+Ie),am(),Si()){We.stop(),ne("#card").hidden=!0,ta();return}(wt==="wait"||wt==="reel")&&(_o(),wt="done",ni.hidden=!0,Zt.btn.hidden=!1,Zt.btn.textContent="\u{1F3A3} \u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0443\u0434\u043A\u0443",yn("\u041A\u043B\u0430\u0441 \u0437\u043C\u0456\u043D\u0435\u043D\u043E. \u0417\u0430\u043A\u0438\u043D\u044C \u0432\u0443\u0434\u043A\u0443!"),Zt.tgt.innerHTML="",Zt.bar.hidden=!0)};ne("#rst").onclick=()=>{We.hold("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443."),lm()};function am(){window.GL&&GL.init({id:"rybalka",title:"\u0420\u0438\u0431\u0430\u043B\u043A\u0430",k:Ie,set:Ie+" \u043A\u043B\u0430\u0441",total:10,unit:"\u0440\u0438\u0431\u043E\u043A",mode:"fish"})}am();var Ju=ne("#snd"),om=()=>{Ju.textContent=kn?"\u{1F50A}":"\u{1F507}",Ju.setAttribute("aria-pressed",kn)};om();Ju.onclick=()=>{kn=!kn,hn.set("ryb-sound",kn),om(),kn?(jr(),xn.nibble()):_v()};var Qc=document.createElement("span");Qc.className="glass lv";Qc.title="\u0420\u0456\u0432\u0435\u043D\u044C \u0440\u0438\u0431\u0430\u043B\u043A\u0438: \u043A\u043E\u0436\u043D\u0456 3 \u0440\u0438\u0431\u0438\u043D\u0438 \u2014 \u043D\u043E\u0432\u0438\u0439 \u0440\u0456\u0432\u0435\u043D\u044C";ne("#col").before(Qc);function Xc(){ne("#cnt").textContent=$t.total;let i=bi();Qc.innerHTML=`\u2B50 ${i}<i><b style="width:${i>=12?100:$t.xp%3/3*100}%"></b></i>`}var Gr=null;function $v(){if(Gr)return Gr;Gr={};let i;try{i=new zr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return Gr}i.setSize(300,150,!1),i.outputColorSpace=Le;let t=new Rs,e=new Bs(-1,1,.5,-.5,.1,20);e.position.set(0,0,8),t.add(new Os("#ffffff","#9fb4c0",2));let n=new os("#fff6e4",2.6);n.position.set(2,5,7),t.add(n);let s=(r,a,l)=>{let c=Yc(a);l&&cm(c,l),t.add(c);let o=new Mn().setFromObject(c),h=o.getCenter(new N),u=o.getSize(new N),f=Math.max(u.x,u.y*2)*.53;e.left=-f,e.right=f,e.top=f/2,e.bottom=-f/2,e.position.set(h.x,h.y,8),e.updateProjectionMatrix(),i.render(t,e),Gr[r]=i.domElement.toDataURL("image/png"),t.remove(c),c.traverse(d=>{d.geometry&&d.geometry.dispose(),d.material&&(d.material.map&&d.material.map.dispose(),d.material.dispose())})};return zn.forEach(r=>s(r.id,r)),Wc.forEach(r=>s(r.id,zn.find(a=>a.id===r.base),r)),i.dispose(),i.forceContextLoss&&i.forceContextLoss(),Gr}ne("#col").onclick=()=>{We.hold("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.");let i=ne("#colm");i.hidden=!1,yi.blur();let t=$v(),e=zn.filter(s=>$t.caught[s.id]).length,n=(s,r,a,l,c)=>`<div class="fc ${s}">${c?`<span class="em">${c}</span>`:t[r]?`<img src="${t[r]}" alt="" width="150" height="75">`:'<span class="em">\u{1F41F}</span>'}<b>${a}</b><small>${l}</small></div>`;i.innerHTML=`<div class="cd wide sadok"><button type="button" class="sx" id="colX2" aria-label="\u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u0441\u0430\u0434\u043E\u043A">\u2715</button><div class="ct">\u{1F41F} \u041C\u0456\u0439 \u0441\u0430\u0434\u043E\u043A \xB7 ${e} \u0437 ${zn.length} \u0432\u0438\u0434\u0456\u0432<br>\u2B50 \u0440\u0456\u0432\u0435\u043D\u044C ${bi()}</div>
 <button type="button" class="aqb" id="colA"><span class="aqf" aria-hidden="true">${zn.filter(s=>$t.caught[s.id]&&t[s.id]).slice(0,4).map((s,r)=>`<img src="${t[s.id]}" alt="" style="--i:${r};--y:${r%2?46:6}px">`).join("")}</span><b>\u{1F420} \u041C\u0456\u0439 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C</b><small>${e?"\u041F\u043E\u0434\u0438\u0432\u0438\u0441\u044C, \u044F\u043A \u043F\u043B\u0430\u0432\u0430\u044E\u0442\u044C \u0442\u0432\u043E\u0457 \u0440\u0438\u0431\u0438":"\u0421\u043F\u0456\u0439\u043C\u0430\u0439 \u0440\u0438\u0431\u0443, \u0456 \u0432\u043E\u043D\u0430 \u043F\u043E\u043F\u043B\u0438\u0432\u0435 \u0442\u0443\u0442"}</small></button><div class="grid">${zn.map(s=>{let r=$t.caught[s.id];return n(r?"":"un",s.id,r?s.n:"???",r?`\u0441\u043F\u0456\u0439\u043C\u0430\u043D\u043E: ${r.n} \xB7 \u0440\u0435\u043A\u043E\u0440\u0434 ${r.best} \u043A\u0433`:s.rare?"\u0440\u0456\u0434\u043A\u0456\u0441\u043D\u0430":"\u0449\u0435 \u043D\u0435 \u0441\u043F\u0456\u0439\u043C\u0430\u043D\u043E")}).join("")}</div>
 <div class="ct">\u{1F3C6} \u0422\u0440\u043E\u0444\u0435\u0457</div><div class="grid">${Wc.map((s,r)=>{let a=$t.trophy[s.id];return n(a?"tr":"un",s.id,a?"\u{1F451} "+s.n:"???",a?`\u043F\u0435\u0440\u0435\u043C\u043E\u0436\u0435\u043D\u043E: ${a.n} \xB7 ${a.best} \u043A\u0433`:`\u0437\u2019\u044F\u0432\u043B\u044F\u0454\u0442\u044C\u0441\u044F \u043D\u0430 ${3*(r+1)} \u0440\u0456\u0432\u043D\u0456`)}).join("")}</div>
 <div class="ct">\u{1F9FA} \u041C\u043E\u0442\u043B\u043E\u0445 \u0456 \u0441\u043A\u0430\u0440\u0431\u0438</div><div class="grid">${Wr.map(s=>{let r=$t.junk[s.id];return n(r?"":"un","",r?s.n:"???",r?`\u0432\u0438\u0442\u044F\u0433\u043D\u0443\u0442\u043E: ${r}`:"\u0449\u0435 \u043D\u0435 \u0442\u0440\u0430\u043F\u043B\u044F\u043B\u043E\u0441\u044C",s.e)}).join("")}</div>
 <div class="cs">\u0423\u0441\u044C\u043E\u0433\u043E \u0440\u0438\u0431: ${$t.total} \xB7 \u0437\u0456\u0440\u0432\u0430\u043B\u043E\u0441\u044F: ${$t.lost} \xB7 \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0430 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: ${$t.best.cpm||0} \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432</div>${window.DANI&&DANI.enough("ryb")?`<button type="button" id="colT">${DANI.G.ryb.btn} (${DANI.word("ryb",DANI.n("ryb"))})</button>`:""}${We.bests(Ie)?`<div class="cs">${We.bests(Ie)}</div>`:""}<div class="cs">\u0420\u0435\u0436\u0438\u043C: <b>${Uu[Mi||"0"]}</b> ${Object.keys(Uu).filter(s=>s!==(Mi||"0")).map(s=>`<button type="button" data-mm="${s}" class="sec">${Uu[s]}</button>`).join(" ")}</div><button type="button" id="colX">\u0417\u0430\u043A\u0440\u0438\u0442\u0438</button> <button type="button" id="colR" style="background:#e9ecef;color:#1b1e28">\u{1F504} \u041F\u043E\u0447\u0430\u0442\u0438 \u0433\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E</button></div>`,ne("#colX").onclick=ne("#colX2").onclick=()=>i.hidden=!0,ne("#colA").onclick=()=>{i.hidden=!0,rm()},ne("#colT")&&(ne("#colT").onclick=s=>DANI.offer("ryb",s.currentTarget)),i.querySelectorAll("[data-mm]").forEach(s=>s.onclick=()=>{let r=Si();if(r&&(We.stop(),ne("#card").hidden=!0),Kc(s.dataset.mm),i.hidden=!0,Si()){_o(),ni.hidden=!0,ne("#card").hidden=!0,Zt.bar.hidden=!0,ta();return}cn.hidden=!0,r?(wt="done",Zt.tgt.innerHTML="",Zt.btn.hidden=!1,Zt.btn.textContent="\u{1F3A3} \u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0443\u0434\u043A\u0443"):wt==="idle"&&(Zt.btn.hidden=!1),yn(ln()?"\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C: \u0431\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430, \u0443 \u0441\u0432\u043E\u0454\u043C\u0443 \u0442\u0435\u043C\u043F\u0456. \u0423\u043B\u043E\u0432 \u043D\u0435 \u0439\u0434\u0435 \u0432 \u0437\u0430\u043B\u0456\u043A.":"\u{1F3AF} \u041C\u0456\u0441\u0456\u0457: \u0440\u0456\u0432\u043D\u0456, \u0431\u043E\u0441\u0438 \u0439 \u0437\u0430\u043B\u0456\u043A \u0443\u0447\u0438\u0442\u0435\u043B\u044E.")}),ne("#colR").onclick=()=>{i.hidden=!0,lm()}};var Uu={0:"\u{1F3AF} \u041C\u0456\u0441\u0456\u0457",1:"\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u043E",2:"\u23F1 \u041D\u0430 \u0447\u0430\u0441"};function lm(){if(confirm("\u041F\u043E\u0447\u0430\u0442\u0438 \u0433\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E? \u0420\u0456\u0432\u0435\u043D\u044C, \u0443\u043B\u043E\u0432, \u0442\u0440\u043E\u0444\u0435\u0457 \u0439 \u043C\u043E\u0442\u043B\u043E\u0445 \u0441\u043A\u0438\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0443\u043B\u044C.")){Object.assign($t,{caught:{},total:0,lost:0,best:{},xp:0,junk:{},trophy:{},bossCD:0,dry:0}),hn.set("ryb-save",$t);try{localStorage.removeItem("ryb-recent")}catch{}location.reload()}}Xc();function Zv(i){let t=new Ne;t.userData.tail=new Ce;let e=(n,s)=>new me(Object.assign({color:n,roughness:.7},s||{}));if(i.id==="chobit"){let n=new Ut(new Cn(.9,.12,.34),e("#2b1d12")),s=new Ut(new Cn(.75,.22,.32),e("#5a3a22"));s.position.set(.05,.16,0);let r=new Ut(new Ae(.17,.19,.55,12),e("#5a3a22"));r.position.set(-.22,.5,0),t.add(n,s,r)}else if(i.id==="banka"){let n=new Ut(new Ae(.16,.16,.42,18),e("#c92a2a",{metalness:.7,roughness:.35}));n.rotation.z=Math.PI/2,t.add(n)}else if(i.id==="vodorosti")for(let n=0;n<9;n++){let s=new Ut(new ci(.05,.9,4),e("#2f9e44"));s.position.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),s.rotation.set(Math.random()-.5,0,Math.PI/2+Math.random()-.5),t.add(s)}else if(i.id==="shyna"){let n=new Ut(new Ni(.42,.07,10,32),e("#222",{roughness:.9}));t.add(n)}else{let n=new Ut(new Ae(.13,.13,.5,16),e("#2b8a3e",{transparent:!0,opacity:.55,roughness:.1,metalness:.1})),s=new Ut(new Ae(.05,.1,.2,12),e("#2b8a3e",{transparent:!0,opacity:.55}));s.position.y=.35;let r=new Ut(new Ae(.06,.06,.3,8),e("#f1e3c4")),a=new Ut(new Ae(.05,.05,.08,8),e("#8a5a33"));a.position.y=.48,t.add(n,s,r,a),t.rotation.z=Math.PI/2}return t}function cm(i,t){t.crown&&Kv(i),t.shiny&&i.traverse(e=>{e.material&&e.material.map&&(e.material.metalness=.9,e.material.roughness=.15,e.material.emissive=new It("#6b4a00"),e.material.emissiveIntensity=.35)})}function Kv(i){let t=new me({color:"#ffd43b",metalness:.9,roughness:.2,emissive:"#7a5a00",emissiveIntensity:.4}),e=new Ne,n=new Ut(new Ae(.16,.16,.08,16,1,!0),t);e.add(n);for(let s=0;s<6;s++){let r=new Ut(new ci(.04,.14,4),t),a=s/6*Math.PI*2;r.position.set(Math.cos(a)*.15,.1,Math.sin(a)*.15),e.add(r)}e.position.set(.45*1.45,.3,0),i.add(e)}var ju=0,Vr=0,Wi=0,Uc=0,Fu=0,Qu=!1,Ou=new N,mi=new N,Jv=new N;function ud(){let i=on.clientWidth,t=on.clientHeight;vi.setSize(i,t,!1),Ze.aspect=i/t,Ze.fov=i/t<1?68:52,Ze.updateProjectionMatrix()}window.addEventListener("resize",ud);ud();var jv=Ip(_e,(i,t,e)=>{let n=t<1?-1.35:-2.7,s=t<1?1.1:.9;i.scale.setScalar(t<1?.8:1.1),i.position.set(n,Hc(n,s,e)-.02,s),i.rotation.set(Math.sin(e*1.1)*.05,.35,Math.sin(e*.9)*.05)});function hm(){if(requestAnimationFrame(hm),document.hidden)return;let i=Math.min(Zu.getDelta(),.05),t=Zu.elapsedTime;Xr.uT.value=t,Uc+=i,Fu++,Uc>3&&(Fu/Uc<32&&!Qu&&(Qu=!0,vi.setPixelRatio(1),ud()),Uc=0,Fu=0),jv(t,Ze.aspect),bv(t),od.forEach((h,u)=>{h.position.x+=i*(.6+u*.05),h.position.x>260&&(h.position.x=-260)}),Xp.forEach(h=>{h.l.position.x+=i*4.5,h.l.position.x>80&&(h.l.position.x=-80);let u=Math.sin(t*7+h.ph)*.35,f=h.l.geometry.attributes.position;f.setY(0,u),f.setY(3,u),f.needsUpdate=!0}),Vp.forEach((h,u)=>{h.position.y=Hc(h.position.x,h.position.z,t)+.01}),Wi=Math.max(0,Wi-i*1.5),Ze.position.set(Oc.x+Math.sin(t*.4)*.06+(Math.random()-.5)*Wi*.12,Oc.y+Math.sin(t*.7)*.04+(Math.random()-.5)*Wi*.12,Oc.z),Ze.lookAt(0,.7,-6);{let h=We.active&&ju>120&&wt==="run"?ju*.2:0;(h||Vr)&&(Vr+=(h-Vr)*Math.min(1,i*6),!h&&Vr<1?(Vr=0,Ze.clearViewOffset()):Ze.setViewOffset(on.clientWidth,on.clientHeight,0,Vr,on.clientWidth,on.clientHeight))}if(wt==="cast"){Yu+=i/1.1;let h=Math.min(Yu,1);xi.rotation.x=-.95+Math.sin(h*Math.PI)*.75,Gc.getWorldPosition(mi),ve.lerpVectors(mi,$u,h),ve.y=mi.y*(1-h)+Math.sin(h*Math.PI)*3.2*(1-h*.3),h>=1&&(ve.y=0,xn.plop(),Ks(ve,14,.4),Qr(ve),Bv())}if(wt!=="cast"){let h=Hc(ve.x,ve.z,t),u=0;if(wt==="wait"&&(uo=Math.max(0,uo-i*3),u=-Math.sin(uo*Math.PI)*.12,ei.position.lerp(Ou.set(ve.x+.4,-.04,ve.z),i*.4*(1+ds))),wt==="reel"){let f=_i/_n.length;u=-.14-Math.sin(t*14)*.04;let d=$u,p=Ou.set(0,0,3.2);ve.x+=(d.x+(p.x-d.x)*f*.8-ve.x)*i*3,ve.z+=(d.z+(p.z-d.z)*f*.8-ve.z)*i*3,ln()||(Hn-=i),Zt.barI.style.width=Math.max(0,Nc()*100)+"%",Zt.barI.style.background=Nc()>.5?"#40c057":Nc()>.25?"#fab005":"#fa5252",Hn<=0&&em("\u041D\u0435 \u0432\u0441\u0442\u0438\u0433 \u2014 \u0440\u0438\u0431\u0430 \u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F \u0437 \u0433\u0430\u0447\u043A\u0430! \u{1F41F}\u{1F4A8}")}ti.position.set(ve.x,h+u+.02,ve.z),ti.rotation.z=Math.sin(t*2)*.08,ti.visible=!(wt==="jump"||wt==="card"),(wt==="idle"||wt==="done")&&(ti.visible=wt==="done"&&!1)}else ti.position.copy(ve),ti.visible=!0;let e=We.tick(i,t),n=We.active;if((wt==="idle"||n)&&(ti.visible=!1),ei.material.opacity=wt==="wait"?ei.material.opacity:Math.max(0,ei.material.opacity-i),Xs.intensity+=(((wt==="jump"||wt==="card")&&zt?2.4:We.active?1.5-We.wx*.6:0)-Xs.intensity)*Math.min(1,i*4),zt?Xs.target.position.copy(zt.position):We.active&&Xs.target.position.set(0,0,-3),zt){Yr+=i;let h=zt.userData.tail;if(h.rotation.y=Math.sin(t*(wt==="reel"?16:9))*.55,wt==="reel"){{let u=zt.userData.s||1;zt.scale.setScalar(Math.min(u,zt.scale.x+i*3*u))}if(zt.position.lerp(Ou.set(ve.x+Math.sin(t*3)*.25,-.32+Math.sin(t*5)*.05,ve.z-.25),i*4),zt.rotation.y=Math.atan2(-(zt.position.x-0),zt.position.z-6)+Math.sin(t*4)*.3+Math.PI/2,zt.rotation.z=Math.sin(t*6)*.15,zt.userData.br>0){zt.userData.br=Math.max(0,zt.userData.br-i);let u=1-zt.userData.br/1.2;zt.position.y=-.32+Math.sin(u*Math.PI)*2,zt.rotation.z=Math.sin(u*Math.PI)*1.2}}if(wt==="jump"||wt==="card"){let u=Math.min(Yr/1.1,1),f=new N(ve.x,0,ve.z),d=Ze.aspect<1?new N(0,1.5,4.2):new N(-.1,2.6,3.6);zt.scale.setScalar((zt.userData.s||1)*(1-u*(zt.userData.boss?.6:.35))),zt.position.lerpVectors(f,d,u),zt.position.y+=Math.sin(u*Math.PI)*1.6;let p=Math.atan2(Ze.position.x-zt.position.x,Ze.position.z-zt.position.z);zt.rotation.set(0,p*u+Jc+($r?0:.15*Math.sin(t*1.5))*u+(1-u)*1.4,Math.sin(t*10)*.25*(1-u)+.15+Math.sin(t*3)*.08*u),u>=1&&(zt.position.y+=Math.sin(t*2.2)*.04)}if(wt==="lose"){let u=Math.min(Yr/1.2,1);zt.position.y=-.3+Math.sin(u*Math.PI)*1.4,zt.position.z-=i*3,zt.rotation.z=u*3,u>=1&&_o()}}let s=n&&e?-.72-Math.sin(t*12)*.03-We.prog*.08:wt==="reel"?-.75-Math.sin(t*12)*.03-(1-Nc())*.1:wt==="cast"?xi.rotation.x:-.95+Math.sin(t*.8)*.01;wt!=="cast"&&(xi.rotation.x+=(s-xi.rotation.x)*i*6),qc.rotation.x+=wt==="reel"&&_i>0||n&&We.prog>0?i*18:0,Gc.getWorldPosition(mi);let r=(wt==="jump"||wt==="card")&&zt,a=n&&e?e:r?zt.userData.mouth?zt.userData.mouth.getWorldPosition(Jv):zt.position:ti.position,l=r||n?0:.16,c=fo.geometry.attributes.position,o=wt==="reel"||n?.05:wt==="cast"?.2:.7;fo.visible=n?!!e:wt!=="idle";for(let h=0;h<Xu;h++){let u=h/(Xu-1);c.setXYZ(h,mi.x+(a.x-mi.x)*u,mi.y+(a.y+l-mi.y)*u-Math.sin(u*Math.PI)*(r?.04:o),mi.z+(a.z-mi.z)*u)}c.needsUpdate=!0;for(let h=0;h<go;h++){if(Bc[h]<=0){Gi[h*3+1]=-50;continue}Bc[h]-=i*.9,qs[h*3+1]-=9.8*i,Gi[h*3]+=qs[h*3]*i,Gi[h*3+1]+=qs[h*3+1]*i,Gi[h*3+2]+=qs[h*3+2]*i,Gi[h*3+1]<0&&(Bc[h]=0)}cd.attributes.position.needsUpdate=!0;for(let h=zc.length-1;h>=0;h--){let u=zc[h];u.t+=i,u.m.scale.setScalar(.15+u.t*1.6),u.m.material.opacity=.55*(1-u.t/1.4),u.t>1.4&&(_e.remove(u.m),zc.splice(h,1))}vi.render(_e,Ze)}Mi!=null&&!Si()&&yn("\u041D\u0430\u0442\u0438\u0441\u043D\u0438 \xAB\u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0443\u0434\u043A\u0443\xBB \u0430\u0431\u043E \u041F\u0440\u043E\u0431\u0456\u043B \u{1F3A3}");hm();location.hash==="#sadok"&&ne("#col").click();(function(){let i=window.visualViewport;if(!i)return;let t=document.documentElement,e=()=>{let n=Math.max(0,Math.round(innerHeight-i.height-i.offsetTop));t.style.setProperty("--kb",n+"px"),ju=n,t.classList.toggle("kbd-open",n>120)};i.addEventListener("resize",e),i.addEventListener("scroll",e)})();window.__ryb={aquarium:rm,chas:We,get lineGap(){if(!zt||!zt.userData.mouth)return-1;let i=fo.geometry.attributes.position,t=i.count-1,e=zt.userData.mouth.getWorldPosition(new N);return Math.hypot(i.getX(t)-e.x,i.getY(t)-e.y,i.getZ(t)-e.z)},get sag(){let i=fo.geometry.attributes.position,t=i.count-1,e=1e9;for(let n=0;n<=t;n++)e=Math.min(e,i.getY(n));return Math.min(i.getY(0),i.getY(t))-e},get free(){return ln()},sim(i){let t=[];for(let e=0;e<i;e++){let n=Jp();t.push(n.junk?"\u{1F9FA}"+n.n:n.n+": "+jp(n)),n.junk&&($t.junk[n.id]=1)}return t},set force(i){Ws=i},get phase(){return xs},get lvl(){return bi()},get state(){return wt},get text(){return _n},get bait(){return ps},get pos(){return _i},get tl(){return[Hn,En,qr,$s]},set left(i){Hn=i},onChar:hd};
