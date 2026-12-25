/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yf=0,wu=1,Zf=2;var Er=1,Jf=2,Po=3,ai=0,Gn=1,tn=2,Tr=0,Lo=1,Eu=2,Tu=3,Au=4,$f=5;var Ar=100,jf=101,Kf=102,Qf=103,e0=104,t0=200,Pc=201,n0=202,i0=203,Ru=204,Cu=205,s0=206,r0=207,o0=208,a0=209,l0=210,c0=211,h0=212,u0=213,d0=214,$l=0,jl=1,Kl=2,fo=3,Ql=4,ec=5,tc=6,nc=7,Iu=0,f0=1,p0=2,Qi=0,Pu=1,Lu=2,Du=3,Nu=4,Uu=5,Fu=6,Oa=7;var Ou=300,_s=301,Xs=302,za=303,ka=304,po=1e3,Ji=1001,ic=1002,yn=1003,Lc=1004;var zu=1005;var ti=1006,m0=1007;var Rr=1008;var li=1009,ku=1010,Bu=1011,Do=1012,Dc=1013,Hi=1014,si=1015,vi=1016,Nc=1017,Uc=1018,Cr=1020,Hu=35902,Gu=35899,Vu=1021,Wu=1022,Gi=1023,ji=1026,es=1027,Fc=1028,Oc=1029,qs=1030,zc=1031;var kc=1033,Ba=33776,Ha=33777,Ga=33778,Va=33779,Bc=35840,Hc=35841,Gc=35842,Vc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37488,Zc=37489,Wa=37490,Jc=37491,$c=37808,jc=37809,Kc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,lh=37820,ch=37821,hh=36492,uh=36494,dh=36495,fh=36283,ph=36284,Xa=36285,mh=36286;var fa=2300,sc=2301,Zl=2302,uu=2303,du=2400,fu=2401,pu=2402;var g0=3200;var gh=0,x0=1,vs="",kn="srgb",pa="srgb-linear",ma="linear",en="srgb";var Jl=7680;var y0=519,_0=512,v0=513,M0=514,Xu=515,S0=516,b0=517,qu=518,Yu=519,w0=35044;var Zu="300 es",Ei=2e3,mo=2001;function _m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vm.Float16Array=Float16Array);function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){let i=ga("canvas");return i.style.display="block",i}var hf={},go=null;function Ju(...i){let e="THREE."+i.shift();go?go("log",e,...i):console.log(e,...i)}function T0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function vt(...i){i=T0(i);let e="THREE."+i.shift();if(go)go("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=T0(i);let e="THREE."+i.shift();if(go)go("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $i(...i){let e=i.join(" ");e in hf||(hf[e]=!0,vt(...i))}function A0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var R0={[$l]:$l,[Kl]:tc,[Ql]:Ql,[fo]:ec,[jl]:jl,[tc]:Kl,[nc]:nc,[ec]:fo},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,ca=Math.PI/180,xo=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function $u(i,e){return(i%e+e)%e}function Sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bm(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function wm(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs($u(i,e*2)-e)}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cm(i,e){return i+Math.random()*(e-i)}function Im(i){return i*(.5-Math.random())}function Pm(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(i){return i*ca}function Dm(i){return i*xo}function Nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Um(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*d,a*c);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ju(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function C0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ju(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function I0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ju(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xh={DEG2RAD:ca,RAD2DEG:xo,generateUUID:Ir,clamp:Ft,euclideanModulo:$u,mapLinear:Sm,inverseLerp:bm,lerp:ha,damp:wm,pingpong:Em,smoothstep:Tm,smootherstep:Am,randInt:Rm,randFloat:Cm,randFloatSpread:Im,seededRandom:Pm,degToRad:Lm,radToDeg:Dm,isPowerOfTwo:Nm,ceilPowerOfTwo:Um,floorPowerOfTwo:qa,setQuaternionFromProperEuler:Fm,normalize:I0,denormalize:C0},id=class id{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};id.prototype.isVector2=!0;var Me=id,Ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],p=r[o+0],m=r[o+1],g=r[o+2],b=r[o+3];if(h!==b||l!==p||c!==m||d!==g){let _=l*p+c*m+d*g+h*b;_<0&&(p=-p,m=-m,g=-g,b=-b,_=-_);let y=1-a;if(_<.9995){let S=Math.acos(_),I=Math.sin(S);y=Math.sin(y*S)/I,a=Math.sin(a*S)/I,l=l*y+p*a,c=c*y+m*a,d=d*y+g*a,h=h*y+b*a}else{l=l*y+p*a,c=c*y+m*a,d=d*y+g*a,h=h*y+b*a;let S=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=S,c*=S,d*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+d*h+l*m-c*p,e[t+1]=l*g+d*p+c*h-a*m,e[t+2]=c*g+d*m+a*p-l*h,e[t+3]=d*g-a*h-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*d*h+c*m*g,this._y=c*m*h-p*d*g,this._z=c*d*g+p*m*h,this._w=c*d*h-p*m*g;break;case"YXZ":this._x=p*d*h+c*m*g,this._y=c*m*h-p*d*g,this._z=c*d*g-p*m*h,this._w=c*d*h+p*m*g;break;case"ZXY":this._x=p*d*h-c*m*g,this._y=c*m*h+p*d*g,this._z=c*d*g+p*m*h,this._w=c*d*h-p*m*g;break;case"ZYX":this._x=p*d*h-c*m*g,this._y=c*m*h+p*d*g,this._z=c*d*g-p*m*h,this._w=c*d*h+p*m*g;break;case"YZX":this._x=p*d*h+c*m*g,this._y=c*m*h+p*d*g,this._z=c*d*g-p*m*h,this._w=c*d*h-p*m*g;break;case"XZY":this._x=p*d*h-c*m*g,this._y=c*m*h-p*d*g,this._z=c*d*g+p*m*h,this._w=c*d*h+p*m*g;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],p=n+a+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(d-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sd=class sd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sd.prototype.isVector3=!0;var Y=sd,Bh=new Y,df=new Ti,rd=class rd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],p=n[2],m=n[5],g=n[8],b=s[0],_=s[3],y=s[6],S=s[1],I=s[4],R=s[7],T=s[2],w=s[5],f=s[8];return r[0]=o*b+a*S+l*T,r[3]=o*_+a*I+l*w,r[6]=o*y+a*R+l*f,r[1]=c*b+d*S+h*T,r[4]=c*_+d*I+h*w,r[7]=c*y+d*R+h*f,r[2]=p*b+m*S+g*T,r[5]=p*_+m*I+g*w,r[8]=p*y+m*R+g*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,p=a*l-d*r,m=c*r-o*l,g=t*h+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*c-d*n)*b,e[2]=(a*n-s*o)*b,e[3]=p*b,e[4]=(d*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rd.prototype.isMatrix3=!0;var Tt=rd,Hh=new Tt,ff=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pa]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:n,transfer:en,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var Wt=Om();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=ga("canvas")),jr.width=e.width,jr.height=e.height;let s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,yo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var km=0,Vh=new Y,ni=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=ti,o=Rr,a=Gi,l=li,c=i.DEFAULT_ANISOTROPY,d=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ir(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Ou;ni.DEFAULT_ANISOTROPY=1;var od=class od{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],b=l[2],_=l[6],y=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-b)<.01&&Math.abs(g-_)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+b)<.1&&Math.abs(g+_)<.1&&Math.abs(c+m+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,R=(m+1)/2,T=(y+1)/2,w=(d+p)/4,f=(h+b)/4,M=(g+_)/4;return I>R&&I>T?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=f/n):R>T?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((_-g)*(_-g)+(h-b)*(h-b)+(p-d)*(p-d));return Math.abs(S)<.001&&(S=1),this.x=(_-g)/S,this.y=(h-b)/S,this.z=(p-d)/S,this.w=Math.acos((c+m+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var on=od,oc=class extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xa=class extends ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ic=class Ic{constructor(e,t,n,s,r,o,a,l,c,d,h,p,m,g,b,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,h,p,m,g,b,_)}set(e,t,n,s,r,o,a,l,c,d,h,p,m,g,b,_){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=d,y[10]=h,y[14]=p,y[3]=m,y[7]=g,y[11]=b,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*d,m=o*h,g=a*d,b=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=p-b*c,t[9]=-a*l,t[2]=b-p*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*d,m=l*h,g=c*d,b=c*h;t[0]=p+b*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=m*a-g,t[6]=b+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*d,m=l*h,g=c*d,b=c*h;t[0]=p-b*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*d,t[9]=b-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*d,m=o*h,g=a*d,b=a*h;t[0]=l*d,t[4]=g*c-m,t[8]=p*c+b,t[1]=l*h,t[5]=b*c+p,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,g=a*l,b=a*c;t[0]=l*d,t[4]=b-p*h,t[8]=g*h+m,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=m*h+g,t[10]=p-b*h}else if(e.order==="XZY"){let p=o*l,m=o*c,g=a*l,b=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=p*h+b,t[5]=o*d,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*d,t[10]=b*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bm,e,Hm)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Ps.crossVectors(n,di),Ps.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ps.crossVectors(n,di)),Ps.normalize(),vl.crossVectors(di,Ps),s[0]=Ps.x,s[4]=vl.x,s[8]=di.x,s[1]=Ps.y,s[5]=vl.y,s[9]=di.y,s[2]=Ps.z,s[6]=vl.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],p=n[9],m=n[13],g=n[2],b=n[6],_=n[10],y=n[14],S=n[3],I=n[7],R=n[11],T=n[15],w=s[0],f=s[4],M=s[8],F=s[12],D=s[1],L=s[5],O=s[9],N=s[13],H=s[2],W=s[6],$=s[10],X=s[14],ie=s[3],K=s[7],ee=s[11],Te=s[15];return r[0]=o*w+a*D+l*H+c*ie,r[4]=o*f+a*L+l*W+c*K,r[8]=o*M+a*O+l*$+c*ee,r[12]=o*F+a*N+l*X+c*Te,r[1]=d*w+h*D+p*H+m*ie,r[5]=d*f+h*L+p*W+m*K,r[9]=d*M+h*O+p*$+m*ee,r[13]=d*F+h*N+p*X+m*Te,r[2]=g*w+b*D+_*H+y*ie,r[6]=g*f+b*L+_*W+y*K,r[10]=g*M+b*O+_*$+y*ee,r[14]=g*F+b*N+_*X+y*Te,r[3]=S*w+I*D+R*H+T*ie,r[7]=S*f+I*L+R*W+T*K,r[11]=S*M+I*O+R*$+T*ee,r[15]=S*F+I*N+R*X+T*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],p=e[10],m=e[14],g=e[3],b=e[7],_=e[11],y=e[15],S=l*m-c*p,I=a*m-c*h,R=a*p-l*h,T=o*m-c*d,w=o*p-l*d,f=o*h-a*d;return t*(b*S-_*I+y*R)-n*(g*S-_*T+y*w)+s*(g*I-b*T+y*f)-r*(g*R-b*w+_*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],p=e[10],m=e[11],g=e[12],b=e[13],_=e[14],y=e[15],S=t*a-n*o,I=t*l-s*o,R=t*c-r*o,T=n*l-s*a,w=n*c-r*a,f=s*c-r*l,M=d*b-h*g,F=d*_-p*g,D=d*y-m*g,L=h*_-p*b,O=h*y-m*b,N=p*y-m*_,H=S*N-I*O+R*L+T*D-w*F+f*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(a*N-l*O+c*L)*W,e[1]=(s*O-n*N-r*L)*W,e[2]=(b*f-_*w+y*T)*W,e[3]=(p*w-h*f-m*T)*W,e[4]=(l*D-o*N-c*F)*W,e[5]=(t*N-s*D+r*F)*W,e[6]=(_*R-g*f-y*I)*W,e[7]=(d*f-p*R+m*I)*W,e[8]=(o*O-a*D+c*M)*W,e[9]=(n*D-t*O-r*M)*W,e[10]=(g*w-b*R+y*S)*W,e[11]=(h*R-d*w-m*S)*W,e[12]=(a*F-o*L-l*M)*W,e[13]=(t*L-n*F+s*M)*W,e[14]=(b*I-g*T-_*S)*W,e[15]=(d*T-h*I+p*S)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,p=r*c,m=r*d,g=r*h,b=o*d,_=o*h,y=a*h,S=l*c,I=l*d,R=l*h,T=n.x,w=n.y,f=n.z;return s[0]=(1-(b+y))*T,s[1]=(m+R)*T,s[2]=(g-I)*T,s[3]=0,s[4]=(m-R)*w,s[5]=(1-(p+y))*w,s[6]=(_+S)*w,s[7]=0,s[8]=(g+I)*f,s[9]=(_-S)*f,s[10]=(1-(p+b))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Kr.set(s[0],s[1],s[2]).length(),a=Kr.set(s[4],s[5],s[6]).length(),l=Kr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let c=1/o,d=1/a,h=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,t.setFromRotationMatrix(Ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ei,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===Ei)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===mo)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ei,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===Ei)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===mo)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ic.prototype.isMatrix4=!0;var Zt=Ic,Kr=new Y,Ni=new Zt,Bm=new Y(0,0,0),Hm=new Y(1,1,1),Ps=new Y,vl=new Y,di=new Y,mf=new Zt,gf=new Ti,xs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,xf=new Y,Qr=new Ti,us=new Zt,Ml=new Y,na=new Y,Vm=new Y,Wm=new Ti,yf=new Y(1,0,0),_f=new Y(0,1,0),vf=new Y(0,0,1),Mf={type:"added"},Xm={type:"removed"},eo={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0,Bn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new xs,n=new Ti,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Tt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ml.copy(e):Ml.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(na,Ml,this.up):us.lookAt(Ml,na,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(us),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),eo.child=e,this.dispatchEvent(eo),eo.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=e}};Bn.DEFAULT_UP=new Y(0,1,0);var Ot=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let _=t.getJointPose(b,n),y=this._getHandJoint(c,b);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=$u(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yh(o,r,e+1/3),this.g=Yh(o,r,e),this.b=Yh(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function n(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let n=P0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return Wt.workingToColorSpace(Zn.copy(this),e),Math.round(Ft(Zn.r*255,0,255))*65536+Math.round(Ft(Zn.g*255,0,255))*256+Math.round(Ft(Zn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Zn.copy(this),t);let n=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=kn){Wt.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,n=Zn.g,s=Zn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(gr),Ui.s===0&&(Ui.h=gr.h),gr.s===0&&(gr.h=Ui.h);let n=ha(Ui.h,gr.h,t),s=ha(Ui.s,gr.s,t),r=ha(Ui.l,gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new it;it.NAMES=P0;var ya=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mo=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new Y,ds=new Y,Zh=new Y,fs=new Y,to=new Y,no=new Y,Sf=new Y,Jh=new Y,$h=new Y,jh=new Y,Kh=new on,Qh=new on,eu=new on,_a=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),ds.subVectors(n,t),Zh.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(ds),l=Fi.dot(Zh),c=ds.dot(ds),d=ds.dot(Zh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(c*l-a*d)*p,g=(o*d-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kh.setScalar(0),Qh.setScalar(0),eu.setScalar(0),Kh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),ds.subVectors(e,t),Fi.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Fi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,n),no.subVectors(r,n),Jh.subVectors(e,n);let l=to.dot(Jh),c=no.dot(Jh);if(l<=0&&c<=0)return t.copy(n);$h.subVectors(e,s);let d=to.dot($h),h=no.dot($h);if(d>=0&&h<=d)return t.copy(s);let p=l*h-d*c;if(p<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(to,o);jh.subVectors(e,r);let m=to.dot(jh),g=no.dot(jh);if(g>=0&&m<=g)return t.copy(r);let b=m*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(no,a);let _=d*g-m*h;if(_<=0&&h-d>=0&&m-g>=0)return Sf.subVectors(r,s),a=(h-d)/(h-d+(m-g)),t.copy(s).addScaledVector(Sf,a);let y=1/(_+b+p);return o=b*y,a=p*y,t.copy(n).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ia),bl.subVectors(this.max,ia),io.subVectors(e.a,ia),so.subVectors(e.b,ia),ro.subVectors(e.c,ia),!tu(Ym,io,so,ro,bl)))return!1;Ls.subVectors(so,io),Ds.subVectors(ro,so),xr.subVectors(io,ro);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-xr.z,xr.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,xr.z,0,-xr.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-xr.y,xr.x,0];return tu(t,io,so,ro,bl)?(wl.crossVectors(Ls,Ds),t=[wl.x,wl.y,wl.z],tu(t,io,so,ro,bl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Oi=new Y,Sl=new Ai,io=new Y,so=new Y,ro=new Y,Ls=new Y,Ds=new Y,xr=new Y,ia=new Y,bl=new Y,wl=new Y,yr=new Y,Ym=[1,0,0,0,1,0,0,0,1];function tu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yr.fromArray(i,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),d=n.dot(yr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var In=new Y,El=new Me,Zm=0,Pn=class extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=w0,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?ju(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):C0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}};var So=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=new Ai,sa=new Y,nu=new Y,Us=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(nu)),this.expandByPoint(sa.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$m=0,wi=new Zt,iu=new Bn,oo=new Y,fi=new Ai,ra=new Ai,Yi=new Y,Tl=new Y,Al=new Y,Sn=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_m(e)?bo:So)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,fi.min),Al.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(Al)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(Tl.addVectors(fi.min,ra.min),Al.addVectors(fi.max,ra.max),fi.expandByPoint(Tl),fi.expandByPoint(Al)):(fi.expandByPoint(ra.min),fi.expandByPoint(ra.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Yi.fromBufferAttribute(a,c),l&&(oo.fromBufferAttribute(e,c),Yi.add(oo)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new Y,l[F]=new Y;let d=new Y,h=new Y,p=new Y,m=new Me,g=new Me,b=new Me,_=new Y,y=new Y;function S(F,D,L){c[F]=c[D]=c[L]=1,d.fromBufferAttribute(n,F),h.fromBufferAttribute(n,D),p.fromBufferAttribute(n,L),m.fromBufferAttribute(r,F),g.fromBufferAttribute(r,D),b.fromBufferAttribute(r,L),h.sub(d),p.sub(d),g.sub(m),b.sub(m);let O=1/(g.x*b.y-b.x*g.y);isFinite(O)&&(_.copy(h).multiplyScalar(b.y).addScaledVector(p,-g.y).multiplyScalar(O),y.copy(p).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(O),a[F].add(_),a[D].add(_),a[L].add(_),l[F].add(y),l[D].add(y),l[L].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let F=0,D=I.length;F<D;++F){let L=I[F],O=L.start,N=L.count;for(let H=O,W=Math.min(e.count,O+N);H<W;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let R=new Y,T=new Y,w=new Y,f=new Y;function M(F){w.fromBufferAttribute(s,F),f.copy(w);let D=a[F];R.copy(D),R.sub(w.multiplyScalar(w.dot(D))).normalize(),R.lengthSq()===0&&(Math.abs(f.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(f,R).normalize()),T.crossVectors(f,D);let O=T.dot(l[F])<0?-1:1;o.setXYZW(F,R.x,R.y,R.z,O)}for(let F=0,D=n.count;F<D;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,d=new Y,h=new Y;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),b=e.getX(p+1),_=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,_),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,_),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,h=a.normalized,p=new c.constructor(l.length*d),m=0,g=0;for(let b=0,_=l.length;b<_;b++){a.isInterleavedBufferAttribute?m=l[b]*a.data.stride+a.offset:m=l[b]*d;for(let y=0;y<d;y++)p[g++]=c[m++]}return new Pn(p,d,h)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){let p=c[d],m=e(p,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){let m=c[h];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let p=0,m=h.length;p<m;p++)d.push(h[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var su=new Y,jm=new Y,Km=new Tt,zi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=su.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),s=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qm=0,Fs=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Lo,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Cu,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ms=new Y,ru=new Y,Rl=new Y,Cl=new Y,va=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ru.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rl),a=Cl.dot(this.direction),l=-Cl.dot(Rl),c=Cl.lengthSq(),d=Math.abs(1-o*o),h,p,m,g;if(d>0)if(h=o*l-a,p=o*a-l,g=r*d,h>=0)if(p>=-g)if(p<=g){let b=1/d;h*=b,p*=b,m=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ru).addScaledVector(Rl,p),m}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=e.x-o.x,p=e.y-o.y,m=e.z-o.z,g=t.x-o.x,b=t.y-o.y,_=t.z-o.z,y=n.x-o.x,S=n.y-o.y,I=n.z-o.z,R=Math.abs(l),T=Math.abs(c),w=Math.abs(d),f,M,F,D,L,O,N,H,W,$,X,ie;if(R>=T&&R>=w?(F=l,O=h,W=g,ie=y,l>=0?(f=c,M=d,D=p,L=m,N=b,H=_,$=S,X=I):(f=d,M=c,D=m,L=p,N=_,H=b,$=I,X=S)):T>=w?(F=c,O=p,W=b,ie=S,c>=0?(f=d,M=l,D=m,L=h,N=_,H=g,$=I,X=y):(f=l,M=d,D=h,L=m,N=g,H=_,$=y,X=I)):(F=d,O=m,W=_,ie=I,d>=0?(f=l,M=c,D=h,L=p,N=g,H=b,$=y,X=S):(f=c,M=l,D=p,L=h,N=b,H=g,$=S,X=y)),F===0)return null;let K=f/F,ee=M/F,Te=1/F,Ve=D-K*O,de=L-ee*O,E=N-K*W,x=H-ee*W,ae=$-K*ie,st=X-ee*ie,De=ae*x-st*E,nt=Ve*st-de*ae,Vt=E*de-x*Ve;if(s){if(De<0||nt<0||Vt<0)return null}else if((De<0||nt<0||Vt<0)&&(De>0||nt>0||Vt>0))return null;let ct=De+nt+Vt;if(ct===0)return null;let Mt=Te*(De*O+nt*W+Vt*ie);return(ct>0?Mt<0:Mt>0)?null:this.at(Mt/ct,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bf=new Zt,_r=new va,Il=new Us,wf=new Y,Pl=new Y,Ll=new Y,Dl=new Y,Ef=new Y,Tf=new Y,Af=new Y,Nl=new Me,Ul=new Me,Fl=new Me,ou=new on,Ol=new on,Rf=new Y,zl=new Y,Ct=class extends Bn{constructor(e=new Sn,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ol.setScalar(0);for(let c=0,d=o.length;c<d;c++){let h=l[c];h!==0&&(ou.fromBufferAttribute(o[c],t),a?Ol.addScaledVector(ou,h):Ol.addScaledVector(ou.sub(n),h))}n.add(Ol)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(Il.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Il,wf)===null||_r.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(bf.copy(r).invert(),_r.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=p.length;g<b;g++){let _=p[g],y=o[_.materialIndex],S=Math.max(_.start,m.start),I=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let R=S,T=I;R<T;R+=3){let w=a.getX(R),f=a.getX(R+1),M=a.getX(R+2);s=kl(this,y,e,n,c,d,h,w,f,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let _=g,y=b;_<y;_+=3){let S=a.getX(_),I=a.getX(_+1),R=a.getX(_+2);s=kl(this,o,e,n,c,d,h,S,I,R),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=p.length;g<b;g++){let _=p[g],y=o[_.materialIndex],S=Math.max(_.start,m.start),I=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let R=S,T=I;R<T;R+=3){let w=R,f=R+1,M=R+2;s=kl(this,y,e,n,c,d,h,w,f,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let _=g,y=b;_<y;_+=3){let S=_,I=_+1,R=_+2;s=kl(this,o,e,n,c,d,h,S,I,R),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function eg(i,e,t,n,s,r,o,a){let l;if(e.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;zl.copy(a),zl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zl);return c<t.near||c>t.far?null:{distance:c,point:zl.clone(),object:i}}function kl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Pl),i.getVertexAttribute("position",l,Ll),i.getVertexAttribute("position",c,Dl);let d=eg(i,e,t,n,Pl,Ll,Dl,Rf);if(d){let h=new Y;_a.getBarycoord(Rf,Pl,Ll,Dl,h),s&&(i.getVertexAttribute("uv",a,Nl),i.getVertexAttribute("uv",l,Ul),i.getVertexAttribute("uv",c,Fl),d.uv=new Me().addScaledVector(Nl,h.x).addScaledVector(Ul,h.y).addScaledVector(Fl,h.z)),r&&(i.getVertexAttribute("uv1",a,Nl),i.getVertexAttribute("uv1",l,Ul),i.getVertexAttribute("uv1",c,Fl),d.uv1=new Me().addScaledVector(Nl,h.x).addScaledVector(Ul,h.y).addScaledVector(Fl,h.z)),o&&(i.getVertexAttribute("normal",a,Ef),i.getVertexAttribute("normal",l,Tf),i.getVertexAttribute("normal",c,Af),d.normal=new Y().addScaledVector(Ef,h.x).addScaledVector(Tf,h.y).addScaledVector(Af,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new Y,materialIndex:0};_a.getNormal(Pl,Ll,Dl,p.normal),d.face=p,d.barycoord=h}return d}var Ma=class extends ni{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yn,d=yn,h,p){super(null,o,a,l,c,d,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new Zt,Cf=new Zt,Bl=[],If=new Ai,tg=new Zt,oa=new Ct,aa=new Us,ys=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),If.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(If)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),aa.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),Cf.multiplyMatrices(n,ao),oa.matrixWorld=Cf,oa.raycast(e,Bl);for(let o=0,a=Bl.length;o<a;o++){let l=Bl[o];l.instanceId=r,l.object=this,t.push(l)}Bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(s*this.count),s,this.count,Fc,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new Us,ng=new Me(.5,.5),Hl=new Y,zs=class{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],h=r[5],p=r[6],m=r[7],g=r[8],b=r[9],_=r[10],y=r[11],S=r[12],I=r[13],R=r[14],T=r[15];if(s[0].setComponents(c-o,m-d,y-g,T-S).normalize(),s[1].setComponents(c+o,m+d,y+g,T+S).normalize(),s[2].setComponents(c+a,m+h,y+b,T+I).normalize(),s[3].setComponents(c-a,m-h,y-b,T-I).normalize(),n)s[4].setComponents(l,p,_,R).normalize(),s[5].setComponents(c-l,m-p,y-_,T-R).normalize();else if(s[4].setComponents(c-l,m-p,y-_,T-R).normalize(),t===Ei)s[5].setComponents(c+l,m+p,y+_,T+R).normalize();else if(t===mo)s[5].setComponents(l,p,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=ng.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hl.x=s.normal.x>0?e.max.x:e.min.x,Hl.y=s.normal.y>0?e.max.y:e.min.y,Hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new Zt,lc=class i{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Sa=class extends ni{constructor(e=[],t=_s,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ks=class extends ni{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends ni{constructor(e,t,n=Hi,s,r,o,a=yn,l=yn,c,d=ji,h=1){if(d!==ji&&d!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends ki{constructor(e,t=Hi,n=_s,s,r,o=yn,a=yn,l,c=ji){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pi=class i extends Sn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],h=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2));function g(b,_,y,S,I,R,T,w,f,M,F){let D=R/f,L=T/M,O=R/2,N=T/2,H=w/2,W=f+1,$=M+1,X=0,ie=0,K=new Y;for(let ee=0;ee<$;ee++){let Te=ee*L-N;for(let Ve=0;Ve<W;Ve++){let de=Ve*D-O;K[b]=de*S,K[_]=Te*I,K[y]=H,c.push(K.x,K.y,K.z),K[b]=0,K[_]=0,K[y]=w>0?1:-1,d.push(K.x,K.y,K.z),h.push(Ve/f),h.push(1-ee/M),X+=1}}for(let ee=0;ee<M;ee++)for(let Te=0;Te<f;Te++){let Ve=p+Te+W*ee,de=p+Te+W*(ee+1),E=p+(Te+1)+W*(ee+1),x=p+(Te+1)+W*ee;l.push(Ve,de,x),l.push(de,E,x),ie+=6}a.addGroup(m,ie,F),m+=ie,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},wo=class i extends Sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],d=t/2,h=Math.PI/2*e,p=t,m=2*h+p,g=n*2+r,b=s+1,_=new Y,y=new Y;for(let S=0;S<=g;S++){let I=0,R=0,T=0,w=0;if(S<=n){let F=S/n,D=F*Math.PI/2;R=-d-e*Math.cos(D),T=e*Math.sin(D),w=-e*Math.cos(D),I=F*h}else if(S<=n+r){let F=(S-n)/r;R=-d+F*t,T=e,w=0,I=h+F*p}else{let F=(S-n-r)/n,D=F*Math.PI/2;R=d+e*Math.sin(D),T=e*Math.cos(D),w=e*Math.sin(D),I=h+p+F*h}let f=Math.max(0,Math.min(1,I/m)),M=0;S===0?M=-.5/s:S===g&&(M=.5/s);for(let F=0;F<=s;F++){let D=F/s,L=D*Math.PI*2,O=Math.sin(L),N=Math.cos(L);y.x=-T*N,y.y=R,y.z=T*O,a.push(y.x,y.y,y.z),_.set(-T*N,w,T*O),_.normalize(),l.push(_.x,_.y,_.z),c.push(D+M,f)}if(S>0){let F=(S-1)*b;for(let D=0;D<s;D++){let L=F+D,O=F+D+1,N=S*b+D,H=S*b+D+1;o.push(L,O,N),o.push(O,H,N)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Eo=class i extends Sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Y,d=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let m=n+h/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ot=class i extends Sn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],p=[],m=[],g=0,b=[],_=n/2,y=0;S(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(d),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(m,2));function S(){let R=new Y,T=new Y,w=0,f=(t-e)/n;for(let M=0;M<=r;M++){let F=[],D=M/r,L=D*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,H=N*l+a,W=Math.sin(H),$=Math.cos(H);T.x=L*W,T.y=-D*n+_,T.z=L*$,h.push(T.x,T.y,T.z),R.set(W,f,$).normalize(),p.push(R.x,R.y,R.z),m.push(N,1-D),F.push(g++)}b.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let D=b[F][M],L=b[F+1][M],O=b[F+1][M+1],N=b[F][M+1];(e>0||F!==0)&&(d.push(D,L,N),w+=3),(t>0||F!==r-1)&&(d.push(L,O,N),w+=3)}c.addGroup(y,w,0),y+=w}function I(R){let T=g,w=new Me,f=new Y,M=0,F=R===!0?e:t,D=R===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,_*D,0),p.push(0,D,0),m.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let H=O/s*l+a,W=Math.cos(H),$=Math.sin(H);f.x=F*$,f.y=_*D,f.z=F*W,h.push(f.x,f.y,f.z),p.push(0,D,0),w.x=W*.5+.5,w.y=$*.5*D+.5,m.push(w.x,w.y),g++}for(let O=0;O<s;O++){let N=T+O,H=L+O;R===!0?d.push(H,H+1,N):d.push(H+1,H,N),M+=3}c.addGroup(y,M,R===!0?1:2),y+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class i extends ot{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends Sn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let I=new Y,R=new Y,T=new Y;for(let w=0;w<t.length;w+=3)m(t[w+0],I),m(t[w+1],R),m(t[w+2],T),l(I,R,T,S)}function l(S,I,R,T){let w=T+1,f=[];for(let M=0;M<=w;M++){f[M]=[];let F=S.clone().lerp(R,M/w),D=I.clone().lerp(R,M/w),L=w-M;for(let O=0;O<=L;O++)O===0&&M===w?f[M][O]=F:f[M][O]=F.clone().lerp(D,O/L)}for(let M=0;M<w;M++)for(let F=0;F<2*(w-M)-1;F++){let D=Math.floor(F/2);F%2===0?(p(f[M][D+1]),p(f[M+1][D]),p(f[M][D])):(p(f[M][D+1]),p(f[M+1][D+1]),p(f[M+1][D]))}}function c(S){let I=new Y;for(let R=0;R<r.length;R+=3)I.x=r[R+0],I.y=r[R+1],I.z=r[R+2],I.normalize().multiplyScalar(S),r[R+0]=I.x,r[R+1]=I.y,r[R+2]=I.z}function d(){let S=new Y;for(let I=0;I<r.length;I+=3){S.x=r[I+0],S.y=r[I+1],S.z=r[I+2];let R=_(S)/2/Math.PI+.5,T=y(S)/Math.PI+.5;o.push(R,1-T)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){let I=o[S+0],R=o[S+2],T=o[S+4],w=Math.max(I,R,T),f=Math.min(I,R,T);w>.9&&f<.1&&(I<.2&&(o[S+0]+=1),R<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function m(S,I){let R=S*3;I.x=e[R+0],I.y=e[R+1],I.z=e[R+2]}function g(){let S=new Y,I=new Y,R=new Y,T=new Y,w=new Me,f=new Me,M=new Me;for(let F=0,D=0;F<r.length;F+=9,D+=6){S.set(r[F+0],r[F+1],r[F+2]),I.set(r[F+3],r[F+4],r[F+5]),R.set(r[F+6],r[F+7],r[F+8]),w.set(o[D+0],o[D+1]),f.set(o[D+2],o[D+3]),M.set(o[D+4],o[D+5]),T.copy(S).add(I).add(R).divideScalar(3);let L=_(T);b(w,D+0,S,L),b(f,D+2,I,L),b(M,D+4,R,L)}}function b(S,I,R,T){T<0&&S.x===1&&(o[I]=S.x-1),R.x===0&&R.z===0&&(o[I]=T/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,m=(o-d)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new Zt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ft(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ft(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},To=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*d-m*h+this.aX,c=p*h+m*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends To{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let p=(o-r)/c-(a-r)/(c+d)+(a-o)/d,m=(a-o)/d-(l-o)/(d+h)+(l-a)/h;p*=d,m*=d,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Lf=new Y,Df=new Y,au=new Ku,lu=new Ku,cu=new Ku,uc=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),c=Df);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),m),b=Math.pow(h.distanceToSquared(p),m),_=Math.pow(p.distanceToSquared(d),m);b<1e-4&&(b=1),g<1e-4&&(g=b),_<1e-4&&(_=b),au.initNonuniformCatmullRom(c.x,h.x,p.x,d.x,g,b,_),lu.initNonuniformCatmullRom(c.y,h.y,p.y,d.y,g,b,_),cu.initNonuniformCatmullRom(c.z,h.z,p.z,d.z,g,b,_)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,h.x,p.x,d.x,this.tension),lu.initCatmullRom(c.y,h.y,p.y,d.y,this.tension),cu.initCatmullRom(c.z,h.z,p.z,d.z,this.tension));return n.set(au.calc(l),lu.calc(l),cu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ig(i,e){let t=1-i;return t*t*e}function sg(i,e){return 2*(1-i)*i*e}function rg(i,e){return i*i*e}function ua(i,e,t,n){return ig(i,e)+sg(i,t)+rg(i,n)}function og(i,e){let t=1-i;return t*t*t*e}function ag(i,e){let t=1-i;return 3*t*t*i*e}function lg(i,e){return 3*(1-i)*i*i*e}function cg(i,e){return i*i*i*e}function da(i,e,t,n,s){return og(i,e)+ag(i,t)+lg(i,n)+cg(i,s)}var Ea=class extends mi{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dc=class extends mi{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y),da(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends mi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends mi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends mi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends mi{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y),ua(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,l.x,c.x,d.x,h.x),Nf(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:uc,CubicBezierCurve:Ea,CubicBezierCurve3:dc,EllipseCurve:To,LineCurve:Ta,LineCurve3:fc,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:pc,SplineCurve:Ra}),mc=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ca=class extends mc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ta(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Aa(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new To(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ri=class extends Ca{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ca().fromJSON(s))}return this}};function hg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=L0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=mg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,h=l;for(let p=t;p<s;p+=t){let m=i[p],g=i[p+1];m<a&&(a=m),g<l&&(l=g),m>d&&(d=m),g>h&&(h=g)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return Ia(r,o,t,a,l,c,0),o}function L0(i,e,t,n,s){let r;if(s===Tg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Uf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Uf(o/n|0,i[o],i[o+1],r);return r&&Ao(r,r.next)&&(La(r),r=r.next),r}function Sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ao(t,t.next)||xn(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ia(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dg(i,n,s,r):ug(i)){e.push(l.i,i.i,c.i),La(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fg(Sr(i),e),Ia(i,e,t,n,s,r,2)):o===2&&pg(i,e,t,n,s,r):Ia(Sr(i),e,t,n,s,r,1);break}}}function ug(i){let e=i.prev,t=i,n=i.next;if(xn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),h=Math.min(a,l,c),p=Math.max(s,r,o),m=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=p&&g.y>=h&&g.y<=m&&la(s,a,r,l,o,c,g.x,g.y)&&xn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,p=o.y,m=Math.min(a,l,c),g=Math.min(d,h,p),b=Math.max(a,l,c),_=Math.max(d,h,p),y=gu(m,g,e,t,n),S=gu(b,_,e,t,n),I=i.prevZ,R=i.nextZ;for(;I&&I.z>=y&&R&&R.z<=S;){if(I.x>=m&&I.x<=b&&I.y>=g&&I.y<=_&&I!==s&&I!==o&&la(a,d,l,h,c,p,I.x,I.y)&&xn(I.prev,I,I.next)>=0||(I=I.prevZ,R.x>=m&&R.x<=b&&R.y>=g&&R.y<=_&&R!==s&&R!==o&&la(a,d,l,h,c,p,R.x,R.y)&&xn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;I&&I.z>=y;){if(I.x>=m&&I.x<=b&&I.y>=g&&I.y<=_&&I!==s&&I!==o&&la(a,d,l,h,c,p,I.x,I.y)&&xn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;R&&R.z<=S;){if(R.x>=m&&R.x<=b&&R.y>=g&&R.y<=_&&R!==s&&R!==o&&la(a,d,l,h,c,p,R.x,R.y)&&xn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function fg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ao(n,s)&&N0(n,t,t.next,s)&&Pa(n,s)&&Pa(s,n)&&(e.push(n.i,t.i,s.i),La(t),La(t.next),t=i=s),t=t.next}while(t!==i);return Sr(t)}function pg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bg(o,a)){let l=U0(o,a);o=Sr(o,o.next),l=Sr(l,l.next),Ia(o,e,t,n,s,r,0),Ia(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=L0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sg(c))}s.sort(gg);for(let r=0;r<s.length;r++)t=xg(s[r],t);return t}function gg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xg(i,e){let t=yg(i,e);if(!t)return e;let n=U0(t,i);return Sr(n,n.next),Sr(t,t.next)}function yg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ao(i,t))return t;do{if(Ao(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&D0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Pa(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&_g(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function _g(i,e){return xn(i.prev,i,e.prev)<0&&xn(e.next,i,i.next)<0}function vg(i,e,t,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function gu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function D0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function la(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&D0(i,e,t,n,s,r,o,a)}function bg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wg(i,e)&&(Pa(i,e)&&Pa(e,i)&&Eg(i,e)&&(xn(i.prev,i,e.prev)||xn(i,e.prev,e))||Ao(i,e)&&xn(i.prev,i,i.next)>0&&xn(e.prev,e,e.next)>0)}function xn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ao(i,e){return i.x===e.x&&i.y===e.y}function N0(i,e,t,n){let s=Vl(xn(i,e,t)),r=Vl(xn(i,e,n)),o=Vl(xn(t,n,i)),a=Vl(xn(t,n,e));return!!(s!==r&&o!==a||s===0&&Gl(i,t,e)||r===0&&Gl(i,n,e)||o===0&&Gl(t,i,n)||a===0&&Gl(t,e,n))}function Gl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vl(i){return i>0?1:i<0?-1:0}function wg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&N0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pa(i,e){return xn(i.prev,i,i.next)<0?xn(i,e,i.next)>=0&&xn(i,i.prev,e)>=0:xn(i,e,i.prev)<0||xn(i,i.next,e)<0}function Eg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function U0(i,e){let t=xu(i.i,i.x,i.y),n=xu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uf(i,e,t,n){let s=xu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function La(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yu=class{static triangulate(e,t,n=2){return hg(e,t,n)}},Mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ff(e),Of(n,e);let o=e.length;t.forEach(Ff);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Of(n,t[l]);let a=yu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ff(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bi=class i extends Sn{constructor(e=new Ri([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Ag,I,R=!1,T,w,f,M;if(y){I=y.getSpacedPoints(d),R=!0,p=!1;let pe=y.isCatmullRomCurve3?y.closed:!1;T=y.computeFrenetFrames(d,pe),w=new Y,f=new Y,M=new Y}p||(_=0,m=0,g=0,b=0);let F=a.extractPoints(c),D=F.shape,L=F.holes;!Mr.isClockWise(D)&&(D=D.reverse());for(let pe=0,xe=L.length;pe<xe;pe++){let Ie=L[pe];Mr.isClockWise(Ie)&&(L[pe]=Ie.reverse())}function N(pe){let Ie=10000000000000001e-36,Le=pe[0];for(let Ae=1;Ae<=pe.length;Ae++){let dt=Ae%pe.length,rt=pe[dt],Ut=rt.x-Le.x,Ht=rt.y-Le.y,mt=Ut*Ut+Ht*Ht,Z=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(Le.x),Math.abs(Le.y)),$t=Ie*Z*Z;if(mt<=$t){pe.splice(dt,1),Ae--;continue}Le=rt}}N(D),L.forEach(N);let H=L.length,W=D;for(let pe=0;pe<H;pe++){let xe=L[pe];D=D.concat(xe)}function $(pe,xe,Ie){return xe||xt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(xe,Ie)}let X=D.length;function ie(pe,xe,Ie){let Le,Ae,dt,rt=pe.x-xe.x,Ut=pe.y-xe.y,Ht=Ie.x-pe.x,mt=Ie.y-pe.y,Z=rt*rt+Ut*Ut,$t=rt*mt-Ut*Ht;if(Math.abs($t)>Number.EPSILON){let Re=Math.sqrt(Z),tt=Math.sqrt(Ht*Ht+mt*mt),_e=xe.x-Ut/Re,nn=xe.y+rt/Re,ft=Ie.x-mt/tt,yt=Ie.y+Ht/tt,U=((ft-_e)*mt-(yt-nn)*Ht)/(rt*mt-Ut*Ht);Le=_e+rt*U-pe.x,Ae=nn+Ut*U-pe.y;let A=Le*Le+Ae*Ae;if(A<=2)return new Me(Le,Ae);dt=Math.sqrt(A/2)}else{let Re=!1;rt>Number.EPSILON?Ht>Number.EPSILON&&(Re=!0):rt<-Number.EPSILON?Ht<-Number.EPSILON&&(Re=!0):Math.sign(Ut)===Math.sign(mt)&&(Re=!0),Re?(Le=-Ut,Ae=rt,dt=Math.sqrt(Z)):(Le=rt,Ae=Ut,dt=Math.sqrt(Z/2))}return new Me(Le/dt,Ae/dt)}let K=[];for(let pe=0,xe=W.length,Ie=xe-1,Le=pe+1;pe<xe;pe++,Ie++,Le++)Ie===xe&&(Ie=0),Le===xe&&(Le=0),K[pe]=ie(W[pe],W[Ie],W[Le]);let ee=[],Te,Ve=K.concat();for(let pe=0,xe=H;pe<xe;pe++){let Ie=L[pe];Te=[];for(let Le=0,Ae=Ie.length,dt=Ae-1,rt=Le+1;Le<Ae;Le++,dt++,rt++)dt===Ae&&(dt=0),rt===Ae&&(rt=0),Te[Le]=ie(Ie[Le],Ie[dt],Ie[rt]);ee.push(Te),Ve=Ve.concat(Te)}let de;if(_===0)de=Mr.triangulateShape(W,L);else{let pe=[],xe=[];for(let Ie=0;Ie<_;Ie++){let Le=Ie/_,Ae=m*Math.cos(Le*Math.PI/2),dt=g*Math.sin(Le*Math.PI/2)+b;for(let rt=0,Ut=W.length;rt<Ut;rt++){let Ht=$(W[rt],K[rt],dt);nt(Ht.x,Ht.y,-Ae),Le===0&&pe.push(Ht)}for(let rt=0,Ut=H;rt<Ut;rt++){let Ht=L[rt];Te=ee[rt];let mt=[];for(let Z=0,$t=Ht.length;Z<$t;Z++){let Re=$(Ht[Z],Te[Z],dt);nt(Re.x,Re.y,-Ae),Le===0&&mt.push(Re)}Le===0&&xe.push(mt)}}de=Mr.triangulateShape(pe,xe)}let E=de.length,x=g+b;for(let pe=0;pe<X;pe++){let xe=p?$(D[pe],Ve[pe],x):D[pe];R?(f.copy(T.normals[0]).multiplyScalar(xe.x),w.copy(T.binormals[0]).multiplyScalar(xe.y),M.copy(I[0]).add(f).add(w),nt(M.x,M.y,M.z)):nt(xe.x,xe.y,0)}for(let pe=1;pe<=d;pe++)for(let xe=0;xe<X;xe++){let Ie=p?$(D[xe],Ve[xe],x):D[xe];R?(f.copy(T.normals[pe]).multiplyScalar(Ie.x),w.copy(T.binormals[pe]).multiplyScalar(Ie.y),M.copy(I[pe]).add(f).add(w),nt(M.x,M.y,M.z)):nt(Ie.x,Ie.y,h/d*pe)}for(let pe=_-1;pe>=0;pe--){let xe=pe/_,Ie=m*Math.cos(xe*Math.PI/2),Le=g*Math.sin(xe*Math.PI/2)+b;for(let Ae=0,dt=W.length;Ae<dt;Ae++){let rt=$(W[Ae],K[Ae],Le);nt(rt.x,rt.y,h+Ie)}for(let Ae=0,dt=L.length;Ae<dt;Ae++){let rt=L[Ae];Te=ee[Ae];for(let Ut=0,Ht=rt.length;Ut<Ht;Ut++){let mt=$(rt[Ut],Te[Ut],Le);R?nt(mt.x,mt.y+I[d-1].y,I[d-1].x+Ie):nt(mt.x,mt.y,h+Ie)}}}ae(),st();function ae(){let pe=s.length/3;if(p){let xe=0,Ie=X*xe;for(let Le=0;Le<E;Le++){let Ae=de[Le];Vt(Ae[2]+Ie,Ae[1]+Ie,Ae[0]+Ie)}xe=d+_*2,Ie=X*xe;for(let Le=0;Le<E;Le++){let Ae=de[Le];Vt(Ae[0]+Ie,Ae[1]+Ie,Ae[2]+Ie)}}else{for(let xe=0;xe<E;xe++){let Ie=de[xe];Vt(Ie[2],Ie[1],Ie[0])}for(let xe=0;xe<E;xe++){let Ie=de[xe];Vt(Ie[0]+X*d,Ie[1]+X*d,Ie[2]+X*d)}}n.addGroup(pe,s.length/3-pe,0)}function st(){let pe=s.length/3,xe=0;De(W,xe),xe+=W.length;for(let Ie=0,Le=L.length;Ie<Le;Ie++){let Ae=L[Ie];De(Ae,xe),xe+=Ae.length}n.addGroup(pe,s.length/3-pe,1)}function De(pe,xe){let Ie=pe.length;for(;--Ie>=0;){let Le=Ie,Ae=Ie-1;Ae<0&&(Ae=pe.length-1);for(let dt=0,rt=d+_*2;dt<rt;dt++){let Ut=X*dt,Ht=X*(dt+1),mt=xe+Le+Ut,Z=xe+Ae+Ut,$t=xe+Ae+Ht,Re=xe+Le+Ht;ct(mt,Z,$t,Re)}}}function nt(pe,xe,Ie){l.push(pe),l.push(xe),l.push(Ie)}function Vt(pe,xe,Ie){Mt(pe),Mt(xe),Mt(Ie);let Le=s.length/3,Ae=S.generateTopUV(n,s,Le-3,Le-2,Le-1);bt(Ae[0]),bt(Ae[1]),bt(Ae[2])}function ct(pe,xe,Ie,Le){Mt(pe),Mt(xe),Mt(Le),Mt(xe),Mt(Ie),Mt(Le);let Ae=s.length/3,dt=S.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);bt(dt[0]),bt(dt[1]),bt(dt[3]),bt(dt[1]),bt(dt[2]),bt(dt[3])}function Mt(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function bt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mu[s.type]().fromJSON(s)),new i(n,e.options)}},Ag={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],p=e[s*3],m=e[s*3+1],g=e[s*3+2],b=e[r*3],_=e[r*3+1],y=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-h),new Me(p,1-g),new Me(b,1-y)]:[new Me(a,1-l),new Me(d,1-h),new Me(m,1-g),new Me(_,1-y)]}};function Rg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mn=class i extends cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gi=class i extends Sn{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,h=new Y,p=new Me,m=new Y,g=new Y,b=new Y,_=0,y=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:_=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,m.x=y*1,m.y=-_,m.z=y*0,b.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:_=e[S+1].x-e[S].x,y=e[S+1].y-e[S].y,m.x=y*1,m.y=-_,m.z=y*0,g.copy(m),m.x+=b.x,m.y+=b.y,m.z+=b.z,m.normalize(),l.push(m.x,m.y,m.z),b.copy(g)}for(let S=0;S<=t;S++){let I=n+S*d*s,R=Math.sin(I),T=Math.cos(I);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*R,h.y=e[w].y,h.z=e[w].x*T,o.push(h.x,h.y,h.z),p.x=S/t,p.y=w/(e.length-1),a.push(p.x,p.y);let f=l[3*w+0]*R,M=l[3*w+1],F=l[3*w+0]*T;c.push(f,M,F)}}for(let S=0;S<t;S++)for(let I=0;I<e.length-1;I++){let R=I+S*e.length,T=R,w=R+e.length,f=R+e.length+1,M=R+1;r.push(T,w,M),r.push(f,M,w)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ci=class i extends Sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=e/a,p=t/l,m=[],g=[],b=[],_=[];for(let y=0;y<d;y++){let S=y*p-o;for(let I=0;I<c;I++){let R=I*h-r;g.push(R,-S,0),b.push(0,0,1),_.push(I/a),_.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<a;S++){let I=S+c*y,R=S+c*(y+1),T=S+1+c*(y+1),w=S+1+c*y;m.push(I,R,w),m.push(R,T,w)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(b,3)),this.setAttribute("uv",new Xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class i extends Sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],h=new Y,p=new Y,m=[],g=[],b=[],_=[];for(let y=0;y<=n;y++){let S=[],I=y/n,R=o+I*a,T=e*Math.cos(R),w=Math.sqrt(e*e-T*T),f=0;y===0&&o===0?f=.5/t:y===n&&l===Math.PI&&(f=-.5/t);for(let M=0;M<=t;M++){let F=M/t,D=s+F*r;h.x=-w*Math.cos(D),h.y=T,h.z=w*Math.sin(D),g.push(h.x,h.y,h.z),p.copy(h).normalize(),b.push(p.x,p.y,p.z),_.push(F+f,1-I),S.push(c++)}d.push(S)}for(let y=0;y<n;y++)for(let S=0;S<t;S++){let I=d[y][S+1],R=d[y][S],T=d[y+1][S],w=d[y+1][S+1];(y!==0||o>0)&&m.push(I,R,w),(y!==n-1||l<Math.PI)&&m.push(R,T,w)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(b,3)),this.setAttribute("uv",new Xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class i extends Sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],p=new Y,m=new Y,g=new Y;for(let b=0;b<=n;b++){let _=o+b/n*a;for(let y=0;y<=s;y++){let S=y/s*r;m.x=(e+t*Math.cos(_))*Math.cos(S),m.y=(e+t*Math.cos(_))*Math.sin(S),m.z=t*Math.sin(_),c.push(m.x,m.y,m.z),p.x=e*Math.cos(S),p.y=e*Math.sin(S),g.subVectors(m,p).normalize(),d.push(g.x,g.y,g.z),h.push(y/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let _=1;_<=s;_++){let y=(s+1)*b+_-1,S=(s+1)*(b-1)+_-1,I=(s+1)*(b-1)+_,R=(s+1)*b+_;l.push(y,S,R),l.push(S,I,R)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zf(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let s in n)e[s]=n[s]}return e}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var F0={clone:Pr,merge:Jn},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends Fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new on().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gc=class extends yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends Fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xc=class extends Fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends Fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends Hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=e,a=2*t-n;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=e,l=2*n-t;break;case pu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),b=g*g,_=b*g,y=-p*_+2*p*b-p*g,S=(1+p)*_+(-1.5-2*p)*b+(-.5+p)*g+1,I=(-1-m)*_+(1.5+m)*b+.5*g,R=m*_-m*b;for(let T=0;T!==a;++T)r[T]=y*o[d+T]+S*o[c+T]+I*o[l+T]+R*o[h+T];return r}},vc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),h=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*h+o[l+p]*d;return r}},Mc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends Hs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let g=(n-t)/(s-t),b=1-g;for(let _=0;_!==a;++_)r[_]=o[c+_]*b+o[l+_]*g;return r}let p=a*2,m=e-1;for(let g=0;g!==a;++g){let b=o[c+g],_=o[l+g],y=m*p+g*2,S=h[y],I=h[y+1],R=e*p+g*2,T=d[R],w=d[R+1],f=Dg(n,t,S,T,s);r[g]=O0(f,b,I,w,_)}return r}};function O0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Dg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=O0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Lg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wl(e.settings)&&(n.settings={inTangents:lo(e.settings.inTangents,Array),outTangents:lo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case sc:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break;case uu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wl(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wl(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){xt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Mm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,p=h-n,m=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[p+g]||b!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=sc;var Gs=class extends _i{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=fa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};bc.prototype.ValueTypeName="color";var wc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};wc.prototype.ValueTypeName="number";var Ec=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends _i{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=fa;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=c.length;h<p;h+=2){let m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},z0=new Ac,Rc=class{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Na=class extends Ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hu=new Zt,Hf=new Y,Gf=new Y,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xl=new Y,ql=new Ti,Zi=new Y,br=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xl,ql,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Xl,ql,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ns=new Y,Vf=new Me,Wf=new Me,Xn=class extends br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Wf),t.subVectors(Wf,Vf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _u=class extends Ua{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends Ro{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fa=class extends br{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vu=class extends Ua{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends Ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var co=-90,ho=1,Io=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(co,ho,e,t);s.layers=this.layers,this.add(s);let r=new Xn(co,ho,e,t);r.layers=this.layers,this.add(r);let o=new Xn(co,ho,e,t);o.layers=this.layers,this.add(o);let a=new Xn(co,ho,e,t);a.layers=this.layers,this.add(a);let l=new Xn(co,ho,e,t);l.layers=this.layers,this.add(l);let c=new Xn(co,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cc=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ed="\\[\\]\\.:\\/",Ng=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",Ug="[^"+ed.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",td),Og=/(WCOD+)?/.source.replace("WCOD",Ug),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),Bg=new RegExp("^"+Fg+Og+zg+kg+"$"),Hg=["material","materials","bones","map"],Yl=["__proto__","constructor","prototype"],Mu=class{constructor(e,t,n){let s=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(e){let t=Bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yl.includes(n)||Yl.includes(t.objectIndex)||Yl.includes(s)||Yl.includes(r)){xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=Mu;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i2=new Float32Array(1);var Xf=new Zt,wr=class{constructor(e,t,n=0,s=1/0){this.ray=new va(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(e,t=!0,n=[]){return Su(e,this,n,t),n.sort(qf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Su(e[s],this,n,t);return n.sort(qf),n}};function qf(i,e){return i.distance-e.distance}function Su(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Su(r[o],e,t,!0)}}var ad=class ad{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ad.prototype.isMatrix2=!0;var bu=ad;function nd(i,e,t,n){let s=Gg(n);switch(t){case Vu:return i*e;case Fc:return i*e/s.components*s.byteLength;case Oc:return i*e/s.components*s.byteLength;case qs:return i*e*2/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case Wu:return i*e*3/s.components*s.byteLength;case Gi:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case Ba:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Wc:case Xc:case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:case Wa:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hh:case uh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xa:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gg(i){switch(i){case li:case ku:return{byteLength:1,components:1};case Do:case Bu:case vi:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case Hi:case Dc:case si:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function op(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jg(i){let e=new WeakMap;function t(l,c){let d=l.array,h=l.usage,p=d.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,d,h),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,d){let h=c.array,p=c.updateRanges;if(i.bindBuffer(d,l),p.length===0)i.bufferSubData(d,0,h);else{p.sort(s);let m=0;for(let g=1;g<p.length;g++){let b=p[m],_=p[g];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++m,p[m]=_)}p.length=m+1;for(let g=0,b=p.length;g<b;g++){let _=p[g];i.bufferSubData(d,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:o,update:a}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ANISOTROPY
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
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qx=`PhysicalMaterial material;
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
#endif`,Yx=`uniform sampler2D dfgLUT;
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
}`,Zx=`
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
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
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform float backgroundBlurriness;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define LAMBERT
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
}`,fy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,yy=`#define PHONG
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
}`,_y=`#define STANDARD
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
}`,vy=`#define STANDARD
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
}`,My=`#define TOON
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
}`,Sy=`#define TOON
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
}`,by=`uniform float size;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ty=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:$g,alphahash_pars_fragment:jg,alphamap_fragment:Kg,alphamap_pars_fragment:Qg,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:sx,batching_vertex:rx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:hx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:fx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:xx,color_vertex:yx,common:_x,defaultnormal_vertex:vx,displacementmap_pars_vertex:Mx,displacementmap_vertex:Sx,emissivemap_fragment:bx,emissivemap_pars_fragment:wx,colorspace_fragment:Ex,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Cx,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Hx,envmap_vertex:Px,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:Ux,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Ox,lights_lambert_fragment:zx,lights_lambert_pars_fragment:kx,lights_pars_begin:Bx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Wx,lights_phong_pars_fragment:Xx,lights_physical_fragment:qx,lights_physical_pars_fragment:Yx,lights_fragment_begin:Zx,lights_fragment_maps:Jx,lights_fragment_end:$x,lightprobes_pars_fragment:jx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:d1,normal_fragment_begin:f1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:S1,opaque_fragment:b1,packing:w1,premultiplied_alpha_fragment:E1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:N1,skinbase_vertex:U1,skinning_pars_vertex:F1,skinning_vertex:O1,skinnormal_vertex:z1,specularmap_fragment:k1,specularmap_pars_fragment:B1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:Z1,background_vert:J1,background_frag:$1,backgroundCube_vert:j1,backgroundCube_frag:K1,cube_vert:Q1,cube_frag:ey,depth_vert:ty,depth_frag:ny,distance_vert:iy,distance_frag:sy,equirect_vert:ry,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:dy,meshmatcap_vert:fy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:yy,meshphysical_vert:_y,meshphysical_frag:vy,meshtoon_vert:My,meshtoon_frag:Sy,points_vert:by,points_frag:wy,shadow_vert:Ey,shadow_frag:Ty,sprite_vert:Ay,sprite_frag:Ry},Ja=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Tr});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===Rr&&(t.minFilter=ti),new Io(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Io(1,10,null),this._boxMesh=new Ct(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_s||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(i,e,t){return new Ja(i,{minFilter:Rr,generateMipmaps:e,type:vi,colorSpace:pa,depthBuffer:t})}function Uo(i,e,t){return new yi({name:i,uniforms:e,vertexShader:zt.cube_vert,fragmentShader:t,side:Gn,blending:Tr,depthTest:!1,depthWrite:!1})}function k0(i){return Uo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function B0(i){return Uo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cy=256,H0=256,Iy=512,hd=class{constructor(e){this._cubeMapGenerator=new vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(qa(6/r),16),Cy),a=Math.min(2*o,H0),l=2/a,c=2/o,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Mh(o,!1,!1),n.texture.minFilter=ti);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Py());let p=this._blurMaterial.uniforms;return p.envMap.value=h.texture,p.falloff.value=-.5/(d*d),p.level.value=Math.log2(h.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_s||e.mapping===Xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qa(s),H0),Iy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Py(){return Uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ns={basic:{uniforms:Jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Jn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Jn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new it(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Jn([Ze.points,Ze.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Jn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Jn([Ze.common,Ze.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Jn([Ze.sprite,Ze.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Jn([Ze.common,Ze.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Jn([Ze.lights,Ze.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};ns.physical={uniforms:Jn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var yh={r:0,b:0,g:0},Ly=new Zt,ap=new Tt;ap.set(-1,0,0,0,1,0,0,0,1);function Dy(i,e,t,n,s,r){let o=new it(0),a=s===!0?0:1,l,c,d=null,h=0,p=null,m=new WeakMap,g=null;function b(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let f=w.mapping;(f===_s||f===Xs||f===za||f===ka)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=_(T):w=e.get(w)}return w}function _(T){let w=T.background,f=m.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(T,f));let M=T.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==M){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;g===null&&(g=new hd(i)),f.renderTarget=g.fromTexture(w,M,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function y(T){let w=!1,f=b(T);f===null?I(o,a):f&&f.isColor&&(I(f,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,w){let f=b(w);f&&f.isCubeTexture?(c===void 0&&(c=new Ct(new pi(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Pr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=Wt.getTransfer(f.colorSpace)!==en,(d!==f||h!==f.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ct(new Ci(2,2),new yi({name:"BackgroundMaterial",uniforms:Pr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(f.colorSpace)!==en,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function I(T,w){T.getRGB(yh,Qu(i)),t.buffers.color.setClear(yh.r,yh.g,yh.b,w,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,I(o,a)},render:y,addToRenderList:S,dispose:R}}function Ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(L,O,N,H,W){let $=!1,X=h(L,H,N,O);r!==X&&(r=X,c(r.object)),$=m(L,H,N,W),$&&g(L,H,N,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,R(L,O,N,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function h(L,O,N,H){let W=H.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let X=L.isInstancedMesh===!0?L.id:0,ie=$[X];ie===void 0&&(ie={},$[X]=ie);let K=ie[N.id];K===void 0&&(K={},ie[N.id]=K);let ee=K[W];return ee===void 0&&(ee=p(l()),K[W]=ee),ee}function p(L){let O=[],N=[],H=[];for(let W=0;W<t;W++)O[W]=0,N[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:H,object:L,attributes:{},index:null}}function m(L,O,N,H){let W=r.attributes,$=O.attributes,X=0,ie=N.getAttributes();for(let K in ie)if(ie[K].location>=0){let Te=W[K],Ve=$[K];if(Ve===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Ve=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Ve=L.instanceColor)),Te===void 0||Te.attribute!==Ve||Ve&&Te.data!==Ve.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(L,O,N,H){let W={},$=O.attributes,X=0,ie=N.getAttributes();for(let K in ie)if(ie[K].location>=0){let Te=$[K];Te===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor));let Ve={};Ve.attribute=Te,Te&&Te.data&&(Ve.data=Te.data),W[K]=Ve,X++}r.attributes=W,r.attributesNum=X,r.index=H}function b(){let L=r.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function _(L){y(L,0)}function y(L,O){let N=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;N[L]=1,H[L]===0&&(i.enableVertexAttribArray(L),H[L]=1),W[L]!==O&&(i.vertexAttribDivisor(L,O),W[L]=O)}function S(){let L=r.newAttributes,O=r.enabledAttributes;for(let N=0,H=O.length;N<H;N++)O[N]!==L[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function I(L,O,N,H,W,$,X){X===!0?i.vertexAttribIPointer(L,O,N,W,$):i.vertexAttribPointer(L,O,N,H,W,$)}function R(L,O,N,H){b();let W=H.attributes,$=N.getAttributes(),X=O.defaultAttributeValues;for(let ie in $){let K=$[ie];if(K.location>=0){let ee=W[ie];if(ee===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let Te=ee.normalized,Ve=ee.itemSize,de=e.get(ee);if(de===void 0)continue;let E=de.buffer,x=de.type,ae=de.bytesPerElement,st=x===i.INT||x===i.UNSIGNED_INT||ee.gpuType===Dc;if(ee.isInterleavedBufferAttribute){let De=ee.data,nt=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Vt=ee.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let ct=0;ct<K.locationSize;ct++)y(K.location+ct,De.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let ct=0;ct<K.locationSize;ct++)_(K.location+ct);i.bindBuffer(i.ARRAY_BUFFER,E);for(let ct=0;ct<K.locationSize;ct++)I(K.location+ct,Ve/K.locationSize,x,Te,nt*ae,(Vt+Ve/K.locationSize*ct)*ae,st)}else{if(ee.isInstancedBufferAttribute){for(let De=0;De<K.locationSize;De++)y(K.location+De,ee.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let De=0;De<K.locationSize;De++)_(K.location+De);i.bindBuffer(i.ARRAY_BUFFER,E);for(let De=0;De<K.locationSize;De++)I(K.location+De,Ve/K.locationSize,x,Te,Ve*ae,Ve/K.locationSize*De*ae,st)}}else if(X!==void 0){let Te=X[ie];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(K.location,Te);break;case 3:i.vertexAttrib3fv(K.location,Te);break;case 4:i.vertexAttrib4fv(K.location,Te);break;default:i.vertexAttrib1fv(K.location,Te)}}}}S()}function T(){F();for(let L in n){let O=n[L];for(let N in O){let H=O[N];for(let W in H){let $=H[W];for(let X in $)d($[X].object),delete $[X];delete H[W]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let N in O){let H=O[N];for(let W in H){let $=H[W];for(let X in $)d($[X].object),delete $[X];delete H[W]}}delete n[L.id]}function f(L){for(let O in n){let N=n[O];for(let H in N){let W=N[H];if(W[L.id]===void 0)continue;let $=W[L.id];for(let X in $)d($[X].object),delete $[X];delete W[L.id]}}}function M(L){for(let O in n){let N=n[O],H=L.isInstancedMesh===!0?L.id:0,W=N[H];if(W!==void 0){for(let $ in W){let X=W[$];for(let ie in X)d(X[ie].object),delete X[ie];delete W[$]}delete N[H],Object.keys(N).length===0&&delete n[O]}}}function F(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:_,disableUnusedAttributes:S}}function Uy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let p=0;for(let m=0;m<d;m++)p+=c[m];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Gi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let M=f===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==li&&f!==si&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(vt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:R,maxSamples:T,samples:w}}function Oy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zi,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,m){let g=h.clippingPlanes,b=h.clipIntersection,_=h.clipShadows,y=i.get(h);if(!s||g===null||g.length===0||r&&!_)r?d(null):c();else{let S=r?0:n,I=S*4,R=y.clippingState||null;l.value=R,R=d(g,p,I,m);for(let T=0;T!==I;++T)R[T]=t[T];y.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,m,g){let b=h!==null?h.length:0,_=null;if(b!==0){if(_=l.value,g!==!0||_===null){let y=m+b*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<y)&&(_=new Float32Array(y));for(let I=0,R=m;I!==b;++I,R+=4)o.copy(h[I]).applyMatrix4(S,a),o.normal.toArray(_,R),_[R+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,_}}var G0=256,zy=3,ky=20,lp=256,cp=16,By=3,Hy=new Y,Gy=new it,Sh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Hy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Gy));let _=new Io(n,s,d);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(G0,qa(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===Xs?this._setSize(e.image.length===0?G0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mh(e,!1,!1),n=Math.log2(e)-zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vy(),this._integrationMaterial=Wy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-By)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Vy(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function Wy(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function Xy(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ky}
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
	`)}function qy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===za||m===ka)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let b=new Ja(g.height);return b.fromEquirectangularTexture(i,p),e.set(p,b),p.addEventListener("dispose",c),a(b.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===za||m===ka,b=m===_s||m===Xs;if(g||b){let _=t.get(p),y=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Sh(i)),_=g?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,t.set(p,_),_.texture;if(_!==void 0)return _.texture;{let S=p.image;return g&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new Sh(i)),_=g?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,t.set(p,_),p.addEventListener("dispose",d),_.texture):null}}}return p}function a(p,m){return m===za?p.mapping=_s:m===ka&&(p.mapping=Xs),p}function l(p){let m=0,g=6;for(let b=0;b<g;b++)p[b]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(p){let m=p.target;m.removeEventListener("dispose",d);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$i("WebGLRenderer: "+n+" extension not supported."),s}}}function Zy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function d(g){let b=g.attributes;for(let _ in b)e.update(b[_],i.ARRAY_BUFFER)}function h(g){let b=g.index,_=g.attributes.position,y=0;if(_===void 0)return;let S=b!==null?b.count:_.count-1,I=_.count>=65535?bo:So,R=new I(Math.ceil(S/3)*6,1),T=R.array;if(b!==null){let f=b.array;y=b.version;for(let M=0,F=0;M<S;M+=3){let D=f[M+0],L=f[M+1],O=f[M+2];T[F++]=D,T[F++]=L,T[F++]=L,T[F++]=O,T[F++]=O,T[F++]=D}}else{y=_.version;for(let f=0,M=0;f<S;f+=3){let F=f+0,D=f+1,L=f+2;T[M++]=F,T[M++]=D,T[M++]=D,T[M++]=L,T[M++]=L,T[M++]=F}}R.version=y;let w=r.get(g);w&&e.remove(w),r.set(g,R)}function p(g){let b=r.get(g);if(b){let _=g.index;_!==null&&b.version<_.version&&h(g)}else h(g);return r.get(g)}function m(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:p,dispose:m}}function Jy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*o),t.update(p,n,1)}function c(h,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,h*o,m),t.update(p,n,m))}function d(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,m);let b=0;for(let _=0;_<m;_++)b+=p[_];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function $y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,e,t){let n=new WeakMap,s=new on;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==h){let F=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",F)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;m===!0&&(I=1),g===!0&&(I=2),b===!0&&(I=3);let R=a.attributes.position.count*I,T=1;R>e.maxTextureSize&&(T=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let w=new Float32Array(R*T*4*h),f=new xa(w,R,T,h);f.type=si,f.needsUpdate=!0;let M=I*4;for(let D=0;D<h;D++){let L=_[D],O=y[D],N=S[D],H=R*T*4*D;for(let W=0;W<L.count;W++){let $=W*M;m===!0&&(s.fromBufferAttribute(L,W),w[H+$+0]=s.x,w[H+$+1]=s.y,w[H+$+2]=s.z,w[H+$+3]=0),g===!0&&(s.fromBufferAttribute(O,W),w[H+$+4]=s.x,w[H+$+5]=s.y,w[H+$+6]=s.z,w[H+$+7]=0),b===!0&&(s.fromBufferAttribute(N,W),w[H+$+8]=s.x,w[H+$+9]=s.y,w[H+$+10]=s.z,w[H+$+11]=N.itemSize===4?s.w:1)}}p={count:h,texture:f,size:new Me(R,T)},n.set(a,p),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Ky(i,e,t,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,h=c.geometry,p=e.get(c,h);if(r.get(p)!==d&&(e.update(p),r.set(p,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return p}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var Qy={[Pu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Du]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function e_(i,e,t,n,s,r){let o=new ii(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new Sn;d.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ct(d,h),m=new Fa(-1,1,1,-1,0,1),g=null,b=null,_=!1,y,S=null,I=[],R=!1,T=performance.now();this.setSize=function(w,f){o.setSize(w,f),a!==null&&a.setSize(w,f),l!==null&&l.setSize(w,f);for(let M=0;M<I.length;M++){let F=I[M];F.setSize&&F.setSize(w,f)}},this.setEffects=function(w){I=w,R=I.length>0&&I[0].isRenderPass===!0;let f=o.width,M=o.height;I.length>0&&a===null&&(a=new ii(f,M,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new ii(f,M,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&I.some(D=>D.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&c===null&&(c=new ki(f,M),r===!0&&(c.format=es,c.type=Cr)),o.dispose(),o.depthTexture=F?c:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let D=0;D<I.length;D++){let L=I[D];L.setSize&&L.setSize(f,M),F&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,f){if(_||w.toneMapping===Qi&&I.length===0)return!1;if(S=f,f!==null){let M=f.width,F=f.height;(o.width!==M||o.height!==F)&&this.setSize(M,F)}return R===!1&&w.setRenderTarget(o),y=w.toneMapping,w.toneMapping=Qi,!0},this.hasRenderPass=function(){return R},this.end=function(w){w.toneMapping=y,_=!0;let f=performance.now(),M=(f-T)/1e3;T=f;let F=o,D=a;for(let L=0;L<I.length;L++){let O=I[L];O.enabled!==!1&&(O.render(w,D,F,M),O.needsSwap!==!1&&(F=D,D=D===a?l:a))}if(g!==w.outputColorSpace||b!==w.toneMapping){g=w.outputColorSpace,b=w.toneMapping,h.defines={},Wt.getTransfer(g)===en&&(h.defines.SRGB_TRANSFER="");let L=Qy[b];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(S),w.render(p,m),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var hp=new ni,up=new ki(1,1),dp=new ba(1),fp=new xa,pp=new ac,mp=new Sa,V0=[],W0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function Fo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=V0[s];if(r===void 0&&(r=new Float32Array(s),V0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wh(i,e){let t=W0[e];t===void 0&&(t=new Int32Array(e),W0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),Fn(t,n)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;q0.set(n),i.uniformMatrix3fv(this.addr,!1,q0),Fn(t,n)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;X0.set(n),i.uniformMatrix4fv(this.addr,!1,X0),Fn(t,n)}}function l_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function d_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Eh(i){return i.version===0&&(i.compareFunction=Yu,i.needsUpdate=!0),i}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eh(up):r=hp,t.setTexture2D(e||r,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eh(dp):r=mp,t.setTextureCube(e||r,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fp,s)}function v_(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return __}}function M_(i,e){i.uniform1fv(this.addr,e)}function S_(i,e){let t=Fo(e,this.size,2);i.uniform2fv(this.addr,t)}function b_(i,e){let t=Fo(e,this.size,3);i.uniform3fv(this.addr,t)}function w_(i,e){let t=Fo(e,this.size,4);i.uniform4fv(this.addr,t)}function E_(i,e){let t=Fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T_(i,e){let t=Fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A_(i,e){let t=Fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function R_(i,e){i.uniform1iv(this.addr,e)}function C_(i,e){i.uniform2iv(this.addr,e)}function I_(i,e){i.uniform3iv(this.addr,e)}function P_(i,e){i.uniform4iv(this.addr,e)}function L_(i,e){i.uniform1uiv(this.addr,e)}function D_(i,e){i.uniform2uiv(this.addr,e)}function N_(i,e){i.uniform3uiv(this.addr,e)}function U_(i,e){i.uniform4uiv(this.addr,e)}function F_(i,e,t){let n=this.cache,s=e.length,r=wh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Eh(up):o=hp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function O_(i,e,t){let n=this.cache,s=e.length,r=wh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pp,r[o])}function z_(i,e,t){let n=this.cache,s=e.length,r=wh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Eh(dp):o=mp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function k_(i,e,t){let n=this.cache,s=e.length,r=wh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fp,r[o])}function B_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return w_;case 35674:return E_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}},dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ld=/(\w+)(\])?(\[|\.)?/g;function Z0(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){let n=i.name,s=n.length;for(ld.lastIndex=0;;){let r=ld.exec(n),o=ld.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Z0(t,c===void 0?new ud(a,i,e):new dd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new fd(a),Z0(t,h)),t=h}}}var No=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);H_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function J0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G_=37297,V_=0;function W_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $0=new Tt;function X_(i){Wt._getMatrix($0,Wt.workingColorSpace,i);let e=`mat3( ${$0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function j0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(e),a)}else return r}function q_(i,e){let t=X_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y_={[Pu]:"Linear",[Lu]:"Reinhard",[Du]:"Cineon",[Nu]:"ACESFilmic",[Fu]:"AgX",[Oa]:"Neutral",[Uu]:"Custom"};function Z_(i,e){let t=Y_[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new Y;function J_(){Wt.getLuminanceCoefficients(_h);let i=_h.x.toFixed(4),e=_h.y.toFixed(4),t=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function j_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Za(i){return i!==""}function K0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(i){return i.replace(Q_,ev)}function ev(i,e){let t=zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(tv,nv)}function nv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var iv={[Er]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function sv(i){return iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[Xs]:"ENVMAP_MODE_REFRACTION"};function ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[f0]:"ENVMAP_BLENDING_MIX",[p0]:"ENVMAP_BLENDING_ADD"};function lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":av[i.combine]||"ENVMAP_BLENDING_NONE"}function cv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=sv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=ov(t),h=lv(t),p=$_(t),m=j_(r),g=s.createProgram(),b,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Za).join(`
`),b.length>0&&(b+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Za).join(`
`),_.length>0&&(_+=`
`)):(b=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),_=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?zt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,q_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),o=pd(o),o=K0(o,t),o=Q0(o,t),a=pd(a),a=K0(a,t),a=Q0(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,_=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=y+b+o,I=y+_+a,R=J0(s,s.VERTEX_SHADER,S),T=J0(s,s.FRAGMENT_SHADER,I);s.attachShader(g,R),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(D){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(R)||"",N=s.getShaderInfoLog(T)||"",H=L.trim(),W=O.trim(),$=N.trim(),X=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,R,T);else{let K=j0(s,R,"vertex"),ee=j0(s,T,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+K+`
`+ee)}else H!==""?vt("WebGLProgram: Program Info Log:",H):(W===""||$==="")&&(ie=!1);ie&&(D.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:b},fragmentShader:{log:$,prefix:_}})}s.deleteShader(R),s.deleteShader(T),f=new No(s,g),M=K_(s,g)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,G_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=T,this}var hv=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function uv(i){return i===qs||i===Wa||i===Xa}function dv(i,e,t,n,s,r){let o=new _o,a=new md,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,M,F,D,L,O){let N=D.fog,H=L.geometry,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,X=e.get(f.envMap||W,$),ie=p[f.type],K=n.precision;f.precision!==null&&(K=n.getMaxPrecision(f.precision),K!==f.precision&&vt("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Te=ee!==void 0?ee.length:0,Ve=0;H.morphAttributes.position!==void 0&&(Ve=1),H.morphAttributes.normal!==void 0&&(Ve=2),H.morphAttributes.color!==void 0&&(Ve=3);let de,E,x,ae;if(ie){let Xe=ns[ie];de=Xe.vertexShader,E=Xe.fragmentShader}else{de=f.vertexShader,E=f.fragmentShader;let Xe=a.getVertexShaderStage(f),Dt=a.getFragmentShaderStage(f);a.update(f,Xe,Dt),x=Xe.id,ae=Dt.id}let st=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,Vt=L.isBatchedMesh===!0,ct=!!f.map,Mt=!!f.matcap,bt=!!X,pe=bt&&X.isPMREMTexture===!0,xe=!!f.aoMap,Ie=!!f.lightMap,Le=!!f.bumpMap&&f.wireframe===!1,Ae=!!f.normalMap,dt=!!f.displacementMap,rt=!!f.emissiveMap,Ut=!!f.metalnessMap,Ht=!!f.roughnessMap,mt=f.anisotropy>0,Z=f.clearcoat>0,$t=f.diffuseRoughness>0,Re=f.dispersion>0,tt=f.retroreflectivity>0,_e=f.iridescence>0,nn=f.sheen>0,ft=f.transmission>0,yt=mt&&!!f.anisotropyMap,U=Z&&!!f.clearcoatMap,A=Z&&!!f.clearcoatNormalMap,te=Z&&!!f.clearcoatRoughnessMap,ve=$t&&!!f.diffuseRoughnessMap,me=_e&&!!f.iridescenceMap,Ue=_e&&!!f.iridescenceThicknessMap,ze=nn&&!!f.sheenColorMap,le=nn&&!!f.sheenRoughnessMap,he=!!f.specularMap,Fe=!!f.specularColorMap,je=!!f.specularIntensityMap,V=ft&&!!f.transmissionMap,ce=ft&&!!f.thicknessMap,Se=!!f.gradientMap,we=!!f.alphaMap,ge=f.alphaTest>0,We=!!f.alphaHash,gt=!!f.extensions,be=Qi;f.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(be=i.toneMapping);let It=pe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,qe={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:de,fragmentShader:E,defines:f.defines,customVertexShaderID:x,customFragmentShaderID:ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:Vt,batchingColor:Vt&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ct,matcap:Mt,envMap:bt,envMapMode:bt&&X.mapping,envMapPMREM:pe,envMapMaxLod:pe?It.length-1:null,envMapSize:pe?It[0].width:null,aoMap:xe,lightMap:Ie,bumpMap:Le,normalMap:Ae,displacementMap:dt,emissiveMap:rt,normalMapObjectSpace:Ae&&f.normalMapType===x0,normalMapTangentSpace:Ae&&f.normalMapType===gh,packedNormalMap:Ae&&f.normalMapType===gh&&uv(f.normalMap.format),metalnessMap:Ut,roughnessMap:Ht,anisotropy:mt,anisotropyMap:yt,clearcoat:Z,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:te,diffuseRoughness:$t,diffuseRoughnessMap:ve,dispersion:Re,retroreflection:tt,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:Ue,sheen:nn,sheenColorMap:ze,sheenRoughnessMap:le,specularMap:he,specularColorMap:Fe,specularIntensityMap:je,transmission:ft,transmissionMap:V,thicknessMap:ce,gradientMap:Se,opaque:f.transparent===!1&&f.blending===Lo&&f.alphaToCoverage===!1,alphaMap:we,alphaTest:ge,alphaHash:We,combine:f.combine,mapUv:ct&&m(f.map.channel),aoMapUv:xe&&m(f.aoMap.channel),lightMapUv:Ie&&m(f.lightMap.channel),bumpMapUv:Le&&m(f.bumpMap.channel),normalMapUv:Ae&&m(f.normalMap.channel),displacementMapUv:dt&&m(f.displacementMap.channel),emissiveMapUv:rt&&m(f.emissiveMap.channel),metalnessMapUv:Ut&&m(f.metalnessMap.channel),roughnessMapUv:Ht&&m(f.roughnessMap.channel),anisotropyMapUv:yt&&m(f.anisotropyMap.channel),clearcoatMapUv:U&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:me&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:le&&m(f.sheenRoughnessMap.channel),specularMapUv:he&&m(f.specularMap.channel),specularColorMapUv:Fe&&m(f.specularColorMap.channel),specularIntensityMapUv:je&&m(f.specularIntensityMap.channel),transmissionMapUv:V&&m(f.transmissionMap.channel),thicknessMapUv:ce&&m(f.thicknessMap.channel),alphaMapUv:we&&m(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ae||mt),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(ct||we),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&Ae===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:De,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:ct&&f.map.isVideoTexture===!0&&Wt.getTransfer(f.map.colorSpace)===en,decodeVideoTextureEmissive:rt&&f.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(f.emissiveMap.colorSpace)===en,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===tn,flipSided:f.side===Gn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:gt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&f.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function b(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let F in f.defines)M.push(F),M.push(f.defines[F]);return f.isRawShaderMaterial===!1&&(_(M,f),y(M,f)),M.push(f.customProgramCacheKey),M.join()}function _(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function y(f,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let M=p[f.type],F;if(M){let D=ns[M];F=F0.clone(D.uniforms)}else F=f.uniforms;return F}function I(f,M){let F=d.get(M);return F!==void 0?++F.usedTimes:(F=new cv(i,M,f,s),c.push(F),d.set(M,F)),F}function R(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){a.remove(f)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:w}}function fv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,g,b,_,y){let S=i[e];return S===void 0?(S={id:p.id,object:p,geometry:m,material:g,materialVariant:o(p),groupOrder:b,renderOrder:p.renderOrder,z:_,group:y},i[e]=S):(S.id=p.id,S.object=p,S.geometry=m,S.material=g,S.materialVariant=o(p),S.groupOrder=b,S.renderOrder=p.renderOrder,S.z=_,S.group=y),e++,S}function l(p,m,g,b,_,y,S){S.reversedDepth===!0&&(_=-_);let I=a(p,m,g,b,_,y);g.transmission>0?n.push(I):g.transparent===!0?s.push(I):t.push(I)}function c(p,m,g,b,_,y){let S=a(p,m,g,b,_,y);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function d(p,m){t.length>1&&t.sort(p||pv),n.length>1&&n.sort(m||np),s.length>1&&s.sort(m||np)}function h(){for(let p=e,m=i.length;p<m;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function mv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new it};break;case"SpotLight":t={position:new Y,direction:new Y,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yv=0;function _v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vv(i){let e=new gv,t=xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Zt,o=new Zt;function a(c){let d=0,h=0,p=0,m=0,g=0,b=0,_=0,y=0,S=0,I=0,R=0,T=0,w=0,f=0,M=0,F=0;c.sort(_v);for(let L=0,O=c.length;L<O;L++){let N=c[L],H=N.color,W=N.intensity,$=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===qs?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=H.r*W,h+=H.g*W,p+=H.b*W;else if(N.isSunLight){let ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=X;let Te=K.getViewportCount();for(let Ve=0;Ve<Te;Ve++)n.sunShadowMatrix[b+Ve]=K.getMatrix(Ve),n.sunShadowCascade[b+Ve]=K._cascadeData[Ve];b+=Te,g++}n.sun[m]=ie,m++}else if(N.isDirectionalLight){let ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[_]=ee,n.directionalShadowMap[_]=X,n.directionalShadowMatrix[_]=N.shadow.matrix,T++}n.directional[_]=ie,_++}else if(N.isSpotLight){let ie=e.get(N);ie.position.setFromMatrixPosition(N.matrixWorld),ie.color.copy(H).multiplyScalar(W),ie.distance=$,ie.coneCos=Math.cos(N.angle),ie.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ie.decay=N.decay,n.spot[S]=ie;let K=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,K.updateMatrices(N),N.castShadow&&F++),n.spotLightMatrix[S]=K.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=X,f++}S++}else if(N.isRectAreaLight){let ie=e.get(N);ie.color.copy(H).multiplyScalar(W),ie.halfWidth.set(N.width*.5,0,0),ie.halfHeight.set(0,N.height*.5,0),n.rectArea[I]=ie,I++}else if(N.isPointLight){let ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),ie.distance=N.distance,ie.decay=N.decay,N.castShadow){let K=N.shadow,ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[y]=ee,n.pointShadowMap[y]=X,n.pointShadowMatrix[y]=N.shadow.matrix,w++}n.point[y]=ie,y++}else if(N.isHemisphereLight){let ie=e.get(N);ie.skyColor.copy(N.color).multiplyScalar(W),ie.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[R]=ie,R++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;let D=n.hash;(D.sunLength!==m||D.directionalLength!==_||D.pointLength!==y||D.spotLength!==S||D.rectAreaLength!==I||D.hemiLength!==R||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==f||D.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=_,n.spot.length=S,n.rectArea.length=I,n.point.length=y,n.hemi.length=R,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,D.sunLength=m,D.directionalLength=_,D.pointLength=y,D.spotLength=S,D.rectAreaLength=I,D.hemiLength=R,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=f,D.numSpotMaps=M,n.version=yv++)}function l(c,d){let h=0,p=0,m=0,g=0,b=0,_=0,y=d.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let R=c[S];if(R.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(y),h++}else if(R.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(y),p++}else if(R.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(y),g++}else if(R.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),b++}else if(R.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(y),m++}else if(R.isHemisphereLight){let T=n.hemi[_];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(y),_++}}}return{setup:a,setupView:l,state:n}}function sp(i){let e=new vv(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Mv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sp(i),e.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,wv=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Ev=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],rp=new Zt,Ya=new Y,cd=new Y;function Tv(i,e,t){let n=new zs,s=new Me,r=new Me,o=new on,a=new xc,l=new yc,c={},d=t.maxTextureSize,h={[ai]:Gn,[Gn]:ai,[tn]:tn},p=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Sv,fragmentShader:bv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Sn;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ct(g,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let y=this.type;this.render=function(w,f,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Jf&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let F=i.getRenderTarget(),D=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Tr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=y!==this.type;N&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=w.length;H<W;H++){let $=w[H],X=$.shadow;if(X===void 0){vt("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Po){if($.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ii(s.x,s.y,{format:qs,type:vi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new ki(s.x,s.y,si),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=ji,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=yn,X.map.depthTexture.magFilter=yn}else $.isPointLight?(X.map=new Ja(s.x),X.map.depthTexture=new ba(s.x,Hi)):(X.map=new ii(s.x,s.y),X.map.depthTexture=new ki(s.x,s.y,Hi)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=ji,this.type===Er?(X.map.depthTexture.compareFunction=K?qu:Xu,X.map.depthTexture.minFilter=ti,X.map.depthTexture.magFilter=ti):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=yn,X.map.depthTexture.magFilter=yn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ee=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,M);let Te=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Ve=0;Ve<ee;Ve++){let de=X.getCamera(Ve);if($.isPointLight){let E=X.camera,x=X.matrix,ae=$.distance||E.far;ae!==E.far&&(E.far=ae,E.updateProjectionMatrix()),Ya.setFromMatrixPosition($.matrixWorld),E.position.copy(Ya),cd.copy(E.position),cd.add(wv[Ve]),E.up.copy(Ev[Ve]),E.lookAt(cd),E.updateMatrixWorld(),x.makeTranslation(-Ya.x,-Ya.y,-Ya.z),rp.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),X._frustum.setFromProjectionMatrix(rp,E.coordinateSystem,E.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ve),i.clear();else{Ve===0&&(i.setRenderTarget(X.map),i.clear());let E=X.getViewport(Ve);o.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),O.viewport(o)}n=X.getFrustum(Ve),R(f,M,de,$,Te,this.type)}X.isPointLightShadow!==!0&&this.type===Po&&S(X,M),X.needsUpdate=!1}y=this.type,_.needsUpdate=!1,i.setRenderTarget(F,D,L)};function S(w,f){let M=e.update(b);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new ii(s.x,s.y,{format:qs,type:vi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,M,p,b,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,M,m,b,null)}function I(w,f,M,F){let D=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)D=L;else if(D=M.isPointLight===!0?l:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let O=D.uuid,N=f.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let W=H[N];W===void 0&&(W=D.clone(),H[N]=W,f.addEventListener("dispose",T)),D=W}if(D.visible=f.visible,D.wireframe=f.wireframe,F===Po?D.side=f.shadowSide!==null?f.shadowSide:f.side:D.side=f.shadowSide!==null?f.shadowSide:h[f.side],D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let O=i.properties.get(D);O.light=M}return D}function R(w,f,M,F,D,L){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Po)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let H=e.update(w),W=w.material;if(Array.isArray(W)){let $=H.groups;for(let X=0,ie=$.length;X<ie;X++){let K=$[X],ee=W[K.materialIndex];if(ee&&ee.visible){let Te=I(w,ee,F,L);w.onBeforeShadow(i,w,f,M,H,Te,K),i.renderBufferDirect(M,null,H,Te,w,K),w.onAfterShadow(i,w,f,M,H,Te,K)}}}else if(W.visible){let $=I(w,W,F,L);w.onBeforeShadow(i,w,f,M,H,$,null),i.renderBufferDirect(M,null,H,$,w,null),w.onAfterShadow(i,w,f,M,H,$,null)}}let N=w.children;for(let H=0,W=N.length;H<W;H++)R(N[H],f,M,F,D,L)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let F=c[M],D=w.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function Av(i,e){function t(){let V=!1,ce=new on,Se=null,we=new on(0,0,0,0);return{setMask:function(ge){Se!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),Se=ge)},setLocked:function(ge){V=ge},setClear:function(ge,We,gt,be,It){It===!0&&(ge*=be,We*=be,gt*=be),ce.set(ge,We,gt,be),we.equals(ce)===!1&&(i.clearColor(ge,We,gt,be),we.copy(ce))},reset:function(){V=!1,Se=null,we.set(-1,0,0,0)}}}function n(){let V=!1,ce=!1,Se=null,we=null,ge=null;return{setReversed:function(We){if(ce!==We){let gt=e.get("EXT_clip_control");We?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),ce=We;let be=ge;ge=null,this.setClear(be)}},getReversed:function(){return ce},setTest:function(We){We?De(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(We){Se!==We&&!V&&(i.depthMask(We),Se=We)},setFunc:function(We){if(ce&&(We=R0[We]),we!==We){switch(We){case $l:i.depthFunc(i.NEVER);break;case jl:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case fo:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=We}},setLocked:function(We){V=We},setClear:function(We){ge!==We&&(ge=We,ce&&(We=1-We),i.clearDepth(We))},reset:function(){V=!1,Se=null,we=null,ge=null,ce=!1}}}function s(){let V=!1,ce=null,Se=null,we=null,ge=null,We=null,gt=null,be=null,It=null;return{setTest:function(qe){V||(qe?De(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(qe){ce!==qe&&!V&&(i.stencilMask(qe),ce=qe)},setFunc:function(qe,Xe,Dt){(Se!==qe||we!==Xe||ge!==Dt)&&(i.stencilFunc(qe,Xe,Dt),Se=qe,we=Xe,ge=Dt)},setOp:function(qe,Xe,Dt){(We!==qe||gt!==Xe||be!==Dt)&&(i.stencilOp(qe,Xe,Dt),We=qe,gt=Xe,be=Dt)},setLocked:function(qe){V=qe},setClear:function(qe){It!==qe&&(i.clearStencil(qe),It=qe)},reset:function(){V=!1,ce=null,Se=null,we=null,ge=null,We=null,gt=null,be=null,It=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,d={},h={},p={},m=new WeakMap,g=[],b=null,_=!1,y=null,S=null,I=null,R=null,T=null,w=null,f=null,M=new it(0,0,0),F=0,D=!1,L=null,O=null,N=null,H=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=ie>=2);let ee=null,Te={},Ve=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),E=new on().fromArray(Ve),x=new on().fromArray(de);function ae(V,ce,Se,we){let ge=new Uint8Array(4),We=i.createTexture();i.bindTexture(V,We),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<Se;gt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return We}let st={};st[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),De(i.DEPTH_TEST),o.setFunc(fo),Ae(!1),dt(wu),De(i.CULL_FACE),Ie(Tr);function De(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function nt(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function Vt(V,ce){return V===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ce&&p[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),p[i.DRAW_FRAMEBUFFER]=ce,p[i.READ_FRAMEBUFFER]=ce,!0):p[V]===ce?!1:(i.bindFramebuffer(V,ce),p[V]=ce,!0)}function ct(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),p[V]||null}function Mt(V,ce){let Se=g,we=!1;if(V){Se=m.get(ce),Se===void 0&&(Se=[],m.set(ce,Se));let ge=V.textures;if(Se.length!==ge.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let We=0,gt=ge.length;We<gt;We++)Se[We]=i.COLOR_ATTACHMENT0+We;Se.length=ge.length,we=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,we=!0);we&&i.drawBuffers(Se)}function bt(V){return b!==V?(i.useProgram(V),b=V,!0):!1}let pe={[Ar]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};pe[Qf]=i.MIN,pe[e0]=i.MAX;let xe={[t0]:i.ZERO,[Pc]:i.ONE,[n0]:i.SRC_COLOR,[Ru]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[o0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[i0]:i.ONE_MINUS_SRC_COLOR,[Cu]:i.ONE_MINUS_SRC_ALPHA,[a0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[d0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(V,ce,Se,we,ge,We,gt,be,It,qe){if(V===Tr){_===!0&&(nt(i.BLEND),_=!1);return}if(_===!1&&(De(i.BLEND),_=!0),V!==$f){if(V!==y||qe!==D){if((S!==Ar||T!==Ar)&&(i.blendEquation(i.FUNC_ADD),S=Ar,T=Ar),qe)switch(V){case Lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",V);break}else switch(V){case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",V);break}I=null,R=null,w=null,f=null,M.set(0,0,0),F=0,y=V,D=qe}return}ge=ge||ce,We=We||Se,gt=gt||we,(ce!==S||ge!==T)&&(i.blendEquationSeparate(pe[ce],pe[ge]),S=ce,T=ge),(Se!==I||we!==R||We!==w||gt!==f)&&(i.blendFuncSeparate(xe[Se],xe[we],xe[We],xe[gt]),I=Se,R=we,w=We,f=gt),(be.equals(M)===!1||It!==F)&&(i.blendColor(be.r,be.g,be.b,It),M.copy(be),F=It),y=V,D=!1}function Le(V,ce){V.side===tn?nt(i.CULL_FACE):De(i.CULL_FACE);let Se=V.side===Gn;ce&&(Se=!Se),Ae(Se),V.blending===Lo&&V.transparent===!1?Ie(Tr):Ie(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let we=V.stencilWrite;a.setTest(we),we&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(V){L!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),L=V)}function dt(V){V!==Yf?(De(i.CULL_FACE),V!==O&&(V===wu?i.cullFace(i.BACK):V===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),O=V}function rt(V){V!==N&&(X&&i.lineWidth(V),N=V)}function Ut(V,ce,Se){V?(De(i.POLYGON_OFFSET_FILL),(H!==ce||W!==Se)&&(H=ce,W=Se,o.getReversed()&&(ce=-ce,Se=-Se),i.polygonOffset(ce,Se))):nt(i.POLYGON_OFFSET_FILL)}function Ht(V){V?De(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function mt(V){V===void 0&&(V=i.TEXTURE0+$-1),ee!==V&&(i.activeTexture(V),ee=V)}function Z(V,ce,Se){Se===void 0&&(ee===null?Se=i.TEXTURE0+$-1:Se=ee);let we=Te[Se];we===void 0&&(we={type:void 0,texture:void 0},Te[Se]=we),(we.type!==V||we.texture!==ce)&&(ee!==Se&&(i.activeTexture(Se),ee=Se),i.bindTexture(V,ce||st[V]),we.type=V,we.texture=ce)}function $t(){let V=Te[ee];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function _e(){try{i.texSubImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function nn(){try{i.texSubImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function U(){try{i.texStorage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function A(){try{i.texStorage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function te(){try{i.texImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function ve(){try{i.texImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function me(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function Ue(V,ce){h[V]!==ce&&(i.pixelStorei(V,ce),h[V]=ce)}function ze(V){E.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),E.copy(V))}function le(V){x.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),x.copy(V))}function he(V,ce){let Se=c.get(ce);Se===void 0&&(Se=new WeakMap,c.set(ce,Se));let we=Se.get(V);we===void 0&&(we=i.getUniformBlockIndex(ce,V.name),i.uniformBlockBinding(ce,we,we),Se.set(V,we))}function Fe(V,ce,Se){let ge=c.get(ce).get(V);l[ge]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,Se),l[ge]=Se)}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},ee=null,Te={},p={},l={},m=new WeakMap,g=[],b=null,_=!1,y=null,S=null,I=null,R=null,T=null,w=null,f=null,M=new it(0,0,0),F=0,D=!1,L=null,O=null,N=null,H=null,W=null,E.set(0,0,i.canvas.width,i.canvas.height),x.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:De,disable:nt,bindFramebuffer:Vt,getBoundFramebuffer:ct,drawBuffers:Mt,useProgram:bt,setBlending:Ie,setMaterial:Le,setFlipSided:Ae,setCullFace:dt,setLineWidth:rt,setPolygonOffset:Ut,setScissorTest:Ht,activeTexture:mt,bindTexture:Z,unbindTexture:$t,compressedTexImage2D:Re,compressedTexImage3D:tt,texImage2D:te,texImage3D:ve,pixelStorei:Ue,getParameter:me,updateUBOMapping:he,uniformBlockBinding:Fe,texStorage2D:U,texStorage3D:A,texSubImage2D:_e,texSubImage3D:nn,compressedTexSubImage2D:ft,compressedTexSubImage3D:yt,scissor:ze,viewport:le,reset:je}}function Rv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,h=new Set,p,m=new WeakMap,g=new Set,b=new FinalizationRegistry(U=>g.delete(U)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,A){return _?new OffscreenCanvas(U,A):ga("canvas")}function S(U,A,te){let ve=1,me=yt(U);if((me.width>te||me.height>te)&&(ve=te/Math.max(me.width,me.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ue=Math.floor(ve*me.width),ze=Math.floor(ve*me.height);p===void 0&&(p=y(Ue,ze));let le=A?y(Ue,ze):p;return le.width=Ue,le.height=ze,le.getContext("2d").drawImage(U,0,0,Ue,ze),vt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ue+"x"+ze+")."),le}else return"data"in U&&vt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),U;return U}function I(U){return U.type===si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function R(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,A,te,ve,me,Ue=!1){if(U!==null){if(i[U]!==void 0)return i[U];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ze;ve&&(ze=e.get("EXT_texture_norm16"),ze||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=A;if(A===i.RED&&(te===i.FLOAT&&(le=i.R32F),te===i.HALF_FLOAT&&(le=i.R16F),te===i.UNSIGNED_BYTE&&(le=i.R8),te===i.UNSIGNED_SHORT&&ze&&(le=ze.R16_EXT),te===i.SHORT&&ze&&(le=ze.R16_SNORM_EXT)),A===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.R8UI),te===i.UNSIGNED_SHORT&&(le=i.R16UI),te===i.UNSIGNED_INT&&(le=i.R32UI),te===i.BYTE&&(le=i.R8I),te===i.SHORT&&(le=i.R16I),te===i.INT&&(le=i.R32I)),A===i.RG&&(te===i.FLOAT&&(le=i.RG32F),te===i.HALF_FLOAT&&(le=i.RG16F),te===i.UNSIGNED_BYTE&&(le=i.RG8),te===i.UNSIGNED_SHORT&&ze&&(le=ze.RG16_EXT),te===i.SHORT&&ze&&(le=ze.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RG8UI),te===i.UNSIGNED_SHORT&&(le=i.RG16UI),te===i.UNSIGNED_INT&&(le=i.RG32UI),te===i.BYTE&&(le=i.RG8I),te===i.SHORT&&(le=i.RG16I),te===i.INT&&(le=i.RG32I)),A===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RGB8UI),te===i.UNSIGNED_SHORT&&(le=i.RGB16UI),te===i.UNSIGNED_INT&&(le=i.RGB32UI),te===i.BYTE&&(le=i.RGB8I),te===i.SHORT&&(le=i.RGB16I),te===i.INT&&(le=i.RGB32I)),A===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),te===i.UNSIGNED_INT&&(le=i.RGBA32UI),te===i.BYTE&&(le=i.RGBA8I),te===i.SHORT&&(le=i.RGBA16I),te===i.INT&&(le=i.RGBA32I)),A===i.RGB&&(te===i.UNSIGNED_SHORT&&ze&&(le=ze.RGB16_EXT),te===i.SHORT&&ze&&(le=ze.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),A===i.RGBA){let he=Ue?ma:Wt.getTransfer(me);te===i.FLOAT&&(le=i.RGBA32F),te===i.HALF_FLOAT&&(le=i.RGBA16F),te===i.UNSIGNED_BYTE&&(le=he===en?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&ze&&(le=ze.RGBA16_EXT),te===i.SHORT&&ze&&(le=ze.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function f(U,A){let te;return U?A===null||A===Hi||A===Cr?te=i.DEPTH24_STENCIL8:A===si?te=i.DEPTH32F_STENCIL8:A===Do&&(te=i.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Hi||A===Cr?te=i.DEPTH_COMPONENT24:A===si?te=i.DEPTH_COMPONENT32F:A===Do&&(te=i.DEPTH_COMPONENT16),te}function M(U,A){return I(U)===!0||U.isFramebufferTexture&&U.minFilter!==yn&&U.minFilter!==ti?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function F(U){let A=new WeakRef(U);n.get(U).__ref=A,g.add(A),b.register(U,A,A)}function D(U){let A=n.get(U).__ref;A!==void 0&&(g.delete(A),b.unregister(A))}function L(U){N(U.target)}function O(U){H(U.target)}function N(U){U.removeEventListener("dispose",L),D(U),$(U),U.isVideoTexture&&d.delete(U),U.isHTMLTexture&&h.delete(U)}function H(U){U.removeEventListener("dispose",O),D(U),ie(U)}function W(){for(let U of g){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):N(A))}g.clear(),h.clear()}function $(U){let A=n.get(U);if(A.__webglInit===void 0)return;let te=U.source,ve=m.get(te);if(ve){let me=ve[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(U),Object.keys(ve).length===0&&m.delete(te)}n.remove(U)}function X(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let te=U.source,ve=m.get(te);delete ve[A.__cacheKey],o.memory.textures--}function ie(U){let A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let te=U.depthTexture;if(te&&te.renderTarget===U&&N(te),U.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let Ue=0;Ue<A.__webglFramebuffer[me].length;Ue++)i.deleteFramebuffer(A.__webglFramebuffer[me][Ue]);else i.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)i.deleteFramebuffer(A.__webglFramebuffer[me]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ve=U.textures;for(let me=0,Ue=ve.length;me<Ue;me++){let ze=n.get(ve[me]);ze.__webglTexture&&(i.deleteTexture(ze.__webglTexture),o.memory.textures--),n.remove(ve[me])}n.remove(U)}let K=0;function ee(){K=0}function Te(){return K}function Ve(U){K=U}function de(){let U=K;return U>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,U}function E(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function x(U,A){let te=n.get(U);if(U.isVideoTexture&&nn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){let ve=U.image;if(ve===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(te,U,A);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+A)}function ae(U,A){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){Ie(te,U,A);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+A)}function st(U,A){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){Ie(te,U,A);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+A)}function De(U,A){let te=n.get(U);if(U.version>0&&te.__version!==U.version){Le(te,U,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+A)}let nt={[po]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},Vt={[yn]:i.NEAREST,[Lc]:i.NEAREST_MIPMAP_NEAREST,[zu]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[m0]:i.LINEAR_MIPMAP_NEAREST,[Rr]:i.LINEAR_MIPMAP_LINEAR},ct={[_0]:i.NEVER,[Yu]:i.ALWAYS,[v0]:i.LESS,[Xu]:i.LEQUAL,[M0]:i.EQUAL,[qu]:i.GEQUAL,[S0]:i.GREATER,[b0]:i.NOTEQUAL};function Mt(U,A){let te=A.magFilter,ve=A.minFilter;if(A.type===si&&A.format!==ji&&A.format!==es&&e.has("OES_texture_float_linear")===!1&&((te!==yn||ve!==yn&&ve!==Lc)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=yn,ve=ve!==yn&&ve!==ti&&A.mipmaps.length>0?Lc:yn),i.texParameteri(U,i.TEXTURE_WRAP_S,nt[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,nt[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,nt[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Vt[te]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Vt[ve]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ct[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===yn||A.minFilter!==zu&&A.minFilter!==Rr||A.type===si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function bt(U,A){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",L),F(A));let ve=A.source,me=m.get(ve);me===void 0&&(me={},m.set(ve,me));let Ue=E(A);if(Ue!==U.__cacheKey){me[Ue]===void 0&&(me[Ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),me[Ue].usedTimes++;let ze=me[U.__cacheKey];ze!==void 0&&(me[U.__cacheKey].usedTimes--,ze.usedTimes===0&&X(A)),U.__cacheKey=Ue,U.__webglTexture=me[Ue].texture}return te}function pe(U,A,te){return Math.floor(Math.floor(U/te)/A)}function xe(U,A,te,ve){let Ue=U.updateRanges;if(Ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,te,ve,A.data);else{Ue.sort((je,V)=>je.start-V.start);let ze=0;for(let je=1;je<Ue.length;je++){let V=Ue[ze],ce=Ue[je],Se=V.start+V.count,we=pe(ce.start,A.width,4),ge=pe(V.start,A.width,4);ce.start<=Se+1&&we===ge&&pe(ce.start+ce.count-1,A.width,4)===we?V.count=Math.max(V.count,ce.start+ce.count-V.start):(++ze,Ue[ze]=ce)}Ue.length=ze+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let je=0,V=Ue.length;je<V;je++){let ce=Ue[je],Se=Math.floor(ce.start/4),we=Math.ceil(ce.count/4),ge=Se%A.width,We=Math.floor(Se/A.width),gt=we,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,ge,We,gt,be,te,ve,A.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function Ie(U,A,te){let ve=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=i.TEXTURE_3D);let me=bt(U,A),Ue=A.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+te);let ze=n.get(Ue);if(Ue.version!==ze.__version||me===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let be=Wt.getPrimaries(Wt.workingColorSpace),It=A.colorSpace===vs?null:Wt.getPrimaries(A.colorSpace),qe=A.colorSpace===vs||be===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let he=S(A.image,!1,s.maxTextureSize);he=ft(A,he);let Fe=r.convert(A.format,A.colorSpace),je=r.convert(A.type),V=w(A.internalFormat,Fe,je,A.normalized,A.colorSpace,A.isVideoTexture);Mt(ve,A);let ce,Se=A.mipmaps,we=A.isVideoTexture!==!0,ge=ze.__version===void 0||me===!0,We=Ue.dataReady,gt=M(A,he);if(A.isDepthTexture)V=f(A.format===es,A.type),ge&&(we?t.texStorage2D(i.TEXTURE_2D,1,V,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,V,he.width,he.height,0,Fe,je,null));else if(A.isDataTexture)if(Se.length>0){we&&ge&&t.texStorage2D(i.TEXTURE_2D,gt,V,Se[0].width,Se[0].height);for(let be=0,It=Se.length;be<It;be++)ce=Se[be],we?We&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ce.width,ce.height,Fe,je,ce.data):t.texImage2D(i.TEXTURE_2D,be,V,ce.width,ce.height,0,Fe,je,ce.data);A.generateMipmaps=!1}else we?(ge&&t.texStorage2D(i.TEXTURE_2D,gt,V,he.width,he.height),We&&xe(A,he,Fe,je)):t.texImage2D(i.TEXTURE_2D,0,V,he.width,he.height,0,Fe,je,he.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,V,Se[0].width,Se[0].height,he.depth);for(let be=0,It=Se.length;be<It;be++)if(ce=Se[be],A.format!==Gi)if(Fe!==null)if(we){if(We)if(A.layerUpdates.size>0){let qe=nd(ce.width,ce.height,A.format,A.type);for(let Xe of A.layerUpdates){let Dt=ce.data.subarray(Xe*qe/ce.data.BYTES_PER_ELEMENT,(Xe+1)*qe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Xe,ce.width,ce.height,1,Fe,Dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ce.width,ce.height,he.depth,Fe,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,V,ce.width,ce.height,he.depth,0,ce.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ce.width,ce.height,he.depth,Fe,je,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,V,ce.width,ce.height,he.depth,0,Fe,je,ce.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&ge&&t.texStorage2D(i.TEXTURE_2D,gt,V,Se[0].width,Se[0].height);for(let be=0,It=Se.length;be<It;be++)ce=Se[be],A.format!==Gi?Fe!==null?we?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ce.width,ce.height,Fe,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,be,V,ce.width,ce.height,0,ce.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?We&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ce.width,ce.height,Fe,je,ce.data):t.texImage2D(i.TEXTURE_2D,be,V,ce.width,ce.height,0,Fe,je,ce.data)}else if(A.isDataArrayTexture)if(we){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,V,he.width,he.height,he.depth),We)if(A.layerUpdates.size>0){let be=nd(he.width,he.height,A.format,A.type);for(let It of A.layerUpdates){let qe=he.data.subarray(It*be/he.data.BYTES_PER_ELEMENT,(It+1)*be/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,he.width,he.height,1,Fe,je,qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Fe,je,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,he.width,he.height,he.depth,0,Fe,je,he.data);else if(A.isData3DTexture)we?(ge&&t.texStorage3D(i.TEXTURE_3D,gt,V,he.width,he.height,he.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Fe,je,he.data)):t.texImage3D(i.TEXTURE_3D,0,V,he.width,he.height,he.depth,0,Fe,je,he.data);else if(A.isFramebufferTexture){if(ge)if(we)t.texStorage2D(i.TEXTURE_2D,gt,V,he.width,he.height);else{let be=he.width,It=he.height;for(let qe=0;qe<gt;qe++)t.texImage2D(i.TEXTURE_2D,qe,V,be,It,0,Fe,je,null),be>>=1,It>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==be){be.appendChild(he),h.add(A),be.onpaint=Dt=>{let Pt=Dt.changedElements;for(let zn of h)Pt.includes(zn.image)&&(zn.needsUpdate=!0)},be.requestPaint();return}let It;try{It=be.getElementImageDefaultSize(he)}catch(Dt){if(Dt.name!=="InvalidStateError")throw Dt;be.requestPaint();return}let qe=Math.ceil(It.width),Xe=Math.ceil(It.height);if(qe===0||Xe===0)return;(ge||U.__width!==qe||U.__height!==Xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Xe,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=qe,U.__height=Xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:qe,height:Xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(we&&ge){let be=yt(Se[0]);t.texStorage2D(i.TEXTURE_2D,gt,V,be.width,be.height)}for(let be=0,It=Se.length;be<It;be++)ce=Se[be],we?We&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Fe,je,ce):t.texImage2D(i.TEXTURE_2D,be,V,Fe,je,ce);A.generateMipmaps=!1}else if(we){if(ge){let be=yt(he);t.texStorage2D(i.TEXTURE_2D,gt,V,be.width,be.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,je,he)}else t.texImage2D(i.TEXTURE_2D,0,V,Fe,je,he);I(A)&&A.mipmapsAutoUpdate===!0&&R(ve),ze.__version=Ue.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Le(U,A,te){if(A.image.length!==6)return;let ve=bt(U,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+te);let Ue=n.get(me);if(me.version!==Ue.__version||ve===!0){t.activeTexture(i.TEXTURE0+te);let ze=Wt.getPrimaries(Wt.workingColorSpace),le=A.colorSpace===vs?null:Wt.getPrimaries(A.colorSpace),he=A.colorSpace===vs||ze===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Fe=A.isCompressedTexture||A.image[0].isCompressedTexture,je=A.image[0]&&A.image[0].isDataTexture,V=[];for(let Xe=0;Xe<6;Xe++)!Fe&&!je?V[Xe]=S(A.image[Xe],!0,s.maxCubemapSize):V[Xe]=je?A.image[Xe].image:A.image[Xe],V[Xe]=ft(A,V[Xe]);let ce=V[0],Se=r.convert(A.format,A.colorSpace),we=r.convert(A.type),ge=w(A.internalFormat,Se,we,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,gt=Ue.__version===void 0||ve===!0,be=me.dataReady,It=M(A,ce);Mt(i.TEXTURE_CUBE_MAP,A);let qe;if(A.isDepthTexture){if(ge=f(A.format===es,A.type),gt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,ce.width,ce.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ge,ce.width,ce.height,0,Se,we,null)}else if(Fe){We&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,ge,ce.width,ce.height);for(let Xe=0;Xe<6;Xe++){qe=V[Xe].mipmaps;for(let Dt=0;Dt<qe.length;Dt++){let Pt=qe[Dt];A.format!==Gi?Se!==null?We?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,0,0,Pt.width,Pt.height,Se,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,ge,Pt.width,Pt.height,0,Pt.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,0,0,Pt.width,Pt.height,Se,we,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,ge,Pt.width,Pt.height,0,Se,we,Pt.data)}}}else{if(qe=A.mipmaps,We&&gt){qe.length>0&&It++;let Xe=yt(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,It,ge,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(je){We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,V[Xe].width,V[Xe].height,Se,we,V[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ge,V[Xe].width,V[Xe].height,0,Se,we,V[Xe].data);for(let Dt=0;Dt<qe.length;Dt++){let zn=qe[Dt].image[Xe].image;We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,0,0,zn.width,zn.height,Se,we,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,ge,zn.width,zn.height,0,Se,we,zn.data)}}else{We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Se,we,V[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ge,Se,we,V[Xe]);for(let Dt=0;Dt<qe.length;Dt++){let Pt=qe[Dt];We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,0,0,Se,we,Pt.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,ge,Se,we,Pt.image[Xe])}}}I(A)&&A.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Ue.__version=me.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Ae(U,A,te,ve,me,Ue){let ze=r.convert(te.format,te.colorSpace),le=r.convert(te.type),he=w(te.internalFormat,ze,le,te.normalized,te.colorSpace),Fe=n.get(A),je=n.get(te);if(je.__renderTarget=A,!Fe.__hasExternalTextures){let V=Math.max(1,A.width>>Ue),ce=Math.max(1,A.height>>Ue);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Ue,he,V,ce,A.depth,0,ze,le,null):t.texImage2D(me,Ue,he,V,ce,0,ze,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),_e(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,me,je.__webglTexture,0,tt(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,me,je.__webglTexture,Ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(U,A,te){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let ve=A.depthTexture,me=ve&&ve.isDepthTexture?ve.type:null,Ue=f(A.stencilBuffer,me),ze=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(A),Ue,A.width,A.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(A),Ue,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,U)}else{let ve=A.textures;for(let me=0;me<ve.length;me++){let Ue=ve[me],ze=r.convert(Ue.format,Ue.colorSpace),le=r.convert(Ue.type),he=w(Ue.internalFormat,ze,le,Ue.normalized,Ue.colorSpace);_e(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(A),he,A.width,A.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(A),he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(U,A,te){let ve=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(A.depthTexture);me.__renderTarget=A;let Ue=ve?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||Ue.width!==A.width||Ue.height!==A.height)&&(Ue.width=A.width,Ue.height=A.height,A.depthTexture.needsUpdate=!0),ve?De(A.depthTexture,0):x(A.depthTexture,0);let ze=me.__webglTexture,le=tt(A),he=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Fe=A.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ji)_e(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,he,ze,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,he,ze,0);else if(A.depthTexture.format===es)_e(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,he,ze,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,he,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(U){let A=n.get(U),te=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ve){let me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ve.removeEventListener("dispose",me)};ve.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=ve}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(te)for(let ve=0;ve<6;ve++)rt(A.__webglFramebuffer[ve],U,ve);else U.texture.mipmaps.length>0?rt(A.__webglFramebuffer[0],U,0):rt(A.__webglFramebuffer,U,0);else if(te){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]===void 0)A.__webglDepthbuffer[ve]=i.createRenderbuffer(),dt(A.__webglDepthbuffer[ve],U,!1);else{let me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=A.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ue)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),dt(A.__webglDepthbuffer,U,!1);else{let me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(U,A,te){let ve=n.get(U);A!==void 0&&Ae(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ut(U)}function mt(U){let A=U.texture,te=n.get(U),ve=n.get(A);U.addEventListener("dispose",O),F(U);let me=U.textures,Ue=U.isWebGLCubeRenderTarget===!0,ze=me.length>1;if(ze||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=A.version,o.memory.textures++),Ue){te.__webglFramebuffer=[];for(let le=0;le<6;le++)if(A.mipmaps.length>0){te.__webglFramebuffer[le]=[];for(let he=0;he<A.mipmaps.length;he++)te.__webglFramebuffer[le][he]=i.createFramebuffer()}else te.__webglFramebuffer[le]=i.createFramebuffer()}else{if(A.mipmaps.length>0){te.__webglFramebuffer=[];for(let le=0;le<A.mipmaps.length;le++)te.__webglFramebuffer[le]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ze)for(let le=0,he=me.length;le<he;le++){let Fe=n.get(me[le]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&_e(U)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let le=0;le<me.length;le++){let he=me[le];te.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[le]);let Fe=r.convert(he.format,he.colorSpace),je=r.convert(he.type),V=w(he.internalFormat,Fe,je,he.normalized,he.colorSpace,U.isXRRenderTarget===!0),ce=tt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,V,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,te.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,A);for(let le=0;le<6;le++)if(A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Ae(te.__webglFramebuffer[le][he],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,he);else Ae(te.__webglFramebuffer[le],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);I(A)?R(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let le=0,he=me.length;le<he;le++){let Fe=me[le],je=n.get(Fe),V=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,je.__webglTexture),Mt(V,Fe),Ae(te.__webglFramebuffer,U,Fe,i.COLOR_ATTACHMENT0+le,V,0),I(Fe)&&R(V)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ve.__webglTexture),Mt(le,A),A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Ae(te.__webglFramebuffer[he],U,A,i.COLOR_ATTACHMENT0,le,he);else Ae(te.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,le,0);I(A)?R(le):A.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ut(U)}function Z(U){let A=U.textures;for(let te=0,ve=A.length;te<ve;te++){let me=A[te];if(I(me)&&me.mipmapsAutoUpdate===!0){let Ue=T(U),ze=n.get(me).__webglTexture;t.bindTexture(Ue,ze),R(Ue),t.unbindTexture()}}}let $t=[];function Re(U){if(U.samples>0){if(_e(U)===!1){let A=U.textures,te=U.width,ve=U.height,me=i.COLOR_BUFFER_BIT,Ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(U),le=A.length>1;if(le)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Fe]);let je=n.get(A[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,te,ve,0,0,te,ve,me,i.NEAREST),l===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+Fe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&$t.push(Ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Fe]);let je=n.get(A[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function tt(U){return Math.min(s.maxSamples,U.samples)}function _e(U){let A=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nn(U){let A=o.render.frame;d.get(U)!==A&&(d.set(U,A),U.update())}function ft(U,A){let te=U.colorSpace,ve=U.format,me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==pa&&te!==vs&&(Wt.getTransfer(te)===en?(ve!==Gi||me!==li)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",te)),A}function yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=ee,this.getTextureUnits=Te,this.setTextureUnits=Ve,this.setTexture2D=x,this.setTexture2DArray=ae,this.setTexture3D=st,this.setTextureCube=De,this.rebindTextures=Ht,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=_e,this.dispose=W}function Cv(i,e){function t(n,s=vs){let r,o=Wt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Bu)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===Gi)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Ba||n===Ha||n===Ga||n===Va)if(o===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Hc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Wa||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===Jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===jc||n===Kc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hh||n===uh||n===dh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hh)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===ph||n===Xa||n===mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yi({vertexShader:Iv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,p=null,m=null,g=null,b=typeof XRWebGLBinding<"u",_=new xd,y={},S=t.getContextAttributes(),I=null,R=null,T=[],w=[],f=new Me,M=null,F=null,D=new Xn;D.viewport=new on;let L=new Xn;L.viewport=new on;let O=[D,L],N=new Cc,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let x=T[E];return x===void 0&&(x=new vo,T[E]=x),x.getTargetRaySpace()},this.getControllerGrip=function(E){let x=T[E];return x===void 0&&(x=new vo,T[E]=x),x.getGripSpace()},this.getHand=function(E){let x=T[E];return x===void 0&&(x=new vo,T[E]=x),x.getHandSpace()};function $(E){let x=w.indexOf(E.inputSource);if(x===-1)return;let ae=T[x];ae!==void 0&&(ae.update(E.inputSource,E.frame,c||o),ae.dispatchEvent({type:E.type,data:E.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let E=0;E<T.length;E++){let x=w[E];x!==null&&(w[E]=null,T[E].disconnect(x))}H=null,W=null,_.reset();for(let E in y)delete y[E];if(e.setRenderTarget(I),m=null,p=null,h=null,s=null,R=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(f.width,f.height,!1),F!==null){let E=F.camera;E.fov=F.fov,E.zoom=F.zoom,E.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(f),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,st=null,De=null;S.depth&&(De=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?es:ji,st=S.stencil?Cr:Hi);let nt={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(nt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),R=new ii(p.textureWidth,p.textureHeight,{format:Gi,type:li,depthTexture:new ki(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new ii(m.framebufferWidth,m.framebufferHeight,{format:Gi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(E){for(let x=0;x<E.removed.length;x++){let ae=E.removed[x],st=w.indexOf(ae);st>=0&&(w[st]=null,T[st].disconnect(ae))}for(let x=0;x<E.added.length;x++){let ae=E.added[x],st=w.indexOf(ae);if(st===-1){for(let nt=0;nt<T.length;nt++)if(nt>=w.length){w.push(ae),st=nt;break}else if(w[nt]===null){w[nt]=ae,st=nt;break}if(st===-1)break}let De=T[st];De&&De.connect(ae)}}function K(E,x){x===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(x.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let x=E.near,ae=E.far;_.texture!==null&&(_.depthNear>0&&(x=_.depthNear),_.depthFar>0&&(ae=_.depthFar)),N.near=L.near=D.near=x,N.far=L.far=D.far=ae,(H!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,W=N.far),N.layers.mask=E.layers.mask|6,D.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let st=E.parent,De=N.cameras;K(N,st);for(let nt=0;nt<De.length;nt++)K(De[nt],st);N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&E.isPerspectiveCamera&&(F={camera:E,fov:E.fov,zoom:E.zoom}),ee(E,N,st)};function ee(E,x,ae){ae===null?E.matrix.copy(x.matrixWorld):(E.matrix.copy(ae.matrixWorld),E.matrix.invert(),E.matrix.multiply(x.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(x.projectionMatrix),E.projectionMatrixInverse.copy(x.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=xo*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(E){l=E,p!==null&&(p.fixedFoveation=E),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=E)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(E){return y[E]};let Te=null;function Ve(E,x){if(d=x.getViewerPose(c||o),g=x,d!==null){let ae=d.views;m!==null&&(e.setRenderTargetFramebuffer(R,m.framebuffer),e.setRenderTarget(R));let st=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,st=!0);for(let ct=0;ct<ae.length;ct++){let Mt=ae[ct],bt=null;if(m!==null)bt=m.getViewport(Mt);else{let xe=h.getViewSubImage(p,Mt);bt=xe.viewport,ct===0&&(e.setRenderTargetTextures(R,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(R))}let pe=O[ct];pe===void 0&&(pe=new Xn,pe.layers.enable(ct),pe.viewport=new on,O[ct]=pe),pe.matrix.fromArray(Mt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Mt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(bt.x,bt.y,bt.width,bt.height),ct===0&&(N.matrix.copy(pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),st===!0&&N.cameras.push(pe)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ct=h.getDepthInformation(ae[0]);ct&&ct.isValid&&ct.texture&&_.init(ct,s.renderState)}if(De&&De.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ct=0;ct<ae.length;ct++){let Mt=ae[ct].camera;if(Mt){let bt=y[Mt];bt||(bt=new wa,y[Mt]=bt);let pe=h.getCameraImage(Mt);bt.sourceTexture=pe}}}}for(let ae=0;ae<T.length;ae++){let st=w[ae],De=T[ae];st!==null&&De!==void 0&&De.update(st,x,c||o)}Te&&Te(E,x),x.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:x}),g=null}let de=new op;de.setAnimationLoop(Ve),this.setAnimationLoop=function(E){Te=E},this.dispose=function(){}}},Lv=new Zt,gp=new Tt;gp.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e){function t(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function n(_,y){y.color.getRGB(_.fogColor.value,Qu(i)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function s(_,y,S,I,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(_,y):y.isMeshLambertMaterial?(r(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(_,y),h(_,y)):y.isMeshPhongMaterial?(r(_,y),d(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(_,y),p(_,y),y.isMeshPhysicalMaterial&&m(_,y,R)):y.isMeshMatcapMaterial?(r(_,y),g(_,y)):y.isMeshDepthMaterial?r(_,y):y.isMeshDistanceMaterial?(r(_,y),b(_,y)):y.isMeshNormalMaterial?r(_,y):y.isLineBasicMaterial?(o(_,y),y.isLineDashedMaterial&&a(_,y)):y.isPointsMaterial?l(_,y,S,I):y.isSpriteMaterial?c(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,t(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Gn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,t(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Gn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,t(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,t(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let S=e.get(y),I=S.envMap,R=S.envMapRotation;I&&(_.envMap.value=I,_.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(gp),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,_.aoMapTransform))}function o(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform))}function a(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function l(_,y,S,I){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*S,_.scale.value=I*.5,y.map&&(_.map.value=y.map,t(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function c(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function d(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function h(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function p(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function m(_,y,S){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Gn&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,y){y.matcap&&(_.matcap.value=y.matcap)}function b(_,y){let S=e.get(y).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nv(i,e,t,n){let s={},r={};function o(S,I){let R=I.program;n.uniformBlockBinding(S,R,s[S.id])}function a(S,I){let R=s[S.id];R===void 0&&(g(S),R=l(S),s[S.id]=R,S.addEventListener("dispose",_));let T=I.program;n.updateUBOMapping(S,T);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let I=i.createBuffer(),R=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],R=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,f=R.length;w<f;w++){let M=R[w];if(Array.isArray(M))for(let F=0,D=M.length;F<D;F++)d(M[F],w,F,T);else d(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,I,R,T){if(p(S,I,R,T)===!0){let w=S.__offset,f=S.value;if(Array.isArray(f)){let M=0;for(let F=0;F<f.length;F++){let D=f[F],L=b(D,!0);h(D,S.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function h(S,I,R){typeof S=="number"||typeof S=="boolean"?I[R]=S:S.isMatrix3?(I[R]=S.elements[0],I[R+1]=S.elements[1],I[R+2]=S.elements[2],I[R+3]=0,I[R+4]=S.elements[3],I[R+5]=S.elements[4],I[R+6]=S.elements[5],I[R+7]=0,I[R+8]=S.elements[6],I[R+9]=S.elements[7],I[R+10]=S.elements[8],I[R+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-R),R):S.toArray(I,R)}function p(S,I,R,T){let w=S.value,f=I+"_"+R;if(Array.isArray(w)){T[f]===void 0&&(T[f]=[]);let M=T[f],F=!1;for(let D=0;D<w.length;D++)m(w[D],M,D)===!0&&(F=!0);return F}return m(w,T,f)}function m(S,I,R){if(I[R]===void 0)return typeof S=="number"||typeof S=="boolean"?I[R]=S:ArrayBuffer.isView(S)?I[R]=S.slice():I[R]=S.clone(),!0;{let T=I[R];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return I[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function g(S){let I=S.uniforms,R=0,T=16;for(let f=0,M=I.length;f<M;f++){let F=Array.isArray(I[f])?I[f]:[I[f]];for(let D=0,L=F.length;D<L;D++){let O=F[D],N=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(I[f])||Array.isArray(O.value),W=R;for(let X=0,ie=N.length;X<ie;X++){let K=N[X],ee=b(K,H),Te=R%T,Ve=Te%ee.boundary,de=Te+Ve;R+=Ve,de!==0&&T-de<ee.storage&&(R+=T-de),X===0&&(W=R),R+=ee.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((R-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let w=R%T;return w>0&&(R+=T-w),S.__size=R,S.__cache={},this}function b(S,I){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function _(S){let I=S.target;I.removeEventListener("dispose",_),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function y(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:y}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Fv(){return ts===null&&(ts=new Ma(Uv,16,16,qs,vi),ts.name="DFG_LUT",ts.minFilter=ti,ts.magFilter=ti,ts.wrapS=Ji,ts.wrapT=Ji,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var bh=class{constructor(e={}){let{canvas:t=E0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:m=li}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=m,_=new Set([kc,zc,Oc]),y=new Set([li,Hi,Do,Cr,Nc,Uc]),S=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,f=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,L=!1,O=null,N=null,H=null,W=null;this._outputColorSpace=kn;let $=0,X=0,ie=null,K=-1,ee=null,Te=new on,Ve=new on,de=null,E=new it(0),x=0,ae=t.width,st=t.height,De=1,nt=null,Vt=null,ct=new on(0,0,ae,st),Mt=new on(0,0,ae,st),bt=!1,pe=new zs,xe=new lc,Ie=!1,Le=!1,Ae=new Zt,dt=new Y,rt=new on,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function mt(){return ie===null?De:1}let Z=n;function $t(C,q){return t.getContext(C,q)}let Re,tt,_e,nn,ft,yt,U,A,te,ve,me,Ue,ze,le,he,Fe,je,V,ce,Se,we,ge,We;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),Z===null){let q="webgl2";if(Z=$t(q,C),Z===null)throw $t(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(C){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),xt("WebGLRenderer: "+C.message),C}function gt(){Re=new Yy(Z),Re.init(),we=new Cv(Z,Re),tt=new Fy(Z,Re,e,we),_e=new Av(Z,Re),tt.reversedDepthBuffer&&p&&_e.buffers.depth.setReversed(!0),N=Z.createFramebuffer(),H=Z.createFramebuffer(),W=Z.createFramebuffer(),nn=new $y(Z),ft=new fv,yt=new Rv(Z,Re,_e,ft,tt,we,nn),U=new qy(D),A=new Jg(Z),ge=new Ny(Z,A),te=new Zy(Z,A,nn,ge),ve=new Ky(Z,te,A,ge,nn),V=new jy(Z,tt,yt),he=new Oy(ft),me=new dv(D,U,Re,tt,ge,he),Ue=new Dv(D,ft),ze=new mv,le=new Mv(Re),je=new Dy(D,U,_e,ve,g,l),Fe=new Tv(D,ve,tt),We=new Nv(Z,nn,tt,_e),ce=new Uy(Z,Re,nn),Se=new Jy(Z,Re,nn),nn.programs=me.programs,D.capabilities=tt,D.extensions=Re,D.properties=ft,D.renderLists=ze,D.shadowMap=Fe,D.state=_e,D.info=nn}b!==li&&(F=new e_(b,t.width,t.height,a,s,r));let be=new yd(D,Z);this.xr=be,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let C=Re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(C){C===void 0||C===De||(De=C,this.setSize(ae,st,!1))},this.getSize=function(C){return C.set(ae,st)},this.setSize=function(C,q,re=!0){if(be.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,st=q,t.width=Math.floor(C*De),t.height=Math.floor(q*De),re===!0&&(t.style.width=C+"px",t.style.height=q+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(ae*De,st*De).floor()},this.setDrawingBufferSize=function(C,q,re){ae=C,st=q,De=re,t.width=Math.floor(C*re),t.height=Math.floor(q*re),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(b===li){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Te)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,q,re,ne){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,q,re,ne),_e.viewport(Te.copy(ct).multiplyScalar(mt()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,q,re,ne){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,q,re,ne),_e.scissor(Ve.copy(Mt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){_e.setScissorTest(bt=C)},this.setOpaqueSort=function(C){nt=C},this.setTransparentSort=function(C){Vt=C},this.getClearColor=function(C){return C.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,re=!0){let ne=0;if(C){let se=!1;if(ie!==null){let Be=ie.texture.format;se=_.has(Be)}if(se){let Be=ie.texture.type,Je=y.has(Be),ke=je.getClearColor(),Ye=je.getClearAlpha(),ht=ke.r,_t=ke.g,Bt=ke.b;Je?(S[0]=ht,S[1]=_t,S[2]=Bt,S[3]=Ye,Z.clearBufferuiv(Z.COLOR,0,S)):(I[0]=ht,I[1]=_t,I[2]=Bt,I[3]=Ye,Z.clearBufferiv(Z.COLOR,0,I))}else ne|=Z.COLOR_BUFFER_BIT}q&&(ne|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),F!==null&&F.dispose(),je.dispose(),ze.dispose(),le.dispose(),yt.dispose(),ft.dispose(),U.dispose(),ve.dispose(),te.dispose(),ge.dispose(),We.dispose(),me.dispose(),be.dispose(),be.removeEventListener("sessionstart",os),be.removeEventListener("sessionend",bi),fn.stop()};function It(C){C.preventDefault(),Ju("WebGLRenderer: Context Lost."),L=!0}function qe(){Ju("WebGLRenderer: Context Restored."),L=!1;let C=nn.autoReset,q=Fe.enabled,re=Fe.autoUpdate,ne=Fe.needsUpdate,se=Fe.type;gt(),nn.autoReset=C,Fe.enabled=q,Fe.autoUpdate=re,Fe.needsUpdate=ne,Fe.type=se}function Xe(C){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Dt(C){let q=C.target;q.removeEventListener("dispose",Dt),Pt(q)}function Pt(C){zn(C),ft.remove(C)}function zn(C){let q=ft.get(C).programs;q!==void 0&&(q.forEach(function(re){me.releaseProgram(re)}),(C.isShaderMaterial||C.isNodeMaterial)&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,re,ne,se,Be){q===null&&(q=Ut);let Je=se.isMesh&&se.matrixWorld.determinantAffine()<0,ke=Rs(C,q,re,ne,se);_e.setMaterial(ne,Je);let Ye=re.index,ht=1;if(ne.wireframe===!0){if(Ye=te.getWireframeAttribute(re),Ye===void 0)return;ht=2}let _t=re.drawRange,Bt=re.attributes.position,$e=_t.start*ht,Lt=(_t.start+_t.count)*ht;Be!==null&&($e=Math.max($e,Be.start*ht),Lt=Math.min(Lt,(Be.start+Be.count)*ht)),Ye!==null?($e=Math.max($e,0),Lt=Math.min(Lt,Ye.count)):Bt!=null&&($e=Math.max($e,0),Lt=Math.min(Lt,Bt.count));let Kt=Lt-$e;if(Kt<0||Kt===1/0)return;ge.setup(se,ne,ke,re,Ye);let qt,sn=ce;if(Ye!==null&&(qt=A.get(Ye),sn=Se,sn.setIndex(qt)),se.isMesh)ne.wireframe===!0?(_e.setLineWidth(ne.wireframeLinewidth*mt()),sn.setMode(Z.LINES)):sn.setMode(Z.TRIANGLES);else if(se.isLine){let Dn=ne.linewidth;Dn===void 0&&(Dn=1),_e.setLineWidth(Dn*mt()),se.isLineSegments?sn.setMode(Z.LINES):se.isLineLoop?sn.setMode(Z.LINE_LOOP):sn.setMode(Z.LINE_STRIP)}else se.isPoints?sn.setMode(Z.POINTS):se.isSprite&&sn.setMode(Z.TRIANGLES);if(se.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))sn.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Dn=se._multiDrawStarts,et=se._multiDrawCounts,Wn=se._multiDrawCount,Jt=Ye?A.get(Ye).bytesPerElement:1,as=ft.get(ne).currentProgram.getUniforms();for(let Rn=0;Rn<Wn;Rn++)as.setValue(Z,"_gl_DrawID",Rn),sn.render(Dn[Rn]/Jt,et[Rn])}else if(se.isInstancedMesh)sn.renderInstances($e,Kt,se.count);else if(re.isInstancedBufferGeometry){let Dn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,et=Math.min(re.instanceCount,Dn);sn.renderInstances($e,Kt,et)}else sn.render($e,Kt)};function Si(C,q,re,ne){O!==null&&C.isNodeMaterial&&O.setObject(ne,C),Ie===!0&&he.setState(C,re,!1),C.transparent===!0&&C.side===tn&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,tr(C,q,ne),C.side=ai,C.needsUpdate=!0,tr(C,q,ne),C.side=tn):tr(C,q,ne)}this.compile=function(C,q,re=null){re===null&&(re=C),O!==null&&O.renderStart(C,q,re),w=le.get(re),w.init(q),M.push(w),re.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),C!==re&&C.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Le=this.localClippingEnabled,Ie=he.init(this.clippingPlanes,Le),Ie===!0&&he.setGlobalState(this.clippingPlanes,q),O!==null&&Fe.render(w.state.shadowsArray,re,q);let ne=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Be=se.material;if(Be)if(Array.isArray(Be))for(let Je=0;Je<Be.length;Je++){let ke=Be[Je];Si(ke,re,q,se),ne.add(ke)}else Si(Be,re,q,se),ne.add(Be)}),w=M.pop(),O!==null&&O.renderEnd(),ne},this.compileAsync=function(C,q,re=null){let ne=this.compile(C,q,re);return new Promise(se=>{function Be(){if(ne.forEach(function(Je){let Ye=ft.get(Je).currentProgram;(Ye===void 0||Ye.isReady())&&ne.delete(Je)}),ne.size===0){se(C);return}setTimeout(Be,10)}Re.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Pi=null;function Or(C){Pi&&Pi(C)}function os(){fn.stop()}function bi(){fn.start()}let fn=new op;fn.setAnimationLoop(Or),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(C){Pi=C,be.setAnimationLoop(C),C===null?fn.stop():fn.start()},be.addEventListener("sessionstart",os),be.addEventListener("sessionend",bi),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(C,q);let re=be.enabled===!0&&be.isPresenting===!0,ne=F!==null&&(ie===null||re)&&F.begin(D,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(q),q=be.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,q,ie),w=le.get(C,M.length),w.init(q),w.state.textureUnits=yt.getTextureUnits(),M.push(w),Ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?xe.setFromArrayCamera(q):pe.setFromProjectionMatrix(Ae,Ei,q.reversedDepth),Le=this.localClippingEnabled,Ie=he.init(this.clippingPlanes,Le),T=ze.get(C,f.length),T.init(),f.push(T),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Je=D.xr.getDepthSensingMesh();Je!==null&&er(Je,q,-1/0,D.sortObjects)}er(C,q,0,D.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),D.sortObjects===!0&&T.sort(nt,Vt),Ht=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ht&&je.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&he.beginShadows();let se=w.state.shadowsArray;if(Fe.render(se,C,q),Ie===!0&&he.endShadows(),(ne&&F.hasRenderPass())===!1){let Je=T.opaque,ke=T.transmissive;if(w.setupLights(),q.isArrayCamera){let Ye=q.cameras;if(ke.length>0)for(let ht=0,_t=Ye.length;ht<_t;ht++){let Bt=Ye[ht];zr(Je,ke,C,Bt)}Ht&&je.render(C);for(let ht=0,_t=Ye.length;ht<_t;ht++){let Bt=Ye[ht];Wi(T,C,Bt,Bt.viewport)}}else ke.length>0&&zr(Je,ke,C,q),Ht&&je.render(C),Wi(T,C,q)}ie!==null&&X===0&&(yt.updateMultisampleRenderTarget(ie),yt.updateRenderTargetMipmap(ie)),ne&&F.end(D),C.isScene===!0&&C.onAfterRender(D,C,q),ge.resetDefaultState(),K=-1,ee=null,M.pop(),M.length>0?(w=M[M.length-1],yt.setTextureUnits(w.state.textureUnits),Ie===!0&&he.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,O!==null&&O.renderEnd()};function er(C,q,re,ne){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Je=q.isArrayCamera?xe:pe;if(!C.frustumCulled||C.intersectsFrustum(Je)){ne&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let ke=ve.update(C),Ye=C.material;Ye.visible&&T.push(C,ke,Ye,re,rt.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Je=q.isArrayCamera?xe:pe;if(!C.frustumCulled||C.intersectsFrustum(Je)){let ke=ve.update(C),Ye=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),rt.copy(ke.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ye)){let ht=ke.groups;for(let _t=0,Bt=ht.length;_t<Bt;_t++){let $e=ht[_t],Lt=Ye[$e.materialIndex];Lt&&Lt.visible&&T.push(C,ke,Lt,re,rt.z,$e,q)}}else Ye.visible&&T.push(C,ke,Ye,re,rt.z,null,q)}}}let Be=C.children;for(let Je=0,ke=Be.length;Je<ke;Je++)er(Be[Je],q,re,ne)}function Wi(C,q,re,ne){let{opaque:se,transmissive:Be,transparent:Je}=C;w.setupLightsView(re),Ie===!0&&he.setGlobalState(D.clippingPlanes,re),ne&&_e.viewport(Te.copy(ne)),se.length>0&&Ts(se,q,re),Be.length>0&&Ts(Be,q,re),Je.length>0&&Ts(Je,q,re),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function zr(C,q,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){let $e=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new ii(1,1,{generateMipmaps:!0,type:$e?vi:li,minFilter:Rr,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let Be=w.state.transmissionRenderTarget[ne.id],Je=ne.viewport||Te;Be.setSize(Je.z*D.transmissionResolutionScale,Je.w*D.transmissionResolutionScale);let ke=D.getRenderTarget(),Ye=D.getActiveCubeFace(),ht=D.getActiveMipmapLevel();D.setRenderTarget(Be),D.getClearColor(E),x=D.getClearAlpha(),x<1&&D.setClearColor(16777215,.5),D.clear(),Ht&&je.render(re);let _t=D.toneMapping;D.toneMapping=Qi;let Bt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),w.setupLightsView(ne),Ie===!0&&he.setGlobalState(D.clippingPlanes,ne),Ts(C,re,ne),yt.updateMultisampleRenderTarget(Be),yt.updateRenderTargetMipmap(Be),Re.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Lt=0,Kt=q.length;Lt<Kt;Lt++){let qt=q[Lt],{object:sn,geometry:Dn,material:et,group:Wn}=qt;if(et.side===tn&&sn.layers.test(ne.layers)){let Jt=et.side;et.side=Gn,et.needsUpdate=!0,kr(sn,re,ne,Dn,et,Wn),et.side=Jt,et.needsUpdate=!0,$e=!0}}$e===!0&&(yt.updateMultisampleRenderTarget(Be),yt.updateRenderTargetMipmap(Be))}D.setRenderTarget(ke,Ye,ht),D.setClearColor(E,x),Bt!==void 0&&(ne.viewport=Bt),D.toneMapping=_t}function Ts(C,q,re){let ne=q.isScene===!0?q.overrideMaterial:null;for(let se=0,Be=C.length;se<Be;se++){let Je=C[se],{object:ke,geometry:Ye,group:ht}=Je,_t=Je.material;_t.allowOverride===!0&&ne!==null&&(_t=ne),ke.layers.test(re.layers)&&kr(ke,q,re,Ye,_t,ht)}}function kr(C,q,re,ne,se,Be){O!==null&&se.isNodeMaterial&&O.setObject(C,se),C.onBeforeRender(D,q,re,ne,se,Be),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(D,q,re,ne,C,Be),se.transparent===!0&&se.side===tn&&se.forceSinglePass===!1?(se.side=Gn,se.needsUpdate=!0,D.renderBufferDirect(re,q,ne,se,C,Be),se.side=ai,se.needsUpdate=!0,D.renderBufferDirect(re,q,ne,se,C,Be),se.side=tn):D.renderBufferDirect(re,q,ne,se,C,Be),C.onAfterRender(D,q,re,ne,se,Be)}function Br(C){let q=0;for(let re of C)re.texture!==null&&q++;return q}function tr(C,q,re){q.isScene!==!0&&(q=Ut);let ne=ft.get(C),se=w.state.lights,Be=w.state.shadowsArray,Je=se.state.version,ke=me.getParameters(C,se.state,Be,q,re,w.state.lightProbeGridArray),Ye=me.getProgramCacheKey(ke),ht=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,ne.fog=q.fog;let _t=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=U.get(C.envMap||ne.environment,_t),ne.envMapRotation=ne.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,ht===void 0&&(C.addEventListener("dispose",Dt),ht=new Map,ne.programs=ht,ne.programVariants=new Map);let Bt=ht.get(Ye);if(Bt!==void 0){if(ne.currentProgram===Bt&&ne.lightsStateVersion===Je)return Li(C,ke),Bt}else ke.uniforms=me.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,re,ke),C.onBeforeCompile(ke,D),Bt=me.acquireProgram(ke,Ye),ht.set(Ye,Bt),ne.uniforms=ke.uniforms;let $e=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=he.uniform),Li(C,ke),ne.needsLights=jt(C),ne.lightsStateVersion=Je,ne.needsLights&&($e.ambientLightColor.value=se.state.ambient,$e.sunLights.value=se.state.sun,$e.sunLightShadows.value=se.state.sunShadow,$e.directionalLights.value=se.state.directional,$e.directionalLightShadows.value=se.state.directionalShadow,$e.spotLights.value=se.state.spot,$e.spotLightShadows.value=se.state.spotShadow,$e.rectAreaLights.value=se.state.rectArea,$e.ltc_1.value=se.state.rectAreaLTC1,$e.ltc_2.value=se.state.rectAreaLTC2,$e.pointLights.value=se.state.point,$e.pointLightShadows.value=se.state.pointShadow,$e.hemisphereLights.value=se.state.hemi,$e.sunShadowMatrix.value=se.state.sunShadowMatrix,$e.sunShadowCascade.value=se.state.sunShadowCascade,$e.directionalShadowMatrix.value=se.state.directionalShadowMatrix,$e.spotLightMatrix.value=se.state.spotLightMatrix,$e.spotLightMap.value=se.state.spotLightMap,$e.pointShadowMatrix.value=se.state.pointShadowMatrix),ne.numLightProbeGrids=Br(w.state.lightProbeGridArray),ne.currentProgram=Bt,ne.uniformsList=null,Bt}function nr(C,q,re,ne,se){let Be=ft.get(C),Je=Be.currentProgram.id+","+ne+","+se,ke=Be.programVariants.get(Je);return ke===void 0?(ke=tr(C,q,re),Be.programVariants.set(Je,ke)):(Be.currentProgram=ke,Be.uniformsList=null,Be.outputColorSpace=ne,Be.toneMapping=se),ke}function As(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=No.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Li(C,q){let re=ft.get(C);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Rs(C,q,re,ne,se){q.isScene!==!0&&(q=Ut),yt.resetTextureUnits();let Be=q.fog,Je=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?q.environment:null,ke=ie===null?D.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Wt.workingColorSpace,Ye=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,ht=U.get(ne.envMap||Je,Ye),_t=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Bt=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),$e=!!re.morphAttributes.position,Lt=!!re.morphAttributes.normal,Kt=!!re.morphAttributes.color,qt=Qi;ne.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qt=D.toneMapping);let sn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Dn=sn!==void 0?sn.length:0,et=ft.get(ne),Wn=w.state.lights;if(Ie===!0&&(Le===!0||C!==ee)){let Qt=C===ee&&ne.id===K;he.setState(ne,C,Qt)}let Jt=!1,as=!1;ne.version===et.__version?et.needsLights&&et.lightsStateVersion!==Wn.state.version||se.isBatchedMesh&&et.batching===!1||!se.isBatchedMesh&&et.batching===!0||se.isBatchedMesh&&et.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&et.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&et.instancing===!1||!se.isInstancedMesh&&et.instancing===!0||se.isSkinnedMesh&&et.skinning===!1||!se.isSkinnedMesh&&et.skinning===!0||se.isInstancedMesh&&et.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&et.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&et.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&et.instancingMorph===!1&&se.morphTexture!==null||et.envMap!==ht||ne.fog===!0&&et.fog!==Be||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==he.numPlanes||et.numIntersection!==he.numIntersection)||et.vertexAlphas!==_t||et.vertexTangents!==Bt||et.morphTargets!==$e||et.morphNormals!==Lt||et.morphColors!==Kt||et.morphTargetsCount!==Dn||et.numLightProbeGrids!==Br(w.state.lightProbeGridArray)?Jt=!0:(et.outputColorSpace!==ke||et.toneMapping!==qt)&&(as=!0):(Jt=!0,et.__version=ne.version);let Rn=et.currentProgram;(Jt===!0||as===!0)&&(Rn=as===!0?nr(ne,q,se,ke,qt):tr(ne,q,se),O&&ne.isNodeMaterial&&O.onUpdateProgram(ne,Rn,et));let Hr=!1,Xi=!1,ls=!1,Gt=Rn.getUniforms(),rn=et.uniforms;if(_e.useProgram(Rn.program)&&(Hr=!0,Xi=!0,ls=!0),ne.id!==K&&(K=ne.id,Xi=!0),Hr||ee!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue(Z,"projectionMatrix",C.projectionMatrix),Gt.setValue(Z,"viewMatrix",C.matrixWorldInverse);let Mn=Gt.map.cameraPosition;Mn!==void 0&&Mn.setValue(Z,dt.setFromMatrixPosition(C.matrixWorld)),tt.logarithmicDepthBuffer&&Gt.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Gt.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),ee!==C&&(ee=C,Xi=!0,ls=!0)}if(et.needsLights&&(Wn.state.sunShadowMap.length>0&&Gt.setValue(Z,"sunShadowMap",Wn.state.sunShadowMap,yt),Wn.state.directionalShadowMap.length>0&&Gt.setValue(Z,"directionalShadowMap",Wn.state.directionalShadowMap,yt),Wn.state.spotShadowMap.length>0&&Gt.setValue(Z,"spotShadowMap",Wn.state.spotShadowMap,yt),Wn.state.pointShadowMap.length>0&&Gt.setValue(Z,"pointShadowMap",Wn.state.pointShadowMap,yt)),se.isSkinnedMesh){Gt.setOptional(Z,se,"bindMatrix"),Gt.setOptional(Z,se,"bindMatrixInverse");let Qt=se.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Gt.setValue(Z,"boneTexture",Qt.boneTexture,yt))}se.isBatchedMesh&&(Gt.setOptional(Z,se,"batchingTexture"),Gt.setValue(Z,"batchingTexture",se._matricesTexture,yt),Gt.setOptional(Z,se,"batchingIdTexture"),Gt.setValue(Z,"batchingIdTexture",se._indirectTexture,yt),Gt.setOptional(Z,se,"batchingColorTexture"),se._colorsTexture!==null&&Gt.setValue(Z,"batchingColorTexture",se._colorsTexture,yt));let Cn=re.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&V.update(se,re,Rn),(Xi||et.receiveShadow!==se.receiveShadow)&&(et.receiveShadow=se.receiveShadow,Gt.setValue(Z,"receiveShadow",se.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&q.environment!==null&&(rn.envMapIntensity.value=q.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Fv()),Xi){if(Gt.setValue(Z,"toneMappingExposure",D.toneMappingExposure),et.needsLights&&Ph(rn,ls),Be&&ne.fog===!0&&Ue.refreshFogUniforms(rn,Be),Ue.refreshMaterialUniforms(rn,ne,De,st,w.state.transmissionRenderTarget[C.id]),et.needsLights&&et.numLightProbeGrids>0){let Qt=R,Mn=0;for(let jn of w.state.lightProbeGridArray)jn.texture!==null&&(Qt.textures[Mn]=jn.texture,Qt.min[Mn]=jn.boundingBox.min,Qt.max[Mn]=jn.boundingBox.max,Qt.resolution[Mn]=jn.resolution,Qt.intensity[Mn]=jn.intensity,Mn++);for(let jn in Qt)Qt[jn].length=Mn;rn.probesSH.value=Qt.textures,rn.probesMin.value=Qt.min,rn.probesMax.value=Qt.max,rn.probesResolution.value=Qt.resolution,rn.probesIntensity.value=Qt.intensity}No.upload(Z,As(et),rn,yt)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(No.upload(Z,As(et),rn,yt),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Gt.setValue(Z,"center",se.center),Gt.setValue(Z,"modelViewMatrix",se.modelViewMatrix),Gt.setValue(Z,"normalMatrix",se.normalMatrix),Gt.setValue(Z,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){let Qt=ne.uniformsGroups;for(let Mn=0,jn=Qt.length;Mn<jn;Mn++){let sl=Qt[Mn];We.update(sl,Rn),We.bind(sl,Rn)}}return Rn}function Ph(C,q){C.ambientLightColor.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function jt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,q,re){let ne=ft.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ft.get(C.texture).__webglTexture=q,ft.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let re=ft.get(C);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,re=0){ie=C,$=q,X=re;let ne=null,se=!1,Be=!1;if(C){let ke=ft.get(C);if(ke.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(Z.FRAMEBUFFER,ke.__webglFramebuffer),Te.copy(C.viewport),Ve.copy(C.scissor),de=C.scissorTest,_e.viewport(Te),_e.scissor(Ve),_e.setScissorTest(de),K=-1;return}else if(ke.__webglFramebuffer===void 0)yt.setupRenderTarget(C);else if(ke.__hasExternalTextures)yt.rebindTextures(C,ft.get(C.texture).__webglTexture,ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let _t=C.depthTexture;if(ke.__boundDepthTexture!==_t){if(_t!==null&&ft.has(_t)&&(C.width!==_t.image.width||C.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Be=!0);let ht=ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ht[q])?ne=ht[q][re]:ne=ht[q],se=!0):C.samples>0&&yt.useMultisampledRTT(C)===!1?ne=ft.get(C).__webglMultisampledFramebuffer:Array.isArray(ht)?ne=ht[re]:ne=ht,Te.copy(C.viewport),Ve.copy(C.scissor),de=C.scissorTest}else Te.copy(ct).multiplyScalar(De).round(),Ve.copy(Mt).multiplyScalar(De).round(),de=bt;if(re!==0&&(ne=N),_e.bindFramebuffer(Z.FRAMEBUFFER,ne)&&_e.drawBuffers(C,ne),_e.viewport(Te),_e.scissor(Ve),_e.setScissorTest(de),se){let ke=ft.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,ke.__webglTexture,re)}else if(Be){let ke=q;for(let Ye=0;Ye<C.textures.length;Ye++){let ht=ft.get(C.textures[Ye]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ye,ht.__webglTexture,re,ke)}}else if(C!==null&&re!==0){let ke=ft.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ke.__webglTexture,re)}K=-1};function J(C){let q=ft.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=tt.textureFormatReadable(C.format),q.__typeReadable=tt.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,re,ne,se,Be,Je,ke=0){if(!(C&&C.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&(Ye=Ye[Je]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let ht=_e.getBoundFramebuffer(Z.READ_FRAMEBUFFER);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye);try{let _t=C.textures[ke],Bt=_t.format,$e=_t.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ke);let Lt=J(_t);if(Lt.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-ne&&re>=0&&re<=C.height-se&&Z.readPixels(q,re,ne,se,we.convert(Bt),we.convert($e),Be)}finally{_e.bindFramebuffer(Z.READ_FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(C,q,re,ne,se,Be,Je,ke=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&(Ye=Ye[Je]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(q>=0&&q<=C.width-ne&&re>=0&&re<=C.height-se){let ht=_e.getBoundFramebuffer(Z.READ_FRAMEBUFFER);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,Ye);let _t=C.textures[ke],Bt=_t.format,$e=_t.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ke);let Lt=J(_t);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Kt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Be.byteLength,Z.STREAM_READ),Z.readPixels(q,re,ne,se,we.convert(Bt),we.convert($e),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(Z.READ_FRAMEBUFFER,ht);let qt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await A0(Z,qt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Kt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Be),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Kt),Z.deleteSync(qt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,re=0){let ne=Math.pow(2,-re),se=Math.floor(C.image.width*ne),Be=Math.floor(C.image.height*ne),Je=q!==null?q.x:0,ke=q!==null?q.y:0;yt.setTexture2D(C,0),_e.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,Je,ke,se,Be),_e.unbindTexture()},this.copyTextureToTexture=function(C,q,re=null,ne=null,se=0,Be=0){let Je,ke,Ye,ht,_t,Bt,$e,Lt,Kt,qt=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(re!==null)Je=re.max.x-re.min.x,ke=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,ht=re.min.x,_t=re.min.y,Bt=re.isBox3?re.min.z:0;else{let Gt=Math.pow(2,-se);Je=Math.floor(C.width*Gt),ke=Math.floor(C.height*Gt),C.isDataArrayTexture?Ye=qt.depth:C.isData3DTexture?Ye=Math.floor(qt.depth*Gt):Ye=1,ht=0,_t=0,Bt=0}ne!==null?($e=ne.x,Lt=ne.y,Kt=ne.z):($e=0,Lt=0,Kt=0);let sn=we.convert(q.format),Dn=we.convert(q.type),et;q.isData3DTexture?(yt.setTexture3D(q,0),et=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(yt.setTexture2DArray(q,0),et=Z.TEXTURE_2D_ARRAY):(yt.setTexture2D(q,0),et=Z.TEXTURE_2D),_e.activeTexture(Z.TEXTURE0),_e.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),_e.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_e.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);let Wn=_e.getParameter(Z.UNPACK_ROW_LENGTH),Jt=_e.getParameter(Z.UNPACK_IMAGE_HEIGHT),as=_e.getParameter(Z.UNPACK_SKIP_PIXELS),Rn=_e.getParameter(Z.UNPACK_SKIP_ROWS),Hr=_e.getParameter(Z.UNPACK_SKIP_IMAGES);_e.pixelStorei(Z.UNPACK_ROW_LENGTH,qt.width),_e.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qt.height),_e.pixelStorei(Z.UNPACK_SKIP_PIXELS,ht),_e.pixelStorei(Z.UNPACK_SKIP_ROWS,_t),_e.pixelStorei(Z.UNPACK_SKIP_IMAGES,Bt);let Xi=C.isDataArrayTexture||C.isData3DTexture,ls=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let Gt=ft.get(C),rn=ft.get(q),Cn=ft.get(Gt.__renderTarget),Qt=ft.get(rn.__renderTarget);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,Cn.__webglFramebuffer),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Mn=0;Mn<Ye;Mn++)Xi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ft.get(C).__webglTexture,se,Bt+Mn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ft.get(q).__webglTexture,Be,Kt+Mn)),Z.blitFramebuffer(ht,_t,ht+Je,_t+ke,$e,Lt,$e+Je,Lt+ke,Z.DEPTH_BUFFER_BIT,Z.NEAREST);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||ft.has(C)){let Gt=ft.get(C),rn=ft.get(q);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,H),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let Cn=0;Cn<Ye;Cn++)Xi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Gt.__webglTexture,se,Bt+Cn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Gt.__webglTexture,se),ls?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,rn.__webglTexture,Be,Kt+Cn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,rn.__webglTexture,Be),se!==0?Z.blitFramebuffer(ht,_t,ht+Je,_t+ke,$e,Lt,$e+Je,Lt+ke,Z.COLOR_BUFFER_BIT,Z.NEAREST):ls?Z.copyTexSubImage3D(et,Be,$e,Lt,Kt+Cn,ht,_t,Je,ke):Z.copyTexSubImage2D(et,Be,$e,Lt,ht,_t,Je,ke);_e.bindFramebuffer(Z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ls?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(et,Be,$e,Lt,Kt,Je,ke,Ye,sn,Dn,qt.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(et,Be,$e,Lt,Kt,qt.width,qt.height,Ye,sn,qt.data):Z.texSubImage3D(et,Be,$e,Lt,Kt,Je,ke,Ye,sn,Dn,qt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Be,$e,Lt,Je,ke,sn,Dn,qt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Be,$e,Lt,qt.width,qt.height,sn,qt.data):Z.texSubImage2D(Z.TEXTURE_2D,Be,$e,Lt,Je,ke,sn,Dn,qt);_e.pixelStorei(Z.UNPACK_ROW_LENGTH,Wn),_e.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Jt),_e.pixelStorei(Z.UNPACK_SKIP_PIXELS,as),_e.pixelStorei(Z.UNPACK_SKIP_ROWS,Rn),_e.pixelStorei(Z.UNPACK_SKIP_IMAGES,Hr),Be===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Z.generateMipmap(et),_e.unbindTexture()},this.initRenderTarget=function(C){ft.get(C).__webglFramebuffer===void 0&&yt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?yt.setTextureCube(C,0):C.isData3DTexture?yt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?yt.setTexture2DArray(C,0):yt.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){$=0,X=0,ie=null,_e.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};function $a(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Sn;l.morphTargetsRelative=a;let c=0;for(let d=0;d<i.length;++d){let h=i[d],p=0,m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,d),c+=g}}if(t){let d=0,h=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let g=0;g<m.count;++g)h.push(m.getX(g)+d);d+=i[p].attributes.position.count}l.setIndex(h)}for(let d in r){let h=xp(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in o){let h=o[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let p=0;p<h;++p){let m=[];for(let b=0;b<o[d].length;++b)m.push(o[d][b][p]);let g=xp(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function xp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=d.isInterleavedBufferAttribute?si:d.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new Pn(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let h=l/t;for(let p=0,m=d.count;p<m;p++)for(let g=0;g<t;g++){let b=d.getComponent(p,g);a.setComponent(p+h,g,b)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var Ov=new Float64Array(1),ob=new Int32Array(Ov.buffer);var ue={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},At=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function zv(i,e={}){return new En({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function Ge(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){let[d,h,p]=[o.getX(c),o.getY(c),o.getZ(c)].map(m=>Math.round(m*1e3)/1e3);o.setXYZ(c,d+(At(d,h,p,1)-.5)*t,h+(At(d,h,p,2)-.5)*t,p+(At(d,h,p,3)-.5)*t)}for(let c=0;c<o.count;c+=3){let d=1-At(o.getX(c),o.getY(c+1),o.getZ(c+2),4)*n;for(let h=0;h<9;h++)a[c*3+h]=d}r.setAttribute("color",new Pn(a,3)),r.computeVertexNormals();let l=new Ct(r,zv(e,s));return l.castShadow=l.receiveShadow=!0,l}var P=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),ye=(i,e,t,n,s={})=>Ge(new mn(1,s.detail??2).scale(i,e,t),n,s),Dr=(i,e,t=11,n={})=>Ge(new gi(i.map(([s,r])=>new Me(s,r)),t),e,n),_n=(i,e,t,n,s)=>Ge(new Bs(i,e,t),n,s),Ne=(i,e,t,n,s)=>Ge(new pi(i,e,t),n,{jitter:.01,...s}),wt=(i,e,t,n,s=6)=>{let[r,o]=[new Y(...i),new Y(...e)],a=Ge(new ot(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new Y(0,1,0),o.sub(r).normalize()),a};function hn(i,e,t=.18){return new Ct(new xi(i,24,16),new En({color:e,roughness:t}))}function ci(i,e,t){i.updateMatrixWorld(!0);let n=new wr(new Y(e,t,9),new Y(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var Ms=null,vd=(i=0)=>Ms?.act==="walk"?Math.sin((Ms.t+i)*Math.PI*2):0;function Th(i=1){let e=new Ot;return e.add(P(ye(.13,.17,.09,ue.red,{detail:1}),0,.03,.15),P(ye(.15,.22,.1,ue.red,{detail:1}),0,.09,0),P(ye(.12,.16,.09,ue.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function Lr(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let h of[-n,n]){let p=ci(e,h,t),m=P(new Ot,h,t,p);if(m.userData={part:"eye"},o){let g=hn(o,16777215,.35);g.scale.z=.5,m.add(g,P(hn(o*.62,ue.ink),h*-.06,0,o*.24),P(hn(o*.2,16777215),h*-.06-o*.2,o*.24,o*.8))}else{let g=hn(s,ue.ink);g.scale.set(.9,1.15,.6),m.add(g,P(hn(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(m),i.add(P(ye(.09*r,.05*r,.03,16757665,{detail:1}),h*1.45,t-.17*r,ci(e,h*1.45,t-.17*r)))}let l=t-.13*r,c=ci(e,0,l),d=_n(.13*r,.3*r,4,ue.beak,{jitter:0});d.scale.y=1,d.scale.x=1.15,i.add(P(d,0,l,c+.09*r,Math.PI/2,0,0)),a&&i.add(P(ye(.065*r,.12*r,.05*r,ue.red,{detail:1}),0,l-.17*r,c+.05*r))}function Tn(i,e,t=0){let n=new Ot,s=-e;n.add(wt([0,0,0],[0,s+.06,0],.045,ue.leg));for(let o of[-.6,0,.6])n.add(wt([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,ue.leg,5));n.add(wt([0,s+.05,0],[0,s+.035,-.13],.035,ue.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1,top:e},P(n,i,e+Math.max(0,vd(r+.25))*.13,t,-vd(r)*.75)}function Ii(i,e,t,n,{s=1,lift:r=0,color:o=ue.feather}={}){let a=new Ot;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,c,d],h)=>{a.add(P(ye(.09,d,.16,o,{detail:1}),.02*h,c-.12,l,.35+h*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},P(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(vd())*.35+(Ms?.act==="happy"?.5+Ms.t*.7:0)))}function Ys(i,e,t,n=ue.black,s=1){let r=new Ot;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=ye(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},P(r,i,e,t,-.75,0,0)}var Zs="",Oo=i=>{Zs=Mp[i]?i:""},Mp={none:()=>new Ot,party(){let i=new Ot;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(P(Ge(new ot(t((e+1)/5)+.001,t(e/5),.19,9),e%2?ue.gold:ue.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(P(ye(.12,.12,.12,ue.red,{detail:1}),0,.98,0)),i},santa(){let i=new Ot;return i.add(P(Ge(new Hn(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),Js([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],ue.red,.02,10)),i.add($n([.08,.52,0],[.5,.48,.05],.2,.13,ue.red),$n([.48,.5,.05],[.72,.16,.1],.14,.07,ue.red),P(ye(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new Ot,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(Js([[.44,-.04],[.46,.24],[.4,.3]],ue.red,0,12),Js([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(P(Ge(new Hn(t,.045,6,14),ue.gold,e),0,n,0,Math.PI/2));i.add(P(ye(.2,.09,.08,ue.gold,e),0,.12,.46),P(ye(.09,.1,.08,16767336,e),0,.19,.46),P(ye(.075,.075,.06,ue.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(wt([t*.4,.2,-.08],[t*.68,.24,-.08],.035,ue.gold),P(ye(.3,.13,.04,ue.gold,e),t*.86,.27,-.08,0,0,t*.12),P(ye(.23,.085,.05,ue.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function is(i,e,t,n,s,r,o=0){if(!Zs)return P(Th(i),e,t,n,o);let a=Mp[Zs]();return a.scale.setScalar(r),P(a,e,s,n,o-.06)}function Sp(){let i=new Ot;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=Ge(new ot(.84,.6,1.08,1,1,!0,t,n),e%2?ue.red:16777215,{jitter:0,extra:{side:tn}});i.add(P(s,0,.56,0))}return i.add(P(Ge(new Hn(.85,.065,6,14),ue.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(P(Ge(new ot(.33,.33,.05,12),ue.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),P($s(.21,ue.red),0,.575,.8,-.2)),i}function yp(i,e,t,n=1){let s=ci(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=Ge(new ot(.2*n,.17*n,.07*n,7),ue.ink,{jitter:0,extra:{roughness:.15}});i.add(P(o,r,t,s,Math.PI/2,0,0)),i.add(P(Ne(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(wt([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,ue.ink))}i.add(P(Ne(.16*n,.05*n,.05*n,ue.ink),0,t+.05*n,s))}function _p(i,e,t,n,s){let r=new Ot;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},P(r,t,n,s)}var zo={egg(){let i=new Ot,e=new Ot,t=P(ye(.56,.68,.54,ue.yellow),0,.86,0);if(e.add(t),Zs)e.add(is(.72,0,1.53,0,1.31,.98));else{let o=new gi([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,c])=>new Me(l,c)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(P(Ge(o,ue.shell,{jitter:.015,extra:{side:tn}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new gi(n.map(([o,a])=>new Me(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(Ge(s,ue.shell,{jitter:.015,extra:{side:tn}})),Lr(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([c,d])=>[c,d,ci(i,c,d)+.004];return i.add(wt(l(o),l(a),.013,12163704,4)),a}),i.add(_p("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new Ot,e=new Ot,t=P(ye(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),Zs)e.add(is(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(wt([n*.08,1.74,.06],[n*.2,1.93,.04],.02,ue.hair,4),wt([n*.2,1.93,.04],[n*.48,2.05,.08],.015,ue.hair,4));return yp(e,t,1.42,.84),e.add(P(_n(.1,.22,4,ue.beak,{jitter:0}),0,1.25,ci(t,0,1.25)+.07,Math.PI/2)),i.add(P(ye(.5,.46,.5,ue.yellow),0,.78,0),_p("neck",e,0,1.05,.05)),i.add(Ii(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Ii(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(Ys(0,.92,-.4,16172087,.34),Tn(-.17,.42),Tn(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new Ot,e=P(ye(.46,.42,.42,ue.yellow),0,1.75,0);return i.add(e,Js([[.15,0],[.11,.25],[.11,.5],[.16,.72]],ue.yellow,.86,8)),i.add(P(ye(.48,.34,.44,ue.yellow),0,.72,0),is(.72,0,2.17,0,1.97,.93)),i.add(Ii(-1,.46,.86,0,{s:.68,color:ue.yellow,lift:.18}),Ii(1,.46,.86,0,{s:.68,color:ue.yellow,lift:.18}),Tn(-.18,.5),Tn(.18,.5)),Lr(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(Ys(0,.84,-.36,ue.yellow,.42)),i},cool(){let i=new Ot,e=Js([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],ue.coat,.48,12);if(i.add(e,Ys(0,.95,-.5,ue.feather,.45),Tn(-.22,.52),Tn(.22,.52)),Zs)i.add(is(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(P(_n(.17,s,4,ue.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));yp(i,e,1.66,.98),i.add(P(_n(.12,.26,4,ue.beak,{jitter:0}),0,1.44,ci(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new Ot,s=(r,o,a,l)=>{let c=$n(r,o,a,a*.75,l);return c.scale.z=.6,c};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,ue.feather),P(ye(.13,.13,.1,ue.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,ue.feather));for(let r of[-.05,.03,.1])n.add(wt([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,ue.feather,5));n.userData={part:"wing",side:t},i.add(P(n,t*.47,1.3,0))}return i},puff(){let i=new Ot,e=P(ye(.98,.76,.8,ue.coat),0,1.13,0);return i.add(e,is(.95,0,1.92,0,1.76,1.15),Ii(-1,.93,1.2,0,{s:.95,lift:.12}),Ii(1,.93,1.2,0,{s:.95,lift:.12})),i.add(Ys(.2,1.5,-.62,ue.coat,.8),Tn(-.3,.5),Tn(.3,.5)),Lr(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new Ot,e=Js([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],ue.coat,.44,12);return i.add(e,is(.95,0,2.58,0,2.31,.76),Ii(-1,.62,1.12,0),Ii(1,.62,1.12,0),Ys(.12,1.16,-.52,ue.black,1.05),Tn(-.24,.55),Tn(.24,.55)),Lr(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new Ot,e=new Ot,t=P(ye(.56,.52,.86,ue.coat),0,1.1,-.1),n=Dr([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],ue.coat,10);P(n,0,1.18,.38,.38),e.add(t,n,is(.95,0,2.42,.86,2.3,.68,.3),Ii(-1,.52,1.36,.05,{s:1.1,lift:.3}),Ii(1,.52,1.36,.05,{s:1.1,lift:.3}),Ys(0,1.35,-.84,ue.black,1.1));for(let s of[-.24,.24]){let r=hn(.15,16777215,.35);e.add(P(r,s,2.12,.92)),e.add(P(hn(.09,ue.ink),s*1.32,2.13,.99),P(hn(.028,16777215),s*1.55,2.17,1.04))}if(e.add(P(_n(.14,.38,4,ue.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),P(_n(.11,.27,4,ue.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),P(ye(.08,.17,.07,ue.red,{detail:1}),0,1.68,1.02)),Ms)e.add(Tn(-.22,.78,0),Tn(.22,.78,0));else{e.add(wt([-.2,.72,.05],[-.2,.42,.32],.05,ue.leg),wt([-.2,.42,.32],[-.2,.07,.2],.045,ue.leg));for(let s of[-.5,0,.5])e.add(wt([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,ue.leg,5));e.add(wt([.2,.75,-.2],[.2,.5,-.62],.05,ue.leg),wt([.2,.5,-.62],[.2,.62,-1.05],.045,ue.leg));for(let s of[-.5,0,.5])e.add(wt([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,ue.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new Ot,e=new Ot,t=Js([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],ue.coat,.44,12);e.add(t,is(1,0,2.27,0,2.04,.84),Ys(0,1,-.5,ue.feather,.9),Tn(-.22,.52),Tn(.22,.52)),Lr(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=ci(t,0,1.66);e.add(P(_n(.14,.32,4,ue.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),P(_n(.11,.24,4,ue.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),P(ye(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(P(ye(.06,.14,.06,ue.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new Ot;r.add(P(ye(.12,.42,.1,ue.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(P(ye(.1,l,.045,o%2?ue.feather:ue.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(P(r,s*.42,1.36,0,0,0,s*(Ms?.2:1.72)))}return Ms||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),Ms&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=vp(1);return Lr(i,i.userData.body,1.62,{gap:.21}),i.add(is(1,0,2.1,0,1.93,.96),Ys(-.1,1.05,-.72,ue.coat,.95)),i},king(){let i=vp(1.12);if(Lr(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1}),Zs!=="none"){let e=new gi([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new Me(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(Ge(e,ue.red,{jitter:.03,extra:{side:tn}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(P(ye(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}i.add(P(Ge(new Hn(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2))}if(i.userData.turn=-.3,Zs)return i.add(is(1,0,2.3,0,2.16,1.06)),i;i.add(P(Ge(new ot(.47,.45,.17,12,1,!0),ue.gold,{jitter:0,extra:{side:tn,metalness:.25,roughness:.4}}),0,2.2,0));for(let e=0;e<9;e++){let t=e/9*Math.PI*2;i.add(P(_n(.17,.62,4,ue.black,{jitter:.02}),Math.sin(t)*.4,2.55,Math.cos(t)*.4,Math.cos(t)*.24,0,-Math.sin(t)*.24))}return[ue.red,ue.blue,ue.green,ue.blue,ue.red].forEach((e,t)=>{let n=(t-2)*.52;i.add(P(ye(.06,.06,.04,e,{detail:1,extra:{roughness:.2}}),Math.sin(n)*.47,2.2,Math.cos(n)*.47))}),i}};function Js(i,e,t,n){return P(Dr(i,e,n),0,t,0)}function $n(i,e,t,n,s){let[r,o]=[new Y(...i),new Y(...e)],a=Ge(new ot(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new Y(0,1,0),o.sub(r).normalize()),a}function $s(i,e){let t=new Ri;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return Ge(new Bi(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function vp(i){let e=new Ot,t=Js([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),ue.coat,.3,13);return e.add(t,Ii(-1,.8*i,.98*i,.12,{s:i}),Ii(1,.8*i,.98*i,.12,{s:i}),Tn(-.3*i,.42),Tn(.3*i,.42)),e.userData.body=t,e}function bp(){let i=new Ot,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(P(Ne(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(P(Ne(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(P(Ne(.18,2.6,.18,t),n,1.36,.62),P(Ne(.14,.14,1.2,t),n,2.6,0));return i.add(P(Ne(2.7,.1,1.2,e),0,2.72,.05)),i.add(P(Ne(.3,.3,.12,ue.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),P(Ne(.07,.12,.02,ue.ink),0,1.28,.79)),i.userData.turn=0,i}function wp(){let i=new Ot,e=(t,n)=>ye(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===ue.gold?{metalness:.3,roughness:.35}:{}});i.add(P(e(1,ue.gold),0,.86,0),P($s(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=At(t,1,2)*Math.PI*2,s=.12+At(t,5,2)*.42,r=.62+s*.42+(At(t,2,8)-.5)*.12,o=n+.55+At(t,3,3)*.35;i.add(wt([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(At(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(P(Dr([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var Md=i=>{Ms=i};var vn=()=>new Ot,ln=Math.PI,at=(i=.38,e=.25)=>({jitter:0,tint:.06,extra:{roughness:i,metalness:e}}),Ah={side:tn},Go=i=>(i.userData.keep=!0,i.castShadow=!1,i),Nr=i=>({jitter:0,tint:0,extra:{emissive:i,emissiveIntensity:.55,roughness:.25}}),Ho=(i,e,t,n=at(),s=14)=>Ge(new gi(i.map(([r,o])=>new Me(r,o)),s,e,ln*2-e*2),t,{...n,extra:{...n.extra,...Ah}}),ko=(i,e,t=at(),n=14)=>Ho(i,0,e,t,n),kv=(i,e,t,n=at())=>{let s=Ge(new Hn(i,e,6,16),t,n);return s.rotation.x=ln/2,s},bd=(i,e,t,n=at())=>{let s=new Ri(i.map(([r,o])=>new Me(r,o)));return Ge(new Bi(s,{depth:e,bevelEnabled:!1}),t,n)},js={robot(){let i=vn(),e=16184570;i.add(Ho([[.6,1.2],[.62,1.5],[.6,1.74]],.92,e),ko([[.61,1.74],[.6,1.9],[.5,2.12],[.3,2.26],[0,2.3]],e)),i.add(P(Ne(.2,.42,.62,e,at()),0,2.2,.05),P(Ne(.12,.15,.1,3654832,Nr(2067068)),0,2.24,.38));for(let t of[-1,1])i.add(P(bd([[0,0],[.09,.14],[.78,.66],[.2,.02]].map(([n,s])=>[n*t,s]),.05,ue.gold,at(.3,.35)),0,1.93,.56,-.1)),i.add(P(Ne(.16,.42,.34,14277608,at()),t*.62,1.56,.02),P(Ne(.06,.24,.2,4026326,at()),t*.71,1.56,.02)),i.add(P(Ne(.18,.13,.12,e,at()),t*.4,1.27,.48,0,t*.62));return i.add(P(Ne(.2,.16,.12,14697786,at()),0,1.93,.6),P(Ne(.3,.15,.14,14697786,at()),0,1.2,.6)),i},titan(){let i=vn(),e=3888504,t=2767960;i.add(Ho([[.66,1.16],[.68,1.46]],.6,e,at(),10),ko([[.67,1.44],[.67,1.86],[.52,2.1],[.26,2.2],[0,2.2]],e,at(),10));let n=Go(Ge(new ot(.69,.69,.2,14,1,!0,-.85,1.7),16756782,{...Nr(16747008),extra:{emissive:16747008,emissiveIntensity:.7,...Ah}}));i.add(P(n,0,1.68,.02)),i.add(P(Ne(.24,.5,.5,t,at()),0,2.12,-.04),P(Ne(.9,.09,.16,t,at()),0,1.86,.6),P(Ne(.62,.09,.14,t,at()),0,1.51,.63));for(let s of[-1,1])i.add(P(Ge(new ot(.2,.2,.2,8),14066234,at()),s*.72,1.62,0,0,0,ln/2),P(Ne(.12,.62,.3,t,at()),s*.62,2.06,-.16,-.2,0,-s*.18),wt([s*.62,2.3,-.2],[s*.7,2.62,-.28],.03,14066234));return i},diamond(){let i=vn(),e=5234902,t=3127732,n=10286574,s=.6,r=.3;for(let o=-2;o<2;o++)for(let a=-2;a<2;a++)i.add(P(Ne(r,.22,r,[e,n,e,t][(o*3+a*5+40)%4],at(.2,.1)),(o+.5)*r,2.08,(a+.5)*r));for(let o=0;o<3;o++)for(let a=-2;a<2;a++){let l=(a+.5)*r,c=1.83-o*r,d=h=>[e,t,e,n][(a+o*3+h+40)%4];i.add(P(Ne(.12,r,r,d(0),at(.2,.1)),-s,c,l),P(Ne(.12,r,r,d(1),at(.2,.1)),s,c,l),P(Ne(r,r,.12,d(2),at(.2,.1)),l,c,-s)),(o===0||a===-2||a===1)&&i.add(P(Ne(o&&Math.abs(l)>.3?.18:r,r,.12,d(3),at(.2,.1)),o?Math.sign(l)*.51:l,c,s))}return i},hunter(){let i=vn(),e=15695658;i.add(Ho([[.62,1.18],[.66,1.5],[.64,1.72]],.8,e),ko([[.65,1.7],[.62,1.92],[.46,2.16],[.22,2.27],[0,2.28]],e));let t=Go(new Ct(new xi(.665,16,8,ln/2-.82,1.64,ln/2-.36,.42),new En({color:6090890,emissive:2076245,emissiveIntensity:.4,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1,side:tn})));i.add(P(t,0,1.6,.03));for(let n of[-1,1])i.add(P(Ge(new ot(.19,.23,.18,8),13122094,at()),n*.68,1.6,0,0,0,ln/2),P(_n(.09,.46,4,16765272,at()),n*.72,1.98,-.06,-.2,0,-n*.2));return i.add(P(Ne(.13,.1,.5,13122094,at()),0,2.28,0)),i},kaiju(){let i=vn(),e=5008222,t={jitter:.035,tint:.12};i.add(Ho([[.5,1.12],[.6,1.3],[.62,1.62],[.58,1.86]],.85,e,t),ko([[.6,1.84],[.56,2],[.4,2.2],[0,2.32]],e,t)),i.add(P(ye(.36,.13,.26,6127472,t),0,2,.5,.12));for(let n of[-.27,-.09,.09,.27])i.add(P(_n(.05,.14,4,16777215,{jitter:0}),n,1.86,.66-Math.abs(n)*.35,ln));for(let n of[-1,1])i.add(P(hn(.1,16769658),n*.27,2.16,.42),P(hn(.05,ue.ink),n*.28,2.17,.5));return[[2.42,-.16,.24],[2.22,-.48,.3],[1.9,-.66,.34]].forEach(([n,s,r])=>i.add(P(bd([[-r,0],[-r*.5,r*.9],[0,r*.55],[r*.15,r*1.5],[r*.5,r*.6],[r,r*.5],[r*.9,0]],.06,5951999,Nr(1806304)),.03,n-.1,s,0,ln/2,0))),i},afro(){let i=vn();for(let[e,t,n,s]of[[0,2.24,-.08,.5],[-.4,2.12,-.06,.38],[.4,2.12,-.06,.38],[-.5,1.8,-.18,.3],[.5,1.8,-.18,.3],[0,2,-.42,.44],[-.22,2.42,.02,.32],[.24,2.42,0,.32],[0,2.14,.26,.3]])i.add(P(ye(s,s*.92,s,5913390,{detail:1,jitter:.09,tint:.2}),e,t,n));return i.add(P(Ge(new Hn(.5,.055,6,16),14697786,{jitter:0}),0,1.92,.03,ln/2+.12)),i},quiff(){let i=vn(),e=3352636,t={jitter:.03,tint:.2,detail:1};i.add(ko([[.51,1.74],[.53,1.9],[.42,2.1],[0,2.18]],e,{jitter:.02,tint:.18,extra:{}}),P(ye(.42,.24,.5,e,t),0,2.2,.22,-.35),P(ye(.34,.26,.3,4535889,t),0,2.38,.5,-.2),P(ye(.2,.16,.18,5917290,t),.04,2.36,.7));for(let n of[-1,1])i.add(P(Ne(.07,.34,.16,e),n*.49,1.6,.12));return i},star(){let i=vn();return i.add(ko([[.52,1.82],[.56,2],[.48,2.2],[.26,2.32],[0,2.35]],14826292,{jitter:.015,tint:.08,extra:{}}),P(ye(.4,.045,.3,12922666,{jitter:.01}),0,1.87,.6,.14),P(Ge(new ot(.2,.2,.05,12),16777215,{jitter:0}),0,2.08,.51,ln/2-.25),P($s(.16,ue.gold),0,2.075,.53,-.25)),i}},Bv=i=>{let e=vn(),t=.5,n=i==="gold"?7024522:ue.ink,s=i==="gold"?ue.gold:ue.ink;for(let r of[-1,1])i==="gold"&&e.add(P(Ge(new ot(.21,.21,.06,10),s,at(.3,.35)),r*.22,1.63,t,ln/2)),e.add(P(i==="gold"?Ge(new ot(.165,.165,.08,10),n,{jitter:0,extra:{roughness:.1}}):bd([[-.21,.12],[.21,.12],[.18,-.08],[.08,-.14],[-.1,-.14],[-.2,-.05]].map(([o,a])=>[o*r,a]),.07,n,{jitter:0,extra:{roughness:.12}}),r*.22,1.63,t-(i==="gold"?0:.03),i==="gold"?ln/2:0)),e.add(P(Ne(.1,.028,.012,12576511),r*.22-.05,1.69,t+.055,0,0,.6),wt([r*.41,1.67,t-.03],[r*.5,1.68,0],.025,s));return e.add(P(Ne(.12,.045,.05,s),0,1.68,t)),e},ss=(i,e)=>ci(i.body,0,i.y(e)),Ep=(i,e,t,n)=>{let s=ss(i,e);return P(Ge(new ot(s+.03,s+.035,t*i.k,18,1,!0),n,{...at(.5,.1),extra:{roughness:.5,metalness:.1,...Ah}}),0,i.y(e),0)},Ss={chain(i,e){let t=ss(e,1.28);for(let r=2;r<17;r++){let o=(r/18-.5)*3.4,a=Math.sin(o)*t*.98,l=e.y(1.28-Math.cos(o)*.17),c=Math.max(-.1,ci(e.body,a,l))+.035;i.add(P(ye(.05,.05,.05,ue.gold,{detail:1,...at(.3,.4)}),a,l,c))}let n=ss(e,.98)+.05,s=vn();s.add(P(Ge(new ot(.17,.17,.06,12),ue.gold,at(.3,.4)),0,0,0,ln/2),P(Ge(new Hn(.08,.026,6,10,ln*1.45),9657344,{jitter:0}),0,0,.045,0,0,ln*.28)),s.scale.setScalar(Math.min(1,e.k*1.2)),i.add(P(s,0,e.y(.98),n,-.35))},belt(i,e,t=4861726){i.add(Ep(e,.74,.17,t));let n=vn();n.add(Ne(.32,.25,.07,ue.gold,at(.3,.4)),P($s(.09,14697786),0,0,.03)),n.scale.setScalar(Math.min(1,e.k*1.2)),i.add(P(n,0,e.y(.74),ss(e,.74)+.05))},cape(i,e,t,n){let s=ss(e,1.36),r=Math.max(ss(e,.78),s),o=.22,a=e.y(1.4),l=new gi([[s+.03,0],[(s+r)/2+.1,(o-a)*.24],[r+.12,(o-a)*.6],[r+.26,o-a]].map(([d,h])=>new Me(d,h)),14,ln*.36,ln*1.28),c=vn();c.add(Ge(l,t,{jitter:.035,tint:.14,extra:Ah})),c.userData={part:"tail"},i.add(P(c,0,a,0));for(let d of[-1,1])i.add(P(ye(.09,.09,.07,n,at(.3,.4)),d*s*.72,e.y(1.32),ci(e.body,d*s*.72,e.y(1.32))+.03))},chest(i,e,t,n,s,r){i.add(Ho([.8,1.02,1.24].map(l=>[ss(e,l)+.05,e.y(l)]),0,t,at(),14),Ep(e,.66,.16,n));let o=-.35,a=vn();if(r)a.add(P(Ge(new ot(.15,.17,.08,8),n,at()),0,0,0,ln/2),P(Go(Ge(new ot(.1,.1,.1,8),s,Nr(s))),0,0,.02,ln/2));else for(let l of[-1,1])a.add(P(Ne(.26,.13,.08,s,at()),l*.24,.05,-.03,0,l*.25));a.scale.setScalar(Math.min(1,e.k*1.15)),i.add(P(a,0,e.y(.98),ss(e,.98)+.08,o));for(let l of[-1,1]){let c=vn();c.add(ye(.27,.2,.27,t,at()),P(Ne(.2,.05,.3,s,at()),l*.04,.18,0,0,0,-l*.4)),c.scale.setScalar(e.k*.95),i.add(P(c,l*(ss(e,1.24)+.2*e.k),e.y(1.24),0))}},blocks(i,e){let t=[5234902,3127732,5234902,10286574],n=.27*e.k;for(let s=0;s<3;s++){let r=e.y(1.08)-s*n,o=Math.max(ci(e.body,0,r-n/2),ci(e.body,0,r+n/2))+.02,a=Math.round(o*ln*2/n);for(let l=0;l<a;l++){let c=l/a*ln*2;s===0&&Math.abs(Math.sin(c))>.86||i.add(P(Ne(n*1.08,n,.12,t[(l*3+s)%4],at(.2,.1)),Math.sin(c)*o,r,Math.cos(c)*o,0,c))}}for(let s of[-1,1])i.add(P(Ne(.36*e.k,.2*e.k,.42*e.k,5234902,at(.2,.1)),s*(ss(e,1.24)+.18*e.k),e.y(1.26),0,0,0,-s*.2))}},Sd=(i,e=16777215,t=16777215,n=.2)=>{let s=vn();return s.add(P(Ne(.3,.07,.48,e),0,.04,.06),P(ye(.16,.12,.25,i,{detail:1,jitter:.01}),0,.13,.1),P(Ge(new ot(.12,.14,n,8),i,{jitter:0}),0,.14+n/2,-.06),P(Ne(.31,.04,.1,t),0,.17,.08)),s},ja=(i,e)=>{let t=vn();return t.add(P(Ne(.34,.3,.38,i,at()),0,.17,0),P(Ne(.42,.12,.6,e,at()),0,.06,.07)),t},Bo={robot(){let i=vn();i.add(P(Ge(new ot(.06,.07,.42,8),15329780,at()),0,0,0),P(Ge(new ot(.095,.075,.1,8),4026326,at()),0,.23,0)),i.add(P(Go(Ge(new wo(.055,1.35,3,8),16777215,Nr(16757724))),0,1,0));for(let[e,t]of[[.1,.5],[.16,.2]])i.add(P(Go(new Ct(new wo(e,1.35,4,12),new bn({color:16736180,transparent:!0,opacity:t,depthWrite:!1}))),0,1,0));return i},titan(){let i=vn(),e=12174550;i.add(P(Ge(new ot(.07,.07,.4,8),1911621,at()),0,0,0),P(Ne(.46,.12,.2,14066234,at()),0,.23,0));for(let t=0;t<6;t++){let n=.42+t*.235,s=.3-t*.022;i.add(P(Ne(s,.2,.09,t%2?e:14673649,at(.25,.4)),0,n,0),P(Ne(.07,.07,.11,16751150,Nr(16747008)),0,n+.115,0));for(let r of[-1,1])i.add(P(_n(.06,.12,4,e,at()),r*(s/2+.03),n,0,0,0,-r*ln/2))}return i.add(P(_n(.13,.26,4,14673649,at(.25,.4)),0,1.9,0,0,ln/4)),i},diamond(){let i=vn(),e=.125,t=(n,s,r)=>i.add(P(Ne(e,e,e,r,at(.2,.1)),(n-s)*e*.7071,(n+s)*e*.7071,0,0,0,ln/4));[[-1,-1],[0,0],[1,1]].forEach(([n,s])=>t(n,s,8015142)),[[2,2],[3,1],[1,3],[4,1],[1,4],[3,2],[2,3]].forEach(([n,s])=>t(n,s,1937298));for(let n=3;n<11;n++)t(n,n,11860980),t(n+1,n,5234902),t(n,n+1,5234902);return t(11,11,14221307),i},hunter(){let i=vn();i.add(P(Go(Ge(new ot(.2,.17,.5,10),5937758,at()),0,0,0),P(Ge(new ot(.235,.235,.12,10),3960644,at()),0,.05,0),P(Ge(new ot(.15,.2,.2,10),8635526,at()),0,.35,0),P(Ge(new ot(.1,.1,.05,10),16769658,Nr(16762170))),0,.45,0));for(let t of[0,ln/2,ln,-ln/2])i.add(P(Ne(.06,.3,.06,16765272,at()),Math.sin(t)*.2,.15,Math.cos(t)*.2,0,t));return i},street(){return Tp(ue.gold,16771496)},rock(){let i=Tp(2827312,14277608);return i.add(P(Ge(new ot(.03,.03,1.12,8),12896472,at(.25,.5)),0,-.72,0),P(Ge(new ot(.24,.27,.06,12),3352636,at()),0,-1.27,0)),i}};function Tp(i,e){let t=vn();return t.add(P(Ge(new ot(.085,.055,.46,8),i,at(.3,.3)),0,.04,0),P(kv(.115,.03,16777215),0,.3,0,ln/2),P(ye(.145,.16,.145,e,{detail:1,...at(.35,.4),tint:.25}),0,.4,0)),t}var Hv={robot:{head:js.robot,chest:(i,e)=>Ss.chest(i,e,16184570,4026326,16762170),feet:()=>ja(16184570,14697786),hold:Bo.robot,lean:[.25,0,-.12]},titan:{head:js.titan,chest:(i,e)=>Ss.chest(i,e,3888504,2767960,16751150,!0),feet:()=>ja(3888504,2767960),hold:Bo.titan,lean:[.2,0,-.1]},diamond:{head:js.diamond,chest:(i,e)=>Ss.blocks(i,e),feet:()=>ja(5234902,3127732),hold:Bo.diamond,lean:[.15,.42,-.12]},hunter:{head:js.hunter,chest:(i,e)=>Ss.chest(i,e,15695658,13122094,6090890,!0),feet:()=>ja(15695658,13122094),hold:Bo.hunter,lean:[1.25,0,-.75]},kaiju:{head:js.kaiju,feet:()=>ja(5008222,6127472)},street:{head:js.afro,eyes:"gold",chest:(i,e)=>Ss.chain(i,e),feet:()=>Sd(14697786),hold:Bo.street,lean:[-.35,0,.5],high:!0},rock:{head:js.quiff,eyes:"dark",chest:(i,e)=>{Ss.cape(i,e,4535889,14211302),Ss.belt(i,e,3352636)},feet:()=>Sd(3352636,5917290,ue.gold,.3),hold:Bo.rock,lean:[0,0,0],high:!0},star:{head:js.star,chest:(i,e)=>{Ss.cape(i,e,4026326,ue.gold),Ss.belt(i,e,14826292)},feet:()=>Sd(14826292,16777215,ue.gold)}},Gv={egg:{head:[0,1.1,0,1.12]},chick:{head:[0,1.4,.08,.93],body:[.8,.6],feet:.75},noodle:{head:[0,1.78,0,.93],body:[.75,.5],feet:.75},cool:{head:[0,1.66,0,1.06],body:[1.05,.85]},puff:{head:[0,1.32,0,1.45,1.9],body:[.72,.42]},tall:{head:[0,2.1,0,.78],body:[1.02,.95]},runner:{head:[0,2.1,.84,.68,.68,.12]},flyer:{head:[0,1.84,0,.88],body:[1,.85]},big:{head:[0,1.62,0,1],body:[1.02,1]},king:{head:[0,1.8,0,1.1],body:[1.14,1.12]}};function Ap(i,e){let t=Hv[e],n=Gv[i];if(!t||!n)return zo[i]();Oo("none");let s=zo[i]();Oo("");let r=(b,_)=>{let y=null;return s.traverse(S=>{S.userData.part===b&&(_===void 0||S.userData.side===_)&&(y??(y=S))}),y},[o,a,l,c,d=c,h=0]=n.head,p=vn(),m=t.head();if(m.position.y=-1.62,t.eyes){let b=Bv(t.eyes);b.position.y=-1.62,p.add(b)}if(p.add(m),e==="diamond"&&(p.children.at(-1).position.y+=.1),p.scale.set(d,c,i==="puff"?1.55:c),P(p,o,a,l,h),(i==="runner"?s.children[0]:r("neck")?.children[0]||r("sit")?.children[0]||s).add(p),n.body&&t.chest){let b=i==="flyer"?s.children[0]:s,_=b.children.filter(R=>R.isMesh),y=s.userData.body||_[i==="noodle"?2:0],[S,I]=n.body;t.chest(b,{body:y,k:I,y:R=>S+(R-1.02)*I})}if(!s.userData.seated&&t.feet)for(let b of[-1,1]){let _=r("leg",b);if(!_)continue;let y=t.feet();y.scale.setScalar(n.feet||1),_.add(P(y,0,-(_.userData.top??_.position.y),0,0,b*.12))}let g=t.hold&&!s.userData.seated&&r("wing",1);if(g){let b=i==="big"||i==="king"||i==="puff"?1:i==="chick"||i==="noodle"?.66:.85,_=vn(),y=(t.high?new Y(-.1,.05,.86):new Y(.24,-.38,.48)).multiplyScalar(b);t.high&&i==="puff"&&(y.z=1.05);let S=$n([0,0,0],y.toArray(),.19*b,.13*b,ue.feather),I=t.hold();I.scale.setScalar(b),e==="rock"&&(I.scale.y=(g.position.y+y.y)/1.3),_.add(S,P(ye(.16*b,.14*b,.16*b,ue.feather,{detail:1}),...y.toArray()),P(I,...y.toArray(),...t.lean)),_.userData={part:"wing",side:1},g.parent.add(P(_,g.position.x-.06,g.position.y,g.position.z)),g.removeFromParent()}return s}var{sin:ub,cos:db,PI:fb,abs:pb,max:mb,min:gb,round:xb,floor:yb,hypot:_b,exp:vb,sqrt:Mb}=Math;var Vv=i=>[0,2,4].map(e=>parseInt(i.slice(e,e+2),16));var hi=(i,e,t,n,s)=>({alt:i,v:[...e,...t,...n,...s]}),Rp=[[.2,.29,.55],[.23,.33,.6],[.17,.25,.5],[.42,.48,.8]],Cp=hi(38,[1,1,1],[1,1,1],[.62,.69,.85],[1,1,1]),Sb={pm:[hi(-17,...Rp),hi(-13,[.28,.38,.74],[.32,.42,.78],[.26,.34,.68],[.48,.54,.9]),hi(-10,[.36,.42,.88],[.41,.47,.92],[.34,.38,.8],[.54,.57,.98]),hi(-7,[.52,.44,.84],[.58,.5,.88],[.48,.4,.78],[.64,.56,.94]),hi(-4,[.7,.5,.74],[.78,.58,.8],[.64,.46,.72],[.78,.62,.86]),hi(-1,[.98,.66,.66],[1.04,.78,.68],[.64,.5,.8],[.9,.7,.84]),hi(4,[1.12,.8,.62],[1.32,1.02,.54],[.52,.56,.92],[.98,.83,.9]),hi(14,[1.05,.94,.82],[1.14,1.01,.78],[.58,.64,.9],[1.02,.96,.92]),Cp],am:[hi(-15,...Rp),hi(-9,[.4,.5,.72],[.45,.55,.74],[.38,.47,.68],[.58,.64,.86]),hi(-3.5,[.8,.7,.86],[.84,.76,.88],[.72,.65,.82],[.86,.79,.92]),hi(2,[1.04,.9,.9],[1.08,.95,.86],[.7,.68,.86],[1,.92,.92]),hi(12,[1.02,1.01,.97],[1.03,1.02,.94],[.64,.7,.86],[1.01,1,.98]),Cp]};var wd={skin:"E09468 FCC898 FCE4C8",red:"A81C34 EC4038 FC8C70",blue:"2C4498 4878E0 80ACFC",shirt:"A89060 DCCCA4 F8F0D8",navy:"242A40 444C64 6C7690",leg:"D06C14 F88C20 FCB850"};for(let i in wd){let e=wd[i].split(" ").map(Vv);wd[i]=[...e,e[0].map((t,n)=>t*.36+[6,0,14][n])]}var Ce=(i=0,e=0,t=0)=>new Y(i,e,t),{sin:Q,cos:pt,PI:lt,abs:An,max:Nt,min:gn,random:Et,hypot:un,atan2:Vn,sqrt:Fr}=Math,Ke=(i,e=0,t=1)=>Nt(e,gn(t,i)),He=(i,e,t)=>i+(e-i)*t,ui=i=>{let e=Ke(i);return e*e*(3-2*e)},kt=(i,e,t,n)=>He(e,i,Math.exp(-t*n)),Es=(i,e,t,n)=>i+Vn(Q(e-i),pt(e-i))*(1-Math.exp(-t*n)),qn=i=>i[Math.floor(Et()*i.length)],j=(i,e)=>i+Et()*(e-i),Ld=Math.floor,bs=(i,e=.25)=>ui(i/e)*(1-ui((i-1+e)/e)),Qs=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function il(i){let e=new En({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var Ih={front:il(ai),double:il(tn)},Fp={value:0};function Dd(i){let e=il(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=Fp,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var Ed={front:Dd(ai),double:Dd(tn)},Mi=0,Td=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{Fp.value=Mi*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),rs=i=>Object.assign(i,{transparent:!0,depthWrite:!1}),Ka=1.5,Op=new bn({color:4861738,side:Gn});Op.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function zp(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new Zt().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let d=0;d<r;d++)a[d*3]=l.r*(o?o.getX(d):1),a[d*3+1]=l.g*(o?o.getY(d):1),a[d*3+2]=l.b*(o?o.getZ(d):1);let c=new Sn;return c.setAttribute("position",s.attributes.position),c.setAttribute("normal",s.attributes.normal),c.setAttribute("color",new Pn(a,3)),c});return $a(t)}function Wv(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let c=r(l),d=s.get(c)||Ce();d.x+=n.getX(l),d.y+=n.getY(l),d.z+=n.getZ(l),s.set(c,d)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new Sn;return a.setAttribute("position",t),a.setAttribute("grow",new Pn(o,3)),new Ct(a,Op)}function dn(i,{ink:e=0,cast:t=!0,mat:n=Ih}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function c(d){for(let h of d.children){if(h.userData.part){s.push(h);continue}h.isMesh&&!h.userData.keep&&((h.material.side===tn?r.double:r.front).push(h),o.push(h)),c(h)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let c of["front","double"])if(r[c].length){let d=new Ct(zp(r[c],a),n[c]);d.castShadow=t,d.receiveShadow=!0,l.push(d),e&&c==="front"&&l.push(Wv(d.geometry,e))}return s.forEach(c=>i.attach(c)),o.forEach(c=>c.removeFromParent()),l.length&&i.add(...l),s.forEach(c=>{c.userData.base=c.rotation.clone(),dn(c,{ink:e/(c.scale.x||1),cast:t,mat:n})}),i}var Qe=(...i)=>{let e=new Ot;return i.length&&e.add(...i),e},Vi=(i,e,t,n,...s)=>{let r=P(Qe(...s),e,t,n);return r.userData.part=i,r},Ur=(i,e)=>e>-3.2?0:(-e-3.2)*.035+Nt(0,Q(i*.24+1.4)+.55)*gn(1,(-e-3.2)/9)*.95,Ln={x:-2.35,y:0,z:.95},ri={x:-2.72,z:.16},nl=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function Xv(){let i=Qe(),e=[],t=[],n=(L,O,N,H,W=90,$=3.2)=>{let X={kind:L,g:O,h:N,r:H,busy:0,snow:1,turn:O.rotation.z,size:O.scale.x,swing:new Qs(W,$),puff:new Qs(180,8)};return e.push(X),X},s;{let L=new Ci(80,46,100,62).rotateX(-lt/2).translate(0,0,-12).toNonIndexed(),O=L.attributes.position;for(let $=0;$<O.count;$++){let X=Math.round(O.getX($)*100)/100,ie=Math.round(O.getZ($)*100)/100,K=X+(At(X,ie,1)-.5)*.5,ee=ie+(At(X,ie,2)-.5)*.5;O.setXYZ($,K,Ur(K,ee)+(ee<-3?(At(X,ie,3)-.5)*.12:0),ee)}let N=new Float32Array(O.count*3),H=new it,W=new it;for(let $=0;$<O.count;$+=3){let X=(O.getX($)+O.getX($+1)+O.getX($+2))/3,ie=(O.getZ($)+O.getZ($+1)+O.getZ($+2))/3,K=At(X,ie,5),ee=Q(X*.55+ie*.8)*.5+.5;H.set(8373585).lerp(W.set(10737761),ee*.55+K*.25).lerp(W.set(5941324),K>.82?.45:0);let Te=nl(X,ie)+(K-.5)*.3,Ve=An(X+3.6+(ie+1)*.35)<.75&&ie<-.6&&ie>-4?.8:9;gn(Te,Ve)<1?H.set(15320971).lerp(W.set(14200172),K*.8):Te<1.22&&H.lerp(W.set(13482860),.55);for(let de=0;de<3;de++)H.toArray(N,($+de)*3)}L.setAttribute("color",new Pn(N,3)),L.computeVertexNormals(),s=new Ct(L,Dd(ai)),s.receiveShadow=!0}let r=Qe(),o=14174266,a=12139056,l=16773592,c=7029592;r.add(P(Ne(3,2,2.6,o),0,1,0));for(let L=0;L<9;L++)r.add(P(Ne(.03,2,.02,a),-1.32+L*.33,1,1.31));let d=new Ri([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([L,O])=>new Me(L,O)));r.add(P(Ge(new Bi(d,{depth:2.6,bevelEnabled:!1}),o,{jitter:0}),0,0,-1.3));for(let L of[-1,1]){r.add(P(Ne(.92,.13,3.05,c),L*1.5,2.32,0,0,0,L*-1.32),P(Ne(1.64,.13,3.05,c),L*.68,3.1,0,0,0,L*-.49));for(let O=0;O<7;O++)r.add(P(Ne(1.62,.05,.05,8541805),L*.69,3.19,-1.35+O*.45,0,0,L*-.49));r.add(P(Ne(.1,2.05,.1,l),L*1.5,1,1.3))}r.add(P(Ne(1.34,1.5,.08,l),0,.75,1.32),P(Ne(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),P(Ne(.62,.62,.08,l),0,2.45,1.32),P(Ne(.42,.42,.08,16767354),0,2.45,1.36));let h=Vi("cap",0,0,0,...[-1,1].map(L=>P(Ne(1.72,.2,3.16,16777215),L*.7,3.2,0,0,0,L*-.47)),P(ye(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));h.visible=!1,r.add(h);let p=Vi("door",-.56,.68,1.39,P(Ne(1.12,1.3,.05,11023405),.56,0,0));for(let L of[-1,1])p.add(P(Ne(.11,1.6,.04,l),.56,0,.035,0,0,L*.7));r.add(p),r.add(P(Ne(.04,.42,.03,l),0,2.45,1.41),P(Ne(.42,.04,.03,l),0,2.45,1.41)),P(r,-4.7,0,-4.3,0,.5);let m=n("barn",r,1.6,1.75,160,7),g=Qe();for(let[L,O]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])g.add(wt([L,0,O],[L*.25,3.5,O*.25],.045,12169894,4));for(let L of[.9,1.8,2.7]){let O=.5*(1-L/4.7);for(let N of[-1,1])g.add(wt([-O,L,N*O],[O,L,N*O],.03,12169894,4),wt([N*O,L,-O],[N*O,L,O],.03,12169894,4))}P(g,4.1,Ur(4.1,-7)-.1,-7),i.add(g);let b=P(Qe(),4.1,Ur(4.1,-7)+3.5,-6.7);for(let L=0;L<10;L++){let O=P(Ne(.2,.78,.03,L%2?16183266:14703176),0,.62,0,0,.35),N=Qe(O);N.rotation.z=L/10*lt*2,b.add(N)}b.add(P(ye(.13,.13,.1,8022624,{detail:1}),0,0,.03)),dn(b,{mat:Ed});let _=(L,O,N,H,W=!0)=>{let $=Qe();$.add($n([0,0,0],[.03,1.3,0],.21,.13,9067068),$n([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([ie,K,ee,Te],Ve)=>$.add(P(ye(Te,Te*.88,Te,new it(H).offsetHSL(0,0,(Ve-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),ie,K,ee))),$.scale.setScalar(N),P($,L,Ur(L,O),O,0,At(L,O,1)*.6-.3);let X=n("tree",$,1.75*N,1.25*N,60,2.6);if(W)for(let ie=0;ie<8;ie++){let K=-1.4+At(ie,L,1)*2.8,ee=1.6+At(ie,L,2)*1.2;t.push({tr:X,on:Ce(Q(K)*.98,ee,.25+pt(K)*.75),pos:Ce(),v:Ce(),state:"on",t:0,size:N})}};_(4.7,-2.9,1.05,5614927),_(6.9,-4.6,1.15,6797654),_(-8.4,-4.2,1.2,6074451),_(2.5,-8.8,.8,7979106,!1),_(9.8,-3.2,1.1,5614927),_(-11.4,-3.4,1.15,6797654);let y=(L,O,N)=>{let H=Qe($n([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([W,$],X)=>H.add(P(_n(W,.95,8,new it(3115612).offsetHSL(0,0,X*.025).getHex(),{jitter:.09,tint:.12}),0,$,0,0,X))),H.scale.setScalar(N),P(H,L,Ur(L,O),O),O>-11.2&&An(L)<8?n("pine",H,1.6*N,.95*N,70,3):i.add(H)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(L=>y(...L));{let L=(H,W)=>i.add(P(Ne(.17,.95,.17,9396546,{jitter:.04}),H,.45,W,0,At(H,W,1)*.4,(At(H,W,2)-.5)*.08)),O=(H,W,$,X)=>{for(let ie of[.36,.7])i.add(wt([H,ie+(At(H,ie,1)-.5)*.06,W+.1],[$,ie+(At($,ie,2)-.5)*.06,X+.1],.055,ie>.5?11040081:10185288,5))},N=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];N.forEach(([H,W],$)=>{L(H,W),$&&$!==6&&O(...N[$-1],H,W)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([H,W],$,X)=>{L(H,W),$&&O(...X[$-1],H,W)})}let S=Qe();for(let L=0;L<9;L++){let O=L/9*lt*2;S.add(P(ye(.075+At(L,5,1)*.025,.06,.07,L%2?10130332:8354438,{detail:1}),Q(O)*.29,.04,pt(O)*.29,0,O))}for(let L=0;L<5;L++){let O=L*1.257+.3;S.add(wt([Q(O)*.24,.05,pt(O)*.24],[Q(O)*-.03,.27,pt(O)*-.03],.034,L%2?7030320:8213046))}P(S,Ln.x,0,Ln.z),n("fire",S,.25,.42,200,9),i.add(wt([ri.x-.5,.15,ri.z-.12],[ri.x+.42,.15,ri.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([L,O])=>P(ye(.012,.118,.118,14728068,{detail:1}),ri.x+L,.15,ri.z+O)));let I=Qe(P(Ne(1.15,.08,.42,10185288),0,.12,0),P(Ne(1.15,.26,.06,11040081),0,.24,.22,.15),P(Ne(1.15,.26,.06,9396546),0,.24,-.22,-.15),P(Ne(.06,.3,.5,9396546),-.58,.22,0),P(Ne(.06,.3,.5,9396546),.58,.22,0),P(Ne(1.08,.02,.4,8376562),0,.29,0));P(I,1.45,0,-1.35,0,-.08),n("trough",I,.25,.5,260,10),n("can",P(Qe(Dr([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let R=(L,O,N)=>{let H=Qe();for(let W=0;W<7;W++){let $=W/7*lt*2;H.add(P(ye(.15,.19,.15,W%2?16091948:15235615,{detail:1}),Q($)*.12,.18,pt($)*.12))}H.add(wt([0,.32,0],[.04,.46,0],.03,6064700,5)),H.scale.setScalar(N),n("pumpkin",P(H,L,0,O),.2*N,.32*N,110,3)};R(-3.45,-1.15,1),R(-3.85,-.8,.75),R(4.95,.2,.9);for(let L=0;L<26;L++){let O=(At(L,9,1)-.5)*24,N=-2+At(L,9,2)*5;nl(O,N)<1.35||i.add(P(ye(.09+At(L,1,9)*.1,.07,.1,12170152,{detail:0}),O,.03,N))}for(let L=0;L<44;L++){let O=(At(L,4,1)-.5)*24,N=-2.3+At(L,4,2)*5.4;if(nl(O,N)<1.25)continue;let H=[16777215,16767053,16748448,12164336][L%4],W=.2+At(L,4,3)*.1;i.add(wt([O,0,N],[O,W,N],.012,5020222,3));for(let $=0;$<5;$++)i.add(P(ye(.05,.028,.05,H,{detail:0,jitter:0}),O+Q($*1.257)*.065,W,N+pt($*1.257)*.065));i.add(P(ye(.04,.035,.04,16098851,{detail:0,jitter:0}),O,W+.02,N))}dn(i,{mat:Ed}),s&&i.add(s),Td(i),e.forEach(L=>{dn(L.g,{mat:Ed}),Td(L.g,L)}),Td(b);let T=new ys(zp([ye(.095,.1,.095,15877947,{detail:1})],new Zt),Ih.front,t.length);T.castShadow=!0,T.frustumCulled=!1,t.forEach((L,O)=>{L.tr.g.updateWorldMatrix(!0,!1);let N=L.tr.g.localToWorld(L.pos.copy(L.on));T.setMatrixAt(O,new Zt().makeTranslation(N.x,N.y,N.z))});let w={value:0},f={value:new on(0,0,0,0)},M=new En({roughness:.9}),F=Qe();{let L=$a([-1,0,1].map(X=>new Bs(.035,.3+(X?0:.08),3).translate(0,.15,0).rotateZ(-X*.38).translate(X*.05,0,0)));M.onBeforeCompile=X=>{X.uniforms.wind=w,X.uniforms.poke=f,X.vertexShader=`uniform float wind; uniform vec4 poke;
${X.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let O=new it,N=new it,H=[];for(let X=0;X<520;X++){let ie=(At(X,7,1)-.5)*26,K=-6.5+At(X,7,2)*9.8;nl(ie,K)>1.2&&H.push([ie,K,X])}F=new ys(L,M,H.length);let W=new Zt,$=new Ti;H.forEach(([X,ie,K],ee)=>{let Te=.7+At(K,7,3)*.8;W.compose(Ce(X,Ur(X,ie),ie),$.setFromAxisAngle(Ce(0,1,0),At(K,7,4)*6),Ce(Te,Te,Te)),F.setMatrixAt(ee,W),F.setColorAt(ee,O.set(6270527).lerp(N.set(10935388),At(K,7,5)))}),F.receiveShadow=!0}let D=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([L,O,N,H])=>{let W=Qe();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([$,X,ie])=>W.add(P(ye(ie,ie*.72,ie*.7,16777215,{detail:2,jitter:.08,tint:.02}),$,X,0))),dn(W,{cast:!1}),W.scale.setScalar(H),W.userData.s=H,W.children.forEach($=>{$.receiveShadow=!1,$.material=Nd}),P(W,L,O,N)});return{root:Qe(i,F,b,T,...e.map(L=>L.g),...D),wind:w,sails:b,clouds:D,pieces:e,apples:t,red:T,poke:f,grassMat:M,house:m,door:p,cap:h}}var Nd=new En({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function Ud(i,e,t){let n=Qe();n.add(P(ye(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),P(ye(.27,.3,.27,i),0,.72,.27));let s=Vi("neck",0,.78,.26);s.add($n([0,-.04,0],[0,.36,.14],.2,.115,i),P(ye(.15,.155,.16,i),0,.42,.16));let r=P(Th(.55),0,.57,.17);s.add(r,P(_n(.055,.15,4,ue.beak,{jitter:0}),0,.4,.35,lt/2+.1),P(ye(.035,.075,.035,ue.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=P(Qe(),a*.105,.46,.255);l.userData.part="eye",l.add(hn(.042,16777215),P(hn(.028,ue.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=Vi("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([c,d],h)=>l.add(P(ye(.055,d,.13,h?e:i,{detail:1}),0,-.14-h*.015,c,.75))),n.add(l)}let o=Vi("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let c=P(ye(.07,.3-An(a)*.1,.04,l%2?e:i,{detail:1}),Q(a)*.16,.16,-.05);c.rotation.z=-a*.7,o.add(c)}),o.rotation.x=-.5,n.add(o),n.add(Tn(-.15,.4),Tn(.15,.4)),n.scale.setScalar(t),n}function qv(){let i=Ud(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(P(Th(.85),0,.6,.17),P(ye(.19,.2,.17,15903034),0,.12,.06),P(ye(.05,.12,.04,ue.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-An(n)*.35;t.add($n([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),$n([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function Ip(){let i=Qe();i.add(P(ye(.3,.29,.31,16767055),0,.38,0));let e=Vi("neck",0,.55,.06);e.add(P(ye(.23,.22,.22,16769130),0,.14,.05),P(_n(.055,.12,4,ue.beak,{jitter:0}),0,.12,.29,lt/2));for(let t of[-.11,.11]){let n=Vi("eye",t,.18,.235,hn(.034,ue.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=Vi("wing",t*.27,.46,0,P(ye(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(Tn(-.1,.2),Tn(.1,.2)),i.scale.setScalar(.42),i}var ws=Object.keys(zo),Yv=["robot","titan","diamond","hunter","kaiju","street","rock","star"],Zv={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function Jv(i,e,t){Md({act:"idle",t:0}),Oo(e);let n=ws[i]||ws[0],s=t?Ap(n,t):zo[n]();return Md(null),Oo(""),n==="runner"&&(s.children[0].rotation.y=0,s.children[0].position.x=0),s.scale.setScalar(Zv[n]),s}var Ks=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1,flat:r=null}={}){this.flat=r,this.root=Qe(),this.body=Qe(),this.tilt=Qe(this.body),this.root.add(this.tilt);let o=e.scale.x;e.scale.setScalar(1),dn(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let a=this.seated?0:.5;this.hip=a;let l=P(Qe(),0,-a,0);for(let c of[...e.children])c.userData.part==="leg"?this.root.add(c):l.add(c);this.body.add(l),this.tilt.position.y=a,this.root.traverse(c=>{c.userData.part&&this.p[c.userData.part].push(c)}),this.scale=o*s,this.root.scale.setScalar(this.scale),this.height=r?r.height:new Ai().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:Ce(),h:0,v:0,phase:Et(),peck:0,flap:0,joy:0,blink:j(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:j(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:j(1,4)}),this.sq=new Qs(210,9.5),this.roll=new Qs(70,3.6),this.t={beat:j(0,6),rock:j(0,6),tail:0,flap:0,sleep:j(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((Et()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=j(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=qn(a),t:0,side:Et()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?j(1,3.2):j(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?bs(o*2,.3):-bs(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*bs(o,.22),n.up=.03*bs(o,.22);else if(s.n==="bop"){let a=An(Q(o*lt*2));n.hop=a*.16,n.up=(a-.45)*.1*bs(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=Q(o*lt);n.roll=Q(o*lt*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=bs(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let I=this.goal.x-this.pos.x,R=this.goal.z-this.pos.z,T=un(I,R);T<.07?this.goal=null:(this.h=Es(this.h,Vn(I,R),7,e),this.v=kt(this.v,gn(this.goal.speed,T*5+.15),6,e))}this.goal||(this.v=kt(this.v,0,9,e)),this.held||(this.pos.x+=Q(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=Es(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.small??(this.small={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0}),o=this.idle(e);for(let I in r)r[I]=kt(r[I],o[I],I==="roll"?9:18,e);n.joy=kt(n.joy,this.joy,5,e),n.scare=kt(n.scare,this.startled?1:0,8,e),this.sl=kt(this.sl,this.asleep?1:0,2.2,e),this.glide=kt(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=kt(this.y,this.sail+Q(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(Nt(-3,this.vy*1.05)),this.y=0,this.vy=0));let a=n.run=Ke(this.v/.6)*(1-this.glide),l=Ke((this.v-1)/1.5),c=Nt(this.y>.02?.9:0,this.flap,l*.8);this.phase+=this.v*e/(this.hop?.55:.62*Nt(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+a*7+n.joy*5),s.flap+=e*(c>.3?23:10),s.sleep+=e*1.35;let d=this.phase*lt*2,h=this.sl;this.p.leg.forEach(I=>{var T;let R=d+(I.userData.side>0?lt:0);I.visible=h<.7,I.rotation.x=I.userData.base.x+(this.held?.5+Q(t*2.4+I.userData.side)*.12:-Q(R)*(.65+l*.35)*a),I.position.y=((T=I.userData).y??(T.y=I.position.y))+Nt(0,pt(R))*.1*a}),this.peck=kt(this.peck,this.want,this.chad?9:12,e),this.flapS=kt(this.flapS||0,Nt(c,n.joy*.5,r.wing),12,e),this.p.wing.forEach(I=>{let R=I.userData.side;I.rotation.z=I.userData.base.z+R*He(this.flapS*(.75+(r.wing&&!c?.12:.6)*Q(s.flap))+.05*Q(s.beat*.9),1.45+.28*Q(t*6),this.glide)}),this.p.tail.forEach(I=>{I.rotation.z=I.userData.base.z+Q(s.tail)*(.06+n.joy*.2)*(1-h)}),this.p.neck.forEach(I=>{I.rotation.x=I.userData.base.x+this.peck*1.45+l*.35+Q(d*2)*.12*a+Q(s.beat-.9)*.03+r.nod-this.sq.x*.5+h*(this.chad?.35:.5),I.rotation.y=r.yaw+h*(this.chad?0:1.1),I.rotation.z=r.roll*.7+h*.12}),this.blink-=e,this.blink<0&&(this.blink=Et()<.2?.32:j(1.8,5));let p=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(I=>{I.scale.y=kt(I.scale.y,p,24,e)});let m=1-a,g=(this.hop?An(Q(d/2))*.32*a:An(Q(d))*.05*a)+(An(Q(s.beat))*.13*n.joy+r.hop)*m*(1-h),b=this.p.neck.length?.35:1,_=this.p.neck.length?.45:this.hop?.4:.72,y=this.roll.step(e);if(this.up=kt(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*_-this.up*.42+l*.22-n.joy*.08+r.nod*.5+h*.06,r.yaw*.5*b,(this.hop?0:Q(d)*this.waddle*a)+Q(t*5)*this.shake*.05+Q(s.beat)*n.joy*.09*m+r.roll*b+y-this.glide*.16*Q(t*1.7)),this.tilt.position.y=this.hip+g-this.peck*(this.p.neck.length?.03:.06)-h*(this.p.leg.length?.27:0),this.seated){this.wob=kt(this.wob,this.joy*.45,1.3,e),n.wob=kt(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let I=this.startled&&!this.held?1-.5*bs(t*.28%1,.3):h*.32;this.duck=kt(this.duck,I,6,e);let R=(.04+n.wob*.2)*(1-h*.7);this.tilt.rotation.set(Q(s.rock*.8+1)*R*.45+this.peck*.2-this.up*.12,0,Q(s.rock)*R+y),this.p.sit.forEach(T=>{var w;T.position.y=((w=T.userData).y??(w.y=T.position.y))-this.duck*.42+Q(s.beat)*.018+Nt(0,r.up)*1.2+r.hop*.8,T.rotation.set(this.peck*.95-this.up*.2+r.nod+h*.12,(Q(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-h),Q(s.rock-.8)*R*.8+r.roll+y*.6+h*.13)})}let S=this.sq.step(e,this.crouch?-.17:0)+Q(s.beat)*(.016+n.joy*.03)*(1-h)+Q(s.sleep)*.045*h+r.up-n.scare*.05;this.body.scale.set(1-S*.55,1+S,1-S*.55),this.perch=kt(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},$v=[16237469,15973783,15902601],Rh=4862246,Ad={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function jv(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new ks(i);return t.colorSpace=kn,t.wrapS=t.wrapT=po,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new En({map:r,roughness:.9})}}var Qa=.27,Pp=.26,Lp=.33,Rd=.33,el=.72,Cd=Ce(.25,.5,0),Dp=Ce(0,-1,0),an=Ce(),On=Ce(),Id=Ce(),Ch=Ce();function Pd(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;an.copy(t).sub(e);let c=Ke(an.length(),.06,s+r-.002);an.normalize();let d=Ke((s*s+c*c-r*r)/(2*s*c),-1,1);On.copy(n).addScaledVector(an,-n.dot(an)).normalize(),Ch.copy(e).addScaledVector(an,s*d).addScaledVector(On,s*Fr(1-d*d)),Id.copy(e).addScaledVector(an,c),o.position.copy(e),o.quaternion.setFromUnitVectors(Dp,On.copy(Ch).sub(e).normalize()),a.position.copy(Ch),a.quaternion.setFromUnitVectors(Dp,On.copy(Id).sub(Ch).normalize()),l.position.copy(Id)}var Fd=class{constructor(e){this.stage=e;let t=e===1,n=e===3,s=.011,r=$v[e-1];this.root=Qe(),this.fall=Qe(),this.root.add(this.fall),this.torso=Qe(),this.head=Qe(),this.fall.add(this.torso);let o=jv(),a=14207398,l=4682655,c=t?l:4541274,d=(N,H)=>t?o(N,H):null,h=(N,H,W)=>{let $=Ge(N,a,{jitter:.008});if(t){let X=new Ct(N.index?N.toNonIndexed():N,d(H,W));return X.geometry.computeVertexNormals(),X.castShadow=X.receiveShadow=!0,X.userData.keep=!0,X}return $},p=(N,H,W,$)=>P(Ge(new ot(N,H,W,9),$,{jitter:.008}),0,-W/2,0),m=Qe();m.add(h(new gi([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([N,H])=>new Me(N,H)),14).scale(1,1,.86),6,3)),m.add(P(Ge(new ot(.09,.1,.14,9),r,{jitter:0}),0,.64,0));let g=(N,H,W,$,X,ie,K)=>{for(let ee=0;ee<ie;ee++){let Te=X*2/ie,Ve=Ge(new ot(N,H,W,1,1,!0,-X+ee*Te,Te).scale(1,1,.9),K(ee),{jitter:0,extra:{side:tn}});m.add(P(Ve,0,$,0))}};if(t){g(.25,.25,.2,.09,lt,14,()=>l),g(.268,.25,.26,.31,.78,5,()=>l),m.add(P(Ne(.17,.12,.025,3827354),0,.33,.24,.05),P(Ne(.17,.02,.03,15978374),0,.385,.245,.05));for(let N of[-.14,.14])m.add(wt([N,.42,.215],[N*1.05,.6,.06],.028,3827354),wt([N*1.05,.6,.06],[N*.7,.2,-.215],.028,3827354),P(hn(.026,16764757),N,.42,.24))}else{g(.226,.23,.12,.02,lt,12,()=>c);let N=16644851,H=15656922;g(.268,.258,.32,.32,.72,5,()=>N);for(let W of[-1,1])m.add(wt([W*.16,.47,.2],[W*.09,.64,.02],.016,H),wt([W*.2,.17,.155],[W*.05,.17,-.215],.016,H),P(ye(.09,.04,.025,N,{detail:1}),W*.08,.17,-.235,0,0,W*.5));n&&m.add(P($s(.085,15221039),0,.34,.235,.04)),this.skirt=Vi("skirt",0,.17,0);for(let W=0;W<6;W++){let $=.31666666666666665;this.skirt.add(P(Ge(new ot(.262,n?.36:.33,.44,1,2,!0,-.95+W*$,$).scale(1,1,.92),W%2?H:N,{jitter:0,extra:{side:tn}}),0,-.22,0))}this.skirt.add(P(Ne(.2,.11,.02,H),0,-.13,.275,-.12)),m.add(this.skirt)}this.chest=dn(m,{ink:s}),this.torso.add(m);let b=(N,H,W,$,X,ie)=>([$,X,ie].forEach(K=>{dn(K,{ink:s}),N.add(K)}),{a:H,b:W,up:$,lo:X,end:ie}),_=N=>{let H=Qe(),W=Qe(),$=Qe(),X=t?Qa:Qa*.62;H.add(P(h(new ot(.088,t?.08:.092,X,9),3,1.4),0,-X/2,0),P(h(new mn(.094,1),2,1),0,0,0)),t?H.add(P(Ge(new ot(.088,.088,.06,9),14854264,{jitter:0}),0,-Qa+.02,0)):H.add(p(.062,.056,Qa,r)),W.add(hn(.058,r,.8),p(.056,.045,Pp,r)),$.add(P(ye(.062,.068,.056,r,{detail:2,jitter:.004}),0,-.02,0));for(let ie=0;ie<4;ie++)$.add(P(ye(.018,.038,.02,r,{detail:1,jitter:0}),-.036+ie*.024,-.075,.018));return $.add(P(ye(.02,.036,.022,r,{detail:1,jitter:0}),N*-.058,-.03,.03,0,0,N*-.6)),b(this.torso,Qa,Pp,H,W,$)},y=()=>{let N=Qe(p(.115,.098,Lp,c)),H=Qe(hn(.098,c,.9),p(.098,.088,Rd-.05,c),P(Ge(new ot(.102,.105,.06,9),t?11127782:9143688,{jitter:.01}),0,-Rd+.08,0)),W=Qe();return t&&N.add(P(Ne(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),W.add(P(ye(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),P(Ne(.15,.03,.27,5122844),0,-.095,.05),P(Ge(new ot(.078,.085,.1,9),8013099),0,.02,0)),b(this.fall,Lp,Rd,N,H,W)};this.arms=[_(-1),_(1)],this.legs=[y(),y()],this.eyes=[],this.brows=[],this.makeHead(t,n,r,s),this.head.traverse(N=>{N.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let S=(N,H,W)=>{dn(W,{ink:.008}),W.visible=!1,this.arms[H].end.add(W),this.items[N]=W},I=Qe(Dr([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:tn}}),P(ye(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let N=0;N<12;N++)I.add(P(ye(.02,.02,.02,16768890,{detail:0}),(At(N,1,8)-.5)*.22,.185,(At(N,2,8)-.5)*.22));S("bowl",0,P(I,.05,-.07,.07));let R=Qe(Ge(new ot(.12,.14,.24,10),5223656),$n([0,-.06,.12],[0,.15,.36],.036,.026,5223656),P(Ge(new ot(.065,.03,.05,8),3839176),0,.17,.38,.85));R.add(P(Ge(new Hn(.1,.016,5,10,lt),3839176,{jitter:0}),0,.11,0,0,lt/2)),S("can",1,P(R,0,-.2,.02));let T=Qe();for(let N=0;N<6;N++)T.add(P(ye(.032,.032,.032,N%2?15963027:15235192,{detail:1}),Q(N*1.1)*.03,-.05-N*.042,.02));S("worm",1,T),S("spoon",1,P(Qe(wt([0,-.12,0],[0,.3,0],.018,11039039),P(ye(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),S("cup",1,P(Qe(Ge(new ot(.065,.055,.14,10),15227466,{jitter:.004}),P(Ge(new ot(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let w=Qe(P(Ne(.2,.28,.03,13124666),-.1,0,0,0,.3),P(Ne(.2,.28,.03,13124666),.1,0,0,0,-.3),P(Ne(.18,.25,.03,16775400),-.095,0,.018,0,.3),P(Ne(.18,.25,.03,16775400),.095,0,.018,0,-.3));w.add(P(ye(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),P(ye(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),P(ye(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),S("book",0,P(w,.12,.03,.05,-.35,lt));let f=Qe(wt([0,-.08,0],[0,.2,0],.022,3486268),P(Ge(new ot(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,lt/2),P(Ge(new ot(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,lt/2));S("pan",0,P(f,0,0,.02));let M=new Ri([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([N,H])=>new Me(N,H)));S("knife",1,P(Qe(wt([0,-.07,0],[0,.09,0],.022,3877434),P(Ge(new Bi(M,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),S("key",1,P(Qe(P(Ge(new Hn(.05,.015,5,12),ue.gold,{jitter:0}),0,-.13,0),wt([0,-.18,0],[0,-.32,0],.014,ue.gold),P(Ne(.05,.03,.014,ue.gold),.025,-.3,0)),0,0,.03));let F=Qe(wt([0,0,-.62],[0,0,.66],.078,7309898),wt([0,0,.6],[0,0,.72],.098,5136950),$n([0,0,-.58],[0,0,-.74],.08,.12,5136950),wt([0,0,.12],[0,0,.18],.084,15978374),P(Ne(.05,.17,.07,3817810),0,-.13,.1),P(Ne(.07,.11,.15,3817810),-.1,.08,.2),P(Ne(.075,.07,.02,6746367),-.1,.09,.29));dn(F,{ink:.008}),F.visible=!1,F.scale.setScalar(1.1),P(F,.16,.58,.12),this.torso.add(F),this.items.tube=F,this.aimUp=.6,this.kick=0;let D=12088122,L=Qe(P(Ge(new ot(.175,.175,.085,14),D,{jitter:0}),-.12,0,0,lt/2),P(Ge(new ot(.13,.13,.085,12),D,{jitter:0}),.09,0,0,lt/2),P(Ge(new ot(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,lt/2),P(Ge(new ot(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,lt/2),P(Ge(new ot(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,lt/2),P(Ne(.42,.042,.03,6043686),.38,0,.04),P(Ne(.12,.07,.03,D),.63,0,.03),P(Ne(.03,.09,.02,4860958),-.18,0,.05));dn(L,{ink:.008}),P(L,0,.24,.32,0,-.12,.33),L.visible=!1,this.torso.add(L),this.items.guitar=L;let O=Qe($n([0,0,-.08],[0,0,.72],.014,.009,8213046));dn(O,{ink:.005}),this.marsh=new Ct(new ot(.055,.055,.09,10).rotateX(lt/2),new En({color:16777215})),this.marsh.position.z=.71,O.add(this.marsh),P(O,.15,.2,.38,-.12),O.visible=!1,this.torso.add(O),this.items.stick=O,this.root.traverse(N=>{N.isMesh&&(N.frustumCulled=!1)}),Object.assign(this,{pos:Ce(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...Ad.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:el,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:Ce(-.34,0,.06),R:Ce(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=Qe(),a=Qe(),l=new mn(1,5),c=l.attributes.position;for(let f=0;f<c.count;f++){let M=c.getX(f),F=c.getY(f),D=c.getZ(f),L=F<0?1+F*.2:1;c.setXYZ(f,M*.272*L,.29+F*(F<0?.285:.3),D*.262*L)}let d=new Ct(l,new En({color:n}));l.computeVertexNormals();let h=new mn(1,5).attributes.position;for(let f=0;f<c.count;f++){let M=Ce(h.getX(f)/.272,h.getY(f)/.29,h.getZ(f)/.262).normalize();l.attributes.normal.setXYZ(f,M.x,M.y,M.z)}o.add(d),this.surface=(f,M)=>p(f,M);let p=(f,M)=>{let F=(M-.29)/(M<.29?.285:.3),D=F<0?1+F*.2:1;return Fr(Nt(.02,1-F*F-(f/(.272*D))**2))*.262*D};for(let f of[-1,1])o.add(P(ye(.04,.072,.052,n,{detail:2,jitter:.003}),f*.278,.28,0,0,0,f*-.15),P(ye(.02,.042,.02,14916216,{detail:1,jitter:0}),f*.292,.28,.025));o.add(P(ye(.285,.21,.275,Rh,{detail:2,jitter:.015}),0,.42,-.035),P(ye(.268,.25,.17,Rh,{detail:2,jitter:.015}),0,.31,-.13));let m=(f,M,F,D)=>{let L=_n(D,F,4,new it(Rh).offsetHSL(0,0,(At(F,D,M.x)-.4)*.06).getHex(),{jitter:.006});L.position.copy(M).addScaledVector(f,F*.3),L.quaternion.setFromUnitVectors(Ce(0,1,0),f),o.add(L)},g=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],b=t?.25:.75,_=t?.085:.08;g.forEach(([f,M,F,D,L],O)=>{for(let N=0;N<F;N++){let H=N/F*lt*2+O*.4;O===2&&pt(H)>.45||m(Ce(Q(H)+b+(At(N,O,1)-.5)*.7,L+(At(N,O,2)-.5)*.4,pt(H)+(At(N,O,3)-.5)*.5).normalize(),Ce(Q(H)*M,f,pt(H)*M-.03),D*(.8+At(N,O,4)*.5),_)}});for(let f=0;f<7;f++){let M=-.2+f*.066,F=f<3?-.5:.35;m(Ce(F+(At(f,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),Ce(M,.5,Fr(Nt(.01,.07-M*M))-.02),.15+At(f,6,2)*.05,e?.05:.062)}a.add(P(ye(.036,.042,.05,new it(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,p(0,.215)+.02));for(let f of[-.165,.165])a.add(P(ye(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),f,.17,p(f,.17)-.002,0,f*3));let y=.108,S=.29,I=p(y,S),R=2958119;for(let f of[-1,1]){let M=new Ct(new Hn(.098,.0115,8,26),new En({color:R}));a.add(P(M,f*y,S,I+.052,0,f*.12),wt([f*(y+.095),S+.02,I+.03],[f*.283,S+.03,.02],.0095,R,5))}if(a.add(wt([-.018,S+.02,I+.062],[.018,S+.02,I+.062],.0105,R,5)),e){let M=Qe(),F=Ge(new ot(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});M.add(F,P(Ge(new ot(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),P(ye(.2,.045,.2,15779685,{detail:1}),0,.21,0),P(Ge(new ot(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let D=0;D<22;D++){let L=D/22*lt*2;M.add(P(_n(.012,.09,3,16768916,{jitter:0}),Q(L)*.485,0,pt(L)*.485,lt/2,0,-L+(At(D,1,1)-.5)))}o.add(P(M,0,.475,-.03,-.13,0,.05));for(let D=0;D<9;D++){let L=lt*.62+D/8*lt*.76;m(Ce(Q(L)*.5,-.8,pt(L)*.4).normalize(),Ce(Q(L)*.25,.32,pt(L)*.24-.03),.13,.05)}}dn(o,{ink:s*.7}),dn(a),r.add(o,a),this.eyes=[-1,1].map(f=>{let M=P(Qe(),f*y,S,I-.012);M.rotation.y=f*.2,M.scale.z=.62;let F=hn(.079,t?16773356:16777215,.3);if(M.add(F),t)for(let H=0;H<7;H++){let W=H*.9+f,$=(X,ie)=>{let K=pt(ie)*X,ee=Q(ie)*X;return[K,ee,Fr(Nt(0,.0063-K*K-ee*ee))]};M.add(wt($(.074,W),$(.056,W+.12),.0028,14169644,4),wt($(.056,W+.12),$(.042,W-.05),.002,14169644,4))}let D=Qe(P(hn(.04,7028518,.3),0,0,0),P(hn(.029,1905174,.2),0,0,.022),P(new Ct(new xi(.0125,10,8),new bn({color:16777215})),.016,.02,.043));M.add(D);let L=new En({color:new it(n).offsetHSL(0,0,-.03),side:tn,roughness:.8}),O=new Ct(new xi(.0865,18,10,0,lt*2,0,lt/2),L),N=new Ct(O.geometry,L);return M.add(O,N),r.add(M),{e:M,pupil:D,lid:O,low:N}}),this.brows=[-1,1].map(f=>{let M=P(Qe(ye(.075,t?.024:.018,.02,Rh,{detail:2,jitter:.003})),f*.112,.42,p(.112,.4)+.045);return dn(M),r.add(M),M});let T=14,w=f=>{let M=new Sn;M.setAttribute("position",new Pn(new Float32Array((T+1)*2*3),3));let F=[];for(let L=0;L<T;L++)F.push(L*2,L*2+1,L*2+2,L*2+1,L*2+3,L*2+2);M.setIndex(F);let D=new Ct(M,new bn({color:f,side:tn}));return r.add(D),D};this.mouth={N:T,inside:w(5903894),tongue:w(14704730),teeth:w(16777215),lipT:w(8138792),lipB:w(8138792)}}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:c}=this.mouth,d=.118,h=(.108+Nt(0,e)*.02-t*.012)*n,p=(m,g,b,_,y,S)=>{let I=m.geometry.attributes.position;I.setXYZ(g*2,b,_,this.surface(b,_)+S),I.setXYZ(g*2+1,b,y,this.surface(b,y)+S),I.needsUpdate=!0};for(let m=0;m<=s;m++){let g=m/s*2-1,b=g*h,_=1-g*g,y=e*.042*(g*g-.5),S=d+y+t*.018*_,I=d+y-t*.12*Fr(Nt(0,_)),R=.0085*(1-g*g*.5);p(r,m,b,S,I,.007),p(o,m,b,He(S,I,.62+g*g*.3),I,t>.3?.009:-.05),p(a,m,b,S,He(S,I,Ke(t*1.2)*.3),t>.18?.0105:-.05),p(l,m,b,S+R,S-R,.012),p(c,m,b,I+R,I-R,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}world(e,t,n){return this.torso.localToWorld(Ce(e,t,n))}update(e,t){if(this.at+=e,this.goal){let T=this.goal.x-this.pos.x,w=this.goal.z-this.pos.z,f=un(T,w);f<.07?this.goal=null:(this.h=Es(this.h,Vn(T,w),7,e),this.v=kt(this.v,gn(this.goal.speed,f*4+.15),7,e))}this.goal||(this.v=kt(this.v,0,11,e)),this.pos.x+=Q(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=Ke(this.v/.5),r=Ke((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*lt*2,c=Q(l),d=Q(t*2)*.006,h={hip:el-.015+d,lean:.03+s*.04+r*.24,twist:c*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:Ce(-.33-s*.01,0+s*.06+r*.16,.07-c*(.17+r*.15)*s),R:Ce(.33+s*.01,0+s*.06+r*.16,.07+c*(.17+r*.15)*s),kneel:0,rate:11},p=()=>h.L.set(-.2,.2,.33),m=Q(t*3);switch(this.act){case"bowl":p();break;case"scatter":{p();let T=n%1.25/1.25;if(h.lean=.12,h.hx=-.05,T<.35)h.R.set(-.04,.36,.36);else{let w=ui((T-.35)/.35);h.R.set(He(-.04,.5,w),He(.42,.14,w),He(.42,.42,w)),h.twist=He(.25,-.35,w)}h.rate=14;break}case"pour":h.R.set(.22,.26,.46),h.L.set(-.3,.1,.2),h.lean=.2,h.roll=-.06,h.hx=.15;break;case"offer":h.hip=.52,h.kneel=.7,h.lean=.28,h.R.set(.1,.24,.5+m*.015),h.L.set(-.24,.02,.26);break;case"lift":{let T=1-ui(n/.9-.45);h.hip=He(el,.6,T),h.lean=.72*T,h.hx=-.25*T,h.L.set(-.2,.12,.36),h.R.set(.2,.1,.38);break}case"cuddle":{let T=n*.62%1,w=Ke(T/.7),f=T>.7?Q((T-.7)/.3*lt):0;h.L.set(.06,.03,.4),h.R.set(.22+f*.05,He(.62,.3,T>.7?1-(T-.7)/.3:w),.5+f*.05),h.roll=Q(n*1.3)*.05,h.hz=-.14+Q(n*1.3)*.05,h.hx=.2,h.lean=-.07;break}case"strum":{let T=n*7;h.sit=1,h.lean=.05,h.L.set(-.12+Q(T)*.02,.2+Q(T)*.075,.43),h.R.set(.4-Ld(n/1.7)%3*.05,.42-Ld(n/1.7)%3*.02,.35),h.roll=Q(n*1.75)*.05,h.hz=Q(n*1.75)*.13,h.hx=.08;break}case"roast":h.sit=1,h.lean=.12,h.R.set(.15,.2,.36),h.L.set(-.22,.08,.3),h.roll=m*.012,h.hx=.1;break;case"munch":{let T=Ke(n/.6);h.sit=1,h.R.set(He(.2,.05,T),He(.3,.7,T)+Nt(0,Q(n*5))*.015,.33),h.L.set(-.24,.06,.28),h.hz=m*.04,h.lean=0;break}case"toss":{let T=ui((n-.45)/.25);h.sit=1,h.R.set(He(.42,.3,T),He(.6,.5,T),He(-.05,.48,T)),h.L.set(-.24,.06,.28),h.lean=.12*T,h.rate=16;break}case"yawn":{let T=bs(n/2.4,.3);h.L.set(-.34-T*.12,He(.05,.98,T),.06),h.R.set(He(.33,.1,T),He(.05,.62,T),He(.08,.34,T)),h.lean=-.1*T,h.hx=-.22*T,h.hz=.08*T,h.rate=7;break}case"wave":h.R.set(.44+Q(n*9)*.08,.92,.12),h.hz=.1;break;case"rub":h.L.set(-.06+pt(n*4)*.07,.14+Q(n*4)*.05,.29),h.R.set(.35,.06,.15),h.lean=.13,h.hx=.25,h.roll=m*.02;break;case"drink":{let T=ui(n/.7)*(n>2.6?1-ui((n-2.6)/.6):1);h.R.set(He(.3,.05,T),He(.18,.72,T),He(.3,.33,T)),h.hx=-.28*T,h.lean=-.05*T;break}case"read":{h.L.set(-.12,.36,.36),h.R.set(.16,.34,.34);let T=Q(n*1.3)>.1;h.hx=T?.02:.32,this.face=T?"sly":"drool";break}case"hide":h.L.set(-.16,.14,-.26),h.R.set(.18,.16,-.24),h.lean=-.06,h.hy=.5,h.hx=-.15,h.roll=Q(n*3)*.04;break;case"stir":h.R.set(.3,.36+Q(n*3)*.02,.3),h.L.set(-.02+pt(n*4)*.05,.14+Q(n*4)*.04,.28),h.hz=m*.05;break;case"chase":h.L.set(-.46,.8+c*.05,-.08),h.R.set(.46,.3-c*.06,.36),h.lean=.3,h.hx=-.22;break;case"sneak":h.hip=.6+An(c)*.03,h.L.set(-.42,.66,-.02),h.R.set(.3,.26,.42),h.lean=.4,h.hx=-.3,h.roll=c*.08;break;case"shout":h.L.set(-.44,.88+Q(n*16)*.05,.1),h.R.set(.46,.66+Q(n*16+1)*.05,.24),h.lean=.12,h.hx=-.1+Q(n*20)*.02;break;case"aim":{let T=this.aimUp,w=this.kick*.09;h.lean=-.04-this.kick*.12,h.twist=0,h.R.set(.14,.42,.24-w),h.L.set(.08,.47+Q(T)*.27,.22+pt(T)*.27-w),h.hz=.16,h.rate=16;break}case"stoop":h.hip=.46,h.kneel=.8,h.lean=.55,h.R.set(.24,-.12,.36),h.L.set(-.24,.05,.28),h.rate=14;break;case"cheer":{let T=n*9;h.hip=el-.04-An(Q(T))*.05,h.lean=-.08,h.R.set(.16,.66+Q(T)*.04,.24),h.L.set(-.42,.95+Q(T)*.07,.06),h.hx=-.12,h.roll=Q(T/2)*.05,h.rate=13;break}case"gaze":h.L.set(-.3,.02,.08),h.R.set(.13,.86,.3),h.lean=-.1,h.hx=-.12;break;case"down":h.L.set(-.46,.7,.16),h.R.set(.46,.66,.18),h.hx=-.5+Q(n*3)*.06;break;case"dance":{let T=n*5.2;h.hip=el-.05-An(Q(T))*.05,h.roll=Q(T)*.14,h.twist=Q(T/2)*.35,h.L.set(-.4,.62+Q(T)*.25,.16),h.R.set(.4,.62-Q(T)*.25,.16),h.hz=-Q(T)*.16;break}case"key":h.R.set(.32+Q(n*6)*.03,.62,.32),h.L.set(-.3,.12,.14),h.hz=.12,h.roll=m*.03;break;default:h.hz=Q(t*.7)*.03,this.items.spoon.visible&&(h.R.set(.35,.06,.15),h.L.set(-.05,.13,.29)),this.items.pan.visible&&(h.L.set(-.36,.3,.26),h.R.set(.36,.24,.3))}let g=this.cur,b=h.rate;h.sit&&(h.hip=.37+d);for(let T of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])g[T]=kt(g[T],h[T],b,e);if(g.L.lerp(h.L,1-Math.exp(-b*e)),g.R.lerp(h.R,1-Math.exp(-b*e)),this.look){an.copy(this.look);let T=an.x-this.pos.x,w=an.z-this.pos.z,f=Vn(Q(Vn(T,w)-this.h),pt(Vn(T,w)-this.h)),M=Vn(1.4-an.y,Nt(.35,un(T,w)));g.gx=kt(g.gx,Ke(f,-1.2,1.2),6,e),g.gz=kt(g.gz,Ke(M,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else g.gx=kt(g.gx,Q(t*.43)*.35,2,e),g.gz=kt(g.gz,.05,2,e);let _=An(pt(l))*(.02+r*.05)*s;this.torso.position.set(0,g.hip-.02+_-s*.015,0),this.torso.rotation.set(g.lean,g.twist,g.roll),this.head.rotation.set(g.hx-g.lean*.7+g.gz*.4,g.hy+g.gx*.5-g.twist-Ke(Vn(Q(this.h),pt(this.h)),-1,1)*.32,g.hz-g.roll*.5),Pd(this.arms[0],an.clone().copy(Cd).setX(-Cd.x),g.L,Ce(-.75,-.6,-.5)),Pd(this.arms[1],Cd,g.R,Ce(.75,-.6,-.5)),this.arms.forEach((T,w)=>{let f=this.act==="pour"?.75:0;T.end.rotation.set(-g.lean+(w?f:0)+(this.act==="drink"&&w?-g.hx*-3.2:0),w?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?w?-.25:.35:0)}),this.kick=kt(this.kick,0,7,e),this.items.tube.rotation.x=this.act==="cheer"?-1.15+Q(this.at*9)*.12:-this.aimUp-this.kick*.2,this.items.tube.position.z=.12-this.kick*.1,this.legs.forEach((T,w)=>{let f=w?1:-1,M=((this.phase+(w?.5:0))%1+1)%1,F=He(.6,.38,r),D,L=0,O=0;if(M<F)D=He(o,-o,M/F);else{let H=(M-F)/(1-F);D=He(-o,o,ui(H)),L=Q(H*lt)*(.09+r*.2+(a?.12:0)),O=Q(H*lt)*(.5+r*.7)*(H<.6?1:.2)}D*=s,L*=s,g.kneel>.02&&(D=He(D,w?.2:-.3,g.kneel),L=He(L,w?0:.03,g.kneel),O=w?O:He(O,1.2,g.kneel)),this.act==="dance"&&(L=Nt(0,Q(n*5.2+(w?lt:0)))*.12),g.sit>.02&&(D=He(D,.4,g.sit),L=He(L,0,g.sit));let N=Ce(f*.115,g.hip-.02+_,0);Pd(T,N,Ce(f*(.13+(this.act==="dance"?.05:0)),.12+L,D),Ce(f*(.12+g.sit*.2),g.sit*1.2,1)),T.end.rotation.x=O}),this.torso.position.y+=0,this.skirt&&(this.skirt.rotation.x=kt(this.skirt.rotation.x,-g.lean*.7-s*.12-r*.2+Q(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let y=Ad[this.face]||Ad.smile;this.talk=Nt(0,this.talk-e),this.f=this.f.map((T,w)=>kt(T,y[w],9,e)),this.blink-=e,this.blink<0&&(this.blink=j(2,5));let S=this.blink<.14&&this.face!=="rage"?1:Ke(this.f[2]+Q(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:T,lid:w,low:f},M)=>{let F=this.face==="rage"?Q(t*31+M)*.003:0,D=this.face==="dizzy";T.position.set(Ke(g.gx*.045+(M?-.006:.006),-.034,.034)+F+(D?pt(t*9+M*2)*.025:0),Ke(-g.gz*.035,-.028,.028)+(D?Q(t*9+M*2)*.025:0),.081-.037*this.f[5]),T.scale.setScalar(this.f[5]),w.rotation.x=He(-.75,1.15,S),f.rotation.x=lt+He(.9,.35,Nt(0,S))+(this.f[3]>.5?-.22:0),w.visible=S>-.1}),this.brows.forEach((T,w)=>{let f=w?1:-1;T.position.y=.412+this.f[0],T.position.x=f*(.112-Nt(0,this.f[1])*.014),T.rotation.z=f*this.f[1]*.75,T.rotation.y=f*.3}),this.lid=S;let I=this.talk?An(Q(t*13))*.45:0,R=this.face==="rage"?Q(t*17)*.08:0;this.open=Ke(Nt(this.f[4]+R,I),0,1.1),this.setMouth(this.f[3],this.open,this.act==="drink"?.55:1)}},Od=class{constructor(e,t){this.k={};let n=new Ri;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={grain:new mn(.028,0),drop:new mn(.024,0).scale(1,1.7,1),dust:new mn(.1,1),feather:new mn(.06,0).scale(.45,1.3,.14),heart:new Bi(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:$s(.075,16777215).geometry,fly:new mn(.022,0),snow:new mn(.07,0),leaf:new mn(.06,0).scale(1,.25,.6),spark:new mn(.018,0),marsh:new mn(.05,1),note:$a([new xi(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new pi(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new pi(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:$a([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new pi(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let c=new ys(s[r],new(l?bn:En)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&rs(c.material),c.frustumCulled=!1,c.count=0,c.castShadow=r==="grain",e.add(c),this.k[r]={m:c,n:o,list:[]}}this.o=new Bn}add(e,t,n,s,r,o,a,l,c={}){let d=this.k[e];d.list.length>=d.n&&d.list.shift(),d.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:j(-5,5),r:j(0,6),...c})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?Q(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=gn(1,s.age*7)*gn(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*Nt(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?Q(s.r)*.4:s.r*.7,s.flat?Q(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},Np={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},Up=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],zd={am:[Np,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...Up],pm:[{...Np,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...Up]};for(let i of new Set([...zd.am,...zd.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new it(i[e]);var Kv={hungry:[new it(16761994),.14],evil:[new it(13123676),.26]},tl={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2};function Qv(i){let e=new ii(4,4,{type:vi,samples:4,depthTexture:new ki(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new Me},sunP:{value:new Me(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new it(16756810)}},n=new Ct(new Ci(2,2),new yi({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new Mo,r=new br;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function Cb(i,e){let t=document.createElement("canvas"),n=null,s=new bh({canvas:t,antialias:!0,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=kn,s.toneMapping=Oa,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=Er;let r=new Mo,o=new Xn(27,1.6,.5,90);r.fog=new ya(13626101,13,46);let a=()=>({value:new it}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:Ce(.1,.05,-1)},moonAt:{value:Ce(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},dusk:{value:0},pulse:{value:1}},c=new Ct(new xi(70,32,20),new yi({side:Gn,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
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
}`}));r.add(c);let d=new Na,h=new Co,p=new Ws(16756832,0,7,1.6);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=3,h.shadow.bias=-4e-4,h.shadow.normalBias=.022,Object.assign(h.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let m=new Co(16770764,.95);m.position.set(.6,2.4,9),r.add(m);let g=new Ws(16757854,0,6.5,1.5);P(g,-2.1,1.35,-2.2);let b=new Ct(new mn(.1,1),new bn({color:16767370})),_=dn(P(Qe(P(_n(.16,.13,6,4866120),0,.17,0),P(Ne(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));P(b,-2.1,1.1,-2.55);let y=new Ct(new Ci(.4,.4),rs(new bn({color:16765040,opacity:0})));{let u=Ce(0,2.45,1.405).applyAxisAngle(Ce(0,1,0),.5);P(y,-4.7+u.x,u.y,-4.3+u.z,0,.5)}let S=(()=>{let u=Object.assign(document.createElement("canvas"),{width:64,height:64}),v=u.getContext("2d"),G=v.createRadialGradient(32,32,1,32,32,32);return G.addColorStop(0,"rgba(255,255,255,0.75)"),G.addColorStop(.35,"rgba(255,255,255,0.28)"),G.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=G,v.fillRect(0,0,64,64),new ks(u)})(),I=(u,v,G,k,z,B=16755018)=>{let oe=P(new Ct(new Ci(k,k),rs(new bn({map:S,color:B,opacity:0,fog:!1,toneMapped:!1}))),u,v,G);return oe.userData.k=z,oe.renderOrder=3,r.add(oe),oe},R=[I(y.position.x+.05,y.position.y,y.position.z+.1,1.7,.8),I(-2.1,1.12,-2.45,1.2,.8)],T=I(Ln.x,.4,Ln.z+.05,2.4,.6,16747061),w=new Ws(16766632,0,3.4,1.1);r.add(g,b,_,y,w),P(p,-3.9,1.6,-2.2),r.add(d,h,p);let f=Xv();r.add(f.root);let M=new Od(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["note",12,16769162,!0]]),F=Vi("egg",0,0,0),D=wp();D.children.slice(0,2).forEach(u=>F.add(u)),D.add(F),dn(D,{ink:.02}),D.scale.setScalar(.52),P(D,2.75,0,1.2),r.add(D);let L=Qe();for(let u=0;u<4;u++){let v=bp();v.children.slice(-3).forEach((k,z)=>{(z===0||u)&&k.removeFromParent()}),v.position.set(0,0,0);let G=Qe(P(v,0,0,.62));v.scale.x=.94,G.rotation.y=u*lt/2,L.add(G)}L.add(P(Ne(2.7,.12,2.7,11039039),0,2.74,0),P(Ge(new Hn(.2,.05,6,12),ue.gold,{jitter:0}),0,2.95,0)),dn(L,{ink:.02}),L.scale.set(.52,.5,.52),L.visible=!1,r.add(L);let O=(u,v,G,k)=>{let z=new ys(u,rs(new bn({color:v,opacity:k})),G);return z.frustumCulled=!1,z.count=0,r.add(z),{m:z,n:G,p:Array.from({length:G},()=>({x:j(-8,8),y:j(0,7),z:j(-6,4.5),k:j(.75,1.25)}))}},N=O(new pi(.013,.42,.013),13624567,460,.7),H=O(new mn(.035,0),16777215,300,.95),W=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([u,v,G],k)=>{let z=new Eo(1,9).rotateX(-lt/2),B=z.attributes.position;for(let fe=1;fe<B.count;fe++){let Oe=fe===B.count-1?1:.75+At(fe,k,1)*.4;B.setX(fe,B.getX(fe)*Oe),B.setZ(fe,B.getZ(fe)*Oe*.55)}B.setXYZ(B.count-1,B.getX(1),0,B.getZ(1));let oe=new Ct(z,rs(new En({color:8828120,roughness:.15,opacity:.6})));return oe.receiveShadow=!0,oe.userData.s=G,oe.visible=!1,r.add(P(oe,u,.012,v)),oe}),$=0,X=0,ie=4,K=new Bn,ee={...tl};function Te({m:u,n:v,p:G},k,z,B,oe,fe){if(u.count=Math.round(v*k),!!u.count){for(let Oe=0;Oe<u.count;Oe++){let Pe=G[Oe];Pe.y-=z*Pe.k*oe,Pe.x+=B*oe*Pe.k+(fe?0:Q(ae*1.3+Oe)*.3*oe),Pe.y<0&&(fe&&Oe%9===0&&Pe.z>-2&&M.add("drop",Pe.x,.04,Pe.z,j(-.4,.4),j(.5,1),j(-.2,.2),.3,{size:.6}),Pe.y+=7,Pe.x=j(-8,8),Pe.z=j(-6,4.5)),K.position.set(Pe.x,Pe.y,Pe.z),K.rotation.z=fe?B/z:0,K.updateMatrix(),u.setMatrixAt(Oe,K.matrix)}u.instanceMatrix.needsUpdate=!0}}function Ve(u){let v=de.sky||tl,G=Is?1-Math.exp(-.9*u):1;for(let k of["cloud","rain","snow","fog","wind"])ee[k]=He(ee[k],v[k],G);Te(N,ee.rain<.03?0:.2+ee.rain*.8,9,-1-ee.wind*4,u,!0),Te(H,ee.snow<.03?0:.3+ee.snow*.7,.9,-.2-ee.wind,u,!1),$=He($,ee.rain>.1?1:0,Is?1-Math.exp(-.25*u):1),W.forEach(k=>{k.visible=$>.05,k.scale.setScalar(k.userData.s*(.5+$*.5)),k.material.opacity=.6*$}),X=Nt(0,X-u*3.2),v.storm&&(ie-=u)<0&&(ie=X>0||Et()<.7?j(5,14):.22,X<.05&&Re("thunder",.8),X=1)}let de={hour:12,awake:[],sky:null,hat:"",outfit:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},E=null,x=null,ae=0,st=null,De=0,nt=0,Vt=0,ct=0,Mt=0,bt=0,pe=(u,v)=>({}),xe=[new Ks(Ud(16775920,15852752,.47),pe("hen",.95)),new Ks(qv(),pe("roo",1.05)),new Ks(Ud(16775920,15852752,.44),pe("hen",.95)),new Ks(Ip(),pe("chk",.5)),new Ks(Ip(),pe("chk",.5))];xe.forEach((u,v)=>{u.pos.set([-2.6,1.7,.5,2.2,2][v],0,[1.1,-.6,-.9,-.2,.1][v]),u.h=j(-1,1),u.home=u.pos.clone(),r.add(u.root)});let Ie=()=>[E,...xe],Le=Ce(.45,0,.45),Ae=Ce(1.6,0,.05),dt=dn(Sp(),{ink:.02});dt.scale.setScalar(.57),dt.position.copy(Ae),dt.visible=!1,r.add(dt);let rt=()=>dt.visible&&!de.caught;function Ut(u){let v=E,G=Yv.includes(de.outfit)&&(de.outfit!=="diamond"||u>=ws.indexOf("big"))?de.outfit:"",k=ws[u]==="big"&&de.hat&&!G?de.hat:ws[u]||ws[0];E=new Ks(Jv(u,de.hat,G),{hop:!1,...pe(k,0)}),E.chad=!0,dt.visible=ws[u]==="puff",E.flies=u>=ws.indexOf("flyer"),v?(E.pos.copy(v.pos),E.h=v.h,v.root.removeFromParent(),mt(v.pos,12,"star")):(E.pos.set(.75,0,.55),E.h=-.1),v&&v.asleep&&(E.asleep=!0,E.sl=1),E.seated&&(E.pos.copy(Le),E.h=.25),r.add(E.root)}function Ht(u){let v=x;x=new Fd(u),x.home=!!(v&&v.home),J&&v&&(J.hit=J.alert),v?(x.pos.copy(v.pos),x.h=v.h,v.root.removeFromParent(),x.home||mt(Ce(v.pos.x,.8,v.pos.z),22,"dust",1.8)):x.pos.set(-4.4,0,.1),r.add(x.root)}let mt=(u,v,G="dust",k=1)=>{for(let z=0;z<v;z++){let B=j(0,6.3),oe=j(.4,1.3);M.add(G,u.x+Q(B)*.15,(u.y||0)+j(.1,.4),u.z+pt(B)*.15,Q(B)*oe,j(.4,1.5),pt(B)*oe,j(.5,.9),{g:G==="dust"?-.2:4,drag:2.5,size:k,grow:G==="dust"?1.6:0})}},Z=(u,v)=>M.add("heart",u.x+j(-.3,.3),v,u.z+.25,j(-.12,.12),j(.45,.7),0,1.7,{g:0,flat:!0,size:j(.7,1.15),sway:.25}),$t=(u,v)=>{for(let G=0;G<v;G++)M.add("feather",u.pos.x+j(-.15,.15),j(.3,.7),u.pos.z,j(-.8,.8),j(.8,1.9),j(-.5,.5),j(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},Re=(u,v)=>{e.sound&&e.sound(u,v)},tt=(...u)=>{let v=ae+9;return()=>ae>v||u.every(G=>!G.busy)},_e=(u,v,G)=>{u.faceH=Vn(v-u.pos.x,G-u.pos.z)},nn=(u,v=0)=>{u.faceH=v};function*ft(){x.hold(),x.do("idle",x.stage===1?"smile":x.stage===2?"bored":"sneak"),yield j(.6,1.4)}function*yt(u,v){let G=E.pos.clone();E.goal=null,E.tub="hop",E.jump(3.5,!0);for(let k=0;k<1;k+=ge/.72)E.pos.lerpVectors(G,u,ui(k)),v&&k>.55&&(E.tub="in"),yield 0;E.pos.copy(u),E.tub=v?"in":!1}function*U(){x.go(-.7,.4,.7),E.go(Ae.x-.68,Ae.z+.4,.7),yield tt(E),_e(E,Ae.x,Ae.z),yield .5,yield*yt(Ae,!0),nn(E,-.15),mt(Ce(Ae.x,.6,Ae.z),5,"star"),E.wob=1,yield 1,_e(x,Ae.x,Ae.z),x.look=Ce(Ae.x,.7,Ae.z),x.stage===1&&x.do("wave","smile"),E.doze=1,yield 4.5,yield 1.5,E.doze=0,E.startled=1,E.jump(1.7),yield .9,E.startled=0,E.joy=1,yield 1.1,E.joy=0,x.look=null,yield*yt(Ce(Ae.x-.8,0,.75),!1)}let A=function*(u){x.hold(),x.do("idle","smile"),x.go(ri.x+.05,ri.z+.36,.8),yield tt(x),x.goal=null,x.faceH=u,x.look=null,x.do("roast");let v=x.pos.clone();for(let G=0;G<1;G+=ge/.45)x.pos.x=He(v.x,ri.x,G),x.pos.z=He(v.z,ri.z,G),x.seat=!0,yield 0},te=function*(){x.hold(),x.do("idle","smile");let u=x.pos.clone();for(let v=0;v<1;v+=ge/.4)x.pos.z=He(u.z,ri.z+.36,v),yield 0;x.seat=!1},ve=()=>{E.seated||E.go(-1.25,1.05,.7),xe.forEach((u,v)=>{u.eat=null,u.think=ae+14,!u.busy&&v!==1&&u.go([-1.55,0,-.95,-1.65,-1.05][v],[.35,0,.6,1.35,1.45][v],.6)})};function*me(){yield*A(.3),x.hold("guitar"),x.do("strum","smile"),ve(),yield .8;for(let u=0;u<3;u++){Re("strum",.8),u===1&&(x.face="love",E.joy=1,E.seated||nn(E,0));for(let v=0;v<8;v++){let G=x.world(.1,.5,.4);if(M.add("note",G.x+j(-.1,.4),G.y,G.z,j(.05,.3),j(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:j(.8,1.2)}),u){let k=qn(xe);Et()<.4&&!k.busy&&k.jump(1.3)}yield .6}}E.joy=0,x.face="laugh",yield .8,yield*te()}function*Ue(u=!0){let v=new it(16777215),G=new it(14259786);yield*A(Vn(Ln.x-ri.x,Ln.z-ri.z)-.05),x.marsh.visible=!0,x.marsh.material.color.copy(v),x.hold("stick"),x.do("roast",u?"care":"drool"),ve(),x.look=Ce(Ln.x,.6,Ln.z);for(let z=0;z<1;z+=ge/6)x.marsh.material.color.lerpColors(v,G,z),x.items.stick.rotation.z+=ge*1.2,Et()<ge*3&&Oh(1),yield 0;if(x.hold(),x.look=null,x.faceH=.35,x.do("munch","laugh"),x.talk=1.8,yield 2.2,!u){x.do("munch","drool"),x.talk=2,yield 2.4,yield*te();return}for(let z=0;z<2;z++){let B=z?xe[2]:E,oe=B.pos.x+(B.seated?-.3:-.28),fe=B.pos.z+.3;_e(x,B.pos.x,B.pos.z),x.look=Ce(B.pos.x,.4,B.pos.z),x.do("toss","smile"),yield .6;let Oe=x.world(.3,.5,.48),Pe=.75,Ee={landed:!1};M.add("marsh",Oe.x,Oe.y,Oe.z,(oe-Oe.x)/Pe,(4.5*Pe*Pe-Oe.y)/Pe,(fe-Oe.z)/Pe,5,Ee);let ut=M.k.marsh.list.at(-1);yield Pe,Re("plop",.2),z?xe.forEach(Rt=>{Rt.eat={x:oe+j(-.2,.2),z:fe+j(-.1,.2),until:ae+2.6}}):B.eat={x:oe,z:fe,until:ae+1.9},x.do("roast","laugh"),yield 1.7,ut.gone=!0,mt(Ce(oe,.05,fe),4,"star",.7),z||(E.joy=1,E.jump(1.9),Jo(E),Z(E.pos,E.height+.2)),yield 1.3,E.joy=0}x.look=null,x.faceH=.35,x.do("munch","love"),x.talk=1.2,yield 1.8,yield*te()}let ze={nap:U,guitar:me,roast:Ue,*feed(){let u=Ke(E.pos.x-1.25,-1.7,.6);x.hold("bowl"),x.do("bowl","smile"),x.go(u,.35,.85),E.go(u+1.25,.85,.5),yield tt(x,E),x.faceH=.6,x.look=Ce(u+1.1,0,.9),yield .35,x.do("scatter","laugh"),Re("cluck",.7);for(let v=0;v<4;v++){yield .62;let G=x.world(.45,.2,.42);for(let k=0;k<16;k++)M.add("grain",G.x,G.y,G.z,j(.25,1.25),j(.2,1.1),j(-.1,.75),j(9,14),{size:j(.8,1.4),feed:!0});v===0&&[E,...xe].forEach((k,z)=>{k.eat={x:u+j(.75,1.6),z:j(.55,1.35),until:ae+8.5-z*.3},E.seated&&z&&(k.eat={x:z%2?j(-.45,-.15):j(1.1,1.5),z:j(.6,1.4),until:k.eat.until})}),yield .63}x.do("bowl","care"),yield 3,Vt=.25,yield 2.2,Vt=0},*water(){x.hold(),x.do("idle","smile"),x.go(-2.35,-1.05,.95),yield tt(x),_e(x,-2.9,-1.35),x.do("stoop","smile"),Re("plop",.4),yield .8,x.hold("can"),x.do("idle","smile"),x.go(.45,-1,.85),yield tt(x),x.faceH=1.75,x.look=Ce(1.45,.2,-1.35),x.do("pour","care"),xe.slice(0,3).forEach((u,v)=>{u.eat={x:1.05+v*.4,z:-.85,until:ae+7}});for(let u=0;u<34;u++){let v=x.world(.22,.3,.86);M.add("drop",v.x+j(-.03,.03),v.y,v.z,Q(x.h)*.3,0,pt(x.h)*.3,1.2,{splash:!0}),yield .07}x.do("idle","smile"),yield 1.2},*worm(){x.hold("worm"),x.do("idle","smile"),E.go(.7,.8,.6),x.go(-.2,.38,.85),yield tt(x,E),_e(x,E.pos.x,E.pos.z),_e(E,x.pos.x,x.pos.z),x.look=Ce(E.pos.x,.5,E.pos.z),x.do("offer","wow"),yield 1.3,E.jump(2.4),yield .28,x.hold(),x.face="laugh",E.joy=1,mt(Ce(E.pos.x,.5,E.pos.z),6,"star"),yield 1.7,E.joy=0},*cuddle(u=E){x.hold(),x.do("idle","wow"),x.look=null,u.eat=null,u.want=0,u.seated||u.go(Ke(u.pos.x,-1.2,1),Ke(u.pos.z,.3,.9),.6),yield .15,x.go((u.goal?u.goal.x:u.pos.x)-.6,(u.goal?u.goal.z:u.pos.z)-.02,1),yield tt(x,u),_e(x,u.pos.x,u.pos.z),x.do("lift","care"),u.jump(1.4),yield .35,Pt=u,u.held=!0,u.lift=0,yield .6,x.faceH=.12,x.do("cuddle","love"),Vt=1,u.joy=1,Re(u.chad?"coo":xe.indexOf(u)>2?"peep":"coo",.8),yield .7;for(let v=0;v<12;v++)Z(x.pos,1.75),v===4&&(x.face="laugh"),v===6&&(x.face="love"),yield .6;if(u.seated){_e(x,Le.x,Le.z),x.do("lift","smile"),Vt=0,yield .3,u.lower=!0,yield .6,Or(),u.joy=0,u.wob=1,x.do("wave","laugh"),yield 1.6;return}x.do("lift","smile"),x.at=0,Vt=0,yield .5,Or(),u.pos.set(x.pos.x+.3,0,x.pos.z+.42),u.y=.45,u.h=.6,u.joy=0,x.do("wave","laugh"),u.go(u.pos.x+.9,.7,.9),u.think=ae+3,yield 1.6},*stand(){x.hold(),x.do("idle","smile"),zn=!0;for(let u=0,v=2+Ld(Et()*3);u<v;u++)x.faceH=j(-.5,.7),x.look=qn([null,null,E.root.position,xe[0].root.position,Ce(j(-3,4),3.4,-4)]),Et()<.12&&(x.do("yawn","yawn"),yield 2.4,x.do("idle","smile")),yield j(3.5,6.5);zn=!1},*amble(){x.hold(),x.do("idle","smile"),zn=!0,x.go(j(-1.7,.4),j(-.7,.5),.55),yield tt(x),x.faceH=j(-.3,.6),yield j(2,4),zn=!1},*lap(){if(E.seated){x.hold(),x.go(-.55,.6,.8),yield tt(x),_e(x,Le.x,Le.z),x.look=Ce(Le.x,.4,Le.z);for(let u=0;u<4;u++)x.do("wave",u%2?"smile":"laugh"),E.wob=1,E.joy=1,yield .9;E.joy=0;return}x.hold(),x.do("wave","laugh"),x.look=E.root.position,yield*he(1.9),x.do("idle","smile")},*parade(){if(E.seated){yield*this.lap();return}x.hold(),x.go(.05,-.1,.8),x.do("idle","smile"),yield tt(x),x.faceH=.1,x.look=E.root.position,x.do("wave","laugh"),yield*Fe(.85),x.do("idle","smile")},*fly(){if(!E.flies){yield*this.parade();return}x.hold(),x.go(.05,.1,.8),yield tt(x),x.faceH=.1,x.look=E.root.position,x.do("wave","wow"),yield*je(1.7),x.do("wave","laugh"),E.joy=1,yield 1.2,E.joy=0},*stroll(){x.hold(),x.do("idle","smile"),x.go(j(-2.4,-.6),j(-.6,.6),.7),E.go(j(-.6,1.9),j(.2,1.1),.55),yield tt(x,E),x.faceH=.3,x.do("wave","smile"),E.want=1,yield .4,E.want=0,yield .3,E.want=1,yield .4,E.want=0,yield 1}},le=(u,v=1)=>[.05+Q(u)*2.25*v,.15+pt(u)*.95*v];function*he(u){let v=Vn((E.pos.x-.05)/2.25,(E.pos.z-.15)/.95),G=v+lt*2;for(;v<G;)v+=.45,E.go(...le(v),u),yield()=>!E.goal||un(E.goal.x-E.pos.x,E.goal.z-E.pos.z)<.4}function*Fe(u){let v=Vn((E.pos.x-.05)/2.25,(E.pos.z-.15)/.95),G=v+lt*2+.3,k=z=>le(v-.36-z*.3);for(V=xe.filter(z=>!z.away),V.forEach(z=>{z.eat=null,z.want=0});v<G;){let z=un(E.pos.x-le(v)[0],E.pos.z-le(v)[1]);z<.5&&(v+=u*ge/un(pt(v)*2.25,Q(v)*.95)),E.go(...le(v+.12),u*(z>.3?1.35:1)),V.forEach((B,oe)=>{let[fe,Oe]=k(oe),Pe=un(fe-B.pos.x,Oe-B.pos.z);Pe>.12&&B.go(fe,Oe,Ke(Pe*2.2,.5,1.5))}),yield 0}V=null,E.goal=null}function*je(u){nn(E,1.2),E.want=1,yield .3,E.want=0,E.jump(2.6),$t(E,5),Re("squawk",.4),yield .2,E.sail=.85,yield*he(u),E.sail=.12,yield .7,E.sail=0,mt(E.pos,6)}let V=null,ce={*roast(){yield*Ue(!1)},nap:U,*rumble(){x.hold("spoon"),x.do("rub","hungry"),x.look=null,x.faceH=.35,yield .8;for(let u=0;u<6;u++)x.shiver=.25,yield .35;yield 1.2},*book(){x.hold("book"),x.do("idle","bored"),x.go(E.pos.x>.4?-.75:-1.5,.35,.6),yield tt(x),x.faceH=.55,x.look=E.root.position,x.do("read","sly"),yield 4.5,_e(E,x.pos.x,x.pos.z),E.startled=1,yield .4,x.do("hide","smile"),x.look=Ce(2,3,2),yield 1.8,E.startled=0,E.go(Ke(E.pos.x+.9,-1,2),E.pos.z,.8),x.do("read","sly"),yield 1.8},*drink(){x.hold("cup"),x.faceH=.4,x.look=null,x.do("drink","sip"),yield 3.4,x.do("idle","bored"),yield 1.6},*stare(){x.hold("spoon"),x.do("stir","bored");let u=E.pos.x;x.go(Ke(u-.95,-2.4,1),.45,.5),yield tt(x),_e(x,E.pos.x,E.pos.z),x.look=E.root.position,x.do("stir","drool"),Vt=.6,yield .8,yield 1.6,_e(E,x.pos.x,x.pos.z),E.startled=1,yield .6,x.face="sly",E.go(Ke(u+1,0,2.1),.7,1.4),yield 1.6,E.startled=0,Vt=0,x.look=null},*stroll(){x.hold("spoon"),x.do("idle","bored"),x.go(j(-2.4,0),j(-.6,.6),.5),E.go(j(-.4,1.9),j(.2,1.1),.55),yield tt(x,E),x.faceH=.2,yield 1},*lap(){if(E.seated){yield*this.stare();return}x.look=E.root.position,x.hold("spoon"),x.do("stir","sly"),yield*E.flies&&Et()<.5?je(1.6):he(1.7)},*parade(){if(E.seated){yield*this.stare();return}x.hold("spoon"),x.go(.05,-.1,.6),x.do("idle","bored"),yield tt(x),x.faceH=.1,x.look=E.root.position,x.do("rub","drool"),yield*Fe(.85)}},Se={*chase(){if(E.seated){yield*this.siege();return}x.hold("pan","knife"),x.do("sneak","sneak"),x.look=E.root.position;let u=E.pos.x>0?-1:1;x.go(Ke(E.pos.x+u*1.35,-2.6,2.4),E.pos.z-.1,.42+de.chase*.25),yield tt(x),_e(x,E.pos.x,E.pos.z),E.startled=1,_e(E,x.pos.x,x.pos.z),E.jump(2),yield .3,x.do("shout","rage"),bt=.4,$t(E,6),Re("squawk",.7),xe.forEach(Oe=>Oe.jump(1.8)),yield .75;let v=u<0?1:-1,G=2.15,k=He(1.15,.42,de.chase),z=2.2+de.chase,B=Vn((E.pos.x-.05)/2.25,(E.pos.z-.15)/.95),oe=B,fe=Et()<.5?oe+v*lt*2*z*j(.55,.9):null;for(x.do("chase","rage"),we=!0;An(B-oe)<lt*2*z;){yield 0;let Oe=un(E.pos.x-x.pos.x,E.pos.z-x.pos.z),Pe=G*Ke(1.5-(Oe-k)*.3,.8,1.35);B+=v*Pe*ge/un(pt(B)*2.25,Q(B)*.95);let Ee=B+v*.35;E.go(...le(Ee),Pe*1.15);let ut=B-v*(k/1.55);if(x.go(...le(ut,.98),Ke(G*(.85+(Oe-k)*.6),1.2,3)),Et()<ge*5&&$t(E,1),Et()<ge*9&&mt(Ce(x.pos.x,0,x.pos.z),1),Et()<ge*6&&mt(Ce(E.pos.x,0,E.pos.z),1,"dust",.7),E.flies&&(E.sail=Q((B-oe)*1.1)*v>.25?.62:0),fe&&v*(B-fe)>0){yield*We(v);break}}we=!1,E.startled=0,E.sail=0,x.goal=null,E.go(E.pos.x>0?1.7:-1.2,.8,1.6),x.do("idle","rage"),yield 1.2,x.do("shout","rage"),yield 1,x.do("idle","sneak"),yield 1.6},*siege(){x.hold("pan","knife"),x.do("sneak","sneak"),x.look=Ce(Le.x,.4,Le.z),x.go(-.75,.5,.45+de.chase*.25),yield tt(x),_e(x,Le.x,Le.z),x.do("shout","rage"),bt=.3,E.startled=1,E.wob=1,$t(E,4),Re("squawk",.6),xe.forEach(G=>G.jump(1.8)),yield 1,we=!0,x.do("sneak","sneak");let u=Vn(x.pos.x-Le.x,x.pos.z-Le.z),v=He(1.25,.9,de.chase);for(let G=0;G<14;G++)u-=.5,x.go(Le.x+Q(u)*v,Le.z+pt(u)*v*.9,.95),G%5===2&&(E.wob=.7,$t(E,1)),yield()=>!x.goal||un(x.goal.x-x.pos.x,x.goal.z-x.pos.z)<.25;yield tt(x),we=!1,_e(x,Le.x,Le.z),x.do("idle","bored"),yield 1.6,x.do("shout","rage"),yield 1,x.go(-1.6,.2,.8),x.do("idle","sneak"),yield tt(x),E.startled=0,E.wob=.6,yield 1.8},*sulk(){x.hold("pan","knife"),x.do("sneak","evilgrin"),x.go(2.2,-.8,.6),yield tt(x),x.faceH=.1,x.look=E.root.position,yield 2.2,yield 1.2}},we=!1,ge=0;function*We(u){x.goal=null,x.do("down","wow");for(let v=0;v<1;v+=ge/.32)x.down=ui(v),x.pos.x+=Q(x.h)*ge*1.6,yield 0;x.down=1,mt(Ce(x.pos.x+Q(x.h)*.8,0,x.pos.z+pt(x.h)*.8),16,"dust",1.6),bt=.35,x.face="dizzy",we=!1,E.sail=0,E.go(...le(Vn(E.pos.x/2.25,E.pos.z/.95)+u*1.2),1.8);for(let v=0;v<12;v++){let G=v*1.1;M.add("star",x.pos.x+Q(x.h)*1.25+Q(G)*.3,.75,x.pos.z+pt(x.h)*1.25+pt(G)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),v===5&&(E.startled=0,_e(E,x.pos.x,x.pos.z),E.joy=1),yield .2}E.joy=0;for(let v=1;v>0;v-=ge/.6)x.down=ui(v),yield 0;x.down=0}let gt={*dance(){x.hold("key"),x.go(-.95,.75,1),x.do("idle","evilgrin"),yield tt(x),x.faceH=.25,x.do("dance","evilgrin"),yield 3.6},*key(){x.hold("key"),x.go(-.7,.8,.8),x.do("idle","evilgrin"),yield tt(x),x.faceH=.35,x.look=Ce(.45,.6,.5),x.do("key","evilgrin"),yield 3},*prowl(){x.hold("key"),x.look=Ce(.45,.6,.45),x.do("sneak","evilgrin"),x.go(-.6,-.5,.7),yield tt(x),x.go(1.5,-.5,.7),yield tt(x),x.go(1.65,.7,.7),yield tt(x),x.faceH=-.4,yield 1.4,x.go(-.8,1.45,.8),yield tt(x)}};function*be(){E.held=!1,x.hold("pan","knife"),x.do("chase","rage"),E.go(.45,.45,2),x.go(-.85,.6,2),yield E.seated?.9:tt(E),nn(E,.2),L.visible=!0,L.position.set(.45,0,.45);let u=0;for(Mt=5;Mt>0;)u+=14*ge,Mt=Nt(0,Mt-u*ge),yield 0;mt(Ce(.45,0,.45),26,"dust",1.8),bt=.45,Re("clang",.8),$t(E,10),E.squash=1,qe=!0,yield .8}function*It(){let u=0;for(qe=!1,mt(Ce(.45,.5,.45),18,"star"),E.joy=1;Mt<7;)u+=9*ge,Mt+=u*ge,yield 0;L.visible=!1,E.jump(2.6),Z(E.pos,1),yield .8,E.joy=0}let qe=!1,Xe={1:[ze,["stand","amble","stand","parade","amble","fly"]],2:[ce,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[Se,["chase","chase","sulk"]],4:[gt,["dance","key","prowl"]]};function*Dt(){let u="";de.caught&&!qe&&(yield*be()),!de.caught&&qe&&(yield*It()),!Pi&&!de.caught&&x.stage!==3&&(x.do("idle",x.stage===1?"smile":"bored"),x.go(-1.2,.35,1),yield tt(x));let v=!0;for(;;){if(Pi){let B=Pi;Pi=null,Si=B.name,yield*ze[B.name](B.b),Si="",x.look=null,x.faceH=void 0,v=!1,yield*ft();continue}let[G,k]=Xe[de.caught?4:de.stage],z=v&&!de.caught?k[0]:u!=="nap"&&G.nap&&rt()&&Et()<.3?"nap":qn(k.filter(B=>B!==u));Jd()&&de.stage<3&&!de.caught&&Et()<.6&&(z=u==="roast"&&G.guitar?"guitar":u==="guitar"||!G.guitar||Et()<.5?"roast":"guitar"),G[e.debug?.act]&&(z=e.debug.act),v=!1,u=Si=z,yield*G[z](),x.look=null,x.faceH=void 0,yield*ft()}}let Pt=null,zn=!1,Si="",Pi=null;function Or(){Pt&&(Pt.held=Pt.lower=!1,Pt.root.scale.setScalar(Pt.scale)),Pt=null}function os(u,v){return de.stage===3||de.caught||J||x.home||Wr||E.asleep||de.still||Si===u?!1:(Pi={name:u,b:v},(["stand","amble","stroll","rumble","stare","drink","book"].includes(Si)||u==="cuddle"&&["feed","water"].includes(Si))&&bi(),!0)}function bi(){Or(),zn=Si="",x.seat=!1,we=!1,V=null,Vt=0,E&&(E.sail=0,E.held=E.lower=E.tub=!1,E.doze=0,E.joy=0,E.want=0,E.startled=0,E.goal=null,E.faceH=void 0),x.down=0,x.goal=null,x.look=null,st=Wr?Yp():x.home||E.asleep?Jp():Dt(),De=0}let fn=Qe(),er=Qe(Dr([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),P(Ge(new Hn(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,lt/2),P(Ge(new ot(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),Wi=Qe(P(ye(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),P(ye(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let u of[-1,1])Wi.add(P(ye(.042,.06,.03,1511966,{detail:1,jitter:0}),u*.055,.37,.1,0,0,u*-.35),wt([u*.05,.47,0],[u*.09,.57,0],.01,8379490),P(hn(.022,16767053),u*.09,.585,0));dn(er,{ink:.018}),dn(Wi,{ink:.01});let zr=il(ai);zr.emissive.set(4160048);let Ts=il(ai);Ts.emissive.set(1843256),zr.fog=Ts.fog=!1,er.traverse(u=>{u.isMesh&&u.material===Ih.front&&(u.material=Ts)}),Wi.traverse(u=>{u.isMesh&&u.material===Ih.front&&(u.material=zr)});let kr=new Ct(new xi(.38,18,10,0,lt*2,0,lt/2),rs(new En({color:10874111,opacity:.34,roughness:.1})));P(kr,0,.14,0),kr.scale.y=1.25;let Br=Array.from({length:9},(u,v)=>{let G=v/9*lt*2,k=new Ct(new mn(.055,1),new bn({color:16777215}));return P(k,Q(G)*.68,-.055,pt(G)*.68)}),tr=2.7,nr=I(0,0,0,1,1,10479871),As=I(0,0,0,1,1,16773280);[nr,As].forEach(u=>{u.visible=!1}),Br.forEach(u=>{u.scale.setScalar(1.5),u.material.fog=!1,u.material.toneMapped=!1});let Li=new Ct(new ot(.2,.62,1,18,1,!0).translate(0,-.5,0),rs(new bn({color:11075535,opacity:.4,side:tn,fog:!1}))),Rs=new Ct(new Eo(.64,20).rotateX(-lt/2),rs(new bn({color:13959140,opacity:.5,fog:!1})));fn.add(er,Wi,kr,...Br),fn.scale.setScalar(tr),[fn,Li,Rs].forEach(u=>{u.visible=!1,r.add(u)}),fn.traverse(u=>{u.frustumCulled=!1});let Ph=Ge(new mn(.13,2).scale(.82,1.08,.82),16180168,{jitter:.004}),jt=dn(Qe(Ph),{ink:.014});jt.visible=!1,r.add(jt);let J=null,C=null,q={s:null,w:0},re={s:null,w:0},ne=e.debug?.visit??j(12,30);function se(u,v){let G=0;for(typeof u.w=="number"&&(u.w-=v);u.s&&G++<4&&(typeof u.w=="function"?u.w():u.w<=0);){let k=u.s.next();if(k.done){u.s=null;break}if(u.w=k.value??0,u.w===0)break}}let Be=()=>{[fn,Li,Rs,nr,As].forEach(u=>{u.visible=!1})};function*Je(u,v,G,k,z,B=1.5){J.to.set(u,v,G),J.pull=B;for(let oe=0;oe<k;oe+=ge){if(J.alert&&!z)return;yield 0}}function*ke(u){for(let v=0;v<u&&!J.alert;v++)J.side*=-1,yield*Je(J.side*j(3.4,5.2),j(5.6,7.4),j(-25,-17),j(2.6,3.6))}function*Ye(){let u=Et()<.65?1:-1,v=xe.filter(z=>!z.away),G=e.debug?.loot||(Et()<.6?"hen":"egg");J={pos:Ce(u*17,9,-36),vel:Ce(),to:Ce(u*5,7,-24),pull:.9,side:u,alert:!1,seen:!1,hit:!1,won:!1,wob:0,beam:0,lift:0,cargo:null,egg:!1,aboard:null,gone:!1,age:0},fn.visible=nr.visible=As.visible=!0,Re("ufo",.8);let k=J;if(yield*Je(u*5,7,-24,3.2,!1,.9),J.seen=!0,de.ufo=!1,e.visit?.(),st=_t(),De=0,yield*ke(3),!J.alert){let z=G==="hen"?qn(v):null;z?(J.cargo=z,z.goal=null,z.eat=null,z.want=0,z.pos.x=Ke(z.pos.x,-2.6,2)):(jt.position.set(j(-.3,1.5),.13,j(1,1.35)),jt.visible=!0,J.egg=!0,mt(jt.position,5,"star"),Re("cluck",.5));let B=J.spot=(z?z.pos:jt.position).clone();if(B.y=z?0:.13,Re("ufo",.9),yield*Je(B.x*.5+u*.4,4.7,-7.5,3.4,!1,1.7),or=Nt(or,4),!J.alert){Re("beam",.8);for(let oe=0;oe<1&&!J.alert;oe+=ge/.5)J.beam=oe,yield 0;z&&!J.alert&&(z.held=!0,z.startled=1,z.flap=1,$t(z,4),Re("squawk",.5));for(let oe=0;oe<1&&!J.alert;oe+=ge/3.4)J.lift=ui(oe),z&&Et()<ge*3&&$t(z,1),yield 0}if(!J.alert){for(z?(z.held=!1,z.away=ae+999,z.root.visible=!1,z.root.scale.setScalar(z.scale),z.pos.set(-6,0,.4),z.y=0,z.flap=0,z.h=1.5):jt.visible=!1,J.aboard=z||jt,J.cargo=null,J.egg=!1,J.lift=0,mt(Ce(J.pos.x,J.pos.y-1,J.pos.z),8,"star");J.beam>0;)J.beam=Nt(0,J.beam-ge*3),yield 0;J.happy=1,yield .6,J.happy=0,yield*ke(9)}}if(!J.alert)J.gone=!0,J.happy=1,yield .7,Re("zip",.8),yield*Je(u*-26,13,-34,2.2,!0,1.8),J.aboard&&J.aboard!==jt&&(J.aboard.away=ae+j(18,32));else{let z=J.lift,B=J.cargo;J.beam=0,J.wob=.6,B?(B.held=!1,B.flap=0,B.root.scale.setScalar(B.scale),B.root.rotation.set(0,B.h,0),z>.02&&(B.y=B.root.position.y,B.vy=.01,$t(B,6)),J.cargo=null):J.egg&&z>0&&(C=0),J.egg&&J.spot&&jt.position.set(J.spot.x,jt.position.y,J.spot.z),jt.scale.setScalar(1),Re("zip",.6),J.side=J.pos.x>x.pos.x?1:-1,yield*Je(J.side*4.6,7.2,-25,1.6,!0,2.4);for(let Oe=0;!J.hit&&Oe<16;Oe+=ge){let Pe=J.age;J.to.set(J.side*($e?3+Q(Pe*3.4)*2.6:3.6+Q(Pe*.9)*1.2),$e?6+Q(Pe*5)*1.7:6.8,-24),J.pull=$e?3:1.7,yield 0}J.hit||Dn(),J.gone=!0,J.smoke=1,Re("panic",.8);let oe=J.pos.x,fe=oe>0?1:-1;yield*Je(oe-fe*1.6,J.pos.y-1.2,-25,.6,!0,3.4),yield*Je(oe+fe*1.2,J.pos.y+.5,-27,.7,!0,3.4),yield*Je(fe*26,7.5,-38,2.6,!0,1.3)}J===k&&ht()}function ht(){let u=J&&J.alert;Be(),J&&J.cargo&&(J.cargo.held=!1,J.cargo.flap=0),J&&J.aboard&&J.aboard!==jt&&(J.aboard.away=gn(J.aboard.away,ae+30)),(!J||!u)&&(jt.visible=!1),J=null,ne=e.debug?.visit??j(12,30),Ie().forEach(v=>{v.gaze=0,v.startled=0}),u||bi()}function*_t(){Bt(),x.hold(),x.do("gaze","wow"),x.look=J.pos;let u=!1;for(;J&&!J.gone;)J.spot&&!u&&An(x.pos.x-J.spot.x)<1.2&&(u=!0,x.do("idle","wow"),x.go(J.spot.x+(J.spot.x>-.9?-1.6:1.6),.35,1.2),yield tt(x),x.do("gaze","wow")),J&&_e(x,J.pos.x,J.pos.z),yield 0;x.do("idle","wow"),x.look=null,yield 6}function Bt(){Or(),we=!1,Vt=0,E.held=E.lower=!1,E.doze=0,E.joy=0,E.want=0,E.goal=null,x.down=0,x.goal=null,x.shiver=0}let $e=null,Lt=null,Kt=dn(Qe(wt([0,0,-.3],[0,0,.26],.075,15921910),$n([0,0,.26],[0,0,.5],.075,.005,15747132),P(Ne(.34,.02,.14,15747132),0,0,-.26),P(Ne(.02,.34,.14,15747132),0,0,-.26)),{ink:.014}),qt=I(0,0,0,1,1,16752704);Kt.visible=qt.visible=!1,r.add(Kt);function sn(u){$e={pos:u.clone(),vel:Ce(J.side*4,4.4,-1.5),t:0}}function Dn(){if(!J||J.hit)return;J.hit=!0,J.wob=1.6,$e=null,Kt.visible=qt.visible=!1,bt=.3,Qt=1,Re("boom",.8);let{x:u,y:v,z:G}=J.pos;for(let z=0;z<150;z++){let B=1-2*(z+.5)/150,oe=Fr(1-B*B),fe=z*2.39996,Oe=j(3,11);ir({x:u,y:v,z:G+1.5,vx:oe*pt(fe)*Oe,vy:B*Oe,vz:oe*Q(fe)*Oe*.4,life:j(.8,1.8),size:j(1.3,2.8),c:qn([16769126,16751164,16774864,16738890]),g:.8,twinkle:z%3===0,near:!0})}for(let z=0;z<12;z++)M.add("dust",u+j(-1.4,1.4),v+j(-.7,.7),G+1.6,j(-1.4,1.4),j(-.5,1),0,j(1,1.8),{g:-.2,size:3.4,grow:1.4});let k=J.aboard;k===jt?(jt.visible=!0,jt.scale.setScalar(1),jt.position.set(J.spot.x,5.4,J.spot.z),C=0,J.egg=!0):k&&(k.away=0,k.root.visible=!0,k.pos.copy(J.spot).setY(0),k.y=5.4,k.vy=0,k.startled=1,k.think=ae+4),J.aboard=null,Lt={from:Ce(u,v-.6,G+1),k:0}}function et(){(!J||!J.won)&&(J&&(J.won=!0),e.won?.())}function Wn(u){if($e&&J&&!J.hit){let v=$e;v.t+=u,an.copy(J.pos).sub(v.pos);let G=an.length(),k=He(6,17,gn(1,v.t/.9));an.multiplyScalar(k/Nt(G,.01)),an.x+=Q(v.t*5)*3.4*Ke((G-5)/10),an.y+=pt(v.t*4)*2.4*Ke((G-5)/10),v.vel.lerp(an,1-Math.exp(-u*He(.8,7,Ke((v.t-.35)/1.3)))),v.pos.addScaledVector(v.vel,u),Kt.visible=qt.visible=!0;let z=1+Ke(-v.pos.z/16)*1.6;Kt.position.copy(v.pos),Kt.scale.setScalar(z),Kt.lookAt(On.copy(v.pos).add(v.vel)),On.copy(v.vel).normalize().multiplyScalar(-.45*z).add(v.pos),qt.position.copy(On),qt.quaternion.copy(o.quaternion),qt.scale.setScalar(z*j(1.3,1.8)),qt.material.opacity=.95,M.add("dust",On.x,On.y,On.z,j(-.2,.2),j(-.1,.2),0,j(1.2,2),{g:-.05,size:.8*z,grow:1});for(let B=0;B<2;B++)ir({x:On.x,y:On.y,z:On.z,vx:j(-.5,.5),vy:j(-.5,.5),vz:j(0,1),life:.3,size:.7,c:16760928,near:!0});(G<k*u+1.4||v.t>4.5)&&Dn()}else $e&&($e=null,Kt.visible=qt.visible=!1);if(Lt){let v=Lt;v.k=gn(1,v.k+u/1.9);let G=v.k*v.k*(1.6-.6*v.k),k=He(v.from.x,2.75,G),z=He(v.from.y,.5,G)+Q(v.k*lt)*1.3,B=He(v.from.z,1.3,G);for(let oe=0;oe<3;oe++)ir({x:k+j(-.06,.06),y:z+j(-.06,.06),z:B,vx:j(-.4,.4),vy:j(-.1,.6),vz:0,life:j(.4,.8),size:He(1.7,.8,G),c:qn([16769126,16774864,10479871]),g:.4,near:!0});v.k===1&&(Lt=null,mt(Ce(2.75,.5,1.4),14,"star"),Re("sparkle",.8),et())}C!==null&&(C-=9*u,jt.position.y+=C*u,jt.rotation.z+=u*2,jt.position.y<.13&&(jt.position.y=.13,C<-1.2?C*=-.35:(C=null,jt.rotation.z=0)))}let Jt=()=>{x.faceH=J.side*1.85,x.look=J.pos,x.aimUp=kt(x.aimUp,.72+Q(ae*2.3)*.05,9,ge)},as=Ce(0,-1,0);function*Rn(u,v){for(let G=0;G<u&&J&&!(v&&v());G+=ge)Jt(),yield 0}function*Hr(){Bt(),Ie().forEach(u=>{u.goal=null}),x.hold(),x.do("idle","rage"),x.look=J.pos,Re("pump",.7),x.go(Ke(x.pos.x,-1.5,.7),.2,2.8),yield tt(x),x.hold("tube"),x.do("aim","rage"),Re("thock",.5),yield*Rn(6,()=>J.hit||J.pos.z<-19);for(let u=0;u<4&&J&&!J.hit;u++)Re("lock",u===3?.9:.6),J.lock=u+1,yield*Rn(u===3?.55:.32);if(J&&!J.hit){x.items.tube.updateWorldMatrix(!0,!1);let u=x.items.tube.localToWorld(Ce(0,0,.72)),v=x.items.tube.localToWorld(Ce(0,0,-.7));x.kick=1,bt=.25,Re("missile"),sn(u),M.add("star",u.x,u.y,u.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let G=0;G<14;G++)M.add("dust",v.x,v.y,v.z,j(-.7,.7)+(v.x-u.x)*1.5,j(-.6,.5),j(.2,1.4),j(.8,1.5),{g:-.2,size:1.3,grow:1.6});yield*Rn(6,()=>J.hit)}for(x.hold("tube"),x.faceH=.2,x.look=null,x.do("cheer",x.stage===3?"evilgrin":"laugh"),qe||E.jump(2.4),xe.forEach(u=>{!u.away&&!u.y&&(u.jump(j(1.6,2.4)),u.joy=1)}),E.joy=1,Re("cluck"),yield 2.1,x.hold(),x.do(x.stage===3?"rub":"dance",x.stage===3?"evilgrin":"laugh"),yield 2.2;J;)yield 0;Ie().forEach(u=>{u.joy=0}),jt.visible=!1,bi()}function Xi(){return!J||!J.seen||J.alert||J.gone?!1:(J.alert=!0,st=Hr(),De=0,!0)}function ls(u){if(J){J.age+=u;let v=J.age,G=J.wob,k=J.vel,z=gn(u,.05),B=J.pull;J.wob=kt(J.wob,J.gone&&J.smoke?1:0,2.2,u),k.x+=((J.to.x-J.pos.x)*B*B-2*B*k.x)*z,k.y+=((J.to.y-J.pos.y)*B*B-2*B*k.y)*z,k.z+=((J.to.z-J.pos.z)*B*B-2*B*k.z)*z,J.pos.addScaledVector(k,z);let oe=fn.scale.x;fn.position.set(J.pos.x+Q(v*27)*.14*G,J.pos.y+Q(v*1.3)*.16+(J.happy?An(Q(v*11))*.4:0),J.pos.z),fn.rotation.set(.2+Q(v*.9)*.05+Ke(k.z*.03,-.25,.25)+Q(v*17)*.16*G,Q(v*.5)*.3,Ke(-k.x*.075,-.6,.6)+Q(v*1.1)*.04+Q(v*13)*.24*G),Wi.rotation.y=Q(v*1.7)*.7,Wi.position.y=J.alert?An(Q(v*14))*.05:0;let fe=J.alert?[16730698,16747098]:[16769126,6746367,16743120];Br.forEach((Pe,Ee)=>Pe.material.color.set(J.alert?Vo(v*7+Ee)%2?fe[0]:5904930:fe[(Ee+Vo(v*5))%3]));let Oe=.55+.45*Q(v*(J.alert?15:5));nr.material.color.set(J.alert?16743014:10479871),As.material.color.set(fe[J.alert?0:Vo(v*1.6)%3]);for(let[Pe,Ee,ut,Rt]of[[nr,3.5,.34,.05],[As,1.7,.5+.45*Oe,-.2]])Pe.position.set(fn.position.x,fn.position.y+Rt*oe,fn.position.z+(Rt<0?oe*.5:-oe)),Pe.quaternion.copy(o.quaternion),Pe.scale.setScalar(Ee*oe),Pe.material.opacity=ut;if(J.smoke&&Et()<u*40&&M.add("dust",fn.position.x+j(-.6,.6),fn.position.y,fn.position.z+1,j(-.3,.3),j(0,.7),0,1.7,{g:-.3,size:2.6,grow:1.4}),Li.visible=Rs.visible=J.beam>.02&&!!J.spot,Li.visible){an.copy(fn.position),an.y-=.16*oe,On.copy(J.spot).sub(an);let Pe=On.length();Li.position.copy(an),Li.quaternion.setFromUnitVectors(as,On.multiplyScalar(1/Pe)),Li.scale.set(J.beam*1.5,Pe*J.beam,J.beam*1.5),Li.material.opacity=(.36+Q(v*19)*.06)*J.beam,Rs.position.set(J.spot.x,.03,J.spot.z),Rs.scale.setScalar(J.beam*1.5*(1+Q(v*9)*.05)),Rs.material.opacity=.5*J.beam}if(J.spot&&(J.cargo?.held||J.egg&&J.beam)){let Pe=J.lift,Ee=Pe*Pe,ut=He(1,.45,Pe),Rt=He(J.spot.x,J.pos.x,Ee)+Q(v*3)*.05,Yt=Pe*(J.pos.y-.4),cn=He(J.spot.z,J.pos.z,Ee);if(J.cargo){let wn=J.cargo;wn.root.position.set(Rt,Yt,cn),wn.root.rotation.set(Q(v*5)*.2,wn.h+Pe*6,Q(v*6)*.2),wn.root.scale.setScalar(wn.scale*ut)}else jt.position.set(Rt,.13+Yt,cn),jt.rotation.set(v*2,0,v*1.4),jt.scale.setScalar(ut)}}else(de.ufo||e.debug?.visit!=null)&&!de.still&&!x.home&&!E.asleep&&!Wr&&!q.s&&!(de.stage===3&&we&&Et()<.98)&&(ne-=u)<0&&(jt.scale.setScalar(1),jt.rotation.set(0,0,0),C=null,q.s=Ye(),q.w=0);q.s&&se(q,u),Wn(u)}let Gt=1800,rn=new ys(new mn(.085,0),Object.assign(rs(new bn({color:16777215,fog:!1,toneMapped:!1})),{blendDst:Pc}),Gt),Cn=[],Qt=0,Mn=e.debug?.show??j(3,6),jn=new Bn,sl=new it;rn.instanceColor=new Os(new Float32Array(Gt*3),3),rn.frustumCulled=!1,rn.count=0,rn.renderOrder=-1,r.add(rn);let kd=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],ir=u=>{Cn.length>=Gt&&Cn.shift(),Cn.push({age:0,size:1,g:.9,drag:1.5,...u})};function kp(u,v,G){let k=qn(["ball","ball","ring","willow","heart","double"]),z=qn(kd),B=qn(kd),oe=k==="heart"||k==="ring"?44:84,fe=j(3.6,5),Oe=j(-.5,.5);Qt=1,Re("boom",.45);for(let Pe=0;Pe<oe;Pe++){let Ee=Pe/oe*lt*2,ut;if(k==="heart")ut=Ce(16*Q(Ee)**3,13*pt(Ee)-5*pt(2*Ee)-2*pt(3*Ee)-pt(4*Ee),0).multiplyScalar(fe/15);else if(k==="ring")ut=Ce(pt(Ee),Q(Ee)*.45,Q(Ee)).multiplyScalar(fe).applyAxisAngle(Ce(0,0,1),Oe);else{let cn=1-2*(Pe+.5)/oe,wn=Fr(1-cn*cn),pr=Pe*2.39996;ut=Ce(wn*pt(pr),cn,wn*Q(pr)).multiplyScalar(fe*j(.86,1.04)*(k==="double"&&Pe%2?.5:1))}let Rt=Et(),Yt=Et()<.4;for(let[cn,wn]of[[1,1],[.93,.62],[.86,.4]])ir({x:u,y:v,z:G,vx:ut.x*cn,vy:ut.y*cn,vz:ut.z*cn,size:wn,life:k==="willow"?2.2+Rt*.8:1.3+Rt*.6,c:k==="willow"?16765562:k==="double"&&Pe%2?B:z,g:k==="willow"?1.5:.8,twinkle:Yt})}}function*Bd(){let u=j(-3.5,8),v=j(-24,-18),G=j(4,6)-ee.cloud*.8,k={x:u,y:.5,z:v};Et()<.5&&Re("rocket",.4);for(let z=0;z<1;z+=ge/1.05)k.y=He(.5,G,1-(1-z)**2),k.x=u+Q(z*9)*.1,ir({x:k.x,y:k.y,z:v,vx:j(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;kp(k.x,k.y,v)}function*Bp(u){let v=u?18+Vo(Et()*6):10+Vo(Et()*4);for(let G=0;G<v;G++)Gr.push({s:Bd(),w:0}),Et()<(u?.5:.3)&&Gr.push({s:Bd(),w:.25}),yield j(.9,2.2);Mn=j(3,6)}let Gr=[],Vo=Math.floor;function Hp(u){let v=de.sky||tl,G=St.alt<-5&&ee.rain<.25&&ee.snow<.35&&ee.fog<.4&&!v.storm&&!de.still,k=de.show||(e.debug?.show!=null?2:0);G&&k&&!re.s&&(Mn-=u)<=0&&(re.s=Bp(k===2),re.w=0,de.show=0,e.shown?.()),G||(re.s=null),re.s&&se(re,u);for(let oe=Gr.length-1;oe>=0;oe--)se(Gr[oe],u),Gr[oe].s||Gr.splice(oe,1);Qt=Nt(0,Qt-u*1.6);let z=1-Ke((ee.cloud-.6)/.4)*.45,B=0;for(let oe=Cn.length-1;oe>=0;oe--){let fe=Cn[oe];if(fe.age+=u,fe.age>fe.life){Cn.splice(oe,1);continue}let Oe=Math.exp(-fe.drag*u);fe.vx*=Oe,fe.vy=fe.vy*Oe-fe.g*u,fe.vz*=Oe,fe.x+=fe.vx*u,fe.y+=fe.vy*u,fe.z+=fe.vz*u;let Pe=fe.age/fe.life,Ee=fe.size*(1-Pe*Pe)*(fe.twinkle&&Pe>.5?.45+.55*An(Q(fe.age*31)):1);jn.position.set(fe.x,fe.y,fe.z),jn.scale.setScalar(Nt(.01,Ee)),jn.updateMatrix(),rn.setMatrixAt(B,jn.matrix),rn.setColorAt(B,sl.set(Pe<.06?16777215:fe.c).multiplyScalar(z)),B++}rn.count=B,B&&(rn.instanceMatrix.needsUpdate=!0,rn.instanceColor.needsUpdate=!0)}function Gp(u,v,G){if(!u.asleep){if(u.away){ae>u.away&&(u.away=0,u.root.visible=!0,u.pos.set(-4.6,0,.5),u.go(-2.2,.7,1.1),u.think=ae+4,mt(u.pos,6));return}if(J&&J.seen&&!J.gone){if(u!==J.cargo){u.want=0,u.eat=null;let k=u.pos.x-J.pos.x,z=J.beam>.02&&un(k,u.pos.z-J.pos.z)<.95&&!(u.chad&&qe);z&&!u.busy?u.go(u.pos.x+(k<0?-.5:.5),Ke(u.pos.z,-.6,1.5),1.3):z||(u.goal=null),u.gaze=1,u.startled=1,_e(u,J.pos.x+.01,J.pos.z+.4)}return}if(u.gaze=0,we||de.stage===3&&!de.caught&&x&&un(u.pos.x-x.pos.x,u.pos.z-x.pos.z)<.95){let k=u.pos.x-x.pos.x,z=u.pos.z-x.pos.z,B=un(k,z)||1;B<1.25&&u.think<ae&&(u.think=ae+.5,u.go(Ke(u.pos.x+k/B*1.4+j(-.4,.4),-3.4,2.4),Ke(u.pos.z+z/B*1.1+j(-.4,.4),-1.3,1.5),1.9),$t(u,2),u.startled=1,Et()<.4&&u.jump(1.8));return}if(V&&V.includes(u)){u.startled=0;return}if(u.chad||(u.startled=0),u.seated&&!u.held&&!qe){if(u.eat&&ae>u.eat.until&&(u.eat=null),u.eat?_e(u,u.eat.x,Le.z+.8):ae>u.think&&(u.think=ae+j(2.5,5),!u.joy&&!u.startled&&(u.pecks=ae+j(1.2,2.4))),u.want=!u.startled&&!u.joy&&(u.eat||u.pecks>ae)&&Q(ae*3.4)>-.1?1:0,u.peck>.8&&Et()<G*5){let k=u.pos.x+Q(u.h)*.36,z=u.pos.z+pt(u.h)*.36,B=M.k.grain.list.find(oe=>oe.landed&&un(oe.x-k,oe.z-z)<.4);B&&(B.gone=!0),M.add("grain",k,.08,z,j(-.4,.4),j(.5,1),j(0,.4),1.6,{size:.8})}return}if(u.eat){let k=un(u.eat.x-u.pos.x,u.eat.z-u.pos.z);if(ae>u.eat.until)u.eat=null,u.want=0;else if(k>.22)u.busy||u.go(u.eat.x,u.eat.z,u.chad?.9:1.15),u.want=0;else{if(u.goal=null,u.want=Q(ae*(u.chad?4.2:6)+v*1.7)>-.1?1:.1,u.want===1&&Et()<G*5){let z=M.k.grain.list.find(B=>B.landed&&un(B.x-u.pos.x,B.z-u.pos.z)<.55);z&&(z.gone=!0)}Et()<G*.5&&(u.eat.x+=j(-.25,.25))}return}if(!(u.held||u.chad&&(!x.home&&!zn||qe))){if(ae>u.think)if(u.think=ae+j(1.4,4.5),Et()<.5){let z=u.chad?Le:v>3?xe[0].pos:u.home;u.go(Ke(z.x+j(-1.1,1.1),-3.5,2.5),Ke(z.z+j(-.6,.6),-1.4,1.5),j(.35,.7))}else u.pecks=ae+j(.6,1.6);u.want=!u.busy&&u.pecks>ae&&Q(ae*8+v)>0?1:0}}}function Vp(){let u=Ie().filter(v=>!v.held&&!v.away);for(let v=0;v<u.length;v++){for(let G=v+1;G<u.length;G++)Xp(u[v],u[G],u[v].seated?.62:.42);if(u[0].seated&&v>0){let G=u[v].pos,k=G.x-Le.x;G.z>Le.z&&An(k)<.5&&(G.x+=(k<0?-1:1)*.012)}if(dt.visible&&u[v].tub!=="in"&&u[v].tub!=="hop"&&Wo(u[v].pos,Ae,.56),!qe||!u[v].chad){let G=x.pos,k=u[v].pos.x-G.x,z=u[v].pos.z-G.z,B=un(k,z)||1,oe=u[v].chad?.45:.42;B<oe&&x.act!=="lift"&&(u[v].pos.x+=k/B*(oe-B)*.3,u[v].pos.z+=z/B*(oe-B)*.3);let fe=u[v].pos.x-2.75,Oe=u[v].pos.z-1.2,Pe=un(fe,Oe)||1;if(Pe<.62&&(u[v].pos.x+=fe/Pe*(.62-Pe)*.4,u[v].pos.z+=Oe/Pe*(.62-Pe)*.4),qe){let Ee=u[v].pos.x-.45,ut=u[v].pos.z-.45,Rt=un(Ee,ut)||1;Rt<1.05&&(u[v].pos.x+=Ee/Rt*(1.05-Rt)*.4,u[v].pos.z+=ut/Rt*(1.05-Rt)*.4)}}}}function Wo(u,v,G){let k=u.x-v.x,z=u.z-v.z,B=un(k,z)||1;B<G&&(u.x+=k/B*(G-B)*.35,u.z+=z/B*(G-B)*.35+.002)}function Wp(){if(E.pos.copy(Le),E.held||qe||x.act==="lift")return;let u=x.pos.x-Le.x,v=x.pos.z-Le.z,G=un(u,v)||1;G<.52&&(x.pos.x+=u/G*(.52-G)*.4,x.pos.z+=v/G*(.52-G)*.4)}function Xp(u,v,G){let k=u.pos.x-v.pos.x,z=u.pos.z-v.pos.z,B=un(k,z)||1;if(B<G){let oe=(G-B)/B*.25;u.chad||(u.pos.x+=k*oe,u.pos.z+=z*oe),v.chad||(v.pos.x-=k*oe,v.pos.z-=z*oe)}}let Vr=new Set,rl=Ce(-3.86,0,-2.75),Lh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],sr=u=>u.chad?"chad":`hen${xe.indexOf(u)}`,Dh=()=>de.hour>=22||de.hour<8,Xo=()=>de.hour>=6&&de.hour<8,qo=u=>Dh()&&!(Xo()&&Vr.has(u)),Wr=!1,Yo=0,Hd=0,Zo=(u,v,G=1)=>{for(let k=0;k<G;k++)M.add("zed",u.x+.15+k*.12,v+k*.16,u.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+k*.25,grow:.25})},Jo=u=>Re(u.chad?ws.indexOf("tall")<=de.form?qn(["cluck","crow"]):de.form<2?"peep":"cluck":u===xe[1]?"crow":xe.indexOf(u)>2?"peep":"cluck",u===xe[1]||u.chad?.5:.6);function Gd(u){u.asleep=!0,u.bedAt=u.upAt=0,Object.assign(u,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:j(-.6,.6)})}function Nh(u){u.asleep=!1,u.bedAt=u.upAt=0,u.think=ae+j(1,2.5),u.actAt=.7,u.sq.kick(1.4),Xo()&&(Vr.add(sr(u)),e.woke?.(sr(u))),u.chad&&bi()}function qp(){Dh()&&(qo("joe")&&!de.still&&(x.home=!0,x.pos.copy(rl)),Ie().forEach((u,v)=>{qo(sr(u))&&(v?(u.pos.set(Lh[v-1][0],0,Lh[v-1][1]),u.h=j(-.7,.7)):u.seated||(u.pos.set(.45,0,.45),u.h=.2),Gd(u),u.sl=1)}))}function*Yp(){x.hold(),x.do("yawn","yawn"),x.look=null,yield 2.4,x.do("idle","sleepy"),x.go(-3.1,-.9,.9),yield tt(x),x.go(rl.x,rl.z,.75),Yo=1,yield tt(x),x.home=!0,Wr=!1,x.goal=null,yield .25,Yo=0,Re("knock",.25),bi()}function*Zp(){Yo=1,Re("knock",.3),yield .5,x.home=!1,x.pos.copy(rl),x.h=.6,x.hold(),x.do("idle","sleepy"),x.look=null,x.go(-3.1,-.9,.8),yield tt(x),Yo=0,x.go(-1.9,.3,.8),yield tt(x),x.faceH=.25,x.do("yawn","yawn"),yield 2.5,x.do("wave",x.stage===3?"evilgrin":"smile"),yield 1.8,bi()}function*Jp(){for(;;){if(x.home){yield 1;continue}x.hold(),x.do("idle",x.stage===3?"sneak":"smile"),x.go(j(-2.4,-.7),j(-.5,.7),.6),yield tt(x),x.faceH=.3,x.do(qn(["wave","yawn"]),qn(["smile","yawn"])),yield 2.4,x.do("idle","smile"),yield j(1,3)}}let Kn=(()=>{let u=k=>{let z=Object.assign(document.createElement("canvas"),{width:128,height:112}),B=z.getContext("2d");B.fillStyle="#ffffff";for(let[fe,Oe,Pe]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])B.beginPath(),B.arc(fe,Oe,Pe,0,7),B.fill();B.font="44px sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillStyle="#000",B.fillText(k,67,47);let oe=new ks(z);return oe.colorSpace=kn,oe},v=new Ct(new Ci(1.05,.92),rs(new bn({fog:!1,toneMapped:!1,opacity:0}))),G={};return v.visible=!1,v.renderOrder=5,r.add(v),{m:v,who:null,t:0,next:2,start(k){let z=qn(k.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);this.icon=z,v.material.map=G[z]??(G[z]=u(z)),v.material.needsUpdate=!0,this.who=k,this.t=0}}})();function $p(u){!J&&!q.s&&!de.still&&(Ie().forEach((k,z)=>{let B=sr(k),oe=qo(B);if(oe&&!k.asleep){if(k.chad?!x.home||k.held||k.tub:k.away)return;k.bedAt||(k.bedAt=ae+(k.chad?1.5:j(1,9))),ae>k.bedAt&&(z&&!k.bedGo&&(k.bedGo=ae+6,k.eat=null,k.go(...Lh[z-1],.5)),(!z||!k.busy||ae>k.bedGo)&&(k.bedGo=0,Gd(k),k.chad&&bi()))}!oe&&k.asleep&&(k.upAt||(k.upAt=ae+(k===xe[1]?.6:j(1.5,7))),ae>k.upAt&&(Nh(k),k===xe[1]&&Re("crow",.45)))}),qo("joe")&&!x.home&&!Wr&&!E.held&&(Wr=!0,bi()),!qo("joe")&&x.home&&!x.up&&(x.up=!0,st=Zp(),De=E.asleep?.2:j(1,3)),x.home||(x.up=!1)),f.door.rotation.y=kt(f.door.rotation.y,-1.9*Yo,6,u);let G=Ie().filter(k=>k.asleep);if((Hd-=u)<0){if(Hd=j(1,2.2),G.length){let k=qn(G);k!==Kn.who&&Zo(k.pos,k.height+.05)}x.home&&Et()<.6&&Zo(Ce(-3.6,0,-2.6),2.6,2)}if(Kn.who){let k=Kn.who,z=(Kn.t+=u)/4.6;if(z>=1||!k.asleep)Kn.who=null,Kn.m.visible=!1,Kn.next=j(1.5,4);else{let B=bs(z,.2);Kn.m.visible=!0,Kn.m.material.opacity=B*.92,Kn.m.scale.setScalar(.55+B*.35),Kn.m.position.set(k.pos.x+.42,k.height+.42+Q(ae*1.4)*.03,k.pos.z+.1),Kn.m.quaternion.copy(o.quaternion)}}else G.length&&(Kn.next-=u)<0&&Kn.start(Et()<.5&&E.asleep?E:qn(G))}let ol=new Qs(120,5),Cs={on:null,s:null,w:0},rr={s:null,w:0},al={s:null,w:0},or=0,ar=0,Vd=(u,v)=>{let G=Qe(P(ye(.15,.14,.21,u,{detail:1}),0,.16,-.02),P(ye(.115,.11,.12,u,{detail:1}),0,.29,.17),P(ye(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let k of[-1,1])G.add(P(hn(.02,ue.ink),k*.062,.32,.262),P(ye(.05,.035,.09,v,{detail:0}),k*.09,.04,.06));return G},jp={rabbit(){let u=Vd(15786703,14732466);for(let v of[-1,1])u.add(P(ye(.034,.14,.024,15786703,{detail:1}),v*.05,.48,.13,-.16,0,v*-.16),P(ye(.018,.1,.014,15771808,{detail:1}),v*.052,.48,.152,-.16,0,v*-.16));return u.add(P(ye(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),u},mouse(){let u=Vd(11117480,14264736);for(let v of[-1,1])u.add(P(ye(.07,.07,.02,13219e3,{detail:1}),v*.09,.4,.14));return u.add(wt([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),u.scale.setScalar(.72),u},frog(){let v=Qe(P(ye(.16,.11,.17,6273098,{detail:1}),0,.12,0),P(ye(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let G of[-1,1])v.add(P(ye(.05,.05,.05,6273098,{detail:1}),G*.08,.23,.07),P(hn(.026,ue.ink),G*.082,.24,.108),P(ye(.05,.05,.12,4889658,{detail:0}),G*.16,.06,-.04,0,G*.5));return v},hedgehog(){let u=Qe(P(ye(.12,.11,.18,15255968,{detail:1}),0,.13,.06),P(hn(.024,ue.ink),0,.13,.25));for(let v of[-1,1])u.add(P(hn(.016,ue.ink),v*.05,.18,.2));for(let v=0;v<34;v++){let G=(At(v,1,1)-.5)*2.9,k=At(v,1,2)*2-.55,z=Ce(Q(G),pt(G),0).multiplyScalar(pt(k*.8)).add(Ce(0,0,-Q(k))).normalize(),B=_n(.035,.15,4,v%3?8017216:6044974,{jitter:0});B.position.set(z.x*.13,.13+z.y*.12,-.04+z.z*.17),B.quaternion.setFromUnitVectors(Ce(0,1,0),z),u.add(B)}return u}},Xr={},Kp=u=>(Xr[u]||(Xr[u]=Qe(dn(jp[u](),{ink:.012})),Xr[u].visible=!1,r.add(Xr[u])),Xr[u]),Di=(()=>{let u=Qe(P(ye(.13,.12,.19,5214160,{detail:1}),0,0,0),P(ye(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),P(ye(.1,.1,.1,5214160,{detail:1}),0,.09,.17),P(_n(.03,.09,4,ue.beak,{jitter:0}),0,.08,.3,lt/2),P(Ne(.1,.02,.2,3500190),0,.02,-.25,.2));for(let v of[-1,1]){u.add(P(hn(.018,ue.ink),v*.06,.115,.245));let G=Vi("wing",v*.1,.05,0,P(ye(.17,.02,.09,3500190,{detail:1}),v*.15,0,0));G.userData.side=v,u.add(G)}return dn(u,{ink:.012}),u.visible=!1,r.add(u),u})();function*Wd(u){let v=u.x>0?-1:1,G=u.clone(),k=Ce(u.x+v*2.4,u.y+.5,gn(u.z+2.6,-1)),z=Ce(u.x+v*9,u.y+3.4,u.z-3);Di.visible=!0,Re("chirp",.6);for(let B=0;B<1;B+=ge/3.4){let oe=G.clone().lerp(k,gn(1,B*1.6)).lerp(k.clone().lerp(z,B),B);oe.y+=Q(B*15)*.09,an.copy(oe).sub(Di.position),Di.position.copy(oe),B>.01&&(Di.rotation.y=Es(Di.rotation.y,Vn(an.x,an.z),8,ge)),Di.children.forEach(fe=>{fe.userData.side&&(fe.rotation.z=fe.userData.side*Q(ae*24)*.8)}),yield 0}Di.visible=!1}function*Qp(u,v,G){let k=Kp(u),z=v>0?1:-1;Cs.on=u,k.visible=!0;let B=v,oe=G,fe=-z*.3,Oe=u==="hedgehog"?.95:1,Pe=function*(Ee,ut,Rt,Yt){let cn=B,wn=oe,pr=Vn(Ee-cn,ut-wn);Re("boing",.25);for(let ei=0;ei<1;ei+=ge/Yt){fe=Es(fe,pr,14,ge),B=He(cn,Ee,ei),oe=He(wn,ut,ei);let Zr=Q(ei*lt)*Rt,Jr=1+(Zr/(Rt||1)-.4)*.22;k.position.set(B,Zr,oe),k.rotation.set((ei-.5)*.5,fe,0),k.scale.set(Oe*(1.1-Jr*.1),Oe*Jr,Oe),yield 0}};ar=1,yield*Pe(v+z*.1,G+.35,.5,.42),k.scale.setScalar(Oe);for(let Ee=0;Ee<1;Ee+=ge/1.5)fe=Es(fe,Q(Ee*6)*.5,5,ge),k.rotation.set(0,fe,Q(Ee*12)*.05),k.scale.y=Oe*(1+Q(Ee*19)*.03),yield 0;if(u==="frog"&&Re("ribbit",.4),u==="hedgehog"){let Ee=B,ut=oe;for(let Rt=0;Rt<1;Rt+=ge/2.6)B=Ee+z*Rt*1.9,oe=ut-Rt*.5,fe=Es(fe,z*1.8,6,ge),k.position.set(B,0,oe),k.rotation.set(0,fe,Q(Rt*40)*.07),yield 0}else for(let Ee=0;Ee<4;Ee++)yield*Pe(B+z*.62,oe-.16,.32,.36),yield .05;f.poke.value.x=B,f.poke.value.y=oe,ar=.8,Re("rustle",.3);for(let Ee=0;Ee<1;Ee+=ge/.25)k.scale.setScalar(Oe*Nt(.01,1-Ee)),yield 0;k.visible=!1,Cs.on=null}function*em(u,v){let G=sf(u,v),k=u>hs/2?-1:1;for(let z=0;z<1;z+=ge/1.1){G.x+=k*ge*7,G.y-=ge*2.1;for(let B=0;B<2;B++)ir({x:G.x+j(-.05,.05),y:G.y+j(-.05,.05),z:G.z,vx:k*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:B?13623551:16774080});yield 0}}let ll=(u,v,G,k,z)=>{for(let B=0;B<G;B++)M.add(u,v.x+j(-k,k),v.y+j(-k,k)*.6,v.z+j(0,k),j(-.4,.4),j(-.2,.8),j(0,.5),j(1.2,2.4),{g:3,drag:1.5,sway:.4,...z})},tm={tree(u,v){if(u.busy=1.6,u.swing.kick(.62),Re("rustle",.5),Mi*u.snow>.3){Xd(u,v,1);return}ll("leaf",v,7,.8*u.size,{g:1.6});let G=f.apples.filter(k=>k.tr===u&&k.state==="on");for(let k=0;k<2&&G.length;k++){let z=G.splice(Math.floor(Et()*G.length),1)[0];z.state="wait",z.t=.2+k*.3}!rr.s&&!xe[0].asleep&&Et()<.6&&(Di.position.copy(v),rr.s=Wd(v),rr.w=.15)},pine(u,v){u.busy=1.4,u.swing.kick(.5),Re("rustle",.35),Mi*u.snow>.3?Xd(u,v,.8):ll("leaf",v,5,.6,{g:1.6})},pumpkin(u){u.busy=1.1,u.swing.kick(3.4),u.puff.kick(-1.6),Re("thock",.5)},can(u){u.busy=1.3,u.swing.kick(2.6),Re("tink",.35),os("water")},fire(u){u.busy=.8,Jd()&&os(Et()<.5?"guitar":"roast"),qi>.1?(hr=1,Re("crackle",.5),Oh(16)):(u.puff.kick(-1),Re("thock",.3),mt(Ln,5,"dust",.7))},trough(u,v){u.busy=.8,os("water"),u.puff.kick(-1.2),Re("plop",.45);for(let G=0;G<14;G++)M.add("drop",v.x+j(-.4,.4),.35,v.z,j(-.7,.7),j(1.2,2.4),j(0,.7),1,{splash:!0,size:1.1})},barn(u){u.busy=1.6;let v=Mi*u.snow>.3;if(v){u.snow=0;let G=Ce(-3.7,2.7,-2.6);for(let k=0;k<34;k++)M.add("snow",G.x+j(-1.6,1.4),G.y+j(-.5,.5),G.z+j(-.6,.4),j(-.3,.5),j(-.4,.3),j(.2,1),j(1,1.8),{size:j(.8,2.2),g:6});Re("whoosh",.4)}if(x.home&&!x.up){Xo()?(Vr.add("joe"),e.woke?.("joe"),Re("knock",.5),u.puff.kick(1)):(u.puff.kick(-.5),u.swing.kick(.12),Zo(Ce(-3.6,0,-2.6),2.6,3),Re("snore",.6));return}u.puff.kick(.9),Re("knock",.5),!v&&Et()<.6&&Re("moo",.45)}};function Xd(u,v,G){u.snow=0,ll("snow",v,16,.8*G,{size:1.3,g:5,sway:0})}function qd(u){u.asleep||u.held||(u.pokes=(u.pokes||[]).filter(v=>ae-v<2.6),u.pokes.push(ae),u.pokes.length>=3?(u.pokes=[],os("cuddle",u)):u.pokes.length===1&&Si!=="cuddle"&&!(Pi&&Pi.name==="cuddle")&&os("feed"))}function nm(u){if(u!==J?.cargo&&qd(u),!(u.lock>ae||u.held)){if(u.lock=ae+1.1,u.asleep){Xo()?(Nh(u),Jo(u),u===xe[1]&&xe.forEach(v=>{v.asleep&&(v.upAt=ae+j(.8,2.5),Vr.add(sr(v)),e.woke?.(sr(v)))})):(u.nudge(),Zo(u.pos,u.height+.05),Re("snore",.3));return}Jo(u),u!==J?.cargo&&(u.busy||nn(u,0),u===xe[1]?(u.gaze=1,u.lock=ae+1.8,u.crowTo=ae+1.1,u.sq.kick(1.6)):(u.jump(1.9),$t(u,2)))}}function im(u,v){if(!hs||!x)return"";o.updateMatrixWorld();let G=(Ee,ut,Rt=20)=>{let[Yt,cn]=Ko(Ee);return un(Yt-u,cn-v)/Nt(Rt,ut*nf(Ee))},k=null,z=1;for(let Ee of xe){if(Ee.away||Ee.held)continue;let ut=G(Ce(Ee.root.position.x,Ee.root.position.y+Ee.height*.5,Ee.root.position.z),Ee.height*.7,22);ut<z&&(z=ut,k=Ee)}let B=null;for(let Ee of f.pieces){let ut=Ce(Ee.g.position.x,Ee.g.position.y+Ee.h,Ee.g.position.z),Rt=G(ut,Ee.r,14),Yt=Ee.r<.6;Rt<1&&(!B||Yt&&B.o.r>=.6||Yt===B.o.r<.6&&Rt<B.d)&&(B={o:Ee,c:ut,d:Rt})}if(k&&!(B&&B.o.r<.6&&B.d<z))return nm(k),sr(k)==="hen1"?"rooster":xe.indexOf(k)>2?"chick":"hen";if(B)return B.o.busy<=0&&tm[B.o.kind](B.o,B.c),B.o.kind;if(dt.visible&&G(Ce(Ae.x,.3,Ae.z),.42,18)<1)return E.tub||(Re("thock",.35),rt()&&os("nap")),"bucket";if(G(f.sails.position,.95)<1)return or<1&&(or=9,Re("whoosh",.35)),"mill";if(G(Ce(-2.1,1.1,-2.55),.2,18)<1)return qr<.2&&(qr=1,Re("tink",.25)),"lantern";let oe=pm(u,v);if(oe&&oe[1]>-7){let[Ee,ut]=oe;if(nl(Ee,ut)<1.1){mt(Ce(Ee,0,ut),4,"dust",.8);{let Rt=xe.filter(Yt=>!Yt.asleep&&!Yt.away&&!Yt.held&&!Yt.eat&&!J&&!we).sort((Yt,cn)=>un(Yt.pos.x-Ee,Yt.pos.z-ut)-un(cn.pos.x-Ee,cn.pos.z-ut))[0];Rt&&(Rt.go(Ke(Ee,-3.4,2.4),Ke(ut,-1.3,1.6),1.1),Rt.think=ae+3,Rt.pecks=ae+3)}return"yard"}if(ar<.15){if(f.poke.value.set(Ee,ut,0,0),ar=1,Re("rustle",.35),xe[0].asleep||St.alt<-7)for(let Rt=0;Rt<6;Rt++)M.add("fly",Ee+j(-.4,.4),.2,ut+j(-.3,.3),j(-.3,.3),j(.2,.6),j(-.2,.2),j(2,4),{g:0,sway:.4,flat:!0});!xe[0].asleep&&!Cs.s&&Mi<.3?(Cs.s=Qp(qn(ee.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),Ke(Ee,-4.4,4.4),Ke(ut,-2,2.3)),Cs.w=.12):Mi>=.3&&ll("snow",Ce(Ee,.2,ut),8,.3,{size:.8,sway:0})}return"grass"}let fe=null,Oe=1;for(let Ee of f.clouds)if(Ee.visible){let ut=G(Ee.position,1.9*Ee.scale.x,16);ut<Oe&&(Oe=ut,fe=Ee)}if(fe){let Ee=fe.userData;if(!(Ee.rush>.3)&&(Ee.rush=2.6,(Ee.sq??(Ee.sq=new Qs(90,5))).kick(-1.6),Re("whoosh",.2),ee.rain>.1))for(let ut=0;ut<12;ut++)M.add("drop",fe.position.x+j(-1.5,1.5),fe.position.y-.8,fe.position.z,0,-1,0,1.5,{size:4});return"cloud"}let Pe=mm();if(Pe&&un(Pe[0]-u,Pe[1]-v)<Nt(20,Pe[2])){if(An(ol.v)<.2){ol.kick(2.2),Re("sparkle",.35);let Ee=sf(Pe[0],Pe[1]);for(let ut=0;ut<10;ut++)ir({x:Ee.x,y:Ee.y,z:Ee.z,vx:Q(ut*.63)*2.2,vy:pt(ut*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return St.alt<-2?"moon":"sun"}return St.alt<-5&&!al.s?(al.s=em(u,v),al.w=0,Re("sparkle",.35)):St.alt>=-5&&!rr.s&&(Di.position.set(u>hs/2?5:-5,4.4,-7),rr.s=Wd(Di.position.clone()),rr.w=0),"sky"}let qr=0;function sm(u){or=kt(or,0,.9,u),qr=kt(qr,0,1.4,u),ar=kt(ar,0,1.7,u),f.poke.value.z=ar*1.4,f.poke.value.w+=u,ol.step(u);for(let v of f.pieces){if(v.busy-=u,v.snow=gn(1,v.snow+u/45),!v.busy&&!v.swing.v)continue;v.g.rotation.z=v.turn+v.swing.step(u)*(v.kind==="tree"||v.kind==="pine"?1:.8);let G=v.puff.step(u)+(v.kind==="barn"&&x.home?Q(ae*1.3)*.008:0);v.g.scale.set(v.size*(1-G*.4),v.size*(1+G),v.size*(1-G*.4))}{let v=Mi*f.house.snow;f.cap.visible=v>.12,f.cap.scale.set(1,He(.95,1,Ke(v)),1)}for(let v of f.clouds)v.userData.rush&&(v.userData.rush=kt(v.userData.rush,0,.7,u),v.userData.sq.step(u));for(let v of[Cs,rr,al])v.s&&se(v,u);xe.forEach(v=>{v.crowTo&&ae>v.crowTo?(v.crowTo=0,v.gaze=0):v.crowTo&&(v.gaze=1)}),f.apples.forEach((v,G)=>{v.t-=u;let k=v.size,z=1;if(v.state==="on"||v.state==="wait"||v.state==="grow")v.tr.g.updateWorldMatrix(!1,!1),v.pos.copy(v.on),v.tr.g.localToWorld(v.pos),v.state==="wait"&&v.t<0&&(v.state="fall",v.t=j(12,18),v.v.set(j(-.5,.5),.3,j(.5,1.1))),v.state==="grow"&&(z=Ke(1+v.t/4),(v.t<-4||z>=1&&v.t>0)&&(v.state="on"),z=Ke(-v.t/4),z>=1&&(v.state="on"));else{v.v.y-=9*u,v.pos.addScaledVector(v.v,u);let B=Ur(v.pos.x,v.pos.z)+.09*k;v.pos.y<B&&(v.pos.y=B,v.v.y<-1.2&&Re("thock",.12),v.v.y=v.v.y<-.8?v.v.y*-.38:0,v.v.x*=1-gn(1,u*1.4),v.v.z*=1-gn(1,u*1.4)),z=Ke(v.t),v.t<0&&(v.state="grow",v.t=0)}v.show=z*(Mi>.4&&v.state!=="fall"?0:1),K.position.copy(v.pos),K.rotation.set(v.pos.z*8,0,-v.pos.x*8),K.scale.setScalar(Nt(.001,k*v.show)),K.updateMatrix(),f.red.setMatrixAt(G,K.matrix),K.scale.setScalar(1),K.rotation.set(0,0,0)}),f.red.instanceMatrix.needsUpdate=!0}let lr=Ce(-2.75,.3,-6.4),cr={on:"",up:0},cl=dn(Qe(wt([0,0,0],[0,5.1,0],.04,15262940),P(ye(.08,.08,.08,ue.gold,{detail:1}),0,5.14,0)),{ink:.012});P(cl,lr.x,lr.y,lr.z),cl.visible=!1,r.add(cl);function Yd(u){let v=u==="cn"?480:640,G=320,k=Object.assign(document.createElement("canvas"),{width:v,height:G}),z=k.getContext("2d"),B=(fe,Oe,Pe,Ee,ut,Rt)=>{z.beginPath();for(let Yt=0;Yt<Ee*2;Yt++){let cn=Rt+Yt*lt/Ee,wn=Yt%2?Pe*ut:Pe;z.lineTo(fe+Q(cn)*wn,Oe-pt(cn)*wn)}z.closePath(),z.fill()};if(u==="cn"){z.fillStyle="#ee1c25",z.fillRect(0,0,v,G),z.fillStyle="#ffff00",B(80,80,48,5,.382,0);for(let[Oe,Pe]of[[10,2],[12,4],[12,7],[10,9]])B(Oe*16,Pe*16,16,5,.382,Vn(5-Oe,Pe-5));return k}z.fillStyle="#00008b",z.fillRect(0,0,v,G),z.save(),z.beginPath(),z.rect(0,0,320,160),z.clip();let oe=(fe,Oe)=>{z.strokeStyle=fe,z.lineWidth=Oe,z.beginPath(),z.moveTo(0,0),z.lineTo(320,160),z.moveTo(320,0),z.lineTo(0,160),z.stroke()};oe("#fff",32),z.save(),z.beginPath();for(let[fe,Oe]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(Pe=>Pe.length))z.moveTo(fe,Oe);for(let fe of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])z.moveTo(160,80),z.lineTo(fe[0],fe[1]),z.lineTo(fe[2],fe[3]),z.closePath();z.clip(),oe("#e4002b",21.4),z.restore(),z.fillStyle="#fff",z.fillRect(0,53.3,320,53.4),z.fillRect(133.3,0,53.4,160),z.fillStyle="#e4002b",z.fillRect(0,64,320,32),z.fillRect(144,0,32,160),z.restore(),z.fillStyle="#fff",B(160,240,48,7,4/9,0);for(let[fe,Oe,Pe,Ee]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])B(fe,Oe,Pe,Ee,Ee===5?.382:4/9,0);return k}let Qn=null;function rm(u){let v=de.sky&&de.sky.flag||"";if(v!==cr.on&&(cr.on=v,cr.up=Is?0:.35,Qn&&(Qn.removeFromParent(),Qn.geometry.dispose(),Qn.material.map.dispose(),Qn.material.dispose(),Qn=null),cl.visible=!!v,v)){let z=new ks(Yd(v));z.colorSpace=kn,z.anisotropy=4;let B=v==="cn"?1.65:2;Qn=new Ct(new Ci(B,v==="cn"?1.1:1,16,4).translate(B/2,0,0),new En({map:z,side:tn,roughness:.9,emissive:16777215,emissiveMap:z,emissiveIntensity:.22})),Qn.userData.len=B,Qn.frustumCulled=!1,r.add(Qn)}if(v&&(cr.up=gn(1,cr.up+u/14)),!Qn)return;Qn.position.set(lr.x+.04,lr.y+He(1.6,4.5,ui(cr.up)),lr.z);let G=Qn.geometry.attributes.position,k=Qn.userData.len;for(let z=0;z<G.count;z++){let B=G.getX(z)/k,oe=gn(1,B*1.6);G.setZ(z,Q(B*7-ae*3.2)*.13*oe)}G.needsUpdate=!0,Qn.rotation.z=-.1+Q(ae*.9)*.03}let om=[16742946,16758062,16773280].map(u=>new bn({color:u,fog:!1,toneMapped:!1})),$o=Qe(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([u,v,G,k,z])=>{let B=P(new Ct(new Bs(G,k,6).translate(0,k/2,0),om[z]),u,.08,v);return B.userData.r=j(0,6),B}));P($o,Ln.x,0,Ln.z);let Uh=P(new Ct(new mn(.13,1).scale(1.2,.4,1.2),new bn({color:16734750,fog:!1})),Ln.x,.05,Ln.z),Zd=P(new Ws(16747068,0,6.5,1.35),Ln.x+.05,.75,Ln.z+.15);r.add($o,Uh,Zd);let qi=0,hr=0,Fh=()=>St.alt<.5&&ee.rain<.15&&ee.snow<.5&&!de.still?x.home||E.asleep&&Dh()?.3:1:0,Jd=()=>Fh()===1,Oh=u=>{for(let v=0;v<u;v++)M.add("spark",Ln.x+j(-.1,.1),j(.3,.5),Ln.z+j(-.08,.1),j(-.2,.2),j(.6,1.5),j(-.1,.1),j(.8,1.8),{g:-.1,sway:.5,drag:.6})};function am(u){qi=Is?kt(qi,Fh(),1.2,u):Fh(),hr=kt(hr,0,2,u);let v=qi>.03;$o.visible=qi>.36,Uh.visible=v,T.visible=v;let G=.88+Q(ae*11)*.06+Q(ae*17.3)*.05;$o.children.forEach((k,z)=>{let B=ae*(5+z*.7)+k.userData.r,oe=Ke((qi-.3)/.7)*(1+hr*.5);k.scale.set(oe*(1+Q(B*1.3)*.12),oe*(.9+Q(B*1.9)*.2),oe),k.rotation.set(0,B*.2,Q(B)*.13-ee.wind*.2)}),Uh.scale.setScalar(.85+G*.15),Zd.intensity=qi*G*(7+hr*5),T.material.opacity=qi*G*(.5+hr*.2),$o.visible&&(Et()<u*4&&Oh(1),Et()<u*.35&&Re("crackle",.15))}let $d=new it(8359167),lm=new it(5924040),cm=new it(16753958),hm=Ce(-.3,.37,-.88),um=m.color.clone(),ur={sky:d.color.clone(),earth:d.groundColor.clone(),sun:h.color.clone()},dr=0,cs=new it,jd=new it,St={power:3,fill:1.5,front:.95,dir:Ce(-4,8,6),evil:0,dark:0,alt:45},Is=!1;function Kd(u){let v=de.sky||tl,G=Is?1-Math.exp(-1.6*u):1,k=de.caught||de.stage===3?"evil":de.stage===2?"hungry":"";St.alt=He(St.alt,Ke(v.alt,-18,62),G);let z=(v.az??(v.south?90-180*v.track:90+180*v.track))*lt/180,B=Q(z)>.001,oe=zd[B?"am":"pm"],fe=0;for(;fe<oe.length-2&&St.alt>oe[fe+1].alt;)fe++;let Oe=oe[fe],Pe=oe[fe+1],Ee=Ke((St.alt-Oe.alt)/(Pe.alt-Oe.alt)),[ut,Rt]=Kv[k]||[jd,0],Yt=Ke((ee.cloud-.35)/.65),cn=Ke((St.alt+4)/5),wn=Ke((-St.alt-2)/7),pr=.5-.5*pt(v.moon*lt*2),ei=(Nn,xl,yl,_l=1)=>{cs.copy(Oe[xl]).lerp(Pe[xl],Ee);let mr=cs.r*.3+cs.g*.55+cs.b*.15;cs.lerp(jd.setRGB(mr*.62,mr*.68,mr*.77),Yt*yl),Rt&&cs.lerp(ut,Rt*_l*(.45+.55*Nt(cn,.25))),Nn.lerp(cs,G)};ei(l.top.value,"top",.75,.8),ei(l.mid.value,"mid",.75),ei(l.low.value,"low",.8),ei(l.sunC.value,"sun",0,0),ei(ur.sky,"sky",.5,.5),ei(ur.earth,"earth",.5,.4),ei(ur.sun,"sun",.7,.5),ei(r.fog.color,"fog",.7,.7),St.power=He(St.power,He(Oe.power,Pe.power,Ee)*(1-Yt*.6-ee.rain*.15)*He(1,.72+.5*pr,wn),G),St.fill=He(St.fill,He(Oe.fill,Pe.fill,Ee)*(1-ee.rain*.08),G),St.front=He(St.front,He(Oe.front,Pe.front,Ee),G);let Zr=St.alt*lt/180,Jr=Math.exp(-((St.alt/7)**2));St.alt>-4.5?an.set(pt(Zr)*pt(z),Nt(.28,Q(Zr)),pt(Zr)*Q(z)):an.set(.1,.74,-.66);let ml=!B;ml&&St.alt>-4.5&&an.lerp(hm,xh.smoothstep(40-St.alt,0,25)),St.rising=B,St.dir.lerp(an.normalize().multiplyScalar(11),G),h.intensity=St.power+X*2,d.intensity=St.fill+X*1.6+Qt*.5,m.intensity=St.front;let af=ml?1-Yt*Yt:0,ta=af*.95*Math.exp(-((St.alt/9)**2))*Ke((St.alt+5)/5),lf=Ke((St.alt+.6)/2.4);dr=af*Jr*Ke((St.alt+6.5)/5);let ym=B?0:Ke(-St.alt/3),cf=ml?Ke((St.alt+7)/3):0;d.color.copy(ur.sky).lerp($d,.75*ta),d.groundColor.copy(ur.earth).lerp(lm,.7*ta),m.color.copy(um).lerp($d,.3*ta).lerp(ur.sky,.8*ym),h.color.copy(ur.sun).lerp(cm,.6*ta),m.intensity*=1+.55*dr,d.intensity*=He(1,He(1.25,1,lf),cf)*(1+.14*dr),h.intensity*=He(1,He(.12,(1+1.3*dr)*(1+.55*ta),lf),cf),h.position.copy(St.dir).multiplyScalar(1.7),l.sunAt.value.set(ml?St.alt*.004-.2:Ke(pt(z)*.08,-.035,.035)-.005,(St.alt+1)*.0155-.068,B?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=B?0:Jr,l.day.value=cn,l.night.value=B?wn:Ke((-St.alt-4.5)/8),l.clear.value=(1-Yt*.94)*(1-ee.fog*.95);for(let Nn of["low","mid","top"])ee.fog>.02&&l[Nn].value.lerp(r.fog.color,ee.fog*(Nn==="top"?.6:.95));l.phase.value=v.moon,l.pulse.value=1+Nt(-.3,ol.x),l.south.value=v.south?-1:1,l.time.value=ae,l.flash.value=X,l.moonlight.value=pr;let $r=Nt(wn,Yt*.35),gl=.94+Q(ae*9)*.03+Q(ae*23)*.02;g.intensity=(11*$r+qr*14)*gl,w.intensity=4.2*wn+Yt*.8;{let Nn=x.home?E.pos:x.pos;w.position.set(Nn.x+.25,1.55,Nn.z+1.5)}b.material.color.setRGB(He(.45,1,$r),He(.4,.8,$r),He(.35,.42,$r)),y.material.opacity=kt(y.material.opacity,$r*(x.home?.6:1),3,u),R.forEach(Nn=>{Nn.material.opacity=y.material.opacity*Nn.userData.k*gl}),Mi=Is?kt(Mi,v.cover||0,.8,u):v.cover||0,f.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(Mi*He(.3,1,cn)),St.evil=He(St.evil,k==="evil"?1:0,G),p.color.set(16753736).lerp(cs.set(16738890),St.evil),p.intensity=(St.evil*4.5+(1-St.evil)*$r*(x.home?3:6.5))*gl,P(p,-3.75,1.7,-2.1),J&&J.beam>.02&&(p.color.set(10354632),p.intensity=J.beam*9*gl,p.position.set(J.pos.x,1.2,J.pos.z));{let Nn=11.4*((e.debug?.far??Ka)-1);r.fog.near=He(13,7,ee.fog)+Nn,r.fog.far=He(He(46,34,ee.rain),17,ee.fog)+Nn}Nd.color.set(16777215).lerp(l.sunC.value,Jr*.55).lerp(cs.set(7766170),Yt*.8).multiplyScalar(He(.3,1,cn)),Nd.emissive.copy(l.mid.value).multiplyScalar(He(.5,.75,cn)),f.clouds.forEach((Nn,xl)=>{let yl=Ke((ee.cloud*11+(ee.cloud>.08?1:0)-xl)*1.5);Nn.visible=yl>.02;{let _l=Nn.userData.sq?Nn.userData.sq.x:0,mr=Nn.userData.s*Nt(.01,yl)*(1+Yt*.35);Nn.scale.set(mr*(1-_l*.6),mr*(1+_l),mr)}})}let hs=0,jo=0,fr=gn(2,devicePixelRatio||1),oi=null,zh=!1,e2=1;function Qd(){let u=i.clientWidth,v=i.clientHeight;!u||!v||u===hs&&v===jo||(hs=u,jo=v,s.setPixelRatio(fr),s.setSize(u,v,!1),oi&&ef(u,v),o.aspect=u/v,o.updateProjectionMatrix())}let ef=(u,v)=>{oi.size(u*fr,v*fr),oi.u.wide.value=1.8*fr},dm=()=>{if(dr<.03||zh)return oi?.dispose(),oi=null,s.render(r,o);if(!oi){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return zh=!0,s.render(r,o);oi=Qv(s);let u=s.getSize(new Me);ef(u.x,u.y)}On.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),oi.u.sunP.value.set((On.x+1)/2,(On.y+1)/2),oi.u.k.value=.75*dr,oi.u.haze.value=.16*dr,oi.render(r,o)},t2=()=>({man:x,chad:E,hens:xe,farm:f,now:St,air:ee,sky:l,time:ae,st:de,u:J,bits:M,snowOn:Mi,flash:X,wet:$,puddles:W,glowing:Cn,rocket:$e,flag:cr,flagPicture:Yd,POLE:lr,CAMP:Ln,SEAT:ri,tub:dt,cage:L,critter:Cs,animals:Xr,sparrow:Di,saucer:fn,pilot:Wi,rain:N,snow:H,dream:Kn,blaze:hr,rising:St.rising,fire:qi,hungry:de.stage===2,nest:D,egg:F,egg0:jt,pet:Pt,lamp:gn(1,b.material.color.r-.45+qr),pane:y.material.opacity,shake:bt?Q(ae*70)*bt*8:0,empty:fm}),kh=Ce(),hl=new wr,tf=(u,v)=>hl.setFromCamera(new Me(u/hs*2-1,1-v/jo*2),o),fm=!1,Ko=u=>(kh.copy(u).project(o),[(kh.x+1)*.5*hs,(1-kh.y)*.5*jo]),nf=u=>jo*.5/(Math.tan(o.fov*lt/360)*o.position.distanceTo(u)),pm=(u,v)=>{tf(u,v);let G=hl.ray.origin,k=hl.ray.direction,z=k.y<-.001?-G.y/k.y:99;return z<40?[G.x+k.x*z,G.z+k.z*z]:null},sf=(u,v)=>(tf(u,v),hl.ray.at(24,Ce())),mm=()=>{if(St.alt>=-2&&l.sunAt.value.z>=0)return null;let u=Ce().copy(St.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);return[...Ko(u),3*nf(u)]},ul=(u,v,G,k)=>{let[z,B]=Ko(Ce(u,v,G));return{x:z,y:B,h:B-Ko(Ce(u,k,G))[1]}};function dl(u){if(ge=u,ae+=u,Qd(),st&&!de.still){let B=0;for(typeof De=="number"&&(De-=u);B++<4&&(typeof De=="function"?De():De<=0)&&(De=st.next().value??0,De!==0););}[E,...xe].forEach((B,oe)=>{Gp(B,oe,u),B.faceH!==void 0&&!B.busy&&(B.h=Es(B.h,B.faceH,7,u)),B.busy&&(B.faceH=void 0)}),qe?(E.pos.set(.45,0,.45),E.goal=null,E.shake=E.asleep?0:.6,Et()<u*.5&&E.jump(1.5)):E.shake=0,x.faceH!==void 0&&!x.busy&&(x.h=Es(x.h,x.faceH,7,u)),x.busy&&(x.faceH=void 0),$p(u),sm(u),Vp(),Ie().forEach(B=>{!B.held&&!B.seated&&Wo(B.pos,Ln,.55)}),x.seat||(Wo(x.pos,Ln,.52),Wo(x.pos,ri,.34)),am(u),dt.visible&&Wo(x.pos,Ae,.66),E.seated&&Wp(),x.update(u,ae);{let B=He(1,.66,Ke((-1.2-x.pos.z)/1.7));x.root.scale.setScalar(B),x.root.visible=!x.home}if(x.shiver>0?(x.shiver-=u,x.chest.scale.set(1+Q(ae*17)*.015,1,1+Q(ae*17)*.035)):x.chest.scale.setScalar(1),Ie().forEach(B=>B.update(u,ae)),Pt&&Pt.held){Pt.lift=gn(1,Nt(0,(Pt.lift||0)+u*(Pt.lower?-1.8:1.8)));let B=ui(Pt.lift),oe=gn(1,.72/Pt.height),fe=x.world(.03,.02,.4);x.root.updateMatrixWorld(!0),Pt.root.position.lerpVectors(Pt.pos,fe,B),Pt.root.scale.setScalar(Pt.scale*He(1,oe,B)),Pt.root.rotation.set(-.12*B,x.h+.35*B,x.torso.rotation.z*1.2*B)}Pt!==E&&E.root.scale.setScalar(kt(E.root.scale.x,E.scale,6,u)),L.position.y=Mt,M.update(u),f.wind.value+=u*(.7+ee.wind*2.4),f.sails.rotation.z=f.sails.rotation.z-u*(.35+ee.wind*3.2+or),f.clouds.forEach((B,oe)=>{B.position.x+=u*(.05+ee.wind*.35+oe*.01+(B.userData.rush||0)),B.position.x>24&&(B.position.x=-24)});let v=F;v.rotation.z=de.loot?Q(ae*13)*.13*Nt(0,Q(ae*2.2)):0,v.position.y=de.loot?An(Q(ae*3))*.1:0,Et()<u*(de.loot?5:.7)&&M.add("star",2.75+j(-.35,.35),j(.35,.85),1.4,0,j(.1,.35),0,.8,{g:0,size:j(.35,.8),flat:!0}),rm(u),ls(u),Ve(u),Hp(u),Kd(u),Et()<u*.07&&!we&&!xe[0].asleep&&Re("cluck",.22),St.alt<-7&&ee.rain<.05&&ee.snow<.05&&Et()<u*3&&M.add("fly",j(-5,5),j(.15,.9),j(-2.5,2.4),j(-.15,.15),j(-.03,.12),j(-.1,.1),j(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),nt=kt(nt,Vt,1.8,u),ct=kt(ct,Ke(((x.home?0:x.pos.x)+E.pos.x)/2,-1.2,1.2),1.2,u),bt=Nt(0,bt-u);let G=bt?Q(ae*70)*bt*.12:0,k=Ke((o.aspect-1.5)/1.6),z=e.debug?.far??Ka;o.fov=He(26,20.5,nt),o.position.set(Q(ae*.12)*.35+ct*He(.25,.7,nt),He(2.4+(z-1)*1.6,2.2,nt)+G,He(11.4*z,11.4,nt)-k*.6),o.lookAt(ct*He(.35,.95,nt)+G,He(1.74+(z-1)*1.9,1.3,nt),0),o.updateProjectionMatrix(),c.position.copy(o.position)}let gm=0,Qo=0,fl=0,ea=0,Yr=0,rf=!1;function pl(){dm(),gm++%2===0&&e.layout({hero:ul(E.root.position.x,E.root.position.y,E.root.position.z,E.root.position.y+E.height),man:x.home?null:ul(x.pos.x,0,x.pos.z,x.down>.5?.7:2.05*x.root.scale.x),ufo:J&&J.seen&&!J.alert&&!J.gone?ul(J.pos.x,J.pos.y-.3,J.pos.z,J.pos.y+.6):null,chest:ul(2.75,0,1.2,.85)})}function of(u){if(rf)return;if(fl=requestAnimationFrame(of),e.paused()){Qo=0;return}let v=Qo?(u-Qo)/1e3:.016;if(!de.still&&!(Qo&&v<.0145)){Qo=u;for(let G=gn(.1,v);G>.001;G-=.05)dl(gn(.05,G));pl(),v<.2&&(ea=ea*.96+v*.04,++Yr>90&&ea>.026&&fr>1?(fr=Nt(1,fr-.35),hs=0,Yr=0):Yr>200&&ea>.03&&oi?(zh=!0,Yr=0):Yr>200&&ea>.036&&h.shadow.mapSize.x>1024&&(h.shadow.mapSize.set(1024,1024),h.shadow.map?.dispose(),h.shadow.map=null,Yr=0))}}let xm=new Promise(u=>t.addEventListener("webglcontextlost",v=>{v.preventDefault(),u()}));return{canvas:t,lost:xm,set(u){let v=de.stage,G=de.caught,k=u.form,z=u.sky?.hat||"",B=u.outfit||"";Object.assign(de,{chase:u.chase,loot:u.loot,still:u.still,ufo:!!u.ufo,show:u.show||0,sky:u.sky?{...tl,...u.sky}:null}),(k!==de.form||z!==de.hat||B!==de.outfit)&&(de.form=k,de.hat=z,de.outfit=B,Ut(k),qe&&nn(E,.2)),typeof u.hour=="number"&&(de.hour=u.hour),u.awake&&u.awake.forEach(fe=>Vr.add(fe));let oe=u.caught?3:u.stage;if(de.caught=u.caught,oe!==v||u.caught!==G){de.stage=oe;let fe=!x;(!x||x.stage!==oe)&&Ht(oe),fe&&x.pos.set(-1.6,0,.4),u.caught&&(fe||u.still)?(qe=!0,L.visible=!0,L.position.set(.45,0,.45),Mt=0,E.h=.2):u.still&&(qe=!1,L.visible=!1),fe&&qp(),bi()}if(de.still&&(x.h=.45,x.hold(...de.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][oe-1]),x.do(["bowl","rub","idle"][oe-1],["laugh","hungry","evilgrin"][oe-1]),fl)){for(let fe=0;fe<30;fe++)dl(.05);pl()}},ufoTap:Xi,tap:im,poke:()=>qd(E),asleep:()=>!!(E&&E.asleep),heroTap(){if(E.asleep){Xo()?(Nh(E),Jo(E)):(E.nudge(),Zo(E.pos,E.height+.1,2),Re("snore",.5));return}Jo(E),E.seated&&E.sq.kick(1.2),E.held||(E.jump(2.5),mt(E.pos,5,"star")),E.joy=1,Z(E.pos,E.height+.15),setTimeout(()=>{E.held||(E.joy=0)},900)},start(){Qd();for(let u=0;u<(de.still?30:1);u++)dl(.03);pl(),fl=requestAnimationFrame(of),i.appendChild(t)},destroy(){rf=!0,cancelAnimationFrame(fl),t.remove(),oi?.dispose(),r.traverse(u=>{u.geometry?.dispose()}),s?.dispose(),s?.forceContextLoss()},picture(u,v,G,k){let z=r.children.map(Oe=>[Oe,Oe.visible]),B=new Xn(21.5,v/G,.5,90),oe=u!=="farm";if(this.set({form:4,stage:oe?u:1,caught:!1,chase:0,loot:!1,still:!0}),oe){x.pos.set(0,0,0),x.h=[.35,.3,.45][u-1],u===3&&x.do("chase","rage"),Is=!1;for(let Oe=0;Oe<60;Oe++)x.look=null,x.pos.set(0,0,0),x.goal=null,ae=3,x.blink=2,ge=.03,x.update(.03,ae)}Is=!1,de.stage=1,Ve(1),Kd(1),r.children.forEach(Oe=>{Oe.isLight||(Oe.visible=oe?Oe===x.root:Oe===c||Oe===f.root)}),oe?(B.position.set(0,1.35,7),B.lookAt(0,1.14,0)):(B.fov=26,B.position.set(0,2.4+(Ka-1)*1.6,11.4*Ka),B.lookAt(0,1.74+(Ka-1)*1.9,0)),B.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(v,G,!1),oe&&(r.fog.near=80,r.fog.far=90),s.setClearColor(0,0),s.render(r,B);let fe=t.toDataURL(k,.9);return z.forEach(([Oe,Pe])=>{Oe.visible=Pe}),hs=0,fe},advance:dl,draw:pl,get state(){return{doing:Si,pet:Pt,fire:qi,sun:h.position,sunAt:l.sunAt.value,farm:f,critter:Cs,awake:Vr,snowOn:Mi,apples:f.apples,line:V,where:u=>(o.updateMatrixWorld(),Ko(u)),man:x,chad:E,hens:xe,st:de,u:J,get rocket(){return $e},glowing:Cn,golden:!!oi,warm:h.color,shade:d.color,mid:l.mid.value,info:s?s.info.render:null}}}}export{Cb as mount};
