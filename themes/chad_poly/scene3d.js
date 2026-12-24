/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ef=0,su=1,Tf=2;var _r=1,Af=2,xo=3,gi=0,Un=1,tn=2,yr=0,_o=1,ru=2,ou=3,au=4,Rf=5;var vr=100,Cf=101,If=102,Pf=103,Lf=104,Df=200,dc=201,Nf=202,Uf=203,lu=204,cu=205,Ff=206,Of=207,zf=208,Bf=209,kf=210,Hf=211,Gf=212,Vf=213,Wf=214,Pl=0,Ll=1,Dl=2,Qr=3,Nl=4,Ul=5,Fl=6,Ol=7,hu=0,Xf=1,qf=2,Zi=0,uu=1,du=2,fu=3,pu=4,mu=5,gu=6,Ma=7;var xu=300,xs=301,ks=302,Sa=303,ba=304,eo=1e3,Gi=1001,zl=1002,dn=1003,fc=1004;var _u=1005;var Jn=1006,Yf=1007;var Mr=1008;var si=1009,yu=1010,vu=1011,yo=1012,pc=1013,Ui=1014,jn=1015,xi=1016,mc=1017,gc=1018,Sr=1020,Mu=35902,Su=35899,bu=1021,wu=1022,Fi=1023,Wi=1026,Ji=1027,xc=1028,_c=1029,Hs=1030,yc=1031;var vc=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Mc=35840,Sc=35841,bc=35842,wc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,Ra=37490,Ic=37491,Pc=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,zc=37815,Bc=37816,kc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,Zc=36283,Jc=36284,Ca=36285,$c=36286;var Ko=2300,Bl=2301,Cl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var Zf=3200;var Kc=0,Jf=1,_s="",Dn="srgb",jo="srgb-linear",Qo="linear",Kt="srgb";var Il=7680;var $f=519,Kf=512,jf=513,Qf=514,Eu=515,e0=516,t0=517,Tu=518,Au=519,n0=35044;var Ru="300 es",Si=2e3,to=2001;function Yp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zp.Float16Array=Float16Array);function Jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=ea("canvas");return i.style.display="block",i}var Hd={},no=null;function Cu(...i){let e="THREE."+i.shift();no?no("log",e,...i):console.log(e,...i)}function s0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=s0(i);let e="THREE."+i.shift();if(no)no("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=s0(i);let e="THREE."+i.shift();if(no)no("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vi(...i){let e=i.join(" ");e in Hd||(Hd[e]=!0,xt(...i))}function r0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var o0={[Pl]:Pl,[Dl]:Fl,[Nl]:Nl,[Qr]:Ul,[Ll]:Ll,[Fl]:Dl,[Ol]:Ol,[Ul]:Qr},Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,Yo=Math.PI/180,io=180/Math.PI;function br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function Iu(i,e){return(i%e+e)%e}function $p(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kp(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function jp(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function Qp(i,e=1){return e-Math.abs(Iu(i,e*2)-e)}function em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function im(i,e){return i+Math.random()*(e-i)}function sm(i){return i*(.5-Math.random())}function rm(i){i!==void 0&&(Gd=i);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function om(i){return i*Yo}function am(i){return i*io}function lm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ia(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),g=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*d,a*c);break;case"XZX":i.set(a*d,l*x,l*g,a*c);break;case"YXY":i.set(l*g,a*d,l*x,a*c);break;case"ZYZ":i.set(l*x,l*g,a*d,a*c);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function a0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function l0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jc={DEG2RAD:Yo,RAD2DEG:io,generateUUID:br,clamp:Dt,euclideanModulo:Iu,mapLinear:$p,inverseLerp:Kp,lerp:Zo,damp:jp,pingpong:Qp,smoothstep:em,smootherstep:tm,randInt:nm,randFloat:im,randFloatSpread:sm,seededRandom:rm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:hm,normalize:l0,denormalize:a0},Ou=class Ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ou.prototype.isVector2=!0;var be=Ou,bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],p=r[o+0],g=r[o+1],x=r[o+2],A=r[o+3];if(h!==A||l!==p||c!==g||d!==x){let y=l*p+c*g+d*x+h*A;y<0&&(p=-p,g=-g,x=-x,A=-A,y=-y);let _=1-a;if(y<.9995){let S=Math.acos(y),I=Math.sin(S);_=Math.sin(_*S)/I,a=Math.sin(a*S)/I,l=l*_+p*a,c=c*_+g*a,d=d*_+x*a,h=h*_+A*a}else{l=l*_+p*a,c=c*_+g*a,d=d*_+x*a,h=h*_+A*a;let S=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=S,c*=S,d*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],p=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+d*h+l*g-c*p,e[t+1]=l*x+d*p+c*h-a*g,e[t+2]=c*x+d*g+a*p-l*h,e[t+3]=d*x-a*h-l*p-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),p=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*d*h+c*g*x,this._y=c*g*h-p*d*x,this._z=c*d*x+p*g*h,this._w=c*d*h-p*g*x;break;case"YXZ":this._x=p*d*h+c*g*x,this._y=c*g*h-p*d*x,this._z=c*d*x-p*g*h,this._w=c*d*h+p*g*x;break;case"ZXY":this._x=p*d*h-c*g*x,this._y=c*g*h+p*d*x,this._z=c*d*x+p*g*h,this._w=c*d*h-p*g*x;break;case"ZYX":this._x=p*d*h-c*g*x,this._y=c*g*h+p*d*x,this._z=c*d*x-p*g*h,this._w=c*d*h+p*g*x;break;case"YZX":this._x=p*d*h+c*g*x,this._y=c*g*h+p*d*x,this._z=c*d*x-p*g*h,this._w=c*d*h-p*g*x;break;case"XZY":this._x=p*d*h-c*g*x,this._y=c*g*h-p*d*x,this._z=c*d*x+p*g*h,this._w=c*d*h+p*g*x;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],p=n+a+h;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(d-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zu=class zu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zu.prototype.isVector3=!0;var J=zu,vh=new J,Vd=new bi,Bu=class Bu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],p=n[2],g=n[5],x=n[8],A=s[0],y=s[3],_=s[6],S=s[1],I=s[4],C=s[7],T=s[2],w=s[5],f=s[8];return r[0]=o*A+a*S+l*T,r[3]=o*y+a*I+l*w,r[6]=o*_+a*C+l*f,r[1]=c*A+d*S+h*T,r[4]=c*y+d*I+h*w,r[7]=c*_+d*C+h*f,r[2]=p*A+g*S+x*T,r[5]=p*y+g*I+x*w,r[8]=p*_+g*C+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,p=a*l-d*r,g=c*r-o*l,x=t*h+n*p+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/x;return e[0]=h*A,e[1]=(s*c-d*n)*A,e[2]=(a*n-s*o)*A,e[3]=p*A,e[4]=(d*t-s*l)*A,e[5]=(s*r-a*t)*A,e[6]=g*A,e[7]=(n*l-c*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bu.prototype.isMatrix3=!0;var bt=Bu,Mh=new bt,Wd=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jo]:{primaries:e,whitePoint:n,transfer:Qo,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Wt=um();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=ea("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dm=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sh(s[o].image)):r.push(Sh(s[o]))}else r=Sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var fm=0,bh=new J,$n=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Jn,o=Mr,a=Fi,l=si,c=i.DEFAULT_ANISOTROPY,d=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=br(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=xu;$n.DEFAULT_ANISOTROPY=1;var ku=class ku{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],g=l[5],x=l[9],A=l[2],y=l[6],_=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-A)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+A)<.1&&Math.abs(x+y)<.1&&Math.abs(c+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,C=(g+1)/2,T=(_+1)/2,w=(d+p)/4,f=(h+A)/4,M=(x+y)/4;return I>C&&I>T?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=f/n):C>T?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((y-x)*(y-x)+(h-A)*(h-A)+(p-d)*(p-d));return Math.abs(S)<.001&&(S=1),this.x=(y-x)/S,this.y=(h-A)/S,this.z=(p-d)/S,this.w=Math.acos((c+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ku.prototype.isVector4=!0;var Qt=ku,Hl=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new so(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uc=class uc{constructor(e,t,n,s,r,o,a,l,c,d,h,p,g,x,A,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,h,p,g,x,A,y)}set(e,t,n,s,r,o,a,l,c,d,h,p,g,x,A,y){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=d,_[10]=h,_[14]=p,_[3]=g,_[7]=x,_[11]=A,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*d,g=o*h,x=a*d,A=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=p-A*c,t[9]=-a*l,t[2]=A-p*c,t[6]=x+g*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*d,g=l*h,x=c*d,A=c*h;t[0]=p+A*a,t[4]=x*a-g,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=g*a-x,t[6]=A+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*d,g=l*h,x=c*d,A=c*h;t[0]=p-A*a,t[4]=-o*h,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*d,t[9]=A-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*d,g=o*h,x=a*d,A=a*h;t[0]=l*d,t[4]=x*c-g,t[8]=p*c+A,t[1]=l*h,t[5]=A*c+p,t[9]=g*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,g=o*c,x=a*l,A=a*c;t[0]=l*d,t[4]=A-p*h,t[8]=x*h+g,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=g*h+x,t[10]=p-A*h}else if(e.order==="XZY"){let p=o*l,g=o*c,x=a*l,A=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=p*h+A,t[5]=o*d,t[9]=g*h-x,t[2]=x*h-g,t[6]=a*d,t[10]=A*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,mm)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ts.crossVectors(n,hi),Ts.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ts.crossVectors(n,hi)),Ts.normalize(),tl.crossVectors(hi,Ts),s[0]=Ts.x,s[4]=tl.x,s[8]=hi.x,s[1]=Ts.y,s[5]=tl.y,s[9]=hi.y,s[2]=Ts.z,s[6]=tl.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],p=n[9],g=n[13],x=n[2],A=n[6],y=n[10],_=n[14],S=n[3],I=n[7],C=n[11],T=n[15],w=s[0],f=s[4],M=s[8],k=s[12],L=s[1],P=s[5],O=s[9],D=s[13],H=s[2],V=s[6],Z=s[10],X=s[14],ie=s[3],$=s[7],K=s[11],we=s[15];return r[0]=o*w+a*L+l*H+c*ie,r[4]=o*f+a*P+l*V+c*$,r[8]=o*M+a*O+l*Z+c*K,r[12]=o*k+a*D+l*X+c*we,r[1]=d*w+h*L+p*H+g*ie,r[5]=d*f+h*P+p*V+g*$,r[9]=d*M+h*O+p*Z+g*K,r[13]=d*k+h*D+p*X+g*we,r[2]=x*w+A*L+y*H+_*ie,r[6]=x*f+A*P+y*V+_*$,r[10]=x*M+A*O+y*Z+_*K,r[14]=x*k+A*D+y*X+_*we,r[3]=S*w+I*L+C*H+T*ie,r[7]=S*f+I*P+C*V+T*$,r[11]=S*M+I*O+C*Z+T*K,r[15]=S*k+I*D+C*X+T*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],p=e[10],g=e[14],x=e[3],A=e[7],y=e[11],_=e[15],S=l*g-c*p,I=a*g-c*h,C=a*p-l*h,T=o*g-c*d,w=o*p-l*d,f=o*h-a*d;return t*(A*S-y*I+_*C)-n*(x*S-y*T+_*w)+s*(x*I-A*T+_*f)-r*(x*C-A*w+y*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],p=e[10],g=e[11],x=e[12],A=e[13],y=e[14],_=e[15],S=t*a-n*o,I=t*l-s*o,C=t*c-r*o,T=n*l-s*a,w=n*c-r*a,f=s*c-r*l,M=d*A-h*x,k=d*y-p*x,L=d*_-g*x,P=h*y-p*A,O=h*_-g*A,D=p*_-g*y,H=S*D-I*O+C*P+T*L-w*k+f*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return e[0]=(a*D-l*O+c*P)*V,e[1]=(s*O-n*D-r*P)*V,e[2]=(A*f-y*w+_*T)*V,e[3]=(p*w-h*f-g*T)*V,e[4]=(l*L-o*D-c*k)*V,e[5]=(t*D-s*L+r*k)*V,e[6]=(y*C-x*f-_*I)*V,e[7]=(d*f-p*C+g*I)*V,e[8]=(o*O-a*L+c*M)*V,e[9]=(n*L-t*O-r*M)*V,e[10]=(x*w-A*C+_*S)*V,e[11]=(h*C-d*w-g*S)*V,e[12]=(a*k-o*P-l*M)*V,e[13]=(t*P-n*k+s*M)*V,e[14]=(A*I-x*T-y*S)*V,e[15]=(d*T-h*I+p*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,p=r*c,g=r*d,x=r*h,A=o*d,y=o*h,_=a*h,S=l*c,I=l*d,C=l*h,T=n.x,w=n.y,f=n.z;return s[0]=(1-(A+_))*T,s[1]=(g+C)*T,s[2]=(x-I)*T,s[3]=0,s[4]=(g-C)*w,s[5]=(1-(p+_))*w,s[6]=(y+S)*w,s[7]=0,s[8]=(x+I)*f,s[9]=(y-S)*f,s[10]=(1-(p+A))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Br.set(s[0],s[1],s[2]).length(),a=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let c=1/o,d=1/a,h=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=d,Ri.elements[5]*=d,Ri.elements[6]*=d,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,t.setFromRotationMatrix(Ri),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Si,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),g=(n+s)/(n-s),x,A;if(l)x=r/(o-r),A=o*r/(o-r);else if(a===Si)x=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===to)x=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Si,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),g=-(n+s)/(n-s),x,A;if(l)x=1/(o-r),A=o/(o-r);else if(a===Si)x=-2/(o-r),A=-(o+r)/(o-r);else if(a===to)x=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};uc.prototype.isMatrix4=!0;var qt=uc,Br=new J,Ri=new qt,pm=new J(0,0,0),mm=new J(1,1,1),Ts=new J,tl=new J,hi=new J,qd=new qt,Yd=new bi,ps=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ps.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gm=0,Zd=new J,kr=new bi,ls=new qt,nl=new J,ko=new J,xm=new J,_m=new bi,Jd=new J(1,0,0),$d=new J(0,1,0),Kd=new J(0,0,1),jd={type:"added"},ym={type:"removed"},Hr={type:"childadded",child:null},wh={type:"childremoved",child:null},Eh=!0,Th=!0,Nn=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new ps,n=new bi,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new bt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nl.copy(e):nl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(ko,nl,this.up):ls.lookAt(nl,ko,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(ls),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ym),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),p=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=e}};Nn.DEFAULT_UP=new J(0,1,0);var Ht=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let y=t.getJointPose(A,n),_=this._getHandJoint(c,A);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&p>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=Iu(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ah(o,r,e+1/3),this.g=Ah(o,r,e),this.b=Ah(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=c0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Wt.workingToColorSpace(Gn.copy(this),e),Math.round(Dt(Gn.r*255,0,255))*65536+Math.round(Dt(Gn.g*255,0,255))*256+Math.round(Dt(Gn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Dn){Wt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(cr),Ci.s===0&&(Ci.h=cr.h),cr.s===0&&(cr.h=Ci.h);let n=Zo(Ci.h,cr.h,t),s=Zo(Ci.s,cr.s,t),r=Zo(Ci.l,cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new et;et.NAMES=c0;var na=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ao=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new J,cs=new J,Rh=new J,hs=new J,Gr=new J,Vr=new J,Qd=new J,Ch=new J,Ih=new J,Ph=new J,Lh=new Qt,Dh=new Qt,Nh=new Qt,ia=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),cs.subVectors(n,t),Rh.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(cs),l=Ii.dot(Rh),c=cs.dot(cs),d=cs.dot(Rh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,g=(c*l-a*d)*p,x=(o*d-a*l)*p;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(o,hs.y),l.addScaledVector(a,hs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,n),Nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),cs.subVectors(e,t),Ii.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ii.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Gr.subVectors(s,n),Vr.subVectors(r,n),Ch.subVectors(e,n);let l=Gr.dot(Ch),c=Vr.dot(Ch);if(l<=0&&c<=0)return t.copy(n);Ih.subVectors(e,s);let d=Gr.dot(Ih),h=Vr.dot(Ih);if(d>=0&&h<=d)return t.copy(s);let p=l*h-d*c;if(p<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Gr,o);Ph.subVectors(e,r);let g=Gr.dot(Ph),x=Vr.dot(Ph);if(x>=0&&g<=x)return t.copy(r);let A=g*c-l*x;if(A<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Vr,a);let y=d*x-g*h;if(y<=0&&h-d>=0&&g-x>=0)return Qd.subVectors(r,s),a=(h-d)/(h-d+(g-x)),t.copy(s).addScaledVector(Qd,a);let _=1/(y+A+p);return o=A*_,a=p*_,t.copy(n).addScaledVector(Gr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ho),sl.subVectors(this.max,Ho),Wr.subVectors(e.a,Ho),Xr.subVectors(e.b,Ho),qr.subVectors(e.c,Ho),!Uh(Mm,Wr,Xr,qr,sl)))return!1;As.subVectors(Xr,Wr),Rs.subVectors(qr,Xr),hr.subVectors(Wr,qr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-hr.z,hr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,hr.z,0,-hr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-hr.y,hr.x,0];return Uh(t,Wr,Xr,qr,sl)?(rl.crossVectors(As,Rs),t=[rl.x,rl.y,rl.z],Uh(t,Wr,Xr,qr,sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new J,new J,new J,new J,new J,new J,new J,new J],Pi=new J,il=new wi,Wr=new J,Xr=new J,qr=new J,As=new J,Rs=new J,hr=new J,Ho=new J,sl=new J,rl=new J,ur=new J,Mm=[1,0,0,0,1,0,0,0,1];function Uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),d=n.dot(ur);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Sn=new J,ol=new be,Sm=0,bn=class extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=n0,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Pu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):a0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):l0(e,this.array)}};var lo=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},bm=new wi,Go=new J,Fh=new J,Is=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Fh)),this.expandByPoint(Go.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wm=0,Mi=new qt,Oh=new Nn,Yr=new J,ui=new wi,Vo=new wi,ki=new J,al=new J,ll=new J,_n=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yp(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,ui.min),ll.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(al.addVectors(ui.min,Vo.min),ll.addVectors(ui.max,Vo.max),ui.expandByPoint(al),ui.expandByPoint(ll)):(ui.expandByPoint(Vo.min),ui.expandByPoint(Vo.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ki.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ki));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)ki.fromBufferAttribute(a,c),l&&(Yr.fromBufferAttribute(e,c),ki.add(Yr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new J,l[k]=new J;let d=new J,h=new J,p=new J,g=new be,x=new be,A=new be,y=new J,_=new J;function S(k,L,P){c[k]=c[L]=c[P]=1,d.fromBufferAttribute(n,k),h.fromBufferAttribute(n,L),p.fromBufferAttribute(n,P),g.fromBufferAttribute(r,k),x.fromBufferAttribute(r,L),A.fromBufferAttribute(r,P),h.sub(d),p.sub(d),x.sub(g),A.sub(g);let O=1/(x.x*A.y-A.x*x.y);isFinite(O)&&(y.copy(h).multiplyScalar(A.y).addScaledVector(p,-x.y).multiplyScalar(O),_.copy(p).multiplyScalar(x.x).addScaledVector(h,-A.x).multiplyScalar(O),a[k].add(y),a[L].add(y),a[P].add(y),l[k].add(_),l[L].add(_),l[P].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let k=0,L=I.length;k<L;++k){let P=I[k],O=P.start,D=P.count;for(let H=O,V=Math.min(e.count,O+D);H<V;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let C=new J,T=new J,w=new J,f=new J;function M(k){w.fromBufferAttribute(s,k),f.copy(w);let L=a[k];C.copy(L),C.sub(w.multiplyScalar(w.dot(L))).normalize(),C.lengthSq()===0&&(Math.abs(f.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(f,C).normalize()),T.crossVectors(f,L);let O=T.dot(l[k])<0?-1:1;o.setXYZW(k,C.x,C.y,C.z,O)}for(let k=0,L=n.count;k<L;++k)c[k]&&M(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,d=new J,h=new J;if(e)for(let p=0,g=e.count;p<g;p+=3){let x=e.getX(p+0),A=e.getX(p+1),y=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,y),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,y),a.add(d),l.add(d),c.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ki.fromBufferAttribute(e,t),ki.normalize(),e.setXYZ(t,ki.x,ki.y,ki.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,h=a.normalized,p=new c.constructor(l.length*d),g=0,x=0;for(let A=0,y=l.length;A<y;A++){a.isInterleavedBufferAttribute?g=l[A]*a.data.stride+a.offset:g=l[A]*d;for(let _=0;_<d;_++)p[x++]=c[g++]}return new bn(p,d,h)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){let p=c[d],g=e(p,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){let g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let p=0,g=h.length;p<g;p++)d.push(h[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new J,Em=new J,Tm=new bt,Li=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zh.subVectors(n,t).cross(Em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tm.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Am=0,Ps=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=br(),this.name="",this.type="Material",this.blending=_o,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new J,Bh=new J,cl=new J,hl=new J,sa=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(cl),a=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),d=Math.abs(1-o*o),h,p,g,x;if(d>0)if(h=o*l-a,p=o*a-l,x=r*d,h>=0)if(p>=-x)if(p<=x){let A=1/d;h*=A,p*=A,g=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*l)+c;else p<=-x?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+p*(p+2*l)+c):p<=x?(h=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),g=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bh).addScaledVector(cl,p),g}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=e.x-o.x,p=e.y-o.y,g=e.z-o.z,x=t.x-o.x,A=t.y-o.y,y=t.z-o.z,_=n.x-o.x,S=n.y-o.y,I=n.z-o.z,C=Math.abs(l),T=Math.abs(c),w=Math.abs(d),f,M,k,L,P,O,D,H,V,Z,X,ie;if(C>=T&&C>=w?(k=l,O=h,V=x,ie=_,l>=0?(f=c,M=d,L=p,P=g,D=A,H=y,Z=S,X=I):(f=d,M=c,L=g,P=p,D=y,H=A,Z=I,X=S)):T>=w?(k=c,O=p,V=A,ie=S,c>=0?(f=d,M=l,L=g,P=h,D=y,H=x,Z=I,X=_):(f=l,M=d,L=h,P=g,D=x,H=y,Z=_,X=I)):(k=d,O=g,V=y,ie=I,d>=0?(f=l,M=c,L=h,P=p,D=x,H=A,Z=_,X=S):(f=c,M=l,L=p,P=h,D=A,H=x,Z=S,X=_)),k===0)return null;let $=f/k,K=M/k,we=1/k,Ge=L-$*O,me=P-K*O,b=D-$*V,m=H-K*V,ae=Z-$*ie,tt=X-K*ie,Ne=ae*m-tt*b,Ke=Ge*tt-me*ae,Gt=b*me-m*Ge;if(s){if(Ne<0||Ke<0||Gt<0)return null}else if((Ne<0||Ke<0||Gt<0)&&(Ne>0||Ke>0||Gt>0))return null;let at=Ne+Ke+Gt;if(at===0)return null;let yt=we*(Ne*O+Ke*V+Gt*ie);return(at>0?yt<0:yt>0)?null:this.at(yt/at,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ef=new qt,dr=new sa,ul=new Is,tf=new J,dl=new J,fl=new J,pl=new J,nf=new J,sf=new J,rf=new J,ml=new be,gl=new be,xl=new be,kh=new Qt,_l=new Qt,of=new J,yl=new J,It=class extends Nn{constructor(e=new _n,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){_l.setScalar(0);for(let c=0,d=o.length;c<d;c++){let h=l[c];h!==0&&(kh.fromBufferAttribute(o[c],t),a?_l.addScaledVector(kh,h):_l.addScaledVector(kh.sub(n),h))}n.add(_l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(ul.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ul,tf)===null||dr.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),dr.copy(e.ray).applyMatrix4(ef),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,A=p.length;x<A;x++){let y=p[x],_=o[y.materialIndex],S=Math.max(y.start,g.start),I=Math.min(a.count,Math.min(y.start+y.count,g.start+g.count));for(let C=S,T=I;C<T;C+=3){let w=a.getX(C),f=a.getX(C+1),M=a.getX(C+2);s=vl(this,_,e,n,c,d,h,w,f,M),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),A=Math.min(a.count,g.start+g.count);for(let y=x,_=A;y<_;y+=3){let S=a.getX(y),I=a.getX(y+1),C=a.getX(y+2);s=vl(this,o,e,n,c,d,h,S,I,C),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,A=p.length;x<A;x++){let y=p[x],_=o[y.materialIndex],S=Math.max(y.start,g.start),I=Math.min(l.count,Math.min(y.start+y.count,g.start+g.count));for(let C=S,T=I;C<T;C+=3){let w=C,f=C+1,M=C+2;s=vl(this,_,e,n,c,d,h,w,f,M),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),A=Math.min(l.count,g.start+g.count);for(let y=x,_=A;y<_;y+=3){let S=y,I=y+1,C=y+2;s=vl(this,o,e,n,c,d,h,S,I,C),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Rm(i,e,t,n,s,r,o,a){let l;if(e.side===Un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===gi,a),l===null)return null;yl.copy(a),yl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:i}}function vl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,dl),i.getVertexAttribute("position",l,fl),i.getVertexAttribute("position",c,pl);let d=Rm(i,e,t,n,dl,fl,pl,of);if(d){let h=new J;ia.getBarycoord(of,dl,fl,pl,h),s&&(i.getVertexAttribute("uv",a,ml),i.getVertexAttribute("uv",l,gl),i.getVertexAttribute("uv",c,xl),d.uv=new be().addScaledVector(ml,h.x).addScaledVector(gl,h.y).addScaledVector(xl,h.z)),r&&(i.getVertexAttribute("uv1",a,ml),i.getVertexAttribute("uv1",l,gl),i.getVertexAttribute("uv1",c,xl),d.uv1=new be().addScaledVector(ml,h.x).addScaledVector(gl,h.y).addScaledVector(xl,h.z)),o&&(i.getVertexAttribute("normal",a,nf),i.getVertexAttribute("normal",l,sf),i.getVertexAttribute("normal",c,rf),d.normal=new J().addScaledVector(nf,h.x).addScaledVector(sf,h.y).addScaledVector(rf,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new J,materialIndex:0};ia.getNormal(dl,fl,pl,p.normal),d.face=p,d.barycoord=h}return d}var ra=class extends $n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,d=dn,h,p){super(null,o,a,l,c,d,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new qt,af=new qt,Ml=[],lf=new wi,Cm=new qt,Wo=new It,Xo=new Is,ms=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),lf.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Xo.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),af.multiplyMatrices(n,Zr),Wo.matrixWorld=af,Wo.raycast(e,Ml);for(let o=0,a=Ml.length;o<a;o++){let l=Ml[o];l.instanceId=r,l.object=this,t.push(l)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,xc,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fr=new Is,Im=new be(.5,.5),Sl=new J,Ds=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],h=r[5],p=r[6],g=r[7],x=r[8],A=r[9],y=r[10],_=r[11],S=r[12],I=r[13],C=r[14],T=r[15];if(s[0].setComponents(c-o,g-d,_-x,T-S).normalize(),s[1].setComponents(c+o,g+d,_+x,T+S).normalize(),s[2].setComponents(c+a,g+h,_+A,T+I).normalize(),s[3].setComponents(c-a,g-h,_-A,T-I).normalize(),n)s[4].setComponents(l,p,y,C).normalize(),s[5].setComponents(c-l,g-p,_-y,T-C).normalize();else if(s[4].setComponents(c-l,g-p,_-y,T-C).normalize(),t===Si)s[5].setComponents(c+l,g+p,_+y,T+C).normalize();else if(t===to)s[5].setComponents(l,p,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=Im.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sl.x=s.normal.x>0?e.max.x:e.min.x,Sl.y=s.normal.y>0?e.max.y:e.min.y,Sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new qt,Vl=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oa=class extends $n{constructor(e=[],t=xs,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends $n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends $n{constructor(e,t,n=Ui,s,r,o,a=dn,l=dn,c,d=Wi,h=1){if(d!==Wi&&d!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends Di{constructor(e,t=Ui,n=xs,s,r,o=dn,a=dn,l,c=Wi){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class i extends _n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],h=[],p=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function x(A,y,_,S,I,C,T,w,f,M,k){let L=C/f,P=T/M,O=C/2,D=T/2,H=w/2,V=f+1,Z=M+1,X=0,ie=0,$=new J;for(let K=0;K<Z;K++){let we=K*P-D;for(let Ge=0;Ge<V;Ge++){let me=Ge*L-O;$[A]=me*S,$[y]=we*I,$[_]=H,c.push($.x,$.y,$.z),$[A]=0,$[y]=0,$[_]=w>0?1:-1,d.push($.x,$.y,$.z),h.push(Ge/f),h.push(1-K/M),X+=1}}for(let K=0;K<M;K++)for(let we=0;we<f;we++){let Ge=p+we+V*K,me=p+we+V*(K+1),b=p+(we+1)+V*(K+1),m=p+(we+1)+V*K;l.push(Ge,me,m),l.push(me,b,m),ie+=6}a.addGroup(g,ie,k),g+=ie,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ho=class i extends _n{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new J,d=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let g=n+h/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class i extends _n{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],p=[],g=[],x=0,A=[],y=n/2,_=0;S(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(d),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(g,2));function S(){let C=new J,T=new J,w=0,f=(t-e)/n;for(let M=0;M<=r;M++){let k=[],L=M/r,P=L*(t-e)+e;for(let O=0;O<=s;O++){let D=O/s,H=D*l+a,V=Math.sin(H),Z=Math.cos(H);T.x=P*V,T.y=-L*n+y,T.z=P*Z,h.push(T.x,T.y,T.z),C.set(V,f,Z).normalize(),p.push(C.x,C.y,C.z),g.push(D,1-L),k.push(x++)}A.push(k)}for(let M=0;M<s;M++)for(let k=0;k<r;k++){let L=A[k][M],P=A[k+1][M],O=A[k+1][M+1],D=A[k][M+1];(e>0||k!==0)&&(d.push(L,P,D),w+=3),(t>0||k!==r-1)&&(d.push(P,O,D),w+=3)}c.addGroup(_,w,0),_+=w}function I(C){let T=x,w=new be,f=new J,M=0,k=C===!0?e:t,L=C===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,y*L,0),p.push(0,L,0),g.push(.5,.5),x++;let P=x;for(let O=0;O<=s;O++){let H=O/s*l+a,V=Math.cos(H),Z=Math.sin(H);f.x=k*Z,f.y=y*L,f.z=k*V,h.push(f.x,f.y,f.z),p.push(0,L,0),w.x=V*.5+.5,w.y=Z*.5*L+.5,g.push(w.x,w.y),x++}for(let O=0;O<s;O++){let D=T+O,H=P+O;C===!0?d.push(H,H+1,D):d.push(H+1,H,D),M+=3}c.addGroup(_,M,C===!0?1:2),_+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Us=class i extends kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wl=class i extends _n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let I=new J,C=new J,T=new J;for(let w=0;w<t.length;w+=3)g(t[w+0],I),g(t[w+1],C),g(t[w+2],T),l(I,C,T,S)}function l(S,I,C,T){let w=T+1,f=[];for(let M=0;M<=w;M++){f[M]=[];let k=S.clone().lerp(C,M/w),L=I.clone().lerp(C,M/w),P=w-M;for(let O=0;O<=P;O++)O===0&&M===w?f[M][O]=k:f[M][O]=k.clone().lerp(L,O/P)}for(let M=0;M<w;M++)for(let k=0;k<2*(w-M)-1;k++){let L=Math.floor(k/2);k%2===0?(p(f[M][L+1]),p(f[M+1][L]),p(f[M][L])):(p(f[M][L+1]),p(f[M+1][L+1]),p(f[M+1][L]))}}function c(S){let I=new J;for(let C=0;C<r.length;C+=3)I.x=r[C+0],I.y=r[C+1],I.z=r[C+2],I.normalize().multiplyScalar(S),r[C+0]=I.x,r[C+1]=I.y,r[C+2]=I.z}function d(){let S=new J;for(let I=0;I<r.length;I+=3){S.x=r[I+0],S.y=r[I+1],S.z=r[I+2];let C=y(S)/2/Math.PI+.5,T=_(S)/Math.PI+.5;o.push(C,1-T)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let I=o[S+0],C=o[S+2],T=o[S+4],w=Math.max(I,C,T),f=Math.min(I,C,T);w>.9&&f<.1&&(I<.2&&(o[S+0]+=1),C<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function g(S,I){let C=S*3;I.x=e[C+0],I.y=e[C+1],I.z=e[C+2]}function x(){let S=new J,I=new J,C=new J,T=new J,w=new be,f=new be,M=new be;for(let k=0,L=0;k<r.length;k+=9,L+=6){S.set(r[k+0],r[k+1],r[k+2]),I.set(r[k+3],r[k+4],r[k+5]),C.set(r[k+6],r[k+7],r[k+8]),w.set(o[L+0],o[L+1]),f.set(o[L+2],o[L+3]),M.set(o[L+4],o[L+5]),T.copy(S).add(I).add(C).divideScalar(3);let P=y(T);A(w,L+0,S,P),A(f,L+2,I,P),A(M,L+4,C,P)}}function A(S,I,C,T){T<0&&S.x===1&&(o[I]=S.x-1),C.x===0&&C.z===0&&(o[I]=T/2/Math.PI+.5)}function y(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new qt;for(let g=0;g<=e;g++){let x=g/e;s[g]=this.getTangentAt(x,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Dt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Dt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends fi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,g=c-this.aY;l=p*d-g*h+this.aX,c=p*h+g*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends uo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let p=(o-r)/c-(a-r)/(c+d)+(a-o)/d,g=(a-o)/d-(l-o)/(d+h)+(l-a)/h;p*=d,g*=d,s(o,a,p,g)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var hf=new J,uf=new J,Hh=new Lu,Gh=new Lu,Vh=new Lu,ql=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),c=uf);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),g),A=Math.pow(h.distanceToSquared(p),g),y=Math.pow(p.distanceToSquared(d),g);A<1e-4&&(A=1),x<1e-4&&(x=A),y<1e-4&&(y=A),Hh.initNonuniformCatmullRom(c.x,h.x,p.x,d.x,x,A,y),Gh.initNonuniformCatmullRom(c.y,h.y,p.y,d.y,x,A,y),Vh.initNonuniformCatmullRom(c.z,h.z,p.z,d.z,x,A,y)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,h.x,p.x,d.x,this.tension),Gh.initCatmullRom(c.y,h.y,p.y,d.y,this.tension),Vh.initCatmullRom(c.z,h.z,p.z,d.z,this.tension));return n.set(Hh.calc(l),Gh.calc(l),Vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function df(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Pm(i,e){let t=1-i;return t*t*e}function Lm(i,e){return 2*(1-i)*i*e}function Dm(i,e){return i*i*e}function Jo(i,e,t,n){return Pm(i,e)+Lm(i,t)+Dm(i,n)}function Nm(i,e){let t=1-i;return t*t*t*e}function Um(i,e){let t=1-i;return 3*t*t*i*e}function Fm(i,e){return 3*(1-i)*i*i*e}function Om(i,e){return i*i*i*e}function $o(i,e,t,n,s){return Nm(i,e)+Um(i,t)+Fm(i,n)+Om(i,s)}var ca=class extends fi{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(e,s.x,r.x,o.x,a.x),$o(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends fi{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(e,s.x,r.x,o.x,a.x),$o(e,s.y,r.y,o.y,a.y),$o(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends fi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends fi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends fi{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends fi{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,l.x,c.x,d.x,h.x),df(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:ql,CubicBezierCurve:ca,CubicBezierCurve3:Yl,EllipseCurve:uo,LineCurve:ha,LineCurve3:Zl,QuadraticBezierCurve:ua,QuadraticBezierCurve3:Jl,SplineCurve:da}),$l=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fa=class extends $l{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ha(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ua(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ca(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new uo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class extends fa{constructor(e){super(e),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fa().fromJSON(s))}return this}};function zm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=h0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,h=l;for(let p=t;p<s;p+=t){let g=i[p],x=i[p+1];g<a&&(a=g),x<l&&(l=x),g>d&&(d=g),x>h&&(h=x)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return pa(r,o,t,a,l,c,0),o}function h0(i,e,t,n,s){let r;if(s===eg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ff(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ff(o/n|0,i[o],i[o+1],r);return r&&fo(r,r.next)&&(ga(r),r=r.next),r}function mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fo(t,t.next)||un(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Zm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?km(i,n,s,r):Bm(i)){e.push(l.i,i.i,c.i),ga(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hm(mr(i),e),pa(i,e,t,n,s,r,2)):o===2&&Gm(i,e,t,n,s,r):pa(mr(i),e,t,n,s,r,1);break}}}function Bm(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),h=Math.min(a,l,c),p=Math.max(s,r,o),g=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=p&&x.y>=h&&x.y<=g&&qo(s,a,r,l,o,c,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function km(i,e,t,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,p=o.y,g=Math.min(a,l,c),x=Math.min(d,h,p),A=Math.max(a,l,c),y=Math.max(d,h,p),_=$h(g,x,e,t,n),S=$h(A,y,e,t,n),I=i.prevZ,C=i.nextZ;for(;I&&I.z>=_&&C&&C.z<=S;){if(I.x>=g&&I.x<=A&&I.y>=x&&I.y<=y&&I!==s&&I!==o&&qo(a,d,l,h,c,p,I.x,I.y)&&un(I.prev,I,I.next)>=0||(I=I.prevZ,C.x>=g&&C.x<=A&&C.y>=x&&C.y<=y&&C!==s&&C!==o&&qo(a,d,l,h,c,p,C.x,C.y)&&un(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;I&&I.z>=_;){if(I.x>=g&&I.x<=A&&I.y>=x&&I.y<=y&&I!==s&&I!==o&&qo(a,d,l,h,c,p,I.x,I.y)&&un(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;C&&C.z<=S;){if(C.x>=g&&C.x<=A&&C.y>=x&&C.y<=y&&C!==s&&C!==o&&qo(a,d,l,h,c,p,C.x,C.y)&&un(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Hm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fo(n,s)&&d0(n,t,t.next,s)&&ma(n,s)&&ma(s,n)&&(e.push(n.i,t.i,s.i),ga(t),ga(t.next),t=i=s),t=t.next}while(t!==i);return mr(t)}function Gm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Km(o,a)){let l=f0(o,a);o=mr(o,o.next),l=mr(l,l.next),pa(o,e,t,n,s,r,0),pa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=h0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($m(c))}s.sort(Wm);for(let r=0;r<s.length;r++)t=Xm(s[r],t);return t}function Wm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Xm(i,e){let t=qm(i,e);if(!t)return e;let n=f0(t,i);return mr(n,n.next),mr(t,t.next)}function qm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(fo(i,t))return t;do{if(fo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&u0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ma(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&Ym(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function Ym(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function Zm(i,e,t,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $m(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function u0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function qo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&u0(i,e,t,n,s,r,o,a)}function Km(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jm(i,e)&&(ma(i,e)&&ma(e,i)&&Qm(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||fo(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fo(i,e){return i.x===e.x&&i.y===e.y}function d0(i,e,t,n){let s=wl(un(i,e,t)),r=wl(un(i,e,n)),o=wl(un(t,n,i)),a=wl(un(t,n,e));return!!(s!==r&&o!==a||s===0&&bl(i,t,e)||r===0&&bl(i,n,e)||o===0&&bl(t,i,n)||a===0&&bl(t,e,n))}function bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wl(i){return i>0?1:i<0?-1:0}function jm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&d0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ma(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function Qm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function f0(i,e){let t=Kh(i.i,i.x,i.y),n=Kh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ff(i,e,t,n){let s=Kh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function eg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jh=class{static triangulate(e,t,n=2){return zm(e,t,n)}},pr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];pf(e),mf(n,e);let o=e.length;t.forEach(pf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,mf(n,t[l]);let a=jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gs=class i extends _n{constructor(e=new qi([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:tg,I,C=!1,T,w,f,M;if(_){I=_.getSpacedPoints(d),C=!0,p=!1;let de=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(d,de),w=new J,f=new J,M=new J}p||(y=0,g=0,x=0,A=0);let k=a.extractPoints(c),L=k.shape,P=k.holes;!pr.isClockWise(L)&&(L=L.reverse());for(let de=0,pe=P.length;de<pe;de++){let Te=P[de];pr.isClockWise(Te)&&(P[de]=Te.reverse())}function D(de){let Te=10000000000000001e-36,Ie=de[0];for(let Ee=1;Ee<=de.length;Ee++){let lt=Ee%de.length,nt=de[lt],Pt=nt.x-Ie.x,zt=nt.y-Ie.y,ct=Pt*Pt+zt*zt,Y=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Ie.x),Math.abs(Ie.y)),Jt=Te*Y*Y;if(ct<=Jt){de.splice(lt,1),Ee--;continue}Ie=nt}}D(L),P.forEach(D);let H=P.length,V=L;for(let de=0;de<H;de++){let pe=P[de];L=L.concat(pe)}function Z(de,pe,Te){return pe||ft("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(pe,Te)}let X=L.length;function ie(de,pe,Te){let Ie,Ee,lt,nt=de.x-pe.x,Pt=de.y-pe.y,zt=Te.x-de.x,ct=Te.y-de.y,Y=nt*nt+Pt*Pt,Jt=nt*ct-Pt*zt;if(Math.abs(Jt)>Number.EPSILON){let Ae=Math.sqrt(Y),st=Math.sqrt(zt*zt+ct*ct),fe=pe.x-Pt/Ae,Et=pe.y+nt/Ae,it=Te.x-ct/st,mt=Te.y+zt/st,N=((it-fe)*ct-(mt-Et)*zt)/(nt*ct-Pt*zt);Ie=fe+nt*N-de.x,Ee=Et+Pt*N-de.y;let E=Ie*Ie+Ee*Ee;if(E<=2)return new be(Ie,Ee);lt=Math.sqrt(E/2)}else{let Ae=!1;nt>Number.EPSILON?zt>Number.EPSILON&&(Ae=!0):nt<-Number.EPSILON?zt<-Number.EPSILON&&(Ae=!0):Math.sign(Pt)===Math.sign(ct)&&(Ae=!0),Ae?(Ie=-Pt,Ee=nt,lt=Math.sqrt(Y)):(Ie=nt,Ee=Pt,lt=Math.sqrt(Y/2))}return new be(Ie/lt,Ee/lt)}let $=[];for(let de=0,pe=V.length,Te=pe-1,Ie=de+1;de<pe;de++,Te++,Ie++)Te===pe&&(Te=0),Ie===pe&&(Ie=0),$[de]=ie(V[de],V[Te],V[Ie]);let K=[],we,Ge=$.concat();for(let de=0,pe=H;de<pe;de++){let Te=P[de];we=[];for(let Ie=0,Ee=Te.length,lt=Ee-1,nt=Ie+1;Ie<Ee;Ie++,lt++,nt++)lt===Ee&&(lt=0),nt===Ee&&(nt=0),we[Ie]=ie(Te[Ie],Te[lt],Te[nt]);K.push(we),Ge=Ge.concat(we)}let me;if(y===0)me=pr.triangulateShape(V,P);else{let de=[],pe=[];for(let Te=0;Te<y;Te++){let Ie=Te/y,Ee=g*Math.cos(Ie*Math.PI/2),lt=x*Math.sin(Ie*Math.PI/2)+A;for(let nt=0,Pt=V.length;nt<Pt;nt++){let zt=Z(V[nt],$[nt],lt);Ke(zt.x,zt.y,-Ee),Ie===0&&de.push(zt)}for(let nt=0,Pt=H;nt<Pt;nt++){let zt=P[nt];we=K[nt];let ct=[];for(let Y=0,Jt=zt.length;Y<Jt;Y++){let Ae=Z(zt[Y],we[Y],lt);Ke(Ae.x,Ae.y,-Ee),Ie===0&&ct.push(Ae)}Ie===0&&pe.push(ct)}}me=pr.triangulateShape(de,pe)}let b=me.length,m=x+A;for(let de=0;de<X;de++){let pe=p?Z(L[de],Ge[de],m):L[de];C?(f.copy(T.normals[0]).multiplyScalar(pe.x),w.copy(T.binormals[0]).multiplyScalar(pe.y),M.copy(I[0]).add(f).add(w),Ke(M.x,M.y,M.z)):Ke(pe.x,pe.y,0)}for(let de=1;de<=d;de++)for(let pe=0;pe<X;pe++){let Te=p?Z(L[pe],Ge[pe],m):L[pe];C?(f.copy(T.normals[de]).multiplyScalar(Te.x),w.copy(T.binormals[de]).multiplyScalar(Te.y),M.copy(I[de]).add(f).add(w),Ke(M.x,M.y,M.z)):Ke(Te.x,Te.y,h/d*de)}for(let de=y-1;de>=0;de--){let pe=de/y,Te=g*Math.cos(pe*Math.PI/2),Ie=x*Math.sin(pe*Math.PI/2)+A;for(let Ee=0,lt=V.length;Ee<lt;Ee++){let nt=Z(V[Ee],$[Ee],Ie);Ke(nt.x,nt.y,h+Te)}for(let Ee=0,lt=P.length;Ee<lt;Ee++){let nt=P[Ee];we=K[Ee];for(let Pt=0,zt=nt.length;Pt<zt;Pt++){let ct=Z(nt[Pt],we[Pt],Ie);C?Ke(ct.x,ct.y+I[d-1].y,I[d-1].x+Te):Ke(ct.x,ct.y,h+Te)}}}ae(),tt();function ae(){let de=s.length/3;if(p){let pe=0,Te=X*pe;for(let Ie=0;Ie<b;Ie++){let Ee=me[Ie];Gt(Ee[2]+Te,Ee[1]+Te,Ee[0]+Te)}pe=d+y*2,Te=X*pe;for(let Ie=0;Ie<b;Ie++){let Ee=me[Ie];Gt(Ee[0]+Te,Ee[1]+Te,Ee[2]+Te)}}else{for(let pe=0;pe<b;pe++){let Te=me[pe];Gt(Te[2],Te[1],Te[0])}for(let pe=0;pe<b;pe++){let Te=me[pe];Gt(Te[0]+X*d,Te[1]+X*d,Te[2]+X*d)}}n.addGroup(de,s.length/3-de,0)}function tt(){let de=s.length/3,pe=0;Ne(V,pe),pe+=V.length;for(let Te=0,Ie=P.length;Te<Ie;Te++){let Ee=P[Te];Ne(Ee,pe),pe+=Ee.length}n.addGroup(de,s.length/3-de,1)}function Ne(de,pe){let Te=de.length;for(;--Te>=0;){let Ie=Te,Ee=Te-1;Ee<0&&(Ee=de.length-1);for(let lt=0,nt=d+y*2;lt<nt;lt++){let Pt=X*lt,zt=X*(lt+1),ct=pe+Ie+Pt,Y=pe+Ee+Pt,Jt=pe+Ee+zt,Ae=pe+Ie+zt;at(ct,Y,Jt,Ae)}}}function Ke(de,pe,Te){l.push(de),l.push(pe),l.push(Te)}function Gt(de,pe,Te){yt(de),yt(pe),yt(Te);let Ie=s.length/3,Ee=S.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);St(Ee[0]),St(Ee[1]),St(Ee[2])}function at(de,pe,Te,Ie){yt(de),yt(pe),yt(Ie),yt(pe),yt(Te),yt(Ie);let Ee=s.length/3,lt=S.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);St(lt[0]),St(lt[1]),St(lt[3]),St(lt[1]),St(lt[2]),St(lt[3])}function yt(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function St(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ng(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jh[s.type]().fromJSON(s)),new i(n,e.options)}},tg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new be(r,o),new be(a,l),new be(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],p=e[s*3],g=e[s*3+1],x=e[s*3+2],A=e[r*3],y=e[r*3+1],_=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-h),new be(p,1-x),new be(A,1-_)]:[new be(a,1-l),new be(d,1-h),new be(g,1-x),new be(y,1-_)]}};function ng(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ln=class i extends Wl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yi=class i extends _n{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,h=new J,p=new be,g=new J,x=new J,A=new J,y=0,_=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:y=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,g.x=_*1,g.y=-y,g.z=_*0,A.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:y=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,g.x=_*1,g.y=-y,g.z=_*0,x.copy(g),g.x+=A.x,g.y+=A.y,g.z+=A.z,g.normalize(),l.push(g.x,g.y,g.z),A.copy(x)}for(let S=0;S<=t;S++){let I=n+S*d*s,C=Math.sin(I),T=Math.cos(I);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*C,h.y=e[w].y,h.z=e[w].x*T,o.push(h.x,h.y,h.z),p.x=S/t,p.y=w/(e.length-1),a.push(p.x,p.y);let f=l[3*w+0]*C,M=l[3*w+1],k=l[3*w+0]*T;c.push(f,M,k)}}for(let S=0;S<t;S++)for(let I=0;I<e.length-1;I++){let C=I+S*e.length,T=C,w=C+e.length,f=C+e.length+1,M=C+1;r.push(T,w,M),r.push(f,M,w)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ei=class i extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=e/a,p=t/l,g=[],x=[],A=[],y=[];for(let _=0;_<d;_++){let S=_*p-o;for(let I=0;I<c;I++){let C=I*h-r;x.push(C,-S,0),A.push(0,0,1),y.push(I/a),y.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<a;S++){let I=S+c*_,C=S+c*(_+1),T=S+1+c*(_+1),w=S+1+c*_;g.push(I,C,w),g.push(C,T,w)}this.setIndex(g),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(A,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ni=class i extends _n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],h=new J,p=new J,g=[],x=[],A=[],y=[];for(let _=0;_<=n;_++){let S=[],I=_/n,C=o+I*a,T=e*Math.cos(C),w=Math.sqrt(e*e-T*T),f=0;_===0&&o===0?f=.5/t:_===n&&l===Math.PI&&(f=-.5/t);for(let M=0;M<=t;M++){let k=M/t,L=s+k*r;h.x=-w*Math.cos(L),h.y=T,h.z=w*Math.sin(L),x.push(h.x,h.y,h.z),p.copy(h).normalize(),A.push(p.x,p.y,p.z),y.push(k+f,1-I),S.push(c++)}d.push(S)}for(let _=0;_<n;_++)for(let S=0;S<t;S++){let I=d[_][S+1],C=d[_][S],T=d[_+1][S],w=d[_+1][S+1];(_!==0||o>0)&&g.push(I,C,w),(_!==n-1||l<Math.PI)&&g.push(C,T,w)}this.setIndex(g),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(A,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class i extends _n{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],p=new J,g=new J,x=new J;for(let A=0;A<=n;A++){let y=o+A/n*a;for(let _=0;_<=s;_++){let S=_/s*r;g.x=(e+t*Math.cos(y))*Math.cos(S),g.y=(e+t*Math.cos(y))*Math.sin(S),g.z=t*Math.sin(y),c.push(g.x,g.y,g.z),p.x=e*Math.cos(S),p.y=e*Math.sin(S),x.subVectors(g,p).normalize(),d.push(x.x,x.y,x.z),h.push(_/s),h.push(A/n)}}for(let A=1;A<=n;A++)for(let y=1;y<=s;y++){let _=(s+1)*A+y-1,S=(s+1)*(A-1)+y-1,I=(s+1)*(A-1)+y,C=(s+1)*A+y;l.push(_,S,C),l.push(S,I,C)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gf(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=wr(i[t]);for(let s in n)e[s]=n[s]}return e}function gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ig(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Du(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var p0={clone:wr,merge:Vn},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kl=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends Ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jl=class extends Ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function El(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*n-t;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),A=x*x,y=A*x,_=-p*y+2*p*A-p*x,S=(1+p)*y+(-1.5-2*p)*A+(-.5+p)*x+1,I=(-1-g)*y+(1.5+g)*A+.5*x,C=g*y-g*A;for(let T=0;T!==a;++T)r[T]=_*o[d+T]+S*o[c+T]+I*o[l+T]+C*o[h+T];return r}},tc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),h=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*h+o[l+p]*d;return r}},nc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let x=(n-t)/(s-t),A=1-x;for(let y=0;y!==a;++y)r[y]=o[c+y]*A+o[l+y]*x;return r}let p=a*2,g=e-1;for(let x=0;x!==a;++x){let A=o[c+x],y=o[l+x],_=g*p+x*2,S=h[_],I=h[_+1],C=e*p+x*2,T=d[C],w=d[C+1],f=ag(n,t,S,T,s);r[x]=m0(f,A,I,w,y)}return r}};function m0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function og(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ag(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=m0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=og(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),El(e.settings)&&(n.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case Bl:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;El(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;El(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Jp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,p=h-n,g=h+n;for(let x=0;x!==n;++x){let A=t[h+x];if(A!==t[p+x]||A!==t[g+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let g=0;g!==n;++g)t[p+g]=t[h+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,El(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _f(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Bl;var Os=class extends mi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ko;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="color";var rc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};rc.prototype.ValueTypeName="number";var oc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},xa=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends mi{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ko;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};ac.prototype.ValueTypeName="vector";var lc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=c.length;h<p;h+=2){let g=c[h],x=c[h+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new lc,cc=class{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_a=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wh=new qt,yf=new J,vf=new J,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=new J,Al=new bi,Hi=new J,gr=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,Al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tl,Al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new J,Mf=new be,Sf=new be,zn=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qh=class extends ya{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},Bs=class extends po{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},va=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends ya{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $r=-90,Kr=1,go=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn($r,Kr,e,t);s.layers=this.layers,this.add(s);let r=new zn($r,Kr,e,t);r.layers=this.layers,this.add(r);let o=new zn($r,Kr,e,t);o.layers=this.layers,this.add(o);let a=new zn($r,Kr,e,t);a.layers=this.layers,this.add(a);let l=new zn($r,Kr,e,t);l.layers=this.layers,this.add(l);let c=new zn($r,Kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,p,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},hc=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",lg=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",cg="[^"+Nu.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),ug=/(WCOD+)?/.source.replace("WCOD",cg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),pg=new RegExp("^"+hg+ug+dg+fg+"$"),mg=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],tu=class{constructor(e,t,n){let s=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){let t=pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(n)||Rl.includes(t.objectIndex)||Rl.includes(s)||Rl.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=tu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var bf=new qt,xr=class{constructor(e,t,n=0,s=1/0){this.ray=new sa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(e,t=!0,n=[]){return nu(e,this,n,t),n.sort(wf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nu(e[s],this,n,t);return n.sort(wf),n}};function wf(i,e){return i.distance-e.distance}function nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],e,t,!0)}}var Hu=class Hu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hu.prototype.isMatrix2=!0;var iu=Hu;function Fu(i,e,t,n){let s=gg(n);switch(t){case bu:return i*e;case xc:return i*e/s.components*s.byteLength;case _c:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case wu:return i*e*3/s.components*s.byteLength;case Fi:return i*e*4/s.components*s.byteLength;case vc:return i*e*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case wc:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case bc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case Tc:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Ra:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(i){switch(i){case si:case yu:return{byteLength:1,components:1};case yo:case vu:case xi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ui:case pc:case jn:return{byteLength:4,components:1};case Mu:case Su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function z0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bg(i){let e=new WeakMap;function t(l,c){let d=l.array,h=l.usage,p=d.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,d,h),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,d){let h=c.array,p=c.updateRanges;if(i.bindBuffer(d,l),p.length===0)i.bufferSubData(d,0,h);else{p.sort(s);let g=0;for(let x=1;x<p.length;x++){let A=p[g],y=p[x];y.start<=A.start+A.count+1?A.count=Math.max(A.count,y.start+y.count-A.start):(++g,p[g]=y)}p.length=g+1;for(let x=0,A=p.length;x<A;x++){let y=p[x];i.bufferSubData(d,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:o,update:a}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ANISOTROPY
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,Mx=`uniform sampler2D dfgLUT;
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
}`,Sx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,z1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,X1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,J1=`#define TOON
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
}`,$1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:wg,alphahash_pars_fragment:Eg,alphamap_fragment:Tg,alphamap_pars_fragment:Ag,alphatest_fragment:Rg,alphatest_pars_fragment:Cg,aomap_fragment:Ig,aomap_pars_fragment:Pg,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:Ng,beginnormal_vertex:Ug,bsdfs:Fg,iridescence_fragment:Og,bumpmap_pars_fragment:zg,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Gg,color_fragment:Vg,color_pars_fragment:Wg,color_pars_vertex:Xg,color_vertex:qg,common:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:$g,emissivemap_fragment:Kg,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:ex,envmap_fragment:tx,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ox,fog_pars_vertex:ax,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:dx,lights_lambert_pars_fragment:fx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:yx,lights_physical_fragment:vx,lights_physical_pars_fragment:Mx,lights_fragment_begin:Sx,lights_fragment_maps:bx,lights_fragment_end:wx,lightprobes_pars_fragment:Ex,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Ix,map_pars_fragment:Px,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Fx,morphcolor_vertex:Ox,morphnormal_vertex:zx,morphtarget_pars_vertex:Bx,morphtarget_vertex:kx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:$x,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:e1,dithering_fragment:t1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:a1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:h1,skinning_vertex:u1,skinnormal_vertex:d1,specularmap_fragment:f1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:_1,uv_pars_fragment:y1,uv_pars_vertex:v1,uv_vertex:M1,worldpos_vertex:S1,background_vert:b1,background_frag:w1,backgroundCube_vert:E1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:R1,depth_vert:C1,depth_frag:I1,distance_vert:P1,distance_frag:L1,equirect_vert:D1,equirect_frag:N1,linedashed_vert:U1,linedashed_frag:F1,meshbasic_vert:O1,meshbasic_frag:z1,meshlambert_vert:B1,meshlambert_frag:k1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:V1,meshnormal_frag:W1,meshphong_vert:X1,meshphong_frag:q1,meshphysical_vert:Y1,meshphysical_frag:Z1,meshtoon_vert:J1,meshtoon_frag:$1,points_vert:K1,points_frag:j1,shadow_vert:Q1,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},Da=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:yr});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===Mr&&(t.minFilter=Jn),new go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},th=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new go(1,10,null),this._boxMesh=new It(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xs||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(i,e,t){return new Da(i,{minFilter:Mr,generateMipmaps:e,type:xi,colorSpace:jo,depthBuffer:t})}function Mo(i,e,t){return new pi({name:i,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:Un,blending:yr,depthTest:!1,depthWrite:!1})}function x0(i){return Mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _0(i){return Mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i_=256,y0=256,s_=512,Wu=class{constructor(e){this._cubeMapGenerator=new th(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ia(6/r),16),i_),a=Math.min(2*o,y0),l=2/a,c=2/o,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nh(o,!1,!1),n.texture.minFilter=Jn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r_());let p=this._blurMaterial.uniforms;return p.envMap.value=h.texture,p.falloff.value=-.5/(d*d),p.level.value=Math.log2(h.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xs||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ia(s),y0),s_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function r_(){return Mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ki={basic:{uniforms:Vn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Vn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Vn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Vn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Vn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new et(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Vn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Vn([Xe.points,Xe.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Vn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Vn([Xe.common,Xe.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Vn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Vn([Xe.sprite,Xe.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:Vn([Xe.common,Xe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:Vn([Xe.lights,Xe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Ki.physical={uniforms:Vn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Qc={r:0,b:0,g:0},o_=new qt,B0=new bt;B0.set(-1,0,0,0,1,0,0,0,1);function a_(i,e,t,n,s,r){let o=new et(0),a=s===!0?0:1,l,c,d=null,h=0,p=null,g=new WeakMap,x=null;function A(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let f=w.mapping;(f===xs||f===ks||f===Sa||f===ba)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=y(T):w=e.get(w)}return w}function y(T){let w=T.background,f=g.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(T,f));let M=T.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==M){let k=w.image;if(!(k&&(w.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;x===null&&(x=new Wu(i)),f.renderTarget=x.fromTexture(w,M,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function _(T){let w=!1,f=A(T);f===null?I(o,a):f&&f.isColor&&(I(f,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,w){let f=A(w);f&&f.isCubeTexture?(c===void 0&&(c=new It(new di(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:wr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,k,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(B0),c.material.toneMapped=Wt.getTransfer(f.colorSpace)!==Kt,(d!==f||h!==f.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new It(new Ei(2,2),new pi({name:"BackgroundMaterial",uniforms:wr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(f.colorSpace)!==Kt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function I(T,w){T.getRGB(Qc,Du(i)),t.buffers.color.setClear(Qc.r,Qc.g,Qc.b,w,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,I(o,a)},render:_,addToRenderList:S,dispose:C}}function l_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(P,O,D,H,V){let Z=!1,X=h(P,H,D,O);r!==X&&(r=X,c(r.object)),Z=g(P,H,D,V),Z&&x(P,H,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,C(P,O,D,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function h(P,O,D,H){let V=H.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let X=P.isInstancedMesh===!0?P.id:0,ie=Z[X];ie===void 0&&(ie={},Z[X]=ie);let $=ie[D.id];$===void 0&&($={},ie[D.id]=$);let K=$[V];return K===void 0&&(K=p(l()),$[V]=K),K}function p(P){let O=[],D=[],H=[];for(let V=0;V<t;V++)O[V]=0,D[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:H,object:P,attributes:{},index:null}}function g(P,O,D,H){let V=r.attributes,Z=O.attributes,X=0,ie=D.getAttributes();for(let $ in ie)if(ie[$].location>=0){let we=V[$],Ge=Z[$];if(Ge===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Ge=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Ge=P.instanceColor)),we===void 0||we.attribute!==Ge||Ge&&we.data!==Ge.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function x(P,O,D,H){let V={},Z=O.attributes,X=0,ie=D.getAttributes();for(let $ in ie)if(ie[$].location>=0){let we=Z[$];we===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(we=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(we=P.instanceColor));let Ge={};Ge.attribute=we,we&&we.data&&(Ge.data=we.data),V[$]=Ge,X++}r.attributes=V,r.attributesNum=X,r.index=H}function A(){let P=r.newAttributes;for(let O=0,D=P.length;O<D;O++)P[O]=0}function y(P){_(P,0)}function _(P,O){let D=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;D[P]=1,H[P]===0&&(i.enableVertexAttribArray(P),H[P]=1),V[P]!==O&&(i.vertexAttribDivisor(P,O),V[P]=O)}function S(){let P=r.newAttributes,O=r.enabledAttributes;for(let D=0,H=O.length;D<H;D++)O[D]!==P[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function I(P,O,D,H,V,Z,X){X===!0?i.vertexAttribIPointer(P,O,D,V,Z):i.vertexAttribPointer(P,O,D,H,V,Z)}function C(P,O,D,H){A();let V=H.attributes,Z=D.getAttributes(),X=O.defaultAttributeValues;for(let ie in Z){let $=Z[ie];if($.location>=0){let K=V[ie];if(K===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let we=K.normalized,Ge=K.itemSize,me=e.get(K);if(me===void 0)continue;let b=me.buffer,m=me.type,ae=me.bytesPerElement,tt=m===i.INT||m===i.UNSIGNED_INT||K.gpuType===pc;if(K.isInterleavedBufferAttribute){let Ne=K.data,Ke=Ne.isInterleavedBuffer===!0?Ne.stride:Ne.itemSize,Gt=K.offset;if(Ne.isInstancedInterleavedBuffer||Ne.isInstancedBufferAttribute){for(let at=0;at<$.locationSize;at++)_($.location+at,Ne.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let at=0;at<$.locationSize;at++)y($.location+at);i.bindBuffer(i.ARRAY_BUFFER,b);for(let at=0;at<$.locationSize;at++)I($.location+at,Ge/$.locationSize,m,we,Ke*ae,(Gt+Ge/$.locationSize*at)*ae,tt)}else{if(K.isInstancedBufferAttribute){for(let Ne=0;Ne<$.locationSize;Ne++)_($.location+Ne,K.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ne=0;Ne<$.locationSize;Ne++)y($.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,b);for(let Ne=0;Ne<$.locationSize;Ne++)I($.location+Ne,Ge/$.locationSize,m,we,Ge*ae,Ge/$.locationSize*Ne*ae,tt)}}else if(X!==void 0){let we=X[ie];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv($.location,we);break;case 3:i.vertexAttrib3fv($.location,we);break;case 4:i.vertexAttrib4fv($.location,we);break;default:i.vertexAttrib1fv($.location,we)}}}}S()}function T(){k();for(let P in n){let O=n[P];for(let D in O){let H=O[D];for(let V in H){let Z=H[V];for(let X in Z)d(Z[X].object),delete Z[X];delete H[V]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let D in O){let H=O[D];for(let V in H){let Z=H[V];for(let X in Z)d(Z[X].object),delete Z[X];delete H[V]}}delete n[P.id]}function f(P){for(let O in n){let D=n[O];for(let H in D){let V=D[H];if(V[P.id]===void 0)continue;let Z=V[P.id];for(let X in Z)d(Z[X].object),delete Z[X];delete V[P.id]}}}function M(P){for(let O in n){let D=n[O],H=P.isInstancedMesh===!0?P.id:0,V=D[H];if(V!==void 0){for(let Z in V){let X=V[Z];for(let ie in X)d(X[ie].object),delete X[ie];delete V[Z]}delete D[H],Object.keys(D).length===0&&delete n[O]}}}function k(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:A,enableAttribute:y,disableUnusedAttributes:S}}function c_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let p=0;for(let g=0;g<d;g++)p+=c[g];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function h_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Fi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let M=f===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==si&&f!==jn&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(xt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:A,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:C,maxSamples:T,samples:w}}function u_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let g=h.length!==0||p||n!==0||s;return s=p,n=h.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,g){let x=h.clippingPlanes,A=h.clipIntersection,y=h.clipShadows,_=i.get(h);if(!s||x===null||x.length===0||r&&!y)r?d(null):c();else{let S=r?0:n,I=S*4,C=_.clippingState||null;l.value=C,C=d(x,p,I,g);for(let T=0;T!==I;++T)C[T]=t[T];_.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,g,x){let A=h!==null?h.length:0,y=null;if(A!==0){if(y=l.value,x!==!0||y===null){let _=g+A*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(y===null||y.length<_)&&(y=new Float32Array(_));for(let I=0,C=g;I!==A;++I,C+=4)o.copy(h[I]).applyMatrix4(S,a),o.normal.toArray(y,C),y[C+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}var v0=256,d_=3,f_=20,k0=256,H0=16,p_=3,m_=new J,g_=new et,ih=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new th(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=m_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(g_));let y=new go(n,s,d);return y.position.copy(a),y.update(l,e),l.autoClear=h,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=x,e.background=A,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v0,Ia(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===ks?this._setSize(e.image.length===0?v0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nh(e,!1,!1),n=Math.log2(e)-d_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=__());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/H0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-p_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(k0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function x_(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${k0}u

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
	`)}function __(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:H0}},`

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
	`)}function y_(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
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
	`)}function v_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===Sa||g===ba)if(e.has(p)){let x=e.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let A=new Da(x.height);return A.fromEquirectangularTexture(i,p),e.set(p,A),p.addEventListener("dispose",c),a(A.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===Sa||g===ba,A=g===xs||g===ks;if(x||A){let y=t.get(p),_=y!==void 0?y.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new ih(i)),y=x?n.fromEquirectangular(p,y):n.fromCubemap(p,y),y.texture.pmremVersion=p.pmremVersion,t.set(p,y),y.texture;if(y!==void 0)return y.texture;{let S=p.image;return x&&S&&S.height>0||A&&S&&l(S)?(n===null&&(n=new ih(i)),y=x?n.fromEquirectangular(p):n.fromCubemap(p),y.texture.pmremVersion=p.pmremVersion,t.set(p,y),p.addEventListener("dispose",d),y.texture):null}}}return p}function a(p,g){return g===Sa?p.mapping=xs:g===ba&&(p.mapping=ks),p}function l(p){let g=0,x=6;for(let A=0;A<x;A++)p[A]!==void 0&&g++;return g===x}function c(p){let g=p.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(p){let g=p.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function M_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vi("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let A=r.get(x);A&&(e.remove(A),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,A){return s[A.id]!==void 0||(A.addEventListener("dispose",a),s[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function d(x){let A=x.attributes;for(let y in A)e.update(A[y],i.ARRAY_BUFFER)}function h(x){let A=x.index,y=x.attributes.position,_=0;if(y===void 0)return;let S=A!==null?A.count:y.count-1,I=y.count>=65535?co:lo,C=new I(Math.ceil(S/3)*6,1),T=C.array;if(A!==null){let f=A.array;_=A.version;for(let M=0,k=0;M<S;M+=3){let L=f[M+0],P=f[M+1],O=f[M+2];T[k++]=L,T[k++]=P,T[k++]=P,T[k++]=O,T[k++]=O,T[k++]=L}}else{_=y.version;for(let f=0,M=0;f<S;f+=3){let k=f+0,L=f+1,P=f+2;T[M++]=k,T[M++]=L,T[M++]=L,T[M++]=P,T[M++]=P,T[M++]=k}}C.version=_;let w=r.get(x);w&&e.remove(w),r.set(x,C)}function p(x){let A=r.get(x);if(A){let y=x.index;y!==null&&A.version<y.version&&h(x)}else h(x);return r.get(x)}function g(){for(let x in s){let A=s[x].deref();A!==void 0&&l(A)}}return{get:c,update:d,getWireframeAttribute:p,dispose:g}}function b_(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*o),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let A=0;for(let y=0;y<g;y++)A+=p[y];t.update(A,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function w_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,e,t){let n=new WeakMap,s=new Qt;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==h){let k=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",k)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;g===!0&&(I=1),x===!0&&(I=2),A===!0&&(I=3);let C=a.attributes.position.count*I,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let w=new Float32Array(C*T*4*h),f=new ta(w,C,T,h);f.type=jn,f.needsUpdate=!0;let M=I*4;for(let L=0;L<h;L++){let P=y[L],O=_[L],D=S[L],H=C*T*4*L;for(let V=0;V<P.count;V++){let Z=V*M;g===!0&&(s.fromBufferAttribute(P,V),w[H+Z+0]=s.x,w[H+Z+1]=s.y,w[H+Z+2]=s.z,w[H+Z+3]=0),x===!0&&(s.fromBufferAttribute(O,V),w[H+Z+4]=s.x,w[H+Z+5]=s.y,w[H+Z+6]=s.z,w[H+Z+7]=0),A===!0&&(s.fromBufferAttribute(D,V),w[H+Z+8]=s.x,w[H+Z+9]=s.y,w[H+Z+10]=s.z,w[H+Z+11]=D.itemSize===4?s.w:1)}}p={count:h,texture:f,size:new be(C,T)},n.set(a,p),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let A=0;A<c.length;A++)g+=c[A];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function T_(i,e,t,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,h=c.geometry,p=e.get(c,h);if(r.get(p)!==d&&(e.update(p),r.set(p,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return p}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var A_={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function R_(i,e,t,n,s,r){let o=new Kn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new _n;d.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new It(d,h),g=new va(-1,1,1,-1,0,1),x=null,A=null,y=!1,_,S=null,I=[],C=!1,T=performance.now();this.setSize=function(w,f){o.setSize(w,f),a!==null&&a.setSize(w,f),l!==null&&l.setSize(w,f);for(let M=0;M<I.length;M++){let k=I[M];k.setSize&&k.setSize(w,f)}},this.setEffects=function(w){I=w,C=I.length>0&&I[0].isRenderPass===!0;let f=o.width,M=o.height;I.length>0&&a===null&&(a=new Kn(f,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(f,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&I.some(L=>L.needsDepthTexture===!0);k!==(o.depthTexture!==null)&&(k===!0&&c===null&&(c=new Di(f,M),r===!0&&(c.format=Ji,c.type=Sr)),o.dispose(),o.depthTexture=k?c:null,o.resolveDepthBuffer=k,o.storeMultisampledDepthBuffer=k);for(let L=0;L<I.length;L++){let P=I[L];P.setSize&&P.setSize(f,M),k&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,f){if(y||w.toneMapping===Zi&&I.length===0)return!1;if(S=f,f!==null){let M=f.width,k=f.height;(o.width!==M||o.height!==k)&&this.setSize(M,k)}return C===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=Zi,!0},this.hasRenderPass=function(){return C},this.end=function(w){w.toneMapping=_,y=!0;let f=performance.now(),M=(f-T)/1e3;T=f;let k=o,L=a;for(let P=0;P<I.length;P++){let O=I[P];O.enabled!==!1&&(O.render(w,L,k,M),O.needsSwap!==!1&&(k=L,L=L===a?l:a))}if(x!==w.outputColorSpace||A!==w.toneMapping){x=w.outputColorSpace,A=w.toneMapping,h.defines={},Wt.getTransfer(x)===Kt&&(h.defines.SRGB_TRANSFER="");let P=A_[A];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=k.texture,w.setRenderTarget(S),w.render(p,g),S=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var G0=new $n,V0=new Di(1,1),W0=new aa(1),X0=new ta,q0=new Gl,Y0=new oa,M0=[],S0=[],b0=new Float32Array(16),w0=new Float32Array(9),E0=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=M0[s];if(r===void 0&&(r=new Float32Array(s),M0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rh(i,e){let t=S0[e];t===void 0&&(t=new Int32Array(e),S0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;E0.set(n),i.uniformMatrix2fv(this.addr,!1,E0),In(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;w0.set(n),i.uniformMatrix3fv(this.addr,!1,w0),In(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;b0.set(n),i.uniformMatrix4fv(this.addr,!1,b0),In(t,n)}}function F_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function oh(i){return i.version===0&&(i.compareFunction=Au,i.needsUpdate=!0),i}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oh(V0):r=G0,t.setTexture2D(e||r,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||q0,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oh(W0):r=Y0,t.setTextureCube(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||X0,s)}function Z_(i){switch(i){case 5126:return C_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return z_;case 35669:case 35673:return B_;case 5125:return k_;case 36294:return H_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function J_(i,e){i.uniform1fv(this.addr,e)}function $_(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function K_(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function Q_(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ey(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ty(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ny(i,e){i.uniform1iv(this.addr,e)}function iy(i,e){i.uniform2iv(this.addr,e)}function sy(i,e){i.uniform3iv(this.addr,e)}function ry(i,e){i.uniform4iv(this.addr,e)}function oy(i,e){i.uniform1uiv(this.addr,e)}function ay(i,e){i.uniform2uiv(this.addr,e)}function ly(i,e){i.uniform3uiv(this.addr,e)}function cy(i,e){i.uniform4uiv(this.addr,e)}function hy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=oh(V0):o=G0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function uy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||q0,r[o])}function dy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=oh(W0):o=Y0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function fy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||X0,r[o])}function py(i){switch(i){case 5126:return J_;case 35664:return $_;case 35665:return K_;case 35666:return j_;case 35674:return Q_;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function T0(i,e){i.seq.push(e),i.map[e.id]=e}function my(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),o=Gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){T0(t,c===void 0?new Xu(a,i,e):new qu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Yu(a),T0(t,h)),t=h}}}var vo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);my(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function A0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gy=37297,xy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var R0=new bt;function yy(i){Wt._getMatrix(R0,Wt.workingColorSpace,i);let e=`mat3( ${R0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function C0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_y(i.getShaderSource(e),a)}else return r}function vy(i,e){let t=yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var My={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[Ma]:"Neutral",[mu]:"Custom"};function Sy(i,e){let t=My[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new J;function by(){Wt.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),e=eh.y.toFixed(4),t=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function La(i){return i!==""}function I0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function P0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(Ay,Ry)}function Ry(i,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(i){return i.replace(Cy,Iy)}function Iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Py={[_r]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};function Ly(i){return Py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[ks]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function Fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ly(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ny(t),h=Fy(t),p=wy(t),g=Ey(r),x=s.createProgram(),A,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(La).join(`
`),A.length>0&&(A+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(La).join(`
`),y.length>0&&(y+=`
`)):(A=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),y=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Nt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),by(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=Zu(o),o=I0(o,t),o=P0(o,t),a=Zu(a),a=I0(a,t),a=P0(a,t),o=L0(o),a=L0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,A=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,y=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let S=_+A+o,I=_+y+a,C=A0(s,s.VERTEX_SHADER,S),T=A0(s,s.FRAGMENT_SHADER,I);s.attachShader(x,C),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(L){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(C)||"",D=s.getShaderInfoLog(T)||"",H=P.trim(),V=O.trim(),Z=D.trim(),X=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,T);else{let $=C0(s,C,"vertex"),K=C0(s,T,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+$+`
`+K)}else H!==""?xt("WebGLProgram: Program Info Log:",H):(V===""||Z==="")&&(ie=!1);ie&&(L.diagnostics={runnable:X,programLog:H,vertexShader:{log:V,prefix:A},fragmentShader:{log:Z,prefix:y}})}s.deleteShader(C),s.deleteShader(T),f=new vo(s,x),M=Ty(s,x)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(x,gy)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var zy=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $u(e),t.set(e,n)),n}},$u=class{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}};function By(i){return i===Hs||i===Ra||i===Ca}function ky(i,e,t,n,s,r){let o=new ro,a=new Ju,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,M,k,L,P,O){let D=L.fog,H=P.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?L.environment:null,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,X=e.get(f.envMap||V,Z),ie=p[f.type],$=n.precision;f.precision!==null&&($=n.getMaxPrecision(f.precision),$!==f.precision&&xt("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=K!==void 0?K.length:0,Ge=0;H.morphAttributes.position!==void 0&&(Ge=1),H.morphAttributes.normal!==void 0&&(Ge=2),H.morphAttributes.color!==void 0&&(Ge=3);let me,b,m,ae;if(ie){let Ce=Ki[ie];me=Ce.vertexShader,b=Ce.fragmentShader}else{me=f.vertexShader,b=f.fragmentShader;let Ce=a.getVertexShaderStage(f),At=a.getFragmentShaderStage(f);a.update(f,Ce,At),m=Ce.id,ae=At.id}let tt=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),Ke=P.isInstancedMesh===!0,Gt=P.isBatchedMesh===!0,at=!!f.map,yt=!!f.matcap,St=!!X,de=St&&X.isPMREMTexture===!0,pe=!!f.aoMap,Te=!!f.lightMap,Ie=!!f.bumpMap&&f.wireframe===!1,Ee=!!f.normalMap,lt=!!f.displacementMap,nt=!!f.emissiveMap,Pt=!!f.metalnessMap,zt=!!f.roughnessMap,ct=f.anisotropy>0,Y=f.clearcoat>0,Jt=f.diffuseRoughness>0,Ae=f.dispersion>0,st=f.retroreflectivity>0,fe=f.iridescence>0,Et=f.sheen>0,it=f.transmission>0,mt=ct&&!!f.anisotropyMap,N=Y&&!!f.clearcoatMap,E=Y&&!!f.clearcoatNormalMap,te=Y&&!!f.clearcoatRoughnessMap,_e=Jt&&!!f.diffuseRoughnessMap,ue=fe&&!!f.iridescenceMap,Fe=fe&&!!f.iridescenceThicknessMap,Oe=Et&&!!f.sheenColorMap,ce=Et&&!!f.sheenRoughnessMap,le=!!f.specularMap,Ue=!!f.specularColorMap,qe=!!f.specularIntensityMap,G=it&&!!f.transmissionMap,oe=it&&!!f.thicknessMap,ve=!!f.gradientMap,Pe=!!f.alphaMap,Le=f.alphaTest>0,ge=!!f.alphaHash,ut=!!f.extensions,Me=Zi;f.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Tt=de?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Qe={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:me,fragmentShader:b,defines:f.defines,customVertexShaderID:m,customFragmentShaderID:ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:Gt,batchingColor:Gt&&P._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&P.instanceColor!==null,instancingMorph:Ke&&P.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:at,matcap:yt,envMap:St,envMapMode:St&&X.mapping,envMapPMREM:de,envMapMaxLod:de?Tt.length-1:null,envMapSize:de?Tt[0].width:null,aoMap:pe,lightMap:Te,bumpMap:Ie,normalMap:Ee,displacementMap:lt,emissiveMap:nt,normalMapObjectSpace:Ee&&f.normalMapType===Jf,normalMapTangentSpace:Ee&&f.normalMapType===Kc,packedNormalMap:Ee&&f.normalMapType===Kc&&By(f.normalMap.format),metalnessMap:Pt,roughnessMap:zt,anisotropy:ct,anisotropyMap:mt,clearcoat:Y,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:te,diffuseRoughness:Jt,diffuseRoughnessMap:_e,dispersion:Ae,retroreflection:st,iridescence:fe,iridescenceMap:ue,iridescenceThicknessMap:Fe,sheen:Et,sheenColorMap:Oe,sheenRoughnessMap:ce,specularMap:le,specularColorMap:Ue,specularIntensityMap:qe,transmission:it,transmissionMap:G,thicknessMap:oe,gradientMap:ve,opaque:f.transparent===!1&&f.blending===_o&&f.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Le,alphaHash:ge,combine:f.combine,mapUv:at&&g(f.map.channel),aoMapUv:pe&&g(f.aoMap.channel),lightMapUv:Te&&g(f.lightMap.channel),bumpMapUv:Ie&&g(f.bumpMap.channel),normalMapUv:Ee&&g(f.normalMap.channel),displacementMapUv:lt&&g(f.displacementMap.channel),emissiveMapUv:nt&&g(f.emissiveMap.channel),metalnessMapUv:Pt&&g(f.metalnessMap.channel),roughnessMapUv:zt&&g(f.roughnessMap.channel),anisotropyMapUv:mt&&g(f.anisotropyMap.channel),clearcoatMapUv:N&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(f.sheenRoughnessMap.channel),specularMapUv:le&&g(f.specularMap.channel),specularColorMapUv:Ue&&g(f.specularColorMap.channel),specularIntensityMapUv:qe&&g(f.specularIntensityMap.channel),transmissionMapUv:G&&g(f.transmissionMap.channel),thicknessMapUv:oe&&g(f.thicknessMap.channel),alphaMapUv:Pe&&g(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ee||ct),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(at||Pe),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&Ee===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:at&&f.map.isVideoTexture===!0&&Wt.getTransfer(f.map.colorSpace)===Kt,decodeVideoTextureEmissive:nt&&f.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(f.emissiveMap.colorSpace)===Kt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===tn,flipSided:f.side===Un,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ut&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&f.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function A(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let k in f.defines)M.push(k),M.push(f.defines[k]);return f.isRawShaderMaterial===!1&&(y(M,f),_(M,f)),M.push(f.customProgramCacheKey),M.join()}function y(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function _(f,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let M=p[f.type],k;if(M){let L=Ki[M];k=p0.clone(L.uniforms)}else k=f.uniforms;return k}function I(f,M){let k=d.get(M);return k!==void 0?++k.usedTimes:(k=new Oy(i,M,f,s),c.push(k),d.set(M,k)),k}function C(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){a.remove(f)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:A,getUniforms:S,acquireProgram:I,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:w}}function Hy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function N0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function U0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,A,y,_){let S=i[e];return S===void 0?(S={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:A,renderOrder:p.renderOrder,z:y,group:_},i[e]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=x,S.materialVariant=o(p),S.groupOrder=A,S.renderOrder=p.renderOrder,S.z=y,S.group=_),e++,S}function l(p,g,x,A,y,_,S){S.reversedDepth===!0&&(y=-y);let I=a(p,g,x,A,y,_);x.transmission>0?n.push(I):x.transparent===!0?s.push(I):t.push(I)}function c(p,g,x,A,y,_){let S=a(p,g,x,A,y,_);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function d(p,g){t.length>1&&t.sort(p||Gy),n.length>1&&n.sort(g||N0),s.length>1&&s.sort(g||N0)}function h(){for(let p=e,g=i.length;p<g;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function Vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new U0,i.set(n,[o])):s>=r.length?(o=new U0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new et};break;case"SpotLight":t={position:new J,direction:new J,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function Xy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qy=0;function Yy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zy(i){let e=new Wy,t=Xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new qt,o=new qt;function a(c){let d=0,h=0,p=0,g=0,x=0,A=0,y=0,_=0,S=0,I=0,C=0,T=0,w=0,f=0,M=0,k=0;c.sort(Yy);for(let P=0,O=c.length;P<O;P++){let D=c[P],H=D.color,V=D.intensity,Z=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hs?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=H.r*V,h+=H.g*V,p+=H.b*V;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,K=t.get(D);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=X;let we=$.getViewportCount();for(let Ge=0;Ge<we;Ge++)n.sunShadowMatrix[A+Ge]=$.getMatrix(Ge),n.sunShadowCascade[A+Ge]=$._cascadeData[Ge];A+=we,x++}n.sun[g]=ie,g++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,K=t.get(D);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.directionalShadow[y]=K,n.directionalShadowMap[y]=X,n.directionalShadowMatrix[y]=D.shadow.matrix,T++}n.directional[y]=ie,y++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(H).multiplyScalar(V),ie.distance=Z,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,n.spot[S]=ie;let $=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,$.updateMatrices(D),D.castShadow&&k++),n.spotLightMatrix[S]=$.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=X,f++}S++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(H).multiplyScalar(V),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),n.rectArea[I]=ie,I++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let $=D.shadow,K=t.get(D);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,n.pointShadow[_]=K,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=D.shadow.matrix,w++}n.point[_]=ie,_++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar(V),ie.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[C]=ie,C++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;let L=n.hash;(L.sunLength!==g||L.directionalLength!==y||L.pointLength!==_||L.spotLength!==S||L.rectAreaLength!==I||L.hemiLength!==C||L.numSunShadows!==x||L.numDirectionalShadows!==T||L.numPointShadows!==w||L.numSpotShadows!==f||L.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=y,n.spot.length=S,n.rectArea.length=I,n.point.length=_,n.hemi.length=C,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-k,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=k,L.sunLength=g,L.directionalLength=y,L.pointLength=_,L.spotLength=S,L.rectAreaLength=I,L.hemiLength=C,L.numSunShadows=x,L.numDirectionalShadows=T,L.numPointShadows=w,L.numSpotShadows=f,L.numSpotMaps=M,n.version=qy++)}function l(c,d){let h=0,p=0,g=0,x=0,A=0,y=0,_=d.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let C=c[S];if(C.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(_),h++}else if(C.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),p++}else if(C.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),x++}else if(C.isRectAreaLight){let T=n.rectArea[A];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(_),o.identity(),r.copy(C.matrixWorld),r.premultiply(_),o.extractRotation(r),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(C.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(_),g++}else if(C.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(_),y++}}}return{setup:a,setupView:l,state:n}}function F0(i){let e=new Zy(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new F0(i),e.set(s,[a])):r>=o.length?(a=new F0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`,jy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Qy=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],O0=new qt,Pa=new J,Vu=new J;function ev(i,e,t){let n=new Ds,s=new be,r=new be,o=new Qt,a=new jl,l=new Ql,c={},d=t.maxTextureSize,h={[gi]:Un,[Un]:gi,[tn]:tn},p=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:$y,fragmentShader:Ky}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new _n;x.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new It(x,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let _=this.type;this.render=function(w,f,M){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||w.length===0)return;this.type===Af&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let k=i.getRenderTarget(),L=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(yr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=_!==this.type;D&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=w.length;H<V;H++){let Z=w[H],X=Z.shadow;if(X===void 0){xt("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===xo){if(Z.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Kn(s.x,s.y,{format:Hs,type:xi,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Di(s.x,s.y,jn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Wi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn}else Z.isPointLight?(X.map=new Da(s.x),X.map.depthTexture=new aa(s.x,Ui)):(X.map=new Kn(s.x,s.y),X.map.depthTexture=new Di(s.x,s.y,Ui)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Wi,this.type===_r?(X.map.depthTexture.compareFunction=$?Tu:Eu,X.map.depthTexture.minFilter=Jn,X.map.depthTexture.magFilter=Jn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,M);let we=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Ge=0;Ge<K;Ge++){let me=X.getCamera(Ge);if(Z.isPointLight){let b=X.camera,m=X.matrix,ae=Z.distance||b.far;ae!==b.far&&(b.far=ae,b.updateProjectionMatrix()),Pa.setFromMatrixPosition(Z.matrixWorld),b.position.copy(Pa),Vu.copy(b.position),Vu.add(jy[Ge]),b.up.copy(Qy[Ge]),b.lookAt(Vu),b.updateMatrixWorld(),m.makeTranslation(-Pa.x,-Pa.y,-Pa.z),O0.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),X._frustum.setFromProjectionMatrix(O0,b.coordinateSystem,b.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(X.map),i.clear());let b=X.getViewport(Ge);o.set(r.x*b.x,r.y*b.y,r.x*b.z,r.y*b.w),O.viewport(o)}n=X.getFrustum(Ge),C(f,M,me,Z,we,this.type)}X.isPointLightShadow!==!0&&this.type===xo&&S(X,M),X.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(k,L,P)};function S(w,f){let M=e.update(A);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Kn(s.x,s.y,{format:Hs,type:xi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,M,p,A,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,M,g,A,null)}function I(w,f,M,k){let L=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)L=P;else if(L=M.isPointLight===!0?l:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let O=L.uuid,D=f.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let V=H[D];V===void 0&&(V=L.clone(),H[D]=V,f.addEventListener("dispose",T)),L=V}if(L.visible=f.visible,L.wireframe=f.wireframe,k===xo?L.side=f.shadowSide!==null?f.shadowSide:f.side:L.side=f.shadowSide!==null?f.shadowSide:h[f.side],L.alphaMap=f.alphaMap,L.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,L.map=f.map,L.clipShadows=f.clipShadows,L.clippingPlanes=f.clippingPlanes,L.clipIntersection=f.clipIntersection,L.displacementMap=f.displacementMap,L.displacementScale=f.displacementScale,L.displacementBias=f.displacementBias,L.wireframeLinewidth=f.wireframeLinewidth,L.linewidth=f.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=i.properties.get(L);O.light=M}return L}function C(w,f,M,k,L,P){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===xo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let H=e.update(w),V=w.material;if(Array.isArray(V)){let Z=H.groups;for(let X=0,ie=Z.length;X<ie;X++){let $=Z[X],K=V[$.materialIndex];if(K&&K.visible){let we=I(w,K,k,P);w.onBeforeShadow(i,w,f,M,H,we,$),i.renderBufferDirect(M,null,H,we,w,$),w.onAfterShadow(i,w,f,M,H,we,$)}}}else if(V.visible){let Z=I(w,V,k,P);w.onBeforeShadow(i,w,f,M,H,Z,null),i.renderBufferDirect(M,null,H,Z,w,null),w.onAfterShadow(i,w,f,M,H,Z,null)}}let D=w.children;for(let H=0,V=D.length;H<V;H++)C(D[H],f,M,k,L,P)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let k=c[M],L=w.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function tv(i,e){function t(){let G=!1,oe=new Qt,ve=null,Pe=new Qt(0,0,0,0);return{setMask:function(Le){ve!==Le&&!G&&(i.colorMask(Le,Le,Le,Le),ve=Le)},setLocked:function(Le){G=Le},setClear:function(Le,ge,ut,Me,Tt){Tt===!0&&(Le*=Me,ge*=Me,ut*=Me),oe.set(Le,ge,ut,Me),Pe.equals(oe)===!1&&(i.clearColor(Le,ge,ut,Me),Pe.copy(oe))},reset:function(){G=!1,ve=null,Pe.set(-1,0,0,0)}}}function n(){let G=!1,oe=!1,ve=null,Pe=null,Le=null;return{setReversed:function(ge){if(oe!==ge){let ut=e.get("EXT_clip_control");ge?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),oe=ge;let Me=Le;Le=null,this.setClear(Me)}},getReversed:function(){return oe},setTest:function(ge){ge?Ne(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(ge){ve!==ge&&!G&&(i.depthMask(ge),ve=ge)},setFunc:function(ge){if(oe&&(ge=o0[ge]),Pe!==ge){switch(ge){case Pl:i.depthFunc(i.NEVER);break;case Ll:i.depthFunc(i.ALWAYS);break;case Dl:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ge}},setLocked:function(ge){G=ge},setClear:function(ge){Le!==ge&&(Le=ge,oe&&(ge=1-ge),i.clearDepth(ge))},reset:function(){G=!1,ve=null,Pe=null,Le=null,oe=!1}}}function s(){let G=!1,oe=null,ve=null,Pe=null,Le=null,ge=null,ut=null,Me=null,Tt=null;return{setTest:function(Qe){G||(Qe?Ne(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!G&&(i.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,Ce,At){(ve!==Qe||Pe!==Ce||Le!==At)&&(i.stencilFunc(Qe,Ce,At),ve=Qe,Pe=Ce,Le=At)},setOp:function(Qe,Ce,At){(ge!==Qe||ut!==Ce||Me!==At)&&(i.stencilOp(Qe,Ce,At),ge=Qe,ut=Ce,Me=At)},setLocked:function(Qe){G=Qe},setClear:function(Qe){Tt!==Qe&&(i.clearStencil(Qe),Tt=Qe)},reset:function(){G=!1,oe=null,ve=null,Pe=null,Le=null,ge=null,ut=null,Me=null,Tt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,d={},h={},p={},g=new WeakMap,x=[],A=null,y=!1,_=null,S=null,I=null,C=null,T=null,w=null,f=null,M=new et(0,0,0),k=0,L=!1,P=null,O=null,D=null,H=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ie>=2);let K=null,we={},Ge=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),b=new Qt().fromArray(Ge),m=new Qt().fromArray(me);function ae(G,oe,ve,Pe){let Le=new Uint8Array(4),ge=i.createTexture();i.bindTexture(G,ge),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<ve;ut++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(oe+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return ge}let tt={};tt[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ne(i.DEPTH_TEST),o.setFunc(Qr),Ee(!1),lt(su),Ne(i.CULL_FACE),Te(yr);function Ne(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function Ke(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function Gt(G,oe){return G===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===oe&&p[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),p[i.DRAW_FRAMEBUFFER]=oe,p[i.READ_FRAMEBUFFER]=oe,!0):p[G]===oe?!1:(i.bindFramebuffer(G,oe),p[G]=oe,!0)}function at(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),p[G]||null}function yt(G,oe){let ve=x,Pe=!1;if(G){ve=g.get(oe),ve===void 0&&(ve=[],g.set(oe,ve));let Le=G.textures;if(ve.length!==Le.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,ut=Le.length;ge<ut;ge++)ve[ge]=i.COLOR_ATTACHMENT0+ge;ve.length=Le.length,Pe=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ve)}function St(G){return A!==G?(i.useProgram(G),A=G,!0):!1}let de={[vr]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};de[Pf]=i.MIN,de[Lf]=i.MAX;let pe={[Df]:i.ZERO,[dc]:i.ONE,[Nf]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(G,oe,ve,Pe,Le,ge,ut,Me,Tt,Qe){if(G===yr){y===!0&&(Ke(i.BLEND),y=!1);return}if(y===!1&&(Ne(i.BLEND),y=!0),G!==Rf){if(G!==_||Qe!==L){if((S!==vr||T!==vr)&&(i.blendEquation(i.FUNC_ADD),S=vr,T=vr),Qe)switch(G){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",G);break}else switch(G){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",G);break}I=null,C=null,w=null,f=null,M.set(0,0,0),k=0,_=G,L=Qe}return}Le=Le||oe,ge=ge||ve,ut=ut||Pe,(oe!==S||Le!==T)&&(i.blendEquationSeparate(de[oe],de[Le]),S=oe,T=Le),(ve!==I||Pe!==C||ge!==w||ut!==f)&&(i.blendFuncSeparate(pe[ve],pe[Pe],pe[ge],pe[ut]),I=ve,C=Pe,w=ge,f=ut),(Me.equals(M)===!1||Tt!==k)&&(i.blendColor(Me.r,Me.g,Me.b,Tt),M.copy(Me),k=Tt),_=G,L=!1}function Ie(G,oe){G.side===tn?Ke(i.CULL_FACE):Ne(i.CULL_FACE);let ve=G.side===Un;oe&&(ve=!ve),Ee(ve),G.blending===_o&&G.transparent===!1?Te(yr):Te(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Pe=G.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Pt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(G){P!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),P=G)}function lt(G){G!==Ef?(Ne(i.CULL_FACE),G!==O&&(G===su?i.cullFace(i.BACK):G===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),O=G}function nt(G){G!==D&&(X&&i.lineWidth(G),D=G)}function Pt(G,oe,ve){G?(Ne(i.POLYGON_OFFSET_FILL),(H!==oe||V!==ve)&&(H=oe,V=ve,o.getReversed()&&(oe=-oe,ve=-ve),i.polygonOffset(oe,ve))):Ke(i.POLYGON_OFFSET_FILL)}function zt(G){G?Ne(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function ct(G){G===void 0&&(G=i.TEXTURE0+Z-1),K!==G&&(i.activeTexture(G),K=G)}function Y(G,oe,ve){ve===void 0&&(K===null?ve=i.TEXTURE0+Z-1:ve=K);let Pe=we[ve];Pe===void 0&&(Pe={type:void 0,texture:void 0},we[ve]=Pe),(Pe.type!==G||Pe.texture!==oe)&&(K!==ve&&(i.activeTexture(ve),K=ve),i.bindTexture(G,oe||tt[G]),Pe.type=G,Pe.texture=oe)}function Jt(){let G=we[K];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function fe(){try{i.texSubImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function Et(){try{i.texSubImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function N(){try{i.texStorage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function E(){try{i.texStorage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function te(){try{i.texImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function _e(){try{i.texImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function ue(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function Fe(G,oe){h[G]!==oe&&(i.pixelStorei(G,oe),h[G]=oe)}function Oe(G){b.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),b.copy(G))}function ce(G){m.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),m.copy(G))}function le(G,oe){let ve=c.get(oe);ve===void 0&&(ve=new WeakMap,c.set(oe,ve));let Pe=ve.get(G);Pe===void 0&&(Pe=i.getUniformBlockIndex(oe,G.name),i.uniformBlockBinding(oe,Pe,Pe),ve.set(G,Pe))}function Ue(G,oe,ve){let Le=c.get(oe).get(G);l[Le]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,ve),l[Le]=ve)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},K=null,we={},p={},l={},g=new WeakMap,x=[],A=null,y=!1,_=null,S=null,I=null,C=null,T=null,w=null,f=null,M=new et(0,0,0),k=0,L=!1,P=null,O=null,D=null,H=null,V=null,b.set(0,0,i.canvas.width,i.canvas.height),m.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ne,disable:Ke,bindFramebuffer:Gt,getBoundFramebuffer:at,drawBuffers:yt,useProgram:St,setBlending:Te,setMaterial:Ie,setFlipSided:Ee,setCullFace:lt,setLineWidth:nt,setPolygonOffset:Pt,setScissorTest:zt,activeTexture:ct,bindTexture:Y,unbindTexture:Jt,compressedTexImage2D:Ae,compressedTexImage3D:st,texImage2D:te,texImage3D:_e,pixelStorei:Fe,getParameter:ue,updateUBOMapping:le,uniformBlockBinding:Ue,texStorage2D:N,texStorage3D:E,texSubImage2D:fe,texSubImage3D:Et,compressedTexSubImage2D:it,compressedTexSubImage3D:mt,scissor:Oe,viewport:ce,reset:qe}}function nv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,d=new WeakMap,h=new Set,p,g=new WeakMap,x=new Set,A=new FinalizationRegistry(N=>x.delete(N)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,E){return y?new OffscreenCanvas(N,E):ea("canvas")}function S(N,E,te){let _e=1,ue=mt(N);if((ue.width>te||ue.height>te)&&(_e=te/Math.max(ue.width,ue.height)),_e<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Fe=Math.floor(_e*ue.width),Oe=Math.floor(_e*ue.height);p===void 0&&(p=_(Fe,Oe));let ce=E?_(Fe,Oe):p;return ce.width=Fe,ce.height=Oe,ce.getContext("2d").drawImage(N,0,0,Fe,Oe),xt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Fe+"x"+Oe+")."),ce}else return"data"in N&&xt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function I(N){return N.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function C(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,E,te,_e,ue,Fe=!1){if(N!==null){if(i[N]!==void 0)return i[N];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Oe;_e&&(Oe=e.get("EXT_texture_norm16"),Oe||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=E;if(E===i.RED&&(te===i.FLOAT&&(ce=i.R32F),te===i.HALF_FLOAT&&(ce=i.R16F),te===i.UNSIGNED_BYTE&&(ce=i.R8),te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.R16_EXT),te===i.SHORT&&Oe&&(ce=Oe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.R8UI),te===i.UNSIGNED_SHORT&&(ce=i.R16UI),te===i.UNSIGNED_INT&&(ce=i.R32UI),te===i.BYTE&&(ce=i.R8I),te===i.SHORT&&(ce=i.R16I),te===i.INT&&(ce=i.R32I)),E===i.RG&&(te===i.FLOAT&&(ce=i.RG32F),te===i.HALF_FLOAT&&(ce=i.RG16F),te===i.UNSIGNED_BYTE&&(ce=i.RG8),te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RG16_EXT),te===i.SHORT&&Oe&&(ce=Oe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.RG8UI),te===i.UNSIGNED_SHORT&&(ce=i.RG16UI),te===i.UNSIGNED_INT&&(ce=i.RG32UI),te===i.BYTE&&(ce=i.RG8I),te===i.SHORT&&(ce=i.RG16I),te===i.INT&&(ce=i.RG32I)),E===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),te===i.UNSIGNED_INT&&(ce=i.RGB32UI),te===i.BYTE&&(ce=i.RGB8I),te===i.SHORT&&(ce=i.RGB16I),te===i.INT&&(ce=i.RGB32I)),E===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),te===i.UNSIGNED_INT&&(ce=i.RGBA32UI),te===i.BYTE&&(ce=i.RGBA8I),te===i.SHORT&&(ce=i.RGBA16I),te===i.INT&&(ce=i.RGBA32I)),E===i.RGB&&(te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGB16_EXT),te===i.SHORT&&Oe&&(ce=Oe.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),E===i.RGBA){let le=Fe?Qo:Wt.getTransfer(ue);te===i.FLOAT&&(ce=i.RGBA32F),te===i.HALF_FLOAT&&(ce=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ce=le===Kt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGBA16_EXT),te===i.SHORT&&Oe&&(ce=Oe.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function f(N,E){let te;return N?E===null||E===Ui||E===Sr?te=i.DEPTH24_STENCIL8:E===jn?te=i.DEPTH32F_STENCIL8:E===yo&&(te=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===Sr?te=i.DEPTH_COMPONENT24:E===jn?te=i.DEPTH_COMPONENT32F:E===yo&&(te=i.DEPTH_COMPONENT16),te}function M(N,E){return I(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==Jn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function k(N){let E=new WeakRef(N);n.get(N).__ref=E,x.add(E),A.register(N,E,E)}function L(N){let E=n.get(N).__ref;E!==void 0&&(x.delete(E),A.unregister(E))}function P(N){D(N.target)}function O(N){H(N.target)}function D(N){N.removeEventListener("dispose",P),L(N),Z(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&h.delete(N)}function H(N){N.removeEventListener("dispose",O),L(N),ie(N)}function V(){for(let N of x){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):D(E))}x.clear(),h.clear()}function Z(N){let E=n.get(N);if(E.__webglInit===void 0)return;let te=N.source,_e=g.get(te);if(_e){let ue=_e[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&X(N),Object.keys(_e).length===0&&g.delete(te)}n.remove(N)}function X(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let te=N.source,_e=g.get(te);delete _e[E.__cacheKey],o.memory.textures--}function ie(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let te=N.depthTexture;if(te&&te.renderTarget===N&&D(te),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(E.__webglFramebuffer[ue]))for(let Fe=0;Fe<E.__webglFramebuffer[ue].length;Fe++)i.deleteFramebuffer(E.__webglFramebuffer[ue][Fe]);else i.deleteFramebuffer(E.__webglFramebuffer[ue]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ue])}else{if(Array.isArray(E.__webglFramebuffer))for(let ue=0;ue<E.__webglFramebuffer.length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ue]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ue=0;ue<E.__webglColorRenderbuffer.length;ue++)E.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ue]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let _e=N.textures;for(let ue=0,Fe=_e.length;ue<Fe;ue++){let Oe=n.get(_e[ue]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(_e[ue])}n.remove(N)}let $=0;function K(){$=0}function we(){return $}function Ge(N){$=N}function me(){let N=$;return N>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,N}function b(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function m(N,E){let te=n.get(N);if(N.isVideoTexture&&Et(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&te.__version!==N.version){let _e=N.image;if(_e===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(te,N,E);return}}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+E)}function ae(N,E){let te=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){Te(te,N,E);return}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+E)}function tt(N,E){let te=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){Te(te,N,E);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+E)}function Ne(N,E){let te=n.get(N);if(N.version>0&&te.__version!==N.version){Ie(te,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+E)}let Ke={[eo]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},Gt={[dn]:i.NEAREST,[fc]:i.NEAREST_MIPMAP_NEAREST,[_u]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[Yf]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},at={[Kf]:i.NEVER,[Au]:i.ALWAYS,[jf]:i.LESS,[Eu]:i.LEQUAL,[Qf]:i.EQUAL,[Tu]:i.GEQUAL,[e0]:i.GREATER,[t0]:i.NOTEQUAL};function yt(N,E){let te=E.magFilter,_e=E.minFilter;if(E.type===jn&&E.format!==Wi&&E.format!==Ji&&e.has("OES_texture_float_linear")===!1&&((te!==dn||_e!==dn&&_e!==fc)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=dn,_e=_e!==dn&&_e!==Jn&&E.mipmaps.length>0?fc:dn),i.texParameteri(N,i.TEXTURE_WRAP_S,Ke[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ke[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ke[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Gt[te]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Gt[_e]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==_u&&E.minFilter!==Mr||E.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function St(N,E){let te=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",P),k(E));let _e=E.source,ue=g.get(_e);ue===void 0&&(ue={},g.set(_e,ue));let Fe=b(E);if(Fe!==N.__cacheKey){ue[Fe]===void 0&&(ue[Fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ue[Fe].usedTimes++;let Oe=ue[N.__cacheKey];Oe!==void 0&&(ue[N.__cacheKey].usedTimes--,Oe.usedTimes===0&&X(E)),N.__cacheKey=Fe,N.__webglTexture=ue[Fe].texture}return te}function de(N,E,te){return Math.floor(Math.floor(N/te)/E)}function pe(N,E,te,_e){let Fe=N.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,te,_e,E.data);else{Fe.sort((qe,G)=>qe.start-G.start);let Oe=0;for(let qe=1;qe<Fe.length;qe++){let G=Fe[Oe],oe=Fe[qe],ve=G.start+G.count,Pe=de(oe.start,E.width,4),Le=de(G.start,E.width,4);oe.start<=ve+1&&Pe===Le&&de(oe.start+oe.count-1,E.width,4)===Pe?G.count=Math.max(G.count,oe.start+oe.count-G.start):(++Oe,Fe[Oe]=oe)}Fe.length=Oe+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let qe=0,G=Fe.length;qe<G;qe++){let oe=Fe[qe],ve=Math.floor(oe.start/4),Pe=Math.ceil(oe.count/4),Le=ve%E.width,ge=Math.floor(ve/E.width),ut=Pe,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,Le,ge,ut,Me,te,_e,E.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Te(N,E,te){let _e=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_e=i.TEXTURE_3D);let ue=St(N,E),Fe=E.source;t.bindTexture(_e,N.__webglTexture,i.TEXTURE0+te);let Oe=n.get(Fe);if(Fe.version!==Oe.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Me=Wt.getPrimaries(Wt.workingColorSpace),Tt=E.colorSpace===_s?null:Wt.getPrimaries(E.colorSpace),Qe=E.colorSpace===_s||Me===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let le=S(E.image,!1,s.maxTextureSize);le=it(E,le);let Ue=r.convert(E.format,E.colorSpace),qe=r.convert(E.type),G=w(E.internalFormat,Ue,qe,E.normalized,E.colorSpace,E.isVideoTexture);yt(_e,E);let oe,ve=E.mipmaps,Pe=E.isVideoTexture!==!0,Le=Oe.__version===void 0||ue===!0,ge=Fe.dataReady,ut=M(E,le);if(E.isDepthTexture)G=f(E.format===Ji,E.type),Le&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,G,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,G,le.width,le.height,0,Ue,qe,null));else if(E.isDataTexture)if(ve.length>0){Pe&&Le&&t.texStorage2D(i.TEXTURE_2D,ut,G,ve[0].width,ve[0].height);for(let Me=0,Tt=ve.length;Me<Tt;Me++)oe=ve[Me],Pe?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Ue,qe,oe.data):t.texImage2D(i.TEXTURE_2D,Me,G,oe.width,oe.height,0,Ue,qe,oe.data);E.generateMipmaps=!1}else Pe?(Le&&t.texStorage2D(i.TEXTURE_2D,ut,G,le.width,le.height),ge&&pe(E,le,Ue,qe)):t.texImage2D(i.TEXTURE_2D,0,G,le.width,le.height,0,Ue,qe,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Pe&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,G,ve[0].width,ve[0].height,le.depth);for(let Me=0,Tt=ve.length;Me<Tt;Me++)if(oe=ve[Me],E.format!==Fi)if(Ue!==null)if(Pe){if(ge)if(E.layerUpdates.size>0){let Qe=Fu(oe.width,oe.height,E.format,E.type);for(let Ce of E.layerUpdates){let At=oe.data.subarray(Ce*Qe/oe.data.BYTES_PER_ELEMENT,(Ce+1)*Qe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ce,oe.width,oe.height,1,Ue,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,le.depth,Ue,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,G,oe.width,oe.height,le.depth,0,oe.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,le.depth,Ue,qe,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,G,oe.width,oe.height,le.depth,0,Ue,qe,oe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Pe&&Le&&t.texStorage2D(i.TEXTURE_2D,ut,G,ve[0].width,ve[0].height);for(let Me=0,Tt=ve.length;Me<Tt;Me++)oe=ve[Me],E.format!==Fi?Ue!==null?Pe?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Ue,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,G,oe.width,oe.height,0,oe.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Ue,qe,oe.data):t.texImage2D(i.TEXTURE_2D,Me,G,oe.width,oe.height,0,Ue,qe,oe.data)}else if(E.isDataArrayTexture)if(Pe){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,G,le.width,le.height,le.depth),ge)if(E.layerUpdates.size>0){let Me=Fu(le.width,le.height,E.format,E.type);for(let Tt of E.layerUpdates){let Qe=le.data.subarray(Tt*Me/le.data.BYTES_PER_ELEMENT,(Tt+1)*Me/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,le.width,le.height,1,Ue,qe,Qe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ue,qe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,le.width,le.height,le.depth,0,Ue,qe,le.data);else if(E.isData3DTexture)Pe?(Le&&t.texStorage3D(i.TEXTURE_3D,ut,G,le.width,le.height,le.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ue,qe,le.data)):t.texImage3D(i.TEXTURE_3D,0,G,le.width,le.height,le.depth,0,Ue,qe,le.data);else if(E.isFramebufferTexture){if(Le)if(Pe)t.texStorage2D(i.TEXTURE_2D,ut,G,le.width,le.height);else{let Me=le.width,Tt=le.height;for(let Qe=0;Qe<ut;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,G,Me,Tt,0,Ue,qe,null),Me>>=1,Tt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Me){Me.appendChild(le),h.add(E),Me.onpaint=At=>{let fn=At.changedElements;for(let Xt of h)fn.includes(Xt.image)&&(Xt.needsUpdate=!0)},Me.requestPaint();return}let Tt;try{Tt=Me.getElementImageDefaultSize(le)}catch(At){if(At.name!=="InvalidStateError")throw At;Me.requestPaint();return}let Qe=Math.ceil(Tt.width),Ce=Math.ceil(Tt.height);if(Qe===0||Ce===0)return;(Le||N.__width!==Qe||N.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Qe,N.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:Qe,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Pe&&Le){let Me=mt(ve[0]);t.texStorage2D(i.TEXTURE_2D,ut,G,Me.width,Me.height)}for(let Me=0,Tt=ve.length;Me<Tt;Me++)oe=ve[Me],Pe?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ue,qe,oe):t.texImage2D(i.TEXTURE_2D,Me,G,Ue,qe,oe);E.generateMipmaps=!1}else if(Pe){if(Le){let Me=mt(le);t.texStorage2D(i.TEXTURE_2D,ut,G,Me.width,Me.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,qe,le)}else t.texImage2D(i.TEXTURE_2D,0,G,Ue,qe,le);I(E)&&E.mipmapsAutoUpdate===!0&&C(_e),Oe.__version=Fe.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ie(N,E,te){if(E.image.length!==6)return;let _e=St(N,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+te);let Fe=n.get(ue);if(ue.version!==Fe.__version||_e===!0){t.activeTexture(i.TEXTURE0+te);let Oe=Wt.getPrimaries(Wt.workingColorSpace),ce=E.colorSpace===_s?null:Wt.getPrimaries(E.colorSpace),le=E.colorSpace===_s||Oe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ue=E.isCompressedTexture||E.image[0].isCompressedTexture,qe=E.image[0]&&E.image[0].isDataTexture,G=[];for(let Ce=0;Ce<6;Ce++)!Ue&&!qe?G[Ce]=S(E.image[Ce],!0,s.maxCubemapSize):G[Ce]=qe?E.image[Ce].image:E.image[Ce],G[Ce]=it(E,G[Ce]);let oe=G[0],ve=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),Le=w(E.internalFormat,ve,Pe,E.normalized,E.colorSpace),ge=E.isVideoTexture!==!0,ut=Fe.__version===void 0||_e===!0,Me=ue.dataReady,Tt=M(E,oe);yt(i.TEXTURE_CUBE_MAP,E);let Qe;if(E.isDepthTexture){if(Le=f(E.format===Ji,E.type),ut)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,oe.width,oe.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,oe.width,oe.height,0,ve,Pe,null)}else if(Ue){ge&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Le,oe.width,oe.height);for(let Ce=0;Ce<6;Ce++){Qe=G[Ce].mipmaps;for(let At=0;At<Qe.length;At++){let fn=Qe[At];E.format!==Fi?ve!==null?ge?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,0,0,fn.width,fn.height,ve,fn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,Le,fn.width,fn.height,0,fn.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,0,0,fn.width,fn.height,ve,Pe,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At,Le,fn.width,fn.height,0,ve,Pe,fn.data)}}}else{if(Qe=E.mipmaps,ge&&ut){Qe.length>0&&Tt++;let Ce=mt(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Le,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(qe){ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,G[Ce].width,G[Ce].height,ve,Pe,G[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,G[Ce].width,G[Ce].height,0,ve,Pe,G[Ce].data);for(let At=0;At<Qe.length;At++){let Xt=Qe[At].image[Ce].image;ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,0,0,Xt.width,Xt.height,ve,Pe,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,Le,Xt.width,Xt.height,0,ve,Pe,Xt.data)}}else{ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ve,Pe,G[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Le,ve,Pe,G[Ce]);for(let At=0;At<Qe.length;At++){let fn=Qe[At];ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,0,0,ve,Pe,fn.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,At+1,Le,ve,Pe,fn.image[Ce])}}}I(E)&&E.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Fe.__version=ue.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ee(N,E,te,_e,ue,Fe){let Oe=r.convert(te.format,te.colorSpace),ce=r.convert(te.type),le=w(te.internalFormat,Oe,ce,te.normalized,te.colorSpace),Ue=n.get(E),qe=n.get(te);if(qe.__renderTarget=E,!Ue.__hasExternalTextures){let G=Math.max(1,E.width>>Fe),oe=Math.max(1,E.height>>Fe);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Fe,le,G,oe,E.depth,0,Oe,ce,null):t.texImage2D(ue,Fe,le,G,oe,0,Oe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),fe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ue,qe.__webglTexture,0,st(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,ue,qe.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(N,E,te){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let _e=E.depthTexture,ue=_e&&_e.isDepthTexture?_e.type:null,Fe=f(E.stencilBuffer,ue),Oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(E),Fe,E.width,E.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(E),Fe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,N)}else{let _e=E.textures;for(let ue=0;ue<_e.length;ue++){let Fe=_e[ue],Oe=r.convert(Fe.format,Fe.colorSpace),ce=r.convert(Fe.type),le=w(Fe.internalFormat,Oe,ce,Fe.normalized,Fe.colorSpace);fe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(E),le,E.width,E.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(N,E,te){let _e=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(E.depthTexture);ue.__renderTarget=E;let Fe=_e?E.depthTexture.image[0]:E.depthTexture.image;(!ue.__webglTexture||Fe.width!==E.width||Fe.height!==E.height)&&(Fe.width=E.width,Fe.height=E.height,E.depthTexture.needsUpdate=!0),_e?Ne(E.depthTexture,0):m(E.depthTexture,0);let Oe=ue.__webglTexture,ce=st(E),le=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ue=E.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Wi)fe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,le,Oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,le,Oe,0);else if(E.depthTexture.format===Ji)fe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,le,Oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,le,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(N){let E=n.get(N),te=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let _e=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_e){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_e.removeEventListener("dispose",ue)};_e.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=_e}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(te)for(let _e=0;_e<6;_e++)nt(E.__webglFramebuffer[_e],N,_e);else N.texture.mipmaps.length>0?nt(E.__webglFramebuffer[0],N,0):nt(E.__webglFramebuffer,N,0);else if(te){E.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_e]),E.__webglDepthbuffer[_e]===void 0)E.__webglDepthbuffer[_e]=i.createRenderbuffer(),lt(E.__webglDepthbuffer[_e],N,!1);else{let ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=E.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Fe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),lt(E.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(N,E,te){let _e=n.get(N);E!==void 0&&Ee(_e.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Pt(N)}function ct(N){let E=N.texture,te=n.get(N),_e=n.get(E);N.addEventListener("dispose",O),k(N);let ue=N.textures,Fe=N.isWebGLCubeRenderTarget===!0,Oe=ue.length>1;if(Oe||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=E.version,o.memory.textures++),Fe){te.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0){te.__webglFramebuffer[ce]=[];for(let le=0;le<E.mipmaps.length;le++)te.__webglFramebuffer[ce][le]=i.createFramebuffer()}else te.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(E.mipmaps.length>0){te.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)te.__webglFramebuffer[ce]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ce=0,le=ue.length;ce<le;ce++){let Ue=n.get(ue[ce]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&fe(N)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ce=0;ce<ue.length;ce++){let le=ue[ce];te.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[ce]);let Ue=r.convert(le.format,le.colorSpace),qe=r.convert(le.type),G=w(le.internalFormat,Ue,qe,le.normalized,le.colorSpace,N.isXRRenderTarget===!0),oe=st(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,G,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,te.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(te.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),yt(i.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)Ee(te.__webglFramebuffer[ce][le],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else Ee(te.__webglFramebuffer[ce],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);I(E)?C(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let ce=0,le=ue.length;ce<le;ce++){let Ue=ue[ce],qe=n.get(Ue),G=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,qe.__webglTexture),yt(G,Ue),Ee(te.__webglFramebuffer,N,Ue,i.COLOR_ATTACHMENT0+ce,G,0),I(Ue)&&C(G)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ce=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,_e.__webglTexture),yt(ce,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)Ee(te.__webglFramebuffer[le],N,E,i.COLOR_ATTACHMENT0,ce,le);else Ee(te.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,ce,0);I(E)?C(ce):E.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Pt(N)}function Y(N){let E=N.textures;for(let te=0,_e=E.length;te<_e;te++){let ue=E[te];if(I(ue)&&ue.mipmapsAutoUpdate===!0){let Fe=T(N),Oe=n.get(ue).__webglTexture;t.bindTexture(Fe,Oe),C(Fe),t.unbindTexture()}}}let Jt=[];function Ae(N){if(N.samples>0){if(fe(N)===!1){let E=N.textures,te=N.width,_e=N.height,ue=i.COLOR_BUFFER_BIT,Fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(N),ce=E.length>1;if(ce)for(let Ue=0;Ue<E.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let qe=n.get(E[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,te,_e,0,0,te,_e,ue,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+Ue),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Jt.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ue=0;Ue<E.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let qe=n.get(E[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function st(N){return Math.min(s.maxSamples,N.samples)}function fe(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(N){let E=o.render.frame;d.get(N)!==E&&(d.set(N,E),N.update())}function it(N,E){let te=N.colorSpace,_e=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||te!==jo&&te!==_s&&(Wt.getTransfer(te)===Kt?(_e!==Fi||ue!==si)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",te)),E}function mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=K,this.getTextureUnits=we,this.setTextureUnits=Ge,this.setTexture2D=m,this.setTexture2DArray=ae,this.setTexture3D=tt,this.setTextureCube=Ne,this.rebindTextures=zt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=fe,this.dispose=V}function iv(i,e){function t(n,s=_s){let r,o=Wt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===vu)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===wu)return i.RGB;if(n===Fi)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(o===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===bc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ra||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Tc)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return r.COMPRESSED_R11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Jc||n===Ca||n===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pi({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,p=null,g=null,x=null,A=typeof XRWebGLBinding<"u",y=new Ku,_={},S=t.getContextAttributes(),I=null,C=null,T=[],w=[],f=new be,M=null,k=null,L=new zn;L.viewport=new Qt;let P=new zn;P.viewport=new Qt;let O=[L,P],D=new hc,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let m=T[b];return m===void 0&&(m=new oo,T[b]=m),m.getTargetRaySpace()},this.getControllerGrip=function(b){let m=T[b];return m===void 0&&(m=new oo,T[b]=m),m.getGripSpace()},this.getHand=function(b){let m=T[b];return m===void 0&&(m=new oo,T[b]=m),m.getHandSpace()};function Z(b){let m=w.indexOf(b.inputSource);if(m===-1)return;let ae=T[m];ae!==void 0&&(ae.update(b.inputSource,b.frame,c||o),ae.dispatchEvent({type:b.type,data:b.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let b=0;b<T.length;b++){let m=w[b];m!==null&&(w[b]=null,T[b].disconnect(m))}H=null,V=null,y.reset();for(let b in _)delete _[b];if(e.setRenderTarget(I),g=null,p=null,h=null,s=null,C=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(f.width,f.height,!1),k!==null){let b=k.camera;b.fov=k.fov,b.zoom=k.zoom,b.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){r=b,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){a=b,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(b){c=b},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return h===null&&A&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(b){if(s=b,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(f),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,tt=null,Ne=null;S.depth&&(Ne=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?Ji:Wi,tt=S.stencil?Sr:Ui);let Ke={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(Ke),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new Kn(p.textureWidth,p.textureHeight,{format:Fi,type:si,depthTexture:new Di(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new Kn(g.framebufferWidth,g.framebufferHeight,{format:Fi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ie(b){for(let m=0;m<b.removed.length;m++){let ae=b.removed[m],tt=w.indexOf(ae);tt>=0&&(w[tt]=null,T[tt].disconnect(ae))}for(let m=0;m<b.added.length;m++){let ae=b.added[m],tt=w.indexOf(ae);if(tt===-1){for(let Ke=0;Ke<T.length;Ke++)if(Ke>=w.length){w.push(ae),tt=Ke;break}else if(w[Ke]===null){w[Ke]=ae,tt=Ke;break}if(tt===-1)break}let Ne=T[tt];Ne&&Ne.connect(ae)}}function $(b,m){m===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(m.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(s===null)return;let m=b.near,ae=b.far;y.texture!==null&&(y.depthNear>0&&(m=y.depthNear),y.depthFar>0&&(ae=y.depthFar)),D.near=P.near=L.near=m,D.far=P.far=L.far=ae,(H!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,V=D.far),D.layers.mask=b.layers.mask|6,L.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let tt=b.parent,Ne=D.cameras;$(D,tt);for(let Ke=0;Ke<Ne.length;Ke++)$(Ne[Ke],tt);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&b.isPerspectiveCamera&&(k={camera:b,fov:b.fov,zoom:b.zoom}),K(b,D,tt)};function K(b,m,ae){ae===null?b.matrix.copy(m.matrixWorld):(b.matrix.copy(ae.matrixWorld),b.matrix.invert(),b.matrix.multiply(m.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(m.projectionMatrix),b.projectionMatrixInverse.copy(m.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=io*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(b){l=b,p!==null&&(p.fixedFoveation=b),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=b)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(D)},this.getCameraTexture=function(b){return _[b]};let we=null;function Ge(b,m){if(d=m.getViewerPose(c||o),x=m,d!==null){let ae=d.views;g!==null&&(e.setRenderTargetFramebuffer(C,g.framebuffer),e.setRenderTarget(C));let tt=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,tt=!0);for(let at=0;at<ae.length;at++){let yt=ae[at],St=null;if(g!==null)St=g.getViewport(yt);else{let pe=h.getViewSubImage(p,yt);St=pe.viewport,at===0&&(e.setRenderTargetTextures(C,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(C))}let de=O[at];de===void 0&&(de=new zn,de.layers.enable(at),de.viewport=new Qt,O[at]=de),de.matrix.fromArray(yt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(yt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(St.x,St.y,St.width,St.height),at===0&&(D.matrix.copy(de.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),tt===!0&&D.cameras.push(de)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){h=n.getBinding();let at=h.getDepthInformation(ae[0]);at&&at.isValid&&at.texture&&y.init(at,s.renderState)}if(Ne&&Ne.includes("camera-access")&&A){e.state.unbindTexture(),h=n.getBinding();for(let at=0;at<ae.length;at++){let yt=ae[at].camera;if(yt){let St=_[yt];St||(St=new la,_[yt]=St);let de=h.getCameraImage(yt);St.sourceTexture=de}}}}for(let ae=0;ae<T.length;ae++){let tt=w[ae],Ne=T[ae];tt!==null&&Ne!==void 0&&Ne.update(tt,m,c||o)}we&&we(b,m),m.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:m}),x=null}let me=new z0;me.setAnimationLoop(Ge),this.setAnimationLoop=function(b){we=b},this.dispose=function(){}}},ov=new qt,Z0=new bt;Z0.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,Du(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,S,I,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(y,_):_.isMeshLambertMaterial?(r(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(y,_),h(y,_)):_.isMeshPhongMaterial?(r(y,_),d(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(y,_),p(y,_),_.isMeshPhysicalMaterial&&g(y,_,C)):_.isMeshMatcapMaterial?(r(y,_),x(y,_)):_.isMeshDepthMaterial?r(y,_):_.isMeshDistanceMaterial?(r(y,_),A(y,_)):_.isMeshNormalMaterial?r(y,_):_.isLineBasicMaterial?(o(y,_),_.isLineDashedMaterial&&a(y,_)):_.isPointsMaterial?l(y,_,S,I):_.isSpriteMaterial?c(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Un&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Un&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let S=e.get(_),I=S.envMap,C=S.envMapRotation;I&&(y.envMap.value=I,y.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Z0),y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function o(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function a(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function l(y,_,S,I){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*S,y.scale.value=I*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function c(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function d(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function h(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function p(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function g(y,_,S){y.ior.value=_.ior,_.diffuseRoughness>0&&(y.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Un&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.retroreflectivity>0&&(y.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=S.texture,y.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function A(y,_){let S=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(S.matrixWorld),y.nearDistance.value=S.shadow.camera.near,y.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={};function o(S,I){let C=I.program;n.uniformBlockBinding(S,C,s[S.id])}function a(S,I){let C=s[S.id];C===void 0&&(x(S),C=l(S),s[S.id]=C,S.addEventListener("dispose",y));let T=I.program;n.updateUBOMapping(S,T);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let I=i.createBuffer(),C=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],C=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,f=C.length;w<f;w++){let M=C[w];if(Array.isArray(M))for(let k=0,L=M.length;k<L;k++)d(M[k],w,k,T);else d(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,I,C,T){if(p(S,I,C,T)===!0){let w=S.__offset,f=S.value;if(Array.isArray(f)){let M=0;for(let k=0;k<f.length;k++){let L=f[k],P=A(L,!0);h(L,S.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function h(S,I,C){typeof S=="number"||typeof S=="boolean"?I[C]=S:S.isMatrix3?(I[C]=S.elements[0],I[C+1]=S.elements[1],I[C+2]=S.elements[2],I[C+3]=0,I[C+4]=S.elements[3],I[C+5]=S.elements[4],I[C+6]=S.elements[5],I[C+7]=0,I[C+8]=S.elements[6],I[C+9]=S.elements[7],I[C+10]=S.elements[8],I[C+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-C),C):S.toArray(I,C)}function p(S,I,C,T){let w=S.value,f=I+"_"+C;if(Array.isArray(w)){T[f]===void 0&&(T[f]=[]);let M=T[f],k=!1;for(let L=0;L<w.length;L++)g(w[L],M,L)===!0&&(k=!0);return k}return g(w,T,f)}function g(S,I,C){if(I[C]===void 0)return typeof S=="number"||typeof S=="boolean"?I[C]=S:ArrayBuffer.isView(S)?I[C]=S.slice():I[C]=S.clone(),!0;{let T=I[C];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return I[C]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function x(S){let I=S.uniforms,C=0,T=16;for(let f=0,M=I.length;f<M;f++){let k=Array.isArray(I[f])?I[f]:[I[f]];for(let L=0,P=k.length;L<P;L++){let O=k[L],D=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(I[f])||Array.isArray(O.value),V=C;for(let X=0,ie=D.length;X<ie;X++){let $=D[X],K=A($,H),we=C%T,Ge=we%K.boundary,me=we+Ge;C+=Ge,me!==0&&T-me<K.storage&&(C+=T-me),X===0&&(V=C),C+=K.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((C-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let w=C%T;return w>0&&(C+=T-w),S.__size=C,S.__cache={},this}function A(S,I){let C={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(C.boundary=4,C.storage=4):S.isVector2?(C.boundary=8,C.storage=8):S.isVector3||S.isColor?(C.boundary=16,C.storage=12):S.isVector4?(C.boundary=16,C.storage=16):S.isMatrix3?(C.boundary=16,C.storage=48):S.isMatrix4?(C.boundary=16,C.storage=64):S.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(C.boundary=16,C.storage=S.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function y(S){let I=S.target;I.removeEventListener("dispose",y),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function _(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:_}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function hv(){return $i===null&&($i=new ra(cv,16,16,Hs,xi),$i.name="DFG_LUT",$i.minFilter=Jn,$i.magFilter=Jn,$i.wrapS=Gi,$i.wrapT=Gi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var sh=class{constructor(e={}){let{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:g=si}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let A=g,y=new Set([vc,yc,_c]),_=new Set([si,Ui,yo,Sr,mc,gc]),S=new Uint32Array(4),I=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,f=[],M=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,P=!1,O=null,D=null,H=null,V=null;this._outputColorSpace=Dn;let Z=0,X=0,ie=null,$=-1,K=null,we=new Qt,Ge=new Qt,me=null,b=new et(0),m=0,ae=t.width,tt=t.height,Ne=1,Ke=null,Gt=null,at=new Qt(0,0,ae,tt),yt=new Qt(0,0,ae,tt),St=!1,de=new Ds,pe=new Vl,Te=!1,Ie=!1,Ee=new qt,lt=new J,nt=new Qt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function ct(){return ie===null?Ne:1}let Y=n;function Jt(R,q){return t.getContext(R,q)}let Ae,st,fe,Et,it,mt,N,E,te,_e,ue,Fe,Oe,ce,le,Ue,qe,G,oe,ve,Pe,Le,ge;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),Y===null){let q="webgl2";if(Y=Jt(q,R),Y===null)throw Jt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(R){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ft("WebGLRenderer: "+R.message),R}function ut(){Ae=new M_(Y),Ae.init(),Pe=new iv(Y,Ae),st=new h_(Y,Ae,e,Pe),fe=new tv(Y,Ae),st.reversedDepthBuffer&&p&&fe.buffers.depth.setReversed(!0),D=Y.createFramebuffer(),H=Y.createFramebuffer(),V=Y.createFramebuffer(),Et=new w_(Y),it=new Hy,mt=new nv(Y,Ae,fe,it,st,Pe,Et),N=new v_(L),E=new bg(Y),Le=new l_(Y,E),te=new S_(Y,E,Et,Le),_e=new T_(Y,te,E,Le,Et),G=new E_(Y,st,mt),le=new u_(it),ue=new ky(L,N,Ae,st,Le,le),Fe=new av(L,it),Oe=new Vy,ce=new Jy(Ae),qe=new a_(L,N,fe,_e,x,l),Ue=new ev(L,_e,st),ge=new lv(Y,Et,st,fe),oe=new c_(Y,Ae,Et),ve=new b_(Y,Ae,Et),Et.programs=ue.programs,L.capabilities=st,L.extensions=Ae,L.properties=it,L.renderLists=Oe,L.shadowMap=Ue,L.state=fe,L.info=Et}A!==si&&(k=new R_(A,t.width,t.height,a,s,r));let Me=new ju(L,Y);this.xr=Me,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=Ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(R){R===void 0||R===Ne||(Ne=R,this.setSize(ae,tt,!1))},this.getSize=function(R){return R.set(ae,tt)},this.setSize=function(R,q,re=!0){if(Me.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=R,tt=q,t.width=Math.floor(R*Ne),t.height=Math.floor(q*Ne),re===!0&&(t.style.width=R+"px",t.style.height=q+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(ae*Ne,tt*Ne).floor()},this.setDrawingBufferSize=function(R,q,re){ae=R,tt=q,Ne=re,t.width=Math.floor(R*re),t.height=Math.floor(q*re),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(A===si){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(we)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,q,re,ee){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,q,re,ee),fe.viewport(we.copy(at).multiplyScalar(ct()).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,q,re,ee){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,q,re,ee),fe.scissor(Ge.copy(yt).multiplyScalar(ct()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){fe.setScissorTest(St=R)},this.setOpaqueSort=function(R){Ke=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,re=!0){let ee=0;if(R){let ne=!1;if(ie!==null){let ze=ie.texture.format;ne=y.has(ze)}if(ne){let ze=ie.texture.type,Ze=_.has(ze),Be=qe.getClearColor(),We=qe.getClearAlpha(),rt=Be.r,gt=Be.g,Ot=Be.b;Ze?(S[0]=rt,S[1]=gt,S[2]=Ot,S[3]=We,Y.clearBufferuiv(Y.COLOR,0,S)):(I[0]=rt,I[1]=gt,I[2]=Ot,I[3]=We,Y.clearBufferiv(Y.COLOR,0,I))}else ee|=Y.COLOR_BUFFER_BIT}q&&(ee|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Y.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),k!==null&&k.dispose(),qe.dispose(),Oe.dispose(),ce.dispose(),mt.dispose(),it.dispose(),N.dispose(),_e.dispose(),te.dispose(),Le.dispose(),ge.dispose(),ue.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ss),Me.removeEventListener("sessionend",Zs),ti.stop()};function Tt(R){R.preventDefault(),Cu("WebGLRenderer: Context Lost."),P=!0}function Qe(){Cu("WebGLRenderer: Context Restored."),P=!1;let R=Et.autoReset,q=Ue.enabled,re=Ue.autoUpdate,ee=Ue.needsUpdate,ne=Ue.type;ut(),Et.autoReset=R,Ue.enabled=q,Ue.autoUpdate=re,Ue.needsUpdate=ee,Ue.type=ne}function Ce(R){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function At(R){let q=R.target;q.removeEventListener("dispose",At),fn(q)}function fn(R){Xt(R),it.remove(R)}function Xt(R){let q=it.get(R).programs;q!==void 0&&(q.forEach(function(re){ue.releaseProgram(re)}),(R.isShaderMaterial||R.isNodeMaterial)&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,re,ee,ne,ze){q===null&&(q=Pt);let Ze=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Be=pn(R,q,re,ee,ne);fe.setMaterial(ee,Ze);let We=re.index,rt=1;if(ee.wireframe===!0){if(We=te.getWireframeAttribute(re),We===void 0)return;rt=2}let gt=re.drawRange,Ot=re.attributes.position,$e=gt.start*rt,Lt=(gt.start+gt.count)*rt;ze!==null&&($e=Math.max($e,ze.start*rt),Lt=Math.min(Lt,(ze.start+ze.count)*rt)),We!==null?($e=Math.max($e,0),Lt=Math.min(Lt,We.count)):Ot!=null&&($e=Math.max($e,0),Lt=Math.min(Lt,Ot.count));let rn=Lt-$e;if(rn<0||rn===1/0)return;Le.setup(ne,ee,Be,re,We);let Yt,jt=oe;if(We!==null&&(Yt=E.get(We),jt=ve,jt.setIndex(Yt)),ne.isMesh)ee.wireframe===!0?(fe.setLineWidth(ee.wireframeLinewidth*ct()),jt.setMode(Y.LINES)):jt.setMode(Y.TRIANGLES);else if(ne.isLine){let Ln=ee.linewidth;Ln===void 0&&(Ln=1),fe.setLineWidth(Ln*ct()),ne.isLineSegments?jt.setMode(Y.LINES):ne.isLineLoop?jt.setMode(Y.LINE_LOOP):jt.setMode(Y.LINE_STRIP)}else ne.isPoints?jt.setMode(Y.POINTS):ne.isSprite&&jt.setMode(Y.TRIANGLES);if(ne.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))jt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ln=ne._multiDrawStarts,Je=ne._multiDrawCounts,Tn=ne._multiDrawCount,Rt=We?E.get(We).bytesPerElement:1,kn=it.get(ee).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)kn.setValue(Y,"_gl_DrawID",gn),jt.render(Ln[gn]/Rt,Je[gn])}else if(ne.isInstancedMesh)jt.renderInstances($e,rn,ne.count);else if(re.isInstancedBufferGeometry){let Ln=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Je=Math.min(re.instanceCount,Ln);jt.renderInstances($e,rn,Je)}else jt.render($e,rn)};function es(R,q,re,ee){O!==null&&R.isNodeMaterial&&O.setObject(ee,R),Te===!0&&le.setState(R,re,!1),R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=Un,R.needsUpdate=!0,bs(R,q,ee),R.side=gi,R.needsUpdate=!0,bs(R,q,ee),R.side=tn):bs(R,q,ee)}this.compile=function(R,q,re=null){re===null&&(re=R),O!==null&&O.renderStart(R,q,re),w=ce.get(re),w.init(q),M.push(w),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),R!==re&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,Te=le.init(this.clippingPlanes,Ie),Te===!0&&le.setGlobalState(this.clippingPlanes,q),O!==null&&Ue.render(w.state.shadowsArray,re,q);let ee=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let ze=ne.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let Be=ze[Ze];es(Be,re,q,ne),ee.add(Be)}else es(ze,re,q,ne),ee.add(ze)}),w=M.pop(),O!==null&&O.renderEnd(),ee},this.compileAsync=function(R,q,re=null){let ee=this.compile(R,q,re);return new Promise(ne=>{function ze(){if(ee.forEach(function(Ze){let We=it.get(Ze).currentProgram;(We===void 0||We.isReady())&&ee.delete(Ze)}),ee.size===0){ne(R);return}setTimeout(ze,10)}Ae.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let oi=null;function ts(R){oi&&oi(R)}function Ss(){ti.stop()}function Zs(){ti.start()}let ti=new z0;ti.setAnimationLoop(ts),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(R){oi=R,Me.setAnimationLoop(R),R===null?ti.stop():ti.start()},Me.addEventListener("sessionstart",Ss),Me.addEventListener("sessionend",Zs),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(R,q);let re=Me.enabled===!0&&Me.isPresenting===!0,ee=k!==null&&(ie===null||re)&&k.begin(L,ie);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(q),q=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,q,ie),w=ce.get(R,M.length),w.init(q),w.state.textureUnits=mt.getTextureUnits(),M.push(w),Ee.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?pe.setFromArrayCamera(q):de.setFromProjectionMatrix(Ee,Si,q.reversedDepth),Ie=this.localClippingEnabled,Te=le.init(this.clippingPlanes,Ie),T=Oe.get(R,f.length),T.init(),f.push(T),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ze=L.xr.getDepthSensingMesh();Ze!==null&&ai(Ze,q,-1/0,L.sortObjects)}ai(R,q,0,L.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),L.sortObjects===!0&&T.sort(Ke,Gt),zt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,zt&&qe.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),Te===!0&&le.beginShadows();let ne=w.state.shadowsArray;if(Ue.render(ne,R,q),Te===!0&&le.endShadows(),(ee&&k.hasRenderPass())===!1){let Ze=T.opaque,Be=T.transmissive;if(w.setupLights(),q.isArrayCamera){let We=q.cameras;if(Be.length>0)for(let rt=0,gt=We.length;rt<gt;rt++){let Ot=We[rt];wo(Ze,Be,R,Ot)}zt&&qe.render(R);for(let rt=0,gt=We.length;rt<gt;rt++){let Ot=We[rt];Bn(T,R,Ot,Ot.viewport)}}else Be.length>0&&wo(Ze,Be,R,q),zt&&qe.render(R),Bn(T,R,q)}ie!==null&&X===0&&(mt.updateMultisampleRenderTarget(ie),mt.updateRenderTargetMipmap(ie)),ee&&k.end(L),R.isScene===!0&&R.onAfterRender(L,R,q),Le.resetDefaultState(),$=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],mt.setTextureUnits(w.state.textureUnits),Te===!0&&le.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,O!==null&&O.renderEnd()};function ai(R,q,re,ee){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Ze=q.isArrayCamera?pe:de;if(!R.frustumCulled||R.intersectsFrustum(Ze)){ee&&nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);let Be=_e.update(R),We=R.material;We.visible&&T.push(R,Be,We,re,nt.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let Ze=q.isArrayCamera?pe:de;if(!R.frustumCulled||R.intersectsFrustum(Ze)){let Be=_e.update(R),We=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),nt.copy(R.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),nt.copy(Be.boundingSphere.center)),nt.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(We)){let rt=Be.groups;for(let gt=0,Ot=rt.length;gt<Ot;gt++){let $e=rt[gt],Lt=We[$e.materialIndex];Lt&&Lt.visible&&T.push(R,Be,Lt,re,nt.z,$e,q)}}else We.visible&&T.push(R,Be,We,re,nt.z,null,q)}}}let ze=R.children;for(let Ze=0,Be=ze.length;Ze<Be;Ze++)ai(ze[Ze],q,re,ee)}function Bn(R,q,re,ee){let{opaque:ne,transmissive:ze,transparent:Ze}=R;w.setupLightsView(re),Te===!0&&le.setGlobalState(L.clippingPlanes,re),ee&&fe.viewport(we.copy(ee)),ne.length>0&&vi(ne,q,re),ze.length>0&&vi(ze,q,re),Ze.length>0&&vi(Ze,q,re),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function wo(R,q,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){let $e=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new Kn(1,1,{generateMipmaps:!0,type:$e?xi:si,minFilter:Mr,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ze=w.state.transmissionRenderTarget[ee.id],Ze=ee.viewport||we;ze.setSize(Ze.z*L.transmissionResolutionScale,Ze.w*L.transmissionResolutionScale);let Be=L.getRenderTarget(),We=L.getActiveCubeFace(),rt=L.getActiveMipmapLevel();L.setRenderTarget(ze),L.getClearColor(b),m=L.getClearAlpha(),m<1&&L.setClearColor(16777215,.5),L.clear(),zt&&qe.render(re);let gt=L.toneMapping;L.toneMapping=Zi;let Ot=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),Te===!0&&le.setGlobalState(L.clippingPlanes,ee),vi(R,re,ee),mt.updateMultisampleRenderTarget(ze),mt.updateRenderTargetMipmap(ze),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Lt=0,rn=q.length;Lt<rn;Lt++){let Yt=q[Lt],{object:jt,geometry:Ln,material:Je,group:Tn}=Yt;if(Je.side===tn&&jt.layers.test(ee.layers)){let Rt=Je.side;Je.side=Un,Je.needsUpdate=!0,Eo(jt,re,ee,Ln,Je,Tn),Je.side=Rt,Je.needsUpdate=!0,$e=!0}}$e===!0&&(mt.updateMultisampleRenderTarget(ze),mt.updateRenderTargetMipmap(ze))}L.setRenderTarget(Be,We,rt),L.setClearColor(b,m),Ot!==void 0&&(ee.viewport=Ot),L.toneMapping=gt}function vi(R,q,re){let ee=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,ze=R.length;ne<ze;ne++){let Ze=R[ne],{object:Be,geometry:We,group:rt}=Ze,gt=Ze.material;gt.allowOverride===!0&&ee!==null&&(gt=ee),Be.layers.test(re.layers)&&Eo(Be,q,re,We,gt,rt)}}function Eo(R,q,re,ee,ne,ze){O!==null&&ne.isNodeMaterial&&O.setObject(R,ne),R.onBeforeRender(L,q,re,ee,ne,ze),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(L,q,re,ee,R,ze),ne.transparent===!0&&ne.side===tn&&ne.forceSinglePass===!1?(ne.side=Un,ne.needsUpdate=!0,L.renderBufferDirect(re,q,ee,ne,R,ze),ne.side=gi,ne.needsUpdate=!0,L.renderBufferDirect(re,q,ee,ne,R,ze),ne.side=tn):L.renderBufferDirect(re,q,ee,ne,R,ze),R.onAfterRender(L,q,re,ee,ne,ze)}function Ir(R){let q=0;for(let re of R)re.texture!==null&&q++;return q}function bs(R,q,re){q.isScene!==!0&&(q=Pt);let ee=it.get(R),ne=w.state.lights,ze=w.state.shadowsArray,Ze=ne.state.version,Be=ue.getParameters(R,ne.state,ze,q,re,w.state.lightProbeGridArray),We=ue.getProgramCacheKey(Be),rt=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,ee.fog=q.fog;let gt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=N.get(R.envMap||ee.environment,gt),ee.envMapRotation=ee.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,rt===void 0&&(R.addEventListener("dispose",At),rt=new Map,ee.programs=rt,ee.programVariants=new Map);let Ot=rt.get(We);if(Ot!==void 0){if(ee.currentProgram===Ot&&ee.lightsStateVersion===Ze)return ka(R,Be),Ot}else Be.uniforms=ue.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,re,Be),R.onBeforeCompile(Be,L),Ot=ue.acquireProgram(Be,We),rt.set(We,Ot),ee.uniforms=Be.uniforms;let $e=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=le.uniform),ka(R,Be),ee.needsLights=zi(R),ee.lightsStateVersion=Ze,ee.needsLights&&($e.ambientLightColor.value=ne.state.ambient,$e.sunLights.value=ne.state.sun,$e.sunLightShadows.value=ne.state.sunShadow,$e.directionalLights.value=ne.state.directional,$e.directionalLightShadows.value=ne.state.directionalShadow,$e.spotLights.value=ne.state.spot,$e.spotLightShadows.value=ne.state.spotShadow,$e.rectAreaLights.value=ne.state.rectArea,$e.ltc_1.value=ne.state.rectAreaLTC1,$e.ltc_2.value=ne.state.rectAreaLTC2,$e.pointLights.value=ne.state.point,$e.pointLightShadows.value=ne.state.pointShadow,$e.hemisphereLights.value=ne.state.hemi,$e.sunShadowMatrix.value=ne.state.sunShadowMatrix,$e.sunShadowCascade.value=ne.state.sunShadowCascade,$e.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,$e.spotLightMatrix.value=ne.state.spotLightMatrix,$e.spotLightMap.value=ne.state.spotLightMap,$e.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=Ir(w.state.lightProbeGridArray),ee.currentProgram=Ot,ee.uniformsList=null,Ot}function ns(R,q,re,ee,ne){let ze=it.get(R),Ze=ze.currentProgram.id+","+ee+","+ne,Be=ze.programVariants.get(Ze);return Be===void 0?(Be=bs(R,q,re),ze.programVariants.set(Ze,Be)):(ze.currentProgram=Be,ze.uniformsList=null,ze.outputColorSpace=ee,ze.toneMapping=ne),Be}function is(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=vo.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function ka(R,q){let re=it.get(R);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function pn(R,q,re,ee,ne){q.isScene!==!0&&(q=Pt),mt.resetTextureUnits();let ze=q.fog,Ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?q.environment:null,Be=ie===null?L.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Wt.workingColorSpace,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,rt=N.get(ee.envMap||Ze,We),gt=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ot=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),$e=!!re.morphAttributes.position,Lt=!!re.morphAttributes.normal,rn=!!re.morphAttributes.color,Yt=Zi;ee.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Yt=L.toneMapping);let jt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ln=jt!==void 0?jt.length:0,Je=it.get(ee),Tn=w.state.lights;if(Te===!0&&(Ie===!0||R!==K)){let en=R===K&&ee.id===$;le.setState(ee,R,en)}let Rt=!1,kn=!1;ee.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Tn.state.version||ne.isBatchedMesh&&Je.batching===!1||!ne.isBatchedMesh&&Je.batching===!0||ne.isBatchedMesh&&Je.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Je.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Je.instancing===!1||!ne.isInstancedMesh&&Je.instancing===!0||ne.isSkinnedMesh&&Je.skinning===!1||!ne.isSkinnedMesh&&Je.skinning===!0||ne.isInstancedMesh&&Je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Je.instancingMorph===!1&&ne.morphTexture!==null||Je.envMap!==rt||ee.fog===!0&&Je.fog!==ze||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==le.numPlanes||Je.numIntersection!==le.numIntersection)||Je.vertexAlphas!==gt||Je.vertexTangents!==Ot||Je.morphTargets!==$e||Je.morphNormals!==Lt||Je.morphColors!==rn||Je.morphTargetsCount!==Ln||Je.numLightProbeGrids!==Ir(w.state.lightProbeGridArray)?Rt=!0:(Je.outputColorSpace!==Be||Je.toneMapping!==Yt)&&(kn=!0):(Rt=!0,Je.__version=ee.version);let gn=Je.currentProgram;(Rt===!0||kn===!0)&&(gn=kn===!0?ns(ee,q,ne,Be,Yt):bs(ee,q,ne),O&&ee.isNodeMaterial&&O.onUpdateProgram(ee,gn,Je));let Js=!1,li=!1,rs=!1,Vt=gn.getUniforms(),hn=Je.uniforms;if(fe.useProgram(gn.program)&&(Js=!0,li=!0,rs=!0),ee.id!==$&&($=ee.id,li=!0),Js||K!==R){fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Vt.setValue(Y,"projectionMatrix",R.projectionMatrix),Vt.setValue(Y,"viewMatrix",R.matrixWorldInverse);let xn=Vt.map.cameraPosition;xn!==void 0&&xn.setValue(Y,lt.setFromMatrixPosition(R.matrixWorld)),st.logarithmicDepthBuffer&&Vt.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Vt.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,li=!0,rs=!0)}if(Je.needsLights&&(Tn.state.sunShadowMap.length>0&&Vt.setValue(Y,"sunShadowMap",Tn.state.sunShadowMap,mt),Tn.state.directionalShadowMap.length>0&&Vt.setValue(Y,"directionalShadowMap",Tn.state.directionalShadowMap,mt),Tn.state.spotShadowMap.length>0&&Vt.setValue(Y,"spotShadowMap",Tn.state.spotShadowMap,mt),Tn.state.pointShadowMap.length>0&&Vt.setValue(Y,"pointShadowMap",Tn.state.pointShadowMap,mt)),ne.isSkinnedMesh){Vt.setOptional(Y,ne,"bindMatrix"),Vt.setOptional(Y,ne,"bindMatrixInverse");let en=ne.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Vt.setValue(Y,"boneTexture",en.boneTexture,mt))}ne.isBatchedMesh&&(Vt.setOptional(Y,ne,"batchingTexture"),Vt.setValue(Y,"batchingTexture",ne._matricesTexture,mt),Vt.setOptional(Y,ne,"batchingIdTexture"),Vt.setValue(Y,"batchingIdTexture",ne._indirectTexture,mt),Vt.setOptional(Y,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Vt.setValue(Y,"batchingColorTexture",ne._colorsTexture,mt));let ci=re.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&G.update(ne,re,gn),(li||Je.receiveShadow!==ne.receiveShadow)&&(Je.receiveShadow=ne.receiveShadow,Vt.setValue(Y,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&q.environment!==null&&(hn.envMapIntensity.value=q.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=hv()),li){if(Vt.setValue(Y,"toneMappingExposure",L.toneMappingExposure),Je.needsLights&&j(hn,rs),ze&&ee.fog===!0&&Fe.refreshFogUniforms(hn,ze),Fe.refreshMaterialUniforms(hn,ee,Ne,tt,w.state.transmissionRenderTarget[R.id]),Je.needsLights&&Je.numLightProbeGrids>0){let en=C,xn=0;for(let On of w.state.lightProbeGridArray)On.texture!==null&&(en.textures[xn]=On.texture,en.min[xn]=On.boundingBox.min,en.max[xn]=On.boundingBox.max,en.resolution[xn]=On.resolution,en.intensity[xn]=On.intensity,xn++);for(let On in en)en[On].length=xn;hn.probesSH.value=en.textures,hn.probesMin.value=en.min,hn.probesMax.value=en.max,hn.probesResolution.value=en.resolution,hn.probesIntensity.value=en.intensity}vo.upload(Y,is(Je),hn,mt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(vo.upload(Y,is(Je),hn,mt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Vt.setValue(Y,"center",ne.center),Vt.setValue(Y,"modelViewMatrix",ne.modelViewMatrix),Vt.setValue(Y,"normalMatrix",ne.normalMatrix),Vt.setValue(Y,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let en=ee.uniformsGroups;for(let xn=0,On=en.length;xn<On;xn++){let $s=en[xn];ge.update($s,gn),ge.bind($s,gn)}}return gn}function j(R,q){R.ambientLightColor.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function zi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(R,q,re){let ee=it.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=q,it.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let re=it.get(R);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,re=0){ie=R,Z=q,X=re;let ee=null,ne=!1,ze=!1;if(R){let Be=it.get(R);if(Be.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(Y.FRAMEBUFFER,Be.__webglFramebuffer),we.copy(R.viewport),Ge.copy(R.scissor),me=R.scissorTest,fe.viewport(we),fe.scissor(Ge),fe.setScissorTest(me),$=-1;return}else if(Be.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Be.__hasExternalTextures)mt.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let gt=R.depthTexture;if(Be.__boundDepthTexture!==gt){if(gt!==null&&it.has(gt)&&(R.width!==gt.image.width||R.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let rt=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[q])?ee=rt[q][re]:ee=rt[q],ne=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?ee=it.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?ee=rt[re]:ee=rt,we.copy(R.viewport),Ge.copy(R.scissor),me=R.scissorTest}else we.copy(at).multiplyScalar(Ne).round(),Ge.copy(yt).multiplyScalar(Ne).round(),me=St;if(re!==0&&(ee=D),fe.bindFramebuffer(Y.FRAMEBUFFER,ee)&&fe.drawBuffers(R,ee),fe.viewport(we),fe.scissor(Ge),fe.setScissorTest(me),ne){let Be=it.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,re)}else if(ze){let Be=q;for(let We=0;We<R.textures.length;We++){let rt=it.get(R.textures[We]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+We,rt.__webglTexture,re,Be)}}else if(R!==null&&re!==0){let Be=it.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Be.__webglTexture,re)}$=-1};function ss(R){let q=it.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=st.textureFormatReadable(R.format),q.__typeReadable=st.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,re,ee,ne,ze,Ze,Be=0){if(!(R&&R.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We){let rt=fe.getBoundFramebuffer(Y.READ_FRAMEBUFFER);fe.bindFramebuffer(Y.READ_FRAMEBUFFER,We);try{let gt=R.textures[Be],Ot=gt.format,$e=gt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Be);let Lt=ss(gt);if(Lt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ee&&re>=0&&re<=R.height-ne&&Y.readPixels(q,re,ee,ne,Pe.convert(Ot),Pe.convert($e),ze)}finally{fe.bindFramebuffer(Y.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(R,q,re,ee,ne,ze,Ze,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We)if(q>=0&&q<=R.width-ee&&re>=0&&re<=R.height-ne){let rt=fe.getBoundFramebuffer(Y.READ_FRAMEBUFFER);fe.bindFramebuffer(Y.READ_FRAMEBUFFER,We);let gt=R.textures[Be],Ot=gt.format,$e=gt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Be);let Lt=ss(gt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,rn),Y.bufferData(Y.PIXEL_PACK_BUFFER,ze.byteLength,Y.STREAM_READ),Y.readPixels(q,re,ee,ne,Pe.convert(Ot),Pe.convert($e),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(Y.READ_FRAMEBUFFER,rt);let Yt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await r0(Y,Yt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,rn),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ze),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(rn),Y.deleteSync(Yt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,re=0){let ee=Math.pow(2,-re),ne=Math.floor(R.image.width*ee),ze=Math.floor(R.image.height*ee),Ze=q!==null?q.x:0,Be=q!==null?q.y:0;mt.setTexture2D(R,0),fe.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,re,0,0,Ze,Be,ne,ze),fe.unbindTexture()},this.copyTextureToTexture=function(R,q,re=null,ee=null,ne=0,ze=0){let Ze,Be,We,rt,gt,Ot,$e,Lt,rn,Yt=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(re!==null)Ze=re.max.x-re.min.x,Be=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,rt=re.min.x,gt=re.min.y,Ot=re.isBox3?re.min.z:0;else{let Vt=Math.pow(2,-ne);Ze=Math.floor(R.width*Vt),Be=Math.floor(R.height*Vt),R.isDataArrayTexture?We=Yt.depth:R.isData3DTexture?We=Math.floor(Yt.depth*Vt):We=1,rt=0,gt=0,Ot=0}ee!==null?($e=ee.x,Lt=ee.y,rn=ee.z):($e=0,Lt=0,rn=0);let jt=Pe.convert(q.format),Ln=Pe.convert(q.type),Je;q.isData3DTexture?(mt.setTexture3D(q,0),Je=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(mt.setTexture2DArray(q,0),Je=Y.TEXTURE_2D_ARRAY):(mt.setTexture2D(q,0),Je=Y.TEXTURE_2D),fe.activeTexture(Y.TEXTURE0),fe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),fe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),fe.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let Tn=fe.getParameter(Y.UNPACK_ROW_LENGTH),Rt=fe.getParameter(Y.UNPACK_IMAGE_HEIGHT),kn=fe.getParameter(Y.UNPACK_SKIP_PIXELS),gn=fe.getParameter(Y.UNPACK_SKIP_ROWS),Js=fe.getParameter(Y.UNPACK_SKIP_IMAGES);fe.pixelStorei(Y.UNPACK_ROW_LENGTH,Yt.width),fe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Yt.height),fe.pixelStorei(Y.UNPACK_SKIP_PIXELS,rt),fe.pixelStorei(Y.UNPACK_SKIP_ROWS,gt),fe.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ot);let li=R.isDataArrayTexture||R.isData3DTexture,rs=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Vt=it.get(R),hn=it.get(q),ci=it.get(Vt.__renderTarget),en=it.get(hn.__renderTarget);fe.bindFramebuffer(Y.READ_FRAMEBUFFER,ci.__webglFramebuffer),fe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let xn=0;xn<We;xn++)li&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,it.get(R).__webglTexture,ne,Ot+xn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,it.get(q).__webglTexture,ze,rn+xn)),Y.blitFramebuffer(rt,gt,rt+Ze,gt+Be,$e,Lt,$e+Ze,Lt+Be,Y.DEPTH_BUFFER_BIT,Y.NEAREST);fe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),fe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||it.has(R)){let Vt=it.get(R),hn=it.get(q);fe.bindFramebuffer(Y.READ_FRAMEBUFFER,H),fe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,V);for(let ci=0;ci<We;ci++)li?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Vt.__webglTexture,ne,Ot+ci):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Vt.__webglTexture,ne),rs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,hn.__webglTexture,ze,rn+ci):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,hn.__webglTexture,ze),ne!==0?Y.blitFramebuffer(rt,gt,rt+Ze,gt+Be,$e,Lt,$e+Ze,Lt+Be,Y.COLOR_BUFFER_BIT,Y.NEAREST):rs?Y.copyTexSubImage3D(Je,ze,$e,Lt,rn+ci,rt,gt,Ze,Be):Y.copyTexSubImage2D(Je,ze,$e,Lt,rt,gt,Ze,Be);fe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),fe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else rs?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Je,ze,$e,Lt,rn,Ze,Be,We,jt,Ln,Yt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,ze,$e,Lt,rn,Yt.width,Yt.height,We,jt,Yt.data):Y.texSubImage3D(Je,ze,$e,Lt,rn,Ze,Be,We,jt,Ln,Yt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ze,$e,Lt,Ze,Be,jt,Ln,Yt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ze,$e,Lt,Yt.width,Yt.height,jt,Yt.data):Y.texSubImage2D(Y.TEXTURE_2D,ze,$e,Lt,Ze,Be,jt,Ln,Yt);fe.pixelStorei(Y.UNPACK_ROW_LENGTH,Tn),fe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rt),fe.pixelStorei(Y.UNPACK_SKIP_PIXELS,kn),fe.pixelStorei(Y.UNPACK_SKIP_ROWS,gn),fe.pixelStorei(Y.UNPACK_SKIP_IMAGES,Js),ze===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Je),fe.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){Z=0,X=0,ie=null,fe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};function Na(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _n;l.morphTargetsRelative=a;let c=0;for(let d=0;d<i.length;++d){let h=i[d],p=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(t){let d=0,h=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let x=0;x<g.count;++x)h.push(g.getX(x)+d);d+=i[p].attributes.position.count}l.setIndex(h)}for(let d in r){let h=$0(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in o){let h=o[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let p=0;p<h;++p){let g=[];for(let A=0;A<o[d].length;++A)g.push(o[d][A][p]);let x=$0(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function $0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=d.isInterleavedBufferAttribute?jn:d.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new bn(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let h=l/t;for(let p=0,g=d.count;p<g;p++)for(let x=0;x<t;x++){let A=d.getComponent(p,x);a.setComponent(p+h,x,A)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var uv=new Float64Array(1),I2=new Int32Array(uv.buffer);var xe={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},wt=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function dv(i,e={}){return new Rn({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function _t(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){let[d,h,p]=[o.getX(c),o.getY(c),o.getZ(c)].map(g=>Math.round(g*1e3)/1e3);o.setXYZ(c,d+(wt(d,h,p,1)-.5)*t,h+(wt(d,h,p,2)-.5)*t,p+(wt(d,h,p,3)-.5)*t)}for(let c=0;c<o.count;c+=3){let d=1-wt(o.getX(c),o.getY(c+1),o.getZ(c+2),4)*n;for(let h=0;h<9;h++)a[c*3+h]=d}r.setAttribute("color",new bn(a,3)),r.computeVertexNormals();let l=new It(r,dv(e,s));return l.castShadow=l.receiveShadow=!0,l}var F=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),Re=(i,e,t,n,s={})=>_t(new ln(1,s.detail??2).scale(i,e,t),n,s),Ar=(i,e,t=11,n={})=>_t(new Yi(i.map(([s,r])=>new be(s,r)),t),e,n),Fn=(i,e,t,n,s)=>_t(new Us(i,e,t),n,s),ht=(i,e,t,n,s)=>_t(new di(i,e,t),n,{jitter:.01,...s}),Ct=(i,e,t,n,s=6)=>{let[r,o]=[new J(...i),new J(...e)],a=_t(new kt(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new J(0,1,0),o.sub(r).normalize()),a};function cn(i,e,t=.18){return new It(new Ni(i,24,16),new Rn({color:e,roughness:t}))}function Vs(i,e,t){i.updateMatrixWorld(!0);let n=new xr(new J(e,t,9),new J(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var ys=null,Qu=(i=0)=>ys?.act==="walk"?Math.sin((ys.t+i)*Math.PI*2):0;function ah(i=1){let e=new Ht;return e.add(F(Re(.13,.17,.09,xe.red,{detail:1}),0,.03,.15),F(Re(.15,.22,.1,xe.red,{detail:1}),0,.09,0),F(Re(.12,.16,.09,xe.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function Er(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let h of[-n,n]){let p=Vs(e,h,t),g=F(new Ht,h,t,p);if(g.userData={part:"eye"},o){let x=cn(o,16777215,.35);x.scale.z=.5,g.add(x,F(cn(o*.62,xe.ink),h*-.06,0,o*.24),F(cn(o*.2,16777215),h*-.06-o*.2,o*.24,o*.8))}else{let x=cn(s,xe.ink);x.scale.set(.9,1.15,.6),g.add(x,F(cn(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(g),i.add(F(Re(.09*r,.05*r,.03,16757665,{detail:1}),h*1.45,t-.17*r,Vs(e,h*1.45,t-.17*r)))}let l=t-.13*r,c=Vs(e,0,l),d=Fn(.13*r,.3*r,4,xe.beak,{jitter:0});d.scale.y=1,d.scale.x=1.15,i.add(F(d,0,l,c+.09*r,Math.PI/2,0,0)),a&&i.add(F(Re(.065*r,.12*r,.05*r,xe.red,{detail:1}),0,l-.17*r,c+.05*r))}function yn(i,e,t=0){let n=new Ht,s=-e;n.add(Ct([0,0,0],[0,s+.06,0],.045,xe.leg));for(let o of[-.6,0,.6])n.add(Ct([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,xe.leg,5));n.add(Ct([0,s+.05,0],[0,s+.035,-.13],.035,xe.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1},F(n,i,e+Math.max(0,Qu(r+.25))*.13,t,-Qu(r)*.75)}function Ti(i,e,t,n,{s=1,lift:r=0,color:o=xe.feather}={}){let a=new Ht;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,c,d],h)=>{a.add(F(Re(.09,d,.16,o,{detail:1}),.02*h,c-.12,l,.35+h*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},F(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(Qu())*.35+(ys?.act==="happy"?.5+ys.t*.7:0)))}function Gs(i,e,t,n=xe.black,s=1){let r=new Ht;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=Re(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},F(r,i,e,t,-.75,0,0)}var Tr="",ed=i=>{Tr=ep[i]?i:""},ep={party(){let i=new Ht;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(F(_t(new kt(t((e+1)/5)+.001,t(e/5),.19,9),e%2?xe.gold:xe.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(F(Re(.12,.12,.12,xe.red,{detail:1}),0,.98,0)),i},santa(){let i=new Ht;return i.add(F(_t(new ii(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),Ws([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],xe.red,.02,10)),i.add(_i([.08,.52,0],[.5,.48,.05],.2,.13,xe.red),_i([.48,.5,.05],[.72,.16,.1],.14,.07,xe.red),F(Re(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new Ht,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(Ws([[.44,-.04],[.46,.24],[.4,.3]],xe.red,0,12),Ws([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(F(_t(new ii(t,.045,6,14),xe.gold,e),0,n,0,Math.PI/2));i.add(F(Re(.2,.09,.08,xe.gold,e),0,.12,.46),F(Re(.09,.1,.08,16767336,e),0,.19,.46),F(Re(.075,.075,.06,xe.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(Ct([t*.4,.2,-.08],[t*.68,.24,-.08],.035,xe.gold),F(Re(.3,.13,.04,xe.gold,e),t*.86,.27,-.08,0,0,t*.12),F(Re(.23,.085,.05,xe.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function ji(i,e,t,n,s,r,o=0){if(!Tr)return F(ah(i),e,t,n,o);let a=ep[Tr]();return a.scale.setScalar(r),F(a,e,s,n,o-.06)}function tp(){let i=new Ht;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=_t(new kt(.84,.6,1.08,1,1,!0,t,n),e%2?xe.red:16777215,{jitter:0,extra:{side:tn}});i.add(F(s,0,.56,0))}return i.add(F(_t(new ii(.85,.065,6,14),xe.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(F(_t(new kt(.33,.33,.05,12),xe.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),F(Ua(.21,xe.red),0,.575,.8,-.2)),i}function K0(i,e,t,n=1){let s=Vs(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=_t(new kt(.2*n,.17*n,.07*n,7),xe.ink,{jitter:0,extra:{roughness:.15}});i.add(F(o,r,t,s,Math.PI/2,0,0)),i.add(F(ht(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(Ct([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,xe.ink))}i.add(F(ht(.16*n,.05*n,.05*n,xe.ink),0,t+.05*n,s))}function j0(i,e,t,n,s){let r=new Ht;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},F(r,t,n,s)}var td={egg(){let i=new Ht,e=new Ht,t=F(Re(.56,.68,.54,xe.yellow),0,.86,0);if(e.add(t),Tr)e.add(ji(.72,0,1.53,0,1.31,.98));else{let o=new Yi([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,c])=>new be(l,c)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(F(_t(o,xe.shell,{jitter:.015,extra:{side:tn}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new Yi(n.map(([o,a])=>new be(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(_t(s,xe.shell,{jitter:.015,extra:{side:tn}})),Er(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([c,d])=>[c,d,Vs(i,c,d)+.004];return i.add(Ct(l(o),l(a),.013,12163704,4)),a}),i.add(j0("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new Ht,e=new Ht,t=F(Re(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),Tr)e.add(ji(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(Ct([n*.08,1.74,.06],[n*.2,1.93,.04],.02,xe.hair,4),Ct([n*.2,1.93,.04],[n*.48,2.05,.08],.015,xe.hair,4));return K0(e,t,1.42,.84),e.add(F(Fn(.1,.22,4,xe.beak,{jitter:0}),0,1.25,Vs(t,0,1.25)+.07,Math.PI/2)),i.add(F(Re(.5,.46,.5,xe.yellow),0,.78,0),j0("neck",e,0,1.05,.05)),i.add(Ti(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Ti(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(Gs(0,.92,-.4,16172087,.34),yn(-.17,.42),yn(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new Ht,e=F(Re(.46,.42,.42,xe.yellow),0,1.75,0);return i.add(e,Ws([[.15,0],[.11,.25],[.11,.5],[.16,.72]],xe.yellow,.86,8)),i.add(F(Re(.48,.34,.44,xe.yellow),0,.72,0),ji(.72,0,2.17,0,1.97,.93)),i.add(Ti(-1,.46,.86,0,{s:.68,color:xe.yellow,lift:.18}),Ti(1,.46,.86,0,{s:.68,color:xe.yellow,lift:.18}),yn(-.18,.5),yn(.18,.5)),Er(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(Gs(0,.84,-.36,xe.yellow,.42)),i},cool(){let i=new Ht,e=Ws([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],xe.coat,.48,12);if(i.add(e,Gs(0,.95,-.5,xe.feather,.45),yn(-.22,.52),yn(.22,.52)),Tr)i.add(ji(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(F(Fn(.17,s,4,xe.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));K0(i,e,1.66,.98),i.add(F(Fn(.12,.26,4,xe.beak,{jitter:0}),0,1.44,Vs(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new Ht,s=(r,o,a,l)=>{let c=_i(r,o,a,a*.75,l);return c.scale.z=.6,c};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,xe.feather),F(Re(.13,.13,.1,xe.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,xe.feather));for(let r of[-.05,.03,.1])n.add(Ct([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,xe.feather,5));n.userData={part:"wing",side:t},i.add(F(n,t*.47,1.3,0))}return i},puff(){let i=new Ht,e=F(Re(.98,.76,.8,xe.coat),0,1.13,0);return i.add(e,ji(.95,0,1.92,0,1.76,1.15),Ti(-1,.93,1.2,0,{s:.95,lift:.12}),Ti(1,.93,1.2,0,{s:.95,lift:.12})),i.add(Gs(.2,1.5,-.62,xe.coat,.8),yn(-.3,.5),yn(.3,.5)),Er(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new Ht,e=Ws([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],xe.coat,.44,12);return i.add(e,ji(.95,0,2.58,0,2.31,.76),Ti(-1,.62,1.12,0),Ti(1,.62,1.12,0),Gs(.12,1.16,-.52,xe.black,1.05),yn(-.24,.55),yn(.24,.55)),Er(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new Ht,e=new Ht,t=F(Re(.56,.52,.86,xe.coat),0,1.1,-.1),n=Ar([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],xe.coat,10);F(n,0,1.18,.38,.38),e.add(t,n,ji(.95,0,2.42,.86,2.3,.68,.3),Ti(-1,.52,1.36,.05,{s:1.1,lift:.3}),Ti(1,.52,1.36,.05,{s:1.1,lift:.3}),Gs(0,1.35,-.84,xe.black,1.1));for(let s of[-.24,.24]){let r=cn(.15,16777215,.35);e.add(F(r,s,2.12,.92)),e.add(F(cn(.09,xe.ink),s*1.32,2.13,.99),F(cn(.028,16777215),s*1.55,2.17,1.04))}if(e.add(F(Fn(.14,.38,4,xe.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),F(Fn(.11,.27,4,xe.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),F(Re(.08,.17,.07,xe.red,{detail:1}),0,1.68,1.02)),ys)e.add(yn(-.22,.78,0),yn(.22,.78,0));else{e.add(Ct([-.2,.72,.05],[-.2,.42,.32],.05,xe.leg),Ct([-.2,.42,.32],[-.2,.07,.2],.045,xe.leg));for(let s of[-.5,0,.5])e.add(Ct([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,xe.leg,5));e.add(Ct([.2,.75,-.2],[.2,.5,-.62],.05,xe.leg),Ct([.2,.5,-.62],[.2,.62,-1.05],.045,xe.leg));for(let s of[-.5,0,.5])e.add(Ct([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,xe.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new Ht,e=new Ht,t=Ws([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],xe.coat,.44,12);e.add(t,ji(1,0,2.27,0,2.04,.84),Gs(0,1,-.5,xe.feather,.9),yn(-.22,.52),yn(.22,.52)),Er(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=Vs(t,0,1.66);e.add(F(Fn(.14,.32,4,xe.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),F(Fn(.11,.24,4,xe.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),F(Re(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(F(Re(.06,.14,.06,xe.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new Ht;r.add(F(Re(.12,.42,.1,xe.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(F(Re(.1,l,.045,o%2?xe.feather:xe.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(F(r,s*.42,1.36,0,0,0,s*(ys?.2:1.72)))}return ys||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),ys&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=Q0(1);return Er(i,i.userData.body,1.62,{gap:.21}),i.add(ji(1,0,2.1,0,1.93,.96),Gs(-.1,1.05,-.72,xe.coat,.95)),i},king(){let i=Q0(1.12);Er(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1});let e=new Yi([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new be(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(_t(e,xe.red,{jitter:.03,extra:{side:tn}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(F(Re(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}if(i.add(F(_t(new ii(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2)),i.userData.turn=-.3,Tr)return i.add(ji(1,0,2.3,0,2.16,1.06)),i;i.add(F(_t(new kt(.47,.45,.17,12,1,!0),xe.gold,{jitter:0,extra:{side:tn,metalness:.25,roughness:.4}}),0,2.2,0));for(let t=0;t<9;t++){let n=t/9*Math.PI*2;i.add(F(Fn(.17,.62,4,xe.black,{jitter:.02}),Math.sin(n)*.4,2.55,Math.cos(n)*.4,Math.cos(n)*.24,0,-Math.sin(n)*.24))}return[xe.red,xe.blue,xe.green,xe.blue,xe.red].forEach((t,n)=>{let s=(n-2)*.52;i.add(F(Re(.06,.06,.04,t,{detail:1,extra:{roughness:.2}}),Math.sin(s)*.47,2.2,Math.cos(s)*.47))}),i}};function Ws(i,e,t,n){return F(Ar(i,e,n),0,t,0)}function _i(i,e,t,n,s){let[r,o]=[new J(...i),new J(...e)],a=_t(new kt(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new J(0,1,0),o.sub(r).normalize()),a}function Ua(i,e){let t=new qi;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return _t(new gs(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function Q0(i){let e=new Ht,t=Ws([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),xe.coat,.3,13);return e.add(t,Ti(-1,.8*i,.98*i,.12,{s:i}),Ti(1,.8*i,.98*i,.12,{s:i}),yn(-.3*i,.42),yn(.3*i,.42)),e.userData.body=t,e}function np(){let i=new Ht,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(F(ht(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(F(ht(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(F(ht(.18,2.6,.18,t),n,1.36,.62),F(ht(.14,.14,1.2,t),n,2.6,0));return i.add(F(ht(2.7,.1,1.2,e),0,2.72,.05)),i.add(F(ht(.3,.3,.12,xe.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),F(ht(.07,.12,.02,xe.ink),0,1.28,.79)),i.userData.turn=0,i}function ip(){let i=new Ht,e=(t,n)=>Re(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===xe.gold?{metalness:.3,roughness:.35}:{}});i.add(F(e(1,xe.gold),0,.86,0),F(Ua(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=wt(t,1,2)*Math.PI*2,s=.12+wt(t,5,2)*.42,r=.62+s*.42+(wt(t,2,8)-.5)*.12,o=n+.55+wt(t,3,3)*.35;i.add(Ct([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(wt(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(F(Ar([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var nd=i=>{ys=i};var{sin:D2,cos:N2,PI:U2,abs:F2,max:O2,min:z2,round:B2,floor:k2,hypot:H2,exp:G2,sqrt:V2}=Math;var fv=i=>[0,2,4].map(e=>parseInt(i.slice(e,e+2),16));var ri=(i,e,t,n,s)=>({alt:i,v:[...e,...t,...n,...s]}),sp=[[.2,.29,.55],[.23,.33,.6],[.17,.25,.5],[.42,.48,.8]],rp=ri(38,[1,1,1],[1,1,1],[.62,.69,.85],[1,1,1]),W2={pm:[ri(-17,...sp),ri(-13,[.28,.38,.74],[.32,.42,.78],[.26,.34,.68],[.48,.54,.9]),ri(-10,[.36,.42,.88],[.41,.47,.92],[.34,.38,.8],[.54,.57,.98]),ri(-7,[.52,.44,.84],[.58,.5,.88],[.48,.4,.78],[.64,.56,.94]),ri(-4,[.7,.5,.74],[.78,.58,.8],[.64,.46,.72],[.78,.62,.86]),ri(-1,[.98,.66,.66],[1.04,.78,.68],[.64,.5,.8],[.9,.7,.84]),ri(4,[1.12,.8,.62],[1.32,1.02,.54],[.52,.56,.92],[.98,.83,.9]),ri(14,[1.05,.94,.82],[1.14,1.01,.78],[.58,.64,.9],[1.02,.96,.92]),rp],am:[ri(-15,...sp),ri(-9,[.4,.5,.72],[.45,.55,.74],[.38,.47,.68],[.58,.64,.86]),ri(-3.5,[.8,.7,.86],[.84,.76,.88],[.72,.65,.82],[.86,.79,.92]),ri(2,[1.04,.9,.9],[1.08,.95,.86],[.7,.68,.86],[1,.92,.92]),ri(12,[1.02,1.01,.97],[1.03,1.02,.94],[.64,.7,.86],[1.01,1,.98]),rp]};var id={skin:"E09468 FCC898 FCE4C8",red:"A81C34 EC4038 FC8C70",blue:"2C4498 4878E0 80ACFC",shirt:"A89060 DCCCA4 F8F0D8",navy:"242A40 444C64 6C7690",leg:"D06C14 F88C20 FCB850"};for(let i in id){let e=id[i].split(" ").map(fv);id[i]=[...e,e[0].map((t,n)=>t*.36+[6,0,14][n])]}var Se=(i=0,e=0,t=0)=>new J(i,e,t),{sin:se,cos:pt,PI:ot,abs:mn,max:Ut,min:vn,random:Mt,hypot:nn,atan2:Pn,sqrt:bo}=Math,je=(i,e=0,t=1)=>Ut(e,vn(t,i)),ke=(i,e,t)=>i+(e-i)*t,Wn=i=>{let e=je(i);return e*e*(3-2*e)},Ft=(i,e,t,n)=>ke(e,i,Math.exp(-t*n)),Ms=(i,e,t,n)=>i+Pn(se(e-i),pt(e-i))*(1-Math.exp(-t*n)),Qn=i=>i[Math.floor(Mt()*i.length)],Q=(i,e)=>i+Mt()*(e-i),ud=Math.floor,vs=(i,e=.25)=>Wn(i/e)*(1-Wn((i-1+e)/e)),Ys=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function uh(i){let e=new Rn({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var _d={front:uh(gi),double:uh(tn)},dp={value:0};function dd(i){let e=uh(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=dp,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var sd={front:dd(gi),double:dd(tn)},yi=0,rd=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{dp.value=yi*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),Qi=i=>Object.assign(i,{transparent:!0,depthWrite:!1}),Fa=1.5,fp=new wn({color:4861738,side:Un});fp.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function pp(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new qt().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let d=0;d<r;d++)a[d*3]=l.r*(o?o.getX(d):1),a[d*3+1]=l.g*(o?o.getY(d):1),a[d*3+2]=l.b*(o?o.getZ(d):1);let c=new _n;return c.setAttribute("position",s.attributes.position),c.setAttribute("normal",s.attributes.normal),c.setAttribute("color",new bn(a,3)),c});return Na(t)}function pv(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let c=r(l),d=s.get(c)||Se();d.x+=n.getX(l),d.y+=n.getY(l),d.z+=n.getZ(l),s.set(c,d)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new _n;return a.setAttribute("position",t),a.setAttribute("grow",new bn(o,3)),new It(a,fp)}function sn(i,{ink:e=0,cast:t=!0,mat:n=_d}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function c(d){for(let h of d.children){if(h.userData.part){s.push(h);continue}h.isMesh&&!h.userData.keep&&((h.material.side===tn?r.double:r.front).push(h),o.push(h)),c(h)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let c of["front","double"])if(r[c].length){let d=new It(pp(r[c],a),n[c]);d.castShadow=t,d.receiveShadow=!0,l.push(d),e&&c==="front"&&l.push(pv(d.geometry,e))}return s.forEach(c=>i.attach(c)),o.forEach(c=>c.removeFromParent()),l.length&&i.add(...l),s.forEach(c=>{c.userData.base=c.rotation.clone(),sn(c,{ink:e/(c.scale.x||1),cast:t,mat:n})}),i}var Ye=(...i)=>{let e=new Ht;return i.length&&e.add(...i),e},Oi=(i,e,t,n,...s)=>{let r=F(Ye(...s),e,t,n);return r.userData.part=i,r},Rr=(i,e)=>e>-3.2?0:(-e-3.2)*.035+Ut(0,se(i*.24+1.4)+.55)*vn(1,(-e-3.2)/9)*.95,En={x:-2.35,y:0,z:.95},ei={x:-2.72,z:.16},Ba=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function mv(){let i=Ye(),e=[],t=[],n=(P,O,D,H,V=90,Z=3.2)=>{let X={kind:P,g:O,h:D,r:H,busy:0,snow:1,turn:O.rotation.z,size:O.scale.x,swing:new Ys(V,Z),puff:new Ys(180,8)};return e.push(X),X},s;{let P=new Ei(80,46,100,62).rotateX(-ot/2).translate(0,0,-12).toNonIndexed(),O=P.attributes.position;for(let Z=0;Z<O.count;Z++){let X=Math.round(O.getX(Z)*100)/100,ie=Math.round(O.getZ(Z)*100)/100,$=X+(wt(X,ie,1)-.5)*.5,K=ie+(wt(X,ie,2)-.5)*.5;O.setXYZ(Z,$,Rr($,K)+(K<-3?(wt(X,ie,3)-.5)*.12:0),K)}let D=new Float32Array(O.count*3),H=new et,V=new et;for(let Z=0;Z<O.count;Z+=3){let X=(O.getX(Z)+O.getX(Z+1)+O.getX(Z+2))/3,ie=(O.getZ(Z)+O.getZ(Z+1)+O.getZ(Z+2))/3,$=wt(X,ie,5),K=se(X*.55+ie*.8)*.5+.5;H.set(8373585).lerp(V.set(10737761),K*.55+$*.25).lerp(V.set(5941324),$>.82?.45:0);let we=Ba(X,ie)+($-.5)*.3,Ge=mn(X+3.6+(ie+1)*.35)<.75&&ie<-.6&&ie>-4?.8:9;vn(we,Ge)<1?H.set(15320971).lerp(V.set(14200172),$*.8):we<1.22&&H.lerp(V.set(13482860),.55);for(let me=0;me<3;me++)H.toArray(D,(Z+me)*3)}P.setAttribute("color",new bn(D,3)),P.computeVertexNormals(),s=new It(P,dd(gi)),s.receiveShadow=!0}let r=Ye(),o=14174266,a=12139056,l=16773592,c=7029592;r.add(F(ht(3,2,2.6,o),0,1,0));for(let P=0;P<9;P++)r.add(F(ht(.03,2,.02,a),-1.32+P*.33,1,1.31));let d=new qi([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([P,O])=>new be(P,O)));r.add(F(_t(new gs(d,{depth:2.6,bevelEnabled:!1}),o,{jitter:0}),0,0,-1.3));for(let P of[-1,1]){r.add(F(ht(.92,.13,3.05,c),P*1.5,2.32,0,0,0,P*-1.32),F(ht(1.64,.13,3.05,c),P*.68,3.1,0,0,0,P*-.49));for(let O=0;O<7;O++)r.add(F(ht(1.62,.05,.05,8541805),P*.69,3.19,-1.35+O*.45,0,0,P*-.49));r.add(F(ht(.1,2.05,.1,l),P*1.5,1,1.3))}r.add(F(ht(1.34,1.5,.08,l),0,.75,1.32),F(ht(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),F(ht(.62,.62,.08,l),0,2.45,1.32),F(ht(.42,.42,.08,16767354),0,2.45,1.36));let h=Oi("cap",0,0,0,...[-1,1].map(P=>F(ht(1.72,.2,3.16,16777215),P*.7,3.2,0,0,0,P*-.47)),F(Re(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));h.visible=!1,r.add(h);let p=Oi("door",-.56,.68,1.39,F(ht(1.12,1.3,.05,11023405),.56,0,0));for(let P of[-1,1])p.add(F(ht(.11,1.6,.04,l),.56,0,.035,0,0,P*.7));r.add(p),r.add(F(ht(.04,.42,.03,l),0,2.45,1.41),F(ht(.42,.04,.03,l),0,2.45,1.41)),F(r,-4.7,0,-4.3,0,.5);let g=n("barn",r,1.6,1.75,160,7),x=Ye();for(let[P,O]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])x.add(Ct([P,0,O],[P*.25,3.5,O*.25],.045,12169894,4));for(let P of[.9,1.8,2.7]){let O=.5*(1-P/4.7);for(let D of[-1,1])x.add(Ct([-O,P,D*O],[O,P,D*O],.03,12169894,4),Ct([D*O,P,-O],[D*O,P,O],.03,12169894,4))}F(x,4.1,Rr(4.1,-7)-.1,-7),i.add(x);let A=F(Ye(),4.1,Rr(4.1,-7)+3.5,-6.7);for(let P=0;P<10;P++){let O=F(ht(.2,.78,.03,P%2?16183266:14703176),0,.62,0,0,.35),D=Ye(O);D.rotation.z=P/10*ot*2,A.add(D)}A.add(F(Re(.13,.13,.1,8022624,{detail:1}),0,0,.03)),sn(A,{mat:sd});let y=(P,O,D,H,V=!0)=>{let Z=Ye();Z.add(_i([0,0,0],[.03,1.3,0],.21,.13,9067068),_i([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([ie,$,K,we],Ge)=>Z.add(F(Re(we,we*.88,we,new et(H).offsetHSL(0,0,(Ge-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),ie,$,K))),Z.scale.setScalar(D),F(Z,P,Rr(P,O),O,0,wt(P,O,1)*.6-.3);let X=n("tree",Z,1.75*D,1.25*D,60,2.6);if(V)for(let ie=0;ie<8;ie++){let $=-1.4+wt(ie,P,1)*2.8,K=1.6+wt(ie,P,2)*1.2;t.push({tr:X,on:Se(se($)*.98,K,.25+pt($)*.75),pos:Se(),v:Se(),state:"on",t:0,size:D})}};y(4.7,-2.9,1.05,5614927),y(6.9,-4.6,1.15,6797654),y(-8.4,-4.2,1.2,6074451),y(2.5,-8.8,.8,7979106,!1),y(9.8,-3.2,1.1,5614927),y(-11.4,-3.4,1.15,6797654);let _=(P,O,D)=>{let H=Ye(_i([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([V,Z],X)=>H.add(F(Fn(V,.95,8,new et(3115612).offsetHSL(0,0,X*.025).getHex(),{jitter:.09,tint:.12}),0,Z,0,0,X))),H.scale.setScalar(D),F(H,P,Rr(P,O),O),O>-11.2&&mn(P)<8?n("pine",H,1.6*D,.95*D,70,3):i.add(H)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(P=>_(...P));{let P=(H,V)=>i.add(F(ht(.17,.95,.17,9396546,{jitter:.04}),H,.45,V,0,wt(H,V,1)*.4,(wt(H,V,2)-.5)*.08)),O=(H,V,Z,X)=>{for(let ie of[.36,.7])i.add(Ct([H,ie+(wt(H,ie,1)-.5)*.06,V+.1],[Z,ie+(wt(Z,ie,2)-.5)*.06,X+.1],.055,ie>.5?11040081:10185288,5))},D=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];D.forEach(([H,V],Z)=>{P(H,V),Z&&Z!==6&&O(...D[Z-1],H,V)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([H,V],Z,X)=>{P(H,V),Z&&O(...X[Z-1],H,V)})}let S=Ye();for(let P=0;P<9;P++){let O=P/9*ot*2;S.add(F(Re(.075+wt(P,5,1)*.025,.06,.07,P%2?10130332:8354438,{detail:1}),se(O)*.29,.04,pt(O)*.29,0,O))}for(let P=0;P<5;P++){let O=P*1.257+.3;S.add(Ct([se(O)*.24,.05,pt(O)*.24],[se(O)*-.03,.27,pt(O)*-.03],.034,P%2?7030320:8213046))}F(S,En.x,0,En.z),n("fire",S,.25,.42,200,9),i.add(Ct([ei.x-.5,.15,ei.z-.12],[ei.x+.42,.15,ei.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([P,O])=>F(Re(.012,.118,.118,14728068,{detail:1}),ei.x+P,.15,ei.z+O)));let I=Ye(F(ht(1.15,.08,.42,10185288),0,.12,0),F(ht(1.15,.26,.06,11040081),0,.24,.22,.15),F(ht(1.15,.26,.06,9396546),0,.24,-.22,-.15),F(ht(.06,.3,.5,9396546),-.58,.22,0),F(ht(.06,.3,.5,9396546),.58,.22,0),F(ht(1.08,.02,.4,8376562),0,.29,0));F(I,1.45,0,-1.35,0,-.08),n("trough",I,.25,.5,260,10),n("can",F(Ye(Ar([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let C=(P,O,D)=>{let H=Ye();for(let V=0;V<7;V++){let Z=V/7*ot*2;H.add(F(Re(.15,.19,.15,V%2?16091948:15235615,{detail:1}),se(Z)*.12,.18,pt(Z)*.12))}H.add(Ct([0,.32,0],[.04,.46,0],.03,6064700,5)),H.scale.setScalar(D),n("pumpkin",F(H,P,0,O),.2*D,.32*D,110,3)};C(-3.45,-1.15,1),C(-3.85,-.8,.75),C(4.95,.2,.9);for(let P=0;P<26;P++){let O=(wt(P,9,1)-.5)*24,D=-2+wt(P,9,2)*5;Ba(O,D)<1.35||i.add(F(Re(.09+wt(P,1,9)*.1,.07,.1,12170152,{detail:0}),O,.03,D))}for(let P=0;P<44;P++){let O=(wt(P,4,1)-.5)*24,D=-2.3+wt(P,4,2)*5.4;if(Ba(O,D)<1.25)continue;let H=[16777215,16767053,16748448,12164336][P%4],V=.2+wt(P,4,3)*.1;i.add(Ct([O,0,D],[O,V,D],.012,5020222,3));for(let Z=0;Z<5;Z++)i.add(F(Re(.05,.028,.05,H,{detail:0,jitter:0}),O+se(Z*1.257)*.065,V,D+pt(Z*1.257)*.065));i.add(F(Re(.04,.035,.04,16098851,{detail:0,jitter:0}),O,V+.02,D))}sn(i,{mat:sd}),s&&i.add(s),rd(i),e.forEach(P=>{sn(P.g,{mat:sd}),rd(P.g,P)}),rd(A);let T=new ms(pp([Re(.095,.1,.095,15877947,{detail:1})],new qt),_d.front,t.length);T.castShadow=!0,T.frustumCulled=!1,t.forEach((P,O)=>{P.tr.g.updateWorldMatrix(!0,!1);let D=P.tr.g.localToWorld(P.pos.copy(P.on));T.setMatrixAt(O,new qt().makeTranslation(D.x,D.y,D.z))});let w={value:0},f={value:new Qt(0,0,0,0)},M=new Rn({roughness:.9}),k=Ye();{let P=Na([-1,0,1].map(X=>new Us(.035,.3+(X?0:.08),3).translate(0,.15,0).rotateZ(-X*.38).translate(X*.05,0,0)));M.onBeforeCompile=X=>{X.uniforms.wind=w,X.uniforms.poke=f,X.vertexShader=`uniform float wind; uniform vec4 poke;
${X.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let O=new et,D=new et,H=[];for(let X=0;X<520;X++){let ie=(wt(X,7,1)-.5)*26,$=-6.5+wt(X,7,2)*9.8;Ba(ie,$)>1.2&&H.push([ie,$,X])}k=new ms(P,M,H.length);let V=new qt,Z=new bi;H.forEach(([X,ie,$],K)=>{let we=.7+wt($,7,3)*.8;V.compose(Se(X,Rr(X,ie),ie),Z.setFromAxisAngle(Se(0,1,0),wt($,7,4)*6),Se(we,we,we)),k.setMatrixAt(K,V),k.setColorAt(K,O.set(6270527).lerp(D.set(10935388),wt($,7,5)))}),k.receiveShadow=!0}let L=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([P,O,D,H])=>{let V=Ye();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([Z,X,ie])=>V.add(F(Re(ie,ie*.72,ie*.7,16777215,{detail:2,jitter:.08,tint:.02}),Z,X,0))),sn(V,{cast:!1}),V.scale.setScalar(H),V.userData.s=H,V.children.forEach(Z=>{Z.receiveShadow=!1,Z.material=fd}),F(V,P,O,D)});return{root:Ye(i,k,A,T,...e.map(P=>P.g),...L),wind:w,sails:A,clouds:L,pieces:e,apples:t,red:T,poke:f,grassMat:M,house:g,door:p,cap:h}}var fd=new Rn({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function pd(i,e,t){let n=Ye();n.add(F(Re(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),F(Re(.27,.3,.27,i),0,.72,.27));let s=Oi("neck",0,.78,.26);s.add(_i([0,-.04,0],[0,.36,.14],.2,.115,i),F(Re(.15,.155,.16,i),0,.42,.16));let r=F(ah(.55),0,.57,.17);s.add(r,F(Fn(.055,.15,4,xe.beak,{jitter:0}),0,.4,.35,ot/2+.1),F(Re(.035,.075,.035,xe.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=F(Ye(),a*.105,.46,.255);l.userData.part="eye",l.add(cn(.042,16777215),F(cn(.028,xe.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=Oi("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([c,d],h)=>l.add(F(Re(.055,d,.13,h?e:i,{detail:1}),0,-.14-h*.015,c,.75))),n.add(l)}let o=Oi("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let c=F(Re(.07,.3-mn(a)*.1,.04,l%2?e:i,{detail:1}),se(a)*.16,.16,-.05);c.rotation.z=-a*.7,o.add(c)}),o.rotation.x=-.5,n.add(o),n.add(yn(-.15,.4),yn(.15,.4)),n.scale.setScalar(t),n}function gv(){let i=pd(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(F(ah(.85),0,.6,.17),F(Re(.19,.2,.17,15903034),0,.12,.06),F(Re(.05,.12,.04,xe.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-mn(n)*.35;t.add(_i([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),_i([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function op(){let i=Ye();i.add(F(Re(.3,.29,.31,16767055),0,.38,0));let e=Oi("neck",0,.55,.06);e.add(F(Re(.23,.22,.22,16769130),0,.14,.05),F(Fn(.055,.12,4,xe.beak,{jitter:0}),0,.12,.29,ot/2));for(let t of[-.11,.11]){let n=Oi("eye",t,.18,.235,cn(.034,xe.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=Oi("wing",t*.27,.46,0,F(Re(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(yn(-.1,.2),yn(.1,.2)),i.scale.setScalar(.42),i}var Xs=Object.keys(td),xv={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function _v(i,e){nd({act:"idle",t:0}),ed(e);let t=Xs[i]||Xs[0],n=td[t]();return nd(null),ed(""),t==="runner"&&(n.children[0].rotation.y=0,n.children[0].position.x=0),n.scale.setScalar(xv[t]),n}var qs=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1,flat:r=null}={}){this.flat=r,this.root=Ye(),this.body=Ye(),this.tilt=Ye(this.body),this.root.add(this.tilt);let o=e.scale.x;e.scale.setScalar(1),sn(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let a=this.seated?0:.5;this.hip=a;let l=F(Ye(),0,-a,0);for(let c of[...e.children])c.userData.part==="leg"?this.root.add(c):l.add(c);this.body.add(l),this.tilt.position.y=a,this.root.traverse(c=>{c.userData.part&&this.p[c.userData.part].push(c)}),this.scale=o*s,this.root.scale.setScalar(this.scale),this.height=r?r.height:new wi().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:Se(),h:0,v:0,phase:Mt(),peck:0,flap:0,joy:0,blink:Q(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:Q(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:Q(1,4)}),this.sq=new Ys(210,9.5),this.roll=new Ys(70,3.6),this.t={beat:Q(0,6),rock:Q(0,6),tail:0,flap:0,sleep:Q(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((Mt()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=Q(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=Qn(a),t:0,side:Mt()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?Q(1,3.2):Q(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?vs(o*2,.3):-vs(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*vs(o,.22),n.up=.03*vs(o,.22);else if(s.n==="bop"){let a=mn(se(o*ot*2));n.hop=a*.16,n.up=(a-.45)*.1*vs(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=se(o*ot);n.roll=se(o*ot*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=vs(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let I=this.goal.x-this.pos.x,C=this.goal.z-this.pos.z,T=nn(I,C);T<.07?this.goal=null:(this.h=Ms(this.h,Pn(I,C),7,e),this.v=Ft(this.v,vn(this.goal.speed,T*5+.15),6,e))}this.goal||(this.v=Ft(this.v,0,9,e)),this.held||(this.pos.x+=se(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=Ms(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.small??(this.small={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0}),o=this.idle(e);for(let I in r)r[I]=Ft(r[I],o[I],I==="roll"?9:18,e);n.joy=Ft(n.joy,this.joy,5,e),n.scare=Ft(n.scare,this.startled?1:0,8,e),this.sl=Ft(this.sl,this.asleep?1:0,2.2,e),this.glide=Ft(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=Ft(this.y,this.sail+se(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(Ut(-3,this.vy*1.05)),this.y=0,this.vy=0));let a=n.run=je(this.v/.6)*(1-this.glide),l=je((this.v-1)/1.5),c=Ut(this.y>.02?.9:0,this.flap,l*.8);this.phase+=this.v*e/(this.hop?.55:.62*Ut(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+a*7+n.joy*5),s.flap+=e*(c>.3?23:10),s.sleep+=e*1.35;let d=this.phase*ot*2,h=this.sl;this.p.leg.forEach(I=>{var T;let C=d+(I.userData.side>0?ot:0);I.visible=h<.7,I.rotation.x=I.userData.base.x+(this.held?.5+se(t*2.4+I.userData.side)*.12:-se(C)*(.65+l*.35)*a),I.position.y=((T=I.userData).y??(T.y=I.position.y))+Ut(0,pt(C))*.1*a}),this.peck=Ft(this.peck,this.want,this.chad?9:12,e),this.flapS=Ft(this.flapS||0,Ut(c,n.joy*.5,r.wing),12,e),this.p.wing.forEach(I=>{let C=I.userData.side;I.rotation.z=I.userData.base.z+C*ke(this.flapS*(.75+(r.wing&&!c?.12:.6)*se(s.flap))+.05*se(s.beat*.9),1.45+.28*se(t*6),this.glide)}),this.p.tail.forEach(I=>{I.rotation.z=I.userData.base.z+se(s.tail)*(.06+n.joy*.2)*(1-h)}),this.p.neck.forEach(I=>{I.rotation.x=I.userData.base.x+this.peck*1.45+l*.35+se(d*2)*.12*a+se(s.beat-.9)*.03+r.nod-this.sq.x*.5+h*(this.chad?.35:.5),I.rotation.y=r.yaw+h*(this.chad?0:1.1),I.rotation.z=r.roll*.7+h*.12}),this.blink-=e,this.blink<0&&(this.blink=Mt()<.2?.32:Q(1.8,5));let p=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(I=>{I.scale.y=Ft(I.scale.y,p,24,e)});let g=1-a,x=(this.hop?mn(se(d/2))*.32*a:mn(se(d))*.05*a)+(mn(se(s.beat))*.13*n.joy+r.hop)*g*(1-h),A=this.p.neck.length?.35:1,y=this.p.neck.length?.45:this.hop?.4:.72,_=this.roll.step(e);if(this.up=Ft(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*y-this.up*.42+l*.22-n.joy*.08+r.nod*.5+h*.06,r.yaw*.5*A,(this.hop?0:se(d)*this.waddle*a)+se(t*5)*this.shake*.05+se(s.beat)*n.joy*.09*g+r.roll*A+_-this.glide*.16*se(t*1.7)),this.tilt.position.y=this.hip+x-this.peck*(this.p.neck.length?.03:.06)-h*(this.p.leg.length?.27:0),this.seated){this.wob=Ft(this.wob,this.joy*.45,1.3,e),n.wob=Ft(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let I=this.startled&&!this.held?1-.5*vs(t*.28%1,.3):h*.32;this.duck=Ft(this.duck,I,6,e);let C=(.04+n.wob*.2)*(1-h*.7);this.tilt.rotation.set(se(s.rock*.8+1)*C*.45+this.peck*.2-this.up*.12,0,se(s.rock)*C+_),this.p.sit.forEach(T=>{var w;T.position.y=((w=T.userData).y??(w.y=T.position.y))-this.duck*.42+se(s.beat)*.018+Ut(0,r.up)*1.2+r.hop*.8,T.rotation.set(this.peck*.95-this.up*.2+r.nod+h*.12,(se(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-h),se(s.rock-.8)*C*.8+r.roll+_*.6+h*.13)})}let S=this.sq.step(e,this.crouch?-.17:0)+se(s.beat)*(.016+n.joy*.03)*(1-h)+se(s.sleep)*.045*h+r.up-n.scare*.05;this.body.scale.set(1-S*.55,1+S,1-S*.55),this.perch=Ft(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},yv=[16237469,15973783,15902601],lh=4862246,od={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function vv(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new Ns(i);return t.colorSpace=Dn,t.wrapS=t.wrapT=eo,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new Rn({map:r,roughness:.9})}}var Oa=.27,ap=.26,lp=.33,ad=.33,ch=.72,ld=Se(.25,.5,0),cp=Se(0,-1,0),Mn=Se(),Cr=Se(),cd=Se(),hh=Se();function hd(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;Mn.copy(t).sub(e);let c=je(Mn.length(),.06,s+r-.002);Mn.normalize();let d=je((s*s+c*c-r*r)/(2*s*c),-1,1);Cr.copy(n).addScaledVector(Mn,-n.dot(Mn)).normalize(),hh.copy(e).addScaledVector(Mn,s*d).addScaledVector(Cr,s*bo(1-d*d)),cd.copy(e).addScaledVector(Mn,c),o.position.copy(e),o.quaternion.setFromUnitVectors(cp,Cr.copy(hh).sub(e).normalize()),a.position.copy(hh),a.quaternion.setFromUnitVectors(cp,Cr.copy(cd).sub(hh).normalize()),l.position.copy(cd)}var md=class{constructor(e){this.stage=e;let t=e===1,n=e===3,s=.011,r=yv[e-1];this.root=Ye(),this.fall=Ye(),this.root.add(this.fall),this.torso=Ye(),this.head=Ye(),this.fall.add(this.torso);let o=vv(),a=14207398,l=4682655,c=t?l:4541274,d=(D,H)=>t?o(D,H):null,h=(D,H,V)=>{let Z=_t(D,a,{jitter:.008});if(t){let X=new It(D.index?D.toNonIndexed():D,d(H,V));return X.geometry.computeVertexNormals(),X.castShadow=X.receiveShadow=!0,X.userData.keep=!0,X}return Z},p=(D,H,V,Z)=>F(_t(new kt(D,H,V,9),Z,{jitter:.008}),0,-V/2,0),g=Ye();g.add(h(new Yi([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([D,H])=>new be(D,H)),14).scale(1,1,.86),6,3)),g.add(F(_t(new kt(.09,.1,.14,9),r,{jitter:0}),0,.64,0));let x=(D,H,V,Z,X,ie,$)=>{for(let K=0;K<ie;K++){let we=X*2/ie,Ge=_t(new kt(D,H,V,1,1,!0,-X+K*we,we).scale(1,1,.9),$(K),{jitter:0,extra:{side:tn}});g.add(F(Ge,0,Z,0))}};if(t){x(.25,.25,.2,.09,ot,14,()=>l),x(.268,.25,.26,.31,.78,5,()=>l),g.add(F(ht(.17,.12,.025,3827354),0,.33,.24,.05),F(ht(.17,.02,.03,15978374),0,.385,.245,.05));for(let D of[-.14,.14])g.add(Ct([D,.42,.215],[D*1.05,.6,.06],.028,3827354),Ct([D*1.05,.6,.06],[D*.7,.2,-.215],.028,3827354),F(cn(.026,16764757),D,.42,.24))}else{x(.226,.23,.12,.02,ot,12,()=>c);let D=16644851,H=15656922;x(.268,.258,.32,.32,.72,5,()=>D);for(let V of[-1,1])g.add(Ct([V*.16,.47,.2],[V*.09,.64,.02],.016,H),Ct([V*.2,.17,.155],[V*.05,.17,-.215],.016,H),F(Re(.09,.04,.025,D,{detail:1}),V*.08,.17,-.235,0,0,V*.5));n&&g.add(F(Ua(.085,15221039),0,.34,.235,.04)),this.skirt=Oi("skirt",0,.17,0);for(let V=0;V<6;V++){let Z=.31666666666666665;this.skirt.add(F(_t(new kt(.262,n?.36:.33,.44,1,2,!0,-.95+V*Z,Z).scale(1,1,.92),V%2?H:D,{jitter:0,extra:{side:tn}}),0,-.22,0))}this.skirt.add(F(ht(.2,.11,.02,H),0,-.13,.275,-.12)),g.add(this.skirt)}this.chest=sn(g,{ink:s}),this.torso.add(g);let A=(D,H,V,Z,X,ie)=>([Z,X,ie].forEach($=>{sn($,{ink:s}),D.add($)}),{a:H,b:V,up:Z,lo:X,end:ie}),y=D=>{let H=Ye(),V=Ye(),Z=Ye(),X=t?Oa:Oa*.62;H.add(F(h(new kt(.088,t?.08:.092,X,9),3,1.4),0,-X/2,0),F(h(new ln(.094,1),2,1),0,0,0)),t?H.add(F(_t(new kt(.088,.088,.06,9),14854264,{jitter:0}),0,-Oa+.02,0)):H.add(p(.062,.056,Oa,r)),V.add(cn(.058,r,.8),p(.056,.045,ap,r)),Z.add(F(Re(.062,.068,.056,r,{detail:2,jitter:.004}),0,-.02,0));for(let ie=0;ie<4;ie++)Z.add(F(Re(.018,.038,.02,r,{detail:1,jitter:0}),-.036+ie*.024,-.075,.018));return Z.add(F(Re(.02,.036,.022,r,{detail:1,jitter:0}),D*-.058,-.03,.03,0,0,D*-.6)),A(this.torso,Oa,ap,H,V,Z)},_=()=>{let D=Ye(p(.115,.098,lp,c)),H=Ye(cn(.098,c,.9),p(.098,.088,ad-.05,c),F(_t(new kt(.102,.105,.06,9),t?11127782:9143688,{jitter:.01}),0,-ad+.08,0)),V=Ye();return t&&D.add(F(ht(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),V.add(F(Re(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),F(ht(.15,.03,.27,5122844),0,-.095,.05),F(_t(new kt(.078,.085,.1,9),8013099),0,.02,0)),A(this.fall,lp,ad,D,H,V)};this.arms=[y(-1),y(1)],this.legs=[_(),_()],this.eyes=[],this.brows=[],this.makeHead(t,n,r,s),this.head.traverse(D=>{D.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let S=(D,H,V)=>{sn(V,{ink:.008}),V.visible=!1,this.arms[H].end.add(V),this.items[D]=V},I=Ye(Ar([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:tn}}),F(Re(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let D=0;D<12;D++)I.add(F(Re(.02,.02,.02,16768890,{detail:0}),(wt(D,1,8)-.5)*.22,.185,(wt(D,2,8)-.5)*.22));S("bowl",0,F(I,.05,-.07,.07));let C=Ye(_t(new kt(.12,.14,.24,10),5223656),_i([0,-.06,.12],[0,.15,.36],.036,.026,5223656),F(_t(new kt(.065,.03,.05,8),3839176),0,.17,.38,.85));C.add(F(_t(new ii(.1,.016,5,10,ot),3839176,{jitter:0}),0,.11,0,0,ot/2)),S("can",1,F(C,0,-.2,.02));let T=Ye();for(let D=0;D<6;D++)T.add(F(Re(.032,.032,.032,D%2?15963027:15235192,{detail:1}),se(D*1.1)*.03,-.05-D*.042,.02));S("worm",1,T),S("spoon",1,F(Ye(Ct([0,-.12,0],[0,.3,0],.018,11039039),F(Re(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),S("cup",1,F(Ye(_t(new kt(.065,.055,.14,10),15227466,{jitter:.004}),F(_t(new kt(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let w=Ye(F(ht(.2,.28,.03,13124666),-.1,0,0,0,.3),F(ht(.2,.28,.03,13124666),.1,0,0,0,-.3),F(ht(.18,.25,.03,16775400),-.095,0,.018,0,.3),F(ht(.18,.25,.03,16775400),.095,0,.018,0,-.3));w.add(F(Re(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),F(Re(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),F(Re(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),S("book",0,F(w,.12,.03,.05,-.35,ot));let f=Ye(Ct([0,-.08,0],[0,.2,0],.022,3486268),F(_t(new kt(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,ot/2),F(_t(new kt(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,ot/2));S("pan",0,F(f,0,0,.02));let M=new qi([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([D,H])=>new be(D,H)));S("knife",1,F(Ye(Ct([0,-.07,0],[0,.09,0],.022,3877434),F(_t(new gs(M,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),S("key",1,F(Ye(F(_t(new ii(.05,.015,5,12),xe.gold,{jitter:0}),0,-.13,0),Ct([0,-.18,0],[0,-.32,0],.014,xe.gold),F(ht(.05,.03,.014,xe.gold),.025,-.3,0)),0,0,.03));let k=Ye(Ct([-.022,0,.02],[-.022,0,.66],.021,5659499),Ct([.022,0,.02],[.022,0,.66],.021,5659499),F(ht(.075,.075,.2,9067060),0,-.012,.02),F(ht(.065,.045,.2,11039039),0,-.035,.3),_i([0,-.01,-.06],[0,-.075,-.28],.034,.052,9067060),F(ht(.09,.02,.03,15978374),0,0,.5));sn(k,{ink:.008}),k.visible=!1,k.scale.setScalar(1.2),F(k,.13,.5,.2),this.torso.add(k),this.items.gun=k,this.aimUp=.6,this.kick=0,this.left=!1;let L=12088122,P=Ye(F(_t(new kt(.175,.175,.085,14),L,{jitter:0}),-.12,0,0,ot/2),F(_t(new kt(.13,.13,.085,12),L,{jitter:0}),.09,0,0,ot/2),F(_t(new kt(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,ot/2),F(_t(new kt(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,ot/2),F(_t(new kt(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,ot/2),F(ht(.42,.042,.03,6043686),.38,0,.04),F(ht(.12,.07,.03,L),.63,0,.03),F(ht(.03,.09,.02,4860958),-.18,0,.05));sn(P,{ink:.008}),F(P,0,.24,.32,0,-.12,.33),P.visible=!1,this.torso.add(P),this.items.guitar=P;let O=Ye(_i([0,0,-.08],[0,0,.72],.014,.009,8213046));sn(O,{ink:.005}),this.marsh=new It(new kt(.055,.055,.09,10).rotateX(ot/2),new Rn({color:16777215})),this.marsh.position.z=.71,O.add(this.marsh),F(O,.15,.2,.38,-.12),O.visible=!1,this.torso.add(O),this.items.stick=O,this.root.traverse(D=>{D.isMesh&&(D.frustumCulled=!1)}),Object.assign(this,{pos:Se(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...od.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:ch,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:Se(-.34,0,.06),R:Se(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=Ye(),a=Ye(),l=new ln(1,5),c=l.attributes.position;for(let f=0;f<c.count;f++){let M=c.getX(f),k=c.getY(f),L=c.getZ(f),P=k<0?1+k*.2:1;c.setXYZ(f,M*.272*P,.29+k*(k<0?.285:.3),L*.262*P)}let d=new It(l,new Rn({color:n}));l.computeVertexNormals();let h=new ln(1,5).attributes.position;for(let f=0;f<c.count;f++){let M=Se(h.getX(f)/.272,h.getY(f)/.29,h.getZ(f)/.262).normalize();l.attributes.normal.setXYZ(f,M.x,M.y,M.z)}o.add(d),this.surface=(f,M)=>p(f,M);let p=(f,M)=>{let k=(M-.29)/(M<.29?.285:.3),L=k<0?1+k*.2:1;return bo(Ut(.02,1-k*k-(f/(.272*L))**2))*.262*L};for(let f of[-1,1])o.add(F(Re(.04,.072,.052,n,{detail:2,jitter:.003}),f*.278,.28,0,0,0,f*-.15),F(Re(.02,.042,.02,14916216,{detail:1,jitter:0}),f*.292,.28,.025));o.add(F(Re(.285,.21,.275,lh,{detail:2,jitter:.015}),0,.42,-.035),F(Re(.268,.25,.17,lh,{detail:2,jitter:.015}),0,.31,-.13));let g=(f,M,k,L)=>{let P=Fn(L,k,4,new et(lh).offsetHSL(0,0,(wt(k,L,M.x)-.4)*.06).getHex(),{jitter:.006});P.position.copy(M).addScaledVector(f,k*.3),P.quaternion.setFromUnitVectors(Se(0,1,0),f),o.add(P)},x=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],A=t?.25:.75,y=t?.085:.08;x.forEach(([f,M,k,L,P],O)=>{for(let D=0;D<k;D++){let H=D/k*ot*2+O*.4;O===2&&pt(H)>.45||g(Se(se(H)+A+(wt(D,O,1)-.5)*.7,P+(wt(D,O,2)-.5)*.4,pt(H)+(wt(D,O,3)-.5)*.5).normalize(),Se(se(H)*M,f,pt(H)*M-.03),L*(.8+wt(D,O,4)*.5),y)}});for(let f=0;f<7;f++){let M=-.2+f*.066,k=f<3?-.5:.35;g(Se(k+(wt(f,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),Se(M,.5,bo(Ut(.01,.07-M*M))-.02),.15+wt(f,6,2)*.05,e?.05:.062)}a.add(F(Re(.036,.042,.05,new et(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,p(0,.215)+.02));for(let f of[-.165,.165])a.add(F(Re(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),f,.17,p(f,.17)-.002,0,f*3));let _=.108,S=.29,I=p(_,S),C=2958119;for(let f of[-1,1]){let M=new It(new ii(.098,.0115,8,26),new Rn({color:C}));a.add(F(M,f*_,S,I+.052,0,f*.12),Ct([f*(_+.095),S+.02,I+.03],[f*.283,S+.03,.02],.0095,C,5))}if(a.add(Ct([-.018,S+.02,I+.062],[.018,S+.02,I+.062],.0105,C,5)),e){let M=Ye(),k=_t(new kt(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});M.add(k,F(_t(new kt(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),F(Re(.2,.045,.2,15779685,{detail:1}),0,.21,0),F(_t(new kt(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let L=0;L<22;L++){let P=L/22*ot*2;M.add(F(Fn(.012,.09,3,16768916,{jitter:0}),se(P)*.485,0,pt(P)*.485,ot/2,0,-P+(wt(L,1,1)-.5)))}o.add(F(M,0,.475,-.03,-.13,0,.05));for(let L=0;L<9;L++){let P=ot*.62+L/8*ot*.76;g(Se(se(P)*.5,-.8,pt(P)*.4).normalize(),Se(se(P)*.25,.32,pt(P)*.24-.03),.13,.05)}}sn(o,{ink:s*.7}),sn(a),r.add(o,a),this.eyes=[-1,1].map(f=>{let M=F(Ye(),f*_,S,I-.012);M.rotation.y=f*.2,M.scale.z=.62;let k=cn(.079,t?16773356:16777215,.3);if(M.add(k),t)for(let H=0;H<7;H++){let V=H*.9+f,Z=(X,ie)=>{let $=pt(ie)*X,K=se(ie)*X;return[$,K,bo(Ut(0,.0063-$*$-K*K))]};M.add(Ct(Z(.074,V),Z(.056,V+.12),.0028,14169644,4),Ct(Z(.056,V+.12),Z(.042,V-.05),.002,14169644,4))}let L=Ye(F(cn(.04,7028518,.3),0,0,0),F(cn(.029,1905174,.2),0,0,.022),F(new It(new Ni(.0125,10,8),new wn({color:16777215})),.016,.02,.043));M.add(L);let P=new Rn({color:new et(n).offsetHSL(0,0,-.03),side:tn,roughness:.8}),O=new It(new Ni(.0865,18,10,0,ot*2,0,ot/2),P),D=new It(O.geometry,P);return M.add(O,D),r.add(M),{e:M,pupil:L,lid:O,low:D}}),this.brows=[-1,1].map(f=>{let M=F(Ye(Re(.075,t?.024:.018,.02,lh,{detail:2,jitter:.003})),f*.112,.42,p(.112,.4)+.045);return sn(M),r.add(M),M});let T=14,w=f=>{let M=new _n;M.setAttribute("position",new bn(new Float32Array((T+1)*2*3),3));let k=[];for(let P=0;P<T;P++)k.push(P*2,P*2+1,P*2+2,P*2+1,P*2+3,P*2+2);M.setIndex(k);let L=new It(M,new wn({color:f,side:tn}));return r.add(L),L};this.mouth={N:T,inside:w(5903894),tongue:w(14704730),teeth:w(16777215),lipT:w(8138792),lipB:w(8138792)}}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:c}=this.mouth,d=.118,h=(.108+Ut(0,e)*.02-t*.012)*n,p=(g,x,A,y,_,S)=>{let I=g.geometry.attributes.position;I.setXYZ(x*2,A,y,this.surface(A,y)+S),I.setXYZ(x*2+1,A,_,this.surface(A,_)+S),I.needsUpdate=!0};for(let g=0;g<=s;g++){let x=g/s*2-1,A=x*h,y=1-x*x,_=e*.042*(x*x-.5),S=d+_+t*.018*y,I=d+_-t*.12*bo(Ut(0,y)),C=.0085*(1-x*x*.5);p(r,g,A,S,I,.007),p(o,g,A,ke(S,I,.62+x*x*.3),I,t>.3?.009:-.05),p(a,g,A,S,ke(S,I,je(t*1.2)*.3),t>.18?.0105:-.05),p(l,g,A,S+C,S-C,.012),p(c,g,A,I+C,I-C,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}world(e,t,n){return this.torso.localToWorld(Se(e,t,n))}update(e,t){if(this.at+=e,this.goal){let T=this.goal.x-this.pos.x,w=this.goal.z-this.pos.z,f=nn(T,w);f<.07?this.goal=null:(this.h=Ms(this.h,Pn(T,w),7,e),this.v=Ft(this.v,vn(this.goal.speed,f*4+.15),7,e))}this.goal||(this.v=Ft(this.v,0,11,e)),this.pos.x+=se(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=je(this.v/.5),r=je((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*ot*2,c=se(l),d=se(t*2)*.006,h={hip:ch-.015+d,lean:.03+s*.04+r*.24,twist:c*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:Se(-.33-s*.01,0+s*.06+r*.16,.07-c*(.17+r*.15)*s),R:Se(.33+s*.01,0+s*.06+r*.16,.07+c*(.17+r*.15)*s),kneel:0,rate:11},p=()=>h.L.set(-.2,.2,.33),g=se(t*3);switch(this.act){case"bowl":p();break;case"scatter":{p();let T=n%1.25/1.25;if(h.lean=.12,h.hx=-.05,T<.35)h.R.set(-.04,.36,.36);else{let w=Wn((T-.35)/.35);h.R.set(ke(-.04,.5,w),ke(.42,.14,w),ke(.42,.42,w)),h.twist=ke(.25,-.35,w)}h.rate=14;break}case"pour":h.R.set(.22,.26,.46),h.L.set(-.3,.1,.2),h.lean=.2,h.roll=-.06,h.hx=.15;break;case"offer":h.hip=.52,h.kneel=.7,h.lean=.28,h.R.set(.1,.24,.5+g*.015),h.L.set(-.24,.02,.26);break;case"lift":{let T=1-Wn(n/.9-.45);h.hip=ke(ch,.6,T),h.lean=.72*T,h.hx=-.25*T,h.L.set(-.2,.12,.36),h.R.set(.2,.1,.38);break}case"cuddle":{let T=n*.62%1,w=je(T/.7),f=T>.7?se((T-.7)/.3*ot):0;h.L.set(.06,.03,.4),h.R.set(.22+f*.05,ke(.62,.3,T>.7?1-(T-.7)/.3:w),.5+f*.05),h.roll=se(n*1.3)*.05,h.hz=-.14+se(n*1.3)*.05,h.hx=.2,h.lean=-.07;break}case"strum":{let T=n*7;h.sit=1,h.lean=.05,h.L.set(-.12+se(T)*.02,.2+se(T)*.075,.43),h.R.set(.4-ud(n/1.7)%3*.05,.42-ud(n/1.7)%3*.02,.35),h.roll=se(n*1.75)*.05,h.hz=se(n*1.75)*.13,h.hx=.08;break}case"roast":h.sit=1,h.lean=.12,h.R.set(.15,.2,.36),h.L.set(-.22,.08,.3),h.roll=g*.012,h.hx=.1;break;case"munch":{let T=je(n/.6);h.sit=1,h.R.set(ke(.2,.05,T),ke(.3,.7,T)+Ut(0,se(n*5))*.015,.33),h.L.set(-.24,.06,.28),h.hz=g*.04,h.lean=0;break}case"toss":{let T=Wn((n-.45)/.25);h.sit=1,h.R.set(ke(.42,.3,T),ke(.6,.5,T),ke(-.05,.48,T)),h.L.set(-.24,.06,.28),h.lean=.12*T,h.rate=16;break}case"yawn":{let T=vs(n/2.4,.3);h.L.set(-.34-T*.12,ke(.05,.98,T),.06),h.R.set(ke(.33,.1,T),ke(.05,.62,T),ke(.08,.34,T)),h.lean=-.1*T,h.hx=-.22*T,h.hz=.08*T,h.rate=7;break}case"wave":h.R.set(.44+se(n*9)*.08,.92,.12),h.hz=.1;break;case"rub":h.L.set(-.06+pt(n*4)*.07,.14+se(n*4)*.05,.29),h.R.set(.35,.06,.15),h.lean=.13,h.hx=.25,h.roll=g*.02;break;case"drink":{let T=Wn(n/.7)*(n>2.6?1-Wn((n-2.6)/.6):1);h.R.set(ke(.3,.05,T),ke(.18,.72,T),ke(.3,.33,T)),h.hx=-.28*T,h.lean=-.05*T;break}case"read":{h.L.set(-.12,.36,.36),h.R.set(.16,.34,.34);let T=se(n*1.3)>.1;h.hx=T?.02:.32,this.face=T?"sly":"drool";break}case"hide":h.L.set(-.16,.14,-.26),h.R.set(.18,.16,-.24),h.lean=-.06,h.hy=.5,h.hx=-.15,h.roll=se(n*3)*.04;break;case"stir":h.R.set(.3,.36+se(n*3)*.02,.3),h.L.set(-.02+pt(n*4)*.05,.14+se(n*4)*.04,.28),h.hz=g*.05;break;case"chase":h.L.set(-.46,.8+c*.05,-.08),h.R.set(.46,.3-c*.06,.36),h.lean=.3,h.hx=-.22;break;case"sneak":h.hip=.6+mn(c)*.03,h.L.set(-.42,.66,-.02),h.R.set(.3,.26,.42),h.lean=.4,h.hx=-.3,h.roll=c*.08;break;case"shout":h.L.set(-.44,.88+se(n*16)*.05,.1),h.R.set(.46,.66+se(n*16+1)*.05,.24),h.lean=.12,h.hx=-.1+se(n*20)*.02;break;case"aim":{let T=this.aimUp,w=this.kick*.09;h.lean=-.04-this.kick*.12,h.twist=0,h.R.set(.14,.42,.24-w),h.L.set(.08,.47+se(T)*.27,.22+pt(T)*.27-w),h.hz=.16,h.rate=16;break}case"stoop":h.hip=.46,h.kneel=.8,h.lean=.55,h.R.set(.24,-.12,.36),h.L.set(-.24,.05,.28),h.rate=14;break;case"throw":{let T=Wn((n-.16)/.16),w=this.left?h.L:h.R,f=this.left?h.R:h.L,M=this.left?-1:1;w.set(M*ke(.42,.2,T),ke(.86,.72,T),ke(-.24,.42,T)),f.set(M*-.34,ke(.6,.2,T),ke(.34,.05,T)),h.twist=M*ke(-.45,.4,T),h.lean=ke(-.16,.24,T),h.rate=20;break}case"gaze":h.L.set(-.3,.02,.08),h.R.set(.13,.86,.3),h.lean=-.1,h.hx=-.12;break;case"down":h.L.set(-.46,.7,.16),h.R.set(.46,.66,.18),h.hx=-.5+se(n*3)*.06;break;case"dance":{let T=n*5.2;h.hip=ch-.05-mn(se(T))*.05,h.roll=se(T)*.14,h.twist=se(T/2)*.35,h.L.set(-.4,.62+se(T)*.25,.16),h.R.set(.4,.62-se(T)*.25,.16),h.hz=-se(T)*.16;break}case"key":h.R.set(.32+se(n*6)*.03,.62,.32),h.L.set(-.3,.12,.14),h.hz=.12,h.roll=g*.03;break;default:h.hz=se(t*.7)*.03,this.items.spoon.visible&&(h.R.set(.35,.06,.15),h.L.set(-.05,.13,.29)),this.items.pan.visible&&(h.L.set(-.36,.3,.26),h.R.set(.36,.24,.3))}let x=this.cur,A=h.rate;h.sit&&(h.hip=.37+d);for(let T of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])x[T]=Ft(x[T],h[T],A,e);if(x.L.lerp(h.L,1-Math.exp(-A*e)),x.R.lerp(h.R,1-Math.exp(-A*e)),this.look){Mn.copy(this.look);let T=Mn.x-this.pos.x,w=Mn.z-this.pos.z,f=Pn(se(Pn(T,w)-this.h),pt(Pn(T,w)-this.h)),M=Pn(1.4-Mn.y,Ut(.35,nn(T,w)));x.gx=Ft(x.gx,je(f,-1.2,1.2),6,e),x.gz=Ft(x.gz,je(M,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else x.gx=Ft(x.gx,se(t*.43)*.35,2,e),x.gz=Ft(x.gz,.05,2,e);let y=mn(pt(l))*(.02+r*.05)*s;this.torso.position.set(0,x.hip-.02+y-s*.015,0),this.torso.rotation.set(x.lean,x.twist,x.roll),this.head.rotation.set(x.hx-x.lean*.7+x.gz*.4,x.hy+x.gx*.5-x.twist-je(Pn(se(this.h),pt(this.h)),-1,1)*.32,x.hz-x.roll*.5),hd(this.arms[0],Mn.clone().copy(ld).setX(-ld.x),x.L,Se(-.75,-.6,-.5)),hd(this.arms[1],ld,x.R,Se(.75,-.6,-.5)),this.arms.forEach((T,w)=>{let f=this.act==="pour"?.75:0;T.end.rotation.set(-x.lean+(w?f:0)+(this.act==="drink"&&w?-x.hx*-3.2:0),w?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?w?-.25:.35:0)}),this.kick=Ft(this.kick,0,7,e),this.items.gun.rotation.x=-this.aimUp-this.kick*.25,this.items.gun.position.z=.2-this.kick*.1,this.legs.forEach((T,w)=>{let f=w?1:-1,M=((this.phase+(w?.5:0))%1+1)%1,k=ke(.6,.38,r),L,P=0,O=0;if(M<k)L=ke(o,-o,M/k);else{let H=(M-k)/(1-k);L=ke(-o,o,Wn(H)),P=se(H*ot)*(.09+r*.2+(a?.12:0)),O=se(H*ot)*(.5+r*.7)*(H<.6?1:.2)}L*=s,P*=s,x.kneel>.02&&(L=ke(L,w?.2:-.3,x.kneel),P=ke(P,w?0:.03,x.kneel),O=w?O:ke(O,1.2,x.kneel)),this.act==="dance"&&(P=Ut(0,se(n*5.2+(w?ot:0)))*.12),x.sit>.02&&(L=ke(L,.4,x.sit),P=ke(P,0,x.sit));let D=Se(f*.115,x.hip-.02+y,0);hd(T,D,Se(f*(.13+(this.act==="dance"?.05:0)),.12+P,L),Se(f*(.12+x.sit*.2),x.sit*1.2,1)),T.end.rotation.x=O}),this.torso.position.y+=0,this.skirt&&(this.skirt.rotation.x=Ft(this.skirt.rotation.x,-x.lean*.7-s*.12-r*.2+se(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let _=od[this.face]||od.smile;this.talk=Ut(0,this.talk-e),this.f=this.f.map((T,w)=>Ft(T,_[w],9,e)),this.blink-=e,this.blink<0&&(this.blink=Q(2,5));let S=this.blink<.14&&this.face!=="rage"?1:je(this.f[2]+se(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:T,lid:w,low:f},M)=>{let k=this.face==="rage"?se(t*31+M)*.003:0,L=this.face==="dizzy";T.position.set(je(x.gx*.045+(M?-.006:.006),-.034,.034)+k+(L?pt(t*9+M*2)*.025:0),je(-x.gz*.035,-.028,.028)+(L?se(t*9+M*2)*.025:0),.081-.037*this.f[5]),T.scale.setScalar(this.f[5]),w.rotation.x=ke(-.75,1.15,S),f.rotation.x=ot+ke(.9,.35,Ut(0,S))+(this.f[3]>.5?-.22:0),w.visible=S>-.1}),this.brows.forEach((T,w)=>{let f=w?1:-1;T.position.y=.412+this.f[0],T.position.x=f*(.112-Ut(0,this.f[1])*.014),T.rotation.z=f*this.f[1]*.75,T.rotation.y=f*.3}),this.lid=S;let I=this.talk?mn(se(t*13))*.45:0,C=this.face==="rage"?se(t*17)*.08:0;this.open=je(Ut(this.f[4]+C,I),0,1.1),this.setMouth(this.f[3],this.open,this.act==="drink"?.55:1)}},gd=class{constructor(e,t){this.k={};let n=new qi;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={grain:new ln(.028,0),drop:new ln(.024,0).scale(1,1.7,1),dust:new ln(.1,1),feather:new ln(.06,0).scale(.45,1.3,.14),heart:new gs(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:Ua(.075,16777215).geometry,fly:new ln(.022,0),snow:new ln(.07,0),leaf:new ln(.06,0).scale(1,.25,.6),spark:new ln(.018,0),marsh:new ln(.05,1),note:Na([new Ni(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new di(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new di(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:Na([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new di(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let c=new ms(s[r],new(l?wn:Rn)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&Qi(c.material),c.frustumCulled=!1,c.count=0,c.castShadow=r==="grain",e.add(c),this.k[r]={m:c,n:o,list:[]}}this.o=new Nn}add(e,t,n,s,r,o,a,l,c={}){let d=this.k[e];d.list.length>=d.n&&d.list.shift(),d.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:Q(-5,5),r:Q(0,6),...c})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?se(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=vn(1,s.age*7)*vn(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*Ut(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?se(s.r)*.4:s.r*.7,s.flat?se(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},hp={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},up=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],xd={am:[hp,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...up],pm:[{...hp,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...up]};for(let i of new Set([...xd.am,...xd.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new et(i[e]);var Mv={hungry:[new et(16761994),.14],evil:[new et(13123676),.26]},za={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2};function Sv(i){let e=new Kn(4,4,{type:xi,samples:4,depthTexture:new Di(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new be},sunP:{value:new be(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new et(16756810)}},n=new It(new Ei(2,2),new pi({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new ao,r=new gr;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function $2(i,e){let t=document.createElement("canvas"),n=null,s=new sh({canvas:t,antialias:!0,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=Dn,s.toneMapping=Ma,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=_r;let r=new ao,o=new zn(27,1.6,.5,90);r.fog=new na(13626101,13,46);let a=()=>({value:new et}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:Se(.1,.05,-1)},moonAt:{value:Se(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},dusk:{value:0},pulse:{value:1}},c=new It(new Ni(70,32,20),new pi({side:Un,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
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
}`}));r.add(c);let d=new _a,h=new mo,p=new Bs(16756832,0,7,1.6);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=3,h.shadow.bias=-4e-4,h.shadow.normalBias=.022,Object.assign(h.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let g=new mo(16770764,.95);g.position.set(.6,2.4,9),r.add(g);let x=new Bs(16757854,0,6.5,1.5);F(x,-2.1,1.35,-2.2);let A=new It(new ln(.1,1),new wn({color:16767370})),y=sn(F(Ye(F(Fn(.16,.13,6,4866120),0,.17,0),F(ht(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));F(A,-2.1,1.1,-2.55);let _=new It(new Ei(.4,.4),Qi(new wn({color:16765040,opacity:0})));{let u=Se(0,2.45,1.405).applyAxisAngle(Se(0,1,0),.5);F(_,-4.7+u.x,u.y,-4.3+u.z,0,.5)}let S=(()=>{let u=Object.assign(document.createElement("canvas"),{width:64,height:64}),v=u.getContext("2d"),U=v.createRadialGradient(32,32,1,32,32,32);return U.addColorStop(0,"rgba(255,255,255,0.75)"),U.addColorStop(.35,"rgba(255,255,255,0.28)"),U.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=U,v.fillRect(0,0,64,64),new Ns(u)})(),I=(u,v,U,z,B,W=16755018)=>{let he=F(new It(new Ei(z,z),Qi(new wn({map:S,color:W,opacity:0,fog:!1,toneMapped:!1}))),u,v,U);return he.userData.k=B,he.renderOrder=3,r.add(he),he},C=[I(_.position.x+.05,_.position.y,_.position.z+.1,1.7,.8),I(-2.1,1.12,-2.45,1.2,.8)],T=I(En.x,.4,En.z+.05,2.4,.6,16747061),w=new Bs(16766632,0,3.4,1.1);r.add(x,A,y,_,w),F(p,-3.9,1.6,-2.2),r.add(d,h,p);let f=mv();r.add(f.root);let M=new gd(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["note",12,16769162,!0]]),k=Oi("egg",0,0,0),L=ip();L.children.slice(0,2).forEach(u=>k.add(u)),L.add(k),sn(L,{ink:.02}),L.scale.setScalar(.52),F(L,2.75,0,1.2),r.add(L);let P=Ye();for(let u=0;u<4;u++){let v=np();v.children.slice(-3).forEach((z,B)=>{(B===0||u)&&z.removeFromParent()}),v.position.set(0,0,0);let U=Ye(F(v,0,0,.62));v.scale.x=.94,U.rotation.y=u*ot/2,P.add(U)}P.add(F(ht(2.7,.12,2.7,11039039),0,2.74,0),F(_t(new ii(.2,.05,6,12),xe.gold,{jitter:0}),0,2.95,0)),sn(P,{ink:.02}),P.scale.set(.52,.5,.52),P.visible=!1,r.add(P);let O=(u,v,U,z)=>{let B=new ms(u,Qi(new wn({color:v,opacity:z})),U);return B.frustumCulled=!1,B.count=0,r.add(B),{m:B,n:U,p:Array.from({length:U},()=>({x:Q(-8,8),y:Q(0,7),z:Q(-6,4.5),k:Q(.75,1.25)}))}},D=O(new di(.013,.42,.013),13624567,460,.7),H=O(new ln(.035,0),16777215,300,.95),V=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([u,v,U],z)=>{let B=new ho(1,9).rotateX(-ot/2),W=B.attributes.position;for(let ye=1;ye<W.count;ye++){let He=ye===W.count-1?1:.75+wt(ye,z,1)*.4;W.setX(ye,W.getX(ye)*He),W.setZ(ye,W.getZ(ye)*He*.55)}W.setXYZ(W.count-1,W.getX(1),0,W.getZ(1));let he=new It(B,Qi(new Rn({color:8828120,roughness:.15,opacity:.6})));return he.receiveShadow=!0,he.userData.s=U,he.visible=!1,r.add(F(he,u,.012,v)),he}),Z=0,X=0,ie=4,$=new Nn,K={...za};function we({m:u,n:v,p:U},z,B,W,he,ye){if(u.count=Math.round(v*z),!!u.count){for(let He=0;He<u.count;He++){let Ve=U[He];Ve.y-=B*Ve.k*he,Ve.x+=W*he*Ve.k+(ye?0:se(ae*1.3+He)*.3*he),Ve.y<0&&(ye&&He%9===0&&Ve.z>-2&&M.add("drop",Ve.x,.04,Ve.z,Q(-.4,.4),Q(.5,1),Q(-.2,.2),.3,{size:.6}),Ve.y+=7,Ve.x=Q(-8,8),Ve.z=Q(-6,4.5)),$.position.set(Ve.x,Ve.y,Ve.z),$.rotation.z=ye?W/B:0,$.updateMatrix(),u.setMatrixAt(He,$.matrix)}u.instanceMatrix.needsUpdate=!0}}function Ge(u){let v=me.sky||za,U=Es?1-Math.exp(-.9*u):1;for(let z of["cloud","rain","snow","fog","wind"])K[z]=ke(K[z],v[z],U);we(D,K.rain<.03?0:.2+K.rain*.8,9,-1-K.wind*4,u,!0),we(H,K.snow<.03?0:.3+K.snow*.7,.9,-.2-K.wind,u,!1),Z=ke(Z,K.rain>.1?1:0,Es?1-Math.exp(-.25*u):1),V.forEach(z=>{z.visible=Z>.05,z.scale.setScalar(z.userData.s*(.5+Z*.5)),z.material.opacity=.6*Z}),X=Ut(0,X-u*3.2),v.storm&&(ie-=u)<0&&(ie=X>0||Mt()<.7?Q(5,14):.22,X<.05&&Ae("thunder",.8),X=1)}let me={hour:12,awake:[],sky:null,hat:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},b=null,m=null,ae=0,tt=null,Ne=0,Ke=0,Gt=0,at=0,yt=0,St=0,de=(u,v)=>({}),pe=[new qs(pd(16775920,15852752,.47),de("hen",.95)),new qs(gv(),de("roo",1.05)),new qs(pd(16775920,15852752,.44),de("hen",.95)),new qs(op(),de("chk",.5)),new qs(op(),de("chk",.5))];pe.forEach((u,v)=>{u.pos.set([-2.6,1.7,.5,2.2,2][v],0,[1.1,-.6,-.9,-.2,.1][v]),u.h=Q(-1,1),u.home=u.pos.clone(),r.add(u.root)});let Te=()=>[b,...pe],Ie=Se(.45,0,.45),Ee=Se(1.6,0,.05),lt=sn(tp(),{ink:.02});lt.scale.setScalar(.57),lt.position.copy(Ee),lt.visible=!1,r.add(lt);let nt=()=>lt.visible&&!me.caught;function Pt(u){let v=b,U=Xs[u]==="big"&&me.hat?me.hat:Xs[u]||Xs[0];b=new qs(_v(u,me.hat),{hop:!1,...de(U,0)}),b.chad=!0,lt.visible=Xs[u]==="puff",b.flies=u>=Xs.indexOf("flyer"),v?(b.pos.copy(v.pos),b.h=v.h,v.root.removeFromParent(),ct(v.pos,12,"star")):(b.pos.set(.75,0,.55),b.h=-.1),v&&v.asleep&&(b.asleep=!0,b.sl=1),b.seated&&(b.pos.copy(Ie),b.h=.25),r.add(b.root)}function zt(u){let v=m;m=new md(u),m.home=!!(v&&v.home),j&&v&&(j.hit=j.alert),v?(m.pos.copy(v.pos),m.h=v.h,v.root.removeFromParent(),m.home||ct(Se(v.pos.x,.8,v.pos.z),22,"dust",1.8)):m.pos.set(-4.4,0,.1),r.add(m.root)}let ct=(u,v,U="dust",z=1)=>{for(let B=0;B<v;B++){let W=Q(0,6.3),he=Q(.4,1.3);M.add(U,u.x+se(W)*.15,(u.y||0)+Q(.1,.4),u.z+pt(W)*.15,se(W)*he,Q(.4,1.5),pt(W)*he,Q(.5,.9),{g:U==="dust"?-.2:4,drag:2.5,size:z,grow:U==="dust"?1.6:0})}},Y=(u,v)=>M.add("heart",u.x+Q(-.3,.3),v,u.z+.25,Q(-.12,.12),Q(.45,.7),0,1.7,{g:0,flat:!0,size:Q(.7,1.15),sway:.25}),Jt=(u,v)=>{for(let U=0;U<v;U++)M.add("feather",u.pos.x+Q(-.15,.15),Q(.3,.7),u.pos.z,Q(-.8,.8),Q(.8,1.9),Q(-.5,.5),Q(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},Ae=(u,v)=>{e.sound&&e.sound(u,v)},st=u=>{u&&(Ss||["ufo","fight","won"].includes(u)||u==="morning"&&Ks.has("joe"))&&(e.say(u),me.stage===3&&u==="line"&&Ae("grumble",.7),m.talk=1.3)},fe=(...u)=>{let v=ae+9;return()=>ae>v||u.every(U=>!U.busy)},Et=(u,v,U)=>{u.faceH=Pn(v-u.pos.x,U-u.pos.z)},it=(u,v=0)=>{u.faceH=v};function*mt(){m.hold(),m.do("idle",m.stage===1?"smile":m.stage===2?"bored":"sneak"),yield Q(.6,1.4)}function*N(u,v){let U=b.pos.clone();b.goal=null,b.tub="hop",b.jump(3.5,!0);for(let z=0;z<1;z+=ge/.72)b.pos.lerpVectors(U,u,Wn(z)),v&&z>.55&&(b.tub="in"),yield 0;b.pos.copy(u),b.tub=v?"in":!1}function*E(){m.go(-.7,.4,.7),b.go(Ee.x-.68,Ee.z+.4,.7),yield fe(b),Et(b,Ee.x,Ee.z),yield .5,yield*N(Ee,!0),it(b,-.15),ct(Se(Ee.x,.6,Ee.z),5,"star"),b.wob=1,yield 1,Et(m,Ee.x,Ee.z),m.look=Se(Ee.x,.7,Ee.z),m.stage===1&&m.do("wave","smile"),b.doze=1,yield 4.5,st("line"),yield 1.5,b.doze=0,b.startled=1,b.jump(1.7),yield .9,b.startled=0,b.joy=1,yield 1.1,b.joy=0,m.look=null,yield*N(Se(Ee.x-.8,0,.75),!1)}let te=function*(u){m.hold(),m.do("idle","smile"),m.go(ei.x+.05,ei.z+.36,.8),yield fe(m),m.goal=null,m.faceH=u,m.look=null,m.do("roast");let v=m.pos.clone();for(let U=0;U<1;U+=ge/.45)m.pos.x=ke(v.x,ei.x,U),m.pos.z=ke(v.z,ei.z,U),m.seat=!0,yield 0},_e=function*(){m.hold(),m.do("idle","smile");let u=m.pos.clone();for(let v=0;v<1;v+=ge/.4)m.pos.z=ke(u.z,ei.z+.36,v),yield 0;m.seat=!1},ue=()=>{b.seated||b.go(-1.25,1.05,.7),pe.forEach((u,v)=>{u.eat=null,u.think=ae+14,!u.busy&&v!==1&&u.go([-1.55,0,-.95,-1.65,-1.05][v],[.35,0,.6,1.35,1.45][v],.6)})};function*Fe(){yield*te(.3),m.hold("guitar"),m.do("strum","smile"),ue(),yield .8,st("sing");for(let u=0;u<3;u++){Ae("strum",.8),u===1&&(m.face="love",b.joy=1,b.seated||it(b,0));for(let v=0;v<8;v++){let U=m.world(.1,.5,.4);if(M.add("note",U.x+Q(-.1,.4),U.y,U.z,Q(.05,.3),Q(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:Q(.8,1.2)}),u){let z=Qn(pe);Mt()<.4&&!z.busy&&z.jump(1.3)}yield .6}}b.joy=0,m.face="laugh",yield .8,yield*_e()}function*Oe(u=!0){let v=new et(16777215),U=new et(14259786);yield*te(Pn(En.x-ei.x,En.z-ei.z)-.05),m.marsh.visible=!0,m.marsh.material.color.copy(v),m.hold("stick"),m.do("roast",u?"care":"drool"),ue(),m.look=Se(En.x,.6,En.z);for(let B=0;B<1;B+=ge/6)m.marsh.material.color.lerpColors(v,U,B),m.items.stick.rotation.z+=ge*1.2,Mt()<ge*3&&xh(1),yield 0;if(m.hold(),m.look=null,m.faceH=.35,m.do("munch","laugh"),m.talk=1.8,yield 2.2,!u){st("line"),m.do("munch","drool"),m.talk=2,yield 2.4,yield*_e();return}for(let B=0;B<2;B++){let W=B?pe[2]:b,he=W.pos.x+(W.seated?-.3:-.28),ye=W.pos.z+.3;Et(m,W.pos.x,W.pos.z),m.look=Se(W.pos.x,.4,W.pos.z),B||st("share"),m.do("toss","smile"),yield .6;let He=m.world(.3,.5,.48),Ve=.75,De={landed:!1};M.add("marsh",He.x,He.y,He.z,(he-He.x)/Ve,(4.5*Ve*Ve-He.y)/Ve,(ye-He.z)/Ve,5,De);let dt=M.k.marsh.list.at(-1);yield Ve,Ae("plop",.2),B?pe.forEach(Bt=>{Bt.eat={x:he+Q(-.2,.2),z:ye+Q(-.1,.2),until:ae+2.6}}):W.eat={x:he,z:ye,until:ae+1.9},m.do("roast","laugh"),yield 1.7,dt.gone=!0,ct(Se(he,.05,ye),4,"star",.7),B||(b.joy=1,b.jump(1.9),Po(b),Y(b.pos,b.height+.2)),yield 1.3,b.joy=0}m.look=null,m.faceH=.35,m.do("munch","love"),m.talk=1.2,yield 1.8,yield*_e()}let ce={nap:E,guitar:Fe,roast:Oe,*feed(){let u=je(b.pos.x-1.25,-1.7,.6);m.hold("bowl"),m.do("bowl","smile"),m.go(u,.35,.85),b.go(u+1.25,.85,.5),yield fe(m,b),m.faceH=.6,m.look=Se(u+1.1,0,.9),yield .35,m.do("scatter","laugh"),st("line"),Ae("cluck",.7);for(let v=0;v<4;v++){yield .62;let U=m.world(.45,.2,.42);for(let z=0;z<16;z++)M.add("grain",U.x,U.y,U.z,Q(.25,1.25),Q(.2,1.1),Q(-.1,.75),Q(9,14),{size:Q(.8,1.4),feed:!0});v===0&&[b,...pe].forEach((z,B)=>{z.eat={x:u+Q(.75,1.6),z:Q(.55,1.35),until:ae+8.5-B*.3},b.seated&&B&&(z.eat={x:B%2?Q(-.45,-.15):Q(1.1,1.5),z:Q(.6,1.4),until:z.eat.until})}),yield .63}m.do("bowl","care"),yield 3,Gt=.25,yield 2.2,Gt=0},*water(){m.hold(),m.do("idle","smile"),m.go(-2.35,-1.05,.95),yield fe(m),Et(m,-2.9,-1.35),m.do("stoop","smile"),Ae("plop",.4),yield .8,m.hold("can"),m.do("idle","smile"),m.go(.45,-1,.85),yield fe(m),m.faceH=1.75,m.look=Se(1.45,.2,-1.35),m.do("pour","care"),pe.slice(0,3).forEach((u,v)=>{u.eat={x:1.05+v*.4,z:-.85,until:ae+7}});for(let u=0;u<34;u++){let v=m.world(.22,.3,.86);M.add("drop",v.x+Q(-.03,.03),v.y,v.z,se(m.h)*.3,0,pt(m.h)*.3,1.2,{splash:!0}),yield .07}m.do("idle","smile"),yield 1.2},*worm(){m.hold("worm"),m.do("idle","smile"),b.go(.7,.8,.6),m.go(-.2,.38,.85),yield fe(m,b),Et(m,b.pos.x,b.pos.z),Et(b,m.pos.x,m.pos.z),m.look=Se(b.pos.x,.5,b.pos.z),m.do("offer","wow"),yield 1.3,b.jump(2.4),yield .28,m.hold(),m.face="laugh",b.joy=1,st("line"),ct(Se(b.pos.x,.5,b.pos.z),6,"star"),yield 1.7,b.joy=0},*cuddle(u=b){m.hold(),m.do("idle","wow"),m.look=null,u.eat=null,u.want=0,u.seated||u.go(je(u.pos.x,-1.2,1),je(u.pos.z,.3,.9),.6),yield .15,m.go((u.goal?u.goal.x:u.pos.x)-.6,(u.goal?u.goal.z:u.pos.z)-.02,1),yield fe(m,u),Et(m,u.pos.x,u.pos.z),m.do("lift","care"),u.jump(1.4),yield .35,Xt=u,u.held=!0,u.lift=0,yield .6,m.faceH=.12,m.do("cuddle","love"),Gt=1,u.joy=1,Ae(u.chad?"coo":pe.indexOf(u)>2?"peep":"coo",.8),yield .7,st("care");for(let v=0;v<12;v++)Y(m.pos,1.75),v===4&&(m.face="laugh"),v===6&&(m.face="love",st("care")),yield .6;if(u.seated){Et(m,Ie.x,Ie.z),m.do("lift","smile"),Gt=0,yield .3,u.lower=!0,yield .6,Zs(),u.joy=0,u.wob=1,m.do("wave","laugh"),yield 1.6;return}m.do("lift","smile"),m.at=0,Gt=0,yield .5,Zs(),u.pos.set(m.pos.x+.3,0,m.pos.z+.42),u.y=.45,u.h=.6,u.joy=0,m.do("wave","laugh"),u.go(u.pos.x+.9,.7,.9),u.think=ae+3,yield 1.6},*stand(){m.hold(),m.do("idle","smile"),es=!0;for(let u=0,v=2+ud(Mt()*3);u<v;u++)m.faceH=Q(-.5,.7),m.look=Qn([null,null,b.root.position,pe[0].root.position,Se(Q(-3,4),3.4,-4)]),Mt()<.12&&(m.do("yawn","yawn"),yield 2.4,m.do("idle","smile")),yield Q(3.5,6.5);es=!1},*amble(){m.hold(),m.do("idle","smile"),es=!0,m.go(Q(-1.7,.4),Q(-.7,.5),.55),yield fe(m),m.faceH=Q(-.3,.6),yield Q(2,4),es=!1},*lap(){if(b.seated){m.hold(),m.go(-.55,.6,.8),yield fe(m),Et(m,Ie.x,Ie.z),m.look=Se(Ie.x,.4,Ie.z),st("line");for(let u=0;u<4;u++)m.do("wave",u%2?"smile":"laugh"),b.wob=1,b.joy=1,yield .9;b.joy=0;return}m.hold(),m.do("wave","laugh"),m.look=b.root.position,yield*Ue(1.9),m.do("idle","smile")},*parade(){if(b.seated){yield*this.lap();return}m.hold(),m.go(.05,-.1,.8),m.do("idle","smile"),yield fe(m),m.faceH=.1,m.look=b.root.position,m.do("wave","laugh"),st("line"),yield*qe(.85),m.do("idle","smile")},*fly(){if(!b.flies){yield*this.parade();return}m.hold(),m.go(.05,.1,.8),yield fe(m),m.faceH=.1,m.look=b.root.position,m.do("wave","wow"),yield*G(1.7),m.do("wave","laugh"),st("line"),b.joy=1,yield 1.2,b.joy=0},*stroll(){m.hold(),m.do("idle","smile"),m.go(Q(-2.4,-.6),Q(-.6,.6),.7),b.go(Q(-.6,1.9),Q(.2,1.1),.55),yield fe(m,b),m.faceH=.3,m.do("wave","smile"),b.want=1,yield .4,b.want=0,yield .3,b.want=1,yield .4,b.want=0,yield 1}},le=(u,v=1)=>[.05+se(u)*2.25*v,.15+pt(u)*.95*v];function*Ue(u){let v=Pn((b.pos.x-.05)/2.25,(b.pos.z-.15)/.95),U=v+ot*2;for(;v<U;)v+=.45,b.go(...le(v),u),yield()=>!b.goal||nn(b.goal.x-b.pos.x,b.goal.z-b.pos.z)<.4}function*qe(u){let v=Pn((b.pos.x-.05)/2.25,(b.pos.z-.15)/.95),U=v+ot*2+.3,z=B=>le(v-.36-B*.3);for(oe=pe.filter(B=>!B.away),oe.forEach(B=>{B.eat=null,B.want=0});v<U;){let B=nn(b.pos.x-le(v)[0],b.pos.z-le(v)[1]);B<.5&&(v+=u*ge/nn(pt(v)*2.25,se(v)*.95)),b.go(...le(v+.12),u*(B>.3?1.35:1)),oe.forEach((W,he)=>{let[ye,He]=z(he),Ve=nn(ye-W.pos.x,He-W.pos.z);Ve>.12&&W.go(ye,He,je(Ve*2.2,.5,1.5))}),yield 0}oe=null,b.goal=null}function*G(u){it(b,1.2),b.want=1,yield .3,b.want=0,b.jump(2.6),Jt(b,5),Ae("squawk",.4),yield .2,b.sail=.85,yield*Ue(u),b.sail=.12,yield .7,b.sail=0,ct(b.pos,6)}let oe=null,ve={*roast(){yield*Oe(!1)},nap:E,*rumble(){m.hold("spoon"),m.do("rub","hungry"),m.look=null,m.faceH=.35,yield .8,st("line");for(let u=0;u<6;u++)m.shiver=.25,yield .35;yield 1.2},*book(){m.hold("book"),m.do("idle","bored"),m.go(b.pos.x>.4?-.75:-1.5,.35,.6),yield fe(m),m.faceH=.55,m.look=b.root.position,m.do("read","sly"),yield 4.5,Et(b,m.pos.x,m.pos.z),b.startled=1,yield .4,m.do("hide","smile"),m.look=Se(2,3,2),yield 1.8,b.startled=0,st("line"),b.go(je(b.pos.x+.9,-1,2),b.pos.z,.8),m.do("read","sly"),yield 1.8},*drink(){m.hold("cup"),m.faceH=.4,m.look=null,m.do("drink","sip"),yield 3.4,m.do("idle","bored"),st("line"),yield 1.6},*stare(){m.hold("spoon"),m.do("stir","bored");let u=b.pos.x;m.go(je(u-.95,-2.4,1),.45,.5),yield fe(m),Et(m,b.pos.x,b.pos.z),m.look=b.root.position,m.do("stir","drool"),Gt=.6,yield .8,st("line"),yield 1.6,Et(b,m.pos.x,m.pos.z),b.startled=1,yield .6,m.face="sly",b.go(je(u+1,0,2.1),.7,1.4),yield 1.6,b.startled=0,Gt=0,m.look=null},*stroll(){m.hold("spoon"),m.do("idle","bored"),m.go(Q(-2.4,0),Q(-.6,.6),.5),b.go(Q(-.4,1.9),Q(.2,1.1),.55),yield fe(m,b),m.faceH=.2,yield 1},*lap(){if(b.seated){yield*this.stare();return}m.look=b.root.position,m.hold("spoon"),m.do("stir","sly"),yield*b.flies&&Mt()<.5?G(1.6):Ue(1.7)},*parade(){if(b.seated){yield*this.stare();return}m.hold("spoon"),m.go(.05,-.1,.6),m.do("idle","bored"),yield fe(m),m.faceH=.1,m.look=b.root.position,m.do("rub","drool"),st("line"),yield*qe(.85)}},Pe={*chase(){if(b.seated){yield*this.siege();return}m.hold("pan","knife"),m.do("sneak","sneak"),m.look=b.root.position;let u=b.pos.x>0?-1:1;m.go(je(b.pos.x+u*1.35,-2.6,2.4),b.pos.z-.1,.42+me.chase*.25),yield fe(m),Et(m,b.pos.x,b.pos.z),b.startled=1,Et(b,m.pos.x,m.pos.z),b.jump(2),yield .3,m.do("shout","rage"),St=.4,st("line"),Jt(b,6),Ae("squawk",.7),pe.forEach(He=>He.jump(1.8)),yield .75;let v=u<0?1:-1,U=2.15,z=ke(1.15,.42,me.chase),B=2.2+me.chase,W=Pn((b.pos.x-.05)/2.25,(b.pos.z-.15)/.95),he=W,ye=Mt()<.5?he+v*ot*2*B*Q(.55,.9):null;for(m.do("chase","rage"),Le=!0;mn(W-he)<ot*2*B;){yield 0;let He=nn(b.pos.x-m.pos.x,b.pos.z-m.pos.z),Ve=U*je(1.5-(He-z)*.3,.8,1.35);W+=v*Ve*ge/nn(pt(W)*2.25,se(W)*.95);let De=W+v*.35;b.go(...le(De),Ve*1.15);let dt=W-v*(z/1.55);if(m.go(...le(dt,.98),je(U*(.85+(He-z)*.6),1.2,3)),Mt()<ge*5&&Jt(b,1),Mt()<ge*9&&ct(Se(m.pos.x,0,m.pos.z),1),Mt()<ge*6&&ct(Se(b.pos.x,0,b.pos.z),1,"dust",.7),b.flies&&(b.sail=se((W-he)*1.1)*v>.25?.62:0),ye&&v*(W-ye)>0){yield*ut(v);break}}Le=!1,b.startled=0,b.sail=0,m.goal=null,b.go(b.pos.x>0?1.7:-1.2,.8,1.6),m.do("idle","rage"),yield 1.2,m.do("shout","rage"),st("line"),yield 1,m.do("idle","sneak"),yield 1.6},*siege(){m.hold("pan","knife"),m.do("sneak","sneak"),m.look=Se(Ie.x,.4,Ie.z),m.go(-.75,.5,.45+me.chase*.25),yield fe(m),Et(m,Ie.x,Ie.z),m.do("shout","rage"),St=.3,st("line"),b.startled=1,b.wob=1,Jt(b,4),Ae("squawk",.6),pe.forEach(U=>U.jump(1.8)),yield 1,Le=!0,m.do("sneak","sneak");let u=Pn(m.pos.x-Ie.x,m.pos.z-Ie.z),v=ke(1.25,.9,me.chase);for(let U=0;U<14;U++)u-=.5,m.go(Ie.x+se(u)*v,Ie.z+pt(u)*v*.9,.95),U%5===2&&(b.wob=.7,Jt(b,1)),yield()=>!m.goal||nn(m.goal.x-m.pos.x,m.goal.z-m.pos.z)<.25;yield fe(m),Le=!1,Et(m,Ie.x,Ie.z),m.do("idle","bored"),yield 1.6,m.do("shout","rage"),st("line"),yield 1,m.go(-1.6,.2,.8),m.do("idle","sneak"),yield fe(m),b.startled=0,b.wob=.6,yield 1.8},*sulk(){m.hold("pan","knife"),m.do("sneak","evilgrin"),m.go(2.2,-.8,.6),yield fe(m),m.faceH=.1,m.look=b.root.position,yield 2.2,st("line"),yield 1.2}},Le=!1,ge=0;function*ut(u){m.goal=null,m.do("down","wow");for(let v=0;v<1;v+=ge/.32)m.down=Wn(v),m.pos.x+=se(m.h)*ge*1.6,yield 0;m.down=1,ct(Se(m.pos.x+se(m.h)*.8,0,m.pos.z+pt(m.h)*.8),16,"dust",1.6),St=.35,m.face="dizzy",Le=!1,b.sail=0,b.go(...le(Pn(b.pos.x/2.25,b.pos.z/.95)+u*1.2),1.8);for(let v=0;v<12;v++){let U=v*1.1;M.add("star",m.pos.x+se(m.h)*1.25+se(U)*.3,.75,m.pos.z+pt(m.h)*1.25+pt(U)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),v===5&&(b.startled=0,Et(b,m.pos.x,m.pos.z),b.joy=1),yield .2}b.joy=0;for(let v=1;v>0;v-=ge/.6)m.down=Wn(v),yield 0;m.down=0}let Me={*dance(){m.hold("key"),m.go(-.95,.75,1),m.do("idle","evilgrin"),yield fe(m),m.faceH=.25,m.do("dance","evilgrin"),st("line"),yield 3.6},*key(){m.hold("key"),m.go(-.7,.8,.8),m.do("idle","evilgrin"),yield fe(m),m.faceH=.35,m.look=Se(.45,.6,.5),m.do("key","evilgrin"),st("line"),yield 3},*prowl(){m.hold("key"),m.look=Se(.45,.6,.45),m.do("sneak","evilgrin"),m.go(-.6,-.5,.7),yield fe(m),m.go(1.5,-.5,.7),yield fe(m),m.go(1.65,.7,.7),yield fe(m),m.faceH=-.4,yield 1.4,m.go(-.8,1.45,.8),yield fe(m)}};function*Tt(){b.held=!1,m.hold("pan","knife"),m.do("chase","rage"),b.go(.45,.45,2),m.go(-.85,.6,2),yield b.seated?.9:fe(b),it(b,.2),P.visible=!0,P.position.set(.45,0,.45);let u=0;for(yt=5;yt>0;)u+=14*ge,yt=Ut(0,yt-u*ge),yield 0;ct(Se(.45,0,.45),26,"dust",1.8),St=.45,Ae("clang",.8),Jt(b,10),b.squash=1,Ce=!0,yield .8}function*Qe(){let u=0;for(Ce=!1,ct(Se(.45,.5,.45),18,"star"),b.joy=1;yt<7;)u+=9*ge,yt+=u*ge,yield 0;P.visible=!1,b.jump(2.6),Y(b.pos,1),yield .8,b.joy=0}let Ce=!1,At={1:[ce,["stand","amble","stand","parade","amble","fly"]],2:[ve,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[Pe,["chase","chase","sulk"]],4:[Me,["dance","key","prowl"]]};function*fn(){let u="";me.caught&&!Ce&&(yield*Tt()),!me.caught&&Ce&&(yield*Qe()),!ts&&!me.caught&&m.stage!==3&&(m.do("idle",m.stage===1?"smile":"bored"),m.go(-1.2,.35,1),yield fe(m));let v=!0;for(;;){if(ts){let W=ts;ts=null,Ss=!0,oi=W.name,yield*ce[W.name](W.b),Ss=!1,oi="",m.look=null,m.faceH=void 0,v=!1,yield*mt();continue}let[U,z]=At[me.caught?4:me.stage],B=v&&!me.caught?z[0]:u!=="nap"&&U.nap&&nt()&&Mt()<.3?"nap":Qn(z.filter(W=>W!==u));Ad()&&me.stage<3&&!me.caught&&Mt()<.6&&(B=u==="roast"&&U.guitar?"guitar":u==="guitar"||!U.guitar||Mt()<.5?"roast":"guitar"),U[e.debug?.act]&&(B=e.debug.act),v=!1,u=oi=B,yield*U[B](),m.look=null,m.faceH=void 0,yield*mt()}}let Xt=null,es=!1,oi="",ts=null,Ss=!1;function Zs(){Xt&&(Xt.held=Xt.lower=!1,Xt.root.scale.setScalar(Xt.scale)),Xt=null}function ti(u,v){return me.stage===3||me.caught||j||m.home||Pr||b.asleep||me.still||oi===u?!1:(ts={name:u,b:v},(["stand","amble","stroll","rumble","stare","drink","book"].includes(oi)||u==="cuddle"&&["feed","water"].includes(oi))&&ai(),!0)}function ai(){Zs(),es=Ss=!1,oi="",m.seat=!1,Le=!1,oe=null,Gt=0,b&&(b.sail=0,b.held=b.lower=b.tub=!1,b.doze=0,b.joy=0,b.want=0,b.startled=0,b.goal=null,b.faceH=void 0),m.down=0,m.goal=null,m.look=null,tt=Pr?Mp():m.home||b.asleep?bp():fn(),Ne=0}let Bn=Ye(),wo=Ye(Ar([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),F(_t(new ii(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,ot/2),F(_t(new kt(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),vi=Ye(F(Re(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),F(Re(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let u of[-1,1])vi.add(F(Re(.042,.06,.03,1511966,{detail:1,jitter:0}),u*.055,.37,.1,0,0,u*-.35),Ct([u*.05,.47,0],[u*.09,.57,0],.01,8379490),F(cn(.022,16767053),u*.09,.585,0));sn(wo,{ink:.018}),sn(vi,{ink:.01});let Eo=uh(gi);Eo.emissive.set(4160048),vi.traverse(u=>{u.isMesh&&u.material===_d.front&&(u.material=Eo)});let Ir=new It(new Ni(.38,18,10,0,ot*2,0,ot/2),Qi(new Rn({color:10874111,opacity:.34,roughness:.1})));F(Ir,0,.14,0),Ir.scale.y=1.25;let bs=Array.from({length:9},(u,v)=>{let U=v/9*ot*2,z=new It(new ln(.055,1),new wn({color:16777215}));return F(z,se(U)*.68,-.055,pt(U)*.68)}),ns=new It(new kt(.2,.62,1,18,1,!0).translate(0,-.5,0),Qi(new wn({color:11075535,opacity:.4,side:tn,fog:!1}))),is=new It(new ho(.64,20).rotateX(-ot/2),Qi(new wn({color:13959140,opacity:.5,fog:!1})));Bn.add(wo,vi,Ir,...bs),Bn.scale.setScalar(.72),[Bn,ns,is].forEach(u=>{u.visible=!1,r.add(u)}),Bn.traverse(u=>{u.frustumCulled=!1});let ka=_t(new ln(.13,2).scale(.82,1.08,.82),16180168,{jitter:.004}),pn=sn(Ye(ka),{ink:.014});pn.visible=!1,r.add(pn);let j=null,zi=null,ss={s:null,w:0},R={s:null,w:0},q=[],re=e.debug?.visit??Q(12,30);function ee(u,v){let U=0;for(typeof u.w=="number"&&(u.w-=v);u.s&&U++<4&&(typeof u.w=="function"?u.w():u.w<=0);){let z=u.s.next();if(z.done){u.s=null;break}if(u.w=z.value??0,u.w===0)break}}function*ne(u,v,U){let z=j.pos.clone();for(let B=0;B<1;B+=ge/v){if(j.alert&&!U)return;j.pos.lerpVectors(z,u,Wn(B)),yield 0}}function*ze(u){for(let v=0;v<u&&!j.alert;v+=ge)yield 0}function*Ze(){let u=Mt()<.65?1:-1,v=pe.filter(he=>!he.away),U=e.debug?.loot||(Mt()<.6?"hen":"egg");j={pos:Se(u*9,4.4,-14),alert:!1,seen:!1,hit:!1,hits:0,wob:0,beam:0,cargo:null,egg:!1,gone:!1,age:0},Bn.visible=!0,Ae("ufo",.8),yield*ne(Se(u*4.2,2.6,-6.5),3.4),j.alert||(yield*ze(.5)),j.seen=!0,me.ufo=!1,e.visit?.();let z=j,B=U==="hen"?Qn(v):null;B?(j.cargo=B,B.goal=null,B.eat=null,B.want=0,B.pos.x=je(B.pos.x,-2.6,2)):(pn.position.set(Q(-.3,1.5),.13,Q(1,1.35)),pn.visible=!0,j.egg=!0,ct(pn.position,5,"star"),Ae("cluck",.5));let W=B?B.pos:pn.position;if(tt=We(W),Ne=0,yield*ne(Se(W.x,2.32,W.z),3),yield*ze(.6),!j.alert){Ae("beam",.8);for(let he=0;he<1&&!j.alert;he+=ge/.5)j.beam=he,yield 0;B&&(B.held=!0,B.startled=1,B.flap=1,Jt(B,4),Ae("squawk",.5));for(let he=0;he<1&&!j.alert;he+=ge/3.4)j.lift=Wn(he)*2.3,B&&Mt()<ge*3&&Jt(B,1),yield 0}if(j.alert){let he=j.lift||0;j.beam=0,j.wob=1,B?(B.held=!1,B.flap=0,B.root.scale.setScalar(B.scale),B.root.rotation.set(0,B.h,0),he>.05&&(B.y=he,B.vy=.01,Jt(B,6)),j.cargo=null):zi=0;let ye=0;for(;!j.hit&&ye<9;)ye+=ge,yield 0;Ae("panic",.9),j.gone=!0,j.smoke=1;let He=j.pos.x;yield*ne(Se(He+.9,3.1,j.pos.z-.6),.45,!0),yield*ne(Se(He-1,2.7,j.pos.z-.8),.45,!0),yield*ne(Se(He+.7,3.3,j.pos.z-1.2),.45,!0),yield*ne(Se(He>0?9:-9,6.2,-13),1.5,!0)}else{for(B?(B.held=!1,B.away=ae+Q(18,32),B.root.visible=!1,B.root.scale.setScalar(B.scale),B.pos.set(-6,0,.4),B.y=0,B.flap=0,B.h=1.5,j.cargo=null):(pn.visible=!1,j.egg=!1),j.lift=0,ct(Se(j.pos.x,j.pos.y-.3,j.pos.z),8,"star");j.beam>0;)j.beam=Ut(0,j.beam-ge*3),yield 0;j.gone=!0,j.happy=1,yield .7,Ae("zip",.8),yield*ne(Se(u*-8,6.5,-12),1.3,!0)}j===z&&Be()}function Be(){let u=j&&j.alert;[Bn,ns,is].forEach(v=>{v.visible=!1}),j&&j.cargo&&(j.cargo.held=!1,j.cargo.flap=0),(!j||!j.egg||!u)&&(pn.visible=!1),j=null,re=e.debug?.visit??Q(12,30),Te().forEach(v=>{v.gaze=0,v.startled=0}),u||ai()}function*We(u){rt(),m.do("idle","wow"),m.look=j.pos;let v=u.x>-.9?-1:1;for(mn(m.pos.x-u.x)<1.4&&(m.go(u.x+v*1.6,.35,1.2),yield fe(m)),m.hold(),m.do("gaze","wow"),st("ufo");j&&!j.gone;)Et(m,j.pos.x,j.pos.z+.6),yield 0;m.do("idle","wow"),m.look=null,yield 6}function rt(){Zs(),Le=!1,Gt=0,b.held=b.lower=!1,b.doze=0,b.joy=0,b.want=0,b.goal=null,m.down=0,m.goal=null,m.shiver=0}let gt={stone:()=>sn(Ye(Re(.085,.075,.08,10131104,{detail:1})),{ink:.01}),pan:()=>m.items.pan.clone(),knife:()=>m.items.knife.clone()};function Ot(u,v,U,z){let B=gt[u]();B.visible=!0,r.add(B),q.push({kind:u,mesh:B,from:v,k:0,end:U,last:z,off:U?Se(Q(-.2,.2),-.05,.3):Se(1.1,.75,-.5),vy:0,spin:Q(9,14)}),Ae("whoosh",.8)}function $e(u,v){j&&(j.hits++,j.wob=1.6,M.add("star",j.pos.x,j.pos.y,j.pos.z+.7,0,1,.5,.7,{g:0,size:2.2,flat:!0}),ct(Se(j.pos.x,j.pos.y-.2,j.pos.z+.5),8,"star"),Ae(v,.9),u&&(j.hit=!0))}function Lt(u){for(let v=q.length-1;v>=0;v--){let U=q[v],z=U.mesh;if(z.rotation.x-=U.spin*u,z.rotation.z+=U.spin*.4*u,U.k<1&&j){U.k=vn(1,U.k+u/.5),Mn.copy(j.pos).add(U.off),z.position.lerpVectors(U.from,Mn,U.k),z.position.y+=se(U.k*ot)*.35,U.k===1&&(U.vx=U.end?Q(-.8,.8):2,U.end&&$e(U.last,U.kind==="pan"?"clang":"tink"),U.vy=U.end?1.6:1);continue}U.k=1,U.vy-=9*u,z.position.x+=(U.vx||0)*u,z.position.y+=U.vy*u,z.position.z+=(U.end?.25:-1)*u,z.position.y<.08&&(ct(Se(z.position.x,0,z.position.z),5),z.removeFromParent(),q.splice(v,1),U.end&&Ae(U.kind==="pan"?"clang":"tink",.3))}zi!==null&&(zi-=9*u,pn.position.y+=zi*u,pn.rotation.z+=u*2,pn.position.y<.13&&(pn.position.y=.13,zi<-1.2?zi*=-.35:(zi=null,pn.rotation.z=0)))}let rn=()=>{Et(m,j.pos.x,j.pos.z),m.look=j.pos,m.aimUp=Ft(m.aimUp,Pn(j.pos.y-1.25,nn(j.pos.x-m.pos.x,j.pos.z-m.pos.z)),9,ge)};function*Yt(u,v){for(let U=0;U<u&&j&&!(v&&v());U+=ge)rn(),yield 0}function*jt(){rt(),Te().forEach(v=>{v.goal=null}),m.hold();let u=()=>j.hit;if(mn(m.pos.x-j.pos.x)<.8||m.pos.z>j.pos.z-.25){m.do("idle","rage");let v=m.pos.x<j.pos.x?-1:1;m.go(je(mn(m.pos.x-j.pos.x)<.9?j.pos.x+v*1.3:m.pos.x,-2.8,2.6),Ut(-.9,j.pos.z-.5),2.6),yield fe(m)}if(m.stage===1){m.hold("gun"),m.do("aim","rage"),Ae("pump",.9),st("fight"),yield*Yt(.95);for(let v=0;v<2&&j;v++){m.items.gun.updateWorldMatrix(!0,!1);let U=m.items.gun.localToWorld(Se(0,0,.7));m.kick=1,St=.22,Ae("shot"),ct(U,9,"dust",.9),M.add("star",U.x,U.y,U.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let z=0;z<9;z++){let B=Se(j.pos.x+Q(-.5,.5),j.pos.y+Q(-.3,.3),j.pos.z).sub(U).multiplyScalar(5.5);M.add("grain",U.x,U.y,U.z,B.x,B.y,B.z,.2,{g:0,size:.9})}yield .17,$e(v===1,"tink"),yield*Yt(v?.3:.75)}}else if(m.stage===2){st("fight");for(let v=0;v<5&&j&&!u()&&(m.hold(),m.left=!1,m.do("stoop","rage"),yield .42,!!j);v++)m.do("throw","rage"),rn(),yield .24,Ot("stone",m.world(.25,.8,.35),v>0,v>1),yield*Yt(.4);yield .5}else{let v=Mt()<.5?["pan","knife"]:["knife","pan"];m.hold("pan","knife"),m.do("shout","rage"),st("fight"),yield*Yt(.7);for(let U=0;U<2&&j;U++){let z=v[U];if(m.left=z==="pan",m.do("throw","rage"),yield*Yt(.26),!j)break;m.items[z].visible=!1,Ot(z,m.world(m.left?-.25:.25,.8,.35),!0,U===1),yield*Yt(.65)}}for(m.do("gaze","rage");j;)Et(m,j.pos.x,j.pos.z+.6),yield 0;m.look=null,m.hold(),m.faceH=.2,m.do("shout",m.stage===3?"evilgrin":"laugh"),st("won"),e.won?.(),Ce||b.jump(2.4),pe.forEach(v=>{v.away||(v.jump(Q(1.6,2.4)),v.joy=1)}),b.joy=1,Ae("cluck"),yield 1.8,Te().forEach(v=>{v.joy=0}),pn.visible=!1,ai()}function Ln(){return!j||!j.seen||j.alert||j.gone?!1:(j.alert=!0,tt=jt(),Ne=0,!0)}function Je(u){if(j){j.age+=u;let v=j.age,U=j.wob;if(j.wob=Ft(j.wob,j.gone&&j.smoke?1:0,2.2,u),Bn.position.set(j.pos.x+se(v*27)*.05*U,j.pos.y+se(v*2.4)*.05+(j.happy?mn(se(v*11))*.12:0),j.pos.z),Bn.rotation.set(.16+se(v*1.9)*.05+se(v*21)*.2*U,se(v*1.1)*.3,se(v*1.6)*.07+se(v*17)*.28*U),vi.rotation.y=se(v*1.7)*.7,vi.position.y=j.alert?mn(se(v*14))*.05:0,bs.forEach((z,B)=>z.material.color.set(j.alert?$s(v*7+B)%2?16730698:5904930:[16769126,6746367,16743120][(B+$s(v*5))%3])),j.smoke&&Mt()<u*26&&M.add("dust",Bn.position.x,Bn.position.y,Bn.position.z,Q(-.3,.3),Q(0,.5),0,.9,{g:-.3,size:1.1,grow:1.4}),ns.visible=is.visible=j.beam>.02,ns.visible){let z=Bn.position.y-.16;ns.position.set(j.pos.x,z,j.pos.z),ns.scale.set(j.beam,z*j.beam,j.beam),ns.material.opacity=(.36+se(v*19)*.06)*j.beam,is.position.set(j.pos.x,.03,j.pos.z),is.scale.setScalar(j.beam*(1+se(v*9)*.05)),is.material.opacity=.5*j.beam}if(j.cargo&&j.cargo.held){let z=j.cargo,B=j.lift||0;z.root.position.set(j.pos.x+se(v*3)*.05,B,j.pos.z),z.root.rotation.set(se(v*5)*.2,z.h+B*2.6,se(v*6)*.2),z.root.scale.setScalar(z.scale*ke(1,.4,je((B-1.5)/.8)))}else j.egg&&j.beam&&(pn.position.y=.13+(j.lift||0),pn.rotation.set(v*2,0,v*1.4),pn.scale.setScalar(ke(1,.4,je(((j.lift||0)-1.5)/.8))))}else(me.ufo||e.debug?.visit!=null)&&!me.still&&!m.home&&!b.asleep&&!Pr&&!ss.s&&!(me.stage===3&&Le&&Mt()<.98)&&(re-=u)<0&&(pn.scale.setScalar(1),pn.rotation.set(0,0,0),zi=null,ss.s=Ze(),ss.w=0);ss.s&&ee(ss,u),Lt(u)}let Tn=1800,Rt=new ms(new ln(.085,0),Object.assign(Qi(new wn({color:16777215,fog:!1,toneMapped:!1})),{blendDst:dc}),Tn),kn=[],gn=0,Js=e.debug?.show??Q(3,6),li=new Nn,rs=new et;Rt.instanceColor=new Ls(new Float32Array(Tn*3),3),Rt.frustumCulled=!1,Rt.count=0,Rt.renderOrder=-1,r.add(Rt);let Vt=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],hn=u=>{kn.length>=Tn&&kn.shift(),kn.push({age:0,size:1,g:.9,drag:1.5,...u})};function ci(u,v,U){let z=Qn(["ball","ball","ring","willow","heart","double"]),B=Qn(Vt),W=Qn(Vt),he=z==="heart"||z==="ring"?44:84,ye=Q(3.6,5),He=Q(-.5,.5);gn=1,Ae("boom",.45);for(let Ve=0;Ve<he;Ve++){let De=Ve/he*ot*2,dt;if(z==="heart")dt=Se(16*se(De)**3,13*pt(De)-5*pt(2*De)-2*pt(3*De)-pt(4*De),0).multiplyScalar(ye/15);else if(z==="ring")dt=Se(pt(De),se(De)*.45,se(De)).multiplyScalar(ye).applyAxisAngle(Se(0,0,1),He);else{let an=1-2*(Ve+.5)/he,Yn=bo(1-an*an),ar=Ve*2.39996;dt=Se(Yn*pt(ar),an,Yn*se(ar)).multiplyScalar(ye*Q(.86,1.04)*(z==="double"&&Ve%2?.5:1))}let Bt=Mt(),$t=Mt()<.4;for(let[an,Yn]of[[1,1],[.93,.62],[.86,.4]])hn({x:u,y:v,z:U,vx:dt.x*an,vy:dt.y*an,vz:dt.z*an,size:Yn,life:z==="willow"?2.2+Bt*.8:1.3+Bt*.6,c:z==="willow"?16765562:z==="double"&&Ve%2?W:B,g:z==="willow"?1.5:.8,twinkle:$t})}}function*en(){let u=Q(-3.5,8),v=Q(-24,-18),U=Q(4,6)-K.cloud*.8,z={x:u,y:.5,z:v};Mt()<.5&&Ae("rocket",.4);for(let B=0;B<1;B+=ge/1.05)z.y=ke(.5,U,1-(1-B)**2),z.x=u+se(B*9)*.1,hn({x:z.x,y:z.y,z:v,vx:Q(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;ci(z.x,z.y,v)}function*xn(u){let v=u?18+$s(Mt()*6):10+$s(Mt()*4);for(let U=0;U<v;U++)On.push({s:en(),w:0}),Mt()<(u?.5:.3)&&On.push({s:en(),w:.25}),yield Q(.9,2.2);Js=Q(3,6)}let On=[],$s=Math.floor;function mp(u){let v=me.sky||za,U=vt.alt<-5&&K.rain<.25&&K.snow<.35&&K.fog<.4&&!v.storm&&!me.still,z=me.show||(e.debug?.show!=null?2:0);U&&z&&!R.s&&(Js-=u)<=0&&(R.s=xn(z===2),R.w=0,me.show=0,e.shown?.()),U||(R.s=null),R.s&&ee(R,u);for(let he=On.length-1;he>=0;he--)ee(On[he],u),On[he].s||On.splice(he,1);gn=Ut(0,gn-u*1.6);let B=1-je((K.cloud-.6)/.4)*.45,W=0;for(let he=kn.length-1;he>=0;he--){let ye=kn[he];if(ye.age+=u,ye.age>ye.life){kn.splice(he,1);continue}let He=Math.exp(-ye.drag*u);ye.vx*=He,ye.vy=ye.vy*He-ye.g*u,ye.vz*=He,ye.x+=ye.vx*u,ye.y+=ye.vy*u,ye.z+=ye.vz*u;let Ve=ye.age/ye.life,De=ye.size*(1-Ve*Ve)*(ye.twinkle&&Ve>.5?.45+.55*mn(se(ye.age*31)):1);li.position.set(ye.x,ye.y,ye.z),li.scale.setScalar(Ut(.01,De)),li.updateMatrix(),Rt.setMatrixAt(W,li.matrix),Rt.setColorAt(W,rs.set(Ve<.06?16777215:ye.c).multiplyScalar(B)),W++}Rt.count=W,W&&(Rt.instanceMatrix.needsUpdate=!0,Rt.instanceColor.needsUpdate=!0)}function gp(u,v,U){if(!u.asleep){if(u.away){ae>u.away&&(u.away=0,u.root.visible=!0,u.pos.set(-4.6,0,.5),u.go(-2.2,.7,1.1),u.think=ae+4,ct(u.pos,6));return}if(j&&j.seen&&!j.gone){if(u!==j.cargo){u.want=0,u.eat=null;let z=u.pos.x-j.pos.x,B=j.beam>.02&&nn(z,u.pos.z-j.pos.z)<.95&&!(u.chad&&Ce);B&&!u.busy?u.go(u.pos.x+(z<0?-.5:.5),je(u.pos.z,-.6,1.5),1.3):B||(u.goal=null),u.gaze=1,u.startled=1,Et(u,j.pos.x+.01,j.pos.z+.4)}return}if(u.gaze=0,Le||me.stage===3&&!me.caught&&m&&nn(u.pos.x-m.pos.x,u.pos.z-m.pos.z)<.95){let z=u.pos.x-m.pos.x,B=u.pos.z-m.pos.z,W=nn(z,B)||1;W<1.25&&u.think<ae&&(u.think=ae+.5,u.go(je(u.pos.x+z/W*1.4+Q(-.4,.4),-3.4,2.4),je(u.pos.z+B/W*1.1+Q(-.4,.4),-1.3,1.5),1.9),Jt(u,2),u.startled=1,Mt()<.4&&u.jump(1.8));return}if(oe&&oe.includes(u)){u.startled=0;return}if(u.chad||(u.startled=0),u.seated&&!u.held&&!Ce){if(u.eat&&ae>u.eat.until&&(u.eat=null),u.eat?Et(u,u.eat.x,Ie.z+.8):ae>u.think&&(u.think=ae+Q(2.5,5),!u.joy&&!u.startled&&(u.pecks=ae+Q(1.2,2.4))),u.want=!u.startled&&!u.joy&&(u.eat||u.pecks>ae)&&se(ae*3.4)>-.1?1:0,u.peck>.8&&Mt()<U*5){let z=u.pos.x+se(u.h)*.36,B=u.pos.z+pt(u.h)*.36,W=M.k.grain.list.find(he=>he.landed&&nn(he.x-z,he.z-B)<.4);W&&(W.gone=!0),M.add("grain",z,.08,B,Q(-.4,.4),Q(.5,1),Q(0,.4),1.6,{size:.8})}return}if(u.eat){let z=nn(u.eat.x-u.pos.x,u.eat.z-u.pos.z);if(ae>u.eat.until)u.eat=null,u.want=0;else if(z>.22)u.busy||u.go(u.eat.x,u.eat.z,u.chad?.9:1.15),u.want=0;else{if(u.goal=null,u.want=se(ae*(u.chad?4.2:6)+v*1.7)>-.1?1:.1,u.want===1&&Mt()<U*5){let B=M.k.grain.list.find(W=>W.landed&&nn(W.x-u.pos.x,W.z-u.pos.z)<.55);B&&(B.gone=!0)}Mt()<U*.5&&(u.eat.x+=Q(-.25,.25))}return}if(!(u.held||u.chad&&(!m.home&&!es||Ce))){if(ae>u.think)if(u.think=ae+Q(1.4,4.5),Mt()<.5){let B=u.chad?Ie:v>3?pe[0].pos:u.home;u.go(je(B.x+Q(-1.1,1.1),-3.5,2.5),je(B.z+Q(-.6,.6),-1.4,1.5),Q(.35,.7))}else u.pecks=ae+Q(.6,1.6);u.want=!u.busy&&u.pecks>ae&&se(ae*8+v)>0?1:0}}}function xp(){let u=Te().filter(v=>!v.held&&!v.away);for(let v=0;v<u.length;v++){for(let U=v+1;U<u.length;U++)yp(u[v],u[U],u[v].seated?.62:.42);if(u[0].seated&&v>0){let U=u[v].pos,z=U.x-Ie.x;U.z>Ie.z&&mn(z)<.5&&(U.x+=(z<0?-1:1)*.012)}if(lt.visible&&u[v].tub!=="in"&&u[v].tub!=="hop"&&To(u[v].pos,Ee,.56),!Ce||!u[v].chad){let U=m.pos,z=u[v].pos.x-U.x,B=u[v].pos.z-U.z,W=nn(z,B)||1,he=u[v].chad?.45:.42;W<he&&m.act!=="lift"&&(u[v].pos.x+=z/W*(he-W)*.3,u[v].pos.z+=B/W*(he-W)*.3);let ye=u[v].pos.x-2.75,He=u[v].pos.z-1.2,Ve=nn(ye,He)||1;if(Ve<.62&&(u[v].pos.x+=ye/Ve*(.62-Ve)*.4,u[v].pos.z+=He/Ve*(.62-Ve)*.4),Ce){let De=u[v].pos.x-.45,dt=u[v].pos.z-.45,Bt=nn(De,dt)||1;Bt<1.05&&(u[v].pos.x+=De/Bt*(1.05-Bt)*.4,u[v].pos.z+=dt/Bt*(1.05-Bt)*.4)}}}}function To(u,v,U){let z=u.x-v.x,B=u.z-v.z,W=nn(z,B)||1;W<U&&(u.x+=z/W*(U-W)*.35,u.z+=B/W*(U-W)*.35+.002)}function _p(){if(b.pos.copy(Ie),b.held||Ce||m.act==="lift")return;let u=m.pos.x-Ie.x,v=m.pos.z-Ie.z,U=nn(u,v)||1;U<.52&&(m.pos.x+=u/U*(.52-U)*.4,m.pos.z+=v/U*(.52-U)*.4)}function yp(u,v,U){let z=u.pos.x-v.pos.x,B=u.pos.z-v.pos.z,W=nn(z,B)||1;if(W<U){let he=(U-W)/W*.25;u.chad||(u.pos.x+=z*he,u.pos.z+=B*he),v.chad||(v.pos.x-=z*he,v.pos.z-=B*he)}}let Ks=new Set,Ha=Se(-3.86,0,-2.75),dh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],js=u=>u.chad?"chad":`hen${pe.indexOf(u)}`,fh=()=>me.hour>=22||me.hour<8,Ao=()=>me.hour>=6&&me.hour<8,Ro=u=>fh()&&!(Ao()&&Ks.has(u)),Pr=!1,Co=0,yd=0,Io=(u,v,U=1)=>{for(let z=0;z<U;z++)M.add("zed",u.x+.15+z*.12,v+z*.16,u.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+z*.25,grow:.25})},Po=u=>Ae(u.chad?Xs.indexOf("tall")<=me.form?Qn(["cluck","crow"]):me.form<2?"peep":"cluck":u===pe[1]?"crow":pe.indexOf(u)>2?"peep":"cluck",u===pe[1]||u.chad?.5:.6);function vd(u){u.asleep=!0,u.bedAt=u.upAt=0,Object.assign(u,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:Q(-.6,.6)})}function ph(u){u.asleep=!1,u.bedAt=u.upAt=0,u.think=ae+Q(1,2.5),u.actAt=.7,u.sq.kick(1.4),Ao()&&(Ks.add(js(u)),e.woke?.(js(u))),u.chad&&ai()}function vp(){fh()&&(Ro("joe")&&!me.still&&(m.home=!0,m.pos.copy(Ha)),Te().forEach((u,v)=>{Ro(js(u))&&(v?(u.pos.set(dh[v-1][0],0,dh[v-1][1]),u.h=Q(-.7,.7)):u.seated||(u.pos.set(.45,0,.45),u.h=.2),vd(u),u.sl=1)}))}function*Mp(){m.hold(),m.do("yawn","yawn"),m.look=null,yield 2.4,m.do("idle","sleepy"),m.go(-3.1,-.9,.9),yield fe(m),m.go(Ha.x,Ha.z,.75),Co=1,yield fe(m),m.home=!0,Pr=!1,m.goal=null,yield .25,Co=0,Ae("knock",.25),ai()}function*Sp(){Co=1,Ae("knock",.3),yield .5,m.home=!1,m.pos.copy(Ha),m.h=.6,m.hold(),m.do("idle","sleepy"),m.look=null,m.go(-3.1,-.9,.8),yield fe(m),Co=0,m.go(-1.9,.3,.8),yield fe(m),m.faceH=.25,m.do("yawn","yawn"),yield 2.5,m.do("wave",m.stage===3?"evilgrin":"smile"),st("morning"),yield 1.8,ai()}function*bp(){for(;;){if(m.home){yield 1;continue}m.hold(),m.do("idle",m.stage===3?"sneak":"smile"),m.go(Q(-2.4,-.7),Q(-.5,.7),.6),yield fe(m),m.faceH=.3,m.do(Qn(["wave","yawn"]),Qn(["smile","yawn"])),yield 2.4,m.do("idle","smile"),yield Q(1,3)}}let Xn=(()=>{let u=z=>{let B=Object.assign(document.createElement("canvas"),{width:128,height:112}),W=B.getContext("2d");W.fillStyle="#ffffff";for(let[ye,He,Ve]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])W.beginPath(),W.arc(ye,He,Ve,0,7),W.fill();W.font="44px sans-serif",W.textAlign="center",W.textBaseline="middle",W.fillStyle="#000",W.fillText(z,67,47);let he=new Ns(B);return he.colorSpace=Dn,he},v=new It(new Ei(1.05,.92),Qi(new wn({fog:!1,toneMapped:!1,opacity:0}))),U={};return v.visible=!1,v.renderOrder=5,r.add(v),{m:v,who:null,t:0,next:2,start(z){let B=Qn(z.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);this.icon=B,v.material.map=U[B]??(U[B]=u(B)),v.material.needsUpdate=!0,this.who=z,this.t=0}}})();function wp(u){!j&&!ss.s&&!me.still&&(Te().forEach((z,B)=>{let W=js(z),he=Ro(W);if(he&&!z.asleep){if(z.chad?!m.home||z.held||z.tub:z.away)return;z.bedAt||(z.bedAt=ae+(z.chad?1.5:Q(1,9))),ae>z.bedAt&&(B&&!z.bedGo&&(z.bedGo=ae+6,z.eat=null,z.go(...dh[B-1],.5)),(!B||!z.busy||ae>z.bedGo)&&(z.bedGo=0,vd(z),z.chad&&ai()))}!he&&z.asleep&&(z.upAt||(z.upAt=ae+(z===pe[1]?.6:Q(1.5,7))),ae>z.upAt&&(ph(z),z===pe[1]&&Ae("crow",.45)))}),Ro("joe")&&!m.home&&!Pr&&!b.held&&(Pr=!0,ai()),!Ro("joe")&&m.home&&!m.up&&(m.up=!0,tt=Sp(),Ne=b.asleep?.2:Q(1,3)),m.home||(m.up=!1)),f.door.rotation.y=Ft(f.door.rotation.y,-1.9*Co,6,u);let U=Te().filter(z=>z.asleep);if((yd-=u)<0){if(yd=Q(1,2.2),U.length){let z=Qn(U);z!==Xn.who&&Io(z.pos,z.height+.05)}m.home&&Mt()<.6&&Io(Se(-3.6,0,-2.6),2.6,2)}if(Xn.who){let z=Xn.who,B=(Xn.t+=u)/4.6;if(B>=1||!z.asleep)Xn.who=null,Xn.m.visible=!1,Xn.next=Q(1.5,4);else{let W=vs(B,.2);Xn.m.visible=!0,Xn.m.material.opacity=W*.92,Xn.m.scale.setScalar(.55+W*.35),Xn.m.position.set(z.pos.x+.42,z.height+.42+se(ae*1.4)*.03,z.pos.z+.1),Xn.m.quaternion.copy(o.quaternion)}}else U.length&&(Xn.next-=u)<0&&Xn.start(Mt()<.5&&b.asleep?b:Qn(U))}let Ga=new Ys(120,5),ws={on:null,s:null,w:0},Qs={s:null,w:0},Va={s:null,w:0},Lo=0,er=0,Md=(u,v)=>{let U=Ye(F(Re(.15,.14,.21,u,{detail:1}),0,.16,-.02),F(Re(.115,.11,.12,u,{detail:1}),0,.29,.17),F(Re(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let z of[-1,1])U.add(F(cn(.02,xe.ink),z*.062,.32,.262),F(Re(.05,.035,.09,v,{detail:0}),z*.09,.04,.06));return U},Ep={rabbit(){let u=Md(15786703,14732466);for(let v of[-1,1])u.add(F(Re(.034,.14,.024,15786703,{detail:1}),v*.05,.48,.13,-.16,0,v*-.16),F(Re(.018,.1,.014,15771808,{detail:1}),v*.052,.48,.152,-.16,0,v*-.16));return u.add(F(Re(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),u},mouse(){let u=Md(11117480,14264736);for(let v of[-1,1])u.add(F(Re(.07,.07,.02,13219e3,{detail:1}),v*.09,.4,.14));return u.add(Ct([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),u.scale.setScalar(.72),u},frog(){let v=Ye(F(Re(.16,.11,.17,6273098,{detail:1}),0,.12,0),F(Re(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let U of[-1,1])v.add(F(Re(.05,.05,.05,6273098,{detail:1}),U*.08,.23,.07),F(cn(.026,xe.ink),U*.082,.24,.108),F(Re(.05,.05,.12,4889658,{detail:0}),U*.16,.06,-.04,0,U*.5));return v},hedgehog(){let u=Ye(F(Re(.12,.11,.18,15255968,{detail:1}),0,.13,.06),F(cn(.024,xe.ink),0,.13,.25));for(let v of[-1,1])u.add(F(cn(.016,xe.ink),v*.05,.18,.2));for(let v=0;v<34;v++){let U=(wt(v,1,1)-.5)*2.9,z=wt(v,1,2)*2-.55,B=Se(se(U),pt(U),0).multiplyScalar(pt(z*.8)).add(Se(0,0,-se(z))).normalize(),W=Fn(.035,.15,4,v%3?8017216:6044974,{jitter:0});W.position.set(B.x*.13,.13+B.y*.12,-.04+B.z*.17),W.quaternion.setFromUnitVectors(Se(0,1,0),B),u.add(W)}return u}},Lr={},Tp=u=>(Lr[u]||(Lr[u]=Ye(sn(Ep[u](),{ink:.012})),Lr[u].visible=!1,r.add(Lr[u])),Lr[u]),Ai=(()=>{let u=Ye(F(Re(.13,.12,.19,5214160,{detail:1}),0,0,0),F(Re(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),F(Re(.1,.1,.1,5214160,{detail:1}),0,.09,.17),F(Fn(.03,.09,4,xe.beak,{jitter:0}),0,.08,.3,ot/2),F(ht(.1,.02,.2,3500190),0,.02,-.25,.2));for(let v of[-1,1]){u.add(F(cn(.018,xe.ink),v*.06,.115,.245));let U=Oi("wing",v*.1,.05,0,F(Re(.17,.02,.09,3500190,{detail:1}),v*.15,0,0));U.userData.side=v,u.add(U)}return sn(u,{ink:.012}),u.visible=!1,r.add(u),u})();function*Sd(u){let v=u.x>0?-1:1,U=u.clone(),z=Se(u.x+v*2.4,u.y+.5,vn(u.z+2.6,-1)),B=Se(u.x+v*9,u.y+3.4,u.z-3);Ai.visible=!0,Ae("chirp",.6);for(let W=0;W<1;W+=ge/3.4){let he=U.clone().lerp(z,vn(1,W*1.6)).lerp(z.clone().lerp(B,W),W);he.y+=se(W*15)*.09,Mn.copy(he).sub(Ai.position),Ai.position.copy(he),W>.01&&(Ai.rotation.y=Ms(Ai.rotation.y,Pn(Mn.x,Mn.z),8,ge)),Ai.children.forEach(ye=>{ye.userData.side&&(ye.rotation.z=ye.userData.side*se(ae*24)*.8)}),yield 0}Ai.visible=!1}function*Ap(u,v,U){let z=Tp(u),B=v>0?1:-1;ws.on=u,z.visible=!0;let W=v,he=U,ye=-B*.3,He=u==="hedgehog"?.95:1,Ve=function*(De,dt,Bt,$t){let an=W,Yn=he,ar=Pn(De-an,dt-Yn);Ae("boing",.25);for(let Zn=0;Zn<1;Zn+=ge/$t){ye=Ms(ye,ar,14,ge),W=ke(an,De,Zn),he=ke(Yn,dt,Zn);let Ur=se(Zn*ot)*Bt,Fr=1+(Ur/(Bt||1)-.4)*.22;z.position.set(W,Ur,he),z.rotation.set((Zn-.5)*.5,ye,0),z.scale.set(He*(1.1-Fr*.1),He*Fr,He),yield 0}};er=1,yield*Ve(v+B*.1,U+.35,.5,.42),z.scale.setScalar(He);for(let De=0;De<1;De+=ge/1.5)ye=Ms(ye,se(De*6)*.5,5,ge),z.rotation.set(0,ye,se(De*12)*.05),z.scale.y=He*(1+se(De*19)*.03),yield 0;if(u==="frog"&&Ae("ribbit",.4),u==="hedgehog"){let De=W,dt=he;for(let Bt=0;Bt<1;Bt+=ge/2.6)W=De+B*Bt*1.9,he=dt-Bt*.5,ye=Ms(ye,B*1.8,6,ge),z.position.set(W,0,he),z.rotation.set(0,ye,se(Bt*40)*.07),yield 0}else for(let De=0;De<4;De++)yield*Ve(W+B*.62,he-.16,.32,.36),yield .05;f.poke.value.x=W,f.poke.value.y=he,er=.8,Ae("rustle",.3);for(let De=0;De<1;De+=ge/.25)z.scale.setScalar(He*Ut(.01,1-De)),yield 0;z.visible=!1,ws.on=null}function*Rp(u,v){let U=Ud(u,v),z=u>as/2?-1:1;for(let B=0;B<1;B+=ge/1.1){U.x+=z*ge*7,U.y-=ge*2.1;for(let W=0;W<2;W++)hn({x:U.x+Q(-.05,.05),y:U.y+Q(-.05,.05),z:U.z,vx:z*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:W?13623551:16774080});yield 0}}let Wa=(u,v,U,z,B)=>{for(let W=0;W<U;W++)M.add(u,v.x+Q(-z,z),v.y+Q(-z,z)*.6,v.z+Q(0,z),Q(-.4,.4),Q(-.2,.8),Q(0,.5),Q(1.2,2.4),{g:3,drag:1.5,sway:.4,...B})},Cp={tree(u,v){if(u.busy=1.6,u.swing.kick(.62),Ae("rustle",.5),yi*u.snow>.3){bd(u,v,1);return}Wa("leaf",v,7,.8*u.size,{g:1.6});let U=f.apples.filter(z=>z.tr===u&&z.state==="on");for(let z=0;z<2&&U.length;z++){let B=U.splice(Math.floor(Mt()*U.length),1)[0];B.state="wait",B.t=.2+z*.3}!Qs.s&&!pe[0].asleep&&Mt()<.6&&(Ai.position.copy(v),Qs.s=Sd(v),Qs.w=.15)},pine(u,v){u.busy=1.4,u.swing.kick(.5),Ae("rustle",.35),yi*u.snow>.3?bd(u,v,.8):Wa("leaf",v,5,.6,{g:1.6})},pumpkin(u){u.busy=1.1,u.swing.kick(3.4),u.puff.kick(-1.6),Ae("thock",.5)},can(u){u.busy=1.3,u.swing.kick(2.6),Ae("tink",.35),ti("water")},fire(u){u.busy=.8,Ad()&&ti(Mt()<.5?"guitar":"roast"),Bi>.1?(ir=1,Ae("crackle",.5),xh(16)):(u.puff.kick(-1),Ae("thock",.3),ct(En,5,"dust",.7))},trough(u,v){u.busy=.8,ti("water"),u.puff.kick(-1.2),Ae("plop",.45);for(let U=0;U<14;U++)M.add("drop",v.x+Q(-.4,.4),.35,v.z,Q(-.7,.7),Q(1.2,2.4),Q(0,.7),1,{splash:!0,size:1.1})},barn(u){u.busy=1.6;let v=yi*u.snow>.3;if(v){u.snow=0;let U=Se(-3.7,2.7,-2.6);for(let z=0;z<34;z++)M.add("snow",U.x+Q(-1.6,1.4),U.y+Q(-.5,.5),U.z+Q(-.6,.4),Q(-.3,.5),Q(-.4,.3),Q(.2,1),Q(1,1.8),{size:Q(.8,2.2),g:6});Ae("whoosh",.4)}if(m.home&&!m.up){Ao()?(Ks.add("joe"),e.woke?.("joe"),Ae("knock",.5),u.puff.kick(1)):(u.puff.kick(-.5),u.swing.kick(.12),Io(Se(-3.6,0,-2.6),2.6,3),Ae("snore",.6));return}u.puff.kick(.9),Ae("knock",.5),!v&&Mt()<.6&&Ae("moo",.45)}};function bd(u,v,U){u.snow=0,Wa("snow",v,16,.8*U,{size:1.3,g:5,sway:0})}function wd(u){u.asleep||u.held||(u.pokes=(u.pokes||[]).filter(v=>ae-v<2.6),u.pokes.push(ae),u.pokes.length>=3?(u.pokes=[],ti("cuddle",u)):u.pokes.length===1&&oi!=="cuddle"&&!(ts&&ts.name==="cuddle")&&ti("feed"))}function Ip(u){if(u!==j?.cargo&&wd(u),!(u.lock>ae||u.held)){if(u.lock=ae+1.1,u.asleep){Ao()?(ph(u),Po(u),u===pe[1]&&pe.forEach(v=>{v.asleep&&(v.upAt=ae+Q(.8,2.5),Ks.add(js(v)),e.woke?.(js(v)))})):(u.nudge(),Io(u.pos,u.height+.05),Ae("snore",.3));return}Po(u),u!==j?.cargo&&(u.busy||it(u,0),u===pe[1]?(u.gaze=1,u.lock=ae+1.8,u.crowTo=ae+1.1,u.sq.kick(1.6)):(u.jump(1.9),Jt(u,2)))}}function Pp(u,v){if(!as||!m)return"";o.updateMatrixWorld();let U=(De,dt,Bt=20)=>{let[$t,an]=Uo(De);return nn($t-u,an-v)/Ut(Bt,dt*Nd(De))},z=null,B=1;for(let De of pe){if(De.away||De.held)continue;let dt=U(Se(De.root.position.x,De.root.position.y+De.height*.5,De.root.position.z),De.height*.7,22);dt<B&&(B=dt,z=De)}let W=null;for(let De of f.pieces){let dt=Se(De.g.position.x,De.g.position.y+De.h,De.g.position.z),Bt=U(dt,De.r,14),$t=De.r<.6;Bt<1&&(!W||$t&&W.o.r>=.6||$t===W.o.r<.6&&Bt<W.d)&&(W={o:De,c:dt,d:Bt})}if(z&&!(W&&W.o.r<.6&&W.d<B))return Ip(z),js(z)==="hen1"?"rooster":pe.indexOf(z)>2?"chick":"hen";if(W)return W.o.busy<=0&&Cp[W.o.kind](W.o,W.c),W.o.kind;if(lt.visible&&U(Se(Ee.x,.3,Ee.z),.42,18)<1)return b.tub||(Ae("thock",.35),nt()&&ti("nap")),"bucket";if(U(f.sails.position,.95)<1)return Lo<1&&(Lo=9,Ae("whoosh",.35)),"mill";if(U(Se(-2.1,1.1,-2.55),.2,18)<1)return Dr<.2&&(Dr=1,Ae("tink",.25)),"lantern";let he=Gp(u,v);if(he&&he[1]>-7){let[De,dt]=he;if(Ba(De,dt)<1.1){ct(Se(De,0,dt),4,"dust",.8);{let Bt=pe.filter($t=>!$t.asleep&&!$t.away&&!$t.held&&!$t.eat&&!j&&!Le).sort(($t,an)=>nn($t.pos.x-De,$t.pos.z-dt)-nn(an.pos.x-De,an.pos.z-dt))[0];Bt&&(Bt.go(je(De,-3.4,2.4),je(dt,-1.3,1.6),1.1),Bt.think=ae+3,Bt.pecks=ae+3)}return"yard"}if(er<.15){if(f.poke.value.set(De,dt,0,0),er=1,Ae("rustle",.35),pe[0].asleep||vt.alt<-7)for(let Bt=0;Bt<6;Bt++)M.add("fly",De+Q(-.4,.4),.2,dt+Q(-.3,.3),Q(-.3,.3),Q(.2,.6),Q(-.2,.2),Q(2,4),{g:0,sway:.4,flat:!0});!pe[0].asleep&&!ws.s&&yi<.3?(ws.s=Ap(Qn(K.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),je(De,-4.4,4.4),je(dt,-2,2.3)),ws.w=.12):yi>=.3&&Wa("snow",Se(De,.2,dt),8,.3,{size:.8,sway:0})}return"grass"}let ye=null,He=1;for(let De of f.clouds)if(De.visible){let dt=U(De.position,1.9*De.scale.x,16);dt<He&&(He=dt,ye=De)}if(ye){let De=ye.userData;if(!(De.rush>.3)&&(De.rush=2.6,(De.sq??(De.sq=new Ys(90,5))).kick(-1.6),Ae("whoosh",.2),K.rain>.1))for(let dt=0;dt<12;dt++)M.add("drop",ye.position.x+Q(-1.5,1.5),ye.position.y-.8,ye.position.z,0,-1,0,1.5,{size:4});return"cloud"}let Ve=Vp();if(Ve&&nn(Ve[0]-u,Ve[1]-v)<Ut(20,Ve[2])){if(mn(Ga.v)<.2){Ga.kick(2.2),Ae("sparkle",.35);let De=Ud(Ve[0],Ve[1]);for(let dt=0;dt<10;dt++)hn({x:De.x,y:De.y,z:De.z,vx:se(dt*.63)*2.2,vy:pt(dt*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return vt.alt<-2?"moon":"sun"}return vt.alt<-5&&!Va.s?(Va.s=Rp(u,v),Va.w=0,Ae("sparkle",.35)):vt.alt>=-5&&!Qs.s&&(Ai.position.set(u>as/2?5:-5,4.4,-7),Qs.s=Sd(Ai.position.clone()),Qs.w=0),"sky"}let Dr=0;function Lp(u){Lo=Ft(Lo,0,.9,u),Dr=Ft(Dr,0,1.4,u),er=Ft(er,0,1.7,u),f.poke.value.z=er*1.4,f.poke.value.w+=u,Ga.step(u);for(let v of f.pieces){if(v.busy-=u,v.snow=vn(1,v.snow+u/45),!v.busy&&!v.swing.v)continue;v.g.rotation.z=v.turn+v.swing.step(u)*(v.kind==="tree"||v.kind==="pine"?1:.8);let U=v.puff.step(u)+(v.kind==="barn"&&m.home?se(ae*1.3)*.008:0);v.g.scale.set(v.size*(1-U*.4),v.size*(1+U),v.size*(1-U*.4))}{let v=yi*f.house.snow;f.cap.visible=v>.12,f.cap.scale.set(1,ke(.95,1,je(v)),1)}for(let v of f.clouds)v.userData.rush&&(v.userData.rush=Ft(v.userData.rush,0,.7,u),v.userData.sq.step(u));for(let v of[ws,Qs,Va])v.s&&ee(v,u);pe.forEach(v=>{v.crowTo&&ae>v.crowTo?(v.crowTo=0,v.gaze=0):v.crowTo&&(v.gaze=1)}),f.apples.forEach((v,U)=>{v.t-=u;let z=v.size,B=1;if(v.state==="on"||v.state==="wait"||v.state==="grow")v.tr.g.updateWorldMatrix(!1,!1),v.pos.copy(v.on),v.tr.g.localToWorld(v.pos),v.state==="wait"&&v.t<0&&(v.state="fall",v.t=Q(12,18),v.v.set(Q(-.5,.5),.3,Q(.5,1.1))),v.state==="grow"&&(B=je(1+v.t/4),(v.t<-4||B>=1&&v.t>0)&&(v.state="on"),B=je(-v.t/4),B>=1&&(v.state="on"));else{v.v.y-=9*u,v.pos.addScaledVector(v.v,u);let W=Rr(v.pos.x,v.pos.z)+.09*z;v.pos.y<W&&(v.pos.y=W,v.v.y<-1.2&&Ae("thock",.12),v.v.y=v.v.y<-.8?v.v.y*-.38:0,v.v.x*=1-vn(1,u*1.4),v.v.z*=1-vn(1,u*1.4)),B=je(v.t),v.t<0&&(v.state="grow",v.t=0)}v.show=B*(yi>.4&&v.state!=="fall"?0:1),$.position.copy(v.pos),$.rotation.set(v.pos.z*8,0,-v.pos.x*8),$.scale.setScalar(Ut(.001,z*v.show)),$.updateMatrix(),f.red.setMatrixAt(U,$.matrix),$.scale.setScalar(1),$.rotation.set(0,0,0)}),f.red.instanceMatrix.needsUpdate=!0}let tr=Se(-2.75,.3,-6.4),nr={on:"",up:0},Xa=sn(Ye(Ct([0,0,0],[0,5.1,0],.04,15262940),F(Re(.08,.08,.08,xe.gold,{detail:1}),0,5.14,0)),{ink:.012});F(Xa,tr.x,tr.y,tr.z),Xa.visible=!1,r.add(Xa);function Ed(u){let v=u==="cn"?480:640,U=320,z=Object.assign(document.createElement("canvas"),{width:v,height:U}),B=z.getContext("2d"),W=(ye,He,Ve,De,dt,Bt)=>{B.beginPath();for(let $t=0;$t<De*2;$t++){let an=Bt+$t*ot/De,Yn=$t%2?Ve*dt:Ve;B.lineTo(ye+se(an)*Yn,He-pt(an)*Yn)}B.closePath(),B.fill()};if(u==="cn"){B.fillStyle="#ee1c25",B.fillRect(0,0,v,U),B.fillStyle="#ffff00",W(80,80,48,5,.382,0);for(let[He,Ve]of[[10,2],[12,4],[12,7],[10,9]])W(He*16,Ve*16,16,5,.382,Pn(5-He,Ve-5));return z}B.fillStyle="#00008b",B.fillRect(0,0,v,U),B.save(),B.beginPath(),B.rect(0,0,320,160),B.clip();let he=(ye,He)=>{B.strokeStyle=ye,B.lineWidth=He,B.beginPath(),B.moveTo(0,0),B.lineTo(320,160),B.moveTo(320,0),B.lineTo(0,160),B.stroke()};he("#fff",32),B.save(),B.beginPath();for(let[ye,He]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(Ve=>Ve.length))B.moveTo(ye,He);for(let ye of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])B.moveTo(160,80),B.lineTo(ye[0],ye[1]),B.lineTo(ye[2],ye[3]),B.closePath();B.clip(),he("#e4002b",21.4),B.restore(),B.fillStyle="#fff",B.fillRect(0,53.3,320,53.4),B.fillRect(133.3,0,53.4,160),B.fillStyle="#e4002b",B.fillRect(0,64,320,32),B.fillRect(144,0,32,160),B.restore(),B.fillStyle="#fff",W(160,240,48,7,4/9,0);for(let[ye,He,Ve,De]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])W(ye,He,Ve,De,De===5?.382:4/9,0);return z}let qn=null;function Dp(u){let v=me.sky&&me.sky.flag||"";if(v!==nr.on&&(nr.on=v,nr.up=Es?0:.35,qn&&(qn.removeFromParent(),qn.geometry.dispose(),qn.material.map.dispose(),qn.material.dispose(),qn=null),Xa.visible=!!v,v)){let B=new Ns(Ed(v));B.colorSpace=Dn,B.anisotropy=4;let W=v==="cn"?1.65:2;qn=new It(new Ei(W,v==="cn"?1.1:1,16,4).translate(W/2,0,0),new Rn({map:B,side:tn,roughness:.9,emissive:16777215,emissiveMap:B,emissiveIntensity:.22})),qn.userData.len=W,qn.frustumCulled=!1,r.add(qn)}if(v&&(nr.up=vn(1,nr.up+u/14)),!qn)return;qn.position.set(tr.x+.04,tr.y+ke(1.6,4.5,Wn(nr.up)),tr.z);let U=qn.geometry.attributes.position,z=qn.userData.len;for(let B=0;B<U.count;B++){let W=U.getX(B)/z,he=vn(1,W*1.6);U.setZ(B,se(W*7-ae*3.2)*.13*he)}U.needsUpdate=!0,qn.rotation.z=-.1+se(ae*.9)*.03}let Np=[16742946,16758062,16773280].map(u=>new wn({color:u,fog:!1,toneMapped:!1})),Do=Ye(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([u,v,U,z,B])=>{let W=F(new It(new Us(U,z,6).translate(0,z/2,0),Np[B]),u,.08,v);return W.userData.r=Q(0,6),W}));F(Do,En.x,0,En.z);let mh=F(new It(new ln(.13,1).scale(1.2,.4,1.2),new wn({color:16734750,fog:!1})),En.x,.05,En.z),Td=F(new Bs(16747068,0,6.5,1.35),En.x+.05,.75,En.z+.15);r.add(Do,mh,Td);let Bi=0,ir=0,gh=()=>vt.alt<.5&&K.rain<.15&&K.snow<.5&&!me.still?m.home||b.asleep&&fh()?.3:1:0,Ad=()=>gh()===1,xh=u=>{for(let v=0;v<u;v++)M.add("spark",En.x+Q(-.1,.1),Q(.3,.5),En.z+Q(-.08,.1),Q(-.2,.2),Q(.6,1.5),Q(-.1,.1),Q(.8,1.8),{g:-.1,sway:.5,drag:.6})};function Up(u){Bi=Es?Ft(Bi,gh(),1.2,u):gh(),ir=Ft(ir,0,2,u);let v=Bi>.03;Do.visible=Bi>.36,mh.visible=v,T.visible=v;let U=.88+se(ae*11)*.06+se(ae*17.3)*.05;Do.children.forEach((z,B)=>{let W=ae*(5+B*.7)+z.userData.r,he=je((Bi-.3)/.7)*(1+ir*.5);z.scale.set(he*(1+se(W*1.3)*.12),he*(.9+se(W*1.9)*.2),he),z.rotation.set(0,W*.2,se(W)*.13-K.wind*.2)}),mh.scale.setScalar(.85+U*.15),Td.intensity=Bi*U*(7+ir*5),T.material.opacity=Bi*U*(.5+ir*.2),Do.visible&&(Mt()<u*4&&xh(1),Mt()<u*.35&&Ae("crackle",.15))}let Rd=new et(8359167),Fp=new et(5924040),Op=new et(16753958),zp=Se(-.3,.37,-.88),Bp=g.color.clone(),sr={sky:d.color.clone(),earth:d.groundColor.clone(),sun:h.color.clone()},rr=0,os=new et,Cd=new et,vt={power:3,fill:1.5,front:.95,dir:Se(-4,8,6),evil:0,dark:0,alt:45},Es=!1;function Id(u){let v=me.sky||za,U=Es?1-Math.exp(-1.6*u):1,z=me.caught||me.stage===3?"evil":me.stage===2?"hungry":"";vt.alt=ke(vt.alt,je(v.alt,-18,62),U);let B=(v.az??(v.south?90-180*v.track:90+180*v.track))*ot/180,W=se(B)>.001,he=xd[W?"am":"pm"],ye=0;for(;ye<he.length-2&&vt.alt>he[ye+1].alt;)ye++;let He=he[ye],Ve=he[ye+1],De=je((vt.alt-He.alt)/(Ve.alt-He.alt)),[dt,Bt]=Mv[z]||[Cd,0],$t=je((K.cloud-.35)/.65),an=je((vt.alt+4)/5),Yn=je((-vt.alt-2)/7),ar=.5-.5*pt(v.moon*ot*2),Zn=(An,ja,Qa,el=1)=>{os.copy(He[ja]).lerp(Ve[ja],De);let lr=os.r*.3+os.g*.55+os.b*.15;os.lerp(Cd.setRGB(lr*.62,lr*.68,lr*.77),$t*Qa),Bt&&os.lerp(dt,Bt*el*(.45+.55*Ut(an,.25))),An.lerp(os,U)};Zn(l.top.value,"top",.75,.8),Zn(l.mid.value,"mid",.75),Zn(l.low.value,"low",.8),Zn(l.sunC.value,"sun",0,0),Zn(sr.sky,"sky",.5,.5),Zn(sr.earth,"earth",.5,.4),Zn(sr.sun,"sun",.7,.5),Zn(r.fog.color,"fog",.7,.7),vt.power=ke(vt.power,ke(He.power,Ve.power,De)*(1-$t*.6-K.rain*.15)*ke(1,.72+.5*ar,Yn),U),vt.fill=ke(vt.fill,ke(He.fill,Ve.fill,De)*(1-K.rain*.08),U),vt.front=ke(vt.front,ke(He.front,Ve.front,De),U);let Ur=vt.alt*ot/180,Fr=Math.exp(-((vt.alt/7)**2));vt.alt>-4.5?Mn.set(pt(Ur)*pt(B),Ut(.28,se(Ur)),pt(Ur)*se(B)):Mn.set(.1,.74,-.66);let $a=!W;$a&&vt.alt>-4.5&&Mn.lerp(zp,jc.smoothstep(40-vt.alt,0,25)),vt.rising=W,vt.dir.lerp(Mn.normalize().multiplyScalar(11),U),h.intensity=vt.power+X*2,d.intensity=vt.fill+X*1.6+gn*.5,g.intensity=vt.front;let zd=$a?1-$t*$t:0,Bo=zd*.95*Math.exp(-((vt.alt/9)**2))*je((vt.alt+5)/5),Bd=je((vt.alt+.6)/2.4);rr=zd*Fr*je((vt.alt+6.5)/5);let qp=W?0:je(-vt.alt/3),kd=$a?je((vt.alt+7)/3):0;d.color.copy(sr.sky).lerp(Rd,.75*Bo),d.groundColor.copy(sr.earth).lerp(Fp,.7*Bo),g.color.copy(Bp).lerp(Rd,.3*Bo).lerp(sr.sky,.8*qp),h.color.copy(sr.sun).lerp(Op,.6*Bo),g.intensity*=1+.55*rr,d.intensity*=ke(1,ke(1.25,1,Bd),kd)*(1+.14*rr),h.intensity*=ke(1,ke(.12,(1+1.3*rr)*(1+.55*Bo),Bd),kd),h.position.copy(vt.dir).multiplyScalar(1.7),l.sunAt.value.set($a?vt.alt*.004-.2:je(pt(B)*.08,-.035,.035)-.005,(vt.alt+1)*.0155-.068,W?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=W?0:Fr,l.day.value=an,l.night.value=W?Yn:je((-vt.alt-4.5)/8),l.clear.value=(1-$t*.94)*(1-K.fog*.95);for(let An of["low","mid","top"])K.fog>.02&&l[An].value.lerp(r.fog.color,K.fog*(An==="top"?.6:.95));l.phase.value=v.moon,l.pulse.value=1+Ut(-.3,Ga.x),l.south.value=v.south?-1:1,l.time.value=ae,l.flash.value=X,l.moonlight.value=ar;let Or=Ut(Yn,$t*.35),Ka=.94+se(ae*9)*.03+se(ae*23)*.02;x.intensity=(11*Or+Dr*14)*Ka,w.intensity=4.2*Yn+$t*.8;{let An=m.home?b.pos:m.pos;w.position.set(An.x+.25,1.55,An.z+1.5)}A.material.color.setRGB(ke(.45,1,Or),ke(.4,.8,Or),ke(.35,.42,Or)),_.material.opacity=Ft(_.material.opacity,Or*(m.home?.6:1),3,u),C.forEach(An=>{An.material.opacity=_.material.opacity*An.userData.k*Ka}),yi=Es?Ft(yi,v.cover||0,.8,u):v.cover||0,f.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(yi*ke(.3,1,an)),vt.evil=ke(vt.evil,z==="evil"?1:0,U),p.color.set(16753736).lerp(os.set(16738890),vt.evil),p.intensity=(vt.evil*4.5+(1-vt.evil)*Or*(m.home?3:6.5))*Ka,F(p,-3.75,1.7,-2.1),j&&j.beam>.02&&(p.color.set(10354632),p.intensity=j.beam*9*Ka,p.position.set(j.pos.x,1.2,j.pos.z));{let An=11.4*((e.debug?.far??Fa)-1);r.fog.near=ke(13,7,K.fog)+An,r.fog.far=ke(ke(46,34,K.rain),17,K.fog)+An}fd.color.set(16777215).lerp(l.sunC.value,Fr*.55).lerp(os.set(7766170),$t*.8).multiplyScalar(ke(.3,1,an)),fd.emissive.copy(l.mid.value).multiplyScalar(ke(.5,.75,an)),f.clouds.forEach((An,ja)=>{let Qa=je((K.cloud*11+(K.cloud>.08?1:0)-ja)*1.5);An.visible=Qa>.02;{let el=An.userData.sq?An.userData.sq.x:0,lr=An.userData.s*Ut(.01,Qa)*(1+$t*.35);An.scale.set(lr*(1-el*.6),lr*(1+el),lr)}})}let as=0,No=0,or=vn(2,devicePixelRatio||1),ni=null,_h=!1,bv=1;function Pd(){let u=i.clientWidth,v=i.clientHeight;!u||!v||u===as&&v===No||(as=u,No=v,s.setPixelRatio(or),s.setSize(u,v,!1),ni&&Ld(u,v),o.aspect=u/v,o.updateProjectionMatrix())}let Ld=(u,v)=>{ni.size(u*or,v*or),ni.u.wide.value=1.8*or},kp=()=>{if(rr<.03||_h)return ni?.dispose(),ni=null,s.render(r,o);if(!ni){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return _h=!0,s.render(r,o);ni=Sv(s);let u=s.getSize(new be);Ld(u.x,u.y)}Cr.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),ni.u.sunP.value.set((Cr.x+1)/2,(Cr.y+1)/2),ni.u.k.value=.75*rr,ni.u.haze.value=.16*rr,ni.render(r,o)},wv=()=>({man:m,chad:b,hens:pe,farm:f,now:vt,air:K,sky:l,time:ae,st:me,u:j,bits:M,snowOn:yi,flash:X,wet:Z,puddles:V,glowing:kn,thrown:q,flag:nr,flagPicture:Ed,POLE:tr,CAMP:En,SEAT:ei,tub:lt,cage:P,critter:ws,animals:Lr,sparrow:Ai,saucer:Bn,pilot:vi,rain:D,snow:H,dream:Xn,blaze:ir,rising:vt.rising,fire:Bi,hungry:me.stage===2,nest:L,egg:k,egg0:pn,pet:Xt,lamp:vn(1,A.material.color.r-.45+Dr),pane:_.material.opacity,shake:St?se(ae*70)*St*8:0,empty:Hp}),yh=Se(),qa=new xr,Dd=(u,v)=>qa.setFromCamera(new be(u/as*2-1,1-v/No*2),o),Hp=!1,Uo=u=>(yh.copy(u).project(o),[(yh.x+1)*.5*as,(1-yh.y)*.5*No]),Nd=u=>No*.5/(Math.tan(o.fov*ot/360)*o.position.distanceTo(u)),Gp=(u,v)=>{Dd(u,v);let U=qa.ray.origin,z=qa.ray.direction,B=z.y<-.001?-U.y/z.y:99;return B<40?[U.x+z.x*B,U.z+z.z*B]:null},Ud=(u,v)=>(Dd(u,v),qa.ray.at(24,Se())),Vp=()=>{if(vt.alt>=-2&&l.sunAt.value.z>=0)return null;let u=Se().copy(vt.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);return[...Uo(u),3*Nd(u)]},Fo=(u,v,U,z)=>{let[B,W]=Uo(Se(u,v,U));return{x:B,y:W,h:W-Uo(Se(u,z,U))[1]}};function Ya(u){if(ge=u,ae+=u,Pd(),tt&&!me.still){let W=0;for(typeof Ne=="number"&&(Ne-=u);W++<4&&(typeof Ne=="function"?Ne():Ne<=0)&&(Ne=tt.next().value??0,Ne!==0););}[b,...pe].forEach((W,he)=>{gp(W,he,u),W.faceH!==void 0&&!W.busy&&(W.h=Ms(W.h,W.faceH,7,u)),W.busy&&(W.faceH=void 0)}),Ce?(b.pos.set(.45,0,.45),b.goal=null,b.shake=b.asleep?0:.6,Mt()<u*.5&&b.jump(1.5)):b.shake=0,m.faceH!==void 0&&!m.busy&&(m.h=Ms(m.h,m.faceH,7,u)),m.busy&&(m.faceH=void 0),wp(u),Lp(u),xp(),Te().forEach(W=>{!W.held&&!W.seated&&To(W.pos,En,.55)}),m.seat||(To(m.pos,En,.52),To(m.pos,ei,.34)),Up(u),lt.visible&&To(m.pos,Ee,.66),b.seated&&_p(),m.update(u,ae);{let W=ke(1,.66,je((-1.2-m.pos.z)/1.7));m.root.scale.setScalar(W),m.root.visible=!m.home}if(m.shiver>0?(m.shiver-=u,m.chest.scale.set(1+se(ae*17)*.015,1,1+se(ae*17)*.035)):m.chest.scale.setScalar(1),Te().forEach(W=>W.update(u,ae)),Xt&&Xt.held){Xt.lift=vn(1,Ut(0,(Xt.lift||0)+u*(Xt.lower?-1.8:1.8)));let W=Wn(Xt.lift),he=vn(1,.72/Xt.height),ye=m.world(.03,.02,.4);m.root.updateMatrixWorld(!0),Xt.root.position.lerpVectors(Xt.pos,ye,W),Xt.root.scale.setScalar(Xt.scale*ke(1,he,W)),Xt.root.rotation.set(-.12*W,m.h+.35*W,m.torso.rotation.z*1.2*W)}Xt!==b&&b.root.scale.setScalar(Ft(b.root.scale.x,b.scale,6,u)),P.position.y=yt,M.update(u),f.wind.value+=u*(.7+K.wind*2.4),f.sails.rotation.z=f.sails.rotation.z-u*(.35+K.wind*3.2+Lo),f.clouds.forEach((W,he)=>{W.position.x+=u*(.05+K.wind*.35+he*.01+(W.userData.rush||0)),W.position.x>24&&(W.position.x=-24)});let v=k;v.rotation.z=me.loot?se(ae*13)*.13*Ut(0,se(ae*2.2)):0,v.position.y=me.loot?mn(se(ae*3))*.1:0,Mt()<u*(me.loot?5:.7)&&M.add("star",2.75+Q(-.35,.35),Q(.35,.85),1.4,0,Q(.1,.35),0,.8,{g:0,size:Q(.35,.8),flat:!0}),Dp(u),Je(u),Ge(u),mp(u),Id(u),Mt()<u*.07&&!Le&&!pe[0].asleep&&Ae("cluck",.22),vt.alt<-7&&K.rain<.05&&K.snow<.05&&Mt()<u*3&&M.add("fly",Q(-5,5),Q(.15,.9),Q(-2.5,2.4),Q(-.15,.15),Q(-.03,.12),Q(-.1,.1),Q(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),Ke=Ft(Ke,Gt,1.8,u),at=Ft(at,je(((m.home?0:m.pos.x)+b.pos.x)/2,-1.2,1.2),1.2,u),St=Ut(0,St-u);let U=St?se(ae*70)*St*.12:0,z=je((o.aspect-1.5)/1.6),B=e.debug?.far??Fa;o.fov=ke(26,20.5,Ke),o.position.set(se(ae*.12)*.35+at*ke(.25,.7,Ke),ke(2.4+(B-1)*1.6,2.2,Ke)+U,ke(11.4*B,11.4,Ke)-z*.6),o.lookAt(at*ke(.35,.95,Ke)+U,ke(1.74+(B-1)*1.9,1.3,Ke),0),o.updateProjectionMatrix(),c.position.copy(o.position)}let Wp=0,Oo=0,Za=0,zo=0,Nr=0,Fd=!1;function Ja(){kp(),Wp++%2===0&&e.layout({hero:Fo(b.root.position.x,b.root.position.y,b.root.position.z,b.root.position.y+b.height),man:m.home?null:Fo(m.pos.x,0,m.pos.z,m.down>.5?.7:2.05*m.root.scale.x),ufo:j&&j.seen&&!j.alert&&!j.gone?Fo(j.pos.x,j.pos.y-.3,j.pos.z,j.pos.y+.6):null,guest:j&&j.seen?Fo(j.pos.x,j.pos.y,j.pos.z,j.pos.y+.3).x:null,chest:Fo(2.75,0,1.2,.85)})}function Od(u){if(Fd)return;if(Za=requestAnimationFrame(Od),e.paused()){Oo=0;return}let v=Oo?(u-Oo)/1e3:.016;if(!me.still&&!(Oo&&v<.0145)){Oo=u;for(let U=vn(.1,v);U>.001;U-=.05)Ya(vn(.05,U));Ja(),v<.2&&(zo=zo*.96+v*.04,++Nr>90&&zo>.026&&or>1?(or=Ut(1,or-.35),as=0,Nr=0):Nr>200&&zo>.03&&ni?(_h=!0,Nr=0):Nr>200&&zo>.036&&h.shadow.mapSize.x>1024&&(h.shadow.mapSize.set(1024,1024),h.shadow.map?.dispose(),h.shadow.map=null,Nr=0))}}let Xp=new Promise(u=>t.addEventListener("webglcontextlost",v=>{v.preventDefault(),u()}));return{canvas:t,lost:Xp,set(u){let v=me.stage,U=me.caught,z=u.form,B=u.sky?.hat||"";Object.assign(me,{chase:u.chase,loot:u.loot,still:u.still,ufo:!!u.ufo,show:u.show||0,sky:u.sky?{...za,...u.sky}:null}),(z!==me.form||B!==me.hat)&&(me.form=z,me.hat=B,Pt(z),Ce&&it(b,.2)),typeof u.hour=="number"&&(me.hour=u.hour),u.awake&&u.awake.forEach(he=>Ks.add(he));let W=u.caught?3:u.stage;if(me.caught=u.caught,W!==v||u.caught!==U){me.stage=W;let he=!m;(!m||m.stage!==W)&&zt(W),he&&m.pos.set(-1.6,0,.4),u.caught&&(he||u.still)?(Ce=!0,P.visible=!0,P.position.set(.45,0,.45),yt=0,b.h=.2):u.still&&(Ce=!1,P.visible=!1),he&&vp(),ai()}if(me.still&&(m.h=.45,m.hold(...me.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][W-1]),m.do(["bowl","rub","idle"][W-1],["laugh","hungry","evilgrin"][W-1]),Za)){for(let he=0;he<30;he++)Ya(.05);Ja()}},ufoTap:Ln,tap:Pp,poke:()=>wd(b),asleep:()=>!!(b&&b.asleep),heroTap(){if(b.asleep){Ao()?(ph(b),Po(b)):(b.nudge(),Io(b.pos,b.height+.1,2),Ae("snore",.5));return}Po(b),b.seated&&b.sq.kick(1.2),b.held||(b.jump(2.5),ct(b.pos,5,"star")),b.joy=1,Y(b.pos,b.height+.15),setTimeout(()=>{b.held||(b.joy=0)},900)},start(){Pd();for(let u=0;u<(me.still?30:1);u++)Ya(.03);Ja(),Za=requestAnimationFrame(Od),i.appendChild(t)},destroy(){Fd=!0,cancelAnimationFrame(Za),t.remove(),ni?.dispose(),r.traverse(u=>{u.geometry?.dispose()}),s?.dispose(),s?.forceContextLoss()},picture(u,v,U,z){let B=r.children.map(He=>[He,He.visible]),W=new zn(21.5,v/U,.5,90),he=u!=="farm";if(this.set({form:4,stage:he?u:1,caught:!1,chase:0,loot:!1,still:!0}),he){m.pos.set(0,0,0),m.h=[.35,.3,.45][u-1],u===3&&m.do("chase","rage"),Es=!1;for(let He=0;He<60;He++)m.look=null,m.pos.set(0,0,0),m.goal=null,ae=3,m.blink=2,ge=.03,m.update(.03,ae)}Es=!1,me.stage=1,Ge(1),Id(1),r.children.forEach(He=>{He.isLight||(He.visible=he?He===m.root:He===c||He===f.root)}),he?(W.position.set(0,1.35,7),W.lookAt(0,1.14,0)):(W.fov=26,W.position.set(0,2.4+(Fa-1)*1.6,11.4*Fa),W.lookAt(0,1.74+(Fa-1)*1.9,0)),W.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(v,U,!1),he&&(r.fog.near=80,r.fog.far=90),s.setClearColor(0,0),s.render(r,W);let ye=t.toDataURL(z,.9);return B.forEach(([He,Ve])=>{He.visible=Ve}),as=0,ye},advance:Ya,draw:Ja,get state(){return{doing:oi,pet:Xt,asked:Ss,fire:Bi,sun:h.position,sunAt:l.sunAt.value,farm:f,critter:ws,awake:Ks,snowOn:yi,apples:f.apples,line:oe,where:u=>(o.updateMatrixWorld(),Uo(u)),man:m,chad:b,hens:pe,st:me,u:j,thrown:q,glowing:kn,golden:!!ni,warm:h.color,shade:d.color,mid:l.mid.value,info:s?s.info.render:null}}}}export{$2 as mount};
