/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gf=0,vu=1,Vf=2;var Sr=1,Wf=2,Eo=3,xi=0,Hn=1,Kt=2,br=0,To=1,Mu=2,Su=3,bu=4,Xf=5;var wr=100,qf=101,Yf=102,Zf=103,Jf=104,$f=200,Tc=201,jf=202,Kf=203,wu=204,Eu=205,Qf=206,e0=207,t0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,Xl=0,ql=1,Yl=2,oo=3,Zl=4,Jl=5,$l=6,jl=7,Tu=0,l0=1,c0=2,ns=0,Au=1,Ru=2,Cu=3,Iu=4,Pu=5,Lu=6,Na=7;var Du=300,Ms=301,Ys=302,Ua=303,Fa=304,ao=1e3,Ki=1001,Kl=1002,gn=1003,Ac=1004;var Nu=1005;var jn=1006,h0=1007;var Er=1008;var ri=1009,Uu=1010,Fu=1011,Ao=1012,Rc=1013,Gi=1014,ei=1015,yi=1016,Cc=1017,Ic=1018,Tr=1020,Ou=35902,zu=35899,ku=1021,Bu=1022,Vi=1023,es=1026,is=1027,Pc=1028,Lc=1029,Zs=1030,Dc=1031;var Nc=1033,Oa=33776,za=33777,ka=33778,Ba=33779,Uc=35840,Fc=35841,Oc=35842,zc=35843,kc=36196,Bc=37492,Hc=37496,Gc=37488,Vc=37489,Ha=37490,Wc=37491,Xc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,$c=37813,jc=37814,Kc=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,sh=37821,rh=36492,oh=36494,ah=36495,lh=36283,ch=36284,Ga=36285,hh=36286;var ha=2300,Ql=2301,Vl=2302,au=2303,lu=2400,cu=2401,hu=2402;var u0=3200;var uh=0,d0=1,Ss="",zn="srgb",ua="srgb-linear",da="linear",jt="srgb";var Wl=7680;var f0=519,p0=512,m0=513,g0=514,Hu=515,x0=516,y0=517,Gu=518,Vu=519,_0=35044;var Wu="300 es",Ti=2e3,lo=2001;function hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var um={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(um.Float16Array=Float16Array);function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=fa("canvas");return i.style.display="block",i}var rf={},co=null;function Xu(...i){let e="THREE."+i.shift();co?co("log",e,...i):console.log(e,...i)}function M0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function vt(...i){i=M0(i);let e="THREE."+i.shift();if(co)co("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=M0(i);let e="THREE."+i.shift();if(co)co("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qi(...i){let e=i.join(" ");e in rf||(rf[e]=!0,vt(...i))}function S0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var b0={[Xl]:Xl,[Yl]:$l,[Zl]:Zl,[oo]:Jl,[ql]:ql,[$l]:Yl,[jl]:jl,[Jl]:oo},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,oa=Math.PI/180,ho=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function qu(i,e){return(i%e+e)%e}function fm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pm(i,e,t){return i!==e?(t-i)/(e-i):0}function aa(i,e,t){return(1-t)*i+t*e}function mm(i,e,t,n){return aa(i,e,1-Math.exp(-t*n))}function gm(i,e=1){return e-Math.abs(qu(i,e*2)-e)}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _m(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vm(i,e){return i+Math.random()*(e-i)}function Mm(i){return i*(.5-Math.random())}function Sm(i){i!==void 0&&(of=i);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*oa}function wm(i){return i*ho}function Em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Am(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),g=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*d,a*c);break;case"XZX":i.set(a*d,l*x,l*g,a*c);break;case"YXY":i.set(l*g,a*d,l*x,a*c);break;case"ZYZ":i.set(l*x,l*g,a*d,a*c);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function w0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function E0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dh={DEG2RAD:oa,RAD2DEG:ho,generateUUID:Ar,clamp:Nt,euclideanModulo:qu,mapLinear:fm,inverseLerp:pm,lerp:aa,damp:mm,pingpong:gm,smoothstep:xm,smootherstep:ym,randInt:_m,randFloat:vm,randFloatSpread:Mm,seededRandom:Sm,degToRad:bm,radToDeg:wm,isPowerOfTwo:Em,ceilPowerOfTwo:Tm,floorPowerOfTwo:Va,setQuaternionFromProperEuler:Am,normalize:E0,denormalize:w0},Qu=class Qu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qu.prototype.isVector2=!0;var Me=Qu,Ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],p=r[o+0],g=r[o+1],x=r[o+2],b=r[o+3];if(h!==b||l!==p||c!==g||d!==x){let _=l*p+c*g+d*x+h*b;_<0&&(p=-p,g=-g,x=-x,b=-b,_=-_);let y=1-a;if(_<.9995){let S=Math.acos(_),I=Math.sin(S);y=Math.sin(y*S)/I,a=Math.sin(a*S)/I,l=l*y+p*a,c=c*y+g*a,d=d*y+x*a,h=h*y+b*a}else{l=l*y+p*a,c=c*y+g*a,d=d*y+x*a,h=h*y+b*a;let S=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=S,c*=S,d*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],p=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+d*h+l*g-c*p,e[t+1]=l*x+d*p+c*h-a*g,e[t+2]=c*x+d*g+a*p-l*h,e[t+3]=d*x-a*h-l*p-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),p=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*d*h+c*g*x,this._y=c*g*h-p*d*x,this._z=c*d*x+p*g*h,this._w=c*d*h-p*g*x;break;case"YXZ":this._x=p*d*h+c*g*x,this._y=c*g*h-p*d*x,this._z=c*d*x-p*g*h,this._w=c*d*h+p*g*x;break;case"ZXY":this._x=p*d*h-c*g*x,this._y=c*g*h+p*d*x,this._z=c*d*x+p*g*h,this._w=c*d*h-p*g*x;break;case"ZYX":this._x=p*d*h-c*g*x,this._y=c*g*h+p*d*x,this._z=c*d*x-p*g*h,this._w=c*d*h+p*g*x;break;case"YZX":this._x=p*d*h+c*g*x,this._y=c*g*h+p*d*x,this._z=c*d*x-p*g*h,this._w=c*d*h-p*g*x;break;case"XZY":this._x=p*d*h-c*g*x,this._y=c*g*h-p*d*x,this._z=c*d*x+p*g*h,this._w=c*d*h+p*g*x;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],p=n+a+h;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(d-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ed=class ed{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ed.prototype.isVector3=!0;var Y=ed,Fh=new Y,af=new Ai,td=class td{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],p=n[2],g=n[5],x=n[8],b=s[0],_=s[3],y=s[6],S=s[1],I=s[4],R=s[7],E=s[2],w=s[5],f=s[8];return r[0]=o*b+a*S+l*E,r[3]=o*_+a*I+l*w,r[6]=o*y+a*R+l*f,r[1]=c*b+d*S+h*E,r[4]=c*_+d*I+h*w,r[7]=c*y+d*R+h*f,r[2]=p*b+g*S+x*E,r[5]=p*_+g*I+x*w,r[8]=p*y+g*R+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,p=a*l-d*r,g=c*r-o*l,x=t*h+n*p+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=h*b,e[1]=(s*c-d*n)*b,e[2]=(a*n-s*o)*b,e[3]=p*b,e[4]=(d*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=g*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};td.prototype.isMatrix3=!0;var Et=td,Oh=new Et,lf=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rm(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:e,whitePoint:n,transfer:da,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),i}var Wt=Rm();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=fa("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var Im=0,kh=new Y,Kn=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=jn,o=Er,a=Vi,l=ri,c=i.DEFAULT_ANISOTROPY,d=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ar(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ao:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ao:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Du;Kn.DEFAULT_ANISOTROPY=1;var nd=class nd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],g=l[5],x=l[9],b=l[2],_=l[6],y=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-b)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+b)<.1&&Math.abs(x+_)<.1&&Math.abs(c+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,R=(g+1)/2,E=(y+1)/2,w=(d+p)/4,f=(h+b)/4,M=(x+_)/4;return I>R&&I>E?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=f/n):R>E?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=w/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((_-x)*(_-x)+(h-b)*(h-b)+(p-d)*(p-d));return Math.abs(S)<.001&&(S=1),this.x=(_-x)/S,this.y=(h-b)/S,this.z=(p-d)/S,this.w=Math.acos((c+g+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nd.prototype.isVector4=!0;var tn=nd,tc=class extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends tc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ec=class Ec{constructor(e,t,n,s,r,o,a,l,c,d,h,p,g,x,b,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,h,p,g,x,b,_)}set(e,t,n,s,r,o,a,l,c,d,h,p,g,x,b,_){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=d,y[10]=h,y[14]=p,y[3]=g,y[7]=x,y[11]=b,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),o=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*d,g=o*h,x=a*d,b=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=p-b*c,t[9]=-a*l,t[2]=b-p*c,t[6]=x+g*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*d,g=l*h,x=c*d,b=c*h;t[0]=p+b*a,t[4]=x*a-g,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=g*a-x,t[6]=b+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*d,g=l*h,x=c*d,b=c*h;t[0]=p-b*a,t[4]=-o*h,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*d,t[9]=b-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*d,g=o*h,x=a*d,b=a*h;t[0]=l*d,t[4]=x*c-g,t[8]=p*c+b,t[1]=l*h,t[5]=b*c+p,t[9]=g*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,g=o*c,x=a*l,b=a*c;t[0]=l*d,t[4]=b-p*h,t[8]=x*h+g,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=g*h+x,t[10]=p-b*h}else if(e.order==="XZY"){let p=o*l,g=o*c,x=a*l,b=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=p*h+b,t[5]=o*d,t[9]=g*h-x,t[2]=x*h-g,t[6]=a*d,t[10]=b*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pm,e,Lm)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ds.crossVectors(n,ci),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ds.crossVectors(n,ci)),Ds.normalize(),ml.crossVectors(ci,Ds),s[0]=Ds.x,s[4]=ml.x,s[8]=ci.x,s[1]=Ds.y,s[5]=ml.y,s[9]=ci.y,s[2]=Ds.z,s[6]=ml.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],p=n[9],g=n[13],x=n[2],b=n[6],_=n[10],y=n[14],S=n[3],I=n[7],R=n[11],E=n[15],w=s[0],f=s[4],M=s[8],O=s[12],D=s[1],L=s[5],z=s[9],N=s[13],H=s[2],V=s[6],J=s[10],W=s[14],ne=s[3],$=s[7],j=s[11],Te=s[15];return r[0]=o*w+a*D+l*H+c*ne,r[4]=o*f+a*L+l*V+c*$,r[8]=o*M+a*z+l*J+c*j,r[12]=o*O+a*N+l*W+c*Te,r[1]=d*w+h*D+p*H+g*ne,r[5]=d*f+h*L+p*V+g*$,r[9]=d*M+h*z+p*J+g*j,r[13]=d*O+h*N+p*W+g*Te,r[2]=x*w+b*D+_*H+y*ne,r[6]=x*f+b*L+_*V+y*$,r[10]=x*M+b*z+_*J+y*j,r[14]=x*O+b*N+_*W+y*Te,r[3]=S*w+I*D+R*H+E*ne,r[7]=S*f+I*L+R*V+E*$,r[11]=S*M+I*z+R*J+E*j,r[15]=S*O+I*N+R*W+E*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],p=e[10],g=e[14],x=e[3],b=e[7],_=e[11],y=e[15],S=l*g-c*p,I=a*g-c*h,R=a*p-l*h,E=o*g-c*d,w=o*p-l*d,f=o*h-a*d;return t*(b*S-_*I+y*R)-n*(x*S-_*E+y*w)+s*(x*I-b*E+y*f)-r*(x*R-b*w+_*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],p=e[10],g=e[11],x=e[12],b=e[13],_=e[14],y=e[15],S=t*a-n*o,I=t*l-s*o,R=t*c-r*o,E=n*l-s*a,w=n*c-r*a,f=s*c-r*l,M=d*b-h*x,O=d*_-p*x,D=d*y-g*x,L=h*_-p*b,z=h*y-g*b,N=p*y-g*_,H=S*N-I*z+R*L+E*D-w*O+f*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return e[0]=(a*N-l*z+c*L)*V,e[1]=(s*z-n*N-r*L)*V,e[2]=(b*f-_*w+y*E)*V,e[3]=(p*w-h*f-g*E)*V,e[4]=(l*D-o*N-c*O)*V,e[5]=(t*N-s*D+r*O)*V,e[6]=(_*R-x*f-y*I)*V,e[7]=(d*f-p*R+g*I)*V,e[8]=(o*z-a*D+c*M)*V,e[9]=(n*D-t*z-r*M)*V,e[10]=(x*w-b*R+y*S)*V,e[11]=(h*R-d*w-g*S)*V,e[12]=(a*O-o*L-l*M)*V,e[13]=(t*L-n*O+s*M)*V,e[14]=(b*I-x*E-_*S)*V,e[15]=(d*E-h*I+p*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,p=r*c,g=r*d,x=r*h,b=o*d,_=o*h,y=a*h,S=l*c,I=l*d,R=l*h,E=n.x,w=n.y,f=n.z;return s[0]=(1-(b+y))*E,s[1]=(g+R)*E,s[2]=(x-I)*E,s[3]=0,s[4]=(g-R)*w,s[5]=(1-(p+y))*w,s[6]=(_+S)*w,s[7]=0,s[8]=(x+I)*f,s[9]=(_-S)*f,s[10]=(1-(p+b))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qr.set(s[0],s[1],s[2]).length(),a=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,d=1/a,h=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=d,Ui.elements[5]*=d,Ui.elements[6]*=d,Ui.elements[8]*=h,Ui.elements[9]*=h,Ui.elements[10]*=h,t.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ti,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),g=(n+s)/(n-s),x,b;if(l)x=r/(o-r),b=o*r/(o-r);else if(a===Ti)x=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===lo)x=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),g=-(n+s)/(n-s),x,b;if(l)x=1/(o-r),b=o/(o-r);else if(a===Ti)x=-2/(o-r),b=-(o+r)/(o-r);else if(a===lo)x=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ec.prototype.isMatrix4=!0;var Yt=Ec,qr=new Y,Ui=new Yt,Pm=new Y(0,0,0),Lm=new Y(1,1,1),Ds=new Y,ml=new Y,ci=new Y,hf=new Yt,uf=new Ai,_s=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,df=new Y,Yr=new Ai,fs=new Yt,gl=new Y,Qo=new Y,Nm=new Y,Um=new Ai,ff=new Y(1,0,0),pf=new Y(0,1,0),mf=new Y(0,0,1),gf={type:"added"},Fm={type:"removed"},Zr={type:"childadded",child:null},Bh={type:"childremoved",child:null},Hh=!0,Gh=!0,kn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new _s,n=new Ai,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Et}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Hh,this.matrixWorldAutoUpdate=Gh,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gl.copy(e):gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Qo,gl,this.up):fs.lookAt(gl,Qo,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(fs),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fm),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),p=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh=e}};kn.DEFAULT_UP=new Y(0,1,0);var Ut=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Om={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let _=t.getJointPose(b,n),y=this._getHandJoint(c,b);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&p>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=qu(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vh(o,r,e+1/3),this.g=Vh(o,r,e),this.b=Vh(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function n(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let n=T0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return Wt.workingToColorSpace(Wn.copy(this),e),Math.round(Nt(Wn.r*255,0,255))*65536+Math.round(Nt(Wn.g*255,0,255))*256+Math.round(Nt(Wn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=zn){Wt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(fr),Fi.s===0&&(Fi.h=fr.h),fr.s===0&&(fr.h=Fi.h);let n=aa(Fi.h,fr.h,t),s=aa(Fi.s,fr.s,t),r=aa(Fi.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new it;it.NAMES=T0;var ma=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mo=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new Y,ps=new Y,Wh=new Y,ms=new Y,Jr=new Y,$r=new Y,xf=new Y,Xh=new Y,qh=new Y,Yh=new Y,Zh=new tn,Jh=new tn,$h=new tn,ga=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),ps.subVectors(n,t),Wh.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(ps),l=Oi.dot(Wh),c=ps.dot(ps),d=ps.dot(Wh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,g=(c*l-a*d)*p,x=(o*d-a*l)*p;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zh.setScalar(0),Jh.setScalar(0),$h.setScalar(0),Zh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),$h.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector($h,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),ps.subVectors(e,t),Oi.cross(ps).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Oi.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),$r.subVectors(r,n),Xh.subVectors(e,n);let l=Jr.dot(Xh),c=$r.dot(Xh);if(l<=0&&c<=0)return t.copy(n);qh.subVectors(e,s);let d=Jr.dot(qh),h=$r.dot(qh);if(d>=0&&h<=d)return t.copy(s);let p=l*h-d*c;if(p<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Jr,o);Yh.subVectors(e,r);let g=Jr.dot(Yh),x=$r.dot(Yh);if(x>=0&&g<=x)return t.copy(r);let b=g*c-l*x;if(b<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector($r,a);let _=d*x-g*h;if(_<=0&&h-d>=0&&g-x>=0)return xf.subVectors(r,s),a=(h-d)/(h-d+(g-x)),t.copy(s).addScaledVector(xf,a);let y=1/(_+b+p);return o=b*y,a=p*y,t.copy(n).addScaledVector(Jr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ea),yl.subVectors(this.max,ea),jr.subVectors(e.a,ea),Kr.subVectors(e.b,ea),Qr.subVectors(e.c,ea),!jh(zm,jr,Kr,Qr,yl)))return!1;Ns.subVectors(Kr,jr),Us.subVectors(Qr,Kr),pr.subVectors(jr,Qr);let t=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-pr.z,pr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,pr.z,0,-pr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-pr.y,pr.x,0];return jh(t,jr,Kr,Qr,yl)?(_l.crossVectors(Ns,Us),t=[_l.x,_l.y,_l.z],jh(t,jr,Kr,Qr,yl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],zi=new Y,xl=new Ri,jr=new Y,Kr=new Y,Qr=new Y,Ns=new Y,Us=new Y,pr=new Y,ea=new Y,yl=new Y,_l=new Y,mr=new Y,zm=[1,0,0,0,1,0,0,0,1];function jh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mr.fromArray(i,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),d=n.dot(mr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var In=new Y,vl=new Me,km=0,Pn=class extends ts{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_0,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):w0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):E0(e,this.array)}};var go=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bm=new Ri,ta=new Y,Kh=new Y,Os=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);let t=ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(Kh)),this.expandByPoint(ta.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hm=0,Ei=new Yt,Qh=new kn,eo=new Y,hi=new Ri,na=new Ri,$i=new Y,Ml=new Y,Sl=new Y,_n=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?xo:go)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ml.addVectors(this.boundingBox.min,hi.min),Sl.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Ml),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(Ml.addVectors(hi.min,na.min),Sl.addVectors(hi.max,na.max),hi.expandByPoint(Ml),hi.expandByPoint(Sl)):(hi.expandByPoint(na.min),hi.expandByPoint(na.max))}hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)$i.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),$i.add(eo)),s=Math.max(s,n.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new Y,l[O]=new Y;let d=new Y,h=new Y,p=new Y,g=new Me,x=new Me,b=new Me,_=new Y,y=new Y;function S(O,D,L){c[O]=c[D]=c[L]=1,d.fromBufferAttribute(n,O),h.fromBufferAttribute(n,D),p.fromBufferAttribute(n,L),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,D),b.fromBufferAttribute(r,L),h.sub(d),p.sub(d),x.sub(g),b.sub(g);let z=1/(x.x*b.y-b.x*x.y);isFinite(z)&&(_.copy(h).multiplyScalar(b.y).addScaledVector(p,-x.y).multiplyScalar(z),y.copy(p).multiplyScalar(x.x).addScaledVector(h,-b.x).multiplyScalar(z),a[O].add(_),a[D].add(_),a[L].add(_),l[O].add(y),l[D].add(y),l[L].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let O=0,D=I.length;O<D;++O){let L=I[O],z=L.start,N=L.count;for(let H=z,V=Math.min(e.count,z+N);H<V;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let R=new Y,E=new Y,w=new Y,f=new Y;function M(O){w.fromBufferAttribute(s,O),f.copy(w);let D=a[O];R.copy(D),R.sub(w.multiplyScalar(w.dot(D))).normalize(),R.lengthSq()===0&&(Math.abs(f.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(f,R).normalize()),E.crossVectors(f,D);let z=E.dot(l[O])<0?-1:1;o.setXYZW(O,R.x,R.y,R.z,z)}for(let O=0,D=n.count;O<D;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,d=new Y,h=new Y;if(e)for(let p=0,g=e.count;p<g;p+=3){let x=e.getX(p+0),b=e.getX(p+1),_=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,_),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,_),a.add(d),l.add(d),c.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$i.fromBufferAttribute(e,t),$i.normalize(),e.setXYZ(t,$i.x,$i.y,$i.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,h=a.normalized,p=new c.constructor(l.length*d),g=0,x=0;for(let b=0,_=l.length;b<_;b++){a.isInterleavedBufferAttribute?g=l[b]*a.data.stride+a.offset:g=l[b]*d;for(let y=0;y<d;y++)p[x++]=c[g++]}return new Pn(p,d,h)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){let p=c[d],g=e(p,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){let g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let p=0,g=h.length;p<g;p++)d.push(h[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eu=new Y,Gm=new Y,Vm=new Et,ki=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eu.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vm.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wm=0,zs=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=To,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ki().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xs=new Y,tu=new Y,bl=new Y,wl=new Y,xa=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tu.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bl),a=wl.dot(this.direction),l=-wl.dot(bl),c=wl.lengthSq(),d=Math.abs(1-o*o),h,p,g,x;if(d>0)if(h=o*l-a,p=o*a-l,x=r*d,h>=0)if(p>=-x)if(p<=x){let b=1/d;h*=b,p*=b,g=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*l)+c;else p<=-x?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+p*(p+2*l)+c):p<=x?(h=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tu).addScaledVector(bl,p),g}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=e.x-o.x,p=e.y-o.y,g=e.z-o.z,x=t.x-o.x,b=t.y-o.y,_=t.z-o.z,y=n.x-o.x,S=n.y-o.y,I=n.z-o.z,R=Math.abs(l),E=Math.abs(c),w=Math.abs(d),f,M,O,D,L,z,N,H,V,J,W,ne;if(R>=E&&R>=w?(O=l,z=h,V=x,ne=y,l>=0?(f=c,M=d,D=p,L=g,N=b,H=_,J=S,W=I):(f=d,M=c,D=g,L=p,N=_,H=b,J=I,W=S)):E>=w?(O=c,z=p,V=b,ne=S,c>=0?(f=d,M=l,D=g,L=h,N=_,H=x,J=I,W=y):(f=l,M=d,D=h,L=g,N=x,H=_,J=y,W=I)):(O=d,z=g,V=_,ne=I,d>=0?(f=l,M=c,D=h,L=p,N=x,H=b,J=y,W=S):(f=c,M=l,D=p,L=h,N=b,H=x,J=S,W=y)),O===0)return null;let $=f/O,j=M/O,Te=1/O,Ge=D-$*z,de=L-j*z,T=N-$*V,m=H-j*V,ae=J-$*ne,st=W-j*ne,Le=ae*m-st*T,tt=Ge*st-de*ae,Gt=T*de-m*Ge;if(s){if(Le<0||tt<0||Gt<0)return null}else if((Le<0||tt<0||Gt<0)&&(Le>0||tt>0||Gt>0))return null;let ht=Le+tt+Gt;if(ht===0)return null;let Mt=Te*(Le*z+tt*V+Gt*ne);return(ht>0?Mt<0:Mt>0)?null:this.at(Mt/ht,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yf=new Yt,gr=new xa,El=new Os,_f=new Y,Tl=new Y,Al=new Y,Rl=new Y,vf=new Y,Mf=new Y,Sf=new Y,Cl=new Me,Il=new Me,Pl=new Me,nu=new tn,Ll=new tn,bf=new Y,Dl=new Y,Ct=class extends kn{constructor(e=new _n,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ll.setScalar(0);for(let c=0,d=o.length;c<d;c++){let h=l[c];h!==0&&(nu.fromBufferAttribute(o[c],t),a?Ll.addScaledVector(nu,h):Ll.addScaledVector(nu.sub(n),h))}n.add(Ll)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(El.containsPoint(gr.origin)===!1&&(gr.intersectSphere(El,_f)===null||gr.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(r).invert(),gr.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=p.length;x<b;x++){let _=p[x],y=o[_.materialIndex],S=Math.max(_.start,g.start),I=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let R=S,E=I;R<E;R+=3){let w=a.getX(R),f=a.getX(R+1),M=a.getX(R+2);s=Nl(this,y,e,n,c,d,h,w,f,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),b=Math.min(a.count,g.start+g.count);for(let _=x,y=b;_<y;_+=3){let S=a.getX(_),I=a.getX(_+1),R=a.getX(_+2);s=Nl(this,o,e,n,c,d,h,S,I,R),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,b=p.length;x<b;x++){let _=p[x],y=o[_.materialIndex],S=Math.max(_.start,g.start),I=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let R=S,E=I;R<E;R+=3){let w=R,f=R+1,M=R+2;s=Nl(this,y,e,n,c,d,h,w,f,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let _=x,y=b;_<y;_+=3){let S=_,I=_+1,R=_+2;s=Nl(this,o,e,n,c,d,h,S,I,R),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Xm(i,e,t,n,s,r,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:i}}function Nl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Tl),i.getVertexAttribute("position",l,Al),i.getVertexAttribute("position",c,Rl);let d=Xm(i,e,t,n,Tl,Al,Rl,bf);if(d){let h=new Y;ga.getBarycoord(bf,Tl,Al,Rl,h),s&&(i.getVertexAttribute("uv",a,Cl),i.getVertexAttribute("uv",l,Il),i.getVertexAttribute("uv",c,Pl),d.uv=new Me().addScaledVector(Cl,h.x).addScaledVector(Il,h.y).addScaledVector(Pl,h.z)),r&&(i.getVertexAttribute("uv1",a,Cl),i.getVertexAttribute("uv1",l,Il),i.getVertexAttribute("uv1",c,Pl),d.uv1=new Me().addScaledVector(Cl,h.x).addScaledVector(Il,h.y).addScaledVector(Pl,h.z)),o&&(i.getVertexAttribute("normal",a,vf),i.getVertexAttribute("normal",l,Mf),i.getVertexAttribute("normal",c,Sf),d.normal=new Y().addScaledVector(vf,h.x).addScaledVector(Mf,h.y).addScaledVector(Sf,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new Y,materialIndex:0};ga.getNormal(Tl,Al,Rl,p.normal),d.face=p,d.barycoord=h}return d}var ya=class extends Kn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,d=gn,h,p){super(null,o,a,l,c,d,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},to=new Yt,wf=new Yt,Ul=[],Ef=new Ri,qm=new Yt,ia=new Ct,sa=new Os,vs=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),Ef.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(Ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),sa.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,to),wf.multiplyMatrices(n,to),ia.matrixWorld=wf,ia.raycast(e,Ul);for(let o=0,a=Ul.length;o<a;o++){let l=Ul[o];l.instanceId=r,l.object=this,t.push(l)}Ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Pc,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new Os,Ym=new Me(.5,.5),Fl=new Y,Bs=class{constructor(e=new ki,t=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],h=r[5],p=r[6],g=r[7],x=r[8],b=r[9],_=r[10],y=r[11],S=r[12],I=r[13],R=r[14],E=r[15];if(s[0].setComponents(c-o,g-d,y-x,E-S).normalize(),s[1].setComponents(c+o,g+d,y+x,E+S).normalize(),s[2].setComponents(c+a,g+h,y+b,E+I).normalize(),s[3].setComponents(c-a,g-h,y-b,E-I).normalize(),n)s[4].setComponents(l,p,_,R).normalize(),s[5].setComponents(c-l,g-p,y-_,E-R).normalize();else if(s[4].setComponents(c-l,g-p,y-_,E-R).normalize(),t===Ti)s[5].setComponents(c+l,g+p,y+_,E+R).normalize();else if(t===lo)s[5].setComponents(l,p,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=Ym.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fl.x=s.normal.x>0?e.max.x:e.min.x,Fl.y=s.normal.y>0?e.max.y:e.min.y,Fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new Yt,ic=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends Kn{constructor(e=[],t=Ms,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Kn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Kn{constructor(e,t,n=Gi,s,r,o,a=gn,l=gn,c,d=es,h=1){if(d!==es&&d!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends Bi{constructor(e,t=Gi,n=Ms,s,r,o=gn,a=gn,l,c=es){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class i extends _n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],h=[],p=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2));function x(b,_,y,S,I,R,E,w,f,M,O){let D=R/f,L=E/M,z=R/2,N=E/2,H=w/2,V=f+1,J=M+1,W=0,ne=0,$=new Y;for(let j=0;j<J;j++){let Te=j*L-N;for(let Ge=0;Ge<V;Ge++){let de=Ge*D-z;$[b]=de*S,$[_]=Te*I,$[y]=H,c.push($.x,$.y,$.z),$[b]=0,$[_]=0,$[y]=w>0?1:-1,d.push($.x,$.y,$.z),h.push(Ge/f),h.push(1-j/M),W+=1}}for(let j=0;j<M;j++)for(let Te=0;Te<f;Te++){let Ge=p+Te+V*j,de=p+Te+V*(j+1),T=p+(Te+1)+V*(j+1),m=p+(Te+1)+V*j;l.push(Ge,de,m),l.push(de,T,m),ne+=6}a.addGroup(g,ne,O),g+=ne,p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},yo=class i extends _n{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],d=t/2,h=Math.PI/2*e,p=t,g=2*h+p,x=n*2+r,b=s+1,_=new Y,y=new Y;for(let S=0;S<=x;S++){let I=0,R=0,E=0,w=0;if(S<=n){let O=S/n,D=O*Math.PI/2;R=-d-e*Math.cos(D),E=e*Math.sin(D),w=-e*Math.cos(D),I=O*h}else if(S<=n+r){let O=(S-n)/r;R=-d+O*t,E=e,w=0,I=h+O*p}else{let O=(S-n-r)/n,D=O*Math.PI/2;R=d+e*Math.sin(D),E=e*Math.cos(D),w=e*Math.sin(D),I=h+p+O*h}let f=Math.max(0,Math.min(1,I/g)),M=0;S===0?M=-.5/s:S===x&&(M=.5/s);for(let O=0;O<=s;O++){let D=O/s,L=D*Math.PI*2,z=Math.sin(L),N=Math.cos(L);y.x=-E*N,y.y=R,y.z=E*z,a.push(y.x,y.y,y.z),_.set(-E*N,w,E*z),_.normalize(),l.push(_.x,_.y,_.z),c.push(D+M,f)}if(S>0){let O=(S-1)*b;for(let D=0;D<s;D++){let L=O+D,z=O+D+1,N=S*b+D,H=S*b+D+1;o.push(L,z,N),o.push(z,H,N)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_o=class i extends _n{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Y,d=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let g=n+h/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ot=class i extends _n{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],p=[],g=[],x=0,b=[],_=n/2,y=0;S(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(d),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(g,2));function S(){let R=new Y,E=new Y,w=0,f=(t-e)/n;for(let M=0;M<=r;M++){let O=[],D=M/r,L=D*(t-e)+e;for(let z=0;z<=s;z++){let N=z/s,H=N*l+a,V=Math.sin(H),J=Math.cos(H);E.x=L*V,E.y=-D*n+_,E.z=L*J,h.push(E.x,E.y,E.z),R.set(V,f,J).normalize(),p.push(R.x,R.y,R.z),g.push(N,1-D),O.push(x++)}b.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){let D=b[O][M],L=b[O+1][M],z=b[O+1][M+1],N=b[O][M+1];(e>0||O!==0)&&(d.push(D,L,N),w+=3),(t>0||O!==r-1)&&(d.push(L,z,N),w+=3)}c.addGroup(y,w,0),y+=w}function I(R){let E=x,w=new Me,f=new Y,M=0,O=R===!0?e:t,D=R===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,_*D,0),p.push(0,D,0),g.push(.5,.5),x++;let L=x;for(let z=0;z<=s;z++){let H=z/s*l+a,V=Math.cos(H),J=Math.sin(H);f.x=O*J,f.y=_*D,f.z=O*V,h.push(f.x,f.y,f.z),p.push(0,D,0),w.x=V*.5+.5,w.y=J*.5*D+.5,g.push(w.x,w.y),x++}for(let z=0;z<s;z++){let N=E+z,H=L+z;R===!0?d.push(H,H+1,N):d.push(H+1,H,N),M+=3}c.addGroup(y,M,R===!0?1:2),y+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class i extends ot{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sc=class i extends _n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let I=new Y,R=new Y,E=new Y;for(let w=0;w<t.length;w+=3)g(t[w+0],I),g(t[w+1],R),g(t[w+2],E),l(I,R,E,S)}function l(S,I,R,E){let w=E+1,f=[];for(let M=0;M<=w;M++){f[M]=[];let O=S.clone().lerp(R,M/w),D=I.clone().lerp(R,M/w),L=w-M;for(let z=0;z<=L;z++)z===0&&M===w?f[M][z]=O:f[M][z]=O.clone().lerp(D,z/L)}for(let M=0;M<w;M++)for(let O=0;O<2*(w-M)-1;O++){let D=Math.floor(O/2);O%2===0?(p(f[M][D+1]),p(f[M+1][D]),p(f[M][D])):(p(f[M][D+1]),p(f[M+1][D+1]),p(f[M+1][D]))}}function c(S){let I=new Y;for(let R=0;R<r.length;R+=3)I.x=r[R+0],I.y=r[R+1],I.z=r[R+2],I.normalize().multiplyScalar(S),r[R+0]=I.x,r[R+1]=I.y,r[R+2]=I.z}function d(){let S=new Y;for(let I=0;I<r.length;I+=3){S.x=r[I+0],S.y=r[I+1],S.z=r[I+2];let R=_(S)/2/Math.PI+.5,E=y(S)/Math.PI+.5;o.push(R,1-E)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let I=o[S+0],R=o[S+2],E=o[S+4],w=Math.max(I,R,E),f=Math.min(I,R,E);w>.9&&f<.1&&(I<.2&&(o[S+0]+=1),R<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function g(S,I){let R=S*3;I.x=e[R+0],I.y=e[R+1],I.z=e[R+2]}function x(){let S=new Y,I=new Y,R=new Y,E=new Y,w=new Me,f=new Me,M=new Me;for(let O=0,D=0;O<r.length;O+=9,D+=6){S.set(r[O+0],r[O+1],r[O+2]),I.set(r[O+3],r[O+4],r[O+5]),R.set(r[O+6],r[O+7],r[O+8]),w.set(o[D+0],o[D+1]),f.set(o[D+2],o[D+3]),M.set(o[D+4],o[D+5]),E.copy(S).add(I).add(R).divideScalar(3);let L=_(E);b(w,D+0,S,L),b(f,D+2,I,L),b(M,D+4,R,L)}}function b(S,I,R,E){E<0&&S.x===1&&(o[I]=S.x-1),R.x===0&&R.z===0&&(o[I]=E/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new Yt;for(let g=0;g<=e;g++){let x=g/e;s[g]=this.getTangentAt(x,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Nt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Nt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,g=c-this.aY;l=p*d-g*h+this.aX,c=p*h+g*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends vo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let p=(o-r)/c-(a-r)/(c+d)+(a-o)/d,g=(a-o)/d-(l-o)/(d+h)+(l-a)/h;p*=d,g*=d,s(o,a,p,g)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Af=new Y,Rf=new Y,iu=new Zu,su=new Zu,ru=new Zu,oc=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),c=Rf);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Af.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),g),b=Math.pow(h.distanceToSquared(p),g),_=Math.pow(p.distanceToSquared(d),g);b<1e-4&&(b=1),x<1e-4&&(x=b),_<1e-4&&(_=b),iu.initNonuniformCatmullRom(c.x,h.x,p.x,d.x,x,b,_),su.initNonuniformCatmullRom(c.y,h.y,p.y,d.y,x,b,_),ru.initNonuniformCatmullRom(c.z,h.z,p.z,d.z,x,b,_)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(c.x,h.x,p.x,d.x,this.tension),su.initCatmullRom(c.y,h.y,p.y,d.y,this.tension),ru.initCatmullRom(c.z,h.z,p.z,d.z,this.tension));return n.set(iu.calc(l),su.calc(l),ru.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Zm(i,e){let t=1-i;return t*t*e}function Jm(i,e){return 2*(1-i)*i*e}function $m(i,e){return i*i*e}function la(i,e,t,n){return Zm(i,e)+Jm(i,t)+$m(i,n)}function jm(i,e){let t=1-i;return t*t*t*e}function Km(i,e){let t=1-i;return 3*t*t*i*e}function Qm(i,e){return 3*(1-i)*i*i*e}function eg(i,e){return i*i*i*e}function ca(i,e,t,n,s){return jm(i,e)+Km(i,t)+Qm(i,n)+eg(i,s)}var Sa=class extends di{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends di{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y),ca(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends di{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends di{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends di{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends di{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,l.x,c.x,d.x,h.x),Cf(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:oc,CubicBezierCurve:Sa,CubicBezierCurve3:ac,EllipseCurve:vo,LineCurve:ba,LineCurve3:lc,QuadraticBezierCurve:wa,QuadraticBezierCurve3:cc,SplineCurve:Ea}),hc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ta=class extends hc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wa(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Sa(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ci=class extends Ta{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ta().fromJSON(s))}return this}};function tg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=A0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=og(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,h=l;for(let p=t;p<s;p+=t){let g=i[p],x=i[p+1];g<a&&(a=g),x<l&&(l=x),g>d&&(d=g),x>h&&(h=x)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return Aa(r,o,t,a,l,c,0),o}function A0(i,e,t,n,s){let r;if(s===xg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=If(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=If(o/n|0,i[o],i[o+1],r);return r&&Mo(r,r.next)&&(Ca(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mo(t,t.next)||mn(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Aa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ug(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ig(i,n,s,r):ng(i)){e.push(l.i,i.i,c.i),Ca(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sg(_r(i),e),Aa(i,e,t,n,s,r,2)):o===2&&rg(i,e,t,n,s,r):Aa(_r(i),e,t,n,s,r,1);break}}}function ng(i){let e=i.prev,t=i,n=i.next;if(mn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),h=Math.min(a,l,c),p=Math.max(s,r,o),g=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=p&&x.y>=h&&x.y<=g&&ra(s,a,r,l,o,c,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ig(i,e,t,n){let s=i.prev,r=i,o=i.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,p=o.y,g=Math.min(a,l,c),x=Math.min(d,h,p),b=Math.max(a,l,c),_=Math.max(d,h,p),y=du(g,x,e,t,n),S=du(b,_,e,t,n),I=i.prevZ,R=i.nextZ;for(;I&&I.z>=y&&R&&R.z<=S;){if(I.x>=g&&I.x<=b&&I.y>=x&&I.y<=_&&I!==s&&I!==o&&ra(a,d,l,h,c,p,I.x,I.y)&&mn(I.prev,I,I.next)>=0||(I=I.prevZ,R.x>=g&&R.x<=b&&R.y>=x&&R.y<=_&&R!==s&&R!==o&&ra(a,d,l,h,c,p,R.x,R.y)&&mn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;I&&I.z>=y;){if(I.x>=g&&I.x<=b&&I.y>=x&&I.y<=_&&I!==s&&I!==o&&ra(a,d,l,h,c,p,I.x,I.y)&&mn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;R&&R.z<=S;){if(R.x>=g&&R.x<=b&&R.y>=x&&R.y<=_&&R!==s&&R!==o&&ra(a,d,l,h,c,p,R.x,R.y)&&mn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function sg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mo(n,s)&&C0(n,t,t.next,s)&&Ra(n,s)&&Ra(s,n)&&(e.push(n.i,t.i,s.i),Ca(t),Ca(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function rg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pg(o,a)){let l=I0(o,a);o=_r(o,o.next),l=_r(l,l.next),Aa(o,e,t,n,s,r,0),Aa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function og(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=A0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fg(c))}s.sort(ag);for(let r=0;r<s.length;r++)t=lg(s[r],t);return t}function ag(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lg(i,e){let t=cg(i,e);if(!t)return e;let n=I0(t,i);return _r(n,n.next),_r(t,t.next)}function cg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Mo(i,t))return t;do{if(Mo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&R0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ra(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&hg(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function hg(i,e){return mn(i.prev,i,e.prev)<0&&mn(e.next,i,i.next)<0}function ug(i,e,t,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dg(s)}function dg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function R0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ra(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&R0(i,e,t,n,s,r,o,a)}function pg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mg(i,e)&&(Ra(i,e)&&Ra(e,i)&&gg(i,e)&&(mn(i.prev,i,e.prev)||mn(i,e.prev,e))||Mo(i,e)&&mn(i.prev,i,i.next)>0&&mn(e.prev,e,e.next)>0)}function mn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mo(i,e){return i.x===e.x&&i.y===e.y}function C0(i,e,t,n){let s=zl(mn(i,e,t)),r=zl(mn(i,e,n)),o=zl(mn(t,n,i)),a=zl(mn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ol(i,t,e)||r===0&&Ol(i,n,e)||o===0&&Ol(t,i,n)||a===0&&Ol(t,e,n))}function Ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zl(i){return i>0?1:i<0?-1:0}function mg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&C0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ra(i,e){return mn(i.prev,i,i.next)<0?mn(i,e,i.next)>=0&&mn(i,i.prev,e)>=0:mn(i,e,i.prev)<0||mn(i,i.next,e)<0}function gg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function I0(i,e){let t=fu(i.i,i.x,i.y),n=fu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function If(i,e,t,n){let s=fu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pu=class{static triangulate(e,t,n=2){return tg(e,t,n)}},yr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pf(e),Lf(n,e);let o=e.length;t.forEach(Pf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Lf(n,t[l]);let a=pu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hi=class i extends _n{constructor(e=new Ci([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yg,I,R=!1,E,w,f,M;if(y){I=y.getSpacedPoints(d),R=!0,p=!1;let pe=y.isCatmullRomCurve3?y.closed:!1;E=y.computeFrenetFrames(d,pe),w=new Y,f=new Y,M=new Y}p||(_=0,g=0,x=0,b=0);let O=a.extractPoints(c),D=O.shape,L=O.holes;!yr.isClockWise(D)&&(D=D.reverse());for(let pe=0,ge=L.length;pe<ge;pe++){let Re=L[pe];yr.isClockWise(Re)&&(L[pe]=Re.reverse())}function N(pe){let Re=10000000000000001e-36,Ie=pe[0];for(let Ae=1;Ae<=pe.length;Ae++){let ut=Ae%pe.length,rt=pe[ut],Dt=rt.x-Ie.x,kt=rt.y-Ie.y,ft=Dt*Dt+kt*kt,Z=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(Ie.x),Math.abs(Ie.y)),Zt=Re*Z*Z;if(ft<=Zt){pe.splice(ut,1),Ae--;continue}Ie=rt}}N(D),L.forEach(N);let H=L.length,V=D;for(let pe=0;pe<H;pe++){let ge=L[pe];D=D.concat(ge)}function J(pe,ge,Re){return ge||xt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(ge,Re)}let W=D.length;function ne(pe,ge,Re){let Ie,Ae,ut,rt=pe.x-ge.x,Dt=pe.y-ge.y,kt=Re.x-pe.x,ft=Re.y-pe.y,Z=rt*rt+Dt*Dt,Zt=rt*ft-Dt*kt;if(Math.abs(Zt)>Number.EPSILON){let Ce=Math.sqrt(Z),Qe=Math.sqrt(kt*kt+ft*ft),_e=ge.x-Dt/Ce,Qt=ge.y+rt/Ce,dt=Re.x-ft/Qe,_t=Re.y+kt/Qe,U=((dt-_e)*ft-(_t-Qt)*kt)/(rt*ft-Dt*kt);Ie=_e+rt*U-pe.x,Ae=Qt+Dt*U-pe.y;let A=Ie*Ie+Ae*Ae;if(A<=2)return new Me(Ie,Ae);ut=Math.sqrt(A/2)}else{let Ce=!1;rt>Number.EPSILON?kt>Number.EPSILON&&(Ce=!0):rt<-Number.EPSILON?kt<-Number.EPSILON&&(Ce=!0):Math.sign(Dt)===Math.sign(ft)&&(Ce=!0),Ce?(Ie=-Dt,Ae=rt,ut=Math.sqrt(Z)):(Ie=rt,Ae=Dt,ut=Math.sqrt(Z/2))}return new Me(Ie/ut,Ae/ut)}let $=[];for(let pe=0,ge=V.length,Re=ge-1,Ie=pe+1;pe<ge;pe++,Re++,Ie++)Re===ge&&(Re=0),Ie===ge&&(Ie=0),$[pe]=ne(V[pe],V[Re],V[Ie]);let j=[],Te,Ge=$.concat();for(let pe=0,ge=H;pe<ge;pe++){let Re=L[pe];Te=[];for(let Ie=0,Ae=Re.length,ut=Ae-1,rt=Ie+1;Ie<Ae;Ie++,ut++,rt++)ut===Ae&&(ut=0),rt===Ae&&(rt=0),Te[Ie]=ne(Re[Ie],Re[ut],Re[rt]);j.push(Te),Ge=Ge.concat(Te)}let de;if(_===0)de=yr.triangulateShape(V,L);else{let pe=[],ge=[];for(let Re=0;Re<_;Re++){let Ie=Re/_,Ae=g*Math.cos(Ie*Math.PI/2),ut=x*Math.sin(Ie*Math.PI/2)+b;for(let rt=0,Dt=V.length;rt<Dt;rt++){let kt=J(V[rt],$[rt],ut);tt(kt.x,kt.y,-Ae),Ie===0&&pe.push(kt)}for(let rt=0,Dt=H;rt<Dt;rt++){let kt=L[rt];Te=j[rt];let ft=[];for(let Z=0,Zt=kt.length;Z<Zt;Z++){let Ce=J(kt[Z],Te[Z],ut);tt(Ce.x,Ce.y,-Ae),Ie===0&&ft.push(Ce)}Ie===0&&ge.push(ft)}}de=yr.triangulateShape(pe,ge)}let T=de.length,m=x+b;for(let pe=0;pe<W;pe++){let ge=p?J(D[pe],Ge[pe],m):D[pe];R?(f.copy(E.normals[0]).multiplyScalar(ge.x),w.copy(E.binormals[0]).multiplyScalar(ge.y),M.copy(I[0]).add(f).add(w),tt(M.x,M.y,M.z)):tt(ge.x,ge.y,0)}for(let pe=1;pe<=d;pe++)for(let ge=0;ge<W;ge++){let Re=p?J(D[ge],Ge[ge],m):D[ge];R?(f.copy(E.normals[pe]).multiplyScalar(Re.x),w.copy(E.binormals[pe]).multiplyScalar(Re.y),M.copy(I[pe]).add(f).add(w),tt(M.x,M.y,M.z)):tt(Re.x,Re.y,h/d*pe)}for(let pe=_-1;pe>=0;pe--){let ge=pe/_,Re=g*Math.cos(ge*Math.PI/2),Ie=x*Math.sin(ge*Math.PI/2)+b;for(let Ae=0,ut=V.length;Ae<ut;Ae++){let rt=J(V[Ae],$[Ae],Ie);tt(rt.x,rt.y,h+Re)}for(let Ae=0,ut=L.length;Ae<ut;Ae++){let rt=L[Ae];Te=j[Ae];for(let Dt=0,kt=rt.length;Dt<kt;Dt++){let ft=J(rt[Dt],Te[Dt],Ie);R?tt(ft.x,ft.y+I[d-1].y,I[d-1].x+Re):tt(ft.x,ft.y,h+Re)}}}ae(),st();function ae(){let pe=s.length/3;if(p){let ge=0,Re=W*ge;for(let Ie=0;Ie<T;Ie++){let Ae=de[Ie];Gt(Ae[2]+Re,Ae[1]+Re,Ae[0]+Re)}ge=d+_*2,Re=W*ge;for(let Ie=0;Ie<T;Ie++){let Ae=de[Ie];Gt(Ae[0]+Re,Ae[1]+Re,Ae[2]+Re)}}else{for(let ge=0;ge<T;ge++){let Re=de[ge];Gt(Re[2],Re[1],Re[0])}for(let ge=0;ge<T;ge++){let Re=de[ge];Gt(Re[0]+W*d,Re[1]+W*d,Re[2]+W*d)}}n.addGroup(pe,s.length/3-pe,0)}function st(){let pe=s.length/3,ge=0;Le(V,ge),ge+=V.length;for(let Re=0,Ie=L.length;Re<Ie;Re++){let Ae=L[Re];Le(Ae,ge),ge+=Ae.length}n.addGroup(pe,s.length/3-pe,1)}function Le(pe,ge){let Re=pe.length;for(;--Re>=0;){let Ie=Re,Ae=Re-1;Ae<0&&(Ae=pe.length-1);for(let ut=0,rt=d+_*2;ut<rt;ut++){let Dt=W*ut,kt=W*(ut+1),ft=ge+Ie+Dt,Z=ge+Ae+Dt,Zt=ge+Ae+kt,Ce=ge+Ie+kt;ht(ft,Z,Zt,Ce)}}}function tt(pe,ge,Re){l.push(pe),l.push(ge),l.push(Re)}function Gt(pe,ge,Re){Mt(pe),Mt(ge),Mt(Re);let Ie=s.length/3,Ae=S.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);wt(Ae[0]),wt(Ae[1]),wt(Ae[2])}function ht(pe,ge,Re,Ie){Mt(pe),Mt(ge),Mt(Ie),Mt(ge),Mt(Re),Mt(Ie);let Ae=s.length/3,ut=S.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);wt(ut[0]),wt(ut[1]),wt(ut[3]),wt(ut[1]),wt(ut[2]),wt(ut[3])}function Mt(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function wt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _g(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uu[s.type]().fromJSON(s)),new i(n,e.options)}},yg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],p=e[s*3],g=e[s*3+1],x=e[s*3+2],b=e[r*3],_=e[r*3+1],y=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-h),new Me(p,1-x),new Me(b,1-y)]:[new Me(a,1-l),new Me(d,1-h),new Me(g,1-x),new Me(_,1-y)]}};function _g(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fn=class i extends sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fi=class i extends _n{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,h=new Y,p=new Me,g=new Y,x=new Y,b=new Y,_=0,y=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:_=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,g.x=y*1,g.y=-_,g.z=y*0,b.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:_=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,g.x=y*1,g.y=-_,g.z=y*0,x.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),l.push(g.x,g.y,g.z),b.copy(x)}for(let S=0;S<=t;S++){let I=n+S*d*s,R=Math.sin(I),E=Math.cos(I);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*R,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),p.x=S/t,p.y=w/(e.length-1),a.push(p.x,p.y);let f=l[3*w+0]*R,M=l[3*w+1],O=l[3*w+0]*E;c.push(f,M,O)}}for(let S=0;S<t;S++)for(let I=0;I<e.length-1;I++){let R=I+S*e.length,E=R,w=R+e.length,f=R+e.length+1,M=R+1;r.push(E,w,M),r.push(f,M,w)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ii=class i extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=e/a,p=t/l,g=[],x=[],b=[],_=[];for(let y=0;y<d;y++){let S=y*p-o;for(let I=0;I<c;I++){let R=I*h-r;x.push(R,-S,0),b.push(0,0,1),_.push(I/a),_.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<a;S++){let I=S+c*y,R=S+c*(y+1),E=S+1+c*(y+1),w=S+1+c*y;g.push(I,R,w),g.push(R,E,w)}this.setIndex(g),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(b,3)),this.setAttribute("uv",new Xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pi=class i extends _n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],h=new Y,p=new Y,g=[],x=[],b=[],_=[];for(let y=0;y<=n;y++){let S=[],I=y/n,R=o+I*a,E=e*Math.cos(R),w=Math.sqrt(e*e-E*E),f=0;y===0&&o===0?f=.5/t:y===n&&l===Math.PI&&(f=-.5/t);for(let M=0;M<=t;M++){let O=M/t,D=s+O*r;h.x=-w*Math.cos(D),h.y=E,h.z=w*Math.sin(D),x.push(h.x,h.y,h.z),p.copy(h).normalize(),b.push(p.x,p.y,p.z),_.push(O+f,1-I),S.push(c++)}d.push(S)}for(let y=0;y<n;y++)for(let S=0;S<t;S++){let I=d[y][S+1],R=d[y][S],E=d[y+1][S],w=d[y+1][S+1];(y!==0||o>0)&&g.push(I,R,w),(y!==n-1||l<Math.PI)&&g.push(R,E,w)}this.setIndex(g),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(b,3)),this.setAttribute("uv",new Xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class i extends _n{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],p=new Y,g=new Y,x=new Y;for(let b=0;b<=n;b++){let _=o+b/n*a;for(let y=0;y<=s;y++){let S=y/s*r;g.x=(e+t*Math.cos(_))*Math.cos(S),g.y=(e+t*Math.cos(_))*Math.sin(S),g.z=t*Math.sin(_),c.push(g.x,g.y,g.z),p.x=e*Math.cos(S),p.y=e*Math.sin(S),x.subVectors(g,p).normalize(),d.push(x.x,x.y,x.z),h.push(y/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let _=1;_<=s;_++){let y=(s+1)*b+_-1,S=(s+1)*(b-1)+_-1,I=(s+1)*(b-1)+_,R=(s+1)*b+_;l.push(y,S,R),l.push(S,I,R)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Df(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function Df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var P0={clone:Rr,merge:Xn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uc=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var dc=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function no(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=e,a=2*t-n;break;case hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:o=e,l=2*n-t;break;case hu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),b=x*x,_=b*x,y=-p*_+2*p*b-p*x,S=(1+p)*_+(-1.5-2*p)*b+(-.5+p)*x+1,I=(-1-g)*_+(1.5+g)*b+.5*x,R=g*_-g*b;for(let E=0;E!==a;++E)r[E]=y*o[d+E]+S*o[c+E]+I*o[l+E]+R*o[h+E];return r}},mc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),h=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*h+o[l+p]*d;return r}},gc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends Vs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let x=(n-t)/(s-t),b=1-x;for(let _=0;_!==a;++_)r[_]=o[c+_]*b+o[l+_]*x;return r}let p=a*2,g=e-1;for(let x=0;x!==a;++x){let b=o[c+x],_=o[l+x],y=g*p+x*2,S=h[y],I=h[y+1],R=e*p+x*2,E=d[R],w=d[R+1],f=wg(n,t,S,E,s);r[x]=L0(f,b,I,w,_)}return r}};function L0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=L0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),kl(e.settings)&&(n.settings={inTangents:no(e.settings.inTangents,Array),outTangents:no(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case Ql:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;kl(this.settings)&&(Nf(this.settings.inTangents,e),Nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;kl(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){xt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&dm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,p=h-n,g=h+n;for(let x=0;x!==n;++x){let b=t[h+x];if(b!==t[p+x]||b!==t[g+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let g=0;g!==n;++g)t[p+g]=t[h+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ql;var Ws=class extends gi{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=ha;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};yc.prototype.ValueTypeName="color";var _c=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};_c.prototype.ValueTypeName="number";var vc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ia=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends gi{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ha;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=c.length;h<p;h+=2){let g=c[h],x=c[h+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new Sc,bc=class{constructor(e){this.manager=e!==void 0?e:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pa=class extends So{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ou=new Yt,Ff=new Y,Of=new Y,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bl=new Y,Hl=new Ai,ji=new Y,vr=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,Hl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Hl,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Bl,Hl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Hl,ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new Y,zf=new Me,kf=new Me,Gn=class extends vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,zf,kf),t.subVectors(kf,zf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mu=class extends La{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends So{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Da=class extends vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends La{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var io=-90,so=1,wo=class extends kn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(io,so,e,t);s.layers=this.layers,this.add(s);let r=new Gn(io,so,e,t);r.layers=this.layers,this.add(r);let o=new Gn(io,so,e,t);o.layers=this.layers,this.add(o);let a=new Gn(io,so,e,t);a.layers=this.layers,this.add(a);let l=new Gn(io,so,e,t);l.layers=this.layers,this.add(l);let c=new Gn(io,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,p,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},wc=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $u="\\[\\]\\.:\\/",Eg=new RegExp("["+$u+"]","g"),ju="[^"+$u+"]",Tg="[^"+$u.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",ju),Rg=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Pg=new RegExp("^"+Ag+Rg+Cg+Ig+"$"),Lg=["material","materials","bones","map"],Gl=["__proto__","constructor","prototype"],xu=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gl.includes(n)||Gl.includes(t.objectIndex)||Gl.includes(s)||Gl.includes(r)){xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=xu;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var Bf=new Yt,Mr=class{constructor(e,t,n=0,s=1/0){this.ray=new xa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,n=[]){return yu(e,this,n,t),n.sort(Hf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yu(e[s],this,n,t);return n.sort(Hf),n}};function Hf(i,e){return i.distance-e.distance}function yu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yu(r[o],e,t,!0)}}var id=class id{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};id.prototype.isMatrix2=!0;var _u=id;function Ku(i,e,t,n){let s=Dg(n);switch(t){case ku:return i*e;case Pc:return i*e/s.components*s.byteLength;case Lc:return i*e/s.components*s.byteLength;case Zs:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case Vi:return i*e*4/s.components*s.byteLength;case Nc:return i*e*4/s.components*s.byteLength;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:case zc:return Math.max(i,16)*Math.max(e,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case kc:case Bc:case Gc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Ha:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rh:case oh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(i){switch(i){case ri:case Uu:return{byteLength:1,components:1};case Ao:case Fu:case yi:return{byteLength:2,components:1};case Cc:case Ic:return{byteLength:2,components:4};case Gi:case Rc:case ei:return{byteLength:4,components:1};case Ou:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bg(i){let e=new WeakMap;function t(l,c){let d=l.array,h=l.usage,p=d.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,d,h),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,d){let h=c.array,p=c.updateRanges;if(i.bindBuffer(d,l),p.length===0)i.bufferSubData(d,0,h);else{p.sort(s);let g=0;for(let x=1;x<p.length;x++){let b=p[g],_=p[x];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++g,p[g]=_)}p.length=g+1;for(let x=0,b=p.length;x<b;x++){let _=p[x];i.bufferSubData(d,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:o,update:a}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,zx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,kx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,I1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,J1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define MATCAP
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
}`,ry=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,hy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,dy=`#define TOON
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
}`,fy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,yy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Vg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:$g,begin_vertex:jg,beginnormal_vertex:Kg,bsdfs:Qg,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:lx,color_vertex:cx,common:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:dx,displacementmap_vertex:fx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:xx,envmap_fragment:yx,envmap_common_pars_fragment:_x,envmap_pars_fragment:vx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Lx,envmap_vertex:Sx,fog_vertex:bx,fog_pars_vertex:wx,fog_fragment:Ex,fog_pars_fragment:Tx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Rx,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Ix,lights_pars_begin:Px,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:zx,lights_fragment_begin:kx,lights_fragment_maps:Bx,lights_fragment_end:Hx,lightprobes_pars_fragment:Gx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:$x,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Qx,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:o1,normal_pars_vertex:a1,normal_vertex:l1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:f1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:y1,dithering_pars_fragment:_1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:b1,shadowmap_vertex:w1,shadowmask_pars_fragment:E1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:I1,specularmap_pars_fragment:P1,tonemapping_fragment:L1,tonemapping_pars_fragment:D1,transmission_fragment:N1,transmission_pars_fragment:U1,uv_pars_fragment:F1,uv_pars_vertex:O1,uv_vertex:z1,worldpos_vertex:k1,background_vert:B1,background_frag:H1,backgroundCube_vert:G1,backgroundCube_frag:V1,cube_vert:W1,cube_frag:X1,depth_vert:q1,depth_frag:Y1,distance_vert:Z1,distance_frag:J1,equirect_vert:$1,equirect_frag:j1,linedashed_vert:K1,linedashed_frag:Q1,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:sy,meshmatcap_frag:ry,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:ly,meshphong_frag:cy,meshphysical_vert:hy,meshphysical_frag:uy,meshtoon_vert:dy,meshtoon_frag:fy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:yy,sprite_frag:_y},qa=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:br});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===Er&&(t.minFilter=jn),new wo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Ct(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ms||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=U0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=N0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=U0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(i,e,t){return new qa(i,{minFilter:Er,generateMipmaps:e,type:yi,colorSpace:ua,depthBuffer:t})}function Co(i,e,t){return new mi({name:i,uniforms:e,vertexShader:Ft.cube_vert,fragmentShader:t,side:Hn,blending:br,depthTest:!1,depthWrite:!1})}function N0(i){return Co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function U0(i){return Co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vy=256,F0=256,My=512,od=class{constructor(e){this._cubeMapGenerator=new mh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Va(6/r),16),vy),a=Math.min(2*o,F0),l=2/a,c=2/o,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=gh(o,!1,!1),n.texture.minFilter=jn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sy());let p=this._blurMaterial.uniforms;return p.envMap.value=h.texture,p.falloff.value=-.5/(d*d),p.level.value=Math.log2(h.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ms||e.mapping===Ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(s),F0),My);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sy(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ze={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},rs={basic:{uniforms:Xn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Xn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Xn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Xn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Xn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Xn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Xn([Ze.points,Ze.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Xn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Xn([Ze.common,Ze.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Xn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Xn([Ze.sprite,Ze.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:Xn([Ze.common,Ze.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:Xn([Ze.lights,Ze.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};rs.physical={uniforms:Xn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var fh={r:0,b:0,g:0},by=new Yt,np=new Et;np.set(-1,0,0,0,1,0,0,0,1);function wy(i,e,t,n,s,r){let o=new it(0),a=s===!0?0:1,l,c,d=null,h=0,p=null,g=new WeakMap,x=null;function b(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let f=w.mapping;(f===Ms||f===Ys||f===Ua||f===Fa)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=_(E):w=e.get(w)}return w}function _(E){let w=E.background,f=g.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(E,f));let M=E.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==M){let O=w.image;if(!(O&&(w.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new od(i)),f.renderTarget=x.fromTexture(w,M,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function y(E){let w=!1,f=b(E);f===null?I(o,a):f&&f.isColor&&(I(f,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,w){let f=b(w);f&&f.isCubeTexture?(c===void 0&&(c=new Ct(new ui(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Rr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,O,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=Wt.getTransfer(f.colorSpace)!==jt,(d!==f||h!==f.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ct(new Ii(2,2),new mi({name:"BackgroundMaterial",uniforms:Rr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(f.colorSpace)!==jt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function I(E,w){E.getRGB(fh,Ju(i)),t.buffers.color.setClear(fh.r,fh.g,fh.b,w,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),a=w,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,I(o,a)},render:y,addToRenderList:S,dispose:R}}function Ey(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(L,z,N,H,V){let J=!1,W=h(L,H,N,z);r!==W&&(r=W,c(r.object)),J=g(L,H,N,V),J&&x(L,H,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,R(L,z,N,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function h(L,z,N,H){let V=H.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let W=L.isInstancedMesh===!0?L.id:0,ne=J[W];ne===void 0&&(ne={},J[W]=ne);let $=ne[N.id];$===void 0&&($={},ne[N.id]=$);let j=$[V];return j===void 0&&(j=p(l()),$[V]=j),j}function p(L){let z=[],N=[],H=[];for(let V=0;V<t;V++)z[V]=0,N[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:H,object:L,attributes:{},index:null}}function g(L,z,N,H){let V=r.attributes,J=z.attributes,W=0,ne=N.getAttributes();for(let $ in ne)if(ne[$].location>=0){let Te=V[$],Ge=J[$];if(Ge===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Ge=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Ge=L.instanceColor)),Te===void 0||Te.attribute!==Ge||Ge&&Te.data!==Ge.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function x(L,z,N,H){let V={},J=z.attributes,W=0,ne=N.getAttributes();for(let $ in ne)if(ne[$].location>=0){let Te=J[$];Te===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor));let Ge={};Ge.attribute=Te,Te&&Te.data&&(Ge.data=Te.data),V[$]=Ge,W++}r.attributes=V,r.attributesNum=W,r.index=H}function b(){let L=r.newAttributes;for(let z=0,N=L.length;z<N;z++)L[z]=0}function _(L){y(L,0)}function y(L,z){let N=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,H[L]===0&&(i.enableVertexAttribArray(L),H[L]=1),V[L]!==z&&(i.vertexAttribDivisor(L,z),V[L]=z)}function S(){let L=r.newAttributes,z=r.enabledAttributes;for(let N=0,H=z.length;N<H;N++)z[N]!==L[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function I(L,z,N,H,V,J,W){W===!0?i.vertexAttribIPointer(L,z,N,V,J):i.vertexAttribPointer(L,z,N,H,V,J)}function R(L,z,N,H){b();let V=H.attributes,J=N.getAttributes(),W=z.defaultAttributeValues;for(let ne in J){let $=J[ne];if($.location>=0){let j=V[ne];if(j===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let Te=j.normalized,Ge=j.itemSize,de=e.get(j);if(de===void 0)continue;let T=de.buffer,m=de.type,ae=de.bytesPerElement,st=m===i.INT||m===i.UNSIGNED_INT||j.gpuType===Rc;if(j.isInterleavedBufferAttribute){let Le=j.data,tt=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Gt=j.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let ht=0;ht<$.locationSize;ht++)y($.location+ht,Le.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let ht=0;ht<$.locationSize;ht++)_($.location+ht);i.bindBuffer(i.ARRAY_BUFFER,T);for(let ht=0;ht<$.locationSize;ht++)I($.location+ht,Ge/$.locationSize,m,Te,tt*ae,(Gt+Ge/$.locationSize*ht)*ae,st)}else{if(j.isInstancedBufferAttribute){for(let Le=0;Le<$.locationSize;Le++)y($.location+Le,j.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Le=0;Le<$.locationSize;Le++)_($.location+Le);i.bindBuffer(i.ARRAY_BUFFER,T);for(let Le=0;Le<$.locationSize;Le++)I($.location+Le,Ge/$.locationSize,m,Te,Ge*ae,Ge/$.locationSize*Le*ae,st)}}else if(W!==void 0){let Te=W[ne];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv($.location,Te);break;case 3:i.vertexAttrib3fv($.location,Te);break;case 4:i.vertexAttrib4fv($.location,Te);break;default:i.vertexAttrib1fv($.location,Te)}}}}S()}function E(){O();for(let L in n){let z=n[L];for(let N in z){let H=z[N];for(let V in H){let J=H[V];for(let W in J)d(J[W].object),delete J[W];delete H[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let N in z){let H=z[N];for(let V in H){let J=H[V];for(let W in J)d(J[W].object),delete J[W];delete H[V]}}delete n[L.id]}function f(L){for(let z in n){let N=n[z];for(let H in N){let V=N[H];if(V[L.id]===void 0)continue;let J=V[L.id];for(let W in J)d(J[W].object),delete J[W];delete V[L.id]}}}function M(L){for(let z in n){let N=n[z],H=L.isInstancedMesh===!0?L.id:0,V=N[H];if(V!==void 0){for(let J in V){let W=V[J];for(let ne in W)d(W[ne].object),delete W[ne];delete V[J]}delete N[H],Object.keys(N).length===0&&delete n[z]}}}function O(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:_,disableUnusedAttributes:S}}function Ty(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let p=0;for(let g=0;g<d;g++)p+=c[g];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Vi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let M=f===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==ri&&f!==ei&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(vt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:R,maxSamples:E,samples:w}}function Ry(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ki,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let g=h.length!==0||p||n!==0||s;return s=p,n=h.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,g){let x=h.clippingPlanes,b=h.clipIntersection,_=h.clipShadows,y=i.get(h);if(!s||x===null||x.length===0||r&&!_)r?d(null):c();else{let S=r?0:n,I=S*4,R=y.clippingState||null;l.value=R,R=d(x,p,I,g);for(let E=0;E!==I;++E)R[E]=t[E];y.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,g,x){let b=h!==null?h.length:0,_=null;if(b!==0){if(_=l.value,x!==!0||_===null){let y=g+b*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<y)&&(_=new Float32Array(y));for(let I=0,R=g;I!==b;++I,R+=4)o.copy(h[I]).applyMatrix4(S,a),o.normal.toArray(_,R),_[R+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,_}}var O0=256,Cy=3,Iy=20,ip=256,sp=16,Py=3,Ly=new Y,Dy=new it,xh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ly}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Dy));let _=new wo(n,s,d);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=x,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(O0,Va(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ys?this._setSize(e.image.length===0?O0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gh(e,!1,!1),n=Math.log2(e)-Cy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ny(),this._integrationMaterial=Uy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Py)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ny(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function Uy(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function Fy(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iy}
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
	`)}function Oy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===Ua||g===Fa)if(e.has(p)){let x=e.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let b=new qa(x.height);return b.fromEquirectangularTexture(i,p),e.set(p,b),p.addEventListener("dispose",c),a(b.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===Ua||g===Fa,b=g===Ms||g===Ys;if(x||b){let _=t.get(p),y=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new xh(i)),_=x?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,t.set(p,_),_.texture;if(_!==void 0)return _.texture;{let S=p.image;return x&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new xh(i)),_=x?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,t.set(p,_),p.addEventListener("dispose",d),_.texture):null}}}return p}function a(p,g){return g===Ua?p.mapping=Ms:g===Fa&&(p.mapping=Ys),p}function l(p){let g=0,x=6;for(let b=0;b<x;b++)p[b]!==void 0&&g++;return g===x}function c(p){let g=p.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(p){let g=p.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qi("WebGLRenderer: "+n+" extension not supported."),s}}}function ky(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function d(x){let b=x.attributes;for(let _ in b)e.update(b[_],i.ARRAY_BUFFER)}function h(x){let b=x.index,_=x.attributes.position,y=0;if(_===void 0)return;let S=b!==null?b.count:_.count-1,I=_.count>=65535?xo:go,R=new I(Math.ceil(S/3)*6,1),E=R.array;if(b!==null){let f=b.array;y=b.version;for(let M=0,O=0;M<S;M+=3){let D=f[M+0],L=f[M+1],z=f[M+2];E[O++]=D,E[O++]=L,E[O++]=L,E[O++]=z,E[O++]=z,E[O++]=D}}else{y=_.version;for(let f=0,M=0;f<S;f+=3){let O=f+0,D=f+1,L=f+2;E[M++]=O,E[M++]=D,E[M++]=D,E[M++]=L,E[M++]=L,E[M++]=O}}R.version=y;let w=r.get(x);w&&e.remove(w),r.set(x,R)}function p(x){let b=r.get(x);if(b){let _=x.index;_!==null&&b.version<_.version&&h(x)}else h(x);return r.get(x)}function g(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:p,dispose:g}}function By(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*o),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let b=0;for(let _=0;_<g;_++)b+=p[_];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gy(i,e,t){let n=new WeakMap,s=new tn;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==h){let O=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;g===!0&&(I=1),x===!0&&(I=2),b===!0&&(I=3);let R=a.attributes.position.count*I,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let w=new Float32Array(R*E*4*h),f=new pa(w,R,E,h);f.type=ei,f.needsUpdate=!0;let M=I*4;for(let D=0;D<h;D++){let L=_[D],z=y[D],N=S[D],H=R*E*4*D;for(let V=0;V<L.count;V++){let J=V*M;g===!0&&(s.fromBufferAttribute(L,V),w[H+J+0]=s.x,w[H+J+1]=s.y,w[H+J+2]=s.z,w[H+J+3]=0),x===!0&&(s.fromBufferAttribute(z,V),w[H+J+4]=s.x,w[H+J+5]=s.y,w[H+J+6]=s.z,w[H+J+7]=0),b===!0&&(s.fromBufferAttribute(N,V),w[H+J+8]=s.x,w[H+J+9]=s.y,w[H+J+10]=s.z,w[H+J+11]=N.itemSize===4?s.w:1)}}p={count:h,texture:f,size:new Me(R,E)},n.set(a,p),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Vy(i,e,t,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,h=c.geometry,p=e.get(c,h);if(r.get(p)!==d&&(e.update(p),r.set(p,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return p}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var Wy={[Au]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Na]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function Xy(i,e,t,n,s,r){let o=new Qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new _n;d.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ct(d,h),g=new Da(-1,1,1,-1,0,1),x=null,b=null,_=!1,y,S=null,I=[],R=!1,E=performance.now();this.setSize=function(w,f){o.setSize(w,f),a!==null&&a.setSize(w,f),l!==null&&l.setSize(w,f);for(let M=0;M<I.length;M++){let O=I[M];O.setSize&&O.setSize(w,f)}},this.setEffects=function(w){I=w,R=I.length>0&&I[0].isRenderPass===!0;let f=o.width,M=o.height;I.length>0&&a===null&&(a=new Qn(f,M,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(f,M,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&I.some(D=>D.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Bi(f,M),r===!0&&(c.format=is,c.type=Tr)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let D=0;D<I.length;D++){let L=I[D];L.setSize&&L.setSize(f,M),O&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,f){if(_||w.toneMapping===ns&&I.length===0)return!1;if(S=f,f!==null){let M=f.width,O=f.height;(o.width!==M||o.height!==O)&&this.setSize(M,O)}return R===!1&&w.setRenderTarget(o),y=w.toneMapping,w.toneMapping=ns,!0},this.hasRenderPass=function(){return R},this.end=function(w){w.toneMapping=y,_=!0;let f=performance.now(),M=(f-E)/1e3;E=f;let O=o,D=a;for(let L=0;L<I.length;L++){let z=I[L];z.enabled!==!1&&(z.render(w,D,O,M),z.needsSwap!==!1&&(O=D,D=D===a?l:a))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,h.defines={},Wt.getTransfer(x)===jt&&(h.defines.SRGB_TRANSFER="");let L=Wy[b];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,w.setRenderTarget(S),w.render(p,g),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var rp=new Kn,op=new Bi(1,1),ap=new va(1),lp=new pa,cp=new nc,hp=new _a,z0=[],k0=[],B0=new Float32Array(16),H0=new Float32Array(9),G0=new Float32Array(4);function Io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _h(i,e){let t=k0[e];t===void 0&&(t=new Int32Array(e),k0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Un(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Un(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Un(t,e)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;G0.set(n),i.uniformMatrix2fv(this.addr,!1,G0),Un(t,n)}}function jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;H0.set(n),i.uniformMatrix3fv(this.addr,!1,H0),Un(t,n)}}function Ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;B0.set(n),i.uniformMatrix4fv(this.addr,!1,B0),Un(t,n)}}function Qy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Un(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Un(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Un(t,e)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Un(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Un(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Un(t,e)}}function vh(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vh(op):r=rp,t.setTexture2D(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vh(ap):r=hp,t.setTextureCube(e||r,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function u_(i){switch(i){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return jy;case 35676:return Ky;case 5124:case 35670:return Qy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function d_(i,e){i.uniform1fv(this.addr,e)}function f_(i,e){let t=Io(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){let t=Io(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){let t=Io(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){let t=Io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x_(i,e){let t=Io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y_(i,e){let t=Io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function __(i,e){i.uniform1iv(this.addr,e)}function v_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function S_(i,e){i.uniform4iv(this.addr,e)}function b_(i,e){i.uniform1uiv(this.addr,e)}function w_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function T_(i,e){i.uniform4uiv(this.addr,e)}function A_(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vh(op):o=rp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function R_(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function C_(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vh(ap):o=hp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function I_(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lp,r[o])}function P_(i){switch(i){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}var ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function V0(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){V0(t,c===void 0?new ad(a,i,e):new ld(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new cd(a),V0(t,h)),t=h}}}var Ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);L_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function W0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D_=37297,N_=0;function U_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var X0=new Et;function F_(i){Wt._getMatrix(X0,Wt.workingColorSpace,i);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case da:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function q0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+U_(i.getShaderSource(e),a)}else return r}function O_(i,e){let t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[Au]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Iu]:"ACESFilmic",[Lu]:"AgX",[Na]:"Neutral",[Pu]:"Custom"};function k_(i,e){let t=z_[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new Y;function B_(){Wt.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function G_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xa(i){return i!==""}function Y0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(i){return i.replace(W_,X_)}function X_(i,e){let t=Ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hd(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(i){return i.replace(q_,Y_)}function Y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Z_={[Sr]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function J_(i){return Z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Ys]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Tu]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function Q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=j_(t),h=Q_(t),p=H_(t),g=G_(r),x=s.createProgram(),b,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xa).join(`
`),b.length>0&&(b+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xa).join(`
`),_.length>0&&(_+=`
`)):(b=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),_=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Ft.tonemapping_pars_fragment:"",t.toneMapping!==ns?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),o=hd(o),o=Y0(o,t),o=Z0(o,t),a=hd(a),a=Y0(a,t),a=Z0(a,t),o=J0(o),a=J0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,_=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=y+b+o,I=y+_+a,R=W0(s,s.VERTEX_SHADER,S),E=W0(s,s.FRAGMENT_SHADER,I);s.attachShader(x,R),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(D){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(R)||"",N=s.getShaderInfoLog(E)||"",H=L.trim(),V=z.trim(),J=N.trim(),W=!0,ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,E);else{let $=q0(s,R,"vertex"),j=q0(s,E,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+$+`
`+j)}else H!==""?vt("WebGLProgram: Program Info Log:",H):(V===""||J==="")&&(ne=!1);ne&&(D.diagnostics={runnable:W,programLog:H,vertexShader:{log:V,prefix:b},fragmentShader:{log:J,prefix:_}})}s.deleteShader(R),s.deleteShader(E),f=new Ro(s,x),M=V_(s,x)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,D_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var tv=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dd(e),t.set(e,n)),n}},dd=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(i){return i===Zs||i===Ha||i===Ga}function iv(i,e,t,n,s,r){let o=new fo,a=new ud,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,M,O,D,L,z){let N=D.fog,H=L.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,W=e.get(f.envMap||V,J),ne=p[f.type],$=n.precision;f.precision!==null&&($=n.getMaxPrecision(f.precision),$!==f.precision&&vt("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Te=j!==void 0?j.length:0,Ge=0;H.morphAttributes.position!==void 0&&(Ge=1),H.morphAttributes.normal!==void 0&&(Ge=2),H.morphAttributes.color!==void 0&&(Ge=3);let de,T,m,ae;if(ne){let We=rs[ne];de=We.vertexShader,T=We.fragmentShader}else{de=f.vertexShader,T=f.fragmentShader;let We=a.getVertexShaderStage(f),Lt=a.getFragmentShaderStage(f);a.update(f,We,Lt),m=We.id,ae=Lt.id}let st=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),tt=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,ht=!!f.map,Mt=!!f.matcap,wt=!!W,pe=wt&&W.isPMREMTexture===!0,ge=!!f.aoMap,Re=!!f.lightMap,Ie=!!f.bumpMap&&f.wireframe===!1,Ae=!!f.normalMap,ut=!!f.displacementMap,rt=!!f.emissiveMap,Dt=!!f.metalnessMap,kt=!!f.roughnessMap,ft=f.anisotropy>0,Z=f.clearcoat>0,Zt=f.diffuseRoughness>0,Ce=f.dispersion>0,Qe=f.retroreflectivity>0,_e=f.iridescence>0,Qt=f.sheen>0,dt=f.transmission>0,_t=ft&&!!f.anisotropyMap,U=Z&&!!f.clearcoatMap,A=Z&&!!f.clearcoatNormalMap,Q=Z&&!!f.clearcoatRoughnessMap,ve=Zt&&!!f.diffuseRoughnessMap,me=_e&&!!f.iridescenceMap,De=_e&&!!f.iridescenceThicknessMap,Fe=Qt&&!!f.sheenColorMap,oe=Qt&&!!f.sheenRoughnessMap,ce=!!f.specularMap,Ue=!!f.specularColorMap,$e=!!f.specularIntensityMap,G=dt&&!!f.transmissionMap,le=dt&&!!f.thicknessMap,Se=!!f.gradientMap,Ee=!!f.alphaMap,fe=f.alphaTest>0,Ve=!!f.alphaHash,pt=!!f.extensions,be=ns;f.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(be=i.toneMapping);let It=pe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,qe={shaderID:ne,shaderType:f.type,shaderName:f.name,vertexShader:de,fragmentShader:T,defines:f.defines,customVertexShaderID:m,customFragmentShaderID:ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:tt,instancingColor:tt&&L.instanceColor!==null,instancingMorph:tt&&L.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ht,matcap:Mt,envMap:wt,envMapMode:wt&&W.mapping,envMapPMREM:pe,envMapMaxLod:pe?It.length-1:null,envMapSize:pe?It[0].width:null,aoMap:ge,lightMap:Re,bumpMap:Ie,normalMap:Ae,displacementMap:ut,emissiveMap:rt,normalMapObjectSpace:Ae&&f.normalMapType===d0,normalMapTangentSpace:Ae&&f.normalMapType===uh,packedNormalMap:Ae&&f.normalMapType===uh&&nv(f.normalMap.format),metalnessMap:Dt,roughnessMap:kt,anisotropy:ft,anisotropyMap:_t,clearcoat:Z,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:Zt,diffuseRoughnessMap:ve,dispersion:Ce,retroreflection:Qe,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:De,sheen:Qt,sheenColorMap:Fe,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:Ue,specularIntensityMap:$e,transmission:dt,transmissionMap:G,thicknessMap:le,gradientMap:Se,opaque:f.transparent===!1&&f.blending===To&&f.alphaToCoverage===!1,alphaMap:Ee,alphaTest:fe,alphaHash:Ve,combine:f.combine,mapUv:ht&&g(f.map.channel),aoMapUv:ge&&g(f.aoMap.channel),lightMapUv:Re&&g(f.lightMap.channel),bumpMapUv:Ie&&g(f.bumpMap.channel),normalMapUv:Ae&&g(f.normalMap.channel),displacementMapUv:ut&&g(f.displacementMap.channel),emissiveMapUv:rt&&g(f.emissiveMap.channel),metalnessMapUv:Dt&&g(f.metalnessMap.channel),roughnessMapUv:kt&&g(f.roughnessMap.channel),anisotropyMapUv:_t&&g(f.anisotropyMap.channel),clearcoatMapUv:U&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:me&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:De&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:oe&&g(f.sheenRoughnessMap.channel),specularMapUv:ce&&g(f.specularMap.channel),specularColorMapUv:Ue&&g(f.specularColorMap.channel),specularIntensityMapUv:$e&&g(f.specularIntensityMap.channel),transmissionMapUv:G&&g(f.transmissionMap.channel),thicknessMapUv:le&&g(f.thicknessMap.channel),alphaMapUv:Ee&&g(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ae||ft),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(ht||Ee),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&Ae===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Le,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(We=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:ht&&f.map.isVideoTexture===!0&&Wt.getTransfer(f.map.colorSpace)===jt,decodeVideoTextureEmissive:rt&&f.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(f.emissiveMap.colorSpace)===jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Kt,flipSided:f.side===Hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:pt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&f.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function b(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let O in f.defines)M.push(O),M.push(f.defines[O]);return f.isRawShaderMaterial===!1&&(_(M,f),y(M,f)),M.push(f.customProgramCacheKey),M.join()}function _(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function y(f,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let M=p[f.type],O;if(M){let D=rs[M];O=P0.clone(D.uniforms)}else O=f.uniforms;return O}function I(f,M){let O=d.get(M);return O!==void 0?++O.usedTimes:(O=new ev(i,M,f,s),c.push(O),d.set(M,O)),O}function R(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function E(f){a.remove(f)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:w}}function sv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function j0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function K0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,b,_,y){let S=i[e];return S===void 0?(S={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:b,renderOrder:p.renderOrder,z:_,group:y},i[e]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=x,S.materialVariant=o(p),S.groupOrder=b,S.renderOrder=p.renderOrder,S.z=_,S.group=y),e++,S}function l(p,g,x,b,_,y,S){S.reversedDepth===!0&&(_=-_);let I=a(p,g,x,b,_,y);x.transmission>0?n.push(I):x.transparent===!0?s.push(I):t.push(I)}function c(p,g,x,b,_,y){let S=a(p,g,x,b,_,y);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function d(p,g){t.length>1&&t.sort(p||rv),n.length>1&&n.sort(g||j0),s.length>1&&s.sort(g||j0)}function h(){for(let p=e,g=i.length;p<g;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new K0,i.set(n,[o])):s>=r.length?(o=new K0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new it};break;case"SpotLight":t={position:new Y,direction:new Y,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cv=0;function hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uv(i){let e=new av,t=lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Yt,o=new Yt;function a(c){let d=0,h=0,p=0,g=0,x=0,b=0,_=0,y=0,S=0,I=0,R=0,E=0,w=0,f=0,M=0,O=0;c.sort(hv);for(let L=0,z=c.length;L<z;L++){let N=c[L],H=N.color,V=N.intensity,J=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Zs?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=H.r*V,h+=H.g*V,p+=H.b*V;else if(N.isSunLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,j=t.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=W;let Te=$.getViewportCount();for(let Ge=0;Ge<Te;Ge++)n.sunShadowMatrix[b+Ge]=$.getMatrix(Ge),n.sunShadowCascade[b+Ge]=$._cascadeData[Ge];b+=Te,x++}n.sun[g]=ne,g++}else if(N.isDirectionalLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,j=t.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.directionalShadow[_]=j,n.directionalShadowMap[_]=W,n.directionalShadowMatrix[_]=N.shadow.matrix,E++}n.directional[_]=ne,_++}else if(N.isSpotLight){let ne=e.get(N);ne.position.setFromMatrixPosition(N.matrixWorld),ne.color.copy(H).multiplyScalar(V),ne.distance=J,ne.coneCos=Math.cos(N.angle),ne.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ne.decay=N.decay,n.spot[S]=ne;let $=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,$.updateMatrices(N),N.castShadow&&O++),n.spotLightMatrix[S]=$.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=W,f++}S++}else if(N.isRectAreaLight){let ne=e.get(N);ne.color.copy(H).multiplyScalar(V),ne.halfWidth.set(N.width*.5,0,0),ne.halfHeight.set(0,N.height*.5,0),n.rectArea[I]=ne,I++}else if(N.isPointLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),ne.distance=N.distance,ne.decay=N.decay,N.castShadow){let $=N.shadow,j=t.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,n.pointShadow[y]=j,n.pointShadowMap[y]=W,n.pointShadowMatrix[y]=N.shadow.matrix,w++}n.point[y]=ne,y++}else if(N.isHemisphereLight){let ne=e.get(N);ne.skyColor.copy(N.color).multiplyScalar(V),ne.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[R]=ne,R++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;let D=n.hash;(D.sunLength!==g||D.directionalLength!==_||D.pointLength!==y||D.spotLength!==S||D.rectAreaLength!==I||D.hemiLength!==R||D.numSunShadows!==x||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==f||D.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=_,n.spot.length=S,n.rectArea.length=I,n.point.length=y,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,D.sunLength=g,D.directionalLength=_,D.pointLength=y,D.spotLength=S,D.rectAreaLength=I,D.hemiLength=R,D.numSunShadows=x,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=f,D.numSpotMaps=M,n.version=cv++)}function l(c,d){let h=0,p=0,g=0,x=0,b=0,_=0,y=d.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let R=c[S];if(R.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(y),h++}else if(R.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(y),p++}else if(R.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(y),x++}else if(R.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(R.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(y),g++}else if(R.isHemisphereLight){let E=n.hemi[_];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(y),_++}}}return{setup:a,setupView:l,state:n}}function Q0(i){let e=new uv(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Q0(i),e.set(s,[a])):r>=o.length?(a=new Q0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mv=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],gv=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ep=new Yt,Wa=new Y,rd=new Y;function xv(i,e,t){let n=new Bs,s=new Me,r=new Me,o=new tn,a=new dc,l=new fc,c={},d=t.maxTextureSize,h={[xi]:Hn,[Hn]:xi,[Kt]:Kt},p=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new _n;x.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ct(x,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let y=this.type;this.render=function(w,f,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Wf&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let O=i.getRenderTarget(),D=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(br),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=y!==this.type;N&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=w.length;H<V;H++){let J=w[H],W=J.shadow;if(W===void 0){vt("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Eo){if(J.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Qn(s.x,s.y,{format:Zs,type:yi,minFilter:jn,magFilter:jn,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Bi(s.x,s.y,ei),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=es,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn}else J.isPointLight?(W.map=new qa(s.x),W.map.depthTexture=new va(s.x,Gi)):(W.map=new Qn(s.x,s.y),W.map.depthTexture=new Bi(s.x,s.y,Gi)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=es,this.type===Sr?(W.map.depthTexture.compareFunction=$?Gu:Hu,W.map.depthTexture.minFilter=jn,W.map.depthTexture.magFilter=jn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,M);let Te=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let Ge=0;Ge<j;Ge++){let de=W.getCamera(Ge);if(J.isPointLight){let T=W.camera,m=W.matrix,ae=J.distance||T.far;ae!==T.far&&(T.far=ae,T.updateProjectionMatrix()),Wa.setFromMatrixPosition(J.matrixWorld),T.position.copy(Wa),rd.copy(T.position),rd.add(mv[Ge]),T.up.copy(gv[Ge]),T.lookAt(rd),T.updateMatrixWorld(),m.makeTranslation(-Wa.x,-Wa.y,-Wa.z),ep.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ep,T.coordinateSystem,T.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(W.map),i.clear());let T=W.getViewport(Ge);o.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),z.viewport(o)}n=W.getFrustum(Ge),R(f,M,de,J,Te,this.type)}W.isPointLightShadow!==!0&&this.type===Eo&&S(W,M),W.needsUpdate=!1}y=this.type,_.needsUpdate=!1,i.setRenderTarget(O,D,L)};function S(w,f){let M=e.update(b);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qn(s.x,s.y,{format:Zs,type:yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,M,p,b,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,M,g,b,null)}function I(w,f,M,O){let D=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)D=L;else if(D=M.isPointLight===!0?l:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let z=D.uuid,N=f.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let V=H[N];V===void 0&&(V=D.clone(),H[N]=V,f.addEventListener("dispose",E)),D=V}if(D.visible=f.visible,D.wireframe=f.wireframe,O===Eo?D.side=f.shadowSide!==null?f.shadowSide:f.side:D.side=f.shadowSide!==null?f.shadowSide:h[f.side],D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let z=i.properties.get(D);z.light=M}return D}function R(w,f,M,O,D,L){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Eo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let H=e.update(w),V=w.material;if(Array.isArray(V)){let J=H.groups;for(let W=0,ne=J.length;W<ne;W++){let $=J[W],j=V[$.materialIndex];if(j&&j.visible){let Te=I(w,j,O,L);w.onBeforeShadow(i,w,f,M,H,Te,$),i.renderBufferDirect(M,null,H,Te,w,$),w.onAfterShadow(i,w,f,M,H,Te,$)}}}else if(V.visible){let J=I(w,V,O,L);w.onBeforeShadow(i,w,f,M,H,J,null),i.renderBufferDirect(M,null,H,J,w,null),w.onAfterShadow(i,w,f,M,H,J,null)}}let N=w.children;for(let H=0,V=N.length;H<V;H++)R(N[H],f,M,O,D,L)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let O=c[M],D=w.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function yv(i,e){function t(){let G=!1,le=new tn,Se=null,Ee=new tn(0,0,0,0);return{setMask:function(fe){Se!==fe&&!G&&(i.colorMask(fe,fe,fe,fe),Se=fe)},setLocked:function(fe){G=fe},setClear:function(fe,Ve,pt,be,It){It===!0&&(fe*=be,Ve*=be,pt*=be),le.set(fe,Ve,pt,be),Ee.equals(le)===!1&&(i.clearColor(fe,Ve,pt,be),Ee.copy(le))},reset:function(){G=!1,Se=null,Ee.set(-1,0,0,0)}}}function n(){let G=!1,le=!1,Se=null,Ee=null,fe=null;return{setReversed:function(Ve){if(le!==Ve){let pt=e.get("EXT_clip_control");Ve?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),le=Ve;let be=fe;fe=null,this.setClear(be)}},getReversed:function(){return le},setTest:function(Ve){Ve?Le(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Ve){Se!==Ve&&!G&&(i.depthMask(Ve),Se=Ve)},setFunc:function(Ve){if(le&&(Ve=b0[Ve]),Ee!==Ve){switch(Ve){case Xl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Ve}},setLocked:function(Ve){G=Ve},setClear:function(Ve){fe!==Ve&&(fe=Ve,le&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){G=!1,Se=null,Ee=null,fe=null,le=!1}}}function s(){let G=!1,le=null,Se=null,Ee=null,fe=null,Ve=null,pt=null,be=null,It=null;return{setTest:function(qe){G||(qe?Le(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(qe){le!==qe&&!G&&(i.stencilMask(qe),le=qe)},setFunc:function(qe,We,Lt){(Se!==qe||Ee!==We||fe!==Lt)&&(i.stencilFunc(qe,We,Lt),Se=qe,Ee=We,fe=Lt)},setOp:function(qe,We,Lt){(Ve!==qe||pt!==We||be!==Lt)&&(i.stencilOp(qe,We,Lt),Ve=qe,pt=We,be=Lt)},setLocked:function(qe){G=qe},setClear:function(qe){It!==qe&&(i.clearStencil(qe),It=qe)},reset:function(){G=!1,le=null,Se=null,Ee=null,fe=null,Ve=null,pt=null,be=null,It=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,d={},h={},p={},g=new WeakMap,x=[],b=null,_=!1,y=null,S=null,I=null,R=null,E=null,w=null,f=null,M=new it(0,0,0),O=0,D=!1,L=null,z=null,N=null,H=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec($)[1]),W=ne>=1):$.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=ne>=2);let j=null,Te={},Ge=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),T=new tn().fromArray(Ge),m=new tn().fromArray(de);function ae(G,le,Se,Ee){let fe=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(G,Ve),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Se;pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(le+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Ve}let st={};st[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Le(i.DEPTH_TEST),o.setFunc(oo),Ae(!1),ut(vu),Le(i.CULL_FACE),Re(br);function Le(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function tt(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function Gt(G,le){return G===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===le&&p[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),p[i.DRAW_FRAMEBUFFER]=le,p[i.READ_FRAMEBUFFER]=le,!0):p[G]===le?!1:(i.bindFramebuffer(G,le),p[G]=le,!0)}function ht(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),p[G]||null}function Mt(G,le){let Se=x,Ee=!1;if(G){Se=g.get(le),Se===void 0&&(Se=[],g.set(le,Se));let fe=G.textures;if(Se.length!==fe.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,pt=fe.length;Ve<pt;Ve++)Se[Ve]=i.COLOR_ATTACHMENT0+Ve;Se.length=fe.length,Ee=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(Se)}function wt(G){return b!==G?(i.useProgram(G),b=G,!0):!1}let pe={[wr]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};pe[Zf]=i.MIN,pe[Jf]=i.MAX;let ge={[$f]:i.ZERO,[Tc]:i.ONE,[jf]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[t0]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(G,le,Se,Ee,fe,Ve,pt,be,It,qe){if(G===br){_===!0&&(tt(i.BLEND),_=!1);return}if(_===!1&&(Le(i.BLEND),_=!0),G!==Xf){if(G!==y||qe!==D){if((S!==wr||E!==wr)&&(i.blendEquation(i.FUNC_ADD),S=wr,E=wr),qe)switch(G){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",G);break}else switch(G){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",G);break}I=null,R=null,w=null,f=null,M.set(0,0,0),O=0,y=G,D=qe}return}fe=fe||le,Ve=Ve||Se,pt=pt||Ee,(le!==S||fe!==E)&&(i.blendEquationSeparate(pe[le],pe[fe]),S=le,E=fe),(Se!==I||Ee!==R||Ve!==w||pt!==f)&&(i.blendFuncSeparate(ge[Se],ge[Ee],ge[Ve],ge[pt]),I=Se,R=Ee,w=Ve,f=pt),(be.equals(M)===!1||It!==O)&&(i.blendColor(be.r,be.g,be.b,It),M.copy(be),O=It),y=G,D=!1}function Ie(G,le){G.side===Kt?tt(i.CULL_FACE):Le(i.CULL_FACE);let Se=G.side===Hn;le&&(Se=!Se),Ae(Se),G.blending===To&&G.transparent===!1?Re(br):Re(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ee=G.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(G){L!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),L=G)}function ut(G){G!==Gf?(Le(i.CULL_FACE),G!==z&&(G===vu?i.cullFace(i.BACK):G===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),z=G}function rt(G){G!==N&&(W&&i.lineWidth(G),N=G)}function Dt(G,le,Se){G?(Le(i.POLYGON_OFFSET_FILL),(H!==le||V!==Se)&&(H=le,V=Se,o.getReversed()&&(le=-le,Se=-Se),i.polygonOffset(le,Se))):tt(i.POLYGON_OFFSET_FILL)}function kt(G){G?Le(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function ft(G){G===void 0&&(G=i.TEXTURE0+J-1),j!==G&&(i.activeTexture(G),j=G)}function Z(G,le,Se){Se===void 0&&(j===null?Se=i.TEXTURE0+J-1:Se=j);let Ee=Te[Se];Ee===void 0&&(Ee={type:void 0,texture:void 0},Te[Se]=Ee),(Ee.type!==G||Ee.texture!==le)&&(j!==Se&&(i.activeTexture(Se),j=Se),i.bindTexture(G,le||st[G]),Ee.type=G,Ee.texture=le)}function Zt(){let G=Te[j];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function _e(){try{i.texSubImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function U(){try{i.texStorage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function A(){try{i.texStorage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function Q(){try{i.texImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function ve(){try{i.texImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function me(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function De(G,le){h[G]!==le&&(i.pixelStorei(G,le),h[G]=le)}function Fe(G){T.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),T.copy(G))}function oe(G){m.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),m.copy(G))}function ce(G,le){let Se=c.get(le);Se===void 0&&(Se=new WeakMap,c.set(le,Se));let Ee=Se.get(G);Ee===void 0&&(Ee=i.getUniformBlockIndex(le,G.name),i.uniformBlockBinding(le,Ee,Ee),Se.set(G,Ee))}function Ue(G,le,Se){let fe=c.get(le).get(G);l[fe]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,Se),l[fe]=Se)}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},j=null,Te={},p={},l={},g=new WeakMap,x=[],b=null,_=!1,y=null,S=null,I=null,R=null,E=null,w=null,f=null,M=new it(0,0,0),O=0,D=!1,L=null,z=null,N=null,H=null,V=null,T.set(0,0,i.canvas.width,i.canvas.height),m.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Le,disable:tt,bindFramebuffer:Gt,getBoundFramebuffer:ht,drawBuffers:Mt,useProgram:wt,setBlending:Re,setMaterial:Ie,setFlipSided:Ae,setCullFace:ut,setLineWidth:rt,setPolygonOffset:Dt,setScissorTest:kt,activeTexture:ft,bindTexture:Z,unbindTexture:Zt,compressedTexImage2D:Ce,compressedTexImage3D:Qe,texImage2D:Q,texImage3D:ve,pixelStorei:De,getParameter:me,updateUBOMapping:ce,uniformBlockBinding:Ue,texStorage2D:U,texStorage3D:A,texSubImage2D:_e,texSubImage3D:Qt,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Fe,viewport:oe,reset:$e}}function _v(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,h=new Set,p,g=new WeakMap,x=new Set,b=new FinalizationRegistry(U=>x.delete(U)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,A){return _?new OffscreenCanvas(U,A):fa("canvas")}function S(U,A,Q){let ve=1,me=_t(U);if((me.width>Q||me.height>Q)&&(ve=Q/Math.max(me.width,me.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let De=Math.floor(ve*me.width),Fe=Math.floor(ve*me.height);p===void 0&&(p=y(De,Fe));let oe=A?y(De,Fe):p;return oe.width=De,oe.height=Fe,oe.getContext("2d").drawImage(U,0,0,De,Fe),vt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+De+"x"+Fe+")."),oe}else return"data"in U&&vt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),U;return U}function I(U){return U.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function R(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,A,Q,ve,me,De=!1){if(U!==null){if(i[U]!==void 0)return i[U];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Fe;ve&&(Fe=e.get("EXT_texture_norm16"),Fe||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===i.RED&&(Q===i.FLOAT&&(oe=i.R32F),Q===i.HALF_FLOAT&&(oe=i.R16F),Q===i.UNSIGNED_BYTE&&(oe=i.R8),Q===i.UNSIGNED_SHORT&&Fe&&(oe=Fe.R16_EXT),Q===i.SHORT&&Fe&&(oe=Fe.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.R8UI),Q===i.UNSIGNED_SHORT&&(oe=i.R16UI),Q===i.UNSIGNED_INT&&(oe=i.R32UI),Q===i.BYTE&&(oe=i.R8I),Q===i.SHORT&&(oe=i.R16I),Q===i.INT&&(oe=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(oe=i.RG32F),Q===i.HALF_FLOAT&&(oe=i.RG16F),Q===i.UNSIGNED_BYTE&&(oe=i.RG8),Q===i.UNSIGNED_SHORT&&Fe&&(oe=Fe.RG16_EXT),Q===i.SHORT&&Fe&&(oe=Fe.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Q===i.UNSIGNED_INT&&(oe=i.RG32UI),Q===i.BYTE&&(oe=i.RG8I),Q===i.SHORT&&(oe=i.RG16I),Q===i.INT&&(oe=i.RG32I)),A===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Q===i.UNSIGNED_INT&&(oe=i.RGB32UI),Q===i.BYTE&&(oe=i.RGB8I),Q===i.SHORT&&(oe=i.RGB16I),Q===i.INT&&(oe=i.RGB32I)),A===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Q===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Q===i.BYTE&&(oe=i.RGBA8I),Q===i.SHORT&&(oe=i.RGBA16I),Q===i.INT&&(oe=i.RGBA32I)),A===i.RGB&&(Q===i.UNSIGNED_SHORT&&Fe&&(oe=Fe.RGB16_EXT),Q===i.SHORT&&Fe&&(oe=Fe.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),A===i.RGBA){let ce=De?da:Wt.getTransfer(me);Q===i.FLOAT&&(oe=i.RGBA32F),Q===i.HALF_FLOAT&&(oe=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(oe=ce===jt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Fe&&(oe=Fe.RGBA16_EXT),Q===i.SHORT&&Fe&&(oe=Fe.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function f(U,A){let Q;return U?A===null||A===Gi||A===Tr?Q=i.DEPTH24_STENCIL8:A===ei?Q=i.DEPTH32F_STENCIL8:A===Ao&&(Q=i.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gi||A===Tr?Q=i.DEPTH_COMPONENT24:A===ei?Q=i.DEPTH_COMPONENT32F:A===Ao&&(Q=i.DEPTH_COMPONENT16),Q}function M(U,A){return I(U)===!0||U.isFramebufferTexture&&U.minFilter!==gn&&U.minFilter!==jn?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function O(U){let A=new WeakRef(U);n.get(U).__ref=A,x.add(A),b.register(U,A,A)}function D(U){let A=n.get(U).__ref;A!==void 0&&(x.delete(A),b.unregister(A))}function L(U){N(U.target)}function z(U){H(U.target)}function N(U){U.removeEventListener("dispose",L),D(U),J(U),U.isVideoTexture&&d.delete(U),U.isHTMLTexture&&h.delete(U)}function H(U){U.removeEventListener("dispose",z),D(U),ne(U)}function V(){for(let U of x){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):N(A))}x.clear(),h.clear()}function J(U){let A=n.get(U);if(A.__webglInit===void 0)return;let Q=U.source,ve=g.get(Q);if(ve){let me=ve[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&W(U),Object.keys(ve).length===0&&g.delete(Q)}n.remove(U)}function W(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let Q=U.source,ve=g.get(Q);delete ve[A.__cacheKey],o.memory.textures--}function ne(U){let A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&N(Q),U.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let De=0;De<A.__webglFramebuffer[me].length;De++)i.deleteFramebuffer(A.__webglFramebuffer[me][De]);else i.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)i.deleteFramebuffer(A.__webglFramebuffer[me]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ve=U.textures;for(let me=0,De=ve.length;me<De;me++){let Fe=n.get(ve[me]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),o.memory.textures--),n.remove(ve[me])}n.remove(U)}let $=0;function j(){$=0}function Te(){return $}function Ge(U){$=U}function de(){let U=$;return U>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,U}function T(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function m(U,A){let Q=n.get(U);if(U.isVideoTexture&&Qt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let ve=U.image;if(ve===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(Q,U,A);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function ae(U,A){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Re(Q,U,A);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function st(U,A){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Re(Q,U,A);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function Le(U,A){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){Ie(Q,U,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}let tt={[ao]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},Gt={[gn]:i.NEAREST,[Ac]:i.NEAREST_MIPMAP_NEAREST,[Nu]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[h0]:i.LINEAR_MIPMAP_NEAREST,[Er]:i.LINEAR_MIPMAP_LINEAR},ht={[p0]:i.NEVER,[Vu]:i.ALWAYS,[m0]:i.LESS,[Hu]:i.LEQUAL,[g0]:i.EQUAL,[Gu]:i.GEQUAL,[x0]:i.GREATER,[y0]:i.NOTEQUAL};function Mt(U,A){let Q=A.magFilter,ve=A.minFilter;if(A.type===ei&&A.format!==es&&A.format!==is&&e.has("OES_texture_float_linear")===!1&&((Q!==gn||ve!==gn&&ve!==Ac)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=gn,ve=ve!==gn&&ve!==jn&&A.mipmaps.length>0?Ac:gn),i.texParameteri(U,i.TEXTURE_WRAP_S,tt[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,tt[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,tt[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Gt[Q]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Gt[ve]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===gn||A.minFilter!==Nu&&A.minFilter!==Er||A.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function wt(U,A){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",L),O(A));let ve=A.source,me=g.get(ve);me===void 0&&(me={},g.set(ve,me));let De=T(A);if(De!==U.__cacheKey){me[De]===void 0&&(me[De]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),me[De].usedTimes++;let Fe=me[U.__cacheKey];Fe!==void 0&&(me[U.__cacheKey].usedTimes--,Fe.usedTimes===0&&W(A)),U.__cacheKey=De,U.__webglTexture=me[De].texture}return Q}function pe(U,A,Q){return Math.floor(Math.floor(U/Q)/A)}function ge(U,A,Q,ve){let De=U.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Q,ve,A.data);else{De.sort(($e,G)=>$e.start-G.start);let Fe=0;for(let $e=1;$e<De.length;$e++){let G=De[Fe],le=De[$e],Se=G.start+G.count,Ee=pe(le.start,A.width,4),fe=pe(G.start,A.width,4);le.start<=Se+1&&Ee===fe&&pe(le.start+le.count-1,A.width,4)===Ee?G.count=Math.max(G.count,le.start+le.count-G.start):(++Fe,De[Fe]=le)}De.length=Fe+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let $e=0,G=De.length;$e<G;$e++){let le=De[$e],Se=Math.floor(le.start/4),Ee=Math.ceil(le.count/4),fe=Se%A.width,Ve=Math.floor(Se/A.width),pt=Ee,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,fe,Ve,pt,be,Q,ve,A.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Re(U,A,Q){let ve=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=i.TEXTURE_3D);let me=wt(U,A),De=A.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+Q);let Fe=n.get(De);if(De.version!==Fe.__version||me===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let be=Wt.getPrimaries(Wt.workingColorSpace),It=A.colorSpace===Ss?null:Wt.getPrimaries(A.colorSpace),qe=A.colorSpace===Ss||be===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ce=S(A.image,!1,s.maxTextureSize);ce=dt(A,ce);let Ue=r.convert(A.format,A.colorSpace),$e=r.convert(A.type),G=w(A.internalFormat,Ue,$e,A.normalized,A.colorSpace,A.isVideoTexture);Mt(ve,A);let le,Se=A.mipmaps,Ee=A.isVideoTexture!==!0,fe=Fe.__version===void 0||me===!0,Ve=De.dataReady,pt=M(A,ce);if(A.isDepthTexture)G=f(A.format===is,A.type),fe&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,G,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,G,ce.width,ce.height,0,Ue,$e,null));else if(A.isDataTexture)if(Se.length>0){Ee&&fe&&t.texStorage2D(i.TEXTURE_2D,pt,G,Se[0].width,Se[0].height);for(let be=0,It=Se.length;be<It;be++)le=Se[be],Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,le.width,le.height,Ue,$e,le.data):t.texImage2D(i.TEXTURE_2D,be,G,le.width,le.height,0,Ue,$e,le.data);A.generateMipmaps=!1}else Ee?(fe&&t.texStorage2D(i.TEXTURE_2D,pt,G,ce.width,ce.height),Ve&&ge(A,ce,Ue,$e)):t.texImage2D(i.TEXTURE_2D,0,G,ce.width,ce.height,0,Ue,$e,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ee&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,G,Se[0].width,Se[0].height,ce.depth);for(let be=0,It=Se.length;be<It;be++)if(le=Se[be],A.format!==Vi)if(Ue!==null)if(Ee){if(Ve)if(A.layerUpdates.size>0){let qe=Ku(le.width,le.height,A.format,A.type);for(let We of A.layerUpdates){let Lt=le.data.subarray(We*qe/le.data.BYTES_PER_ELEMENT,(We+1)*qe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,We,le.width,le.height,1,Ue,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,le.width,le.height,ce.depth,Ue,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,G,le.width,le.height,ce.depth,0,le.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,le.width,le.height,ce.depth,Ue,$e,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,G,le.width,le.height,ce.depth,0,Ue,$e,le.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ee&&fe&&t.texStorage2D(i.TEXTURE_2D,pt,G,Se[0].width,Se[0].height);for(let be=0,It=Se.length;be<It;be++)le=Se[be],A.format!==Vi?Ue!==null?Ee?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,le.width,le.height,Ue,le.data):t.compressedTexImage2D(i.TEXTURE_2D,be,G,le.width,le.height,0,le.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,le.width,le.height,Ue,$e,le.data):t.texImage2D(i.TEXTURE_2D,be,G,le.width,le.height,0,Ue,$e,le.data)}else if(A.isDataArrayTexture)if(Ee){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,G,ce.width,ce.height,ce.depth),Ve)if(A.layerUpdates.size>0){let be=Ku(ce.width,ce.height,A.format,A.type);for(let It of A.layerUpdates){let qe=ce.data.subarray(It*be/ce.data.BYTES_PER_ELEMENT,(It+1)*be/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,ce.width,ce.height,1,Ue,$e,qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ue,$e,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ce.width,ce.height,ce.depth,0,Ue,$e,ce.data);else if(A.isData3DTexture)Ee?(fe&&t.texStorage3D(i.TEXTURE_3D,pt,G,ce.width,ce.height,ce.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ue,$e,ce.data)):t.texImage3D(i.TEXTURE_3D,0,G,ce.width,ce.height,ce.depth,0,Ue,$e,ce.data);else if(A.isFramebufferTexture){if(fe)if(Ee)t.texStorage2D(i.TEXTURE_2D,pt,G,ce.width,ce.height);else{let be=ce.width,It=ce.height;for(let qe=0;qe<pt;qe++)t.texImage2D(i.TEXTURE_2D,qe,G,be,It,0,Ue,$e,null),be>>=1,It>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==be){be.appendChild(ce),h.add(A),be.onpaint=Lt=>{let Pt=Lt.changedElements;for(let On of h)Pt.includes(On.image)&&(On.needsUpdate=!0)},be.requestPaint();return}let It;try{It=be.getElementImageDefaultSize(ce)}catch(Lt){if(Lt.name!=="InvalidStateError")throw Lt;be.requestPaint();return}let qe=Math.ceil(It.width),We=Math.ceil(It.height);if(qe===0||We===0)return;(fe||U.__width!==qe||U.__height!==We)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,We,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=qe,U.__height=We),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:qe,height:We}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Ee&&fe){let be=_t(Se[0]);t.texStorage2D(i.TEXTURE_2D,pt,G,be.width,be.height)}for(let be=0,It=Se.length;be<It;be++)le=Se[be],Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Ue,$e,le):t.texImage2D(i.TEXTURE_2D,be,G,Ue,$e,le);A.generateMipmaps=!1}else if(Ee){if(fe){let be=_t(ce);t.texStorage2D(i.TEXTURE_2D,pt,G,be.width,be.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,$e,ce)}else t.texImage2D(i.TEXTURE_2D,0,G,Ue,$e,ce);I(A)&&A.mipmapsAutoUpdate===!0&&R(ve),Fe.__version=De.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Ie(U,A,Q){if(A.image.length!==6)return;let ve=wt(U,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let De=n.get(me);if(me.version!==De.__version||ve===!0){t.activeTexture(i.TEXTURE0+Q);let Fe=Wt.getPrimaries(Wt.workingColorSpace),oe=A.colorSpace===Ss?null:Wt.getPrimaries(A.colorSpace),ce=A.colorSpace===Ss||Fe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ue=A.isCompressedTexture||A.image[0].isCompressedTexture,$e=A.image[0]&&A.image[0].isDataTexture,G=[];for(let We=0;We<6;We++)!Ue&&!$e?G[We]=S(A.image[We],!0,s.maxCubemapSize):G[We]=$e?A.image[We].image:A.image[We],G[We]=dt(A,G[We]);let le=G[0],Se=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),fe=w(A.internalFormat,Se,Ee,A.normalized,A.colorSpace),Ve=A.isVideoTexture!==!0,pt=De.__version===void 0||ve===!0,be=me.dataReady,It=M(A,le);Mt(i.TEXTURE_CUBE_MAP,A);let qe;if(A.isDepthTexture){if(fe=f(A.format===is,A.type),pt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,le.width,le.height);else for(let We=0;We<6;We++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,fe,le.width,le.height,0,Se,Ee,null)}else if(Ue){Ve&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,fe,le.width,le.height);for(let We=0;We<6;We++){qe=G[We].mipmaps;for(let Lt=0;Lt<qe.length;Lt++){let Pt=qe[Lt];A.format!==Vi?Se!==null?Ve?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,0,0,Pt.width,Pt.height,Se,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,fe,Pt.width,Pt.height,0,Pt.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,0,0,Pt.width,Pt.height,Se,Ee,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,fe,Pt.width,Pt.height,0,Se,Ee,Pt.data)}}}else{if(qe=A.mipmaps,Ve&&pt){qe.length>0&&It++;let We=_t(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,It,fe,We.width,We.height)}for(let We=0;We<6;We++)if($e){Ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,G[We].width,G[We].height,Se,Ee,G[We].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,fe,G[We].width,G[We].height,0,Se,Ee,G[We].data);for(let Lt=0;Lt<qe.length;Lt++){let On=qe[Lt].image[We].image;Ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,0,0,On.width,On.height,Se,Ee,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,fe,On.width,On.height,0,Se,Ee,On.data)}}else{Ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Se,Ee,G[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,fe,Se,Ee,G[We]);for(let Lt=0;Lt<qe.length;Lt++){let Pt=qe[Lt];Ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,0,0,Se,Ee,Pt.image[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,fe,Se,Ee,Pt.image[We])}}}I(A)&&A.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),De.__version=me.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Ae(U,A,Q,ve,me,De){let Fe=r.convert(Q.format,Q.colorSpace),oe=r.convert(Q.type),ce=w(Q.internalFormat,Fe,oe,Q.normalized,Q.colorSpace),Ue=n.get(A),$e=n.get(Q);if($e.__renderTarget=A,!Ue.__hasExternalTextures){let G=Math.max(1,A.width>>De),le=Math.max(1,A.height>>De);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,De,ce,G,le,A.depth,0,Fe,oe,null):t.texImage2D(me,De,ce,G,le,0,Fe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),_e(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,me,$e.__webglTexture,0,Qe(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,me,$e.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(U,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let ve=A.depthTexture,me=ve&&ve.isDepthTexture?ve.type:null,De=f(A.stencilBuffer,me),Fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(A),De,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(A),De,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,De,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,U)}else{let ve=A.textures;for(let me=0;me<ve.length;me++){let De=ve[me],Fe=r.convert(De.format,De.colorSpace),oe=r.convert(De.type),ce=w(De.internalFormat,Fe,oe,De.normalized,De.colorSpace);_e(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(A),ce,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(A),ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ce,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(U,A,Q){let ve=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(A.depthTexture);me.__renderTarget=A;let De=ve?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||De.width!==A.width||De.height!==A.height)&&(De.width=A.width,De.height=A.height,A.depthTexture.needsUpdate=!0),ve?Le(A.depthTexture,0):m(A.depthTexture,0);let Fe=me.__webglTexture,oe=Qe(A),ce=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Ue=A.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===es)_e(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,ce,Fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,ce,Fe,0);else if(A.depthTexture.format===is)_e(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,ce,Fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,ce,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(U){let A=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ve){let me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ve.removeEventListener("dispose",me)};ve.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=ve}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let ve=0;ve<6;ve++)rt(A.__webglFramebuffer[ve],U,ve);else U.texture.mipmaps.length>0?rt(A.__webglFramebuffer[0],U,0):rt(A.__webglFramebuffer,U,0);else if(Q){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]===void 0)A.__webglDepthbuffer[ve]=i.createRenderbuffer(),ut(A.__webglDepthbuffer[ve],U,!1);else{let me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=A.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,De)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ut(A.__webglDepthbuffer,U,!1);else{let me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(U,A,Q){let ve=n.get(U);A!==void 0&&Ae(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Dt(U)}function ft(U){let A=U.texture,Q=n.get(U),ve=n.get(A);U.addEventListener("dispose",z),O(U);let me=U.textures,De=U.isWebGLCubeRenderTarget===!0,Fe=me.length>1;if(Fe||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=A.version,o.memory.textures++),De){Q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){Q.__webglFramebuffer[oe]=[];for(let ce=0;ce<A.mipmaps.length;ce++)Q.__webglFramebuffer[oe][ce]=i.createFramebuffer()}else Q.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)Q.__webglFramebuffer[oe]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let oe=0,ce=me.length;oe<ce;oe++){let Ue=n.get(me[oe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&_e(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let oe=0;oe<me.length;oe++){let ce=me[oe];Q.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[oe]);let Ue=r.convert(ce.format,ce.colorSpace),$e=r.convert(ce.type),G=w(ce.internalFormat,Ue,$e,ce.normalized,ce.colorSpace,U.isXRRenderTarget===!0),le=Qe(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,G,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(Q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)Ae(Q.__webglFramebuffer[oe][ce],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else Ae(Q.__webglFramebuffer[oe],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);I(A)?R(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let oe=0,ce=me.length;oe<ce;oe++){let Ue=me[oe],$e=n.get(Ue),G=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(G=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,$e.__webglTexture),Mt(G,Ue),Ae(Q.__webglFramebuffer,U,Ue,i.COLOR_ATTACHMENT0+oe,G,0),I(Ue)&&R(G)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(oe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ve.__webglTexture),Mt(oe,A),A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)Ae(Q.__webglFramebuffer[ce],U,A,i.COLOR_ATTACHMENT0,oe,ce);else Ae(Q.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,oe,0);I(A)?R(oe):A.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Dt(U)}function Z(U){let A=U.textures;for(let Q=0,ve=A.length;Q<ve;Q++){let me=A[Q];if(I(me)&&me.mipmapsAutoUpdate===!0){let De=E(U),Fe=n.get(me).__webglTexture;t.bindTexture(De,Fe),R(De),t.unbindTexture()}}}let Zt=[];function Ce(U){if(U.samples>0){if(_e(U)===!1){let A=U.textures,Q=U.width,ve=U.height,me=i.COLOR_BUFFER_BIT,De=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(U),oe=A.length>1;if(oe)for(let Ue=0;Ue<A.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<A.length;Ue++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);let $e=n.get(A[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,Q,ve,0,0,Q,ve,me,i.NEAREST),l===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+Ue),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Zt.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ue=0;Ue<A.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);let $e=n.get(A[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Qe(U){return Math.min(s.maxSamples,U.samples)}function _e(U){let A=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qt(U){let A=o.render.frame;d.get(U)!==A&&(d.set(U,A),U.update())}function dt(U,A){let Q=U.colorSpace,ve=U.format,me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==ua&&Q!==Ss&&(Wt.getTransfer(Q)===jt?(ve!==Vi||me!==ri)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Q)),A}function _t(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=j,this.getTextureUnits=Te,this.setTextureUnits=Ge,this.setTexture2D=m,this.setTexture2DArray=ae,this.setTexture3D=st,this.setTextureCube=Le,this.rebindTextures=kt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=_e,this.dispose=V}function vv(i,e){function t(n,s=Ss){let r,o=Wt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Vi)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Oa||n===za||n===ka||n===Ba)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Oc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Bc||n===Hc||n===Gc||n===Vc||n===Ha||n===Wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Bc)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===jc||n===Kc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Ga||n===hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mi({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,p=null,g=null,x=null,b=typeof XRWebGLBinding<"u",_=new fd,y={},S=t.getContextAttributes(),I=null,R=null,E=[],w=[],f=new Me,M=null,O=null,D=new Gn;D.viewport=new tn;let L=new Gn;L.viewport=new tn;let z=[D,L],N=new wc,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let m=E[T];return m===void 0&&(m=new po,E[T]=m),m.getTargetRaySpace()},this.getControllerGrip=function(T){let m=E[T];return m===void 0&&(m=new po,E[T]=m),m.getGripSpace()},this.getHand=function(T){let m=E[T];return m===void 0&&(m=new po,E[T]=m),m.getHandSpace()};function J(T){let m=w.indexOf(T.inputSource);if(m===-1)return;let ae=E[m];ae!==void 0&&(ae.update(T.inputSource,T.frame,c||o),ae.dispatchEvent({type:T.type,data:T.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ne);for(let T=0;T<E.length;T++){let m=w[T];m!==null&&(w[T]=null,E[T].disconnect(m))}H=null,V=null,_.reset();for(let T in y)delete y[T];if(e.setRenderTarget(I),g=null,p=null,h=null,s=null,R=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(f.width,f.height,!1),O!==null){let T=O.camera;T.fov=O.fov,T.zoom=O.zoom,T.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(f),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,st=null,Le=null;S.depth&&(Le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?is:es,st=S.stencil?Tr:Gi);let tt={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(tt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),R=new Qn(p.textureWidth,p.textureHeight,{format:Vi,type:ri,depthTexture:new Bi(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Qn(g.framebufferWidth,g.framebufferHeight,{format:Vi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(T){for(let m=0;m<T.removed.length;m++){let ae=T.removed[m],st=w.indexOf(ae);st>=0&&(w[st]=null,E[st].disconnect(ae))}for(let m=0;m<T.added.length;m++){let ae=T.added[m],st=w.indexOf(ae);if(st===-1){for(let tt=0;tt<E.length;tt++)if(tt>=w.length){w.push(ae),st=tt;break}else if(w[tt]===null){w[tt]=ae,st=tt;break}if(st===-1)break}let Le=E[st];Le&&Le.connect(ae)}}function $(T,m){m===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(m.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let m=T.near,ae=T.far;_.texture!==null&&(_.depthNear>0&&(m=_.depthNear),_.depthFar>0&&(ae=_.depthFar)),N.near=L.near=D.near=m,N.far=L.far=D.far=ae,(H!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,V=N.far),N.layers.mask=T.layers.mask|6,D.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let st=T.parent,Le=N.cameras;$(N,st);for(let tt=0;tt<Le.length;tt++)$(Le[tt],st);N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&T.isPerspectiveCamera&&(O={camera:T,fov:T.fov,zoom:T.zoom}),j(T,N,st)};function j(T,m,ae){ae===null?T.matrix.copy(m.matrixWorld):(T.matrix.copy(ae.matrixWorld),T.matrix.invert(),T.matrix.multiply(m.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(m.projectionMatrix),T.projectionMatrixInverse.copy(m.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=ho*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(T){l=T,p!==null&&(p.fixedFoveation=T),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=T)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(T){return y[T]};let Te=null;function Ge(T,m){if(d=m.getViewerPose(c||o),x=m,d!==null){let ae=d.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let st=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,st=!0);for(let ht=0;ht<ae.length;ht++){let Mt=ae[ht],wt=null;if(g!==null)wt=g.getViewport(Mt);else{let ge=h.getViewSubImage(p,Mt);wt=ge.viewport,ht===0&&(e.setRenderTargetTextures(R,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(R))}let pe=z[ht];pe===void 0&&(pe=new Gn,pe.layers.enable(ht),pe.viewport=new tn,z[ht]=pe),pe.matrix.fromArray(Mt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Mt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(wt.x,wt.y,wt.width,wt.height),ht===0&&(N.matrix.copy(pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),st===!0&&N.cameras.push(pe)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ht=h.getDepthInformation(ae[0]);ht&&ht.isValid&&ht.texture&&_.init(ht,s.renderState)}if(Le&&Le.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ht=0;ht<ae.length;ht++){let Mt=ae[ht].camera;if(Mt){let wt=y[Mt];wt||(wt=new Ma,y[Mt]=wt);let pe=h.getCameraImage(Mt);wt.sourceTexture=pe}}}}for(let ae=0;ae<E.length;ae++){let st=w[ae],Le=E[ae];st!==null&&Le!==void 0&&Le.update(st,m,c||o)}Te&&Te(T,m),m.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:m}),x=null}let de=new tp;de.setAnimationLoop(Ge),this.setAnimationLoop=function(T){Te=T},this.dispose=function(){}}},bv=new Yt,up=new Et;up.set(-1,0,0,0,1,0,0,0,1);function wv(i,e){function t(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function n(_,y){y.color.getRGB(_.fogColor.value,Ju(i)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function s(_,y,S,I,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(_,y):y.isMeshLambertMaterial?(r(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(_,y),h(_,y)):y.isMeshPhongMaterial?(r(_,y),d(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(_,y),p(_,y),y.isMeshPhysicalMaterial&&g(_,y,R)):y.isMeshMatcapMaterial?(r(_,y),x(_,y)):y.isMeshDepthMaterial?r(_,y):y.isMeshDistanceMaterial?(r(_,y),b(_,y)):y.isMeshNormalMaterial?r(_,y):y.isLineBasicMaterial?(o(_,y),y.isLineDashedMaterial&&a(_,y)):y.isPointsMaterial?l(_,y,S,I):y.isSpriteMaterial?c(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,t(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Hn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,t(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Hn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,t(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,t(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let S=e.get(y),I=S.envMap,R=S.envMapRotation;I&&(_.envMap.value=I,_.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(up),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,_.aoMapTransform))}function o(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform))}function a(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function l(_,y,S,I){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*S,_.scale.value=I*.5,y.map&&(_.map.value=y.map,t(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function c(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function d(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function h(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function p(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function g(_,y,S){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Hn&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,y){y.matcap&&(_.matcap.value=y.matcap)}function b(_,y){let S=e.get(y).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={};function o(S,I){let R=I.program;n.uniformBlockBinding(S,R,s[S.id])}function a(S,I){let R=s[S.id];R===void 0&&(x(S),R=l(S),s[S.id]=R,S.addEventListener("dispose",_));let E=I.program;n.updateUBOMapping(S,E);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let I=i.createBuffer(),R=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],R=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,f=R.length;w<f;w++){let M=R[w];if(Array.isArray(M))for(let O=0,D=M.length;O<D;O++)d(M[O],w,O,E);else d(M,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,I,R,E){if(p(S,I,R,E)===!0){let w=S.__offset,f=S.value;if(Array.isArray(f)){let M=0;for(let O=0;O<f.length;O++){let D=f[O],L=b(D,!0);h(D,S.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function h(S,I,R){typeof S=="number"||typeof S=="boolean"?I[R]=S:S.isMatrix3?(I[R]=S.elements[0],I[R+1]=S.elements[1],I[R+2]=S.elements[2],I[R+3]=0,I[R+4]=S.elements[3],I[R+5]=S.elements[4],I[R+6]=S.elements[5],I[R+7]=0,I[R+8]=S.elements[6],I[R+9]=S.elements[7],I[R+10]=S.elements[8],I[R+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-R),R):S.toArray(I,R)}function p(S,I,R,E){let w=S.value,f=I+"_"+R;if(Array.isArray(w)){E[f]===void 0&&(E[f]=[]);let M=E[f],O=!1;for(let D=0;D<w.length;D++)g(w[D],M,D)===!0&&(O=!0);return O}return g(w,E,f)}function g(S,I,R){if(I[R]===void 0)return typeof S=="number"||typeof S=="boolean"?I[R]=S:ArrayBuffer.isView(S)?I[R]=S.slice():I[R]=S.clone(),!0;{let E=I[R];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return I[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function x(S){let I=S.uniforms,R=0,E=16;for(let f=0,M=I.length;f<M;f++){let O=Array.isArray(I[f])?I[f]:[I[f]];for(let D=0,L=O.length;D<L;D++){let z=O[D],N=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(I[f])||Array.isArray(z.value),V=R;for(let W=0,ne=N.length;W<ne;W++){let $=N[W],j=b($,H),Te=R%E,Ge=Te%j.boundary,de=Te+Ge;R+=Ge,de!==0&&E-de<j.storage&&(R+=E-de),W===0&&(V=R),R+=j.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((R-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let w=R%E;return w>0&&(R+=E-w),S.__size=R,S.__cache={},this}function b(S,I){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function _(S){let I=S.target;I.removeEventListener("dispose",_),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function y(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:y}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function Av(){return ss===null&&(ss=new ya(Tv,16,16,Zs,yi),ss.name="DFG_LUT",ss.minFilter=jn,ss.magFilter=jn,ss.wrapS=Ki,ss.wrapT=Ki,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var yh=class{constructor(e={}){let{canvas:t=v0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:g=ri}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let b=g,_=new Set([Nc,Dc,Lc]),y=new Set([ri,Gi,Ao,Tr,Cc,Ic]),S=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,f=[],M=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,L=!1,z=null,N=null,H=null,V=null;this._outputColorSpace=zn;let J=0,W=0,ne=null,$=-1,j=null,Te=new tn,Ge=new tn,de=null,T=new it(0),m=0,ae=t.width,st=t.height,Le=1,tt=null,Gt=null,ht=new tn(0,0,ae,st),Mt=new tn(0,0,ae,st),wt=!1,pe=new Bs,ge=new ic,Re=!1,Ie=!1,Ae=new Yt,ut=new Y,rt=new tn,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ft(){return ne===null?Le:1}let Z=n;function Zt(C,q){return t.getContext(C,q)}let Ce,Qe,_e,Qt,dt,_t,U,A,Q,ve,me,De,Fe,oe,ce,Ue,$e,G,le,Se,Ee,fe,Ve;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",We,!1),Z===null){let q="webgl2";if(Z=Zt(q,C),Z===null)throw Zt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(C){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",We,!1),xt("WebGLRenderer: "+C.message),C}function pt(){Ce=new zy(Z),Ce.init(),Ee=new vv(Z,Ce),Qe=new Ay(Z,Ce,e,Ee),_e=new yv(Z,Ce),Qe.reversedDepthBuffer&&p&&_e.buffers.depth.setReversed(!0),N=Z.createFramebuffer(),H=Z.createFramebuffer(),V=Z.createFramebuffer(),Qt=new Hy(Z),dt=new sv,_t=new _v(Z,Ce,_e,dt,Qe,Ee,Qt),U=new Oy(D),A=new Bg(Z),fe=new Ey(Z,A),Q=new ky(Z,A,Qt,fe),ve=new Vy(Z,Q,A,fe,Qt),G=new Gy(Z,Qe,_t),ce=new Ry(dt),me=new iv(D,U,Ce,Qe,fe,ce),De=new wv(D,dt),Fe=new ov,oe=new dv(Ce),$e=new wy(D,U,_e,ve,x,l),Ue=new xv(D,ve,Qe),Ve=new Ev(Z,Qt,Qe,_e),le=new Ty(Z,Ce,Qt),Se=new By(Z,Ce,Qt),Qt.programs=me.programs,D.capabilities=Qe,D.extensions=Ce,D.properties=dt,D.renderLists=Fe,D.shadowMap=Ue,D.state=_e,D.info=Qt}b!==ri&&(O=new Xy(b,t.width,t.height,a,s,r));let be=new pd(D,Z);this.xr=be,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let C=Ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(C){C===void 0||C===Le||(Le=C,this.setSize(ae,st,!1))},this.getSize=function(C){return C.set(ae,st)},this.setSize=function(C,q,re=!0){if(be.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,st=q,t.width=Math.floor(C*Le),t.height=Math.floor(q*Le),re===!0&&(t.style.width=C+"px",t.style.height=q+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(ae*Le,st*Le).floor()},this.setDrawingBufferSize=function(C,q,re){ae=C,st=q,Le=re,t.width=Math.floor(C*re),t.height=Math.floor(q*re),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(b===ri){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Te)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,q,re,te){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,q,re,te),_e.viewport(Te.copy(ht).multiplyScalar(ft()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,q,re,te){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,q,re,te),_e.scissor(Ge.copy(Mt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(C){_e.setScissorTest(wt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){Gt=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,re=!0){let te=0;if(C){let se=!1;if(ne!==null){let ze=ne.texture.format;se=_.has(ze)}if(se){let ze=ne.texture.type,Ke=y.has(ze),Oe=$e.getClearColor(),Ye=$e.getClearAlpha(),at=Oe.r,mt=Oe.g,Bt=Oe.b;Ke?(S[0]=at,S[1]=mt,S[2]=Bt,S[3]=Ye,Z.clearBufferuiv(Z.COLOR,0,S)):(I[0]=at,I[1]=mt,I[2]=Bt,I[3]=Ye,Z.clearBufferiv(Z.COLOR,0,I))}else te|=Z.COLOR_BUFFER_BIT}q&&(te|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),z=C},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",We,!1),O!==null&&O.dispose(),$e.dispose(),Fe.dispose(),oe.dispose(),_t.dispose(),dt.dispose(),U.dispose(),ve.dispose(),Q.dispose(),fe.dispose(),Ve.dispose(),me.dispose(),be.dispose(),be.removeEventListener("sessionstart",cs),be.removeEventListener("sessionend",Mi),Sn.stop()};function It(C){C.preventDefault(),Xu("WebGLRenderer: Context Lost."),L=!0}function qe(){Xu("WebGLRenderer: Context Restored."),L=!1;let C=Qt.autoReset,q=Ue.enabled,re=Ue.autoUpdate,te=Ue.needsUpdate,se=Ue.type;pt(),Qt.autoReset=C,Ue.enabled=q,Ue.autoUpdate=re,Ue.needsUpdate=te,Ue.type=se}function We(C){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){let q=C.target;q.removeEventListener("dispose",Lt),Pt(q)}function Pt(C){On(C),dt.remove(C)}function On(C){let q=dt.get(C).programs;q!==void 0&&(q.forEach(function(re){me.releaseProgram(re)}),(C.isShaderMaterial||C.isNodeMaterial)&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,re,te,se,ze){q===null&&(q=Dt);let Ke=se.isMesh&&se.matrixWorld.determinantAffine()<0,Oe=Yi(C,q,re,te,se);_e.setMaterial(te,Ke);let Ye=re.index,at=1;if(te.wireframe===!0){if(Ye=Q.getWireframeAttribute(re),Ye===void 0)return;at=2}let mt=re.drawRange,Bt=re.attributes.position,et=mt.start*at,At=(mt.start+mt.count)*at;ze!==null&&(et=Math.max(et,ze.start*at),At=Math.min(At,(ze.start+ze.count)*at)),Ye!==null?(et=Math.max(et,0),At=Math.min(At,Ye.count)):Bt!=null&&(et=Math.max(et,0),At=Math.min(At,Bt.count));let cn=At-et;if(cn<0||cn===1/0)return;fe.setup(se,te,Oe,re,Ye);let nn,en=le;if(Ye!==null&&(nn=A.get(Ye),en=Se,en.setIndex(nn)),se.isMesh)te.wireframe===!0?(_e.setLineWidth(te.wireframeLinewidth*ft()),en.setMode(Z.LINES)):en.setMode(Z.TRIANGLES);else if(se.isLine){let Cn=te.linewidth;Cn===void 0&&(Cn=1),_e.setLineWidth(Cn*ft()),se.isLineSegments?en.setMode(Z.LINES):se.isLineLoop?en.setMode(Z.LINE_LOOP):en.setMode(Z.LINE_STRIP)}else se.isPoints?en.setMode(Z.POINTS):se.isSprite&&en.setMode(Z.TRIANGLES);if(se.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))en.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Cn=se._multiDrawStarts,Je=se._multiDrawCounts,hn=se._multiDrawCount,Vt=Ye?A.get(Ye).bytesPerElement:1,Zi=dt.get(te).currentProgram.getUniforms();for(let bn=0;bn<hn;bn++)Zi.setValue(Z,"_gl_DrawID",bn),en.render(Cn[bn]/Vt,Je[bn])}else if(se.isInstancedMesh)en.renderInstances(et,cn,se.count);else if(re.isInstancedBufferGeometry){let Cn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Je=Math.min(re.instanceCount,Cn);en.renderInstances(et,cn,Je)}else en.render(et,cn)};function vi(C,q,re,te){z!==null&&C.isNodeMaterial&&z.setObject(te,C),Re===!0&&ce.setState(C,re,!1),C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=Hn,C.needsUpdate=!0,Si(C,q,te),C.side=xi,C.needsUpdate=!0,Si(C,q,te),C.side=Kt):Si(C,q,te)}this.compile=function(C,q,re=null){re===null&&(re=C),z!==null&&z.renderStart(C,q,re),w=oe.get(re),w.init(q),M.push(w),re.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),C!==re&&C.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,Re=ce.init(this.clippingPlanes,Ie),Re===!0&&ce.setGlobalState(this.clippingPlanes,q),z!==null&&Ue.render(w.state.shadowsArray,re,q);let te=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let ze=se.material;if(ze)if(Array.isArray(ze))for(let Ke=0;Ke<ze.length;Ke++){let Oe=ze[Ke];vi(Oe,re,q,se),te.add(Oe)}else vi(ze,re,q,se),te.add(ze)}),w=M.pop(),z!==null&&z.renderEnd(),te},this.compileAsync=function(C,q,re=null){let te=this.compile(C,q,re);return new Promise(se=>{function ze(){if(te.forEach(function(Ke){let Ye=dt.get(Ke).currentProgram;(Ye===void 0||Ye.isReady())&&te.delete(Ke)}),te.size===0){se(C);return}setTimeout(ze,10)}Ce.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Li=null;function Nr(C){Li&&Li(C)}function cs(){Sn.stop()}function Mi(){Sn.start()}let Sn=new tp;Sn.setAnimationLoop(Nr),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(C){Li=C,be.setAnimationLoop(C),C===null?Sn.stop():Sn.start()},be.addEventListener("sessionstart",cs),be.addEventListener("sessionend",Mi),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(C,q);let re=be.enabled===!0&&be.isPresenting===!0,te=O!==null&&(ne===null||re)&&O.begin(D,ne);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(q),q=be.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,q,ne),w=oe.get(C,M.length),w.init(q),w.state.textureUnits=_t.getTextureUnits(),M.push(w),Ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ge.setFromArrayCamera(q):pe.setFromProjectionMatrix(Ae,Ti,q.reversedDepth),Ie=this.localClippingEnabled,Re=ce.init(this.clippingPlanes,Ie),E=Fe.get(C,f.length),E.init(),f.push(E),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Ke=D.xr.getDepthSensingMesh();Ke!==null&&Ur(Ke,q,-1/0,D.sortObjects)}Ur(C,q,0,D.sortObjects),E.finish(),z!==null&&z.updateLights(w.state.lightsArray),D.sortObjects===!0&&E.sort(tt,Gt),kt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,kt&&$e.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Re===!0&&ce.beginShadows();let se=w.state.shadowsArray;if(Ue.render(se,C,q),Re===!0&&ce.endShadows(),(te&&O.hasRenderPass())===!1){let Ke=E.opaque,Oe=E.transmissive;if(w.setupLights(),q.isArrayCamera){let Ye=q.cameras;if(Oe.length>0)for(let at=0,mt=Ye.length;at<mt;at++){let Bt=Ye[at];zo(Ke,Oe,C,Bt)}kt&&$e.render(C);for(let at=0,mt=Ye.length;at<mt;at++){let Bt=Ye[at];Xi(E,C,Bt,Bt.viewport)}}else Oe.length>0&&zo(Ke,Oe,C,q),kt&&$e.render(C),Xi(E,C,q)}ne!==null&&W===0&&(_t.updateMultisampleRenderTarget(ne),_t.updateRenderTargetMipmap(ne)),te&&O.end(D),C.isScene===!0&&C.onAfterRender(D,C,q),fe.resetDefaultState(),$=-1,j=null,M.pop(),M.length>0?(w=M[M.length-1],_t.setTextureUnits(w.state.textureUnits),Re===!0&&ce.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,z!==null&&z.renderEnd()};function Ur(C,q,re,te){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Ke=q.isArrayCamera?ge:pe;if(!C.frustumCulled||C.intersectsFrustum(Ke)){te&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let Oe=ve.update(C),Ye=C.material;Ye.visible&&E.push(C,Oe,Ye,re,rt.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Ke=q.isArrayCamera?ge:pe;if(!C.frustumCulled||C.intersectsFrustum(Ke)){let Oe=ve.update(C),Ye=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),rt.copy(Oe.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ye)){let at=Oe.groups;for(let mt=0,Bt=at.length;mt<Bt;mt++){let et=at[mt],At=Ye[et.materialIndex];At&&At.visible&&E.push(C,Oe,At,re,rt.z,et,q)}}else Ye.visible&&E.push(C,Oe,Ye,re,rt.z,null,q)}}}let ze=C.children;for(let Ke=0,Oe=ze.length;Ke<Oe;Ke++)Ur(ze[Ke],q,re,te)}function Xi(C,q,re,te){let{opaque:se,transmissive:ze,transparent:Ke}=C;w.setupLightsView(re),Re===!0&&ce.setGlobalState(D.clippingPlanes,re),te&&_e.viewport(Te.copy(te)),se.length>0&&Rs(se,q,re),ze.length>0&&Rs(ze,q,re),Ke.length>0&&Rs(Ke,q,re),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function zo(C,q,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){let et=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new Qn(1,1,{generateMipmaps:!0,type:et?yi:ri,minFilter:Er,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ze=w.state.transmissionRenderTarget[te.id],Ke=te.viewport||Te;ze.setSize(Ke.z*D.transmissionResolutionScale,Ke.w*D.transmissionResolutionScale);let Oe=D.getRenderTarget(),Ye=D.getActiveCubeFace(),at=D.getActiveMipmapLevel();D.setRenderTarget(ze),D.getClearColor(T),m=D.getClearAlpha(),m<1&&D.setClearColor(16777215,.5),D.clear(),kt&&$e.render(re);let mt=D.toneMapping;D.toneMapping=ns;let Bt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),Re===!0&&ce.setGlobalState(D.clippingPlanes,te),Rs(C,re,te),_t.updateMultisampleRenderTarget(ze),_t.updateRenderTargetMipmap(ze),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let At=0,cn=q.length;At<cn;At++){let nn=q[At],{object:en,geometry:Cn,material:Je,group:hn}=nn;if(Je.side===Kt&&en.layers.test(te.layers)){let Vt=Je.side;Je.side=Hn,Je.needsUpdate=!0,ko(en,re,te,Cn,Je,hn),Je.side=Vt,Je.needsUpdate=!0,et=!0}}et===!0&&(_t.updateMultisampleRenderTarget(ze),_t.updateRenderTargetMipmap(ze))}D.setRenderTarget(Oe,Ye,at),D.setClearColor(T,m),Bt!==void 0&&(te.viewport=Bt),D.toneMapping=mt}function Rs(C,q,re){let te=q.isScene===!0?q.overrideMaterial:null;for(let se=0,ze=C.length;se<ze;se++){let Ke=C[se],{object:Oe,geometry:Ye,group:at}=Ke,mt=Ke.material;mt.allowOverride===!0&&te!==null&&(mt=te),Oe.layers.test(re.layers)&&ko(Oe,q,re,Ye,mt,at)}}function ko(C,q,re,te,se,ze){z!==null&&se.isNodeMaterial&&z.setObject(C,se),C.onBeforeRender(D,q,re,te,se,ze),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(D,q,re,te,C,ze),se.transparent===!0&&se.side===Kt&&se.forceSinglePass===!1?(se.side=Hn,se.needsUpdate=!0,D.renderBufferDirect(re,q,te,se,C,ze),se.side=xi,se.needsUpdate=!0,D.renderBufferDirect(re,q,te,se,C,ze),se.side=Kt):D.renderBufferDirect(re,q,te,se,C,ze),C.onAfterRender(D,q,re,te,se,ze)}function qi(C){let q=0;for(let re of C)re.texture!==null&&q++;return q}function Si(C,q,re){q.isScene!==!0&&(q=Dt);let te=dt.get(C),se=w.state.lights,ze=w.state.shadowsArray,Ke=se.state.version,Oe=me.getParameters(C,se.state,ze,q,re,w.state.lightProbeGridArray),Ye=me.getProgramCacheKey(Oe),at=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;let mt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=U.get(C.envMap||te.environment,mt),te.envMapRotation=te.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,at===void 0&&(C.addEventListener("dispose",Lt),at=new Map,te.programs=at,te.programVariants=new Map);let Bt=at.get(Ye);if(Bt!==void 0){if(te.currentProgram===Bt&&te.lightsStateVersion===Ke)return ee(C,Oe),Bt}else Oe.uniforms=me.getUniforms(C),z!==null&&C.isNodeMaterial&&z.build(C,re,Oe),C.onBeforeCompile(Oe,D),Bt=me.acquireProgram(Oe,Ye),at.set(Ye,Bt),te.uniforms=Oe.uniforms;let et=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(et.clippingPlanes=ce.uniform),ee(C,Oe),te.needsLights=Is(C),te.lightsStateVersion=Ke,te.needsLights&&(et.ambientLightColor.value=se.state.ambient,et.sunLights.value=se.state.sun,et.sunLightShadows.value=se.state.sunShadow,et.directionalLights.value=se.state.directional,et.directionalLightShadows.value=se.state.directionalShadow,et.spotLights.value=se.state.spot,et.spotLightShadows.value=se.state.spotShadow,et.rectAreaLights.value=se.state.rectArea,et.ltc_1.value=se.state.rectAreaLTC1,et.ltc_2.value=se.state.rectAreaLTC2,et.pointLights.value=se.state.point,et.pointLightShadows.value=se.state.pointShadow,et.hemisphereLights.value=se.state.hemi,et.sunShadowMatrix.value=se.state.sunShadowMatrix,et.sunShadowCascade.value=se.state.sunShadowCascade,et.directionalShadowMatrix.value=se.state.directionalShadowMatrix,et.spotLightMatrix.value=se.state.spotLightMatrix,et.spotLightMap.value=se.state.spotLightMap,et.pointShadowMatrix.value=se.state.pointShadowMatrix),te.numLightProbeGrids=qi(w.state.lightProbeGridArray),te.currentProgram=Bt,te.uniformsList=null,Bt}function Ah(C,q,re,te,se){let ze=dt.get(C),Ke=ze.currentProgram.id+","+te+","+se,Oe=ze.programVariants.get(Ke);return Oe===void 0?(Oe=Si(C,q,re),ze.programVariants.set(Ke,Oe)):(ze.currentProgram=Oe,ze.uniformsList=null,ze.outputColorSpace=te,ze.toneMapping=se),Oe}function pn(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Ro.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function ee(C,q){let re=dt.get(C);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Yi(C,q,re,te,se){q.isScene!==!0&&(q=Dt),_t.resetTextureUnits();let ze=q.fog,Ke=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Oe=ne===null?D.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Wt.workingColorSpace,Ye=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,at=U.get(te.envMap||Ke,Ye),mt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Bt=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),et=!!re.morphAttributes.position,At=!!re.morphAttributes.normal,cn=!!re.morphAttributes.color,nn=ns;te.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(nn=D.toneMapping);let en=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Cn=en!==void 0?en.length:0,Je=dt.get(te),hn=w.state.lights;if(Re===!0&&(Ie===!0||C!==j)){let Jt=C===j&&te.id===$;ce.setState(te,C,Jt)}let Vt=!1,Zi=!1;te.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==hn.state.version||se.isBatchedMesh&&Je.batching===!1||!se.isBatchedMesh&&Je.batching===!0||se.isBatchedMesh&&Je.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Je.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Je.instancing===!1||!se.isInstancedMesh&&Je.instancing===!0||se.isSkinnedMesh&&Je.skinning===!1||!se.isSkinnedMesh&&Je.skinning===!0||se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Je.instancingMorph===!1&&se.morphTexture!==null||Je.envMap!==at||te.fog===!0&&Je.fog!==ze||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ce.numPlanes||Je.numIntersection!==ce.numIntersection)||Je.vertexAlphas!==mt||Je.vertexTangents!==Bt||Je.morphTargets!==et||Je.morphNormals!==At||Je.morphColors!==cn||Je.morphTargetsCount!==Cn||Je.numLightProbeGrids!==qi(w.state.lightProbeGridArray)?Vt=!0:(Je.outputColorSpace!==Oe||Je.toneMapping!==nn)&&(Zi=!0):(Vt=!0,Je.__version=te.version);let bn=Je.currentProgram;(Vt===!0||Zi===!0)&&(bn=Zi===!0?Ah(te,q,se,Oe,nn):Si(te,q,se),z&&te.isNodeMaterial&&z.onUpdateProgram(te,bn,Je));let Fr=!1,Di=!1,bi=!1,qt=bn.getUniforms(),wn=Je.uniforms;if(_e.useProgram(bn.program)&&(Fr=!0,Di=!0,bi=!0),te.id!==$&&($=te.id,Di=!0),Fr||j!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),qt.setValue(Z,"projectionMatrix",C.projectionMatrix),qt.setValue(Z,"viewMatrix",C.matrixWorldInverse);let un=qt.map.cameraPosition;un!==void 0&&un.setValue(Z,ut.setFromMatrixPosition(C.matrixWorld)),Qe.logarithmicDepthBuffer&&qt.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&qt.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,Di=!0,bi=!0)}if(Je.needsLights&&(hn.state.sunShadowMap.length>0&&qt.setValue(Z,"sunShadowMap",hn.state.sunShadowMap,_t),hn.state.directionalShadowMap.length>0&&qt.setValue(Z,"directionalShadowMap",hn.state.directionalShadowMap,_t),hn.state.spotShadowMap.length>0&&qt.setValue(Z,"spotShadowMap",hn.state.spotShadowMap,_t),hn.state.pointShadowMap.length>0&&qt.setValue(Z,"pointShadowMap",hn.state.pointShadowMap,_t)),se.isSkinnedMesh){qt.setOptional(Z,se,"bindMatrix"),qt.setOptional(Z,se,"bindMatrixInverse");let Jt=se.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),qt.setValue(Z,"boneTexture",Jt.boneTexture,_t))}se.isBatchedMesh&&(qt.setOptional(Z,se,"batchingTexture"),qt.setValue(Z,"batchingTexture",se._matricesTexture,_t),qt.setOptional(Z,se,"batchingIdTexture"),qt.setValue(Z,"batchingIdTexture",se._indirectTexture,_t),qt.setOptional(Z,se,"batchingColorTexture"),se._colorsTexture!==null&&qt.setValue(Z,"batchingColorTexture",se._colorsTexture,_t));let li=re.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&G.update(se,re,bn),(Di||Je.receiveShadow!==se.receiveShadow)&&(Je.receiveShadow=se.receiveShadow,qt.setValue(Z,"receiveShadow",se.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Av()),Di){if(qt.setValue(Z,"toneMappingExposure",D.toneMappingExposure),Je.needsLights&&Cs(wn,bi),ze&&te.fog===!0&&De.refreshFogUniforms(wn,ze),De.refreshMaterialUniforms(wn,te,Le,st,w.state.transmissionRenderTarget[C.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Jt=R,un=0;for(let wi of w.state.lightProbeGridArray)wi.texture!==null&&(Jt.textures[un]=wi.texture,Jt.min[un]=wi.boundingBox.min,Jt.max[un]=wi.boundingBox.max,Jt.resolution[un]=wi.resolution,Jt.intensity[un]=wi.intensity,un++);for(let wi in Jt)Jt[wi].length=un;wn.probesSH.value=Jt.textures,wn.probesMin.value=Jt.min,wn.probesMax.value=Jt.max,wn.probesResolution.value=Jt.resolution,wn.probesIntensity.value=Jt.intensity}Ro.upload(Z,pn(Je),wn,_t)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ro.upload(Z,pn(Je),wn,_t),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&qt.setValue(Z,"center",se.center),qt.setValue(Z,"modelViewMatrix",se.modelViewMatrix),qt.setValue(Z,"normalMatrix",se.normalMatrix),qt.setValue(Z,"modelMatrix",se.matrixWorld),te.uniformsGroups!==void 0){let Jt=te.uniformsGroups;for(let un=0,wi=Jt.length;un<wi;un++){let Qa=Jt[un];Ve.update(Qa,bn),Ve.bind(Qa,bn)}}return bn}function Cs(C,q){C.ambientLightColor.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Is(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(C,q,re){let te=dt.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),dt.get(C.texture).__webglTexture=q,dt.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let re=dt.get(C);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,re=0){ne=C,J=q,W=re;let te=null,se=!1,ze=!1;if(C){let Oe=dt.get(C);if(Oe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(Z.FRAMEBUFFER,Oe.__webglFramebuffer),Te.copy(C.viewport),Ge.copy(C.scissor),de=C.scissorTest,_e.viewport(Te),_e.scissor(Ge),_e.setScissorTest(de),$=-1;return}else if(Oe.__webglFramebuffer===void 0)_t.setupRenderTarget(C);else if(Oe.__hasExternalTextures)_t.rebindTextures(C,dt.get(C.texture).__webglTexture,dt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let mt=C.depthTexture;if(Oe.__boundDepthTexture!==mt){if(mt!==null&&dt.has(mt)&&(C.width!==mt.image.width||C.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ze=!0);let at=dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(at[q])?te=at[q][re]:te=at[q],se=!0):C.samples>0&&_t.useMultisampledRTT(C)===!1?te=dt.get(C).__webglMultisampledFramebuffer:Array.isArray(at)?te=at[re]:te=at,Te.copy(C.viewport),Ge.copy(C.scissor),de=C.scissorTest}else Te.copy(ht).multiplyScalar(Le).round(),Ge.copy(Mt).multiplyScalar(Le).round(),de=wt;if(re!==0&&(te=N),_e.bindFramebuffer(Z.FRAMEBUFFER,te)&&_e.drawBuffers(C,te),_e.viewport(Te),_e.scissor(Ge),_e.setScissorTest(de),se){let Oe=dt.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Oe.__webglTexture,re)}else if(ze){let Oe=q;for(let Ye=0;Ye<C.textures.length;Ye++){let at=dt.get(C.textures[Ye]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ye,at.__webglTexture,re,Oe)}}else if(C!==null&&re!==0){let Oe=dt.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Oe.__webglTexture,re)}$=-1};function hs(C){let q=dt.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=Qe.textureFormatReadable(C.format),q.__typeReadable=Qe.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,re,te,se,ze,Ke,Oe=0){if(!(C&&C.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let at=_e.getBoundFramebuffer(Z.READ_FRAMEBUFFER);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye);try{let mt=C.textures[Oe],Bt=mt.format,et=mt.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Oe);let At=hs(mt);if(At.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-te&&re>=0&&re<=C.height-se&&Z.readPixels(q,re,te,se,Ee.convert(Bt),Ee.convert(et),ze)}finally{_e.bindFramebuffer(Z.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(C,q,re,te,se,ze,Ke,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(q>=0&&q<=C.width-te&&re>=0&&re<=C.height-se){let at=_e.getBoundFramebuffer(Z.READ_FRAMEBUFFER);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye);let mt=C.textures[Oe],Bt=mt.format,et=mt.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Oe);let At=hs(mt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,cn),Z.bufferData(Z.PIXEL_PACK_BUFFER,ze.byteLength,Z.STREAM_READ),Z.readPixels(q,re,te,se,Ee.convert(Bt),Ee.convert(et),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(Z.READ_FRAMEBUFFER,at);let nn=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await S0(Z,nn,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,cn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ze),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(cn),Z.deleteSync(nn),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,re=0){let te=Math.pow(2,-re),se=Math.floor(C.image.width*te),ze=Math.floor(C.image.height*te),Ke=q!==null?q.x:0,Oe=q!==null?q.y:0;_t.setTexture2D(C,0),_e.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,Ke,Oe,se,ze),_e.unbindTexture()},this.copyTextureToTexture=function(C,q,re=null,te=null,se=0,ze=0){let Ke,Oe,Ye,at,mt,Bt,et,At,cn,nn=C.isCompressedTexture?C.mipmaps[ze]:C.image;if(re!==null)Ke=re.max.x-re.min.x,Oe=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,at=re.min.x,mt=re.min.y,Bt=re.isBox3?re.min.z:0;else{let qt=Math.pow(2,-se);Ke=Math.floor(C.width*qt),Oe=Math.floor(C.height*qt),C.isDataArrayTexture?Ye=nn.depth:C.isData3DTexture?Ye=Math.floor(nn.depth*qt):Ye=1,at=0,mt=0,Bt=0}te!==null?(et=te.x,At=te.y,cn=te.z):(et=0,At=0,cn=0);let en=Ee.convert(q.format),Cn=Ee.convert(q.type),Je;q.isData3DTexture?(_t.setTexture3D(q,0),Je=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(_t.setTexture2DArray(q,0),Je=Z.TEXTURE_2D_ARRAY):(_t.setTexture2D(q,0),Je=Z.TEXTURE_2D),_e.activeTexture(Z.TEXTURE0),_e.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),_e.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_e.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);let hn=_e.getParameter(Z.UNPACK_ROW_LENGTH),Vt=_e.getParameter(Z.UNPACK_IMAGE_HEIGHT),Zi=_e.getParameter(Z.UNPACK_SKIP_PIXELS),bn=_e.getParameter(Z.UNPACK_SKIP_ROWS),Fr=_e.getParameter(Z.UNPACK_SKIP_IMAGES);_e.pixelStorei(Z.UNPACK_ROW_LENGTH,nn.width),_e.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,nn.height),_e.pixelStorei(Z.UNPACK_SKIP_PIXELS,at),_e.pixelStorei(Z.UNPACK_SKIP_ROWS,mt),_e.pixelStorei(Z.UNPACK_SKIP_IMAGES,Bt);let Di=C.isDataArrayTexture||C.isData3DTexture,bi=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let qt=dt.get(C),wn=dt.get(q),li=dt.get(qt.__renderTarget),Jt=dt.get(wn.__renderTarget);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,li.__webglFramebuffer),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let un=0;un<Ye;un++)Di&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dt.get(C).__webglTexture,se,Bt+un),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dt.get(q).__webglTexture,ze,cn+un)),Z.blitFramebuffer(at,mt,at+Ke,mt+Oe,et,At,et+Ke,At+Oe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||dt.has(C)){let qt=dt.get(C),wn=dt.get(q);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,H),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,V);for(let li=0;li<Ye;li++)Di?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,qt.__webglTexture,se,Bt+li):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,qt.__webglTexture,se),bi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,wn.__webglTexture,ze,cn+li):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,wn.__webglTexture,ze),se!==0?Z.blitFramebuffer(at,mt,at+Ke,mt+Oe,et,At,et+Ke,At+Oe,Z.COLOR_BUFFER_BIT,Z.NEAREST):bi?Z.copyTexSubImage3D(Je,ze,et,At,cn+li,at,mt,Ke,Oe):Z.copyTexSubImage2D(Je,ze,et,At,at,mt,Ke,Oe);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else bi?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Je,ze,et,At,cn,Ke,Oe,Ye,en,Cn,nn.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(Je,ze,et,At,cn,nn.width,nn.height,Ye,en,nn.data):Z.texSubImage3D(Je,ze,et,At,cn,Ke,Oe,Ye,en,Cn,nn):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ze,et,At,Ke,Oe,en,Cn,nn.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ze,et,At,nn.width,nn.height,en,nn.data):Z.texSubImage2D(Z.TEXTURE_2D,ze,et,At,Ke,Oe,en,Cn,nn);_e.pixelStorei(Z.UNPACK_ROW_LENGTH,hn),_e.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Vt),_e.pixelStorei(Z.UNPACK_SKIP_PIXELS,Zi),_e.pixelStorei(Z.UNPACK_SKIP_ROWS,bn),_e.pixelStorei(Z.UNPACK_SKIP_IMAGES,Fr),ze===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Z.generateMipmap(Je),_e.unbindTexture()},this.initRenderTarget=function(C){dt.get(C).__webglFramebuffer===void 0&&_t.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_t.setTextureCube(C,0):C.isData3DTexture?_t.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_t.setTexture2DArray(C,0):_t.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){J=0,W=0,ne=null,_e.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};function Ya(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _n;l.morphTargetsRelative=a;let c=0;for(let d=0;d<i.length;++d){let h=i[d],p=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(t){let d=0,h=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let x=0;x<g.count;++x)h.push(g.getX(x)+d);d+=i[p].attributes.position.count}l.setIndex(h)}for(let d in r){let h=dp(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in o){let h=o[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let p=0;p<h;++p){let g=[];for(let b=0;b<o[d].length;++b)g.push(o[d][b][p]);let x=dp(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function dp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=d.isInterleavedBufferAttribute?ei:d.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new Pn(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let h=l/t;for(let p=0,g=d.count;p<g;p++)for(let x=0;x<t;x++){let b=d.getComponent(p,x);a.setComponent(p+h,x,b)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var Rv=new Float64Array(1),jS=new Int32Array(Rv.buffer);var ue={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},Tt=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function Cv(i,e={}){return new En({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function He(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){let[d,h,p]=[o.getX(c),o.getY(c),o.getZ(c)].map(g=>Math.round(g*1e3)/1e3);o.setXYZ(c,d+(Tt(d,h,p,1)-.5)*t,h+(Tt(d,h,p,2)-.5)*t,p+(Tt(d,h,p,3)-.5)*t)}for(let c=0;c<o.count;c+=3){let d=1-Tt(o.getX(c),o.getY(c+1),o.getZ(c+2),4)*n;for(let h=0;h<9;h++)a[c*3+h]=d}r.setAttribute("color",new Pn(a,3)),r.computeVertexNormals();let l=new Ct(r,Cv(e,s));return l.castShadow=l.receiveShadow=!0,l}var P=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),ye=(i,e,t,n,s={})=>He(new fn(1,s.detail??2).scale(i,e,t),n,s),Ir=(i,e,t=11,n={})=>He(new fi(i.map(([s,r])=>new Me(s,r)),t),e,n),xn=(i,e,t,n,s)=>He(new Gs(i,e,t),n,s),Ne=(i,e,t,n,s)=>He(new ui(i,e,t),n,{jitter:.01,...s}),Rt=(i,e,t,n,s=6)=>{let[r,o]=[new Y(...i),new Y(...e)],a=He(new ot(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new Y(0,1,0),o.sub(r).normalize()),a};function rn(i,e,t=.18){return new Ct(new pi(i,24,16),new En({color:e,roughness:t}))}function oi(i,e,t){i.updateMatrixWorld(!0);let n=new Mr(new Y(e,t,9),new Y(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var bs=null,gd=(i=0)=>bs?.act==="walk"?Math.sin((bs.t+i)*Math.PI*2):0;function Mh(i=1){let e=new Ut;return e.add(P(ye(.13,.17,.09,ue.red,{detail:1}),0,.03,.15),P(ye(.15,.22,.1,ue.red,{detail:1}),0,.09,0),P(ye(.12,.16,.09,ue.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function Cr(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let h of[-n,n]){let p=oi(e,h,t),g=P(new Ut,h,t,p);if(g.userData={part:"eye"},o){let x=rn(o,16777215,.35);x.scale.z=.5,g.add(x,P(rn(o*.62,ue.ink),h*-.06,0,o*.24),P(rn(o*.2,16777215),h*-.06-o*.2,o*.24,o*.8))}else{let x=rn(s,ue.ink);x.scale.set(.9,1.15,.6),g.add(x,P(rn(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(g),i.add(P(ye(.09*r,.05*r,.03,16757665,{detail:1}),h*1.45,t-.17*r,oi(e,h*1.45,t-.17*r)))}let l=t-.13*r,c=oi(e,0,l),d=xn(.13*r,.3*r,4,ue.beak,{jitter:0});d.scale.y=1,d.scale.x=1.15,i.add(P(d,0,l,c+.09*r,Math.PI/2,0,0)),a&&i.add(P(ye(.065*r,.12*r,.05*r,ue.red,{detail:1}),0,l-.17*r,c+.05*r))}function Tn(i,e,t=0){let n=new Ut,s=-e;n.add(Rt([0,0,0],[0,s+.06,0],.045,ue.leg));for(let o of[-.6,0,.6])n.add(Rt([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,ue.leg,5));n.add(Rt([0,s+.05,0],[0,s+.035,-.13],.035,ue.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1,top:e},P(n,i,e+Math.max(0,gd(r+.25))*.13,t,-gd(r)*.75)}function Pi(i,e,t,n,{s=1,lift:r=0,color:o=ue.feather}={}){let a=new Ut;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,c,d],h)=>{a.add(P(ye(.09,d,.16,o,{detail:1}),.02*h,c-.12,l,.35+h*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},P(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(gd())*.35+(bs?.act==="happy"?.5+bs.t*.7:0)))}function Js(i,e,t,n=ue.black,s=1){let r=new Ut;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=ye(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},P(r,i,e,t,-.75,0,0)}var $s="",Po=i=>{$s=gp[i]?i:""},gp={none:()=>new Ut,party(){let i=new Ut;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(P(He(new ot(t((e+1)/5)+.001,t(e/5),.19,9),e%2?ue.gold:ue.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(P(ye(.12,.12,.12,ue.red,{detail:1}),0,.98,0)),i},santa(){let i=new Ut;return i.add(P(He(new Bn(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),js([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],ue.red,.02,10)),i.add(ti([.08,.52,0],[.5,.48,.05],.2,.13,ue.red),ti([.48,.5,.05],[.72,.16,.1],.14,.07,ue.red),P(ye(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new Ut,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(js([[.44,-.04],[.46,.24],[.4,.3]],ue.red,0,12),js([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(P(He(new Bn(t,.045,6,14),ue.gold,e),0,n,0,Math.PI/2));i.add(P(ye(.2,.09,.08,ue.gold,e),0,.12,.46),P(ye(.09,.1,.08,16767336,e),0,.19,.46),P(ye(.075,.075,.06,ue.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(Rt([t*.4,.2,-.08],[t*.68,.24,-.08],.035,ue.gold),P(ye(.3,.13,.04,ue.gold,e),t*.86,.27,-.08,0,0,t*.12),P(ye(.23,.085,.05,ue.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function os(i,e,t,n,s,r,o=0){if(!$s)return P(Mh(i),e,t,n,o);let a=gp[$s]();return a.scale.setScalar(r),P(a,e,s,n,o-.06)}function xp(){let i=new Ut;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=He(new ot(.84,.6,1.08,1,1,!0,t,n),e%2?ue.red:16777215,{jitter:0,extra:{side:Kt}});i.add(P(s,0,.56,0))}return i.add(P(He(new Bn(.85,.065,6,14),ue.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(P(He(new ot(.33,.33,.05,12),ue.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),P(Ks(.21,ue.red),0,.575,.8,-.2)),i}function fp(i,e,t,n=1){let s=oi(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=He(new ot(.2*n,.17*n,.07*n,7),ue.ink,{jitter:0,extra:{roughness:.15}});i.add(P(o,r,t,s,Math.PI/2,0,0)),i.add(P(Ne(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(Rt([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,ue.ink))}i.add(P(Ne(.16*n,.05*n,.05*n,ue.ink),0,t+.05*n,s))}function pp(i,e,t,n,s){let r=new Ut;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},P(r,t,n,s)}var Lo={egg(){let i=new Ut,e=new Ut,t=P(ye(.56,.68,.54,ue.yellow),0,.86,0);if(e.add(t),$s)e.add(os(.72,0,1.53,0,1.31,.98));else{let o=new fi([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,c])=>new Me(l,c)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(P(He(o,ue.shell,{jitter:.015,extra:{side:Kt}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new fi(n.map(([o,a])=>new Me(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(He(s,ue.shell,{jitter:.015,extra:{side:Kt}})),Cr(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([c,d])=>[c,d,oi(i,c,d)+.004];return i.add(Rt(l(o),l(a),.013,12163704,4)),a}),i.add(pp("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new Ut,e=new Ut,t=P(ye(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),$s)e.add(os(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(Rt([n*.08,1.74,.06],[n*.2,1.93,.04],.02,ue.hair,4),Rt([n*.2,1.93,.04],[n*.48,2.05,.08],.015,ue.hair,4));return fp(e,t,1.42,.84),e.add(P(xn(.1,.22,4,ue.beak,{jitter:0}),0,1.25,oi(t,0,1.25)+.07,Math.PI/2)),i.add(P(ye(.5,.46,.5,ue.yellow),0,.78,0),pp("neck",e,0,1.05,.05)),i.add(Pi(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Pi(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(Js(0,.92,-.4,16172087,.34),Tn(-.17,.42),Tn(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new Ut,e=P(ye(.46,.42,.42,ue.yellow),0,1.75,0);return i.add(e,js([[.15,0],[.11,.25],[.11,.5],[.16,.72]],ue.yellow,.86,8)),i.add(P(ye(.48,.34,.44,ue.yellow),0,.72,0),os(.72,0,2.17,0,1.97,.93)),i.add(Pi(-1,.46,.86,0,{s:.68,color:ue.yellow,lift:.18}),Pi(1,.46,.86,0,{s:.68,color:ue.yellow,lift:.18}),Tn(-.18,.5),Tn(.18,.5)),Cr(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(Js(0,.84,-.36,ue.yellow,.42)),i},cool(){let i=new Ut,e=js([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],ue.coat,.48,12);if(i.add(e,Js(0,.95,-.5,ue.feather,.45),Tn(-.22,.52),Tn(.22,.52)),$s)i.add(os(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(P(xn(.17,s,4,ue.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));fp(i,e,1.66,.98),i.add(P(xn(.12,.26,4,ue.beak,{jitter:0}),0,1.44,oi(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new Ut,s=(r,o,a,l)=>{let c=ti(r,o,a,a*.75,l);return c.scale.z=.6,c};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,ue.feather),P(ye(.13,.13,.1,ue.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,ue.feather));for(let r of[-.05,.03,.1])n.add(Rt([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,ue.feather,5));n.userData={part:"wing",side:t},i.add(P(n,t*.47,1.3,0))}return i},puff(){let i=new Ut,e=P(ye(.98,.76,.8,ue.coat),0,1.13,0);return i.add(e,os(.95,0,1.92,0,1.76,1.15),Pi(-1,.93,1.2,0,{s:.95,lift:.12}),Pi(1,.93,1.2,0,{s:.95,lift:.12})),i.add(Js(.2,1.5,-.62,ue.coat,.8),Tn(-.3,.5),Tn(.3,.5)),Cr(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new Ut,e=js([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],ue.coat,.44,12);return i.add(e,os(.95,0,2.58,0,2.31,.76),Pi(-1,.62,1.12,0),Pi(1,.62,1.12,0),Js(.12,1.16,-.52,ue.black,1.05),Tn(-.24,.55),Tn(.24,.55)),Cr(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new Ut,e=new Ut,t=P(ye(.56,.52,.86,ue.coat),0,1.1,-.1),n=Ir([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],ue.coat,10);P(n,0,1.18,.38,.38),e.add(t,n,os(.95,0,2.42,.86,2.3,.68,.3),Pi(-1,.52,1.36,.05,{s:1.1,lift:.3}),Pi(1,.52,1.36,.05,{s:1.1,lift:.3}),Js(0,1.35,-.84,ue.black,1.1));for(let s of[-.24,.24]){let r=rn(.15,16777215,.35);e.add(P(r,s,2.12,.92)),e.add(P(rn(.09,ue.ink),s*1.32,2.13,.99),P(rn(.028,16777215),s*1.55,2.17,1.04))}if(e.add(P(xn(.14,.38,4,ue.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),P(xn(.11,.27,4,ue.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),P(ye(.08,.17,.07,ue.red,{detail:1}),0,1.68,1.02)),bs)e.add(Tn(-.22,.78,0),Tn(.22,.78,0));else{e.add(Rt([-.2,.72,.05],[-.2,.42,.32],.05,ue.leg),Rt([-.2,.42,.32],[-.2,.07,.2],.045,ue.leg));for(let s of[-.5,0,.5])e.add(Rt([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,ue.leg,5));e.add(Rt([.2,.75,-.2],[.2,.5,-.62],.05,ue.leg),Rt([.2,.5,-.62],[.2,.62,-1.05],.045,ue.leg));for(let s of[-.5,0,.5])e.add(Rt([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,ue.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new Ut,e=new Ut,t=js([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],ue.coat,.44,12);e.add(t,os(1,0,2.27,0,2.04,.84),Js(0,1,-.5,ue.feather,.9),Tn(-.22,.52),Tn(.22,.52)),Cr(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=oi(t,0,1.66);e.add(P(xn(.14,.32,4,ue.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),P(xn(.11,.24,4,ue.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),P(ye(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(P(ye(.06,.14,.06,ue.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new Ut;r.add(P(ye(.12,.42,.1,ue.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(P(ye(.1,l,.045,o%2?ue.feather:ue.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(P(r,s*.42,1.36,0,0,0,s*(bs?.2:1.72)))}return bs||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),bs&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=mp(1);return Cr(i,i.userData.body,1.62,{gap:.21}),i.add(os(1,0,2.1,0,1.93,.96),Js(-.1,1.05,-.72,ue.coat,.95)),i},king(){let i=mp(1.12);if(Cr(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1}),$s!=="none"){let e=new fi([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new Me(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(He(e,ue.red,{jitter:.03,extra:{side:Kt}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(P(ye(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}i.add(P(He(new Bn(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2))}if(i.userData.turn=-.3,$s)return i.add(os(1,0,2.3,0,2.16,1.06)),i;i.add(P(He(new ot(.47,.45,.17,12,1,!0),ue.gold,{jitter:0,extra:{side:Kt,metalness:.25,roughness:.4}}),0,2.2,0));for(let e=0;e<9;e++){let t=e/9*Math.PI*2;i.add(P(xn(.17,.62,4,ue.black,{jitter:.02}),Math.sin(t)*.4,2.55,Math.cos(t)*.4,Math.cos(t)*.24,0,-Math.sin(t)*.24))}return[ue.red,ue.blue,ue.green,ue.blue,ue.red].forEach((e,t)=>{let n=(t-2)*.52;i.add(P(ye(.06,.06,.04,e,{detail:1,extra:{roughness:.2}}),Math.sin(n)*.47,2.2,Math.cos(n)*.47))}),i}};function js(i,e,t,n){return P(Ir(i,e,n),0,t,0)}function ti(i,e,t,n,s){let[r,o]=[new Y(...i),new Y(...e)],a=He(new ot(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new Y(0,1,0),o.sub(r).normalize()),a}function Ks(i,e){let t=new Ci;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return He(new Hi(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function mp(i){let e=new Ut,t=js([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),ue.coat,.3,13);return e.add(t,Pi(-1,.8*i,.98*i,.12,{s:i}),Pi(1,.8*i,.98*i,.12,{s:i}),Tn(-.3*i,.42),Tn(.3*i,.42)),e.userData.body=t,e}function yp(){let i=new Ut,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(P(Ne(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(P(Ne(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(P(Ne(.18,2.6,.18,t),n,1.36,.62),P(Ne(.14,.14,1.2,t),n,2.6,0));return i.add(P(Ne(2.7,.1,1.2,e),0,2.72,.05)),i.add(P(Ne(.3,.3,.12,ue.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),P(Ne(.07,.12,.02,ue.ink),0,1.28,.79)),i.userData.turn=0,i}function _p(){let i=new Ut,e=(t,n)=>ye(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===ue.gold?{metalness:.3,roughness:.35}:{}});i.add(P(e(1,ue.gold),0,.86,0),P(Ks(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=Tt(t,1,2)*Math.PI*2,s=.12+Tt(t,5,2)*.42,r=.62+s*.42+(Tt(t,2,8)-.5)*.12,o=n+.55+Tt(t,3,3)*.35;i.add(Rt([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(Tt(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(P(Ir([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var xd=i=>{bs=i};var yn=()=>new Ut,sn=Math.PI,lt=(i=.38,e=.25)=>({jitter:0,tint:.06,extra:{roughness:i,metalness:e}}),Sh={side:Kt},Fo=i=>(i.userData.keep=!0,i.castShadow=!1,i),Pr=i=>({jitter:0,tint:0,extra:{emissive:i,emissiveIntensity:.55,roughness:.25}}),Uo=(i,e,t,n=lt(),s=14)=>He(new fi(i.map(([r,o])=>new Me(r,o)),s,e,sn*2-e*2),t,{...n,extra:{...n.extra,...Sh}}),Do=(i,e,t=lt(),n=14)=>Uo(i,0,e,t,n),Iv=(i,e,t,n=lt())=>{let s=He(new Bn(i,e,6,16),t,n);return s.rotation.x=sn/2,s},_d=(i,e,t,n=lt())=>{let s=new Ci(i.map(([r,o])=>new Me(r,o)));return He(new Hi(s,{depth:e,bevelEnabled:!1}),t,n)},Qs={robot(){let i=yn(),e=16184570;i.add(Uo([[.6,1.2],[.62,1.5],[.6,1.74]],.92,e),Do([[.61,1.74],[.6,1.9],[.5,2.12],[.3,2.26],[0,2.3]],e)),i.add(P(Ne(.2,.42,.62,e,lt()),0,2.2,.05),P(Ne(.12,.15,.1,3654832,Pr(2067068)),0,2.24,.38));for(let t of[-1,1])i.add(P(_d([[0,0],[.09,.14],[.78,.66],[.2,.02]].map(([n,s])=>[n*t,s]),.05,ue.gold,lt(.3,.35)),0,1.93,.56,-.1)),i.add(P(Ne(.16,.42,.34,14277608,lt()),t*.62,1.56,.02),P(Ne(.06,.24,.2,4026326,lt()),t*.71,1.56,.02)),i.add(P(Ne(.18,.13,.12,e,lt()),t*.4,1.27,.48,0,t*.62));return i.add(P(Ne(.2,.16,.12,14697786,lt()),0,1.93,.6),P(Ne(.3,.15,.14,14697786,lt()),0,1.2,.6)),i},titan(){let i=yn(),e=3888504,t=2767960;i.add(Uo([[.66,1.16],[.68,1.46]],.6,e,lt(),10),Do([[.67,1.44],[.67,1.86],[.52,2.1],[.26,2.2],[0,2.2]],e,lt(),10));let n=Fo(He(new ot(.69,.69,.2,14,1,!0,-.85,1.7),16756782,{...Pr(16747008),extra:{emissive:16747008,emissiveIntensity:.7,...Sh}}));i.add(P(n,0,1.68,.02)),i.add(P(Ne(.24,.5,.5,t,lt()),0,2.12,-.04),P(Ne(.9,.09,.16,t,lt()),0,1.86,.6),P(Ne(.62,.09,.14,t,lt()),0,1.51,.63));for(let s of[-1,1])i.add(P(He(new ot(.2,.2,.2,8),14066234,lt()),s*.72,1.62,0,0,0,sn/2),P(Ne(.12,.62,.3,t,lt()),s*.62,2.06,-.16,-.2,0,-s*.18),Rt([s*.62,2.3,-.2],[s*.7,2.62,-.28],.03,14066234));return i},diamond(){let i=yn(),e=5234902,t=3127732,n=10286574,s=.6,r=.3;for(let o=-2;o<2;o++)for(let a=-2;a<2;a++)i.add(P(Ne(r,.22,r,[e,n,e,t][(o*3+a*5+40)%4],lt(.2,.1)),(o+.5)*r,2.08,(a+.5)*r));for(let o=0;o<3;o++)for(let a=-2;a<2;a++){let l=(a+.5)*r,c=1.83-o*r,d=h=>[e,t,e,n][(a+o*3+h+40)%4];i.add(P(Ne(.12,r,r,d(0),lt(.2,.1)),-s,c,l),P(Ne(.12,r,r,d(1),lt(.2,.1)),s,c,l),P(Ne(r,r,.12,d(2),lt(.2,.1)),l,c,-s)),(o===0||a===-2||a===1)&&i.add(P(Ne(o&&Math.abs(l)>.3?.18:r,r,.12,d(3),lt(.2,.1)),o?Math.sign(l)*.51:l,c,s))}return i},hunter(){let i=yn(),e=15695658;i.add(Uo([[.62,1.18],[.66,1.5],[.64,1.72]],.8,e),Do([[.65,1.7],[.62,1.92],[.46,2.16],[.22,2.27],[0,2.28]],e));let t=Fo(new Ct(new pi(.665,16,8,sn/2-.82,1.64,sn/2-.36,.42),new En({color:6090890,emissive:2076245,emissiveIntensity:.4,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1,side:Kt})));i.add(P(t,0,1.6,.03));for(let n of[-1,1])i.add(P(He(new ot(.19,.23,.18,8),13122094,lt()),n*.68,1.6,0,0,0,sn/2),P(xn(.09,.46,4,16765272,lt()),n*.72,1.98,-.06,-.2,0,-n*.2));return i.add(P(Ne(.13,.1,.5,13122094,lt()),0,2.28,0)),i},kaiju(){let i=yn(),e=5008222,t={jitter:.035,tint:.12};i.add(Uo([[.5,1.12],[.6,1.3],[.62,1.62],[.58,1.86]],.85,e,t),Do([[.6,1.84],[.56,2],[.4,2.2],[0,2.32]],e,t)),i.add(P(ye(.36,.13,.26,6127472,t),0,2,.5,.12));for(let n of[-.27,-.09,.09,.27])i.add(P(xn(.05,.14,4,16777215,{jitter:0}),n,1.86,.66-Math.abs(n)*.35,sn));for(let n of[-1,1])i.add(P(rn(.1,16769658),n*.27,2.16,.42),P(rn(.05,ue.ink),n*.28,2.17,.5));return[[2.42,-.16,.24],[2.22,-.48,.3],[1.9,-.66,.34]].forEach(([n,s,r])=>i.add(P(_d([[-r,0],[-r*.5,r*.9],[0,r*.55],[r*.15,r*1.5],[r*.5,r*.6],[r,r*.5],[r*.9,0]],.06,5951999,Pr(1806304)),.03,n-.1,s,0,sn/2,0))),i},afro(){let i=yn();for(let[e,t,n,s]of[[0,2.24,-.08,.5],[-.4,2.12,-.06,.38],[.4,2.12,-.06,.38],[-.5,1.8,-.18,.3],[.5,1.8,-.18,.3],[0,2,-.42,.44],[-.22,2.42,.02,.32],[.24,2.42,0,.32],[0,2.14,.26,.3]])i.add(P(ye(s,s*.92,s,5913390,{detail:1,jitter:.09,tint:.2}),e,t,n));return i.add(P(He(new Bn(.5,.055,6,16),14697786,{jitter:0}),0,1.92,.03,sn/2+.12)),i},quiff(){let i=yn(),e=3352636,t={jitter:.03,tint:.2,detail:1};i.add(Do([[.51,1.74],[.53,1.9],[.42,2.1],[0,2.18]],e,{jitter:.02,tint:.18,extra:{}}),P(ye(.42,.24,.5,e,t),0,2.2,.22,-.35),P(ye(.34,.26,.3,4535889,t),0,2.38,.5,-.2),P(ye(.2,.16,.18,5917290,t),.04,2.36,.7));for(let n of[-1,1])i.add(P(Ne(.07,.34,.16,e),n*.49,1.6,.12));return i},star(){let i=yn();return i.add(Do([[.52,1.82],[.56,2],[.48,2.2],[.26,2.32],[0,2.35]],14826292,{jitter:.015,tint:.08,extra:{}}),P(ye(.4,.045,.3,12922666,{jitter:.01}),0,1.87,.6,.14),P(He(new ot(.2,.2,.05,12),16777215,{jitter:0}),0,2.08,.51,sn/2-.25),P(Ks(.16,ue.gold),0,2.075,.53,-.25)),i}},Pv=i=>{let e=yn(),t=.5,n=i==="gold"?7024522:ue.ink,s=i==="gold"?ue.gold:ue.ink;for(let r of[-1,1])i==="gold"&&e.add(P(He(new ot(.21,.21,.06,10),s,lt(.3,.35)),r*.22,1.63,t,sn/2)),e.add(P(i==="gold"?He(new ot(.165,.165,.08,10),n,{jitter:0,extra:{roughness:.1}}):_d([[-.21,.12],[.21,.12],[.18,-.08],[.08,-.14],[-.1,-.14],[-.2,-.05]].map(([o,a])=>[o*r,a]),.07,n,{jitter:0,extra:{roughness:.12}}),r*.22,1.63,t-(i==="gold"?0:.03),i==="gold"?sn/2:0)),e.add(P(Ne(.1,.028,.012,12576511),r*.22-.05,1.69,t+.055,0,0,.6),Rt([r*.41,1.67,t-.03],[r*.5,1.68,0],.025,s));return e.add(P(Ne(.12,.045,.05,s),0,1.68,t)),e},as=(i,e)=>oi(i.body,0,i.y(e)),vp=(i,e,t,n)=>{let s=as(i,e);return P(He(new ot(s+.03,s+.035,t*i.k,18,1,!0),n,{...lt(.5,.1),extra:{roughness:.5,metalness:.1,...Sh}}),0,i.y(e),0)},ws={chain(i,e){let t=as(e,1.28);for(let r=2;r<17;r++){let o=(r/18-.5)*3.4,a=Math.sin(o)*t*.98,l=e.y(1.28-Math.cos(o)*.17),c=Math.max(-.1,oi(e.body,a,l))+.035;i.add(P(ye(.05,.05,.05,ue.gold,{detail:1,...lt(.3,.4)}),a,l,c))}let n=as(e,.98)+.05,s=yn();s.add(P(He(new ot(.17,.17,.06,12),ue.gold,lt(.3,.4)),0,0,0,sn/2),P(He(new Bn(.08,.026,6,10,sn*1.45),9657344,{jitter:0}),0,0,.045,0,0,sn*.28)),s.scale.setScalar(Math.min(1,e.k*1.2)),i.add(P(s,0,e.y(.98),n,-.35))},belt(i,e,t=4861726){i.add(vp(e,.74,.17,t));let n=yn();n.add(Ne(.32,.25,.07,ue.gold,lt(.3,.4)),P(Ks(.09,14697786),0,0,.03)),n.scale.setScalar(Math.min(1,e.k*1.2)),i.add(P(n,0,e.y(.74),as(e,.74)+.05))},cape(i,e,t,n){let s=as(e,1.36),r=Math.max(as(e,.78),s),o=.22,a=e.y(1.4),l=new fi([[s+.03,0],[(s+r)/2+.1,(o-a)*.24],[r+.12,(o-a)*.6],[r+.26,o-a]].map(([d,h])=>new Me(d,h)),14,sn*.36,sn*1.28),c=yn();c.add(He(l,t,{jitter:.035,tint:.14,extra:Sh})),c.userData={part:"tail"},i.add(P(c,0,a,0));for(let d of[-1,1])i.add(P(ye(.09,.09,.07,n,lt(.3,.4)),d*s*.72,e.y(1.32),oi(e.body,d*s*.72,e.y(1.32))+.03))},chest(i,e,t,n,s,r){i.add(Uo([.8,1.02,1.24].map(l=>[as(e,l)+.05,e.y(l)]),0,t,lt(),14),vp(e,.66,.16,n));let o=-.35,a=yn();if(r)a.add(P(He(new ot(.15,.17,.08,8),n,lt()),0,0,0,sn/2),P(Fo(He(new ot(.1,.1,.1,8),s,Pr(s))),0,0,.02,sn/2));else for(let l of[-1,1])a.add(P(Ne(.26,.13,.08,s,lt()),l*.24,.05,-.03,0,l*.25));a.scale.setScalar(Math.min(1,e.k*1.15)),i.add(P(a,0,e.y(.98),as(e,.98)+.08,o));for(let l of[-1,1]){let c=yn();c.add(ye(.27,.2,.27,t,lt()),P(Ne(.2,.05,.3,s,lt()),l*.04,.18,0,0,0,-l*.4)),c.scale.setScalar(e.k*.95),i.add(P(c,l*(as(e,1.24)+.2*e.k),e.y(1.24),0))}},blocks(i,e){let t=[5234902,3127732,5234902,10286574],n=.27*e.k;for(let s=0;s<3;s++){let r=e.y(1.08)-s*n,o=Math.max(oi(e.body,0,r-n/2),oi(e.body,0,r+n/2))+.02,a=Math.round(o*sn*2/n);for(let l=0;l<a;l++){let c=l/a*sn*2;s===0&&Math.abs(Math.sin(c))>.86||i.add(P(Ne(n*1.08,n,.12,t[(l*3+s)%4],lt(.2,.1)),Math.sin(c)*o,r,Math.cos(c)*o,0,c))}}for(let s of[-1,1])i.add(P(Ne(.36*e.k,.2*e.k,.42*e.k,5234902,lt(.2,.1)),s*(as(e,1.24)+.18*e.k),e.y(1.26),0,0,0,-s*.2))}},yd=(i,e=16777215,t=16777215,n=.2)=>{let s=yn();return s.add(P(Ne(.3,.07,.48,e),0,.04,.06),P(ye(.16,.12,.25,i,{detail:1,jitter:.01}),0,.13,.1),P(He(new ot(.12,.14,n,8),i,{jitter:0}),0,.14+n/2,-.06),P(Ne(.31,.04,.1,t),0,.17,.08)),s},Za=(i,e)=>{let t=yn();return t.add(P(Ne(.34,.3,.38,i,lt()),0,.17,0),P(Ne(.42,.12,.6,e,lt()),0,.06,.07)),t},No={robot(){let i=yn();i.add(P(He(new ot(.06,.07,.42,8),15329780,lt()),0,0,0),P(He(new ot(.095,.075,.1,8),4026326,lt()),0,.23,0)),i.add(P(Fo(He(new yo(.055,1.35,3,8),16777215,Pr(16757724))),0,1,0));for(let[e,t]of[[.1,.5],[.16,.2]])i.add(P(Fo(new Ct(new yo(e,1.35,4,12),new vn({color:16736180,transparent:!0,opacity:t,depthWrite:!1}))),0,1,0));return i},titan(){let i=yn(),e=12174550;i.add(P(He(new ot(.07,.07,.4,8),1911621,lt()),0,0,0),P(Ne(.46,.12,.2,14066234,lt()),0,.23,0));for(let t=0;t<6;t++){let n=.42+t*.235,s=.3-t*.022;i.add(P(Ne(s,.2,.09,t%2?e:14673649,lt(.25,.4)),0,n,0),P(Ne(.07,.07,.11,16751150,Pr(16747008)),0,n+.115,0));for(let r of[-1,1])i.add(P(xn(.06,.12,4,e,lt()),r*(s/2+.03),n,0,0,0,-r*sn/2))}return i.add(P(xn(.13,.26,4,14673649,lt(.25,.4)),0,1.9,0,0,sn/4)),i},diamond(){let i=yn(),e=.125,t=(n,s,r)=>i.add(P(Ne(e,e,e,r,lt(.2,.1)),(n-s)*e*.7071,(n+s)*e*.7071,0,0,0,sn/4));[[-1,-1],[0,0],[1,1]].forEach(([n,s])=>t(n,s,8015142)),[[2,2],[3,1],[1,3],[4,1],[1,4],[3,2],[2,3]].forEach(([n,s])=>t(n,s,1937298));for(let n=3;n<11;n++)t(n,n,11860980),t(n+1,n,5234902),t(n,n+1,5234902);return t(11,11,14221307),i},hunter(){let i=yn();i.add(P(Fo(He(new ot(.2,.17,.5,10),5937758,lt()),0,0,0),P(He(new ot(.235,.235,.12,10),3960644,lt()),0,.05,0),P(He(new ot(.15,.2,.2,10),8635526,lt()),0,.35,0),P(He(new ot(.1,.1,.05,10),16769658,Pr(16762170))),0,.45,0));for(let t of[0,sn/2,sn,-sn/2])i.add(P(Ne(.06,.3,.06,16765272,lt()),Math.sin(t)*.2,.15,Math.cos(t)*.2,0,t));return i},street(){return Mp(ue.gold,16771496)},rock(){let i=Mp(2827312,14277608);return i.add(P(He(new ot(.03,.03,1.12,8),12896472,lt(.25,.5)),0,-.72,0),P(He(new ot(.24,.27,.06,12),3352636,lt()),0,-1.27,0)),i}};function Mp(i,e){let t=yn();return t.add(P(He(new ot(.085,.055,.46,8),i,lt(.3,.3)),0,.04,0),P(Iv(.115,.03,16777215),0,.3,0,sn/2),P(ye(.145,.16,.145,e,{detail:1,...lt(.35,.4),tint:.25}),0,.4,0)),t}var Lv={robot:{head:Qs.robot,chest:(i,e)=>ws.chest(i,e,16184570,4026326,16762170),feet:()=>Za(16184570,14697786),hold:No.robot,lean:[.25,0,-.12]},titan:{head:Qs.titan,chest:(i,e)=>ws.chest(i,e,3888504,2767960,16751150,!0),feet:()=>Za(3888504,2767960),hold:No.titan,lean:[.2,0,-.1]},diamond:{head:Qs.diamond,chest:(i,e)=>ws.blocks(i,e),feet:()=>Za(5234902,3127732),hold:No.diamond,lean:[.15,.42,-.12]},hunter:{head:Qs.hunter,chest:(i,e)=>ws.chest(i,e,15695658,13122094,6090890,!0),feet:()=>Za(15695658,13122094),hold:No.hunter,lean:[1.25,0,-.75]},kaiju:{head:Qs.kaiju,feet:()=>Za(5008222,6127472)},street:{head:Qs.afro,eyes:"gold",chest:(i,e)=>ws.chain(i,e),feet:()=>yd(14697786),hold:No.street,lean:[-.35,0,.5],high:!0},rock:{head:Qs.quiff,eyes:"dark",chest:(i,e)=>{ws.cape(i,e,4535889,14211302),ws.belt(i,e,3352636)},feet:()=>yd(3352636,5917290,ue.gold,.3),hold:No.rock,lean:[0,0,0],high:!0},star:{head:Qs.star,chest:(i,e)=>{ws.cape(i,e,4026326,ue.gold),ws.belt(i,e,14826292)},feet:()=>yd(14826292,16777215,ue.gold)}},Dv={egg:{head:[0,1.1,0,1.12]},chick:{head:[0,1.4,.08,.93],body:[.8,.6],feet:.75},noodle:{head:[0,1.78,0,.93],body:[.75,.5],feet:.75},cool:{head:[0,1.66,0,1.06],body:[1.05,.85]},puff:{head:[0,1.32,0,1.45,1.9],body:[.72,.42]},tall:{head:[0,2.1,0,.78],body:[1.02,.95]},runner:{head:[0,2.1,.84,.68,.68,.12]},flyer:{head:[0,1.84,0,.88],body:[1,.85]},big:{head:[0,1.62,0,1],body:[1.02,1]},king:{head:[0,1.8,0,1.1],body:[1.14,1.12]}};function Sp(i,e){let t=Lv[e],n=Dv[i];if(!t||!n)return Lo[i]();Po("none");let s=Lo[i]();Po("");let r=(b,_)=>{let y=null;return s.traverse(S=>{S.userData.part===b&&(_===void 0||S.userData.side===_)&&(y??(y=S))}),y},[o,a,l,c,d=c,h=0]=n.head,p=yn(),g=t.head();if(g.position.y=-1.62,t.eyes){let b=Pv(t.eyes);b.position.y=-1.62,p.add(b)}if(p.add(g),e==="diamond"&&(p.children.at(-1).position.y+=.1),p.scale.set(d,c,i==="puff"?1.55:c),P(p,o,a,l,h),(i==="runner"?s.children[0]:r("neck")?.children[0]||r("sit")?.children[0]||s).add(p),n.body&&t.chest){let b=i==="flyer"?s.children[0]:s,_=b.children.filter(R=>R.isMesh),y=s.userData.body||_[i==="noodle"?2:0],[S,I]=n.body;t.chest(b,{body:y,k:I,y:R=>S+(R-1.02)*I})}if(!s.userData.seated&&t.feet)for(let b of[-1,1]){let _=r("leg",b);if(!_)continue;let y=t.feet();y.scale.setScalar(n.feet||1),_.add(P(y,0,-(_.userData.top??_.position.y),0,0,b*.12))}let x=t.hold&&!s.userData.seated&&r("wing",1);if(x){let b=i==="big"||i==="king"||i==="puff"?1:i==="chick"||i==="noodle"?.66:.85,_=yn(),y=(t.high?new Y(-.1,.05,.86):new Y(.24,-.38,.48)).multiplyScalar(b);t.high&&i==="puff"&&(y.z=1.05);let S=ti([0,0,0],y.toArray(),.19*b,.13*b,ue.feather),I=t.hold();I.scale.setScalar(b),e==="rock"&&(I.scale.y=(x.position.y+y.y)/1.3),_.add(S,P(ye(.16*b,.14*b,.16*b,ue.feather,{detail:1}),...y.toArray()),P(I,...y.toArray(),...t.lean)),_.userData={part:"wing",side:1},x.parent.add(P(_,x.position.x-.06,x.position.y,x.position.z)),x.removeFromParent()}return s}var{sin:nb,cos:ib,PI:sb,abs:rb,max:ob,min:ab,round:lb,floor:cb,hypot:hb,exp:ub,sqrt:db}=Math;var Nv=i=>[0,2,4].map(e=>parseInt(i.slice(e,e+2),16));var ai=(i,e,t,n,s)=>({alt:i,v:[...e,...t,...n,...s]}),bp=[[.2,.29,.55],[.23,.33,.6],[.17,.25,.5],[.42,.48,.8]],wp=ai(38,[1,1,1],[1,1,1],[.62,.69,.85],[1,1,1]),fb={pm:[ai(-17,...bp),ai(-13,[.28,.38,.74],[.32,.42,.78],[.26,.34,.68],[.48,.54,.9]),ai(-10,[.36,.42,.88],[.41,.47,.92],[.34,.38,.8],[.54,.57,.98]),ai(-7,[.52,.44,.84],[.58,.5,.88],[.48,.4,.78],[.64,.56,.94]),ai(-4,[.7,.5,.74],[.78,.58,.8],[.64,.46,.72],[.78,.62,.86]),ai(-1,[.98,.66,.66],[1.04,.78,.68],[.64,.5,.8],[.9,.7,.84]),ai(4,[1.12,.8,.62],[1.32,1.02,.54],[.52,.56,.92],[.98,.83,.9]),ai(14,[1.05,.94,.82],[1.14,1.01,.78],[.58,.64,.9],[1.02,.96,.92]),wp],am:[ai(-15,...bp),ai(-9,[.4,.5,.72],[.45,.55,.74],[.38,.47,.68],[.58,.64,.86]),ai(-3.5,[.8,.7,.86],[.84,.76,.88],[.72,.65,.82],[.86,.79,.92]),ai(2,[1.04,.9,.9],[1.08,.95,.86],[.7,.68,.86],[1,.92,.92]),ai(12,[1.02,1.01,.97],[1.03,1.02,.94],[.64,.7,.86],[1.01,1,.98]),wp]};var vd={skin:"E09468 FCC898 FCE4C8",red:"A81C34 EC4038 FC8C70",blue:"2C4498 4878E0 80ACFC",shirt:"A89060 DCCCA4 F8F0D8",navy:"242A40 444C64 6C7690",leg:"D06C14 F88C20 FCB850"};for(let i in vd){let e=vd[i].split(" ").map(Nv);vd[i]=[...e,e[0].map((t,n)=>t*.36+[6,0,14][n])]}var we=(i=0,e=0,t=0)=>new Y(i,e,t),{sin:ie,cos:yt,PI:ct,abs:Mn,max:Ot,min:An,random:bt,hypot:on,atan2:Fn,sqrt:Oo}=Math,nt=(i,e=0,t=1)=>Ot(e,An(t,i)),ke=(i,e,t)=>i+(e-i)*t,qn=i=>{let e=nt(i);return e*e*(3-2*e)},zt=(i,e,t,n)=>ke(e,i,Math.exp(-t*n)),As=(i,e,t,n)=>i+Fn(ie(e-i),yt(e-i))*(1-Math.exp(-t*n)),ni=i=>i[Math.floor(bt()*i.length)],K=(i,e)=>i+bt()*(e-i),Rd=Math.floor,Es=(i,e=.25)=>qn(i/e)*(1-qn((i-1+e)/e)),tr=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function Th(i){let e=new En({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var Ud={front:Th(xi),double:Th(Kt)},Pp={value:0};function Cd(i){let e=Th(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=Pp,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var Md={front:Cd(xi),double:Cd(Kt)},_i=0,Sd=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{Pp.value=_i*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),ls=i=>Object.assign(i,{transparent:!0,depthWrite:!1}),Ja=1.5,Lp=new vn({color:4861738,side:Hn});Lp.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function Dp(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new Yt().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let d=0;d<r;d++)a[d*3]=l.r*(o?o.getX(d):1),a[d*3+1]=l.g*(o?o.getY(d):1),a[d*3+2]=l.b*(o?o.getZ(d):1);let c=new _n;return c.setAttribute("position",s.attributes.position),c.setAttribute("normal",s.attributes.normal),c.setAttribute("color",new Pn(a,3)),c});return Ya(t)}function Uv(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let c=r(l),d=s.get(c)||we();d.x+=n.getX(l),d.y+=n.getY(l),d.z+=n.getZ(l),s.set(c,d)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new _n;return a.setAttribute("position",t),a.setAttribute("grow",new Pn(o,3)),new Ct(a,Lp)}function an(i,{ink:e=0,cast:t=!0,mat:n=Ud}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function c(d){for(let h of d.children){if(h.userData.part){s.push(h);continue}h.isMesh&&!h.userData.keep&&((h.material.side===Kt?r.double:r.front).push(h),o.push(h)),c(h)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let c of["front","double"])if(r[c].length){let d=new Ct(Dp(r[c],a),n[c]);d.castShadow=t,d.receiveShadow=!0,l.push(d),e&&c==="front"&&l.push(Uv(d.geometry,e))}return s.forEach(c=>i.attach(c)),o.forEach(c=>c.removeFromParent()),l.length&&i.add(...l),s.forEach(c=>{c.userData.base=c.rotation.clone(),an(c,{ink:e/(c.scale.x||1),cast:t,mat:n})}),i}var je=(...i)=>{let e=new Ut;return i.length&&e.add(...i),e},Wi=(i,e,t,n,...s)=>{let r=P(je(...s),e,t,n);return r.userData.part=i,r},Lr=(i,e)=>e>-3.2?0:(-e-3.2)*.035+Ot(0,ie(i*.24+1.4)+.55)*An(1,(-e-3.2)/9)*.95,Ln={x:-2.35,y:0,z:.95},ii={x:-2.72,z:.16},Ka=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function Fv(){let i=je(),e=[],t=[],n=(L,z,N,H,V=90,J=3.2)=>{let W={kind:L,g:z,h:N,r:H,busy:0,snow:1,turn:z.rotation.z,size:z.scale.x,swing:new tr(V,J),puff:new tr(180,8)};return e.push(W),W},s;{let L=new Ii(80,46,100,62).rotateX(-ct/2).translate(0,0,-12).toNonIndexed(),z=L.attributes.position;for(let J=0;J<z.count;J++){let W=Math.round(z.getX(J)*100)/100,ne=Math.round(z.getZ(J)*100)/100,$=W+(Tt(W,ne,1)-.5)*.5,j=ne+(Tt(W,ne,2)-.5)*.5;z.setXYZ(J,$,Lr($,j)+(j<-3?(Tt(W,ne,3)-.5)*.12:0),j)}let N=new Float32Array(z.count*3),H=new it,V=new it;for(let J=0;J<z.count;J+=3){let W=(z.getX(J)+z.getX(J+1)+z.getX(J+2))/3,ne=(z.getZ(J)+z.getZ(J+1)+z.getZ(J+2))/3,$=Tt(W,ne,5),j=ie(W*.55+ne*.8)*.5+.5;H.set(8373585).lerp(V.set(10737761),j*.55+$*.25).lerp(V.set(5941324),$>.82?.45:0);let Te=Ka(W,ne)+($-.5)*.3,Ge=Mn(W+3.6+(ne+1)*.35)<.75&&ne<-.6&&ne>-4?.8:9;An(Te,Ge)<1?H.set(15320971).lerp(V.set(14200172),$*.8):Te<1.22&&H.lerp(V.set(13482860),.55);for(let de=0;de<3;de++)H.toArray(N,(J+de)*3)}L.setAttribute("color",new Pn(N,3)),L.computeVertexNormals(),s=new Ct(L,Cd(xi)),s.receiveShadow=!0}let r=je(),o=14174266,a=12139056,l=16773592,c=7029592;r.add(P(Ne(3,2,2.6,o),0,1,0));for(let L=0;L<9;L++)r.add(P(Ne(.03,2,.02,a),-1.32+L*.33,1,1.31));let d=new Ci([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([L,z])=>new Me(L,z)));r.add(P(He(new Hi(d,{depth:2.6,bevelEnabled:!1}),o,{jitter:0}),0,0,-1.3));for(let L of[-1,1]){r.add(P(Ne(.92,.13,3.05,c),L*1.5,2.32,0,0,0,L*-1.32),P(Ne(1.64,.13,3.05,c),L*.68,3.1,0,0,0,L*-.49));for(let z=0;z<7;z++)r.add(P(Ne(1.62,.05,.05,8541805),L*.69,3.19,-1.35+z*.45,0,0,L*-.49));r.add(P(Ne(.1,2.05,.1,l),L*1.5,1,1.3))}r.add(P(Ne(1.34,1.5,.08,l),0,.75,1.32),P(Ne(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),P(Ne(.62,.62,.08,l),0,2.45,1.32),P(Ne(.42,.42,.08,16767354),0,2.45,1.36));let h=Wi("cap",0,0,0,...[-1,1].map(L=>P(Ne(1.72,.2,3.16,16777215),L*.7,3.2,0,0,0,L*-.47)),P(ye(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));h.visible=!1,r.add(h);let p=Wi("door",-.56,.68,1.39,P(Ne(1.12,1.3,.05,11023405),.56,0,0));for(let L of[-1,1])p.add(P(Ne(.11,1.6,.04,l),.56,0,.035,0,0,L*.7));r.add(p),r.add(P(Ne(.04,.42,.03,l),0,2.45,1.41),P(Ne(.42,.04,.03,l),0,2.45,1.41)),P(r,-4.7,0,-4.3,0,.5);let g=n("barn",r,1.6,1.75,160,7),x=je();for(let[L,z]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])x.add(Rt([L,0,z],[L*.25,3.5,z*.25],.045,12169894,4));for(let L of[.9,1.8,2.7]){let z=.5*(1-L/4.7);for(let N of[-1,1])x.add(Rt([-z,L,N*z],[z,L,N*z],.03,12169894,4),Rt([N*z,L,-z],[N*z,L,z],.03,12169894,4))}P(x,4.1,Lr(4.1,-7)-.1,-7),i.add(x);let b=P(je(),4.1,Lr(4.1,-7)+3.5,-6.7);for(let L=0;L<10;L++){let z=P(Ne(.2,.78,.03,L%2?16183266:14703176),0,.62,0,0,.35),N=je(z);N.rotation.z=L/10*ct*2,b.add(N)}b.add(P(ye(.13,.13,.1,8022624,{detail:1}),0,0,.03)),an(b,{mat:Md});let _=(L,z,N,H,V=!0)=>{let J=je();J.add(ti([0,0,0],[.03,1.3,0],.21,.13,9067068),ti([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([ne,$,j,Te],Ge)=>J.add(P(ye(Te,Te*.88,Te,new it(H).offsetHSL(0,0,(Ge-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),ne,$,j))),J.scale.setScalar(N),P(J,L,Lr(L,z),z,0,Tt(L,z,1)*.6-.3);let W=n("tree",J,1.75*N,1.25*N,60,2.6);if(V)for(let ne=0;ne<8;ne++){let $=-1.4+Tt(ne,L,1)*2.8,j=1.6+Tt(ne,L,2)*1.2;t.push({tr:W,on:we(ie($)*.98,j,.25+yt($)*.75),pos:we(),v:we(),state:"on",t:0,size:N})}};_(4.7,-2.9,1.05,5614927),_(6.9,-4.6,1.15,6797654),_(-8.4,-4.2,1.2,6074451),_(2.5,-8.8,.8,7979106,!1),_(9.8,-3.2,1.1,5614927),_(-11.4,-3.4,1.15,6797654);let y=(L,z,N)=>{let H=je(ti([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([V,J],W)=>H.add(P(xn(V,.95,8,new it(3115612).offsetHSL(0,0,W*.025).getHex(),{jitter:.09,tint:.12}),0,J,0,0,W))),H.scale.setScalar(N),P(H,L,Lr(L,z),z),z>-11.2&&Mn(L)<8?n("pine",H,1.6*N,.95*N,70,3):i.add(H)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(L=>y(...L));{let L=(H,V)=>i.add(P(Ne(.17,.95,.17,9396546,{jitter:.04}),H,.45,V,0,Tt(H,V,1)*.4,(Tt(H,V,2)-.5)*.08)),z=(H,V,J,W)=>{for(let ne of[.36,.7])i.add(Rt([H,ne+(Tt(H,ne,1)-.5)*.06,V+.1],[J,ne+(Tt(J,ne,2)-.5)*.06,W+.1],.055,ne>.5?11040081:10185288,5))},N=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];N.forEach(([H,V],J)=>{L(H,V),J&&J!==6&&z(...N[J-1],H,V)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([H,V],J,W)=>{L(H,V),J&&z(...W[J-1],H,V)})}let S=je();for(let L=0;L<9;L++){let z=L/9*ct*2;S.add(P(ye(.075+Tt(L,5,1)*.025,.06,.07,L%2?10130332:8354438,{detail:1}),ie(z)*.29,.04,yt(z)*.29,0,z))}for(let L=0;L<5;L++){let z=L*1.257+.3;S.add(Rt([ie(z)*.24,.05,yt(z)*.24],[ie(z)*-.03,.27,yt(z)*-.03],.034,L%2?7030320:8213046))}P(S,Ln.x,0,Ln.z),n("fire",S,.25,.42,200,9),i.add(Rt([ii.x-.5,.15,ii.z-.12],[ii.x+.42,.15,ii.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([L,z])=>P(ye(.012,.118,.118,14728068,{detail:1}),ii.x+L,.15,ii.z+z)));let I=je(P(Ne(1.15,.08,.42,10185288),0,.12,0),P(Ne(1.15,.26,.06,11040081),0,.24,.22,.15),P(Ne(1.15,.26,.06,9396546),0,.24,-.22,-.15),P(Ne(.06,.3,.5,9396546),-.58,.22,0),P(Ne(.06,.3,.5,9396546),.58,.22,0),P(Ne(1.08,.02,.4,8376562),0,.29,0));P(I,1.45,0,-1.35,0,-.08),n("trough",I,.25,.5,260,10),n("can",P(je(Ir([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let R=(L,z,N)=>{let H=je();for(let V=0;V<7;V++){let J=V/7*ct*2;H.add(P(ye(.15,.19,.15,V%2?16091948:15235615,{detail:1}),ie(J)*.12,.18,yt(J)*.12))}H.add(Rt([0,.32,0],[.04,.46,0],.03,6064700,5)),H.scale.setScalar(N),n("pumpkin",P(H,L,0,z),.2*N,.32*N,110,3)};R(-3.45,-1.15,1),R(-3.85,-.8,.75),R(4.95,.2,.9);for(let L=0;L<26;L++){let z=(Tt(L,9,1)-.5)*24,N=-2+Tt(L,9,2)*5;Ka(z,N)<1.35||i.add(P(ye(.09+Tt(L,1,9)*.1,.07,.1,12170152,{detail:0}),z,.03,N))}for(let L=0;L<44;L++){let z=(Tt(L,4,1)-.5)*24,N=-2.3+Tt(L,4,2)*5.4;if(Ka(z,N)<1.25)continue;let H=[16777215,16767053,16748448,12164336][L%4],V=.2+Tt(L,4,3)*.1;i.add(Rt([z,0,N],[z,V,N],.012,5020222,3));for(let J=0;J<5;J++)i.add(P(ye(.05,.028,.05,H,{detail:0,jitter:0}),z+ie(J*1.257)*.065,V,N+yt(J*1.257)*.065));i.add(P(ye(.04,.035,.04,16098851,{detail:0,jitter:0}),z,V+.02,N))}an(i,{mat:Md}),s&&i.add(s),Sd(i),e.forEach(L=>{an(L.g,{mat:Md}),Sd(L.g,L)}),Sd(b);let E=new vs(Dp([ye(.095,.1,.095,15877947,{detail:1})],new Yt),Ud.front,t.length);E.castShadow=!0,E.frustumCulled=!1,t.forEach((L,z)=>{L.tr.g.updateWorldMatrix(!0,!1);let N=L.tr.g.localToWorld(L.pos.copy(L.on));E.setMatrixAt(z,new Yt().makeTranslation(N.x,N.y,N.z))});let w={value:0},f={value:new tn(0,0,0,0)},M=new En({roughness:.9}),O=je();{let L=Ya([-1,0,1].map(W=>new Gs(.035,.3+(W?0:.08),3).translate(0,.15,0).rotateZ(-W*.38).translate(W*.05,0,0)));M.onBeforeCompile=W=>{W.uniforms.wind=w,W.uniforms.poke=f,W.vertexShader=`uniform float wind; uniform vec4 poke;
${W.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let z=new it,N=new it,H=[];for(let W=0;W<520;W++){let ne=(Tt(W,7,1)-.5)*26,$=-6.5+Tt(W,7,2)*9.8;Ka(ne,$)>1.2&&H.push([ne,$,W])}O=new vs(L,M,H.length);let V=new Yt,J=new Ai;H.forEach(([W,ne,$],j)=>{let Te=.7+Tt($,7,3)*.8;V.compose(we(W,Lr(W,ne),ne),J.setFromAxisAngle(we(0,1,0),Tt($,7,4)*6),we(Te,Te,Te)),O.setMatrixAt(j,V),O.setColorAt(j,z.set(6270527).lerp(N.set(10935388),Tt($,7,5)))}),O.receiveShadow=!0}let D=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([L,z,N,H])=>{let V=je();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([J,W,ne])=>V.add(P(ye(ne,ne*.72,ne*.7,16777215,{detail:2,jitter:.08,tint:.02}),J,W,0))),an(V,{cast:!1}),V.scale.setScalar(H),V.userData.s=H,V.children.forEach(J=>{J.receiveShadow=!1,J.material=Id}),P(V,L,z,N)});return{root:je(i,O,b,E,...e.map(L=>L.g),...D),wind:w,sails:b,clouds:D,pieces:e,apples:t,red:E,poke:f,grassMat:M,house:g,door:p,cap:h}}var Id=new En({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function Pd(i,e,t){let n=je();n.add(P(ye(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),P(ye(.27,.3,.27,i),0,.72,.27));let s=Wi("neck",0,.78,.26);s.add(ti([0,-.04,0],[0,.36,.14],.2,.115,i),P(ye(.15,.155,.16,i),0,.42,.16));let r=P(Mh(.55),0,.57,.17);s.add(r,P(xn(.055,.15,4,ue.beak,{jitter:0}),0,.4,.35,ct/2+.1),P(ye(.035,.075,.035,ue.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=P(je(),a*.105,.46,.255);l.userData.part="eye",l.add(rn(.042,16777215),P(rn(.028,ue.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=Wi("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([c,d],h)=>l.add(P(ye(.055,d,.13,h?e:i,{detail:1}),0,-.14-h*.015,c,.75))),n.add(l)}let o=Wi("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let c=P(ye(.07,.3-Mn(a)*.1,.04,l%2?e:i,{detail:1}),ie(a)*.16,.16,-.05);c.rotation.z=-a*.7,o.add(c)}),o.rotation.x=-.5,n.add(o),n.add(Tn(-.15,.4),Tn(.15,.4)),n.scale.setScalar(t),n}function Ov(){let i=Pd(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(P(Mh(.85),0,.6,.17),P(ye(.19,.2,.17,15903034),0,.12,.06),P(ye(.05,.12,.04,ue.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-Mn(n)*.35;t.add(ti([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),ti([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function Ep(){let i=je();i.add(P(ye(.3,.29,.31,16767055),0,.38,0));let e=Wi("neck",0,.55,.06);e.add(P(ye(.23,.22,.22,16769130),0,.14,.05),P(xn(.055,.12,4,ue.beak,{jitter:0}),0,.12,.29,ct/2));for(let t of[-.11,.11]){let n=Wi("eye",t,.18,.235,rn(.034,ue.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=Wi("wing",t*.27,.46,0,P(ye(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(Tn(-.1,.2),Tn(.1,.2)),i.scale.setScalar(.42),i}var Ts=Object.keys(Lo),zv=["robot","titan","diamond","hunter","kaiju","street","rock","star"],kv={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function Bv(i,e,t){xd({act:"idle",t:0}),Po(e);let n=Ts[i]||Ts[0],s=t?Sp(n,t):Lo[n]();return xd(null),Po(""),n==="runner"&&(s.children[0].rotation.y=0,s.children[0].position.x=0),s.scale.setScalar(kv[n]),s}var er=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1,flat:r=null}={}){this.flat=r,this.root=je(),this.body=je(),this.tilt=je(this.body),this.root.add(this.tilt);let o=e.scale.x;e.scale.setScalar(1),an(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let a=this.seated?0:.5;this.hip=a;let l=P(je(),0,-a,0);for(let c of[...e.children])c.userData.part==="leg"?this.root.add(c):l.add(c);this.body.add(l),this.tilt.position.y=a,this.root.traverse(c=>{c.userData.part&&this.p[c.userData.part].push(c)}),this.scale=o*s,this.root.scale.setScalar(this.scale),this.height=r?r.height:new Ri().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:we(),h:0,v:0,phase:bt(),peck:0,flap:0,joy:0,blink:K(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:K(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:K(1,4)}),this.sq=new tr(210,9.5),this.roll=new tr(70,3.6),this.t={beat:K(0,6),rock:K(0,6),tail:0,flap:0,sleep:K(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((bt()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=K(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=ni(a),t:0,side:bt()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?K(1,3.2):K(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?Es(o*2,.3):-Es(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*Es(o,.22),n.up=.03*Es(o,.22);else if(s.n==="bop"){let a=Mn(ie(o*ct*2));n.hop=a*.16,n.up=(a-.45)*.1*Es(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=ie(o*ct);n.roll=ie(o*ct*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=Es(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let I=this.goal.x-this.pos.x,R=this.goal.z-this.pos.z,E=on(I,R);E<.07?this.goal=null:(this.h=As(this.h,Fn(I,R),7,e),this.v=zt(this.v,An(this.goal.speed,E*5+.15),6,e))}this.goal||(this.v=zt(this.v,0,9,e)),this.held||(this.pos.x+=ie(this.h)*this.v*e,this.pos.z+=yt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=As(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.small??(this.small={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0}),o=this.idle(e);for(let I in r)r[I]=zt(r[I],o[I],I==="roll"?9:18,e);n.joy=zt(n.joy,this.joy,5,e),n.scare=zt(n.scare,this.startled?1:0,8,e),this.sl=zt(this.sl,this.asleep?1:0,2.2,e),this.glide=zt(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=zt(this.y,this.sail+ie(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(Ot(-3,this.vy*1.05)),this.y=0,this.vy=0));let a=n.run=nt(this.v/.6)*(1-this.glide),l=nt((this.v-1)/1.5),c=Ot(this.y>.02?.9:0,this.flap,l*.8);this.phase+=this.v*e/(this.hop?.55:.62*Ot(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+a*7+n.joy*5),s.flap+=e*(c>.3?23:10),s.sleep+=e*1.35;let d=this.phase*ct*2,h=this.sl;this.p.leg.forEach(I=>{var E;let R=d+(I.userData.side>0?ct:0);I.visible=h<.7,I.rotation.x=I.userData.base.x+(this.held?.5+ie(t*2.4+I.userData.side)*.12:-ie(R)*(.65+l*.35)*a),I.position.y=((E=I.userData).y??(E.y=I.position.y))+Ot(0,yt(R))*.1*a}),this.peck=zt(this.peck,this.want,this.chad?9:12,e),this.flapS=zt(this.flapS||0,Ot(c,n.joy*.5,r.wing),12,e),this.p.wing.forEach(I=>{let R=I.userData.side;I.rotation.z=I.userData.base.z+R*ke(this.flapS*(.75+(r.wing&&!c?.12:.6)*ie(s.flap))+.05*ie(s.beat*.9),1.45+.28*ie(t*6),this.glide)}),this.p.tail.forEach(I=>{I.rotation.z=I.userData.base.z+ie(s.tail)*(.06+n.joy*.2)*(1-h)}),this.p.neck.forEach(I=>{I.rotation.x=I.userData.base.x+this.peck*1.45+l*.35+ie(d*2)*.12*a+ie(s.beat-.9)*.03+r.nod-this.sq.x*.5+h*(this.chad?.35:.5),I.rotation.y=r.yaw+h*(this.chad?0:1.1),I.rotation.z=r.roll*.7+h*.12}),this.blink-=e,this.blink<0&&(this.blink=bt()<.2?.32:K(1.8,5));let p=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(I=>{I.scale.y=zt(I.scale.y,p,24,e)});let g=1-a,x=(this.hop?Mn(ie(d/2))*.32*a:Mn(ie(d))*.05*a)+(Mn(ie(s.beat))*.13*n.joy+r.hop)*g*(1-h),b=this.p.neck.length?.35:1,_=this.p.neck.length?.45:this.hop?.4:.72,y=this.roll.step(e);if(this.up=zt(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*_-this.up*.42+l*.22-n.joy*.08+r.nod*.5+h*.06,r.yaw*.5*b,(this.hop?0:ie(d)*this.waddle*a)+ie(t*5)*this.shake*.05+ie(s.beat)*n.joy*.09*g+r.roll*b+y-this.glide*.16*ie(t*1.7)),this.tilt.position.y=this.hip+x-this.peck*(this.p.neck.length?.03:.06)-h*(this.p.leg.length?.27:0),this.seated){this.wob=zt(this.wob,this.joy*.45,1.3,e),n.wob=zt(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let I=this.startled&&!this.held?1-.5*Es(t*.28%1,.3):h*.32;this.duck=zt(this.duck,I,6,e);let R=(.04+n.wob*.2)*(1-h*.7);this.tilt.rotation.set(ie(s.rock*.8+1)*R*.45+this.peck*.2-this.up*.12,0,ie(s.rock)*R+y),this.p.sit.forEach(E=>{var w;E.position.y=((w=E.userData).y??(w.y=E.position.y))-this.duck*.42+ie(s.beat)*.018+Ot(0,r.up)*1.2+r.hop*.8,E.rotation.set(this.peck*.95-this.up*.2+r.nod+h*.12,(ie(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-h),ie(s.rock-.8)*R*.8+r.roll+y*.6+h*.13)})}let S=this.sq.step(e,this.crouch?-.17:0)+ie(s.beat)*(.016+n.joy*.03)*(1-h)+ie(s.sleep)*.045*h+r.up-n.scare*.05;this.body.scale.set(1-S*.55,1+S,1-S*.55),this.perch=zt(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},Hv=[16237469,15973783,15902601],bh=4862246,bd={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function Gv(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new Hs(i);return t.colorSpace=zn,t.wrapS=t.wrapT=ao,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new En({map:r,roughness:.9})}}var $a=.27,Tp=.26,Ap=.33,wd=.33,wh=.72,Ed=we(.25,.5,0),Rp=we(0,-1,0),Rn=we(),Dr=we(),Td=we(),Eh=we();function Ad(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;Rn.copy(t).sub(e);let c=nt(Rn.length(),.06,s+r-.002);Rn.normalize();let d=nt((s*s+c*c-r*r)/(2*s*c),-1,1);Dr.copy(n).addScaledVector(Rn,-n.dot(Rn)).normalize(),Eh.copy(e).addScaledVector(Rn,s*d).addScaledVector(Dr,s*Oo(1-d*d)),Td.copy(e).addScaledVector(Rn,c),o.position.copy(e),o.quaternion.setFromUnitVectors(Rp,Dr.copy(Eh).sub(e).normalize()),a.position.copy(Eh),a.quaternion.setFromUnitVectors(Rp,Dr.copy(Td).sub(Eh).normalize()),l.position.copy(Td)}var Ld=class{constructor(e){this.stage=e;let t=e===1,n=e===3,s=.011,r=Hv[e-1];this.root=je(),this.fall=je(),this.root.add(this.fall),this.torso=je(),this.head=je(),this.fall.add(this.torso);let o=Gv(),a=14207398,l=4682655,c=t?l:4541274,d=(N,H)=>t?o(N,H):null,h=(N,H,V)=>{let J=He(N,a,{jitter:.008});if(t){let W=new Ct(N.index?N.toNonIndexed():N,d(H,V));return W.geometry.computeVertexNormals(),W.castShadow=W.receiveShadow=!0,W.userData.keep=!0,W}return J},p=(N,H,V,J)=>P(He(new ot(N,H,V,9),J,{jitter:.008}),0,-V/2,0),g=je();g.add(h(new fi([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([N,H])=>new Me(N,H)),14).scale(1,1,.86),6,3)),g.add(P(He(new ot(.09,.1,.14,9),r,{jitter:0}),0,.64,0));let x=(N,H,V,J,W,ne,$)=>{for(let j=0;j<ne;j++){let Te=W*2/ne,Ge=He(new ot(N,H,V,1,1,!0,-W+j*Te,Te).scale(1,1,.9),$(j),{jitter:0,extra:{side:Kt}});g.add(P(Ge,0,J,0))}};if(t){x(.25,.25,.2,.09,ct,14,()=>l),x(.268,.25,.26,.31,.78,5,()=>l),g.add(P(Ne(.17,.12,.025,3827354),0,.33,.24,.05),P(Ne(.17,.02,.03,15978374),0,.385,.245,.05));for(let N of[-.14,.14])g.add(Rt([N,.42,.215],[N*1.05,.6,.06],.028,3827354),Rt([N*1.05,.6,.06],[N*.7,.2,-.215],.028,3827354),P(rn(.026,16764757),N,.42,.24))}else{x(.226,.23,.12,.02,ct,12,()=>c);let N=16644851,H=15656922;x(.268,.258,.32,.32,.72,5,()=>N);for(let V of[-1,1])g.add(Rt([V*.16,.47,.2],[V*.09,.64,.02],.016,H),Rt([V*.2,.17,.155],[V*.05,.17,-.215],.016,H),P(ye(.09,.04,.025,N,{detail:1}),V*.08,.17,-.235,0,0,V*.5));n&&g.add(P(Ks(.085,15221039),0,.34,.235,.04)),this.skirt=Wi("skirt",0,.17,0);for(let V=0;V<6;V++){let J=.31666666666666665;this.skirt.add(P(He(new ot(.262,n?.36:.33,.44,1,2,!0,-.95+V*J,J).scale(1,1,.92),V%2?H:N,{jitter:0,extra:{side:Kt}}),0,-.22,0))}this.skirt.add(P(Ne(.2,.11,.02,H),0,-.13,.275,-.12)),g.add(this.skirt)}this.chest=an(g,{ink:s}),this.torso.add(g);let b=(N,H,V,J,W,ne)=>([J,W,ne].forEach($=>{an($,{ink:s}),N.add($)}),{a:H,b:V,up:J,lo:W,end:ne}),_=N=>{let H=je(),V=je(),J=je(),W=t?$a:$a*.62;H.add(P(h(new ot(.088,t?.08:.092,W,9),3,1.4),0,-W/2,0),P(h(new fn(.094,1),2,1),0,0,0)),t?H.add(P(He(new ot(.088,.088,.06,9),14854264,{jitter:0}),0,-$a+.02,0)):H.add(p(.062,.056,$a,r)),V.add(rn(.058,r,.8),p(.056,.045,Tp,r)),J.add(P(ye(.062,.068,.056,r,{detail:2,jitter:.004}),0,-.02,0));for(let ne=0;ne<4;ne++)J.add(P(ye(.018,.038,.02,r,{detail:1,jitter:0}),-.036+ne*.024,-.075,.018));return J.add(P(ye(.02,.036,.022,r,{detail:1,jitter:0}),N*-.058,-.03,.03,0,0,N*-.6)),b(this.torso,$a,Tp,H,V,J)},y=()=>{let N=je(p(.115,.098,Ap,c)),H=je(rn(.098,c,.9),p(.098,.088,wd-.05,c),P(He(new ot(.102,.105,.06,9),t?11127782:9143688,{jitter:.01}),0,-wd+.08,0)),V=je();return t&&N.add(P(Ne(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),V.add(P(ye(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),P(Ne(.15,.03,.27,5122844),0,-.095,.05),P(He(new ot(.078,.085,.1,9),8013099),0,.02,0)),b(this.fall,Ap,wd,N,H,V)};this.arms=[_(-1),_(1)],this.legs=[y(),y()],this.eyes=[],this.brows=[],this.makeHead(t,n,r,s),this.head.traverse(N=>{N.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let S=(N,H,V)=>{an(V,{ink:.008}),V.visible=!1,this.arms[H].end.add(V),this.items[N]=V},I=je(Ir([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:Kt}}),P(ye(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let N=0;N<12;N++)I.add(P(ye(.02,.02,.02,16768890,{detail:0}),(Tt(N,1,8)-.5)*.22,.185,(Tt(N,2,8)-.5)*.22));S("bowl",0,P(I,.05,-.07,.07));let R=je(He(new ot(.12,.14,.24,10),5223656),ti([0,-.06,.12],[0,.15,.36],.036,.026,5223656),P(He(new ot(.065,.03,.05,8),3839176),0,.17,.38,.85));R.add(P(He(new Bn(.1,.016,5,10,ct),3839176,{jitter:0}),0,.11,0,0,ct/2)),S("can",1,P(R,0,-.2,.02));let E=je();for(let N=0;N<6;N++)E.add(P(ye(.032,.032,.032,N%2?15963027:15235192,{detail:1}),ie(N*1.1)*.03,-.05-N*.042,.02));S("worm",1,E),S("spoon",1,P(je(Rt([0,-.12,0],[0,.3,0],.018,11039039),P(ye(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),S("cup",1,P(je(He(new ot(.065,.055,.14,10),15227466,{jitter:.004}),P(He(new ot(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let w=je(P(Ne(.2,.28,.03,13124666),-.1,0,0,0,.3),P(Ne(.2,.28,.03,13124666),.1,0,0,0,-.3),P(Ne(.18,.25,.03,16775400),-.095,0,.018,0,.3),P(Ne(.18,.25,.03,16775400),.095,0,.018,0,-.3));w.add(P(ye(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),P(ye(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),P(ye(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),S("book",0,P(w,.12,.03,.05,-.35,ct));let f=je(Rt([0,-.08,0],[0,.2,0],.022,3486268),P(He(new ot(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,ct/2),P(He(new ot(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,ct/2));S("pan",0,P(f,0,0,.02));let M=new Ci([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([N,H])=>new Me(N,H)));S("knife",1,P(je(Rt([0,-.07,0],[0,.09,0],.022,3877434),P(He(new Hi(M,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),S("key",1,P(je(P(He(new Bn(.05,.015,5,12),ue.gold,{jitter:0}),0,-.13,0),Rt([0,-.18,0],[0,-.32,0],.014,ue.gold),P(Ne(.05,.03,.014,ue.gold),.025,-.3,0)),0,0,.03));let O=je(Rt([-.022,0,.02],[-.022,0,.66],.021,5659499),Rt([.022,0,.02],[.022,0,.66],.021,5659499),P(Ne(.075,.075,.2,9067060),0,-.012,.02),P(Ne(.065,.045,.2,11039039),0,-.035,.3),ti([0,-.01,-.06],[0,-.075,-.28],.034,.052,9067060),P(Ne(.09,.02,.03,15978374),0,0,.5));an(O,{ink:.008}),O.visible=!1,O.scale.setScalar(1.2),P(O,.13,.5,.2),this.torso.add(O),this.items.gun=O,this.aimUp=.6,this.kick=0,this.left=!1;let D=12088122,L=je(P(He(new ot(.175,.175,.085,14),D,{jitter:0}),-.12,0,0,ct/2),P(He(new ot(.13,.13,.085,12),D,{jitter:0}),.09,0,0,ct/2),P(He(new ot(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,ct/2),P(He(new ot(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,ct/2),P(He(new ot(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,ct/2),P(Ne(.42,.042,.03,6043686),.38,0,.04),P(Ne(.12,.07,.03,D),.63,0,.03),P(Ne(.03,.09,.02,4860958),-.18,0,.05));an(L,{ink:.008}),P(L,0,.24,.32,0,-.12,.33),L.visible=!1,this.torso.add(L),this.items.guitar=L;let z=je(ti([0,0,-.08],[0,0,.72],.014,.009,8213046));an(z,{ink:.005}),this.marsh=new Ct(new ot(.055,.055,.09,10).rotateX(ct/2),new En({color:16777215})),this.marsh.position.z=.71,z.add(this.marsh),P(z,.15,.2,.38,-.12),z.visible=!1,this.torso.add(z),this.items.stick=z,this.root.traverse(N=>{N.isMesh&&(N.frustumCulled=!1)}),Object.assign(this,{pos:we(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...bd.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:wh,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:we(-.34,0,.06),R:we(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=je(),a=je(),l=new fn(1,5),c=l.attributes.position;for(let f=0;f<c.count;f++){let M=c.getX(f),O=c.getY(f),D=c.getZ(f),L=O<0?1+O*.2:1;c.setXYZ(f,M*.272*L,.29+O*(O<0?.285:.3),D*.262*L)}let d=new Ct(l,new En({color:n}));l.computeVertexNormals();let h=new fn(1,5).attributes.position;for(let f=0;f<c.count;f++){let M=we(h.getX(f)/.272,h.getY(f)/.29,h.getZ(f)/.262).normalize();l.attributes.normal.setXYZ(f,M.x,M.y,M.z)}o.add(d),this.surface=(f,M)=>p(f,M);let p=(f,M)=>{let O=(M-.29)/(M<.29?.285:.3),D=O<0?1+O*.2:1;return Oo(Ot(.02,1-O*O-(f/(.272*D))**2))*.262*D};for(let f of[-1,1])o.add(P(ye(.04,.072,.052,n,{detail:2,jitter:.003}),f*.278,.28,0,0,0,f*-.15),P(ye(.02,.042,.02,14916216,{detail:1,jitter:0}),f*.292,.28,.025));o.add(P(ye(.285,.21,.275,bh,{detail:2,jitter:.015}),0,.42,-.035),P(ye(.268,.25,.17,bh,{detail:2,jitter:.015}),0,.31,-.13));let g=(f,M,O,D)=>{let L=xn(D,O,4,new it(bh).offsetHSL(0,0,(Tt(O,D,M.x)-.4)*.06).getHex(),{jitter:.006});L.position.copy(M).addScaledVector(f,O*.3),L.quaternion.setFromUnitVectors(we(0,1,0),f),o.add(L)},x=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],b=t?.25:.75,_=t?.085:.08;x.forEach(([f,M,O,D,L],z)=>{for(let N=0;N<O;N++){let H=N/O*ct*2+z*.4;z===2&&yt(H)>.45||g(we(ie(H)+b+(Tt(N,z,1)-.5)*.7,L+(Tt(N,z,2)-.5)*.4,yt(H)+(Tt(N,z,3)-.5)*.5).normalize(),we(ie(H)*M,f,yt(H)*M-.03),D*(.8+Tt(N,z,4)*.5),_)}});for(let f=0;f<7;f++){let M=-.2+f*.066,O=f<3?-.5:.35;g(we(O+(Tt(f,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),we(M,.5,Oo(Ot(.01,.07-M*M))-.02),.15+Tt(f,6,2)*.05,e?.05:.062)}a.add(P(ye(.036,.042,.05,new it(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,p(0,.215)+.02));for(let f of[-.165,.165])a.add(P(ye(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),f,.17,p(f,.17)-.002,0,f*3));let y=.108,S=.29,I=p(y,S),R=2958119;for(let f of[-1,1]){let M=new Ct(new Bn(.098,.0115,8,26),new En({color:R}));a.add(P(M,f*y,S,I+.052,0,f*.12),Rt([f*(y+.095),S+.02,I+.03],[f*.283,S+.03,.02],.0095,R,5))}if(a.add(Rt([-.018,S+.02,I+.062],[.018,S+.02,I+.062],.0105,R,5)),e){let M=je(),O=He(new ot(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});M.add(O,P(He(new ot(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),P(ye(.2,.045,.2,15779685,{detail:1}),0,.21,0),P(He(new ot(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let D=0;D<22;D++){let L=D/22*ct*2;M.add(P(xn(.012,.09,3,16768916,{jitter:0}),ie(L)*.485,0,yt(L)*.485,ct/2,0,-L+(Tt(D,1,1)-.5)))}o.add(P(M,0,.475,-.03,-.13,0,.05));for(let D=0;D<9;D++){let L=ct*.62+D/8*ct*.76;g(we(ie(L)*.5,-.8,yt(L)*.4).normalize(),we(ie(L)*.25,.32,yt(L)*.24-.03),.13,.05)}}an(o,{ink:s*.7}),an(a),r.add(o,a),this.eyes=[-1,1].map(f=>{let M=P(je(),f*y,S,I-.012);M.rotation.y=f*.2,M.scale.z=.62;let O=rn(.079,t?16773356:16777215,.3);if(M.add(O),t)for(let H=0;H<7;H++){let V=H*.9+f,J=(W,ne)=>{let $=yt(ne)*W,j=ie(ne)*W;return[$,j,Oo(Ot(0,.0063-$*$-j*j))]};M.add(Rt(J(.074,V),J(.056,V+.12),.0028,14169644,4),Rt(J(.056,V+.12),J(.042,V-.05),.002,14169644,4))}let D=je(P(rn(.04,7028518,.3),0,0,0),P(rn(.029,1905174,.2),0,0,.022),P(new Ct(new pi(.0125,10,8),new vn({color:16777215})),.016,.02,.043));M.add(D);let L=new En({color:new it(n).offsetHSL(0,0,-.03),side:Kt,roughness:.8}),z=new Ct(new pi(.0865,18,10,0,ct*2,0,ct/2),L),N=new Ct(z.geometry,L);return M.add(z,N),r.add(M),{e:M,pupil:D,lid:z,low:N}}),this.brows=[-1,1].map(f=>{let M=P(je(ye(.075,t?.024:.018,.02,bh,{detail:2,jitter:.003})),f*.112,.42,p(.112,.4)+.045);return an(M),r.add(M),M});let E=14,w=f=>{let M=new _n;M.setAttribute("position",new Pn(new Float32Array((E+1)*2*3),3));let O=[];for(let L=0;L<E;L++)O.push(L*2,L*2+1,L*2+2,L*2+1,L*2+3,L*2+2);M.setIndex(O);let D=new Ct(M,new vn({color:f,side:Kt}));return r.add(D),D};this.mouth={N:E,inside:w(5903894),tongue:w(14704730),teeth:w(16777215),lipT:w(8138792),lipB:w(8138792)}}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:c}=this.mouth,d=.118,h=(.108+Ot(0,e)*.02-t*.012)*n,p=(g,x,b,_,y,S)=>{let I=g.geometry.attributes.position;I.setXYZ(x*2,b,_,this.surface(b,_)+S),I.setXYZ(x*2+1,b,y,this.surface(b,y)+S),I.needsUpdate=!0};for(let g=0;g<=s;g++){let x=g/s*2-1,b=x*h,_=1-x*x,y=e*.042*(x*x-.5),S=d+y+t*.018*_,I=d+y-t*.12*Oo(Ot(0,_)),R=.0085*(1-x*x*.5);p(r,g,b,S,I,.007),p(o,g,b,ke(S,I,.62+x*x*.3),I,t>.3?.009:-.05),p(a,g,b,S,ke(S,I,nt(t*1.2)*.3),t>.18?.0105:-.05),p(l,g,b,S+R,S-R,.012),p(c,g,b,I+R,I-R,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}world(e,t,n){return this.torso.localToWorld(we(e,t,n))}update(e,t){if(this.at+=e,this.goal){let E=this.goal.x-this.pos.x,w=this.goal.z-this.pos.z,f=on(E,w);f<.07?this.goal=null:(this.h=As(this.h,Fn(E,w),7,e),this.v=zt(this.v,An(this.goal.speed,f*4+.15),7,e))}this.goal||(this.v=zt(this.v,0,11,e)),this.pos.x+=ie(this.h)*this.v*e,this.pos.z+=yt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=nt(this.v/.5),r=nt((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*ct*2,c=ie(l),d=ie(t*2)*.006,h={hip:wh-.015+d,lean:.03+s*.04+r*.24,twist:c*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:we(-.33-s*.01,0+s*.06+r*.16,.07-c*(.17+r*.15)*s),R:we(.33+s*.01,0+s*.06+r*.16,.07+c*(.17+r*.15)*s),kneel:0,rate:11},p=()=>h.L.set(-.2,.2,.33),g=ie(t*3);switch(this.act){case"bowl":p();break;case"scatter":{p();let E=n%1.25/1.25;if(h.lean=.12,h.hx=-.05,E<.35)h.R.set(-.04,.36,.36);else{let w=qn((E-.35)/.35);h.R.set(ke(-.04,.5,w),ke(.42,.14,w),ke(.42,.42,w)),h.twist=ke(.25,-.35,w)}h.rate=14;break}case"pour":h.R.set(.22,.26,.46),h.L.set(-.3,.1,.2),h.lean=.2,h.roll=-.06,h.hx=.15;break;case"offer":h.hip=.52,h.kneel=.7,h.lean=.28,h.R.set(.1,.24,.5+g*.015),h.L.set(-.24,.02,.26);break;case"lift":{let E=1-qn(n/.9-.45);h.hip=ke(wh,.6,E),h.lean=.72*E,h.hx=-.25*E,h.L.set(-.2,.12,.36),h.R.set(.2,.1,.38);break}case"cuddle":{let E=n*.62%1,w=nt(E/.7),f=E>.7?ie((E-.7)/.3*ct):0;h.L.set(.06,.03,.4),h.R.set(.22+f*.05,ke(.62,.3,E>.7?1-(E-.7)/.3:w),.5+f*.05),h.roll=ie(n*1.3)*.05,h.hz=-.14+ie(n*1.3)*.05,h.hx=.2,h.lean=-.07;break}case"strum":{let E=n*7;h.sit=1,h.lean=.05,h.L.set(-.12+ie(E)*.02,.2+ie(E)*.075,.43),h.R.set(.4-Rd(n/1.7)%3*.05,.42-Rd(n/1.7)%3*.02,.35),h.roll=ie(n*1.75)*.05,h.hz=ie(n*1.75)*.13,h.hx=.08;break}case"roast":h.sit=1,h.lean=.12,h.R.set(.15,.2,.36),h.L.set(-.22,.08,.3),h.roll=g*.012,h.hx=.1;break;case"munch":{let E=nt(n/.6);h.sit=1,h.R.set(ke(.2,.05,E),ke(.3,.7,E)+Ot(0,ie(n*5))*.015,.33),h.L.set(-.24,.06,.28),h.hz=g*.04,h.lean=0;break}case"toss":{let E=qn((n-.45)/.25);h.sit=1,h.R.set(ke(.42,.3,E),ke(.6,.5,E),ke(-.05,.48,E)),h.L.set(-.24,.06,.28),h.lean=.12*E,h.rate=16;break}case"yawn":{let E=Es(n/2.4,.3);h.L.set(-.34-E*.12,ke(.05,.98,E),.06),h.R.set(ke(.33,.1,E),ke(.05,.62,E),ke(.08,.34,E)),h.lean=-.1*E,h.hx=-.22*E,h.hz=.08*E,h.rate=7;break}case"wave":h.R.set(.44+ie(n*9)*.08,.92,.12),h.hz=.1;break;case"rub":h.L.set(-.06+yt(n*4)*.07,.14+ie(n*4)*.05,.29),h.R.set(.35,.06,.15),h.lean=.13,h.hx=.25,h.roll=g*.02;break;case"drink":{let E=qn(n/.7)*(n>2.6?1-qn((n-2.6)/.6):1);h.R.set(ke(.3,.05,E),ke(.18,.72,E),ke(.3,.33,E)),h.hx=-.28*E,h.lean=-.05*E;break}case"read":{h.L.set(-.12,.36,.36),h.R.set(.16,.34,.34);let E=ie(n*1.3)>.1;h.hx=E?.02:.32,this.face=E?"sly":"drool";break}case"hide":h.L.set(-.16,.14,-.26),h.R.set(.18,.16,-.24),h.lean=-.06,h.hy=.5,h.hx=-.15,h.roll=ie(n*3)*.04;break;case"stir":h.R.set(.3,.36+ie(n*3)*.02,.3),h.L.set(-.02+yt(n*4)*.05,.14+ie(n*4)*.04,.28),h.hz=g*.05;break;case"chase":h.L.set(-.46,.8+c*.05,-.08),h.R.set(.46,.3-c*.06,.36),h.lean=.3,h.hx=-.22;break;case"sneak":h.hip=.6+Mn(c)*.03,h.L.set(-.42,.66,-.02),h.R.set(.3,.26,.42),h.lean=.4,h.hx=-.3,h.roll=c*.08;break;case"shout":h.L.set(-.44,.88+ie(n*16)*.05,.1),h.R.set(.46,.66+ie(n*16+1)*.05,.24),h.lean=.12,h.hx=-.1+ie(n*20)*.02;break;case"aim":{let E=this.aimUp,w=this.kick*.09;h.lean=-.04-this.kick*.12,h.twist=0,h.R.set(.14,.42,.24-w),h.L.set(.08,.47+ie(E)*.27,.22+yt(E)*.27-w),h.hz=.16,h.rate=16;break}case"stoop":h.hip=.46,h.kneel=.8,h.lean=.55,h.R.set(.24,-.12,.36),h.L.set(-.24,.05,.28),h.rate=14;break;case"throw":{let E=qn((n-.16)/.16),w=this.left?h.L:h.R,f=this.left?h.R:h.L,M=this.left?-1:1;w.set(M*ke(.42,.2,E),ke(.86,.72,E),ke(-.24,.42,E)),f.set(M*-.34,ke(.6,.2,E),ke(.34,.05,E)),h.twist=M*ke(-.45,.4,E),h.lean=ke(-.16,.24,E),h.rate=20;break}case"gaze":h.L.set(-.3,.02,.08),h.R.set(.13,.86,.3),h.lean=-.1,h.hx=-.12;break;case"down":h.L.set(-.46,.7,.16),h.R.set(.46,.66,.18),h.hx=-.5+ie(n*3)*.06;break;case"dance":{let E=n*5.2;h.hip=wh-.05-Mn(ie(E))*.05,h.roll=ie(E)*.14,h.twist=ie(E/2)*.35,h.L.set(-.4,.62+ie(E)*.25,.16),h.R.set(.4,.62-ie(E)*.25,.16),h.hz=-ie(E)*.16;break}case"key":h.R.set(.32+ie(n*6)*.03,.62,.32),h.L.set(-.3,.12,.14),h.hz=.12,h.roll=g*.03;break;default:h.hz=ie(t*.7)*.03,this.items.spoon.visible&&(h.R.set(.35,.06,.15),h.L.set(-.05,.13,.29)),this.items.pan.visible&&(h.L.set(-.36,.3,.26),h.R.set(.36,.24,.3))}let x=this.cur,b=h.rate;h.sit&&(h.hip=.37+d);for(let E of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])x[E]=zt(x[E],h[E],b,e);if(x.L.lerp(h.L,1-Math.exp(-b*e)),x.R.lerp(h.R,1-Math.exp(-b*e)),this.look){Rn.copy(this.look);let E=Rn.x-this.pos.x,w=Rn.z-this.pos.z,f=Fn(ie(Fn(E,w)-this.h),yt(Fn(E,w)-this.h)),M=Fn(1.4-Rn.y,Ot(.35,on(E,w)));x.gx=zt(x.gx,nt(f,-1.2,1.2),6,e),x.gz=zt(x.gz,nt(M,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else x.gx=zt(x.gx,ie(t*.43)*.35,2,e),x.gz=zt(x.gz,.05,2,e);let _=Mn(yt(l))*(.02+r*.05)*s;this.torso.position.set(0,x.hip-.02+_-s*.015,0),this.torso.rotation.set(x.lean,x.twist,x.roll),this.head.rotation.set(x.hx-x.lean*.7+x.gz*.4,x.hy+x.gx*.5-x.twist-nt(Fn(ie(this.h),yt(this.h)),-1,1)*.32,x.hz-x.roll*.5),Ad(this.arms[0],Rn.clone().copy(Ed).setX(-Ed.x),x.L,we(-.75,-.6,-.5)),Ad(this.arms[1],Ed,x.R,we(.75,-.6,-.5)),this.arms.forEach((E,w)=>{let f=this.act==="pour"?.75:0;E.end.rotation.set(-x.lean+(w?f:0)+(this.act==="drink"&&w?-x.hx*-3.2:0),w?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?w?-.25:.35:0)}),this.kick=zt(this.kick,0,7,e),this.items.gun.rotation.x=-this.aimUp-this.kick*.25,this.items.gun.position.z=.2-this.kick*.1,this.legs.forEach((E,w)=>{let f=w?1:-1,M=((this.phase+(w?.5:0))%1+1)%1,O=ke(.6,.38,r),D,L=0,z=0;if(M<O)D=ke(o,-o,M/O);else{let H=(M-O)/(1-O);D=ke(-o,o,qn(H)),L=ie(H*ct)*(.09+r*.2+(a?.12:0)),z=ie(H*ct)*(.5+r*.7)*(H<.6?1:.2)}D*=s,L*=s,x.kneel>.02&&(D=ke(D,w?.2:-.3,x.kneel),L=ke(L,w?0:.03,x.kneel),z=w?z:ke(z,1.2,x.kneel)),this.act==="dance"&&(L=Ot(0,ie(n*5.2+(w?ct:0)))*.12),x.sit>.02&&(D=ke(D,.4,x.sit),L=ke(L,0,x.sit));let N=we(f*.115,x.hip-.02+_,0);Ad(E,N,we(f*(.13+(this.act==="dance"?.05:0)),.12+L,D),we(f*(.12+x.sit*.2),x.sit*1.2,1)),E.end.rotation.x=z}),this.torso.position.y+=0,this.skirt&&(this.skirt.rotation.x=zt(this.skirt.rotation.x,-x.lean*.7-s*.12-r*.2+ie(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let y=bd[this.face]||bd.smile;this.talk=Ot(0,this.talk-e),this.f=this.f.map((E,w)=>zt(E,y[w],9,e)),this.blink-=e,this.blink<0&&(this.blink=K(2,5));let S=this.blink<.14&&this.face!=="rage"?1:nt(this.f[2]+ie(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:E,lid:w,low:f},M)=>{let O=this.face==="rage"?ie(t*31+M)*.003:0,D=this.face==="dizzy";E.position.set(nt(x.gx*.045+(M?-.006:.006),-.034,.034)+O+(D?yt(t*9+M*2)*.025:0),nt(-x.gz*.035,-.028,.028)+(D?ie(t*9+M*2)*.025:0),.081-.037*this.f[5]),E.scale.setScalar(this.f[5]),w.rotation.x=ke(-.75,1.15,S),f.rotation.x=ct+ke(.9,.35,Ot(0,S))+(this.f[3]>.5?-.22:0),w.visible=S>-.1}),this.brows.forEach((E,w)=>{let f=w?1:-1;E.position.y=.412+this.f[0],E.position.x=f*(.112-Ot(0,this.f[1])*.014),E.rotation.z=f*this.f[1]*.75,E.rotation.y=f*.3}),this.lid=S;let I=this.talk?Mn(ie(t*13))*.45:0,R=this.face==="rage"?ie(t*17)*.08:0;this.open=nt(Ot(this.f[4]+R,I),0,1.1),this.setMouth(this.f[3],this.open,this.act==="drink"?.55:1)}},Dd=class{constructor(e,t){this.k={};let n=new Ci;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={grain:new fn(.028,0),drop:new fn(.024,0).scale(1,1.7,1),dust:new fn(.1,1),feather:new fn(.06,0).scale(.45,1.3,.14),heart:new Hi(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:Ks(.075,16777215).geometry,fly:new fn(.022,0),snow:new fn(.07,0),leaf:new fn(.06,0).scale(1,.25,.6),spark:new fn(.018,0),marsh:new fn(.05,1),note:Ya([new pi(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new ui(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new ui(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:Ya([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new ui(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let c=new vs(s[r],new(l?vn:En)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&ls(c.material),c.frustumCulled=!1,c.count=0,c.castShadow=r==="grain",e.add(c),this.k[r]={m:c,n:o,list:[]}}this.o=new kn}add(e,t,n,s,r,o,a,l,c={}){let d=this.k[e];d.list.length>=d.n&&d.list.shift(),d.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:K(-5,5),r:K(0,6),...c})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?ie(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=An(1,s.age*7)*An(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*Ot(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?ie(s.r)*.4:s.r*.7,s.flat?ie(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},Cp={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},Ip=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],Nd={am:[Cp,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...Ip],pm:[{...Cp,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...Ip]};for(let i of new Set([...Nd.am,...Nd.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new it(i[e]);var Vv={hungry:[new it(16761994),.14],evil:[new it(13123676),.26]},ja={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2};function Wv(i){let e=new Qn(4,4,{type:yi,samples:4,depthTexture:new Bi(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new Me},sunP:{value:new Me(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new it(16756810)}},n=new Ct(new Ii(2,2),new mi({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new mo,r=new vr;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function vb(i,e){let t=document.createElement("canvas"),n=null,s=new yh({canvas:t,antialias:!0,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=zn,s.toneMapping=Na,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=Sr;let r=new mo,o=new Gn(27,1.6,.5,90);r.fog=new ma(13626101,13,46);let a=()=>({value:new it}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:we(.1,.05,-1)},moonAt:{value:we(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},dusk:{value:0},pulse:{value:1}},c=new Ct(new pi(70,32,20),new mi({side:Hn,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 n = normalize(d); float h = n.y;
  vec3 c = mix(low, mid, smoothstep(-0.02, 0.085, h)); c = mix(c, top, smoothstep(0.06, 0.3, h));
  vec2 g = vec2(atan(n.x, -n.z), asin(h)) * 46.0, cell = floor(g); float k = hash(cell);
  if (k > 0.72 + 0.2 * moonlight) { vec2 o = fract(g) - 0.5 - 0.6 * (vec2(hash(cell + 7.0), hash(cell + 13.0)) - 0.5); float r = length(o); float s = smoothstep(0.13 * (k - 0.35) * 1.6, 0.0, r);
    c += vec3(0.95, 0.97, 1.0) * s * night * clear * (0.62 + 0.38 * sin(time * (1.0 + 3.0 * hash(cell + 5.0)) + k * 90.0)); }
  vec3 sa = normalize(sunAt); float s = max(dot(n, sa), 0.0);
  c += sunC * day * clear * (pow(s, 260.0) * 0.4 + pow(s, 24.0) * 0.16 + pow(s, 9.0) * 0.3 * dusk * exp(-max(h, 0.0) * 7.0));
  { vec3 q = n - sa; q.y *= 1.0 + 0.1 * dusk; float r2 = length(q) / mix(0.03, 0.062, dusk); // near the horizon it swells and turns into the yolk of a salted egg
    vec3 yolk = mix(vec3(1.0, 0.97, 0.86), mix(vec3(1.0, 0.5, 0.07), vec3(1.0, 0.25, 0.02), smoothstep(0.1, 1.0, r2)), smoothstep(0.02, 0.3, dusk));
    c = mix(c, yolk, (1.0 - smoothstep(0.96, 1.02, r2)) * step(0.0, dot(n, sa)) * clear * smoothstep(0.0, 0.25, day)); }
  vec3 ma = normalize(moonAt), rx = normalize(cross(ma, vec3(0.0, 1.0, 0.0))), ry = cross(rx, ma); vec2 m = vec2(dot(n, rx), dot(n, ry)) / (0.025 * pulse); float r = length(m);
  if (dot(n, ma) > 0.0) { c += vec3(0.5, 0.6, 0.95) * night * clear * exp(-max(r - 1.0, 0.0) * 1.3) * 0.22 * step(1.0, r);
    if (r < 1.0) { float x = m.x * south, e = sqrt(1.0 - m.y * m.y) * cos(phase * 6.2832); float lit = phase < 0.5 ? step(e, x) : step(x, -e);
      float spots = smoothstep(0.30, 0.24, length(m - vec2(-0.3, 0.25))) + smoothstep(0.2, 0.15, length(m - vec2(0.32, -0.3))) + smoothstep(0.15, 0.1, length(m - vec2(0.2, 0.45)));
      vec3 face = vec3(1.0, 0.96, 0.8) * (1.0 - 0.17 * spots); c = mix(c, mix(mix(c, vec3(0.3, 0.36, 0.6), 0.3), face, lit), night * clear); } }
  c += flash * vec3(0.5, 0.52, 0.7); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}));r.add(c);let d=new Pa,h=new bo,p=new qs(16756832,0,7,1.6);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=3,h.shadow.bias=-4e-4,h.shadow.normalBias=.022,Object.assign(h.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let g=new bo(16770764,.95);g.position.set(.6,2.4,9),r.add(g);let x=new qs(16757854,0,6.5,1.5);P(x,-2.1,1.35,-2.2);let b=new Ct(new fn(.1,1),new vn({color:16767370})),_=an(P(je(P(xn(.16,.13,6,4866120),0,.17,0),P(Ne(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));P(b,-2.1,1.1,-2.55);let y=new Ct(new Ii(.4,.4),ls(new vn({color:16765040,opacity:0})));{let u=we(0,2.45,1.405).applyAxisAngle(we(0,1,0),.5);P(y,-4.7+u.x,u.y,-4.3+u.z,0,.5)}let S=(()=>{let u=Object.assign(document.createElement("canvas"),{width:64,height:64}),v=u.getContext("2d"),F=v.createRadialGradient(32,32,1,32,32,32);return F.addColorStop(0,"rgba(255,255,255,0.75)"),F.addColorStop(.35,"rgba(255,255,255,0.28)"),F.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=F,v.fillRect(0,0,64,64),new Hs(u)})(),I=(u,v,F,k,B,X=16755018)=>{let he=P(new Ct(new Ii(k,k),ls(new vn({map:S,color:X,opacity:0,fog:!1,toneMapped:!1}))),u,v,F);return he.userData.k=B,he.renderOrder=3,r.add(he),he},R=[I(y.position.x+.05,y.position.y,y.position.z+.1,1.7,.8),I(-2.1,1.12,-2.45,1.2,.8)],E=I(Ln.x,.4,Ln.z+.05,2.4,.6,16747061),w=new qs(16766632,0,3.4,1.1);r.add(x,b,_,y,w),P(p,-3.9,1.6,-2.2),r.add(d,h,p);let f=Fv();r.add(f.root);let M=new Dd(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["note",12,16769162,!0]]),O=Wi("egg",0,0,0),D=_p();D.children.slice(0,2).forEach(u=>O.add(u)),D.add(O),an(D,{ink:.02}),D.scale.setScalar(.52),P(D,2.75,0,1.2),r.add(D);let L=je();for(let u=0;u<4;u++){let v=yp();v.children.slice(-3).forEach((k,B)=>{(B===0||u)&&k.removeFromParent()}),v.position.set(0,0,0);let F=je(P(v,0,0,.62));v.scale.x=.94,F.rotation.y=u*ct/2,L.add(F)}L.add(P(Ne(2.7,.12,2.7,11039039),0,2.74,0),P(He(new Bn(.2,.05,6,12),ue.gold,{jitter:0}),0,2.95,0)),an(L,{ink:.02}),L.scale.set(.52,.5,.52),L.visible=!1,r.add(L);let z=(u,v,F,k)=>{let B=new vs(u,ls(new vn({color:v,opacity:k})),F);return B.frustumCulled=!1,B.count=0,r.add(B),{m:B,n:F,p:Array.from({length:F},()=>({x:K(-8,8),y:K(0,7),z:K(-6,4.5),k:K(.75,1.25)}))}},N=z(new ui(.013,.42,.013),13624567,460,.7),H=z(new fn(.035,0),16777215,300,.95),V=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([u,v,F],k)=>{let B=new _o(1,9).rotateX(-ct/2),X=B.attributes.position;for(let xe=1;xe<X.count;xe++){let Be=xe===X.count-1?1:.75+Tt(xe,k,1)*.4;X.setX(xe,X.getX(xe)*Be),X.setZ(xe,X.getZ(xe)*Be*.55)}X.setXYZ(X.count-1,X.getX(1),0,X.getZ(1));let he=new Ct(B,ls(new En({color:8828120,roughness:.15,opacity:.6})));return he.receiveShadow=!0,he.userData.s=F,he.visible=!1,r.add(P(he,u,.012,v)),he}),J=0,W=0,ne=4,$=new kn,j={...ja};function Te({m:u,n:v,p:F},k,B,X,he,xe){if(u.count=Math.round(v*k),!!u.count){for(let Be=0;Be<u.count;Be++){let Xe=F[Be];Xe.y-=B*Xe.k*he,Xe.x+=X*he*Xe.k+(xe?0:ie(ae*1.3+Be)*.3*he),Xe.y<0&&(xe&&Be%9===0&&Xe.z>-2&&M.add("drop",Xe.x,.04,Xe.z,K(-.4,.4),K(.5,1),K(-.2,.2),.3,{size:.6}),Xe.y+=7,Xe.x=K(-8,8),Xe.z=K(-6,4.5)),$.position.set(Xe.x,Xe.y,Xe.z),$.rotation.z=xe?X/B:0,$.updateMatrix(),u.setMatrixAt(Be,$.matrix)}u.instanceMatrix.needsUpdate=!0}}function Ge(u){let v=de.sky||ja,F=Ls?1-Math.exp(-.9*u):1;for(let k of["cloud","rain","snow","fog","wind"])j[k]=ke(j[k],v[k],F);Te(N,j.rain<.03?0:.2+j.rain*.8,9,-1-j.wind*4,u,!0),Te(H,j.snow<.03?0:.3+j.snow*.7,.9,-.2-j.wind,u,!1),J=ke(J,j.rain>.1?1:0,Ls?1-Math.exp(-.25*u):1),V.forEach(k=>{k.visible=J>.05,k.scale.setScalar(k.userData.s*(.5+J*.5)),k.material.opacity=.6*J}),W=Ot(0,W-u*3.2),v.storm&&(ne-=u)<0&&(ne=W>0||bt()<.7?K(5,14):.22,W<.05&&Ce("thunder",.8),W=1)}let de={hour:12,awake:[],sky:null,hat:"",outfit:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},T=null,m=null,ae=0,st=null,Le=0,tt=0,Gt=0,ht=0,Mt=0,wt=0,pe=(u,v)=>({}),ge=[new er(Pd(16775920,15852752,.47),pe("hen",.95)),new er(Ov(),pe("roo",1.05)),new er(Pd(16775920,15852752,.44),pe("hen",.95)),new er(Ep(),pe("chk",.5)),new er(Ep(),pe("chk",.5))];ge.forEach((u,v)=>{u.pos.set([-2.6,1.7,.5,2.2,2][v],0,[1.1,-.6,-.9,-.2,.1][v]),u.h=K(-1,1),u.home=u.pos.clone(),r.add(u.root)});let Re=()=>[T,...ge],Ie=we(.45,0,.45),Ae=we(1.6,0,.05),ut=an(xp(),{ink:.02});ut.scale.setScalar(.57),ut.position.copy(Ae),ut.visible=!1,r.add(ut);let rt=()=>ut.visible&&!de.caught;function Dt(u){let v=T,F=zv.includes(de.outfit)&&(de.outfit!=="diamond"||u>=Ts.indexOf("big"))?de.outfit:"",k=Ts[u]==="big"&&de.hat&&!F?de.hat:Ts[u]||Ts[0];T=new er(Bv(u,de.hat,F),{hop:!1,...pe(k,0)}),T.chad=!0,ut.visible=Ts[u]==="puff",T.flies=u>=Ts.indexOf("flyer"),v?(T.pos.copy(v.pos),T.h=v.h,v.root.removeFromParent(),ft(v.pos,12,"star")):(T.pos.set(.75,0,.55),T.h=-.1),v&&v.asleep&&(T.asleep=!0,T.sl=1),T.seated&&(T.pos.copy(Ie),T.h=.25),r.add(T.root)}function kt(u){let v=m;m=new Ld(u),m.home=!!(v&&v.home),ee&&v&&(ee.hit=ee.alert),v?(m.pos.copy(v.pos),m.h=v.h,v.root.removeFromParent(),m.home||ft(we(v.pos.x,.8,v.pos.z),22,"dust",1.8)):m.pos.set(-4.4,0,.1),r.add(m.root)}let ft=(u,v,F="dust",k=1)=>{for(let B=0;B<v;B++){let X=K(0,6.3),he=K(.4,1.3);M.add(F,u.x+ie(X)*.15,(u.y||0)+K(.1,.4),u.z+yt(X)*.15,ie(X)*he,K(.4,1.5),yt(X)*he,K(.5,.9),{g:F==="dust"?-.2:4,drag:2.5,size:k,grow:F==="dust"?1.6:0})}},Z=(u,v)=>M.add("heart",u.x+K(-.3,.3),v,u.z+.25,K(-.12,.12),K(.45,.7),0,1.7,{g:0,flat:!0,size:K(.7,1.15),sway:.25}),Zt=(u,v)=>{for(let F=0;F<v;F++)M.add("feather",u.pos.x+K(-.15,.15),K(.3,.7),u.pos.z,K(-.8,.8),K(.8,1.9),K(-.5,.5),K(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},Ce=(u,v)=>{e.sound&&e.sound(u,v)},Qe=(...u)=>{let v=ae+9;return()=>ae>v||u.every(F=>!F.busy)},_e=(u,v,F)=>{u.faceH=Fn(v-u.pos.x,F-u.pos.z)},Qt=(u,v=0)=>{u.faceH=v};function*dt(){m.hold(),m.do("idle",m.stage===1?"smile":m.stage===2?"bored":"sneak"),yield K(.6,1.4)}function*_t(u,v){let F=T.pos.clone();T.goal=null,T.tub="hop",T.jump(3.5,!0);for(let k=0;k<1;k+=fe/.72)T.pos.lerpVectors(F,u,qn(k)),v&&k>.55&&(T.tub="in"),yield 0;T.pos.copy(u),T.tub=v?"in":!1}function*U(){m.go(-.7,.4,.7),T.go(Ae.x-.68,Ae.z+.4,.7),yield Qe(T),_e(T,Ae.x,Ae.z),yield .5,yield*_t(Ae,!0),Qt(T,-.15),ft(we(Ae.x,.6,Ae.z),5,"star"),T.wob=1,yield 1,_e(m,Ae.x,Ae.z),m.look=we(Ae.x,.7,Ae.z),m.stage===1&&m.do("wave","smile"),T.doze=1,yield 4.5,yield 1.5,T.doze=0,T.startled=1,T.jump(1.7),yield .9,T.startled=0,T.joy=1,yield 1.1,T.joy=0,m.look=null,yield*_t(we(Ae.x-.8,0,.75),!1)}let A=function*(u){m.hold(),m.do("idle","smile"),m.go(ii.x+.05,ii.z+.36,.8),yield Qe(m),m.goal=null,m.faceH=u,m.look=null,m.do("roast");let v=m.pos.clone();for(let F=0;F<1;F+=fe/.45)m.pos.x=ke(v.x,ii.x,F),m.pos.z=ke(v.z,ii.z,F),m.seat=!0,yield 0},Q=function*(){m.hold(),m.do("idle","smile");let u=m.pos.clone();for(let v=0;v<1;v+=fe/.4)m.pos.z=ke(u.z,ii.z+.36,v),yield 0;m.seat=!1},ve=()=>{T.seated||T.go(-1.25,1.05,.7),ge.forEach((u,v)=>{u.eat=null,u.think=ae+14,!u.busy&&v!==1&&u.go([-1.55,0,-.95,-1.65,-1.05][v],[.35,0,.6,1.35,1.45][v],.6)})};function*me(){yield*A(.3),m.hold("guitar"),m.do("strum","smile"),ve(),yield .8;for(let u=0;u<3;u++){Ce("strum",.8),u===1&&(m.face="love",T.joy=1,T.seated||Qt(T,0));for(let v=0;v<8;v++){let F=m.world(.1,.5,.4);if(M.add("note",F.x+K(-.1,.4),F.y,F.z,K(.05,.3),K(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:K(.8,1.2)}),u){let k=ni(ge);bt()<.4&&!k.busy&&k.jump(1.3)}yield .6}}T.joy=0,m.face="laugh",yield .8,yield*Q()}function*De(u=!0){let v=new it(16777215),F=new it(14259786);yield*A(Fn(Ln.x-ii.x,Ln.z-ii.z)-.05),m.marsh.visible=!0,m.marsh.material.color.copy(v),m.hold("stick"),m.do("roast",u?"care":"drool"),ve(),m.look=we(Ln.x,.6,Ln.z);for(let B=0;B<1;B+=fe/6)m.marsh.material.color.lerpColors(v,F,B),m.items.stick.rotation.z+=fe*1.2,bt()<fe*3&&Dh(1),yield 0;if(m.hold(),m.look=null,m.faceH=.35,m.do("munch","laugh"),m.talk=1.8,yield 2.2,!u){m.do("munch","drool"),m.talk=2,yield 2.4,yield*Q();return}for(let B=0;B<2;B++){let X=B?ge[2]:T,he=X.pos.x+(X.seated?-.3:-.28),xe=X.pos.z+.3;_e(m,X.pos.x,X.pos.z),m.look=we(X.pos.x,.4,X.pos.z),m.do("toss","smile"),yield .6;let Be=m.world(.3,.5,.48),Xe=.75,Pe={landed:!1};M.add("marsh",Be.x,Be.y,Be.z,(he-Be.x)/Xe,(4.5*Xe*Xe-Be.y)/Xe,(xe-Be.z)/Xe,5,Pe);let gt=M.k.marsh.list.at(-1);yield Xe,Ce("plop",.2),B?ge.forEach(Ht=>{Ht.eat={x:he+K(-.2,.2),z:xe+K(-.1,.2),until:ae+2.6}}):X.eat={x:he,z:xe,until:ae+1.9},m.do("roast","laugh"),yield 1.7,gt.gone=!0,ft(we(he,.05,xe),4,"star",.7),B||(T.joy=1,T.jump(1.9),Xo(T),Z(T.pos,T.height+.2)),yield 1.3,T.joy=0}m.look=null,m.faceH=.35,m.do("munch","love"),m.talk=1.2,yield 1.8,yield*Q()}let Fe={nap:U,guitar:me,roast:De,*feed(){let u=nt(T.pos.x-1.25,-1.7,.6);m.hold("bowl"),m.do("bowl","smile"),m.go(u,.35,.85),T.go(u+1.25,.85,.5),yield Qe(m,T),m.faceH=.6,m.look=we(u+1.1,0,.9),yield .35,m.do("scatter","laugh"),Ce("cluck",.7);for(let v=0;v<4;v++){yield .62;let F=m.world(.45,.2,.42);for(let k=0;k<16;k++)M.add("grain",F.x,F.y,F.z,K(.25,1.25),K(.2,1.1),K(-.1,.75),K(9,14),{size:K(.8,1.4),feed:!0});v===0&&[T,...ge].forEach((k,B)=>{k.eat={x:u+K(.75,1.6),z:K(.55,1.35),until:ae+8.5-B*.3},T.seated&&B&&(k.eat={x:B%2?K(-.45,-.15):K(1.1,1.5),z:K(.6,1.4),until:k.eat.until})}),yield .63}m.do("bowl","care"),yield 3,Gt=.25,yield 2.2,Gt=0},*water(){m.hold(),m.do("idle","smile"),m.go(-2.35,-1.05,.95),yield Qe(m),_e(m,-2.9,-1.35),m.do("stoop","smile"),Ce("plop",.4),yield .8,m.hold("can"),m.do("idle","smile"),m.go(.45,-1,.85),yield Qe(m),m.faceH=1.75,m.look=we(1.45,.2,-1.35),m.do("pour","care"),ge.slice(0,3).forEach((u,v)=>{u.eat={x:1.05+v*.4,z:-.85,until:ae+7}});for(let u=0;u<34;u++){let v=m.world(.22,.3,.86);M.add("drop",v.x+K(-.03,.03),v.y,v.z,ie(m.h)*.3,0,yt(m.h)*.3,1.2,{splash:!0}),yield .07}m.do("idle","smile"),yield 1.2},*worm(){m.hold("worm"),m.do("idle","smile"),T.go(.7,.8,.6),m.go(-.2,.38,.85),yield Qe(m,T),_e(m,T.pos.x,T.pos.z),_e(T,m.pos.x,m.pos.z),m.look=we(T.pos.x,.5,T.pos.z),m.do("offer","wow"),yield 1.3,T.jump(2.4),yield .28,m.hold(),m.face="laugh",T.joy=1,ft(we(T.pos.x,.5,T.pos.z),6,"star"),yield 1.7,T.joy=0},*cuddle(u=T){m.hold(),m.do("idle","wow"),m.look=null,u.eat=null,u.want=0,u.seated||u.go(nt(u.pos.x,-1.2,1),nt(u.pos.z,.3,.9),.6),yield .15,m.go((u.goal?u.goal.x:u.pos.x)-.6,(u.goal?u.goal.z:u.pos.z)-.02,1),yield Qe(m,u),_e(m,u.pos.x,u.pos.z),m.do("lift","care"),u.jump(1.4),yield .35,Pt=u,u.held=!0,u.lift=0,yield .6,m.faceH=.12,m.do("cuddle","love"),Gt=1,u.joy=1,Ce(u.chad?"coo":ge.indexOf(u)>2?"peep":"coo",.8),yield .7;for(let v=0;v<12;v++)Z(m.pos,1.75),v===4&&(m.face="laugh"),v===6&&(m.face="love"),yield .6;if(u.seated){_e(m,Ie.x,Ie.z),m.do("lift","smile"),Gt=0,yield .3,u.lower=!0,yield .6,Nr(),u.joy=0,u.wob=1,m.do("wave","laugh"),yield 1.6;return}m.do("lift","smile"),m.at=0,Gt=0,yield .5,Nr(),u.pos.set(m.pos.x+.3,0,m.pos.z+.42),u.y=.45,u.h=.6,u.joy=0,m.do("wave","laugh"),u.go(u.pos.x+.9,.7,.9),u.think=ae+3,yield 1.6},*stand(){m.hold(),m.do("idle","smile"),On=!0;for(let u=0,v=2+Rd(bt()*3);u<v;u++)m.faceH=K(-.5,.7),m.look=ni([null,null,T.root.position,ge[0].root.position,we(K(-3,4),3.4,-4)]),bt()<.12&&(m.do("yawn","yawn"),yield 2.4,m.do("idle","smile")),yield K(3.5,6.5);On=!1},*amble(){m.hold(),m.do("idle","smile"),On=!0,m.go(K(-1.7,.4),K(-.7,.5),.55),yield Qe(m),m.faceH=K(-.3,.6),yield K(2,4),On=!1},*lap(){if(T.seated){m.hold(),m.go(-.55,.6,.8),yield Qe(m),_e(m,Ie.x,Ie.z),m.look=we(Ie.x,.4,Ie.z);for(let u=0;u<4;u++)m.do("wave",u%2?"smile":"laugh"),T.wob=1,T.joy=1,yield .9;T.joy=0;return}m.hold(),m.do("wave","laugh"),m.look=T.root.position,yield*ce(1.9),m.do("idle","smile")},*parade(){if(T.seated){yield*this.lap();return}m.hold(),m.go(.05,-.1,.8),m.do("idle","smile"),yield Qe(m),m.faceH=.1,m.look=T.root.position,m.do("wave","laugh"),yield*Ue(.85),m.do("idle","smile")},*fly(){if(!T.flies){yield*this.parade();return}m.hold(),m.go(.05,.1,.8),yield Qe(m),m.faceH=.1,m.look=T.root.position,m.do("wave","wow"),yield*$e(1.7),m.do("wave","laugh"),T.joy=1,yield 1.2,T.joy=0},*stroll(){m.hold(),m.do("idle","smile"),m.go(K(-2.4,-.6),K(-.6,.6),.7),T.go(K(-.6,1.9),K(.2,1.1),.55),yield Qe(m,T),m.faceH=.3,m.do("wave","smile"),T.want=1,yield .4,T.want=0,yield .3,T.want=1,yield .4,T.want=0,yield 1}},oe=(u,v=1)=>[.05+ie(u)*2.25*v,.15+yt(u)*.95*v];function*ce(u){let v=Fn((T.pos.x-.05)/2.25,(T.pos.z-.15)/.95),F=v+ct*2;for(;v<F;)v+=.45,T.go(...oe(v),u),yield()=>!T.goal||on(T.goal.x-T.pos.x,T.goal.z-T.pos.z)<.4}function*Ue(u){let v=Fn((T.pos.x-.05)/2.25,(T.pos.z-.15)/.95),F=v+ct*2+.3,k=B=>oe(v-.36-B*.3);for(G=ge.filter(B=>!B.away),G.forEach(B=>{B.eat=null,B.want=0});v<F;){let B=on(T.pos.x-oe(v)[0],T.pos.z-oe(v)[1]);B<.5&&(v+=u*fe/on(yt(v)*2.25,ie(v)*.95)),T.go(...oe(v+.12),u*(B>.3?1.35:1)),G.forEach((X,he)=>{let[xe,Be]=k(he),Xe=on(xe-X.pos.x,Be-X.pos.z);Xe>.12&&X.go(xe,Be,nt(Xe*2.2,.5,1.5))}),yield 0}G=null,T.goal=null}function*$e(u){Qt(T,1.2),T.want=1,yield .3,T.want=0,T.jump(2.6),Zt(T,5),Ce("squawk",.4),yield .2,T.sail=.85,yield*ce(u),T.sail=.12,yield .7,T.sail=0,ft(T.pos,6)}let G=null,le={*roast(){yield*De(!1)},nap:U,*rumble(){m.hold("spoon"),m.do("rub","hungry"),m.look=null,m.faceH=.35,yield .8;for(let u=0;u<6;u++)m.shiver=.25,yield .35;yield 1.2},*book(){m.hold("book"),m.do("idle","bored"),m.go(T.pos.x>.4?-.75:-1.5,.35,.6),yield Qe(m),m.faceH=.55,m.look=T.root.position,m.do("read","sly"),yield 4.5,_e(T,m.pos.x,m.pos.z),T.startled=1,yield .4,m.do("hide","smile"),m.look=we(2,3,2),yield 1.8,T.startled=0,T.go(nt(T.pos.x+.9,-1,2),T.pos.z,.8),m.do("read","sly"),yield 1.8},*drink(){m.hold("cup"),m.faceH=.4,m.look=null,m.do("drink","sip"),yield 3.4,m.do("idle","bored"),yield 1.6},*stare(){m.hold("spoon"),m.do("stir","bored");let u=T.pos.x;m.go(nt(u-.95,-2.4,1),.45,.5),yield Qe(m),_e(m,T.pos.x,T.pos.z),m.look=T.root.position,m.do("stir","drool"),Gt=.6,yield .8,yield 1.6,_e(T,m.pos.x,m.pos.z),T.startled=1,yield .6,m.face="sly",T.go(nt(u+1,0,2.1),.7,1.4),yield 1.6,T.startled=0,Gt=0,m.look=null},*stroll(){m.hold("spoon"),m.do("idle","bored"),m.go(K(-2.4,0),K(-.6,.6),.5),T.go(K(-.4,1.9),K(.2,1.1),.55),yield Qe(m,T),m.faceH=.2,yield 1},*lap(){if(T.seated){yield*this.stare();return}m.look=T.root.position,m.hold("spoon"),m.do("stir","sly"),yield*T.flies&&bt()<.5?$e(1.6):ce(1.7)},*parade(){if(T.seated){yield*this.stare();return}m.hold("spoon"),m.go(.05,-.1,.6),m.do("idle","bored"),yield Qe(m),m.faceH=.1,m.look=T.root.position,m.do("rub","drool"),yield*Ue(.85)}},Se={*chase(){if(T.seated){yield*this.siege();return}m.hold("pan","knife"),m.do("sneak","sneak"),m.look=T.root.position;let u=T.pos.x>0?-1:1;m.go(nt(T.pos.x+u*1.35,-2.6,2.4),T.pos.z-.1,.42+de.chase*.25),yield Qe(m),_e(m,T.pos.x,T.pos.z),T.startled=1,_e(T,m.pos.x,m.pos.z),T.jump(2),yield .3,m.do("shout","rage"),wt=.4,Zt(T,6),Ce("squawk",.7),ge.forEach(Be=>Be.jump(1.8)),yield .75;let v=u<0?1:-1,F=2.15,k=ke(1.15,.42,de.chase),B=2.2+de.chase,X=Fn((T.pos.x-.05)/2.25,(T.pos.z-.15)/.95),he=X,xe=bt()<.5?he+v*ct*2*B*K(.55,.9):null;for(m.do("chase","rage"),Ee=!0;Mn(X-he)<ct*2*B;){yield 0;let Be=on(T.pos.x-m.pos.x,T.pos.z-m.pos.z),Xe=F*nt(1.5-(Be-k)*.3,.8,1.35);X+=v*Xe*fe/on(yt(X)*2.25,ie(X)*.95);let Pe=X+v*.35;T.go(...oe(Pe),Xe*1.15);let gt=X-v*(k/1.55);if(m.go(...oe(gt,.98),nt(F*(.85+(Be-k)*.6),1.2,3)),bt()<fe*5&&Zt(T,1),bt()<fe*9&&ft(we(m.pos.x,0,m.pos.z),1),bt()<fe*6&&ft(we(T.pos.x,0,T.pos.z),1,"dust",.7),T.flies&&(T.sail=ie((X-he)*1.1)*v>.25?.62:0),xe&&v*(X-xe)>0){yield*Ve(v);break}}Ee=!1,T.startled=0,T.sail=0,m.goal=null,T.go(T.pos.x>0?1.7:-1.2,.8,1.6),m.do("idle","rage"),yield 1.2,m.do("shout","rage"),yield 1,m.do("idle","sneak"),yield 1.6},*siege(){m.hold("pan","knife"),m.do("sneak","sneak"),m.look=we(Ie.x,.4,Ie.z),m.go(-.75,.5,.45+de.chase*.25),yield Qe(m),_e(m,Ie.x,Ie.z),m.do("shout","rage"),wt=.3,T.startled=1,T.wob=1,Zt(T,4),Ce("squawk",.6),ge.forEach(F=>F.jump(1.8)),yield 1,Ee=!0,m.do("sneak","sneak");let u=Fn(m.pos.x-Ie.x,m.pos.z-Ie.z),v=ke(1.25,.9,de.chase);for(let F=0;F<14;F++)u-=.5,m.go(Ie.x+ie(u)*v,Ie.z+yt(u)*v*.9,.95),F%5===2&&(T.wob=.7,Zt(T,1)),yield()=>!m.goal||on(m.goal.x-m.pos.x,m.goal.z-m.pos.z)<.25;yield Qe(m),Ee=!1,_e(m,Ie.x,Ie.z),m.do("idle","bored"),yield 1.6,m.do("shout","rage"),yield 1,m.go(-1.6,.2,.8),m.do("idle","sneak"),yield Qe(m),T.startled=0,T.wob=.6,yield 1.8},*sulk(){m.hold("pan","knife"),m.do("sneak","evilgrin"),m.go(2.2,-.8,.6),yield Qe(m),m.faceH=.1,m.look=T.root.position,yield 2.2,yield 1.2}},Ee=!1,fe=0;function*Ve(u){m.goal=null,m.do("down","wow");for(let v=0;v<1;v+=fe/.32)m.down=qn(v),m.pos.x+=ie(m.h)*fe*1.6,yield 0;m.down=1,ft(we(m.pos.x+ie(m.h)*.8,0,m.pos.z+yt(m.h)*.8),16,"dust",1.6),wt=.35,m.face="dizzy",Ee=!1,T.sail=0,T.go(...oe(Fn(T.pos.x/2.25,T.pos.z/.95)+u*1.2),1.8);for(let v=0;v<12;v++){let F=v*1.1;M.add("star",m.pos.x+ie(m.h)*1.25+ie(F)*.3,.75,m.pos.z+yt(m.h)*1.25+yt(F)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),v===5&&(T.startled=0,_e(T,m.pos.x,m.pos.z),T.joy=1),yield .2}T.joy=0;for(let v=1;v>0;v-=fe/.6)m.down=qn(v),yield 0;m.down=0}let pt={*dance(){m.hold("key"),m.go(-.95,.75,1),m.do("idle","evilgrin"),yield Qe(m),m.faceH=.25,m.do("dance","evilgrin"),yield 3.6},*key(){m.hold("key"),m.go(-.7,.8,.8),m.do("idle","evilgrin"),yield Qe(m),m.faceH=.35,m.look=we(.45,.6,.5),m.do("key","evilgrin"),yield 3},*prowl(){m.hold("key"),m.look=we(.45,.6,.45),m.do("sneak","evilgrin"),m.go(-.6,-.5,.7),yield Qe(m),m.go(1.5,-.5,.7),yield Qe(m),m.go(1.65,.7,.7),yield Qe(m),m.faceH=-.4,yield 1.4,m.go(-.8,1.45,.8),yield Qe(m)}};function*be(){T.held=!1,m.hold("pan","knife"),m.do("chase","rage"),T.go(.45,.45,2),m.go(-.85,.6,2),yield T.seated?.9:Qe(T),Qt(T,.2),L.visible=!0,L.position.set(.45,0,.45);let u=0;for(Mt=5;Mt>0;)u+=14*fe,Mt=Ot(0,Mt-u*fe),yield 0;ft(we(.45,0,.45),26,"dust",1.8),wt=.45,Ce("clang",.8),Zt(T,10),T.squash=1,qe=!0,yield .8}function*It(){let u=0;for(qe=!1,ft(we(.45,.5,.45),18,"star"),T.joy=1;Mt<7;)u+=9*fe,Mt+=u*fe,yield 0;L.visible=!1,T.jump(2.6),Z(T.pos,1),yield .8,T.joy=0}let qe=!1,We={1:[Fe,["stand","amble","stand","parade","amble","fly"]],2:[le,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[Se,["chase","chase","sulk"]],4:[pt,["dance","key","prowl"]]};function*Lt(){let u="";de.caught&&!qe&&(yield*be()),!de.caught&&qe&&(yield*It()),!Li&&!de.caught&&m.stage!==3&&(m.do("idle",m.stage===1?"smile":"bored"),m.go(-1.2,.35,1),yield Qe(m));let v=!0;for(;;){if(Li){let X=Li;Li=null,vi=X.name,yield*Fe[X.name](X.b),vi="",m.look=null,m.faceH=void 0,v=!1,yield*dt();continue}let[F,k]=We[de.caught?4:de.stage],B=v&&!de.caught?k[0]:u!=="nap"&&F.nap&&rt()&&bt()<.3?"nap":ni(k.filter(X=>X!==u));Wd()&&de.stage<3&&!de.caught&&bt()<.6&&(B=u==="roast"&&F.guitar?"guitar":u==="guitar"||!F.guitar||bt()<.5?"roast":"guitar"),F[e.debug?.act]&&(B=e.debug.act),v=!1,u=vi=B,yield*F[B](),m.look=null,m.faceH=void 0,yield*dt()}}let Pt=null,On=!1,vi="",Li=null;function Nr(){Pt&&(Pt.held=Pt.lower=!1,Pt.root.scale.setScalar(Pt.scale)),Pt=null}function cs(u,v){return de.stage===3||de.caught||ee||m.home||zr||T.asleep||de.still||vi===u?!1:(Li={name:u,b:v},(["stand","amble","stroll","rumble","stare","drink","book"].includes(vi)||u==="cuddle"&&["feed","water"].includes(vi))&&Mi(),!0)}function Mi(){Nr(),On=vi="",m.seat=!1,Ee=!1,G=null,Gt=0,T&&(T.sail=0,T.held=T.lower=T.tub=!1,T.doze=0,T.joy=0,T.want=0,T.startled=0,T.goal=null,T.faceH=void 0),m.down=0,m.goal=null,m.look=null,st=zr?zp():m.home||T.asleep?Bp():Lt(),Le=0}let Sn=je(),Ur=je(Ir([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),P(He(new Bn(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,ct/2),P(He(new ot(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),Xi=je(P(ye(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),P(ye(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let u of[-1,1])Xi.add(P(ye(.042,.06,.03,1511966,{detail:1,jitter:0}),u*.055,.37,.1,0,0,u*-.35),Rt([u*.05,.47,0],[u*.09,.57,0],.01,8379490),P(rn(.022,16767053),u*.09,.585,0));an(Ur,{ink:.018}),an(Xi,{ink:.01});let zo=Th(xi);zo.emissive.set(4160048),Xi.traverse(u=>{u.isMesh&&u.material===Ud.front&&(u.material=zo)});let Rs=new Ct(new pi(.38,18,10,0,ct*2,0,ct/2),ls(new En({color:10874111,opacity:.34,roughness:.1})));P(Rs,0,.14,0),Rs.scale.y=1.25;let ko=Array.from({length:9},(u,v)=>{let F=v/9*ct*2,k=new Ct(new fn(.055,1),new vn({color:16777215}));return P(k,ie(F)*.68,-.055,yt(F)*.68)}),qi=new Ct(new ot(.2,.62,1,18,1,!0).translate(0,-.5,0),ls(new vn({color:11075535,opacity:.4,side:Kt,fog:!1}))),Si=new Ct(new _o(.64,20).rotateX(-ct/2),ls(new vn({color:13959140,opacity:.5,fog:!1})));Sn.add(Ur,Xi,Rs,...ko),Sn.scale.setScalar(.72),[Sn,qi,Si].forEach(u=>{u.visible=!1,r.add(u)}),Sn.traverse(u=>{u.frustumCulled=!1});let Ah=He(new fn(.13,2).scale(.82,1.08,.82),16180168,{jitter:.004}),pn=an(je(Ah),{ink:.014});pn.visible=!1,r.add(pn);let ee=null,Yi=null,Cs={s:null,w:0},Is={s:null,w:0},hs=[],C=e.debug?.visit??K(12,30);function q(u,v){let F=0;for(typeof u.w=="number"&&(u.w-=v);u.s&&F++<4&&(typeof u.w=="function"?u.w():u.w<=0);){let k=u.s.next();if(k.done){u.s=null;break}if(u.w=k.value??0,u.w===0)break}}function*re(u,v,F){let k=ee.pos.clone();for(let B=0;B<1;B+=fe/v){if(ee.alert&&!F)return;ee.pos.lerpVectors(k,u,qn(B)),yield 0}}function*te(u){for(let v=0;v<u&&!ee.alert;v+=fe)yield 0}function*se(){let u=bt()<.65?1:-1,v=ge.filter(he=>!he.away),F=e.debug?.loot||(bt()<.6?"hen":"egg");ee={pos:we(u*9,4.4,-14),alert:!1,seen:!1,hit:!1,hits:0,wob:0,beam:0,cargo:null,egg:!1,gone:!1,age:0},Sn.visible=!0,Ce("ufo",.8),yield*re(we(u*4.2,2.6,-6.5),3.4),ee.alert||(yield*te(.5)),ee.seen=!0,de.ufo=!1,e.visit?.();let k=ee,B=F==="hen"?ni(v):null;B?(ee.cargo=B,B.goal=null,B.eat=null,B.want=0,B.pos.x=nt(B.pos.x,-2.6,2)):(pn.position.set(K(-.3,1.5),.13,K(1,1.35)),pn.visible=!0,ee.egg=!0,ft(pn.position,5,"star"),Ce("cluck",.5));let X=B?B.pos:pn.position;if(st=Ke(X),Le=0,yield*re(we(X.x,2.32,X.z),3),yield*te(.6),!ee.alert){Ce("beam",.8);for(let he=0;he<1&&!ee.alert;he+=fe/.5)ee.beam=he,yield 0;B&&(B.held=!0,B.startled=1,B.flap=1,Zt(B,4),Ce("squawk",.5));for(let he=0;he<1&&!ee.alert;he+=fe/3.4)ee.lift=qn(he)*2.3,B&&bt()<fe*3&&Zt(B,1),yield 0}if(ee.alert){let he=ee.lift||0;ee.beam=0,ee.wob=1,B?(B.held=!1,B.flap=0,B.root.scale.setScalar(B.scale),B.root.rotation.set(0,B.h,0),he>.05&&(B.y=he,B.vy=.01,Zt(B,6)),ee.cargo=null):Yi=0;let xe=0;for(;!ee.hit&&xe<9;)xe+=fe,yield 0;Ce("panic",.9),ee.gone=!0,ee.smoke=1;let Be=ee.pos.x;yield*re(we(Be+.9,3.1,ee.pos.z-.6),.45,!0),yield*re(we(Be-1,2.7,ee.pos.z-.8),.45,!0),yield*re(we(Be+.7,3.3,ee.pos.z-1.2),.45,!0),yield*re(we(Be>0?9:-9,6.2,-13),1.5,!0)}else{for(B?(B.held=!1,B.away=ae+K(18,32),B.root.visible=!1,B.root.scale.setScalar(B.scale),B.pos.set(-6,0,.4),B.y=0,B.flap=0,B.h=1.5,ee.cargo=null):(pn.visible=!1,ee.egg=!1),ee.lift=0,ft(we(ee.pos.x,ee.pos.y-.3,ee.pos.z),8,"star");ee.beam>0;)ee.beam=Ot(0,ee.beam-fe*3),yield 0;ee.gone=!0,ee.happy=1,yield .7,Ce("zip",.8),yield*re(we(u*-8,6.5,-12),1.3,!0)}ee===k&&ze()}function ze(){let u=ee&&ee.alert;[Sn,qi,Si].forEach(v=>{v.visible=!1}),ee&&ee.cargo&&(ee.cargo.held=!1,ee.cargo.flap=0),(!ee||!ee.egg||!u)&&(pn.visible=!1),ee=null,C=e.debug?.visit??K(12,30),Re().forEach(v=>{v.gaze=0,v.startled=0}),u||Mi()}function*Ke(u){Oe(),m.do("idle","wow"),m.look=ee.pos;let v=u.x>-.9?-1:1;for(Mn(m.pos.x-u.x)<1.4&&(m.go(u.x+v*1.6,.35,1.2),yield Qe(m)),m.hold(),m.do("gaze","wow");ee&&!ee.gone;)_e(m,ee.pos.x,ee.pos.z+.6),yield 0;m.do("idle","wow"),m.look=null,yield 6}function Oe(){Nr(),Ee=!1,Gt=0,T.held=T.lower=!1,T.doze=0,T.joy=0,T.want=0,T.goal=null,m.down=0,m.goal=null,m.shiver=0}let Ye={stone:()=>an(je(ye(.085,.075,.08,10131104,{detail:1})),{ink:.01}),pan:()=>m.items.pan.clone(),knife:()=>m.items.knife.clone()};function at(u,v,F,k){let B=Ye[u]();B.visible=!0,r.add(B),hs.push({kind:u,mesh:B,from:v,k:0,end:F,last:k,off:F?we(K(-.2,.2),-.05,.3):we(1.1,.75,-.5),vy:0,spin:K(9,14)}),Ce("whoosh",.8)}function mt(u,v){ee&&(ee.hits++,ee.wob=1.6,M.add("star",ee.pos.x,ee.pos.y,ee.pos.z+.7,0,1,.5,.7,{g:0,size:2.2,flat:!0}),ft(we(ee.pos.x,ee.pos.y-.2,ee.pos.z+.5),8,"star"),Ce(v,.9),u&&(ee.hit=!0))}function Bt(u){for(let v=hs.length-1;v>=0;v--){let F=hs[v],k=F.mesh;if(k.rotation.x-=F.spin*u,k.rotation.z+=F.spin*.4*u,F.k<1&&ee){F.k=An(1,F.k+u/.5),Rn.copy(ee.pos).add(F.off),k.position.lerpVectors(F.from,Rn,F.k),k.position.y+=ie(F.k*ct)*.35,F.k===1&&(F.vx=F.end?K(-.8,.8):2,F.end&&mt(F.last,F.kind==="pan"?"clang":"tink"),F.vy=F.end?1.6:1);continue}F.k=1,F.vy-=9*u,k.position.x+=(F.vx||0)*u,k.position.y+=F.vy*u,k.position.z+=(F.end?.25:-1)*u,k.position.y<.08&&(ft(we(k.position.x,0,k.position.z),5),k.removeFromParent(),hs.splice(v,1),F.end&&Ce(F.kind==="pan"?"clang":"tink",.3))}Yi!==null&&(Yi-=9*u,pn.position.y+=Yi*u,pn.rotation.z+=u*2,pn.position.y<.13&&(pn.position.y=.13,Yi<-1.2?Yi*=-.35:(Yi=null,pn.rotation.z=0)))}let et=()=>{_e(m,ee.pos.x,ee.pos.z),m.look=ee.pos,m.aimUp=zt(m.aimUp,Fn(ee.pos.y-1.25,on(ee.pos.x-m.pos.x,ee.pos.z-m.pos.z)),9,fe)};function*At(u,v){for(let F=0;F<u&&ee&&!(v&&v());F+=fe)et(),yield 0}function*cn(){Oe(),Re().forEach(v=>{v.goal=null}),m.hold();let u=()=>ee.hit;if(Mn(m.pos.x-ee.pos.x)<.8||m.pos.z>ee.pos.z-.25){m.do("idle","rage");let v=m.pos.x<ee.pos.x?-1:1;m.go(nt(Mn(m.pos.x-ee.pos.x)<.9?ee.pos.x+v*1.3:m.pos.x,-2.8,2.6),Ot(-.9,ee.pos.z-.5),2.6),yield Qe(m)}if(m.stage===1){m.hold("gun"),m.do("aim","rage"),Ce("pump",.9),yield*At(.95);for(let v=0;v<2&&ee;v++){m.items.gun.updateWorldMatrix(!0,!1);let F=m.items.gun.localToWorld(we(0,0,.7));m.kick=1,wt=.22,Ce("shot"),ft(F,9,"dust",.9),M.add("star",F.x,F.y,F.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let k=0;k<9;k++){let B=we(ee.pos.x+K(-.5,.5),ee.pos.y+K(-.3,.3),ee.pos.z).sub(F).multiplyScalar(5.5);M.add("grain",F.x,F.y,F.z,B.x,B.y,B.z,.2,{g:0,size:.9})}yield .17,mt(v===1,"tink"),yield*At(v?.3:.75)}}else if(m.stage===2){for(let v=0;v<5&&ee&&!u()&&(m.hold(),m.left=!1,m.do("stoop","rage"),yield .42,!!ee);v++)m.do("throw","rage"),et(),yield .24,at("stone",m.world(.25,.8,.35),v>0,v>1),yield*At(.4);yield .5}else{let v=bt()<.5?["pan","knife"]:["knife","pan"];m.hold("pan","knife"),m.do("shout","rage"),yield*At(.7);for(let F=0;F<2&&ee;F++){let k=v[F];if(m.left=k==="pan",m.do("throw","rage"),yield*At(.26),!ee)break;m.items[k].visible=!1,at(k,m.world(m.left?-.25:.25,.8,.35),!0,F===1),yield*At(.65)}}for(m.do("gaze","rage");ee;)_e(m,ee.pos.x,ee.pos.z+.6),yield 0;m.look=null,m.hold(),m.faceH=.2,m.do(m.stage===3?"rub":"dance",m.stage===3?"evilgrin":"laugh"),e.won?.(),qe||T.jump(2.4),ge.forEach(v=>{v.away||(v.jump(K(1.6,2.4)),v.joy=1)}),T.joy=1,Ce("cluck"),yield 1.8,Re().forEach(v=>{v.joy=0}),pn.visible=!1,Mi()}function nn(){return!ee||!ee.seen||ee.alert||ee.gone?!1:(ee.alert=!0,st=cn(),Le=0,!0)}function en(u){if(ee){ee.age+=u;let v=ee.age,F=ee.wob;if(ee.wob=zt(ee.wob,ee.gone&&ee.smoke?1:0,2.2,u),Sn.position.set(ee.pos.x+ie(v*27)*.05*F,ee.pos.y+ie(v*2.4)*.05+(ee.happy?Mn(ie(v*11))*.12:0),ee.pos.z),Sn.rotation.set(.16+ie(v*1.9)*.05+ie(v*21)*.2*F,ie(v*1.1)*.3,ie(v*1.6)*.07+ie(v*17)*.28*F),Xi.rotation.y=ie(v*1.7)*.7,Xi.position.y=ee.alert?Mn(ie(v*14))*.05:0,ko.forEach((k,B)=>k.material.color.set(ee.alert?un(v*7+B)%2?16730698:5904930:[16769126,6746367,16743120][(B+un(v*5))%3])),ee.smoke&&bt()<u*26&&M.add("dust",Sn.position.x,Sn.position.y,Sn.position.z,K(-.3,.3),K(0,.5),0,.9,{g:-.3,size:1.1,grow:1.4}),qi.visible=Si.visible=ee.beam>.02,qi.visible){let k=Sn.position.y-.16;qi.position.set(ee.pos.x,k,ee.pos.z),qi.scale.set(ee.beam,k*ee.beam,ee.beam),qi.material.opacity=(.36+ie(v*19)*.06)*ee.beam,Si.position.set(ee.pos.x,.03,ee.pos.z),Si.scale.setScalar(ee.beam*(1+ie(v*9)*.05)),Si.material.opacity=.5*ee.beam}if(ee.cargo&&ee.cargo.held){let k=ee.cargo,B=ee.lift||0;k.root.position.set(ee.pos.x+ie(v*3)*.05,B,ee.pos.z),k.root.rotation.set(ie(v*5)*.2,k.h+B*2.6,ie(v*6)*.2),k.root.scale.setScalar(k.scale*ke(1,.4,nt((B-1.5)/.8)))}else ee.egg&&ee.beam&&(pn.position.y=.13+(ee.lift||0),pn.rotation.set(v*2,0,v*1.4),pn.scale.setScalar(ke(1,.4,nt(((ee.lift||0)-1.5)/.8))))}else(de.ufo||e.debug?.visit!=null)&&!de.still&&!m.home&&!T.asleep&&!zr&&!Cs.s&&!(de.stage===3&&Ee&&bt()<.98)&&(C-=u)<0&&(pn.scale.setScalar(1),pn.rotation.set(0,0,0),Yi=null,Cs.s=se(),Cs.w=0);Cs.s&&q(Cs,u),Bt(u)}let Cn=1800,Je=new vs(new fn(.085,0),Object.assign(ls(new vn({color:16777215,fog:!1,toneMapped:!1})),{blendDst:Tc}),Cn),hn=[],Vt=0,Zi=e.debug?.show??K(3,6),bn=new kn,Fr=new it;Je.instanceColor=new ks(new Float32Array(Cn*3),3),Je.frustumCulled=!1,Je.count=0,Je.renderOrder=-1,r.add(Je);let Di=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],bi=u=>{hn.length>=Cn&&hn.shift(),hn.push({age:0,size:1,g:.9,drag:1.5,...u})};function qt(u,v,F){let k=ni(["ball","ball","ring","willow","heart","double"]),B=ni(Di),X=ni(Di),he=k==="heart"||k==="ring"?44:84,xe=K(3.6,5),Be=K(-.5,.5);Vt=1,Ce("boom",.45);for(let Xe=0;Xe<he;Xe++){let Pe=Xe/he*ct*2,gt;if(k==="heart")gt=we(16*ie(Pe)**3,13*yt(Pe)-5*yt(2*Pe)-2*yt(3*Pe)-yt(4*Pe),0).multiplyScalar(xe/15);else if(k==="ring")gt=we(yt(Pe),ie(Pe)*.45,ie(Pe)).multiplyScalar(xe).applyAxisAngle(we(0,0,1),Be);else{let dn=1-2*(Xe+.5)/he,Jn=Oo(1-dn*dn),ur=Xe*2.39996;gt=we(Jn*yt(ur),dn,Jn*ie(ur)).multiplyScalar(xe*K(.86,1.04)*(k==="double"&&Xe%2?.5:1))}let Ht=bt(),$t=bt()<.4;for(let[dn,Jn]of[[1,1],[.93,.62],[.86,.4]])bi({x:u,y:v,z:F,vx:gt.x*dn,vy:gt.y*dn,vz:gt.z*dn,size:Jn,life:k==="willow"?2.2+Ht*.8:1.3+Ht*.6,c:k==="willow"?16765562:k==="double"&&Xe%2?X:B,g:k==="willow"?1.5:.8,twinkle:$t})}}function*wn(){let u=K(-3.5,8),v=K(-24,-18),F=K(4,6)-j.cloud*.8,k={x:u,y:.5,z:v};bt()<.5&&Ce("rocket",.4);for(let B=0;B<1;B+=fe/1.05)k.y=ke(.5,F,1-(1-B)**2),k.x=u+ie(B*9)*.1,bi({x:k.x,y:k.y,z:v,vx:K(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;qt(k.x,k.y,v)}function*li(u){let v=u?18+un(bt()*6):10+un(bt()*4);for(let F=0;F<v;F++)Jt.push({s:wn(),w:0}),bt()<(u?.5:.3)&&Jt.push({s:wn(),w:.25}),yield K(.9,2.2);Zi=K(3,6)}let Jt=[],un=Math.floor;function wi(u){let v=de.sky||ja,F=St.alt<-5&&j.rain<.25&&j.snow<.35&&j.fog<.4&&!v.storm&&!de.still,k=de.show||(e.debug?.show!=null?2:0);F&&k&&!Is.s&&(Zi-=u)<=0&&(Is.s=li(k===2),Is.w=0,de.show=0,e.shown?.()),F||(Is.s=null),Is.s&&q(Is,u);for(let he=Jt.length-1;he>=0;he--)q(Jt[he],u),Jt[he].s||Jt.splice(he,1);Vt=Ot(0,Vt-u*1.6);let B=1-nt((j.cloud-.6)/.4)*.45,X=0;for(let he=hn.length-1;he>=0;he--){let xe=hn[he];if(xe.age+=u,xe.age>xe.life){hn.splice(he,1);continue}let Be=Math.exp(-xe.drag*u);xe.vx*=Be,xe.vy=xe.vy*Be-xe.g*u,xe.vz*=Be,xe.x+=xe.vx*u,xe.y+=xe.vy*u,xe.z+=xe.vz*u;let Xe=xe.age/xe.life,Pe=xe.size*(1-Xe*Xe)*(xe.twinkle&&Xe>.5?.45+.55*Mn(ie(xe.age*31)):1);bn.position.set(xe.x,xe.y,xe.z),bn.scale.setScalar(Ot(.01,Pe)),bn.updateMatrix(),Je.setMatrixAt(X,bn.matrix),Je.setColorAt(X,Fr.set(Xe<.06?16777215:xe.c).multiplyScalar(B)),X++}Je.count=X,X&&(Je.instanceMatrix.needsUpdate=!0,Je.instanceColor.needsUpdate=!0)}function Qa(u,v,F){if(!u.asleep){if(u.away){ae>u.away&&(u.away=0,u.root.visible=!0,u.pos.set(-4.6,0,.5),u.go(-2.2,.7,1.1),u.think=ae+4,ft(u.pos,6));return}if(ee&&ee.seen&&!ee.gone){if(u!==ee.cargo){u.want=0,u.eat=null;let k=u.pos.x-ee.pos.x,B=ee.beam>.02&&on(k,u.pos.z-ee.pos.z)<.95&&!(u.chad&&qe);B&&!u.busy?u.go(u.pos.x+(k<0?-.5:.5),nt(u.pos.z,-.6,1.5),1.3):B||(u.goal=null),u.gaze=1,u.startled=1,_e(u,ee.pos.x+.01,ee.pos.z+.4)}return}if(u.gaze=0,Ee||de.stage===3&&!de.caught&&m&&on(u.pos.x-m.pos.x,u.pos.z-m.pos.z)<.95){let k=u.pos.x-m.pos.x,B=u.pos.z-m.pos.z,X=on(k,B)||1;X<1.25&&u.think<ae&&(u.think=ae+.5,u.go(nt(u.pos.x+k/X*1.4+K(-.4,.4),-3.4,2.4),nt(u.pos.z+B/X*1.1+K(-.4,.4),-1.3,1.5),1.9),Zt(u,2),u.startled=1,bt()<.4&&u.jump(1.8));return}if(G&&G.includes(u)){u.startled=0;return}if(u.chad||(u.startled=0),u.seated&&!u.held&&!qe){if(u.eat&&ae>u.eat.until&&(u.eat=null),u.eat?_e(u,u.eat.x,Ie.z+.8):ae>u.think&&(u.think=ae+K(2.5,5),!u.joy&&!u.startled&&(u.pecks=ae+K(1.2,2.4))),u.want=!u.startled&&!u.joy&&(u.eat||u.pecks>ae)&&ie(ae*3.4)>-.1?1:0,u.peck>.8&&bt()<F*5){let k=u.pos.x+ie(u.h)*.36,B=u.pos.z+yt(u.h)*.36,X=M.k.grain.list.find(he=>he.landed&&on(he.x-k,he.z-B)<.4);X&&(X.gone=!0),M.add("grain",k,.08,B,K(-.4,.4),K(.5,1),K(0,.4),1.6,{size:.8})}return}if(u.eat){let k=on(u.eat.x-u.pos.x,u.eat.z-u.pos.z);if(ae>u.eat.until)u.eat=null,u.want=0;else if(k>.22)u.busy||u.go(u.eat.x,u.eat.z,u.chad?.9:1.15),u.want=0;else{if(u.goal=null,u.want=ie(ae*(u.chad?4.2:6)+v*1.7)>-.1?1:.1,u.want===1&&bt()<F*5){let B=M.k.grain.list.find(X=>X.landed&&on(X.x-u.pos.x,X.z-u.pos.z)<.55);B&&(B.gone=!0)}bt()<F*.5&&(u.eat.x+=K(-.25,.25))}return}if(!(u.held||u.chad&&(!m.home&&!On||qe))){if(ae>u.think)if(u.think=ae+K(1.4,4.5),bt()<.5){let B=u.chad?Ie:v>3?ge[0].pos:u.home;u.go(nt(B.x+K(-1.1,1.1),-3.5,2.5),nt(B.z+K(-.6,.6),-1.4,1.5),K(.35,.7))}else u.pecks=ae+K(.6,1.6);u.want=!u.busy&&u.pecks>ae&&ie(ae*8+v)>0?1:0}}}function Np(){let u=Re().filter(v=>!v.held&&!v.away);for(let v=0;v<u.length;v++){for(let F=v+1;F<u.length;F++)Fp(u[v],u[F],u[v].seated?.62:.42);if(u[0].seated&&v>0){let F=u[v].pos,k=F.x-Ie.x;F.z>Ie.z&&Mn(k)<.5&&(F.x+=(k<0?-1:1)*.012)}if(ut.visible&&u[v].tub!=="in"&&u[v].tub!=="hop"&&Bo(u[v].pos,Ae,.56),!qe||!u[v].chad){let F=m.pos,k=u[v].pos.x-F.x,B=u[v].pos.z-F.z,X=on(k,B)||1,he=u[v].chad?.45:.42;X<he&&m.act!=="lift"&&(u[v].pos.x+=k/X*(he-X)*.3,u[v].pos.z+=B/X*(he-X)*.3);let xe=u[v].pos.x-2.75,Be=u[v].pos.z-1.2,Xe=on(xe,Be)||1;if(Xe<.62&&(u[v].pos.x+=xe/Xe*(.62-Xe)*.4,u[v].pos.z+=Be/Xe*(.62-Xe)*.4),qe){let Pe=u[v].pos.x-.45,gt=u[v].pos.z-.45,Ht=on(Pe,gt)||1;Ht<1.05&&(u[v].pos.x+=Pe/Ht*(1.05-Ht)*.4,u[v].pos.z+=gt/Ht*(1.05-Ht)*.4)}}}}function Bo(u,v,F){let k=u.x-v.x,B=u.z-v.z,X=on(k,B)||1;X<F&&(u.x+=k/X*(F-X)*.35,u.z+=B/X*(F-X)*.35+.002)}function Up(){if(T.pos.copy(Ie),T.held||qe||m.act==="lift")return;let u=m.pos.x-Ie.x,v=m.pos.z-Ie.z,F=on(u,v)||1;F<.52&&(m.pos.x+=u/F*(.52-F)*.4,m.pos.z+=v/F*(.52-F)*.4)}function Fp(u,v,F){let k=u.pos.x-v.pos.x,B=u.pos.z-v.pos.z,X=on(k,B)||1;if(X<F){let he=(F-X)/X*.25;u.chad||(u.pos.x+=k*he,u.pos.z+=B*he),v.chad||(v.pos.x-=k*he,v.pos.z-=B*he)}}let Or=new Set,el=we(-3.86,0,-2.75),Rh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],nr=u=>u.chad?"chad":`hen${ge.indexOf(u)}`,Ch=()=>de.hour>=22||de.hour<8,Ho=()=>de.hour>=6&&de.hour<8,Go=u=>Ch()&&!(Ho()&&Or.has(u)),zr=!1,Vo=0,Fd=0,Wo=(u,v,F=1)=>{for(let k=0;k<F;k++)M.add("zed",u.x+.15+k*.12,v+k*.16,u.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+k*.25,grow:.25})},Xo=u=>Ce(u.chad?Ts.indexOf("tall")<=de.form?ni(["cluck","crow"]):de.form<2?"peep":"cluck":u===ge[1]?"crow":ge.indexOf(u)>2?"peep":"cluck",u===ge[1]||u.chad?.5:.6);function Od(u){u.asleep=!0,u.bedAt=u.upAt=0,Object.assign(u,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:K(-.6,.6)})}function Ih(u){u.asleep=!1,u.bedAt=u.upAt=0,u.think=ae+K(1,2.5),u.actAt=.7,u.sq.kick(1.4),Ho()&&(Or.add(nr(u)),e.woke?.(nr(u))),u.chad&&Mi()}function Op(){Ch()&&(Go("joe")&&!de.still&&(m.home=!0,m.pos.copy(el)),Re().forEach((u,v)=>{Go(nr(u))&&(v?(u.pos.set(Rh[v-1][0],0,Rh[v-1][1]),u.h=K(-.7,.7)):u.seated||(u.pos.set(.45,0,.45),u.h=.2),Od(u),u.sl=1)}))}function*zp(){m.hold(),m.do("yawn","yawn"),m.look=null,yield 2.4,m.do("idle","sleepy"),m.go(-3.1,-.9,.9),yield Qe(m),m.go(el.x,el.z,.75),Vo=1,yield Qe(m),m.home=!0,zr=!1,m.goal=null,yield .25,Vo=0,Ce("knock",.25),Mi()}function*kp(){Vo=1,Ce("knock",.3),yield .5,m.home=!1,m.pos.copy(el),m.h=.6,m.hold(),m.do("idle","sleepy"),m.look=null,m.go(-3.1,-.9,.8),yield Qe(m),Vo=0,m.go(-1.9,.3,.8),yield Qe(m),m.faceH=.25,m.do("yawn","yawn"),yield 2.5,m.do("wave",m.stage===3?"evilgrin":"smile"),yield 1.8,Mi()}function*Bp(){for(;;){if(m.home){yield 1;continue}m.hold(),m.do("idle",m.stage===3?"sneak":"smile"),m.go(K(-2.4,-.7),K(-.5,.7),.6),yield Qe(m),m.faceH=.3,m.do(ni(["wave","yawn"]),ni(["smile","yawn"])),yield 2.4,m.do("idle","smile"),yield K(1,3)}}let Yn=(()=>{let u=k=>{let B=Object.assign(document.createElement("canvas"),{width:128,height:112}),X=B.getContext("2d");X.fillStyle="#ffffff";for(let[xe,Be,Xe]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])X.beginPath(),X.arc(xe,Be,Xe,0,7),X.fill();X.font="44px sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillStyle="#000",X.fillText(k,67,47);let he=new Hs(B);return he.colorSpace=zn,he},v=new Ct(new Ii(1.05,.92),ls(new vn({fog:!1,toneMapped:!1,opacity:0}))),F={};return v.visible=!1,v.renderOrder=5,r.add(v),{m:v,who:null,t:0,next:2,start(k){let B=ni(k.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);this.icon=B,v.material.map=F[B]??(F[B]=u(B)),v.material.needsUpdate=!0,this.who=k,this.t=0}}})();function Hp(u){!ee&&!Cs.s&&!de.still&&(Re().forEach((k,B)=>{let X=nr(k),he=Go(X);if(he&&!k.asleep){if(k.chad?!m.home||k.held||k.tub:k.away)return;k.bedAt||(k.bedAt=ae+(k.chad?1.5:K(1,9))),ae>k.bedAt&&(B&&!k.bedGo&&(k.bedGo=ae+6,k.eat=null,k.go(...Rh[B-1],.5)),(!B||!k.busy||ae>k.bedGo)&&(k.bedGo=0,Od(k),k.chad&&Mi()))}!he&&k.asleep&&(k.upAt||(k.upAt=ae+(k===ge[1]?.6:K(1.5,7))),ae>k.upAt&&(Ih(k),k===ge[1]&&Ce("crow",.45)))}),Go("joe")&&!m.home&&!zr&&!T.held&&(zr=!0,Mi()),!Go("joe")&&m.home&&!m.up&&(m.up=!0,st=kp(),Le=T.asleep?.2:K(1,3)),m.home||(m.up=!1)),f.door.rotation.y=zt(f.door.rotation.y,-1.9*Vo,6,u);let F=Re().filter(k=>k.asleep);if((Fd-=u)<0){if(Fd=K(1,2.2),F.length){let k=ni(F);k!==Yn.who&&Wo(k.pos,k.height+.05)}m.home&&bt()<.6&&Wo(we(-3.6,0,-2.6),2.6,2)}if(Yn.who){let k=Yn.who,B=(Yn.t+=u)/4.6;if(B>=1||!k.asleep)Yn.who=null,Yn.m.visible=!1,Yn.next=K(1.5,4);else{let X=Es(B,.2);Yn.m.visible=!0,Yn.m.material.opacity=X*.92,Yn.m.scale.setScalar(.55+X*.35),Yn.m.position.set(k.pos.x+.42,k.height+.42+ie(ae*1.4)*.03,k.pos.z+.1),Yn.m.quaternion.copy(o.quaternion)}}else F.length&&(Yn.next-=u)<0&&Yn.start(bt()<.5&&T.asleep?T:ni(F))}let tl=new tr(120,5),Ps={on:null,s:null,w:0},ir={s:null,w:0},nl={s:null,w:0},qo=0,sr=0,zd=(u,v)=>{let F=je(P(ye(.15,.14,.21,u,{detail:1}),0,.16,-.02),P(ye(.115,.11,.12,u,{detail:1}),0,.29,.17),P(ye(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let k of[-1,1])F.add(P(rn(.02,ue.ink),k*.062,.32,.262),P(ye(.05,.035,.09,v,{detail:0}),k*.09,.04,.06));return F},Gp={rabbit(){let u=zd(15786703,14732466);for(let v of[-1,1])u.add(P(ye(.034,.14,.024,15786703,{detail:1}),v*.05,.48,.13,-.16,0,v*-.16),P(ye(.018,.1,.014,15771808,{detail:1}),v*.052,.48,.152,-.16,0,v*-.16));return u.add(P(ye(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),u},mouse(){let u=zd(11117480,14264736);for(let v of[-1,1])u.add(P(ye(.07,.07,.02,13219e3,{detail:1}),v*.09,.4,.14));return u.add(Rt([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),u.scale.setScalar(.72),u},frog(){let v=je(P(ye(.16,.11,.17,6273098,{detail:1}),0,.12,0),P(ye(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let F of[-1,1])v.add(P(ye(.05,.05,.05,6273098,{detail:1}),F*.08,.23,.07),P(rn(.026,ue.ink),F*.082,.24,.108),P(ye(.05,.05,.12,4889658,{detail:0}),F*.16,.06,-.04,0,F*.5));return v},hedgehog(){let u=je(P(ye(.12,.11,.18,15255968,{detail:1}),0,.13,.06),P(rn(.024,ue.ink),0,.13,.25));for(let v of[-1,1])u.add(P(rn(.016,ue.ink),v*.05,.18,.2));for(let v=0;v<34;v++){let F=(Tt(v,1,1)-.5)*2.9,k=Tt(v,1,2)*2-.55,B=we(ie(F),yt(F),0).multiplyScalar(yt(k*.8)).add(we(0,0,-ie(k))).normalize(),X=xn(.035,.15,4,v%3?8017216:6044974,{jitter:0});X.position.set(B.x*.13,.13+B.y*.12,-.04+B.z*.17),X.quaternion.setFromUnitVectors(we(0,1,0),B),u.add(X)}return u}},kr={},Vp=u=>(kr[u]||(kr[u]=je(an(Gp[u](),{ink:.012})),kr[u].visible=!1,r.add(kr[u])),kr[u]),Ni=(()=>{let u=je(P(ye(.13,.12,.19,5214160,{detail:1}),0,0,0),P(ye(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),P(ye(.1,.1,.1,5214160,{detail:1}),0,.09,.17),P(xn(.03,.09,4,ue.beak,{jitter:0}),0,.08,.3,ct/2),P(Ne(.1,.02,.2,3500190),0,.02,-.25,.2));for(let v of[-1,1]){u.add(P(rn(.018,ue.ink),v*.06,.115,.245));let F=Wi("wing",v*.1,.05,0,P(ye(.17,.02,.09,3500190,{detail:1}),v*.15,0,0));F.userData.side=v,u.add(F)}return an(u,{ink:.012}),u.visible=!1,r.add(u),u})();function*kd(u){let v=u.x>0?-1:1,F=u.clone(),k=we(u.x+v*2.4,u.y+.5,An(u.z+2.6,-1)),B=we(u.x+v*9,u.y+3.4,u.z-3);Ni.visible=!0,Ce("chirp",.6);for(let X=0;X<1;X+=fe/3.4){let he=F.clone().lerp(k,An(1,X*1.6)).lerp(k.clone().lerp(B,X),X);he.y+=ie(X*15)*.09,Rn.copy(he).sub(Ni.position),Ni.position.copy(he),X>.01&&(Ni.rotation.y=As(Ni.rotation.y,Fn(Rn.x,Rn.z),8,fe)),Ni.children.forEach(xe=>{xe.userData.side&&(xe.rotation.z=xe.userData.side*ie(ae*24)*.8)}),yield 0}Ni.visible=!1}function*Wp(u,v,F){let k=Vp(u),B=v>0?1:-1;Ps.on=u,k.visible=!0;let X=v,he=F,xe=-B*.3,Be=u==="hedgehog"?.95:1,Xe=function*(Pe,gt,Ht,$t){let dn=X,Jn=he,ur=Fn(Pe-dn,gt-Jn);Ce("boing",.25);for(let $n=0;$n<1;$n+=fe/$t){xe=As(xe,ur,14,fe),X=ke(dn,Pe,$n),he=ke(Jn,gt,$n);let Gr=ie($n*ct)*Ht,Vr=1+(Gr/(Ht||1)-.4)*.22;k.position.set(X,Gr,he),k.rotation.set(($n-.5)*.5,xe,0),k.scale.set(Be*(1.1-Vr*.1),Be*Vr,Be),yield 0}};sr=1,yield*Xe(v+B*.1,F+.35,.5,.42),k.scale.setScalar(Be);for(let Pe=0;Pe<1;Pe+=fe/1.5)xe=As(xe,ie(Pe*6)*.5,5,fe),k.rotation.set(0,xe,ie(Pe*12)*.05),k.scale.y=Be*(1+ie(Pe*19)*.03),yield 0;if(u==="frog"&&Ce("ribbit",.4),u==="hedgehog"){let Pe=X,gt=he;for(let Ht=0;Ht<1;Ht+=fe/2.6)X=Pe+B*Ht*1.9,he=gt-Ht*.5,xe=As(xe,B*1.8,6,fe),k.position.set(X,0,he),k.rotation.set(0,xe,ie(Ht*40)*.07),yield 0}else for(let Pe=0;Pe<4;Pe++)yield*Xe(X+B*.62,he-.16,.32,.36),yield .05;f.poke.value.x=X,f.poke.value.y=he,sr=.8,Ce("rustle",.3);for(let Pe=0;Pe<1;Pe+=fe/.25)k.scale.setScalar(Be*Ot(.01,1-Pe)),yield 0;k.visible=!1,Ps.on=null}function*Xp(u,v){let F=Kd(u,v),k=u>ds/2?-1:1;for(let B=0;B<1;B+=fe/1.1){F.x+=k*fe*7,F.y-=fe*2.1;for(let X=0;X<2;X++)bi({x:F.x+K(-.05,.05),y:F.y+K(-.05,.05),z:F.z,vx:k*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:X?13623551:16774080});yield 0}}let il=(u,v,F,k,B)=>{for(let X=0;X<F;X++)M.add(u,v.x+K(-k,k),v.y+K(-k,k)*.6,v.z+K(0,k),K(-.4,.4),K(-.2,.8),K(0,.5),K(1.2,2.4),{g:3,drag:1.5,sway:.4,...B})},qp={tree(u,v){if(u.busy=1.6,u.swing.kick(.62),Ce("rustle",.5),_i*u.snow>.3){Bd(u,v,1);return}il("leaf",v,7,.8*u.size,{g:1.6});let F=f.apples.filter(k=>k.tr===u&&k.state==="on");for(let k=0;k<2&&F.length;k++){let B=F.splice(Math.floor(bt()*F.length),1)[0];B.state="wait",B.t=.2+k*.3}!ir.s&&!ge[0].asleep&&bt()<.6&&(Ni.position.copy(v),ir.s=kd(v),ir.w=.15)},pine(u,v){u.busy=1.4,u.swing.kick(.5),Ce("rustle",.35),_i*u.snow>.3?Bd(u,v,.8):il("leaf",v,5,.6,{g:1.6})},pumpkin(u){u.busy=1.1,u.swing.kick(3.4),u.puff.kick(-1.6),Ce("thock",.5)},can(u){u.busy=1.3,u.swing.kick(2.6),Ce("tink",.35),cs("water")},fire(u){u.busy=.8,Wd()&&cs(bt()<.5?"guitar":"roast"),Ji>.1?(ar=1,Ce("crackle",.5),Dh(16)):(u.puff.kick(-1),Ce("thock",.3),ft(Ln,5,"dust",.7))},trough(u,v){u.busy=.8,cs("water"),u.puff.kick(-1.2),Ce("plop",.45);for(let F=0;F<14;F++)M.add("drop",v.x+K(-.4,.4),.35,v.z,K(-.7,.7),K(1.2,2.4),K(0,.7),1,{splash:!0,size:1.1})},barn(u){u.busy=1.6;let v=_i*u.snow>.3;if(v){u.snow=0;let F=we(-3.7,2.7,-2.6);for(let k=0;k<34;k++)M.add("snow",F.x+K(-1.6,1.4),F.y+K(-.5,.5),F.z+K(-.6,.4),K(-.3,.5),K(-.4,.3),K(.2,1),K(1,1.8),{size:K(.8,2.2),g:6});Ce("whoosh",.4)}if(m.home&&!m.up){Ho()?(Or.add("joe"),e.woke?.("joe"),Ce("knock",.5),u.puff.kick(1)):(u.puff.kick(-.5),u.swing.kick(.12),Wo(we(-3.6,0,-2.6),2.6,3),Ce("snore",.6));return}u.puff.kick(.9),Ce("knock",.5),!v&&bt()<.6&&Ce("moo",.45)}};function Bd(u,v,F){u.snow=0,il("snow",v,16,.8*F,{size:1.3,g:5,sway:0})}function Hd(u){u.asleep||u.held||(u.pokes=(u.pokes||[]).filter(v=>ae-v<2.6),u.pokes.push(ae),u.pokes.length>=3?(u.pokes=[],cs("cuddle",u)):u.pokes.length===1&&vi!=="cuddle"&&!(Li&&Li.name==="cuddle")&&cs("feed"))}function Yp(u){if(u!==ee?.cargo&&Hd(u),!(u.lock>ae||u.held)){if(u.lock=ae+1.1,u.asleep){Ho()?(Ih(u),Xo(u),u===ge[1]&&ge.forEach(v=>{v.asleep&&(v.upAt=ae+K(.8,2.5),Or.add(nr(v)),e.woke?.(nr(v)))})):(u.nudge(),Wo(u.pos,u.height+.05),Ce("snore",.3));return}Xo(u),u!==ee?.cargo&&(u.busy||Qt(u,0),u===ge[1]?(u.gaze=1,u.lock=ae+1.8,u.crowTo=ae+1.1,u.sq.kick(1.6)):(u.jump(1.9),Zt(u,2)))}}function Zp(u,v){if(!ds||!m)return"";o.updateMatrixWorld();let F=(Pe,gt,Ht=20)=>{let[$t,dn]=Jo(Pe);return on($t-u,dn-v)/Ot(Ht,gt*jd(Pe))},k=null,B=1;for(let Pe of ge){if(Pe.away||Pe.held)continue;let gt=F(we(Pe.root.position.x,Pe.root.position.y+Pe.height*.5,Pe.root.position.z),Pe.height*.7,22);gt<B&&(B=gt,k=Pe)}let X=null;for(let Pe of f.pieces){let gt=we(Pe.g.position.x,Pe.g.position.y+Pe.h,Pe.g.position.z),Ht=F(gt,Pe.r,14),$t=Pe.r<.6;Ht<1&&(!X||$t&&X.o.r>=.6||$t===X.o.r<.6&&Ht<X.d)&&(X={o:Pe,c:gt,d:Ht})}if(k&&!(X&&X.o.r<.6&&X.d<B))return Yp(k),nr(k)==="hen1"?"rooster":ge.indexOf(k)>2?"chick":"hen";if(X)return X.o.busy<=0&&qp[X.o.kind](X.o,X.c),X.o.kind;if(ut.visible&&F(we(Ae.x,.3,Ae.z),.42,18)<1)return T.tub||(Ce("thock",.35),rt()&&cs("nap")),"bucket";if(F(f.sails.position,.95)<1)return qo<1&&(qo=9,Ce("whoosh",.35)),"mill";if(F(we(-2.1,1.1,-2.55),.2,18)<1)return Br<.2&&(Br=1,Ce("tink",.25)),"lantern";let he=rm(u,v);if(he&&he[1]>-7){let[Pe,gt]=he;if(Ka(Pe,gt)<1.1){ft(we(Pe,0,gt),4,"dust",.8);{let Ht=ge.filter($t=>!$t.asleep&&!$t.away&&!$t.held&&!$t.eat&&!ee&&!Ee).sort(($t,dn)=>on($t.pos.x-Pe,$t.pos.z-gt)-on(dn.pos.x-Pe,dn.pos.z-gt))[0];Ht&&(Ht.go(nt(Pe,-3.4,2.4),nt(gt,-1.3,1.6),1.1),Ht.think=ae+3,Ht.pecks=ae+3)}return"yard"}if(sr<.15){if(f.poke.value.set(Pe,gt,0,0),sr=1,Ce("rustle",.35),ge[0].asleep||St.alt<-7)for(let Ht=0;Ht<6;Ht++)M.add("fly",Pe+K(-.4,.4),.2,gt+K(-.3,.3),K(-.3,.3),K(.2,.6),K(-.2,.2),K(2,4),{g:0,sway:.4,flat:!0});!ge[0].asleep&&!Ps.s&&_i<.3?(Ps.s=Wp(ni(j.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),nt(Pe,-4.4,4.4),nt(gt,-2,2.3)),Ps.w=.12):_i>=.3&&il("snow",we(Pe,.2,gt),8,.3,{size:.8,sway:0})}return"grass"}let xe=null,Be=1;for(let Pe of f.clouds)if(Pe.visible){let gt=F(Pe.position,1.9*Pe.scale.x,16);gt<Be&&(Be=gt,xe=Pe)}if(xe){let Pe=xe.userData;if(!(Pe.rush>.3)&&(Pe.rush=2.6,(Pe.sq??(Pe.sq=new tr(90,5))).kick(-1.6),Ce("whoosh",.2),j.rain>.1))for(let gt=0;gt<12;gt++)M.add("drop",xe.position.x+K(-1.5,1.5),xe.position.y-.8,xe.position.z,0,-1,0,1.5,{size:4});return"cloud"}let Xe=om();if(Xe&&on(Xe[0]-u,Xe[1]-v)<Ot(20,Xe[2])){if(Mn(tl.v)<.2){tl.kick(2.2),Ce("sparkle",.35);let Pe=Kd(Xe[0],Xe[1]);for(let gt=0;gt<10;gt++)bi({x:Pe.x,y:Pe.y,z:Pe.z,vx:ie(gt*.63)*2.2,vy:yt(gt*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return St.alt<-2?"moon":"sun"}return St.alt<-5&&!nl.s?(nl.s=Xp(u,v),nl.w=0,Ce("sparkle",.35)):St.alt>=-5&&!ir.s&&(Ni.position.set(u>ds/2?5:-5,4.4,-7),ir.s=kd(Ni.position.clone()),ir.w=0),"sky"}let Br=0;function Jp(u){qo=zt(qo,0,.9,u),Br=zt(Br,0,1.4,u),sr=zt(sr,0,1.7,u),f.poke.value.z=sr*1.4,f.poke.value.w+=u,tl.step(u);for(let v of f.pieces){if(v.busy-=u,v.snow=An(1,v.snow+u/45),!v.busy&&!v.swing.v)continue;v.g.rotation.z=v.turn+v.swing.step(u)*(v.kind==="tree"||v.kind==="pine"?1:.8);let F=v.puff.step(u)+(v.kind==="barn"&&m.home?ie(ae*1.3)*.008:0);v.g.scale.set(v.size*(1-F*.4),v.size*(1+F),v.size*(1-F*.4))}{let v=_i*f.house.snow;f.cap.visible=v>.12,f.cap.scale.set(1,ke(.95,1,nt(v)),1)}for(let v of f.clouds)v.userData.rush&&(v.userData.rush=zt(v.userData.rush,0,.7,u),v.userData.sq.step(u));for(let v of[Ps,ir,nl])v.s&&q(v,u);ge.forEach(v=>{v.crowTo&&ae>v.crowTo?(v.crowTo=0,v.gaze=0):v.crowTo&&(v.gaze=1)}),f.apples.forEach((v,F)=>{v.t-=u;let k=v.size,B=1;if(v.state==="on"||v.state==="wait"||v.state==="grow")v.tr.g.updateWorldMatrix(!1,!1),v.pos.copy(v.on),v.tr.g.localToWorld(v.pos),v.state==="wait"&&v.t<0&&(v.state="fall",v.t=K(12,18),v.v.set(K(-.5,.5),.3,K(.5,1.1))),v.state==="grow"&&(B=nt(1+v.t/4),(v.t<-4||B>=1&&v.t>0)&&(v.state="on"),B=nt(-v.t/4),B>=1&&(v.state="on"));else{v.v.y-=9*u,v.pos.addScaledVector(v.v,u);let X=Lr(v.pos.x,v.pos.z)+.09*k;v.pos.y<X&&(v.pos.y=X,v.v.y<-1.2&&Ce("thock",.12),v.v.y=v.v.y<-.8?v.v.y*-.38:0,v.v.x*=1-An(1,u*1.4),v.v.z*=1-An(1,u*1.4)),B=nt(v.t),v.t<0&&(v.state="grow",v.t=0)}v.show=B*(_i>.4&&v.state!=="fall"?0:1),$.position.copy(v.pos),$.rotation.set(v.pos.z*8,0,-v.pos.x*8),$.scale.setScalar(Ot(.001,k*v.show)),$.updateMatrix(),f.red.setMatrixAt(F,$.matrix),$.scale.setScalar(1),$.rotation.set(0,0,0)}),f.red.instanceMatrix.needsUpdate=!0}let rr=we(-2.75,.3,-6.4),or={on:"",up:0},sl=an(je(Rt([0,0,0],[0,5.1,0],.04,15262940),P(ye(.08,.08,.08,ue.gold,{detail:1}),0,5.14,0)),{ink:.012});P(sl,rr.x,rr.y,rr.z),sl.visible=!1,r.add(sl);function Gd(u){let v=u==="cn"?480:640,F=320,k=Object.assign(document.createElement("canvas"),{width:v,height:F}),B=k.getContext("2d"),X=(xe,Be,Xe,Pe,gt,Ht)=>{B.beginPath();for(let $t=0;$t<Pe*2;$t++){let dn=Ht+$t*ct/Pe,Jn=$t%2?Xe*gt:Xe;B.lineTo(xe+ie(dn)*Jn,Be-yt(dn)*Jn)}B.closePath(),B.fill()};if(u==="cn"){B.fillStyle="#ee1c25",B.fillRect(0,0,v,F),B.fillStyle="#ffff00",X(80,80,48,5,.382,0);for(let[Be,Xe]of[[10,2],[12,4],[12,7],[10,9]])X(Be*16,Xe*16,16,5,.382,Fn(5-Be,Xe-5));return k}B.fillStyle="#00008b",B.fillRect(0,0,v,F),B.save(),B.beginPath(),B.rect(0,0,320,160),B.clip();let he=(xe,Be)=>{B.strokeStyle=xe,B.lineWidth=Be,B.beginPath(),B.moveTo(0,0),B.lineTo(320,160),B.moveTo(320,0),B.lineTo(0,160),B.stroke()};he("#fff",32),B.save(),B.beginPath();for(let[xe,Be]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(Xe=>Xe.length))B.moveTo(xe,Be);for(let xe of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])B.moveTo(160,80),B.lineTo(xe[0],xe[1]),B.lineTo(xe[2],xe[3]),B.closePath();B.clip(),he("#e4002b",21.4),B.restore(),B.fillStyle="#fff",B.fillRect(0,53.3,320,53.4),B.fillRect(133.3,0,53.4,160),B.fillStyle="#e4002b",B.fillRect(0,64,320,32),B.fillRect(144,0,32,160),B.restore(),B.fillStyle="#fff",X(160,240,48,7,4/9,0);for(let[xe,Be,Xe,Pe]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])X(xe,Be,Xe,Pe,Pe===5?.382:4/9,0);return k}let Zn=null;function $p(u){let v=de.sky&&de.sky.flag||"";if(v!==or.on&&(or.on=v,or.up=Ls?0:.35,Zn&&(Zn.removeFromParent(),Zn.geometry.dispose(),Zn.material.map.dispose(),Zn.material.dispose(),Zn=null),sl.visible=!!v,v)){let B=new Hs(Gd(v));B.colorSpace=zn,B.anisotropy=4;let X=v==="cn"?1.65:2;Zn=new Ct(new Ii(X,v==="cn"?1.1:1,16,4).translate(X/2,0,0),new En({map:B,side:Kt,roughness:.9,emissive:16777215,emissiveMap:B,emissiveIntensity:.22})),Zn.userData.len=X,Zn.frustumCulled=!1,r.add(Zn)}if(v&&(or.up=An(1,or.up+u/14)),!Zn)return;Zn.position.set(rr.x+.04,rr.y+ke(1.6,4.5,qn(or.up)),rr.z);let F=Zn.geometry.attributes.position,k=Zn.userData.len;for(let B=0;B<F.count;B++){let X=F.getX(B)/k,he=An(1,X*1.6);F.setZ(B,ie(X*7-ae*3.2)*.13*he)}F.needsUpdate=!0,Zn.rotation.z=-.1+ie(ae*.9)*.03}let jp=[16742946,16758062,16773280].map(u=>new vn({color:u,fog:!1,toneMapped:!1})),Yo=je(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([u,v,F,k,B])=>{let X=P(new Ct(new Gs(F,k,6).translate(0,k/2,0),jp[B]),u,.08,v);return X.userData.r=K(0,6),X}));P(Yo,Ln.x,0,Ln.z);let Ph=P(new Ct(new fn(.13,1).scale(1.2,.4,1.2),new vn({color:16734750,fog:!1})),Ln.x,.05,Ln.z),Vd=P(new qs(16747068,0,6.5,1.35),Ln.x+.05,.75,Ln.z+.15);r.add(Yo,Ph,Vd);let Ji=0,ar=0,Lh=()=>St.alt<.5&&j.rain<.15&&j.snow<.5&&!de.still?m.home||T.asleep&&Ch()?.3:1:0,Wd=()=>Lh()===1,Dh=u=>{for(let v=0;v<u;v++)M.add("spark",Ln.x+K(-.1,.1),K(.3,.5),Ln.z+K(-.08,.1),K(-.2,.2),K(.6,1.5),K(-.1,.1),K(.8,1.8),{g:-.1,sway:.5,drag:.6})};function Kp(u){Ji=Ls?zt(Ji,Lh(),1.2,u):Lh(),ar=zt(ar,0,2,u);let v=Ji>.03;Yo.visible=Ji>.36,Ph.visible=v,E.visible=v;let F=.88+ie(ae*11)*.06+ie(ae*17.3)*.05;Yo.children.forEach((k,B)=>{let X=ae*(5+B*.7)+k.userData.r,he=nt((Ji-.3)/.7)*(1+ar*.5);k.scale.set(he*(1+ie(X*1.3)*.12),he*(.9+ie(X*1.9)*.2),he),k.rotation.set(0,X*.2,ie(X)*.13-j.wind*.2)}),Ph.scale.setScalar(.85+F*.15),Vd.intensity=Ji*F*(7+ar*5),E.material.opacity=Ji*F*(.5+ar*.2),Yo.visible&&(bt()<u*4&&Dh(1),bt()<u*.35&&Ce("crackle",.15))}let Xd=new it(8359167),Qp=new it(5924040),em=new it(16753958),tm=we(-.3,.37,-.88),nm=g.color.clone(),lr={sky:d.color.clone(),earth:d.groundColor.clone(),sun:h.color.clone()},cr=0,us=new it,qd=new it,St={power:3,fill:1.5,front:.95,dir:we(-4,8,6),evil:0,dark:0,alt:45},Ls=!1;function Yd(u){let v=de.sky||ja,F=Ls?1-Math.exp(-1.6*u):1,k=de.caught||de.stage===3?"evil":de.stage===2?"hungry":"";St.alt=ke(St.alt,nt(v.alt,-18,62),F);let B=(v.az??(v.south?90-180*v.track:90+180*v.track))*ct/180,X=ie(B)>.001,he=Nd[X?"am":"pm"],xe=0;for(;xe<he.length-2&&St.alt>he[xe+1].alt;)xe++;let Be=he[xe],Xe=he[xe+1],Pe=nt((St.alt-Be.alt)/(Xe.alt-Be.alt)),[gt,Ht]=Vv[k]||[qd,0],$t=nt((j.cloud-.35)/.65),dn=nt((St.alt+4)/5),Jn=nt((-St.alt-2)/7),ur=.5-.5*yt(v.moon*ct*2),$n=(Dn,dl,fl,pl=1)=>{us.copy(Be[dl]).lerp(Xe[dl],Pe);let dr=us.r*.3+us.g*.55+us.b*.15;us.lerp(qd.setRGB(dr*.62,dr*.68,dr*.77),$t*fl),Ht&&us.lerp(gt,Ht*pl*(.45+.55*Ot(dn,.25))),Dn.lerp(us,F)};$n(l.top.value,"top",.75,.8),$n(l.mid.value,"mid",.75),$n(l.low.value,"low",.8),$n(l.sunC.value,"sun",0,0),$n(lr.sky,"sky",.5,.5),$n(lr.earth,"earth",.5,.4),$n(lr.sun,"sun",.7,.5),$n(r.fog.color,"fog",.7,.7),St.power=ke(St.power,ke(Be.power,Xe.power,Pe)*(1-$t*.6-j.rain*.15)*ke(1,.72+.5*ur,Jn),F),St.fill=ke(St.fill,ke(Be.fill,Xe.fill,Pe)*(1-j.rain*.08),F),St.front=ke(St.front,ke(Be.front,Xe.front,Pe),F);let Gr=St.alt*ct/180,Vr=Math.exp(-((St.alt/7)**2));St.alt>-4.5?Rn.set(yt(Gr)*yt(B),Ot(.28,ie(Gr)),yt(Gr)*ie(B)):Rn.set(.1,.74,-.66);let hl=!X;hl&&St.alt>-4.5&&Rn.lerp(tm,dh.smoothstep(40-St.alt,0,25)),St.rising=X,St.dir.lerp(Rn.normalize().multiplyScalar(11),F),h.intensity=St.power+W*2,d.intensity=St.fill+W*1.6+Vt*.5,g.intensity=St.front;let tf=hl?1-$t*$t:0,Ko=tf*.95*Math.exp(-((St.alt/9)**2))*nt((St.alt+5)/5),nf=nt((St.alt+.6)/2.4);cr=tf*Vr*nt((St.alt+6.5)/5);let cm=X?0:nt(-St.alt/3),sf=hl?nt((St.alt+7)/3):0;d.color.copy(lr.sky).lerp(Xd,.75*Ko),d.groundColor.copy(lr.earth).lerp(Qp,.7*Ko),g.color.copy(nm).lerp(Xd,.3*Ko).lerp(lr.sky,.8*cm),h.color.copy(lr.sun).lerp(em,.6*Ko),g.intensity*=1+.55*cr,d.intensity*=ke(1,ke(1.25,1,nf),sf)*(1+.14*cr),h.intensity*=ke(1,ke(.12,(1+1.3*cr)*(1+.55*Ko),nf),sf),h.position.copy(St.dir).multiplyScalar(1.7),l.sunAt.value.set(hl?St.alt*.004-.2:nt(yt(B)*.08,-.035,.035)-.005,(St.alt+1)*.0155-.068,X?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=X?0:Vr,l.day.value=dn,l.night.value=X?Jn:nt((-St.alt-4.5)/8),l.clear.value=(1-$t*.94)*(1-j.fog*.95);for(let Dn of["low","mid","top"])j.fog>.02&&l[Dn].value.lerp(r.fog.color,j.fog*(Dn==="top"?.6:.95));l.phase.value=v.moon,l.pulse.value=1+Ot(-.3,tl.x),l.south.value=v.south?-1:1,l.time.value=ae,l.flash.value=W,l.moonlight.value=ur;let Wr=Ot(Jn,$t*.35),ul=.94+ie(ae*9)*.03+ie(ae*23)*.02;x.intensity=(11*Wr+Br*14)*ul,w.intensity=4.2*Jn+$t*.8;{let Dn=m.home?T.pos:m.pos;w.position.set(Dn.x+.25,1.55,Dn.z+1.5)}b.material.color.setRGB(ke(.45,1,Wr),ke(.4,.8,Wr),ke(.35,.42,Wr)),y.material.opacity=zt(y.material.opacity,Wr*(m.home?.6:1),3,u),R.forEach(Dn=>{Dn.material.opacity=y.material.opacity*Dn.userData.k*ul}),_i=Ls?zt(_i,v.cover||0,.8,u):v.cover||0,f.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(_i*ke(.3,1,dn)),St.evil=ke(St.evil,k==="evil"?1:0,F),p.color.set(16753736).lerp(us.set(16738890),St.evil),p.intensity=(St.evil*4.5+(1-St.evil)*Wr*(m.home?3:6.5))*ul,P(p,-3.75,1.7,-2.1),ee&&ee.beam>.02&&(p.color.set(10354632),p.intensity=ee.beam*9*ul,p.position.set(ee.pos.x,1.2,ee.pos.z));{let Dn=11.4*((e.debug?.far??Ja)-1);r.fog.near=ke(13,7,j.fog)+Dn,r.fog.far=ke(ke(46,34,j.rain),17,j.fog)+Dn}Id.color.set(16777215).lerp(l.sunC.value,Vr*.55).lerp(us.set(7766170),$t*.8).multiplyScalar(ke(.3,1,dn)),Id.emissive.copy(l.mid.value).multiplyScalar(ke(.5,.75,dn)),f.clouds.forEach((Dn,dl)=>{let fl=nt((j.cloud*11+(j.cloud>.08?1:0)-dl)*1.5);Dn.visible=fl>.02;{let pl=Dn.userData.sq?Dn.userData.sq.x:0,dr=Dn.userData.s*Ot(.01,fl)*(1+$t*.35);Dn.scale.set(dr*(1-pl*.6),dr*(1+pl),dr)}})}let ds=0,Zo=0,hr=An(2,devicePixelRatio||1),si=null,Nh=!1,Xv=1;function Zd(){let u=i.clientWidth,v=i.clientHeight;!u||!v||u===ds&&v===Zo||(ds=u,Zo=v,s.setPixelRatio(hr),s.setSize(u,v,!1),si&&Jd(u,v),o.aspect=u/v,o.updateProjectionMatrix())}let Jd=(u,v)=>{si.size(u*hr,v*hr),si.u.wide.value=1.8*hr},im=()=>{if(cr<.03||Nh)return si?.dispose(),si=null,s.render(r,o);if(!si){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return Nh=!0,s.render(r,o);si=Wv(s);let u=s.getSize(new Me);Jd(u.x,u.y)}Dr.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),si.u.sunP.value.set((Dr.x+1)/2,(Dr.y+1)/2),si.u.k.value=.75*cr,si.u.haze.value=.16*cr,si.render(r,o)},qv=()=>({man:m,chad:T,hens:ge,farm:f,now:St,air:j,sky:l,time:ae,st:de,u:ee,bits:M,snowOn:_i,flash:W,wet:J,puddles:V,glowing:hn,thrown:hs,flag:or,flagPicture:Gd,POLE:rr,CAMP:Ln,SEAT:ii,tub:ut,cage:L,critter:Ps,animals:kr,sparrow:Ni,saucer:Sn,pilot:Xi,rain:N,snow:H,dream:Yn,blaze:ar,rising:St.rising,fire:Ji,hungry:de.stage===2,nest:D,egg:O,egg0:pn,pet:Pt,lamp:An(1,b.material.color.r-.45+Br),pane:y.material.opacity,shake:wt?ie(ae*70)*wt*8:0,empty:sm}),Uh=we(),rl=new Mr,$d=(u,v)=>rl.setFromCamera(new Me(u/ds*2-1,1-v/Zo*2),o),sm=!1,Jo=u=>(Uh.copy(u).project(o),[(Uh.x+1)*.5*ds,(1-Uh.y)*.5*Zo]),jd=u=>Zo*.5/(Math.tan(o.fov*ct/360)*o.position.distanceTo(u)),rm=(u,v)=>{$d(u,v);let F=rl.ray.origin,k=rl.ray.direction,B=k.y<-.001?-F.y/k.y:99;return B<40?[F.x+k.x*B,F.z+k.z*B]:null},Kd=(u,v)=>($d(u,v),rl.ray.at(24,we())),om=()=>{if(St.alt>=-2&&l.sunAt.value.z>=0)return null;let u=we().copy(St.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);return[...Jo(u),3*jd(u)]},ol=(u,v,F,k)=>{let[B,X]=Jo(we(u,v,F));return{x:B,y:X,h:X-Jo(we(u,k,F))[1]}};function al(u){if(fe=u,ae+=u,Zd(),st&&!de.still){let X=0;for(typeof Le=="number"&&(Le-=u);X++<4&&(typeof Le=="function"?Le():Le<=0)&&(Le=st.next().value??0,Le!==0););}[T,...ge].forEach((X,he)=>{Qa(X,he,u),X.faceH!==void 0&&!X.busy&&(X.h=As(X.h,X.faceH,7,u)),X.busy&&(X.faceH=void 0)}),qe?(T.pos.set(.45,0,.45),T.goal=null,T.shake=T.asleep?0:.6,bt()<u*.5&&T.jump(1.5)):T.shake=0,m.faceH!==void 0&&!m.busy&&(m.h=As(m.h,m.faceH,7,u)),m.busy&&(m.faceH=void 0),Hp(u),Jp(u),Np(),Re().forEach(X=>{!X.held&&!X.seated&&Bo(X.pos,Ln,.55)}),m.seat||(Bo(m.pos,Ln,.52),Bo(m.pos,ii,.34)),Kp(u),ut.visible&&Bo(m.pos,Ae,.66),T.seated&&Up(),m.update(u,ae);{let X=ke(1,.66,nt((-1.2-m.pos.z)/1.7));m.root.scale.setScalar(X),m.root.visible=!m.home}if(m.shiver>0?(m.shiver-=u,m.chest.scale.set(1+ie(ae*17)*.015,1,1+ie(ae*17)*.035)):m.chest.scale.setScalar(1),Re().forEach(X=>X.update(u,ae)),Pt&&Pt.held){Pt.lift=An(1,Ot(0,(Pt.lift||0)+u*(Pt.lower?-1.8:1.8)));let X=qn(Pt.lift),he=An(1,.72/Pt.height),xe=m.world(.03,.02,.4);m.root.updateMatrixWorld(!0),Pt.root.position.lerpVectors(Pt.pos,xe,X),Pt.root.scale.setScalar(Pt.scale*ke(1,he,X)),Pt.root.rotation.set(-.12*X,m.h+.35*X,m.torso.rotation.z*1.2*X)}Pt!==T&&T.root.scale.setScalar(zt(T.root.scale.x,T.scale,6,u)),L.position.y=Mt,M.update(u),f.wind.value+=u*(.7+j.wind*2.4),f.sails.rotation.z=f.sails.rotation.z-u*(.35+j.wind*3.2+qo),f.clouds.forEach((X,he)=>{X.position.x+=u*(.05+j.wind*.35+he*.01+(X.userData.rush||0)),X.position.x>24&&(X.position.x=-24)});let v=O;v.rotation.z=de.loot?ie(ae*13)*.13*Ot(0,ie(ae*2.2)):0,v.position.y=de.loot?Mn(ie(ae*3))*.1:0,bt()<u*(de.loot?5:.7)&&M.add("star",2.75+K(-.35,.35),K(.35,.85),1.4,0,K(.1,.35),0,.8,{g:0,size:K(.35,.8),flat:!0}),$p(u),en(u),Ge(u),wi(u),Yd(u),bt()<u*.07&&!Ee&&!ge[0].asleep&&Ce("cluck",.22),St.alt<-7&&j.rain<.05&&j.snow<.05&&bt()<u*3&&M.add("fly",K(-5,5),K(.15,.9),K(-2.5,2.4),K(-.15,.15),K(-.03,.12),K(-.1,.1),K(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),tt=zt(tt,Gt,1.8,u),ht=zt(ht,nt(((m.home?0:m.pos.x)+T.pos.x)/2,-1.2,1.2),1.2,u),wt=Ot(0,wt-u);let F=wt?ie(ae*70)*wt*.12:0,k=nt((o.aspect-1.5)/1.6),B=e.debug?.far??Ja;o.fov=ke(26,20.5,tt),o.position.set(ie(ae*.12)*.35+ht*ke(.25,.7,tt),ke(2.4+(B-1)*1.6,2.2,tt)+F,ke(11.4*B,11.4,tt)-k*.6),o.lookAt(ht*ke(.35,.95,tt)+F,ke(1.74+(B-1)*1.9,1.3,tt),0),o.updateProjectionMatrix(),c.position.copy(o.position)}let am=0,$o=0,ll=0,jo=0,Hr=0,Qd=!1;function cl(){im(),am++%2===0&&e.layout({hero:ol(T.root.position.x,T.root.position.y,T.root.position.z,T.root.position.y+T.height),man:m.home?null:ol(m.pos.x,0,m.pos.z,m.down>.5?.7:2.05*m.root.scale.x),ufo:ee&&ee.seen&&!ee.alert&&!ee.gone?ol(ee.pos.x,ee.pos.y-.3,ee.pos.z,ee.pos.y+.6):null,chest:ol(2.75,0,1.2,.85)})}function ef(u){if(Qd)return;if(ll=requestAnimationFrame(ef),e.paused()){$o=0;return}let v=$o?(u-$o)/1e3:.016;if(!de.still&&!($o&&v<.0145)){$o=u;for(let F=An(.1,v);F>.001;F-=.05)al(An(.05,F));cl(),v<.2&&(jo=jo*.96+v*.04,++Hr>90&&jo>.026&&hr>1?(hr=Ot(1,hr-.35),ds=0,Hr=0):Hr>200&&jo>.03&&si?(Nh=!0,Hr=0):Hr>200&&jo>.036&&h.shadow.mapSize.x>1024&&(h.shadow.mapSize.set(1024,1024),h.shadow.map?.dispose(),h.shadow.map=null,Hr=0))}}let lm=new Promise(u=>t.addEventListener("webglcontextlost",v=>{v.preventDefault(),u()}));return{canvas:t,lost:lm,set(u){let v=de.stage,F=de.caught,k=u.form,B=u.sky?.hat||"",X=u.outfit||"";Object.assign(de,{chase:u.chase,loot:u.loot,still:u.still,ufo:!!u.ufo,show:u.show||0,sky:u.sky?{...ja,...u.sky}:null}),(k!==de.form||B!==de.hat||X!==de.outfit)&&(de.form=k,de.hat=B,de.outfit=X,Dt(k),qe&&Qt(T,.2)),typeof u.hour=="number"&&(de.hour=u.hour),u.awake&&u.awake.forEach(xe=>Or.add(xe));let he=u.caught?3:u.stage;if(de.caught=u.caught,he!==v||u.caught!==F){de.stage=he;let xe=!m;(!m||m.stage!==he)&&kt(he),xe&&m.pos.set(-1.6,0,.4),u.caught&&(xe||u.still)?(qe=!0,L.visible=!0,L.position.set(.45,0,.45),Mt=0,T.h=.2):u.still&&(qe=!1,L.visible=!1),xe&&Op(),Mi()}if(de.still&&(m.h=.45,m.hold(...de.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][he-1]),m.do(["bowl","rub","idle"][he-1],["laugh","hungry","evilgrin"][he-1]),ll)){for(let xe=0;xe<30;xe++)al(.05);cl()}},ufoTap:nn,tap:Zp,poke:()=>Hd(T),asleep:()=>!!(T&&T.asleep),heroTap(){if(T.asleep){Ho()?(Ih(T),Xo(T)):(T.nudge(),Wo(T.pos,T.height+.1,2),Ce("snore",.5));return}Xo(T),T.seated&&T.sq.kick(1.2),T.held||(T.jump(2.5),ft(T.pos,5,"star")),T.joy=1,Z(T.pos,T.height+.15),setTimeout(()=>{T.held||(T.joy=0)},900)},start(){Zd();for(let u=0;u<(de.still?30:1);u++)al(.03);cl(),ll=requestAnimationFrame(ef),i.appendChild(t)},destroy(){Qd=!0,cancelAnimationFrame(ll),t.remove(),si?.dispose(),r.traverse(u=>{u.geometry?.dispose()}),s?.dispose(),s?.forceContextLoss()},picture(u,v,F,k){let B=r.children.map(Be=>[Be,Be.visible]),X=new Gn(21.5,v/F,.5,90),he=u!=="farm";if(this.set({form:4,stage:he?u:1,caught:!1,chase:0,loot:!1,still:!0}),he){m.pos.set(0,0,0),m.h=[.35,.3,.45][u-1],u===3&&m.do("chase","rage"),Ls=!1;for(let Be=0;Be<60;Be++)m.look=null,m.pos.set(0,0,0),m.goal=null,ae=3,m.blink=2,fe=.03,m.update(.03,ae)}Ls=!1,de.stage=1,Ge(1),Yd(1),r.children.forEach(Be=>{Be.isLight||(Be.visible=he?Be===m.root:Be===c||Be===f.root)}),he?(X.position.set(0,1.35,7),X.lookAt(0,1.14,0)):(X.fov=26,X.position.set(0,2.4+(Ja-1)*1.6,11.4*Ja),X.lookAt(0,1.74+(Ja-1)*1.9,0)),X.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(v,F,!1),he&&(r.fog.near=80,r.fog.far=90),s.setClearColor(0,0),s.render(r,X);let xe=t.toDataURL(k,.9);return B.forEach(([Be,Xe])=>{Be.visible=Xe}),ds=0,xe},advance:al,draw:cl,get state(){return{doing:vi,pet:Pt,fire:Ji,sun:h.position,sunAt:l.sunAt.value,farm:f,critter:Ps,awake:Or,snowOn:_i,apples:f.apples,line:G,where:u=>(o.updateMatrixWorld(),Jo(u)),man:m,chad:T,hens:ge,st:de,u:ee,thrown:hs,glowing:hn,golden:!!si,warm:h.color,shade:d.color,mid:l.mid.value,info:s?s.info.render:null}}}}export{vb as mount};
